// CrewCast — the operator, the tiny crew, and the location animals.
// Crew members stand on two full trouser legs with socks, shoes and a
// contact shadow; the operator stands the same way, in indigo
// trousers and brown boots under her shortened coat, her pose
// changing per location while her identity (bun, goggles, teal coat,
// brass rig) stays put.
function cat(a, b, s, c, flip) {
  // Standing cat on four readable legs with paws and toe lines,
  // striped tail curled up, inner ears, whiskers and contact shadow.
  x.save(); x.translate(a, b); x.scale(flip ? -s : s, s);
  ell(0, 25, 34, 6); fill('rgba(42,26,62,.28)');
  x.beginPath(); x.moveTo(-24, -2);
  x.quadraticCurveTo(-46, -18, -38, -42); stroke(c, 9); stroke(INK, 1.6);
  [-30, -24, -18].forEach((ty, i) => {
    line(-40 + i * 3, ty - 8, -33 + i * 3, ty - 2);
    stroke('rgba(42,26,62,.45)', 2.6);
  });
  [[-19, 1], [-8, 0], [12, 0], [21, 1]].forEach(L => {
    const lx = L[0], lift = L[1] * 2;
    x.beginPath(); x.moveTo(lx - 4.4, 6); x.lineTo(lx + 4.4, 6);
    x.lineTo(lx + 3.6, 20 - lift); x.lineTo(lx - 3.6, 20 - lift);
    x.closePath(); fill(c); stroke(INK, 2);
    ell(lx + 2.5, 22 - lift, 7, 3.6); fill(c); stroke(INK, 2);
    line(lx + 5, 20 - lift, lx + 5, 24 - lift);
    line(lx + 8, 20 - lift, lx + 8, 23.4 - lift);
    stroke('rgba(42,26,62,.55)', 1.4);
  });
  ell(0, 0, 27, 15.5); fill(c); stroke(INK, 2.4);
  ell(4, 6, 17, 8); fill('rgba(255,255,255,.35)');
  [-14, -4, 6].forEach(sx => {
    x.beginPath(); x.arc(sx, -8, 7, Math.PI * 1.08, Math.PI * 1.62);
    stroke('rgba(42,26,62,.4)', 2.6);
  });
  circ(25, -13, 13.5); fill(c); stroke(INK, 2.4);
  x.beginPath();
  x.moveTo(15, -23); x.lineTo(17, -36); x.lineTo(25, -25);
  x.moveTo(27, -25); x.lineTo(35, -35); x.lineTo(36, -21);
  fill(c); stroke(INK, 2.2);
  x.beginPath(); x.moveTo(18.4, -27); x.lineTo(19.4, -32); x.lineTo(23, -26);
  x.moveTo(29.6, -27); x.lineTo(33, -31.6); x.lineTo(33.8, -24.4);
  fill('#ffb3c9');
  circ(20.5, -14, 2.4); fill(INK); circ(29.5, -14, 2.4); fill(INK);
  circ(19.8, -14.8, .8); fill('#fff'); circ(28.8, -14.8, .8); fill('#fff');
  x.beginPath(); x.moveTo(22.6, -8.6); x.lineTo(27.4, -8.6); x.lineTo(25, -5.8);
  x.closePath(); fill('#e86a7a'); stroke(INK, 1.2);
  x.beginPath(); x.arc(25, -5.4, 4.4, .1 * Math.PI, .9 * Math.PI);
  stroke(INK, 1.7);
  [[13, -8, 4, -10], [13, -5, 4, -4], [37, -8, 45, -10], [37, -5, 45, -4]]
    .forEach(wl => { line(wl[0], wl[1], wl[2], wl[3]);
      stroke('rgba(42,26,62,.6)', 1.4); });
  x.restore();
}
function owl(a, b, s, awake) {
  ell(a, b + 34 * s, 24 * s, 6 * s); fill('rgba(42,26,62,.28)');
  ell(a, b, 20 * s, 26 * s); fill(awake ? '#8a5a9e' : '#b08968'); stroke(INK, 2.6);
  [-1, 1].forEach(side => {
    x.beginPath();
    x.moveTo(a + side * 13 * s, b - 14 * s);
    x.quadraticCurveTo(a + side * 24 * s, b + 4 * s, a + side * 15 * s, b + 22 * s);
    x.quadraticCurveTo(a + side * 9 * s, b + 4 * s, a + side * 13 * s, b - 14 * s);
    fill(awake ? '#6e4484' : '#8f6f4e'); stroke(INK, 2);
    for (let i = 0; i < 3; i++) {
      x.beginPath();
      x.arc(a + side * (15 - i * 1.5) * s, b + (2 + i * 7) * s, 5 * s,
            Math.PI * .15, Math.PI * .85);
      stroke('rgba(42,26,62,.5)', 1.7);
    }
  });
  ell(a, b + 8 * s, 13 * s, 16 * s); fill('#f2e2c4'); stroke(INK, 2);
  for (let r2 = 0; r2 < 3; r2++) for (let i = 0; i < 3; i++) {
    x.beginPath();
    x.arc(a + (i - 1) * 8 * s, b + (2 + r2 * 8) * s, 4.4 * s,
          Math.PI * .1, Math.PI * .9);
    stroke('rgba(138,90,43,.6)', 1.6);
  }
  x.beginPath();
  x.moveTo(a - 16 * s, b - 20 * s); x.lineTo(a - 10 * s, b - 34 * s);
  x.lineTo(a - 2 * s, b - 22 * s);
  x.moveTo(a + 16 * s, b - 20 * s); x.lineTo(a + 10 * s, b - 34 * s);
  x.lineTo(a + 2 * s, b - 22 * s);
  fill(awake ? '#8a5a9e' : '#b08968'); stroke(INK, 2.2);
  if (awake) {
    circ(a - 8 * s, b - 10 * s, 6 * s); fill('#fff'); stroke(INK, 2);
    circ(a + 8 * s, b - 10 * s, 6 * s); fill('#fff'); stroke(INK, 2);
    circ(a - 8 * s, b - 10 * s, 2.6 * s); fill(INK);
    circ(a + 8 * s, b - 10 * s, 2.6 * s); fill(INK);
  } else {
    line(a - 13 * s, b - 10 * s, a - 3 * s, b - 10 * s);
    line(a + 3 * s, b - 10 * s, a + 13 * s, b - 10 * s); stroke(INK, 2.6);
  }
  x.beginPath(); x.moveTo(a - 4 * s, b - 2 * s); x.lineTo(a + 4 * s, b - 2 * s);
  x.lineTo(a, b + 4 * s); x.closePath(); fill('#f0a832'); stroke(INK, 1.8);
  [-9, 9].forEach(dx => {
    line(a + dx * s, b + 22 * s, a + dx * s, b + 30 * s);
    stroke('#e8a13c', 4.4 * s);
    [-6, 0, 6].forEach(toe => {
      x.beginPath();
      x.moveTo(a + dx * s, b + 30 * s);
      x.quadraticCurveTo(a + (dx + toe) * s, b + 34 * s,
                         a + (dx + toe * 1.5) * s, b + 32 * s);
      stroke('#e8a13c', 3 * s);
      circ(a + (dx + toe * 1.5) * s, b + 32 * s, 1.7 * s); fill(INK);
    });
  });
}
function pigeon(a, b, s, c, flip) {
  // Pigeon with fanned tail feathers, layered wing, iridescent neck
  // patch, cere and beak, and two red feet with spread toes.
  x.save(); x.translate(a, b); x.scale(flip ? -s : s, s);
  ell(0, 25, 26, 5.5); fill('rgba(42,26,62,.28)');
  for (let i = 0; i < 4; i++) {
    x.save(); x.translate(-18, 2); x.rotate(-.32 + i * .2);
    rr(-26, -3.4, 27, 6.8, 3); fill(c); stroke(INK, 1.8);
    line(-24, 0, -3, 0); stroke('rgba(42,26,62,.45)', 1.4);
    x.restore();
  }
  [[-7, 0], [8, 1]].forEach(L => {
    const lx = L[0], lift = L[1] * 2;
    line(lx, 11, lx, 21 - lift); stroke('#d94f63', 4);
    [-7, 0, 7].forEach(toe => {
      line(lx, 21 - lift, lx + toe, 24.5 - lift);
      stroke('#d94f63', 2.8);
    });
  });
  ell(0, 0, 24, 15); fill(c); stroke(INK, 2.4);
  ell(6, 6, 15, 8); fill('rgba(255,255,255,.32)');
  x.beginPath(); x.moveTo(-16, -8);
  x.quadraticCurveTo(4, -16, 16, -4);
  x.quadraticCurveTo(2, 8, -14, 6);
  x.quadraticCurveTo(-20, 0, -16, -8); x.closePath();
  fill('rgba(42,26,62,.18)'); stroke(INK, 2);
  for (let i = 0; i < 3; i++) {
    x.beginPath(); x.moveTo(-12 + i * 3, -4 + i * 4);
    x.quadraticCurveTo(2, -8 + i * 5, 13 - i * 2, -2 + i * 3);
    stroke('rgba(42,26,62,.5)', 1.7);
  }
  circ(22, -12, 11); fill(c); stroke(INK, 2.4);
  x.beginPath(); x.arc(17, -6, 8, Math.PI * .1, Math.PI * .95);
  stroke('#2fae8e', 5);
  x.beginPath(); x.arc(17, -6, 8, Math.PI * .35, Math.PI * .8);
  stroke('#9b7ede', 3);
  ell(30, -13, 4.6, 3.4); fill('#f2e2c4'); stroke(INK, 1.4);
  x.beginPath(); x.moveTo(32, -14); x.lineTo(44, -10); x.lineTo(32, -6.4);
  x.closePath(); fill('#8a7a8e'); stroke(INK, 1.8);
  line(33, -10.4, 42, -10); stroke(INK, 1.4);
  circ(24, -15, 3.6); fill('#ff8c42'); stroke(INK, 1.4);
  circ(24, -15, 1.9); fill(INK); circ(23.2, -15.8, .7); fill('#fff');
  x.restore();
}
function worker(a, b, s, shirt, skin, hat, tool) {
  const pants = { '#ff8c42': '#3157c9', '#3fb6c9': '#5b3a8e',
    '#7ed957': '#8a5a2b', '#ffd93d': '#0e7c86' }[shirt] || '#3157c9';
  const step = tool === 'broom' ? 7 : tool === 'gear' ? 3 : 5;
  ell(a, b + 17 * s, 24 * s, 6 * s); fill('rgba(42,26,62,.28)');
  [[-9, -13, 0], [9, 13 + step, step * .4]].forEach(L => {
    const hip = a + L[0] * s, ank = a + L[1] * s, dy = L[2] * s;
    x.beginPath(); x.moveTo(hip - 6.5 * s, b - 14 * s);
    x.lineTo(hip + 6.5 * s, b - 14 * s);
    x.lineTo(ank + 5 * s, b + 7 * s + dy); x.lineTo(ank - 5 * s, b + 7 * s + dy);
    x.closePath(); fill(pants); stroke(INK, 2.2);
    x.fillStyle = 'rgba(0,0,0,.18)'; x.fillRect(hip + 1 * s, b - 14 * s, 5 * s, 20 * s);
    rr(ank - 5 * s, b + 5 * s + dy, 10 * s, 5 * s, 2 * s);
    fill('#fff3d6'); stroke(INK, 1.6);
    ell(ank + 3 * s, b + 13 * s + dy, 10 * s, 5 * s); fill('#4a2c1a'); stroke(INK, 2);
    x.fillStyle = 'rgba(255,255,255,.5)';
    x.fillRect(ank - 4 * s, b + 15.5 * s + dy, 15 * s, 2.4 * s);
  });
  rr(a - 15 * s, b - 52 * s, 30 * s, 42 * s, 9 * s); fill(shirt); stroke(INK, 2.4);
  x.fillStyle = 'rgba(0,0,0,.14)'; x.fillRect(a + 3 * s, b - 52 * s, 12 * s, 42 * s);
  x.fillStyle = 'rgba(255,255,255,.28)'; x.fillRect(a - 13 * s, b - 50 * s, 6 * s, 38 * s);
  rr(a - 15 * s, b - 17 * s, 30 * s, 8 * s, 3 * s); fill('#6e4525'); stroke(INK, 2);
  rr(a - 4 * s, b - 16 * s, 8 * s, 6 * s, 2 * s); fill('#ffd93d'); stroke(INK, 1.6);
  const handL = tool === 'broom' ? [a - 24 * s, b - 18 * s] : [a - 27 * s, b - 26 * s];
  const handR = tool === 'jar' ? [a + 27 * s, b - 38 * s] : [a + 29 * s, b - 30 * s];
  [[a - 13 * s, b - 46 * s, handL], [a + 13 * s, b - 46 * s, handR]].forEach(A => {
    line(A[0], A[1], (A[0] + A[2][0]) / 2, (A[1] + A[2][1]) / 2); stroke(shirt, 9 * s);
    line((A[0] + A[2][0]) / 2, (A[1] + A[2][1]) / 2, A[2][0], A[2][1]);
    stroke(skin, 6.5 * s);
    circ(A[2][0], A[2][1], 4.6 * s); fill(skin); stroke(INK, 1.8);
  });
  circ(a - 15 * s, b - 66 * s, 4.5 * s); fill(skin); stroke(INK, 2);
  circ(a + 15 * s, b - 66 * s, 4.5 * s); fill(skin); stroke(INK, 2);
  circ(a, b - 66 * s, 15 * s); fill(skin); stroke(INK, 2.4);
  if (!hat) {
    x.beginPath(); x.arc(a, b - 69 * s, 15 * s, Math.PI * 1.05, Math.PI * 1.95);
    x.quadraticCurveTo(a, b - 80 * s, a - 15 * s, b - 69 * s);
    x.closePath(); fill('#4a2c1a'); stroke(INK, 2);
  }
  circ(a - 5 * s, b - 67 * s, 1.9 * s); fill(INK);
  circ(a + 5 * s, b - 67 * s, 1.9 * s); fill(INK);
  circ(a - 5.7 * s, b - 67.7 * s, .7 * s); fill('#fff');
  circ(a + 4.3 * s, b - 67.7 * s, .7 * s); fill('#fff');
  x.beginPath(); x.arc(a, b - 61 * s, 6 * s, .15 * Math.PI, .85 * Math.PI);
  stroke(INK, 2);
  ell(a - 10 * s, b - 61 * s, 3.6 * s, 2.4 * s); fill('rgba(255,120,120,.5)');
  ell(a + 10 * s, b - 61 * s, 3.6 * s, 2.4 * s); fill('rgba(255,120,120,.5)');
  if (hat) {
    ell(a, b - 78 * s, 19 * s, 6 * s); fill(hat); stroke(INK, 2.2);
    rr(a - 12 * s, b - 92 * s, 24 * s, 15 * s, 5 * s); fill(hat); stroke(INK, 2.2);
    x.fillStyle = 'rgba(0,0,0,.16)'; x.fillRect(a + 2 * s, b - 92 * s, 10 * s, 15 * s);
  }
  if (tool === 'gear') gear(a + 38 * s, b - 34 * s, 13 * s, '#e0a83c', 8, .4);
  if (tool === 'wrench') {
    line(a + 29 * s, b - 30 * s, a + 43 * s, b - 45 * s); stroke('#7d8aa0', 6.5 * s);
    line(a + 30 * s, b - 32 * s, a + 42 * s, b - 45 * s);
    stroke('rgba(255,255,255,.65)', 2 * s);
    x.beginPath(); x.arc(a + 47 * s, b - 49 * s, 7.5 * s, .7, 5.5);
    stroke('#7d8aa0', 5.5 * s);
    x.beginPath(); x.arc(a + 47 * s, b - 49 * s, 7.5 * s, .7, 5.5);
    stroke(INK, 1.4 * s);
  }
  if (tool === 'jar') jar(a + 24 * s, b - 52 * s, 17 * s, 24 * s, '#3fb6c9');
  if (tool === 'broom') {
    line(a + 29 * s, b - 30 * s, a + 40 * s, b + 12 * s); stroke('#8a5a2b', 4 * s);
    x.beginPath(); x.moveTo(a + 40 * s, b + 12 * s);
    x.lineTo(a + 28 * s, b + 26 * s); x.lineTo(a + 52 * s, b + 26 * s);
    x.closePath(); fill('#e8c85a'); stroke(INK, 2);
  }
}
function operatorArm(a, b, s, side, hx, hy) {
  line(a + side * 44 * s, b - 84 * s, hx, hy); stroke('#0799a8', 17 * s);
  line(a + side * 44 * s, b - 88 * s, hx, hy - 4 * s);
  stroke('rgba(255,220,150,.55)', 5 * s);
  circ(hx, hy, 10 * s); fill('#f2b98a'); stroke(INK, 2.4);
}
function operatorLegs(a, b, s) {
  // Two full legs under the coat: tapered indigo trousers with a
  // cel-shaded side and turned-up cuffs, cream socks, brown boots
  // with toe caps and sole shine, grounded on a contact shadow.
  // The stance shifts per location — one boot steps forward — and
  // in the observatory both boots clear the jar crew in front.
  const stance = [[-27, 29, 0], [-29, 27, 3], [-30, 30, 0], [-17, 35, 3]][F];
  ell(a + 2 * s, b + 43 * s, 60 * s, 10 * s); fill('rgba(42,26,62,.3)');
  [[-19, stance[0], 0], [19, stance[1], stance[2]]].forEach(L => {
    const hip = a + L[0] * s, ank = a + L[1] * s, lift = L[2] * s;
    x.beginPath(); x.moveTo(hip - 13 * s, b - 22 * s);
    x.lineTo(hip + 13 * s, b - 22 * s);
    x.lineTo(ank + 10 * s, b + 24 * s - lift);
    x.lineTo(ank - 10 * s, b + 24 * s - lift);
    x.closePath(); fill('#3a2a6e'); stroke(INK, 3);
    x.beginPath(); x.moveTo(hip + 3 * s, b - 22 * s);
    x.lineTo(hip + 13 * s, b - 22 * s);
    x.lineTo(ank + 10 * s, b + 24 * s - lift);
    x.lineTo(ank + 2 * s, b + 24 * s - lift);
    x.closePath(); fill('rgba(0,0,0,.22)');
    line(hip - 6 * s, b - 16 * s, ank - 5 * s, b + 16 * s - lift);
    stroke('rgba(255,255,255,.28)', 3 * s);
    rr(ank - 11 * s, b + 18 * s - lift, 22 * s, 9 * s, 3 * s);
    fill('#5b3a8e'); stroke(INK, 2.4);
    rr(ank - 9 * s, b + 26 * s - lift, 18 * s, 7 * s, 3 * s);
    fill('#fff3d6'); stroke(INK, 2.2);
    x.beginPath();
    x.moveTo(ank - 11 * s, b + 32 * s - lift);
    x.lineTo(ank + 8 * s, b + 32 * s - lift);
    x.quadraticCurveTo(ank + 24 * s, b + 33 * s - lift,
                       ank + 24 * s, b + 40 * s - lift);
    x.lineTo(ank - 11 * s, b + 40 * s - lift);
    x.closePath(); fill('#6e4525'); stroke(INK, 2.8);
    x.beginPath(); x.arc(ank + 15 * s, b + 37 * s - lift, 8 * s,
                         Math.PI * 1.05, Math.PI * 1.7);
    stroke('rgba(255,225,160,.8)', 3 * s);
    line(ank - 11 * s, b + 40 * s - lift, ank + 24 * s, b + 40 * s - lift);
    stroke('#3a2412', 4 * s);
  });
}
function operator(a, b, s, mood) {
  // Warm halo behind the operator lifts the teal coat off the wall at
  // thumbnail size; identical on both panels, never a difference.
  const halo = x.createRadialGradient(a, b - 84 * s, 18 * s, a, b - 84 * s, 118 * s);
  halo.addColorStop(0, 'rgba(255,238,196,.55)');
  halo.addColorStop(1, 'rgba(255,238,196,0)');
  ell(a, b - 84 * s, 92 * s, 118 * s); fill(halo);
  operatorLegs(a, b, s);
  rr(a - 46 * s, b - 96 * s, 92 * s, 82 * s, 20 * s); fill('#0799a8'); stroke(INK, 3.4);
  x.save(); rr(a - 46 * s, b - 96 * s, 92 * s, 82 * s, 20 * s); x.clip();
  x.fillStyle = 'rgba(0,60,80,.20)'; x.fillRect(a + 18 * s, b - 96 * s, 28 * s, 82 * s);
  x.fillStyle = 'rgba(255,205,110,.45)'; x.fillRect(a - 46 * s, b - 96 * s, 15 * s, 82 * s);
  // Coat lapels, centre seam and hem stitching so the torso reads as
  // a worn garment rather than a flat sticker block.
  x.beginPath(); x.moveTo(a - 22 * s, b - 96 * s); x.lineTo(a, b - 66 * s);
  x.lineTo(a - 34 * s, b - 62 * s); x.closePath(); fill('#0bb3c4');
  x.beginPath(); x.moveTo(a + 22 * s, b - 96 * s); x.lineTo(a, b - 66 * s);
  x.lineTo(a + 34 * s, b - 62 * s); x.closePath(); fill('#067d8f');
  line(a, b - 66 * s, a, b - 14 * s); stroke('rgba(42,26,62,.5)', 2.4);
  x.setLineDash([5 * s, 4 * s]);
  line(a - 40 * s, b - 20 * s, a + 40 * s, b - 20 * s);
  stroke('rgba(255,240,200,.8)', 2.2); x.setLineDash([]);
  x.restore();
  rr(a - 46 * s, b - 96 * s, 92 * s, 82 * s, 20 * s); stroke(INK, 3.4);
  // Brass collar clasp where the lapels meet.
  circ(a, b - 68 * s, 6 * s); fill('#e0a83c'); stroke(INK, 2.2);
  circ(a - 2 * s, b - 70 * s, 2 * s); fill('#fff3d6');
  rr(a - 34 * s, b - 60 * s, 68 * s, 44 * s, 8 * s); fill('#c98a3c'); stroke(INK, 3);
  line(a - 34 * s, b - 38 * s, a + 34 * s, b - 38 * s);
  line(a - 34 * s, b - 26 * s, a + 34 * s, b - 26 * s); stroke('#8a5a2b', 3);
  circ(a - 18 * s, b - 49 * s, 6 * s); fill('#ff5d5d'); stroke(INK, 2);
  circ(a + 2 * s, b - 49 * s, 6 * s); fill('#ffd93d'); stroke(INK, 2);
  circ(a + 20 * s, b - 49 * s, 6 * s);
  fill(mood === 2 ? '#ff5d5d' : '#4fe3a5'); stroke(INK, 2);
  // Pose per location: wrench / tower lever / star ticket / healed wave.
  if (F === 1) {
    operatorArm(a, b, s, -1, a - 66 * s, b - 118 * s);
    operatorArm(a, b, s, 1, a + 72 * s, b - 34 * s);
  } else if (F === 2) {
    operatorArm(a, b, s, -1, a - 70 * s, b - 52 * s);
    rr(a - 104 * s, b - 78 * s, 40 * s, 28 * s, 4 * s);
    fill('#fff3d6'); stroke(INK, 2.6);
    txt('★', a - 84 * s, b - 63 * s, 22 * s, '#c96f2e', 'center', 900);
    operatorArm(a, b, s, 1, a + 76 * s, b - 70 * s);
  } else if (F === 3) {
    operatorArm(a, b, s, -1, a - 74 * s, b - 44 * s);
    operatorArm(a, b, s, 1, a + 70 * s, b - 128 * s);
    line(a + 72 * s, b - 146 * s, a + 72 * s, b - 158 * s);
    line(a + 62 * s, b - 142 * s, a + 56 * s, b - 152 * s);
    line(a + 82 * s, b - 142 * s, a + 88 * s, b - 152 * s);
    stroke('#f2b98a', 5 * s);
  } else {
    operatorArm(a, b, s, -1, a - 72 * s, b - 40 * s);
    operatorArm(a, b, s, 1, a + 78 * s, b - 58 * s);
    line(a + 80 * s, b - 56 * s, a + 104 * s, b - 84 * s); stroke('#7d8aa0', 8 * s);
    circ(a + 107 * s, b - 87 * s, 10 * s); stroke('#7d8aa0', 6 * s);
  }
  circ(a - 40 * s, b - 128 * s, 8 * s); fill('#f2b98a'); stroke(INK, 2.4);
  circ(a + 40 * s, b - 128 * s, 8 * s); fill('#f2b98a'); stroke(INK, 2.4);
  circ(a, b - 132 * s, 40 * s); fill('#f7c79b'); stroke(INK, 3.4);
  // Soft cheek shading on the shadow side of the face.
  x.save(); circ(a, b - 132 * s, 40 * s); x.clip();
  x.fillStyle = 'rgba(210,120,70,.20)';
  x.fillRect(a + 18 * s, b - 172 * s, 24 * s, 80 * s);
  x.fillStyle = 'rgba(255,230,190,.35)';
  x.fillRect(a - 40 * s, b - 172 * s, 16 * s, 80 * s);
  x.restore();
  x.beginPath(); x.arc(a, b - 148 * s, 41 * s, Math.PI * 1.02, Math.PI * 1.98);
  x.lineTo(a + 40 * s, b - 128 * s); x.lineTo(a - 40 * s, b - 128 * s);
  x.closePath(); fill('#4a2c1a'); stroke(INK, 2.6);
  // Hair strands catching the light, swept toward the bun.
  x.beginPath(); x.arc(a - 6 * s, b - 150 * s, 34 * s, Math.PI * 1.12, Math.PI * 1.62);
  stroke('rgba(255,190,120,.65)', 4 * s);
  x.beginPath(); x.arc(a + 4 * s, b - 152 * s, 30 * s, Math.PI * 1.3, Math.PI * 1.78);
  stroke('rgba(255,190,120,.4)', 3 * s);
  circ(a, b - 176 * s, 17 * s); fill('#4a2c1a'); stroke(INK, 2.6);
  x.beginPath(); x.arc(a - 3 * s, b - 178 * s, 11 * s, Math.PI * 1.1, Math.PI * 1.7);
  stroke('rgba(255,190,120,.6)', 3.4 * s);
  // Goggle strap running round the hair to both ears.
  line(a - 34 * s, b - 160 * s, a - 42 * s, b - 146 * s);
  line(a + 34 * s, b - 160 * s, a + 42 * s, b - 146 * s);
  stroke('#8a5a2b', 6 * s);
  circ(a - 19 * s, b - 160 * s, 15 * s);
  fill('rgba(120,230,255,.85)'); stroke('#c98a3c', 5 * s);
  circ(a + 19 * s, b - 160 * s, 15 * s);
  fill('rgba(120,230,255,.85)'); stroke('#c98a3c', 5 * s);
  line(a - 4 * s, b - 160 * s, a + 4 * s, b - 160 * s); stroke('#c98a3c', 5 * s);
  circ(a - 24 * s, b - 165 * s, 4 * s); fill('#fff');
  circ(a + 14 * s, b - 165 * s, 4 * s); fill('#fff');
  const ey = b - 124 * s;
  if (mood === 2) {
    circ(a - 15 * s, ey, 6 * s); fill('#fff'); stroke(INK, 2.2);
    circ(a + 15 * s, ey, 6 * s); fill('#fff'); stroke(INK, 2.2);
    circ(a - 15 * s, ey, 2.6 * s); fill(INK);
    circ(a + 15 * s, ey, 2.6 * s); fill(INK);
    ell(a, b - 100 * s, 8 * s, 11 * s); fill('#7a2e2e'); stroke(INK, 2.2);
    line(a - 24 * s, ey - 14 * s, a - 7 * s, ey - 19 * s);
    line(a + 24 * s, ey - 14 * s, a + 7 * s, ey - 19 * s); stroke(INK, 3.4);
  } else {
    circ(a - 15 * s, ey, 4.2 * s); fill(INK);
    circ(a + 15 * s, ey, 4.2 * s); fill(INK);
    circ(a - 16 * s, ey - 1.4 * s, 1.3 * s); fill('#fff');
    circ(a + 14 * s, ey - 1.4 * s, 1.3 * s); fill('#fff');
    if (mood === 1) {
      line(a - 23 * s, ey - 11 * s, a - 7 * s, ey - 15 * s);
      line(a + 23 * s, ey - 11 * s, a + 7 * s, ey - 15 * s); stroke(INK, 3);
      line(a - 8 * s, b - 103 * s, a + 8 * s, b - 106 * s); stroke(INK, 3);
    } else {
      x.beginPath(); x.arc(a, b - 110 * s, 13 * s, .12 * Math.PI, .88 * Math.PI);
      stroke(INK, 3.4);
    }
  }
  line(a, b - 118 * s, a - 3 * s, b - 108 * s); stroke('rgba(42,26,62,.55)', 2.2);
  ell(a - 27 * s, b - 108 * s, 8 * s, 5 * s); fill('rgba(255,120,120,.45)');
  ell(a + 27 * s, b - 108 * s, 8 * s, 5 * s); fill('rgba(255,120,120,.45)');
  // Freckles across the nose bridge.
  [[-10, -112], [-4, -110], [3, -111], [9, -112], [-7, -107], [6, -107]]
    .forEach(p => { circ(a + p[0] * s, b + p[1] * s, 1.5 * s);
      fill('rgba(160,90,50,.7)'); });
  // Rim light from the portal catches the operator's portal-facing
  // edge; its colour follows the healed or cracked portal stage.
  const portalStage = variantShown(RENDER_RIGHT, 'portal')
    ? RIGHT_STAGE[F] : LEFT_STAGE[F];
  const rim = ['#7fe7ff', '#c9a7ff', '#ff9d9d', '#9dffc9'][portalStage];
  const side = DIFFS.length && DIFFS[0][1] < a ? -1 : 1;
  x.beginPath();
  x.arc(a, b - 132 * s, 41 * s,
        side > 0 ? -1.15 : Math.PI - 1.15,
        side > 0 ? 1.15 : Math.PI + 1.15);
  stroke(rim, 6 * s);
  line(a + side * 45 * s, b - 92 * s, a + side * 45 * s, b - 18 * s);
  stroke(rim, 6 * s);
  ell(a + side * 30 * s, b + 40 * s, 62 * s, 10 * s);
  fill(rim + '55');
}
