---
title: "Towards passive heart health monitoring via smartphone camera"
article: "towards-passive-heart-health-monitoring-via-smartphone-camera-b680e738.md"
source: "Google Research Blog"
url: "https://research.google/blog/towards-passive-heart-health-monitoring-via-smartphone-camera/"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:44:54+00:00"
---

# Summary: Towards passive heart health monitoring via smartphone camera

## Summary
A research system, PHRM, passively measures heart rate (HR) and resting heart rate (RHR) using the front-facing camera during everyday smartphone use. The system achieves a mean absolute percentage error (MAPE) of less than 10% for HR across all skin tones and an overall mean absolute error (MAE) of 4.39 bpm for daily RHR compared to a wearable tracker. This research releases the largest and most diverse dataset of smartphone videos for this purpose, demonstrating that continuous, passive monitoring can meet or exceed industry accuracy standards for diverse populations.

## Key points
- PHRM leverages the front-facing camera to capture video during the seconds after face unlock events.
- It uses deep learning on 8-second facial video clips, employing temporal shift convolutional neural networks.
- HR estimation achieves a MAPE < 10% compared to ECG ground truth for all skin tones.
- The system estimates daily RHR with an overall MAE of 4.39 bpm versus a wearable tracker, meeting the < 5 bpm target.
- The study utilized over 350,000 video clips from nearly 700 diverse participants.
- A rigorous sampling approach ensured representation across Monk Skin Tone groups (Light, Medium, Dark), with specific minimum percentages (e.g., Dark skin $\ge 33\%$).
- In the free-living study, PHRM achieved an overall MAPE of 6.09% after confidence gating.
- The RHR algorithm uses Kalman filtering to estimate daily RHR, with error decreasing over time.

## Why it matters
Software engineers and data practitioners should care because PHRM provides a robust, highly accurate, and inclusive model for remote photoplethysmography (rPPG) that can be integrated into consumer applications. This allows for accessible, continuous health monitoring without requiring dedicated wearable sensors.
