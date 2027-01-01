# Deploying Mesa Nights Poker Live to EC2

This server runs the private multiplayer tables for Mesa Nights Poker (**play chips only**, in-memory rooms, no database, no secrets).
- Process name (PM2): `mesa-nights-poker-live`
- Local bind: `127.0.0.1:8790` (leaves `8787` untouched for the separate `/poker/` checkout backend)
- Public endpoints behind nginx on `mesanights.vip`:
  - Health: `GET https://mesanights.vip/poker-live/health`
  - WebSocket: `wss://mesanights.vip/poker-live/ws`

## Prerequisites on EC2
- Ubuntu with Node 24 (`node -v` >= 22.6 so `src/rules.ts` imports natively)
- PM2 installed globally (`pm2 -v`)
- nginx already serving `https://mesanights.vip`

## 1. Copy files to EC2
Keep `server/` and `src/rules.ts` in their relative layout (e.g., under `/opt/mesa-nights-poker-live/`), because `server/src/games/holdPull.mjs` imports `../../../src/rules.ts` so payouts match the frontend 100%.

```bash
# On EC2:
sudo mkdir -p /opt/mesa-nights-poker-live/src /opt/mesa-nights-poker-live/server
sudo chown -R $USER:$USER /opt/mesa-nights-poker-live

# From your build machine (or git pull on EC2):
rsync -av --exclude node_modules ./server/ ec2:/opt/mesa-nights-poker-live/server/
rsync -av ./src/rules.ts ec2:/opt/mesa-nights-poker-live/src/rules.ts
```

## 2. Install production dependencies & start with PM2
```bash
cd /opt/mesa-nights-poker-live/server
npm ci --omit=dev

# Start under PM2 bound to 127.0.0.1:8790
HOST=127.0.0.1 PORT=8790 \
ALLOWED_ORIGINS="https://azweezey.github.io,https://mesanights.vip" \
pm2 start src/index.mjs --name mesa-nights-poker-live --time

pm2 save
```

Verify locally on EC2 before touching nginx:
```bash
curl -s http://127.0.0.1:8790/health
# Expected: {"ok":true,"service":"mesa-nights-poker-live",...,"modes":[{"id":"hold-pull",...}]}
```

## 3. Add nginx proxy & reload
First back up the active nginx site config for `mesanights.vip`:
```bash
SITE_CONF=/etc/nginx/sites-available/mesanights.vip
sudo cp "$SITE_CONF" "${SITE_CONF}.bak.$(date +%Y%m%d-%H%M%S)"
```

Insert the `location /poker-live/ { ... }` block from `server/nginx-poker-live.conf` inside the `server { ... }` block for `mesanights.vip` (SSL / port 443), then validate and reload:
```bash
sudo nginx -t && sudo systemctl reload nginx
```

## 4. Verify live health check
```bash
curl -i https://mesanights.vip/poker-live/health
# Expected: HTTP/2 200 and JSON {"ok":true,"service":"mesa-nights-poker-live",...}
```

## 5. Rollback
If anything goes wrong:
```bash
# 1. Stop and remove the PM2 process
pm2 stop mesa-nights-poker-live && pm2 delete mesa-nights-poker-live && pm2 save

# 2. Restore the nginx backup and reload
sudo cp "${SITE_CONF}.bak.<timestamp>" "$SITE_CONF"
sudo nginx -t && sudo systemctl reload nginx
```
