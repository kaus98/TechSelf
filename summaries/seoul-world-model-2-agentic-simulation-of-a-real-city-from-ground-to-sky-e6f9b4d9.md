---
title: "Seoul World Model 2: Agentic Simulation of a Real City from Ground to Sky"
article: "seoul-world-model-2-agentic-simulation-of-a-real-city-from-ground-to-sky-e6f9b4d9.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2612.05086"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T12:09:21+00:00"
---

# Summary: Seoul World Model 2: Agentic Simulation of a Real City from Ground to Sky

## Summary
Seoul World Model 2 (SWM2) is an agentic world simulator that extends the capabilities of SWM1 by allowing it to generate grounded video simulations from natural-language queries, observing the city from street level to aerial views. The agentic workflow derives scenario constraints from geospatial records, plans appropriate camera routes, and uses "simulation drafts" to guide the world model in synthesizing dynamic events. SWM2 significantly improves performance, reducing street-level FVD by 27.3% and aerial camera error by 65.9% compared to SWM1, achieving an 83.3% scenario success rate on 66 urban scenarios.

## Key points
- **Agentic Simulation:** SWM2 uses an agentic workflow to interpret queries, retrieve geospatial evidence, derive scenario constraints, and plan camera routes.
- **Simulation Draft:** Instead of just text, the agent edits retrieved references into visual drafts that show the scenario's extent and progression, guiding the world model.
- **Multi-scale Coverage:** It synthesizes flight videos from sparse aerial panoramas using a geometry-conditioned interpolator, enabling observation from ground to sky.
- **Data Grounding:** SWM2 utilizes multimodal RAG, combining imagery, city records (terrain, buildings), and physical reasoning.
- **Performance Gains:** Reduced street-level FVD from 511.80 to 372.15 and reduced aerial camera error by 65.9% relative to SWM1.
- **Scenario Success:** Achieved an 83.3% scenario success rate on 66 urban scenarios while preserving the surrounding scene.
- **SWM1 Foundation:** Builds upon SWM1, which uses autoregressive video generation conditioned on retrieved street-view images.
- **Unified Conditioning:** Camera motion is normalized to a shared scale for consistent control across both street and aerial altitudes.

## Why it matters
Software engineers and data practitioners working in generative AI, simulation, and robotics should care because SWM2 provides a robust, grounded framework for moving beyond simple video rendering to complex, controllable scenario simulation in real-world environments.
