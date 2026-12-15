# Next.js Pages Router and App Router

Next.js has two **file-based routers**. They map URLs to different file conventions and provide different APIs for layouts, data loading, and server endpoints.

<!-- slide -->

## Map a URL to a file

| Concern | Pages Router | App Router |
| --- | --- | --- |
| Home page | `pages/index.jsx` | `app/page.jsx` |
| Dynamic product page | `pages/products/[id].jsx` | `app/products/[id]/page.jsx` |
| Shared layout | `pages/_app.jsx` or a per-page layout convention | Nested `layout.jsx` files |
| HTTP endpoint | `pages/api/products.js` | `app/api/products/route.js` |
| Imperative navigation | `useRouter` from `next/router` | `useRouter` from `next/navigation` |

Both routers support `Link` from `next/link`. In the App Router, use `usePathname` and `useSearchParams` for **current URL state** in Client Components.

<!-- slide -->

## How does Pages Router load data?

- `getServerSideProps` runs on **each request** and returns props to the page.
- `getStaticProps` produces static props. Return `revalidate` to enable timed ISR.
- `getStaticPaths` identifies dynamic paths to prerender with `getStaticProps`. Its fallback setting controls how paths outside that list are handled.

The page component receives serialized props and can hydrate in the browser. Keep secrets in server-only code and return only data the user may see. [Pages Router data fetching](https://nextjs.org/docs/pages/building-your-application/data-fetching)

<!-- slide -->

## Worked example with Pages Router

**Question.** How would you read the product ID for `/products/42` and use it in a request-time page?

~~~jsx
// pages/products/[id].jsx
export function getServerSideProps({ params }) {
  return { props: { id: params.id } }
}

export default function Product({ id }) {
  return <h1>Product {id}</h1>
}
~~~

The request renders **Product 42**. A real page could use the ID for a database lookup inside `getServerSideProps`.

<!-- slide -->

## How does App Router load data?

Pages and layouts are **Server Components by default**. An async Server Component can read a database or fetch data on the server. Static or request-time behavior depends on request APIs and caching configuration.

The App Router uses `generateStaticParams` to list dynamic route parameters for prerendering. Use `loading.jsx` for a route-segment fallback and nested `layout.jsx` files for shared UI that can persist across navigation. [Layouts and pages](https://nextjs.org/docs/app/getting-started/layouts-and-pages)

<!-- slide -->

## Worked example with App Router

**Question.** How would you prerender `/products/42` and read its ID in the page?

~~~jsx
// app/products/[id]/page.jsx
export function generateStaticParams() {
  return [{ id: '42' }]
}

export default async function Product({ params }) {
  const { id } = await params
  return <h1>Product {id}</h1>
}
~~~

This uses the current async `params` API. With the conventional caching model and no request-time data, the build prerenders **Product 42**. Set `dynamicParams = false` in that model if only the listed IDs should resolve. [generateStaticParams reference](https://nextjs.org/docs/app/api-reference/functions/generate-static-params)

<!-- slide -->

## Where should the client boundary go?

**Question.** A product page reads from a **database** and has a **clickable favorite button**. Which part needs `'use client'`?

~~~jsx
// app/products/favorite.jsx
'use client'

import { useState } from 'react'

export default function Favorite() {
  const [selected, setSelected] = useState(false)
  return (
    <button aria-pressed={selected} onClick={() => setSelected(!selected)}>
      Favorite
    </button>
  )
}
~~~

Import `Favorite` from the Server Component page. The page can read the database on the server, and the button owns browser state. Client Components can contribute initial HTML on a full page load and then hydrate. [Server and Client Components](https://nextjs.org/docs/app/getting-started/server-and-client-components)

<!-- slide -->

## How do server endpoints differ?

Pages Router **API routes** export a handler that works with `req` and `res`. App Router Route Handlers export named functions for HTTP methods and use web `Request` and `Response` APIs.

~~~js
// app/api/products/route.js
export function GET() {
  return Response.json([{ id: '42', name: 'Notebook' }])
}
~~~

A GET request to `/api/products` returns the JSON array. Use a Route Handler for HTTP callers. Server Components can call shared server-side data functions directly. [Route Handlers](https://nextjs.org/docs/app/getting-started/route-handlers)

<!-- slide -->

## Can you migrate one route at a time?

Yes. `pages/` and `app/` can coexist during migration when **each URL has one owner**. For a product route, move shared UI into layouts, move data fetching into Server Components or server-side helpers, and keep interactive pieces behind a client boundary.

Verify the URL, the data freshness, and the loading behavior after the move. Choose rendering and caching based on the feature's needs. [App Router migration guide](https://nextjs.org/docs/app/guides/migrating/app-router-migration)
