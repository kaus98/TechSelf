---
title: "Securing AI Agents: Lessons From Real-World Deployment"
article: "securing-ai-agents-lessons-from-real-world-deployment-1f0f98aa.md"
source: "Uber Engineering"
url: "https://www.uber.com/blog/securing-ai-agents/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:12:24+00:00"
---

# Summary: Securing AI Agents: Lessons From Real-World Deployment

## Summary
Agentic AI introduces a security model where risks shift to the semantic layer, necessitating controls beyond traditional identity and API authorization to govern agent behavior. Uber developed a defense-in-depth framework spanning provisioning, runtime enforcement, and continuous assurance to address threats like prompt injection and goal hijacking. This framework evaluates actions against an agent's persona, intents, and context, leading to a system that ensures actions are not just *authorized* but also *appropriate*.

## Key points
- The security challenge in agentic AI involves risks like prompt injection, tool/memory poisoning, goal hijacking, and behavioral drift.
- The defense-in-depth framework includes an agent registry, personas/intents, constraints, tool/MCP validation, context-aware guardrails, and continuous red teaming.
- At runtime, prompt provenance and evidence chaining correlate privileged actions back to the user's request, defending against indirect attacks.
- The architecture extends traditional security by evaluating *why* an action is taken, not just *who* or *what* is accessing the resource.
- Provisioning involves an automated analysis platform (Argus) that derives structured intents from source code and configurations.
- Runtime enforcement utilizes small, specialized, locally hosted models to meet strict latency budgets.
- The system is embedded across Uber's stack, allowing agents to inherit protections automatically.

## Why it matters
Software engineers and data practitioners building autonomous AI systems must care because this framework provides practical, production-scale patterns for building security into the agent architecture from the start, rather than retrofitting it.
