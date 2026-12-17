let THREE;
try {
  THREE = await import('https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js');
} catch {
  THREE = await import('https://unpkg.com/three@0.180.0/build/three.module.js');
}

const instances = new WeakMap();
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

function material(color, roughness = 0.78, extra = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness, metalness: 0.02, ...extra });
}
function sphere(parent, name, position, scale, mat, segments = 32) {
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(1, segments, Math.max(16, segments >> 1)), mat);
  mesh.name = name; mesh.position.set(...position); mesh.scale.set(...scale); parent.add(mesh); return mesh;
}
function capsule(parent, name, radius, length, mat, position = [0, 0, 0], rotation = [0, 0, 0]) {
  const mesh = new THREE.Mesh(new THREE.CapsuleGeometry(radius, length, 5, 12), mat);
  mesh.name = name; mesh.position.set(...position); mesh.rotation.set(...rotation); parent.add(mesh); return mesh;
}
function curveTube(parent, name, points, radius, mat) {
  const curve = new THREE.CatmullRomCurve3(points.map(p => new THREE.Vector3(...p)));
  const mesh = new THREE.Mesh(new THREE.TubeGeometry(curve, 36, radius, 10, false), mat);
  mesh.name = name; parent.add(mesh); return mesh;
}
function makeLabelTexture() {
  const canvas = document.createElement('canvas'); canvas.width = 256; canvas.height = 128;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, 256, 128); ctx.fillStyle = '#fffaf2'; ctx.font = 'bold 92px sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('한', 128, 66);
  const texture = new THREE.CanvasTexture(canvas); texture.colorSpace = THREE.SRGBColorSpace; return texture;
}

