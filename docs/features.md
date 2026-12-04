# Implemented features

## Output formats

All four outputs are registered under `Instagram` in [src/Root.tsx](../src/Root.tsx).

| Composition  | Canvas      | Implemented output                                              | Content and timing                                                       |
| ------------ | ----------- | --------------------------------------------------------------- | ------------------------------------------------------------------------ |
| `SinglePost` | 1080 × 1350 | One PNG through the supplied script                             | Category, kicker, headline, summary, source and optional displayed photo |
| `Carousel`   | 1080 × 1350 | PNG sequence, not a single combined image or animated slideshow | 1 fps, one frame per slide, 1 to 20 slides                               |
| `Reel`       | 1080 × 1920 | Quiz MP4 at 30 fps                                              | Intro, 1 to 10 timed questions, answer reveals and outro                 |
| `NewsReel`   | 1080 × 1920 | News MP4 at 30 fps                                              | Timed hook, 1 to 6 beats and outro                                       |

Use the [setup guide](setup.md) for exact render commands and destinations.

## Single posts and carousels

- Single posts omit the photo block when `photo` is empty, center the text and use larger headlines. Headline size also steps down at length thresholds.
- Carousel slide types are `question`, `options`, `answer` and `text`. Options support 2 to 4 entries; text slides can include a photo.
- Carousel order comes directly from the slide array. The schema does not enforce a question/options/answer narrative.

## Quiz reels

- Questions display a countdown, 2 to 4 options, a highlighted answer and a fact after reveal.
- Ask time is 2 to 15 seconds per question; reveal time is 1 to 8 seconds.
- Duration adds a 3-second intro and 4-second outro to the question blocks, using 30 fps frame rounding. The five-question example produces 52 seconds, regardless of its editable title or kicker.
- `answerIndex` is zero-based and must point to one of that question's options.
- The closing line comes from `outro`; the whole reel must stay within 60 seconds.

## News reels

- Hook and outro include source text; each beat displays a title and body, with an optional displayed photo.
- Hook time is 2 to 6 seconds; each beat lasts 3 to 10 seconds, followed by a fixed 4-second outro. The whole reel must stay within 60 seconds.
- Duration follows beat count and timing with frame rounding. The three-beat example produces 22 seconds.

## Shared appearance and media

- Shared brand elements include a dark textured background, gold trims, wordmark, labels and call-to-action pills.
- Video templates share safe-area layout, entrance motion, progress indicators and animated call-to-action visuals.
- Photos accept `photos/<file>.jpg|png|webp` under `public/` or https URLs. Both video outputs accept `audio/<file>.mp3|m4a|aac|wav` or https music references and use volume `0.6`; empty music strings disable audio.

## Constraints

- These are rendered media templates. Answer choices and calls to action are visual elements, not interactive controls, scoring, app navigation or publishing integrations.
- Props are strict: every on-screen text field must be non-empty and within a length cap, and invalid props stop the render with a list of failing fields (see [validation](../src/templates/docs/implementation.md#validation)). The caps are estimates from font sizes, not measured text fitting, so review new copy lengths in Studio.
- Empty photos are intentionally omitted by the templates, even though the shared photo helper has a placeholder fallback. Missing nonempty asset paths are not equivalent to empty strings.
- No photos or audio are supplied beyond placeholder directories. Fonts and remote assets introduce network dependencies.
- There is no backend content ingestion or database; content is supplied manually through props.

See [input constraints](../data/docs/implementation.md) and [template implementation](../src/templates/docs/implementation.md) for detailed contracts.
