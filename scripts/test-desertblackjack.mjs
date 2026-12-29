// Desert Blackjack unit tests: node scripts/test-desertblackjack.mjs
import { build } from 'esbuild';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'mnp-bj-'));
async function bundle(entry, name) {
  const out = path.join(tmp, name);
  await build({ entryPoints: [path.join(root, entry)], bundle: true, format: 'esm', outfile: out, logLevel: 'error' });
  return import(pathToFileURL(out).href);
}
const B = await bundle('src/modes/desertBlackjack.ts', 'bj.mjs');
const C = await bundle('src/modes/desertBlackjackCoach.ts', 'coach.mjs');
const M = await bundle('src/modes/gameModes.ts', 'modes.mjs');
const R = await import(pathToFileURL(path.join(root, 'src/rules.ts')).href);
fs.rmSync(tmp, { recursive: true, force: true });

const { scoreHand, sunburstPairs, DesertBlackjackGame, newShoe, SHOE_SIZE, hiLoValue, suggestedSpreadUnits, estimateBankrollGuide, DEFAULT_BJ_RULES, BJ_EDUCATION_LABEL, BJ_EDUCATIONAL_NOTE, BJ_RULE_EXPLANATIONS, BJ_BANKROLL_NOTE } = B;
const { evaluateDesertBlackjack, INSURANCE_REASON, gradeCountQuiz, ILLUSTRIOUS_18, FAB_4, bjChoiceLabel } = C;
const { parseGameMode, readyModes, GAME_MODES } = M;
const { parseCard } = R;

let passed = 0, failed = 0;
const check = (name, ok, detail = '') => { console.log((ok ? 'PASS' : 'FAIL') + '  ' + name + (detail ? '  (' + detail + ')' : '')); ok ? passed++ : failed++; };
const cs = (s) => s.split(' ').map(parseCard);
const near = (a, b) => Math.abs(a - b) < 1e-9;

// game modes
check('desert-blackjack is a ready game mode', readyModes().some((m) => m.id === 'desert-blackjack' && m.name === 'Desert Blackjack'));
check('parseGameMode accepts desert-blackjack', parseGameMode('desert-blackjack') === 'desert-blackjack');
check('all 7 modes ready', GAME_MODES.length === 7 && readyModes().length === 7, readyModes().map((m) => m.id).join(','));

// shoe
const shoe = newShoe();
check('6-deck shoe has 312 cards', SHOE_SIZE === 312 && shoe.length === 312);
check('shoe has 6 of each card', shoe.filter((c) => c.rank === 14 && c.suit === 'S').length === 6);

// scoring
let s = scoreHand(cs('AS 6H'));
check('A+6 = soft 17', s.bestTotal === 17 && s.isSoft && !s.isBlackjack);
s = scoreHand(cs('AS 6H TD'));
check('A+6+10 = hard 17', s.bestTotal === 17 && !s.isSoft);
s = scoreHand(cs('AS AH 9D'));
check('A+A+9 = 21 soft', s.bestTotal === 21 && s.isSoft && !s.isBlackjack);
s = scoreHand(cs('AS AH AD AC'));
check('four aces = 14', s.bestTotal === 14 && s.isSoft);
s = scoreHand(cs('AS KH'));
check('A+K = natural blackjack', s.bestTotal === 21 && s.isBlackjack);
s = scoreHand(cs('7S 7H 7D'));
check('7+7+7 = 21 but not blackjack (3 cards)', s.bestTotal === 21 && !s.isBlackjack);
s = scoreHand(cs('KS QH 5D'));
check('K+Q+5 = bust 25', s.bestTotal === 25 && s.isBust);
s = scoreHand(cs('KS AH'));
check('K+A = blackjack', s.isBlackjack);
s = scoreHand(cs('9S AH AD'));
check('9+A+A = soft 21', s.bestTotal === 21 && s.isSoft);

// sunburst pairs
check('suited pair 25:1', sunburstPairs(cs('8S 8S')).odds === 25);
check('same-color pair 12:1', sunburstPairs(cs('8S 8C')).odds === 12 && sunburstPairs(cs('KH KD')).odds === 12);
check('mixed-color pair 6:1', sunburstPairs(cs('8S 8H')).odds === 6 && sunburstPairs(cs('QC KD')).kind === null);
check('non-pair pays 0', sunburstPairs(cs('8S 9S')).odds === 0 && sunburstPairs(cs('KS QH')).odds === 0);

