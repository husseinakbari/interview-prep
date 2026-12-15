# React memo, useMemo, and useCallback

React's memoization APIs can **skip a child render**, **reuse a calculation**, or keep a callback identity stable. Their comparisons explain why a new object or function can matter even when its contents or behavior look the same.

<!-- slide -->

## What does each API cache?

| API | What React can reuse | When it helps |
| --- | --- | --- |
| `memo(Component)` | A component's previous rendering work | A parent re-renders with equivalent props |
| `useMemo(calculate, deps)` | The return value of a calculation | Filtering is expensive or the result needs stable identity |
| `useCallback(callback, deps)` | The function reference | A memoized child receives a callback prop |

React compares **each prop** by default in `memo` and **each dependency** in the hooks with `Object.is`. A memoized component can still re-render when its own state or a context it reads changes.

<!-- slide -->

## What does the arrow function give React?

**Question.** When does the calculation run, and when does the report get sent?

~~~jsx
import { useCallback, useMemo } from 'react'

export default function Cart({ items, calculateTotal, reportTotal }) {
  const total = useMemo(() => calculateTotal(items), [items, calculateTotal])
  const report = useCallback(() => reportTotal(total), [reportTotal, total])

  return <button onClick={report}>Report {total}</button>
}
~~~

Assume the **calculation is pure** and returns `5` for the supplied cart.

<!-- slide -->

## Solution for the two functions

- **`useMemo` calls the calculation during render** on the initial render and when its dependencies change. It returns the result, so the button displays **Report 5**.
- **`useCallback` returns the function itself** and can reuse its reference while the dependencies stay equal. Clicking the button calls that function and runs `reportTotal(5)`.

Writing `calculateTotal(items)` or `reportTotal(total)` directly as the first argument would run the call before the Hook receives its arguments. The Hook would receive the call's result.

<!-- slide -->

## Do you need arrow syntax?

Either Hook can accept an **existing function reference**. Use `useMemo(calculate, deps)` when `calculate` already takes no arguments, or `useCallback(handleClick, deps)` to cache the handler reference. Use a wrapper when you need to supply arguments such as `items`.

An arrow with an expression body returns the expression. If you use braces for the body, return the value explicitly in `useMemo`.

~~~jsx
const total = useMemo(() => {
  return calculateTotal(items)
}, [items, calculateTotal])
~~~

<!-- slide -->

## Practice predicting a child render

**Question.** A parent passes `{ text: 'Ready' }` as a prop to a memoized child and re-renders when a counter changes. Will the child render again? What changes if the parent passes the string `'Ready'` directly?

**Solution.** The object literal creates a **fresh reference** on each parent render, so that prop compares as different. The string compares as equal and lets `memo` skip the parent-driven render when all other props are stable.

<!-- slide -->

## Practice stabilizing a list and a callback

A parent toggles help text while rendering a **memoized list**. The list needs a filtered array and a callback for selecting an item. How can the parent keep both props stable across an unrelated update?

<!-- slide -->

## Solution for the memoized list

~~~jsx
import { memo, useMemo } from 'react'

const Results = memo(function Results({ items, onSelect }) {
  return items.map(({ id, name }) => (
    <button key={id} onClick={() => onSelect(id)}>{name}</button>
  ))
})

export default function Search({ items, query, onSelect }) {
  const visible = useMemo(
    () => items.filter((item) => item.name.includes(query)),
    [items, query],
  )

  return <Results items={visible} onSelect={onSelect} />
}
~~~

The **array stays stable** while `items` and `query` stay the same. A query change recomputes the array and lets the list update.

<!-- slide -->

## Solution for the selection callback

~~~jsx
import { useCallback, useState } from 'react'
import Search from './Search'

export default function SearchPage({ items, query }) {
  const [selectedId, setSelectedId] = useState(null)
  const [showHelp, setShowHelp] = useState(false)
  const selectItem = useCallback((id) => setSelectedId(id), [])

  return (
    <>
      <button onClick={() => setShowHelp((visible) => !visible)}>Toggle help</button>
      {showHelp && <p>Choose an item.</p>}
      <Search items={items} query={query} onSelect={selectItem} />
      <p>Selected: {selectedId}</p>
    </>
  )
}
~~~

Save the previous example as `Search.jsx`. Toggling help leaves both `Results` **props unchanged** when the parent receives the same `items` and `query`. For this exact handler, passing `setSelectedId` directly also works because React guarantees a **stable setter**.

<!-- slide -->

## Why can a stable callback use old data?

**Question.** A callback created with `useCallback(() => setCount(count + 1), [])` increments from zero to one and then stops. Why?

**Solution.** The callback still reads `count` from its first render. Include `count` in the **dependency array** when the callback reads it, or use `useCallback(() => setCount((previous) => previous + 1), [])` so React supplies the latest queued state.

<!-- slide -->

## When is memoization useful?

Treat memoization as a **performance optimization** and verify expensive interactions with the React Profiler. Keep render logic correct if React recomputes a value. Include all reactive inputs in dependency arrays and keep props immutable so identity comparisons can detect updates.

React Compiler can apply memoization automatically when the project enables it.

[React memo](https://react.dev/reference/react/memo) · [useMemo](https://react.dev/reference/react/useMemo) · [useCallback](https://react.dev/reference/react/useCallback)

[Related deck on JavaScript values and references](/categories/javascript/pass-by-value-and-reference)
