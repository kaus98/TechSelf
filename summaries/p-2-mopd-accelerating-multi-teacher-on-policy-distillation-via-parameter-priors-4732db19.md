---
title: "P^2-MOPD: Accelerating Multi-Teacher On-Policy Distillation via Parameter Priors"
article: "p-2-mopd-accelerating-multi-teacher-on-policy-distillation-via-parameter-priors-4732db19.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2611.03953"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:11:35+00:00"
---

# Summary: P^2-MOPD: Accelerating Multi-Teacher On-Policy Distillation via Parameter Priors

## Summary
P2-MOPD accelerates Multi-Teacher On-Policy Distillation (MOPD) by treating the student model as a linear combination of its own trainable weights and frozen expert parameters, allowing the experts to act as continuous parameter priors. The method achieves superior performance, surpassing MOPD's final average recovery in half the training steps for the 1.7B model, reaching 94.7% average recovery compared to MOPD's 80.9%. This approach is faster and more balanced than standard MOPD, significantly improving the recovery of lagging domains.

## Key points
- P2-MOPD reparameterizes the MOPD student as a linear combination of trainable student weights and frozen expert weights.
- The experts guide the student via two channels: their logits supervise behavior, and their weights serve as parameter priors.
- Unlike standard MOPD, P2-MOPD jointly optimizes student weights and expert mixing coefficients under the MOPD objective.
- P2-MOPD allows the model to move beyond the span of task vectors (unlike task arithmetic), enabling adaptation outside the expert-derived directions.
- At two scales, P2-MOPD exceeds MOPD's final average recovery in half the training steps.
- Worst-domain recovery is raised from below 50% to nearly 90% using P2-MOPD.
- The method is an advancement over IM-MOPD by learning the combination continuously from the distillation gradient rather than relying on rule-based merges.

## Why it matters
Software engineers and data practitioners working on large language model consolidation should care because P2-MOPD offers a significantly faster and more robust method for merging domain experts while retaining their capabilities.
