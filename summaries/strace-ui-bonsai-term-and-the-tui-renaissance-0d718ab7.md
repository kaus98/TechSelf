---
title: "strace-ui, Bonsai_term, and the TUI renaissance"
article: "strace-ui-bonsai-term-and-the-tui-renaissance-0d718ab7.md"
source: "Jane Street Tech Blog"
url: "https://blog.janestreet.com/strace-ui-bonsai-term-and-the-tui-renaissance/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:19:31+00:00"
---

# Summary: strace-ui, Bonsai_term, and the TUI renaissance

## Summary
The article details the resurgence of Terminal User Interfaces (TUIs) driven by tools like `strace-ui` and the framework `Bonsai_term`. `strace-ui` enhances the utility of `strace` by providing an interactive UI with features like filtering and enhanced DNS resolution. `Bonsai_term` allows developers to build these TUIs declaratively using Bonsai's state management, which is particularly well-suited for AI-assisted development due to its closed-loop testing capabilities. These factors have led to a "renaissance," resulting in a proliferation of new, polished terminal applications.

## Key points
- **strace-ui:** Turns `strace` into an interactive TUI, offering features like interactive filtering, jumping between syscalls by File Descriptor (FD), and enhanced DNS resolution (e.g., `14<TCP:[hostname:port->hostname:port]>`).
- **Bonsai Framework:** A functional, state-machine-based library (inspired by Elm) for building UIs, allowing for composable, incremental computations.
- **Bonsai_term:** The version of Bonsai adapted for terminal applications, enabling declarative TUI development.
- **AI Synergy:** The combination of Bonsai_term and AI agents (like Claude Code) creates a powerful feedback loop, as agents can easily run and interpret "screenshot-style" `expect` tests.
- **Development Speed:** Ian Henry was able to create a working `strace-ui` prototype in under ten minutes using Bonsai_term.
- **Ecosystem:** A healthy component ecosystem allows for building sophisticated apps by stitching together existing Bonsai components.
- **Portability/Type Safety:** Bonsai allows sharing code between backend and frontend, and `Bonsai_term` avoids some of the JavaScript-binding complexities of `Bonsai_web`.

## Why it matters
Software engineers and data practitioners should care because these tools drastically lower the barrier to entry for building complex, interactive debugging and monitoring tools. The synergy with AI means developers can achieve high-quality, functional TUIs much faster than before.
