---
title: "Eval-Driven Design Systems (Part 2)"
article: "eval-driven-design-systems-part-2-ad51a63c.md"
source: "Gusto Engineering"
url: "https://engineering.gusto.com/eval-driven-design-systems-part-2-5b989d492281?source=rss----645edd256348---4"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:06:04+00:00"
---

# Summary: Eval-Driven Design Systems (Part 2)

## Summary
This article details how Gusto operationalized schema-grounded code to move design system components from theoretical contracts to production-ready, AI-verified outputs. They established a testing suite on Braintrust, scoring AI-generated JSX against component schemas using deterministic static analysis and human ratings. The outcome is a system capable of catching both hard errors (like invented props) and soft failures (like poor phrasing), allowing the evaluation set to grow from real engineer requests rather than just manual guesswork.

## Key points
- The system treats Zod schemas as agent-readable contracts, moving beyond mere hypotheses.
- Three deterministic static analysis scorers are used: `prop-validity` (fractional scoring for invented props), `enum-validity`, and `import-match`.
- Human ratings for **intent** and **idiom** provide a second layer of evaluation beyond mechanical correctness.
- The evaluation set is being enriched by capturing verbatim requests from production traffic, creating a real-request dataset.
- The deterministic scorers check output against the schema, not against a golden answer, enabling immediate scoring upon capture.
- A failure example showed `prop-validity` flagging an invented prop (`intent`), while human review caught a stylistic failure (`idiom`).
- The process allows for iterating on the evaluation set using real usage data, rather than purely synthetic prompts.

## Why it matters
Software engineers and data practitioners working with AI-driven design systems should care because this methodology provides a rigorous, measurable way to ensure AI is correctly implementing design patterns. It shifts the focus from simply generating code to verifying that the AI has truly "listened" to the design system's contract.
