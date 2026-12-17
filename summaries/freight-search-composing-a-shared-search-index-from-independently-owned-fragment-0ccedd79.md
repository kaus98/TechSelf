---
title: "Freight Search: Composing a Shared Search Index from Independently Owned Fragments"
article: "freight-search-composing-a-shared-search-index-from-independently-owned-fragment-0ccedd79.md"
source: "Uber Engineering"
url: "https://www.uber.com/blog/high-performance-search-platform/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:10:59+00:00"
---

# Summary: Freight Search: Composing a Shared Search Index from Independently Owned Fragments

## Summary
Freight Search is a declarative fragment composition framework designed to create a shared search index from independently owned data fragments across Uber's heterogeneous microservices. The system ingests data from over 70 source topics into 300 fragments spanning 20+ indices, serving thousands of complex queries per second with hundreds of milliseconds p99 latency and data freshness in seconds. This architecture allows for flexible, sharable, and composable search capabilities, enabling teams to contribute data sources without redesigning the core platform.

## Key points
- **Core Concept:** A shared search index is built by composing multiple independent **fragments**, where each fragment is a slice of an index sourced from a specific data source.
- **Architecture:** Freight Search acts as the business layer atop a central Search Platform hosting OpenSearch clusters.
- **Data Model:** An **index** represents a searchable entity (e.g., a "Load"), and its definition dictates how fields are ingested into OpenSearch.
- **Composition:** Fragments explicitly define where data comes from and how fields map onto the index, allowing fields to be owned by different microservices (e.g., Load service owns `load_uuid`, Facility service owns locations).
- **Ingestion Pipeline:** Uses an **Apache Spark** job for initial **bootstrap** (full snapshot) and an **Apache Flink** streaming job for **live ingestion** (CDC events).
- **Extensibility:** New fields or data sources can be added by defining a new fragment without complex code changes.
- **Platform Offerings:** Includes common data connectors, interfaces, an annotation DSL, and a **Data Validator**.
- **Code Example:** Developers define the index schema using Java classes annotated with `@Index` and `@AnalyzableField`, which automatically generates OpenSearch mappings.

## Why it matters
Software engineers and data practitioners should care because this framework provides a standardized, highly scalable pattern for building complex search capabilities on top of distributed, microservice-based data landscapes. It drastically reduces coupling, allowing teams to iterate on their data sources and search features independently.
