// Runtime configuration for Mesa Nights Poker Live server.
// All limits and origins are configurable via environment variables; no secrets needed.

function envInt(name, fallback, min = 1) {
  const raw = process.env[name];
  if (!raw) return fallback;
  const n = Number.parseInt(raw, 10);
  return Number.isFinite(n) && n >= min ? n : fallback;
}

export function loadConfig(overrides = {}) {
  const defaultOrigins = [
    'https://azweezey.github.io',
    'https://mesanights.vip',
    'http://localhost',
    'http://127.0.0.1',
  ];
  const envOrigins = process.env.ALLOWED_ORIGINS
    ? process.env.ALLOWED_ORIGINS.split(',').map((s) => s.trim()).filter(Boolean)
    : defaultOrigins;

  return {
    host: process.env.HOST || '127.0.0.1',
    port: envInt('PORT', 8790, 0),
    allowedOrigins: envOrigins,
    maxRooms: envInt('MAX_ROOMS', 100),
    maxConnections: envInt('MAX_CONNECTIONS', 600),
    maxMessageBytes: envInt('MAX_MESSAGE_BYTES', 4096, 256),
    rateLimitMax: envInt('RATE_LIMIT_MAX', 30),
    rateLimitWindowMs: envInt('RATE_LIMIT_WINDOW_MS', 2000, 100),
    turnTimeoutMs: envInt('TURN_TIMEOUT_MS', 25000, 200),
    roomIdleMs: envInt('ROOM_IDLE_MS', 30 * 60 * 1000, 1000),
    reconnectGraceMs: envInt('RECONNECT_GRACE_MS', 5 * 60 * 1000, 500),
    emoteCooldownMs: envInt('EMOTE_COOLDOWN_MS', 1500, 100),
    heartbeatMs: envInt('HEARTBEAT_MS', 25000, 1000),
    ...overrides,
  };
}

export function isOriginAllowed(origin, allowedOrigins) {
  if (typeof origin !== 'string' || !origin) return false;
  let parsed;
  try {
    parsed = new URL(origin);
  } catch {
    return false;
  }
  const normalized = parsed.origin.toLowerCase();
  const hostOnly = (parsed.protocol + '//' + parsed.hostname).toLowerCase();
  for (const entry of allowedOrigins) {
    const e = entry.toLowerCase().replace(/\/$/, '');
    if (normalized === e) return true;
    // Allow any port on localhost / 127.0.0.1 when listed without a port
    if ((e === 'http://localhost' || e === 'http://127.0.0.1') && hostOnly === e) return true;
  }
  return false;
}
