// Procedural crisp canvas textures: playing cards (atlas), card back, felt markings, boards, buttons.
import * as THREE from 'three';
import { SUITS, rankShort, type Card, type Suit } from './rules';

function canvas(w: number, h: number) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return { c, ctx: c.getContext('2d')! };
}
function tex(c: HTMLCanvasElement, srgb = true): THREE.CanvasTexture {
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

export const SUIT_COLOR: Record<Suit, string> = { S: '#111318', C: '#111318', H: '#c8102e', D: '#c8102e' };

// draw a suit pip centered at (x, y), size s
export function pip(ctx: CanvasRenderingContext2D, suit: Suit, x: number, y: number, s: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = SUIT_COLOR[suit];
  ctx.beginPath();
  if (suit === 'D') {
    ctx.moveTo(0, -s * 0.55); ctx.lineTo(s * 0.42, 0); ctx.lineTo(0, s * 0.55); ctx.lineTo(-s * 0.42, 0); ctx.closePath();
  } else if (suit === 'H') {
    ctx.moveTo(0, s * 0.5);
    ctx.bezierCurveTo(-s * 0.62, s * 0.05, -s * 0.5, -s * 0.5, 0, -s * 0.18);
    ctx.bezierCurveTo(s * 0.5, -s * 0.5, s * 0.62, s * 0.05, 0, s * 0.5);
  } else if (suit === 'S') {
    ctx.moveTo(0, -s * 0.52);
    ctx.bezierCurveTo(s * 0.62, s * 0.0, s * 0.5, s * 0.42, 0, s * 0.16);
    ctx.bezierCurveTo(-s * 0.5, s * 0.42, -s * 0.62, s * 0.0, 0, -s * 0.52);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-s * 0.2, s * 0.52); ctx.quadraticCurveTo(0, s * 0.3, 0, s * 0.05);
    ctx.quadraticCurveTo(0, s * 0.3, s * 0.2, s * 0.52); ctx.closePath();
  } else {
    const r = s * 0.2;
    ctx.arc(0, -s * 0.26, r, 0, Math.PI * 2);
    ctx.moveTo(-s * 0.24 + r, s * 0.08); ctx.arc(-s * 0.24, s * 0.08, r, 0, Math.PI * 2);
    ctx.moveTo(s * 0.24 + r, s * 0.08); ctx.arc(s * 0.24, s * 0.08, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-s * 0.16, s * 0.52); ctx.quadraticCurveTo(0, s * 0.3, 0, s * 0.02);
    ctx.quadraticCurveTo(0, s * 0.3, s * 0.16, s * 0.52); ctx.closePath();
  }
  ctx.fill();
  ctx.restore();
}

const CW = 256, CH = 360;
// pip layouts in card-local fractions (x 0..1, y 0..1); negative = upside-down pip
function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}

function drawFace(ctx: CanvasRenderingContext2D, rank: number, suit: Suit) {
  // Casino jumbo-index face: crisp white, bold dark border, huge corner rank + suit, giant center rank over a big suit.
  ctx.fillStyle = '#ffffff';
  roundRect(ctx, 3, 3, CW - 6, CH - 6, 18); ctx.fill();
  ctx.lineWidth = 7; ctx.strokeStyle = '#14161b';
  roundRect(ctx, 4, 4, CW - 8, CH - 8, 18); ctx.stroke();
  const label = rankShort(rank);
  const col = SUIT_COLOR[suit];
  const corner = (flip: boolean) => {
    ctx.save();
    if (flip) { ctx.translate(CW, CH); ctx.rotate(Math.PI); }
    ctx.fillStyle = col;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = '900 ' + (label === '10' ? 92 : 112) + 'px Arial, Helvetica, sans-serif';
    ctx.fillText(label, label === '10' ? 58 : 52, 66);
    pip(ctx, suit, label === '10' ? 58 : 52, 150, 62);
    ctx.restore();
  };
  corner(false); corner(true);
  // giant center: big rank in the upper middle, big suit below it
  ctx.fillStyle = col;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = '900 ' + (label === '10' ? 118 : 140) + 'px Arial, Helvetica, sans-serif';
  ctx.lineWidth = 3; ctx.strokeStyle = col;
  ctx.fillText(label, CW / 2, CH / 2 - 52);
  pip(ctx, suit, CW / 2, CH / 2 + 72, 118);
}

