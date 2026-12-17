---
title: "Using wearables to enable cardiovascular-kidney-metabolic (CKM) risk profiling for personalized coaching"
article: "using-wearables-to-enable-cardiovascular-kidney-metabolic-ckm-risk-profiling-for-9a0e58e7.md"
source: "Google Research Blog"
url: "https://research.google/blog/using-wearables-to-enable-cardiovascular-kidney-metabolic-ckm-risk-profiling-for-personalized-coaching/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:35:44+00:00"
---

# Summary: Using wearables to enable cardiovascular-kidney-metabolic (CKM) risk profiling for personalized coaching

## Summary
An investigational machine learning framework translates passive wearable signals into a modifiable "coachable health age" and uses a Sensor World Model (SensorWM) to simulate personalized 12-week health trajectories. This framework was validated across cohorts showing that a negative health age delta predicts lower disease risk, and expert reviews confirmed the simulated plans are superior to generic ones. The outcome is a system capable of generating safe, preferred lifestyle plans that actively guide users toward reversing cardiovascular-kidney-metabolic (CKM) risk.

## Key points
- The framework creates a coachable health age (CHA) metric from modifiable daily behaviors captured by wearables.
- SensorWM is an action-conditioned world model trained on 2.28 million person-weeks of Fitbit data to forecast 20 physiological markers over 12 weeks.
- The system simulates 125 candidate 12-week habit combinations and filters them based on feasibility and clinical safety.
- Validation in the All of Us cohort showed that a health age older than chronological age significantly increases future CKM risk.
- In a human study, lifestyle coaches preferred the counterfactual-grounded plan 71.4% of the time, and physicians rated it 99.2% safe.
- The framework can be expanded to incorporate routine blood biomarkers to profile CKM strain across heart, kidney, and metabolic systems.
- CHA integrates signals like resting heart rate, daily step count, sleep duration, and weekly Active Zone Minutes.

## Why it matters
Software engineers and data practitioners should care because this framework provides a robust, interpretable pipeline for moving beyond passive health tracking to proactive, simulated, and personalized health intervention planning.
