---
title: "Mapping global methane emissions from space with deep learning"
article: "mapping-global-methane-emissions-from-space-with-deep-learning-41128811.md"
source: "Google Research Blog"
url: "https://research.google/blog/mapping-global-methane-emissions-from-space-with-deep-learning/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:49:28+00:00"
---

# Summary: Mapping global methane emissions from space with deep learning

## Summary
MAPL-EMIT is a deep-learning framework that automates the detection, enhancement quantification, and source estimation of global methane plumes using raw satellite data from NASA's EMIT instrument. The model achieved a high recall of 84% on expert-annotated plumes and identified approximately 50% more plausible plumes across ~1100 EMIT granules compared to existing methods. This robust system provides a scalable tool to support global methane reduction efforts, which are critical given methane's 30 times greater warming potential over 100 years.

## Key points
- MAPL-EMIT utilizes an end-to-end vision transformer architecture (Swin-S transformer) to process hyperspectral radiance data alongside spatial context.
- It simultaneously solves three tasks: Enhancement Quantification, Plume Delineation, and Source Localization.
- The model was trained on 3.6 million synthetic methane plumes generated using physics-based Lagrangian puff models injected into real EMIT scenes.
- Key performance metrics include 84% recall on expert-annotated plumes and identifying 50% more plausible plumes across ~1100 EMIT granules.
- It demonstrates robustness, successfully mapping plumes at 24 of the world's 25 top-emitting landfills.
- Outputs are paired with physics-based plume confidence scores to help users manage the trade-off between detection sensitivity and false positives.
- The framework is supported by a global plume database on Earth Engine, a trained model on Kaggle, and an inference library on Github.

## Why it matters
Software engineers and data practitioners should care because MAPL-EMIT provides a ready-to-use, high-performance model for scalable environmental monitoring. This allows them to build applications that translate raw satellite data into actionable intelligence for climate action.
