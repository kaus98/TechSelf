---
title: "Building AI Search on Heroku"
article: "building-ai-search-on-heroku-9874e196.md"
source: "Heroku Blog"
url: "https://www.heroku.com/blog/building-ai-search-on-heroku/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:40:41+00:00"
---

# Summary: Building AI Search on Heroku

## Summary
This article details a reference architecture for building production-grade AI Search systems, addressing the common issue where initial vector search results are semantically similar but factually irrelevant. The solution employs a two-stage retrieval process: initial vector search followed by semantic reranking using a cross-encoder model. This architecture utilizes Heroku Managed Inference and Agents alongside Heroku Postgres with pgvector to deliver accurate, high-quality answers, which can be streamed to the user for a responsive experience.

## Key points
- **Two-Stage Retrieval:** Essential for moving beyond semantic proximity to factual accuracy by using a reranking model to score candidates.
- **Indexing Pipeline:** Involves URL $\rightarrow$ Crawl $\rightarrow$ Chunk $\rightarrow$ Embed $\rightarrow$ pgvector.
- **Query Pipeline:** Follows the sequence: Question $\rightarrow$ Embed $\rightarrow$ Vector Search $\rightarrow$ Rerank $\rightarrow$ Claude $\rightarrow$ Answer.
- **Heroku Components:** Utilizes Heroku Managed Inference and Agents for Embeddings (Cohere Embed Multilingual), Reranking (Cohere Rerank 3.5), and Generation (Claude 3.5 Sonnet).
- **Data Storage:** Uses Heroku Postgres with pgvector to store vectors and execute similarity queries.
- **Indexing Heuristic:** A function checks for junk content by comparing HTML length to text content length and checking for common navigation patterns.
- **Chunking Strategy:** Documents are split into 1000 character chunks with 200 characters of overlap, prioritizing paragraph/sentence boundaries.
- **Streaming UX:** Server Sent Events (SSE) are used to stream progress through the RAG steps (embedding, searching, reranking) and the final answer generation.

## Why it matters
Software engineers and data practitioners building RAG applications should care because this architecture provides a battle-tested blueprint to significantly improve the accuracy of their search results, moving them from a demo state to a production-ready enterprise solution.
