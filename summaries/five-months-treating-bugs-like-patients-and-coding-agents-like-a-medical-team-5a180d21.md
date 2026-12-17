---
title: "Five months treating bugs like patients and coding agents like a medical team"
article: "five-months-treating-bugs-like-patients-and-coding-agents-like-a-medical-team-5a180d21.md"
source: "Cockroach Labs Blog"
url: "https://www.cockroachlabs.com/blog/experiment-running-hospital-code/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:07:54+00:00"
---

# Summary: Five months treating bugs like patients and coding agents like a medical team

## Summary
Cockroach Labs implemented a "hospital" model, MOLT Sinai, to manage the development of its migration tool, MOLT, resulting in high-quality, automated code generation. This system decomposed the task of adding IBM Db2 support into fifteen sub-issues, leading to 27 merged pull requests and maintaining equivalent test coverage to PostgreSQL. This process took less than two days for Db2 support, which was 164x faster and 38x cheaper than the 9 months and $160K estimated for Oracle support.

## Key points
- The MOLT Sinai model uses GitHub Actions workflows to represent stages in a development pipeline.
- Key roles include the Charge Nurse, Infection Control agent, Safety Department, and Research Department.
- Strict rules enforce quality, such as requiring a treatment plan before coding and a Review Attending before treatment starts.
- The system mandates that agents "Don't improvise" when scope changes.
- A Discharge Nurse audits the review process to ensure all quality gates were met before merging.
- Agents must consult an append-only precedent log before escalating to a human Chief.
- The Db2 support task involved building a new schema converter, Fetch path, and Verify path.
- Over five months, the hospital pipeline generated well over a million lines of code.

## Why it matters
Software engineers and data practitioners should care because this model demonstrates how structured, quality-focused agent workflows can drastically outperform raw throughput, delivering production-grade code reliably. It provides a blueprint for building trustworthy AI development pipelines.
