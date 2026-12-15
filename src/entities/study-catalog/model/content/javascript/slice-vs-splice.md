# JavaScript slice vs. splice

Use `slice()` to **copy a range** of elements and `splice()` to **insert, remove, or replace** elements in an array. The methods take different second arguments and return different results.

<!-- slide -->

## What does the second argument mean?

| Method | Second argument | Return value | Effect on the source |
| --- | --- | --- | --- |
| `slice(start, end)` | Exclusive end index | A shallow copy of the selected range | Preserves the source |
| `splice(start, deleteCount, ...items)` | Number of elements to remove | An array of the **removed elements** | **Edits the source in place** |

Both use zero-based indexes. A negative start counts back from the end, so `-1` starts at the last element. `slice()` also accepts a negative end index. [MDN slice reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/slice) · [MDN splice reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/splice)

<!-- slide -->

## What do these calls return?

Predict each log in a modern browser or Node.js.

~~~js
const letters = ['a', 'b', 'c', 'd', 'e']

console.log(letters.slice(1, 3))
console.log(letters.splice(1, 3, 'X'))
console.log(letters)
~~~

<!-- slide -->

## One index selects a range and one count removes elements

1. `slice(1, 3)` returns `['b', 'c']`. It copies **indexes 1 and 2**, ending before index 3.
2. `splice(1, 3, 'X')` returns `['b', 'c', 'd']`. It removes three elements starting at index 1 and inserts `'X'` there.
3. `letters` is now `['a', 'X', 'e']`.

<!-- slide -->

## What changes when you omit an argument?

Each row starts with a fresh `items = ['a', 'b', 'c']`.

| Call | Returns | Source afterward |
| --- | --- | --- |
| `items.slice(-2)` | `['b', 'c']` | `['a', 'b', 'c']` |
| `items.slice(1, -1)` | `['b']` | `['a', 'b', 'c']` |
| `items.splice(1)` | `['b', 'c']` | `['a']` |
| `items.splice(1, undefined)` | `[]` | `['a', 'b', 'c']` |
| `items.splice(1, 0, 'X')` | `[]` | `['a', 'X', 'b', 'c']` |

**Omitting the delete count** removes through the end when a start is supplied. Passing `undefined` converts the count to zero.

<!-- slide -->

## How do you edit a list without mutating its array?

**Question.** A list in React state contains `['draft', 'review', 'done']`. Replace `'review'` with `'approved'` and produce a new array for the state update.

**Solution.** In a modern browser or Node.js with ES2023 array methods, `toSpliced()` returns the **edited copy**. In older environments, combine slices and the replacement.

~~~js
const steps = ['draft', 'review', 'done']
const next = steps.toSpliced(1, 1, 'approved')
const equivalent = [...steps.slice(0, 1), 'approved', ...steps.slice(2)]
~~~

Both results are `['draft', 'approved', 'done']` with their own array identity. [MDN toSpliced reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/toSpliced) · [Related deck on React state immutability](/categories/react/state-immutability)

<!-- slide -->

## Does a shallow copy protect nested objects?

In a modern browser or Node.js, predict the last log.

~~~js
const original = [{ done: false }]
const copy = original.slice()
copy[0].done = true
console.log(original[0].done)
~~~

It prints `true`. Each array holds a reference to the **same object**. For an immutable state update, create a new object for the element you edit as well as a new array.
