---
title: "Sage-Med: Scaling Medical Multimodal Intelligence"
article: "sage-med-scaling-medical-multimodal-intelligence-de46a698.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2611.34575"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:15:51+00:00"
---

# Summary: Sage-Med: Scaling Medical Multimodal Intelligence

## Summary
Sage-Med-Preview, a 35B-parameter medical multimodal model with 3B activated parameters, was developed to address the scaling challenges in medical MLLMs. The model was trained using a progressive curriculum involving medical pretraining, staged supervised fine-tuning, and adaptive reinforcement learning across 322.7 million candidate records. Sage-Med-Preview achieved an average score of 58.26% on 31 public multimodal benchmarks, outperforming Hulu-Med-235B-A22B (50.99%) and approaching GPT-6.2-Sol, especially on private multi-center benchmarks where it averaged 57.72% versus 51.24% for GPT-6.2-Sol.

## Key points
*   **Model:** Sage-Med-Preview, a 35B-parameter model with 3B activated parameters.
*   **Data Scale:** Built from 322.7 million candidate records, including 233.8 million multimodal and 88.9 million text-only records.
*   **Training Curriculum:** Progressive training spanning medical pretraining, staged supervised fine-tuning, and adaptive reinforcement learning.
*   **Public Benchmark Performance:** Achieved an average score of 58.26% across 31 public multimodal benchmarks.
*   **Competitive Edge:** Outperformed Hulu-Med-235B-A22B (50.99%) and approached GPT-6.2-Sol on public tasks.
*   **Private Benchmark Strength:** Led all evaluated models on private multi-center benchmarks, averaging 57.72% (vs. 51.24% for GPT-6.2-Sol).
*   **Data Curation:** Utilized source-aware evidence organization and three stage-specific, six-step curation pathways.
*   **Evaluation Scope:** Tested across 238 clinical tasks from 61 public and 13 private multi-center benchmarks across over 40 modalities.

## Why it matters
Software engineers and data practitioners working in healthcare AI should care because this work provides empirical evidence, actionable training recipes, and a rigorous benchmark for building scalable and high-performing clinical multimodal intelligence.