export interface CardAtlas { texture: THREE.CanvasTexture; uv(card: Card): [number, number] }
// 13 columns (ranks 2..A) x 4 rows (suits)
export function cardAtlas(): CardAtlas {
  const { c, ctx } = canvas(CW * 13, CH * 4);
  SUITS.forEach((suit, row) => {
    for (let i = 0; i < 13; i++) {
      ctx.save();
      ctx.translate(i * CW, row * CH);
      drawFace(ctx, i + 2, suit);
      ctx.restore();
    }
  });
  const texture = tex(c);
  texture.generateMipmaps = true;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  return { texture, uv: (card) => [(card.rank - 2) / 13, (3 - SUITS.indexOf(card.suit)) / 4] };
}

// optional branded card back (https image drawn inside the white border of the shared back texture)
let cardBackBrand: CanvasImageSource | null = null;
const cardBackCanvases = new WeakMap<THREE.Texture, HTMLCanvasElement>();
function paintCardBackBrand(c: HTMLCanvasElement) {
  if (!cardBackBrand) return;
  const ctx = c.getContext('2d')!;
  ctx.save();
  roundRect(ctx, 14, 14, CW - 28, CH - 28, 12); ctx.clip();
  ctx.drawImage(cardBackBrand, 14, 14, CW - 28, CH - 28);
  ctx.restore();
}
export function applyCardBackBrand(t: THREE.CanvasTexture, img: CanvasImageSource | null) {
  cardBackBrand = img;
  const c = cardBackCanvases.get(t);
  if (!c || !img) return;
  paintCardBackBrand(c);
  t.needsUpdate = true;
}

export function cardBackTexture(): THREE.CanvasTexture {
  // Arizona sunset back: terracotta field, deep turquoise diamond lattice, brushed-gold Sonoran sun + diamond motif.
  const { c, ctx } = canvas(CW, CH);
  ctx.fillStyle = '#fbf6ec';
  roundRect(ctx, 3, 3, CW - 6, CH - 6, 18); ctx.fill();
  ctx.lineWidth = 4; ctx.strokeStyle = '#2a1a12';
  roundRect(ctx, 3, 3, CW - 6, CH - 6, 18); ctx.stroke();
  const g = ctx.createLinearGradient(0, 16, 0, CH - 16);
  g.addColorStop(0, '#c9603a'); g.addColorStop(0.55, '#b24e30'); g.addColorStop(1, '#8e3a26');
  roundRect(ctx, 14, 14, CW - 28, CH - 28, 12); ctx.fillStyle = g; ctx.fill();
  ctx.save();
  roundRect(ctx, 14, 14, CW - 28, CH - 28, 12); ctx.clip();
  // turquoise diamond lattice
  ctx.strokeStyle = 'rgba(15, 89, 89, 0.85)'; ctx.lineWidth = 5;
  const step = 36;
  for (let i = -CH; i < CW + CH; i += step) {
    ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i + CH, CH); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(i, CH); ctx.lineTo(i + CH, 0); ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(240, 200, 120, 0.35)'; ctx.lineWidth = 1.5;
  for (let i = -CH + step / 2; i < CW + CH; i += step) {
    ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i + CH, CH); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(i, CH); ctx.lineTo(i + CH, 0); ctx.stroke();
  }
  ctx.restore();
  // brushed-gold frame with stepped southwestern corners
  ctx.strokeStyle = '#e9c27a'; ctx.lineWidth = 4;
  roundRect(ctx, 22, 22, CW - 44, CH - 44, 8); ctx.stroke();
  ctx.strokeStyle = '#0f5959'; ctx.lineWidth = 3;
  roundRect(ctx, 29, 29, CW - 58, CH - 58, 6); ctx.stroke();
  // center medallion: turquoise disc, gold sun rays, terracotta diamond
  const mx = CW / 2, my = CH / 2;
  ctx.fillStyle = '#0d4a4c';
  ctx.beginPath(); ctx.arc(mx, my, 62, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#f0cc84'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(mx, my, 62, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = '#e9c27a'; ctx.lineWidth = 3;
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const r0 = 40, r1 = i % 2 ? 50 : 56;
    ctx.beginPath(); ctx.moveTo(mx + Math.cos(a) * r0, my + Math.sin(a) * r0); ctx.lineTo(mx + Math.cos(a) * r1, my + Math.sin(a) * r1); ctx.stroke();
  }
  ctx.fillStyle = '#c9603a';
  ctx.beginPath(); ctx.moveTo(mx, my - 36); ctx.lineTo(mx + 30, my); ctx.lineTo(mx, my + 36); ctx.lineTo(mx - 30, my); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#f6d99a'; ctx.lineWidth = 2.5; ctx.stroke();
  ctx.fillStyle = '#fbe7b8';
  ctx.beginPath(); ctx.moveTo(mx, my - 16); ctx.lineTo(mx + 13, my); ctx.lineTo(mx, my + 16); ctx.lineTo(mx - 13, my); ctx.closePath(); ctx.fill();
  // small gold diamonds above and below the medallion
  for (const dy of [-104, 104]) {
    ctx.fillStyle = '#f0cc84';
    ctx.beginPath(); ctx.moveTo(mx, my + dy - 12); ctx.lineTo(mx + 10, my + dy); ctx.lineTo(mx, my + dy + 12); ctx.lineTo(mx - 10, my + dy); ctx.closePath(); ctx.fill();
  }
  const t0 = tex(c);
  cardBackCanvases.set(t0, c);
  paintCardBackBrand(c);
  return t0;
}

