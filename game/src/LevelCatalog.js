// Chrono-Rig Faultline — spot-the-difference time-repair for desktop
// browser (keyboard and mouse). Hook: the right picture is one event
// later than the left; spot what time broke, mend the portal stage by
// stage, and watch RISK fall from 81% to a healed 4%.
// Core loop: compare two panels -> click an event difference -> the
// right panel visibly HEALS and re-syncs with the left (XXX returns
// to 18:40, lamps relight, portal cracks close) -> NEXT paid, badge
// proves count -> hold the last target to seal -> TIMELINE HEALED!
// Living time: left clocks run forward, broken right clocks run
// backwards, faulty lamps stutter, portal sparks orbit; portal glow
// spills onto wall, floor and the operator's rim-lit edge.
// Live RISK: base arc 18/47/81/4, miss +8 with a one-second glitch,
// three straight repairs -6 and TIME STABILIZED +150. Three hearts,
// real 1.5x zoom loupe, hint pulse. Status lives in HUD pills only.
// Pacing: counts 8/10/9/11 grow with scene density; level 3 trades
// one target for the 81% faultline spike before the healed finale.
// Difference taxonomy, all represented in the frames: state (portal
// stage, operator mood, lamp lit/dark, owl asleep/awake), object
// (jar gone, crate star, poster symbol), color (gear brass/rose,
// animal orange/white, rug teal/pink), shape/position (pendulum side,
// clock hands, timetable row cancelled, moon crescent/full).
// Hitbox edge cases: clicks resolve to the nearest unfound target
// within its ring radius (minimum 38px); HUD buttons are checked
// first and never count as misses; clicks outside both panels are
// ignored; found targets cannot be re-clicked or double-counted.
// Four locations, one faultline: the portal cracks a stage further in
// every level until the observatory shift seals it. Each level declares
// its difference targets as [key, x, y, ringRadius] in panel-local
// coordinates (600x520); discovery order is catalog order, and every
// conspicuous visual change in a scene is a counted target.
const LEVELS = [
  { label: 'DAWN WORKSHOP', total: 8, risk: 18, next: 120, status: 'LATE!',
    sky: ['#ffe9c4', '#ffd9a0'], wall: '#f7e3bd', floor: '#c98a52',
    accent: '#0e7c86', trim: '#8a5a2b',
    caption: 'Three repaired — five to go!' },
  { label: 'CLOCK TOWER NOON', total: 10, risk: 47, next: 180, status: 'LATE!',
    sky: ['#cdeffd', '#a5dcf5'], wall: '#e8f2e4', floor: '#b07a4a',
    accent: '#14666e', trim: '#6e4a22',
    caption: 'Four mended — the gears are watching.' },
  { label: 'PORTAL STATION DUSK', total: 9, risk: 81, next: 260, status: 'LATE!',
    sky: ['#ffd9c9', '#c9a7e8'], wall: '#f2ddcf', floor: '#9c6644',
    accent: '#5b3a8e', trim: '#5e3a5e',
    caption: 'Five found — hold the faultline!' },
  { label: 'OBSERVATORY MENDED', total: 11, risk: 4, next: 90, status: 'HEALED!',
    sky: ['#3a2a72', '#241243'], wall: '#4a3a7d', floor: '#6e4a3a',
    accent: '#1fae8e', trim: '#c9a24a',
    caption: 'Six repaired — seal the last one!' },
];
// Portal stage and operator mood advance across the two panels: the
// right picture is always one event later than the left.
const LEFT_STAGE = [0, 1, 1, 2], RIGHT_STAGE = [1, 2, 2, 3];
const LEFT_MOOD = [0, 0, 1, 2], RIGHT_MOOD = [1, 1, 2, 3];
const TARGET_POOLS = [
  [['portal', 452, 215, 64], ['mood', 150, 292, 46], ['gear', 560, 96, 34],
   ['jar', 300, 102, 30], ['flag', 447, 58, 30], ['clock', 250, 215, 36],
   ['animal', 330, 496, 38], ['window', 142, 72, 34], ['lamp', 392, 74, 30],
   ['plant', 52, 414, 36], ['hat', 300, 398, 32], ['crate', 528, 442, 36]],
  [['portal', 150, 275, 62], ['mood', 452, 330, 46], ['pendulum', 350, 343, 52],
   ['clock', 315, 105, 52], ['gear', 548, 72, 34], ['bell', 70, 80, 38],
   ['jar', 205, 232, 32], ['window', 234, 176, 32], ['animal', 516, 416, 38],
   ['hat', 228, 322, 34]],
  [['portal', 440, 250, 60], ['mood', 250, 328, 46], ['poster', 300, 208, 32],
   ['lamp', 562, 168, 30], ['clock', 110, 152, 42], ['timetable', 132, 273, 58],
   ['crate', 520, 445, 40], ['animal', 352, 404, 38], ['bulbs', 510, 124, 28]],
  [['portal', 168, 240, 60], ['mood', 468, 328, 46], ['moon', 300, 82, 44],
   ['telescope', 368, 322, 44], ['chart', 518, 152, 50], ['orrery', 300, 440, 44],
   ['rug', 300, 492, 42], ['lamp', 420, 92, 34], ['jar', 537, 264, 32],
   ['animal', 138, 478, 38], ['clock', 548, 68, 38]],
];
