// Custom WebXR 25-joint hand gestures for Mesa Nights Poker.
// Pure, deterministic pose recognizers + a dwell / cooldown tracker. No three.js imports, so the same code
// runs in the app (live XR joints), in the synthetic test hook, and in node (scripts/test-gestures.mjs).
//
// Gestures:
//   thumbsUp    fist with the thumb pointing up            -> HOLD BET (decision phase)
//   thumbsDown  fist with the thumb pointing down          -> PULL BET (decision phase)
//   palmUp      LEFT hand, fingers out, palm facing up     -> toggle the VR Music & Settings panel
//   ok          thumb + index tips touching in a circle, middle / ring / pinky out -> DEAL (betting phase)
//
// Joint positions are in the XR reference space (metres, +y = up). Only positions are used.

export type Vec3 = { x: number; y: number; z: number };
export type Joints = Record<string, Vec3>;
export type HandSide = 'left' | 'right';
export type Gesture = 'thumbsUp' | 'thumbsDown' | 'palmUp' | 'ok';
export type Pose = Gesture | 'pinch' | null;
export type Phase = 'betting' | 'decision1' | 'decision2' | 'showdown';

export const JOINT_NAMES = [
  'wrist',
  'thumb-metacarpal', 'thumb-phalanx-proximal', 'thumb-phalanx-distal', 'thumb-tip',
  'index-finger-metacarpal', 'index-finger-phalanx-proximal', 'index-finger-phalanx-intermediate', 'index-finger-phalanx-distal', 'index-finger-tip',
  'middle-finger-metacarpal', 'middle-finger-phalanx-proximal', 'middle-finger-phalanx-intermediate', 'middle-finger-phalanx-distal', 'middle-finger-tip',
  'ring-finger-metacarpal', 'ring-finger-phalanx-proximal', 'ring-finger-phalanx-intermediate', 'ring-finger-phalanx-distal', 'ring-finger-tip',
  'pinky-finger-metacarpal', 'pinky-finger-phalanx-proximal', 'pinky-finger-phalanx-intermediate', 'pinky-finger-phalanx-distal', 'pinky-finger-tip',
] as const;

export const DWELL_MS: Record<Gesture, number> = { thumbsUp: 400, thumbsDown: 400, palmUp: 400, ok: 400 };
export const COOLDOWN_MS = 900;
// thumb tip <-> index tip closer than this counts as touching (Quest's own pinch select uses ~0.02 m)
export const TOUCH_M = 0.028;

const FINGERS = ['index-finger', 'middle-finger', 'ring-finger', 'pinky-finger'] as const;

const sub = (a: Vec3, b: Vec3): Vec3 => ({ x: a.x - b.x, y: a.y - b.y, z: a.z - b.z });
const len = (a: Vec3) => Math.hypot(a.x, a.y, a.z);
const dist = (a: Vec3, b: Vec3) => len(sub(a, b));
const cross = (a: Vec3, b: Vec3): Vec3 => ({ x: a.y * b.z - a.z * b.y, y: a.z * b.x - a.x * b.z, z: a.x * b.y - a.y * b.x });
function norm(a: Vec3): Vec3 { const l = len(a) || 1; return { x: a.x / l, y: a.y / l, z: a.z / l }; }

export function hasAllJoints(j: Joints | null | undefined): j is Joints {
  if (!j) return false;
  for (const n of JOINT_NAMES) { const p = j[n]; if (!p || !Number.isFinite(p.x) || !Number.isFinite(p.y) || !Number.isFinite(p.z)) return false; }
  return true;
}

// How straight a finger is: tip-to-knuckle distance divided by the finger's bone length (1 = straight, ~0.3-0.5 = fist).
export function fingerStraightness(j: Joints, f: string): number {
  const chain = [j[f + '-metacarpal'], j[f + '-phalanx-proximal'], j[f + '-phalanx-intermediate'], j[f + '-phalanx-distal'], j[f + '-tip']];
  let bones = 0;
  for (let i = 1; i < chain.length; i++) bones += dist(chain[i - 1], chain[i]);
  return bones > 0 ? dist(chain[0], chain[4]) / bones : 0;
}
// Thumb: tip-to-metacarpal over its bone length.
export function thumbStraightness(j: Joints): number {
  const chain = [j['thumb-metacarpal'], j['thumb-phalanx-proximal'], j['thumb-phalanx-distal'], j['thumb-tip']];
  let bones = 0;
  for (let i = 1; i < chain.length; i++) bones += dist(chain[i - 1], chain[i]);
  return bones > 0 ? dist(chain[0], chain[3]) / bones : 0;
}

