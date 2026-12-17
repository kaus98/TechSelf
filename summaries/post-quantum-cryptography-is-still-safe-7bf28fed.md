---
title: "Post-quantum cryptography is still safe"
article: "post-quantum-cryptography-is-still-safe-7bf28fed.md"
source: "Cloudflare Blog"
url: "https://blog.cloudflare.com/pq-is-still-safe/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:02:54+00:00"
---

# Summary: Post-quantum cryptography is still safe

## Summary
Cloudflare remains confident in the security of post-quantum cryptography despite new theoretical breakthroughs from Anthropic regarding lattice-based problems underpinning ML-DSA and ML-KEM. While Anthropic's research introduces new quantum solvers for Module-LWE and Module-SIS, these attacks are currently impractical due to the lack of sufficiently large quantum hardware and the extremely high computational runtime required. Cloudflare has already accelerated its timeline to be fully post-quantum from 2029 to 2027, and 73% of human traffic is already post-quantum encrypted.

## Key points
- Anthropic published four math papers on lattice-based cryptography, detailing new strategies for tackling problems underlying ML-DSA and ML-KEM.
- The research is purely theoretical and does not currently impact the security of deployed cryptosystems.
- The required quantum computers for the new attacks need billions of logical qubits, compared to current thousands of qubits.
- The theoretical runtime of the new attacks is extremely high, described as a "galactic algorithm," making them impractical for realistic instances.
- Attacking ML-DSA with the new method would be orders of magnitude slower than the best known classical attacks.
- Cloudflare began its post-quantum migration in 2019 and enabled post-quantum encryption for all websites and APIs in 2022.
- AI-assisted research accelerates the discovery of cryptographic attacks, strengthening confidence in systems.
- Cloudflare believes there are computationally hard problems that ensure cryptographic systems remain secure against both quantum and classical attackers.

## Why it matters
Software engineers and data practitioners should care because these findings confirm the robustness of current post-quantum standards, allowing them to proceed with confidence in their infrastructure upgrades. It signals that while the field is advancing rapidly, the core mathematical foundations of security are sound.
