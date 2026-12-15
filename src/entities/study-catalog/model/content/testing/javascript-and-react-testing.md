# Testing JavaScript and React

Write a test for a function, a React interaction, or a full browser flow. Then use techniques like mocks, generated inputs, and accessibility scans to cover specific risks.

<!-- slide -->

## Choose the scope

| Scope | Example |
| --- | --- |
| Unit | A discount function rounds to cents. |
| Integration | Checkout saves an order through the repository. |
| Component | A React form shows an error after an invalid submit. |
| End-to-end | A shopper adds an item and submits an order. |

A test can cover several concerns at once. For example, a component test can also check keyboard accessibility.

<!-- slide -->

## What is the test pyramid?

The test pyramid suggests many fast, focused tests, fewer integration tests, and a small set of end-to-end tests for critical flows. Choose the mix based on where failures are likely and how much they cost.

For checkout, cover rounding with unit tests, validation and API responses with integration tests, and a successful purchase with a browser test.

<!-- slide -->

## Run the examples

- Save the Node example as `examples/node/example.test.mjs` and run `node --test examples/node/example.test.mjs`.
- Install `vitest`. Put each Vitest example in its own test file under `examples/vitest` and run `npx vitest run examples/vitest`.
- React Testing Library examples use `.test.jsx` files and Vitest with `environment: 'jsdom'`. Install `jsdom`, `@testing-library/react`, and `@testing-library/user-event`.
- For Playwright examples, install `@playwright/test`, run `npx playwright install`, and configure `baseURL` for the running app. Run tests with `npx playwright test`.
- Use a current Node 24 LTS release for these examples. Install additional packages as you reach them.

<!-- slide -->

## Unit test with Node

Use Node's built-in runner and strict assertions to test a pure function. The body follows arrange, act, assert.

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

Both runners support the same basic `test` and `expect` pattern. In Jest, import them from `@jest/globals`.

~~~js
import { expect, test } from 'vitest'

const clamp = (n, min, max) => Math.min(max, Math.max(min, n))

test('caps values above the upper limit', () => {
  expect(clamp(12, 0, 10)).toBe(10)
})
~~~

<!-- slide -->

## Table-driven and boundary tests

Use `test.each` for explicit cases. This table covers values below, at, inside, and above the allowed range.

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

Pass a function to `toThrow`. Await promise assertions so the runner observes the outcome.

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

## Integration test

Exercise cooperating pieces together. This checkout uses a real in-memory repository and verifies what was saved.

~~~js
import { expect, test } from 'vitest'

const checkout = (items, orders) => {
  orders.set('order-1', { total: items.reduce((sum, price) => sum + price, 0) })
  return 'order-1'
}

test('checkout stores the order total', () => {
  const orders = new Map()
  const id = checkout([200, 300], orders)
  expect(orders.get(id)).toEqual({ total: 500 })
})
~~~

<!-- slide -->

## Spies, stubs, mocks, and fakes

A stub returns a canned value. A spy records calls. A mock lets the test verify expected interactions. A fake has a working simplified implementation, such as the in-memory repository.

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

Advance the clock to test a timeout, retry, or debounce. Restore real timers after each test that uses them.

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

<!-- slide -->

## Fixtures and setup

A fixture gives a test known starting data. Create a fresh fixture for each test so changes in one test cannot affect another.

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

## React component test

Render the component and query by its accessible role and name. This smoke test checks that the primary control appears.

~~~jsx
import React from 'react'
import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'

function CheckoutButton() {
  return <button type="button">Checkout</button>
}

test('shows the checkout button', () => {
  render(<CheckoutButton />)
  expect(screen.getByRole('button', { name: 'Checkout' })).toBeTruthy()
})
~~~

<!-- slide -->

## React interaction test

Use `user-event` to exercise clicks and typing. Assert the visible result of the action.

~~~jsx
import React, { useState } from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test } from 'vitest'

