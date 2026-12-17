---
title: "How we built the new Table of Contents feature"
article: "how-we-built-the-new-table-of-contents-feature-73b6aa7c.md"
source: "Medium Engineering"
url: "https://medium.engineering/how-we-built-the-new-table-of-contents-feature-c3825d8c279d?source=rss----2817475205d3---4"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:32:59+00:00"
---

# Summary: How we built the new Table of Contents feature

## Summary
The article details the development of a new, dynamic Table of Contents (TOC) feature for Medium stories, moving beyond a simple copy of a popular Chrome extension. The key shift was building the TOC based on the post's content at render time, rather than statically injecting it, which solved issues with revision tracking and dynamism. The final implementation provides a smooth, scroll-aware TOC, complete with edge case handling like full-width images and long lists, resulting in a superior reader experience.

## Key points
- The initial approach copied the functionality of a popular Chrome extension, adding a button to the editor's popup menu.
- The initial injection method mutated the post directly, which was problematic for Medium's revision model and felt static.
- The dynamic solution builds the TOC by analyzing the post's body model at render time, honoring the final rendered state.
- The `buildTableOfContents` function handles nesting, recognizing H2/H3 as top-level and H4 as sub-headings.
- The final desktop UX features a right-margin TOC that scrolls with the content and highlights the current heading.
- Edge cases addressed include full-width images (using a translucent background), single-heading posts (hiding the TOC), and long posts (implementing a sliding window).
- A separate mobile solution was required due to margin constraints, contrasting with the desktop experience.
- Unlike the extension, Medium can now track usage metrics for the built-in TOC.

## Why it matters
Software engineers and data practitioners should care because this showcases a robust pattern for building dynamic UI features by prioritizing runtime data processing over static pre-rendering, while also detailing the necessary UX considerations for different viewports (desktop vs. mobile).
