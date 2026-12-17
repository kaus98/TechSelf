---
title: "Scaling AI in Legal: Building Uber’s Redlining Agent"
article: "scaling-ai-in-legal-building-uber-s-redlining-agent-a81dbc1a.md"
source: "Uber Engineering"
url: "https://www.uber.com/blog/building-ubers-redlining-agent/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:10:22+00:00"
---

# Summary: Scaling AI in Legal: Building Uber’s Redlining Agent

## Summary
Uber built its Legal Redlining Agent (LRA) to automate high-volume, repetitive contract negotiation tasks within Uber Legal, integrating it directly into Microsoft Word. The agent uses AI to flag risky redlines, suggest policy-aligned edits, and generate justifications, leading to an over 20% reduction in average contract review time and 91% decision accuracy. The key to its success was iterative development, closely incorporating lawyer feedback across multiple phases to build trust and refine functionality.

## Key points
- LRA is an AI-powered smart assistant integrated as a Microsoft Word add-in for Uber Legal teams.
- It performs document review, intent detection, policy-aligned recommendations, and risk flagging on client edits.
- Initial RAG approach faced issues with inaccurate semantic similarity, inappropriate tone, and lack of generalization.
- Iteration 2 introduced a self-learning loop using granular lawyer feedback (accept/reject/modify/final text).
- The feedback store uses similarity search and LLM filtering, enhanced by an exponential decay weighting algorithm for context.
- Iteration 3 focused on tone modulation, where lawyers defined the content of a three-part prompt anatomy (including objective, proactive, and pessimistic reflection).
- The agent's workflow involves analyzing redlines, suggesting actions/comments, and allowing lawyers to finalize the response.
- LRA was recognized with the ALM Legalweek Leaders in Tech Law Awards in March 2026.

## Why it matters
Software engineers and data practitioners should care because this demonstrates a successful, high-stakes application of agentic AI, proving that iterative refinement driven by domain expert feedback is crucial for production readiness.
