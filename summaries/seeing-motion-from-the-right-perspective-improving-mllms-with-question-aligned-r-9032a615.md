---
title: "Seeing Motion from the Right Perspective: Improving MLLMs with Question-Aligned Relative Trajectories for 4D Understanding"
article: "seeing-motion-from-the-right-perspective-improving-mllms-with-question-aligned-r-9032a615.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2612.04349"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:16:50+00:00"
---

# Summary: Seeing Motion from the Right Perspective: Improving MLLMs with Question-Aligned Relative Trajectories for 4D Understanding

## Summary
The article addresses the challenge of 4D understanding in Multimodal Large Language Models (MLLMs) by proposing that the perspective from which 3D motion is viewed significantly impacts how effectively MLLMs can interpret it for Question Answering (QA). The key finding is that expressing motion as **question-aligned relative trajectories** substantially improves performance compared to standard world-coordinate trajectories. This leads to the introduction of **Quartet4D**, a framework that constructs and leverages this perspective-aware motion evidence, demonstrating consistent improvements on DSI-Bench and VLM4D.

## Key points
- **Problem:** MLLMs struggle with 4D understanding because the same 3D motion can be interpreted differently depending on the required perspective (reference position and orientation).
- **Proposed Solution:** Use **question-aligned relative trajectories**, which incorporate the required perspective directly into the motion evidence.
- **Framework:** **Quartet4D** is the proposed pipeline, consisting of a grounding module and a Trajectory-QA MLLM.
- **Grounding Module:** Identifies the target and the required reference position and orientation for trajectory construction.
- **Trajectory-QA MLLM:** Learns to use the resulting relative trajectories alongside visual evidence to answer questions.
- **Comparison:** Relative trajectories yield substantial gains over world-coordinate trajectories, which remain close to baseline performance.
- **Results:** Quartet4D outperforms supervised fine-tuning (SFT) and geometry-enhanced baselines on DSI-Bench and VLM4D.

## Why it matters
Software engineers and data practitioners working on vision-language models should care because this work provides a concrete, effective method (relative trajectories) to inject perspective-aware motion evidence into MLLMs, leading to superior 4D reasoning capabilities.
