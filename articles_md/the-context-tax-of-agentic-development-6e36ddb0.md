---
title: "The Context Tax of Agentic Development"
source: "Expedia Group Tech Blog"
source_id: "expedia-group-tech"
category: "company"
url: "https://medium.com/expedia-group-tech/the-context-tax-of-agentic-development-0bb9de03237c?source=rss----38998a53046f---4"
author: "A Talhan"
published: "2026-08-25"
fetched_at: "2026-12-15T06:08:19+00:00"
tags: []
---

# The Context Tax of Agentic Development

_Original: https://medium.com/expedia-group-tech/the-context-tax-of-agentic-development-0bb9de03237c?source=rss----38998a53046f---4_

[Software Engineering](https://medium.com/tag/software-engineering?source=post_page---header_tags--0bb9de03237c------------------------------------------)

[Engineering Management](https://medium.com/tag/engineering-management?source=post_page---header_tags--0bb9de03237c------------------------------------------)

[Agentic Ai](https://medium.com/tag/agentic-ai?source=post_page---header_tags--0bb9de03237c------------------------------------------)

[Teamwork](https://medium.com/tag/teamwork?source=post_page---header_tags--0bb9de03237c------------------------------------------)

[Context Engineering](https://medium.com/tag/context-engineering?source=post_page---header_tags--0bb9de03237c------------------------------------------)

## [Expedia Group Technology — Engineering](https://medium.com/expedia-group-tech/subpage/engineering)

## *Missing context used to slow a team down, with agents in the loop it speeds up the wrong work instead*

[A Talhan](https://medium.com/@amit.talhan?source=post_page---byline--0bb9de03237c------------------------------------------)

8 min read

·

Aug 25, 2026

--

Press enter or click to view image in full size

Photo by Harley-Davidson on Unsplash

When we started using agents more seriously inside the team, the first bottleneck was not code generation —

> It was context coordination.

That sounds like a documentation problem, but it did not feel like one. It felt like a delivery problem. A human engineer who is missing context usually slows down. They ask someone, search through old notes, or wait for the next sync. An agent does not always slow down. It can keep moving and produce work that is technically plausible, well formatted, and aimed at the wrong reality.

That is the agentic velocity trap: unclear context does not just delay work; it can accelerate the wrong work.

Rick Fast recently [wrote](https://medium.com/expedia-group-tech/reimagining-platform-engineering-for-an-agentic-future-03e3f378a190) about the broader [Expedia Group](https://www.expediagroup.com)™ platform shift toward agent-friendly interfaces and operating surfaces. This is the ground-level version from one team: what did we have to change in our own planning loop so humans and agents could work from the same understanding?

## The problem was hidden context

One of the clearest examples came from multi-environment handling in AI Workbench (our web console for machine learning (ML) artifacts and workload management).

From the outside, an AI Workbench URL appeared to represent one backend environment. Under the hood, it was backed by another. A team saw their model in the UI, reasonably assumed it existed in the environment implied by the URL, and then hit “model not found” when downstream jobs queried that expected backend.

Internally, the concrete case was a machine learning scientist team onboarding a model. It appeared in the `.prodA` AI Workbench URL, but that deployment was serving model registry `prodB` data rather than model registry `prodA` data. The platform services were not simply broken. The hidden semantic mapping was because of networking and access nuances.

That distinction matters. A human team lost time because the environment model was tribal knowledge. An agent asked to write onboarding or deployment automation against the same assumptions would not know to pause and ask, "Does this URL actually map to the environment it appears to represent?" It would likely generate confident, tidy, wrong work.

This is the kind of problem that made us rethink what "context" needs to mean in an agentic development cycle. It is not enough for the context to exist somewhere. It has to be explicit enough that people can align on it, and structured enough that agents can use it without inventing missing pieces.

## This is not just more documentation

The obvious push-back is fair: engineers already do not have enough time to write docs.

The difference we are experimenting with is timing and function. Traditional documentation is often archival. It records what happened after the fact so a human can remember or discover it later. The context we need for agentic development has to be written closer to the beginning. It defines the semantic boundary of the work before the team accelerates.  
This comes from the same instinct as Infrastructure-as-Code or Configuration-as-Code: move important intent into declarative files, keep them close to the work, and make them reviewable. We are not claiming the maturity of Terraform-style state, plans, CI enforcement, or drift detection. We are not there. But the instinct is similar.

In our team’s context repository, proposal documents capture the problem, scope, constraints, risks, trade-offs, and decisions. A small `STATUS.yaml` file carries the machine-readable part: current stage, priority, affected services, OKR alignment, target date, Jira, and stage notes. Markdown gives humans a readable narrative. YAML gives agents and scripts a compact routing layer.

For example, our in house Model Monitoring proposal status tells you, without reading the full Product Requirements Document (PRD), that the work is in implementation stage, affects services such as AI Workbench, Workflow Orchestration, Model Registry, and Deployments, aligns to embedded Model Monitoring, targets June 2026, and is tracked under a specific Jira.

That is not a replacement for judgment. It is a shared starting point.  
The payoff is that agents do not start from a vague chat prompt. They can read the same structured context that product, engineering, and architecture review. Repository-level instructions define the rules of the road. Declared [AI skills](https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills) operate on those files to carry context forward, enrich proposals, validate gates, or generate next-stage drafts. The agent becomes less like a magic text box and more like a runner operating inside the same workflow as the team.

**AI skills** deserve a short explanation, because they are what makes any of this repeatable rather than a one-off prompt someone got right on a Tuesday. An [agent skill](https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills) is a folder containing a `SKILL.md` file: YAML frontmatter with a `name` and a `description`, then the procedure itself written in plain markdown.

The `description` does more work than it appears to. An agent loads only the name and description of every installed skill up front, and reads the full body only when it judges the skill relevant to the task at hand. The description is effectively the trigger condition; the body is the procedure. Here is a trimmed skill that checks whether a document is complete enough to build against:

```
---name: check-contextdescription: >-  Verify that a design document states everything needed to build against it.  Use before generating code, tickets, or automation from a document.---# Check Context1. Read the status file beside the document. Note the stage it is in and   the systems the change touches.2. Confirm the previous stage was approved. If it was not, stop and say   which approval is missing.3. For each system listed, confirm the document says what that system is   expected to do. List any that it does not.4. For each environment named, confirm the document states which backend   it maps to. Do not infer the mapping.5. Report what is missing and stop. Do not fill in the gaps yourself.
```

## How it changed the work

The biggest shift was not that agents wrote more code. It was that we put more attention on what happens before code.

Inception became the place to answer: what problem are we solving, for whom, and what is out of scope? PRDs became less like static approval documents and more like structured context for later decisions.

Implementation plans became a way to separate work that needs human judgment from work that is safe to delegate, automate, or parallelize.  
That sounds close to normal product development, and in some ways it is. The difference is the second reader. The document is no longer only for a PM, engineer, or architect. It is also for the agent that will later be asked to summarize trade-offs, identify missing context, generate tickets, draft implementation steps, or review whether the plan still matches the stated goals.

> That changes the quality bar.

A vague “support multiple environments” requirement is hard enough for humans. For agents, it is an invitation to fill in the blanks. A structured proposal that names the confusing environment topology, the affected services, the user friction, the success criteria, and the out-of-scope areas gives both humans and agents a better boundary.

It also changes stakeholder alignment. A product lead or engineering lead does not need to read every page to answer basic state questions. The dashboard and status files show what stage a proposal is in, what services it touches, which OKR it supports, and which epic tracks delivery. The longer documents remain available for the why.

The cross-proposal links are where this starts to feel less like documentation and more like a working context system. Model Monitoring metrics are environment-scoped in our data lake. AI Workbench needs an environment selector so users can view the right monitoring data from the right environment. That dependency is not just in someone’s head; it is captured in proposal context where humans and agents can discover it.

## What happened when we used it

In-house Model Monitoring is the cleanest positive example. The problem was concrete. We had 100s of models on the platform, but only a handful were onboarded to a vendor solution. That left a lot of opportunity on the table without standardized monitoring by default. Teams could build their own bespoke checks, but the platform had no consistent baseline for model health. The first useful agent contribution was not code. It was research compression.

The team already had important context scattered across previous monitoring work, Vendor evaluation notes, lessons from previous iterations of Model Monitoring and vendor experience, internal docs, and tool comparisons. Instead of asking an engineer to manually reassemble all of that from memory, search, and old links, the agent helped pull in the background through the enrichment workflow.

That enrichment saved hours of manual research but more importantly, it changed the shape of the discussion. The PRD records a comparison of nine alternatives across drift detection, data quality, evaluation, explainability, scalability, integration, and cost. It also captures licensing risks that matter in a platform setting: Deepchecks carried an AGPL 3.0 risk, while Seldon Alibi Detect used a BSL 1.1 license that would require care for production use.

Those details did not remove human judgment. They made the judgment easier to exercise.

Engineers and leads could spend more time deciding what mattered: time to market, reuse of existing vendor patterns, avoiding previous operational failure modes, data lake as the metrics store, and AI Workbench as the visualization surface. The agent helped surface and organize the terrain.

Humans still owned the decision.

The status layer then made the work legible beyond the immediate authors. A reader could see that Model Monitoring was P1, tied to the embedded monitoring OKR, linked to its delivery epic, and touching multiple services. That is the alignment benefit. The two hours saved is useful, but the repeatable pattern matters more: every proposal has a research phase and an alignment phase. Structured context makes both easier to reuse.

## What is still hard: context drift

Context drift is what happens when the shared context was once correct, but reality moves on. If a decision happens in Slack, Zoom, or a hallway conversation and the proposal never changes, the agent is immediately behind. It will continue to reason from the stale file. The output may look clean, but it targets an older version of the team’s understanding.

This is where the model is still immature. We have conventions, templates, status files, and skills. We do not yet have perfect drift detection. We do not have a reliable way to fail a build because a hallway decision was never committed to the context. The current answer is discipline, lightweight rituals, and making the cost visible.

Too much structure becomes bureaucracy. Too little structure becomes noisy agent output. The balance we are trying to find is the smallest amount of context that keeps humans aligned and agents pointed at the right problem.

## Start with one workflow

> The context repository is not the product. The habit is.

For another team starting this journey, I would not begin with a full operating model. Pick one workflow where agents already help, or already create noise. Move the important context for that workflow close to the work. Make it structured enough to review, reuse, and carry forward.  
Then treat context freshness as part of delivery, not a documentation chore after delivery.

In an agentic development loop, the limiting factor is not always how fast code can be generated. Often, it is how clearly the team can express what should be generated, why it matters, and what must not be lost along the way.

[Learn about life at Expedia Group](https://careers.expediagroup.com/life/)
