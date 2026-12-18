---
title: "TeleChat to Xing4: Advancing Frontier Agentic Models on Domestic Chips and Frameworks"
article: "telechat-to-xing4-advancing-frontier-agentic-models-on-domestic-chips-and-framew-9bb31303.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2611.22115"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:19:54+00:00"
---

# Summary: TeleChat to Xing4: Advancing Frontier Agentic Models on Domestic Chips and Frameworks

## Summary
Xing 4 is a series of large language models extending the TeleChat lineage, specifically engineered for efficient training and agentic workloads on domestic Ascend chips and MindSpore frameworks. Key advancements include a representative 285B MoE configuration utilizing Multi-head Latent Attention (MLA) with DeepSeek Sparse Attention (DSA) for long contexts, and a 29B MoE member supporting 256K tokens with only 4B activated parameters per token. These innovations, supported by HyperParallel optimizations and the TeleGym platform, result in significant performance gains, such as 4.68x prefill throughput improvement in simulations.

## Key points
- **Model:** Xing 4 series, extending TeleChat, targeting long-context reasoning and agentic applications.
- **Representative Configuration:** 285B MoE member, activating 17B parameters per token, supporting 1M-token contexts.
- **Open-Sourced Member:** Xing4.0-29B-A4B, featuring 29B total parameters and 4B activated parameters per token, native 256K context support.
- **Architecture:** Combines Multi-head Latent Attention (MLA) with DeepSeek Sparse Attention (DSA) and uses a wider, shallower Mixture-of-Experts (MoE) topology.
- **Pretraining Infrastructure:** Built on MindSpore HyperParallel, featuring Topology-aware Hybrid Sharded Data Parallelism (HSDP) and Owner-based Muon execution.
- **Performance Metrics:** MLA with DSA achieves 4.68x prefill throughput over MLA alone at 256K context length.
- **Post-Training Framework:** TeleGym provides a unified agent execution platform supporting disaggregated asynchronous execution, bounded oversampling, and partial rollout.
- **Hardware Scale:** The 285B model was pretrained on 8,192 Ascend 910C cards.

## Why it matters
Software engineers and data practitioners working in the domestic Chinese AI ecosystem should care because this work provides a concrete, high-performance blueprint for building frontier agentic models specifically optimized for Ascend hardware using MindSpore.
