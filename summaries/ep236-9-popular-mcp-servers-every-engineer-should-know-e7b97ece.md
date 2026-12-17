---
title: "EP236: 9 Popular MCP Servers Every Engineer Should Know"
article: "ep236-9-popular-mcp-servers-every-engineer-should-know-e7b97ece.md"
source: "ByteByteGo (System Design Newsletter)"
url: "https://blog.bytebytego.com/p/ep236-9-popular-mcp-servers-every"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:05:39+00:00"
---

# Summary: EP236: 9 Popular MCP Servers Every Engineer Should Know

## Summary
This article provides a system design refresher covering several key topics, including 9 popular MCP servers for AI agents, three deployment strategies (Blue-Green, Canary, Rolling), and 9 distributed systems patterns. A core concept highlighted is that `git revert` creates a new commit to undo changes rather than rewriting history, which causes conflicts when later commits have modified the same lines being reverted. These concepts are crucial for building robust, scalable, and maintainable software systems.

## Key points
- **MCP Servers:** Agents use MCP servers to access external tools, categorized into Browser/web, Code/files, Docs/design, and Prod/data.
- **Deployment Strategies:**
    - **Blue-Green:** Maintains two identical environments; traffic is switched entirely once the new version (Green) is ready.
    - **Canary:** Redirects only a small percentage of traffic to the new version for observation before a full switch.
    - **Rolling:** Replaces the old version incrementally across instances until all run the new version.
- **Distributed Patterns:** Include Replication, Sharding, Consistent Hashing, PubSub, Circuit Breaker, Retry with backoff, Leader Election, Quorum Read/Write, and Saga.
- **Git Revert:** It creates a new commit to undo changes, which triggers conflicts when later commits have altered the same lines as the commit being reverted.
- **AI Evaluation:** The article promotes a workshop on writing evaluations to verify agent actions, a skill now part of interviews at companies like Anthropic, Meta, and Google.

## Why it matters
Software engineers and data practitioners should care because these patterns and concepts are foundational to designing reliable microservices, deploying updates safely, and building capable AI agents.
