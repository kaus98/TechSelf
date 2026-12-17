---
title: "Project Lighthouse — Part 3: Introducing project-lighthouse-anonymize"
article: "project-lighthouse-part-3-introducing-project-lighthouse-anonymize-2b18129b.md"
source: "Airbnb Engineering (Medium)"
url: "https://medium.com/airbnb-engineering/project-lighthouse-part-3-introducing-project-lighthouse-anonymize-74f8b26653fb?source=rss----53c7c27702d5---4"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:04:58+00:00"
---

# Summary: Project Lighthouse — Part 3: Introducing project-lighthouse-anonymize

## Summary
Project Lighthouse, Airbnb's initiative to measure potential user experience disparities using non-linked perceived race data, has released its anonymization code, `project-lighthouse-anonymize`, into open source. This release is supported by two new technical papers detailing the scalable algorithms and data quality frameworks. The core outcome is a robust, transparent system allowing users to opt-out while enabling rigorous analysis of bias mitigation efforts.

## Key points
- Project Lighthouse uses perceived race data, which is never linked to individual accounts, to measure potential disparities.
- The open-sourced library, `project-lighthouse-anonymize`, implements privacy-preserving anonymization code.
- The foundational methodology established in 2020 uses k-anonymity as the technical privacy model.
- The "Core Mondrian" paper introduces an extension of the classic Mondrian algorithm featuring an extensible architecture and hybrid recursive-queue parallel processing.
- The data quality framework introduces three primary metrics: Pearson correlation, Revised Information Loss Metric (RILM), and Normalized Mutual Information v1 (NMIv1).
- The data quality assessment is framed as an ML classification problem using synthetic datasets for validation.
- The library supports two technical privacy models: k-anonymity and p-sensitive k-anonymity via perturbations.

## Why it matters
Software engineers and data practitioners should care because they gain access to a production-grade, well-documented, and peer-reviewed framework for implementing privacy-preserving data analysis. This allows them to confidently assess if their anonymized data is statistically valid for their own projects.
