---
title: "What Slash Commands Actually Do"
article: "what-slash-commands-actually-do-b559b756.md"
source: "Gusto Engineering"
url: "https://engineering.gusto.com/what-slash-commands-actually-do-76cf4c288f5c?source=rss----645edd256348---4"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:40:14+00:00"
---

# Summary: What Slash Commands Actually Do

## Summary
Slash commands in systems like Claude Code are not monolithic; they operate through four distinct mechanisms that determine billing, hook firing, and execution. These mechanisms include literal prompts, bundled skills, local commands, and on-disk markdown files. While most commands are free, literal prompts and bundled skills cost tokens, and even local commands can incur costs if they perform side calls, though `/login` remains free. Understanding these types is crucial because they dictate whether a command is treated as a prompt for the LLM.

## Key points
- Four command types exist: literal prompts (e.g., `/init`), bundled skills (e.g., `/debug`), local commands (e.g., `/login`), and on-disk markdown files (custom commands).
- Only literal prompts, bundled skills, and on-disk markdown files build a prompt that can be sent to the model.
- Literal prompts and bundled skills are the primary sources of token costs for built-in commands.
- Local commands like `/login` are free, but others like `/compact` or `/rename` can trigger side calls that cost tokens.
- The four invocation paths are: Literal prompt, Bundled skill, Local command, and On-disk markdown.
- Classic hooks (like `UserPromptSubmit`) fire for the three prompt-building paths, but not for local commands.
- Mods introduce a `command.run` event that fires for *all* slash commands, including local ones.
- Custom commands (on-disk markdown) are now often steered toward being skills (`skills/*/SKILL.md`) rather than legacy `.claude/commands/*.md`.

## Why it matters
Software engineers and data practitioners should care because the command type dictates whether their custom hooks fire, whether they are billed for tokens, and how they should architect their interactions with the LLM.
