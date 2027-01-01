// Mesa Nights Poker: a play-chips-only 3-bet poker table (Arizona desert lounge) for the Meta Quest browser (WebXR) and phones.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { Game, parseCard, money, START_BANKROLL, MIN_WAGER, SIDE_STEPS, rankShort, SIDE_BETS, SIDE_BET_IDS, DEFAULT_SIDE_ACTIVE, sideBetInfo, type Card } from './rules';
import { LiveClient, savedDisplayName } from './live/liveClient';
import { initLiveUi } from './live/liveUi';
import { drawVrFriendsTab } from './live/liveVrPanel';
import { LIVE_SIDE_BETS, type LiveSideBetId } from './live/protocol';
import { cardAtlas, cardBackTexture, feltTexture, setFeltBrand, applyCardBackBrand, Board, buttonTexture, shadowTexture, desertSlateTexture, horizonTexture, loungeEnvironment, type ButtonStyle } from './textures';
import { Music, TRACKS, GENRES } from './music';
import { Sfx } from './audio';
import { GestureTracker, JOINT_NAMES, synthPose, analyzePose, type Joints, type HandSide, type GestureEvent, type SynthPose } from './handGestures';
import { Desert3CardGame, evaluate3 } from './modes/desert3Card';
import { evaluateDesert3Card, type D3CoachEval } from './modes/desert3CardCoach';
import { DesertHoldemGame, evaluateBest } from './modes/desertHoldem';
import { evaluateDesertHoldem, hChoiceLabel, type HCoachEval, type HChoice, type HStreet } from './modes/desertHoldemCoach';
import { GAME_MODE_KEY, modeInfo, parseGameMode, readyModes, type GameModeId } from './modes/gameModes';
import { Desert5StudGame, evaluate5 } from './modes/desert5Stud';
import { evaluateDesert5Stud, sChoiceLabel, type SCoachEval, type SChoice } from './modes/desert5StudCoach';
import { JacksOrBetterGame, classifyHand, VP_NAMES, payoutCoins, type VPRank as VPRankName } from './modes/jacksOrBetter';
import { evaluateJacksOrBetter, maskLabel, type VPCoachEval } from './modes/jacksOrBetterCoach';
import { DesertBlackjackGame, scoreHand, estimateBankrollGuide, BJ_EDUCATION_LABEL, BJ_EDUCATIONAL_NOTE, BJ_RULE_EXPLANATIONS, BJ_BANKROLL_NOTE, type BJPhase, type BJRules } from './modes/desertBlackjack';
import { evaluateDesertBlackjack, bjChoiceLabel, gradeCountQuiz, type BJCoachEval, type BJChoice, type CountQuizGrade } from './modes/desertBlackjackCoach';
import { RingReview } from './modes/ringReview';
import { MesaRingMode } from './modes/mesaRingUi';
import { loadTableConfig, loadBrandImage, allowedReadyModes, DEFAULT_API_BASE, type TableConfig } from './branding';
import { resolveLicense, licenseEnforced } from './license';
import { evaluateBet1, evaluateBet2, gradeDecision, emptyStats, recordDecision, accuracyPct, historyCsv, money2, cardText, type CoachEval, type CoachMode, type Choice, type DecisionRecord, type SessionStats } from './coach';

const BASE = import.meta.env.BASE_URL;
const $ = (id: string) => document.getElementById(id)!;
const SAVE_KEY = 'lir-bankroll-v1';

// ---------- layout (metres, world) ----------
// Table is rotated so the straight player edge faces +z. Felt: z +0.44 (player edge) .. -0.20 (dealer curve), top y 0.766.
// Ergonomics: the table top sits at real casino poker-table height (0.75 m). The model was built with the felt at
// 0.766 m; TABLE_DROP lowers the table top (felt, rail, body, cups) and shortens the pedestal so the foot stays on the floor.
const FELT_BASE = 0.766; // felt height as modelled
// VR table height presets (felt height in metres). MID is the default: comfortable seated poker height.
const TABLE_LEVELS = [0.71, 0.75, 0.766];
const TABLE_LEVEL_NAMES = ['LOW', 'MID', 'HIGH'];
let tableLevel = 1;
let FELT_Y = TABLE_LEVELS[tableLevel];
let TABLE_DROP = FELT_BASE - FELT_Y;
let CAM_DROP = TABLE_DROP;
const VR_SEAT_Z = 0.95; // was 0.62: ~33 cm further back from the front rail // phone/desktop cameras + look targets shift down by the same amount as the felt
// dealt cards tilt up toward the seated player (~10°) so ranks/suits read without leaning over them
const CARD_PITCH = THREE.MathUtils.degToRad(16); // ~16° toward the seated player, readable when sitting back in VR
const CARD_LIFT = 0.019; // half card length x sin(16°) + margin: low edge stays just above the felt // keeps the low edge just above the felt (no z-fighting)
const CIRCLES = [
  { x: -0.19, z: 0.29, label: '1' },
  { x: 0.0, z: 0.29, label: '2' },
  { x: 0.19, z: 0.29, label: '$' },
];
const CARD_W = 0.088, CARD_H = 0.123;
const PLAYER_SLOTS = [-0.125, 0, 0.125].map((x) => ({ x, z: 0.105 }));
const COMM_SLOTS = [-0.064, 0.064].map((x) => ({ x, z: -0.04 }));
const SHOE_POS = new THREE.Vector3(0.5, FELT_Y + 0.06, -0.1);

// ---------- multi-hand spot layout ----------
// 1 hand keeps the classic single-spot layout. 2 hands = left + right, 3 hands = left + center + right,
// each spot a compact copy of the 3 cards + 3 bet circles, angled to follow the curved player edge.
type SpotId = 'left' | 'center' | 'right';
interface SpotLayout { spot: SpotId; x: number; z: number; rot: number; scale: number }
function spotLayouts(n: number): SpotLayout[] {
  if (n === 1) return [{ spot: 'center', x: 0, z: 0, rot: 0, scale: 1.15 }];
  const side = (spot: SpotId, sgn: number): SpotLayout => ({ spot, x: sgn * 0.5, z: 0.035, rot: -sgn * 0.2, scale: 0.76 });
  if (n === 2) return [side('left', -1), side('right', 1)];
  return [side('left', -1), { spot: 'center', x: 0, z: -0.005, rot: 0, scale: 0.76 }, side('right', 1)];
}
// local spot coordinates (relative to the classic single layout) -> world
function spotPoint(L: SpotLayout, lx: number, lz: number) {
  const x = lx * L.scale, z = lz * L.scale;
  const c = Math.cos(L.rot), s = Math.sin(L.rot);
  return { x: L.x + x * c + z * s, z: L.z - x * s + z * c };
}
function layoutFor(spot: SpotId): SpotLayout {
  return spotLayouts(game.handCount).find((l) => l.spot === spot) ?? spotLayouts(game.handCount)[0];
}

// ---------- renderer / scene ----------
const canvas = $('scene') as HTMLCanvasElement;
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.0;
renderer.xr.enabled = true;
renderer.setClearAlpha(1); // opaque normally; MR passthrough drops it to 0

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x2a1430);
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(loungeEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.9;
pmrem.dispose();

const camera = new THREE.PerspectiveCamera(50, innerWidth / innerHeight, 0.05, 40);
const rig = new THREE.Group(); // desktop/phone look rig; in VR the headset drives the camera
rig.add(camera);
scene.add(rig);

// ---------- phone / desktop camera: seats, look, zoom, stand + walk (never used while presenting in WebXR) ----------
type SeatId = 'left' | 'center' | 'right';
type ViewMode = 'sit' | 'walk';
const FOCUS = new THREE.Vector3(0, 0.8 - CAM_DROP, 0.04);      // point on the felt the seated views look at
const TABLE_LOOK = new THREE.Vector3(0, 0.85 - CAM_DROP, 0.0); // what the standing view looks at
const STAND_Y = 1.68;
const STAND_POS = new THREE.Vector3(0, STAND_Y, 2.35); // standing behind the player side
const ROOM_LIMIT = 4.4;                              // walls are at +/-5
const ZOOM_MIN = -0.42, ZOOM_MAX = 1.1;              // seated dolly, metres (+ = further back)
const WALK_SPEED = 1.7;                              // m/s
const MOVE_MS = 450;

let viewMode: ViewMode = 'sit';
let seat: SeatId = 'center';
let yaw = 0, pitch = -0.42;          // rendered look
let yawT = 0, pitchT = -0.42;       // look target (damped toward)
let zoom = 0, zoomT = 0;            // seated dolly
let fov = 46, fovT = 46;            // walk zoom uses fov
const walkPos = STAND_POS.clone();
const curPos = new THREE.Vector3();  // rendered camera position

interface CamTween { t0: number; fromPos: THREE.Vector3; toPos: THREE.Vector3; fromYaw: number; toYaw: number; fromPitch: number; toPitch: number }
let camTween: CamTween | null = null;

const isPortrait = () => innerHeight > innerWidth;
const baseFov = () => (isPortrait() ? 64 : 46);
const clamp = THREE.MathUtils.clamp;
const wrapPi = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));
const easeInOut = (k: number) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);

function lookAngles(pos: THREE.Vector3, target: THREE.Vector3) {
  const dx = target.x - pos.x, dy = target.y - pos.y, dz = target.z - pos.z;
  return { yaw: Math.atan2(-dx, -dz), pitch: Math.atan2(dy, Math.hypot(dx, dz)) };
}

// 3 seated viewpoints along the straight player edge (+z), each looking at the cards
function seatBase(id: SeatId) {
  const p = isPortrait();
  const multi = game.handCount > 1;
  const side = multi ? 0.42 : 0.7;
  const x = id === 'left' ? -side : id === 'right' ? side : 0;
  // portrait + multi-hand: center seat steps back so all 3 spots fit the narrow view;
  // left/right seats move closer so the focused hand's 3D cards read bigger
  const back = p && multi && id === 'center' ? 0.8 : 0;
  const closer = p && multi && id !== 'center' ? 0.32 : 0;
  // camera drops with the table so phone/desktop framing stays exactly as before when the felt is lowered
  return new THREE.Vector3(x, 1.5 + back * 0.25 - closer * 0.3 - CAM_DROP, 1.5 + back - closer);
}
function seatedPos(id: SeatId, z: number) {
  const base = seatBase(id);
  const dir = base.clone().sub(FOCUS);
  const dist = dir.length();
  const d = clamp(dist + z, dist + ZOOM_MIN, dist + ZOOM_MAX);
  const pos = FOCUS.clone().add(dir.multiplyScalar(d / dist));
  pos.y = Math.max(pos.y, 1.08);
  if (pos.z < 0.8) pos.z = 0.8; // never slide into the table
  return pos;
}
// where each seat looks: with 2/3 hands, left/right seats look at their own spot; center sees the whole table
function seatTarget(id: SeatId) {
  if (game.handCount === 1 || id === 'center') return FOCUS;
  const L = spotLayouts(game.handCount).find((l) => l.spot === id);
  return L ? new THREE.Vector3(L.x * 0.8, 0.8 - CAM_DROP, 0.02) : FOCUS;
}
function seatAngles(id: SeatId) {
  const pos = seatedPos(id, 0);
  const a = lookAngles(pos, seatTarget(id));
  // portrait: aim a touch lower so the cards + bet circles sit in the open band between the HUD bars
  if (isPortrait()) a.pitch -= 0.005; // portrait: keep the board just under the seat pills
  if (isPortrait() && game.handCount > 1 && seat !== 'center') a.pitch += 0.2; // side seats sit closer: tilt up so the board drops below the seat pills
  else a.pitch += 0.035; // desktop: drop the board below the top HUD so its title is fully visible
  return a;
}

function applyCamera() {
  rig.position.copy(curPos);
  rig.rotation.set(0, yaw, 0);
  camera.rotation.set(pitch, 0, 0);
  if (camera.fov !== fov) { camera.fov = fov; camera.updateProjectionMatrix(); }
}

// glide smoothly (ease-in-out, ~450 ms) to a pose
function glideTo(toPos: THREE.Vector3, toYaw: number, toPitch: number) {
  camTween = { t0: performance.now(), fromPos: curPos.clone(), toPos: toPos.clone(), fromYaw: yaw, toYaw: yaw + wrapPi(toYaw - yaw), fromPitch: pitch, toPitch };
  yawT = toYaw; pitchT = toPitch;
}

function updateViewHud() {
  for (const b of document.querySelectorAll<HTMLButtonElement>('#viewbar [data-seat]')) {
    const on = viewMode === 'sit' && b.dataset.seat === seat;
    b.classList.toggle('sel', on);
    b.setAttribute('aria-pressed', String(on));
  }
  $('stand').hidden = viewMode === 'walk';
  $('sit').hidden = viewMode !== 'walk';
  $('stick').hidden = viewMode !== 'walk' || renderer.xr.isPresenting;
  document.body.classList.toggle('walk', viewMode === 'walk');
}

function sitAt(id: SeatId, instant = false) {
  viewMode = 'sit';
  seat = id;
  zoom = zoomT = 0;
  fov = fovT = baseFov();
  const a = seatAngles(id);
  const pos = seatedPos(id, 0);
  if (instant) { camTween = null; curPos.copy(pos); yaw = yawT = a.yaw; pitch = pitchT = a.pitch; applyCamera(); }
  else glideTo(pos, a.yaw, a.pitch);
  updateViewHud();
}

function standUp() {
  if (viewMode === 'walk') return;
  viewMode = 'walk';
  zoom = zoomT = 0;
  fov = fovT = baseFov();
  walkPos.copy(STAND_POS);
  const a = lookAngles(STAND_POS, TABLE_LOOK);
  glideTo(STAND_POS, a.yaw, a.pitch);
  updateViewHud();
}

// keep the walker inside the room and outside the table (half-moon footprint + margin)
function constrainWalk(p: THREE.Vector3) {
  p.x = clamp(p.x, -ROOM_LIMIT, ROOM_LIMIT);
  p.z = clamp(p.z, -ROOM_LIMIT, ROOM_LIMIT);
  const cz = -0.02, rx = 1.42, rz = 0.92;
  const nx = p.x / rx, nz = (p.z - cz) / rz;
  const d = Math.hypot(nx, nz);
  if (d < 1) {
    if (d < 1e-4) { p.z = cz + rz; return; }
    p.x = (nx / d) * rx;
    p.z = cz + (nz / d) * rz;
  }
}

const keys = new Set<string>();
const stick = { x: 0, y: 0 }; // x: right+, y: forward+
function walkInput() {
  let f = stick.y, s = stick.x;
  if (keys.has('w') || keys.has('arrowup')) f += 1;
  if (keys.has('s') || keys.has('arrowdown')) f -= 1;
  if (keys.has('d') || keys.has('arrowright')) s += 1;
  if (keys.has('a') || keys.has('arrowleft')) s -= 1;
  const len = Math.hypot(f, s);
  if (len > 1) { f /= len; s /= len; }
  return { f, s };
}

function updateView(dt: number) {
  if (renderer.xr.isPresenting || vrPreview) return;
  const now = performance.now();
  if (camTween) {
    const k = Math.min(1, (now - camTween.t0) / MOVE_MS);
    const e = easeInOut(k);
    curPos.lerpVectors(camTween.fromPos, camTween.toPos, e);
    yaw = camTween.fromYaw + (camTween.toYaw - camTween.fromYaw) * e;
    pitch = camTween.fromPitch + (camTween.toPitch - camTween.fromPitch) * e;
    if (k >= 1) { camTween = null; yaw = yawT; pitch = pitchT; }
  } else {
    const damp = 1 - Math.exp(-dt * 16);
    yaw += wrapPi(yawT - yaw) * damp;
    pitch += (pitchT - pitch) * damp;
    if (viewMode === 'walk') {
      const { f, s } = walkInput();
      if (f || s) {
        const sy = Math.sin(yaw), cy = Math.cos(yaw);
        // forward = (-sin yaw, -cos yaw), right = (cos yaw, -sin yaw)
        walkPos.x += (-sy * f + cy * s) * WALK_SPEED * dt;
        walkPos.z += (-cy * f - sy * s) * WALK_SPEED * dt;
        constrainWalk(walkPos);
      }
      walkPos.y = STAND_Y;
      curPos.copy(walkPos);
    } else {
      zoom += (zoomT - zoom) * damp;
      curPos.copy(seatedPos(seat, zoom));
    }
  }
  fov += (fovT - fov) * (1 - Math.exp(-dt * 12));
  if (Math.abs(fovT - fov) < 0.01) fov = fovT;
  curPos.y = Math.max(curPos.y, 0.6); // never under the floor
  applyCamera();
}


// seated phone/desktop: glide to the seat of the hand being decided; showdown returns to the center overview
function followDecision() {
  if (renderer.xr.isPresenting || viewMode !== 'sit') return;
  if (!isPortrait()) return; // desktop is wide enough to keep the overview; phone portrait follows the active hand
  const deciding = game.phase === 'decision1' || game.phase === 'decision2';
  if (deciding && game.current && !manualSeat) {
    const target = game.current.spot as SeatId;
    if (seat !== target || zoom !== 0) sitAt(target);
  } else if (game.phase === 'showdown' && game.spots.length > 1 && seat !== 'center') {
    sitAt('center');
  }
}

// resize / orientation change: keep the current seat or walking spot, just refit fov + framing
function placeCamera() {
  camera.aspect = innerWidth / innerHeight;
  if (renderer.xr.isPresenting) { camera.updateProjectionMatrix(); return; }
  fov = fovT = baseFov();
  camera.updateProjectionMatrix();
  if (viewMode === 'sit') sitAt(seat, true); else { camTween = null; curPos.copy(walkPos); applyCamera(); }
}

scene.add(new THREE.HemisphereLight(0xffe2c0, 0x1a1410, 0.55));
const key = new THREE.DirectionalLight(0xffd9a8, 1.6);
key.position.set(0.6, 3, 1.2);
scene.add(key);
const rim = new THREE.DirectionalLight(0x8fa8ff, 0.35);
rim.position.set(-2, 2, -2);
scene.add(rim);

// ---------- Arizona desert twilight lounge (open-air terrace) ----------
const skyUniforms = { uTime: { value: 0 } };
let skyMesh: THREE.Mesh | null = null;
let desertRoom: THREE.Group | null = null;
function buildSky() {
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, uniforms: skyUniforms,
    vertexShader: 'varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `
      varying vec3 vDir; uniform float uTime;
      float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      void main(){
        vec3 d = normalize(vDir);
        float h = d.y;
        vec3 zenith = vec3(0.07, 0.05, 0.24);
        vec3 violet = vec3(0.30, 0.13, 0.42);
        vec3 magenta = vec3(0.70, 0.27, 0.42);
        vec3 terra = vec3(0.93, 0.42, 0.20);
        vec3 gold = vec3(1.00, 0.74, 0.36);
        vec3 below = vec3(0.36, 0.16, 0.14);
        vec3 col = mix(below, gold, smoothstep(-0.18, -0.01, h));
        col = mix(col, terra, smoothstep(0.0, 0.07, h));
        col = mix(col, magenta, smoothstep(0.06, 0.20, h));
        col = mix(col, violet, smoothstep(0.18, 0.42, h));
        col = mix(col, zenith, smoothstep(0.40, 0.90, h));
        float sun = pow(max(dot(d, normalize(vec3(0.25, 0.02, -1.0))), 0.0), 6.0);
        col += vec3(1.0, 0.62, 0.28) * sun * 0.55 * (1.0 - smoothstep(0.0, 0.35, h));
        if (h > 0.30) {
          vec2 uv = vec2(atan(d.x, d.z), asin(clamp(d.y, -1.0, 1.0))) * 60.0;
          vec2 cell = floor(uv);
          float n = hash(cell);
          vec2 f = fract(uv) - 0.5;
          float star = step(0.975, n) * smoothstep(0.22, 0.0, length(f));
          float tw = 0.65 + 0.35 * sin(uTime * 1.7 + n * 40.0);
          col += vec3(1.0, 0.95, 0.85) * star * tw * smoothstep(0.30, 0.62, h);
        }
        gl_FragColor = vec4(col, 1.0);
        #include <colorspace_fragment>
      }`,
  });
  const sky = new THREE.Mesh(new THREE.SphereGeometry(36, 40, 24), mat);
  skyMesh = sky;
  sky.renderOrder = -10;
  sky.frustumCulled = false;
  scene.add(sky);
}

function buildRoom() {
  buildSky();
  const room = new THREE.Group();
  desertRoom = room;
  const ground = new THREE.Mesh(new THREE.CircleGeometry(35, 48), new THREE.MeshStandardMaterial({ color: 0x3a221c, roughness: 1 }));
  ground.rotation.x = -Math.PI / 2; ground.position.y = -0.04;
  room.add(ground);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(12.4, 12.4), new THREE.MeshStandardMaterial({ map: desertSlateTexture(), color: 0x3a3432, roughness: 0.5, metalness: 0.05 }));
  floor.rotation.x = -Math.PI / 2;
  room.add(floor);

  // horizon ring: mesas, buttes, saguaros
  const horizon = new THREE.Mesh(new THREE.CylinderGeometry(27, 27, 7, 72, 1, true), new THREE.MeshBasicMaterial({ map: horizonTexture(), transparent: true, depthWrite: false, side: THREE.BackSide }));
  horizon.position.y = 2.9;
  room.add(horizon);

  const adobe = new THREE.MeshStandardMaterial({ color: 0xb06a45, roughness: 0.92 });
  const adobeDark = new THREE.MeshStandardMaterial({ color: 0x8a4e33, roughness: 0.92 });
  const copper = new THREE.MeshStandardMaterial({ color: 0xc47a45, metalness: 0.85, roughness: 0.34 });
  const glowMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.0, 0.66, 0.32).multiplyScalar(2.4) });
  const timber = new THREE.MeshStandardMaterial({ color: 0x4a2c1c, roughness: 0.7 });
  const merge = (list: THREE.BufferGeometry[], mat: THREE.Material) => { if (list.length) room.add(new THREE.Mesh(mergeGeometries(list)!, mat)); };

  // low adobe terrace walls with hammered-copper caps + warm edge lighting at the floor line
  const walls: THREE.BufferGeometry[] = [], caps: THREE.BufferGeometry[] = [], edges: THREE.BufferGeometry[] = [];
  const wallH = 0.72, half = 6.0;
  const wallSeg = (len: number, x: number, z: number, alongX: boolean) => {
    const w = new THREE.BoxGeometry(alongX ? len : 0.32, wallH, alongX ? 0.32 : len); w.translate(x, wallH / 2, z); walls.push(w);
    const c = new THREE.BoxGeometry(alongX ? len + 0.06 : 0.42, 0.07, alongX ? 0.42 : len + 0.06); c.translate(x, wallH + 0.035, z); caps.push(c);
    const e = new THREE.PlaneGeometry(len, 0.05);
    if (alongX) { if (z > 0) e.rotateY(Math.PI); e.translate(x, 0.035, z + (z < 0 ? 0.17 : -0.17)); }
    else { e.rotateY(x < 0 ? Math.PI / 2 : -Math.PI / 2); e.translate(x + (x < 0 ? 0.17 : -0.17), 0.035, z); }
    edges.push(e);
  };
  wallSeg(12.3, 0, -half, true); wallSeg(12.3, 0, half, true);
  wallSeg(12.3, -half, 0, false); wallSeg(12.3, half, 0, false);
  merge(walls, adobe);
  merge(caps, copper);
  merge(edges, new THREE.MeshBasicMaterial({ color: new THREE.Color(1.0, 0.55, 0.28).multiplyScalar(1.6), side: THREE.DoubleSide }));

  // adobe arched side pillars with copper bands
  const pillars: THREE.BufferGeometry[] = [], bands: THREE.BufferGeometry[] = [], arches: THREE.BufferGeometry[] = [];
  const pillarAt = (x: number, z: number) => {
    const p = new THREE.BoxGeometry(0.46, 2.9, 0.46); p.translate(x, 1.45, z); pillars.push(p);
    const b = new THREE.BoxGeometry(0.54, 0.09, 0.54); b.translate(x, 2.55, z); bands.push(b);
    const b2 = new THREE.BoxGeometry(0.56, 0.12, 0.56); b2.translate(x, 0.06, z); bands.push(b2);
  };
  for (const x of [-5.6, 5.6]) for (const z of [-4.2, -1.0, 2.2]) pillarAt(x, z);
  for (const x of [-2.8, 2.8]) pillarAt(x, -5.6);
  const arch = (x: number, z0: number, z1: number) => {
    const r = (z1 - z0) / 2;
    const a = new THREE.TorusGeometry(r, 0.13, 8, 24, Math.PI);
    a.rotateY(Math.PI / 2);
    a.translate(x, 2.9, (z0 + z1) / 2);
    arches.push(a);
  };
  for (const x of [-5.6, 5.6]) { arch(x, -4.2, -1.0); arch(x, -1.0, 2.2); }
  merge(pillars, adobeDark);
  merge(arches, adobeDark);
  merge(bands, copper);

  // overhead timber beams (open sky between them) + hanging desert lanterns
  const beams: THREE.BufferGeometry[] = [], lanterns: THREE.BufferGeometry[] = [], lanternGlow: THREE.BufferGeometry[] = [], cords: THREE.BufferGeometry[] = [];
  for (const z of [-4.2, -1.0, 2.2]) {
    const b = new THREE.BoxGeometry(11.7, 0.16, 0.2); b.translate(0, 2.98, z); beams.push(b);
  }
  const lantern = (x: number, y: number, z: number, top: number) => {
    const body = new THREE.CylinderGeometry(0.11, 0.15, 0.3, 8); body.translate(x, y, z); lanterns.push(body);
    const cap = new THREE.ConeGeometry(0.17, 0.1, 8); cap.translate(x, y + 0.2, z); lanterns.push(cap);
    const g = new THREE.CylinderGeometry(0.085, 0.11, 0.2, 8); g.translate(x, y - 0.02, z); lanternGlow.push(g);
    const cd = new THREE.CylinderGeometry(0.006, 0.006, Math.max(0.05, top - y - 0.25), 5); cd.translate(x, (top + y + 0.25) / 2, z); cords.push(cd);
  };
  lantern(-2.4, 2.35, -1.0, 2.98); lantern(2.4, 2.35, -1.0, 2.98);
  lantern(-3.6, 2.3, 2.2, 2.98); lantern(3.6, 2.3, 2.2, 2.98);
  merge(beams, timber);
  merge(lanterns, copper);
  merge(cords, new THREE.MeshStandardMaterial({ color: 0x1a100c }));
  merge(lanternGlow, glowMat);

  // pendant over the table, copper shade
  const pend = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.34, 0.18, 32, 1, true), new THREE.MeshStandardMaterial({ color: 0xb56c3c, metalness: 0.8, roughness: 0.36, side: THREE.DoubleSide }));
  pend.position.set(0, 2.55, -0.05);
  room.add(pend);
  const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.45, 6), new THREE.MeshStandardMaterial({ color: 0x1a100c }));
  cord.position.set(0, 2.86, -0.05);
  room.add(cord);
  const beamC = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.16, 3.4), timber);
  beamC.position.set(0, 2.98, -1.6);
  room.add(beamC);
  const bulb = new THREE.Mesh(new THREE.CircleGeometry(0.3, 24), new THREE.MeshBasicMaterial({ color: new THREE.Color(1, 0.78, 0.48).multiplyScalar(2) }));
  bulb.rotation.x = Math.PI / 2; bulb.position.set(0, 2.47, -0.05);
  room.add(bulb);

  // desert accents: potted saguaros + agaves in terracotta planters, copper fire bowls with warm glow
  const pots: THREE.BufferGeometry[] = [], cactus: THREE.BufferGeometry[] = [], agave: THREE.BufferGeometry[] = [], bowls: THREE.BufferGeometry[] = [], fire: THREE.BufferGeometry[] = [];
  const pot = (x: number, z: number, r = 0.34) => {
    const p = new THREE.CylinderGeometry(r, r * 0.72, 0.62, 14); p.translate(x, 0.31, z); pots.push(p);
    const rim = new THREE.CylinderGeometry(r * 1.08, r * 1.08, 0.08, 14); rim.translate(x, 0.6, z); pots.push(rim);
  };
  const saguaro = (x: number, z: number, s = 1) => {
    pot(x, z);
    const trunk = new THREE.CylinderGeometry(0.11 * s, 0.13 * s, 1.7 * s, 10); trunk.translate(x, 0.6 + 0.85 * s, z); cactus.push(trunk);
    const top = new THREE.SphereGeometry(0.11 * s, 10, 6); top.translate(x, 0.6 + 1.7 * s, z); cactus.push(top);
    const arm = (sgn: number, y: number, len: number) => {
      const h = new THREE.CylinderGeometry(0.07 * s, 0.07 * s, 0.34 * s, 8); h.rotateZ(Math.PI / 2); h.translate(x + sgn * 0.26 * s, 0.6 + y * s, z); cactus.push(h);
      const v = new THREE.CylinderGeometry(0.065 * s, 0.075 * s, len * s, 8); v.translate(x + sgn * 0.4 * s, 0.6 + (y + len / 2) * s, z); cactus.push(v);
      const t = new THREE.SphereGeometry(0.065 * s, 8, 5); t.translate(x + sgn * 0.4 * s, 0.6 + (y + len) * s, z); cactus.push(t);
    };
    arm(-1, 0.62, 0.5); arm(1, 0.9, 0.42);
  };
  const agavePlant = (x: number, z: number) => {
    pot(x, z, 0.3);
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * Math.PI * 2;
      const leaf = new THREE.ConeGeometry(0.07, 0.62, 5);
      leaf.translate(0, 0.31, 0);
      leaf.rotateZ(0.75);
      leaf.rotateY(a);
      leaf.translate(x, 0.62, z);
      agave.push(leaf);
    }
  };
  const fireBowl = (x: number, z: number) => {
    const stand = new THREE.CylinderGeometry(0.08, 0.2, 0.7, 10); stand.translate(x, 0.35, z); bowls.push(stand);
    const bowl = new THREE.CylinderGeometry(0.42, 0.22, 0.22, 18, 1, true); bowl.translate(x, 0.8, z); bowls.push(bowl);
    const f = new THREE.SphereGeometry(0.3, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2); f.scale(1, 0.55, 1); f.translate(x, 0.86, z); fire.push(f);
  };
  saguaro(-4.3, -3.9, 1.0);
  saguaro(4.3, -3.9, 0.9);
  agavePlant(-4.6, 2.6);
  agavePlant(4.6, 2.6);
  fireBowl(-3.0, -4.6);
  fireBowl(3.0, -4.6);
  merge(pots, new THREE.MeshStandardMaterial({ color: 0xb5613a, roughness: 0.85 }));
  merge(cactus, new THREE.MeshStandardMaterial({ color: 0x3f7a4a, roughness: 0.8 }));
  merge(agave, new THREE.MeshStandardMaterial({ color: 0x6f9a8a, roughness: 0.75, side: THREE.DoubleSide }));
  merge(bowls, copper);
  merge(fire, new THREE.MeshBasicMaterial({ color: new THREE.Color(1.0, 0.55, 0.18).multiplyScalar(2.6) }));
  scene.add(room);
}
buildRoom();

// soft contact shadow under the pedestal
const shadow = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 1.7), new THREE.MeshBasicMaterial({ color: 0x000000, alphaMap: shadowTexture(), transparent: true, opacity: 0.7, depthWrite: false }));
shadow.rotation.x = -Math.PI / 2;
shadow.position.set(0, 0.003, 0.05);
scene.add(shadow);

// ---------- models ----------
const loader = new GLTFLoader();
const loadGlb = (url: string) => new Promise<THREE.Group>((res, rej) => loader.load(url, (g) => res(g.scene), undefined, rej));
const modelsLoaded: Record<string, boolean> = {};
const bootNotes: string[] = [];
let bootFinished = false;
let bootSetupStarted = false;
let releaseModelWait: () => void = () => {};
const modelWaitReleased = new Promise<void>((resolve) => { releaseModelWait = resolve; });

function tuneMaterials(root: THREE.Object3D) {
  root.traverse((o) => {
    const m = o as THREE.Mesh;
    if (!m.isMesh) return;
    const mat = m.material as THREE.MeshStandardMaterial;
    if (mat.name === 'felt') { mat.roughness = 0.95; mat.envMapIntensity = 0.35; mat.color.set('#0f5959'); }
    if (mat.name === 'brass') { mat.color.set('#c8804a'); mat.roughness = 0.36; }
    if (mat.name === 'walnut') { mat.color.set('#4a2416'); }
    if (mat.name === 'leather') { mat.color.set('#2a1a14'); }
    if (mat.name === 'cards') { mat.color.set('#b8502f'); }
    if (mat.name === 'leather') { mat.roughness = 0.5; }
    if (mat.name === 'shade') { mat.emissiveIntensity = 1.4; }
  });
}

// lower the table top by TABLE_DROP; the pedestal column shrinks from its top so the base/foot stay on the floor
let tableModel: THREE.Object3D | null = null;
let trayProp: THREE.Object3D | null = null, shoeProp: THREE.Object3D | null = null;
let columnBase: { bottom: number; h: number; scaleY: number; posY: number } | null = null;
function lowerTableTop(table: THREE.Object3D) {
  tableModel = table;
  const col = table.getObjectByName('column');
  if (col) {
    const box = new THREE.Box3().setFromObject(col);
    columnBase = { bottom: box.min.y, h: box.max.y - box.min.y, scaleY: col.scale.y, posY: col.position.y };
  }
  applyTableDrop();
}
function applyTableDrop() {
  if (!tableModel) return;
  for (const name of ['felt', 'rail', 'body', 'band', 'cups', 'collar']) {
    const o = tableModel.getObjectByName(name);
    if (o) o.position.y = -TABLE_DROP;
  }
  const col = tableModel.getObjectByName('column');
  if (col && columnBase) {
    const k = (columnBase.h - TABLE_DROP) / columnBase.h;
    col.scale.y = columnBase.scaleY * k;
    col.position.y = columnBase.posY + columnBase.bottom * (1 - k); // keep the column bottom where it was
  }
  tableModel.updateMatrixWorld(true);
}

// simple stand-in table used when the .glb models fail or take too long, so the game still opens
let fallbackTableInScene = false;
function buildFallbackModels() {
  if (tableModel) return; // real or fallback models are already in the scene

  const table = new THREE.Group();
  table.name = 'fallback-table';
  const felt = new THREE.Mesh(new THREE.CylinderGeometry(0.86, 0.86, 0.02, 48), new THREE.MeshStandardMaterial({ color: '#0f5959', roughness: 0.95 }));
  felt.name = 'felt'; felt.scale.z = 0.64 / 0.86; felt.position.y = FELT_Y - 0.012;
  const rail = new THREE.Mesh(new THREE.TorusGeometry(0.9, 0.06, 12, 48), new THREE.MeshStandardMaterial({ color: '#4a2416', roughness: 0.5 }));
  rail.name = 'rail'; rail.rotation.x = Math.PI / 2; rail.scale.y = 0.7; rail.position.y = FELT_Y;
  const column = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.2, Math.max(0.2, FELT_Y - 0.04), 20), new THREE.MeshStandardMaterial({ color: '#2a1a14', roughness: 0.6 }));
  column.name = 'column'; column.position.y = Math.max(0.2, FELT_Y - 0.04) / 2;
  table.add(felt, rail, column);
  tableModel = table;
  fallbackTableInScene = true;
  scene.add(table);
  const tray = new THREE.Group(); tray.name = 'tray';
  const shoe = new THREE.Group(); shoe.name = 'shoe';
  trayProp = tray; shoeProp = shoe;
}

async function loadModels() {
  let table: THREE.Group, props: THREE.Group;
  try {
    const modelLoad = Promise.all([loadGlb(BASE + 'models/poker-table.glb'), loadGlb(BASE + 'models/casino-props.glb')]);
    const loaded = await Promise.race([modelLoad, modelWaitReleased.then(() => null)]);
    if (!loaded) {
      // watchdog gave up waiting: open the fallback table now, and keep loading in the background so late models can swap in
      bootNotes.push('models: still loading');
      buildFallbackModels();
      void modelLoad.then(([t, p]) => {
        applyLoadedModels(t, p);
        if (bootFinished && !fallbackTableInScene && !bootNotes.some((n) => n !== 'loading took too long')) {
          const n = document.getElementById('boot-note'); if (n) n.hidden = true;
        }
      }).catch(() => { /* keep the fallback table */ });
      return;
    }
    [table, props] = loaded;
  } catch (e) {
    console.warn('table models unavailable, using simple fallback table', e);
    bootNotes.push('models: ' + ((e as any)?.message ?? e));
    buildFallbackModels();
    return;
  }
  applyLoadedModels(table, props);
}

function applyLoadedModels(table: THREE.Group, props: THREE.Group) {
  if (fallbackTableInScene && tableModel) {
    // the boot watchdog already opened the fallback table; swap in the real models now that they arrived
    scene.remove(tableModel);
    fallbackTableInScene = false;
    tableModel = null;
    for (let i = bootNotes.length - 1; i >= 0; i--) if (/^models: /.test(bootNotes[i]) || bootNotes[i] === 'loading took too long') bootNotes.splice(i, 1);
  } else if (tableModel) {
    return; // already applied
  }
  modelsLoaded['poker-table.glb'] = true;
  modelsLoaded['casino-props.glb'] = true;
  tuneMaterials(table); tuneMaterials(props);
  table.rotation.y = Math.PI; // straight edge toward the player (+z)
  lowerTableTop(table);
  scene.add(table);

  const tray = props.getObjectByName('tray')!;
  const shoe = props.getObjectByName('shoe')!;
  trayProp = tray; shoeProp = shoe;
  const lamp = props.getObjectByName('lamp')!;
  // tray + shoe sit on the felt near the dealer curve
  tray.position.set(-0.5, FELT_Y, -0.06);
  tray.rotation.y = 0.35;
  tray.scale.setScalar(0.62);
  shoe.position.set(0.37, FELT_Y, -0.24); // pushed toward the left dealer corner (table is rotated), clear of the left spot's BET 1
  shoe.rotation.y = Math.PI + 0.3; // mouth toward the player
  scene.add(tray, shoe);
  for (const x of [-2.3, 2.3]) {
    const l = lamp.clone(true);
    l.position.set(x + 1.2, 0, -1.9); // lamp modelled at x=-1.2
    scene.add(l);
  }
}

// felt markings overlay (redrawn when the hand count changes)
// Half-moon overlay matching the felt silhouette (model felt: rx 0.86, ry 0.64, straight edge y 0.44).
// Slightly inset so the painted felt + trim never poke past the wooden rail or the end caps.
function halfMoonFeltGeometry() {
  const rx = 0.852, ry = 0.630, y0 = 0.434;
  const shape = new THREE.Shape();
  // local XY before rotation.x = -PI/2: local y = -world z, and world z = model y
  shape.moveTo(-rx, -y0);
  shape.lineTo(rx, -y0);
  const steps = 72;
  for (let i = 1; i <= steps; i++) {
    const th = (Math.PI * i) / steps;
    shape.lineTo(rx * Math.cos(th), -(y0 - ry * Math.sin(th)));
  }
  shape.closePath();
  const geo = new THREE.ShapeGeometry(shape);
  const pos = geo.attributes.position;
  const uv = new Float32Array(pos.count * 2);
  for (let i = 0; i < pos.count; i++) {
    uv[i * 2] = (pos.getX(i) + 0.9) / 1.8;
    uv[i * 2 + 1] = (pos.getY(i) + 0.46) / 0.92;
  }
  geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  return geo;
}
const feltMarks = new THREE.Mesh(
  halfMoonFeltGeometry(),
  new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }),
);
feltMarks.rotation.x = -Math.PI / 2;
feltMarks.position.set(0, FELT_Y + 0.0012, 0);
feltMarks.renderOrder = 1;
scene.add(feltMarks);
let feltCount = 0;
let liveFeltLayout = false;
function drawFeltMarks(n: number) {
  if (isD3()) n = 100; // desert 3-card felt layout (ante / play / cactus circles + dealer slots)
  if (isDH()) n = 101; // desert hold'em felt layout (ante / blind / play / trips circles + 9 card slots)
  if (isDS()) n = 102; // desert 5-card stud felt layout (ante / raise / bonus circles + 10 card slots)
  if (isVP()) n = 103; // jacks or better felt layout (bet circle + 5 card slots)
  if (isBJ()) n = 104; // desert blackjack felt layout (bet / pairs circles + card fans)
  if (isRing()) n = 105; // mesa ring hold'em felt layout
  const liveLayout = n === 1 && liveFeltLayout;
  const feltKey = liveLayout ? -2 : n;
  if (feltCount === feltKey) return;
  feltCount = feltKey;
  if (n === 100) { drawDesertFelt(); return; }
  if (n === 101) { drawHoldemFelt(); return; }
  if (n === 102) { drawStudFelt(); return; }
  if (n === 103) { drawVpFelt(); return; }
  if (n === 104) { drawBjFelt(); return; }
  if (n === 105) { drawRingFelt(); return; }
  const circles: { x: number; z: number; label: string }[] = [];
  const slots: { x: number; z: number; w: number; h: number }[] = [];
  for (const L of spotLayouts(n)) {
    for (const c of CIRCLES) circles.push({ ...spotPoint(L, c.x, c.z), label: c.label });
    if (!liveLayout) for (const p of PLAYER_SLOTS) slots.push({ ...spotPoint(L, p.x, p.z), w: (CARD_W + 0.012) * L.scale, h: (CARD_H + 0.012) * L.scale });
  }
  const cs = n === 1 ? 1.1 : 0.95;
  if (liveLayout) {
    for (const p of [...livePlayerPoses(), ...liveCommunityPoses()]) slots.push({ x: p.x, z: p.z, w: (CARD_W + 0.012) * p.scale, h: (CARD_H + 0.012) * p.scale });
  } else {
    for (const p of COMM_SLOTS) slots.push({ x: p.x * cs, z: p.z, w: (CARD_W + 0.012) * cs, h: (CARD_H + 0.012) * cs });
  }
  const mat = feltMarks.material as THREE.MeshBasicMaterial;
  mat.map?.dispose();
  mat.map = feltTexture(circles, slots, 0, liveLayout);
  mat.needsUpdate = true;
}

// ---------- cards ----------
const atlas = cardAtlas();
const backTex = cardBackTexture();
const frontMat = new THREE.MeshStandardMaterial({ map: atlas.texture, roughness: 0.55 });
const backMat = new THREE.MeshStandardMaterial({ map: backTex, roughness: 0.55 });
const edgeMat = new THREE.MeshStandardMaterial({ color: 0xf4f1ea, roughness: 0.6 });

class CardView {
  root = new THREE.Group();   // position on table
  flip = new THREE.Group();   // rotation for flipping
  front: THREE.Mesh;
  lift = 0;
  faceUp = false;
  card: Card | null = null;
  constructor() {
    const geo = new THREE.PlaneGeometry(CARD_W, CARD_H);
    this.front = new THREE.Mesh(geo, frontMat);
    this.front.rotation.x = -Math.PI / 2;
    this.front.position.y = 0.0008;
    const back = new THREE.Mesh(geo, backMat);
    back.rotation.x = Math.PI / 2;
    back.position.y = -0.0008;
    const edge = new THREE.Mesh(new THREE.BoxGeometry(CARD_W - 0.001, 0.0012, CARD_H - 0.001), edgeMat);
    this.flip.add(this.front, back, edge);
    this.flip.rotation.x = CARD_PITCH; // tilt the face up toward the player seat
    this.root.add(this.flip);
    this.root.visible = false;
    scene.add(this.root);
  }
  setCard(card: Card) {
    this.card = card;
    const [u, v] = atlas.uv(card);
    const g = this.front.geometry;
    if (!g.userData.own) { this.front.geometry = g.clone(); this.front.geometry.userData.own = true; }
    const uv = this.front.geometry.attributes.uv as THREE.BufferAttribute;
    // PlaneGeometry uv order: (0,1) (1,1) (0,0) (1,0)
    const corners = [[0, 1], [1, 1], [0, 0], [1, 0]];
    corners.forEach(([cu, cv], i) => uv.setXY(i, u + cu / 13, v + cv / 4));
    uv.needsUpdate = true;
  }
  setFaceUp(up: boolean) { this.faceUp = up; this.flip.rotation.z = up ? 0 : Math.PI; }
}


// ---------- chips (instanced, shared by all spots) ----------
const CHIP_COLORS: Record<number, number> = { 5: 0xc8202a, 25: 0x1f8f4e, 100: 0x1b1b20 };
const MAX_CHIPS = 40;
const chipMesh = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.02, 0.02, 0.0034, 24), new THREE.MeshStandardMaterial({ roughness: 0.4 }), MAX_CHIPS);
const chipStripe = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.0205, 0.0205, 0.0012, 24), new THREE.MeshStandardMaterial({ color: 0xf3efe4, roughness: 0.5 }), MAX_CHIPS);
chipMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
chipStripe.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
chipMesh.frustumCulled = false; chipStripe.frustumCulled = false;
scene.add(chipMesh, chipStripe);
const chipLabels: THREE.Sprite[] = [];
function labelSprite(w = 128, h = 64): THREE.Sprite {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthTest: false }));
  s.scale.set(0.06, 0.03, 1);
  s.userData.canvas = c;
  s.renderOrder = 5;
  scene.add(s);
  return s;
}
function setLabel(s: THREE.Sprite, text: string) {
  const c = s.userData.canvas as HTMLCanvasElement;
  if (s.userData.text === text) return;
  s.userData.text = text;
  const ctx = c.getContext('2d')!;
  ctx.clearRect(0, 0, 128, 64);
  ctx.fillStyle = 'rgba(10,8,6,0.85)';
  ctx.beginPath(); ctx.roundRect(2, 2, 124, 60, 14); ctx.fill();
  ctx.fillStyle = '#ffe9b0'; ctx.font = 'bold 40px Arial'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(text, 64, 34);
  (s.material.map as THREE.Texture).needsUpdate = true;
}
const SPOTS: SpotId[] = ['left', 'center', 'right'];
for (let i = 0; i < 9; i++) chipLabels.push(labelSprite());

// chip animation state: per spot x circle, 0 hidden, 1 shown; slide back toward player when pulled
const chipAnim: Record<string, number[]> = { left: [0, 0, 0], center: [0, 0, 0], right: [0, 0, 0] };
const chipTarget: Record<string, number[]> = { left: [0, 0, 0], center: [0, 0, 0], right: [0, 0, 0] };


function updateDesertChips() {
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const sc = new THREE.Vector3(1, 1, 1);
  const pos = new THREE.Vector3();
  const col = new THREE.Color();
  let n = 0;
  const perStack = d3.unit === 5 ? 2 : d3.unit === 25 ? 3 : 4;
  const L = desertCenter();
  const showAnte = d3.phase === 'decision' || (d3.phase === 'showdown' && !d3.folded);
  const showPlay = d3.phase === 'showdown' && !d3.folded && d3.play > 0;
  const showCactus = d3.cactus > 0 && (d3.phase === 'decision' || (d3.phase === 'showdown' && !d3.folded));
  const flags = [showAnte, showPlay, showCactus];
  for (let i = 0; i < 9; i++) chipLabels[i].visible = false;
  for (let i = 0; i < 3; i++) {
    const lbl = chipLabels[i];
    if (!flags[i]) { lbl.visible = false; continue; }
    const c = CIRCLES[i];
    const pt = spotPoint(L, c.x, c.z);
    q.identity();
    for (let k = 0; k < perStack; k++) {
      const y = FELT_Y + 0.0018 + k * 0.0036;
      m.compose(pos.set(pt.x, y, pt.z), q, sc);
      chipMesh.setMatrixAt(n, m);
      chipMesh.setColorAt(n, col.setHex(CHIP_COLORS[d3.unit] ?? 0x1f8f4e));
      m.compose(pos.set(pt.x, y + 0.0006, pt.z), q, sc);
      chipStripe.setMatrixAt(n, m);
      n++;
    }
    lbl.visible = true;
    lbl.scale.set(0.06, 0.03, 1);
    lbl.position.set(pt.x, FELT_Y + 0.035 + perStack * 0.0036, pt.z);
    setLabel(lbl, money(d3.unit));
  }
  chipMesh.count = n; chipStripe.count = n;
  chipMesh.instanceMatrix.needsUpdate = true; chipStripe.instanceMatrix.needsUpdate = true;
  if (chipMesh.instanceColor) chipMesh.instanceColor.needsUpdate = true;
}

function updateChips() {
  if (isBJ()) { updateBjChips(); return; }
  if (isVP()) { updateVpChips(); return; }
  if (isDS()) { updateStudChips(); return; }
  if (isDH()) { updateHoldemChips(); return; }
  if (isD3()) { updateDesertChips(); return; }
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const sc = new THREE.Vector3();
  const pos = new THREE.Vector3();
  const col = new THREE.Color();
  let n = 0;
  const perStack = game.unit === 5 ? 2 : game.unit === 25 ? 3 : 4;
  let li = 0;
  for (const spot of SPOTS) {
    const st = game.spots.find((s) => s.spot === spot);
    const L = layoutFor(spot);
    for (let i = 0; i < 3; i++) {
      const lbl = chipLabels[li++];
      const a = chipAnim[spot][i];
      if (a <= 0.001 || !st) { lbl.visible = false; continue; }
      const pulled = game.phase !== 'betting' && !st.bets[i];
      const c = CIRCLES[i];
      const p = spotPoint(L, c.x, c.z + (pulled ? (1 - a) * 0.25 : 0));
      q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), L.rot);
      sc.setScalar(L.scale);
      for (let k = 0; k < perStack; k++) {
        const y = FELT_Y + 0.0018 + k * 0.0036 * L.scale;
        m.compose(pos.set(p.x, y, p.z), q, sc);
        chipMesh.setMatrixAt(n, m);
        chipMesh.setColorAt(n, col.setHex(CHIP_COLORS[game.unit]));
        m.compose(pos.set(p.x, y + 0.0006, p.z), q, sc);
        chipStripe.setMatrixAt(n, m);
        n++;
      }
      lbl.visible = true;
      lbl.scale.set(0.06 * L.scale, 0.03 * L.scale, 1);
      lbl.position.set(p.x, FELT_Y + (0.035 + perStack * 0.0036) * L.scale, p.z);
      setLabel(lbl, pulled ? 'back' : money(game.unit));
    }
  }
  chipMesh.count = n; chipStripe.count = n;
  chipMesh.instanceMatrix.needsUpdate = true; chipStripe.instanceMatrix.needsUpdate = true;
  if (chipMesh.instanceColor) chipMesh.instanceColor.needsUpdate = true;
}

// ---------- active-hand highlight + result badges ----------
function ringTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const ctx = c.getContext('2d')!;
  ctx.strokeStyle = 'rgba(255, 214, 110, 0.95)'; ctx.lineWidth = 12;
  ctx.shadowColor = '#ffcf5a'; ctx.shadowBlur = 22;
  ctx.beginPath(); ctx.roundRect(18, 18, 220, 220, 40); ctx.stroke();
  ctx.stroke();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
const highlightRings: Record<string, THREE.Mesh> = {};
const ringTex = ringTexture();
for (const spot of SPOTS) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.56), new THREE.MeshBasicMaterial({ map: ringTex, transparent: true, depthWrite: false }));
  m.rotation.x = -Math.PI / 2;
  m.visible = false;
  m.renderOrder = 2;
  scene.add(m);
  highlightRings[spot] = m;
}
const badges: Record<string, THREE.Sprite> = {};
function setBadge(s: THREE.Sprite, text: string, win: boolean) {
  const c = s.userData.canvas as HTMLCanvasElement;
  const key = text + win;
  if (s.userData.key === key) return;
  s.userData.key = key;
  const ctx = c.getContext('2d')!;
  ctx.clearRect(0, 0, c.width, c.height);
  ctx.fillStyle = win ? 'rgba(18, 70, 36, 0.92)' : 'rgba(60, 18, 16, 0.92)';
  ctx.beginPath(); ctx.roundRect(4, 4, c.width - 8, c.height - 8, 26); ctx.fill();
  ctx.strokeStyle = win ? '#ffe08a' : '#d98a80'; ctx.lineWidth = 6; ctx.stroke();
  ctx.fillStyle = '#fff8e6'; ctx.font = 'bold 44px Arial'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(text, c.width / 2, c.height / 2 + 2, c.width - 30);
  (s.material.map as THREE.Texture).needsUpdate = true;
}
for (const spot of SPOTS) {
  const b = labelSprite(512, 96);
  b.scale.set(0.34, 0.064, 1);
  b.visible = false;
  badges[spot] = b;
}

function updateSpotMarkers() {
  if (isD3() || isDS() || isVP() || isBJ()) { for (const spot of SPOTS) { highlightRings[spot].visible = false; badges[spot].visible = false; } return; }
  const deciding = (game.phase === 'decision1' || game.phase === 'decision2') && !busy;
  const show = game.phase === 'showdown' && !busy;
  for (const spot of SPOTS) {
    const L = spotLayouts(game.handCount).find((l) => l.spot === spot);
    const st = game.spots.find((s) => s.spot === spot);
    const ring = highlightRings[spot];
    const badge = badges[spot];
    if (!L) { ring.visible = false; badge.visible = false; continue; }
    const ctr = spotPoint(L, 0, 0.19);
    ring.visible = Boolean(deciding && st && game.current?.spot === spot);
    ring.position.set(ctr.x, FELT_Y + 0.0025, ctr.z);
    ring.rotation.set(-Math.PI / 2, 0, -L.rot);
    ring.scale.setScalar(L.scale * (game.handCount === 1 ? 1.15 : 1.0));
    if (ring.visible) (ring.material as THREE.MeshBasicMaterial).opacity = 0.75 + 0.25 * Math.sin(performance.now() / 220);
    badge.visible = Boolean(show && st?.result);
    if (badge.visible && st?.result) {
      const bp = spotPoint(L, 0, -0.1);
      badge.position.set(bp.x, FELT_Y + 0.15, bp.z - 0.02);
      const k = game.handCount === 1 ? 1.25 : 0.95;
      badge.scale.set(0.34 * k, 0.064 * k, 1);
      setBadge(badge, st.result.text, st.result.hand.odds > 0);
    }
  }
}

// ---------- board + 3D buttons ----------
const board = new Board();
const boardMesh = new THREE.Mesh(new THREE.PlaneGeometry(1.28, 0.8), new THREE.MeshBasicMaterial({ map: board.texture }));
boardMesh.position.set(0, 0.95 - TABLE_DROP, -1.25);
boardMesh.scale.setScalar(0.74);
scene.add(boardMesh);
const boardFrame = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.88, 0.03), new THREE.MeshStandardMaterial({ color: 0x2a1a10, roughness: 0.45 }));
boardFrame.position.set(0, 0.95 - TABLE_DROP, -1.27);
boardFrame.scale.setScalar(0.74);
(boardFrame.material as THREE.MeshStandardMaterial).color.set('#6e3a22');
scene.add(boardFrame);

type Action = 'ringReplay' | 'ringMin' | 'ringHalf' | 'ringPot' | 'ringAllin' | 'split' | 'surrender' | 'vrBjTools' | 'hold0' | 'hold1' | 'hold2' | 'hold3' | 'hold4' | 'bet3' | 'deal' | 'pull' | 'ride' | 'next' | 'rebuy' | 'unit5' | 'unit25' | 'unit100' | 'hands1' | 'hands2' | 'hands3' | 'mute' | 'music' | 'musicNext' | 'tableDown' | 'tableUp' | 'reset' | 'vrSettings' | 'vrSideBets' | 'vrCoach' | `side:${string}`;
interface Btn3D { action: Action; mesh: THREE.Mesh; label: string; style: ButtonStyle; active: boolean; enabled: boolean }
const buttons: Btn3D[] = [];
const buttonRoot = new THREE.Group();
buttonRoot.position.y = -TABLE_DROP;
scene.add(buttonRoot);
function makeButton(action: Action, label: string, style: ButtonStyle, x: number, y: number, z: number, w = 0.2, h = 0.075) {
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: buttonTexture(label, style), transparent: true }));
  mesh.position.set(x, y, z);
  mesh.rotation.x = -0.62; // angled up toward the seated player
  mesh.userData.button = true;
  buttonRoot.add(mesh);
  const b: Btn3D = { action, mesh, label, style, active: false, enabled: true };
  buttons.push(b);
  return b;
}
// chip selector row (further from player, higher) and action row (closer)
makeButton('unit5', '$5', 'chip', -0.60, 1.06, 0.06, 0.12, 0.07);
makeButton('unit25', '$25', 'chip', -0.60, 0.985, 0.06, 0.12, 0.07);
makeButton('unit100', '$100', 'chip', -0.60, 0.91, 0.06, 0.12, 0.07);
makeButton('mute', 'SFX', 'dark', 0.554, 1.027, 0.02, 0.116, 0.073);
makeButton('music', 'MUSIC', 'dark', 0.693, 1.027, 0.02, 0.134, 0.073);
makeButton('musicNext', 'NEXT ♫', 'dark', 0.832, 1.027, 0.02, 0.116, 0.073);
// hand-count toggle for VR (betting only)
makeButton('hands1', '1H', 'dark', 0.585, 0.92, 0.02, 0.085, 0.065);
makeButton('hands2', '2H', 'dark', 0.68, 0.92, 0.02, 0.085, 0.065);
makeButton('hands3', '3H', 'dark', 0.775, 0.92, 0.02, 0.085, 0.065);
makeButton('deal', 'DEAL', 'gold', 0, 0.99, 0.2, 0.24, 0.08);
makeButton('pull', 'PULL BET', 'red', -0.30, 0.86, 0.48, 0.22, 0.075); // near the player, inside the view, above the front rail
makeButton('ride', 'HOLD BET', 'green', 0.30, 0.86, 0.48, 0.22, 0.075);
makeButton('bet3', 'BET 3×', 'gold', -0.145, 0.93, 0.38, 0.15, 0.06); // Desert Hold'em preflop / blackjack DOUBLE, above the action row
makeButton('next', 'NEXT HAND', 'gold', 0, 0.99, 0.2, 0.24, 0.08);
makeButton('rebuy', 'REBUY $1,000', 'gold', 0, 0.99, 0.2, 0.28, 0.08);
// VR-only utility row on the dealer side of the felt: table height -/+ and an always-there RESET $1K
makeButton('tableDown', 'TABLE −', 'dark', -0.30, 1.08, -0.05, 0.15, 0.06);
makeButton('tableUp', 'TABLE +', 'dark', -0.13, 1.08, -0.05, 0.15, 0.06);
makeButton('reset', 'RESET $1K', 'dark', 0.06, 1.08, -0.05, 0.17, 0.06);

function refreshButton(b: Btn3D, label: string, visible: boolean, enabled = true, active = false) {
  b.mesh.visible = visible;
  b.enabled = enabled && visible;
  if (b.label !== label || b.active !== active) {
    const mat = b.mesh.material as THREE.MeshBasicMaterial;
    mat.map?.dispose();
    mat.map = buttonTexture(label, b.style, active);
    mat.needsUpdate = true;
    b.label = label; b.active = active;
  }
  (b.mesh.material as THREE.MeshBasicMaterial).opacity = enabled ? 1 : 0.45;
  (b.mesh.material as THREE.MeshBasicMaterial).color.setScalar(hoverBtn === b ? 1.0 : 0.92);
}

// ---------- game ----------
const game = new Game();
const d3 = new Desert3CardGame();
const dh = new DesertHoldemGame();
let gameMode: GameModeId = 'hold-pull';
const isD3 = () => gameMode === 'desert-3card';
const isDH = () => gameMode === 'desert-holdem';
const ds = new Desert5StudGame();
const isDS = () => gameMode === 'desert-5stud';
const isVP = () => gameMode === 'jacks-or-better';
const bj = new DesertBlackjackGame();
const isBJ = () => gameMode === 'desert-blackjack';
const isRing = () => gameMode === 'mesa-ring';
// Mesa Ring Hold'em (no-limit, you + 5 computer players). Controller lives in modes/mesaRingUi.ts.
const review = new RingReview(() => proUnlocked(), () => { requirePro('replay'); });
const ring: MesaRingMode = new MesaRingMode({
  $, scene, money,
  feltY: () => FELT_Y,
  inVr: () => inVr(),
  presenting: () => renderer.xr.isPresenting,
  turbo: () => turbo,
  sfx: { chip: () => sfx.chip(), card: () => sfx.card(), click: () => sfx.click(), win: (b: boolean) => sfx.win(b), lose: () => sfx.lose(), flip: () => sfx.flip() },
  save: () => { game.bankroll = ring.game.bankroll; save(); },
  startBankroll: () => startBankroll,
  unit: () => game.unit,
  setBusy: (b) => { busy = b; },
  busy: () => busy,
  refresh: () => refresh(),
  panelOpen: () => panelOpen,
  panelTab: () => panelTab,
  closePanelIfNotVr: () => { if (panelOpen && !inVr()) closePanel(); },
  setPanelVisible: (v) => { panelMesh.visible = v; },
  drawPanel: () => drawPanel(),
  renderModePickers: () => renderModePickers(),
  board,
  coachStripHide: () => updateCoachStrip(''),
  buttons,
  refreshButton: (b, label, visible, enabled = true, active = false) => refreshButton(b, label, visible, enabled, active),
  bjButtonsHide: () => { bjSplitBtn.mesh.visible = false; bjSurrenderBtn.mesh.visible = false; bjToolsBtn.mesh.visible = false; },
});
const replayButton = makeButton('ringReplay', 'REPLAY', 'dark', -0.066, 0.87, 0.525, 0.216, 0.08);
replayButton.mesh.visible = false;
$('ring-replay').addEventListener('click', () => act('ringReplay'));
ring.presetButtons.push(
  makeButton('ringMin', 'MIN', 'dark', -0.255, 0.905, 0.43, 0.15, 0.058),
  makeButton('ringHalf', '½ POT', 'dark', -0.085, 0.905, 0.43, 0.15, 0.058),
  makeButton('ringPot', 'POT', 'dark', 0.085, 0.905, 0.43, 0.15, 0.058),
  makeButton('ringAllin', 'ALL-IN', 'dark', 0.255, 0.905, 0.43, 0.15, 0.058),
);
for (const b of ring.presetButtons) b.mesh.visible = false;
for (const b of document.querySelectorAll<HTMLButtonElement>('#ring-presets button')) {
  b.addEventListener('click', () => { sfx.unlock(); if (isRing()) ring.choosePreset(b.dataset.preset as 'min' | 'half' | 'pot' | 'allin'); });
}
function drawRingFelt() {
  const slots: { x: number; z: number; w: number; h: number }[] = [];
  for (const p of [-0.19, -0.095, 0, 0.095, 0.19]) slots.push({ x: p, z: -0.075, w: 0.088 * 0.95 + 0.008, h: 0.123 * 0.95 + 0.01 });
  const mat = feltMarks.material as THREE.MeshBasicMaterial;
  mat.map?.dispose();
  // Leave the full community board and both rows of rail controls clear of the logo.
  mat.map = feltTexture([], slots, 0.11);
  mat.needsUpdate = true;
}
try {
  const saved = Number(localStorage.getItem(SAVE_KEY));
  if (Number.isFinite(saved) && saved >= 0 && localStorage.getItem(SAVE_KEY) !== null) game.bankroll = saved;
} catch { /* ignore */ }
// side bets switched on in Settings (persisted); default Desert Trio + Sunset Board
const SIDE_KEY = 'mnp-sidebets-v1';
try {
  const saved = JSON.parse(localStorage.getItem(SIDE_KEY) ?? 'null');
  if (saved && typeof saved === 'object') for (const id of SIDE_BET_IDS) if (typeof saved[id] === 'boolean') game.sideActive[id] = saved[id];
} catch { /* ignore */ }
function saveSideActive() { try { localStorage.setItem(SIDE_KEY, JSON.stringify(game.sideActive)); } catch { /* ignore */ } }
drawFeltMarks(game.handCount);
const sfx = new Sfx();
const music = new Music(BASE);
function musicLabel() { return music.failed ? 'RETRY ♫' : music.enabled ? 'MUSIC ON' : 'MUSIC'; }
music.onChange = () => {
  updateMusicHud();
  const b = buttons.find(b => b.action === 'music');
  if (b) refreshButton(b, musicLabel(), true, true, music.enabled);
  if (panelOpen && panelTab === 'music') drawPanel();
};
function updateMusicHud() {
  const b = $('music') as HTMLButtonElement;
  b.textContent = music.enabled ? 'pause' : 'play';
  b.classList.toggle('sel', music.enabled);
  b.setAttribute('aria-pressed', String(music.enabled));
  $('track').textContent = music.failed ? 'Music paused · press play to retry' : '♫ ' + music.track.title;
  updatePlayerHud();
}
const hole: Record<string, CardView[]> = { left: [new CardView(), new CardView(), new CardView()], center: [new CardView(), new CardView(), new CardView()], right: [new CardView(), new CardView(), new CardView()] };
const communityViews = [new CardView(), new CardView()];
// Desert 3-Card dealer cards, laid across the dealer / community zone (hidden in Hold & Pull)
const dealerViews = [new CardView(), new CardView(), new CardView()];
const DEALER_SLOTS = [-0.125, 0, 0.125].map((x) => ({ x, z: -0.055 }));
let manualSeat = false; // user picked a seat during a decision: don't auto-follow until the next decision

interface Tween { start: number; t: number; dur: number; delay: number; update: (k: number) => void; done?: () => void }
let tweens: Tween[] = [];
let busy = false;
function tween(dur: number, update: (k: number) => void, delay = 0, done?: () => void) { const k = turbo ? 0.5 : 1; tweens.push({ start: performance.now() / 1000, t: 0, dur: dur * k, delay: delay * k, update, done }); }
const ease = (k: number) => 1 - Math.pow(1 - k, 3);

function save() { try { localStorage.setItem(SAVE_KEY, String(game.bankroll)); } catch { /* ignore */ } }



function clearTable() {
  dealerViews.forEach((c) => { c.root.visible = false; c.lift = 0; });
  clearHoldemViews();
  clearStudViews();
  clearVpViews();
  clearBjViews();
  for (const spot of SPOTS) {
    hole[spot].forEach((c) => { c.root.visible = false; c.lift = 0; });
    for (let i = 0; i < 3; i++) chipTarget[spot][i] = 0;
  }
  communityViews.forEach((c) => { c.root.visible = false; c.lift = 0; });
}

function holePose(L: SpotLayout, i: number) {
  const p = spotPoint(L, PLAYER_SLOTS[i].x, PLAYER_SLOTS[i].z);
  return { x: p.x, z: p.z, rot: L.rot, scale: L.scale };
}
function commPose(i: number) {
  const cs = game.handCount === 1 ? 1.1 : 0.95;
  return { x: COMM_SLOTS[i].x * cs, z: COMM_SLOTS[i].z, rot: 0, scale: cs };
}

function dealHand() {
  if (live.inRoom && live.room) {
    const me = live.me;
    const g = live.room.game;
    if (live.room.paused) return;
    if (g.phase === 'showdown' && live.isHost) { live.startRound(); sfx.chip(); return; }
    if (g.phase === 'betting') {
      if (live.isHost && me && me.ready) { live.startRound(); sfx.chip(); return; }
      live.setReady(!(me && me.ready));
      sfx.click();
    }
    return;
  }
  if (isRing()) { ring.deal(); return; }
  if (isBJ()) { dealBj(); return; }
  if (isVP()) { dealVp(); return; }
  if (isDS()) { dealStud(); return; }
  if (isDH()) { dealHoldem(); return; }
  if (isD3()) { dealDesert(); return; }
  if (busy) return;
  if (game.phase === 'showdown') game.nextHand();
  if (!game.deal()) { refresh(); return; }
  sfx.chip();
  busy = true;
  lastGrade = null;
  save();
  clearTable();
  drawFeltMarks(game.handCount);
  let order = 0;
  const fly = (c: CardView, card: Card, pose: { x: number; z: number; rot: number; scale: number }, faceUp: boolean, last: boolean) => {
    c.setCard(card);
    c.setFaceUp(false);
    c.lift = 0;
    c.root.visible = true;
    c.root.position.copy(SHOE_POS);
    c.root.rotation.y = 0.4;
    c.root.scale.setScalar(pose.scale);
    const from = SHOE_POS.clone();
    const delay = order * 0.11;
    tween(0.36, (k) => {
      const e = ease(k);
      c.root.position.lerpVectors(from, new THREE.Vector3(pose.x, FELT_Y + 0.002 + CARD_LIFT, pose.z), e);
      c.root.position.y += Math.sin(e * Math.PI) * 0.08;
      c.root.rotation.y = 0.4 + (pose.rot - 0.4) * e;
    }, delay, () => sfx.card());
    if (faceUp) tween(0.28, (k) => { c.flip.rotation.z = Math.PI * (1 - ease(k)); }, delay + 0.38, () => { c.faceUp = true; if (last) sfx.flip(); });
    order++;
  };
  // deal left -> center -> right, 3 cards each, then the 2 shared community cards face down
  const total = game.spots.length * 3;
  let dealt = 0;
  for (const st of game.spots) {
    const L = layoutFor(st.spot);
    st.cards.forEach((card, i) => { dealt++; fly(hole[st.spot][i], card, holePose(L, i), true, dealt === total); });
    for (let i = 0; i < 3; i++) chipTarget[st.spot][i] = 1;
  }
  game.community.forEach((card, i) => fly(communityViews[i], card, commPose(i), false, false));
  tween(0.01, () => {}, order * 0.11 + 0.75, () => {
    busy = false;
    if (game.desertTrioWon) sfx.win(game.sideResults.some((r) => r.id === 'desertTrio' && r.odds >= 30));
    refresh(); followDecision();
  });
  refresh();
}

function flipCommunity(idx: number, after: () => void) {
  const c = communityViews[idx];
  busy = true;
  tween(0.45, (k) => {
    c.flip.rotation.z = Math.PI * (1 - ease(k));
    c.root.position.y = FELT_Y + 0.002 + CARD_LIFT + Math.sin(k * Math.PI) * 0.05;
  }, 0, () => { c.faceUp = true; c.root.position.y = FELT_Y + 0.002 + CARD_LIFT; sfx.flip(); after(); });
}

// ~300 ms duplicate-input lock: after a decision advances to the next hand in multi-hand mode,
// a doubled VR pinch / trigger (or double tap) can't accidentally decide the next hand.
const DECISION_LOCK_MS = 300;
let decisionLockUntil = 0;
let decisionLocks = 0;
function decide(pull: boolean) {
  if (live.inRoom && live.room) {
    const g = live.room.game;
    const me = live.me;
    if (live.room.paused || !me || !me.inRound || me.decided) return;
    if (g.phase !== 'decision1' && g.phase !== 'decision2') return;
    live.act(pull ? 'pull' : 'hold');
    sfx.click();
    return;
  }
  if (isRing()) { if (pull) ring.playerAct('fold'); else ring.playerAct(ring.game.legal(0).check ? 'check' : 'call'); return; }
  if (isBJ()) { bjDecide(pull ? 'stand' : 'hit'); return; }
  if (isVP()) { if (pull) clearVpHolds(); else drawVp(); return; }
  if (isDS()) { decideStud(pull); return; }
  if (isDH()) { decideHoldem(pull ? 'pass' : 'primary'); return; }
  if (isD3()) { decideDesert(pull); return; }
  if (busy || (game.phase !== 'decision1' && game.phase !== 'decision2')) return;
  if (performance.now() < decisionLockUntil) { decisionLocks++; return; }
  const first = game.phase === 'decision1';
  const idx = first ? 0 : 1;
  const spot = game.current?.spot;
  if (!spot) return;
  gradeCurrentDecision(pull);
  if (pull) game.pullBack(); else game.letItRide();
  const kind = game.decideKind;
  if (pull) { chipTarget[spot][idx] = 0; sfx.pull(); } else sfx.click();
  save();
  manualSeat = false;
  refresh();
  if (kind === 'flip1') {
    flipCommunity(0, () => { busy = false; refresh(); followDecision(); });
  } else if (kind === 'flip2') {
    flipCommunity(1, () => { busy = false; showResult(); });
  } else {
    if (game.handCount > 1 && kind === 'next') decisionLockUntil = performance.now() + DECISION_LOCK_MS;
    followDecision();
  }
}

function showResult() {
  if (game.phase !== 'showdown') return;
  save();
  let anyWin = false, big = false;
  for (const st of game.spots) {
    const r = st.result;
    if (!r || r.hand.odds <= 0) continue;
    anyWin = true;
    if (r.hand.odds >= 11) big = true;
    const L = layoutFor(st.spot);
    for (const i of r.hand.winning) {
      const c = i < 3 ? hole[st.spot][i] : communityViews[i - 3];
      const base = c.root.scale.x;
      tween(0.35, (k) => { c.lift = ease(k) * 0.012; c.root.position.y = FELT_Y + 0.002 + CARD_LIFT + c.lift; });
      void base; void L;
    }
  }
  const sideWin = game.sideResults.some((r) => r.when === 'showdown' && r.odds > 0);
  if (game.sideResults.some((r) => r.when === 'showdown' && r.odds >= 25)) big = true;
  if (anyWin || sideWin) sfx.win(big); else sfx.lose();
  refresh();
  followDecision();
}

function nextHand() {
  if (live.inRoom && live.room) {
    if (live.room.paused || live.room.game.phase !== 'showdown') return;
    if (live.isHost) { live.nextRound(); sfx.click(); }
    return;
  }
  if (isRing()) { ring.next(); return; }
  if (isBJ()) { nextBj(); return; }
  if (isVP()) { nextVp(); return; }
  if (isDS()) { nextStud(); return; }
  if (isDH()) { nextHoldem(); return; }
  if (isD3()) { nextDesert(); return; }
  if (busy || game.phase !== 'showdown') return;
  game.nextHand();
  clearTable();
  manualSeat = false;
  sfx.click();
  refresh();
}

function rebuy() {
  if (live.inRoom && live.room) { live.rebuy(); sfx.chip(); return; }
  if (isRing()) { ring.rebuy(); game.bankroll = ring.game.bankroll; return; }
  if (isBJ()) { bj.rebuy(startBankroll); game.bankroll = bj.bankroll; clearTable(); save(); sfx.chip(); refresh(); return; }
  if (isVP()) { vp.rebuy(startBankroll); game.bankroll = vp.bankroll; clearTable(); save(); sfx.chip(); refresh(); return; }
  if (isDS()) { ds.rebuy(startBankroll); game.bankroll = ds.bankroll; clearTable(); save(); sfx.chip(); refresh(); return; }
  if (isDH()) { dh.rebuy(startBankroll); game.bankroll = dh.bankroll; clearTable(); save(); sfx.chip(); refresh(); return; }
  if (isD3()) { d3.rebuy(startBankroll); game.bankroll = d3.bankroll; clearTable(); save(); sfx.chip(); refresh(); return; }
  game.rebuy();
  game.bankroll = startBankroll;
  clearTable();
  save();
  sfx.chip();
  refresh();
}

// reset / top up to $1,000: always available (betting, mid-hand, showdown). Mid-hand it ends the hand and clears the table.
function canReset(): boolean { return !busy; }
function resetBankroll() {
  if (!canReset()) return;
  if (isRing()) { ring.reset(); game.bankroll = ring.game.bankroll; clearTable(); return; }
  if (isBJ()) {
    bj.bankroll = startBankroll;
    bj.resetRound();
    game.bankroll = bj.bankroll;
    clearTable();
    save();
    refresh();
    return;
  }
  if (isVP()) {
    vp.bankroll = startBankroll;
    vp.resetRound();
    game.bankroll = vp.bankroll;
    clearTable();
    save();
    refresh();
    return;
  }
  if (isDS()) {
    ds.bankroll = startBankroll;
    ds.resetRound();
    game.bankroll = ds.bankroll;
    clearTable();
    save();
    refresh();
    return;
  }
  if (isDH()) {
    dh.bankroll = startBankroll;
    dh.resetRound();
    game.bankroll = dh.bankroll;
    clearTable();
    save();
    refresh();
    return;
  }
  if (isD3()) {
    d3.bankroll = startBankroll;
    d3.resetRound();
    game.bankroll = d3.bankroll;
    clearTable();
    save();
    refresh();
    return;
  }
  game.bankroll = startBankroll;
  if (game.phase === 'showdown') game.nextHand();
  else if (game.phase === 'decision1' || game.phase === 'decision2') {
    game.phase = 'betting';
    game.spots = [];
    game.community = [];
    game.revealed = [false, false];
    game.activeIndex = 0;
    game.sideResults = [];
    game.sidePlaced = [];
    game.message = game.bettingMessage();
  }
  clearTable();
  for (const spot of SPOTS) badges[spot].visible = false;
  manualSeat = false;
  save();
  refresh();
}

// VR table height: LOW / MID / HIGH. Everything anchored to the felt moves with it; phone/desktop cameras follow too.
function setTableLevel(n: number) {
  const next = Math.max(0, Math.min(TABLE_LEVELS.length - 1, n));
  if (next === tableLevel) return;
  tableLevel = next;
  FELT_Y = TABLE_LEVELS[tableLevel];
  TABLE_DROP = FELT_BASE - FELT_Y;
  CAM_DROP = TABLE_DROP;
  applyTableDrop();
  if (trayProp) trayProp.position.y = FELT_Y;
  if (shoeProp) shoeProp.position.y = FELT_Y;
  feltMarks.position.y = FELT_Y + 0.0012;
  SHOE_POS.y = FELT_Y + 0.06;
  buttonRoot.position.y = -TABLE_DROP;
  boardMesh.position.y = 0.95 - TABLE_DROP;
  boardFrame.position.y = 0.95 - TABLE_DROP;
  coachStrip.position.y = 0.95 - 0.4 * 0.74 - 0.115 * 0.74 - 0.01 - TABLE_DROP;
  for (const spot of SPOTS) for (const c of hole[spot]) if (c.root.visible) c.root.position.y = FELT_Y + 0.002 + CARD_LIFT + c.lift;
  for (const c of communityViews) if (c.root.visible) c.root.position.y = FELT_Y + 0.002 + CARD_LIFT + c.lift;
  for (const c of dealerViews) if (c.root.visible) c.root.position.y = FELT_Y + 0.002 + CARD_LIFT + c.lift;
  for (const c of dhBoardViews) if (c.root.visible) c.root.position.y = FELT_Y + 0.002 + CARD_LIFT + c.lift;
  for (const c of dsExtraViews) if (c.root.visible) c.root.position.y = FELT_Y + 0.002 + CARD_LIFT + c.lift;
  for (const c of bjExtraViews) if (c.root.visible) c.root.position.y = FELT_Y + 0.002 + CARD_LIFT + c.lift;
  FOCUS.y = 0.8 - CAM_DROP;
  TABLE_LOOK.y = 0.85 - CAM_DROP;
  if (!renderer.xr.isPresenting && !vrPreview) placeCamera();
  sfx.click();
  refresh();
}

function setUnit(u: number) {
  if (live.inRoom && live.room) {
    const me = live.me;
    if (!me) return;
    if (live.room.game.phase !== 'betting' && live.room.game.phase !== 'showdown') return;
    live.setBet(u, me.sideBets);
    sfx.chip();
    return;
  }
  if (isRing()) { if (!busy && ring.setUnit(u)) { game.unit = u; sfx.chip(); refresh(); } return; }
  if (isBJ()) { if (!busy && bj.setUnit(u)) { game.unit = bj.unit; sfx.chip(); refresh(); } return; }
  if (isVP()) { if (!busy && vp.setUnit(u)) { game.unit = vp.unit; sfx.chip(); refresh(); } return; }
  if (isDS()) { if (!busy && ds.setUnit(u)) { game.unit = ds.unit; sfx.chip(); refresh(); } return; }
  if (isDH()) { if (!busy && dh.setUnit(u)) { game.unit = dh.unit; sfx.chip(); refresh(); } return; }
  if (isD3()) { if (!busy && d3.setUnit(u)) { game.unit = d3.unit; sfx.chip(); refresh(); } return; }
  if (busy) return;
  if (game.setUnit(u)) { sfx.chip(); refresh(); }
}

function setHands(n: number) {
  if (isD3() || isDH() || isDS() || isVP() || isBJ() || isRing()) return;
  if (busy) return;
  if (game.setHandCount(n)) { sfx.chip(); drawFeltMarks(game.handCount); refresh(); }
}

function act(a: Action) {
  if (tablePaused || (panelOpen && panelTab === 'replay')) return;
  sfx.unlock();
  switch (a) {
    case 'deal': dealHand(); break;
    case 'pull': decide(true); break;
    case 'ride': decide(false); break;
    case 'next': nextHand(); break;
    case 'rebuy': rebuy(); break;
    case 'unit5': setUnit(5); break;
    case 'unit25': setUnit(25); break;
    case 'unit100': setUnit(100); break;
    case 'hands1': setHands(1); break;
    case 'hands2': setHands(2); break;
    case 'hands3': setHands(3); break;
    case 'mute': sfx.toggle(); refresh(); break;
    case 'music': music.toggle(); refresh(); break;
    case 'musicNext': music.next(); refresh(); break;
    case 'tableDown': setTableLevel(tableLevel - 1); break;
    case 'tableUp': setTableLevel(tableLevel + 1); break;
    case 'reset': resetBankroll(); break;
    case 'vrSettings': { const want: PanelTab = live.inRoom ? 'friends' : 'settings'; if (panelOpen && panelTab === want) closePanel(); else openPanel(want); refresh(); break; }
    case 'ringReplay':
      if (!isRing() || busy || ring.phase === 'betting' || !ring.game.history.length) break;
      if (inVr()) {
        review.open(ring.game.history, () => drawPanel(true));
        openPanel('replay');
      } else review.open(ring.game.history);
      break;
    case 'ringMin': if (isRing()) ring.choosePreset('min'); break;
    case 'ringHalf': if (isRing()) ring.choosePreset('half'); break;
    case 'ringPot': if (isRing()) ring.choosePreset('pot'); break;
    case 'ringAllin': if (isRing()) ring.choosePreset('allin'); break;
    case 'bet3': if (isRing()) ring.raisePreset(); else if (isBJ()) bjDecide('double'); else if (isDH()) decideHoldem('bet3'); break;
    case 'split': if (isBJ()) bjDecide('split'); break;
    case 'surrender': if (isBJ()) bjDecide('surrender'); break;
    case 'vrBjTools': if (isBJ()) { if (panelOpen && (panelTab === 'count' || panelTab === 'rules')) closePanel(); else openPanel('count'); refresh(); } break;
    case 'vrSideBets': if (isBJ()) { togglePairs(); break; } if (isVP()) { setVpCoins(vp.coins >= 5 ? 1 : vp.coins + 1); break; } if (isDS()) { toggleBonus(); break; } if (isDH()) { toggleTrips(); break; } if (isD3()) { toggleCactus(); break; } if (panelOpen && panelTab === 'side') closePanel(); else openPanel('side'); refresh(); break;
    case 'vrCoach': cycleCoach(); break;
    case 'hold0': case 'hold1': case 'hold2': case 'hold3': case 'hold4': toggleVpHold(Number(a.slice(4))); break;
    default:
      if (a.startsWith('side:')) {
        const id = a.slice(5) as SideBetId;
        if (live.inRoom && live.room && LIVE_SIDE_BETS.includes(id as LiveSideBetId)) {
          cycleLiveSideBet(id as LiveSideBetId);
        } else if (!busy && game.cycleSideBet(id)) { sfx.chip(); refresh(); }
      }
  }
}




// ---------- Game Mode switcher + Desert 3-Card table ----------
// Hold & Pull stays the default and its code paths are unchanged. Desert 3-Card uses its own engine (d3)
// and shares the bankroll through game.bankroll (copied across on every mode switch and saved together).
const desertCenter = () => spotLayouts(1)[0];

function drawDesertFelt() {
  const L = desertCenter();
  const circles = CIRCLES.map((c, i) => ({ ...spotPoint(L, c.x, c.z), label: ['A', 'P', 'C'][i], caption: ['ANTE', 'PLAY', 'CACTUS'][i] }));
  const slots: { x: number; z: number; w: number; h: number }[] = [];
  for (const p of PLAYER_SLOTS) slots.push({ ...spotPoint(L, p.x, p.z), w: (CARD_W + 0.012) * L.scale, h: (CARD_H + 0.012) * L.scale });
  for (const p of DEALER_SLOTS) slots.push({ x: p.x, z: p.z, w: CARD_W + 0.012, h: CARD_H + 0.012 });
  const mat = feltMarks.material as THREE.MeshBasicMaterial;
  mat.map?.dispose();
  mat.map = feltTexture(circles, slots);
  mat.needsUpdate = true;
}

function dealerPose(i: number) {
  return { x: DEALER_SLOTS[i].x, z: DEALER_SLOTS[i].z, rot: 0, scale: 1 };
}

function flyCard(c: CardView, card: Card, pose: { x: number; z: number; rot: number; scale: number }, faceUp: boolean, delay: number) {
  c.setCard(card);
  c.setFaceUp(false);
  c.lift = 0;
  c.root.visible = true;
  c.root.position.copy(SHOE_POS);
  c.root.rotation.y = 0.4;
  c.root.scale.setScalar(pose.scale);
  const from = SHOE_POS.clone();
  tween(0.36, (k) => {
    const e = ease(k);
    c.root.position.lerpVectors(from, new THREE.Vector3(pose.x, FELT_Y + 0.002 + CARD_LIFT, pose.z), e);
    c.root.position.y += Math.sin(e * Math.PI) * 0.08;
    c.root.rotation.y = 0.4 + (pose.rot - 0.4) * e;
  }, delay, () => sfx.card());
  if (faceUp) tween(0.28, (k) => { c.flip.rotation.z = Math.PI * (1 - ease(k)); }, delay + 0.38, () => { c.faceUp = true; });
}

function dealDesert() {
  if (busy) return;
  if (d3.phase === 'showdown') d3.nextHand();
  if (!d3.deal()) { refresh(); return; }
  game.bankroll = d3.bankroll;
  sfx.chip();
  busy = true;
  lastGrade = null;
  d3Grade = null;
  save();
  clearTable();
  drawFeltMarks(game.handCount);
  const L = desertCenter();
  d3.player.forEach((card, i) => flyCard(hole.center[i], card, holePose(L, i), true, i * 0.11));
  d3.dealer.forEach((card, i) => flyCard(dealerViews[i], card, dealerPose(i), false, (3 + i) * 0.11));
  tween(0.01, () => {}, 6 * 0.11 + 0.75, () => { busy = false; refresh(); });
  refresh();
}

function flipDealer(after: () => void) {
  busy = true;
  dealerViews.forEach((c, i) => {
    tween(0.42, (k) => {
      c.flip.rotation.z = Math.PI * (1 - ease(k));
      c.root.position.y = FELT_Y + 0.002 + CARD_LIFT + Math.sin(k * Math.PI) * 0.05;
    }, i * 0.12, () => {
      c.faceUp = true;
      c.root.position.y = FELT_Y + 0.002 + CARD_LIFT;
      if (i === dealerViews.length - 1) { sfx.flip(); after(); }
    });
  });
}

// pull button = FOLD, ride button = PLAY
function decideDesert(fold: boolean) {
  if (busy || d3.phase !== 'decision') return;
  if (performance.now() < decisionLockUntil) { decisionLocks++; return; }
  if (!fold && !d3.canPlay) { refresh(); return; }
  gradeDesertDecision(fold);
  const ok = fold ? d3.fold() : d3.playBet();
  if (!ok) return;
  game.bankroll = d3.bankroll;
  if (fold) sfx.pull(); else sfx.chip();
  save();
  refresh();
  flipDealer(() => {
    busy = false;
    const net = d3.roundNet;
    if (net > 0) sfx.win((d3.result?.bonusOdds ?? 0) >= 4 || (d3.result?.cactusOdds ?? 0) >= 30);
    else if (!fold) sfx.lose();
    refresh();
  });
}

function nextDesert() {
  if (busy || d3.phase !== 'showdown') return;
  d3.nextHand();
  clearTable();
  sfx.click();
  refresh();
}

function toggleCactus() {
  if (!isD3() || busy) return;
  if (d3.toggleCactus()) { sfx.chip(); refresh(); }
}

// refund chips still in play, then put the current mode back in its betting phase
function abandonCurrentRound(): number {
  let refund = 0;
  if (isBJ()) {
    refund = bj.abandonRefund();
    bj.bankroll += refund;
    bj.resetRound();
    game.bankroll = bj.bankroll;
  } else if (isVP()) {
    refund = vp.abandonRefund();
    vp.bankroll += refund;
    vp.resetRound();
    game.bankroll = vp.bankroll;
  } else if (isDS()) {
    refund = ds.abandonRefund();
    ds.bankroll += refund;
    ds.resetRound();
    game.bankroll = ds.bankroll;
  } else if (isDH()) {
    refund = dh.abandonRefund();
    dh.bankroll += refund;
    dh.resetRound();
    game.bankroll = dh.bankroll;
  } else if (isD3()) {
    refund = d3.abandonRefund();
    d3.bankroll += refund;
    d3.resetRound();
    game.bankroll = d3.bankroll;
  } else if (game.phase === 'decision1' || game.phase === 'decision2') {
    refund = game.activeStake;
    for (const p of game.sidePlaced) {
      if (game.sideResults.some((r) => r.id === p.id)) continue; // already settled (Desert Trio pays on the deal)
      refund += sideBetInfo(p.id).perHand ? p.wager * p.hands : p.wager;
    }
    game.bankroll += refund;
    game.phase = 'betting';
    game.spots = [];
    game.community = [];
    game.revealed = [false, false];
    game.activeIndex = 0;
    game.sideResults = [];
    game.sidePlaced = [];
    game.message = game.bettingMessage();
  } else if (game.phase === 'showdown') {
    game.nextHand();
  }
  return refund;
}

function setGameMode(next: GameModeId, announce = true) {
  if (!modeInfo(next).ready) return;
  if (!switchableModes().some((m) => m.id === next)) return;
  if (busy) return;
  if (next === gameMode) { refresh(); return; }
  if (isRing()) {
    if (panelOpen && panelTab === 'replay') closePanel();
    else review.stop();
  }
  const refund = isRing() ? ring.leave() : abandonCurrentRound();
  if (isRing()) { game.bankroll = ring.game.bankroll; ring.restoreButtons(); }
  if (gameMode === 'desert-3card') game.bankroll = d3.bankroll;
  if (gameMode === 'desert-holdem') game.bankroll = dh.bankroll;
  if (gameMode === 'desert-5stud') game.bankroll = ds.bankroll;
  if (gameMode === 'jacks-or-better') game.bankroll = vp.bankroll;
  if (gameMode === 'desert-blackjack') game.bankroll = bj.bankroll;
  const prevUnit = gameMode === 'desert-3card' ? d3.unit : gameMode === 'desert-holdem' ? dh.unit : gameMode === 'desert-5stud' ? ds.unit : gameMode === 'jacks-or-better' ? vp.unit : gameMode === 'desert-blackjack' ? bj.unit : game.unit;
  gameMode = next;
  if (isRing()) {
    ring.enter(game.bankroll, prevUnit);
    game.unit = prevUnit;
  } else if (isBJ()) {
    bj.bankroll = game.bankroll;
    bj.unit = prevUnit;
    game.unit = prevUnit;
    bj.resetRound();
  } else if (isVP()) {
    vp.bankroll = game.bankroll;
    vp.unit = prevUnit;
    game.unit = prevUnit;
    vp.resetRound();
  } else if (isD3()) {
    d3.bankroll = game.bankroll;
    d3.unit = game.unit;
    d3.resetRound();
  } else if (isDS()) {
    ds.bankroll = game.bankroll;
    ds.unit = prevUnit;
    game.unit = prevUnit;
    ds.resetRound();
  } else if (isDH()) {
    dh.bankroll = game.bankroll;
    dh.unit = prevUnit;
    game.unit = prevUnit;
    dh.resetRound();
  } else {
    game.unit = prevUnit;
    if (game.phase !== 'betting') { game.phase = 'betting'; game.spots = []; game.community = []; }
    game.message = game.bettingMessage();
  }
  lsSet(GAME_MODE_KEY, gameMode);
  tweens = [];
  busy = false;
  clearTable();
  for (const spot of SPOTS) { badges[spot].visible = false; highlightRings[spot].visible = false; }
  feltCount = -1;
  drawFeltMarks(game.handCount);
  lastGrade = null;
  d3Grade = null;
  save();
  if (announce) sfx.click();
  if (refund > 0) {
    if (isRing()) ring.game.message = 'switched to Mesa Ring Hold\'em · ' + money(refund) + ' in-play chips returned';
    else if (isBJ()) bj.message = 'switched to Desert Blackjack · ' + money(refund) + ' in-play chips returned';
    else if (isVP()) vp.message = 'switched to Jacks or Better · ' + money(refund) + ' in-play chips returned';
    else if (isDS()) ds.message = 'switched to Desert 5-Card Stud · ' + money(refund) + ' in-play chips returned';
    else if (isDH()) dh.message = "switched to Desert Hold'em · " + money(refund) + ' in-play chips returned';
    else if (isD3()) d3.message = 'switched to Desert 3-Card · ' + money(refund) + ' in-play chips returned';
    else game.message = 'switched to Hold & Pull · ' + money(refund) + ' in-play chips returned';
  }
  dhGrade = null;
  dsGrade = null;
  vpGrade = null;
  bjGrade = null;
  if (!isBJ() && coachMode === 'count') { coachMode = 'learn'; lsSet(COACH_KEY, coachMode); }
  if (!isBJ() && (panelTab === 'count' || panelTab === 'rules')) panelTab = 'settings';
  refresh();
  renderModePickers();
  renderPaytableForMode();
}

function renderModePickers() {
  const box = $('mode-picker');
  if (!box) return;
  const sig = gameMode + (busy ? '1' : '0');
  if (box.dataset.sig === sig) return;
  box.dataset.sig = sig;
  box.innerHTML = '';
  for (const m of switchableModes()) {
    const b = document.createElement('button');
    b.type = 'button';
    b.dataset.mode = m.id;
    b.textContent = m.name;
    b.className = m.id === gameMode ? 'sel' : '';
    b.setAttribute('aria-pressed', String(m.id === gameMode));
    b.disabled = busy;
    b.addEventListener('click', () => { sfx.unlock(); setGameMode(m.id); });
    box.appendChild(b);
  }
}

const D3_BOARD_ROWS: [string, string][] = [
  ['Ante bonus: Straight Flush', '5 : 1'],
  ['Ante bonus: Three of a Kind', '4 : 1'],
  ['Ante bonus: Straight', '1 : 1'],
  ['Dealer qualifies', 'Queen high'],
  ['Cactus: Straight Flush', '40 : 1'],
  ['Cactus: Three of a Kind', '30 : 1'],
  ['Cactus: Straight', '6 : 1'],
  ['Cactus: Flush', '3 : 1'],
  ['Cactus: Pair', '1 : 1'],
];

function renderPaytableForMode() {
  const sheet = $('paytable').querySelector('.sheet');
  if (!sheet) return;
  let extra = document.getElementById('paytable-d3');
  let extraH = document.getElementById('paytable-dh');
  let extraS = document.getElementById('paytable-ds');
  let extraV = document.getElementById('paytable-vp');
  let extraB = document.getElementById('paytable-bj');
  const holdBits = [...sheet.children].filter((el) => el.id !== 'paytable-d3' && el.id !== 'paytable-dh' && el.id !== 'paytable-ds' && el.id !== 'paytable-vp' && el.id !== 'paytable-bj' && el.id !== 'paytable-ring' && el.id !== 'paytable-close') as HTMLElement[];
  if (extraV) extraV.hidden = true;
  if (extraB) extraB.hidden = true;
  let extraR = document.getElementById('paytable-ring');
  if (extraR) extraR.hidden = true;
  if (isRing()) {
    for (const el of holdBits) el.hidden = true;
    if (extra) extra.hidden = true;
    if (extraH) extraH.hidden = true;
    if (extraS) extraS.hidden = true;
    if (!extraR) { extraR = document.createElement('div'); extraR.id = 'paytable-ring'; sheet.insertBefore(extraR, $('paytable-close')); }
    extraR.hidden = false;
    extraR.innerHTML = "<h2>Mesa Ring Hold'em · No-Limit</h2>"
      + '<p>Texas Hold\'em against 5 computer players. <b>Play chips only</b>, for practice and learning. Nothing to buy, no real money.</p>'
      + '<ul><li>The dealer button moves one seat clockwise each hand. The next seat posts the small blind, the seat after that the big blind.</li>'
      + '<li>Each player gets 2 cards. 5 community cards come on the flop (3), turn (1) and river (1).</li>'
      + '<li>On your turn: fold, check, call, bet, raise or go all-in. A raise must be at least as big as the last bet or raise.</li>'
      + '<li>Pick a raise size with MIN, ½ POT, POT or ALL-IN, then press RAISE.</li>'
      + '<li>Best 5 cards out of your 2 + the 5 board cards wins at showdown. Tied pots are split. Side pots form when a player is all-in for less.</li>'
      + '<li>Computer players only see their own cards and the public cards and bets, never yours.</li>'
      + '<li>A computer player who runs out of chips buys back in with play chips. If you run out, press rebuy.</li></ul>'
      + '<p>Players: Sage (tight), Dusty (loose-passive), Marisol (tight-aggressive), Hank (loose-aggressive), Rosa (balanced).</p>';
    return;
  }
  if (isBJ()) {
    for (const el of holdBits) el.hidden = true;
    if (extra) extra.hidden = true;
    if (extraH) extraH.hidden = true;
    if (extraS) extraS.hidden = true;
    if (!extraB) {
      extraB = document.createElement('div');
      extraB.id = 'paytable-bj';
      sheet.insertBefore(extraB, $('paytable-close'));
    }
    extraB.hidden = false;
    const r = bj.rules;
    const s17Tag = r.hitSoft17 ? 'H17' : 'S17';
    extraB.innerHTML = '<h2>Desert Blackjack · 6-Deck ' + s17Tag + ' · ' + r.blackjackPayout + '</h2>'
      + '<p>Classic 6-deck blackjack against the dealer. '
      + (r.hitSoft17 ? 'The dealer hits soft 17 (H17).' : 'The dealer stands on all 17s (S17).')
      + ' Change table rules between hands in Settings → Blackjack Strategy Tools (for education only).</p>'
      + '<table>'
      + '<tr><td>Natural blackjack (first 2 cards = 21)</td><td>' + r.blackjackPayout.replace(':', ' : ') + '</td></tr>'
      + '<tr><td>You beat the dealer</td><td>1 : 1</td></tr>'
      + '<tr><td>Tie</td><td>Push (bet returned)</td></tr>'
      + '<tr><td>Both have blackjack</td><td>Push</td></tr>'
      + '<tr><td>Hit</td><td>Take another card · auto-stand on 21, bust over 21</td></tr>'
      + '<tr><td>Stand</td><td>Keep your total</td></tr>'
      + '<tr><td>Double</td><td>Any 2-card hand (also after a split): double the bet, take 1 card, stand</td></tr>'
      + '<tr><td>Split</td><td>First 2 cards of equal value: 2 hands, up to 2 hands · split Aces get 1 card each · 21 after a split pays 1:1</td></tr>'
      + '<tr><td>Late surrender</td><td>' + (r.lateSurrender ? 'Allowed on initial 2-card hand (first decision) · returns half the bet' : 'Off (optional in Rules picker)') + '</td></tr>'
      + '<tr><td>Insurance (dealer Ace up)</td><td>Half the Main Bet · pays 2 : 1 if the dealer has blackjack</td></tr>'
      + '<tr><td>Dealer</td><td>' + (r.hitSoft17 ? 'Hits 16 or less and soft 17 · stands on hard 17+' : 'Hits 16 or less · stands on all 17s') + '</td></tr>'
      + '</table>'
      + '<h3 class="sbpt">Sunburst Pairs</h3>'
      + '<p>Optional side bet on your first 2 cards. Pays when they are a pair (same rank).</p>'
      + '<table>'
      + '<tr><td>Suited Pair (same rank, same suit)</td><td>25 : 1</td></tr>'
      + '<tr><td>Same-Color Pair (same rank, same color)</td><td>12 : 1</td></tr>'
      + '<tr><td>Mixed-Color Pair (same rank, different colors)</td><td>6 : 1</td></tr>'
      + '</table>'
      + '<p>Aces count 11 or 1. Jacks, Queens and Kings count 10.</p>';
    return;
  }
  if (isVP()) {
    for (const el of holdBits) el.hidden = true;
    if (extra) extra.hidden = true;
    if (extraH) extraH.hidden = true;
    if (extraS) extraS.hidden = true;
    if (!extraV) {
      extraV = document.createElement('div');
      extraV.id = 'paytable-vp';
      sheet.insertBefore(extraV, $('paytable-close'));
    }
    extraV.hidden = false;
    const rows: [string, VPRankName][] = [['Royal Flush', 'royal'], ['Straight Flush', 'straight-flush'], ['Four of a Kind', 'four'], ['Full House', 'full-house'], ['Flush', 'flush'], ['Straight', 'straight'], ['Three of a Kind', 'three'], ['Two Pair', 'two-pair'], ['Jacks or Better (pair of J, Q, K, A)', 'jacks-or-better'], ['Low pair or nothing', 'high-card']];
    const col = (n: number) => vp.coins === n ? ' class="vpcol-on"' : '';
    extraV.innerHTML = '<h2>Jacks or Better</h2>'
      + '<p>Classic full-pay 9/6 video poker. Bet 1 to 5 coins (each coin is the selected chip). DEAL gives you 5 cards. Tap cards to HOLD them, then DRAW to replace the rest. The final hand pays the coins below (your bet included).</p>'
      + '<table><tr><th>Hand</th>' + [1, 2, 3, 4, 5].map((n) => '<th' + col(n) + '>' + n + ' coin' + (n > 1 ? 's' : '') + '</th>').join('') + '</tr>'
      + rows.map(([name, r]) => '<tr><td>' + name + '</td>' + [1, 2, 3, 4, 5].map((n) => '<td' + col(n) + '>' + payoutCoins(r, n) + '</td>').join('') + '</tr>').join('')
      + '</table>'
      + '<p>Coins returned per hand, stake included. The Royal Flush pays 800 per coin at 5 coins, so bet MAX 5 for the full bonus. Currently betting ' + vp.coins + ' coin' + (vp.coins === 1 ? '' : 's') + '.</p>';
    return;
  }
  if (extraH) extraH.hidden = true;
  if (extraS) extraS.hidden = true;
  if (isDS()) {
    for (const el of holdBits) el.hidden = true;
    if (extra) extra.hidden = true;
    if (!extraS) {
      extraS = document.createElement('div');
      extraS.id = 'paytable-ds';
      sheet.insertBefore(extraS, $('paytable-close'));
    }
    extraS.hidden = false;
    extraS.innerHTML = '<h2>Desert 5-Card Stud</h2>'
      + '<p>Classic 5-card stud against the dealer. Post an Ante, plus the optional Saguaro Bonus side bet. You get 5 cards face up; the dealer gets 5 cards, 4 face down and 1 face up. Then RAISE 2× (post a Raise of twice the Ante) or FOLD.</p>'
      + '<table>'
      + '<tr><td>Raise 2×</td><td>Dealer\'s 4 hidden cards flip · showdown</td></tr>'
      + '<tr><td>Fold</td><td>Ante loses · Saguaro Bonus still pays on a Flush or better</td></tr>'
      + '<tr><td>You beat a qualifying dealer</td><td>Ante 1:1 · Raise per paytable</td></tr>'
      + '<tr><td>Tie</td><td>Ante &amp; Raise push</td></tr>'
      + '<tr><td>Qualifying dealer beats you</td><td>Ante &amp; Raise lose</td></tr>'
      + '<tr><td>Dealer does not qualify (worse than Ace-King high)</td><td>Ante 1:1 · Raise push</td></tr>'
      + '<tr><td>Dealer qualifies</td><td>Ace-King high or better</td></tr>'
      + '</table>'
      + '<h3 class="sbpt">Raise paytable (when you beat a qualifying dealer)</h3>'
      + '<table>'
      + '<tr><td>Royal Flush</td><td>100 : 1</td></tr>'
      + '<tr><td>Straight Flush</td><td>50 : 1</td></tr>'
      + '<tr><td>Four of a Kind</td><td>20 : 1</td></tr>'
      + '<tr><td>Full House</td><td>7 : 1</td></tr>'
      + '<tr><td>Flush</td><td>5 : 1</td></tr>'
      + '<tr><td>Straight</td><td>4 : 1</td></tr>'
      + '<tr><td>Three of a Kind</td><td>3 : 1</td></tr>'
      + '<tr><td>Two Pair</td><td>2 : 1</td></tr>'
      + '<tr><td>One Pair or High Card</td><td>1 : 1</td></tr>'
      + '</table>'
      + '<h3 class="sbpt">Saguaro Bonus</h3>'
      + '<p>Optional side bet on your 5 cards. Pays on a Flush or better, win or lose, and even if you fold.</p>'
      + '<table>'
      + '<tr><td>Royal Flush</td><td>500 : 1</td></tr>'
      + '<tr><td>Straight Flush</td><td>100 : 1</td></tr>'
      + '<tr><td>Four of a Kind</td><td>50 : 1</td></tr>'
      + '<tr><td>Full House</td><td>25 : 1</td></tr>'
      + '<tr><td>Flush</td><td>10 : 1</td></tr>'
      + '</table>'
      + '<p>Standard 5-card ranking. A-2-3-4-5 is the lowest straight.</p>';
    return;
  }
  if (isDH()) {
    for (const el of holdBits) el.hidden = true;
    if (extra) extra.hidden = true;
    if (!extraH) {
      extraH = document.createElement('div');
      extraH.id = 'paytable-dh';
      sheet.insertBefore(extraH, $('paytable-close'));
    }
    extraH.hidden = false;
    extraH.innerHTML = "<h2>Desert Hold'em</h2>"
      + '<p>Heads-up Hold\'em against the dealer. Post equal Ante and Blind bets, plus the optional Mesa Trips side bet. You get 2 cards face up, the dealer 2 face down, and 5 community cards go in the middle.</p>'
      + '<table>'
      + '<tr><td>Preflop (no community cards)</td><td>Bet 4× · Bet 3× · Check</td></tr>'
      + '<tr><td>Flop (3 community cards)</td><td>Bet 2× · Check</td></tr>'
      + '<tr><td>River (all 5 community cards)</td><td>Bet 1× · Fold</td></tr>'
      + '<tr><td>You beat the dealer</td><td>Play 1:1 · Ante 1:1 · Blind per paytable</td></tr>'
      + '<tr><td>Tie</td><td>Ante, Blind &amp; Play push</td></tr>'
      + '<tr><td>Dealer beats you</td><td>Ante, Blind &amp; Play lose</td></tr>'
      + '<tr><td>Dealer does not qualify (no pair)</td><td>Ante push · Play &amp; Blind still settle</td></tr>'
      + '<tr><td>Fold on the river</td><td>Ante &amp; Blind lose · Mesa Trips still pays</td></tr>'
      + '</table>'
      + '<h3 class="sbpt">Blind paytable (when you win)</h3>'
      + '<table>'
      + '<tr><td>Royal Flush</td><td>500 : 1</td></tr>'
      + '<tr><td>Straight Flush</td><td>50 : 1</td></tr>'
      + '<tr><td>Four of a Kind</td><td>10 : 1</td></tr>'
      + '<tr><td>Full House</td><td>3 : 1</td></tr>'
      + '<tr><td>Flush</td><td>3 : 2</td></tr>'
      + '<tr><td>Straight</td><td>1 : 1</td></tr>'
      + '<tr><td>Three of a Kind or less</td><td>Push</td></tr>'
      + '</table>'
      + '<h3 class="sbpt">Mesa Trips</h3>'
      + '<p>Optional side bet on your best 5-card hand. Pays on Three of a Kind or better, win or lose, and even if you fold.</p>'
      + '<table>'
      + '<tr><td>Royal Flush</td><td>50 : 1</td></tr>'
      + '<tr><td>Straight Flush</td><td>40 : 1</td></tr>'
      + '<tr><td>Four of a Kind</td><td>30 : 1</td></tr>'
      + '<tr><td>Full House</td><td>8 : 1</td></tr>'
      + '<tr><td>Flush</td><td>6 : 1</td></tr>'
      + '<tr><td>Straight</td><td>5 : 1</td></tr>'
      + '<tr><td>Three of a Kind</td><td>3 : 1</td></tr>'
      + '</table>'
      + '<p>Best 5 of 7 cards. A-2-3-4-5 is the lowest straight. The Play bet is a multiple of the Ante.</p>';
    return;
  }
  if (!isD3()) {
    if (extra) extra.hidden = true;
    for (const el of holdBits) el.hidden = false;
    return;
  }
  for (const el of holdBits) el.hidden = true;
  if (!extra) {
    extra = document.createElement('div');
    extra.id = 'paytable-d3';
    sheet.insertBefore(extra, $('paytable-close'));
  }
  extra.hidden = false;
  extra.innerHTML = '<h2>Desert 3-Card</h2>'
    + '<p>Post an Ante, then PLAY (match the Ante) or FOLD. Dealer qualifies with Queen-high or better.</p>'
    + '<table>'
    + '<tr><td>Player beats dealer</td><td>Ante 1:1 · Play 1:1</td></tr>'
    + '<tr><td>Tie</td><td>Ante push · Play push</td></tr>'
    + '<tr><td>Dealer beats player</td><td>Ante &amp; Play lose</td></tr>'
    + '<tr><td>Dealer does not qualify</td><td>Ante 1:1 · Play push</td></tr>'
    + '<tr><td>Ante bonus · Straight Flush</td><td>5 : 1</td></tr>'
    + '<tr><td>Ante bonus · Three of a Kind</td><td>4 : 1</td></tr>'
    + '<tr><td>Ante bonus · Straight</td><td>1 : 1</td></tr>'
    + '</table>'
    + '<h3 class="sbpt">Cactus Pair</h3>'
    + '<p>Optional side bet on your 3 cards. Pays on a Pair or better when you PLAY. Folding forfeits the Ante and Cactus Pair.</p>'
    + '<table>'
    + '<tr><td>Straight Flush</td><td>40 : 1</td></tr>'
    + '<tr><td>Three of a Kind</td><td>30 : 1</td></tr>'
    + '<tr><td>Straight</td><td>6 : 1</td></tr>'
    + '<tr><td>Flush</td><td>3 : 1</td></tr>'
    + '<tr><td>Pair</td><td>1 : 1</td></tr>'
    + '</table>'
    + '<p>3-card ranking: Straight Flush, Three of a Kind, Straight, Flush, Pair, High Card. A-2-3 is a straight, and a straight beats a flush.</p>';
}

// ---------- Pro Trainer: coach mode, quiz grading, stats, presets, Free vs Pro preview gate ----------
// Pro Preview is ON by default so the Pro features can be tested; "switch to free view" shows the locked upgrade card.
// No checkout exists yet. Play chips are always free.
type ProFeature = 'coach' | 'csv' | 'turbo' | 'mr' | 'replay' | 'host';
const live = new LiveClient();
let vrCodeDraft = '';
let renderLiveUi = () => {};
const COACH_KEY = 'mnp-coach-mode-v1';
const STATS_KEY = 'mnp-trainer-stats-v1';
const PRO_KEY = 'mnp-pro-preview-v1';
const TURBO_KEY = 'mnp-turbo-v1';
const BANK_KEY = 'mnp-start-bankroll-v1';
const BANK_PRESETS = [1000, 2500, 5000];
let proPreview = true;
let coachMode: CoachMode = 'off';
let turbo = false;
let startBankroll = START_BANKROLL;
let stats: SessionStats = emptyStats();
let lastGrade: DecisionRecord | null = null;
const lsGet = (k: string) => { try { return localStorage.getItem(k); } catch { return null; } };
const lsSet = (k: string, v: string) => { try { localStorage.setItem(k, v); } catch { /* ignore */ } };
{
  const pv = lsGet(PRO_KEY);
  if (pv === '0') proPreview = false;
  const cm = lsGet(COACH_KEY);
  if (cm === 'learn' || cm === 'quiz' || cm === 'count') coachMode = cm;
  turbo = lsGet(TURBO_KEY) === '1';
  const bk = Number(lsGet(BANK_KEY));
  if (BANK_PRESETS.includes(bk)) startBankroll = bk;
  try {
    const st = JSON.parse(lsGet(STATS_KEY) ?? 'null');
    if (st && typeof st.graded === 'number' && Array.isArray(st.log)) stats = { ...emptyStats(), ...st };
  } catch { /* ignore */ }
}
const LICENSE_ENFORCED = licenseEnforced();
let licensedPro = false;
const proUnlocked = () => (LICENSE_ENFORCED ? licensedPro : proPreview);
const coachOn = () => !live.inRoom && proUnlocked() && coachMode !== 'off';
function saveStats() { lsSet(STATS_KEY, JSON.stringify(stats)); }

// cards the deciding hand can see besides its own: the other hands' face-up cards
function otherVisibleCards(spot: string): Card[] {
  return game.spots.filter((s) => s.spot !== spot).flatMap((s) => s.cards);
}
let coachCache: { sig: string; ev: CoachEval } | null = null;
function currentCoachEval(): CoachEval | null {
  const cur = game.current;
  if (!cur || busy) return null;
  const bet2 = game.phase === 'decision2';
  if (bet2 && !game.revealed[0]) return null;
  const known = otherVisibleCards(cur.spot);
  const sig = game.phase + '|' + cur.cards.map(cardText).join('') + '|' + (bet2 ? cardText(game.community[0]) : '') + '|' + known.map(cardText).join('') + '|' + game.unit;
  if (coachCache && coachCache.sig === sig) return coachCache.ev;
  const ev = bet2 ? evaluateBet2(cur.cards, game.community[0], known, game.unit) : evaluateBet1(cur.cards, known, game.unit);
  coachCache = { sig, ev };
  return ev;
}

const betName = (bet: 1 | 2, choice: Choice) => (choice === 'hold' ? 'HOLD BET' : 'PULL BET ' + bet);
function learnText(ev: CoachEval): string {
  const head = 'Coach: ' + betName(ev.bet, ev.optimal);
  const edge = ev.tie ? ' (break-even)' : ev.optimal === 'hold' ? ' (+' + money2(ev.edgeDollars) + ' EV)' : ' (saves ' + money2(ev.edgeDollars) + ' EV)';
  return head + edge + ' · ' + ev.reason;
}
function gradeText(g: DecisionRecord): string {
  if (g.grade === 'optimal') return '✓ Optimal' + (g.tie ? ' · break-even, either choice' : ' · ' + betName(g.bet, g.choice)) ;
  return '✗ Mistake · optimal was ' + (g.optimal === 'hold' ? 'HOLD' : 'PULL BET ' + g.bet) + ' · −' + money2(g.evLostDollars) + ' EV';
}

// called from decide() before the game advances, while the decided hand is still current
function gradeCurrentDecision(pull: boolean) {
  if (!coachOn() || coachMode !== 'quiz') return;
  const cur = game.current;
  const ev = currentCoachEval();
  if (!cur || !ev) return;
  const bet2 = game.phase === 'decision2';
  const cards = cur.cards.map(cardText).join(' ') + (bet2 ? ' + ' + cardText(game.community[0]) : '');
  lastGrade = gradeDecision(ev, pull ? 'pull' : 'hold', { spot: cur.spot, cards, unit: game.unit });
  recordDecision(stats, lastGrade);
  saveStats();
}

function updateCoachHud() {
  const bar = $('coach') as HTMLButtonElement;
  const pullBtn = $('pull'), rideBtn = $('ride');
  pullBtn.classList.remove('coach-hint');
  rideBtn.classList.remove('coach-hint');
  const deciding = (game.phase === 'decision1' || game.phase === 'decision2') && !busy;
  let text = '', cls = '';
  if (coachOn() && coachMode === 'learn' && deciding) {
    const ev = currentCoachEval();
    if (ev) {
      text = learnText(ev);
      cls = ev.tie ? 'tie' : '';
      (ev.optimal === 'hold' ? rideBtn : pullBtn).classList.add('coach-hint');
    }
  } else if (coachOn() && coachMode === 'quiz') {
    if (lastGrade && (deciding || game.phase === 'showdown' || busy)) { text = gradeText(lastGrade); cls = 'quiz ' + (lastGrade.grade === 'optimal' ? 'good' : 'bad'); }
    else if (deciding) { text = 'Quiz: hold or pull? the grade shows after you choose'; cls = 'quiz'; }
  }
  bar.hidden = !text;
  if (bar.textContent !== text) bar.textContent = text;
  bar.className = 'coachbar' + (cls ? ' ' + cls : '');
  bar.dataset.coach = coachMode;
}

// one short line for the 3D board in VR
function coachBoardLine(): string {
  if (!coachOn() || !inVr()) return '';
  const deciding = (game.phase === 'decision1' || game.phase === 'decision2') && !busy;
  if (coachMode === 'learn' && deciding) { const ev = currentCoachEval(); return ev ? learnText(ev).toUpperCase() : ''; }
  if (coachMode === 'quiz') {
    if (lastGrade && (deciding || game.phase === 'showdown')) return ('QUIZ ' + gradeText(lastGrade)).toUpperCase();
    if (deciding) return 'QUIZ: HOLD OR PULL? GRADE SHOWS AFTER YOU CHOOSE';
  }
  return '';
}


// ---------- Desert 3-Card coach (Learn / Quiz), shares the Pro Trainer stats ----------
let d3Grade: DecisionRecord | null = null;
let d3CoachCache: { sig: string; ev: D3CoachEval } | null = null;
function currentD3CoachEval(): D3CoachEval | null {
  if (!isD3() || d3.phase !== 'decision' || busy || d3.player.length !== 3) return null;
  const sig = d3.player.map(cardText).join('') + '|' + d3.ante;
  if (d3CoachCache && d3CoachCache.sig === sig) return d3CoachCache.ev;
  const ev = evaluateDesert3Card(d3.player, [], d3.ante);
  d3CoachCache = { sig, ev };
  return ev;
}
function gradeDesertDecision(fold: boolean) {
  if (!coachOn() || coachMode !== 'quiz') return;
  const ev = currentD3CoachEval();
  if (!ev) return;
  const choice: Choice = fold ? 'fold' : 'play';
  const ok = ev.tie || choice === ev.optimal;
  const lost = ok ? 0 : ev.edgeUnits;
  d3Grade = {
    t: new Date().toISOString(), spot: 'center', bet: 1, cards: d3.player.map(cardText).join(' '),
    choice, optimal: ev.optimal, tie: ev.tie, grade: ok ? 'optimal' : 'mistake',
    evLostUnits: lost, evLostDollars: lost * d3.ante, holdEV: ev.playEV, unit: d3.ante, reason: 'Desert 3-Card · ' + ev.reason,
  };
  lastGrade = d3Grade;
  recordDecision(stats, d3Grade);
  saveStats();
}
function d3LearnText(ev: D3CoachEval): string {
  const head = 'Coach: ' + ev.optimal.toUpperCase();
  const edge = ev.tie ? ' (break-even)' : ' (' + (ev.optimal === 'play' ? '+' : 'saves ') + money2(ev.edgeDollars) + ' EV)';
  return head + edge + ' · ' + ev.reason;
}
function d3GradeText(g: DecisionRecord): string {
  if (g.grade === 'optimal') return '✓ Optimal' + (g.tie ? ' · break-even, either choice' : ' · ' + g.choice.toUpperCase());
  return '✗ Mistake · optimal was ' + g.optimal.toUpperCase() + ' · −' + money2(g.evLostDollars) + ' EV';
}

// ---------- HUD card tray (phone/desktop readability; hidden in VR) ----------
const SUIT_GLYPH: Record<string, string> = { S: '♠', H: '♥', D: '♦', C: '♣' };
function pcHtml(key: string | null, win = false) {
  if (!key) return '<div class="pc back" data-card="back" aria-label="face-down card"></div>';
  const suit = key.slice(-1), rank = key.slice(0, -1);
  const red = suit === 'H' || suit === 'D';
  return '<div class="pc' + (red ? ' red' : '') + (win ? ' win' : '') + '" data-card="' + key + '"><b>' + rank + '</b><i>' + SUIT_GLYPH[suit] + '</i></div>';
}
let traySig = '';
function updateTray() {
  const tray = $('tray');
  const p = game.phase;
  const showIt = !busy && game.spots.length > 0 && (p === 'decision1' || p === 'decision2' || p === 'showdown');
  tray.hidden = !showIt;
  if (!showIt) { traySig = ''; positionTray(); return; }
  const comm = game.community.map((c, i) => (game.revealed[i] ? rankKey(c) : null));
  let html = '';
  if (p === 'showdown') {
    html = '<div class="traybox show"><div class="srow comm"><span class="sname">SHARED</span><div class="grp">' + comm.map((k) => pcHtml(k)).join('') + '</div></div>';
    for (const st of game.spots) {
      const r = st.result;
      const win = Boolean(r && r.hand.odds > 0);
      const winning = new Set(win && r ? r.hand.winning : []);
      const cards = st.cards.map((c, i) => pcHtml(rankKey(c), winning.has(i))).join('');
      const badge = win && r ? r.hand.name + ' +' + money(r.returned) : 'No win';
      html += '<div class="srow" data-spot="' + st.spot + '"><span class="sname">' + st.spot.toUpperCase() + '</span><div class="grp">' + cards + '</div><span class="badge ' + (win ? 'win' : 'lose') + '">' + badge + '</span></div>';
    }
    html += sideBadgesHtml() + '</div>';
  } else {
    const cur = game.current ?? game.spots[0];
    const idx = game.spots.indexOf(cur);
    const label = game.spots.length > 1 ? cur.spot.toUpperCase() + '<small>HAND ' + (idx + 1) + '/' + game.spots.length + '</small>' : 'YOUR<small>CARDS</small>';
    html = '<div class="traybox"><div class="tlabel" data-spot="' + cur.spot + '">' + label + '</div><div class="grp">' + cur.cards.map((c) => pcHtml(rankKey(c))).join('') + '</div>' +
      '<div class="div"></div><div class="col"><div class="grp">' + comm.map((k) => pcHtml(k)).join('') + '</div><div class="clbl">SHARED</div></div>' + sideBadgesHtml() + '</div>';
  }
  const sig = p + html;
  if (sig !== traySig) { traySig = sig; tray.innerHTML = html; }
  tray.classList.toggle('show', p === 'showdown');
  positionTray();
}
// side-bet result badges: Desert Trio right after the deal, the showdown side bets at showdown
const shortHit = (h: string) => h.replace('Straight Flush', 'Str. Flush').replace('Three of a Kind', 'Trips').replace('Four of a Kind', 'Quads').replace('Suited Connectors', 'Suited Conn.').replace('All Court / Ace Cards', 'All Court/Ace').replace('All Same Suit', 'Same Suit').replace(/^All 3 win, (\d) Two Pair\+$/, 'all 3 win, $1 strong').replace('All 3 hands win', 'all 3 win');
function desertTrioBoardLine(): string {
  const rs = game.sideResults.filter((r) => r.when === 'deal');
  const paid = rs.reduce((n, r) => n + r.returned, 0);
  const hits = rs.filter((r) => r.odds > 0).map((r) => (r.spot ? r.spot.toUpperCase() + ' ' : '') + r.hit.toUpperCase() + ' ' + r.odds + ':1');
  return hits.length ? 'DESERT TRIO: ' + hits.join(' · ') + '  ·  PAID +' + money(paid) : 'DESERT TRIO: NO WIN';
}
function sideBadgesHtml(): string {
  const res = game.sideResults.filter((r) => game.phase === 'showdown' || r.when === 'deal');
  if (!res.length) return '';
  return '<div class="sbread" data-side-results="' + res.length + '">' + res.map((r) => {
    const win = r.odds > 0;
    const who = r.name + (r.spot && game.spots.length > 2 ? ' ' + r.spot[0].toUpperCase() : r.spot ? ' ' + r.spot : '');
    const txt = win ? who + ' · ' + shortHit(r.hit) + ' ' + r.odds + ':1 +' + money(r.returned) : who + ' · no win';
    return '<span class="sbb ' + (win ? 'win' : 'lose') + '" data-side="' + r.id + '">' + txt + '</span>';
  }).join('') + '</div>';
}
function positionTray() {
  const bottom = $('bottom').getBoundingClientRect();
  document.documentElement.style.setProperty('--tray-bottom', Math.round(innerHeight - bottom.top + 6) + 'px');
}
function rankKey(c: Card) { return rankShort(c.rank) + c.suit; }

// ---------- UI sync ----------
const banner = $('banner');

function refreshDesert() {
  const p = d3.phase;
  const betting = p === 'betting';
  const deciding = p === 'decision';
  const show = p === 'showdown';
  const rebuyNeeded = d3.needsRebuy;
  const vr = inVr();
  game.bankroll = d3.bankroll;

  $('bankroll').textContent = money(d3.bankroll);
  const stake = deciding ? d3.ante + d3.cactus : show && !d3.folded ? d3.ante + d3.play + d3.cactus : 0;
  $('stake').textContent = money(stake);
  updateDesertCactusPill(betting && !rebuyNeeded);
  let status = d3.message;
  if (busy && deciding) status = 'dealing…';
  if (busy && show) status = 'dealer flips…';
  $('status').textContent = status;

  for (const b of document.querySelectorAll<HTMLButtonElement>('#chips .chip')) {
    const u = Number(b.dataset.unit);
    b.classList.toggle('sel', u === d3.unit);
    b.disabled = !betting || busy;
  }
  const dealBtn = $('deal') as HTMLButtonElement;
  dealBtn.hidden = !betting || rebuyNeeded;
  dealBtn.textContent = 'deal ' + money(d3.postedCost);
  dealBtn.disabled = busy || !d3.canDeal;
  const pullBtn = $('pull') as HTMLButtonElement, rideBtn = $('ride') as HTMLButtonElement;
  pullBtn.hidden = !deciding; rideBtn.hidden = !deciding;
  pullBtn.disabled = busy; rideBtn.disabled = busy || !d3.canPlay;
  pullBtn.textContent = 'fold';
  rideBtn.textContent = 'play ' + money(d3.ante);
  const nextBtn = $('next') as HTMLButtonElement, rebuyBtn = $('rebuy') as HTMLButtonElement;
  nextBtn.hidden = !show || rebuyNeeded || busy;
  rebuyBtn.hidden = !(rebuyNeeded && !busy);
  ($('mute') as HTMLButtonElement).textContent = sfx.muted ? 'sfx off' : 'sfx on';
  ($('reset-settings') as HTMLButtonElement).disabled = !canReset();
  const startTxt = money(startBankroll);
  if (($('reset') as HTMLButtonElement).textContent !== 'reset ' + startTxt) {
    $('reset').textContent = 'reset ' + startTxt;
    $('reset-settings').textContent = 'reset chips (' + startTxt + ')';
    $('rebuy').textContent = 'rebuy ' + startTxt;
  }
  ($('reset') as HTMLButtonElement).disabled = !canReset();
  updateMusicHud();
  ($('hands') as HTMLElement).hidden = true;

  for (const b of buttons) {
    switch (b.action) {
      case 'unit5': case 'unit25': case 'unit100': {
        const u = Number(b.action.slice(4));
        refreshButton(b, '$' + u, true, betting && !busy, u === d3.unit);
        break;
      }
      case 'mute': refreshButton(b, sfx.muted ? 'SFX OFF' : 'SFX', true, true); break;
      case 'music': refreshButton(b, musicLabel(), true, true, music.enabled); break;
      case 'musicNext': refreshButton(b, 'NEXT ♫', true, true); break;
      case 'tableDown': refreshButton(b, 'TABLE − ' + TABLE_LEVEL_NAMES[tableLevel], renderer.xr.isPresenting, tableLevel > 0); break;
      case 'tableUp': refreshButton(b, 'TABLE + ' + TABLE_LEVEL_NAMES[tableLevel], renderer.xr.isPresenting, tableLevel < TABLE_LEVELS.length - 1); break;
      case 'reset': refreshButton(b, 'RESET ' + (startBankroll >= 1000 ? '$' + startBankroll / 1000 + 'K' : money(startBankroll)), renderer.xr.isPresenting, canReset()); break;
      case 'hands1': case 'hands2': case 'hands3': refreshButton(b, b.action.slice(5) + 'H', false); break;
      case 'deal': refreshButton(b, 'DEAL ' + money(d3.postedCost), betting && !rebuyNeeded, d3.canDeal); break;
      case 'pull': refreshButton(b, 'FOLD', deciding, !busy); break;
      case 'ride': refreshButton(b, 'PLAY ' + money(d3.ante), deciding, !busy && d3.canPlay); break;
      case 'next': refreshButton(b, 'NEXT HAND', show && !rebuyNeeded && !busy); break;
      case 'rebuy': refreshButton(b, 'REBUY ' + money(startBankroll), rebuyNeeded && !busy); break;
      case 'vrSettings': refreshButton(b, 'SETTINGS', vr, true, panelOpen && panelTab === 'settings'); break;
      case 'vrSideBets': refreshButton(b, 'CACTUS', vr, betting && !busy, d3.cactusOn); break;
      case 'vrCoach': refreshButton(b, 'COACH ' + (proUnlocked() ? coachMode.toUpperCase() : 'OFF'), vr, true, coachOn()); break;
      default:
        if (String(b.action).startsWith('side:')) refreshButton(b, b.label, false);
    }
  }
  if (panelOpen && !vr) closePanel();
  panelMesh.visible = panelOpen && vr;
  drawPanel();

  let head = 'DESERT 3-CARD · POST ANTE, THEN DEAL';
  let detail = 'ante ' + money(d3.unit) + (d3.cactusOn ? '  ·  cactus pair ' + money(d3.unit) : '') + '  ·  bankroll ' + money(d3.bankroll);
  let highlight: string | null = null;
  if (deciding && !busy) { head = 'YOUR 3 CARDS: PLAY OR FOLD'; detail = evaluate3(d3.player).name + '  ·  ante ' + money(d3.ante) + (d3.cactus ? '  ·  cactus ' + money(d3.cactus) : ''); }
  if (show && !busy && d3.result) {
    head = d3.result.text.toUpperCase();
    highlight = d3.folded ? null : d3.result.playerHand.name;
    const net = d3.roundNet;
    detail = 'net ' + (net >= 0 ? '+' : '−') + money(Math.abs(net)) + '  ·  bankroll ' + money(d3.bankroll);
  }
  if (rebuyNeeded && betting) { head = 'OUT OF CHIPS'; detail = 'press rebuy'; }
  else if (betting && !d3.canDeal) { head = 'NOT ENOUGH CHIPS FOR ANTE + PLAY'; detail = 'lower the ante or reset chips'; }
  board.draw(head, detail, highlight, 'DESERT 3-CARD  ·  ANTE / PLAY VS DEALER', D3_BOARD_ROWS);
  updateCoachStrip(d3CoachBoardLine());
  updateD3CoachHud();
  banner.hidden = true;
  updateDesertTray();
  renderModePickers();
}

let cactusPillSig = '';
function updateDesertCactusPill(showBetting: boolean) {
  const box = $('sidebets');
  box.hidden = !showBetting;
  if (!showBetting) { cactusPillSig = ''; sidePillSig = ''; box.innerHTML = ''; return; }
  const sig = 'cactus:' + (d3.cactusOn ? 1 : 0) + ':' + d3.unit + ':' + (busy ? 1 : 0);
  if (sig === cactusPillSig) return;
  cactusPillSig = sig;
  sidePillSig = '';
  box.innerHTML = '';
  const b = document.createElement('button');
  b.className = 'sbpill' + (d3.cactusOn ? ' on' : '');
  b.dataset.side = 'cactusPair';
  b.disabled = busy;
  b.setAttribute('aria-label', 'Cactus Pair side bet ' + (d3.cactusOn ? money(d3.unit) : 'off'));
  b.innerHTML = '<span class="sn"></span><span class="sv"></span>';
  b.querySelector('.sn')!.textContent = 'Cactus Pair';
  b.querySelector('.sv')!.textContent = d3.cactusOn ? money(d3.unit) : 'off';
  b.addEventListener('click', () => { sfx.unlock(); toggleCactus(); });
  box.appendChild(b);
}

function updateD3CoachHud() {
  const bar = $('coach') as HTMLButtonElement;
  const pullBtn = $('pull'), rideBtn = $('ride');
  pullBtn.classList.remove('coach-hint');
  rideBtn.classList.remove('coach-hint');
  const deciding = d3.phase === 'decision' && !busy;
  let text = '', cls = '';
  if (coachOn() && coachMode === 'learn' && deciding) {
    const ev = currentD3CoachEval();
    if (ev) {
      text = d3LearnText(ev);
      cls = ev.tie ? 'tie' : '';
      (ev.optimal === 'play' ? rideBtn : pullBtn).classList.add('coach-hint');
    }
  } else if (coachOn() && coachMode === 'quiz') {
    if (d3Grade && (deciding || d3.phase === 'showdown' || busy)) { text = d3GradeText(d3Grade); cls = 'quiz ' + (d3Grade.grade === 'optimal' ? 'good' : 'bad'); }
    else if (deciding) { text = 'Quiz: play or fold? the grade shows after you choose'; cls = 'quiz'; }
  }
  bar.hidden = !text;
  if (bar.textContent !== text) bar.textContent = text;
  bar.className = 'coachbar' + (cls ? ' ' + cls : '');
  bar.dataset.coach = coachMode;
}

function d3CoachBoardLine(): string {
  if (!coachOn() || !inVr()) return '';
  const deciding = d3.phase === 'decision' && !busy;
  if (coachMode === 'learn' && deciding) { const ev = currentD3CoachEval(); return ev ? d3LearnText(ev).toUpperCase() : ''; }
  if (coachMode === 'quiz') {
    if (d3Grade && (deciding || d3.phase === 'showdown')) return ('QUIZ ' + d3GradeText(d3Grade)).toUpperCase();
    if (deciding) return 'QUIZ: PLAY OR FOLD? GRADE SHOWS AFTER YOU CHOOSE';
  }
  return '';
}

function updateDesertTray() {
  const tray = $('tray');
  const p = d3.phase;
  const showIt = !busy && d3.player.length === 3 && (p === 'decision' || p === 'showdown');
  tray.hidden = !showIt;
  if (!showIt) { traySig = ''; positionTray(); return; }
  const dealerUp = p === 'showdown';
  const dealer = d3.dealer.map((c) => pcHtml(dealerUp ? rankKey(c) : null)).join('');
  const you = d3.player.map((c) => pcHtml(rankKey(c))).join('');
  let html = '<div class="traybox' + (p === 'showdown' ? ' show' : '') + '"><div class="tlabel">YOU<small>' + (d3.player.length === 3 ? evaluate3(d3.player).name.toUpperCase() : '') + '</small></div><div class="grp">' + you + '</div>'
    + '<div class="div"></div><div class="col"><div class="grp">' + dealer + '</div><div class="clbl">DEALER</div></div>';
  if (p === 'showdown' && d3.result) {
    const win = d3.roundNet > 0;
    html += '<span class="badge ' + (win ? 'win' : 'lose') + '">' + (d3.folded ? 'Folded' : d3.result.playerHand.name) + '</span>';
  }
  html += '</div>';
  const sig = 'd3' + p + html;
  if (sig !== traySig) { traySig = sig; tray.innerHTML = html; }
  tray.classList.toggle('show', p === 'showdown');
  positionTray();
}


let dhPhaseBeforeGesture = 'betting';
let vpGesturePhaseBefore = 'betting';
function holdemButtonsFor(phase: string): { ride: string } {
  if (phase === 'preflop') return { ride: 'BET 4×' };
  if (phase === 'flop') return { ride: 'BET 2×' };
  return { ride: 'BET 1×' };
}
function hideBet3Button() { for (const b of buttons) if (b.action === 'bet3') b.mesh.visible = false; }

// ---------- Desert Hold'em table ----------
// Player's 2 hole cards at center-front, dealer's 2 across the table, 5 community cards in a row between them.
const dhBoardViews = [new CardView(), new CardView(), new CardView()];
const DH_PLAYER = [-0.052, 0.052].map((x) => ({ x, z: 0.15 }));
const DH_DEALER = [-0.052, 0.052].map((x) => ({ x, z: -0.27 }));
const DH_BOARD = [-0.2, -0.1, 0, 0.1, 0.2].map((x) => ({ x, z: -0.035 }));
const DH_CIRCLES = [
  { x: -0.285, z: 0.345, label: 'A', caption: 'ANTE', captionAbove: true, captionDx: -0.045 },
  { x: -0.095, z: 0.345, label: 'B', caption: 'BLIND', captionAbove: true, captionDx: -0.03 },
  { x: 0.095, z: 0.345, label: 'P', caption: 'PLAY', captionAbove: true, captionDx: 0.03 },
  { x: 0.285, z: 0.345, label: 'T', caption: 'TRIPS', captionAbove: true, captionDx: 0.045 },
];
const dhBoardView = (i: number) => (i < 2 ? communityViews[i] : dhBoardViews[i - 2]);

function drawHoldemFelt() {
  const slots: { x: number; z: number; w: number; h: number }[] = [];
  for (const p of [...DH_PLAYER, ...DH_DEALER, ...DH_BOARD]) slots.push({ x: p.x, z: p.z, w: CARD_W + 0.012, h: CARD_H + 0.012 });
  const mat = feltMarks.material as THREE.MeshBasicMaterial;
  mat.map?.dispose();
  mat.map = feltTexture(DH_CIRCLES, slots);
  mat.needsUpdate = true;
}

function clearHoldemViews() {
  for (const c of dhBoardViews) { c.root.visible = false; c.lift = 0; }
}

function updateHoldemChips() {
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const sc = new THREE.Vector3(1, 1, 1);
  const pos = new THREE.Vector3();
  const col = new THREE.Color();
  let n = 0;
  const perStack = dh.unit === 5 ? 2 : dh.unit === 25 ? 3 : 4;
  const live = dh.phase !== 'betting';
  const settled = dh.phase === 'showdown';
  const flags = [
    live && dh.ante > 0,
    live && dh.blind > 0,
    settled && !dh.folded && dh.play > 0,
    live && dh.trips > 0,
  ];
  const amounts = [dh.ante || dh.unit, dh.blind || dh.unit, dh.play, dh.trips || dh.unit];
  for (let i = 0; i < 9; i++) chipLabels[i].visible = false;
  for (let i = 0; i < 4; i++) {
    if (!flags[i]) continue;
    const pt = DH_CIRCLES[i];
    for (let k = 0; k < perStack; k++) {
      const y = FELT_Y + 0.0018 + k * 0.0036;
      m.compose(pos.set(pt.x, y, pt.z), q, sc);
      chipMesh.setMatrixAt(n, m);
      chipMesh.setColorAt(n, col.setHex(CHIP_COLORS[dh.unit] ?? 0x1f8f4e));
      m.compose(pos.set(pt.x, y + 0.0006, pt.z), q, sc);
      chipStripe.setMatrixAt(n, m);
      n++;
    }
    const lbl = chipLabels[i];
    lbl.visible = true;
    lbl.scale.set(0.06, 0.03, 1);
    // sit the amount label on the rail side of the circle so the ANTE / BLIND / PLAY / TRIPS captions above stay readable
    lbl.position.set(pt.x, FELT_Y + 0.03 + perStack * 0.0036, pt.z + 0.062);
    setLabel(lbl, money(amounts[i]));
  }
  chipMesh.count = n; chipStripe.count = n;
  chipMesh.instanceMatrix.needsUpdate = true; chipStripe.instanceMatrix.needsUpdate = true;
  if (chipMesh.instanceColor) chipMesh.instanceColor.needsUpdate = true;
}

function dealHoldem() {
  if (busy) return;
  if (dh.phase === 'showdown') dh.nextHand();
  if (!dh.deal()) { refresh(); return; }
  game.bankroll = dh.bankroll;
  sfx.chip();
  busy = true;
  lastGrade = null;
  dhGrade = null;
  save();
  clearTable();
  clearHoldemViews();
  drawFeltMarks(game.handCount);
  dh.player.forEach((card, i) => flyCard(hole.center[i], card, { ...DH_PLAYER[i], rot: 0, scale: 1 }, true, i * 0.1));
  dh.dealer.forEach((card, i) => flyCard(dealerViews[i], card, { ...DH_DEALER[i], rot: 0, scale: 1 }, false, (2 + i) * 0.1));
  dh.board.forEach((card, i) => flyCard(dhBoardView(i), card, { ...DH_BOARD[i], rot: 0, scale: 1 }, false, (4 + i) * 0.1));
  tween(0.01, () => {}, 9 * 0.1 + 0.75, () => { busy = false; refresh(); });
  refresh();
}

// flip a list of face-down cards, then run after()
function flipViews(views: CardView[], after: () => void) {
  const todo = views.filter((c) => !c.faceUp);
  if (!todo.length) { after(); return; }
  busy = true;
  todo.forEach((c, i) => {
    tween(0.42, (k) => {
      c.flip.rotation.z = Math.PI * (1 - ease(k));
      c.root.position.y = FELT_Y + 0.002 + CARD_LIFT + Math.sin(k * Math.PI) * 0.05;
    }, i * 0.1, () => {
      c.faceUp = true;
      c.root.position.y = FELT_Y + 0.002 + CARD_LIFT;
      if (i === todo.length - 1) { sfx.flip(); after(); }
    });
  });
}


function finishHoldemReveal() {
  busy = false;
  if (dh.phase === 'showdown') {
    const net = dh.roundNet;
    if (net > 0) sfx.win((dh.result?.blindOdds ?? 0) >= 10 || (dh.result?.tripsOdds ?? 0) >= 30);
    else if (!dh.folded && net < 0) sfx.lose();
  }
  refresh();
}

// kind: 'primary' = bet 4x / 2x / 1x, 'bet3' = bet 3x (preflop), 'pass' = check / fold
function decideHoldem(kind: 'primary' | 'bet3' | 'pass') {
  if (busy || !dh.deciding) return;
  if (performance.now() < decisionLockUntil) { decisionLocks++; return; }
  const street = dh.phase as HStreet;
  let choice: HChoice;
  let ok = false;
  const revealedBefore = dh.revealed;
  if (kind === 'pass') {
    choice = street === 'river' ? 'fold' : 'check';
    gradeHoldemDecision(choice);
    ok = street === 'river' ? dh.fold() : dh.check();
  } else {
    const mult = kind === 'bet3' ? 3 : street === 'preflop' ? 4 : street === 'flop' ? 2 : 1;
    choice = ('bet' + mult) as HChoice;
    if (!dh.canBet(mult)) { refresh(); return; }
    gradeHoldemDecision(choice);
    ok = dh.bet(mult);
  }
  if (!ok) return;
  game.bankroll = dh.bankroll;
  if (kind === 'pass') sfx.pull(); else sfx.chip();
  save();
  refresh();
  const flips: CardView[] = [];
  for (let i = revealedBefore; i < dh.revealed; i++) flips.push(dhBoardView(i));
  if (dh.phase === 'showdown' && !dh.folded) flips.push(dealerViews[0], dealerViews[1]);
  flipViews(flips, finishHoldemReveal);
}

function nextHoldem() {
  if (busy || dh.phase !== 'showdown') return;
  dh.nextHand();
  clearTable();
  clearHoldemViews();
  sfx.click();
  refresh();
}

function toggleTrips() {
  if (!isDH() || busy) return;
  if (dh.toggleTrips()) { sfx.chip(); refresh(); }
}

// ---------- Desert Hold'em coach (Learn / Quiz), shares the Pro Trainer stats ----------
let dhGrade: DecisionRecord | null = null;
let dhCoachCache: { sig: string; ev: HCoachEval } | null = null;
function currentDHCoachEval(): HCoachEval | null {
  if (!isDH() || !dh.deciding || busy || dh.player.length !== 2) return null;
  const street = dh.phase as HStreet;
  const sig = street + '|' + dh.player.map(cardText).join('') + '|' + dh.board.slice(0, dh.revealed).map(cardText).join('') + '|' + dh.ante;
  if (dhCoachCache && dhCoachCache.sig === sig) return dhCoachCache.ev;
  const ev = evaluateDesertHoldem(street, dh.player, dh.board.slice(0, dh.revealed), dh.ante);
  dhCoachCache = { sig, ev };
  return ev;
}
function gradeHoldemDecision(choice: HChoice) {
  if (!coachOn() || coachMode !== 'quiz') return;
  const ev = currentDHCoachEval();
  if (!ev) return;
  const ok = ev.tie || choice === ev.optimal;
  // chart streets have no EV gap: count a mistake as 1 ante. 3x instead of 4x is a smaller slip.
  let lost = 0;
  if (!ok) lost = ev.street === 'river' ? ev.edgeUnits : choice === 'bet3' && ev.optimal === 'bet4' ? 0.5 : 1;
  const shown = [...dh.player, ...dh.board.slice(0, dh.revealed)].map(cardText).join(' ');
  dhGrade = {
    t: new Date().toISOString(), spot: 'center', bet: ev.street === 'preflop' ? 1 : 2, cards: shown,
    choice: choice as unknown as Choice, optimal: ev.optimal as unknown as Choice, tie: ev.tie, grade: ok ? 'optimal' : 'mistake',
    evLostUnits: lost, evLostDollars: lost * dh.ante, holdEV: ev.betEV ?? 0, unit: dh.ante,
    reason: "Desert Hold'em " + ev.street + ' · ' + ev.reason,
  };
  lastGrade = dhGrade;
  recordDecision(stats, dhGrade);
  saveStats();
}
const hLabel = (c: string) => hChoiceLabel(c as HChoice);
function dhLearnText(ev: HCoachEval): string {
  let edge = '';
  if (ev.street === 'river' && ev.betEV !== null) edge = ev.tie ? ' (break-even)' : ' (' + (ev.optimal === 'bet1' ? '+' : 'saves ') + money2(ev.edgeDollars) + ' EV)';
  return 'Coach: ' + hLabel(ev.optimal) + edge + ' · ' + ev.reason;
}
function dhGradeText(g: DecisionRecord): string {
  if (g.grade === 'optimal') return '✓ Optimal' + (g.tie ? ' · break-even, either choice' : ' · ' + hLabel(g.choice));
  return '✗ Mistake · optimal was ' + hLabel(g.optimal) + (g.evLostDollars > 0 ? ' · −' + money2(g.evLostDollars) + ' EV' : '');
}
// which HUD / 3D button carries the optimal choice
function dhOptimalButton(ev: HCoachEval): 'ride' | 'bet3' | 'pull' {
  if (ev.optimal === 'bet3') return 'bet3';
  if (ev.optimal === 'check' || ev.optimal === 'fold') return 'pull';
  return 'ride';
}

function updateDHCoachHud() {
  const bar = $('coach') as HTMLButtonElement;
  const pullBtn = $('pull'), rideBtn = $('ride'), bet3Btn = $('bet3');
  pullBtn.classList.remove('coach-hint');
  rideBtn.classList.remove('coach-hint');
  bet3Btn.classList.remove('coach-hint');
  const deciding = dh.deciding && !busy;
  let text = '', cls = '';
  if (coachOn() && coachMode === 'learn' && deciding) {
    const ev = currentDHCoachEval();
    if (ev) {
      text = dhLearnText(ev);
      cls = ev.tie ? 'tie' : '';
      $(dhOptimalButton(ev)).classList.add('coach-hint');
    }
  } else if (coachOn() && coachMode === 'quiz') {
    if (dhGrade && (deciding || dh.phase === 'showdown' || busy)) { text = dhGradeText(dhGrade); cls = 'quiz ' + (dhGrade.grade === 'optimal' ? 'good' : 'bad'); }
    else if (deciding) { text = 'Quiz: choose your play, the grade shows after you choose'; cls = 'quiz'; }
  }
  bar.hidden = !text;
  if (bar.textContent !== text) bar.textContent = text;
  bar.className = 'coachbar' + (cls ? ' ' + cls : '');
  bar.dataset.coach = coachMode;
}

function dhCoachBoardLine(): string {
  if (!coachOn() || !inVr()) return '';
  const deciding = dh.deciding && !busy;
  if (coachMode === 'learn' && deciding) { const ev = currentDHCoachEval(); return ev ? dhLearnText(ev).toUpperCase() : ''; }
  if (coachMode === 'quiz') {
    if (dhGrade && (deciding || dh.phase === 'showdown')) return ('QUIZ ' + dhGradeText(dhGrade)).toUpperCase();
    if (deciding) return 'QUIZ: CHOOSE YOUR PLAY, GRADE SHOWS AFTER YOU CHOOSE';
  }
  return '';
}

function updateHoldemTray() {
  const tray = $('tray');
  const p = dh.phase;
  const showIt = !busy && dh.player.length === 2 && p !== 'betting';
  tray.hidden = !showIt;
  if (!showIt) { traySig = ''; positionTray(); return; }
  const done = p === 'showdown';
  const dealerUp = done && !dh.folded;
  const dealer = dh.dealer.map((c) => pcHtml(dealerUp ? rankKey(c) : null)).join('');
  const board = dh.board.map((c, i) => pcHtml(i < dh.revealed ? rankKey(c) : null)).join('');
  const you = dh.player.map((c) => pcHtml(rankKey(c))).join('');
  const youName = done ? evaluateBest([...dh.player, ...dh.board]).name.toUpperCase() : '';
  let html = '<div class="traybox dh' + (done ? ' show' : '') + '">'
    + '<div class="srow comm"><span class="sname">DEALER</span><div class="grp">' + dealer + '</div></div>'
    + '<div class="srow comm"><span class="sname">BOARD</span><div class="grp">' + board + '</div></div>'
    + '<div class="srow"><span class="sname">YOU</span><div class="grp">' + you + '</div>'
    + (done && dh.result ? '<span class="badge ' + (dh.roundNet > 0 ? 'win' : 'lose') + '">' + (dh.folded ? 'Folded' : youName) + '</span>' : '')
    + '</div></div>';
  html = html.replace('traybox dh', 'traybox dh show'); // compact 3-row tray, same as the showdown layout
  const sig = 'dh' + p + html;
  if (sig !== traySig) { traySig = sig; tray.innerHTML = html; }
  tray.classList.toggle('show', true);
  positionTray();
}

let tripsPillSig = '';
function updateTripsPill(showBetting: boolean) {
  const box = $('sidebets');
  box.hidden = !showBetting;
  if (!showBetting) { tripsPillSig = ''; cactusPillSig = ''; sidePillSig = ''; box.innerHTML = ''; return; }
  const sig = 'trips:' + (dh.tripsOn ? 1 : 0) + ':' + dh.unit + ':' + (busy ? 1 : 0);
  if (sig === tripsPillSig) return;
  tripsPillSig = sig;
  cactusPillSig = ''; sidePillSig = '';
  box.innerHTML = '';
  const b = document.createElement('button');
  b.className = 'sbpill' + (dh.tripsOn ? ' on' : '');
  b.dataset.side = 'mesaTrips';
  b.disabled = busy;
  b.setAttribute('aria-label', 'Mesa Trips side bet ' + (dh.tripsOn ? money(dh.unit) : 'off'));
  b.innerHTML = '<span class="sn"></span><span class="sv"></span>';
  b.querySelector('.sn')!.textContent = 'Mesa Trips';
  b.querySelector('.sv')!.textContent = dh.tripsOn ? money(dh.unit) : 'off';
  b.addEventListener('click', () => { sfx.unlock(); toggleTrips(); });
  box.appendChild(b);
}

// labels for the three decision buttons on the current street
function holdemButtons(): { ride: string; bet3: boolean; pull: string } {
  if (dh.phase === 'preflop') return { ride: 'BET 4× ' + money(dh.ante * 4), bet3: true, pull: 'CHECK' };
  if (dh.phase === 'flop') return { ride: 'BET 2× ' + money(dh.ante * 2), bet3: false, pull: 'CHECK' };
  return { ride: 'BET 1× ' + money(dh.ante), bet3: false, pull: 'FOLD' };
}

function refreshHoldem() {
  const p = dh.phase;
  const betting = p === 'betting';
  const deciding = dh.deciding;
  const show = p === 'showdown';
  const rebuyNeeded = dh.needsRebuy;
  const vr = inVr();
  game.bankroll = dh.bankroll;

  $('bankroll').textContent = money(dh.bankroll);
  $('stake').textContent = money(betting ? 0 : dh.inPlay);
  updateTripsPill(betting && !rebuyNeeded);
  let status = dh.message;
  if (busy && p !== 'betting' && p !== 'showdown' && dh.revealed === 0 && dh.player.length === 2 && !dhBoardView(0).root.visible) status = 'dealing…';
  if (busy && show) status = 'cards flip…';
  if (busy && deciding && dhBoardView(0).root.visible) status = 'cards flip…';
  $('status').textContent = status;

  for (const b of document.querySelectorAll<HTMLButtonElement>('#chips .chip')) {
    const u = Number(b.dataset.unit);
    b.classList.toggle('sel', u === dh.unit);
    b.disabled = !betting || busy;
  }
  const dealBtn = $('deal') as HTMLButtonElement;
  dealBtn.hidden = !betting || rebuyNeeded;
  dealBtn.textContent = 'deal ' + money(dh.postedCost);
  dealBtn.disabled = busy || !dh.canDeal;
  const pullBtn = $('pull') as HTMLButtonElement, rideBtn = $('ride') as HTMLButtonElement, bet3Btn = $('bet3') as HTMLButtonElement;
  const hb = holdemButtons();
  pullBtn.hidden = !deciding; rideBtn.hidden = !deciding;
  bet3Btn.hidden = !(deciding && hb.bet3);
  pullBtn.disabled = busy; rideBtn.disabled = busy; bet3Btn.disabled = busy;
  pullBtn.textContent = hb.pull.toLowerCase();
  rideBtn.textContent = hb.ride.toLowerCase().replace('×', '×');
  bet3Btn.textContent = 'bet 3× ' + money(dh.ante * 3);
  const nextBtn = $('next') as HTMLButtonElement, rebuyBtn = $('rebuy') as HTMLButtonElement;
  nextBtn.hidden = !show || rebuyNeeded || busy;
  rebuyBtn.hidden = !(rebuyNeeded && !busy);
  ($('mute') as HTMLButtonElement).textContent = sfx.muted ? 'sfx off' : 'sfx on';
  ($('reset-settings') as HTMLButtonElement).disabled = !canReset();
  const startTxt = money(startBankroll);
  if (($('reset') as HTMLButtonElement).textContent !== 'reset ' + startTxt) {
    $('reset').textContent = 'reset ' + startTxt;
    $('reset-settings').textContent = 'reset chips (' + startTxt + ')';
    $('rebuy').textContent = 'rebuy ' + startTxt;
  }
  ($('reset') as HTMLButtonElement).disabled = !canReset();
  updateMusicHud();
  ($('hands') as HTMLElement).hidden = true;

  for (const b of buttons) {
    switch (b.action) {
      case 'unit5': case 'unit25': case 'unit100': {
        const u = Number(b.action.slice(4));
        refreshButton(b, '$' + u, true, betting && !busy, u === dh.unit);
        break;
      }
      case 'mute': refreshButton(b, sfx.muted ? 'SFX OFF' : 'SFX', true, true); break;
      case 'music': refreshButton(b, musicLabel(), true, true, music.enabled); break;
      case 'musicNext': refreshButton(b, 'NEXT ♫', true, true); break;
      case 'tableDown': refreshButton(b, 'TABLE − ' + TABLE_LEVEL_NAMES[tableLevel], renderer.xr.isPresenting, tableLevel > 0); break;
      case 'tableUp': refreshButton(b, 'TABLE + ' + TABLE_LEVEL_NAMES[tableLevel], renderer.xr.isPresenting, tableLevel < TABLE_LEVELS.length - 1); break;
      case 'reset': refreshButton(b, 'RESET ' + (startBankroll >= 1000 ? '$' + startBankroll / 1000 + 'K' : money(startBankroll)), renderer.xr.isPresenting, canReset()); break;
      case 'hands1': case 'hands2': case 'hands3': refreshButton(b, b.action.slice(5) + 'H', false); break;
      case 'deal': refreshButton(b, 'DEAL ' + money(dh.postedCost), betting && !rebuyNeeded, dh.canDeal); break;
      case 'pull': refreshButton(b, hb.pull, deciding, !busy); break;
      case 'ride': refreshButton(b, hb.ride, deciding, !busy); break;
      case 'bet3': refreshButton(b, 'BET 3× ' + money(dh.ante * 3), deciding && hb.bet3, !busy); break;
      case 'next': refreshButton(b, 'NEXT HAND', show && !rebuyNeeded && !busy); break;
      case 'rebuy': refreshButton(b, 'REBUY ' + money(startBankroll), rebuyNeeded && !busy); break;
      case 'vrSettings': refreshButton(b, 'SETTINGS', vr, true, panelOpen && panelTab === 'settings'); break;
      case 'vrSideBets': refreshButton(b, 'TRIPS', vr, betting && !busy, dh.tripsOn); break;
      case 'vrCoach': refreshButton(b, 'COACH ' + (proUnlocked() ? coachMode.toUpperCase() : 'OFF'), vr, true, coachOn()); break;
      default:
        if (String(b.action).startsWith('side:')) refreshButton(b, b.label, false);
    }
  }
  for (const id of SIDE_BET_IDS) refreshSidePad(sidePads.get(id)!, id, false);
  if (panelOpen && !vr) closePanel();
  panelMesh.visible = panelOpen && vr;
  drawPanel();

  let head = "DESERT HOLD'EM · POST ANTE + BLIND, THEN DEAL";
  let detail = 'ante ' + money(dh.unit) + ' + blind ' + money(dh.unit) + (dh.tripsOn ? '  ·  mesa trips ' + money(dh.unit) : '') + '  ·  bankroll ' + money(dh.bankroll);
  let highlight: string | null = null;
  if (deciding && !busy) {
    head = p === 'preflop' ? 'PREFLOP: BET 4×, BET 3× OR CHECK' : p === 'flop' ? 'FLOP: BET 2× OR CHECK' : 'RIVER: BET 1× OR FOLD';
    const seen = dh.board.slice(0, dh.revealed);
    const handName = seen.length >= 3 ? evaluateBest([...dh.player, ...seen]).name : dh.player[0].rank === dh.player[1].rank ? 'pocket ' + rankShort(dh.player[0].rank) + rankShort(dh.player[1].rank) : dh.player.map(rankKey).join(' ');
    detail = handName + '  ·  ante + blind ' + money(dh.ante + dh.blind) + (dh.trips ? '  ·  mesa trips ' + money(dh.trips) : '');
  }
  if (show && !busy && dh.result) {
    head = dh.result.text.toUpperCase();
    highlight = dh.folded ? null : dh.result.playerHand.name;
    const net = dh.roundNet;
    detail = 'net ' + (net >= 0 ? '+' : '−') + money(Math.abs(net)) + '  ·  bankroll ' + money(dh.bankroll);
  }
  if (rebuyNeeded && betting) { head = 'OUT OF CHIPS'; detail = 'press rebuy'; }
  else if (betting && !dh.canDeal) { head = 'NOT ENOUGH CHIPS FOR ANTE + BLIND + 4× PLAY'; detail = 'lower the chip or reset chips'; }
  board.draw(head, detail, highlight, "DESERT HOLD'EM  ·  HEADS-UP VS DEALER", DH_BOARD_ROWS);
  updateCoachStrip(dhCoachBoardLine());
  updateDHCoachHud();
  banner.hidden = true;
  updateHoldemTray();
  renderModePickers();
}

const DH_BOARD_ROWS: [string, string][] = [
  ['Blind: Royal Flush', '500 : 1'],
  ['Blind: Straight Flush', '50 : 1'],
  ['Blind: Four of a Kind', '10 : 1'],
  ['Blind: Full House', '3 : 1'],
  ['Blind: Flush', '3 : 2'],
  ['Blind: Straight', '1 : 1'],
  ['Dealer qualifies', 'Pair or better'],
  ['Mesa Trips: Royal Flush', '50 : 1'],
  ['Mesa Trips: Straight Flush', '40 : 1'],
  ['Mesa Trips: Four of a Kind', '30 : 1'],
];

// ---------- Desert 5-Card Stud table ----------
// Player's 5 cards face up at center-front; dealer's 5 across the table, leftmost 4 face down, 5th (rightmost) face up.
const dsExtraViews = [new CardView(), new CardView(), new CardView(), new CardView()];
const DS_PLAYER = [-0.2, -0.1, 0, 0.1, 0.2].map((x) => ({ x, z: 0.15 }));
const DS_DEALER = [-0.2, -0.1, 0, 0.1, 0.2].map((x) => ({ x, z: -0.15 }));
const DS_CIRCLES = [
  { x: -0.2, z: 0.345, label: 'A', caption: 'ANTE', captionAbove: true, captionDx: -0.03 },
  { x: 0, z: 0.345, label: 'R', caption: 'RAISE', captionAbove: true, captionDx: 0 },
  { x: 0.2, z: 0.345, label: 'S', caption: 'BONUS', captionAbove: true, captionDx: 0.03 },
];
const dsPlayerView = (i: number) => (i < 3 ? hole.center[i] : dsExtraViews[i - 3]);
const dsDealerView = (i: number) => (i < 3 ? dealerViews[i] : dsExtraViews[i - 1]);

function drawStudFelt() {
  const slots: { x: number; z: number; w: number; h: number }[] = [];
  for (const p of [...DS_PLAYER, ...DS_DEALER]) slots.push({ x: p.x, z: p.z, w: CARD_W + 0.008, h: CARD_H + 0.012 });
  const mat = feltMarks.material as THREE.MeshBasicMaterial;
  mat.map?.dispose();
  mat.map = feltTexture(DS_CIRCLES, slots);
  mat.needsUpdate = true;
}

function clearStudViews() {
  for (const c of dsExtraViews) { c.root.visible = false; c.lift = 0; }
}

function updateStudChips() {
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const sc = new THREE.Vector3(1, 1, 1);
  const pos = new THREE.Vector3();
  const col = new THREE.Color();
  let n = 0;
  const perStack = ds.unit === 5 ? 2 : ds.unit === 25 ? 3 : 4;
  const live = ds.phase !== 'betting';
  const settled = ds.phase === 'showdown';
  const flags = [
    live && ds.ante > 0 && !(settled && ds.folded),
    settled && !ds.folded && ds.raise > 0,
    live && ds.bonus > 0,
  ];
  const amounts = [ds.ante || ds.unit, ds.raise, ds.bonus || ds.unit];
  for (let i = 0; i < 9; i++) chipLabels[i].visible = false;
  for (let i = 0; i < 3; i++) {
    if (!flags[i]) continue;
    const pt = DS_CIRCLES[i];
    for (let k = 0; k < perStack; k++) {
      const y = FELT_Y + 0.0018 + k * 0.0036;
      m.compose(pos.set(pt.x, y, pt.z), q, sc);
      chipMesh.setMatrixAt(n, m);
      chipMesh.setColorAt(n, col.setHex(CHIP_COLORS[ds.unit] ?? 0x1f8f4e));
      m.compose(pos.set(pt.x, y + 0.0006, pt.z), q, sc);
      chipStripe.setMatrixAt(n, m);
      n++;
    }
    const lbl = chipLabels[i];
    lbl.visible = true;
    lbl.scale.set(0.06, 0.03, 1);
    lbl.position.set(pt.x, FELT_Y + 0.03 + perStack * 0.0036, pt.z + 0.062);
    setLabel(lbl, money(amounts[i]));
  }
  chipMesh.count = n; chipStripe.count = n;
  chipMesh.instanceMatrix.needsUpdate = true; chipStripe.instanceMatrix.needsUpdate = true;
  if (chipMesh.instanceColor) chipMesh.instanceColor.needsUpdate = true;
}

function dealStud() {
  if (busy) return;
  if (ds.phase === 'showdown') ds.nextHand();
  if (!ds.deal()) { refresh(); return; }
  game.bankroll = ds.bankroll;
  sfx.chip();
  busy = true;
  lastGrade = null;
  dsGrade = null;
  save();
  clearTable();
  drawFeltMarks(game.handCount);
  ds.player.forEach((card, i) => flyCard(dsPlayerView(i), card, { ...DS_PLAYER[i], rot: 0, scale: 1 }, true, i * 0.09));
  ds.dealer.forEach((card, i) => flyCard(dsDealerView(i), card, { ...DS_DEALER[i], rot: 0, scale: 1 }, i === 4, (5 + i) * 0.09));
  tween(0.01, () => {}, 10 * 0.09 + 0.75, () => { busy = false; refresh(); });
  refresh();
}

function finishStudReveal() {
  busy = false;
  if (ds.phase === 'showdown') {
    const net = ds.roundNet;
    if (net > 0) sfx.win((ds.result?.raiseOdds ?? 0) >= 7 || (ds.result?.bonusOdds ?? 0) >= 50);
    else if (!ds.folded && net < 0) sfx.lose();
  }
  refresh();
}

// pull = FOLD, ride = RAISE 2x
function decideStud(fold: boolean) {
  if (busy || !ds.deciding) return;
  if (performance.now() < decisionLockUntil) { decisionLocks++; return; }
  if (!fold && !ds.canRaise) { refresh(); return; }
  gradeStudDecision(fold ? 'fold' : 'raise');
  const ok = fold ? ds.fold() : ds.raiseBet();
  if (!ok) return;
  game.bankroll = ds.bankroll;
  if (fold) sfx.pull(); else sfx.chip();
  save();
  refresh();
  if (fold) { finishStudReveal(); return; }
  flipViews([0, 1, 2, 3].map(dsDealerView), finishStudReveal);
}

function nextStud() {
  if (busy || ds.phase !== 'showdown') return;
  ds.nextHand();
  clearTable();
  sfx.click();
  refresh();
}

function toggleBonus() {
  if (!isDS() || busy) return;
  if (ds.toggleBonus()) { sfx.chip(); refresh(); }
}

// ---------- Desert 5-Card Stud coach (Learn / Quiz), shares the Pro Trainer stats ----------
let dsGrade: DecisionRecord | null = null;
let dsCoachCache: { sig: string; ev: SCoachEval } | null = null;
function currentDSCoachEval(): SCoachEval | null {
  if (!isDS() || !ds.deciding || busy || ds.player.length !== 5 || !ds.dealerUp) return null;
  const sig = ds.player.map(cardText).join('') + '|' + cardText(ds.dealerUp);
  if (dsCoachCache && dsCoachCache.sig === sig) return dsCoachCache.ev;
  const ev = evaluateDesert5Stud(ds.player, ds.dealerUp);
  dsCoachCache = { sig, ev };
  return ev;
}
function gradeStudDecision(choice: SChoice) {
  if (!coachOn() || coachMode !== 'quiz') return;
  const ev = currentDSCoachEval();
  if (!ev) return;
  const ok = choice === ev.optimal;
  const lost = ok ? 0 : 1; // chart strategy: count a mistake as 1 ante
  const shown = ds.player.map(cardText).join(' ') + (ds.dealerUp ? ' vs ' + cardText(ds.dealerUp) : '');
  dsGrade = {
    t: new Date().toISOString(), spot: 'center', bet: 1, cards: shown,
    choice: choice as unknown as Choice, optimal: ev.optimal as unknown as Choice, tie: false, grade: ok ? 'optimal' : 'mistake',
    evLostUnits: lost, evLostDollars: lost * ds.ante, holdEV: 0, unit: ds.ante,
    reason: 'Desert 5-Card Stud · ' + ev.reason,
  };
  lastGrade = dsGrade;
  recordDecision(stats, dsGrade);
  saveStats();
}
const sLabel = (c: string) => sChoiceLabel(c as SChoice);
function dsLearnText(ev: SCoachEval): string { return 'Coach: ' + sLabel(ev.optimal) + ' · ' + ev.reason; }
function dsGradeText(g: DecisionRecord): string {
  if (g.grade === 'optimal') return '✓ Optimal · ' + sLabel(g.choice);
  return '✗ Mistake · optimal was ' + sLabel(g.optimal);
}

function updateDSCoachHud() {
  const bar = $('coach') as HTMLButtonElement;
  const pullBtn = $('pull'), rideBtn = $('ride'), bet3Btn = $('bet3');
  pullBtn.classList.remove('coach-hint');
  rideBtn.classList.remove('coach-hint');
  bet3Btn.classList.remove('coach-hint');
  const deciding = ds.deciding && !busy;
  let text = '', cls = '';
  if (coachOn() && coachMode === 'learn' && deciding) {
    const ev = currentDSCoachEval();
    if (ev) {
      text = dsLearnText(ev);
      $(ev.optimal === 'raise' ? 'ride' : 'pull').classList.add('coach-hint');
    }
  } else if (coachOn() && coachMode === 'quiz') {
    if (dsGrade && (deciding || ds.phase === 'showdown' || busy)) { text = dsGradeText(dsGrade); cls = 'quiz ' + (dsGrade.grade === 'optimal' ? 'good' : 'bad'); }
    else if (deciding) { text = 'Quiz: choose your play, the grade shows after you choose'; cls = 'quiz'; }
  }
  bar.hidden = !text;
  if (bar.textContent !== text) bar.textContent = text;
  bar.className = 'coachbar' + (cls ? ' ' + cls : '');
  bar.dataset.coach = coachMode;
}

function dsCoachBoardLine(): string {
  if (!coachOn() || !inVr()) return '';
  const deciding = ds.deciding && !busy;
  if (coachMode === 'learn' && deciding) { const ev = currentDSCoachEval(); return ev ? dsLearnText(ev).toUpperCase() : ''; }
  if (coachMode === 'quiz') {
    if (dsGrade && (deciding || ds.phase === 'showdown')) return ('QUIZ ' + dsGradeText(dsGrade)).toUpperCase();
    if (deciding) return 'QUIZ: CHOOSE YOUR PLAY, GRADE SHOWS AFTER YOU CHOOSE';
  }
  return '';
}

function updateStudTray() {
  const tray = $('tray');
  const p = ds.phase;
  const showIt = !busy && ds.player.length === 5 && p !== 'betting';
  tray.hidden = !showIt;
  if (!showIt) { traySig = ''; positionTray(); return; }
  const done = p === 'showdown';
  const dealerUp = done && !ds.folded;
  const dealer = ds.dealer.map((c, i) => pcHtml(dealerUp || i === 4 ? rankKey(c) : null)).join('');
  const you = ds.player.map((c) => pcHtml(rankKey(c))).join('');
  const youName = ds.player.length === 5 ? evaluate5(ds.player).name.toUpperCase() : '';
  const html = '<div class="traybox dh show">'
    + '<div class="srow comm"><span class="sname">DEALER</span><div class="grp">' + dealer + '</div></div>'
    + '<div class="srow"><span class="sname">YOU</span><div class="grp">' + you + '</div>'
    + '<span class="badge ' + (done && ds.result && ds.roundNet > 0 ? 'win' : done ? 'lose' : '') + '">' + (done && ds.folded ? 'Folded' : youName) + '</span>'
    + '</div></div>';
  const sig = 'ds' + p + html;
  if (sig !== traySig) { traySig = sig; tray.innerHTML = html; }
  tray.classList.toggle('show', true);
  positionTray();
}

let bonusPillSig = '';
function updateBonusPill(showBetting: boolean) {
  const box = $('sidebets');
  box.hidden = !showBetting;
  if (!showBetting) { bonusPillSig = ''; tripsPillSig = ''; cactusPillSig = ''; sidePillSig = ''; box.innerHTML = ''; return; }
  const sig = 'saguaro:' + (ds.bonusOn ? 1 : 0) + ':' + ds.unit + ':' + (busy ? 1 : 0);
  if (sig === bonusPillSig) return;
  bonusPillSig = sig;
  tripsPillSig = ''; cactusPillSig = ''; sidePillSig = '';
  box.innerHTML = '';
  const b = document.createElement('button');
  b.className = 'sbpill' + (ds.bonusOn ? ' on' : '');
  b.dataset.side = 'saguaroBonus';
  b.disabled = busy;
  b.setAttribute('aria-label', 'Saguaro Bonus side bet ' + (ds.bonusOn ? money(ds.unit) : 'off'));
  b.innerHTML = '<span class="sn"></span><span class="sv"></span>';
  b.querySelector('.sn')!.textContent = 'Saguaro Bonus';
  b.querySelector('.sv')!.textContent = ds.bonusOn ? money(ds.unit) : 'off';
  b.addEventListener('click', () => { sfx.unlock(); toggleBonus(); });
  box.appendChild(b);
}

const DS_BOARD_ROWS: [string, string][] = [
  ['Raise: Royal Flush', '100 : 1'],
  ['Raise: Straight Flush', '50 : 1'],
  ['Raise: Four of a Kind', '20 : 1'],
  ['Raise: Full House', '7 : 1'],
  ['Raise: Flush', '5 : 1'],
  ['Raise: Straight', '4 : 1'],
  ['Dealer qualifies', 'Ace-King high'],
  ['Saguaro: Royal Flush', '500 : 1'],
  ['Saguaro: Straight Flush', '100 : 1'],
  ['Saguaro: Flush', '10 : 1'],
];

function refreshStud() {
  const p = ds.phase;
  const betting = p === 'betting';
  const deciding = p === 'decision';
  const show = p === 'showdown';
  const rebuyNeeded = ds.needsRebuy;
  const vr = inVr();
  game.bankroll = ds.bankroll;

  $('bankroll').textContent = money(ds.bankroll);
  $('stake').textContent = money(betting ? 0 : ds.folded ? ds.ante + ds.bonus : ds.inPlay);
  updateBonusPill(betting && !rebuyNeeded);
  let status = ds.message;
  if (busy && deciding) status = 'dealing…';
  if (busy && show && !ds.folded) status = 'dealer cards flip…';
  $('status').textContent = status;

  for (const b of document.querySelectorAll<HTMLButtonElement>('#chips .chip')) {
    const u = Number(b.dataset.unit);
    b.classList.toggle('sel', u === ds.unit);
    b.disabled = !betting || busy;
  }
  const dealBtn = $('deal') as HTMLButtonElement;
  dealBtn.hidden = !betting || rebuyNeeded;
  dealBtn.textContent = 'deal ' + money(ds.postedCost);
  dealBtn.disabled = busy || !ds.canDeal;
  const pullBtn = $('pull') as HTMLButtonElement, rideBtn = $('ride') as HTMLButtonElement, bet3Btn = $('bet3') as HTMLButtonElement;
  pullBtn.hidden = !deciding; rideBtn.hidden = !deciding;
  bet3Btn.hidden = true; hideBet3Button();
  pullBtn.disabled = busy; rideBtn.disabled = busy || !ds.canRaise;
  pullBtn.textContent = 'fold';
  rideBtn.textContent = 'raise 2× ' + money(ds.ante * 2);
  const nextBtn = $('next') as HTMLButtonElement, rebuyBtn = $('rebuy') as HTMLButtonElement;
  nextBtn.hidden = !show || rebuyNeeded || busy;
  rebuyBtn.hidden = !(rebuyNeeded && !busy);
  ($('mute') as HTMLButtonElement).textContent = sfx.muted ? 'sfx off' : 'sfx on';
  ($('reset-settings') as HTMLButtonElement).disabled = !canReset();
  const startTxt = money(startBankroll);
  if (($('reset') as HTMLButtonElement).textContent !== 'reset ' + startTxt) {
    $('reset').textContent = 'reset ' + startTxt;
    $('reset-settings').textContent = 'reset chips (' + startTxt + ')';
    $('rebuy').textContent = 'rebuy ' + startTxt;
  }
  ($('reset') as HTMLButtonElement).disabled = !canReset();
  updateMusicHud();
  ($('hands') as HTMLElement).hidden = true;

  for (const b of buttons) {
    switch (b.action) {
      case 'unit5': case 'unit25': case 'unit100': {
        const u = Number(b.action.slice(4));
        refreshButton(b, '$' + u, true, betting && !busy, u === ds.unit);
        break;
      }
      case 'mute': refreshButton(b, sfx.muted ? 'SFX OFF' : 'SFX', true, true); break;
      case 'music': refreshButton(b, musicLabel(), true, true, music.enabled); break;
      case 'musicNext': refreshButton(b, 'NEXT ♫', true, true); break;
      case 'tableDown': refreshButton(b, 'TABLE − ' + TABLE_LEVEL_NAMES[tableLevel], renderer.xr.isPresenting, tableLevel > 0); break;
      case 'tableUp': refreshButton(b, 'TABLE + ' + TABLE_LEVEL_NAMES[tableLevel], renderer.xr.isPresenting, tableLevel < TABLE_LEVELS.length - 1); break;
      case 'reset': refreshButton(b, 'RESET ' + (startBankroll >= 1000 ? '$' + startBankroll / 1000 + 'K' : money(startBankroll)), renderer.xr.isPresenting, canReset()); break;
      case 'hands1': case 'hands2': case 'hands3': refreshButton(b, b.action.slice(5) + 'H', false); break;
      case 'deal': refreshButton(b, 'DEAL ' + money(ds.postedCost), betting && !rebuyNeeded, ds.canDeal); break;
      case 'pull': refreshButton(b, 'FOLD', deciding, !busy); break;
      case 'ride': refreshButton(b, 'RAISE 2× ' + money(ds.ante * 2), deciding, !busy && ds.canRaise); break;
      case 'bet3': refreshButton(b, b.label, false); break;
      case 'next': refreshButton(b, 'NEXT HAND', show && !rebuyNeeded && !busy); break;
      case 'rebuy': refreshButton(b, 'REBUY ' + money(startBankroll), rebuyNeeded && !busy); break;
      case 'vrSettings': refreshButton(b, 'SETTINGS', vr, true, panelOpen && panelTab === 'settings'); break;
      case 'vrSideBets': refreshButton(b, 'BONUS', vr, betting && !busy, ds.bonusOn); break;
      case 'vrCoach': refreshButton(b, 'COACH ' + (proUnlocked() ? coachMode.toUpperCase() : 'OFF'), vr, true, coachOn()); break;
      default:
        if (String(b.action).startsWith('side:')) refreshButton(b, b.label, false);
    }
  }
  for (const id of SIDE_BET_IDS) refreshSidePad(sidePads.get(id)!, id, false);
  if (panelOpen && !vr) closePanel();
  panelMesh.visible = panelOpen && vr;
  drawPanel();

  let head = 'DESERT 5-CARD STUD · POST ANTE, THEN DEAL';
  let detail = 'ante ' + money(ds.unit) + (ds.bonusOn ? '  ·  saguaro bonus ' + money(ds.unit) : '') + '  ·  bankroll ' + money(ds.bankroll);
  let highlight: string | null = null;
  if (deciding && !busy) {
    head = 'RAISE 2× OR FOLD';
    detail = evaluate5(ds.player).name + '  ·  dealer shows ' + (ds.dealerUp ? rankKey(ds.dealerUp) : '') + '  ·  ante ' + money(ds.ante) + (ds.bonus ? '  ·  saguaro ' + money(ds.bonus) : '');
  }
  if (show && !busy && ds.result) {
    head = ds.result.text.toUpperCase();
    highlight = ds.folded ? null : ds.result.playerHand.name;
    const net = ds.roundNet;
    detail = 'net ' + (net >= 0 ? '+' : '−') + money(Math.abs(net)) + '  ·  bankroll ' + money(ds.bankroll);
  }
  if (rebuyNeeded && betting) { head = 'OUT OF CHIPS'; detail = 'press rebuy'; }
  else if (betting && !ds.canDeal) { head = 'NOT ENOUGH CHIPS FOR ANTE + 2× RAISE'; detail = 'lower the chip or reset chips'; }
  board.draw(head, detail, highlight, 'DESERT 5-CARD STUD  ·  5 CARDS VS DEALER', DS_BOARD_ROWS);
  updateCoachStrip(dsCoachBoardLine());
  updateDSCoachHud();
  banner.hidden = true;
  updateStudTray();
  renderModePickers();
}


// ---------- Jacks or Better table (video poker) ----------
const vp = new JacksOrBetterGame();
const VP_POS = [-0.22, -0.11, 0, 0.11, 0.22].map((x) => ({ x, z: 0.02 }));
const vpView = (i: number) => dsPlayerView(i);
const VP_CIRCLE = { x: 0, z: 0.3, label: '', caption: 'BET', captionAbove: true, captionDx: 0 };
const vpHoldBadges: THREE.Sprite[] = [];
const vpHintRings: THREE.Mesh[] = [];
for (let i = 0; i < 5; i++) {
  const b = labelSprite(256, 96);
  b.scale.set(0.075, 0.028, 1);
  b.visible = false;
  vpHoldBadges.push(b);
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.052, 0.062, 32), new THREE.MeshBasicMaterial({ color: 0x5ad1ff, transparent: true, opacity: 0.9, side: THREE.DoubleSide }));
  ring.rotation.x = -Math.PI / 2;
  ring.visible = false;
  scene.add(ring);
  vpHintRings.push(ring);
}
function setBadgeText(s: THREE.Sprite, text: string, bg: string, fg: string) {
  const c = s.userData.canvas as HTMLCanvasElement;
  if (s.userData.text === text) return;
  s.userData.text = text;
  const ctx = c.getContext('2d')!;
  ctx.clearRect(0, 0, 256, 96);
  ctx.fillStyle = bg;
  ctx.beginPath(); ctx.roundRect(3, 3, 250, 90, 40); ctx.fill();
  ctx.lineWidth = 6; ctx.strokeStyle = '#fff4c8';
  ctx.beginPath(); ctx.roundRect(3, 3, 250, 90, 40); ctx.stroke();
  ctx.fillStyle = fg; ctx.font = 'bold 58px Arial'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(text, 128, 50);
  (s.material.map as THREE.Texture).needsUpdate = true;
}
// 5 VR HOLD pads on the felt, one in front of each card
const vpHoldPads: Btn3D[] = [0, 1, 2, 3, 4].map((i) => makeButton(('hold' + i) as Action, 'HOLD', 'dark', VP_POS[i].x, 0.8, 0.27, 0.1, 0.055));
for (const p of vpHoldPads) p.mesh.visible = false;

function drawVpFelt() {
  const slots = VP_POS.map((p) => ({ x: p.x, z: p.z, w: CARD_W + 0.008, h: CARD_H + 0.012 }));
  const mat = feltMarks.material as THREE.MeshBasicMaterial;
  mat.map?.dispose();
  mat.map = feltTexture([VP_CIRCLE], slots);
  mat.needsUpdate = true;
}

function clearVpViews() {
  for (const b of vpHoldBadges) b.visible = false;
  for (const r of vpHintRings) r.visible = false;
}

function updateVpChips() {
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const sc = new THREE.Vector3(1, 1, 1);
  const pos = new THREE.Vector3();
  const col = new THREE.Color();
  let n = 0;
  for (let i = 0; i < 9; i++) chipLabels[i].visible = false;
  if (vp.phase !== 'betting' && vp.bet > 0) {
    const perStack = Math.min(5, vp.coins);
    for (let k = 0; k < perStack; k++) {
      const y = FELT_Y + 0.0018 + k * 0.0036;
      m.compose(pos.set(VP_CIRCLE.x, y, VP_CIRCLE.z), q, sc);
      chipMesh.setMatrixAt(n, m);
      chipMesh.setColorAt(n, col.setHex(CHIP_COLORS[vp.unit] ?? 0x1f8f4e));
      m.compose(pos.set(VP_CIRCLE.x, y + 0.0006, VP_CIRCLE.z), q, sc);
      chipStripe.setMatrixAt(n, m);
      n++;
    }
    const lbl = chipLabels[0];
    lbl.visible = true;
    lbl.scale.set(0.06, 0.03, 1);
    lbl.position.set(VP_CIRCLE.x, FELT_Y + 0.03 + perStack * 0.0036, VP_CIRCLE.z + 0.062);
    setLabel(lbl, money(vp.bet));
  }
  chipMesh.count = n; chipStripe.count = n;
  chipMesh.instanceMatrix.needsUpdate = true; chipStripe.instanceMatrix.needsUpdate = true;
  if (chipMesh.instanceColor) chipMesh.instanceColor.needsUpdate = true;
}

// HOLD badges + Learn hint rings follow the cards
function updateVpMarkers() {
  const live = isVP() && vp.cards.length === 5 && vp.phase !== 'betting' && !busy;
  const learn = live && vp.holding && coachOn() && coachMode === 'learn';
  const ev = learn ? currentVPCoachEval() : null;
  for (let i = 0; i < 5; i++) {
    const v = vpView(i);
    const held = live && vp.held[i];
    const wantLift = held ? 0.012 : 0;
    if (v.lift !== wantLift && v.root.visible) { v.root.position.y += wantLift - v.lift; v.lift = wantLift; }
    const badge = vpHoldBadges[i];
    badge.visible = Boolean(held && v.root.visible);
    if (badge.visible) {
      setBadgeText(badge, 'HOLD', '#c8321e', '#fff6d8');
      badge.position.set(VP_POS[i].x, FELT_Y + 0.1, VP_POS[i].z - 0.085);
    }
    const ring = vpHintRings[i];
    ring.visible = Boolean(ev && ev.bestHoldIndices.includes(i) && v.root.visible);
    if (ring.visible) ring.position.set(VP_POS[i].x, FELT_Y + 0.003, VP_POS[i].z);
  }
  const showPads = isVP() && vp.holding && !busy && inVr();
  vpHoldPads.forEach((p, i) => refreshButton(p, vp.held[i] ? 'HELD' : 'HOLD', showPads, showPads, vp.held[i]));
}

function dealVp() {
  if (busy) return;
  if (vp.phase === 'showdown') vp.nextHand();
  if (!vp.deal()) { refresh(); return; }
  game.bankroll = vp.bankroll;
  sfx.chip();
  busy = true;
  lastGrade = null;
  vpGrade = null;
  save();
  clearTable();
  drawFeltMarks(game.handCount);
  vp.cards.forEach((card, i) => flyCard(vpView(i), card, { ...VP_POS[i], rot: 0, scale: 1.15 }, true, i * 0.09));
  tween(0.01, () => {}, 5 * 0.09 + 0.75, () => { busy = false; refresh(); });
  refresh();
}

function toggleVpHold(i: number) {
  if (!isVP() || busy || !vp.holding) return;
  if (vp.toggleHold(i)) { sfx.click(); refresh(); }
}

function clearVpHolds() {
  if (!isVP() || busy || !vp.holding) return;
  if (vp.clearHolds()) { sfx.click(); refresh(); }
}

function applyVpHint() {
  if (!isVP() || busy || !vp.holding || !coachOn() || coachMode !== 'learn') return;
  const ev = currentVPCoachEval();
  if (!ev) return;
  vp.setHoldMask(ev.bestMask);
  sfx.click();
  refresh();
}

function drawVp() {
  if (!isVP() || busy || !vp.holding) return;
  const mask = vp.holdMask;
  gradeVpDecision(mask);
  const before = vp.cards.slice();
  if (!vp.draw()) return;
  game.bankroll = vp.bankroll;
  save();
  busy = true;
  let d = 0;
  for (let i = 0; i < 5; i++) {
    if (vp.held[i]) continue;
    const v = vpView(i);
    const card = vp.cards[i];
    void before;
    tween(0.16, (k) => { v.flip.rotation.z = Math.PI * ease(k); }, d * 0.1, () => {
      v.setCard(card);
      tween(0.16, (k) => { v.flip.rotation.z = Math.PI * (1 - ease(k)); }, 0, () => { v.faceUp = true; sfx.card(); });
    });
    d++;
  }
  refresh();
  tween(0.01, () => {}, d * 0.1 + 0.4, () => {
    busy = false;
    const net = vp.roundNet;
    if ((vp.result?.coinsWon ?? 0) > vp.coins) sfx.win((vp.result?.rank === 'royal') || (vp.result?.coinsWon ?? 0) >= 25 * vp.coins);
    else if (net < 0 && (vp.result?.coinsWon ?? 0) === 0) sfx.lose();
    refresh();
  });
}

function nextVp() {
  if (busy || vp.phase !== 'showdown') return;
  vp.nextHand();
  clearTable();
  sfx.click();
  refresh();
}

function setVpCoins(n: number) {
  if (!isVP() || busy) return;
  if (vp.phase === 'showdown') vp.nextHand();
  if (vp.setCoins(n)) { sfx.chip(); clearTable(); refresh(); }
}

// ---------- Jacks or Better coach (exact EV over all 32 hold masks) ----------
let vpGrade: DecisionRecord | null = null;
let vpCoachCache: { sig: string; ev: VPCoachEval } | null = null;
function currentVPCoachEval(): VPCoachEval | null {
  if (!isVP() || !vp.holding || vp.dealt.length !== 5) return null;
  const sig = vp.dealt.map(cardText).join('') + '|' + vp.coins;
  if (vpCoachCache && vpCoachCache.sig === sig) return vpCoachCache.ev;
  const ev = evaluateJacksOrBetter(vp.dealt, vp.coins);
  vpCoachCache = { sig, ev };
  return ev;
}
function gradeVpDecision(mask: number) {
  if (!coachOn() || coachMode !== 'quiz') return;
  const ev = currentVPCoachEval();
  if (!ev) return;
  const chosen = ev.evForMask(mask);
  const lost = Math.max(0, ev.bestEv - chosen);
  const ok = lost < 1e-9;
  vpGrade = {
    t: new Date().toISOString(), spot: 'center', bet: 1, cards: vp.dealt.map(cardText).join(' '),
    choice: maskLabel(vp.dealt, mask) as unknown as Choice, optimal: ev.bestLabel as unknown as Choice, tie: false, grade: ok ? 'optimal' : 'mistake',
    evLostUnits: lost, evLostDollars: lost * vp.unit, holdEV: chosen, unit: vp.unit,
    reason: 'Jacks or Better · you: ' + maskLabel(vp.dealt, mask) + ' · best: ' + ev.bestLabel,
  };
  lastGrade = vpGrade;
  recordDecision(stats, vpGrade);
  saveStats();
}
function vpLearnText(ev: VPCoachEval): string { return 'Coach: ' + ev.bestLabel + ' · EV ' + ev.bestEv.toFixed(2) + ' coins'; }
function vpGradeText(g: DecisionRecord): string {
  if (g.grade === 'optimal') return '✓ Optimal · ' + String(g.choice);
  return '✗ Mistake · best was ' + String(g.optimal) + ' · EV lost ' + g.evLostUnits.toFixed(2) + ' coins (' + money2(g.evLostDollars) + ')';
}

function updateVPCoachHud() {
  const bar = $('coach') as HTMLButtonElement;
  const pullBtn = $('pull'), rideBtn = $('ride'), bet3Btn = $('bet3');
  pullBtn.classList.remove('coach-hint');
  rideBtn.classList.remove('coach-hint');
  bet3Btn.classList.remove('coach-hint');
  const holding = vp.holding && !busy;
  let text = '', cls = '';
  if (coachOn() && coachMode === 'learn' && holding) {
    const ev = currentVPCoachEval();
    if (ev) text = vpLearnText(ev);
  } else if (coachOn() && coachMode === 'quiz') {
    if (vpGrade && (vp.phase === 'showdown' || busy)) { text = vpGradeText(vpGrade); cls = 'quiz ' + (vpGrade.grade === 'optimal' ? 'good' : 'bad'); }
    else if (holding) { text = 'Quiz: pick your holds, the grade shows after you draw'; cls = 'quiz'; }
  }
  bar.hidden = !text;
  if (bar.textContent !== text) bar.textContent = text;
  bar.className = 'coachbar' + (cls ? ' ' + cls : '');
  bar.dataset.coach = coachMode;
}

function vpCoachBoardLine(): string {
  if (!coachOn() || !inVr()) return '';
  const holding = vp.holding && !busy;
  if (coachMode === 'learn' && holding) { const ev = currentVPCoachEval(); return ev ? vpLearnText(ev).toUpperCase() : ''; }
  if (coachMode === 'quiz') {
    if (vpGrade && vp.phase === 'showdown') return ('QUIZ ' + vpGradeText(vpGrade)).toUpperCase();
    if (holding) return 'QUIZ: PICK YOUR HOLDS, GRADE SHOWS AFTER YOU DRAW';
  }
  return '';
}

function updateVpTray() {
  const tray = $('tray');
  const showIt = !busy && vp.cards.length === 5 && vp.phase !== 'betting';
  tray.hidden = !showIt;
  if (!showIt) { traySig = ''; positionTray(); return; }
  const holding = vp.holding;
  const learn = holding && coachOn() && coachMode === 'learn';
  const ev = learn ? currentVPCoachEval() : null;
  const cols = vp.cards.map((c, i) => {
    const held = vp.held[i];
    const hint = Boolean(ev && ev.bestHoldIndices.includes(i));
    return '<button type="button" class="vpcol' + (held ? ' held' : '') + (hint ? ' hint' : '') + '" data-vp-hold="' + i + '" aria-pressed="' + held + '" aria-label="card ' + (i + 1) + ' ' + rankKey(c) + (held ? ' held' : '') + '"' + (holding ? '' : ' disabled') + '>'
      + '<span class="vphold">' + (held ? 'HELD' : holding ? 'HOLD' : '&nbsp;') + '</span>'
      + pcHtml(rankKey(c))
      + '<span class="vphint">' + (hint ? 'BEST' : '&nbsp;') + '</span>'
      + '</button>';
  }).join('');
  const name = vp.phase === 'showdown' && vp.result ? vp.result.name.toUpperCase() + (vp.result.coinsWon ? ' · ' + vp.result.coinsWon + ' COINS' : '') : evaluateVpName();
  const html = '<div class="traybox vp"><div class="vprow">' + cols + '</div>'
    + '<div class="vpfoot"><span class="badge ' + (vp.phase === 'showdown' && vp.result && vp.result.coinsWon > 0 ? 'win' : vp.phase === 'showdown' ? 'lose' : '') + '">' + name + '</span>'
    + (learn ? '<button type="button" class="small vpapply" data-vp-apply="1">apply hint</button>' : '') + '</div></div>';
  const sig = 'vp' + vp.phase + html;
  if (sig !== traySig) {
    traySig = sig;
    tray.innerHTML = html;
    tray.querySelectorAll<HTMLButtonElement>('[data-vp-hold]').forEach((b) => b.addEventListener('click', () => { sfx.unlock(); toggleVpHold(Number(b.dataset.vpHold)); }));
    tray.querySelector<HTMLButtonElement>('[data-vp-apply]')?.addEventListener('click', () => { sfx.unlock(); applyVpHint(); });
  }
  tray.classList.toggle('show', true);
  positionTray();
}
function evaluateVpName(): string {
  return vp.cards.length === 5 ? VP_NAMES[classifyHand(vp.cards)].toUpperCase() : '';
}

let vpPillSig = '';
function updateCoinPills(showBetting: boolean) {
  const box = $('sidebets');
  box.hidden = !showBetting;
  if (!showBetting) { vpPillSig = ''; bonusPillSig = ''; tripsPillSig = ''; cactusPillSig = ''; sidePillSig = ''; box.innerHTML = ''; return; }
  const sig = 'coins:' + vp.coins + ':' + vp.unit + ':' + (busy ? 1 : 0) + ':' + vp.phase;
  if (sig === vpPillSig) return;
  vpPillSig = sig;
  bonusPillSig = ''; tripsPillSig = ''; cactusPillSig = ''; sidePillSig = '';
  box.innerHTML = '';
  const lbl = document.createElement('span');
  lbl.className = 'hlbl';
  lbl.textContent = 'coins';
  box.appendChild(lbl);
  for (let n = 1; n <= 5; n++) {
    const b = document.createElement('button');
    b.className = 'sbpill coinpill' + (vp.coins === n ? ' on' : '');
    b.dataset.coins = String(n);
    b.disabled = busy;
    b.textContent = n === 5 ? 'MAX 5' : String(n);
    b.setAttribute('aria-label', 'bet ' + n + ' coin' + (n === 1 ? '' : 's'));
    b.setAttribute('aria-pressed', String(vp.coins === n));
    b.addEventListener('click', () => { sfx.unlock(); setVpCoins(n); });
    box.appendChild(b);
  }
}

const VP_BOARD_ROWS: [string, string][] = [
  ['Royal Flush (5 coins)', '4000'],
  ['Royal Flush (1 coin)', '250'],
  ['Straight Flush', '50'],
  ['Four of a Kind', '25'],
  ['Full House', '9'],
  ['Flush', '6'],
  ['Straight', '4'],
  ['Three of a Kind', '3'],
  ['Two Pair', '2'],
  ['Jacks or Better', '1'],
];

function refreshVp() {
  const p = vp.phase;
  const betting = p === 'betting';
  const holding = p === 'hold';
  const show = p === 'showdown';
  const rebuyNeeded = vp.needsRebuy;
  const vr = inVr();
  game.bankroll = vp.bankroll;

  $('bankroll').textContent = money(vp.bankroll);
  $('stake').textContent = money(betting ? 0 : vp.bet);
  updateCoinPills((betting || show) && !rebuyNeeded);
  let status = vp.message;
  if (busy && holding) status = 'dealing…';
  if (busy && show) status = 'drawing…';
  $('status').textContent = status;

  for (const b of document.querySelectorAll<HTMLButtonElement>('#chips .chip')) {
    const u = Number(b.dataset.unit);
    b.classList.toggle('sel', u === vp.unit);
    b.disabled = holding || busy;
  }
  const dealBtn = $('deal') as HTMLButtonElement;
  dealBtn.hidden = !(betting || show) || rebuyNeeded;
  dealBtn.textContent = 'deal ' + money(vp.wager);
  dealBtn.disabled = busy || !vp.canDeal;
  const pullBtn = $('pull') as HTMLButtonElement, rideBtn = $('ride') as HTMLButtonElement, bet3Btn = $('bet3') as HTMLButtonElement;
  pullBtn.hidden = !holding; rideBtn.hidden = !holding;
  bet3Btn.hidden = true; hideBet3Button();
  pullBtn.disabled = busy; rideBtn.disabled = busy;
  pullBtn.textContent = 'clear holds';
  rideBtn.textContent = 'draw';
  const nextBtn = $('next') as HTMLButtonElement, rebuyBtn = $('rebuy') as HTMLButtonElement;
  nextBtn.hidden = true;
  rebuyBtn.hidden = !(rebuyNeeded && !busy);
  ($('mute') as HTMLButtonElement).textContent = sfx.muted ? 'sfx off' : 'sfx on';
  ($('reset-settings') as HTMLButtonElement).disabled = !canReset();
  const startTxt = money(startBankroll);
  if (($('reset') as HTMLButtonElement).textContent !== 'reset ' + startTxt) {
    $('reset').textContent = 'reset ' + startTxt;
    $('reset-settings').textContent = 'reset chips (' + startTxt + ')';
    $('rebuy').textContent = 'rebuy ' + startTxt;
  }
  ($('reset') as HTMLButtonElement).disabled = !canReset();
  updateMusicHud();
  ($('hands') as HTMLElement).hidden = true;

  for (const b of buttons) {
    switch (b.action) {
      case 'unit5': case 'unit25': case 'unit100': {
        const u = Number(b.action.slice(4));
        refreshButton(b, '$' + u, true, !holding && !busy, u === vp.unit);
        break;
      }
      case 'mute': refreshButton(b, sfx.muted ? 'SFX OFF' : 'SFX', true, true); break;
      case 'music': refreshButton(b, musicLabel(), true, true, music.enabled); break;
      case 'musicNext': refreshButton(b, 'NEXT ♫', true, true); break;
      case 'tableDown': refreshButton(b, 'TABLE − ' + TABLE_LEVEL_NAMES[tableLevel], renderer.xr.isPresenting, tableLevel > 0); break;
      case 'tableUp': refreshButton(b, 'TABLE + ' + TABLE_LEVEL_NAMES[tableLevel], renderer.xr.isPresenting, tableLevel < TABLE_LEVELS.length - 1); break;
      case 'reset': refreshButton(b, 'RESET ' + (startBankroll >= 1000 ? '$' + startBankroll / 1000 + 'K' : money(startBankroll)), renderer.xr.isPresenting, canReset()); break;
      case 'hands1': case 'hands2': case 'hands3': refreshButton(b, b.action.slice(5) + 'H', false); break;
      case 'deal': refreshButton(b, (show ? 'DEAL ' : 'DEAL ') + money(vp.wager), (betting || show) && !rebuyNeeded, vp.canDeal); break;
      case 'pull': refreshButton(b, 'CLEAR HOLDS', holding, !busy); break;
      case 'ride': refreshButton(b, 'DRAW', holding, !busy); break;
      case 'bet3': refreshButton(b, b.label, false); break;
      case 'next': refreshButton(b, 'NEXT HAND', false); break;
      case 'rebuy': refreshButton(b, 'REBUY ' + money(startBankroll), rebuyNeeded && !busy); break;
      case 'vrSettings': refreshButton(b, 'SETTINGS', vr, true, panelOpen && panelTab === 'settings'); break;
      case 'vrSideBets': refreshButton(b, 'COINS ' + vp.coins, vr, (betting || show) && !busy, vp.coins === 5); break;
      case 'vrCoach': refreshButton(b, 'COACH ' + (proUnlocked() ? coachMode.toUpperCase() : 'OFF'), vr, true, coachOn()); break;
      default:
        if (String(b.action).startsWith('side:')) refreshButton(b, b.label, false);
    }
  }
  for (const id of SIDE_BET_IDS) refreshSidePad(sidePads.get(id)!, id, false);
  if (panelOpen && !vr) closePanel();
  panelMesh.visible = panelOpen && vr;
  drawPanel();

  let head = 'JACKS OR BETTER · PICK COINS, THEN DEAL';
  let detail = vp.coins + ' coin' + (vp.coins === 1 ? '' : 's') + ' × ' + money(vp.unit) + ' = ' + money(vp.wager) + '  ·  bankroll ' + money(vp.bankroll);
  let highlight: string | null = null;
  if (holding && !busy) {
    head = 'TAP CARDS TO HOLD, THEN DRAW';
    detail = evaluateVpName() + '  ·  bet ' + money(vp.bet) + ' (' + vp.coins + ' coins)';
  }
  if (show && !busy && vp.result) {
    head = vp.result.coinsWon > 0 ? vp.result.name.toUpperCase() + '  ·  ' + vp.result.coinsWon + ' COINS  ·  +' + money(vp.result.won) : vp.result.name.toUpperCase() + '  ·  NO WIN';
    highlight = vp.result.coinsWon > 0 ? vp.result.name : null;
    const net = vp.roundNet;
    detail = 'net ' + (net >= 0 ? '+' : '−') + money(Math.abs(net)) + '  ·  bankroll ' + money(vp.bankroll) + '  ·  press deal';
  }
  if (rebuyNeeded && (betting || show)) { head = 'OUT OF CHIPS'; detail = 'press rebuy'; }
  else if ((betting || show) && !vp.canDeal && !rebuyNeeded) { head = 'NOT ENOUGH CHIPS FOR ' + vp.coins + ' COINS'; detail = 'lower the coins or the chip, or reset chips'; }
  board.draw(head, detail, highlight, 'JACKS OR BETTER  ·  9/6 VIDEO POKER', VP_BOARD_ROWS);
  updateCoachStrip(vpCoachBoardLine());
  updateVPCoachHud();
  banner.hidden = true;
  updateVpTray();
  updateVpMarkers();
  renderModePickers();
}

// tap / click a 3D card to toggle HOLD (desktop + phone)
function pickVpCard(clientX: number, clientY: number): number {
  if (!isVP() || busy || !vp.holding) return -1;
  const rect = canvas.getBoundingClientRect();
  ray.setFromCamera(new THREE.Vector2(((clientX - rect.left) / rect.width) * 2 - 1, -((clientY - rect.top) / rect.height) * 2 + 1), camera);
  const meshes = [0, 1, 2, 3, 4].map((i) => vpView(i).front);
  const hits = ray.intersectObjects(meshes, false);
  return hits.length ? meshes.indexOf(hits[0].object as THREE.Mesh) : -1;
}


// ---------- Desert Blackjack table ----------
// Dealer cards fanned across the dealer zone (hole card face down until the dealer turn).
// Player cards fanned at center-front; after a split, hand 1 on the left and hand 2 on the right with an active-hand ring.
const bjExtraViews = Array.from({ length: 14 }, () => new CardView());
const bjPlayerView = (i: number) => (i < 3 ? hole.center[i] : i < 7 ? dsExtraViews[i - 3] : bjExtraViews[i - 7]);
const bjDealerView = (i: number) => (i < 3 ? dealerViews[i] : bjExtraViews[i + 4]);
const BJ_CIRCLES = [
  { x: -0.13, z: 0.345, label: 'B', caption: 'BET', captionAbove: true, captionDx: -0.02 },
  { x: 0.13, z: 0.345, label: 'P', caption: 'PAIRS', captionAbove: true, captionDx: 0.02 },
];
const BJ_DEALER_Z = -0.16;
const BJ_PLAYER_Z = 0.13;
const bjSplitBtn = makeButton('split', 'SPLIT', 'gold', 0.145, 0.93, 0.38, 0.15, 0.06);
bjSplitBtn.mesh.visible = false;
const bjSurrenderBtn = makeButton('surrender', 'SURRENDER', 'dark', 0, 0.86, 0.48, 0.20, 0.065);
bjSurrenderBtn.mesh.visible = false;
const bjToolsBtn = makeButton('vrBjTools', 'BJ TOOLS', 'dark', 0.36, 0.95, 0.04, 0.17, 0.058);
bjToolsBtn.mesh.visible = false;

// Desert Blackjack strategy tools state (persisted rules + count quiz accuracy)
const BJ_RULES_KEY = 'mnp-bj-rules-v1';
const BJ_COUNT_QUIZ_KEY = 'mnp-bj-countquiz-v1';
let bjToolsTab: 'counting' | 'rules' | 'bankroll' = 'counting';
let countHidden = false;
let quizRC = 0;
let quizTC = 0;
let countQuizStats: { correct: number; total: number } = { correct: 0, total: 0 };
let lastCountGrade: CountQuizGrade | null = null;
{
  try {
    const savedRules = JSON.parse(lsGet(BJ_RULES_KEY) ?? 'null');
    if (savedRules && typeof savedRules === 'object') bj.setRules(savedRules as Partial<BJRules>);
  } catch { /* ignore */ }
  try {
    const cq = JSON.parse(lsGet(BJ_COUNT_QUIZ_KEY) ?? 'null');
    if (cq && typeof cq.correct === 'number' && typeof cq.total === 'number') countQuizStats = { correct: cq.correct, total: cq.total };
  } catch { /* ignore */ }
}
function saveBjRules() { lsSet(BJ_RULES_KEY, JSON.stringify(bj.rules)); }
function saveCountQuizStats() { lsSet(BJ_COUNT_QUIZ_KEY, JSON.stringify(countQuizStats)); }
function setBjRules(partial: Partial<BJRules>) {
  if (busy || (bj.phase !== 'betting' && bj.phase !== 'showdown')) return;
  if (bj.setRules(partial)) {
    saveBjRules();
    bjCoachCache = null;
    renderPaytableForMode();
    sfx.click();
    refresh();
  }
}
function stepBjUnits(delta: number) {
  if (busy || (bj.phase !== 'betting' && bj.phase !== 'showdown')) return;
  if (bj.stepBetUnits(delta)) { sfx.chip(); refresh(); }
}
function matchBjSpread() {
  if (busy || (bj.phase !== 'betting' && bj.phase !== 'showdown')) return;
  if (bj.setBetUnits(bj.suggestedUnits)) { sfx.chip(); refresh(); }
}
function submitCountQuiz() {
  const g = gradeCountQuiz(quizRC, quizTC, bj.runningCount, bj.trueCount);
  lastCountGrade = g;
  countQuizStats.total++;
  if (g.ok) countQuizStats.correct++;
  saveCountQuizStats();
  sfx.click();
  refreshBjToolsUi();
  drawPanel();
}
const bjActiveRing = new THREE.Mesh(new THREE.RingGeometry(0.1, 0.112, 40), new THREE.MeshBasicMaterial({ color: 0xffd35a, transparent: true, opacity: 0.95, side: THREE.DoubleSide }));
bjActiveRing.rotation.x = -Math.PI / 2;
bjActiveRing.visible = false;
scene.add(bjActiveRing);
const bjHandTags: THREE.Sprite[] = [labelSprite(256, 96), labelSprite(256, 96)];
for (const t of bjHandTags) { t.scale.set(0.09, 0.034, 1); t.visible = false; }

function drawBjFelt() {
  const slots: { x: number; z: number; w: number; h: number }[] = [];
  for (const x of [-0.1, 0, 0.1]) slots.push({ x, z: BJ_DEALER_Z, w: CARD_W + 0.008, h: CARD_H + 0.012 });
  for (const x of [-0.05, 0.05]) slots.push({ x, z: BJ_PLAYER_Z, w: CARD_W + 0.008, h: CARD_H + 0.012 });
  const mat = feltMarks.material as THREE.MeshBasicMaterial;
  mat.map?.dispose();
  const t = feltTexture(BJ_CIRCLES, slots);
  const c = t.image as HTMLCanvasElement;
  const ctx = c.getContext('2d')!;
  // rules line painted on the felt, below the betting circles
  const px = (x: number) => ((x + 0.9) / 1.8) * 1800;
  const py = (z: number) => ((z + 0.46) / 0.92) * 920;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = 'bold 30px Georgia, serif';
  ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(4, 28, 30, 0.85)';
  ctx.strokeText('3:2 BLACKJACK  ·  S17', px(0), py(0.435));
  ctx.fillStyle = 'rgba(240, 204, 128, 0.95)';
  ctx.fillText('3:2 BLACKJACK  ·  S17', px(0), py(0.435));
  t.needsUpdate = true;
  mat.map = t;
  mat.needsUpdate = true;
}

function clearBjViews() {
  for (const c of bjExtraViews) { c.root.visible = false; c.lift = 0; }
  bjActiveRing.visible = false;
  for (const t of bjHandTags) t.visible = false;
}

// fan layout for one hand: cards overlap a little, centered on cx
function bjFan(n: number, cx: number, z: number, spacing: number) {
  const out: { x: number; z: number; rot: number; scale: number }[] = [];
  for (let i = 0; i < n; i++) out.push({ x: cx + (i - (n - 1) / 2) * spacing, z: z + i * 0.004, rot: 0, scale: 1 });
  return out;
}
function bjHandCenter(hi: number) { return bj.hands.length > 1 ? (hi === 0 ? -0.2 : 0.2) : 0; }
function bjHandSpacing() { return bj.hands.length > 1 ? 0.045 : 0.05; }

function placeBjCard(v: CardView, pose: { x: number; z: number }, faceUp: boolean) {
  v.root.position.set(pose.x, FELT_Y + 0.002 + CARD_LIFT, pose.z);
  v.root.rotation.y = 0;
  v.root.scale.setScalar(1);
  v.setFaceUp(faceUp);
  v.root.visible = true;
}

// Re-lay every blackjack card (after hits, splits, flips) without animation.
function layoutBjCards() {
  if (!isBJ() || bjDealing) return;
  const live = bj.phase !== 'betting';
  bj.dealer.forEach((card, i) => {
    const v = bjDealerView(i);
    if (!live) { v.root.visible = false; return; }
    v.setCard(card);
    const pose = bjFan(bj.dealer.length, 0, BJ_DEALER_Z, 0.05)[i];
    placeBjCard(v, pose, i === 0 || (bj.dealerRevealed && !(bjFlipping && i === 1)));
  });
  for (let i = bj.dealer.length; i < 10; i++) bjDealerView(i).root.visible = false;
  let k = 0;
  bj.hands.forEach((h, hi) => {
    const fan = bjFan(h.cards.length, bjHandCenter(hi), BJ_PLAYER_Z, bjHandSpacing());
    h.cards.forEach((card, ci) => {
      const v = bjPlayerView(k++);
      if (!live) { v.root.visible = false; return; }
      v.setCard(card);
      placeBjCard(v, fan[ci], true);
    });
  });
  for (; k < 14; k++) bjPlayerView(k).root.visible = false;
  // active-hand indicator when split
  const showActive = live && bj.hands.length > 1 && bj.phase === 'player' && !busy;
  bjActiveRing.visible = showActive;
  if (showActive) {
    const h = bj.hands[bj.active];
    const span = 0.1 + Math.max(0, h.cards.length - 1) * bjHandSpacing();
    bjActiveRing.scale.set(span / 0.2, 1.25, 1);
    bjActiveRing.position.set(bjHandCenter(bj.active), FELT_Y + 0.0025, BJ_PLAYER_Z + 0.01);
  }
  bjHandTags.forEach((t, hi) => {
    t.visible = live && bj.hands.length > 1;
    if (t.visible) {
      const active = bj.phase === 'player' && bj.active === hi;
      setBadgeText(t, 'HAND ' + (hi + 1), active ? '#c8921e' : '#2a2f3a', '#fff6d8');
      t.position.set(bjHandCenter(hi), FELT_Y + 0.06, BJ_PLAYER_Z + 0.1);
    }
  });
}

function updateBjChips() {
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const sc = new THREE.Vector3(1, 1, 1);
  const pos = new THREE.Vector3();
  const col = new THREE.Color();
  let n = 0;
  const perStack = bj.unit === 5 ? 2 : bj.unit === 25 ? 3 : 4;
  const live = bj.phase !== 'betting';
  for (let i = 0; i < 9; i++) chipLabels[i].visible = false;
  const put = (x: number, z: number, count: number, label: string, li: number) => {
    for (let k = 0; k < count; k++) {
      const y = FELT_Y + 0.0018 + k * 0.0036;
      m.compose(pos.set(x, y, z), q, sc);
      chipMesh.setMatrixAt(n, m);
      chipMesh.setColorAt(n, col.setHex(CHIP_COLORS[bj.unit] ?? 0x1f8f4e));
      m.compose(pos.set(x, y + 0.0006, z), q, sc);
      chipStripe.setMatrixAt(n, m);
      n++;
    }
    const lbl = chipLabels[li];
    lbl.visible = true;
    lbl.scale.set(0.06, 0.03, 1);
    lbl.position.set(x, FELT_Y + 0.03 + count * 0.0036, z + 0.062);
    setLabel(lbl, label);
  };
  if (live && bj.bet > 0) {
    if (bj.hands.length > 1) {
      bj.hands.forEach((h, hi) => put(bjHandCenter(hi), 0.3, Math.min(6, perStack + (h.doubled ? 2 : 0)), money(h.bet), hi));
    } else {
      const h = bj.hands[0];
      put(BJ_CIRCLES[0].x, BJ_CIRCLES[0].z, Math.min(6, perStack + (h?.doubled ? 2 : 0)), money(h?.bet ?? bj.bet), 0);
    }
  }
  if (live && bj.pairs > 0 && bj.hands.length < 2) put(BJ_CIRCLES[1].x, BJ_CIRCLES[1].z, perStack, money(bj.pairs), 1);
  if (live && bj.insuranceBet > 0 && bj.phase === 'insurance') put(0, -0.02, 1, money(bj.insuranceBet), 2);
  chipMesh.count = n; chipStripe.count = n;
  chipMesh.instanceMatrix.needsUpdate = true; chipStripe.instanceMatrix.needsUpdate = true;
  if (chipMesh.instanceColor) chipMesh.instanceColor.needsUpdate = true;
}

let bjDealing = false;
let bjFlipping = false;
function dealBj() {
  if (busy) return;
  if (bj.phase === 'showdown') bj.nextHand();
  if (!bj.deal()) { refresh(); return; }
  game.bankroll = bj.bankroll;
  sfx.chip();
  busy = true;
  lastGrade = null;
  bjGrade = null;
  save();
  clearTable();
  drawFeltMarks(game.handCount);
  const pf = bjFan(2, 0, BJ_PLAYER_Z, 0.05);
  const df = bjFan(2, 0, BJ_DEALER_Z, 0.05);
  flyCard(bjPlayerView(0), bj.hands[0].cards[0], pf[0], true, 0);
  flyCard(bjDealerView(0), bj.dealer[0], df[0], true, 0.1);
  flyCard(bjPlayerView(1), bj.hands[0].cards[1], pf[1], true, 0.2);
  flyCard(bjDealerView(1), bj.dealer[1], df[1], false, 0.3);
  bjDealing = true;
  tween(0.01, () => {}, 0.3 + 0.75, () => { busy = false; bjDealing = false; layoutBjCards(); refresh(); });
  refresh();
}

function finishBj() {
  busy = false;
  layoutBjCards();
  if (bj.phase === 'showdown') {
    const net = bj.roundNet;
    if (net > 0) sfx.win(bj.hands.some((h) => h.outcome === 'blackjack') || (bj.pairsResult?.odds ?? 0) >= 12);
    else if (net < 0) sfx.lose();
  }
  save();
  refresh();
}

// After a player action: show new cards, reveal the dealer when the round ends.
function afterBjAction() {
  game.bankroll = bj.bankroll;
  save();
  busy = true;
  layoutBjCards();
  refresh();
  tween(0.01, () => {}, 0.25, () => {
    if (bj.phase !== 'showdown') { busy = false; layoutBjCards(); refresh(); return; }
    const holeView = bjDealerView(1);
    if (!holeView.faceUp && holeView.root.visible) {
      bjFlipping = true;
      tween(0.42, (k) => {
        holeView.flip.rotation.z = Math.PI * (1 - ease(k));
        holeView.root.position.y = FELT_Y + 0.002 + CARD_LIFT + Math.sin(k * Math.PI) * 0.05;
      }, 0, () => { holeView.faceUp = true; bjFlipping = false; sfx.flip(); tween(0.01, () => {}, 0.35, finishBj); });
    } else finishBj();
  });
}

type BJAct = 'hit' | 'stand' | 'double' | 'split' | 'surrender' | 'insurance' | 'no-insurance';
function bjDecide(choice: BJAct) {
  if (busy) return;
  if (performance.now() < decisionLockUntil) { decisionLocks++; return; }
  if (bj.phase === 'insurance') {
    if (choice !== 'insurance' && choice !== 'no-insurance' && choice !== 'stand' && choice !== 'hit') return;
    const take = choice === 'insurance' || choice === 'hit';
    if (take && !bj.canInsure) { refresh(); return; }
    gradeBjDecision(take ? 'insurance' : 'no-insurance');
    bj.insurance(take);
    afterBjAction();
    return;
  }
  if (bj.phase !== 'player') return;
  let ok = false;
  if (choice === 'hit' && bj.canHit) { gradeBjDecision('hit'); ok = bj.hit(); }
  else if (choice === 'stand' && bj.canStand) { gradeBjDecision('stand'); ok = bj.stand(); }
  else if (choice === 'double' && bj.canDouble) { gradeBjDecision('double'); ok = bj.double(); }
  else if (choice === 'split' && bj.canSplit) { gradeBjDecision('split'); ok = bj.split(); }
  else if (choice === 'surrender' && bj.canSurrender) { gradeBjDecision('surrender'); ok = bj.surrender(); }
  if (!ok) { refresh(); return; }
  if (choice === 'hit' || choice === 'stand') sfx.card(); else sfx.chip();
  afterBjAction();
}

function nextBj() {
  if (busy || bj.phase !== 'showdown') return;
  bj.nextHand();
  clearTable();
  sfx.click();
  refresh();
}

function togglePairs() {
  if (!isBJ() || busy) return;
  if (bj.togglePairs()) { sfx.chip(); refresh(); }
}

// ---------- Desert Blackjack coach (S17 basic strategy, Learn / Quiz), shares the Pro Trainer stats ----------
let bjGrade: DecisionRecord | null = null;
let bjCoachCache: { sig: string; ev: BJCoachEval } | null = null;
function currentBJCoachEval(): BJCoachEval | null {
  if (!isBJ() || busy || !bj.dealerUp) return null;
  const counting = coachMode === 'count' && proUnlocked();
  const tc = bj.trueCountExact;
  const rKey = (bj.rules.hitSoft17 ? 'H' : 'S') + bj.rules.blackjackPayout + (bj.rules.lateSurrender ? 'L' : 'N');
  if (bj.phase === 'insurance') {
    return evaluateDesertBlackjack({ cards: bj.hands[0].cards, dealerUp: bj.dealerUp, canDouble: false, canSplit: false, canSurrender: false, insurance: true, rules: bj.rules, counting, trueCount: tc });
  }
  const h = bj.hand;
  if (!h || h.done) return null;
  const sig = h.cards.map(cardText).join('') + '|' + cardText(bj.dealerUp) + '|' + (bj.canDouble ? 1 : 0) + (bj.canSplit ? 1 : 0) + (bj.canSurrender ? 1 : 0) + '|' + rKey + '|' + (counting ? tc.toFixed(2) : 'b');
  if (bjCoachCache && bjCoachCache.sig === sig) return bjCoachCache.ev;
  const ev = evaluateDesertBlackjack({ cards: h.cards, dealerUp: bj.dealerUp, canDouble: bj.canDouble, canSplit: bj.canSplit, canSurrender: bj.canSurrender, rules: bj.rules, counting, trueCount: tc });
  bjCoachCache = { sig, ev };
  return ev;
}
function gradeBjDecision(choice: BJChoice) {
  if (!coachOn() || coachMode !== 'quiz') return;
  const ev = currentBJCoachEval();
  if (!ev) return;
  const ok = choice === ev.optimal;
  const h = bj.hand;
  const cards = bj.phase === 'insurance' ? bj.hands[0].cards : h?.cards ?? [];
  bjGrade = {
    t: new Date().toISOString(), spot: 'center', bet: 1, cards: cards.map(cardText).join(' ') + (bj.dealerUp ? ' vs ' + cardText(bj.dealerUp) : ''),
    choice: choice as unknown as Choice, optimal: ev.optimal as unknown as Choice, tie: false, grade: ok ? 'optimal' : 'mistake',
    evLostUnits: ok ? 0 : 1, evLostDollars: ok ? 0 : bj.bet, holdEV: 0, unit: bj.bet,
    reason: 'Desert Blackjack · ' + ev.reason,
  };
  lastGrade = bjGrade;
  recordDecision(stats, bjGrade);
  saveStats();
}
function bjLearnText(ev: BJCoachEval): string { return 'Coach: ' + bjChoiceLabel(ev.optimal) + ' · ' + ev.reason; }
function bjGradeText(g: DecisionRecord): string {
  if (g.grade === 'optimal') return '✓ Optimal · ' + bjChoiceLabel(g.choice);
  return '✗ Mistake · optimal was ' + bjChoiceLabel(g.optimal);
}
// which HUD / VR button carries each choice
function bjButtonFor(c: BJChoice | string): 'ride' | 'pull' | 'bet3' | 'split' | 'surrender' {
  if (c === 'hit' || c === 'insurance') return 'ride';
  if (c === 'stand' || c === 'no-insurance') return 'pull';
  if (c === 'double') return 'bet3';
  if (c === 'surrender') return 'surrender';
  return 'split';
}

const fmtSigned = (n: number, dec = 0) => (n > 0 ? '+' : '') + (dec ? n.toFixed(dec) : String(n));

function updateBJCoachHud() {
  const bar = $('coach') as HTMLButtonElement;
  for (const id of ['pull', 'ride', 'bet3', 'split', 'surrender']) $(id)?.classList.remove('coach-hint');
  const deciding = bj.deciding && !busy;
  const countingOn = coachOn() && coachMode === 'count';
  const countBar = $('bj-countbar');
  countBar.hidden = !countingOn;
  if (countingOn) {
    const sum = $('bj-count-summary');
    const hideBtn = $('bj-count-hide');
    if (countHidden) {
      sum.textContent = 'Count hidden (quiz) · ' + bj.decksRemaining.toFixed(1) + 'd left';
      hideBtn.textContent = 'show';
    } else {
      sum.textContent = 'RC ' + fmtSigned(bj.runningCount) + ' · TC ' + fmtSigned(bj.trueCount, 1) + ' · ' + bj.decksRemaining.toFixed(1) + 'd · ' + bj.suggestedUnits + '× (' + money(bj.unit * bj.suggestedUnits) + ')';
      hideBtn.textContent = 'hide (quiz)';
    }
  }
  let text = '', cls = '';
  if (coachOn() && (coachMode === 'learn' || coachMode === 'count') && deciding) {
    const ev = currentBJCoachEval();
    if (ev) {
      if (coachMode === 'count' && countHidden) {
        text = 'Count Quiz: count hidden · play your hand, then check count in Tools';
      } else {
        text = (ev.deviation ? 'Hi-Lo Deviation: ' + bjChoiceLabel(ev.optimal) + ' · ' + ev.reason : bjLearnText(ev));
        $(bjButtonFor(ev.optimal))?.classList.add('coach-hint');
      }
    }
  } else if (coachOn() && coachMode === 'quiz') {
    if (bjGrade && (deciding || bj.phase === 'showdown' || busy)) { text = bjGradeText(bjGrade); cls = 'quiz ' + (bjGrade.grade === 'optimal' ? 'good' : 'bad'); }
    else if (deciding) { text = 'Quiz: choose your play, the grade shows after you choose'; cls = 'quiz'; }
  }
  bar.hidden = !text;
  if (bar.textContent !== text) bar.textContent = text;
  bar.className = 'coachbar' + (cls ? ' ' + cls : '');
  bar.dataset.coach = coachMode;
}

function bjCoachBoardLine(): string {
  if (!coachOn() || !inVr()) return '';
  const deciding = bj.deciding && !busy;
  if (coachMode === 'learn' && deciding) { const ev = currentBJCoachEval(); return ev ? bjLearnText(ev).toUpperCase() : ''; }
  if (coachMode === 'count') {
    if (countHidden) return 'COUNT HIDDEN (QUIZ) · TAP BJ TOOLS TO CHECK COUNT';
    if (deciding) {
      const ev = currentBJCoachEval();
      if (ev) return ((ev.deviation ? 'DEVIATION ' : 'COUNT ') + bjChoiceLabel(ev.optimal) + ' · ' + ev.reason + ' · TC ' + fmtSigned(bj.trueCount, 1)).toUpperCase();
    }
    return ('HI-LO RC ' + fmtSigned(bj.runningCount) + ' · TC ' + fmtSigned(bj.trueCount, 1) + ' · ' + bj.decksRemaining.toFixed(1) + 'D · SPREAD ' + bj.suggestedUnits + 'X').toUpperCase();
  }
  if (coachMode === 'quiz') {
    if (bjGrade && (deciding || bj.phase === 'showdown')) return ('QUIZ ' + bjGradeText(bjGrade)).toUpperCase();
    if (deciding) return 'QUIZ: CHOOSE YOUR PLAY, GRADE SHOWS AFTER YOU CHOOSE';
  }
  return '';
}

const bjTotalText = (cards: Card[]) => { const s = scoreHand(cards); return (s.isSoft && s.bestTotal !== 21 ? 'soft ' : '') + s.bestTotal; };

function updateBjTray() {
  const tray = $('tray');
  const p = bj.phase;
  const showIt = !busy && bj.hands.length > 0 && p !== 'betting';
  tray.hidden = !showIt;
  if (!showIt) { traySig = ''; positionTray(); return; }
  const done = p === 'showdown';
  const dealer = bj.dealer.map((c, i) => pcHtml(i === 0 || bj.dealerRevealed ? rankKey(c) : null)).join('');
  const rows = bj.hands.map((h, hi) => {
    const active = bj.hands.length > 1 && p === 'player' && bj.active === hi;
    const o = h.outcome;
    const badge = done && o ? (o === 'win' || o === 'blackjack' ? 'win' : o === 'push' ? '' : 'lose') : '';
    const name = done && o ? bjTotalText(h.cards) + ' · ' + (o === 'blackjack' ? 'BLACKJACK' : o.toUpperCase()) : bjTotalText(h.cards);
    return '<div class="srow' + (active ? ' bjactive' : '') + '"><span class="sname">' + (bj.hands.length > 1 ? 'HAND ' + (hi + 1) : 'YOU') + (active ? ' ▸' : '') + '</span><div class="grp">'
      + h.cards.map((c) => pcHtml(rankKey(c))).join('') + '</div><span class="badge ' + badge + '">' + name + '</span></div>';
  }).join('');
  const html = '<div class="traybox dh show">'
    + '<div class="srow comm"><span class="sname">DEALER</span><div class="grp">' + dealer + '</div><span class="badge">' + bj.dealerShownTotal() + '</span></div>'
    + rows + '</div>';
  const sig = 'bj' + p + bj.active + html;
  if (sig !== traySig) { traySig = sig; tray.innerHTML = html; }
  tray.classList.toggle('show', true);
  positionTray();
}

let pairsPillSig = '';
function updatePairsPill(showBetting: boolean) {
  const box = $('sidebets');
  box.hidden = !showBetting;
  if (!showBetting) { pairsPillSig = ''; bonusPillSig = ''; tripsPillSig = ''; cactusPillSig = ''; sidePillSig = ''; vpPillSig = ''; box.innerHTML = ''; return; }
  const sig = 'pairs:' + (bj.pairsOn ? 1 : 0) + ':' + bj.unit + ':' + (busy ? 1 : 0);
  if (sig === pairsPillSig) return;
  pairsPillSig = sig;
  bonusPillSig = ''; tripsPillSig = ''; cactusPillSig = ''; sidePillSig = ''; vpPillSig = '';
  box.innerHTML = '';
  const b = document.createElement('button');
  b.className = 'sbpill' + (bj.pairsOn ? ' on' : '');
  b.dataset.side = 'sunburstPairs';
  b.disabled = busy;
  b.setAttribute('aria-label', 'Sunburst Pairs side bet ' + (bj.pairsOn ? money(bj.unit) : 'off'));
  b.innerHTML = '<span class="sn"></span><span class="sv"></span>';
  b.querySelector('.sn')!.textContent = 'Sunburst Pairs';
  b.querySelector('.sv')!.textContent = bj.pairsOn ? money(bj.unit) : 'off';
  b.addEventListener('click', () => { sfx.unlock(); togglePairs(); });
  box.appendChild(b);
}

function bjBoardRows(): [string, string][] {
  const rows: [string, string][] = [
    ['Natural blackjack', bj.rules.blackjackPayout.replace(':', ' : ')],
    ['Winning hand', '1 : 1'],
    ['Insurance', '2 : 1'],
    [bj.rules.hitSoft17 ? 'Dealer rule (H17)' : 'Dealer rule (S17)', bj.rules.hitSoft17 ? 'hits soft 17' : 'stands all 17s'],
  ];
  if (bj.rules.lateSurrender) rows.push(['Late surrender', 'half bet back']);
  rows.push(
    ['Sunburst: Suited Pair', '25 : 1'],
    ['Sunburst: Same-Color Pair', '12 : 1'],
    ['Sunburst: Mixed-Color Pair', '6 : 1'],
  );
  return rows;
}

function refreshBj() {
  const p = bj.phase;
  const betting = p === 'betting';
  const ins = p === 'insurance';
  const playing = p === 'player';
  const deciding = ins || playing;
  const show = p === 'showdown';
  const rebuyNeeded = bj.needsRebuy;
  const vr = inVr();
  game.bankroll = bj.bankroll;
  layoutBjCards();

  $('bankroll').textContent = money(bj.bankroll);
  $('stake').textContent = money(betting ? 0 : show ? 0 : bj.inPlay + (bj.pairsResult && bj.pairsResult.returned === 0 ? 0 : 0));
  updatePairsPill(betting && !rebuyNeeded);
  let status = bj.message;
  if (busy && betting) status = 'dealing…';
  if (busy && !betting && !show) status = bj.message;
  if (busy && show) status = 'dealer plays…';
  $('status').textContent = status;

  for (const b of document.querySelectorAll<HTMLButtonElement>('#chips .chip')) {
    const u = Number(b.dataset.unit);
    b.classList.toggle('sel', u === bj.unit);
    b.disabled = !betting || busy;
  }
  const dealBtn = $('deal') as HTMLButtonElement;
  dealBtn.hidden = !betting || rebuyNeeded;
  dealBtn.textContent = 'deal ' + money(bj.dealCost);
  dealBtn.disabled = busy || !bj.canDeal;
  const pullBtn = $('pull') as HTMLButtonElement, rideBtn = $('ride') as HTMLButtonElement, bet3Btn = $('bet3') as HTMLButtonElement, splitBtn = $('split') as HTMLButtonElement, surBtn = $('surrender') as HTMLButtonElement;
  pullBtn.hidden = !deciding; rideBtn.hidden = !deciding;
  bet3Btn.hidden = !playing || !bj.canDouble;
  splitBtn.hidden = !playing || !bj.canSplit;
  surBtn.hidden = !playing || !bj.canSurrender;
  pullBtn.disabled = busy; rideBtn.disabled = busy;
  bet3Btn.disabled = busy || !bj.canDouble; splitBtn.disabled = busy || !bj.canSplit;
  surBtn.disabled = busy || !bj.canSurrender;
  rideBtn.textContent = ins ? 'insurance ' + money(bj.bet / 2) : 'hit';
  pullBtn.textContent = ins ? 'no insurance' : 'stand';
  bet3Btn.textContent = 'double';
  splitBtn.textContent = 'split';
  surBtn.textContent = 'surrender';
  const showSpread = (coachOn() && coachMode === 'count') || bj.betUnits > 1;
  $('bj-spread').hidden = !showSpread;
  $('bj-spread-val').textContent = bj.betUnits + '×';
  ($('bj-spread-down') as HTMLButtonElement).disabled = !betting || busy || bj.betUnits <= 1;
  ($('bj-spread-up') as HTMLButtonElement).disabled = !betting || busy || bj.betUnits >= 8;
  rideBtn.disabled = busy || (ins && !bj.canInsure);
  const nextBtn = $('next') as HTMLButtonElement, rebuyBtn = $('rebuy') as HTMLButtonElement;
  nextBtn.hidden = !show || rebuyNeeded || busy;
  rebuyBtn.hidden = !(rebuyNeeded && !busy);
  ($('mute') as HTMLButtonElement).textContent = sfx.muted ? 'sfx off' : 'sfx on';
  ($('reset-settings') as HTMLButtonElement).disabled = !canReset();
  const startTxt = money(startBankroll);
  if (($('reset') as HTMLButtonElement).textContent !== 'reset ' + startTxt) {
    $('reset').textContent = 'reset ' + startTxt;
    $('reset-settings').textContent = 'reset chips (' + startTxt + ')';
    $('rebuy').textContent = 'rebuy ' + startTxt;
  }
  ($('reset') as HTMLButtonElement).disabled = !canReset();
  updateMusicHud();
  ($('hands') as HTMLElement).hidden = true;

  for (const b of buttons) {
    switch (b.action) {
      case 'unit5': case 'unit25': case 'unit100': {
        const u = Number(b.action.slice(4));
        refreshButton(b, '$' + u, true, betting && !busy, u === bj.unit);
        break;
      }
      case 'mute': refreshButton(b, sfx.muted ? 'SFX OFF' : 'SFX', true, true); break;
      case 'music': refreshButton(b, musicLabel(), true, true, music.enabled); break;
      case 'musicNext': refreshButton(b, 'NEXT ♫', true, true); break;
      case 'tableDown': refreshButton(b, 'TABLE − ' + TABLE_LEVEL_NAMES[tableLevel], renderer.xr.isPresenting, tableLevel > 0); break;
      case 'tableUp': refreshButton(b, 'TABLE + ' + TABLE_LEVEL_NAMES[tableLevel], renderer.xr.isPresenting, tableLevel < TABLE_LEVELS.length - 1); break;
      case 'reset': refreshButton(b, 'RESET ' + (startBankroll >= 1000 ? '$' + startBankroll / 1000 + 'K' : money(startBankroll)), renderer.xr.isPresenting, canReset()); break;
      case 'hands1': case 'hands2': case 'hands3': refreshButton(b, b.action.slice(5) + 'H', false); break;
      case 'deal': refreshButton(b, 'DEAL ' + money(bj.dealCost), betting && !rebuyNeeded, bj.canDeal); break;
      case 'pull': refreshButton(b, ins ? 'NO INSURANCE' : 'STAND', deciding, !busy); break;
      case 'ride': refreshButton(b, ins ? 'INSURANCE ' + money(bj.bet / 2) : 'HIT', deciding, !busy && (!ins || bj.canInsure)); break;
      case 'bet3': refreshButton(b, 'DOUBLE', playing && bj.canDouble, !busy && bj.canDouble); break;
      case 'split': refreshButton(b, 'SPLIT', playing && bj.canSplit, !busy && bj.canSplit); break;
      case 'surrender': refreshButton(b, 'SURRENDER', playing && bj.canSurrender, !busy && bj.canSurrender); break;
      case 'vrBjTools': refreshButton(b, 'BJ TOOLS', vr, true, panelOpen && (panelTab === 'count' || panelTab === 'rules')); break;
      case 'next': refreshButton(b, 'NEXT HAND', show && !rebuyNeeded && !busy); break;
      case 'rebuy': refreshButton(b, 'REBUY ' + money(startBankroll), rebuyNeeded && !busy); break;
      case 'vrSettings': refreshButton(b, 'SETTINGS', vr, true, panelOpen && panelTab === 'settings'); break;
      case 'vrSideBets': refreshButton(b, 'PAIRS', vr, betting && !busy, bj.pairsOn); break;
      case 'vrCoach': refreshButton(b, 'COACH ' + (proUnlocked() ? coachMode.toUpperCase() : 'OFF'), vr, true, coachOn()); break;
      default:
        if (String(b.action).startsWith('side:') || String(b.action).startsWith('hold')) refreshButton(b, b.label, false);
    }
  }
  for (const id of SIDE_BET_IDS) refreshSidePad(sidePads.get(id)!, id, false);
  if (panelOpen && !vr) closePanel();
  panelMesh.visible = panelOpen && vr;
  drawPanel();

  const h = bj.hand ?? bj.hands[0];
  let head = 'DESERT BLACKJACK · POST YOUR BET, THEN DEAL';
  let detail = 'main bet ' + money(bj.unit) + (bj.pairsOn ? '  ·  sunburst pairs ' + money(bj.unit) : '') + '  ·  bankroll ' + money(bj.bankroll);
  let highlight: string | null = null;
  if (ins && !busy) {
    head = 'DEALER SHOWS AN ACE · INSURANCE?';
    detail = 'you ' + (h ? bjTotalText(h.cards) : '') + '  ·  insurance ' + money(bj.bet / 2) + ' pays 2:1 if dealer has blackjack';
  } else if (playing && !busy && h) {
    head = (bj.hands.length > 1 ? 'HAND ' + (bj.active + 1) + ' · ' : '') + 'HIT OR STAND' + (bj.canDouble ? ' · DOUBLE' : '') + (bj.canSplit ? ' · SPLIT' : '');
    detail = 'you ' + bjTotalText(h.cards) + '  ·  dealer shows ' + bj.dealerShownTotal() + '  ·  bet ' + money(h.bet);
  }
  if (show && !busy && bj.result) {
    head = bj.result.text.toUpperCase();
    const net = bj.roundNet;
    detail = 'net ' + (net >= 0 ? '+' : '−') + money(Math.abs(net)) + '  ·  bankroll ' + money(bj.bankroll) + '  ·  press deal';
  }
  if (rebuyNeeded && betting) { head = 'OUT OF CHIPS'; detail = 'press rebuy'; }
  else if (betting && !bj.canDeal) { head = 'NOT ENOUGH CHIPS FOR THE BET'; detail = 'lower the chip or reset chips'; }
  board.draw(head, detail, highlight, 'DESERT BLACKJACK  ·  6 DECKS  ·  S17', bjBoardRows());
  updateCoachStrip(bjCoachBoardLine());
  updateBJCoachHud();
  refreshBjToolsUi();
  banner.hidden = true;
  updateBjTray();
  renderModePickers();
}

function placeBet3Button() {
  const b = buttons.find((x) => x.action === 'bet3');
  if (!b) return;
  if (isDH()) b.mesh.position.set(-0.27, 0.95, 0.36);
  else b.mesh.position.set(-0.145, 0.93, 0.38);
}


function cycleLiveSideBet(id: LiveSideBetId) {
  if (!live.inRoom || !live.room) return;
  const me = live.me;
  if (!me || (live.room.game.phase !== 'betting' && live.room.game.phase !== 'showdown')) return;
  const cur = me.sideBets[id] ?? 0;
  const idx = SIDE_STEPS.indexOf(cur);
  const next = SIDE_STEPS[(idx + 1) % SIDE_STEPS.length];
  live.setBet(me.unit, { ...me.sideBets, [id]: next });
  sfx.chip();
}

// Live Hold & Pull: cards sit behind the felt title so the logo stays readable.
function livePlayerPoses() {
  return [-0.235, -0.11, 0.015].map((x) => ({ x, z: -0.015, rot: 0, scale: 1.05 }));
}
function liveCommunityPoses() {
  return [0.16, 0.27].map((x) => ({ x, z: -0.015, rot: 0, scale: 1.0 }));
}

let lastLiveTableSig = '';
function syncLiveTable3D() {
  if (!live.inRoom || !live.room) { lastLiveTableSig = ''; return; }
  const g = live.room.game;
  const me = live.me;
  const sig = live.room.code + '|' + g.round + '|' + g.phase + '|' + JSON.stringify(g.community) + '|' + JSON.stringify(me ? { c: me.cards, b: me.bets } : null);
  if (sig === lastLiveTableSig) return;
  lastLiveTableSig = sig;

  // Hide left & right spots; live Hold & Pull phase 1 is 1 hand (center spot)
  for (const sp of ['left', 'right'] as const) {
    for (const c of hole[sp]) c.root.visible = false;
    for (let i = 0; i < 3; i++) chipTarget[sp][i] = 0;
  }
  liveFeltLayout = true;
  drawFeltMarks(1);

  if (me && me.inRound && me.cards && me.cards.length === 3) {
    me.cards.forEach((card, i) => {
      const cv = hole.center[i];
      const pose = livePlayerPoses()[i];
      cv.setCard(card);
      cv.setFaceUp(true);
      cv.lift = 0;
      cv.root.visible = true;
      cv.root.position.set(pose.x, FELT_Y + 0.002 + CARD_LIFT, pose.z);
      cv.root.rotation.y = pose.rot;
      cv.root.scale.setScalar(pose.scale);
    });
    for (let i = 0; i < 3; i++) chipTarget.center[i] = me.bets[i] ? 1 : 0;
  } else {
    for (const c of hole.center) c.root.visible = false;
    for (let i = 0; i < 3; i++) chipTarget.center[i] = 0;
  }

  // Community cards: hidden face down during decision1, card 0 revealed in decision2, both in showdown
  for (let i = 0; i < 2; i++) {
    const cv = communityViews[i];
    if (g.phase === 'betting') {
      cv.root.visible = false;
    } else {
      const pose = liveCommunityPoses()[i];
      const card = g.community[i];
      if (card) cv.setCard(card);
      cv.setFaceUp(Boolean(card));
      cv.lift = 0;
      cv.root.visible = true;
      cv.root.position.set(pose.x, FELT_Y + 0.002 + CARD_LIFT, pose.z);
      cv.root.rotation.y = pose.rot;
      cv.root.scale.setScalar(pose.scale);
    }
  }
}

function refreshLiveHoldPull() {
  const room = live.room!;
  const g = room.game;
  const me = live.me;
  const vr = inVr();
  const betting = g.phase === 'betting';
  const deciding = g.phase === 'decision1' || g.phase === 'decision2';
  const show = g.phase === 'showdown';
  const rebuyNeeded = Boolean(me && me.bankroll < MIN_WAGER && !me.inRound);
  const myUnit = me ? me.unit : 25;
  const mySideTotal = me ? LIVE_SIDE_BETS.reduce((acc, id) => acc + (me.sideBets[id] || 0), 0) : 0;
  const dealCost = 3 * myUnit + mySideTotal;
  const activeCount = me && me.inRound ? (me.bets[0] ? 1 : 0) + (me.bets[1] ? 1 : 0) + (me.bets[2] ? 1 : 0) : 0;
  const myActiveStake = me && me.inRound ? activeCount * me.unit : 0;

  syncLiveTable3D();

  ($('bet3') as HTMLButtonElement).hidden = true; hideBet3Button();
  ($('hands') as HTMLElement).hidden = true;
  ($('coach') as HTMLElement).hidden = true;
  updateCoachStrip('');

  $('bankroll').textContent = money(me ? me.bankroll : 0);
  $('stake').textContent = money(betting ? 0 : myActiveStake);

  // Side bet pills for live Hold & Pull (4 single-hand side bets)
  const sbBox = $('sidebets');
  const showSide = betting && !rebuyNeeded && !room.paused;
  sbBox.hidden = !showSide;
  if (showSide && me) {
    sbBox.innerHTML = '';
    for (const id of LIVE_SIDE_BETS) {
      const info = sideBetInfo(id);
      const w = me.sideBets[id] || 0;
      const b = document.createElement('button');
      b.className = 'sbpill' + (w > 0 ? ' on' : '');
      b.dataset.side = id;
      b.innerHTML = '<span class="sn"></span><span class="sv"></span>';
      b.querySelector('.sn')!.textContent = info.name;
      b.querySelector('.sv')!.textContent = w > 0 ? money(w) : 'off';
      b.title = info.desc;
      b.addEventListener('click', () => { sfx.unlock(); cycleLiveSideBet(id); });
      sbBox.appendChild(b);
    }
  } else {
    sbBox.innerHTML = '';
  }

  let status = '';
  if (room.paused) status = 'table paused by host';
  else if (betting) status = me && me.ready ? (live.isHost ? 'ready — press deal now or wait for friends' : 'ready — waiting for others') : 'pick your bet and press ready';
  else if (deciding) {
    if (!me || !me.inRound) status = 'sitting out this round — watching friends';
    else if (me.decided) status = 'locked in (' + (me.lastDecision || 'decided') + ') — waiting for others';
    else status = g.phase === 'decision2' ? 'first shared card up: pull bet 2 or hold bet' : 'your 3 cards: pull bet 1 or hold bet';
  } else if (show) {
    if (me && me.result) {
      const sign = me.net > 0 ? '+' : me.net < 0 ? '−' : '';
      status = me.result.hand.name + ' (' + sign + money(Math.abs(me.net)) + ')';
    } else status = 'showdown complete';
  }
  $('status').textContent = status;

  for (const b of document.querySelectorAll<HTMLButtonElement>('#chips .chip')) {
    const u = Number(b.dataset.unit);
    b.classList.toggle('sel', u === myUnit);
    b.disabled = !(betting || show) || room.paused;
  }

  const dealBtn = $('deal') as HTMLButtonElement;
  dealBtn.hidden = !betting || rebuyNeeded;
  dealBtn.disabled = room.paused || !me || me.bankroll < MIN_WAGER;
  dealBtn.textContent = me && me.ready
    ? (live.isHost ? 'deal now' : 'ready ✓ (tap to edit)')
    : 'ready ' + money(dealCost);

  const canDecide = deciding && !room.paused && Boolean(me && me.inRound && !me.decided);
  const pullBtn = $('pull') as HTMLButtonElement;
  const rideBtn = $('ride') as HTMLButtonElement;
  pullBtn.hidden = !deciding;
  rideBtn.hidden = !deciding;
  pullBtn.disabled = !canDecide;
  rideBtn.disabled = !canDecide;
  pullBtn.textContent = g.phase === 'decision2' ? 'pull bet 2' : 'pull bet 1';
  rideBtn.textContent = 'hold bet';

  const nextBtn = $('next') as HTMLButtonElement;
  nextBtn.hidden = !(show && live.isHost && !rebuyNeeded);
  nextBtn.disabled = room.paused;
  nextBtn.textContent = 'next round';

  const rebuyBtn = $('rebuy') as HTMLButtonElement;
  rebuyBtn.hidden = !rebuyNeeded;
  rebuyBtn.textContent = 'rebuy $1,000';

  ($('reset') as HTMLButtonElement).disabled = true;
  ($('reset-settings') as HTMLButtonElement).disabled = true;

  // 3D VR buttons in the exact same fixed positions
  for (const b of buttons) {
    switch (b.action) {
      case 'unit5': case 'unit25': case 'unit100': {
        const u = Number(b.action.slice(4));
        refreshButton(b, '$' + u, true, (betting || show) && !room.paused, u === myUnit);
        break;
      }
      case 'mute': refreshButton(b, sfx.muted ? 'SFX OFF' : 'SFX', true, true); break;
      case 'music': refreshButton(b, musicLabel(), true, true, music.enabled); break;
      case 'musicNext': refreshButton(b, 'NEXT ♫', true, true); break;
      case 'hands1': case 'hands2': case 'hands3': refreshButton(b, b.label, false); break;
      case 'deal': refreshButton(b, me && me.ready ? (live.isHost ? 'DEAL NOW' : 'READY ✓') : 'READY ' + money(dealCost), betting && !rebuyNeeded, !room.paused); break;
      case 'pull': refreshButton(b, g.phase === 'decision2' ? 'PULL BET 2' : 'PULL BET 1', deciding, canDecide); break;
      case 'ride': refreshButton(b, 'HOLD BET', deciding, canDecide); break;
      case 'next': refreshButton(b, 'NEXT ROUND', show && live.isHost && !rebuyNeeded, !room.paused); break;
      case 'rebuy': refreshButton(b, 'REBUY $1,000', rebuyNeeded, true); break;
      case 'vrSettings': refreshButton(b, 'FRIENDS', vr, true, panelOpen && panelTab === 'friends'); break;
      case 'vrSideBets': refreshButton(b, 'SIDE BETS', false); break;
      case 'vrCoach': refreshButton(b, 'COACH OFF', vr, false, false); break;
    }
  }
  for (const id of SIDE_BET_IDS) {
    const pad = sidePads.get(id);
    if (pad) pad.mesh.visible = false;
  }

  // 3D Scoreboard
  let head = 'HOLD & PULL LIVE  ·  TABLE ' + room.code;
  let detail = status.toUpperCase();
  let highlight: string | null = null;
  let results: { name: string; result: string }[] | null = null;
  if (show) {
    results = g.players.filter((p) => p.inRound && p.result).map((p) => {
      const nm = room.seats[p.seatIndex]?.name || 'Seat ' + (p.seatIndex + 1);
      const sign = p.net > 0 ? '+' : p.net < 0 ? '−' : '';
      return { name: nm.toUpperCase(), result: p.result!.hand.name.toUpperCase() + ' (' + sign + money(Math.abs(p.net)) + ')' };
    });
    if (results.length) detail = results.map((r) => r.name + ': ' + r.result).join('  ·  ');
    if (me && me.result && me.result.hand.odds > 0) highlight = me.result.hand.name;
  }
  board.draw(head, detail, highlight, undefined, null, results);

  if (panelOpen && !vr) closePanel();
  panelMesh.visible = panelOpen && vr;
  drawPanel();

  // Keep #tray hidden in live mode so cards, felt, and table logo stay 100% unobstructed
  $('tray').hidden = true;
  renderLiveUi();
}

function refresh() {
  placeBet3Button();
  if (live.inRoom && live.room) {
    if (gameMode !== 'hold-pull') { gameMode = 'hold-pull'; lsSet(GAME_MODE_KEY, 'hold-pull'); }
    if (game.handCount !== 1) game.setHandCount(1);
    refreshLiveHoldPull();
    return;
  }
  if (!isBJ()) {
    bjSplitBtn.mesh.visible = false;
    bjSurrenderBtn.mesh.visible = false;
    bjToolsBtn.mesh.visible = false;
    const sb = document.getElementById('split'); if (sb) sb.hidden = true;
    const sur = document.getElementById('surrender'); if (sur) sur.hidden = true;
    const sp = document.getElementById('bj-spread'); if (sp) sp.hidden = true;
    const cb = document.getElementById('bj-countbar'); if (cb) cb.hidden = true;
    for (const el of document.querySelectorAll<HTMLElement>('.bj-only')) el.hidden = true;
    const bs = document.getElementById('bj-settings-sec'); if (bs) bs.hidden = true;
  }
  const canReview = isRing() && ring.phase !== 'betting' && !busy && ring.game.history.length > 0;
  $('ring-replay').hidden = !canReview;
  refreshButton(replayButton, 'REPLAY', canReview && inVr());
  if (!isRing()) ring.restoreButtons();
  if (isRing()) {
    ring.refresh();
    // Ring has its own button loop. Synchronize the shared audio controls here too.
    for (const b of buttons) {
      switch (b.action) {
        case 'mute': refreshButton(b, sfx.muted ? 'SFX OFF' : 'SFX', true); break;
        case 'music': refreshButton(b, musicLabel(), true, true, music.enabled); break;
        case 'musicNext': refreshButton(b, 'NEXT ♫', true); break;
        case 'tableDown': case 'tableUp': case 'reset':
          // Table height and chip reset live in Settings, away from the player names.
          refreshButton(b, b.label, false); break;
      }
    }
    return;
  }
  if (isBJ()) { refreshBj(); return; }
  if (isVP()) { refreshVp(); return; }
  if (isDS()) { refreshStud(); return; }
  if (isDH()) { refreshHoldem(); return; }
  if (isD3()) { refreshDesert(); ($('bet3') as HTMLButtonElement).hidden = true; hideBet3Button(); return; }
  ($('bet3') as HTMLButtonElement).hidden = true; hideBet3Button();
  const p = game.phase;
  const betting = p === 'betting';
  const deciding = p === 'decision1' || p === 'decision2';
  const show = p === 'showdown';
  const rebuyNeeded = game.needsRebuy;
  const total = game.dealCost;
  const vr = inVr();

  $('bankroll').textContent = money(game.bankroll);
  const sideStillUp = game.sidePlaced.reduce((n, p) => n + (sideBetInfo(p.id).perHand ? p.wager * p.hands : p.wager), 0)
    - game.sideResults.reduce((n, r) => n + r.wager, 0); // side bets not resolved yet
  $('stake').textContent = money(betting ? 0 : game.activeStake + Math.max(0, sideStillUp));
  updateSideBetPills(betting && !rebuyNeeded);
  let status = game.message;
  if (busy && p === 'decision1' && SPOTS.some((sp) => hole[sp][0].root.visible)) status = 'dealing…';
  if (busy && p === 'showdown') status = 'flipping the last card…';
  $('status').textContent = status;

  for (const b of document.querySelectorAll<HTMLButtonElement>('#chips .chip')) {
    const u = Number(b.dataset.unit);
    b.classList.toggle('sel', u === game.unit);
    b.disabled = !betting || busy;
  }
  const dealBtn = $('deal') as HTMLButtonElement;
  dealBtn.hidden = !betting || rebuyNeeded;
  dealBtn.textContent = 'deal ' + money(total);
  dealBtn.disabled = busy || !game.canDeal;
  const pullBtn = $('pull') as HTMLButtonElement, rideBtn = $('ride') as HTMLButtonElement;
  pullBtn.hidden = !deciding; rideBtn.hidden = !deciding;
  pullBtn.disabled = busy; rideBtn.disabled = busy;
  pullBtn.textContent = p === 'decision2' ? 'pull bet 2' : 'pull bet 1';
  rideBtn.textContent = 'hold bet';
  const nextBtn = $('next') as HTMLButtonElement, rebuyBtn = $('rebuy') as HTMLButtonElement;
  nextBtn.hidden = !show || rebuyNeeded || busy;
  rebuyBtn.hidden = !(rebuyNeeded && !busy);
  ($('mute') as HTMLButtonElement).textContent = sfx.muted ? 'sfx off' : 'sfx on';
  ($('reset-settings') as HTMLButtonElement).disabled = !canReset();
  const startTxt = money(startBankroll);
  if (($('reset') as HTMLButtonElement).textContent !== 'reset ' + startTxt) {
    $('reset').textContent = 'reset ' + startTxt;
    $('reset-settings').textContent = 'reset chips (' + startTxt + ')';
    $('rebuy').textContent = 'rebuy ' + startTxt;
  }
  ($('reset') as HTMLButtonElement).disabled = !canReset();
  updateMusicHud();
  for (const b of document.querySelectorAll<HTMLButtonElement>('#hands button')) {
    const n = Number(b.dataset.hands);
    b.classList.toggle('sel', n === game.handCount);
    b.disabled = !betting || busy;
    b.hidden = !betting;
  }
  ($('hands') as HTMLElement).hidden = !betting;

  // 3D buttons
  for (const b of buttons) {
    switch (b.action) {
      case 'unit5': case 'unit25': case 'unit100': {
        const u = Number(b.action.slice(4));
        refreshButton(b, '$' + u, true, betting && !busy, u === game.unit);
        break;
      }
      case 'mute': refreshButton(b, sfx.muted ? 'SFX OFF' : 'SFX', true, true); break;
      case 'music': refreshButton(b, musicLabel(), true, true, music.enabled); break;
      case 'musicNext': refreshButton(b, 'NEXT ♫', true, true); break;
      case 'tableDown': refreshButton(b, 'TABLE − ' + TABLE_LEVEL_NAMES[tableLevel], renderer.xr.isPresenting, tableLevel > 0); break;
      case 'tableUp': refreshButton(b, 'TABLE + ' + TABLE_LEVEL_NAMES[tableLevel], renderer.xr.isPresenting, tableLevel < TABLE_LEVELS.length - 1); break;
      case 'reset': refreshButton(b, 'RESET ' + (startBankroll >= 1000 ? '$' + startBankroll / 1000 + 'K' : money(startBankroll)), renderer.xr.isPresenting, canReset()); break;
      case 'hands1': case 'hands2': case 'hands3': {
        const n = Number(b.action.slice(5));
        refreshButton(b, n + 'H', betting, !busy, n === game.handCount);
        break;
      }
      case 'deal': refreshButton(b, 'DEAL ' + money(total), betting && !rebuyNeeded, game.canDeal); break;
      case 'pull': refreshButton(b, p === 'decision2' ? 'PULL BET 2' : 'PULL BET 1', deciding, !busy); break;
      case 'ride': refreshButton(b, 'HOLD BET', deciding, !busy); break;
      case 'next': refreshButton(b, 'NEXT HAND', show && !rebuyNeeded && !busy); break;
      case 'rebuy': refreshButton(b, 'REBUY ' + money(startBankroll), rebuyNeeded && !busy); break;
      case 'vrSettings': refreshButton(b, 'SETTINGS', vr, true, panelOpen && panelTab === 'settings'); break;
      case 'vrSideBets': refreshButton(b, 'SIDE BETS', vr, true, panelOpen && panelTab === 'side'); break;
      case 'vrCoach': refreshButton(b, 'COACH ' + (proUnlocked() ? coachMode.toUpperCase() : 'OFF'), vr, true, coachOn()); break;
    }
  }
  {
    const live = game.liveSideBets;
    layoutSidePads(live);
    for (const id of SIDE_BET_IDS) refreshSidePad(sidePads.get(id)!, id, vr && live.includes(id) && betting && !rebuyNeeded);
    if (panelOpen && !vr) closePanel();
    panelMesh.visible = panelOpen && vr;
    drawPanel();
  }

  // board
  let head = 'PLACE 3 EQUAL BETS, THEN DEAL';
  let detail = 'bankroll ' + money(game.bankroll) + '  ·  ' + money(game.unit) + ' per circle';
  let highlight: string | null = null;
  const multi = game.spots.length > 1;
  const cur = game.current;
  const handTag = multi && cur ? 'HAND ' + (game.activeIndex + 1) + '/' + game.spots.length + ' (' + cur.spot.toUpperCase() + '): ' : '';
  if (p === 'decision1') { head = handTag + (multi ? '' : 'YOUR 3 CARDS: ') + 'PULL BET 1 OR HOLD BET'; detail = 'on table ' + money(game.activeStake) + '  ·  bankroll ' + money(game.bankroll); }
  if (p === 'decision1' && game.sideResults.length) detail = desertTrioBoardLine();
  if (p === 'decision2') { head = handTag + (multi ? '' : 'FIRST COMMUNITY CARD: ') + 'PULL BET 2 OR HOLD BET'; detail = 'on table ' + money(game.activeStake) + '  ·  bankroll ' + money(game.bankroll); }
  if (show && !busy && game.spots.length) {
    if (!multi && game.spots[0].result) {
      head = game.spots[0].result.text.toUpperCase();
      highlight = game.spots[0].result.hand.name;
    } else {
      head = game.spots.map((st) => st.spot.toUpperCase() + ': ' + (st.result && st.result.hand.odds > 0 ? st.result.hand.name.toUpperCase() + ' +' + money(st.result.returned) : 'NO WIN')).join('  ·  ');
    }
    const net = game.roundNet;
    detail = 'paid ' + money(game.roundReturned) + '  ·  round net ' + (net >= 0 ? '+' : '−') + money(Math.abs(net)) + '  ·  bankroll ' + money(game.bankroll) + (rebuyNeeded ? '  ·  rebuy $1,000' : '');
  }
  if (rebuyNeeded && betting) { head = 'OUT OF CHIPS'; detail = 'press rebuy $1,000'; }
  else if (betting && !game.canDeal) { head = 'NOT ENOUGH CHIPS FOR ' + game.handCount + (game.handCount === 1 ? ' HAND' : ' HANDS'); detail = 'lower the bet, pick fewer hands, or reset $1,000'; }
  else if (betting) { detail = game.handCount + (game.handCount === 1 ? ' hand' : ' hands') + '  ·  ' + money(game.unit) + ' per circle  ·  deal ' + money(game.dealCost); }
  const coachLine = coachBoardLine();
  // VR: coach hint / quiz grade gets its own large fixed-size strip under the board (see updateCoachStrip)
  board.draw(head, detail, highlight);
  updateCoachStrip(coachLine);
  updateCoachHud();

  // banner (phone/desktop)
  if (show && game.result && !busy) {
    banner.hidden = true; // result is shown on the 3D board + status bar
    banner.textContent = game.result.text;
    banner.classList.toggle('lose', game.result.hand.odds === 0);
  } else banner.hidden = true;
  updateTray();
}

// ---------- side bets: betting pills, Settings toggles, paytable section ----------
let sidePillSig = '';
function updateSideBetPills(showBetting: boolean) {
  const box = $('sidebets');
  const live = game.liveSideBets;
  const show = showBetting && live.length > 0;
  box.hidden = !show;
  if (!show) { sidePillSig = ''; box.innerHTML = ''; return; }
  const sig = live.map((id) => id + ':' + game.sideWager[id] + ':' + game.handCount + ':' + (busy ? 1 : 0)).join('|');
  if (sig === sidePillSig) return;
  sidePillSig = sig;
  box.innerHTML = '';
  for (const id of live) {
    const info = sideBetInfo(id);
    const w = game.sideWager[id];
    const b = document.createElement('button');
    b.className = 'sbpill' + (w > 0 ? ' on' : '');
    b.dataset.side = id;
    b.disabled = busy;
    b.setAttribute('aria-label', info.name + ' side bet ' + (w > 0 ? money(w) : 'off'));
    const mult = info.perHand && game.handCount > 1 ? ' ×' + game.handCount : '';
    b.innerHTML = '<span class="sn"></span><span class="sv"></span>';
    b.querySelector('.sn')!.textContent = info.name;
    b.querySelector('.sv')!.textContent = w > 0 ? money(w) + mult : 'off';
    b.title = info.perHand && game.handCount > 1 && w > 0 ? info.name + ' ' + money(w) + ' per hand = ' + money(w * game.handCount) : info.desc;
    b.addEventListener('click', () => { sfx.unlock(); if (!busy && game.cycleSideBet(id)) { sfx.chip(); refresh(); } });
    box.appendChild(b);
  }
}
function renderSideBetToggles() {
  const box = $('sidebet-toggles');
  box.innerHTML = '';
  for (const info of SIDE_BETS) {
    const on = game.sideActive[info.id];
    const row = document.createElement('div');
    row.className = 'sbrow';
    row.dataset.side = info.id;
    row.innerHTML = '<div class="sbtxt"><b></b><small></small></div><button class="sbtoggle"></button>';
    row.querySelector('b')!.textContent = info.name;
    row.querySelector('small')!.textContent = info.desc + (info.id === 'tripleMesa' ? ' · 3-hand mode only' : info.perHand ? ' · per hand' : ' · once per deal');
    const t = row.querySelector('button')!;
    t.dataset.side = info.id;
    t.textContent = on ? 'on' : 'off';
    t.setAttribute('aria-pressed', String(on));
    t.setAttribute('aria-label', info.name + ' side bet ' + (on ? 'on' : 'off'));
    t.addEventListener('click', () => {
      sfx.unlock();
      game.setSideActive(info.id, !game.sideActive[info.id]);
      saveSideActive();
      sfx.click();
      renderSideBetToggles();
      renderSideBetPaytable();
      refresh();
    });
    box.appendChild(row);
  }
}
function renderSideBetPaytable() {
  const box = $('paytable-sidebets');
  box.innerHTML = '';
  for (const info of SIDE_BETS) {
    const on = game.sideActive[info.id];
    const d = document.createElement('div');
    d.className = 'sbpay';
    d.dataset.side = info.id;
    const scope = info.id === 'tripleMesa' ? '3-hand mode only' : info.perHand ? 'per hand' : 'once per deal';
    d.innerHTML = '<div class="sbpn"><span></span><span class="' + (on ? 'on' : 'off') + '">' + (on ? '● active' : '○ off') + '</span></div><table></table>';
    d.querySelector('.sbpn span')!.textContent = info.name + ' (' + scope + ')';
    d.querySelector('table')!.innerHTML = info.pays.map(([n, o]) => '<tr><td>' + n + '</td><td>' + o + ' : 1</td></tr>').join('');
    box.appendChild(d);
  }
}

// ---------- pointer input (mouse / touch), phone + desktop ----------
// 1-finger / left-drag = look around (damped), 2-finger pinch / wheel = zoom.
// A press only counts as a tap on a 3D button if it moved < 10 px and never became a pinch.
const ray = new THREE.Raycaster();
const ndc = new THREE.Vector2();
let hoverBtn: Btn3D | null = null;
// undefined = panel not hit, null = panel hit but no control, string = control id
function previewPanelPick(clientX: number, clientY: number): string | null | undefined {
  if (!panelMesh.visible) return undefined;
  ndc.set((clientX / innerWidth) * 2 - 1, -(clientY / innerHeight) * 2 + 1);
  ray.setFromCamera(ndc, camera);
  const t = rayTarget(ray);
  return t.panelHit ? t.panel : undefined;
}
function pickButton(clientX: number, clientY: number): Btn3D | null {
  ndc.set((clientX / innerWidth) * 2 - 1, -(clientY / innerHeight) * 2 + 1);
  ray.setFromCamera(ndc, camera);
  const hits = ray.intersectObjects(buttons.filter((b) => b.mesh.visible).map((b) => b.mesh), false);
  if (!hits.length) return null;
  const b = buttons.find((x) => x.mesh === hits[0].object) ?? null;
  return b && b.enabled ? b : null;
}
const TAP_SLOP = 10; // px
const pointers = new Map<number, { x: number; y: number }>();
let gesture: { x: number; y: number; yaw: number; pitch: number; moved: boolean; multi: boolean } | null = null;
let pinch: { dist: number; zoom: number; fov: number } | null = null;

function pinchDist() {
  const [a, b] = [...pointers.values()];
  return Math.hypot(a.x - b.x, a.y - b.y);
}
function beginLook(p: { x: number; y: number }) {
  gesture = { x: p.x, y: p.y, yaw: yawT, pitch: pitchT, moved: gesture?.moved ?? false, multi: gesture?.multi ?? false };
}
function applyZoom(delta: number) {
  if (viewMode === 'sit') zoomT = clamp(zoomT + delta, ZOOM_MIN, ZOOM_MAX);
  else fovT = clamp(fovT + delta * 22, baseFov() * 0.62, baseFov() * 1.2);
}

canvas.addEventListener('pointerdown', (e) => {
  sfx.unlock();
  if (renderer.xr.isPresenting) return;
  if (e.pointerType === 'mouse' && e.button !== 0) return;
  pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  try { canvas.setPointerCapture(e.pointerId); } catch { /* ignore */ }
  if (pointers.size === 1) {
    gesture = { x: e.clientX, y: e.clientY, yaw: yawT, pitch: pitchT, moved: false, multi: false };
    pinch = null;
  } else if (pointers.size === 2) {
    if (gesture) gesture.multi = true;
    pinch = { dist: pinchDist(), zoom: zoomT, fov: fovT };
  }
});
canvas.addEventListener('pointermove', (e) => {
  if (renderer.xr.isPresenting) return;
  const p = pointers.get(e.pointerId);
  if (!p) {
    if (e.pointerType === 'mouse') {
      const b = pickButton(e.clientX, e.clientY);
      if (b !== hoverBtn) { hoverBtn = b; canvas.style.cursor = b ? 'pointer' : 'grab'; refresh(); }
    }
    return;
  }
  p.x = e.clientX; p.y = e.clientY;
  if (pointers.size >= 2 && pinch) {
    const d = pinchDist();
    if (viewMode === 'sit') zoomT = clamp(pinch.zoom + (pinch.dist - d) * 0.004, ZOOM_MIN, ZOOM_MAX);
    else fovT = clamp(pinch.fov * (pinch.dist / Math.max(1, d)), baseFov() * 0.62, baseFov() * 1.2);
    return;
  }
  if (!gesture || pointers.size !== 1) return;
  const dx = e.clientX - gesture.x, dy = e.clientY - gesture.y;
  if (!gesture.moved && Math.hypot(dx, dy) > TAP_SLOP) gesture.moved = true;
  if (gesture.moved && !gesture.multi && !camTween) {
    const sens = 0.0042 * (fov / baseFov());
    const yawLimit = viewMode === 'walk' ? Math.PI : 1.35;
    let ny = gesture.yaw + dx * sens;
    if (viewMode === 'sit') {
      const base = seatAngles(seat).yaw;
      ny = base + clamp(wrapPi(ny - base), -yawLimit, yawLimit);
    }
    yawT = ny;
    const [lo, hi] = viewMode === 'walk' ? [-1.2, 0.55] : [-1.15, 0.2];
    pitchT = clamp(gesture.pitch - dy * sens * 0.8, lo, hi);
  }
});
function endPointer(e: PointerEvent, cancelled: boolean) {
  if (!pointers.has(e.pointerId)) return;
  const wasSingle = pointers.size === 1;
  pointers.delete(e.pointerId);
  if (wasSingle) {
    if (!cancelled && gesture && !gesture.moved && !gesture.multi && !renderer.xr.isPresenting) {
      const pid = vrPreview ? previewPanelPick(e.clientX, e.clientY) : undefined;
      if (pid) { panelAct(pid); return; }
      if (pid === null) return; // tapped the open panel but not on a control
      const b = pickButton(e.clientX, e.clientY);
      if (b) { pressFeedback(b); act(b.action); }
      else { const ci = pickVpCard(e.clientX, e.clientY); if (ci >= 0) { sfx.unlock(); toggleVpHold(ci); } }
    }
    gesture = null;
    pinch = null;
  } else if (pointers.size === 1) {
    // one finger lifted after a pinch: keep looking from the remaining finger, never a tap
    pinch = null;
    const rest = [...pointers.values()][0];
    if (gesture) gesture.multi = true;
    beginLook(rest);
    if (gesture) gesture.multi = true;
  }
}
canvas.addEventListener('pointerup', (e) => endPointer(e, false));
canvas.addEventListener('pointercancel', (e) => endPointer(e, true));
canvas.addEventListener('wheel', (e) => {
  if (renderer.xr.isPresenting) return;
  e.preventDefault();
  applyZoom(Math.sign(e.deltaY) * Math.min(0.12, Math.abs(e.deltaY) * 0.0012));
}, { passive: false });
canvas.addEventListener('contextmenu', (e) => e.preventDefault());

// ---------- seat / stand / walk HUD ----------
for (const b of document.querySelectorAll<HTMLButtonElement>('#viewbar [data-seat]')) {
  b.addEventListener('click', () => { sfx.unlock(); manualSeat = true; sitAt(b.dataset.seat as SeatId); });
}
$('stand').addEventListener('click', () => { sfx.unlock(); standUp(); });
$('sit').addEventListener('click', () => { sfx.unlock(); sitAt(seat); });

// on-screen thumbstick (touch or mouse)
const stickEl = $('stick'), knobEl = $('knob');
let stickId: number | null = null;
function moveKnob(e: PointerEvent) {
  const r = stickEl.getBoundingClientRect();
  const max = r.width * 0.34;
  let dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
  const len = Math.hypot(dx, dy);
  if (len > max) { dx = (dx / len) * max; dy = (dy / len) * max; }
  knobEl.style.transform = 'translate(' + dx + 'px,' + dy + 'px)';
  const mag = Math.min(1, len / max);
  const dead = 0.12;
  const scaled = mag < dead ? 0 : (mag - dead) / (1 - dead);
  stick.x = len ? (dx / len) * scaled : 0;
  stick.y = len ? -(dy / len) * scaled : 0;
}
function releaseStick() {
  stickId = null;
  stick.x = stick.y = 0;
  knobEl.style.transform = '';
}
stickEl.addEventListener('pointerdown', (e) => {
  e.preventDefault();
  stickId = e.pointerId;
  try { stickEl.setPointerCapture(e.pointerId); } catch { /* ignore */ }
  moveKnob(e);
});
stickEl.addEventListener('pointermove', (e) => { if (e.pointerId === stickId) moveKnob(e); });
stickEl.addEventListener('pointerup', (e) => { if (e.pointerId === stickId) releaseStick(); });
stickEl.addEventListener('pointercancel', (e) => { if (e.pointerId === stickId) releaseStick(); });

const MOVE_KEYS = ['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'];
addEventListener('keydown', (e) => {
  if (viewMode !== 'walk' || renderer.xr.isPresenting || (e.target as HTMLElement)?.closest('dialog')) return;
  const k = e.key.toLowerCase();
  if (!MOVE_KEYS.includes(k)) return;
  if ((e.target as HTMLElement)?.tagName === 'INPUT') return;
  e.preventDefault();
  keys.add(k);
});
addEventListener('keyup', (e) => keys.delete(e.key.toLowerCase()));
addEventListener('blur', () => { keys.clear(); releaseStick(); });

// ---------- HUD ----------
$('deal').addEventListener('click', () => act('deal'));
// phone: while a hand is live the chip + hands rows only cover the 3D action buttons and the felt, so tuck them away
{
  const dealEl = $('deal');
  const syncHandLive = () => document.body.classList.toggle('hand-live', dealEl.hidden);
  new MutationObserver(syncHandLive).observe(dealEl, { attributes: true, attributeFilter: ['hidden'] });
  syncHandLive();
}
$('pull').addEventListener('click', () => act('pull'));
$('ride').addEventListener('click', () => act('ride'));
$('bet3').addEventListener('click', () => act('bet3'));
$('split').addEventListener('click', () => act('split'));
$('surrender').addEventListener('click', () => act('surrender'));
$('bj-spread-down').addEventListener('click', () => { sfx.unlock(); stepBjUnits(-1); });
$('bj-spread-up').addEventListener('click', () => { sfx.unlock(); stepBjUnits(1); });
$('bj-count-hide').addEventListener('click', () => { sfx.unlock(); countHidden = !countHidden; refresh(); });
$('bj-count-tools').addEventListener('click', () => { sfx.unlock(); openBjTools('counting'); });
$('open-bj-tools').addEventListener('click', () => { sfx.unlock(); openBjTools('counting'); });
$('bj-tools-close').addEventListener('click', () => { sfx.unlock(); closeBjTools(); });
$('bj-tools').addEventListener('click', (e) => { if (e.target === $('bj-tools')) closeBjTools(); });
for (const b of document.querySelectorAll<HTMLButtonElement>('button[data-bjtab]')) {
  b.addEventListener('click', () => { sfx.unlock(); bjToolsTab = b.dataset.bjtab as 'counting' | 'rules' | 'bankroll'; refreshBjToolsUi(); });
}
$('bj-count-toggle').addEventListener('click', () => { sfx.unlock(); setCoachMode(coachMode === 'count' ? 'off' : 'count'); });
$('bj-hide-toggle').addEventListener('click', () => { sfx.unlock(); countHidden = !countHidden; sfx.click(); refresh(); });
$('bj-m-down').addEventListener('click', () => { sfx.unlock(); stepBjUnits(-1); });
$('bj-m-up').addEventListener('click', () => { sfx.unlock(); stepBjUnits(1); });
$('bj-m-match').addEventListener('click', () => { sfx.unlock(); matchBjSpread(); });
$('bj-qrc-down').addEventListener('click', () => { sfx.unlock(); quizRC--; refreshBjToolsUi(); });
$('bj-qrc-up').addEventListener('click', () => { sfx.unlock(); quizRC++; refreshBjToolsUi(); });
$('bj-qtc-down').addEventListener('click', () => { sfx.unlock(); quizTC = Math.round((quizTC - 0.5) * 2) / 2; refreshBjToolsUi(); });
$('bj-qtc-up').addEventListener('click', () => { sfx.unlock(); quizTC = Math.round((quizTC + 0.5) * 2) / 2; refreshBjToolsUi(); });
$('bj-q-check').addEventListener('click', () => { sfx.unlock(); submitCountQuiz(); });
$('bj-rule-s17').addEventListener('click', () => { sfx.unlock(); setBjRules({ hitSoft17: false }); });
$('bj-rule-h17').addEventListener('click', () => { sfx.unlock(); setBjRules({ hitSoft17: true }); });
$('bj-rule-32').addEventListener('click', () => { sfx.unlock(); setBjRules({ blackjackPayout: '3:2' }); });
$('bj-rule-65').addEventListener('click', () => { sfx.unlock(); setBjRules({ blackjackPayout: '6:5' }); });
$('bj-rule-suroff').addEventListener('click', () => { sfx.unlock(); setBjRules({ lateSurrender: false }); });
$('bj-rule-suron').addEventListener('click', () => { sfx.unlock(); setBjRules({ lateSurrender: true }); });

function openBjTools(tab: 'counting' | 'rules' | 'bankroll' = 'counting') {
  sheetReturn = $('settings').hidden ? null : 'settings';
  closeSheets();
  bjToolsTab = tab;
  $('bj-tools').hidden = false;
  refreshBjToolsUi();
}
function closeBjTools() {
  $('bj-tools').hidden = true;
  if (sheetReturn === 'settings') openSettings();
  sheetReturn = null;
}
function refreshBjToolsUi() {
  const bjMode = isBJ();
  for (const el of document.querySelectorAll<HTMLElement>('.bj-only')) el.hidden = !bjMode;
  $('bj-settings-sec').hidden = !bjMode;
  if (!bjMode) return;
  const r = bj.rules;
  $('bj-rules-summary').textContent = (r.hitSoft17 ? 'H17 (hits soft 17)' : 'S17 (stands all 17s)') + ' · ' + r.blackjackPayout + ' · late surrender ' + (r.lateSurrender ? 'on' : 'off');
  if ($('bj-tools').hidden) return;
  for (const b of document.querySelectorAll<HTMLButtonElement>('button[data-bjtab]')) {
    const active = b.dataset.bjtab === bjToolsTab;
    b.classList.toggle('sel', active);
    b.setAttribute('aria-selected', String(active));
  }
  $('bjtab-counting').hidden = bjToolsTab !== 'counting';
  $('bjtab-rules').hidden = bjToolsTab !== 'rules';
  $('bjtab-bankroll').hidden = bjToolsTab !== 'bankroll';

  const locked = !proUnlocked();
  const countOn = !locked && coachMode === 'count';
  const ct = $('bj-count-toggle');
  ct.textContent = countOn ? 'on' : locked ? 'pro' : 'off';
  ct.setAttribute('aria-pressed', String(countOn));
  ct.classList.toggle('sel', countOn);
  const ht = $('bj-hide-toggle');
  ht.textContent = countHidden ? 'hidden' : 'shown';
  ht.setAttribute('aria-pressed', String(countHidden));
  ht.classList.toggle('sel', countHidden);

  $('bj-rc').textContent = countHidden ? '—' : fmtSigned(bj.runningCount);
  $('bj-tc').textContent = countHidden ? '—' : fmtSigned(bj.trueCount, 1);
  $('bj-decks').textContent = bj.decksRemaining.toFixed(1);
  $('bj-suggest').textContent = countHidden ? '—' : bj.suggestedUnits + '× (' + money(bj.unit * bj.suggestedUnits) + ')';
  $('bj-m-val').textContent = bj.betUnits + '× (' + money(bj.mainBet) + ')';
  const canBetEdit = (bj.phase === 'betting' || bj.phase === 'showdown') && !busy;
  ($('bj-m-down') as HTMLButtonElement).disabled = !canBetEdit || bj.betUnits <= 1;
  ($('bj-m-up') as HTMLButtonElement).disabled = !canBetEdit || bj.betUnits >= 8;
  ($('bj-m-match') as HTMLButtonElement).disabled = !canBetEdit || countHidden;

  $('bj-qrc-val').textContent = fmtSigned(quizRC);
  $('bj-qtc-val').textContent = fmtSigned(quizTC, 1);
  const qPct = countQuizStats.total ? Math.round((countQuizStats.correct / countQuizStats.total) * 100) + '% ' : '';
  $('bj-q-acc').textContent = qPct + '(' + countQuizStats.correct + '/' + countQuizStats.total + ')';
  $('bj-q-result').textContent = lastCountGrade ? lastCountGrade.text : '';
  $('bj-edu-note').textContent = BJ_EDUCATIONAL_NOTE;

  // Rules tab
  const rulesEditable = (bj.phase === 'betting' || bj.phase === 'showdown') && !busy;
  $('bj-rules-lock').hidden = rulesEditable;
  for (const [id, on] of [
    ['bj-rule-s17', !r.hitSoft17], ['bj-rule-h17', r.hitSoft17],
    ['bj-rule-32', r.blackjackPayout === '3:2'], ['bj-rule-65', r.blackjackPayout === '6:5'],
    ['bj-rule-suroff', !r.lateSurrender], ['bj-rule-suron', r.lateSurrender],
  ] as [string, boolean][]) {
    const btn = $(id) as HTMLButtonElement;
    btn.classList.toggle('sel', on);
    btn.setAttribute('aria-pressed', String(on));
    btn.disabled = !rulesEditable;
  }
  $('bj-exp-soft17').textContent = BJ_RULE_EXPLANATIONS.soft17;
  $('bj-exp-payout').textContent = BJ_RULE_EXPLANATIONS.payout;
  $('bj-exp-surrender').textContent = BJ_RULE_EXPLANATIONS.surrender;

  // Bankroll tab
  const g = estimateBankrollGuide(bj.bankroll);
  $('bj-br-now').textContent = money(g.bankroll);
  $('bj-br-unit').textContent = money(g.recommendedUnit) + ' (chip ' + money(g.playableChip) + ')';
  $('bj-br-spread').textContent = money(g.recommendedUnit) + ' – ' + money(g.maxSpreadBet);
  $('bj-br-swing').textContent = '±' + money(g.est100HandSwing);
  $('bj-br-formula').textContent = g.formulaNote;
  const warn = $('bj-br-warn');
  warn.hidden = !g.underfundedForMinChip;
  warn.textContent = g.underfundedForMinChip ? 'Note: below $1,000, even a $5 chip is larger than 1/200 of bankroll, so variance is higher.' : '';
  $('bj-br-note').textContent = BJ_BANKROLL_NOTE;
}
$('next').addEventListener('click', () => act('next'));
$('rebuy').addEventListener('click', () => act('rebuy'));
$('reset').addEventListener('click', () => { sfx.unlock(); resetBankroll(); });
$('reset-settings').addEventListener('click', () => { sfx.unlock(); resetBankroll(); refresh(); });
$('mute').addEventListener('click', () => act('mute'));
$('music').addEventListener('click', () => act('music'));
$('music-next').addEventListener('click', () => act('musicNext'));
for (const b of document.querySelectorAll<HTMLButtonElement>('#chips .chip')) b.addEventListener('click', () => setUnit(Number(b.dataset.unit)));
for (const b of document.querySelectorAll<HTMLButtonElement>('#hands button')) b.addEventListener('click', () => { sfx.unlock(); setHands(Number(b.dataset.hands)); });
$('paytable-btn').addEventListener('click', () => { renderSideBetPaytable(); renderPaytableForMode(); $('paytable').hidden = false; });
$('paytable-close').addEventListener('click', () => { $('paytable').hidden = true; });
$('paytable').addEventListener('click', (e) => { if (e.target === $('paytable')) $('paytable').hidden = true; });

// ---------- Settings + Mesa Nights Music Player sheets ----------
let playerGenre = 'All';
let playerQuery = '';
function openSettings() { $('player').hidden = true; $('settings').hidden = false; renderSideBetToggles(); updateMusicHud(); }
function openPlayer() { $('settings').hidden = true; $('player').hidden = false; renderTrackList(); updateMusicHud(); }
function closeSheets() { $('settings').hidden = true; $('player').hidden = true; $('trainer').hidden = true; $('upgrade').hidden = true; $('terms').hidden = true; $('bj-tools').hidden = true; $('friends').hidden = true; }
function matchesTrack(i: number) {
  const t = TRACKS[i];
  if (playerGenre !== 'All' && t.genre !== playerGenre) return false;
  const q = playerQuery.trim().toLowerCase();
  if (!q) return true;
  return (t.title + ' ' + t.genre + ' ' + t.album).toLowerCase().includes(q);
}
function renderGenres() {
  const box = $('genres');
  box.innerHTML = '';
  for (const g of ['All', ...GENRES]) {
    const b = document.createElement('button');
    b.className = 'gpill' + (g === playerGenre ? ' sel' : '');
    b.dataset.genre = g;
    b.textContent = g;
    b.setAttribute('aria-pressed', String(g === playerGenre));
    b.addEventListener('click', () => { playerGenre = g; renderGenres(); renderTrackList(); });
    box.appendChild(b);
  }
}
function renderTrackList() {
  const list = $('tracklist');
  list.innerHTML = '';
  let shown = 0;
  TRACKS.forEach((t, i) => {
    if (!matchesTrack(i)) return;
    shown++;
    const b = document.createElement('button');
    b.dataset.index = String(i);
    b.setAttribute('role', 'listitem');
    const active = i === music.index;
    b.className = active ? 'active' : '';
    b.innerHTML = '<span class="tt"></span><span class="genre"></span>';
    const tt = b.querySelector('.tt')!;
    tt.textContent = t.title;
    const small = document.createElement('small');
    small.textContent = t.album;
    tt.appendChild(small);
    b.querySelector('.genre')!.textContent = t.genre;
    b.addEventListener('click', () => { music.playIndex(i); });
    list.appendChild(b);
  });
  $('noresults').hidden = shown > 0;
}
function updatePlayerHud() {
  const t = music.track;
  $('np-title').textContent = t.title;
  $('np-genre').textContent = t.genre;
  const pb = $('np-play') as HTMLButtonElement;
  pb.textContent = music.enabled ? 'pause' : 'play';
  pb.classList.toggle('on', music.enabled);
  const vol = $('np-vol') as HTMLInputElement;
  const v = String(Math.round(music.el.volume * 100));
  if (vol.value !== v) vol.value = v;
  for (const b of document.querySelectorAll<HTMLButtonElement>('#tracklist button')) {
    b.classList.toggle('active', Number(b.dataset.index) === music.index);
  }
}
$('settings-btn').addEventListener('click', () => { sfx.unlock(); openSettings(); });
$('settings-close').addEventListener('click', closeSheets);
$('settings').addEventListener('click', (e) => { if (e.target === $('settings')) closeSheets(); });
$('open-player').addEventListener('click', openPlayer);
$('player-close').addEventListener('click', closeSheets);
$('player').addEventListener('click', (e) => { if (e.target === $('player')) closeSheets(); });
$('np-play').addEventListener('click', () => act('music'));
$('np-next').addEventListener('click', () => act('musicNext'));
$('np-prev').addEventListener('click', () => { music.prev(); });
$('np-vol').addEventListener('input', (e) => { music.setVolume(Number((e.target as HTMLInputElement).value) / 100); });
$('search').addEventListener('input', (e) => { playerQuery = (e.target as HTMLInputElement).value; renderTrackList(); });
addEventListener('keydown', (e) => { if (e.key === 'Escape') closeSheets(); });
renderGenres();
renderTrackList();
renderSideBetToggles();
renderSideBetPaytable();



// ---------- Pro Trainer sheets: Settings section, Trainer & Stats, upgrade card, Terms & Privacy ----------
let sheetReturn: 'settings' | null = null;
function requirePro(feature: ProFeature): boolean {
  if (proUnlocked()) return true;
  void feature;
  $('upgrade').hidden = false;
  return false;
}
function setProPreview(on: boolean) {
  proPreview = on;
  lsSet(PRO_KEY, on ? '1' : '0');
  if (!on && turbo) { turbo = false; lsSet(TURBO_KEY, '0'); }
  review.sync();
  refreshTrainerUi();
  refresh();
}
function setCoachMode(mode: CoachMode) {
  if (mode !== 'off' && !requirePro('coach')) return;
  coachMode = mode;
  lastGrade = null;
  lsSet(COACH_KEY, mode);
  refreshTrainerUi();
  refresh();
}
function setTurbo(on: boolean) {
  if (on && !requirePro('turbo')) return;
  turbo = on;
  lsSet(TURBO_KEY, on ? '1' : '0');
  refreshTrainerUi();
}
function setStartBankroll(n: number) {
  if (!BANK_PRESETS.includes(n)) return;
  startBankroll = n;
  lsSet(BANK_KEY, String(n));
  if (!busy) resetBankroll();
  refreshTrainerUi();
  refresh();
}
function openTrainer() {
  sheetReturn = $('settings').hidden ? null : 'settings';
  closeSheets();
  $('trainer').hidden = false;
  refreshTrainerUi();
}
function closeTrainer() {
  $('trainer').hidden = true;
  if (sheetReturn === 'settings') openSettings();
  sheetReturn = null;
}

function refreshTrainerUi() {
  const locked = !proUnlocked();
  $('pro-status').textContent = locked ? 'free view' : 'pro preview active';
  $('pro-status').classList.toggle('free', locked);
  $('pro-toggle').textContent = locked ? 'preview pro (test unlock)' : 'switch to free view';
  const shownMode: CoachMode = locked ? 'off' : coachMode;
  for (const b of document.querySelectorAll<HTMLButtonElement>('button[data-coach]')) {
    const m = b.dataset.coach as CoachMode;
    b.classList.toggle('sel', m === shownMode);
    b.classList.toggle('locked', locked && m !== 'off');
    b.setAttribute('aria-pressed', String(m === shownMode));
  }
  for (const id of ['turbo', 'turbo-trainer']) {
    const b = $(id);
    b.textContent = turbo && !locked ? 'on' : 'off';
    b.setAttribute('aria-pressed', String(turbo && !locked));
    b.classList.toggle('sel', turbo && !locked);
  }
  for (const b of document.querySelectorAll<HTMLButtonElement>('button[data-bank]')) {
    const on = Number(b.dataset.bank) === startBankroll;
    b.classList.toggle('sel', on);
    b.setAttribute('aria-pressed', String(on));
  }
  const acc = accuracyPct(stats);
  $('st-acc').textContent = acc === null ? '—' : Math.round(acc) + '%';
  $('st-graded').textContent = String(stats.graded);
  $('st-streak').textContent = String(stats.streak);
  $('st-mistakes').textContent = String(stats.mistakes);
  $('st-evlost').textContent = money2(stats.evLostDollars);
  const log = $('decision-log');
  log.innerHTML = '';
  if (!stats.log.length) {
    const d = document.createElement('div');
    d.className = 'dempty';
    d.textContent = 'no graded decisions yet · set coach mode to quiz and play a hand';
    log.appendChild(d);
  }
  for (const r of [...stats.log].reverse()) {
    const d = document.createElement('div');
    d.className = 'drow ' + r.grade;
    d.dataset.grade = r.grade;
    const b = document.createElement('b');
    b.textContent = (r.grade === 'optimal' ? '✓ ' : '✗ ') + r.spot + ' · bet ' + r.bet + ' · ' + r.cards + ' · you: ' + r.choice;
    const sm = document.createElement('small');
    sm.textContent = (r.grade === 'optimal' ? 'optimal' : 'optimal was ' + r.optimal + ' · −' + money2(r.evLostDollars) + ' EV') + ' · ' + r.reason;
    d.append(b, sm);
    log.appendChild(d);
  }
  $('mr-state').textContent = mrSupported ? 'passthrough available' : 'quest 3 / 3s in the headset browser';
}

function exportCsv() {
  if (!requirePro('csv')) return;
  const blob = new Blob([historyCsv(stats.log)], { type: 'text/csv;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'mesa-nights-poker-hand-history.csv';
  document.body.appendChild(a);
  a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
}

for (const b of document.querySelectorAll<HTMLButtonElement>('button[data-coach]')) b.addEventListener('click', () => { sfx.unlock(); setCoachMode(b.dataset.coach as CoachMode); });
for (const b of document.querySelectorAll<HTMLButtonElement>('button[data-bank]')) b.addEventListener('click', () => { sfx.unlock(); setStartBankroll(Number(b.dataset.bank)); });
for (const id of ['turbo', 'turbo-trainer']) $(id).addEventListener('click', () => { sfx.unlock(); setTurbo(!(turbo && proUnlocked())); });
$('pro-toggle').addEventListener('click', () => { sfx.unlock(); setProPreview(!proPreview); });
$('open-trainer').addEventListener('click', () => { sfx.unlock(); openTrainer(); });
$('coach').addEventListener('click', () => { sfx.unlock(); openTrainer(); });
$('trainer-close').addEventListener('click', closeTrainer);
$('trainer').addEventListener('click', (e) => { if (e.target === $('trainer')) closeTrainer(); });
$('reset-stats').addEventListener('click', () => { stats = emptyStats(); lastGrade = null; saveStats(); refreshTrainerUi(); refresh(); });
$('export-csv').addEventListener('click', exportCsv);
$('upgrade-close').addEventListener('click', () => { $('upgrade').hidden = true; });
$('upgrade').addEventListener('click', (e) => { if (e.target === $('upgrade')) $('upgrade').hidden = true; });
$('preview-pro').addEventListener('click', () => { if (LICENSE_ENFORCED) return; setProPreview(true); $('upgrade').hidden = true; });
$('open-terms').addEventListener('click', () => { $('terms').hidden = false; });
$('terms-close').addEventListener('click', () => { $('terms').hidden = true; });
$('terms-ok').addEventListener('click', () => { $('terms').hidden = true; });
$('terms').addEventListener('click', (e) => { if (e.target === $('terms')) $('terms').hidden = true; });


// ---------- VR controls: 3D side-bet pads, SETTINGS / SIDE BETS / COACH buttons, floating VR Control Panel ----------
// HTML sheets are hidden while presenting (body.xr .modal), so VR gets its own world-space controls.
// Everything here is VR-only (or VR-preview for headless proof shots) and never touches the phone/desktop HUD.
let vrPreview = false;
const inVr = () => renderer.xr.isPresenting || vrPreview;
const PAD_TILT = -(Math.PI / 2 - THREE.MathUtils.degToRad(18)); // 18° up from flat, like the tilted cards

type SideBetId = (typeof SIDE_BET_IDS)[number];
const sidePads = new Map<SideBetId, Btn3D>();
for (const id of SIDE_BET_IDS) {
  const b = makeButton(('side:' + id) as Action, sideBetInfo(id).name.toUpperCase(), 'dark', 0, 0.8, 0.43, 0.25, 0.125);
  b.mesh.rotation.x = PAD_TILT;
  b.mesh.position.y = 0.9;
  b.mesh.visible = false;
  sidePads.set(id, b);
}
const settingsBtn = makeButton('vrSettings', 'SETTINGS', 'gold', -0.262, 0.98, 0.10, 0.16, 0.065);
const sideBetsBtn = makeButton('vrSideBets', 'SIDE BETS', 'gold', -0.42, 1.01, 0.08, 0.17, 0.07);
const coachBtn = makeButton('vrCoach', 'COACH OFF', 'dark', 0.36, 1.03, 0.02, 0.17, 0.06);
for (const b of [settingsBtn, sideBetsBtn, coachBtn]) b.mesh.visible = false;

// two-line high-contrast pad label: side-bet name + current wager
const padSig = new Map<Btn3D, string>();
function padTexture(name: string, wager: string, on: boolean, hover: boolean, pressed: boolean) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 256;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = pressed ? '#ffe28a' : on ? '#1f7a45' : '#10131c';
  ctx.beginPath(); ctx.roundRect(6, 6, 500, 244, 36); ctx.fill();
  ctx.lineWidth = hover || pressed ? 18 : 10;
  ctx.strokeStyle = hover || pressed ? '#ffffff' : on ? '#ffe28a' : '#f3d58a';
  ctx.beginPath(); ctx.roundRect(6, 6, 500, 244, 36); ctx.stroke();
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = pressed ? '#1a1206' : '#ffffff';
  ctx.font = 'bold 64px Arial, sans-serif';
  let size = 64;
  while (ctx.measureText(name).width > 460 && size > 36) { size -= 2; ctx.font = 'bold ' + size + 'px Arial, sans-serif'; }
  ctx.fillText(name, 256, 84);
  ctx.fillStyle = pressed ? '#1a1206' : on ? '#ffe28a' : '#cfd6e6';
  ctx.font = 'bold 78px Arial, sans-serif';
  ctx.fillText(wager, 256, 180);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
let pressedBtn: Btn3D | null = null;
function refreshSidePad(b: Btn3D, id: SideBetId, visible: boolean) {
  b.mesh.visible = visible;
  b.enabled = visible && game.phase === 'betting' && !busy;
  if (!visible) return;
  const w = game.sideWager[id];
  const label = w > 0 ? '$' + w : 'OFF';
  const hover = hoverBtn === b, pressed = pressedBtn === b;
  const sig = [label, hover, pressed, b.enabled].join('|');
  if (padSig.get(b) !== sig) {
    padSig.set(b, sig);
    const mat = b.mesh.material as THREE.MeshBasicMaterial;
    mat.map?.dispose();
    mat.map = padTexture(sideBetInfo(id).name.toUpperCase(), label, w > 0, hover, pressed);
    mat.needsUpdate = true;
    b.label = sideBetInfo(id).name.toUpperCase() + ' ' + label;
  }
  (b.mesh.material as THREE.MeshBasicMaterial).opacity = b.enabled ? 1 : 0.5;
}
function layoutSidePads(live: SideBetId[]) {
  const n = live.length;
  if (!n) return;
  const spacing = Math.min(0.27, 1.3 / n);
  const w = Math.min(0.25, spacing - 0.02);
  live.forEach((id, i) => {
    const b = sidePads.get(id)!;
    b.mesh.position.x = (i - (n - 1) / 2) * spacing;
    b.mesh.scale.set(w / 0.25, 1, 1);
  });
}

// ----- floating VR Control Panel (one canvas texture = 1 draw call) -----
type PanelTab = 'replay' | 'music' | 'side' | 'settings' | 'friends' | 'count' | 'rules';
let panelOpen = false;
let panelTab: PanelTab = 'music';
const PANEL_W = 1280, PANEL_H = 860;
const panelCanvas = document.createElement('canvas');
panelCanvas.width = PANEL_W; panelCanvas.height = PANEL_H;
const panelTex = new THREE.CanvasTexture(panelCanvas);
panelTex.colorSpace = THREE.SRGBColorSpace;
panelTex.anisotropy = 4;
const panelMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.78, 0.78 * PANEL_H / PANEL_W), new THREE.MeshBasicMaterial({ map: panelTex, transparent: true }));
panelMesh.position.set(0, 1.01, 0.1);
panelMesh.rotation.x = -THREE.MathUtils.degToRad(14);
panelMesh.visible = false;
panelMesh.renderOrder = 12;
(panelMesh.material as THREE.MeshBasicMaterial).depthTest = false;
buttonRoot.add(panelMesh);
interface Region { id: string; x: number; y: number; w: number; h: number }
let panelRegions: Region[] = [];
let panelHover: string | null = null;
let panelPressed: string | null = null;
let panelSig = '';

function panelButton(ctx: CanvasRenderingContext2D, id: string, x: number, y: number, w: number, h: number, label: string, opts: { active?: boolean; style?: 'gold' | 'dark' | 'green' | 'red'; font?: number; disabled?: boolean } = {}) {
  panelRegions.push({ id, x, y, w, h });
  const active = Boolean(opts.active), hover = panelHover === id, pressed = panelPressed === id;
  const style = opts.style ?? 'dark';
  ctx.fillStyle = pressed ? '#ffe28a' : active ? '#f0c860' : style === 'gold' ? '#b8862c' : style === 'green' ? '#1f8f4e' : style === 'red' ? '#a8322c' : '#262c3c';
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 22); ctx.fill();
  ctx.lineWidth = hover || pressed ? 10 : 5;
  ctx.strokeStyle = hover || pressed ? '#ffffff' : active ? '#ffffff' : '#f3d58a';
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 22); ctx.stroke();
  ctx.fillStyle = pressed || active ? '#1a1206' : '#ffffff';
  ctx.globalAlpha = opts.disabled ? 0.45 : 1;
  ctx.font = 'bold ' + (opts.font ?? 46) + 'px Arial, sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  let size = opts.font ?? 46;
  while (ctx.measureText(label).width > w - 28 && size > 26) { size -= 2; ctx.font = 'bold ' + size + 'px Arial, sans-serif'; }
  ctx.fillText(label, x + w / 2, y + h / 2 + 2);
  ctx.globalAlpha = 1;
}

function drawPanel(force = false) {
  if (!panelOpen) return;
  const ms = music.state();
  const sig = JSON.stringify([panelTab, panelHover, panelPressed, ms.enabled, ms.failed, ms.index, ms.volume, playerGenre, game.sideActive, coachMode, proUnlocked(), turbo, tableLevel, startBankroll, game.phase, busy, gesturesOn, gameMode, d3.phase, d3.cactusOn, dh.phase, dh.tripsOn, ds.phase, ds.bonusOn, vp.phase, vp.coins, vp.holdMask, bj.phase, bj.pairsOn, bj.betUnits, bj.runningCount, bj.seenCards, bj.rules, bj.bankroll, countHidden, quizRC, quizTC, countQuizStats, lastCountGrade?.text]);
  if (!force && sig === panelSig) return;
  panelSig = sig;
  panelRegions = [];
  const ctx = panelCanvas.getContext('2d')!;
  ctx.clearRect(0, 0, PANEL_W, PANEL_H);
  ctx.fillStyle = 'rgba(8, 14, 20, 0.96)';
  ctx.beginPath(); ctx.roundRect(4, 4, PANEL_W - 8, PANEL_H - 8, 40); ctx.fill();
  ctx.lineWidth = 10; ctx.strokeStyle = '#c8824f';
  ctx.beginPath(); ctx.roundRect(8, 8, PANEL_W - 16, PANEL_H - 16, 38); ctx.stroke();
  ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.fillStyle = '#f3d58a'; ctx.font = 'bold 50px Georgia, serif';
  if (panelTab !== 'replay') ctx.fillText('MESA NIGHTS CONTROLS', 44, 66);
  panelButton(ctx, 'close', PANEL_W - 230, 26, 190, 80, 'CLOSE', { style: 'red', font: 44 });

  if (panelTab === 'replay') {
    review.drawVR(ctx, (id, x, y, w, h, label, enabled, accent) => {
      panelButton(ctx, 'review:' + id, x, y, w, h, label, { disabled: !enabled, active: accent, font: 40 });
      if (!enabled) panelRegions.pop();
    });
    panelTex.needsUpdate = true;
    return;
  }
  const tabs: [PanelTab, string][] = isBJ()
    ? [['music', 'MUSIC'], ['count', 'COUNT'], ['rules', 'RULES'], ['friends', 'FRIENDS'], ['settings', 'SETTINGS']]
    : isRing() ? [['music', 'MUSIC'], ['friends', 'FRIENDS'], ['settings', 'SETTINGS']] : [['music', 'MUSIC'], ['side', 'SIDE BETS'], ['friends', 'FRIENDS'], ['settings', 'SETTINGS']];
  const tabGap = 18;
  const tabW = Math.floor((PANEL_W - 88 - tabGap * (tabs.length - 1)) / tabs.length);
  tabs.forEach(([t, label], i) => panelButton(ctx, 'tab:' + t, 44 + i * (tabW + tabGap), 126, tabW, 86, label, { active: panelTab === t, font: tabs.length === 4 ? 40 : 48 }));

  if (panelTab === 'music') {
    ctx.fillStyle = '#0b2a2b';
    ctx.beginPath(); ctx.roundRect(44, 236, PANEL_W - 88, 190, 24); ctx.fill();
    ctx.strokeStyle = '#d8b25e'; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(44, 236, PANEL_W - 88, 190, 24); ctx.stroke();
    ctx.textAlign = 'center';
    ctx.fillStyle = '#f3d58a'; ctx.font = 'bold 36px Arial, sans-serif';
    ctx.fillText(ms.failed ? 'COULD NOT PLAY  ·  PRESS PLAY TO RETRY' : ms.enabled ? 'NOW PLAYING' : 'PAUSED  ·  NOW SELECTED', PANEL_W / 2, 276);
    ctx.fillStyle = '#ffffff'; ctx.font = 'bold 68px Arial, sans-serif';
    let s = 68; while (ctx.measureText(ms.title).width > PANEL_W - 140 && s > 40) { s -= 2; ctx.font = 'bold ' + s + 'px Arial, sans-serif'; }
    ctx.fillText(ms.title, PANEL_W / 2, 342);
    ctx.fillStyle = '#cfe8e0'; ctx.font = 'bold 40px Arial, sans-serif';
    ctx.fillText(ms.genre + '  ·  ' + music.track.album, PANEL_W / 2, 398);
    panelButton(ctx, 'prev', 44, 452, 370, 110, '◀ PREV', { font: 52 });
    panelButton(ctx, 'play', 454, 452, 372, 110, ms.enabled ? '❚❚ PAUSE' : '▶ PLAY', { style: ms.enabled ? 'green' : 'gold', active: false, font: 52 });
    panelButton(ctx, 'next', 866, 452, 370, 110, 'NEXT ▶', { font: 52 });
    ctx.textAlign = 'left'; ctx.fillStyle = '#f3d58a'; ctx.font = 'bold 44px Arial, sans-serif';
    ctx.fillText('VOLUME', 60, 640);
    panelButton(ctx, 'volDown', 300, 586, 170, 108, '−', { font: 72 });
    ctx.textAlign = 'center'; ctx.fillStyle = '#ffffff'; ctx.font = 'bold 56px Arial, sans-serif';
    ctx.fillText(Math.round(ms.volume * 100) + '%', 600, 640);
    panelButton(ctx, 'volUp', 730, 586, 170, 108, '+', { font: 72 });
    ctx.textAlign = 'left'; ctx.fillStyle = '#f3d58a'; ctx.font = 'bold 44px Arial, sans-serif';
    ctx.fillText('GENRE', 60, 770);
    panelButton(ctx, 'genre', 300, 716, 936, 108, playerGenre.toUpperCase() + '   ▸', { font: 48 });
  } else if (panelTab === 'count' && isBJ()) {
    const locked = !proUnlocked();
    const canEdit = (bj.phase === 'betting' || bj.phase === 'showdown') && !busy;
    ctx.textAlign = 'left'; ctx.fillStyle = '#9ff0e6'; ctx.font = 'bold 30px Arial, sans-serif';
    ctx.fillText('HI-LO CARD COUNTING · ' + BJ_EDUCATION_LABEL.toUpperCase(), 50, 242);
    if (locked) {
      ctx.fillStyle = '#ffffff'; ctx.font = 'bold 42px Arial, sans-serif';
      ctx.fillText('PRO TRAINER REQUIRED FOR COUNTING MODE', 50, 340);
    } else {
      panelButton(ctx, 'bjCountMode', 50, 266, 340, 68, coachMode === 'count' ? 'COUNT MODE: ON' : 'COUNT MODE: OFF', { active: coachMode === 'count', font: 32 });
      panelButton(ctx, 'bjCountHide', 410, 266, 320, 68, countHidden ? 'QUIZ: HIDDEN' : 'COUNT: SHOWN', { active: countHidden, font: 32 });
      const infoTxt = countHidden
        ? 'RC — · TC — · ' + bj.decksRemaining.toFixed(1) + ' DECKS LEFT'
        : 'RC ' + fmtSigned(bj.runningCount) + '  ·  TC ' + fmtSigned(bj.trueCount, 1) + '  ·  ' + bj.decksRemaining.toFixed(1) + 'D  ·  SPREAD ' + bj.suggestedUnits + '×';
      ctx.textAlign = 'left'; ctx.fillStyle = '#ffe28a'; ctx.font = 'bold 36px Arial, sans-serif';
      ctx.fillText(infoTxt, 50, 378);

      ctx.fillStyle = '#f3d58a'; ctx.font = 'bold 32px Arial, sans-serif';
      ctx.fillText('BET UNITS', 50, 448);
      panelButton(ctx, 'bjUnitsDown', 250, 412, 90, 68, '−', { font: 44, disabled: !canEdit || bj.betUnits <= 1 });
      ctx.textAlign = 'center'; ctx.fillStyle = '#ffffff'; ctx.font = 'bold 36px Arial, sans-serif';
      ctx.fillText(bj.betUnits + '× (' + money(bj.mainBet) + ')', 470, 448);
      panelButton(ctx, 'bjUnitsUp', 600, 412, 90, 68, '+', { font: 44, disabled: !canEdit || bj.betUnits >= 8 });
      panelButton(ctx, 'bjUnitsMatch', 720, 412, 300, 68, 'MATCH SPREAD', { style: 'gold', font: 32, disabled: !canEdit || countHidden });

      ctx.textAlign = 'left'; ctx.fillStyle = '#f3d58a'; ctx.font = 'bold 30px Arial, sans-serif';
      ctx.fillText('QUIZ RC', 50, 536);
      panelButton(ctx, 'bjQrcDown', 200, 500, 86, 66, '−', { font: 42 });
      ctx.textAlign = 'center'; ctx.fillStyle = '#ffffff'; ctx.font = 'bold 36px Arial, sans-serif';
      ctx.fillText(fmtSigned(quizRC), 340, 536);
      panelButton(ctx, 'bjQrcUp', 394, 500, 86, 66, '+', { font: 42 });

      ctx.textAlign = 'left'; ctx.fillStyle = '#f3d58a'; ctx.font = 'bold 30px Arial, sans-serif';
      ctx.fillText('QUIZ TC', 510, 536);
      panelButton(ctx, 'bjQtcDown', 655, 500, 86, 66, '−', { font: 42 });
      ctx.textAlign = 'center'; ctx.fillStyle = '#ffffff'; ctx.font = 'bold 36px Arial, sans-serif';
      ctx.fillText(fmtSigned(quizTC, 1), 805, 536);
      panelButton(ctx, 'bjQtcUp', 870, 500, 86, 66, '+', { font: 42 });
      panelButton(ctx, 'bjQuizCheck', 980, 500, 250, 66, 'CHECK', { style: 'green', font: 34 });

      ctx.textAlign = 'left'; ctx.fillStyle = lastCountGrade ? (lastCountGrade.ok ? '#8ef0b0' : '#ffb0a0') : '#cfe8e0';
      ctx.font = 'bold 30px Arial, sans-serif';
      const accStr = 'QUIZ ACCURACY: ' + countQuizStats.correct + '/' + countQuizStats.total;
      ctx.fillText(lastCountGrade ? lastCountGrade.text + '  ·  ' + accStr : accStr + ' · hide count, play a hand, then check', 50, 616);
    }
    ctx.strokeStyle = 'rgba(243, 213, 138, 0.35)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(50, 654); ctx.lineTo(PANEL_W - 50, 654); ctx.stroke();
    ctx.textAlign = 'left'; ctx.fillStyle = '#d8e4f0'; ctx.font = '22px Arial, sans-serif';
    ctx.fillText('For education only · play money only. Head counting is legal; using a device in a real casino is illegal in some states.', 50, 696);
    ctx.fillText('Follow house rules — casinos set limits, rules & continuous shufflers to manage risk and may ask counters to stop.', 50, 734);
    ctx.fillText('The house keeps an edge on typical play, and short-run results vary widely.', 50, 772);
  } else if (panelTab === 'rules' && isBJ()) {
    const canEdit = (bj.phase === 'betting' || bj.phase === 'showdown') && !busy;
    const r = bj.rules;
    ctx.textAlign = 'left'; ctx.fillStyle = '#9ff0e6'; ctx.font = 'bold 30px Arial, sans-serif';
    ctx.fillText('TABLE RULES & BANKROLL GUIDE · ' + BJ_EDUCATION_LABEL.toUpperCase(), 50, 242);

    ctx.textAlign = 'left'; ctx.fillStyle = '#f3d58a'; ctx.font = 'bold 32px Arial, sans-serif';
    ctx.fillText('DEALER SOFT 17', 50, 304);
    panelButton(ctx, 'bjRule:s17', 420, 270, 250, 64, 'S17 STANDS', { active: !r.hitSoft17, font: 30, disabled: !canEdit });
    panelButton(ctx, 'bjRule:h17', 690, 270, 250, 64, 'H17 HITS', { active: r.hitSoft17, font: 30, disabled: !canEdit });
    ctx.textAlign = 'left'; ctx.fillStyle = '#b9c2d4'; ctx.font = '23px Arial, sans-serif';
    ctx.fillText('H17 +0.22% edge', 960, 304);

    ctx.textAlign = 'left'; ctx.fillStyle = '#f3d58a'; ctx.font = 'bold 32px Arial, sans-serif';
    ctx.fillText('NATURAL BLACKJACK', 50, 384);
    panelButton(ctx, 'bjRule:32', 420, 350, 250, 64, '3 : 2', { active: r.blackjackPayout === '3:2', font: 32, disabled: !canEdit });
    panelButton(ctx, 'bjRule:65', 690, 350, 250, 64, '6 : 5', { active: r.blackjackPayout === '6:5', font: 32, disabled: !canEdit });
    ctx.textAlign = 'left'; ctx.fillStyle = '#b9c2d4'; ctx.font = '23px Arial, sans-serif';
    ctx.fillText('6:5 +1.39% edge', 960, 384);

    ctx.textAlign = 'left'; ctx.fillStyle = '#f3d58a'; ctx.font = 'bold 32px Arial, sans-serif';
    ctx.fillText('LATE SURRENDER', 50, 464);
    panelButton(ctx, 'bjRule:suroff', 420, 430, 250, 64, 'OFF', { active: !r.lateSurrender, font: 32, disabled: !canEdit });
    panelButton(ctx, 'bjRule:suron', 690, 430, 250, 64, 'ON', { active: r.lateSurrender, font: 32, disabled: !canEdit });
    ctx.textAlign = 'left'; ctx.fillStyle = '#b9c2d4'; ctx.font = '23px Arial, sans-serif';
    ctx.fillText('trims ~0.08% edge', 960, 464);

    ctx.strokeStyle = 'rgba(243, 213, 138, 0.35)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(50, 514); ctx.lineTo(PANEL_W - 50, 514); ctx.stroke();

    const g = estimateBankrollGuide(bj.bankroll);
    ctx.textAlign = 'left'; ctx.fillStyle = '#ffe28a'; ctx.font = 'bold 34px Arial, sans-serif';
    ctx.fillText('BANKROLL GUIDE (ESTIMATE · RESPONSIBLE LIMITS)', 50, 558);
    ctx.fillStyle = '#ffffff'; ctx.font = 'bold 30px Arial, sans-serif';
    ctx.fillText('Bankroll ' + money(g.bankroll) + '  ·  Est. Base Unit (1/200): ' + money(g.recommendedUnit) + '  ·  1–8× Spread: ' + money(g.recommendedUnit) + '–' + money(g.maxSpreadBet), 50, 610);
    ctx.fillStyle = '#cfe8e0'; ctx.font = '27px Arial, sans-serif';
    ctx.fillText('Est. 100-hand 1-SD swing at 1 unit: ±' + money(g.est100HandSwing) + (g.underfundedForMinChip ? '  (below $1,000, $5 chip has higher variance)' : ''), 50, 656);
    ctx.fillStyle = '#b9c2d4'; ctx.font = '25px Arial, sans-serif';
    ctx.fillText('Rough variance illustration only, not a guarantee. Casinos also set table limits to manage variance.', 50, 706);
    if (!canEdit) {
      ctx.fillStyle = '#ffd08a'; ctx.font = 'bold 28px Arial, sans-serif';
      ctx.fillText('Finish the current hand to change table rules.', 50, 760);
    }
  } else if (panelTab === 'side') {
    ctx.textAlign = 'left'; ctx.fillStyle = '#cfe8e0'; ctx.font = 'bold 34px Arial, sans-serif';
    ctx.fillText('turn each desert side bet on or off · saved on this headset', 50, 244);
    SIDE_BETS.forEach((info, i) => {
      const y = 272 + i * 112;
      const on = game.sideActive[info.id];
      ctx.fillStyle = '#ffffff'; ctx.font = 'bold 50px Arial, sans-serif'; ctx.textAlign = 'left';
      ctx.fillText(info.name.toUpperCase(), 60, y + 46);
      ctx.fillStyle = '#b9c2d4'; ctx.font = '32px Arial, sans-serif';
      ctx.fillText(info.id === 'tripleMesa' ? '3-hand mode only' : info.perHand ? 'per hand' : 'once per deal', 62, y + 88);
      panelButton(ctx, 'side:' + info.id, 880, y + 8, 356, 96, on ? 'ON' : 'OFF', { active: on, font: 52 });
    });
  } else if (panelTab === 'friends') {
    drawVrFriendsTab(ctx, PANEL_W, live, proUnlocked(), vrCodeDraft, panelButton);
  } else {
    const locked = !proUnlocked();
    // game mode row at the top of the VR Settings tab
    ctx.textAlign = 'left'; ctx.fillStyle = '#f3d58a'; ctx.font = 'bold 32px Arial, sans-serif';
    ctx.fillText('GAME MODE', 50, 246);
    {
      const modes = switchableModes();
      const x0 = 250, avail = PANEL_W - 44 - x0, gap = 20;
      if (modes.length >= 7) {
        // 4 + 3 grid (short names) between the tabs (end 212) and the coach row (start 282)
        const w4 = (avail - gap * 3) / 4;
        modes.forEach((m, i) => {
          const row = i < 4 ? 0 : 1, col = i < 4 ? i : i - 4;
          const off = row === 1 ? ((4 - (modes.length - 4)) * (w4 + gap)) / 2 : 0;
          panelButton(ctx, 'mode:' + m.id, x0 + off + col * (w4 + gap), 214 + row * 34, w4, 31, m.short, { active: gameMode === m.id, font: 22, disabled: busy });
        });
      } else if (modes.length >= 6) {
        // 3x2 grid (short names, no clipping) between the tabs (end 212) and the coach row (start 282)
        const w3 = (avail - gap * 2) / 3;
        modes.forEach((m, i) => {
          const row = Math.floor(i / 3), col = i % 3;
          panelButton(ctx, 'mode:' + m.id, x0 + col * (w3 + gap), 214 + row * 34, w3, 31, m.short, { active: gameMode === m.id, font: 22, disabled: busy });
        });
      } else if (modes.length >= 5) {
        // 2 clean rows, 3 on top and 2 below (short names, no clipping) between the tabs (end 212) and the coach row (start 282)
        const w3 = (avail - gap * 2) / 3;
        modes.forEach((m, i) => {
          const row = i < 3 ? 0 : 1, col = i < 3 ? i : i - 3;
          const rowW = row === 0 ? 3 : modes.length - 3;
          const off = row === 1 ? ((3 - rowW) * (w3 + gap)) / 2 : 0;
          panelButton(ctx, 'mode:' + m.id, x0 + off + col * (w3 + gap), 214 + row * 34, w3, 31, m.short, { active: gameMode === m.id, font: 22, disabled: busy });
        });
      } else if (modes.length >= 4) {
        // 2 clean rows of 2 (full names, no clipping) between the tabs (end 212) and the coach row (start 282)
        const w2 = (avail - gap) / 2;
        modes.forEach((m, i) => panelButton(ctx, 'mode:' + m.id, x0 + (i % 2) * (w2 + gap), 214 + Math.floor(i / 2) * 34, w2, 31, m.name.toUpperCase(), { active: gameMode === m.id, font: 24, disabled: busy }));
      } else {
        const w = Math.min(470, (avail - gap * (modes.length - 1)) / modes.length);
        const step = modes.length > 2 ? w + gap : 490;
        modes.forEach((m, i) => panelButton(ctx, 'mode:' + m.id, x0 + i * step, 222, modes.length > 2 ? w : 470, 58, m.short, { active: gameMode === m.id, font: modes.length > 2 ? 30 : 34, disabled: busy }));
      }
    }
    // compact layout: coach / turbo / table share the top, then starting chips + reset, hand gestures + cheat sheet
    ctx.textAlign = 'left'; ctx.fillStyle = '#f3d58a'; ctx.font = 'bold 38px Arial, sans-serif';
    ctx.fillText('COACH' + (locked ? ' (PRO)' : ''), 50, 318);
    const coachOpts: CoachMode[] = isBJ() ? ['off', 'learn', 'quiz', 'count'] : ['off', 'learn', 'quiz'];
    const cw = isBJ() ? 124 : 160, cStep = isBJ() ? 132 : 170;
    coachOpts.forEach((m, i) => panelButton(ctx, 'coach:' + m, 290 + i * cStep, 282, cw, 72, m.toUpperCase(), { active: (locked ? 'off' : coachMode) === m, font: isBJ() ? 30 : 38 }));
    ctx.textAlign = 'left'; ctx.fillStyle = '#f3d58a'; ctx.font = 'bold 38px Arial, sans-serif';
    ctx.fillText('TURBO' + (locked ? ' (PRO)' : ''), 830, 318);
    panelButton(ctx, 'turbo', 990, 282, 246, 72, turbo && !locked ? 'ON' : 'OFF', { active: turbo && !locked, font: 38 });
    ctx.textAlign = 'left'; ctx.fillStyle = '#f3d58a'; ctx.font = 'bold 38px Arial, sans-serif';
    ctx.fillText('TABLE HEIGHT', 50, 392);
    TABLE_LEVEL_NAMES.forEach((n, i) => panelButton(ctx, 'table:' + i, 356 + i * 160, 356, 150, 72, n, { active: tableLevel === i, font: 38 }));
    ctx.textAlign = 'left'; ctx.fillStyle = '#f3d58a'; ctx.font = 'bold 38px Arial, sans-serif';
    ctx.fillText('STARTING CHIPS', 50, 466);
    BANK_PRESETS.forEach((n, i) => panelButton(ctx, 'bank:' + n, 380 + i * 164, 430, 154, 72, '$' + n.toLocaleString('en-US'), { active: startBankroll === n, font: 36 }));
    panelButton(ctx, 'reset', 880, 430, 356, 72, 'RESET $' + (startBankroll / 1000) + 'K', { style: 'gold', font: 38, disabled: !canReset() });
    ctx.textAlign = 'left'; ctx.fillStyle = '#f3d58a'; ctx.font = 'bold 38px Arial, sans-serif';
    ctx.fillText('HAND GESTURES', 50, 540);
    panelButton(ctx, 'gestures', 380, 504, 350, 72, gesturesOn ? 'ON' : 'OFF', { active: gesturesOn, font: 38 });
    ctx.strokeStyle = 'rgba(243, 213, 138, 0.35)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(50, 586); ctx.lineTo(PANEL_W - 50, 586); ctx.stroke();
    ctx.textAlign = 'left'; ctx.fillStyle = '#ffe9c2'; ctx.font = 'bold 36px Arial, sans-serif';
    gestureCheatLines().forEach((line, i) => ctx.fillText(line, 60, 618 + i * 44));
    ctx.textAlign = 'center'; ctx.fillStyle = '#b9c2d4'; ctx.font = '28px Arial, sans-serif';
    ctx.fillText('hold a gesture about half a second · play chips only', PANEL_W / 2, 826);
  }
  panelTex.needsUpdate = true;
}

function openPanel(tab: PanelTab) {
  panelOpen = true;
  panelTab = tab;
  panelMesh.visible = inVr();
  panelSig = '';
  drawPanel(true);
}
function closePanel() {
  if (panelTab === 'replay') { review.stop(); panelTab = 'settings'; }
  panelOpen = false;
  panelMesh.visible = false;
  panelHover = null;
}

function selectTrack(i: number) {
  if (music.enabled) music.playIndex(i);
  else { music.index = (i - 1 + TRACKS.length) % TRACKS.length; music.next(); } // loads i without starting playback
}
// genre-aware skip: respects the genre filter chosen on the panel / music player
function genreStep(dir: 1 | -1) {
  const n = TRACKS.length;
  for (let k = 1; k <= n; k++) {
    const i = (music.index + dir * k + n * 2) % n;
    if (playerGenre === 'All' || TRACKS[i].genre === playerGenre) return i;
  }
  return music.index;
}
function cycleGenre() {
  const list = ['All', ...GENRES];
  playerGenre = list[(list.indexOf(playerGenre) + 1) % list.length];
  renderGenres();
  renderTrackList();
  if (playerGenre !== 'All' && music.track.genre !== playerGenre) {
    const i = TRACKS.findIndex((t) => t.genre === playerGenre);
    if (i >= 0) selectTrack(i);
  }
  updateMusicHud();
}

function panelAct(id: string) {
  sfx.unlock();
  if (id === 'close') { closePanel(); sfx.click(); refresh(); return; }
  if (panelTab === 'replay') {
    if (id.startsWith('review:')) { sfx.click(); review.command(id.slice(7)); }
    return;
  }
  if (id.startsWith('tab:')) { panelTab = id.slice(4) as PanelTab; sfx.click(); }
  else if (id === 'play') music.toggle();
  else if (id === 'next') { const i = genreStep(1); if (playerGenre === 'All') music.next(); else selectTrack(i); }
  else if (id === 'prev') { const i = genreStep(-1); if (playerGenre === 'All') music.prev(); else selectTrack(i); }
  else if (id === 'volDown') music.setVolume(Math.round((music.el.volume - 0.1) * 10) / 10);
  else if (id === 'volUp') music.setVolume(Math.round((music.el.volume + 0.1) * 10) / 10);
  else if (id === 'genre') cycleGenre();
  else if (id.startsWith('side:')) {
    const sid = id.slice(5) as SideBetId;
    game.setSideActive(sid, !game.sideActive[sid]);
    saveSideActive();
    renderSideBetToggles();
    renderSideBetPaytable();
    sfx.click();
  } else if (id.startsWith('coach:')) {
    const m = id.slice(6) as CoachMode;
    if (m === 'off' || proUnlocked()) setCoachMode(m);
  } else if (id === 'turbo') { if (proUnlocked()) setTurbo(!turbo); }
  else if (id.startsWith('table:')) setTableLevel(Number(id.slice(6)));
  else if (id.startsWith('bank:')) setStartBankroll(Number(id.slice(5)));
  else if (id === 'reset') resetBankroll();
  else if (id === 'gestures') setGestures(!gesturesOn);
  else if (id.startsWith('mode:')) setGameMode(id.slice(5) as GameModeId);
  else if (id === 'bjCountMode') { if (proUnlocked()) setCoachMode(coachMode === 'count' ? 'off' : 'count'); }
  else if (id === 'bjCountHide') { countHidden = !countHidden; sfx.click(); }
  else if (id === 'bjUnitsDown') stepBjUnits(-1);
  else if (id === 'bjUnitsUp') stepBjUnits(1);
  else if (id === 'bjUnitsMatch') matchBjSpread();
  else if (id === 'bjQrcDown') { quizRC--; sfx.click(); }
  else if (id === 'bjQrcUp') { quizRC++; sfx.click(); }
  else if (id === 'bjQtcDown') { quizTC = Math.round((quizTC - 0.5) * 2) / 2; sfx.click(); }
  else if (id === 'bjQtcUp') { quizTC = Math.round((quizTC + 0.5) * 2) / 2; sfx.click(); }
  else if (id === 'bjQuizCheck') submitCountQuiz();
  else if (id === 'bjRule:s17') setBjRules({ hitSoft17: false });
  else if (id === 'bjRule:h17') setBjRules({ hitSoft17: true });
  else if (id === 'bjRule:32') setBjRules({ blackjackPayout: '3:2' });
  else if (id === 'bjRule:65') setBjRules({ blackjackPayout: '6:5' });
  else if (id === 'bjRule:suroff') setBjRules({ lateSurrender: false });
  else if (id === 'bjRule:suron') setBjRules({ lateSurrender: true });
  else if (id === 'live:create') {
    if (requirePro('host')) live.createRoom(savedDisplayName(), 'hold-pull');
  } else if (id === 'live:join') {
    if (vrCodeDraft.length === 6) live.joinRoom(vrCodeDraft, savedDisplayName());
  } else if (id === 'live:clear') { vrCodeDraft = ''; }
  else if (id === 'live:bksp') { vrCodeDraft = vrCodeDraft.slice(0, -1); }
  else if (id.startsWith('live:key:')) { if (vrCodeDraft.length < 6) vrCodeDraft += id.slice(9); }
  else if (id === 'live:leave') { live.leave(); }
  else if (id === 'live:start') { live.startRound(); }
  else if (id === 'live:next') { live.nextRound(); }
  else if (id === 'live:pause') { if (live.room) live.setPaused(!live.room.paused); }
  else if (id.startsWith('live:kick:')) { live.kick(Number(id.slice(10))); }
  else if (id.startsWith('live:emote:')) { live.sendEmote(id.slice(11)); }
  refresh();
  drawPanel();
}

function cycleCoach() {
  const order: CoachMode[] = isBJ() ? ['off', 'learn', 'quiz', 'count'] : ['off', 'learn', 'quiz'];
  if (!proUnlocked()) { coachMode = 'off'; refresh(); return; }
  setCoachMode(order[(order.indexOf(coachMode) + 1) % order.length]);
}

// panel hit test from a raycaster hit
function panelRegionAt(hit: THREE.Intersection): string | null {
  if (!hit.uv) return null;
  const x = hit.uv.x * PANEL_W, y = (1 - hit.uv.y) * PANEL_H;
  const r = panelRegions.find((g) => x >= g.x && x <= g.x + g.w && y >= g.y && y <= g.y + g.h);
  return r ? r.id : null;
}
function pressFeedback(b: Btn3D | null) {
  if (!b) return;
  pressedBtn = b;
  b.mesh.scale.y *= 0.92;
  setTimeout(() => { pressedBtn = null; b.mesh.scale.y /= 0.92; padSig.delete(b); refresh(); }, 140);
  padSig.delete(b);
}


// ---------- VR coach strip: dedicated 3D strip under the paytable board, fixed large font (never shrinks below 32 px) ----------
const COACH_STRIP_FONT = 40;
let coachStripFontPx = 0;
const coachStripCanvas = document.createElement('canvas');
coachStripCanvas.width = 1280; coachStripCanvas.height = 220;
const coachStripTex = new THREE.CanvasTexture(coachStripCanvas);
coachStripTex.colorSpace = THREE.SRGBColorSpace;
const coachStrip = new THREE.Mesh(new THREE.PlaneGeometry(1.28, 0.22), new THREE.MeshBasicMaterial({ map: coachStripTex, transparent: true }));
coachStrip.scale.setScalar(0.74);
coachStrip.position.set(0, 0.95 - 0.4 * 0.74 - 0.115 * 0.74 - 0.01 - TABLE_DROP, -1.24);
coachStrip.visible = false;
scene.add(coachStrip);
let coachStripSig = '';
function wrapLines(ctx: CanvasRenderingContext2D, text: string, maxW: number): string[] {
  const words = text.split(' ');
  const lines: string[] = [];
  let cur = '';
  for (const w of words) {
    const t = cur ? cur + ' ' + w : w;
    if (ctx.measureText(t).width > maxW && cur) { lines.push(cur); cur = w; } else cur = t;
  }
  if (cur) lines.push(cur);
  return lines;
}
function updateCoachStrip(line: string) {
  const show = Boolean(line) && inVr();
  coachStrip.visible = show;
  if (!show) { coachStripSig = ''; return; }
  if (line === coachStripSig) return;
  coachStripSig = line;
  const ctx = coachStripCanvas.getContext('2d')!;
  ctx.clearRect(0, 0, 1280, 220);
  const good = /OPTIMAL/.test(line), bad = /MISTAKE/.test(line);
  ctx.fillStyle = bad ? 'rgba(90, 18, 16, 0.96)' : good ? 'rgba(14, 70, 36, 0.96)' : 'rgba(6, 25, 26, 0.96)';
  ctx.beginPath(); ctx.roundRect(4, 4, 1272, 212, 28); ctx.fill();
  ctx.lineWidth = 6; ctx.strokeStyle = '#f3d58a';
  ctx.beginPath(); ctx.roundRect(6, 6, 1268, 208, 26); ctx.stroke();
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = '#ffffff';
  // fixed size; wrap onto up to 3 lines instead of shrinking. Only if 3 lines still overflow, step down to 32 px minimum.
  let size = COACH_STRIP_FONT;
  let lines: string[] = [];
  for (;;) {
    ctx.font = 'bold ' + size + 'px Arial, sans-serif';
    lines = wrapLines(ctx, line, 1210);
    if (lines.length <= 3 || size <= 32) break;
    size -= 2;
  }
  coachStripFontPx = size;
  const lh = size * 1.2;
  const y0 = 110 - ((lines.length - 1) * lh) / 2;
  lines.slice(0, 3).forEach((l, i) => ctx.fillText(l, 640, y0 + i * lh));
  coachStripTex.needsUpdate = true;
}


// ---------- hand gestures (WebXR 25-joint hands) ----------
// Thumbs up / down during a decision = HOLD BET / PULL BET, OK sign while betting = DEAL,
// left palm up = toggle the VR Music & Settings panel. Recognizers live in ./handGestures.
const GESTURE_KEY = 'mnp-hand-gestures-v1';
let gesturesOn = lsGet(GESTURE_KEY) !== '0';
const gestureTracker = new GestureTracker();
gestureTracker.enabled = gesturesOn;
const handSides: HandSide[] = ['left', 'right']; // updated from the XR input source 'connected' event
const GESTURE_CHEAT = [
  'THUMBS UP  (decision):  HOLD BET',
  'THUMBS DOWN  (decision):  PULL BET',
  'OK SIGN  (betting):  DEAL',
  'LEFT PALM UP  (look at wrist):  MENU',
];
const GESTURE_TOAST: Record<string, string> = { thumbsUp: 'THUMBS UP  ·  HOLD BET', thumbsDown: 'THUMBS DOWN  ·  PULL BET', ok: 'OK  ·  DEAL', palmUp: 'PALM UP  ·  MENU' };
const gestureLog: { gesture: string; hand: string; acted: boolean; phase: string; at: number }[] = [];

function setGestures(on: boolean) {
  gesturesOn = on;
  gestureTracker.enabled = on;
  lsSet(GESTURE_KEY, on ? '1' : '0');
  const b = $('gestures') as HTMLButtonElement | null;
  if (b) { b.textContent = on ? 'on' : 'off'; b.setAttribute('aria-pressed', String(on)); b.classList.toggle('sel', on); }
  drawPanel();
}
$('gestures').addEventListener('click', () => { sfx.unlock(); setGestures(!gesturesOn); });
setGestures(gesturesOn); // sync the Settings sheet toggle with the saved choice

// 3D toast near the scoreboard: one plane, one canvas texture (1 draw call), faces the player
const toastCanvas = document.createElement('canvas');
toastCanvas.width = 1024; toastCanvas.height = 192;
const toastTex = new THREE.CanvasTexture(toastCanvas);
toastTex.colorSpace = THREE.SRGBColorSpace;
const gestureToast = new THREE.Mesh(new THREE.PlaneGeometry(0.64, 0.12), new THREE.MeshBasicMaterial({ map: toastTex, transparent: true, depthTest: false }));
gestureToast.renderOrder = 8;
gestureToast.visible = false;
scene.add(gestureToast);
let toastUntil = 0;
let toastText = '';
function showGestureToast(text: string) {
  toastText = text;
  const ctx = toastCanvas.getContext('2d')!;
  ctx.clearRect(0, 0, 1024, 192);
  ctx.fillStyle = 'rgba(10, 30, 32, 0.94)';
  ctx.beginPath(); ctx.roundRect(4, 4, 1016, 184, 40); ctx.fill();
  ctx.lineWidth = 8; ctx.strokeStyle = '#f3d58a';
  ctx.beginPath(); ctx.roundRect(8, 8, 1008, 176, 36); ctx.stroke();
  ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  let size = 76;
  ctx.font = 'bold ' + size + 'px Arial, sans-serif';
  while (ctx.measureText(text).width > 940 && size > 40) { size -= 2; ctx.font = 'bold ' + size + 'px Arial, sans-serif'; }
  ctx.fillText(text, 512, 100);
  toastTex.needsUpdate = true;
  toastUntil = performance.now() + 1800;
  gestureToast.visible = true;
}
const toastPos = new THREE.Vector3();
function updateGestureToast() {
  if (!gestureToast.visible) return;
  if (performance.now() > toastUntil) { gestureToast.visible = false; return; }
  // just under the scoreboard / coach strip, above the dealer side of the table
  gestureToast.position.set(0, 0.95 - 0.4 * 0.74 - 0.115 * 0.74 - 0.13 - TABLE_DROP, -1.2);
  camera.getWorldPosition(toastPos);
  gestureToast.lookAt(toastPos);
}

let bjGesturePhaseBefore: BJPhase = 'betting';
function gesturePhase(): 'betting' | 'decision1' | 'decision2' | 'showdown' {
  if (isRing()) return ring.game.playerTurn ? 'decision1' : 'betting'; // showdown counts as betting so OK = next hand
  if (isBJ()) return bj.phase === 'player' || bj.phase === 'insurance' ? 'decision1' : 'betting';
  if (isVP()) return vp.holding ? 'decision1' : 'betting';
  if (isDS()) return ds.deciding ? 'decision1' : ds.phase === 'showdown' ? 'showdown' : 'betting';
  if (isDH()) return dh.deciding ? 'decision1' : dh.phase === 'showdown' ? 'showdown' : 'betting';
  if (!isD3()) return game.phase;
  if (d3.phase === 'decision') return 'decision1';
  return d3.phase;
}

function gestureCheatLines(): string[] {
  if (isRing()) return [
    'OK SIGN:  DEAL / NEXT HAND  ·  (your turn)  CHECK / CALL',
    'THUMBS UP  (your turn):  RAISE to the chosen size',
    'THUMBS DOWN  (your turn):  FOLD',
    'LEFT PALM UP  (look at wrist):  MENU',
  ];
  if (isBJ()) return [
    'OK SIGN:  DEAL (betting)  ·  HIT (playing)  ·  NO INSURANCE',
    'THUMBS UP  (playing):  STAND',
    'THUMBS DOWN  (playing):  DOUBLE  (or HIT if not allowed)',
    'LEFT PALM UP  (look at wrist):  MENU',
  ];
  if (isVP()) return [
    'OK SIGN  (betting):  DEAL   ·   (holding):  DRAW',
    'THUMBS UP:  DRAW  (or DEAL while betting)',
    'THUMBS DOWN  (holding):  CLEAR HOLDS',
    'LEFT PALM UP  (look at wrist):  MENU',
  ];
  if (isDS()) return [
    'THUMBS UP  (decision):  RAISE 2×',
    'THUMBS DOWN  (decision):  FOLD',
    'OK SIGN  (betting):  DEAL',
    'LEFT PALM UP  (look at wrist):  MENU',
  ];
  if (isDH()) return [
    'THUMBS UP  (decision):  BET 4× / 2× / 1×',
    'THUMBS DOWN  (decision):  CHECK / FOLD',
    'OK SIGN  (betting):  DEAL',
    'LEFT PALM UP  (look at wrist):  MENU',
  ];
  if (!isD3()) return GESTURE_CHEAT;
  return [
    'THUMBS UP  (decision):  PLAY',
    'THUMBS DOWN  (decision):  FOLD',
    'OK SIGN  (betting):  DEAL',
    'LEFT PALM UP  (look at wrist):  MENU',
  ];
}
function gestureToastText(g: string): string {
  if (isRing()) {
    if (g === 'ok') return 'OK  ·  CHECK / CALL / DEAL';
    if (g === 'thumbsUp') return 'THUMBS UP  ·  RAISE';
    if (g === 'thumbsDown') return 'THUMBS DOWN  ·  FOLD';
    return GESTURE_TOAST[g];
  }
  if (isBJ()) {
    const ph = bjGesturePhaseBefore;
    if (g === 'ok') return 'OK  ·  ' + (ph === 'insurance' ? 'NO INSURANCE' : ph === 'player' ? 'HIT' : 'DEAL');
    if (g === 'thumbsUp') return 'THUMBS UP  ·  ' + (ph === 'player' ? 'STAND' : 'DEAL');
    if (g === 'thumbsDown') return 'THUMBS DOWN  ·  ' + (ph === 'player' ? 'DOUBLE / HIT' : 'MENU');
    return GESTURE_TOAST[g];
  }
  if (isVP()) {
    if (g === 'ok') return 'OK  ·  ' + (vpGesturePhaseBefore === 'decision1' ? 'DRAW' : 'DEAL');
    if (g === 'thumbsUp') return 'THUMBS UP  ·  ' + (vpGesturePhaseBefore === 'decision1' ? 'DRAW' : 'DEAL');
    if (g === 'thumbsDown') return 'THUMBS DOWN  ·  CLEAR HOLDS';
    return GESTURE_TOAST[g];
  }
  if (isDS()) {
    if (g === 'thumbsUp') return 'THUMBS UP  ·  RAISE 2×';
    if (g === 'thumbsDown') return 'THUMBS DOWN  ·  FOLD';
    return GESTURE_TOAST[g];
  }
  if (isDH()) {
    if (g === 'thumbsUp') return 'THUMBS UP  ·  ' + holdemButtonsFor(dhPhaseBeforeGesture).ride;
    if (g === 'thumbsDown') return 'THUMBS DOWN  ·  ' + (dhPhaseBeforeGesture === 'river' ? 'FOLD' : 'CHECK');
    return GESTURE_TOAST[g];
  }
  if (!isD3()) return GESTURE_TOAST[g];
  if (g === 'thumbsUp') return 'THUMBS UP  ·  PLAY';
  if (g === 'thumbsDown') return 'THUMBS DOWN  ·  FOLD';
  return GESTURE_TOAST[g];
}
function applyGesture(e: GestureEvent) {
  if (tablePaused) return;
  if (panelOpen && panelTab === 'replay') {
    if (e.gesture === 'palmUp' && e.hand === 'left') { closePanel(); refresh(); }
    return;
  }
  const phase = gesturePhase();
  dhPhaseBeforeGesture = dh.phase;
  vpGesturePhaseBefore = phase;
  bjGesturePhaseBefore = bj.phase;
  let acted = false;
  if (isBJ() && gesturesOn && !busy) {
    const playing = bj.phase === 'player';
    const ins = bj.phase === 'insurance';
    if (e.gesture === 'ok' && ins) { bjDecide('no-insurance'); acted = true; }
    else if (e.gesture === 'ok' && playing) { bjDecide('hit'); acted = true; }
    else if (e.gesture === 'thumbsUp' && playing) { bjDecide('stand'); acted = true; }
    else if (e.gesture === 'thumbsDown' && playing) { bjDecide(bj.canDouble ? 'double' : 'hit'); acted = true; }
    else if (e.gesture === 'ok' && (bj.phase === 'betting' || bj.phase === 'showdown') && !bj.needsRebuy && (bj.phase === 'showdown' || bj.canDeal)) { dealHand(); acted = true; }
    else if (e.gesture === 'palmUp' && e.hand === 'left') {
      if (panelOpen) closePanel(); else openPanel('settings');
      refresh();
      acted = true;
    }
    if (acted) { sfx.click(); showGestureToast(gestureToastText(e.gesture)); }
    gestureLog.push({ gesture: e.gesture, hand: e.hand, acted, phase, at: Math.round(e.at) });
    if (gestureLog.length > 40) gestureLog.shift();
    return;
  }
  if (isVP() && gesturesOn && !busy) {
    if ((e.gesture === 'ok' || e.gesture === 'thumbsUp') && phase === 'decision1') { drawVp(); acted = true; }
    else if (e.gesture === 'thumbsDown' && phase === 'decision1') { clearVpHolds(); acted = true; }
    else if ((e.gesture === 'ok' || e.gesture === 'thumbsUp') && phase === 'betting' && vp.canDeal && !vp.needsRebuy) { dealHand(); acted = true; }
    else if (e.gesture === 'palmUp' && e.hand === 'left') {
      if (panelOpen) closePanel(); else openPanel('settings');
      refresh();
      acted = true;
    }
    if (acted) { sfx.click(); showGestureToast(gestureToastText(e.gesture)); }
    gestureLog.push({ gesture: e.gesture, hand: e.hand, acted, phase, at: Math.round(e.at) });
    if (gestureLog.length > 40) gestureLog.shift();
    return;
  }
  if (isRing() && gesturesOn && !busy) {
    const g = ring.game;
    if (g.playerTurn) {
      if (e.gesture === 'ok') { ring.playerAct(g.legal(0).check ? 'check' : 'call'); acted = true; }
      else if (e.gesture === 'thumbsUp') { if (g.legal(0).raise) ring.raisePreset(); else ring.playerAct(g.legal(0).check ? 'check' : 'call'); acted = true; }
      else if (e.gesture === 'thumbsDown') { ring.playerAct('fold'); acted = true; }
    } else if (e.gesture === 'ok' && g.phase !== 'betting' && !g.needsRebuy) { ring.deal(); acted = true; }
    if (e.gesture === 'palmUp' && e.hand === 'left') {
      if (panelOpen) closePanel(); else openPanel('settings');
      refresh();
      acted = true;
    }
    if (acted) { sfx.click(); showGestureToast(gestureToastText(e.gesture)); }
    gestureLog.push({ gesture: e.gesture, hand: e.hand, acted, phase, at: Math.round(e.at) });
    if (gestureLog.length > 40) gestureLog.shift();
    return;
  }
  if (gesturesOn && !busy) {
    if (e.gesture === 'thumbsUp' && (phase === 'decision1' || phase === 'decision2')) { decide(false); acted = true; }
    else if (e.gesture === 'thumbsDown' && (phase === 'decision1' || phase === 'decision2')) { decide(true); acted = true; }
    else if (e.gesture === 'ok' && phase === 'betting' && (isDS() ? ds.canDeal && !ds.needsRebuy : isDH() ? dh.canDeal && !dh.needsRebuy : isD3() ? d3.canDeal && !d3.needsRebuy : game.canDeal && !game.needsRebuy)) { dealHand(); acted = true; }
    else if (e.gesture === 'palmUp' && e.hand === 'left') {
      if (panelOpen) closePanel(); else openPanel('settings');
      refresh();
      acted = true;
    }
  }
  if (acted) { sfx.click(); showGestureToast(gestureToastText(e.gesture)); }
  gestureLog.push({ gesture: e.gesture, hand: e.hand, acted, phase, at: Math.round(e.at) });
  if (gestureLog.length > 40) gestureLog.shift();
}

const jointVec = new THREE.Vector3();
function readHandJoints(i: number): Joints | null {
  const hand = renderer.xr.getHand(i) as THREE.XRHandSpace;
  if (!hand || !hand.joints) return null;
  const out: Joints = {};
  for (const n of JOINT_NAMES) {
    const jt = hand.joints[n];
    if (!jt || !jt.visible) return null;
    jt.getWorldPosition(jointVec);
    out[n] = { x: jointVec.x, y: jointVec.y, z: jointVec.z };
  }
  return out;
}
function updateHandGestures(now: number) {
  if (!gesturesOn) return;
  for (let i = 0; i < 2; i++) {
    const e = gestureTracker.update(handSides[i], readHandJoints(i), now, gesturePhase(), isBJ());
    if (e) applyGesture(e);
  }
}

// test hook: feed a synthetic pose (name or 25-joint map) for one hand at time t (ms).
// pose 'none' = hand not tracked. Returns the gesture event fired on this sample (if any) + what it did.
function feedGesturePose(side: HandSide, pose: SynthPose | 'none' | Joints, t?: number, opts: { rotZ?: number } = {}) {
  const now = typeof t === 'number' ? t : performance.now();
  const joints: Joints | null = pose === 'none' ? null : typeof pose === 'string' ? synthPose(pose as SynthPose, side, opts) : pose;
  const before = gestureLog.length;
  const e = gestureTracker.update(side, joints, now, gesturePhase(), isBJ());
  if (e) applyGesture(e);
  return { fired: e ? e.gesture : null, logged: gestureLog.length > before ? gestureLog[gestureLog.length - 1] : null, detected: joints ? analyzePose(joints, side).pose : null, phase: game.phase };
}
function gestureDebug() {
  return {
    enabled: gesturesOn, tracker: gestureTracker.debug(), log: gestureLog.slice(),
    toast: { visible: gestureToast.visible, text: toastText },
    panelOpen, panelTab, phase: game.phase, busy, handSides: [...handSides],
    settingsToggle: ($('gestures') as HTMLButtonElement | null)?.textContent ?? null,
  };
}

// ---------- installable PWA: service worker (HTTPS / localhost only; errors ignored) ----------
let swState = 'unregistered';
if ('serviceWorker' in navigator && window.isSecureContext) {
  addEventListener('load', () => {
    navigator.serviceWorker.register(BASE + 'sw.js', { scope: BASE, updateViaCache: 'none' }).then((reg) => {
      swState = reg.active ? 'active' : reg.installing ? 'installing' : reg.waiting ? 'waiting' : 'registered';
      reg.addEventListener('updatefound', () => { swState = 'installing'; });
      // ask for a fresh sw.js on every visit so a new deploy takes over even if the browser skips its own update check
      reg.update().catch(() => {});
      navigator.serviceWorker.ready.then(() => { swState = 'active'; }).catch(() => {});
    }).catch(() => { swState = 'failed'; });
  });
}

// ---------- WebXR ----------
const vrBtn = $('vr-btn') as HTMLButtonElement;
let vrSupported = false;
let mrSupported = false;
let mrActive = false;
let pendingMr = false;
const mrBtn = $('mr-btn') as HTMLButtonElement;
if (navigator.xr) {
  navigator.xr.isSessionSupported('immersive-ar').then((ok) => {
    mrSupported = ok;
    mrBtn.hidden = !ok;
    refreshTrainerUi();
  }).catch(() => { mrSupported = false; });
  navigator.xr.isSessionSupported('immersive-vr').then((ok) => {
    vrSupported = ok;
    vrBtn.textContent = ok ? 'enter VR' : 'VR not available on this device';
    vrBtn.disabled = !ok;
  }).catch(() => { vrBtn.textContent = 'VR not available'; vrBtn.disabled = true; });
} else { vrBtn.textContent = 'VR not available on this device'; vrBtn.disabled = true; }

vrBtn.addEventListener('click', async () => {
  sfx.unlock();
  if (!navigator.xr || !vrSupported) return;
  try {
    const session = await navigator.xr.requestSession('immersive-vr', { optionalFeatures: ['local-floor', 'bounded-floor', 'hand-tracking'] });
    await renderer.xr.setSession(session);
  } catch (e) {
    vrBtn.textContent = 'could not start VR, try again';
    console.warn(e);
  }
});


// Mixed reality (Quest 3 / 3S color passthrough): hide the desert lounge so only the table, cards, chips, shoe,
// 3D paytable and felt buttons float in the player's real room.
const savedBackground = scene.background;
function setMrView(on: boolean) {
  mrActive = on;
  if (desertRoom) desertRoom.visible = !on;
  if (skyMesh) skyMesh.visible = !on;
  shadow.visible = !on;
  if (on) {
    scene.background = null;
    renderer.setClearColor(0x000000, 0);
    renderer.setClearAlpha(0);
  } else {
    scene.background = savedBackground;
    renderer.setClearColor(0x000000, 1);
    renderer.setClearAlpha(1);
  }
  document.body.classList.toggle('mr-preview', on);
}
async function enterMr() {
  sfx.unlock();
  if (!requirePro('mr')) return;
  if (!navigator.xr || !mrSupported) {
    $('mr-state').textContent = 'mixed reality needs the Quest 3 / 3S browser';
    return;
  }
  try {
    pendingMr = true;
    const session = await navigator.xr.requestSession('immersive-ar', { optionalFeatures: ['local-floor', 'bounded-floor', 'hand-tracking'] });
    await renderer.xr.setSession(session);
  } catch (e) {
    pendingMr = false;
    mrBtn.textContent = 'could not start MR, try again';
    console.warn(e);
  }
}
mrBtn.addEventListener('click', enterMr);
$('mr-trainer').addEventListener('click', enterMr);

// WebXR provides a target ray for both triggers and hand pinches.
const xrRays: THREE.Line[] = [];
for (let i = 0; i < 2; i++) {
  const ctrl = renderer.xr.getController(i);
  const geo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 0, -1)]);
  const line = new THREE.Line(geo, new THREE.LineBasicMaterial({ color: 0xffd98a, transparent: true, opacity: 0.8 }));
  line.scale.z = 2;
  ctrl.add(line);
  xrRays.push(line);
  ctrl.addEventListener('connected', ({ data }) => {
    if (data.handedness === 'left' || data.handedness === 'right') handSides[i] = data.handedness;
  });
  // Three forwards the same selectstart to the target ray and the hand.
  // Listen once per source or a single press toggles Settings / Music twice.
  ctrl.addEventListener('selectstart', ({ data }) => {
    if (data.hand) gestureTracker.notePinchSelect(handSides[i]);
    xrSelect(i);
  });
  rig.add(ctrl);
  rig.add(renderer.xr.getHand(i)); // joint data for pose gestures
}

const xrRay = new THREE.Raycaster();
function xrTarget(i: number) {
  const ctrl = renderer.xr.getController(i);
  if (!ctrl.visible) return null;
  // Three updates the input pose on selectstart, even between rendered frames.
  ctrl.updateWorldMatrix(true, false);
  xrRay.setFromXRController(ctrl);
  return rayTarget(xrRay);
}
function xrSelect(i: number) {
  const target = xrTarget(i);
  if (!target) return;
  sfx.unlock();
  const pid = target.panel;
  if (pid) {
    panelPressed = pid;
    panelAct(pid);
    setTimeout(() => { panelPressed = null; drawPanel(); }, 140);
    drawPanel();
    return;
  }
  const b = target.button;
  if (b && b.enabled) { pressFeedback(b); act(b.action); return; }
  if (isVP() && !b && vp.holding && !busy && !panelMesh.visible) {
    const ci = xrVpCard(xrRay);
    if (ci >= 0) toggleVpHold(ci);
  }
}
// nearest target under a ray: a visible 3D button, or the open VR panel (which blocks buttons behind it)
function rayTarget(rc: THREE.Raycaster): { button: Btn3D | null; panel: string | null; panelHit: boolean; distance: number } {
  const hits = rc.intersectObjects(buttons.filter((b) => b.mesh.visible).map((b) => b.mesh), false);
  const ph = panelMesh.visible ? rc.intersectObject(panelMesh, false) : [];
  // the panel is drawn on top (depthTest off), so it always wins over buttons behind it
  if (ph.length) return { button: null, panel: panelRegionAt(ph[0]), panelHit: true, distance: ph[0].distance };
  if (panelMesh.visible && panelTab === 'replay') return { button: null, panel: null, panelHit: true, distance: 2 };
  const b = hits.length ? buttons.find((x) => x.mesh === hits[0].object) ?? null : null;
  return { button: b && b.enabled ? b : null, panel: null, panelHit: false, distance: hits.length ? hits[0].distance : 2 };
}
// Pick Jacks or Better cards with the same ray as the visible laser.
function xrVpCard(rc: THREE.Raycaster): number {
  const meshes = [0, 1, 2, 3, 4].map((k) => vpView(k).front);
  const hits = rc.intersectObjects(meshes, false);
  return hits.length ? meshes.indexOf(hits[0].object as THREE.Mesh) : -1;
}
function updateXrPointers() {
  let h: Btn3D | null = null;
  let hp: string | null = null;
  for (let i = 0; i < 2; i++) {
    const t = xrTarget(i);
    if (!t) continue;
    h ??= t.button;
    hp ??= t.panel;
    const line = xrRays[i];
    line.scale.z = t.distance;
    (line.material as THREE.LineBasicMaterial).color.setHex(t.button || t.panel ? 0x7dff9a : 0xffd98a);
  }
  if (hp !== panelHover) { panelHover = hp; drawPanel(); }
  if (h !== hoverBtn) { hoverBtn = h; refresh(); }
}

renderer.xr.addEventListener('sessionstart', () => {
  document.body.classList.add('xr');
  camTween = null; keys.clear(); releaseStick();
  $('stick').hidden = true;
  rig.position.set(0, 0, VR_SEAT_Z); // seated player set back from the front rail so the near cards stay inside the vertical FOV
  rig.rotation.set(0, 0, 0);
  camera.rotation.set(0, 0, 0);
  if (pendingMr) setMrView(true);
  refresh();
});
renderer.xr.addEventListener('sessionend', () => {
  document.body.classList.remove('xr');
  pendingMr = false;
  if (mrActive) setMrView(false);
  closePanel();
  placeCamera();
  updateViewHud();
  refresh();
});

// ---------- resize / loop ----------
addEventListener('resize', () => {
  renderer.setSize(innerWidth, innerHeight);
  if (!renderer.xr.isPresenting && !vrPreview) placeCamera();
});
placeCamera();

// On phone and desktop, fit the seated view below the live status bar so the bar never covers the wall scoreboard.
// The whole scene scales together, keeping the board, buttons and cards in the same relative positions.
const liveBoardVec = new THREE.Vector3();
let liveProjection = false;
function keepBoardBelowLiveBar() {
  if (liveProjection) {
    if (!renderer.xr.isPresenting) camera.updateProjectionMatrix();
    liveProjection = false;
  }
  const bar = document.getElementById('live-bar');
  if (!bar || bar.hidden || !live.inRoom || inVr() || viewMode !== 'sit') return;
  const br = bar.getBoundingClientRect();
  if (!br.height) return;
  camera.updateMatrixWorld();
  const projectY = (x: number, y: number, z: number) => {
    liveBoardVec.set(x, y, z).project(camera);
    return { x: (liveBoardVec.x + 1) / 2 * innerWidth, y: (1 - liveBoardVec.y) / 2 * innerHeight, z: liveBoardVec.z };
  };
  const baseY = 0.95 - TABLE_DROP;
  const top = projectY(0, baseY + 0.44 * 0.74, -1.27);
  const left = projectY(-0.68 * 0.74, baseY, -1.27), right = projectY(0.68 * 0.74, baseY, -1.27);
  if (top.z < -1 || top.z > 1 || top.y >= br.bottom + 8 || right.x <= br.left || left.x >= br.right) return;
  const anchor = Math.max(br.bottom + 120, projectY(0, FELT_Y, 0.44).y);
  const k = Math.max(0.55, (anchor - (br.bottom + 8)) / (anchor - top.y));
  const a = 1 - 2 * anchor / innerHeight;
  const m = camera.projectionMatrix.elements;
  for (let c = 0; c < 4; c++) {
    const i = c * 4;
    m[i] = k * m[i];
    m[i + 1] = k * m[i + 1] + a * (1 - k) * m[i + 3];
  }
  camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
  liveProjection = true;
}
const clock = new THREE.Clock();
renderer.setAnimationLoop(() => {
  const dt = Math.min(clock.getDelta(), 0.1);
  if (tweens.length) {
    const keep: Tween[] = [];
    const now = performance.now() / 1000;
    for (const tw of tweens) {
      // wall-clock timing so slow frames never stretch the deal animation
      const k = Math.min(1, Math.max(0, (now - tw.start - tw.delay) / tw.dur));
      if (now - tw.start < tw.delay) { keep.push(tw); continue; }
      tw.update(k);
      if (k < 1) keep.push(tw); else tw.done?.();
    }
    tweens = keep;
  }
  for (const spot of SPOTS) for (let i = 0; i < 3; i++) {
    const t = chipTarget[spot][i];
    chipAnim[spot][i] += (t - chipAnim[spot][i]) * Math.min(1, dt * 8);
    if (Math.abs(t - chipAnim[spot][i]) < 0.002) chipAnim[spot][i] = t;
  }
  updateChips();
  updateSpotMarkers();
  updateView(dt);
  if (renderer.xr.isPresenting) { updateXrPointers(); updateHandGestures(performance.now()); }
  updateGestureToast();
  skyUniforms.uTime.value = performance.now() / 1000;
  keepBoardBelowLiveBar();
  renderer.render(scene, camera);
});


// headless / desktop VR preview: shows the VR-only controls from a seated-player viewpoint (proof shots + tests)
function setVrPreview(on: boolean, mr = false) {
  vrPreview = on;
  document.body.classList.toggle('xr', on);
  if (on) {
    camTween = null;
    rig.position.set(0, 0, VR_SEAT_Z);
    rig.rotation.set(0, 0, 0);
    camera.position.set(0, 1.2, 0);
    camera.rotation.set(-0.42, 0, 0);
    camera.fov = 60;
    camera.aspect = innerWidth / innerHeight;
    camera.updateProjectionMatrix();
  } else {
    closePanel();
    camera.position.set(0, 0, 0);
    camera.rotation.set(0, 0, 0);
    rig.position.set(0, 0, 0);
    placeCamera();
  }
  setMrView(on && mr);
  refresh();
}
function vrUiState() {
  scene.updateMatrixWorld(true);
  camera.updateMatrixWorld(true);
  const proj = (o: THREE.Object3D) => { const v = o.getWorldPosition(new THREE.Vector3()).project(camera); return { x: (v.x + 1) / 2 * innerWidth, y: (1 - v.y) / 2 * innerHeight }; };
  const pads = SIDE_BET_IDS.filter((id) => sidePads.get(id)!.mesh.visible).map((id) => {
    const b = sidePads.get(id)!;
    const tilt = 90 + THREE.MathUtils.radToDeg(b.mesh.rotation.x);
    const gp = b.mesh.geometry as THREE.PlaneGeometry;
    return { id, label: b.label, wager: game.sideWager[id], tiltDeg: +tilt.toFixed(1), w: +(gp.parameters.width * b.mesh.scale.x).toFixed(3), h: gp.parameters.height, ...proj(b.mesh) };
  });
  const panelPos = panelMesh.getWorldPosition(new THREE.Vector3());
  const eye = camera.getWorldPosition(new THREE.Vector3());
  const pgp = panelMesh.geometry as THREE.PlaneGeometry;
  return {
    vr: inVr(), preview: vrPreview, panelOpen, panelVisible: panelMesh.visible, panelTab,
    panelDistance: +panelPos.distanceTo(eye).toFixed(3), panelY: +panelPos.y.toFixed(3),
    regions: panelMesh.visible ? panelRegions.map((g) => {
      const u = (g.x + g.w / 2) / PANEL_W - 0.5, v = 0.5 - (g.y + g.h / 2) / PANEL_H;
      const wp = panelMesh.localToWorld(new THREE.Vector3(u * pgp.parameters.width, v * pgp.parameters.height, 0)).project(camera);
      return { id: g.id, x: (wp.x + 1) / 2 * innerWidth, y: (1 - wp.y) / 2 * innerHeight };
    }) : [],
    pads,
    vrButtons: [settingsBtn, sideBetsBtn, coachBtn].filter((b) => b.mesh.visible).map((b) => ({ action: b.action, label: b.label, ...proj(b.mesh) })),
    coachStrip: { visible: coachStrip.visible, fontPx: coachStripFontPx, text: coachStripSig },
    genre: playerGenre, sideActive: { ...game.sideActive }, decisionLocks,
    drawCalls: renderer.info.render.calls,
  };
}


// ---------- Table branding (?table=<slug> or /t/<slug>) + Pro license (?license=<jwt>) ----------
const API_BASE = ((import.meta.env.VITE_API_BASE as string | undefined) || DEFAULT_API_BASE).replace(/\/+$/, '');
const IS_META_BUILD = import.meta.env.VITE_BUILD_TARGET === 'meta';
let tableConfig: TableConfig = { active: true, tier: 'default' };
let tablePaused = false;
let brandingReady = false;
const switchableModes = () => allowedReadyModes(readyModes(), tableConfig.allowedModes);

function showBrandBadge(cfg: TableConfig) {
  let a = document.getElementById('brand-cta') as HTMLAnchorElement | null;
  if (!cfg.ctaLabel || !cfg.ctaUrl) { if (a) a.remove(); return; }
  if (!a) {
    a = document.createElement('a');
    a.id = 'brand-cta';
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.style.cssText = 'position:fixed;right:10px;bottom:150px;z-index:7;max-width:46vw;padding:5px 11px;border-radius:999px;background:rgba(20,10,20,0.72);border:1px solid rgba(240,204,128,0.55);color:#f3d58a;font:600 13px Arial,sans-serif;text-decoration:none;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;';
    document.body.appendChild(a);
  }
  a.textContent = cfg.ctaLabel;
  a.href = cfg.ctaUrl;
}

function showPausedOverlay(cfg: TableConfig) {
  let o = document.getElementById('table-paused');
  if (!o) {
    o = document.createElement('div');
    o.id = 'table-paused';
    o.setAttribute('role', 'alertdialog');
    o.style.cssText = 'position:fixed;inset:0;z-index:40;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;background:#1c0f1c;color:#f6ecd8;font-family:Arial,sans-serif;text-align:center;padding:24px;';
    const h = document.createElement('h1');
    h.id = 'table-paused-title';
    h.style.cssText = 'margin:0;font-size:30px;color:#f3d58a;';
    h.textContent = 'Table Paused — Contact Host';
    const b = document.createElement('p');
    b.id = 'table-paused-brand';
    b.style.cssText = 'margin:0;font-size:18px;';
    o.append(h, b);
    document.body.appendChild(o);
  }
  const brand = document.getElementById('table-paused-brand')!;
  brand.textContent = cfg.brandName ?? '';
  brand.hidden = !cfg.brandName;
}

function redrawFelt() {
  feltCount = -1;
  drawFeltMarks(game.handCount);
}

async function applyTableConfig(cfg: TableConfig) {
  tableConfig = cfg;
  brandingReady = true;
  if (cfg.active === false) {
    tablePaused = true;
    showPausedOverlay(cfg);
    return;
  }
  const customTitle = cfg.brandName && cfg.brandName !== 'Mesa Nights Poker' ? cfg.brandName : undefined;
  if (cfg.feltColor || customTitle) {
    setFeltBrand({ color: cfg.feltColor, title: customTitle });
    redrawFelt();
  }
  if (cfg.feltLogoUrl) {
    const img = await loadBrandImage(cfg.feltLogoUrl);
    if (img) { setFeltBrand({ color: cfg.feltColor, title: customTitle, logo: img }); redrawFelt(); }
  }
  if (cfg.cardBackUrl) {
    const img = await loadBrandImage(cfg.cardBackUrl);
    if (img) applyCardBackBrand(backTex, img);
  }
  showBrandBadge(cfg);
  if (cfg.brandName && customTitle) document.title = cfg.brandName + ' · 3D/VR Poker Strategy Trainer & Table Simulator';
  const modes = switchableModes();
  if (!modes.some((m) => m.id === gameMode)) {
    const next = modes[0].id;
    if (busy) { gameMode = next; lsSet(GAME_MODE_KEY, gameMode); }
    else setGameMode(next, false);
  }
  const picker = $('mode-picker');
  if (picker) delete picker.dataset.sig;
  renderModePickers();
  refresh();
}

// license + upgrade card
function setupUpgradeCard() {
  if (!LICENSE_ENFORCED) return; // local testing keeps the free preview toggle
  const btn = $('preview-pro') as HTMLButtonElement;
  const note = btn.nextElementSibling as HTMLElement | null;
  const toggle = $('pro-toggle');
  toggle.hidden = true;
  if (licensedPro) {
    btn.textContent = 'pro unlocked';
    btn.disabled = true;
    if (note) note.textContent = 'pro license active on this device';
    return;
  }
  if (IS_META_BUILD) {
    btn.textContent = 'unlock pro';
    if (note) note.textContent = 'unlock with your Meta Horizon Store account';
    btn.onclick = async () => {
      const getDgs = (window as any).getDigitalGoodsService;
      if (typeof getDgs !== 'function') { if (note) note.textContent = 'purchases are available in the Horizon Store app version'; return; }
      try {
        const service = await getDgs('https://meta.com/billing');
        const purchases = service ? await service.listPurchases() : [];
        void purchases;
        if (note) note.textContent = 'finish the purchase in the Horizon Store, then reopen your pro license link';
      } catch { if (note) note.textContent = 'could not reach the store right now'; }
    };
  } else {
    btn.textContent = 'unlock pro';
    if (note) note.textContent = 'one-time unlock · opens secure checkout';
    btn.onclick = () => { window.location.href = API_BASE + '/api/checkout/pro'; };
  }
}

const tableConfigPromise = loadTableConfig(location, API_BASE);
const licensePromise = resolveLicense();

// ---------- boot ----------
(window as any).__mnpModuleStarted = true;
function showBootNote(text: string) {
  const note = document.getElementById('boot-note');
  if (!note) return;
  note.textContent = text;
  note.hidden = false;
}
function finishBoot(note?: string) {
  bootFinished = true;
  $('loading').hidden = true;
  if (note) showBootNote(note);
  else { const n = document.getElementById('boot-note'); if (n) n.hidden = true; } // clear any slow-start note once the table is up
}
function enterSavedMode() {
  const saved = parseGameMode(lsGet(GAME_MODE_KEY));
  const enter = (mode: GameModeId) => {
    gameMode = mode;
    if (isD3()) { d3.bankroll = game.bankroll; d3.unit = game.unit; d3.resetRound(); feltCount = -1; drawFeltMarks(game.handCount); }
    if (isDH()) { dh.bankroll = game.bankroll; dh.unit = game.unit; dh.resetRound(); feltCount = -1; drawFeltMarks(game.handCount); }
    if (isDS()) { ds.bankroll = game.bankroll; ds.unit = game.unit; ds.resetRound(); feltCount = -1; drawFeltMarks(game.handCount); }
    if (isVP()) { vp.bankroll = game.bankroll; vp.unit = game.unit; vp.resetRound(); feltCount = -1; drawFeltMarks(game.handCount); }
    if (isBJ()) { bj.bankroll = game.bankroll; bj.unit = game.unit; bj.resetRound(); feltCount = -1; drawFeltMarks(game.handCount); }
    if (isRing()) { ring.enter(game.bankroll, game.unit); feltCount = -1; drawFeltMarks(game.handCount); }
  };
  try {
    enter(saved);
  } catch (e) {
    console.warn('saved game mode failed to open, using Hold & Pull', e);
    bootNotes.push('mode ' + saved + ': ' + ((e as any)?.message ?? e));
    try { enter('hold-pull'); } catch (e2) { bootNotes.push('default mode: ' + ((e2 as any)?.message ?? e2)); gameMode = 'hold-pull'; }
  }
}
async function boot() {
  try {
    await loadModels();
  } catch (e) {
    console.warn('model setup failed, using simple fallback table', e);
    bootNotes.push('models: ' + ((e as any)?.message ?? e));
    if (!tableModel) buildFallbackModels();
  }
  if (bootSetupStarted) return;
  bootSetupStarted = true;

  refreshTrainerUi();
  licensePromise.then((r) => { if (LICENSE_ENFORCED) { licensedPro = r.licensed; setupUpgradeCard(); review.sync(); refreshTrainerUi(); refresh(); } }).catch(() => {});
  setupUpgradeCard();
  tableConfigPromise.then((cfg) => applyTableConfig(cfg)).catch(() => { brandingReady = true; });
  enterSavedMode();
  renderModePickers();
  renderPaytableForMode();
  refresh();
  const api = {
    state: () => ({ ...(isRing() ? ring.game.snapshot() : isBJ() ? bj.snapshot() : isVP() ? vp.snapshot() : isDS() ? ds.snapshot() : isDH() ? dh.snapshot() : isD3() ? d3.snapshot() : game.snapshot()), gameMode, busy, drawCalls: renderer.info.render.calls, triangles: renderer.info.render.triangles, models: { ...modelsLoaded }, muted: sfx.muted, music: music.state(), sideDefaults: { ...DEFAULT_SIDE_ACTIVE }, chipsVisible: chipMesh.count }),
    rig: (cardsN: string[]) => { if (isBJ()) bj.rigged = cardsN.map(parseCard); else if (isVP()) vp.rigged = cardsN.map(parseCard); else if (isDS()) ds.rigged = cardsN.map(parseCard); else if (isDH()) dh.rigged = cardsN.map(parseCard); else if (isD3()) d3.rigged = cardsN.map(parseCard); else game.rigged = cardsN.map(parseCard); },
    setMode: (m: string) => { setGameMode(parseGameMode(m)); return gameMode; },
    act,
    reset: resetBankroll,
    buttonLabels: () => Object.fromEntries(buttons.map((b) => [b.action, b.label])),
    buttons: () => buttons.filter((b) => b.mesh.visible).map((b) => {
      const v = b.mesh.getWorldPosition(new THREE.Vector3()).project(camera);
      return { action: b.action, enabled: b.enabled, x: (v.x + 1) / 2 * innerWidth, y: (1 - v.y) / 2 * innerHeight };
    }),
    xrPresenting: () => renderer.xr.isPresenting,
    // ergonomics debug: felt height, table bounds, and where every visible dealt card projects on screen
    ergo: () => {
      scene.updateMatrixWorld(true);
      camera.updateMatrixWorld(true);
      const table = scene.getObjectByName('felt')?.parent ?? null;
      const bounds = (name: string) => { const o = scene.getObjectByName(name); if (!o) return null; const b = new THREE.Box3().setFromObject(o); return { min: +b.min.y.toFixed(4), max: +b.max.y.toFixed(4) }; };
      const cards: any[] = [];
      const proj = (v: THREE.Vector3) => { const q = v.clone().project(camera); return { x: (q.x + 1) / 2 * innerWidth, y: (1 - q.y) / 2 * innerHeight, z: q.z }; };
      const add = (c: CardView, label: string) => {
        if (!c.root.visible) return;
        c.root.updateMatrixWorld(true);
        const corners: { x: number; y: number; z: number }[] = [];
        for (const sx of [-1, 1]) for (const sy of [-1, 1]) corners.push(proj(c.front.localToWorld(new THREE.Vector3(sx * CARD_W / 2, sy * CARD_H / 2, 0))));
        const ys = corners.map((k) => k.y), xs = corners.map((k) => k.x);
        cards.push({ label, faceUp: c.faceUp, top: Math.min(...ys), bottom: Math.max(...ys), left: Math.min(...xs), right: Math.max(...xs), behind: corners.some((k) => k.z > 1) });
      };
      for (const spot of SPOTS) hole[spot].forEach((c, i) => add(c, spot + i));
      communityViews.forEach((c, i) => add(c, 'comm' + i));
      dealerViews.forEach((c, i) => add(c, 'dealer' + i));
      dsExtraViews.forEach((c, i) => add(c, 'dsExtra' + i));
      void table;
      return { feltY: FELT_Y, tableLevel, tableLevelName: TABLE_LEVEL_NAMES[tableLevel], rigZ: rig.position.z, cardPitchDeg: THREE.MathUtils.radToDeg(CARD_PITCH), felt: bounds('felt'), rail: bounds('rail'), column: bounds('column'), foot: bounds('foot'), base: bounds('base'), cards, vw: innerWidth, vh: innerHeight };
    },
    mr: (preview?: boolean) => { if (typeof preview === 'boolean') setMrView(preview); return { mrSupported, mrActive, roomVisible: Boolean(desertRoom?.visible) && Boolean(skyMesh?.visible), clearAlpha: renderer.getClearAlpha(), background: scene.background !== null }; },
    vrUi: vrUiState,
    gestures: gestureDebug,
    gesturePose: feedGesturePose,
    gestureReset: () => { gestureTracker.reset(); gestureLog.length = 0; },
    setGestures,
    pwa: () => ({ swSupported: 'serviceWorker' in navigator, secure: window.isSecureContext, swState }),
    vrPreview: (on: boolean, mr = false) => { setVrPreview(on, mr); return vrUiState(); },
    branding: () => ({ ready: brandingReady, paused: tablePaused, slug: tableConfig.slug ?? null, config: { ...tableConfig }, modes: switchableModes().map((m) => m.id), cta: (document.getElementById('brand-cta') as HTMLAnchorElement | null)?.textContent ?? null }),
    license: () => ({ enforced: LICENSE_ENFORCED, licensed: licensedPro, proUnlocked: proUnlocked(), metaBuild: IS_META_BUILD }),
    bjTools: () => ({ rules: { ...bj.rules }, betUnits: bj.betUnits, runningCount: bj.runningCount, trueCount: bj.trueCount, decksRemaining: bj.decksRemaining, suggestedUnits: bj.suggestedUnits, countHidden, countQuizStats: { ...countQuizStats }, lastCountGrade, bankrollGuide: estimateBankrollGuide(bj.bankroll) }),
    trainer: () => ({ proPreview: proUnlocked(), coachMode, coachOn: coachOn(), turbo, startBankroll, stats: { ...stats, accuracy: accuracyPct(stats) }, lastGrade, coachText: ($('coach') as HTMLElement).hidden ? '' : $('coach').textContent, hint: ($('ride').classList.contains('coach-hint') ? (isDS() ? 'raise' : isDH() ? 'bet' : isD3() ? 'play' : 'hold') : $('bet3').classList.contains('coach-hint') ? 'bet3' : $('pull').classList.contains('coach-hint') ? (isDS() ? 'fold' : isDH() ? 'pass' : isD3() ? 'fold' : 'pull') : null), evalNow: isBJ() ? currentBJCoachEval() : isVP() ? currentVPCoachEval() : isDS() ? currentDSCoachEval() : isDH() ? currentDHCoachEval() : isD3() ? currentD3CoachEval() : currentCoachEval() }),
    view: () => ({ mode: viewMode, seat, moving: Boolean(camTween), x: curPos.x, y: curPos.y, z: curPos.z, yaw, pitch, zoom, fov,
      stickVisible: !($('stick') as HTMLElement).hidden, viewbarVisible: getComputedStyle($('viewbar')).display !== 'none' }),
  };
  (window as any).__LIR__ = api;
  (window as any).__LMRI__ = api;
  (api as any).ring = { history: () => ring.game.history, preset: () => ring.preset, act: (a: string, to?: number) => ring.playerAct(a as any, to), stacks: () => ring.game.seats.map((s) => s.stack) };
  const liveUi = initLiveUi({
    live,
    proUnlocked,
    requireProHost: () => requirePro('host'),
    closeOtherSheets: closeSheets,
    onUnlockAudio: () => sfx.unlock(),
    inVr: () => inVr(),
  });
  let wasInLiveRoom = false;
  live.onChange(() => {
    const nowIn = live.inRoom;
    if (wasInLiveRoom && !nowIn) {
      clearTable();
      liveFeltLayout = false;
      drawFeltMarks(game.handCount);
    }
    wasInLiveRoom = nowIn;
    liveUi.render();
    refresh();
    panelSig = '';
    drawPanel(true);
  });
  renderLiveUi = () => liveUi.render();
  liveUi.render();
  (api as any).live = {
    status: () => live.status,
    error: () => live.error,
    state: () => live.room,
    inRoom: () => live.inRoom,
    openUi: () => liveUi.openFriends(),
    openVrPanel: () => { openPanel('friends'); refresh(); },
    closeUi: () => liveUi.closeFriends(),
    create: (name?: string) => { if (!requirePro('host')) return false; live.createRoom(name || savedDisplayName(), 'hold-pull'); return true; },
    join: (code: string, name?: string) => live.joinRoom(code, name || savedDisplayName()),
    resume: () => live.resumeSavedSession(),
    leave: () => live.leave(),
    setBet: (unit: number, sideBets: Partial<Record<LiveSideBetId, number>> = {}) => live.setBet(unit, sideBets),
    ready: (on = true) => live.setReady(on),
    start: () => live.startRound(),
    next: () => live.nextRound(),
    act: (a: 'pull' | 'hold') => live.act(a),
    rebuy: () => live.rebuy(),
    pause: (on: boolean) => live.setPaused(on),
    kick: (seat: number) => live.kick(seat),
    emote: (id: string) => live.sendEmote(id),
  };
  (window as any).__MNP__ = api;
  // a slow start that still opened the real table is not a fallback, so its "loading took too long" note gets cleared
  const realNotes = bootNotes.filter((n) => n !== 'loading took too long' || fallbackTableInScene);
  const notes = realNotes.length ? 'opened with a fallback (' + realNotes.join('; ') + '). tap to retry' : undefined;
  finishBoot(notes);
}
boot().catch((e) => {
  console.error('boot failed', e);
  bootNotes.push('boot: ' + ((e as any)?.message ?? e));
  try { if (!tableModel) buildFallbackModels(); } catch { /* ignore */ }
  try { renderModePickers(); refresh(); } catch { /* ignore */ }
  bootSetupStarted = true;
  finishBoot('could not finish setting the table: ' + bootNotes.join('; ') + '. tap to retry');
});

// watchdog: whatever happens, never leave the "setting the table…" screen up for more than ~10 s.
// It only reveals the table (fallback if the models aren't in yet) and shows the note. It does not mark boot as finished,
// so boot() still runs the full setup (license, modes, debug API, friends/live UI) once loading settles, and clears or
// replaces the note when it finishes.
setTimeout(() => {
  if (bootFinished) return;
  console.warn('boot watchdog: opening the table before loading finished');
  bootNotes.push('loading took too long');
  try { if (!tableModel) buildFallbackModels(); } catch (e) { bootNotes.push('fallback: ' + ((e as any)?.message ?? e)); }
  $('loading').hidden = true;
  showBootNote('loading took too long. tap to retry');
  releaseModelWait();
}, 10000);
