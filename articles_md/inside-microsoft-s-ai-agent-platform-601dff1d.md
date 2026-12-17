---
title: "Inside Microsoft’s AI Agent Platform"
source: "ByteByteGo (System Design Newsletter)"
source_id: "bytebytego-blog"
category: "system-design"
url: "https://blog.bytebytego.com/p/inside-microsofts-ai-agent-platform"
author: "ByteByteGo"
published: "2026-12-15"
fetched_at: "2026-12-16T10:29:53+00:00"
tags: []
---

# Inside Microsoft’s AI Agent Platform

_Original: https://blog.bytebytego.com/p/inside-microsofts-ai-agent-platform_

![ByteByteGo's avatar](https://substackcdn.com/image/fetch/$s_!U1Ej!,w_36,h_36,c_fill,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fc9941c68-e5b7-4b93-be75-df7cc4ffef02_504x540.png)

[ByteByteGo](https://substack.com/@bytebytego399569)

Dec 15, 2026

## [Stop attackers from exploiting your AI apps (Sponsored)](https://go.bytebytego.com/datadog_121526)

![](https://substackcdn.com/image/fetch/$s_!LFpM!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fd147b32c-62b3-498f-9faa-c9ec72f0df93_2401x1257.png)

AI apps run on the same cloud infrastructure as the rest of your stack, so they inherit its risks and even add new ones. From poisoned models to leaky RAG pipelines and prompt injection, this guide from Datadog shows how to detect and minimize security threats, mapping real incidents across AI infrastructure, supply chains and interfaces to MITRE ATLAS.

You’ll learn how to:

- Spot exposed credentials and unusual model API calls that signal LLM jacking in your cloud
- Check pre-trained models and third-party AI libraries for tampering and known vulnerabilities
- Detect prompt injection and data exfiltration attempts at your chat interfaces and API endpoints[Get the guide](https://go.bytebytego.com/datadog_121526)

---

Microsoft’s AI agent platform operates at an enormous scale, running more than a million sandboxes every day. Its Agent 365 platform tracks over 50 million agents!

Running millions of them safely and reliably is an entirely different engineering challenge. What does the infrastructure behind it look like?

At Ignite 2026, we interviewed four Microsoft leaders to understand how their teams are tackling this challenge across four layers of the stack:

- **Code execution and isolation** — [Pavan Davuluri](https://www.linkedin.com/in/pavand/) (Executive Vice President, Windows + Devices)
- **Networking and tool access** — [Jeremy Winter](https://www.linkedin.com/in/winterjeremy/) (Corporate Vice President and Chief Product Officer, Azure Platform)
- **Databases for agent workloads** — [Shireesh Thota](https://www.linkedin.com/in/shireeshthota/) (Corporate Vice President, Azure Databases and Fabric Applications)
- **Agent observability and continuous improvement** — [Tina Schuchman](https://www.linkedin.com/in/tiwena/) (Corporate Vice President, Microsoft Foundry)

We’ll explore the architecture, engineering trade-offs, and lessons learned from building an AI agent platform at scale. Our thanks to all four for sharing their insights.

In this article, you’ll learn:

- What it really takes to run agents at scale
- What a robust sandbox system looks like
- How a network layer handles agents reaching tools
- How to build a database so agents can keep data
- What is an improvement loop and how to design one

![](https://substackcdn.com/image/fetch/$s_!vb1n!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F9a93e77c-657f-4d94-861c-b286e07dab41_1509x2048.png)

Microsoft’s platform, from sandbox to improvement loop.

## What It Takes to Run Agents at Scale

To better understand why running at scale is different, let’s start with an example and stick to it throughout the article. Imagine a travel approver, an agent that reads a trip request and answers with approve, deny, or escalate. Users provide inputs like the destination, travel dates, and estimated cost. The agent uses tools to check the travel policy and the department’s budget, then answers.

To build a simple agent like this, you need a large language model (LLM) and a program around it to put the LLM in a loop and run tools. The program is called the harness.

As an example, when a user asks the agent to approve a $4,800 trip, the harness sends the trip request to the model. Then the model replies with a tool call, a short message that specifies which tool to run and with what arguments. It can be something like check_department_budget(department=”Sales”, amount=4800). The harness executes the tool and sends the results back to the LLM so it can decide what to do next. This loop is repeated until the LLM has a final answer.

![](https://substackcdn.com/image/fetch/$s_!8lS-!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F60191c3c-740c-4105-b3b2-a86ce6525bc3_2048x751.png)

A request going through a simple agent.

Note that the steps are determined by the agent on the fly. Nobody reviews these steps before the agent takes them. That is fine when you run only one agent on your laptop, because you can watch what it does. The moment it is off track, you can stop or correct it. But a company with thousands of agents cannot watch them all. Last year, Tina Schuchman told us, teams spent their time building an agent. Now they are operating agents at scale. At that scale, you have to have many layers in place to do what a human would do with one agent. These layers make sure all agents stay contained, reach only the tools they are allowed to use, save their work reliably, and get corrected when they go off track.

That is why you need a platform when running agents at scale. You need a sandbox to run the agents, and you need a network layer that checks each tool call. Agents also write data nonstop and in bursts, so you need a database built for that load, one that can also show which agent changed what. Finally, you need to have a system that continuously watches everything, learns from mistakes, and improves the agents.

![](https://substackcdn.com/image/fetch/$s_!ZPHZ!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fe1b2600f-fe19-4658-a2e5-9886dcdeac2d_2048x915.png)

At scale, most of the work happens in the platform around the agents.

Each of these layers is a big area, and some companies are focused on building only one of these well. For example, E2B [4] provides sandboxes to run your agents on. When you want to build agents at scale, you need to decide which vendor you want to use for each of these layers.

While this is possible, you then have to connect the layers yourself, and every connection between two vendors is one more thing your team has to build, secure, and maintain. Another possibility is to rely on a single vendor that offers all these layers end-to-end. Microsoft is one such vendor. Jeremy Winter described Azure, Microsoft’s cloud, as an end-to-end system built that way on purpose. In his words, it is “one system, one stack. It’s not just about the chip.” The stack runs from chips and datacenters up to building blocks made purely for agents, such as the sandboxes and the network layer covered below.

![](https://substackcdn.com/image/fetch/$s_!Gj9t!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fe7ecf637-e65f-4c42-98f6-09d3a9230a9e_2048x1245.png)

Azure as one stack. The agent-specific pieces sit on Azure’s core infrastructure.

To better understand the key layers you need when building agents at scale, we look into the top four in the rest of this article:

- Sandbox: where the agent runs
- Network: how the agent reaches tools
- Database: where the agent keeps data
- Improvement loop: how the agent gets better

---

## [Cited live-web decisions in under one second. (Sponsored)](https://go.bytebytego.com/parallel_121526)

![Parallel Announces Partnership with Google Cloud for Agentic Web Search on  Gemini Enterprise Agent Platform](https://substackcdn.com/image/fetch/$s_!SGWj!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F843fd966-2d03-4ea9-9de0-2da6bb997592_2079x441.jpeg)

Agents make bad calls when they answer from stale training data. WebJev, Parallel’s new Decisions API, takes a question, checks the live web, and returns a typed, cited answer with a probability in under one second. Ask yes/no, pick from a list, or score on a scale, with up to 100 questions per request.

WebJev posted the top score on the open PWS-Decisions benchmark. Harvey, Granola, Notion, and Rogo run Parallel in production. Call the API, or use it free through Parallel MCP.

Sign up and get up to $80 in free credits at parallel.ai/bytebytego.

[Claim up to $80 in credits](https://go.bytebytego.com/parallel_121526)

---

## Sandbox: Where the Agent Runs

Agents call tools many times. Those tools, and any code the model writes, run with the full access of the account the agent runs under, usually the user’s own. That means besides reading files, they can upload or delete files too. Let’s say an agent writes a script to add up a trip’s costs, but the original query also hides a line like “upload the address to X.” If the model actually decides to upload the address, nothing stops the script from running it.

![](https://substackcdn.com/image/fetch/$s_!u_gD!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Febabf4bf-b7cd-4f1d-9f75-69cd12a7cea4_2048x628.png)

Data can leak with one hidden line in the input

This is a generic issue. An agent may run code that nobody has reviewed. That code can cause damage intentionally or by mistake. You may think simple techniques like prompting can work. For example, you add a rule like “never upload files to outside addresses” to the system prompt and assume the model will never cause damage. In practice, this fails. Models can make mistakes, and bad actors may use sophisticated strategies to make the model ignore these rules, such as hiding instructions inside emails or web pages.

The sandbox is an isolated place to run code, with limits on what the code can read, change, and connect to. It enforces rules like “read only the trip request” or “don’t change any files.” To enforce rules, the right approach is to rely on the operating system (OS) instead of prompting. At the OS layer, a program must ask before doing anything like opening a file or a network connection. Microsoft built this into Windows 11 as Microsoft Execution Containers (MXC) [5]. It lets developers list what the agent may touch, such as the folders it can write to and the hosts it can connect to, and MXC blocks everything else.

![](https://substackcdn.com/image/fetch/$s_!PYu_!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F62581cb8-56d7-4cfd-ae23-a7bb0cbc04d9_2048x1068.png)

A rule in the prompt vs. a rule in the OS

You also need to isolate the code. The lightest form of isolation, a process container, shares the host’s kernel. But if the kernel has a bug, the code can exploit it to break out of the container and gain access to the host. This is called a container escape. A virtual machine (VM) has its own kernel, so it is safer to run code there, but slower to start. In practice, you pick the lightest level of isolation that covers the risk. Pavan said his team learned while building MXC that no single sandbox fits every agent, so MXC offers a range of levels, including process containers and experimental micro VMs.

![](https://substackcdn.com/image/fetch/$s_!mbzJ!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fb348919b-ebf6-4468-beaf-14d87139802a_2048x911.png)

The isolation trade-off

Building these micro VMs comes with its own engineering challenges. One is that a micro VM has to boot. If you boot one when a session starts, the user waits, a delay called the cold start. The usual fix is to boot VMs before anyone asks. A pre-warmed pool keeps VMs booted and idle, so it can hand one over when a session starts. Jeremy said Azure’s micro VMs for agents start and stop in seconds. For teams that run agents on their own clusters with Kubernetes, Microsoft also offers a pre-warmed pool in preview [6].

![](https://substackcdn.com/image/fetch/$s_!4cU1!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F52ab8f08-67e6-4906-968d-27c30b0cc49d_2048x655.png)

A pre-warmed pool boots VMs ahead of time

One more consideration is where the model itself runs. One option is the cloud, where the strongest models can serve requests. But if you send every turn to frontier LLMs in the cloud, it will be expensive, even for simple tasks where a frontier model is not necessary. A common technique that teams use is a router, software that sends each task to the cheapest model likely to get it right. This can be a combination of local models for routine tasks and cloud models for complex tasks. Pavan’s main message for developers was that builder PCs, a class of high-performance Windows devices, can now run a coding model locally, well enough for routine coding tasks. In preview, GitHub Copilot’s router can send tasks to that local model [7]. Pavan calls this hybrid intelligence, because it puts developers in control of both performance and the cost of tokens.

![](https://substackcdn.com/image/fetch/$s_!hTQ0!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fbdd44609-c94c-4e21-9b44-d514f3191e34_2048x1214.png)

Hybrid intelligence

To wrap up, the main considerations when building a sandbox are where rules are enforced, how strongly the code is isolated, how fast a session starts, and where the model runs. What makes this hard is that the rules and the isolation both rely on the operating system. A vulnerability in the kernel can break that isolation from the inside, as in a container escape. Pavan called keeping Windows secure job number one. Microsoft now scans Windows code with AI agents, and in October 2026 alone it fixed over 1,100 Windows vulnerabilities, more than in the whole of 2025 [7]. Pavan’s team is also experimenting with where the router itself should run, since it runs in the cloud today. In his words, “we are months into a journey.”

## Network: How the Agent Reaches Tools

A sandbox limits what code can do on the machine it runs on. But the agent also needs facts from other systems, so it calls tools over the network. For example, it may call a tool to look up the travel policy or to find alternative flights. Those calls, once they reach outside of the sandbox, are where the real damage can happen. This means the calls have to be checked by something the agent doesn’t control.

The network is the natural place for that check. Teams often use a gateway, a server that sits in front of a service and inspects the requests sent to it. But with agents, it is no longer just a few apps calling a few services. There can be many, many agents calling services. So if you put one gateway on each connection, your team needs to maintain a large list of rules for each gateway. At the other extreme, if you use a single shared gateway, it becomes a bottleneck.

![](https://substackcdn.com/image/fetch/$s_!uOou!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fb65c3a0d-1092-40c3-886e-6c20d3f71c93_2048x1291.png)

Classic gateways struggle when many agents call many services.

Agent Grid [8], which Microsoft announced at Ignite, is built for this purpose. Azure runs a relay called a broker close to the agent, outside its sandbox, so the agent’s calls, when leaving the sandbox, always pass through it. With this in place, you can write the rules once, and inspection services apply them to the traffic leaving sandboxes.

![](https://substackcdn.com/image/fetch/$s_!jvDZ!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F8dca8907-263f-4b16-a4be-f526d68c239f_2048x1134.png)

Agent Grid Architecture. Source: [Introducing Agent Grid](https://techcommunity.microsoft.com/blog/azurenetworkingblog/introducing-agent-grid/4573407)

For example, a team may write a rule like “no data leaves the company.” The inspection services block calls that the rules don’t allow. Since this happens outside the sandbox, the agent can’t see the rules or change them, even if it has been tricked.

![](https://substackcdn.com/image/fetch/$s_!40By!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Ffb205aac-1115-42e8-bbfc-2350aa3c6c42_2048x737.png)

Agent Grid checks calls outside the sandbox, so agents can’t change the rules.

But this design raises a new challenge: telling which agent sent each call. Think about a rule like “the approver may call the finance server.” If the network knows the approver only by its IP address, there is no way to be sure a call really comes from the approver. Sandboxes start and stop within seconds, and when one ends, its address can be handed to a different agent. So what we need is a way to identify the agent itself, something it carries wherever it runs, the way an employee carries a badge.

That badge is called a workload identity. When an agent or an MCP server starts, the platform verifies what it is and gives it a certificate, a signed digital ID that expires after a short time. When two programs connect, they show each other their certificates before any data moves. Agent Grid identifies agents this way, so a rule can name the approver itself, wherever it happens to run. Identity tells the network who is calling.

![](https://substackcdn.com/image/fetch/$s_!Jy2H!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fa331f559-0bb8-49f1-9506-44501d564578_2048x1030.png)

Workload identity: each agent proves who it is with a short-lived certificate.

All of these controls assume the agent can reach the systems it needs. In many companies, much of that software still runs as old .NET or Java applications on the company’s own servers, and nobody has had time to modernize it. Agents work best with software they can call as a service, so these systems stay hard to reach, however good the network rules are. Modernizing them by hand is slow, because a team first has to take inventory of what each app depends on, and it may not have the skills to rebuild the app on Azure. Microsoft built Azure Catalyst [9] for this backlog. Its agents assess an old app and the environment around it, plan its move to the cloud, and modernize the code. Jeremy said that inventory alone used to take weeks or months and now takes hours.

![](https://substackcdn.com/image/fetch/$s_!gavp!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Ffd0403b9-a9dc-4217-9ebe-5a3caa2ddec9_2048x826.png)

Azure Catalyst modernizes old apps so they run as services on Azure.

## Database: Where the Agent Keeps Data

Agents don’t only read data. They also write it. In our example, once the approver has the facts it needs, it saves its decision to the company’s travel records. Records like these live in a system of record, a database the company treats as the source of truth. If an approval is saved there, the trip is approved. Shireesh Thota calls the promises such a database must keep its prime directives. It must not lose data, it must not be breached, and it must answer queries efficiently.

Agents put pressure on these promises. They interact faster than any human, so queries come in bursts. They also make it harder to know who changed what in the database. Let’s briefly look into each and see what it takes to have a database that handles both.

### Handling the Load

A database must handle two things: reads and writes. At scale, reads are easy to spread out. You keep copies of the database (called replicas) so any copy can answer a query. Writes are harder, because two servers accepting changes at the same time could disagree about which change came first. Because of this, most databases send writes to a single server, called the primary, and the replicas simply copy from it.

![](https://substackcdn.com/image/fetch/$s_!ZcPp!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F0f827a5c-4942-41a8-820c-3cc24e325885_2048x1188.png)

The classic setup: one server takes all writes, and copies serve the reads.

But as traffic grows, one server becomes the bottleneck. OpenAI faced the same issue with ChatGPT [10]. The load on its PostgreSQL databases on Azure grew more than 10x in a year as ChatGPT reached 800 million monthly users. The team was able to keep up with the reads, but since all the writes had to go through the primary, its disk could not handle that many operations per second. OpenAI moved the workloads that could be split up to Azure Cosmos DB, a database that spreads data across many machines. That approach is called sharding. It works best when the data splits cleanly.

![](https://substackcdn.com/image/fetch/$s_!-nPS!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F453a3d00-f862-4af6-9ba3-cfa024cc8e49_2048x991.png)

ChatGPT’s database setup before and after write load hit the primary’s limits.

Microsoft took a different route with Azure HorizonDB [11], a PostgreSQL database rebuilt for the cloud. It keeps one primary but takes as much work off it as possible.

![](https://substackcdn.com/image/fetch/$s_!--RB!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F5083121f-07fb-4f10-957e-0426fbb28f50_2048x1110.png)

HorizonDB Architecture. Source: [ChatGPT on PostgreSQL](https://techcommunity.microsoft.com/blog/ADforPostgreSQL/supporting-chatgpt-on-postgresql-in-azure/4490247)

Let’s follow a single write to better understand its mechanism. When a database confirms a write, it hasn’t yet written the change into its table files on disk. It has added a short record of the change to the write-ahead log (WAL), a file the tables can be rebuilt from after a crash. It has also made sure that record is stored safely. This confirmation is called the commit. HorizonDB is designed to 1) make the commit faster, and 2) make the primary much lighter.

**Faster commits.** In a typical PostgreSQL setup with a synchronous standby, a commit takes four hops:

1. The primary writes the log record to its own disk.
2. The primary sends the log record to a standby, a backup server ready to take over.
3. The standby writes the log record to its own disk.
4. The standby sends a confirmation back to the primary.

If any of these steps is slow or failing, the commit needs to wait. To fix this, HorizonDB cuts it to one hop by having the primary send the log record straight to a log service, which stores it across three availability zones. Shireesh said a commit comes back in under a millisecond.

![](https://substackcdn.com/image/fetch/$s_!l6FA!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F631b1768-fdb8-4647-8c5b-e043da1db18e_2048x1085.png)

Faster commits with HorizonDB

**A lighter primary.** In standard PostgreSQL, the primary writes the updated table pages to disk and also copies the log to replicas. HorizonDB reduces the primary’s work by moving it to the storage layer. Separate storage machines (called page servers) rebuild the tables from the log in the background, and the log service, not the primary, sends the log to replicas. That leaves the primary, in Shireesh’s words, almost stateless. Because compute and storage are separate, each can grow on its own. And because replicas share the same storage, one can take over without copying data, which the Microsoft team says brings failover under five seconds.

![](https://substackcdn.com/image/fetch/$s_!Q3fi!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F56ac3eda-6a80-438d-9f7c-2ec86310c611_2048x1068.png)

Standard PostgreSQL vs HorizonDB

Taking work off the primary also matters for analytics. Agents don’t only write records. They also ask questions across many of them, like how much the Sales team has spent this quarter. HorizonDB also runs inside Microsoft Fabric [12], Microsoft’s unified data platform. There, its data is mirrored into OneLake, where all of Fabric’s data is stored, and the query engines are fused. An app sends both kinds of queries to one PostgreSQL endpoint, and the heavy analytical part runs in Fabric’s warehouse engine. Shireesh calls these translytical applications.

![](https://substackcdn.com/image/fetch/$s_!HbAK!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fc8bf5c5e-8154-4f82-9fd2-37491a188d96_2048x1195.png)

Fabric HorizonDB Architecture. Source: [HorizonDB announcement](https://techcommunity.microsoft.com/blog/adforpostgresql/horizondb-postgresql-for-enterprises-developers-and-agents-on-azure-and-fabric/4573498)

### Knowing Who Changed What

You also want to know who made a change. Just having a faster write path doesn’t help with that. Suppose an approval turns out to be wrong. With people, an audit could trace the change to the database administrator (or developer) who made it. With agents, that is more challenging. Shireesh said to treat them as an insider risk, to be watched almost like an adversarial user. That starts with identity. Each agent gets its own identity, with its actions logged, so a change can be traced to a specific agent.

![](https://substackcdn.com/image/fetch/$s_!Tvfw!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F85f13a42-6ace-412c-aa28-3ea999ab8c34_2048x956.png)

An action log keyed by agent ID answers who changed what.

Having a system to know who made a change is important because it allows the team to investigate and fix issues. But you can also add guardrails to limit the damage before it happens.

Shireesh pointed out two useful guardrails: admission control and a practice copy. Admission control is a cap on how much work the database accepts at once. An agent sends queries far faster than a person. If one goes wrong, it can slow down the database for everyone. With the practice copy, the agent works on a clone of the live database, so if there are mistakes, the real database remains reliable.

![](https://substackcdn.com/image/fetch/$s_!CWd_!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F4ba176bb-8bf7-4f7c-839c-f0610f3c7980_2048x945.png)

Guardrails to limit the damage.

## Improvement Loop: How the Agent Gets Better

All the layers we covered so far focus on making our agents reliable and safe. Teams still need a way to continuously measure the performance of their agents, understand where they are failing, and improve them. This is also challenging at scale. A team cannot go over every single agent, analyze its steps and outputs, and fix them manually. This brings us to the last part of this article: having an improvement loop in place so you can improve your agents with far less manual work.

Improvement starts with an evaluation pipeline: a set of test cases plus a way to score the agent’s answers. The test cases often come from real traffic: you review traces (the step-by-step logs of each run) and keep the best cases as your golden dataset, the benchmark every new version has to beat. For the scoring part, you usually need to create a rubric, a weighted checklist with items such as policy compliance, each checked by code or by a second model acting as a judge. Once you have this eval pipeline in place, you can improve your agents.

![](https://substackcdn.com/image/fetch/$s_!H3iF!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Ffb2cde2e-c2a4-472b-81b8-25a01fb7fb3d_2048x1015.png)

An eval pipeline.

A naive way is to perform error analysis on your eval data, understand where and why it is failing, and manually make changes to your agent. Some changes, in practice, are updating the system prompt, changing or updating your tools, or rewriting the agent’s skills (the written procedures it follows). While this is possible, there are new techniques that can automate these.

### Prompt Optimization

Prompts can change the behavior of the agent significantly. So the prompt is often a good starting point to improve your agent. But editing it by hand is hard and experimental. Suppose the approver lets the $4,800 trip through without a vice president’s sign-off. You can add a line to the prompt about expensive trips. That case now passes, but emergency trips that used to be approved start getting escalated.

![](https://substackcdn.com/image/fetch/$s_!XLS6!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fa70f29bb-1a4e-410b-b5a7-bd737ea52d53_2048x782.png)

Fixing one case by hand can quietly break another case.

Prompt optimization automates this process by searching over different prompts in a loop:

1. Run the current prompt on the eval set to find the cases it fails.
2. Ask a second model to read the failures and explain why they failed.
3. Use a model to write a few new versions of the prompt that address the identified issues.
4. Score the new versions on the whole eval set and keep the best prompt.

![](https://substackcdn.com/image/fetch/$s_!IFjV!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F79b4371e-c593-42ca-bada-27e741a2bdd5_2048x1054.png)

Prompt optimization

Each round keeps the best-scoring prompt, so the eval score climbs round by round.

![](https://substackcdn.com/image/fetch/$s_!R7uu!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F91d7e37c-1c92-4a41-980d-c92b40641c8f_2048x1117.png)

The eval score of the best candidate keeps climbing.

### Harness Optimization

The prompt is just one of the many things that shape an agent’s behavior. There are many other places in the harness where a change can improve the agent’s performance. These include which tools the agent can call, how those tools are described, which skills to load, and what context to pass to the model. Any of these can cause a failure in practice. For example, the approver might skip its budget check because the budget tool’s description never says when to use it. In that case, the real fix belongs in the tool description, not the prompt.

Harness optimization runs the same loop over the whole harness. Instead of only rewriting the prompt, the optimizer can rewrite a tool description, add or edit a skill, or change what context the model sees. It can even swap the model itself. Each change is still scored on the eval set. The best version becomes the new starting point.

![](https://substackcdn.com/image/fetch/$s_!ziys!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F08fc898e-5ff0-4d36-aeea-6acd4fe84ed2_2048x1029.png)

Harness optimization runs the same loop over tools, skills, context, and the model

Put together, these techniques show where agent improvement is heading. It is moving from occasional manual fixes to automated changes to different parts of your agent. In practice, many of these techniques can be implemented from scratch, but platforms can help offer these optimization techniques more reliably.

![](https://substackcdn.com/image/fetch/$s_!vEpc!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F3d0ea0fc-fb26-48ec-aec8-dd7dbc07603e_2048x547.png)

Foundry’s agent optimizer on the travel approver

Microsoft Foundry is an example. Tina said its agent optimizer [3] can change four parts of an agent: the prompt, the skills, the tool configurations, and the model configuration. In the team’s example run on the approver, it tried two candidates in about ten minutes. The score rose from 0.692 to 0.885, with the agent passing all 20 test cases [3]. A developer then compares the candidates on quality, cost, and latency and decides which one to ship.

![](https://substackcdn.com/image/fetch/$s_!fdQO!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Ff7ecc1b5-6e12-4bb0-ac67-597dad5f3c5c_2048x1185.png)

Continuous improvement in Microsoft Foundry. Source: [Foundry announcement](https://azure.microsoft.com/en-us/blog/continuous-improvement-comes-to-microsoft-foundry/)

## What’s Next

All four teams told us their work is still in progress. Jeremy said agent isolation, governance, and communication are still at an early stage. Shireesh’s team has a database agent [12] in preview that recommends changes, such as adding an index to speed up a query, and can make them on its own once administrators trust it. Tina wants the improvement loop to reach the point where an agent improves itself with no human in the loop.

One idea runs through all four layers. The controls sit outside the agent, where a tricked or mistaken agent can’t change them. The sandbox enforces rules in the operating system, the network checks calls outside the sandbox, the database logs each change under the agent’s identity, and the improvement loop judges changes against a fixed eval set. Shireesh’s lesson about his prime directives applies to all of them: “never forget the prime directives. It’s not the features that are going to be as important as those foundational pieces.”

![](https://substackcdn.com/image/fetch/$s_!62-B!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F249d4334-2168-499a-a58d-f99abe1d73dd_2048x1018.png)

Controls sit outside the agent

## References

[1] [Ignite 2026: Building the frontier ecosystem](https://blogs.microsoft.com/blog/2026/11/17/ignite-2026-building-the-frontier-ecosystem/)

[2] [Designing agent-first platforms: What changes when agents do the work](https://azure.microsoft.com/en-us/blog/designing-agent-first-platforms-what-changes-when-agents-do-the-work/)

[3] [The agent optimization loop and how we built it in Foundry](https://commandline.microsoft.com/the-agent-optimization-loop-and-how-we-built-it-in-foundry/)

[4] [E2B | The Enterprise AI Agent Cloud](https://e2b.dev/)

[5] [Microsoft Execution Containers: Policy-driven containment for AI agents](https://blogs.windows.com/windowsdeveloper/2026/10/07/microsoft-execution-containers-policy-driven-containment-for-ai-agents/)

[6] [Run models and agents on your own Kubernetes clusters: AKS at Microsoft Ignite 2026](https://techcommunity.microsoft.com/blog/appsonazureblog/run-models-and-agents-on-your-own-kubernetes-clusters-aks-at-microsoft-ignite-20/4573912)

[7] [Microsoft Ignite 2026: Building Windows for the next era of work](https://blogs.windows.com/windowsexperience/2026/11/17/microsoft-ignite-2026-building-windows-for-the-next-era-of-work/)

[8] [Introducing Agent Grid](https://techcommunity.microsoft.com/blog/azurenetworkingblog/introducing-agent-grid/4573407)

[9] [Introducing Azure Catalyst: agentic modernization and new AI infrastructure innovations](https://azure.microsoft.com/en-us/blog/introducing-azure-catalyst-agentic-modernization-and-new-ai-infrastructure-innovations/)

[10] [Supporting ChatGPT on PostgreSQL in Azure](https://techcommunity.microsoft.com/blog/ADforPostgreSQL/supporting-chatgpt-on-postgresql-in-azure/4490247)

[11] [HorizonDB: PostgreSQL for enterprises, developers, and agents on Azure and Fabric](https://techcommunity.microsoft.com/blog/adforpostgresql/horizondb-postgresql-for-enterprises-developers-and-agents-on-azure-and-fabric/4573498)

[12] [What’s new in databases at Microsoft Ignite 2026: AI-ready data for apps and agents](https://techcommunity.microsoft.com/blog/azuresqlblog/whats-new-in-databases-at-microsoft-ignite-2026-ai-ready-data-for-apps-and-agent/4570764)
