---
title: "Testing LLMs on superconductivity research questions"
article: "testing-llms-on-superconductivity-research-questions-d369e5d0.md"
source: "Google Research Blog"
url: "https://research.google/blog/testing-llms-on-superconductivity-research-questions/"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:41:32+00:00"
---

# Summary: Testing LLMs on superconductivity research questions

## Summary
This study tested six Large Language Models (LLMs) on complex questions concerning high-temperature superconductivity to assess their potential as expert research partners. The evaluation, conducted by experts, found that the top performers were NotebookLM and a custom-built system, both utilizing closed ecosystems of certified, quality-controlled sources. These curated systems generally outperformed models drawing from unfiltered web data across multiple metrics, indicating that specialized data grounding is crucial for expert-level scientific performance.

## Key points
- Six LLMs were evaluated: GPT-4o, Perplexity, Claude 3.5, Gemini Advanced Pro 1.5, NotebookLM, and a custom RAG system.
- The test focused on high-temperature superconductors (cuprates) and open research questions in condensed matter physics.
- The two closed systems were built using 15 expert-chosen review articles, which were then filtered down to 1,726 sources.
- Evaluation criteria included Balanced perspective, Comprehensiveness, Conciseness, Evidence, Visual relevance, and Qualitative feedback.
- NotebookLM was the top performer overall, scoring highest for providing evidence, while the custom RAG system was the next highest.
- Models relying on curated references tended to provide more accurate and appropriately referenced answers compared to web-based models.
- Weaknesses noted in all models included poor temporal/contextual understanding and reliance on image captions rather than deep visual analysis.

## Why it matters
Software engineers and data practitioners should care because these results provide a clear blueprint for building trustworthy, specialized AI tools, emphasizing the need for Retrieval-Augmented Generation (RAG) over general web scraping for high-stakes scientific applications.
