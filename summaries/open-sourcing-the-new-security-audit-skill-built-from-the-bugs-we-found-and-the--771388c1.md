---
title: "Open-sourcing the new security-audit skill: Built from the bugs we found and the ones we missed"
article: "open-sourcing-the-new-security-audit-skill-built-from-the-bugs-we-found-and-the--771388c1.md"
source: "Cloudflare Blog"
url: "https://blog.cloudflare.com/new-security-audit-skill/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:59:16+00:00"
---

# Summary: Open-sourcing the new security-audit skill: Built from the bugs we found and the ones we missed

## Summary
Cloudflare has released an improved, open-sourced security audit harness, designed to run on any modern frontier model without needing specialized cyber models. This new version is significantly more efficient than its predecessor and functions as a comprehensive harness rather than just a skill. Testing showed it found seven out of ten pre-existing real bugs in Cloudflare's repos, and it consistently achieved near 90% agreement on findings when run twice. The outcome is a powerful, scalable tool that helps teams move beyond fixing individual bugs to enforcing underlying code invariants.

## Key points
- The new harness runs on any modern frontier model, requiring no special cyber model access.
- A full audit of a typical service costs between $15 and $100 in model spend.
- The harness uses code-based logic (scripts) to plan, split, merge, and report, rather than relying solely on the model.
- It employs multiple reviewers in passes: following existing code, and checking for missing checks.
- A separate checker validates findings by establishing input control and prerequisites, reporting "unclear" if it cannot settle.
- The knowledge base is built from Cloudflare's internal history, public CVEs/HackerOne reports (nearly 500 classes), and a benchmark of 451 cases.
- It can accept a threat model file and includes a mode for reviewing single changes in CI.
- It ranks findings by severity and attempts to semantically rate them based on immediate attacker capability.

## Why it matters
Software engineers and data practitioners should care because this tool automates the complex, tedious work of vulnerability discovery and chaining, allowing teams to focus on fixing fundamental code invariants. It provides a scalable defense mechanism against AI-assisted attackers who are rapidly finding and exploiting weaknesses.
