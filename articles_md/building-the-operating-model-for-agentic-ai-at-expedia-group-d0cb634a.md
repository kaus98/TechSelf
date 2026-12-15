---
title: "Building the Operating Model for Agentic AI at Expedia Group"
source: "Expedia Group Tech Blog"
source_id: "expedia-group-tech"
category: "company"
url: "https://medium.com/expedia-group-tech/building-the-operating-model-for-agentic-ai-at-expedia-group-f7555fcce506?source=rss----38998a53046f---4"
author: "Xavier Amatriain"
published: "2026-09-22"
fetched_at: "2026-12-15T06:07:35+00:00"
tags: []
---

# Building the Operating Model for Agentic AI at Expedia Group

_Original: https://medium.com/expedia-group-tech/building-the-operating-model-for-agentic-ai-at-expedia-group-f7555fcce506?source=rss----38998a53046f---4_

[Agentic Ai](https://medium.com/tag/agentic-ai?source=post_page---header_tags--f7555fcce506------------------------------------------)

[AI](https://medium.com/tag/ai?source=post_page---header_tags--f7555fcce506------------------------------------------)

[AI Agent](https://medium.com/tag/ai-agent?source=post_page---header_tags--f7555fcce506------------------------------------------)

[Ai Governance](https://medium.com/tag/ai-governance?source=post_page---header_tags--f7555fcce506------------------------------------------)

[Innovation](https://medium.com/tag/innovation?source=post_page---header_tags--f7555fcce506------------------------------------------)

## [Expedia Group Technology — Innovation](https://medium.com/expedia-group-tech/subpage/innovation)

## How Expedia Group is getting organizationally and operationally ready for agents

[Xavier Amatriain](https://medium.com/@xamat?source=post_page---byline--f7555fcce506------------------------------------------)

9 min read

·

Sep 22, 2026

--

Press enter or click to view image in full size

Photo by Willian Justen de Vasconcellos on Unsplash

At [Expedia Group](https://www.expediagroup.com)™, agents are showing up across the business: traveler-facing trip planners, partner tools, internal copilots, log readers, and a growing number of workflows that make teams say, “We tried this, and it was surprisingly useful.”

That energy is exactly what AI should unlock. But without shared foundations, it can also create fragmented technology choices, partial governance stories, and promising experiments that never become durable capabilities.

The question is not how to stop teams from building agents. It is how to let teams explore locally while building toward shared standards, reusable patterns, clear accountability, and a coherent experience for travelers and employees.

At Expedia Group, the answer is a connected operating model: communication and culture, platform and tooling, governance, and enforcement and recommendations. Together, these layers help us move quickly without becoming fragile.

## What “agentic development” means at Expedia Group

“Agentic” is a term that can quickly become too broad to be useful. We should be precise.

Deterministic workflows, AI-assisted workflows, and agents all have a place in our technology landscape. A deterministic workflow follows explicit, repeatable rules. An AI-assisted workflow may call a model within an otherwise scripted process. Both can be valuable, reliable, and often the right solution for a defined problem.

But neither should automatically be called agentic.

At Expedia Group, an agent is an AI-powered system that works toward a goal. It can use context and memory, draw on skills, reason across multiple steps, and use tools to gather information or make progress. Some tasks will be long-running: they require the system to maintain relevant context, adapt to changing conditions, and work through a sequence of decisions rather than execute a fixed path.

This definition is not about giving systems unlimited autonomy. It is about deliberately designing the capabilities that make an agent useful: a clear goal, bounded memory, well-defined skills, orchestration, secure tool access, evaluation, and observability. The more capable the system, the more intentional its design needs to be.

The practical principle is simple: choose the least complex approach that can deliver the outcome — but use true agentic systems when a goal requires reasoning, context, tool use, and adaptive multi-step work.

## From specialized agents to a whole-trip experience

We do not believe the future is one monolithic agent that attempts to do everything. The future of travel AI is a composed, multi-agent system.

Specialized agents can be excellent at discrete jobs: understanding traveler intent, helping with discovery, comparing properties, building an itinerary, answering questions about booking, or supporting a traveler when plans change. Each should deliver value on its own. Over time, orchestrating those specialized agents can create a continuous, end-to-end whole-trip experience.

This is both an ambitious product vision and a practical engineering approach. Narrowly focused sub-agents are easier to test through robust evaluations, easier to secure, and easier to improve. Their focus helps teams understand failure modes, set task-specific quality bars, and ensure agents do not go off the rails. That focus does not make them deterministic. They still reason, use context, and adapt; they simply have a clear purpose and well-designed boundaries.

The orchestration layer then becomes a product and systems-design challenge. How do specialized agents share the right context and memory? How do they hand off cleanly? How do they follow common principles for tone, transparency, privacy, and traveler control? The traveler should not have to understand the architecture. They should simply experience Expedia Group as a trusted companion that understands their trip and remains helpful when plans change.

## Evals are the new PRD

For agentic systems, evaluations cannot be a final compliance check after the product is designed. They are how we encode what the product is meant to do: the same role a Product Requirements Document (PRD) has traditionally played.

That means shifting evals left. Before building, teams should define the traveler or business outcome, the behaviors they expect, the failure modes they will not accept, the security and privacy requirements, and the risk-based release criteria. Those expectations belong in the product design itself.

This is the core idea behind “evals are the new PRD.” A strong evaluation suite turns expectations into something we can test, debate, monitor, and improve. It creates a shared language for quality and makes a faster feedback loop possible: production signals should feed back into the evaluation suite, which helps teams identify, fix, and prevent issues.

This is how we build velocity rather than merely speed. Teams need room to experiment, but they also need the shared mechanisms to learn quickly, reuse what works, and converge with confidence.

For consequential traveler actions, the quality bar should be appropriately high. Agents can inform, compare, recommend, and help a traveler decide. The traveler should retain the final click for decisions such as completing a booking. That is a trust principle as much as a product one.

Delivering that standard consistently cannot depend on individual teams solving for quality, safety, and scale on their own. It requires an **operating model** that turns these principles into shared capabilities and everyday development practices.

## The operating model

**1. Communication and culture: creating shared visibility before standardizing**

The first layer of readiness is not a platform or a policy. It is the way people share what they are doing.

Agentic work at Expedia Group is intentionally distributed. Different organizations face different problems, so experiments should not all look the same. The important pattern is what happens next: teams fan out to learn locally, then fan back in by turning useful discoveries into shared guidance and assets.

That connective tissue includes:

- AI Champion groups embedded in teams to support adoption, repository readiness, and local sharing of tools and agents.
- Cross-team guilds, including the Expedia Group Agentic Leads Guild, where senior practitioners compare patterns, surface failure modes, and develop standards that can travel across organizations.
- Engagement forums — AI Slack channels, office hours, Show and Tell sessions, and events such as the Expedia Group Intelligence Conference — where teams share both the business story and the implementation story.
- Organization and company hubs that bring together tools, patterns, and channels so teams can find existing work before creating another version from scratch.

The goal is more “we adapted another team’s pattern” and fewer surprises where multiple groups solve the same problem in incompatible ways. Internal AI adoption is not separate from the traveler vision; it is how we build the speed, creativity, and operating muscle to deliver it.

**2. Platform and tooling: making the right path reusable**

Teams should not have to rebuild the foundations for every use case. Expedia Group is building a common GenAI and agentic fabric that provides governed, observable access to models; shared evaluation and experiment tooling; tool and Model Context Protocol (MCP) governance; and integration with logging, alerting, and incident-management systems.

The platform must also support model optionality. The model landscape is changing too quickly for any one model, vendor, architecture, or cost curve to remain optimal for every task. Optionality is not abstraction for its own sake. It is the ability to evaluate, route, and change models based on quality, latency, cost, risk, and the needs of the experience.

The same is true of the assets that make travel AI valuable: trusted supply, rich and current content, marketplace signals, first-party traveler understanding, and accountable servicing. Generic AI can generate generic travel answers. Expedia Group’s opportunity is to build agents that are more accurate, current, useful, and grounded in the real traveler experience.

Platform investment should turn local experimentation into shared capability. It is how the work of one team can make every subsequent team faster.

**3. Governance: making safe development easier to follow**

Governance starts with Responsible AI and is reinforced by security standards for agents and tools. Every AI initiative that goes live, including agents, should be registered and risk rated.

Governance needs to correlate to risk. A lightweight internal helper and a traveler-facing trip-planning agent do not carry the same consequences, so they should not face the same path. Lower-risk use cases should move quickly with a lighter process; higher-risk traveler or partner capabilities should receive more scrutiny.

Shared standards should make expectations clear around:

- Ownership and accountability.
- Approved access paths to models and data.
- Agent identity and permissions.
- Logging, traceability, and observability.
- How systems behave when they cross a defined boundary.

The goal is not to bolt requirements on at the end. It is to design them into the tools and workflows teams already use, so safe development is the easiest path — not a separate document or a late-stage obstacle.

**4. Enforcement and recommendations: turning principles into practical adoption**

Our ML/AI Model Principles set the common standard for how we build across Expedia Group. They apply equally to classical machine learning, generative AI, and agentic systems: pursue measurable business impact and long-term marketplace health; earn complexity against strong baselines; evaluate both offline and online; build on shared foundations; make systems traceable; govern proportionally to risk; and monitor continuously in production. These principles have also been shared publicly because they are not abstract aspirations — they reflect how we intend to build reliable AI at scale.

Agent Release Tollgates are the primary mechanism for turning those principles into action for agent development. They are not a final checklist at the end of a project. They are progressive, risk-tiered checkpoints that complement the Software Development Life Cycle (SDLC) and shift agent-specific practices — evaluation, operational readiness, security, cost effectiveness, and observability — left into the development process. The goal is to anticipate issues early, so teams can move faster once they are on the road to production.

We are also automating this process as part of the Agentic SDLC. Tollgates can already be created and tracked as work items through Jira automation, and the broader direction is to automate their execution with reusable checks, evaluation assets, metrics, and dashboards rather than ask each team to build its own bespoke pipeline. That is essential if these standards are to scale across agents, skills, tools, and multi-agent systems.

The paved road includes:

- Agent Release Tollgates that connect Responsible AI risk classification to the requirements that are recommended or required, and make readiness visible throughout development rather than only at launch.
- Standard implementation patterns in agent-development handbooks and guidance, including how to structure tools, avoid burying business logic in prompt spaghetti, and keep behavior observable.
- AI-ready repositories developed with Developer Experience and AI Champions, so documentation, configuration, and automated checks live in the repository rather than in someone’s inbox.
- Shared observability patterns that make agent behavior inspectable through standard tracing, logging, and dashboards rather than bespoke tooling that only one person can operate.

The paved road should be opinionated, but not restrictive. It does not close every other path; it makes the common path smoother, better supported, and easier to operate. In practice, it asks focused questions throughout development: Are we evaluating the behavior that matters? Is anyone watching this? Do we understand cost and latency? If it misbehaves, who owns the response?

## Measuring impact, not novelty

Agentic approaches are already being applied to Expedia Group’s operations. For example, Developer Experience (DevEx) is investing in reusable agents that reduce recurring “keep the lights on” work across many repositories — not just a single product team.

But a plausible response is not enough. Agents should be evaluated on whether they complete tasks correctly, reduce manual effort or cycle time, are adopted and relied on by intended users, operate within sensible cost and latency bounds, and improve a real traveler or business metric.

A clever agent that nobody uses — or that costs more to run than the work it replaces — is a useful experiment, not a template to scale.

## How this changes the enterprise

Taken together, these layers add up to more than tools and documents. They represent an operating-model shift.

Agents are becoming part of how Expedia Group thinks about how work moves through the organization, how decisions are supported, how knowledge is captured and reused, and how responsibility is shared across domains and teams. Experiments are encouraged, and so is documenting what was learned. Local innovation is valued, and so is connecting successful work back into shared rails and standards.

The story of agentic AI at Expedia Group is not simply that there will be more agents. It is that there will be more structure underneath them: a clear definition of what an agent is, specialized agents that can become a coherent whole, evaluations designed in from the start, and shared foundations that help the company innovate with speed, direction, and trust.

[*Learn about life at Expedia Group*](https://careers.expediagroup.com/life/)
