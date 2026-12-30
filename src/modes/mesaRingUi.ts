// Mesa Ring Hold'em controller: wires the engine + bots + 3D view into the app's HUD, 3D buttons, VR panel and gestures.
// Kept out of main.ts; main passes in a small context of shared helpers.
import type * as THREE from 'three';
import { MesaRingGame, type RingPlayerAction } from './mesaRingHoldem';
import { decideBot, BOT_STYLE_INFO, type BotStyle } from './mesaRingBots';
import { MesaRingView } from './mesaRingView';
import { rankShort, type Card } from '../rules';

export type RingPreset = 'min' | 'half' | 'pot' | 'allin';

export interface RingCtx {
  $: (id: string) => HTMLElement;
  scene: THREE.Scene;
  money: (n: number) => string;
  feltY: () => number;
  inVr: () => boolean;
  presenting: () => boolean;
  turbo: () => boolean;
  sfx: { chip: () => void; card: () => void; click: () => void; win: (big: boolean) => void; lose: () => void; flip: () => void };
  save: () => void;
  startBankroll: () => number;
  unit: () => number;
  setBusy: (b: boolean) => void;
  busy: () => boolean;
  refresh: () => void;
  panelOpen: () => boolean;
  panelTab: () => string;
  closePanelIfNotVr: () => void;
  setPanelVisible: (v: boolean) => void;
  drawPanel: () => void;
  renderModePickers: () => void;
  board: { draw: (status: string, detail: string, highlight: string | null, subtitle?: string, rows?: [string, string][] | null) => void };
  coachStripHide: () => void;
  buttons: { action: string; mesh: THREE.Mesh; label: string }[];
  refreshButton: (b: any, label: string, visible: boolean, enabled?: boolean, active?: boolean) => void;
  bjButtonsHide: () => void;
}

const cardTxt = (c: Card) => (c.rank === 14 ? 'A' : c.rank === 13 ? 'K' : c.rank === 12 ? 'Q' : c.rank === 11 ? 'J' : c.rank === 10 ? 'T' : String(c.rank)) + ({ S: '♠', H: '♥', D: '♦', C: '♣' } as Record<string, string>)[c.suit];

export class MesaRingMode {
  game = new MesaRingGame();
  view: MesaRingView;
  preset: RingPreset = 'half';
  active = false;
  private timer: number | null = null;
  private ctx: RingCtx;
  presetButtons: any[] = [];
  savedPos = new Map<string, THREE.Vector3>();

  constructor(ctx: RingCtx) {
    this.ctx = ctx;
    this.view = new MesaRingView(ctx.scene);
  }

  get phase() { return this.game.phase; }

  enter(bankroll: number, unit: number) {
    this.active = true;
    this.game.bankroll = bankroll;
    this.game.setBlindsForUnit(unit);
    if (this.game.phase === 'betting') this.game.abandonRefund();
    this.view.setVisible(true);
  }
  leave(): number {
    this.stopTimer();
    const refund = this.game.abandonRefund();
    this.active = false;
    this.view.setVisible(false);
    return refund;
  }
  private stopTimer() { if (this.timer !== null) { clearTimeout(this.timer); this.timer = null; } }

  setUnit(unit: number) {
    if (this.game.phase === 'betting') return false;
    return this.game.setBlindsForUnit(unit);
  }

  deal() {
    const g = this.game;
    if (this.ctx.busy()) return;
    if (g.phase === 'betting') return;
    if (g.needsRebuy) return;
    g.setBlindsForUnit(this.ctx.unit());
    if (!g.startHand()) { this.ctx.refresh(); return; }
    this.ctx.sfx.card();
    this.ctx.save();
    this.runBots();
  }

