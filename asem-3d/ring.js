// ÄSEM — procedural 3D ring: lathe band, brilliant-cut gem with dispersion, prongs,
// engraving decal, sparkles, drag-to-rotate, presets and offscreen thumbnails.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

export const METALS = {
  gold: { c: 0xf0c56a, r: .16, price: 280000 },
  white: { c: 0xe4e6ea, r: .12, price: 310000 },
  rose: { c: 0xf0ae92, r: .16, price: 290000 },
  plat: { c: 0xc9cdd2, r: .2, price: 460000 },
};
export const STONES = {
  diamond: { c: 0xffffff, att: 0xffffff, disp: 6, price: 1250000 },
  emerald: { c: 0x2fc27b, att: 0x0b7a45, disp: .8, price: 480000 },
  sapphire: { c: 0x4d7dff, att: 0x1236a8, disp: 1, price: 540000 },
  ruby: { c: 0xff5a7a, att: 0xa3102e, disp: 1, price: 620000 },
};

export function initRing(canvas, { mobile, reduced, bg = 0x0b1513 }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, preserveDrawingBuffer: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, mobile ? 1.75 : 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.1; renderer.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene(); scene.background = new THREE.Color(bg);
  const camera = new THREE.PerspectiveCamera(30, 1, .1, 100);
  const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), .03).texture;
  scene.environmentIntensity = 1.15;

  // soft radial glow behind ring
  const glowTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'); const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128);
    gr.addColorStop(0, 'rgba(217,178,124,.38)'); gr.addColorStop(.45, 'rgba(47,107,87,.16)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, 256, 256); return new THREE.CanvasTexture(c); })();
  const glow = new THREE.Mesh(new THREE.PlaneGeometry(9, 9), new THREE.MeshBasicMaterial({ map: glowTex, transparent: true, depthWrite: false })); glow.position.z = -3; scene.add(glow);

  const key = new THREE.SpotLight(0xffffff, 60, 30, .5, .6); key.position.set(3, 5, 6); scene.add(key);
  const rim = new THREE.PointLight(0xffe2b8, 18, 20); rim.position.set(-4, 2, -3); scene.add(rim);

  const root = new THREE.Group(); scene.add(root);
  const ring = new THREE.Group(); root.add(ring);

  /* band: D-profile lathe, axis -> Z */
  const R = 1, T = .15, Wd = .3;
  const prof = [];
  for (let i = 0; i <= 24; i++) { const a = -Math.PI / 2 + i / 24 * Math.PI; prof.push(new THREE.Vector2(R + T * .35 + Math.cos(a) * T * .65, Math.sin(a) * Wd / 2)); }
  prof.push(new THREE.Vector2(R, Wd / 2 * .96)); prof.push(new THREE.Vector2(R - .012, 0)); prof.push(new THREE.Vector2(R, -Wd / 2 * .96)); prof.push(prof[0].clone());
  const bandG = new THREE.LatheGeometry(prof, 220); bandG.rotateX(Math.PI / 2);
  const metal = new THREE.MeshPhysicalMaterial({ color: METALS.gold.c, metalness: 1, roughness: .16, clearcoat: .6, clearcoatRoughness: .08, envMapIntensity: 1.3 });
  const band = new THREE.Mesh(bandG, metal); ring.add(band);

  /* engraving decal on the outer surface */
  const engCv = document.createElement('canvas'); engCv.width = 2048; engCv.height = 128;
  const engTex = new THREE.CanvasTexture(engCv); engTex.colorSpace = THREE.SRGBColorSpace; engTex.anisotropy = 8;
  const engMat = new THREE.MeshBasicMaterial({ map: engTex, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 });
  const engG = new THREE.CylinderGeometry(R + T + .0015, R + T + .0015, Wd * .5, 220, 1, true, Math.PI * .62, Math.PI * .76); engG.rotateX(Math.PI / 2);
  const eng = new THREE.Mesh(engG, engMat); eng.renderOrder = 2; ring.add(eng);
  function drawEng(txt) {
    const g = engCv.getContext('2d'); g.clearRect(0, 0, 2048, 128); if (!txt) { engTex.needsUpdate = true; return; }
    g.save(); g.translate(2048, 0); g.scale(-1, 1); g.font = 'italic 76px Prata, Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = 'rgba(40,24,8,.75)'; g.fillText(txt, 1024, 66); g.fillStyle = 'rgba(255,240,210,.35)'; g.fillText(txt, 1024, 62); g.restore(); engTex.needsUpdate = true;
  }

  /* head: basket + prongs + gem at +Y */
  const head = new THREE.Group(); head.position.y = R + T * .7; ring.add(head);
  const basket = new THREE.Mesh(new THREE.TorusGeometry(.2, .018, 12, 48), metal); basket.rotation.x = Math.PI / 2; basket.position.y = .1; head.add(basket);
  const basket2 = new THREE.Mesh(new THREE.TorusGeometry(.13, .016, 12, 48), metal); basket2.rotation.x = Math.PI / 2; basket2.position.y = -.02; head.add(basket2);
  // gem: brilliant profile (table, crown, girdle, pavilion)
  const gp = [new THREE.Vector2(0, -.36), new THREE.Vector2(.08, -.25), new THREE.Vector2(.3, -.02), new THREE.Vector2(.32, 0), new THREE.Vector2(.32, .025), new THREE.Vector2(.22, .13), new THREE.Vector2(.17, .155), new THREE.Vector2(0, .155)];
  const gemG = new THREE.LatheGeometry(gp, 16); const gemGeo = gemG.toNonIndexed(); gemGeo.computeVertexNormals();
  const gemMat = new THREE.MeshPhysicalMaterial({ color: 0xffffff, metalness: 0, roughness: 0, transmission: 1, thickness: .9, ior: 2.42, dispersion: 6, specularIntensity: 1, envMapIntensity: 2.4, attenuationColor: new THREE.Color(0xffffff), attenuationDistance: 1, flatShading: true });
  const gem = new THREE.Mesh(gemGeo, gemMat); gem.position.y = .34; head.add(gem);
  const prongs = new THREE.Group(); head.add(prongs);
  function buildProngs(scale) {
    prongs.clear(); const n = 6;
    for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2 + Math.PI / 6; const top = new THREE.Vector3(Math.cos(a) * .315 * scale, .34 + .07 * scale, Math.sin(a) * .315 * scale); const bot = new THREE.Vector3(Math.cos(a) * .15, -.05, Math.sin(a) * .15);
      const len = top.distanceTo(bot); const p = new THREE.Mesh(new THREE.CapsuleGeometry(.024, len, 4, 10), metal); p.position.copy(top).add(bot).multiplyScalar(.5); p.lookAt(top); p.rotateX(Math.PI / 2); prongs.add(p);
      const tip = new THREE.Mesh(new THREE.SphereGeometry(.032, 12, 10), metal); tip.position.copy(top); prongs.add(tip); }
  }
  function setCarat(ct) { const s = Math.cbrt(ct) * .92; gem.scale.setScalar(s); gem.position.y = .3 + .36 * (s - 1) * .5 + .06; buildProngs(s); }

  /* sparkles */
  const spTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'); const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.2, 'rgba(255,250,235,.6)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
    g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = 2; g.beginPath(); g.moveTo(32, 2); g.lineTo(32, 62); g.moveTo(2, 32); g.lineTo(62, 32); g.stroke(); return new THREE.CanvasTexture(c); })();
  const sparks = []; for (let i = 0; i < 7; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: spTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 })); s.scale.setScalar(.25); head.add(s); sparks.push({ s, t: Math.random() * 3, p: new THREE.Vector3() }); }
  // ambient dust
  const dustG = new THREE.BufferGeometry(); const dp = []; for (let i = 0; i < 160; i++) dp.push((Math.random() - .5) * 8, (Math.random() - .5) * 6, (Math.random() - .5) * 4 - 1);
  dustG.setAttribute('position', new THREE.Float32BufferAttribute(dp, 3));
  const dust = new THREE.Points(dustG, new THREE.PointsMaterial({ size: .025, color: 0xe8cf9e, transparent: true, opacity: .55, depthWrite: false })); scene.add(dust);

  /* state */
  const st = { metal: 'gold', stone: 'diamond', ct: 1, eng: '' };
  function apply() {
    const M = METALS[st.metal], S = STONES[st.stone];
    metal.color.setHex(M.c); metal.roughness = M.r;
    gemMat.color.setHex(S.c); gemMat.attenuationColor.setHex(S.att); const dia = st.stone === 'diamond'; gemMat.attenuationDistance = dia ? 10 : 1.8; gemMat.dispersion = S.disp; gemMat.ior = dia ? 2.42 : 1.77;
    gemMat.transmission = dia ? 1 : .72; gemMat.emissive.setHex(dia ? 0x000000 : S.c); gemMat.emissiveIntensity = dia ? 0 : .22;
    setCarat(st.ct); drawEng(st.eng);
  }
  apply();

  /* camera + interaction */
  const view = { x: 0, y: .25, z: 7.2, tx: 0, ty: .2, rotY: 0, rotX: .35, spin: !reduced };
  const goal = { ...view };
  let drag = null, velY = 0, scrollRot = 0;
  canvas.addEventListener('pointerdown', e => { if (!interactive) return; drag = { x: e.clientX, y: e.clientY }; canvas.setPointerCapture(e.pointerId); canvas.style.cursor = 'grabbing'; });
  canvas.addEventListener('pointermove', e => { if (!drag) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y; drag.x = e.clientX; drag.y = e.clientY; velY = dx * .008; goal.rotY += dx * .008; goal.rotX = Math.max(-.6, Math.min(1.1, goal.rotX + dy * .006)); });
  canvas.addEventListener('pointerup', () => { drag = null; canvas.style.cursor = interactive ? 'grab' : ''; });
  let interactive = false;

  function resize() { const w = canvas.clientWidth, h = canvas.clientHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); }
  new ResizeObserver(resize).observe(canvas); resize();

  const clock = new THREE.Clock(); const tmp = new THREE.Vector3();
  let running = true;
  function frame() {
    requestAnimationFrame(frame); if (!running) return;
    const dt = Math.min(clock.getDelta(), .05), t = clock.elapsedTime;
    if (goal.spin && !drag) goal.rotY += dt * .32 + velY * .9; velY *= .92;
    const k = 1 - Math.pow(.015, dt);
    for (const key of ['x', 'y', 'z', 'tx', 'ty', 'rotX']) view[key] += (goal[key] - view[key]) * k;
    view.rotY += (goal.rotY + scrollRot - view.rotY) * (1 - Math.pow(.005, dt));
    ring.rotation.set(view.rotX, view.rotY, 0);
    root.position.y = reduced ? 0 : Math.sin(t * .9) * .04;
    camera.position.set(view.x, view.y, view.z); camera.lookAt(view.tx, view.ty, 0);
    glow.position.set(view.tx, view.ty, -3);
    // sparkles near the gem
    for (const sp of sparks) { sp.t -= dt; if (sp.t < 0) { sp.t = 1.2 + Math.random() * 2.2; const a = Math.random() * Math.PI * 2, rr = Math.random() * .28 * gem.scale.x; sp.p.set(Math.cos(a) * rr, gem.position.y + (Math.random() * .25 - .05) * gem.scale.x, Math.sin(a) * rr); sp.life = 0; }
      sp.life = (sp.life || 0) + dt; const o = Math.max(0, Math.sin(Math.min(1, sp.life / .5) * Math.PI)); sp.s.position.copy(sp.p); sp.s.material.opacity = reduced ? 0 : o * (st.stone === 'diamond' ? 1 : .6); sp.s.scale.setScalar(.12 + .22 * o); sp.s.material.rotation = sp.life * 2; }
    dust.rotation.y = t * .02;
    renderer.render(scene, camera);
  }
  requestAnimationFrame(frame);

  return {
    set(p) { Object.assign(st, p); apply(); },
    get state() { return { ...st }; },
    view(name) {
      const V = {
        hero: mobile ? { x: 0, y: -1.2, z: 16.8, tx: 0, ty: -1.6, rotX: .35 } : { x: -1.55, y: .3, z: 7.4, tx: -1.55, ty: .25, rotX: .35 },
        conf: mobile ? { x: 0, y: -1.1, z: 16, tx: 0, ty: -1.5, rotX: .42 } : { x: 1.3, y: .35, z: 7.6, tx: 1.3, ty: .3, rotX: .42 },
        closeup: { x: 0, y: 1.6, z: 3.4, tx: 0, ty: 1.15, rotX: .25 },
      }[name];
      Object.assign(goal, V); interactive = name === 'conf'; canvas.style.cursor = interactive ? 'grab' : '';
    },
    scroll(p) { scrollRot = p * Math.PI * 1.2; },
    pause(v) { running = !v; },
    spin(on) { goal.spin = on; },
    rotTo(y, x) { goal.rotY = y; if (x != null) goal.rotX = x; },
    cine(c) { Object.assign(goal, c); Object.assign(view, c); },
    thumb(p, w = 600, h = 600) {   // render a preset to a dataURL
      const save = { ...st }, size = renderer.getSize(new THREE.Vector2()), cam = camera.clone(), rx = ring.rotation.clone(), py = root.position.y;
      Object.assign(st, p); apply(); renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
      camera.position.set(0, 1.0, 5.6); camera.lookAt(0, .55, 0); ring.rotation.set(.38, p.ry ?? .6, 0); root.position.y = 0; glow.position.set(0, .55, -3);
      sparks.forEach(s => s.s.material.opacity = 0);
      renderer.render(scene, camera); const url = canvas.toDataURL('image/jpeg', .88);
      Object.assign(st, save); apply(); renderer.setSize(size.x, size.y, false); camera.copy(cam); camera.aspect = size.x / size.y; camera.updateProjectionMatrix(); ring.rotation.copy(rx); root.position.y = py;
      return url;
    },
  };
}
