---
title: "Track Action Model: Repurposing a 3D Point Tracker as a Generalizable Manipulation Policy"
article: "track-action-model-repurposing-a-3d-point-tracker-as-a-generalizable-manipulatio-b3d309a7.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2612.22942"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:20:50+00:00"
---

# Summary: Track Action Model: Repurposing a 3D Point Tracker as a Generalizable Manipulation Policy

## Summary
Track Action Model (TAM) repurposes a pretrained video-diffusion 3D point tracker to function as a generalizable manipulation policy, taking an RGB-D observation and an instruction to forecast dense 3D scene motion. TAM reads these motion latents at task-relevant points to predict a complete sequence of robot poses and gripper commands directly from a single forward pass. Trained solely on synthetic data, TAM achieves zero-shot transfer to real-world tasks, successfully handling occlusion and distractors, and outperforms other baselines.

## Key points
- TAM repurposes a video-diffusion 3D tracker to jointly forecast scene motion and predict robot actions.
- It utilizes a reference-anchored structure, keeping forecast motion latents aligned with the initial scene.
- The action head pairs motion latents with initial scene geometry and robot state to predict robot poses and gripper commands.
- Both dense trajectories and a complete action sequence are decoded from shared forecast latents in one pass.
- The model is trained on 40,000 synthetic demonstrations with aligned dense 3D tracks and robot actions.
- In zero-shot real-world tests, TAM handles occlusion and visual distractors.
- It demonstrates few-shot spatial generalization, adapting to new tasks from only ten demonstrations in different layouts.

## Why it matters
Software engineers and data practitioners in robotics should care because TAM provides a highly generalizable framework that bridges the gap between large-scale visual pretraining and robust, real-world robotic control without requiring extensive real-world fine-tuning.
