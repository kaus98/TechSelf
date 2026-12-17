---
title: "Building the Operating Model for Agentic AI at Expedia Group"
article: "building-the-operating-model-for-agentic-ai-at-expedia-group-d0cb634a.md"
source: "Expedia Group Tech Blog"
url: "https://medium.com/expedia-group-tech/building-the-operating-model-for-agentic-ai-at-expedia-group-f7555fcce506?source=rss----38998a53046f---4"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:42:41+00:00"
---

# Summary: Building the Operating Model for Agentic AI at Expedia Group

## Summary
Expedia Group is building a connected operating model to enable rapid, yet standardized, adoption of agentic AI across its business functions. This model encompasses communication, platform tooling, governance, and enforcement, moving beyond fragmented experiments toward durable capabilities. The core principle is that specialized, multi-agent systems, rather than a single monolithic agent, will drive the whole-trip experience. By shifting evaluations left ("evals are the new PRD"), the company ensures expectations are baked into the design, allowing teams to build velocity by leveraging shared standards and patterns.

## Key points
- **Agent Definition:** An agent is an AI-powered system with a clear goal, bounded memory, defined skills, orchestration, secure tool access, evaluation, and observability.
- **Architecture:** The future is a composed, multi-agent system, where specialized agents handle discrete jobs that are orchestrated to create an end-to-end experience.
- **Evals as PRD:** Evaluations must be defined before building to encode expected behaviors, failure modes, and risk criteria, creating a shared language for quality.
- **Operating Model Layers:** The readiness is built on four layers: Communication/Culture, Platform/Tooling, Governance, and Enforcement/Recommendations.
- **Communication/Culture:** Focuses on local experimentation ("fan out") followed by shared guidance via AI Champion groups and cross-team guilds ("fan back in").
- **Platform/Tooling:** Provides a common GenAI/agentic fabric supporting model optionality, shared evaluation tooling, and the Model Context Protocol (MCP).
- **Governance:** Requires registering and risk-rating every AI initiative, ensuring standards correlate to risk (e.g., lightweight helper vs. traveler-facing planner).
- **Enforcement:** Agent Release Tollgates are progressive, risk-tiered checkpoints integrated into the SDLC to proactively enforce ML/AI Model Principles.

## Why it matters
Software engineers and data practitioners should care because this framework provides the blueprint for moving from isolated AI experiments to scalable, reliable production systems. It dictates *how* to build (multi-agent design), *what* to test (evals first), and *how* to govern (risk-tiered tollgates).
