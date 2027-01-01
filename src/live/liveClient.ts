// WebSocket connection manager for Mesa Nights Poker Live.
// Gracefully handles an offline/unreached server without affecting single-player or offline PWA play.
import {
  DEFAULT_EMOTES,
  type ConnectionStatus,
  type EmoteInfo,
  type LiveEmoteEvent,
  type LiveRoomState,
  type LiveSideBetId,
} from './protocol';

const SESSION_KEY = 'mnp-live-session-v1';
const NAME_KEY = 'mnp-live-name-v1';
const CONNECT_TIMEOUT_MS = 4500;
const OFFLINE_MSG = 'Online tables coming soon — server offline';

interface SavedSession {
  code: string;
  reconnectToken: string;
  seatIndex: number;
  name: string;
}

function readEnvLiveUrl(): string {
  try {
    const v = (import.meta as unknown as { env?: Record<string, string | undefined> }).env?.VITE_LIVE_URL;
    if (typeof v === 'string' && v.trim()) return v.trim();
  } catch { /* ignore */ }
  return 'wss://mesanights.vip/poker-live/ws';
}

export function resolveLiveWsUrl(): string {
  try {
    const host = location.hostname;
    if (host === 'localhost' || host === '127.0.0.1') {
      const override = new URLSearchParams(location.search).get('live');
      if (override && /^wss?:\/\/(127\.0\.0\.1|localhost)(:\d+)?\//.test(override)) {
        return override;
      }
    }
  } catch { /* ignore */ }
  return readEnvLiveUrl();
}

export function savedDisplayName(): string {
  try {
    const v = localStorage.getItem(NAME_KEY);
    if (v && v.trim()) return v.trim().slice(0, 16);
  } catch { /* ignore */ }
  return 'Player';
}

