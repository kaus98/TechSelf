---
title: "Run Swarm and Orchestrator in Antigravity as a team"
source: "Google Cloud Developers & Practitioners Blog"
source_id: "google-cloud-architecture"
category: "company"
url: "https://cloud.google.com/blog/topics/developers-practitioners/run-swarm-and-orchestrator-in-antigravity-as-a-team"
author: "Kevin Flores"
published: "2026-12-17"
fetched_at: "2026-12-16T20:33:19+00:00"
tags: []
---

# Run Swarm and Orchestrator in Antigravity as a team

_Original: https://cloud.google.com/blog/topics/developers-practitioners/run-swarm-and-orchestrator-in-antigravity-as-a-team_

![](https://storage.googleapis.com/gweb-cloudblog-publish/images/1_YOR4j3W.max-2000x2000.jpg)

When you catch wind of a new multi-agentic workflow to try, or a new frontier model like [Gemini 4 Neon](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/) launches, there’s real pressure (and excitement) to test it on your own work. These models and workflows might light up new avenues for your work, but applying those avenues to your enterprise work is another challenge entirely. How, and where, can you run these new models or workflows without using up your team’s quota or triggering a security review?

At Google Cloud, we believe developer teams shouldn't have to trade frontier coding tools for governance and billing constraints. Swarm (`/swarm`) and [Orchestrator](https://antigravity.google/docs/models/#orchestrator) are now live for Google Cloud customers in Google Antigravity, alongside [Gemini 4 Neon](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/), our latest model that balances depth and efficiency.

In this post, we'll look at how both tools can help you divide and speed up work.

### **Divide big work with /swarm**

One large prompt may not succeed on a large codebase. One-shot prompts break down fast, which lead to a single agent working serially across files and high latency.

Worse, long single-agent threads are prone to context pollution and drift, which is when unrelated logs, stale snapshots, and dead-end tangents crowd out the context that matters. [`/swarm`](https://antigravity.google/docs/swarm) solves both by splitting big tasks across focused parallel agents. This way, each agent keeps a narrow scope, and independent tasks progress side by side. Give `/swarm` a goal, and your main thread becomes the coordinator. It triages defined slices of work sub agents in dedicated context windows, so concurrent edits and builds don't collide.

Independent verifiers inspect diffs and run tests before merging, while idle agents sleep on the shared message board. You, as the ultimate orchestrator, can track runs in the Swarm UI (Overview, Board, and Graph tabs) or `/swarm board` (`Alt+S`). We’re already seeing /swarm work for our customers:

"For big jobs, we use the swarm command to split the work across multiple agents running in parallel. For example, we recently upgrade a shared library across dozens of services. Each agent takes a set of services, update the code, and run the test. Work that used to take a team weeks now takes days or even hours." – Shivi Singh Verma, Senior Manager, AI Platform Engineering at Docusign.

![](https://storage.googleapis.com/gweb-cloudblog-publish/original_images/2_PSjI5Kp.gif)

Running /swarm across isolated Git worktrees with live Overview, Board, and Graph tracking in the Swarm UI.

### **Speed up single-thread loops with Gemini Orchestrator**

While `/swarm` spreads larger tasks across parallel agents, single-threaded work has another challenge: heavy reasoning models slow them down.

[Gemini Orchestrator](https://antigravity.google/docs/models#orchestrator) fixes that issue by pairing two models inside one conversation and allowing them to pass control back and forth. Now in Antigravity, Gemini 4 Carbon acts as the planner, built for multi-step reasoning, while Gemini 4 Hydrogen handles fast everyday work. Carbon starts in a read-only phase and writes a plan with re-planning triggers before handing execution back to Hydrogen.

This pairing works. In [our benchmarks](https://antigravity.google/blog/gemini-4-hydrogen-in-google-antigravity), Orchestrator reached near-Carbon success rates with ~24% less quota and ~19% faster completion on average. Pick `Orchestrator` in the App model selector or `/model` in the CLI whenever your admin authorizes both models.

![](https://storage.googleapis.com/gweb-cloudblog-publish/original_images/3_yJPo0AQ.gif)

Switching model to Orchestrator in Google Antigravity.

### **Choosing between Orchestrator and /swarm**

Orchestrator and `/swarm` solve different problems. You can use them on their own, or combine them on bigger jobs.

| **Tool** | **How it works** | **Best for** |
|---|---|---|
| **Orchestrator** | Multi-step changes that depend on each other, like refactoring a shared payment interface | Faster runs and lower quota use while keeping deep reasoning |
| **/swarm** | Splittable work across field or packages like building an API, UI, and tests at the same time | Parallel speed and independent verification across isolated Git worktrees |
| **Orchestrator + /swarm** | Large multi-package migrations where every piece still needs heavy debugging | Best of both; parallel agents that each stay fast and quota-efficient |

Stick with a single model for quick fixes, use Orchestrator when one thread needs step-by-step reasoning, and spin up /swarm when you can split work across files. For big projects, select Orchestrator as your model and run /swarm so parallel work saves time AND quota.

### **Built for shared teams: Enterprise-grade controls and predictable spend**

We’ve built concrete controls into Gemini so you can easily share resources, budgets, and compliance between teams:

- **Swarm access controls:** Parallel agents spend quota faster than one chat, so team controls come built in. Cloud admins can enable or turn off `/swarm` across the App and CLI via `/teamwork `command (`Gemini Enterprise -> Settings > AI developer tools > Features`).
- **Orchestrator model governance:** In Gemini Enterprise, Orchestrator currently stays locked to Gemini 4 Carbon (High) and Gemini 4 Hydrogen (High) and inherits your `Antigravity authorized models` allowlist, activating only when both are enabled.
- **Fair shared pools and predictable spend:** On Standard and Plus editions, quota limits cap any developer's draw (including agents acting on their behalf) from the team's included weekly pooled quota so one `/swarm` run can't drain shared capacity. Pay-as-you-go teams, or teams funding overages above pooled quota, can buy self-serve prepaid credits.
- **Enterprise data protection:** Sessions run under your Google Cloud Terms of Service, with zero training on your code, prompts, or responses, backed by regional data residency, Cloud IAM, and VPC Service Controls.

### **Get started**

**For developers:** Open the Antigravity App or CLI, pick `Orchestrator` in the model selector (`/model`), or run `/swarm` on your next multi-package task. Check the [Antigravity in Gemini Enterprise docs](https://antigravity.google/docs/enterprise) to get started, or ask your Cloud admin if a model or command is restricted.

**For Cloud admins:** Review the `/teamwork` command and `Antigravity authorized models` in the [AI developer tools settings guide](https://docs.cloud.google.com/gemini/enterprise/docs/ai-developer-tools-settings), configure [single-user quota limits](https://docs.cloud.google.com/gemini/enterprise/docs/feature-usage#configure-single-user-quota-limit), or manage [quotas and pay-as-you-go usage](https://docs.cloud.google.com/gemini/enterprise/docs/quotas-and-pay-as-you-go-usage) with [self-serve prepaid credits](https://docs.cloud.google.com/gemini/enterprise/docs/manage-prepaid-credits).

Now, go ship something ambitious.

Posted in
