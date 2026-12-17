---
title: "Turn usage signals into answers with Computer, by DevRev, in Genie One"
article: "turn-usage-signals-into-answers-with-computer-by-devrev-in-genie-one-ff713eef.md"
source: "Databricks Engineering"
url: "https://www.databricks.com/blog/turn-usage-signals-answers-computer-devrev-genie-one"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:31:29+00:00"
---

# Summary: Turn usage signals into answers with Computer, by DevRev, in Genie One

## Summary
Computer by DevRev integrates live operational data from customer, support, IT, product, and engineering systems into Databricks Genie One, allowing users to get evidence-based answers to data signals. This is achieved by exposing Computer's tools via an MCP server installed in Unity Catalog, which reconciles 150+ systems of record into a knowledge graph. The outcome is that business teams can move from seeing a dashboard number (e.g., a 35% usage drop) to understanding the underlying story and proposing concrete next steps immediately.

## Key points
- Computer is an AI teammate that resolves customer and employee requests end-to-end by coordinating across systems.
- It continuously reconciles over 150 systems of record (CRM, support, ITSM, ticketing, code, chat) into a single organizational knowledge graph.
- It is deployed as an MCP service in Databricks Marketplace and governed by Unity Catalog.
- Unity Gateway exposes these tools and records all calls in audit and usage tables.
- The process allows users to pull live work (like open tickets and linked issues) directly alongside usage data in Genie One.
- DevRev reports that Computer resolves up to 60% of IT tickets automatically.
- Answers are evidence-based, citing specific records, and the agent explicitly states when a link is not confirmed.
- Setup involves an admin installing the service, granting permissions, and exposing tools via Unity Gateway.

## Why it matters
Software engineers and data practitioners should care because this integration turns passive data dashboards into active, actionable insights, drastically reducing the time spent manually piecing together business narratives.
