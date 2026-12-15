# JavaScript promises and async/await

**Asynchronous JavaScript** lets an app start an operation, such as a network request, and keep handling other work while it waits. A promise represents the eventual result. Use `async` and `await` to express dependencies between steps and Promise combinators to coordinate several operations.

<!-- slide -->

## What states can a promise be in?

- **Pending.** The operation has yet to produce an outcome.
- **Fulfilled.** It completed with a value, which may be `undefined`.
- **Rejected.** It failed with a reason, usually an `Error`.

A promise is **settled** once fulfilled or rejected, and its outcome stays fixed. Resolving a promise with another pending promise makes it adopt that promise’s eventual outcome. It can remain pending in the meantime.

<!-- slide -->

## How does a promise chain work?

The function passed to `new Promise(executor)` **runs immediately**. Use the constructor to adapt a callback-based API when needed. Promise reactions such as `.then()` handlers run later as microtasks.

Each `.then()` returns a new promise. A returned value fulfills the next step, a returned promise supplies its eventual outcome, and a thrown error rejects the next step. Use `.catch()` to handle rejection and `.finally()` for cleanup after either outcome.

[The event loop](/categories/javascript/javascript-engine-and-call-stack)

<!-- slide -->

## Practice spotting a missing return

Run this in a modern browser or Node.js. What does the **last handler** log? How would you make it log `6`?

~~~js
function loadCount() {
  return Promise.resolve(3)
}

Promise.resolve()
  .then(() => {
    loadCount().then((count) => count * 2)
  })
  .then((count) => console.log(count))
~~~

<!-- slide -->

## Solution for the missing return

The last handler logs `undefined`. The first handler reaches the end of its block **without returning**, so the outer chain fulfills that step with `undefined`.

~~~js
Promise.resolve()
  .then(() => loadCount())
  .then((count) => count * 2)
  .then((count) => console.log(count))
~~~

Using the same `loadCount`, the chain waits for its promise, doubles the resulting `3`, and logs `6`. A rejection from `loadCount` now propagates through the chain.

<!-- slide -->

## What does `await` pause?

An `async` function **always returns a promise**. A returned value becomes its fulfillment value, and an uncaught throw becomes a rejection.

`await` suspends the rest of the current function until the value is available. The caller can keep running, and the continuation runs as a microtask even when the value is already available. If the awaited promise rejects, the `await` expression throws at that point. Use `try` and `catch` inside the function if it can handle the failure.

<!-- slide -->

## Which Promise combinator fits?

| Method | When it settles | Use it when |
| --- | --- | --- |
| `Promise.all` | Fulfills when **all fulfill**, or rejects on the first rejection | Every result is required |
| `Promise.allSettled` | Fulfills after **all settle**, with a record of each outcome | Partial results and failures both matter |
| `Promise.race` | Adopts the **first settlement**, including a rejection | The first outcome decides the result |
| `Promise.any` | Fulfills on the **first success**, or rejects with `AggregateError` when all reject | Any successful source will do |

`all` and `allSettled` keep input order in their result arrays. With an empty input, both fulfill with `[]`, `any` rejects, and `race` stays pending.

<!-- slide -->

## Practice predicting settlement

In a JavaScript module with top-level `await`, a fast **primary request** rejects and a slower backup succeeds. Predict the outcomes of all four combinators.

~~~js
const primary = Promise.reject(new Error('offline'))
const backup = new Promise((resolve) => setTimeout(resolve, 10, 'cached'))
const requests = [primary, backup]

const outcomes = await Promise.allSettled([
  Promise.all(requests),
  Promise.allSettled(requests),
  Promise.race(requests),
  Promise.any(requests),
])
~~~

<!-- slide -->

## Solution for the primary and backup

The outer `allSettled` lets you inspect each combinator in **input order**.

| Combinator | Outcome |
| --- | --- |
| `all` | Rejects with `Error('offline')` |
| `allSettled` | Fulfills with a rejected record for the primary and a fulfilled record with value `'cached'` for the backup |
| `race` | Rejects with `Error('offline')` |
| `any` | Fulfills with `'cached'` |

The primary settles first, so that rejection decides the result of `all` and `race`. The backup keeps running. Settling a combinator leaves its input operations running unless the caller cancels them separately.

<!-- slide -->

## Practice starting independent requests

A dashboard needs a **user profile** and **public announcements**. Both request functions can start immediately, and each starts when called. How would you load both with overlapping wait times? What would change if announcements were optional?

<!-- slide -->

## Solution for the dashboard

~~~js
async function loadDashboard() {
  const [profile, announcements] = await Promise.all([
    loadProfile(),
    loadAnnouncements(),
  ])
  return { profile, announcements }
}
~~~

With promise-returning request functions in scope, both calls happen before the `await`. The result associates each value with its **input position**, whichever request finishes first. If announcements are optional, use `allSettled` or handle their rejection with a fallback. If the second request needs the profile ID, await the profile first.

<!-- slide -->

## How do request failures and timeouts surface?

`fetch()` can fulfill with an **HTTP error** such as a `404`. Check `response.ok` and throw if the caller should handle that response as a rejection.

Racing a fetch against a timeout promise can settle the wrapper first while the request continues. To have the timeout abort the fetch, pass an abort signal such as `fetch(url, { signal: AbortSignal.timeout(3000) })` in a runtime that supports it.

[MDN Promise reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise) · [MDN async function reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function)
