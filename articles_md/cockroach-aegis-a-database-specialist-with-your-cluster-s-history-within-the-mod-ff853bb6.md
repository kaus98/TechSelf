---
title: "Cockroach Aegis: A database specialist with your cluster's history within the modern observability stack"
source: "Cockroach Labs Blog"
source_id: "cockroach-labs-blog"
category: "company"
url: "https://www.cockroachlabs.com/blog/cockroach-aegis-observability-stack/"
author: "Kevin Ngo"
published: "2026-12-15"
fetched_at: "2026-12-16T10:30:29+00:00"
tags: []
---

# Cockroach Aegis: A database specialist with your cluster's history within the modern observability stack

_Original: https://www.cockroachlabs.com/blog/cockroach-aegis-observability-stack/_

**Key takeaways**

- Cockroach Aegis works alongside Datadog, Grafana or any other observability stack. It doesn't replace them.
- It adds depth for CockroachDB and Cockroach Continuum: live cluster state, a memory of your cluster, and evidence-backed recommendations.
- Through MCP, your own agents can combine Aegis findings with your monitoring tools, without holding database credentials.

"If I run Datadog, Grafana, or another monitoring stack, can I monitor my CockroachDB and Cockroach Continuum database estate more easily?" We hear this question, or a version of it, from Cockroach Labs customers regularly.

Yes. Cockroach Aegis works alongside the monitoring tools you already run and adds the Cockroach Labs specific, database context they don't have. Now you find the root cause of incidents faster and identify optimization opportunities proactively with no manual effort.

This post covers the two problems Aegis is meant to solve, what it adds that general-purpose tooling doesn't, and how it works alongside the tools you already run. We'll finish with an example of an AI agent working across Aegis, Datadog, and Grafana through MCP.

## What Aegis does: watch, diagnose, recommend![Copy Icon](https://www.cockroachlabs.com/images/icons/copy-icon.svg)

