# Deep cloning in JavaScript

A **deep clone** recreates the supported objects in a **value graph**, so edits to cloned objects stay local to the copy. The method you choose determines which types, properties, and relationships survive.

<!-- slide -->

## When should you use structuredClone?

Use `structuredClone(value)` in modern browsers or Node.js for **structured data**. It handles plain objects, arrays, dates, maps, sets, typed arrays, and ordinary ArrayBuffers. It preserves cycles and repeated references within the cloned graph.

Functions, symbol values, and DOM nodes throw `DataCloneError`. Custom class prototypes, private fields, property descriptors, and symbol-keyed properties are omitted. For a SharedArrayBuffer, the clone still refers to the same shared memory.

<!-- slide -->

## What does a JSON round trip preserve?

`JSON.parse(JSON.stringify(value))` can copy a tree of **JSON-compatible data**. Round-tripping converts dates to strings, turns non-finite numbers into `null`, and typically produces empty objects for Map and Set.

In objects, properties with `undefined`, function, or symbol values are omitted. In arrays, those values and holes become `null`. BigInt and cycles normally throw. Repeated references become separate objects, and a custom `toJSON` method can change the serialized shape.

<!-- slide -->

## What can a custom clone preserve?

- For a tree of plain records and arrays, **recursively rebuild containers** and copy their entries. For shared references and cycles, track each source in a `WeakMap` and register its empty destination before descending.
- For richer types, use a library such as Lodash `cloneDeep` and check its contract for the types and references your data contains.
- For domain objects, a copy constructor or method can explicitly reconstruct private state and decide what to share. Functions close over their original environment, so copying a reference shares the function.

<!-- slide -->

## How do browser and Node APIs fit?

- `postMessage` and IndexedDB use **structured serialization** to send or store supported data. Use `structuredClone` when you need the copy directly.
- `structuredClone(value, { transfer: [buffer] })` can transfer an ordinary ArrayBuffer’s storage. The source buffer is detached and the result owns the transferred bytes.
- For DOM nodes, `node.cloneNode(false)` copies the node without its descendants, and `node.cloneNode(true)` copies the subtree. Event listeners registered with `addEventListener` are omitted in both cases.
- In Node.js, `v8.deserialize(v8.serialize(value))` round-trips supported data through V8’s binary format.

<!-- slide -->

## Predict which copies preserve the graph

In a modern browser or Node.js, which method copies this object while keeping the date as a Date, both fields as **references to one cloned date**, and `self` pointed at the copy?

~~~js
const date = new Date('2024-01-01T00:00:00Z')
const source = { start: date, end: date }
source.self = source
~~~

<!-- slide -->

## Solution for the date and cycle

`structuredClone` reproduces the Date and records the **graph’s identities**. With `source` from the previous slide, all five checks log `true`.

~~~js
const copy = structuredClone(source)
console.log(copy.start instanceof Date)
console.log(copy.start !== source.start)
console.log(copy.start.getTime() === source.start.getTime())
console.log(copy.start === copy.end)
console.log(copy.self === copy)
~~~

A shallow spread shares the original Date and leaves `self` pointing to the original object. A JSON round trip throws because of the cycle.

<!-- slide -->

## Implement a clone for plain data

How would you clone nested arrays and plain records with **enumerable string keys**, including cycles? Run the solution in a modern browser or Node.js with `const record = {}; record.self = record`. Expect a different outer object with `copy.self === copy`.

<!-- slide -->

## Solution for cyclic plain data

~~~js
function clonePlain(value, seen = new WeakMap()) {
  if (value === null || typeof value !== 'object') return value
  if (seen.has(value)) return seen.get(value)

  const copy = Array.isArray(value) ? new Array(value.length) : {}
  seen.set(value, copy)
  for (const [key, nested] of Object.entries(value)) {
    Object.defineProperty(copy, key, {
      value: clonePlain(nested, seen),
      enumerable: true, writable: true, configurable: true,
    })
  }
  return copy
}
~~~

**Registering the copy** before following `self` lets the recursive call return the same destination. Defining each key directly also preserves an own data property named `__proto__`.

<!-- slide -->

## Which copy should you choose?

Use a shallow copy for a **new outer container**. For an immutable update, copy the containers along the changed path and share untouched branches. Use `structuredClone` for an independent graph of supported data, JSON when the serialized shape is the contract, and a custom clone when the domain has its own copying rules.

A shallow copy visits the outer entries. A deep clone traverses reachable data and allocates new containers. Copying large graphs can cost time and memory.

[Shallow copying in JavaScript](/categories/javascript/shallow-copy) · [Deep Copy coding challenge](/categories/code-challenge/deep-copy) · [MDN structuredClone](https://developer.mozilla.org/en-US/docs/Web/API/Window/structuredClone)
