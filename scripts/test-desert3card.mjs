// Desert 3-Card unit tests: node scripts/test-desert3card.mjs
import { build } from 'esbuild';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'mnp-d3-'));
async function bundle(entry, name) {
  const out = path.join(tmp, name);
  await build({ entryPoints: [path.join(root, entry)], bundle: true, format: 'esm', outfile: out, logLevel: 'error' });
  return import(pathToFileURL(out).href);
}
const D = await bundle('src/modes/desert3Card.ts', 'd3.mjs');
const C = await bundle('src/modes/desert3CardCoach.ts', 'coach.mjs');
const M = await bundle('src/modes/gameModes.ts', 'modes.mjs');
const R = await import(pathToFileURL(path.join(root, 'src/rules.ts')).href);
fs.rmSync(tmp, { recursive: true, force: true });

const { evaluate3, compare3, dealerQualifies, settleDesert3Card, Desert3CardGame } = D;
const { evaluateDesert3Card } = C;
const { parseGameMode, readyModes, GAME_MODES } = M;
const { parseCard, newDeck } = R;

let passed = 0, failed = 0;
const check = (name, ok, detail = '') => { console.log((ok ? 'PASS' : 'FAIL') + '  ' + name + (detail ? '  (' + detail + ')' : '')); ok ? passed++ : failed++; };
const H = (s) => evaluate3(s.split(' ').map(parseCard));
const beats = (a, b) => compare3(H(a), H(b)) > 0;
const ties = (a, b) => compare3(H(a), H(b)) === 0;

// ---------- categories ----------
check('straight flush', H('9S 8S 7S').category === 5);
check('three of a kind', H('7S 7H 7D').category === 4);
check('straight', H('9S 8H 7D').category === 3);
check('flush', H('KS 9S 2S').category === 2);
check('pair', H('KS KH 2S').category === 1);
check('high card', H('KS 9H 2S').category === 0);
check('A-2-3 is a straight', H('AS 2H 3D').category === 3, H('AS 2H 3D').name);
check('A-2-3 suited is a straight flush', H('AS 2S 3S').category === 5);
check('A-K-2 is not a straight', H('AS KH 2D').category === 0);
check('K-A-2 is not a straight', H('KS AH 2D').category === 0);
check('A-K-Q is a straight', H('AS KH QD').category === 3);
check('3-card straight beats flush', beats('4S 3H 2D', 'AS KS 9S'));
check('straight flush beats trips', beats('4S 3S 2S', 'AS AH AD'));
check('trips beat straight', beats('2S 2H 2D', 'AS KH QD'));
check('flush beats pair', beats('4S 7S 9S', 'AS AH KD'));
check('pair beats high card', beats('2S 2H 3D', 'AS KH 9D'));

// ---------- tiebreakers ----------
check('A-K-Q straight beats K-Q-J straight', beats('AS KH QD', 'KS QH JD'));
check('A-2-3 is the lowest straight', beats('4S 3H 2D', 'AS 2H 3D') && !beats('AS 2H 3D', '4S 3H 2D'));
check('A-2-3 straight beats A-K-Q? no', !beats('AS 2H 3D', 'AS KH QD'));
check('higher straight flush wins', beats('AS KS QS', 'KS QS JS'));
check('A-2-3 straight flush is lowest straight flush', beats('4S 3S 2S', 'AS 2S 3S'));
check('higher trips win', beats('5S 5H 5D', '4S 4H 4D'));
check('flush compares top card', beats('KS 8S 3S', 'QS JS 9S'));
check('flush compares second card', beats('KS 9S 3S', 'KS 8S 7S'));
check('flush compares third card', beats('KS 9S 4S', 'KS 9S 3S'));
check('pair compares pair rank', beats('5S 5H 2D', '4S 4H AD'));
check('pair compares kicker', beats('9S 9H KD', '9D 9C QD'));
check('pair kicker with pair low', beats('KS 4H 4D', 'QS 4S 4C'));
check('high card compares top', beats('AS 5H 3D', 'KS QH 9D'));
check('high card compares second', beats('AS 9H 3D', 'AS 8H 7D'));
check('high card compares third', beats('AS 9H 4D', 'AS 9H 3D'));
check('same ranks different suits tie', ties('AS KH QD', 'AH KD QC'));
check('same pair different suits tie', ties('8S 8H 3D', '8D 8C 3S'));

