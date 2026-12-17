---
title: "Scaling Slack and GitHub with Maude Lemaire"
article: "scaling-slack-and-github-with-maude-lemaire-7fb652c9.md"
source: "The Pragmatic Engineer"
url: "https://newsletter.pragmaticengineer.com/p/scaling-slack-and-github-with-maude"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:11:11+00:00"
---

# Summary: Scaling Slack and GitHub with Maude Lemaire

## Summary
Maude Lemaire shares insights on scaling massive products like Slack and GitHub, alongside improving performance at Cursor while integrating AI. Key lessons include prioritizing performance even without direct competition, managing network load issues like "thundering herds" and event floods, and overcoming database limitations inherent in abstractions like Active Record. The outcome is a set of practical engineering strategies for building and maintaining highly scalable, performant, and intelligently augmented systems.

## Key points
- Slack limits custom emojis to 23 to mitigate network load from "thundering herds."
- Event floods occur when a single client is overwhelmed by incoming events from multiple busy channels.
- To test 500,000 WebSocket connections cheaply, Maude built "Koi Pond," using slimmed-down Go instances instead of headless Chrome.
- GitHub's Rails monolith caused significant database load, with the homepage triggering 100 SQL queries on regular reloads.
- GitHub was limited to 16 database shards due to the prevalence of slow "scatter queries" from Active Record usage.
- For foundational work, Maude personally verifies LLM output, separating it from non-foundational tasks.
- A key recommendation is for platform and product engineers to rotate roles to maintain connection with product experience.
- Performance improvements should be driven by internal competition ("competition with yourself") even if external competition isn't apparent.

## Why it matters
Software engineers and data practitioners building large-scale services should care because these lessons provide concrete architectural patterns for avoiding performance bottlenecks, managing distributed system load, and effectively leveraging AI in production environments.
