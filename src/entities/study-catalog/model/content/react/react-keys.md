# React keys and component identity

A key helps React match a child in the previous render to a child in the next render. **Stable keys** let state follow the right item when a list changes. Changing a key gives React a new **component identity**.

<!-- slide -->

## Why do keys need to be unique?

Keys must be unique **among siblings in the same list**. Each key should identify one child so React can match it unambiguously across renders. Duplicate sibling keys can lead to incorrect reuse or missing items.

**Example.** A Favorites list and a Recent list can both use `key={42}` for the same product. React matches the children within each list independently. Put the key on the element returned by `map()`. Pass a separate prop such as `id` if the child needs the value because React handles `key` separately.

<!-- slide -->

## What happens when a key changes?

React unmounts the old component and mounts a new one at that position, even when the component type stays the same. **Local state resets**, effect cleanup runs for the old instance, and the new instance sets up its effects. DOM state such as focus or an uncontrolled input's text can be lost when the DOM node is replaced.

For the same component type within the same parent, a stable key lets React **preserve identity** when a keyed child moves among siblings. A different component type also resets the subtree.

<!-- slide -->

## Practice resetting a form

**Question.** A chat composer keeps its draft in local state. Alice's draft should disappear when **switching to Bob**. What should the parent render?

<!-- slide -->

## Solution for resetting the draft

~~~jsx
import { useState } from 'react'

function Composer() {
  const [draft, setDraft] = useState('')
  return (
    <input
      aria-label="Message"
      value={draft}
      onChange={(event) => setDraft(event.target.value)}
    />
  )
}

export default function Chat({ recipientId }) {
  return <Composer key={recipientId} />
}
~~~

Typing a draft and rendering `Chat` again for the same recipient keeps the draft. Changing `recipientId` **mounts a fresh composer** with an empty draft. To restore each recipient's draft on return, store drafts in the parent by recipient ID.

<!-- slide -->

## Practice choosing a list key

**Question.** A list shows Alice followed by Bob. The user edits Alice's row, then the list reverses. Which row shows the edit if each row uses its **array index** as the key? Assume each row owns its draft.

~~~jsx
function People({ people }) {
  return people.map((person, index) => (
    <PersonRow key={index} person={person} />
  ))
}
~~~

<!-- slide -->

## Solution for the reordered list

Bob shows Alice's draft. React keeps the row instance with key `0` and passes it Bob's props. Use a **stable ID** from the data so the row's draft follows the person.

~~~jsx
function People({ people }) {
  return people.map((person) => (
    <PersonRow key={person.id} person={person} />
  ))
}
~~~

Use an index only when positions permanently identify the items. Generate an ID once when creating an item if the data lacks one. Calling `Math.random()` during render creates changing keys and repeatedly resets row state.

[Rendering lists](https://react.dev/learn/rendering-lists) · [Preserving and resetting state](https://react.dev/learn/preserving-and-resetting-state)
