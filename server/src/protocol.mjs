// Shared protocol helpers: validation, display names, room codes, reconnect tokens, fixed emotes.
import crypto from 'node:crypto';

export const CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
export const CODE_LENGTH = 6;
export const NAME_MAX_LEN = 16;

export const EMOTES = [
  { id: 'clap', emoji: '👏', label: 'Nice hand' },
  { id: 'fire', emoji: '🔥', label: 'Hot streak' },
  { id: 'cool', emoji: '😎', label: 'Cool' },
  { id: 'sweat', emoji: '😅', label: 'Close one' },
  { id: 'desert', emoji: '🏜️', label: 'Mesa Nights' },
];
const EMOTE_SET = new Set(EMOTES.map((e) => e.id));

export function isValidEmote(id) {
  return typeof id === 'string' && EMOTE_SET.has(id);
}

export function sanitizeName(raw, fallback = 'Player') {
  if (typeof raw !== 'string') return fallback;
  const cleaned = raw
    .normalize('NFKC')
    .replace(/[^A-Za-z0-9 _\-'.]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, NAME_MAX_LEN);
  return cleaned.length > 0 ? cleaned : fallback;
}

export function normalizeCode(raw) {
  if (typeof raw !== 'string') return '';
  return raw.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, CODE_LENGTH);
}

export function isValidCode(code) {
  if (typeof code !== 'string' || code.length !== CODE_LENGTH) return false;
  for (let i = 0; i < code.length; i++) {
    if (!CODE_ALPHABET.includes(code[i])) return false;
  }
  return true;
}

export function generateRoomCode(existingCodes) {
  for (let attempt = 0; attempt < 64; attempt++) {
    let code = '';
    for (let i = 0; i < CODE_LENGTH; i++) {
      code += CODE_ALPHABET[crypto.randomInt(CODE_ALPHABET.length)];
    }
    if (!existingCodes || !existingCodes.has(code)) return code;
  }
  throw new Error('Could not generate unique room code');
}

export function generateToken() {
  return crypto.randomBytes(24).toString('base64url');
}

export function cryptoShuffle(deck) {
  const arr = deck.slice();
  for (let i = arr.length - 1; i > 0; i--) {
    const j = crypto.randomInt(i + 1);
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}

export function parseClientMessage(raw, maxBytes = 4096) {
  const len = typeof raw === 'string' ? Buffer.byteLength(raw, 'utf8') : raw.length;
  if (len > maxBytes) return { ok: false, error: 'Message too large' };
  let msg;
  try {
    msg = JSON.parse(typeof raw === 'string' ? raw : raw.toString('utf8'));
  } catch {
    return { ok: false, error: 'Invalid JSON' };
  }
  if (!msg || typeof msg !== 'object' || Array.isArray(msg)) {
    return { ok: false, error: 'Message must be an object' };
  }
  if (typeof msg.type !== 'string' || msg.type.length === 0 || msg.type.length > 32) {
    return { ok: false, error: 'Invalid message type' };
  }
  return { ok: true, msg };
}
