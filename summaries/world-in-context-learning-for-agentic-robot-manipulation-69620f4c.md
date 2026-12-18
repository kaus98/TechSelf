---
title: "World In-Context Learning for Agentic Robot Manipulation"
article: "world-in-context-learning-for-agentic-robot-manipulation-69620f4c.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2611.12885"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:25:40+00:00"
---

# Summary: World In-Context Learning for Agentic Robot Manipulation

## Summary
World In-Context Learning (WICL) is a paradigm that extends In-Context Learning (ICL) by incorporating feedback from a world, allowing agents to learn skills semantically without updating network weights. The proposed infrastructure, RoboScript, achieves 83.4% mean success on all 50 RoboTwin 2.0 tasks using only one demonstration per task across clean and randomized settings. This outcome surpasses the strongest trained action policy by over 20 points, demonstrating that a robot can learn in context as effectively as in weights when a world loop is present.

## Key points
- WICL decouples task skill from network weights by rehearsing tasks in a world and writing feedback into the context.
- RoboScript is the modular infrastructure implementing WICL for agentic manipulation.
- The method achieves 83.4% mean success on 50 RoboTwin 2.0 tasks with one demonstration per task and no gradient updates.
- WICL generalizes across visual distributions, maintaining high success rates under domain randomization.
- Reflection improves the frozen Task Memory, rescuing more episodes than it breaks on difficult tasks.
- The framework demonstrates improvement with foundation models (e.g., GPT-6.1-Sol reaching 83.6/83.2%).
- Task Memories can transfer across embodiments, successfully deploying on a physical dual-arm robot.
- Strict data isolation ensures that deployment inputs are identical to those available on a real robot.

## Why it matters
Software engineers and data practitioners should care because WICL provides a path to achieving state-of-the-art robotic performance without the need for extensive retraining cycles, enabling faster adaptation and recursive self-improvement.
