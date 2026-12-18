---
title: "ForceHarness: Turning Force into Action and Physics for Frozen Frontier Models"
article: "forceharness-turning-force-into-action-and-physics-for-frozen-frontier-models-0f229856.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2611.21099"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:00:52+00:00"
---

# Summary: ForceHarness: Turning Force into Action and Physics for Frozen Frontier Models

## Summary
ForceHarness is a system designed to enable frozen, API-only frontier models to utilize contact forces for robot manipulation without requiring demonstrations or fine-tuning. It achieves this by implementing three layers: force sensing/calibration, self-terminating force primitives, and a physics translation layer. On a real robot, ForceHarness boosts GPT-6 Astra's zero-shot success rate from 3.3% to 90.0%, and in simulation, it improves performance on ForceBench by 17.5 percentage points and on the newly introduced HiddenPhys benchmark by 34.3 percentage points.

## Key points
- **ForceHarness Structure:** Consists of three layers: force sensing/calibration, self-terminating force primitives, and a physics translation layer.
- **Self-Terminating Primitives:** These are callable contact skills (e.g., *probe*, *push*, *slide*, *screw*) that regulate force autonomously and terminate upon a contact event.
- **Physics Translation Layer:** Converts raw force traces from primitives into interpretable physical quantities with uncertainty estimates (e.g., mass, contact height).
- **Force Sensing/Calibration:** Estimates environmental force ($F$) from wrist sensors or joint torques ($\tau_{ext}$) using least squares.
- **Real Robot Performance:** Raises GPT-6 Astra's zero-shot success rate from 3.3% to 90.0% on six contact-rich tasks.
- **Simulation Performance (ForceBench):** Improves performance from 70.0% to 87.5% on the public ForceBench suite.
- **HiddenPhys Benchmark:** A new seven-task MuJoCo benchmark with hidden physical variables, where ForceHarness raises success from 62.1% to 96.4%.
- **Ablation Insight:** Smaller models show significantly better decision-making when provided physical quantities rather than raw force values.

## Why it matters
Software engineers and data practitioners working with large, frozen foundation models for robotics should care because ForceHarness provides a general, training-free method to inject crucial physical intuition into these models. This allows them to tackle complex, contact-dependent manipulation tasks immediately upon deployment.
