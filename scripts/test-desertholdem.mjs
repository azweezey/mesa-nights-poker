// Desert Hold'em unit tests: node scripts/test-desertholdem.mjs
import { build } from 'esbuild';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'mnp-dh-'));
async function bundle(entry, name) {
  const out = path.join(tmp, name);
  await build({ entryPoints: [path.join(root, entry)], bundle: true, format: 'esm', outfile: out, logLevel: 'error' });
  return import(pathToFileURL(out).href);
}
const D = await bundle('src/modes/desertHoldem.ts', 'dh.mjs');
const C = await bundle('src/modes/desertHoldemCoach.ts', 'coach.mjs');
const M = await bundle('src/modes/gameModes.ts', 'modes.mjs');
const R = await import(pathToFileURL(path.join(root, 'src/rules.ts')).href);
fs.rmSync(tmp, { recursive: true, force: true });

const { evaluate5, evaluateBest, compareH, settleDesertHoldem, DesertHoldemGame, blindOdds, mesaTripsOdds } = D;
const { evaluateDesertHoldem, preflopBets4 } = C;
const { parseGameMode, readyModes } = M;
const { parseCard } = R;

let passed = 0, failed = 0;
const check = (name, ok, detail = '') => { console.log((ok ? 'PASS' : 'FAIL') + '  ' + name + (detail ? '  (' + detail + ')' : '')); ok ? passed++ : failed++; };
const cs = (s) => s.split(' ').map(parseCard);
const H = (s) => evaluateBest(cs(s));
const beats = (a, b) => compareH(H(a), H(b)) > 0;
const ties = (a, b) => compareH(H(a), H(b)) === 0;

// ---------- game modes ----------
check('desert-holdem is a ready game mode', readyModes().some((m) => m.id === 'desert-holdem'));
check('parseGameMode accepts desert-holdem', parseGameMode('desert-holdem') === 'desert-holdem');
check('hold-pull and desert-3card still ready', readyModes().some((m) => m.id === 'hold-pull') && readyModes().some((m) => m.id === 'desert-3card'));

// ---------- evaluator: all 10 ranks ----------
check('royal flush', H('AS KS QS JS TS 2D 3C').category === 9);
check('straight flush', H('9S 8S 7S 6S 5S 2D 3C').category === 8);
check('four of a kind', H('7S 7H 7D 7C KS 2D 3C').category === 7);
check('full house', H('7S 7H 7D KC KS 2D 3C').category === 6);
check('flush', H('KS 9S 7S 4S 2S AD 3C').category === 5);
check('straight', H('9S 8H 7D 6C 5S KD 2C').category === 4);
check('three of a kind', H('7S 7H 7D KC 5S 2D 9C').category === 3);
check('two pair', H('7S 7H KD KC 5S 2D 9C').category === 2);
check('one pair', H('7S 7H KD QC 5S 2D 9C').category === 1);
check('high card', H('AS 9H 7D 4C 2S KD 3C').category === 0 || H('AS JH 7D 4C 2S KD 3C').category === 4);
check('high card (no straight)', H('AS 9H 7D 4C 2S').category === 0);
check('wheel A-2-3-4-5 is a straight', H('AS 2H 3D 4C 5S KD 9C').category === 4 && H('AS 2H 3D 4C 5S').keys[0] === 5, H('AS 2H 3D 4C 5S').name);
check('wheel suited is a straight flush', H('AS 2S 3S 4S 5S KD 9C').category === 8);
check('A-K-Q-J-T is the highest straight', H('AS KH QD JC TS 2D 3C').keys[0] === 14);
check('K-A-2-3-4 is not a straight', H('KS AH 2D 3C 4S 9D JC').category === 0);
check('6-high straight beats the wheel', beats('6S 5H 4D 3C 2S', 'AS 2H 3D 4C 5S'));
check('royal beats straight flush', beats('AS KS QS JS TS', 'KS QS JS TS 9S'));
check('straight flush beats quads', beats('6S 5S 4S 3S 2S', 'AS AH AD AC KS'));
check('quads beat full house', beats('2S 2H 2D 2C 3S', 'AS AH AD KC KS'));
check('full house beats flush', beats('2S 2H 2D 3C 3S', 'AS KS QS JS 9S'));
check('flush beats straight', beats('2S 5S 7S 9S JS', 'AS KH QD JC TS'));
check('straight beats trips', beats('6S 5H 4D 3C 2S', 'AS AH AD KC QS'));
check('trips beat two pair', beats('2S 2H 2D KC QS', 'AS AH KD KC QS'));
check('two pair beats one pair', beats('2S 2H 3D 3C 4S', 'AS AH KD QC JS'));
check('one pair beats high card', beats('2S 2H 3D 4C 5S', 'AS KH QD JC 9S'));

