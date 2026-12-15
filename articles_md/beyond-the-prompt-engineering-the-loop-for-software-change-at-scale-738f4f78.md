---
title: "Beyond the Prompt: Engineering the Loop for Software Change at Scale"
source: "Expedia Group Tech Blog"
source_id: "expedia-group-tech"
category: "company"
url: "https://medium.com/expedia-group-tech/beyond-the-prompt-engineering-the-loop-for-software-change-at-scale-9ac26e3b2706?source=rss----38998a53046f---4"
author: "Karthik Bedre"
published: "2026-10-27"
fetched_at: "2026-12-15T06:06:05+00:00"
tags: []
---

# Beyond the Prompt: Engineering the Loop for Software Change at Scale

_Original: https://medium.com/expedia-group-tech/beyond-the-prompt-engineering-the-loop-for-software-change-at-scale-9ac26e3b2706?source=rss----38998a53046f---4_

[IOS Development](https://medium.com/tag/ios-development?source=post_page---header_tags--9ac26e3b2706------------------------------------------)

[Developer Productivity](https://medium.com/tag/developer-productivity?source=post_page---header_tags--9ac26e3b2706------------------------------------------)

[Artificial Intelligence](https://medium.com/tag/artificial-intelligence?source=post_page---header_tags--9ac26e3b2706------------------------------------------)

[Software Engineering](https://medium.com/tag/software-engineering?source=post_page---header_tags--9ac26e3b2706------------------------------------------)

[LLM](https://medium.com/tag/llm?source=post_page---header_tags--9ac26e3b2706------------------------------------------)

## [Expedia Group Technology — Engineering](https://medium.com/expedia-group-tech/subpage/engineering)

## How Expedia Group compressed an estimated two years of iOS modularization into about three months while shipping weekly

[Karthik Bedre](https://medium.com/@karthikbedre?source=post_page---byline--9ac26e3b2706------------------------------------------)

10 min read

·

Oct 27, 2026

--

Press enter or click to view image in full size

Photo by Queensland, Australia on Unsplash

The first wave of coding assistants trained us to think in prompts: describe a task, generate code, review the result.

Reusable skills made that interaction more repeatable. They packaged instructions, conventions, and tools so an agent could perform a familiar task more consistently.

The hard part of large-scale engineering sits between code changes: hidden dependencies, incomplete context, build failures, test regressions, architectural decisions, ownership boundaries, and a codebase that keeps moving while the work is underway.

Generating a change is only the first step. The system still has to carry progress across hours of execution, repeated failures, changing state, and human decision points.

For that, we need a **Loop**.

> A prompt provides direction. A skill packages reusable capability. A sub-agent provides bounded execution and context isolation. The **Loop** is the operating model.

At [Expedia Group](https://www.expediagroup.com/)™, that distinction became the foundation for a major modularization program inside our Shared iOS Components Stack. Work initially estimated at roughly two years was completed in about three months. We did it without a code freeze, and our Monday release cadence stayed intact.

In one complex-domain migration, the loop ran autonomously for more than eight hours before requesting its first human architectural decision.

We got there by treating coding agents as one component of a deliberately engineered system.

Three engineering north stars shaped the program:

- Prepare workspaces for the agentic era: create smaller, faster, isolated workspaces with clear ownership and dependency boundaries that can compile independently
- Shorten every feedback loop: let developers and CI build and test the smallest meaningful piece
- Improve developer flow: turn faster build cycles into less coding time, less waiting, and faster delivery

## The goal: transform the architecture without stopping delivery

An important distinction: our iOS repository is a monorepo, but it is not a monolith. It uses a layered, modular, white-label architecture designed for delivery at scale. Its shared foundation supports more than ten Expedia Group brands, with many domain teams contributing concurrently.

This program focused on one of its largest and most interconnected surfaces: the Shared iOS Components Stack. Teams build domain-specific experience components and logic here, then compose them into screens and end-to-end flows across brands. The stack is large, heavily reused, and always changing.

In this context, a domain is a group of packages that exposes multiple related components and experiences.

The target for each domain was explicit:

- Build, run, and test in a focused domain component workspace app
- Depend only on what the domain requires
- Expose clean protocol-based seams to its consumers
- Remain composable across existing screens, flows, and brands

Before the migration, domain folders lived behind one Shared Components Stack package boundary. Direct cross-domain imports were easy, but focused compilation, testing, and automated reasoning were harder. The stack had a focused all-component app for component validation, but it still compiled every domain.

The target state gave each domain an implementation package and a small API package for protocols, state, and dependency-injection entry points. Application packages could consume both. Domains could depend on one another through API packages, breaking compile-time cycles while keeping implementations decoupled.

Each domain team could instead compile and run a focused domain component workspace app containing only its components and required dependencies. That made component validation much faster locally and in CI.

Press enter or click to view image in full size

One domain at a time, with the legacy workspace kept green

The migration contract mattered as much as the end state. There could be no code freeze, Monday releases had to continue, and product work could not stop.

This involved much more than moving files. Each migration had to expose implicit dependencies, restructure implementation code, update generated-code infrastructure, and prove compatibility at progressively wider boundaries.

Before this approach, a medium-to-complex domain could require approximately four months of incremental work. Faster typing by an engineer or an agent addressed only a small part of the problem. The end-to-end flow of work needed a redesign.

## Find the loop before designing the automation

“Modularize this domain” is a goal, not an executable plan.

We began by studying successful migrations and identifying the sequence experienced engineers repeated. Beneath the domain-specific details was a stable control loop:

**Analyze → Decide → Act → Verify → Memory → Route → Repeat**

- Analyze: collect facts about the domain, its size, complexity, dependencies, consumers, tests, and generated code
- Decide: select the next transformation using known patterns or fresh reasoning
- Act: change package structure, seams, sources, dependencies, and generated-code configuration
- Verify: compile and test at progressively wider boundaries
- Memory: record failure signatures and successful resolutions
- Route: continue automatically, invoke reasoning, or request a human architectural decision
- Repeat: use the new verified state as the starting point for the next cycle

Press enter or click to view image in full size

The loop provides motion. The state machine provides control.

This loop became the design center for the system. Scripts, agent skills, orchestration, builds, tests, memory, and human review all existed to serve one or more stages of it.

We stopped asking how to write a better modularization prompt. Instead, we asked how to build a system that could keep modularizing safely after the initial prompt had disappeared from view.

## Design the system around the loop

At repository scale, sending every operation through a model would have been slow, expensive, and unnecessarily variable. We separated deterministic work from judgment and connected the two through a purpose-built Model Context Protocol (MCP) server.

Press enter or click to view image in full size

C1: the Main Agent defines the loop semantics; the MCP manages state and deterministic execution

### Set the modularization goal before the loop starts

For each domain, the Orchestrator Entry Skill set a bounded goal:

- The target domain and desired package and API seams
- The infrastructure transformations the workflow could perform
- The ordered build and test boundaries required for completion
- The cross-domain decisions that required human architectural direction

The Main Agent could choose how to reach the next verified state, but it could not redefine the target architecture or bypass a verification gate.

### Analyze with deterministic tooling

Through the Modularization MCP, deterministic scripts inventoried the repository, mapped dependencies in both directions, measured complexity, and ranked migration order. The analyzer worked at the domain or portfolio level and wrote a structured findings document. No model reasoning was needed, and the agent did not have to rediscover the repository on every turn.

### Execute through the Modularization MCP

The Orchestrator Entry Skill accepted the modularization request, established guardrails, and configured the Main Agent. The Main Agent defined the loop’s semantics and made decisions from the structured plan and MCP state, including when to continue or exit.

Guided by the analyzer-driven plan, the Modularization MCP checked and persisted state, managed tasks and completeness, created package infrastructure and protocol seams, moved sources, updated dependencies and code generation, and drove compilation and testing. After each build, it queried Xcode’s index for precise symbols and references instead of using broad text searches.

The index gave the Main Agent smaller, more accurate context when reasoning was required. The skill made the workflow discoverable, the MCP made it durable and token-aware, and the Main Agent’s loop provided autonomy.

### Verify against executable truth

Build and test evidence, rather than the Main Agent’s judgment alone, determined completion.

Completion came from a hierarchy of builds and tests:

1. Build the focused domain component workspace app with only that domain and its dependencies.
2. Run the domain’s tests until they pass.
3. Compile and test the legacy workspace against the domain’s new public seams.
4. Wire the modularized domain into the main application.
5. Build and test the shippable application.
6. Prepare the complete change for review as one coherent pull request.

Each green boundary expanded the part of the system we knew was safe. Each failure returned control to the loop.

Builds and tests provided feedback throughout the workflow. Their results supplied the evidence the Main Agent used to choose the next state.

Press enter or click to view image in full size

C2A: the primary path advances only when executable evidence is green

### Use memory before reasoning again

When a build failed, the Main Agent classified the error while the MCP checked persistent memory for a matching pattern. If an earlier domain had produced the same failure, the MCP applied the recorded resolution and compiled again.

Only unfamiliar failures required fresh reasoning. The Main Agent examined the dependency and ranked possible resolutions by architectural fit and blast radius. It selected the best option and returned the workflow to verification.

Memory made later migrations cheaper. Each verified fix became available to later runs, which reduced cost and uncertainty as the work moved across domains.

Press enter or click to view image in full size

C2B: every failure route returns to build and test with state preserved

### Treat token cost as a system constraint

Efficiency was part of the architecture. We reduced unnecessary model work in five ways:

- The MCP handled deterministic analysis, infrastructure changes, compilation, and testing.
- Structured findings and Xcode index lookups supplied precise facts and symbols without broad repository searches.
- Focused domain workspaces bounded both source context and build feedback.
- Memory reused verified fixes before requesting new reasoning.
- Main Agent routing reserved deeper reasoning and human attention for genuinely new or high-impact decisions.

We did not optimize for the fewest possible model calls. We optimized for the least expensive safe path to the next verified state.

## Put humans at decision boundaries, not inside every step

Human involvement remained essential, but its placement changed.

Engineers no longer needed to supervise routine file movement, known build errors, or repeated compile-and-test cycles. The Main Agent routed work to a person only when it discovered a consequential architectural fork. One example was a deep cross-domain dependency with several credible resolutions and a large potential blast radius.

At that point, the workflow paused with evidence: the dependency path, the affected domains, the failure, and ranked options. An engineer provided architectural direction, and the Main Agent resumed from the state preserved by the MCP.

One especially large and complex domain ran through the workflow for more than eight hours before requiring its first human decision.

> Useful autonomy keeps work moving safely within clear decision boundaries. It is measured by how far the system can progress between decisions that genuinely require human judgment.

## The outcome: months became days

The results moved together across program delivery, domain delivery, build feedback, CI, and developer flow.

Press enter or click to view image in full size

The program improved delivery speed without pausing weekly releases

A medium-to-complex domain moved from about four months to under three days. Focused domain builds fell from about 15 to 2 minutes, while CI build and test time fell from 45 to 11 minutes. P75 cycle time moved from about 5 to 2 days, and P75 coding time from about 4 to 1 day.

The architecture changed as well:

- Domains became independently executable and testable.
- Dependency boundaries became enforced by builds rather than described only in documents.
- The continuous integration system could perform more selective work.
- Smaller build and test surfaces improved reliability and developer feedback.
- Product development and weekly releases continued throughout the transformation.

The migration finished faster, and it left behind a more modular architecture.

## Why the loop scales where prompts do not

Prompts are temporary. They depend on the context available at one moment.

Skills last longer and usually describe how to perform a task. State management, verification, recovery, memory, cost controls, and escalation boundaries sit outside them.

A production engineering loop brings those pieces together.

It scales because it has:

- State: it knows what has completed, what failed, and what must happen next
- Evidence: builds, tests, and dependency analysis determine progress
- Memory: successful resolutions become reusable operational knowledge
- Economics: deterministic programs perform deterministic work, reserving model reasoning for ambiguity
- Boundaries: rules define what may proceed automatically and what requires human judgment
- Recovery: failure is an expected input to the next iteration, not the end of the run

This changes the model’s role. The Main Agent does not simply receive a task and generate a change. It defines and follows explicit loop semantics, while the MCP supplies durable state, deterministic execution, and evidence. Reasoning is applied only where it has the highest value.

## Lessons for organizations operating at scale

Six principles from this work apply beyond modularization or mobile development:

1. Start with the human success pattern. Before automating, understand how experts recognize completion, including the evidence, exceptions, and escalation points.
2. Make success executable. Compilation, tests, dependency rules, and generated artifacts give the loop a machine-verifiable definition of done.
3. Separate certainty from ambiguity. Put inventory, graph traversal, validation, and pattern matching in deterministic tools. Reserve model reasoning for multiple plausible solutions.
4. Design memory as part of the product. Chat history is not operational memory. Persist failure signatures, resolutions, context, and verification outcomes in a form the next run can query.
5. Engineer the escalation path. Trigger human involvement when a decision requires authority. Supply the evidence and preserve the state needed to resume.
6. Optimize the whole system. Model speed is only one variable. At organizational scale, optimize elapsed time, token consumption, human attention, recovery cost, release safety, and architectural quality together.

## The next era is about stateful loops

Prompts provide direction. Skills package capability. Sub-agents provide bounded execution. Autonomy becomes reliable when the Main Agent defines explicit loop semantics and the MCP preserves the state needed to run the loop.

The loop provides motion. The state machine provides control. The MCP tracks progress and preserves memory. The Main Agent uses that evidence to repeat, advance, route, or escalate.

Once that architecture is explicit, a coding agent can serve as both controller and reasoning component inside a larger engineering system. The system can run for hours, improve across projects, and make progress while engineers retain control of architectural decisions.

The question for engineering organizations is no longer, “What prompt should we write?”

It is, “What stateful loop should we engineer?”

[Learn about life at Expedia Group](https://careers.expediagroup.com/life/)
