# Source integration

The source layer registers the Remotion root and connects composition schemas, Studio defaults, dimensions, and duration metadata. Rendering behavior lives in the templates, while shared visual primitives live in the brand module.

## Quick reference

- **Stack**: TypeScript, React 19, Remotion 4, Zod 4.
- **Entrypoints**: [`index.ts`](../index.ts) calls `registerRoot(RemotionRoot)` from [`Root.tsx`](../Root.tsx).
- **Patterns**: Schema-derived props, typed Studio defaults, and data-dependent composition metadata.

## Structure

- `src/Root.tsx`: Registers `SinglePost`, `Carousel`, `Reel`, and `NewsReel` inside the `Instagram` folder.
- `src/defaults.ts`: Exports the four typed default prop objects.
- `src/strict.ts`: `assertProps` and the shared `text`, `photoRef` and `musicRef` schema helpers.
- `src/templates/`: Template components, Zod schemas, and video duration helpers.
- `src/brand/`: Tokens, font loading, and shared components.

## Documentation

- [Architecture](architecture.md): Registration, contracts, and metadata consistency.

## Key concepts

- `SinglePost` is a `Still`; the other three are `Composition` registrations.
- Portrait outputs are 1080 × 1350 pixels; vertical videos are 1080 × 1920 pixels.
- Carousel frame numbers are slide indexes, not animation timestamps.
- Both videos run at 30 fps; their metadata must agree with template sequencing.
- TypeScript checks default shapes; `assertProps` in each `calculateMetadata` enforces the Zod schemas at render time. Layout fit is still checked by eye in Studio.

## Parent and project documentation

- [Root orientation](../../AGENTS.MD)
- [Project architecture](../../docs/architecture.md)
- [Setup](../../docs/setup.md)
- [Features](../../docs/features.md)

## Related module documentation

- [Templates](../templates/docs/AGENTS.MD)
- [Brand](../brand/docs/AGENTS.MD)
- [Data implementation](../../data/docs/implementation.md)
