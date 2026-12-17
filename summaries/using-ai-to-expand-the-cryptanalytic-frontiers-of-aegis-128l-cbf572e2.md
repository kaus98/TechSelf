---
title: "Using AI to Expand the Cryptanalytic Frontiers of AEGIS-128L"
article: "using-ai-to-expand-the-cryptanalytic-frontiers-of-aegis-128l-cbf572e2.md"
source: "Meta Engineering"
url: "https://engineering.fb.com/2026/12/02/security/using-ai-to-expand-the-cryptanalytic-frontiers-of-aegis-128l/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:34:37+00:00"
---

# Summary: Using AI to Expand the Cryptanalytic Frontiers of AEGIS-128L

## Summary
AI was employed to precisely measure the safety margin of the industry-standard cipher AEGIS-128L, achieving better results than previous published cryptanalysis. The key finding was that the *location* of input variation significantly impacts attack success, leading to two improved distinguishers. The full-strength cipher remained secure, and the entire process involved AI models cross-checking and independently validating their findings.

## Key points
- The research improved upon published cryptanalysis results for AEGIS-128L on two fronts: deeper analysis and lower data requirements.
- The key insight is that *where* an attacker varies the input matters, not just how much input is varied.
- The full-strength, 10-round AEGIS-128L remained secure against the AI-assisted campaign.
- The AI framework involved multiple models: one proposing, one falsifying, and independent clean-room reviewers.
- On the observable output, the team reached 4 of 10 rounds using $2^{16}$ queries against the $2^{128}$ nonce space.
- On the internal level, they matched the published six-round reach using $2^{96}$ times less data.
- The AI campaign also discovered an implementation flaw in the widely used `libaegis` library (un-erased secret material).
- The methodology involved testing weakened (round-reduced) versions of the cipher to establish a measurable safety margin.

## Why it matters
Software engineers and data practitioners should care because this work strengthens confidence in the cryptographic primitives they rely on. By precisely measuring the safety margin, the industry can make better-informed decisions about the cryptography it depends on.
