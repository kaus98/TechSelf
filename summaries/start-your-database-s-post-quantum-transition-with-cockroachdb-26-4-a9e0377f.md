---
title: "Start your database's post-quantum transition with CockroachDB 26.4"
article: "start-your-database-s-post-quantum-transition-with-cockroachdb-26-4-a9e0377f.md"
source: "Cockroach Labs Blog"
url: "https://www.cockroachlabs.com/blog/post-quantum-cockroachdb/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:19:08+00:00"
---

# Summary: Start your database's post-quantum transition with CockroachDB 26.4

## Summary
The NSA issued an advisory urging immediate transition to post-quantum cryptography, which CockroachDB addresses by offering hybrid post-quantum key exchange by default on TLS 1.3 connections starting in v26.2. This hybrid approach combines classical curves with ML-KEM (NIST FIPS 203), with v26.4 making this feature generally available. Organizations should follow NSA guidance to move key exchange to PQC algorithms, inventory curves, and use RSA-3072 or P-384 for certificate roots to ensure robust security against future cryptographic weaknesses.

## Key points
- CockroachDB offers hybrid post-quantum key exchange by default on TLS 1.3 connections since v26.2.
- The default hybrid group is X25519MLKEM768, which pairs X25519 with ML-KEM-768.
- v26.4 makes PQC key exchange generally available and adds SecP256r1MLKEM768 and SecP384r1MLKEM1024 groups.
- Strict FIPS mode requires v26.4 and mandates that clients offer P-256, P-384, or a hybrid group.
- Hybrid key exchange protects traffic as long as either the classical or PQC component remains secure.
- Key steps include upgrading to v26.4 (or v26.2), using ML-KEM supporting TLS 1.3 clients, and strengthening certificates.
- For Self-Hosted Enterprise, it is recommended to use AES-256 at rest instead of the default AES-128.

## Why it matters
Software engineers and data practitioners using CockroachDB must care because the default security posture is moving toward quantum resistance, requiring specific version upgrades and client configurations to leverage this protection.
