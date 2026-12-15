# Integration, API contracts, and load tests

Follow an order from an **in-memory repository** to an **HTTP service**. Decide when to simulate a dependency and when to exercise a running server.

<!-- slide -->

## Integration test

Exercise **cooperating pieces** together. This checkout uses a real in-memory repository and verifies what was saved.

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

## Network integration with MSW

Mock Service Worker **intercepts the HTTP request** while the real client still makes a fetch and parses the response. A React test can use the same handler and assert that the user name appears.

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

An **API test** sends a request to a running service. A **contract test** checks the fields the consumer relies on. Here a shared schema checks the response shape. Pact can also verify consumer expectations against the provider.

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

## Performance and load test

k6 can measure **latency and errors** across repeated requests. This example sets pass criteria for a local test service under light load.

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