function Counter() {
  const [count, setCount] = useState(0)
  return <button onClick={() => setCount(count + 1)}>Count {count}</button>
}

test('increments the count', async () => {
  const user = userEvent.setup()
  render(<Counter />)
  await user.click(screen.getByRole('button', { name: 'Count 0' }))
  expect(screen.getByRole('button', { name: 'Count 1' })).toBeTruthy()
})
~~~

<!-- slide -->

## What should a React test assert?

Assert behavior a user or caller can observe. Query controls by accessible role and name, perform the interaction, and check the visible result or a documented callback.

For a counter, click the button and assert that it displays `Count 1`. That assertion still works if you move state from `useState` to `useReducer`.

<!-- slide -->

## React async UI

Use `getBy` for elements present now, `findBy` for elements that appear later, and `queryBy` to assert absence.

~~~jsx
import React, { useState } from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test } from 'vitest'

function SaveButton({ save }) {
  const [status, setStatus] = useState('')
  return (
    <>
      <button onClick={async () => setStatus(await save())}>Save</button>
      <p>{status}</p>
    </>
  )
}

test('confirms when saving finishes', async () => {
  const user = userEvent.setup()
  render(<SaveButton save={async () => 'Saved'} />)
  await user.click(screen.getByRole('button', { name: 'Save' }))
  expect(await screen.findByText('Saved')).toBeTruthy()
})
~~~

<!-- slide -->

## How do you fix a flaky test?

A flaky test sometimes passes and sometimes fails on the same code. Reproduce it, then check for timing assumptions, shared state, random inputs, or live dependencies.

If a test waits 500 ms for “Saved,” use `await screen.findByText('Saved')` to wait for the UI. Give each test fresh data and control the clock or network response when timing matters.

<!-- slide -->

## React hook test

Use `renderHook` for reusable hooks. Wrap direct state updates in `act`. This example tests a hook's public return value.

~~~js
import { useState } from 'react'
import { act, renderHook } from '@testing-library/react'
import { expect, test } from 'vitest'

function useToggle() {
  const [on, setOn] = useState(false)
  return { on, toggle: () => setOn((value) => !value) }
}

test('toggles from off to on', () => {
  const { result } = renderHook(useToggle)
  act(() => result.current.toggle())
  expect(result.current.on).toBe(true)
})
~~~

<!-- slide -->

## Network integration with MSW

Mock Service Worker intercepts the HTTP request while the real client still makes a fetch and parses the response. A React test can use the same handler and assert that the user name appears.

~~~js
import { http, HttpResponse } from 'msw'
import { setupServer } from 'msw/node'
import { expect, test } from 'vitest'

test('loads the user through HTTP', async () => {
  const url = 'https://example.test/api/user'
  const server = setupServer(http.get(url, () => HttpResponse.json({ name: 'Ada' })))
  server.listen({ onUnhandledRequest: 'error' })
  try {
    expect(await (await fetch(url)).json()).toEqual({ name: 'Ada' })
  } finally {
    server.close()
  }
})
~~~

<!-- slide -->

## API and contract tests

An API test sends a request to a running service. A contract test checks the fields the consumer relies on. Here a shared schema checks the response shape. Pact can also verify consumer expectations against the provider.

~~~js
import { expect, test } from '@playwright/test'
import { z } from 'zod'

const user = z.object({ id: z.number(), name: z.string() })

test('GET /api/users/1 returns a user', async ({ request }) => {
  const response = await request.get('/api/users/1')
  expect(response.status()).toBe(200)
  expect(user.safeParse(await response.json()).success).toBe(true)
})
~~~

<!-- slide -->

## End-to-end test with Playwright

Playwright runs a user flow in a real browser. This example assumes the app has a products page and a cart with one seeded product.

~~~js
import { expect, test } from '@playwright/test'

