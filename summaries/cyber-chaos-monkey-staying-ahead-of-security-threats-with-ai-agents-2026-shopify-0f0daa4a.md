---
title: "Cyber Chaos Monkey: Staying ahead of security threats with AI agents (2026) - Shopify"
article: "cyber-chaos-monkey-staying-ahead-of-security-threats-with-ai-agents-2026-shopify-0f0daa4a.md"
source: "Shopify Engineering"
url: "https://shopify.engineering/cyber-chaos-monkey"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:52:46+00:00"
---

# Summary: Cyber Chaos Monkey: Staying ahead of security threats with AI agents (2026) - Shopify

## Summary
Shopify developed the Cyber Chaos Monkey (CCM), an agentic vulnerability hunter that runs live against its production infrastructure to proactively find security flaws. CCM leverages frontier AI models, fed with comprehensive system knowledge, to execute tens of thousands of offensive engagements, resulting in dozens of impactful findings without causing outages. This system applies chaos engineering to security by deliberately attacking production systems to maintain a significant informational advantage over external adversaries.

## Key points
- CCM is a graph-engineered agentic bug-bounty researcher with access to source code, threat intelligence, past reports, and infrastructure records.
- The system is architecturally divided into two components: Discovery and Sandbox.
- CCM engagements follow a six-step process: Idea $\rightarrow$ Discovery (refinement) $\rightarrow$ Sandbox (testing) $\rightarrow$ Hands-on testing (including live requests) $\rightarrow$ Reporting $\rightarrow$ Discovery (feedback loops).
- Technical controls include containerization, least privilege, a credential proxy, and strict egress controls (allowlist on nginx).
- Alignment risks are managed via strict Rules of Engagement (RoE) and a novel Two-Person Integrity (TPI) system using a separate "judge" agent.
- The TPI mechanism involves a "judge" agent reading session logs from the "executor" agent and instantly killing it if risky behavior is detected.

## Why it matters
Software engineers and data practitioners should care because CCM demonstrates a powerful, scalable method for leveraging AI to stay ahead of rapidly increasing vulnerability discovery rates. It shows how deep system knowledge, when combined with frontier models, creates a significant asymmetric advantage in security testing.
