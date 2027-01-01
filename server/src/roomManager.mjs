// Game-agnostic Room Manager: codes, seats, host controls, pause/resume, kick,
// reconnect tokens, turn timers, fixed emotes, and idle room expiry.
import { getGameModule } from './games/registry.mjs';
import {
  sanitizeName,
  normalizeCode,
  isValidCode,
  generateRoomCode,
  generateToken,
  isValidEmote,
  EMOTES,
} from './protocol.mjs';

export class RoomManager {
  constructor(config, hooks = {}) {
    this.config = config;
    this.hooks = hooks; // optional { onRoomBroadcast(room), deckForRound? }
    this.rooms = new Map(); // code -> room
    this.sweepTimer = setInterval(() => this.sweepIdleRooms(), Math.min(30000, Math.max(1000, Math.floor(config.roomIdleMs / 4))));
    if (this.sweepTimer.unref) this.sweepTimer.unref();
  }

  destroy() {
    clearInterval(this.sweepTimer);
    for (const room of this.rooms.values()) {
      this._clearTurnTimer(room);
      for (const s of room.seats) {
        if (s && s.disconnectTimer) clearTimeout(s.disconnectTimer);
      }
    }
    this.rooms.clear();
  }

  stats() {
    return {
      rooms: this.rooms.size,
      seated: [...this.rooms.values()].reduce((acc, r) => acc + r.seats.filter(Boolean).length, 0),
    };
  }

  createRoom(ws, { name, gameMode = 'hold-pull' } = {}) {
    if (this.rooms.size >= this.config.maxRooms) {
      return { ok: false, error: 'Server room limit reached. Try again shortly.' };
    }
    const mod = getGameModule(gameMode);
    if (!mod) {
      return { ok: false, error: `Unsupported game mode: ${gameMode}` };
    }
    const code = generateRoomCode(this.rooms);
    const now = Date.now();
    const room = {
      code,
      modeId: mod.id,
      module: mod,
      createdAt: now,
      lastActivityAt: now,
      hostSeat: 0,
      paused: false,
      pausedRemainingMs: 0,
      turnDeadline: null,
      turnTimer: null,
      seats: new Array(mod.maxSeats).fill(null),
      gameState: mod.createState({ maxSeats: mod.maxSeats }),
    };

    const seat = this._makeSeat(0, sanitizeName(name, 'Host'), ws);
    room.seats[0] = seat;
    mod.onSeatJoined(room.gameState, seat);
    this.rooms.set(code, room);

    this._sendWelcome(ws, room, seat);
    this.broadcastRoom(room);
    return { ok: true, room, seat };
  }

  joinRoom(ws, { code: rawCode, name, reconnectToken } = {}) {
    const code = normalizeCode(rawCode);
    if (!isValidCode(code)) {
      return { ok: false, error: 'Invalid room code. Codes are 6 letters/numbers.' };
    }
    const room = this.rooms.get(code);
    if (!room) {
      return { ok: false, error: `Table ${code} not found.` };
    }
    room.lastActivityAt = Date.now();

    // Check reconnect token first
    if (typeof reconnectToken === 'string' && reconnectToken.length > 0) {
      const existing = room.seats.find((s) => s && s.token === reconnectToken);
      if (existing) {
        if (existing.disconnectTimer) {
          clearTimeout(existing.disconnectTimer);
          existing.disconnectTimer = null;
        }
        // Close superseded socket if any
        if (existing.ws && existing.ws !== ws && existing.ws.readyState === 1) {
          try { existing.ws.close(4001, 'Reconnected elsewhere'); } catch {}
        }
        existing.ws = ws;
        existing.connected = true;
        if (typeof name === 'string' && name.trim()) {
          existing.name = sanitizeName(name, existing.name);
        }
        this._sendWelcome(ws, room, existing, true);
        this.broadcastRoom(room);
        return { ok: true, room, seat: existing, reconnected: true };
      }
      return { ok: false, error: 'Reconnect session expired. Join as a new seat instead.' };
    }

    const openIndex = room.seats.findIndex((s) => s === null);
    if (openIndex === -1) {
      return { ok: false, error: `Table ${code} is full (${room.module.maxSeats} seats).` };
    }

    const seat = this._makeSeat(openIndex, sanitizeName(name, `Player ${openIndex + 1}`), ws);
    room.seats[openIndex] = seat;
    room.module.onSeatJoined(room.gameState, seat);

    this._sendWelcome(ws, room, seat, false);
    this.broadcastRoom(room);
    return { ok: true, room, seat, reconnected: false };
  }

