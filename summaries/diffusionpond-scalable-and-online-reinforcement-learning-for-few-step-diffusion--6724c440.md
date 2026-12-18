---
title: "DiffusionPOND: Scalable and Online Reinforcement Learning for Few-step Diffusion Models"
article: "diffusionpond-scalable-and-online-reinforcement-learning-for-few-step-diffusion--6724c440.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2612.03900"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T18:57:07+00:00"
---

# Summary: DiffusionPOND: Scalable and Online Reinforcement Learning for Few-step Diffusion Models

## Summary
DiffusionPOND is an online Reinforcement Learning (RL) framework designed for few-step diffusion generators that operates solely through distribution matching over rollouts from the evolving policy. It ranks generated rollouts into positive ($\pi^+$) and negative ($\pi^-$) distributions using black-box rewards, then matches a mixture of the online and negative distributions ($\pi_{mix}$) to the positive target ($\pi^+$). This method successfully leads few-step baselines on six of seven metrics in text-to-image RL at NFE=4 on SD3.5-M-Turbo, and achieves a VBench score of 84.25 in text-to-video RL at NFE=4 on Wan2.1, demonstrating scalability across various modalities and model sizes.

## Key points
- DiffusionPOND is an online RL framework for few-step generators, eliminating dependencies on pretrained teachers, composite objectives, reward gradients, or explicit policy likelihoods.
- The core mechanism involves ranking rollouts into positive ($\pi^+$) and negative ($\pi^-$) distributions based on black-box rewards.
- The generator is updated by matching a mixture of the online and negative distributions ($\pi_{mix}$) to the positive target ($\pi^+$).
- In text-to-image RL (SD3.5-M-Turbo, NFE=4), it leads few-step baselines on six of seven metrics.
- In text-to-video RL (Wan2.1, NFE=4), it achieves a VBench score of 84.25 and improves Gemini-judged quality by 20.1% on 14B models.
- It scales to 33B MiniMax-H3 for joint audio–video RL at NFE=6, achieving competitive performance.
- The framework is applicable beyond bidirectional generators, directly reinforcing autoregressive video models.
- The method decomposes the update into online-to-positive attraction and optional positive–negative contrast.

## Why it matters
Software engineers and data practitioners working with generative models (especially diffusion models) should care because DiffusionPOND provides a highly scalable, teacher-free method to efficiently fine-tune few-step generators for superior performance across image, video, and audio-video tasks.
