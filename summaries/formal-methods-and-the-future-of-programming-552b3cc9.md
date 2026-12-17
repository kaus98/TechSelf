---
title: "Formal methods and the future of programming"
article: "formal-methods-and-the-future-of-programming-552b3cc9.md"
source: "Jane Street Tech Blog"
url: "https://blog.janestreet.com/formal-methods-at-jane-street-index/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:08:52+00:00"
---

# Summary: Formal methods and the future of programming

## Summary
Jane Street, historically skeptical of full formal methods outside of type systems, is now excited about their potential due to the rise of agentic coding. This shift is driven by the fact that agents lower the cost of verification while simultaneously increasing the importance of formal guarantees to manage the "slop" in generated code. The organization is building a dedicated team to integrate formal methods, hoping to make them as pervasive as sophisticated type systems are today.

## Key points
- Formal methods were previously seen as too costly, exemplified by the 25 person-years required to verify 8,700 lines of C in [seL4].
- Agentic coding changes the cost/benefit calculus by making formal methods easier to use and more valuable.
- The verification bottleneck is heightened because agent-generated code often lacks the quality of human-written code.
- Formal methods can relieve verification burden and improve review efficiency for agent-produced code.
- Agents benefit significantly from formal feedback, especially universal guarantees provided by type systems (e.g., preventing all data races).
- Jane Street possesses deep control over its language, allowing for integration of proof-oriented techniques.
- The organization has a highly engaged community of programmers eager to adopt and use new formal methods features.

## Why it matters
Software engineers and data practitioners should care because this signals a major shift toward integrating rigorous mathematical proof into the daily coding workflow, potentially leading to more reliable and provably correct systems.
