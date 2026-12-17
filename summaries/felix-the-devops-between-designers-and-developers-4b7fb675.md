---
title: "Felix, the “DevOps” between designers and developers"
article: "felix-the-devops-between-designers-and-developers-4b7fb675.md"
source: "Groupon Product and Engineering"
url: "https://medium.com/groupon-eng/felix-the-devops-between-designers-and-developers-c2976572e9f?source=rss----5c13a88f9872---4"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:07:29+00:00"
---

# Summary: Felix, the “DevOps” between designers and developers

## Summary
Felix, Groupon's design system, has dramatically improved product development efficiency by establishing reusable components and usage guidelines. Key features include using Design Tokens to support multiple brands and platforms, and integrating extensive automation across token updates, component publishing, and design testing. The outcome is a faster, more consistent development cycle, allowing features that once took 2-3 sprints to be completed in a single sprint.

## Key points
- Felix serves as Groupon's design system, enabling faster and better product experiences at scale.
- It facilitates collaboration between Designers, Developers, and Product Managers, mirroring DevOps principles.
- Design Tokens are used as a shared language, codifying design decisions (e.g., colors) for both design and development.
- The system utilizes a decentralized, internal open-source team model, with contributors dedicating 20% of their time.
- Automation pipelines handle updating and publishing Design Tokens from a Google Spreadsheet to GitHub PRs.
- Designers can submit SVG files directly via GitHub PRs, triggering automatic CI/CD publishing and PNG generation.
- A plugin allows for automated design testing by checking if component properties adhere to defined Design Token ranges at runtime.
- A central documentation website (Docsite) provides a single source of truth for tokens, components, and usage.

## Why it matters
Software engineers and data practitioners should care because Felix provides the standardized, automated infrastructure necessary to build, test, and maintain consistent user interfaces across complex, multi-brand platforms.
