# Render input data

The `data/` directory groups four JSON examples selected by the root render scripts. It contains render props, not a database or generated output.

## Quick reference

- **Stack**: JSON inputs consumed by React and Remotion templates with Zod schemas.
- **Entrypoints**: The four `--props=data/...` arguments in [package.json](../../package.json).
- **Key patterns**: Template-specific shapes, ordered arrays and public-relative media references.

## Structure

- [single-news.json](../single-news.json): Single-post input.
- [carousel-ghana.json](../carousel-ghana.json): Three-slide question/options/answer example.
- [reel-quiz.json](../reel-quiz.json): Five-question quiz example.
- [reel-news.json](../reel-news.json): Three-beat news example.

## Documentation

- [Implementation guide](implementation.md): Input shapes, schema limits, media references and editing tasks.

## Key concepts

- Every declared field is required, including media fields; use `""` when a photo or music should not display.
- Array order determines slide or video section order.
- Timing and item counts determine output length; descriptive text does not.
- JSON examples and [Studio defaults](../../src/defaults.ts) are independent inputs.
- Content still needs visual review because string schemas do not enforce layout-safe lengths.

See the [project guide](../../docs/AGENTS.MD), [source overview](../../src/docs/AGENTS.MD) and [template overview](../../src/templates/docs/AGENTS.MD) for surrounding context.
