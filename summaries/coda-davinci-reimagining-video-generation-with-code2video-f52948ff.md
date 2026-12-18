---
title: "Coda-DaVinci: Reimagining Video Generation with Code2Video"
article: "coda-davinci-reimagining-video-generation-with-code2video-f52948ff.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2611.26595"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T18:55:19+00:00"
---

# Summary: Coda-DaVinci: Reimagining Video Generation with Code2Video

## Summary
Coda-DaVinci is a task-adaptive agentic framework designed to reimagine video generation within the Code2Video paradigm by intelligently guiding the process with agent-authored 3D proxies. The framework systematically analyzes proxy granularity (coarse, medium, fine), physics simulation, and prompting, revealing task-dependent trade-offs where medium-grained proxies with physics simulation yield the highest pooled performance. Coda-DaVinci achieves leading instruction following on VTR and scene consistency on R2M, while also improving physical plausibility and visual realism compared to existing Code2Video baselines.

## Key points
- Code2Video uses an agent to create 3D proxies that guide a video generation model, enabling explicit control over structure and dynamics.
- The framework studies proxy granularity (G0, G1, G2), physics requirements (P0, P1), and prompt enhancement (PE0, PE1, PE2).
- Coda-DaVinci employs task-adaptive routing, selecting 3D modeling when control is needed and favoring direct generation otherwise.
- For modeled scenes, it uses medium-grained proxies for environments/objects and coarse proxies for human subjects.
- A multi-agent harness preserves scene assets, allows visual inspection, and uses an independent agent for repair.
- Experiments show Coda-DaVinci leads in instruction following on VTR and scene consistency on R2M.
- It improves physical plausibility over direct generation on World Models’ Last Exam in Physics.
- Blender rendering offers higher quality than Three.js at a greater token cost.

## Why it matters
Software engineers and data practitioners working on generative AI, especially video synthesis, should care because Coda-DaVinci provides a robust, adaptable framework to move beyond monolithic Code2Video approaches, offering clear guidelines for optimizing proxy construction and prompting for specific tasks.
