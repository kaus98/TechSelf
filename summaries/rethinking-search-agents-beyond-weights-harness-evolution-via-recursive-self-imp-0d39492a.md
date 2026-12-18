---
title: "Rethinking Search Agents Beyond Weights: Harness Evolution via Recursive Self-Improvement"
article: "rethinking-search-agents-beyond-weights-harness-evolution-via-recursive-self-imp-0d39492a.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2612.15230"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:14:18+00:00"
---

# Summary: Rethinking Search Agents Beyond Weights: Harness Evolution via Recursive Self-Improvement

## Summary
SearchEvo introduces a framework for Harness Recursive Self-Improvement (Harness RSI) specifically designed to overcome challenges in open-web search, such as verification noise and causal ambiguity. It utilizes a seven-layer decomposition, separating four evolvable execution layers from three locked evaluation layers, and employs a bottom-up, ledger-guided evolution loop. When evaluated on DRACO, SearchEvo improves scores by up to 10.1 points over the strongest external baseline, while also reducing tool calls by up to 6.9 times and lowering end-to-end cost by up to 57%.

## Key points
- **Seven-layer decomposition:** Separates three Locked Evaluation Layers (Sandbox, Gateway, Judge) from four causally ordered Evolvable Execution Layers (Retrieval Tools, Evidence Memory, Loop Control, Research Planning).
- **Evolution Loop:** Operates on a 25% practice split, performing bottom-up diagnosis using judge-independent signals.
- **Edit Mechanism:** Applies ledger-guided single-layer edits, proposing specific gains before evaluation.
- **Acceptance Gate:** Uses a three-state gate (Accept, Reject, Invalidate) to manage candidate updates based on practice set performance.
- **Performance Gains:** On DRACO, SearchEvo improves scores by up to 10.1 points over the strongest external baseline.
- **Efficiency Gains:** Tool calls are reduced by up to 6.9 times, and end-to-end cost is lowered by up to 57%.
- **Uncapped Evolution:** DeepSeek-V4.1-Flash-1017 reaches 82.4 on ResearchRubrics and 88.3% accuracy on BrowseComp.
- **Zero-Shot Transfer:** Harnesses evolved on DRACO transfer to ResearchRubrics yielding zero-shot gains of up to 15.9 points.

## Why it matters
Software engineers and data practitioners working with LLM agents for complex tasks should care because SearchEvo provides a robust, systematic method to automatically optimize the agent's runtime logic (the harness) without retraining the model weights. This leads to significant, measurable improvements in performance and efficiency across various open-web search benchmarks.
