# Mini manual

## 1. Make your first collage

Copy the `assets` folder, and replace `scene.js` with this:

```js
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
```

Look at it: `python3 scripts/capture.py FOLDER sheet 0.7 2.1 3.6`. Render it: `python3 scripts/capture.py FOLDER video`.

The picture is always 720 wide and 1280 tall, with (0, 0) at the top left. Pieces may reach 130 units out of it on every side. Angles are in radians.

## 2. The tools

**Make a piece** (once, outside `paint`)

| Tool | What it makes |
|---|---|
| `clip((q) => { … }, {border, shadow, tone, cell, dots, edge})` | a cutting. `q` is a canvas 2D context. `tone`: `'mono'`, `'sepia'`, `'blue'` or `'red'` for one ink. `cell`: size of the dots, 3.1. `dots`: how strong they are, 0 to 1 |
| `page((q) => { … })` | background: no border, no shadow |
| `letters(text, x, y, size, {gap, styles, wild, border})` | ransom-note word, one piece per letter. `wild`: how crooked, 0 to 1 |
| `label(text, x, y, size, {paper, ink, font, tilt})` | one line on a strip of paper |
| `await photo(url)` | your picture, for `q.drawImage` |

Fonts: `block`, `round`, `fat`, `type`.

**Draw inside a cutting**

| Tool | What it does |
|---|---|
| `P('M…Z')` · `oval(q, x, y, a, b, turn)` | shapes. After them, `q.fill()` or `q.stroke()` |
| `lin(q, x, y, X, Y, …colors)` · `rad(q, x, y, r, …colors)` | light and shade: across, or as on a ball |
| `torn([[x, y], …], rough)` | shape with torn edges |
| `burst(q, x, y, n, a, b)` · `checkers(q, y, a, b)` | sun rays · floor in perspective |
| `rnd(a, b)` | random number, the same in every render |

**Place it** (in every pose)

| Tool | What it does |
|---|---|
| `place(piece, {x, y, r, s, sx, sy, px, py, lift})` | moves, turns and sizes it around (`px`, `py`). `lift`: 1 resting, 5 in the air |
| `place(piece, slap(t, start))` | slapped on the table |
| `at(x, y, fn, {dx, dy, r, s, sx, mask})` | the same for everything placed inside `fn`. `mask`: only what is inside this path can be seen |
| `split(a, b, k, open, under)` | cuts all that is already placed, from `a` to `b`. `k`: how far. `open`: separates the halves. `under()` paints what is below |
| `scissors(x, y, {r, open, s})` | scissors with the hinge at (x, y) |

In `run()`, `light` is brightness, contrast and saturation, and `specks` the dust of the print.

## 3. Choose the pieces

| For | Use |
|---|---|
| Sky, wall, table | `page`, `torn`, `checkers`, `burst` |
| The hero | six to ten cuttings, with the arms and the head apart |
| Something strange | one piece in `tone: 'mono'` with a detail in colour |
| Title | `letters`, up to seven letters per line at size 85 |
| Dates, websites, small print | `label` |

**Sizes.** The hero takes about half the height. Letters under 45 units are hard to read, so use `label` for long texts. Dots of 3 units look like a magazine, and of 6 like a newspaper or a poster.

## 4. Prompts to copy

**A story**
> Use the cutout skill. Vertical 8-second video: a pear with a top hat and a moustache floats over a sea of torn paper, held by two balloons. Title "HELLO YOU" in ransom-note letters.

**Products**
> Use the cutout skill with the three photos I attach. Cut out each product, drop them on a checkered table one after another, and end with my shop's name on a strip of paper. 6 seconds, 1080x1920.

**An event**
> Use the cutout skill. Announce a vinyl market: a giant record rolls in like a sun behind a small grey city, and hands with rings hold up the date. Red and cream rays behind.

**A band**
> Use the cutout skill. A radio with bird legs walks across a page of blue dots. Every time it stops, its door opens and a paper flower comes out. 10 seconds, loop.

**A still**
> Use the cutout skill. One vertical poster: a lighthouse growing out of a coffee pot, at night, with the title "OPEN LATE". Coffee pot in grey, everything else in colour.

To correct a result, name the piece and the change: "bigger dots on the wall", "the moon in sepia", "thicker white edge", "straighter letters".

## 5. If it does not look right

| You see | Do this |
|---|---|
| Clean vector drawing with dots | More light and shade: four colours in `lin` and `rad`, from almost white to dark |
| Muddy, dark print | Lighter colours. Printing darkens them. Or lower `dots` to 0.45 |
| Moiré when a piece turns | Give it another `cell`, 3.6 for example |
| The hero gets lost | Calmer background behind it, thicker `border`, or put the background in one ink |
| Everything floats | Put a floor, and keep `lift` at 1 when things are still |
| It takes minutes to render | A piece is being made inside `paint`. Take it out |
