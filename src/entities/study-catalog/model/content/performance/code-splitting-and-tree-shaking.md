# Code splitting and tree shaking

**Code splitting** lets a build put different parts of an app in separate files, called **chunks**. A route or feature can load its chunk on demand. Tree shaking removes code the bundler can prove it can drop without changing the app’s behavior. Both help control how much JavaScript a screen needs to download and execute.

<!-- slide -->

## What makes a chunk load later?

Static imports put modules in the entry’s **startup dependency graph**. A bundler can place them in separate files, but the entry still needs those files to run.

A dynamic `import('./editor.js')` creates a potential split point. Call it when the user opens a route or feature to defer loading and evaluating that module. If another startup module statically imports the same editor, the editor may already be loaded.

[JavaScript bundlers](/categories/git/javascript-bundlers) · [Lazy loading in React](/categories/react/react-lazy-loading)

<!-- slide -->

## How does a bundler decide what to remove?

Static ES module imports and exports make it easier to trace **which exports are used**. Dynamic property access and some CommonJS patterns make that analysis harder.

An unused export can disappear while the module’s top-level code still runs. For example, a module can register an event handler or import CSS as soon as it loads. Package metadata such as `sideEffects` tells compatible bundlers which files are safe to skip when their exports are unused. Preserve files whose initialization the app relies on.

[webpack tree shaking guide](https://webpack.js.org/guides/tree-shaking/)

<!-- slide -->

## Practice predicting the production output

The startup page offers a button that opens an editor. In a default Vite production build, which code loads when the page starts, which code runs on the **first click**, and what happens to `exportPdf`?

~~~js
// main.js
document.querySelector('button').addEventListener('click', async () => {
  const { openEditor } = await import('./editor.js')
  openEditor()
})
~~~

~~~js
// editor.js
console.log('editor module evaluated')

export function openEditor() {
  console.log('editor opened')
}

export function exportPdf() {
  console.log('unused PDF export')
}
~~~

<!-- slide -->

## Solution for the editor chunk

The entry chunk registers the click handler. The **first click** loads the editor chunk and logs `editor module evaluated` followed by `editor opened`. The top-level log remains because module evaluation has that observable side effect. The unused `exportPdf` function can be removed entirely.

To reproduce, save both modules in a standalone project with Vite 8 and an `index.html` containing a button and `<script type="module" src="/main.js"></script>`. Build with `npx vite build`. Look for an editor chunk in `dist/assets/` and search its output for the two retained messages. With `npx vite preview`, the Network panel shows when the editor chunk loads.

<!-- slide -->

## What do related optimizations change?

| Technique | What it changes |
| --- | --- |
| **Shared chunks** | Multiple routes can import one copy of a dependency. A content-hashed file can be reused across visits while its URL and HTTP cache policy allow it. |
| **Minification** | Shortens emitted JavaScript and may also eliminate unreachable code. Tree shaking uses module usage to decide which code can disappear. |
| **Brotli or gzip** | Reduces bytes sent over the network. The browser decompresses the response before using it. |
| **Preload or prefetch** | A preload starts a resource needed soon. A prefetch can fetch a likely future resource when the browser has capacity. |

<!-- slide -->

## Practice choosing a split point

A dashboard needs **charts immediately**. A reports route is visited infrequently and uses the same chart library plus a large PDF exporter. Where would you split the app, and how would you verify that the split improved startup?

<!-- slide -->

## Solution for the dashboard

Split at the **reports route** and load the **PDF exporter** when the user selects Export. Keep the chart code needed by the dashboard on the startup path. A shared chart chunk can let both routes reuse those bytes.

Compare production builds with a cold cache and the same network settings. Use a bundle visualizer to check which chunks contain the exporter. Use DevTools Network and Performance to compare initial JavaScript transfer and execution time, then measure how long the first report visit and export take. Finer splits can reduce initial work and add a request waterfall on first use.

[Rollup Plugin Visualizer](https://github.com/btd/rollup-plugin-visualizer) · [Improving React startup performance](/categories/react/react-startup-performance)
