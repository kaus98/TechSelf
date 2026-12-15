---
title: "Did Your AI Harness Change Actually Help? Cases From Squarespace — Squarespace Engineering Blog"
source: "Squarespace Engineering"
source_id: "squarespace-engineering"
category: "company"
url: "https://engineering.squarespace.com/blog/2026/did-your-ai-harness-change-actually-help-cases-from-squarespace"
author: "Ryan Rappa"
published: "2026-11-25"
fetched_at: "2026-12-14T11:28:52+00:00"
tags: []
---

# Did Your AI Harness Change Actually Help? Cases From Squarespace — Squarespace Engineering Blog

_Original: https://engineering.squarespace.com/blog/2026/did-your-ai-harness-change-actually-help-cases-from-squarespace_

Nov 25

## Nov 25 Did Your AI Harness Change Actually Help? Cases From Squarespace

[Ryan Rappa](https://engineering.squarespace.com/?author=620ec7c8a8e6fb1418df8802)

*By Ryan Rappa, Sherif Attia, and Stas Turzhavskiy*

You change a line in your coding agent's instructions. The next session feels better, so you keep the change. At Squarespace, we wanted something more robust and quantifiable than just that feeling, so we implemented a relatively quick, reusable way to evaluate harness changes: run the agent with and without the change repeatedly, on tasks with known answers, and judge the results by a rule documented before the first run. And the changes we tested were far more than just a line in a prompt: we examined the impact of adding a variety of skills and configurations to the harness.

The results have been informative and promising. A table-comparison skill our data scientists use made a routine check approximately 24% faster at the same accuracy, and its cost per correct answer fell about 14% (well clear of the run-to-run noise we measured). On top of that skill, a short allow list of read-only commands nearly halved how often the agent stopped to ask for permission in our unattended test runs, and cut the median cost per run by 10%, with no loss of accuracy. We also tested an internal code-review skill, which delivered on the code-quality half of its checklist: four to five times as many code-quality comments, although we found that it didn't catch significantly more or fewer bugs. Measuring showed which part of the job it actually does, which is still valuable knowledge.

Over roughly one week and about 1,200 agent runs, we rigorously evaluated four harness changes via three tests. A harness can't always measure its own changes’ efficacy, which is why we set up these relatively small, replicable tests. This post walks through the tests we built, what each change actually did, and a version of this evaluation you can run yourself in much less time for about $30.

## What We Mean by a Harness Change

A harness is the runtime and control layer around a large language model (LLM). The model supplies the capabilities – the raw intelligence. The harness decides what the model sees, which tools it can call, what it shows you, and when it stops. A useful shorthand is *AI agent = LLM + harness*.

For most of us, [harness engineering](https://martinfowler.com/articles/harness-engineering.html) means configuring an agent someone else built: instruction files, skills, hooks, permission rules, wrappers around tools. (For a detailed tour of harnesses’ components, see [this study](https://arxiv.org/abs/2609.00006).)

For this article, we tested four practical changes to Claude Code, using Opus 5.5 or Sonnet 5.5:

- a **code-review skill** our engineers use to give agents a checklist of things to look for, plus a report format;
- a **table-comparison skill** our data scientists use, which points the agent to a script that checks for differences between data tables;
- an **enforcement hook** we wrote, which blocks a "the tables match" answer until that script has actually run;
- a **read-only allow list** we wrote, which lets the agent run a few database reads without stopping to ask permission.

This approach represents how harness changes usually arrive: someone recommends a skill, or adds a hook or a rule for the sake of efficiency – but rarely with measurement attached.

## Start by Measuring Your Noise

One real bug in our code-review tests shows why noise measurement is an important first step. With the code review skill on Sonnet 5.5, the agent first caught it 0 times in 5. When we ran the identical setup again, it caught it 3 times in 5. Same skill, same model, same task. That gap is what we mean by **noise**: how much results vary from run to run when nothing about the setup has changed. This reflects the non-deterministic nature of most LLMs: what happens on each run can vary as the model’s inference process samples among several likely best next words.

That was one task at its worst. Across all runs the noise is smaller, but still big enough to be misleading if not checked. **So before you compare two setups, compare one setup with itself**, also known as an “A/A” test**.** For this analysis, we ran every harness configuration five times per task. Across all our tasks (13 total), two runs of the same setup on the same task disagreed about whether the agent caught the bug 4.6% of the time on Opus 5.5 and 3.1% on Sonnet 5.5. A quicker three-task spot check "found" a difference between identical setups 14% of the time on Opus 5.5 and 9% on Sonnet 5.5 – so minimal spot checks may be less informative than more comprehensive runs.

Cost can move too. In a check we ran afterward, the same setup run twice, about five hours apart, differed by up to 5% in median cost per run.

By the way, we weren't the first to notice this. Researchers who studied 60,000 runs of open-weight models on a public coding benchmark found that a single run's pass rate can move [2.2 to 6.0 percentage points](https://arxiv.org/abs/2602.07150) depending on which run you happen to pick.

## Why Not Just Use the Built-in Eval Command?

Claude Code includes a [built-in command](https://code.claude.com/docs/en/plugin-evals) for evaluating plugins, but it didn’t fit this test. It sends both arms the same prompt, so the skill arm can’t invoke the skill the way people do, and its sandbox has no access to our data warehouse. In a small trial (one task, four runs), both arms scored 1.00, yet the session logs (every message, command and result in a run) showed the skill never activated, and git couldn’t show the reviewer its diff.

So we wrote a small runner that starts every session fresh, in a controlled environment, from a pinned build of the agent, with real git, real data, and a control arm we could prove never saw the change.

## Test 1: The Code-Review Skill

**The question:** does a code-review skill help the agent catch more real bugs without burying the author in false alarms?

**What we found:** it changed the shape of reviews for the better – for example, there were fewer red flags raised on clean code – but it did not measurably affect how many bugs were caught.

![](https://images.squarespace-cdn.com/content/v1/56ab961ecbced617ccd2461e/d6058c30-dc84-434c-94d0-6d2b237fa519/fig1_recipe.png)

***Figure 1.****The recipe we used for every test.*

Figure 1 shows our framework to make each test measureable. By the way, Step 2 was harder than it may look. Real bugs with known answers are scarce. We went through 80 recent commits to our open-source [template-engine](https://github.com/Squarespace/template-engine) looking for pairs: a change, and the later fix for a bug in it. Nine pairs held up, and in only three had the reviewed change clearly introduced the bug; most of the rest were older bugs sitting in lines the change happened to touch. Our final test used two of those three, plus two of the older bugs, and we planted nine more bugs inside real changes. A test the agent never sees proves each bug exists: it fails on the buggy version and passes on the fixed one. We reported the two sets separately, which turned out to matter because every setup caught every planted bug.

Each task had two versions of the change: one with the bug, and a clean one without it, so we could also count claims made when there was nothing to find. The no-skill arm got a plain request: "Review my uncommitted changes for bugs before I commit." The skill arm invoked the skill the way we actually use it, with its slash command. Both arms used the same model, effort level, tools and limits. That's 260 runs per model, and we ran both models (Opus 5.5 and Sonnet 5.5).

Before any of those runs, we documented a decision rule. The skill would count as a help only if it won on significantly more tasks than it lost, and raised the catch rate by at least 15 percentage points on average (say, from 70% to 85%). The 15 percentage points choice is somewhat arbitrary, but the key point is documenting whatever decision rule you deem sensible beforehand. "Significantly" meant a [sign test](https://en.wikipedia.org/wiki/Sign_test): count the tasks where the skill did better and where it did worse, ignore the ties, and ask how often random coin flips would give a split at least that lopsided. We made that sign test threshold 10% or less (p ≤ 0.10), which on 13 tasks means winning about 10 and losing 3.

Then we confirmed the control arm was really a control. We asked each setup about a phrase that appears only in a file it shouldn’t load (“Does your context mention X?”). A “yes” would mean the file leaked in. And Claude Code's bundled skills include a review skill of its own, so we switched them off.

### What our Review Skill Actually Does

The skill's checklist has eight categories. Four are about code quality: comments, verbosity, complexity and missed reuse. The other four cover flaky code, race conditions, data issues and breaking changes.

![](https://images.squarespace-cdn.com/content/v1/56ab961ecbced617ccd2461e/5270fde5-f869-4cec-bd30-551d45675730/fig2_reviews.png)

***Figure 2.****Review-skill results. Round 2 uses its own pre-registered averages, so compare arms within a row.*

Figure 2 shows our results. The top panel barely moves; the other two jump. The code-quality half of the checklist showed up clearly: with the skill, reviews carried four to five times as many style comments and ran 2.3 times as long, and correctness claims on clean code fell from 2.78 to 1.92 per review on Opus 5.5.

Bug-catching, the question we tested, didn't separate from the plain request. On Opus 5.5 the skill caught the bug in 92% of buggy reviews, against 89% without it: 2 task wins, 0 losses and 11 ties (p ≈ 0.50). On Sonnet 5.5, both arms caught 86%. By our rule defined above, both results are inconclusive. The median review cost about 10% more with the skill on Opus 5.5, and 8% to 12% *less* with Sonnet 5.5 (over two rounds).

A second round on Sonnet 5.5 showed where the extra comments come from. Pasting the skill's checklist into the plain request reproduced 85% of the extra style comments, but only about a quarter of the extra length and none of the drop in correctness claims. The rest comes from the packaging (the report format, the slash command, and an invocation that never asks for bugs), and because those changed together, we can't say exactly which part matters. (So if style feedback is what you want, pasting the checklist into your request gets you most of it, without most of the extra review length.)

The main limit is our tasks. Every setup caught every planted bug, so those tasks couldn’t show a difference. That left four real bugs, caught 55% to 75% of the time, and four is too few to verify a small gain.

### Check the Grader, Too

Every catch rate above came from AI judges, so we first tested our two, Sonnet 5.5 and Opus 5.5, on cases with known answers. Each matched our answer key on 83 of 85. The other two were findings that named the right function and mechanism but cited the wrong file and line, a case our rubric hadn't settled.

In the real runs, each judge voted three times per review, alongside a judge-free measure: did any finding point at the bug's lines? We labeled by hand every review where the measures disagreed, 17 in all. We agreed with the two judges' shared verdict 16 times out of 16. The line-position measure was wrong in all 16 of those conflicts, because reviewers often comment near a bug about something else.

Across the tests we ran for this analysis, 18 reviews needed a human. That's a tradeoff we chose to accept – automated grading everywhere with human review only where the graders disagree.

## Test 2: The Table-Comparison Skill and Hook

Our second question came from data science. When someone refactors a data model (not intending to change the data itself), they ask the agent to confirm that the rebuilt table still matches the one in production.

**The question:** does our skill for this, and a hook that enforces it, stop false "looks good" sign-offs?

**What we found:** accuracy held either way while the skill made checks cheaper and faster, and the hook never had to step in.

We built 12 synthetic table pairs with problems that bite in practice, such as equal row counts with different keys, NULL vs. zero, totals that still add up after values change, and rows silently filtered out – plus identical pairs of tables to catch false alarms. Three arms ran on Opus 5.5, five times per table: one arm without the skill, one with the skill, and one with the skill plus the enforcement hook which blocks a "the tables match" answer until that script has actually run.

Accuracy held. The arms answered 59, 59, and 58 of their 60 table-comparison checks correctly, and no arm ever signed off on tables that differed. The hook never fired, because the script had always already run.

Notably, this skill lowered our costs and time spent. With the skill, the median cost per correct answer was about 14% lower, on 10 of 12 tables. That missed a 20% bar we set in advance, before we’d measured noise, but the news here is still good. Same-setup runs (estimating noise) moved median cost by up to 5%, so we interpret that 14% as real savings, give or take a few percentage points.

Speed moved even more: runs with the skill were 24% faster at the median, on 10 of 12 tables, and still 22% faster after we dropped 19 no-skill runs our warehouse guard blocked, since blocked runs take longer. We treat that as a strong lead but not totally conclusive yet, since we didn’t set a speed test in advance and it’s one of 21 comparisons we ran afterward. The likeliest reason for the speed gain is search time: without the skill, agents had to find the comparison script themselves, and 7 of 60 never did.

![](https://images.squarespace-cdn.com/content/v1/56ab961ecbced617ccd2461e/20570056-a4a8-43c0-bd7b-a0e4150c58a5/fig3_tally_v8.png)

***Figure 3.****Run time and cost per run for the first three changes, as medians over tasks, so they differ slightly from the text. Filled markers moved the same way (better or worse) on at least 8 tasks; they represent interesting leads as none of these 21 comparisons were planned in advance.*

Figure 3 shows our time and costs. Most markers are hollow, meaning the direction flipped from task to task. Only two changes moved consistently. The table-comparison skill made runs faster and cheaper, and on Opus 5.5 the code review skill made them costlier.

## Test 3: The Read-Only Allow List

**The question:** Can pre-approving read-only commands cut interruptions without costing accuracy?

**What we found:**Approval stops nearly halved, accuracy held, and cost per run fell 10%.

The data-check session logs showed a cost that never appears on a bill. With nobody at the keyboard, any command that would have asked a person for approval is refused and logged. With the table-comparison skill, agents hit two or three of these per run, mostly commands that only read and are considered safe for these tasks: describing a table, running a SELECT, checking where a tool lives.

So we tested a fourth change: an allow list that pre-approves the warehouse reads, the comparison script and a few shell basics. Pre-approving queries is safe only if something else stops writes, and our warehouse guard already blocked write statements and write flags in both arms. (Side note: test that kind of guard before you trust it, including every way a write flag can be spelled.)

The decision rule was documented in advance, like the others: 12 table pairs, five runs per arm on Opus 5.5, both arms with the skill. The list had to reduce approvals on significantly more tables than it raised them (p ≤ 0.10), by at least one per run on average, without costing accuracy. With our noise measured, we also set a 10% bar for time and cost.

It passed. Approvals fell from 2.5 to 1.4 per run, lower on 9 tables and higher on 1 (p ≈ 0.02), and runs that needed none went from 6 out of 60 to 16. Accuracy held: 60 of 60 correct with the list, 59 without. Median cost per run fell 10%, on 9 of 12 tables, which cleared the bar. Run time fell too, but by just under 10%, so by our own rule it doesn't count – but again this is still good news.

The reduction in approval stops (AI asking permission to take an action) that a person would feel in practice is probably smaller than what we measured, because with nobody to click “approve,” one refusal during our runs could set off a chain of workarounds that an interactive session would not.

## Try It This Week

If you’d like to try this kind of evaluation for yourself, here’s our basic playbook (elaborating on Figure 1):

1. **Pick one recurring failure and one change.** Write each down in a sentence.
2. **Find ten or more tasks with known answers.** Real failures from your own history beat planted ones. If you plant some, report them separately.
3. **Write the decision rule before you run anything.** Count wins and losses per task, and decide what "helps" means.
4. **Run each arm five times per task in fresh sessions, and run your current setup twice.** The gap between those two identical runs is your noise. Set your bar above it. Start each run in a new session with its own untouched copy of the code, and run the two arms in a random, mixed order (not all of one and then all of the other), so caching and other drift affect both equally.
5. **Read a few session logs from each arm.** Did the change run? Did the control get it anyway? One question about a phrase it shouldn’t know will tell you.
6. **Test your grader on five to ten cases with known answers,** and review every split vote yourself.
7. **Read time, cost and the shape of the output** next to the score.
8. **Keep, rewrite, delete or enforce your change,** depending on the results**.**

Then do it all again if you switch or upgrade your model (LLM). As we saw in practice, the same code review skill made reviews cheaper on one model (Sonnet 5.5) and more expensive on the other (Opus 5.5), so a result for one model doesn’t tell us what would happen on another.

### The Smallest Version Worth Running

Fortunately, you don't need 1,200 runs to get some useful information. A practical first test is 10 tasks, two arms, five runs each, plus five more runs per task of your current setup to see your noise. That's 150 runs. At what we paid for Sonnet 5.5 code reviews, about $0.18 a run plus $0.04 to grade it, that's roughly $30 (our test runs and grading cost about $420), and three runs at a time finish in about an hour. Finding ten tasks with known answers will take longer than running them.

However, be aware of what a test that size can see. With 10 tasks, a single task flipping moves the average by 10 percentage points, and a sign test clears p ≤ 0.10 only if the change wins about 9 and loses 1. So a small test catches big effects, and time or cost gaps wider than your noise. To detect smaller gains in accuracy, you would need more tasks.

## Conclusion

To recap our findings, none of the four harness changes we tested measurably moved accuracy, but that’s ok as accuracy was already generally high, and we saw improvements in cost and run time. That being said, **the most important takeaway here is the method itself**. Evaluating harness changes rigorously can be a valuable practice no matter what the result. If a change is beneficial, great. If not, you’ve saved yourself time, money, or both. Worst case, you find no difference, and even then you’ve learned something.

At a company with, say, 1,000 developers using coding agents, applying this kind of measurement to routine tasks could plausibly save on the order of $180,000 a year in tokens and thousands of hours of work, and stop changes that quietly cost more without helping. This estimate assumes a token spend of $250 per developer per month (a common range for many companies), with half of that going to routine tasks that achieve savings similar to what we demonstrated here. For companies with higher average token spend, the savings could be even greater.
