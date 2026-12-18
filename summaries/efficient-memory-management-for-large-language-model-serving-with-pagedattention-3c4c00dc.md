---
title: "Efficient Memory Management for Large Language Model Serving with PagedAttention"
article: "efficient-memory-management-for-large-language-model-serving-with-pagedattention-3c4c00dc.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2309.06180"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T12:02:29+00:00"
---

# Summary: Efficient Memory Management for Large Language Model Serving with PagedAttention

## Summary
vLLM is an LLM serving system that achieves near-zero waste in KV cache memory and allows for flexible KV cache sharing across and within requests. Evaluations demonstrate that vLLM boosts LLM serving throughput by 2-4× compared to state-of-the-art systems like FasterTransformer and Orca, while maintaining the same latency. This improvement is particularly significant for longer sequences, larger models, and more complex decoding algorithms.

## Key points
- **Goal:** Improve LLM serving throughput by efficiently managing the memory used by the KV cache.
- **Problem with existing systems:** They suffer from internal and external memory fragmentation due to contiguous memory allocation and cannot exploit memory sharing across sequences/requests.
- **Proposed Solution:** PagedAttention, which divides the KV cache into fixed-size blocks, allowing non-contiguous storage inspired by OS virtual memory.
- **vLLM Implementation:** A distributed LLM serving engine built on PagedAttention, utilizing block-level memory management and preemptive request scheduling.
- **Performance:** Achieves near-zero waste in KV cache memory.
- **Throughput Gain:** Improves throughput by 2-4× over state-of-the-art systems.
- **Benefits:** Alleviates internal fragmentation (by using small blocks) and eliminates external fragmentation.
- **Sharing:** Enables memory sharing at the granularity of a block across sequences and requests.

## Why it matters
Software engineers and data practitioners working on LLM infrastructure should care because vLLM provides a significant, proven performance boost (2-4× throughput) by solving fundamental memory management bottlenecks in LLM serving.
