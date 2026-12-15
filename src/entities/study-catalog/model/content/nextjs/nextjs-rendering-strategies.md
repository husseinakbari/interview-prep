# Next.js benefits and rendering strategies

Next.js is a **React framework** that provides routing, rendering, data loading conventions, and production optimizations. In an interview, explain which work happens at build time, on the server for a request, or in the browser.

<!-- slide -->

## What does Next.js add to React?

- File-based routes and navigation with **automatic code splitting** and prefetching where supported.
- Server rendering, static prerendering, and integration with React Server Components in the App Router.
- Framework support for metadata, optimized images and fonts, and server endpoints.

These capabilities can improve initial load and make public content available in the initial HTML. Request-time rendering still has server cost, and the framework adds caching and deployment decisions. [Next.js introduction](https://nextjs.org/docs)

<!-- slide -->

## When is HTML generated?

| Strategy | Timing | Good fit |
| --- | --- | --- |
| **Static site generation (SSG)** | Prerendered and reused | Public documentation |
| **Incremental static regeneration (ISR)** | Static output refreshed after deployment | Shared product pages |
| **Server-side rendering (SSR)** | Generated on the server for each request in this comparison | A dashboard that depends on a session |
| **Client-side rendering (CSR)** | Browser JavaScript renders the relevant UI | Live filters or browser-only state |

Combine strategies within one app. Some routes can also combine a prerendered shell with dynamic sections.

<!-- slide -->

## When would you choose ISR?

**Question.** A public product page gets **heavy traffic**. Product descriptions can be a minute out of date. Which strategy fits?

<!-- slide -->

## Solution for the public product page

Use **ISR**. Visitors reuse **cached output** while Next.js can regenerate the page after the revalidation interval. The first request after expiry can receive stale output while regeneration runs, so 60 seconds is a revalidation interval.

~~~jsx
// app/products/page.jsx
export const revalidate = 60

export default async function ProductsPage() {
  const response = await fetch(process.env.CATALOG_URL, {
    next: { revalidate: 60 },
  })
  if (!response.ok) throw new Error('Catalog unavailable')
  const { name } = await response.json()
  return <h1>{name}</h1>
}
~~~

Assume Cache Components is off and `CATALOG_URL` serves public JSON with a `name` field. The initial response can be generated at build time. Verify revalidation with a production build. [ISR guide](https://nextjs.org/docs/app/guides/incremental-static-regeneration)

<!-- slide -->

## Rendering and data caching are separate decisions

A route can **render per request** and still reuse public catalog data. It can also fetch a per-user balance fresh on each request. Keeping those policies separate lets you share public data without sharing personalized output.

With the App Router's conventional caching model, choose an explicit policy when it matters. Use `cache: 'force-cache'` for reusable fetch results, `next: { revalidate: 60 }` for timed revalidation, or `cache: 'no-store'` for a fresh fetch at render time. Route prerendering and fetch caching have separate rules, and defaults vary by version. [Fetch reference](https://nextjs.org/docs/app/api-reference/functions/fetch)

<!-- slide -->

## How do streaming and hydration fit in?

**Streaming** sends available HTML while slower sections are still rendering behind **Suspense** boundaries. It changes when a visitor receives sections of the page.

Hydration attaches React behavior to server-generated HTML for interactive Client Components. Keep the initial output deterministic. Read browser-only state after hydration when it would otherwise produce different initial markup.

**Example.** Show the product title immediately, then stream reviews behind a loading fallback. A Client Component hydrates the interactive Add to cart button.

<!-- slide -->

## What changes with Cache Components?

In Next.js 16, enabling `cacheComponents` changes the App Router model. A route can prerender a shared shell, cache reusable work with `'use cache'`, and stream request-time sections under Suspense. `cacheLife` sets the lifetime for cached work in that model.

**Example.** Cache the description in a **public product shell** and stream the signed-in shopper's cart total separately. Explain which data can be shared and which depends on the request. [Cache Components guide](https://nextjs.org/docs/app/getting-started/cache-components)

<!-- slide -->

## When would you render on the client?

**Question.** The product listing is public, but the filters should respond immediately and remember a preference from `localStorage`. Where should each part run?

**Solution.** **Prerender the public listing** so the initial HTML contains the products. Use a Client Component for filter state and read the saved preference after hydration. The public listing can be cached independently from each browser's preference.

<!-- slide -->

## Practice explaining your choice

For a public help page, start with **static generation**. For a signed-in billing page that depends on current account data, render its personalized content at request time. For a live browser-only chart, load its live data on the client.

Then explain what could be stale, whether the result can be shared, and when the page becomes interactive. [Next.js Pages Router rendering](https://nextjs.org/docs/pages/building-your-application/rendering)
