---
title: "Teaching AI to read a map"
article: "teaching-ai-to-read-a-map-e75a08c7.md"
source: "Google Research Blog"
url: "https://research.google/blog/teaching-ai-to-read-a-map/"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:40:47+00:00"
---

# Summary: Teaching AI to read a map

## Summary
The authors propose MapTrace, a system for synthetic data generation designed to teach Multimodal Large Language Models (MLLMs) the skill of visually tracing routes on maps. The pipeline automates the creation of high-quality, annotated map data, resulting in a dataset of 2 million question-answer pairs. Fine-tuning models like Gemini 2.5 Flash and Gemma 3 27B on this data led to significant performance gains, with Gemini 2.5 Flash achieving the best overall NDTW of 0.87 and increased reliability across the board.

## Key points
- **Goal:** To teach MLLMs fine-grained spatial reasoning by enabling them to visually follow any route on any map.
- **Dataset:** MapTrace, containing 2M question-answer pairs generated using Gemini 2.5 Pro and Imagen-4.
- **Pipeline Stages:** The system uses four automated stages: generating diverse maps (via LLM prompts), identifying traversable paths using an AI "Mask Critic," building a navigable "pixel-graph," and generating perfect paths using an AI "Path Critic."
- **Path Critic Evaluation:** Manual review of 120 decisions across 56 maps yielded 76% accuracy for the Path Critic.
- **Performance Metric:** Path tracing error is measured using the Normalized Dynamic Time Warping (NDTW) metric.
- **Results:** Fine-tuning Gemini 2.5 Flash improved NDTW from 1.29 to 0.87, while Gemma 3 27B improved NDTW from 1.29 to 1.13 and boosted its success rate by 6.4 points.
- **Conclusion:** Spatial reasoning is an acquirable skill that can be taught explicitly through synthetic supervision.

## Why it matters
Software engineers and data practitioners working with MLLMs should care because this work provides a scalable, high-quality method to inject crucial spatial understanding into models, moving them beyond mere image recognition.
