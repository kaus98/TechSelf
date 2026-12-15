---
title: "How public sector leaders can control AI token costs and prevent budget overruns"
source: "Elastic Blog"
source_id: "elastic-blog"
category: "company"
url: "https://www.elastic.co/blog/public-sector-ai-token-cost-control"
author: ["Dave Erickson"]
published: "2026-12-07"
fetched_at: "2026-12-15T06:06:03+00:00"
tags: []
---

# How public sector leaders can control AI token costs and prevent budget overruns

_Original: https://www.elastic.co/blog/public-sector-ai-token-cost-control_

By

[Dave Erickson](https://www.elastic.co/blog/author/dave-erickson)

December 7, 2026

![](https://static-www.elastic.co/v3/assets/bltefdd0b53724fa2ce/blt4cb9352680415f34/6b16fa72b87a0c5e2a962816/Blog_Header_How_Public_blue_720x420.png)

Becoming AI-native represents a significant opportunity for the government. It transforms how teams work, improves productivity, and helps deliver better public services. Becoming AI-native also brings a new responsibility of making sure that the cost of using AI keeps pace with the value it creates.

The level of AI consumption does not always correspond to the value or productivity gains being generated. Public sector leaders now need to rethink how they embed AI into their operating models, ensuring its benefits are realized in a financially sustainable way.

## The top reasons your AI costs are growing

The biggest hidden cost of agentic AI isn't simply the answer an agent produces. It's the process it takes to get there.

Agents work through multiple steps and each step consumes tokens, and previously accumulated context is often sent back to the model repeatedly. Even when different users on the same team ask the same question, the full cost is incurred for each request, regardless of how many users make the same ask.

Creating an economy of scale requires sharing memory and learnings between retrieval calls to the most critical data.

Several factors compound this consumption:

- **Repeated work:** Context, including conversation history, instructions, and retrieved information, is processed independently for each user even when requests are similar.
- **Multistep reasoning:** Multiple model calls are needed to complete a single task.
- **Multihop discovery:**Agents navigate multiple datasets and information sources, accumulating more context at every step.
- **Wrong turns and backtracking:**Incorrect tool selections and irrelevant searches force agents to repeat work.
- **Tool calls and retries:** Every interaction, failed action, and retry adds further token consumption.
- **Context reinjection:** Agents repeatedly reintroduce information to maintain state and continuity.

The cause is rarely the model. It is a pattern in how agents work, and it compounds with every user you add. The goal is not simply to spend less on AI. It is to get more value from every AI investment by reducing unnecessary work.

For government agencies, particularly those deploying multiple models and agent platforms, this creates a growing challenge: How much does it *actually* cost to complete one task or deliver one public service outcome using AI?

## Understanding the AI economics

Consider what happens when an AI agent needs to answer a seemingly simple question. A public sector employee asks their AI agent: *What are the eligibility criteria for this public service?*

To answer, the agent needs to:

1. Find the relevant policy document.
2. Read and understand its contents.
3. Identify the eligibility criteria.
4. Consult other sources to validate the information.
5. Interpret the organization's internal terminology.
6. Formulate an answer.

But the process isn't always straightforward. The agent might select the wrong search tool, query an irrelevant dataset, or follow an outdated reference. It then needs to backtrack, try another approach, and repeat parts of the discovery process. Every unnecessary search, tool call, and reasoning step consumes additional tokens.

## The growing gap between AI consumption and mission outcomes

Even when employees need the same information, their agents often repeat the discovery process. Employees also repeatedly copy and paste policy documents, internal guidance, and reports into their AI tools, duplicating work that may already have been done by colleagues.

The knowledge already exists, but each interaction starts almost from scratch. As AI adoption spreads across departments, this repeated work scales with it.

Furthermore, the highest AI expenditure doesn't necessarily come from employees doing the most sophisticated work. Straightforward, repetitive tasks can generate substantial token consumption when agents repeatedly rediscover the same information.

The result is an AI ROI gap: growing AI expenditure without a proportional increase in productivity or public value.

### What could better context management save?

Now, consider the following example. A government agency has 1,000 employees, each asking five AI questions per working day across 250 working days annually. If each question requires 1 million input tokens to rediscover and understand a common policy context, at an illustrative model price of $2 per million input tokens, annual expenditure reaches $2.5 million.

#### Baseline annual cost

1,000 employees × 5 questions × 250 days = 1.25 million questions per year.

At 1 million input tokens per question and $2 per million tokens, the annual model cost is $2.5 million.

#### Illustrative scenario with improved context management

Now, consider what happens when shared context and more efficient agent workflows reduce repeated input processing by 70%:

- **Remaining model cost:**$750,000 per year
- **Shared context-processing cost:**$60 per day × 365 = $21,900 per year
- **Total annual cost:** approximately $772,000
- **Potential annual saving:**$1.73 million, approximately 69%

|  | **Without shared context** | **With shared context** |
|---|---|---|
| Annual AI questions | 1.25 million | 1.25 million |
| Input tokens per question | 1 million | 300,000 |
| Reduction in repeated processing | **—** | **70%** |
| Model input-token cost | $2.5 million | $750,000 |
| Shared context-processing cost | — | $21,900 |
| **Total annual cost** | **$2.5 million** | **$771,900** |

These figures are illustrative. Actual savings depend on workload design, context reuse, model pricing, and implementation. This demonstrates the financial significance of eliminating unnecessary processing when AI usage is multiplied across an entire workforce.

## Cost control also means retaining control of knowledge

Financial sustainability is only part of the challenge. As AI agents become increasingly embedded in public sector operations, questions of security, sovereignty, and strategic autonomy become equally important.

Government organizations need to understand where their institutional knowledge resides, who controls the context used by their AI agents, and how that information is accessed, updated, and governed. They must ensure that agents respect existing security boundaries, access to sensitive information is controlled, and interactions can be appropriately audited.

There is also a long-term strategic risk. If every department or AI provider requires organizational data to be reindexed into its own proprietary knowledge system, governments risk creating fragmented knowledge silos and increasing vendor dependency. Changing an AI model or provider could mean repeating significant data preparation and integration work.

## Making organizational context a strategic asset

Addressing these challenges requires a different approach to how AI agents access and use organizational knowledge. Rather than expecting every agent to independently discover and interpret the same information, organizations need a way to build context once, maintain it as underlying information changes, and make it reusable across different AI agents.

This is the principle behind a shared context layer. It connects organizational data and knowledge with the intelligence layer, helping agents navigate relevant information, avoid unnecessary discovery, and benefit from accumulated context and memory.

[Elastic Context Engine](https://www.elastic.co/elasticsearch/context-engine) brings this approach to life by providing a shared context layer between an organization's data and its AI agents. Beyond reducing repeated retrieval and processing, it supports reusable organizational knowledge, agent memory, and more efficient navigation of information and tools. As data evolves, context can be maintained and updated, so agents are not continually starting from scratch.

Crucially, this approach is not about committing government to a single model or agent provider. Organizations can bring different agents to their own data and context rather than rebuilding proprietary knowledge systems for every new AI environment. This helps preserve flexibility, governance, and control as the AI landscape evolves.

## Building an economically sustainable AI-native government

The number of AI agents used or tokens consumed is just one aspect of the FinOps story. It should not be the only measure of AI success in government. What truly matters is whether these investments produce results, improve public services, and provide value for citizens all while staying financially sustainable.

The government should be able to scale AI adoption without scaling unnecessary costs or surrendering control of its institutional knowledge.

[Contact our team today,](https://www.elastic.co/contact/public-sector) and discover how a shared context layer can help government organizations get more value from AI while maintaining financial, operational, and strategic control.

###### Related resources

- Why your AI bill tripled while token prices fell 75%
- How IT leaders can measure and improve agentic AI value and cost

*The release and timing of any features or functionality described in this post remain at Elastic's sole discretion. Any features or functionality not currently available may not be delivered on time or at all.*

*In this blog post, we may have used or referred to third party generative AI tools, which are owned and operated by their respective owners. Elastic does not have any control over the third party tools and we have no responsibility or liability for their content, operation or use, nor for any loss or damage that may arise from your use of such tools. Please exercise caution when using AI tools with personal, sensitive or confidential information. Any data you submit may be used for AI training or other purposes. There is no guarantee that information you provide will be kept secure or confidential. You should familiarize yourself with the privacy practices and terms of use of any generative AI tools prior to use.*

*Elastic, Elasticsearch, and associated marks are trademarks, logos or registered trademarks of elasticsearch B.V. in the United States and other countries. All other company and product names are trademarks, logos or registered trademarks of their respective owners.*
