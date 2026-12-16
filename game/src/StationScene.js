// StationScene — Level 3, Portal Station Dusk. The faultline is open:
// timetable row cancelled, right lamp dark, poster flipped, pigeon
// white, one bulb blue, operator shocked behind the ticket counter.
function suitcase(a, b, w, h, c, star) {
  // Leather suitcase: stitched seams, corner protectors, brass
  // latches, travel stickers, grip handle with mounts, floor shadow.
  contactShadow(a + w / 2, b + h + 3, w * 1.02);
  rr(a, b, w, h, 8); fill(c); stroke(INK, 2.8);
  x.save(); rr(a, b, w, h, 8); x.clip();
  x.fillStyle = 'rgba(0,0,0,.18)'; x.fillRect(a + w * .68, b, w * .32, h);
  x.fillStyle = 'rgba(255,255,255,.22)'; x.fillRect(a + 4, b + 3, w - 8, 6);
  x.setLineDash([5, 4]);
  rr(a + 6, b + 6, w - 12, h - 12, 6); stroke('rgba(255,243,214,.75)', 1.8);
  x.setLineDash([]);
  x.restore();
  [a + w * .28, a + w * .72].forEach(sx => {
    x.fillStyle = '#6e4525'; x.fillRect(sx - 5, b, 10, h);
    stroke(INK, 1.8); x.strokeRect(sx - 5, b, 10, h);
    rr(sx - 7, b + h * .38, 14, 13, 3); fill('#c9a24a'); stroke(INK, 2);
    circ(sx, b + h * .38 + 6.5, 2.6); fill(INK);
  });
  [[a + 2, b + 2], [a + w - 14, b + 2], [a + 2, b + h - 14],
   [a + w - 14, b + h - 14]].forEach(p => {
    rr(p[0], p[1], 12, 12, 4); fill('#5a4a6e'); stroke(INK, 1.8);
  });
  rr(a + w / 2 - 16, b - 11, 32, 13, 6); fill('#6e4525'); stroke(INK, 2.6);
  x.fillStyle = 'rgba(255,255,255,.3)'; x.fillRect(a + w / 2 - 12, b - 9, 24, 3);
  rr(a + w / 2 - 20, b - 3, 8, 8, 2); fill('#c9a24a'); stroke(INK, 1.8);
  rr(a + w / 2 + 12, b - 3, 8, 8, 2); fill('#c9a24a'); stroke(INK, 1.8);
  ell(a + w * .16, b + h * .68, 9, 6); fill('#fff3d6'); stroke(INK, 1.6);
  txt('✈', a + w * .16, b + h * .68 + 1, 10, '#3157c9', 'center', 900);
  rr(a + w * .8, b + h * .6, 15, 11, 2); fill('#ffd93d'); stroke(INK, 1.6);
  line(a + w * .8 + 3, b + h * .6 + 4, a + w * .8 + 12, b + h * .6 + 4);
  stroke('rgba(42,26,62,.6)', 1.6);
  if (star) txt('★', a + w / 2, b + h / 2 + 1, 30, '#ffd93d', 'center', 900);
}
function lampPost(a, topY, baseY, lit) {
  // Cast-iron platform lamp: fluted post, ladder bar, caged glass
  // lantern with visible filament bulb, cap finial, stepped base.
  contactShadow(a, baseY + 4, 52);
  if (lit) { circ(a, topY, 34); fill('rgba(255,214,110,.38)'); }
  line(a, topY + 18, a, baseY - 14); stroke('#3a2c52', 8);
  line(a - 2, topY + 20, a - 2, baseY - 16); stroke('rgba(255,255,255,.35)', 2.4);
  line(a - 14, topY + 74, a + 14, topY + 74); stroke('#3a2c52', 5);
  rr(a - 13, baseY - 26, 26, 14, 4); fill('#3a2c52'); stroke(INK, 2.2);
  rr(a - 19, baseY - 13, 38, 13, 4); fill('#4a3a66'); stroke(INK, 2.2);
  x.beginPath(); x.moveTo(a - 17, topY + 20); x.lineTo(a + 17, topY + 20);
  x.lineTo(a + 13, topY - 16); x.lineTo(a - 13, topY - 16);
  x.closePath(); fill(lit ? '#ffe9a0' : '#6e6484'); stroke(INK, 2.8);
  [-9, 0, 9].forEach(dx => {
    line(a + dx * .8, topY - 15, a + dx, topY + 19);
    stroke('rgba(42,26,62,.55)', 2);
  });
  circ(a, topY + 2, 9); fill(lit ? '#fff6d6' : '#9a92ad'); stroke(INK, 2);
  if (lit) {
    x.beginPath(); x.moveTo(a - 4, topY + 6);
    x.quadraticCurveTo(a, topY - 6, a + 4, topY + 6);
    stroke('#e8a13c', 2.4);
  }
  x.beginPath(); x.moveTo(a - 25, topY - 14); x.lineTo(a + 25, topY - 14);
  x.lineTo(a, topY - 38); x.closePath(); fill('#3157c9'); stroke(INK, 2.6);
  line(a - 25, topY - 14, a, topY - 38); stroke('rgba(255,255,255,.45)', 2.4);
  circ(a, topY - 41, 4.6); fill('#c9a24a'); stroke(INK, 1.8);
}
function stationScene(right) {
  const v = k => variantShown(right, k);
  const sg = x.createLinearGradient(0, 0, 0, 150);
  sg.addColorStop(0, '#8e6cc9'); sg.addColorStop(1, '#ffb98a');
  x.fillStyle = sg; x.fillRect(0, 0, 600, 132);
  circ(536, 52, 26); fill('#ffdf8a'); stroke(INK, 2.4);
  ell(90, 44, 44, 16); fill('rgba(255,255,255,.85)');
  ell(430, 34, 38, 14); fill('rgba(255,255,255,.7)');
  x.fillStyle = '#5b3a8e'; x.beginPath();
  x.moveTo(0, 96); x.lineTo(600, 66); x.lineTo(600, 104); x.lineTo(0, 134);
  x.closePath(); x.fill(); stroke(INK, 2.6);
  x.strokeStyle = 'rgba(255,255,255,.35)'; x.lineWidth = 3;
  for (let i = 0; i < 9; i++) { line(i * 72, 128 - i * 3.6, i * 72 + 40, 100 - i * 3.6); x.stroke(); }
  x.beginPath(); x.moveTo(20, 116);
  x.quadraticCurveTo(300, 158, 580, 100); stroke(INK, 2.6);
  for (let i = 0; i < 9; i++) {
    const t = i / 8, bx = 20 + t * 560, by = 116 + Math.sin(t * Math.PI) * 26 - t * 16;
    const blue = v('bulbs') && i === 7;
    line(bx, by, bx, by + 6); stroke(INK, 2.6);
    rr(bx - 4, by + 4, 8, 7, 2); fill('#5a4a6e'); stroke(INK, 1.6);
    if (!blue) { circ(bx, by + 15, 13); fill('rgba(255,224,150,.4)'); }
    circ(bx, by + 15, 8); fill(blue ? '#3157c9' : '#ffe9a0'); stroke(INK, 2);
    x.beginPath(); x.moveTo(bx - 3, by + 18);
    x.quadraticCurveTo(bx, by + 10, bx + 3, by + 18);
    stroke(blue ? '#bcd2ff' : '#e8a13c', 1.8);
    circ(bx - 3, by + 12, 2); fill('rgba(255,255,255,.85)');
  }
  [14, 288, 572].forEach(px => {
    x.fillStyle = '#7a4a6e'; x.fillRect(px, 128, 22, 282);
    x.strokeStyle = 'rgba(42,26,62,.5)'; x.strokeRect(px, 128, 22, 282);
    x.fillStyle = 'rgba(255,255,255,.16)'; x.fillRect(px + 3, 128, 5, 282);
  });
  line(212, 104, 212, 126); line(388, 98, 388, 120); stroke(INK, 3.4);
  rr(196, 124, 208, 46, 10); fill('#3157c9'); stroke(INK, 3.2);
  txt('PORTAL STATION', 300, 148, 25, '#fff', 'center', 900);
  rr(258, 180, 84, 56, 7); fill('#6e4525'); stroke(INK, 3);
  rr(264, 186, 72, 44, 5); fill(v('poster') ? '#3157c9' : '#ffb84d'); stroke(INK, 2);
  x.fillStyle = 'rgba(255,255,255,.28)'; x.fillRect(268, 189, 64, 7);
  circ(268, 190, 3); fill('#d7dee8'); stroke(INK, 1.4);
  circ(332, 190, 3); fill('#d7dee8'); stroke(INK, 1.4);
  txt(v('poster') ? '★' : '◷', 300, 209, 34, '#fff', 'center', 900);
  line(282, 224, 318, 224); stroke('rgba(255,255,255,.75)', 2.4);
  line(110, 128, 110, 118); stroke(INK, 4);
  clockFace(110, 152, 32, v('clock') ? 11 : 6, v('clock') ? 55 : 30);
  ell(132, 340, 82, 7); fill('rgba(42,26,62,.25)');
  rr(52, 206, 160, 134, 9); fill('#6e4525'); stroke(INK, 3.2);
  rr(58, 212, 148, 122, 7); fill('#fff8e8'); stroke(INK, 2);
  circ(66, 220, 3.4); fill('#d7dee8'); stroke(INK, 1.4);
  circ(198, 220, 3.4); fill('#d7dee8'); stroke(INK, 1.4);
  rr(58, 212, 148, 32, 7); fill('#c96f2e'); stroke(INK, 2.2);
  x.fillStyle = 'rgba(255,255,255,.3)'; x.fillRect(62, 215, 140, 6);
  txt('TIMES', 132, 228, 25, '#fff', 'center', 900);
  for (let i = 0; i < 3; i++) {
    const ry = 264 + i * 27, bad = v('timetable') && i === 2;
    txt(['DAWN', 'NOON', 'DUSK'][i], 68, ry, 20, bad ? '#c0392b' : '#5b3a8e', 'left', 900);
    txt(bad ? '✕✕✕' : ['07:05', '12:00', '18:40'][i], 198, ry, 20,
        bad ? '#c0392b' : '#0e7c86', 'right', 900);
    line(66, ry + 13, 198, ry + 13); stroke('rgba(42,26,62,.25)', 1.8);
  }
  lampPost(48, 168, 428, true);
  lampPost(562, 168, 428, !v('lamp') || lampStutters());
  portal(440, 250, 80, v('portal') ? RIGHT_STAGE[F] : LEFT_STAGE[F]);
  rr(372, 352, 136, 16, 5); fill('#a8763e'); stroke(INK, 2.6);
  rr(388, 368, 104, 16, 5); fill('#c98a52'); stroke(INK, 2.6);
  x.fillStyle = '#b8a6c9'; x.fillRect(0, 402, 600, 68);
  x.strokeStyle = 'rgba(42,26,62,.3)';
  for (let i = 0; i < 8; i++) { line(i * 80, 402, i * 80, 470); x.stroke(); }
  x.fillStyle = '#ffd93d'; x.fillRect(0, 414, 600, 10);
  x.fillStyle = 'rgba(42,26,62,.55)';
  for (let i = 0; i < 15; i++) x.fillRect(8 + i * 40, 414, 18, 10);
  x.fillStyle = '#6e5a7e'; x.fillRect(0, 462, 600, 10); stroke(INK, 2.2);
  x.fillStyle = '#4a3a5e'; x.fillRect(0, 472, 600, 48);
  for (let i = 0; i < 26; i++) { circ((i * 47) % 600, 482 + (i * 29) % 34, 3); fill('rgba(255,255,255,.22)'); }
  for (let i = 0; i < 12; i++) { x.fillStyle = '#7a5230'; x.fillRect(6 + i * 52, 478, 34, 34); }
  line(0, 486, 600, 486); stroke('#d7dee8', 5);
  line(0, 506, 600, 506); stroke('#d7dee8', 5);
  suitcase(52, 388, 86, 44, '#c0392b', false);
  suitcase(64, 350, 66, 40, '#3157c9', false);
  crate(492, 420, 66, 52, v('crate'));
  suitcase(316, 392, 78, 42, '#0e7c86', false);
  pigeon(348, 398, .95, v('animal') ? '#ffffff' : '#8aa3c7', v('animal'));
  pigeon(392, 416, .7, '#b8c7dd', false);
  operator(250, 458, 1.0, v('mood') ? RIGHT_MOOD[F] : LEFT_MOOD[F]);
  // The counter front stops at knee height on two wooden posts, so
  // the operator's trouser legs and boots stay readable beneath it.
  rr(184, 450, 12, 34, 3); fill('#6e4525'); stroke(INK, 2.4);
  rr(304, 450, 12, 34, 3); fill('#6e4525'); stroke(INK, 2.4);
  rr(176, 414, 148, 38, 8); fill('#7a4a6e'); stroke(INK, 3);
  x.save(); rr(176, 414, 148, 38, 8); x.clip();
  for (let i = 0; i < 5; i++) {
    x.fillStyle = i % 2 ? 'rgba(0,0,0,.12)' : 'rgba(255,255,255,.07)';
    x.fillRect(176 + i * 30, 414, 30, 38);
  }
  x.restore();
  rr(176, 410, 148, 17, 8); fill('#c9a24a'); stroke(INK, 2.4);
  x.fillStyle = 'rgba(255,255,255,.45)'; x.fillRect(182, 413, 136, 4);
  rr(202, 426, 96, 22, 6); fill('#5b3a8e'); stroke(INK, 2.2);
  txt('TICKETS', 250, 437, 16, '#fff', 'center', 900);
  rr(286, 398, 34, 14, 3); fill('#fff3d6'); stroke(INK, 2);
  txt('★', 303, 406, 13, '#c96f2e', 'center', 900);
  circ(196, 424, 7); fill('#c9a24a'); stroke(INK, 2);
  txt('◷', 196, 425, 11, '#5b3a8e', 'center', 900);
  worker(158, 480, .84, '#ffd93d', '#8a5a3b', '#c0392b', 'wrench');
  shelf(568, 382, 32);
  jar(580, 352, 20, 28, '#ff8fab'); gear(24, 300, 15, '#c98a3c', 8, .2);
}
