---
title: "Shipping WebMCP tools for storefronts and Checkout (2026) - Shopify"
article: "shipping-webmcp-tools-for-storefronts-and-checkout-2026-shopify-1fee0829.md"
source: "Shopify Engineering"
url: "https://shopify.engineering/webmcp"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:14:05+00:00"
---

# Summary: Shipping WebMCP tools for storefronts and Checkout (2026) - Shopify

## Summary
Shopify shipped WebMCP tools to all Liquid storefronts in August and extended them to Checkout in September, enabling agents to guide buyers through checkout in co-browsing mode. WebMCP significantly improves agentic experiences by allowing direct tool calls with structured schemas, leading to benchmarks showing 2.7x faster performance and 58% lower cost compared to browser automation. The implementation involved revamping tool calls to synchronize client/server state using Standard Actions and leveraging UCP schemas for standardized interactions.

## Key points
- WebMCP supports three interaction modes: Server-side, Embedding, and Co-browsing.
- Co-browsing is highlighted as crucial for maintaining brand identity and relationships within agentic experiences.
- WebMCP fixes issues in co-browsing by allowing direct tool calls with structured schemas, removing guesswork from agentic actuation.
- A checkout benchmark showed WebMCP running 2.7x faster and 58% cheaper than browser automation (10.3s vs 27.4s).
- Implementation involved using Standard Actions to ensure client-side/server-side state synchronization (e.g., cart modifications).
- Tools were implemented using UCP schemas, enabling reuse across server-side and browser-based agents.
- Evaluation uses deterministic tests and eval tests against various agents, running via the Chrome team's WebMCP evals project.
- A key fix involved replacing simple tool descriptions with full state inputs/outputs (using UCP's `create_cart`/`update_cart`) to reduce agent redundancy.

## Why it matters
Software engineers and data practitioners should care because WebMCP provides a standardized, high-performance framework for building reliable, structured agentic experiences across storefronts and checkout flows. This allows for the use of simpler, cheaper models while achieving robust, human-like interaction quality.