  // let the bots act one at a time until it's your turn or the hand ends
  private runBots() {
    const g = this.game;
    this.stopTimer();
    if (g.phase !== 'betting' || g.toAct === 0) {
      this.ctx.setBusy(false);
      this.ctx.refresh();
      return;
    }
    this.ctx.setBusy(true);
    this.ctx.refresh();
    const delay = this.ctx.turbo() ? 220 : 650;
    this.timer = window.setTimeout(() => {
      this.timer = null;
      if (!this.active || g.phase !== 'betting' || g.toAct === 0) { this.runBots(); return; }
      const i = g.toAct;
      const seat = g.seats[i];
      const view = g.botView(i);
      const d = decideBot(view as any, seat.style as BotStyle);
      let ok = g.act(i, d.action, d.to);
      if (!ok) ok = g.act(i, view.legal.check ? 'check' : view.legal.call ? 'call' : 'fold');
      if (d.action === 'fold') this.ctx.sfx.click(); else this.ctx.sfx.chip();
      this.afterStep();
    }, delay);
  }

  private afterStep() {
    const g = this.game;
    this.ctx.save();
    if (g.phase === 'showdown') {
      this.ctx.setBusy(false);
      const net = g.lastHand?.playerNet ?? 0;
      if (net > 0) this.ctx.sfx.win(net >= g.bigBlind * 20); else if (net < 0) this.ctx.sfx.lose();
      this.ctx.refresh();
      return;
    }
    this.runBots();
  }

  playerAct(action: RingPlayerAction, to?: number) {
    const g = this.game;
    if (this.ctx.busy() || !g.playerTurn) return false;
    if (!g.act(0, action, to)) { this.ctx.refresh(); return false; }
    if (action === 'fold') this.ctx.sfx.click(); else this.ctx.sfx.chip();
    this.afterStep();
    return true;
  }

  presetTo(p: RingPreset): number {
    const g = this.game;
    const L = g.legal(0);
    if (p === 'allin') return L.maxTo;
    if (p === 'min') return L.minTo;
    const frac = p === 'half' ? 0.5 : 1;
    const target = g.currentBet + Math.round(frac * (g.pot + L.callAmount));
    return Math.max(L.minTo, Math.min(L.maxTo, target));
  }
  choosePreset(p: RingPreset) {
    this.preset = p;
    this.ctx.sfx.click();
    this.ctx.refresh();
  }
  raisePreset() {
    const L = this.game.legal(0);
    if (!L.raise) return false;
    if (this.preset === 'allin') return this.playerAct('allin');
    return this.playerAct('raise', this.presetTo(this.preset));
  }

  next() {
    if (this.ctx.busy() || this.game.phase !== 'showdown' || this.game.needsRebuy) return;
    this.deal();
  }
  rebuy() {
    this.game.rebuyPlayer(this.ctx.startBankroll());
    this.ctx.save();
    this.ctx.sfx.chip();
    this.ctx.refresh();
  }
  reset() {
    this.stopTimer();
    this.game.resetTable(this.ctx.startBankroll());
    this.ctx.save();
    this.ctx.refresh();
  }

  // raise button label
  raiseLabel(): string {
    const g = this.game;
    const L = g.legal(0);
    const to = this.presetTo(this.preset);
    const verb = L.canBet ? 'bet' : 'raise';
    if (this.preset === 'allin' || to >= L.maxTo) return 'all-in ' + this.ctx.money(L.maxTo);
    return verb + ' ' + this.ctx.money(to);
  }

  syncView() { this.view.sync(this.game, this.ctx.feltY(), this.ctx.money); }

