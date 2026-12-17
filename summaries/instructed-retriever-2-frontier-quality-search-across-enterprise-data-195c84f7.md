---
title: "Instructed-Retriever-2: frontier-quality search across enterprise data"
article: "instructed-retriever-2-frontier-quality-search-across-enterprise-data-195c84f7.md"
source: "Databricks Engineering"
url: "https://www.databricks.com/blog/instructed-retriever-2-frontier-quality-search-across-enterprise-data"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:37:22+00:00"
---

# Summary: Instructed-Retriever-2: frontier-quality search across enterprise data

## Summary
Instructed-Retriever-2 is a single agentic search model from Databricks designed to provide frontier-quality search across enterprise data, including workspace assets, documents, and third-party apps. It achieves this by writing targeted search queries and reranking results, running up to 2x faster than leading frontier models at a fraction of the cost. With the addition of Wide & Deep search, it achieves the highest retrieval score among tested models while maintaining superior speed and efficiency.

## Key points
- Supports search across three domains: enterprise apps (Slack, Jira, Google Drive), workspace assets (tables, dashboards), and documents (Unity Catalog volumes).
- It is more accurate than GPT-6 Luna, Claude Sonnet 5, and Claude Haiku 5.5 at approximately half their latency on its own.
- Wide & Deep search combines parallel query generation (Wide) with iterative follow-up queries (Deep).
- The model is trained using a single lightweight recipe to prevent forgetting and maintain general instruction-following skills.
- Training addresses limited realistic data by synthesizing questions and uses auxiliary tasks to handle hard negatives during reranking.
- With Wide & Deep search, it achieves the highest cross-domain IR Search Index and is up to 4x faster than Gemini 4 Neon.

## Why it matters
Software engineers and data practitioners should care because it provides a highly efficient, unified search backbone for building enterprise AI agents, enabling them to find reliable evidence quickly and affordably across diverse data sources.
