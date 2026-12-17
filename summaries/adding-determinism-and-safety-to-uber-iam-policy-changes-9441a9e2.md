---
title: "Adding Determinism and Safety to Uber IAM Policy Changes"
article: "adding-determinism-and-safety-to-uber-iam-policy-changes-9441a9e2.md"
source: "Uber Engineering"
url: "https://www.uber.com/blog/adding-determinism-and-safety-to-uber-iam-policy-changes/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:25:13+00:00"
---

# Summary: Adding Determinism and Safety to Uber IAM Policy Changes

## Summary
Uber introduced a Policy Simulator to add determinism and safety to IAM policy changes within its complex production environment. This tool allows policy authors to preview the real-time impact of proposed changes by replaying access logs against both current and proposed policy sets. The system achieves sub-minute simulation times by optimizing log ingestion into an Apache Pinot table, leading to confident deployments and preventing widespread outages caused by misconfigured policies.

## Key points
- IAM policies govern interactions across Uber's microservices, databases, and web domains.
- A critical incident demonstrated that IAM policy changes can significantly impact production, even without code-level testing.
- The Policy Simulator is built into the centralized Policy Administration Point (PAP) service.
- **Stage 1** involves fetching access logs from Policy Enforcement Points (PEPs) and ingesting them into an Apache Pinot table.
- Ingestion optimizations include prioritizing actor/action/resource, focusing on distinct occurrences, and excluding irrelevant logs.
- **Stage 2** replays these logs on two local authorization engines: a reference engine (current policies) and a proposed engine (policies + proposed changes).
- The output is the difference in access-control results between the two engines, indicating the impact of the change.

## Why it matters
Software engineers and data practitioners working with large-scale, policy-driven systems should care because this architecture provides a crucial pre-deployment safety net, allowing them to validate policy changes before they cause production disruptions.
