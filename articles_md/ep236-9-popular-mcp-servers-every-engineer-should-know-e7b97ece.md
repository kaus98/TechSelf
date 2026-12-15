---
title: "EP236: 9 Popular MCP Servers Every Engineer Should Know"
source: "ByteByteGo (System Design Newsletter)"
source_id: "bytebytego-blog"
category: "system-design"
url: "https://blog.bytebytego.com/p/ep236-9-popular-mcp-servers-every"
author: "ByteByteGo"
published: "2026-12-12"
fetched_at: "2026-12-14T11:32:48+00:00"
tags: []
---

# EP236: 9 Popular MCP Servers Every Engineer Should Know

_Original: https://blog.bytebytego.com/p/ep236-9-popular-mcp-servers-every_

![ByteByteGo's avatar](https://substackcdn.com/image/fetch/$s_!U1Ej!,w_36,h_36,c_fill,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fc9941c68-e5b7-4b93-be75-df7cc4ffef02_504x540.png)

[ByteByteGo](https://substack.com/@bytebytego399569)

Dec 12, 2026

## [Build with Gemini in Google Antigravity. (Sponsored)](https://go.bytebytego.com/antigravity_121226)

![](https://substackcdn.com/image/fetch/$s_!a8rs!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F2e8cce4d-02ee-4077-a006-5d0c2307ac65_1200x1200.png)

Google Antigravity is made for how you actually ship software now. Built with Google’s frontier Gemini models, it lets you direct autonomous agents to plan changes, write code, run terminal commands, and verify their work in a real browser. Review inspectable plans and diffs as you go, from weekend prototypes to production codebases. Get started today. *Rate Limits and Terms apply.*

[Try Google Antigravity](https://go.bytebytego.com/antigravity_121226)

---

This week’s system design refresher:

- [How to Evaluate an AI Agent (Free Live Workshop)](https://live.bytebytego.com/masterclasses/evaluate-ai-agents?utm_source=alex&utm_medium=social&utm_campaign=ai-evals-webinar-dec15)
- 9 Popular MCP Servers Every Engineer Should Know
- Blue-Green vs Canary vs Rolling Deployments
- 9 Distributed Systems Patterns You Should Know
- Why Does Git Revert Cause Conflicts?

---

## [How to Evaluate an AI Agent (Free Live Workshop)](https://live.bytebytego.com/masterclasses/evaluate-ai-agents?utm_source=alex&utm_medium=social&utm_campaign=ai-evals-webinar-dec15)

![](https://substackcdn.com/image/fetch/$s_!ZTYJ!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F9b1def06-e0f8-44e8-a862-c90094d7f538_1280x1464.jpeg)

“If there is one thing we can teach people, it’s that writing evals is probably the most important thing.” — Mike Krieger (Anthropic CPO)

Writing evals is becoming a core skill for engineers and PMs. In fact, it’s now a part of the Anthropic, Meta, and Google interview processes. But there’s very little formal training on how to build this skill.

On **December 15 at 12pm PT**, we’re hosting a **free live workshop** with Manjeet Singh, Sr. Director of PM at Salesforce and creator of our top-selling course AI Evals in Practice.

📅 **Tuesday, Dec 15 @ 12pm PT (45 min)**  
**💻 Live on Zoom**

You’ll learn how to:  
 ✔️ Define what success and failure look like before you test an agent  
 ✔️ Verify what the agent actually did, not just what it said it did  
 ✔️ Make sure your grader can’t be fooled by a convincing answer

[👉 Register for free](https://live.bytebytego.com/masterclasses/evaluate-ai-agents?utm_source=alex&utm_medium=social&utm_campaign=ai-evals-webinar-dec15)

---

## 9 Popular MCP Servers Every Engineer Should Know

MCP gives your agent access to external tools. This is powerful because more tools often translate to more capability. The diagram below groups 9 popular MCP servers into 4 categories.

![Image](https://substackcdn.com/image/fetch/$s_!nwH_!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fc16da429-0988-47ba-81ba-b0391d845c4b_1695x2048.png)

1. Browser and web: Use these MCP servers to let agents drive and debug from your browsers. They can do automation, traces, and network inspection.
2. Code and files: These MCP servers connect agents to repos or files on your local system. When you use them, your agent can interact with PRs and issues, and read, write, or search on your filesystem.
3. Docs and design: These servers ground agents in fresh documents and knowledge bases, which leads to fewer hallucinations.
4. Prod and data: These MCP servers connect agents to your production systems and databases. They let your agent investigate errors or run SQL queries.

Over to you: Which category do you connect to your agent first?

---

## Blue-Green vs Canary vs Rolling Deployments

![Image](https://substackcdn.com/image/fetch/$s_!Jc65!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fd2b1afaf-8cdc-4ddb-8b13-8290edd17006_1695x2048.png)

Blue-Green deployment: You maintain two separate identical environments. The blue environment runs the current application version. The new version is deployed and tested in the green environment. Once the new application looks ready, all the production traffic is switched to the new version. The main trade-off in this type of deployment is the cost of maintaining two identical environments.

Canary deployment: In this type of deployment, instead of sending all the traffic to the new version, only a small percentage of the traffic or the users are redirected to the new version. You observe the results, and if nothing breaks, then gradually redirect more traffic to the new version until the complete switch is done.

Rolling deployment: In this type of deployment, you start off by replacing the old version of your application with the new one on a small number of instances. If application behavior is normal, then you deploy on more instances until every instance runs the new version.

---

## 9 Distributed Systems Patterns You Should Know

![Image](https://substackcdn.com/image/fetch/$s_!aJjm!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F79e409f6-979a-4756-9366-de84824ab9d8_2484x3002.png)

- In replication, you make exact copies of your data and store them on different servers.
- In sharding, you break a large database horizontally, so different rows live on separate machines.
- In consistent hashing, you distribute data across different machines or servers using a virtual circular ring.
- PubSub is an asynchronous messaging pattern that decouples service creators from service consumers.
- In circuit breaker distributed pattern, it stops an application from repeatedly executing an operation that is likely to fail.
- In Retry with a backoff pattern, you handle temporary network glitches or brief service timeouts. It is a resiliency pattern.
- In the leader election pattern, you designate a single master node to manage actions and maintain cluster state. It’s what stops two nodes from thinking they’re in charge.
- In quorum read/write pattern, you ensure enough replicas agree on each read and write so that the set overlaps. It is a data consistency pattern that is used in distributed databases to guarantee up-to-date information.
- Saga is a design pattern that manages distributed transactions through a sequence of local transactions across multiple microservices. If one step fails, each earlier step is undone by its own compensating action.

---

## Why Does Git Revert Cause Conflicts?

![No alternative text description for this image](https://substackcdn.com/image/fetch/$s_!6UGD!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F265133fd-d0f8-48c0-b170-73f6e6a49fec_1280x1605.jpeg)

git revert looks straightforward until it throws a conflict. Here’s why that happens.

- What git revert actually does: Unlike reset, a revert doesn’t rewrite history. Instead, it creates a new commit that undoes the changes from an earlier one. This keeps your history clean, traceable, and safe for shared branches.
- Why revert conflicts happen: Conflicts appear when a later commit changed the same lines as the commit you’re trying to undo.

Example in the diagram:

- Commit C2 added a feature
- Commit C3 changed those same lines
- Reverting C2 now collides with changes from C3

Git can’t know which version is correct, so a revert conflict is triggered.

- How to resolve it:  
1. Run git revert C2  
2. Git pauses when it hits the conflict  
3. You manually fix the file  
4. Stage it  
5. Continue the revert

Git then creates a new commit that cleanly undoes C2 while keeping C3 intact.

Over to you: Have you ever hit a revert conflict at the worst possible moment? How did you resolve it?
