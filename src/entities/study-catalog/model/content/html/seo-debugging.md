# SEO debugging and verification

When a public page is missing from search, **diagnose one URL** through its HTTP response, rendered content, Google’s indexed record, and query performance. Start with a representative URL from each affected page template. [Technical SEO and the search pipeline](/categories/html/technical-seo)

<!-- slide -->

## Which check answers which question?

- **Browser Network panel or curl.** Inspect the status, redirect destination, headers, and initial HTML.
- **Search Console live URL Inspection.** Test current fetch and rendering and inspect the rendered HTML or screenshot.
- **Search Console indexed URL Inspection.** Check Google’s recorded index status, last crawl, and selected canonical. Use the Page indexing report to look for wider patterns.
- **Search Console Performance.** Filter by page and query to compare impressions, clicks, click-through rate, and average position.

A live test describes the current page. The indexed record may reflect an older crawl. [URL Inspection help](https://support.google.com/webmasters/answer/9012289)

<!-- slide -->

## Why is a blocked URL still in search?

**Question.** `/print/report` already appears in Google results. The team adds a **disallow rule** for it in `robots.txt` and a `noindex` tag to the page. The print view must remain available to readers with its URL. What should the team change?

<!-- slide -->

## Solution for the print view

**Remove the matching disallow rule** and serve the page with this tag in the initial HTML head.

~~~html
<meta name="robots" content="noindex">
~~~

With the URL accessible, Google can fetch the page and read the instruction on a later crawl. Expect the URL to be dropped from the index after processing. Check crawl access in the live test and confirm exclusion in the indexed report. An HTTP `X-Robots-Tag: noindex` header also works and is useful for files such as PDFs. [Google’s noindex guidance](https://developers.google.com/search/docs/crawling-indexing/block-indexing)

<!-- slide -->

## Why did Google choose a different URL?

**Question.** Both URLs below return the **same product**. The HTML for both points to the clean URL as canonical. The sitemap and all category links point to the tracked URL. Google selected the tracked URL. Campaigns still need the query parameter. How would you align the signals?

~~~text
https://shop.example/products/mug
https://shop.example/products/mug?ref=spring
~~~

<!-- slide -->

## Solution for conflicting canonical signals

Update the **sitemap and internal links** to use the clean URL. Keep both versions available for campaigns, and serve this canonical in both documents.

~~~html
<link rel="canonical" href="https://shop.example/products/mug">
~~~

Now the page declaration, navigation, and sitemap all point to the same preferred URL. Google can reassess after recrawling. Check the selected canonical in the indexed report, then segment search performance by query to see which searches surface the product.

<!-- slide -->

## What if impressions fall after a release?

Compare **equivalent date ranges** by page template, query, device, and country. If index coverage dropped, inspect representative URLs for changed statuses, robots directives, canonicals, or missing rendered content. If coverage is steady but impressions fell, check whether demand or positions changed. If impressions and positions hold while clicks fall, inspect the displayed titles, snippets, and competing results.

Verify fixes by repeating the checks that exposed the fault. Track index coverage and search performance after recrawling. [Google’s guide to debugging search traffic drops](https://developers.google.com/search/docs/monitor-debug/debugging-search-traffic-drops)
