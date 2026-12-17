---
title: "From Domain Expertise to AI Agents: Scaling Ads Inference Fleet Optimization at Meta"
article: "from-domain-expertise-to-ai-agents-scaling-ads-inference-fleet-optimization-at-m-3df183f8.md"
source: "Meta Engineering"
url: "https://engineering.fb.com/2026/12/07/ml-applications/from-domain-expertise-to-ai-agents-scaling-ads-inference-fleet-optimization-at-meta/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:12:07+00:00"
---

# Summary: From Domain Expertise to AI Agents: Scaling Ads Inference Fleet Optimization at Meta

## Summary
The Ads Serving Efficiency Agent (ASEA) is a top-level orchestration agent designed to scale capacity optimization across Meta's large, heterogeneous ads inference fleet. In its initial four months, ASEA contributed to approximately two-thirds of the capacity efficiency target for the ads inference service and enabled one team to launch a model achieving twice the compute per request on a similar footprint. The key lesson learned is that agents discover efficiencies faster than engineers can prove them safe, shifting the bottleneck from discovery to validation.

## Key points
- ASEA coordinates specialized subagents to optimize inference fleet capacity across autoscaling, load balancing, retirement, traffic routing, container sizing, and capacity estimation.
- The system utilizes a shared data layer, which provides a consistent view of fleet metrics (utilization, latency, load tests, etc.) to all subagents.
- Domain skills encode engineers' decision rules and safety guardrails, allowing agents to interpret raw data and propose targeted changes.
- ASEA operates under bounded authority, meaning subagents propose changes, but engineers must review and approve them before production rollout via canaries.
- The optimization process is continuous because fleet inefficiencies drift due to evolving models, hardware, and traffic patterns.
- ASEA supports optimizing autoscaling policies by tuning the load metric, scale-up/down thresholds, and scale-down window based on load tests and traffic history.
- For load balancing, ASEA evaluates various signals (e.g., average CPU utilization, normalized outstanding work) to determine the most appropriate balancing mechanism for each deployment.

## Why it matters
Software engineers and data practitioners working on large-scale ML serving infrastructure should care because ASEA provides a scalable, automated method to continuously close the gap between provisioned capacity and actual need, significantly reducing resource use and power consumption.
