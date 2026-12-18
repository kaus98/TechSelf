---
title: "FrontierPhysics: Evaluating Agents for End-to-End Physics Research"
article: "frontierphysics-evaluating-agents-for-end-to-end-physics-research-30dc5c7f.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2611.06910"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:01:39+00:00"
---

# Summary: FrontierPhysics: Evaluating Agents for End-to-End Physics Research

## Summary
FRONTIERPHYSICS is an end-to-end benchmark featuring 56 tasks, created by 42 physicists based on their own research, spanning nine domains across theoretical, computational, and experimental physics. Each task requires agents to perform literature review, plan research, conduct experiments, and produce structured outputs and manuscripts. The evaluation combines deterministic verifiers with expert-authored rubrics, and across 22 models in 26 configurations, no configuration passed more than 46 of its 168 rollouts. Manual analysis suggests that frontier agents' primary weaknesses are insufficient rigorous reasoning and limited expert intuition, rather than knowledge gaps or execution errors.

## Key points
- FRONTIERPHYSICS contains 56 tasks derived from the personal research of 42 physicists.
- Tasks cover nine domains across theoretical, computational, and experimental physics.
- Agents must produce both deterministic artifacts (e.g., computed quantities) and a paper manuscript.
- Evaluation uses a combination of deterministic verifiers and rubric-based grading by reviewer agents (Equation 1).
- The task curation pipeline involves general review, domain-expert peer review, and failure-mode analysis.
- Across 22 models in 26 configurations, the maximum pass rate observed was 46 out of 168 rollouts.
- Agent weaknesses identified through manual review are insufficient rigorous reasoning and limited expert intuition.
- The benchmark moves beyond isolated sub-tasks and paper reproduction to evaluate full research workflows.

## Why it matters
Software engineers and data practitioners working on AI agents should care because this benchmark provides a rigorous, end-to-end evaluation of research quality, not just correctness. It highlights that current frontier models struggle with deep reasoning and expert intuition within a scientific context.
