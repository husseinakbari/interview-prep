# Prepdesk

A React and TypeScript library for interview notes. React Router connects the category picker to individual documents, Tailwind CSS styles the interface, and reveal.js presents Markdown notes as slide decks.

## Run locally

```sh
npm install
npm run dev
```

Open the URL Vite prints. Use the on-screen controls or the left and right arrow keys to move through a deck.

Run `npm run format` to apply Biome formatting and `npm run lint` to lint with Oxlint.
Husky is set up during `npm install` and runs Biome on staged files before each commit.

## Add a document

1. Save a Markdown file in one of the folders under `src/entities/study-catalog/model/content/`. Use a URL-friendly file name such as `browser-rendering.md`.
2. Begin with a level-one heading. It becomes the document title.
3. Put `<!-- slide -->` on its own line wherever a new slide should start. Keep each slide focused on a single idea.

```md
# Browser rendering

Practice explaining how a document becomes pixels.

<!-- slide -->

## From DOM to paint

- Build the DOM and CSSOM.
- Calculate layout and paint the result.
```

New decks appear automatically after the ordered decks. To place one in the study sequence, add its filename without the extension to the category’s `order` array in `catalog.ts`. When moving or merging a deck, update Markdown links and add its old path to `legacy-paths.ts`. Select a category in the library, then choose a deck or challenge from its list. To add a category, create its folder under `src/entities/study-catalog/model/content/` and register its slug, title, description, and icon in `src/entities/study-catalog/model/catalog.ts`.

Run `npm run build` for a production build. Configure a static host to serve `index.html` for app routes so direct document links work.

## Project structure

The project follows Feature-Sliced Design. `src/app` handles startup, routing, and global styles. `src/pages` contains the route screens and their UI, including the slide viewer. `src/entities/study-catalog` owns the catalog and its Markdown content. `src/shared` contains reusable layout, UI, and Markdown tooling.

Import across layers through the target slice or shared segment's `index.ts`. Use relative imports within a slice.
