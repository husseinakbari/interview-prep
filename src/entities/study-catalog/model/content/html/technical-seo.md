# Technical SEO and the search pipeline

**Technical SEO** helps search engines find public pages and understand what each page offers. A frontend developer can influence which URLs a crawler discovers, what the server returns, and what content the crawler can see after rendering.

<!-- slide -->

## What are the stages of Google Search?

1. **Discovery** finds a URL through links, sitemaps, and previously known pages.
2. **Crawling** requests the URL and reads its HTTP response.
3. **Rendering** processes the page and can execute JavaScript to reveal more content and links.
4. **Indexing** analyzes the page, groups duplicates, and decides which content to store.
5. **Serving and ranking** select and order relevant results for a particular query.

These are distinct checks. A discovered URL can wait for a crawl, and a successfully crawled page may still be excluded from the index. [How Google Search works](https://developers.google.com/search/docs/fundamentals/how-search-works)

<!-- slide -->

## How do crawlers discover a page?

Link to every important page from another **discoverable page** using an anchor with an `href`. Client-side navigation can still enhance that link. A click handler on a button alone gives a crawler no reliable URL to extract.

Include preferred, indexable URLs in the XML sitemap and submit it in Search Console. A sitemap helps discovery. Internal links also show how pages relate and help users reach them. [Google’s link guidance](https://developers.google.com/search/docs/crawling-indexing/links-crawlable)

<!-- slide -->

## What does the crawler get back?

- **200** gives the crawler content to process. A page that displays “product not found” while returning 200 may be classified as a soft 404.
- **301 or 308** signals a permanent move. Point the old URL directly to the new equivalent.
- **404 or 410** tells crawlers a page is gone. **5xx** signals a server failure, and persistent errors can slow crawling.

`robots.txt` controls crawl access. A blocked URL can still appear in search if discovered through links. To request exclusion with `noindex`, let the crawler fetch the page and read its robots meta tag or `X-Robots-Tag` header. Protect private content with authentication. [Google’s HTTP status reference](https://developers.google.com/search/docs/crawling-indexing/http-network-errors)

<!-- slide -->

## What changes when content requires JavaScript?

Google can render JavaScript, and rendering may happen **after the initial fetch**. A failed bundle, a blocked resource, or data loaded only after a click can leave the rendered page incomplete. Check the rendered mobile page as well as the raw HTML. Google primarily uses the mobile version for indexing.

Static generation or server rendering can put the main text, links, and metadata in the first response. Client rendering can work when the crawler can load the code and data. A direct visit to every public route should return the right page and status. [Google’s JavaScript SEO guide](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics)

<!-- slide -->

## Which version gets indexed?

Google groups duplicate or very similar pages and selects a **canonical**. A canonical link declares your preference. Internal links, sitemap entries, and permanent redirects can reinforce it. Google may choose a different URL when the signals conflict.

For pages that should appear separately, provide distinct content and aligned canonical signals. Use `hreflang` to connect equivalent language or regional versions, and keep each localized page eligible for indexing. [Google’s canonical guidance](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)

<!-- slide -->

## What affects the search result?

An indexed page can appear for queries where its content is **useful and relevant**. Give each page a descriptive title, meaningful headings, and clear content. Google can generate a different title link or choose a snippet from the page. A meta description gives it another source for that snippet.

Valid structured data that matches visible content can make a page eligible for rich results. Use field Core Web Vitals to find experience problems with loading, responsiveness, and visual stability. [Google’s SEO starter guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)

<!-- slide -->

## Diagnose the missing product pages

**Question.** An ecommerce site lists all product URLs in its sitemap. Selecting a product fires a client-side click handler. A direct request for an existing product returns a **200 app shell**. Its description loads only after a visitor clicks “Details.” Unknown product URLs return the same 200 shell.

Which stages may be affected? What would you change, and what evidence would you check?

<!-- slide -->

## Solution for the product pages

1. **Link each product** with `<a href="/products/alpine-mug">Alpine mug</a>` so crawlers can discover URLs from the catalog.
2. Include the product description in the initial document or render it on load, so it is visible without user interaction. Return a 404 for unknown products.
3. Check the raw response and status for known and unknown URLs. Use Search Console’s live URL Inspection to inspect the rendered page, then check the indexed report for index status and the selected canonical.

The expected result is a discoverable product URL with meaningful renderable content and the correct status. Search Console’s indexed report shows what Google processed after crawling. [SEO debugging and verification](/categories/html/seo-debugging)