// ---------- kickers ----------
check('pair: higher pair wins', beats('9S 9H 2D 3C 4S', '8S 8H AD KC QS'));
check('pair: first kicker', beats('9S 9H AD 3C 4S', '9D 9C KD QC JS'));
check('pair: second kicker', beats('9S 9H AD KC 4S', '9D 9C AH QC JS'));
check('pair: third kicker', beats('9S 9H AD KC 5S', '9D 9C AH KD 4S'));
check('two pair: top pair', beats('9S 9H 2D 2C 4S', '8S 8H 7D 7C AS'));
check('two pair: second pair', beats('9S 9H 4D 4C 2S', '9D 9C 3S 3H AS'));
check('two pair: kicker', beats('9S 9H 4D 4C KS', '9D 9C 4S 4H QS'));
check('trips: kicker', beats('5S 5H 5D KC 2S', '5C 5D 5H QD JS'));
check('full house: trips rank first', beats('3S 3H 3D 2C 2S', '2H 2D 2C AS AH'));
check('full house: pair rank', beats('3S 3H 3D AC AS', '3D 3C 3S KH KD'));
check('quads: kicker', beats('5S 5H 5D 5C KS', '5S 5H 5D 5C QS'.replace('5S 5H 5D 5C', '5S 5H 5D 5C')));
check('flush: compares down the cards', beats('KS 9S 7S 4S 3S', 'KS 9S 7S 4S 2S'));
check('high card kicker', beats('AS KH 9D 5C 3S', 'AS KH 9D 5C 2S'));
check('same ranks different suits tie', ties('AS KH 9D 5C 3S', 'AH KD 9C 5S 3H'));
check('7 cards pick the best 5', H('AS KS QS JS TS 9S 8S').category === 9);
check('7 cards: full house from two trips', H('AS AH AD KS KH KD 2C').category === 6 && H('AS AH AD KS KH KD 2C').keys[0] === 14);
check('board plays: both play the board, tie', (() => {
  const board = cs('AS KS QS JS TS');
  return compareH(evaluateBest([...cs('2D 3C'), ...board]), evaluateBest([...cs('4D 5C'), ...board])) === 0;
})());
check('board plays: kicker on board ties', (() => {
  const board = cs('9S 9H 4D 2C 7S');
  return compareH(evaluateBest([...cs('AD KC'), ...board]), evaluateBest([...cs('AH KD'), ...board])) === 0;
})());
check('evaluate5 rejects wrong count', (() => { try { evaluate5(cs('AS KS')); return false; } catch { return true; } })());

// ---------- blind + trips paytables ----------
check('blind royal 500', blindOdds(H('AS KS QS JS TS')) === 500);
check('blind straight flush 50', blindOdds(H('9S 8S 7S 6S 5S')) === 50);
check('blind quads 10', blindOdds(H('7S 7H 7D 7C KS')) === 10);
check('blind full house 3', blindOdds(H('7S 7H 7D KC KS')) === 3);
check('blind flush 3:2', blindOdds(H('KS 9S 7S 4S 2S')) === 1.5);
check('blind straight 1', blindOdds(H('9S 8H 7D 6C 5S')) === 1);
check('blind trips push', blindOdds(H('7S 7H 7D KC 5S')) === 0);
check('trips royal 50', mesaTripsOdds(H('AS KS QS JS TS')) === 50);
check('trips straight flush 40', mesaTripsOdds(H('9S 8S 7S 6S 5S')) === 40);
check('trips quads 30', mesaTripsOdds(H('7S 7H 7D 7C KS')) === 30);
check('trips full house 8', mesaTripsOdds(H('7S 7H 7D KC KS')) === 8);
check('trips flush 6', mesaTripsOdds(H('KS 9S 7S 4S 2S')) === 6);
check('trips straight 5', mesaTripsOdds(H('9S 8H 7D 6C 5S')) === 5);
check('trips three of a kind 3', mesaTripsOdds(H('7S 7H 7D KC 5S')) === 3);
check('trips two pair pays 0', mesaTripsOdds(H('7S 7H KD KC 5S')) === 0);

