---
title: "Part 1: Grading an analytics agent like an exam"
article: "part-1-grading-an-analytics-agent-like-an-exam-c789d901.md"
source: "Grab Engineering"
url: "https://engineering.grab.com/part-1-grading-an-analytics-agent"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:00:46+00:00"
---

# Summary: Part 1: Grading an analytics agent like an exam

## Summary
Grab implemented an evaluation framework to grade an analytics AI agent, which initially achieved a correctness score of 15.1% out of 119 questions. The system uses a golden dataset, triage rules, and human review to measure reliability, leading to a correctness score of 91.4% four months later. This rigorous grading process, supplemented by a five-axis performance radar, allows the team to systematically improve the agent's accuracy, efficiency, and health.

## Key points
- The agent answers questions about fulfilment metrics across Grab's delivery and mobility marketplace.
- Evaluations use a golden dataset of questions, each with a defined answer contract (source, table, filters, value).
- Failures are routed via a triage rule to the specific owner responsible for fixing them, after checking if the question itself is defective.
- The five-axis performance radar tracks Correctness, Tool efficiency, Speed, Token economy, and Dataset health.
- The team uses pass@1 as the headline metric, rerunning evaluations regularly to establish a trend/direction.
- A structural A/B test showed that reorganizing context documents could improve cost metrics (e.g., 28% fewer tokens) without sacrificing accuracy.
- The evaluation loop involves analysts authoring/fixing cases or documents, followed by human review and subsequent evaluation runs.
- Offline exams test single inputs, which differs from the varied nature of real production user asks.

## Why it matters
Software engineers and data practitioners should care because this framework provides a quantifiable, multi-dimensional method for reliably grading and iterating on AI agents, moving beyond simple accuracy to measure operational cost and speed.
