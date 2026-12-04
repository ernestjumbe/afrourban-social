# Render input implementation guide

## Overview

Use this guide to edit all four JSON examples without changing their template contracts. Field definitions come from the schemas in [SinglePost.tsx](../../src/templates/SinglePost.tsx), [Carousel.tsx](../../src/templates/Carousel.tsx), [Reel.tsx](../../src/templates/Reel.tsx) and [NewsReel.tsx](../../src/templates/NewsReel.tsx).

## Key patterns and input shapes

All fields listed below are required. Text and media reference fields are strings unless another type is specified. Empty media strings disable the corresponding template photo block or audio track; they do not mean the field may be omitted. Every other text field must contain visible text and stay within the length caps below. Invalid props stop the render and list each failing field; nothing is written to `out/`.

### Length caps

| Output | Field caps (characters) |
| ------ | ----------------------- |
| `SinglePost` | `category` 16, `kicker` 36, `headline` 140, `summary` 200, `source` 50 |
| `Carousel` | `label` 40; `question` 120, `hint` 120; each option 30, `footer` 80; `answer` 20, `explanation` 220, `cta` 50; `title` 90, `body` 300 |
| `Reel` | `kicker` 30, `title` 60, `subtitle` 80, `question` 120, each option 30, `fact` 160, `outro` 60, `cta` 40 |
| `NewsReel` | `category` 16, `kicker` 32, `hook` 100, beat `title` 70, beat `body` 200, `source` 80, `outro` 80, `cta` 40 |

The caps are estimates from each layout's font sizes. They are defined next to each schema in `src/templates/`; change them there if Studio shows text fitting or overflowing at a different length.

### Single-post example

[single-news.json](../single-news.json) supplies `category`, `kicker`, `headline`, `summary`, `source` and `photo`.

- `photo: ""` produces the text-only layout rather than a placeholder photo.
- Keep headlines, summaries and attribution concise enough for the fixed portrait canvas.
- A nonempty photo switches to a photo layout with smaller headline sizes.

### Carousel example

[carousel-ghana.json](../carousel-ghana.json) contains `slides`, an array of 1 to 20 objects. Each object's `type` selects its required fields:

| `type`     | Other required fields                   | Additional constraints                    |
| ---------- | --------------------------------------- | ----------------------------------------- |
| `question` | `label`, `question`, `hint`             | Strings                                   |
| `options`  | `label`, `options`, `footer`            | `options` is an array of 2 to 4 strings   |
| `answer`   | `label`, `answer`, `explanation`, `cta` | `answer` must match an option on the nearest earlier `options` slide |
| `text`     | `label`, `title`, `body`, `photo`       | `photo: ""` omits the image               |

The example uses the first three types, but the schema also supports `text`. Slide types can be mixed and reordered without an enforced narrative relationship. The carousel renders frame zero as the first slide and exports one image per slide through the supplied script.

### Quiz reel example

[reel-quiz.json](../reel-quiz.json) supplies `kicker`, `title`, `subtitle`, `questions`, `outro`, `cta`, `secondsPerQuestion`, `revealSeconds` and `music`. The whole reel must stay within 60 seconds.

- `questions` contains 1 to 10 objects, each with `question`, `options`, `answerIndex` and `fact`.
- `options` contains 2 to 4 strings. `answerIndex` is an integer from 0 to 3 and must be less than the number of options.
- `secondsPerQuestion` is a number from 2 to 15; `revealSeconds` is a number from 1 to 8. Neither is restricted to integers.
- Each question has an ask phase and answer reveal, with a fixed 3-second intro and 4-second outro.
- Duration metadata rounds combined ask/reveal seconds per question to 30 fps frames; rendering rounds the two phases separately. Whole-second values, as in the example, avoid rounding discrepancies.
- The example has five questions and totals 52 seconds. Any duration or question count in `kicker` or `subtitle` remains manually maintained text.

### News reel example

[reel-news.json](../reel-news.json) supplies `category`, `kicker`, `hook`, `beats`, `source`, `outro`, `cta`, `hookSeconds`, `secondsPerBeat` and `music`.

- `beats` contains 1 to 6 objects, each with `title`, `body` and `photo`.
- `photo: ""` omits that beat's image.
- `hookSeconds` is a number from 2 to 6; `secondsPerBeat` is a number from 3 to 10. Neither is restricted to integers.
- Duration is the rounded hook frame count plus beat count times rounded beat frame count, then a fixed 4-second outro, all at 30 fps.
- The three-beat example totals 22 seconds. The whole reel must stay within 60 seconds.

### Media references

- Place photos in [public/photos/](../../public/photos/) and audio in [public/audio/](../../public/audio/). Both currently contain only `.gitkeep` placeholders.
- Reference a local photo as `photos/story.jpg` or music as `audio/music.mp3`, without the `public/` prefix. These are path examples, not supplied assets. Other folders, other file types and `http://` URLs are rejected.
- The [photo helper](../../src/brand/components.tsx) and video audio code pass strings beginning with `http` directly to Remotion; other nonempty strings use `staticFile()`.
- Use `""` for no music. Both reels play nonempty music references at volume `0.6`.
- A missing file at a nonempty path does not trigger the empty-string layout. Remote assets require access at preview and render time.

## Integration points

- [package.json](../../package.json) maps each render script to its JSON example and composition ID.
- [src/Root.tsx](../../src/Root.tsx) attaches schemas and derives durations from the supplied props.
- [src/defaults.ts](../../src/defaults.ts) provides separate Studio defaults. Editing JSON does not update that module.
- [Template documentation](../../src/templates/docs/implementation.md) explains rendering behavior; [brand documentation](../../src/brand/docs/implementation.md) explains shared media and visual primitives.

## Common tasks

### Change an existing output

1. Select the matching example from the [data overview](AGENTS.MD).
2. Update content while retaining required fields and schema limits.
3. Check answer indexes, array order, media paths and any manually written counts.
4. If the same content should appear as Studio defaults, update the corresponding object in `src/defaults.ts` separately.
5. Review the matching composition in Studio and use its [documented render command](../../docs/setup.md) when ready.

### Use a separate input file

1. Copy the example shape into another JSON file and keep its corresponding composition ID.
2. Adapt the exact command from [package.json](../../package.json), replacing the `--props` path and choosing a distinct output destination.
3. Keep `--sequence --image-format=png` for carousel images; a carousel is not a single still export.

### Add media

1. Supply an appropriate local asset or reachable HTTP URL.
2. Set `photo` only on single posts, carousel `text` slides or news beats; set `music` only on reel inputs.
3. Review cropping, text fit and audio before export. Photos use `objectFit: cover`, so source edges may be cropped.

Return to the [project architecture](../../docs/architecture.md) for system context.
