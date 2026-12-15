# Controlled and uncontrolled React components

These terms describe two kinds of ownership. Controlled and uncontrolled describe **who owns a value**. Stateless and stateful describe whether a component **holds its own React state**.

<!-- slide -->

## What makes an input controlled?

React supplies the current value on every render. The handler updates that value when the user types. Use this when another part of the UI needs to react to each edit.

~~~jsx
import { useState } from 'react'

export default function Search() {
  const [query, setQuery] = useState('')

  return (
    <>
      <input
        aria-label="Search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      <p>{query.length} characters</p>
    </>
  )
}
~~~

Typing `cat` updates React state and displays **3 characters**. Checkboxes use `checked` and `event.target.checked`.

<!-- slide -->

## What makes an input uncontrolled?

The **DOM keeps the current value**. `defaultValue` sets the initial text, and `FormData` can read what the user entered at submit time.

~~~jsx
export default function SearchForm({ onSearch }) {
  function submit(event) {
    event.preventDefault()
    onSearch(new FormData(event.currentTarget).get('query'))
  }

  return (
    <form onSubmit={submit}>
      <input aria-label="Search" name="query" defaultValue="cat" />
      <button type="submit">Search</button>
    </form>
  )
}
~~~

Replacing `cat` with `dog` and submitting calls `onSearch('dog')`. Checkboxes use `defaultChecked`. A ref can also read a DOM value when you need access outside submit handling.

<!-- slide -->

## Which component is stateful?

A **stateful component** owns React state, such as a value from `useState` or `useReducer`. A stateless component can receive changing props and call a callback.

~~~jsx
import { useState } from 'react'

function SearchField({ query, onQueryChange }) {
  return (
    <input
      aria-label="Search"
      value={query}
      onChange={(event) => onQueryChange(event.target.value)}
    />
  )
}

export default function SearchPage() {
  const [query, setQuery] = useState('')
  return <SearchField query={query} onQueryChange={setQuery} />
}
~~~

`SearchField` is stateless and its input is controlled. `SearchPage` owns the state and can pass the same query to a results component. This is lifting state to the nearest common parent.

<!-- slide -->

## How does this apply beyond form fields?

An accordion can expose `open` and `onOpenChange` so its **parent controls** whether a panel is open. This lets a parent coordinate several panels.

The same feature can use an uncontrolled accordion whose own `useState` tracks the open panel, with `defaultOpen` as its initial value. That accordion is stateful. For custom components, identify who owns the specific value under discussion.

<!-- slide -->

## Why does React warn when a value loads later?

**Question.** An input receives `value={profile?.name}`. The first render has no profile, then a request supplies a name. Why does React warn?

**Solution.** The input **starts uncontrolled** because its value is `undefined`. A string later makes it controlled. Keep the value a string for the input's lifetime, such as `value={name ?? ''}`, and update it from `onChange`. Changing an uncontrolled input's `defaultValue` after mount does not replace the user's current text.

<!-- slide -->

## Practice choosing the owner

**Question.** A search box starts by reading its value only on submit. The next version needs live filtering and a separate Clear button. Where should the value live?

**Solution.** Put the query in the **nearest parent** that coordinates the field, results, and Clear button. Pass the query and change callback to the field, derive the filtered results from the query, and clear the field by setting that same state to an empty string.

[React input reference](https://react.dev/reference/react-dom/components/input) · [Sharing state between components](https://react.dev/learn/sharing-state-between-components)
