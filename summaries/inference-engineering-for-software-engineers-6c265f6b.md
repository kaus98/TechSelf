---
title: "Inference engineering for software engineers"
article: "inference-engineering-for-software-engineers-6c265f6b.md"
source: "The Pragmatic Engineer"
url: "https://newsletter.pragmaticengineer.com/p/inference-engineering-for-software-engineers"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:35:53+00:00"
---

# Summary: Inference engineering for software engineers

## Summary
Inference engineering involves practical practices for managing LLM deployments, often moving from frontier lab APIs to specialized inference providers to reduce costs and gain control. Companies are seeing significant cost reductions, such as Pinterest's 90% cut, by adopting open models hosted by providers like Modal, Fireworks AI, and Baseten. The transition involves initial API swaps (multi-tenant setup) before potentially moving to dedicated GPUs to address issues like tail latencies and rate limits.

## Key points
- **Inference Providers vs. AI Labs:** Providers host open-weight models on GPU infrastructure, unlike frontier labs that train their own frontier models.
- **Provider Strategies:** Modal focuses on programmable cloud infrastructure; Fireworks specializes in dedicated deployments with fine-tuning; Baseten offers an all-in-one platform for building agents.
- **Switching Drivers:** The primary reasons to switch are reducing costs, gaining control over latency, and enabling model customization/fine-tuning.
- **Stage #1 (Multi-tenant API):** Easiest onboarding by swapping frontier APIs, but can suffer from latency and caching issues under high load.
- **Stage #2 (Dedicated GPUs):** Offers granular control over model size, interactivity vs. throughput, and KV cache sizing.
- **Speculative Decoding:** A technique to boost inference performance by using a Speculator during the decode phase.
- **Uptime Concern:** Frontier labs show varying uptime (e.g., Anthropic at 99.5%, OpenAI at 99.97%), which can be below the desired 99.99%+.

## Why it matters
Software engineers and data practitioners should care because inference engineering provides the necessary toolkit to move beyond simple API calls, allowing them to optimize LLM deployments for cost, performance predictability, and specific business requirements.
