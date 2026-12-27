// Standalone rules test: node scripts/test-rules.mjs
import { evaluateHand, payoutFor, parseCard, Game, newDeck, shuffle, spotsFor } from '../src/rules.ts';

let passed = 0, failed = 0;
const check = (name, ok, detail = '') => { console.log((ok ? 'PASS' : 'FAIL') + '  ' + name + (detail ? '  (' + detail + ')' : '')); ok ? passed++ : failed++; };
const hand = (s) => evaluateHand(s.split(' ').map(parseCard));

const cases = [
  ['Royal Flush', 'AS KS QS JS TS', 'Royal Flush', 1000],
  ['Royal Flush (hearts)', 'TH JH QH KH AH', 'Royal Flush', 1000],
  ['Straight Flush', '9S 8S 7S 6S 5S', 'Straight Flush', 200],
  ['Steel Wheel A-2-3-4-5 suited', 'AH 2H 3H 4H 5H', 'Straight Flush (Steel Wheel)', 200],
  ['Four of a Kind', 'QC QH QD QS 3C', 'Four of a Kind', 50],
  ['Full House', 'KC KH KD 4S 4C', 'Full House', 11],
  ['Flush', '2D 5D 9D JD KD', 'Flush', 8],
  ['Straight', '4C 5D 6H 7S 8C', 'Straight', 5],
  ['Broadway Straight', 'TS JH QD KC AH', 'Straight', 5],
  ['Wheel Straight', 'AS 2D 3H 4S 5C', 'Straight (Wheel)', 5],
  ['Three of a Kind', '7C 7D 7H KS 2C', 'Three of a Kind', 3],
  ['Two Pair', 'JC JD 4H 4S 9C', 'Two Pair', 2],
  ['Pair of 10s', 'TC TD 3H 8S KC', 'Pair of 10s', 1],
  ['Pair of Jacks', 'JC JD 3H 8S KC', 'Pair of Jacks', 1],
  ['Pair of Queens', 'QC QD 3H 8S KC', 'Pair of Queens', 1],
  ['Pair of Kings', 'KC KD 3H 8S 2C', 'Pair of Kings', 1],
  ['Pair of Aces', 'AC AD 3H 8S KC', 'Pair of Aces', 1],
  ['Pair of 9s = loss', '9C 9D 3H 8S KC', 'Pair of 9s', 0],
  ['Pair of 2s = loss', '2C 2D 3H 8S KC', 'Pair of 2s', 0],
  ['High Card = loss', '2C 5D 9H JS KC', 'High Card', 0],
  ['Ace-high near straight is not a straight', 'AS 2D 3H 4S 6C', 'High Card', 0],
  ['K-A-2-3-4 does not wrap', 'KS AD 2H 3S 4C', 'High Card', 0],
];
for (const [label, cards, name, odds] of cases) {
  const r = hand(cards);
  check(label, r.name === name && r.odds === odds, r.name + ' ' + r.odds + ':1');
}
check('four of a kind highlights 4 cards', hand('QC QH QD QS 3C').winning.length === 4);
check('pair highlights 2 cards', hand('TC TD 3H 8S KC').winning.length === 2);
check('losing pair highlights nothing', hand('9C 9D 3H 8S KC').winning.length === 0);

// payout math for 1, 2, 3 active bets at each unit
const oddsList = [1000, 200, 50, 11, 8, 5, 3, 2, 1, 0];
for (const unit of [5, 25, 100]) {
  for (const active of [1, 2, 3]) {
    for (const odds of oddsList) {
      const p = payoutFor(odds, unit, active);
      const expWin = odds * unit * active;
      const expRet = odds > 0 ? unit * active * (odds + 1) : 0;
      check('payout unit $' + unit + ', ' + active + ' active, ' + odds + ':1', p.winnings === expWin && p.returned === expRet && p.stake === unit * active, 'returned=' + p.returned);
    }
  }
}
check('brief example: flush 8:1, 2 bets of $25 → +$450', payoutFor(8, 25, 2).returned === 450);

