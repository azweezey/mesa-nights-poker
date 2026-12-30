import { money, rankShort, type Card } from '../rules';
import type { HandHistory } from './mesaRingHoldem';
import { replaySteps, type ReplayStep } from './mesaRingReplay';

const label = (c: Card) => rankShort(c.rank) + ({ S:'♠', C:'♣', D:'♦', H:'♥' })[c.suit];
const red = (c: Card) => c.suit === 'H' || c.suit === 'D';
type Button = (id: string, x: number, y: number, w: number, h: number, text: string, enabled: boolean, accent?: boolean) => void;
const byId = (id: string) => document.getElementById(id)!;

// Only completed hands are accepted. Playback has no connection to the betting engine.
export class RingReview {
  private history: HandHistory[] = [];
  private index = 0;
  private steps: ReplayStep[] = [];
  private pos = 0;
  private timer?: number;
  private dialog = byId('replay-dialog') as HTMLDialogElement;
  private redraw?: () => void;

  constructor() {
    this.dialog.addEventListener('close', () => this.stop());
    this.dialog.addEventListener('click', e => {
      const command = (e.target as HTMLElement).closest('button')?.dataset.replay;
      if (command) this.command(command);
    });
    this.dialog.addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault();
        this.command(e.key === 'ArrowLeft' ? 'back' : 'step');
      }
    });
  }
  open(history: HandHistory[], vrDraw?: () => void) {
    if (!history.length) return;
    this.stop();
    this.history = history.slice();
    this.redraw = vrDraw;
    this.load(this.history.length - 1);
    if (!vrDraw) {
      this.drawWeb();
      this.dialog.showModal();
    }
  }
  private load(i: number) {
    this.index = i;
    this.steps = replaySteps(this.history[i]);
    this.pos = 0;
  }
  private pause() {
    if (this.timer !== undefined) window.clearInterval(this.timer);
    this.timer = undefined;
  }
  stop() {
    this.pause();
    if (this.dialog.open) this.dialog.close();
    this.redraw = undefined;
    this.steps = [];
    this.history = [];
  }
  private get last() { return this.pos === this.steps.length - 1; }
  private get playback() { return this.timer !== undefined ? 'Pause' : this.last ? 'Restart' : 'Play'; }
  private draw() { if (this.redraw) this.redraw(); else this.drawWeb(); }
  command(id: string) {
    if (!this.steps.length) return;
    const wasPlaying = this.timer !== undefined;
    this.pause();
    switch (id) {
      case 'close': this.stop(); return;
      case 'older': if (this.index > 0) this.load(this.index - 1); break;
      case 'newer': if (this.index + 1 < this.history.length) this.load(this.index + 1); break;
      case 'back': if (this.pos > 0) this.pos--; break;
      case 'step': if (!this.last) this.pos++; break;
      case 'result': this.pos = this.steps.length - 1; break;
      case 'play':
        if (!wasPlaying) {
          if (this.last) this.pos = 0;
          this.timer = window.setInterval(() => {
            if (!this.last) this.pos++;
            if (this.last) this.pause();
            this.draw();
          }, 1800);
        }
    }
    this.draw();
  }

  private drawWeb() {
    const s = this.steps[this.pos];
    const cards = (id: string, hand: Card[], total: number) => {
      const row = byId(id);
      row.replaceChildren();
      if (id === 'replay-hero') row.append('YOU');
      for (let i = 0; i < total; i++) {
        const card = document.createElement('b'), c = hand[i];
        if (c) { card.textContent = label(c); if (red(c)) card.className = 'heart'; }
        row.append(card);
      }
    };
    byId('replay-hand').textContent = 'Hand #' + this.history[this.index].handNo;
    byId('replay-street').textContent = s.title;
    byId('replay-pot').textContent = 'Pot ' + money(s.pot);
    cards('replay-board', s.board, 5);
    cards('replay-hero', s.hero, 2);
    byId('replay-action').textContent = s.action;
    byId('replay-detail').textContent = s.detail;
    const shown = byId('replay-shown');
    shown.replaceChildren();
    for (const p of s.shown) {
      const row = document.createElement('div');
      const hand = document.createElement('strong');
      hand.textContent = p.name + '  ' + p.cards.map(label).join(' ');
      row.append(hand, p.hand);
      shown.append(row);
    }
    byId('replay-step').textContent = (this.pos + 1) + ' / ' + this.steps.length;
    const bar = byId('replay-bar') as HTMLProgressElement;
    bar.max = this.steps.length;
    bar.value = this.pos + 1;
    const button = (id: string) => this.dialog.querySelector<HTMLButtonElement>('[data-replay="' + id + '"]')!;
    button('back').disabled = !this.pos;
    button('step').disabled = button('result').disabled = this.last;
    button('older').disabled = this.index === 0;
    button('newer').disabled = this.index === this.history.length - 1;
    button('play').textContent = this.playback;
  }

  // Reuse the table's floating panel texture and hit regions in VR and MR.
  drawVR(ctx: CanvasRenderingContext2D, button: Button) {
    const s = this.steps[this.pos];
    if (!s) return;
    const text = (str: string, x: number, y: number, size: number, w: number, color = '#f8f5e7') => {
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = color;
      ctx.font = 'bold ' + size + 'px Arial, sans-serif';
      while (ctx.measureText(str).width > w && size > 26) ctx.font = 'bold ' + (--size) + 'px Arial, sans-serif';
      ctx.fillText(str, x, y, w);
    };
    const gold = '#ffda89';
    text('HAND #' + this.history[this.index].handNo, 190, 66, 44, 298, gold);
    button('older', 380, 26, 222, 80, 'OLDER', this.index > 0);
    button('newer', 630, 26, 222, 80, 'NEWER', this.index < this.history.length - 1);
    ctx.fillStyle = '#0b3939';
    ctx.beginPath(); ctx.roundRect(40, 130, 1200, 224, 26); ctx.fill();
    text('YOU', 202, 174, 34, 220, gold);
    text(s.title.toUpperCase(), 640, 174, 36, 460, gold);
    text('POT', 1080, 174, 34, 210, gold);
    text(money(s.pot), 1080, 270, 50, 240);
    const row = (cards: Card[], count: number, x: number) => {
      for (let i = 0; i < count; i++) {
        const c = cards[i];
        ctx.fillStyle = c ? '#fff9ec' : '#205452';
        ctx.beginPath(); ctx.roundRect(x - 49, 207, 98, 124, 13); ctx.fill();
        if (c) text(label(c), x, 269, 50, 92, red(c) ? '#bf2927' : '#101d2e');
        x += 110;
      }
    };
    row(s.hero, 2, 147);
    row(s.board, 5, 420);
    text(s.action, 640, 409, 52, 1150, gold);
    const words = s.detail.split(' ');
    let line = '';
    ctx.font = 'bold 34px Arial, sans-serif';
    while (words.length && ctx.measureText(line + ' ' + words[0]).width < 1130) line += ' ' + words.shift();
    text(line.trim(), 640, 473, 34, 1160);
    if (words.length) text(words.join(' '), 640, 511, 34, 1160);
    s.shown.forEach((p, i) => {
      const x = 334 + (i % 2) * 610, y = 554 + Math.floor(i / 2) * 41;
      text(p.name + '  ' + p.cards.map(label).join(' ') + '  ·  ' + p.hand, x, y, 32, 576, '#abe8d1');
    });
    ctx.fillStyle = '#374354'; ctx.fillRect(50, 685, 980, 12);
    ctx.fillStyle = gold; ctx.fillRect(50, 685, 980 * (this.pos + 1) / this.steps.length, 12);
    text((this.pos + 1) + ' / ' + this.steps.length, 1140, 690, 36, 195);
    button('back', 46, 735, 278, 90, 'BACK', this.pos > 0);
    button('play', 350, 735, 278, 90, this.playback.toUpperCase(), true, true);
    button('step', 654, 735, 278, 90, 'NEXT', !this.last);
    button('result', 958, 735, 278, 90, 'RESULT', !this.last);
  }
}