  refresh() {
    const c = this.ctx;
    const g = this.game;
    const $ = c.$;
    const busy = c.busy();
    const idle = g.phase !== 'betting';
    const turn = g.playerTurn && !busy;
    const show = g.phase === 'showdown';
    const rebuyNeeded = g.needsRebuy;
    const vr = c.inVr();
    const L = g.legal(0);
    this.syncView();

    $('bankroll').textContent = c.money(g.player.stack);
    $('stake').textContent = c.money(g.phase === 'betting' ? g.seats[0].committed : 0);
    let status = g.message;
    if (g.phase === 'betting' && !turn) status = busy && g.toAct > 0 ? g.seats[g.toAct].name + ' is thinking…' : status;
    if (turn) {
      status = 'your turn · ' + (L.check ? 'check or bet' : 'call ' + c.money(L.callAmount) + ', raise or fold') + ' · pot ' + c.money(g.pot);
    }
    if (show && g.player.folded && !g.needsRebuy) status = g.message + ' · you folded';
    $('status').textContent = status;

    // chips row = blind level (between hands)
    for (const b of document.querySelectorAll<HTMLButtonElement>('#chips .chip')) {
      const u = Number(b.dataset.unit);
      b.classList.toggle('sel', u * 2 === g.bigBlind || (g.phase === 'betting' && u === c.unit()));
      b.disabled = !idle || busy;
      b.title = 'blinds ' + c.money(u) + ' / ' + c.money(u * 2);
    }
    ($('hands') as HTMLElement).hidden = true;
    ($('sidebets') as HTMLElement).hidden = true;
    const coach = document.getElementById('coach'); if (coach) coach.hidden = true;

    const dealBtn = $('deal') as HTMLButtonElement;
    dealBtn.hidden = !idle || rebuyNeeded || (show && !rebuyNeeded);
    dealBtn.textContent = 'deal';
    dealBtn.disabled = busy;
    const pullBtn = $('pull') as HTMLButtonElement, rideBtn = $('ride') as HTMLButtonElement, bet3Btn = $('bet3') as HTMLButtonElement;
    pullBtn.hidden = !turn; rideBtn.hidden = !turn; bet3Btn.hidden = !turn || !L.raise;
    pullBtn.textContent = 'fold';
    rideBtn.textContent = L.check ? 'check' : 'call ' + c.money(L.callAmount) + (L.callAmount >= g.player.stack ? ' (all-in)' : '');
    bet3Btn.textContent = this.raiseLabel();
    pullBtn.disabled = !turn; rideBtn.disabled = !turn; bet3Btn.disabled = !turn || !L.raise;
    const presets = document.getElementById('ring-presets');
    if (presets) {
      presets.hidden = !turn || !L.raise;
      for (const b of presets.querySelectorAll<HTMLButtonElement>('button')) {
        const p = b.dataset.preset as RingPreset;
        b.classList.toggle('sel', p === this.preset);
        b.textContent = p === 'min' ? (L.canBet ? 'min ' : 'min ') + c.money(L.minTo) : p === 'half' ? '½ pot ' + c.money(this.presetTo('half')) : p === 'pot' ? 'pot ' + c.money(this.presetTo('pot')) : 'all-in ' + c.money(L.maxTo);
      }
    }
    const nextBtn = $('next') as HTMLButtonElement, rebuyBtn = $('rebuy') as HTMLButtonElement;
    nextBtn.hidden = !show || rebuyNeeded || busy;
    nextBtn.textContent = 'next hand';
    rebuyBtn.hidden = !(rebuyNeeded && !busy);
    ($('reset') as HTMLButtonElement).disabled = busy;
    ($('reset-settings') as HTMLButtonElement).disabled = busy;
    const startTxt = c.money(c.startBankroll());
    if (($('reset') as HTMLButtonElement).textContent !== 'reset ' + startTxt) {
      $('reset').textContent = 'reset ' + startTxt;
      $('reset-settings').textContent = 'reset chips (' + startTxt + ')';
      $('rebuy').textContent = 'rebuy ' + startTxt;
    }

    this.layoutButtons(vr && idle && g.history.length > 0);
    for (const b of c.buttons) {
      const a = String(b.action);
      switch (a) {
        case 'unit5': case 'unit25': case 'unit100': {
          const u = Number(a.slice(4));
          c.refreshButton(b, u + '/' + u * 2, idle, idle && !busy, u === g.smallBlind);
          break;
        }
        case 'hands1': case 'hands2': case 'hands3': c.refreshButton(b, b.label, false); break;
        case 'deal': c.refreshButton(b, 'DEAL', idle && !rebuyNeeded && !(show && !rebuyNeeded), !busy); break;
        case 'pull': c.refreshButton(b, 'FOLD', turn, turn); break;
        case 'ride': c.refreshButton(b, L.check ? 'CHECK' : 'CALL ' + c.money(L.callAmount), turn, turn); break;
        case 'bet3': c.refreshButton(b, this.raiseLabel().toUpperCase(), turn && L.raise, turn && L.raise); break;
        case 'split': case 'surrender': c.refreshButton(b, b.label, false); break;
        case 'next': c.refreshButton(b, 'NEXT HAND', show && !rebuyNeeded && !busy); break;
        case 'rebuy': c.refreshButton(b, 'REBUY ' + c.money(c.startBankroll()), rebuyNeeded && !busy); break;
        case 'vrSettings': c.refreshButton(b, 'SETTINGS', vr, true, c.panelOpen() && c.panelTab() === 'settings'); break;
        case 'vrSideBets': case 'vrCoach': case 'vrBjTools': c.refreshButton(b, b.label, false); break;
        case 'ringMin': case 'ringHalf': case 'ringPot': case 'ringAllin': {
          const p = (a === 'ringMin' ? 'min' : a === 'ringHalf' ? 'half' : a === 'ringPot' ? 'pot' : 'allin') as RingPreset;
          const label = p === 'min' ? 'MIN ' + c.money(L.minTo) : p === 'half' ? '½ POT ' + c.money(this.presetTo('half')) : p === 'pot' ? 'POT ' + c.money(this.presetTo('pot')) : 'ALL-IN';
          c.refreshButton(b, label, vr && turn && L.raise, turn && L.raise, this.preset === p);
          break;
        }
        default:
          if (a.startsWith('side:') || a.startsWith('hold')) c.refreshButton(b, b.label, false);
      }
    }
    c.bjButtonsHide();
    c.closePanelIfNotVr();
    c.setPanelVisible(c.panelOpen() && vr);
    c.drawPanel();

    // scoreboard
    let head = "MESA RING HOLD'EM · NO-LIMIT · YOU + 5 COMPUTER PLAYERS";
    let detail = 'blinds ' + c.money(g.smallBlind) + ' / ' + c.money(g.bigBlind) + ' · play chips only · press deal';
    if (g.phase === 'betting') {
      head = g.street.toUpperCase() + ' · POT ' + c.money(g.pot) + (turn ? ' · YOUR TURN' : '');
      const hole = g.player.hole.map(cardTxt).join(' ');
      detail = 'your cards ' + hole + (g.board.length ? ' · board ' + g.board.map(cardTxt).join(' ') : '') + (turn && !L.check ? ' · to call ' + c.money(L.callAmount) : '');
    } else if (show && g.lastHand) {
      head = g.lastHand.summary.toUpperCase();
      const net = g.lastHand.playerNet;
      detail = 'you ' + (net >= 0 ? '+' : '−') + c.money(Math.abs(net)) + ' · your stack ' + c.money(g.player.stack) + (rebuyNeeded ? ' · press rebuy' : ' · next hand');
    }
    if (rebuyNeeded) { head = 'OUT OF CHIPS'; detail = 'press rebuy ' + startTxt + ' (play chips)'; }
    c.board.draw(head, detail, null, "MESA RING HOLD'EM · NO-LIMIT · PLAY CHIPS ONLY", this.boardRows());
    c.coachStripHide();
    const sbsec = document.querySelector<HTMLElement>('#settings .sbsec:not(.gamemode)');
    if (sbsec) sbsec.hidden = true;
    const coachSeg = document.querySelector<HTMLElement>('#settings .seg[aria-label="coach mode"]');
    if (coachSeg?.parentElement) coachSeg.parentElement.hidden = true;
    this.updateTray();
    c.renderModePickers();
  }

