---
title: "Agents, Skills, Tools, and Plugins"
source: "Postman Blog"
source_id: "postman-blog"
category: "company"
url: "https://blog.postman.com/agents-skills-tools-and-plugins/"
author: "Pooja Mistry"
published: "2026-12-03"
fetched_at: "2026-12-15T06:09:37+00:00"
tags: []
---

# Agents, Skills, Tools, and Plugins

_Original: https://blog.postman.com/agents-skills-tools-and-plugins/_

![Pooja Mistry](https://blog.postman.com/wp-content/uploads/2026/03/1736783970297-150x150.jpeg)

[Pooja Mistry](https://blog.postman.com/author/pooja-mistry/)

December 3, 2026

Building with AI comes with a growing vocabulary. Agents, skills, plugins, tools, MCP servers. These terms often appear together, making it difficult to understand what each piece does and how they connect.

The relationship becomes clearer when you follow the work: an **agent** pursues a goal, a **skill** provides reusable instructions, and a **plugin** packages capabilities for installation and sharing. **Tools** give the agent operations it can run along the way.

Understanding these distinctions helps answer practical questions. How do you give a coding agent API expertise? How do you capture a workflow your team repeats? And how do you take the agent application you build from your laptop to a running deployment?

Let’s start with the agent.

## Agents: the systems that do the work

An AI agent uses a model to work toward a goal, choosing actions and using tools along the way.

Imagine asking a coding agent:

> “Investigate why this API integration is failing and fix it.”

The agent might inspect your implementation, send a request, examine the response, update the code, and run tests. Each result helps determine what it does next.

The model supplies reasoning and language capabilities. The surrounding software provides instructions, tools, context, permissions, and an environment where actions can run.

An agent’s usefulness depends on how those pieces work together. It needs relevant information, tools that behave predictably, and a way to check whether it accomplished the task.

Agents can serve different purposes. A coding agent helps develop software. A support agent answers questions using company information. An issue analysis agent retrieves GitHub discussions and identifies recurring user problems.

For each application, the design questions are concrete: What should the agent accomplish? What information can it access? Which actions can it take? How will you know whether it succeeded?

## Skills: reusable instructions for completing a task

A general-purpose agent doesn’t automatically know how your team approaches a particular job.

You might have a specific process for testing APIs, investigating incidents, or writing release notes. Explaining that process in every conversation gets repetitive. A skill captures the instructions and supporting resources so the agent can reuse them.

In the Agent Skills format, a skill is a folder containing a `SKILL.md` file. It can also include scripts, templates, examples, and reference documents. Compatible agents discover available skills and load the relevant instructions when a task calls for them.

An API testing skill, for example, could guide an agent to:

- Read the API contract and authentication requirements.
- Test successful requests and expected failures.
- Validate response bodies as well as status codes.
- Keep credentials out of committed files.
- Report what passed and what remains unverified.

A skill makes that process available beyond a single prompt. It gives the agent a documented approach to follow, and it gives your team something concrete to review and improve.

Skills don’t retrain the underlying model. They add instructions and resources to the agent’s working context. They also don’t automatically grant access to external systems. An agent following an API testing skill still needs a tool capable of sending requests or running tests.

## Tools: the operations an agent can run

Tools provide specific actions, such as reading a file, querying a database, sending an API request, or running a test collection.

A skill might explain when and how to test an endpoint. A tool runs the request and returns the result.

Developers can expose tools through command-line programs, application functions, or MCP servers. MCP, the Model Context Protocol, provides a standard way for compatible AI applications to connect to external capabilities.

For an issue analysis agent, tools might retrieve issues, fetch comments, and look up repository information. The agent uses the returned data to decide whether it has enough information to complete its analysis.

Tool design matters because the agent depends on what those tools return. Clear inputs, useful errors, and predictable outputs make it easier to handle both successful and failed operations.

## Plugins: packaging capabilities for reuse

A plugin packages extensions so they can be installed and shared.

The exact contents depend on the host application. In Claude Code, for example, a plugin can bundle skills, subagent definitions, hooks, and MCP server configurations. These components can also exist independently; a plugin distributes them as one unit.

This is useful when a team wants a consistent setup. Rather than manually assembling the same instructions and integrations, developers can install a maintained package.

A plugin could distribute several related skills, configuration for connecting to tools, and other extensions supported by the host.

Here’s how the pieces relate:

| Component | What it contributes | Example |
|---|---|---|
| **Agent** | Chooses and runs steps toward a goal | Investigates a failing integration |
| **Skill** | Provides reusable instructions and resources | Describes how to test API error handling |
| **Tool** | Runs a specific operation | Sends a request or runs a collection |
| **Plugin** | Packages extensions for installation | Distributes API skills and integration configuration |

An agent can follow a skill and call tools, while a plugin makes related capabilities easier to install and share.

## How the pieces work together

Consider building an agent that analyzes GitHub issues and summarizes recurring user problems.

You could use a coding agent equipped with the Postman plugin to develop and test the application’s API integrations. You could then deploy the application on Astropods.

There are two agents in this workflow: the coding agent helping you develop the application, and the issue analysis agent you’re building for users.

The coding agent needs capabilities for software development and testing. The deployed agent needs capabilities for retrieving GitHub information and analyzing it. Keeping those roles clear helps explain where Postman and Astropods fit.

## The Postman plugin: API capabilities for your coding agent

Agent applications often depend on APIs to retrieve information or take action. Getting those integrations right requires understanding authentication, pagination, response formats, rate limits, and failure behavior.

The Postman plugin brings API development capabilities into coding environments such as Claude Code, Codex, and Cursor. Its skills cover API discovery, Collections, testing, mocking, documentation, monitoring, and CI integration. It uses the Postman CLI for supported tasks and falls back to the Postman MCP Server where needed.

For the GitHub issue analysis application, you might ask your coding agent:

> “Test the GitHub integration. Verify that it retrieves every page of comments and handles missing credentials and rate limits.”

The coding agent interprets your goal. Relevant skills guide its approach, and Postman’s tools provide operations it can run.

You can then review the resulting requests, tests, files, and findings to understand what changed and what was verified.

### Why integration quality affects agent quality

Suppose the GitHub API returns the first page of comments successfully, but your implementation never retrieves subsequent pages.

Your agent could produce a convincing summary based on incomplete information. The request succeeded, yet the application missed part of the conversation.

That makes API behavior part of agent quality.

Useful checks for this application would include:

- Does it retrieve all relevant pages of issues and comments?
- Can it distinguish an empty result from a failed request?
- What happens when credentials expire?
- Does it handle rate limits without silently dropping information?
- Can the final summary point back to supporting issues?

Some checks belong in API tests. Others require evaluating the agent’s output. Both help establish whether the application completes its job.

During development, for example, you could use mock responses to exercise rate limits and authentication failures. You could also test against a known set of issues to check whether the agent identifies expected themes and supports its conclusions.

## Astropods: taking your agent into a running environment

Once your agent works locally, it needs an environment where users can access it.

That means configuring its runtime, model access, credentials, dependencies, and interfaces. You also need visibility into what happens after deployment.

Astropods provides a platform for building, deploying, and managing AI agents. Its lifecycle takes a project from local development to a published blueprint and then to a running deployment. An `astropods.yml` specification declares resources and capabilities such as models, knowledge stores, secrets, and messaging.

For the issue analysis agent, you would implement its behavior and tools, declare the resources it needs, and test it locally.

Publishing creates a versioned blueprint containing the container image and specification. Deploying turns that blueprint into a running agent. The same blueprint can support multiple deployments, allowing the packaged application to run across different environments.

Your team can then interact with the deployed application through its configured interface.

One boundary matters here: installing a plugin in your coding environment doesn’t automatically make it part of the deployed application. Your deployed agent needs its own tools, instructions, dependencies, and credentials configured for its runtime.

## Deploying agents in production requires ongoing evaluation

A running deployment is a milestone. Production use also requires evidence that the agent behaves usefully under real conditions.

For the issue analysis agent, you need to understand whether it retrieves the right information, produces supported conclusions, handles failures, and completes tasks within acceptable time and cost.

Astropods supports traces covering tool calls, model token usage, and latency. Those traces help you inspect runs and investigate slow or failed interactions.

If a summary takes too long, you can investigate whether the time went into fetching comments, retrying an API request, or making multiple model calls.

You also need to evaluate the result itself. A trace can show that a tool ran successfully. Assessing the summary tells you whether the agent accurately represented the issues it retrieved.

For this application, a useful evaluation set could include:

| Scenario | What to evaluate |
|---|---|
| Issues with known recurring themes | Whether the agent identifies the expected patterns |
| Comments containing conflicting feedback | Whether it represents disagreement accurately |
| No matching issues | Whether it explains that there is insufficient evidence |
| API failures or partial results | Whether it reports the limitation clearly |
| Claims in the final summary | Whether they link back to supporting issues |

These checks give you a foundation for comparing behavior as you change instructions, tools, models, or application code.

## Putting the pieces to work

Start by defining the job your agent should perform and what success looks like. Build the integrations it needs, then test both their behavior and the outputs the agent produces.

Use skills to capture procedures worth repeating. Use plugins to distribute related capabilities in supported environments. The Postman plugin brings API development and testing into your coding agent’s workflow, helping you verify the integrations your application depends on.

When the application is ready to run beyond your laptop, Astropods provides a path to package, deploy, and observe it.

Agents pursue goals. Skills guide their approach. Tools run operations. Plugins package extensions. Bringing those pieces together thoughtfully gives you a clearer path from a useful local experiment to an agent people can depend on in production.

## Resources

**Postman plugin**

- Postman plugin for coding agents (docs)
- Install the Postman plugin

**Astropods**

- Astropods documentation
- Astropods agent lifecycle

**More on Astropods and AI agents**

- Build, Deploy & Monitor AI Agents with Astropods
- Building Quill: A Slack AI Blog Agent with Astro
- Agents in Action: 5 Real AI Agents on Astropods

**Specs and standards**

- Agent Skills format
- Model Context Protocol
