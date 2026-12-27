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

## Mesa Nights music + Settings
- The top bar has a compact `settings` pill (next to `paytable`). It opens **Settings**: a **Table SFX** on/off toggle, a **Background Music** play/pause toggle with the current track and a `next »` button, and an **open music player** button.
- **Mesa Nights Music Player**: Now Playing bar with track title, genre badge, `«` prev, play/pause, `»` next, and a volume slider. A search box (`Search catalog by song or genre...`) filters live, genre pills (`All`, `Late-Night R&B`, `Dance / Club`, `Conscious Hip-Hop`, `Political Hip-Hop`, `Holiday`) filter by genre, and the scrollable track list shows each song's title, album, and genre. Tapping a song plays it and highlights it. `close` returns to the table.
- Catalog (Josh's own Mesa Nights tracks only), 96 kbps stereo MP3, loudness-matched, about 16 MB total:

| Song | Genre | Album |
|---|---|---|
| Show Me on the Floor | Late-Night R&B | 2AM On Main Street |
| Choosin' Arizona | Late-Night R&B | 2AM On Main Street |
| Monsoon Heat | Late-Night R&B | 2AM On Main Street |
| Barbie Is a Bitch | Dance / Club | Mesa Nights Singles (mixed down from the stems) |
| Desert Heat | Conscious Hip-Hop | The People's Receipt |
| Say It Anyway | Political Hip-Hop | Say It Anyway |
| No Snow in Phoenix | Holiday | Mesa Nights Holiday Album |

- Music starts only from a tap (no autoplay), default volume 0.28 so card/chip/win sounds stay clear. The SFX toggle only affects sound effects.
- In VR the 3D `MUSIC`, `NEXT ♫`, and `SFX` buttons on the right side of the felt still work. The Settings and Music Player sheets are hidden in VR.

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


## Side bets
- **Settings → Active Side Bets**: on/off pill for each of the 5 original desert side bets, with a 1-line description. Default: **Desert Trio** + **Sunset Board** on; **Monsoon**, **Heat Wave**, **Triple Mesa** off. The choice is saved in `localStorage` (`mnp-sidebets-v1`).
- While betting, only the enabled side bets show as compact pills. Tap a pill to cycle **off → $5 → $10 → $25 → off**. Per-hand side bets (Desert Trio, Monsoon, Heat Wave) charge the amount once per hand and show `×2` / `×3`; Sunset Board and Triple Mesa charge once per deal. The deal button shows the full total. The bankroll guard skips any amount that would push main bets + side bets over your bankroll.
- **Desert Trio** (your 3 cards) pays right on the deal, before the first Hold/Pull decision: Pair 1:1, Flush 3:1, Straight 5:1, Three of a Kind 30:1, Straight Flush 40:1.
- **Sunset Board** (the 2 shared cards, at showdown): Suited Connectors 4:1 (A-2 and K-A count), Any Pair 2s–Ks 5:1, Pocket Aces 15:1.
- **Monsoon** (5-card hand, at showdown): Three of a Kind 3:1, Straight 5:1, Flush 8:1, Full House 15:1, Four of a Kind 50:1, Straight Flush 200:1, Royal Flush 1000:1.
- **Heat Wave** (5 cards, at showdown, best tier only): All Red or All Black 5:1, All Same Suit 12:1, All Court / Ace Cards (all J, Q, K, A) 25:1.
- **Triple Mesa** (3-hand mode only, at showdown): all 3 hands win 8:1; all 3 win and at least 2 are Two Pair or better 25:1. Hidden and ignored in 1h / 2h.
- Side-bet wins pay odds plus the side stake back. Results show as badges in the card tray (Desert Trio right after the deal, the rest at showdown). The **paytable** has a Side Bets section that marks which ones are active.
- Side-bet pills are phone/desktop HUD controls (hidden in VR like the rest of the HUD).

## VR comfort + reset chips
- Table felt lowered from 0.766 m to **0.75 m** (real seated poker-table height). The pedestal column shortens so the foot stays on the floor; cards, chips, shoe, tray, felt marks, 3D buttons and the paytable board move down with it.
- Dealt 3D cards tilt **16°** up toward the seated player, lifted just above the felt, so ranks and suits read while sitting back in the Quest.
- VR seat starts **0.95 m** back from the table center (was 0.62 m), so the near cards stay inside the headset's vertical view.
- VR-only 3D buttons on the dealer side of the felt: **TABLE − / TABLE +** step the table through **LOW 0.71 m / MID 0.75 m / HIGH 0.766 m**, and **RESET $1K**.
- Phone/desktop seated cameras and look targets drop by the same amount as the felt, so the phone framing and auto-glide Josh liked stay the same.
- **Reset chips ($1,000)** is at the top of **Settings** (phone/desktop), and the HUD `reset $1,000` stays. Both work any time, including mid-hand (the hand ends and the table clears). The automatic `rebuy $1,000` still appears when you're out of chips.

## Build
- `npm install`, `npm run build` (output `dist-local/`, base `/mesa-nights-poker/`)
- `node scripts/test-rules.mjs` rules + payout unit tests
- `node scripts/verify.mjs [url]` headless browser checks + proof screenshots in `proof/`
- Debug state: `window.__LIR__` (also `window.__LMRI__` / `window.__MNP__`), including `state().music`

## What's next
- Josh's headset check on Quest 3 (and Quest 2): desert look, card readability in VR with the lower table + tilted cards, table height buttons, reset chips, music level, side bets, frame rate.
- Optional: Quest 3 color passthrough mixed reality (table on a real desk), strategy coach hints.
