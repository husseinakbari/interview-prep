# Design a URL shortener

Walk through requirements, storage, and the **redirect path**.

<!-- slide -->

## Define the contract

- Create a short URL from a valid destination.
- Resolve a **short code** and redirect the visitor.
- Ask about custom aliases, expiry, abuse prevention, and traffic before sizing the system.

<!-- slide -->

## Explain the data flow

**Write:** Generate a code and insert the destination under a unique key. Retry if a generated code collides.

**Read:** Check the cache, fall back to storage, then respond with a redirect. Keep expiry consistent between the cache and storage.

<!-- slide -->

## Discuss trade-offs

What happens if a short link becomes unusually popular?

Talk through the **cache hit rate**, hotspots, and how quickly updates or removals need to take effect across caches.

<!-- slide -->

## A campaign link goes viral

A campaign generates **10,000 redirects per second** for one code. The edge cache serves 99% of requests. How much traffic reaches the origin? What if the campaign owner changes the destination?

<!-- slide -->

## Budget for misses and stale redirects

At a steady 99% hit rate, about **100 requests per second** reach the origin. A cold cache can send a much larger burst. Coalesce concurrent misses for the same key.

For editable links, use temporary redirects with explicit cache lifetimes. Limit browser caching, purge the edge entry on edits, and cap its lifetime at the remaining link lifetime. Check the old and new destinations from several regions.

[CDNs and edge caching](/categories/system-design/cdn-and-edge-caching)
