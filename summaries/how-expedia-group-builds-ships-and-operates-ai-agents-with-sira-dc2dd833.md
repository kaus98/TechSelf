---
title: "How Expedia Group Builds, Ships and Operates AI Agents with Sira"
article: "how-expedia-group-builds-ships-and-operates-ai-agents-with-sira-dc2dd833.md"
source: "Expedia Group Tech Blog"
url: "https://medium.com/expedia-group-tech/how-expedia-group-builds-ships-and-operates-ai-agents-with-sira-6dae2ee92067?source=rss----38998a53046f---4"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:23:08+00:00"
---

# Summary: How Expedia Group Builds, Ships and Operates AI Agents with Sira

## Summary
Expedia Group built EGen, an internal agent platform, by prioritizing open standards and swappable layers to manage the rapid evolution of AI agent technologies. The platform features a governed architecture where all model calls pass through a central LLM Proxy, ensuring consistent policy enforcement across diverse agent implementations. This design allows teams to rapidly build, register, and deploy agents, moving from idea to production in weeks, while maintaining flexibility to adopt new models, frameworks, or protocols.

## Key points
- EGen is built on open source and open protocols, ensuring every layer is swappable.
- Key protocols standardized include Model Context Protocol (MCP) for tools, Agent2Agent (A2A) for agent-to-agent calls, and Agent–User Interaction (AG-UI).
- The architecture includes an LLM Proxy, Agent Runtime (e.g., GenBond SDK), and an AI Gateway that brokers MCP and A2A traffic.
- Governance begins at intake via a Responsible AI process, assigning risk tiers that dictate required controls and review levels.
- The AI Registry acts as a central catalog for agents, MCP servers, and skills, providing automated quality grades (A-F) and security scanning.
- Builders can use low-code (EGen Studio) or pro-code (GenBond SDK) tracks, all routing through the same standardized interfaces.
- Evaluation (Evals) is defined by Product Managers, using heuristic/statistical scorers and calibrated LLM judges.

## Why it matters
Software engineers and data practitioners should care because EGen provides a robust, future-proof scaffolding that allows them to focus on agent logic rather than framework maintenance. This approach minimizes integration work when new state-of-the-art capabilities emerge.
