---
title: "ORGWorld: Benchmarking AI Agents as Collaborative Coworkers in Realistic Company Environments"
article: "orgworld-benchmarking-ai-agents-as-collaborative-coworkers-in-realistic-company--3adad6b0.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2612.04464"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:11:14+00:00"
---

# Summary: ORGWorld: Benchmarking AI Agents as Collaborative Coworkers in Realistic Company Environments

## Summary
ORGWorld introduces a benchmark of 56 simulated company environments designed to test if AI agents can reliably perform a full nine-hour workday without supervision. This benchmark integrates nine business systems, a company handbook, and 15 colleagues, requiring agents to handle complex, evolving organizational tasks. Across 18 frontier models, Claude Fable 5.2 achieved the highest success rate at 69.6%, while Gemini 4 Carbon reached 55.4%, revealing a significant gap in current agent reliability.

## Key points
- ORGWorld simulates a full nine-hour workday within 56 distinct company environments.
- The environment incorporates nine business systems (e.g., CRM, accounting), a company handbook, and 15 simulated colleagues.
- Tasks include routine operations and cross-departmental projects requiring colleague coordination.
- Agents must handle four demands: task interpretation/responsibility discovery, dynamic prioritization/replanning, temporal planning/coordination, and concurrent responsibility management.
- Success is verified via requirement checks (correct actions/states) and violation checks (forbidden actions/unrequested changes).
- Claude Fable 5.2 achieved a 69.6% full-workday success rate out of 18 tested models.
- When tested alone, the assistance track success rate was 42.2%, dropping to 30.6% when coordinating tasks.
- ORGWorld combines all properties of prior benchmarks (Evolving, Unannounced, Concurrent, Colleague Dependency, Temporal limits, Rule compliance) into one unit.

## Why it matters
Software engineers and data practitioners should care because ORGWorld provides a realistic, comprehensive evaluation standard to determine if an agent is ready to function as a reliable, unsupervised coworker in complex enterprise settings.
