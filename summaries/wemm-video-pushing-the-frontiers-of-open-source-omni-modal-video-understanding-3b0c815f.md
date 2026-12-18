---
title: "WeMM-Video: Pushing the Frontiers of Open-Source Omni-Modal Video Understanding"
article: "wemm-video-pushing-the-frontiers-of-open-source-omni-modal-video-understanding-3b0c815f.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2611.26409"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:24:25+00:00"
---

# Summary: WeMM-Video: Pushing the Frontiers of Open-Source Omni-Modal Video Understanding

## Summary
WeMM-Video is a family of Chinese-English bilingual omni-modal foundation models (2B, 4B, 9B, 35B-A3B) designed for unified audio-visual understanding and reasoning. Trained on a 1.2 trillion token corpus, the models support both fast instruct mode and explicit thinking mode for step-by-step reasoning. The flagship WeMM-Video-35B-A3B achieves a new open-source state-of-the-art in omni-modal video understanding, rivaling proprietary models like Gemini-3.0-Flash.

## Key points
- Models unify text, image, audio, and video processing within a hybrid-thinking paradigm.
- Training involves progressive pre-training and a three-stage post-training pipeline: multi-teacher OPD, anti-repetition MrDPO, and specialist RL.
- The corpus comprises approximately 1.2 trillion tokens, with 45.4% being joint audio-visual data.
- The architecture builds on Qwen variants (e.g., Qwen3.6-35B-A3B for the largest model).
- A dedicated audio module uses a Whisper-based encoder and a window-level Q-Former for acoustic feature compression.
- The thinking mode generates grounded reasoning traces to mitigate cross-modal hallucinations.
- Performance benchmarks show WeMM-Video-35B-A3B outperforming Qwen3.5-Omni-Flash and Seed2.0-Mini-0428 in omni-modal video tasks.

## Why it matters
Software engineers and data practitioners should care because WeMM-Video provides a high-performing, open-source foundation model capable of complex, unified video understanding, ready for immediate deployment and further research.
