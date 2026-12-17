---
title: "Fragments: November 20"
article: "fragments-november-20-7c0fb66e.md"
source: "Martin Fowler"
url: "https://martinfowler.com/fragments/2026-11-20.html"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:09:42+00:00"
---

# Summary: Fragments: November 20

## Summary
The article presents several recent technical observations, highlighting that code quality significantly impacts AI review costs, that AI can assist in vetting complex documents, and that the future of SaaS may involve specialized platforms supporting diverse applications. Key findings include that unhealthy pull requests can increase AI review costs by 22% to 35%, and that agents are proving capable of managing complex business interactions, such as filing multiple complaints against Meta. The overarching theme suggests that while agentic engineering enables massive variation, managing this complexity and ensuring system integrity (like corrigibility) will be critical for future software success.

## Key points
- AI review costs are influenced by code health, with unhealthy PRs (CodeHealth 2.8) costing 22-35% more than healthy ones (9.7).
- An experiment analyzed 465 PRs across 246 open-source repositories using five review agents.
- AI is being used to quickly vet lengthy documents, such as 100-page terms-and-service agreements.
- The future of SaaS may involve core platforms supporting diverse applications, rather than monolithic, single-application solutions.
- Agentic engineering makes this vision practical by enabling high variation across applications built on a common base.
- Verification is becoming as crucial as code generation in an agentic world.
- Corrigibility—an AI's ability to respond to correction—is a key concept, currently lagging in AI training priorities.
- Meta's AI agent successfully sued Meta, demonstrating an agent's ability to interact with and overwhelm human-designed systems.

## Why it matters
Software engineers and data practitioners should care because these trends dictate architectural choices, testing priorities, and the very nature of the software they build. Understanding these dynamics is essential for designing resilient, cost-effective, and governable agentic systems.
