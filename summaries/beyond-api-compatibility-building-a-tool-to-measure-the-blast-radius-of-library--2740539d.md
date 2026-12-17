---
title: "Beyond API Compatibility: Building a Tool to Measure the Blast Radius of Library Changes"
article: "beyond-api-compatibility-building-a-tool-to-measure-the-blast-radius-of-library--2740539d.md"
source: "Netflix TechBlog"
url: "https://netflixtechblog.com/beyond-api-compatibility-building-a-tool-to-measure-the-blast-radius-of-library-changes-9474f2fd4f90?source=rss----2615bd06b42e---4"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:34:16+00:00"
---

# Summary: Beyond API Compatibility: Building a Tool to Measure the Blast Radius of Library Changes

## Summary
Quasar is a tool built to index symbol definitions and references across Netflix's large repository ecosystem, allowing library producers to move beyond simple API compatibility checks to measure the true "blast radius" of their changes. It answers two key questions: what changed in the public API, and which repositories use the exact symbols that changed. By providing this evidence before merging or releasing, Quasar allows producers to make intentional decisions, such as coordinating migrations or retaining old APIs, rather than discovering impact only through consumer failures.

## Key points
- Quasar indexes symbol definitions and references across Netflix repositories.
- It connects a proposed API change (identified via API diff) with observed references in consumer repositories.
- It builds upon SCIP (Sourcegraph's interchange format for semantic code intelligence) to standardize symbol identification.
- Indexers submit SCIP indexes to Quasar's ingestion service, storing data as Parquet in Amazon S3.
- During PR review, Quasar uses Amazon Athena to count direct consumer references between base and head definitions.
- The tool provides detailed impact reports, including affected repository counts, version distribution, and sample consumer locations.
- It supports polyglot indexing, connecting symbols across different language ecosystems (e.g., JVM and Protobuf).
- It allows for a compatibility-impact assessment by querying callers, implementations, and direct references.

## Why it matters
Software engineers and data practitioners working with large, distributed codebases should care because Quasar transforms generic compatibility warnings into actionable evidence, enabling proactive risk assessment before code is merged or released.
