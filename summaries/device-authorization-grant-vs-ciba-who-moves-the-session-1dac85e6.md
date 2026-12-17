---
title: "Device Authorization Grant vs. CIBA: Who Moves the Session?"
article: "device-authorization-grant-vs-ciba-who-moves-the-session-1dac85e6.md"
source: "Auth0 Blog"
url: "https://auth0.com/blog/device-authorization-grant-vs-ciba-who-moves-the-session/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:56:46+00:00"
---

# Summary: Device Authorization Grant vs. CIBA: Who Moves the Session?

## Summary
Both Device Authorization Grant and CIBA are cross-device flows, but they differ in who drives the session: the user or the Authorization Server. Device Authorization Grant requires the user to manually transport the session by entering a code displayed on the Consumption Device. CIBA allows the Authorization Server to transport the session by pushing a request to the user's registered device. CIBA is generally preferred over Device Authorization Grant when the client knows the user, as it offers lower exposure to unauthenticated-channel attacks.

## Key points
- Both flows are cross-device, involving a Consumption Device (where the request starts) and an Authorization Device (where approval happens).
- **Device Authorization Grant:** The user moves the session; the device polls the `/oauth/token` endpoint after displaying a `user_code`.
- **CIBA:** The Authorization Server moves the session; the client sends a `login_hint` and `binding_message` to the `/bc-authorize` endpoint.
- **Device Auth Weakness:** An attacker can convince a victim to enter a code without proving the attacker is present.
- **CIBA Weakness:** An attacker who knows the user identifier can flood notifications or pressure the user into approving.
- **Device Auth Requirement:** Minimal device requirements (HTTPS requests and display).
- **CIBA Requirement:** Client must know a user identifier, and the Authorization Server must be able to reach a registered notification channel.

## Why it matters
Software engineers and data practitioners should care because the choice dictates the security posture of the authentication flow, determining whether the user manually links the session or the server automatically pushes the approval.
