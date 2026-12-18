---
title: "SensorFM: Towards a general intelligence and interface for wearable health data"
article: "sensorfm-towards-a-general-intelligence-and-interface-for-wearable-health-data-85c98818.md"
source: "Google Research Blog"
url: "https://research.google/blog/sensorfm-towards-a-general-intelligence-and-interface-for-wearable-health-data/"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:38:57+00:00"
---

# Summary: SensorFM: Towards a general intelligence and interface for wearable health data

## Summary
SensorFM is a foundation model pre-trained on over one trillion minutes of multimodal sensor data from five million people, learning a general representation of human physiology. This model successfully transfers to 35 health prediction tasks, showing significant gains in performance (e.g., 9% average AUC improvement) and enabling label-efficient adaptation. The outcome demonstrates that SensorFM can serve as a robust grounding tool for a Personal Health Agent, performing comparably to using ground-truth measurements.

## Key points
- Pre-trained on over one trillion minutes of multimodal sensor data from five million consented participants.
- Ingests 34 one-minute aggregate features from five modalities: PPG, accelerometry, EDA, skin temperature, and altimetry.
- Utilizes a missing-aware self-supervised reconstruction approach (AIM framework) to handle real-world data fragmentation.
- Co-scaling data and model capacity yields near-linear gains, with SensorFM-B winning 33 of 35 tasks.
- Linear probes on frozen SensorFM embeddings outperform feature-engineered baselines on 34 of 35 tasks.
- An agentic "classroom" of LLMs can automatically build prediction heads, beating linear probes on 16/20 classification tasks.
- When integrated into a Personal Health Agent, SensorFM predictions significantly improve clinician-rated summaries across five rubric dimensions.

## Why it matters
Software engineers and data practitioners should care because SensorFM shifts the paradigm from bespoke, single-outcome models to a single, generalist representation that allows for flexible, efficient, and scalable health prediction.