const EXTENDED = 0.86;
const CURLED = 0.68;

export interface PoseInfo {
  pose: Pose;
  straight: number[]; // index, middle, ring, pinky
  thumbStraight: number;
  thumbTipIndexTip: number;
  thumbDirY: number; // y of the unit vector knuckle -> thumb tip
  palmUp: number; // y of the unit palm normal (+1 = palm faces the ceiling)
}

// Palm normal pointing out of the palm. Sign depends on handedness.
export function palmNormal(j: Joints, side: HandSide): Vec3 {
  const fwd = sub(j['middle-finger-phalanx-proximal'], j['wrist']);
  const across = sub(j['index-finger-phalanx-proximal'], j['pinky-finger-phalanx-proximal']);
  const n = norm(cross(across, fwd));
  return side === 'right' ? n : { x: -n.x, y: -n.y, z: -n.z };
}

export function analyzePose(j: Joints | null | undefined, side: HandSide): PoseInfo {
  const none: PoseInfo = { pose: null, straight: [], thumbStraight: 0, thumbTipIndexTip: 0, thumbDirY: 0, palmUp: 0 };
  if (!hasAllJoints(j)) return none;
  const straight = FINGERS.map((f) => fingerStraightness(j, f));
  const thumbStraight = thumbStraightness(j);
  const thumbTipIndexTip = dist(j['thumb-tip'], j['index-finger-tip']);
  const thumbDirY = norm(sub(j['thumb-tip'], j['thumb-phalanx-proximal'])).y;
  const palmUp = palmNormal(j, side).y;
  const info: PoseInfo = { pose: null, straight, thumbStraight, thumbTipIndexTip, thumbDirY, palmUp };

  const allCurled = straight.every((s) => s < CURLED);
  const lastThreeOut = straight[1] > EXTENDED && straight[2] > EXTENDED && straight[3] > EXTENDED;
  const allOut = straight[0] > EXTENDED && lastThreeOut;
  const touching = thumbTipIndexTip < TOUCH_M;

  // thumbs up / down: closed fist, thumb straight and clearly vertical
  if (allCurled && thumbStraight > 0.85 && !touching) {
    if (thumbDirY > 0.7) info.pose = 'thumbsUp';
    else if (thumbDirY < -0.7) info.pose = 'thumbsDown';
    return info;
  }
  // OK sign: thumb and index tips touching, the other three fingers out, index bent into the circle
  if (touching && lastThreeOut && straight[0] < 0.9) { info.pose = 'ok'; return info; }
  // plain pinch (thumb + index touching, other fingers not all out): the existing pinch-ray select, never a gesture
  if (touching) { info.pose = 'pinch'; return info; }
  // left palm up: open hand, palm facing the ceiling, fingers roughly level (not pointing up)
  if (side === 'left' && allOut && palmUp > 0.7) {
    const fingerDirY = Math.abs(norm(sub(j['middle-finger-tip'], j['wrist'])).y);
    if (fingerDirY < 0.6) info.pose = 'palmUp';
  }
  return info;
}

export function recognizePose(j: Joints | null | undefined, side: HandSide): Pose {
  return analyzePose(j, side).pose;
}

// okInDecision: Desert Blackjack uses OK for HIT / NO INSURANCE during a decision
export function gestureAllowed(g: Gesture, phase: Phase, okInDecision = false): boolean {
  if (g === 'thumbsUp' || g === 'thumbsDown') return phase === 'decision1' || phase === 'decision2';
  if (g === 'ok') return phase === 'betting' || okInDecision;
  return true; // palmUp works in every phase
}

interface HandState {
  cand: Gesture | null;
  since: number;
  fired: boolean; // already fired for this hold: must release the pose before it can fire again
  pinchLatched: boolean; // this thumb+index touch already clicked something (pinch-ray select)
  touching: boolean;
  lastSeen: number;
}

export interface GestureEvent { gesture: Gesture; hand: HandSide; at: number }

// Per-hand dwell debounce + global cooldown + release-to-rearm.
export class GestureTracker {
  enabled = true;
  cooldownUntil = -Infinity;
  lastFired: GestureEvent | null = null;
  firedCount = 0;
  private hands: Record<HandSide, HandState> = {
    left: { cand: null, since: 0, fired: false, pinchLatched: false, touching: false, lastSeen: -Infinity },
    right: { cand: null, since: 0, fired: false, pinchLatched: false, touching: false, lastSeen: -Infinity },
  };