  leaveRoom(room, seat, reason = 'left') {
    if (!room || !seat) return;
    if (room.seats[seat.seatIndex] !== seat) return;
    if (seat.disconnectTimer) {
      clearTimeout(seat.disconnectTimer);
      seat.disconnectTimer = null;
    }
    room.seats[seat.seatIndex] = null;
    room.lastActivityAt = Date.now();

    const res = room.module.onSeatLeft(room.gameState, seat, this._gameCtx(room));
    if (res && res.scheduleTimer === false) this._clearTurnTimer(room);
    else if (res && res.scheduleTimer === true) this._armTurnTimer(room);

    // Promote host if needed, or close room if empty
    const remaining = room.seats.filter(Boolean);
    if (remaining.length === 0) {
      this._closeRoom(room);
      return;
    }
    if (room.hostSeat === seat.seatIndex) {
      const nextHost = remaining.find((s) => s.connected) || remaining[0];
      room.hostSeat = nextHost.seatIndex;
    }
    if (reason === 'kicked' && seat.ws && seat.ws.readyState === 1) {
      this._sendJson(seat.ws, { type: 'kicked', code: room.code, reason: 'Removed by host.' });
      try { seat.ws.close(4002, 'Kicked by host'); } catch {}
    }
    this.broadcastRoom(room);
  }

  handleDisconnect(room, seat) {
    if (!room || !seat) return;
    if (room.seats[seat.seatIndex] !== seat) return;
    seat.connected = false;
    seat.ws = null;
    room.lastActivityAt = Date.now();

    seat.disconnectTimer = setTimeout(() => {
      seat.disconnectTimer = null;
      if (room.seats[seat.seatIndex] === seat && !seat.connected) {
        this.leaveRoom(room, seat, 'timeout');
      }
    }, this.config.reconnectGraceMs);
    if (seat.disconnectTimer.unref) seat.disconnectTimer.unref();

    this.broadcastRoom(room);
  }

  handleMessage(room, seat, msg) {
    if (!room || !seat) return { ok: false, error: 'Not in a room.' };
    room.lastActivityAt = Date.now();

    switch (msg.type) {
      case 'host_start': {
        if (room.hostSeat !== seat.seatIndex) return { ok: false, error: 'Only the host can start the round.' };
        if (room.paused) return { ok: false, error: 'Table is paused. Resume first.' };
        const res = room.module.startRound(room.gameState, room.seats, this._gameCtx(room));
        if (!res.ok) return res;
        if (res.scheduleTimer) this._armTurnTimer(room);
        else this._clearTurnTimer(room);
        if (res.broadcast) this.broadcastRoom(room);
        return { ok: true };
      }

      case 'host_next': {
        if (room.hostSeat !== seat.seatIndex) return { ok: false, error: 'Only the host can advance to betting.' };
        if (room.paused) return { ok: false, error: 'Table is paused. Resume first.' };
        const res = room.module.nextRound(room.gameState);
        if (!res.ok) return res;
        this._clearTurnTimer(room);
        if (res.broadcast) this.broadcastRoom(room);
        return { ok: true };
      }

      case 'host_pause': {
        if (room.hostSeat !== seat.seatIndex) return { ok: false, error: 'Only the host can pause or resume.' };
        const paused = Boolean(msg.paused);
        if (paused === room.paused) return { ok: true };
        room.paused = paused;
        if (paused) {
          if (room.turnDeadline) {
            room.pausedRemainingMs = Math.max(500, room.turnDeadline - Date.now());
          }
          this._clearTurnTimer(room);
        } else if (room.pausedRemainingMs > 0) {
          const rem = room.pausedRemainingMs;
          room.pausedRemainingMs = 0;
          this._armTurnTimer(room, rem);
        }
        this.broadcastRoom(room);
        return { ok: true };
      }

      case 'host_kick': {
        if (room.hostSeat !== seat.seatIndex) return { ok: false, error: 'Only the host can kick players.' };
        const targetIdx = Number(msg.seatIndex);
        if (!Number.isInteger(targetIdx) || targetIdx < 0 || targetIdx >= room.seats.length) {
          return { ok: false, error: 'Invalid seat index.' };
        }
        if (targetIdx === seat.seatIndex) {
          return { ok: false, error: 'Host cannot kick themselves.' };
        }
        const target = room.seats[targetIdx];
        if (!target) return { ok: false, error: 'That seat is already empty.' };
        this.leaveRoom(room, target, 'kicked');
        return { ok: true };
      }

      case 'emote': {
        if (!isValidEmote(msg.emoteId)) return { ok: false, error: 'Unknown emote.' };
        const now = Date.now();
        if (now - seat.lastEmoteAt < this.config.emoteCooldownMs) {
          return { ok: false, error: 'Emote cooldown — slow down.' };
        }
        seat.lastEmoteAt = now;
        const em = EMOTES.find((e) => e.id === msg.emoteId);
        this._broadcastJson(room, {
          type: 'emote',
          seatIndex: seat.seatIndex,
          name: seat.name,
          emoteId: em.id,
          emoji: em.emoji,
          label: em.label,
          at: now,
        });
        return { ok: true };
      }

      case 'game_action': {
        if (room.paused) return { ok: false, error: 'Table is paused by the host.' };
        const res = room.module.handleAction(room.gameState, seat, msg, room.seats, this._gameCtx(room));
        if (!res.ok) return res;
        if (res.scheduleTimer === true) this._armTurnTimer(room);
        else if (res.scheduleTimer === false) this._clearTurnTimer(room);
        if (res.broadcast) this.broadcastRoom(room);
        return { ok: true };
      }

      case 'leave': {
        this.leaveRoom(room, seat, 'left');
        return { ok: true };
      }

      default:
        return { ok: false, error: `Unknown message type: ${msg.type}` };
    }
  }