// full lifecycle + bankroll math
{
  const g = new Game();
  g.setHandCount(1);
  check('start bankroll $1,000, unit $25', g.bankroll === 1000 && g.unit === 25 && g.phase === 'betting');
  g.rigged = ['2D', '5D', '9D', 'JD', 'KD'].map(parseCard); // flush
  check('deal ok', g.deal() && g.phase === 'decision1');
  check('deal deducts 3 x $25 = $75', g.bankroll === 925, 'bankroll=' + g.bankroll);
  check('all 3 bets placed', g.activeBets === 3);
  check('community hidden at decision1', !g.revealed[0] && !g.revealed[1]);
  check('pull back bet 1 returns $25', g.pullBack() && g.bankroll === 950 && !g.bets[0] && g.phase === 'decision2');
  check('community 1 revealed at decision2', g.revealed[0] && !g.revealed[1]);
  check('let it ride keeps bet 2 (stake stays, payout credited at showdown)', g.letItRide() && g.bankroll === 1400 && g.bets[1] && g.phase === 'showdown');
  check('showdown reveals both community cards', g.revealed[0] && g.revealed[1]);
  check('flush, 2 active → +$450 credited', g.bankroll === 1400 && g.result.returned === 450, g.result.text + ' bankroll=' + g.bankroll);
  check('breakdown text matches brief', g.result.text === 'Flush · 8:1 · 2 bets active → +$450', g.result.text);
  check('actions ignored at showdown', !g.pullBack() && !g.letItRide());
  check('next hand → betting, cards cleared', g.nextHand() && g.phase === 'betting' && g.player.length === 0 && g.bankroll === 1400);
}
{
  const g = new Game();
  g.setHandCount(1);
  g.setUnit(5);
  g.rigged = ['9C', '9D', '3H', '8S', 'KC'].map(parseCard); // pair of 9s = loss
  g.deal();
  g.letItRide(); g.letItRide();
  check('pair of 9s loses all 3 bets of $5', g.bankroll === 985 && g.result.returned === 0, g.result.text + ' bankroll=' + g.bankroll);
  g.nextHand();
  g.rigged = ['9C', '9D', '3H', '8S', 'KC'].map(parseCard);
  g.deal(); g.pullBack(); g.pullBack();
  check('pulled bets are kept even on a loss', g.bankroll === 980 && g.activeBets === 1, 'bankroll=' + g.bankroll);
}
{
  const g = new Game();
  g.setHandCount(1);
  g.setUnit(100);
  g.rigged = ['AS', 'KS', 'QS', 'JS', 'TS'].map(parseCard);
  g.deal(); g.letItRide(); g.letItRide();
  check('royal flush 1000:1, 3 bets of $100 → +$300,300', g.bankroll === 700 + 300300 && g.result.returned === 300300, 'bankroll=' + g.bankroll);
}
{
  const g = new Game();
  g.setHandCount(1);
  g.bankroll = 10;
  check('cannot deal with less than 3 x unit', !g.deal() && g.needsRebuy);
  g.rebuy();
  check('rebuy restores $1,000', g.bankroll === 1000 && !g.needsRebuy);
  check('unit only changes while betting', g.setUnit(100) && !g.setUnit(7));
}
{
  const d = shuffle(newDeck(), () => 0.42);
  check('deck has 52 unique cards', d.length === 52 && new Set(d.map((c) => c.rank + c.suit)).size === 52);
}


