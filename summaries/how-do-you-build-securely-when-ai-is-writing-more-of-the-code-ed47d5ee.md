---
title: "How do you build securely when AI is writing more of the code?"
article: "how-do-you-build-securely-when-ai-is-writing-more-of-the-code-ed47d5ee.md"
source: "GitHub Blog (Engineering)"
url: "https://blog.github.com/security/application-security/how-do-you-build-securely-when-ai-is-writing-more-of-the-code/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:22:28+00:00"
---

# Summary: How do you build securely when AI is writing more of the code?

## Summary
GitHub integrates static and AI-powered security analysis to ensure code is secure even when AI is writing the majority of it. Between January and October 2026, GitHub detected over 200 million vulnerabilities, marking a 100% year-over-year increase, highlighting the need for scalable security. The process involves continuous checks from local agent reviews through pull request analysis to broader repository scans. This integrated approach provides multiple opportunities to find vulnerabilities and apply fixes within the developer's existing workflow.

## Key points
- **Local Security Review:** Run `/security-review` on active changes to get prioritized findings and remediation suggestions before opening a pull request.
- **CodeQL:** Builds a code database and runs precise queries, serving as the foundation for pull request checks.
- **AI Scanning:** Uses agents to explore the repository, investigating unfamiliar attack patterns and business logic outside of CodeQL's predefined queries.
- **Standard AI Scan:** Scans the default branch for risks in older, untouched code, using a proprietary harness to select files for examination.
- **Deep Scan:** A more thorough scan (powered by Codename MDASH) intended for high-attention situations like critical releases or audits.
- **Integration:** All scan types share a common backlog and support agentic autofix workflows.
- **Workflow:** The checks cover the entire lifecycle: local changes $\rightarrow$ pull requests $\rightarrow$ existing codebase.

## Why it matters
Software engineers and data practitioners should care because AI agents can unintentionally introduce vulnerabilities, and relying on a single check is insufficient for comprehensive security. These integrated tools provide a clear path from finding a risk to applying a reviewed fix within the development environment.
