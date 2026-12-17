---
title: "Probing DNS at Cloudflare"
article: "probing-dns-at-cloudflare-45214142.md"
source: "Cloudflare Blog"
url: "https://blog.cloudflare.com/probing-dns-at-cloudflare/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:04:31+00:00"
---

# Summary: Probing DNS at Cloudflare

## Summary
Cloudflare extended its existing end-to-end testing framework, Flamingo, to incorporate DNS probing capabilities to test services the way customers experience them. This involved adding a DNS module to Flamingo, allowing tests to continuously measure DNS record propagation to authoritative nameservers and public resolvers. The outcome is that these measurements now automatically dictate whether a service release is promoted or rolled back, ensuring service health is maintained.

## Key points
- Flamingo is Cloudflare's end-to-end testing framework, originally built for complex multi-step HTTP testing.
- The framework uses a custom Domain-Specific Language (DSL) with a simple setup-request-response format.
- The system was extended by adding a DNS module, allowing tests to perform `DnsQuery` actions.
- DNS probing measures how quickly record changes propagate to authoritative nameservers and 1.1.1.1.
- A specific test asserts freshness within 90s (authoritative) and 600s (resolver) for a TXT record.
- SLOs (Service-Level Objectives) are defined targets, measured by SLIs (Service-Level Indicators) from synthetic traffic.
- The system uses error budgets and burn rates to automatically assess issue severity during deployments.
- The DNS module allows tests to target specific authoritative nameservers (e.g., `108.162.193.62:53`).

## Why it matters
Software engineers and data practitioners should care because this demonstrates how a modular, DSL-driven testing framework can be extended to cover complex network protocols like DNS, enabling automated, real-world health checks that drive automated deployment decisions.
