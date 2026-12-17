---
title: "Docker and the move to post-quantum cryptography"
article: "docker-and-the-move-to-post-quantum-cryptography-82ef4f3c.md"
source: "Docker Blog"
url: "https://www.docker.com/blog/docker-and-the-move-to-post-quantum-cryptography/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:59:47+00:00"
---

# Summary: Docker and the move to post-quantum cryptography

## Summary
The NSA advised organizations to accelerate their transition to post-quantum cryptography, and Docker is actively speeding up its own implementation. Many Docker connections already utilize hybrid post-quantum encryption when supported by the client, and Docker aims to cover all endpoints by early 2027. Key actions include extending hybrid key exchange to remaining endpoints, moving signing keys to stronger algorithms, and recommending users keep their software updated.

## Key points
- Hybrid key exchange protects data in transit against future decryption of currently recorded traffic.
- Connections to Docker Hub web app, sign-in, Hardened Images registry, and Desktop/Engine downloads use hybrid key exchange (X25519MLKEM768) when supported.
- Docker Hardened Images on Debian 13 or Alpine 3.22+ default to hybrid key exchange if using OpenSSL 3.5+.
- Docker Sandboxes (sbx) offer hybrid key exchange by default on outbound connections.
- The next steps involve inventorying all systems for end-to-end hybrid key exchange and planning the move of signing keys to stronger algorithms.
- Users are recommended to keep Docker Desktop, CLI, Engine, and Sandboxes updated.
- Users should verify their clients/services use a TLS library supporting hybrid key exchange (e.g., OpenSSL 3.5+).

## Why it matters
Software engineers and data practitioners should care because they should ensure their local tooling and deployed services are utilizing hybrid key exchange to protect against future quantum decryption threats.
