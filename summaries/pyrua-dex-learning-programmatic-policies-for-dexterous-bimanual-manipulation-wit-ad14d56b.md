---
title: "PyRUA-Dex: Learning Programmatic Policies for Dexterous Bimanual Manipulation with Coding Agents"
article: "pyrua-dex-learning-programmatic-policies-for-dexterous-bimanual-manipulation-wit-ad14d56b.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2611.33144"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:13:20+00:00"
---

# Summary: PyRUA-Dex: Learning Programmatic Policies for Dexterous Bimanual Manipulation with Coding Agents

## Summary
PyRUA-Dex is a framework that allows coding agents to develop dexterous manipulation policies through a programmatic approach, eliminating the need for demonstrations. The process involves an *exploration* stage where parallel agents search for task skills and compositions, followed by a *refinement* stage where a distilling agent improves the resulting program through randomized scene testing. In simulation, PyRUA-Dex achieved a score of 72.9 on Bench2Dex and 81.0% success on DexJoCo under full randomization, and in real-world tests, it succeeded in 86 of 110 and 47 of 80 trials.

## Key points
- **Framework:** PyRUA-Dex enables coding agents to develop dexterous manipulation policies as programs.
- **Exploration Stage:** Multiple agents explore in parallel in simulation, sharing memory and using state resets to find task skills.
- **Refinement Stage:** A distilling agent improves the program by running it on randomized scenes and enhancing the least reliable stage.
- **Simulation Results:** Achieved 72.9 on Bench2Dex (SOTA at entry) and 81.0% success on DexJoCo (vs. 40.3% for strongest trained policy).
- **Real-World Results:** Succeeded in 86/110 trials on Platform A and 47/80 trials on Platform B.
- **Key Ablations:** Parallel agents, shared memory, and state resets are all necessary; refinement adds 16.0 points.
- **Real2Sim2Real:** The framework successfully transfers programs trained in simulation to real platforms (22-DoF hands with tactile sensors).

## Why it matters
Software engineers and data practitioners working on robotics can use PyRUA-Dex to rapidly develop robust, verifiable manipulation policies without the massive overhead of collecting high-quality demonstrations.
