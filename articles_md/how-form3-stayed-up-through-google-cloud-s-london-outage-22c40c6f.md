---
title: "How Form3 stayed up through Google Cloud's London outage"
source: "Cockroach Labs Blog"
source_id: "cockroach-labs-blog"
category: "company"
url: "https://www.cockroachlabs.com/blog/form3-google-cloud-london-outage/"
author: "Brandon Sanchez"
published: "2026-12-07"
fetched_at: "2026-12-15T06:14:00+00:00"
tags: []
---

# How Form3 stayed up through Google Cloud's London outage

_Original: https://www.cockroachlabs.com/blog/form3-google-cloud-london-outage/_

## The outage![Copy Icon](https://www.cockroachlabs.com/images/icons/copy-icon.svg)

On the morning of October 20, 2026, a power failure took down Google Cloud's europe-west2-b zone in London. Apps stopped working. A major UK neobank lost card payments and ATM withdrawals. Remote court hearings across England and Wales were delayed. [Google's incident report](https://status.cloud.google.com/incidents/Xs2XTHzAVC9YnafnPyzj) lists dozens of affected services, and the damage even spread to zones that never lost power, as failover traffic piled onto the capacity that remained.

By Google's own clock, the incident ran from 07:00 to just after 13:00 London time, about six hours, and some services took more than seven and a half hours to fully recover.

## What five nines means for a payments platform![Copy Icon](https://www.cockroachlabs.com/images/icons/copy-icon.svg)

[Form3](https://www.cockroachlabs.com/customers/form3/) is an account-to-account payments platform. When you pay your mortgage or send a friend money, Form3 is often the network that manages the transaction between bank accounts. "Traditionally, banks did this themselves," says Edward Wilde, Form3's CTO and one of its founding engineers. Now Form3 handles that work on behalf of many banks.

Form3's customers count on that service being available. Any downtime for the Form3 platform means that important payments can't be completed. "Medical bills can't get paid, mortgages can't get paid. That has real-world consequences," Edward says. So Form3 set its availability target where a bank would: [five nines](https://www.cockroachlabs.com/blog/brief-history-high-availability/) and above, roughly five minutes of downtime per year. That made the seven-hour cloud outage a serious test of Form3's architecture.

## What Form3 saw during the outage![Copy Icon](https://www.cockroachlabs.com/images/icons/copy-icon.svg)

Form3’s engineers were alerted within minutes of the GCP outage. “Our internal alerts went off,” says Kevin Holditch, Form3’s VP of Engineering for Platform. Edward saw the incident being discussed in the team’s Slack channel. “We treat it very seriously when a hyperscaler is unavailable,” he says. “It has the potential to be a large incident.” “The only impact was a small latency spike that lasted probably less than a minute,” Kevin says. Edward's summary of the morning: “I was very happy to see that our system behaved as it was designed. I could really take a backseat, and it was just business as usual.”

As in most cases of database resilience, this story is hard to dramatize, as it’s largely a story of things *not*happening. It’s a story of databases not failing, of payment services not going down, of Form3’s customers not making fraught phone calls, and of their businesses not being impacted. The morning was pretty quiet, all things considered.

## How CockroachDB kept running when a zone failed![Copy Icon](https://www.cockroachlabs.com/images/icons/copy-icon.svg)

The calmness of the day was due to architectural decisions that the team had made way back in 2021. Form3 was still a single-cloud company then, running on Amazon RDS for PostgreSQL. That same year, the UK's Prudential Regulation Authority published [new guidance](https://www.prarulebook.co.uk/guidance/supervisory-statements/ss02-21-outsourcing-and-third-party-risk-management/10-business-continuity-and-exit-plans/31-03-2022?p=1) requiring banks to have a tested exit plan for every critical supplier, including their cloud provider. Banks, in turn, needed the same assurance from the companies running their payments. Form3's answer was to stop depending on any one cloud at all.

Their platform runs across AWS, Microsoft Azure, and Google Cloud at the same time. In each cloud it occupies a region, and in each region it spreads across three availability zones. That is nine zones in total, and underneath all of it sits a single logical CockroachDB cluster that spans all nine.

[![Form3's single CockroachDB cluster across nine zones in AWS, Azure and Google Cloud](https://images.ctfassets.net/00voh0j35590/3pcx476KexSJZuKfEeMKbo/b643fe1053edade46c0991e0be8ede21/form3-nine-zone-cluster.gif)](https://images.ctfassets.net/00voh0j35590/3pcx476KexSJZuKfEeMKbo/b643fe1053edade46c0991e0be8ede21/form3-nine-zone-cluster.gif)

It's one cluster with nodes in every zone, configured so that no single zone, and no single cloud, holds a majority of any range's replicas.

When GCP's europe-west2-b lost power, every CockroachDB node in it went down too. But each range is kept consistent by a Raft consensus group that only needs a majority of its replicas to keep committing writes, and the survivors still had theirs. The only visible disturbance came from ranges whose *leaseholder*, the replica that coordinates traffic for that range, lived in the dead zone; those leases had to move to a surviving replica. That is the latency spike Kevin saw: "The database took just under a minute to rebalance. After that, the system self-healed automatically and payments resumed processing without any impact.

None of this involved a runbook or a human. "We didn't really need to worry about the mechanics of how that actually works, because Cockroach dealt with that," says Kevin. And on the customer side? "They wouldn't have noticed that anything had occurred," Edward says. "All the payments flowed as expected during the incident window with minimal impact."

## Multi-cloud resilience is worth it![Copy Icon](https://www.cockroachlabs.com/images/icons/copy-icon.svg)

There are easier, and cheaper, ways of running a database estate than distributing data across three cloud providers, and for years people put that to the Form3 team. "Is it worth it? Is the complexity, is the cost worth it?" Edward says. "But I don't see that questioning anymore." Cloud providers are excellent, and they will occasionally be unavailable in a region. A platform that relies on these providers needs to account for that. "We've certainly not seen a better way of doing it than to use a multi-cloud architecture," Edward says, "if you want to achieve five nines and above availability."

CockroachDB is the foundation that Form3's multi-cloud architecture is built on. "Cockroach was one of the key pieces of technology that enabled us to come up with this product, this design that we have today," Edward says. Consider what Form3 didn't have to build: no replication layer stitched between three clouds, no failover controller deciding when to promote a standby, no reconciliation job to work out which copy of a payment is the real one. Every node in every zone accepts reads and writes, replicas are placed and rebalanced automatically, and the database upgrades itself one node at a time without ever going offline. "We could just deploy it in this fault-tolerant way, running across the three hyperscalers, and we got that resiliency out of the box," Kevin says.

"The name Cockroach very much reflects the nature of the product," Edward says. "It's very hard to make it break."

Want your next cloud outage to be a non-event? Read how CockroachDB's [multi-region capabilities](https://www.cockroachlabs.com/docs/stable/multiregion-overview) keep data available through zone and region failures.
