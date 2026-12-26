// Mesa Nights background music: plays Josh's own Mesa Nights tracks with a plain HTMLAudioElement.
// Starts only from a user gesture (the music pill / 3D MUSIC button), never autoplays, never throws.
export interface Track { title: string; file: string }
export const TRACKS: Track[] = [
  { title: 'Show Me on the Floor', file: 'audio/show-me-on-the-floor.mp3' },
  { title: 'Barbie Is a Bitch', file: 'audio/barbie-is-a-bitch.mp3' },
  { title: "Choosin' Arizona", file: 'audio/choosin-arizona.mp3' },
];
export const MUSIC_VOLUME = 0.28;

export class Music {
  el: HTMLAudioElement;
  index = 0;
  enabled = false; // user wants music on
  onChange: () => void = () => {};
  private loaded = -1;
  constructor(private base: string) {
    this.el = new Audio();
    this.el.preload = 'none';
    this.el.volume = MUSIC_VOLUME;
    this.el.addEventListener('ended', () => { this.index = (this.index + 1) % TRACKS.length; this.start(); });
    this.el.addEventListener('play', () => this.onChange());
    this.el.addEventListener('pause', () => this.onChange());
    this.el.addEventListener('error', () => this.onChange());
  }
  get track() { return TRACKS[this.index]; }
  get playing() { return this.enabled && !this.el.paused; }
  private load() {
    if (this.loaded === this.index) return;
    this.loaded = this.index;
    this.el.src = this.base + this.track.file;
  }
  private start() {
    this.load();
    this.enabled = true;
    try {
      const p = this.el.play();
      if (p && typeof p.catch === 'function') p.catch(() => { this.onChange(); });
    } catch { /* ignore */ }
    this.onChange();
  }
  play() { this.start(); }
  pause() { this.enabled = false; this.el.pause(); this.onChange(); }
  toggle() { if (this.enabled) this.pause(); else this.play(); }
  next() {
    this.index = (this.index + 1) % TRACKS.length;
    if (this.enabled) this.start();
    else { this.load(); this.onChange(); }
  }
  state() {
    return { enabled: this.enabled, playing: this.playing, paused: this.el.paused, index: this.index, title: this.track.title,
      file: this.track.file, volume: this.el.volume, currentTime: this.el.currentTime, tracks: TRACKS.map((t) => t.title) };
  }
}
