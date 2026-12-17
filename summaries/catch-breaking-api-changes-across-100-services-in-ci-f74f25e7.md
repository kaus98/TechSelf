---
title: "Catch breaking API changes across 100+ services in CI"
article: "catch-breaking-api-changes-across-100-services-in-ci-f74f25e7.md"
source: "Postman Blog"
url: "https://blog.postman.com/catch-breaking-api-changes-across-100-services-in-ci/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:45:46+00:00"
---

# Summary: Catch breaking API changes across 100+ services in CI

## Summary
The article details the implementation of a shared API quality gate, built on the Postman CLI, to ensure consistent API contract validation across over 100 services in the `healthcare-org-app` organization. This gate judges the API contract uniformly by running six checks, including linting, contract testing against a mock, coverage, AI readiness, and impact analysis. The outcome is that every service adheres to a consistent standard, preventing downstream failures when a change crosses service boundaries, as demonstrated when a field rename caused a rating drop to D and flagged 32 affected consumers.

## Key points
- The quality gate is implemented as a reusable workflow in GitHub Actions, allowing services to adopt it with a single workflow file.
- The gate operates independently of the application code, reading inputs from `.postman/resources.yaml` which points to `openapi.yaml` and a Postman Collection.
- Six checks are performed using the Postman CLI, with weights summing to 100 (e.g., `contract-lint` at 25, `impact` at 20).
- The gate runs tests by generating a mock server from the specification and running the collection against it, rather than starting the service.
- The `impact` check uses the Postman Context Graph to identify exactly which services are affected by a change.
- A change (like renaming `mrn` to `medical_record_number`) results in a clear verdict, including a weighted score (e.g., D at 60/100) and a list of affected consumers.
- The gate provides actionable feedback, suggesting how to handle changes (e.g., deprecating the old field while adding the new one).

## Why it matters
Software engineers and data practitioners should care because this centralized gate enforces a single definition of "good" across disparate services, drastically reducing the risk of integration bugs when making API changes. It provides immediate, quantifiable feedback on API health and consumer impact directly within the CI/CD pipeline.
