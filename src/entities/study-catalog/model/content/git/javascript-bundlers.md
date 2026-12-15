# JavaScript bundlers

A bundler follows imports from one or more **entry points** and emits files you can deploy. A frontend app can be written as hundreds of source modules and ship an entry bundle, additional JavaScript chunks, and assets that the browser loads as needed.

<!-- slide -->

## What happens during a build?

1. **Resolve imports.** Find the files behind paths like `./cart.js` and package names like `react`.
2. **Build the dependency graph.** Follow imports from the entry points to discover the modules the app can reach.
3. **Transform inputs.** Depending on the toolchain, convert TypeScript or JSX to JavaScript and process CSS, images, or fonts.
4. **Emit output.** Group modules into chunks and rewrite references to the emitted files. Production builds can minify code and add content hashes to filenames for caching.

<!-- slide -->

## When would you use a bundler?

A frontend app with **npm dependencies**, JSX, or imported assets benefits from a build step that resolves, transforms, and packages them for deployment. A small site made of browser-ready ES modules can serve those modules directly using `<script type="module">`.

In Prepdesk, `npm run dev` starts Vite’s development server. `npm run build` runs the TypeScript check and builds the deployable `dist/` folder. `npm run preview` serves that output locally so you can test the production build.

<!-- slide -->

## Which tools might you encounter?

- **Vite** provides a development server with hot updates and a production build command. Vite 8 uses Rolldown for production bundling. [Vite](https://vite.dev/guide/)
- **webpack** is a configurable bundler with loaders for transforming files and plugins for extending the build. [webpack](https://webpack.js.org/concepts/)
- **Rollup** is often used for publishing JavaScript libraries in formats such as ES modules and CommonJS. [Rollup](https://rollupjs.org/introduction/)
- **esbuild** provides fast bundling, transforms, and minification through a CLI and API. [esbuild](https://esbuild.github.io/)
- **Parcel** supports JavaScript, CSS, and other assets with built-in defaults and automatic configuration. [Parcel](https://parceljs.org/)

<!-- slide -->

## Practice choosing a tool

A team is starting a React app and needs a local development server and a **static production build**. It also maintains an **npm library** whose consumers already supply React.

What would you choose for each build, and how would you handle the library’s React import?

<!-- slide -->

## Solution for the app and library

**App.** Choose Vite for the development server and production build. The output can be deployed to a static host. Inspect the emitted chunks when investigating startup cost.

**Library.** Rollup can emit the module format your consumers need. Declare React as a peer dependency and mark it as external in the build. The emitted library keeps its React import, so the consuming app supplies its own React instance.

<!-- slide -->

## Inspect a production build

Build a Vite app with a button that loads a feature **on demand**. Run `npx vite build` and `npx vite preview`.

1. Inspect the emitted files in `dist/assets/`.
2. Reload with the browser cache disabled and record the initial JavaScript requests.
3. Click the button. Which file loads now? Does the feature bundle contain unused exports?

Use the [code splitting and tree shaking exercise](/categories/performance/code-splitting-and-tree-shaking) to check your prediction.
