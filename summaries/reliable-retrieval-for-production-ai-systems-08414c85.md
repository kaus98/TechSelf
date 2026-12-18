---
title: "Reliable Retrieval for Production AI Systems"
article: "reliable-retrieval-for-production-ai-systems-08414c85.md"
source: "InfoQ"
url: "https://www.infoq.com/presentations/production-rag-retrieval-architecture-evals/?utm_campaign=infoq_content&utm_source=infoq&utm_medium=feed&utm_term=global"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:36:31+00:00"
---

# Summary: Reliable Retrieval for Production AI Systems

## Summary
Lan Chu details how to build production-grade enterprise Retrieval-Augmented Generation (RAG) systems, moving beyond basic prototypes using real-world experience from Rabobank. Key improvements include replacing naive OCR with agentic multimodal parsing and encoding non-textual temporal signals to combat outdated retrieval. The outcome is a system with high retrieval accuracy (e.g., 90% achieved from 72% using agentic extraction) and robust observability for strict governance.

## Key points
- The system is an AI research assistant built for a bank, accessing over 10,000 documents and external APIs, currently serving 300 users.
- The RAG pipeline consists of a data ingestion pipeline, an inference layer (using FastAPI), and an observability/monitoring layer.
- Document parsing is critical; using agentic document understanding (combining OCR with vision language model reasoning) improved retrieval accuracy by 16% (from 72% to 90%).
- Chunking is necessary to mitigate "context rot" and manage costs, even with large LLM context windows.
- Chunking must fit within both the LLM and embedding model context windows (embedding model max around 8,000 tokens).
- Benchmarking showed that structured chunking provided the strongest performance, achieving 93% accuracy in one configuration tested.
- Observability allows tracking every trace, span, and RAG evaluation metric.

## Why it matters
Software engineers and data practitioners building enterprise AI systems should care because these techniques are necessary to move RAG from a functional demo to a reliable, governed, and high-performing production asset.
