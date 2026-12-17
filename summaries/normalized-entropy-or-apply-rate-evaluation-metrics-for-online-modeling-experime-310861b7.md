---
title: "Normalized Entropy or Apply Rate? Evaluation Metrics for Online Modeling Experiments - Indeed Engineering Blog"
article: "normalized-entropy-or-apply-rate-evaluation-metrics-for-online-modeling-experime-310861b7.md"
source: "Indeed Engineering"
url: "https://engineering.indeedblog.com/blog/2025/11/normalized-entropy-or-apply-rate-evaluation-metrics-for-online-modeling-experiments/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:55:36+00:00"
---

# Summary: Normalized Entropy or Apply Rate? Evaluation Metrics for Online Modeling Experiments - Indeed Engineering Blog

## Summary
The article evaluates whether optimizing model performance metrics or product metrics is superior for online modeling experiments, finding that alignment varies by system component (Ranking, Bid-scaling, Score-thresholding). Key metrics discussed include Normalized Entropy (NE), ROC-AUC, nDCG, and calibration metrics like Avg-Pred-to-Avg-Label and ACE. The outcome suggests that while individual model optimization is partially aligned with business goals, the choice of metric depends on whether one prioritizes prediction quality, ranking order, or direct user/business outcomes.

## Key points
- **Ranking Models:** Optimization is **partially aligned** with business goals due to utility score calculation and definition misalignment.
- **Bid-scaling Models:** Optimization is **partially aligned** due to utility score calculation and dilution from additional business logic.
- **Score-thresholding Models:** Optimization could be **well or partially aligned**, depending on target definition and dynamic thresholding.
- **Metrics Categories:** Metrics are grouped into Model Performance, Product, and Overall Ranking Performance.
- **Normalized Entropy (NE):** Measures goodness of prediction and implicitly reflects calibration; calculated only on delivered matches.
- **ROC-AUC:** Good indicator of predictive performance/ranking quality without considering calibration.
- **nDCG:** Measures ranking quality by accounting for item positions; discrepancies can arise from target/label mismatch or system dilution.
- **Calibration Metrics:** Avg-Pred-to-Avg-Label and ACE measure prediction reliability; calibration performance directly impacts these, independent of predictive performance alone.

## Why it matters
Software engineers and data practitioners should care because this framework helps them choose the correct evaluation metric to define success for their online experiments, preventing misleading rollouts.