// optional table branding painted into the felt markings canvas (no extra draw calls)
export interface FeltBrand { color?: string; logo?: CanvasImageSource | null; title?: string }
let feltBrand: FeltBrand = {};
export function setFeltBrand(b: FeltBrand) { feltBrand = { ...b }; }
function shade(hex: string, k: number): string {
  const n = parseInt(hex.slice(1), 16);
  const ch = (v: number) => Math.max(0, Math.min(255, Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k)));
  return '#' + [ch(n >> 16), ch((n >> 8) & 255), ch(n & 255)].map((v) => v.toString(16).padStart(2, '0')).join('');
}

// Felt markings. The plane covers x -0.9..0.9, z -0.46..0.46 (world), canvas 1800x920.
export const FELT = { x0: -0.9, x1: 0.9, z0: -0.46, z1: 0.46, w: 1800, h: 920 };
export function feltToCanvas(x: number, z: number): [number, number] {
  return [((x - FELT.x0) / (FELT.x1 - FELT.x0)) * FELT.w, ((z - FELT.z0) / (FELT.z1 - FELT.z0)) * FELT.h];
}
export function feltTexture(circles: { x: number; z: number; label: string; caption?: string; captionAbove?: boolean; captionDx?: number }[], cardSpots: { x: number; z: number; w: number; h: number; label?: string }[], titleOffset = 0, liveLayout = false): THREE.CanvasTexture {
  const { c, ctx } = canvas(FELT.w, FELT.h);
  // deep turquoise / agave-teal felt: brighter agave center fading to deep desert teal at the rail
  const fg = ctx.createRadialGradient(FELT.w / 2, FELT.h * 0.55, 80, FELT.w / 2, FELT.h * 0.55, FELT.w * 0.62);
  const fc = feltBrand.color;
  fg.addColorStop(0, fc ? shade(fc, 0.1) : '#13696a');
  fg.addColorStop(0.55, fc ?? '#0f5959');
  fg.addColorStop(1, fc ? shade(fc, -0.36) : '#0a3a3c');
  ctx.fillStyle = fg; ctx.fillRect(0, 0, FELT.w, FELT.h);
  if (feltBrand.logo) {
    // subtle centered logo watermark, drawn under the markings so bet circles and labels stay readable
    const img = feltBrand.logo as HTMLImageElement;
    const iw = img.naturalWidth || img.width || 1, ih = img.naturalHeight || img.height || 1;
    const k = Math.min(520 / iw, 300 / ih);
    const w = iw * k, h = ih * k;
    ctx.save(); ctx.globalAlpha = 0.38;
    ctx.drawImage(img, FELT.w / 2 - w / 2, FELT.h * 0.56 - h / 2, w, h);
    ctx.restore();
  }
  // subtle felt nap
  let seed = 7;
  const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  for (let i = 0; i < 9000; i++) {
    ctx.fillStyle = rnd() > 0.5 ? 'rgba(255,255,255,0.025)' : 'rgba(0,0,0,0.05)';
    ctx.fillRect(rnd() * FELT.w, rnd() * FELT.h, 2, 2);
  }
  const gold = 'rgba(240, 204, 128, 0.95)';
  const copper = 'rgba(214, 138, 84, 0.95)';
  const cream = 'rgba(255, 246, 222, 0.95)';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';

  // brushed copper + gold southwestern border that follows the half-moon felt (straight player edge +
  // curved dealer edge), inset so the trim stays inside the wooden rail and its end caps
  const border = (rx: number, ry: number, y0: number) => {
    ctx.beginPath();
    const [sx, sy] = feltToCanvas(-rx, y0);
    ctx.moveTo(sx, sy);
    const [ex, ey] = feltToCanvas(rx, y0);
    ctx.lineTo(ex, ey);
    const steps = 72;
    for (let i = 1; i <= steps; i++) {
      const th = (Math.PI * i) / steps;
      const [x, y] = feltToCanvas(rx * Math.cos(th), y0 - ry * Math.sin(th));
      ctx.lineTo(x, y);
    }
    ctx.closePath();
  };
  ctx.strokeStyle = copper; ctx.lineWidth = 7;
  border(0.835, 0.612, 0.424); ctx.stroke();
  ctx.strokeStyle = gold; ctx.lineWidth = 3;
  border(0.815, 0.592, 0.414); ctx.stroke();
  const diamond = (x: number, y: number, r: number, fill: string) => {
    ctx.fillStyle = fill; ctx.beginPath();
    ctx.moveTo(x, y - r); ctx.lineTo(x + r * 0.8, y); ctx.lineTo(x, y + r); ctx.lineTo(x - r * 0.8, y); ctx.closePath(); ctx.fill();
  };
  // ticks along the straight player edge
  for (let x = -0.74; x <= 0.745; x += 0.058) {
    const [cx, cy] = feltToCanvas(x, 0.419);
    diamond(cx, cy, 6, gold);
  }
  // ticks along the dealer curve
  for (let i = 1; i < 26; i++) {
    const th = (Math.PI * i) / 26;
    const [cx, cy] = feltToCanvas(0.825 * Math.cos(th), 0.419 - 0.602 * Math.sin(th));
    diamond(cx, cy, 6, gold);
  }
  // stepped diamonds at the two end caps and the dealer apex
  for (const [x, z] of [[-0.79, 0.40], [0.79, 0.40], [0, -0.155]]) {
    const [cx, cy] = feltToCanvas(x, z);
    diamond(cx, cy, 16, copper); diamond(cx, cy, 8, '#0a3a3c'); diamond(cx, cy, 4, gold);
  }

  // title arc near the dealer side
  const cx = FELT.w / 2;
  const arcY = feltToCanvas(0, -0.012 + titleOffset)[1];
  const radius = 1500;
  const arcText = (text: string, r: number, font: string, fill: string, spacing: number) => {
    ctx.font = font; ctx.fillStyle = fill;
    const chars = [...text];
    const widths = chars.map((ch) => ctx.measureText(ch).width + spacing);
    const total = widths.reduce((a, b) => a + b, 0);
    let a = -total / r / 2;
    for (let i = 0; i < chars.length; i++) {
      const half = widths[i] / 2 / r;
      a += half;
      ctx.save();
      ctx.translate(cx, arcY + r);
      ctx.rotate(a);
      ctx.lineWidth = 7; ctx.strokeStyle = 'rgba(4, 28, 30, 0.85)'; ctx.lineJoin = 'round';
      ctx.strokeText(chars[i], 0, -r);
      ctx.fillStyle = fill;
      ctx.fillText(chars[i], 0, -r);
      ctx.restore();
      a += half;
    }
  };
  if (liveLayout) {
    // live cards sit in one row behind the title, clear of the logo and subtitle
    const title = (feltBrand.title || 'MESA NIGHTS POKER').toUpperCase().slice(0, 32);
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = 'bold 50px Georgia, serif';
    ctx.lineWidth = 7; ctx.strokeStyle = 'rgba(4, 28, 30, 0.85)'; ctx.lineJoin = 'round';
    ctx.strokeText(title, cx, feltToCanvas(0, 0.105)[1], 1100);
    ctx.fillStyle = gold;
    ctx.fillText(title, cx, feltToCanvas(0, 0.105)[1], 1100);
    ctx.font = 'bold 24px Arial, sans-serif';
    ctx.fillStyle = cream;
    ctx.fillText('ARIZONA DESERT LOUNGE  ·  PLAY CHIPS ONLY', cx, feltToCanvas(0, 0.153)[1]);
  } else {
    arcText((feltBrand.title || 'MESA NIGHTS POKER').toUpperCase().slice(0, 32), radius, 'bold 50px Georgia, serif', gold, 8);
    ctx.font = 'bold 24px Arial, sans-serif';
    ctx.fillStyle = cream;
    ctx.fillText('ARIZONA DESERT LOUNGE  ·  PLAY CHIPS ONLY', cx, feltToCanvas(0, -0.05 + titleOffset)[1]);
  }

  for (const s of cardSpots) {
    const [x, y] = feltToCanvas(s.x - s.w / 2, s.z - s.h / 2);
    const [x2, y2] = feltToCanvas(s.x + s.w / 2, s.z + s.h / 2);
    ctx.strokeStyle = 'rgba(240, 204, 128, 0.6)'; ctx.lineWidth = 3;
    roundRect(ctx, x, y, x2 - x, y2 - y, 10); ctx.stroke();
  }
  for (const b of circles) {
    const [x, y] = feltToCanvas(b.x, b.z);
    const r = 0.058 / (FELT.x1 - FELT.x0) * FELT.w;
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.strokeStyle = copper; ctx.lineWidth = 7; ctx.stroke();
    ctx.beginPath(); ctx.arc(x, y, r * 0.8, 0, Math.PI * 2);
    ctx.strokeStyle = gold; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.fillStyle = cream;
    ctx.font = 'bold 58px Georgia, serif';
    ctx.fillText(b.label, x, y + 2);
  }
  const labels = ['BET 1', 'BET 2', 'BET $'];
  circles.forEach((b, i) => {
    const [x, y] = feltToCanvas(b.x + (b.captionDx ?? 0), b.z + (b.captionAbove ? -0.076 : 0.078));
    ctx.fillStyle = gold;
    ctx.font = 'bold 24px Arial, sans-serif';
    ctx.fillText(b.caption ?? labels[i % 3], x, y);
  });
  const t = tex(c);
  t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
  return t;
}

