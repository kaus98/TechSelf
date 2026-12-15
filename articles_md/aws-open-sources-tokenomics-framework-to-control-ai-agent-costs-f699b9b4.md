---
title: "AWS Open-Sources Tokenomics Framework to Control AI Agent Costs"
source: "InfoQ"
source_id: "infoq"
category: "system-design"
url: "https://www.infoq.com/news/2026/12/aws-tokenomics-agent/?utm_campaign=infoq_content&utm_source=infoq&utm_medium=feed&utm_term=global"
author: "Daniel Dominguez"
published: "2026-12-14"
fetched_at: "2026-12-15T11:06:52+00:00"
tags: ["aws tokenomics agent", "AI", "ML & Data Engineering", "Software Development", "Agents", "AWS", "Large language models", "Open Source", "Artificial Intelligence"]
---

# AWS Open-Sources Tokenomics Framework to Control AI Agent Costs

_Original: https://www.infoq.com/news/2026/12/aws-tokenomics-agent/?utm_campaign=infoq_content&utm_source=infoq&utm_medium=feed&utm_term=global_

[InfoQ Homepage](https://www.infoq.com/) [News](https://www.infoq.com/news) AWS Open-Sources Tokenomics Framework to Control AI Agent Costs

[AI, ML & Data Engineering](https://www.infoq.com/ai-ml-data-eng/)

[AI Coding Agents: How Do You Know They Built the Right Thing? (Webinar Jan 21st)](https://www.infoq.com/url/t/8ae7fe75-ee91-4fc8-abdf-a1e39fdd984d/?label=Atomic-EventPromoBox )

Dec 14, 2026 2 min read

by

- [Daniel Dominguez](https://www.infoq.com/profile/Daniel-Dominguez/)

#### Follow us on

AWS has open-sourced the [Agent Tokenomics Framework](https://aws.amazon.com/blogs/opensource/introducing-agent-tokenomics-framework-govern-and-optimize-agentic-ai-costs-on-amazon-bedrock-agentcore/), a reference implementation for controlling the token cost of multi-agent applications on [Amazon Bedrock AgentCore](https://aws.amazon.com/bedrock/agentcore/). The framework targets a problem teams hit after the pilot stage, loops, repeated tool calls and growing context compound cost across sessions, and billing data can lag by hours, so a runaway run can spike before an alarm fires.

The framework separates an application plane from a control plane. The application plane is a sample customer-support app for an e-commerce store, built on the [Strands Agents SDK](https://strandsagents.com/) and hosted on AgentCore Runtime, where a Claude Sonnet 5.5 orchestrator routes questions to Claude Haiku 5.5 specialists. After each turn the app publishes a usage event with token counts, model IDs and dollar cost to Amazon EventBridge, and a Lambda consumer writes it to a DynamoDB metrics table. The control plane reads that table to show spend by agent, user and time window. A read-only Advisor agent answers questions about that data, and an Agent Skill suggests where caching, routing or output caps belong while the agent is written.

![](https://imgopt.infoq.com/fit-in/3000x4000/filters:quality(85)/filters:no_upscale()/news/2026/12/aws-tokenomics-agent/en/resources/1header-1797262226146.jpg)

The five optimization patterns, each toggled through feature flags without a redeploy are: prompt-cache placement, context management with Strands' sliding-window and summarizing conversation managers, model routing in which an LLM-as-a-judge sends simpler prompts to a cheaper model, system-prompt optimization, and AgentCore Memory as a baseline. A benchmark runs the same conversations twice, with a baseline and a candidate feature set, and compares tokens, cost per session and the signed cost gain.

Governance runs inside the agent loop. Usage plans define per-user daily and monthly quotas, a per-minute throttle, per-agent ceilings and a per-session budget. A Strands BeforeModelCallEvent hook checks the user's quota before every model call on the orchestrator and both specialists, Strands limits cap iterations and tokens, and Bedrock's maxTokens caps output. When a limit trips, the run stops with a note naming it. AWS says the agent still calls Bedrock directly, so prompt caching stays intact.

AWS publishes no savings figures for the sample app. The only savings figures in the post come from partner [SourceFuse](https://aws.amazon.com/blogs/opensource/introducing-agent-tokenomics-framework-govern-and-optimize-agentic-ai-costs-on-amazon-bedrock-agentcore/#:~:text=What%20partners%20are%20saying), whose vice president Samarpan Bhattacharya said its deterministic workflows avoided 30,000 to 45,000 tokens per run and cut revision token usage by 70 to 80 percent in specific workflows. The implementation is tied to AgentCore and Strands, though AWS says the patterns port.

On X, AWS partner [@SaveAWSCloud](https://x.com/SaveAWSCloud/status/2130098591490535519), which sells AWS and Bedrock bill reductions, wrote:

> Per-session token ceilings and hard hook-level circuit breakers in the runtime loop beat post-hoc billing alerts every time.

Cloud infrastructure and platform engineering [@multilayer](https://x.com/multilayer/status/2130154025253564573), noted the three-region limit and suggested, that anyone trying to lower AgentCore token costs deploy the reference and compare costs with the patterns on:

> If you want to reduce token costs for agents running on AgentCore, it seems like a good idea to deploy this reference implementation and compare the costs when optimization patterns are turned on.

Similar controls exist at other layers. [LiteLLM supports budgets](https://docs.litellm.ai/docs/proxy/users) per virtual key, team and user, plus agent budgets with session-level caps on iterations and dollars. [Portkey offers cost-based or token-based budget limits](https://portkey.ai/docs/product/observability/budget-limits), while [Langfuse](https://langfuse.com/docs/observability/features/token-and-cost-tracking) and [Helicone](https://docs.helicone.ai/guides/cookbooks/cost-tracking) track per-call cost. These tools mostly sit at the gateway or tracing layer, whereas AWS places its quota check in the agent loop. Prompt caching is also available from [Anthropic through cache_control](https://docs.anthropic.com/en/docs/build-with-claude/prompt-caching) and from [OpenAI](https://platform.openai.com/docs/guides/prompt-caching), where it is on by default for supported models.

## About the Author

#### **Daniel Dominguez**
