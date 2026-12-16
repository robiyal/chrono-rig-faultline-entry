// StationScene — Level 3, Portal Station Dusk. The faultline is open:
// timetable row cancelled, right lamp dark, poster flipped, pigeon
// white, one bulb blue, operator shocked behind the ticket counter.
function suitcase(a, b, w, h, c, star) {
  rr(a, b, w, h, 8); fill(c); stroke(INK, 2.8);
  line(a + w * .28, b, a + w * .28, b + h);
  line(a + w * .72, b, a + w * .72, b + h); stroke('rgba(42,26,62,.55)', 5);
  rr(a + w / 2 - 14, b - 10, 28, 12, 5); stroke(INK, 3.4);
  if (star) txt('★', a + w / 2, b + h / 2 + 1, 30, '#ffd93d', 'center', 900);
}
function lampPost(a, topY, baseY, lit) {
  line(a, topY + 16, a, baseY); stroke(INK, 6);
  line(a - 16, baseY, a + 16, baseY); stroke(INK, 6);
  circ(a, topY, 19); fill(lit ? '#ffe9a0' : '#5a4a6e'); stroke(INK, 3);
  if (lit) { circ(a, topY, 30); fill('rgba(255,214,110,.4)'); circ(a, topY, 10); fill('#fff6d6'); }
  x.beginPath(); x.moveTo(a - 24, topY - 14); x.lineTo(a + 24, topY - 14);
  x.lineTo(a, topY - 36); x.closePath(); fill('#3157c9'); stroke(INK, 2.6);
}
function stationScene(right) {
  const v = k => right && has(k);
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
    circ(bx, by + 12, 8); fill(v('bulbs') && i === 7 ? '#3157c9' : '#ffe9a0');
    stroke(INK, 2);
  }
  [14, 288, 572].forEach(px => {
    x.fillStyle = '#7a4a6e'; x.fillRect(px, 128, 22, 282);
    x.strokeStyle = 'rgba(42,26,62,.5)'; x.strokeRect(px, 128, 22, 282);
    x.fillStyle = 'rgba(255,255,255,.16)'; x.fillRect(px + 3, 128, 5, 282);
  });
  line(212, 104, 212, 126); line(388, 98, 388, 120); stroke(INK, 3.4);
  rr(196, 124, 208, 46, 10); fill('#3157c9'); stroke(INK, 3.2);
  txt('PORTAL STATION', 300, 148, 25, '#fff', 'center', 900);
  rr(262, 184, 76, 48, 7); fill(v('poster') ? '#3157c9' : '#ffb84d'); stroke(INK, 3);
  txt(v('poster') ? '★' : '◷', 300, 209, 34, '#fff', 'center', 900);
  line(110, 128, 110, 118); stroke(INK, 4);
  clockFace(110, 152, 32, v('clock') ? 11 : 6, v('clock') ? 55 : 30);
  rr(56, 210, 152, 126, 8); fill('#fff8e8'); stroke(INK, 3.2);
  rr(56, 210, 152, 34, 8); fill('#c96f2e'); stroke(INK, 2.4);
  txt('TIMES', 132, 228, 25, '#fff', 'center', 900);
  for (let i = 0; i < 3; i++) {
    const ry = 264 + i * 27, bad = v('timetable') && i === 2;
    txt(['DAWN', 'NOON', 'DUSK'][i], 68, ry, 20, bad ? '#c0392b' : '#5b3a8e', 'left', 900);
    txt(bad ? '✕✕✕' : ['07:05', '12:00', '18:40'][i], 198, ry, 20,
        bad ? '#c0392b' : '#0e7c86', 'right', 900);
    line(66, ry + 13, 198, ry + 13); stroke('rgba(42,26,62,.25)', 1.8);
  }
  lampPost(48, 168, 428, true);
  lampPost(562, 168, 428, !v('lamp'));
  portal(440, 250, 80, right ? RIGHT_STAGE[F] : LEFT_STAGE[F]);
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
  operator(250, 458, 1.0, right ? RIGHT_MOOD[F] : LEFT_MOOD[F]);
  rr(176, 414, 148, 58, 8); fill('#7a4a6e'); stroke(INK, 3);
  rr(176, 414, 148, 16, 8); fill('#c9a24a'); stroke(INK, 2.4);
  txt('TICKETS', 250, 448, 19, '#fff', 'center', 900);
  worker(158, 480, .84, '#ffd93d', '#8a5a3b', '#c0392b', 'wrench');
  jar(580, 352, 20, 28, '#ff8fab'); gear(24, 300, 15, '#c98a3c', 8, .2);
}
