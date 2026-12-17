---
title: "How Ramp builds with AI"
article: "how-ramp-builds-with-ai-408e34ea.md"
source: "The Pragmatic Engineer"
url: "https://newsletter.pragmaticengineer.com/p/how-ramp-builds-with-ai"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:26:58+00:00"
---

# Summary: How Ramp builds with AI

## Summary
Ramp built its own AI infrastructure from scratch, enabling features like an internal coding agent and automated code review, which are now being turned into market products. The company's CTO merges 100-300 Pull Requests (PRs) monthly, largely due to AI automations. Key systems include Inspect (coding harness), Laminar (managed agents platform), and Ramo Router (smart model routing), leading to significant productivity gains and cost optimization.

## Key points
- Ramp's CTO merges 100-300 PRs per month, many via Inspect automations.
- Ramp uses a mix of its own inference and external providers (OpenAI, Anthropic), leveraging flex tiers for cost savings (tokens are half price at night/weekends).
- New abstractions like Chat completions, MCP, and Agent skills boost productivity alongside new models.
- AI spend optimization focuses on targeted interventions, noting that OpenAI's Luna model is about 50x cheaper at a task-level than Astra.
- Inspect serves as Ramp's cloud-based dev environment for new joiners, eliminating local setup needs.
- Code review thoroughness is traded off against cost, with agents debating changes.
- Ramp is experimenting with PRs that push directly to production without human involvement.
- The company prioritizes business impact over the number of PRs when conducting performance reviews.

## Why it matters
Software engineers and data practitioners should care because Ramp demonstrates a practical, end-to-end blueprint for building proprietary AI tooling, covering everything from model selection and inference optimization to agentic workflows and productization.
