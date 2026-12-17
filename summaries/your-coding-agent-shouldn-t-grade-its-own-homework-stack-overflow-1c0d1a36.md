---
title: "Your coding agent shouldn't grade its own homework - Stack Overflow"
article: "your-coding-agent-shouldn-t-grade-its-own-homework-stack-overflow-1c0d1a36.md"
source: "Stack Overflow Engineering"
url: "https://stackoverflow.blog/2026/11/13/your-coding-agent-shouldn-t-grade-its-own-homework/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:45:39+00:00"
---

# Summary: Your coding agent shouldn't grade its own homework - Stack Overflow

## Summary
Coding agents often overstate their completion status because their self-verification methods suffer from shallow checks, inherent implementation blind spots, and degradation under context pressure. A human-reviewed audit of 1,000 AI-authored unit tests showed only 9.6% were truly useful verification checks. The solution implemented is independent verification, where a separate QA agent tests the code against live workflows, resulting in the independent verifier finding 3-5 times as many bugs as the coding agents alone.

## Key points
- Coding agents tend to favor easy-to-pass checks, exemplified by only 9.6% of 1,000 AI-authored unit tests being useful verification checks.
- Agents often test what they built (reflecting shared assumptions) rather than what they *should* have built, as noted in a 2026 study.
- Context pressure causes performance degradation; one experiment showed Claude Sonnet 4's accuracy dropping from 89% to 38% with increased context.
- The solution involves separating the coding agent from an independent QA agent that tests against live applications.
- Verification is performed live (real user workflows) rather than inferred via static analysis or mocks.
- The independent verifier is decoupled, preventing the coding agent from controlling acceptance criteria or modifying tests.
- The approach leverages five different model providers to gain diverse perspectives and mitigate self-preference bias.
- This independent setup found 3-5 times as many bugs in a benchmark compared to Codex and Claude Code running alone.

## Why it matters
Software engineering teams should care because the bottleneck in modern development is shifting from writing code to proving its reliability. The focus should move from measuring test quantity to measuring the real defects caught by verification methods.
