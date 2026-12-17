---
title: "Designing a Generalized Ads Marketplace Platform"
article: "designing-a-generalized-ads-marketplace-platform-869ba2a5.md"
source: "Uber Engineering"
url: "https://www.uber.com/blog/designing-ads-marketplace/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:55:13+00:00"
---

# Summary: Designing a Generalized Ads Marketplace Platform

## Summary
Uber Ads evolved from a centralized Sponsored Listings architecture to a generalized marketplace platform to handle diverse ad formats, supply sources, and buying models. Key architectural decisions include separating responsibilities into Supply, Marketplace, and Demand layers, standardizing orchestration via the AdSpec, and using an extension-based request model for contextual data. This design allows the platform to support heterogeneous needs while maintaining a single shared codebase, leading to greater flexibility and operational scalability.

## Key points
- **Architecture:** Explicit separation into Supply, Marketplace, and Demand layers, resembling an ad exchange.
- **Supply Layer:** Converts surface requests into normalized marketplace requests, providing surface-specific context.
- **Marketplace Layer:** Orchestrates requests, selects auction/deal strategies, and invokes eligible demand providers while remaining product-agnostic.
- **Demand Providers:** Retrieve and evaluate ads, compute signals (pCTR, pCTO), and calculate bids based on the requested buying model.
- **AdSpec:** A normalized abstraction containing essential orchestration data (e.g., ad slots count, cost model) populated by the supply layer.
- **Extension-Based Request Model:** Allows surface-specific contextual data to be passed as isolated extensions, preventing schema bloat.
- **API Boundary:** Adopted page-level endpoints to balance flexibility with operational simplicity across heterogeneous serving flows.
- **Deal Strategies:** Supports auction-based (e.g., first/second-price PM) and waterfall/preferred deals flows.

## Why it matters
Software engineers and data practitioners working on ad tech platforms should care because this generalized design pattern provides a robust, scalable blueprint for handling rapid product diversification without monolithic code changes.
