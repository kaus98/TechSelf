---
title: "Pixel: A React Toolkit for Pixel-Perfect Graphical Apps That Run Inside the Terminal"
article: "pixel-a-react-toolkit-for-pixel-perfect-graphical-apps-that-run-inside-the-termi-785b4c2c.md"
source: "InfoQ"
url: "https://www.infoq.com/news/2026/12/pixel-react-terminal/?utm_campaign=infoq_content&utm_source=infoq&utm_medium=feed&utm_term=global"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:33:41+00:00"
---

# Summary: Pixel: A React Toolkit for Pixel-Perfect Graphical Apps That Run Inside the Terminal

## Summary
Pixel is an open-source toolkit from zenbu-labs that enables building graphical applications with pixel-perfect rendering directly inside a terminal, moving beyond traditional character-based displays. It utilizes a TypeScript React API backed by a native Rust rendering engine targeting the kitty graphics protocol, achieving 120 fps rendering. The toolkit supports macOS and Linux immediately, and it allows for agent-friendly development tools and efficient SSH operation by sending only changed pixels.

## Key points
- Pixel is an open-source toolkit available on npm as `@zenbu-labs/pixel`.
- It exposes a TypeScript React API powered by a native Rust rendering engine.
- It targets the kitty graphics protocol, allowing for true pixel rendering instead of ASCII approximations.
- It includes a built-in Chromium WebView component for embedding web surfaces.
- Projects can be scaffolded using `npm create @zenbu-labs/pixel@latest`.
- It supports macOS (Apple Silicon/Intel) and Linux (arm64/x64), with Windows support via WSL currently.
- It underpins zenbu-labs' projects like `terminal-browser` and `terminal-code`.
- An SSH mode efficiently proxies requests and sends only changed pixels via the PTY.

## Why it matters
Software engineers and data practitioners who build command-line tools or require rich terminal UIs should care because Pixel allows them to create visually stunning, high-performance applications that fit seamlessly into modern developer workflows.
