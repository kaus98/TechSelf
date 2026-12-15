---
title: "Zalando Engineering Blog - Declarative Event Streaming on Kubernetes at a Billion Events a Day"
source: "Zalando Engineering"
source_id: "zalando-engineering"
category: "company"
url: "https://engineering.zalando.com/posts/2026/12/fabric-event-streams.html"
author: "Conor Gallagher"
published: "2026-12-02"
fetched_at: "2026-12-14T11:28:35+00:00"
tags: []
---

# Zalando Engineering Blog - Declarative Event Streaming on Kubernetes at a Billion Events a Day

_Original: https://engineering.zalando.com/posts/2026/12/fabric-event-streams.html_

Mid-afternoon on 5 June 2023, [Nakadi](https://nakadi.io/), Zalando's central event bus, failed. The outage lasted three hours and twenty minutes. At its worst, successful writes dropped by two-thirds, order confirmations backed up, and out-of-stock rates rose. Across the company, more than a hundred Fabric Event Streams (FES) connector pods went into `CrashLoopBackOff`. Yet when Nakadi recovered, streams resumed without losing an event. Every connector picked up where it left off because progress is never stored in the pod.

FES is Zalando's internal declarative streaming platform, built around the Kubernetes operator pattern. Instead of writing custom publishers with bespoke retry loops and in-memory buffers, builders declare a `FabricEventStream` resource. The operator turns declarations into running connectors, decoupling applications from streaming infrastructure across change-data capture, event bridging, and multi-destination fan-out.

## An Architecture of Three Planes¶

Scaling to a billion events a day requires isolating responsibilities. When we designed FES in the summer of 2018, we split the architecture into three distinct planes, tied together by a single OpenAPI contract ([`streams-schema.yaml`](https://github.com/zalando/fes/blob/main/streams-schema.yaml)). Inspired by Akka Streams, the model centres on four nouns: Source, Flow, Sink, and Recovery. These four words establish a shared vocabulary. They define the `FabricEventStream` resource, the codebase package layout, the documentation, and telemetry spans.

![Fabric Event Streams architecture across three planes: control plane, data plane, and state plane](https://img01.ztat.net/engineering-blog/posts/2026/12/images/01-architecture-three-planes.png?imwidth=1320&filter=transparent#center)

An architecture of three planes: the control plane operator, the stateless data plane connector, and progress anchored in the state plane

### Control Plane (The Operator)¶

The control plane is a Kotlin Spring Boot Kubernetes operator that never touches data. It reconciles `FabricEventStream` resources authored by feature teams. When a new stream is declared, the operator validates it against code-generated domain models, calculates desired state, and emits the connector resources: a `Deployment`, a `ConfigMap`, a `PlatformCredentialsSet` (injecting OAuth tokens scoped to the builder's application), and, optionally, a `HorizontalPodAutoscaler`:

```
apiVersion: zalando.org/v1
kind: FabricEventStream
spec:
  applicationId: order-service
  eventStreams:
    - source:
        type: PostgresLogicalReplication
        jdbcConnection:
          # connection url, driver plugin, and secret keys omitted for brevity
          slotName: fes_orders
          publicationName: outbox
          databaseAuthentication:
            type: DatabaseAuthenticationSecret
            name: order-db.credentials
      sink:
        type: Nakadi
        eventType: order.order-created
```

If the operator restarts, running connectors continue streaming uninterrupted. The operator updates connector pods only when their desired state changes, isolating the data plane from control-plane restarts.

### Data Plane (The Connector)¶

The data plane consists of lightweight, stateless connector pods. Built on Spring Boot and Kotlin, each pod mounts its generated `ConfigMap`, wires source and sink clients, and streams bytes without intermediate queues. It coordinates no external orchestration and holds nothing in memory that it cannot afford to lose on `SIGTERM`. If it fails, it crashes, and Kubernetes restarts it.

### State Plane (The Ground Truth)¶

The state plane is the home of progress. The connector advances its position in the source only after the downstream sink confirms receipt, or the recovery strategy dead-letters or deliberately drops the event. A crash can only replay uncommitted events, never silently skip one. Until confirmed, progress remains pinned in the source systems:

- Postgres: Progress is a Log Sequence Number (LSN) bound to a logical replication slot. The database physically retains the write-ahead log (WAL) on disk until the connector confirms the LSN. Slots survive primary failovers (first managed by Patroni, as described in Contributing to Debezium, and now natively synchronised in PostgreSQL 17).
- DynamoDB Streams: Progress is a shard checkpoint stored in a DynamoDB lease table.
- Nakadi: Progress is a committed cursor in a server-side subscription.

## The Log Is the Buffer¶

If a downstream system fails, the connector stops confirming progress. The connector holds no durable state. It batches in memory, but if a downstream error occurs, it crashes and relies on the source to replay unconfirmed events. Kubernetes is the retry loop, and that has trade-offs. Exponential `CrashLoopBackOff` caps at five minutes, so pod recovery can trail downstream recovery by that long while database disks buffer the accumulating WAL. When a new pod schedules, it reads its mounted stream definition, fetches the last confirmed offset from the source, and replays in-flight events. Delivery is at-least-once, so downstream consumers must tolerate duplicates during refeeds. None of the recovery state depends on a pod that no longer exists.

### The Buffer Lives on Someone's Disk¶

This design has a bill, and for Postgres it arrives on the database server. A replication slot instructs Postgres to retain the write-ahead log its reader may still need; if the reader stops, the log accumulates until disk fills. We learned this across several production incidents:

- Large transaction bloat: A team repacked a 300 GB table in a single transaction to remove bloat. Because logical decoding processes in commit order, decoding that single massive transaction held up every transaction behind it, delaying order confirmations for roughly 28,000 customers by two and a half hours.
- Low batch publishing: A stream configured without batch publishing enabled fell behind a sudden write surge, causing write-ahead logs to fill the disk and force an emergency failover.
- Bulk batch stalls: A batch job writing over a million rows in one transaction stalled a replication slot, consuming 80% of database disk space.

The most surprising case was a database whose streamed tables were quiet while background jobs and neighbouring databases on the same cluster kept writing to the shared write-ahead log. With nothing to publish, the replication slot never advanced, and the log silently piled up until the disk ran out. It was our biggest operational hurdle when FES went wide, fixed only after [patching the PostgreSQL JDBC driver](https://engineering.zalando.com/posts/2023/11/patching-pgjdbc.html).

![A Postgres replication slot, its retained write-ahead log, and the positions that decide what is kept](https://img01.ztat.net/engineering-blog/posts/2026/12/images/02-postgres-wal-retention.png?imwidth=1320&filter=transparent#center)

A replication slot keeps the write-ahead log from `restart_lsn` onward. A new connector resumes at `confirmed_flush_lsn`; anything read since lives only in memory

DynamoDB and Nakadi fail differently. DynamoDB Streams retain records for 24 hours; a connector down longer than that permanently loses intermediate mutations, requiring an out-of-band table scan to rebuild snapshot state. Nakadi retains events for the event type's retention window, but a cursor commit failure after publishing redelivers the batch. Neither failure justifies keeping durable state in the pod, but both are the price of externalising it.

### Poison Pills and Dead Letters¶

When a publish fails, the connector faces a fork: crash-loop retry, or route to recovery. That decision hinges on error classification:

- Retryable errors (transient faults, dropped connections, 503s): The connector crashes. Kubernetes restarts the pod, which resumes from the last confirmed source offset.
- Non-retryable errors (schema validation failures, payload limits, malformed JSON): The payload is a poison pill (an event the sink will never accept).

Because FES guarantees in-order delivery per key, retrying a poison pill causes head-of-line blocking: the pod restarts, re-reads the bad event, and crashes again while valid events queue behind it. On Postgres, that stalls the replication slot until WAL bloat fills the disk. To handle a poison pill without silent data loss, builders choose one of three recovery strategies:

- `None`: Halt the connector, accepting head-of-line blocking to preserve ordering until investigated.
- `Ignore`: Drop the poison pill, record the drop in telemetry, and advance the source offset.
- `DeadLetter`: Unpack the batch and retry each event individually to isolate the poison pill, diverting only the bad payload to a dead-letter sink while publishing the rest. Because recovery sinks implement the standard Sink interface, any sink that accepts arbitrary JSON payloads (such as SQS, S3, DynamoDB, Nakadi, or JDBC) can serve as a dead-letter destination, preserving the raw source event without duplicate client code.

Classification rests on assumptions, and ours broke in production. Early on, FES treated all HTTP 4xx responses as poison pills, assuming the client payload was malformed. When a newly deployed Nakadi gateway misconfigured an ingress route, it returned HTTP 404 for valid requests for 26 minutes. FES did what it was configured to do, treating valid production events as poison pills and diverting them into dead-letter sinks while advancing source replication slots. The incident exposed an unexpected failure mode in that recovery path. If one event in a thousand is bad and the batch size is a thousand, almost every batch unpacks into individual calls, degrading the stream into permanent sequential processing. With the gateway rejecting every request, batch publishing collapsed entirely and replication lag mounted on the database. Events were later replayed from the dead-letter sink, and FES now treats unexpected 404 responses as transient network errors. Even with that fix, builders must ensure poison pills remain exceptional rather than routine, or the recovery mechanism becomes the bottleneck.

## The Contract-First Engine¶

Every stream in FES is built around four polymorphic choices: Source, Flow, Sink, and Recovery. The entire model is driven by a single OpenAPI specification (`streams-schema.yaml`):

```
StreamSpec:
  type: object
  required: [source, sink]
  properties:
    source:
      oneOf: [PostgresLogicalReplication, DynamoDbStreamsSubscription, NakadiStreamsSubscription]
      discriminator: { propertyName: type }
    flow:
      oneOf: [AwsLambdaConversion, JqConversion, SqlConversion, ...]
      discriminator: { propertyName: type }
    sink:
      oneOf: [Nakadi, S3, Kafka, DynamoDb, Sap, Dynamic, ...]
      discriminator: { propertyName: type }
    recovery:
      oneOf: [None, Ignore, DeadLetter]
      discriminator: { propertyName: type }
```

This schema enforces architectural symmetry. The operator plucks the stream specification from incoming Kubernetes resources, serialises it, and projects it directly into the `ConfigMap` as a nested `streams.yaml` data block consumed by data-plane pods.

This contract-first approach turned inner-source contributions into a predictable, compiler-guided process. We generate Kotlin domain models from the schema using [Fabrikt](https://github.com/fabrikt-io/fabrikt), compiling each discriminated `oneOf` stage into a sealed interface. When an engineer adds a sink definition to the OpenAPI spec, exhaustive `when` expressions break at compile time across the codebase, guiding the contributor to the exact classes requiring implementation. This compiler safety net allowed FES to grow to eleven sink types without bottlenecking on core maintainers. Because Kubernetes CRD validation uses a restricted subset of OpenAPI that cannot express rich polymorphic inheritance, `streams-schema.yaml` serves as the typed domain contract, and automated operator tests ensure the CRD's structural schema stays in sync.

### Your Stream, Your Application¶

The other half of the model is ownership. A builder declares a `FabricEventStream` in their own Kubernetes namespace, and the operator creates the connector there (`Deployment`, configuration and credentials), labelled with the builder's application name. Its logs, metrics, and traces show up under the builder's application as the `fes-connector` component, and builders maintain their own alerts and playbooks as they would for a provisioned database.

![The connector inside the builder's namespace](https://img01.ztat.net/engineering-blog/posts/2026/12/images/03-builder-namespace.png?imwidth=1320&filter=transparent#center)

The builder declares the stream. The operator creates the connector in the builder's namespace, under the builder's application

Pushing operational ownership to feature teams required standardised observability. OpenTelemetry traces propagate the database commit timestamp from the `fes_source` span to the final `fes_sink` span, tracking end-to-end latency across network boundaries without custom instrumentation.

![A Dash0 trace of one FES batch: an fes_source span, then an fes_sink span with 15 concurrent HTTP calls to Nakadi](https://img01.ztat.net/engineering-blog/posts/2026/12/images/04-opentelemetry-trace.png?imwidth=1320&filter=transparent#center)

A single FES batch in Dash0: the `fes_source` span starts at the database commit, and the `fes_sink` publish fans out as 15 concurrent HTTP calls to Nakadi

To close the loop, builders pair these connector metrics with native source monitoring. For PostgreSQL, database-side checks track replication slot lag, disk growth, and missing write activity on the database cluster. For Nakadi and DynamoDB Streams, standardised consumer lag metrics report unconsumed event backlogs, allowing teams to alert on stalled downstream consumption and feed metrics into `HorizontalPodAutoscalers` to scale connector replicas automatically under heavy load.

## The Roadmap We Didn't Write¶

The strongly-typed OpenAPI contract decoupled stage implementation from the core engine, allowing feature teams to expand the platform across all four primitives:

- Sources: Postgres was our only initial source. Other teams added DynamoDB Streams with shard checkpoints in a lease table, and Nakadi with subscription cursors, turning FES from a database exit into an event-to-event pipeline. Today about a third of all connectors source from outside Postgres, including our largest autoscaled deployment: a Nakadi refeed scaling up to 48 replicas to match the event type's partition count.
- Flows: AWS Lambda introduced arbitrary remote transformation, turning FES into a serverless event chassis. Builders write business logic in Python or Node.js to enrich events or call external APIs, while the connector handles transaction log tailing, batching, error recovery, and publishing. For simpler transformations, embedded JQ and DuckDB SQL allow payload filtering and restructuring in-process.
- Sinks: Sinks for SAP, DynamoDB, Redis, Hopsworks, and JDBC mapped new transport protocols into declarative configuration.
- Recovery: Dead-lettering and isolated single-event retries gave failing payloads a safe landing zone without blocking the primary stream.

### One Event, Four Destinations¶

In-connector transformations eliminate remote network hops. An embedded JQ filter or in-memory DuckDB SQL engine filters and restructures payloads inside the connector process. In DuckDB, the incoming event is exposed as a temporary, one-row table named `source_event`. To route dynamically, each output row pairs a destination `sink` with its target `event` payload, using `UNION ALL` to fan out across multiple endpoints:

```
flow:
  type: SqlConversion
  sqlEngine: duckdb
  sqlStatement: |
    -- Route 1: archive the raw payload unconditionally to S3
    SELECT 'raw-payload' AS sink, event FROM source_event
    UNION ALL
    -- Route 2: conditionally emit an alert to Nakadi for high-value orders
    SELECT 'alert' AS sink, json_object('order_id', event ->> '$.data.order_id') AS event
    FROM source_event
    WHERE (event ->> '$.data.total')::numeric > 50000
```

A single connector can then fan an event out to multiple systems simultaneously: routing `purchases` to a `purchase-behavior` feature group, `region` to `regional-features`, `raw-payload` to S3, and an `alert` to Nakadi when an order threshold is breached. Four destinations, one `FabricEventStream` resource, and no intermediate stream-processing service to run.

![One event to four destinations](https://img01.ztat.net/engineering-blog/posts/2026/12/images/05-duckdb-dynamic-fanout.png?imwidth=1320&filter=transparent#center)

One order event, one SQL flow, one dynamic sink, four destinations

This power comes with a tight coupling tax. A dynamic sink publishes to destinations in parallel without distributed rollbacks; if one destination fails after another succeeds, the retry re-delivers events to the healthy destinations, requiring idempotency across all downstream consumers.

## Chasing Bottlenecks¶

Most streams are quiet. One taught us throughput: a product catalogue producer that moved onto FES in autumn 2022 and pushed it harder than anything before. Reaching peak throughput required systematically eliminating bottlenecks across the entire pipeline:

- Sink validation: Large JSON batches taxed Nakadi's schema validation before events reached Kafka. We added partitionKeyFields to the sink schema so FES can split batches into smaller concurrent requests. At first, we assumed partitioned publishing had to mirror the sink's partition layout. But we realised that as long as FES routes matching keys to the same worker, per-key order holds. Any local hash function works, and the partition count can vary between batches. Waiting for every partition to finish before advancing the source offset maintains order across batches.
- Database decoding and IOPS ceilings: To feed the concurrent sink, we increased Debezium fetch sizes and read-ahead buffers until hitting a hard IOPS and decoding ceiling on the primary database. Feeding that throughput required abandoning the outbox as a human-readable mailbox. At scale, logical decoding of text-heavy JSON is an expensive tax on database CPU and disk. We turned the database into a raw binary pipe by having the producer gzip payloads into a bytea column to slash WAL writes, decoding overhead, and wire transfer size. We built magic-byte inspection into FES to detect and decompress payloads on the fly without manual intervention.
- Worker pool concurrency: Scaling CPU allocations did nothing without matching thread concurrency. Widening the internal worker pool (configured via the fes.zalando.org/FES_PARALLELISM annotation) alongside dedicated compute pushed single-slot throughput past 9,000 events a second.

![One stream publishing over 9,000 events a second](https://img01.ztat.net/engineering-blog/posts/2026/12/images/06-throughput-10k-events-sec.png?imwidth=1320&filter=transparent#center)

The payoff: a single connector reading from one replication slot, peaking at over 9,000 events a second

We applied that same approach across every boundary: outbound requests to Nakadi are gzipped, incoming Nakadi streams use zstd, and partition keys hash via zero-allocation XXH64. We replaced `String.hashCode()` because trivial collision pairs like `"Aa"` and `"BB"` skewed partition distribution into lopsided batches, with a few carrying dozens of events while many had just one.

## What It Costs at Scale¶

Today, about 1,100 FES connector pods run across roughly 80 Kubernetes clusters, about 600 of those pods in production. In production, FES moves over a billion events every day. Fleet throughput reaches nearly 40,000 events a second on ordinary days, climbing to hundreds of thousands of events a second during peak events like Black Friday.

By default, each connector runs as a single pod requesting just a quarter of a CPU and 1 GiB of memory, sized for peak throughput at standard event sizes. Kubernetes schedules on requests, so requests are the bill, and memory is the larger part of it. Embedded engines complicate container sizing because DuckDB allocates native memory outside the JVM heap, completely bypassing initial container sizing. Connector pods were silently `OOMKilled` without JVM heap visibility until we taught the operator to detect stream engine configurations algorithmically, automatically reserving an off-heap budget before calculating container limits. For unpredictable workloads, we added an explicit `fes.zalando.org/FES_OFFHEAP_MEMORY` annotation as a production escape hatch.

Builders tune requests up or down with advanced tuning annotations on their FES resource. The catalogue producer above ran with five CPUs; a low-throughput stream can go below the default to save cost. The control plane itself runs as a single operator pod per cluster, configured to request a quarter of a CPU and 512 MiB of memory to reconcile all streams in that cluster.

Because progress lives in the source, the data plane is disposable. We exploit this by making spot instances and ARM-based Graviton nodes the fleet default without risking data loss. Streams that share a source within one FES resource share a single connector pod. For Postgres, this lets builders share a replication slot across streams, so the primary does not pay the CPU and I/O of several `walsender` processes decoding the same log, and our database-as-a-service team is spared slot sprawl. Not every source scales the same way: a Postgres stream is an ordered log read by one pod, while DynamoDB and Nakadi sources are partitioned, so their connectors autoscale.

The biggest saving is the custom publishing code that roughly 200 feature teams never had to write. The cost it replaces never appears in one place, because each team writing a custom publisher pays it alone. A custom publisher does not cost its first week of development; it costs every week of maintenance after.

## The Cost of Fragmented Ownership¶

Shared platforms rarely die from bad code; they die from ambiguous governance. One afternoon, a release replaced our old tracing integration with OpenTelemetry, and all twenty-four connector pods serving [Zalando Lounge](https://www.zalando-lounge.de/)'s realtime ranking features failed at startup with a `NoClassDefFoundError`. Lounge streams customer activity (views, cart additions, orders) from Nakadi into a Hopsworks feature store. Our old tracing integration had brought in a transitive Guava dependency that the Hopsworks client declared as `provided`: a valid assumption inside Spark runtimes, but not in our lightweight Spring Boot connectors. Removing the tracing library broke client initialisation at pod startup.

We did not know Lounge was using the Hopsworks sink. The team that originally built it had never fully migrated onto it; when their test environment broke, its acceptance scenario was marked `@ignored`. Before any release reached production, our CI pipeline deployed a test operator into a Kubernetes playground cluster, applying stream resources across dozens of live permutations and polling sinks for delivered events. But with the Hopsworks scenario disabled, the safety net had a seam. Unit tests passed because they mocked the library call, leaving the missing Guava dependency undetected.

We rolled back that evening and followed with a fix that declares Guava explicitly. This time the outage was ours, affecting realtime feature freshness across roughly 30 million ranking requests. But events waited in Nakadi: when the rollback deployed, connectors resumed from their last committed positions and populated the missing features. No events were lost, and nothing had to be repaired.

For most of its life, FES had a harder problem than any bug: who to call. Because it originated inside a feature team (Team Fabric) rather than central infrastructure, other teams liked the tool but hesitated to trust their production data to software no platform team operated. Handing FES to infrastructure teams, first the database team (Team ACID) and then the central event bus team (Team Aruha), solved this on paper. In practice, owners were on call for code they had not written and did not know.

What worked was abandoning the search for a single owner, splitting responsibility three ways:

- The community owns the code: Anyone needing a new source, flow, or sink opens an inner-source pull request, reviewed and merged by Aruha and designated community maintainers. The build pipeline runs automated acceptance tests against a live Kubernetes playground cluster, validating stream permutations before publishing container images to the Docker registry.
- Aruha owns the fleet rollout: They promote releases through Kubernetes Cluster Lifecycle Management across staged cluster rings (dev, alpha, beta, and stable), monitoring fleet-wide Grafana dashboards. The Guava failure slipped through alpha and beta because no cluster in those test rings ran the Hopsworks sink with live feature-store traffic.
- The builder owns the runtime: The connector lands in the builder's namespace, under their application and alerts.

![The cost of fragmented ownership: an incident at the seam between community code, central rollout, and builder runtimes](https://img01.ztat.net/engineering-blog/posts/2026/12/images/07-cost-of-ownership.png?imwidth=1320&filter=transparent#center)

How an unowned dependency broke across the ownership seam

That incident happened at the seam. The release was correct for the code we were testing, and rollout moved through channels as designed. But the builders depending on the Hopsworks sink could not see that its acceptance tests were off, and we could not see that they depended on it. The seam is the price of splitting ownership three ways, and worth paying. But each owner must know a little about the others: who depends on which sink, and whether the tests that protect them are running. Our central ML Platform team has since taken ownership of the Hopsworks sink and is reworking it to publish directly to Hopsworks' Kafka endpoint with a plain producer.

## Lessons¶

**Keep progress outside the process, and know what that costs.** A connector holding only disposable state can be killed or rolled back without a plan, keeping FES cheap. But progress must live somewhere, in a slot holding WAL, a lease table or a redelivering subscription, so pick the buffer deliberately and monitor it.

**Model the domain before the first feature.** Four typed choices from that first summer carried FES across eight years to dozens of combinations without breaking changes. Generate code from that model so nobody copies it by hand; the domain model is what you cannot easily change later.

**Build for user extension, and pass through what you cannot type.** Most of today's sources, flows, and sinks came from other teams' pull requests, including the SAP sink, now third in use after Nakadi and SQS. When the enterprise integration team hit memory pressure on the SAP driver, they tuned the underlying JCo driver directly through `fes.zalando.org/jco.*` annotations on their `FabricEventStream` resource without changing a line of FES code. Debezium and Kafka work the same way. Standardise the common path with schemas, but provide unvalidated passthrough annotations so builders can configure driver internals you never anticipated.

**Ownership on paper is not ownership.** A centralised infrastructure team cannot operate code it did not write. If you adopt inner-source, make the operational boundaries explicit: outages will always land at the seams between the people who build a feature and the people who roll it out.

## Powered by Open Source¶

Operating at a billion events a day means inevitably hitting hard limits in underlying open-source dependencies. When we hit those boundaries in production, we push fixes back upstream. Our core platform brings together:

- Debezium: Powering our PostgreSQL CDC engine. We run it with ephemeral in-memory offsets, and have contributed upstream since 2020 to let a connector trust the replication slot as the source of truth. Our open PR #8339 adds a configurable drain timeout during fast shutdown, preventing Postgres 17 pg_upgrade failures when unconfirmed slots block logical replication upgrades.
- Java Operator SDK (JOSDK): The reconciliation foundation of our control-plane operator. We contributed server-side apply matcher fixes for Kubernetes' canonical quantity formatting: PR #3682 for autoscaler targets (1000 versus 1k) and PR #3683 for StatefulSet volume claim templates.
- Fabrikt: The open-source OpenAPI-to-Kotlin code generator, which I started and maintain in the open. It compiles our single schema into sealed interfaces and Jackson models for both the operator and connector codebases.
- Spring Boot & Kotlin: The common runtime powering both our control-plane reconciler and data-plane pods.

Both halves of the platform's contract are open source under the MIT licence in [zalando/fes](https://github.com/zalando/fes): the **[Kubernetes CRD](https://github.com/zalando/fes/blob/main/fabric-event-stream-crd.yaml)** defining the custom resource, and the **[OpenAPI schema](https://github.com/zalando/fes/blob/main/streams-schema.yaml)** driving both the control plane and data plane. Because the contract is strongly typed, you can paste the schema into [try.fabrikt.io](https://try.fabrikt.io) to see Kotlin domain models generate in real time, or drop the CRD into your favourite agentic harness to bootstrap a new reconciler. But before you prompt an agent to build your own, consider the economics.

## Should You Build Your Own?¶

Probably not, unless you have the scale to make a central platform pay off.

FES sits in a narrow niche: moving and transforming events cheaply without holding durable state in the pod. If you need stateful joins, tumbling windows, or complex aggregations, use Flink or Spark; FES feeds those systems rather than replacing them. And for small-scale database-to-bus streaming, Debezium Server and Kafka Connect are mature, battle-tested solutions.

Building a custom platform only pays off when amortised across hundreds of applications. That scale unlocks two architectural advantages:

1. Deep performance optimisations become economically viable. Tuning partitioned parallel publishing, read-ahead buffer sizing, and outbox payload compression requires weeks of profiling and database-level debugging. You cannot justify that engineering investment for a single service; you can easily justify it when a single optimisation halves database IOPS and network transfer across hundreds of critical production workloads.
2. Fleet-wide security and maintenance become automated. When a critical CVE emerges in a base container image or shared runtime dependency, our deployment pipelines rebuild and roll out patched connector containers across all ~1,100 pods in our fleet. Feature teams do not write pull requests, update build dependencies, or coordinate deployments; their streams are patched in the background. For compliance-critical units like Zalando Payments, who operate under stringent financial regulations requiring rapid vulnerability remediation, this centralised rollout model turns multi-week vulnerability migrations into routine fleet rollouts.

FES succeeded here because it exploited structural advantages unique to our environment: ubiquitous Kubernetes across a fleet of over 100 clusters, a declarative Postgres operator, and a central event bus shared company-wide.

## Acknowledgements¶

FES was never one person's project. Thank you to Brian Mooney and Francis Moloney, who built the original foundation with me, to Ruben Lagar Ferreiro, who gave it its second and third sources, and to Paul Ebermann, who stepped up as maintainer extraordinaire as the platform expanded. Thank you to the engineers from Teams ACID and Aruha for stewarding the platform across our clusters, and to the open-source communities whose software made it possible.

Internal platforms do not survive on technical merit alone. They survive because tenured principals like Bartosz Ocytko and Jan Mußler spend political capital to sponsor them. Most importantly, they survive because feature engineers choose to take a chance on fledgling, unproven shared infrastructure instead of building in isolation. To the engineers who opened pull requests against a central repository, trading greenfield ambition for a shared foundation: this platform is yours.

---

*We're hiring! Do you like working in an ever evolving organization such as Zalando? Consider joining our teams as a [Software Engineer](https://jobs.zalando.com/en/jobs?category=Software+Engineering+-+Backend&category=Software+Engineering+-+Data&category=Software+Engineering+-+Frontend&category=Software+Engineering+-+Full+Stack&category=Software+Engineering+-+Leadership&category=Software+Engineering+-+Machine+Learning&category=Software+Engineering+-+Mobile&category=Software+Engineering+-+Principal+Engineering&utm_source=eng_blog&utm_content=fabric-event-streams)!*

---

## **Related posts**

Contributing to the PostgreSQL JDBC Driver to address the issue of runaway WAL growth in Logical Replication [Read more...](https://engineering.zalando.com/posts/2023/11/patching-pgjdbc.html)

Declan Murphy

Software Engineer

Nov 09

2023

How we contributed two features to Debezium to solve WAL growth and enable safer logical replication for our event... [Read more...](https://engineering.zalando.com/posts/2025/12/contributing-to-debezium.html)

Conor Gallagher

Senior Principal Engineer

Dec 19

2025

How we built an in-process client-side load balancer for a million requests per second of internal fan-out traffic,... [Read more...](https://engineering.zalando.com/posts/2026/06/client-side-load-balancing.html)

Conor Gallagher

Senior Principal Engineer

Jun 23

2026
