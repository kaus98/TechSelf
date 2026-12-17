---
title: "GitHub availability report: November 2026"
article: "github-availability-report-november-2026-b25cf175.md"
source: "GitHub Blog (Engineering)"
url: "https://blog.github.com/news-insights/company-news/github-availability-report-november-2026/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:15:08+00:00"
---

# Summary: GitHub availability report: November 2026

## Summary
In November, GitHub experienced five incidents leading to degraded performance across services, though the platform is largely running on independently scalable Azure capacity and serving traffic from a second region. Key milestones included moving six core databases to Azure Central US, bringing the total production MySQL primaries in that region to 46 out of 51. Despite these improvements, incidents highlighted ongoing challenges with new infrastructure limits, necessitating continued architectural investment.

## Key points
- Five incidents occurred in November, causing degraded performance across GitHub services.
- The platform is running mostly on independently scalable Azure capacity and is serving traffic from a second Azure region.
- Six tightly coupled core databases (including those for repositories, issues, PRs, and sign-in) were moved to Azure Central US on December 5th.
- After the December 5th move, Central US served approximately 90% of core application requests (up from 78.6% before the move).
- Priority-based load shedding was deployed at every compute site to contain failures.
- On November 9th, a migration to a new region caused rate limit exhaustion, affecting 65% of workflow runs at peak.
- On November 10th, server overload due to a frequent background job caused slow page loads and delayed PR/workflow events.
- On November 11th, a Cosmos DB regional outage exposed a race condition, causing workflow run creation failures.

## Why it matters
Software engineers and data practitioners should care because these reports detail specific failure modes (rate limiting, resource exhaustion, database race conditions) and the architectural mitigations being implemented to ensure high availability and scalability.
