---
title: "How Grab built Scarlet: the AI teammate that turns a Slack message into a production data pipeline"
article: "how-grab-built-scarlet-the-ai-teammate-that-turns-a-slack-message-into-a-product-577d8d3f.md"
source: "Grab Engineering"
url: "https://engineering.grab.com/how-grab-built-scarlet-blog"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:24:00+00:00"
---

# Summary: How Grab built Scarlet: the AI teammate that turns a Slack message into a production data pipeline

## Summary
Scarlet, Grab's AI teammate, was rebuilt from an initial agent to be a more robust system capable of transforming a simple Slack message into a production-ready data pipeline. The key enhancements include shrinking the core prompt by 25 times, integrating a skill library, and adding automated data validation checks. Since reaching production in May 2026, Scarlet has quadrupled the size of its shipped repositories and tripled weekly usage, with the merge rate climbing to over four in five.

## Key points
- **Core Function:** Reads requests (from Slack, Jira, CLI/API), writes code changes, and opens Merge Requests (MRs) for human review.
- **Architecture:** Rebuilt around a short core prompt and a library of Markdown-based skills, which are loaded dynamically based on the request.
- **Capabilities:** Now handles requests from plain-language Slack descriptions, Jira tickets, and direct CLI/API calls.
- **Data Validation:** Scarlet tests changes by running them in an isolated environment and comparing the output against production data across schema, row counts, null rates, and more.
- **Permissions:** It operates under the asker's permissions for data platform actions (using short-lived tokens) and as the bot for source control operations.
- **Skill Types:** The library includes Platform, Routing, Repository, and Workflow skills, which define capabilities and conventions.
- **Production Metrics:** Since May 2026, repositories have grown fourfold, weekly usage has tripled, and the merge rate is over 80%.

## Why it matters
Software engineers and data practitioners should care because Scarlet automates complex, repetitive tasks, significantly reducing the time required for data pipeline enhancements from a day to just a few hours. It acts as an accelerator for the engineer's own permissions, ensuring changes are both code-valid and data-correct before human review.
