---
title: "Programmable Flow Protection is now generally available"
article: "programmable-flow-protection-is-now-generally-available-95891637.md"
source: "Cloudflare Blog"
url: "https://blog.cloudflare.com/programmable-flow-protection-ga/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:04:49+00:00"
---

# Summary: Programmable Flow Protection is now generally available

## Summary
Programmable Flow Protection (PFP) is now generally available for Magic Transit customers, allowing users to deploy custom C programs directly onto Cloudflare's global network to filter UDP traffic packet-by-packet. This enables precise DDoS mitigation for custom protocols where generic protection lacks context, such as gaming or media streams. The outcome is that applications can leverage their own protocol knowledge to distinguish legitimate traffic from malicious floods, with performance metrics showing 96% of executions finishing under 32 microseconds.

## Key points
- PFP allows customers to deploy C programs (`cf_ebpf_main`) that decide whether each ingress UDP packet passes or drops.
- The program runs at the edge on Cloudflare's network, providing clean traffic to the application.
- The system fails open, meaning if the program cannot run for any reason, the packet passes.
- Verification is performed using `pfp-verifier` (built on PREVAIL), which statically checks for memory safety, termination, and known verdicts.
- New features include an open-source verifier/headers (`cloudflare/pfp-tools`), dashboard analytics, and new helpers like BLAKE2b.
- Sample programs cover use cases like header validation, challenge-response, flow handshake, and rate limiting for various protocols.
- Performance data shows 96% of executions finish in under 32 microseconds across the global network.

## Why it matters
Software engineers and data practitioners working with custom UDP protocols (like gaming or proprietary streaming) should care because PFP provides the necessary granular control to implement protocol-aware DDoS mitigation directly at the edge.
