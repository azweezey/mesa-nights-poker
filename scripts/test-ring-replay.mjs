// Run from the project root with node scripts/test-ring-replay.mjs.
import assert from 'node:assert/strict';
import { build } from 'esbuild';

const built = await build({
  stdin: {
    contents: `export { MesaRingGame } from './src/modes/mesaRingHoldem';
               export { replaySteps } from './src/modes/mesaRingReplay';
               export { parseCard } from './src/rules';`,
    resolveDir: process.cwd(),
  },
  bundle: true, write: false, format: 'esm',
});
const { MesaRingGame, replaySteps, parseCard } = await import('data:text/javascript;base64,' +
  Buffer.from(built.outputFiles[0].contents).toString('base64'));

function hand({ stacks = {}, board = '2s 7h 9h Jc 3s' } = {}) {
  const game = new MesaRingGame();
  for (const [s, n] of Object.entries(stacks)) game.seats[s].stack = n;
  // First button at seat 0, then deal from seat 1. You hold AA, Marisol holds KK.
  const [a,b,c,d,e] = board.split(' ');
  game.rigged = `Qc 8c Kh 9c Tc Ah 4d 6d Kd 4c 5d Ad 2c ${a} ${b} ${c} 2d ${d} 2h ${e}`.split(' ').map(parseCard);
  assert.ok(game.startHand());
  return game;
}
function play(game, ...actions) {
  for (const action of actions) {
    const args = typeof action === 'number' ? ['raise', action] : [action];
    assert.ok(game.act(game.toAct, ...args), String(action));
  }
}
function replay(game) {
  assert.equal(game.phase, 'showdown');
  const history = structuredClone(game.lastHand);
  const steps = replaySteps(game.lastHand);
  assert.deepEqual(game.lastHand, history);
  assert.ok(steps.slice(0, -1).every(s => s.shown.length === 0));
  assert.deepEqual(steps.at(-1).shown, history.shown.map(({ name, cards, hand }) => ({ name, cards, hand })));
  assert.equal(steps.at(-1).pot, history.pots.reduce((sum, p) => sum + p.amount, 0));
  for (const step of steps) {
    assert.deepEqual(step.hero, game.player.hole);
    assert.deepEqual(step.board, history.board.slice(0, { Preflop: 0, Flop: 3, Turn: 4, River: 5, Result: 5 }[step.title]));
  }
  return steps;
}

// Price faced after posting the small blind. Unmatched raise comes back to Marisol.
{
  const g = hand();
  play(g, 200, 'fold', 'fold', 'fold', 'fold', 'fold');
  const steps = replay(g);
  assert.deepEqual(steps.map(s => s.pot), [5, 15, 215, 215, 215, 215, 215, 215, 25, 25]);
  assert.match(steps[2].action, /raised to \$200/);
  assert.match(steps[6].detail, /\$195 to call/);
  assert.match(steps.at(-2).action, /\$190 back/);
  assert.match(steps.at(-1).detail, /Everyone else folded/);
  assert.ok(steps.every(s => s.shown.length === 0));
}

// Postflop check, bet, raise and call. The hero loses this hand at the river.
{
  const g = hand({ board: 'Ks 7h 9h Jc 3s' });
  play(g, 'call', 'fold', 'fold', 'call', 'fold', 'fold', 'check', 20, 50, 'call', 'check', 'check', 'check', 'check');
  const steps = replay(g);
  assert.equal(steps.find(s => s.action === 'You called $30').pot, 135);
  assert.ok(steps.some(s => s.action === 'Marisol raised to $50'));
  assert.match(steps.at(-1).detail, /−\$60.*Three of a Kind/);
  assert.deepEqual(steps.at(-1).shown.map(s => s.name), ['You', 'Marisol']);
  steps.at(-1).shown[0].cards.length = 0;
  assert.equal(g.lastHand.shown[0].cards.length, 2);
}

// Unequal all-ins run the board without betting. The two winners are different.
{
  const g = hand({ stacks: { 0: 100, 1: 300, 3: 300 } });
  play(g, 'allin', 'fold', 'fold', 'allin', 'call', 'fold');
  const steps = replay(g);
  assert.equal(steps[5].action, 'You called $100 all-in');
  assert.equal(steps[6].action, 'Sage called $295 all-in');
  assert.deepEqual(steps.slice(8, 11).map(s => s.title), ['Flop', 'Turn', 'River']);
  assert.match(steps.at(-3).action, /You won the main pot · \$310/);
  assert.match(steps.at(-2).action, /Marisol won the side pot 1 · \$400/);
  assert.match(steps.at(-1).action, /\+\$210/);
}

// Split a 25 chip pot. First winner left of the button receives the odd chip.
{
  const g = hand({ board: 'As Ks Qs Js Ts' });
  play(g, 'fold', 'fold', 'fold', 'call', 'fold', 'check', ...Array(6).fill('check'));
  const result = replay(g).at(-1);
  assert.match(result.action, /Split pot · \$25/);
  assert.match(result.detail, /\+\$2.*Dusty \$13.*You \$12/);
}
console.log('PASS  Mesa Ring replays · folds and returns, raises and calls, all-ins and side pots, split pots, information visibility');
