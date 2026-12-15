# Web sign-in and account recovery

**Authentication** establishes who is signing in. The app verifies a credential or trusts a verified assertion from an identity provider, then creates a session. Authorization decides what that user may do on each protected request.

<!-- slide -->

## How does password sign-in work?

1. At registration, the server stores a **salted password hash** using a password hashing function such as Argon2id. Email verification confirms control of the address.
2. At sign-in, the browser submits credentials over HTTPS. The server verifies the password and applies rate limits and generic failure messages.
3. If the account requires multi-factor authentication (MFA), the server keeps the sign-in pending until the next factor succeeds. It then issues a fresh authenticated session.

[OWASP password storage guidance](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html)

<!-- slide -->

## How do magic links and one-time codes work?

The app sends a **short-lived link or code** to a verified delivery channel. The server accepts it once and binds it to the account and purpose. Codes also need attempt limits. Email sign-in depends on continued access to that inbox and can be affected by link scanners or delivery delays.

A time-based one-time password (TOTP) usually serves as a second factor. An authenticator app and the server use a shared secret and the current time to calculate the code. Codes entered by hand can be relayed through a phishing site. Passkeys provide origin-bound authentication.

<!-- slide -->

## How does a passkey sign-in work?

1. During enrollment, the server creates a **challenge** and the browser calls **WebAuthn**. The authenticator creates a key pair for the relying party. The server registers the public key and credential ID.
2. At sign-in, the server issues a fresh challenge. The authenticator uses the private key to sign the challenge along with authentication data.
3. The server checks the challenge, origin, relying party ID, signature, and required user verification before issuing a session. A fingerprint or device PIN can unlock the authenticator locally.

[MDN Web Authentication API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Authentication_API)

<!-- slide -->

## Practice designing recovery

A user has **lost their only phone**. They still know their password, but the account requires a second factor. They can still access their email. How should the app recover the account, and what should happen once recovery succeeds?

<!-- slide -->

## Solution for recovering an MFA account

Use an enrolled **backup factor** or a **single-use recovery code**, then require fresh authentication to replace the lost factor. If neither is available, use an account recovery process with assurance appropriate to the account. Automatically disabling MFA through email alone makes the inbox enough to bypass the second factor.

After recovery, invalidate the consumed recovery credential and sessions that should no longer be trusted, record the factor change, and notify the account owner. A password-reset link should be scoped to password reset. The next sign-in still checks any remaining MFA requirement.

[OWASP MFA guidance](https://cheatsheetseries.owasp.org/cheatsheets/Multifactor_Authentication_Cheat_Sheet.html)

<!-- slide -->

## Which flow comes next?

After sign-in, the **session** determines how later requests identify the user. For social sign-in or enterprise single sign-on, the app may delegate identity verification to another provider.

[Browser sessions and API tokens](/categories/security/browser-sessions-and-api-tokens) · [OAuth, OpenID Connect, and single sign-on](/categories/security/oauth-oidc-and-sso)
