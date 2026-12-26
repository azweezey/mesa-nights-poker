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

console.log('\nRules summary: ' + passed + ' passed, ' + failed + ' failed.');
if (failed) process.exit(1);
