---
title: "Stable Gated DeltaNet-2: Understanding and Mitigating Recurrent State Instability"
article: "stable-gated-deltanet-2-understanding-and-mitigating-recurrent-state-instability-977520d8.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2611.34051"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:18:58+00:00"
---

# Summary: Stable Gated DeltaNet-2: Understanding and Mitigating Recurrent State Instability

## Summary
Gated DeltaNet-2 (GDN-2) enhances recurrent state expressiveness by using independent channel-wise erase and write gates, but it suffers from training instability during long-context training due to an asymmetry between reading and modification during erasure. This asymmetry creates non-normal erase operators that cause directional gains to accumulate, leading to exponential state growth. The authors propose KDA+, which incorporates symmetric erasure from Kimi Delta Attention (KDA) and adds decay-regulated residual writing. KDA+ achieves stable training, boosting the 128K average RULER score by 6.80 points and improving downstream accuracy by 0.62 points compared to GDN-2.

## Key points
- GDN-2 uses independent channel-wise erase ($b_t$) and write ($w_t$) gates, improving state update expressiveness over shared gates.
- The instability in GDN-2 stems from the asymmetry between reading and modification directions during erasure, yielding non-normal erase operators.
- This asymmetry causes directional gains to accumulate across tokens, leading to exponential state growth even without new writes.
- KDA+ introduces symmetric erasure, aligning reading and modification directions to ensure non-expansive state propagation.
- KDA+ also incorporates a decay-regulated residual writing path to maintain writing flexibility.
- Theoretically, KDA+ establishes a T upper bound on recurrent state growth while supporting chunkwise parallel computation.
- Experiments on 1.6B parameter models show KDA+ achieves stable training alongside improved long-context retrieval.
- Compared to GDN-2, KDA+ improves the 128K average RULER score by 6.80 points (recurrent setting) and average accuracy by 0.62 points (hybrid setting).

## Why it matters
Software engineers and data practitioners working on long-context LLMs should care because KDA+ provides a proven, stable mechanism to prevent catastrophic recurrent state explosion in advanced linear attention models like GDN-2.