Aegis, [available](https://www.cockroachlabs.com/preview-aegis/) [in private preview](https://www.cockroachlabs.com/preview-aegis/), brings agentic database observability to CockroachDB and [Cockroach Continuum](https://www.cockroachlabs.com/product/continuum/). It's a managed system of agents that watches your cluster, or a fleet of clusters, around the clock. It runs a repeating check-in cycle: watch, observe, identify, diagnose, recommend. When the cluster is healthy and quiet, check-ins space out to around every 30 minutes. When something looks off, they tighten to a few minutes, and Aegis can also register its own alert rules and wake early when a condition trips.

Each check-in produces two things. Reports are a running snapshot of cluster health, topology, and workload. Recommendations are concrete actions tied to evidence: the metrics behind them, a link to the docs, and often the exact SQL to run. You see both in the Aegis UI, and your own agents can read them through MCP. Aegis is read-only. It never changes your cluster, and the decision to act stays with you. It queries your cluster under a dedicated SQL identity with scoped grants, its memory is scoped to that one cluster, and no customer data is used for model training. For the full tour, see the [introduction](https://www.cockroachlabs.com/blog/introducing-cockroach-aegis/) and the [Aegis overview in the docs](https://docs.cockroachlabs.com/docs/continuum/aegis-overview).

## Catch problems before they become incidents, and troubleshoot the ones that still do![Copy Icon](https://www.cockroachlabs.com/images/icons/copy-icon.svg)

Aegis is built around one idea: because it's always watching your cluster, it can catch problems before they become incidents. And it doesn't stop at detection. Aegis starts an investigation, troubleshoots the cause, and gives you recommendations, whether it caught the problem early or after something slipped through.

### Proactive tuning![Copy Icon](https://www.cockroachlabs.com/images/icons/copy-icon.svg)

The expensive problems in a database are often the ones that never page anyone. An index nobody remembers creating adds write overhead to every insert and update. [Table statistics](https://docs.cockroachlabs.com/docs/stable/cost-based-optimizer#table-statistics) go stale and nudge the optimizer toward a bad plan, so a query that was fine last quarter is now slow and nobody can say why.

None of these trip a threshold. They show up as a little more latency and a little more spend, every day. Finding them takes someone reading [SQL introspection](https://docs.cockroachlabs.com/docs/stable/crdb-internal) tables, plans, and settings on a regular basis, and that's the first job to slip when a team is busy. It slips faster as AI agents create more of the databases that platform and development teams run.

Aegis does that looking continuously, like a teammate who scales your team's database expertise. It builds a baseline of what normal looks like for your cluster, flags unused indexes, stale statistics, missing indexes on hot queries, contention, and configuration drift, and turns each one into a recommendation you can review and schedule. That's the difference from general monitoring. A dashboard waits for you to look, and a threshold alert waits for a metric to cross a line. Aegis is always looking, so it can surface a problem before it becomes an incident.

### Reactive troubleshooting![Copy Icon](https://www.cockroachlabs.com/images/icons/copy-icon.svg)

Not everything can be caught in advance. A bad deploy or a sudden shift in traffic can still cause an incident, and then the bottleneck is usually assembling the story. The alert says p99 latency spiked. Then you're bouncing between the alert, a few dashboards, the logs, and the [DB Console](https://docs.cockroachlabs.com/docs/stable/ui-overview), trying to connect a symptom to a cause. Developers who aren't DBAs often hand the investigation to someone who is, and wait.

When a check-in finds something off baseline, Aegis opens an investigation. It forms a hypothesis, gathers evidence, and confirms or rules it out. A typical chain looks like this:

p99 latency spike -> slow statement identified -> plan inspected -> stale statistics found behind the bad row estimate -> recommendation: refresh statistics on the table

You get the chain and the evidence behind each step, not just a chart. And because Aegis has been watching all along, it starts from your cluster's baseline rather than from zero.

You can also question a finding directly. Ask Aegis takes cluster-specific questions in plain language and answers from the same history its check-ins use.

## Keep your stack, add CockroachDB and Continuum expertise![Copy Icon](https://www.cockroachlabs.com/images/icons/copy-icon.svg)

Datadog, Grafana, and similar tools give you breadth. They watch your applications, infrastructure, and services, and they're where your alerts and on-call workflows already live. Keep all of that.

What they generally can't give you is deep knowledge of CockroachDB and Cockroach Continuum applied to your specific cluster. That's the layer Aegis adds, and it differs from general monitoring in five ways.

First, it's built on context specific to CockroachDB and Cockroach Continuum. Aegis draws on years of troubleshooting incidents, runbooks, and deployment patterns we've seen in real customer environments. These are the common problems we see in the field, and we use evals to confirm Aegis detects them, without training on or storing your application data.

Second, it's managed and kept current. The prompts, evaluations, and harness behind Aegis are written and maintained by Cockroach Labs. We run scenario evals against real CockroachDB scenarios to catch regressions, and we update the agent as new CockroachDB releases and new underlying models arrive. You don't maintain any of it.

Third, it reads live cluster state directly. Aegis correlates cluster and workload signals from live SQL introspection tables and internal time-series data. There's no pipeline to build and no metrics to export before it can reason about your cluster, and you don't need to set up or configure logging channels or select scrapes for essential metrics.

Fourth, it keeps a living memory of your cluster. During every check-in, Aegis does three things and saves the results so they persist over time:

- It runs a diagnostics scan and health checks that poll critical observability surfaces, then stores what it sees as reports.
- It conducts investigations, or continues previously opened ones, and saves each update.
- It reviews and updates existing recommendations and generates new ones, and saves those changes too.

Together, these form the living memory of your cluster: its history over time. Aegis builds on what it already knows instead of starting from zero on every question.

Fifth, it hands you a recommendation you can act on. Because Aegis is tuned to CockroachDB's own structured output and observability interfaces, what you get back is specific to your situation: what to change, why, and how. The recommendations you see are always up to date with what Aegis understands about your cluster and workload, because Aegis updates, deduplicates, withdraws, or resolves them as conditions change, which is what separates an operator that tracks your cluster over time from a one-off LLM query.

Your stack observes broad signals, and Aegis adds intelligence specific to CockroachDB and Cockroach Continuum on top.

## Using Aegis with Datadog and Grafana through MCP![Copy Icon](https://www.cockroachlabs.com/images/icons/copy-icon.svg)

Aegis also makes that database expertise available to your own agents, as well as your people. The easiest way to see how these layers fit is to let an agent use all of them at once.

Aegis exposes a hosted [Model Context Protocol (MCP)](https://modelcontextprotocol.io/) endpoint at `https://aegis.crdb.dev/mcp`. It works with any MCP client that supports remote HTTP servers and OAuth, and you sign in with the CockroachDB Cloud account tied to your Aegis organization. Six tools are available:

- `list_instances` and `get_instance` for the clusters Aegis is watching and their status
- `get_reports` for the cluster and workload reports from the latest (or a specific) check-in
- `list_recommendations` for recommendations filtered by status: open, snoozed, done, dismissed, or withdrawn
- `resolve_recommendation` and `mark_recommendation_read` to update Aegis's record of a recommendation

A few properties matter for how this sits next to the rest of your stack. The MCP endpoint doesn't query your cluster, not even read-only. It returns analysis Aegis has already produced, so your agent never needs your cluster's SQL credentials. Reports stay available even when Aegis can't currently reach the cluster, so check the `as_of` timestamp before leaning on one during a live incident. And resolving a recommendation only updates Aegis's record. Any change to the cluster still goes through your normal process.

### How to connect Aegis, Datadog and Grafana in Claude Code![Copy Icon](https://www.cockroachlabs.com/images/icons/copy-icon.svg)

This example uses Claude Code with Datadog and Grafana as the observability tools, but the same servers work in any MCP client that supports them. First, add Aegis:

claude mcp add --transport http aegis https://aegis.crdb.dev/mcp

Next, add Datadog. Datadog recommends its Claude Code plugin, installed with `/plugin install datadog@claude-plugins-official`. To add the MCP server manually instead, use the endpoint for your Datadog site, shown here for US1 and listed for other sites in [Datadog's setup guide](https://docs.datadoghq.com/mcp_server/setup/):

claude mcp add --transport http datadog-mcp https://mcp.datadoghq.com/v1/mcp

Then add Grafana's open source [mcp-grafana](https://github.com/grafana/mcp-grafana) server to your MCP configuration. The `--disable-write` flag keeps it read-only, a sensible default for an investigation:

{ "mcpServers": { "grafana": { "command": "mcp-grafana", "args": ["--disable-write"], "env": { "GRAFANA_URL": "https://grafana.example.com", "GRAFANA_SERVICE_ACCOUNT_TOKEN": "<your-token>" } } } }

Complete the OAuth sign-in for Aegis and Datadog, then run `/mcp` to confirm all three servers are connected.

### Example: investigating a p99 latency spike with Aegis, Datadog and Grafana![Copy Icon](https://www.cockroachlabs.com/images/icons/copy-icon.svg)

A Datadog monitor fires: p99 latency on the checkout service's order endpoint started climbing at 14:05 UTC. You hand your coding agent this prompt:

Datadog paged on p99 latency for the checkout service starting around 14:05 UTC. Use Datadog and Grafana to establish what changed on the application and infrastructure side. Then use Aegis MCP to find the payments-prod instance and retrieve its latest reports and recommendations. Correlate the timelines, separate Aegis's findings from your own inferences, and propose a fix. This is read-only: don't change anything.

Your coding agent draws on your observability stack and on Aegis, each doing what it's best at.

Datadog and Grafana answer what changed across your application and infrastructure, and when. The monitor shows the latency climb, and a deploy marker for the checkout service sits three minutes before it. Error rates are flat, so this looks like slowness rather than failure.

On the infrastructure side, application CPU is steady, and the cluster's SQL latency panels rise in step with the application's p99. Nothing suggests the hosts are saturated.

Aegis answers why the database is behaving that way. Your coding agent calls `list_instances`, then `get_reports`, and notes the `check_in_id` and `as_of` timestamp to confirm the data covers the incident window. The workload report shows a new statement fingerprint under the checkout service's `application_name`, with climbing latency and a full scan. The cluster report shows statistics on the table that predate a recent bulk load. `list_recommendations` returns two open items: refresh statistics on the table, and add an index covering the new query's filter columns.

Your coding agent confirms that nothing suggests the hosts are saturated, which rules out the infrastructure. Now it can put the story together. The 14:02 deploy introduced a query the optimizer is planning badly, which lines up with the 14:05 latency climb. It drafts a migration for the missing index in the application repository, where it already has the code context, and lists the statistics refresh for a person to run. Once the change ships, your coding agent can call `resolve_recommendation` to mark the items done in Aegis.

With your coding agent connecting the pieces, you get from alert to a reviewable fix without switching context across your stack to pinpoint and root-cause the issue. And at no point did your coding agent hold database credentials or write to the cluster.

## How to get started with Cockroach Aegis![Copy Icon](https://www.cockroachlabs.com/images/icons/copy-icon.svg)

Aegis is free and in private preview, and you can opt in on any CockroachDB or Cockroach Continuum deployment. [Request early access](https://www.cockroachlabs.com/preview-aegis/) and connect a cluster. Once the first reports are in, connect your agent and see how Aegis fits alongside the tools you already trust. These docs are a good next stop:

- [Aegis agentic ecosystem](https://docs.cockroachlabs.com/docs/continuum/aegis-agentic-ecosystem) for MCP setup and the full tool list
- [Investigate workload performance with Aegis](https://docs.cockroachlabs.com/docs/continuum/aegis-example-workflows) for worked examples with real workloads
- [Security and administration](https://docs.cockroachlabs.com/docs/continuum/aegis-security-and-data-access) for permissions and data handling