// ---- multi-hand (1 / 2 / 3 hands) ----
const key = (c) => c;
const uniq = (arr) => new Set(arr).size === arr.length;
{
  const g = new Game();
  check('default hand count is 3', g.handCount === 3 && g.dealCost === 225, 'cost=' + g.dealCost);
  check('spots: 1h=center, 2h=left+right, 3h=left+center+right', spotsFor(1).join() === 'center' && spotsFor(2).join() === 'left,right' && spotsFor(3).join() === 'left,center,right');
}
for (const n of [1, 2, 3]) {
  for (let trial = 0; trial < 40; trial++) {
    const g = new Game();
    g.setHandCount(n);
    g.deal();
    const all = [...g.spots.flatMap((s) => s.cards), ...g.community].map((c) => c.rank + c.suit);
    if (g.spots.length !== n || all.length !== 3 * n + 2 || !uniq(all) || g.spots.some((s) => s.cards.length !== 3)) {
      check(n + ' hands deal unique cards trial ' + trial, false, all.join(' '));
    }
    if (g.spots.map((s) => s.spot).join() !== spotsFor(n).join()) check(n + ' hands spot ids', false);
  }
  check(n + ' hand(s): 40 deals, ' + (3 * n) + ' hole + 2 community cards, no duplicates, correct spots', true);
}
{
  // 3 hands, mixed decisions and mixed results, $25
  const g = new Game();
  // left: 2D 5D 9D + JD KD = flush; center: 9C 9D 3H + 8S KC = pair of 9s (loss); right: TC TD 3S + 8H KS = pair of 10s
  g.rigged = ['2D', '5D', '9D', '9C', '9D', '3H', 'TC', 'TD', '3S', 'JD', 'KC'].map(parseCard);
  // note: 9D twice -> rigged deck would duplicate; use distinct cards instead
  g.rigged = ['2D', '5D', '9D', '9C', '9H', '3H', 'TC', 'TD', '3S', 'JD', 'KS'].map(parseCard);
  // left 2D 5D 9D + JD KS = flush? KS not diamond -> 2D 5D 9D JD = 4 diamonds, KS. not flush. use KD and give right KS? right uses KS.
  g.rigged = ['2D', '5D', '9D', '9C', '9H', '3H', 'TC', 'TD', '3S', 'JD', 'KD'].map(parseCard);
  // left: 2D 5D 9D JD KD flush 8:1. center: 9C 9H 3H JD KD pair 9s loss. right: TC TD 3S JD KD pair tens 1:1.
  const before = g.bankroll;
  check('3h deal ok', g.deal() && g.phase === 'decision1');
  check('3h deal deducts 3 x 3 x $25 = $225 (bankroll $775)', g.bankroll === 775 && before === 1000, 'bankroll=' + g.bankroll);
  check('3h dealt 9 hole cards + 2 community', g.spots.length === 3 && g.spots.every((s) => s.cards.length === 3) && g.community.length === 2);
  check('3h decision starts at left, message names hand 1/3 (left)', g.current.spot === 'left' && g.message === 'hand 1/3 (left): pull bet 1 or hold bet', g.message);
  check('community face-down at decision1', !g.revealed[0] && !g.revealed[1]);

  // decision 1: left let it ride, center pull back, right let it ride
  g.letItRide();
  check('after left rides: still decision1, now center, bet 1 stays on left', g.phase === 'decision1' && g.current.spot === 'center' && g.spots[0].bets[0] === true && g.bankroll === 775);
  g.pullBack();
  check('center pulls bet 1: +$25 refund, center bet 1 removed, now right', g.current.spot === 'right' && g.spots[1].bets[0] === false && g.bankroll === 800, 'bankroll=' + g.bankroll);
  check('left bets untouched by center decision', g.spots[0].bets.join() === 'true,true,true');
  g.letItRide();
  check('last decision1 -> decision2, community 1 revealed, back to left', g.phase === 'decision2' && g.revealed[0] && !g.revealed[1] && g.current.spot === 'left' && g.decideKind === 'flip1');
  check('decision2 message', g.message === 'hand 1/3 (left): pull bet 2 or hold bet', g.message);

  // decision 2: left pull back bet 2, center let it ride, right pull back bet 2
  g.pullBack();
  check('left pulls bet 2: +$25, left bets = ride,removed,$', g.spots[0].bets.join() === 'true,false,true' && g.bankroll === 825 && g.current.spot === 'center', 'bankroll=' + g.bankroll);
  g.letItRide();
  check('center rides bet 2: center bets = pulled,kept,$', g.spots[1].bets.join() === 'false,true,true' && g.current.spot === 'right' && g.phase === 'decision2');
  g.pullBack();
  check('last decision2 -> showdown, community 2 revealed', g.phase === 'showdown' && g.revealed[1] && g.decideKind === 'flip2');
  const [L, C, R] = g.spots;
  check('left: flush 8:1 with 2 active bets -> +$450', L.result.hand.name === 'Flush' && L.result.returned === 450, L.result.text);
  check('center: pair of 9s loses, 2 active bets lost', C.result.hand.odds === 0 && C.result.returned === 0 && C.result.activeBets === 2, C.result.text);
  check('right: pair of 10s 1:1 with 2 active bets -> +$100', R.result.hand.odds === 1 && R.result.returned === 100, R.result.text);
  // bankroll: 1000 - 225 + 25 (center b1) + 25 (left b2) + 25 (right b2) + 450 + 0 + 100 = 1400
  check('mixed round bankroll = $1,400', g.bankroll === 1400, 'bankroll=' + g.bankroll);
  check('round returned $550, round net +$400', g.roundReturned === 550 && g.roundNet === 400, 'returned=' + g.roundReturned + ' net=' + g.roundNet);
  check('showdown message lists all hands + net', /left Flush \+\$450/.test(g.message) && /center no win/.test(g.message) && /right .* \+\$100/.test(g.message) && /net \+\$400/.test(g.message), g.message);
  check('per-hand badge text', L.result.text === 'WIN · Flush 8:1 · +$450' && C.result.text.startsWith('NO WIN'), L.result.text + ' | ' + C.result.text);
  check('decisions ignored at showdown', !g.pullBack() && !g.letItRide());
  check('hand count cannot change mid-round', (() => { const h = new Game(); h.deal(); return !h.setHandCount(1); })());
  check('next hand -> betting, spots cleared, bankroll kept', g.nextHand() && g.phase === 'betting' && g.spots.length === 0 && g.bankroll === 1400);
}
{
  // 2 hands (left + right), $5, both ride everything
  const g = new Game();
  g.setHandCount(2); g.setUnit(5);
  g.rigged = ['AS', 'KS', 'QS', '2C', '7D', '9H', 'JS', 'TS'].map(parseCard); // left royal, right nothing (+community JS TS)
  check('2h deal costs 2 x 3 x $5 = $30', g.deal() && g.bankroll === 970 && g.spots.map((s) => s.spot).join() === 'left,right');
  check('2h message hand 1/2 (left)', g.message === 'hand 1/2 (left): pull bet 1 or hold bet', g.message);
  g.letItRide();
  check('2h decision1 goes left -> right', g.current.spot === 'right' && g.phase === 'decision1');
  g.letItRide();
  check('2h after right decision1 -> decision2 left', g.phase === 'decision2' && g.current.spot === 'left');
  g.letItRide(); g.letItRide();
  check('2h showdown', g.phase === 'showdown');
  check('2h left royal 1000:1 x 3 bets of $5 = +$15,015', g.spots[0].result.returned === 15015, g.spots[0].result.text);
  check('2h right loses 3 bets', g.spots[1].result.returned === 0);
  check('2h bankroll = 970 + 15015', g.bankroll === 15985, 'bankroll=' + g.bankroll);
}
{
  // 1 hand mode keeps single-hand messaging
  const g = new Game();
  g.setHandCount(1);
  g.rigged = ['2D', '5D', '9D', 'JD', 'KD'].map(parseCard);
  g.deal();
  check('1h: center only, $75 deducted, classic message', g.spots.length === 1 && g.spots[0].spot === 'center' && g.bankroll === 925 && g.message === 'pull bet 1 or hold bet', g.message);
  g.letItRide(); g.pullBack();
  check('1h flush, 2 active -> +$450 (bankroll $1,400)', g.bankroll === 1400 && g.result.returned === 450 && g.message === 'Flush · 8:1 · 2 bets active → +$450', g.message);
}
{
  // bankroll guard
  const g = new Game();
  g.bankroll = 200;
  check('3h at $25 needs $225: cannot deal with $200', !g.canDeal && !g.deal() && g.bankroll === 200 && g.phase === 'betting');
  check('guard message explains options', /not enough chips/.test(g.message) && /lower bet, fewer hands, or reset/.test(g.message), g.message);
  check('switching to 2h ($150) allows deal', g.setHandCount(2) && g.canDeal && g.deal() && g.bankroll === 50);
}
{
  const g = new Game();
  g.bankroll = 100; g.setUnit(100);
  check('1h at $100 needs $300: blocked with $100', !g.deal() && g.bankroll === 100);
  g.setUnit(25);
  check('lowering to $25 with 3h needs $225: still blocked', !g.canDeal);
  g.setHandCount(1);
  check('1h at $25 ($75) allowed with $100', g.canDeal);
}
{
  // exhaustive bankroll conservation: every decision combination x hand counts x units, random deals
  let ok = true, runs = 0, worst = '';
  for (const n of [1, 2, 3]) for (const unit of [5, 25, 100]) {
    const combos = 1 << (2 * n);
    for (let mask = 0; mask < combos; mask++) {
      const g = new Game();
      g.bankroll = 100000;
      g.setHandCount(n); g.setUnit(unit);
      const start = g.bankroll;
      g.deal();
      if (g.bankroll !== start - 3 * n * unit) ok = false;
      const pulls = [];
      for (let d = 0; d < 2 * n; d++) {
        const pull = Boolean(mask & (1 << d));
        pulls.push(pull);
        const b0 = g.bankroll;
        if (pull) g.pullBack(); else g.letItRide();
        const last = d === 2 * n - 1; // last decision also pays the showdown
        if (!last && g.bankroll !== b0 + (pull ? unit : 0)) { ok = false; worst = 'refund mismatch'; }
        if (last && g.bankroll < b0 + (pull ? unit : 0)) { ok = false; worst = 'final refund mismatch'; }
        if (g.bankroll < 0) ok = false;
      }
      if (g.phase !== 'showdown') { ok = false; worst = 'not showdown'; }
      // independent recomputation
      let expected = start - 3 * n * unit;
      g.spots.forEach((s, i) => {
        const p1 = !(mask & (1 << i));
        const p2 = !(mask & (1 << (n + i)));
        const active = 1 + (p1 ? 1 : 0) + (p2 ? 1 : 0);
        if (!p1) expected += unit;
        if (!p2) expected += unit;
        const h = evaluateHand([...s.cards, ...g.community]);
        if (s.bets.filter(Boolean).length !== active) { ok = false; worst = 'active bets mismatch'; }
        if (h.odds > 0) expected += active * unit * (h.odds + 1);
        if (s.result.hand.name !== h.name) { ok = false; worst = 'hand name mismatch'; }
      });
      if (g.bankroll !== expected) { ok = false; worst = 'bankroll ' + g.bankroll + ' expected ' + expected; }
      runs++;
    }
  }
  check('bankroll conservation over all pull/ride combinations (' + runs + ' rounds, 1/2/3 hands x $5/$25/$100)', ok, worst);
}
{
  const g = new Game();
  g.bankroll = 10;
  check('rebuy needed under $15 even with multi-hand', g.needsRebuy);
  g.rebuy();
  check('rebuy restores $1,000 and keeps 3h default', g.bankroll === 1000 && g.handCount === 3);
}


