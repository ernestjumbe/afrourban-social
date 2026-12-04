# Source architecture

## Overview

[`src/index.ts`](../index.ts) registers `RemotionRoot` from [`src/Root.tsx`](../Root.tsx). The root exposes four outputs in one `Instagram` folder, pairing each template with its schema and an object from [`src/defaults.ts`](../defaults.ts).

## Key design decisions

1. **Explicit registrations**: `Root.tsx` declares each output separately, including its component, schema, defaults, and format.
2. **Shared dimensions**: Registrations spread `formats.portrait` or `formats.vertical` from [`tokens.ts`](../brand/tokens.ts), keeping canvas sizes consistent across related outputs.
3. **Dynamic metadata**: Carousel duration follows slide count. Video durations use the same exported helpers for initial defaults and `calculateMetadata`, so replacement props affect composition length.
4. **Strict props**: Each `calculateMetadata` calls `assertProps` from `strict.ts` first, because Remotion 4 only warns on schema mismatches. Invalid props stop the render (and show an error in Studio).
5. **Separate content and presentation**: Default content is imported from `defaults.ts`; templates own rendering and export `z.infer` prop types from their schemas.

## Component relationships

- `index.ts` → `Root.tsx` → template components and schemas.
- `Root.tsx` → `defaults.ts` → template type imports.
- Templates → brand tokens, fonts, and shared components.
- `NewsReel.tsx` also imports shared video helpers from `Reel.tsx`.
- Render-time JSON supplies the same prop shapes as defaults; see [data implementation](../../data/docs/implementation.md).

| Output       | Registration  | Canvas, pixels | Timing                            |
| ------------ | ------------- | -------------- | --------------------------------- |
| `SinglePost` | `Still`       | 1080 × 1350    | One image                         |
| `Carousel`   | `Composition` | 1080 × 1350    | 1 fps, one frame per slide        |
| `Reel`       | `Composition` | 1080 × 1920    | 30 fps, `reelDuration(props)`     |
| `NewsReel`   | `Composition` | 1080 × 1920    | 30 fps, `newsReelDuration(props)` |

Duration helper results are **frames**; content timing props are **seconds**. `Reel` includes a 90-frame intro and 120-frame outro. `NewsReel` has a configurable hook and a 120-frame outro. See [template timing details](../templates/docs/implementation.md) for formulas and rounding constraints.

## Data model

There is no persistence model in this layer. The contracts are the exported Zod objects:

- [`singlePostSchema`](../templates/SinglePost.tsx): News image fields.
- [`carouselSchema`](../templates/Carousel.tsx): A discriminated union of question, options, answer, and text slides.
- [`reelSchema`](../templates/Reel.tsx): Quiz questions, answer indexes, timing, and music.
- [`newsReelSchema`](../templates/NewsReel.tsx): Hook, beats, source, closing copy, timing, and music.

All declared fields are required; these schemas have no field defaults. On-screen text uses the `text(max)` helper from [`strict.ts`](../strict.ts) (non-blank, length-capped), media references use `photoRef` and `musicRef`, and refinements check relationships such as answer indexes and the 60-second reel limit. Asset existence and real text fit are not checked.

`defaults.ts` uses inferred types, not schema `.parse()` calls. When changing a schema, keep its default object and corresponding JSON content consistent. Preserve required empty strings where a template uses `''` to mean no photo or music.

## Patterns in use

- **Registration consistency**: Update component, schema, default props, format, and metadata together in `Root.tsx`.
- **Derived duration**: Update duration helpers and `Sequence` placement together when timing changes; the helpers assume 30 fps.
- **Frame-driven rendering**: Carousel reads the composition frame; video children read the local frame supplied by their enclosing `Sequence`.
- **Shared presentation**: Brand primitives support all four templates, but templates also contain local typography and spacing values.

## Related documentation

- [Source orientation](AGENTS.MD)
- [Template implementation](../templates/docs/implementation.md)
- [Brand implementation](../brand/docs/implementation.md)
- [Project architecture](../../docs/architecture.md)
- [Setup](../../docs/setup.md)
- [Features](../../docs/features.md)
