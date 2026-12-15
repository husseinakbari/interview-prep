# CDNs and edge caching

A **content delivery network (CDN)** serves requests through geographically distributed edge servers. An edge can reuse a cached response close to the user, reducing latency and origin traffic. The origin is the server or storage service that supplies the content.

<!-- slide -->

## What happens when a request reaches the edge?

1. The CDN routes the request to an edge location and checks whether the request can use the cache.
2. On a fresh **hit**, the edge serves the stored response. On a **miss**, it fetches from an upstream cache or the origin, then stores the response if policy allows.
3. If an entry is stale, the edge may revalidate it, fetch a replacement, or serve it under a configured stale policy.

Different edge locations can have different entries. A request can hit in one region and miss in another. An entry can also be evicted before its freshness lifetime ends.

<!-- slide -->

## What identifies a cached response?

A **cache key** identifies which requests can share a response. For public GETs, the URL is the starting point. CDN rules determine which query parameters, request headers, or cookies participate. `Vary` declares request headers used to select variants. Check how your CDN handles those headers.

For `/catalog?currency=EUR`, include currency if it changes the response. Exclude a tracking parameter only if it leaves the response identical. Extra variants reduce reuse. Missing a response-changing dimension can serve the wrong variant.

<!-- slide -->

## How long can the CDN reuse a response?

| Response directive | Effect |
| --- | --- |
| `max-age=60` | **Fresh for 60 seconds** of response age |
| `s-maxage=300` | Overrides `max-age` for shared caches such as a CDN |
| `no-cache` | Storage is allowed, but reuse requires revalidation |
| `private` | Shared caches must skip storage |
| `no-store` | HTTP caches must skip storage |

With an `ETag`, the edge can send `If-None-Match`. A `304 Not Modified` lets it reuse the stored body. A supported `stale-while-revalidate` policy can serve stale content for a bounded window while the edge refreshes it. Verify the CDN’s rules because they can override origin policy.

<!-- slide -->

## Practice tracing the browser and edge caches

A public catalog returns `Cache-Control: public, max-age=30, s-maxage=120` and an `ETag`. Browser A fills a cold edge at time zero. Browser A requests again at 20 seconds, browser B requests at 45, and browser C requests at 150.

Assume the **same cache key** and edge, normal browser cache behavior, zero initial age, and no eviction or CDN overrides. The origin content stays the same. Which layer answers each request?

<!-- slide -->

## Solution for the catalog timeline

| Time | What happens |
| --- | --- |
| 20s | A’s browser serves its **fresh local copy**. The edge receives no request. |
| 45s | B has no local copy. The edge serves a fresh hit with an `Age` of about 45 seconds. |
| 150s | C has no local copy and the edge entry is stale. The edge can validate the ETag and reuse the body on an origin `304`. |

The browser uses the 30-second lifetime. The shared cache uses the 120-second lifetime. B receives a body it can use for this request, and the reported age already exceeds the browser’s freshness lifetime for later reuse.

<!-- slide -->

## Practice choosing a storefront policy

A storefront serves **fingerprinted scripts**, a public product page showing a price, and signed-in order history. A price correction needs to reach users quickly. What would you cache, and how would you publish the correction?

<!-- slide -->

## Solution for the storefront

- **Fingerprinted scripts.** Use a long lifetime with `immutable`. Publish a new URL when the bytes change, and retain old files while earlier HTML can still reference them.
- **Public product page.** Use a short edge lifetime and a browser policy that fits the price freshness requirement. Purge the affected URL and its variants for a correction that needs to reach the edge sooner. Independently validate the current price at checkout.
- **Order history.** Bypass the shared cache and use `Cache-Control: no-store` for the sensitive response.

An edge purge can remove stored CDN copies. Browser copies follow their own policy, so choose the browser lifetime with urgent corrections in mind.

<!-- slide -->

## How do you verify the policy?

Make repeated GET requests to the **same URL** with the same headers. Inspect `Cache-Control`, `Age`, and the CDN’s `Cache-Status` or provider-specific headers. Compare a cold request, a repeat request, and a request after expiration. Check origin logs to confirm which requests actually reached it.

Monitor hit ratio for eligible traffic, origin request volume, and response latency. Check both the expected variants and the effect of a purge. A high hit ratio helps when the edge is serving the correct response.

[HTTP caching specification](https://www.rfc-editor.org/rfc/rfc9111.html) · [MDN HTTP caching](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching) · [Web cache strategies](/categories/browser/web-cache-strategies)
