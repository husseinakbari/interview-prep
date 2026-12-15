# Fetch versus Axios

`fetch()` is a **built-in API** that returns a `Response`. Axios is an **HTTP client library** that adds response transforms, instance defaults, and interceptors. Compare how they handle the same request before choosing what your app needs.

<!-- slide -->

## How do their defaults differ?

| Concern | Fetch | Axios |
| --- | --- | --- |
| **HTTP errors** | Resolves for HTTP statuses such as `404`. Check `response.ok`. | Rejects responses outside `2xx` by default. Change this with `validateStatus`. |
| JSON | Serialize request bodies and call `response.json()` to read JSON. | Serializes plain object bodies and typically parses JSON into `response.data`. |
| Shared configuration | Use a wrapper for app-wide defaults or middleware. | Configure instances and interceptors. |
| Cancellation and timeouts | Pass an `AbortSignal`. Use `AbortSignal.timeout()` where supported. | Pass an `AbortSignal` or configure the request's `timeout` option. |

[Using Fetch](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch) · [Axios request settings](https://axios-http.com/docs/req_config)

<!-- slide -->

## Practice sending the same request

**Question.** A POST to `/api/drafts` accepts JSON. A successful response returns the **created draft** as JSON. How do you send the title and handle `201 Created` or `422 Unprocessable Content` with each client?

<!-- slide -->

## Solution with Fetch

~~~js
async function createDraft(title, signal) {
  const response = await fetch('/api/drafts', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title }),
    signal,
  })

  if (!response.ok) throw new Error(`Save failed (${response.status})`)
  return response.json()
}
~~~

For `201`, the function parses the JSON. For `422`, Fetch **resolves with a response** and your status check throws. A failed connection can reject the fetch itself. If an endpoint returns `204`, handle it before calling `response.json()`.

<!-- slide -->

## Solution with Axios

~~~js
import axios from 'axios'

async function createDraft(title, signal) {
  const response = await axios.post('/api/drafts', { title }, { signal })
  return response.data
}
~~~

For `201`, Axios returns the parsed draft in `data`. By default, a `422` **rejects**. A caller can use `axios.isAxiosError(error)` and inspect `error.response?.status`. An Axios error can lack a response when the connection fails. [Axios error handling](https://axios-http.com/docs/handling_errors)

<!-- slide -->

## How do you cancel stale requests?

**Question.** Search starts a new request on each query change. How can you stop waiting for the old request when the query changes again?

~~~js
async function search(query, signal) {
  try {
    const url = '/api/search?' + new URLSearchParams({ q: query })
    const response = await fetch(url, { signal })
    if (!response.ok) throw new Error(`Search failed (${response.status})`)
    return await response.json()
  } catch (error) {
    if (signal.aborted) return null
    throw error
  }
}

const controller = new AbortController()
const pending = search('react', controller.signal)
controller.abort()
console.log(await pending) // null
~~~

Pass the same kind of signal to Axios through its request options. In React, **abort** in the effect's **cleanup** and handle the canceled promise in the request code. Aborting stops the client from waiting. The server may already have started work. [Axios cancellation](https://axios-http.com/docs/cancellation)

<!-- slide -->

## Do cookies and CORS change with the client?

Both clients follow browser **CORS and cookie policies**. For a cross-origin request that needs cookies, set Fetch's `credentials: 'include'` or Axios's `withCredentials: true`. The server must allow the specific origin and credentialed access, and cookie attributes still apply.

If DevTools shows a successful response and the browser blocks script access, inspect the CORS headers on that response. Switching clients leaves the browser policy in effect. [Related deck on CORS](/categories/security/cors-and-browser-security)

<!-- slide -->

## When would you choose one?

Choose Fetch when the app needs straightforward requests, built-in streaming through `response.body`, or a small wrapper you already own. Axios can simplify an app that uses shared client instances, interceptors, and consistent JSON handling.

**Interview follow-up.** If several screens need the same base URL and error logging, centralize that configuration with an **Axios instance** or a **Fetch wrapper**. Keep retry decisions tied to the HTTP method and the API's contract. [Axios interceptors](https://axios-http.com/docs/interceptors) · [Related deck on HTTP](/categories/browser/http-and-network-fundamentals)
