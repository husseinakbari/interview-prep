# React components and hooks

Test **visible behavior**, wait for **asynchronous changes**, and isolate a reusable hook.

React Testing Library examples use `.test.jsx` files and Vitest with `environment: 'jsdom'`. Install `jsdom`, `@testing-library/react`, and `@testing-library/user-event`.

<!-- slide -->

## React component test

Render the component and query by its **accessible role and name**. This smoke test checks that the primary control appears.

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

Use `user-event` to exercise clicks and typing. Assert the **visible result** of the action.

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

Assert behavior a **user or caller can observe**. Query controls by accessible role and name, perform the interaction, and check the visible result or a documented callback.

For a counter, click the button and assert that it displays `Count 1`. That assertion still works if you move state from `useState` to `useReducer`.

<!-- slide -->

## React async UI

Use `getBy` for elements **present now**, `findBy` for elements that **appear later**, and `queryBy` to assert absence.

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

A **flaky test** sometimes passes and sometimes fails on the same code. Reproduce it, then check for timing assumptions, shared state, random inputs, or live dependencies.

If a test waits 500 ms for “Saved,” use `await screen.findByText('Saved')` to wait for the UI. Give each test fresh data and control the clock or network response when timing matters.

<!-- slide -->

## React hook test

Use `renderHook` for reusable hooks. Wrap **direct state updates** in `act`. This example tests a hook's public return value.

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

## React component test with Cypress

Cypress Component Testing mounts React in a **real browser**. Once Cypress is configured for React, save this as a `.cy.jsx` spec and run `npx cypress run --component`.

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
