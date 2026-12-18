---
title: "Just-in-Time Worlds: An Agentic World Model That Grows Where You Go"
article: "just-in-time-worlds-an-agentic-world-model-that-grows-where-you-go-0dfa3c81.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2612.22951"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T12:04:48+00:00"
---

# Summary: Just-in-Time Worlds: An Agentic World Model That Grows Where You Go

## Summary
Just-in-Time Worlds (JiT-World) is an agentic world model designed to grow dynamically as a user explores, overcoming limitations in both video models (lack of explicit state) and coding agents (difficulty modeling real-time detail). The core innovation is using a 2D box interface, where agents specify object-level spatial intent via 3D boxes, leaving detailed geometry and motion to the video model. Experiments demonstrate that JiT-World achieves on-demand world construction, persistent interaction, and out-of-sight dynamics, outperforming baselines by closely following object motion and providing the highest IoU and action-completion ratings.

## Key points
- JiT-World connects coding agents and a streaming video model via 2D boxes to create a continuously explorable world.
- Agents build 3D box layouts and program NPCs on demand, while a world engine executes these actions.
- The video model generates video clips from 2D boxes, text descriptions, and retrieved past clips based on camera pose.
- The 2D box interface allows for fast construction (cheaper than meshes) and enables learning from in-the-wild videos without expensive paired 3D annotations.
- JiT-World supports open-ended interactions (e.g., folding a towel) without needing detailed assets for every interaction.
- Compared to five video-generation baselines, JiT-World achieves the highest IoU, action-completion, and visual-quality ratings.
- The system addresses the limitations of existing proxies by allowing the world to grow continuously rather than being pre-defined.

## Why it matters
Software engineers and data practitioners working on generative AI, simulation, and embodied agents should care because JiT-World provides a robust, scalable framework for building interactive, evolving virtual environments that seamlessly integrates agentic control with high-fidelity visual rendering.
