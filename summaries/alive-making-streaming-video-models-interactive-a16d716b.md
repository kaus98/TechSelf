---
title: "ALIVE: Making Streaming Video Models Interactive"
article: "alive-making-streaming-video-models-interactive-a16d716b.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2611.21366"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T18:51:29+00:00"
---

# Summary: ALIVE: Making Streaming Video Models Interactive

## Summary
ALIVE is an interactive streaming video model designed to evolve beyond passive observation by incorporating proactive monitoring, streaming task coordination, and feedback-seeking interaction. The model was trained using two stages: Contrastive Supervised Fine-Tuning (SFT) on ALIVE-SFT-288K to teach response strategies, and Reinforcement Learning (RL) with Behavior-Aligned Credit Assignment (BACA) on ALIVE-RL-3K to refine decisions across multi-turn interactions. ALIVE achieved the highest overall scores on four public benchmarks and the newly introduced FSI-Bench, demonstrating strong interactive capabilities.

## Key points
- **ALIVE** enables interactive streaming video understanding by supporting proactive monitoring, streaming task coordination, and feedback-seeking interaction.
- Training involves two stages: **Contrastive SFT** (teaches strategy selection/response gating) and **RL with BACA** (refines behaviors by combining trajectory-level and local advantages).
- **ALIVE-SFT-288K** and **ALIVE-RL-3K** are the trained model variants, built upon datasets supporting monitoring, task coordination, and feedback seeking.
- **FSI-Bench** is introduced to specifically evaluate feedback-seeking interaction and subsequent task completion.
- Interactive streaming models support richer outputs compared to passive models, including responding, remaining silent, requesting clarification/feedback, or requesting user execution.
- The model maintains an evolving interaction history ($H_t$), allowing tasks to be added, canceled, or modified over time.
- ALIVE preserves strong video understanding while substantially improving performance on interactive tasks across multiple benchmarks.

## Why it matters
Software engineers and data practitioners working on multimodal AI systems should care because ALIVE provides a proven framework for transforming passive video LLMs into capable, proactive assistants. This allows for the development of systems that sustain complex, ongoing interactions with users as video streams unfold.