  private boardRows(): [string, string][] {
    const g = this.game;
    return g.seats.map((s) => {
      const style = s.isBot ? BOT_STYLE_INFO[s.style as BotStyle]?.label ?? '' : 'you';
      return [s.name + ' (' + style + ')', c0(this.ctx.money(s.stack)) + (s.rebuys ? ' · rebuys ' + s.rebuys : '')];
    });
  }

  private layoutButtons(withReplay: boolean) {
    const c = this.ctx;
    const move = (action: string, x: number, y: number, z: number) => {
      const b = c.buttons.find((q) => q.action === action);
      if (!b) return;
      if (!this.savedPos.has(action)) this.savedPos.set(action, b.mesh.position.clone());
      b.mesh.position.set(x, y, z);
    };
    // Leave the central board clear. Each row sits over the near rail.
    move('pull', -0.069, 0.852, 0.548);
    move('ride', 0.172, 0.852, 0.548);
    move('bet3', 0.379, 0.852, 0.548);
    move('ringMin', -0.095, 0.907, 0.498);
    move('ringHalf', 0.075, 0.907, 0.498);
    move('ringPot', 0.245, 0.907, 0.498);
    move('ringAllin', 0.415, 0.907, 0.498);
    for (const action of ['deal', 'next', 'rebuy']) move(action, withReplay ? 0.208 : 0, 0.87, 0.525);
    // Keep the dealer-side controls outside the scoreboard and nameplates.
    move('vrSettings', -0.399, 1.115, -0.02);
    move('unit5', -0.605, 1.166, -0.02);
    move('unit25', -0.605, 1.084, -0.02);
    move('unit100', -0.605, 1.002, -0.02);
    move('mute', 0.359, 1.115, -0.02);
    move('music', 0.508, 1.115, -0.02);
    move('musicNext', 0.657, 1.115, -0.02);
  }
  restoreButtons() {
    for (const [action, pos] of this.savedPos) {
      const b = this.ctx.buttons.find((q) => q.action === action);
      if (b && action !== 'bet3') b.mesh.position.copy(pos);
    }
    this.savedPos.clear();
    for (const b of this.presetButtons) b.mesh.visible = false;
    const presets = document.getElementById('ring-presets');
    if (presets) presets.hidden = true;
    document.getElementById('tray')?.classList.remove('ringtop');
    const sbsec = document.querySelector<HTMLElement>('#settings .sbsec:not(.gamemode)');
    if (sbsec) sbsec.hidden = false;
    const coachSeg = document.querySelector<HTMLElement>('#settings .seg[aria-label="coach mode"]');
    if (coachSeg?.parentElement) coachSeg.parentElement.hidden = false;
  }

