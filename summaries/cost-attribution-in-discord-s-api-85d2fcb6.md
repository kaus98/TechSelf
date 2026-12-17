---
title: "Cost Attribution in Discord’s API"
article: "cost-attribution-in-discord-s-api-85d2fcb6.md"
source: "Discord Engineering"
url: "https://discord.com/blog/cost-attribution-in-discords-api"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:51:24+00:00"
---

# Summary: Cost Attribution in Discord’s API

## Summary
Discord's API, built on a unified Python codebase with over 1700 endpoints, needed a better way to attribute hosting costs across various product features. Since costs are typically tracked per Kubernetes deployment, and each deployment handles multiple concurrent tasks, the team extended its application profiling tooling to accurately measure CPU time spent on specific code paths. This allowed them to move beyond simple per-deployment cost allocation to determine the cost associated with individual features and endpoints.

## Key points
- The API codebase contains over 1700 endpoints and approximately 700 background tasks.
- Features are grouped into "feature groups" (e.g., `chat`), and individual features (e.g., `messaging`) are defined with metadata like owning team and tier.
- Features are assigned to API endpoints by extending Python declarations, setting the feature in a `ContextVar` upon request processing.
- Cost tracking starts by getting costs per Kubernetes deployment from cloud providers (e.g., GKE, EKS).
- A simple approach of uniform cost per request is insufficient because resource usage varies greatly between endpoints.
- Request latency is an imperfect proxy because request duration is often dominated by waiting on downstream services.
- The solution involves using a sampling profiler that checks the call stack at regular intervals, specifically using `ITIMER_VIRTUAL` to measure CPU time.

## Why it matters
Software engineers and data practitioners should care because this methodology provides the granular data necessary to accurately map infrastructure spend to specific product functionality, enabling precise cost-based decision-making and resource optimization.
