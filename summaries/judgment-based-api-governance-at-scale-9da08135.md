---
title: "Judgment-Based API Governance at Scale"
article: "judgment-based-api-governance-at-scale-9da08135.md"
source: "Gusto Engineering"
url: "https://engineering.gusto.com/judgment-based-api-governance-at-scale-43fe38e0dcb0?source=rss----645edd256348---4"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:42:36+00:00"
---

# Summary: Judgment-Based API Governance at Scale

## Summary
The GraphQL team addressed the scaling challenge of maintaining consistent, high-quality API design by leveraging Large Language Models (LLMs) to handle subjective design judgments that static analysis tools miss. They implemented an LLM-assisted code review agent to shift left, catching new design debt during development. Furthermore, they built a system to score the existing API surface (1-5), providing a prioritized map of historical design debt to guide remediation efforts. This approach makes API quality visible and actionable, allowing teams to gradually tighten standards over time.

## Key points
- **LLM-Assisted Code Review:** An agent evaluates proposed API changes by looking at schema declarations, implementation code, and policy guidance to catch subjective issues.
- **Subjective Judgment:** LLMs handle questions like whether a String should be an enum or if a list requires pagination, which traditional tools struggle with.
- **Backward Scoring System:** A system traverses the schema, prompts an LLM with context and policies, and assigns a review score from 1 (appropriate) to 5 (clear violation).
- **Prioritized Findings:** The scoring allows teams to focus on high-confidence issues first, while lower scores indicate areas needing deeper review.
- **Ratchet Model:** Findings are integrated into the CI pipeline, ensuring new changes adhere to current standards while existing debt is tracked and gradually addressed.
- **Actionable Output:** The system provides a prioritized map of API design tech debt by product domain, rather than just a list of violations.
- **LLM Strength:** LLMs excel at reading code/schema against plain-language policies and providing explanatory context for their assessments.

## Why it matters
Software engineers and data practitioners working on large, evolving APIs should care because this methodology provides a scalable, automated way to enforce and visualize API design quality across numerous domains. It moves API governance from anecdotal review to data-driven, prioritized action.
