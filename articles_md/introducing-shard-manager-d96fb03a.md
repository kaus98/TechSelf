---
title: "Introducing Shard Manager"
source: "Uber Engineering"
source_id: "uber-engineering"
category: "company"
url: "https://www.uber.com/blog/introducing-shard-manager/"
author: ""
published: "2026-11-11"
fetched_at: "2026-12-14T14:19:01+00:00"
tags: []
---

# Introducing Shard Manager

_Original: https://www.uber.com/blog/introducing-shard-manager/_

November 11, 2026

JH

Jakob Haahr Taankvist

Senior Software Engineer

AH

Andreas Holt

Software Engineer I

GY

Gaziza Yestemirova

Software Engineer II

![CPU usage drops and stabilizes after Shard Manager introduction, with lower peaks and reduced variability.](https://cn-geo1.uber.com/image-proc/crop/resizecrop/udam/format=auto/width=552/height=0/srcb64=aHR0cHM6Ly90Yi1zdGF0aWMudWJlci5jb20vcHJvZC91ZGFtLWFzc2V0cy9kMTgwODAyNi1lOWM3LTRmZjktOWI0MS1iM2YxZmRiNWUxMzIucG5n)

Share this article

## Introduction

Distributing shards evenly across hosts doesn’t guarantee an evenly distributed workload. Some shards receive substantially more traffic than others, leaving individual hosts overloaded while capacity remains available elsewhere. For engineers operating sharded services, this imbalance costs hosts, because a cluster is sized for its hottest host, and it complicates capacity planning and troubleshooting.

Shard Manager is a general-purpose, open-source sharding service available in the[cadence-workflow GitHub organization](https://github.com/cadence-workflow/shard-manager). It separates shard ownership decisions from application logic and provides load-aware placement, client libraries, and operational tools. Although Cadence is its first production application at Uber, the integration model supports any sharded service. The first onboarded service shows a 38% reduction in CPU usage on its hottest host.

This post explains the design, its integration with Cadence, and the production results at Uber. Engineers facing uneven workloads can use these lessons to evaluate whether explicit shard placement would help their own systems.

### Background

Cadence previously relied on the [Go implementation](https://github.com/uber/ringpop-go) of [Ringpop](https://www.uber.com/us/en/blog/ringpop-open-source-nodejs-library/), a consistent-hashing library, to distribute shards. Each participating host independently derived ownership from its view of cluster membership.

![Bar chart comparing load across six hosts, with host 4 showing the highest load at 2.22× above average.](https://cn-geo1.uber.com/image-proc/resize/udam/format=auto/srcb64=aHR0cHM6Ly90Yi1zdGF0aWMudWJlci5jb20vcHJvZC91ZGFtLWFzc2V0cy8yNDIyZDJhYi1mMWFjLTRjZDQtOWFlNy03ZGZkNzI3MGM0MzUucG5n)

*Figure 1: Hash ring solutions like Ringpop can lead to skewed shard distribution, since they don’t account for shard load.*

This approach had three limitations. First, distributing shard counts didn’t account for differences in shard load. Second, inconsistent membership views made ownership difficult to diagnose because there was no authoritative assignment record. Third, operators couldn’t directly steer placement: moving work required changing cluster membership.

In Cadence’s history and matching services, uneven shard placement created hot hosts. Without autoscalers, operators had to continually add and remove hosts to redistribute shards and relieve overloaded hosts. With autoscalers, the system kept adding hosts until all hosts fell below the target utilization, leaving much of the fleet underutilized. For a system processing billions of requests every day, this meant either constant operational toil or substantial wasted capacity.

These limitations motivated a service that makes ownership an explicit, inspectable decision. The resulting implementation uses Go, gRPC*™*, and etcd®, with application clients that report load and consume assignments.

The central design consideration was how much responsibility to put in the shared service. Applications retain responsibility for processing their shards and defining meaningful load measurements; Shard Manager handles placement and ownership coordination. This division allows different applications to use the same infrastructure without adopting Cadence-specific processing logic. Application requests never pass through Shard Manager, as Shard Manager only orchestrates who owns what.

#### Alternatives

Our design drew inspiration from Facebook® Shard Manager, Google® Slicer, Azure® Service Fabric, and Apache Helix™. These systems provided useful precedents for separating shard management from application processing. Google Slicer, for example, describes a control plane that makes placement decisions outside the request path, balancing workload while limiting movement.

We considered Apache Helix, but its primary Java interface made it hard to integrate with Go services. Uber developed a partial go-helix client, which was [archived in 2020](https://github.com/uber-go/go-helix). Helix clients also communicate directly with Apache ZooKeeper™ and depend on its Helix-specific data layout. Adopting this architecture would have introduced operational overhead, including provisioning ZooKeeper clusters. We chose a service interface that keeps storage details separate from application clients, with plans to make etcd optional and remove an infrastructure dependency.

We also considered embedding the placement controller in the sharded services themselves. This would avoid operating a separate service, but would distribute management state across applications and add coordination responsibilities to host services. A standalone service provides a clearer separation of responsibilities and a shared foundation for other applications.

#### Key Design Considerations

Several requirements guided the architecture:

- Ownership and recovery: Minimize periods with missing or conflicting owners, and retain assignment state across controller failures.
- Discovery: Let callers determine which host owns a shard.
- Different shard lifecycles: Support both predefined shard sets and dynamically created shards.
- Application integration: Keep processing logic in the application while exposing shard management through a service interface.
- Open source adoption: Make the service usable without dependencies on proprietary infrastructure.
- Separation of data and control planes: Keep Shard Manager out of the primary request path for reliability and low latency.

These considerations led to a standalone service with Go clients and gRPC interfaces. Applications report shard load and process assigned work, while Shard Manager coordinates ownership and placement.

### Architecture

The architecture has five main components:

- Shard Manager service: Determines ownership and runs rebalancing, with one elected leader per namespace.
- Spectators: Applications that need to know who owns which shard and how to route to the owners.
- Executors: Applications that process assigned shards and report shard loads for the shards they own.
- etcd: Persists assignment state and supports leader election.
- smctl: CLI tool that provides inspection and operational commands.

Namespaces separate configuration and balancing decisions for different sets of shards.

Figure 2: Shard Manager assigns shards to Cadence Matching service (executor) hosts.

Figure 3: Cadence Frontend service (spectator) receives the shard map.

Figure 4: Cadence Frontend service (spectator) routes sharded requests to the right Matching service (executor) host.

Executors periodically report their status and shard load. Shard Manager returns their assignments and streams ownership updates to spectators. Spectators cache those mappings and route requests directly to the appropriate executor, keeping Shard Manager outside the application request path. Applications communicate through Shard Manager rather than accessing etcd directly.

In Cadence, Matching hosts process task-list shards, while Frontend uses the spectator client to locate their owners. A service can also perform both roles when it needs to process local shards and route requests to peers.

The key architectural distinction from the previous hash-ring approach is explicit ownership combined with application-reported load. Placement can change in response to workload conditions without requiring a membership change.

### UI/Design

Shard Manager’s operational interface is the *smctl* command-line tool. Operators can inspect a shard’s owner, list executors, drain a host, and drain or restore individual shards.

For example:

Figure 5: Example Shard Manager CLI commands showing shard inspections and executor drains.

These operations give engineers a direct way to inspect and influence placement. Host draining removes work from a selected executor; shard draining leaves a specific shard unassigned.

For application developers, integration happens through Go clients. The application supplies a shard processor with lifecycle methods and a load report. The executor client manages heartbeats and assignment updates, while the spectator client provides ownership lookups.

### Development Challenges

A key engineering tradeoff is balancing responsiveness against unnecessary shard movement. Reacting to every short-lived spike would cause repeated reassignments, while reacting too slowly would prolong overload.

The greedy balancing algorithm addresses this through smoothed load measurements, upper and lower thresholds, a movement budget, and a cooldown after ownership changes. It considers moves that improve balance and selects a shard that brings source and destination loads closer together.

For example, suppose one host has load 160, comprising shards with loads 100 and 60, while another host has load 40. Moving the 60-load shard gives both hosts load 100. Moving the largest shard would produce a less balanced result.

These controls deliberately trade some speed of convergence for fewer moves. Their effectiveness also depends on applications reporting load measurements that reflect actual work.

#### Coordinating the Migration Between Ownership Systems

Migrating an existing service to Shard Manager requires coordinating both shard ownership and request routing. During the transition, all participating services must agree on which ownership system applies to a given shard. If some instances use the existing system while others use Shard Manager, conflicting ownership and routing decisions can stall shard processing.

To reduce propagation delays, we moved Cadence’s migration control into its database-backed configuration store. This gave instances a shared source of truth and shortened the window in which they could observe different migration settings.

### Use Cases at Uber

Cadence’s Matching service now uses Shard Manager throughout Uber. Matching routes workflow and activity tasks to workers, with task lists serving as its shards.

In a production cluster presented in the [original blog post](https://cadenceworkflow.io/blog/2026/10/30/balancing-cadence-shards-with-shard-manager/), CPU utilization on the hottest Matching host fell by 38%. The hottest-to-average host utilization ratio decreased on average from approximately 2.3× to 1.4× on average. Because cluster sizing depends on the hottest host, the improved distribution allows the same traffic to run on about 40% fewer hosts.

Placement quality was also compared with a constraint solver. Across 24 workload snapshots, Shard Manager’s load spread was within 5% of the solver’s optimal result in 23 snapshots and within 1% in 14.

These results demonstrate improved capacity utilization. Operationally, explicit ownership and targeted draining also give engineers more direct control during investigation and maintenance.

### ![Bar chart showing shard distribution across six hosts, highlighting moved shards in blue and load ratios below each host.](https://cn-geo1.uber.com/image-proc/resize/udam/format=auto/srcb64=aHR0cHM6Ly90Yi1zdGF0aWMudWJlci5jb20vcHJvZC91ZGFtLWFzc2V0cy9hN2NlODQyNi1jOTg1LTQ0YzYtODFiMi01NDAyOGVkZGZiMTEucG5n)Figure 6: Shard Manager rebalances shards to keep host loads within an acceptance band around the average.Next Steps

The next planned integration is Cadence History, which manages workflow state and execution. Moving its shards is more complex than moving Matching task lists, but the team expects opportunities for further utilization improvements.

Another planned change is making etcd optional, enabling Shard Manager to run entirely in memory. The project also welcomes integrations beyond Cadence.

Together, these directions extend the same engineering objective: use infrastructure capacity more efficiently while making sharded services easier to operate.

The Shard Manager roadmap will be published and tracked in[Shard Manager’s Projects Page](https://github.com/cadence-workflow/shard-manager/projects). We welcome community input:[open an issue](https://github.com/cadence-workflow/shard-manager/issues) to ask questions, request features, or share feedback.

## Conclusion

Shard Manager makes shard placement an explicit operational capability. It combines application-reported load, centralized ownership, and direct operator controls to address limitations of count-based distribution.

Cadence’s production results at Uber demonstrate the value of this approach. As an open-source, general-purpose service, Shard Manager also gives other engineering teams a foundation to evaluate and adopt for their own workloads.

Explore the[source code](https://github.com/cadence-workflow/shard-manager) and[service integration guide](https://cadenceworkflow.io/docs/shard-manager/integration/) to get started.

For a deeper look at load balancing and production results, read[Introducing Shard Manager on the Cadence blog](https://cadenceworkflow.io/blog/2026/10/30/balancing-cadence-shards-with-shard-manager/).

## Acknowledgments

We thank Seva Kaloshin, Eleonora Di Gregorio, Ilya Ojereliev and Taylan Isikdemir for their contributions to Shard Manager’s design and development.

Andreas Holt and Theis Mathiassen collaborated with the team on their master’s thesis, [*Extending the Load Balancing for Cadence*](https://kbdk-aub.primo.exlibrisgroup.com/permalink/45KBDK_AUB/42msm8/alma9922496022205762), which analyzes the load-balancing algorithm, evaluates its placement quality against a near-optimal solution, and explores potential extensions.

We also thank our leadership for their guidance and support, and our partner teams across Cadence for their reviews and feedback throughout the project.

Cover Photo Attribution: Owned by Uber.

*Apache Helix, Apache Zookeeper, and the star logo are either registered trademarks or trademarks of the Apache Software Foundation in the United States and/or other countries. The use of these marks implies no endorsement by The Apache Software Foundation.*

*Azure® is a registered trademark of Microsoft, Inc.*

*etcd® and gRPC are registered trademarks of The Linux Foundation® in the United States and other countries. No endorsement by The Linux Foundation is implied by the use of these marks.*

*Facebook® is a registered trademark of Meta Platforms, Inc.*

*Google® is a trademark of Google LLC and this blog post is not endorsed by or affiliated with Google in any way.*

Written by

JH

Jakob Haahr Taankvist

Senior Software Engineer

Jakob is a Senior Software Engineer at Uber and a Cadence maintainer. He is the engineering lead for Shard Manager and led its development from initial design through production rollout at Uber.

AH

Andreas Holt

Software Engineer I

Andreas Holt is a Software Engineer on the Cadence team at Uber. He worked on Shard Manager's load balancing as part of his master's thesis.

GY

Gaziza Yestemirova

Software Engineer II

Gaziza Yestemirova is a Software Engineer at Uber, where she has been contributing to the development and maintenance of Cadence. She is currently working on the Shard Manager service.

JK

Jan Kisel

Staff Software Engineer

Jan Kisel is a Staff Software Engineer at Uber and a team lead. He proposed the idea of Shard Manager and drove its integration with Cadence.

Category

[Engineering](https://www.uber.com/in/en/blog/engineering/)[Backend](https://www.uber.com/in/en/blog/engineering/backend/)

Related Articles

6 articles

![](https://cn-geo1.uber.com/image-proc/crop/resizecrop/udam/format=auto/width=407/height=0/srcb64=aHR0cHM6Ly90Yi1zdGF0aWMudWJlci5jb20vcHJvZC91ZGFtLWFzc2V0cy80NTM5ODcxNy01MTFiLTRlOTYtOThmOC0wNTcyZmVkZGU0MjEucG5n)

AI / ML

Engineering

[From Prompt to Solution: The Platform Behind 30,000 AI-Built Apps at Uber](https://www.uber.com/in/en/blog/ai-vibe-coding/)

December 10, 2026

![](https://cn-geo1.uber.com/image-proc/crop/resizecrop/udam/format=auto/width=407/height=0/srcb64=aHR0cHM6Ly90Yi1zdGF0aWMudWJlci5jb20vcHJvZC91ZGFtLWFzc2V0cy82NjZjNTE5NC02MjQ0LTQ4OWMtYjBjYy05MjViYzM1ZGEzZjUucG5n)

Backend

Engineering

[How Uber Validates Failover Resilience In Production](https://www.uber.com/in/en/blog/validating-production-failovers/)

December 3, 2026

![](https://cn-geo1.uber.com/image-proc/crop/resizecrop/udam/format=auto/width=407/height=0/srcb64=aHR0cHM6Ly90Yi1zdGF0aWMudWJlci5jb20vcHJvZC91ZGFtLWFzc2V0cy8wMGVjOGRjNi1kYmQ5LTQ1MDYtOTBmMC04NzY5ZDJjNmI0NjAucG5n)

Backend

Data

Engineering

[Ready for Take-Off: Streamlining the Airport Experience](https://www.uber.com/in/en/blog/streamlining-the-airport-experience/)

December 1, 2026

![](https://cn-geo1.uber.com/image-proc/crop/resizecrop/udam/format=auto/width=407/height=0/srcb64=aHR0cHM6Ly90Yi1zdGF0aWMudWJlci5jb20vcHJvZC91ZGFtLWFzc2V0cy9iMjliZWVmYi04OTExLTQ1M2MtOWJhOC00OGEzNWU2MzUyNDEucG5n)

AI / ML

Engineering

[How Uber Evals 1 Million Agent Skill Invocations a Month](https://www.uber.com/in/en/blog/optimizing-ubers-agent-skills/)

November 23, 2026

![](https://cn-geo1.uber.com/image-proc/crop/resizecrop/udam/format=auto/width=407/height=0/srcb64=aHR0cHM6Ly90Yi1zdGF0aWMudWJlci5jb20vcHJvZC91ZGFtLWFzc2V0cy81MmQ4ZjhlMy1iOTYxLTQ5NmYtYmFiMS04Y2E0OWYwZjk4NjEucG5n)

Data

Engineering

[Velox at Uber: Rebuilding Presto's® Execution Engine for Speed and Scale](https://www.uber.com/in/en/blog/velox-at-uber/)

November 10, 2026

![](https://cn-geo1.uber.com/image-proc/crop/resizecrop/udam/format=auto/width=407/height=0/srcb64=aHR0cHM6Ly90Yi1zdGF0aWMudWJlci5jb20vcHJvZC91ZGFtLWFzc2V0cy83OGYwMGI5MS0wOTdlLTQwOTQtOTYxYy0wNGUwMzIyNTEzMmMucG5n)

AI / ML

Engineering

Security

[Securing AI Agents: Lessons From Real-World Deployment](https://www.uber.com/in/en/blog/securing-ai-agents/)

November 6, 2026
