---
title: "Touch in the Loop: Hierarchical Visuo-Tactile World Action Models for Contact-Rich Manipulation"
article: "touch-in-the-loop-hierarchical-visuo-tactile-world-action-models-for-contact-ric-39bf68cc.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2612.13532"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T12:10:14+00:00"
---

# Summary: Touch in the Loop: Hierarchical Visuo-Tactile World Action Models for Contact-Rich Manipulation

## Summary
The paper introduces TouchAtlas, a large-scale vision-tactile-language-action dataset containing 32,081 multimodal trajectories across 105 tasks and 26 contact behaviors. It further proposes TouchCompass, a hierarchical modeling paradigm that closes the tactile feedback loop at both execution and prediction levels by integrating touch across three timescales. In real-world tests, TouchCompass achieved an average task score of 73.75, improving upon the strongest baseline by 23 points, and reached 79.75 after pretraining on TouchAtlas.

## Key points
- **TouchAtlas:** A large-scale dataset of 32,081 multimodal trajectories across 105 tasks and 26 contact behaviors.
- **TouchCompass:** A hierarchical visuo-tactile world action modeling paradigm.
- **Three Timescales:** Touch integration occurs at slow (WAM prediction), fast (CRAC correction), and intermediate (SIM modulation) timescales.
- **Execution Loop:** Fast module (CRAC) corrects current actions using live touch.
- **Prediction Loop:** Intermediate module (SIM) updates an Interaction State that modulates the ongoing denoising of the next chunk.
- **Performance:** Achieved 73.75 average task score in real-world experiments, surpassing the strongest baseline by 23 points.
- **Robustness/Generalization:** Demonstrated robustness to contact perturbations and generalization to unseen objects and initial positions.

## Why it matters
Software engineers and data practitioners working on robotic manipulation should care because TouchCompass provides a state-of-the-art framework for incorporating tactile feedback into action prediction, while TouchAtlas offers a massive, diverse dataset for training and benchmarking.
