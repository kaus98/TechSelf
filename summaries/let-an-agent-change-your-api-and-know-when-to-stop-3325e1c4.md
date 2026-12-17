---
title: "Let an agent change your API, and know when to stop"
article: "let-an-agent-change-your-api-and-know-when-to-stop-3325e1c4.md"
source: "Postman Blog"
url: "https://blog.postman.com/let-an-agent-change-your-api-and-know-when-to-stop/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:44:27+00:00"
---

# Summary: Let an agent change your API, and know when to stop

## Summary
The article details the implementation and practical application of a `gate-loop` skill, a markdown file that dictates how an AI agent should interact with a CI quality gate verdict. This skill guides the agent through a loop of fixing, checking, and stopping, ensuring changes remain compatible with the original intent. In an experiment involving a field rename, the agent successfully completed the change in two rounds, adhering strictly to the skill's rules, which contrasts with an unguided run where the agent completed the fix in a single commit.

## Key points
- The `gate-loop` skill is a markdown file that governs agent behavior when interacting with a CI quality gate.
- The process involves five roles: `auto-fix` (Trigger), Claude Code (Coder), `gate-verdict` agent (Reader), `gate-loop` skill (Protocol), and the Quality Gate (Judge).
- The skill mandates a four-part loop: Branch $\rightarrow$ Verdict $\rightarrow$ Fix $\rightarrow$ Stop (on PASSED, NEEDS\_DECISION, or after 3 rounds).
- Key rules include making changes *compatible* rather than undoing them, specific handling for field renames (keeping old fields marked as `deprecated: true`), and never editing the gate configuration directly.
- The agent collects and preserves the change's intent throughout the loop, ensuring fixes still serve the original purpose.
- When the verdict is `NEEDS_DECISION`, the agent stops coding, converts the PR to draft, and posts a summary comment.
- The skill can be implemented by adding entries to `.claude/settings.json` and a directive in `CLAUDE.md` within the service repository.

## Why it matters
Software engineers and data practitioners should care because this pattern provides a standardized, versioned policy for AI agents, ensuring that automated fixes adhere to complex, domain-specific engineering best practices rather than just achieving a green build.