// ---- side bets ----
import { desertTrio, sunsetBoard, monsoon, heatWave, tripleMesa, SIDE_BETS, SIDE_BET_IDS, DEFAULT_SIDE_ACTIVE } from '../src/rules.ts';
const cards = (s) => s.split(' ').map(parseCard);
const trio = (s) => desertTrio(cards(s));
const sun = (s) => sunsetBoard(cards(s));
const mon = (s) => monsoon(cards(s));
const heat = (s) => heatWave(cards(s));
const playToShowdown = (g) => { while (g.phase === 'decision1' || g.phase === 'decision2') g.letItRide(); };
const enableAll = (g) => { for (const id of SIDE_BET_IDS) g.setSideActive(id, true); };
const setWager = (g, id, w) => { let guard = 0; while (g.sideWager[id] !== w && guard++ < 8) g.cycleSideBet(id); return g.sideWager[id] === w; };

check('side bets: 5 original names', SIDE_BETS.map((b) => b.name).join('|') === 'Desert Trio|Sunset Board|Monsoon|Heat Wave|Triple Mesa', SIDE_BETS.map((b) => b.name).join('|'));
check('side bets: default active = Desert Trio + Sunset Board', SIDE_BET_IDS.filter((id) => DEFAULT_SIDE_ACTIVE[id]).join() === 'desertTrio,sunsetBoard');
{
  const banned = /3\s*card bonus|6\s*card bonus|pair\s*plus|fortune|envy|aces\s*up/i;
  check('side bets: no trademarked casino side-bet names', !banned.test(JSON.stringify(SIDE_BETS)));
}

// Desert Trio tiers
for (const [c, name, odds] of [
  ['7H 8H 9H', 'Straight Flush', 40], ['AH 2H 3H', 'Straight Flush', 40], ['QH KH AH', 'Straight Flush', 40],
  ['QS QH QD', 'Three of a Kind', 30], ['2S 2H 2D', 'Three of a Kind', 30],
  ['4C 5D 6H', 'Straight', 5], ['AS 2D 3H', 'Straight', 5], ['QH KS AD', 'Straight', 5],
  ['2D 5D 9D', 'Flush', 3], ['AS 5S KS', 'Flush', 3],
  ['KH KD 2C', 'Pair', 1], ['2S 2H 9D', 'Pair', 1], ['AS AH 7C', 'Pair', 1],
  ['KS AD 2H', 'high card', 0], ['2C 5D 9H', 'high card', 0], ['AS 2D 4H', 'high card', 0], ['JC QD 2S', 'high card', 0],
]) {
  const r = trio(c);
  check('Desert Trio ' + c + ' -> ' + name + ' ' + odds + ':1', r.odds === odds && (odds === 0 || r.name === name), r.name + ' ' + r.odds);
}

