---
title: "MoviEdit: Long-form Multi-Shot Video Editing Made Easy"
article: "moviedit-long-form-multi-shot-video-editing-made-easy-7380ce53.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2611.02737"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:09:03+00:00"
---

# Summary: MoviEdit: Long-form Multi-Shot Video Editing Made Easy

## Summary
MoviEdit is an end-to-end framework designed to tackle the challenges of long-form multi-shot video editing, ensuring edits remain coherent across scene and viewpoint changes. The framework addresses data, modeling, and evaluation bottlenecks by generating 87K paired editing videos and using a cascaded bidirectional–autoregressive architecture. Extensive experiments demonstrate that MoviEdit substantially outperforms existing open-source models and matches industry frontier models across text-guided and image-guided editing tasks.

## Key points
- **Data Generation:** Developed a scalable pipeline yielding 87K paired editing videos with explicit cross-shot subject correspondence.
- **Architecture:** Employs a cascaded bidirectional–autoregressive design: a lightweight bidirectional stage creates a global edit draft, which is then refined autoregressively.
- **Benchmark:** Introduced MoviEdit-Bench, a dedicated suite for systematic evaluation, including automated metrics for cross-shot localization and consistency.
- **Task Support:** Supports Text-guided Video Editing (V2V) and Edited-frame-guided Video Editing (IV2V).
- **Generalization:** Supports "Beyond-Training-Horizon Editing," generalizing to videos longer than those seen during training.
- **Performance:** Substantially outperforms existing open-source models and performs on par with proprietary systems (e.g., Google DeepMind, Runway).

## Why it matters
Software engineers and data practitioners working on generative video models should care because MoviEdit provides a complete, state-of-the-art solution for moving video editing beyond short, isolated clips to coherent, long-form narratives.
