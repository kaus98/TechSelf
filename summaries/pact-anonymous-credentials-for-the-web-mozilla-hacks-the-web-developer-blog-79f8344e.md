---
title: "PACT: Anonymous Credentials for the Web – Mozilla Hacks - the Web developer blog"
article: "pact-anonymous-credentials-for-the-web-mozilla-hacks-the-web-developer-blog-79f8344e.md"
source: "Mozilla Hacks"
url: "https://hacks.mozilla.org/2026/06/pact-anonymous-credentials-for-the-web/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:00:36+00:00"
---

# Summary: PACT: Anonymous Credentials for the Web – Mozilla Hacks - the Web developer blog

## Summary
Websites are increasingly forcing users to disclose identifying information or face friction because anti-abuse tooling is failing against privacy protections and advanced bots. Current solutions, like Google's Web Environment Integrity and Apple's Private Access Tokens, rely on device attestation, which centralizes control and risks creating walled gardens. The proposed solution, PACT, aims to use scarce, open signals (like subscriptions) across the web to allow for rate limiting without compromising user privacy.

## Key points
- Websites are implementing friction (registration walls, CAPTCHAs) because bots are overwhelming anti-abuse systems.
- Browser privacy protections are dismantling the passive signals anti-abuse systems rely on.
- Apple's Private Access Tokens (PATs) use IETF's Privacy Pass protocol, providing unlinkable, one-time tokens.
- Both Google's and Apple's solutions are criticized for centralizing control via device attestation.
- PACT proposes using scarce signals (e.g., email, VPN subscription) across an open ecosystem, not just hardware.
- The goal is to pass only the minimum information—a single bit indicating rate limit status—between sites.
- Privacy Pass provides the core primitive: an unlinkable token issued by a provider and redeemed by a website.
- A key challenge is that knowing a user has a token from a specific issuer is itself a privacy leak.

## Why it matters
Software engineers and data practitioners should care because PACT offers a decentralized, privacy-preserving model to solve the friction/abuse dilemma on the web. This approach allows for open interoperability by letting any party provide a scarcity signal that sites can choose to accept.
