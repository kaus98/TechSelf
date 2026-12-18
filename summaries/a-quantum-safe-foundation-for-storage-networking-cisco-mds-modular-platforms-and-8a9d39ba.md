---
title: "A Quantum-Safe Foundation for Storage Networking: Cisco MDS Modular Platforms and 64G Fabric Switches"
article: "a-quantum-safe-foundation-for-storage-networking-cisco-mds-modular-platforms-and-8a9d39ba.md"
source: "Cisco Blogs"
url: "https://blogs.cisco.com/datacenter/a-quantum-safe-foundation-for-storage-networking-cisco-mds-modular-platforms-and-64g-fabric-switches"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T09:56:11+00:00"
---

# Summary: A Quantum-Safe Foundation for Storage Networking: Cisco MDS Modular Platforms and 64G Fabric Switches

## Summary
Quantum computers pose a threat to current public-key cryptography foundations, risking the authenticity and confidentiality of digital data. Organizations must prepare for this risk now to avoid "Harvest Now, Decrypt Later" attacks, as cryptographic transitions require significant time. Cisco MDS platforms are addressing this by integrating Post-Quantum Cryptography (PQC) capabilities across hardware and software, aligning with standards like CNSA 2.0. The outcome is a quantum-safe foundation for storage networking, ensuring data security against future quantum adversaries.

## Key points
- Quantum computers threaten public-key cryptography used in RSA, elliptic-curve algorithms, SSH, and TLS.
- AI-assisted research, such as Anthropic's work on HAWK, demonstrates the need for rigorous, proactive cryptographic review.
- CNSA 2.0 mandates specific algorithms: AES-256 (symmetric), ML-KEM-1024 (key establishment), and ML-DSA-87 (digital signatures).
- Cisco MDS 9700 switches with Supervisor-4A and PQC-capable 64G fabric switches provide hardware foundations for PQC.
- PQC support covers protecting the boot chain, verifying software images (including dual signing), and securing management sessions (SSH/TLS).
- PQC extends protection to Fibre Channel communications (FC-SP-3) and IPsec-protected FCIP.
- Global guidance includes EU mandates (start by end of 2026), NSA advisories, and UK/Australia timelines for full transition by 2035/2030.

## Why it matters
Software engineers and data practitioners should care because they must design and implement systems that are resilient to future quantum attacks, requiring them to adopt PQC standards now rather than waiting for quantum computers to arrive.