// Paytable + status board (redrawn when the status changes).
export class Board {
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  texture: THREE.CanvasTexture;
  constructor() {
    const { c, ctx } = canvas(1280, 800);
    this.canvas = c; this.ctx = ctx;
    this.texture = tex(c);
  }
  draw(status: string, detail: string, highlight: string | null, subtitle = 'ARIZONA DESERT LOUNGE  ·  PLAY CHIPS ONLY', rowsOverride: [string, string][] | null = null, liveResults: { name: string; result: string }[] | null = null) {
    const ctx = this.ctx, W = 1280, H = 800;
    ctx.fillStyle = '#0b2a2b'; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = '#c8824f'; ctx.lineWidth = 14; ctx.strokeRect(12, 12, W - 24, H - 24);
    ctx.strokeStyle = '#7a5a24'; ctx.lineWidth = 3; ctx.strokeRect(30, 30, W - 60, H - 60);
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = '#f3d58a';
    ctx.font = 'bold 76px Georgia, serif';
    ctx.fillText('MESA NIGHTS POKER', W / 2, 92);
    ctx.fillStyle = '#e9e2cf';
    ctx.font = '30px Arial, sans-serif';
    ctx.fillText(subtitle, W / 2, 150);

    const rows: [string, string][] = rowsOverride ?? [
      ['Royal Flush', '1000 : 1'], ['Straight Flush', '200 : 1'], ['Four of a Kind', '50 : 1'],
      ['Full House', '11 : 1'], ['Flush', '8 : 1'], ['Straight', '5 : 1'],
      ['Three of a Kind', '3 : 1'], ['Two Pair', '2 : 1'], ['Pair of 10s or Better', '1 : 1'],
    ];
    ctx.font = 'bold 32px Arial, sans-serif';
    const grid = liveResults && liveResults.length > 0 && ctx.measureText(detail).width > W - 120 ? liveResults : null;
    const rowStep = grid ? Math.min(50, Math.floor((500 - 212) / Math.max(1, rows.length - 1))) : rows.length > 9 ? 42 : 50;
    ctx.font = grid ? 'bold 30px Arial, sans-serif' : 'bold 40px Arial, sans-serif';
    rows.forEach(([n, o], i) => {
      const y = 212 + i * rowStep;
      const hit = highlight && (highlight === n || highlight.startsWith(n) || (n === 'Pair of 10s or Better' && /^Pair of (10s|Jacks|Queens|Kings|Aces)$/.test(highlight)) || (n === 'Straight Flush' && highlight.startsWith('Straight Flush')));
      if (hit) { ctx.fillStyle = 'rgba(216, 178, 94, 0.32)'; if (grid) ctx.fillRect(70, y - rowStep / 2, W - 140, rowStep); else ctx.fillRect(70, y - 24, W - 140, 48); }
      ctx.textAlign = 'left'; ctx.fillStyle = hit ? '#fff4cf' : '#f4efe2';
      ctx.fillText(n, 100, y);
      ctx.textAlign = 'right'; ctx.fillStyle = hit ? '#fff4cf' : '#f3d58a';
      ctx.fillText(o, W - 100, y);
    });
    ctx.fillStyle = '#06191a'; ctx.fillRect(44, 668, W - 88, 96);
    ctx.strokeStyle = '#d8b25e'; ctx.lineWidth = 3; ctx.strokeRect(44, 668, W - 88, 96);
    ctx.textAlign = 'center';
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 44px Arial, sans-serif';
    fitText(ctx, status, W / 2, detail ? 700 : 716, W - 120);
    if (grid) {
      ctx.fillStyle = '#06191a'; ctx.fillRect(44, 530, W - 88, 242);
      ctx.strokeStyle = '#d8b25e'; ctx.lineWidth = 3; ctx.strokeRect(44, 530, W - 88, 242);
      ctx.textAlign = 'center';
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 34px Arial, sans-serif';
      fitText(ctx, status, W / 2, 556, W - 120);
      const cols = grid.length <= 4 ? 2 : 3;
      const lines = Math.ceil(grid.length / cols);
      const cw = (W - 120) / cols;
      const ch = (768 - 578) / lines;
      grid.forEach((g, i) => {
        const x = 60 + cw * (i % cols + 0.5);
        const y = 578 + ch * (Math.floor(i / cols) + 0.5);
        const size = lines > 2 ? 20 : 26;
        ctx.fillStyle = '#e9e2cf';
        ctx.font = 'bold ' + size + 'px Arial, sans-serif';
        fitText(ctx, g.name, x, y - (lines > 2 ? 12 : 17), cw - 16);
        ctx.fillStyle = '#f3d58a';
        ctx.font = 'bold ' + size + 'px Arial, sans-serif';
        fitText(ctx, g.result, x, y + (lines > 2 ? 12 : 17), cw - 16);
      });
    } else if (detail) {
      ctx.fillStyle = '#f3d58a';
      ctx.font = 'bold 32px Arial, sans-serif';
      fitText(ctx, detail, W / 2, 742, W - 120);
    }
    this.texture.needsUpdate = true;
  }
}

