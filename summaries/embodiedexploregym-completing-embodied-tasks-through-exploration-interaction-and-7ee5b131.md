---
title: "EmbodiedExploreGym: Completing Embodied Tasks through Exploration, Interaction, and Memory"
article: "embodiedexploregym-completing-embodied-tasks-through-exploration-interaction-and-7ee5b131.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2611.36464"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T18:59:31+00:00"
---

# Summary: EmbodiedExploreGym: Completing Embodied Tasks through Exploration, Interaction, and Memory

## Summary
EmbodiedExploreGym is a configurable 3D interactive environment built on UnrealZoo designed to evaluate high-level task planning and execution in embodied agents powered by Multimodal Large Language Models (MLLMs). This environment supports first-person observations and a unified tool interface, and it hosts EmbodiedExploreBench, which contains 307 validated tasks across 12 types in 11 scenes. Evaluation of 12 MLLMs on this benchmark showed the strongest model, Gemini-4-Argon, completed 67.43% of tasks, highlighting that long-term memory is crucial for coordinating execution across task stages.

## Key points
- **EmbodiedExploreGym:** A configurable 3D interactive environment built on UnrealZoo for systematic evaluation of embodied task planning and execution.
- **Unified Tool Interface:** Handles spatial computation and path execution, allowing evaluation to focus on task planning.
- **EmbodiedExploreBench:** Comprises 307 validated tasks across 12 task types in 11 indoor and outdoor scenes.
- **Task Complexity:** Tasks involve multi-stage planning (MSP), memory utilization, reasoning over multiple information sources (MSR), and continuous execution between indoor/outdoor spaces (Cross I/O).
- **Evaluation Metrics:** Performance is measured via overall task success rate, subtask completion rates, and execution trajectories.
- **Key Finding:** Long-term memory and state tracking are particularly discriminative capabilities among the evaluated models.
- **Outcome:** The strongest model, Gemini-4-Argon, achieved a 67.43% overall task success rate.

## Why it matters
Software engineers and data practitioners working with embodied AI and MLLMs should care because this benchmark provides a rigorous, standardized platform to test an agent's ability to plan and complete complex, long-horizon tasks reliably.
