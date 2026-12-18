---
title: "pytest daemon: 10X Local Test Iteration Speed"
article: "pytest-daemon-10x-local-test-iteration-speed-c320de2d.md"
source: "Discord Engineering"
url: "https://discord.com/blog/pytest-daemon-10x-local-test-iteration-speed"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:35:18+00:00"
---

# Summary: pytest daemon: 10X Local Test Iteration Speed

## Summary
Discord's Python monolith, which uses pytest for testing, previously took a staggering 13 seconds to run a single test due to slow imports and session-scoped fixtures in `conftest.py`. The "pytest daemon" solution addresses this by keeping a pre-loaded process ready to execute tests instantly upon code changes. This approach significantly boosts iteration speed, reducing the median test duration from 20 seconds down to 2 seconds, allowing engineers to maintain flow and reduce distractions.

## Key points
- The core problem was test execution time reaching 13 seconds, primarily caused by slow imports and session-scoped fixtures in `conftest.py`.
- The solution, "pytest daemon," maintains a standby, already-loaded process to avoid the overhead of spawning a new Python process for every test run.
- The daemon manager watches for code changes and spawns a new process when necessary, routing tests via a REST HTTP request.
- Hot reloading is achieved by analyzing the source code to build and topologically sort an import graph, determining the correct reload order (e.g., `model.py` $\rightarrow$ `view.py` $\rightarrow$ `test.py`).
- The daemon provides a patch point to handle reloading failures, falling back to a clean process start if necessary.
- Performance gains are substantial: an empty test dropped from 12.7 seconds to 0.4 seconds, and aggregated median duration fell from 20 seconds to 2 seconds.
- A VS Code plugin was developed to integrate daemon functionality, offering features like testing the current method and forcing a full reload.

## Why it matters
Software engineers and data practitioners working with large Python codebases should care because this solution dramatically improves the developer feedback loop, allowing them to maintain focus and efficiency while coding.
