---
title: "The Context Tax of Agentic Development"
article: "the-context-tax-of-agentic-development-6e36ddb0.md"
source: "Expedia Group Tech Blog"
url: "https://medium.com/expedia-group-tech/the-context-tax-of-agentic-development-0bb9de03237c?source=rss----38998a53046f---4"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:22:44+00:00"
---

# Summary: The Context Tax of Agentic Development

## Summary
The primary challenge in agentic development is not code generation, but "context coordination," where unclear context causes agents to accelerate the wrong work rather than merely delaying tasks. At Expedia Group, a concrete example involved a hidden semantic mapping in AI Workbench where a URL implied one environment but served data from another. To combat this, the team moved beyond mere documentation by creating structured, machine-readable context (like `STATUS.yaml`) alongside narrative documents. This allows agents to operate from a shared, explicit understanding, making the process repeatable and improving decision-making quality.

## Key points
- The bottleneck in agentic development is context coordination, leading to the "agentic velocity trap."
- An example involved AI Workbench where a URL implied environment A but served data from environment B due to hidden networking nuances.
- Context must be explicit enough for alignment and structured enough for agents to use without inventing missing pieces.
- Traditional documentation is archival; agentic context must be written early to define the semantic boundary of the work.
- The team uses a combination of narrative documents (e.g., PRDs) and machine-readable files (e.g., `STATUS.yaml`) for structured context.
- Agents utilize "AI skills," which are folders containing a `SKILL.md` file, using the description as a trigger condition to load the full procedure.
- The shift emphasizes answering "what problem are we solving, for whom, and what is out of scope?" before coding begins.
- A major ongoing challenge is "context drift," where reality changes (e.g., in Slack) but the shared context document is not updated.

## Why it matters
Software engineers and data practitioners should care because this framework provides a blueprint for moving beyond simple prompt-response interactions to creating truly integrated, reliable agent workflows. It ensures that the intelligence of the agent is grounded in the team's shared, explicit understanding of the system.
