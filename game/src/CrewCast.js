// CrewCast — the operator, the tiny crew, and the location animals.
// Crew members stand on two full trouser legs with socks, shoes and a
// contact shadow; the operator's pose changes per location while her
// identity (bun, goggles, teal coat, brass rig) stays put.
function cat(a, b, s, c, flip) {
  x.save(); x.translate(a, b); x.scale(flip ? -s : s, s);
  ell(0, 0, 26, 15); fill(c); stroke(INK, 2.4);
  circ(24, -12, 13); fill(c); stroke(INK, 2.4);
  x.beginPath();
  x.moveTo(15, -22); x.lineTo(18, -34); x.lineTo(25, -24);
  x.moveTo(27, -24); x.lineTo(34, -33); x.lineTo(35, -20);
  fill(c); stroke(INK, 2.2);
  circ(20, -13, 2.2); fill(INK); circ(29, -13, 2.2); fill(INK);
  x.beginPath(); x.moveTo(-24, -4);
  x.quadraticCurveTo(-42, -22, -34, -38); stroke(c, 7); stroke(INK, 1.6);
  line(-14, 12, -14, 22); line(14, 12, 14, 22); stroke(INK, 4);
  x.restore();
}
function owl(a, b, s, awake) {
  ell(a, b + 18 * s, 20 * s, 6 * s); fill('rgba(42,26,62,.25)');
  ell(a, b, 20 * s, 26 * s); fill(awake ? '#8a5a9e' : '#b08968'); stroke(INK, 2.6);
  ell(a, b + 8 * s, 13 * s, 16 * s); fill('#f2e2c4'); stroke(INK, 2);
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
  line(a - 8 * s, b + 24 * s, a - 8 * s, b + 30 * s);
  line(a + 8 * s, b + 24 * s, a + 8 * s, b + 30 * s); stroke('#f0a832', 3.4 * s);
}
function pigeon(a, b, s, c, flip) {
  x.save(); x.translate(a, b); x.scale(flip ? -s : s, s);
  ell(0, 14, 20, 5); fill('rgba(42,26,62,.25)');
  ell(0, 0, 24, 15); fill(c); stroke(INK, 2.4);
  x.beginPath(); x.moveTo(-20, -2); x.lineTo(-40, -14); x.lineTo(-36, 4);
  x.lineTo(-20, 8); x.closePath(); fill(c); stroke(INK, 2.2);
  circ(22, -12, 11); fill(c); stroke(INK, 2.4);
  x.beginPath(); x.moveTo(31, -13); x.lineTo(42, -9); x.lineTo(31, -6);
  x.closePath(); fill('#f0a832'); stroke(INK, 1.8);
  circ(24, -14, 2.4); fill(INK); circ(23, -15, .8); fill('#fff');
  ell(2, 0, 15, 9); fill('rgba(255,255,255,.35)'); stroke(INK, 1.8);
  line(-6, 13, -6, 22); line(8, 13, 8, 22); stroke('#e86a7a', 3.4);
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
    line(a + 29 * s, b - 30 * s, a + 44 * s, b - 46 * s); stroke('#7d8aa0', 6 * s);
    circ(a + 46 * s, b - 48 * s, 7 * s); stroke('#7d8aa0', 5 * s);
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
  line(a + side * 44 * s, b - 84 * s, hx, hy); stroke('#0e7c86', 17 * s);
  circ(hx, hy, 10 * s); fill('#f2b98a'); stroke(INK, 2.4);
}
function operator(a, b, s, mood) {
  rr(a - 46 * s, b - 96 * s, 92 * s, 104 * s, 20 * s); fill('#0e7c86'); stroke(INK, 3.4);
  x.fillStyle = 'rgba(0,0,0,.16)'; x.fillRect(a + 16 * s, b - 96 * s, 30 * s, 104 * s);
  x.fillStyle = 'rgba(255,190,90,.35)'; x.fillRect(a - 46 * s, b - 96 * s, 14 * s, 104 * s);
  rr(a - 34 * s, b - 58 * s, 68 * s, 58 * s, 8 * s); fill('#c98a3c'); stroke(INK, 3);
  line(a - 34 * s, b - 40 * s, a + 34 * s, b - 40 * s);
  line(a - 34 * s, b - 22 * s, a + 34 * s, b - 22 * s); stroke('#8a5a2b', 3);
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
  circ(a, b - 132 * s, 40 * s); fill('#f7c79b'); stroke(INK, 3.4);
  x.beginPath(); x.arc(a, b - 148 * s, 41 * s, Math.PI * 1.02, Math.PI * 1.98);
  x.lineTo(a + 40 * s, b - 128 * s); x.lineTo(a - 40 * s, b - 128 * s);
  x.closePath(); fill('#4a2c1a'); stroke(INK, 2.6);
  circ(a, b - 176 * s, 17 * s); fill('#4a2c1a'); stroke(INK, 2.6);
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
}
