// PortalRig — the time portal and the aged workshop wall behind it.
// The wall is seeded identically on both panels, so plaster, exposed
// brick and damp are texture, never a hidden difference. Brick patches
// and branching cracks grow with the level RISK and are patched over
// with fresh plaster once the timeline heals.
function portal(a, b, r, stage) {
  const cols = [['#7fe7ff', '#1b9fd8'], ['#c9a7ff', '#7a4fd0'],
    ['#ff9d9d', '#d83a4a'], ['#9dffc9', '#1fae6e']][stage];
  // Portal light spills onto wall and floor; orbiting motes turn to
  // angry sparks while the faultline stage is cracked.
  const spill = x.createRadialGradient(a, b, r * .4, a, b, r * 2.15);
  spill.addColorStop(0, cols[0] + '80');
  spill.addColorStop(1, cols[0] + '00');
  circ(a, b, r * 2.15); fill(spill);
  ell(a, Math.min(496, b + r + 74), r * 1.55, 24);
  fill(cols[0] + '66');
  for (let i = 0; i < 14; i++) {
    const t = NOW / (stage === 2 ? 420 : 900) + i * 2.4;
    const orbit = r * (1.18 + (i % 4) * .13);
    const px = a + Math.cos(t) * orbit, py = b + Math.sin(t) * orbit * .82;
    circ(px, py, stage === 2 ? 3.6 : 2.8);
    fill(stage === 2 ? '#ffd93d' : cols[0]);
    if (stage === 2) {
      line(px - 6, py, px + 6, py); line(px, py - 6, px, py + 6);
      stroke('rgba(255,217,61,.75)', 1.8);
    }
  }
  circ(a, b, r + 16); fill('#c98a3c'); stroke(INK, 3.6);
  for (let i = 0; i < 12; i++) {
    const t = i / 12 * Math.PI * 2;
    circ(a + Math.cos(t) * (r + 16), b + Math.sin(t) * (r + 16), 5);
    fill('#ffe1a0'); stroke(INK, 1.8);
  }
  const g = x.createRadialGradient(a - r * .3, b - r * .3, 8, a, b, r);
  g.addColorStop(0, '#ffffff'); g.addColorStop(.35, cols[0]);
  g.addColorStop(1, cols[1]);
  circ(a, b, r); fill(g); stroke(INK, 3);
  x.save(); circ(a, b, r); x.clip();
  for (let i = 0; i < 4; i++) {
    x.beginPath(); x.arc(a, b, r * (.28 + i * .2), i * 1.3, i * 1.3 + 3.6);
    stroke('rgba(255,255,255,.75)', 5);
  }
  if (stage >= 1) {
    x.beginPath(); x.moveTo(a - r * .7, b - r * .75);
    [[-.35, -.4], [-.5, -.1], [-.15, .15], [-.3, .5], [.05, .8]]
      .forEach(p => x.lineTo(a + p[0] * r, b + p[1] * r));
    stroke(stage === 2 ? '#fff' : 'rgba(255,255,255,.85)', stage === 2 ? 5 : 3);
  }
  if (stage === 2) {
    x.beginPath(); x.moveTo(a + r * .75, b - r * .6);
    [[.4, -.3], [.55, 0], [.25, .35], [.45, .7]]
      .forEach(p => x.lineTo(a + p[0] * r, b + p[1] * r));
    stroke('#fff', 5);
    for (let i = 0; i < 7; i++) {
      const t = i * 2.4;
      circ(a + Math.cos(t) * r * .8, b + Math.sin(t) * r * .8, 4); fill('#ffd93d');
    }
  }
  if (stage === 3) { circ(a, b, r * .16); fill('rgba(255,255,255,.85)'); }
  x.restore();
}
function rng(seed) {
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}
function crackPath(a, b, len, ang, r, depth, w) {
  let px = a, py = b;
  const seg = 5 + Math.floor(r() * 3);
  x.beginPath(); x.moveTo(px, py);
  for (let i = 0; i < seg; i++) {
    ang += (r() - .5) * .85;
    const d = len / seg * (0.7 + r() * .6);
    px += Math.cos(ang) * d; py += Math.sin(ang) * d; x.lineTo(px, py);
    if (depth < 2 && r() < .5) {
      const bx = px, by = py, ba = ang + (r() < .5 ? -1 : 1) * (.6 + r() * .7);
      x.moveTo(bx, by);
      let qx = bx, qy = by;
      for (let j = 0; j < 3; j++) {
        qx += Math.cos(ba + (r() - .5) * .6) * len * .09;
        qy += Math.sin(ba + (r() - .5) * .6) * len * .09;
        x.lineTo(qx, qy);
      }
      x.moveTo(px, py);
    }
  }
  stroke('rgba(74,52,38,.78)', w);
  stroke('rgba(255,250,235,.35)', Math.max(1, w * .4));
}
function brickPatch(cx, cy, w, h, seed, dark) {
  const r = rng(seed);
  const pts = [], n = 11;
  for (let i = 0; i < n; i++) {
    const t = i / n * Math.PI * 2, rad = .72 + r() * .38;
    pts.push([cx + Math.cos(t) * w / 2 * rad, cy + Math.sin(t) * h / 2 * rad]);
  }
  const outline = () => {
    x.beginPath(); x.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i <= n; i++) {
      const p = pts[i % n], q = pts[(i - 1) % n];
      x.quadraticCurveTo(q[0], q[1], (q[0] + p[0]) / 2, (q[1] + p[1]) / 2);
    }
    x.closePath();
  };
  x.save(); outline(); x.clip();
  x.fillStyle = dark ? '#8a6a58' : '#cbb59a';
  x.fillRect(cx - w / 2, cy - h / 2, w, h);
  const bh = 17, bw = 44;
  const bcols = dark ? ['#7a3b30', '#8a4638', '#6e342a', '#93503e']
    : ['#b85a40', '#c96a48', '#a84e38', '#d17854'];
  let row = 0;
  for (let by = cy - h / 2 - 4; by < cy + h / 2; by += bh + 4, row++) {
    const off = (row % 2) * bw / 2;
    for (let bx = cx - w / 2 - bw + off; bx < cx + w / 2; bx += bw + 4) {
      rr(bx + 1, by + 1, bw - 2, bh - 2, 3);
      fill(bcols[Math.floor(r() * bcols.length)]);
      x.fillStyle = 'rgba(0,0,0,.16)'; x.fillRect(bx + 1, by + bh - 5, bw - 2, 4);
      x.fillStyle = 'rgba(255,255,255,.14)'; x.fillRect(bx + 3, by + 2, bw - 8, 3);
      for (let s = 0; s < 4; s++) {
        circ(bx + 5 + r() * (bw - 10), by + 3 + r() * (bh - 6), 1.4);
        fill('rgba(60,30,20,.35)');
      }
    }
  }
  x.restore();
  outline(); stroke('rgba(90,64,44,.65)', 3); stroke('rgba(255,248,230,.55)', 1.4);
  for (let i = 0; i < 7; i++) {
    circ(cx + (r() - .5) * w, cy + h / 2 + 4 + r() * 10, 2 + r() * 3);
    fill(dark ? '#7a5a48' : '#d9c3a3');
  }
}
function dampStain(a, b, w, h, seed, alpha) {
  const r = rng(seed);
  x.save(); x.globalAlpha = alpha;
  for (let i = 0; i < 6; i++) {
    ell(a + (r() - .5) * w * .5, b + (r() - .5) * h * .5,
        w * (.28 + r() * .25), h * (.3 + r() * .3));
    fill(i % 2 ? '#9a8266' : '#b39a76');
  }
  x.restore();
  for (let i = 0; i < 4; i++) {
    const dx = a + (r() - .5) * w * .7;
    line(dx, b, dx + (r() - .5) * 6, b + h * (.5 + r() * .6));
    stroke(`rgba(110,86,60,${alpha * .8})`, 3);
  }
}
function backWall() {
  const dark = F === 3, r = rng(700 + F * 131);
  x.fillStyle = S.wall; x.fillRect(0, 0, 600, 402);
  for (let i = 0; i < 26; i++) {
    ell(r() * 600, r() * 400, 40 + r() * 90, 26 + r() * 60);
    fill(r() < .5 ? 'rgba(255,255,255,.10)' : 'rgba(120,88,56,.08)');
  }
  x.strokeStyle = 'rgba(90,64,44,.16)'; x.lineWidth = 2;
  [104, 208, 312].forEach(yy => { line(0, yy, 600, yy); x.stroke(); });
  x.fillStyle = dark ? '#3a2c5e' : '#a8763e'; x.fillRect(0, 386, 600, 16);
  x.strokeStyle = 'rgba(42,26,62,.5)'; line(0, 386, 600, 386); x.stroke();
  dampStain(52, 368, 150, 90, 11, .30); dampStain(560, 356, 140, 110, 23, .28);
  dampStain(112, 222, 170, 60, 37, .20); dampStain(470, 44, 190, 70, 41, .16);
  if (F === 0) { brickPatch(540, 322, 116, 86, 101, false); brickPatch(332, 258, 104, 72, 103, false); }
  if (F === 1) { brickPatch(88, 330, 128, 104, 201, false); brickPatch(508, 352, 150, 96, 203, false); brickPatch(300, 120, 110, 72, 207, false); }
  if (F === 2) {
    brickPatch(96, 300, 150, 130, 301, false); brickPatch(512, 286, 168, 140, 303, false);
    brickPatch(300, 330, 150, 96, 307, false); brickPatch(300, 196, 120, 62, 309, false);
  }
  if (F === 3) {
    [[96, 352, 120, 88], [512, 356, 128, 92]].forEach(p => {
      rr(p[0] - p[2] / 2, p[1] - p[3] / 2, p[2], p[3], 10);
      fill('#5d4a8e'); stroke('rgba(220,200,255,.4)', 2.4);
      for (let i = 0; i < 4; i++) {
        line(p[0] - p[2] / 2 + 8, p[1] - p[3] / 2 + 14 + i * 20,
             p[0] + p[2] / 2 - 8, p[1] - p[3] / 2 + 8 + i * 20);
        stroke('rgba(255,255,255,.14)', 5);
      }
    });
    brickPatch(556, 128, 64, 88, 407, true);
  }
  const cracks = [
    [[540, 276, 1.35], [332, 218, 1.5], [392, 120, .5], [120, 240, 1.1], [560, 180, 1.7], [300, 40, .9]],
    [[92, 282, 1.2], [508, 306, 1.55], [300, 158, .6], [150, 90, 1.0], [452, 240, 1.7], [220, 40, .9]],
    [[96, 238, 1.3], [512, 220, 1.5], [300, 290, .5], [180, 180, 1.1], [420, 150, 1.7], [300, 168, .9]],
    [[96, 310, 1.2], [512, 314, 1.5], [300, 120, .6], [150, 240, 1.0], [452, 240, 1.7], [220, 40, .9]],
  ][F];
  const nC = [2, 4, 6, 2][F], scale = [.55, .85, 1.3, .4][F];
  for (let i = 0; i < nC; i++) {
    const c = cracks[i];
    crackPath(c[0], c[1], (90 + i * 22) * scale, c[2], rng(300 + i * 17 + F), 0, F === 2 ? 3.2 : 2.4);
  }
  if (F >= 2) crackPath(452, 120, 150, 1.9, rng(999), 0, 3.6);
  [[236, 66], [420, 150], [150, 300], [574, 262], [96, 330], [352, 262]].forEach((p, i) => {
    circ(p[0], p[1], 3); fill('rgba(60,40,26,.8)');
    line(p[0], p[1] + 3, p[0] + 2, p[1] + 16); stroke('rgba(110,86,60,.35)', 2.4);
    if (i % 2 === 0) {
      x.beginPath(); x.arc(p[0], p[1] - 4, 9, Math.PI * 1.15, Math.PI * 1.85);
      stroke('rgba(90,64,44,.4)', 2.4);
    }
  });
  for (let i = 0; i < 130; i++) {
    circ(r() * 600, r() * 400, 1.2);
    fill(r() < .5 ? 'rgba(90,64,44,.16)' : 'rgba(255,255,255,.16)');
  }
}
