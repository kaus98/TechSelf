---
title: "Structured Streaming: A Declarative API for Real-Time Applications in Apache Spark"
article: "structured-streaming-a-declarative-api-for-real-time-applications-in-apache-spar-f0bee906.md"
source: "Data Warehousing & Data Engineering Papers"
url: "https://people.eecs.berkeley.edu/~matei/papers/2018/sigmod_structured_streaming.pdf"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:40:14+00:00"
---

# Summary: Structured Streaming: A Declarative API for Real-Time Applications in Apache Spark

## Summary
Structured Streaming is a high-level, purely declarative API in Apache Spark designed to simplify real-time data processing by automatically incrementalizing static relational queries. It supports end-to-end applications, seamlessly integrating streaming with batch and interactive analysis. The system achieves high performance, outperforming Apache Flink by up to 2× and Apache Kafka Streams by 90×, while offering robust operational features like rollbacks and code updates.

## Key points
- It is a purely declarative API based on automatically incrementalizing a static relational query (using SQL or DataFrames).
- It supports end-to-end applications, integrating streaming with batch and interactive analysis.
- Performance is high, achieving up to 2× throughput over Apache Flink and 90× over Apache Kafka Streams in the Yahoo! Streaming Benchmark.
- It reuses the Spark SQL execution engine, including its optimizer and runtime code generator.
- It supports operational features like rollbacks, code updates, and recomputation of already outputted data via a write-ahead event log.
- The API is agnostic to execution strategy, supporting microbatch execution by default and low-latency continuous operators.
- It allows users to run streaming queries "discontinuously" as single-microbatch jobs.

## Why it matters
Software engineers and data practitioners should care because it drastically simplifies the development and operation of complex, high-volume real-time data pipelines by abstracting away low-level physical operator concerns.
