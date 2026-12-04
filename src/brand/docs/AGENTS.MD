# Brand

The brand module provides shared visual tokens, Remotion-loaded fonts, and reusable UI primitives for all four templates. It also resolves photo sources for rendered images.

## Quick reference

- **Stack**: TypeScript, React, Remotion `Img` and `staticFile`, `@remotion/google-fonts`.
- **Entrypoints**: [`tokens.ts`](../tokens.ts), [`fonts.ts`](../fonts.ts), [`components.tsx`](../components.tsx).
- **Patterns**: Exported token objects, font-family aliases, composable presentational components.

## Structure

- `tokens.ts`: Colors, canvas formats, spacing, safe zones, and CSS textures.
- `fonts.ts`: Playfair Display and Source Sans 3 loading.
- `components.tsx`: Trims, symbol, wordmark, lockup, label, action pill, frame, and photo.

## Documentation

- [Implementation](implementation.md): Token use, fonts, assets, and shared UI tasks.

## Key concepts

- Dimensions and layout values are pixels at a 1080-pixel canvas width.
- Reel safe insets are 220 pixels top and 420 bottom; templates apply them through `Safe`.
- Font families should come from `fonts`, which uses Remotion's Google Fonts loader.
- `Frame` provides the textured still/carousel canvas; video backgrounds are composed in `Reel.tsx`.
- `Photo` handles blank, `http`-prefixed, and public-relative sources, without asset validation or a load-error fallback.
- Templates still contain local sizing values, so changing a token does not change every visual detail.

## Parent and project documentation

- [Source orientation](../../docs/AGENTS.MD)
- [Source architecture](../../docs/architecture.md)
- [Project setup](../../../docs/setup.md)

## Sibling documentation

- [Template implementation](../../templates/docs/implementation.md)
- [Data implementation](../../../data/docs/implementation.md)
