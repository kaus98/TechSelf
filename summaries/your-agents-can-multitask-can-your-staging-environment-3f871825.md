---
title: "Your Agents Can Multitask. Can Your Staging Environment?"
article: "your-agents-can-multitask-can-your-staging-environment-3f871825.md"
source: "Heroku Blog"
url: "https://www.heroku.com/blog/your-agents-can-multitask-can-your-staging-environment/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:45:01+00:00"
---

# Summary: Your Agents Can Multitask. Can Your Staging Environment?

## Summary
XP is an experimental Heroku CLI plugin that allows multiple review apps to share a single staging domain by routing traffic to them based on custom rules like headers or query parameters. This eliminates the bottleneck of sequential testing, enabling parallel coding agents to test branches simultaneously against real staging traffic. Key features include mirroring traffic (sending requests to both staging and the review app) and live traffic routing, with `heroku xp:watch` providing side-by-side comparison metrics. The outcome is a significantly more efficient staging environment for concurrent development workflows.

## Key points
- XP routes live or mirrored staging traffic to multiple review apps on one staging domain.
- Allows parallel testing of branches without queuing or overwriting staging deploys using routing rules (headers/query params).
- Mirror mode sends GET requests to the review app while returning staging's response to clients, ensuring stability.
- Installation is done via `heroku plugins:install https://github.com/heroku-examples/xp`.
- `heroku xp:watch` provides a live table comparing traffic, average latency (Avg ms), and HTTP status codes across branches and the baseline.
- XP operates by adding a lightweight reverse proxy buildpack to the staging app, governed by the `HEROKU_XP` config var.
- Tradeoffs include XP sitting in the staging request path and review apps not sharing staging's config vars by default.

## Why it matters
Software engineers and data practitioners using Heroku should care because XP solves the common problem of staging environment contention, allowing for true parallel testing of feature branches and agent workflows.