test('adds a product to the cart', async ({ page }) => {
  await page.goto('/products')
  await page.getByRole('button', { name: 'Add to cart' }).click()
  await page.getByRole('link', { name: 'Cart' }).click()
  await expect(page.getByRole('heading', { name: 'Your cart' })).toBeVisible()
  await expect(page.getByText('1 item', { exact: true })).toBeVisible()
})
~~~

<!-- slide -->

## End-to-end test with Cypress

How would you test the checkout confirmation with a predictable API response? Assume the cart contains an item and placing the order sends `POST /api/orders`.

~~~js
it('shows confirmation after checkout', () => {
  cy.intercept('POST', '/api/orders', {
    statusCode: 201,
    body: { id: 'order-1' },
  }).as('createOrder')

  cy.visit('/cart')
  cy.contains('button', 'Place order').click()
  cy.wait('@createOrder')
  cy.contains('Order confirmed').should('be.visible')
})
~~~

The intercept stubs the API. Waiting on its alias ties the test to the request, and Cypress retries the UI assertion until the confirmation appears. Save this under `cypress/e2e/` and run `npx cypress run` with the app running and Cypress `baseUrl` configured.

<!-- slide -->

## React component test with Cypress

Cypress Component Testing mounts React in a real browser. Once Cypress is configured for React, save this as a `.cy.jsx` spec and run `npx cypress run --component`.

~~~jsx
import React from 'react'
import { mount } from 'cypress/react'

it('opens and closes the details panel', () => {
  mount(
    <details>
      <summary>Shipping details</summary>
      <p>Ships tomorrow</p>
    </details>,
  )
  cy.contains('Ships tomorrow').should('not.be.visible')
  cy.contains('Shipping details').click()
  cy.contains('Ships tomorrow').should('be.visible')
})
~~~

<!-- slide -->

## Snapshot test

Store a small, stable result and compare it on later runs. Review diffs before updating the expected snapshot.

~~~js
import { expect, test } from 'vitest'

const label = (count) => count === 1 ? '1 item' : count + ' items'

test('formats a cart label', () => {
  expect(label(2)).toMatchInlineSnapshot(`"2 items"`)
})
~~~

<!-- slide -->

## Visual regression test

Compare screenshots to detect layout and styling changes. Generate and review the baseline in the same browser and OS used for comparisons.

~~~js
import { expect, test } from '@playwright/test'

test('cart layout matches the approved screenshot', async ({ page }) => {
  await page.setViewportSize({ width: 800, height: 600 })
  await page.goto('/cart')
  await expect(page).toHaveScreenshot('cart.png', { animations: 'disabled' })
})
~~~

<!-- slide -->

## Accessibility test

Run an automated scan with axe. Also test keyboard navigation and focus in a browser to cover behavior that static checks can miss.

~~~jsx
import React from 'react'
import { render } from '@testing-library/react'
import { axe } from 'jest-axe'
import { expect, test } from 'vitest'

test('the checkout button has no axe violations', async () => {
  const { container } = render(<button>Checkout</button>)
  const { violations } = await axe(container)
  expect(violations).toHaveLength(0)
})
~~~

<!-- slide -->

## Keyboard and focus test

Verify expected focus and activation with keyboard input. This example assumes the cart has a modal with a close button and restores focus to its opener.

~~~js
import { expect, test } from '@playwright/test'

test('closes the cart dialog with Escape', async ({ page }) => {
  await page.goto('/cart')
  const open = page.getByRole('button', { name: 'Edit cart' })
  await open.focus()
  await page.keyboard.press('Enter')
  await expect(page.getByRole('button', { name: 'Close' })).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(open).toBeFocused()
})
~~~

<!-- slide -->

## Property-based testing

Use fast-check to generate inputs and verify a rule. On failure it tries to find a smaller counterexample.

~~~js
import fc from 'fast-check'
import { expect, test } from 'vitest'

const clamp = (n, min, max) => Math.min(max, Math.max(min, n))

