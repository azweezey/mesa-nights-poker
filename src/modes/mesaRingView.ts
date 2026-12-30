// Mesa Ring Hold'em 3D view: 6 seats around the half-moon table, community cards, pot and bet chips, seat plates.
// Own card meshes (sharing the app's card atlas + back texture) so the other modes' views stay untouched.
// Draw calls: 3 per visible card, 1 per plate, 2 for chips. Kept low for Quest 2.
import * as THREE from 'three';
import type { Card } from '../rules';
import { cardAtlas, cardBackTexture } from '../textures';
import type { MesaRingGame } from './mesaRingHoldem';

export const RING_CARD_W = 0.088, RING_CARD_H = 0.123;
const CARD_PITCH = THREE.MathUtils.degToRad(16);
const CARD_LIFT = 0.019;

// seat 0 = you (inside the near rail, left of the actions). Seats go clockwise from your view: left, far left, far centre, far right, right.
export const RING_SEAT_POS = [
  { x: -0.437, z: 0.35, s: 1.045 },
  { x: -0.61, z: 0.155, s: 0.78 },
  { x: -0.47, z: -0.07, s: 0.78 },
  { x: 0, z: -0.2, s: 0.78 },
  { x: 0.47, z: -0.07, s: 0.78 },
  { x: 0.61, z: 0.155, s: 0.78 },
];
export const RING_BOARD_POS = [-0.19, -0.095, 0, 0.095, 0.19].map((x) => ({ x, z: -0.075 }));

const atlas = cardAtlas();
const backTex = cardBackTexture();
const frontMat = new THREE.MeshStandardMaterial({ map: atlas.texture, roughness: 0.55 });
const backMat = new THREE.MeshStandardMaterial({ map: backTex, roughness: 0.55 });
const edgeMat = new THREE.MeshStandardMaterial({ color: 0xf4f1ea, roughness: 0.6 });

class RingCard {
  root = new THREE.Group();
  flip = new THREE.Group();
  front: THREE.Mesh;
  faceUp = false;
  key = '';
  constructor(parent: THREE.Object3D) {
    const geo = new THREE.PlaneGeometry(RING_CARD_W, RING_CARD_H);
    this.front = new THREE.Mesh(geo, frontMat);
    this.front.rotation.x = -Math.PI / 2;
    this.front.position.y = 0.0008;
    const back = new THREE.Mesh(geo, backMat);
    back.rotation.x = Math.PI / 2;
    back.position.y = -0.0008;
    const edge = new THREE.Mesh(new THREE.BoxGeometry(RING_CARD_W - 0.001, 0.0012, RING_CARD_H - 0.001), edgeMat);
    this.flip.add(this.front, back, edge);
    this.flip.rotation.x = CARD_PITCH;
    this.root.add(this.flip);
    this.root.visible = false;
    parent.add(this.root);
  }
  setCard(card: Card) {
    const key = card.rank + card.suit;
    if (this.key === key) return;
    this.key = key;
    const [u, v] = atlas.uv(card);
    const g = this.front.geometry;
    if (!g.userData.own) { this.front.geometry = g.clone(); this.front.geometry.userData.own = true; }
    const uv = this.front.geometry.attributes.uv as THREE.BufferAttribute;
    [[0, 1], [1, 1], [0, 0], [1, 0]].forEach(([cu, cv], i) => uv.setXY(i, u + cu / 13, v + cv / 4));
    uv.needsUpdate = true;
  }
  setFaceUp(up: boolean) { this.faceUp = up; this.flip.rotation.z = up ? 0 : Math.PI; }
  place(x: number, z: number, feltY: number, scale: number, dx = 0) {
    this.root.position.set(x + dx, feltY + 0.002 + CARD_LIFT * scale, z);
    this.root.scale.setScalar(scale);
    this.root.visible = true;
  }
}

interface Plate { sprite: THREE.Sprite; canvas: HTMLCanvasElement; sig: string }

function makePlate(parent: THREE.Object3D, w: number, h: number, sx: number, sy: number): Plate {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthTest: false }));
  s.scale.set(sx, sy, 1);
  s.renderOrder = 6;
  s.visible = false;
  parent.add(s);
  return { sprite: s, canvas: c, sig: '' };
}

