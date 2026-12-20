// ASQAR Residence — 3D scene: dusk tower with lit windows, selectable floors, Karatau ridge, park.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

export const FLOORS = 18;          // residential tower floors (1 = commercial ground)
const FH = 0.34;                   // floor height
const TW = 2.4, TD = 1.5;          // tower footprint
const AMBER = new THREE.Color(0xf2b45a);

export function initScene(canvas, { onHover, onPick, reduced, mobile }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, mobile ? 1.5 : 1.75));
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = !mobile; renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0x141c2b, 18, 46);
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 200);

  /* sky dome: dusk gradient */
  const sky = new THREE.Mesh(new THREE.SphereGeometry(90, 32, 16), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: { top: { value: new THREE.Color(0x0b1220) }, mid: { value: new THREE.Color(0x2a3550) }, low: { value: new THREE.Color(0xc98a5a) } },
    vertexShader: 'varying vec3 vp;void main(){vp=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `uniform vec3 top,mid,low;varying vec3 vp;void main(){float h=vp.y;
      vec3 c=mix(low,mid,smoothstep(-.02,.16,h));c=mix(c,top,smoothstep(.16,.6,h));gl_FragColor=vec4(c,1.);}`
  }));
  scene.add(sky);

  /* Karatau ridge (low-poly silhouette) */
  const ridge = new THREE.Group(); scene.add(ridge);
  const rmat = new THREE.MeshBasicMaterial({ color: 0x1b2436, fog: false });
  const rmat2 = new THREE.MeshBasicMaterial({ color: 0x232e45, fog: false });
  [[rmat2, 62, 5.5, 1.3], [rmat, 52, 4.2, 2.1]].forEach(([m, R, H, seed]) => {
    const pts = []; const N = 120;
    for (let i = 0; i <= N; i++) { const a = i / N * Math.PI * 2; const h = H * (0.45 + 0.35 * Math.sin(a * 3 + seed) + 0.2 * Math.sin(a * 7.3 + seed * 2) + 0.12 * Math.sin(a * 17 + seed)); pts.push([Math.cos(a) * R, Math.max(0.4, h), Math.sin(a) * R]); }
    const pos = []; for (let i = 0; i < N; i++) { const [x0, h0, z0] = pts[i], [x1, h1, z1] = pts[i + 1];
      pos.push(x0, -1, z0, x1, -1, z1, x1, h1, z1, x0, -1, z0, x1, h1, z1, x0, h0, z0); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    ridge.add(new THREE.Mesh(g, m));
  });

  /* lights */
  scene.add(new THREE.HemisphereLight(0x8fa4c8, 0x2a2018, 0.55));
  const sun = new THREE.DirectionalLight(0xffc89a, 1.6); sun.position.set(-9, 6, -6); scene.add(sun);
  sun.castShadow = !mobile; sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -8, right: 8, top: 10, bottom: -4, near: 1, far: 30 });
  const fill = new THREE.DirectionalLight(0x6f86c0, 0.5); fill.position.set(8, 5, 8); scene.add(fill);

  /* ground + paths */
  const ground = new THREE.Mesh(new THREE.CircleGeometry(40, 64), new THREE.MeshStandardMaterial({ color: 0x1a2230, roughness: .95 }));
  ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);
  const plaza = new THREE.Mesh(new THREE.BoxGeometry(9, .04, 7), new THREE.MeshStandardMaterial({ color: 0x2b3443, roughness: .8 }));
  plaza.position.set(.6, .02, .6); plaza.receiveShadow = true; scene.add(plaza);
  const lawn = new THREE.Mesh(new THREE.BoxGeometry(4.2, .06, 2.4), new THREE.MeshStandardMaterial({ color: 0x23402f, roughness: 1 }));
  lawn.position.set(-1.2, .03, 2.6); lawn.receiveShadow = true; scene.add(lawn);

  /* trees (instanced) */
  const treeN = 26, trunk = new THREE.InstancedMesh(new THREE.CylinderGeometry(.03, .04, .3, 6), new THREE.MeshStandardMaterial({ color: 0x3a2c22 }), treeN);
  const crown = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.26, 0), new THREE.MeshStandardMaterial({ color: 0x2f5a3c, roughness: .9, flatShading: true }), treeN);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), v = new THREE.Vector3(), s3 = new THREE.Vector3();
  let rs = 7; const rnd = () => (rs = (rs * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < treeN; i++) {
    let x, z; do { x = (rnd() - .5) * 11; z = (rnd() - .5) * 9 + .5; } while (Math.abs(x + .2) < 2.2 && Math.abs(z) < 1.3 || (x > 1.4 && x < 4.4 && z > -1.6 && z < 1.4));
    const sc = .7 + rnd() * .6;
    m4.compose(v.set(x, .15 * sc, z), q.identity(), s3.set(sc, sc, sc)); trunk.setMatrixAt(i, m4);
    m4.compose(v.set(x, .42 * sc, z), q.setFromEuler(new THREE.Euler(0, rnd() * 6, 0)), s3.set(sc, sc * 1.15, sc)); crown.setMatrixAt(i, m4);
  }
  crown.castShadow = trunk.castShadow = !mobile; scene.add(trunk, crown);

  /* street lamps */
  const lampMat = new THREE.MeshBasicMaterial({ color: 0xffd9a0 });
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; const L = new THREE.Mesh(new THREE.SphereGeometry(.035, 8, 6), lampMat); L.position.set(Math.cos(a) * 4.6 + .6, .5, Math.sin(a) * 3.6 + .6); scene.add(L);
    const p = new THREE.Mesh(new THREE.CylinderGeometry(.008, .008, .5, 4), new THREE.MeshStandardMaterial({ color: 0x0e131b })); p.position.set(L.position.x, .25, L.position.z); scene.add(p); }

  /* building helper */
  const concrete = new THREE.MeshStandardMaterial({ color: 0xd9d0c1, roughness: .78 });
  const darkCon = new THREE.MeshStandardMaterial({ color: 0x8f877b, roughness: .8 });
  const glassMat = new THREE.MeshStandardMaterial({ color: 0x1d2a3c, roughness: .12, metalness: .6, envMapIntensity: 1 });
  const winGeo = new THREE.PlaneGeometry(1, 1);

  function block({ x, z, w, d, floors, main }) {
    const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g);
    // ground floor (commercial)
    const gf = new THREE.Mesh(new THREE.BoxGeometry(w, FH * 1.3, d), glassMat); gf.position.y = FH * .65; g.add(gf);
    const H0 = FH * 1.3;
    const core = new THREE.Mesh(new THREE.BoxGeometry(w * .985, floors * FH, d * .985), glassMat); core.position.y = H0 + floors * FH / 2; g.add(core);
    // slabs + vertical fins
    for (let f = 0; f <= floors; f++) { const sl = new THREE.Mesh(new THREE.BoxGeometry(w + .06, .045, d + .06), concrete); sl.position.y = H0 + f * FH; sl.castShadow = !mobile; g.add(sl); }
    const finN = Math.round(w / .3);
    for (let i = 0; i <= finN; i++) { const fx = -w / 2 + i * w / finN; [d / 2 + .02, -d / 2 - .02].forEach(fz => { const fin = new THREE.Mesh(new THREE.BoxGeometry(.024, floors * FH, .045), i % 4 === 0 ? darkCon : concrete); fin.position.set(fx, H0 + floors * FH / 2, fz); g.add(fin); }); }
    const finD = Math.round(d / .3);
    for (let i = 0; i <= finD; i++) { const fz = -d / 2 + i * d / finD; [w / 2 + .02, -w / 2 - .02].forEach(fx => { const fin = new THREE.Mesh(new THREE.BoxGeometry(.045, floors * FH, .024), concrete); fin.position.set(fx, H0 + floors * FH / 2, fz); g.add(fin); }); }
    // roof
    const roof = new THREE.Mesh(new THREE.BoxGeometry(w * .5, .22, d * .5), darkCon); roof.position.y = H0 + floors * FH + .11; g.add(roof);
    // windows (instanced, emissive)
    const cols = finN, colsD = finD, per = 2 * cols + 2 * colsD, n = per * floors;
    const wm = new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false });
    const win = new THREE.InstancedMesh(winGeo, wm, n); const base = []; let k = 0;
    const put = (px, py, pz, ry, sw) => { m4.compose(v.set(px, py, pz), q.setFromEuler(new THREE.Euler(0, ry, 0)), s3.set(sw, FH * .62, 1)); win.setMatrixAt(k, m4); const lit = rnd() < .27; const c = lit ? AMBER.clone().multiplyScalar(.55 + rnd() * .6) : new THREE.Color(0x18243a); win.setColorAt(k, c); base.push({ lit, c: c.clone(), f: Math.floor(py / FH) }); k++; };
    for (let f = 0; f < floors; f++) { const py = H0 + f * FH + FH / 2;
      for (let i = 0; i < cols; i++) { const px = -w / 2 + (i + .5) * w / cols; put(px, py, d / 2 + .5 * .003 + .001, 0, w / cols * .78); put(px, py, -d / 2 - .001, Math.PI, w / cols * .78); }
      for (let i = 0; i < colsD; i++) { const pz = -d / 2 + (i + .5) * d / colsD; put(w / 2 + .001, py, pz, Math.PI / 2, d / colsD * .78); put(-w / 2 - .001, py, pz, -Math.PI / 2, d / colsD * .78); } }
    win.instanceColor.needsUpdate = true; g.add(win);
    g.traverse(o => { if (o.isMesh && o !== win) { o.castShadow = !mobile; o.receiveShadow = !mobile; } });
    return { g, H0, floors, w, d, win, base };
  }

  const tower = block({ x: 0, z: 0, w: TW, d: TD, floors: FLOORS, main: true });
  const side = block({ x: 2.9, z: -.2, w: 1.5, d: 1.5, floors: 9 });
  const side2 = block({ x: -2.6, z: -.6, w: 1.3, d: 1.9, floors: 12 });

  /* floor pick volumes + highlight */
  const pickers = [];
  const pickMat = new THREE.MeshBasicMaterial({ visible: false });
  for (let f = 0; f < FLOORS; f++) { const p = new THREE.Mesh(new THREE.BoxGeometry(TW + .12, FH * .98, TD + .12), pickMat); p.position.y = tower.H0 + f * FH + FH / 2; p.userData.floor = f + 2; tower.g.add(p); pickers.push(p); }
  const hl = new THREE.Mesh(new THREE.BoxGeometry(TW + .14, FH * .96, TD + .14), new THREE.MeshBasicMaterial({ color: 0xf2b45a, transparent: true, opacity: .0, depthWrite: false, toneMapped: false }));
  hl.renderOrder = 5; tower.g.add(hl);
  const hlEdges = new THREE.LineSegments(new THREE.EdgesGeometry(hl.geometry), new THREE.LineBasicMaterial({ color: 0xffe3b0, transparent: true, opacity: 0, toneMapped: false }));
  hl.add(hlEdges);
  let hoverFloor = null, selFloor = null, hlTarget = 0, hlOp = 0;
  function setHL(floor) { if (floor == null) { hlTarget = 0; return; } hl.position.y = tower.H0 + (floor - 2) * FH + FH / 2; hlTarget = 1; }

  /* environment for glass */
  const pm = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene(); envScene.add(sky.clone()); scene.environment = pm.fromScene(envScene, .02).texture;

  /* post */
  let composer = null;
  if (!mobile && !reduced) {
    composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    composer.addPass(new UnrealBloomPass(new THREE.Vector2(256, 256), .55, .5, .82));
    composer.addPass(new OutputPass());
  }

  /* camera rig: orbit around target */
  const rig = { yaw: -.55, pitch: .2, dist: mobile ? 28 : 15, ty: mobile ? 3.4 : 3.4, tx: mobile ? 0 : -3.4, oy: mobile ? .22 : 0, auto: !reduced };
  const goal = { ...rig };
  function applyCam() {
    camera.position.set(rig.tx + Math.sin(rig.yaw) * Math.cos(rig.pitch) * rig.dist, rig.ty + Math.sin(rig.pitch) * rig.dist, Math.cos(rig.yaw) * Math.cos(rig.pitch) * rig.dist);
    camera.lookAt(rig.tx, rig.ty, 0);
    const W = canvas.clientWidth, H = canvas.clientHeight; if (rig.oy) camera.setViewOffset(W, H, 0, H * rig.oy, W, H); else camera.clearViewOffset();
  }

  /* pointer */
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(); let interactive = false, drag = null;
  function pickAt(e) { const r = canvas.getBoundingClientRect(); ndc.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(ndc, camera); const h = ray.intersectObjects(pickers)[0]; return h ? h.object.userData.floor : null; }
  canvas.addEventListener('pointermove', e => {
    if (drag) { const dx = e.clientX - drag.x; drag.x = e.clientX; goal.yaw -= dx * .006; drag.moved += Math.abs(dx); return; }
    if (!interactive) return; const f = pickAt(e);
    if (f !== hoverFloor) { hoverFloor = f; canvas.style.cursor = f ? 'pointer' : 'grab'; setHL(f ?? selFloor); onHover && onHover(f); }
  });
  canvas.addEventListener('pointerdown', e => { drag = { x: e.clientX, moved: 0 }; rig.auto = false; });
  addEventListener('pointerup', e => { if (drag && drag.moved < 6 && interactive) { const f = pickAt(e); if (f) { selFloor = f; setHL(f); onPick && onPick(f); } } drag = null; });
  canvas.addEventListener('pointerleave', () => { if (!interactive) return; hoverFloor = null; setHL(selFloor); onHover && onHover(null); });

  /* resize */
  function resize() { const w = canvas.clientWidth, h = canvas.clientHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); composer && composer.setSize(w, h); }
  new ResizeObserver(resize).observe(canvas); resize();

  /* loop */
  const clock = new THREE.Clock(); let twinkleT = 0;
  function frame() {
    const dt = Math.min(clock.getDelta(), .05), t = clock.elapsedTime;
    if (rig.auto) goal.yaw += dt * .05;
    const k = 1 - Math.pow(.02, dt);
    for (const key of ['yaw', 'pitch', 'dist', 'ty', 'tx', 'oy']) rig[key] += (goal[key] - rig[key]) * k;
    applyCam();
    hlOp += (hlTarget - hlOp) * (1 - Math.pow(.001, dt));
    hl.material.opacity = hlOp * (.28 + .06 * Math.sin(t * 4)); hlEdges.material.opacity = hlOp * .9;
    // window twinkle
    twinkleT += dt; if (twinkleT > .35 && !reduced) { twinkleT = 0; for (const B of [tower, side, side2]) { const i = Math.floor(Math.random() * B.base.length); const b = B.base[i]; b.lit = !b.lit; B.win.setColorAt(i, b.lit ? AMBER.clone().multiplyScalar(.55 + Math.random() * .6) : new THREE.Color(0x18243a)); B.win.instanceColor.needsUpdate = true; } }
    composer ? composer.render() : renderer.render(scene, camera);
    requestAnimationFrame(frame);
  }
  applyCam(); requestAnimationFrame(frame);

  return {
    view(name) {   // camera presets
      const P = {
        hero: { yaw: goal.yaw, pitch: .2, dist: mobile ? 28 : 15, ty: mobile ? 3.4 : 3.4, tx: mobile ? 0 : -3.4, oy: mobile ? .22 : 0 },
        pick: { pitch: .12, dist: mobile ? 19 : 13, ty: mobile ? 3.6 : 3.6, tx: mobile ? 0 : 2.4, oy: mobile ? .25 : 0 },
      }[name];
      if (name === 'pick') { const y = goal.yaw % (Math.PI * 2); goal.yaw = goal.yaw - y + (-.45); rig.auto = false; } else if (!reduced) rig.auto = true;
      Object.assign(goal, P); interactive = name === 'pick'; canvas.style.cursor = interactive ? 'grab' : '';
      if (!interactive) { hoverFloor = null; setHL(null); } else setHL(selFloor);
    },
    select(f) { selFloor = f; setHL(f); },
    spin(d) { goal.yaw += d; rig.auto = false; },
    _rig: goal,
  };
}
