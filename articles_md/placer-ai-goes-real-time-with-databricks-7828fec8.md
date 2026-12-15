---
title: "Placer.ai goes real-time with Databricks"
source: "Databricks Engineering"
source_id: "databricks-engineering"
category: "company"
url: "https://www.databricks.com/blog/placerai-goes-real-time-databricks"
author: "@databricks"
published: "2026-12-13"
fetched_at: "2026-12-15T05:13:44+00:00"
tags: []
---

# Placer.ai goes real-time with Databricks

_Original: https://www.databricks.com/blog/placerai-goes-real-time-databricks_

Skip to main content

[Placer.ai](https://www.placer.ai/) helps retailers, commercial real estate firms and local governments understand how people move through the physical world. To serve those insights in its product, Placer.ai ran several serving systems next to its lakehouse: an embedded Spark cluster, a cloud data warehouse, a managed key-value store, and tools like ClickHouse and DuckDB. Each system had its own copy of the data, its own pipelines and its own security model.

With [Lakehouse//RT](https://www.databricks.com/product/lakehouse/real-time-lakehouse), the real-time data warehouse powered by Databricks’ Reyden engine, Placer.ai now serves online analytics directly from governed Unity Catalog tables. It replaced most Spark jobs with single SQL statements, took precomputed copies out of the serving path, moved three workloads onto one serving platform, and replaced the prior cloud data warehouse, classic SQL warehouses and DuckDB for online analytics.

The team moved from the first test to the first production workload in under two weeks, and 13 workloads were migrated in just five weeks. Since then, serving cost went down while p50 request latency got about 5–6× faster, even as load grew.

## **At a glance**

| **Metric** | **Value** |
|---|---|
| **Request latency (p50)** | About 5–6× faster. Example: foot-traffic audience metrics went from 18.3 s to 3.2 s |
| **Serving cost** | About 8% lower weekly serving cost even while load grew |
| **Concurrency in stress test** | 500 concurrent queries at p50 < 500 ms; up to 1,500 concurrent at p50 1.5 s / p90 6 s |
| **Time to production** | 10 days from first test to production; about 13 workloads moved in 5 weeks |
| **Systems replaced for online analytics** | Prior cloud data warehouse, classic SQL warehouses, DuckDB; the managed key-value store is no longer in the data agent's main serving path |
| **Workloads on one serving platform** | Placer.ai's natural-language data agent, embedded customer dashboards, and online analytics from Placer.ai's data platform team |

## **1. About Placer.ai**

Placer is the market intelligence platform for the real world. Launched in 2018, Placer helps more than 4,000 organizations, from Fortune 100 companies to local governments and nonprofits, understand how people move and spend, so they can make critical decisions with confidence. Its customers span retail, commercial real estate, restaurants, civic and government, CPG, financial services, and more.

Placer Intelligence (Pi) is Placer’s AI for the real world. Customers ask about any store, site, or market in their own words and get a clear answer, with the steps and sources shown. Pi is built on the Placer Graph, Placer’s model of how people move and spend, which covers foot traffic, trade areas, audience demographics, cross-shopping, and spend. With the Pi MCP server, users can also ask Pi questions from Claude, ChatGPT, and other AI assistants that support the Model Context Protocol, and get the answer back in the conversation with a link to the full analysis in Pi.

Placer operates at scale: every answer draws on billions of observed visits, transactions, and trips across tens of millions of properties and points of interest in the US. Its data and engineering teams have run a lakehouse on Databricks on Google Cloud since late 2024.

Placer.ai's goals for its data platform:

- Fast, AI-driven insights wherever customers work. Interactive answers in seconds in Pi and in AI assistants through the Pi MCP server, at the high concurrency that AI agents generate.
- Accurate, consistent answers from one governed source. Every consumer – product features, AI assistants, embedded dashboards, data deliveries and internal tools – reads one copy of the data with one set of business-logic definitions, so the same question returns the same number everywhere.
- Efficient growth. Keep serving costs flat as AI-driven query volume grows, and spend engineering time on product features, not on copy pipelines and serving infrastructure.

## **2. The journey to real-time on Databricks**

### **Too many ways to serve the same data**

Placer.ai turns location signals into insights about places, chains and markets. That data lives in a large lakehouse, and it has to reach many consumers: interactive product features that need sub-second answers, analytics workloads, batch exports and internal tools.

Over the years, each team built its own serving path for each kind of consumer. Each choice made sense at the time. Together, they became a heavy operational load.

- Hive Metastore. A shared place to reference tables. It had little metadata and needed Airflow DAGs to maintain "latest valid" views.
- Cloud data warehouse (CDW). Strong analytical capabilities, but every table had to be exported and stored twice. Data was re-modelled (for example, a multi-table layout to simulate partitioning) and only part of the data was there.
- Managed key-value store. Fast key lookups, but schemaless. Aggregations, filters and joins moved into backend code, and the team had to handle skew, parallelism and concurrency itself.
- DuckDB. To be fast enough, data had to be pre-joined into one wide table, indexes had to be built before serving, and many instances ran in parallel.
- ClickHouse and an embedded OSS Spark cluster. The serving layer behind Placer.ai's multi-tenant natural-language data agent ran analytical queries on an embedded open-source Spark cluster. For some datasets, Spark read the data from Unity Catalog directly. For hot reads, the team used precomputed copies in a managed key-value store and ClickHouse as an optimization, refreshed by nightly copy jobs.

> "Every dataset could have several ways out, so every change could need several implementations, several validations and several things to support."- David Sellam, Data Architect, Placer.ai

### **What "ideal" looked like**

The goal was one interface – integrated with Unity Catalog – to serve all data. It had to be:

- Fast enough for online, user-facing serving.
- Scalable for online and batch workloads at high concurrency.
- Governed and secure: fine-grained permissions and a full audit trail.
- Rich in metadata and lineage, so consumers can find and trust the data.
- SQL-native, so business logic runs in the engine, not in backend code.

Unity Catalog already gave Placer.ai governance, metadata and lineage. The missing piece was a serving engine built for online serving: many small queries at the same time, each with a sub-second answer.

### **The stress test that changed the plan**

When Lakehouse//RT, powered by the new Reyden engine, became available in private preview, Placer.ai ran a stress test with typical production queries:

- 500 concurrent queries with a p50 under 500 ms.
- Up to 1,500 concurrent queries with a p50 of 1.5 s and a p90 of 6 s.

For the data agent team, Lakehouse//RT was the first Databricks engine that beat their OSS Spark cluster on both latency and cost.

### **From one benchmark to a shared platform**

One benchmark does not change an architecture. Independent results do. Engineers from other teams ran their own tests and saw the same concurrency and throughput. The team then decided to move most of its serving workloads to Lakehouse//RT.

The move was fast. The first workload was in production just ten days after the first test was run. About 13 workloads moved in the next five weeks. Before each switch, the team checked the results against the old engine. For example, a key audience metric matched exactly: 260 of 260 values.

The data agent team and Placer.ai's data platform team then built one shared, Lakehouse//RT-based serving platform, owned together and run by the data agent team, instead of each team running its own stack.

## **3. Use cases**

### **Use case 1: From Spark jobs to single SQL statements**

**Before.** The serving layer behind Placer.ai's multi-tenant natural-language data agent ran analytical requests as jobs on an embedded OSS Spark cluster. Complex requests took tens of seconds.

**Approach.** Most analytical reads became single SQL statements on Lakehouse//RT. Spark remains as an automatic fallback (about 0.7% of the requests sent to Lakehouse//RT), and for a few very large requests that need a data layout the team is still building.

Because Lakehouse//RT speaks the same Spark SQL and reads the same Unity Catalog tables, the team didn't migrate any data or learn a new engine. Each Spark job was rewritten as one SQL statement, checked against the old Spark code on the same data, and switched over, with Spark kept as an automatic fallback. That is how the first workload reached production ten days after the first test, and most of the rest within a few weeks.

**Outcome.**

Time per data-agent analytical request, measured at the serving layer's client, two weeks before the switch vs. a two-week period after it:

| **Request type** | **p50 before** | **p50 after** | **p95 before** | **p95 after** |
|---|---|---|---|---|
| **Foot-traffic audience metrics** | 18.3 s | 3.2 s | 93 s | 39 s |
| **Visitor demographics** | 14.7 s | 2.4 s | 53 s | 13 s |
| **Spend** | 8.7 s | 1.9 s | 35 s | 10 s |

- **Less compute.**The heaviest single request type went from 40 s to 4.9 s in a benchmark, with about 260× less compute.
- **Lower cost.**Spark compute per week went down 42%. Total weekly serving compute, Lakehouse//RT included, went down 8%, while requests grew 7% on average.
- **Simpler code.** One SQL statement instead of a Spark job. The Spark fallback runs for about 0.7% of the requests sent to Lakehouse//RT.

> "Lakehouse//RT is the first engine that let us move off our optimized open-source Spark without redesigning our complex business logic. We moved in weeks, without a long rewrite and acceptance cycle. Now we focus on our product instead of maintaining pipelines that copy the same data into different stores just to make our queries fast."- Yuval Poleg, Head of AI Data Serving, Placer.ai

### **Use case 2: Simplifying how the data agent serves hot reads**

**Before.** Hot reads went to precomputed copies in a managed key-value store, refreshed by nightly copy jobs. Business logic that SQL can express – aggregation, filters, joins – lived in backend services.

**Approach.** Lakehouse//RT reads the governed tables in Unity Catalog. Most of the data agent's reads do not depend on a separate store to keep in sync.

**Outcome.**

- The managed key-value store is no longer in the data agent's main serving path. It remains in use for other use cases at Placer, and the Spark fallback still reads it.
- Answers come from the governed tables in Unity Catalog, not from a nightly copy.
- Logic moved back from backend code into SQL.

### **Use case 3: From precomputed wide tables to live compute**

**Before.** The product read pre-built wide tables. Every new metric or change meant a rebuild.

**Approach.** The data team publishes SQL logic to Unity Catalog. The data agent's serving layer computes results on the fly with that SQL on Lakehouse//RT.

**Outcome.**

- No more pre-built wide tables for these features.
- One definition of business logic, owned by the data team and governed in Unity Catalog.
- Faster delivery of new product features: a new metric is just new SQL. Lakehouse//RT computes it on the fly fast enough to serve, so there's no precomputed table to build and maintain.

### **Use case 4: One serving platform for three workloads**

**Before.** Each team built and ran its own serving stack. The embedded customer dashboards – refreshed, geospatial dashboards on Placer.ai's website – ran on several very large SQL warehouses.

**Approach.** Placer.ai consolidated online serving on one shared Lakehouse//RT warehouse. It hosts:

- Online analytics from Placer.ai's data platform team, including geospatial workloads.
- Embedded customer dashboards. Several very large SQL warehouses merged into one Small, single-cluster Lakehouse//RT warehouse, which carries the full load.
- The natural-language data agent. Complex queries generated for the agent that aggregate across thousands of entities return in a couple of seconds or less.

**Outcome.**

- One platform, one owning team, one set of SLAs.
- The engine – not backend services – handles skew, parallelism and concurrency.
- Mixed workloads side by side. High-rate dashboard and search lookups return with a p50 under 0.3 s, and the data agent's heavier analytical queries run alongside them on the same warehouse.

### **Use case 5: Replacing a CDW, classic SQL warehouses and DuckDB for online analytics**

**Before.** Online analytics ran on a major cloud data warehouse (exported, re-modelled copies), classic SQL warehouses, and a fleet of DuckDB instances reading one pre-joined wide table with hand-built indexes.

**Approach.** Online analytics now query the governed Unity Catalog tables on Lakehouse//RT directly.

**Outcome.**

- No indexes to build, no DuckDB fleet to run.
- No second copy in the prior CDW and no export ETL.
- Security by default: Unity Catalog permissions.
- Lineage and audit for every consumer, in one place.
- Fewer pipelines and fewer points of failure.

## **4. Architecture: before and after**

## **5. What's next**

Placer.ai keeps moving serving workloads to Lakehouse//RT:

- Fewer ClickHouse copies. Data that is still copied into ClickHouse every night will be read from managed, liquid-clustered tables on Lakehouse//RT.
- Fewer key-value copies. The managed key-value store's role is already much smaller. The next step is to look at which of those tables could move to Unity Catalog and Lakehouse//RT. That would remove another copy and its export pipelines, and bring lookup logic back into SQL.
- AI-driven insights at scale. Placer.ai is bringing location intelligence to where people already work, including AI assistants through the Pi MCP server. Its natural-language data agent and its embedded customer dashboards already run on the same governed data and the same engine. As agent traffic grows, each question fans out into many small, concurrent queries, which is the workload Lakehouse//RT is built for. Every new agent or dashboard starts from one copy of the data, governed by Unity Catalog.

### **Lessons learned**

- Benchmark with your own queries. Production query shapes convinced the other teams.
- Let others reproduce it. Independent tests turned one engineer's result into a decision shared by several teams.
- Check before you switch. Comparing results with the old engine before each move built trust and kept the migration fast.
- Consolidate ownership along with technology. One platform, one owning team, one set of SLAs mattered as much as the engine.
- Push logic back into SQL. Most backend complexity existed only because the serving store could not run SQL at the needed concurrency.

## **Closing**

For years, Placer.ai ran several serving layers because no single engine was fast, concurrent and governed at the same time. Lakehouse//RT on Unity Catalog is. It already replaced most Spark jobs, took the managed key-value store out of the data agent's main serving path, and replaced the prior CDW, classic SQL warehouses and DuckDB for online analytics. For Placer.ai, that means one interface, one security model, one set of metadata and lineage – and much less to maintain.

> "Before Lakehouse//RT, we kept several implementations of the same business logic, in different engines and languages, and spent significant time keeping them in sync. Now our big data pipelines and our online serving share the same governed tables and the same SQL, and our customers get answers on demand, in seconds."- Yuval Poleg, Head of AI Data Serving, Placer.ai

> "That's why we call Lakehouse//RT our holy grail."- David Sellam, Data Architect, Placer.ai

> "For years, we had to bridge a gap. Our large-scale ETLs produce massive amounts of data. Our online queries need optimized, online databases to return results with low latency. So we built multiple serving layers for different consumers. Loading the data into those databases added latency and cost. It also added complexity to our systems. Business logic, governance and ownership often diverged between implementations. Lakehouse//RT is the first solution we've seen that truly bridges that gap. It gives us back control, simplicity and governance across our data pipelines and serving layers."- Oded Fossfeld, Co-founder & VP R&D Special Ops, Placer.ai

Related tags:

[Customers](https://www.databricks.com/blog/tag/customers), [Lakehouse](https://www.databricks.com/blog/tag/lakehouse) and [Data Warehousing](https://www.databricks.com/blog/tag/data-warehousing)

### Get the latest posts in your inbox

Subscribe to our blog and get the latest posts delivered to your inbox.

## Sign up

[View all blogs](https://www.databricks.com/blog)
