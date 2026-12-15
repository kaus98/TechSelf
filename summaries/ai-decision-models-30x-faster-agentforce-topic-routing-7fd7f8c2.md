---
title: "AI Decision Models: 30x Faster Agentforce Topic Routing"
article: "ai-decision-models-30x-faster-agentforce-topic-routing-7fd7f8c2.md"
source: "Salesforce Engineering Blog"
url: "https://engineering.salesforce.com/engineering-ai-decision-models-how-salesforce-slashed-agentforce-routing-latency-by-more-than-30x/"
model: "Gemma-4-E4B"
generated_at: "2026-12-15T10:08:42+00:00"
---

# Summary: AI Decision Models: 30x Faster Agentforce Topic Routing

## Summary
Salesforce developed Koa Decisions, an in-house AI decision model built on HyperClassifier technology, to drastically reduce the latency of AI decision-making. By reformulating classification as an atomic prediction rather than sequential token generation, the model achieved topic-routing latency reduction by over 30x in Agentforce. This specialized approach retains the language understanding of an LLM while delivering the speed of a classifier, making it suitable for critical, low-latency enterprise AI tasks.

## Key points
- Koa Decisions builds upon Salesforce's patented HyperClassifier technology.
- The core architectural change is reformulating classification as an atomic prediction, requiring only one output prediction step (O(1) w.r.t. output sequence length).
- The model leverages key-value (KV) caching to further reduce inference overhead.
- Four techniques were implemented for zero-shot classification: reserving atomic control tokens (up to 500), supervising only the final output position, randomizing label-to-token mappings, and constraining the output space.
- In Agentforce topic routing, latency was reduced from approximately 1.5 seconds to under 50 milliseconds.
- In a separate intent-routing benchmark, the approach achieved 85.5% accuracy with an inference latency of about half a second, which is up to 7.5x faster than frontier LLMs.
- The methodology is model-agnostic and has been applied to Gemma, Mistral, and GPT-OSS families.
- Applications include classification, policy checks, and agent/model routing within enterprise AI workflows.

## Why it matters
Software engineers and data practitioners should care because this architecture allows them to decouple high-intelligence, flexible decision-making from slow generative processes, enabling real-time AI performance across critical business workflows.
