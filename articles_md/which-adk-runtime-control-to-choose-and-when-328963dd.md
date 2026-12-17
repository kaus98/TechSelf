---
title: "Which ADK runtime control to choose and when"
source: "Google Cloud Developers & Practitioners Blog"
source_id: "google-cloud-architecture"
category: "company"
url: "https://cloud.google.com/blog/topics/developers-practitioners/which-adk-runtime-control-to-choose-and-when"
author: "Aniket Agrawal"
published: "2026-12-17"
fetched_at: "2026-12-16T20:30:11+00:00"
tags: []
---

# Which ADK runtime control to choose and when

_Original: https://cloud.google.com/blog/topics/developers-practitioners/which-adk-runtime-control-to-choose-and-when_

![](https://storage.googleapis.com/gweb-cloudblog-publish/images/1_-_Hero_Image_-_Which_ADK_runtime_control.max-2500x2500.jpg)

Agents rarely fail in production because of an issue with the model.

For businesses moving agents from pilot projects every day, retries can create real financial and operational problems. A single malformed tool call can generate unexpected inference bills, delayed responses for other users, or stall a production launch.

Teams building with [Gemini](https://cloud.google.com/gemini) and [Agent Development Kit](https://adk.dev/) (ADK) on Google Cloud can enforce those limits directly in application code instead. In this blog, we’ll share a cheat sheet to match each production failure mode to the right ADK runtime control.

### **Why prompt guardrails might break down in production**

The first time an agent gets stuck in a loop or impacts your context window, it’s tempting to fix it in the system prompt: "Don’t call the same tool more than twice, and keep your answers short." That usually works in testing. Under real workloads, it breaks down for three reasons:

- **The model keeps trying after vague errors.** Give an LLM a vague error message and it will try to be helpful by trying again.
- **The model can’t see the bill.** It has no idea how many input or output tokens a session has already spent, so telling it to "stay under budget" usually doesn’t fix the problem.
- **Context gets more expensive with every turn.** Because the runtime resends your system prompt, tool schemas and earlier tool outputs on every turn, input tokens and latency can pile up fast.

### **Cheat sheet: choosing the right control**

Choosing the right runtime control at the right time can help determine whether you can move agents from supervised pilots into production. Use this cheat sheet to understand your production problem and which ADK runtime control to use (and when not to use it).

| **Production failure** | **ADK runtime control** | **Skip or guard when** |
|---|---|---|
| **Repetitive tool loops** | **Loop circuit breaker****`before_tool_callback`**Hash tool name and sorted arguments in `temp:` state and stop identical repeats on the third call. | Status-polling tools waiting on long jobs; allowlist them with explicit backoff timers instead. |
| **Runaway session spend** | **Session budget cap****`after_model_callback`****`before_model_callback`**Track cumulative session tokens in state and stop the next model call at your ceiling. | Mid-transaction steps that still need cleanup or rollback logic; trigger a graceful handoff first. |
| **Growing multi-turn costs** | **Prefix caching and compaction****`ContextCacheConfig`****`EventsCompactionConfig`**Cache stable prefixes starting on turn two and compact older turns as history grows. | Single-turn calls, short prompts under the model prefix floor, or explicit caching on Gemini 4 (which caches implicitly). |
| **Malformed tool arguments** | **Bounded self-healing retries****`ReflectAndRetryToolPlugin`**Catch tool exceptions, return fix guidance to the model, and cap retries at `max_retries=3`. | Payments, order creation, or write actions without idempotency keys, and 503 network errors that need client backoff. |

**Table 1:** Decision matrix matching production agent failures to deterministic ADK runtime controls.  
**Prefix caching note:**Please read our [Gemini context caching documentation](https://docs.cloud.google.com/gemini/platform/models/capabilities/context-caching) for explicit caching savings information.

### **Putting all four controls together in one agent loop**

In practice, production agents would rarely use one control from the table above. Below, we’ve put together a diagram that shows how all four controls might work together during a single LlmAgent turn.

![](https://storage.googleapis.com/gweb-cloudblog-publish/images/2_-_Inline_Architecture_Diagram_-_ADK_Runt.max-1600x1600.jpg)

Figure 1: Per-step execution loop inside LlmAgent (BaseLlmFlow) showing budget gating, prefix caching, spend tracking, loop breaking, bounded exception retries, and post-invocation event compaction.

### **Get started with ADK agents**

Ultimately, predictable agent cost and reliability come from pairing Gemini's reasoning with deterministic boundaries. To try these patterns in your own projects:

- Point your coding agent to official ADK skills and a reference harness: install [agents-cli](https://github.com/google/agents-cli) (`uvx google-agents-cli setup` or `npx skills add google/agents-cli`), then point it to the [ADK long-horizon harness recipe](https://github.com/google/adk-recipes/tree/main/core/python/long-horizon-harness) (iteration budgets, repeated-failure halts, compaction, and prefix-cache probes).
- Clone the official [ADK recipes repository](https://github.com/google/adk-recipes) or inspect the [ADK cache analysis benchmark](https://github.com/google/adk-python/tree/main/contributing/samples/context_management/cache_analysis) and [ReflectAndRetryToolPlugin sample](https://github.com/google/adk-python/tree/main/contributing/samples/plugins/plugin_reflect_tool_retry) to measure prefix hit ratios and test bounded tool retries.
- Read the ADK documentation for [lifecycle callbacks](https://adk.dev/callbacks/), [context caching](https://adk.dev/context/caching/), [context compaction](https://adk.dev/context/compaction/), and [ReflectAndRetryToolPlugin](https://adk.dev/integrations/reflect-and-retry/).

Posted in
