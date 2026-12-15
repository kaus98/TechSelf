---
title: "Agentic Testing: Where Agents Fit in the E2E Testing Stack"
article: "agentic-testing-where-agents-fit-in-the-e2e-testing-stack-37c9e006.md"
source: "Slack Engineering"
url: "https://slack.engineering/agentic-testing-where-agents-fit-in-the-e2e-testing-stack/"
model: "Gemma-4-E4B"
generated_at: "2026-12-15T10:05:55+00:00"
---

# Summary: Agentic Testing: Where Agents Fit in the E2E Testing Stack

## Summary
Agent-driven end-to-end (E2E) tests validate whether a goal can be achieved, contrasting with traditional tests that enforce a specific journey through the UI. The experiment, running over 200 workflows, found that Agent (Playwright MCP) offered the highest reliability (0% failure rate on the simple Thread Reply flow), while Generated Playwright Tests were the fastest at approximately 3 minutes per run. Despite their higher cost ($15–30 per run), agentic tests provide a fundamentally different and highly reliable execution model for modern testing stacks.

## Key points
*   **Goal vs. Journey:** Agent-driven tests validate goals (e.g., "send a thread message"), while traditional tests enforce a specific sequence of actions (e.g., click $\rightarrow$ click $\rightarrow$ type $\rightarrow$ assert).
*   **Execution Models
