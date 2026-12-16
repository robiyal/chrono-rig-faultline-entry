// TowerScene — Level 2, Clock Tower Noon. Pendulum hall: the bob swings
// to the other side, the bell rings with a star, the owl wakes, and the
// operator pulls the tower lever from the right side of the panel.
function archWin(a, b, w, h, skyC) {
  x.beginPath(); x.moveTo(a, b + h); x.lineTo(a, b + w / 2);
  x.arc(a + w / 2, b + w / 2, w / 2, Math.PI, 0); x.lineTo(a + w, b + h);
  x.closePath(); fill(skyC); stroke(S.trim, 7); stroke(INK, 2.4);
  line(a + w / 2, b + 4, a + w / 2, b + h);
  line(a + 3, b + h * .45, a + w - 3, b + h * .45);
  line(a + 3, b + h * .75, a + w - 3, b + h * .75); stroke(S.trim, 4);
}
function bell(a, b, s, tilt, star) {
  x.save(); x.translate(a, b); x.rotate(tilt);
  line(0, -34 * s, 0, -14 * s); stroke(INK, 4 * s);
  x.beginPath(); x.moveTo(-26 * s, 26 * s);
  x.quadraticCurveTo(-24 * s, -16 * s, 0, -20 * s);
  x.quadraticCurveTo(24 * s, -16 * s, 26 * s, 26 * s);
  x.closePath(); fill('#e8b64c'); stroke(INK, 3);
  x.save(); x.clip();
  x.fillStyle = 'rgba(0,0,0,.18)'; x.fillRect(8 * s, -22 * s, 20 * s, 52 * s);
  x.fillStyle = 'rgba(255,255,255,.5)'; x.fillRect(-19 * s, -14 * s, 8 * s, 38 * s);
  [-6, 6, 17].forEach(yy => {
    x.beginPath(); x.moveTo(-27 * s, yy * s);
    x.quadraticCurveTo(0, (yy + 6) * s, 27 * s, yy * s);
    stroke('rgba(138,90,43,.75)', 2.4 * s);
  });
  for (let i = 0; i < 7; i++) {
    circ((-18 + i * 6) * s, 11 * s, 1.8 * s); fill('rgba(138,90,43,.8)');
  }
  x.restore();
  circ(0, -24 * s, 6 * s); fill('#8a5a2b'); stroke(INK, 2.2);
  rr(-30 * s, 24 * s, 60 * s, 10 * s, 4 * s); fill('#c98a3c'); stroke(INK, 2.6);
  line(-30 * s, 29 * s, 30 * s, 29 * s); stroke('rgba(255,255,255,.5)', 2);
  line(0, 34 * s, 0, 40 * s); stroke(INK, 3.4 * s);
  circ(0, 44 * s, 8 * s); fill('#8a5a2b'); stroke(INK, 2.2);
  circ(-2.5 * s, 41 * s, 2.4 * s); fill('#ffe1a0');
  if (star) txt('★', 0, 2 * s, 30 * s, '#fff3d6', 'center', 900);
  x.restore();
  line(a + 16 * s, b + 30 * s, a + 22 * s, b + 118 * s); stroke('#8a5a2b', 3.4);
  for (let i = 0; i < 6; i++) {
    const ry = b + (44 + i * 13) * s, rx = a + (17 + i * .9) * s;
    line(rx - 3, ry, rx + 3, ry + 5); stroke('rgba(60,36,18,.7)', 1.8);
  }
  circ(a + 22 * s, b + 122 * s, 6.5 * s); fill('#c0392b'); stroke(INK, 2);
  circ(a + 20 * s, b + 120 * s, 2 * s); fill('#ffb3ab');
}
function towerScene(right) {
  const v = k => variantShown(right, k);
  x.fillStyle = S.floor; x.fillRect(0, 402, 600, 118);
  x.strokeStyle = 'rgba(42,26,62,.32)';
  for (let i = 0; i < 6; i++) { line(0, 420 + i * 18, 600, 420 + i * 18); x.stroke(); }
  for (let i = 0; i < 8; i++) { line(i * 82 + ((i % 2) * 30), 402, i * 82 - 14, 520); x.stroke(); }
  ell(315, 486, 170, 28); fill('rgba(49,87,201,.45)'); stroke(INK, 2.4);
  ell(470, 478, 130, 24); fill('rgba(255,190,90,.4)');
  archWin(152, 26, 106, 226, '#bfeaff');
  circ(205, 92, 25); fill('#ffd93d'); stroke(INK, 2.6);
  for (let i = 0; i < 8; i++) {
    const t = i / 8 * Math.PI * 2;
    line(205 + Math.cos(t) * 32, 92 + Math.sin(t) * 32,
         205 + Math.cos(t) * 42, 92 + Math.sin(t) * 42); stroke('#f0a832', 4);
  }
  circ(197, 88, 3); fill(INK); circ(213, 88, 3); fill(INK);
  x.beginPath(); x.arc(205, 96, 9, .15 * Math.PI, .85 * Math.PI); stroke(INK, 2.6);
  ell(178, 150, 26, 13); fill('#fff'); stroke(INK, 2.2);
  if (!v('window')) { ell(234, 176, 22, 11); fill('#fff'); stroke(INK, 2.2); }
  else txt('✦', 234, 176, 28, '#f0a832', 'center', 900);
  shelf(140, 252, 130);
  jar(150, 218, 26, 34, '#ff8fab');
  if (!v('jar')) jar(186, 212, 28, 40, '#3fb6c9');
  else {
    x.setLineDash([5, 5]); rr(186, 212, 28, 40, 5);
    stroke('rgba(42,26,62,.45)', 2); x.setLineDash([]);
  }
  jar(222, 218, 26, 34, '#ffb84d');
  owl(252, 222, .62, false);
  rr(8, 30, 128, 16, 6); fill(S.trim); stroke(INK, 2.6);
  bell(70, 84, 1.05, v('bell') ? .22 : -.12, v('bell'));
  gear(352, 62, 27, '#b08968', 9, .2); gear(402, 96, 19, '#e0a83c', 8, 1.0);
  gear(548, 72, 25, v('gear') ? '#ff8fab' : '#e0a83c', 8, .7);
  gear(500, 128, 17, '#3fb6c9', 8, .4); gear(566, 150, 15, '#b08968', 8, 1.3);
  rr(258, 18, 114, 20, 8); fill(S.trim); stroke(INK, 2.6);
  clockFace(315, 105, 44, v('clock') ? 11 : 12, v('clock') ? 55 : 0);
  const ang = (v('pendulum') ? 1 : -1) * .18;
  const bx = 315 + Math.sin(ang) * 196, by = 150 + Math.cos(ang) * 196;
  ell(bx, 492, 52, 9); fill('rgba(42,26,62,.25)');
  line(315, 150, bx, by); stroke('#8a5a2b', 7); stroke(INK, 1.6);
  for (let i = 1; i < 6; i++) {
    const px = 315 + (bx - 315) * i / 6, py = 150 + (by - 150) * i / 6;
    circ(px, py, 4.6); fill('#c98a3c'); stroke(INK, 1.6);
  }
  circ(bx, by, 43); fill('#e8b64c'); stroke(INK, 3.4);
  circ(bx, by, 36); stroke('rgba(138,90,43,.8)', 3);
  circ(bx, by, 29); fill('#c98a3c'); stroke(INK, 2.4);
  for (let i = 0; i < 12; i++) {
    const t = i / 12 * Math.PI * 2;
    line(bx + Math.cos(t) * 31, by + Math.sin(t) * 31,
         bx + Math.cos(t) * 35, by + Math.sin(t) * 35);
    stroke('rgba(255,243,214,.85)', 2.2);
  }
  txt('◷', bx, by + 2, 40, '#fff3d6', 'center', 900);
  x.beginPath(); x.arc(bx - 14, by - 16, 24, Math.PI * 1.05, Math.PI * 1.45);
  stroke('rgba(255,255,255,.7)', 4);
  shelf(22, 306, 128);
  jar(30, 272, 26, 34, '#9b7ede'); jar(62, 266, 28, 40, '#4fe3a5');
  jar(96, 272, 26, 34, '#ff6b6b');
  gear(34, 362, 18, '#c98a3c', 8, .3); jar(66, 352, 22, 30, '#ffd93d');
  portal(150, 275, 84, v('portal') ? RIGHT_STAGE[F] : LEFT_STAGE[F]);
  crate(486, 428, 70, 56, false);
  crate(506, 386, 54, 44, false);
  line(520, 424, 574, 424); stroke('#6e4525', 7);
  owl(546, 388, .85, v('animal'));
  contactShadow(402, 478, 76);
  line(398, 462, 424, 368); stroke('#8a5a2b', 9); stroke(INK, 1.6);
  line(402, 440, 420, 376); stroke('rgba(255,225,160,.65)', 3);
  circ(426, 362, 13); fill('#c0392b'); stroke(INK, 2.8);
  circ(421, 357, 4); fill('#ffb3ab');
  rr(374, 456, 56, 20, 6); fill('#6e4525'); stroke(INK, 2.4);
  circ(402, 466, 9); fill('#c98a3c'); stroke(INK, 2.2);
  circ(402, 466, 3.4); fill(INK);
  operator(452, 462, 1.02, v('mood') ? RIGHT_MOOD[F] : LEFT_MOOD[F]);
  contactShadow(230, 476, 118);
  rr(178, 404, 104, 12, 5); fill('#b07a45'); stroke(INK, 2.4);
  x.fillStyle = '#c98a52'; x.fillRect(181, 406, 98, 4);
  line(190, 416, 182, 470); line(270, 416, 278, 470); stroke('#6e4525', 6);
  line(186, 446, 274, 446); stroke('#6e4525', 4);
  worker(228, 392, .9, '#ff8c42', '#8a5a3b', v('hat') ? null : '#3157c9', 'wrench');
  worker(352, 494, .86, '#7ed957', '#6e4525', null, 'jar');
  plant(40, 458, .78, false);
  shelf(568, 360, 32);
  jar(578, 330, 20, 28, '#ff8fab'); gear(24, 238, 15, '#b08968', 8, .9);
}