// helper: rig order [p1, dealer up, p2, dealer hole, next draws...]
function game(rig, opts = {}) {
  const g = new DesertBlackjackGame();
  g.unit = 25;
  if (opts.pairs) g.pairsOn = true;
  g.rigged = cs(rig);
  return g;
}

// naturals
let g = game('AS 9H KH 7D');
g.deal();
check('player natural blackjack pays 3:2 immediately', g.phase === 'showdown' && g.hands[0].outcome === 'blackjack' && near(g.bankroll, 1000 - 25 + 62.5), g.bankroll + ' ' + g.message);
g = game('AS KD KH AC');
g.deal();
check('player blackjack vs dealer blackjack = push', g.phase === 'showdown' && g.hands[0].outcome === 'push' && g.bankroll === 1000, g.bankroll + ' ' + g.message);
g = game('TS KD 9D AC');
g.deal();
check('dealer 10-up blackjack ends the hand, player loses', g.phase === 'showdown' && g.hands[0].outcome === 'lose' && g.bankroll === 975, g.bankroll + ' ' + g.message);

// insurance
g = game('TS AH 9D KC');
g.deal();
check('dealer ace up offers insurance', g.phase === 'insurance', g.phase);
check('taking insurance costs half the main bet', g.insurance(true) && g.insuranceBet === 12.5);
check('dealer blackjack: insurance pays 2:1, main bet loses', g.phase === 'showdown' && g.hands[0].outcome === 'lose' && near(g.bankroll, 1000 - 25 - 12.5 + 37.5), g.bankroll + ' ' + g.message);
g = game('TS AH 9D 8C 5S');
g.deal();
g.insurance(true);
check('dealer no blackjack: insurance loses, play continues', g.phase === 'player' && near(g.bankroll, 1000 - 25 - 12.5), g.phase + ' ' + g.bankroll);
g.stand();
check('after declined-blackjack insurance loss, hand settles normally (19 vs dealer 19 push)', g.phase === 'showdown' && g.hands[0].outcome === 'push' && near(g.bankroll, 1000 - 12.5), g.bankroll + ' ' + g.message);
g = game('AS AH KH 9C');
g.deal();
g.insurance(false);
check('player blackjack after insurance offer pays 3:2', g.phase === 'showdown' && g.hands[0].outcome === 'blackjack' && near(g.bankroll, 1037.5), g.bankroll + ' ' + g.message);
g = game('AS AH KH KC');
g.deal();
g.insurance(true);
check('both blackjack with insurance: push + insurance 2:1', g.phase === 'showdown' && g.hands[0].outcome === 'push' && near(g.bankroll, 1025), g.bankroll + ' ' + g.message);

// hit / stand
g = game('TS 9H 6D 7C 5S 8H');
g.deal();
check('deal: player turn, dealer hole hidden', g.phase === 'player' && !g.dealerRevealed && g.dealerShownTotal() === '9', g.phase);
g.hit();
check('hit draws one card (16 -> 21) and auto-stands', g.hands[0].cards.length === 3 && g.phase === 'showdown', g.phase + ' ' + g.hands[0].cards.length);
g = game('TS 9H 6D 7C 9S');
g.deal();
g.hit();
check('hit to 25 busts and loses without dealer draw', g.phase === 'showdown' && g.hands[0].outcome === 'bust' && g.dealer.length === 2 && g.bankroll === 975, g.message);
g = game('TS 6H TD TC 2S');
g.deal();
g.stand();
check('stand: dealer 16 hits to 18, player 20 wins 1:1', g.dealer.length === 3 && g.hands[0].outcome === 'win' && g.bankroll === 1025, g.message + ' ' + g.bankroll);
g = game('TS TH 8D 8C');
g.deal();
g.stand();
check('equal totals push', g.hands[0].outcome === 'push' && g.bankroll === 1000, g.message);

// dealer S17
g = game('TS AH 9D 6C');
g.deal();
g.insurance(false);
g.stand();
check('dealer stands on soft 17 (A+6)', g.dealer.length === 2 && scoreHand(g.dealer).bestTotal === 17 && g.hands[0].outcome === 'win', g.dealer.length + ' ' + g.message);
g = game('TS 9H 9D 7C 2S');
g.deal();
g.stand();
check('dealer hits 16', g.dealer.length === 3 && scoreHand(g.dealer).bestTotal === 18, g.dealer.length + ' ' + g.message);
g = game('TS KH 9D 7C 3S');
g.deal();
g.stand();
check('dealer stands on hard 17', g.dealer.length === 2, String(g.dealer.length));

