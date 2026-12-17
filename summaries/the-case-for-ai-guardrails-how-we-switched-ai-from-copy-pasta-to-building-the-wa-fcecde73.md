---
title: "The Case for AI Guardrails: How We Switched AI from Copy-Pasta to Building the Way We Want"
article: "the-case-for-ai-guardrails-how-we-switched-ai-from-copy-pasta-to-building-the-wa-fcecde73.md"
source: "Gusto Engineering"
url: "https://engineering.gusto.com/the-case-for-ai-guardrails-how-we-switched-ai-from-copy-pasta-to-building-the-way-we-want-c4559b820e65?source=rss----645edd256348---4"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:22:23+00:00"
---

# Summary: The Case for AI Guardrails: How We Switched AI from Copy-Pasta to Building the Way We Want

## Summary
The core idea of the AI Guardrails initiative is that if a coding rule isn't explicitly encoded, an AI agent will continue to copy suboptimal patterns from the existing codebase. Gusto successfully implemented this by adding lint rules (using RuboCop) to prevent agents from writing unwanted patterns, moving from a state where violations were growing to one where they are actively being reduced. This "ratchet" mechanism ensures that violations only move in one direction—down—leading to a significant reduction in code debt.

## Key points
- The initiative addresses AI agents copying and pasting suboptimal patterns from a large Rails monolith codebase.
- The process involves adding a lint rule to reject new violations, using AI (Claude) to remove existing ones, and ensuring the pattern is rooted out.
- The "ratchet" mechanism has three parts: a list of known violations, removal-only ownership (adding to the list fails CI), and a coupling test.
- The list of partially followed rules has decreased from a peak of 289 entries in February 2026 to 157 currently.
- Custom rules grew from 77 to 193 during the same period.
- Custom guardrails are most effective when the error message explains *how* to fix the problem, guiding the AI agent toward desirable code.
- An example rule against `sleep` in specs suggests five specific fixes, leading to the removal of 76 instances and 107 seconds of idle time per suite run.
- The process successfully reduced the number of unique RuboCop cops from 117 to 66.

## Why it matters
Software engineers and data practitioners should care because this methodology provides a scalable, automated way to enforce desired coding standards and prevent AI-introduced technical debt from spiraling out of control. By encoding rules, you ensure that AI agents reliably follow the patterns you want them to adopt.
