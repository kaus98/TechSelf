---
title: "OpticsLab: Can LLM Agents Run Laboratory Experiments?"
article: "opticslab-can-llm-agents-run-laboratory-experiments-5476941f.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2612.13082"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:11:03+00:00"
---

# Summary: OpticsLab: Can LLM Agents Run Laboratory Experiments?

## Summary
OPTICSLAB is an interactive benchmark designed to test if LLM agents can successfully run laboratory experiments, moving evaluation beyond mere reasoning to hands-on execution. The benchmark simulates tabletop optics using a four-layer physics engine and injects six classes of real-world imperfections. Expert protocols achieve 92–100% success on each topic instance, but evaluation across 18 models reveals a significant "knowing–doing gap," with the best model, Claude Opus 5.5, achieving only a 55.0% Pass Rate.

## Key points
- **Benchmark Focus:** Tests LLM agents on running laboratory experiments in tabletop optics.
- **Simulation Engine:** Uses a fast four-layer forward-physics engine covering geometric routing, wave propagation, light–matter interaction, and detection.
- **Imperfections:** Injects six classes of real-world issues: fabrication tolerances, mount offsets, actuator backlash, thermal drift, detector noise, and irreversible optical damage.
- **Scope:** Spans 20 laboratory topics grounded in published experiments and metrology standards.
- **Grading:** Deterministic grading is used via hidden physical states serving as verifiable ground truth.
- **Knowing–Doing Gap:** Measured by comparing Mean Proc (knowing) vs. Pass Rate (doing); Opus 5.5 shows a gap of 90.6% $\rightarrow$ 55.0%.
- **Performance:** The best model, Claude Opus 5.5, scores 55.0% Pass Rate, while smaller open-weight models barely succeed (e.g., 20B models achieve 4.5% Pass Rate).
- **Validation:** The simulator is validated against real laboratory data, accurately predicting a second, held-out measurement after calibration on the first.

## Why it matters
Software engineers and data practitioners working with scientific LLMs should care because OpticsLab provides a rigorous, physics-grounded metric to determine if models can actually *perform* science, not just *describe* it.
