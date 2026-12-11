// Laranjinha card machine, procedural 3D (three.js). Screen is off.
import * as THREE from '../vendor/three.module.min.js';
import { RoomEnvironment } from '../vendor/RoomEnvironment.js';
import { RoundedBoxGeometry } from '../vendor/RoundedBoxGeometry.js';

const W = 1, H = 2.86, DT = 0.6, DB = 0.3, BV = 0.06;
const ORANGE = 0xff4a00;

function rrect(x, y, w, h, r) { // THREE.Shape rounded rect, x,y = bottom-left
  const s = new THREE.Shape();
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y); return s;
}
function flat(shape, mat, z) { const m = new THREE.Mesh(new THREE.ShapeGeometry(shape, 24), mat); m.position.z = z; return m; }
function canvasTex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); draw(g, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
const FONT = '"Geist", "Helvetica Neue", Arial, sans-serif';

function build() {
  const g = new THREE.Group();
  const orange = new THREE.MeshPhysicalMaterial({ color: ORANGE, roughness: 0.5, clearcoat: 0.25, clearcoatRoughness: 0.4 });
  const black = new THREE.MeshPhysicalMaterial({ color: 0x0b0b0c, roughness: 0.35, clearcoat: 0.6, clearcoatRoughness: 0.2 });

  // body: side profile extruded across the width
  const p = new THREE.Shape(), r = 0.1;
  p.moveTo(0, r); p.lineTo(0, H - r); p.quadraticCurveTo(0, H, r, H);
  p.lineTo(DT - 0.14, H); p.quadraticCurveTo(DT, H, DT, H - 0.14);
  p.lineTo(DT, H * 0.66); p.bezierCurveTo(DT, H * 0.53, DB, H * 0.5, DB, H * 0.38);
  p.lineTo(DB, r); p.quadraticCurveTo(DB, 0, DB - r, 0); p.lineTo(r, 0); p.quadraticCurveTo(0, 0, 0, r);
  const bg = new THREE.ExtrudeGeometry(p, { depth: W - 2 * BV, bevelEnabled: true, bevelThickness: BV, bevelSize: BV, bevelSegments: 6, curveSegments: 32 });
  bg.rotateY(Math.PI / 2); bg.computeBoundingBox();
  const bb = bg.boundingBox; bg.translate(-(bb.max.x + bb.min.x) / 2, 0, 0);
  bg.computeVertexNormals();
  g.add(new THREE.Mesh(bg, orange));
  bg.computeBoundingBox();
  const zf = bg.boundingBox.max.z;            // front face
  const xs = bg.boundingBox.max.x;            // side face

  // front: screen glass (off) with bezel
  const glass = new THREE.MeshPhysicalMaterial({ color: 0x050506, roughness: 0.08, clearcoat: 1, clearcoatRoughness: 0.03, metalness: 0.1 });
  const bez = rrect(-0.455, H * 0.262, 0.91, H * 0.706, 0.09);
  g.add(flat(bez, glass, zf + 0.002));
  const disp = new THREE.MeshPhysicalMaterial({ color: 0x0d0e10, roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.05 });
  g.add(flat(rrect(-0.405, H * 0.302, 0.81, H * 0.588, 0.03), disp, zf + 0.004));
  const sheenT = canvasTex(256, 512, (c, w, h) => { const gr = c.createLinearGradient(0, 0, w, h * 0.6);
    gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.42, 'rgba(255,255,255,0)'); gr.addColorStop(0.5, 'rgba(255,255,255,.09)'); gr.addColorStop(0.62, 'rgba(255,255,255,0)'); c.fillStyle = gr; c.fillRect(0, 0, w, h); });
  const sheen = new THREE.Mesh(new THREE.PlaneGeometry(0.81, H * 0.588), new THREE.MeshBasicMaterial({ map: sheenT, transparent: true, toneMapped: false, depthWrite: false }));
  sheen.position.set(0, H * 0.302 + H * 0.294, zf + 0.006); g.add(sheen);
  const cam = new THREE.Mesh(new THREE.CircleGeometry(0.012, 20), new THREE.MeshBasicMaterial({ color: 0x1d1f24 }));
  cam.position.set(0, H * 0.935, zf + 0.005); g.add(cam);

  // keypad
  const keys = [['1', 'QZ.'], ['2', 'ABC'], ['3', 'DEF'], ['4', 'GHI'], ['5', 'JKL'], ['6', 'MNO'], ['7', 'PRS'], ['8', 'TUV'], ['9', 'WXY'], ['▤', ''], ['0', '_*'], ['#', '']];
  const cx = [-0.335, -0.12, 0.095], rowY = [0.205, 0.155, 0.105, 0.055].map(v => v * H);
  const kw = 0.185, kh = 0.115;
  const kgeo = new RoundedBoxGeometry(kw, kh, 0.05, 3, 0.022);
  keys.forEach(([n, l], i) => {
    const k = new THREE.Mesh(kgeo, black); const x = cx[i % 3], y = rowY[Math.floor(i / 3)];
    k.position.set(x, y, zf + 0.005); g.add(k);
    const t = canvasTex(256, 160, (c, w, h) => {
      c.fillStyle = '#fff'; c.textBaseline = 'middle';
      if (n === '▤') { c.fillRect(88, 62, 80, 34); c.fillStyle = '#0b0b0c'; for (let j = 0; j < 4; j++) c.fillRect(96 + j * 18, 70, 10, 6); c.fillRect(100, 84, 56, 5); return; }
      c.font = `500 92px ${FONT}`; const nw = c.measureText(n).width; const lw = l ? (c.font = `600 44px ${FONT}`, c.measureText(l).width) : 0;
      const x0 = (w - nw - (l ? lw + 10 : 0)) / 2; c.font = `500 92px ${FONT}`; c.fillText(n, x0, h / 2 + 4);
      if (l) { c.font = `600 44px ${FONT}`; c.fillText(l, x0 + nw + 10, h / 2 + 18); }
    });
    const lab = new THREE.Mesh(new THREE.PlaneGeometry(kw * 0.86, kh * 0.86), new THREE.MeshBasicMaterial({ map: t, transparent: true, toneMapped: false, opacity: 0.92 }));
    lab.position.set(x, y, zf + 0.0315); g.add(lab);
  });
  const fn = [[0xd91e18, '✕', rowY[0], kh], [0xf1b417, '‹', rowY[1], kh], [0x1f9a3c, 'O', (rowY[2] + rowY[3]) / 2, rowY[2] - rowY[3] + kh]];
  fn.forEach(([col, s, y, h]) => {
    const m = new THREE.MeshPhysicalMaterial({ color: col, roughness: 0.3, clearcoat: 0.6 });
    const k = new THREE.Mesh(new RoundedBoxGeometry(0.17, h, 0.05, 3, 0.022), m); k.position.set(0.32, y, zf + 0.005); g.add(k);
    const t = canvasTex(160, 160, (c, w, hh) => { c.fillStyle = '#fff'; c.font = `700 ${s === 'O' ? 80 : 96}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(s, w / 2, hh / 2 + 4); });
    const lab = new THREE.Mesh(new THREE.PlaneGeometry(0.1, 0.1), new THREE.MeshBasicMaterial({ map: t, transparent: true, toneMapped: false }));
    lab.position.set(0.32, y, zf + 0.0315); g.add(lab);
  });

  // sides: "laranjinha Itaú" on the printer part
  const sideT = canvasTex(1024, 256, (c, w, h) => {
    c.fillStyle = '#fff'; c.textBaseline = 'alphabetic';
    c.font = `400 150px ${FONT}`; c.fillText('laranjinha', 20, 150);
    const lw = c.measureText('laranjinha').width; c.font = `700 70px ${FONT}`; const iw = c.measureText('Itaú').width; c.fillText('Itaú', 20 + lw - iw, 225);
  });
  const sideM = new THREE.MeshBasicMaterial({ map: sideT, transparent: true, toneMapped: false, opacity: 0.95 });
  [1, -1].forEach(sg => {
    const pl = new THREE.Mesh(new THREE.PlaneGeometry(0.88, 0.22), sideM);
    pl.position.set(sg * (xs + 0.002), H * 0.79, -0.3);
    pl.rotation.set(0, sg * Math.PI / 2, Math.PI / 2 * (sg > 0 ? 1 : 1));
    if (sg < 0) pl.rotation.set(0, -Math.PI / 2, Math.PI / 2);
    g.add(pl);
  });

  // back: printer lid, paper slot, "Powered by Rede", connector, battery door, feet
  const zb = -(DT + BV), zl = -(DB + BV);
  const lid = new THREE.Mesh(new RoundedBoxGeometry(0.62, 0.5, 0.04, 3, 0.03), orange); lid.position.set(0.04, H - 0.4, zb - 0.005); g.add(lid);
  const slot = new THREE.Mesh(new RoundedBoxGeometry(0.78, 0.03, 0.02, 2, 0.008), black); slot.position.set(0, H - 0.78, zb); g.add(slot);
  const redeT = canvasTex(512, 160, (c, w, h) => { c.strokeStyle = '#fff'; c.lineWidth = 7; c.beginPath(); c.roundRect(10, 20, w - 20, h - 40, 60); c.stroke(); c.fillStyle = '#fff'; c.font = `600 62px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('Powered by Rede', w / 2, h / 2 + 2); });
  const rede = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.125), new THREE.MeshBasicMaterial({ map: redeT, transparent: true, toneMapped: false }));
  rede.position.set(0.04, H - 0.34, zb - 0.026); rede.rotation.y = Math.PI; g.add(rede);
  const door = new THREE.Mesh(new RoundedBoxGeometry(0.7, H * 0.33, 0.03, 3, 0.03), orange); door.position.set(0, H * 0.2, zl - 0.004); g.add(door);
  const con = new THREE.Mesh(new RoundedBoxGeometry(0.2, 0.06, 0.03, 3, 0.02), black); con.position.set(0, H * 0.405, zl - 0.004); g.add(con);
  [-0.32, 0.32].forEach(x => { const f = new THREE.Mesh(new THREE.SphereGeometry(0.035, 20, 12), black); f.scale.z = 0.5; f.position.set(x, 0.09, zl - 0.005); g.add(f); });

  // centre the group on its own middle
  g.children.forEach(m => m.position.y -= H / 2);
  g.children.forEach(m => m.position.z += (DT + 2 * BV) / 2 - 0.06);
  return g;
}