test('clamping keeps integers in range and is idempotent', () => {
  fc.assert(fc.property(fc.integer(), (value) => {
    const result = clamp(value, 0, 10)
    expect(result).toBeGreaterThanOrEqual(0)
    expect(result).toBeLessThanOrEqual(10)
    expect(clamp(result, 0, 10)).toBe(result)
  }))
})
~~~

<!-- slide -->

## Fuzz testing

Generate malformed and varied inputs to probe a parser's error handling. Use `fc.json()` to generate valid JSON for the success path.

~~~js
import fc from 'fast-check'
import { expect, test } from 'vitest'

function parse(text) {
  try { return { ok: true, value: JSON.parse(text) } }
  catch { return { ok: false } }
}

test('rejects generated invalid JSON safely', () => {
  fc.assert(fc.property(fc.string(), (tail) => {
    expect(parse('!' + tail)).toEqual({ ok: false })
  }))
})
~~~

<!-- slide -->

## Regression test

Capture a reproducible bug in a test. Confirm the test fails against the old implementation and passes after the fix.

~~~js
import { expect, test } from 'vitest'

const readQuantity = (quantity) => quantity ?? 1

test('keeps an explicit quantity of zero', () => {
  // The old implementation used quantity || 1.
  expect(readQuantity(0)).toBe(0)
})
~~~

<!-- slide -->

## Coverage and mutation testing

Coverage shows which code ran. Mutation testing changes code and reruns the tests to see whether they catch the change.

~~~js
import { expect, test } from 'vitest'

const canVote = (age) => age >= 18

test('allows an 18-year-old to vote', () => {
  expect(canVote(18)).toBe(true)
})
~~~

This test catches a mutation from `>=` to `>`. Run `npx vitest run --coverage` with a coverage provider, or `npx stryker run` with a configured Stryker project.

<!-- slide -->

## Is 100% coverage enough?

Line coverage counts executed lines. Branch coverage counts which outcomes of decisions ran. Both measure execution. Assertions determine which mistakes the test catches.

`expect(canVote(18)).toBe(true)` executes the whole one-line function. Add `expect(canVote(17)).toBe(false)` to catch an implementation that always returns `true`.

<!-- slide -->

## Performance and load test

k6 can measure latency and errors across repeated requests. This example sets pass criteria for a local test service under light load.

~~~js
import http from 'k6/http'

export const options = {
  vus: 5,
  duration: '10s',
  thresholds: {
    http_req_duration: ['p(95)<300'],
    http_req_failed: ['rate<0.01'],
  },
}

export default function () {
  http.get('http://localhost:3000/api/products')
}
~~~

<!-- slide -->

## Test-driven development

Write a failing test, implement the behavior, and refactor while the test stays green.

~~~js
import { expect, test } from 'vitest'

test('an empty cart costs zero', () => {
  expect(cartTotal([])).toBe(0)
})

function cartTotal(prices) {
  return prices.reduce((sum, price) => sum + price, 0)
}
~~~

<!-- slide -->

## Behavior-driven and acceptance tests

Describe behavior in terms the team can agree on. Cucumber can bind Given, When, and Then steps to JavaScript functions. A Playwright test can automate this same acceptance criterion.

~~~
Scenario: A shopper adds the first item
  Given the cart is empty
  When the shopper adds a notebook
  Then the cart shows one item
~~~

<!-- slide -->

## Manual exploratory testing

Start with a goal, vary the conditions, and record what happens.

- **Goal** — See how the checkout form behaves when saving takes a long time.
- **Explore** — Throttle the network, submit twice, and navigate away while a request is pending.
- **Record** — Note the steps, the observed result, and what you expected. Turn a repeatable defect into a regression test.

<!-- slide -->

## Practice explaining it

A React checkout adds sales tax, calls an order API, and shows a confirmation. Which tests would you write?

- Unit-test rounding and boundary values.
- Test loading, success, and error states with Testing Library and MSW.
- Verify the client and API agree on the response fields.
- Run a browser test for a complete checkout.