// double
g = game('6S 5H 5D 9C TS 8D');
g.deal();
check('double allowed on 2 cards', g.canDouble);
g.double();
check('double: bet doubled, exactly 1 card, auto-stand, dealer plays', g.hands[0].doubled && g.hands[0].bet === 50 && g.hands[0].cards.length === 3 && g.phase === 'showdown', g.message);
check('double win pays 1:1 on doubled bet (21 vs 19? dealer 5+9+8=22 bust -> win)', g.hands[0].outcome === 'win' && g.bankroll === 1050, g.bankroll + ' ' + g.message);
g = game('6S 5H 5D 9C TS');
g.deal();
g.hit();
check('double not allowed after a hit', !g.canDouble);

// split
g = game('8S 6H 8D TC 3S 2H TS');
g.deal();
check('8,8 can split', g.canSplit);
g.split();
check('split makes 2 hands, each with a new card', g.hands.length === 2 && g.hands[0].cards.length === 2 && g.hands[1].cards.length === 2 && g.bankroll === 950, g.hands.length + ' ' + g.bankroll);
check('split hands are independent: hand 1 = 8+3, hand 2 = 8+2', scoreHand(g.hands[0].cards).bestTotal === 11 && scoreHand(g.hands[1].cards).bestTotal === 10);
check('cannot split again (max 2 hands)', !g.canSplit);
check('double after split allowed (DAS)', g.canDouble);
g.stand();
check('after standing hand 1, hand 2 is active', g.phase === 'player' && g.active === 1, g.phase + ' ' + g.active);
g.stand();
check('both split hands settle separately', g.phase === 'showdown' && g.result.hands.length === 2, g.message);

g = game('KS 6H QD TC 5S 9H');
g.deal();
check('K,Q (equal point value) can split', g.canSplit);

g = game('AS 6H AH TC 9S KS 5D');
g.deal();
check('A,A can split', g.canSplit);
g.split();
check('split aces get 1 card each and auto-stand -> dealer turn', g.phase === 'showdown' && g.hands.every((h) => h.cards.length === 2 && h.splitAce), g.phase + ' ' + g.message);
check('split ace + 9 = 20 beats dealer? dealer 6+10+5 = 21, lose', g.hands[0].outcome === 'lose', g.message);
g = game('AS 6H AH TC KS QS 5D');
g.deal(); g.split();
check('21 on a split hand pays 1:1, not 3:2', g.hands[0].outcome !== 'blackjack' && g.hands.every((h) => h.returned === 0 || h.returned === h.bet * 2 || h.returned === h.bet), JSON.stringify(g.result.hands.map((h) => [h.outcome, h.returned])));

g = game('8S 6H 9D TC');
g.deal();
check('8,9 cannot split', !g.canSplit);

// sunburst pairs through the game
g = game('8S 6H 8S TC 5D', { pairs: true });
g.deal();
check('sunburst suited pair pays 25:1 on the deal', g.pairsResult.odds === 25 && g.bankroll === 1000 - 50 + 650, g.bankroll + ' ' + g.message);
g = game('8S 6H 8C TC', { pairs: true });
g.deal();
check('sunburst same-color pair pays 12:1', g.pairsResult.odds === 12 && g.bankroll === 1000 - 50 + 325, String(g.bankroll));
g = game('8S 6H 8H TC', { pairs: true });
g.deal();
check('sunburst mixed-color pair pays 6:1', g.pairsResult.odds === 6 && g.bankroll === 1000 - 50 + 175, String(g.bankroll));
g = game('8S 6H 9H TC', { pairs: true });
g.deal();
check('sunburst non-pair loses', g.pairsResult.odds === 0 && g.bankroll === 950, String(g.bankroll));

// reshuffle
g = new DesertBlackjackGame();
g.dealt = g.shoe.length - 51;
g.deal();
check('shoe reshuffles when fewer than 52 cards remain', g.shuffles === 2 && g.remaining >= 312 - 4 - 10, g.shuffles + ' ' + g.remaining);

// abandon refund
g = game('TS 9H 6D 7C');
g.deal();
check('abandon refund returns the main bet mid-hand', g.abandonRefund() === 25);

