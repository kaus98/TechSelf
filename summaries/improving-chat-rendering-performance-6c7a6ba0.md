---
title: "Improving Chat Rendering Performance"
article: "improving-chat-rendering-performance-6c7a6ba0.md"
source: "Twitch Engineering Blog"
url: "https://blog.twitch.tv/en/2016/08/08/improving-chat-rendering-performance-1c0945b82764/"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:23:47+00:00"
---

# Summary: Improving Chat Rendering Performance

## Summary
Twitch improved its chat rendering performance to combat frame drops caused by rendering numerous chat lines dozens of times per second. The investigation revealed that initial message rendering could take over 200ms, leading to choppy video, especially in busy chat rooms. Key solutions included batching message updates (halving render time), removing extraneous component calls, and optimizing computed properties, resulting in significant performance gains.

## Key points
- The core issue was rendering chat lines dozens of times per second on the client using Ember.
- Initial message rendering could exceed 200ms, causing frame skips when TMI sent tens of messages per second.
- **Batching Message Updates:** Buffering messages for 100ms reduced render events and halved the time taken to render lines.
- **Removing Extraneous Component Calls:** Moving conditional logic from `chat/chat-line.hbs` to `chat/chat-display.hbs` streamlined rendering.
- **Pure CSS Tooltips:** Replacing heavy jQuery-reliant `tipsy-wrapper` components with pure CSS dramatically improved render times.
- **Removing Computed Properties:** Replacing computed properties with Getter classes reduced dependency bookkeeping and recalculation overhead.
- Removing computed properties for 100 messages reduced render time by over 10%.
- Future steps include upgrading Ember and deferring non-rendering code (like user activity tracking).

## Why it matters
Software engineers and data practitioners working on high-throughput, real-time UIs should care because this demonstrates concrete, multi-faceted techniques for optimizing rendering pipelines. These methods—batching, component simplification, and property optimization—are directly applicable to achieving smooth user experiences.
