---
title: "Introducing the CockroachDB plugin for ChatGPT and Codex: Database expertise for the agentic era"
article: "introducing-the-cockroachdb-plugin-for-chatgpt-and-codex-database-expertise-for--dc17c162.md"
source: "Cockroach Labs Blog"
url: "https://www.cockroachlabs.com/blog/cockroachdb-plugin-for-chatgpt-and-codex/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:40:37+00:00"
---

# Summary: Introducing the CockroachDB plugin for ChatGPT and Codex: Database expertise for the agentic era

## Summary
The CockroachDB plugin for ChatGPT and Codex introduces database-specific expertise into agentic workflows, assisting developers with schema design, migration planning, and query tuning. It integrates task-specific skills with optional authenticated connections to CockroachDB Continuum, grounding recommendations in live database context. The plugin offers 34 skills covering areas like multi-region deployments and security, enabling agents to evaluate decisions before they reach production. This allows users to move beyond syntactically correct SQL to architecturally sound database solutions.

## Key points
- The plugin brings CockroachDB expertise into environments where developers and AI agents write and review code.
- It combines task-specific skills with an optional authenticated CockroachDB Continuum connection.
- Version 0.1.3 includes 34 task-specific skills sourced from the public CockroachDB skills repository.
- Key areas covered by skills include schema design, SQL optimization, transaction behavior, and cluster operations.
- The plugin supports three core jobs: design (e.g., avoiding write hotspots), migration (e.g., low-downtime PostgreSQL moves), and diagnosis (e.g., analyzing EXPLAIN plans).
- When connected, the plugin can see clusters, schemas, query plans, and pull back limited query results, and can write new objects under user permissions.
- Installation options include the public plugin directory for ChatGPT/Codex, or an open-source package for the Codex CLI.
- Optional local hooks allow checking SQL/application files for common CockroachDB issues before execution.

## Why it matters
Software engineers and data practitioners using agentic workflows should care because the plugin ensures that database decisions are informed by distributed system realities (like key order and locality), leading to more performant and resilient applications.
