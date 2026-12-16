// DifferenceEngine — game state and rules. Finding is repairing: a
// clicked difference heals on the right panel and re-syncs with the
// left (timetable XXX returns to 18:40, dark lamps relight, portal
// cracks close). RISK is live pressure on top of the level base: a
// miss adds +8 and glitches the frame for one second; three finds in
// a row stabilize time for -6 RISK and +150 points. The last target
// is never a plain click — hold it 900ms to seal the faultline and
// earn the TIMELINE HEALED! stamp. NEXT is the next find's pay.
const PANEL = { leftX: 24, rightX: 656, y: 92, w: 600, h: 520 };
const BUTTONS = [
  { id: 'restart', label: 'RESTART', x: 884, y: 664, w: 92, h: 44, c: '#b388ff' },
  { id: 'hint', label: 'HINT', x: 982, y: 664, w: 92, h: 44, c: '#ffd93d' },
  { id: 'zoom', label: 'ZOOM', x: 1080, y: 664, w: 92, h: 44, c: '#3fb6c9' },
  { id: 'sound', label: 'SOUND', x: 1178, y: 664, w: 92, h: 44, c: '#ff9fbe' },
];
const engine = {
  level: 0, found: [], hearts: 3, score: 0, zoomOn: true, soundOn: true,
  hintKey: null, hintUntil: 0, missMark: null, banner: null,
  combo: 0, riskDelta: 0, glitchUntil: 0, stabilizedUntil: 0,
  seal: null, mouse: { x: 1180, y: 540 }, won: false,
  get spec() { return LEVELS[this.level]; },
  get foundCount() { return this.found.length; },
  get left() { return this.spec.total - this.found.length; },
  get liveRisk() {
    return Math.max(0, Math.min(99, this.spec.risk + this.riskDelta));
  },
  startLevel(n, keepScore) {
    this.level = n; F = n; S = LEVELS[n];
    DIFFS = TARGET_POOLS[n].slice(0, S.total);
    this.found = []; FOUND_KEYS = this.found; this.hearts = 3;
    this.hintKey = null; this.combo = 0; this.riskDelta = 0;
    this.glitchUntil = 0; this.stabilizedUntil = 0; this.seal = null;
    this.missMark = null; this.banner = null; this.won = false;
    if (!keepScore) this.score = 0;
  },
  registerFind(key) {
    this.found.push(key);
    this.score += S.next;
    this.combo += 1;
    if (this.combo >= 3) {
      this.combo = 0;
      this.riskDelta -= 6;
      this.score += 150;
      this.stabilizedUntil = performance.now() + 2200;
      chime(1180);
    }
    if (this.hintKey === key) this.hintKey = null;
    chime(880);
    if (this.left === 0) this.completeLevel();
  },
  spot(px, py) {
    // Returns 'found' | 'miss' | 'button' | 'outside'.
    for (const b of BUTTONS) {
      if (px >= b.x && px <= b.x + b.w && py >= b.y && py <= b.y + b.h) {
        this.press(b.id); return 'button';
      }
    }
    let lx = null;
    if (px >= PANEL.leftX && px < PANEL.leftX + PANEL.w) lx = px - PANEL.leftX;
    if (px >= PANEL.rightX && px < PANEL.rightX + PANEL.w) lx = px - PANEL.rightX;
    const ly = py - PANEL.y;
    if (lx === null || ly < 0 || ly > PANEL.h || this.banner) return 'outside';
    const hit = DIFFS.find(d => !this.found.includes(d[0]) &&
      Math.hypot(lx - d[1], ly - d[2]) <= Math.max(d[3], 38));
    if (hit && this.left === 1) {
      this.seal = { key: hit[0], started: performance.now() };
      return 'seal-start';
    }
    if (hit) {
      this.registerFind(hit[0]);
      return 'found';
    }
    this.hearts -= 1;
    this.combo = 0;
    this.riskDelta += 8;
    this.glitchUntil = performance.now() + 1000;
    this.missMark = { x: px, y: py, until: performance.now() + 700 };
    chime(180);
    if (this.hearts <= 0) {
      this.banner = { text: 'Hearts spent — shift restarts!', until: performance.now() + 1400, next: this.level };
    }
    return 'miss';
  },
  completeLevel() {
    const last = this.level >= LEVELS.length - 1;
    if (last) this.won = true;
    this.banner = {
      text: 'TIMELINE HEALED!',
      until: performance.now() + (last ? 2600 : 1500),
      next: last ? 0 : this.level + 1,
    };
    chime(1320);
  },
  releaseSeal() {
    if (this.seal && performance.now() - this.seal.started < 900) {
      this.seal = null;
      return 'seal-cancelled';
    }
    return 'seal-held';
  },
  press(id) {
    if (id === 'restart') this.startLevel(this.level, true);
    if (id === 'zoom') this.zoomOn = !this.zoomOn;
    if (id === 'sound') this.soundOn = !this.soundOn;
    if (id === 'hint') {
      const next = DIFFS.find(d => !this.found.includes(d[0]));
      if (next) {
        this.hintKey = next[0];
        this.hintUntil = performance.now() + 1800;
        this.score = Math.max(0, this.score - 30);
        chime(660);
      }
    }
  },
  tick(now) {
    if (this.seal && now - this.seal.started >= 900) {
      const key = this.seal.key;
      this.seal = null;
      this.registerFind(key);
    }
    if (this.banner && now > this.banner.until) {
      const next = this.banner.next;
      this.startLevel(next, next !== 0 || !this.won);
      if (next === 0) this.score = 0;
    }
    if (this.hintKey && now > this.hintUntil) this.hintKey = null;
    if (this.missMark && now > this.missMark.until) this.missMark = null;
  },
};
let audioCtx = null;
function chime(freq) {
  if (!engine.soundOn) return;
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    const o = audioCtx.createOscillator(), g = audioCtx.createGain();
    o.frequency.value = freq; o.type = 'sine';
    g.gain.setValueAtTime(.12, audioCtx.currentTime);
    g.gain.exponentialRampToValueAtTime(.001, audioCtx.currentTime + .25);
    o.connect(g).connect(audioCtx.destination);
    o.start(); o.stop(audioCtx.currentTime + .25);
  } catch (e) { /* sound is optional */ }
}
