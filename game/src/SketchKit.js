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
let FOUND_KEYS = [];       // healed targets: right panel re-syncs to left
let NOW = 0;               // frame clock for living temporal differences
let RENDER_RIGHT = false;  // which panel is being drawn right now
const has = k => DIFFS.some(d => d[0] === k);
const healed = k => FOUND_KEYS.includes(k);
// Broken time runs backwards on the right until its target is healed:
// clock hands counter-rotate, faulty lamps stutter, sparks orbit.
const timeDirection = () =>
  RENDER_RIGHT && !healed('clock') ? -1 : 1;
const lampStutters = () =>
  RENDER_RIGHT && has('lamp') && !healed('lamp') &&
  (NOW % 3000) > 2550;
// Healthy variant rule: levels 1-3 heal back to the left picture;
// in the mended observatory the right picture is already the healed
// future, so found portal/moon/mood stay healed — only still-broken
// lamp and jar repair back to their left state.
const variantShown = (right, k) => right && has(k) &&
  (!healed(k) || (F === 3 && k !== 'lamp' && k !== 'jar'));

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
function contactShadow(a, b, w) {
  ell(a, b, w / 2, Math.max(3, w * .09)); fill('rgba(42,26,62,.28)');
}
function gear(a, b, r, c, teeth = 9, rot = 0) {
  // Real machined gear: toothed rim with bevel light, cut-out spokes,
  // brass hub and a hex axle bolt — never a flat eye-like disc.
  ell(a + 2, b + r * 1.08, r * .92, r * .18); fill('rgba(42,26,62,.22)');
  x.save(); x.translate(a, b); x.rotate(rot); x.beginPath();
  for (let i = 0; i < teeth; i++) {
    const t = i / teeth * Math.PI * 2, t2 = t + Math.PI / teeth;
    x.lineTo(Math.cos(t) * r, Math.sin(t) * r);
    x.lineTo(Math.cos(t + .16) * r * 1.24, Math.sin(t + .16) * r * 1.24);
    x.lineTo(Math.cos(t2 - .16) * r * 1.24, Math.sin(t2 - .16) * r * 1.24);
    x.lineTo(Math.cos(t2) * r, Math.sin(t2) * r);
  }
  x.closePath(); fill(c); stroke(INK, 2.6);
  circ(0, 0, r * .86); stroke('rgba(255,255,255,.5)', 3);
  circ(0, 0, r * .68); fill('rgba(0,0,0,.14)'); stroke(INK, 2);
  for (let i = 0; i < 5; i++) {
    const t = i / 5 * Math.PI * 2 + .4;
    circ(Math.cos(t) * r * .5, Math.sin(t) * r * .5, r * .17);
    fill('#fff3d6'); stroke(INK, 1.8);
    circ(Math.cos(t) * r * .5 - r * .05, Math.sin(t) * r * .5 - r * .05, r * .06);
    fill('rgba(0,0,0,.25)');
  }
  circ(0, 0, r * .3); fill('#c98a3c'); stroke(INK, 2.2);
  x.beginPath();
  for (let i = 0; i < 6; i++) {
    const t = i / 6 * Math.PI * 2;
    const px = Math.cos(t) * r * .17, py = Math.sin(t) * r * .17;
    i ? x.lineTo(px, py) : x.moveTo(px, py);
  }
  x.closePath(); fill('#8a5a2b'); stroke(INK, 1.8);
  circ(-r * .05, -r * .05, r * .05); fill('#ffe1a0');
  x.restore();
}
const JAR_CONTENTS = ['#ff8fab', '#ffb84d', '#3fb6c9', '#9b7ede', '#7ed957',
  '#4fe3a5', '#ffd93d', '#ff6b6b'];
