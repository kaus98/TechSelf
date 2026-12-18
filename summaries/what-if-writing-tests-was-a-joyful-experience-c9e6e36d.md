---
title: "What if writing tests was a joyful experience?"
article: "what-if-writing-tests-was-a-joyful-experience-c9e6e36d.md"
source: "Jane Street Tech Blog"
url: "https://blog.janestreet.com/the-joy-of-expect-tests/"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:50:10+00:00"
---

# Summary: What if writing tests was a joyful experience?

## Summary
Jane Street utilizes "expect tests," a pattern that makes test writing feel like an interactive REPL session, offering fast and joyful feedback cycles. Instead of manually asserting expected values, the `[%expect]` block allows the system to automatically populate the expected output based on the code execution. This workflow is powerful because it allows developers to quickly iterate, observe results, and accept diffs directly into the code, turning regressions into easily visible changes.

## Key points
- Expect tests are inspired by concepts like Mercurial's unified testing format and "cram" tests.
- The core mechanism involves an `[%expect]` block that is initially blank, letting the runtime determine the expected output.
- When a test fails, the system provides a diff showing the exact change needed to pass, which can be accepted in place.
- The workflow encourages exploratory programming, similar to Jupyter notebooks or REPL sessions.
- Tests can be used to visualize behavior (e.g., in a table format) and document intent clearly.
- Examples show use in web UI testing (Bonsai), where diffs track DOM evolution across user inputs.
- Expect tests can be applied to low-level system operations, such as testing symbol demangling or trace output.
- The art of expect tests lies in producing concise output that tells a story, often using helper functions to elide unnecessary detail.

## Why it matters
Software engineers and data practitioners should care because this pattern drastically reduces the toil associated with writing tests, allowing them to focus on implementation and behavior observation rather than manual assertion typing.
