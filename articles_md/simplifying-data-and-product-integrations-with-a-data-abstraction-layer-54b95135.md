---
title: "Simplifying Data and Product Integrations with a Data Abstraction Layer"
source: "Uber Engineering"
source_id: "uber-engineering"
category: "company"
url: "https://www.uber.com/blog/data-abstraction-layer/"
author: ""
published: "2026-06-11"
fetched_at: "2026-12-14T14:35:25+00:00"
tags: []
---

# Simplifying Data and Product Integrations with a Data Abstraction Layer

_Original: https://www.uber.com/blog/data-abstraction-layer/_

June 11, 2026

DM

Daniel Musgrave

Staff Software Engineer

JY

James Yang

Senior Software Engineer

NK

Narendra Kumar

Senior Software Engineer

![Aerial view of a large stepped pyramid surrounded by green fields and ancient ruins, with pathways and scattered trees throughout the landscape.](https://cn-geo1.uber.com/image-proc/crop/resizecrop/udam/format=auto/width=552/height=0/srcb64=aHR0cHM6Ly90Yi1zdGF0aWMudWJlci5jb20vcHJvZC91ZGFtLWFzc2V0cy82ZDg1MzliMC04MmQ4LTQ4YWMtOGQ5Ni1lYWE2ZmIxMTkyNzAuanBlZw==)

Share this article

If you work with data regularly, how often have you run into this?

**The widget_metrics_v2 table is the source of truth for widget metrics. Prior to 2025, use the widget_metrics_v1 table instead. There are some differences between these tables—the count_widgits metric used to be called num_widgets in v1, and average_widgit_score is only available in v2.**

Situations like this are very common, and tooling just can’t keep up with constantly evolving product needs and data models. Queries are tightly coupled with the structure and topology of the underlying datasets, so making changes is often long, slow, and difficult.

What if we took a page out of the programming playbook and introduced an abstraction? In programming parlance, an *abstraction* hides complexity and implementation details behind a simple interface. Abstractions let consumers focus on *what* something does rather than *how* it is done, and can make it much easier to develop systems with low coupling. In this blog, we describe a data abstraction layer—or DAL—that we built at Uber to make it easier for consumers to access all kinds of data while empowering data producers to evolve models over time. Although designed to be flexible and domain agnostic, we focused initially on a critical driver of business value for Uber: ads.

### Case Study: Advertiser Reporting

Advertiser reporting is a use case that significantly benefits from this concept of an abstraction. When advertisers run ad campaigns through Uber, we gather data on how their ads are performing. One critical use case for this data is reporting, where advertisers can explore their performance data, slice and dice, compare metrics, and so on. Data is collected in near-real-time, but advertisers can also query historical data for long-term comparisons and trend analysis.

Data presentations vary from charts to tables and more. Most are configurable—advertisers can specify a time range, select campaigns, and choose the dimensions to break down on and the metrics to compute. Supporting this with traditional tools is a monumental task given the request flexibility and heterogeneity of data storage. Before onboarding to the DAL, it used to take anywhere from several weeks to a couple of months to build out a new report.

### ![Dashboard displaying advertising metrics for a 14-day period: ad spend of $178,852.16, sales totaling $4,226,346.89, return on ad spend at 2,363%, and a click-through rate of 4.91%. Below, a line graph compares two data series over time, with both showing fluctuations and a general decline toward the end of the period.](https://cn-geo1.uber.com/image-proc/resize/udam/format=auto/srcb64=aHR0cHM6Ly90Yi1zdGF0aWMudWJlci5jb20vcHJvZC91ZGFtLWFzc2V0cy9iZjNkYWNhNi03MWJlLTQ5YjgtOTljZC0xOGU5M2NlNjNlMDIucG5n)Figure 1: Performance graph from the ads manager campaign management UI.Enter the DAL

The DAL is an RPC service that sits between a *data consumer* (in this case, the advertiser-facing front ends) and a *data producer*. Its responsibilities include accepting requests, determining where to source data, orchestrating queries, and assembling a coherent response. It does this through a combination of configuration files that declaratively specify data locations and relationships, and a sophisticated table resolution process that creates an execution plan to satisfy the request.

### ![Data Access Layer (DAL) architecture diagram showing two main components: Metadata and Query engine. Metadata includes table resolution, logical registry, and physical registry. Query engine consists of query generator, query runners, and result assembly. API connects to DAL, which interfaces with OLAP, Hive, MySQL, RPC, and other data sources.](https://cn-geo1.uber.com/image-proc/resize/udam/format=auto/srcb64=aHR0cHM6Ly90Yi1zdGF0aWMudWJlci5jb20vcHJvZC91ZGFtLWFzc2V0cy9jNGI5ZWU3OS05NjI3LTQwMWUtODRjYS1jZWQxZmQ2Yzg2NmIucG5n)Figure 2: High-level component diagram of the DAL showing the data flow when handling a request.Requesting Data

The DAL exposes a *FetchData* endpoint for data retrieval. The request specifies a table name, schema, time range, and filters of interest. For example, Figure 3 shows a request to get basic ad performance data for an account, broken down by campaign.

Figure 3: Example request to retrieve basic ad performance data.

The request returns a response like the one shown in Figure 4.

Figure 4: Example response.

Removing

ad_campaign_uuid

from the above request produces the same data at the account level.

Figure 5: Example account-level response.

Notice how metrics are automatically rolled up to match the new schema—the client didn’t need to do anything other than omit the dimension. This reflects a fundamental design principle of the DAL: the request specifies

what

data the consumer wants to see. The service is responsible for

how

the data is retrieved and computed.

### Behind the Scenes

A *FetchData* request is made against a logical table—an expression of a data interface that defines the shape of data without describing where or how to get it. Let’s take an example.

The *ads.advertiser_metrics* logical table exposes the schema shown in Figure 6.

Figure 6: Schema excerpt for the ads.advertiser_metrics logical table.

The

dimensions

and

metrics

elements are sets of columns of a particular

grouping type

. Dimensions and metrics generally behave as expected—dimensions are classifications used to determine the grouping key for aggregations, and metrics are measurements that can (usually) be aggregated.

If you look at the *metric* columns, you’ll notice that they have a *source* attribute. This contains a list of the physical tables candidates that provide the metric. This serves as the starting point for seeding the candidates in table resolution.

### Table Resolution

Table resolution is the process by which a query plan is generated for a request based on the logical table being queried, the time range, and the requested schema. It occurs over several phases, where a set of rules is applied to physical dataset candidates based on the columns in the request to determine the right tables to query. The major phases are

1. Schema eligibility. Candidates that don’t contain every dimension or any metric in the request are discarded.
2. Dataset availability. Tables define an availability window in terms of freshness and retention. Candidates whose availability window doesn’t intersect with the request interval are discarded.
3. Column continuity. For each metric, construct a mapping from time range to candidate. When these intervals overlap, prefer candidates that are closer in cardinality to that of the request.

From this result, we now have a set of physical tables, columns, and time ranges to query.

Figure 7 contains excerpts from the physical tables mentioned above.

Figure 7: Excerpts from an example physical table.

Explaining every part of these configurations is beyond the scope of this blog, but a few things to call out:

- Tables describe their availability windows. The realtime tables have overlapping availability with the daily table 3-8 days ago.
- Each table has the same dimensions. This is important for result assembly, described later.
- Metrics describe how they can be rolled up. All these metrics use the SUM transform, but other aggregation functions are available.

For the above request and configuration, table resolution produces the output shown in Figure 8.

Figure 8: Output of table resolution for the example request.

That is, this request will result in three queries being executed, one against each of the

realtime

tables to retrieve a subset of the metrics for the most recent 3 days, and another against the

daily

table for the remaining 4 days.

The example here is somewhat simplified. Physical table dependency graphs can be multiple layers deep, and logical tables can reference physical tables across multiple database technologies.

### Query Generation and Execution

After table resolution, the query engine is responsible for orchestrating data retrieval. Each table undergoes the following steps:

1. A query is generated to match the schema and request semantics, possibly doing aggregations, applying predicates, and running transformations.
2. The query is sent to a query runner that submits the query, waits for completion, and retrieves the response.

Both operations are database-specific, with implementations for our internal OLAP database, [Docstore](https://www.uber.com/in/en/blog/schemaless-sql-database/), Apache Hive™, and more. Note that these queries can be mixed for a single consumer request. The DAL can retrieve data from both the OLAP database and Docstore simultaneously, for example.

Here’s the query generated for *ads.realtime_metrics*for the above example. The other two tables produce similar queries with slightly different schemas and predicates.

Figure 9: Query generated for the ads.realtime_metrics table for the example request.

The engine executes queries in parallel to minimize latency. After a response has been received from each query, we move to the final stage: result assembly.

### Result Assembly

In result assembly, the individual responses to each query are assembled into a final result. There are several kinds of operations in result assembly that are conditionally invoked depending on the outcome of table resolution.

- Concatenation. Assembly concatenates datasets that are temporally adjacent. For example, if table resolution indicates that data should be read from a daily table and an hourly table, the responses from each will be concatenated together.
- Joins. Complementary datasets—meaning datasets that individually cover a subset of the metric columns—are joined together using the dimensions of each row.
- Rollups. Although aggregations are usually performed during query execution, in some situations data must be rolled up during result assembly.
- Scalar transformations. We also support a variety of other types of transformations, including virtual columns, normalizations, and reference joins.

Once assembled, the response is sent to the client.

### Using the DAL in Advertiser Reporting

The simplicity and flexibility of the DAL enables powerful use cases for advertiser reporting. Most experiences are backed by a single logical table, *ads.advertiser_metrics*. The UI sends a schema describing the shape of the data it wants to see. Figure 10 shows some examples of this.

Figure 10: Sample report definitions showing their schemas and predicates.

Notice how the definitions of these reports are very similar, with only slight modifications to the schema and/or predicate needed to produce an entirely different result. By convention, performance reports are a time-series showing how metrics change over time, while summary reports show the same data aggregated into a single data point per metric. Other reports can be produced quite easily with similarly small modifications. For example, an advertiser can get a performance report across all campaigns in an account by including both

ad_campaign_uuid

and

day_of

in the schema simultaneously.

Advertisers can also use a report builder to specify exactly which dimensions and metrics to include—similar to a pivot table—as well as a third-party API for programmatic integrations. Through the DAL these implementations become greatly simplified, as the inherently dynamic nature of the experiences matches closely with the capabilities provided by *FetchData*.

### Outcome and Next Steps

Usage of the DAL for advertiser reporting had a dramatic impact on the turnaround time for new reports. What used to be a multi-week process can now be accomplished in under two days. Furthermore, this has enabled much more sophisticated tooling for advertisers that would have been infeasible under the original architecture, with dynamic experiences ranging from user-specified filters to full-fledged report builders.

There are many exciting ways in which the DAL continues to evolve. Some of these include:

- Use case onboarding. The DAL was initially built for advertiser reporting, but was designed from the beginning to be general-purpose and domain-agnostic. It has since evolved to serve as a general DAL for ads and expanded into non-ads domains. We expect this trend to continue with time.
- Additional database integrations. Connecting the DAL to other databases is relatively straightforward via a connector interface. This makes it easier to connect data that spans across different database technologies, a crucial value add for the DAL.
- Asynchronous requests. Async is useful in situations where you need to return larger volumes of data. The DAL extends relatively easily into some aspects of asynchronous execution, but some other parts require a bit of sophistication.
- Extensibility mechanisms. While the typical request flow is fully generalized, domain-specific requirements are inevitable. The DAL provides a few extension points in the form of decorators that allow its behavior to be customized in a controlled manner to facilitate this complexity.

We discussed the implementation of a Data Abstraction Layer that provides an abstraction between the producer and consumer of datasets, which enables teams at Uber to move fast and build powerful experiences on top of data. We also described a case study of how the DAL was used to solve complex problems in advertiser reporting.

## Acknowledgments

*Cover Photo Attribution: “Beautiful aerial view of the teotihuacan pyramid of the sun and Moon in Mexico” by*[*Marie Hernandez*](mailto:marie.hernandez@uber.com)*is licensed to Uber.*

*Apache®, Apache® Hive™, and Hive™ are either registered trademarks or trademarks of the Apache Software Foundation in the United States and/or other countries. No endorsement by The Apache Software Foundation is implied by the use of these marks.*

If you’re interested in solving technically challenging problems like this one, [Uber is hiring](https://www.uber.com/us/en/careers/list/)!

Stay up to date with the latest from Uber Engineering—follow us on [LinkedIn](https://p.uber.com/eng-linkedin) for our newest blog posts and insights.

Written by

DM

Daniel Musgrave

Staff Software Engineer

Daniel Musgrave is a Staff Software Engineer at Uber focused on building generic, powerful, and expressive data-adjacent solutions.

JY

James Yang

Senior Software Engineer

James Yang is a Senior Software Engineer in the Uber Ads team working in measurement, attribution, and advertiser reporting.

NK

Narendra Kumar

Senior Software Engineer

Narendra Kumar is a Senior Software Engineer on the Uber Ads team, focused on ad serving and infrastructure. He previously worked across advertiser reporting, data warehousing, and recommendations.

Related Articles

765 articles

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

![](https://cn-geo1.uber.com/image-proc/crop/resizecrop/udam/format=auto/width=407/height=0/srcb64=aHR0cHM6Ly90Yi1zdGF0aWMudWJlci5jb20vcHJvZC91ZGFtLWFzc2V0cy9kMTgwODAyNi1lOWM3LTRmZjktOWI0MS1iM2YxZmRiNWUxMzIucG5n)

Backend

Engineering

[Introducing Shard Manager](https://www.uber.com/in/en/blog/introducing-shard-manager/)

November 11, 2026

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

![](https://cn-geo1.uber.com/image-proc/crop/resizecrop/udam/format=auto/width=407/height=0/srcb64=aHR0cHM6Ly90Yi1zdGF0aWMudWJlci5jb20vcHJvZC91ZGFtLWFzc2V0cy83ODZlOWExNy05ZTk1LTQ4YWMtOWRhNC1iYjg2YWE4NGE2MzMuanBlZw==)

Backend

Data

Engineering

[Making Every Core Count: In Pursuit Of Faster Apache Spark Jobs at Uber](https://www.uber.com/in/en/blog/uber-benchmarking-quanton/)

November 5, 2026

![](https://cn-geo1.uber.com/image-proc/crop/resizecrop/udam/format=auto/width=407/height=0/srcb64=aHR0cHM6Ly90Yi1zdGF0aWMudWJlci5jb20vcHJvZC91ZGFtLWFzc2V0cy9jOTQ3ZGU2Zi1iZGQxLTQxZjEtOTA5OC02MWQwZjAyY2U5ZWEucG5n)

Backend

Engineering

[Designing a Generalized Ads Marketplace Platform](https://www.uber.com/in/en/blog/designing-ads-marketplace/)

October 29, 2026

![](https://cn-geo1.uber.com/image-proc/crop/resizecrop/udam/format=auto/width=407/height=0/srcb64=aHR0cHM6Ly90Yi1zdGF0aWMudWJlci5jb20vcHJvZC91ZGFtLWFzc2V0cy82OTQzNGJlZC1iMDVhLTQ3Y2ItYjJiNS04ODg5MGQyOWVlZGIucG5n)

Backend

Engineering

[Freight Search: Composing a Shared Search Index from Independently Owned Fragments](https://www.uber.com/in/en/blog/high-performance-search-platform/)

October 27, 2026

![](https://cn-geo1.uber.com/image-proc/crop/resizecrop/udam/format=auto/width=407/height=0/srcb64=aHR0cHM6Ly90Yi1zdGF0aWMudWJlci5jb20vcHJvZC91ZGFtLWFzc2V0cy80NzZiOGQ1MC03MDdlLTQxMjUtYjQ3Mi1hYTJmYTkzN2Y4ZGYucG5n)

AI / ML

Engineering

[Uber brings ChatGPT Work to all employees with OpenAI](https://www.uber.com/in/en/blog/uber-announce-work/)

October 22, 2026

![](https://cn-geo1.uber.com/image-proc/crop/resizecrop/udam/format=auto/width=407/height=0/srcb64=aHR0cHM6Ly90Yi1zdGF0aWMudWJlci5jb20vcHJvZC91ZGFtLWFzc2V0cy8zMjNmOWExMS1mM2U0LTRkNjQtYWI3MS0wOGEyMTUwYTZhZDIuanBlZw==)

Backend

Engineering

[Translations at Scale: Memory Optimization Techniques That Kept Uber's P99 Under 1ms](https://www.uber.com/in/en/blog/translations-at-scale/)

October 15, 2026

Prev

1

of 64

Next
