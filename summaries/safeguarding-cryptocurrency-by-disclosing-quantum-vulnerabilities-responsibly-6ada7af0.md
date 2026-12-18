---
title: "Safeguarding cryptocurrency by disclosing quantum vulnerabilities responsibly"
article: "safeguarding-cryptocurrency-by-disclosing-quantum-vulnerabilities-responsibly-6ada7af0.md"
source: "Google Research Blog"
url: "https://research.google/blog/safeguarding-cryptocurrency-by-disclosing-quantum-vulnerabilities-responsibly/"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:37:56+00:00"
---

# Summary: Safeguarding cryptocurrency by disclosing quantum vulnerabilities responsibly

## Summary
Google researchers have developed a new model for disclosing quantum vulnerabilities, demonstrating that future quantum computers may break the elliptic curve cryptography protecting cryptocurrency with fewer resources than previously thought. Specifically, they compiled circuits for breaking ECDLP-256 requiring less than 1,200 logical qubits and 90 million Toffoli gates, estimable on a superconducting CRQC with under 500,000 physical qubits in minutes. This research urges the cryptocurrency community to transition to post-quantum cryptography (PQC) and provides a method to verify these findings responsibly.

## Key points
- Future quantum computers may break elliptic curve cryptography (ECC) protecting cryptocurrency.
- Updated resource estimates for breaking ECDLP-256 show circuits requiring $<1,200$ logical qubits and $90$ million Toffoli gates.
- These circuits are estimated to run on a superconducting CRQC with $<500,000$ physical qubits in minutes.
- The research advocates for transitioning blockchains to Post-Quantum Cryptography (PQC).
- A new method using a zero-knowledge proof is employed to verify vulnerabilities without revealing a full roadmap.
- Google has previously led the transition to PQC since 2016, aligning with a 2029 migration timeline.
- Recommendations include refraining from reusing vulnerable wallet addresses and considering policy options for abandoned cryptocoins.
- The disclosure approach balances "No Disclosure" and "Full Disclosure" by using Responsible Disclosure.

## Why it matters
Software engineers and data practitioners working with blockchain or cryptographic systems should care because this research provides concrete evidence and a verified methodology for proactively securing systems against impending quantum attacks.
