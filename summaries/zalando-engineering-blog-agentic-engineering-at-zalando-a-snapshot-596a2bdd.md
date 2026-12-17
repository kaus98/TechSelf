---
title: "Zalando Engineering Blog - Agentic Engineering at Zalando: a snapshot"
article: "zalando-engineering-blog-agentic-engineering-at-zalando-a-snapshot-596a2bdd.md"
source: "Zalando Engineering"
url: "https://engineering.zalando.com/posts/2026/08/agentic-engineering-at-zalando-a-snapshot.html"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:45:52+00:00"
---

# Summary: Zalando Engineering Blog - Agentic Engineering at Zalando: a snapshot

## Summary
Zalando has been actively implementing Agentic Engineering across over 250 engineering teams, observing value in areas like product data enrichment, search quality assessment, and frontend migrations. Key technical implementations include deploying a LiteLLM-based API proxy for vendor-independent LLM access and building a feature-rich CLI tool complemented by a Chat UI. The outcome shows significant impact, such as a 20-40% reduction in PR lead time via risk-based approval and observable changes in code complexity metrics.

## Key points
- **LLM Proxy:** Deployed a LiteLLM-based API proxy in January 2024, supporting OpenAI, AWS Bedrock, and Google Vertex, allowing easy model experimentation.
- **Proxy Features:** Includes pre-call hooks (for version enforcement) and post-call hooks (for anonymized cost tracking), and supports auto-injection of prompt caching checkpoints.
- **Tooling Ecosystem:** The API is complemented by a Chat UI and a custom CLI tool featuring image generation, interactive chat, and agent mode with MCP support.
- **Vendor Independence:** The proxy enables users to choose tools (like opencode or pi) based on preference, facilitating transitions between models and tools.
- **PR Impact:** AI coding has led to an increase in PR sizes (especially in the [500,1k) and [1k,2k) buckets) and a 20-40% reduction in PR lead time via risk-based approval.
- **Code Complexity:** Analysis across four codebases shows inflection points in Cyclomatic Complexity Number (CCN) coinciding with agent adoption, with quick growth seen in fully agent-driven projects.
- **Risk-Based Approval:** The bot assesses PR risk (low, medium, high) based on production incident drivers, automatically approving 33% of PRs.
- **Tooling Challenges:** Common issues addressed include generic User-Agent headers and lack of custom auth commands, which are mitigated by local proxy injection and custom plugins.

## Why it matters
Software engineers and data practitioners should care because Zalando's experience provides a blueprint for building robust, vendor-agnostic LLM infrastructure and quantifying the tangible impact of AI tooling on development velocity and code quality.
