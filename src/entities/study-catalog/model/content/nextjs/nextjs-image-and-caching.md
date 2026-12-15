# Next.js images and caching

`next/image` helps serve **appropriately sized images** and **reserve space** for them in a layout. In an interview, explain which image variant the browser requests, where it is cached, and what happens when the source changes.

<!-- slide -->

## What does next/image do?

- Generates **responsive image candidates**. The browser selects one based on `sizes`, the viewport, and pixel density.
- With the default optimizer, resizes and encodes images on demand. The browser's `Accept` header and the configured formats influence the output format.
- Uses lazy loading by default. Prioritize a known above-the-fold LCP candidate when appropriate. In Next.js 16, `preload` is available for that case and `priority` is deprecated.

Intrinsic `width` and `height` establish the aspect ratio. CSS controls how large the image appears. Static image imports let Next.js infer those dimensions. [Image API](https://nextjs.org/docs/app/api-reference/components/image)

<!-- slide -->

## Practice choosing responsive image sizes

**Question.** A product photo occupies the **full viewport width** on mobile and is 320 pixels wide at tablet sizes and above. How would you prevent a phone from downloading a desktop-sized image and reserve space before it loads?

<!-- slide -->

## Solution for the product photo

~~~jsx
import Image from 'next/image'
import notebook from './notebook.jpg'

export default function ProductPhoto() {
  return (
    <Image
      src={notebook}
      alt="Blue hardcover notebook"
      sizes="(max-width: 639px) 100vw, 320px"
      className="product-photo"
    />
  )
}
~~~

Assume CSS gives `.product-photo` the same widths and sets `height: auto`. The static import supplies the **aspect ratio**, and `sizes` describes the layout to the browser. The browser picks a candidate that also accounts for **device pixel density**.

<!-- slide -->

## What about remote images and fill?

For a **remote URL**, supply `width` and `height` or use `fill`. With `fill`, give the parent a positioned layout and dimensions, set `sizes` to match, and choose an `object-fit` value such as `cover` for cropping.

Allow trusted remote sources with `images.remotePatterns`. Match the protocol, host, and required path. With the default loader, the optimizer fetches the source on the server. [Remote patterns](https://nextjs.org/docs/app/api-reference/components/image#remotepatterns)

<!-- slide -->

## What does the image optimizer cache?

The default optimizer caches **generated variants** based on source URL, requested width, quality, and output format. A cold request can pay the cost of fetching and encoding. Later requests for the same variant can reuse the result.

The larger of `images.minimumCacheTTL` and the upstream image's `Cache-Control` max age determines the optimizer's cache lifetime. Browser and CDN caching add their own HTTP cache behavior. If a CDN sits in front of the optimizer, preserve format negotiation by forwarding `Accept` and respecting `Vary`. [Image caching](https://nextjs.org/docs/app/api-reference/components/image#minimumcachettl)

<!-- slide -->

## Practice debugging a stale image

**Question.** You replace the bytes at `/products/notebook.jpg`. The product page shows a new title, but users still see the old photo. What would you change?

**Solution.** Publish the photo with a **new URL** such as `/products/notebook-v2.jpg`, then update the page data to use it. The new source URL produces a new optimized variant on the next request. The default optimizer has no per-image invalidation API. If the page still points to the old URL, refresh the data or route output that supplies it.

<!-- slide -->

## Where else can stale content live?

For the App Router with Cache Components off, **trace the stale value** to its source.

| Layer | What it reuses |
| --- | --- |
| Request memoization | Repeated eligible fetches during one React render |
| Data Cache | Cached server fetch results across requests |
| Full Route Cache | Prerendered HTML and React Server Component payload |
| Router Cache | React Server Component payload held in the browser for navigation |
| Image optimizer cache | Resized and encoded image bytes |

A timed `fetch` revalidation governs the cached response for that fetch. `revalidatePath` can trigger revalidation for a route. `router.refresh()` requests a new payload for the current route and can still receive cached server data. Use the source URL to version optimized image variants. [App Router caching](https://nextjs.org/docs/app/guides/caching-without-cache-components)