function fitText(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, maxW: number) {
  let size = parseInt(ctx.font.match(/(\d+)px/)![1], 10);
  while (ctx.measureText(text).width > maxW && size > 18) { size -= 2; ctx.font = ctx.font.replace(/\d+px/, size + 'px'); }
  if (ctx.measureText(text).width > maxW) ctx.fillText(text, x, y, maxW);
  else ctx.fillText(text, x, y);
}

export type ButtonStyle = 'gold' | 'green' | 'red' | 'dark' | 'chip';
export function buttonTexture(label: string, style: ButtonStyle, active = false): THREE.CanvasTexture {
  const { c, ctx } = canvas(512, 192);
  const fills: Record<ButtonStyle, [string, string]> = {
    gold: ['#f0c860', '#b8862c'], green: ['#2fbf6a', '#15703a'], red: ['#e0504a', '#8c1f1c'],
    dark: ['#2c3140', '#14171f'], chip: ['#f4f1ea', '#cfc8b8'],
  };
  const [a, b] = fills[style];
  const g = ctx.createLinearGradient(0, 0, 0, 192);
  g.addColorStop(0, a); g.addColorStop(1, b);
  ctx.fillStyle = active ? '#ffe28a' : g;
  roundRect(ctx, 6, 6, 500, 180, 40); ctx.fill();
  ctx.lineWidth = active ? 14 : 8;
  ctx.strokeStyle = active ? '#ffffff' : style === 'chip' ? '#8a1c1c' : '#f8e7b0';
  roundRect(ctx, 6, 6, 500, 180, 40); ctx.stroke();
  ctx.fillStyle = active ? '#1a1206' : style === 'gold' || style === 'chip' ? '#1a1206' : '#ffffff';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = 'bold 84px Arial, sans-serif';
  fitText(ctx, label, 256, 100, 450);
  return tex(c);
}

