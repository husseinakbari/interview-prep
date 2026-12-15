# Web cache strategies in practice

A cache reuses a **saved response** or result. A cache strategy decides when to reuse it, when to fetch again, and what to show if the request fails. Choose the policy for each resource based on how stale it can be and whether it needs to work offline.

<!-- slide -->

## Which cache are we talking about?

| Layer | What it stores | What controls it |
| --- | --- | --- |
| **Browser HTTP cache or CDN** | HTTP responses | Headers such as `Cache-Control` and `ETag`, plus CDN rules |
| **Service worker Cache Storage** | Request and response pairs | Route handlers written with the Cache API or Workbox |
| **Application cache** | Data such as parsed product records | Query keys, freshness settings, and invalidation in TanStack Query or SWR |

A service worker’s network path can still use the browser HTTP cache or a CDN. Cache Storage has its own policy. It does not expire entries automatically according to HTTP freshness headers.

<!-- slide -->

## What are the common request strategies?

| Strategy | What happens | Good fit |
| --- | --- | --- |
| **Cache first** | Return a cache hit. Fetch and store on a miss. | Versioned assets or images |
| **Network first** | Fetch first. Use a saved response if the fetch fails or a configured timeout permits it. | Public content that should be fresh online and usable offline |
| **Stale while revalidate** | Return a cache hit and refresh in the background. Wait for the fetch on a miss. | Public listings that can be briefly stale |
| **Network only** | Use the fetch path and skip Cache Storage. | Writes and sensitive requests |
| **Cache only** | Read Cache Storage and fail on a miss. | A known precached offline resource |

A fulfilled fetch can still return a `404` or `503`. Decide which HTTP errors should trigger fallback and which responses are eligible to save.

<!-- slide -->

## How do headers control HTTP caching?

- **Fingerprinted JavaScript and CSS.** Serve files such as `app.a1b2c3.js` with `Cache-Control: public, max-age=31536000, immutable`. A changed file gets a new URL.
- **HTML entry point.** Use `Cache-Control: no-cache` with an `ETag` when you want a stored response revalidated before reuse. An unchanged resource can return `304 Not Modified` so the client reuses the saved body.
- **Sensitive responses.** Use `Cache-Control: no-store` to prevent HTTP cache storage, and exclude those routes from service worker caching.

The HTTP `stale-while-revalidate` directive sets a time window for serving stale responses during background revalidation. A service worker’s strategy follows its own refresh and expiration rules.

[MDN HTTP caching guide](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching)

<!-- slide -->

## Practice planning a storefront cache

A Vite storefront has **fingerprinted assets**, product images, a public catalog, and signed-in checkout. Shoppers should be able to reopen previously visited catalog pages offline. An old inventory count must never be treated as confirmation that a purchase can go through.

Which strategy fits each resource? What happens on an offline catalog miss, and what changes after deployment?

<!-- slide -->

## Solution for the storefront

- **App and assets.** Use HTTP revalidation for the HTML entry point. Precache a versioned offline shell and the assets it references. Cache public product images first with entry and age limits.
- **Public catalog.** Use network first with a short fallback timeout. Reuse a cached response when available and show when it may be stale. On an offline miss, show an unavailable state within the shell.
- **Checkout.** Use a live request for the final inventory and purchase decision. Let the server validate price and stock, and show that checkout is unavailable offline.

Generate a new precache manifest with each build. New asset URLs identify changed files, and the HTML or offline shell references the assets for its release.

<!-- slide -->

## How would Workbox fit into the Vite project?

Install `vite-plugin-pwa` and declare the **Workbox modules** the worker imports as project dependencies. Use the plugin’s `injectManifest` mode to build your custom worker and insert the build’s precache manifest. Configure the plugin to register that worker for the app. In the worker, call `precacheAndRoute(self.__WB_MANIFEST)` and register runtime policies for public requests.

Workbox handles response strategies, cache expiration, and hooks for cacheable response codes. Use the native Cache API directly when you need custom behavior that these policies do not cover.

[Vite PWA with a custom service worker](https://vite-pwa-org.netlify.app/guide/inject-manifest) · [Workbox strategies](https://developer.chrome.com/docs/workbox/modules/workbox-strategies/)

<!-- slide -->

## Example policy for product images

~~~js
import { CacheableResponsePlugin } from 'workbox-cacheable-response'
import { ExpirationPlugin } from 'workbox-expiration'
import { registerRoute } from 'workbox-routing'
import { CacheFirst } from 'workbox-strategies'

registerRoute(
  ({ request, url }) =>
    request.destination === 'image' &&
    url.origin === self.location.origin &&
    url.pathname.startsWith('/product-images/'),
  new CacheFirst({
    cacheName: 'product-images-v1',
    plugins: [
      new CacheableResponsePlugin({ statuses: [200] }),
      new ExpirationPlugin({ maxEntries: 100, maxAgeSeconds: 7 * 24 * 60 * 60 }),
    ],
  }),
)
~~~

With the registered worker controlling the page, the first load of a same-origin public image under `/product-images/` fetches it and caches a successful `200` response. A repeat load can use the **saved response offline** while it is still available. Other routes use their own policies.

<!-- slide -->

## Where do TanStack Query and SWR fit?

Use them in React to manage **server data** that components share. A catalog query can key its cached result by the filters that produced it. In TanStack Query, `staleTime` controls how long results are fresh for automatic refetch behavior. After a product edit, invalidate the affected queries so active views can refetch. SWR supports revalidation on focus or reconnect and exposes `mutate` to update or revalidate data.

When a query refetches, a service worker or the HTTP cache can still answer it with saved data. Pick compatible policies across the layers so a refetch meets the screen’s freshness requirement.

[TanStack Query defaults](https://tanstack.com/query/latest/docs/framework/react/guides/important-defaults) · [SWR revalidation](https://swr.vercel.app/docs/revalidation)

<!-- slide -->

## How would you verify the policy?

1. In DevTools **Application → Service Workers**, confirm that the worker controls the page. Clear that app’s runtime cache to test a cold load.
2. Load an image online, then check **Cache Storage** for the entry. Go offline and reload. The saved image should appear, while an uncached image should follow the app’s missing-image behavior.
3. Test a slow catalog request, an offline cache hit, and an offline miss. Use **Network** to inspect request timing, response headers, and whether the worker served the response.

Chrome’s **Disable cache** switch in Network targets the HTTP cache. Inspect or clear Cache Storage separately when testing your service worker strategy.

[Service workers](/categories/browser/service-workers) · [Progressive web apps](/categories/browser/progressive-web-apps) · [Browser storage](/categories/browser/browser-storage)