// coach
const ev = (p, up, o = {}) => evaluateDesertBlackjack({ cards: cs(p), dealerUp: parseCard(up), canDouble: o.canDouble ?? true, canSplit: o.canSplit ?? false, insurance: o.insurance });
check('insurance: always no insurance', ev('TS 9H', 'AH', { insurance: true }).optimal === 'no-insurance' && ev('TS 9H', 'AH', { insurance: true }).reason === INSURANCE_REASON);
const pair = (p, up, want) => check('pair ' + p + ' vs ' + up + ' -> ' + want, ev(p, up, { canSplit: true }).optimal === want, ev(p, up, { canSplit: true }).optimal);
pair('AS AH', 'AS', 'split'); pair('8S 8H', 'TS', 'split');
pair('TS KH', '6S', 'stand'); pair('5S 5H', '6S', 'double');
pair('9S 9H', '6S', 'split'); pair('9S 9H', '7S', 'stand'); pair('9S 9H', '8S', 'split'); pair('9S 9H', '9S', 'split'); pair('9S 9H', 'AS', 'stand');
pair('7S 7H', '7S', 'split'); pair('7S 7H', '8S', 'hit');
pair('6S 6H', '6S', 'split'); pair('6S 6H', '7S', 'hit');
pair('4S 4H', '5S', 'split'); pair('4S 4H', '4S', 'hit');
pair('3S 3H', '7S', 'split'); pair('3S 3H', '8S', 'hit');
pair('2S 2H', '7S', 'split'); pair('2S 2H', '8S', 'hit');
check('pair when split not legal falls back to total (8,8 = hard 16 vs 10 -> hit)', ev('8S 8H', 'TS').optimal === 'hit');

const soft = (p, up, want, o) => check('soft ' + p + ' vs ' + up + ' -> ' + want, ev(p, up, o).optimal === want, ev(p, up, o).optimal);
soft('AS 9H', '6S', 'stand'); soft('AS 8H', '6S', 'stand'); soft('AS 8H', '9S', 'stand');
soft('AS 7H', '3S', 'double'); soft('AS 7H', '6S', 'double'); soft('AS 7H', '2S', 'stand'); soft('AS 7H', '7S', 'stand'); soft('AS 7H', '8S', 'stand'); soft('AS 7H', '9S', 'hit'); soft('AS 7H', 'TS', 'hit'); soft('AS 7H', 'AS', 'hit');
soft('AS 6H', '3S', 'double'); soft('AS 6H', '2S', 'hit'); soft('AS 6H', '7S', 'hit');
soft('AS 5H', '4S', 'double'); soft('AS 5H', '3S', 'hit');
soft('AS 4H', '6S', 'double'); soft('AS 4H', '7S', 'hit');
soft('AS 3H', '5S', 'double'); soft('AS 3H', '4S', 'hit');
soft('AS 2H', '6S', 'double'); soft('AS 2H', '7S', 'hit');
soft('AS 4H 3C', '5S', 'stand', { canDouble: false }); // soft 18: double -> stand
soft('AS 2H 3C', '5S', 'hit', { canDouble: false }); // soft 16: double -> hit
soft('AS 7H 2C', '5S', 'stand', { canDouble: false });

const hard = (p, up, want, o) => check('hard ' + p + ' vs ' + up + ' -> ' + want, ev(p, up, o).optimal === want, ev(p, up, o).optimal);
hard('TS 7H', 'AS', 'stand'); hard('KS QH', '6S', 'stand');
hard('TS 6H', '6S', 'stand'); hard('TS 6H', '7S', 'hit'); hard('TS 3H', '2S', 'stand'); hard('9S 4H', 'AS', 'hit');
hard('TS 2H', '4S', 'stand'); hard('TS 2H', '3S', 'hit'); hard('TS 2H', '7S', 'hit');
hard('6S 5H', 'TS', 'double'); hard('6S 5H', 'AS', 'hit');
hard('6S 4H', '9S', 'double'); hard('6S 4H', 'TS', 'hit');
hard('5S 4H', '3S', 'double'); hard('5S 4H', '2S', 'hit'); hard('5S 4H', '7S', 'hit');
hard('5S 3H', '6S', 'hit');
hard('6S 3H 2C', '5S', 'hit', { canDouble: false }); // hard 11: double -> hit
hard('6S 4H 2C', '4S', 'stand', { canDouble: false }); // hard 12 vs 4 stands anyway
const t0 = performance.now();
for (let i = 0; i < 1000; i++) ev('AS 7H', '5S');
check('coach is instant (<1 ms per lookup)', (performance.now() - t0) / 1000 < 1, ((performance.now() - t0) / 1000).toFixed(4) + ' ms');


