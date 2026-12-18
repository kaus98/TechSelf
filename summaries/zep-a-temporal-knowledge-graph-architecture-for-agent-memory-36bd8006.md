---
title: "Zep: A Temporal Knowledge Graph Architecture for Agent Memory"
article: "zep-a-temporal-knowledge-graph-architecture-for-agent-memory-36bd8006.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2501.13956"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T12:12:05+00:00"
---

# Summary: Zep: A Temporal Knowledge Graph Architecture for Agent Memory

## Summary
Zep introduces a novel memory layer service for AI agents, built around Graphiti, a temporally-aware knowledge graph engine, which surpasses the state-of-the-art MemGPT in the Deep Memory Retrieval (DMR) benchmark (94.8% vs 93.4%). Zep excels in more challenging evaluations, achieving up to 18.5% accuracy improvement and a 90% reduction in response latency on LongMemEval. This architecture dynamically synthesizes unstructured conversational data and structured business data while maintaining historical relationships, addressing the limitations of static RAG frameworks.

## Key points
- Zep is a memory layer service that outperforms MemGPT in the Deep Memory Retrieval (DMR) benchmark.
- Graphiti is the core component, a temporally-aware knowledge graph engine that dynamically synthesizes data.
- The knowledge graph has three hierarchical tiers: Episode Subgraph, Semantic Entity Subgraph, and Community Subgraph.
- The bi-temporal model uses a chronological timeline ($T$) and a transactional ingestion timeline ($T'$).
- Entity extraction uses a reflection technique and involves embedding entities into a 1024-dimensional vector space for similarity search.
- Facts are integrated using hyper-edges to model complex multi-entity relationships and undergo edge deduplication.
- Temporal extraction allows for handling both absolute and relative timestamps using the episode's reference timestamp ($t_{ref}$).
- The LongMemEval benchmark showed Zep achieving up to 18.5% accuracy improvement while reducing latency by 90%.

## Why it matters
Software engineers and data practitioners working on LLM agents should care because Zep provides a superior, dynamic memory solution capable of handling evolving, real-world enterprise data. This allows agents to maintain complex, long-term context and perform sophisticated temporal reasoning.
