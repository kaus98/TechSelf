---
title: "How two engineer side projects became the agent taking action inside Dropbox"
article: "how-two-engineer-side-projects-became-the-agent-taking-action-inside-dropbox-13e4297a.md"
source: "Dropbox Tech Blog"
url: "https://dropbox.tech/machine-learning/how-two-engineer-side-projects-became-the-agent-taking-action-inside-dropbox"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:31:34+00:00"
---

# Summary: How two engineer side projects became the agent taking action inside Dropbox

## Summary
The core idea is to build an agentic system within Dropbox that allows AI to move beyond simple drafting to taking actionable tasks on a user's files, such as organizing folders or renaming files. This was achieved by merging two engineer experiments: one focusing on a sandbox environment and the other on a desktop application interface. The outcome is a fully integrated workspace where agents can operate on Dropbox files while maintaining user control through review, approval, and undo capabilities.

## Key points
- The agent system allows users to request tasks like organizing folders, renaming files, and preparing materials to share directly within Dropbox.
- The system integrates an isolated workspace (sandbox) to run software and a graphical interface for user interaction and review.
- Daniel's experiment utilized a sandbox connected via `rclone` to allow an agent to work with files outside the web experience.
- Rich's experiment focused on the desktop app, providing usability, permission controls, and integration with folder pickers and revision history.
- The communication protocol uses structured JSON-RPC messages organized into *threads*, *turns*, and *items*.
- The system features a "trusted host layer" outside the sandbox that enforces permissions and manages file access requests.
- The workspace utilizes Ubuntu and runs in Dropbox data centers, leveraging QEMU to spin up fresh VMs in tens of milliseconds.
- A proxy and `host_tools` ensure all outgoing requests are checked for allowed destinations and operations before execution.

## Why it matters
Software engineers and data practitioners should care because this demonstrates a robust pattern for deploying AI agents, providing a blueprint for building controlled, auditable, and user-controllable AI actions directly into existing enterprise workflows.
