---
title: "MarrBench: Can Multimodal Agents Solve Classic Vision Tasks?"
article: "marrbench-can-multimodal-agents-solve-classic-vision-tasks-b0fe5fe2.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2611.38006"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:06:43+00:00"
---

# Summary: MarrBench: Can Multimodal Agents Solve Classic Vision Tasks?

## Summary
MarrBench introduces a new benchmark to evaluate how well generalist multimodal agents solve classic vision tasks by requiring them to draw the result map via a program, rather than just answering a question or relying on direct computation. The suite contains 54 tasks across eight families, and top-performing models like Gemini 4 Argon achieved an overall score of 65.2/100. The key finding is that while agents are good at coarse recognition, they still struggle significantly with pixel-accurate delineation, with coarse credit exceeding pixel-level credit by 14.0–36.4 points across models.

## Key points
- MarrBench poses classic vision tasks to generalist agents under a strict rule: input images reach only the model's vision encoder, and the result map must be drawn by a program the agent writes.
- The benchmark comprises 54 tasks organized into eight families: Edges/Strokes (EDG), Grouping (GRP), Surfaces/Light (SUR), Hidden Structure (HID), Motion/Change (MOT), Restoration (REC), Layout/Graphics (LAY), and Scientific Imagery (SCI).
- The evaluation uses 2 to 5 checkpoints per task with fixed weights, prioritizing the defining pixel geometry of dense outputs.
- Gemini 4 Argon leads the overall scores at 65.2/100, followed by Claude Opus 5.5 (60.2) and GPT-6.1 Sol (60.2).
- Across all models, coarse checkpoint credit exceeds pixel-level credit by 14.0–36.4 points.
- The evaluation environment is a closed-book sandbox, ensuring the score reflects the agent's perception, not external tools.
- The benchmark contrasts with existing methods by removing the "direct route" from input pixels to the scored result map by construction.

## Why it matters
Software engineers and data practitioners working with multimodal agents should care because MarrBench provides a rigorous, perception-centric evaluation standard, revealing that current models excel at recognizing scenes but often fail at pixel-accurate delineation.
