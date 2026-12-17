---
title: "How Spotify Used Portal to Reduce Claude Code Tokens by 90%"
article: "how-spotify-used-portal-to-reduce-claude-code-tokens-by-90-c4edc79a.md"
source: "ByteByteGo (System Design Newsletter)"
url: "https://blog.bytebytego.com/p/how-spotify-used-portal-to-reduce"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:27:57+00:00"
---

# Summary: How Spotify Used Portal to Reduce Claude Code Tokens by 90%

## Summary
Spotify implemented a system called Portal to optimize token usage when using Claude as an AI coding agent. The core idea is to delegate specific tasks, like reading large files or generating boilerplate code, to a cheaper worker model (like Gemini 2.5 Flash). This approach resulted in a 90% reduction in Claude tokens during bulk-reading scenarios. Portal manages these specialized "modes" (like bulk-reader and code-writer) to intelligently route work, allowing Claude to focus on high-level reasoning while offloading repetitive I/O tasks.

## Key points
- **Problem:** Coding agents consume thousands of tokens reading files or generating repetitive code, even for small changes.
- **Solution:** Spotify introduced Portal to route work to specialized, cheaper worker models.
- **Bulk-Reader Mode:** A local script sends files to the worker, which returns a focused, structured summary instead of raw content, reducing context size for Claude.
- **Code-Writer Mode:** The worker generates code based on a specification and a reference file, returning raw code without prose, which can be written directly to disk.
- **Architecture:** Portal is a managed developer portal built on Backstage, hosting named agent configurations ("modes").
- **Delegation:** Claude acts as the main agent, delegating narrow tasks to the worker model.
- **Efficiency:** The system achieved a 90% reduction in Claude tokens across bulk-reading scenarios.

## Why it matters
Software engineers and data practitioners working with large-scale AI coding agents should care because this pattern provides a direct, measurable path to reducing inference costs and improving the efficiency of agentic workflows.
