// ÄSEM — procedural 3D jewellery: ring, earrings, pendant necklace, tennis bracelet and a velvet set box.
// Shared metal + gem materials, brilliant-cut gems with dispersion, sparkles, drag-to-rotate, offscreen thumbnails.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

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
// metal multiplier, stone multiplier, extra ₸, size range, engraving
export const TYPES = {
  ring: { m: 1, s: 1, x: 0, size: [15, 21], eng: true },
  earrings: { m: 1.15, s: 1, x: 0, size: null, eng: false },
  pendant: { m: 1.4, s: 1, x: 120000, size: null, eng: false },
  bracelet: { m: 2.6, s: .85, x: 0, size: [16, 19], eng: false },
  set: { m: 3.55, s: 1, x: 120000, disc: .88, size: [15, 21], eng: false },
};
export function priceOf(s) {
  const T = TYPES[s.type || 'ring'];
  const p = METALS[s.metal].price * T.m + STONES[s.stone].price * s.ct * T.s + T.x;
  return p * (T.disc || 1) + (T.eng && s.eng ? 15000 : 0);
}

export function initRing(canvas, { mobile, reduced, bg = 0x0b1513 }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, preserveDrawingBuffer: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, mobile ? 1.75 : 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.1; renderer.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene(); scene.background = new THREE.Color(bg);
  const camera = new THREE.PerspectiveCamera(30, 1, .1, 200);
  const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), .03).texture;
  scene.environmentIntensity = 1.15;

  const glowTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'); const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128);
    gr.addColorStop(0, 'rgba(217,178,124,.38)'); gr.addColorStop(.45, 'rgba(47,107,87,.16)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, 256, 256); return new THREE.CanvasTexture(c); })();
  const glow = new THREE.Mesh(new THREE.PlaneGeometry(9, 9), new THREE.MeshBasicMaterial({ map: glowTex, transparent: true, depthWrite: false })); glow.position.z = -3; scene.add(glow);
  const key = new THREE.SpotLight(0xffffff, 60, 40, .5, .6); key.position.set(3, 5, 6); scene.add(key);
  const rim = new THREE.PointLight(0xffe2b8, 18, 30); rim.position.set(-4, 2, -3); scene.add(rim);

  const root = new THREE.Group(); scene.add(root);
  const holder = new THREE.Group(); root.add(holder);

  /* shared materials */
  const metal = new THREE.MeshPhysicalMaterial({ color: METALS.gold.c, metalness: 1, roughness: .16, clearcoat: .6, clearcoatRoughness: .08, envMapIntensity: 1.3 });
  const gemMat = new THREE.MeshPhysicalMaterial({ color: 0xffffff, metalness: 0, roughness: 0, transmission: 1, thickness: .9, ior: 2.42, dispersion: 6, specularIntensity: 1, envMapIntensity: 2.4, attenuationColor: new THREE.Color(0xffffff), attenuationDistance: 1, flatShading: true });
  const smallGem = new THREE.MeshPhysicalMaterial({ color: 0xffffff, metalness: 0, roughness: .02, clearcoat: 1, clearcoatRoughness: 0, envMapIntensity: 3.2, iridescence: 1, iridescenceIOR: 1.8, specularIntensity: 1, flatShading: true });
  const gp = [new THREE.Vector2(0, -.36), new THREE.Vector2(.08, -.25), new THREE.Vector2(.3, -.02), new THREE.Vector2(.32, 0), new THREE.Vector2(.32, .025), new THREE.Vector2(.22, .13), new THREE.Vector2(.17, .155), new THREE.Vector2(0, .155)];
  const gemGeo = new THREE.LatheGeometry(gp, 16).toNonIndexed(); gemGeo.computeVertexNormals();

  /* a setting: basket + prongs + gem, table along +Y */
  const heads = []; // {h, k} — gem scale = cbrt(ct*k)*.92
  function makeHead(n = 6) {
    const g = new THREE.Group();
    const b1 = new THREE.Mesh(new THREE.TorusGeometry(.2, .018, 12, 48), metal); b1.rotation.x = Math.PI / 2; b1.position.y = .1; g.add(b1);
    const b2 = new THREE.Mesh(new THREE.TorusGeometry(.13, .016, 12, 48), metal); b2.rotation.x = Math.PI / 2; b2.position.y = -.02; g.add(b2);
    const gem = new THREE.Mesh(gemGeo, gemMat); g.add(gem);
    const prongs = new THREE.Group(); g.add(prongs);
    return { g, gem, set(s) {
      gem.scale.setScalar(s); gem.position.y = .3 + .18 * (s - 1) + .06; prongs.clear();
      for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2 + Math.PI / n; const top = new THREE.Vector3(Math.cos(a) * .315 * s, gem.position.y + .07 * s, Math.sin(a) * .315 * s), bot = new THREE.Vector3(Math.cos(a) * .15, -.05, Math.sin(a) * .15);
        const p = new THREE.Mesh(new THREE.CapsuleGeometry(.024, top.distanceTo(bot), 4, 10), metal); p.position.copy(top).add(bot).multiplyScalar(.5); p.lookAt(top); p.rotateX(Math.PI / 2); prongs.add(p);
        const t = new THREE.Mesh(new THREE.SphereGeometry(.032, 12, 10), metal); t.position.copy(top); prongs.add(t); }
    } };
  }
  const reg = (h, k) => { heads.push({ h, k }); return h; };

  /* ---------- ring ---------- */
  const R = 1, T = .15, Wd = .3;
  const prof = [];
  for (let i = 0; i <= 24; i++) { const a = -Math.PI / 2 + i / 24 * Math.PI; prof.push(new THREE.Vector2(R + T * .35 + Math.cos(a) * T * .65, Math.sin(a) * Wd / 2)); }
  prof.push(new THREE.Vector2(R, Wd / 2 * .96)); prof.push(new THREE.Vector2(R - .012, 0)); prof.push(new THREE.Vector2(R, -Wd / 2 * .96)); prof.push(prof[0].clone());
  const bandG = new THREE.LatheGeometry(prof, 220); bandG.rotateX(Math.PI / 2);
  const engCv = document.createElement('canvas'); engCv.width = 2048; engCv.height = 128;
  const engTex = new THREE.CanvasTexture(engCv); engTex.colorSpace = THREE.SRGBColorSpace; engTex.anisotropy = 8;
  const engMat = new THREE.MeshBasicMaterial({ map: engTex, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 });
  function makeRing(k, engrave) {
    const g = new THREE.Group(); g.add(new THREE.Mesh(bandG, metal));
    if (engrave) { const eg = new THREE.CylinderGeometry(R + T + .0015, R + T + .0015, Wd * .5, 220, 1, true, Math.PI * .62, Math.PI * .76); eg.rotateX(Math.PI / 2); const e = new THREE.Mesh(eg, engMat); e.renderOrder = 2; g.add(e); }
    const h = reg(makeHead(6), k); h.g.position.y = R + T * .7; g.add(h.g);
    return g;
  }
  function drawEng(txt) {
    const g = engCv.getContext('2d'); g.clearRect(0, 0, 2048, 128); if (txt) {
      g.save(); g.translate(2048, 0); g.scale(-1, 1); g.font = 'italic 76px Prata, Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillStyle = 'rgba(40,24,8,.75)'; g.fillText(txt, 1024, 66); g.fillStyle = 'rgba(255,240,210,.35)'; g.fillText(txt, 1024, 62); g.restore(); }
    engTex.needsUpdate = true;
  }

  /* ---------- earrings: hook + small stud + links + main drop, facing +Z ---------- */
  const hookCurve = new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, .35, -.04), new THREE.Vector3(0, .52, -.22), new THREE.Vector3(0, .4, -.45), new THREE.Vector3(0, .08, -.5)]);
  const hookG = new THREE.TubeGeometry(hookCurve, 40, .02, 8, false);
  function makeEarring(k) {
    const g = new THREE.Group();
    const hook = new THREE.Mesh(hookG, metal); hook.position.y = .9; g.add(hook);
    const top = reg(makeHead(4), k * .18); top.g.rotation.x = Math.PI / 2; top.g.position.set(0, .86, 0); top.g.scale.setScalar(.6); g.add(top.g);
    const l1 = new THREE.Mesh(new THREE.TorusGeometry(.07, .016, 10, 28), metal); l1.position.set(0, .66, -.02); l1.rotation.y = Math.PI / 2; g.add(l1);
    const l2 = new THREE.Mesh(new THREE.TorusGeometry(.07, .016, 10, 28), metal); l2.position.set(0, .54, -.02); g.add(l2);
    const bail = new THREE.Mesh(new THREE.TorusGeometry(.06, .018, 10, 24), metal); bail.position.set(0, .43, -.02); bail.rotation.y = Math.PI / 2; g.add(bail);
    const main = reg(makeHead(6), k); main.g.rotation.x = Math.PI / 2; main.g.position.set(0, .1, -.04); g.add(main.g);
    return g;
  }
  function makeEarrings(k) { const g = new THREE.Group(); const a = makeEarring(k / 2), b = makeEarring(k / 2); a.position.x = -.72; b.position.x = .72; a.rotation.y = .25; b.rotation.y = -.25; g.add(a, b); g.position.y = -.3; return g; }

  /* ---------- pendant: link chain + bail + halo pendant ---------- */
  const linkG = new THREE.TorusGeometry(.034, .009, 6, 14);
  function makeChain(curve, count) {
    const m = new THREE.InstancedMesh(linkG, metal, count); const o = new THREE.Object3D(), t = new THREE.Vector3();
    for (let i = 0; i < count; i++) { const u = i / (count - 1); curve.getPointAt(u, o.position); curve.getTangentAt(u, t); o.lookAt(o.position.clone().add(t)); o.rotateY(Math.PI / 2); o.rotateX(i % 2 ? Math.PI / 2 : 0); o.updateMatrix(); m.setMatrixAt(i, o.matrix); }
    return m;
  }
  function makePendant(k, chainLen = 1) {
    const g = new THREE.Group();
    const L = 2.3 * chainLen, W = 1.25 * chainLen;
    const half = s => new THREE.CatmullRomCurve3([new THREE.Vector3(0, .62, 0), new THREE.Vector3(s * .25, .85, -.05), new THREE.Vector3(s * W * .75, .62 + L * .55, -.2), new THREE.Vector3(s * W, .62 + L, -.35)]);
    g.add(makeChain(half(-1), Math.round(70 * chainLen)), makeChain(half(1), Math.round(70 * chainLen)));
    const bail = new THREE.Mesh(new THREE.TorusGeometry(.08, .022, 10, 28), metal); bail.position.set(0, .56, 0); bail.rotation.y = Math.PI / 2; g.add(bail);
    const head = reg(makeHead(6), k); head.g.rotation.x = Math.PI / 2; g.add(head.g);
    const frame = new THREE.Mesh(new THREE.TorusGeometry(.5, .05, 12, 64), metal); g.add(frame);
    const halo = new THREE.InstancedMesh(gemGeo, smallGem, 16), o = new THREE.Object3D();
    for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; o.position.set(Math.cos(a) * .5, Math.sin(a) * .5, .05); o.rotation.set(Math.PI / 2, 0, 0); o.scale.setScalar(.15); o.updateMatrix(); halo.setMatrixAt(i, o.matrix); }
    g.add(halo);
    return g;
  }

  /* ---------- tennis bracelet: 40 cups with stones, circle in XZ ---------- */
  function makeBracelet(k) {
    const g = new THREE.Group(), N = 40, Rb = 1.25;
    const cups = new THREE.InstancedMesh(new THREE.CylinderGeometry(.09, .07, .09, 16), metal, N);
    const stones = new THREE.InstancedMesh(gemGeo, smallGem, N);
    const links = new THREE.InstancedMesh(new THREE.BoxGeometry(.06, .035, .05), metal, N);
    g.userData.br = { cups, stones, N, Rb, k };
    g.add(cups, stones, links);
    const o = new THREE.Object3D();
    for (let i = 0; i < N; i++) { const a = (i + .5) / N * Math.PI * 2; o.position.set(Math.cos(a) * Rb, -.02, Math.sin(a) * Rb); o.rotation.set(0, -a, 0); o.updateMatrix(); links.setMatrixAt(i, o.matrix); }
    const clasp = new THREE.Mesh(new RoundedBoxGeometry(.12, .1, .3, 2, .03), metal); clasp.position.set(Rb, -.01, 0); g.add(clasp);
    return g;
  }
  function setBracelet(g, ct) {
    const { cups, stones, N, Rb, k } = g.userData.br; const s = Math.min(.29, .26 * Math.cbrt(ct * k)); const o = new THREE.Object3D();
    for (let i = 0; i < N; i++) { const a = i / N * Math.PI * 2, hide = i === 0;
      o.position.set(Math.cos(a) * Rb, 0, Math.sin(a) * Rb); o.rotation.set(0, -a, 0); const sc = hide ? 0 : s / .26; o.scale.set(sc, 1, sc); o.updateMatrix(); cups.setMatrixAt(i, o.matrix);
      o.position.y = .05 + .36 * s; o.scale.setScalar(hide ? 0 : s); o.updateMatrix(); stones.setMatrixAt(i, o.matrix); }
    cups.instanceMatrix.needsUpdate = stones.instanceMatrix.needsUpdate = true;
  }

  /* ---------- velvet set box (ring + earrings + pendant) ---------- */
  const velvet = new THREE.MeshPhysicalMaterial({ color: 0x0f3a2e, roughness: .95, sheen: 1, sheenColor: new THREE.Color(0x4f9a7e), sheenRoughness: .5 });
  const insert = new THREE.MeshPhysicalMaterial({ color: 0x1d4a3d, roughness: 1, sheen: 1, sheenColor: new THREE.Color(0x8fc4ad), sheenRoughness: .4 });
  const satin = new THREE.MeshPhysicalMaterial({ color: 0xe9dcc4, roughness: .35, sheen: .6, sheenColor: new THREE.Color(0xffffff) });
  const trim = new THREE.MeshPhysicalMaterial({ color: 0xd9b27c, metalness: 1, roughness: .25 });
  const boxLid = new THREE.Group();
  function makeBox() {
    const g = new THREE.Group(), BW = 3.4, BD = 2.1, BH = .62;
    const base = new THREE.Mesh(new RoundedBoxGeometry(BW, BH, BD, 4, .1), velvet); base.position.y = -BH / 2; g.add(base);
    const ins = new THREE.Mesh(new RoundedBoxGeometry(BW - .2, .06, BD - .2, 2, .03), insert); ins.position.y = .005; g.add(ins);
    const tr = new THREE.Mesh(new THREE.BoxGeometry(BW + .01, .025, .025), trim); tr.position.set(0, -.12, BD / 2 + .005); g.add(tr);
    boxLid.position.set(0, 0, -BD / 2); g.add(boxLid);
    const lid = new THREE.Mesh(new RoundedBoxGeometry(BW, .5, BD, 4, .1), velvet); lid.position.set(0, .25, BD / 2); boxLid.add(lid);
    const lining = new THREE.Mesh(new THREE.PlaneGeometry(BW - .24, BD - .24), satin); lining.rotation.x = Math.PI / 2; lining.position.set(0, -.004, BD / 2); boxLid.add(lining);
    const logoCv = document.createElement('canvas'); logoCv.width = 512; logoCv.height = 160; const lg = logoCv.getContext('2d');
    lg.fillStyle = 'rgba(150,110,60,.95)'; lg.font = '84px Prata, Georgia, serif'; lg.textAlign = 'center'; lg.textBaseline = 'middle';
    if ('letterSpacing' in lg) lg.letterSpacing = '22px'; lg.fillText('ÄSEM', 268, 84);
    const lt = new THREE.CanvasTexture(logoCv); lt.colorSpace = THREE.SRGBColorSpace;
    const logo = new THREE.Mesh(new THREE.PlaneGeometry(1.2, .375), new THREE.MeshBasicMaterial({ map: lt, transparent: true })); logo.rotation.x = Math.PI / 2; logo.position.set(0, -.008, BD / 2); boxLid.add(logo);
    const slot = new THREE.Mesh(new THREE.CylinderGeometry(.13, .13, .7, 24), insert); slot.rotation.z = Math.PI / 2; slot.position.set(-1.05, .06, .1); g.add(slot);
    const r = makeRing(.4, false); r.scale.setScalar(.4); r.position.set(-1.05, .5, .1); r.rotation.y = .35; g.add(r);
    const e = makeEarrings(.25); e.scale.setScalar(.38); e.position.set(.05, .1, .2); e.rotation.x = -Math.PI / 2 + .05; g.add(e);
    const p = makePendant(.35, .42); p.scale.setScalar(.5); p.position.set(1.08, .1, .25); p.rotation.x = -Math.PI / 2 + .08; g.add(p);
    g.position.y = -.1;
    return g;
  }

  /* ---------- items ---------- */
  const items = {
    ring: { g: makeRing(1, true), fit: 1.45, cy: .22 },
    earrings: { g: makeEarrings(1), fit: 1.3, cy: .1 },
    pendant: { g: makePendant(1), fit: 1.55, cy: .75 },
    bracelet: { g: makeBracelet(1), fit: 1.75, cy: .0, rx: .55 },
    set: { g: makeBox(), fit: 2.75, cy: .3, rx: .6 },
  };
  for (const [k, it] of Object.entries(items)) { it.g.visible = false; it.k = k; holder.add(it.g); }
  for (const it of Object.values(items)) { it.gems = []; it.g.traverse(o => { if (o.isMesh && !o.isInstancedMesh && o.material === gemMat) it.gems.push(o); }); }
  // bracelet: sparkles come from a few stone positions (instanced)
  const brPts = []; for (let i = 3; i < 40; i += 6) { const a = i / 40 * Math.PI * 2; const o = new THREE.Object3D(); o.position.set(Math.cos(a) * 1.25, .15, Math.sin(a) * 1.25); items.bracelet.g.add(o); brPts.push(o); }
  items.bracelet.gems = brPts;

  /* sparkles (world space) */
  const spTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'); const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.2, 'rgba(255,250,235,.6)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
    g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = 2; g.beginPath(); g.moveTo(32, 2); g.lineTo(32, 62); g.moveTo(2, 32); g.lineTo(62, 32); g.stroke(); return new THREE.CanvasTexture(c); })();
  const sparks = []; for (let i = 0; i < 8; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: spTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 })); scene.add(s); sparks.push({ s, t: Math.random() * 3, p: new THREE.Vector3(), life: 0, sz: 1 }); }
  const dustG = new THREE.BufferGeometry(); const dp = []; for (let i = 0; i < 160; i++) dp.push((Math.random() - .5) * 10, (Math.random() - .5) * 8, (Math.random() - .5) * 4 - 1);
  dustG.setAttribute('position', new THREE.Float32BufferAttribute(dp, 3));
  const dust = new THREE.Points(dustG, new THREE.PointsMaterial({ size: .025, color: 0xe8cf9e, transparent: true, opacity: .55, depthWrite: false })); scene.add(dust);

  /* state */
  const st = { type: 'ring', metal: 'gold', stone: 'diamond', ct: 1, eng: '' };
  let lidOpen = 0, lidGoal = 0;
  function apply() {
    const M = METALS[st.metal], S = STONES[st.stone], dia = st.stone === 'diamond';
    metal.color.setHex(M.c); metal.roughness = M.r;
    gemMat.color.setHex(S.c); gemMat.attenuationColor.setHex(S.att); gemMat.attenuationDistance = dia ? 10 : 1.8; gemMat.dispersion = S.disp; gemMat.ior = dia ? 2.42 : 1.77;
    gemMat.transmission = dia ? 1 : .72; gemMat.emissive.setHex(dia ? 0x000000 : S.c); gemMat.emissiveIntensity = dia ? 0 : .22;
    const sc = new THREE.Color(S.c); smallGem.color.copy(dia ? new THREE.Color(0xdfe6ee) : sc.clone().multiplyScalar(.6)); smallGem.iridescence = dia ? 1 : .35; smallGem.emissive.copy(dia ? new THREE.Color(0x222833) : sc.clone().multiplyScalar(.25));
    for (const { h, k } of heads) h.set(Math.cbrt(st.ct * k) * .92);
    setBracelet(items.bracelet.g, st.ct);
    for (const it of Object.values(items)) it.g.visible = it.k === st.type;
    drawEng(st.type === 'ring' ? st.eng : '');
    lidGoal = st.type === 'set' ? 1 : 0;
  }
  apply();

  /* camera + interaction; views are framed for the ring and rescaled per item */
  const view = { x: 0, y: .25, z: 7.2, tx: 0, ty: .2, rotY: 0, rotX: .35, spin: !reduced };
  const goal = { ...view };
  let drag = null, velY = 0, scrollRot = 0, interactive = false, vname = 'hero';
  canvas.addEventListener('pointerdown', e => { if (!interactive) return; drag = { x: e.clientX, y: e.clientY }; canvas.setPointerCapture(e.pointerId); canvas.style.cursor = 'grabbing'; });
  canvas.addEventListener('pointermove', e => { if (!drag) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y; drag.x = e.clientX; drag.y = e.clientY; velY = dx * .008; goal.rotY += dx * .008; goal.rotX = Math.max(-.6, Math.min(1.2, goal.rotX + dy * .006)); });
  canvas.addEventListener('pointerup', () => { drag = null; canvas.style.cursor = interactive ? 'grab' : ''; });
  const BASE = {
    hero: () => mobile ? { x: 0, y: -1.2, z: 16.8, tx: 0, ty: -1.6, rotX: .35 } : { x: -1.55, y: .3, z: 7.4, tx: -1.55, ty: .25, rotX: .35 },
    conf: () => mobile ? { x: 0, y: -1.1, z: 16, tx: 0, ty: -1.5, rotX: .42 } : { x: 1.3, y: .35, z: 7.6, tx: 1.3, ty: .3, rotX: .42 },
  };
  function framed(name) {
    const V = BASE[name](), it = items[st.type], s = it.fit / 1.45;
    return { x: V.x * s, z: V.z * s, tx: V.tx * s, y: it.cy + (V.y - .22) * s, ty: it.cy + (V.ty - .22) * s, rotX: it.rx ?? V.rotX };
  }

  function resize() { const w = canvas.clientWidth, h = canvas.clientHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); }
  new ResizeObserver(resize).observe(canvas); resize();

  const clock = new THREE.Clock(); const wp = new THREE.Vector3(), ws = new THREE.Vector3();
  let running = true;
  function frame() {
    requestAnimationFrame(frame); if (!running) return;
    const dt = Math.min(clock.getDelta(), .05), t = clock.elapsedTime;
    const box = st.type === 'set';
    if (goal.spin && !drag) goal.rotY += dt * (box ? .5 : .32) + velY * .9; velY *= .92;
    const k = 1 - Math.pow(.015, dt);
    for (const key of ['x', 'y', 'z', 'tx', 'ty', 'rotX']) view[key] += (goal[key] - view[key]) * k;
    const ry = box && !drag && goal.spin ? Math.sin(goal.rotY) * .42 : goal.rotY + scrollRot;
    view.rotY += (ry - view.rotY) * (1 - Math.pow(.005, dt));
    holder.rotation.set(view.rotX, view.rotY, 0);
    lidOpen += (lidGoal - lidOpen) * (1 - Math.pow(.06, dt)); boxLid.rotation.x = -lidOpen * 1.92;
    root.position.y = reduced ? 0 : Math.sin(t * .9) * .04;
    camera.position.set(view.x, view.y, view.z); camera.lookAt(view.tx, view.ty, 0);
    const it = items[st.type]; glow.position.set(view.tx, view.ty, -3); glow.scale.setScalar(it.fit / 1.45);
    for (const sp of sparks) { sp.t -= dt; if (sp.t < 0 && it.gems.length) { sp.t = 1.2 + Math.random() * 2.2; const g = it.gems[(Math.random() * it.gems.length) | 0]; g.getWorldPosition(wp); g.getWorldScale(ws); const r = .25 * Math.max(.3, ws.x); sp.p.set(wp.x + (Math.random() - .5) * r, wp.y + (Math.random() - .3) * r, wp.z + .12); sp.life = 0; sp.sz = Math.max(.45, Math.min(1.2, ws.x * 1.1)); }
      sp.life += dt; const o = Math.max(0, Math.sin(Math.min(1, sp.life / .5) * Math.PI)); sp.s.position.copy(sp.p); sp.s.material.opacity = reduced ? 0 : o * (st.stone === 'diamond' ? 1 : .6); sp.s.scale.setScalar((.12 + .22 * o) * sp.sz); sp.s.material.rotation = sp.life * 2; }
    dust.rotation.y = t * .02;
    renderer.render(scene, camera);
  }
  requestAnimationFrame(frame);

  return {
    set(p) { const tChanged = p.type && p.type !== st.type; Object.assign(st, p); apply(); if (tChanged) { Object.assign(goal, framed(vname)); if (st.type === 'set') lidOpen = 0; } },
    get state() { return { ...st }; },
    view(name) { vname = name; Object.assign(goal, framed(name)); interactive = name === 'conf'; canvas.style.cursor = interactive ? 'grab' : ''; },
    scroll(p) { scrollRot = p * Math.PI * 1.2; },
    pause(v) { running = !v; },
    spin(on) { goal.spin = on; },
    rotTo(y, x) { goal.rotY = y; if (x != null) goal.rotX = x; },
    cine(c) { Object.assign(goal, c); Object.assign(view, c); },
    thumb(p, w = 600, h = 600) {
      const save = { ...st }, size = renderer.getSize(new THREE.Vector2()), cam = camera.clone(), rx = holder.rotation.clone(), py = root.position.y, lo = lidOpen;
      Object.assign(st, p); apply(); renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
      const it = items[st.type], s = it.fit / 1.45 * (w / h > 1.2 ? .82 : 1);
      camera.position.set(0, it.cy + .8 * s, 5.6 * s); camera.lookAt(0, it.cy + .2 * s, 0); holder.rotation.set(it.rx ?? .38, p.ry ?? .6, 0); root.position.y = 0; glow.position.set(0, it.cy, -3); glow.scale.setScalar(it.fit / 1.45);
      boxLid.rotation.x = st.type === 'set' ? -1.92 : 0;
      sparks.forEach(x => x.s.material.opacity = 0);
      renderer.render(scene, camera); const url = canvas.toDataURL('image/jpeg', .88);
      Object.assign(st, save); apply(); renderer.setSize(size.x, size.y, false); camera.copy(cam); camera.aspect = size.x / size.y; camera.updateProjectionMatrix(); holder.rotation.copy(rx); root.position.y = py; lidOpen = lo;
      return url;
    },
  };
}
