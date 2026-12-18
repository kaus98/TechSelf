---
title: "Skill-Venus: Towards Agent-Oriented Skill Search"
article: "skill-venus-towards-agent-oriented-skill-search-5fd11fef.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2611.38132"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:17:36+00:00"
---

# Summary: Skill-Venus: Towards Agent-Oriented Skill Search

## Summary
Skill-Venus introduces an agent-oriented skill search framework that enables on-demand skill acquisition by allowing agents to formulate queries during task execution, rather than just at the start. The framework utilizes a skill-search meta-skill to autonomously search, inspect, and load skills as new needs arise during a task. By training the skill searcher with a masked contrastive objective derived from agent execution trajectories, Skill-Venus improves average end-to-end task scores by 6.3% while reducing skill search calls by 26.4% across three agent models.

## Key points
- **Paradigm:** Agent-oriented skill search, shifting discovery from preselection based on initial user requests to on-demand acquisition during execution.
- **Method:** A skill-grounded synthesis pipeline creates nearly 100K executable tasks from existing skills.
- **Data:** 156K positive training pairs are extracted from agent trajectories, linking a search query to a skill that helped move the task forward.
- **Objective:** The skill searcher is trained using a masked contrastive objective, incorporating task utility alongside query-skill relevance.
- **Benchmarks:** Two complementary benchmarks are introduced: SkillBench-Venus-S (offline search on 1,000 queries) and SkillBench-Venus-E (end-to-end execution on 250 tasks).
- **Results:** Skill-Venus improves Recall@5 by up to 13.27 percentage points over base models.
- **Performance:** Across three agent models, it yields a 6.3% improvement in average end-to-end task scores and a 26.4% reduction in skill search calls.

## Why it matters
Software engineers and data practitioners working with LLM agents should care because Skill-Venus provides a robust, adaptive mechanism for skill discovery, leading to more efficient and higher-performing agent systems.
