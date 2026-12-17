# Technical SEO and the search pipeline

**Technical SEO** helps search engines find public pages and understand what each page offers. A frontend developer can influence which URLs a crawler discovers, what the server returns, and what content the crawler can see after rendering.

<!-- slide -->

## The five stages of Google Search

1. **Discovery** finds a URL through links, sitemaps, and previously known pages.
2. **Crawling** requests the URL and reads its HTTP response.
3. **Rendering** processes the page and can execute JavaScript to reveal more content and links.
4. **Indexing** analyzes the page, groups duplicates, and decides which content to store.
5. **Serving and ranking** select and order relevant results for a particular query.

These are distinct checks. A discovered URL can wait for a crawl, and a successfully crawled page may still be excluded from the index. [How Google Search works](https://developers.google.com/search/docs/fundamentals/how-search-works)

<!-- slide -->

## URL discovery through links and sitemaps

Link to every important page from another **discoverable page** using an anchor with an `href`. Client-side navigation can still enhance that link. A click handler on a button alone gives a crawler no reliable URL to extract.

Include preferred, indexable URLs in the XML sitemap and submit it in Search Console. A sitemap helps discovery. Internal links also show how pages relate and help users reach them. [Google’s link guidance](https://developers.google.com/search/docs/crawling-indexing/links-crawlable)

<!-- slide -->

## HTTP responses and crawl access

- **200** gives the crawler content to process. A page that displays “product not found” while returning 200 may be classified as a soft 404.
- **301 or 308** signals a permanent move. Point the old URL directly to the new equivalent.
- **404 or 410** tells crawlers a page is gone. **5xx** signals a server failure, and persistent errors can slow crawling.

`robots.txt` controls crawl access. A blocked URL can still appear in search if discovered through links. Protect private content with authentication. [Google’s HTTP status reference](https://developers.google.com/search/docs/crawling-indexing/http-network-errors)

<!-- slide -->

## Page indexing and link following

A robots meta tag in the HTML `<head>` controls two separate decisions.

- **`index`** allows the current page to appear in search. Google still decides whether to index it.
- **`noindex`** tells Google to exclude the current page from search once it crawls and processes the rule.
- **`follow`** allows crawlers to follow links from this page.
- **`nofollow`** asks crawlers to skip all links on this page. Their destinations can still appear in search.

**`index, follow` is the default.** You can omit the tag when both are allowed. [Google’s robots meta tag reference](https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag)

<!-- slide -->

## Combining robots directives

A store has a public search results page. Shoppers can share it, but only the product pages should appear in Google. Which rules fit the results page?

~~~html
<meta name="robots" content="noindex, follow">
~~~

**`noindex` excludes the results page.** Leaving `follow` at its default allows Google to follow product links. Link to products from indexable category pages too, so discovery also works if Google stops visiting the results page.

The reverse combination, `index, nofollow`, keeps the page eligible for search while asking crawlers to skip its links.

<!-- slide -->

## Limiting nofollow to one link

A buying guide links to the store’s products and to one external source the editor cannot vouch for. How can the editor qualify just that link?

~~~html
<a href="/products/mug">Shop mugs</a>
<a href="https://example.org/review" rel="nofollow">External review</a>
~~~

**`rel="nofollow"` applies only to the review link.** Both links still work for readers. Google treats the link attribute as a hint and may discover the review elsewhere. A page-wide `nofollow` would also affect the product link.

[Google’s guide to outgoing links](https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links)

<!-- slide -->

## JavaScript rendering and mobile indexing

Google can render JavaScript, and rendering may happen **after the initial fetch**. A failed bundle, a blocked resource, or data loaded only after a click can leave the rendered page incomplete. Check the rendered mobile page as well as the raw HTML. Google primarily uses the mobile version for indexing.

Static generation or server rendering can put the main text, links, and metadata in the first response. Client rendering can work when the crawler can load the code and data. A direct visit to every public route should return the right page and status. [Google’s JavaScript SEO guide](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics)

<!-- slide -->

## Canonical URLs

A **canonical URL** is the address a search engine chooses to represent a group of duplicate or nearly identical pages. Google can combine signals such as links to the different versions and usually shows the canonical URL in search results.

A store might have both of these URLs for the same pair of shoes.

~~~text
https://shop.example/shoes
https://shop.example/shoes?utm_source=newsletter
~~~

The campaign parameter tells the store where a visitor came from. It leaves the product unchanged, so the store prefers the shorter URL for search.

<!-- slide -->

## Declaring a preferred URL

To keep both shoe URLs accessible, put the same link in the HTML `<head>` of both pages.

~~~html
<link rel="canonical" href="https://shop.example/shoes">
~~~

On the clean URL, the link points back to the page itself. This is a **self-referencing canonical**. On the campaign URL, the visitor keeps the tracking parameter in the address bar.

Google treats the link as a **strong hint** and may choose another URL. Use the clean URL in internal links and the sitemap to reinforce your preference. [Google’s canonical guidance](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)

<!-- slide -->

## Choosing which pages belong together

Compare the **main content** before grouping URLs. A tracking parameter usually leaves it unchanged. A product filter might change the entire selection.

For example, a running shoes page with its own product list and buying guide can answer a different search from the general shoes page. Give each page its own canonical URL if both should appear in search.

For translated pages, use a canonical in the same language and connect the versions with `hreflang`. This helps Google serve readers the appropriate version.

<!-- slide -->

## Ranking and search result appearance

An indexed page can appear for queries where its content is **useful and relevant**. Give each page a descriptive title, meaningful headings, and clear content. Google can generate a different title link or choose a snippet from the page. A meta description gives it another source for that snippet.

Valid structured data that matches visible content can make a page eligible for rich results. Use field Core Web Vitals to find experience problems with loading, responsiveness, and visual stability. [Google’s SEO starter guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)

[Practice SEO debugging](/categories/html/seo-debugging)
