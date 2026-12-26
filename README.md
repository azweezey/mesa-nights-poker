# Mesa Nights Poker

An Arizona desert twilight poker lounge for the Meta Quest browser (and phones/desktop). Three-bet poker with 1, 2, or 3 hands at once. **Play chips only**: virtual $1,000 bankroll, free reset/rebuy, no real money.

**Live:** https://azweezey.github.io/mesa-nights-poker/

## Arizona desert lounge
- Sonoran twilight sky dome: deep indigo-violet overhead, dusty magenta, burnt terracotta, warm golden horizon glow, with softly twinkling desert stars up high.
- Layered mesa / red-rock butte silhouettes and saguaro cacti around the horizon, outside an open-air adobe terrace: low adobe walls with hammered-copper caps, arched side pillars with copper bands, timber beams, hanging copper lanterns, and a copper pendant over the table.
- Dark honed desert-slate floor with warm edge lighting, potted saguaros and agaves in terracotta planters, and two copper fire bowls with a warm amber glow.
- Deep turquoise / agave-teal felt with a brushed copper + gold southwestern diamond border, a **MESA NIGHTS POKER** arc, and copper-gold BET 1 / BET 2 / BET $ circles. The table rail and trim are warm walnut + brushed copper.
- Card backs (3D and phone tray): terracotta, deep turquoise, and brushed-gold Sonoran sun/diamond motif.
- HUD: warm adobe-charcoal glass, brushed copper borders, turquoise active pills, sunset-amber primary buttons.

## Mesa Nights music
- Built-in background player with three of Josh's own Mesa Nights tracks: **Show Me on the Floor**, **Barbie Is a Bitch** (mixed down from the stems), and **Choosin' Arizona**. 128 kbps stereo MP3, loudness-matched, about 8 MB total.
- HUD: `music` pill (play/pause), `»` next track, and a `♫ track name` readout, under the seat pills. In VR the 3D `MUSIC` and `NEXT ♫` buttons sit on the right side of the felt next to `SFX`.
- Music starts only when you tap `music` (no autoplay), at a gentle volume (0.28) so card/chip/win sounds stay clear. `sfx on/off` mutes only the sound effects.

## Controls
- **Quest (VR):** open the link in the Quest Browser, press **enter VR**. Point with controllers (trigger) or hands (pinch) at the 3D buttons: `$5 / $25 / $100` chip stack on the left, `SFX`, `MUSIC`, `NEXT ♫` and `1H / 2H / 3H` on the right, `DEAL`, `PULL BET 1 / 2`, `HOLD BET`, `NEXT HAND` on the felt edge. The paytable + status board is across the table.
- **Phone / desktop:** HUD buttons mirror the 3D buttons. `paytable`, `sfx on/off`, `reset $1,000`.
  - **Seats:** the `left` / `center` / `right` pills glide you (~450 ms) to one of 3 seated spots along the player side.
  - **Look:** drag with one finger (or the left mouse button). A press that moves less than ~10 px counts as a tap, so dragging never presses a 3D button by accident.
  - **Zoom:** pinch with two fingers (or scroll the mouse wheel).
  - **Stand / walk:** tap `stand / walk`, walk with the thumbstick or `WASD / arrow keys`, drag to look around. You stay inside the terrace and can't walk through the table. Tap `sit` (or any seat pill) to sit back down.
  - These controls are hidden and ignored while you're in VR.

## Playing 1, 2, or 3 hands at once
- Default is **3 hands**. Pick `1h` / `2h` / `3h` while betting.
- One shuffled 52-card deck per round. Each active spot gets 3 equal bets (circles `1`, `2`, `$`) and 3 face-up cards. The 2 community cards in the middle are shared.
- Decisions go **left -> center -> right** for bet 1, then community card 1 flips, then left -> center -> right for bet 2, then showdown. Each hand is scored on its own.
- The hand being decided gets a glowing gold frame. Phone portrait glides to the seat of the hand being decided and returns to center at showdown. Desktop and VR keep all spots in view (no forced camera movement in VR).

## Card readability
- **Card tray (phone/desktop HUD, hidden in VR):** during decisions it shows the active hand's 3 big cards (50x70 px on a 390 px phone) and the 2 shared cards (desert backs until they flip). At showdown it lists the shared cards and every hand with gold outlines on winning cards and a result badge.

## Rules
1. Pick a chip ($5 / $25 / $100) and press DEAL: three equal bets go into circles 1, 2 and $.
2. You get 3 cards face up, 2 community cards face down. Pull bet 1 or hold bet.
3. Community card 1 flips. Pull bet 2 or hold bet. The $ bet always stays.
4. Community card 2 flips. Your 3 cards + 2 community cards make a 5-card hand; every bet still up pays:

| Hand | Pays |
|---|---|
| Royal Flush | 1000:1 |
| Straight Flush | 200:1 |
| Four of a Kind | 50:1 |
| Full House | 11:1 |
| Flush | 8:1 |
| Straight | 5:1 |
| Three of a Kind | 3:1 |
| Two Pair | 2:1 |
| Pair of 10s or Better | 1:1 |
| Anything else | lose |

## Build
- `npm install`, `npm run build` (output `dist-local/`, base `/mesa-nights-poker/`)
- `node scripts/test-rules.mjs` rules + payout unit tests
- `node scripts/verify.mjs [url]` headless browser checks + proof screenshots in `proof/`
- Debug state: `window.__LIR__` (also `window.__LMRI__` / `window.__MNP__`), including `state().music`

## What's next
- Josh's headset check on Quest 3 (and Quest 2): desert look, card readability, music level, frame rate.
- Optional: Quest 3 color passthrough mixed reality (table on a real desk), strategy coach hints.
