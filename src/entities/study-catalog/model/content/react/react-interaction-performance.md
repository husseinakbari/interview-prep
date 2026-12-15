# Keeping React interactions responsive

A page can load quickly and still lag when you type, switch tabs, or scroll. Reduce the **amount of work** an interaction triggers and decide which updates need to appear first.

<!-- slide -->

## When should you use a Transition?

**Keep controlled input state urgent** so typing stays in sync. Use `useTransition` to mark a separate update, such as changing the results or selecting a tab, as interruptible. `isPending` lets you show feedback while the transition is in progress.

Use `useDeferredValue` when you have a value and want part of the tree to temporarily render with an older version. The slower subtree needs a way to skip the urgent render, such as `memo` with unchanged props.

<!-- slide -->

## Practice keeping a search field responsive

A product search has a **controlled input** and a slow `Results` subtree. Every keystroke currently rerenders both. You want the input to show each keystroke immediately while the previous results can stay visible. What would you change?

<!-- slide -->

## Solution for the search field

Run this in a React DOM app with a stable `items` array of unique product names. Try `['Camera', 'Cable', 'Tripod']` and type `cam`. The field reflects `cam` and the results settle on **Camera**.

~~~jsx
import { memo, useDeferredValue, useState } from 'react'

const Results = memo(function Results({ items, query }) {
  const matches = items.filter((name) => name.toLowerCase().includes(query))
  return <ul>{matches.map((name) => <li key={name}>{name}</li>)}</ul>
})

export function Search({ items }) {
  const [query, setQuery] = useState('')
  const deferred = useDeferredValue(query)
  return <>
    <input aria-label="Search" value={query} onChange={(e) => setQuery(e.target.value)} />
    {query !== deferred && <p role="status">Updating results…</p>}
    <Results items={items} query={deferred.trim().toLowerCase()} />
  </>
}
~~~

<!-- slide -->

## Why does the search stay responsive?

While the deferred value is unchanged, `Results` can **skip the urgent render**. React retries the results update in the background. The status may be too brief to see with three items.

Deferred rendering changes scheduling. Use debouncing to limit requests as users type, and cancel or ignore stale responses. A single costly filter or sort still runs synchronously. Reduce its input, use an index, or move suitable CPU work to a Web Worker and account for message transfer.

<!-- slide -->

## When should you virtualize a list?

**Virtualization** renders the **visible rows** plus a small buffer. It lowers mounted DOM count, render time, and layout work for long lists. Use stable row IDs and test keyboard navigation, focus, and dynamic row heights.

Pagination reduces records fetched or presented per page. Infinite loading spreads network work across scrolls, and its DOM can still grow unless you also window the rows.

<!-- slide -->

## Practice diagnosing a slow table

A table loads **30,000 records**. The API returns in 100 ms. The performance trace shows most time in mounting rows and laying out the table. Sorting the same data also causes a separate 150 ms JavaScript task. How would you address each cost?

<!-- slide -->

## Solution for the table

**Window the rows** if continuous scrolling matters, or **paginate** if users can work a page at a time. Compare mounted row counts and layout time after the change.

If users sort the whole dataset, move sorting and pagination to the server when possible. For an offline dataset, measure worker-based sorting and return sorted row IDs to limit transfer costs. Verify the sort task and the click-to-paint time independently.

[React performance and profiling](/categories/react/react-performance) · [useTransition](https://react.dev/reference/react/useTransition) · [useDeferredValue](https://react.dev/reference/react/useDeferredValue)
