# Core Web Vitals

Core Web Vitals measure three parts of a page visit. **Largest Contentful Paint (LCP)** measures loading, **Interaction to Next Paint (INP)** measures responsiveness, and **Cumulative Layout Shift (CLS)** measures visual stability.

A product page can load its hero quickly, respond slowly to a filter click, and shift when an ad appears. Each symptom points to a different part of the browser pipeline. [Web Vitals overview](https://web.dev/articles/vitals)

<!-- slide -->

## What counts as a good score?

| Metric | Good | Needs improvement | Poor |
| --- | --- | --- | --- |
| LCP | ≤ 2.5 s | > 2.5 s to 4.0 s | > 4.0 s |
| INP | ≤ 200 ms | > 200 ms to 500 ms | > 500 ms |
| CLS | ≤ 0.10 | > 0.10 to 0.25 | > 0.25 |

Assess each metric at the **75th percentile** of real page visits, separately for mobile and desktop. A good p75 means at least 75% of the measured visits meet the good threshold. A page passes the assessment when all three p75 values are good. [Core Web Vitals thresholds](https://web.dev/articles/defining-core-web-vitals-thresholds)

<!-- slide -->

## How do you measure and verify a fix?

1. **Find the affected visits.** PageSpeed Insights can show Chrome UX Report (CrUX) field data from a rolling 28-day window when there is enough traffic. Check whether it shows data for the URL or the whole origin. Own real-user monitoring with the `web-vitals` library can give you route and device detail.
2. **Reproduce the problem.** Record a Chrome DevTools Performance trace on a representative device and connection. Reload for LCP, use the page for INP, and watch for shifts during loading and scrolling.
3. **Repeat the trace and monitor p75.** Compare the same scenario after the fix, then check field data as visits accumulate. Lighthouse’s default navigation audit uses Total Blocking Time as a lab signal. To reproduce an INP issue, exercise the affected interaction.

[Chrome DevTools Performance](https://developer.chrome.com/docs/devtools/performance/overview) · [web-vitals library](https://github.com/GoogleChrome/web-vitals)

<!-- slide -->

## LCP measures when the main content appears

LCP measures the time from navigation until the browser paints the largest eligible image or text block visible in the viewport. The candidate can change as larger content appears during loading.

For an image, break the time into **time to first byte (TTFB)**, **resource load delay** before the request starts, **resource load duration**, and **element render delay** after the image finishes downloading. Inspect the candidate and its request waterfall before deciding which part to optimize. [Largest Contentful Paint](https://web.dev/articles/lcp) · [LCP optimization](https://web.dev/articles/optimize-lcp)

<!-- slide -->

## Why does this product hero appear late?

A mobile trace identifies the **product hero image** as the LCP element. Client JavaScript inserts the image after startup. The trace shows these four intervals.

| Interval | Time |
| --- | --- |
| Time to first byte | 700 ms |
| Delay before the image request | 1,500 ms |
| Image download | 500 ms |
| Delay from download to paint | 400 ms |

What is the LCP for this visit? Which change would you try first, and what would you verify in the next trace?

<!-- slide -->

## Make the hero discoverable earlier

The intervals add up to **3.1 s**, in the needs-improvement range. The biggest delay occurs before the request. Render the hero image in the initial HTML, keep it eager, and give it high fetch priority when it is the likely LCP image.

~~~html
<img src="/product.webp" width="1200" height="800"
     fetchpriority="high" alt="Trail backpack">
~~~

With the image available at that URL and visible on load, the browser can discover it while parsing the initial HTML. Verify that the request starts earlier and that the image paints earlier. For high TTFB, inspect redirects, caching, and server response time. For slow downloads, right-size the image. For late paint, inspect render-blocking CSS and main-thread work. [Related deck on React startup performance](/categories/react/react-startup-performance)

<!-- slide -->

## INP measures the delay from input to the next paint

INP considers clicks, taps, and keyboard interactions throughout the visit. It uses the slowest interaction on visits with fewer than 50 interactions. On longer visits, it drops one slowest interaction per 50 to reduce the effect of outliers. A visit with no qualifying interaction has no INP value.

Each interaction includes **input delay** while earlier work runs, **processing duration** for the handlers, and **presentation delay** before the browser presents the next frame. That frame can show feedback such as a loading state while the final result is still pending. [Interaction to Next Paint](https://web.dev/articles/inp) · [INP optimization](https://web.dev/articles/optimize-inp)

<!-- slide -->

## Why does the filter click feel slow?

A shopper clicks a filter while a third-party script runs on the main thread. The trace shows **180 ms** waiting for the handler, **110 ms** processing the handler, and **30 ms** until the next frame.

How long is the interaction? Where would you start, and how would you make the filter itself cheaper?

<!-- slide -->

## Free the main thread before the click

The click takes **320 ms** to reach the next paint. If the visit reports that interaction as its INP, the value falls in the needs-improvement range.

Start by deferring nonessential third-party work or breaking it into shorter tasks so input can run sooner. For the filter, paint the selected state promptly and reduce the synchronous computation. A prebuilt index or a Web Worker can help if profiling shows the filter is CPU-heavy. If presentation dominates instead, inspect style and layout work and reduce DOM updates.

Repeat the click while the page is busy and compare all three intervals. [Related deck on React interaction performance](/categories/react/react-interaction-performance)

<!-- slide -->

## CLS measures unexpected movement

Each qualifying layout shift scores **impact fraction × distance fraction**. Impact describes how much of the viewport was affected. Distance measures the greatest movement relative to the viewport’s largest dimension. CLS is unitless.

CLS is the highest-scoring burst of shifts during the visit. A burst lasts up to five seconds, with less than one second between consecutive shifts. Shifts within 500 ms of certain discrete inputs, such as a click or keypress, are excluded. [Cumulative Layout Shift](https://web.dev/articles/cls) · [CLS optimization](https://web.dev/articles/optimize-cls)

<!-- slide -->

## Why does the checkout button move?

A banner above the checkout button arrives late. Its shift has an impact fraction of **0.60** and a distance fraction of **0.25**. Another qualifying shift worth **0.06** follows in the same burst. A later burst scores **0.12**.

What is the visit’s CLS? How would you prevent the banner from pushing the button down?

<!-- slide -->

## Reserve space before the banner loads

The banner shift scores **0.60 × 0.25 = 0.15**. The first burst totals **0.21**, which is larger than **0.12**, so the visit’s CLS is **0.21** and needs improvement.

Render the banner slot in the initial layout with a size that accommodates the loaded banner at each breakpoint. Use image dimensions or `aspect-ratio` for responsive media. For a known banner height, reserve it with `min-height` and check that actual content fits on mobile and desktop.

Reproduce the delayed banner in DevTools. Its content should fill the reserved slot without moving the checkout button. Check the Layout Shifts track for other shifts that still contribute to CLS. [Related deck on browser rendering](/categories/performance/browser-rendering-phases)