// ---------- dealer qualification ----------
check('Q-high qualifies', dealerQualifies(H('QS 8H 3D')));
check('K-high qualifies', dealerQualifies(H('KS 8H 3D')));
check('A-high qualifies', dealerQualifies(H('AS 4H 2D')));
check('J-high does not qualify', !dealerQualifies(H('JS 8H 3D')));
check('J-10-8 high card does not qualify', !dealerQualifies(H('JS 10H 8D')));
check('10-high does not qualify', !dealerQualifies(H('10S 8H 3D')));
check('pair of 2s qualifies', dealerQualifies(H('2S 2H 5D')));
check('J-10-9 is a straight, so it qualifies', H('JS 10H 9D').category === 3 && dealerQualifies(H('JS 10H 9D')));
check('J-high flush qualifies', dealerQualifies(H('JS 8S 3S')));

// ---------- settlement (ante 10, play 10, cactus 10) ----------
const S = (p, d, folded = false, cactus = 10) => settleDesert3Card(p.split(' ').map(parseCard), d.split(' ').map(parseCard), 10, folded ? 0 : 10, cactus, folded);
{
  const s = S('AS KH 9D', 'QS 8H 3C');
  check('player beats qualifying dealer: ante 1:1 + play 1:1', s.outcome === 'player-wins' && s.anteReturned === 20 && s.playReturned === 20, s.text);
}
{
  const s = S('KS QH 9D', 'KH QD 9C');
  check('tie: ante push + play push', s.outcome === 'tie' && s.anteReturned === 10 && s.playReturned === 10, s.text);
}
{
  const s = S('KS 8H 3D', 'AS QH 9C');
  check('dealer beats player: ante & play lose', s.outcome === 'dealer-wins' && s.anteReturned === 0 && s.playReturned === 0 && s.returned === 0, s.text);
}
{
  const s = S('7S 4H 2D', 'JS 8H 3C');
  check('dealer J-high does not qualify: ante 1:1, play push', s.outcome === 'dealer-no-qualify' && s.anteReturned === 20 && s.playReturned === 10, s.text);
}
{
  const s = S('2S 2H 2D', 'KS KH KD', false, 0);
  check('ante bonus trips 4:1 even when dealer wins', s.outcome === 'dealer-wins' && s.bonusOdds === 4 && s.bonusWon === 40 && s.returned === 40, s.text);
}
{
  const s = S('9S 8S 7S', '2H 5D 9C', false, 0);
  check('ante bonus straight flush 5:1', s.bonusOdds === 5 && s.bonusWon === 50, s.text);
}
{
  const s = S('9S 8H 7D', '2H 5D 9C', false, 0);
  check('ante bonus straight 1:1', s.bonusOdds === 1 && s.bonusWon === 10, s.text);
}
{
  const s = S('AS 2H 3D', '2H 5D 9C', false, 0);
  check('A-2-3 straight gets ante bonus 1:1', s.playerHand.category === 3 && s.bonusOdds === 1, s.text);
}
{
  const s = S('KS 9S 2S', '2H 5D 9C', false, 0);
  check('flush gets no ante bonus', s.bonusOdds === 0, s.text);
}
{
  const s = S('9S 8S 7S', '2H 5D 9C');
  check('cactus pair straight flush 40:1', s.cactusOdds === 40 && s.cactusReturned === 410, s.text);
}
check('cactus pair trips 30:1', S('7S 7H 7D', '2H 5D 9C').cactusOdds === 30);
check('cactus pair straight 6:1', S('9S 8H 7D', '2H 5D 9C').cactusOdds === 6);
check('cactus pair flush 3:1', S('KS 9S 2S', '2H 5D 9C').cactusOdds === 3);
check('cactus pair pair 1:1', S('KS KH 2S', '2H 5D 9C').cactusReturned === 20);
check('cactus pair high card loses', S('KS 9H 2S', '2H 5D 9C').cactusReturned === 0);
{
  const s = S('9S 8S 7S', '2H 5D 9C', true, 10);
  check('fold forfeits ante and cactus pair (no cactus payout even with a straight flush)', s.outcome === 'fold' && s.returned === 0 && s.cactusReturned === 0 && s.anteReturned === 0, s.text);
}
{
  const s = S('KS 9H 2S', '2H 5D 9C', false, 0);
  check('no cactus bet: cactus returned 0', s.cactusReturned === 0);
}
{
  // straight beats flush at showdown
  const s = S('6S 5H 4D', 'AS KS 9S', false, 0);
  check('showdown: straight beats dealer flush', s.outcome === 'player-wins', s.text);
}

