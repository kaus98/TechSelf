---
title: "Github Introduces Agent Host Protocol for Cross-Device AI Agent Sessions"
source: "InfoQ"
source_id: "infoq"
category: "system-design"
url: "https://www.infoq.com/news/2026/12/github-agent-host-protocol/?utm_campaign=infoq_content&utm_source=infoq&utm_medium=feed&utm_term=global"
author: "Leela Kumili"
published: "2026-12-16"
fetched_at: "2026-12-16T20:32:12+00:00"
tags: ["github agent host protocol", "Development", "Architecture & Design", "AI", "ML & Data Engineering", "TypeScript", "Kotlin", "AI coding agents", "Rust", "Smartphone"]
---

# Github Introduces Agent Host Protocol for Cross-Device AI Agent Sessions

_Original: https://www.infoq.com/news/2026/12/github-agent-host-protocol/?utm_campaign=infoq_content&utm_source=infoq&utm_medium=feed&utm_term=global_

[InfoQ Homepage](https://www.infoq.com/) [News](https://www.infoq.com/news) Github Introduces Agent Host Protocol for Cross-Device AI Agent Sessions

[Architecture & Design](https://www.infoq.com/architecture-design/)

[QCon AI Boston (July 8-9, 2027): The AI prototype worked. What happens in production?](https://boston.qcon.ai/?utm_source=infoq&utm_medium=referral&utm_campaign=infoqyellowbox_qaiboston27 )

Dec 16, 2026 2 min read

by

- [Leela Kumili](https://www.infoq.com/profile/Leela-Kumili/)

#### Follow us on

GitHub has introduced the [Agent Host Protocol (AHP), an open protocol](https://blog.github.com/engineering/engineering-principles/building-the-agent-host-protocol-for-sessions-that-continue-across-devices/) that enables AI agent sessions to continue across editors, applications, mobile devices, and cloud environments. Initially developed in Visual Studio Code (VS Code), AHP separates agent sessions from individual clients, allowing developers to interact with the same session from different devices. It addresses a limitation in which agents running inside editor extensions could stop when the editor window closed or restarted.

GitHub's earlier Copilot implementation bundled its agent harness within the VS Code extension, tying the agent lifecycle to the editor. Meanwhile, the Copilot app and GitHub mobile apps required separate integrations with cloud agents. A shared protocol provides a common interface across these clients without requiring individual integrations for each combination.

AHP uses URI-identified channels to represent functionality. Required channels include root, session, and chat, while optional channels support terminals, Model Context Protocol (MCP) additions, and OpenTelemetry reporting. Each channel maintains reducer-based state. Clients send ordered actions to the host, which acts as the authority for state changes and broadcasts updates. After a network interruption, clients replay queued actions and wait for the host to reconcile and acknowledge them.

![](https://imgopt.infoq.com/fit-in/3000x4000/filters:quality(85)/filters:no_upscale()/news/2026/12/github-agent-host-protocol/en/resources/1Screenshot 2026-12-03 at 9.43.13 PM-1796364454752.png)

*How clients and agent hosts share state (Source: [GitHub Blog Post](https://blog.github.com/engineering/engineering-principles/building-the-agent-host-protocol-for-sessions-that-continue-across-devices/))*

Adopting AHP in VS Code required a new agent harness and stack. The existing Copilot Chat extension had grown to more than 400,000 lines of TypeScript, excluding tests, and depended on the VS Code extension API and window lifecycle. GitHub used the Copilot SDK as the foundation for the new agent stack.

GitHub developed two independent host implementations: VS Code's host in TypeScript and GitHub's cloud-oriented host in Rust. Comparing them exposed protocol gaps, including how to represent shell output not backed by a pseudo-terminal (PTY) and assumptions about session URI structures. GitHub used these differences to improve interoperability between clients and hosts.

The workflow described by GitHub demonstrates one session moving across clients: a developer starts Fix the flaky login test in the Copilot app, approves a tool call on a phone, reviews the diff in VS Code and has a cloud agent create a pull request.

![](https://imgopt.infoq.com/fit-in/3000x4000/filters:quality(85)/filters:no_upscale()/news/2026/12/github-agent-host-protocol/en/resources/1Screenshot 2026-12-03 at 9.44.43 PM-1796364454752.png)

*One agent session continued across surfaces (source: [GitHub Blog Post](https://blog.github.com/engineering/engineering-principles/building-the-agent-host-protocol-for-sessions-that-continue-across-devices/))*

The LinkedIn discussion around GitHub's announcement also raised questions about accountability and preserving task intent.

[Musab Khiri](https://lnkd.in/p/g-ja26xq), founder of Mk AOE Three For Technology Solutions, [wrote](https://lnkd.in/p/gR73vD83):

> Sessions that continue across devices must carry their receipts with them; otherwise continuity of work becomes discontinuity of accountability.

[Nicolas Payette](https://lnkd.in/p/gN2txreF) [highlighted](https://lnkd.in/p/gY52d9dD) the challenge of preserving task intent in long-running sessions

> What drifts over 36 hours is the intent the session started with: the acceptance criteria someone typed on Monday that nobody re-reads by Wednesday.

AHP libraries are available in Rust, TypeScript, Kotlin, Swift, .NET, and Go. GitHub has published the protocol as an open standard, with its [documentation](https://microsoft.github.io/agent-host-protocol/) and [GitHub repository](https://github.com/microsoft/agent-host-protocol) available to developers building compatible clients and hosts.

## About the Author

#### **Leela Kumili**
