---
title: "EP235: Classic RAG, GraphRAG & Agentic RAG"
article: "ep235-classic-rag-graphrag-agentic-rag-baca1296.md"
source: "ByteByteGo (System Design Newsletter)"
url: "https://blog.bytebytego.com/p/ep235-classic-rag-graphrag-and-agentic"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:05:29+00:00"
---

# Summary: EP235: Classic RAG, GraphRAG & Agentic RAG

## Summary
This article details three advanced Retrieval-Augmented Generation (RAG) patterns—Classic, Graph, and Agentic RAG—alongside architectural concepts like Monolithic vs. Microservices. Classic RAG chunks documents for vector retrieval, while GraphRAG uses nodes and edges in a graph database. Agentic RAG iteratively fetches and evaluates information until sufficient evidence is gathered to answer a user's task.

## Key points
- **Classic RAG:** Chunks documents, converts them to embeddings stored in a vector index, and retrieves context for the LLM.
- **GraphRAG:** Organizes knowledge as entities (nodes) and relationships (edges) in a graph database for retrieval.
- **Agentic RAG:** An agent repeatedly fetches and evaluates information, updating its search based on sufficiency until the goal is met.
- **Monolithic Architecture:** The entire application is deployed as a single unit with a shared codebase and database, making it easy to develop but hard to scale.
- **Microservices Architecture:** The application is divided into small, independently deployable services, typically managed via an API gateway.
- **Agentic AI:** Works towards a goal through a continuous loop: Gather context $\rightarrow$ Draft plan $\rightarrow$ Act $\rightarrow$ Collect results $\rightarrow$ Evaluate $\rightarrow$ Update plan $\rightarrow$ Goal completion.
- **Memory Types:** Short-Term Memory (Context Window) is the working memory for a single call, while Long-Term Memory (External Storage) persists across sessions.

## Why it matters
Software engineers and data practitioners should care because these patterns provide blueprints for building robust, scalable, and context-aware AI applications, allowing them to choose the right retrieval strategy for their specific needs.
