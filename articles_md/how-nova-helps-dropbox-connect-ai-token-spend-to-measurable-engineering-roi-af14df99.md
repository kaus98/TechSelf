---
title: "How Nova helps Dropbox connect AI token spend to measurable engineering ROI"
source: "Dropbox Tech Blog"
source_id: "dropbox-tech"
category: "company"
url: "https://dropbox.tech/machine-learning/nova-helps-dropbox-connect-ai-token-spend-to-measurable-engineering-roi"
author: "Cecilia Leon"
published: "2026-12-09"
fetched_at: "2026-12-14T11:27:48+00:00"
tags: []
---

# How Nova helps Dropbox connect AI token spend to measurable engineering ROI

_Original: https://dropbox.tech/machine-learning/nova-helps-dropbox-connect-ai-token-spend-to-measurable-engineering-roi_

![](https://dropbox.tech/cms/content/dam/dropbox/tech-blog/en-us/2026/december/nova/Machine%20Learning-How%20Nova%20turns%20unmanaged%20AI%20token%20spend%20into%20measurable%20engineering%20ROI-1440x305-light.png/_jcr_content/renditions/Machine%20Learning-How%20Nova%20turns%20unmanaged%20AI%20token%20spend%20into%20measurable%20engineering%20ROI-1440x305-light.webp)     ![](https://dropbox.tech/cms/content/dam/dropbox/tech-blog/en-us/2026/december/nova/Machine%20Learning-How%20Nova%20turns%20unmanaged%20AI%20token%20spend%20into%20measurable%20engineering%20ROI-1440x305-dark.png/_jcr_content/renditions/Machine%20Learning-How%20Nova%20turns%20unmanaged%20AI%20token%20spend%20into%20measurable%20engineering%20ROI-1440x305-dark.webp)

// By Cecilia Leon  and Jesse Lee • Dec 09, 2026

AI is changing how software engineers work, from suggesting a few lines of code as they type to taking on multi-step tasks that span large codebases. The more work we give coding agents, the more tokens they can use. (Tokens are the small chunks of text and code that AI models process and generate.) Many AI providers charge for models based on how many tokens they process, so as usage grows, engineering leaders need a way to connect that spend to what their teams actually accomplish.

At Dropbox, while we’re using AI to help our users do more with their files in the [new Dropbox experience](https://blog.dropbox.com/topics/company/fall-launch-2026-put-ai-to-work-in-dropbox), we’re also [using AI to help our engineers](https://dropbox.tech/machine-learning/how-aiassisted-development-helped-us-build-the-new-dropbox-experience) build and improve new products and features. The work we give coding agents can range from routine fixes to large changes that span several parts of the codebase. But the return on that investment depends on what the work delivers, whether that’s taking repetitive tasks off engineers’ plates, resolving incidents faster, or shipping new product features to customers.

That’s where Nova, our [internal platform for running AI agents](https://dropbox.tech/machine-learning/introducing-nova-our-internal-platform-for-coding-agents), comes in. Nova gives teams a standardized way to automate defined, repeatable software delivery tasks like testing, debugging, and code review inside our workflows. By running those tasks through a consistent platform, we can choose the right model for each job to balance cost and effectiveness. We can also see what engineers ship for the tokens they spend as well as how long it takes. We then use that information to decide where AI agents can help us build and improve Dropbox more efficiently.

## What it costs when teams run coding agents on their own

Understanding the return on investment for AI tools has become notoriously difficult. Two agent runs can use the same number of tokens, but one might produce a fix an engineer can approve in minutes while the other leaves them with an afternoon of debugging. A billing dashboard might show the same token count for both runs, so to see which one paid off, we need to look at what happened in code review, including whether engineers merged the change and how much rework it took. That gets harder when each team sets up its own tools and records spending separately from the changes engineers review.

Teams often build those setups around a specific job. One team might give an agent the logs from a failed test and ask it to find the root cause. Another might use an agent to move code to a new framework, while a third uses one to update the software libraries its code relies on. Even for those different jobs, teams have to answer the same basic questions about which version of the code the agent should use, what it can see and change, and how to check its work before an engineer reviews it.

When teams build that setup separately, they can end up maintaining several tools that do the same basic work. The rules can vary, too. An agent might have access to more systems in one setup than it does in another, and similar code changes might have to pass different checks. Under this fragmented system, if one team improves the way it checks an agent’s work, other teams may still have to solve the same problem themselves.

As another example of unmanaged token spend, say a coding agent tries to fix a bug, but the change breaks something else. If the agent only sees “test failed,” it has to guess what went wrong. Each guess uses more tokens, and an engineer may still have to step in and fix the problem. At Dropbox, we wanted every team’s agents to get enough information to make a better second try. We also wanted to see how many of those attempts led to fixes engineers could actually ship. Rather than have each team solve those problems on its own, we built Nova to give them a shared starting point.

## What Nova unlocks for engineers

Every job in [Nova](https://dropbox.tech/machine-learning/introducing-nova-our-internal-platform-for-coding-agents) starts from a specific version of the code. Nova gives the agent an isolated environment inside [our monorepo](https://dropbox.tech/infrastructure/reducing-our-monorepo-size-to-improve-developer-velocity) where it can make and test changes using the same Bazel builds, dependencies, and CI checks engineers rely on. Teams choose which checks to run, from tests of a single piece of code to tests that make sure several parts of the software still work together. Nova then uses those results to decide what happens next. A failed check sends the change back to the agent with details about what went wrong. Once the required checks pass, the change can go to an engineer for review.

We built Nova around a simple rule: If a step can follow a deterministic pattern, ordinary software can handle it. Nova starts the tests and waits for the results, so the model doesn’t spend tokens repeatedly asking if they’re done. We use the model to decide what code to change or to write a test that checks whether a fix works.

Importantly, engineers can look back at what happened during a job, including which checks ran and where the agent had to try again. Nova typically shares proposed changes through a pull request, the same way engineers propose changes to one another. Reviewers can see exactly what the agent changed, ask for revisions, and decide whether to approve the change for merge. That lets teams delegate different kinds of work while keeping engineers in charge of which changes go into Dropbox.

Beyond individual code updates, Nova serves as a shared foundation so engineering teams don’t have to reinvent the wheel when building new agentic workflows. Nova handles the work these tools have in common. It runs jobs, limits agents’ access to what they need in approved internal systems, records what ran, and connects the results to code review. Teams across Dropbox have reused those same building blocks to create more than 40 internal tools, including tools for code migrations, code review, on-call triage, and fixing tests that sometimes fail even when the code works. And because Nova runs on our [internal infrastructure](https://dropbox.tech/infrastructure/improving-infrastructure-efficiency-for-growing-demand-in-the-age-of-ai) rather than relying on a single external provider, we avoid third-party orchestration overhead and maintain supplier independence.

For each change that goes to review, we can see how many tokens the agent used, whether engineers accepted the change, and how long that review took. That lets us compare what it costs to get similar changes through review. When we also have a baseline for how much time engineers usually spend on the work, we can assess whether using an agent saved time after accounting for review and revisions.

## Making token spend count

By connecting what an agent spends on a job to what happens in code review, Nova helps us see where the cost of that work really comes from. A model might produce a fix using fewer tokens, but the work can still cost more overall if an engineer spends an hour revising it. When we can account for that time, we get a clearer picture of where agents save engineers time and where there’s room to improve how we use them.

What we do with that information depends on where the cost comes from. If engineers accept routine updates from a less expensive model just as often, we can give it more of those jobs. A more capable model may be worth paying for on a complex change if it saves engineers time on revisions.

Because Nova provides a common interface, teams can test different models or agents on the same task under identical checks, which gives them a clear way to compare cost and quality before changing what a workflow uses. And when agents across teams keep getting stuck on the same missing instruction or unreliable test, fixing that problem once can save time and tokens for everyone who uses those tools.

At the start, the question was how to tell what we’re getting for the tokens we spend. Nova helps us answer it by connecting spending to work engineers can use and giving us a way to see whether our next decision improves the result. As we build and improve Dropbox, that helps us direct money and engineering time toward the work that makes the product more useful for our customers.

*Acknowledgments: Rob Hicks, Shahzada Farhad, Brian Huynh, and the Capacity Engineering team also contributed to this article.*

~ ~ ~

*If developing innovative products, experiences, and infrastructure excites you, come build the future with us! Visit*[*dropbox.jobs*](https://jobs.dropbox.com/)*to see our open roles.*

---

// Tags

- Machine Learning
- agents
- AI
- Developers
- Nova

// Copy link
