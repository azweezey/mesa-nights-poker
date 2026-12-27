# Mesa Nights Poker

Arizona Desert Lounge 3D/VR Poker Strategy Trainer & Table Simulator for the Meta Quest Browser (also phones and desktop). Three-bet poker with 1, 2, or 3 hands at once. **Play chips only**: free virtual bankroll, no real money.

**Live:** https://azweezey.github.io/mesa-nights-poker/

## Pro Trainer features
- **Exact-EV Strategy Coach** with two modes: **Learn** (shows the best Hold / Pull play and its EV before you decide) and **Quiz** (grades your decision after you make it).
- **Trainer & Stats** sheet: accuracy, total EV, mistakes, and a decision log, with **CSV export**.
- **Turbo Deal**: halves every deal animation.
- **Starting Bankroll presets**: $1,000 / $2,500 / $5,000.
- **Quest 3 mixed reality**: `immersive-ar` passthrough puts the table in your real room (falls back to `immersive-vr`).
- **Free vs Pro Preview gate** with an upgrade card (checkout coming soon; play chips are always free).
- **Terms & Privacy** modal.
- Settings, coach mode, stats, and side-bet choices are saved in the browser.

## VR controls
- 3D **SETTINGS**, **SIDE BETS**, and **COACH** buttons right on the felt. `COACH` cycles OFF / LEARN / QUIZ without leaving VR.
- 3D **VR Music & Settings panel** at the table: music play/pause, previous/next track, volume, genre filter, SFX, coach mode, Turbo Deal, table height, side-bet toggles, and reset chips. Point and click with Quest controller rays or hand pinch.
- **Bonus-bet pads** tilted 18° toward you, so side bets are easy to see and tap in VR.
- Dedicated large-text **VR coach strip** (40 px) under the scoreboard.
- **300 ms double-pinch lock** in 3-hand mode, so a doubled pinch can't decide the next hand by accident.
- **TABLE − / TABLE +** step the table height (LOW 0.71 m / MID 0.75 m / HIGH 0.766 m), plus **RESET $1K**.
- Felt buttons: `$5 / $25 / $100` chips, `1H / 2H / 3H`, `DEAL`, `PULL BET 1 / 2`, `HOLD BET`, `NEXT HAND`.

## Phone / desktop
- HUD buttons mirror the table. Seats `left / center / right`, drag to look, pinch or scroll to zoom, `stand / walk` with the thumbstick or WASD.
- Settings sheet holds the Mesa Nights Music Player (search + genre filters), side-bet toggles, and the Pro Trainer section.
- Music uses only Josh's own Mesa Nights tracks.

## Build
- `npm install`, `npm run build` (output `dist-local/`, base `/mesa-nights-poker/`)
- `npm test` rules + payout unit tests; `node scripts/test-coach.mjs` coach / EV unit tests
- `node scripts/verify.mjs [url]` headless browser checks + proof screenshots in `proof/`
- Deploy: commit the contents of `dist-local/` to the `gh-pages` branch.

## What's next
- Installable Quest PWA (manifest, app icon, offline cache).
- WebXR hand gestures (pinch a chip, palm-down Hold Bet, pull-back Pull Bet, thumbs-up Deal).
- Josh's headset check on Quest 3: VR panel, bonus-bet pads, coach strip, passthrough.
