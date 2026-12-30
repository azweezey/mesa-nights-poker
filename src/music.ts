// Mesa Nights background music: plays Josh's own Mesa Nights tracks with a plain HTMLAudioElement.
// Starts only from a user gesture (Settings / Music Player / 3D MUSIC button), never autoplays, never throws.
export interface Track { title: string; file: string; genre: string; album: string }
export const TRACKS: Track[] = [
  { title: 'Show Me on the Floor', file: 'audio/show-me-on-the-floor.mp3', genre: 'Late-Night R&B', album: '2AM On Main Street' },
  { title: 'Barbie Is a Bitch', file: 'audio/barbie-is-a-bitch.mp3', genre: 'Dance / Club', album: 'Mesa Nights Singles' },
  { title: "Choosin' Arizona", file: 'audio/choosin-arizona.mp3', genre: 'Late-Night R&B', album: '2AM On Main Street' },
  { title: 'Monsoon Heat', file: 'audio/monsoon-heat.mp3', genre: 'Late-Night R&B', album: '2AM On Main Street' },
  { title: 'Desert Heat', file: 'audio/desert-heat.mp3', genre: 'Conscious Hip-Hop', album: "The People's Receipt" },
  { title: 'Say It Anyway', file: 'audio/say-it-anyway.mp3', genre: 'Political Hip-Hop', album: 'Say It Anyway' },
  { title: 'No Snow in Phoenix', file: 'audio/no-snow-in-phoenix.mp3', genre: 'Holiday', album: 'Mesa Nights Holiday Album' },
];
export const GENRES: string[] = [...new Set(TRACKS.map((t) => t.genre))];
export const MUSIC_VOLUME = 0.28;

export class Music {
  el: HTMLAudioElement;
  index = 0;
  enabled = false; // user wants music on
  onChange: () => void = () => {};
  private loaded = -1;
  private attempt = 0;
  failed = false;
  constructor(private base: string) {
    this.el = new Audio();
    this.el.preload = 'none';
    this.el.volume = MUSIC_VOLUME;
    this.el.addEventListener('ended', () => { this.index = (this.index + 1) % TRACKS.length; this.start(); });
    this.el.addEventListener('play', () => this.onChange());
    this.el.addEventListener('pause', () => this.onChange());
    this.el.addEventListener('error', () => {
      if (this.el.error && this.enabled) this.fail(this.attempt);
    });
    this.el.addEventListener('volumechange', () => this.onChange());
  }
  get track() { return TRACKS[this.index]; }
  get playing() { return this.enabled && !this.el.paused; }
  private load() {
    if (this.loaded === this.index) return;
    this.loaded = this.index;
    this.el.src = this.base + this.track.file;
  }
  private fail(attempt: number) {
    // A late failure from a skipped track must not stop the next one.
    if (attempt !== this.attempt || !this.enabled) return;
    this.failed = true;
    this.enabled = false;
    this.loaded = -1;
    this.onChange();
  }
  private start() {
    const attempt = ++this.attempt;
    this.failed = false;
    this.enabled = true;
    try {
      this.load();
      this.el.play()?.catch(() => this.fail(attempt));
    } catch { this.fail(attempt); }
    this.onChange();
  }
  play() { this.start(); }
  pause() { ++this.attempt; this.enabled = false; this.el.pause(); this.onChange(); }
  toggle() { if (this.enabled) this.pause(); else this.play(); }
  // jump to a track and play it right away
  playIndex(i: number) {
    if (i < 0 || i >= TRACKS.length) return;
    this.index = i;
    this.start();
  }
  next() {
    this.index = (this.index + 1) % TRACKS.length;
    if (this.enabled) this.start();
    else { this.load(); this.onChange(); }
  }
  prev() {
    // restart the current song if we're more than 3 s in, otherwise go to the previous track
    if (this.el.currentTime <= 3) this.index = (this.index - 1 + TRACKS.length) % TRACKS.length;
    if (this.enabled) this.start();
    else { this.load(); this.onChange(); }
  }
  setVolume(v: number) {
    this.el.volume = Math.min(1, Math.max(0, v));
    this.onChange();
  }
  state() {
    return { enabled: this.enabled, failed: this.failed, playing: this.playing, paused: this.el.paused, index: this.index, title: this.track.title,
      genre: this.track.genre, file: this.track.file, volume: this.el.volume, currentTime: this.el.currentTime,
      tracks: TRACKS.map((t) => t.title), catalog: TRACKS.map((t) => ({ title: t.title, genre: t.genre, album: t.album, file: t.file })) };
  }
}