// ---------- 1. Hi-Lo card counting ----------
for (const r of ['2S', '3H', '4D', '5C', '6S']) check('Hi-Lo ' + r + ' = +1', hiLoValue(parseCard(r)) === 1);
for (const r of ['7S', '8H', '9D']) check('Hi-Lo ' + r + ' = 0', hiLoValue(parseCard(r)) === 0);
for (const r of ['TS', 'JH', 'QD', 'KC', 'AS']) check('Hi-Lo ' + r + ' = -1', hiLoValue(parseCard(r)) === -1);

// Seen cards only: dealer hole card is NOT counted until revealed
g = game('2S 3H 4D KC 5S'); // p1=2(+1), d1=3(+1), p2=4(+1), d2=K(-1 hidden), hit=5(+1)
g.deal();
check('deal counts only the 3 seen cards (not face-down hole card)', g.runningCount === 3 && g.seenCards === 3 && !g.dealerRevealed, 'rc=' + g.runningCount + ' seen=' + g.seenCards);
g.hit(); // draws 5(+1) -> total 11, still player turn
check('hit card is counted immediately', g.runningCount === 4 && g.seenCards === 4, 'rc=' + g.runningCount);
g.stand(); // reveals hole K(-1), dealer 3+K=13 draws from shoe
check('dealer hole card counted once revealed', g.dealerRevealed && g.seenCards >= 5, 'seen=' + g.seenCards);

// Reshuffle resets running count and seen cards
g.reshuffle();
check('reshuffle resets running count and seen cards to 0', g.runningCount === 0 && g.seenCards === 0 && g.decksRemaining === 6 && g.trueCount === 0);

// Decks remaining rounded to nearest half-deck, min 0.5
g = new DesertBlackjackGame();
g.seenCards = 156; // 156 unseen = 3.0 decks
g.runningCount = 9;
check('true count = RC / decks remaining (9 / 3.0 = +3.0)', g.decksRemaining === 3 && near(g.trueCount, 3), g.decksRemaining + ' ' + g.trueCount);
g.seenCards = 182; // 130 unseen = 2.5 decks
g.runningCount = 5;
check('decks remaining estimates to half-deck (2.5) and TC = +2.0', g.decksRemaining === 2.5 && near(g.trueCount, 2), g.decksRemaining + ' ' + g.trueCount);
g.seenCards = 300; // very few cards left -> min 0.5 decks
check('decks remaining floors at 0.5 decks', g.decksRemaining === 0.5);

// Bet spread suggestion & placeable spread bets
check('spread 1u at TC <= +1', suggestedSpreadUnits(-2) === 1 && suggestedSpreadUnits(0) === 1 && suggestedSpreadUnits(1) === 1);
check('spread 2u at TC +2', suggestedSpreadUnits(2) === 2 && suggestedSpreadUnits(2.9) === 2);
check('spread 4u at TC +3', suggestedSpreadUnits(3) === 4);
check('spread 6u at TC +4', suggestedSpreadUnits(4) === 6);
check('spread 8u at TC >= +5', suggestedSpreadUnits(5) === 8 && suggestedSpreadUnits(8) === 8);

g = game('TS 6H 9D 9C TS'); // player 19 vs dealer 15+10=25 bust
g.setUnit(5);
check('spread bet units 1..8 placeable with $5 chip', g.setBetUnits(6) && g.mainBet === 30 && g.dealCost === 30);
g.deal();
check('spread bet cannot be changed mid-hand', !g.setBetUnits(1) && g.bet === 30);
g.stand();
check('spread bet win settles at full mainBet ($30 -> +$30)', g.bankroll === 1030, String(g.bankroll));

