# Function as children in React

A component can accept a function as its `children` prop. During render, the component calls that function with its current data and renders the returned JSX. This is the **render prop pattern** with `children` as the prop name.

<!-- slide -->

## What does the receiving component render?

With **ordinary JSX children**, a wrapper can render `{children}`. With a **function child**, it renders the result of a call such as `{children({ open, toggle })}`. The wrapper defines the arguments, and the caller decides how they appear on screen.

An API can also name the prop explicitly, such as `renderItem`. A render prop returns content during render. An event prop such as `onClick` responds to an interaction.

<!-- slide -->

## Practice separating behavior from markup

**Question.** Build a reusable toggle that **owns its open state**. How can its caller choose the button text and decide what appears when it opens?

<!-- slide -->

## Solution for the state owner

~~~tsx
import { useState } from 'react'
import type { ReactNode } from 'react'

type ToggleProps = {
  children: (controls: { open: boolean; toggle: () => void }) => ReactNode
}

export default function Toggle({ children }: ToggleProps) {
  const [open, setOpen] = useState(false)

  function toggle() {
    setOpen((previous) => !previous)
  }

  return <>{children({ open, toggle })}</>
}
~~~

`Toggle` owns the state and calls the **render function** with its current value on each render. The TypeScript signature describes the controls and allows the caller to return renderable content.

<!-- slide -->

## Solution for the caller

~~~tsx
import Toggle from './Toggle'

export default function ShippingDetails() {
  return (
    <Toggle>
      {({ open, toggle }) => (
        <>
          <button type="button" aria-expanded={open} onClick={toggle}>
            {open ? 'Hide shipping details' : 'Show shipping details'}
          </button>
          {open && <p>Ships in two business days.</p>}
        </>
      )}
    </Toggle>
  )
}
~~~

The first render shows **Show shipping details**. Clicking calls `toggle`, which updates state and causes `Toggle` to call the render function again with `open: true`.

<!-- slide -->

## Where do Hooks and side effects belong?

React can call the render function again, so **keep it pure**. Run actions such as saving data from event handlers. If the returned UI needs its own Hooks, return a component such as `<Details open={open} />` and call the Hooks at the top level of `Details`.

[Related deck on the Rules of Hooks](/categories/react/rules-of-hooks)

<!-- slide -->

## When is this pattern a good fit?

Use a **render prop** when a component owns behavior or manages a UI boundary and callers need control over the markup. For example, a list can own selection and call `renderItem(item, selected)` for each row.

A custom Hook fits when callers only need reusable state or logic. `React.Children.map` serves a separate purpose. It transforms React nodes already passed to a component, while the render prop API supplies data by calling a function. [React Children reference](https://react.dev/reference/react/Children)
