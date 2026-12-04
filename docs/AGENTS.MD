# Project documentation

Project-wide guides describe how input data, source modules and media assets produce Afrourban social outputs. Implementation details live alongside their source modules.

## Quick reference

- **Stack**: Remotion 4.0.548, React 19.3.1, TypeScript 5.9.3 and Zod 4.6.7.
- **Entrypoints**: [Registration](../src/index.ts), [composition catalog](../src/Root.tsx) and [npm scripts](../package.json).
- **Key patterns**: Props-driven rendering, shared visual identity and data-derived durations.

## Structure

- [Source](../src/docs/AGENTS.MD) covers root integration and rendering code.
- [Templates](../src/templates/docs/AGENTS.MD) cover output-specific schemas and composition behavior.
- [Brand](../src/brand/docs/AGENTS.MD) covers fonts, tokens and reusable visuals.
- [Data](../data/docs/AGENTS.MD) covers all four example JSON inputs.

## Documentation

- [Architecture](architecture.md): System boundaries and component relationships.
- [Setup](setup.md): Prerequisites, configuration and exact npm commands.
- [Features](features.md): Implemented outputs and constraints.

## Key concepts

- The composition ID selects a template; JSON supplies its content.
- Still images, image sequences and videos are different export paths.
- Schema constraints and fixed canvas layouts both constrain usable content.
- Local media paths are relative to `public/`, not to the JSON file.

Return to the [repository orientation](../AGENTS.MD). The unchanged [README](../README.md) contains upstream support and licensing information.
