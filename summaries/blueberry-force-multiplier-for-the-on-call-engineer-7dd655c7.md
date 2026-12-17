---
title: "Blueberry: Force Multiplier For The On-Call Engineer"
article: "blueberry-force-multiplier-for-the-on-call-engineer-7dd655c7.md"
source: "Instacart Tech"
url: "https://tech.instacart.com/blueberry-force-multiplier-for-the-on-call-engineer-98c446dfcc12?source=rss----587883b5d2ee---4"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:36:22+00:00"
---

# Summary: Blueberry: Force Multiplier For The On-Call Engineer

## Summary
Blueberry is a Slack-native on-call reasoning harness built at Instacart to accelerate the critical initial phase of incident response—moving from noisy alerts to shared understanding. It functions by ingesting alerts, applying team context, and producing grounded explanations directly within the Slack thread, achieving an average Time to First Insight (TTFI) of about 3 minutes across 17k auto-triggered triages in April 2026. Furthermore, it speeds up theory testing, achieving an average Time to Test Theories (TTTT) of about 3 minutes across 7k engineer-initiated checks. This system transforms tribal knowledge into reusable infrastructure, significantly compressing the overall incident response timeline.

## Key points
- Blueberry operates as a reasoning harness within Slack, allowing real-time coordination and decision-making.
- It addresses the "clarity and speed" problem during the initial alert window, focusing on TTFI and TTTT.
- The architecture is durable, tool-aware, and team-aware, featuring a Postgres-backed durable queue for job management.
- The system utilizes three Model Context Protocol (MCP) surfaces: in-process, shared server, and team-hosted for specialized tooling.
- A single diagnostic pass can fan out into parallel sub-agents to concurrently collect historical, live, and team context.
- Persistence captures both session-context snapshots and reasoning traces, enabling stateful handoffs and later inspection.
- It balances dynamic agent reasoning (choosing what to investigate) with harness reliability (ensuring structure and discipline).
- Examples show it can auto-triage issues (like a deployment/migration mismatch) or guide iterative theory testing (like an 8-turn PR exoneration).

## Why it matters
Software engineers and data practitioners involved in on-call rotations should care because Blueberry directly reduces the cognitive load and time spent in the initial, confusing minutes of an incident. It turns reactive firefighting into a structured, accelerated investigation process.
