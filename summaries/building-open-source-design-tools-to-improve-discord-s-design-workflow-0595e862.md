---
title: "Building open-source design tools to improve Discord’s design workflow"
article: "building-open-source-design-tools-to-improve-discord-s-design-workflow-0595e862.md"
source: "Discord Engineering"
url: "https://discord.com/blog/building-open-source-design-tools-to-improve-discords-design-workflow"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:02:11+00:00"
---

# Summary: Building open-source design tools to improve Discord’s design workflow

## Summary
Discord built several open-source Figma plugins to streamline and improve their design workflow, driven by the need to manage complex tasks like dual-theme design and design consistency. Key tools include Auto Theme, which automates theme switching, and Design Lint, which checks for style inconsistencies. These tools significantly reduce repetitive work, prevent design debt, and enhance the developer/designer handoff process, allowing designers to focus on higher-level creative tasks.

## Key points
- **Auto Theme:** A Figma plugin that automatically applies light/dark theme colors by looping over selected layers and applying user-defined color mappings.
- **Design Lint:** A plugin that checks designs for missing styles (design tokens/variables), inconsistent typography, and mismatched border-radius.
- **Table of Contents:** Automatically generates a cover page listing all file pages with placeholder links, solving navigation issues in large files.
- **Inspector:** Displays meta-information (name, ID, layer type, etc.) for selected layers, functioning like developer tools for Figma.
- **Benefits:** Automation of repetitive tasks, preventing design debt, and improving the developer/designer handoff.
- **Availability:** All tools are open-source and can be installed directly from the Figma plugin page.

## Why it matters
Software engineers and data practitioners should care because these tools demonstrate how design tooling can mirror development best practices (like linting and scaffolding) to ensure design artifacts are production-ready, reducing friction in the engineering pipeline.
