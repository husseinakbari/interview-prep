# Design patterns in JavaScript

**Design patterns** describe recurring ways to organize code. In JavaScript, a function, closure, or object is often enough to implement a pattern. In an interview, name the problem first and explain what can change independently after the refactor.

<!-- slide -->

## What problem does each pattern solve?

| Family | Representative patterns |
| --- | --- |
| Creational | A **factory** centralizes how instances are created. |
| Structural | An **adapter** translates an interface. A **decorator** wraps behavior. A **facade** offers a simpler entry point to several operations. |
| Behavioral | A **strategy** selects an algorithm. An **observer** notifies subscribers of changes. |

These are starting points. Identify the variation your feature actually needs before adding an abstraction.

<!-- slide -->

## Factory for component configuration

**Question.** A design system has email and number fields. How can callers create a field with consistent defaults and get a fresh configuration each time?

~~~js
function createField(kind, name) {
  const defaults = {
    email: { type: 'email', autoComplete: 'email' },
    number: { type: 'number', min: 0 },
  }
  if (!Object.hasOwn(defaults, kind)) throw new Error('Unknown field kind')
  return { ...defaults[kind], name }
}

console.log(createField('number', 'quantity'))
~~~

The result is `{ type: 'number', min: 0, name: 'quantity' }`. This simple **factory** keeps creation rules in one place. Callers use the returned configuration.

<!-- slide -->

## Strategy for interchangeable behavior

**Question.** A feed supports sorting newest first or by popularity. How can the feed share the same rendering code?

~~~js
const newest = (a, b) => b.timestamp - a.timestamp
const popular = (a, b) => b.likes - a.likes

function orderPosts(posts, compare) {
  return [...posts].sort(compare)
}

const posts = [
  { id: 'a', timestamp: 2, likes: 1 },
  { id: 'b', timestamp: 1, likes: 5 },
]
console.log(orderPosts(posts, popular).map((post) => post.id))
~~~

The log is `['b', 'a']`. The chosen **comparator** is the **strategy**. Both comparators share the same contract, and `orderPosts` preserves the input array.

<!-- slide -->

## Adapter for an external API

**Question.** A card expects a user with `id` and `name`, but a new endpoint returns `user_id` and `full_name`. Where should that translation happen?

~~~js
function toCardUser({ user_id, full_name }) {
  return { id: String(user_id), name: full_name }
}

console.log(toCardUser({ user_id: 7, full_name: 'Ada Lovelace' }))
~~~

The **adapter** gives the card `{ id: '7', name: 'Ada Lovelace' }`. Put this conversion at the **API boundary** so the card can keep working with its existing model.

<!-- slide -->

## Observer for change notifications

**Question.** A badge needs to update when the cart changes. How can it subscribe while mounted and stop receiving updates on removal?

~~~js
function createCartEvents() {
  const listeners = new Set()
  return {
    subscribe(listener) {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
    publish(count) {
      for (const listener of listeners) listener(count)
    },
  }
}

const cart = createCartEvents()
const unsubscribe = cart.subscribe((count) => console.log(count))
cart.publish(2)
unsubscribe()
cart.publish(3)
~~~

The only log is `2`. The cart knows how to **notify subscribers**. Each subscriber owns its **cleanup**. This example delivers notifications synchronously.

<!-- slide -->

## Decorator for behavior around a call

**Question.** Add a measurement hook around form validation while keeping the validator's input and return value.

~~~js
function withMeasurement(validate, record) {
  return (value) => {
    const start = performance.now()
    try {
      return validate(value)
    } finally {
      record(performance.now() - start)
    }
  }
}

const validate = withMeasurement((value) => value.length > 0, () => {})
console.log(validate('Ada'))
~~~

The result is `true`. The **wrapper** measures a synchronous call and **preserves its result**. An async validator would need a wrapper that awaits completion to measure the full duration.

<!-- slide -->

## How do modules and shared instances fit?

ES modules group private implementation and public exports. A module can expose one **shared instance** within its module environment. That suits intentionally shared services, but **mutable shared state** couples consumers and can complicate testing or request isolation.

**Interview follow-up.** If every checkout needs independent state, create a checkout instance per use. Share the factory so all instances follow the same construction rules.

[Related deck on SOLID principles](/categories/system-design/solid-principles)
