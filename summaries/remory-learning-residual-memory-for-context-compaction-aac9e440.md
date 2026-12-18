---
title: "REMORY: Learning Residual Memory for Context Compaction"
article: "remory-learning-residual-memory-for-context-compaction-aac9e440.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2610.11287"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T12:08:47+00:00"
---

# Summary: REMORY: Learning Residual Memory for Context Compaction

## Summary
REMORY introduces a neural memory network that supplements a textual summary with a bounded sequence of soft memory tokens to aid context compaction in long-horizon agents. This network generates tokens conditioned on the summary, forming a residual connection along the sequence dimension, which helps a frozen LLM approximate the full-context continuation. On SummHay, REMORY improves source attribution while maintaining nearly unchanged insight coverage, and across agent benchmarks, it shows consistent gains for Qwen3.8-27B and GLM-5.3-Flash, reducing tool errors.

## Key points
- REMORY generates soft memory tokens conditioned on the summary and appends them after it, acting as a residual connection.
- The memory network uses frozen actor features and learned queries with gated cross-attention to the summary.
- For each block of up to 1,024 source positions, 64 soft tokens are produced, bounded to 4,096 slots.
- Training involves two stages: Stage I (reconstruction) to preserve source information, and Stage II (summary-conditioned continuation) to predict subsequent responses.
- On SummHay, REMORY increases citation F1 by 4.04 points and the joint score by 3.55, with minimal coverage change.
- Qwen3.8-27B and GLM-5.3-Flash show consistent gains across long-horizon agent benchmarks.
- REMORY reduces repeated tool outputs and tool errors on BrowseComp and Terminal-Bench 2.1.
- The network has 1.94B trainable parameters for Qwen3.8-27B and 1.502B for GLM-5.3-Flash.

## Why it matters
Software engineers and data practitioners working with large language models in multi-step agents should care because REMORY provides a superior mechanism for context compaction compared to text summaries alone, leading to better performance and efficiency.
