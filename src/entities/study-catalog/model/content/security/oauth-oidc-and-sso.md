# OAuth, OpenID Connect, and single sign-on

OAuth 2.0 lets an app obtain **scoped access** to a protected API. **OpenID Connect (OIDC)** adds identity so an app can sign a user in through an identity provider. Single sign-on (SSO) lets users reuse an identity provider session across apps and can use protocols such as OIDC or SAML.

<!-- slide -->

## What does each token do?

- **Access token.** The client presents it to the intended API to make authorized requests.
- **ID token.** The OIDC client validates it to learn who signed in. The issuer and subject together identify the user.
- **Refresh token.** The client presents it to the authorization server to request a new access token when allowed.

[OpenID Connect Core](https://openid.net/specs/openid-connect-core-1_0.html)

<!-- slide -->

## How does Authorization Code with PKCE work?

1. The client creates a **one-time verifier** and sends its **derived challenge** with the browser redirect to the authorization server.
2. The provider authenticates the user and obtains authorization as needed. It redirects the browser to the registered callback with a short-lived code.
3. The client exchanges that code and the original verifier at the token endpoint. The server checks that the verifier matches the challenge. A confidential client also authenticates to the token endpoint.
4. For OIDC sign-in, the client requests the `openid` scope, validates the ID token, and can create a local app session.

[PKCE specification](https://www.rfc-editor.org/rfc/rfc7636) · [OAuth security best current practice](https://www.rfc-editor.org/rfc/rfc9700)

<!-- slide -->

## What do callback checks protect?

- **Redirect URI.** The authorization server uses a registered callback URI and matches it exactly for a typical web application.
- **State.** The client matches the returned value to the transaction it started in that browser, binding the callback to the request.
- **PKCE verifier.** The authorization server checks that the client redeeming the code has the verifier tied to the original request.
- **OIDC nonce.** When sent, the client verifies that the ID token contains the nonce for this transaction. It also checks the token signature, issuer, audience, and expiration.

<!-- slide -->

## Which other OAuth flows come up in interviews?

- **Client Credentials.** A confidential service authenticates as itself and obtains an access token for a background job or service call.
- **Device Authorization.** A device with limited input shows a code. The user authorizes it on another device while the original device polls the token endpoint.
- **Refresh Token grant.** A client exchanges an existing refresh token for a new access token without a fresh browser sign-in.
- **Implicit and Resource Owner Password Credentials.** These appear in legacy integrations. Current security guidance recommends avoiding Implicit and prohibits the password grant.

[Device Authorization grant](https://www.rfc-editor.org/rfc/rfc8628) · [OAuth security best current practice](https://www.rfc-editor.org/rfc/rfc9700)

<!-- slide -->

## How does SAML single sign-on work?

The app, called the **service provider**, sends the browser to an enterprise **identity provider**. The identity provider authenticates the user or reuses its session and returns a SAML response to the app’s assertion consumer endpoint.

The app validates the signed data and checks the expected issuer, audience, destination, time window, and request correlation for an app-initiated flow. It prevents assertion replay, maps the asserted identity to an account, and creates a local session.

[OASIS SAML profiles](https://docs.oasis-open.org/security/saml/v2.0/saml-profiles-2.0-os.pdf)

<!-- slide -->

## Practice choosing a flow

A web dashboard needs **Google sign-in**. On request, it imports events from the user’s calendar. A separate nightly billing worker calls an internal API under its own identity.

Which flow fits each use case, and which credential does each API receive?

<!-- slide -->

## Solution for sign-in and API access

**Sign-in.** Use OIDC Authorization Code with PKCE. The app validates the ID token and starts a local session for that identity.

**Calendar import.** Request the required calendar scopes through OAuth. The Calendar API receives an access token issued for calendar access. Ask for the permissions when the user requests the import.

**Billing worker.** Use Client Credentials when the API’s authorization server supports it. The API receives an access token for the worker’s identity and billing permission.

[Browser sessions and API tokens](/categories/security/browser-sessions-and-api-tokens) · [Web sign-in and account recovery](/categories/security/web-sign-in-flows)