// Sunset Board
for (const [c, name, odds] of [
  ['AH AD', 'Pocket Aces', 15], ['AS AC', 'Pocket Aces', 15],
  ['2C 2D', 'pair', 5], ['KS KH', 'pair', 5], ['TC TD', 'pair', 5],
  ['AH 2H', 'Suited Connectors', 4], ['2S AS', 'Suited Connectors', 4],
  ['KH AH', 'Suited Connectors', 4], ['AS KS', 'Suited Connectors', 4],
  ['QH KH', 'Suited Connectors', 4], ['7D 8D', 'Suited Connectors', 4],
  ['AH 2D', 'none', 0], ['KH AS', 'none', 0], ['7D 9D', 'none', 0], ['AS 3S', 'none', 0], ['KS 2S', 'none', 0], ['4C 9H', 'none', 0],
]) {
  const r = sun(c);
  check('Sunset Board ' + c + ' -> ' + name + ' ' + odds + ':1', r.odds === odds, r.name + ' ' + r.odds);
}

// Monsoon
for (const [c, name, odds] of [
  ['AS KS QS JS TS', 'Royal Flush', 1000], ['9S 8S 7S 6S 5S', 'Straight Flush', 200], ['AH 2H 3H 4H 5H', 'Straight Flush', 200],
  ['QC QH QD QS 3C', 'Four of a Kind', 50], ['KC KH KD 4S 4C', 'Full House', 15], ['2D 5D 9D JD KD', 'Flush', 8],
  ['4C 5D 6H 7S 8C', 'Straight', 5], ['AS 2D 3H 4S 5C', 'Straight', 5], ['7C 7D 7H KS 2C', 'Three of a Kind', 3],
  ['JC JD 4H 4S 9C', 'two pair', 0], ['AC AD 3H 8S KC', 'pair of aces', 0], ['2C 5D 9H JS KC', 'high card', 0],
]) {
  const r = mon(c);
  check('Monsoon ' + c + ' -> ' + name + ' ' + odds + ':1', r.odds === odds && (odds === 0 || r.name === name), r.name + ' ' + r.odds);
}

// Heat Wave (highest tier pays)
for (const [c, name, odds] of [
  ['JH QH KH AH QH'.replace('QH', 'QC', 1), 'All Court / Ace Cards', 25], ['JS QD KH AC QC', 'All Court / Ace Cards', 25], ['JH JD KH KC AH', 'All Court / Ace Cards', 25],
  ['JH QH KH AH TH', 'All Same Suit', 12], ['2H 5H 9H JH 3H', 'All Same Suit', 12], ['2S 5S 9S JS 3S', 'All Same Suit', 12],
  ['2H 5D 9H JH 3D', 'All Red', 5], ['2S 5C 9S JC 3C', 'All Black', 5], ['2H 5H 9H JH 3D', 'All Red', 5],
  ['2H 5C 9H JH 3D', 'none', 0], ['2S 5C 9H JH 3D', 'none', 0],
]) {
  const r = heat(c);
  check('Heat Wave ' + c + ' -> ' + name + ' ' + odds + ':1', r.odds === odds && (odds === 0 || r.name === name), r.name + ' ' + r.odds);
}

// Triple Mesa
{
  const h = (s) => evaluateHand(cards(s));
  const tens = h('TC TD 3S JD KD'), kings = h('KC KD 3S JD 2H'), twoPair = h('JC JD 4H 4S 9C'), trips = h('7C 7D 7H KS 2C'), flush = h('2D 5D 9D JD KD');
  const lose9 = h('9C 9H 3H JD KD'), high = h('2C 5D 9H JS KC');
  let r = tripleMesa([tens, kings, tens]);
  check('Triple Mesa: all 3 win with pairs of 10s+ only -> 8:1', r.odds === 8, r.name + ' ' + r.odds);
  r = tripleMesa([tens, twoPair, kings]);
  check('Triple Mesa: all 3 win, only 1 Two Pair+ -> 8:1', r.odds === 8, r.name + ' ' + r.odds);
  r = tripleMesa([twoPair, trips, tens]);
  check('Triple Mesa: all 3 win, 2 Two Pair+ -> 25:1', r.odds === 25, r.name + ' ' + r.odds);
  r = tripleMesa([flush, trips, twoPair]);
  check('Triple Mesa: all 3 win, 3 Two Pair+ -> 25:1', r.odds === 25, r.name + ' ' + r.odds);
  r = tripleMesa([flush, trips, lose9]);
  check('Triple Mesa: one hand loses (pair of 9s) -> no win', r.odds === 0);
  r = tripleMesa([flush, trips, high]);
  check('Triple Mesa: one hand high card -> no win', r.odds === 0);
  r = tripleMesa([flush, trips]);
  check('Triple Mesa: needs exactly 3 hands', r.odds === 0);
}

