// pear.js: second example. A pear gets eyes, a moustache, two balloons and a hat. Copy it over assets/scene.js to see it.
import { run, ramp, ease, pop, slap } from './stage.js';
import { clip, page, letters, label, place, at, lin, rad, oval, torn, burst, P } from './paper.js';
const { sin } = Math;

// 1. the cuttings, made once, where they go in the finished picture
const SKY = page((q) => burst(q, 360, 760, 14, '#f3b7a0', '#f8d9b8'));
const SEA = [0, 1, 2].map((i) => clip((q) => { q.fillStyle = lin(q, 0, 900, 0, 1280, ['#7cc4cf', '#3f97b4', '#235f92'][i], '#173a6a'); q.fill(torn([[-110, 930 + i * 95], [120, 960 + i * 95], [360, 925 + i * 95], [600, 965 + i * 95], [830, 930 + i * 95], [830, 1390], [-110, 1390]], 12)); }, { border: 8 }));
const PEAR = clip((q) => { q.fillStyle = rad(q, 350, 800, 210, '#f6f0a0', '#c9cf4a', '#7f9a2e', '#3f5a20'); q.fill(P('M360 520C430 520 430 620 460 690C530 760 540 940 360 944C180 940 190 760 260 690C290 620 290 520 360 520Z')); });
const HAT = clip((q) => { q.fillStyle = lin(q, 270, 0, 450, 0, '#777', '#333', '#111'); q.fill(P('M288 372H432L424 520H296Z')); oval(q, 360, 522, 118, 20); q.fill(); q.fillStyle = '#c8342c'; q.fillRect(294, 474, 132, 30); }, { tone: 'mono' });
const EYES = [308, 412].map((x) => clip((q) => { q.fillStyle = '#fffaf0'; oval(q, x, 676, 30, 34); q.fill(); q.fillStyle = '#2f7f9a'; oval(q, x + 4, 680, 18); q.fill(); q.fillStyle = '#0c0a10'; oval(q, x + 4, 680, 9); q.fill(); }, { border: 3 }));
const MOUSTACHE = clip((q) => { q.fillStyle = '#5a2f1c'; q.fill(P('M360 756C330 730 280 740 256 786C296 800 340 800 360 778C380 800 424 800 464 786C440 740 390 730 360 756Z')); }, { border: 4 });
const BALLOONS = [['#d8433c', 130, 470], ['#2f7f9a', 600, 540]].map(([c, x, y]) => clip((q) => { q.strokeStyle = '#4a342c'; q.lineWidth = 4; q.stroke(P(`M${x} ${y + 80}Q${x + 14} ${y + 200} ${360 + (x - 360) * 0.45} 800`)); q.fillStyle = rad(q, x, y, 84, '#ffffff', c, c, '#3a1420'); oval(q, x, y, 70, 86); q.fill(); }));
const TITLE = letters('HELLO YOU', 360, 180, 62), TAG = label('open all summer', 360, 1160, 44, { font: 'type', tilt: -0.03 });

// 2. every pose: place them, from back to front
function paint(g, t) {
  place(SKY); TITLE.forEach((p, i) => place(p, slap(t, 0.1 + i * 0.09)));
  const drift = { dy: 14 * sin(t * 2.4), r: 0.05 * sin(t * 1.7) };
  place(SEA[0], { y: 500 * (1 - pop(t, 0.6)), x: 20 * sin(t * 1.5) });
  at(360, 940, () => {
    BALLOONS.forEach((p, i) => place(p, { y: -900 * (1 - ease(ramp(t, 1.5 + i * 0.15, 0.6))), px: 360, py: 800, r: 0.04 * sin(t * 2 + i) }));
    place(PEAR, slap(t, 1)); EYES.forEach((p, i) => place(p, { ...slap(t, 1.5 + i * 0.12), sy: t % 1.6 > 1.45 && t > 2 ? 0.1 : 1 })); place(MOUSTACHE, { ...slap(t, 1.8), y: 4 * sin(t * 12) });
    place(HAT, { y: -700 * (1 - ramp(t, 2, 0.25)) - 40 * sin(ramp(t, 3, 0.4) * 3.14) });
  }, drift);
  place(SEA[1], { y: 500 * (1 - pop(t, 0.72)), x: 24 * sin(t * 1.5 + 2) }); place(SEA[2], { y: 500 * (1 - pop(t, 0.84)), x: 20 * sin(t * 1.5 + 4) }); place(TAG, slap(t, 2.5));
}
run({ paint, dur: 4, sounds: [[0.6, 'whoosh'], [1, 'thud'], [2.25, 'pop'], [2.5, 'thud'], [2.7, 'chime']].concat([0, 1, 2, 3, 4, 5, 6, 7].map((i) => [0.12 + i * 0.09, 'pop', 0.4])) });
