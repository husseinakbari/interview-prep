# JavaScript values, references, and immutability

JavaScript passes every argument **by value**. For an object, the copied value is a reference to the same object. This explains why a function can mutate an object the caller can see, while reassigning a parameter only changes its local binding.

An **immutable update** creates a new version while preserving the previous version. A function can return an edited object without unexpectedly changing what other callers see.

<!-- slide -->

## Predict the caller's values

~~~js
function update(count, user) {
  count += 1
  user.name = 'Grace'
  user = { name: 'Lin' }
}

let count = 0
const user = { name: 'Ada' }
update(count, user)
console.log(count, user.name)
~~~

What does this log? Which line could the caller observe?

<!-- slide -->

## Solution for the function call

It logs **0 Grace**. The local `count` starts with a copy of the number. The local `user` starts with a copy of the reference to the caller's object. The property assignment mutates that shared object, and the final assignment points the local parameter at a different object.

If asked whether JavaScript passes objects by reference, explain how mutation and reassignment behave.

<!-- slide -->

## Why does Undo restore the wrong name?

**Question.** An editor saves a profile before each edit. Run this in a browser console or Node.js. What name does Undo restore?

~~~js
let profile = { name: 'Ali' }
const undoStack = [profile]
profile.name = 'Sara'
profile = undoStack.pop()
console.log(profile.name)
~~~

**Solution.** It prints **Sara**. The saved entry points to the same object the editor changed. Start over and replace the edit with `profile = { ...profile, name: 'Sara' }`. Undo now restores **Ali**.

Keeping old versions intact also lets you compare **before and after** when debugging or revisit an earlier state to trace a bug.

<!-- slide -->

## When do two objects compare as equal?

~~~js
const user = { name: 'Ada' }
const alias = user
const copy = { ...user }

console.log(Object.is(user, alias))   // true
console.log(Object.is(user, copy))    // false
console.log(Object.is(user.name, copy.name)) // true
~~~

For objects, arrays, and functions, `Object.is` **tests identity**. For strings like these names, it compares their values. React uses `Object.is` to compare each prop or dependency in its default memoization checks.

<!-- slide -->

## What does a shallow copy share?

**Question.** Does changing `copy.address.city` also change `original.address.city`?

~~~js
const original = { address: { city: 'Paris' } }
const copy = { ...original }
copy.address.city = 'Rome'
~~~

**Solution.** Yes. The spread creates a new outer object and **copies the reference** to `address`. To preserve the original, copy the changed level too, as in `{ ...original, address: { ...original.address, city: 'Rome' } }`.

<!-- slide -->

## Can you sort and rename without mutation?

~~~js
const items = [
  { id: 2, name: 'Tea' },
  { id: 1, name: 'Coffee' },
]
~~~

Return a list **ordered by ID** and rename item 2 to `Green tea`. Keep the original order and names intact. Which item can both arrays share?

<!-- slide -->

## Solution for the sorted list

~~~js
const sorted = items.toSorted((a, b) => a.id - b.id)
const next = sorted.map(item =>
  item.id === 2 ? { ...item, name: 'Green tea' } : item,
)

console.log(next.map(item => item.name))  // ['Coffee', 'Green tea']
console.log(items.map(item => item.name)) // ['Tea', 'Coffee']
console.log(next[0] === items[1])        // true
~~~

`toSorted` requires ES2023 support. It produces a **new array** and shares the item objects. The rename copies only item 2. Reusing the unchanged coffee object across versions is **structural sharing**. In older runtimes, sort a fresh copy with `[...items].sort(compare)`.

<!-- slide -->

## Do const and freeze prevent mutation?

`const` **prevents rebinding** a variable. Its object can still be edited. `Object.freeze` blocks direct edits to an ordinary object's own properties. Nested objects can still be edited unless they are frozen too.

Use `structuredClone` when you need an independent copy of supported data such as nested plain objects, arrays, and dates. It throws for functions and traverses the data being cloned. Copying the changed path preserves the identities of branches you can safely share. [Immutability in React state](/categories/react/state-immutability)
