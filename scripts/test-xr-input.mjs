// node scripts/test-xr-input.mjs
// Exercise the game's actual event bindings and raycasts with Three's WebXR
// dispatcher. Only the input poses and the surrounding table UI are simulated.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { transformSync } from 'esbuild';
import * as THREE from 'three';
import { WebXRController } from 'three/src/renderers/webxr/WebXRController.js';

const main = readFileSync(new URL('../src/main.ts', import.meta.url), 'utf8');
const start = main.indexOf('const xrRays:');
const end = main.indexOf("renderer.xr.addEventListener('sessionstart'", start);
assert.ok(start > 0 && end > start, 'locate XR input section in main.ts');
const { code } = transformSync(main.slice(start, end), { loader: 'ts', target: 'es2022' });

const inputs = [new WebXRController(), new WebXRController()];
const xr = {
  getController: i => inputs[i].getTargetRaySpace(),
  getHand: i => inputs[i].getHandSpace(),
};
const rig = new THREE.Group();
rig.position.x = 0.25; // picking must follow the player's rig
function plane(x, z = -1) {
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(0.12, 0.08));
  mesh.position.set(x + rig.position.x, 0, z);
  mesh.updateMatrixWorld();
  return mesh;
}
const buttons = ['vrSettings', 'music', 'musicNext'].map((action, i) =>
  ({ action, enabled: true, mesh: plane(i * 0.2) }));
const panelMesh = plane(0, -0.8);
panelMesh.visible = false;
const presses = [], pinches = [];
const cards = Array.from({ length: 5 }, (_, i) => ({ front: plane(1 + i * 0.2) }));
const ctx = {
  THREE, rig, renderer: { xr }, buttons, panelMesh, panelTab: "settings",
  handSides: ['left', 'right'], gestureTracker: { notePinchSelect: side => pinches.push(side) },
  hoverBtn: null, panelHover: null, panelPressed: null, panelRegionAt: () => 'close',
  panelAct: id => presses.push(id), act: id => presses.push(id),
  sfx: { unlock() {} }, refresh() {}, drawPanel() {}, pressFeedback() {}, setTimeout() {},
  isVP: () => true, vp: { holding: true }, busy: false, vpView: i => cards[i],
  toggleVpHold: i => presses.push('card-' + i),
};
runInNewContext(code, ctx);
const sources = [
  { handedness: 'right', targetRaySpace: {}, hand: [{ jointName: 'index-finger-tip' }, { jointName: 'thumb-tip' }] },
  { handedness: 'left', targetRaySpace: {} },
];
function aim(i, x) {
  const pose = x === null ? null : { transform: { matrix: new THREE.Matrix4().makeTranslation(x, 0, 0).elements } };
  inputs[i].update(sources[i], {
    session: { visibilityState: 'visible' },
    getPose: () => pose,
    getJointPose: () => pose,
  }, {});
}
function press(i, expected) {
  inputs[i].dispatchEvent({ type: 'selectstart', data: sources[i] });
  assert.deepEqual(presses.splice(0), expected, 'exact actions per selectstart');
}
for (const i of [0, 1]) {
  inputs[i].connect(sources[i]);
  aim(i, 0);
  ctx.updateXrPointers();
  assert.equal(ctx.hoverBtn, buttons[0]);
  assert.equal(xr.getController(i).children[0].scale.z, 1);
  assert.equal(xr.getHand(i).children.some(c => c.isLine), false, 'only one laser');
  press(i, ['vrSettings']);
  assert.deepEqual(pinches.splice(0), i === 0 ? ['right'] : [], 'suppress OK only for the pinching hand');
  aim(i, 0.2); // selection between frames must not press the old target
  press(i, ['music']);
  aim(i, 0.4);
  press(i, ['musicNext']);
  aim(i, 1.4);
  press(i, ['card-2']);
  panelMesh.visible = true;
  aim(i, 0);
  ctx.updateXrPointers();
  assert.equal(ctx.panelHover, 'close');
  press(i, ['close']);
  aim(i, null);
  ctx.updateXrPointers();
  assert.equal(ctx.panelHover, null);
  assert.equal(ctx.hoverBtn, null);
  press(i, []);
  panelMesh.visible = false;
  inputs[i].disconnect(sources[i]);
  pinches.length = 0;
}
console.log('PASS  XR pinch and trigger, one action each, current ray, panel, cards and tracking loss');
