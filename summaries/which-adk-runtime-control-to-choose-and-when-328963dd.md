---
title: "Which ADK runtime control to choose and when"
article: "which-adk-runtime-control-to-choose-and-when-328963dd.md"
source: "Google Cloud Developers & Practitioners Blog"
url: "https://cloud.google.com/blog/topics/developers-practitioners/which-adk-runtime-control-to-choose-and-when"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:53:14+00:00"
---

# Summary: Which ADK runtime control to choose and when

## Summary
Agents in production can face various failures beyond model issues, such as infinite loops, runaway costs, growing context size, and malformed tool calls. The Agent Development Kit (ADK) provides specific runtime controls to handle these problems deterministically. By implementing these controls—like the Loop circuit breaker or Session budget cap—teams can move agents from pilot to production reliably. These controls ensure predictable cost and operational stability during agent execution.

## Key points
- **Repetitive tool loops** are managed using the **Loop circuit breaker** (`before_tool_callback`), stopping identical repeats on the third call.
- **Runaway session spend** is controlled by the **Session budget cap** (`after_model_callback` and `before_model_callback`), halting the next model call at a defined token ceiling.
- **Growing multi-turn costs** are addressed via **Prefix caching and compaction** (`ContextCacheConfig` and `EventsCompactionConfig`) to manage history size.
- **Malformed tool arguments** are handled by **Bounded self-healing retries** (`ReflectAndRetryToolPlugin`), capping retries at `max_retries=3` after receiving fix guidance.
- These controls can be combined in a single LlmAgent turn, as shown in the execution loop diagram.
- Teams should use these controls to pair Gemini's reasoning with deterministic boundaries for reliability.

## Why it matters
Software engineers and data practitioners building production agents should care because these controls allow them to move agents from unstable pilots into reliable production environments by preemptively managing common failure modes.
