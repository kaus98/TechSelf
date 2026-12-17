---
title: "Resilience testing your agents on Amazon Bedrock AgentCore"
article: "resilience-testing-your-agents-on-amazon-bedrock-agentcore-63fb6e1f.md"
source: "AWS Architecture Blog"
url: "https://aws.amazon.com/blogs/architecture/resilience-testing-your-agents-on-amazon-bedrock-agentcore/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:08:01+00:00"
---

# Summary: Resilience testing your agents on Amazon Bedrock AgentCore

## Summary
This article details how to use AWS Fault Injection Service (AWS FIS) to test the resilience of AI agents running on Amazon Bedrock AgentCore against tool-level faults. The process involves injecting faults—either canceling a tool call (pre-hook) or corrupting its response (post-hook)—while the agent serves live traffic. The experiment demonstrated that an agent with a failure-handling system prompt (Configuration B) consistently failed safely by declining and naming missing data, whereas the unprompted agent (Configuration A) often answered confidently using stale training data.

## Key points
- AWS FIS is used to inject faults directly inside the agent, testing its behavior under impairment without redeploying.
- The experiment uses a Strands agent based on the `pokemon-team-advisor` sample with tools like `get_pokemon` and `get_move`.
- Fault injection is controlled by an SSM Automation action writing parameters to `/chaos/{runtime_id}/` in Parameter Store.
- **Pre-hook faults** cancel the tool call before execution (e.g., `timeout`, `network_error`).
- **Post-hook faults** allow the tool to run but corrupt the response (e.g., `truncate_fields`, `remove_fields`).
- Configuration B (with failure-handling prompt) consistently cut the retry count and named missing data upon failure.
- Configuration A (without prompt) used about 1.35x the tool calls on average and often fabricated answers from training knowledge.

## Why it matters
Software engineers and data practitioners building production AI agents should care because relying on assumptions about agent behavior is risky; this method provides evidence of how the agent handles real-world tool failures.
