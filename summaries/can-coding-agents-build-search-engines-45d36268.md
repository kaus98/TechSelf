---
title: "Can Coding Agents Build Search Engines?"
article: "can-coding-agents-build-search-engines-45d36268.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2612.16984"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T18:54:18+00:00"
---

# Summary: Can Coding Agents Build Search Engines?

## Summary
The paper introduces Search-Engine Bench, the first benchmark designed to evaluate coding agents' ability to autonomously build and optimize search engines across 47 realistic tasks. These tasks cover the modern search stack, including pipeline building, model training, and RAG system development, with evaluation split between interactive development and isolated testing. While agents generally produce executable solutions, the results show significant limitations in adapting to specific requirements, balancing quality/latency, leveraging feedback, and generalizing to unseen queries.

## Key points
- **Search-Engine Bench:** The first benchmark comprising 47 realistic tasks for evaluating coding agents in search engine development.
- **Task Scope:** Tasks span building/optimizing search pipelines, training backbone models, and developing Retrieval-Augmented Generation (RAG) systems.
- **Evaluation Protocol:** Agents develop interactively on public data and are then isolated for evaluation on private held-out queries.
- **Top Performer:** Claude Fable 5.2 paired with Claude Code achieved the highest Score@1 at 52.7%.
- **General Performance:** Most other evaluated configurations scored below 50%, with all open-weight models scoring below 30%.
- **Bottlenecks Identified:** Four key limitations include failing to tailor system designs, poor quality/latency trade-off, limited use of validation feedback, and overfitting to public validation sets.
- **Benchmark Composition:** Tasks cover 31 Core Search Pipeline, 8 Model Training, and 8 RAG stages across heterogeneous data types (e.g., Text, Structured Code).

## Why it matters
Software engineers and data practitioners building or evaluating coding agents should care because this benchmark provides a standardized, rigorous measure of an agent's true capability in complex, real-world search system engineering.
