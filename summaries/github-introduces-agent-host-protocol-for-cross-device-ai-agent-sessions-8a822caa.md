---
title: "Github Introduces Agent Host Protocol for Cross-Device AI Agent Sessions"
article: "github-introduces-agent-host-protocol-for-cross-device-ai-agent-sessions-8a822caa.md"
source: "InfoQ"
url: "https://www.infoq.com/news/2026/12/github-agent-host-protocol/?utm_campaign=infoq_content&utm_source=infoq&utm_medium=feed&utm_term=global"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:12:54+00:00"
---

# Summary: Github Introduces Agent Host Protocol for Cross-Device AI Agent Sessions

## Summary
GitHub introduced the Agent Host Protocol (AHP), an open protocol designed to allow AI agent sessions to persist across various devices, applications, and cloud environments. AHP separates agent sessions from individual clients, enabling seamless continuity, which was a limitation in previous implementations like Copilot within VS Code. The protocol uses URI-identified channels, maintains reducer-based state, and allows clients to replay actions after network interruptions, successfully demonstrating a session moving from a Copilot app to a phone to VS Code.

## Key points
- AHP enables AI agent sessions to continue across editors, applications, mobile devices, and cloud environments.
- It separates agent sessions from individual clients, addressing limitations where agents stopped when the editor closed or restarted.
- Channels are identified by URIs, with required channels being root, session, and chat.
- State is maintained using a reducer-based model, with clients sending ordered actions to the host.
- GitHub developed independent host implementations in TypeScript (for VS Code) and Rust (for the cloud).
- The protocol handles network interruptions by allowing clients to replay queued actions for host reconciliation.
- A workflow example showed a session moving from the Copilot app $\rightarrow$ phone $\rightarrow$ VS Code to create a pull request.
- AHP libraries are available in Rust, TypeScript, Kotlin, Swift, .NET, and Go, and the protocol is an open standard.

## Why it matters
Software engineers and data practitioners should care because AHP provides a standardized, robust mechanism for building AI experiences that offer true session persistence across heterogeneous platforms. This solves critical challenges related to continuity of work and preserving task intent in long-running AI interactions.
