---
title: "Airbnb’s Same-Day Bug Fix Pipeline for Prod LLMs"
article: "airbnb-s-same-day-bug-fix-pipeline-for-prod-llms-2d89a39c.md"
source: "ByteByteGo (System Design Newsletter)"
url: "https://blog.bytebytego.com/p/airbnbs-same-day-bug-fix-pipeline"
model: "Gemma-4-E4B"
generated_at: "2026-12-15T10:10:18+00:00"
---

# Summary: Airbnb’s Same-Day Bug Fix Pipeline for Prod LLMs

## Summary
Airbnb faced challenges in rapidly improving LLMs due to the difficulty in reliably measuring whether a change improved or degraded performance. The team addressed this by building a solution that combines reliable evaluation with smaller model updates, notably by implementing per-sample caching for evaluation results. This system manages two types of uncertainty—aleatoric (task ambiguity) and epistemic (model limitations)—and allows engineers to detect improvements often as small as 1 to 3%. The outcome is a faster, more dependable pipeline where evaluation is reproducible and targeted investigation is possible.

## Key points
*   **Evaluation Difficulty:** Standard LLM evaluation is inconsistent because LLM judges can assign different scores to identical answers, and generated reference answers can change.
*   **Uncertainty Types:** The process separates aleatoric uncertainty (ambiguity in the task/input) from epistemic uncertainty (limitations in the model or judge's knowledge).
*   **Caching Implementation:** Per-sample caching was introduced to reuse results, identifying cache keys based on sample, configuration, model output, and metric.
*   **Cached Items:** The system caches both Reference answers and Judge scores to ensure measurements are reproducible.
*   **Efficiency Gains:** Caching avoids unnecessary work, especially when candidates only change a subset
