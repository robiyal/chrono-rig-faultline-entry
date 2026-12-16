// SketchKit — solid-shape drawing primitives and small props.
// Everything is filled vector shapes with ink outlines and two-tone
// cel shading; no images, no external assets. The shared context `x`
// is swapped only by the loupe, which re-renders a scene offscreen.
const canvas = document.getElementById('c');
let x = canvas.getContext('2d');
const mainCtx = x;
const INK = '#2a1a3e';
let F = 0;                 // current level index
let S = LEVELS[0];         // current level spec
let DIFFS = [];            // active difference targets for the level
const has = k => DIFFS.some(d => d[0] === k);

function rr(a, b, w, h, r) { x.beginPath(); x.roundRect(a, b, w, h, r); }
function circ(a, b, r) { x.beginPath(); x.arc(a, b, r, 0, 7); }
function ell(a, b, rx, ry) { x.beginPath(); x.ellipse(a, b, rx, ry, 0, 0, 7); }
function fill(c) { x.fillStyle = c; x.fill(); }
function stroke(c, w) { x.strokeStyle = c; x.lineWidth = w; x.stroke(); }
function line(a, b, c2, d) { x.beginPath(); x.moveTo(a, b); x.lineTo(c2, d); }
function txt(t, a, b, size, c, align = 'left', weight = 800) {
  x.fillStyle = c; x.font = `${weight} ${size}px system-ui,sans-serif`;
  x.textAlign = align; x.textBaseline = 'middle'; x.fillText(t, a, b);
}
function pill(a, b, w, h, c) { rr(a, b, w, h, h / 2); fill(c); stroke(INK, 2.8); }
function heart(a, b, s, c) {
  x.beginPath(); x.moveTo(a, b + s * .85);
  x.bezierCurveTo(a - s * 1.25, b + s * .1, a - s * .62, b - s * .95, a, b - s * .3);
  x.bezierCurveTo(a + s * .62, b - s * .95, a + s * 1.25, b + s * .1, a, b + s * .85);
  fill(c); stroke(INK, 2.4);
}
function gear(a, b, r, c, teeth = 9, rot = 0) {
  x.save(); x.translate(a, b); x.rotate(rot); x.beginPath();
  for (let i = 0; i < teeth; i++) {
    const t = i / teeth * Math.PI * 2, t2 = t + Math.PI / teeth;
    x.lineTo(Math.cos(t) * r, Math.sin(t) * r);
    x.lineTo(Math.cos(t + .18) * r * 1.22, Math.sin(t + .18) * r * 1.22);
    x.lineTo(Math.cos(t2 - .18) * r * 1.22, Math.sin(t2 - .18) * r * 1.22);
    x.lineTo(Math.cos(t2) * r, Math.sin(t2) * r);
  }
  x.closePath(); fill(c); stroke(INK, 2.6);
  circ(0, 0, r * .42); fill('#fff3d6'); stroke(INK, 2.4);
  circ(0, 0, r * .16); fill(INK); x.restore();
}
function jar(a, b, w, h, c, lid = '#8a5a2b') {
  rr(a, b, w, h, 5); fill(c); stroke(INK, 2.2);
  rr(a + 2, b - 7, w - 4, 9, 3); fill(lid); stroke(INK, 2);
  x.fillStyle = 'rgba(255,255,255,.45)'; x.fillRect(a + 4, b + 5, 5, h - 12);
}
function flagRow(a, b, w, cols, flip) {
  line(a, b, a + w, b + 14); stroke(INK, 2.4);
  for (let i = 0; i < 7; i++) {
    const fx = a + 14 + i * (w - 24) / 6, fy = b + 2 + i * 2;
    let c = cols[i % cols.length];
    if (flip && i === 4) c = '#3157c9';
    x.beginPath(); x.moveTo(fx - 13, fy); x.lineTo(fx + 13, fy + 2);
    x.lineTo(fx, fy + 30); x.closePath(); fill(c); stroke(INK, 2);
  }
}
function clockFace(a, b, r, hr, mn) {
  circ(a, b, r); fill('#fff8e8'); stroke(INK, 3);
  for (let i = 0; i < 12; i++) {
    const t = i / 12 * Math.PI * 2;
    line(a + Math.cos(t) * (r - 6), b + Math.sin(t) * (r - 6),
         a + Math.cos(t) * (r - 2), b + Math.sin(t) * (r - 2)); stroke(INK, 2);
  }
  const ha = (hr % 12) / 12 * Math.PI * 2 - Math.PI / 2;
  const ma = mn / 60 * Math.PI * 2 - Math.PI / 2;
  line(a, b, a + Math.cos(ha) * r * .5, b + Math.sin(ha) * r * .5); stroke(INK, 4);
  line(a, b, a + Math.cos(ma) * r * .78, b + Math.sin(ma) * r * .78);
  stroke('#c0392b', 3); circ(a, b, 4); fill(INK);
}
function plant(a, b, s, flowers) {
  rr(a - 16 * s, b, 32 * s, 30 * s, 4); fill('#c96f4a'); stroke(INK, 2.4);
  line(a, b, a, b - 34 * s); stroke('#2e7d4f', 4);
  [[-20, -30], [0, -46], [20, -30], [-12, -52], [14, -54]].forEach(p => {
    ell(a + p[0] * s, b + p[1] * s, 15 * s, 10 * s); fill('#3fae6a'); stroke(INK, 2);
  });
  if (flowers) [[-16, -44], [10, -60], [22, -36]].forEach(p => {
    circ(a + p[0] * s, b + p[1] * s, 6 * s); fill('#ff6b9d'); stroke(INK, 1.8);
    circ(a + p[0] * s, b + p[1] * s, 2.4 * s); fill('#ffd93d');
  });
}
function crate(a, b, w, h, star) {
  rr(a, b, w, h, 6); fill('#d9a05b'); stroke(INK, 2.8);
  line(a, b, a + w, b + h); line(a + w, b, a, b + h);
  stroke('rgba(42,26,62,.4)', 3);
  if (star) txt('★', a + w / 2, b + h / 2 + 1, 32, '#ffd93d', 'center', 900);
}
