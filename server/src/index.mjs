// Mesa Nights Poker Live — HTTP + WebSocket multiplayer server.
// Listens on 127.0.0.1:8790 by default behind nginx /poker-live/.
import http from 'node:http';
import { fileURLToPath } from 'node:url';
import { WebSocketServer } from 'ws';
import { loadConfig, isOriginAllowed } from './config.mjs';
import { parseClientMessage } from './protocol.mjs';
import { listGameModes } from './games/registry.mjs';
import { RoomManager } from './roomManager.mjs';

export function createLiveServer(overrides = {}, hooks = {}) {
  const config = loadConfig(overrides);
  const startedAt = Date.now();
  const rooms = new RoomManager(config, hooks);
  const connections = new Set();

  const server = http.createServer((req, res) => {
    const url = new URL(req.url || '/', 'http://localhost');
    if (req.method === 'GET' && (url.pathname === '/health' || url.pathname === '/poker-live/health')) {
      const body = JSON.stringify({
        ok: true,
        service: 'mesa-nights-poker-live',
        uptimeSec: Math.floor((Date.now() - startedAt) / 1000),
        connections: connections.size,
        ...rooms.stats(),
        modes: listGameModes(),
      });
      res.writeHead(200, {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'no-store',
      });
      res.end(body);
      return;
    }
    res.writeHead(404, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ ok: false, error: 'Not found' }));
  });

  const wss = new WebSocketServer({
    noServer: true,
    maxPayload: config.maxMessageBytes,
  });

  server.on('upgrade', (req, socket, head) => {
    const url = new URL(req.url || '/', 'http://localhost');
    if (url.pathname !== '/ws' && url.pathname !== '/poker-live/ws') {
      socket.write('HTTP/1.1 404 Not Found\r\nConnection: close\r\n\r\n');
      socket.destroy();
      return;
    }
    const origin = req.headers.origin;
    if (!isOriginAllowed(origin, config.allowedOrigins)) {
      socket.write('HTTP/1.1 403 Forbidden\r\nConnection: close\r\n\r\n');
      socket.destroy();
      return;
    }
    if (connections.size >= config.maxConnections) {
      socket.write('HTTP/1.1 503 Service Unavailable\r\nConnection: close\r\n\r\n');
      socket.destroy();
      return;
    }
    wss.handleUpgrade(req, socket, head, (ws) => {
      wss.emit('connection', ws, req);
    });
  });

  wss.on('connection', (ws) => {
    connections.add(ws);
    ws.isAlive = true;
    let boundRoom = null;
    let boundSeat = null;
    let msgTimestamps = [];

    ws.on('pong', () => { ws.isAlive = true; });

    const sendError = (error) => {
      if (ws.readyState === 1) ws.send(JSON.stringify({ type: 'error', error }));
    };

    ws.on('message', (data) => {
      // Sliding-window rate limit per connection
      const now = Date.now();
      msgTimestamps = msgTimestamps.filter((t) => now - t < config.rateLimitWindowMs);
      if (msgTimestamps.length >= config.rateLimitMax) {
        sendError('Rate limit exceeded. Slow down.');
        try { ws.close(4008, 'Rate limit exceeded'); } catch {}
        return;
      }
      msgTimestamps.push(now);

      const parsed = parseClientMessage(data, config.maxMessageBytes);
      if (!parsed.ok) {
        sendError(parsed.error);
        return;
      }
      const msg = parsed.msg;

      if (msg.type === 'ping') {
        if (ws.readyState === 1) ws.send(JSON.stringify({ type: 'pong', serverNow: Date.now() }));
        return;
      }

      if (msg.type === 'create_room') {
        if (boundRoom && boundSeat) rooms.leaveRoom(boundRoom, boundSeat, 'left');
        const res = rooms.createRoom(ws, msg);
        if (!res.ok) return sendError(res.error);
        boundRoom = res.room;
        boundSeat = res.seat;
        return;
      }

      if (msg.type === 'join_room') {
        if (boundRoom && boundSeat) rooms.leaveRoom(boundRoom, boundSeat, 'left');
        const res = rooms.joinRoom(ws, msg);
        if (!res.ok) return sendError(res.error);
        boundRoom = res.room;
        boundSeat = res.seat;
        return;
      }

      if (!boundRoom || !boundSeat) {
        sendError('Join or create a table first.');
        return;
      }

      const res = rooms.handleMessage(boundRoom, boundSeat, msg);
      if (msg.type === 'leave') {
        boundRoom = null;
        boundSeat = null;
      }
      if (res && !res.ok) sendError(res.error);
    });

    ws.on('close', () => {
      connections.delete(ws);
      if (boundRoom && boundSeat) {
        rooms.handleDisconnect(boundRoom, boundSeat);
        boundRoom = null;
        boundSeat = null;
      }
    });
  });

  const heartbeat = setInterval(() => {
    for (const ws of connections) {
      if (!ws.isAlive) {
        ws.terminate();
        continue;
      }
      ws.isAlive = false;
      try { ws.ping(); } catch {}
    }
  }, config.heartbeatMs);
  if (heartbeat.unref) heartbeat.unref();

  return {
    config,
    rooms,
    server,
    wss,
    start() {
      return new Promise((resolve, reject) => {
        server.once('error', reject);
        server.listen(config.port, config.host, () => {
          server.off('error', reject);
          const addr = server.address();
          resolve({ host: addr.address, port: addr.port });
        });
      });
    },
    close() {
      clearInterval(heartbeat);
      rooms.destroy();
      for (const ws of connections) {
        try { ws.terminate(); } catch {}
      }
      connections.clear();
      return new Promise((resolve) => {
        wss.close(() => server.close(() => resolve()));
      });
    },
  };
}

// Run directly when executed via `node src/index.mjs`
const isMain = process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1];
if (isMain) {
  const live = createLiveServer();
  live.start().then(({ host, port }) => {
    console.log(`[mesa-nights-poker-live] listening on http://${host}:${port} (ws: /ws, /poker-live/ws; health: /health, /poker-live/health)`);
  });
  const shutdown = () => live.close().then(() => process.exit(0));
  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}
