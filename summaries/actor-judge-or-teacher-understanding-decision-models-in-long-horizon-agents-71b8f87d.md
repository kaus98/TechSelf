---
title: "Actor, Judge, or Teacher? Understanding Decision Models in Long-Horizon Agents"
article: "actor-judge-or-teacher-understanding-decision-models-in-long-horizon-agents-71b8f87d.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2611.17167"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T18:50:55+00:00"
---

# Summary: Actor, Judge, or Teacher? Understanding Decision Models in Long-Horizon Agents

## Summary
Decision models, which provide typed outputs like probabilities for choices, can be evaluated as actors, judges, or teachers in agent systems. The study found that even a poor actor can teach effectively, especially when judged after the episode ends. Specifically, when using the "Progress" question (did this action help?), JEV raised a Qwen2.5-1.5B policy's success on ALFWorld from 72.8% to 82.9% and on WebShop from 56.8% to 71.4%. This suggests that judging actions after the episode reveals the consequences that acting must anticipate.

## Key points
- Decision models answer questions with a typed output (e.g., choice probabilities) for agent action selection, evaluation, or policy teaching.
- When acting, models often fail by being drawn to easier subgoals or skipping prerequisites.
- When judging, seeing the whole trajectory (*Hindsight*) and asking about action contribution (*Progress*) improves performance over just asking about overall success (*Value*).
- JEV, when used as a teacher with *Progress* and *Hindsight*, significantly boosts policy success on ALFWorld (72.8% $\to$ 82.9%) and WebShop (56.8% $\to$ 71.4%).
- The best teaching setup involves using the *Progress* question with the whole trajectory visible (*Hindsight + Progress*).
- The study evaluates three dedicated models (JEV, Decider v1.2, GPT Decisions) and three general LLMs (Qwen prompted, Qwen constrained, GPT Luna).
- The benefit of judging is largest for actions the model handles worst as an actor, particularly those whose value depends on subsequent steps.

## Why it matters
Software engineers and data practitioners should care because this work demonstrates that model suitability should be assessed by judging recorded trajectories, not just by acting performance. This allows for cheap, step-level supervision in agent training without needing explicit step labels or a learned critic.
