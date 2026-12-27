# Cutout

**A cutout and collage animation skill for AI agents.** Pictures printed like an old magazine, cut out with scissors and moved by hand: halftone dots, inks out of register, white borders, hard shadows and ransom-note letters. All in code: no image generator and no footage.

<p align="center"><img src="media/demo.webp" width="300" alt="Letters cut from magazines, a grey moon with a blue eye, flying fish and a tin robot in a giant teacup that takes off, until a pair of scissors cuts the page"></p>

<p align="center"><a href="media/demo.mp4">Watch the full video with sound</a></p>

<p align="center"><img src="media/storyboard.jpg" width="800" alt="Ten frames of the example video"></p>

The storyboard reads from left to right, top row first. The letters of the title are slapped on a night page, one by one. A checkered floor and a torn piece of wallpaper slide in, a moon rolls into place and opens its eye, and a cup drops on its saucer. A tin robot comes up from the cup. In the second row the saucer takes off on paper rays while the eye follows a flying fish. Then a pair of scissors cuts the page in two, and the signature is underneath.

## Install

```bash
npx skills add costacx/cutout
```

Or copy `skills/cutout/` into your agent's skills folder. In the Claude app, zip that folder and upload it as a skill.

## Ask for it

> Use the cutout skill. Vertical 8-second video: a pear with a top hat and a moustache floats over a sea of torn paper, held by two balloons. Title "HELLO YOU" in ransom-note letters.

> Use the cutout skill with the three photos I attach. Cut out each product, drop them on a checkered table one after another, and end with my shop's name on a strip of paper. 6 seconds, 1080x1920.

More prompts, and a step-by-step guide, in the [mini manual](skills/cutout/MANUAL.md).

## What it does

- **Old print,** with four dot screens, inks slightly out of register and yellowed paper. Also in one ink: grey, sepia, blue or red.
- **Scissor cuts,** with an uneven white border and a hard shadow that grows when the piece is lifted.
- **Ransom-note lettering** from four typefaces, each letter on its own piece of paper.
- **Paper to play with:** torn edges, sun rays, checkered floors and typed labels.
- **Your own photos,** printed and cut out like everything else.
- **Collage motion:** slaps, hinges, slits that things come out of, and a page cut in two by scissors.
- **MP4 export** in any size, with simple synthesised sounds.

## Frames

| | | |
|---|---|---|
| ![The tin robot waving from its teacup](media/frame-1.jpg) | ![The scissors cutting the page](media/frame-2.jpg) | ![The signature, over yellow rays](media/frame-3.jpg) |

## Try it without an agent

You need Python, Chrome and ffmpeg.

```bash
pip install -r skills/cutout/scripts/requirements.txt
python3 skills/cutout/scripts/capture.py skills/cutout/assets sheet   # contact sheet
python3 skills/cutout/scripts/capture.py skills/cutout/assets video   # 1080x1920 MP4
```

To play it live, run `python3 -m http.server -d skills/cutout/assets` and open `http://localhost:8000`.

## More animation skills

| Skill | Look |
|---|---|
| [claymation](https://github.com/costacx/claymation) | plasticine sculpted by hand, fingerprints included |
| [cubism](https://github.com/costacx/cubism) | front and profile at once, in bold colour planes |
| [linocut](https://github.com/costacx/linocut) | white cuts carved into black ink |
| [pixel-art](https://github.com/costacx/pixel-art) | a true 180x320 grid, dithering and sprites |
| [needle-felting](https://github.com/costacx/needle-felting) | soft wool, fuzzy edges and felt leaves |
| [cardboard](https://github.com/costacx/cardboard) | boxes, tape and corrugated edges in 3D |
| [wooden-puppets](https://github.com/costacx/wooden-puppets) | carved blocks, chipped paint and twisted cord |
| [embroidery](https://github.com/costacx/embroidery) | satin stitch, frayed patches and a needle that sews |

They install the same way: `npx skills add costacx/<name>`.

## Credits

Made by Ricardo Xalma, [CostaCX](https://costacx.com).

MIT licensed. See [NOTICE](NOTICE.md) for the fonts and the CostaCX brand.
