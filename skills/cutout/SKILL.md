---
name: cutout
description: >-
  Builds cutout and collage animations, videos, posters and lettering in code: pictures printed with halftone dots like an
  old magazine, cut out with a white scissor border, hard shadows, torn paper and ransom-note letters, exported as MP4
  (vertical 9:16 or any size). Works with drawings made in code or with the user's own photos. Use when something should
  look like a magazine collage, cutout animation, vintage photomontage, zine or ransom note, or when the user asks for
  collage, recortes o fotomontaje. Not for pop-up books or paper scenes in 3D.
license: MIT
metadata:
  author: Ricardo Xalma (CostaCX)
  version: "1.1.0"
---

# Cutout

A collage is **printed pictures that do not belong together, cut out and put together**. Each thing is one flat piece of paper with its own print, a white edge and a shadow. `assets/paper.js` prints, cuts and moves, `assets/stage.js` is the clock and the camera, and `assets/scene.js` a finished example.

Answer, and write the lettering, in the user's language.

## The seven rules

1. **Everything is printed.** Draw with strong light and shade, from white to nearly black: the halftone dots need tones to work with. Flat colour gives flat dots.
2. **White edges and hard shadows.** Border 4 to 6 on objects, 3 on small parts, 0 on backgrounds and strips.
3. **Wrong sizes, on purpose.** A cup bigger than a door, a moon with an eye. One absurd meeting is the idea of the picture: choose it first.
4. **Mix sources.** One or two pieces in grey (`tone: 'mono'`) next to full colour, engraved lines next to soft shading.
5. **Three layers:** a page, a floor or a torn wall, and the objects. Leave a calm area around the main one.
6. **Pieces do not bend.** They slide, turn on a hinge, flip and are replaced by another cutting. Cut arms, wings, eyelids and jaws apart.
7. **Hands move them.** Things are slapped down, fast, and then stay still. Not everything moves at once.

## Steps

1. **Write the absurd idea in one line,** and list the pieces from back to front, with the parts that turn.
2. **Copy** `assets/` to a working folder. Rewrite `scene.js` for the user's subject: it is a CostaCX example, so change the character, the words and the signature.
3. **Make the pieces once** at the top of the file with `clip()`, in the place they have in the finished picture (720x1280).
4. **Place them in every pose** with `place()`, back to front. Move whole characters with `at()`.
5. **Contact sheet:** `python3 scripts/capture.py FOLDER sheet 1 3 5`. Look at one frame at full size too: `sheet 3 --size 1080x1920 --stills`.
6. **Video:** `python3 scripts/capture.py FOLDER video` writes `video.mp4` with sound. Watch it before delivering it.

`MANUAL.md` has every tool, a worked example and ready-made prompts.

`references/style.md` has the numbers behind the look, a palette, times and five subjects: read it before you choose colours and speeds. `examples/pear.js` is a second, shorter scene.

## How it moves

- **Arriving:** `place(p, slap(t, start))` for letters and objects. Floors and walls slide in with `pop()` in under half a second.
- **Hinges:** give `px` and `py`, the point of the paper fastener, and a small `r`.
- **Wings, lids and mouths:** squash one piece with `sy` around its edge.
- **Faces** are replaced: make one head for each expression, and change it for two or three poses.
- **Out of a cup, a pocket or a window:** put the piece in `at()` with a `mask`, and slide it up.
- **Lifted paper:** raise `lift`, and the shadow moves away.
- **Change scene** with `split()` and `scissors()`, or with a page that slides over everything.

## Photos

`const cat = await photo('cat.png')`, and then `clip((q) => q.drawImage(cat, 200, 500, 300, 400))`. A PNG without background keeps its outline. For a normal photo, clip it first with a path: `q.clip(P('M...Z'))`. Use the user's photos or free ones, never pictures copied from a magazine.

## Before rendering

- [ ] The dots can be seen in the light and in the dark parts.
- [ ] Neighbours are separated by a white edge, a shadow or a clear difference of tone.
- [ ] No letter touches the sides of the picture, and the title can be read at the size of a phone.
- [ ] Pieces that come from outside are longer than the picture: their ends never show.
- [ ] For vertical social video: nothing important against the right edge or in the bottom fifth, except the signature.

## Do not

- Put a halftone filter over the finished picture. Each piece has its own print, and it moves with it.
- Reproduce the work of a known collage artist or programme, or a character from a film. Create the user's own.
- Make a ransom-note message that threatens someone. The letters are for titles and jokes.
- Leave "COSTACX", its robot or its website in someone else's video.

## Requirements

`pip install -r scripts/requirements.txt`, Chrome or Chromium, and ffmpeg. The fonts are included, so it works offline.
