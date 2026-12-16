// WorkshopScene — Level 1, Dawn Workshop. The right panel is one event
// later: portal cracked, operator worried, gear rose, jar gone, flag
// flipped, clock jumped, cat white, window cloud become a star.
function workshopScene(right) {
  const v = k => variantShown(right, k);
  x.fillStyle = S.floor; x.fillRect(0, 400, 600, 120);
  x.strokeStyle = 'rgba(42,26,62,.3)';
  for (let i = 0; i < 7; i++) { line(0, 414 + i * 16, 600, 414 + i * 16); x.stroke(); }
  ell(452, 478, 150, 26); fill('rgba(255,190,90,.4)');
  ell(150, 492, 120, 20); fill('rgba(255,190,90,.32)');
  ell(300, 498, 190, 24); fill('rgba(214,90,120,.4)'); stroke(INK, 2.4);
  rr(34, 30, 152, 168, 70); fill('#bfeaff'); stroke(S.trim, 7); stroke(INK, 2.4);
  circ(84, 84, 27); fill('#ffd93d'); stroke(INK, 2.6);
  for (let i = 0; i < 8; i++) {
    const t = i / 8 * Math.PI * 2;
    line(84 + Math.cos(t) * 34, 84 + Math.sin(t) * 34,
         84 + Math.cos(t) * 44, 84 + Math.sin(t) * 44); stroke('#f0a832', 4);
  }
  circ(76, 80, 3); fill(INK); circ(92, 80, 3); fill(INK);
  x.beginPath(); x.arc(84, 88, 9, .15 * Math.PI, .85 * Math.PI); stroke(INK, 2.6);
  if (!v('window')) { ell(142, 72, 30, 15); fill('#fff'); stroke(INK, 2.2); }
  else txt('✦', 142, 72, 30, '#f0a832', 'center', 900);
  line(110, 34, 110, 194); line(38, 116, 182, 116); stroke(S.trim, 5);
  plant(58, 196, .72, false);
  flagRow(196, 30, 384, ['#ff6b6b', '#ffd93d', '#3fb6c9', '#ff9f45', '#7ed957'], v('flag'));
  line(392, 40, 392, 60); stroke(INK, 3);
  circ(392, 42, 4); fill('#5a4a6e'); stroke(INK, 1.8);
  x.beginPath(); x.moveTo(368, 88); x.lineTo(416, 88); x.lineTo(402, 58);
  x.lineTo(382, 58); x.closePath();
  fill(v('lamp') ? '#5a4a6e' : '#ffb84d'); stroke(INK, 2.6);
  [-14, -5, 5, 14].forEach(dx => {
    line(392 + dx * .55, 60, 392 + dx * 1.55, 87);
    stroke('rgba(42,26,62,.45)', 2);
  });
  rr(382, 54, 20, 8, 3); fill('#8a5a2b'); stroke(INK, 2);
  if (!v('lamp')) {
    circ(392, 98, 24); fill('rgba(255,210,110,.45)');
    circ(392, 94, 10); fill('#fff3c9'); stroke(INK, 2);
    x.beginPath(); x.moveTo(388, 96); x.quadraticCurveTo(392, 86, 396, 96);
    stroke('#e8a13c', 2.2);
  } else {
    circ(392, 94, 10); fill('#8d84a3'); stroke(INK, 2);
    line(387, 90, 397, 99); stroke('rgba(42,26,62,.6)', 1.8);
  }
  shelf(206, 128, 190);
  jar(216, 92, 30, 36, '#ff8fab'); jar(254, 86, 32, 42, '#ffb84d');
  if (!v('jar')) jar(294, 92, 30, 36, '#3fb6c9');
  else {
    x.setLineDash([5, 5]); rr(294, 92, 30, 36, 5);
    stroke('rgba(42,26,62,.4)', 2); x.setLineDash([]);
  }
  jar(332, 90, 30, 38, '#9b7ede'); jar(364, 94, 26, 34, '#7ed957');
  shelf(206, 196, 150);
  jar(216, 164, 26, 32, '#4fe3a5'); jar(250, 160, 28, 36, '#ffd93d');
  jar(286, 164, 26, 32, '#ff6b6b'); jar(318, 166, 24, 30, '#3fb6c9');
  gear(345, 95, 26, '#e0a83c', 9, .3);
  gear(66, 262, 24, '#b08968', 8, 1.1);
  gear(560, 96, 24, v('gear') ? '#ff8fab' : '#e0a83c', 8, .7);
  clockFace(250, 215, 34, v('clock') ? 11 : 7, v('clock') ? 55 : 5);
  crate(492, 414, 72, 58, v('crate'));
  crate(516, 364, 58, 52, v('crate'));
  portal(452, 215, 92, v('portal') ? RIGHT_STAGE[F] : LEFT_STAGE[F]);
  operator(150, 448, 1.02, v('mood') ? RIGHT_MOOD[F] : LEFT_MOOD[F]);
  worker(292, 474, .95, '#ff8c42', '#8a5a3b', v('hat') ? null : '#3157c9', 'gear');
  worker(404, 488, .84, '#3fb6c9', '#f2b98a', '#ff6b9d', 'wrench');
  cat(v('animal') ? 356 : 330, 496, .92, v('animal') ? '#ffffff' : '#f59e42', v('animal'));
  plant(52, 452, .95, !v('plant'));
  shelf(566, 332, 34);
  jar(574, 300, 22, 30, '#ff8fab'); gear(28, 352, 17, '#c98a3c', 8, .2);
  stopwatch(378, 352, 24);
}
