---
title: "How our universal content processing platform Riviera evolved for AI and beyond"
article: "how-our-universal-content-processing-platform-riviera-evolved-for-ai-and-beyond-e9e103bd.md"
source: "Dropbox Tech Blog"
url: "https://dropbox.tech/infrastructure/how-our-universal-content-processing-platform-riviera-evolved-for-ai-and-beyond"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:26:17+00:00"
---

# Summary: How our universal content processing platform Riviera evolved for AI and beyond

## Summary
Riviera is Dropbox's universal content processing platform, which evolved from an internal file preview service into a shared, scalable infrastructure supporting numerous product features. It handles complex content transformations for over 300 file formats, producing output equivalent to 8 years of video daily. By adopting a reusable transformation model and a plugin architecture, Riviera now exposes its capabilities via API and Model Context Protocol tools, allowing external developers to build on this robust foundation.

## Key points
- Riviera supports transformations for over 300 file formats, generating massive amounts of content daily.
- The architecture separates coordination (request validation/caching) from execution (backend workers), allowing for easy extension.
- The platform utilizes a reusable transformation model (e.g., converting a presentation to PDF, then PDF to image) instead of one-off pipelines.
- Adoption grew internally across products like Search, Replay, Sign, and Dash before being opened externally.
- The plugin model allows product teams to contribute new transformations without modifying the core infrastructure.
- Dash's integration created a new demand, requiring Riviera to handle complex document preparation for AI models.
- Capabilities are now accessible to developers via a public API and Model Context Protocol (MCP) tools.

## Why it matters
Software engineers and data practitioners should care because Riviera provides a battle-tested, scalable infrastructure for content transformation, enabling them to rapidly build AI applications, document workflows, and content management systems.
