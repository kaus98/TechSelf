---
title: "How Discord Moved Engineering to Cloud Development Environments"
article: "how-discord-moved-engineering-to-cloud-development-environments-3fcab640.md"
source: "Discord Engineering"
url: "https://discord.com/blog/how-discord-moved-engineering-to-cloud-development-environments"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:18:41+00:00"
---

# Summary: How Discord Moved Engineering to Cloud Development Environments

## Summary
Discord transitioned its backend and infrastructure development from local MacBooks to a Linux-based Cloud Development Environment (CDE) using Coder. This shift was driven by issues like inconsistent environments, dependency management headaches (moving from Homebrew to Nix), and suboptimal local service orchestration. The migration, which involved a phased rollout, successfully delivered a faster and smoother development experience, largely by adopting Coder's V2 product which utilizes VMs and a Tailscale/WireGuard networking stack.

## Key points
- Discord's engineering uses a polyglot mono-repo with languages including Python, Typescript, Rust, Elixir, and C/C++.
- Initial local setup issues were addressed by moving from Homebrew to Nix for system dependency management.
- Local service orchestration evolved from Makefiles/procfiles to Docker/docker-compose, and finally to a Supervisor-based system.
- The migration leveraged VS Code's remote development extension and preserved the `/home` directory for workspace continuity.
- Initial Coder engagement faced challenges with Kubernetes/containers, including noisy neighbors and lag spikes.
- The move to Coder V2 provided VMs, drastically simplifying architecture and improving stability and performance.
- The migration followed a plan: solidify experience $\rightarrow$ increase adoption $\rightarrow$ hard cutoff.
- A key lesson learned was the importance of responsiveness, as typing speed relative to rendering can disrupt workflow.

## Why it matters
Software engineers and data practitioners, especially those working in complex, polyglot environments, should care because this demonstrates a robust, scalable pattern for ensuring consistent, high-performance development experiences regardless of local hardware.
