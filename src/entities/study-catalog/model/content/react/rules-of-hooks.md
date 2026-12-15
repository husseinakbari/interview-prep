# Rules of Hooks

React matches calls such as `useState` and `useEffect` by their order within a component. Calling them in the **same order on every render** lets React associate each call with its state or effect.

<!-- slide -->

## Where can you call a Hook?

Call Hooks at the **top level** of a React function component or a custom Hook, before any early return. A custom Hook can call built-in Hooks and other custom Hooks at its own top level.

Keep Hook calls out of conditions, loops, event handlers, and nested callbacks. This includes callbacks passed to `useEffect`, `useMemo`, and `useCallback`. Those callbacks can use values from Hooks that were already called at the top level.

<!-- slide -->

## What goes wrong after an early return?

**Question.** Render this component with `visible={true}`, then switch it to `false`. What changes about the **Hook calls**?

~~~jsx
import { useState } from 'react'

export default function Message({ visible }) {
  const [title] = useState('Draft')
  if (!visible) return null
  const [text, setText] = useState('')

  return <input aria-label={title} value={text}
    onChange={(event) => setText(event.target.value)} />
}
~~~

<!-- slide -->

## Solution for the early return

The visible render calls two Hooks. The hidden render calls one, so React reports that it rendered fewer Hooks than expected. Move the state declarations **above the early return**.

~~~jsx
import { useState } from 'react'

export default function Message({ visible }) {
  const [title] = useState('Draft')
  const [text, setText] = useState('')
  if (!visible) return null

  return (
    <input
      aria-label={title}
      value={text}
      onChange={(event) => setText(event.target.value)}
    />
  )
}
~~~

The draft survives being hidden as long as the parent keeps `Message` mounted.

<!-- slide -->

## Can a custom Hook call another Hook?

**Question.** Where should state live if several fields need to trim their value when the user leaves the field?

~~~jsx
import { useState } from 'react'

function useTrimmedText() {
  const [value, setValue] = useState('')
  return {
    value,
    onChange: (event) => setValue(event.target.value),
    onBlur: () => setValue((text) => text.trim()),
  }
}

export default function NameField() {
  const field = useTrimmedText()
  return <input aria-label="Name" {...field} />
}
~~~

`NameField` calls the **custom Hook** during render, and the custom Hook calls `useState` during that same render. The blur callback uses the existing setter. Typing ` Ada ` and leaving the field displays `Ada`.

<!-- slide -->

## How do you make an effect conditional?

Call `useEffect` every render. Put the **condition inside its callback**, such as `if (!enabled) return` before connecting a subscription. Include `enabled` in the dependency array so React can clean up when it changes.

The `rules-of-hooks` lint rule catches invalid call sites. `exhaustive-deps` checks the reactive values read by effects and other Hooks with dependency arrays.

<!-- slide -->

## What is the React 19 use exception?

React's `use` API can read a resource, such as a **promise or context**, in a condition or loop. It still belongs in a component or custom Hook and stays outside `try/catch`. Apply the regular top-level rule to `useState`, `useEffect`, and other Hooks.

[Rules of Hooks](https://react.dev/reference/rules/rules-of-hooks) · [React use reference](https://react.dev/reference/react/use)
