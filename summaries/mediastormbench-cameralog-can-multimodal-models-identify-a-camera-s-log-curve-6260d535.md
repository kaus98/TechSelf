---
title: "MediaStormBench-CameraLog: Can Multimodal Models Identify a Camera's Log Curve?"
article: "mediastormbench-cameralog-can-multimodal-models-identify-a-camera-s-log-curve-6260d535.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2611.32172"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:06:54+00:00"
---

# Summary: MediaStormBench-CameraLog: Can Multimodal Models Identify a Camera's Log Curve?

## Summary
MediaStormBench-CameraLog introduces a new subset for multimodal evaluation, focusing on the critical task of identifying a camera's Log curve from footage without metadata. The benchmark uses 330 professionally shot clips across 12 official vendor curves, revealing that 11 tested models achieve an accuracy barely above random guessing (0.20) on real footage. Key findings show models heavily rely on scene and brand priors, and while supplying vendor specifications helps on charts, the improvement is minimal on natural images.

## Key points
- **Task:** Identifying a camera's Log curve from footage without metadata.
- **Dataset:** CameraLogBench, comprising 330 professionally shot clips covering 12 official vendor curves from 20 camera bodies across 12 productions.
- **Challenges:** Tight clustering of candidate curves in code-value space and unknown exposure.
- **Controls:** Four controls derived from vendor formulas: graded negatives, synthetic frames, in-context specification digests, and a training-free formula baseline.
- **Model Performance (Real Footage):** Best accuracy on real footage is only 0.20; the most frequent curve (D-Log) scores 0.16.
- **Model Behavior:** When the correct option is removed, models almost never abstain, indicating reliance on priors.
- **Specification Impact:** Supplying vendor specifications boosts accuracy to 0.82 on calibrated charts but offers little help on natural images.
- **Gap Identified:** A pronounced gap exists between reading a specification and accurately measuring pixels in natural images.

## Why it matters
Software engineers and data practitioners working on video processing pipelines should care because this benchmark reveals the true limitations of current multimodal models in a real-world, low-level photometric task. It highlights that models often guess based on scene context rather than accurately measuring pixel statistics.