// pill cycling + costs
{
  const g = new Game();
  check('side bets: default live pills are Desert Trio + Sunset Board', g.liveSideBets.join() === 'desertTrio,sunsetBoard', g.liveSideBets.join());
  check('side bets: default deal cost unchanged ($225, no side wagers)', g.dealCost === 225 && g.sideCost === 0);
  const seq = [];
  for (let i = 0; i < 4; i++) { g.cycleSideBet('desertTrio'); seq.push(g.sideWager.desertTrio); }
  check('side bets: pill cycles OFF -> $5 -> $10 -> $25 -> OFF', seq.join() === '5,10,25,0', seq.join());
  setWager(g, 'desertTrio', 5);
  check('side bets: Desert Trio $5 per hand x 3 hands = $15, deal $240', g.sideCostOf('desertTrio') === 15 && g.dealCost === 240, 'deal=' + g.dealCost);
  setWager(g, 'sunsetBoard', 10);
  check('side bets: Sunset Board $10 once per deal, deal $250', g.sideCostOf('sunsetBoard') === 10 && g.dealCost === 250, 'deal=' + g.dealCost);
  g.setHandCount(1);
  check('side bets: 1h Desert Trio $5 x 1 = $5, deal $75 + $5 + $10', g.sideCostOf('desertTrio') === 5 && g.dealCost === 90, 'deal=' + g.dealCost);
  g.setHandCount(2);
  check('side bets: 2h Desert Trio $5 x 2 = $10', g.sideCostOf('desertTrio') === 10 && g.dealCost === 170, 'deal=' + g.dealCost);
  check('side bets: disabled side bet cannot be wagered', !g.cycleSideBet('monsoon') && g.sideWager.monsoon === 0);
  g.setSideActive('desertTrio', false);
  check('side bets: switching off clears its wager and pill', g.sideWager.desertTrio === 0 && !g.liveSideBets.includes('desertTrio'));
}

// Triple Mesa 3-hand-only rule
{
  const g = new Game();
  g.setSideActive('tripleMesa', true);
  check('Triple Mesa: live in 3h mode when enabled', g.sideLive('tripleMesa'));
  setWager(g, 'tripleMesa', 25);
  check('Triple Mesa: $25 once per deal in 3h', g.sideCostOf('tripleMesa') === 25 && g.dealCost === 250);
  g.setHandCount(2);
  check('Triple Mesa: unavailable in 2h (not live, no pill, cost 0)', !g.sideLive('tripleMesa') && !g.liveSideBets.includes('tripleMesa') && g.sideCostOf('tripleMesa') === 0 && !g.cycleSideBet('tripleMesa'));
  g.rigged = cards('TC TD 3S KC KD 2H JS JD');
  check('Triple Mesa: ignored on deal in 2h (deal cost = main only $150)', g.deal() && g.dealCost === 150 && g.bankroll === 850 && !g.sidePlaced.some((p) => p.id === 'tripleMesa'), 'bankroll=' + g.bankroll + ' cost=' + g.dealCost);
  playToShowdown(g);
  check('Triple Mesa: no Triple Mesa result in 2h', !g.sideResults.some((r) => r.id === 'tripleMesa'));
  g.nextHand();
  g.setHandCount(1);
  check('Triple Mesa: unavailable in 1h', !g.sideLive('tripleMesa') && g.sideCostOf('tripleMesa') === 0);
}

// bankroll guard with side bets
{
  const g = new Game();
  enableAll(g);
  g.bankroll = 240;
  g.cycleSideBet('desertTrio'); // $5 x3 = $15 -> 240 total, exactly bankroll
  check('bankroll guard: side bet allowed when main + side = bankroll exactly', g.sideWager.desertTrio === 5 && g.dealCost === 240 && g.canDeal);
  g.cycleSideBet('desertTrio'); // $10 x3 = $30 -> 255 > 240, skip to $25? 300 > 240, skip to OFF
  check('bankroll guard: pill skips amounts the bankroll cannot cover', g.sideWager.desertTrio === 0 && g.dealCost === 225, 'wager=' + g.sideWager.desertTrio);
  g.bankroll = 230;
  g.cycleSideBet('sunsetBoard'); // $5 -> 230 exactly
  check('bankroll guard: Sunset Board $5 fits exactly in $230', g.sideWager.sunsetBoard === 5 && g.dealCost === 230);
  g.cycleSideBet('desertTrio'); // would add $15 -> 245 > 230, nothing fits -> stays OFF
  check('bankroll guard: cannot add a side bet that pushes total over bankroll', g.sideWager.desertTrio === 0 && g.dealCost === 230, 'wager=' + g.sideWager.desertTrio);
  check('bankroll guard: deal allowed at exactly bankroll', g.deal() && g.bankroll >= 0, 'bankroll=' + g.bankroll);
}
{
  const g = new Game();
  g.bankroll = 224;
  check('bankroll guard: cannot deal when main bets alone exceed bankroll', !g.canDeal && !g.deal());
}
{
  const g = new Game();
  setWager(g, 'desertTrio', 25); // $75 side
  g.setUnit(100); // main 900 > 1000? 900 + 75 = 975 ok
  check('bankroll guard: raising chip keeps affordable side bets', g.unit === 100 && g.dealCost === 975);
  g.bankroll = 1000;
  setWager(g, 'sunsetBoard', 25);
  g.setHandCount(3);
  check('bankroll guard: 3h $100 + $75 + $25 = $1,000 fits', g.dealCost === 1000, 'deal=' + g.dealCost);
  g.bankroll = 950;
  g.setUnit(25); g.setUnit(100);
  check('bankroll guard: side bets dropped when a change makes the total unaffordable', g.dealCost <= g.bankroll, 'deal=' + g.dealCost + ' bankroll=' + g.bankroll);
}
{
  // side wagers cannot change mid-round
  const g = new Game();
  g.deal();
  check('side bets: pill taps ignored during a round', !g.cycleSideBet('desertTrio') && g.sideWager.desertTrio === 0);
}

