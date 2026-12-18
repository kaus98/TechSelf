---
title: "Innata-0: A Native Embodied World System with Model-Agent Co-Design"
article: "innata-0-a-native-embodied-world-system-with-model-agent-co-design-f19b30ed.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2611.30254"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:03:22+00:00"
---

# Summary: Innata-0: A Native Embodied World System with Model-Agent Co-Design

## Summary
Innata-0 introduces a native embodied world system that jointly designs an embodied world-action model ($\text{Innata-0-WAM}$) and an agent ($\text{Innata-0-Agent}$) to handle the open-ended and dynamic nature of the physical world. The system enables three core capabilities: *Plan* (long-horizon task coordination), *Recover* (handling failures), and *Evolve* (adapting through experience). Evaluations show strong capabilities, with $\text{Innata-0}$ achieving an EWM score of 67.63 on WorldArena 2.0 Track 1 and 60.2% overall success on RoboCasa365.

## Key points
- **Innata-0-WAM:** The embodied model, built on a tri-tower Mixture-of-Transformers architecture, provides understanding, prediction, and action generation.
- **Innata-0-Agent:** The system coordinator responsible for long-horizon execution, memory management, outcome verification, and invoking recovery.
- **Co-design Protocol:** A bidirectional protocol where model capabilities shape agent delegation, and agent requirements guide model training.
- **Native Capabilities:** The system is defined by its ability to *Plan*, *Recover*, and *Evolve*.
- **Data Construction:** Uses a *Task-Oriented Knowledge Refinement* pipeline to explicitly annotate task goals, subtask relationships, and completion evidence from heterogeneous sources.
- **Evaluation Results:** Achieved the highest EWM score (67.63) on WorldArena 2.0 Track 1 among open-source models.
- **RoboCasa365 Performance:** Achieved 60.2% overall success and 88.4% success rate on Atomic-Seen tasks.

## Why it matters
Software engineers and data practitioners working on embodied AI should care because Innata-0 provides a robust framework for moving beyond standalone models to achieve reliable, adaptive physical intelligence through integrated model-agent co-design.
