---
title: "Clover-35B-A3B-Preview Technical Report"
article: "clover-35b-a3b-preview-technical-report-ceee5131.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2611.24636"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T18:54:56+00:00"
---

# Summary: Clover-35B-A3B-Preview Technical Report

## Summary
Clover-35B-A3B-Preview (Clover) is a mixture-of-experts diffusion language model featuring 35 billion total parameters and 3 billion activated parameters, designed for thinking-mode generation. It utilizes Gated Delta Networks adapted for block diffusion, combining recurrent memory with bidirectional softmax attention within the active block. Clover achieved strong performance on agentic tasks, leading the seven evaluated metrics, notably scoring 73.6 on SWE-bench Verified and 51.7 on Terminal-Bench 2.1. Internally, it demonstrated a generation speed of 680 tokens/s on a single NVIDIA GB300 GPU at BF16 precision with a batch size of one.

## Key points
- Clover is a mixture-of-experts diffusion language model with 35B total and 3B activated parameters.
- It employs Block-diffusion Gated Delta Networks (BD-GDN) to combine compressed clean history with bidirectional interactions inside the active block.
- The architecture features 40 decoder layers, structured as ten groups of three BD-GDN layers followed by one full-attention layer.
- It uses a dMoE module to coordinate expert selection across the active block.
- Key performance metrics include 73.6 on SWE-bench Verified and 51.7 on Terminal-Bench 2.1.
- Generation speed reached 680 tokens/s using one NVIDIA GB300 GPU at BF16 precision (batch size one).
- A decision-model variant was introduced, improving joint prediction accuracy from 90.37% to 93.88% on an internal set of 500 groups.
- The model supports up to 131,072 tokens across the prompt and generated response.

## Why it matters
Software engineers and data practitioners should care because Clover offers state-of-the-art performance in agentic tasks while maintaining high inference efficiency. This makes it a powerful candidate for deploying complex, reasoning-heavy applications under memory constraints.