// Illustrious 18 deviations
check('ILLUSTRIOUS_18 has 18 plays', ILLUSTRIOUS_18.length === 18);
const evC = (p, up, tc, o = {}) => evaluateDesertBlackjack({
  cards: cs(p), dealerUp: parseCard(up),
  canDouble: o.canDouble ?? true, canSplit: o.canSplit ?? false, canSurrender: o.canSurrender ?? false,
  insurance: o.insurance ?? false, rules: o.rules, counting: true, trueCount: tc,
});
check('I18 #1: Insurance at TC +3 -> take insurance', evC('TS 9H', 'AS', 3, { insurance: true }).optimal === 'insurance' && evC('TS 9H', 'AS', 3, { insurance: true }).deviation === true);
check('I18 #1: Insurance at TC +2 -> no insurance', evC('TS 9H', 'AS', 2, { insurance: true }).optimal === 'no-insurance');
check('I18 #2: 16 vs 10 at TC 0 -> stand', evC('TS 6H', 'TS', 0).optimal === 'stand' && evC('TS 6H', 'TS', 0).deviation === true);
check('I18 #2: 16 vs 10 at TC -1 -> hit', evC('TS 6H', 'TS', -1).optimal === 'hit');
check('I18 #3: 15 vs 10 at TC +4 -> stand', evC('TS 5H', 'TS', 4).optimal === 'stand');
check('I18 #3: 15 vs 10 at TC +3 -> hit', evC('TS 5H', 'TS', 3).optimal === 'hit');
check('I18 #4: 10,10 vs 5 at TC +5 -> split', evC('TS KH', '5S', 5, { canSplit: true }).optimal === 'split');
check('I18 #4: 10,10 vs 5 at TC +4 -> stand', evC('TS KH', '5S', 4, { canSplit: true }).optimal === 'stand');
check('I18 #5: 10,10 vs 6 at TC +4 -> split', evC('TS KH', '6S', 4, { canSplit: true }).optimal === 'split');
check('I18 #6: 10 vs 10 at TC +4 -> double', evC('6S 4H', 'TS', 4).optimal === 'double');
check('I18 #6: 10 vs 10 at TC +4 without canDouble -> hit', evC('6S 4H', 'TS', 4, { canDouble: false }).optimal === 'hit');
check('I18 #7: 12 vs 3 at TC +2 -> stand', evC('TS 2H', '3S', 2).optimal === 'stand');
check('I18 #8: 12 vs 2 at TC +3 -> stand', evC('TS 2H', '2S', 3).optimal === 'stand');
check('I18 #9: 11 vs A (S17) at TC +1 -> double', evC('6S 5H', 'AS', 1).optimal === 'double');
check('I18 #10: 9 vs 2 at TC +1 -> double', evC('5S 4H', '2S', 1).optimal === 'double');
check('I18 #11: 10 vs A (S17) at TC +4 -> double', evC('6S 4H', 'AS', 4).optimal === 'double');
check('I18 #12: 9 vs 7 at TC +3 -> double', evC('5S 4H', '7S', 3).optimal === 'double');
check('I18 #13: 16 vs 9 at TC +5 -> stand', evC('TS 6H', '9S', 5).optimal === 'stand');
check('I18 #14: 13 vs 2 at TC -2 -> hit (negative deviation)', evC('TS 3H', '2S', -2).optimal === 'hit' && evC('TS 3H', '2S', -2).deviation === true);
check('I18 #15: 12 vs 4 at TC -1 -> hit (negative deviation)', evC('TS 2H', '4S', -1).optimal === 'hit');
check('I18 #16: 12 vs 5 at TC -3 -> hit (negative deviation)', evC('TS 2H', '5S', -3).optimal === 'hit');
check('I18 #17: 12 vs 6 at TC -2 -> hit (negative deviation)', evC('TS 2H', '6S', -2).optimal === 'hit');
check('I18 #18: 13 vs 3 at TC -3 -> hit (negative deviation)', evC('TS 3H', '3S', -3).optimal === 'hit');

// Count quiz grading
check('count quiz: exact RC and TC within 1 passes', gradeCountQuiz(4, 1, 4, 1.5).ok === true);
check('count quiz: wrong RC fails', gradeCountQuiz(3, 1.5, 4, 1.5).ok === false && !gradeCountQuiz(3, 1.5, 4, 1.5).rcExact);
check('count quiz: TC off by >1 fails', gradeCountQuiz(4, 3, 4, 1.5).ok === false && !gradeCountQuiz(4, 3, 4, 1.5).tcClose);

// ---------- 2. Late surrender ----------
g = game('TS 9H 6D 7C');
check('late surrender off by default', g.rules.lateSurrender === false);
g.deal();
check('canSurrender false when rule is off', !g.canSurrender && !g.surrender());

