---
title: "ECOS: Exploration-Calibrated On-Policy Self-Distillation"
article: "ecos-exploration-calibrated-on-policy-self-distillation-18b9e59b.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2612.09310"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T18:58:57+00:00"
---

# Summary: ECOS: Exploration-Calibrated On-Policy Self-Distillation

## Summary
Exploration-Calibrated On-policy Self-Distillation (ECOS) addresses the instability, or "exploration collapse," observed in Reward-Extrapolated On-policy Self-Distillation (ExOPSD). ECOS estimates the effect of each extrapolated target on generation entropy and recalibrates targets that predict an overly aggressive reduction in exploration. Experiments across fifteen task-scale settings demonstrate that ECOS achieves superior task performance and improved cross-seed stability compared to ExOPSD.

## Key points
- ECOS mitigates instability in OPSD/ExOPSD by estimating the effect of extrapolated targets on generation entropy.
- The instability in ExOPSD manifests as an abrupt joint drop in completion length and mean token entropy (exploration collapse).
- ECOS compares the entropy flux of the extrapolated target against a teacher-derived reference flux.
- The calibration process preserves acceptable targets and recalibrates those predicted to reduce exploration too aggressively.
- The method uses completion-level entropy (chain-rule entropy) for prediction, capturing effects on future prefixes and termination.
- ECOS was tested across fifteen task-scale settings, showing superior average accuracy at every model scale.
- The core mechanism involves using the entropy flux approximation to guide target calibration before the update.

## Why it matters
Software engineers and data practitioners working with large language models should care because ECOS provides a robust method to stabilize training, leading to more reliable and higher-performing models, especially when using reward extrapolation techniques.
