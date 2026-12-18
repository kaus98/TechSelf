---
title: "Antom 3-in-1 Transformer: A Payment Foundation Model"
article: "antom-3-in-1-transformer-a-payment-foundation-model-4fc6654f.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2611.25403"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T18:51:51+00:00"
---

# Summary: Antom 3-in-1 Transformer: A Payment Foundation Model

## Summary
Antom 3-in-1 Transformer is a payment foundation model integrating sequence, tabular, and graph representations for payment risk detection, featuring approximately 7B parameters with 1.7B activated per task route. Pretraining on Ant International’s internal data yields significant benefits, improving the target business metric by 34.5% in cross-business transfer experiments and outperforming full-label scratch baselines with only 25% of the labels. In a four-month online experiment, the model successfully reduced the overall loss rate by 37.88% compared to XGB-Online.

## Key points
- Integrates three modalities: sequence (behavioral history), tabular (transaction attributes/business features), and graph (user relationships).
- Total parameters: $\approx 7$ Billion; Activated parameters per task route: $\approx 1.7$ Billion.
- Pretraining utilizes sequence contrastive learning and graph contrastive learning.
- Cross-business transfer experiment showed a 34.5% improvement in the target business metric over scratch training.
- With only 25% of training labels, the model outperformed the full-label scratch baseline in AP and Recall@0.5%.
- In production, it reduced the overall loss rate by 37.88% relative to XGB-Online.
- Sequence encoding uses separate Transformer towers for User, Card, and Device histories, pretrained via prefix-future contrast.
- Graph encoding uses GAT layers on rolling user graphs, pretrained via contrastive agreement and relation-count reconstruction.

## Why it matters
Software engineers and data practitioners working on large-scale payment risk detection should care because this model demonstrates superior generalization, label efficiency, and direct industrial performance gains. It provides a robust, unified architecture capable of handling complex, multi-faceted transaction data.
