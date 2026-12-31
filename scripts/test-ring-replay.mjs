// Run from the project root with node scripts/test-ring-replay.mjs.
import assert from 'node:assert/strict';
import { build } from 'esbuild';

const built = await build({
  stdin: {
    contents: `export { MesaRingGame } from './src/modes/mesaRingHoldem';
               export { replaySteps } from './src/modes/mesaRingReplay';
               export { RingReview } from './src/modes/ringReview';
               export { parseCard } from './src/rules';`,
    resolveDir: process.cwd(),
  },
  bundle: true, write: false, format: 'esm',
});
const { MesaRingGame, replaySteps, parseCard, RingReview } = await import('data:text/javascript;base64,' +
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

// ---------- Free and Pro access to hand history ----------
{
  const elements = new Map();
  class El {
    constructor(id = '') {
      this.id = id; this.children = []; this.parentElement = null; this.hidden = false;
      this.open = false; this.inert = false; this.disabled = false; this.dataset = {};
      this.listeners = {}; this.textContent = ''; this.attrs = {};
      this.classList = { toggle() {} };
    }
    append(...cs) {
      for (const c of cs) {
        if (typeof c !== 'object') continue;
        if (c.parentElement) c.parentElement.children = c.parentElement.children.filter(x => x !== c);
        this.children.push(c); c.parentElement = this;
      }
    }
    replaceChildren() { this.children = []; }
    insertBefore(c, ref) {
      if (c.parentElement) c.parentElement.children = c.parentElement.children.filter(x => x !== c);
      this.children.splice(this.children.indexOf(ref), 0, c); c.parentElement = this;
    }
    addEventListener(type, fn) { (this.listeners[type] ??= []).push(fn); }
    showModal() { this.open = true; }
    close() { this.open = false; }
    focus() {}
    click() { this.onclick?.(); }
    setAttribute(k, v) { this.attrs[k] = v; }
    removeAttribute(k) { delete this.attrs[k]; }
    all() { return this.children.flatMap(c => [c, ...c.all()]); }
    querySelector(sel) {
      const m = sel.match(/data-replay="([^"]+)"/);
      if (sel === '.freebadge') return null;
      assert.ok(m, sel);
      return this.all().find(c => c.dataset.replay === m[1]) ?? null;
    }
    querySelectorAll() { return []; }
  }
  const body = new El('body');
  const el = id => {
    if (!elements.has(id)) { const e = new El(id); elements.set(id, e); body.append(e); }
    return elements.get(id);
  };
  const dialog = el('replay-dialog');
  const nav = new El(); nav.className = 'history-nav';
  const originalQuery = dialog.querySelector.bind(dialog);
  dialog.querySelector = sel => {
    if (sel.startsWith('.history-nav ')) return nav.querySelector(sel.slice(13));
    return originalQuery(sel);
  };
  dialog.append(nav);
  for (const id of ['older', 'newer']) {
    const b = new El(); b.dataset.replay = id;
    b.textContent = id === 'older' ? 'Older' : 'Newer'; nav.append(b);
  }
  const note = el('replay-pro-note'); dialog.append(note);
  const noteButton = new El(); noteButton.dataset.replay = 'older'; note.append(noteButton);
  for (const id of ['back', 'play', 'step', 'result']) {
    const b = new El(); b.dataset.replay = id; dialog.append(b);
  }
  body.append(el('upgrade'), el('terms'));
  el('upgrade').hidden = true;

  const saved = { document: globalThis.document, window: globalThis.window, MutationObserver: globalThis.MutationObserver };
  globalThis.document = { getElementById: el, createElement: () => new El() };
  globalThis.window = { setInterval, clearInterval };
  globalThis.MutationObserver = class { observe() {} };


  try {
    const g = hand();
    play(g, 200, 'fold', 'fold', 'fold', 'fold', 'fold');
    const history = [1, 2, 3].map(n => ({ ...structuredClone(g.lastHand), handNo: n }));
    const snapshot = structuredClone(history);
    let pro = false, upgrades = 0;
    const review = new RingReview(() => pro, () => { upgrades++; el('upgrade').hidden = false; });
    const older = nav.children[0];
    const currentWeb = () => el('replay-hand').textContent;
    const texts = [];
    const ctx = new Proxy({
      measureText: s => ({ width: String(s).length * 12 }),
      fillText: s => texts.push(String(s)),
    }, { get: (o, k) => k in o ? o[k] : () => {}, set: (o, k, v) => { o[k] = v; return true; } });
    let vrButtons = {};
    const vrDraw = () => {
      vrButtons = {}; texts.length = 0;
      review.drawVR(ctx, (id, x, y, w, h, text, enabled) => {
        vrButtons[id] = { text, enabled, x, y, w, h };
      });
    };
    el('preview-pro').onclick = () => { pro = true; el('upgrade').hidden = true; review.sync(); };

    for (const vr of [false, true]) {
      pro = false;
      review.open(history, vr ? vrDraw : undefined);
      const current = () => vr ? 'Hand #' + history[review.index].handNo : currentWeb();
      assert.equal(current(), 'Hand #3', 'free replay opens the latest hand');
      if (vr) {
          vrDraw();
        assert.equal(vrButtons.older.enabled, true);
        assert.match(vrButtons.older.text, /PRO/);
        assert.equal(vrButtons.newer, undefined);
      } else {
        assert.equal(older.disabled, false);
        assert.match(older.textContent, /Pro/);
        assert.equal(note.hidden, false);
      }
      review.command('step');
      review.command('result');
      review.command('back');
      assert.equal(current(), 'Hand #3', 'free player can step through the latest hand');

      const before = upgrades;
      review.command('older');
      assert.equal(upgrades, before + 1);
      assert.equal(el('upgrade').hidden, false);
      assert.equal(review.index, 2);
      if (vr) {
        assert.ok(vrButtons['upgrade-close']);
        assert.ok(vrButtons['upgrade-unlock']);
      } else assert.equal(el('upgrade').parentElement, dialog);
      review.command('older');
      assert.equal(review.index, 2);
      review.command('upgrade-close');
      assert.equal(el('upgrade').hidden, true);
      assert.equal(el('upgrade').parentElement, body);
      assert.equal(current(), 'Hand #3');

      review.command('newer');
      assert.equal(upgrades, before + 2);
      assert.equal(review.index, 2);
      review.command('upgrade-close');

      review.command('older');
      review.command('upgrade-unlock');
      assert.equal(pro, true);
      assert.equal(el('upgrade').hidden, true);
      assert.equal(current(), 'Hand #3');

      review.command('older'); assert.equal(current(), 'Hand #2');
      review.command('older'); assert.equal(current(), 'Hand #1');
      review.command('older'); assert.equal(current(), 'Hand #1');
      review.command('newer'); assert.equal(current(), 'Hand #2');
      review.command('newer'); assert.equal(current(), 'Hand #3');
      review.command('newer'); assert.equal(current(), 'Hand #3');
      if (vr) {
        assert.equal(vrButtons.older.text, 'OLDER');
        assert.equal(vrButtons.newer.text, 'NEWER');
      } else {
        assert.equal(older.textContent, 'Older');
        assert.equal(note.hidden, true);
      }
      review.command('older');
      pro = false;
      review.sync();
      assert.equal(current(), 'Hand #3', 'switching to free returns to the latest hand');
      review.command('older');
      review.stop();
      assert.equal(el('upgrade').hidden, true, 'closing replay also closes its upgrade card');

      review.open(history, vr ? vrDraw : undefined);
      assert.equal(current(), 'Hand #3');
      review.stop();
    }
    assert.deepEqual(history, snapshot, 'free and Pro replays preserve recorded history');

    // A free player with only one completed hand still sees the locked history control.
    pro = false;
    review.open([history[0]]);
    assert.equal(older.disabled, false);
    assert.equal(note.hidden, false);
    review.stop();
    console.log('PASS  Mesa Ring replay access · free last hand only, Pro full history, web and VR');
  } finally {
    Object.assign(globalThis, saved);
  }
}
