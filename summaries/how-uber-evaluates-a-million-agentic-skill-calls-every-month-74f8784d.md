---
title: "How Uber Evaluates A Million Agentic Skill Calls Every Month"
article: "how-uber-evaluates-a-million-agentic-skill-calls-every-month-74f8784d.md"
source: "ByteByteGo (System Design Newsletter)"
url: "https://blog.bytebytego.com/p/how-uber-evaluates-a-million-agentic"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:22:29+00:00"
---

# Summary: How Uber Evaluates A Million Agentic Skill Calls Every Month

## Summary
Uber manages over 5K agentic "skills," which package reusable workflows for AI agents, resulting in more than a million skill calls monthly. The evaluation system combines real usage data, dedicated tests, controlled comparisons, and human feedback to assess skill quality. This comprehensive approach ensures that agents perform reliably, even when facing issues like choosing wrong tools or following inefficient processes.

## Key points
- Skills package reusable workflows, separating an agent's general abilities from its specific knowledge of a workspace.
- A skill is stored as a directory containing a `SKILL.md` file, supporting progressive loading of name, description, instructions, and references.
- Skills are managed in a Git repository and categorized into Domain, Core, and Always-on tiers, with quality expectations increasing with broader distribution.
- Uber uses a command-line tool, `aifx`, to distribute skills across various agent applications (e.g., Claude Code, Codex).
- Skill definition starts with a specification (goal, expected outputs, etc.), which is compiled into concrete instructions and tests.
- Evaluation assesses two dimensions: the **outcome** (e.g., correct answer) and the **trajectory** (e.g., correct tool usage and recovery).
- The recommended evaluation suite composition is 5% Golden Cases, 80% Real Prompts, and 15% Author-Judged Cases.
- Evaluations run in controlled environments using background agent platforms and LLMs as judges, supported by human annotations.

## Why it matters
Software engineers and data practitioners building agentic systems should care because Uber's framework provides a robust, scalable blueprint for defining, managing, and rigorously testing reusable AI capabilities.
