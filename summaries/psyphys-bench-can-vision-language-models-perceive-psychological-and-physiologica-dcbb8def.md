---
title: "PsyPhys-Bench: Can Vision-Language Models Perceive Psychological and Physiological States from Faces?"
article: "psyphys-bench-can-vision-language-models-perceive-psychological-and-physiologica-dcbb8def.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2612.13820"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:12:55+00:00"
---

# Summary: PsyPhys-Bench: Can Vision-Language Models Perceive Psychological and Physiological States from Faces?

## Summary
PsyPhys-Bench is a new benchmark evaluating Vision-Language Models (VLMs) on perceiving both facial and physiological cues from video, comprising 10,110 test items from 21 public datasets. Across 31 VLMs, while emotion and eye state are recognized well above chance, physiological estimates correlate poorly with contact sensors ($r \le 0.17$). The benchmark reveals that for recent exercise, the bottleneck is perception, as adding heart rate as text significantly boosts accuracy (e.g., to 60.9% balanced accuracy for PsyPhys-VLM).

## Key points
- **Scope:** 10,110 test items from 21 public datasets covering six signals (HR, RR, SpO2, emotion, gaze, eye state) and three states (attention, drowsiness, recent exercise).
- **Signal Perception:** Across 31 VLMs, physiological estimates show a best correlation of $r=0.17$ with contact sensors.
- **State Recognition:** Driver attention is judged above chance in 42/45 runs, but recent exercise is only recognized in 3/45 runs.
- **Perception Bottleneck:** For recent exercise, adding sensor-measured HR as text improves accuracy from $\sim 51-53\%$ to $64-72\%$ for large VLMs.
- **Pulse Loss:** The pulse is lost inside visual encoders, specifically in early layers that suppress the uniform color change, as a linear probe fails to read HR after the projector.
- **Breathing Loss:** Breathing is lost because encoders weaken the change between frames, and no component before the language model compares neighboring frames.
- **PsyPhys-VLM Improvement:** PsyPhys-VLM outperforms evaluated VLMs on HR (4.9 bpm mean error) and respiration, achieving 60.9% balanced accuracy for recent exercise.

## Why it matters
Software engineers and data practitioners working with VLMs for human state inference should care because this benchmark quantifies the limitations of current models, specifically highlighting the failure to perceive subtle physiological signals like pulse and breath.
