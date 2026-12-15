---
title: "Speck: We moved the agent, not the work"
source: "Slack Engineering"
source_id: "slack-engineering"
category: "company"
url: "https://slack.engineering/speck-we-moved-the-agent-not-the-work/"
author: "Aldo Polanco, Dan Murphy, Speck"
published: "2026-12-09"
fetched_at: "2026-12-14T11:37:11+00:00"
tags: ["automation", "ci-cd", "collaboration", "developer-experience", "developer-productivity", "slack-api", "software-architecture"]
---

# Speck: We moved the agent, not the work

_Original: https://slack.engineering/speck-we-moved-the-agent-not-the-work/_

December 9, 2026

12 min read

![](https://slack.engineering/wp-content/uploads/sites/7/2026/12/speck-blog-featured.png?w=1020)

Take a typical bug fix with a terminal coding agent. A customer reported the bug, the feedback channel filled with replies, and someone filed a Jira ticket. We pasted the context into the terminal. When the agent needed a decision from a teammate, we went back to Slack to ask, then passed the answer to the agent through Slack’s MCP server or by copy-paste. Relaying questions and decisions by hand cost us a lot of time.

At Slack, we now do this work in Slack. A task starts as a message, and we plan, write, review, merge and monitor the change in a Slack Code channel.

What makes this all work is Speck, our internal coding agent we built on top of Slack Code. A few of us started building Speck internally in February 2026 as a normal Slack app on Slack’s own infrastructure. In the first week of December, Speck merged over 5,000 pull requests, and in our main repos it was merging over half of all pull requests.

We built Speck from widely available parts. We use the same industry-standard models as other companies, and with a Slack Code channel as the interaction layer. Underneath, we’ve iterated on three different versions of the agent in nine months. It started as the Claude Agent SDK running in a sidecar. Today it’s a harness we assembled from an open-source framework, a durable workflow engine, and custom tools. Soon it will run entirely in lightweight microVMs. Here’s how we built it, where it hit its limit, and what we changed. We hope the lessons help you build your own version of a coding agent like Speck on top of Slack Code.

## May: Speck in a thread

The very first version went out as an alpha in May. When someone mentioned Speck in a thread where an issue was reported, it connected to a development environment and started working. Users were not required to install or configure anything.

Speck began as an extension on our [remote development environments for engineers](https://slack.engineering/remote-development-at-slack/). We added a sidecar, a small service that sat next to the checkout and ran the Claude Agent SDK, and that was enough to launch the first version. The Slack app was simply a relay. It passed your message to the sidecar, the SDK did the work in the checkout, and its narration streamed back to the thread. The agent, its session state, and its work all ran inside that one environment.

We didn’t write an agent loop or many tools at all. All of that came with the SDK, and it’s most of the reason we had an alpha release ready about three months after we started.

We quickly learned that when the only interface is a Slack conversation, people spent more time describing the work, as they would with other teammates, and less time attempting to tune a setup.

## June to July: one channel per task

A task has a plan, an environment, a diff, a pull request, and many people with an opinion. Those are too many elements to manage in a single Slack thread. In June, we released Slack Code channels internally. Code channels became the UI for the agent interaction, showing the user the conversation, the environment, the diff, documentation (Slack canvases), and the PR all in one place. In a code channel, someone can read the plan and say “not like that,” shifting their objection to occur even before a single pull request is created. That moves the discussion from the review phase to the authorship phase.

[![Slack desktop app showing a code channel. A user asks Speck, an AI agent, how Block Kit’s timeline component works and how to extend it without breaking backwards compatibility. Speck replies with a four-part breakdown covering schema, backend, frontend, and extension options. A teammate replies, “Looks good. Commit changes and open a PR.”](https://slack.engineering/wp-content/uploads/sites/7/2026/12/Frame-2055252713.png?w=1020)](https://slack.engineering/wp-content/uploads/sites/7/2026/12/Frame-2055252713.png)

Slack Code channels are powered by the Slack Code API. Speck is one of the apps built on it, alongside agents from Anthropic, Cognition, GitHub, and countless customers deploying their own custom agents. Speck creates the channel, adds its tabs, and registers its commands with the same API methods any other app can call. We were adamant about keeping Speck’s capabilities to those a customer could replicate.

One channel per task keeps work from spreading across a dozen threads and channels. There’s one link to share, one history to read, and we archive the channel when the work is done. People took to it quickly: one day in December, 475 people opened 1,948 code channels.

### Authorship

Speck brought multiplayer AI into our development process, but it also raised questions about authorship. When code changes result from the prompts of multiple users, who gets credited? Speck acts on behalf of whoever sent the message. Speck holds no access of its own. Each message runs with the message sender’s GitHub account, their Slack connection, and whatever MCP tools they’ve personally configured. Speck commits and opens pull requests as the person who sent the message. When two people work in the same channel, each person’s requests produce commits under their own name, so each is accountable for the changes they requested.

Decisions made in a public code channel are indexed. The next person with the same question can find them through search or [Slackbot](https://slack.com/resources/using-slack/what-is-slackbot), and so can the next agent session. Speck doesn’t read private content, in line with how we work at Slack.

## August to October: a harness of our own

An internal hackathon that leaned heavily on Speck revealed shortcomings with the sidecar pattern. It tied Speck to one environment per session, built for one person working on one branch. The environment chosen by the model wasn’t influenced by the task. While most engineers at Slack work in one repo, they kept asking for things that didn’t fit in one environment: a change across two repositories, a stack of dependent pull requests, an API in one service to be consumed by another. Engineers asking for a second environment were met with an error. Sessions were slow to start, too, because each one waited for its environment to come up before Speck could reply. Those environments were built for engineers working by hand, and we had handed them to an agent.

There was a mismatch between what the Claude Agent SDK was built for and what we were doing. When we wanted to try a second model family, we had to resort to adapting the sidecar SDK to become model-agnostic.

At the end of August we designed a harness of our own, with the agent running outside any environment. It’s a patchwork, and every part is something you can replicate. The agent loop is an open-source framework, and it runs in an independent backend service as opposed to a dedicated environment per session. Our workflow engine runs each turn as a workflow, giving us additional deploy safety. Slack’s [Bolt framework](https://docs.slack.dev/tools/#bolt) handles the events, session transcripts are stored in the cloud, and session state is stored in Redis. A model is a row in a table, and the same loop can run Anthropic and OpenAI models.

The biggest change was letting the model manage environments. The model decides which repositories a task needs and how many environments to start. Speck’s filesystem capabilities are provided by a small sidecar service which runs in each environment.

[![Architecture diagram of Speck, with three columns. On the left, a Slack code channel shows an engineer reporting a bug, Speck starting environments, a reviewer asking a question, and Speck replying that a PR is up. Messages flow to the Speck backend in the middle, which runs one durable workflow per turn: an agent loop that calls tools and models (Claude, GPT, Gemini) and keeps transcripts and session state. The backend sends tool calls to isolated environments on the right, each running a sidecar service. Environments push code to GitHub, and GitHub webhooks start new turns.](https://slack.engineering/wp-content/uploads/sites/7/2026/12/speck-architecture-light.png?w=1020)](https://slack.engineering/wp-content/uploads/sites/7/2026/12/speck-architecture-light.png)

The new design went from a written spec to the replacement version of Speck in under two months. By late October every new session ran on it, and the median wait for Speck’s first reply was 8.5 seconds, three times faster than the previous version.

### After the pull request

Once we gave the model more freedom, we ran into our next obstacle: Speck didn’t respond to continued PR activity in reviewer comments and test failures. When CI (continuous integration) fails, a reviewer leaves comments, or the branch falls behind, the slow half of the work lands back on the engineer. An engineer can build a follow-up pipeline with terminal tools, but we wanted Speck to handle this without any setup.

We gave the model the events and the tools to follow a pull request after it opens. A CI result, a review, or a merge conflict reaches Speck’s backend as a webhook. The backend matches it to the pull request’s code channel and starts a turn there on behalf of the person who opened the pull request, and the model decides what to do about it. The model can also schedule a check-back, ask a specific person a question and wait for the answer, or split a task across subagents that work in parallel. A subagent is the same agent running the same workflow, started in a thread in the channel with its context limited to one small task. Engineers control how much Speck does on its own. Each person can turn off automatic handling for any kind of event, such as CI failures or review comments, and Speck will wait to be asked instead.

### Two people, and everyone else

Two people comprise Speck’s UX team. Most of Slack engineering relied on Speck by then, and two people can only fix so much. So we build Speck using Speck. Nearly all of the changes to Speck in the last month were made with Speck. The process runs in public channels. When someone posts feedback, a code channel automatically opens, Speck makes the fix or drafts a prototype, and a person reviews and merges it. People who are fluent with AI work in public channels, so everyone else can observe and learn their techniques for steering agents. Shopify CEO [Tobi Lütke](https://x.com/tobi/status/2053121182044451016) identified the problem with private agent sessions: “If every interaction with an agent happens in a private window, the only person who learns anything is the person at the keyboard.”

Designers, product managers and engineering managers also use Speck now. They fix small problems themselves by working with Speck directly or they join an engineer in the code channel where the fix is happening.

### We ran out of room

By late October, Speck’s growth outpaced our infrastructure. We ran short of environment capacity, and for a while Slack’s own API rate limits throttled Speck.

Because Speck is among our heaviest users, we reach the limits of our systems before most teams do. It runs on the same platform we offer customers, so a rate limit that slows Speck shows us where that platform needs work. Capacity limits show us where our development infrastructure was designed for human-paced work.

The capacity problem traces back to the environments. Our harness let Speck manage them, but they were built for an engineer at a keyboard with the tooling that human-paced development requires. Starting one for every task an agent picks up is expensive. Agents change how much infrastructure a team needs, so human-paced work needs rethinking for agents.

The third version of Speck, built to run in microVMs, is underway. The agent runs inside the VM, next to the checkout and its tools, so one microVM holds everything a task needs. A microVM can be stopped and started again later. That puts the agent back inside its environment, which is where we started in May. The difference is that this environment was built for an agent.

## November: adoption across Slack

In early November, Speck became the agent that merges the most pull requests per day. Since October 19, 1,159 people have started 35,259 code channels.

[![Bar chart of weekly pull requests merged with Speck, shown as a multiple of the September average. From September 7 to October 12, weekly merges stay around 1x. After a line marking the new harness on October 19, they climb every week: about 3x, 8x, 13x, 16x, and 20x by November 16. They dip to about 11x during Thanksgiving week, then reach a peak of 24x (+2,330%) the week of November 30.](https://slack.engineering/wp-content/uploads/sites/7/2026/12/speck-prs-growth-light.png?w=1020)](https://slack.engineering/wp-content/uploads/sites/7/2026/12/speck-prs-growth-light.png)

We use publicly available models, a harness built on open-source parts, and the code channel as the interaction layer. What makes Speck useful at Slack is the part specific to us: our development environments, our CI, and our review and merge rules. An agent tuned to one company’s setup can work better than a generic one.

### Beyond code

People were stretching the use cases for Speck beyond writing code. One team with no infrastructure experience had Speck go through their cloud cost report, and it found unused backups and proposed removing them. Meeting owners use it to coordinate agendas and attendance and to build slide decks. Another person has it keep a canvas of news on a topic up to date. Speck answers “how do I” questions with links to Slack threads where people shared solutions before. It even gave input on this post.

People at Slack worked together in channels long before Speck. Remote work pulls people toward working alone, though, and Speck has brought more of us back into shared work. Because the agent works in the same channels we do, people see each other’s requests and join in.

## Software factories

With manual prompting, every session and turn starts with a person’s request, or with an event on a pull request a person opened. This introduces a bottleneck. We’re now iterating on “software factories”, where Speck picks up work itself. Our version of a software factory is a code channel that stays open and takes or identifies a stream of work. It splits the work across subagents, checks back on a schedule, escalates to a person when an action exceeds its permissions, and proposes changes for a person to merge, tracking progress in a list or canvas.

Many are already running today. A team runs one that looks for flaky tests every hour, prepares a fix, and hands it to the team that owns the test. A Triage Speck picks up each new entry in a feedback channel, investigates it, and replies, often with a draft fix. An Incident Speck follows live incidents, makes diagnostic hypotheses, and proposes mitigations alongside the responders. Soon we’ll launch deploy-watcher sessions that check each change across Slack at the PR level.

Like a task, a factory is a channel, so the team can observe and steer it. It’s built from primitives this post has already covered: a channel, a model, a schedule, and subagents.

If your team already works in Slack, you can build an agent on Slack Code in the channels you already use. We started with one channel and one task, and you can too.

Slack Code docs: [https://docs.slack.dev/ai/slack-code/](https://docs.slack.dev/ai/slack-code/)

## Acknowledgements

Speck stands on the work of a lot of people. Thank you to Dave Harrington and Sean McIlroy for backing it from the start, to Pamela Gluss, Bryan Burkholder, Chris Tammariello, Yingying Li and May Kikuchi in infrastructure for keeping up with it, and to Frances Coronel & Alex Elman for shepherding this post to publication.
