---
title: "GlucoFM: Foundation model for continuous glucose monitoring"
article: "glucofm-foundation-model-for-continuous-glucose-monitoring-3d2661b6.md"
source: "Google Research Blog"
url: "https://research.google/blog/glucofm-foundation-model-for-continuous-glucose-monitoring/"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:13:13+00:00"
---

# Summary: GlucoFM: Foundation model for continuous glucose monitoring

## Summary
GlucoFM is a lightweight, self-supervised foundation model designed for continuous glucose monitoring (CGM) data, which separates slow glycemic trends from short-term deviations using a dual-stream design. Pre-trained on 109,066 hours of unlabeled CGM data, it sets new performance standards across various metabolic prediction tasks. The model achieved an average PR-AUC 5.8 percentage points higher than the best GluFormer variant and yielded the lowest mean absolute error (MAE) in post-prandial glycemic response forecasting.

## Key points
- **Architecture:** Dual-stream design separating slow glycemic trends from short-term deviations, preserving time-of-day and missingness.
- **Pre-training:** Self-supervised using latent-prediction objectives: Contextual prediction (predicting latent representations from surrounding context) and Temporal dynamics (predicting hourly shifts in baseline and deviations).
- **Data:** Trained on 109,066 hours of unlabeled CGM data across four cohorts (CGMacros, Stanford, Hall, ShanghaiT2DM).
- **Metabolic Tasks:** Evaluated on seven clinical prediction tasks, including diabetes risk, insulin resistance, and beta-cell dysfunction.
- **Performance (Metabolic):** Achieved 5.8 percentage points higher average PR-AUC than the best GluFormer variant across 14 cohort-task evaluations.
- **Performance (PPGR):** Achieved the lowest MAE (21.88 mg/dL) for two-hour postprandial glycemic response forecasting.
- **Transfer/Adaptation:** Demonstrated best overall cross-dataset transfer performance and strong few-shot adaptation.
- **Enhancement:** Combining multiple days of data improved PR-AUC significantly across most datasets (e.g., 14.0 points for Hall diabetes prediction).

## Why it matters
Software engineers and data practitioners working with time-series physiological data, especially CGM, should care because GlucoFM offers a state-of-the-art, robust foundation model ready for fine-tuning on limited labeled data. This allows for high-accuracy predictions across diverse metabolic health assessments and dynamic forecasting tasks.
