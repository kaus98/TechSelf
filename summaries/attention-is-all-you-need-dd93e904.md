---
title: "Attention Is All You Need"
article: "attention-is-all-you-need-dd93e904.md"
source: "Data Science Research Papers"
url: "https://arxiv.org/pdf/1706.03762"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:27:49+00:00"
---

# Summary: Attention Is All You Need

## Summary
The paper proposes the Transformer, a novel network architecture that relies solely on attention mechanisms, completely dispensing with recurrence and convolutions. Experiments demonstrated that the Transformer is superior in quality, more parallelizable, and faster to train than existing models. Specifically, it achieved 28.4 BLEU on WMT 2014 English-to-German translation and a new single-model state-of-the-art BLEU of 41.8 on English-to-French, using only a fraction of the training time of top literature models.

## Key points
- The Transformer eschews recurrence and convolutions, relying entirely on attention mechanisms.
- The architecture consists of stacked encoder and decoder layers.
- The encoder stack uses multi-head self-attention followed by a positionwise fully connected feed-forward network, with residual connections and layer normalization.
- The decoder stack includes the two encoder sub-layers plus a third sub-layer for multi-head attention over the encoder output.
- Scaled Dot-Product Attention computes attention as $\text{Attention}(Q, K, V) = \text{softmax}(\frac{QK^T}{\sqrt{d_k}})V$.
- Multi-Head Attention allows joint attention to different representation subspaces by running $h$ parallel attention layers.
- The model achieved 28.4 BLEU on WMT 2014 English-to-German.
- The model achieved 41.8 BLEU on WMT 2014 English-to-French after training for 3.5 days on eight GPUs.

## Why it matters
Software engineers and data practitioners should care because the Transformer architecture is the foundation for modern, highly parallelizable sequence models, enabling faster training and superior performance across various NLP tasks.
