---
title: "Building a bare-metal cloud provider with 48 people: Railway"
article: "building-a-bare-metal-cloud-provider-with-48-people-railway-0dde7744.md"
source: "The Pragmatic Engineer"
url: "https://newsletter.pragmaticengineer.com/p/building-a-bare-metal-cloud-provider"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:39:52+00:00"
---

# Summary: Building a bare-metal cloud provider with 48 people: Railway

## Summary
Railway, founded by Jake Cooper, successfully built a bare-metal cloud provider with a team of fewer than 50 people. The company's core offering is fast infrastructure provisioning, originally aiming for under five seconds for database setup, and it runs its own remote data centers. Despite facing challenges like CPU shortages and a security breach in October, Railway continues to grow rapidly, with 70% of its users being AI agents.

## Key points
- Railway operates a bare-metal cloud, designing its own fully redundant racks and running them remotely.
- The company's original SLA was to provision any database in under five seconds.
- Railway's infrastructure decisions were driven by finding a 2.5-month payback period for servers, contrasting with the conventional four-year payback period.
- They heavily utilize formal methods (Stateright, TLA+) and tools like Antithesis for system verification.
- The support forum, Central Station, has been trained on knowledge base documents, leading to 70% of users being AI agents.
- The engineering stack is moving towards Rust from TypeScript and Go due to performance and agent validation loop benefits.
- The team employs a structured six-week onboarding process, allowing engineers to build what the company needs by week 6.
- A major learning from the October security incident was the necessity of "hacking" themselves continuously and prioritizing public security disclosure.

## Why it matters
Software engineers and data practitioners should care because Railway demonstrates how a small team can build and scale complex, high-performance infrastructure while integrating advanced practices like formal verification and AI-driven workflows.
