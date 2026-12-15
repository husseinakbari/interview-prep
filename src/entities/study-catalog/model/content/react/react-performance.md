# React performance and profiling

Track down what makes a React app feel slow, from loading the first screen to responding to a click. A useful profile connects a **user-visible delay** to the work causing it.

<!-- slide -->

## Which metric captures the problem?

- **LCP** measures how long it takes to paint the largest eligible image or text block in the viewport. Use it for initial loading.
- **INP** summarizes interaction latency across a page visit. An interaction can spend time waiting for the main thread, running handlers, and waiting for the next paint.
- **CLS** measures unexpected layout shifts. Reserve space for content such as images or later-loading panels.

Compare field data at the 75th percentile by route and device class when there is enough traffic. Use a repeatable lab trace to explain the field result.

<!-- slide -->

## Which profiler should you open?

- **React DevTools Profiler** shows commits and component render costs. Use it to find the expensive subtree and inspect which props, state, or context changed.
- **Browser Performance** shows the interaction, JavaScript tasks, forced layout, and paint. **Network** shows downloads, API requests, and waterfalls.

Use a production build for browser timings and a profiling-enabled build when collecting production React profiles. Development checks such as Strict Mode can add render calls.

<!-- slide -->

## How do you read a React profile?

A commit may include several rendered components. Render computes the next UI, commit applies changes, and the browser presents pixels. A render can finish with zero DOM mutations.

The React `<Profiler>` callback reports `actualDuration`, the render time spent on the subtree for the committed update. `baseDuration` estimates the cost of rendering the whole subtree without optimizations. Use the browser trace to account for **layout and paint**.

<!-- slide -->

## What can eliminate render work?

- Keep frequently changing state **near its consumers**. Move a draft input’s state into the form if the rest of the page never reads it.
- Derive values from props and state during render. An effect that computes filtered rows and sets state can add another render.
- Split context by update frequency or use store selectors with stable results. A changed context value can update its consumers through `memo`.
- Use stable keys so reordering preserves row identity and state. React also batches updates such as multiple state setters in one click handler to avoid intermediate renders.

<!-- slide -->

## When is memoization worthwhile?

Use `memo` for an expensive child that often receives **unchanged props**, `useMemo` for an expensive calculation or a value whose identity matters, and `useCallback` for a function whose identity matters. New objects and functions can defeat the default per-prop comparison.

Keep dependencies complete. Include comparison and cache overhead in your measurement. React Compiler can automate much of this when enabled. Profile the compiled app to see what still costs time.

<!-- slide -->

## Practice explaining a slow theme toggle

A dashboard’s theme toggle has a lab latency of **220 ms**. React DevTools attributes 140 ms of render work to a chart that receives the same data but a fresh options object. The browser trace also shows 45 ms of layout. The chart uses CSS variables for its colors and consumes no theme context. What would you change and measure?

<!-- slide -->

## Solution for the theme toggle

Give the options object a **stable identity**. Define it at module scope if it’s constant, or derive it from its real inputs with `useMemo`. Memoize the chart if it still renders on the parent update.

Repeat the same toggle with the same data and device settings. Expect fewer chart renders. Check interaction-to-paint time and the remaining layout cost in the browser trace, then watch field INP after rollout.

<!-- slide -->

## Where should you go next?

[React memoization](/categories/react/react-memoization) · [React reconciliation](/categories/react/dom-and-virtual-dom) · [Keeping React interactions responsive](/categories/react/react-interaction-performance) · [Improving React startup performance](/categories/react/react-startup-performance)

[React Profiler](https://react.dev/reference/react/Profiler) · [Web Vitals](https://web.dev/articles/vitals)
