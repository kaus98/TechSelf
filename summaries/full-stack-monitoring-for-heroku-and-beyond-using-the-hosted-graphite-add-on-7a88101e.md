---
title: "Full-Stack Monitoring for Heroku and Beyond Using the Hosted Graphite Add-On"
article: "full-stack-monitoring-for-heroku-and-beyond-using-the-hosted-graphite-add-on-7a88101e.md"
source: "Heroku Blog"
url: "https://www.heroku.com/blog/full-stack-monitoring-using-the-hosted-graphite-add-on/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:13:38+00:00"
---

# Summary: Full-Stack Monitoring for Heroku and Beyond Using the Hosted Graphite Add-On

## Summary
The Hosted Graphite Heroku add-on transforms Heroku's native performance data into structured metrics viewable in Hosted Grafana, allowing for deep system-wide observability. It automatically pulls metrics from services like Dynos, Postgres, and Kafka, and allows users to add custom application and external infrastructure metrics. This centralization enables engineers to correlate symptoms with root causes, reducing alert noise through composite alerting, starting at $19 a month.

## Key points
- Converts Heroku performance data into time-series metrics via a log drain for querying, visualization, and alerting.
- Provides visibility into Dyno resource usage (CPU load, memory, swap) across various process types.
- Monitors Heroku Router signals like request volume, HTTP status codes, and service times.
- Automatically pulls metrics from Heroku Postgres, Key-Value Store, Apache Kafka, and Heroku Connect.
- Allows sending custom application metrics (e.g., `api.latency.p95`, `database.connections.active`).
- Supports integrating metrics from external infrastructure running outside Heroku (AWS, Azure, GCP, etc.).
- Features Composite Alerting using AND/OR logic to reduce noise from isolated metric spikes.
- Includes Hosted Grafana, offering preconfigured and customizable dashboards.

## Why it matters
Software engineers and data practitioners should care because it moves monitoring beyond simple infrastructure health checks to provide context-rich, correlated views of application behavior across the entire stack. This allows teams to pinpoint the true cause of issues rather than just observing the symptom.