// soft round contact shadow
export function shadowTexture(): THREE.CanvasTexture {
  const { c, ctx } = canvas(256, 256);
  const g = ctx.createRadialGradient(128, 128, 20, 128, 128, 126);
  g.addColorStop(0, 'rgba(255,255,255,0.85)');
  g.addColorStop(0.55, 'rgba(255,255,255,0.45)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 256, 256);
  const t = tex(c, false);
  return t;
}

// dark honed stone floor
export function stoneTexture(): THREE.CanvasTexture {
  const { c, ctx } = canvas(512, 512);
  let seed = 11;
  const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  ctx.fillStyle = '#8a8680'; ctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 240; i++) {
    const x = rnd() * 512, y = rnd() * 512, r = 12 + rnd() * 70;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, rnd() > 0.5 ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.07)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  ctx.strokeStyle = 'rgba(0,0,0,0.35)'; ctx.lineWidth = 2;
  for (let i = 0; i <= 4; i++) {
    const p = i * 128 + 0.5;
    ctx.beginPath(); ctx.moveTo(p, 0); ctx.lineTo(p, 512); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, p); ctx.lineTo(512, p); ctx.stroke();
  }
  const t = tex(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(3, 3);
  return t;
}

// Sonoran sunset environment: warm sunset amber key + cool twilight violet-blue rim reflections
export function loungeEnvironment(): THREE.Scene {
  const env = new THREE.Scene();
  const shell = new THREE.Mesh(new THREE.BoxGeometry(20, 10, 20), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.16, 0.08, 0.10), side: THREE.BackSide }));
  env.add(shell);
  const panel = (w: number, h: number, color: [number, number, number], intensity: number, pos: [number, number, number]) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(...color).multiplyScalar(intensity), side: THREE.DoubleSide }));
    m.position.set(...pos);
    m.lookAt(0, 0, 0);
    env.add(m);
  };
  panel(6, 6, [1.0, 0.74, 0.42], 8, [0, 4.9, 0]);           // warm lantern glow over the table
  panel(18, 4, [1.0, 0.52, 0.22], 3.2, [0, 0.6, -9.8]);      // sunset amber on the horizon (dealer side)
  panel(18, 5, [0.42, 0.30, 0.72], 1.8, [0, 4.5, -9.8]);     // twilight violet sky
  panel(18, 4, [0.36, 0.34, 0.80], 1.4, [-9.8, 2.0, 0]);     // cool twilight rim
  panel(18, 4, [1.0, 0.62, 0.34], 1.4, [9.8, 1.5, 0]);       // warm adobe bounce
  panel(18, 3, [0.95, 0.55, 0.32], 1.0, [0, 1.0, 9.8]);
  return env;
}

