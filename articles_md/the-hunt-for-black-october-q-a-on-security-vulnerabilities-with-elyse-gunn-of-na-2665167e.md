---
title: "The hunt for Black October: Q&A on security vulnerabilities with Elyse Gunn of Nasuni - Stack Overflow"
source: "Stack Overflow Engineering"
source_id: "stack-overflow-engineering"
category: "company"
url: "https://stackoverflow.blog/2026/12/14/the-hunt-for-black-october-q-and-a-on-security-vulnerabilities-with-elyse-gunn-of-nasuni/"
author: ""
published: "2026-12-14"
fetched_at: "2026-12-15T06:04:21+00:00"
tags: []
---

# The hunt for Black October: Q&A on security vulnerabilities with Elyse Gunn of Nasuni - Stack Overflow

_Original: https://stackoverflow.blog/2026/12/14/the-hunt-for-black-october-q-and-a-on-security-vulnerabilities-with-elyse-gunn-of-nasuni/_

*The last couple of month have been rough from a security perspective: so-called Black October saw multiple significant issue that affected almost everyone: PHP2Shell, LiteLLM, eMudhra, and others. November was even worse, with disruptions to Outlook, the FAA, and even the NSA. Anecdotally, I’ve heard of team working 80-90 hours trying to remediate vulnerabilities as fast as they arrive. I chatted with [Elyse Gunn](https://www.linkedin.com/in/elyse-gunn/), Chief Information Security Officer at [Nasuni](https://www.nasuni.com/)*,*who provide an enterprise platform for secure enterprise data.*

*—-----------------------------------------------------------------------*

***Q:**A couple of months ago, there were a whole bunch of big security incidents folks are calling "Black October", including the eMudhra and PHP2Shell incidents. Can you give a quick overview of why some of these were important?*

**A:**What stood out about October was not a single root cause, but how quickly different kinds of failures turned into operational problems and how much of that speed now comes from AI on the *offensive* side.

The PHP2Shell vulnerabilities were found with AI assistance and exploitation was reported within hours of the fixes shipping. Attackers were chaining them with other flaws within days. The old assumption that you have a few weeks to test and schedule a patch no longer holds, especially for internet-facing systems. Teams need to be able to inventory what’s exposed, patch or apply mitigations within hours, and keep detection running while they do.

The LiteLLM incident showed how a compromised developer or AI tool can become a path to credentials and other systems. The malicious release was live for only about two hours, but any machine that installed it had to be treated as fully compromised. A short exposure window still means a long cleanup: rotating every secret the host could reach and working out what the attacker actually touched.

The eMudhra case is a useful counterweight. No AI was involved. Weak keys were sitting in plain sight until someone looked. AI makes that kind of looking cheap, so process failures that stayed hidden for years are now much easier to find, for defenders and attackers alike.

And the IDCF Cloud ransomware attack raised a different question: what happens when the environment you rely on for recovery is hit by the same incident? Customers who depended on the provider’s own snapshots found they couldn’t recover from them, while those with independent backups had a path forward.

Taken together, these incidents reinforce the importance of designing for what happens after a security control fails and doing it at machine speed. Organizations need to know how fast they can patch or mitigate, contain compromised access, determine what was actually exposed, and recover if the primary environment is unavailable. Those answers should be tested and measured in hours, not weeks.

***Q:**Since AI has started finding vulnerabilities in existing software, I don't know that we've seen such a compressed period of vulnerabilities announced. Why is this happening right now? Or have there been other months full of CVEs like this that didn't get named by the news?*

**A:** It’s hard to say what hasn’t been named by the news, but I do think something has changed. AI is making vulnerability discovery cheaper and faster, and that was a factor in October. Researchers used AI models to help find the PHP flaws, and at least one write-up of the incident I’ve seen says the company involved expects findings like this to increase sharply in the coming months. AI didn’t create these flaws. They were already there, and now they’re easier to find, for defenders and attackers alike. So I’d expect more months like this, whether or not they get a name.

But the operational problem is not simply the number of CVEs. It’s the time required to establish context. A security team may need to determine whether a vulnerable component is actually present, whether it has been modified or backported, and whether a scanner is reporting a real exposure or an outdated version signal.

That means response speed must be paired with judgment. Known-exploited vulnerabilities may justify an accelerated response, while routine changes still need enough validation to avoid creating a new problem. The goal is to build the asset visibility and triage process now, so those decisions take hours instead of days when the next one lands.

***Q:**While these incidents affected a lot of people, many of the affected software were open-source dependencies that many devs might not have heard of. What kind of risk does the increasingly linked OSS dependency chain pose to enterprises?*

**A:**The risk is that a trusted dependency can become a trusted path into the enterprise. A piece of open-source software does not need to be widely known inside an organization to matter if it sits inside an application, holds credentials, or connects to sensitive systems.

That makes dependency management an access question as much as a software question. Security teams need visibility into what components are in use, what they can reach, and which credentials they depend on. They also need a clear way to revoke access when a trusted component is compromised.

The same principle applies to AI and developer tools. Organizations should know what those tools can access before they are deployed in sensitive environments, and they should test how far a compromise could travel before an incident forces them to find out.

***Q:**Security has traditionally been a little less of a concern in software design as it slows the process down, and agentic coding produces code so fast that it's hard to check for vulnerabilities. Are there processes that contemporary software builders can integrate that will ensure secure code at scale?*

**A:**Security has to be built into the development loop rather than treated as a review step at the end. Agentic coding can produce and modify code faster than a person can realistically inspect it line by line, so the process has to shift toward automated validation, clear permissions, and continuous monitoring.

That means checking code and dependencies as they are introduced, limiting what development tools and agents can access, and making sure changes can be traced back to the system or agent that made them. Human review still matters, but it should be focused where the risk is highest rather than trying to manually inspect every change.

The important part is having those controls in place before something goes wrong. When code is being generated at machine speed, security processes need to operate at machine speed too.

***Q:**Security incidents seem to be one of the tasks requiring the highest context to engage with. Are there emerging best practices in gathering, managing, and utilizing that context?*

**A;**Context starts with knowing what data and systems you have, where they live, who can access them and how those permissions are being used. That becomes even more important as AI agents gain access to enterprise data and interact across systems. One place this is especially evident is unstructured data: it often holds the business context AI systems need, but its varied formats, locations, and permissions can make it harder to consistently identify and control.

Security teams also need to connect that visibility to governance and response. Classification, access controls, and permission-aware AI adoption can help establish what should be accessible, while continuous monitoring can show when that behavior changes. The goal is to have enough context to quickly determine what happened, what was affected, and what needs to be contained.

That context also needs to support recovery. Organizations should be able to move from detection to containment to recovery without having to reconstruct their data environment in the middle of an incident. Building those capabilities into the data infrastructure gives security teams a much clearer picture of both the risk and the path forward.

***Q:**A Black October has led into a darker November, with bank breaches, compromises within the NSA, the Outlook outage, and the nationwide ground stop of air traffic thanks to an FAA upgrade, possibly AI related. While last month was the hunt for bug October, this feels like systemic failures, and I think people are getting a little conspiratorial about it. Are these months failures of the same exploit category or is there something else happening?*

**A:**At this stage, I wouldn’t want to speculate too much, as the details around several of these incidents are still emerging. What I do think is interesting is that, taken together, they’re a reminder of just how interconnected our technology environments have become and how quickly disruption in one area can have broader consequences.

For security leaders, the focus should be on preparing for disruption regardless of the cause. That means building resilience into the infrastructure, protecting critical data and making sure the organization can recover quickly when systems go down.
