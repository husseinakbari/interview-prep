# Set, Map, and WeakMap in JavaScript

A `Set` answers “Have I seen this value?” A `Map` answers “What value did I store for this key?” Use them for tasks such as tracking selected IDs, **deduplicating results**, and **counting events**.

<!-- slide -->

## What does each collection store?

| | Set | Map |
| --- | --- | --- |
| Create from an iterable | `new Set(values)` | `new Map(entries)` with `[key, value]` pairs |
| Insert | `add(value)` | `set(key, value)` |
| Check membership | `has(value)` | `has(key)` |
| Read | Iterate over values | `get(key)` or iterate over entries |

Both collections have a `size` property and support `delete` and `clear`. Adding an existing Set value **keeps one copy**. Setting an existing Map key **replaces its value**.

<!-- slide -->

## How do equality and iteration work?

Both use **SameValueZero** for membership. Their comparisons treat `NaN` as equal to itself and `0` and `-0` as equal. Numbers and strings stay distinct. Objects match by reference, so two object literals with identical fields count as separate values or keys.

Iteration follows insertion order. Updating a Map key keeps its position. Deleting and reinserting it moves it to the end. Lookup is required to be sublinear on average. Hash-based implementations commonly offer average constant-time lookup.

<!-- slide -->

## Predict which values survive

Run this in a browser console or Node.js. How many values remain, and in what order? How would you **deduplicate the objects** by `id`?

~~~js
const first = { id: 7 }
const second = { id: 7 }
const values = [NaN, NaN, -0, 0, first, second, first]

console.log([...new Set(values)])
~~~

<!-- slide -->

## Solution for deduplication

The result contains `NaN`, `0`, `first`, and `second` in that order. Set stores zero as `+0` and keeps **both object references**. The second occurrence of `first` is a duplicate.

To keep the first object for each ID, filter using a Set of IDs. With the objects from the previous slide, `unique` contains only `first`.

~~~js
const seen = new Set()
const unique = [first, second].filter(({ id }) => {
  if (seen.has(id)) return false
  seen.add(id)
  return true
})
~~~

<!-- slide -->

## Practice counting without coercing keys

Count the **occurrences** of each ID in `[1, '1', 1, 2]`. The numeric ID `1` and the string ID `'1'` identify different records. What does iteration over your counts produce?

<!-- slide -->

## Solution for the frequency table

~~~js
const counts = new Map()
for (const id of [1, '1', 1, 2]) {
  counts.set(id, (counts.get(id) ?? 0) + 1)
}

console.log([...counts]) // [[1, 2], ['1', 1], [2, 1]]
~~~

Map accepts both IDs as **separate keys** and iterates in **first-seen order**. A missing key returns `undefined` from `get`, so the counter starts at zero. In a Map that stores `undefined` as a value, use `has` to distinguish a stored entry from a missing key.

<!-- slide -->

## When should you choose a collection?

- Use a **Set** for uniqueness, repeated membership checks, or set operations such as `intersection` and `difference` in modern runtimes.
- Use a **Map** for a dynamic lookup table, especially when keys retain their original types or can be objects. Use an **object** for records with named fields or a JSON-shaped payload. Object property keys are strings or symbols.
- Use **WeakMap** for metadata tied to an object’s lifetime. WeakMap allows the key to be garbage-collected when other references are gone, and exposes neither iteration nor `size`.

`JSON.stringify` produces `{}` for a plain Map or Set. Convert to entries or values first for JSON-compatible data, and account for how JSON represents keys and values.

[MDN Set](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set) · [MDN Map](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map) · [JavaScript values and references](/categories/javascript/pass-by-value-and-reference)

<!-- slide -->

## What makes a WeakMap weak?

A `WeakMap` stores key-value pairs. Its **weakly held keys** let you associate data with an object without keeping that object alive.

| | Map | WeakMap |
| --- | --- | --- |
| Keys | Any value | Objects and non-registered symbols such as `Symbol()` |
| Object key lifetime | A reachable map keeps its keys alive | An otherwise unreachable key can be collected |
| Read and write | `get`, `set`, `has`, `delete` | Same four methods |
| Iterate, read `size`, or call `clear()` | Yes | No |

**Why no iteration or size?** The set of visible entries could change depending on when the garbage collector runs. A WeakMap lets you look up a key you already have.

<!-- slide -->

## Will a WeakMap cache notice a score change?

Run this in a browser console or Node.js. Predict the three logs. What happens to the cache entry once the last reference to the user is gone?

~~~js
const cache = new WeakMap()
function doubleScore(user) {
  if (!cache.has(user)) cache.set(user, user.score * 2)
  return cache.get(user)
}

let user = { score: 5 }
console.log(doubleScore(user))
user.score = 8
console.log(doubleScore(user))
console.log(doubleScore({ score: 8 }))
user = null
~~~

<!-- slide -->

## Cache lifetime and freshness

The logs print **10, 10, 16**.

- The first call calculates and stores `10`.
- Changing `score` keeps the **same object identity**, so the second call reads the stale value.
- The object literal supplies a **new key**, so the third call calculates `16`.

After `user = null`, the original key and its entry are **eligible for collection** if nothing else retains the key. Collection can happen later.

To keep the result fresh, call `cache.delete(user)` when the score changes or use a new user object for each update.

[Garbage collection and memory leaks](/categories/javascript/garbage-collection-and-memory-leaks)