// dark honed desert-slate floor with faint warm flecks
export function desertSlateTexture(): THREE.CanvasTexture {
  const { c, ctx } = canvas(512, 512);
  let seed = 23;
  const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  ctx.fillStyle = '#8c847c'; ctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 260; i++) {
    const x = rnd() * 512, y = rnd() * 512, r = 10 + rnd() * 60;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    const warm = rnd() > 0.6;
    g.addColorStop(0, warm ? 'rgba(214,150,100,0.10)' : rnd() > 0.5 ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.10)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  // large slate tiles with thin grout
  ctx.strokeStyle = 'rgba(0,0,0,0.38)'; ctx.lineWidth = 3;
  for (let i = 0; i <= 2; i++) {
    const p = i * 256 + 0.5;
    ctx.beginPath(); ctx.moveTo(p, 0); ctx.lineTo(p, 512); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, p); ctx.lineTo(512, p); ctx.stroke();
  }
  const t = tex(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(4, 4);
  return t;
}

// desert horizon ring: layered mesa / red-rock butte silhouettes + saguaro cacti, transparent above the skyline
export function horizonTexture(): THREE.CanvasTexture {
  const W = 4096, H = 512;
  const { c, ctx } = canvas(W, H);
  ctx.clearRect(0, 0, W, H);
  let seed = 99;
  const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  const base = H - 4;
  // far range (lighter, hazy)
  const range = (color: string, top: number, amp: number, step: number, flat: boolean) => {
    ctx.fillStyle = color;
    ctx.beginPath(); ctx.moveTo(0, base);
    let x = 0;
    ctx.lineTo(0, top + rnd() * amp);
    while (x < W) {
      const w = step * (0.6 + rnd() * 0.9);
      const y = top + rnd() * amp;
      if (flat) {
        ctx.lineTo(x + w * 0.15, y); ctx.lineTo(x + w * 0.85, y); ctx.lineTo(x + w, y + amp * 0.5);
      } else {
        ctx.lineTo(x + w * 0.5, y); ctx.lineTo(x + w, y + amp * (0.3 + rnd() * 0.5));
      }
      x += w;
    }
    ctx.lineTo(W, base); ctx.closePath(); ctx.fill();
  };
  range('rgba(92, 52, 78, 0.92)', 250, 70, 260, false);
  range('rgba(70, 34, 52, 0.96)', 300, 60, 340, true);
  // big signature buttes
  const butte = (x: number, w: number, h: number, color: string) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x - w * 0.7, base); ctx.lineTo(x - w * 0.5, base - h * 0.55); ctx.lineTo(x - w * 0.36, base - h);
    ctx.lineTo(x + w * 0.34, base - h); ctx.lineTo(x + w * 0.5, base - h * 0.5); ctx.lineTo(x + w * 0.72, base);
    ctx.closePath(); ctx.fill();
  };
  butte(620, 360, 250, '#3e1f2e');
  butte(2150, 460, 290, '#3a1c2b');
  butte(3300, 300, 220, '#3e1f2e');
  range('rgba(40, 18, 28, 1)', 380, 40, 300, false);
  // saguaros
  const saguaro = (x: number, s: number) => {
    ctx.fillStyle = '#1c0f16';
    const w = 16 * s, h = 150 * s;
    const rr = (x0: number, y0: number, ww: number, hh: number, r: number) => { roundRect(ctx, x0, y0, ww, hh, r); ctx.fill(); };
    rr(x - w / 2, base - h, w, h, w / 2);
    // left arm
    rr(x - w * 2.1, base - h * 0.72, w * 0.7, h * 0.34, w * 0.35);
    rr(x - w * 2.1, base - h * 0.46, w * 1.8, w * 0.7, w * 0.3);
    // right arm
    rr(x + w * 1.4, base - h * 0.84, w * 0.7, h * 0.36, w * 0.35);
    rr(x + w * 0.3, base - h * 0.56, w * 1.8, w * 0.7, w * 0.3);
  };
  for (let i = 0; i < 26; i++) {
    const x = 60 + i * (W / 26) + rnd() * 60;
    saguaro(x, 0.55 + rnd() * 0.75);
  }
  const t = tex(c);
  t.wrapS = THREE.RepeatWrapping;
  return t;
}
