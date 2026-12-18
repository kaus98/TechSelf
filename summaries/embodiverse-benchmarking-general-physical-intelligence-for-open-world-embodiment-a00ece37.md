---
title: "EmbodiVerse: Benchmarking General Physical Intelligence for Open-World Embodiments"
article: "embodiverse-benchmarking-general-physical-intelligence-for-open-world-embodiment-a00ece37.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2612.04362"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T18:59:41+00:00"
---

# Summary: EmbodiVerse: Benchmarking General Physical Intelligence for Open-World Embodiments

## Summary
EmbodiVerse is introduced as the first large-scale benchmark designed to evaluate general physical intelligence across open-world embodiments and practical tasks, moving beyond narrow laboratory settings. It comprises 1,000 tasks spanning 143 embodiments across five application domains, and critically incorporates embodiment disruptions like sensor and actuator faults. Experiments showed that foundation models achieve a peak success rate of 47.0% under nominal conditions and 35.7% during disruption evaluation, demonstrating emerging cross-embodiment competence but struggling with reliable execution.

## Key points
- EmbodiVerse is the first large-scale benchmark for open-world embodiments and tasks.
- It consists of 1,000 tasks across 143 embodiments spanning five application domains: engineering, transport, services, agriculture, and science.
- Tasks are derived from real-world scenarios via a real-to-sim pipeline with rigorous validation.
- It features "embodiment disruptions" to test online adaptation (e.g., missing configuration, sensor/actuator faults).
- Nominal evaluation success rate peaked at 47.0%, while disruption evaluation peaked at 35.7%.
- Models show emerging general embodiment awareness and online identification capabilities.
- Models struggle with high-frequency stabilization, despite adapting to diverse morphologies.
- The benchmark provides a unified interface and three control modes for evaluation.

## Why it matters
Software engineers and data practitioners working on physical AI should care because EmbodiVerse provides a standardized, realistic platform to test generalization, adaptation, and robustness of their foundation models in complex, open-world robotic scenarios.
