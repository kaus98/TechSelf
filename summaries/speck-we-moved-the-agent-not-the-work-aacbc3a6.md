---
title: "Speck: We moved the agent, not the work"
article: "speck-we-moved-the-agent-not-the-work-aacbc3a6.md"
source: "Slack Engineering"
url: "https://slack.engineering/speck-we-moved-the-agent-not-the-work/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:18:34+00:00"
---

# Summary: Speck: We moved the agent, not the work

## Summary
Speck, Slack's internal coding agent, allows development work to happen entirely within Slack, moving the agent to the work rather than the other way around. In the first week of December, Speck merged over 5,000 pull requests, handling more than half of all PRs in main repositories. The agent evolved from a simple sidecar to a sophisticated harness capable of managing environments and responding to post-PR activity, resulting in a median first-reply wait time of 8.5 seconds.

## Key points
- Speck operates within Slack Code channels, centralizing conversation, environment, diff, and PR into one UI.
- The initial version (May) used a sidecar running the Claude Agent SDK, relaying messages via the Slack app.
- The second iteration (June-July) introduced Code channels, shifting discussion to the authorship phase before PR creation.
- Speck acts on behalf of the message sender, ensuring accountability by running with the sender's credentials.
- The third version (August-October) introduced a custom harness, allowing the agent to run outside a dedicated environment.
- The agent now manages environments, deciding which repositories and how many to spin up.
- Speck handles post-PR activity by receiving webhooks (CI failures, reviews) and initiating turns.
- The latest design aims to run the agent entirely inside lightweight microVMs for greater efficiency.

## Why it matters
Software engineers and data practitioners should care because Speck demonstrates how to build highly integrated, multi-stage coding agents directly into existing collaboration tools. This paradigm allows for observable, collaborative AI-driven development workflows.
