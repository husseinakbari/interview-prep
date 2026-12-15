# React error boundaries

An **error boundary** catches failures React encounters in the wrapped component tree and renders a fallback. Place a boundary around a feature when users can still use the rest of the screen after that feature fails.

<!-- slide -->

## Which failures reach a boundary?

- React sends errors thrown while **rendering a descendant** or running its lifecycle methods or effects to the nearest enclosing boundary.
- Handle errors from ordinary event handlers and asynchronous callbacks where they occur. An error explicitly thrown inside a `startTransition` callback can reach a boundary.
- Server rendering has its own error handling. If a boundary itself throws while rendering its fallback, an enclosing boundary can catch that failure.

<!-- slide -->

## Practice isolating a failed widget

A price widget throws when its **data is missing**. The product title and navigation should stay visible. Where should the boundary go, and which methods handle fallback state and error reporting?

<!-- slide -->

## Solution for the boundary

~~~jsx
import { Component } from 'react'

export default class ErrorBoundary extends Component {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error, info) {
    console.error(error, info.componentStack)
  }

  render() {
    if (this.state.failed) return this.props.fallback
    return this.props.children
  }
}
~~~

`getDerivedStateFromError` updates the **fallback state**. `componentDidCatch` is where you can report the error and the component stack. [React Component reference](https://react.dev/reference/react/Component#catching-rendering-errors-with-an-error-boundary)

<!-- slide -->

## Solution for recovery

~~~jsx
import { useState } from 'react'
import ErrorBoundary from './ErrorBoundary'

function Price({ cents }) {
  if (cents === null) throw new Error('Price unavailable')
  return <p>Price: ${(cents / 100).toFixed(2)}</p>
}

export default function Product() {
  const [cents, setCents] = useState(null)
  return (
    <>
      <h1>Notebook</h1>
      <ErrorBoundary
        key={cents}
        fallback={<button onClick={() => setCents(250)}>Retry price</button>}
      >
        <Price cents={cents} />
      </ErrorBoundary>
    </>
  )
}
~~~

The title stays visible and the price area shows **Retry price**. The retry supplies recovered data for this example and changes the key, so React mounts a fresh boundary that can display **Price: $2.50**. In an app, a retry would request fresh data.

<!-- slide -->

## How does this relate to Suspense?

Suspense can show a **loading fallback** while content suspends. An error boundary shows a **recovery UI** when rendering fails. A product page can use both around one feature so visitors see loading feedback followed by content or a recovery action.

[Suspense reference](https://react.dev/reference/react/Suspense) · [React keys and component identity](/categories/react/react-keys)
