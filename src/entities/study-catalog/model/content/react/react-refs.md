# React refs and forwardRef

A ref keeps a value **across renders** and lets React hand you a **DOM node** after commit. Use refs for imperative work such as focusing an input, measuring an element, or keeping a timer ID. Use state for values that drive rendered output.

<!-- slide -->

## When does a ref change?

- `useRef(initialValue)` returns the **same object** on subsequent renders. Assigning to `ref.current` leaves the rendered output alone until React renders again for another reason.
- When you pass the ref object to a DOM element, React sets `current` to the node during commit and clears it when the node is removed.
- Access DOM refs in event handlers or effects. For example, a button click can call `inputRef.current?.focus()`.

[React useRef reference](https://react.dev/reference/react/useRef)

<!-- slide -->

## Practice focusing a child input

The parent renders a reusable search field and a **Focus search** button. How does the parent focus the actual input in React 19? How does the child receive the ref in React 18?

<!-- slide -->

## Solution for React 19

~~~jsx
import { useRef } from 'react'

function SearchInput({ ref }) {
  return <input aria-label="Search" ref={ref} />
}

export default function Search() {
  const inputRef = useRef(null)
  return (
    <>
      <SearchInput ref={inputRef} />
      <button onClick={() => inputRef.current?.focus()}>
        Focus search
      </button>
    </>
  )
}
~~~

Clicking the button **moves focus** to the input. In React 19, a function component can receive `ref` as a prop and attach it to the DOM node.

<!-- slide -->

## Solution for React 18 with forwardRef

Replace the child in the previous example with this implementation. The parent still passes `ref={inputRef}`.

~~~jsx
import { forwardRef } from 'react'

const SearchInput = forwardRef(function SearchInput(_props, ref) {
  return <input aria-label="Search" ref={ref} />
})
~~~

`forwardRef` receives the parent's ref as the render function's **second argument**. It still works in React 19 and is planned for deprecation in a future release. [React forwardRef reference](https://react.dev/reference/react/forwardRef)

<!-- slide -->

## How do you expose only focus?

**Question.** The parent should be able to focus the field through its ref. How can the child expose a `focus()` method without handing out the DOM node?

~~~jsx
import { useImperativeHandle, useRef } from 'react'

function SearchInput({ ref }) {
  const node = useRef(null)
  useImperativeHandle(ref, () => ({
    focus() {
      node.current?.focus()
    },
  }), [])
  return <input aria-label="Search" ref={node} />
}
~~~

In React 19, replace the original child with this version. The parent still calls `inputRef.current?.focus()`, and the ref now holds the **custom handle**. In React 18, receive the external ref through `forwardRef`. [React useImperativeHandle reference](https://react.dev/reference/react/useImperativeHandle)
