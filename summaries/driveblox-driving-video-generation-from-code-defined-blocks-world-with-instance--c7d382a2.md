---
title: "DriveBlox: Driving Video Generation from Code-Defined Blocks World with Instance-Level Memory"
article: "driveblox-driving-video-generation-from-code-defined-blocks-world-with-instance--c7d382a2.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2612.04169"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T18:58:13+00:00"
---

# Summary: DriveBlox: Driving Video Generation from Code-Defined Blocks World with Instance-Level Memory

## Summary
DriveBlox introduces a driving video diffusion model that conditions generation on a code-defined blocks world, which is an editable abstraction built from a single image or video by a closed-loop coding agent. This representation precisely specifies both instance motion and the ego trajectory, enabling instance-level KV caching. DriveBlox achieves the most accurate instance placement and ego-motion control among driving generators, faithfully placing unseen maneuvers and substantially improving identity consistency for returning vehicles.

## Key points
- **Code-Defined Blocks World:** A controllable abstraction of the world where every static and dynamic instance is an editable 3D block, built by a closed-loop coding agent.
- **Instance-Level KV Caching:** Tokens for each instance are cached from its best observations and re-embedded upon reappearance, attending to far fewer tokens than frame-level caching.
- **Pipeline:** Real-to-sim abstraction (observation $\rightarrow$ code world) and sim-to-real generation (code world $\rightarrow$ video diffusion model).
- **Control:** Provides precise controllability over traffic participants, road layout, and static surroundings, unlike prior methods.
- **Performance:** Achieves the most accurate instance placement and ego-motion control among driving generators.
- **Generalization:** Shows zero-shot generalization capability to out-of-distribution scenarios.
- **Memory Efficiency:** Reduces memory usage by $24\times$ compared to dense KV caching for a 55-second sequence (from $14.7$ GiB to $0.617$ GiB).
- **Key Results:** Places vehicles performing unseen maneuvers in $98.1\%$ of frames and raises re-identification accuracy to $45.6\%$.

## Why it matters
Software engineers and data practitioners working on realistic driving simulators or video generation pipelines should care because DriveBlox offers superior control, memory efficiency, and long-term consistency compared to existing state-of-the-art methods.