const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const lerp = (a, b, t) => a + (b - a) * t;

// mode 'card': almost still (3/4 pose, tiny float). mode 'hero': focus + spins and moves.
export function mount(el, { mode = 'card', zoom = 1, shift = 0 } = {}) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 0.95;
  const cv = renderer.domElement; cv.style.cssText = 'display:block;width:100%;height:100%'; el.appendChild(cv);
  const scene = new THREE.Scene();
  const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.75;
  const key = new THREE.DirectionalLight(0xfff1e6, 1.6); key.position.set(2, 3, 4); scene.add(key);
  const rim = new THREE.DirectionalLight(0xff8a4a, 1.2); rim.position.set(-3, 1, -3); scene.add(rim);
  const cam = new THREE.PerspectiveCamera(24, 1, 0.1, 50);
  const pivot = new THREE.Group(); scene.add(pivot); const model = build(); pivot.add(model);
  const BASE = { y: -0.5, x: 0.06, z: 0.02 };
  const st = { mx: 0, my: 0, tx: 0, ty: 0, sp: 0, vis: true, t0: performance.now() };

  function size() {
    const w = el.clientWidth || 1, h = el.clientHeight || 1; renderer.setSize(w, h, false); cam.aspect = w / h;
    const fit = (H * 1.18) / zoom; const d = (fit / 2) / Math.tan(THREE.MathUtils.degToRad(cam.fov / 2));
    const dw = (W * 2.1 / zoom) / 2 / Math.tan(THREE.MathUtils.degToRad(cam.fov / 2)) / cam.aspect;
    cam.position.set(0, -shift, Math.max(d, dw)); cam.lookAt(0, -shift, 0); cam.updateProjectionMatrix();
  }
  new ResizeObserver(size).observe(el); size();
  addEventListener('pointermove', e => { st.tx = e.clientX / innerWidth * 2 - 1; st.ty = e.clientY / innerHeight * 2 - 1; }, { passive: true });
  new IntersectionObserver(es => es.forEach(x => st.vis = x.isIntersecting)).observe(el);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // hero choreography (seconds): intro spin, hold, half turn to show the back, hold, back to front, hold, loop
    function heroRot(t) {
    if (reduce) return 0;
    if (t < 2.4) return lerp(0, Math.PI * 2, ease(t / 2.4)); // intro full spin
    const L = 13 - 2.4, u = (t - 2.4) % L + 2.4;
    if (u < 5.2) return 0;
    if (u < 6.8) return lerp(0, Math.PI * 0.82, ease((u - 5.2) / 1.6));
    if (u < 8.6) return Math.PI * 0.82;
    if (u < 10.2) return lerp(Math.PI * 0.82, Math.PI * 2, ease((u - 8.6) / 1.6));
    return 0;
  }
  let raf = 0;
  function frame(now) {
    if (!cv.isConnected && performance.now() - st.t0 > 3000) { renderer.dispose(); renderer.forceContextLoss(); return; }
    raf = requestAnimationFrame(frame);
    if (mode === 'hero') st.sp = Math.min(1, scrollY / innerHeight);
    if (!st.vis || document.hidden) return;
    const t = (now - st.t0) / 1000;
    st.mx += (st.tx - st.mx) * 0.06; st.my += (st.ty - st.my) * 0.06;
    let ry = BASE.y, rx = BASE.x, rz = BASE.z, py = 0;
    if (mode === 'card') {
      ry += st.mx * 0.12; rx += st.my * 0.06; py = reduce ? 0 : Math.sin(t * 1.1) * 0.03;
    } else {
      ry += heroRot(t) + st.mx * 0.25 + st.sp * 1.6; rx += st.my * 0.1 + st.sp * 0.25; rz += Math.sin(t * 0.6) * 0.02;
      py = reduce ? 0 : Math.sin(t * 1.2) * 0.04;
    }
    pivot.rotation.set(rx, ry, rz); pivot.position.y = py;
    renderer.render(scene, cam);
  }
  requestAnimationFrame(frame);
  return { setScroll: v => st.sp = v, el: cv };
}
