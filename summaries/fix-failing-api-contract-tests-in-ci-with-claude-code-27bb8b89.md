---
title: "Fix failing API contract tests in CI with Claude Code"
article: "fix-failing-api-contract-tests-in-ci-with-claude-code-27bb8b89.md"
source: "Postman Blog"
url: "https://blog.postman.com/fix-failing-api-contract-tests-in-ci-with-claude-code/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:08:05+00:00"
---

# Summary: Fix failing API contract tests in CI with Claude Code

## Summary
This article details how to integrate Claude Code's auto-fix capabilities with the Postman plugin to automatically repair failing API contract tests within a Continuous Integration (CI) pipeline. The process involves setting up a workflow where Postman Collection runs fail due to contract drift or bugs, and Claude detects these failures from the CI logs to push a corrective fix commit back to the Pull Request (PR). This integration effectively closes the feedback loop, allowing developers to quickly resolve issues without manual context switching.

## Key points
- **Claude Code auto-fix:** Watches PRs, investigates failures (CI red status or reviewer comments), and pushes automated fixes to the PR's branch.
- **Postman plugin for Claude Code:** Utilizes the `api-engineer` skill to route tasks for testing, mocking, monitoring, etc., leveraging the Postman CLI.
- **Workflow:** OpenAPI Spec $\rightarrow$ Postman Collection (with tests) $\rightarrow$ CI Run (GitHub Actions) $\rightarrow$ Failure $\rightarrow$ Auto-fix (Claude) $\rightarrow$ Fix Commit $\rightarrow$ CI Re-run (Green).
- **Local Setup:** The plugin builds collection files from the spec and diagnoses local failures before pushing.
- **Cloud Setup:** Auto-fix uses only the failing CI run and repo files to edit code, spec, or collection files.
- **Assertion Quality:** Detailed assertion messages (e.g., naming the endpoint, field, and spec source) significantly improve Claude's ability to diagnose and fix issues accurately.
- **CI Execution:** The workflow runs the collection directly from the repo files, ensuring the fix committed by auto-fix is immediately tested.

## Why it matters
Software engineers and data practitioners should care because this setup drastically reduces the cognitive load and time spent context-switching when dealing with API regressions. It automates the tedious process of fixing contract drift, allowing developers to move faster through their workflow.
