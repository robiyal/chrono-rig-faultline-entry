// ObservatoryScene — Level 4, Observatory Mended. Portal left, operator
// right and waving: crescent moon full, telescope band rose, chart
// redrawn, orrery planet pink, rug pink, lantern dark, jar gone.
function chartBoard(a, b, w, h, alt) {
  rr(a, b, w, h, 6); fill('#1d2a5e'); stroke('#c9a24a', 4); stroke(INK, 2);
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
}
function observatoryScene(right) {
  const v = k => right && has(k);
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
  line(420, 26, 420, 66); stroke(INK, 3);
  rr(402, 66, 36, 48, 8); fill(v('lamp') ? '#5a4a6e' : '#ffb84d'); stroke(INK, 2.8);
  if (!v('lamp')) {
    circ(420, 90, 26); fill('rgba(255,214,110,.45)');
    circ(420, 90, 9); fill('#fff6d6');
  }
  x.fillStyle = S.floor; x.fillRect(0, 402, 600, 118);
  x.strokeStyle = 'rgba(42,26,62,.35)';
  for (let i = 0; i < 6; i++) { line(0, 420 + i * 18, 600, 420 + i * 18); x.stroke(); }
  ell(300, 492, 200, 26);
  fill(v('rug') ? 'rgba(255,143,171,.55)' : 'rgba(31,174,142,.35)');
  stroke(INK, 2.4);
  portal(168, 240, 80, right ? RIGHT_STAGE[F] : LEFT_STAGE[F]);
  line(300, 428, 262, 500); line(300, 428, 342, 500);
  line(300, 428, 300, 502); stroke('#8a5a2b', 7);
  circ(300, 428, 13); fill('#c98a3c'); stroke(INK, 2.6);
  x.save(); x.translate(300, 392); x.rotate(-.72);
  rr(-118, -21, 236, 42, 18); fill('#3157c9'); stroke(INK, 3.2);
  rr(58, -25, 58, 50, 14); fill('#c98a3c'); stroke(INK, 3);
  rr(-96, -21, 26, 42, 8); fill(v('telescope') ? '#ff8fab' : '#ffd93d');
  stroke(INK, 2.4);
  ell(116, 0, 10, 20); fill('#bfeaff'); stroke(INK, 2.6);
  x.restore();
  if (v('telescope')) txt('✦', 402, 290, 40, '#ffeeb0', 'center', 900);
  rr(238, 470, 124, 14, 6); fill(S.trim); stroke(INK, 2.6);
  line(262, 484, 256, 514); line(338, 484, 344, 514); stroke(INK, 5);
  line(300, 470, 300, 424); stroke('#c9a24a', 5);
  circ(300, 418, 15); fill('#ffd93d'); stroke(INK, 2.6);
  ell(300, 440, 58, 15); stroke('rgba(255,255,255,.7)', 2.4);
  ell(300, 440, 34, 9); stroke('rgba(255,255,255,.5)', 2);
  circ(358, 440, 10); fill(v('orrery') ? '#ff6b9d' : '#3fb6c9'); stroke(INK, 2.2);
  circ(268, 434, 8); fill('#ff8c42'); stroke(INK, 2.2);
  circ(332, 448, 6); fill('#7ed957'); stroke(INK, 2);
  rr(478, 288, 112, 11, 5); fill(S.trim); stroke(INK, 2.4);
  jar(486, 252, 28, 36, '#9b7ede');
  if (!v('jar')) jar(522, 246, 30, 42, '#ffd93d');
  else {
    x.setLineDash([5, 5]); rr(522, 246, 30, 42, 5);
    stroke('rgba(255,255,255,.5)', 2); x.setLineDash([]);
  }
  jar(558, 252, 26, 36, '#4fe3a5');
  operator(468, 460, 1.02, right ? RIGHT_MOOD[F] : LEFT_MOOD[F]);
  worker(118, 500, .84, '#3fb6c9', '#f2b98a', null, 'gear');
  worker(424, 500, .8, '#ff8c42', '#8a5a3b', '#3157c9', 'jar');
  cat(v('animal') ? 164 : 138, 478, .85, v('animal') ? '#ffffff' : '#f59e42', v('animal'));
  plant(562, 456, .9, true);
  gear(36, 238, 16, '#c98a3c', 8, .5); jar(578, 356, 20, 28, '#ff8fab');
}
