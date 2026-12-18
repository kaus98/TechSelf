---
title: "Empty shelves or lost keys? Recall is the bottleneck for parametric factuality"
article: "empty-shelves-or-lost-keys-recall-is-the-bottleneck-for-parametric-factuality-4bec668c.md"
source: "Google Research Blog"
url: "https://research.google/blog/empty-shelves-or-lost-keys-recall-is-the-bottleneck-for-parametric-factuality/"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:09:55+00:00"
---

# Summary: Empty shelves or lost keys? Recall is the bottleneck for parametric factuality

## Summary
The research introduces "knowledge profiling," a framework that distinguishes between whether a Large Language Model (LLM) fails to learn a fact (encoding failure) or fails to retrieve it (recall failure). The study demonstrates that for frontier LLMs like Gemini-3-Pro and GPT-5, the primary bottleneck is recall, as 95–98% of facts are encoded but 26–34% cannot be directly recalled. This indicates that factual errors increasingly stem from poor knowledge utilization rather than absent knowledge, a trend reinforced by scaling, where recall failures remain substantial even in larger models.

## Key points
- Knowledge profiling classifies facts into five states: encoding failure, recall failure, direct recall, recall with thinking, and inference without encoding.
- The framework operationalizes knowledge using three notions: encoding (reproducing a fact in context), knowledge (answering direct/reverse questions), and recall (retrieving encoded facts).
- The benchmark, WikiProfile, contains 2,150 Wikipedia-derived facts, each tested across 10 tasks (encoding, knowledge, recognition).
- For frontier LLMs, 95–98% of facts are encoded, but 26–34% fail direct recall, and 11–12% fail even with thinking.
- Scaling improves encoding significantly, but recall failures persist and become a larger share of remaining errors.
- Recall failures are exacerbated for rare (low-popularity) facts, suggesting the long-tail issue is utilization, not just acquisition.
- The "reversal curse" is identified as a recall problem: models struggle to generate reverse facts (e.g., "What is A?" given "A is B") even if they can recognize them in multiple-choice settings.

## Why it matters
Software engineers and data practitioners building or fine-tuning LLMs should care because this research provides a precise diagnostic tool to determine if model improvements should focus on data scaling (fixing encoding) or inference/post-training methods (fixing recall).
