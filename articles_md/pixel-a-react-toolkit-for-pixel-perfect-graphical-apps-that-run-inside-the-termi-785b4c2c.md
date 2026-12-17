---
title: "Pixel: A React Toolkit for Pixel-Perfect Graphical Apps That Run Inside the Terminal"
source: "InfoQ"
source_id: "infoq"
category: "system-design"
url: "https://www.infoq.com/news/2026/12/pixel-react-terminal/?utm_campaign=infoq_content&utm_source=infoq&utm_medium=feed&utm_term=global"
author: "Daniel Curtis"
published: "2026-12-16"
fetched_at: "2026-12-16T20:30:31+00:00"
tags: ["pixel react terminal", "Development", "TypeScript", "React", "Web Development", "CLI"]
---

# Pixel: A React Toolkit for Pixel-Perfect Graphical Apps That Run Inside the Terminal

_Original: https://www.infoq.com/news/2026/12/pixel-react-terminal/?utm_campaign=infoq_content&utm_source=infoq&utm_medium=feed&utm_term=global_

[InfoQ Homepage](https://www.infoq.com/) [News](https://www.infoq.com/news) Pixel: A React Toolkit for Pixel-Perfect Graphical Apps That Run Inside the Terminal

[Web Development](https://www.infoq.com/Web-Development/)

[QCon AI Engineering Certification (online, Jan 21): Move important AI decisions forward.](https://certification.qconferences.com/ai-engineering?utm_source=infoq&utm_medium=referral&utm_campaign=topblackribbon_qcertification-ai27 )

Dec 16, 2026 2 min read

by

- [Daniel Curtis](https://www.infoq.com/profile/Daniel-Curtis/)

#### Follow us on

zenbu-labs, the San Francisco developer-tools startup behind the terminal-browser project, has released Pixel, an open-source toolkit for building graphical applications that run directly inside a terminal. Published on npm as `@zenbu-labs/pixel`and documented at [pixelgui.com](https://pixelgui.com), the library pitches itself as a way to break the long-held assumption that terminals can only render characters.

Pixel exposes a TypeScript React API backed by a native Rust rendering engine that targets the [kitty graphics protocol](https://sw.kovidgoyal.net/kitty/graphics-protocol/), allowing a program running in a terminal to display actual pixels rather than ASCII approximations. It ships with a built-in Chromium WebView component, so applications can embed real web surfaces beside their own UI. The site claims 120 fps pixel-perfect rendering and advertises what zenbu-labs calls agent-friendly dev tools, aimed at coding assistants that now treat the terminal as their control surface.

Projects are scaffolded with a single command, with npm, pnpm and bun all shown as supported package managers:

```bash

npm create @zenbu-labs/pixel@latest
```

macOS on Apple Silicon and Intel is supported alongside Linux on arm64 and x64. Native Windows support is still a work in progress, with WSL offered as the current workaround. The toolkit targets terminals that implement the kitty graphics protocol, with [Ghostty](https://ghostty.org), iTerm2, Konsole, WezTerm, Warp, VS Code and Cursor explicitly listed on the project site.

Pixel is the library that sits underneath zenbu-labs' better-known [terminal-browser](https://github.com/zenbu-labs/terminal-browser), which renders Chromium inside a terminal pane and has gathered several thousand GitHub stars since its launch earlier this year. Rob Pruzan, the founder of zenbu-labs and a former engineer on Vercel's Next.js team, uses the same repository to demonstrate what Pixel can carry, alongside the browser, the same primitives power terminal-code, a VS Code instance that runs inside the terminal, and Zed example applications.

Developers using coding assistants increasingly keep the terminal as their primary workspace, and Pixel lets those agents open a visual preview without leaving it. An SSH mode runs the browser locally while proxying network requests through a remote host, avoiding the port-forwarding dance that previously stood between a developer and a running staging site, and only pixels that actually change are sent down the wire.

[The post on x](https://x.com/RobKnight__/status/2112210866020245615?s=46) drew over 2.5k likes and over 60 comments with lots of enthusiasm towards the project. One user asked:

> now we just need RDP in the terminal
>
> and for it to work of SSH
>
> so much what could possibility go wrong? is waiting around the corner for us… as well as awesomeness

To which Rob Pruzan replied:

> pixel actually already works over ssh. It sends changed pixels as base64 through the PTY and the terminal composites everything together

Teams weighing Pixel against alternatives should look at [OpenTUI](https://github.com/opentui/opentui), which uses a Zig rendering core and now powers OpenCode, and the long-established [Ink](https://github.com/vadimdemedes/ink) that GitHub Copilot CLI and Cloudflare Wrangler already ship on. Pixel differs from both by rendering real raster images rather than character cells, and the [repository docs](https://github.com/zenbu-labs/terminal-browser/tree/main/pixel) are the recommended starting point for teams coming from either.

Pixel is an open-source toolkit developed by zenbu-labs, a San Francisco-based developer-tools startup in the Y Combinator Spring 2026 batch. It brings the familiar TypeScript React programming model to the terminal, letting developers build pixel-perfect graphical applications that render through the kitty graphics protocol rather than through character cells. Pixel underpins zenbu-labs' own terminal-browser and terminal-code projects, and is available for macOS and Linux today, with Windows support through WSL while native support is in progress.

## About the Author

#### **Daniel Curtis**
