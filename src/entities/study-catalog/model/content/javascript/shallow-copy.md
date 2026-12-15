# Shallow copying in JavaScript

A shallow copy creates a **new outer container**. Its nested objects keep their original identities. This is useful when replacing one field, changing array order, or copying just the path to an immutable update.

<!-- slide -->

## How do you copy an object?

| Technique | What it copies |
| --- | --- |
| `{ ...source }` | **Own enumerable** string and symbol properties into a new object |
| `Object.assign({}, source)` | The same property selection, using assignment into the target |
| `Object.fromEntries(Object.entries(source))` | Own enumerable string-keyed properties into a new object |
| Explicit fields or a loop | The fields you select, with any transformations you choose |

Spread and `Object.assign` read source getters as values. Spread creates data properties, while `Object.assign` can invoke setters on its target. Passing an existing target to `Object.assign` modifies it.

<!-- slide -->

## How do you keep descriptors and the prototype?

For an ordinary object, use `Object.create(Object.getPrototypeOf(source), Object.getOwnPropertyDescriptors(source))`. The prototype is shared and the descriptors are reproduced, including getters, setters, and non-enumerable or symbol properties. Objects stored in data properties still share their references.

For class instances, a constructor or copy method can initialize **private fields** and enforce invariants. A prototype and a set of descriptors alone supply neither private fields nor built-in internal state such as a Map’s entries.

<!-- slide -->

## How do you copy an array?

- `[...items]` and `Array.from(items)` create arrays from **iteration**. For ordinary sparse arrays, holes become explicit `undefined` elements.
- `items.slice()` and `[].concat(items)` copy an ordinary array while preserving holes. Identity mapping with `items.map(item => item)` also preserves holes.
- `filter` creates a shallow subset. `toSorted`, `toReversed`, `toSpliced`, and `with` create an edited copy in modern runtimes. They produce dense arrays from ordinary sparse arrays.

All of these share existing object elements when they carry those elements over unchanged.

<!-- slide -->

## How do you copy other containers?

- `new Map(original)` copies entries and **shares object keys and values**. `new Set(original)` copies membership and shares object members.
- `new Date(original.getTime())` copies the timestamp. `new RegExp(original)` copies the pattern and flags and starts with `lastIndex` at zero.
- For a standard typed array, `view.slice()` copies its elements. `view.subarray()` creates another view of the same memory. Use `buffer.slice(0)` to copy an ordinary ArrayBuffer’s bytes. In Node.js, `Buffer.from(buffer)` copies a Buffer, while `buffer.slice()` shares its memory.

<!-- slide -->

## Predict the effect of a nested edit

Run this in a modern browser or Node.js. Do the two arrays and their first elements have the **same identities**? How would you make the rename without changing `original`?

~~~js
const original = [{ name: 'Ada' }, { name: 'Grace' }]
const draft = original.slice()
draft[0].name = 'Lin'
~~~

<!-- slide -->

## Solution for the nested edit

The arrays have different identities. Their first elements share one object, so both first elements now have the name **Lin**.

Starting again with the original input, copy the array and the edited record. The two arrays can share the second record.

~~~js
const original = [{ name: 'Ada' }, { name: 'Grace' }]
const next = original.map((item, index) =>
  index === 0 ? { ...item, name: 'Lin' } : item,
)

console.log(original[0].name, next[0].name) // Ada Lin
console.log(original[1] === next[1]) // true
~~~

[Deep cloning in JavaScript](/categories/javascript/deep-cloning) · [JavaScript values and references](/categories/javascript/pass-by-value-and-reference)
