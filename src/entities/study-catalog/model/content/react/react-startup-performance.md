# Improving React startup performance

Startup depends on the work required to show the **first useful screen** and make it interactive. Trace when the browser discovers HTML, data, images, and JavaScript, and how long it takes to process each.

<!-- slide -->

## How do you shrink initial JavaScript?

Use a bundle report to find the **largest dependencies** and **duplicated modules**. Remove unused dependencies, import smaller entry points where supported, and use dynamic imports to split by route or feature.

`React.lazy` and Suspense fit code the user may open later, such as a report editor. A deferred chunk trades a smaller initial download for a potential wait on first use. Measure both paths with a cold cache.

<!-- slide -->

## How do you remove waterfalls?

A parent fetches data in an effect, then mounts a child whose effect begins another independent request. Start both requests together from a route loader, prefetch, or server entry point when possible. Keep requests sequential when the second needs data from the first.

Cache by inputs and account for freshness, invalidation, and user scope. Cache reuse and **request deduplication** can save repeated work across navigations.

<!-- slide -->

## What do rendering strategies change?

- **CSR** builds the page in the browser. The browser may wait for JavaScript and data before discovering the main content.
- **SSR or prerendering** can deliver main content in HTML. Interactive client components still need JavaScript and hydration.
- **Streaming** can send ready HTML sooner while slower sections load behind Suspense boundaries. In frameworks with Server Components, keeping eligible components on the server can also reduce client JavaScript.

Compare TTFB, LCP, and early interaction latency. Server work, network transfers, and hydration all contribute to the experience.

<!-- slide -->

## How do assets affect the first screen?

Use **responsive images** with declared dimensions and prioritize the main image when it is the LCP element. Lazy-load offscreen images and reserve space for media or late content to reduce layout shift.

Deliver the critical CSS and fonts early. Delay third-party JavaScript when it competes with loading or interaction, and check its main-thread cost even when it downloads asynchronously.

<!-- slide -->

## Practice fixing a slow product page

On mobile, LCP is **4.2 seconds**. The filmstrip shows the product hero appearing late. The network trace starts the hero request only after JavaScript runs and a product API call resolves. A chart library for an optional analytics panel also loads with the route. What would you change first?

<!-- slide -->

## Solution for the product page

Make the hero URL **discoverable earlier**. For a public product page, serve or prerender the product name and responsive hero in the initial HTML. Keep the hero eager and give it dimensions. Recheck when its request starts and when LCP occurs.

Split the optional chart into a separate chunk loaded when the panel opens. Compare initial JavaScript transfer and execution, then measure the panel’s first-open time to see whether prefetching is justified.

<!-- slide -->

## How do you prevent a regression?

Track field LCP, INP, and CLS by **route and device class**. Add a lab check for a representative cold navigation and a bundle budget for initial JavaScript. Re-run the same scenarios after a dependency or architecture change.

[React performance and profiling](/categories/react/react-performance) · [Lazy loading in React](/categories/react/react-lazy-loading) · [Next.js rendering strategies](/categories/nextjs/nextjs-rendering-strategies) · [Next.js images and caching](/categories/nextjs/nextjs-image-and-caching)
