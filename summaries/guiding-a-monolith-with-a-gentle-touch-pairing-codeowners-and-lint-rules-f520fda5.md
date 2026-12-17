---
title: "Guiding a monolith with a gentle touch: pairing codeowners and lint rules"
article: "guiding-a-monolith-with-a-gentle-touch-pairing-codeowners-and-lint-rules-f520fda5.md"
source: "Twitch Engineering Blog"
url: "https://blog.twitch.tv/en/2021/09/07/guiding-a-monolith-with-a-gentle-touch-the-power-of-pairing-codeowners-and-lint-rules/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:17:40+00:00"
---

# Summary: Guiding a monolith with a gentle touch: pairing codeowners and lint rules

## Summary
Twitch's Browser Clients team manages the massive "Twilight" codebase, addressing challenges related to code ownership and maintaining quality across millions of lines of Typescript. They implemented an explicit ownership model using GitHub's CODEOWNERS file, supplemented by custom tooling and a "lint failure snapshot" system. This combination allows for nuanced control, proactively warning developers about deprecated patterns while enabling controlled exceptions that require team review, ultimately driving long-term code health improvements.

## Key points
- **Explicit Ownership:** Moved from implicit ownership (commit history) to explicit ownership via CODEOWNERS files, assigning responsibility to teams rather than individuals.
- **CODEOWNERS Enhancements:** Added a team contact information table to the CODEOWNERS file, parsable by internal tools, and used a wildcard rule (`* @twilight/unowned`) for default coverage.
- **Lint Failure Snapshots:** Created a system to track existing uses of deprecated patterns by saving snapshots (JSON files) per lint rule.
- **Lint Configuration Split:** Divided lint configuration into three files (`.eslintrc-base.js`, `.eslintrc-mapped.js`, `.eslintrc.js`) for modularity.
- **Snapshot Generation:** A custom script runs in "update" mode to generate failure snapshot files based on lint results, preventing inline configuration overrides.
- **CI Verification:** The snapshot script runs in "check" mode in CI, failing the build if current code failures exceed the recorded snapshot counts.
- **Process Control:** Developers are warned against new deprecated patterns, but can update the snapshot, which then triggers a CODEOWNERS review.

## Why it matters
Software engineers and data practitioners working on large, evolving codebases should care because this model provides a scalable, automated way to enforce standards and manage technical debt without stifling development velocity.
