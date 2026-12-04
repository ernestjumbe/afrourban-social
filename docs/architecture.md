# Project architecture

## Overview

Afrourban social is a private React and TypeScript Remotion project. It combines JSON props, rendering templates, shared brand modules and public media to export images or videos. The repository has no backend, database or deployment infrastructure.

## Key design decisions

1. **One registered catalog**: [src/index.ts](../src/index.ts) registers [src/Root.tsx](../src/Root.tsx), which exposes four outputs in the `Instagram` folder.
2. **Content supplied as props**: [Package scripts](../package.json) select JSON examples with `--props`; [src/defaults.ts](../src/defaults.ts) separately supplies typed Studio defaults.
3. **Schemas colocated with templates**: Each template exports its Zod schema and inferred props type; the root attaches schemas to registrations and enforces them at render time with `assertProps` from `src/strict.ts`.
4. **Shared visual identity**: [Brand modules](../src/brand/docs/AGENTS.MD) centralize fonts, colors, formats, layout constants and reusable visual components.
5. **Duration derived from content**: Root metadata uses slide count or reel duration helpers rather than a single fixed export length.

## Component relationships

```text
src/index.ts -> src/Root.tsx -> src/templates/*
                    |                  |
             src/defaults.ts      src/brand/*
                                       |
data/*.json -- CLI --props --> template props <-- public media / remote URLs
                                       |
                          still / image sequence / MP4
```

The [source architecture](../src/docs/architecture.md) covers registration and defaults. [Template implementation](../src/templates/docs/implementation.md) covers output internals, including the video utilities shared from `Reel.tsx`. [Brand implementation](../src/brand/docs/implementation.md) covers font loading and photo resolution.

## Data model

There is no persisted entity model. The contracts are template props:

- `SinglePost`: News text and a photo reference.
- `Carousel`: An ordered array of discriminated slide objects.
- `Reel`: Quiz questions, answer indexes, timing and music.
- `NewsReel`: Hook, ordered news beats, closing text, timing and music.

See the [data implementation guide](../data/docs/implementation.md) for all example files, required fields and schema limits.

## Patterns in use

- **Schema-backed registrations**: Root connects each template, schema and default props.
- **Frame-driven output**: Carousel frames select slides; reel sequences arrange timed sections.
- **Shared primitives**: Templates import visual building blocks rather than maintaining separate brand definitions.
- **Static media references**: Templates resolve local assets from `public/` or use supplied HTTP URLs; JSON does not embed media files.

See [setup](setup.md) for CLI configuration and [features](features.md) for output differences.
