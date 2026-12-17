---
title: "Making Every Core Count: In Pursuit Of Faster Apache Spark Jobs at Uber"
article: "making-every-core-count-in-pursuit-of-faster-apache-spark-jobs-at-uber-6bbf4a58.md"
source: "Uber Engineering"
url: "https://www.uber.com/blog/uber-benchmarking-quanton/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:48:07+00:00"
---

# Summary: Making Every Core Count: In Pursuit Of Faster Apache Spark Jobs at Uber

## Summary
Uber, running one of the industry's largest Apache Spark fleets, focused on efficiency improvements, first by adopting Apache Gluten and Velox to offload SQL operators to a native vectorized engine, achieving up to 79% average runtime improvement and 98% cost reduction on critical workloads. Subsequently, they benchmarked Onehouse Quanton as a storage-aware engine, observing significant write-path speedups. On a 60-billion-record insert-heavy table, Quanton delivered a 5.5× median write-round speedup, and this relative speedup increased to 8.5× when scaling down to 141 vCPUs.

## Key points
- Uber's Spark fleet handles over 100 PB of data read/written daily across more than 59,000 unique fingerprints.
- Gluten/Velox offloads JVM-based SQL execution to native engines like Velox, enabling SIMD capabilities.
- Gluten/Velox provided an average runtime improvement of ~3.4× on TPC-DS benchmarks and up to 79% average runtime improvement in production.
- Quanton was benchmarked for storage-aware optimization, focusing on the write path for Hudi tables.
- On a 60-billion-record insert-heavy table, Quanton showed a 5.5× median write-round speedup over OSS Spark.
- When scaling down to 141 vCPUs on the fact table, Quanton's relative speedup increased to 8.5× compared to OSS Spark.
- Production readiness for Gluten/Velox included implementing fallbacks, adding encryption support, and supporting various operators/functions.

## Why it matters
Software engineers and data practitioners working with large-scale Spark workloads should care because these optimizations demonstrate tangible, high-impact ways to reduce compute costs and accelerate job execution times across ingestion and ETL pipelines.
