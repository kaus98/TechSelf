---
title: "How to use evals to make GitHub Copilot more effective"
article: "how-to-use-evals-to-make-github-copilot-more-effective-f3c82345.md"
source: "GitHub Blog (Engineering)"
url: "https://blog.github.com/ai-and-ml/github-copilot/how-to-use-evals-to-make-github-copilot-more-effective/"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:22:13+00:00"
---

# Summary: How to use evals to make GitHub Copilot more effective

## Summary
This guide details how to use GitHub Copilot Evals to systematically create and improve skills for recurring tasks, ensuring they perform correctly across various inputs and models. The process involves defining a task and its success criteria, building the eval using Copilot, running the eval to identify failures, and then iteratively refining the skill or eval until consistent passing results are achieved. Ultimately, users can compare performance metrics like speed, token usage, and cost across different models to select the optimal configuration.

## Key points
- **Task Definition:** Clearly define the job, inputs, desired output, and specific success criteria (e.g., "Fits in five bullets or fewer").
- **Eval Creation:** Use Copilot to generate an eval, which consists of **Stimuli** (test cases/inputs) and **Graders** (rules checking criteria).
- **Iterative Improvement:** Run the eval, review failures, and prompt Copilot to make focused improvements to the skill or eval before re-running.
- **Consistency Check:** Run the eval multiple times (e.g., three more times) after passing to ensure the skill performs consistently.
- **Model Comparison:** Run the eval across multiple models to compare performance based on passing graders, speed, token use, and cost.
- **Tools:** Evals can be created and managed via chat or the GitHub Copilot Evals Canvas.

## Why it matters
Software engineers and data practitioners should care because this methodology allows them to move beyond anecdotal testing, providing quantifiable proof that their Copilot skills reliably handle their specific, recurring workflows.
