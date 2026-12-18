---
title: "How Discord Modernized MFA with WebAuthn"
article: "how-discord-modernized-mfa-with-webauthn-c75e4c83.md"
source: "Discord Engineering"
url: "https://discord.com/blog/how-discord-modernized-mfa-with-webauthn"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:18:27+00:00"
---

# Summary: How Discord Modernized MFA with WebAuthn

## Summary
Discord has successfully integrated WebAuthn across all platforms for its users, modernizing its Multi-Factor Authentication (MFA) system. WebAuthn provides non-phishable, non-guessable, and easy-to-use credentials, significantly enhancing security over legacy methods like TOTP and SMS. The implementation involved creating an MFA Version 2 (MFAv2) flow where the backend challenges the client, leading to a seamless user experience across all platforms.

## Key points
- WebAuthn is an API supporting public key cryptography, offering credentials that are domain-bound (preventing phishing), change per login (non-guessable), and easy to use.
- Legacy MFA supported TOTP, 8-digit backup codes, and SMS 6-digit codes, but suffered from unwieldy frontend/backend coordination and client-initiated challenges.
- MFAv2 mandates a single frontend MFA component and server-initiated challenges, allowing backend code changes alone to protect new routes.
- The flow involves the Python API determining MFA necessity, requesting an MFAv2 'ticket' from the Rust authentication service, which generates the server-side challenge (including WebAuthn data).
- The frontend uses a global response interceptor to launch an option-picker UI based on the ticket's supported factors.
- Successful MFA results in an expiring HTTP cookie token, which the frontend automatically resends with the initial request.
- Device support includes native Swift for iOS and Kotlin for Android, and Electron for desktop applications.
- A specific challenge was overcoming unresponsive WebAuthn support in Electron on MacOS.

## Why it matters
Software engineers and data practitioners should care because this architecture provides a robust, scalable pattern for implementing modern authentication flows, especially when integrating new security primitives like WebAuthn.
