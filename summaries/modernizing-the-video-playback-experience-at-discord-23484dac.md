---
title: "Modernizing the Video Playback Experience at Discord"
article: "modernizing-the-video-playback-experience-at-discord-23484dac.md"
source: "Discord Engineering"
url: "https://discord.com/blog/modernizing-the-video-playback-experience-at-discord"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:53:16+00:00"
---

# Summary: Modernizing the Video Playback Experience at Discord

## Summary
Discord modernized its video playback experience by refactoring two existing video players into a single, shared foundation called the Discord Video Player (DVP). The team achieved this by analyzing and decoupling components, resulting in up to a 94% reduction in the code maintenance burden for each product. The outcome includes a polished, reusable player supporting features like variable speed playback, with initial rollout covering Quests, Clips, and attachment videos.

## Key points
- Four separate video player implementations were identified, including the common attachments player and the feature-rich Quest player.
- The refactoring started with the Quest player, which was chosen for its rich functionality and more contained surface area.
- The process involved writing 60 new unit tests and 7 new Playwright end-to-end tests for the Quest player.
- A single shared interface was designed to be targeted by both the existing Quest player and the new DVP.
- The team never rewrote the player entirely; instead, they analyzed and refactored every subcomponent to ensure reusability.
- Key metrics showed that after the swap, all metrics (Quests starts, completions, claims) remained within 0.1% of the old player.
- DVP supports features like a fully animated playhead, controls for any size, and stable time indicators using `font-variant-numeric: tabular-nums`.
- The DVP utilizes render props and an extendable button API to allow products like Clips to easily add custom UI.

## Why it matters
Software engineers and data practitioners should care because this process provides a blueprint for large-scale, high-impact refactoring, demonstrating how to achieve massive code reuse while maintaining feature parity and polish.
