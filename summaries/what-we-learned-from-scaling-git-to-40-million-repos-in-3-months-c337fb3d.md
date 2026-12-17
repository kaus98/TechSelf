---
title: "What we learned from scaling Git to 40 million repos in 3 months"
article: "what-we-learned-from-scaling-git-to-40-million-repos-in-3-months-c337fb3d.md"
source: "Cloudflare Blog"
url: "https://blog.cloudflare.com/scaling-artifacts-to-40-million-repos/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:41:14+00:00"
---

# Summary: What we learned from scaling Git to 40 million repos in 3 months

## Summary
Cloudflare's Artifacts has scaled to over 40 million repositories in 90 days, handling approximately 1.5 billion operations monthly, driven by high creation rates (peaking at 750,000 daily) and heavy API usage. This scale was achieved by building Artifacts on Cloudflare Durable Objects, ensuring near-instant creation and strict isolation for every repository. The infrastructure was further optimized by rewriting the Git engine from Zig to TypeScript, enabling end-to-end streaming and maintaining performance within the 128 MB memory limit.

## Key points
*   Artifacts has grown to over 40 million repositories in 90 days, processing about 1.5 billion operations per month.
*   High workload includes up to 750,000 new repos daily, with a median size of ~120 KB.
*   Direct API reads (readFile, readTree) have grown over 200x since early September, reaching over 30 million daily operations at 42ms p50.
*   Every repository is backed by its own Durable Object, providing isolated compute and embedded SQLite storage.
*   Repo-scoped tokens are minted hundreds of millions of times monthly, making authentication a second busiest operation.
*   The Git engine was rewritten from Zig to TypeScript (`gitty-js`) while maintaining the streaming design.
*   The new TypeScript engine streams pushes directly into SQLite, avoiding in-memory bottlenecks.
*   Local development capabilities allow testing against production-like events and operations before deployment.

## Why it matters
Software engineers and data practitioners should care because this architecture provides the foundation for building highly scalable, agent-driven development workflows with guaranteed isolation and low-latency access to version control data.
