---
title: "Eval-Driven Design Systems (Part 1)"
article: "eval-driven-design-systems-part-1-f9299559.md"
source: "Gusto Engineering"
url: "https://engineering.gusto.com/eval-driven-design-systems-8f781dc2dacb?source=rss----645edd256348---4"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:05:54+00:00"
---

# Summary: Eval-Driven Design Systems (Part 1)

## Summary
The article introduces "eval-driven design systems," a methodology to make private design systems legible and verifiable for AI coding assistants, moving beyond the limitations of simple type definitions. The key finding is that AI assistants often generate "average" components that drift from the actual design system, even when types are present. By implementing detailed schemas (using Zod) with rich metadata, the system provides AI with concrete rules, examples, and guidelines, enabling accurate code generation. This approach ensures that AI output adheres to the design system's specific patterns, effectively solving the problem of AI hallucination within private component libraries.

## Key points
- AI coding assistants, trained on public data, often generate components that are an "average" of public designs, ignoring private design system specifics.
- The design system's value collapses when the largest audience (AI authors) cannot read its encoded patterns.
- Schemas are treated as stronger than types, containing metadata payloads like `examples`, `contentGuidelines`, `accessibilityGuidelines`, `importStatement`, and `figmaUrl`.
- Zod unions with typed `.extend()` branches allow for the creation of unrepresentable, illegal prop combinations.
- The schemas are published so that any MCP-capable AI client can fetch the definitive component contract.
- The process pairs schema definition with a prompt instructing the model to copy from `.meta().examples` rather than inventing.
- The next step in this methodology involves using evaluations (evals) to score the AI's output against these defined schemas.

## Why it matters
Software engineers and data practitioners maintaining design systems should care because this methodology directly solves the problem of codebase drift caused by AI assistants generating incorrect or non-compliant UI components. It elevates AI-legibility to the same quality bar as accessibility.
