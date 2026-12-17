---
title: "Send Microsoft Entra ID MFA Codes with Twilio Verify"
article: "send-microsoft-entra-id-mfa-codes-with-twilio-verify-f363d355.md"
source: "Twilio Blog"
url: "https://www.twilio.com/en-us/blog/developers/tutorials/integrations/send-microsoft-entra-id-codes-verify-byot"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:13:35+00:00"
---

# Summary: Send Microsoft Entra ID MFA Codes with Twilio Verify

## Summary
Microsoft Entra ID will stop delivering SMS and voice codes for MFA for most users starting February 1, 2027, necessitating a switch to a custom telephony provider like Twilio Verify. This guide details the "Bring Your Own Telephony" (BYOT) path, where Entra ID generates the One-Time Passcode (OTP) and Twilio Verify handles the delivery via SMS or voice call. The process involves setting up a Twilio Verify service, creating a restricted API key, and running a Microsoft setup script in Azure Cloud Shell. The outcome is a fully integrated system where users receive codes delivered by Twilio, leveraging Verify's features while Entra manages the authentication logic.

## Key points
- **Trigger:** Microsoft will stop delivering SMS and voice codes for MFA in Entra ID tenants for most users on February 1, 2027 (Global Admins/external users stop July 1, 2027).
- **Architecture:** The flow is Entra ID $\rightarrow$ Azure Function (SendOtp) $\rightarrow$ Twilio Verify $\rightarrow$ User's phone.
- **Mechanism:** Entra ID sends an encrypted request to an Azure Function, which uses Verify's `CustomCode` parameter to request delivery of Entra's generated code.
- **Twilio Setup:** Requires creating a Verify service with `custom-code-enabled` and `no-dtmf-input-required`.
- **Security:** A restricted API key must be created in the US1 region, limited to `Verification > Create` and `Verification > Update` permissions.
- **Deployment:** Microsoft's setup script is run in Azure Cloud Shell, requiring an Entra account with Privileged Role Administrator permissions.
- **Delivery Format:** SMS reads: "Your `<service friendly name>` verification code is: `<code>`"; voice reads the code aloud in the user's Entra language.
- **Scope:** This guide applies to Microsoft Entra ID (*workforce*) tenants, not Entra External ID (*CIAM*) tenants.

## Why it matters
Software engineers and data practitioners working with Microsoft Entra ID need this knowledge to ensure MFA functionality remains operational post-retirement. It provides a concrete, step-by-step blueprint for implementing a robust, feature-rich BYOT solution using Twilio Verify.
