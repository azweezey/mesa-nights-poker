// Desert 5-Card Stud unit tests: node scripts/test-desert5stud.mjs
import { build } from 'esbuild';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'mnp-ds-'));
async function bundle(entry, name) {
  const out = path.join(tmp, name);
  await build({ entryPoints: [path.join(root, entry)], bundle: true, format: 'esm', outfile: out, logLevel: 'error' });
  return import(pathToFileURL(out).href);
}
const D = await bundle('src/modes/desert5Stud.ts', 'ds.mjs');
const C = await bundle('src/modes/desert5StudCoach.ts', 'coach.mjs');
const M = await bundle('src/modes/gameModes.ts', 'modes.mjs');
const R = await import(pathToFileURL(path.join(root, 'src/rules.ts')).href);
fs.rmSync(tmp, { recursive: true, force: true });

const { evaluate5, compareH, dealerQualifies5, raiseOdds, saguaroOdds, settleDesert5Stud, Desert5StudGame } = D;
const { evaluateDesert5Stud } = C;
const { parseGameMode, readyModes, GAME_MODES } = M;
const { parseCard } = R;

let passed = 0, failed = 0;
const check = (name, ok, detail = '') => { console.log((ok ? 'PASS' : 'FAIL') + '  ' + name + (detail ? '  (' + detail + ')' : '')); ok ? passed++ : failed++; };
const cs = (s) => s.split(' ').map(parseCard);
const H = (s) => evaluate5(cs(s));
const beats = (a, b) => compareH(H(a), H(b)) > 0;
const ties = (a, b) => compareH(H(a), H(b)) === 0;

// ---------- game modes ----------
check('desert-5stud is a ready game mode', readyModes().some((m) => m.id === 'desert-5stud' && m.name === 'Desert 5-Card Stud'));
check('parseGameMode accepts desert-5stud', parseGameMode('desert-5stud') === 'desert-5stud');
check('hold-pull, desert-3card, desert-holdem still ready', ['hold-pull', 'desert-3card', 'desert-holdem'].every((id) => readyModes().some((m) => m.id === id)));
check('jacks-or-better now ready', readyModes().some((m) => m.id === 'jacks-or-better') && parseGameMode('jacks-or-better') === 'jacks-or-better');
check('registry lists 6 modes, 6 ready', GAME_MODES.length === 6 && readyModes().length === 6);

// ---------- evaluator: all 10 ranks ----------
check('royal flush', H('AS KS QS JS TS').category === 9);
check('straight flush', H('9S 8S 7S 6S 5S').category === 8);
check('steel wheel straight flush A-5', H('AS 2S 3S 4S 5S').category === 8 && H('AS 2S 3S 4S 5S').keys[0] === 5);
check('four of a kind', H('7S 7H 7D 7C KS').category === 7);
check('full house', H('7S 7H 7D KC KS').category === 6);
check('flush', H('AS JS 8S 5S 2S').category === 5);
check('straight', H('9S 8H 7D 6C 5S').category === 4);
check('wheel straight A-2-3-4-5', H('AS 2H 3D 4C 5S').category === 4 && H('AS 2H 3D 4C 5S').keys[0] === 5);
check('wheel is the lowest straight', beats('6S 5H 4D 3C 2S', 'AS 2H 3D 4C 5S'));
check('three of a kind', H('7S 7H 7D KC 2S').category === 3);
check('two pair', H('7S 7H KD KC 2S').category === 2);
check('one pair', H('7S 7H KD QC 2S').category === 1);
check('high card', H('AS JH 8D 5C 2S').category === 0);
check('ranking order royal > sf > quads > boat > flush > straight > trips > two pair > pair > high',
  beats('AS KS QS JS TS', '9S 8S 7S 6S 5S') && beats('9S 8S 7S 6S 5S', 'AS AH AD AC KS') && beats('AS AH AD AC KS', 'KS KH KD QC QS')
  && beats('KS KH KD QC QS', 'AS JS 8S 5S 2S') && beats('AS JS 8S 5S 2S', '9S 8H 7D 6C 5S') && beats('9S 8H 7D 6C 5S', 'AS AH AD KC QS')
  && beats('AS AH AD KC QS', 'AS AH KD KC QS') && beats('AS AH KD KC QS', 'AS AH KD QC JS') && beats('AS AH KD QC JS', 'AS KH QD JC 9S'));

