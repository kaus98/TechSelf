---
title: "Rewirable Circuits in Transformers with Loom Attention"
article: "rewirable-circuits-in-transformers-with-loom-attention-b14f77dc.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2611.30634"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:14:29+00:00"
---

# Summary: Rewirable Circuits in Transformers with Loom Attention

## Summary
LoomFormer introduces loom attention, a dual-stream architecture that makes Transformer circuits rewirable by allowing heads to choose both which tokens to attend to (horizontal) and which earlier heads to read from (vertical) at every token. This is implemented using a normalized and gated linear attention over a per-token matrix memory, which stores compressed head outputs. LoomFormer achieves performance comparable to Transformers trained with significantly more compute, adding only 2.0–3.7% FLOPs while matching or surpassing baselines like mHC-Pythia-2.8B.

## Key points
- LoomFormer uses a dual-stream architecture: a vector stream (carrying control) and a matrix stream (carrying content).
- Loom attention allows heads to choose vertical connections (which earlier heads to read from) alongside horizontal token attention.
- The architecture is implemented via normalized and gated linear attention over a per-token matrix memory.
- LoomFormer matches Transformers trained with over 3× compute and recent baselines trained with $\sim$1.7–2.8× compute.
- Trained on 300B tokens, LoomPythia-2.8B achieves $\sim$1.6× the average downstream gain of mHC-Pythia-2.8B over Pythia-2.8B.
- The architecture is rewirable, meaning it can realize different wiring patterns per token, unlike standard node-gated Transformers.
- Naive loom attention achieves full rewiring with one head per reader, but LoomFormer optimizes this with matrix memory.

## Why it matters
Software engineers and data practitioners should care because LoomFormer offers a path to significantly boost model efficiency and performance by making the internal computational circuits of Transformers dynamically rewirable per token.
