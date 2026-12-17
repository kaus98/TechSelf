---
title: "Taming the ML Firehose: Scaling Feature Consistency"
article: "taming-the-ml-firehose-scaling-feature-consistency-b694e426.md"
source: "Uber Engineering"
url: "https://www.uber.com/blog/taming-ml-firehose/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:21:00+00:00"
---

# Summary: Taming the ML Firehose: Scaling Feature Consistency

## Summary
Uber addresses training-serving skew and feature inconsistency in large ML systems by implementing a feature logging framework that captures features at inference time. This framework tackles massive scale challenges, handling up to 8 million Queries Per Second (QPS) by selectively logging features, using feature name aliasing, and filtering impressions. The outcome is a canonical source of truth for features, leading to stronger model performance and faster issue remediation.

## Key points
- **Problem:** Inconsistencies arise between online inference (e.g., *en* vs *en-US*) and offline training pipelines (e.g., *jp\_JA* vs *jp-JA*).
- **Solution:** A feature logging framework captures features exactly as consumed during prediction.
- **Scale Challenge (Volume):** Handling hundreds of billions of records per day, requiring multi-petabyte storage (approx. 1.7 PB/day).
- **Scale Challenge (Payload):** Verbose feature names can drive outbound data rates up to 9.3 GiB/second.
- **Optimization 1 (Allow List):** Logging only necessary features reduces payload size by 4–5$\times$.
- **Optimization 2 (Aliasing):** Feature names are mapped to compact integer IDs (enums) during serialization.
- **Optimization 3 (Impression Filtering):** Flink joins prediction data with client events, holding only the minimum required window to reduce storage waste.
- **Flink Tuning:** The system achieved high throughput by profiling operators, deploying 768 parallelism for the join operator, and optimizing state management using RocksDB.

## Why it matters
Software engineers and data practitioners working on high-throughput ML systems (especially recommendation engines) should care because this framework provides a robust, scalable pattern to guarantee feature consistency between training and serving environments.
