# Cutout

**A cutout and collage animation skill for AI agents.** Pictures printed like an old magazine, cut out with scissors and moved by hand: halftone dots, inks out of register, white borders, hard shadows and ransom-note letters. All in code: no image generator and no footage.

<p align="center"><a href="https://skillshubmcp.com/en/skill/videos/"><img src="https://raw.githubusercontent.com/costacx/claymation/main/media/skillshub-videos-en.jpg" width="800" alt="SkillsHub MCP: Claude skills for making videos. Styles, skills and tools to create, animate and edit"></a></p>

<p align="center"><b>Looking for many more styles?</b> Visit <a href="https://skillshubmcp.com/en/skill/videos/">SkillsHub MCP</a>: visual styles, skills and tools to create, animate and edit videos with Claude, each one with its own page.</p>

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

## Second example: pear

<p align="center"><img src="media/example-2.jpg" width="800" alt="Five frames of the second example. A pear gets eyes, a moustache, two balloons and a hat"></p>

A pear gets eyes, a moustache, two balloons and a hat. It is short on purpose, so that you can read all its code in one minute: [`pear.js`](skills/cutout/examples/pear.js). [Watch it with sound](media/example-2.mp4). To see it move, copy it over `assets/scene.js`.

## Near the surface

<p align="center"><img src="media/details.jpg" width="800" alt="Four details of the example video at full size"></p>

Four details of the main example at full size, to see how it is made. The numbers behind it, a palette and five ways to begin are in the [style reference](skills/cutout/references/style.md).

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
| [origami](https://github.com/costacx/origami) | sheets that really fold, cranes and pleated forests |
| [surrealism](https://github.com/costacx/surrealism) | melting shapes, impossible objects and old varnish |
| [post-impressionism](https://github.com/costacx/post-impressionism) | thick strokes that follow a current, painted live |
| [pop-art](https://github.com/costacx/pop-art) | thick ink, dot screens and a big "POW!" |
| [bauhaus](https://github.com/costacx/bauhaus) | circles, squares and triangles that build a poster |
| [ukiyo-e](https://github.com/costacx/ukiyo-e) | a Japanese print, made colour by colour, that comes alive |
| [rubber-hose](https://github.com/costacx/rubber-hose) | a 1930s cartoon, with its worn film and its own band |
| [watercolor](https://github.com/costacx/watercolor) | a storybook page that takes colour where drops fall |
| [charcoal](https://github.com/costacx/charcoal) | a raw drawing that remembers every former pose |
| [shadow-puppetry](https://github.com/costacx/shadow-puppetry) | leather lace, a trembling flame and soft shadows |
| [german-expressionism](https://github.com/costacx/german-expressionism) | crooked painted streets and a shadow with its own will |
| [sand-animation](https://github.com/costacx/sand-animation) | sand on a lit glass, drawn and swept by a hand |
| [miniature-diorama](https://github.com/costacx/miniature-diorama) | a tiny painted town on a table, under a macro lens |
| [stained-glass](https://github.com/costacx/stained-glass) | coloured glass, lead and a sun that rises behind |
| [mosaic](https://github.com/costacx/mosaic) | small stones that fly in and make a picture |
| [chalkboard](https://github.com/costacx/chalkboard) | chalk, dust and a duster that never cleans well |
| [flipbook](https://github.com/costacx/flipbook) | pencil drawings on paper that a thumb makes run |
| [low-poly](https://github.com/costacx/low-poly) | a faceted world of flat triangles and clean light |
| [kinetic-typography](https://github.com/costacx/kinetic-typography) | words that act what they say |
| [oil-painting](https://github.com/costacx/oil-painting) | thick paint, canvas and a visible brush |
| [ink-wash](https://github.com/costacx/ink-wash) | black ink that spreads on wet rice paper |
| [psychedelic](https://github.com/costacx/psychedelic) | melting posters, liquid letters and colours that vibrate |
| [blacklight](https://github.com/costacx/blacklight) | fluorescent paint that only glows in the dark |
| [steampunk-puppetry](https://github.com/costacx/steampunk-puppetry) | brass, gears, steam and strings |
| [pointillism](https://github.com/costacx/pointillism) | thousands of dots that mix in your eye |
| [art-nouveau](https://github.com/costacx/art-nouveau) | whiplash lines, flowers and golden halos |
| [paper-quilling](https://github.com/costacx/paper-quilling) | rolled strips of paper standing on their edge |
| [voxel-art](https://github.com/costacx/voxel-art) | a world of little cubes, built block by block |

They install the same way: `npx skills add costacx/<name>`.

## Credits

Made by Ricardo Xalma, [CostaCX](https://costacx.com).

MIT licensed. See [NOTICE](NOTICE.md) for the fonts and the CostaCX brand.

## ¿Hablas español?

<p align="center"><a href="https://skillshubmcp.com/skill/videos/"><img src="https://raw.githubusercontent.com/costacx/claymation/main/media/skillshub-videos-es.jpg" width="800" alt="SkillsHub MCP: skills de Claude para hacer vídeos. Estilos, skills y herramientas para crear, animar y editar"></a></p>

<p align="center"><b>¿Buscas muchos más estilos?</b> Entra en <a href="https://skillshubmcp.com/skill/videos/">SkillsHub MCP</a>: estilos visuales, skills y herramientas para crear, animar y editar vídeos con Claude, cada uno con su ficha.</p>
