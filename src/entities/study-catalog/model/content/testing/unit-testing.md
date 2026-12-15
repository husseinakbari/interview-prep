# Unit tests and test doubles

Test a pure function, cover **boundary cases**, and control time with a **fake clock**.

<!-- slide -->

## Run the examples

- Save the **Node example** as `examples/node/example.test.mjs` and run `node --test examples/node/example.test.mjs`.
- Install `vitest`. Put each **Vitest example** in its own test file under `examples/vitest` and run `npx vitest run examples/vitest`.

<!-- slide -->

## Unit test with Node

Use Node's built-in runner and **strict assertions** to test a pure function. The body follows arrange, act, assert.

~~~js
import assert from 'node:assert/strict'
import test from 'node:test'

const withTax = (cents) => Math.round(cents * 1.08)

test('adds 8% tax and rounds to cents', () => {
  const price = 199
  const total = withTax(price)
  assert.equal(total, 215)
})
~~~

<!-- slide -->

## Unit test with Vitest or Jest

Both runners support the same basic **`test` and `expect` pattern**. In Jest, import them from `@jest/globals`.

~~~js
import { expect, test } from 'vitest'

const clamp = (n, min, max) => Math.min(max, Math.max(min, n))

test('caps values above the upper limit', () => {
  expect(clamp(12, 0, 10)).toBe(10)
})
~~~

<!-- slide -->

## Table-driven and boundary tests

Use `test.each` for **explicit cases**. This table covers values below, at, inside, and above the allowed range.

~~~js
import { expect, test } from 'vitest'

const clamp = (n, min, max) => Math.min(max, Math.max(min, n))

test.each([[-1, 0], [0, 0], [5, 5], [10, 10], [11, 10]])(
  'clamps %i to %i',
  (input, expected) => expect(clamp(input, 0, 10)).toBe(expected),
)
~~~

<!-- slide -->

## Thrown errors and async results

Pass a function to `toThrow`. **Await promise assertions** so the runner observes the outcome.

~~~js
import { expect, test } from 'vitest'

function requireName(name) {
  if (!name.trim()) throw new Error('Name required')
  return name.trim()
}

test('handles valid and invalid names', async () => {
  expect(() => requireName(' ')).toThrow('Name required')
  await expect(Promise.resolve(' Ada ').then(requireName)).resolves.toBe('Ada')
  await expect(Promise.resolve(' ').then(requireName)).rejects.toThrow('Name required')
})
~~~

<!-- slide -->

## Fixtures and setup

A fixture gives a test known starting data. Create a **fresh fixture** for each test so changes in one test cannot affect another.

~~~js
import { beforeEach, expect, test } from 'vitest'

let cart
beforeEach(() => {
  cart = [{ name: 'Notebook', quantity: 1 }]
})

test('removing the only item empties the cart', () => {
  cart.pop()
  expect(cart).toHaveLength(0)
})
~~~

<!-- slide -->

## Spies, stubs, mocks, and fakes

A **stub** returns a canned value. A **spy** records calls. A **mock** lets the test verify expected interactions. A fake has a working simplified implementation, such as the in-memory repository.

~~~js
import { expect, test, vi } from 'vitest'

test('reports the saved order', () => {
  const save = vi.fn().mockReturnValue('order-1')
  const notify = vi.fn()
  const placeOrder = (order) => notify(save(order))

  placeOrder({ total: 500 })
  expect(save).toHaveBeenCalledWith({ total: 500 })
  expect(notify).toHaveBeenCalledWith('order-1')
})
~~~

<!-- slide -->

## Fake timers

Advance the clock to test a timeout, retry, or debounce. **Restore real timers** after each test that uses them.

~~~js
import { afterEach, expect, test, vi } from 'vitest'

afterEach(() => vi.useRealTimers())

test('saves after the delay', () => {
  vi.useFakeTimers()
  const save = vi.fn()
  setTimeout(save, 300)

  vi.advanceTimersByTime(299)
  expect(save).toHaveBeenCalledTimes(0)
  vi.advanceTimersByTime(1)
  expect(save).toHaveBeenCalledTimes(1)
})
~~~
