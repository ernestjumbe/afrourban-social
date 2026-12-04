# Project setup

## Prerequisites

- Node.js matching the exact [package engine](../package.json): `^20.19.0 || ^22.13.0 || >=24`.
- npm for the checked-in [package lock](../package-lock.json).
- Network access for the Google Fonts loaded in [fonts.ts](../src/brand/fonts.ts), and for any remote media you choose.

## Getting started

From the repository root, install dependencies and open Remotion Studio:

```sh
npm i --loglevel=error
npm run dev
```

Select one of the four compositions under `Instagram`. Studio initially uses [src/defaults.ts](../src/defaults.ts); the render scripts instead select [data examples](../data/docs/AGENTS.MD).

These are usage instructions, not a record of commands executed during documentation generation.

## Configuration

- [remotion.config.ts](../remotion.config.ts) enables Rspack, sets video intermediate images to JPEG and enables output overwrites. Its comment notes that Node.js API callers must pass options themselves.
- [tsconfig.json](../tsconfig.json) enables strict checking and `noEmit`, uses bundler module resolution and excludes `remotion.config.ts`.
- [eslint.config.mjs](../eslint.config.mjs) exports Remotion's flat ESLint configuration.
- [.prettierrc](../.prettierrc) configures two-space indentation without tabs.
- [Brand tokens](../src/brand/tokens.ts) define canvas sizes and layout; [fonts](../src/brand/fonts.ts) load Playfair Display and Source Sans 3.
- Put local media in [public/photos/](../public/photos/) or [public/audio/](../public/audio/). These directories initially contain only `.gitkeep` placeholders.

There are no environment variables referenced in the current source or root configuration. See [data guidance](../data/docs/implementation.md) for media path conventions.

## Development workflow

The following table transcribes every current [npm script](../package.json). Run a script as `npm run <name>`.

| Script             | Defined command                                                                                        | Purpose or output                             |
| ------------------ | ------------------------------------------------------------------------------------------------------ | --------------------------------------------- |
| `dev`              | `remotion studio`                                                                                      | Open Studio                                   |
| `build`            | `remotion bundle`                                                                                      | Bundle the project                            |
| `upgrade`          | `remotion upgrade`                                                                                     | Upgrade Remotion                              |
| `lint`             | `eslint src && tsc`                                                                                    | Lint source, then type-check if lint succeeds |
| `render:single`    | `remotion still SinglePost out/single.png --props=data/single-news.json`                               | Single PNG                                    |
| `render:carousel`  | `remotion render Carousel out/carousel --sequence --image-format=png --props=data/carousel-ghana.json` | PNG sequence, one frame per slide             |
| `render:reel`      | `remotion render Reel out/reel.mp4 --crf=18 --props=data/reel-quiz.json`                               | Quiz MP4                                      |
| `render:news-reel` | `remotion render NewsReel out/news-reel.mp4 --crf=18 --props=data/reel-news.json`                      | News MP4                                      |

Review text fit and media in Studio before exporting. The package defines no test script. Generated `out/`, dependencies and `dist/` are ignored by [.gitignore](../.gitignore); configured overwrites mean existing render destinations can be replaced.

Return to the [project guide](AGENTS.MD); consult the unchanged [README](../README.md) for Remotion support and license links.