  reset() {
    for (const s of ['left', 'right'] as HandSide[]) this.hands[s] = { cand: null, since: 0, fired: false, pinchLatched: false, touching: false, lastSeen: -Infinity };
    this.cooldownUntil = -Infinity;
  }

  // Call when the hand's pinch-ray select fires: the current thumb+index touch is a click, so it can't become an OK -> DEAL.
  notePinchSelect(side: HandSide) { this.hands[side].pinchLatched = true; }

  // Feed one hand sample. joints = null when the hand is not tracked. Returns the gesture that fired on this sample, if any.
  update(side: HandSide, joints: Joints | null, now: number, phase: Phase, okInDecision = false): GestureEvent | null {
    const h = this.hands[side];
    // a gap in tracking (hand lost for > 250 ms) counts as a release
    if (now - h.lastSeen > 250) { h.cand = null; h.fired = false; h.pinchLatched = false; h.touching = false; }
    h.lastSeen = now;
    if (!joints) { h.cand = null; h.fired = false; h.pinchLatched = false; h.touching = false; return null; }
    const pose = recognizePose(joints, side);
    const touching = pose === 'ok' || pose === 'pinch';
    if (!touching) h.pinchLatched = false;
    h.touching = touching;

    const g: Gesture | null = pose === 'thumbsUp' || pose === 'thumbsDown' || pose === 'palmUp' || pose === 'ok' ? pose : null;
    if (!g) { h.cand = null; h.fired = false; return null; }
    if (g !== h.cand) { h.cand = g; h.since = now; h.fired = false; }
    if (!this.enabled) return null;
    if (h.fired) return null;
    if (g === 'ok' && h.pinchLatched) return null;
    if (!gestureAllowed(g, phase, okInDecision)) { h.since = now; return null; } // wrong phase: dwell restarts, never fires late
    if (now - h.since < DWELL_MS[g]) return null;
    if (now < this.cooldownUntil) return null;
    h.fired = true;
    this.cooldownUntil = now + COOLDOWN_MS;
    this.firedCount++;
    this.lastFired = { gesture: g, hand: side, at: now };
    return this.lastFired;
  }

  debug() {
    const d = (s: HandSide) => ({ cand: this.hands[s].cand, fired: this.hands[s].fired, pinchLatched: this.hands[s].pinchLatched });
    return { enabled: this.enabled, cooldownUntil: this.cooldownUntil, firedCount: this.firedCount, lastFired: this.lastFired, left: d('left'), right: d('right') };
  }
}

// ---------- synthetic 25-joint poses (tests + the window.__MNP__ hook) ----------
// Built for a right hand held upright, palm facing the player (-z); mirrored on x for the left hand.
// opts.rotZ rotates the whole hand around z (radians), e.g. Math.PI / 2 lays it flat.
export type SynthPose = Gesture | 'pinch' | 'open' | 'relaxed' | 'fist' | 'point';

function rotX(p: Vec3, a: number): Vec3 { const c = Math.cos(a), s = Math.sin(a); return { x: p.x, y: p.y * c - p.z * s, z: p.y * s + p.z * c }; }
function rotZ(p: Vec3, a: number): Vec3 { const c = Math.cos(a), s = Math.sin(a); return { x: p.x * c - p.y * s, y: p.x * s + p.y * c, z: p.z }; }

// finger: curl 0 = straight up (+y), curl 1 = fully folded toward the palm (-z)
function fingerChain(x: number, baseY: number, lens: number[], curl: number): Vec3[] {
  const pts: Vec3[] = [{ x, y: baseY - 0.03, z: 0 }]; // metacarpal
  let p: Vec3 = { x, y: baseY, z: 0 };
  pts.push(p); // proximal
  const bends = [curl * 1.35, curl * 1.75, curl * 1.6];
  let ang = 0;
  for (let i = 0; i < 3; i++) {
    ang += bends[i];
    p = { x, y: p.y + lens[i] * Math.cos(ang), z: p.z - lens[i] * Math.sin(ang) };
    pts.push(p);
  }
  return pts; // metacarpal, proximal, intermediate, distal, tip
}

