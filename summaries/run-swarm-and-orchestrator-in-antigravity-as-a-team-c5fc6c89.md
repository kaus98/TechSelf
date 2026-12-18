---
title: "Run Swarm and Orchestrator in Antigravity as a team"
article: "run-swarm-and-orchestrator-in-antigravity-as-a-team-c5fc6c89.md"
source: "Google Cloud Developers & Practitioners Blog"
url: "https://cloud.google.com/blog/topics/developers-practitioners/run-swarm-and-orchestrator-in-antigravity-as-a-team"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:37:41+00:00"
---

# Summary: Run Swarm and Orchestrator in Antigravity as a team

## Summary
Google Antigravity now supports Swarm (`/swarm`) and Orchestrator alongside Gemini 4 Neon to help developers manage complex AI workflows efficiently. Swarm divides large tasks into parallel agents, while Orchestrator speeds up single-thread loops by pairing Gemini 4 Carbon (planner) and Gemini 4 Hydrogen (executor). By combining these tools, teams can achieve parallel speed and quota efficiency, allowing them to tackle ambitious enterprise projects without hitting immediate resource constraints.

## Key points
- **Swarm (`/swarm`):** Splits large prompts across focused, parallel agents to prevent context pollution and drift.
- **Orchestrator:** Pairs Gemini 4 Carbon (planner) and Gemini 4 Hydrogen (executor) to speed up single-threaded reasoning.
- **Performance:** Orchestrator reached near-Carbon success rates with ~24% less quota and ~19% faster completion on average.
- **Tool Selection:** Use Orchestrator for sequential, dependent tasks (e.g., refactoring interfaces); use `/swarm` for splittable work (e.g., building multiple services).
- **Combined Use:** Orchestrator + `/swarm` is best for large multi-package migrations requiring both parallel speed and fast reasoning.
- **Enterprise Controls:** Swarm access controls and Orchestrator governance are built into Gemini Enterprise.
- **Resource Management:** Standard/Plus editions feature fair shared pools to cap individual draw from weekly pooled quota.
- **Data Protection:** Sessions run under Google Cloud ToS with zero training on code/prompts, backed by regional residency and VPC Service Controls.

## Why it matters
Software engineers and data practitioners should care because these tools provide mechanisms to scale AI development from personal experiments to enterprise-grade workloads, ensuring faster iteration cycles and predictable resource consumption.
