---
title: "Cockroach Aegis: A database specialist with your cluster's history within the modern observability stack"
article: "cockroach-aegis-a-database-specialist-with-your-cluster-s-history-within-the-mod-ff853bb6.md"
source: "Cockroach Labs Blog"
url: "https://www.cockroachlabs.com/blog/cockroach-aegis-observability-stack/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:48:14+00:00"
---

# Summary: Cockroach Aegis: A database specialist with your cluster's history within the modern observability stack

## Summary
Cockroach Aegis is a managed system of agents that provides deep, context-aware observability for CockroachDB and Cockroach Continuum, working alongside existing tools like Datadog and Grafana. It operates via a cycle of watching, observing, identifying, diagnosing, and recommending actions, producing reports and evidence-backed recommendations. Aegis can proactively find issues like stale statistics or unused indexes, or reactively troubleshoot incidents by providing the full investigative chain. The outcome is faster root cause analysis and proactive optimization opportunities without requiring manual effort.

## Key points
- Aegis works alongside observability stacks (Datadog, Grafana) and adds specific database context for CockroachDB/Continuum.
- It runs a repeating check-in cycle: watch, observe, identify, diagnose, recommend.
- Check-ins produce reports (snapshot of health/topology/workload) and concrete recommendations with evidence (metrics, docs link, SQL).
- Aegis is read-only, querying via a dedicated SQL identity with scoped grants, and its memory is scoped to one cluster.
- It catches proactive issues (e.g., unused indexes, stale stats) and provides reactive troubleshooting chains for incidents.
- It exposes a Model Context Protocol (MCP) endpoint (`https://aegis.crdb.dev/mcp`) for integration with other agents.
- The MCP allows agents to retrieve reports, list/resolve recommendations, and query cluster status without needing direct cluster credentials.
- Integration examples show connecting Aegis with Datadog and Grafana via MCP clients.

## Why it matters
Software engineers and data practitioners should care because Aegis automates the deep, context-specific analysis of database health, allowing them to move beyond simple metric alerts to actionable, evidence-backed insights.
