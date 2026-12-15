# Lazy loading in React

`React.lazy` **defers loading** a component's code until React first tries to render it. Bundlers such as Vite can turn the dynamic import into a separate JavaScript chunk. This reduces the code needed for the initial screen and adds a wait when the deferred feature first opens.

<!-- slide -->

## What happens on the first render?

1. React tries to render the lazy component and calls its **loader**.
2. The dynamic import returns a promise. While it is pending, the nearest `Suspense` boundary can show its fallback.
3. When the promise resolves, React renders the module's `default` export.

React caches the loader promise and its result for that lazy component. Declare `lazy()` at module scope so renders share the same component identity. [React lazy reference](https://react.dev/reference/react/lazy)

<!-- slide -->

## Practice deferring a report

**Question.** A dashboard loads a **large report panel** that most users never open. How can you defer its JavaScript and keep the dashboard controls visible while the report loads?

<!-- slide -->

## Solution for the report

~~~jsx
import { lazy, Suspense, useState } from 'react'

const Report = lazy(() => import('./Report.jsx'))

export default function Dashboard() {
  const [showReport, setShowReport] = useState(false)

  return (
    <>
      <button onClick={() => setShowReport(true)}>Open report</button>
      <Suspense fallback={<p role="status">Loading report…</p>}>
        {showReport && <Report />}
      </Suspense>
    </>
  )
}
~~~

Assume `Report.jsx` default-exports a React component. Clicking **Open report** triggers the first render attempt. If the import is still pending, the fallback appears in the report area while the button stays visible. [React Suspense reference](https://react.dev/reference/react/Suspense)

<!-- slide -->

## How do named exports work?

**Question.** The module exports `Report` **by name**. How do you adapt it for `lazy`?

~~~jsx
import { lazy } from 'react'

const Report = lazy(() =>
  import('./Report.jsx').then((module) => ({ default: module.Report })),
)
~~~

The loader still resolves to an object whose `default` property is the component.

<!-- slide -->

## What happens if the chunk fails to load?

`Suspense` handles a **pending import**. If the **promise rejects**, React passes the error to the nearest Error Boundary. Wrap the report's `Suspense` boundary in an Error Boundary so the widget can show an error message.

React retains the rejected promise for that lazy declaration. Resetting the Error Boundary alone leaves the same loader promise in place. A page reload can help after a deployment if an old page still points to a chunk that is no longer available. [Related deck on Error Boundaries](/categories/react/error-boundaries)

<!-- slide -->

## Where should you split the code?

Start with large routes, editors, or charts that users reach **after the initial screen**. Keep the boundary close to the deferred UI when the surrounding content should remain available.

Prepdesk uses this pattern for its deck viewer. The library loads first, and selecting a deck renders the lazy document page. In a production build, use the browser's Network panel to check when the separate chunk downloads and how long the fallback is visible.
