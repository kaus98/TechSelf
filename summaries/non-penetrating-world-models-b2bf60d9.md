---
title: "Non-penetrating World Models"
article: "non-penetrating-world-models-b2bf60d9.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2611.27963"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:10:14+00:00"
---

# Summary: Non-penetrating World Models

## Summary
This paper introduces **NoPeBench**, a new benchmark, and **NoPeWorld**, a lightweight framework to address the problem of object penetration in interactive video world models. The evaluation revealed that existing open-source models fail to reliably prevent penetration, despite encoding the necessary information in their hidden states. NoPeWorld achieves a substantial reduction in the physical violation rate, cutting it from 74% to 16% when averaged across six video world models. Remarkably, this method generalizes zero-shot to open-domain imagery, third-person views, and moving obstacles.

## Key points
- **NoPeBench** is a new benchmark designed to evaluate how world models respond to physical obstacles across three tasks: ground-truth histories, closed-loop commands, and open-domain generalization.
- **NoPeWorld** detects and prevents penetration by training a small prediction head on a frozen Diffusion Transformer's (DiT) hidden states.
- The framework operates in two modes: **collision mode** (detecting penetration within the current chunk) and **prediction mode** (predicting penetration in the upcoming chunk).
- On LingBot-World 2.0, NoPeWorld reduces violations from 89% to 4% and increases the Safe-Intent Score from near zero to about half.
- The method demonstrates zero-shot generalization across diverse visual conditions without requiring retraining.
- The underlying insight is that frozen DiT hidden states already encode collision information, allowing detection before the next video chunk is synthesized.

## Why it matters
Software engineers and data practitioners working with generative video models should care because NoPeWorld provides a robust, lightweight solution to enforce physical realism without complex post-hoc processing. It offers a proven method to move beyond models that simply "walk through walls."
