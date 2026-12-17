---
title: "Borealis Isolated Postgres: Serious Database Security for the Common Runtime"
article: "borealis-isolated-postgres-serious-database-security-for-the-common-runtime-ff583f6b.md"
source: "Heroku Blog"
url: "https://www.heroku.com/blog/borealis-isolated-postgres/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:36:43+00:00"
---

# Summary: Borealis Isolated Postgres: Serious Database Security for the Common Runtime

## Summary
Borealis Isolated Postgres provides network-isolated PostgreSQL for applications running on Heroku's Common Runtime, offering strong security without sacrificing ease of access. Each cluster is provisioned in its own VPC, rejecting all incoming traffic by default, and supports three connection scenarios: automatic tunneling via a custom buildpack, CLI access via a custom plugin, or external access via SSH local port forwarding. This combination delivers the best of both worlds—robust isolation and simple connectivity—allowing developers to focus on building while Heroku manages the security overhead.

## Key points
- Borealis Isolated Postgres is specifically designed for Heroku apps on the Common Runtime.
- Each database cluster resides in its own isolated VPC, blocking all incoming network traffic by default.
- Connection methods include: automatic secure tunneling (via buildpack), CLI tunneling/script execution (via `heroku borealis-pg-cli`), and external SSH local port forwarding.
- CLI connections are read-only by default but can be granted write access using the `--write-access` flag.
- Security features include TLS 1.2+ encryption, AES-256 encryption at rest, and strict internal AWS access controls.
- Credentials are managed securely with single-use end-user credentials for CLI connections and weekly rotation of Heroku app credentials.
- SSH server protections involve dedicated instances, SELinux enforcement, Fail2ban, and blocking arbitrary shell access.

## Why it matters
Software engineers and data practitioners using Heroku's Common Runtime should care because this add-on provides enterprise-grade database security (network isolation, encryption) with minimal configuration effort, ensuring their data is safe while maintaining simple access patterns.
