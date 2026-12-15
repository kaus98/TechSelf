---
title: "Cross-Service Context for Your Agent: Webinar on Dec 15"
source: "Postman Blog"
source_id: "postman-blog"
category: "company"
url: "https://blog.postman.com/cross-service-context-for-your-agent-webinar-on-dec-15/"
author: "Talia Kohan"
published: "2026-12-14"
fetched_at: "2026-12-15T06:04:20+00:00"
tags: []
---

# Cross-Service Context for Your Agent: Webinar on Dec 15

_Original: https://blog.postman.com/cross-service-context-for-your-agent-webinar-on-dec-15/_

![Talia Kohan](https://blog.postman.com/wp-content/uploads/2026/05/Profile_Pic-150x150.jpg)

[Talia Kohan](https://blog.postman.com/author/talia-kohan/)

December 14, 2026

Join us for a 30-minute webinar on Tuesday, December 15, at 10:00 AM PST: Cross-Service Context for Your Agent. Aniruddha Shevade, a staff engineer on the Postman Context Engineering team and I will demo the Postman Context Graph live. It maps your API ecosystem so you and your agent can find out what breaks before you change something, not from an incident afterward.

If you already know you want in: [register on Luma](https://luma.com/december-26-webinar) or [register on LinkedIn](https://www.linkedin.com/events/7530805927189381120/). It’s free, it includes a live demo, and it streams on YouTube and LinkedIn Live. Registrants get the recording, so signing up is worth it even if 10:00 AM PST doesn’t work for you.

## Your agent only sees one checkout

Coding agents are good at the repo in front of them. Production isn’t one repo, though. Services call each other, consumers subscribe to events in startup code, and destination URLs get assembled from environment variables at deploy time. None of that sits in one place you can grep.

Postman’s [Context Graph API Benchmarking Report](https://voyager.postman.com/pdf/postman-context-graph-api-benchmarking-report.pdf) shows how big the gap gets. The team asked agents a plain question: which services expose HTTP endpoints, and what paths does each one serve? File search in the checkout reached 129 services. The Context Graph returned 498. Of the extra 369, 221 were repositories elsewhere in the estate, 140 had no standalone repository (some are external systems called at runtime), and 8 were components inside repositories that were already checked out.

The report’s point is that this isn’t a search-quality problem. It’s an access problem. You can’t grep what was never in the checkout.

## What the Postman Context Graph is

The [Postman Context Graph](https://www.postman.com/context-graph/) gives your agents an authenticated, connected view of API and service relationships. It ingests three kinds of data:

- Postman workspaces, including specs, collections, and environments
- GitHub repositories, including OpenAPI, AsyncAPI, and service definitions
- New Relic deployments and runtime telemetry

From that it builds typed entities (APIs, endpoints, deployments, databases, external services, and teams) and connects them with six relationship types: depends on, calls, service calls, backed by, monitored by, and owned by. Each relationship keeps its evidence, such as the commit SHA, the source, and when it was last observed, so an answer comes with evidence, not inference. According to the benchmarking report, the graph refreshes nightly from your connected data.

Your agent can reach it three ways. Run `postman init` in your repository and the agent queries through the Postman CLI and its skills. Point any Model Context Protocol (MCP) client at `https://mcp.postman.com/context-graph`. Or call the HTTP API directly with a Postman API key and poll for results.

Here’s the CLI route, with the question from the webinar abstract:

```bash
postman init
postman context-graph ask "What breaks if we change the billing API?" --wait
```

Heads up: the graph is private to your organization and authenticated, so the answer reflects your own specs, repos, and deployments.

## What the benchmarks say

The report ran eight questions across an estate of 468 repositories with Claude Opus 4.7, Claude Sonnet 4.5, and GPT-6 Astra. Each question ran with and without the graph, three times per arm. Answers are graded against keys built from the code, never from the graph, and a result only counts as a win when the significance test and confidence interval both support it.

A few results from the report:

- The graph improved accuracy in 18 of the 21 prompt-model pairs across the seven scored prompts.
- On runtime calls, Opus found 36.5% of the known services with the graph and 11.1% on its own.
- On API callers, Opus found 12 of the 13 real callers with the graph and 9 without, and it returned 30 services instead of 54. It guessed less.
- On upstream dependencies, GPT-6 Astra named 69 off-disk dependencies on its own, and none could be verified. With the graph it named 67, and 21 came straight from the query. The lists were almost the same size, but only one came with evidence.
- On those relationship questions, Opus cost 27% less and Astra cost 20% less.

It isn’t a win everywhere, and the report says so. When the answer was already sitting in a file, the model was often better off reading that file without the graph. The takeaway the report draws is more specific than “the graph makes models better”: it earns its place when the answer lives between repositories, services, and systems.

You can also find the report on [postman.ai](https://postman.ai/).

## Who this is for

Join us if any of these sound familiar:

- You changed an endpoint and found out who depended on it from a bug report or an incident.
- You review pull requests from a coding agent and wonder what it couldn’t see outside the repo.
- You own an API and can’t say with confidence who consumes it, which team owns those consumers, or whether anything still calls it in production.
- You’re deciding how far to trust agent-written changes when your system spans more than one repository.

If you do, the 30 minutes is aimed at you.

## Three posts to read first

I’ve written about the Context Graph a few times, and these three fit best before the webinar:

- Context Graph Makes GPT 6.1 Terra 42% Faster and Uses 43% Less Tokens is my earlier benchmark, with 17 questions across 802 public GitHub repositories. Input tokens dropped 43% and working time dropped 42%. It also has caveats worth reading: each comparison ran once, and the graph returned more false positives on open-ended inventory questions.
- Agentic SDLC Part 1: Design with the Context Graph starts a three-part series that follows one feature, an appointment check-in for a healthcare app, through the agentic software development lifecycle. In the design phase Claude queries the graph and finds an existing eligibility service and a waitlist consumer that an agent reading one repo would have missed.
- Adding a New Service with the Context Graph and Claude Code shows Claude discovering dependencies, creating collections and tests, setting up mock servers, and configuring CI/CD and monitoring in one pass.

## What you’ll get from 30 minutes

The session is built around one question: what breaks if we change this? Amit and I will answer it live with the Context Graph, which means answering four smaller questions that a repo can’t:

- Who consumes this endpoint?
- Which team owns it?
- Where is it deployed?
- Is it actually getting traffic in production?

You’ll also hear why your agent can’t answer those from the repo alone. That’s the part that’s hard to see until an agent confidently changes something it had no way to check.

Every one of those answers is worth having before you merge, and finding them out afterward costs far more. That’s the case for spending half an hour on this.

## Register

- Event: Cross-Service Context for Your Agent
- When: Tuesday, December 15, 2026, 10:00 AM PST (1:00 PM EST, 18:00 UTC), 30 minutes
- Where: Online. The session streams live on YouTube and LinkedIn.
- Format: A live demo of the Context Graph
- Cost: Free
- Speakers: Talia Kohan, Staff Developer Advocate, and Amit Gupta, Senior Engineer, both at Postman

Pick whichever place you prefer to register:

- Register on Luma
- Register on LinkedIn

If you can’t make it live, register anyway. Registrants get access to the recording.

Sending this to a teammate who owns an API other people depend on is the other good use of this post. They’re the person who gets paged when a change breaks a consumer nobody knew about.

Before the 15th, run `postman init` in one of your repos and ask the graph about an endpoint you changed recently. Then compare its answer with what grep finds in your checkout. That gap is what we’ll talk about, and it’s the quickest way to decide whether this session is worth your 30 minutes.

It’s free, it’s 30 minutes, and it includes a live demo. Ready? [Register on Luma](https://luma.com/december-26-webinar) or [register on LinkedIn](https://www.linkedin.com/events/7530805927189381120/), and I’ll see you on Tuesday, December 15, at 10:00 AM PST.

## Resources

- Postman Context Graph
- Context Graph API Benchmarking Report (PDF)
- postman.ai
- Context Graph Makes GPT 6.1 Terra 42% Faster and Uses 43% Less Tokens
- Agentic SDLC Part 1: Design with the Context Graph
- Adding a New Service with the Context Graph and Claude Code
- Register on Luma
- Register on LinkedIn