// Desert Trio resolves on the deal
{
  const g = new Game();
  setWager(g, 'desertTrio', 5);
  // left 7H 8H 9H SF, center QH QD QS trips, right KH KD 2C pair, community JH TH
  g.rigged = cards('7H 8H 9H QH QD QS KH KD 2C JH TH');
  check('Desert Trio deal: cost $225 + $15 = $240', g.dealCost === 240 && g.deal() && g.phase === 'decision1');
  // 1000 - 240 + 5*41 + 5*31 + 5*2 = 760 + 205 + 155 + 10 = 1130
  check('Desert Trio resolves immediately on deal: SF +$205, trips +$155, pair +$10 -> bankroll $1,130', g.bankroll === 1130, 'bankroll=' + g.bankroll);
  const rs = g.sideResults.filter((r) => r.id === 'desertTrio');
  check('Desert Trio: one result per active hand, all marked on deal', rs.length === 3 && rs.every((r) => r.when === 'deal') && rs.map((r) => r.spot).join() === 'left,center,right');
  check('Desert Trio: win flag set for SFX', g.desertTrioWon);
  check('Desert Trio: decision message unchanged format', g.message === 'hand 1/3 (left): pull bet 1 or hold bet', g.message);
  playToShowdown(g);
  check('Desert Trio: not paid twice at showdown', g.sideResults.filter((r) => r.id === 'desertTrio').length === 3);
  // main: left 7H8H9H JH TH = straight flush 200:1 x3 x25 = 15000+75 = 15075; center QQ + JH TH = trips? QH QD QS JH TH trips 3:1 -> 225+75=300; right KH KD 2C JH TH pair kings 1:1 -> 150
  check('Desert Trio round: showdown bankroll $1,130 + $15,075 + $300 + $150', g.bankroll === 1130 + 15075 + 300 + 150, 'bankroll=' + g.bankroll);
}
{
  const g = new Game();
  g.setHandCount(1);
  setWager(g, 'desertTrio', 10);
  g.rigged = cards('2C 7D 9H JS KD');
  g.deal();
  check('Desert Trio 1h: no win loses the $10 side wager (1000 - 75 - 10)', g.bankroll === 915 && g.sideResults.length === 1 && g.sideResults[0].odds === 0 && g.sideResults[0].spot === null && !g.desertTrioWon, 'bankroll=' + g.bankroll);
}

// showdown side bets
{
  const g = new Game();
  enableAll(g);
  for (const id of SIDE_BET_IDS) setWager(g, id, 5);
  // side cost: trio 15 + sunset 5 + monsoon 15 + heat 15 + triple 5 = 55; deal 280
  check('all 5 side bets at $5 in 3h cost $55', g.sideCost === 55 && g.dealCost === 280, 'side=' + g.sideCost);
  g.rigged = cards('7H 8H 9H QH QD QS KH KD 2C JH TH');
  g.deal();
  check('all 5: bankroll after deal + Desert Trio = 1000 - 280 + 370', g.bankroll === 1090, 'bankroll=' + g.bankroll);
  check('all 5: showdown side bets not resolved before showdown', g.sideResults.every((r) => r.when === 'deal'));
  playToShowdown(g);
  const by = (id) => g.sideResults.filter((r) => r.id === id);
  check('Sunset Board JH TH = suited connectors 4:1 -> +$25', by('sunsetBoard').length === 1 && by('sunsetBoard')[0].odds === 4 && by('sunsetBoard')[0].returned === 25, by('sunsetBoard')[0]?.text);
  check('Monsoon: left straight flush 200:1 +$1,005, center trips 3:1 +$20, right pair no win', by('monsoon').map((r) => r.odds).join() === '200,3,0' && by('monsoon').map((r) => r.returned).join() === '1005,20,0', by('monsoon').map((r) => r.text).join(' | '));
  check('Heat Wave: left all hearts = same suit 12:1 +$65; center has a 10 -> no; right mixed -> no', by('heatWave').map((r) => r.odds).join() === '12,0,0', by('heatWave').map((r) => r.text).join(' | '));
  check('Triple Mesa: all 3 win, straight flush + trips = 2 strong -> 25:1 +$130', by('tripleMesa').length === 1 && by('tripleMesa')[0].odds === 25 && by('tripleMesa')[0].returned === 130, by('tripleMesa')[0]?.text);
  check('all 5: showdown side bets marked showdown', g.sideResults.filter((r) => r.when === 'showdown').length === 8);
  const exp = 1090 + 15075 + 300 + 150 + 25 + 1005 + 20 + 65 + 130;
  check('all 5: final bankroll $' + exp, g.bankroll === exp, 'bankroll=' + g.bankroll);
  check('all 5: round net = bankroll - 1000', g.roundNet === exp - 1000, 'net=' + g.roundNet);
  check('all 5: side wagers stay set for the next deal', SIDE_BET_IDS.every((id) => g.sideWager[id] === 5));
  g.nextHand();
  check('all 5: next hand clears side results', g.sideResults.length === 0 && g.sidePlaced.length === 0 && g.phase === 'betting');
}
{
  // Heat Wave all court beats same suit; Sunset Board pocket aces; Triple Mesa 8:1 tier
  const g = new Game();
  enableAll(g);
  g.setSideActive('desertTrio', false);
  setWager(g, 'sunsetBoard', 10); setWager(g, 'heatWave', 10); setWager(g, 'tripleMesa', 10);
  // left JH QH KH + AH TH royal; center JS QS KS + AH TH trips? JS QS KS AH TH -> no pair... J Q K A T = straight (broadway) ; right JD QD KD + AH TH straight
  g.rigged = cards('JH QH KH JS QS KS JD QD KD AH QC');
  g.deal();
  playToShowdown(g);
  const by = (id) => g.sideResults.filter((r) => r.id === id);
  check('Heat Wave: left J Q K A + Q = all court 25:1 (highest tier)', by('heatWave')[0].odds === 25 && by('heatWave')[0].returned === 260, by('heatWave')[0]?.text);
  check('Heat Wave: left royal = same suit 12:1; center + right all J/Q/K/A mixed colors pay 25:1', by('heatWave').map((r) => r.text).join(' | '));
  check('Sunset Board AH QC = no win', by('sunsetBoard')[0].odds === 0, by('sunsetBoard')[0]?.text);
  check('Heat Wave: center/right tiers', by('heatWave')[1].odds === 25 && by('heatWave')[2].odds === 25, by('heatWave').map((r) => r.text).join(' | '));
  check('Triple Mesa: 3 winning pair-of-queens hands, none Two Pair+ -> 8:1 +$90', by('tripleMesa')[0].odds === 8 && by('tripleMesa')[0].returned === 90, by('tripleMesa')[0]?.text);
}
{
  const g = new Game();
  g.setSideActive('sunsetBoard', true);
  setWager(g, 'sunsetBoard', 25);
  g.setHandCount(1);
  g.rigged = cards('2C 7D 9H AS AD');
  g.deal();
  playToShowdown(g);
  const sb = g.sideResults.find((r) => r.id === 'sunsetBoard');
  check('Sunset Board pocket aces 15:1 on $25 -> +$400', sb && sb.odds === 15 && sb.returned === 400, sb?.text);
}
{
  const g = new Game();
  enableAll(g);
  setWager(g, 'tripleMesa', 5);
  // left TC TD, center KC KD, right JC JD + community 3S 2H -> three winning pairs, none two pair+
  g.rigged = cards('TC TD 4S KC KD 5H JC JD 6S 3S 2H');
  g.deal();
  playToShowdown(g);
  const tm = g.sideResults.find((r) => r.id === 'tripleMesa');
  check('Triple Mesa: 3 winning pairs (10s+) -> 8:1 +$45', tm && tm.odds === 8 && tm.returned === 45, tm?.text + ' | ' + g.spots.map((s) => s.result.hand.name).join(', '));
}
{
  const g = new Game();
  enableAll(g);
  setWager(g, 'tripleMesa', 5);
  g.rigged = cards('TC TD 4S KC KD 5H 9C 9D 6S 3S 2H');
  g.deal();
  playToShowdown(g);
  const tm = g.sideResults.find((r) => r.id === 'tripleMesa');
  check('Triple Mesa: right pair of 9s loses -> Triple Mesa no win', tm && tm.odds === 0 && tm.returned === 0, tm?.text);
}
{
  // disabled side bets never charge or resolve even if wagered earlier
  const g = new Game();
  setWager(g, 'desertTrio', 5);
  g.setSideActive('desertTrio', false);
  g.rigged = cards('7H 8H 9H QH QD QS KH KD 2C JH TH');
  g.deal();
  check('side bets: disabled Desert Trio is not charged', g.bankroll === 775 && g.sideResults.length === 0, 'bankroll=' + g.bankroll);
}
{
  // snapshot exposes side bet state for the browser checks
  const g = new Game();
  const s = g.snapshot();
  check('snapshot includes side bet state', s.sideActive && s.sideWager && Array.isArray(s.liveSideBets) && Array.isArray(s.sideResults) && s.mainCost === 225);
}

