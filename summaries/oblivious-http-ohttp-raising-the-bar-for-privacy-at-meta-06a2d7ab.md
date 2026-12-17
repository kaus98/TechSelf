---
title: "Oblivious HTTP (OHTTP): Raising the Bar for Privacy at Meta"
article: "oblivious-http-ohttp-raising-the-bar-for-privacy-at-meta-06a2d7ab.md"
source: "Meta Engineering"
url: "https://engineering.fb.com/2026/12/10/security/oblivious-http-ohttp-raising-the-bar-for-privacy-at-meta/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:58:04+00:00"
---

# Summary: Oblivious HTTP (OHTTP): Raising the Bar for Privacy at Meta

## Summary
Oblivious HTTP (OHTTP) is implemented by Meta in WhatsApp and Messenger to separate a user's identity from their requests, preventing single parties from linking identity to request content. This advancement builds upon existing Privacy Enhancing Technologies (PETs) like the Anonymous Credential Service (ACS) to achieve stronger user unlinkability and non-targetability. The outcome is enhanced privacy, where Meta and third parties cannot directly link a user's identity to their requests, even when IP addresses are exposed.

## Key points
- OHTTP adds a layer of privacy protection, reducing the ability of any single party (including Meta or third parties) to link a user's identity to request contents.
- The process involves users encrypting requests with HPKE, sending them via a third-party OHTTP relay, and Meta decrypting them without seeing the source IP address.
- The implementation supports non-targetability, meaning an attacker cannot target a specific user without compromising the entire system.
- Key optimizations include using Chunked OHTTP for streaming responses and employing a single public endpoint to limit inference.
- Users obtain anonymous credentials via ACS, which are presented in an "InnerHTTP" request wrapped in an "OuterHTTP" request.
- Meta is preparing for future enhancements, including supporting hybrid post-quantum HPKE and enabling OHTTP as a native client/gateway option.
- OHTTP is used in features like Private Processing and Messenger's Advanced Browsing Protection.

## Why it matters
Software engineers and data practitioners should care because OHTTP provides a concrete, standards-based mechanism (RFC 9458) for implementing advanced privacy guarantees like unlinkability and non-targetability in distributed systems.