// ---------- kicker tiebreaks ----------
check('high card kicker: A-K-9-5-3 beats A-K-9-5-2', beats('AS KH 9D 5C 3S', 'AH KD 9C 5S 2H'));
check('pair kicker: 8-8-A-K-5 beats 8-8-A-Q-J', beats('8S 8H AD KC 5S', '8D 8C AH QS JH'));
check('pair rank beats pair kickers: 9-9-3-2 beats? no, 2-2 vs 3 high', beats('2S 2H 3D 4C 5S', 'AS KH QD JC 9S'));
check('two pair: kings and 3s beats queens and jacks', beats('KS KH 3D 3C 2S', 'QS QH JD JC AS'));
check('two pair kicker decides', beats('KS KH 3D 3C AS', 'KD KC 3H 3S QS'));
check('trips kicker decides', beats('5S 5H 5D AC 3S', '5C 5S 5H KD QS'.replace('5S 5H', '5C 5S')));
check('quads kicker decides', beats('4S 4H 4D 4C AS', '4S 4H 4D 4C KS'));
check('full house: trips rank decides, pair ignored', beats('3S 3H 3D 2C 2S', '2H 2D 2C AS AH'));
check('flush kickers decide', beats('AS JS 8S 5S 3S', 'AH JH 8H 5H 2H'));
check('straight flush high card decides', beats('TS 9S 8S 7S 6S', '9H 8H 7H 6H 5H'));
check('same ranks different suits tie', ties('AS KH 9D 5C 3S', 'AH KD 9C 5S 3H'));

// ---------- dealer qualification ----------
const q = (s) => dealerQualifies5(H(s));
check('A-K-4-3-2 qualifies', q('AS KH 4D 3C 2S'));
check('A-Q-J-10-8 does NOT qualify', !q('AS QH JD TC 8S'));
check('K-Q-J-9-7 does NOT qualify', !q('KS QH JD 9C 7S'));
check('A-J-9-6-3 does NOT qualify', !q('AS JH 9D 6C 3S'));
check('low pair qualifies', q('2S 2H 5D 7C 9S'));
check('wheel straight qualifies', q('AS 2H 3D 4C 5S'));
check('A-K with a pair qualifies', q('AS AH KD 4C 2S'));

// ---------- raise paytable ----------
const ro = (s) => raiseOdds(H(s));
check('raise royal flush 100:1', ro('AS KS QS JS TS') === 100);
check('raise straight flush 50:1', ro('9S 8S 7S 6S 5S') === 50);
check('raise four of a kind 20:1', ro('7S 7H 7D 7C KS') === 20);
check('raise full house 7:1', ro('7S 7H 7D KC KS') === 7);
check('raise flush 5:1', ro('AS JS 8S 5S 2S') === 5);
check('raise straight 4:1', ro('9S 8H 7D 6C 5S') === 4);
check('raise three of a kind 3:1', ro('7S 7H 7D KC 2S') === 3);
check('raise two pair 2:1', ro('7S 7H KD KC 2S') === 2);
check('raise one pair 1:1', ro('7S 7H KD QC 2S') === 1);
check('raise high card 1:1', ro('AS KH 9D 5C 3S') === 1);

// ---------- saguaro bonus ----------
const so = (s) => saguaroOdds(H(s));
check('saguaro royal 500, sf 100, quads 50, boat 25, flush 10', so('AS KS QS JS TS') === 500 && so('9S 8S 7S 6S 5S') === 100 && so('7S 7H 7D 7C KS') === 50 && so('7S 7H 7D KC KS') === 25 && so('AS JS 8S 5S 2S') === 10);
check('saguaro loses on straight or less', so('9S 8H 7D 6C 5S') === 0 && so('7S 7H 7D KC 2S') === 0 && so('AS KH 9D 5C 3S') === 0);

