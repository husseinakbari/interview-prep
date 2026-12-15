# Preload, prefetch, prerender, and preconnect

Resource hints help the browser **discover work earlier**. Choose a hint based on what you can predict. You might know an origin, a resource the current page needs, or a page the user is likely to visit next.

<!-- slide -->

## What work does each hint start?

| Hint | What the browser prepares | Good fit |
| --- | --- | --- |
| `preconnect` | DNS and a connection to an origin, including TLS for HTTPS | A critical cross-origin font host |
| `preload` | An early fetch for a resource used by the current page | A required script the browser would discover late |
| `prefetch` | A speculative fetch that can be reused later | A cacheable chunk for a likely next step |
| `prerender` | A future document loaded and rendered in the background | A likely next navigation that benefits from a ready page |

Prefetching and prerendering depend on browser support, policy, and available resources. **Unused hints** can spend bandwidth, connections, or CPU.

<!-- slide -->

## Practice choosing a hint

The current page needs a classic script that would otherwise be **discovered late**. It will soon request a font from a known CDN. The next step in the same site may need a separate JavaScript chunk. Which hint fits each resource?

<!-- slide -->

## Solution for the current page

~~~html
<!-- Place the hints in the document head. -->
<link rel="preload" href="/assets/search.js" as="script">
<link rel="preconnect" href="https://fonts.example.test" crossorigin>

<!-- The page's script element loads and executes the script. -->
<script src="/assets/search.js" defer></script>
~~~

`preload` **starts fetching** the script. The script element **controls execution**. Here, `defer` runs the classic script after HTML parsing. Use the same URL and matching request settings so the script can reuse the preload. `preconnect` prepares the font CDN connection, and `crossorigin` matches the font's CORS request. [MDN preload](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/rel/preload) · [MDN preconnect](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/rel/preconnect)

<!-- slide -->

## Solution for the next chunk

~~~html
<link rel="prefetch" href="/assets/checkout-summary.js">
~~~

The browser can fetch the same-site chunk speculatively, typically at **low priority**. A later request can reuse it when the browser's cache and request settings permit. The route or script loader still loads the chunk when it's needed. [MDN prefetch](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/rel/prefetch)

<!-- slide -->

## What changes for a JavaScript module?

~~~html
<link rel="modulepreload" href="/assets/search.mjs">
<script type="module" src="/assets/search.mjs"></script>
~~~

`modulepreload` **fetches, parses, and compiles** the module in advance and puts it in the document's module map. The module script uses that entry when it executes. This can help when a module or dependency would otherwise be discovered late. [MDN modulepreload](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/rel/modulepreload)

<!-- slide -->

## How do you prerender a future page?

**Question.** An article reader is likely to open the **next article**. How can the browser prepare the whole destination before the click?

~~~html
<script type="speculationrules">
{
  "prerender": [
    { "urls": ["/articles/next"] }
  ]
}
</script>
~~~

Use the Speculation Rules API. A supporting browser can load and render the destination in the background, then activate it on navigation. Scripts may run before activation. Defer actions such as recording a page view until activation. [MDN Speculation Rules API](https://developer.mozilla.org/en-US/docs/Web/API/Speculation_Rules_API)

<!-- slide -->

## Practice debugging a duplicate fetch

**Question.** DevTools shows both a preload and a second request for the same script. What do you check?

**Solution.** Compare the URL, the `as` value, and the **CORS and credentials settings** with the real request. For JavaScript modules, use `modulepreload`. Compare the request initiators and timing, then check whether the hint actually made the current page or next navigation faster.
