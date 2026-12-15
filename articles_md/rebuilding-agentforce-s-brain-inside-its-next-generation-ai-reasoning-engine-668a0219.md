---
title: "Rebuilding Agentforce's Brain: Inside Its Next-Generation AI Reasoning Engine"
source: "Salesforce Engineering Blog"
source_id: "salesforce-engineering-blog"
category: "company"
url: "https://engineering.salesforce.com/rebuilding-the-brain-of-agentforce-inside-its-next-generation-ai-reasoning-engine/"
author: "Deepak Tundagura"
published: "2026-12-14"
fetched_at: "2026-12-15T05:13:04+00:00"
tags: []
---

# Rebuilding Agentforce's Brain: Inside Its Next-Generation AI Reasoning Engine

_Original: https://engineering.salesforce.com/rebuilding-the-brain-of-agentforce-inside-its-next-generation-ai-reasoning-engine/_

In our Engineering Energizers Q&A series, we highlight the engineering minds driving innovation across Salesforce. Today, we spotlight Deepak Tundagura, Vice President of Engineering at Salesforce. Deepak leads the team that faced a formidable challenge: replace three fundamentally different AI reasoning engines without breaking the production [Agentforce](https://engineering.salesforce.com/how-agentforce-converts-llm-responses-into-structured-ui-for-ai-agents-across-4m-sessions/) agents they powered. Unifying these foundational different engines required honoring a vast ecosystem of legacy behaviors and fine-tuned capabilities, while charting a bold new path forward to pioneer seamless, real-time intelligence across both voice and text.

Explore how Deepak’s team preserved backward compatibility while unifying three reasoning engines, enforced deterministic execution within nondeterministic LLM workflows, and overcame the latency and interruption challenges of near-real-time voice AI.

##### **What was your team’s mission in unifying AI reasoning engines without disrupting production Agentforce agents?**

Identical agent instructions could produce different behavior depending on which AI reasoning engine executed them. We had separate reasoning engines for text and voice, while some partners developed their own. Engineering improvements had to be implemented and maintained across multiple code sources, and the lack of native asynchronous support prevented us from introducing capabilities such as long-running tasks and agent-to-agent interactions.

Our mission was to enable customers to build Agentforce agents once and deploy it anywhere: voice, web, SMS, WhatsApp, or other messaging channels. However, we could not simply replace the existing reasoning engines and ask customers to rebuild their agents. We had to [eliminate architectural fragmentation](https://engineering.salesforce.com/inside-unified-planner-the-ai-brain-behind-agentforce/) while preserving the functionality customers depended on.

We wanted reliability, performance, and execution control to become properties of the platform rather than individual channels. Achieving that meant fundamentally changing how enterprise AI agents reasoned without disrupting their existing production behavior.

##### **What architectural challenges did you overcome in building a unified AI reasoning engine?**

Something as seemingly minor as introducing a new message type could break compatibility with older clients that did not recognize it. While the original [Atlas Reasoning Engine](https://engineering.salesforce.com/inside-the-brain-of-agentforce-revealing-the-atlas-reasoning-engine/) demonstrated the potential of System 2 reasoning, productionizing came with additional challenges of accommodating traffic bursts, stringent latency requirements, and existing enterprise integration contracts.

We built a reusable graph engine with a plugin model that enabled teams to contribute custom reasoning capabilities without maintaining independent engines. Three architectural principles guided that approach:

- Modular reasoning: Teams can introduce custom reasoning nodes, tools, and request processors without forking the engine.
- **Standardized AI observability**: OpenTelemetry normalizes how components emit telemetry, enabling consistent monitoring across reasoning implementations.
- Shared execution infrastructure: Improvements to reasoning, performance, and reliability benefit multiple agent implementations rather than individual channels.

![](https://engineering.salesforce.com/wp-content/uploads/2026/12/image-ddba043c.jpeg?w=1024)

*Architecture of the graph-based Agentforce Reasoning Engine showing API, Orchestration, and OTel integration.*

This [graph-based AI orchestration architecture](https://engineering.salesforce.com/how-deterministic-controls-turn-ai-output-into-reliable-prompt-templates/) also gave us the flexibility to address requirements discovered during productionization. AgentScript, for example, emerged when we encountered scenarios requiring deterministic execution. Extending the shared Agentforce runtime enabled us to introduce explicit business logic alongside LLM-based reasoning without creating another engine.

##### **How did you preserve AI agent backward compatibility when rebuilding the reasoning engine in Python?**

Every previously resolved customer edge case represented a potential regression. Hundreds of engineering work items documented features and fixes implemented in our legacy Java reasoning engine. Rebuilding it in Python meant potentially reintroducing problems we had already solved, regardless of the new architecture’s reasoning capabilities.

We manually audited those work items and established five layers of validation:

- Behavior-driven development (BDD) testing: We expanded test coverage approximately five to tenfold, ran tests against both engines, and required a 100% pass rate before migration.
- LLM prompt alignment: We synchronized core system instructions before unifying the engines, retaining channel-specific instructions where necessary to isolate behavioral changes from architectural ones.
- API and event compatibility: We preserved existing Agent APIs and validated parity across billing, analytics, and observability events.
- AI reasoning evaluations: We compared reasoning performance across implementations, evaluating false positives and false negatives to identify improvements and detect regressions.
- Continuous integration testing: We ran automated tests against new builds, hourly, and nightly to detect functional and performance regressions.

We did not stop at code completion. We spent an additional two to three months addressing issues uncovered through extensive testing. During staged migration, in-flight sessions remained on their existing reasoning engine, while upgrade tooling enabled customers to convert, validate, and deploy their Agentforce agents.

As adoption increased, weekly sessions on the unified reasoning engine more than doubled, while weekly action execution grew several-fold. Backward compatibility was not simply a migration requirement; it was a product capability we had to continuously validate.

##### **How did you enforce deterministic AI agent execution and security within nondeterministic LLM workflows?**

An agent cannot unpredictably decide whether a user needs to authenticate before executing a sensitive business action. Similarly, an approved external tool could subsequently change, exposing capabilities an administrator never authorized. We needed to enforce critical AI agent security and execution boundaries independently of LLM reasoning.

We introduced [Agent Script](https://engineering.salesforce.com/agentforces-agentscript-building-deterministic-control-for-enterprise-ai-workflows/) to give developers deterministic control within Agentforce workflows. Conditions, required actions, and pre or post-reasoning steps can execute independently of the LLM. For authentication, the runtime examines system state and enforces the required steps without consulting the model.

Our graph architecture also enables specialized models to handle narrowly defined tasks, such as using a System-1 [Hyperclassifier Models](https://engineering.salesforce.com/solving-real-time-ai-classification-for-agentforce-how-single-token-prediction-delivers-30x-faster-agent-responses/) to classify user intent. Developers can combine deterministic orchestration with model-based reasoning rather than delegate every decision to an LLM.

External tool integration presented another security challenge. We built a Model Context Protocol (MCP) proof of concept within days, but production-ready support took several months. We established MCP security controls at two stages:

- Design time: Administrators review and approve individual MCP tools before incorporating them into an agent.
- Runtime: The reasoning engine compares tool schema signatures against approved versions to detect unauthorized changes.

These controls follow privacy-by-design and deny-by-default principles, enabling developers to leverage LLM intelligence while retaining control over critical business rules and security decisions.

##### **How did you overcome voice AI latency challenges within a unified reasoning engine?**

Anything above 300ms pause can feel long during a phone conversation. If every greeting traversed the full reasoning workflow, voice AI agents could struggle to sustain natural conversations. We had to overcome that latency challenge without reverting to separate reasoning engines for voice and text.

Surface-aware configuration enables the same Agentforce agent to generate rich-text responses for web interactions and concise, conversational responses for voice. To accelerate conversational responses, we introduced parallel reasoning during pre-orchestration:

- Incoming requests go simultaneously to a specialized small-talk reasoner and the primary reasoning engine.
- An LLM judge evaluates whether the small-talk response adequately addresses the user’s input.
- If the response is sufficient, the system returns it and cancels the primary reasoning request.

We also reduced latency through parallel action execution, caching, and [specialized classifiers](https://engineering.salesforce.com/engineering-ai-decision-models-how-salesforce-slashed-agentforce-routing-latency-by-more-than-30x/). Execution tracing helped us identify where the system was spending time.

We are building context prefetching to further reduce AI agent response latency. When customers ask about an order, for example, the system could retrieve recent orders while requesting the order number. If the relevant information is already available when customers respond, the agent can eliminate an additional API call.

Although voice helped drive these architectural improvements, the shared reasoning framework enables text-based agents to benefit from them as well.

##### **How did you prevent AI agent interruptions from corrupting context or disrupting execution?**

When callers interrupt an agent halfway through a response, subsequent reasoning could rely on information they never heard. Text presents a different challenge: new instructions can arrive while agents are still executing previous requests, forcing the runtime to determine which instructions take precedence without losing conversational context.

For voice, the telephony layer stops playback when callers interrupt and informs the reasoning engine exactly what was communicated. Subsequent reasoning builds on what callers actually heard rather than the complete response originally generated.

We extended [AI agent interruption handling](https://engineering.salesforce.com/embracing-ai-how-writing-less-code-accelerated-engineering-by-10x/) to text through a locking mechanism and lightweight judge that determines whether incoming messages should:

- Cancel the current execution.
- Be ignored while existing execution continues.
- Wait until the current execution completes.

We also introduced cancellation hooks within reasoning nodes so ongoing work can stop cleanly rather than being abruptly terminated mid-action. Instead of addressing individual interruption-related bugs, we redesigned the underlying component.

Supporting natural interactions across Agentforce channels required us to rethink interruptions. They were not simply a conversational challenge but an execution orchestration problem involving concurrent requests, cancellation, and context preservation.

##### **How are you overcoming storage, context, and failure recovery challenges to support long-running autonomous AI agents?**

Our existing reasoning architecture retained sessions for only two to three days. Agents pursuing objectives for weeks could exhaust LLM context windows, encounter changes that invalidate their execution plans, or experience failures that force them to restart days of work. Supporting long-running autonomous AI agents requires fundamentally rethinking how we store state, manage context, and recover execution.

We are extending the Agentforce reasoning architecture across five areas:

- Durable state management: Archive session information to durable storage before expiration and restore it when execution resumes.
- **AI agent memory and context management**: Develop short-term and long-term memory, explore memory compaction, and select relevant context from extensive conversation histories.
- Asynchronous execution: Model graph execution using durable workflow technology to support long-running actions, scheduled tasks, event-driven execution, and pause-and-resume capabilities.
- Autonomous goal execution: Support plan-act-evaluate loops that enable agents to assess progress, incorporate new information, and adjust execution within established guardrails and budgets.
- Checkpointing and failure recovery: Capture periodic execution snapshots so interrupted workflows can resume from an established checkpoint rather than restart.

Consider an agent working to update an appointment that someone cancels through another workflow. The reasoning engine needs to receive that information, interrupt ongoing work, and adjust its execution accordingly.

Longer execution horizons also introduce challenges around spending limits, observability, and human checkpoints. The challenge is no longer simply getting an agent to reason correctly in the moment. It is enabling that agent to continue reasoning, acting, and adapting as the world around it changes.

##### **Learn more**

- Stay connected — join our Talent Community!
- Check out our Technology and Product teams to learn how you can get involved.