// ---------- game flow + bankroll ----------
{
  const g = new Desert3CardGame();
  g.unit = 25;
  check('deal cost reserves ante + play', g.dealCost === 50);
  g.rigged = ['QS', '6D', '4C', 'JS', '8H', '3D'].map(parseCard);
  const before = g.bankroll;
  check('deal succeeds', g.deal() && g.phase === 'decision');
  check('deal charges ante only', g.bankroll === before - 25, String(g.bankroll));
  check('player cards rigged', g.player.map((c) => c.rank + c.suit).join(' ') === '12S 6D 4C');
  check('play works', g.playBet() && g.phase === 'showdown');
  // dealer J-8-3 does not qualify; player Q-6-4 high card. ante 1:1 (+50 returned), play push (+25)
  check('no-qualify payout credited', g.result.outcome === 'dealer-no-qualify' && g.bankroll === before - 50 + 50 + 25, g.message + ' bank ' + g.bankroll);
  check('next hand returns to betting', g.nextHand() && g.phase === 'betting' && g.player.length === 0);
}
{
  const g = new Desert3CardGame();
  g.unit = 25; g.setCactus(true);
  g.rigged = ['9S', '8S', '7S', '2H', '5D', '9C'].map(parseCard);
  const before = g.bankroll;
  g.deal();
  check('cactus charged on deal', g.bankroll === before - 50 && g.cactus === 25);
  g.fold();
  check('fold loses ante + cactus, dealer not paid', g.bankroll === before - 50 && g.result.outcome === 'fold', g.message);
}
{
  const g = new Desert3CardGame();
  g.unit = 25; g.setCactus(true);
  g.rigged = ['9S', '8S', '7S', 'AS', 'KS', '2H'].map(parseCard);
  const before = g.bankroll;
  g.deal();
  g.playBet();
  // player SF vs dealer A-K-2 (A high, qualifies) -> player wins. ante 50, play 50, bonus 5:1 = 125, cactus 40:1 = 25*41 = 1025
  const expect = before - 25 - 25 - 25 + 50 + 50 + 125 + 1025;
  check('straight flush full payout incl bonus + cactus', g.bankroll === expect, g.bankroll + ' vs ' + expect + ' · ' + g.message);
}
{
  const g = new Desert3CardGame();
  g.bankroll = 40; g.unit = 25;
  check('cannot deal without play reserve', !g.canDeal && !g.deal());
  g.bankroll = 50;
  check('can deal with ante + play reserve', g.canDeal);
}
{
  const g = new Desert3CardGame();
  g.deal();
  check('abandon refund returns ante mid-decision', g.abandonRefund() === g.ante);
  g.fold();
  check('abandon refund is 0 after showdown', g.abandonRefund() === 0);
}

