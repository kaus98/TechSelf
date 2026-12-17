---
title: "Meta Long Memory Search Modeling: How Meta Is Scaling Extended History Context for Ads Recommendation Modeling"
article: "meta-long-memory-search-modeling-how-meta-is-scaling-extended-history-context-fo-0b1da702.md"
source: "Meta Engineering"
url: "https://engineering.fb.com/2026/12/04/ml-applications/meta-long-memory-search/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:51:22+00:00"
---

# Summary: Meta Long Memory Search Modeling: How Meta Is Scaling Extended History Context for Ads Recommendation Modeling

## Summary
Meta Long Memory Search Modeling adapts Retrieval-Augmented Generation (RAG) techniques to ads recommendation systems by treating user engagement history as an indexed document corpus. This approach solves challenges like identifying relevant history, resource constraints, and catastrophic forgetting by retrieving only the most pertinent context for each ad request. The implementation delivered a 1% lift in click-through rate on Facebook Feed and Reels and a 1.2% lift in conversion rate, while being 5-10x more compute-efficient than linear history scaling.

## Key points
- The modeling treats engagement history as a document corpus, with ad requests acting as queries.
- It utilizes the four RAG steps: Query (encoding signals like recency/topic), Index (time/topic units), Retrieval, and Augmentation.
- Maximal Marginal Relevance (MMR) is used during retrieval to balance relevance with diversity, preventing the selection of redundant signals.
- Infrastructure optimizations include time-based chunking, compact representations (quantization), and nearest-neighbor search over a vector index.
- Applications include retrieving historical embeddings for online ranking and replaying older training examples to counter forgetting.
- The system achieves 5-10x better modeling ROI compared to linear history scaling while adding minimal serving overhead.

## Why it matters
Software engineers and data practitioners working on large-scale recommendation systems should care because this provides a proven, efficient paradigm for scaling history beyond simple "LastN" windows. It offers a blueprint for selectively injecting long-term context into models without incurring prohibitive computational costs.
