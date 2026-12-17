---
title: "Zalando Engineering Blog - Automating Data Ingestion with a RAG Flywheel"
article: "zalando-engineering-blog-automating-data-ingestion-with-a-rag-flywheel-25e99eae.md"
source: "Zalando Engineering"
url: "https://engineering.zalando.com/posts/2026/10/structure-automating-data-ingestion-with-a-rag-flywheel.html"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:46:13+00:00"
---

# Summary: Zalando Engineering Blog - Automating Data Ingestion with a RAG Flywheel

## Summary
Zalando built a Retrieval-Augmented Generation (RAG) Flywheel to automate the complex process of mapping diverse supplier data schemas into a unified internal format, overcoming the limitations of traditional rule-based matching. The system uses LLMs (like Claude Sonnet) orchestrated via an API to generate smart mapping suggestions, which are then rigorously validated using checks for unknown/missing columns and confidence scores. This continuous learning loop allows the system to move from initial zero-shot deductions to historically informed, highly consistent mappings.

## Key points
- **Problem:** Manually mapping diverse supplier schemas (10-60 columns) to a strict internal schema (55+ columns) is a bottleneck, as traditional methods lack semantic understanding.
- **Architecture:** Utilizes AWS Bedrock, splitting tasks between `Amazon Titan Text Embeddings V2` (vector generation) and a generative model (reasoning).
- **Safety Constraints:** Enforces Zero Temperature (`0.0`) and requires structured output via Tool Use to constrain LLM behavior.
- **API Gatekeeper:** The API performs synchronous validation checks, ensuring all suggested mappings are known source/target columns and that all source columns are covered.
- **Validation Logic:** Checks include verifying the presence of source columns in the uploaded file, target columns in the internal schema, and ensuring full coverage.
- **RAG Flywheel Phases:** Supports a **Zero-Shot** (cold start, pure deduction) and **Retrieval-Augmented** (warm start, leveraging historical mappings) prediction cycle.
- **Prompting:** Uses a foundational `System Prompt` that injects the target schema and defines strict mapping rules (e.g., Null Fallback, Confidence Scoring).

## Why it matters
Software engineers and data practitioners working with varied external data sources (like e-commerce suppliers) should care because this architecture provides a scalable, self-improving solution to eliminate manual schema mapping maintenance.