function buildDuri() {
  const root = new THREE.Group(); root.name = 'DURI_Rig_Root';
  const rig = new THREE.Group(); rig.name = 'DURI_Skeleton'; root.add(rig);
  const bones = {};
  const makeBone = (name, parent, position) => {
    const b = new THREE.Bone(); b.name = name; b.position.set(...position); parent.add(b); bones[name] = b; return b;
  };
  const hips = makeBone('Hips', rig, [0, 0.82, 0]);
  const spine = makeBone('Spine', hips, [0, 0.48, 0]);
  const chest = makeBone('Chest', spine, [0, 0.22, 0]);
  const neck = makeBone('Neck', chest, [0, 0.48, 0]);
  const head = makeBone('Head', neck, [0, 0.15, 0]);
  const jaw = makeBone('Jaw', head, [0, -0.30, 0.34]);
  const lUpper = makeBone('UpperArm_L', chest, [-0.48, 0.28, 0]);
  const lFore = makeBone('ForeArm_L', lUpper, [0, -0.48, 0]);
  const lHand = makeBone('Hand_L', lFore, [0, -0.42, 0]);
  const rUpper = makeBone('UpperArm_R', chest, [0.48, 0.28, 0]);
  const rFore = makeBone('ForeArm_R', rUpper, [0, -0.48, 0]);
  const rHand = makeBone('Hand_R', rFore, [0, -0.42, 0]);
  const lThigh = makeBone('Thigh_L', hips, [-0.22, -0.06, 0]);
  const lShin = makeBone('Shin_L', lThigh, [0, -0.39, 0]);
  const rThigh = makeBone('Thigh_R', hips, [0.22, -0.06, 0]);
  const rShin = makeBone('Shin_R', rThigh, [0, -0.39, 0]);

  const skin = material('#ffd4c1');
  const hair = material('#241923', 0.48);
  const hairHi = material('#49303a', 0.48);
  const orange = material('#f47a28', 0.88);
  const orangeLight = material('#ff9b4b', 0.82);
  const white = material('#f7f3f0', 0.36, { metalness: 0.08 });
  const dark = material('#211b27', 0.35);
  const iris = material('#251c28', 0.24);
  const blush = material('#f39b9b', 0.9);
  const sole = material('#fff4e9', 0.8);
  const pants = material('#393447', 0.9);

  // Body and hoodie are attached to the actual spine/chest bones.
  // A weighted SkinnedMesh forms the hoodie torso. Its vertices blend between
  // Hips, Spine and Chest instead of moving as a flat image or rigid card.
  const torsoGeometry = new THREE.SphereGeometry(1, 40, 32);
  torsoGeometry.scale(0.405, 0.66, 0.315);
  torsoGeometry.translate(0, 1.30, 0);
  const pos = torsoGeometry.attributes.position;
  const skinIndices = new Uint16Array(pos.count * 4);
  const skinWeights = new Float32Array(pos.count * 4);
  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i);
    let lower = 0, upper = 1, blend = 0;
    if (y > 1.42) { lower = 1; upper = 2; blend = clamp((y - 1.42) / 0.34, 0, 0.72); }
    else { lower = 0; upper = 1; blend = clamp((y - 1.08) / 0.42, 0, 0.72); }
    skinIndices.set([lower, upper, 0, 0], i * 4);
    skinWeights.set([1 - blend, blend, 0, 0], i * 4);
  }
  torsoGeometry.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(skinIndices, 4));
  torsoGeometry.setAttribute('skinWeight', new THREE.Float32BufferAttribute(skinWeights, 4));
  const skeleton = new THREE.Skeleton(Object.values(bones));
  const torso = new THREE.SkinnedMesh(torsoGeometry, orange);
  torso.name = 'DURI_Hoodie_SkinnedMesh';
  root.add(torso); root.updateMatrixWorld(true); skeleton.calculateInverses(); torso.bind(skeleton);
  torso.frustumCulled = false;
  const boneIndex = name => skeleton.bones.findIndex(bone => bone.name === name);
  const skinnedSleeve = (name, radius, length, center, boneName, mat) => {
    const geometry = new THREE.CapsuleGeometry(radius, length, 7, 18);
    geometry.translate(...center);
    const indices = new Uint16Array(geometry.attributes.position.count * 4);
    const weights = new Float32Array(geometry.attributes.position.count * 4);
    const index = boneIndex(boneName);
    for (let i = 0; i < geometry.attributes.position.count; i++) { indices.set([index, 0, 0, 0], i * 4); weights.set([1, 0, 0, 0], i * 4); }
    geometry.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(indices, 4));
    geometry.setAttribute('skinWeight', new THREE.Float32BufferAttribute(weights, 4));
    const mesh = new THREE.SkinnedMesh(geometry, mat); mesh.name = name; mesh.frustumCulled = false;
    root.add(mesh); root.updateMatrixWorld(true); mesh.bind(skeleton); return mesh;
  };
  // Sleeves and legs are separately weighted to their armature bones so the joints articulate.
  skinnedSleeve('Sleeve_Upper_L', .17, .40, [-.48, 1.57, 0], 'UpperArm_L', orange);
  skinnedSleeve('Sleeve_Fore_L', .145, .34, [-.48, 1.12, 0], 'ForeArm_L', orangeLight);
  skinnedSleeve('Sleeve_Upper_R', .17, .40, [.48, 1.57, 0], 'UpperArm_R', orange);
  skinnedSleeve('Sleeve_Fore_R', .145, .34, [.48, 1.12, 0], 'ForeArm_R', orangeLight);
  skinnedSleeve('Leg_Upper_L', .15, .34, [-.22, .57, 0], 'Thigh_L', pants);
  skinnedSleeve('Leg_Lower_L', .125, .28, [-.22, .20, 0], 'Shin_L', pants);
  skinnedSleeve('Leg_Upper_R', .15, .34, [.22, .57, 0], 'Thigh_R', pants);
  skinnedSleeve('Leg_Lower_R', .125, .28, [.22, .20, 0], 'Shin_R', pants);
  sphere(chest, 'Hoodie_Collar', [0, 0.20, 0.015], [0.36, 0.16, 0.34], orangeLight);
  sphere(chest, 'Hood', [0, 0.18, -0.22], [0.43, 0.42, 0.24], orangeLight);
  const hoodOpening = new THREE.Mesh(new THREE.TorusGeometry(0.29, 0.065, 12, 48, Math.PI), orangeLight);
  hoodOpening.name = 'Hood_Opening'; hoodOpening.position.set(0, 0.18, 0.08); hoodOpening.rotation.x = Math.PI / 2; chest.add(hoodOpening);
  curveTube(chest, 'Drawstring_L', [[-0.12, 0.08, 0.39], [-0.14, -0.10, 0.42], [-0.12, -0.23, 0.41]], 0.012, white);
  curveTube(chest, 'Drawstring_R', [[0.12, 0.08, 0.39], [0.14, -0.10, 0.42], [0.12, -0.23, 0.41]], 0.012, white);
  const logo = new THREE.Mesh(new THREE.PlaneGeometry(0.32, 0.16), new THREE.MeshBasicMaterial({ map: makeLabelTexture(), transparent: true, depthWrite: false }));
  logo.name = 'Hangul_Logo'; logo.position.set(0, -0.22, 0.405); chest.add(logo);

  // Sleeves and hands follow the armature, not a flat image layer.
  sphere(lHand, 'Hand_L_Mesh', [0, -0.02, 0.02], [0.13, 0.14, 0.13], skin);
  sphere(rHand, 'Hand_R_Mesh', [0, -0.02, 0.02], [0.13, 0.14, 0.13], skin);
  for (const hand of [lHand, rHand]) {
    for (let finger = 0; finger < 3; finger++) capsule(hand, `Finger_${finger}`, .035, .065, skin, [(finger - 1) * .065, -.12, .045], [0, 0, (finger - 1) * -.12]);
    capsule(hand, 'Thumb', .04, .06, skin, [hand === lHand ? .11 : -.11, -.045, .045], [0, 0, hand === lHand ? -.65 : .65]);
  }
  const cuffL = new THREE.Mesh(new THREE.TorusGeometry(.135, .025, 8, 28), white); cuffL.position.set(0, -.37, 0); cuffL.rotation.x = Math.PI / 2; lFore.add(cuffL);
  const cuffR = new THREE.Mesh(new THREE.TorusGeometry(.135, .025, 8, 28), white); cuffR.position.set(0, -.37, 0); cuffR.rotation.x = Math.PI / 2; rFore.add(cuffR);

  // Sneakers remain children of the shin bones and follow foot placement.
  sphere(lShin, 'Sneaker_L', [0, -0.38, 0.08], [0.19, 0.11, 0.29], sole);
  sphere(rShin, 'Sneaker_R', [0, -0.38, 0.08], [0.19, 0.11, 0.29], sole);

  // Face, bob haircut and headphones are grouped under the head bone.
  sphere(head, 'Face', [0, 0.02, 0.08], [0.57, 0.66, 0.48], skin, 48);
  sphere(head, 'Hair_Cap', [0, 0.27, -0.03], [0.62, 0.56, 0.52], hair, 48);
  sphere(head, 'Hair_Front', [0, 0.10, 0.37], [0.56, 0.35, 0.18], hair, 40);
  for (let i = 0; i < 7; i++) {
    const x = -0.43 + i * 0.143;
    const bang = sphere(head, `Bang_${i}`, [x, 0.12 - Math.abs(i - 3) * 0.025, 0.48], [0.105, 0.25 + (i % 2) * 0.035, 0.105], i % 3 === 0 ? hairHi : hair, 24);
    bang.rotation.z = (3 - i) * 0.055;
  }
  sphere(head, 'Bob_Left', [-0.49, -0.20, 0.02], [0.19, 0.43, 0.25], hair);
  sphere(head, 'Bob_Right', [0.49, -0.20, 0.02], [0.19, 0.43, 0.25], hair);
  // Eyes with highlights and soft blush.
  const eyes = [];
  for (const side of [-1, 1]) {
    const eye = sphere(head, side < 0 ? 'Eye_L' : 'Eye_R', [side * 0.22, 0.02, 0.505], [0.105, 0.145, 0.055], iris, 32);
    sphere(head, `Eye_Highlight_${side}`, [side * 0.22 - 0.027, 0.075, 0.558], [0.035, 0.045, 0.018], white, 20);
    eyes.push(eye);
    curveTube(head, `Brow_${side}`, [[side * .34, .23, .49], [side * .22, .27, .52], [side * .10, .24, .50]], .018, hairHi);
    sphere(head, `Blush_${side}`, [side * 0.37, -0.20, 0.49], [0.105, 0.055, 0.018], blush, 24);
  }
  curveTube(head, 'Hair_Glint_L', [[-.42,.47,.34],[-.29,.57,.36],[-.12,.59,.34]], .012, hairHi);
  curveTube(head, 'Hair_Glint_R', [[.12,.59,.34],[.30,.55,.35],[.42,.44,.31]], .012, hairHi);
  sphere(head, 'Nose', [0, -0.12, 0.55], [0.035, 0.025, 0.025], material('#e9a99b'), 16);
  const mouth = new THREE.Group(); mouth.name = 'Mouth_Rig'; mouth.position.set(0, -0.235, 0.535); jaw.add(mouth);
  sphere(mouth, 'Mouth_Cavity', [0, 0, 0], [0.09, 0.065, 0.022], material('#7f3545'), 24);
  sphere(mouth, 'Lower_Lip', [0, -0.035, 0.012], [0.065, 0.022, 0.012], material('#e8878c'), 20);
  // Headphone arch and earcups.
  const arcPoints = [];
  for (let i = 0; i <= 24; i++) { const a = Math.PI - (Math.PI * i / 24); arcPoints.push([Math.cos(a) * 0.57, 0.35 + Math.sin(a) * 0.55, -0.02]); }
  curveTube(head, 'Headphone_Arch', arcPoints, 0.075, white);
  for (const side of [-1, 1]) {
    const cup = sphere(head, `Headphone_Cup_${side}`, [side * 0.59, -0.01, 0.01], [0.17, 0.25, 0.15], white, 32);
    sphere(head, `Headphone_Cushion_${side}`, [side * 0.60, -0.01, 0.11], [0.105, 0.17, 0.075], material('#d7d1d4'), 24);
    sphere(head, `Headphone_Detail_${side}`, [side * 0.60, -0.01, 0.18], [0.055, 0.09, 0.018], orangeLight, 20);
  }

  // A small rig control node lets the full character settle and bounce without moving a bitmap.
  root.userData.bones = bones; root.userData.skeleton = skeleton; root.userData.skinnedMesh = torso; root.userData.face = { eyes, mouth, jaw, head, spine, lUpper, rUpper, lFore, rFore, lHand, rHand, hips };
  return root;
}

