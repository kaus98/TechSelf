---
title: "Do AI coding agents care about SemVer? - Microsoft for Developers"
article: "do-ai-coding-agents-care-about-semver-microsoft-for-developers-6039a8e5.md"
source: "Microsoft DevBlogs"
url: "https://devblogs.microsoft.com/blog/do-ai-coding-agents-care-about-semver/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:59:09+00:00"
---

# Summary: Do AI coding agents care about SemVer? - Microsoft for Developers

## Summary
AI coding agents do care about Semantic Versioning (SemVer), often using the label to decide the thoroughness of their upgrade checks, even when the underlying code is identical. In experiments, Claude Sonnet 5.5 showed a strong reaction, checking only 2/10 runs for a patch but 10/10 for a major release. Across all tested models, unchecked merges dropped significantly when the label suggested a larger change (13% for patch vs. 4% for major).

## Key points
- Agents can check upgrades by reading code and running tests, but SemVer labels influence this behavior.
- In the first experiment, Claude Sonnet 5.5 checked 2/10 runs for a patch vs. 10/10 for a major release.
- In the second experiment, across all six models, unchecked merges dropped from 13% (patch) to 4% (major).
- Models like Claude Opus 5.5, GPT-6.1 Sol, and GPT-6.1 Terra tended to check every upgrade regardless of the label.
- The version label dictates *how worried* the agent should be, while tests determine *if* the upgrade is safe.
- Smaller models, like Claude Haiku 5.5, showed a clear effect in the second experiment (37% unchecked for patch vs. 7% for major).
- Agents often discuss compatibility more when reviewing a major release, even if their checking behavior remains unchanged.

## Why it matters
Software maintainers should continue using SemVer honestly because agents actively use the labels to guide their decision-making process. Developers should build verification into workflows to ensure that the label doesn't lead to complacency, making patch upgrades as thoroughly checked as major ones.
