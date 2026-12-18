---
title: "Investigating Discord’s React Memory Leak"
article: "investigating-discord-s-react-memory-leak-643fa751.md"
source: "Discord Engineering"
url: "https://discord.com/blog/investigating-discords-react-memory-leak"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:25:55+00:00"
---

# Summary: Investigating Discord’s React Memory Leak

## Summary
Discord experienced memory leaks after upgrading React from 16.5 to 16.7, and subsequently after upgrading to 16.8, which introduced hooks. The investigation revealed that the leaks were primarily caused by retained React Fiber nodes and detached DOM elements, often related to the Fiber architecture. After initial fixes, Discord implemented a patch to clear DOM-to-fiber references on unmount, allowing them to safely use hooks while mitigating the performance impact.

## Key points
- The initial leak was observed after upgrading from React 16.5 to 16.7, which was quickly reverted.
- The memory leak was consistently observable by navigating between two Discord channels using the V8 memory inspector.
- The primary offenders were React Fiber nodes and detached DOM elements.
- Initial fixes involved opening a PR to clear `nextEffect` and `stateNode` references on unmount, which mitigated the issue but didn't fully resolve it.
- A specific fix was implemented by replacing `react-async-component` with `React.lazy` to address re-rendering issues.
- The final solution involved applying a patch to clear DOM-to-fiber references on unmount within a forked React version.
- Best practices identified include not referencing DOM nodes directly in props or state, and fixing even small leaks due to the Fiber implementation.

## Why it matters
Software engineers and data practitioners working with large-scale React applications should care because this demonstrates the complexity of memory management within React Fiber, even when using standard upgrades. It highlights the necessity of deep debugging and employing risk management techniques like timeboxing to resolve elusive memory leaks.
