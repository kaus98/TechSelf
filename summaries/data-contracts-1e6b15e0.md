---
title: "Data Contracts"
article: "data-contracts-1e6b15e0.md"
source: "Martin Fowler"
url: "https://martinfowler.com/articles/data-contracts.html"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:53:16+00:00"
---

# Summary: Data Contracts

## Summary
Data contracts describe the contents and guarantees of datasets by applying API design principles to data-providing services. These contracts significantly boost the robustness of large-scale data landscapes by providing explicit, trustworthy metadata for both humans and AI agents. A simple contract includes schema details, while advanced ones incorporate quality rules and SLAs, allowing consumers to assess data reliability. The outcome is increased confidence in data usage, enabling autonomous data processing and agentic AI workflows.

## Key points
- Data contracts treat datasets as data-providing services with defined interfaces.
- They are machine-readable (typically YAML), verifiable, versioned, provider-driven, and consumer-oriented.
- The Open Data Contract Standard (ODCS) is the de facto industry standard for defining these contracts.
- A basic contract defines the data shape, including schema, logical type, and physical type.
- Advanced contracts extend beyond schema to include quality rules (e.g., "less than 1% empty names") and Service Level Agreements (SLAs) like freshness.
- Data contracts answer critical questions about data quality, reliability, legal permissions (GDPR), and structure.
- For AI agents, contracts provide explicit metadata, eliminating the need to guess data characteristics.
- Contracts are best managed in a Git repository and should be integrated into the CI/CD pipeline.

## Why it matters
Software engineers and data practitioners should care because data contracts provide the necessary structure and guarantees to build reliable, scalable data pipelines and applications. This allows AI agents to operate confidently and autonomously on data without human intervention.
