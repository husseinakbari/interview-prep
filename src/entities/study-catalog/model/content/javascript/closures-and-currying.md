# JavaScript closures and currying

A **closure** gives a function access to the **bindings** in the scope where it was created. Frontend code uses closures to keep private state, configure callbacks, and build functions that remember arguments supplied earlier.

Currying rewrites a multi-argument function as a chain of one-argument functions. Each step can use a closure to retain the argument from the previous call.

<!-- slide -->

## What does a closure retain?

A closure can read the **current value** of a captured binding after the outer function returns. Several functions created in the same call can share a binding. Calling the outer function again creates new bindings for that call.

This makes a factory useful when each instance needs its own state. For example, each search field can have its own debounced handler and timer.

<!-- slide -->

## Practice predicting shared and private state

What does each line print in a JavaScript console?

~~~js
function createCounter() {
  let count = 0
  return {
    increment: () => ++count,
    read: () => count,
  }
}

const first = createCounter()
const second = createCounter()

console.log(first.read(), first.increment(), first.read())
console.log(second.read(), second.increment(), first.read())
~~~

<!-- slide -->

## Solution for the two counters

The first log prints `0 1 1`. The two methods created during the first factory call share its `count` binding. The read after the increment sees the new value.

The second log prints `0 1 1`. The second counter starts at zero and increments its own binding. The first counter still holds one. Each factory call creates a **separate lexical environment**.

<!-- slide -->

## How do currying and partial application relate?

For a function `f(a, b, c)`, **currying** gives it the call shape `curried(a)(b)(c)`. Evaluating `curried(a)` returns a function that will accept the next argument.

Partial application fixes some arguments to create a function that accepts the remainder. For example, `const withA = (b, c) => f(a, b, c)` captures `a` and keeps a two-argument call shape. Calling `curried(a)` also gives you a partially applied function.

<!-- slide -->

## Practice configuring a reusable predicate

An admin screen filters tickets by field and expected value. Write a **curried predicate** with the call shape `matches(field)(expected)(ticket)`. Reuse the field configuration to build filters for open and closed tickets. Predict the IDs returned by each filter.

~~~js
const tickets = [
  { id: 1, status: 'open' },
  { id: 2, status: 'closed' },
  { id: 3, status: 'open' },
]
~~~

<!-- slide -->

## Solution for filtering tickets

Run this in the same JavaScript scope as `tickets`.

~~~js
const matches = (field) => (expected) => (ticket) => ticket[field] === expected

const byStatus = matches('status')
const isOpen = byStatus('open')
const isClosed = byStatus('closed')

console.log(tickets.filter(isOpen).map((ticket) => ticket.id)) // [1, 3]
console.log(tickets.filter(isClosed).map((ticket) => ticket.id)) // [2]
~~~

Both predicates retain `field = 'status'`. The two calls to `byStatus` create separate `expected` bindings. Each predicate then accepts **one ticket at a time** from `filter`.

<!-- slide -->

## When is a curried function worth using?

Currying fits when different parts of the code know **different arguments**. A filter builder can choose a field at setup, choose a value when the user changes a control, then test individual records when the list is rendered. Place stable configuration first and the value you process repeatedly last.

If the caller has all the inputs at once, a direct call such as `matchesField(ticket, field, expected)` keeps the invocation in one step. Use a closure-based factory when it gives callers a reusable function or private state they need.

[MDN closures guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures)