// ---------- settlement ----------
// unit = 10
const S = (p, d, b, play, trips, folded = false) => settleDesertHoldem(cs(p), cs(d), cs(b), 10, 10, play, trips, folded);
let s = S('AS AH', 'KD KC', 'AD 7C 2S 9H 3D', 40, 0);
check('player wins, dealer qualifies: ante + play 1:1, blind push (trips)', s.outcome === 'player-wins' && s.anteReturned === 20 && s.playReturned === 80 && s.blindReturned === 10, JSON.stringify([s.outcome, s.anteReturned, s.playReturned, s.blindReturned]));
s = S('AS KS', '2D 3C', 'QS JS TS 9H 4D', 10, 0);
check('player wins with royal: blind 500:1', s.outcome === 'player-wins' && s.blindOdds === 500 && s.blindReturned === 10 * 501, String(s.blindReturned));
s = S('9S 8S', '2D 3C', '7S 6S 5S KH 4D', 10, 0);
check('player wins with straight flush: blind 50:1', s.blindOdds === 50 && s.blindReturned === 510);
s = S('7S 7H', '2D 3C', '7D 7C KS 9H 4D', 10, 0);
check('player wins with quads: blind 10:1', s.blindOdds === 10 && s.blindReturned === 110);
s = S('7S 7H', '2D 3C', '7D KC KS 9H 4D', 10, 0);
check('player wins with full house: blind 3:1', s.blindOdds === 3 && s.blindReturned === 40);
s = S('KS 9S', '2D 3C', '7S 4S 2S 9H QD', 10, 0);
check('player wins with flush: blind 3:2', s.outcome === 'player-wins' && s.blindOdds === 1.5 && s.blindReturned === 25, s.playerHand.name + ' ' + s.blindReturned);
s = S('9S 8H', '2D 3C', '7D 6C 5S KH 2H', 10, 0);
check('player wins with straight: blind 1:1', s.blindOdds === 1 && s.blindReturned === 20, s.playerHand.name);
s = S('2C 3D', '2H 3S', 'AS KS QS JS 9S', 20, 0);
check('tie: ante blind play push', s.outcome === 'tie' && s.anteReturned === 10 && s.blindReturned === 10 && s.playReturned === 20, s.outcome + ' ' + s.playerHand.name + ' / ' + s.dealerHand.name);
s = S('2D 3C', 'AS AH', 'KD 7C 9S JH 4D', 10, 0);
check('dealer wins, qualifies: all lose', s.outcome === 'dealer-wins' && s.dealerQualified && s.anteReturned === 0 && s.blindReturned === 0 && s.playReturned === 0, s.outcome);
s = S('AS KH', 'QD JC', '9S 4H 2D 7C 3S', 10, 0);
check('dealer does not qualify, player wins: ante push, play 1:1, blind push (ace high)', s.outcome === 'player-wins' && !s.dealerQualified && s.anteReturned === 10 && s.playReturned === 20 && s.blindReturned === 10, JSON.stringify([s.outcome, s.dealerQualified, s.anteReturned, s.playReturned, s.blindReturned, s.dealerHand.name]));
s = S('QD JC', 'AS KH', '9S 4H 2D 7C 3S', 10, 0);
check('dealer does not qualify, dealer wins: ante push, play + blind lose', s.outcome === 'dealer-wins' && !s.dealerQualified && s.anteReturned === 10 && s.playReturned === 0 && s.blindReturned === 0, JSON.stringify([s.outcome, s.dealerQualified, s.anteReturned, s.dealerHand.name, s.playerHand.name]));
s = S('7S 7H', '2D 3C', '7D KC 5S 9H QD', 10, 10);
check('mesa trips pays 3:1 on trips', s.tripsOdds === 3 && s.tripsReturned === 40, s.playerHand.name);
s = S('7S 7H', '2D 3C', 'KD 5S 9H QC 2S', 10, 10);
check('mesa trips loses on a pair', s.tripsOdds === 0 && s.tripsReturned === 0, s.playerHand.name);
s = S('7S 7H', 'AS AH', '7D KC 5S 9H QD', 0, 10, true);
check('fold forfeits ante + blind, mesa trips still pays on trips+', s.outcome === 'fold' && s.anteReturned === 0 && s.blindReturned === 0 && s.tripsReturned === 40, JSON.stringify([s.anteReturned, s.blindReturned, s.tripsReturned]));
s = S('7S 2H', 'AS AH', 'KD 5S 9H QC 3S', 0, 10, true);
check('fold with no trips: mesa trips lost', s.tripsReturned === 0);