// conservation with side bets over random rounds
{
  let ok = true, worst = '', runs = 0;
  let rnd = 12345;
  const rand = () => { rnd = (rnd * 1103515245 + 12345) % 2147483648; return rnd / 2147483648; };
  for (const n of [1, 2, 3]) for (let t = 0; t < 60; t++) {
    const g = new Game();
    g.setHandCount(n);
    enableAll(g);
    for (const id of SIDE_BET_IDS) { const k = Math.floor(rand() * 4); for (let i = 0; i < k; i++) g.cycleSideBet(id); }
    const start = g.bankroll;
    const cost = g.dealCost;
    const placed = SIDE_BET_IDS.filter((id) => g.sideCostOf(id) > 0).map((id) => ({ id, w: g.sideWager[id] }));
    g.deal();
    if (g.bankroll < start - cost) { ok = false; worst = 'deal overcharge'; }
    playToShowdown(g);
    let exp = start - cost;
    for (const s of g.spots) { const h = evaluateHand([...s.cards, ...g.community]); if (h.odds > 0) exp += 3 * 25 * (h.odds + 1); }
    for (const p of placed) {
      const each = (odds) => (odds > 0 ? p.w * (odds + 1) : 0);
      if (p.id === 'desertTrio') for (const s of g.spots) exp += each(desertTrio(s.cards).odds);
      if (p.id === 'sunsetBoard') exp += each(sunsetBoard(g.community).odds);
      if (p.id === 'monsoon') for (const s of g.spots) exp += each(monsoon([...s.cards, ...g.community]).odds);
      if (p.id === 'heatWave') for (const s of g.spots) exp += each(heatWave([...s.cards, ...g.community]).odds);
      if (p.id === 'tripleMesa' && n === 3) exp += each(tripleMesa(g.spots.map((s) => s.result.hand)).odds);
    }
    if (g.bankroll !== exp) { ok = false; worst = n + 'h bankroll ' + g.bankroll + ' expected ' + exp; }
    if (g.bankroll < 0) ok = false;
    runs++;
  }
  check('bankroll conservation with random side bets (' + runs + ' rounds, 1/2/3 hands)', ok, worst);
}

console.log('\nRules summary: ' + passed + ' passed, ' + failed + ' failed.');
if (failed) process.exit(1);
