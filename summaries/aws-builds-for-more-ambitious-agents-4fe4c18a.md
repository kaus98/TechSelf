---
title: "AWS builds for more ambitious agents"
article: "aws-builds-for-more-ambitious-agents-4fe4c18a.md"
source: "AWS News Blog"
url: "https://aws.amazon.com/blogs/aws/aws-builds-for-more-ambitious-agents/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:29:34+00:00"
---

# Summary: AWS builds for more ambitious agents

## Summary
AWS introduced Amazon Ergo, a fast, cost-effective open weight model, and AWS Greenlight, an automated reasoning service, to enable agents to move from answering questions to completing complex tasks at scale. Ergo offers strong performance, achieving 50% faster task completion at 10% lower cost compared to Kimi K3.1 Pro on holdback evaluations. These innovations, alongside infrastructure enhancements, allow customers to delegate more authority to agents while maintaining control and ensuring performance under high demand.

## Key points
- **Amazon Ergo:** A fast, cost-effective open weight model for agentic workflows, ranking first among tested open weights models on holdback evaluations.
- **Performance Metrics (Ergo):** Generates over 400 output tokens/sec on Bedrock at \$1/million input tokens and \$3/million output tokens.
- **Ergo Comparison:** Completed tasks 3.5 times faster and at one-tenth the cost compared to Opus 5.5.
- **Amazon Bedrock Gateway:** Provides fine-grained cost controls, showing spending by model, provider, token type, and identity.
- **AWS Greenlight:** An automated reasoning service that enforces customer policies as deterministic rules on agents, identifying gaps and conflicts.
- **AWS IAM for agents:** Gives each agent its own identity built on existing IAM roles and policies for access control.
- **Infrastructure:** New Graviton5 instances and Trn3SR architecture accelerate CPU work and inference, respectively.
- **AgentCore:** Provides managed building blocks (runtime, memory, identity, observability) for reusable agent development.

## Why it matters
Software engineers and data practitioners should care because these tools allow them to build reliable, cost-efficient agents capable of handling complex, multi-step tasks with greater authority. This enables a shift from simple Q&A to automated, end-to-end business process execution.
