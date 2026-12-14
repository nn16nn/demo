// KÖSHE 3D — cinematic layer: post-processing (bloom + film), chrome 3D "KÖSHE" letters that follow the pointer,
// and a verlet-simulated silk curtain with ою embroidery that the visitor pulls away to reveal the model.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { FontLoader } from 'three/addons/loaders/FontLoader.js';
import { TextGeometry } from 'three/addons/geometries/TextGeometry.js';

export function initFX({ scene, camera, renderer, canvas, MOB, RM, FEET, onReveal }) {
  const api = {};
  /* ---------- environment for chrome ---------- */
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), .04).texture;

  /* ---------- post-processing ---------- */
  const usePost = !MOB() && !RM;
  let composer = null, bloom = null, film = null;
  if (usePost) {
    composer = new EffectComposer(renderer);
    composer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.5));
    composer.addPass(new RenderPass(scene, camera));
    bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), .32, .45, 1.02); composer.addPass(bloom);
    film = new ShaderPass({
      uniforms: { tDiffuse: { value: null }, uTime: { value: 0 }, uVig: { value: .22 }, uGrain: { value: .028 }, uCA: { value: .0016 } },
      vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `uniform sampler2D tDiffuse;uniform float uTime,uVig,uGrain,uCA;varying vec2 vUv;
        float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233))+uTime)*43758.5453);}
        void main(){vec2 d=vUv-.5;float r=dot(d,d);
          vec3 c=vec3(texture2D(tDiffuse,vUv-d*uCA*r*8.).r,texture2D(tDiffuse,vUv).g,texture2D(tDiffuse,vUv+d*uCA*r*8.).b);
          c*=1.-uVig*smoothstep(.12,.55,r);c+=(h(vUv*vec2(1920.,1080.))-.5)*uGrain;gl_FragColor=vec4(c,1.);}`
    });
    composer.addPass(film);
    composer.addPass(new OutputPass());
  }
  api.render = now => { if (composer) { film.uniforms.uTime.value = (now % 10000) / 1000; composer.render(); } else renderer.render(scene, camera); };
  api.resize = (w, h) => { if (composer) { composer.setSize(w, h); bloom.setSize(w, h); } };

  /* ---------- chrome letters that turn to the pointer ---------- */
  const letters = [], word = new THREE.Group(); word.position.set(0, 1.5, -1.6); scene.add(word);
  const chrome = new THREE.MeshPhysicalMaterial({ color: 0xe7e4dd, metalness: 1, roughness: .16, clearcoat: 1, clearcoatRoughness: .08, envMap: envTex, envMapIntensity: .9 });
  const green = new THREE.MeshPhysicalMaterial({ color: 0x1f4d3a, metalness: .6, roughness: .3, clearcoat: 1, envMap: envTex, envMapIntensity: 1 });
  new FontLoader().load('vendor/onest-800.typeface.json', font => {
    const size = MOB() ? .46 : .58, gap = size * .06; let x = 0; const geos = [];
    [...'KÖSHE'].forEach(ch => {
      const g = new TextGeometry(ch, { font, size, depth: size * .26, curveSegments: 8, bevelEnabled: true, bevelThickness: size * .03, bevelSize: size * .018, bevelSegments: 4 });
      g.computeBoundingBox(); const b = g.boundingBox, w = b.max.x - b.min.x;
      g.translate(-(b.min.x + w / 2), -(b.min.y + (b.max.y - b.min.y) / 2), -(b.max.z - b.min.z) / 2);
      geos.push({ g, w }); });
    const total = geos.reduce((a, o) => a + o.w, 0) + gap * (geos.length - 1);
    geos.forEach(({ g, w }, i) => {
      const m = new THREE.Mesh(g, i === 1 ? green : chrome); m.position.x = x - total / 2 + w / 2; x += w + gap;
      m.userData = { rx: 0, ry: 0, ph: i * .9, bx: m.position.x }; word.add(m); letters.push(m);
    });
    if (!RM) letters.forEach((m, i) => { m.scale.setScalar(.001); const s = { v: 0 }; (window.gsap ? window.gsap.to(s, { v: 1, duration: 1.1, delay: .6 + i * .09, ease: 'back.out(1.8)', onUpdate: () => m.scale.setScalar(Math.max(.001, s.v)) }) : m.scale.setScalar(1)); });
  });
  const ptr = new THREE.Vector2(0, 0); let ptrAct = 0;
  addEventListener('pointermove', e => { ptr.set(e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight) * 2 + 1); ptrAct = performance.now(); });
  const tmp = new THREE.Vector3();
  function updLetters(dt, now) {
    const idle = now - ptrAct > 3000; const px = idle ? Math.sin(now / 1600) * .6 : ptr.x, py = idle ? Math.cos(now / 2100) * .3 : ptr.y;
    letters.forEach(m => { m.getWorldPosition(tmp).project(camera);
      const ty = RM ? 0 : Math.max(-.7, Math.min(.7, (px - tmp.x) * .9)), tx = RM ? 0 : Math.max(-.5, Math.min(.5, -(py - tmp.y) * .7));
      const k = 1 - Math.pow(.002, dt); m.userData.ry += (ty - m.userData.ry) * k; m.userData.rx += (tx - m.userData.rx) * k;
      m.rotation.set(m.userData.rx, m.userData.ry, 0); m.position.y = RM ? 0 : Math.sin(now / 1100 + m.userData.ph) * .02; });
  }

  /* ---------- silk curtain (verlet cloth) ---------- */
  const NX = 24, NY = 32, CW = 1.3, CH = 2.0, TOPY = 2.02, Z0 = .07;
  const N = (NX + 1) * (NY + 1), P = new Float32Array(N * 3), O = new Float32Array(N * 3), pin = new Uint8Array(N), rest = new Float32Array(N * 3);
  for (let y = 0; y <= NY; y++) for (let x = 0; x <= NX; x++) { const i = y * (NX + 1) + x, px = -CW / 2 + CW * x / NX, py = TOPY - CH * y / NY, pz = Z0 + Math.sin(x * .9) * .015;
    P.set([px, py, pz], i * 3); O.set([px, py, pz], i * 3); rest.set([px, py, pz], i * 3); if (y === 0) pin[i] = 1; }
  const cons = [], dx0 = CW / NX, dy0 = CH / NY;
  for (let y = 0; y <= NY; y++) for (let x = 0; x <= NX; x++) { const i = y * (NX + 1) + x; if (x < NX) cons.push(i, i + 1, dx0); if (y < NY) cons.push(i, i + NX + 1, dy0); if (x < NX && y < NY) cons.push(i, i + NX + 2, Math.hypot(dx0, dy0)); }
  const C = new Float32Array(cons);
  const geo = new THREE.BufferGeometry(); const uv = new Float32Array(N * 2), idx = [];
  for (let y = 0; y <= NY; y++) for (let x = 0; x <= NX; x++) { const i = y * (NX + 1) + x; uv[i * 2] = x / NX; uv[i * 2 + 1] = 1 - y / NY; if (x < NX && y < NY) { const a = i, b = i + 1, c = i + NX + 1, d = c + 1; idx.push(a, c, b, b, c, d); } }
  geo.setAttribute('position', new THREE.BufferAttribute(P, 3)); geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); geo.setIndex(idx); geo.computeVertexNormals();
  const silkTex = (() => {
    const c = document.createElement('canvas'); c.width = c.height = 1024; const g = c.getContext('2d');
    const gr = g.createLinearGradient(0, 0, 1024, 0); gr.addColorStop(0, '#173d2d'); gr.addColorStop(.5, '#215a41'); gr.addColorStop(1, '#173d2d'); g.fillStyle = gr; g.fillRect(0, 0, 1024, 1024);
    for (let i = 0; i < 9000; i++) { g.fillStyle = `rgba(255,255,255,${Math.random() * .025})`; g.fillRect(Math.random() * 1024, Math.random() * 1024, 1, 6); }
    const band = (y, h) => { g.fillStyle = '#c9a24a'; g.fillRect(0, y, 1024, 3); g.fillRect(0, y + h - 3, 1024, 3); g.strokeStyle = '#d8b35a'; g.lineWidth = 5; g.lineCap = 'round';
      for (let x = 40; x < 1060; x += 92) { const cy = y + h / 2; g.beginPath(); g.arc(x - 18, cy, 15, Math.PI * .1, Math.PI * 1.6); g.stroke(); g.beginPath(); g.arc(x + 18, cy, 15, Math.PI * 1.4, Math.PI * 2.9); g.stroke(); g.beginPath(); g.moveTo(x, cy + 20); g.lineTo(x, cy - 10); g.stroke(); } };
    band(930, 60); band(40, 44);
    g.fillStyle = '#d4ae55'; g.font = '800 110px Onest, Arial, sans-serif'; g.textAlign = 'center'; g.fillText('KÖSHE', 512, 540);
    g.font = '600 30px Onest, Arial, sans-serif'; g.fillStyle = 'rgba(216,179,90,.85)'; g.fillText('ТАРАЗ · 2027', 512, 600);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  })();
  const silkMat = new THREE.MeshPhysicalMaterial({ map: silkTex, side: THREE.DoubleSide, roughness: .42, metalness: 0, sheen: 1, sheenColor: new THREE.Color(0x7fd0a4), sheenRoughness: .3, clearcoat: .3, transparent: false, envMap: envTex, envMapIntensity: .8 });
  const silk = new THREE.Mesh(geo, silkMat); silk.renderOrder = 6; scene.add(silk);
  const rail = new THREE.Mesh(new THREE.CylinderGeometry(.012, .012, CW + .2, 16), new THREE.MeshPhysicalMaterial({ color: 0xc9a24a, metalness: 1, roughness: .25, envMap: envTex }));
  rail.rotation.z = Math.PI / 2; rail.position.set(0, TOPY + .01, Z0); scene.add(rail);
  let silkOn = true, revealed = false, fadeT = 0, grab = -1; const grabT = new THREE.Vector3(), grabPlane = new THREE.Plane(), ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  const hint = document.getElementById('silkHint');
  const body = (x, y, z, i) => { // keep the silk off the model (capsule body + head) and above the podium
    if (y < FEET + .012) { P[i + 1] = FEET + .012; }
    if (y > .1 && y < 1.55) { const r = y > 1.25 ? .27 : .23, d = Math.hypot(x, z); if (d < r) { const k = r / (d || 1e-4); P[i] = x * k; P[i + 2] = z * k + (d < 1e-4 ? r : 0); } }
    const hy = y - 1.66, hd = Math.hypot(x, hy, z); if (hd < .15) { const k = .15 / hd; P[i] = x * k; P[i + 1] = 1.66 + hy * k; P[i + 2] = z * k; }
  };
  function simulate(dt, now) {
    const g = -9.8 * dt * dt, wind = (Math.sin(now / 900) * .5 + .5) * .00012 * (revealed ? 4 : 1);
    for (let n = 0; n < N; n++) { if (pin[n]) continue; const i = n * 3, x = P[i], y = P[i + 1], z = P[i + 2];
      const vx = (x - O[i]) * .985, vy = (y - O[i + 1]) * .985, vz = (z - O[i + 2]) * .985;
      O[i] = x; O[i + 1] = y; O[i + 2] = z; P[i] = x + vx; P[i + 1] = y + vy + g; P[i + 2] = z + vz + wind * (1 + Math.sin(n * .37 + now / 300)); }
    if (grab >= 0) { const i = grab * 3; P[i] += (grabT.x - P[i]) * .5; P[i + 1] += (grabT.y - P[i + 1]) * .5; P[i + 2] += (grabT.z - P[i + 2]) * .5; }
    for (let it = 0; it < 10; it++) {
      for (let c = 0; c < C.length; c += 3) { const a = C[c] * 3, b = C[c + 1] * 3, L = C[c + 2];
        const dx = P[b] - P[a], dy = P[b + 1] - P[a + 1], dz = P[b + 2] - P[a + 2], d = Math.hypot(dx, dy, dz) || 1e-6, f = (d - L) / d * .5;
        const pa = pin[C[c]], pb = pin[C[c + 1]];
        if (!pa && !pb) { P[a] += dx * f; P[a + 1] += dy * f; P[a + 2] += dz * f; P[b] -= dx * f; P[b + 1] -= dy * f; P[b + 2] -= dz * f; }
        else if (!pa) { P[a] += dx * f * 2; P[a + 1] += dy * f * 2; P[a + 2] += dz * f * 2; }
        else if (!pb) { P[b] -= dx * f * 2; P[b + 1] -= dy * f * 2; P[b + 2] -= dz * f * 2; } }
      if (!revealed) for (let n = 0; n < N; n++) { if (pin[n]) continue; const i = n * 3; body(P[i], P[i + 1], P[i + 2], i); }
      else for (let n = 0; n < N; n++) { const i = n * 3; if (P[i + 1] < .012) P[i + 1] = .012; }
    }
    geo.attributes.position.needsUpdate = true; geo.computeVertexNormals();
  }
  function reveal(dir = 1) {
    if (revealed) return; revealed = true; grab = -1; if (hint) hint.classList.add('off');
    const order = [...Array(NX + 1).keys()]; if (dir > 0) order.reverse();
    order.forEach((x, k) => setTimeout(() => { pin[x] = 0; }, k * 22));
    for (let n = 0; n < N; n++) { const i = n * 3; O[i] = P[i] - dir * .02 * (0.6 + Math.random() * .4); O[i + 1] = P[i + 1] - .012; O[i + 2] = P[i + 2] - .012; }
    setTimeout(() => { fadeT = 1; }, 1900); onReveal && onReveal();
  }
  api.reveal = reveal;
  const autoT = setTimeout(() => reveal(1), RM ? 300 : 5200);
  // pointer: grab the silk
  api.down = e => {
    if (!silkOn || revealed) return false; const r = canvas.getBoundingClientRect(); ndc.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera); const hit = ray.intersectObject(silk)[0]; if (!hit) return false;
    let best = -1, bd = 1e9; for (let n = 0; n < N; n++) { const i = n * 3, d = (P[i] - hit.point.x) ** 2 + (P[i + 1] - hit.point.y) ** 2 + (P[i + 2] - hit.point.z) ** 2; if (d < bd && !pin[n]) { bd = d; best = n; } }
    grab = best; grabT.copy(hit.point); grabPlane.setFromNormalAndCoplanarPoint(camera.getWorldDirection(new THREE.Vector3()).negate(), hit.point); api.start = hit.point.clone(); clearTimeout(autoT); return true;
  };
  api.move = e => {
    if (grab < 0) { if (silkOn && !revealed) { const r = canvas.getBoundingClientRect(); ndc.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(ndc, camera); canvas.style.cursor = ray.intersectObject(silk).length ? 'grab' : ''; } return false; }
    const r = canvas.getBoundingClientRect(); ndc.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(ndc, camera); ray.ray.intersectPlane(grabPlane, grabT);
    if (api.start && grabT.distanceTo(api.start) > .55) reveal(Math.sign(grabT.x - api.start.x) || 1); return true;
  };
  api.up = () => { if (grab >= 0) { grab = -1; if (!revealed) setTimeout(() => reveal(1), 900); return true; } return false; };
  api.update = (dt, now) => {
    updLetters(dt, now);
    if (silkOn) { simulate(Math.min(dt, 1 / 40), now);
      if (fadeT > 0) { if (!silkMat.transparent) { silkMat.transparent = true; silkMat.depthWrite = false; silkMat.needsUpdate = true; } fadeT = Math.max(0, fadeT - dt * 1.4); silkMat.opacity = fadeT; rail.material.opacity = fadeT; rail.material.transparent = true;
        if (fadeT === 0) { silkOn = false; scene.remove(silk); scene.remove(rail); geo.dispose(); silkMat.dispose(); } } }
  };
  return api;
}
