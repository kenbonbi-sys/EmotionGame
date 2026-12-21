import * as T from './vendor/three-desk.min.js';

const INK = '#2c1c46', rad = Math.PI / 180;
const WIDE = {
  view: [20.6, 13.6], look: [0.3, 2.35, -0.6], tilt: 15, turn: -9,
  desk: [-9.6, 9.6], window: [-8.4, -1.3, 2.3, 8.8], shelf: [1.9, 9.3, 4.75], side: 10.7, drawers: [4.2, 9],
  at: [[-7.1, 0, 1.2], [-2.2, 0, 2.05], [3.75, 4.75, -2.7], [4.3, 0, 1.7], [7.4, 4.75, -2.7], [-5, 0, -1.9], [7.3, 0, -1.2], [0.5, 0, -1.6]]
};
const TALL = {
  view: [11.9, 13.2], look: [0, 2.7, -0.6], tilt: 16, turn: -7,
  desk: [-5.7, 5.7], window: [-5.2, 0.9, 1.5, 4.4], shelf: [-4.9, 5.2, 5.4], side: 6.5, drawers: [1.2, 5.2],
  at: [[4.1, 0, -1.7], [-3.5, 0, 1.9], [-3.1, 5.4, -2.7], [2.3, 0, 1.8], [0.5, 5.4, -2.7], [-4, 0, -2], [3.7, 5.4, -2.75], [0.2, 0, -1.7]]
};
const NEAR = 3.4, BACK = -4;

