# Brand implementation guide

## Overview

Use this module for common visual values, font families, and presentational primitives. Template-specific typography, layout, and motion remain in [`src/templates/`](../../templates/docs/implementation.md).

## Key patterns

### Tokens and canvas units

[`tokens.ts`](../tokens.ts) exports:

- `colors`: Night `#0E0E0E`, surface `#161616`, gold `#D4A017`, terracotta `#C65D3E`, dark terracotta `#A14B2F`, white, ink, and translucent text/divider colors.
- `formats`: Portrait 1080 × 1350 pixels (4:5), vertical 1080 × 1920 pixels (9:16).
- `layout`: Trim height 12 pixels, outer padding 64, image radius 16, reel safe top 220, reel safe bottom 420.
- `textures`: CSS diamond canvas, chevron trim, and photo placeholder styles.

The shared video `Safe` component in [`Reel.tsx`](../../templates/Reel.tsx) applies the top/bottom safe insets and 64-pixel side padding. These values reserve space for Instagram UI; they do not clip or measure long text automatically. Other template values remain local rather than being fully tokenized.

### Font loading

[`fonts.ts`](../fonts.ts) loads normal-style Playfair Display weights 700 and 800, and Source Sans 3 weights 400, 500, 600, and 700. Both use `latin` and `latin-ext` subsets through `@remotion/google-fonts`.

`fonts.serif` includes Georgia and serif fallbacks; `fonts.sans` includes system-ui and sans-serif fallbacks. Remotion's loader coordinates font readiness with rendering. Import these aliases instead of introducing a separate browser-only font-loading path.

### Shared UI composition

[`components.tsx`](../components.tsx) provides:

- `Trim`: Gold chevron strip using `layout.trim`.
- `Symbol`: Inline SVG mark, default size 44 and gold color.
- `Wordmark` and `Lockup`: Source Sans 3 wordmark and combined symbol/wordmark.
- `Label`: Uppercase tracked text, default size 22 and terracotta.
- `GoldPill`: Gold action treatment, default text size 30.
- `Frame`: `AbsoluteFill` diamond canvas with top/bottom trims and flexible content.
- `Photo`: Rounded, bordered image wrapper using Remotion `Img`.

Videos use `Background` from `Reel.tsx` rather than `Frame`, while reusing these primitives.

### Photo resolution

`Photo` uses the following branches:

1. Falsy `src`, including `''` or omitted: Render the textured “Add a photo” placeholder.
2. `src.startsWith('http')`: Pass the string directly to `Img`.
3. Otherwise: Resolve with `staticFile(src)` against `public/`, for example `photos/story.jpg`.

The check is a string prefix, not URL validation. Images use `objectFit: 'cover'` and fill their wrapper; callers provide dimensions through `style`. There is no explicit failed-image fallback.

`SinglePost`, carousel text slides, and news beats skip their photo blocks when the photo string is empty. Consequently, their no-photo layouts do not show `Photo`'s placeholder.

Music resolution is implemented separately in both video templates, not here; it uses the same prefix/static-file choice and skips empty strings.

## Integration points

- [`Root.tsx`](../../Root.tsx) consumes `formats` for every registration.
- All four templates import `colors`, `fonts`, and shared components.
- `Reel.tsx` applies safe-zone tokens; `NewsReel.tsx` reuses that wrapper.
- [Source architecture](../../docs/architecture.md), [template implementation](../../templates/docs/implementation.md), and [data implementation](../../../data/docs/implementation.md) explain the surrounding contracts.
- [Project setup](../../../docs/setup.md) covers the wider development workflow.

## Common tasks

### Adjust the visual system

1. Change shared colors, textures, or dimensions in `tokens.ts`.
2. Check consumers in all four templates for local overrides and fixed sizes.
3. Keep vertical text within `Safe`; changing canvas dimensions alone does not scale template content.

### Add a font weight

Update the appropriate `loadFont` weights in `fonts.ts`, then use the exported family alias with that weight. Keep subset needs explicit.

### Supply or replace a photo

Place the asset under `public/` and use its public-relative path in props, or supply an accessible HTTP(S) URL. Set the field to `''` for the template's no-photo variant; the schema still requires the field.

### Add reusable UI

Add a presentational component to `components.tsx` using existing tokens and fonts. Keep sequence-dependent motion in the template layer unless deliberately moving the current shared Reel helpers.
