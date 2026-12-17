---
title: "How Uber Built an Agentic System to Automate Design Specs in Minutes"
article: "how-uber-built-an-agentic-system-to-automate-design-specs-in-minutes-3dbb7704.md"
source: "Uber Engineering"
url: "https://www.uber.com/blog/automate-design-specs/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:31:45+00:00"
---

# Summary: How Uber Built an Agentic System to Automate Design Specs in Minutes

## Summary
Uber built uSpec, an agentic system utilizing Figma Console MCP to automate the generation of design component specifications from Figma files in minutes. This system crawls component structures and compiles data to produce complete spec pages, covering anatomy, API, properties, and accessibility across multiple platforms. This automation transforms a manual, weeks-long documentation task into a rapid, consistent process, allowing Uber's design systems team to maintain accuracy at scale.

## Key points
- **System:** uSpec, an agentic system connecting an AI agent in Cursor® to Figma® via Figma Console MCP.
- **Process:** Users share a Figma link and context; the agent reads the file and renders the finished spec page directly in Figma.
- **Data Extraction:** The agent extracts component structure, design tokens, variables, and styles directly from the Figma file.
- **Agent Skills:** Dedicated skills handle specific documentation sections (e.g., Anatomy, API, Color annotation, Screen reader).
- **Local Execution:** The entire pipeline runs locally, ensuring proprietary design data never leaves the organization's network.
- **Scale:** The system supports hundreds of components across 7 implementation stacks (e.g., UIKit™, SwiftUI™, Web React®).
- **Speed/Accuracy:** A full screen reader spec covering 3 platforms can generate in under 2 minutes with high accuracy by reading real Figma data.
- **Mechanism:** The MCP enables the agent to crawl the component tree, interpreting data beyond simple screenshot analysis.

## Why it matters
Software engineers and data practitioners working with large design systems should care because this solution provides a scalable, automated method to ensure design specifications are always accurate and up-to-date. It frees up designers from tedious documentation work to focus on high-value design tasks.
