# Test strategy for a React checkout

Choose the **smallest test** that catches each failure. Start with a checkout flow and decide what to automate and what to explore by hand.

<!-- slide -->

## Choose the scope

| Scope | Example |
| --- | --- |
| **Unit** | A discount function rounds to cents. |
| **Integration** | Checkout saves an order through the repository. |
| **Component** | A React form shows an error after an invalid submit. |
| **End-to-end** | A shopper adds an item and submits an order. |

A test can cover several concerns at once. For example, a component test can also check keyboard accessibility.

<!-- slide -->

## What is the test pyramid?

The **test pyramid** suggests many fast, focused tests, fewer integration tests, and a small set of end-to-end tests for critical flows. Choose the mix based on where failures are likely and how much they cost.

For checkout, cover rounding with unit tests, validation and API responses with integration tests, and a successful purchase with a browser test.

<!-- slide -->

## Test-driven development

Write a **failing test**, implement the behavior, and **refactor** while the test stays green.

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

Describe behavior in terms the team can agree on. Cucumber can bind **Given, When, and Then** steps to JavaScript functions. A Playwright test can automate this same acceptance criterion.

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

A React checkout adds sales tax, calls an **order API**, and shows a confirmation. Which tests would you write?

- Unit-test rounding and boundary values.
- Test loading, success, and error states with Testing Library and MSW.
- Verify the client and API agree on the response fields.
- Run a browser test for a complete checkout.

<!-- slide -->

## Choose a practice session

- [Unit tests and test doubles](/categories/testing/unit-testing)
- [Integration, API contracts, and load tests](/categories/testing/integration-testing)
- [React components and hooks](/categories/testing/react-testing)
- [Browser flows and accessibility](/categories/testing/browser-testing)
- [Regression tests and coverage](/categories/testing/test-quality)
