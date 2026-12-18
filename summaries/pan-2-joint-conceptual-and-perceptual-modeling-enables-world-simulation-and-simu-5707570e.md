---
title: "PAN 2: Joint Conceptual and Perceptual Modeling Enables World Simulation and Simulative Reasoning"
article: "pan-2-joint-conceptual-and-perceptual-modeling-enables-world-simulation-and-simu-5707570e.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2611.38268"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:11:46+00:00"
---

# Summary: PAN 2: Joint Conceptual and Perceptual Modeling Enables World Simulation and Simulative Reasoning

## Summary
PAN 2 is an open-source world model designed to achieve physical intelligence by jointly modeling conceptual and perceptual aspects of the physical world within a Generative Latent Prediction (GLP) architecture. It combines a pretrained Large Language Model (LLM) for conceptual state prediction and a custom-pretrained Latent Diffusion Model (LDM) for perceptual state prediction. The model achieved 84.5% across six dimensions of physical intelligence (6D-PI) and secured the highest full-plan completion rate at 34.0%, demonstrating robust simulative reasoning.

## Key points
- PAN 2 utilizes a Generative Latent Prediction (GLP) architecture to model next-world observations.
- The model integrates an LLM to predict the structured, time-grounded conceptual state.
- A custom-pretrained LDM predicts the corresponding perceptual state.
- Performance across six dimensions of physical intelligence (6D-PI) reached 84.5%, competitive with leading baselines.
- PAN 2 achieved the highest full-plan completion rate at 34.0%, with a 75.1% step completion rate.
- Both the conceptual (LLM) and perceptual (LDM) backbones are essential; removing either causes a significant performance drop (e.g., full-plan completion drops to 0% without the LLM).
- The model supports counterfactual reasoning by simulating conditions absent from its training data.
- The architecture is designed to be auditable via a decoder mapping predicted latents to video.

## Why it matters
Software engineers and data practitioners should care because PAN 2 provides a state-of-the-art, open-source foundation model for building general-purpose world simulators that exhibit faithful and actionable physical reasoning.
