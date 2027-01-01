# Mesa Nights Poker

Arizona Desert Lounge 3D/VR Poker Strategy Trainer & Table Simulator for the Meta Quest Browser (also phones and desktop). Three-bet poker with 1, 2, or 3 hands at once. **Play chips only**: free virtual bankroll, no real money.

**Live:** https://azweezey.github.io/mesa-nights-poker/


## Game modes
Hold & Pull is the default on first load. Switch games from **Settings → Game mode** (desktop / phone) or from the **GAME MODE** row at the top of the VR Settings tab. The choice is saved in this browser (`mnp-game-mode-v1`). Switching mid-hand returns the table to betting and refunds chips still in play (unresolved Hold & Pull bets and side bets, or the Desert 3-Card ante and Cactus Pair, or the Desert Hold'em ante, blind and Mesa Trips, or the Desert 5-Card Stud ante and Saguaro Bonus, or the Jacks or Better coin bet before the draw, or the Desert Blackjack main bet and split / double bets).

Ready now: **Hold & Pull**, **Desert 3-Card**, **Desert Hold'em**, **Desert 5-Card Stud**, **Jacks or Better**, **Desert Blackjack**, **Mesa Ring Hold'em**. With 7 ready modes, the VR Settings GAME MODE buttons show as a 4 + 3 grid.

### Desert 3-Card
Ante / Play poker against the dealer, one hand.
- Pick a chip for the **Ante**. Optional **Cactus Pair** side bet (same size as the Ante) is the pill above the chips, or the **CACTUS** button in VR. The deal also keeps enough chips for the Play bet.
- You get 3 cards face up at the center spot. The dealer gets 3 cards face down across the table.
- **PLAY** posts a Play bet equal to the Ante. **FOLD** forfeits the Ante and the Cactus Pair.
- Dealer qualifies with Queen-high or better.
  - You beat the dealer: Ante 1:1 and Play 1:1.
  - Tie: Ante and Play push.
  - Dealer beats you: Ante and Play lose.
  - Dealer does not qualify: Ante pays 1:1, Play pushes.
- **Ante bonus**, paid whenever you play, whatever the dealer holds: Straight Flush 5:1, Three of a Kind 4:1, Straight 1:1.
- **Cactus Pair**, paid when you play: Straight Flush 40:1, Three of a Kind 30:1, Straight 6:1, Flush 3:1, Pair 1:1.
- 3-card ranking: Straight Flush, Three of a Kind, Straight, Flush, Pair, High Card. A-2-3 is a straight, and a straight beats a flush.
- Pro Trainer coach uses exact EV over every dealer hand (Q-6-4 or better plays). Learn shows PLAY / FOLD, Quiz grades the choice. In VR, thumbs up = PLAY and thumbs down = FOLD.

### Desert Hold'em
Heads-up Hold'em against the dealer, one hand.
- Post equal **Ante** and **Blind** bets (the chosen chip each). Optional **Mesa Trips** side bet (same size) is the pill above the chips, or the **TRIPS** button in VR. The deal also keeps enough chips for a 4× Play bet.
- You get 2 cards face up at center-front, the dealer gets 2 face down across the table, and 5 community cards lie face down in a row between them.
- **Preflop:** BET 4×, BET 3× or CHECK. A bet reveals everything and goes to showdown. CHECK reveals the flop.
- **Flop:** BET 2× or CHECK. BET 2× reveals the turn and river and goes to showdown. CHECK reveals the turn and river.
- **River:** BET 1× or FOLD. FOLD forfeits the Ante and Blind. Mesa Trips still pays if your best 5-card hand is Three of a Kind or better, even on a fold.
- Showdown, best 5 of 7 cards. The dealer qualifies with a Pair or better.
  - You beat the dealer: Play 1:1, Ante 1:1, Blind per the Blind paytable (pushes with Three of a Kind or less).
  - Tie: Ante, Blind and Play push.
  - Dealer beats you: Ante, Blind and Play lose.
  - Dealer does not qualify (no pair): the Ante pushes whatever happens; Play and Blind still settle against the dealer.
- **Blind paytable** (when you win): Royal Flush 500:1, Straight Flush 50:1, Four of a Kind 10:1, Full House 3:1, Flush 3:2, Straight 1:1.
- **Mesa Trips**: Royal Flush 50:1, Straight Flush 40:1, Four of a Kind 30:1, Full House 8:1, Flush 6:1, Straight 5:1, Three of a Kind 3:1.
- A-2-3-4-5 is the lowest straight.
- Coach: preflop uses the standard 4×-or-check chart (any Ace, K-2s+, K-5o+, Q-6s+, Q-8o+, J-8s+, J-10o, pairs 33+; 3× is never the best play). Flop bets 2× with Two Pair or better, a hidden pair of 3s+, or 4 to a flush with a hole card of 10+. River compares the exact EV of BET 1× against FOLD over all 990 unseen dealer hands. Learn shows the best play and highlights its button, Quiz grades each street. In VR, thumbs up = the main bet (4× / 2× / 1×), thumbs down = CHECK (or FOLD on the river), OK = DEAL, left palm up = menu.

### Desert 5-Card Stud
Classic 5-card stud against the dealer, one hand.
- Pick a chip for the **Ante**. Optional **Saguaro Bonus** side bet (same size as the Ante) is the pill above the chips, or the **BONUS** button in VR. The deal also keeps 2× the Ante in reserve so RAISE 2× is always possible.
- You get 5 cards face up at center-front. The dealer gets 5 cards across the table: the leftmost 4 face down, the 5th (rightmost) face up.
- **RAISE 2×** posts a Raise of twice the Ante, flips the dealer's 4 hidden cards, and goes to showdown. **FOLD** forfeits the Ante. Saguaro Bonus still pays if your 5 cards are a Flush or better, even on a fold.
- Showdown. The dealer qualifies with Ace-King high or better (any Pair or better, or a high-card hand with an Ace and a King).
  - You beat a qualifying dealer: Ante 1:1, Raise per the Raise paytable.
  - Tie: Ante and Raise push.
  - A qualifying dealer beats you: Ante and Raise lose.
  - Dealer does not qualify (worse than Ace-King high): Ante pays 1:1 and the Raise pushes, whatever the hands.
- **Raise paytable** (when you beat a qualifying dealer): Royal Flush 100:1, Straight Flush 50:1, Four of a Kind 20:1, Full House 7:1, Flush 5:1, Straight 4:1, Three of a Kind 3:1, Two Pair 2:1, One Pair or High Card 1:1.
- **Saguaro Bonus**, independent of the dealer and of qualification, pays even on a fold: Royal Flush 500:1, Straight Flush 100:1, Four of a Kind 50:1, Full House 25:1, Flush 10:1.
- Standard 5-card ranking. A-2-3-4-5 is the lowest straight.
- Coach: the classic optimal strategy from your 5 cards and the dealer's upcard. Always RAISE with any Pair or better; always FOLD with less than Ace-King high. With Ace-King high, RAISE if the dealer's upcard is 2 through Q and matches one of your cards, or the upcard is an A or K and you hold a Q or J, or the upcard doesn't match your cards, you hold a Q, and the upcard is lower than your 4th-highest card; otherwise FOLD. Learn shows RAISE 2× / FOLD and highlights its button, Quiz grades the choice. In VR, thumbs up = RAISE 2×, thumbs down = FOLD, OK = DEAL, left palm up = menu.

### Jacks or Better
Classic full-pay 9/6 video poker, one hand.
- Pick a chip and **1 to 5 coins** (default 5, for the 5-coin Royal Flush bonus). Each coin is the selected chip, so 5 coins at $25 is a $125 bet. The coin buttons sit above the chips; in VR the **COINS** button cycles 1 to 5.
- **DEAL** posts the bet and deals 5 cards face up across the center of the felt.
- Tap or click a card (on the 3D table or in the card tray) to **HOLD** it. Held cards lift slightly and get a glowing **HOLD** badge. **CLEAR HOLDS** releases them all.
- **DRAW** replaces every card that is not held. The final hand pays coins back, stake included:
  - Royal Flush: 250 / 500 / 750 / 1000 coins for 1 to 4 coins, **4000** coins at 5 coins.
  - Straight Flush 50, Four of a Kind 25, Full House 9, Flush 6, Straight 4, Three of a Kind 3, Two Pair 2, Jacks or Better (pair of J, Q, K or A) 1 per coin.
  - A low pair (2 to 10) or nothing pays 0.
- After the draw, **DEAL** starts the next hand.
- Coach: exact EV for all 32 hold combinations. Holds of 2 to 5 cards are enumerated; holding 1 or 0 cards uses exact counting by rank and suit, and the 5-coin Royal bonus is included. Learn shows the best hold, marks those cards BEST on the tray and with rings on the felt, and offers **apply hint**. Quiz grades the holds you drew with and shows the EV lost in coins. In VR, OK = DEAL (or DRAW once dealt), thumbs up = DRAW (or DEAL), thumbs down = CLEAR HOLDS, left palm up = menu. In VR, point at a card or its HOLD pad and pinch or pull the trigger to hold it.


### Desert Blackjack
Classic 6-deck blackjack against the dealer. The dealer stands on all 17s (S17), and a natural blackjack pays 3:2.
- Post a **Main Bet** (the selected chip), plus the optional **Sunburst Pairs** side bet (1 unit). You get 2 cards face up; the dealer gets 1 face up and 1 hole card face down. The dealer total shows only the upcard until the hole card flips.
- **Sunburst Pairs** settles right away on your first 2 cards: Suited Pair 25:1, Same-Color Pair 12:1, Mixed-Color Pair 6:1.
- Dealer Ace up: **INSURANCE** (half the Main Bet, pays 2:1 if the dealer has blackjack) or **NO INSURANCE**.
- **HIT**, **STAND**, **DOUBLE** (any 2-card hand, also after a split: double the bet, take 1 card, stand), **SPLIT** (first 2 cards of equal value, up to 2 hands shown side by side with an active-hand marker; split Aces get 1 card each and stand; 21 after a split pays 1:1).
- The dealer hits 16 or less and stands on all 17s. Win 1:1, push returns the bet, lose or bust forfeits it.
- Coach: complete 6-deck S17 basic strategy (with double after split). Learn shows the play and the reason and highlights its button; Quiz grades Hit / Stand / Double / Split / Insurance. Insurance always says NO INSURANCE (about -7.4% house edge).
- Hand gestures in VR: OK = DEAL (betting), HIT (playing) or NO INSURANCE; thumbs up = STAND; thumbs down = DOUBLE when allowed, otherwise HIT; left palm up = menu.

- **Strategy Tools (for education only · play money only):** open **Settings → counting, rules & bankroll guide** on phone/desktop, or tap **BJ TOOLS** (or **SETTINGS → COUNT / RULES**) in VR.
  - **Hi-Lo card counting (`COUNT` coach mode, Pro Trainer):** tracks only seen cards (2–6 = +1, 7–9 = 0, 10–A = −1; dealer's hole card is not counted until revealed; resets on reshuffle), estimates decks remaining to the nearest half-deck, computes true count, suggests a 1–8 unit spread (placeable via the `1×`–`8×` bet-unit steppers or **match spread**), flags Illustrious 18 & Fab 4 index deviations, and includes a **hide count (quiz)** mode with stepper entry (exact running count, true count within 1) and saved accuracy.
  - **Late surrender (optional, off by default):** first decision on the initial 2-card hand after the dealer checks for blackjack (not after split/hit/double); forfeits half the bet and is covered by Learn, Quiz, and Fab 4 counting deviations.
  - **Rules picker (saved on this device, changeable between hands):** S17 vs H17, 3:2 vs 6:5 natural blackjack, and late surrender on/off — updates the paytable, basic strategy coach, and payouts, with balanced house-edge notes for both player and house.
  - **Bankroll guide (estimate):** conservative 1/200 base-unit and 100-hand 1-SD variance illustration framed around responsible limits.

### Mesa Ring Hold'em
No-limit Texas Hold'em, you against 5 computer players (Sage tight, Dusty loose-passive, Marisol tight-aggressive, Hank loose-aggressive, Rosa balanced). **Free** (not part of Pro) and **play chips only**, for practice and learning.
- The dealer button moves one seat clockwise each hand; the next two seats post the small and big blind. The chip buttons set the blinds: $5/$10, $25/$50 or $100/$200.
- Each player gets 2 cards, then 5 community cards (flop 3, turn 1, river 1). Best 5 of your 2 + the board wins; ties split the pot, and side pots form when someone is all-in for less.
- On your turn: **FOLD**, **CHECK / CALL**, or pick a raise size (**MIN**, **½ POT**, **POT**, **ALL-IN**) and press **RAISE / BET**. On phone and desktop the size buttons sit above the action buttons; in VR they sit on the felt just above FOLD / CALL / RAISE.
- VR / MR: point and click the felt buttons with controller rays or hand pinch. Hand gestures: **OK sign** = DEAL / NEXT HAND, or CHECK / CALL on your turn; **thumbs up** = RAISE to the chosen size; **thumbs down** = FOLD; **left palm up** = menu.
- Computer players only see their own cards, the board and the public bets, never your cards or the deck. A computer player who busts buys back in with play chips; if you bust, press **rebuy**. Switching modes mid-hand returns every seat's chips from that hand.
- The paytable sheet shows the Mesa Ring rules. Side bets and the Hold & Pull coach are hidden in this mode.
- Tests: `node scripts/test-mesaring.mjs` (rules, side pots, splits, chip conservation, bot fairness) and `node scripts/verify-mesaring.mjs [url] [--shots]` (desktop, phone, VR preview).

### Reviewing Mesa Ring hands
After a hand, choose **Replay** beside **Next Hand** in VR, MR or the browser. Use Back and Next to step through each bet, Play to watch, or Result to jump to the payouts. Replaying the most recent hand is **free** for everyone. Browsing older hands with Older and Newer is part of **Pro** (the last 200 completed hands available in this page). History is still recorded for free players; their locked older-hands control shows a Pro note that opens the upgrade card, on phone, desktop and in VR/MR. Reloading clears that history. Only hands shown at showdown are revealed alongside your own cards. Close returns to the same stacks.

Controller triggers and hand pinches now use a single selection per press. The laser follows the same aim used to select a button. Table height and chip reset are available in Settings. In Mesa Ring the play controls sit beside your cards, with the logo below the community cards. If audio cannot start, press Retry.

Run `node scripts/test-xr-input.mjs` and `node scripts/test-ring-replay.mjs` for the input and replay regression checks. Next, confirm aim, seated readability and music playback on Quest 3. Coaching covers player decisions. Dealer practice is not included.

## Pro Trainer features
- **Exact-EV Strategy Coach** with two modes: **Learn** (shows the best Hold / Pull play and its EV before you decide) and **Quiz** (grades your decision after you make it).
- **Trainer & Stats** sheet: accuracy, total EV, mistakes, and a decision log, with **CSV export**.
- **Full Mesa Ring hand history**: replay any of the last 200 completed hands (the most recent hand is free).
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
- `node scripts/test-gestures.mjs` hand gesture recognizer / dwell / cooldown tests
- `node scripts/test-desert3card.mjs` Desert 3-Card rules + exact-EV coach tests
- `node scripts/verify-desert3card.mjs [url]` headless Game Mode + Desert 3-Card checks + proof screenshots
- `node scripts/test-desertholdem.mjs` Desert Hold'em evaluator, rules, settlement + coach tests
- `node scripts/verify-desertholdem.mjs [url] [--shots]` headless Desert Hold'em checks (desktop, phone, VR preview) + proof screenshots
- `node scripts/test-desert5stud.mjs` Desert 5-Card Stud evaluator, qualification, paytables, settlement + strategy coach tests
- `node scripts/verify-desert5stud.mjs [url] [--shots]` headless Desert 5-Card Stud checks (desktop, phone, VR preview) + proof screenshots
- `node scripts/test-jacksorbetter.mjs` Jacks or Better paytable, engine + exact-EV 32-mask coach tests (checked against brute force)
- `node scripts/verify-jacksorbetter.mjs [url] [--shots]` headless Jacks or Better checks (desktop, phone, VR preview) + proof screenshots
- `node scripts/test-desertblackjack.mjs` Desert Blackjack shoe, scoring, rules, settlement, Sunburst Pairs + S17 basic-strategy coach tests
- `node scripts/verify-desertblackjack.mjs [url] [--shots]` headless Desert Blackjack checks (desktop, phone, VR preview) + proof screenshots
- `node scripts/test-mesaring.mjs` Mesa Ring Hold'em rules, bots and chip-conservation tests
- `node scripts/verify-mesaring.mjs [url] [--shots]` headless Mesa Ring Hold'em checks (desktop, phone, VR preview) + proof screenshots
- `node scripts/verify-gestures.mjs [url]` headless PWA + synthetic hand-gesture checks + proof screenshots
- `python3 scripts/make-icons.py` redraws the PWA icons
- Deploy: commit the contents of `dist-local/` to the `gh-pages` branch.

## Install on Meta Quest (PWA)
The app is an installable Progressive Web App (manifest + service worker, offline cache after the first visit).
1. Open https://azweezey.github.io/mesa-nights-poker/ in the Meta Quest Browser and let it finish loading once.
2. Open the browser menu (⋯) and choose **Install** / **Add to Home** if it is offered. The installed app launches standalone from the Quest library with the Mesa Nights poker-chip icon.
3. If your Quest Browser version has no install option, bookmark the page instead; it still works offline after the first load.

Optional APK: a Trusted Web Activity can be built from the same manifest with Google's Bubblewrap CLI (`bubblewrap init --manifest https://azweezey.github.io/mesa-nights-poker/manifest.webmanifest`, then `bubblewrap build`). That APK would still need developer mode and sideloading from your own computer, and nothing is published to a store without your OK.

## Hand gestures (VR / MR, Quest hand tracking)
Works alongside controllers and the index + thumb pinch ray, which still clicks 3D buttons and bonus pads (with the 300 ms double-pinch lock). Hold a gesture for about 0.4 s; a short 3D toast by the scoreboard confirms it.
- **Thumbs up** during a decision: **HOLD BET**
- **Thumbs down** during a decision: **PULL BET**
- **OK sign** (thumb + index tips touching, middle / ring / pinky out) while betting: **DEAL**
- **Left palm up** (look at your wrist / palm): show / hide the VR Music & Settings panel
- A pinch that already clicked a button never turns into DEAL. Turn gestures off with **Hand Gestures** in Settings (desktop / phone sheet or the VR Settings tab), which also shows the 4-line cheat sheet. On by default.

## What's next
- Josh's headset check on Quest 3: VR panel, bonus-bet pads, coach strip, passthrough.

## Table branding + Pro license hooks (app side)
- Branded tables: `?table=<slug>` or `/t/<slug>` loads `https://poker.mesanights.vip/tables/<slug>/config.json` (override with `VITE_API_BASE`), `cache: 'no-store'`, 3 s timeout. No slug, offline, timeout or 404 = default Mesa Nights Poker table, so offline PWA play is unchanged.
- Config fields used: `feltColor` (#rrggbb) and `feltLogoUrl` (https) are painted into the existing felt canvas, `cardBackUrl` (https) into the shared card-back texture (0 extra draw calls), `brandName` on the felt title, `ctaLabel` + `ctaUrl` (https) as a small HUD link badge, `allowedModes` limits the Game Mode switcher (Settings + VR Settings), `active: false` shows "Table Paused — Contact Host" and blocks play.
- Service worker `mnp-v20` never caches `/tables/` or `config.json`.
- Pro license: `?license=<jwt>` is read and stripped from the URL, verified offline (Ed25519 `EdDSA`, ECDSA P-256 `ES256` fallback) against `VITE_LICENSE_PUBLIC_KEY`, stored in `localStorage` `mnp-license-v1`. With no public key configured the existing Free/Pro preview toggle stays as is. With a key, Pro needs a valid license; the unlock button goes to `<API_BASE>/api/checkout/pro`, or in a `VITE_BUILD_TARGET=meta` build to `getDigitalGoodsService('https://meta.com/billing')` (no checkout URL in that bundle).
- Tests: `node scripts/test-monetization.mjs`, smoke: `node scripts/smoke-monetization.mjs <url>`.


## Play with Friends (Private Hold & Pull Tables)
Private multiplayer **Hold & Pull** tables for 2–6 players at one shared table (**play chips only**, no accounts, no chat/voice, fixed emotes only).
- **Host (Pro feature):** open **friends** in the top bar (or **Settings → play with friends**, or the **FRIENDS** tab in the VR Controls panel) and press **Create Private Table**. Share the 6-character code or copy the invite link (`?table=CODE`). Hosts can **Deal Now**, **Next Round**, **Pause / Resume**, and **Kick** seats.
- **Guests (free):** open the invite link or enter the 6-character code to join from Meta Quest Browser, phone, or desktop.
- **Rules & privacy:** server-authoritative crypto shuffle, exact same Hold & Pull rules/paytable/side bets (`src/rules.ts`), 1 hand per player in phase 1, each client receives only its own 3 hole cards until showdown, shared 2 community cards flip in order, turn timer auto-pulls safely on timeout, reconnect tokens restore dropped seats, and the **coach stays off** during private games with friends.
- **Offline graceful fallback:** if the live server isn't reachable yet, the app shows *"Online tables coming soon — server offline"* and single-player / offline PWA play is completely unaffected.
- **Server (`server/`):** lightweight Node 24 + `ws` server bound to `127.0.0.1:8790` with pluggable game-mode modules (`server/src/games/registry.mjs`), Origin allowlist, rate limits, room/connection caps, and EC2 deployment instructions in `server/DEPLOY-EC2.md` + `server/nginx-poker-live.conf`.
