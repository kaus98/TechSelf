---
title: "From Lean to everyday QA: Formal methods for technical docs"
article: "from-lean-to-everyday-qa-formal-methods-for-technical-docs-d29d989d.md"
source: "Google Cloud Developers & Practitioners Blog"
url: "https://cloud.google.com/blog/topics/developers-practitioners/from-lean-to-everyday-qa-formal-methods-for-technical-docs"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:12:37+00:00"
---

# Summary: From Lean to everyday QA: Formal methods for technical docs

## Summary
This article demonstrates how pairing an LLM (Gemini) with an SMT solver (Z3) can automate quality assurance for technical documentation, catching subtle bugs that human review or basic LLM checks might miss. While Gemini excels at spotting prose contradictions and extracting claims, it can miss complex arithmetic mismatches or context-dependent errors. The outcome is a robust, hybrid pipeline that verifies invariants across thousands of documents in milliseconds, providing exact counterexamples when inconsistencies are found.

## Key points
- The solution pairs Gemini (LLM) with Z3 (open-source SMT solver) to check technical documentation.
- Proof assistants (like Lean) verify step-by-step proofs, while SMT solvers hunt for contradictions or counterexamples using Boolean logic and math rules.
- Gemini alone missed subtle bugs like a "greater of" vs. "lesser of" throughput cap and a buried 7-day alerting table mismatch.
- The hybrid pipeline uses parsers to extract structured data (tables, YAML, CLI flags) and Gemini to extract claims into JSON.
- Z3 verifies invariants against live specifications, returning counterexamples to Gemini so it can draft repairs.
- Z3 reasons symbolically over the entire input space, not just by brute-forcing inputs (e.g., checking all IPv4 addresses).
- The `unsat_core()` method allows Z3 to isolate the minimal conflicting subset of rules, pinpointing the exact source of the contradiction.

## Why it matters
Software engineers and data practitioners working with large codebases or extensive documentation sets should care because this method automates the tedious, error-prone process of ensuring technical accuracy across massive documentation suites.