export function synthPose(pose: SynthPose, side: HandSide = 'right', opts: { rotZ?: number; offset?: Vec3 } = {}): Joints {
  const j: Joints = {};
  j['wrist'] = { x: 0, y: 0, z: 0 };
  const curlOut = 0.04, curlFist = 0.95, curlRelaxed = 0.42;
  let curls = [curlOut, curlOut, curlOut, curlOut];
  // thumb: 'up' straight up beside the fist, 'down' straight down, 'out' to the side, 'touch' tip on the index tip, 'relaxed'
  let thumb: 'up' | 'down' | 'out' | 'touch' | 'relaxed' = 'out';
  switch (pose) {
    case 'thumbsUp': curls = [curlFist, curlFist, curlFist, curlFist]; thumb = 'up'; break;
    case 'thumbsDown': curls = [curlFist, curlFist, curlFist, curlFist]; thumb = 'down'; break;
    case 'fist': curls = [curlFist, curlFist, curlFist, curlFist]; thumb = 'relaxed'; break;
    case 'relaxed': curls = [curlRelaxed, curlRelaxed, curlRelaxed, curlRelaxed]; thumb = 'relaxed'; break;
    case 'point': curls = [curlOut, curlFist, curlFist, curlFist]; thumb = 'relaxed'; break;
    case 'ok': curls = [0.62, curlOut, curlOut, curlOut]; thumb = 'touch'; break;
    case 'pinch': curls = [0.62, 0.5, 0.5, 0.5]; thumb = 'touch'; break;
    case 'palmUp': case 'open': default: curls = [curlOut, curlOut, curlOut, curlOut]; thumb = 'out'; break;
  }
  const xs = [-0.03, -0.01, 0.012, 0.032];
  const lens = [[0.04, 0.025, 0.02], [0.045, 0.028, 0.02], [0.04, 0.026, 0.019], [0.032, 0.02, 0.017]];
  FINGERS.forEach((f, i) => {
    const c = fingerChain(xs[i], 0.07, lens[i], curls[i]);
    ['-metacarpal', '-phalanx-proximal', '-phalanx-intermediate', '-phalanx-distal', '-tip'].forEach((s, k) => { j[f + s] = c[k]; });
  });
  // thumb joints
  const tm = { x: -0.035, y: 0.02, z: 0.005 };
  let tp: Vec3, td: Vec3, tt: Vec3;
  if (thumb === 'up') {
    tp = { x: -0.045, y: 0.06, z: 0.012 }; td = { x: -0.045, y: 0.095, z: 0.012 }; tt = { x: -0.045, y: 0.125, z: 0.012 };
  } else if (thumb === 'down') {
    tp = { x: -0.045, y: -0.02, z: 0.012 }; td = { x: -0.045, y: -0.055, z: 0.012 }; tt = { x: -0.045, y: -0.085, z: 0.012 };
  } else if (thumb === 'touch') {
    tt = { ...j['index-finger-tip'] }; tt.x -= 0.012;
    td = { x: tt.x - 0.012, y: tt.y - 0.026, z: tt.z + 0.004 };
    tp = { x: -0.05, y: 0.045, z: 0.012 };
  } else if (thumb === 'relaxed') {
    tp = { x: -0.055, y: 0.045, z: 0.012 }; td = { x: -0.048, y: 0.07, z: 0.0 }; tt = { x: -0.035, y: 0.085, z: -0.012 };
  } else {
    tp = { x: -0.06, y: 0.045, z: 0.005 }; td = { x: -0.08, y: 0.065, z: 0.005 }; tt = { x: -0.098, y: 0.085, z: 0.005 };
  }
  j['thumb-metacarpal'] = tm; j['thumb-phalanx-proximal'] = tp; j['thumb-phalanx-distal'] = td; j['thumb-tip'] = tt;

  // palmUp: lay the open hand flat, palm to the ceiling. Right hand palm faces -z when upright facing the player,
  // so rotate +90° about x to bring -z to +y.
  let out = j;
  if (pose === 'palmUp') {
    out = {};
    for (const k of Object.keys(j)) out[k] = rotX(j[k], Math.PI / 2);
  }
  const rz = opts.rotZ ?? 0;
  const off = opts.offset ?? { x: side === 'left' ? -0.2 : 0.2, y: 1.1, z: -0.35 };
  const res: Joints = {};
  for (const k of Object.keys(out)) {
    let p = out[k];
    if (side === 'left') p = { x: -p.x, y: p.y, z: p.z };
    if (rz) p = rotZ(p, rz);
    res[k] = { x: p.x + off.x, y: p.y + off.y, z: p.z + off.z };
  }
  return res;
}
