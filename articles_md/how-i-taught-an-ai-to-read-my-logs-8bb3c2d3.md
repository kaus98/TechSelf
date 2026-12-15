---
title: "How I Taught an AI to Read My Logs"
source: "Expedia Group Tech Blog"
source_id: "expedia-group-tech"
category: "company"
url: "https://medium.com/expedia-group-tech/how-i-taught-an-ai-to-read-my-logs-9c04f1cfa750?source=rss----38998a53046f---4"
author: "Vincent DANIEL"
published: "2026-11-10"
fetched_at: "2026-12-15T06:05:21+00:00"
tags: []
---

# How I Taught an AI to Read My Logs

_Original: https://medium.com/expedia-group-tech/how-i-taught-an-ai-to-read-my-logs-9c04f1cfa750?source=rss----38998a53046f---4_

[Spark](https://medium.com/tag/spark?source=post_page---header_tags--9c04f1cfa750------------------------------------------)

[Apache Iceberg](https://medium.com/tag/apache-iceberg?source=post_page---header_tags--9c04f1cfa750------------------------------------------)

[AWS](https://medium.com/tag/aws?source=post_page---header_tags--9c04f1cfa750------------------------------------------)

[Fine Tuning](https://medium.com/tag/fine-tuning?source=post_page---header_tags--9c04f1cfa750------------------------------------------)

[Data Science](https://medium.com/tag/data-science?source=post_page---header_tags--9c04f1cfa750------------------------------------------)

## [Expedia Group Technology - Data](https://medium.com/expedia-group-tech/subpage/data)

## *AI-assisted data engineering at Expedia Group — and less squinting at Spark execution plans*

[Vincent DANIEL](https://medium.com/@vincent_daniel?source=post_page---byline--9c04f1cfa750------------------------------------------)

8 min read

·

Nov 10, 2026

--

Press enter or click to view image in full size

Photo by Queensland, Australia on Unsplash

Anyone who has actually opened a Spark execution plan to figure out why a job is slow or expensive knows what the pain looks like. It’s not one screen — it’s the Spark UI’s stage DAG, then the SQL tab’s physical plan with nested `Exchange`, `BroadcastHashJoin`, and `SortMergeJoin` operators stacked five levels deep, then a separate executors tab to check whether any of that actually correlates with memory pressure, then cross-referencing timestamps against a job's config history to rule out "did someone change something last week." Reading a plan correctly means holding all of that in your head at once, and most of it is stored in different tabs that don't talk to each other. Doing this well takes real practice, and doing it under time pressure — a pipeline failed overnight, someone needs an answer before standup — is exactly when people take the fastest wrong guess instead of the right slow one.

This is the part of the job that AI turned out to be genuinely good at, and it’s the part of the last two years worth focusing on.

## A brief origin point: Iceberg V3

The first place this paid off concretely was migrating tables to Apache Iceberg’s V3 format after it shipped in mid-2025. The work itself was conversational — reading a table’s delete-file accumulation, reading the actual scan plan against that table, deciding whether a merge-on-read migration to deletion vectors was worth it, then checking the resulting plan again to confirm it worked. Daily compute cost on a couple of pipelines that got this treatment dropped by more than 90%. That’s a good result, but the more important thing it proved was narrower: that reading a real execution plan and matching it against real table metadata, rather than trusting what the DDL or the job config claimed, was something an AI could do reliably enough to act on. (The deletion-vector mechanics themselves are covered in more depth separately: [Deletion Vectors and Puffin Files: MERGE in the New V3 Iceberg Format](https://medium.com/@vincent_daniel/deletion-vectors-and-puffin-files-merge-in-the-new-v3-iceberg-format-565188036d0c).) That one-off, table-by-table exercise is what eventually got packaged into a repeatable skill — but the skill’s value was never really about Iceberg. It was about not having to read the plan by hand anymore.

## Where this actually shows up: reading the execution plan instead of guessing from configuration

Two skills now do this reading for us — one after a job has finished, one while it’s still running — and both are built around the same premise: the plan and the execution trace tell you what happened; the config and the code only tell you what someone intended.

**The cost-analysis skill reads the plan after the fact, on every expensive job.** For the two or three most costly jobs in a pipeline, it pulls the actual stage summary (shuffle and spill volumes, task skew), the actual executor summary (peak memory against what was allocated), and the literal SQL execution plan the engine produced — the same tabs a human would have to cross-reference by hand, done automatically and correlated in seconds instead of the better part of an hour. That turns into diagnoses that are hard to make correctly by eye:

- Skipped stages vs. wasted stages. A stage the plan skips is a cache hit doing its job, not idle compute — easy to misread as “this stage never ran” if you’re scanning the DAG quickly, and the skill is built to recognize the difference rather than flag it as an anomaly. It’s the same judgment call discussed separately in Optimizing CTEs on Apache Spark: When to Cache and When Not To: a repeatedly-rescanned CTE is real cost worth fixing, but reflexively caching everything isn’t free either, and telling the two apart from a plan requires actually tracing which stage re-executes the same subtree.
- Near-capacity vs. already spilling. Peak executor memory at 99% of a container with zero spill and the same peak with active spill look nearly identical on a summary chart — one is a warning for next week, the other is money being spent right now. Distinguishing them means reading the actual spill metric per stage, not the aggregate memory graph.
- Full-scan **MERGE INTO** detection. This is the plan-reading catch I'd put ahead of the others: the skill checks whether a merge statement's target-side condition is filtered the same way its source is. A plan with an unfiltered target ON clause against a windowed source looks completely unremarkable at a glance — it's the kind of thing a human reviewer skims past — but it forces a full-table scan every run, and where a WHEN NOT MATCHED BY SOURCE clause is present, it can delete rows outside the intended window. This was caught as active, ongoing data loss on more than one pipeline during a routine cost sweep, because the skill compared the plan's actual scan boundaries against what the source windowing implied instead of trusting that the code did what its comments said. More on why this specific plan shape is so costly on Iceberg tables specifically: Boost Iceberg Performance and Cut Compute Costs with Well-Scoped MERGE Statements.
- Driver-side vs. executor-side memory failures. Recurring out-of-memory kills are the textbook trigger for “give it more executor memory” — a reasonable guess from the error message alone. Reading the actual heap trace changes the diagnosis: if executor heap usage at the moment of failure was near zero, the failure is on the driver side (in one case, file-transfer buffering), and more executor memory would have done nothing.
- JVM heap pressure vs. off-heap memory pressure. A separate pipeline kept failing with the same OOM error after someone manually doubled executor memory — because in both configurations, JVM heap usage topped out at only 11–23% of what was allocated. The memory being exhausted was Python process memory outside the JVM, invisible to anyone reading the Spark memory config and assuming that’s where the ceiling was.
- Stale tables, caught through metadata rather than assumption. Not every finding comes from a Spark plan — some come from asking the catalog itself a question a human would rarely think to ask on a routine pass: when did this table actually last get written to? Through a Trino MCP connection, the skill queries a table’s Iceberg snapshot history directly — no ad hoc SQL session, no remembering the right metadata table name — and checks the most recent commit timestamp against the analysis window. A table with no write in the last 30 days but ongoing shared maintenance cost is pure waste hiding in plain sight, invisible unless something actually checks the snapshot log instead of assuming a table is “probably fine” because nobody’s complained. The same Trino MCP path is used to reconcile a repo’s DDL against what genuinely exists in the live catalog — turning up tables that were dropped in one environment but never removed from source, or tables the catalog thinks are current but haven’t been touched in months. Once a table is confirmed genuinely stale or corrupted, the lowcode deployment skill takes over: registering it cleanly as a trash table with the right ownership tags before dropping it, or, for a table stuck in a corrupted metadata state, running the unregister-and-re-register recovery sequence — again pulling the current state through the same metadata queries rather than guessing at what’s safe to touch.

Reading a plan well enough to catch any one of these by eye is a real, learned skill — the kind senior engineers build over years of exactly this kind of incident. Having it done automatically, correctly, and consistently on every top-cost job is what turned troubleshooting from “hope the person on call has seen this exact failure before” into a repeatable ten-minute pass. The limits get documented rather than papered over: a pre-signed dashboard URL that’s already been used needs a fresh request, and a job older than roughly 30 days has no server-side trace left to read at all — a hard platform limit, not something worth retrying around.

**The lowcode deployment skill reads the plan while the job is still running — and, increasingly, before it’s even committed.** Rather than deploying straight to production and waiting for a downstream alert to say something went wrong, it can run the same job as a live dry run first: executing the actual statement against a non-production table or branch (the same Write-Audit-Publish pattern behind Iceberg’s branch-based validation — see [Chill Your Data With Iceberg: Write-Audit-Publish](https://medium.com/expedia-group-tech/chill-your-data-with-iceberg-write-audit-publish-746c9eb3db48)), watching the real plan and stage progress it produces, and confirming the change behaves as expected before anything touches production data. For a risky operation — an Iceberg format upgrade, a DDL change with ownership implications — that dry run is what turns “we think this is safe” into “we watched it run safely.” Once a deployment does go to production, the skill keeps watching: it polls the running job’s stage progress every ten seconds or so for the duration of the deployment, the same live equivalent of the plan a human would otherwise only get to inspect after the fact. That’s the difference between discovering a failure an hour later and starting a fresh debugging session, versus watching it fail in the same session it was deployed in and fixing it before moving on. The same live view — from the dry run or the real deployment — is what lets it pick the right recovery procedure — a corrupted table metadata state, a write that committed conflicting deletion vectors, a stale table confirmed through the catalog checks above — from the actual job trace rather than guessing from an error message.

## What actually changed

Not the model getting smarter — the willingness to go read the plan instead of guessing from the config, every single time, on every job that matters, instead of only when someone finally has an hour free to dig in properly. That’s the same instinct that started with one engineer squinting at a scan plan to decide whether an Iceberg table was worth migrating, now running automatically across a whole portfolio of pipelines — querying the catalog directly through Trino MCP, dry-running risky changes before they touch production, reading real execution traces, and fixing what it finds rather than just reporting it. The dollar savings and the incident catches are both downstream of that one habit, not the point of it.

*Related reading:*

- *Deletion Vectors and Puffin Files: MERGE in the New V3 Iceberg Format*
- *Optimizing CTEs on Apache Spark: When to Cache and When Not To*
- *Boost Iceberg Performance and Cut Compute Costs with Well-Scoped MERGE Statements*
- *Chill Your Data With Iceberg: Write-Audit-Publish*
