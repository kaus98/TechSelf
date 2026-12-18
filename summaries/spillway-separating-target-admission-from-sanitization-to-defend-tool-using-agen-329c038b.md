---
title: "SPILLWAY: Separating Target Admission from Sanitization to Defend Tool-Using Agents against Prompt Injection"
article: "spillway-separating-target-admission-from-sanitization-to-defend-tool-using-agen-329c038b.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2611.07222"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:18:33+00:00"
---

# Summary: SPILLWAY: Separating Target Admission from Sanitization to Defend Tool-Using Agents against Prompt Injection

## Summary
SPILLWAY defends tool-using agents against prompt injection by employing a deterministic, hybrid defense that separates target admission (egress) from content sanitization (ingress). The egress floor admits a tool call if its target is either in the user's task or is a "taint-novel" value found in a typed tool output but not in the user's task. Across three backbones, SPILLWAY achieved zero attack success under the standard injection template and maintained high utility, leading tested defenses in mean under-attack utility.

## Key points
- **Egress Floor (Target Admission):** Deterministically admits a call if every target value in tool output but not in the user's task is typed in the index $I$ or covered by a fixed delegation rule.
- **Ingress Sanitizer:** Deterministically removes instruction-like regions from untrusted tool output before the model reads them, retaining them as evidence spans ($S$).
- **Local Judge:** Re-examines only calls refused by the floor, recovering utility for targets outside the removed spans ($S$).
- **Zero Attack Success:** Under AgentDojo's standard template, SPILLWAY achieves zero attack success on every backbone-by-suite cell.
- **Performance:** Achieves zero attack success with no defense-triggered backbone re-run and under one added model call, significantly faster than defenses like MELON, Progent, and DRIFT.
- **Typed Identity:** The egress check relies on a set lookup over identities read from typed tool returns before serialization.
- **Two-View Recovery:** The fail-closed mechanism ensures that only refused calls whose target is outside $S$ reach the judge for potential recovery.

## Why it matters
Software engineers and data practitioners building agentic systems should care because SPILLWAY provides an auditable, high-utility refusal floor against indirect prompt injection, ensuring agents act reliably on user intent even when injected instructions are present.
