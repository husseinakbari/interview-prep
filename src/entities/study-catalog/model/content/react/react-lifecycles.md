# React rendering, effects, and lifecycles

Follow an update from its trigger through **render, reconciliation, and commit**. Then explain how state and effects behave when a component mounts, updates, or unmounts.

<!-- slide -->

## What triggers a re-render?

- **Local state.** A state setter or reducer dispatch schedules an update. React can skip it when the next state is equal by `Object.is`.
- **Parent render.** React normally renders children when their parent renders, including when their props are unchanged. `memo` can skip parent-driven work when props are unchanged.
- **Context.** A changed provider value updates components that read that context, including memoized consumers.
- **External stores.** A changed snapshot can update a component subscribed through `useSyncExternalStore`.

A ref mutation alone leaves React's update queue untouched.

<!-- slide -->

## What happens between an update and a paint?

1. **Schedule.** React queues the update and can batch multiple updates.
2. **Render and reconcile.** React calls the components it needs to render and matches the result against the previous tree. Component type and keys help it decide what to preserve or replace.
3. **Commit.** React applies the needed DOM changes and runs layout effects before the browser can paint. A render with identical DOM output can leave the DOM untouched.

React can restart or discard render work. Keep render pure so React can safely call the component again. [Render and commit](https://react.dev/learn/render-and-commit)

<!-- slide -->

## Predict the batched update

**Question.** The count starts at zero. What does the button show **after one click**?

~~~jsx
import { useState } from 'react'

export default function Counter() {
  const [count, setCount] = useState(0)

  function increment() {
    setCount(count + 1)
    setCount(count + 1)
  }

  return <button onClick={increment}>{count}</button>
}
~~~

<!-- slide -->

## Solution for the batched update

The button shows **1**. Both calls read the same render's state snapshot and queue the value `1`. React processes those updates together.

To reach **2**, queue two updater functions. React passes the result of the first updater to the second.

~~~js
setCount((previous) => previous + 1)
setCount((previous) => previous + 1)
~~~

[Queueing state updates](https://react.dev/learn/queueing-a-series-of-state-updates)

<!-- slide -->

## When do effects run?

`useEffect` synchronizes with an **external system** after React commits. Its timing relative to paint can depend on what triggered the update. Use `useLayoutEffect` for work such as measuring the DOM when the result must be ready before paint.

When an effect dependency changes, React cleans up the earlier effect before setting up the next one. React also runs cleanup on unmount. An empty dependency array skips dependency-driven reruns for that mount. Omitting the array runs the effect after every committed render of the component. [useEffect](https://react.dev/reference/react/useEffect)

<!-- slide -->

## Does a filtered list need an effect?

A search component receives `items` and `query`. What will the **first render** after a query change show? How many updates does it take to show the matching rows?

~~~jsx
const [visible, setVisible] = useState([])
useEffect(() => {
  setVisible(items.filter(item => item.name.includes(query)))
}, [items, query])
~~~

<!-- slide -->

## Derive the rows during render

The first render still reads the **previous rows**. The effect then sets state and schedules another render. Calculate the rows directly so each render uses the current query.

~~~jsx
const visible = items.filter(item => item.name.includes(query))
~~~

If profiling shows the filter is expensive, consider [memoizing the calculation](/categories/react/react-memoization). A chat connection, by contrast, needs setup and cleanup outside render.

<!-- slide -->

## Predict the effect lifecycle

**Question.** Outside **development Strict Mode**, mount with `roomId="general"`, re-render with the same room, switch to `"travel"`, then unmount. What logs after each committed update?

~~~jsx
import { useEffect } from 'react'

export default function Room({ roomId }) {
  useEffect(() => {
    console.log('Connect', roomId)
    return () => console.log('Disconnect', roomId)
  }, [roomId])

  return <h2>{roomId}</h2>
}
~~~

<!-- slide -->

## Solution for the effect lifecycle

| Action | Logs |
| --- | --- |
| Mount | `Connect general` |
| Re-render with the same room | None |
| Switch rooms | `Disconnect general`, then `Connect travel` |
| Unmount | `Disconnect travel` |

Each cleanup closes over the room from its own setup. With Strict Mode enabled at the root, React runs an **extra setup and cleanup cycle** on initial mount in development to expose effects that leave resources behind. [Strict Mode](https://react.dev/reference/react/StrictMode)

<!-- slide -->

## What about class lifecycles?

| Method | When it runs |
| --- | --- |
| `componentDidMount` | After the component is added to the screen |
| `componentDidUpdate` | After a committed update |
| `componentWillUnmount` | Before React removes the component |

A class can use all three methods to manage one subscription. A function component can keep the **setup and cleanup** together in an effect keyed by the subscription's inputs. [Component reference](https://react.dev/reference/react/Component)

<!-- slide -->

## Practice diagnosing a render

**Question.** A child logs on every parent counter update, although its props stay the same and its text is unchanged. Why?

**Solution.** React can call the child during the parent's render and **reuse its existing DOM** during commit. The log shows that the component function ran. If the child's render is expensive, `memo` can skip that parent-driven work when its props are stable. Its own state and context can still trigger updates.
