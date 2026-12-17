---
title: "Detecting signs of hypertension using wearable sensors"
article: "detecting-signs-of-hypertension-using-wearable-sensors-25f25557.md"
source: "Google Research Blog"
url: "https://research.google/blog/detecting-signs-of-hypertension-using-wearable-sensors/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:56:08+00:00"
---

# Summary: Detecting signs of hypertension using wearable sensors

## Summary
A new multimodal AI system, *AI-PPG-ACC-HTN*, was developed to passively detect hypertension signs using standard consumer smartwatch sensors, eliminating the need for cuff calibration. The system was validated against 24-hour ambulatory blood pressure monitoring (ABPM) and achieved accuracy comparable to traditional cuff-based diagnostics. Specifically, in confirmatory testing, it reached a sensitivity of 78.4%, specificity of 90.9%, and a PPV of 96.7%. This technology holds the potential to significantly close the global awareness gap for hypertension by enabling opportunistic screening outside of clinical settings.

## Key points
- The system leverages Photoplethysmography (PPG) and Accelerometry (ACC) data from a consumer smartwatch.
- It reframes hypertension detection by aggregating passive physiological signatures over multiple days rather than estimating transient point-in-time values.
- A two-stage ML approach is used: Stage 1 involves self-supervised pre-training (1-D CNN) on 492,347 hours of data, and Stage 2 uses mean aggregation followed by logistic regression classification.
- In initial screening, the model achieved 65.8% sensitivity and 90.0% specificity.
- In confirmatory testing, the system achieved a high PPV of 96.7% when compared to return office BP measurements.
- Model interpretability revealed that higher risk scores correlate with reduced pulse width and specific changes in the ballistocardiogram (BCG) signal.
- The system's performance was benchmarked against the clinical gold standard: 24-hour ABPM.

## Why it matters
Software engineers and data practitioners should care because this work provides a robust, deployable methodology for building high-accuracy, passive health monitoring features into consumer applications. It demonstrates a path to moving beyond episodic measurements toward continuous, reliable health state detection.
