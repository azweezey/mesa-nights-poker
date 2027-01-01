// PM2 / production entry point: always starts the server.
// (index.mjs only auto-starts when run directly with `node src/index.mjs`,
// which fails under PM2's fork-mode loader.)
import { createLiveServer } from './index.mjs';

const live = createLiveServer();
live.start().then(({ host, port }) => {
  console.log(`[mesa-nights-poker-live] listening on http://${host}:${port} (ws: /ws, /poker-live/ws; health: /health, /poker-live/health)`);
});
const shutdown = () => live.close().then(() => process.exit(0));
process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
