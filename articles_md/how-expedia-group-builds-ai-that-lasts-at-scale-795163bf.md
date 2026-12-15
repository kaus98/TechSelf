---
title: "How Expedia Group Builds AI That Lasts at Scale"
source: "Expedia Group Tech Blog"
source_id: "expedia-group-tech"
category: "company"
url: "https://medium.com/expedia-group-tech/how-expedia-group-builds-ai-that-lasts-at-scale-434677770fe9?source=rss----38998a53046f---4"
author: "Xavier Amatriain"
published: "2026-07-14"
fetched_at: "2026-12-15T06:10:44+00:00"
tags: []
---

# How Expedia Group Builds AI That Lasts at Scale

_Original: https://medium.com/expedia-group-tech/how-expedia-group-builds-ai-that-lasts-at-scale-434677770fe9?source=rss----38998a53046f---4_

[AI](https://medium.com/tag/ai?source=post_page---header_tags--434677770fe9------------------------------------------)

[Machine Learning](https://medium.com/tag/machine-learning?source=post_page---header_tags--434677770fe9------------------------------------------)

[Innovation](https://medium.com/tag/innovation?source=post_page---header_tags--434677770fe9------------------------------------------)

[Data](https://medium.com/tag/data?source=post_page---header_tags--434677770fe9------------------------------------------)

[Software Engineering](https://medium.com/tag/software-engineering?source=post_page---header_tags--434677770fe9------------------------------------------)

## [Expedia Group Technology — Innovation](https://medium.com/expedia-group-tech/subpage/innovation)

## A framework for how we build, deploy, and evolve AI systems for impact and scale

[Xavier Amatriain](https://medium.com/@xamat?source=post_page---byline--434677770fe9------------------------------------------)

6 min read

·

Jul 14, 2026

--

Press enter or click to view image in full size

Photo by Florian Wehde on Unsplash

There’s an important distinction between Artificial Intelligence (AI) that just works today and AI that lasts at scale. Many companies optimize hard for the first one without ever asking whether they’re building the second.

Velocity without discipline and strategic direction is a liability, not an asset. The hardest part of building AI at scale isn’t getting a model to work once. It’s building systems that continue to work, scale beyond individual teams and use cases, and improve consistently over time.

Today’s AI systems do more than just predict and optimize. They converse, reason, and increasingly take action. An autonomous system making decisions on a traveler’s behalf creates a very different set of expectations around reliability, governance, and accountability. As AI takes on more of those roles, the principles behind how these systems operate matter more than ever.

At [Expedia Group](https://www.expediagroup.com)™, we have spent years applying AI and machine learning across the traveler journey from personalization, ranking, and recommendations, to fraud prevention, customer support, and, more recently, generative and agentic AI experiences. That depth of experience is what led us to develop a set of machine learning and AI principles to guide how we build, deploy, and evolve AI systems across the company.

The goal is simple: make sure the systems we build create real business value, scale across the company, and operate safely. These principles define how we measure, design, govern, and operate the systems we use.

## **From principles to practice**

Publishing principles is the easy part. The harder and more important work is turning them into operating mechanisms: recommendations, requirements, tooling, and release processes that teams actually use. At Expedia Group, we have started doing this through Agentic Release tollgates: a set of recommended and, in some cases, required checks before launching agentic AI features. These tollgates translate principles like clear ownership, risk-based governance, evaluation, safe rollout, and monitoring into concrete expectations for teams. Some of these recommendations and requirements are already being automated and integrated into the software development life cycle (SDLC). Over time, the goal is for these expectations to become embedded in how we design, evaluate, approve, launch, and monitor AI systems from the start.

## **Outcomes: measuring what actually matters**

The first test for any model at Expedia Group isn’t whether it improves a technical metric. It’s whether it improves a business outcome and, ultimately, the traveler experience.

- Align models to metrics with business impact: Every machine learning effort must tie directly to a key business outcome or traveler experience metric. Technical optimizations are useful midpoints, not end goals.
- Optimize for return on cost: The value a model creates has to justify what it costs to develop, train, and monitor it, plus the operational complexity it adds. Favor solutions that deliver lasting impact relative to what they cost to run.
- Justify complexity against strong baselines: Complexity should be earned, not assumed. Start with a strong baseline: an existing general model, a simple heuristic, an off-the-shelf solution. Reach for specialized models or more complex architectures only when simpler options genuinely can’t meet the bar.
- Require both offline and online evaluation: No model goes to broad deployment on offline validation alone or jumps straight to A/B testing. Every model must perform in both offline and online evaluations. Over time, our offline evaluations should reliably predict what we see online.

## **Design: building systems that scale beyond the teams that build them**

Getting a model to work is one challenge. Making its value extend beyond a single team or use case is the harder one.

- Build on shared foundations; specialize only when justified: Favor shared, platform-wide foundations for core capabilities, data representations, and model building blocks. Specialization should build on those foundations, not spin up isolated stacks, so when the foundation improves, the gains flow across the organization.
- Treat data as a core product: A model’s quality is bounded by the quality of its data. We need to maintain robust pipelines, clear lineage, reproducibility, and reusable features built with documented ownership, clear schemas, and SLAs that other teams can rely on.
- Prioritize generality over local optimization: When two approaches perform similarly, favor the one whose learnings, assets, and operating patterns can be reused across teams, brands, and use cases. We should optimize not just for local performance, but for how quickly improvements can diffuse across the company and compound over time.
- Minimize and sunset manual business rules: Manual rules are sometimes necessary for policy, safety, or compliance, but they should be explicit and reviewed regularly, never silent patches for weak models or a source of permanent maintenance debt.
- Reproducibility and traceability by default: Training data, features, configurations, evaluation results, deployment versions, and key decisions should all be documented and recoverable. That’s what lets you debug a production issue months later and hand off ownership without losing institutional knowledge.

## **Trust: ownership, governance, and operating responsibly at scale**

The bar for deploying AI isn’t just “does it work?” It’s “can we stand behind it?” Trust isn’t something you add at the end; it’s earned over time and maintained across the full lifecycle of every model we ship.

- Assign clear ownership and accountability: Every model needs defined ownership across its lifecycle: a business owner, a product owner, an AI owner, and an operational owner. These don’t need to be four people, but the responsibilities must be explicit. Who’s accountable for outcomes? Who responds if the model drifts? Who answers the incident at 2 a.m.? Without this in place, models become orphaned and problems surface with no one to own them.
- Adhere to standards and governance: AI and machine learning models must use approved platforms and comply with established company standards, release gates, and governance processes. Operating outside these guardrails requires a clear, defined path to remediation or deprecation, rather than an open-ended exception.
- Govern proportionally to risk: The level of review, evaluation rigor, and human oversight should scale with a model’s impact. A customer-facing model that affects pricing or availability for millions of travelers demands a far higher bar than an internal tool used by a small team. For high-impact, safety-sensitive, or highly autonomous systems, human-in-the-loop checkpoints are built in from the start.
- Design for fairness, privacy, and transparency: We build with traveler and partner trust in mind: actively testing for unintended bias, practicing strong data guardrails, and favoring explainability when decisions meaningfully affect users. These are designed from the start, not added on.
- Design for safe rollout, rollback, and control: Deployments are progressive, with rollback paths, fallback mechanisms, and circuit breakers ready before launch. The ability to safely undo a deployment matters as much as the ability to ship it.
- Monitor continuously and adapt: Once live, teams need to actively monitor quality, drift, latency, cost, and business performance and retrain or recalibrate when the data shifts. A team should always be able to explain how its model is performing now, not just how it performed when it launched. For example, we recently introduced algorithm score cards. Updated regularly, these scorecards provide a simple, consistent framework for reviewing how key marketplace algorithms support business goals, perform in practice, and contribute to marketplace health.

These principles do more than define how we build. They define what we’re willing to ship and how we stand behind it. In a world where AI systems are increasingly consequential and make real decisions for real travelers and partners, these standards matter. Applied consistently, they build responsible AI that lasts.

[Learn about life at Expedia Group](https://careers.expediagroup.com/life/)