  broadcastRoom(room) {
    for (const s of room.seats) {
      if (!s || !s.connected || !s.ws || s.ws.readyState !== 1) continue;
      this._sendJson(s.ws, {
        type: 'room_state',
        state: this.serializeRoomForSeat(room, s.seatIndex),
      });
    }
    if (this.hooks.onRoomBroadcast) this.hooks.onRoomBroadcast(room);
  }

  serializeRoomForSeat(room, viewerSeatIndex) {
    const seats = room.seats.map((s, idx) =>
      s
        ? {
            seatIndex: idx,
            name: s.name,
            connected: s.connected,
            isHost: idx === room.hostSeat,
          }
        : null
    );
    return {
      code: room.code,
      modeId: room.modeId,
      modeName: room.module.name,
      maxSeats: room.module.maxSeats,
      hostSeat: room.hostSeat,
      yourSeat: viewerSeatIndex,
      paused: room.paused,
      turnDeadline: room.turnDeadline,
      serverNow: Date.now(),
      seats,
      game: room.module.serializeForSeat(room.gameState, viewerSeatIndex, room.seats),
    };
  }

  sweepIdleRooms() {
    const now = Date.now();
    for (const room of this.rooms.values()) {
      const anyConnected = room.seats.some((s) => s && s.connected);
      if (now - room.lastActivityAt > this.config.roomIdleMs || (!anyConnected && now - room.lastActivityAt > this.config.reconnectGraceMs)) {
        this._closeRoom(room);
      }
    }
  }

  _makeSeat(seatIndex, name, ws) {
    return {
      seatIndex,
      name,
      ws,
      connected: true,
      token: generateToken(),
      disconnectTimer: null,
      lastEmoteAt: 0,
    };
  }

  _gameCtx(room) {
    return {
      deck: this.hooks.deckForRound ? this.hooks.deckForRound(room) : undefined,
    };
  }

  _armTurnTimer(room, durationMs = this.config.turnTimeoutMs) {
    this._clearTurnTimer(room);
    if (room.paused) {
      room.pausedRemainingMs = durationMs;
      return;
    }
    room.turnDeadline = Date.now() + durationMs;
    room.turnTimer = setTimeout(() => {
      room.turnTimer = null;
      room.turnDeadline = null;
      if (room.paused) return;
      const res = room.module.onTimerExpired(room.gameState, this._gameCtx(room));
      if (res && res.scheduleTimer) this._armTurnTimer(room);
      if (res && res.broadcast) this.broadcastRoom(room);
    }, durationMs);
    if (room.turnTimer.unref) room.turnTimer.unref();
  }

  _clearTurnTimer(room) {
    if (room.turnTimer) {
      clearTimeout(room.turnTimer);
      room.turnTimer = null;
    }
    room.turnDeadline = null;
  }

  _closeRoom(room) {
    this._clearTurnTimer(room);
    for (const s of room.seats) {
      if (!s) continue;
      if (s.disconnectTimer) clearTimeout(s.disconnectTimer);
      if (s.ws && s.ws.readyState === 1) {
        try { s.ws.close(4003, 'Room closed'); } catch {}
      }
    }
    this.rooms.delete(room.code);
  }

  _sendWelcome(ws, room, seat, reconnected = false) {
    this._sendJson(ws, {
      type: 'welcome',
      code: room.code,
      modeId: room.modeId,
      seatIndex: seat.seatIndex,
      reconnectToken: seat.token,
      reconnected,
      emotes: EMOTES,
    });
  }

  _sendJson(ws, obj) {
    if (ws && ws.readyState === 1) {
      ws.send(JSON.stringify(obj));
    }
  }

  _broadcastJson(room, obj) {
    const payload = JSON.stringify(obj);
    for (const s of room.seats) {
      if (s && s.connected && s.ws && s.ws.readyState === 1) {
        s.ws.send(payload);
      }
    }
  }
}
