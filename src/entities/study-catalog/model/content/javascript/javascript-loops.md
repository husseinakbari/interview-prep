# JavaScript loops and iteration

JavaScript can repeat a block, **enumerate object properties**, or **consume values** from a sequence. Choose the loop based on what you need to visit, when you need to stop, and whether values arrive asynchronously.

<!-- slide -->

## When do you use the basic loop statements?

| Statement | When to use it |
| --- | --- |
| `for` | You need an **index**, a custom step, or a counter with a clear start and end. |
| `while` | You keep working while a condition holds. The body may run zero times. |
| `do...while` | You attempt the work once before testing whether to repeat it. |

`break` exits the loop. `continue` skips the remainder of the current iteration.

<!-- slide -->

## What does `for...in` visit?

`for...in` visits **enumerable string property names** on an object, including inherited ones. Array indices appear as strings, and extra enumerable properties can appear too.

For an object's own enumerable string keys, use `Object.keys(object)`. Use `Object.values(object)` for values or `Object.entries(object)` for key-value pairs. When filtering inside `for...in`, use `Object.hasOwn(object, key)` to check ownership.

<!-- slide -->

## What does `for...of` visit?

`for...of` consumes values from an **iterable** through its `Symbol.iterator` method. Arrays yield elements, strings yield Unicode code points, sets yield members, and maps yield `[key, value]` pairs.

A plain object needs an iterable such as `Object.entries(object)`. Use `array.entries()` when you need the index and value in the same loop. Breaking early closes the iterator when it provides a `return()` method, which lets generators run cleanup in a `finally` block.

<!-- slide -->

## Practice predicting keys and values

What does each log show? The second array slot is a **hole**.

~~~js
const items = ['A', , 'C']
items.note = 'draft'
const keys = []
const values = []

for (const key in items) keys.push(key)
for (const value of items) values.push(value)

console.log(keys)
console.log(values)
~~~

<!-- slide -->

## Solution for keys and values

Assuming the standard array prototype, the output is equivalent to:

~~~js
['0', '2', 'note']
['A', undefined, 'C']
~~~

`for...in` sees the two **assigned indices** and the enumerable `note` property. The array iterator visits **every position** up to its length, so the hole produces `undefined`. It ignores the extra named property.

<!-- slide -->

## When do array methods fit better?

| Method | Use it to |
| --- | --- |
| `forEach` | Perform an action for each present element. |
| `map` or `filter` | Build an array of transformed values or matching elements. |
| `find`, `some`, or `every` | Stop as soon as the answer is known. |
| `reduce` | Accumulate a single result, such as a total. |

`forEach` has **no normal early exit** and **ignores promises** returned by the callback. Use `for...of` with `await` for one-at-a-time work, or `Promise.all(items.map(work))` when independent async operations can run together.

<!-- slide -->

## What is `for await...of` for?

`for await...of` consumes an **async iterable**, awaiting each next result before running the body. It fits streams, paginated results exposed through an async generator, or any source that produces items over time. It can also consume synchronous iterables and unwrap promised values they yield.

An array of promises may already have started its work when the loop begins. To start operations one at a time, invoke and await each operation inside a `for...of` loop.

<!-- slide -->

## Practice consuming an async sequence

Assume a JavaScript module with top-level `await`. What gets logged if the consumer only needs the **first page**?

~~~js
async function* pages() {
  for (const page of [1, 2, 3]) {
    console.log('load', page)
    yield await Promise.resolve(page)
  }
}

for await (const page of pages()) {
  console.log('show', page)
  break
}
~~~

<!-- slide -->

## Solution for the async sequence

The logs are `load 1` followed by `show 1`. The async generator runs **on demand**. The consumer waits for the first value, then `break` closes the iterator before the generator reaches page 2.

In an API client, put each page fetch before its corresponding `yield` to preserve this behavior. If the code starts every fetch up front, leaving the loop early does not cancel requests that have already started.

<!-- slide -->

## What do modern iterator helpers add?

ES2025 **iterator helpers** such as `map`, `filter`, and `take` let you process a synchronous iterator lazily. Methods such as `toArray` consume it. This lets you stop after the results you need and avoid intermediate arrays.

~~~js
const ids = new Set([1, 2, 3, 4])
const result = ids.values().filter((id) => id % 2 === 0).take(1).toArray()
console.log(result) // [2]
~~~

Run this in a runtime with iterator helpers, such as Node.js 24. The filter examines `1` and `2`, then `take(1)` ends the sequence after the first match.

[MDN loops and iteration](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Loops_and_iteration) · [MDN Iterator](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator)
