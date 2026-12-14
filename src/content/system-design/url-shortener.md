# Design a URL shortener

Walk through requirements, storage, and the redirect path.

<!-- slide -->

## Define the contract

- Create a short URL from a valid destination.
- Resolve a short code and redirect the visitor.
- Ask about custom aliases, expiry, abuse prevention, and traffic before sizing the system.

<!-- slide -->

## Explain the data flow

**Write:** Generate a code and insert the destination under a unique key. Retry if a generated code collides.

**Read:** Check the cache, fall back to storage, then respond with a redirect. Keep expiry consistent between the cache and storage.

<!-- slide -->

## Discuss trade-offs

What happens if a short link becomes unusually popular?

Talk through the cache hit rate, hotspots, and how quickly updates or removals need to take effect across caches.