function quatTrack(name, times, eulers) {
  const values = [];
  eulers.forEach(([x, y, z]) => { const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(x, y, z)); values.push(q.x, q.y, q.z, q.w); });
  return new THREE.QuaternionKeyframeTrack(`${name}.quaternion`, times, values);
}
function vecTrack(name, times, vectors) { return new THREE.VectorKeyframeTrack(`${name}.position`, times, vectors.flat()); }

function createAnimations(model) {
  const b = model.userData.bones;
  const idle = new THREE.AnimationClip('Idle_Breathing', 4.2, [
    vecTrack('Spine', [0, 1.05, 2.1, 3.15, 4.2], [[0,0.48,0],[0,0.50,0],[0,0.48,0],[0,0.50,0],[0,0.48,0]]),
    quatTrack('Head', [0, 1.4, 2.8, 4.2], [[0,0,0],[0,0,-0.025],[0,0,0.018],[0,0,0]]),
    quatTrack('UpperArm_L', [0, 2.1, 4.2], [[0,0,-0.04],[0,0,0.035],[0,0,-0.04]]),
    quatTrack('UpperArm_R', [0, 2.1, 4.2], [[0,0,0.04],[0,0,-0.035],[0,0,0.04]])
  ]);
  const wave = new THREE.AnimationClip('Friendly_Wave', 1.35, [
    quatTrack('UpperArm_R', [0,.25,.55,.85,1.1,1.35], [[0,0,0],[0,0,-1.0],[0,0,-1.25],[0,0,-.9],[0,0,-1.2],[0,0,0]]),
    quatTrack('ForeArm_R', [0,.25,.55,.85,1.1,1.35], [[0,0,0],[0,0,-.45],[0,0,.2],[0,0,-.45],[0,0,.2],[0,0,0]]),
    quatTrack('Head', [0,.35,.8,1.35], [[0,0,0],[0,0,.07],[0,0,-.04],[0,0,0]])
  ]);
  const celebrate = new THREE.AnimationClip('Happy_Celebration', 1.45, [
    quatTrack('UpperArm_L', [0,.25,.7,1.05,1.45], [[0,0,0],[0,0,.9],[0,0,1.12],[0,0,.75],[0,0,0]]),
    quatTrack('UpperArm_R', [0,.25,.7,1.05,1.45], [[0,0,0],[0,0,-.9],[0,0,-1.12],[0,0,-.75],[0,0,0]]),
    vecTrack('Hips', [0,.25,.5,.75,1.0,1.45], [[0,.82,0],[0,.95,0],[0,.82,0],[0,.93,0],[0,.82,0],[0,.82,0]]),
    quatTrack('Head', [0,.35,.75,1.1,1.45], [[0,0,0],[0,0,-.08],[0,0,.08],[0,0,-.04],[0,0,0]])
  ]);
  const think = new THREE.AnimationClip('Curious_Think', 1.25, [
    quatTrack('Head', [0,.35,.8,1.25], [[0,0,0],[0,0,.17],[0,0,.12],[0,0,0]]),
    quatTrack('UpperArm_R', [0,.4,.85,1.25], [[0,0,0],[0,0,-.55],[0,0,-.38],[0,0,0]]),
    quatTrack('ForeArm_R', [0,.4,.85,1.25], [[0,0,0],[0,0,.8],[0,0,.65],[0,0,0]])
  ]);
  return { idle, wave, celebrate, think };
}

