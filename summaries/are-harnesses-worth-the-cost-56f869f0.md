---
title: "Are Harnesses Worth the Cost?"
article: "are-harnesses-worth-the-cost-56f869f0.md"
source: "Martin Fowler"
url: "https://martinfowler.com/articles/are-harnesses-worth-the-cost.html"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:27:12+00:00"
---

# Summary: Are Harnesses Worth the Cost?

## Summary
This experiment compared coding agents using and without a behavioral harness while building an API service. For the frontier model GPT-6 Sol, the harness increased resource usage (10.5x tokens, 3x time, 7x cost) but maintained 100% reliability across 10 runs. Crucially, for the cost-optimized model GPT-6 Luna, the harness was vital, allowing it to achieve 100% reliability in all 10 runs, whereas it only succeeded in 3 of 10 runs unharnessed. This suggests a behavioral harness is a practical method to ensure dependable results from smaller, cost-optimized models.

## Key points
- The behavioral harness combines *guides* (anticipatory steering) and *sensors* (post-action feedback).
- The experiment involved building a backend-for-frontend (BFF) for product discovery, requiring complex behavior like handling timeouts and Kafka publication.
- For GPT-6 Sol, the harness resulted in 100% acceptance rate (10/10) with an estimated cost of \$2.679 per run (vs. \$0.406 unharnessed).
- For GPT-6 Luna, the harness was critical, achieving 10/10 acceptance rate with a cost of \$0.273 per run (vs. failing 7/10 unharnessed).
- The harness provided deterministic computational feedback, independent of the agent's interpretation.
- The inner loop provided feedback during development, while the outer loop ran 178 automated acceptance tests.
- Guides included OpenAPI and AsyncAPI specifications, complemented by request-response examples.
- The harness ensures guides and sensors are in sync by validating examples against specifications before testing.

## Why it matters
Software engineers and data practitioners should care because the harness provides a quantifiable method to trade off resource cost against reliability, making smaller, cheaper models viable for production use.
