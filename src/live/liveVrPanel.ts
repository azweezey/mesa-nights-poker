// VR Control Panel "FRIENDS" tab renderer + keypad helper.
// Draws large, high-contrast, lazy-to-use buttons onto the 1280x860 VR panel canvas.
import { money } from '../rules';
import type { LiveClient } from './liveClient';

export type PanelButtonFn = (
  ctx: CanvasRenderingContext2D,
  id: string,
  x: number,
  y: number,
  w: number,
  h: number,
  label: string,
  opts?: { active?: boolean; disabled?: boolean; style?: 'gold' | 'green' | 'red'; font?: number }
) => void;

const KEYPAD_ROWS = [
  ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'J', 'K', 'L'],
  ['M', 'N', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X'],
  ['Y', 'Z', '2', '3', '4', '5', '6', '7', '8', '9', '⌫'],
];

// Draw the whole string, shrinking the font only as much as needed to fit the available width.
function fitLine(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, maxW: number, size: number) {
  let font = size;
  ctx.font = 'bold ' + font + 'px Arial, sans-serif';
  while (font > 18 && ctx.measureText(text).width > maxW) { font -= 1; ctx.font = 'bold ' + font + 'px Arial, sans-serif'; }
  ctx.fillText(text, x, y, maxW);
}

export function drawVrFriendsTab(
  ctx: CanvasRenderingContext2D,
  PANEL_W: number,
  live: LiveClient,
  proUnlocked: boolean,
  vrCodeDraft: string,
  panelButton: PanelButtonFn
) {
  const statusLabel =
    live.status === 'connected' ? 'CONNECTED' :
    live.status === 'connecting' ? 'CONNECTING…' :
    live.status === 'reconnecting' ? 'RECONNECTING…' :
    live.status === 'offline' ? 'SERVER OFFLINE' : 'READY';

  const statusColor =
    live.status === 'connected' ? '#8ef0b0' :
    live.status === 'offline' ? '#ffb0a0' : '#ffe28a';

  ctx.textAlign = 'left';
  ctx.fillStyle = '#f3d58a';
  ctx.font = 'bold 34px Arial, sans-serif';
  ctx.fillText('PLAY WITH FRIENDS  ·  HOLD & PULL', 50, 248);

  ctx.textAlign = 'right';
  ctx.fillStyle = statusColor;
  ctx.font = 'bold 28px Arial, sans-serif';
  ctx.fillText(statusLabel, PANEL_W - 50, 248);

  if (live.error) {
    ctx.textAlign = 'left';
    ctx.fillStyle = '#ffb0a0';
    ctx.font = 'bold 26px Arial, sans-serif';
    fitLine(ctx, live.error, 50, 286, PANEL_W - 100, 26);
  } else if (live.notice) {
    ctx.textAlign = 'left';
    ctx.fillStyle = '#9ff0e6';
    ctx.font = 'bold 26px Arial, sans-serif';
    fitLine(ctx, live.notice, 50, 286, PANEL_W - 100, 26);
  }

  // ---------- NOT IN A ROOM ----------
  if (!live.room) {
    const createLabel = proUnlocked ? 'CREATE PRIVATE TABLE' : 'CREATE TABLE (PRO)';
    panelButton(ctx, 'live:create', 50, 310, 560, 86, createLabel, { style: 'gold', font: 36 });
    panelButton(ctx, 'live:join', 640, 310, 370, 86, 'JOIN: ' + (vrCodeDraft || '______'), {
      style: 'green',
      font: 36,
      disabled: vrCodeDraft.length !== 6,
    });
    panelButton(ctx, 'live:clear', 1030, 310, 200, 86, 'CLEAR', { font: 34, disabled: vrCodeDraft.length === 0 });

    ctx.textAlign = 'left';
    ctx.fillStyle = '#cfe8e0';
    ctx.font = 'bold 26px Arial, sans-serif';
    ctx.fillText('JOIN WITH 6-CHAR CODE (FREE FOR GUESTS):', 50, 434);

    // Easy-to-hit VR code keypad
    const kw = 100;
    const kh = 78;
    const gap = 8;
    KEYPAD_ROWS.forEach((row, r) => {
      row.forEach((ch, c) => {
        const x = 50 + c * (kw + gap);
        const y = 456 + r * (kh + gap);
        const id = ch === '⌫' ? 'live:bksp' : 'live:key:' + ch;
        panelButton(ctx, id, x, y, kw, kh, ch, { font: 38 });
      });
    });

    ctx.textAlign = 'center';
    ctx.fillStyle = '#b9c2d4';
    ctx.font = '26px Arial, sans-serif';
    ctx.fillText('Play chips only · coach stays off with friends · 2–6 players at one table', PANEL_W / 2, 818);
    return;
  }

  // ---------- IN A ROOM ----------
  const room = live.room;
  const g = room.game;
  const sec = live.remainingTurnSec;

  ctx.fillStyle = '#0b2a2b';
  ctx.beginPath(); ctx.roundRect(50, 300, PANEL_W - 100, 84, 18); ctx.fill();
  ctx.strokeStyle = '#d8b25e'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.roundRect(50, 300, PANEL_W - 100, 84, 18); ctx.stroke();

  ctx.textAlign = 'left';
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 42px Arial, sans-serif';
  ctx.fillText('CODE: ' + room.code, 74, 344);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffe28a';
  ctx.font = 'bold 30px Arial, sans-serif';
  const phaseTxt = room.paused
    ? 'PAUSED BY HOST'
    : g.phase === 'betting' ? 'BETTING'
    : g.phase === 'decision1' ? 'DECISION 1' + (sec !== null ? ' · ' + sec + 's' : '')
    : g.phase === 'decision2' ? 'DECISION 2' + (sec !== null ? ' · ' + sec + 's' : '')
    : 'SHOWDOWN';
  ctx.fillText(phaseTxt, PANEL_W / 2 + 40, 344);

  panelButton(ctx, 'live:leave', PANEL_W - 260, 310, 196, 64, 'LEAVE', { style: 'red', font: 32 });

  // Seat rows (2 columns x 3 rows for up to 6 seats)
  const colW = 576;
  const rowH = 82;
  for (let i = 0; i < room.maxSeats; i++) {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const x = 50 + col * (colW + 28);
    const y = 404 + row * (rowH + 12);
    const seat = room.seats[i];
    const p = g.players.find((pl) => pl.seatIndex === i);

    ctx.fillStyle = seat ? (i === room.yourSeat ? 'rgba(26, 94, 86, 0.85)' : 'rgba(12, 38, 42, 0.85)') : 'rgba(8, 22, 26, 0.55)';
    ctx.beginPath(); ctx.roundRect(x, y, colW, rowH, 14); ctx.fill();
    ctx.strokeStyle = seat && i === room.yourSeat ? '#f3d58a' : 'rgba(243, 213, 138, 0.25)';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.roundRect(x, y, colW, rowH, 14); ctx.stroke();

    if (!seat) {
      ctx.textAlign = 'left'; ctx.fillStyle = '#6f8594'; ctx.font = 'bold 26px Arial, sans-serif';
      ctx.fillText(`Seat ${i + 1} · open`, x + 18, y + 44);
      continue;
    }

    ctx.textAlign = 'left';
    ctx.fillStyle = seat.connected ? '#ffffff' : '#ffb0a0';
    const tag = (seat.isHost ? '★ ' : '') + seat.name + (i === room.yourSeat ? ' (you)' : '');
    const textW = live.isHost && i !== room.yourSeat ? colW - 116 - 18 - 12 : colW - 36;
    fitLine(ctx, tag, x + 18, y + 30, textW, 28);

    ctx.fillStyle = '#cfe8e0';
    let sub = p ? money(p.bankroll) : '';
    if (!seat.connected) sub += ' · reconnecting';
    else if (g.phase === 'betting' && p) sub += p.ready ? ' · READY' : ' · picking bet';
    else if ((g.phase === 'decision1' || g.phase === 'decision2') && p) {
      sub += !p.inRound ? ' · sitting out' : p.decided ? ' · ' + String(p.lastDecision || 'decided').toUpperCase() : ' · DECIDING…';
    } else if (g.phase === 'showdown' && p && p.result) {
      const sign = p.net > 0 ? '+' : p.net < 0 ? '−' : '';
      sub += ` · ${p.result.hand.name} (${sign}${money(Math.abs(p.net))})`;
    }
    fitLine(ctx, sub, x + 18, y + 62, textW, 24);

    if (live.isHost && i !== room.yourSeat) {
      panelButton(ctx, 'live:kick:' + i, x + colW - 116, y + 14, 102, 54, 'KICK', { style: 'red', font: 26 });
    }
  }

  // Bottom bar: Host controls + Fixed Emotes
  const botY = 696;
  if (live.isHost) {
    if (g.phase === 'betting') {
      panelButton(ctx, 'live:start', 50, botY, 270, 74, 'DEAL NOW', { style: 'green', font: 34, disabled: room.paused });
    } else if (g.phase === 'showdown') {
      panelButton(ctx, 'live:next', 50, botY, 270, 74, 'NEXT ROUND', { style: 'green', font: 34, disabled: room.paused });
    }
    panelButton(ctx, 'live:pause', 340, botY, 230, 74, room.paused ? 'RESUME' : 'PAUSE', { style: 'gold', font: 34 });
  }

  const emoteStart = live.isHost ? 600 : 50;
  live.emotes.slice(0, 5).forEach((em, idx) => {
    panelButton(ctx, 'live:emote:' + em.id, emoteStart + idx * 124, botY, 114, 74, em.emoji, { font: 42 });
  });

  if (live.lastEmote) {
    ctx.textAlign = 'center';
    ctx.fillStyle = '#ffe28a';
    ctx.font = 'bold 28px Arial, sans-serif';
    fitLine(ctx, `${live.lastEmote.emoji} ${live.lastEmote.name}: ${live.lastEmote.label}`, PANEL_W / 2, 818, PANEL_W - 100, 26);
  }
}
