---
title: "Boxing in the LLM: REST Assured to Postman with Claude Code"
article: "boxing-in-the-llm-rest-assured-to-postman-with-claude-code-8411af2a.md"
source: "Postman Blog"
url: "https://blog.postman.com/boxing-in-the-llm-rest-assured-to-postman-with-claude-code/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:37:03+00:00"
---

# Summary: Boxing in the LLM: REST Assured to Postman with Claude Code

## Summary
This article details a robust, multi-step workflow for converting a complex Java REST Assured test suite into a Postman Collection using Claude Code. The key architectural decision is to "box in" the LLM's reasoning to a single Java test class at a time, rather than processing the entire project at once. The process involves a shell `for` loop iterating over discovered classes, a single initial call to resolve shared configuration, and a worker agent that translates the DSL into Postman v3 YAML files. The outcome is a fully converted collection where the loop validates that the model produced the expected number of requests for each class.

## Key points
- **Unit of Work:** A single Java test class is chosen as the boundary for the LLM's reasoning.
- **Discovery:** A regex-based `grep` script identifies all test classes and counts their test markers, generating `units.tsv`.
- **Configuration Resolution:** A single, narrow model call resolves shared configurations (like `baseUrl`) into a deterministic JSON object, preventing variable name ambiguity.
- **Worker Agent:** The worker converts one class, using read-only tools (`read`, `glob`, `grep`) and the `collection-schema-v3` skill to ensure correct output structure.
- **Execution Flow:** A shell `for` loop drives the process, giving each unit three attempts before marking it as failed.
- **Validation:** The loop validates the model's output by checking if the returned request count meets the expected marker count.
- **Tools/Skills:** The workflow leverages `p-map` scheduling (in production), `Read`, `Glob`, `Grep`, and `Skill` tools for the worker.

## Why it matters
Software engineers and data practitioners working with large, mature Java API test suites should care because this pattern provides a highly reliable, deterministic method for migrating tests to Postman, mitigating the risk of LLM hallucinations across complex codebases.
