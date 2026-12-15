# Browser flows and accessibility

Exercise checkout in **Playwright** and **Cypress**. Verify the layout, keyboard navigation, and focus after a dialog closes.

For Playwright examples, install `@playwright/test`, run `npx playwright install`, and configure `baseURL` for the running app. Run tests with `npx playwright test`.

<!-- slide -->

## End-to-end test with Playwright

Playwright runs a user flow in a **real browser**. This example assumes the app has a products page and a cart with one seeded product.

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

How would you test the checkout confirmation with a **predictable API response**? Assume the cart contains an item and placing the order sends `POST /api/orders`.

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

## Visual regression test

**Compare screenshots** to detect layout and styling changes. Generate and review the baseline in the same browser and OS used for comparisons.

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

Run an **automated scan** with axe. Also test **keyboard navigation** and focus in a browser to cover behavior that static checks can miss.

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

Verify expected **focus and activation** with keyboard input. This example assumes the cart has a modal with a close button and restores focus to its opener.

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
