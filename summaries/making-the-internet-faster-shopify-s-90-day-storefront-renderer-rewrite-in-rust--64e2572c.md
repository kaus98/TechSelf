---
title: "Making the internet faster: Shopify’s 90-day Storefront Renderer rewrite in Rust (2026) - Shopify"
article: "making-the-internet-faster-shopify-s-90-day-storefront-renderer-rewrite-in-rust--64e2572c.md"
source: "Shopify Engineering"
url: "https://shopify.engineering/rust"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:48:48+00:00"
---

# Summary: Making the internet faster: Shopify’s 90-day Storefront Renderer rewrite in Rust (2026) - Shopify

## Summary
Shopify successfully rewrote its critical Storefront Renderer from Ruby to Rust in 90 days to achieve significant performance gains ahead of Black Friday. The process involved building a closed-loop software factory where AI agents implemented features while concurrently discovering new required behaviors. By the deadline, the Rust renderer was serving tens of billions of daily requests, achieving half the CPU utilization and half the median response time compared to the old system.

## Key points
- The rewrite targeted the Storefront Renderer, which powers 5.5% of all websites and over 14% of US ecommerce on Shopify.
- The core challenge was ensuring correctness by matching the exact bytes rendered by the legacy Ruby system across a complex, multi-tenant application.
- The process utilized the Strangler Fig pattern, running both renderers side-by-side behind Envoy routing for incremental cutover.
- A shared, language-agnostic JSON contract defines specs using a Given-When-Then format, allowing judgment against any implementation.
- The closed-loop factory involved agents implementing failing specs and discovering new ones via differential testing against production traffic.
- The system handles five interacting layers in rendering, including 300+ domain-specific objects and theme logic.
- Initial progress saw the Rust renderer pass its first 20 specs on the first day of the final implementation week.

## Why it matters
Software engineers and data practitioners working on high-throughput, legacy systems should care because this demonstrates a robust, AI-assisted methodology for safely rewriting massive codebases while maintaining absolute behavioral parity.
