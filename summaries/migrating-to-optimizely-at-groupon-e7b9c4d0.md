---
title: "Migrating to Optimizely at Groupon"
article: "migrating-to-optimizely-at-groupon-e7b9c4d0.md"
source: "Groupon Product and Engineering"
url: "https://medium.com/groupon-eng/migrating-to-optimizely-at-groupon-27fa56f86d12?source=rss----5c13a88f9872---4"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:52:18+00:00"
---

# Summary: Migrating to Optimizely at Groupon

## Summary
Groupon migrated its existing in-house experimentation pipeline to Optimizely, addressing challenges like maintaining backward compatibility and supporting both Web and Mobile environments. For Mobile, the migration required only updating the fetched pre-bucketed experiment list, while Web involved wrapping the Optimizely SDK in an npm library for fast evaluation. The outcome was a successful transition, though not 1:1 feature parity, necessitating custom implementations for features like experiment tagging and rollout control.

## Key points
- The existing pipeline consisted of two main components: Data transport and Experiment engine.
- **Data transport** handles event transportation, which are cleaned and canonicalized by a central process.
- For **Mobile**, the migration involved updating the response from a public-facing API that provides pre-bucketed experiment lists.
- For **Web**, the solution was wrapping the Optimizely SDK in an npm library to ensure fast evaluation and prevent the use of unsupported features.
- Optimizely supports features like **Experiment tagging** (reducing data file size) and **Experiment rollouts as features** (allowing dashboard control).
- Missing features were implemented by leveraging the arbitrary attribute list, specifically using JSON data within Optimizely experiments.
- A custom UI was developed to validate experiment metadata against Groupon's specific rules, mitigating the risk of errors in arbitrary metadata.
- The decommissioning of the old engine was managed by snapshotting the experiment list to S3 and serving it via the old hostname.

## Why it matters
Software engineers and data practitioners should care because this case study demonstrates robust strategies for migrating complex, data-driven systems to third-party services while preserving functionality and optimizing performance.
