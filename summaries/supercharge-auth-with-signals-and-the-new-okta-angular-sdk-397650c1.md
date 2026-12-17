---
title: "Supercharge Auth with Signals and the New Okta Angular SDK"
article: "supercharge-auth-with-signals-and-the-new-okta-angular-sdk-397650c1.md"
source: "Okta Developer Blog"
url: "https://developer.okta.com/blog/2026/08/25/angular-auth-signals/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:20:12+00:00"
---

# Summary: Supercharge Auth with Signals and the New Okta Angular SDK

## Summary
This article details how to supercharge authentication in an Angular application using the new, standalone Okta Angular SDK, integrating signals and modern Angular features. Key steps involve configuring the application with `provideOktaAuth`, protecting routes using functional guards like `canActivateAuthGuard`, and loading user groups via signals. The outcome is a fully functional, modern Angular application secured by OAuth 2.1 and OpenID Connect (OIDC), which is significantly cleaner than older module-based approaches.

## Key points
- The Okta Angular SDK is now fully standalone, eliminating the need for `NgModule` imports and using plain function guards.
- Authentication is added using the new `provideOktaAuth` provider function in `app.config.ts`.
- Route protection is achieved by using functional guards, such as `canActivateAuthGuard`, directly in the `canActivate` array of routes.
- User groups are loaded using `rxResource` and a signal input, aligning with modern Angular reactivity patterns.
- The configuration is updated to include `scopes` (e.g., `okta.users.read`) and `dpop: true` for enhanced security.
- The setup requires configuring an OIDC Single-Page Application in the Okta Admin Console, ensuring specific redirect URIs and granting the necessary `okta.users.read` scope.
- Proof of Possession (DPoP) is implemented via the SDK configuration to bind the access token to a client-generated key pair.

## Why it matters
Software engineers and data practitioners using Angular should care because this update simplifies boilerplate code significantly, moving away from module imports and towards cleaner, functional provider registration and reactive data handling.