export function mountDesk(host, { awake, onFrame, still }) {
  const renderer = new T.WebGLRenderer({ antialias: true });
  renderer.shadowMap.enabled = true;
  renderer.domElement.setAttribute('aria-hidden', 'true');
  host.prepend(renderer.domElement);
  const effect = new T.OutlineEffect(renderer, { defaultThickness: 0.0032, defaultColor: [0.026, 0.012, 0.062] });
  const camera = new T.PerspectiveCamera(30, 1, 1, 90);
  const steps = new T.DataTexture(new Uint8Array([140, 205, 255, 255]), 4, 1, T.RedFormat);
  steps.magFilter = steps.minFilter = T.NearestFilter; steps.needsUpdate = true;

  let scene, plan, items, sky, lights, city, night = 0, wantNight = false, gone = false, frame = 0, last = 0;
  const aim = { x: 0, y: 0 }, now = { x: 0, y: 0 };
  let grey = false;
  function tone(color) {
    const c = new T.Color(color);
    if (!grey) return c;
    const l = 0.46 + 0.44 * Math.sqrt(0.3 * c.r + 0.59 * c.g + 0.11 * c.b);
    return new T.Color().setRGB(l, l, l * 1.03, T.SRGBColorSpace);
  }
  const paint = (color, extra = {}) => new T.MeshToonMaterial({ color: tone(color), gradientMap: steps, ...extra });
  const flat = (map, extra = {}) => noLine(new T.MeshBasicMaterial({ map, transparent: true, depthWrite: false, ...extra }));
  function noLine(m) { m.userData.outlineParameters = { visible: false }; return m; }
  function mesh(geometry, material, x = 0, y = 0, z = 0, parent) {
    const m = new T.Mesh(geometry, typeof material === 'string' ? paint(material) : material);
    m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; parent?.add(m); return m;
  }
  const box = (w, h, d, r = 0.12) => new T.RoundedBoxGeometry(w, h, d, 4, Math.min(r, w / 2, h / 2, d / 2));
  const turned = (points, n = 40) => new T.LatheGeometry(points.map(p => new T.Vector2(...p)), n);
  const ball = r => new T.SphereGeometry(r, 28, 20);
  const tube = (pts, r, n = 30) => new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p => new T.Vector3(...p))), n, r, 10);
  function canvas(w, h, draw) {
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const g = c.getContext('2d'); g.lineCap = g.lineJoin = 'round'; draw(g, w, h);
    const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t;
  }
  function face({ asleep = grey, color = INK, cat = false } = {}) {
    const make = shut => canvas(512, 320, g => {
      g.strokeStyle = g.fillStyle = color; g.lineWidth = 17;
      for (const x of [146, 366]) {
        g.beginPath();
        if (shut) g.arc(x, 112, 34, 0.12 * Math.PI, 0.88 * Math.PI), g.stroke();
        else g.ellipse(x, 126, 22, 37, 0, 0, 7), g.fill();
        if (!shut && color === INK) { g.fillStyle = '#fff'; g.beginPath(); g.arc(x - 6, 111, 8, 0, 7); g.fill(); g.fillStyle = color; }
      }
      g.beginPath();
      if (cat) { g.arc(228, 178, 28, 0, Math.PI); g.moveTo(312, 178); g.arc(284, 178, 28, 0, Math.PI); }
      else if (asleep) { g.moveTo(236, 196); g.lineTo(276, 196); }
      else g.arc(256, 158, 46, 0.1 * Math.PI, 0.9 * Math.PI);
      g.stroke();
      if (!grey) { g.fillStyle = '#ff5f7bb8'; for (const x of [74, 438]) { g.beginPath(); g.ellipse(x, 184, 36, 21, 0, 0, 7); g.fill(); } }
    });
    const open = make(asleep || cat);
    return { open, shut: asleep || cat ? open : make(true) };
  }
  function addFace(group, tex, geometry, x, y, z) {
    const m = mesh(geometry, flat(tex.open), x, y, z, group); m.castShadow = m.receiveShadow = false; m.renderOrder = 3;
    if (tex.open !== tex.shut) group.userData.blink = { m: m.material, ...tex };
    return m;
  }
  const label = (w, h) => new T.PlaneGeometry(w, h);
  const wrap = (r1, r2, h, arc) => new T.CylinderGeometry(r1, r2, h, 24, 1, true, -arc / 2, arc);
  const build = [
    function plant(g) {
      mesh(turned([[0, 0], [0.8, 0], [0.92, 0.1], [1.18, 1.5], [0, 1.5]]), '#fb8867', 0, 0, 0, g);
      mesh(turned([[1.08, 1.4], [1.32, 1.42], [1.38, 1.5], [1.4, 1.95], [1.32, 2.04], [1.14, 2.02], [1.08, 1.85]]), '#ffb07c', 0, 0, 0, g);
      mesh(new T.CylinderGeometry(1.1, 1.1, 0.1, 32), '#7b4a3a', 0, 1.8, 0, g);
      addFace(g, face(), wrap(1.2, 0.99, 1.06, 1.35), 0, 0.79, 0.02);
      const leaves = new T.Group(); leaves.position.y = 1.8; g.add(leaves); g.userData.sway = leaves;
      for (const [c, x, y, z, rz, rx, s] of [['#90d869', -1, 1.35, 0.1, 0.95, 0.3, 1], ['#56be87', 0.22, 2.15, -0.15, -0.16, -0.1, 1.16], ['#aadc57', 1.08, 1.25, 0.2, -1, 0.32, 0.98], ['#6fcf74', -0.25, 1.0, 0.75, 0.3, 0.95, 0.72]]) {
        mesh(tube([[0, 0, 0], [x * 0.3, y * 0.5, z * 0.4], [x * 0.75, y * 0.8, z * 0.8]], 0.075), '#4a9b5b', 0, 0, 0, leaves);
        const leaf = mesh(ball(0.8), c, x, y, z, leaves); leaf.scale.set(0.6 * s, s, 0.16); leaf.rotation.set(rx, 0, rz);
      }
    },
    function mug(g) {
      mesh(turned([[0, 0], [1.25, 0], [1.72, 0.16], [1.76, 0.25], [1.6, 0.27], [1.1, 0.14], [0, 0.14]]), '#ffd9e3', 0, 0, 0, g);
      mesh(turned([[0, 0.16], [0.86, 0.16], [1, 0.28], [1.07, 1.9], [1.0, 2.0], [0.92, 1.92], [0.9, 1.6]]), '#ff9eaa', 0, 0, 0, g);
      mesh(new T.CylinderGeometry(0.92, 0.92, 0.06, 32), '#8d5535', 0, 1.68, 0, g);
      const handle = mesh(new T.TorusGeometry(0.47, 0.16, 12, 26, Math.PI * 1.2), '#ff9eaa', 1.12, 1.05, 0, g); handle.rotation.z = -Math.PI * 0.6;
      addFace(g, face(), wrap(1.075, 1.03, 1.2, 1.55), 0, 1.02, 0.02);
      if (!grey) g.userData.steam = [-0.35, 0.05, 0.42].map((x, i) => {
        const m = noLine(new T.MeshBasicMaterial({ color: '#fff', transparent: true, opacity: 0.6 }));
        const s = mesh(tube([[0, 0, 0], [0.16, 0.28, 0], [-0.12, 0.6, 0], [0.08, 0.95, 0]], 0.055, 20), m, x, 2, -0.1 + i * 0.1, g);
        s.castShadow = false; return s;
      });
    },
    function radio(g) {
      for (const x of [-0.95, 0.95]) mesh(box(0.45, 0.25, 0.8), '#61405d', x, 0.1, 0, g);
      mesh(box(3, 1.95, 1.15, 0.3), '#ffa7ce', 0, 1.18, 0, g);
      const round = (r, d, c, x, y, z) => { const m = mesh(turned([[0, 0], [r - 0.05, 0], [r, 0.05], [r, d], [r - 0.05, d + 0.04], [0, d + 0.04]]), c, x, y, z, g); m.rotation.x = Math.PI / 2; return m; };
      round(0.72, 0.1, '#ffdf8d', -0.62, 1.18, 0.56); round(0.56, 0.06, '#8069bd', -0.62, 1.18, 0.66);
      addFace(g, face({ color: grey ? INK : '#fff6dc' }), label(0.95, 0.6), -0.62, 1.16, 0.775);
      mesh(box(0.95, 0.42, 0.12, 0.08), '#fdf7dc', 0.78, 1.56, 0.58, g); mesh(box(0.06, 0.3, 0.06, 0.02), '#ff6146', 0.9, 1.56, 0.66, g);
      g.userData.knob = round(0.3, 0.16, '#ffe3af', 0.78, 0.86, 0.56);
      const grip = mesh(new T.TorusGeometry(0.95, 0.1, 10, 30, Math.PI), '#d9709f', 0, 2.05, 0, g); grip.scale.y = 0.5;
      mesh(tube([[-1, 2, -0.3], [-0.1, 2.75, -0.3], [0.75, 3.42, -0.3]], 0.06), '#cfd5ee', 0, 0, 0, g); mesh(ball(0.14), '#fecd48', 0.8, 3.47, -0.3, g);
    },
    function cat(g) {
      mesh(ball(1), '#bca8ff', 0, 0.28, 0, g).scale.set(2.05, 0.34, 1.35);
      const body = mesh(ball(1), '#ffb058', 0.3, 1.02, -0.12, g); body.scale.set(1.45, 0.82, 0.98); g.userData.breathe = body;
      for (const [x, r] of [[0.35, 0.05], [0.85, -0.25], [1.28, -0.6]]) { const s = mesh(new T.TorusGeometry(0.83, 0.07, 8, 24, 1.5), '#c46a32', x, 1.0, -0.12, g); s.rotation.set(0, Math.PI / 2, 0); s.rotation.order = 'YXZ'; s.rotation.x = 0.82; s.scale.setScalar(1 - Math.abs(x - 0.35) * 0.36); }
      const head = new T.Group(); head.position.set(-0.92, 1.3, 0.5); g.add(head);
      mesh(ball(1), '#ffbc5d', 0, 0, 0, head).scale.set(0.95, 0.78, 0.74);
      for (const s of [-1, 1]) {
        const ear = mesh(new T.ConeGeometry(0.34, 0.62, 20), '#ffbc5d', s * 0.56, 0.72, 0, head); ear.rotation.z = -s * 0.36; ear.scale.z = 0.55;
        const inner = mesh(new T.ConeGeometry(0.19, 0.36, 16), noLine(paint('#ff8295')), s * 0.55, 0.7, 0.13, head); inner.rotation.z = -s * 0.36; inner.scale.z = 0.5;
        const paw = mesh(ball(0.3), '#fff3d1', -0.92 + s * 0.42, 0.52, 1.0, g); paw.scale.set(1.15, 0.66, 1.1);
      }
      for (const x of [-0.16, 0, 0.16]) { const s = mesh(new T.CapsuleGeometry(0.04, 0.2, 4, 8), noLine(paint('#c46a32')), x, 0.58, 0.46, head); s.rotation.x = -0.75; }
      const f = addFace(head, face({ cat: true }), new T.SphereGeometry(1.02, 24, 16, Math.PI / 2 - 0.75, 1.5, Math.PI / 2 - 0.46, 0.98), 0, 0, 0); f.scale.set(0.95, 0.78, 0.75);
      g.userData.tail = mesh(tube([[1.4, 0.7, -0.3], [2.0, 0.65, 0.35], [1.5, 0.56, 1.05], [0.6, 0.52, 1.2]], 0.2), '#ffaf54', 0, 0, 0, g);
    },
    function clock(g) {
      for (const s of [-1, 1]) {
        const foot = mesh(new T.CapsuleGeometry(0.13, 0.5, 6, 12), '#9280ce', s * 0.72, 0.28, 0, g); foot.rotation.z = s * 0.5;
        const bell = mesh(new T.SphereGeometry(0.52, 26, 14, 0, 7, 0, Math.PI / 2), paint('#f58a67', { side: T.DoubleSide }), s * 0.78, 2.46, 0, g); bell.rotation.z = -s * 0.62;
      }
      const drum = mesh(turned([[0, -0.5], [1.14, -0.5], [1.28, -0.36], [1.28, 0.36], [1.14, 0.5], [1.02, 0.42], [0, 0.42]]), '#95c8fa', 0, 1.48, 0, g); drum.rotation.x = Math.PI / 2;
      const dial = canvas(512, 512, x => {
        x.fillStyle = grey ? '#e6e5ea' : '#fff6d7'; x.beginPath(); x.arc(256, 256, 256, 0, 7); x.fill(); x.strokeStyle = INK; x.lineWidth = 15;
        for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6, r = i % 3 ? 212 : 190; x.beginPath(); x.moveTo(256 + Math.sin(a) * r, 256 + Math.cos(a) * r); x.lineTo(256 + Math.sin(a) * 226, 256 + Math.cos(a) * 226); x.stroke(); }
      });
      mesh(new T.CircleGeometry(1.04, 40), flat(dial), 0, 1.48, 0.455, g).castShadow = false;
      addFace(g, face(), label(1.15, 0.72), 0, 1.16, 0.475);
      const hand = (w, l, c) => { const p = new T.Group(); p.position.set(0, 1.48, 0.52); mesh(box(w, l, 0.06, 0.03), noLine(paint(c)), 0, l / 2 - 0.05, 0, p); g.add(p); return p; };
      g.userData.hands = [hand(0.13, 0.5, INK), hand(0.09, 0.78, INK)]; mesh(ball(0.1), '#ff8561', 0, 1.48, 0.54, g);
      mesh(new T.CapsuleGeometry(0.06, 0.5, 4, 8), '#2c1c46', 0, 2.95, 0, g); mesh(new T.CapsuleGeometry(0.1, 0.22, 4, 10), '#ffda59', 0, 3.24, 0, g).rotation.z = Math.PI / 2;
    },
    function lamp(g) {
      mesh(turned([[0, 0], [1.02, 0], [1.1, 0.1], [0.98, 0.34], [0.4, 0.5], [0, 0.5]]), '#ffc44f', 0, 0, 0, g);
      mesh(tube([[0, 0.4, 0], [-0.35, 1.3, 0], [-0.75, 2.2, 0]], 0.12), '#e78d59', 0, 0, 0, g); mesh(ball(0.23), '#fff0a0', -0.75, 2.25, 0, g);
      const top = new T.Group(); top.position.set(-0.75, 2.25, 0); g.add(top); g.userData.nod = top;
      mesh(tube([[0, 0, 0], [0.45, 0.62, 0], [0.95, 1.15, 0]], 0.12), '#e78d59', 0, 0, 0, top);
      const shade = new T.Group(); shade.position.set(1.05, 1.2, 0); shade.rotation.set(0.36, 0, 0.5); top.add(shade);
      mesh(turned([[0, 0.55], [0.34, 0.52], [0.46, 0.4], [0.6, 0.12], [1.12, -0.82], [1.16, -0.94], [1.06, -0.96], [0.5, 0.05], [0, 0.15]]), paint('#ffda5b', { side: T.DoubleSide }), 0, 0, 0, shade);
      addFace(shade, face(), wrap(0.67, 1.1, 0.8, 1.45), 0, -0.4, 0.02);
      g.userData.bulb = mesh(ball(0.4), noLine(new T.MeshBasicMaterial({ color: grey ? '#b9b8c0' : '#fff6c4' })), 0, -0.6, 0, shade); g.userData.bulb.castShadow = false;
      g.userData.shade = shade;
    },
    function notebook(g) {
      const book = (c, y, w, d, turn) => { const b = new T.Group(); b.position.y = y; b.rotation.y = turn; g.add(b); mesh(box(w, 0.1, d, 0.05), c, 0, 0.05, 0, b); mesh(box(w - 0.22, 0.34, d - 0.2, 0.04), '#fff5d6', 0.02, 0.27, 0, b); mesh(box(w, 0.1, d, 0.05), c, 0, 0.49, 0, b); mesh(box(0.12, 0.5, d, 0.05), c, -w / 2 + 0.04, 0.27, 0, b); };
      book('#f48676', 0, 2.9, 2, 0.1); book('#7cceab', 0.55, 2.6, 1.8, -0.12);
      const pad = new T.Group(); pad.position.set(0, 1.08, 0.1); pad.rotation.x = -0.14; g.add(pad); g.userData.sway = pad;
      mesh(box(2, 2.1, 0.22, 0.14), '#fff3cd', 0.04, 1.07, -0.12, pad); mesh(box(2.05, 2.12, 0.2, 0.16), '#aa97ed', 0, 1.08, 0.08, pad);
      for (let i = -2; i < 3; i++) mesh(new T.TorusGeometry(0.17, 0.045, 8, 18), '#e9e4ff', i * 0.38, 2.16, 0, pad).rotation.y = Math.PI / 2;
      addFace(pad, face(), label(1.5, 0.94), 0, 1.12, 0.19); mesh(box(0.28, 0.9, 0.04, 0.02), '#ffcf59', 0.62, -0.02, 0.2, pad);
      const pen = new T.Group(); pen.position.set(1.36, 1.1, 0.5); pen.rotation.z = -0.22; g.add(pen);
      mesh(new T.CylinderGeometry(0.14, 0.14, 1.7, 14), '#ffde6f', 0, 1.15, 0, pen); mesh(new T.ConeGeometry(0.14, 0.34, 14), '#ffe0c7', 0, 0.14, 0, pen).rotation.x = Math.PI; mesh(new T.CapsuleGeometry(0.13, 0.12, 6, 12), '#ff8795', 0, 2.08, 0, pen);
    },
    function computer(g) {
      mesh(turned([[0, 0], [1.15, 0], [1.2, 0.08], [1.1, 0.22], [0.5, 0.3], [0.45, 0.7], [0, 0.7]]), '#59b5a0', 0, 0, -0.1, g);
      mesh(box(3.7, 2.95, 1.5, 0.36), '#a5e6c8', 0, 2.05, 0.1, g); mesh(box(2.7, 2.1, 1.2, 0.4), '#7fcdb0', 0, 2.1, -0.85, g);
      mesh(box(3.02, 2.02, 0.12, 0.22), grey ? '#3b3a44' : '#32424e', 0, 2.2, 0.83, g);
      const screen = face({ color: grey ? '#8d8c96' : '#aeffdc' }); addFace(g, screen, label(2.1, 1.31), 0, 2.16, 0.905);
      mesh(box(0.62, 0.1, 0.06, 0.03), noLine(paint(INK)), -1.1, 0.88, 0.86, g); mesh(ball(0.09), '#ff945b', 1.28, 0.88, 0.86, g);
      const keys = new T.Group(); keys.position.set(0, 0.06, 2.35); keys.rotation.x = 0.07; g.add(keys);
      mesh(box(3.3, 0.22, 1.15, 0.1), '#d1ffdb', 0, 0.12, 0, keys); const cap = box(0.24, 0.12, 0.22, 0.05), ink = noLine(paint('#59b5a0'));
      for (let r = 0; r < 3; r++) for (let c = 0; c < 10; c++) { if (r === 2 && c > 1 && c < 8) continue; mesh(cap, ink, -1.35 + c * 0.3, 0.27, -0.32 + r * 0.31, keys).castShadow = false; }
      mesh(box(1.7, 0.12, 0.22, 0.05), ink, 0, 0.27, 0.3, keys);
    }
  ];
  const wood = canvas(1024, 512, (g, w, h) => {
    g.fillStyle = '#ffc283'; g.fillRect(0, 0, w, h); g.strokeStyle = '#c9803f55'; g.lineWidth = 5;
    for (const [x, y, l] of [[60, 60, 200], [420, 34, 260], [790, 92, 160], [180, 190, 120], [560, 170, 300], [40, 330, 260], [430, 300, 110], [690, 380, 240], [240, 450, 190], [560, 470, 90]]) { g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + l * 0.3, y - 7, x + l * 0.7, y + 7, x + l, y); g.stroke(); }
  });
  const paper = canvas(128, 128, g => { g.fillStyle = '#fff'; g.fillRect(0, 0, 128, 128); g.strokeStyle = '#f3dcb4'; g.lineWidth = 6; g.beginPath(); g.moveTo(54, 64); g.lineTo(74, 64); g.moveTo(64, 54); g.lineTo(64, 74); g.stroke(); });
  paper.wrapS = paper.wrapT = 1000; paper.repeat.set(0.62, 0.62);

  function room(p) {
    const [x0, x1] = p.desk, [a, b, c, d] = p.window, wallColor = '#ffe2a8';
    const outline = new T.Shape([[-30, -9], [p.side, -9], [p.side, 22], [-30, 22]].map(v => new T.Vector2(...v)));
    outline.holes.push(new T.Path([[a, c], [b, c], [b, d], [a, d]].map(v => new T.Vector2(...v))));
    const wallMat = noLine(paint(wallColor, { map: paper }));
    mesh(new T.ExtrudeGeometry(outline, { depth: 0.9, bevelEnabled: false }), wallMat, 0, 0, BACK - 0.9, scene).castShadow = false;
    const side = mesh(new T.PlaneGeometry(26, 31), noLine(paint('#f7b98a', { map: paper })), p.side, 6.5, BACK + 13, scene); side.rotation.y = -Math.PI / 2; side.castShadow = false;
    const floor = mesh(new T.PlaneGeometry(60, 40), noLine(paint('#b9a1e6')), 0, -7.4, 8, scene); floor.rotation.x = -Math.PI / 2; floor.castShadow = false;
    mesh(box(40, 0.9, 0.3, 0.1), '#fff1d2', p.side - 20, -7, BACK + 0.12, scene); mesh(box(0.3, 0.9, 26, 0.1), '#fff1d2', p.side - 0.12, -7, BACK + 13, scene);
    const frame = '#fff4dc', w = b - a, h = d - c, mx = (a + b) / 2, my = (c + d) / 2;
    for (const [bw, bh, x, y] of [[w + 0.7, 0.4, mx, d + 0.1], [0.4, h + 0.4, a - 0.1, my], [0.4, h + 0.4, b + 0.1, my]]) mesh(box(bw, bh, 0.5, 0.1), frame, x, y, BACK + 0.08, scene);
    mesh(box(0.22, h, 0.3, 0.06), frame, mx, my, BACK - 0.35, scene); mesh(box(w, 0.22, 0.3, 0.06), frame, mx, my + h * 0.08, BACK - 0.35, scene);
    mesh(box(w + 1.2, 0.34, 1.5, 0.12), frame, mx, c - 0.14, BACK + 0.2, scene);
    const skyMat = noLine(new T.MeshBasicMaterial({ color: '#96d4fc' })), far = mesh(new T.PlaneGeometry(120, 70), skyMat, 0, 8, -26, scene); far.castShadow = far.receiveShadow = false;
    const sun = mesh(new T.CircleGeometry(1.9, 40), noLine(new T.MeshBasicMaterial({ color: '#ffdc59' })), mx * 1.5 - w * 0.22, my * 1.25 + h * 0.3, -22, scene); sun.castShadow = false;
    const bite = mesh(new T.CircleGeometry(1.7, 40), skyMat, sun.position.x + 0.9, sun.position.y + 0.6, -21.9, scene); bite.castShadow = false;
    const cloudMat = noLine(new T.MeshBasicMaterial({ color: '#fff9e9' }));
    const clouds = [[-0.36, 0.2, 1], [0.34, 0.36, 0.8], [0.1, -0.02, 0.6]].map(([x, y, s]) => { const k = new T.Group(); for (const [u, v, r] of [[0, 0, 1], [1.2, 0.3, 1.25], [2.5, 0, 0.95], [1.2, -0.35, 1]]) mesh(ball(r), cloudMat, u, v, 0, k).castShadow = false; k.position.set(mx * 1.35 + x * w * 1.3, my * 1.2 + y * h, -17); k.scale.set(s, s * 0.72, 0.1); scene.add(k); return k; });
    const lit = [];
    const block = (x, hgt, wd, z, col) => { const m = mesh(box(wd, hgt, 1.4, 0.06), noLine(new T.MeshBasicMaterial({ color: col })), x, c - 3 + hgt / 2, z, scene); m.castShadow = false; m.userData.day = new T.Color(col); lit.push(m);
      for (let r = 0; r < hgt / 1.1 - 1; r++) for (let k = 0; k < wd / 0.7 - 1; k++) { const q = mesh(new T.PlaneGeometry(0.26, 0.42), lit.pane, x - wd / 2 + 0.55 + k * 0.68, c - 3 + hgt - 0.75 - r * 1.05, z + 0.71, scene); q.castShadow = q.receiveShadow = false; } };
    lit.pane = noLine(new T.MeshBasicMaterial({ color: '#d9f3ff' }));
    const span = w * 1.5, left = mx * 1.28 - span / 2;
    [[0.04, 5.2, 2.3, -11], [0.2, 7.2, 2, -12.5], [0.37, 4.4, 2.6, -10.5], [0.55, 6.4, 2.1, -12], [0.72, 5, 2.4, -11], [0.9, 7.6, 2.2, -12.6]].forEach(([t, hh, ww, z], i) => block(left + span * t, hh * Math.min(1, h / 5), ww, z, ['#7fb4e7', '#8fc2f0', '#89a9e6'][i % 3]));
    sky = { skyMat, sun, bite, cloudMat, clouds }; city = lit;
    const cord = []; const bx0 = p.shelf[0] - 0.2, bx1 = p.side - 0.2, top = p.shelf[2] + (p === WIDE ? 4.35 : 4.1);
    for (let i = 0; i <= 12; i++) { const t = i / 12; cord.push([bx0 + (bx1 - bx0) * t, top - Math.sin(t * Math.PI) * 0.75, BACK + 0.12]); }
    mesh(tube(cord, 0.035, 50), INK, 0, 0, 0, scene);
    for (let i = 1; i < 12; i += 2) { const s = new T.Shape([[-0.42, 0], [0.42, 0], [0, -0.85]].map(v => new T.Vector2(...v))); mesh(new T.ExtrudeGeometry(s, { depth: 0.05, bevelEnabled: false }), ['#ff9eb9', '#8fdcc0', '#ffda59', '#b9a5f3', '#7ecbf7', '#ffad72'][(i - 1) / 2], cord[i][0], cord[i][1], cord[i][2], scene); }
    const dw = x1 - x0, dx = (x0 + x1) / 2, depth = NEAR - BACK - 0.15, dz = (NEAR + BACK) / 2 + 0.07;
    mesh(box(dw, 0.6, depth, 0.2), '#f2a765', dx, -0.31, dz, scene);
    const topMat = noLine(paint('#ffffff', { map: wood })), sheet = mesh(new T.PlaneGeometry(dw - 0.3, depth - 0.3), topMat, dx, 0.004, dz, scene); sheet.rotation.x = -Math.PI / 2; sheet.castShadow = false;
    const [u0, u1] = p.drawers; mesh(box(u1 - u0, 6.7, depth - 0.9, 0.16), '#eb9558', (u0 + u1) / 2, -3.95, dz - 0.15, scene);
    for (let i = 0; i < 3; i++) { const y = -1.62 - i * 2.05; mesh(box(u1 - u0 - 0.5, 1.72, 0.3, 0.14), ['#ffcf8f', '#ffc27c', '#ffb86e'][i], (u0 + u1) / 2, y, NEAR - 0.6, scene); mesh(ball(0.2), '#ff7e92', (u0 + u1) / 2, y + 0.1, NEAR - 0.32, scene); }
    for (const z of [BACK + 0.8, NEAR - 0.8]) mesh(box(0.62, 6.8, 0.62, 0.16), '#eb9558', x0 + 0.8, -3.95, z, scene);
    mesh(box(p === WIDE ? 8 : 6.6, 0.07, 2.75, 0.03), '#c9aef0', p === WIDE ? -0.2 : 0, 0.035, 1.75, scene);
    const [s0, s1, sy] = p.shelf, sw = s1 - s0, sx = (s0 + s1) / 2;
    mesh(box(sw, 0.34, 2.5, 0.12), '#ffbd78', sx, sy - 0.17, BACK + 1.3, scene);
    for (const x of [s0 + 0.9, s1 - 0.9]) { mesh(box(0.28, 1.2, 0.25, 0.08), '#fff1d2', x, sy - 0.9, BACK + 0.15, scene); const k = mesh(box(0.26, 0.26, 1.9, 0.08), '#fff1d2', x, sy - 0.78, BACK + 0.95, scene); k.rotation.x = -0.56; }
    const note = (c1, x, y, r) => { const n = mesh(box(1.15, 1.15, 0.04, 0.02), c1, x, y, BACK + 0.06, scene); n.rotation.z = r; const t = mesh(box(0.5, 0.2, 0.05, 0.02), noLine(paint('#ff876f')), x, y + 0.55, BACK + 0.1, scene); t.rotation.z = r; };
    if (p === WIDE) { note('#fff5a5', 0.35, 6.6, 0.12); note('#ffb1d2', 0.55, 5, -0.14); } else { note('#fff5a5', 2.3, 3.3, 0.12); note('#ffb1d2', 3.9, 3.7, -0.12); }
    const page = mesh(box(1.9, 0.03, 1.4, 0.01), '#fffdf4', p === WIDE ? 7.5 : 4.9, 0.02, p === WIDE ? 2.2 : 0.9, scene); page.rotation.y = -0.22;
    const pen = mesh(new T.CapsuleGeometry(0.1, 1.2, 6, 12), '#7ecbf7', p === WIDE ? 7.4 : 4.8, 0.14, p === WIDE ? 2.1 : 0.9, scene); pen.rotation.set(Math.PI / 2, 0, 0.9);
  }

  function assemble() {
    plan = host.clientWidth / host.clientHeight < 1.05 ? TALL : WIDE;
    dispose(); scene = new T.Scene();
    lights = { sky: new T.HemisphereLight('#fffaf0', '#e5b9c9', 2.1), sun: new T.DirectionalLight('#fff1d8', 1.75), lamp: new T.SpotLight('#ffe08a', 0, 26, 0.72, 0.5, 1.1), glow: new T.PointLight('#8dffd6', 0, 9, 1.6) };
    const s = lights.sun; s.position.set(-9, 15, 13); s.target.position.set(1, 1, -1); s.castShadow = true; s.shadow.mapSize.set(2048, 2048);
    Object.assign(s.shadow.camera, { left: -15, right: 15, top: 13, bottom: -12, near: 4, far: 42 }); s.shadow.bias = -0.0012; s.shadow.normalBias = 0.035; s.shadow.radius = 5;
    scene.add(lights.sky, s, s.target, lights.lamp, lights.lamp.target, lights.glow);
    room(plan);
    items = build.map((make, i) => {
      const g = new T.Group(); grey = !awake[i]; make(g); grey = false;
      g.position.set(...plan.at[i]); g.scale.setScalar([1, 0.92, 0.86, 1, 0.83, 1.02, 0.95, 1][i]); g.rotation.y = [0.16, 0.12, -0.05, -0.12, -0.12, 0.2, -0.3, -0.03][i] * (plan === TALL ? 0.6 : 1);
      scene.add(g); g.updateWorldMatrix(true, true); g.userData.bounds = new T.Box3().setFromObject(g); g.userData.rest = g.rotation.y; return g;
    });
    const l = plan.at[5], c = plan.at[7];
    lights.lamp.position.set(l[0] + 0.5, 3.1, l[2] + 0.5); lights.lamp.target.position.set(l[0] + 3, 0, l[2] + 3.4); lights.glow.position.set(c[0], 2.1, c[2] + 2);
    shade(true); resize();
  }
  function resize() {
    if (gone) return;
    const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return;
    if (scene && (w / h < 1.05 ? TALL : WIDE) !== plan) { assemble(); return; }
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); effect.setSize(w, h); camera.aspect = w / h; camera.updateProjectionMatrix(); place(); draw(0);
  }
  function place() {
    const t = Math.tan(15 * rad), [vw, vh] = plan.view, far = Math.max(vh / (2 * t), vw / (2 * t * camera.aspect));
    const turn = (plan.turn + now.x * 11) * rad, tilt = (plan.tilt - now.y * 5) * rad, [x, y, z] = plan.look;
    camera.position.set(x + Math.sin(turn) * Math.cos(tilt) * far, y + Math.sin(tilt) * far, z + Math.cos(turn) * Math.cos(tilt) * far);
    camera.lookAt(x, y, z); camera.updateMatrixWorld();
  }
  const mix = (a, b) => new T.Color(a).lerp(new T.Color(b), night);
  function shade(force) {
    const to = wantNight ? 1 : 0; if (!force && Math.abs(night - to) < 0.002) return false;
    night = force ? to : night + (to - night) * 0.09; if (Math.abs(night - to) < 0.004) night = to;
    lights.sky.intensity = 2.1 - night * 1.18; lights.sky.color.copy(mix('#fffaf0', '#8f8ae6')); lights.sky.groundColor.copy(mix('#e5b9c9', '#5a4a94'));
    lights.sun.intensity = 1.75 - night * 1.25; lights.sun.color.copy(mix('#fff1d8', '#97a6ff'));
    lights.lamp.intensity = awake[5] ? night * 34 : 0; lights.glow.intensity = awake[7] ? night * 4 : 0;
    sky.skyMat.color.copy(mix('#96d4fc', '#313560')); sky.cloudMat.color.copy(mix('#fff9e9', '#5e649b')); sky.bite.visible = night > 0.5; sky.sun.material.color.copy(mix('#ffdc59', '#fff3b8'));
    city.forEach(m => m.material.color.copy(m.userData.day).lerp(new T.Color('#454e80'), night)); city.pane.color.copy(mix('#d9f3ff', '#ffdc79'));
    return true;
  }
  const corner = new T.Vector3();
  function hitAreas() {
    const w = host.clientWidth, h = host.clientHeight;
    return items.map(({ userData: { bounds: b } }) => {
      let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
      for (let i = 0; i < 8; i++) { corner.set(i & 1 ? b.max.x : b.min.x, i & 2 ? b.max.y : b.min.y, i & 4 ? b.max.z : b.min.z).project(camera); const x = (corner.x + 1) / 2 * w, y = (1 - corner.y) / 2 * h; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
      return [x0, y0, x1 - x0, y1 - y0, Math.round(b.max.z * 10) + 50];
    });
  }
  const eye = new T.Vector3(), dir = new T.Vector3(), lo = new T.Vector3(), ld = new T.Vector3(), va = new T.Vector3(), vb = new T.Vector3(), vc = new T.Vector3(), e1 = new T.Vector3(), e2 = new T.Vector3(), pv = new T.Vector3(), tv = new T.Vector3(), qv = new T.Vector3(), spot = new T.Vector3();
  function pick(cx, cy) {
    const r = host.getBoundingClientRect();
    eye.setFromMatrixPosition(camera.matrixWorld);
    dir.set((cx - r.left) / r.width * 2 - 1, 1 - (cy - r.top) / r.height * 2, 0.5).unproject(camera).sub(eye).normalize();
    let best = -1, near = Infinity;
    items.forEach((g, i) => g.traverse(m => {
      if (!m.isMesh || m.material.depthWrite === false || m.material.transparent) return;
      const inv = m.matrixWorld.clone().invert(), pos = m.geometry.attributes.position, idx = m.geometry.index, n = idx ? idx.count : pos.count;
      lo.copy(eye).applyMatrix4(inv); ld.copy(eye).add(dir).applyMatrix4(inv).sub(lo);
      if (!m.geometry.boundingSphere) m.geometry.computeBoundingSphere();
      const ball = m.geometry.boundingSphere; tv.subVectors(ball.center, lo);
      if (tv.sub(qv.copy(ld).multiplyScalar(tv.dot(ld) / ld.lengthSq())).lengthSq() > ball.radius * ball.radius) return;
      for (let k = 0; k < n; k += 3) {
        va.fromBufferAttribute(pos, idx ? idx.getX(k) : k); vb.fromBufferAttribute(pos, idx ? idx.getX(k + 1) : k + 1); vc.fromBufferAttribute(pos, idx ? idx.getX(k + 2) : k + 2);
        e1.subVectors(vb, va); e2.subVectors(vc, va); pv.crossVectors(ld, e2);
        const det = e1.dot(pv); if (Math.abs(det) < 1e-12) continue;
        tv.subVectors(lo, va); const u = tv.dot(pv) / det; if (u < 0 || u > 1) continue;
        qv.crossVectors(tv, e1); const v = ld.dot(qv) / det; if (v < 0 || u + v > 1) continue;
        const t = e2.dot(qv) / det; if (t <= 0) continue;
        const d = spot.copy(ld).multiplyScalar(t).add(lo).applyMatrix4(m.matrixWorld).distanceTo(eye);
        if (d < near) { near = d; best = i; }
      }
    }));
    return best;
  }
  function pose(t) {
    const d = new Date(), hands = items[4].userData.hands;
    hands[0].rotation.z = -(d.getHours() % 12 + d.getMinutes() / 60) * Math.PI / 6; hands[1].rotation.z = -d.getMinutes() * Math.PI / 30;
    items.forEach((g, i) => {
      const u = g.userData, hop = u.tap ? (performance.now() - u.tap) / 720 : 2; let y = 0, sq = 1, spin = 0;
      if (hop < 1) { const k = Math.sin(Math.min(1, hop * 1.25) * Math.PI); y = awake[i] ? k * 0.85 : 0; sq = 1 + (awake[i] ? Math.sin(hop * Math.PI * 3) * 0.09 * (1 - hop) : 0); spin = awake[i] ? Math.sin(hop * Math.PI * 2) * 0.28 : Math.sin(hop * Math.PI * 6) * 0.09 * (1 - hop); } else u.tap = 0;
      const base = [1, 0.92, 0.86, 1, 0.83, 1.02, 0.95, 1][i];
      g.position.y = plan.at[i][1] + y; g.scale.set(base / Math.sqrt(sq), base * sq, base / Math.sqrt(sq)); g.rotation.y = u.rest + spin;
      if (!awake[i]) return;
      const p = t / 1000 + i * 1.7, blink = u.blink || u.sway?.userData.blink || u.shade?.userData.blink;
      if (blink) { const m = p % 4.3 < 0.13 ? blink.shut : blink.open; if (blink.m.map !== m) blink.m.map = m; }
      if (u.sway) u.sway.rotation.z = Math.sin(p * 1.5) * (i ? 0.02 : 0.05);
      if (u.breathe) u.breathe.scale.y = 0.82 + Math.sin(p * 1.7) * 0.025;
      if (u.nod) u.nod.rotation.z = Math.sin(p * 1.1) * 0.025;
      if (u.knob) u.knob.rotation.y = Math.sin(p) * 0.6;
      u.steam?.forEach((s, k) => { const v = (p * 0.42 + k * 0.33) % 1; s.position.y = 1.95 + v * 0.75; s.material.opacity = Math.sin(v * Math.PI) * 0.7; });
    });
    sky.clouds.forEach((c, i) => { c.userData.x ??= c.position.x; c.position.x = c.userData.x + Math.sin(t / 9000 + i * 2) * 1.6; });
  }
  function draw(t) { pose(t); effect.render(scene, camera); onFrame(hitAreas()); }
  function loop(t) {
    if (gone) return; frame = requestAnimationFrame(loop);
    if (document.hidden || t - last < 15) return; last = t;
    now.x += (aim.x - now.x) * 0.07; now.y += (aim.y - now.y) * 0.07; place(); shade(); draw(t);
  }
  function dispose() { scene?.traverse(o => { o.geometry?.dispose(); if (o.material) { if (o.material.map && o.material.map !== wood && o.material.map !== paper) o.material.map.dispose(); o.material.dispose(); } }); }

  assemble();
  const watch = new ResizeObserver(resize); watch.observe(host);
  const move = e => { const r = host.getBoundingClientRect(); aim.x = Math.max(-1, Math.min(1, (e.clientX - r.left) / r.width * 2 - 1)); aim.y = Math.max(-1, Math.min(1, (e.clientY - r.top) / r.height * 2 - 1)); };
  const rest = e => { if (e.pointerType === 'mouse') aim.x = aim.y = 0; };
  if (!still) { host.addEventListener('pointermove', move); host.addEventListener('pointerleave', rest); frame = requestAnimationFrame(loop); }
  return {
    tap(i) { items[i].userData.tap = still ? 0 : performance.now(); },
    pick,
    night(on) { wantNight = on; if (still) { shade(true); draw(0); } },
    leave() { gone = true; cancelAnimationFrame(frame); watch.disconnect(); host.removeEventListener('pointermove', move); host.removeEventListener('pointerleave', rest); dispose(); wood.dispose(); paper.dispose(); steps.dispose(); renderer.dispose(); renderer.domElement.remove(); }
  };
}