export function saveDisplayName(name: string): string {
  const clean = name.replace(/[^A-Za-z0-9 _\-'.]/g, '').replace(/\s+/g, ' ').trim().slice(0, 16) || 'Player';
  try { localStorage.setItem(NAME_KEY, clean); } catch { /* ignore */ }
  return clean;
}

export function shareLinkForCode(code: string): string {
  try {
    const url = new URL(location.href);
    url.searchParams.set('table', code);
    url.searchParams.delete('live');
    return url.toString();
  } catch {
    return `https://azweezey.github.io/mesa-nights-poker/?table=${encodeURIComponent(code)}`;
  }
}

export class LiveClient {
  status: ConnectionStatus = 'idle';
  error = '';
  notice = '';
  room: LiveRoomState | null = null;
  emotes: EmoteInfo[] = DEFAULT_EMOTES;
  lastEmote: LiveEmoteEvent | null = null;
  clockOffsetMs = 0;

  private ws: WebSocket | null = null;
  private connectTimer: number | null = null;
  private reconnectTimer: number | null = null;
  private emoteTimer: number | null = null;
  private reconnectAttempts = 0;
  private manualLeave = false;
  private session: SavedSession | null = null;
  private listeners = new Set<() => void>();

  constructor() {
    this.session = this.loadSession();
  }

  get inRoom(): boolean {
    return this.room !== null;
  }

  get isHost(): boolean {
    return this.room !== null && this.room.yourSeat === this.room.hostSeat;
  }

  get me() {
    if (!this.room) return null;
    return this.room.game.players.find((p) => p.seatIndex === this.room!.yourSeat) ?? null;
  }

  get remainingTurnSec(): number | null {
    if (!this.room || !this.room.turnDeadline || this.room.paused) return null;
    const nowServer = Date.now() + this.clockOffsetMs;
    return Math.max(0, Math.ceil((this.room.turnDeadline - nowServer) / 1000));
  }

  onChange(fn: () => void): () => void {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  private emit() {
    for (const fn of this.listeners) fn();
  }

  private loadSession(): SavedSession | null {
    try {
      const raw = sessionStorage.getItem(SESSION_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed.code === 'string' && typeof parsed.reconnectToken === 'string') {
        return parsed as SavedSession;
      }
    } catch { /* ignore */ }
    return null;
  }

  private saveSession(s: SavedSession | null) {
    this.session = s;
    try {
      if (s) sessionStorage.setItem(SESSION_KEY, JSON.stringify(s));
      else sessionStorage.removeItem(SESSION_KEY);
    } catch { /* ignore */ }
  }

  canResumeSavedSession(): SavedSession | null {
    return this.session;
  }

  createRoom(name: string, gameMode = 'hold-pull') {
    const clean = saveDisplayName(name);
    this.manualLeave = false;
    this.error = '';
    this.notice = '';
    this.saveSession(null);
    this.openAndSend({ type: 'create_room', name: clean, gameMode }, clean);
  }

  joinRoom(code: string, name: string) {
    const clean = saveDisplayName(name);
    const norm = code.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6);
    if (norm.length !== 6) {
      this.error = 'Enter a 6-character table code.';
      this.emit();
      return;
    }
    this.manualLeave = false;
    this.error = '';
    this.notice = '';
    this.openAndSend({ type: 'join_room', code: norm, name: clean }, clean);
  }

  resumeSavedSession() {
    if (!this.session) return;
    this.manualLeave = false;
    this.error = '';
    this.notice = '';
    this.openAndSend({
      type: 'join_room',
      code: this.session.code,
      name: this.session.name,
      reconnectToken: this.session.reconnectToken,
    }, this.session.name);
  }

  leave() {
    this.manualLeave = true;
    this.clearTimers();
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      try { this.ws.send(JSON.stringify({ type: 'leave' })); } catch { /* ignore */ }
    }
    this.closeSocket();
    this.saveSession(null);
    this.room = null;
    this.status = 'idle';
    this.error = '';
    this.notice = '';
    this.lastEmote = null;
    this.emit();
  }

  setBet(unit: number, sideBets: Partial<Record<LiveSideBetId, number>>) {
    this.send({ type: 'game_action', action: 'set_bet', unit, sideBets });
  }

  setReady(ready: boolean) {
    this.send({ type: 'game_action', action: 'set_ready', ready });
  }

  act(action: 'pull' | 'hold') {
    this.send({ type: 'game_action', action });
  }

  rebuy() {
    this.send({ type: 'game_action', action: 'rebuy' });
  }

  startRound() {
    this.send({ type: 'host_start' });
  }

  nextRound() {
    this.send({ type: 'host_next' });
  }

  setPaused(paused: boolean) {
    this.send({ type: 'host_pause', paused });
  }

  kick(seatIndex: number) {
    this.send({ type: 'host_kick', seatIndex });
  }

  sendEmote(emoteId: string) {
    this.send({ type: 'emote', emoteId });
  }

  private send(obj: Record<string, unknown>) {
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN) {
      this.error = 'Not connected to the table server.';
      this.emit();
      return;
    }
    this.error = '';
    this.ws.send(JSON.stringify(obj));
  }

  private openAndSend(initialPayload: Record<string, unknown>, displayName: string) {
    this.clearTimers();
    this.closeSocket();
    this.status = this.room ? 'reconnecting' : 'connecting';
    this.emit();

    const url = resolveLiveWsUrl();
    let ws: WebSocket;
    try {
      ws = new WebSocket(url);
    } catch {
      this.status = 'offline';
      this.error = OFFLINE_MSG;
      this.emit();
      return;
    }
    this.ws = ws;
    let opened = false;

    this.connectTimer = window.setTimeout(() => {
      if (!opened && this.ws === ws) {
        try { ws.close(); } catch { /* ignore */ }
        this.ws = null;
        this.status = 'offline';
        this.error = OFFLINE_MSG;
        this.emit();
      }
    }, CONNECT_TIMEOUT_MS);

    ws.addEventListener('open', () => {
      if (this.ws !== ws) return;
      opened = true;
      if (this.connectTimer !== null) { clearTimeout(this.connectTimer); this.connectTimer = null; }
      this.reconnectAttempts = 0;
      this.status = 'connected';
      this.error = '';
      ws.send(JSON.stringify(initialPayload));
      this.emit();
    });

    ws.addEventListener('message', (ev) => {
      if (this.ws !== ws) return;
      let msg: Record<string, unknown>;
      try {
        msg = JSON.parse(String(ev.data));
      } catch {
        return;
      }
      if (msg.type === 'welcome') {
        const code = String(msg.code || '');
        const token = String(msg.reconnectToken || '');
        const seatIndex = Number(msg.seatIndex ?? 0);
        if (Array.isArray(msg.emotes) && msg.emotes.length > 0) {
          this.emotes = msg.emotes as EmoteInfo[];
        }
        this.saveSession({ code, reconnectToken: token, seatIndex, name: displayName });
        this.error = '';
        this.notice = msg.reconnected ? 'Reconnected to your seat.' : '';
        this.emit();
        return;
      }
      if (msg.type === 'room_state' && msg.state && typeof msg.state === 'object') {
        const st = msg.state as LiveRoomState;
        if (typeof st.serverNow === 'number') {
          this.clockOffsetMs = st.serverNow - Date.now();
        }
        this.room = st;
        this.status = 'connected';
        this.emit();
        return;
      }
      if (msg.type === 'emote') {
        this.lastEmote = {
          seatIndex: Number(msg.seatIndex ?? 0),
          name: String(msg.name || 'Player'),
          emoteId: String(msg.emoteId || ''),
          emoji: String(msg.emoji || ''),
          label: String(msg.label || ''),
          at: Number(msg.at || Date.now()),
        };
        if (this.emoteTimer !== null) clearTimeout(this.emoteTimer);
        this.emoteTimer = window.setTimeout(() => {
          this.lastEmote = null;
          this.emoteTimer = null;
          this.emit();
        }, 3200);
        this.emit();
        return;
      }
      if (msg.type === 'kicked') {
        this.manualLeave = true;
        this.saveSession(null);
        this.room = null;
        this.status = 'idle';
        this.error = String(msg.reason || 'Removed from table by host.');
        this.closeSocket();
        this.emit();
        return;
      }
      if (msg.type === 'error') {
        this.error = String(msg.error || 'Server error');
        // If reconnect failed because session expired, clear saved session
        if (/expired|not found/i.test(this.error) && !this.room) {
          this.saveSession(null);
        }
        this.emit();
      }
    });

    ws.addEventListener('close', (ev) => {
      if (this.ws !== ws) return;
      if (this.connectTimer !== null) { clearTimeout(this.connectTimer); this.connectTimer = null; }
      this.ws = null;
      if (this.manualLeave) return;

      if (!opened) {
        this.status = 'offline';
        this.error = OFFLINE_MSG;
        this.emit();
        return;
      }

      // Unexpected drop while in a room: try automatic reconnect with token
      if (this.session && ev.code !== 4002 && ev.code !== 4003 && ev.code !== 4008) {
        this.status = 'reconnecting';
        this.reconnectAttempts += 1;
        const backoff = Math.min(8000, 800 * Math.pow(1.6, this.reconnectAttempts - 1));
        this.notice = 'Connection lost — reconnecting…';
        this.emit();
        this.reconnectTimer = window.setTimeout(() => {
          this.reconnectTimer = null;
          if (!this.manualLeave && this.session) this.resumeSavedSession();
        }, backoff);
      } else {
        this.status = 'offline';
        this.room = null;
        this.error = ev.reason || 'Disconnected from table.';
        this.emit();
      }
    });
  }

  private closeSocket() {
    if (this.ws) {
      const s = this.ws;
      this.ws = null;
      try { s.close(); } catch { /* ignore */ }
    }
  }

  private clearTimers() {
    if (this.connectTimer !== null) { clearTimeout(this.connectTimer); this.connectTimer = null; }
    if (this.reconnectTimer !== null) { clearTimeout(this.reconnectTimer); this.reconnectTimer = null; }
  }
}
