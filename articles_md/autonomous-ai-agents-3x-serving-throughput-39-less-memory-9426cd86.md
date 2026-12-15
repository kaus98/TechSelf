---
title: "Autonomous AI Agents: 3X Serving Throughput, 39% Less Memory"
source: "Salesforce Engineering Blog"
source_id: "salesforce-engineering-blog"
category: "company"
url: "https://engineering.salesforce.com/autonomous-ai-agents-unlock-hidden-performance-gains-3x-serving-throughput-39-less-training-memory/"
author: "Shafiq Rayhan Joty"
published: "2026-12-10"
fetched_at: "2026-12-15T05:13:19+00:00"
tags: []
---

# Autonomous AI Agents: 3X Serving Throughput, 39% Less Memory

_Original: https://engineering.salesforce.com/autonomous-ai-agents-unlock-hidden-performance-gains-3x-serving-throughput-39-less-training-memory/_

In our Engineering Energizers Q&A series, we highlight the engineering minds driving innovation across Salesforce. Today, we spotlight [Shafiq Rayhan Joty](https://engineering.salesforce.com/developing-the-new-xgen-salesforces-foundational-large-language-models/), Senior Director of AI Research at Salesforce. Shafiq leads the team that challenged [autonomous AI agents to uncover performance gains](https://engineering.salesforce.com/embracing-ai-how-writing-less-code-accelerated-engineering-by-10x/) in software that experienced engineers and researchers had spent years optimizing.

Across multiple experiments, the agents delivered up to 17x speed gain and 39% memory consumption reduction, and discovered novel training strategies that improved model performance by up to 25%. Explore how Shafiq’s team engineered Salesforce Research Auto R&D (SFR Auto R&D) to orchestrate autonomous AI agents at scale, optimize mature software codebases, discover novel machine learning training strategies, and verify that those breakthroughs deliver genuine performance improvements.

## **![](blob:https://engineering.salesforce.com/25a58e47-7ec4-44c9-9d0a-401adecceca2)**

*Given goals, artifacts, budgets, SFR-AutoR&D agents develop, test, and adapt empirically.*

##### **What makes scaling autonomous AI research beyond human expertise so challenging?**

We were not asking AI agents to optimize untested software or implement solutions we had already conceived. We were challenging them to discover engineering breakthroughs that experienced researchers had overlooked while expanding our research capacity beyond what human experts could investigate alone. That meant engineering autonomous AI agents capable of generating novel optimization strategies, conducting experiments at scale, and verifying performance gains without compromising system integrity or exhausting computational budgets.

Our team develops intellectual property that looks six to 12 months ahead. However, even domain experts face two fundamental limitations: how many experiments they can conduct simultaneously and how much knowledge they possess across different research domains.

We developed [SFR Auto R&D](https://sfr-autornd.github.io/) (https://sfr-autornd.github.io/) to overcome those limitations, initially targeting two activities that consume a significant portion of our researchers’ time: software performance optimization and AI model training. Drawing on internet-scale knowledge, autonomous AI agents can investigate approaches from neighboring disciplines, [explore hypotheses in parallel](https://engineering.salesforce.com/engineering-multi-agent-ai-teams-that-build-and-test-themselves/), and conduct experiments around the clock.

Rather than prescribing how to solve an engineering problem, we can define a performance objective and guide agents as they discover, implement, and verify potential solutions. This expands our engineering capabilities while [retaining human oversight](https://engineering.salesforce.com/building-enterprise-ai-agents-that-are-both-autonomous-and-reliable/).

##### **How do autonomous AI agents overcome the issue of “idea basin” and verify genuine performance gains?**

Generating thousands of research hypotheses means little if most are variations of the same idea, the phenomenon referred to as “idea basin”. A potentially transformative optimization could remain undiscovered while agents consume computational resources investigating similar approaches. Even worse, seemingly successful experiments could conceal reward hacking, where [agents exploit evaluation metrics rather than improve the underlying system](https://engineering.salesforce.com/how-to-evaluate-production-ai-agents-measure-system-outcomes-not-conversations/).

To diversify our investigations, SFR Auto R&D draws inspiration from different research domains. In machine learning optimization, for example, promising ideas can originate in seemingly unrelated fields such as transportation and number theory.

We organize autonomous AI research around four interconnected stages:

- Discover: Investigate system bottlenecks and existing research to formulate testable hypotheses.
- Build: Implement proposed methods and establish controlled experiments.
- Evaluate: Compare experimental results against performance baselines while checking correctness or model quality.
- Learn: Retain verified improvements and use unsuccessful experiments to inform subsequent hypotheses.

The challenge is to prioritize promising hypotheses without prematurely discarding potentially valuable ideas and to distinguish genuine performance improvements from misleading evaluation results. By treating agent-generated ideas as hypotheses rather than proven solutions, we can pursue novel software and machine learning optimization strategies while maintaining experimental integrity.

##### **What challenges does multi-agent orchestration introduce when optimizing mature software codebases?**

We targeted mature software libraries such as Pandas, USearch, and hnswlib that experienced engineers had already extensively optimized. Uncovering additional performance gains was difficult enough. We also needed to coordinate potentially hundreds of AI agents pursuing different optimization strategies without duplicating experiments or wasting computational resources rediscovering the same breakthroughs.

To address this challenge, we developed SFR Auto R&D’s AutoR&D-Engineer. Given a software performance objective, the agent identifies relevant codebase components, reviews research across technical domains, and generates potential optimizations.

Multiple agents can implement promising ideas in parallel, with a [shared memory system](https://engineering.salesforce.com/ai-agents-need-memory-building-persistent-memory-for-agentforce/) enabling [multi-agent orchestration and coordination](https://engineering.salesforce.com/engineering-multi-agent-ai-teams-that-build-and-test-themselves/). When one agent discovers a performance improvement, another can use that result as its next checkpoint, building upon the discovery rather than repeating the same experiments.

This approach to autonomous software optimization has delivered measurable improvements across several established codebases:

- Pandas: Up to 1.84× faster nullable-dtype reduction operations.
- USearch: 17.5% higher single-core query throughput on a one-million-vector workload using GCC 11.
- hnswlib: 4.1% higher median query throughput across three index builds.
- Salesforce SFR-RL: Up to 3.14× token generation throughput during AI model serving.

We also seek external validation by submitting contributions to software library maintainers. In the case of USearch, its maintainer acknowledged our contribution and extended the optimization idea to other parts of the library.

##### **How did autonomous AI agents overcome GPU memory constraints to slash reinforcement learning training memory by 39%?**

Our researchers had spent years optimizing our reinforcement learning (RL) infrastructure, publishing contributions at leading machine learning conferences. Yet training a 26-billion-parameter mixture-of-experts (MoE) model still required two compute nodes containing 16 NVIDIA H200 GPUs. We challenged SFR Auto R&D to train that same AI model on a single node.

We provided the agent with our existing reinforcement learning codebase and defined the performance objective. Drawing inspiration from neighboring research domains, the agent discovered and implemented a training memory optimization that our researchers had not previously considered.

The optimization reduced peak training memory consumption by 39%, enabling us to train the same model on a single compute node, halving the number of nodes required. The discovery, alongside two additional ideas, subsequently became part of a research paper submitted for conference consideration.

This breakthrough demonstrated the potential of giving autonomous AI agents [measurable engineering objectives](https://engineering.salesforce.com/engineering-ai-decision-models-how-salesforce-slashed-agentforce-routing-latency-by-more-than-30x/) without prescribing optimization strategies. It encouraged us to extend SFR Auto R&D to additional codebases and machine learning infrastructure optimization problems.

##### **What does it take to automate AI model training when agents must discover novel training strategies?**

We wanted [AI agents to take on some of the most demanding responsibilities of an AI researcher](https://engineering.salesforce.com/using-ai-to-build-ai-how-agentforce-engineers-scale-automation-without-sacrificing-reliability/): diagnose why an existing model underperforms, invent training strategies to address its weaknesses, and even create the training data needed to implement those strategies. Supporting these experiments at scale while verifying genuine improvements presented another formidable engineering challenge.

We developed SFR Auto R&D’s TrainForge to automate this process. Starting with an existing model checkpoint, such as Nemotron or Gemma, we define an objective targeting a capability such as mathematical reasoning, function calling, or tool calling. TrainForge then evaluates the baseline model, identifies shortcomings, investigates potential training strategies, and obtains or creates the data needed to address those weaknesses.

Supporting autonomous AI model training meant building upon two to three years of investment in reinforcement learning infrastructure. That infrastructure evolved through four generations of research requirements: instruction following, mathematical reasoning, combined reasoning and tool calling, and autonomous AI research.

TrainForge has discovered novel machine learning training strategies that delivered improvements across held-out model evaluations:

- Qwen3-4B: Up to 11 percentage points in challenging mathematical reasoning evaluations.
- Qwen3.5-35B-A3B: Up to 12 percentage points in code generation and repository repair evaluations.
- GPT-OSS-20B: Up to 14 percentage points in long-horizon research evaluations.

Developing our AI model training infrastructure in-house enables us to address emerging research requirements without waiting for open-source frameworks to catch up. We are already using our autonomous R&D capabilities to help [train subsequent generations of AI models](https://www.salesforce.com/news/stories/agents-that-improve-ai-models/), including models that have reached general availability.

##### **Why does AI benchmark generation become increasingly challenging as agents grow more capable?**

We confronted a fundamental paradox in [AI agent evaluation](https://engineering.salesforce.com/how-to-evaluate-production-ai-agents-measure-system-outcomes-not-conversations/): How do you engineer an agent to expose weaknesses in another agent when those weaknesses may not yet be apparent and some capabilities lack objective measures of success? As frontier AI agents become more capable, the benchmarks designed to expose their limitations must become increasingly challenging themselves.

We are developing SFR Auto R&D’s AutoBench to automate AI benchmark generation. Our objective is to enable agents to understand target workflows, [identify potential failure modes](https://engineering.salesforce.com/ai-agent-observability-making-silent-production-failures-visible-and-actionable/), [construct realistic evaluation tasks](https://engineering.salesforce.com/6-ai-agent-capabilities-to-evaluate-before-enterprise-deployment/), and establish appropriate performance measures.

Consider an AI agent producing a deep research report. Evaluating that report requires examining multiple dimensions:

- Topic coverage: Does it address the relevant research areas?
- Analytical depth: Does it provide sufficiently detailed analysis?
- Citation accuracy: Does it reference appropriate supporting evidence?
- Source fidelity: Does that evidence support its conclusions?

AI benchmark development cannot remain static. As agents improve, we need to evolve both our benchmark tasks and evaluation criteria to expose weaknesses that earlier benchmarks could not reveal.

With SFR Auto R&D, we are expanding the role of autonomous AI agents beyond implementing solutions that engineers have already conceived. By enabling agents to discover, implement, and verify their own optimization strategies, we can extract additional performance from mature software, improve AI model capabilities, and uncover engineering breakthroughs that might otherwise remain undiscovered.

##### **Learn more**

- Stay connected by joining our Talent Community.
- Explore our Technology and Product teams to see how you can get involved.
