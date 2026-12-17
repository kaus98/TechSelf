---
title: "Legacy Factors Fail in CIAM. Passkeys Are the Answer."
article: "legacy-factors-fail-in-ciam-passkeys-are-the-answer-b86a5c03.md"
source: "Auth0 Blog"
url: "https://auth0.com/blog/legacy-factors-fail-in-ciam-passkeys-are-the-answer/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:44:15+00:00"
---

# Summary: Legacy Factors Fail in CIAM. Passkeys Are the Answer.

## Summary
Relying solely on passwords in Customer Identity and Access Management (CIAM) is insufficient against modern, automated attacks, even with MFA, because attackers use cheap, readily available tools to bypass security. These attacks are becoming increasingly sophisticated, often leveraging AI to create custom configuration files for rapid deployment. The outcome is a critical need to shift toward phishing-resistant authentication, with passkeys being presented as the definitive solution.

## Key points
- Credential stuffing attacks are cheap and effective, with underground markets selling configuration files for as low as US$5.99.
- Attackers are increasingly using AI coding agents to generate working configuration files from natural language prompts.
- Auth0's Credential Guard detects compromised credentials within hours of leakage, compared to 7-13 months for standard breach data detection.
- Commodity phishing kits utilize Adversary-in-the-Middle (AiTM) reverse proxies to capture phishable second factors (like SMS OTPs) live.
- Passkeys replace phishable shared secrets with cryptographic key pairs bound to the user's device and origin domain.
- Passkeys eliminate risk from external breaches because there is no shared credential to stuff from third-party sites.
- Detection alone is insufficient; enabling blocking for compromised credentials at login, signup, and password reset is a necessary control.

## Why it matters
Software engineers and data practitioners should care because these threats necessitate moving beyond traditional password/MFA flows to implement truly resilient authentication mechanisms. This shift is crucial to protecting customer assets, such as the nearly $10 billion held by the top ten retailers alone.