// ---------- exact-EV coach ----------
{
  const e = evaluateDesert3Card(['QS', '6D', '4C'].map(parseCard));
  check('Q♠ 6♦ 4♣ recommends PLAY', e.optimal === 'play', 'playEV ' + e.playEV.toFixed(4) + ' hands ' + e.hands);
  check('enumerates C(49,3) = 18424 dealer hands', e.hands === 18424, String(e.hands));
  check('coach runs under 15 ms', e.ms < 15, e.ms.toFixed(2) + ' ms');
}
{
  const e = evaluateDesert3Card(['QS', '6D', '3C'].map(parseCard));
  check('Q♠ 6♦ 3♣ recommends FOLD', e.optimal === 'fold', 'playEV ' + e.playEV.toFixed(4));
}
{
  const e = evaluateDesert3Card(['QS', '6D', '4C'].map(parseCard), [], 25);
  check('edge dollars scale with ante', Math.abs(e.edgeDollars - e.edgeUnits * 25) < 1e-9);
}
check('Q-7-2 plays', evaluateDesert3Card(['QS', '7D', '2C'].map(parseCard)).optimal === 'play');
check('Q-5-4 folds', evaluateDesert3Card(['QS', '5D', '4C'].map(parseCard)).optimal === 'fold');
check('K-2-3 plays', evaluateDesert3Card(['KS', '2D', '3C'].map(parseCard)).optimal === 'play');
check('J-10-8 folds', evaluateDesert3Card(['JS', '10D', '8C'].map(parseCard)).optimal === 'fold');
check('any pair plays', evaluateDesert3Card(['2S', '2D', '3C'].map(parseCard)).optimal === 'play');
check('fold EV is -1 ante', evaluateDesert3Card(['2S', '7D', '9C'].map(parseCard)).foldEV === -1);

// exhaustive: every Q-high hand is play iff it is Q-6-4 or better (by the sorted rank tuple), ignoring suits
{
  const deck = newDeck();
  let bad = 0, checked = 0, worst = '';
  const seen = new Set();
  for (let i = 0; i < deck.length; i++) for (let j = i + 1; j < deck.length; j++) for (let k = j + 1; k < deck.length; k++) {
    const cards = [deck[i], deck[j], deck[k]];
    const h = evaluate3(cards);
    if (h.category !== 0 || h.keys[0] !== 12) continue;
    const sig = h.keys.join('-');
    if (seen.has(sig)) continue;
    seen.add(sig);
    const e = evaluateDesert3Card(cards);
    // Q-6-4 or better: second card > 6, or second card == 6 and third card >= 4
    const better = h.keys[1] > 6 || (h.keys[1] === 6 && h.keys[2] >= 4);
    checked++;
    if ((e.optimal === 'play') !== better) { bad++; worst = sig + ' -> ' + e.optimal + ' ' + e.playEV.toFixed(4); }
  }
  check('Q-6-4 rule holds for every queen-high hand (' + checked + ' rank patterns)', bad === 0 && checked > 10, worst || checked + ' patterns');
}
{
  // K-high and A-high always play; hands below Q-6-4 with queen or lower: check J-high never... J-high can still be a straight.
  let bad = 0;
  const deck = newDeck();
  for (let i = 0; i < deck.length; i++) for (let j = i + 1; j < deck.length; j++) for (let k = j + 1; k < deck.length; k++) {
    const cards = [deck[i], deck[j], deck[k]];
    const h = evaluate3(cards);
    if (h.category === 0 && h.keys[0] >= 13 && evaluateDesert3Card(cards).optimal !== 'play') bad++;
  }
  check('every king-high or ace-high hand plays', bad === 0, String(bad));
}

// ---------- mode registry ----------
check('default mode parses to hold-pull', parseGameMode(null) === 'hold-pull' && parseGameMode('nope') === 'hold-pull');
check('desert-3card parses', parseGameMode('desert-3card') === 'desert-3card');
check('unready future modes fall back to hold-pull', parseGameMode('jacks-or-better') === 'jacks-or-better' && parseGameMode('not-a-mode') === 'hold-pull');
check('desert-5stud is ready and parses', parseGameMode('desert-5stud') === 'desert-5stud');
check('registry lists 7 modes, 7 ready', GAME_MODES.length === 7 && readyModes().length === 7);
check('mode names are trademark-clean originals', readyModes().map((m) => m.name).join('|') === "Hold & Pull|Desert 3-Card|Desert Hold'em|Desert 5-Card Stud|Jacks or Better|Desert Blackjack|Mesa Ring Hold'em");

console.log('\nDesert 3-Card summary: ' + passed + ' passed, ' + failed + ' failed.');
if (failed) process.exit(1);
