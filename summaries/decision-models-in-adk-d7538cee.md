---
title: "Decision models in ADK"
article: "decision-models-in-adk-d7538cee.md"
source: "Google Cloud Developers & Practitioners Blog"
url: "https://cloud.google.com/blog/topics/developers-practitioners/decision-models-in-adk"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:54:06+00:00"
---

# Summary: Decision models in ADK

## Summary
The Agent Development Kit (ADK) introduces a model-agnostic classifier API that allows agents to make fast, low-cost decisions without invoking full Large Language Model (LLM) calls. Decision models score a fixed set of answers in a single forward pass, typically taking a couple hundred milliseconds. Benchmarks show that Gemini Decision 1 achieves 99.4% accuracy with a median latency of 205ms, making it significantly faster (14–35x) than several LLM counterparts. This allows for rapid decision-making in agent workflows, such as routing or gating tool calls.

## Key points
- The classifier API is model-agnostic, allowing use with Gemini Decision 1, GPT-6 Luna, Jev, or LLMs like Gemini 4 Hydrogen.
- Decision models score fixed answers in one forward pass, returning calibrated probabilities for each option.
- Three question types are supported: `Choice` (which label), `Binary` (true/false probability), and `Score` (expected level probability).
- The `ClassifierNode` class routes workflows based on a `Choice` or `Binary` question's answer.
- Using `ClassifierNode` provides safety by ensuring the route is always a valid label and ADK checks the graph structure beforehand.
- Decision models are ideal for gating risky tool calls, where a classifier function decides whether to run the call immediately or wait for approval.
- Gemini Decision 1 achieved 99.4% accuracy with a median latency of 205ms, costing $0.027 per 1k calls.
- The API is available in ADK Python v2.16.0 within the `google.adk.labs.classifiers` module.

## Why it matters
Software engineers and data practitioners building agents should care because this API enables them to drastically improve agent performance and cost efficiency by offloading simple, frequent decisions from expensive LLM calls.
