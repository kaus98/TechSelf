---
title: "Why git blame is not enough to trace a production bug - Stack Overflow"
article: "why-git-blame-is-not-enough-to-trace-a-production-bug-stack-overflow-29ca3029.md"
source: "Stack Overflow Engineering"
url: "https://stackoverflow.blog/2026/12/07/why-git-blame-is-not-enough-to-trace-a-production-bug/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:42:43+00:00"
---

# Summary: Why git blame is not enough to trace a production bug - Stack Overflow

## Summary
`git blame` alone is insufficient for tracing production bugs because it only shows the last modifier, not necessarily the causal change, and it misses context like approvals or the original introduction. A 2026 study on 2,100 bug fixes found that `git blame` returned 57% of the recorded causes, with significant misses due to changes being introduced elsewhere or the fix adding new code. The optimal trace requires moving beyond just the author to include the pull request context, which is necessary for a complete understanding of the change's origin and validation.

## Key points
- `git blame` shows the revision and author that last modified each line of a file.
- Flags like `-w`, `-M`, `-C`, and `--ignore-revs-file` can refine blame by ignoring whitespace, tracking moves/copies, and skipping specific commits.
- A significant portion of bug causes are missed because the fix changes a different line or adds new code entirely.
- The optimal trace must include the pull request (PR) to capture discussion, reviews, and approvals.
- Automated tracing methods (like those built on the 2005 technique) achieved about 64-76% accuracy on recorded causes in kernel fixes.
- When using squash or rebase merges, the main branch commit may not reflect the original reviewer or multiple contributors.
- The author field can now be an AI agent, necessitating a trace that reaches both the agent and the human who started the task.
- The recommended process involves running blame, tracing to the PR, recording author/approver, and documenting the cause in the fix itself.

## Why it matters
Software engineers and data practitioners should care because relying solely on `git blame` leads to incomplete bug analysis, potentially misidentifying the root cause or missing crucial context about the change's validation. The full trace (blame $\rightarrow$ PR $\rightarrow$ Author/Approver) provides the necessary system and process insight for effective postmortems.