function jar(a, b, w, h, c, lid = '#8a5a2b') {
  // Glass preserve jar: contents with pieces inside, paper label with
  // ruled lines, ridged screw lid, glass highlight and shelf shadow.
  contactShadow(a + w / 2, b + h + 2, w * 1.05);
  rr(a, b, w, h, 6); fill('rgba(210,240,250,.55)'); stroke(INK, 2.2);
  x.save(); rr(a + 2, b + 3, w - 4, h - 5, 5); x.clip();
  x.fillStyle = c; x.fillRect(a + 2, b + h * .22, w - 4, h * .78);
  x.fillStyle = 'rgba(0,0,0,.16)'; x.fillRect(a + w * .62, b, w * .38, h);
  const seed = Math.floor(a * 7 + b * 13) % 5;
  for (let i = 0; i < 6; i++) {
    circ(a + 6 + ((i * 11 + seed * 5) % Math.max(8, w - 12)),
         b + h * .34 + ((i * 13 + seed * 7) % Math.max(8, h * .52)), 3.2);
    fill('rgba(255,255,255,.4)');
  }
  x.fillStyle = 'rgba(255,255,255,.55)'; x.fillRect(a + 4, b + 4, 5, h - 10);
  x.restore();
  rr(a + 3, b + h * .42, w - 6, h * .34, 3); fill('#fff8e8'); stroke(INK, 1.6);
  line(a + 7, b + h * .54, a + w - 7, b + h * .54);
  line(a + 7, b + h * .66, a + w - 10, b + h * .66);
  stroke('rgba(42,26,62,.55)', 1.7);
  circ(a + w / 2, b + h * .47, 2.4); fill(c);
  rr(a + 1, b - 8, w - 2, 10, 3); fill(lid); stroke(INK, 2);
  for (let i = 0; i < 5; i++) {
    line(a + 5 + i * (w - 10) / 4, b - 7, a + 5 + i * (w - 10) / 4, b + 1);
    stroke('rgba(0,0,0,.3)', 1.6);
  }
  x.fillStyle = 'rgba(255,255,255,.4)'; x.fillRect(a + 4, b - 7, 5, 3);
}
function shelf(a, b, w) {
  // Wooden shelf board with grain, front edge and iron brackets.
  x.fillStyle = 'rgba(42,26,62,.25)'; x.fillRect(a + 4, b + 12, w, 6);
  rr(a, b, w, 12, 5); fill('#b07a45'); stroke(INK, 2.4);
  x.fillStyle = '#c98a52'; x.fillRect(a + 3, b + 2, w - 6, 4);
  x.strokeStyle = 'rgba(90,52,26,.55)'; x.lineWidth = 1.6;
  for (let i = 0; i < 4; i++) {
    line(a + 10 + i * w / 4, b + 8, a + 34 + i * w / 4, b + 8); x.stroke();
  }
  [a + 16, a + w - 16].forEach(px => {
    x.beginPath(); x.moveTo(px, b + 12); x.lineTo(px, b + 30);
    x.lineTo(px + 14, b + 12); x.closePath();
    fill('#5a4a6e'); stroke(INK, 2);
    circ(px + 3, b + 17, 2.4); fill('#d7dee8');
  });
}
function flagRow(a, b, w, cols, flip) {
  // Fabric bunting: sagging string, folded pennants with stitch line
  // and a shaded fold so each flag reads as cloth, not a triangle.
  x.beginPath(); x.moveTo(a, b);
  x.quadraticCurveTo(a + w / 2, b + 26, a + w, b + 10); stroke(INK, 2.4);
  for (let i = 0; i < 7; i++) {
    const t = (i + .5) / 7;
    const fx = a + t * w;
    const fy = b + (1 - t) * (1 - t) * 0 + 2 * (1 - t) * t * 26 + t * t * 10;
    let c = cols[i % cols.length];
    if (flip && i === 4) c = '#3157c9';
    x.beginPath(); x.moveTo(fx - 14, fy - 2); x.lineTo(fx + 14, fy);
    x.quadraticCurveTo(fx + 4, fy + 18, fx, fy + 32);
    x.quadraticCurveTo(fx - 5, fy + 16, fx - 14, fy - 2);
    x.closePath(); fill(c); stroke(INK, 2);
    x.beginPath(); x.moveTo(fx, fy); x.lineTo(fx, fy + 32);
    x.lineTo(fx + 14, fy); x.closePath(); fill('rgba(0,0,0,.16)');
    line(fx - 11, fy + 3, fx + 11, fy + 4); stroke('rgba(255,255,255,.65)', 1.6);
  }
}
function clockFace(a, b, r, hr, mn) {
  // Wall clock: wooden rim, printed numerals, minute ticks, shaped
  // hands with counterweight tails and a glass glint.
  ell(a + 3, b + r + 4, r * .8, 5); fill('rgba(42,26,62,.22)');
  circ(a, b, r + 5); fill('#8a5a2b'); stroke(INK, 3);
  circ(a, b, r + 1); fill('#c98a3c');
  circ(a, b, r - 3); fill('#fff8e8'); stroke(INK, 2.4);
  for (let i = 0; i < 60; i++) {
    const t = i / 60 * Math.PI * 2, big = i % 5 === 0;
    line(a + Math.cos(t) * (r - (big ? 11 : 8)), b + Math.sin(t) * (r - (big ? 11 : 8)),
         a + Math.cos(t) * (r - 5), b + Math.sin(t) * (r - 5));
    stroke(INK, big ? 2.6 : 1.2);
  }
  txt('12', a, b - r + 19, Math.max(11, r * .34), INK, 'center', 900);
  txt('3', a + r - 16, b + 1, Math.max(11, r * .34), INK, 'center', 900);
  txt('6', a, b + r - 18, Math.max(11, r * .34), INK, 'center', 900);
  txt('9', a - r + 16, b + 1, Math.max(11, r * .34), INK, 'center', 900);
  const spin = timeDirection() * (NOW % 12000) / 12000 * Math.PI * 2;
  const ha = (hr % 12) / 12 * Math.PI * 2 - Math.PI / 2 + spin / 12;
  const ma = mn / 60 * Math.PI * 2 - Math.PI / 2 + spin;
  line(a - Math.cos(ha) * r * .18, b - Math.sin(ha) * r * .18,
       a + Math.cos(ha) * r * .52, b + Math.sin(ha) * r * .52); stroke(INK, 5);
  line(a - Math.cos(ma) * r * .22, b - Math.sin(ma) * r * .22,
       a + Math.cos(ma) * r * .8, b + Math.sin(ma) * r * .8); stroke('#c0392b', 3.4);
  circ(a, b, 5); fill('#c98a3c'); stroke(INK, 2);
  x.beginPath(); x.arc(a - r * .34, b - r * .4, r * .5, Math.PI * 1.05, Math.PI * 1.45);
  stroke('rgba(255,255,255,.75)', 4);
}
function leafShape(a, b, s, ang, c) {
  x.save(); x.translate(a, b); x.rotate(ang);
  x.beginPath(); x.moveTo(0, 0);
  x.quadraticCurveTo(13 * s, -10 * s, 26 * s, 0);
  x.quadraticCurveTo(13 * s, 10 * s, 0, 0); x.closePath();
  fill(c); stroke(INK, 1.8);
  line(2 * s, 0, 23 * s, 0); stroke('rgba(20,80,44,.65)', 1.6);
  line(9 * s, 0, 13 * s, -5 * s); line(15 * s, 0, 19 * s, 5 * s);
  stroke('rgba(20,80,44,.45)', 1.2);
  x.restore();
}
function plant(a, b, s, flowers) {
  // Terracotta pot with rim, soil and saucer; branching stems carry
  // veined leaves and five-petal flowers, grounded by a shadow.
  contactShadow(a, b + 34 * s, 52 * s);
  ell(a, b + 31 * s, 22 * s, 5 * s); fill('#a85438'); stroke(INK, 2);
  x.beginPath(); x.moveTo(a - 17 * s, b); x.lineTo(a + 17 * s, b);
  x.lineTo(a + 13 * s, b + 29 * s); x.lineTo(a - 13 * s, b + 29 * s);
  x.closePath(); fill('#c96f4a'); stroke(INK, 2.4);
  x.fillStyle = 'rgba(0,0,0,.16)'; x.fillRect(a + 4 * s, b, 10 * s, 28 * s);
  rr(a - 19 * s, b - 7 * s, 38 * s, 10 * s, 3 * s); fill('#d9825f'); stroke(INK, 2.2);
  ell(a, b - 6 * s, 15 * s, 4 * s); fill('#4a3220');
  [[0, -40, -.5], [-14, -30, -2.4], [14, -32, -.7], [-8, -50, -1.9], [10, -54, -1.1]]
    .forEach(p => {
      x.beginPath(); x.moveTo(a, b - 6 * s);
      x.quadraticCurveTo(a + p[0] * .5 * s, b + p[1] * .6 * s,
                         a + p[0] * s, b + p[1] * s);
      stroke('#2e7d4f', 3.4 * s);
      leafShape(a + p[0] * s, b + p[1] * s, s, p[2],
                p[0] < 0 ? '#35a05e' : '#46bd74');
    });
  if (flowers) [[-18, -46], [8, -62], [24, -38]].forEach(p => {
    for (let i = 0; i < 5; i++) {
      const t = i / 5 * Math.PI * 2;
      circ(a + p[0] * s + Math.cos(t) * 5 * s, b + p[1] * s + Math.sin(t) * 5 * s,
           4.6 * s);
      fill('#ff6b9d'); stroke(INK, 1.4);
    }
    circ(a + p[0] * s, b + p[1] * s, 3.4 * s); fill('#ffd93d'); stroke(INK, 1.4);
  });
}
function crate(a, b, w, h, star) {
  // Wooden shipping crate: horizontal planks with grain and knots,
  // corner battens, nail heads, rope handles and a stencilled label.
  contactShadow(a + w / 2, b + h + 3, w * 1.04);
  rr(a, b, w, h, 5); fill('#d9a05b'); stroke(INK, 2.8);
  x.save(); rr(a, b, w, h, 5); x.clip();
  for (let i = 1; i < 3; i++) {
    x.fillStyle = i % 2 ? 'rgba(0,0,0,.07)' : 'rgba(255,255,255,.08)';
    x.fillRect(a, b + i * h / 3, w, h / 3);
    line(a, b + i * h / 3, a + w, b + i * h / 3);
    stroke('rgba(90,52,26,.6)', 2.2);
  }
  x.strokeStyle = 'rgba(120,74,38,.5)'; x.lineWidth = 1.5;
  for (let i = 0; i < 5; i++) {
    const gy = b + 8 + i * (h - 14) / 4;
    x.beginPath(); x.moveTo(a + 8, gy);
    x.quadraticCurveTo(a + w / 2, gy + 3, a + w - 8, gy - 2); x.stroke();
  }
  ell(a + w * .3, b + h * .3, 5, 3.4); stroke('rgba(90,52,26,.7)', 1.8);
  ell(a + w * .72, b + h * .72, 4.4, 3); stroke('rgba(90,52,26,.7)', 1.8);
  x.restore();
  [[a, b], [a + w - 11, b]].forEach(p => {
    rr(p[0], p[1], 11, h, 3); fill('#b07a45'); stroke(INK, 2.2);
  });
  rr(a, b, w, 10, 4); fill('#c98a52'); stroke(INK, 2.2);
  rr(a, b + h - 10, w, 10, 4); fill('#b07a45'); stroke(INK, 2.2);
  [[a + 5.5, b + 5], [a + w - 5.5, b + 5], [a + 5.5, b + h - 5],
   [a + w - 5.5, b + h - 5]].forEach(p => {
    circ(p[0], p[1], 2.2); fill('#5a4a6e'); stroke(INK, 1.2);
  });
  x.beginPath(); x.arc(a + 5, b + h / 2, 8, Math.PI * .5, Math.PI * 1.5);
  stroke('#8a5a2b', 3.4);
  x.beginPath(); x.arc(a + w - 5, b + h / 2, 8, -Math.PI * .5, Math.PI * .5);
  stroke('#8a5a2b', 3.4);
  if (star) {
    rr(a + w / 2 - 17, b + h / 2 - 17, 34, 34, 4);
    fill('#fff3d6'); stroke(INK, 2.2);
    txt('★', a + w / 2, b + h / 2 + 1, 30, '#e8a13c', 'center', 900);
  }
}
function stopwatch(a, b, r) {
  // Brass pocket stopwatch on a wall hook: crown, bow ring, dial
  // ticks, needle and glass glint — replaces the flat icon tile.
  line(a, b - r - 16, a, b - r - 4); stroke(INK, 3);
  circ(a, b - r - 4, 6); stroke('#c98a3c', 3.4);
  rr(a - 6, b - r - 2, 12, 9, 3); fill('#c98a3c'); stroke(INK, 2);
  ell(a + 2, b + r + 4, r * .8, 4); fill('rgba(42,26,62,.22)');
  circ(a, b, r); fill('#c98a3c'); stroke(INK, 2.8);
  circ(a, b, r - 5); fill('#fff8e8'); stroke(INK, 2);
  for (let i = 0; i < 12; i++) {
    const t = i / 12 * Math.PI * 2;
    line(a + Math.cos(t) * (r - 11), b + Math.sin(t) * (r - 11),
         a + Math.cos(t) * (r - 7), b + Math.sin(t) * (r - 7));
    stroke(INK, 1.8);
  }
  line(a, b, a + r * .45, b - r * .55); stroke('#c0392b', 3);
  circ(a, b, 3.6); fill(INK);
  x.beginPath(); x.arc(a - r * .3, b - r * .35, r * .55, Math.PI * 1.05, Math.PI * 1.4);
  stroke('rgba(255,255,255,.8)', 3.4);
}
