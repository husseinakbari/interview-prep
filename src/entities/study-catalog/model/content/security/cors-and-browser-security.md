# CORS, HTTPS, and browser security

The browser uses **origins** to isolate sites, **CORS** to permit selected cross-origin reads, and **TLS** to protect HTTPS connections. In an interview, explain which layer is making the decision and what the server still needs to enforce.

<!-- slide -->

## What makes a request same-origin?

An origin consists of the **scheme, hostname, and effective port**. Paths, query strings, and fragments can change without changing the origin.

**Question.** A page is open at `https://app.example.test/products`. Which URLs share its origin?

| Request URL | Same origin? |
| --- | --- |
| `https://app.example.test:443/api/items` | Yes. 443 is the default HTTPS port. |
| `https://api.example.test/items` | No. The hostname differs. |
| `https://app.example.test:8443/items` | No. The port differs. |
| `http://app.example.test/items` | No. The scheme differs. |

Same-site cookie rules use a different boundary. Two HTTPS subdomains of `example.test` are typically same-site and still cross-origin. [Same-origin policy](https://developer.mozilla.org/en-US/docs/Web/Security/Same-origin_policy) · [Site glossary](https://developer.mozilla.org/en-US/docs/Glossary/Site)

<!-- slide -->

## What does the same-origin policy protect?

It restricts a document or script's access to resources from **other origins**. For example, a page can embed a permitted cross-origin iframe while the browser restricts access to that iframe's DOM.

Some cross-origin requests can reach a server even when the browser keeps the response unreadable to the calling JavaScript. For this reason, servers still need authorization and CSRF protection for state-changing endpoints. [Same-origin policy](https://developer.mozilla.org/en-US/docs/Web/Security/Same-origin_policy)

<!-- slide -->

## What does CORS permit?

**Cross-Origin Resource Sharing** lets a server tell the browser which other origins may read a response. The browser sends the calling page's origin in `Origin` for cross-origin CORS requests and checks the response's `Access-Control-Allow-Origin`.

A same-origin `fetch('/api/items')` needs no CORS permission. A fetch to another origin needs the remote server's permission. Treat `Origin` as request metadata and authenticate users using the application's normal credentials. [CORS guide](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS)

<!-- slide -->

## Predict a cross-origin request

**Question.** A page at `https://app.example.test` sends this request. What does the browser **send first** when it has no cached preflight result?

~~~js
await fetch('https://api.example.test/preferences', {
  method: 'PUT',
  credentials: 'include',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ theme: 'dark' }),
})
~~~

<!-- slide -->

## Solution for the preflight

The browser sends an `OPTIONS` request first. Its headers describe the origin, the planned `PUT` method, and the `content-type` header. The API can approve it with a successful response such as this one.

~~~http
HTTP/1.1 204 No Content
Access-Control-Allow-Origin: https://app.example.test
Access-Control-Allow-Methods: PUT
Access-Control-Allow-Headers: Content-Type
Access-Control-Allow-Credentials: true
~~~

After approval, the browser can send the `PUT`. The actual response also needs the matching origin and credentials headers for JavaScript to read it. Without **preflight approval**, the browser skips the `PUT`. [Preflight request](https://developer.mozilla.org/en-US/docs/Glossary/Preflight_request)

<!-- slide -->

## What changes with cookies?

For cross-origin fetches that **include cookies**, use `credentials: 'include'`. The server must return the exact allowed origin and `Access-Control-Allow-Credentials: true` to share a credentialed response. A wildcard origin works only for requests without credentials.

Cookie attributes and browser privacy settings still govern whether cookies are actually sent. If an API chooses an allowed origin dynamically from a trusted list, include `Vary: Origin` so HTTP caches distinguish those responses. [CORS and credentials](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS#requests_with_credentials)

<!-- slide -->

## Why does a GET reach the server but fail in JavaScript?

**Question.** The server logs a successful cross-origin `GET` and DevTools shows a response. The browser reports a CORS error. What do you check?

**Solution.** An ordinary cross-origin `GET` with only **CORS-safelisted headers** may go out without a preflight. Check `Access-Control-Allow-Origin` on the actual response. If the browser rejects it, JavaScript cannot read the response even though the server handled the request. Using `mode: 'no-cors'` leaves JavaScript with an opaque response on a cross-origin request. [Fetch request mode](https://developer.mozilla.org/en-US/docs/Web/API/Request/mode)

<!-- slide -->

## What do SSL, TLS, and HTTPS mean?

SSL is the historical name. Modern HTTPS uses **TLS** to encrypt traffic in transit, protect its integrity, and authenticate the server. The browser checks that the certificate is valid for the hostname and chains to a trusted authority.

**Question.** Both the page and its API use HTTPS. Can JavaScript read responses from a different origin automatically?

**Solution.** The TLS connection protects each request in transit. The browser still checks the API's CORS response independently. [TLS guide](https://developer.mozilla.org/en-US/docs/Web/Security/Transport_Layer_Security)

<!-- slide -->

## Which protections apply to page content?

| Browser protection | What it controls |
| --- | --- |
| **Mixed-content enforcement** | Blocks HTTP scripts on HTTPS pages. The browser can upgrade some image, audio, and video requests. |
| HSTS | Tells the browser to use HTTPS for a host on future visits. |
| Content Security Policy | Restricts where resources such as scripts can load from and whether the page may be framed. |
| Iframe sandbox | Restricts embedded content, including capabilities such as scripts and form submission, unless allowed. |

**Example.** An HTTPS page that tries to load an HTTP script can hit a mixed-content block. Serving the script over HTTPS addresses the transport issue. CSP may still restrict the script's source. [Mixed content](https://developer.mozilla.org/en-US/docs/Web/Security/Mixed_content) · [CSP guide](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP) · [HSTS](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Strict-Transport-Security)

<!-- slide -->

## How do browsers protect session cookies?

- `Secure` limits sending a cookie to **secure connections**.
- `HttpOnly` keeps JavaScript from reading the cookie through `document.cookie`. The browser can still attach it to eligible requests.
- `SameSite` governs cookie sending in cross-site contexts. The server still validates state-changing requests, for example with a CSRF token where appropriate.

**Example.** A server can set `Secure; HttpOnly; SameSite=Lax` on a session cookie. The cookie remains usable for ordinary first-party HTTPS requests, while each attribute limits a different kind of access. [Set-Cookie reference](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie)
