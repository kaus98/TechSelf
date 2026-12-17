---
title: "What Is Machine Unlearning And How It Works"
article: "what-is-machine-unlearning-and-how-it-works-0772ba2e.md"
source: "ByteByteGo (System Design Newsletter)"
url: "https://blog.bytebytego.com/p/what-is-machine-unlearning-and-how"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:38:52+00:00"
---

# Summary: What Is Machine Unlearning And How It Works

## Summary
Machine unlearning addresses the problem of removing the influence of specific training data from a trained model without simply deleting the original files. This is necessary for reasons like data privacy, correcting errors, or mitigating data poisoning. Simple unlearning involves retraining the model without the unwanted data, while more advanced methods like SISA or gradient ascent aim to adjust existing parameters more efficiently. The outcome is a model that exhibits an equivalent or near-equivalent behavior to one that was never trained on the forgotten data.

## Key points
- Machine unlearning removes specific training influences while preserving the model's overall usefulness.
- Deleting training data files alone does not automatically reverse the parameter adjustments made during training.
- The process involves defining a "forget set" (data to remove) and a "retain set" (remaining data).
- **Exact unlearning** matches the distribution of models trained without the forget set, while **approximate unlearning** allows for some deviation.
- The simple approach is full retraining without the forget set, which can be costly.
- SISA (Sharded, Isolated, Sliced, and Aggregated) limits influence by training independent components and retraining only affected parts.
- Direct parameter adjustment methods include using **gradient ascent** (the mirror to gradient descent) to increase the loss associated with forget set examples.
- Negative Preference Optimization (NPO) is a technique used to adjust forgetting pressure during parameter modification.

## Why it matters
Software engineers and data practitioners should care because machine unlearning is crucial for maintaining data governance, ensuring model accuracy, and meeting privacy requirements in deployed ML systems, especially large neural networks.
