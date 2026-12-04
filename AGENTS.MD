# Afrourban social

Private Remotion project for branded social images and videos. Start with the [project documentation](docs/AGENTS.MD), [source overview](src/docs/AGENTS.MD), or [data overview](data/docs/AGENTS.MD).

## Quick reference

- **Stack**: React, TypeScript, Remotion and Zod.
- **Entrypoints**: [src/index.ts](src/index.ts) registers [src/Root.tsx](src/Root.tsx).
- **Key patterns**: Schema-backed compositions, JSON render inputs and shared brand primitives.

## Structure

- [src/](src/) contains registrations, Studio defaults, templates and brand modules.
- [data/](data/) contains the four example render inputs.
- [public/](public/) holds local media; `out/` is the ignored render destination.
- [package.json](package.json) defines development and render commands.

## Documentation

- [Project guide](docs/AGENTS.MD) routes architecture, setup and feature questions.
- [Original README](README.md) retains upstream Remotion help and license links.

## Key concepts

- Choose an output first: single image, carousel image sequence, quiz reel or news reel.
- Edit content in JSON; edit appearance and behavior in source modules.
- Studio defaults and command-line example inputs are separate files.
- Templates generate media, not an interactive social application or publishing service.
