---
title: "Docker and the move to post-quantum cryptography"
source: "Docker Blog"
source_id: "docker-blog"
category: "company"
url: "https://www.docker.com/blog/docker-and-the-move-to-post-quantum-cryptography/"
author: "@Docker"
published: "2026-12-04"
fetched_at: "2026-12-15T06:06:01+00:00"
tags: []
---

# Docker and the move to post-quantum cryptography

_Original: https://www.docker.com/blog/docker-and-the-move-to-post-quantum-cryptography/_

On December 2, the NSA advised organizations to speed up their move to post-quantum cryptography. A joint statement from ONCD, NSA and CISA said recent advances do not present an immediate and widespread threat. We agree with the direction, and we are speeding up our own work.

## What you need to know

**Should I continue using Docker?**

Yes. There is no need to stop using Docker or change how you use Docker today. If that changes, we will notify customers directly.

**What is Docker doing?**

Many connections to Docker already use hybrid post-quantum encryption when your client supports it, and so do Docker Hardened Images built on current base images. We are extending hybrid key exchange to the remaining endpoints, starting with Docker Hub image pulls, and aim to cover all Docker endpoints as early in 2027 as possible. We are also planning the move of our signing keys to stronger algorithms, and we will give advance notice before any key you verify against changes.

**Recommended actions for users**

- Keep Docker Desktop, the Docker CLI and Engine, and Docker Sandboxes up to date.
- Use current Docker Hardened Images (Debian 13, or Alpine 3.22 or later), and rebuild regularly so you receive TLS library updates.
- Check that your own clients and services use a TLS library that supports hybrid key exchange, such as OpenSSL 3.5 or later. Hybrid key exchange applies only when both ends of a connection support it.
- If you verify Docker Hardened Images signatures, keep using the published keys. We will announce any change in advance.

## Technical details

Hybrid key exchange protects data in transit against traffic recorded now and decrypted later. Signatures, including image and package signing, are a separate migration, covered below.

**Where we are today**

- Connections to Docker Hub web application, Docker sign-in, Docker Hardened Images registry (dhi.io), and Docker Desktop and Engine downloads use hybrid post-quantum key exchange (X25519MLKEM768) when the connecting client also supports it.
- Docker Hardened Images built on Debian 13 or Alpine 3.22 and shipped with OpenSSL 3.5 or later, offers hybrid post-quantum key exchange by default. Applications in those images that use the system OpenSSL only get hybrid key exchange whenever the other end supports it, and TLS library updates arrive through normal image updates. FIPS variants currently use the validated OpenSSL 3.1.2 FIPS provider, which does not support hybrid key exchange. We are moving the FIPS variants to the validated 3.5.9 FIPS provider, which does.
- Docker Sandboxes (sbx) offers hybrid post-quantum key exchange by default on the outbound connections it makes. If a network blocks the larger handshake, the documented tls.postQuantumKeyExchange setting (sbx 0.55 or later) may be used to turn hybrid key exchange off.
- For cloud sandboxes, the Docker Sandboxes cloud API and the hosted MCP gateway use hybrid key exchange. The scheduling service does not yet.
- Image pulls from Docker Hub (docker.io), including Docker Official Images, do not use hybrid key exchange today.

**What we are doing next**

- Inventorying all of Docker’s systems to confirm we have a clear plan for hybrid key exchange end-to-end, and taking urgent action wherever this capability is missing.
- Inventorying the signing keys for Docker Hardened Images, Docker Official Images and our package repositories, and planning their move to stronger algorithms. We will give advance notice and publish the old and new keys side by side for an overlap period before we change any key that customers verify against.
- Working with the third-party providers that handle some of our connections to make the same upgrades we are making ourselves.
- Making sure all the tools we ship, such as Docker Desktop and the Docker CLI, offer hybrid key exchange by default, with a documented setting to turn hybrid key exchange off on networks that block the larger handshake. Docker Sandboxes already do both.
- Documenting which Docker Hardened Images and Docker Official Images include TLS libraries that support hybrid key exchange.

**Questions**  
Contact your account team or security@docker.com. *We will continue to provide updates on our work via this* *[documentation](https://docs.docker.com/reference/post-quantum-cryptography/)* *page.*
