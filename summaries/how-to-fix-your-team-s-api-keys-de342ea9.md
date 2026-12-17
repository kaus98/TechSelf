---
title: "How to fix your team’s API keys"
article: "how-to-fix-your-team-s-api-keys-de342ea9.md"
source: "Google Cloud Developers & Practitioners Blog"
url: "https://cloud.google.com/blog/topics/developers-practitioners/how-to-fix-your-teams-api-keys"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:29:38+00:00"
---

# Summary: How to fix your team’s API keys

## Summary
The article outlines a necessary shift from using raw, unmanaged API keys to utilizing secure identities (credentials and service accounts) when moving AI prototypes to production. A single raw key, like a bearer token, poses risks such as accidental exposure in public repositories, leading to massive, uncontained billing spikes. By implementing a five-step process—authorizing people, authorizing the application, locking down remaining keys, applying granular roles, and using Secret Manager—teams can secure their AI usage. This setup provides robust protections like spend caps and prompt guardrails, ensuring stability and cost control.

## Key points
- **Raw Keys are Bearer Tokens:** They are not tied to a machine, person, or workload, and lack inherent expiration or spending limits.
- **Five-Step Security Process:** The guide details steps to secure AI keys: Authorize People (ADC), Authorize Application (Service Account), Lock Down Remaining Keys (Secret Manager), Define Roles (Least Privilege), and use Secret Manager for external keys.
- **Application Identity:** Running the app under a service account allows short-lived tokens to be automatically refreshed, eliminating the need to bake keys into the codebase.
- **Granular Roles:** Instead of broad Editor/Owner roles, granting specific roles like `roles/aiplatform.user` limits the blast radius if an identity is compromised.
- **Spend Caps:** Using a Spend Cap budget pauses service requests when estimated spend exceeds a set threshold, preventing runaway costs.
- **Model Armor:** This feature screens prompts and responses for threats like prompt injection and jailbreaks before calling the model.
- **Key Discovery:** The companion repository includes a scanner to find existing API key strings within files, reporting the location without exposing the key itself.

## Why it matters
Software engineers and data practitioners should care because this shift prevents catastrophic financial losses and operational instability when scaling AI prototypes to real users. It moves security from being a manual cleanup task to an automated, identity-driven framework.