  private updateTray() {
    const g = this.game;
    const tray = document.getElementById('tray');
    if (!tray) return;
    const live = !this.ctx.inVr() && g.phase !== 'idle' && g.player.hole.length === 2;
    tray.hidden = !live;
    if (!live) { tray.innerHTML = ''; tray.classList.remove('ringtop'); return; }
    const pc = (c: Card) => { const k = rankShort(c.rank) + c.suit; const red = c.suit === 'H' || c.suit === 'D'; return '<div class="pc' + (red ? ' red' : '') + '" data-card="' + k + '"><b>' + rankShort(c.rank) + '</b><i>' + ({ S: '♠', H: '♥', D: '♦', C: '♣' } as Record<string, string>)[c.suit] + '</i></div>'; };
    const html = '<div class="traybox dh show ringtray">'
      + '<div class="srow"><span class="sname">YOU</span><div class="grp">' + g.player.hole.map(pc).join('') + '</div><span class="badge">' + c0(this.ctx.money(g.player.stack)) + '</span></div>'
      + '<div class="srow comm"><span class="sname">BOARD</span><div class="grp">' + (g.board.length ? g.board.map(pc).join('') : '<span class="pc back"></span>') + '</div><span class="badge">pot ' + c0(this.ctx.money(g.phase === 'showdown' && g.lastHand ? g.lastHand.pots.reduce((n, p) => n + p.amount, 0) : g.pot)) + '</span></div>'
      + '</div>';
    if (tray.innerHTML !== html) tray.innerHTML = html;
    tray.classList.add('show');
    tray.classList.add('ringtop');
    positionRingTray();
  }
}
function c0(s: string) { return s; }

function positionRingTray() {
  const tray = document.getElementById('tray');
  const vb = document.getElementById('viewbar');
  if (!tray || !vb) return;
  tray.style.top = Math.round(vb.getBoundingClientRect().bottom + 6) + 'px';
}
