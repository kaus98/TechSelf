---
title: "Lessons from migrating a large codebase to React 16"
article: "lessons-from-migrating-a-large-codebase-to-react-16-eca0cd6f.md"
source: "Discord Engineering"
url: "https://discord.com/blog/lessons-from-migrating-a-large-codebase-to-react-16"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:28:10+00:00"
---

# Summary: Lessons from migrating a large codebase to React 16

## Summary
Discord migrated a large codebase to React 16, leveraging the new Fiber rendering pipeline for potential future performance gains, alongside adopting the new ErrorBoundary. The migration process was challenging, requiring extensive use of the Facebook codemod, manual fixes, and dependency upgrades. While initial performance gains were not immediately evident compared to React 15, the migration forced necessary code normalization and modernization.

## Key points
- The new Fiber rendering pipeline allows for chunked rendering and prioritization, paving the way for smoother UX.
- The migration necessitates adapting to changes, including the addition of the new ErrorBoundary.
- The Facebook codemod is crucial for migrating from `React.PropTypes` to `prop-types` and off `React.createClass`.
- Manual fixes were required for codemod misses, particularly around `isMounted()` calls and private API usage (e.g., `flattenChildren`).
- Dependency upgrading is tedious, requiring resolution of issues related to `React.PropTypes`, `React.createClass`, and pre-React 16 internals.
- Subtle surprises include hard failures when assigning to read-only props and warnings about boolean `onClick` values.
- The React Native migration was particularly painful, involving tooling changes (moving from React Native Webpack Server to Haul) and manual asset handling.
- The biggest advantage is the forced modernization, which allows for subsequent code style normalization and tooling reconsideration.

## Why it matters
Software engineers and data practitioners working with large, established React codebases should care because this experience details the practical, non-trivial steps required to adopt React 16 successfully. It provides a roadmap for anticipating and overcoming migration hurdles beyond just running the codemod.
