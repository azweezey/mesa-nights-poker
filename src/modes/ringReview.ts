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
  private upgrading = false;
  private upgrade = byId('upgrade');
  private upgradeHome = this.upgrade.parentElement!;

  constructor(private readonly isPro: () => boolean, private readonly requestUpgrade: () => void) {
    this.dialog.addEventListener('close', () => { if (!this.dialog.open) this.stop(); });
    this.dialog.addEventListener('cancel', e => {
      if (this.upgrading) {
        e.preventDefault();
        this.closeUpgrade();
      }
    });
    new MutationObserver(() => {
      if (this.upgrading && this.upgrade.hidden && this.dialog.open) this.closeUpgrade();
    }).observe(this.upgrade, { attributes: true, attributeFilter: ['hidden'] });
    this.dialog.addEventListener('click', e => {
      const command = (e.target as HTMLElement).closest('button')?.dataset.replay;
      if (command) this.command(command);
    });
    this.dialog.addEventListener('keydown', e => {
      if (this.upgrading) {
        if (e.key === 'Escape') { e.preventDefault(); this.closeUpgrade(); }
        return;
      }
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
    if (!this.isPro()) i = this.history.length - 1;
    this.index = i;
    this.steps = replaySteps(this.history[i]);
    this.pos = 0;
  }
  private pause() {
    if (this.timer !== undefined) window.clearInterval(this.timer);
    this.timer = undefined;
  }
  private releaseUpgrade() {
    this.upgrading = false;
    this.upgrade.hidden = true;
    if (this.upgrade.parentElement !== this.upgradeHome) {
      this.upgradeHome.insertBefore(this.upgrade, byId('terms'));
    }
    for (const child of Array.from(this.dialog.children)) (child as HTMLElement).inert = false;
  }
  private closeUpgrade() {
    if (!this.upgrading) return;
    const web = this.dialog.open;
    this.releaseUpgrade();
    if (this.steps.length) this.draw();
    if (web) this.dialog.querySelector<HTMLButtonElement>('.history-nav [data-replay="older"]')?.focus({ preventScroll: true });
  }
  private enforceAccess() {
    if (!this.history.length || !this.steps.length) return;
    if (!this.isPro() && this.index !== this.history.length - 1) {
      this.pause();
      this.load(this.history.length - 1);
    }
    if (this.isPro() && this.upgrading) {
      const web = this.dialog.open;
      this.releaseUpgrade();
      if (web) this.dialog.querySelector<HTMLButtonElement>('.history-nav [data-replay="older"]')?.focus({ preventScroll: true });
    }
  }
  sync() {
    if (!this.dialog.open && !this.redraw) return;
    if (!this.steps.length) return;
    this.draw();
  }
  stop() {
    this.pause();
    if (this.upgrading) this.releaseUpgrade();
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
    this.enforceAccess();
    if (this.upgrading) {
      if (id === 'upgrade-close') this.closeUpgrade();
      else if (id === 'upgrade-unlock') {
        byId('preview-pro').click();
        this.enforceAccess();
        this.draw();
      } else if (id === 'close') this.stop();
      return;
    }
    const wasPlaying = this.timer !== undefined;
    this.pause();
    switch (id) {
      case 'close': this.stop(); return;
      case 'older':
      case 'newer':
        if (!this.isPro()) {
          this.upgrading = true;
          if (!this.redraw) {
            // The replay is a modal dialog; put the existing upgrade card inside its top layer.
            for (const child of Array.from(this.dialog.children)) (child as HTMLElement).inert = true;
            this.dialog.append(this.upgrade);
          }
          this.requestUpgrade();
          if (!this.redraw) byId('upgrade-close').focus({ preventScroll: true });
        } else if (id === 'older') {
          if (this.index > 0) this.load(this.index - 1);
        } else if (this.index + 1 < this.history.length) this.load(this.index + 1);
        break;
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
    this.enforceAccess();
    const s = this.steps[this.pos];
    const pro = this.isPro();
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
    const older = this.dialog.querySelector<HTMLButtonElement>('.history-nav [data-replay="older"]')!;
    older.disabled = pro && this.index === 0;
    older.textContent = pro ? 'Older' : 'Older · Pro';
    older.classList.toggle('replay-locked', !pro);
    if (pro) older.removeAttribute('aria-label');
    else older.setAttribute('aria-label', 'Older hands locked. Pro feature. Open upgrade options.');
    byId('replay-pro-note').hidden = pro;
    button('newer').disabled = this.index === this.history.length - 1;
    button('play').textContent = this.playback;
  }

  // Reuse the table's floating panel texture and hit regions in VR and MR.
  drawVR(ctx: CanvasRenderingContext2D, button: Button) {
    this.enforceAccess();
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
    if (this.upgrading) {
      const content = (id: string) => (byId(id).textContent ?? '').trim();
      text(content('upgrade-title'), 520, 66, 52, 940, gold);
      text('Older hands are Pro. Replaying your last hand is always free.', 640, 160, 38, 1160);
      const features = Array.from(this.upgrade.querySelectorAll('.prolist li b'));
      features.forEach((f, i) => text(f.textContent ?? '', i % 2 === 0 ? 345 : 935, 245 + Math.floor(i / 2) * 55, 36, 550, '#abe8d1'));
      text(content('upgrade-price'), 640, 455, 38, 1160, gold);
      text((this.upgrade.querySelector('.freebadge')?.textContent ?? '').trim(), 640, 520, 36, 1160);
      const unlock = byId('preview-pro') as HTMLButtonElement;
      const note = unlock.nextElementSibling?.textContent?.trim() ?? '';
      text(note, 640, 620, 34, 1160);
      button('upgrade-close', 46, 735, 580, 90, 'BACK TO REPLAY', true);
      button('upgrade-unlock', 654, 735, 582, 90, content('preview-pro').toUpperCase(), !unlock.disabled, true);
      return;
    }
    text('HAND #' + this.history[this.index].handNo, 190, 66, 44, 298, gold);
    if (this.isPro()) {
      button('older', 380, 26, 222, 80, 'OLDER', this.index > 0);
      button('newer', 630, 26, 222, 80, 'NEWER', this.index < this.history.length - 1);
    } else {
      button('older', 380, 26, 642, 80, 'OLDER HANDS  ·  PRO', true);
    }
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