// ---------- settlement (ante 25, raise 50, bonus 25) ----------
const S = (p, d, folded = false, bonus = 25) => settleDesert5Stud(cs(p), cs(d), 25, folded ? 0 : 50, bonus, folded);
let s = S('AS JS 8S 5S 2S', 'KS KH 9D 4C 3S');
check('flush beats qualifying pair: ante 1:1 + raise 5:1', s.outcome === 'player-wins' && s.anteReturned === 50 && s.raiseOdds === 5 && s.raiseReturned === 300, s.text);
s = S('AS AH 8S 5S 2D', 'KS KH 9D 4C 3S');
check('aces beat kings: raise 1:1', s.outcome === 'player-wins' && s.raiseReturned === 100 && s.anteReturned === 50, s.text);
s = S('KS KH 9D 4C 3S', 'AS AH 8S 5S 2D');
check('qualifying dealer beats player: ante & raise lose', s.outcome === 'dealer-wins' && s.anteReturned === 0 && s.raiseReturned === 0, s.text);
s = S('KS KH 9D 4C 3S', 'KD KC 9H 4S 3D');
check('tie: ante push, raise push', s.outcome === 'tie' && s.anteReturned === 25 && s.raiseReturned === 50, s.text);
s = S('7S 2H 4D 9C JS', 'QS JH 9D 5C 3S');
check('dealer Q-J high does not qualify: ante 1:1, raise push even if dealer has more', s.outcome === 'dealer-no-qualify' && s.anteReturned === 50 && s.raiseReturned === 50, s.text);
s = S('AS KS QS JS TS', 'QS QH 9D 5C 3S');
check('royal vs qualifying pair: raise 100:1', s.raiseReturned === 50 * 101 && s.bonusOdds === 500 && s.bonusReturned === 25 * 501, s.text);
s = S('AS JS 8S 5S 2S', 'KS KH 9D 4C 3S', true);
check('fold with a flush: ante lost, saguaro pays 10:1', s.outcome === 'fold' && s.anteReturned === 0 && s.raiseReturned === 0 && s.bonusOdds === 10 && s.bonusReturned === 275 && s.returned === 275, s.text);
s = S('AS KS 8S 5S 2D', 'KS KH 9D 4C 3S', true);
check('fold with A-K high: ante lost, saguaro lost', s.outcome === 'fold' && s.returned === 0, s.text);
s = S('AS JS 8S 5S 2S', 'KS KH 9D 4C 3S', false, 0);
check('no bonus wager: bonus returns 0', s.bonusReturned === 0 && s.bonusOdds === 0);

// ---------- game flow ----------
const g = new Desert5StudGame();
g.unit = 25;
check('deal keeps 2x ante for the raise', g.dealCost === 75 && g.postedCost === 25);
g.bankroll = 60;
check('cannot deal without raise reserve', !g.deal() && g.phase === 'betting');
g.bankroll = 1000;
g.setBonus(true);
check('bonus adds 1 unit to posted cost and deal reserve', g.postedCost === 50 && g.dealCost === 100);
g.rigged = cs('AS JS 8S 5S 2S 3D 7H 9C KD QS');
check('deal posts ante + bonus', g.deal() && g.bankroll === 950 && g.phase === 'decision' && g.ante === 25 && g.bonus === 25);
check('rig order: player 5, dealer 5, dealer up = last', g.player.map((c) => c.rank + c.suit).join(' ') === '14S 11S 8S 5S 2S' && g.dealerUp.rank === 12 && g.dealerUp.suit === 'S');
check('snapshot exposes dealer up card', g.snapshot().dealerUp === 'QS' && g.snapshot().player.length === 5);
check('raise posts 2x ante and settles', g.raiseBet() && g.raise === 50 && g.phase === 'showdown');
// flush beats dealer Q-high? dealer: 3D 7H 9C KD QS = K high, no qualify -> ante 1:1, raise push; saguaro flush 10:1
check('dealer K-Q high does not qualify', g.result.outcome === 'dealer-no-qualify' && g.bankroll === 950 - 50 + 50 + 50 + 275, g.message + ' bank ' + g.bankroll);
check('next hand returns to betting', g.nextHand() && g.phase === 'betting');
g.rigged = cs('AS JS 8S 5S 2S 3D 7H 9C KD QS');
g.deal();
const before = g.bankroll;
check('fold forfeits ante, saguaro still pays flush 10:1', g.fold() && g.folded && g.bankroll === before + 275, g.message);
check('abandon refund only while deciding', g.abandonRefund() === 0);
g.nextHand();
g.deal();
check('abandon refund = ante + bonus mid-hand', g.abandonRefund() === 50);
g.resetRound();
check('reset returns to betting', g.phase === 'betting' && g.player.length === 0);
// raise paytable through the game: player full house vs dealer pair
g.setBonus(false);
g.bankroll = 1000;
g.rigged = cs('7S 7H 7D KC KS 9D 9H 2C 4S 6D');
g.deal();
g.raiseBet();
check('full house beats pair: ante 50 + raise 50*8 = 400 returned', g.result.outcome === 'player-wins' && g.result.raiseOdds === 7 && g.bankroll === 975 - 50 + 50 + 400, g.message + ' bank ' + g.bankroll);

