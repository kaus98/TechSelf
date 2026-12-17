---
title: "Do inconsistent docs hurt AI coding agents? - Microsoft for Developers"
article: "do-inconsistent-docs-hurt-ai-coding-agents-microsoft-for-developers-0a217ddd.md"
source: "Microsoft DevBlogs"
url: "https://devblogs.microsoft.com/blog/do-inconsistent-docs-hurt-ai-coding-agents/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:59:30+00:00"
---

# Summary: Do inconsistent docs hurt AI coding agents? - Microsoft for Developers

## Summary
Inconsistent documentation causes coding agents to encounter contradictions, which can lead to them following the wrong information, though they often recover. Across 140 agent runs testing three contradictions from Dev Proxy's docs, agents frequently noticed the disagreement but still initially followed the incorrect page. When the error was visible (e.g., a 404), recovery was common, adding up to 38% to token usage; when silent, agents sometimes returned a broken result without warning. Agents that proactively checked a second source were highly resistant to being misled.

## Key points
- Three types of contradictions were tested from Dev Proxy's documentation (CI/CD endpoints, configuration `rate`, and GitHub Actions `version`).
- Agents often noticed the contradiction but initially followed the wrong page.
- When the error was loud (e.g., 404), agents recovered, adding up to 38% to median token usage.
- Agents that checked a second source were not misled at all in the tested scenarios.
- For the CI/CD contradiction, Claude Sonnet 5.5 saw a 38% median token increase when following the old page.
- GPT-6.1 Terra performed perfectly in all tests, writing the correct code every time.
- When the mistake was silent (e.g., configuration), the agent's ability to recover depended on whether the task forced it to run the code.
- Agents used secondary sources like other docs pages, the CLI, or installed files to verify facts.

## Why it matters
Software engineers and data practitioners should care because inconsistent documentation directly impacts the reliability and cost of AI coding agents. If docs are inconsistent, agents might waste tokens debugging or silently deliver broken code, requiring manual verification.
