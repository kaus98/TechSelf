---
title: "Building secure mobile apps in the agentic era (2026) - Shopify"
article: "building-secure-mobile-apps-in-the-agentic-era-2026-shopify-9f61c597.md"
source: "Shopify Engineering"
url: "https://shopify.engineering/secure-agentic-apps"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:42:11+00:00"
---

# Summary: Building secure mobile apps in the agentic era (2026) - Shopify

## Summary
To maintain security while shipping 11x more code in the agentic era, Shopify implemented a structured approach to mobile application security. This involves mapping the entire attack surface, codifying security best practices into "skills," and breaking down reviews into small, manageable checks. This system allows for daily reviews of changes and continuous monitoring against external security news, ensuring security keeps pace with rapid development.

## Key points
- **Attack Surface Mapping:** For each app, a list of security-sensitive components (deep links, WebViews, stored data, etc.) is maintained, each with a verdict (Fix, Tradeoff, Secure, Fixed, Debug only).
- **Skills Definition:** Security knowledge is formalized into skills, derived from OWASP MASVS/MASTG and internal incident learnings, which are reusable across tools and agents.
- **Small Review Scope:** Reviews focus on individual items (e.g., one deep link) rather than the whole app, allowing models to operate on defined problem spaces.
- **Daily Review Cycle:** Frontier models review changes daily, comparing the latest commit against the accepted map, judging each change, and running a secondary pass for uncovered issues.
- **External Monitoring:** Agents regularly read security news to check every mapped item against industry-wide vulnerabilities, providing briefings on relevant updates.
- **Incident Learning:** Every handled incident leads to an update in the skills, strengthening future checks against that class of problem.
- **Integration:** These checks run alongside the agentic vulnerability scanner, Dispatch, which finds and proves vulnerabilities in changed code.

## Why it matters
Software engineers and data practitioners building mobile apps with AI agents should care because this framework provides a scalable, systematic way to ensure security keeps pace with massive code throughput. It moves security from reactive scanning to proactive, knowledge-driven enforcement.