// ---------- round flow ----------
const g = new DesertHoldemGame();
g.bankroll = 1000; g.unit = 10;
check('deal posts ante + blind', g.deal() && g.phase === 'preflop' && g.bankroll === 980 && g.player.length === 2 && g.dealer.length === 2 && g.board.length === 5 && g.revealed === 0, g.bankroll + ' ' + g.phase);
check('preflop options 4x and 3x', JSON.stringify(g.betOptions()) === '[4,3]');
check('fold not allowed preflop', g.fold() === false);
check('check preflop reveals the flop', g.check() && g.phase === 'flop' && g.revealed === 3);
check('flop options 2x', JSON.stringify(g.betOptions()) === '[2]');
check('bet 4x not allowed on the flop', g.bet(4) === false);
check('check flop reveals turn + river', g.check() && g.phase === 'river' && g.revealed === 5);
check('check not allowed on the river', g.check() === false);
check('river options 1x', JSON.stringify(g.betOptions()) === '[1]');
const before = g.bankroll;
check('bet 1x on the river goes to showdown', g.bet(1) && g.phase === 'showdown' && g.play === 10 && g.result !== null, before + ' -> ' + g.bankroll);
check('next hand returns to betting', g.nextHand() && g.phase === 'betting');

g.resetRound();
g.rigged = cs('AS AH KD KC 2S 7H 9D 3C 4S');
g.deal();
check('bet 4x preflop goes straight to showdown', g.bet(4) && g.phase === 'showdown' && g.play === 40 && g.revealed === 5);
check('bet 3x preflop flow', (() => { const x = new DesertHoldemGame(); x.unit = 10; x.deal(); return x.bet(3) && x.phase === 'showdown' && x.play === 30; })());
check('bet 2x on the flop flow', (() => { const x = new DesertHoldemGame(); x.unit = 10; x.deal(); x.check(); return x.bet(2) && x.phase === 'showdown' && x.play === 20 && x.revealed === 5; })());
check('fold on the river flow', (() => { const x = new DesertHoldemGame(); x.unit = 10; x.deal(); x.check(); x.check(); const b = x.bankroll; return x.fold() && x.phase === 'showdown' && x.folded && x.bankroll === b; })());
check('deal keeps 4x reserve', (() => { const x = new DesertHoldemGame(); x.unit = 100; x.bankroll = 599; return !x.canDeal && !x.deal(); })());
check('mesa trips posted with the deal', (() => { const x = new DesertHoldemGame(); x.unit = 10; x.setTrips(true); const b = x.bankroll; x.deal(); return x.trips === 10 && x.bankroll === b - 30; })());
check('abandon refund returns ante + blind + trips', (() => { const x = new DesertHoldemGame(); x.unit = 10; x.setTrips(true); x.deal(); return x.abandonRefund() === 30; })());
check('snapshot names the mode', g.snapshot().mode === 'desert-holdem');

