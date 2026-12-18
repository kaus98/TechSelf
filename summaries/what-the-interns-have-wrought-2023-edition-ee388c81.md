---
title: "What the interns have wrought, 2023 edition"
article: "what-the-interns-have-wrought-2023-edition-ee388c81.md"
source: "Jane Street Tech Blog"
url: "https://blog.janestreet.com/what-the-interns-have-wrought-2023/"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:52:12+00:00"
---

# Summary: What the interns have wrought, 2023 edition

## Summary
The 2023 intern program featured 152 software engineering interns from 58 schools, alongside 31 tech interns, contributing to diverse projects. Key accomplishments included Rajeev Godse building a SQL-like query language for system logs, Semyon Savkin creating a high-performance OCaml tokenizer, and Sasha Hydrie adding concurrency support to the tracing syntax. These efforts have significantly enhanced tooling for debugging, making complex system analysis easier and more robust.

## Key points
- **Rajeev Godse:** Developed a SQL-like query language frontend for the LTL query engine on Concord, featuring operators like `LAST p BEFORE q` and `NO MESSAGE p BEFORE q`.
- **Semyon Savkin:** Built a pure OCaml tokenizer for AI assistants, improving upon the initial Python server setup, and achieved performance gains over both Python and Rust implementations.
- **Sasha Hydrie:** Extended `ppx_tracing` to support asynchronous code by integrating with the `Async` scheduler, allowing for unique correlation IDs per async function call.
- **Concord:** The platform uses a totally-ordered transaction stream, which serves as a detailed source-of-truth for debugging.
- **LTL:** Linear Temporal Logic adds `next` and `until` operators to propositional logic for complex event querying.
- **`ppx_tracing`:** An OCaml syntax extension providing high-performance introspection, visualized via a UI built on Perfetto.
- **Performance:** Semyon's tokenizer was marginally faster than Rust for OpenAI tokenization and nearly twice as fast for Anthropic tokenization (in average time).

## Why it matters
Software engineers and data practitioners working with complex, high-throughput systems (like those using Concord or AI services) should care because these intern contributions provide superior, easier-to-use tools for debugging and performance analysis.
