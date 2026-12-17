---
title: "Heartbeats"
article: "heartbeats-052b1a46.md"
source: "Zendesk Engineering"
url: "https://zendesk.engineering/heartbeats-75cd476b7b04?source=rss----a88376ea904a---4"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:18:08+00:00"
---

# Summary: Heartbeats

## Summary
Heartbeats are synthetic traffic generated periodically by an application to provide guaranteed, regular traffic flow, offering significant observability benefits with low overhead. In Zendesk, they solve issues like false alarms when monitoring pipeline health (e.g., Escape service) and guarantee confidence in change stream processing during account moves. The outcome is the ability to achieve continuous testing and monitoring for critical data flows.

## Key points
- Heartbeats are synthetic traffic generated periodically by the application itself.
- They provide guaranteed regular traffic, contrasting with variable application traffic.
- **Use Case 1 (Escape):** Heartbeats solve false alarms when monitoring pipeline halting by ensuring a metric is always emitted, even if no customer updates occur.
- The monitoring query `sum(last_5m):sum:escape.success{} by {cluster}.as_count() < 1.0` alerts if no successful events are seen in 5 minutes per cluster.
- **Use Case 2 (Account Moves):** Heartbeats ensure confidence in change stream lag calculation by guaranteeing a steady stream of updates in MySQL or MongoDB.
- Heartbeats allow for an "always-on smoke test" of functionality.
- A limitation is that metric ingestion issues in Datadog can trigger alerts even when healthy, unlike latency monitors.

## Why it matters
Software engineers and data practitioners should care because heartbeats offer a simple, low-overhead pattern to achieve robust, continuous monitoring and validation of data pipelines and state changes.
