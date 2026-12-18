---
title: "MIRIX-2.0: Multi-Agent Memory System"
article: "mirix-2-0-multi-agent-memory-system-bdaa122b.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2611.12068"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:08:05+00:00"
---

# Summary: MIRIX-2.0: Multi-Agent Memory System

## Summary
MIRIX-2.0 is a practical, accurate, and efficient multi-agent memory system designed to address the limitations of existing LLM memory solutions. It achieves high accuracy, reaching 91.4% on LoCoMo and leading the strongest baseline by 14.3 points on LongMemEval-S. The system uses six typed memory agents writing to a typed evidence plane, indexed by a provenance hypergraph, and employs AutoDream for consolidation, resulting in superior performance across various benchmarks.

## Key points
- **System Architecture:** Features six typed memory agents managed by a Meta Memory Manager, writing to a typed evidence plane (system of record).
- **Indexing:** A provenance hypergraph indexes episodic and semantic records using n-ary frames that cite their source rows.
- **Retrieval:** Retrieval operates under explicit budgets, ensuring the inspected evidence size remains bounded regardless of history length.
- **Consolidation (AutoDream):** Merges duplicate anchors outside the write path and distills task sessions into reusable skills.
- **Accuracy:** Achieves 91.4% on LoCoMo and 72.6% on LongMemEval-S, outperforming baselines.
- **Procedural Performance:** Yields the highest mean success on ALFWorld and WebShop, reaching 49.2% on MetaClaw-Bench.
- **Practicality:** Requires no fine-tuning and runs with both closed and open models.
- **Efficiency:** Answers faster than HyperMem on all five timed benchmarks when AutoDream is disabled.

## Why it matters
Software engineers and data practitioners working with LLM agents should care because MIRIX-2.0 provides a robust, ready-to-deploy framework that balances the critical requirements of memory: accuracy, practicality, and efficiency.
