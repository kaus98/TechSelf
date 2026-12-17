---
title: "How Uber Evaluates A Million Agentic Skill Calls Every Month"
source: "ByteByteGo (System Design Newsletter)"
source_id: "bytebytego-blog"
category: "system-design"
url: "https://blog.bytebytego.com/p/how-uber-evaluates-a-million-agentic"
author: "ByteByteGo"
published: "2026-12-16"
fetched_at: "2026-12-16T20:30:17+00:00"
tags: []
---

# How Uber Evaluates A Million Agentic Skill Calls Every Month

_Original: https://blog.bytebytego.com/p/how-uber-evaluates-a-million-agentic_

![ByteByteGo's avatar](https://substackcdn.com/image/fetch/$s_!U1Ej!,w_36,h_36,c_fill,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fc9941c68-e5b7-4b93-be75-df7cc4ffef02_504x540.png)

[ByteByteGo](https://substack.com/@bytebytego399569)

Dec 16, 2026

## [Build with Gemini in Google Antigravity. (Sponsored)](https://go.bytebytego.com/antigravity_121626)

![](https://substackcdn.com/image/fetch/$s_!a8rs!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F2e8cce4d-02ee-4077-a006-5d0c2307ac65_1200x1200.png)

Google Antigravity is made for how you actually ship software now. Built with Google’s frontier Gemini models, it lets you direct autonomous agents to plan changes, write code, run terminal commands, and verify their work in a real browser. Review inspectable plans and diffs as you go, from weekend prototypes to production codebases. Get started today. *Rate Limits and Terms apply.*

[Try Google Antigravity](https://go.bytebytego.com/antigravity_121626)

---

You can have an AI agent generate a convincing answer while choosing the wrong tools, following an inefficient process, or overlooking an important error. Once 1000s of people depend on these agents, these problems can become difficult to catch through occasional manual reviews.

Uber managed this problem through skills that package reusable workflows for agents. The marketplace has grown from one skill to more than 5K in about a year, with more than a million skill calls a month. Its evaluation system combines measurements from real usage, dedicated tests, controlled comparisons, and human feedback.

In this article, we’ll look at how Uber improved AI agent skills. Here’s what we’ll cover:

- What are skills
- How Uber manages the skills
- How Uber defined the success parameters
- How Uber handles evaluation of the skills
- How skill usefulness is determined
- Measuring the cost of a skill
- Uber’s code mode

*Disclaimer: This post is based on publicly shared details from various sources. References at the end. Please comment if you notice any inaccuracies.*

## What Are Skills

A skill teaches an agent how to perform a particular job. To understand the system, you first need to separate an agent’s general abilities from its knowledge of a workspace.

![](https://substackcdn.com/image/fetch/$s_!K64W!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F699bd26f-37e3-498c-982e-b66fe5d0deeb_2804x1626.png)

An AI agent uses an LLM to work through a task and interact with tools. It might check files, search documentation, run commands, or query a database. However, being capable of using these tools doesn’t automatically mean it knows a team’s preferred workflow or where the right information is stored. For example, an agent may understand what a pull request is while lacking the instructions needed to prepare one correctly in a repository. You would otherwise have to explain the process repeatedly or let the agent discover it through trial and error.

A skill packages those instructions into a reusable workflow.

Uber created pull requests, queried metrics, prepared presentations, and investigated the root cause of a problem. Therefore, a skill can describe a small task or a substantial process involving several tools.

On disk, a skill is a directory containing a “SKILL[dot]md” file. That file has a name, a description, and instructions. The directory can also contain scripts and reference material.

The agent loads this information progressively. The name and description are made available first. This short introduction (about 100 tokens in Uber’s description) helps the agent decide whether the skill applies. Tokens are the pieces of text a model processes.

The instructions load when the skill runs, and Uber keeps this body under 500 lines. Scripts and references load when a step needs them. Supporting material doesn’t all have to enter the model’s context at once.

This is because a model’s context is the information available to it during a request. If you fill that context with every instruction, every possible task would be expensive and cumbersome. Progressive loading gives the agent enough information to select a skill before you can load its detailed procedure.

## How Uber Manages the Skills

Thousands of skills need ownership, distribution, and discovery.

Once you have many teams write skills, the challenge increases. You need to know who maintains each skill, which skills are dependable, and how people get access to them.

The Uber engineering team stores its shared skills in a Git repository. As you might already know, Git provides version history and a familiar review process, while the repository’s organization assigns ownership. Therefore, if you change a workflow, you can review and trace it back to a specific version.

![](https://substackcdn.com/image/fetch/$s_!mmCe!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F4ccb2f50-6c4f-4ddd-8cd6-24aa417c9553_3370x1896.png)

Uber organizes the marketplace into three tiers:

- Domain skills belong to particular teams or areas. Teams name their reviewers and can publish after one peer approval and an automated continuous integration check.
- Core skills are widely used, recommended, tested, and maintained by a team. The platform team reviews every change.
- Always-on skills are available to everyone by default. About 100 broadly useful skills cover activities such as pull requests, code review, tool access, and data analysis.

The quality expectations go up as skills become more broadly distributed. This gives teams room to develop their own workflows while building common defaults that are subject to stronger checks.

You also need distribution to work across different agent applications. Uber built a command-line tool called aifx that handles differences between various dev environments such as Claude Code, Codex, and OpenCode. A developer can install one skill or a plugin containing a group of skills, and aifx applies that choice to the next supported agent.

![](https://substackcdn.com/image/fetch/$s_!eQeE!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F10487522-cbdf-4393-bf4a-753c8a458424_4074x1626.png)

You can get the configuration from several layers. This includes company defaults, team settings, repository settings, and personal settings. Later layers add plugins without removing earlier ones. Therefore, a repository can declare the skills its contributors need.

![](https://substackcdn.com/image/fetch/$s_!jtk-!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F1e5ec182-0ac1-4051-be8b-5832815cbfa3_3824x2110.png)

Discovery happens to be a separate problem. Uber provides a “find-skills” skill that searches for a suitable skill, downloads it, and runs it within the workflow. Evaluation results, usage counts, and quality scores help rank candidates. Its internal context graph also helps employees discover skills their peers use.

![](https://substackcdn.com/image/fetch/$s_!Ap3H!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fa7b94d0f-2500-45e7-b457-04d465af25a1_3920x774.png)

Together, these mechanisms make skills available, maintainable, and easier to find. The next question is whether the instructions themselves are any good.

## How Uber Defined the Success Parameters

Uber defined the success parameters before testing.

Their authoring system (known as Skill Workshop) starts a skill with a specification. This records the goal, expected outputs, required or forbidden tool actions, and the agents and models the skill targets.

This difference between a specification and instructions is important to understand. The specification states what the workflow must do. The instructions describe how an agent should accomplish it. For an illustrative document-analysis workflow, you need a goal that needs a summary grounded in specified internal documents. The instructions would describe how to retrieve those documents and prepare the summary. If the retrieval tools change, the procedure may need rewriting even though the intended result remains the same.

Skill Workshop generates the SKILL.md file and test prompts from the specification. Uber calls this step compilation. It means turning the specification into concrete instructions and tests, rather than compiling a conventional program into machine code. You can have the system regenerate them when models or agent environments change.

Before running behavioral tests, Uber also checks the structure of a skill with a linter. With a linter, you can check an artifact for predefined problems. Uber’s checks include whether steps are numbered, whether each step has one objective, whether commands are concrete, and whether results are checked before proceeding.

Another requirement is explicit error recovery. A skill should check possible failures and explain how to respond. Simply telling an agent to retry provides little guidance if the command is wrong or the required resource doesn’t exist.

These checks make instructions clearer and more actionable. They cannot establish that the complete workflow succeeds in practice, so Uber follows them with evaluations that actually run the skill.

## How Uber Handles Evaluation Of The Skills

An evaluation (or eval) is a test that runs an agent on a task and judges its behavior against defined expectations.

Testing an agent is harder than checking a simple function. There may be several acceptable answers. Both the agent’s response and an automated judge’s assessment can vary between runs.

Therefore, Uber looks at two complementary dimensions. The outcome and the trajectory. The outcome deals with the result. For example, did the agent produce a correct and useful answer?

On the other hand, the trajectory deals with the actions it took. For example, did the agent select the right skills and use the right tools? And did it consult the required sources and follow the appropriate recovery procedure when things failed?

For example, let’s say you have an agent that is given the task to report a metric from an internal database. A plausible number alone doesn’t prove that the workflow worked as expected. We also want to know whether the agent queried the correct table. Conversely, querying the correct table doesn’t prove that it interpreted the result correctly. Looking at both dimensions reveals problems that either score could miss on its own.

Uber recommends an evaluation suite with roughly this composition:

- **5% Golden Cases:**Fixed inputs with expected outputs and mocked tools. A mock supplies controlled tool responses, making a specific behavior easier to test.
- **80% Real Prompts:** Practical requests graded on the agent’s trajectory, including its choice and ordering of skills and tools.
- **15% Cases Judged By The Author:** Cases that retain direct human judgment about the skill’s behavior.

These are more Uber’s guidelines for its test suites. Not universal percentages every team must follow.

The test environment is also important. Uber runs evaluations through its background agent platform, managed sandboxes, and remote development machines. A clean environment exposes dependencies on the author’s laptop, such as a cached document, a particular file path, or an operating-system utility that nobody else has installed.

Uber also uses LLMs as judges. They are supported by human-annotated examples. Human judgments help establish which differences matter. A harmless change in wording shouldn’t be treated like a fabricated fact. But an automated judge can confuse the two and overlook a serious error.

Tests that pass 70% to 90% of runs can sometimes be more informative than tests that always pass. A test that never fails may be too easy or insensitive to meaningful changes. This concerns the usefulness of the test, not an acceptable failure rate in production.

## Checking Whether a Skill is Useful

Even if an agent completes a task successfully with a skill, one cannot know how much the skill really helped. The model might already be able to complete that task without those instructions.

Uber investigates this through a technique called ablation. It means removing part of a system and measuring what has changed. For an entire skill, Uber replays real prompts in an isolated evaluation environment. Once with the skill and once without it. A blind judge model compares the resulting answers without being told which configuration produced each of those answers.

Uber also removed individual instructions or portions of a skill. This helps check whether extra guidance contributes useful information or makes the workflow less effective.

The main improvements came from skills that provided information that the agent couldn’t easily find or understand. For example, access to internal documents or a better way to run warehouse queries.

As a reference, for the warehouse-query skill, sessions without the skill made 13% more tool calls, encountered six times as many tool errors, and took 31% longer. The answer generated by using the skill won 87% of the comparisons.

Since repeated agent runs naturally vary a little bit, Uber’s comparison chart also includes uncertainty intervals and a noise band based on repeated runs under identical conditions. This way, they can distinguish between a useful improvement in the answer and an ordinary variation.

The main consequence is that a skill needs continuous justification. As your models improve, some instructions might become unnecessary. Or some skills may be ready for retirement.

## How to Measure the Cost of the Workflow

Quality is just one part of the evaluation process. A skill that generates a good answer after many unnecessary calls can be considered too expensive and slow.

The Uber engineering team collects usage events through hooks in agent applications. They use OpenTelemetry. You can think of a hook as a point where software can emit information when something happens. For example, events like the start of a session or a tool being called.

![](https://substackcdn.com/image/fetch/$s_!Aehn!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F8d4f301c-d404-4279-a5f9-b0bd6ce24b9d_3518x1276.png)

For skill usage, the events record details such as the skill, its version, and whether the agent selected it or the user explicitly invoked it. These usage events contain no prompt text or file contents. From them, the Uber engineering team calculates 12 measures. These include users, retention, cost, latency, and errors. Authors and developers can inspect them in the Skill Workshop.

To estimate the cost of a skill invocation, Uber uses snapshots of an agent’s cumulative session cost. It subtracts the last reported total before a skill call from the first total reported after it. Next, it aggregates those differences to calculate average cost per invocation.

This measurement includes activity within that window. For example, reading the skill, subsequent model turns, and other tool calls. Therefore, it’s an estimate of the workflow’s cost during the measured interval. It doesn’t isolate the price of reading the instruction file alone.

Context also has an impact on later costs. Skill instructions and tool responses can remain in the conversation. They can contribute to the material that the model processes on subsequent turns. Therefore, a large response can have consequences beyond the call that produced it.

Uber talks about several ways to reduce this overhead.

One is to move a task into a worker agent using a suitable model. A small model can handle a simple lookup. But a more capable model handles work that needs you to combine results. Large tool responses stay in the worker’s context, and only a limited summary returns to the main agent.

In a before-and-after comparison, a tracing skill’s cost per invocation fell by 46% after this change. A deployment skill showed no reduction in its first week, which gives an idea why Uber measures each workflow after changing it.

Another approach they used is to run a script when the skill loads if its output is small and always needed. This removes a model turn that is spent requesting predictable information. Uber also moved repetitive pull-request polling into a background agent on a cheaper model after finding that notification turns accounted for about a third of spending in its 20 highest-spend sessions.

## Uber’s Code Mode

Uber’s Code Mode brings another cost-reduction idea. And that is to execute predictable operations through scripts.

![](https://substackcdn.com/image/fetch/$s_!yP3a!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F497dbc62-af99-452b-a553-a21112df05d2_3370x1774.png)

Some type of work requires the model to interpret a request or decide what to investigate next. Another type of work consists of fixed operations (such as calling a tool), saving its response, and extracting particular fields. Those steps can often be implemented directly in code.

Tool integration made these workflows expensive. MCP (Model Context Protocol) provides a way for agent applications to access external tools. In the default client setup Uber had, installed tools’ full definitions were loaded into model calls. With more than 100 tools, those definitions occupied 50K to 70K tokens before the user entered a request.

Tool results added more context to the mix. The model might receive a large response even when it needed only a small part of it.

Inspired by Cloudflare’s Code Mode, Uber moved common flows into utility scripts that call tools through its gateway. In this configuration, the agent avoids preloading the full collection of tool definitions. Results can go to a file, and the agent just reads the portions it needs.

For example, if you have a query that returns a large dataset, a script can handle the tool call and save the response. This leaves the agent to inspect the relevant output. The model still directs the broader task, while code handles the defined operation.

Uber packages these implementations so other skills can reference them by name. This also lets many workflows share a maintained implementation of a common operation. To preserve this approach, Uber blocks “.mcp.json” files that would install tool servers inside skills and plugins.

The reported gains include better success rates, lower latency, and lower costs in heavily used flows. The underlying design choice is to decide which steps need model judgment and which can be executed reliably by code.

## How Uber Turned Failures Into Improvements

Even a well-tested skill can break when there’s a change to the model. Or a tool changes its arguments. Or even when the agent application changes how it executes instructions.

Uber gives agents an always-available skill called “log-papercut” to report this friction. You can think of a papercut as a structured report that describes what the agent tried, what it expected, what happened, and what might fix the problem. All the reports go to a shared dashboard and are grouped by skill.

![](https://substackcdn.com/image/fetch/$s_!1ajm!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fafe25a89-490b-456b-97cc-9cbdbe0c8b3f_3380x1312.png)

These reports deal with problems while the agent is encountering them. Otherwise, an agent might spend many turns finding a workaround, complete the session, and leave the underlying defect for the next developer to encounter.

There are several examples that demonstrate this

- A pull-request skill can use a shared temporary file for commit messages, allowing concurrent sessions to interfere with one another.
- A deployment skill supplied seconds to an API that expected milliseconds.
- Another skill kept waiting for automated checks in a repository that had none, repeatedly receiving the same error until it timed out.

The resolution process connects these reports to testing. A developer can group reports and select issues to advance. An agent creates a test case and baseline, then helps prepare a fix. Owners review and merge the change, and the testing system reruns the case against the merged version. If there’s a later recurrence, the issue can be reopened.

This is how a failure in one session becomes a check that protects future sessions. Uber reports thousands of papercuts filed over three months and hundreds of fixes.

There’s a lot of work that is still in progress. Things like A/B testing and gradual rollout of skill changes. And more model-specific compilation, richer analysis of execution traces, better recommendations, and routing tasks to suitable agents and skills. Uber has also identified a difficult open problem. That is about evaluating workflows that run rarely, have important consequences, and require substantial judgment to assess.

These remaining challenges make it clear why skill quality requires continued attention throughout a workflow’s life. Right from its specification and first tests through actual usage, revisions, and eventual retirement.

**References:**

- [How Uber Evals 1 Million Agent Skill Invocations a Month](https://www.uber.com/in/en/blog/optimizing-ubers-agent-skills/)
