---
title: "Private analytics via zero-trust aggregation"
article: "private-analytics-via-zero-trust-aggregation-a9e47f97.md"
source: "Google Research Blog"
url: "https://research.google/blog/private-analytics-via-zero-trust-aggregation/"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:34:10+00:00"
---

# Summary: Private analytics via zero-trust aggregation

## Summary
This article introduces a new private analytics solution that combines a novel cryptographic protocol with Trusted Execution Environments (TEEs) to achieve state-of-the-art privacy and security guarantees. The solution employs a zero-trust principle, ensuring only anonymized, aggregated insights are revealed about a population, even when running on millions of diverse devices. By enabling single-message submission, it overcomes the limitations of traditional multi-round protocols, leading to a highly efficient, multi-layered defense architecture.

## Key points
- The solution leverages a new cryptographic aggregation method that provably guarantees only anonymized, aggregated insights are obtained.
- It integrates this method with TEEs (like Intel TDX and AMD SEV-SNP) to provide strict attestation and transparency.
- The core cryptographic engine is a lattice-based protocol allowing data and encryption keys to be aggregated simultaneously.
- It enables single-message submission, eliminating the need for devices to remain online for multiple interaction rounds.
- This architecture ensures individual raw data is never exposed or reconstructed in server memory, even within TEE perimeters.
- The solution is being deployed with Android System SafetyCore to improve classifier accuracy while preserving user privacy.
- TEEs offer hardware-backed isolation, while the cryptographic layer provides mathematical proof of privacy.
- The system uses small client committees to hold hints, facilitating the unlocking of aggregated values masked with differential privacy noise.

## Why it matters
Software engineers and data practitioners should care because this solution raises the security bar for private analytics, allowing them to build robust, privacy-preserving on-device AI systems that can be verified against evolving threats.
