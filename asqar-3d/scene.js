// ASQAR Residence — 3D scene. Day/night, selectable floors with a pop-out floor plate,
// Alatau ridge, park, distant city bokeh, cinematic intro and a film pass.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

export const FLOORS = 18;
const FH = 0.34, TW = 2.4, TD = 1.5;
const AMBER = new THREE.Color(0xf2b45a);
const C = (h) => new THREE.Color(h);
const lerpC = (a, b, t, out) => out.copy(a).lerp(b, t);

export function initScene(canvas, { onHover, onPick, reduced, mobile, flatsOf }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, mobile ? 1.5 : 1.75));
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = !mobile; renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0x141c2b, 20, 52);
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 220);

  const PAL = {
    night: { top: C(0x0b1220), mid: C(0x2a3550), low: C(0xc98a5a), fog: C(0x141c2b), r1: C(0x232e45), r2: C(0x1b2436), ground: C(0x1a2230), hemi: .55, sun: 1.6, sunC: C(0xffc89a) },
    day: { top: C(0x2f6fc2), mid: C(0x86bdf0), low: C(0xeef4f8), fog: C(0xcfe1f1), r1: C(0x9fb4cf), r2: C(0x7d95b5), ground: C(0x6b7a5c), hemi: 1.15, sun: 2.6, sunC: C(0xfff1de) },
  };
  let night = 1, nightGoal = 1;

  const skyU = { top: { value: PAL.night.top.clone() }, mid: { value: PAL.night.mid.clone() }, low: { value: PAL.night.low.clone() } };
  const sky = new THREE.Mesh(new THREE.SphereGeometry(100, 32, 16), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false, uniforms: skyU,
    vertexShader: 'varying vec3 vp;void main(){vp=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `uniform vec3 top,mid,low;varying vec3 vp;void main(){float h=vp.y;
      vec3 c=mix(low,mid,smoothstep(-.02,.16,h));c=mix(c,top,smoothstep(.16,.62,h));gl_FragColor=vec4(c,1.);}`
  }));
  scene.add(sky);

  const starG = new THREE.BufferGeometry(); const sp = [];
  for (let i = 0; i < 600; i++) { const a = Math.random() * Math.PI * 2, e = .12 + Math.random() * 1.2; sp.push(Math.cos(a) * Math.cos(e) * 95, Math.sin(e) * 95, Math.sin(a) * Math.cos(e) * 95); }
  starG.setAttribute('position', new THREE.Float32BufferAttribute(sp, 3));
  const stars = new THREE.Points(starG, new THREE.PointsMaterial({ color: 0xdfe8ff, size: .35, transparent: true, opacity: .8, fog: false, depthWrite: false }));
  scene.add(stars);

  /* Alatau ridge with snow caps (higher to the south) */
  const ridgeMats = [];
  function ridge(R, H, seed, snow) {
    const pts = [], N = 160;
    for (let i = 0; i <= N; i++) { const a = i / N * Math.PI * 2; const fz = Math.max(0, Math.sin(a + 1.2));
      const h = H * (0.32 + 0.5 * fz + 0.25 * Math.sin(a * 5 + seed) * fz + 0.12 * Math.sin(a * 13 + seed * 2) + 0.06 * Math.sin(a * 31 + seed));
      pts.push([Math.cos(a) * R, Math.max(0.5, h), Math.sin(a) * R]); }
    const pos = [], col = [];
    for (let i = 0; i < N; i++) { const [x0, h0, z0] = pts[i], [x1, h1, z1] = pts[i + 1];
      [[x0, -1, z0], [x1, -1, z1], [x1, h1, z1], [x0, -1, z0], [x1, h1, z1], [x0, h0, z0]].forEach(([x, y, z]) => { pos.push(x, y, z); const s = snow && y > H * .6 ? 1.8 : 1; col.push(s, s, s); }); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    const m = new THREE.MeshBasicMaterial({ vertexColors: true, fog: false }); ridgeMats.push(m); scene.add(new THREE.Mesh(g, m));
  }
  ridge(70, 11, 1.3, true); ridge(56, 6.5, 2.1, false);

  const hemi = new THREE.HemisphereLight(0x8fa4c8, 0x2a2018, PAL.night.hemi); scene.add(hemi);
  const sun = new THREE.DirectionalLight(PAL.night.sunC, PAL.night.sun); sun.position.set(-9, 7, -6); scene.add(sun);
  sun.castShadow = !mobile; sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 10, bottom: -4, near: 1, far: 40 }); sun.shadow.bias = -.0005;
  const fill = new THREE.DirectionalLight(0x6f86c0, .5); fill.position.set(8, 5, 8); scene.add(fill);

  const groundMat = new THREE.MeshStandardMaterial({ color: PAL.night.ground, roughness: .95 });
  const ground = new THREE.Mesh(new THREE.CircleGeometry(48, 64), groundMat); ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);
  const plaza = new THREE.Mesh(new THREE.BoxGeometry(9.5, .04, 7.5), new THREE.MeshStandardMaterial({ color: 0x343d4b, roughness: .8 })); plaza.position.set(.4, .02, .6); plaza.receiveShadow = true; scene.add(plaza);
  const lawn = new THREE.Mesh(new THREE.BoxGeometry(4.2, .06, 2.4), new THREE.MeshStandardMaterial({ color: 0x2c5a3a, roughness: 1 })); lawn.position.set(-1.2, .03, 2.7); lawn.receiveShadow = true; scene.add(lawn);
  const pool = new THREE.Mesh(new THREE.BoxGeometry(1.6, .05, .8), new THREE.MeshStandardMaterial({ color: 0x2d7fa6, roughness: .05, metalness: .3, emissive: 0x0a3550, emissiveIntensity: .6 })); pool.position.set(1.9, .045, 2.6); scene.add(pool);

  let rs = 7; const rnd = () => (rs = (rs * 16807) % 2147483647) / 2147483647;
  const treeN = 34, m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), v = new THREE.Vector3(), s3 = new THREE.Vector3();
  const trunk = new THREE.InstancedMesh(new THREE.CylinderGeometry(.03, .04, .3, 6), new THREE.MeshStandardMaterial({ color: 0x3a2c22 }), treeN);
  const crown = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.26, 0), new THREE.MeshStandardMaterial({ color: 0x2f5a3c, roughness: .9, flatShading: true }), treeN);
  for (let i = 0; i < treeN; i++) {
    let x, z; do { x = (rnd() - .5) * 12; z = (rnd() - .5) * 10 + .5; } while ((Math.abs(x + .2) < 2.3 && Math.abs(z) < 1.35) || (x > 1.6 && x < 4.4 && z > -1.6 && z < 1.4) || (x < -1.5 && x > -3.8 && z > -2 && z < 1) || (x > 1 && x < 2.8 && z > 2.1 && z < 3.1));
    const sc = .7 + rnd() * .6;
    m4.compose(v.set(x, .15 * sc, z), q.identity(), s3.set(sc, sc, sc)); trunk.setMatrixAt(i, m4);
    m4.compose(v.set(x, .42 * sc, z), q.setFromEuler(new THREE.Euler(0, rnd() * 6, 0)), s3.set(sc, sc * 1.15, sc)); crown.setMatrixAt(i, m4);
  }
  crown.castShadow = trunk.castShadow = !mobile; scene.add(trunk, crown);

  const lampMat = new THREE.MeshBasicMaterial({ color: 0xffd9a0, toneMapped: false }); const LAMP = C(0xffd9a0);
  for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; const L = new THREE.Mesh(new THREE.SphereGeometry(.035, 8, 6), lampMat); L.position.set(Math.cos(a) * 4.8 + .4, .5, Math.sin(a) * 3.8 + .6); scene.add(L);
    const p = new THREE.Mesh(new THREE.CylinderGeometry(.008, .008, .5, 4), new THREE.MeshStandardMaterial({ color: 0x0e131b })); p.position.set(L.position.x, .25, L.position.z); scene.add(p); }

  const cityG = new THREE.BufferGeometry(); const cp = [], cc = [];
  for (let i = 0; i < 1400; i++) { const a = Math.random() * Math.PI * 2, R = 14 + Math.pow(Math.random(), .6) * 26; const c = Math.random() < .7 ? C(0xffc27a) : C(0xbcd4ff);
    cp.push(Math.cos(a) * R, .05 + Math.random() * (Math.random() < .12 ? 1.6 : .25), Math.sin(a) * R); cc.push(c.r, c.g, c.b); }
  cityG.setAttribute('position', new THREE.Float32BufferAttribute(cp, 3)); cityG.setAttribute('color', new THREE.Float32BufferAttribute(cc, 3));
  const city = new THREE.Points(cityG, new THREE.PointsMaterial({ size: .09, vertexColors: true, transparent: true, opacity: .9, depthWrite: false, toneMapped: false }));
  scene.add(city);

  const fillerMat = new THREE.MeshStandardMaterial({ color: 0x2a3343, roughness: .9 });
  for (let i = 0; i < 40; i++) { const a = rnd() * Math.PI * 2, R = 9 + rnd() * 10; const h = .3 + rnd() * 1.4;
    const b = new THREE.Mesh(new THREE.BoxGeometry(.6 + rnd() * .8, h, .6 + rnd() * .8), fillerMat); b.position.set(Math.cos(a) * R, h / 2, Math.sin(a) * R); b.rotation.y = rnd(); scene.add(b); }

  const concrete = new THREE.MeshStandardMaterial({ color: 0xded5c6, roughness: .78 });
  const darkCon = new THREE.MeshStandardMaterial({ color: 0x8f877b, roughness: .8 });
  const glassMat = new THREE.MeshStandardMaterial({ color: 0x1d2a3c, roughness: .1, metalness: .7, envMapIntensity: 1.2 });
  const winGeo = new THREE.PlaneGeometry(1, 1);
  const DARKWIN = C(0x18243a), DAYWIN = C(0x7d9cc0);

  function block({ x, z, w, d, floors }) {
    const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g);
    const H0 = FH * 1.3;
    const gf = new THREE.Mesh(new THREE.BoxGeometry(w, H0, d), glassMat); gf.position.y = H0 / 2; g.add(gf);
    const core = new THREE.Mesh(new THREE.BoxGeometry(w * .985, floors * FH, d * .985), glassMat); core.position.y = H0 + floors * FH / 2; g.add(core);
    for (let f = 0; f <= floors; f++) { const sl = new THREE.Mesh(new THREE.BoxGeometry(w + .06, .045, d + .06), concrete); sl.position.y = H0 + f * FH; g.add(sl); }
    const finN = Math.round(w / .3), finD = Math.round(d / .3);
    for (let i = 0; i <= finN; i++) { const fx = -w / 2 + i * w / finN; [d / 2 + .02, -d / 2 - .02].forEach(fz => { const fin = new THREE.Mesh(new THREE.BoxGeometry(.024, floors * FH, .045), i % 4 === 0 ? darkCon : concrete); fin.position.set(fx, H0 + floors * FH / 2, fz); g.add(fin); }); }
    for (let i = 0; i <= finD; i++) { const fz = -d / 2 + i * d / finD; [w / 2 + .02, -w / 2 - .02].forEach(fx => { const fin = new THREE.Mesh(new THREE.BoxGeometry(.045, floors * FH, .024), concrete); fin.position.set(fx, H0 + floors * FH / 2, fz); g.add(fin); }); }
    const roof = new THREE.Mesh(new THREE.BoxGeometry(w * .5, .22, d * .5), darkCon); roof.position.y = H0 + floors * FH + .11; g.add(roof);
    const crownL = new THREE.Mesh(new THREE.BoxGeometry(w + .08, .03, d + .08), new THREE.MeshBasicMaterial({ color: 0xffe0a8, toneMapped: false })); crownL.position.y = H0 + floors * FH + .02; g.add(crownL);
    const n = (2 * finN + 2 * finD) * floors;
    const win = new THREE.InstancedMesh(winGeo, new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false }), n); const base = []; let k = 0;
    const put = (px, py, pz, ry, sw) => { m4.compose(v.set(px, py, pz), q.setFromEuler(new THREE.Euler(0, ry, 0)), s3.set(sw, FH * .62, 1)); win.setMatrixAt(k, m4); base.push({ lit: rnd() < .27, k: .55 + rnd() * .6 }); k++; };
    for (let f = 0; f < floors; f++) { const py = H0 + f * FH + FH / 2;
      for (let i = 0; i < finN; i++) { const px = -w / 2 + (i + .5) * w / finN; put(px, py, d / 2 + .002, 0, w / finN * .78); put(px, py, -d / 2 - .002, Math.PI, w / finN * .78); }
      for (let i = 0; i < finD; i++) { const pz = -d / 2 + (i + .5) * d / finD; put(w / 2 + .002, py, pz, Math.PI / 2, d / finD * .78); put(-w / 2 - .002, py, pz, -Math.PI / 2, d / finD * .78); } }
    g.add(win);
    g.traverse(o => { if (o.isMesh && o !== win) { o.castShadow = !mobile; o.receiveShadow = !mobile; } });
    return { g, H0, floors, w, d, win, base, crownL };
  }
  const tower = block({ x: 0, z: 0, w: TW, d: TD, floors: FLOORS });
  const side = block({ x: 2.9, z: -.2, w: 1.5, d: 1.5, floors: 9 });
  const side2 = block({ x: -2.6, z: -.6, w: 1.3, d: 1.9, floors: 12 });
  const BLOCKS = [tower, side, side2];
  const tmpC = new THREE.Color();
  function paintWindows(B) { B.base.forEach((b, i) => { if (b.lit) tmpC.copy(DAYWIN).lerp(AMBER.clone().multiplyScalar(b.k), night); else lerpC(DAYWIN, DARKWIN, night, tmpC); B.win.setColorAt(i, tmpC); }); B.win.instanceColor.needsUpdate = true; }
  BLOCKS.forEach(paintWindows);

  /* floor picking */
  const pickers = [], pickMat = new THREE.MeshBasicMaterial({ visible: false });
  for (let f = 0; f < FLOORS; f++) { const p = new THREE.Mesh(new THREE.BoxGeometry(TW + .12, FH * .98, TD + .12), pickMat); p.position.y = tower.H0 + f * FH + FH / 2; p.userData.floor = f + 2; tower.g.add(p); pickers.push(p); }
  const hl = new THREE.Mesh(new THREE.BoxGeometry(TW + .14, FH * .96, TD + .14), new THREE.MeshBasicMaterial({ color: 0xf2b45a, transparent: true, opacity: 0, depthWrite: false, toneMapped: false }));
  hl.renderOrder = 5; tower.g.add(hl);
  const hlEdges = new THREE.LineSegments(new THREE.EdgesGeometry(hl.geometry), new THREE.LineBasicMaterial({ color: 0xffe3b0, transparent: true, opacity: 0, toneMapped: false })); hl.add(hlEdges);
  let hoverFloor = null, selFloor = null, hlTarget = 0, hlOp = 0;
  function setHL(f) { if (f == null) { hlTarget = 0; return; } hl.position.y = tower.H0 + (f - 2) * FH + FH / 2; hlTarget = 1; }

  /* pop-out floor plate */
  const plateCv = document.createElement('canvas'); plateCv.width = 1024; plateCv.height = 640;
  const plateTex = new THREE.CanvasTexture(plateCv); plateTex.colorSpace = THREE.SRGBColorSpace; plateTex.anisotropy = 8;
  const plate = new THREE.Group(); tower.g.add(plate); plate.visible = false;
  const slabMat = new THREE.MeshStandardMaterial({ color: 0xe9e2d6, roughness: .7 });
  const topMat = new THREE.MeshBasicMaterial({ map: plateTex, toneMapped: false });
  plate.add(new THREE.Mesh(new THREE.BoxGeometry(TW, .08, TD), [slabMat, slabMat, topMat, slabMat, slabMat, slabMat]));
  const glow = new THREE.Mesh(new THREE.PlaneGeometry(TW * 1.25, TD * 1.35), new THREE.MeshBasicMaterial({ color: 0xf2b45a, transparent: true, opacity: 0, depthWrite: false, toneMapped: false, side: THREE.DoubleSide }));
  glow.rotation.x = -Math.PI / 2; glow.position.y = -.06; plate.add(glow);
  function drawPlate(f) {
    const g = plateCv.getContext('2d'), W = 1024, H = 640; g.fillStyle = '#121a27'; g.fillRect(0, 0, W, H);
    const fl = flatsOf ? flatsOf(f) : []; const n = fl.length || 6, cols = 3, pad = 26, cw = (W - pad * 2) / cols, ch = (H - pad * 2) / 2;
    g.lineWidth = 6; g.textAlign = 'center';
    for (let i = 0; i < n; i++) { const x = pad + (i % cols) * cw, y = pad + Math.floor(i / cols) * ch, fx = fl[i] || {};
      g.fillStyle = fx.sold ? '#2a3343' : 'rgba(242,180,90,.22)'; g.fillRect(x + 6, y + 6, cw - 12, ch - 12);
      g.strokeStyle = fx.sold ? '#5b6577' : '#f2b45a'; g.strokeRect(x + 6, y + 6, cw - 12, ch - 12);
      g.fillStyle = fx.sold ? '#7d8796' : '#ffe1ad'; g.font = '600 72px Commissioner, sans-serif'; g.fillText(fx.r ? fx.r + '' : '', x + cw / 2, y + ch / 2 + 4);
      g.font = '500 36px Commissioner, sans-serif'; g.fillText(fx.a ? fx.a + ' m²' : '', x + cw / 2, y + ch / 2 + 56); }
    plateTex.needsUpdate = true;
  }
  let plateT = 0, plateGoal = 0;

  const pm = new THREE.PMREMGenerator(renderer); const envScene = new THREE.Scene(); envScene.add(sky.clone());
  scene.environment = pm.fromScene(envScene, .02).texture;

  let composer = null, bloom = null, film = null;
  if (!mobile && !reduced) {
    composer = new EffectComposer(renderer); composer.addPass(new RenderPass(scene, camera));
    bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), .55, .5, .82); composer.addPass(bloom);
    film = new ShaderPass({ uniforms: { tDiffuse: { value: null }, uT: { value: 0 } },
      vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `uniform sampler2D tDiffuse;uniform float uT;varying vec2 vUv;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233))+uT)*43758.5453);}
        void main(){vec2 d=vUv-.5;float r=dot(d,d);vec3 c=texture2D(tDiffuse,vUv).rgb;c*=1.-.28*smoothstep(.1,.6,r);c+=(h(vUv*1000.)-.5)*.022;gl_FragColor=vec4(c,1.);}` });
    composer.addPass(film); composer.addPass(new OutputPass());
  }

  /* camera rig — starts far for a fly-in intro */
  const rig = { yaw: -1.6, pitch: .55, dist: mobile ? 50 : 42, ty: 6, tx: 0, oy: mobile ? .22 : 0, auto: !reduced };
  const goal = { ...rig };
  let cine = null;
  function applyCam() {
    if (cine) { camera.position.set(...cine.pos); camera.lookAt(...cine.at); }
    else { camera.position.set(rig.tx + Math.sin(rig.yaw) * Math.cos(rig.pitch) * rig.dist, rig.ty + Math.sin(rig.pitch) * rig.dist, Math.cos(rig.yaw) * Math.cos(rig.pitch) * rig.dist); camera.lookAt(rig.tx, rig.ty, 0); }
    const W = canvas.clientWidth, H = canvas.clientHeight, oy = cine ? (cine.oy || 0) : rig.oy;
    if (oy) camera.setViewOffset(W, H, 0, H * oy, W, H); else camera.clearViewOffset();
  }

  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(); let interactive = false, drag = null; const par = { x: 0 };
  function pickAt(e) { const r = canvas.getBoundingClientRect(); ndc.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(ndc, camera); const h = ray.intersectObjects(pickers)[0]; return h ? h.object.userData.floor : null; }
  addEventListener('pointermove', e => { par.x = e.clientX / innerWidth - .5; });
  canvas.addEventListener('pointermove', e => {
    if (drag) { const dx = e.clientX - drag.x; drag.x = e.clientX; goal.yaw -= dx * .006; drag.moved += Math.abs(dx); return; }
    if (!interactive) return; const f = pickAt(e);
    if (f !== hoverFloor) { hoverFloor = f; canvas.style.cursor = f ? 'pointer' : 'grab'; setHL(f ?? selFloor); onHover && onHover(f); }
  });
  canvas.addEventListener('pointerdown', e => { drag = { x: e.clientX, moved: 0 }; rig.auto = false; });
  addEventListener('pointerup', e => { if (drag && drag.moved < 6 && interactive) { const f = pickAt(e); if (f) { api.select(f); onPick && onPick(f); } } drag = null; });
  canvas.addEventListener('pointerleave', () => { if (!interactive) return; hoverFloor = null; setHL(selFloor); onHover && onHover(null); });

  function resize() { const w = canvas.clientWidth, h = canvas.clientHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); composer && composer.setSize(w, h); }
  new ResizeObserver(resize).observe(canvas); resize();

  const clock = new THREE.Clock(); let twT = 0, lastNight = -1, parX = 0;
  function frame() {
    const dt = Math.min(clock.getDelta(), .05), t = clock.elapsedTime;
    night += (nightGoal - night) * (1 - Math.pow(.12, dt));
    if (Math.abs(nightGoal - night) < .002) night = nightGoal;
    if (Math.abs(night - lastNight) > .001) {
      const N = PAL.night, D = PAL.day, k = night;
      skyU.top.value.copy(D.top).lerp(N.top, k); skyU.mid.value.copy(D.mid).lerp(N.mid, k); skyU.low.value.copy(D.low).lerp(N.low, k);
      scene.fog.color.copy(D.fog).lerp(N.fog, k); scene.fog.near = 30 - 10 * k; scene.fog.far = 95 - 43 * k; ridgeMats[0].color.copy(D.r1).lerp(N.r1, k); ridgeMats[1].color.copy(D.r2).lerp(N.r2, k);
      groundMat.color.copy(D.ground).lerp(N.ground, k); hemi.intensity = D.hemi + (N.hemi - D.hemi) * k; sun.intensity = D.sun + (N.sun - D.sun) * k; sun.color.copy(D.sunC).lerp(N.sunC, k);
      sun.position.set(-9 + (1 - k) * 4, 7 + (1 - k) * 7, -6 + (1 - k) * 10);
      stars.material.opacity = .8 * k; city.material.opacity = .9 * k; lampMat.color.copy(LAMP).multiplyScalar(.35 + .65 * k);
      BLOCKS.forEach(B => { paintWindows(B); B.crownL.material.color.copy(C(0x9aa3b2)).lerp(C(0xffe0a8), k); });
      if (bloom) bloom.strength = .12 + .43 * k; renderer.toneMappingExposure = 1.3 - .25 * k;
      lastNight = night;
    }
    if (rig.auto && !cine) goal.yaw += dt * .05;
    const kk = 1 - Math.pow(.02, dt);
    for (const key of ['yaw', 'pitch', 'dist', 'ty', 'tx', 'oy']) rig[key] += (goal[key] - rig[key]) * kk;
    parX += ((reduced || drag) ? 0 : par.x * .08 - parX) * .05;
    const ry = rig.yaw; rig.yaw += parX; applyCam(); rig.yaw = ry;
    hlOp += (hlTarget - hlOp) * (1 - Math.pow(.001, dt));
    hl.material.opacity = hlOp * (.22 + .06 * Math.sin(t * 4)); hlEdges.material.opacity = hlOp * .9;
    plateT += (plateGoal - plateT) * (1 - Math.pow(.004, dt));
    if (plateT > .01 && selFloor) { plate.visible = true; const e = plateT; plate.position.z = (TD / 2 + .1) * 0 + e * 1.7; plate.position.y = tower.H0 + (selFloor - 2) * FH + FH / 2 + e * .3; plate.rotation.x = e * .55; glow.material.opacity = e * .3; }
    else plate.visible = false;
    twT += dt; if (twT > .4 && !reduced && night > .9) { twT = 0; for (const B of BLOCKS) { const i = Math.floor(Math.random() * B.base.length); const b = B.base[i]; b.lit = !b.lit; B.win.setColorAt(i, b.lit ? AMBER.clone().multiplyScalar(b.k) : DARKWIN); B.win.instanceColor.needsUpdate = true; } }
    if (film) film.uniforms.uT.value = t % 10;
    composer ? composer.render() : renderer.render(scene, camera);
    requestAnimationFrame(frame);
  }
  applyCam(); requestAnimationFrame(frame);

  const api = {
    view(name) {
      const P = {
        hero: { pitch: .2, dist: mobile ? 28 : 15, ty: 3.4, tx: mobile ? 0 : -3.4, oy: mobile ? .22 : 0 },
        pick: { pitch: .14, dist: mobile ? 20 : 13, ty: 3.6, tx: mobile ? 0 : 2.4, oy: mobile ? .25 : 0 },
      }[name];
      if (name === 'pick') { const y = goal.yaw % (Math.PI * 2); goal.yaw = goal.yaw - y + (-.35); rig.auto = false; } else if (!reduced) rig.auto = true;
      Object.assign(goal, P); interactive = name === 'pick'; canvas.style.cursor = interactive ? 'grab' : '';
      if (!interactive) { hoverFloor = null; setHL(null); plateGoal = 0; } else { setHL(selFloor); if (selFloor) plateGoal = 1; }
    },
    select(f) { const changed = f !== selFloor; selFloor = f; setHL(f); if (changed) { drawPlate(f); plateT = Math.min(plateT, .2); } if (interactive || cine) plateGoal = 1; },
    hidePlate() { plateGoal = 0; },
    hl(f) { setHL(f); },
    nightNow(v) { nightGoal = night = v; lastNight = -1; },
    setNight(on) { nightGoal = on ? 1 : 0; },
    isNight() { return nightGoal === 1; },
    spin(d) { goal.yaw += d; rig.auto = false; },
    cinema(c) { cine = c; },
    instant() { Object.assign(rig, goal); },
    _goal: goal,
  };
  return api;
}
