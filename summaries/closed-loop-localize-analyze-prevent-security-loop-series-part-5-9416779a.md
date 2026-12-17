---
title: "Closed Loop: Localize, Analyze, Prevent - Security Loop Series, Part 5"
article: "closed-loop-localize-analyze-prevent-security-loop-series-part-5-9416779a.md"
source: "Cisco Blogs"
url: "https://blogs.cisco.com/cisco-devnet/security-loop-closed-loop-part-5"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:47:06+00:00"
---

# Summary: Closed Loop: Localize, Analyze, Prevent - Security Loop Series, Part 5

## Summary
This article details a "closed loop" security process combining three tools—Antares (localization), Foundry (analysis), and CodeGuard (prevention)—to address security advisories comprehensively. The system first uses Antares to narrow down likely vulnerable files, then Foundry rigorously analyzes those files using an LLM to confirm findings, and finally, CodeGuard embeds learned rules into AI assistants to prevent recurrence. In a demonstration on PyGoat, this loop confirmed 23 out of 25 findings with 30% fewer tokens than a full sweep, proving the efficiency of the integrated approach.

## Key points
- **Antares:** Cisco's 1B-parameter localization model that investigates a repository locally to return a ranked shortlist of likely-vulnerable files (e.g., 22 seconds for PyGoat).
- **Foundry:** A governed harness that uses an LLM to analyze code, requiring citations to resolve against disk bytes for confirmed findings.
- **CodeGuard:** Implements security rules directly inside AI coding assistants, preventing the introduction of known bugs.
- **The Loop Flow:** Advisory $\rightarrow$ Antares (shortlist) $\rightarrow$ Foundry (verified findings) $\rightarrow$ Lessons flow back $\rightarrow$ Foundry sharpens (detection rules) $\rightarrow$ CodeGuard prevents (prevention rules).
- **Efficiency:** Localized analysis on PyGoat required only 295,189 Foundry tokens to confirm 23 findings, compared to 420,358 tokens for a full sweep.
- **Scope Management:** The system expands Antares' picks to their directory neighborhood to optimize Foundry's expensive analysis spend.
- **Operating Envelope:** Antares struggles on large repositories (accuracy drops significantly above 10 MB), suggesting skipping Antares for a full Foundry run in those cases.

## Why it matters
Software engineers and data practitioners should care because this closed-loop system provides speed (localization), accuracy (governed analysis), and long-term resilience (prevention) when dealing with security advisories. It allows teams to move from knowing *what* bug exists to knowing *where* it is, *if* it's real, and ensuring it never comes back.
