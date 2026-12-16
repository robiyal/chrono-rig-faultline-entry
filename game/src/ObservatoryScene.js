// ObservatoryScene — Level 4, Observatory Mended. Portal left, operator
// right and waving: crescent moon full, telescope band rose, chart
// redrawn, orrery planet pink, rug pink, lantern dark, jar gone.
function chartBoard(a, b, w, h, alt) {
  // Framed star chart: wooden frame, corner pins, faint coordinate
  // grid and a caption strip under the constellation.
  ell(a + w / 2, b + h + 5, w * .46, 5); fill('rgba(0,0,0,.3)');
  rr(a - 5, b - 5, w + 10, h + 10, 8); fill('#6e4525'); stroke(INK, 2.6);
  rr(a, b, w, h, 6); fill('#1d2a5e'); stroke('#c9a24a', 3); stroke(INK, 1.6);
  x.save(); rr(a, b, w, h, 6); x.clip();
  x.strokeStyle = 'rgba(160,190,255,.22)'; x.lineWidth = 1.4;
  for (let i = 1; i < 4; i++) {
    line(a + i * w / 4, b, a + i * w / 4, b + h); x.stroke();
    line(a, b + i * h / 4, a + w, b + i * h / 4); x.stroke();
  }
  x.restore();
  [[a + 2, b + 2], [a + w - 2, b + 2]].forEach(p => {
    circ(p[0], p[1], 3); fill('#d7dee8'); stroke(INK, 1.2);
  });
  const pts = alt ? [[.18, .72], [.38, .4], [.55, .58], [.74, .26], [.86, .44]]
    : [[.16, .3], [.36, .52], [.52, .34], [.7, .62], [.86, .4]];
  x.beginPath();
  pts.forEach((p, i) => i ? x.lineTo(a + p[0] * w, b + p[1] * h)
    : x.moveTo(a + p[0] * w, b + p[1] * h));
  stroke('rgba(255,255,255,.75)', 2.2);
  pts.forEach(p => { circ(a + p[0] * w, b + p[1] * h, 4); fill('#ffeeb0'); });
  [[.24, .18], [.62, .82], [.88, .78], [.44, .14]].forEach(p => {
    circ(a + p[0] * w, b + p[1] * h, 2.2); fill('#fff');
  });
  circ(a + w * .8, b + h * .2, 9); fill('#ffeeb0');
  circ(a + w * .8 + 4, b + h * .2 - 2, 8); fill('#1d2a5e');
  rr(a + w * .18, b + h - 15, w * .64, 10, 3); fill('#fff3d6'); stroke(INK, 1.4);
  line(a + w * .26, b + h - 10, a + w * .74, b + h - 10);
  stroke('rgba(42,26,62,.6)', 2);
}
function observatoryScene(right) {
  const v = k => variantShown(right, k);
  x.strokeStyle = 'rgba(201,162,74,.5)'; x.lineWidth = 5;
  [70, 150, 235].forEach(r => {
    x.beginPath(); x.arc(300, 330, r + 190, Math.PI * 1.08, Math.PI * 1.92);
    x.stroke();
  });
  x.save(); x.beginPath();
  x.moveTo(252, 196); x.lineTo(252, 64); x.arc(300, 64, 48, Math.PI, 0);
  x.lineTo(348, 196); x.closePath(); x.clip();
  const ng = x.createLinearGradient(0, 0, 0, 200);
  ng.addColorStop(0, '#141038'); ng.addColorStop(1, '#3a2a72');
  x.fillStyle = ng; x.fillRect(248, 8, 104, 192);
  [[268, 44], [330, 36], [282, 120], [338, 140], [264, 168], [322, 182]]
    .forEach(p => { circ(p[0], p[1], 3); fill('#fff'); });
  circ(300, 84, 27); fill('#ffeeb0'); stroke(INK, 2.4);
  if (!v('moon')) { circ(286, 76, 24); fill('#241a52'); }
  else {
    circ(292, 78, 4); fill('rgba(180,150,90,.6)');
    circ(308, 94, 5); fill('rgba(180,150,90,.6)');
  }
  x.restore();
  x.beginPath(); x.moveTo(252, 196); x.lineTo(252, 64);
  x.arc(300, 64, 48, Math.PI, 0); x.lineTo(348, 196);
  stroke('#c9a24a', 7); stroke(INK, 2.4);
  line(252, 196, 348, 196); stroke('#c9a24a', 6);
  chartBoard(18, 30, 96, 74, false);
  chartBoard(462, 106, 112, 92, v('chart'));
  clockFace(548, 68, 29, v('clock') ? 12 : 11, v('clock') ? 0 : 58);
  line(420, 22, 420, 62); stroke(INK, 3);
  for (let i = 0; i < 4; i++) {
    circ(420, 30 + i * 10, 3.4); stroke('#c9a24a', 2);
  }
  if (!v('lamp') || lampStutters()) {
    circ(420, 92, 34); fill('rgba(255,214,110,.4)');
  }
  x.beginPath(); x.moveTo(400, 74); x.lineTo(440, 74); x.lineTo(420, 56);
  x.closePath(); fill('#3157c9'); stroke(INK, 2.6);
  circ(420, 53, 4.4); fill('#c9a24a'); stroke(INK, 1.8);
  rr(403, 74, 34, 42, 7); fill(v('lamp') ? '#6e6484' : '#ffe9a0'); stroke(INK, 2.8);
  [-10, 0, 10].forEach(dx => {
    line(420 + dx, 75, 420 + dx, 115); stroke('rgba(42,26,62,.55)', 2.2);
  });
  circ(420, 95, 10); fill(v('lamp') ? '#9a92ad' : '#fff6d6'); stroke(INK, 2);
  if (!v('lamp')) {
    x.beginPath(); x.moveTo(415, 100); x.quadraticCurveTo(420, 88, 425, 100);
    stroke('#e8a13c', 2.4);
  }
  rr(400, 114, 40, 9, 4); fill('#5a4a6e'); stroke(INK, 2.2);
  x.fillStyle = S.floor; x.fillRect(0, 402, 600, 118);
  x.strokeStyle = 'rgba(42,26,62,.35)';
  for (let i = 0; i < 6; i++) { line(0, 420 + i * 18, 600, 420 + i * 18); x.stroke(); }
  ell(300, 492, 200, 26);
  fill(v('rug') ? 'rgba(255,143,171,.55)' : 'rgba(31,174,142,.35)');
  stroke(INK, 2.4);
  portal(168, 240, 80, v('portal') ? RIGHT_STAGE[F] : LEFT_STAGE[F]);
  contactShadow(302, 506, 128);
  line(300, 428, 262, 500); line(300, 428, 342, 500);
  line(300, 428, 300, 502); stroke('#8a5a2b', 7); stroke(INK, 1.4);
  [[262, 500], [342, 500], [300, 502]].forEach(p => {
    ell(p[0], p[1] + 3, 13, 5); fill('#6e4525'); stroke(INK, 2);
  });
  line(282, 466, 320, 466); stroke('#6e4525', 4);
  gear(282, 428, 15, '#c98a3c', 8, .3);
  circ(300, 428, 13); fill('#c98a3c'); stroke(INK, 2.6);
  circ(300, 428, 5); fill(INK);
  x.save(); x.translate(300, 392); x.rotate(-.72);
  rr(-118, -21, 236, 42, 18); fill('#3157c9'); stroke(INK, 3.2);
  x.save(); rr(-118, -21, 236, 42, 18); x.clip();
  x.fillStyle = 'rgba(255,255,255,.35)'; x.fillRect(-118, -19, 236, 9);
  x.fillStyle = 'rgba(0,0,0,.22)'; x.fillRect(-118, 9, 236, 12);
  [-58, 6, 52].forEach(bx => {
    x.fillStyle = '#c9a24a'; x.fillRect(bx, -21, 9, 42);
    circ(bx + 4.5, -12, 2.2); fill('#8a5a2b');
    circ(bx + 4.5, 12, 2.2); fill('#8a5a2b');
  });
  x.restore();
  rr(58, -25, 58, 50, 14); fill('#c98a3c'); stroke(INK, 3);
  x.fillStyle = 'rgba(255,255,255,.4)'; x.fillRect(63, -21, 48, 8);
  rr(-96, -21, 26, 42, 8); fill(v('telescope') ? '#ff8fab' : '#ffd93d');
  stroke(INK, 2.4);
  line(-90, -21, -90, 21); line(-78, -21, -78, 21);
  stroke('rgba(42,26,62,.4)', 2);
  rr(-30, -38, 74, 15, 7); fill('#3fb6c9'); stroke(INK, 2.4);
  ell(46, -30, 6, 8); fill('#bfeaff'); stroke(INK, 2);
  rr(-42, -24, 10, 8, 2); fill('#8a5a2b'); stroke(INK, 1.8);
  rr(24, -24, 10, 8, 2); fill('#8a5a2b'); stroke(INK, 1.8);
  ell(116, 0, 10, 20); fill('#bfeaff'); stroke(INK, 2.6);
  ell(113, -6, 4, 9); fill('rgba(255,255,255,.85)');
  rr(-136, -9, 20, 18, 5); fill('#5a4a6e'); stroke(INK, 2.4);
  ell(-138, 0, 5, 8); fill('#2a1a3e');
  x.restore();
  if (v('telescope')) txt('✦', 402, 290, 40, '#ffeeb0', 'center', 900);
  contactShadow(300, 518, 138);
  rr(238, 470, 124, 14, 6); fill('#6e4525'); stroke(INK, 2.6);
  x.fillStyle = '#8a5a3b'; x.fillRect(242, 473, 116, 4);
  rr(282, 471, 36, 12, 3); fill('#c9a24a'); stroke(INK, 1.8);
  txt('ORRERY', 300, 478, 9, '#5b3a1e', 'center', 900);
  line(262, 484, 256, 514); line(338, 484, 344, 514); stroke('#6e4525', 6);
  line(258, 500, 342, 500); stroke('#6e4525', 4);
  gear(252, 462, 13, '#c98a3c', 8, .5);
  line(362, 477, 380, 462); stroke('#c9a24a', 4.4);
  circ(383, 459, 6); fill('#8a5a2b'); stroke(INK, 2);
  line(300, 470, 300, 424); stroke('#c9a24a', 5);
  circ(300, 466, 8); fill('#c98a3c'); stroke(INK, 2);
  ell(300, 440, 58, 15); stroke('rgba(255,255,255,.7)', 2.4);
  ell(300, 440, 34, 9); stroke('rgba(255,255,255,.5)', 2);
  line(300, 440, 358, 440); line(300, 440, 268, 434);
  line(300, 440, 332, 448); stroke('rgba(201,162,74,.8)', 2.6);
  circ(300, 418, 15); fill('#ffd93d'); stroke(INK, 2.6);
  circ(294, 412, 4.4); fill('#fff3c9');
  x.beginPath(); x.arc(300, 418, 19, .2, 2.4); stroke('#e8a13c', 2.6);
  circ(358, 440, 10); fill(v('orrery') ? '#ff6b9d' : '#3fb6c9'); stroke(INK, 2.2);
  ell(358, 440, 15, 4.6); stroke('#ffe1a0', 2.4);
  circ(354, 436, 3); fill('rgba(255,255,255,.8)');
  circ(268, 434, 8); fill('#ff8c42'); stroke(INK, 2.2);
  line(261, 431, 275, 431); line(261, 437, 275, 437);
  stroke('rgba(160,60,20,.65)', 1.8);
  circ(332, 448, 6); fill('#7ed957'); stroke(INK, 2);
  circ(330, 446, 1.8); fill('rgba(255,255,255,.85)');
  shelf(478, 288, 112);
  jar(486, 252, 28, 36, '#9b7ede');
  if (!v('jar')) jar(522, 246, 30, 42, '#ffd93d');
  else {
    x.setLineDash([5, 5]); rr(522, 246, 30, 42, 5);
    stroke('rgba(255,255,255,.5)', 2); x.setLineDash([]);
  }
  jar(558, 252, 26, 36, '#4fe3a5');
  operator(468, 460, 1.02, v('mood') ? RIGHT_MOOD[F] : LEFT_MOOD[F]);
  worker(118, 500, .84, '#3fb6c9', '#f2b98a', null, 'gear');
  worker(424, 500, .8, '#ff8c42', '#8a5a3b', '#3157c9', 'jar');
  cat(v('animal') ? 164 : 138, 478, .85, v('animal') ? '#ffffff' : '#f59e42', v('animal'));
  plant(562, 456, .9, true);
  gear(36, 238, 16, '#c98a3c', 8, .5);
  shelf(568, 386, 32);
  jar(578, 356, 20, 28, '#ff8fab');
}
