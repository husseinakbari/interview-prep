# Immutability in React state

React gives each render a **snapshot** of its props and state. An **immutable update** replaces the changed objects and arrays so older renders can keep using their snapshots and React can detect the new identity.

<!-- slide -->

## Why can a mutated update leave the UI stale?

**Question.** A click handler runs `settings.theme = 'dark'` and then `setSettings(settings)`. Will that refresh a label showing the theme?

React compares the next state with the current state using `Object.is`. The **reference is the same**, so React can skip the update. The old snapshot now also points to the mutated object. A later render triggered by something else can expose the change.

~~~js
setSettings(previous => ({ ...previous, theme: 'dark' }))
~~~

This gives React a **new reference** and leaves the previous theme available to older event handlers.

<!-- slide -->

## Repair the todo toggle

In a component using `const [todos, setTodos] = useState(initialTodos)`, each todo has a unique ID and a `done` boolean. Consider this handler for an existing ID.

~~~js
function toggle(id) {
  const next = [...todos]
  const todo = next.find(todo => todo.id === id)
  todo.done = !todo.done
  setTodos(next)
}
~~~

Which reference changes? What could a memoized row receiving the todo as its only prop display? Rewrite the handler so **two queued toggles** of the same item cancel out.

<!-- slide -->

## Solution for the todo toggle

~~~js
function toggle(id) {
  setTodos(previous =>
    previous.map(todo =>
      todo.id === id ? { ...todo, done: !todo.done } : todo,
    ),
  )
}
~~~

The original handler creates a new array and **mutates the shared todo**. A memoized row can skip rendering because it receives the same todo reference. The replacement gives the changed row a new object and preserves the other rows’ identities.

React applies updater functions in order. With two queued toggles, the second updater receives the first updater’s result and restores the original `done` value.

<!-- slide -->

## Why not deep clone the whole list?

**Question.** Each row uses `React.memo` with its default comparison and receives only a `todo` prop. If you toggle one item, which rows get a new prop reference?

| Update | Changed row | Other rows |
| --- | --- | --- |
| Copy the array, mutate the item | Same | Same |
| Deep clone the list, edit the clone | New | New |
| Copy the array and the changed item | New | Same |

The last approach uses **structural sharing**. React can compare each row’s prop with `Object.is` without inspecting every field. The changed row gets the update, and **unchanged rows can skip rendering**.

<!-- slide -->

## How far back do you copy?

For `settings.notifications.email`, create a new `notifications` object and a new `settings` object. **Share sibling values** you leave untouched. Use the same rule for arrays that contain objects.

If updates repeatedly cross many levels, consider storing records by ID or using Immer to produce structurally shared copies from draft edits.

<!-- slide -->

## When is mutation fine in a component?

You can mutate a **fresh array** while building it during render. Each render owns its own temporary array. Treat props, state, and any values shared with earlier renders as read-only.

A ref can hold mutable data such as a timeout ID. Writing to `ref.current` does not schedule a render. If the value drives what the user sees, store it in state. [JavaScript values, references, and immutability](/categories/javascript/pass-by-value-and-reference)
