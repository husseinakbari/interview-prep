# Browser sessions and API tokens

A **session** carries the result of sign-in across requests. A **cookie** is one way to carry a credential, a bearer token is a credential usable by its holder, and a JWT is a token format. A browser app can use an opaque session cookie while its backend uses an access token to call an API.

<!-- slide -->

## How does a server-side session work?

1. After sign-in, the server creates a session record and sends its **random ID** in a cookie.
2. The browser sends the cookie with eligible requests. The server loads the session and checks whether the user may perform the requested action.
3. A session can expire after inactivity or a fixed lifetime. Logout invalidates the server record and expires the cookie.

For a typical same-site HTTPS app, use an `HttpOnly` and `Secure` cookie with an appropriate `SameSite` policy. Rotate the session identifier at sign-in and privilege changes. Protect state-changing endpoints with CSRF defenses such as a CSRF token or validated request origin.

[CORS and browser security](/categories/security/cors-and-browser-security) · [OWASP session management guidance](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html)

<!-- slide -->

## How does a bearer access token work?

The client sends an **access token** in the `Authorization: Bearer` header. The API validates the token and checks its permission for the operation. For a signed JWT, that includes checking the signature with a trusted key, the expected issuer and audience, and the expiration time. For an opaque token, the API can look up the token or ask the issuer whether it is active.

A JWT signature protects integrity. Its payload is readable unless the token is encrypted. Immediate revocation of a self-contained JWT requires an additional mechanism, such as a revocation list. Short lifetimes limit how long issued tokens remain usable.

<!-- slide -->

## How do refresh and logout work?

A **refresh token** goes to the **authorization server** to obtain a new access token. Many providers rotate refresh tokens, issuing a replacement at each successful refresh. Clients should coordinate concurrent refresh attempts so they use the latest token consistently.

On logout, clear local credentials and invalidate the app session or revoke the refresh token where supported. Already-issued access tokens can remain valid until expiry. An identity provider can still have its own session, which is why the next sign-in may skip the password prompt.

[OAuth token revocation](https://www.rfc-editor.org/rfc/rfc7009) · [OAuth security best current practice](https://www.rfc-editor.org/rfc/rfc9700)

<!-- slide -->

## Where should a browser app keep credentials?

- **Same-origin backend or backend for frontend (BFF).** Keep API tokens on the server and give the browser a session cookie. The cookie can be `HttpOnly` so page scripts cannot read it. The browser still attaches it automatically to eligible requests, so CSRF protection matters.
- **Browser that calls the API directly.** Hold a short-lived access token in memory when practical. A reload clears it, and active script injection can still act as the user. Storing a token in `localStorage` keeps it available after reload and lets scripts running in that origin read it.

<!-- slide -->

## Practice handling an API response

Alice is signed in to a team billing dashboard. She opens an invoice belonging to a team she **cannot access**. Later, her **access token expires**. Which response should the API return in each case, and how should the frontend react?

<!-- slide -->

## Solution for missing access and expiry

With valid credentials and **insufficient permission**, return `403 Forbidden` and show an access-denied state. A service may use `404 Not Found` to avoid revealing the resource exists. Make the authorization decision on the server using the user, action, and requested resource.

With an expired token, return `401 Unauthorized`. If refresh is available, the client can refresh once and retry the original request when safe. If refresh fails, return to sign-in. An expired token and a missing team permission require different recovery actions.

[HTTP status semantics](https://www.rfc-editor.org/rfc/rfc9110.html#name-status-codes)

<!-- slide -->

## What other credentials appear in HTTP APIs?

- **HTTP Basic.** The client sends a username and password in a Base64-encoded header. Use HTTPS to protect them in transit. Each request carries the credentials.
- **API key.** Typically identifies an integration or project for access, quotas, or billing. Keep secret keys in trusted server environments and scope and rotate them.
- **Mutual TLS.** Both peers authenticate with certificates at the transport layer. It is common for tightly controlled service-to-service connections.

[Web sign-in and account recovery](/categories/security/web-sign-in-flows) · [OAuth, OpenID Connect, and single sign-on](/categories/security/oauth-oidc-and-sso)
