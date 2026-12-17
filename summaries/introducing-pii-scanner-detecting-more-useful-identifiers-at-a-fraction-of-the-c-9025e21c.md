---
title: "Introducing PII Scanner: Detecting More Useful Identifiers at a Fraction of the Cost"
article: "introducing-pii-scanner-detecting-more-useful-identifiers-at-a-fraction-of-the-c-9025e21c.md"
source: "Cisco Blogs"
url: "https://blogs.cisco.com/ai/introducing-pii-scanner-detecting-more-useful-identifiers-at-a-fraction-of-the-cost"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:39:18+00:00"
---

# Summary: Introducing PII Scanner: Detecting More Useful Identifiers at a Fraction of the Cost

## Summary
Cisco has released PII Scanner, a small, open-weights model for detecting personal identifiers in text, which addresses shortcomings in existing, often larger and more complex, models. The model is built upon broad, explicit "constitutions" for 12 identifier categories and trained on a 1.12 million example dataset derived from over 70 public sources. PII Scanner demonstrated superior performance, achieving the highest recall in 11 of 14 comparisons against commercial detectors while being significantly more efficient, offering 2–10× throughput and 94–97% less GPU memory usage.

## Key points
- The model is a 141M-parameter multilingual encoder that detects categories and extracts spans in a single pass.
- Detection criteria are defined by explicit, international, and multilingual "constitutions" for 12 identifier categories.
- Training involved combining over 70 diverse public datasets into a 1.12 million example set, incorporating synthetic and benign data.
- When tested against three commercial detectors (NVIDIA GLiNER-PII, Fastino GLiNER2-PII, OpenAI Privacy Filter) at a 0.1% FPR budget, PII Scanner achieved the highest recall in 11 of 14 comparisons.
- Key performance gains include detecting additional contextually supported identifiers and coverage of IP addresses within URLs (on Nemotron-PII).
- Efficiency metrics show PII Scanner achieves 2–10× the throughput and uses 94–97% less GPU memory compared to competitors.
- The model is available on Hugging Face under the Apache 2.0 license, along with example constitutions and training data.

## Why it matters
Software engineers and data practitioners should care because PII Scanner offers a highly accurate and resource-efficient solution for building production-grade privacy guardrails, allowing for large-scale traffic screening as a lightweight prefilter.
