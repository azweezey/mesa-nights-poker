// DOM UI controller for Play with Friends modal (#friends) and live multiplayer HUD (#live-bar).
import { money } from '../rules';
import {
  savedDisplayName,
  saveDisplayName,
  shareLinkForCode,
  type LiveClient,
} from './liveClient';

export interface LiveUiHooks {
  live: LiveClient;
  proUnlocked: () => boolean;
  requireProHost: () => boolean;
  closeOtherSheets: () => void;
  onUnlockAudio: () => void;
  inVr: () => boolean;
}

const el = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;

export function initLiveUi(hooks: LiveUiHooks) {
  const { live } = hooks;
  const modal = el('friends');
  const bar = el('live-bar');
  const nameInput = el<HTMLInputElement>('friends-name');
  const codeInput = el<HTMLInputElement>('friends-code');
  const createBtn = el<HTMLButtonElement>('friends-create');
  const joinBtn = el<HTMLButtonElement>('friends-join');
  const resumeBtn = el<HTMLButtonElement>('friends-resume');
  const copyBtn = el<HTMLButtonElement>('friends-copy-link');
  const leaveBtn = el<HTMLButtonElement>('friends-leave');
  const startBtn = el<HTMLButtonElement>('friends-start');
  const pauseBtn = el<HTMLButtonElement>('friends-pause');

  nameInput.value = savedDisplayName();

  function openFriends() {
    hooks.closeOtherSheets();
    modal.hidden = false;
    render();
  }

  function closeFriends() {
    modal.hidden = true;
  }

  el('friends-btn').addEventListener('click', () => { hooks.onUnlockAudio(); openFriends(); });
  el('open-friends').addEventListener('click', () => { hooks.onUnlockAudio(); openFriends(); });
  el('friends-close').addEventListener('click', closeFriends);
  modal.addEventListener('click', (e) => { if (e.target === modal) closeFriends(); });

  nameInput.addEventListener('change', () => {
    nameInput.value = saveDisplayName(nameInput.value);
  });

  codeInput.addEventListener('input', () => {
    codeInput.value = codeInput.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6);
  });

  createBtn.addEventListener('click', () => {
    hooks.onUnlockAudio();
    if (!hooks.requireProHost()) return;
    live.createRoom(nameInput.value || savedDisplayName(), 'hold-pull');
  });

  joinBtn.addEventListener('click', () => {
    hooks.onUnlockAudio();
    live.joinRoom(codeInput.value, nameInput.value || savedDisplayName());
  });

  resumeBtn.addEventListener('click', () => {
    hooks.onUnlockAudio();
    live.resumeSavedSession();
  });

  copyBtn.addEventListener('click', async () => {
    if (!live.room) return;
    const link = shareLinkForCode(live.room.code);
    try {
      await navigator.clipboard.writeText(link);
      copyBtn.textContent = 'link copied!';
      setTimeout(() => { copyBtn.textContent = 'copy share link'; }, 1800);
    } catch {
      copyBtn.textContent = link;
      setTimeout(() => { copyBtn.textContent = 'copy share link'; }, 3000);
    }
  });

  leaveBtn.addEventListener('click', () => {
    hooks.onUnlockAudio();
    live.leave();
    closeFriends();
  });

  startBtn.addEventListener('click', () => {
    hooks.onUnlockAudio();
    if (!live.room) return;
    if (live.room.game.phase === 'showdown') live.nextRound();
    else live.startRound();
  });

  pauseBtn.addEventListener('click', () => {
    hooks.onUnlockAudio();
    if (!live.room) return;
    live.setPaused(!live.room.paused);
  });

  // Render fixed emote buttons once
  const emotesRow = el('friends-emotes');
  function renderEmoteButtons() {
    emotesRow.innerHTML = '';
    for (const em of live.emotes) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'pill live-emote-btn';
      b.textContent = em.emoji;
      b.title = em.label;
      b.setAttribute('aria-label', em.label);
      b.addEventListener('click', () => {
        hooks.onUnlockAudio();
        live.sendEmote(em.id);
      });
      emotesRow.appendChild(b);
    }
  }
  renderEmoteButtons();

  function statusText(): string {
    switch (live.status) {
      case 'connected': return 'Connected';
      case 'connecting': return 'Connecting…';
      case 'reconnecting': return 'Reconnecting…';
      case 'offline': return 'Server offline';
      default: return 'Not connected';
    }
  }

  function render() {
    const pro = hooks.proUnlocked();
    const stEl = el('friends-status');
    stEl.textContent = statusText();
    stEl.className = 'live-pill live-st-' + live.status;

    const msgEl = el('friends-msg');
    const txt = live.error || live.notice;
    msgEl.hidden = !txt;
    msgEl.textContent = txt;
    msgEl.classList.toggle('is-err', Boolean(live.error));

    const inRoom = live.room !== null;
    el('friends-lobby').hidden = inRoom;
    el('friends-room').hidden = !inRoom;

    const fBtn = el('friends-btn');
    fBtn.textContent = inRoom ? 'live' : 'friends';
    fBtn.classList.toggle('sel', inRoom);

    createBtn.textContent = pro ? 'create private table (Hold & Pull)' : 'create private table (Pro)';
    createBtn.classList.toggle('locked', !pro);

    const saved = live.canResumeSavedSession();
    resumeBtn.hidden = inRoom || !saved;
    if (saved) resumeBtn.textContent = 'reconnect to ' + saved.code;

    // Room sheet content
    if (inRoom && live.room) {
      const room = live.room;
      const g = room.game;
      el('friends-room-code').textContent = room.code;
      const seatsEl = el('friends-seats');
      seatsEl.innerHTML = '';

      for (let i = 0; i < room.maxSeats; i++) {
        const seat = room.seats[i];
        const p = g.players.find((pl) => pl.seatIndex === i);
        const row = document.createElement('div');
        row.className = 'live-seat-row' + (seat && i === room.yourSeat ? ' is-me' : '') + (!seat ? ' is-empty' : '');

        if (!seat) {
          row.innerHTML = `<span class="ls-name">Seat ${i + 1} · open</span>`;
          seatsEl.appendChild(row);
          continue;
        }

        const left = document.createElement('div');
        left.className = 'ls-info';
        const nm = document.createElement('b');
        nm.className = 'ls-name';
        nm.textContent = (seat.isHost ? '★ ' : '') + seat.name + (i === room.yourSeat ? ' (you)' : '');
        const sub = document.createElement('span');
        sub.className = 'ls-sub';

        let detail = p ? money(p.bankroll) : '';
        if (!seat.connected) detail += ' · disconnected';
        else if (g.phase === 'betting' && p) detail += p.ready ? ' · ready' : ' · picking bet';
        else if ((g.phase === 'decision1' || g.phase === 'decision2') && p) {
          detail += !p.inRound ? ' · sitting out' : p.decided ? ' · ' + (p.lastDecision || 'decided') : ' · deciding…';
        } else if (g.phase === 'showdown' && p && p.result) {
          const sign = p.net > 0 ? '+' : p.net < 0 ? '−' : '';
          detail += ` · ${p.result.hand.name} (${sign}${money(Math.abs(p.net))})`;
        }
        sub.textContent = detail;
        left.append(nm, sub);
        row.appendChild(left);

        if (live.isHost && i !== room.yourSeat) {
          const kb = document.createElement('button');
          kb.type = 'button';
          kb.className = 'small live-kick-btn';
          kb.textContent = 'kick';
          kb.addEventListener('click', () => { hooks.onUnlockAudio(); live.kick(i); });
          row.appendChild(kb);
        }
        seatsEl.appendChild(row);
      }

      const hostBar = el('friends-host-bar');
      hostBar.hidden = !live.isHost;
      if (live.isHost) {
        startBtn.hidden = g.phase === 'decision1' || g.phase === 'decision2';
        startBtn.textContent = g.phase === 'showdown' ? 'next round' : 'deal now';
        startBtn.disabled = room.paused;
        pauseBtn.textContent = room.paused ? 'resume table' : 'pause table';
      }
    }

    // Live table HUD strip (shown only when in a room and not in VR, compact & clear of table logo)
    const showBar = inRoom && !hooks.inVr();
    bar.hidden = !showBar;
    const vb = document.getElementById('viewbar');
    if (vb) vb.classList.toggle('live-hide-mobile', inRoom);
    if (inRoom && live.room) {
      const room = live.room;
      const g = room.game;
      const sec = live.remainingTurnSec;
      const phaseBadge = room.paused
        ? 'PAUSED'
        : g.phase === 'betting' ? 'BETTING'
        : g.phase === 'decision1' ? 'BET 1' + (sec !== null ? ' · ' + sec + 's' : '')
        : g.phase === 'decision2' ? 'BET 2' + (sec !== null ? ' · ' + sec + 's' : '')
        : 'SHOWDOWN';

      bar.innerHTML = '';
      const head = document.createElement('button');
      head.type = 'button';
      head.className = 'live-bar-head';
      head.innerHTML = `<span class="live-dot live-st-${live.status}"></span><b>${room.code}</b><span class="live-phase">${phaseBadge}</span>`;
      head.addEventListener('click', () => { hooks.onUnlockAudio(); openFriends(); });
      bar.appendChild(head);

      const chips = document.createElement('div');
      chips.className = 'live-bar-seats';
      for (const s of room.seats) {
        if (!s) continue;
        const p = g.players.find((pl) => pl.seatIndex === s.seatIndex);
        const tag = document.createElement('span');
        const needsAct = (g.phase === 'decision1' || g.phase === 'decision2') && p && p.inRound && !p.decided && !room.paused;
        tag.className = 'live-seat-chip'
          + (s.seatIndex === room.yourSeat ? ' me' : '')
          + (needsAct ? ' turn' : '')
          + (!s.connected ? ' off' : '');

        let stateTxt = '';
        if (!s.connected) stateTxt = 'offline';
        else if (g.phase === 'betting' && p) stateTxt = p.ready ? 'ready' : money(p.bankroll);
        else if ((g.phase === 'decision1' || g.phase === 'decision2') && p) {
          stateTxt = !p.inRound ? 'out' : p.decided ? String(p.lastDecision || 'done') : 'turn…';
        } else if (g.phase === 'showdown' && p && p.result) {
          const sign = p.net > 0 ? '+' : p.net < 0 ? '−' : '';
          stateTxt = `${p.result.hand.name} ${sign}${money(Math.abs(p.net))}`;
        }
        tag.textContent = `${s.name}: ${stateTxt}`;
        chips.appendChild(tag);
      }
      bar.appendChild(chips);

      if (live.lastEmote) {
        const em = document.createElement('span');
        em.className = 'live-bar-emote';
        em.textContent = `${live.lastEmote.emoji} ${live.lastEmote.name}`;
        bar.appendChild(em);
      }
    }
    placeBar();
  }

  // Tick timer display once per second while in a timed decision
  window.setInterval(() => {
    if (live.room && live.room.turnDeadline && !live.room.paused) render();
  }, 500);

  // Check ?table=CODE invite link on load
  try {
    const invite = new URLSearchParams(location.search).get('table');
    if (invite) {
      const clean = invite.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6);
      if (clean.length === 6) {
        codeInput.value = clean;
        openFriends();
      }
    }
  } catch { /* ignore */ }

  // Keep the bar directly under the actual top bar, and the desktop seat controls under the bar.
  function placeBar() {
    const top = document.getElementById('top');
    const vb = document.getElementById('viewbar');
    if (bar.hidden) { if (vb) vb.classList.remove('live-below'); return; }
    if (top) {
      let bottom = 0;
      for (const c of Array.from(top.children)) {
        const r = c.getBoundingClientRect();
        if (r.height > 0) bottom = Math.max(bottom, r.bottom);
      }
      if (bottom > 0) bar.style.top = Math.ceil(bottom + 6) + 'px';
    }
    if (vb) {
      vb.style.setProperty('--live-below', Math.ceil(bar.getBoundingClientRect().bottom + 8) + 'px');
      vb.classList.add('live-below');
    }
  }
  if (typeof ResizeObserver !== 'undefined') {
    const ro = new ResizeObserver(() => placeBar());
    ro.observe(bar);
    const top = document.getElementById('top');
    if (top) { ro.observe(top); for (const c of Array.from(top.children)) ro.observe(c); }
  }
  window.addEventListener('resize', placeBar);
  window.addEventListener('resize', () => requestAnimationFrame(() => placeBar()));

  return { openFriends, closeFriends, render };
}
