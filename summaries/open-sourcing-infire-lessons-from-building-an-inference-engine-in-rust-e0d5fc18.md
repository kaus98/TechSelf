---
title: "Open-sourcing Infire: Lessons from building an inference engine in Rust"
article: "open-sourcing-infire-lessons-from-building-an-inference-engine-in-rust-e0d5fc18.md"
source: "Cloudflare Blog"
url: "https://blog.cloudflare.com/open-sourcing-infire/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:59:05+00:00"
---

# Summary: Open-sourcing Infire: Lessons from building an inference engine in Rust

## Summary
Infire, Cloudflare's high-performance inference engine built in Rust, was developed to increase throughput per GPU, allowing the serving of workloads with fewer GPUs without sacrificing latency. The engine has been refined to support newer models, including Meta's Llama 4, which required multi-GPU weight distribution. By implementing disaggregated prefill/decode, Infire achieved up to ~44% faster prefill and ~14% faster decode compared to SGLang 0.5.18 on Kimi K2.7 Code, leading to lower time-to-first-token.

## Key points
- Infire is a high-performance inference engine built in Rust, offering better control over batching, memory use, and CUDA kernels compared to using many open-source projects.
- It supports newer models, notably Meta's Llama 4, which necessitated distributing weights and computation across multiple GPUs.
- The engine supports Kimi K2.5, which uses Multi-head Latent Attention (MLA) instead of caching full KV vectors.
- Through kernel tuning and pipeline parallelism improvements, Infire achieved up to ~44% faster prefill and ~14% faster decode when benchmarked against SGLang 0.5.18 on 8x H200 GPUs.
- Infire utilizes a disaggregated architecture split into three servers: a router, a prefill server, and a decode server.
- The disaggregated setup uses RDMA-capable interfaces for transferring the KV cache between the prefill and decode servers.
- The prefill server prepares the KV cache, and the decode server determines the destination information before the transfer occurs.

## Why it matters
Software engineers and data practitioners building high-throughput AI services should care because Infire provides a reference implementation demonstrating how to achieve significant performance gains through custom engine design and architectural separation.
