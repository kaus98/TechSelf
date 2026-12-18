---
title: "WorldLeague: Benchmarking Physical Agency"
article: "worldleague-benchmarking-physical-agency-51e57efa.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2611.30989"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:26:03+00:00"
---

# Summary: WorldLeague: Benchmarking Physical Agency

## Summary
WorldLeague is a new benchmark designed to compare the physical agency of AI systems by testing them across 60 simulated robot tasks. These tasks are organized into three tracks—WorldSeek, WorldShape, and WorldShift—and span six capability dimensions, measuring both progress (Interactive Score) and full goal achievement (physical success rate). Among 13 tested systems, Claude Fable 5.2 achieved the highest mean Interactive Score (28.58/100) and succeeded on 13 of the 60 goals. This provides a shared basis for assessing autonomous physical capabilities across Embodied, Physical, and Agentic AI.

## Key points
- WorldLeague comprises 60 simulated robot tasks evaluated against shared goals and constraints.
- Tasks are categorized into three tracks: WorldSeek (navigation/grounding), WorldShape (geometric reconfiguration), and WorldShift (temporal memory/adaptation).
- Six capability dimensions are measured, resulting in a *Physical Agency Profile* for each system.
- Evaluation measures include the Interactive Score (progress toward goal) and physical success rate (full goal achievement).
- The benchmark tests Vision-Language Models (VLMs), Vision-Language-Action (VLAs), and World-Action Models (WAMs).
- Claude Fable 5.2 achieved the highest mean Interactive Score (28.58/100) and succeeded on 13 tasks.
- GPT-6.1-Sol and GPT-6-Astra tied for first in constraint management tasks.
- Even when VLMs answer final questions correctly, they scored zero in the Interactive Score for 71.8% of episodes.

## Why it matters
Software engineers and data practitioners working in Embodied, Physical, or Agentic AI should care because WorldLeague offers a standardized, multi-faceted way to quantify *what* an AI system can autonomously accomplish in the physical world, beyond just task completion.
