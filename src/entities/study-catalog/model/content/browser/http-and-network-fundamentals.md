# Web networking, HTTP methods, and status codes

When the browser calls an API, it uses the **URL** to find the server and **HTTP** to describe the operation. HTTP methods express intent. Status codes and headers tell the client what happened and how it can respond.

<!-- slide -->

## What happens before the first response byte?

1. If the browser needs a new connection, **DNS** resolves the hostname to an address.
2. **HTTPS** usually uses TCP with TLS for HTTP/1.1 or HTTP/2. HTTP/3 uses QUIC over UDP with TLS built in.
3. The browser sends the HTTP request. The server processes it and returns response headers and an optional body.

An existing connection or a cached response can skip earlier work. In DevTools, compare DNS and connection timing, time to first byte, and content download time before deciding what made a request slow.

<!-- slide -->

## What is in a request and response?

An HTTP request includes a **method**, a target, and **headers**. Some methods also carry a body. The response includes a status, headers, and a body when the protocol permits one.

| Field | Example and purpose |
| --- | --- |
| Path and query | `/api/items?limit=10` selects a resource and supplies options. |
| `Content-Type` | `application/json` describes the body being sent. |
| `Accept` | `application/json` asks for a particular response format. |
| `Location` | Identifies a redirect target or a newly created resource, depending on the status. |

<!-- slide -->

## When do you use GET, POST, PUT, or PATCH?

| Method | Intended use | Idempotent by definition? |
| --- | --- | --- |
| `GET` | Read a representation | Yes |
| `POST` | Submit data for processing, often to create a resource | No |
| `PUT` | Create or replace the representation at a known URL | Yes |
| `PATCH` | Apply a partial modification | Depends on the operation |
| `DELETE` | Remove the resource's association with the URL | Yes |

`HEAD` requests response headers without the body. `OPTIONS` asks about communication options and is the method browsers use for **CORS preflights**. [HTTP methods](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods) · [Related deck on CORS](/categories/security/cors-and-browser-security)

<!-- slide -->

## Practice choosing a method

**Question.** How would you create a checkout draft, rename it, and replace it with a complete draft when its ID is already known?

**Solution.** In an API that exposes these operations, send `POST /drafts` to create a draft with a **server-generated ID**. Send `PATCH /drafts/42` with the title change. Send `PUT /drafts/42` with the complete representation when you want to replace it.

The API defines the exact request format. A PATCH that sets a title to a fixed value can be idempotent. A PATCH that increments a counter changes the result on each application.

<!-- slide -->

## What makes a method safe or idempotent?

A **safe** method requests a read-only operation. `GET`, `HEAD`, and `OPTIONS` are safe even though a server can record access logs.

An **idempotent** operation has the same intended effect whether you apply it once or repeat it. A repeated `DELETE` can return `204` and then `404` while the resource stays absent.

**Interview follow-up.** If an order POST times out, the server may already have processed it. Retrying with the same idempotency key is appropriate when the API documents that contract.

<!-- slide -->

## How do you read 1xx, 2xx, and 3xx?

| Code | What it tells you |
| --- | --- |
| `1xx` | An informational response while the exchange is in progress. |
| `200` / `201` | Success. A `201` reports creation and can include a `Location` header. |
| `202` / `204` | Accepted for later processing, or completed with no response body. |
| `301` / `302` | Permanent or temporary redirect. Clients may change a POST to GET. |
| `307` / `308` | Temporary or permanent redirect that **preserves the method**. |
| `304` | A conditional request can **reuse the cached representation**. |

<!-- slide -->

## How do you read 4xx and 5xx?

| Code | What to check |
| --- | --- |
| `400` / `422` | The request is invalid, or the server understood the content but could not process its instructions. |
| `401` / `403` | Valid authentication credentials are required, or the server refuses access. |
| `404` / `409` | The resource is unavailable, or the request conflicts with its current state. |
| `429` | Too many requests. Check `Retry-After` if the server sends it. |
| `500` / `503` | An unexpected server failure, or **temporary service unavailability**. |
| `502` / `504` | A gateway received an **invalid upstream response**, or the upstream response timed out. |

[HTTP status reference](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status)

<!-- slide -->

## Practice handling an empty response

**Question.** The server deletes the draft and returns `204 No Content`. What should the UI do?

~~~http
HTTP/1.1 204 No Content
~~~

**Solution.** Treat the deletion as successful and remove the draft from the UI. **Skip JSON parsing** because the response has no body. A gateway response with status `504` would take the error path, while a connection failure can leave the client with no HTTP status at all.

[Related deck on Fetch and Axios](/categories/browser/fetch-vs-axios) · [Related deck on web caching](/categories/browser/web-cache-strategies)