// ---------- strategy coach ----------
const C5 = (p, up) => evaluateDesert5Stud(cs(p), parseCard(up));
let e = C5('8S 8H KD 4C 2S', '3D');
check('pair -> RAISE', e.optimal === 'raise' && /pair or better/i.test(e.reason), e.reason);
e = C5('AS QH JD TC 8S', '5D');
check('A-Q-J-10-8 -> FOLD', e.optimal === 'fold' && /less than A-K high/i.test(e.reason), e.reason);
e = C5('AS KH 8D 5C 2S', '8H');
check("A-K-8-5-2 vs dealer 8 -> RAISE", e.optimal === 'raise' && /matching dealer's 8/.test(e.reason), e.reason);
e = C5('AS KH QD 9C 4S', 'AH');
check('A-K-Q-9-4 vs dealer A -> RAISE', e.optimal === 'raise', e.reason);
e = C5('AS KH JD 9C 4S', 'TH');
check('A-K-J-9-4 vs dealer 10 -> FOLD', e.optimal === 'fold', e.reason);
e = C5('AS KH QD 9C 4S', '7H');
check('A-K-Q-9-4 vs dealer 7 -> RAISE', e.optimal === 'raise' && /below your 9/.test(e.reason), e.reason);
e = C5('AS KH JD 9C 4S', 'AH');
check('A-K-J-9-4 vs dealer A -> RAISE (holds a jack)', e.optimal === 'raise', e.reason);
e = C5('AS KH QD 9C 4S', 'TH');
check('A-K-Q-9-4 vs dealer 10 (10 not below 4th card 9) -> FOLD', e.optimal === 'fold', e.reason);
e = C5('AS KH QD 9C 4S', '9H');
check('A-K-Q-9-4 vs dealer 9 matching -> RAISE', e.optimal === 'raise', e.reason);
e = C5('AS KH 8D 5C 2S', 'KH');
check('A-K-8-5-2 vs dealer K, no Q or J -> FOLD', e.optimal === 'fold', e.reason);
e = C5('9S 8H 7D 6C 5S', '2H');
check('straight -> RAISE', e.optimal === 'raise', e.reason);
e = C5('KS QH 9D 5C 3S', '2H');
check('K-Q high, no ace -> FOLD', e.optimal === 'fold', e.reason);
check('coach reason is one line', !C5('AS KH QD 9C 4S', '7H').reason.includes('\n'));
let maxMs = 0;
for (let i = 0; i < 50; i++) maxMs = Math.max(maxMs, C5('AS KH QD 9C 4S', '7H').ms);
check('coach under 10 ms', maxMs < 10, maxMs.toFixed(3) + ' ms');

console.log('\nDesert 5-Card Stud summary: ' + passed + ' passed, ' + failed + ' failed.');
if (failed) process.exit(1);
