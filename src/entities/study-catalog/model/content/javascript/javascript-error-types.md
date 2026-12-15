# JavaScript error types

JavaScript errors describe why an operation failed. Reading the **error type**, message, and stack helps you trace failures such as a missing variable, invalid JSON, or a rejected promise.

<!-- slide -->

## What causes the common errors?

| Type | Cause | Example |
| --- | --- | --- |
| `SyntaxError` | Input breaks a grammar rule | `JSON.parse('{')` |
| `ReferenceError` | A binding is missing or uninitialized | Reading a `let` binding before its declaration executes |
| `TypeError` | An operation cannot use the supplied value | Reading a property of `null` |
| `RangeError` | A value falls outside the supported range | `new Array(-1)` |

A syntax error in a script **stops that script from starting**. An API such as `JSON.parse` can throw a `SyntaxError` **during execution**, so the caller can catch it.

<!-- slide -->

## What other error types might you see?

- **`Error`** is the base class. Use an instance or a domain-specific subclass when reporting an application failure.
- **`URIError`** can come from decoding a malformed URI sequence, such as `decodeURIComponent('%')`.
- **`AggregateError`** holds several failures in its `errors` array. `Promise.any` rejects with it when every input promise rejects.
- **`EvalError`** remains available for compatibility. Current JavaScript engines do not generate it for calls to `eval`.

Web APIs can also reject with a `DOMException`. For example, aborting a pending `fetch` with the default abort reason produces an error named `AbortError`.

<!-- slide -->

## Predict the error types

Run this in a modern JavaScript runtime. Which error name does the **catch block** log for each callback?

~~~js
const operations = [
  () => JSON.parse('{'),
  () => {
    const count = count + 1
    return count
  },
  () => null.name,
  () => new Array(-1),
]

for (const run of operations) {
  try {
    run()
  } catch (error) {
    console.log(error.name)
  }
}
~~~

<!-- slide -->

## Solution for the four exceptions

1. **`SyntaxError`** occurs when the JSON parser reaches the end of an unfinished object.
2. **`ReferenceError`** occurs when the initializer reads `count` while that binding is still in the temporal dead zone.
3. **`TypeError`** occurs because `null` cannot be used for property access.
4. **`RangeError`** occurs because a negative length is outside the array constructor’s supported range.

<!-- slide -->

## How should you handle an error?

Catch specific failures **where you can recover**, such as offering a fallback for invalid saved JSON. Use `instanceof SyntaxError` when you control the error’s realm. Across windows or iframes, constructors can differ. Use a documented error name or code when the API provides one.

Rethrow unexpected errors. When adding context, keep the original error with `new Error('Could not load preferences', { cause: error })`. Read the stack for the call path. JavaScript permits throwing any value, so a catch handler should account for values without a `message` property.

<!-- slide -->

## Practice catching a rejected promise

In a modern browser or Node.js, which call logs an error name from the **local catch**? Try `read(false)` and `read(true)` independently. What does the caller receive in each case?

~~~js
async function load() {
  throw new TypeError('Invalid response')
}

async function read(waitForResult) {
  try {
    if (waitForResult) return await load()
    return load()
  } catch (error) {
    console.log(error.name)
  }
}
~~~

<!-- slide -->

## Solution for the rejected promise

`read(true)` logs **TypeError** and fulfills with `undefined`. The `await` turns the rejection into an exception while execution is inside the local `try` block.

`read(false)` returns a promise that rejects with the same error. Its local catch never runs. Handle that rejection with the caller’s `try` around `await read(false)` or with `read(false).catch(handler)`.

[MDN Error reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error) · [The event loop](/categories/javascript/javascript-engine-and-call-stack) · [JavaScript scope](/categories/javascript/javascript-scope)