export class MesaRingView {
  group = new THREE.Group();
  hole: RingCard[][] = [];
  board: RingCard[] = [];
  plates: Plate[] = [];
  potPlate: Plate;
  button: THREE.Mesh;
  chips: THREE.InstancedMesh;
  stripes: THREE.InstancedMesh;
  visible = false;
  cards: { card: RingCard; label: string }[] = [];

  constructor(scene: THREE.Scene) {
    scene.add(this.group);
    for (let s = 0; s < 6; s++) {
      this.hole.push([new RingCard(this.group), new RingCard(this.group)]);
      this.plates.push(makePlate(this.group, 320, 150, s === 0 ? 0.2 : 0.19, s === 0 ? 0.094 : 0.089));
    }
    for (let i = 0; i < 5; i++) this.board.push(new RingCard(this.group));
    this.potPlate = makePlate(this.group, 320, 90, 0.2, 0.056);
    this.button = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.006, 24), new THREE.MeshStandardMaterial({ color: 0xf6f1e4, roughness: 0.4 }));
    this.button.visible = false;
    this.group.add(this.button);
    this.chips = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.016, 0.016, 0.0034, 18), new THREE.MeshStandardMaterial({ roughness: 0.4 }), 80);
    this.stripes = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.0165, 0.0165, 0.0012, 18), new THREE.MeshStandardMaterial({ color: 0xf3efe4, roughness: 0.5 }), 80);
    this.chips.frustumCulled = false; this.stripes.frustumCulled = false;
    this.chips.count = 0; this.stripes.count = 0;
    this.group.add(this.chips, this.stripes);
    this.group.visible = false;
  }

  setVisible(v: boolean) { this.visible = v; this.group.visible = v; }

  private drawPlate(p: Plate, lines: { text: string; color: string; size: number }[], border: string, dim = false) {
    const sig = JSON.stringify(lines) + border + dim;
    if (p.sig === sig) return;
    p.sig = sig;
    const ctx = p.canvas.getContext('2d')!;
    const W = p.canvas.width, H = p.canvas.height;
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = dim ? 'rgba(12,10,8,0.62)' : 'rgba(10,8,6,0.88)';
    ctx.beginPath(); ctx.roundRect(3, 3, W - 6, H - 6, 20); ctx.fill();
    ctx.strokeStyle = border; ctx.lineWidth = 6; ctx.stroke();
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const step = H / (lines.length + 1);
    lines.forEach((l, i) => {
      ctx.fillStyle = l.color;
      let size = l.size;
      ctx.font = 'bold ' + size + 'px Arial, sans-serif';
      while (ctx.measureText(l.text).width > W - 24 && size > 14) { size -= 2; ctx.font = 'bold ' + size + 'px Arial, sans-serif'; }
      ctx.fillText(l.text, W / 2, step * (i + 1));
    });
    (p.sprite.material.map as THREE.Texture).needsUpdate = true;
  }

  sync(g: MesaRingGame, feltY: number, money: (n: number) => string) {
    if (!this.visible) return;
    this.cards = [];
    const live = g.phase !== 'idle';
    const showdown = g.phase === 'showdown';
    for (let s = 0; s < 6; s++) {
      const seat = g.seats[s];
      const P = RING_SEAT_POS[s];
      const spread = 0.05 * P.s;
      for (let k = 0; k < 2; k++) {
        const c = this.hole[s][k];
        const card = seat.hole[k];
        if (!live || !seat.inHand || !card) { c.root.visible = false; continue; }
        const reveal = s === 0 || (showdown && g.showdownSeats.includes(s));
        if (reveal) c.setCard(card);
        c.setFaceUp(reveal);
        c.place(P.x, P.z, feltY, P.s, (k - 0.5) * spread * 2);
        // folded bots: hide their cards; folded player keeps cards face up but the plate says folded
        if (seat.folded && s !== 0) c.root.visible = false;
        if (c.root.visible) this.cards.push({ card: c, label: 'ring' + s + '_' + k });
      }
      // plate
      const plate = this.plates[s];
      plate.sprite.visible = s !== 0;
      const pz = P.z - (s === 3 ? 0.055 : 0.105);
      plate.sprite.position.set(P.x, feltY + (s === 3 ? 0.075 : 0.103), pz);
      const tags: string[] = [];
      if (g.button === s && live) tags.push('D');
      if (g.sbSeat === s && live) tags.push('SB');
      if (g.bbSeat === s && live) tags.push('BB');
      const turn = g.phase === 'betting' && g.toAct === s;
      const name = seat.name.toUpperCase() + (tags.length ? '  [' + tags.join(' ') + ']' : '');
      let status = seat.lastAction;
      if (seat.folded) status = 'folded';
      if (!seat.inHand && live) status = seat.stack <= 0 ? 'out of chips' : status;
      if (showdown && g.lastHand) {
        const won = g.lastHand.pots.reduce((n, p) => n + (p.payouts[s] ?? 0), 0);
        if (won > 0) status = 'wins ' + money(won);
      }
      if (turn) status = s === 0 ? 'your turn' : 'thinking…';
      this.drawPlate(plate, [
        { text: name, color: turn ? '#fff4cf' : '#f3d58a', size: 40 },
        { text: money(seat.stack), color: '#ffffff', size: 44 },
        { text: status || ' ', color: seat.folded ? '#b9b0a0' : '#9fe8c8', size: 34 },
      ], turn ? '#ffd35a' : '#7a5a24', seat.folded);
    }
    // board
    for (let i = 0; i < 5; i++) {
      const c = this.board[i];
      const card = g.board[i];
      if (!live || !card) { c.root.visible = false; continue; }
      c.setCard(card);
      c.setFaceUp(true);
      c.place(RING_BOARD_POS[i].x, RING_BOARD_POS[i].z, feltY, 0.95);
      this.cards.push({ card: c, label: 'ringBoard' + i });
    }
    // dealer button
    this.button.visible = live && g.button >= 0;
    if (this.button.visible) {
      const P = RING_SEAT_POS[g.button];
      const bx = g.button === 0 ? P.x - 0.135 : P.x * 0.78 + (P.x === 0 ? 0.14 : 0);
      const bz = g.button === 0 || g.button === 3 ? P.z : P.z - 0.055;
      this.button.position.set(bx, feltY + 0.004, bz);
    }
    // pot plate
    this.potPlate.sprite.visible = live;
    this.potPlate.sprite.position.set(0.437, feltY + 0.052, 0.083);
    const potNow = showdown && g.lastHand ? g.lastHand.pots.reduce((n, p) => n + p.amount, 0) : g.pot;
    this.drawPlate(this.potPlate, [{ text: 'POT ' + money(potNow), color: '#ffe9b0', size: 46 }], '#7a5a24');

    // chips: each seat's current street bet, plus pot chips in the middle
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const sc = new THREE.Vector3(1, 1, 1);
    const pos = new THREE.Vector3();
    const col = new THREE.Color();
    let n = 0;
    const put = (x: number, z: number, count: number, color: number) => {
      for (let k = 0; k < count && n < 80; k++) {
        m.compose(pos.set(x, feltY + 0.0018 + k * 0.0036, z), q, sc);
        this.chips.setMatrixAt(n, m);
        this.chips.setColorAt(n, col.setHex(color));
        m.compose(pos.set(x, feltY + 0.0024 + k * 0.0036, z), q, sc);
        this.stripes.setMatrixAt(n, m);
        n++;
      }
    };
    if (live && !showdown) {
      for (let s = 0; s < 6; s++) {
        const seat = g.seats[s];
        if (seat.bet <= 0) continue;
        const P = RING_SEAT_POS[s];
        const x = s === 3 ? -0.14 : P.x * (s === 0 ? 1.1 : 0.62);
        const z = s === 3 ? P.z : s === 0 ? 0.248 : P.z - 0.1;
        put(x, z, Math.min(5, 1 + Math.floor(seat.bet / Math.max(1, g.bigBlind * 2))), seat.bet >= g.bigBlind * 4 ? 0x1b1b20 : 0xc8202a);
      }
    }
    if (live) put(0.0, -0.075 + 0.0, 0, 0);
    this.chips.count = n; this.stripes.count = n;
    this.chips.instanceMatrix.needsUpdate = true; this.stripes.instanceMatrix.needsUpdate = true;
    if (this.chips.instanceColor) this.chips.instanceColor.needsUpdate = true;
  }
}
