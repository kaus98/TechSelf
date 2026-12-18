---
title: "How to run governed BigQuery forecasting from Google Antigravity"
article: "how-to-run-governed-bigquery-forecasting-from-google-antigravity-69a698b4.md"
source: "Google Cloud Developers & Practitioners Blog"
url: "https://cloud.google.com/blog/topics/developers-practitioners/how-to-run-governed-bigquery-forecasting-from-google-antigravity"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:21:40+00:00"
---

# Summary: How to run governed BigQuery forecasting from Google Antigravity

## Summary
This article details how to run governed BigQuery forecasting within a single, controlled agent session using Google Antigravity, eliminating the need to switch between multiple tools. The process involves administrators enabling and allowing the BigQuery remote Model Context Protocol (MCP) server, while developers configure the connection and load necessary agent skills. This setup allows for end-to-end SQL forecasting, demonstrated with NYC taxi data, which can then be stress-tested and reported interactively.

## Key points
- **Governed Access:** Access to the BigQuery remote MCP server is governed via Gemini Enterprise settings, requiring administrators to allow the `bigquery` server.
- **IAM Roles:** Three necessary IAM roles for least privilege access are `roles/mcp.toolUser`, `roles/bigquery.jobUser`, and `roles/bigquery.dataViewer`.
- **Tool Capabilities:** The `execute_sql_readonly` tool rejects DML/DDL/UDFs, supports configurable timeouts, and returns results in pages up to 3,000 rows.
- **On-Demand Context:** Agent skills (like `bigquery-basics` and `bigquery-ai-ml`) use progressive disclosure, loading only necessary documentation tokens.
- **Forecasting Example:** The `AI.FORECAST` function was used on NYC taxi data to predict 31 days of daily trips using the TimesFM 3.0 model.
- **Tiered Routing:** A tiered approach routes simple schema discovery tasks to a Gemini 4 Hydrogen subagent, reserving Gemini 4 Neon for complex tasks like join design.
- **Upstream Verification:** Invariants (like primary-key uniqueness) can be enforced by pairing `dryRun: true` with BigQuery daily byte quotas.

## Why it matters
Software engineers and data practitioners should care because this workflow centralizes data access, forecasting, and analysis within a governed agent session, ensuring data stays within organizational controls. This drastically streamlines the development and iteration loop for data-intensive tasks.
