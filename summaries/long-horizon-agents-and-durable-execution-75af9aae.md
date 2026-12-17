---
title: "Long-horizon agents and durable execution"
article: "long-horizon-agents-and-durable-execution-75af9aae.md"
source: "Martin Fowler"
url: "https://martinfowler.com/articles/durable-execution-agents.html"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:47:01+00:00"
---

# Summary: Long-horizon agents and durable execution

## Summary
Long-horizon agents automate complex, unpredictable tasks spanning days or weeks by using an agentic loop that interacts with external systems and people. Durable execution is a pattern that allows these agents to recover from failures like process crashes or network issues by recording the result of each external interaction. This enables the program to restart, skip completed steps, and rebuild its state to move toward its goal. The outcome is the ability to reliably complete complex, long-running tasks despite real-world volatility.

## Key points
- Long-horizon agents automate complex tasks that involve multiple exchanges over long periods (days or weeks).
- The agentic loop consists of a goal, tools for action, state tracking, and a model that decides the next action.
- Durable execution involves a runtime recording the result of each step interacting with the outside world.
- Failures addressed by durable execution include process crashes, remote API call failures, and concurrency issues.
- Specific failure modes handled include "outcomes the agent doesn't see" and "the world moves on while you wait."
- The agent's state is maintained by the `apply` method of each tool, updating the `State` object.
- The `decider.decide` function, which calls the model, selects the next tool based on the goal, state, and allowed tools.
- Durable execution primitives allow the harness to focus on domain-specific logic rather than boilerplate failure handling.

## Why it matters
Software engineers and data practitioners working with AI agents should care because durable execution provides the necessary infrastructure to move agents from simple, single-turn tasks to reliable, production-grade systems capable of handling real-world complexity.