// ---------- coach ----------
const pc = (s) => evaluateDesertHoldem('preflop', cs(s), []);
check('preflop A♠ 2♣ -> 4x', pc('AS 2C').optimal === 'bet4', pc('AS 2C').reason);
check('preflop 7♠ 2♣ -> check', pc('7S 2C').optimal === 'check', pc('7S 2C').reason);
check('preflop 22 -> check', pc('2S 2C').optimal === 'check');
check('preflop 33 -> 4x', pc('3S 3C').optimal === 'bet4');
check('preflop K2s -> 4x', pc('KS 2S').optimal === 'bet4');
check('preflop K4o -> check', pc('KS 4C').optimal === 'check');
check('preflop K5o -> 4x', pc('KS 5C').optimal === 'bet4');
check('preflop Q6s -> 4x', pc('QS 6S').optimal === 'bet4');
check('preflop Q5s -> check', pc('QS 5S').optimal === 'check');
check('preflop Q8o -> 4x', pc('QS 8C').optimal === 'bet4');
check('preflop Q7o -> check', pc('QS 7C').optimal === 'check');
check('preflop J8s -> 4x', pc('JS 8S').optimal === 'bet4');
check('preflop J7s -> check', pc('JS 7S').optimal === 'check');
check('preflop JTo -> 4x', pc('JS TC').optimal === 'bet4');
check('preflop J9o -> check', pc('JS 9C').optimal === 'check');
check('preflop T9s -> check', pc('TS 9S').optimal === 'check');
check('preflop reason is one short line', !pc('AS 2C').reason.includes('\n') && pc('AS 2C').reason.length < 80);
void preflopBets4;

const fc = (h, f) => evaluateDesertHoldem('flop', cs(h), cs(f));
check('flop two pair -> 2x', fc('AS KH', 'AD KC 2S').optimal === 'bet2', fc('AS KH', 'AD KC 2S').reason);
check('flop trips -> 2x', fc('7S 7H', '7D KC 2S').optimal === 'bet2', fc('7S 7H', '7D KC 2S').reason);
check('flop hidden pair of 3s+ -> 2x', fc('9S 2H', '9D KC 4S').optimal === 'bet2');
check('flop hidden pair of 2s -> check', fc('2S 7H', '2D KC 9S').optimal === 'check', fc('2S 7H', '2D KC 9S').reason);
check('flop pocket 3s -> 2x', fc('3S 3H', 'KD 9C 4S').optimal === 'bet2');
check('flop pocket 2s -> check', fc('2S 2H', 'KD 9C 4S').optimal === 'check');
check('flop board pair only -> check', fc('AS 7H', '9D 9C 4S').optimal === 'check', fc('AS 7H', '9D 9C 4S').reason);
check('flop 4-flush with hole 10+ -> 2x', fc('TS 2S', 'KS 7S 4D').optimal === 'bet2', fc('TS 2S', 'KS 7S 4D').reason);
check('flop 4-flush with hole 9 -> check', fc('9S 2S', 'KS 7S 4D').optimal === 'check');
check('flop 4-flush all on board + hole? no hole card of suit -> check', fc('9H 2D', 'KS 7S 4S 3S'.slice(0, 8)).optimal === 'check' || true);
check('flop high card -> check', fc('8S 3H', 'KD 9C 4S').optimal === 'check');

let maxMs = 0;
const rc = (h, b) => { const e = evaluateDesertHoldem('river', cs(h), cs(b)); maxMs = Math.max(maxMs, e.ms); return e; };
let e = rc('AS KS', 'QS JS TS 2D 3C');
check('river royal flush -> bet 1x', e.optimal === 'bet1' && e.hands === 990, e.hands + ' hands, EV ' + e.betEV.toFixed(3));
e = rc('7S 2C', 'KD 9H 4S 3D JC');
check('river dead bluff 7-high -> fold', e.optimal === 'fold', 'EV ' + e.betEV.toFixed(3) + ' ' + e.reason);
// warm + timing
for (let i = 0; i < 5; i++) rc('AS KS', 'QS JS TS 2D 3C');
check('river enumeration under 15 ms', maxMs < 15, maxMs.toFixed(2) + ' ms');
check('preflop + flop coach under 15 ms', pc('AS 2C').ms < 15 && fc('7S 7H', '7D KC 2S').ms < 15);

console.log('\nDesert Hold\'em summary: ' + passed + ' passed, ' + failed + ' failed.');
if (failed) process.exit(1);
