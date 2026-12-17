---
title: "AI SRE: what is it, how could it change on-call – and does it work?"
article: "ai-sre-what-is-it-how-could-it-change-on-call-and-does-it-work-3bd3315e.md"
source: "The Pragmatic Engineer"
url: "https://newsletter.pragmaticengineer.com/p/ai-sre"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:25:46+00:00"
---

# Summary: AI SRE: what is it, how could it change on-call – and does it work?

## Summary
AI SRE is rapidly gaining traction due to increased deployment frequency, which is driving up incident rates, making better on-call tooling essential. This concept primarily involves AI agents speeding up incident investigation, often within Slack, though debate remains over whether they should autonomously make code changes. Key advancements include using context layers with knowledge graphs and adversarial agents to improve accuracy, while balancing speed and cost through techniques like model routing. The outcome suggests engineers will face fewer, but potentially harder, pages, while also mitigating risks like deskilling.

## Key points
- AI SRE is driven by increased deployment frequency, leading to higher incident rates (Rootly data shows pages are up, with outside-business-hours pages nearly doubling).
- AI SRE tools primarily focus on speeding up the incident investigation phase, which traditionally involves checking alerts, dashboards, runbooks, and logs.
- Investigation agents often use orchestration and subagents, allowing engineers to steer the investigation via Slack commands.
- A "context layer" utilizing a knowledge graph and memory is a common practice for better investigation outcomes.
- Accuracy is enhanced by verifying hypotheses with adversarial agents and a mix of models, though measurement remains company-specific.
- Tradeoffs between speed, cost, and accuracy are managed through engineering techniques like model routing and tracking cache hit rate.
- Fully autonomous agents are not yet standard, but AI agents triaging and silencing pager calls is becoming common.
- High trust in vendors is a major driver for companies building in-house AI SRE tools, due to the extensive data access required (telemetry, logs, VCS).

## Why it matters
Software engineers and data practitioners should care because AI SRE is fundamentally changing the on-call experience, moving from manual "shovel work" to AI-augmented context provision. This shift necessitates understanding how to leverage, trust, and potentially build these agents to manage the rising complexity of modern systems.