g = game('TS 9H 6D KC'); // player 16 vs dealer 9 (hole K = -1)
g.setRules({ lateSurrender: true });
g.deal();
check('canSurrender true on initial 2-card hand when rule is on', g.canSurrender);
check('surrender forfeits half the bet and reveals dealer hole card', g.surrender() && g.phase === 'showdown' && g.dealerRevealed && g.hands[0].outcome === 'surrender' && near(g.bankroll, 987.5), String(g.bankroll));
check('dealer hole card counted after surrender', g.seenCards === 4 && g.runningCount === -1, 'seen=' + g.seenCards + ' rc=' + g.runningCount);

// Surrender NOT allowed after hit or split
g = game('5S 9H 6D 7C 2S');
g.setRules({ lateSurrender: true });
g.deal();
g.hit();
check('canSurrender false after a hit', !g.canSurrender);

g = game('8S 9H 8D 7C 3S 4H');
g.setRules({ lateSurrender: true });
g.deal();
g.split();
check('canSurrender false after a split', !g.canSurrender);

// Surrender NOT allowed when dealer has blackjack (checked before player turn)
g = game('TS TH 6D AS');
g.setRules({ lateSurrender: true });
g.deal();
check('dealer blackjack ends hand before surrender is offered', g.phase === 'showdown' && !g.canSurrender && g.bankroll === 975);

// Late surrender basic strategy & Fab 4
const surS17 = { lateSurrender: true, hitSoft17: false };
const surH17 = { lateSurrender: true, hitSoft17: true };
check('S17 basic surrender: 16 vs 10 -> surrender', evaluateDesertBlackjack({ cards: cs('TS 6H'), dealerUp: parseCard('TS'), canDouble: true, canSplit: false, canSurrender: true, rules: surS17 }).optimal === 'surrender');
check('S17 basic surrender: 15 vs 10 -> surrender', evaluateDesertBlackjack({ cards: cs('TS 5H'), dealerUp: parseCard('TS'), canDouble: true, canSplit: false, canSurrender: true, rules: surS17 }).optimal === 'surrender');
check('S17 basic: 8,8 vs A splits (does not surrender)', evaluateDesertBlackjack({ cards: cs('8S 8H'), dealerUp: parseCard('AS'), canDouble: true, canSplit: true, canSurrender: true, rules: surS17 }).optimal === 'split');
check('H17 basic surrender: 17 vs A -> surrender', evaluateDesertBlackjack({ cards: cs('TS 7H'), dealerUp: parseCard('AS'), canDouble: true, canSplit: false, canSurrender: true, rules: surH17 }).optimal === 'surrender');
check('H17 basic surrender: 15 vs A -> surrender', evaluateDesertBlackjack({ cards: cs('TS 5H'), dealerUp: parseCard('AS'), canDouble: true, canSplit: false, canSurrender: true, rules: surH17 }).optimal === 'surrender');
check('H17 basic surrender: 8,8 vs A -> surrender', evaluateDesertBlackjack({ cards: cs('8S 8H'), dealerUp: parseCard('AS'), canDouble: true, canSplit: true, canSurrender: true, rules: surH17 }).optimal === 'surrender');

check('FAB_4 has 4 plays', FAB_4.length === 4);
check('Fab 4: 14 vs 10 at TC +3 -> surrender', evC('TS 4H', 'TS', 3, { canSurrender: true, rules: surS17 }).optimal === 'surrender');
check('Fab 4: 14 vs 10 at TC +2 -> hit', evC('TS 4H', 'TS', 2, { canSurrender: true, rules: surS17 }).optimal === 'hit');
check('Fab 4: 15 vs 9 at TC +2 -> surrender', evC('TS 5H', '9S', 2, { canSurrender: true, rules: surS17 }).optimal === 'surrender');
check('Fab 4: 15 vs 10 at TC -1 -> hit (negative Fab 4 deviation)', evC('TS 5H', 'TS', -1, { canSurrender: true, rules: surS17 }).optimal === 'hit' && evC('TS 5H', 'TS', -1, { canSurrender: true, rules: surS17 }).deviation === true);
check('Fab 4: 15 vs A (S17) at TC +1 -> surrender', evC('TS 5H', 'AS', 1, { canSurrender: true, rules: surS17 }).optimal === 'surrender');
check('bjChoiceLabel covers surrender', bjChoiceLabel('surrender') === 'SURRENDER');

// ---------- 3. Rules picker (H17 & 6:5) ----------
g = game('TS AS 9H 6D 2C'); // player 19, dealer A+6 (soft 17) + draws 2 -> 19 push under H17
g.setRules({ hitSoft17: true });
g.deal();
g.insurance(false);
check('rules cannot be changed mid-hand', !g.setRules({ hitSoft17: false }));
g.stand();
check('H17: dealer hits soft 17 (A+6+2 = 19 push)', g.dealer.length === 3 && g.result.dealerTotal === 19 && g.hands[0].outcome === 'push', g.message);

