# Template implementation guide

## Overview

The four templates export Zod schemas and inferred TypeScript props. [`src/Root.tsx`](../../Root.tsx) registers them with defaults from [`src/defaults.ts`](../../defaults.ts); templates do not import JSON files themselves.

## Key patterns

### Single image layout

[`SinglePost.tsx`](../SinglePost.tsx) requires string fields `category`, `kicker`, `headline`, `summary`, `source`, and `photo`. An empty photo removes the image block and centers larger text. Headline sizing steps down above 80 and 110 characters, and the schema caps the headline at 140 characters and the summary at 200; the caps are estimates, not measured fit.

### Frame-indexed carousel

[`Carousel.tsx`](../Carousel.tsx) accepts 1 to 20 slides, discriminated by `type`:

- `question`: `label`, `question`, `hint`.
- `options`: `label`, 2 to 4 string `options`, `footer`.
- `answer`: `label`, `answer`, `explanation`, `cta`.
- `text`: `label`, `title`, `body`, `photo`.

The component selects `Math.min(frame, slides.length - 1)`. At the root's 1 fps, frame 0 is slide 1; each frame becomes one image in a sequence export. The schema does not enforce a question/options/answer order. Text slides omit photos when `photo === ''`.

### Quiz contract and timing

[`Reel.tsx`](../Reel.tsx) requires `kicker`, `title`, `subtitle`, `cta`, `music`, timing values, and 1 to 10 questions. Each question requires `question`, 2 to 4 string `options`, an integer `answerIndex` from 0 to 3, and `fact`.

- `secondsPerQuestion`: 2 to 15 seconds.
- `revealSeconds`: 1 to 8 seconds.
- Intro: 3 seconds, fixed at 90 frames.
- Outro: 4 seconds, fixed at 120 frames.
- `reelDuration`: `90 + questions.length * Math.round((secondsPerQuestion + revealSeconds) * 30) + 120` frames.

The rendered block rounds ask and reveal durations **separately** using `useVideoConfig().fps`. Fractional seconds are allowed by the schema, so separate rounding can differ from the helper's combined rounding. Use timing values that round consistently, and keep helpers, sequencing, and the 30 fps registration aligned when editing timing.

A refinement requires `answerIndex < options.length`, so every question has a highlighted correct answer. A second refinement keeps the reel within 60 seconds, and the outro line comes from `outro`.

### News contract and timing

[`NewsReel.tsx`](../NewsReel.tsx) requires string fields `category`, `kicker`, `hook`, `source`, `outro`, `cta`, `music`; 1 to 6 `beats`; and timing values. Every beat requires string `title`, `body`, and `photo`.

- `hookSeconds`: 2 to 6 seconds.
- `secondsPerBeat`: 3 to 10 seconds, shared by every beat.
- Outro: 4 seconds, fixed at 120 frames.
- `newsReelDuration`: `Math.round(hookSeconds * 30) + beats.length * Math.round(secondsPerBeat * 30) + 120` frames.

The component uses composition fps for hook and beat rounding. It imports `AnimatedCta`, `Background`, `Progress`, `Safe`, and `useEnter` from `Reel.tsx`.

No schema supplies defaults for omitted fields or empty beat arrays. `defaults.ts` supplies a complete Studio example, not per-field fallback handling. The hook is capped at 100 characters; font sizes step down above 60 and 90 characters. A refinement keeps the reel within 60 seconds.

### Sequence clocks and assets

Video `Sequence` offsets are positions on the composition timeline. A child's `useCurrentFrame()` starts at zero when its sequence begins: quiz countdowns, reveals, entrances, and outro CTA delays use that local clock. The background and audio sit outside those sequences.

`useEnter` interpolates a 24-pixel rise and opacity over 12 frames. Shared `Safe` applies 220 pixels of top padding, 420 bottom, and 64 at each side on the 1080 × 1920 canvas. These are layout insets, not content-length validation.

Both reels create `Audio` at volume `0.6` only for nonempty `music`: strings beginning with `http` pass through, otherwise `staticFile` resolves them under `public/`. There is no explicit looping or fade envelope. Photo handling is described in [brand implementation](../../brand/docs/implementation.md).

## Validation

Remotion 4 only logs a warning when render props fail a composition schema, then renders anyway. To make bad props fail instead, [`src/strict.ts`](../../strict.ts) exports `assertProps`, which every `calculateMetadata` in `Root.tsx` calls first; it throws with one line per failing field, so the CLI exits with an error and writes nothing.

`strict.ts` also exports the field helpers the schemas use: `text(max)` for required on-screen copy (non-blank, length-capped), `photoRef` and `musicRef` for media references. The carousel schema checks that each `answer` slide matches an option on the nearest earlier `options` slide.

When adding a field, use `text(max)` for anything shown on screen, and keep its default in `defaults.ts` and the JSON in `data/` valid, because Studio runs the same check.

## Integration points

- [Source architecture](../../docs/architecture.md): Registration, schemas, defaults, and dynamic metadata.
- [Brand implementation](../../brand/docs/implementation.md): Shared styling, fonts, media, and safe-zone tokens.
- [Data implementation](../../../data/docs/implementation.md): JSON props maintained alongside schema changes.
- [Project setup](../../../docs/setup.md) and [features](../../../docs/features.md): Rendering workflow and output inventory.

## Common tasks

### Change content or add a slide variant

1. Match the relevant schema in `SinglePost.tsx`, `Carousel.tsx`, `Reel.tsx`, or `NewsReel.tsx`.
2. Keep `src/defaults.ts` and corresponding `data/` props compatible; supply required empty strings explicitly.
3. For a carousel variant, add its schema to the discriminated union and its rendering branch to `SlideBody`.

### Change video timing

1. Update the schema bounds and duration helper in `Reel.tsx` or `NewsReel.tsx` as needed.
2. Keep sequence lengths, offsets, countdown arithmetic, and fixed frame constants consistent.
3. Preserve agreement with `Root.tsx` initial duration and `calculateMetadata`; do not change fps in isolation.

### Change shared video presentation

Edit exported helpers in `Reel.tsx` with both video templates in mind. Use brand tokens and components for shared styling, and keep text within the safe insets.
