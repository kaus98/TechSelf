---
title: "Personal Hubs for Ever-Changing Workflows"
source: "Gusto Engineering"
source_id: "gusto-engineering"
category: "company"
url: "https://engineering.gusto.com/personal-hubs-for-ever-changing-workflows-54668cf37df4?source=rss----645edd256348---4"
author: "Connor Dudas"
published: "2026-12-14"
fetched_at: "2026-12-15T06:04:06+00:00"
tags: []
---

# Personal Hubs for Ever-Changing Workflows

_Original: https://engineering.gusto.com/personal-hubs-for-ever-changing-workflows-54668cf37df4?source=rss----645edd256348---4_

[AI](https://medium.com/tag/ai?source=post_page---header_tags--54668cf37df4------------------------------------------)

[Agentic Workflow](https://medium.com/tag/agentic-workflow?source=post_page---header_tags--54668cf37df4------------------------------------------)

[Collaboration](https://medium.com/tag/collaboration?source=post_page---header_tags--54668cf37df4------------------------------------------)

[Developer Productivity](https://medium.com/tag/developer-productivity?source=post_page---header_tags--54668cf37df4------------------------------------------)

[Connor Dudas](https://medium.com/@cdudas17?source=post_page---byline--54668cf37df4------------------------------------------)

7 min read

·

Just now

--

co-authored by [Ryan von Kunes Newton](https://medium.com/u/2bf1cd6cb001?source=post_page---user_mention--54668cf37df4------------------------------------------)

Press enter or click to view image in full size

Originally, we planned to share our workflows and focus on the outcomes they could produce. We had built our own bespoke web apps using AI agents (‘RyanHub’ and ‘ConnorHub’ as we called them) to reduce friction in our workflows. They were streamlined to each of our own roles and needs, but worked in tandem. Ryan would crank out hundreds of small PRs, and Connor would review them (SO MANY PRS).

However, when we went to share what we had learned, we realized we were iterating on and modifying our workflows. The most interesting and important part of our learnings was not the workflow itself, but how we were constantly adapting and changing our ‘hubs’ to meet the needs of the moment, and that they were customized to us individually.

Rather than saying, “Here’s my current workflow, and you should try it,” we wanted to share *a workflow* *to build workflows*, via personal hubs.

## The beginning of our personal hubs

### RyanHub (from Ryan)

I had always shipped a high number of PRs that tended to be on the smaller side. And with AI, it was pretty easy to kick off a lot of smaller simple PRs in the background. This led to a bunch of scalability issues within GitHub. Keeping track of all of them, the CI status, and a variety of details became difficult. Even something like pagination slowed me down a bit. The bottleneck for me had become GitHub itself, which was built and designed well for traditional users and workflows, but not me currently. Every click was costing me seconds of load time (and don’t even speak of browser tab fatigue).

I decided to experiment by writing down my workflow and what information and links I cared about, and then told Claude to build me a local web app that could pull in all the information I wanted using APIs from GitHub and other tools we use. I told Claude to keep it local, so I could easily customize it and add/remove features that I wanted. In addition, because it was never going to land in a production environment, I did not have to worry about code quality as much. It was cheap and quick to build.

Press enter or click to view image in full size

After a few iterations to smooth RyanHub out, I was easily able to create and review new PRs for myself and decided to see how it would work with a larger project. Gusto has been around since 2011 — that’s 15 years of code, and there’s a lot of tech debt that never made the fold. Gusto introduced [Sorbet](https://sorbet.org/) typing a few years ago, but much of the codebase was still untyped. It’s a tedious task to type files, but it felt like something that was important with more and more AI writing code — and also AI doesn’t mind tedious tasks!

As it has always been in software, it was important to break the typing down into the smallest pieces possible. This kept it simple enough for the AI of that time (sooo long ago, right?) to perform well, and simpler for me to review and then for another human to review (all PRs previously needed a non-author approver).

I sent the agents off to do their thing and came back with hundreds of PRs that I was able to get into good shape. Awesome, the PR creation/write side was looking smooth. But then I ran into the next biggest problem… getting reviews from somebody else!

### **ConnorHub (from Connor)**

Reviewing all of these PRs was an intimidating task, especially because I was still finding bugs in the code. I found myself opening all the tabs at once, forgetting what was reviewed or not, and it took time to actually swap between each PR. I was exhausted from reviewing the PRs, and Ryan had to keep sending me the same ones over and over because he had a source of truth for what still needed to be reviewed. Filters weren’t keeping up with the speed at which I was receiving the requests. Manually maintaining a list of “here’s what needs attention right now” was the sanest way to keep track of the links.

I knew Ryan had some version of an app to manage pushing the PRs up, so I thought maybe I could build something similar for reviewing the incoming onslaught of review requests. I liked the view of the PRs enough, but I needed a better way to iterate over them and track them. So, I worked with AI to create a place where I could paste messages containing PRs, the hub would list them and I would review each of them in a drawer. I needed the same ability to comment, and approve and view the PR, but it’d also be nice to be able to investigate implementation details using AI. Within a few hours I had something comparable to my old workflow, and within a day I had something that was even better than my old workflow.

Press enter or click to view image in full size

I continued to use the tool, and it was so easy to change that I kept making small improvements. I started loading the next PRs as I was looking at the current one. I added a section to automatically show me all the open requests from my team. It became nice to know when a PR was “green” and passed CI, and that was easy to build with a few prompts that pulled in what I cared about. Slowly but surely I was building a tool that I couldn’t imagine working without.

## **Embracing your individual needs**

During the typing project, I tried to imitate Ryan’s workflow, having one Claude session open, marking up PRs in GitHub, and combing over them when I thought they were ready. Producing code in a similar manner to Ryan was still very high friction for me though, I kept forgetting what state a PR was in and felt like I was doing mental gymnastics to keep up. His workflow did not work for me: our heads just hold context differently.

So, I built up my own shipping workflow. I did really well opening PRs and maintaining one Claude session per project. That context was easy for me to jump around and then I would just review my own PRs similarly to how I was reviewing Ryan’s before sending them off to my teammates. This was a key learning for us, we each had different roles in our original discovery of AI-empowered development, and thought we could just pick up each other’s production / ingestion workflows. We worked differently for producing code, which was fine because we didn’t share a hub, and I was able to group my projects and PRs differently than Ryan. Ryan’s workflow was gibberish to me, but we were able to hand off projects to each other via PR, and then continue our own workflows for review.

## Sharing

Once we had been doing this for a while with great results, we were excited to share what we had learned with others. But what could we share when we knew even just the 2 of us had completely different ways to manage projects and context? *We shared the idea that anybody could quickly and easily build a tool personalized for their needs.*

We refused to share source code when asked, which was a bit counterintuitive for many engineers who have DRY in the back of their minds. The point was that it was quick and cheap to start from scratch when building purely with AI. And rather than relying on decisions we made from our own personal tastes, you could make your own decisions that fit yours. Sharing the source code implied that a single workflow was somehow the magic bullet everyone should be using, which we knew wasn’t true from our experience.

In sharing our workflows, hubs, and how we set it all up, we were able to give our team starting ideas. Some items from my flow would resonate and some items from Ryan’s flow would. Our team members were empowered to take those ideas and do anything they wanted with them and more. Since then, almost everybody on our team is using a variation of their own hub, along with many other Gusties who have seen a major improvement in the way they work as a result.

## Growing the way we work

Ryan and I discovered we were frequently changing our workflows. The ability to add, remove, and test features with a quick prompt was immensely powerful. Anytime I wished I had a feature or button that did something, it was only a sentence away from making it happen. To this day, I probably make changes to my working hub anywhere from 2–10 times a day.

Beyond the small features, it’s important to take a step back and assess your workflow as a whole often. It may be time to improve it, as projects you were working on changed or even with the rapid changes currently taking place in the industry. A greenfield feature will likely have different needs than a large migration effort, and so it’s important to adapt as necessary. After all, it is cheap and easy to change it!

We are excited to see where this all continues to grow, as it’s rapidly changing. If you’d like to join us on this journey, take a look at our [open positions](https://gusto.com/about/careers/join-the-team)!
