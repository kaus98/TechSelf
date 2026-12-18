---
title: "LoopMax: Aggressive Speculative Decoding for Looped Transformers"
article: "loopmax-aggressive-speculative-decoding-for-looped-transformers-74ea8106.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2612.11533"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:05:57+00:00"
---

# Summary: LoopMax: Aggressive Speculative Decoding for Looped Transformers

## Summary
LoopMax introduces an aggressive speculative decoding framework tailored for looped Transformers to mitigate decoding latency caused by recurrent computation. The core idea involves reusing the target model's weights and final-loop prefix KV cache to draft multiple tokens in parallel at shallow depth, coupled with speculative verification across recurrent depths. This approach achieves an average 9.9× acceleration over autoregressive decoding across seven benchmarks, with a mean acceptance length exceeding 16 tokens.

## Key points
- LoopMax uses a shallow pass of the target's backbone as the drafter, leveraging the final-loop prefix KV cache for parallel block proposal.
- It introduces speculative verification across recurrent depths, allowing the drafter to propose several blocks for a single full-depth verification pass.
- Shallow target loops provide causal feedback, signaling when a draft is promising enough to extend.
- Under sampling, probabilistic acceptance tests guide the extension of the draft block.
- Evaluation was conducted on Ouro-1.4B, Ouro-2.6B, and Huginn-3.5B across seven benchmarks on an NVIDIA H200.
- Under greedy decoding, LoopMax commits 16.3 tokens per full-depth pass on average, achieving 9.9× speedup.
- Under nucleus sampling (T=1, p=0.7), the mean speedup is 7.67×, improving to 11.10× with shallow agreement extension.
- The framework combines fast, well-aligned drafting with speculative verification to amortize full-depth target computation.

## Why it matters
Software engineers and data practitioners working with large, recurrent Transformer models should care because LoopMax significantly boosts inference throughput, making these parameter-efficient architectures practical for high-speed deployment.
