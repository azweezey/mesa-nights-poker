// Synthesized sound effects (no audio files): card flick, chip clink, win chime.
export class Sfx {
  ctx: AudioContext | null = null;
  muted = false;
  constructor() {
    try { this.muted = localStorage.getItem('lir-muted') === '1'; } catch { /* ignore */ }
  }
  unlock() {
    if (!this.ctx) {
      try { this.ctx = new AudioContext(); } catch { return; }
    }
    if (this.ctx.state === 'suspended') void this.ctx.resume();
  }
  toggle(): boolean {
    this.muted = !this.muted;
    try { localStorage.setItem('lir-muted', this.muted ? '1' : '0'); } catch { /* ignore */ }
    return this.muted;
  }
  private noise(dur: number, freq: number, gain: number, delay = 0) {
    const ctx = this.ctx; if (!ctx || this.muted) return;
    const n = Math.floor(ctx.sampleRate * dur);
    const buf = ctx.createBuffer(1, n, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n);
    const src = ctx.createBufferSource(); src.buffer = buf;
    const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = freq; bp.Q.value = 0.9;
    const g = ctx.createGain(); g.gain.value = gain;
    src.connect(bp).connect(g).connect(ctx.destination);
    src.start(ctx.currentTime + delay);
  }
  private tone(freq: number, dur: number, gain: number, delay = 0, type: OscillatorType = 'sine') {
    const ctx = this.ctx; if (!ctx || this.muted) return;
    const o = ctx.createOscillator(); o.type = type; o.frequency.value = freq;
    const g = ctx.createGain();
    const t = ctx.currentTime + delay;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(ctx.destination);
    o.start(t); o.stop(t + dur + 0.02);
  }
  card() { this.noise(0.09, 2600, 0.35); }
  flip() { this.noise(0.06, 3800, 0.3); }
  chip() { this.tone(3200, 0.08, 0.12, 0, 'triangle'); this.tone(4700, 0.06, 0.08, 0.015, 'sine'); this.noise(0.04, 5200, 0.12); }
  click() { this.tone(900, 0.05, 0.08, 0, 'square'); }
  win(big = false) {
    const notes = big ? [523, 659, 784, 1047, 1319] : [659, 784, 988];
    notes.forEach((f, i) => this.tone(f, 0.45, 0.12, i * 0.09));
  }
  lose() { this.tone(220, 0.25, 0.08, 0, 'sine'); this.tone(175, 0.35, 0.07, 0.12, 'sine'); }
  pull() { this.chip(); }
}
