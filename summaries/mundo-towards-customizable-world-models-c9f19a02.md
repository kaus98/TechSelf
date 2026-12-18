---
title: "Mundo: Towards Customizable World Models"
article: "mundo-towards-customizable-world-models-c9f19a02.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2611.37932"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:09:38+00:00"
---

# Summary: Mundo: Towards Customizable World Models

## Summary
MUNDO is a customizable world model that transforms context views of a scene into an editable, executable world, separating the physical properties from the visual appearance. A vision-language agent reconstructs this world by composing and refining 3D detector proposals, which are then executed by a physics engine under specified actions. The resulting simulated states are rendered by a video diffusion model, guided by the original context views, leading to superior performance in proxy reconstruction and camera-controlled video generation.

## Key points
- MUNDO represents objects and physical properties in an editable, executable scene program, unlike implicit scene states in existing video models.
- A vision-language agent recovers the object layout from context views and refines it using automatic visual verification and numerical fitting.
- The system separates spatial layout/physical properties (in the proxy world) from appearance (retained in context views).
- A physics engine executes the scene program under specified actions and physical settings to compute motion and contact.
- A video diffusion model renders the resulting proxy frames, conditioned on the context views, to maintain visual fidelity.
- On CA-1M, MUNDO improves the F1 at IoU 0.25 from 41.0 to 51.3 compared to Boxer.
- In camera-controlled video generation, MUNDO achieves the highest PSNR on both ScanNet++ and Tanks and Temples.
- In physics-grounded video generation, MUNDO videos exhibit a trajectory IoU of 0.83.

## Why it matters
Software engineers and data practitioners working with generative models need MUNDO because it allows them to move beyond visually realistic predictions to physically valid and controllable simulations. This enables interventions like changing gravity or friction after the scene has been observed.
