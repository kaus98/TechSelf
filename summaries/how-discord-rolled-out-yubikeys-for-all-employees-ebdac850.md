---
title: "How Discord Rolled Out Yubikeys for All Employees"
article: "how-discord-rolled-out-yubikeys-for-all-employees-ebdac850.md"
source: "Discord Engineering"
url: "https://discord.com/blog/how-discord-rolled-out-yubikeys-for-all-employees"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:19:27+00:00"
---

# Summary: How Discord Rolled Out Yubikeys for All Employees

## Summary
Discord rolled out WebAuthn for all employees to enhance security beyond existing MFA methods like TOTP and push notifications, which suffer from phishing and usability issues. The rollout involved migrating to Okta and ensuring every user had two or more authenticators, leading to a transformative security posture. This shift is safer, easier for users, and more cost-effective than relying solely on traditional MFA methods.

## Key points
- WebAuthn is a W3C/FIDO specification using public key cryptography for authentication, registering and authenticating users.
- Key properties of WebAuthn are Strong (ideally backed by a Hardware Security Module), Scoped (tied to a specific origin), and Attested.
- WebAuthn significantly reduces Account Takeovers (ATOs), with Google reporting no confirmed ATOs since implementing security keys.
- The rollout plan involved migrating to Okta, providing 2+ authenticators per user, and a phased rollout to various teams.
- Discord utilized Platform authenticators (like TouchID/Windows Hello) and Roaming authenticators (primarily Yubikey Security Key C NFC).
- The choice of Yubikey C NFC was favored for its NFC support, size (reducing loss), and lack of OTP mode.
- The implementation aimed to prove WebAuthn was safer, easier, and more cost-effective than the status quo.

## Why it matters
Software engineers and data practitioners should care because this demonstrates a practical, high-impact migration strategy from legacy MFA to modern, phishing-resistant authentication. It provides a blueprint for improving security posture while simultaneously improving user experience and reducing support overhead.
