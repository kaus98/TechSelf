---
title: "ViDecide: Teaching Video Diffusion Models to Reason and Plan Step by Step"
article: "videcide-teaching-video-diffusion-models-to-reason-and-plan-step-by-step-58a31cea.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2611.26389"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:22:39+00:00"
---

# Summary: ViDecide: Teaching Video Diffusion Models to Reason and Plan Step by Step

## Summary
ViDecide is a decision-centric framework designed to train video diffusion models to reason and plan step-by-step, addressing failures in conventional video generation models that treat solutions as fixed clips. The framework introduces causal generation, adaptive termination (using an EOS frame), and a decision-focused training schedule, further enhanced by Corrective Fine-tuning (CFT). These innovations lead to an average strict success rate of 83.8% across various benchmarks, significantly surpassing standard fine-tuning (23.3%) and prior methods (67.8%).

## Key points
- **Decision-Centric Framework:** Trains video diffusion models to predict state transitions causally and decide when to stop, rather than generating a fixed-length clip.
- **Causal Generation & Adaptive Termination:** Generates reasoning videos segment-by-segment, conditioned on previous states, and uses an EOS frame for adaptive length control.
- **Decision-Focused Schedule:** Shifts flow-matching timesteps toward high noise levels to concentrate training on the decisions made in early denoising steps.
- **Corrective Fine-tuning (CFT):** A post-training method that corrects failed decisions by mapping their noise to successful alternatives resampled from the model's own history.
- **Performance Gains:** Achieves an average strict success rate of 83.8% across abstract games, planning tasks, and robot manipulation.
- **Benchmark Results:** Improves average strict success rate by 48.2 points over joint generation and 37.0 points over training without the timestep shift.
- **Generalization:** Successfully generalizes to larger puzzles and unseen layouts beyond the training range.
- **RoboTwin-Plan:** Solves 78.0% of multi-step block-planning tasks for a dual-arm robot, compared to 63.9% for the strongest prior method.

## Why it matters
Software engineers and data practitioners working with generative AI for visual tasks should care because ViDecide provides a robust, state-of-the-art method to move video models from merely generating realistic clips to reliably acting as step-by-step reasoners and planners.