g = game('AS 6H KD TC'); // natural blackjack under 6:5
g.setRules({ blackjackPayout: '6:5' });
g.deal();
check('6:5 payout: $25 natural pays $30 profit (returned $55, bankroll $1030)', g.hands[0].outcome === 'blackjack' && near(g.hands[0].returned, 55) && near(g.bankroll, 1030), g.bankroll + ' ' + g.message);

// H17 vs S17 basic strategy differences
check('H17 basic: hard 11 vs A -> double', evaluateDesertBlackjack({ cards: cs('6S 5H'), dealerUp: parseCard('AS'), canDouble: true, canSplit: false, rules: { hitSoft17: true } }).optimal === 'double');
check('H17 basic: soft 18 vs 2 -> double', evaluateDesertBlackjack({ cards: cs('AS 7H'), dealerUp: parseCard('2S'), canDouble: true, canSplit: false, rules: { hitSoft17: true } }).optimal === 'double');
check('H17 basic: soft 19 vs 6 -> double', evaluateDesertBlackjack({ cards: cs('AS 8H'), dealerUp: parseCard('6S'), canDouble: true, canSplit: false, rules: { hitSoft17: true } }).optimal === 'double');
check('H17 basic: soft 19 vs 6 without canDouble -> stand', evaluateDesertBlackjack({ cards: cs('AS 8H'), dealerUp: parseCard('6S'), canDouble: false, canSplit: false, rules: { hitSoft17: true } }).optimal === 'stand');

// ---------- 4. Bankroll variance guide ----------
const bg1 = estimateBankrollGuide(1000);
check('bankroll guide $1,000 -> $5 unit (1/200), $40 max spread', bg1.recommendedUnit === 5 && bg1.playableChip === 5 && bg1.maxSpreadBet === 40 && !bg1.underfundedForMinChip);
const bg5 = estimateBankrollGuide(5000);
check('bankroll guide $5,000 -> $25 unit (1/200), $200 max spread', bg5.recommendedUnit === 25 && bg5.playableChip === 25 && bg5.maxSpreadBet === 200);
const bgLow = estimateBankrollGuide(400);
check('bankroll guide $400 flags underfunded for $5 chip', bgLow.recommendedUnit === 2 && bgLow.underfundedForMinChip === true);

// ---------- 5. Educational tone & trademark safety ----------
const allCopy = [BJ_EDUCATION_LABEL, BJ_EDUCATIONAL_NOTE, BJ_BANKROLL_NOTE, ...Object.values(BJ_RULE_EXPLANATIONS)].join(' ');
check('copy includes education-only label', /for education only/i.test(BJ_EDUCATION_LABEL) && /for education only/i.test(BJ_EDUCATIONAL_NOTE) && /for education only/i.test(BJ_BANKROLL_NOTE));
check('copy covers both player and casino/house perspective', /house edge/i.test(allCopy) && /casino/i.test(allCopy) && /continuous shuffler/i.test(allCopy) && /device/i.test(allCopy));
const bannedTone = ['beat the casino', 'outsmart', 'exploit', 'camouflage', 'avoid detection', 'hide your play', 'hide play', 'shuffle track', 'hole-card', 'hole carding', 'team play', 'wonging', 'back-count'];
check('copy contains zero exploitative/banned phrases', bannedTone.every((w) => !allCopy.toLowerCase().includes(w)), allCopy.slice(0, 120));
const bannedMarks = ['let it ride', 'red rock stud', 'pair plus', '3 card bonus', '6 card bonus', 'fortune bonus', 'envy bonus', 'aces up', 'three card poker', 'caribbean stud', 'ultimate texas hold', '21+3', 'perfect pairs', 'buster blackjack'];
const bjFileText = fs.readFileSync(path.join(root, 'src/modes/desertBlackjack.ts'), 'utf8') + fs.readFileSync(path.join(root, 'src/modes/desertBlackjackCoach.ts'), 'utf8');
check('blackjack modules contain zero banned trademarks', bannedMarks.every((m) => !bjFileText.toLowerCase().includes(m)));

console.log('\nDesert Blackjack unit summary: ' + passed + ' passed, ' + failed + ' failed.');
if (failed) process.exit(1);
