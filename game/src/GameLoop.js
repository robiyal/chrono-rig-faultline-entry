// GameLoop — rendering and input. HUD pills prove the systems at a
// glance: numbered badges 1..FOUND, combo pips, TIME STABILIZED +150
// after three straight repairs, live RISK on the frame (miss glitch
// cracks it red), clock-direction marks (left forward, right broken
// backwards), HOLD TO SEAL on the last target, and the rotated
// TIMELINE HEALED! stamp that closes every level.
const SCENES = [workshopScene, towerScene, stationScene, observatoryScene];
const LOUPE_HOME = [[522, 448], [538, 452], [112, 448], [540, 448]];

function scenePanel(ox, oy, right) {
  RENDER_RIGHT = right;
  x.save(); rr(ox, oy, PANEL.w, PANEL.h, 18); x.clip(); x.translate(ox, oy);
  const g = x.createLinearGradient(0, 0, 0, PANEL.h);
  g.addColorStop(0, S.sky[0]); g.addColorStop(.62, S.wall);
  g.addColorStop(1, S.floor);
  x.fillStyle = g; x.fillRect(0, 0, PANEL.w, PANEL.h);
  backWall();
  // Time-of-day light wash, identical on both panels so it can never
  // read as a difference: warm dawn sun from the upper left in the
  // day levels, cool violet night air in the observatory where the
  // portal glow does the eye-catching instead.
  const wash = x.createRadialGradient(90, 40, 30, 90, 40, 620);
  wash.addColorStop(0, F === 3 ? 'rgba(150,130,255,.20)'
    : 'rgba(255,196,92,.34)');
  wash.addColorStop(.55, F === 3 ? 'rgba(110,90,220,.08)'
    : 'rgba(255,170,80,.13)');
  wash.addColorStop(1, 'rgba(255,170,80,0)');
  x.fillStyle = wash; x.fillRect(0, 0, PANEL.w, PANEL.h);
  const floorSheen = x.createLinearGradient(0, 402, 0, PANEL.h);
  floorSheen.addColorStop(0, 'rgba(255,220,150,.20)');
  floorSheen.addColorStop(1, 'rgba(120,60,20,.10)');
  x.fillStyle = floorSheen; x.fillRect(0, 402, PANEL.w, PANEL.h - 402);
  SCENES[F](right);
  x.restore();
  rr(ox, oy, PANEL.w, PANEL.h, 18); stroke(INK, 3.6);
}
// A found ring locks the object as it stands AFTER healing. Every
// target heals in place except the tower pendulum: its bob swings
// back to the left picture's side, so the ring follows the healed
// bob instead of floating over the empty broken-side spot. The
// click hitbox stays on the broken-side target in the catalog.
function ringCenter(d) {
  return d[0] === 'pendulum'
    ? [315 - Math.sin(.18) * 196, 150 + Math.cos(.18) * 196]
    : [d[1], d[2]];
}
function foundRings(ox, oy) {
  engine.found.forEach((key, i) => {
    const d = DIFFS.find(t => t[0] === key);
    const c = ringCenter(d);
    circ(ox + c[0], oy + c[1], d[3]); stroke('rgba(255,255,255,.92)', 10);
    circ(ox + c[0], oy + c[1], d[3]); stroke('#0d8a52', 6);
    const bx = ox + c[0] + d[3] * .72, by = oy + c[1] - d[3] * .72;
    circ(bx, by, 16); fill('#0d8a52'); stroke('#fff', 3.4);
    txt(String(i + 1), bx, by + 1, 20, '#fff', 'center', 900);
  });
  if (engine.hintKey) {
    const d = DIFFS.find(t => t[0] === engine.hintKey);
    const pulse = 1 + .12 * Math.sin(performance.now() / 140);
    circ(ox + d[1], oy + d[2], d[3] * pulse); stroke('#ffd93d', 7);
    circ(ox + d[1], oy + d[2], d[3] * pulse); stroke(INK, 2);
  }
  if (engine.seal) {
    const d = DIFFS.find(t => t[0] === engine.seal.key);
    const done = Math.min(1, (NOW - engine.seal.started) / 900);
    circ(ox + d[1], oy + d[2], d[3] + 14);
    stroke('rgba(255,255,255,.9)', 13);
    x.beginPath();
    x.arc(ox + d[1], oy + d[2], d[3] + 14, -Math.PI / 2,
          -Math.PI / 2 + done * Math.PI * 2);
    stroke('#c0392b', 9);
    pill(ox + d[1] - 86, oy + d[2] + d[3] + 24, 172, 38, '#c0392b');
    txt('HOLD TO SEAL…', ox + d[1], oy + d[2] + d[3] + 44, 21,
        '#fff', 'center', 900);
  }
}
function loupe(ox, oy) {
  if (!engine.zoomOn) return;
  const home = LOUPE_HOME[F];
  let lx = home[0], ly = home[1];
  const mx = engine.mouse.x - ox, my = engine.mouse.y - oy;
  if (mx > 60 && mx < PANEL.w - 60 && my > 60 && my < PANEL.h - 60) {
    lx = mx; ly = my;
  }
  const a = ox + lx, b = oy + ly;
  const off = document.createElement('canvas');
  off.width = PANEL.w; off.height = PANEL.h;
  x = off.getContext('2d'); scenePanel(0, 0, true); x = mainCtx;
  x.save(); circ(a, b, 54); x.clip();
  x.drawImage(off, lx - 36, ly - 36, 72, 72, a - 54, b - 54, 108, 108);
  x.fillStyle = 'rgba(255,255,255,.14)';
  x.beginPath(); x.ellipse(a - 20, b - 26, 34, 18, -.6, 0, 7); x.fill();
  line(a - 18, b, a + 18, b); line(a, b - 18, a, b + 18);
  stroke('rgba(192,57,43,.85)', 2);
  circ(a, b, 3); fill('#c0392b');
  x.restore();
  circ(a, b, 54); stroke('#8a5a2b', 8); stroke(INK, 2.4);
  line(a + 38, b + 38, a + 70, b + 70); stroke('#8a5a2b', 13);
  line(a + 38, b + 38, a + 70, b + 70); stroke(INK, 2);
  pill(a - 30, b + 44, 60, 26, '#3157c9');
  txt('1.5×', a, b + 58, 17, '#fff', 'center', 900);
}
function riskFrame(ox, oy) {
  const risk = engine.liveRisk;
  x.save(); rr(ox, oy, PANEL.w, PANEL.h, 18); x.clip();
  if (risk >= 70) {
    const g = x.createRadialGradient(ox + 300, oy + 260, 190, ox + 300, oy + 260, 430);
    g.addColorStop(0, 'rgba(255,60,40,0)'); g.addColorStop(1, 'rgba(214,40,30,.42)');
    x.fillStyle = g; x.fillRect(ox, oy, PANEL.w, PANEL.h);
    crackPath(ox + 596, oy + 8, 120, 2.5, rng(4242), 0, 3.4);
    crackPath(ox + 6, oy + 512, 110, -.7, rng(5151), 0, 3.4);
    crackPath(ox + 596, oy + 512, 96, 3.6, rng(6262), 0, 3);
  } else if (risk >= 35) {
    const g = x.createRadialGradient(ox + 300, oy + 260, 230, ox + 300, oy + 260, 440);
    g.addColorStop(0, 'rgba(255,140,40,0)'); g.addColorStop(1, 'rgba(240,120,40,.26)');
    x.fillStyle = g; x.fillRect(ox, oy, PANEL.w, PANEL.h);
    crackPath(ox + 596, oy + 10, 74, 2.5, rng(4242), 0, 2.6);
  } else if (risk <= 10) {
    const g = x.createRadialGradient(ox + 300, oy + 260, 200, ox + 300, oy + 260, 440);
    g.addColorStop(0, 'rgba(120,255,190,0)'); g.addColorStop(1, 'rgba(80,230,170,.30)');
    x.fillStyle = g; x.fillRect(ox, oy, PANEL.w, PANEL.h);
  }
  if (NOW < engine.glitchUntil) {
    for (let i = 0; i < 7; i++) {
      const gy = oy + 40 + i * 68, shift = (i % 2 ? 26 : -26);
      x.fillStyle = i % 2 ? 'rgba(255,60,80,.20)' : 'rgba(80,220,255,.20)';
      x.fillRect(ox + shift, gy, PANEL.w, 20);
      crackPath(ox + 60 + i * 78, gy, 86, 1.35, rng(8100 + i), 0, 3);
    }
    pill(ox + 190, oy + 18, 220, 42, '#c0392b');
    txt('RISK +8 GLITCH!', ox + 300, oy + 40, 24, '#fff', 'center', 900);
  }
  x.restore();
  rr(ox, oy, PANEL.w, PANEL.h, 18);
  stroke(risk >= 70 ? '#d62828' : risk >= 35 ? '#f07828'
    : risk <= 10 ? '#2ee6a8' : 'rgba(42,26,62,.35)',
    risk >= 35 || risk <= 10 ? 7 : 3.6);
}
function render() {
  const g = x.createLinearGradient(0, 0, 0, 720);
  g.addColorStop(0, '#fffaf0'); g.addColorStop(1, '#ffd9a3');
  x.fillStyle = g; x.fillRect(0, 0, 1280, 720);
  txt('CHRONO-RIG', 24, 40, 34, '#5b3a8e');
  txt('FAULTLINE', 24, 72, 24, '#c96f2e');
  pill(272, 14, 322, 62, '#ffffff');
  // Header sizes step down with label length so all four capsules
  // keep clear padding — CLOCK TOWER NOON (16 chars) must not slip
  // into the short-label size and touch the capsule edge.
  txt(S.label, 433, 46, S.label.length >= 18 ? 22
    : S.label.length >= 16 ? 24 : 27, '#c0392b', 'center', 900);
  pill(602, 20, 138, 50, engine.liveRisk >= 70 ? '#c0392b'
    : engine.liveRisk <= 10 ? '#1fae6e' : '#3157c9');
  txt(S.status, 671, 46, S.status.length > 7 ? 19 : 23, '#fff', 'center', 900);
  for (let i = 0; i < 3; i++) {
    heart(762 + i * 30, 44, 14, i < engine.hearts ? '#ff4d6d' : '#cbbfd6');
  }
  pill(852, 14, 196, 62, '#0e9c86');
  txt(`FOUND ${engine.foundCount}/${S.total}`, 950, 46, 30, '#fff', 'center', 900);
  pill(1062, 14, 194, 62, '#ff7fa5');
  txt(`LEFT ${engine.left}`, 1159, 46, 30, '#fff', 'center', 900);
  scenePanel(PANEL.leftX, PANEL.y, false);
  scenePanel(PANEL.rightX, PANEL.y, true);
  riskFrame(PANEL.rightX, PANEL.y);
  loupe(PANEL.rightX, PANEL.y);
  foundRings(PANEL.rightX, PANEL.y);
  circ(640, 352, 25); fill('#fff'); stroke(INK, 3);
  txt('?', 640, 354, 30, '#c96f2e', 'center', 900);
  if (engine.missMark) {
    const m = engine.missMark;
    line(m.x - 16, m.y - 16, m.x + 16, m.y + 16);
    line(m.x + 16, m.y - 16, m.x - 16, m.y + 16);
    stroke('#c0392b', 7);
  }
  txt('COMBO', 24, 626, 19, '#5b3a8e');
  for (let i = 0; i < 3; i++) {
    circ(112 + i * 24, 624, 9);
    fill(i < engine.combo ? '#ffd93d' : '#fff'); stroke(INK, 2.2);
  }
  txt('CLOCK ↻ fwd · broken ↺ back', 196, 626, 20, '#3157c9');
  const caption = engine.banner ? 'All repaired — timeline healed!'
    : engine.foundCount === [3, 4, 5, 6][F] ? S.caption
    : `${engine.foundCount} repaired — ${engine.left} to go!`;
  txt(caption, 24, 654, 25, '#5b3a8e');
  // Status pill owns the row directly under the panels, right-aligned
  // over the button cluster with a clear gap above RESTART — it never
  // touches or merges with a button at any thumbnail size.
  if (NOW < engine.stabilizedUntil || (engine.left === 1 && !engine.banner)) {
    const hot = NOW < engine.stabilizedUntil;
    pill(1004, 618, 266, 36, hot ? '#0d9c5f' : '#c0392b');
    rr(1008, 622, 258, 28, 14); stroke('rgba(255,255,255,.85)', 2);
    txt(hot ? 'TIME STABILIZED +150' : 'LAST ONE: HOLD TO SEAL',
        1137, 637, 20, '#fff', 'center', 900);
  }
  txt(`NEXT +${S.next}`, 24, 688, 25, '#0e9c86');
  txt(`RISK ${engine.liveRisk}%`, 196, 688, 25,
      engine.liveRisk > 60 ? '#c0392b' : '#c96f2e');
  txt(`SCORE ${engine.score}`, 330, 688, 25, '#5b3a8e');
  for (let i = 0; i < S.total; i++) {
    circ(520 + i * 30, 686, 10);
    fill(i < engine.foundCount ? '#1fae6e' : '#fff'); stroke(INK, 2.2);
  }
  for (const b of BUTTONS) {
    pill(b.x, b.y, b.w, b.h, b.c);
    const label = b.id === 'zoom' ? (engine.zoomOn ? 'ZOOM ON' : 'ZOOM')
      : b.id === 'sound' ? (engine.soundOn ? 'SOUND' : 'MUTE') : b.label;
    txt(label, b.x + b.w / 2, b.y + b.h / 2 + 1, 17, '#2a1a3e', 'center', 900);
  }
  if (engine.banner) {
    x.save(); x.translate(640, 356); x.rotate(-.07);
    rr(-300, -58, 600, 116, 18);
    fill('rgba(255,248,232,.94)'); stroke('#1fae6e', 9);
    rr(-282, -42, 564, 84, 12); stroke('#1fae6e', 3);
    txt('✓ ' + engine.banner.text, 0, -8, 46, '#0d8a52', 'center', 900);
    txt(S.label + ' · RISK ' + engine.liveRisk + '%', 0, 34, 22,
        '#5b3a8e', 'center', 900);
    x.restore();
  }
}
function frame(now) {
  NOW = now;
  engine.tick(now);
  render();
  requestAnimationFrame(frame);
}
function toGameCoords(ev) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: (ev.clientX - rect.left) / rect.width * 1280,
    y: (ev.clientY - rect.top) / rect.height * 720,
  };
}
canvas.addEventListener('pointerdown', ev => {
  const p = toGameCoords(ev);
  engine.mouse = p;
  engine.spot(p.x, p.y);
});
canvas.addEventListener('pointermove', ev => { engine.mouse = toGameCoords(ev); });
canvas.addEventListener('pointerup', () => engine.releaseSeal());
canvas.addEventListener('pointercancel', () => engine.releaseSeal());
engine.startLevel(0, false);
window.__chrono = {
  engine,
  audit: () => ({
    level: engine.level, found: engine.foundCount, total: S.total,
    rings: engine.foundCount, dots: engine.foundCount, left: engine.left,
    hearts: engine.hearts, score: engine.score, risk: engine.liveRisk,
    baseRisk: S.risk, combo: engine.combo,
    glitch: NOW < engine.glitchUntil,
    stabilized: NOW < engine.stabilizedUntil,
    seal: engine.seal ? engine.seal.key : null,
    banner: engine.banner ? engine.banner.text : null,
    healedKeys: [...engine.found],
    next: S.next, status: S.status, diffKeys: DIFFS.map(d => d[0]),
    targets: DIFFS.map(d => ({ key: d[0], x: d[1], y: d[2], r: d[3],
      found: engine.found.includes(d[0]) })),
    ringCenters: engine.found.map((key, i) => {
      const d = DIFFS.find(t => t[0] === key), c = ringCenter(d);
      return { n: i + 1, key, x: c[0], y: c[1], r: d[3] };
    }),
  }),
};
requestAnimationFrame(frame);
