---
title: "Making AI Write Android Code Our Way: A Practical Guide to Agent Skills"
article: "making-ai-write-android-code-our-way-a-practical-guide-to-agent-skills-26910bad.md"
source: "Medium Engineering"
url: "https://medium.engineering/making-ai-write-android-code-our-way-a-practical-guide-to-agent-skills-4e7b085d8e50?source=rss----2817475205d3---4"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:47:38+00:00"
---

# Summary: Making AI Write Android Code Our Way: A Practical Guide to Agent Skills

## Summary
The team at Medium successfully integrated AI coding assistants into their Android development workflow by creating structured "skills" and an overarching `AGENTS.md` file to encode their team's specific coding conventions. These skills act as runbooks, guiding the AI through multi-step, opinionated workflows, such as creating a new screen or migrating code. The outcome is significantly increased consistency and speed, reducing boilerplate setup time from an hour to just a prompt and review pass.

## Key points
- **AGENTS.md:** Serves as the project-level context, detailing architecture (Clean Architecture), key patterns (Hilt, StateFlow, Apollo), and conventions.
- **Agent Skills:** Specific Markdown files (in `.agents/skills/`) that teach the AI a precise workflow, acting as runbooks rather than simple templates.
- **Scaffolding Skills:** High-leverage skills like `create-compose-screen` (which generates 6-8 files following exact patterns) and `create-feature-module`.
- **Migration Skills:** Address large-scale changes, exemplified by `material3-migration` (mapping 60+ components) and `compose-viewmodel-migration`.
- **Pattern Enforcement Skills:** Ensure adherence to subtle rules, such as `viewmodel-flags-usage` (checking flags only at init) and `source-referrer-tracking`.
- **Workflow Skills:** Handle complex, repetitive tasks like `add-deeplink` (following specific ordering rules) and `write-unit-tests` (enforcing Given/When/Then structure).
- **Agent Generation:** Skills can be written by an Agent itself by observing existing code, with PR examples being the fastest way to ground the pattern.

## Why it matters
Software engineers and data practitioners working on projects with strong, non-standardized conventions should care because these skills eliminate code drift, ensuring every piece of code looks structurally identical, which dramatically improves review time and development speed.
