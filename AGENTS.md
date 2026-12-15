# Prepdesk repository guide

Prepdesk is a React and TypeScript interview-prep app. It uses Vite, React Router in declarative mode, Tailwind CSS, reveal.js for slide decks, and Shiki for code highlighting.

## Architecture

- Follow Feature-Sliced Design. `src/app` owns startup, routing, and global styles. `src/pages` owns route screens and their UI. `src/entities/study-catalog` owns the catalog and its content. `src/shared` owns reusable UI and infrastructure.
- Import downward through a slice's or shared segment's public `index.ts`. Use `@/` for these imports and relative paths within a slice. Keep code used by one screen in that screen's slice.
- Preserve the library flow. A category card opens its item list, where the user selects a deck or challenge. Preserve direct item URLs when changing navigation.

## Study content

- For catalog audits, category changes, deck ordering, moves, splits or merges, follow [organize-study-catalog](skills/organize-study-catalog/SKILL.md).

- Put decks in `src/entities/study-catalog/model/content/<category>/`. Use a URL-friendly Markdown filename, an opening level-one heading, and `<!-- slide -->` on its own line between slides. Deck categories are registered in `src/entities/study-catalog/model/catalog.ts`.
- Register challenges in `src/entities/study-catalog/model/code-challenges.ts`. Keep starter and solution files in its neighboring `challenges/` directory. Import both with `?highlight` so Vite generates Shiki tokens for the shared code block. For a plain-text starter snippet, keep the language extension before `.txt`, as in `array-challenge.starter.ts.txt`.

## Development and verification

- Use npm. Run `npm install` to install dependencies and set up Husky. Run `npm run dev` for the local Vite server on port 4000.
- Run `npm run lint` for Oxlint and `npm run build` for TypeScript checking and a production build. Check the relevant browser flow when changing navigation, decks, or the Solve interaction.
- Run `npm exec -- biome format .` to check formatting or `npm run format` to apply it across the project. The Husky pre-commit hook uses lint-staged to format staged files.
- For commits, follow the repository's [commit-changes skill](.agents/skills/commit-changes/SKILL.md).

<!-- postman-cli:installation:start -->
Postman CLI is installed on this device, and can be used for API Engineering work.
It is not on PATH; run it as /Users/hosseinakbari/.local/bin/postman.
<!-- postman-cli:installation:end -->
