# SOLID principles in JavaScript

SOLID describes **five design principles** for code that can change safely. In JavaScript, these principles apply to modules, functions, and object contracts as well as classes.

<!-- slide -->

## What does SOLID stand for?

| Principle | Interview question |
| --- | --- |
| **S**ingle Responsibility | Which changes should this module own? |
| **O**pen/Closed | Where can we add a new variant without rewriting the existing policy? |
| **L**iskov Substitution | Can the caller use another implementation with the same guarantees? |
| **I**nterface Segregation | Which capabilities does this caller actually need? |
| **D**ependency Inversion | Who defines the contract for an external dependency? |

<!-- slide -->

## S — Single Responsibility

**Question.** A checkout component **calculates the total** and **formats the result** as currency. The pricing rules and localization change independently. Where should each decision live?

~~~js
const totalCents = (prices) => prices.reduce((sum, price) => sum + price, 0)

function formatPrice(cents, locale, currency) {
  return new Intl.NumberFormat(locale, { style: 'currency', currency })
    .format(cents / 100)
}

console.log(formatPrice(totalCents([200, 300]), 'en-US', 'USD'))
~~~

The result is `$5.00`. Pricing and display each have a separate reason to change. The checkout UI can compose the two functions.

<!-- slide -->

## O — Open/Closed

**Question.** A shipping calculation gains new plans frequently. How can you add an express price without editing the quote calculation each time?

~~~js
const standard = () => 500
const express = () => 1200

function quote(subtotal, shippingPrice) {
  return subtotal + shippingPrice(subtotal)
}

console.log(quote(2500, standard), quote(2500, express))
~~~

The quotes are `3000` and `3700` cents. The selected **shipping policy** enters through a function. Adding another policy extends the supported options while keeping the quote calculation intact.

<!-- slide -->

## L — Liskov Substitution

**Question.** A search result renderer accepts a loader and awaits an array of names. A replacement loader returns `{ items: [...] }`. What contract must it preserve?

~~~js
async function renderNames(loadNames) {
  return (await loadNames()).join(', ')
}

const cached = async () => ['Ada', 'Lin']
const fromApi = async () => ({ items: ['Ada', 'Lin'] })
const adapted = async () => (await fromApi()).items

console.log(await renderNames(cached))
console.log(await renderNames(adapted))
~~~

Both print `Ada, Lin`. The caller expects the loader to fulfill with an array. Matching a method name or signature is only part of the contract. Substitutes must also honor expectations about **results, failures, and side effects**.

<!-- slide -->

## I — Interface Segregation

**Question.** A **read-only** profile badge receives a repository with read, write, and delete methods. What does its dependency need to expose?

~~~js
async function greeting(readProfile, id) {
  const { name } = await readProfile(id)
  return `Hello, ${name}`
}

const readProfile = async (id) => ({ id, name: 'Ada' })
console.log(await greeting(readProfile, 'user-1'))
~~~

The result is `Hello, Ada`. The badge's dependency is the read operation it uses. An editor or admin feature can request the additional capabilities it needs.

<!-- slide -->

## D — Dependency Inversion

**Question.** A draft-saving feature writes directly to browser storage. How could its save policy work with local storage or a test double?

~~~js
function saveDraft(draft, store) {
  if (!draft.title.trim()) throw new Error('A title is required')
  store.write(draft.id, draft)
}

const saved = new Map()
const memoryStore = { write: (id, draft) => saved.set(id, draft) }
saveDraft({ id: 'a', title: 'Notes' }, memoryStore)
console.log(saved.get('a').title)
~~~

It logs `Notes`. The feature defines the `write(id, draft)` contract it needs. A browser adapter can implement that contract with storage. The caller supplies the adapter through **dependency injection**.

<!-- slide -->

## Which principle explains the change?

**Question.** A widget changes analytics providers. Its event names and payload should stay consistent. How would you describe the refactor in an interview?

**Solution.** Let the widget depend on its own `track(event, payload)` contract. Supply a **provider adapter** at the app boundary. Dependency Inversion explains who owns the contract. The Adapter pattern explains how the provider's interface is translated. Verify the event with an in-memory implementation in tests.

[Related deck on design patterns](/categories/system-design/javascript-design-patterns)