export function mountDuri3D(host) {
  if (!host || instances.has(host)) return instances.get(host);
  const canvas = host.querySelector('canvas');
  if (!canvas) return null;
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
  } catch (error) {
    host.dataset.duri3d = 'unavailable'; host.setAttribute('aria-label', 'DURI 3D animation is unavailable in this browser'); return null;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.setSize(Math.max(1, host.clientWidth), Math.max(1, host.clientHeight), false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.15;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(29, Math.max(.1, host.clientWidth / Math.max(1, host.clientHeight)), .1, 50);
  camera.position.set(0, 1.72, 7.2); camera.lookAt(0, 1.52, 0);
  scene.add(new THREE.HemisphereLight(0xffe8db, 0x40334b, 2.0));
  const key = new THREE.DirectionalLight(0xffe2c8, 2.6); key.position.set(-3, 5, 5); scene.add(key);
  const fill = new THREE.DirectionalLight(0xb7c9ff, 1.1); fill.position.set(4, 2, -3); scene.add(fill);
  const rim = new THREE.PointLight(0xffa35e, 13, 8); rim.position.set(0, 3.3, -1.8); scene.add(rim);
  const floorShadow = new THREE.Mesh(new THREE.CircleGeometry(.68, 48), new THREE.MeshBasicMaterial({ color: 0x2b1c2c, transparent: true, opacity: .14, depthWrite: false }));
  floorShadow.name = 'Soft_Ground_Shadow'; floorShadow.rotation.x = -Math.PI / 2; floorShadow.position.set(0, .015, 0); floorShadow.scale.set(1, .34, 1); scene.add(floorShadow);
  const model = buildDuri(); scene.add(model);
  const clips = createAnimations(model); const mixer = new THREE.AnimationMixer(model);
  const idleAction = mixer.clipAction(clips.idle); idleAction.play();
  const actions = { idle: idleAction, wave: mixer.clipAction(clips.wave), happy: mixer.clipAction(clips.celebrate), thinking: mixer.clipAction(clips.think) };
  const face = model.userData.face;
  const clock = new THREE.Clock(); let raf = 0; let disposed = false; let blinkAt = 2.4 + Math.random() * 2.5; let blink = 0; let speaking = false; let lastMood = 'idle';
  const resize = () => { if (disposed) return; const w = Math.max(1, host.clientWidth), h = Math.max(1, host.clientHeight); renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); };
  const resizeObserver = new ResizeObserver(resize); resizeObserver.observe(host);
  const frame = () => {
    if (disposed) return;
    raf = requestAnimationFrame(frame);
    const dt = Math.min(clock.getDelta(), .04); mixer.update(dt);
    blinkAt -= dt;
    if (blinkAt <= 0 && blink <= 0) blink = .16;
    if (blink > 0) { blink -= dt; const s = Math.max(.08, Math.abs(blink - .08) / .08); face.eyes.forEach(eye => eye.scale.y = .145 * s); }
    else { face.eyes.forEach(eye => eye.scale.y += (.145 - eye.scale.y) * Math.min(1, dt * 18)); if (blinkAt <= -.16) blinkAt = 2.6 + Math.random() * 3.2; }
    const talk = speaking ? (.5 + .5 * Math.sin(performance.now() * .022)) : 0;
    face.mouth.scale.y += ((.65 + talk * 1.9) * (speaking ? 1 : .65) - face.mouth.scale.y) * Math.min(1, dt * 18);
    renderer.render(scene, camera);
  };
  frame();
  const playMood = mood => {
    const target = actions[mood] || actions.idle;
    if (target === actions.idle) {
      Object.entries(actions).forEach(([key, action]) => { if (key !== 'idle' && action.isRunning()) action.fadeOut(.22); });
      if (!actions.idle.isRunning()) actions.idle.reset().fadeIn(.25).play();
      return;
    }
    actions.idle.fadeOut(.16); target.reset().setLoop(THREE.LoopOnce, 1); target.clampWhenFinished = false; target.fadeIn(.18).play();
    mixer.addEventListener('finished', function onFinished(event) { if (event.action !== target) return; mixer.removeEventListener('finished', onFinished); actions.idle.reset().fadeIn(.24).play(); });
  };
  const api = {
    setMood(mood) { lastMood = mood; playMood(mood === 'happy' ? 'happy' : mood === 'thinking' ? 'thinking' : 'idle'); },
    speak(active) { speaking = Boolean(active); if (active) playMood('wave'); else if (lastMood === 'idle') playMood('idle'); },
    wave() { lastMood = 'wave'; playMood('wave'); },
    destroy() { if (disposed) return; disposed = true; cancelAnimationFrame(raf); resizeObserver.disconnect(); removalObserver.disconnect(); mixer.stopAllAction(); renderer.dispose(); scene.traverse(obj => { if (obj.isMesh) { obj.geometry.dispose(); if (Array.isArray(obj.material)) obj.material.forEach(m => m.dispose()); else obj.material.dispose(); } }); instances.delete(host); }
  };
  const removalObserver = new MutationObserver(() => { if (!host.isConnected) api.destroy(); });
  removalObserver.observe(document.body, { childList: true, subtree: true });
  instances.set(host, api); host.dataset.duri3d = 'ready'; host.setAttribute('aria-label', 'DURI animated 3D character');
  return api;
}
