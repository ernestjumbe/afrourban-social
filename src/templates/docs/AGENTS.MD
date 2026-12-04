# Templates

This module implements four Instagram outputs and their Zod prop contracts. It owns slide selection, video sequencing, and frame-driven presentation.

## Quick reference

- **Stack**: React, TypeScript, Remotion hooks and sequences, Zod.
- **Entrypoints**: [`SinglePost.tsx`](../SinglePost.tsx), [`Carousel.tsx`](../Carousel.tsx), [`Reel.tsx`](../Reel.tsx), [`NewsReel.tsx`](../NewsReel.tsx).
- **Patterns**: Schema-inferred props, discriminated slide variants, local sequence clocks, exported duration helpers.

## Structure

- `SinglePost.tsx`: Still news layout with photo and text-only variants.
- `Carousel.tsx`: Question, options, answer, and text slides.
- `Reel.tsx`: Quiz timeline plus shared `Background`, `Safe`, `Progress`, `useEnter`, and `AnimatedCta`.
- `NewsReel.tsx`: Hook, news beats, and outro using Reel helpers.

## Documentation

- [Implementation](implementation.md): Contracts, timing, integration, and editing tasks.

## Key concepts

- Single posts and carousel slides use the portrait format; both reels use the vertical format.
- Carousel uses one frame per slide and supports 1 to 20 slides.
- Reel questions and news beats each render inside their own `Sequence`.
- `useCurrentFrame()` inside a sequence is local to that sequence, so entrances restart for each card.
- Schema bounds do not guarantee readable copy or a valid answer index for the selected options.
- Empty photos are omitted by these templates; blank music disables the video audio element.

## Parent and project documentation

- [Source orientation](../../docs/AGENTS.MD)
- [Source architecture](../../docs/architecture.md)
- [Project setup](../../../docs/setup.md)
- [Features](../../../docs/features.md)

## Sibling documentation

- [Brand implementation](../../brand/docs/implementation.md)
- [Data implementation](../../../data/docs/implementation.md)
