# SEO debugging and verification

Why is a public page missing from Google? Practice tracing one URL from the server response to the search results. Give your answer before advancing to the next slide.

[Review technical SEO and the search pipeline](/categories/html/technical-seo)

<!-- slide -->

## How do you check whether Google has seen a fix?

You restored missing product descriptions this morning. The live test shows them, but the indexed report still shows yesterday’s page. Which evidence would you check before changing the code again?

<!-- slide -->

## Compare the live test with the last crawl

**Compare the live page with Google’s last indexed version.**

- **Browser Network panel or curl.** Inspect the status, redirect destination, headers, and initial HTML.
- **Search Console live URL Inspection.** Test current fetch and rendering and inspect the rendered HTML or screenshot.
- **Search Console indexed URL Inspection.** Check Google’s recorded index status, last crawl, and selected canonical. Use the Page indexing report to look for wider patterns.
- **Search Console Performance.** Filter by page and query to compare impressions, clicks, click-through rate, and average position.

A live test describes the current page. The indexed record may reflect an older crawl. [URL Inspection help](https://support.google.com/webmasters/answer/9012289)

<!-- slide -->

## Why are product pages missing despite a sitemap?

An ecommerce site lists all product URLs in its sitemap. Selecting a product fires a client-side click handler. A direct request for an existing product returns a **200 app shell**. Its description loads only after a visitor clicks “Details.” Unknown product URLs return the same 200 shell.

Which stages may be affected? What would you change, and what evidence would you check?

<!-- slide -->

## Fix discovery, rendering, and status codes

1. **Link each product** with `<a href="/products/alpine-mug">Alpine mug</a>` so crawlers can discover URLs from the catalog.
2. Include the product description in the initial document or render it on load, so it is visible without user interaction. Return a 404 for unknown products.
3. Check the raw response and status for known and unknown URLs. Use Search Console’s live URL Inspection to inspect the rendered page, then check the indexed report for index status and the selected canonical.

The expected result is a discoverable product URL with meaningful renderable content and the correct status. Search Console’s indexed report shows what Google processed after crawling.

<!-- slide -->

## Will nofollow remove a PDF from search?

A public guide links to a downloadable price list. The guide should stay in Google, but the PDF should disappear from results. A developer changes the link.

~~~html
<a href="/prices.pdf" rel="nofollow">Download prices</a>
~~~

Will this remove an already indexed PDF? What would you change on the server?

<!-- slide -->

## Send noindex with the PDF response

**No.** `nofollow` applies to the link. Google already knows the PDF’s URL and can still find it through other pages.

Serve this HTTP header on the PDF itself and let Google crawl it.

~~~http
X-Robots-Tag: noindex
~~~

Google can drop the PDF from results after processing the header. Readers can still download it, and the guide remains eligible for indexing. Verify the header on the PDF response and check its index status after Google recrawls it.

<!-- slide -->

## Why is a blocked URL still in search?

`/print/report` already appears in Google results. The team adds a **disallow rule** for it in `robots.txt` and a `noindex` tag to the page. The print view must remain available to readers with its URL. Why can the URL still appear, and how would you fix it?

<!-- slide -->

## Let Google read the noindex rule

The crawl block prevents Google from seeing the new rule. **Remove the matching disallow rule** and serve the page with this tag in the initial HTML head.

~~~html
<meta name="robots" content="noindex">
~~~

With the URL accessible, Google can fetch the page and read the instruction on a later crawl. Expect the URL to be dropped from the index after processing. Check crawl access in the live test and confirm exclusion in the indexed report. An HTTP `X-Robots-Tag: noindex` header also works and is useful for files such as PDFs. [Google’s noindex guidance](https://developers.google.com/search/docs/crawling-indexing/block-indexing)

<!-- slide -->

## When would you use a canonical, a redirect, or noindex?

A store is cleaning up three URLs. Choose one approach for each and explain what happens to visitors and search results.

1. `/mug?ref=email` shows the same product as `/mug`. Marketing needs the campaign URL to stay in the address bar.
2. `/old-mug` has moved permanently to `/mug`. Everyone using the old link should land on the new page.
3. `/preview` is a public design demo with unique content. Anyone with the link can view it, but it should stay out of search.

<!-- slide -->

## Match the rule to the intended outcome

1. **Canonical** — Point the campaign page’s `rel="canonical"` to the full URL of `/mug`. Visitors keep the campaign URL while Google gets a preference for which duplicate to show.
2. **301 redirect** — Send requests for `/old-mug` to `/mug`. Browsers navigate there, and Google gets a strong signal that the new URL should replace the old one.
3. **Noindex** — Serve `<meta name="robots" content="noindex">` on the preview and allow crawling. Readers keep access, and Google can exclude the page after processing the rule.

<!-- slide -->

## Why did Google choose a different URL?

Both URLs below return the **same product**. The HTML for both points to the clean URL as canonical. The sitemap and all category links point to the tracked URL. Google selected the tracked URL. Campaigns still need the query parameter. How would you align the signals?

~~~text
https://shop.example/products/mug
https://shop.example/products/mug?ref=spring
~~~

<!-- slide -->

## Point the sitemap and internal links to the clean URL

Update the **sitemap and internal links** to use the clean URL. Keep both versions available for campaigns, and serve this canonical in both documents.

~~~html
<link rel="canonical" href="https://shop.example/products/mug">
~~~

Now the page declaration, navigation, and sitemap all point to the same preferred URL. Google can reassess after recrawling. Check the selected canonical in the indexed report, then segment search performance by query to see which searches surface the product.

<!-- slide -->

## How would you investigate a drop in impressions after a release?

A store deploys a new product template on Monday. By Friday, impressions are down across several categories. How would you distinguish an indexing problem from a change in demand or rankings?

<!-- slide -->

## Check coverage before investigating rankings

Compare **equivalent date ranges** by page template, query, device, and country. If index coverage dropped, inspect representative URLs for changed statuses, robots directives, canonicals, or missing rendered content. If coverage is steady but impressions fell, check whether demand or positions changed. If impressions and positions hold while clicks fall, inspect the displayed titles, snippets, and competing results.

Verify fixes by repeating the checks that exposed the fault. Track index coverage and search performance after recrawling. [Google’s guide to debugging search traffic drops](https://developers.google.com/search/docs/monitor-debug/debugging-search-traffic-drops)
