---
title: "What’s New in Q4’26 Confluent Data Streaming Platform: The Most Complete, Performant, and Open Foundation for Streamhouse"
source: "Confluent Blog"
source_id: "confluent-blog"
category: "company"
url: "https://www.confluent.io/blog/2026-q4-confluent-bundle-launch/"
author: "@ConfluentInc"
published: "2026-11-04"
fetched_at: "2026-12-15T06:05:59+00:00"
tags: []
---

# What’s New in Q4’26 Confluent Data Streaming Platform: The Most Complete, Performant, and Open Foundation for Streamhouse

_Original: https://www.confluent.io/blog/2026-q4-confluent-bundle-launch/_

The last item sells in store. The website still takes orders. The AI assistant recommends same-day pickup. One product. Three versions of reality.

A [Streamhouse](https://www.confluent.io/blog/streamhouse-your-business-always-current/) keeps agents, applications, and analytics working from the same current business context. Confluent’s Data Streaming Platform (DSP) provides the most complete, performant, and open foundation for building a Streamhouse – and this quarter, that foundation gets even more powerful. Query joins Stream, Connect, Process, and Govern as the fifth DSP pillar, helping teams continuously capture, process, govern, and serve trusted, always-fresh state of the business wherever decisions happen. At the center of Query is Lightning Tables, which turn Kafka streams into a real-time state of the business, so agents and applications can query what’s true now in milliseconds – no extra database or ETL.

That same foundation brings AI closer to live business operations. With Managed Model Inference now generally available, teams can get started faster with zero configuration and more easily build AI on streaming data. Together with Confluent Gateway and Tableflow enhancements, the innovation extends across every DSP pillar to make building a Streamhouse easier, more resilient, and cost-effective. Here’s the latest across AI, Confluent Cloud (CC), Confluent Platform (CP), and WarpStream in Q4’26.

Confluent helps you build a complete Streamhouse with AI, Stream, Connect, Process, Govern, Query, and WarpStream.

### **Key Product Updates**

Six innovations lead this release, fulfilling DSP’s promise as the complete, performant, and open foundation a Streamhouse needs.

- [**Lightning Tables:**](https://www.confluent.io/product/lightning-tables/) Lightning Tables is a fully managed, read-only serving layer that makes Kafka data queryable with low latency and high concurrency – giving agents, applications, and analytics engines fresh business context without a separate serving database.
- [**Managed Model Inference:**](https://docs.confluent.io/cloud/current/ai/ai-model-inference.html) Zero-configuration capability for calling supported AI and ML models from Flink SQL, enabling real-time inference without managing credentials, endpoints, or serving infrastructure.
- [**Schema Registry Updates:**](https://docs.confluent.io/cloud/current/sr/schemas-manage.html) Schema Registry is evolving into the foundational trust layer for your entire Streamhouse, ensuring Kafka, Flink, and the lakehouse all speak the exact same language. With new SQL-style logical schemas and proactive compatibility checks, it guarantees end-to-end pipeline safety by catching and preventing downstream breaks long before your code ever ships.
- [**Multi-tenancy for Confluent Private Cloud (CPC)**](https://docs.confluent.io/platform/current/private-cloud/cpc-release-notes.html?session_ref=https%3A%2F%2Fusc-word-edit.officeapps.live.com%2F&url_ref=https%3A%2F%2Fdocs.confluent.io%2Fcloud%2Fcurrent%2Flightning-tables%2Foverview.html)**:** Consolidate Kafka clusters, reduce TCO, and onboard in minutes, all on your private infrastructure. Safely host many isolated Logical Kafka Clusters (LKC) on one Physical Kafka Cluster (PKC). Each LKC tenant has its own bootstrap URL, topics, consumer groups, RBAC, quotas and observability.
- [**Confluent Gateway:**](https://docs.confluent.io/platform/current/gateway/overview.html) Simplify migrations, upgrades, and disaster recovery, gain secure partner access, and ensure consistent governance like encryption. Access Confluent Gateway SKU across Confluent Platform, Confluent Private Cloud and Confluent Cloud.
- [**Tableflow updates:**](https://docs.confluent.io/cloud/current/topics/tableflow/overview.html) Tableflow now supports Google Cloud and BigQuery, with automated BigLake Metastore sync for querying live Kafka data in minutes without pipeline code.

## **AI: Real-Time Context for Agents and Natural-Language Access to Confluent**

Confluent Intelligence helps teams build AI on live streaming data while AI tools help you build faster and bring Confluent capabilities into the AI assistants already in use. This quarter’s updates strengthen the production foundation for real-time AI.

### Confluent Intelligence updates:

- [**Managed Model Inference**](https://docs.confluent.io/cloud/current/flink/reference/functions/model-inference-functions.html)**:** Zero configuration allows you to run inference from Flink SQL against supported models hosted by cloud service providers (CSPs), with no credentials or configuration to set up. This is now generally available for LLMs and embedding models in Amazon Bedrock, Vertex AI, and Azure OpenAI. Managed inference abstracts away serving layers, credentials, and hardware management.
- [**Real-Time Context Engine**](https://www.confluent.io/product/real-time-context-engine/)**:** Generally available, it serves fresh context to AI agents through MCP as an access pattern for Lightning Tables. Updates includes BYOK using the customer-managed key used by the Kafka cluster, OAuth via Confluent Cloud sign-in or enterprise SSO, and metrics API visibility into storage bytes, bytes scanned, and CCU minutes, and support for backward-compatible schema changes.

### AI Tools: Build, operate, and query in natural language

- [**Managed MCP servers**](https://docs.confluent.io/cloud/current/ai/ai-tools/managed-mcp-server.html)**:** Generally available for use with AI assistants, Confluent's MCP servers teams explore environments and clusters, inspect topics and schemas, debug, and query. New Flink SQL tools can create, list, read, and delete statements; debug statements; retrieve metrics; and look up table structure. OAuth provides one Confluent Cloud sign-in - with no API key - across global and regional MCP servers and the Real-Time Context Engine. These AI tools are free for Confluent Cloud users working with assistants such as Claude, Cursor, and Copilot.
- [**Confluent Skills**](https://docs.confluent.io/cloud/current/ai/ai-tools/agent-skills.html)**:** Generally available as complementary coding-assistant plugins - not MCP tools - these guided workflows help developers design, build, and debug Kafka Streams applications. The Confluent Tuning Advisor inspects Kafka configurations and recommends tuning changes without applying them.
- [**Confluent Assistant**](https://docs.confluent.io/cloud/current/ai/ai-tools/confluent-assistant.html)**:** Directly in Confluent Cloud—no MCP or third-party AI assistant needed—this helps you troubleshoot fully managed connectors that have entered a `FAILED` state with a runtime error. It diagnoses the root cause, recommends a solution, and with explicit user consent, applies the fix and verifies the connector returns to a `RUNNING` state. Sign up for early access [here](https://events.confluent.io/early-access-flink-features).

### Confluent Platform for Apache Flink AI Updates:

**Confluent Intelligence on-prem AI models serving in CP Flink (Open Preview)**enables you to run specialized AI models on-prem in Confluent Platform for Apache Flink (CP Flink) without data ever leaving your environment. Teams can enable production-grade, ultra-lightweight specialized AI models from a curated catalog in Confluent Manager for Apache Flink (CMF), starting with three IBM Granite Time Series Foundation models (TTM-R3, FlowState, and PatchTST-FM). These models need no pre-training and run on CPU alone, so they can be applied immediately to any time series. Enable use cases such as real-time forecasting and anomaly detection with ease. Invoke them through two new Flink SQL functions, `AI_FORECAST` and `AI_DETECT_ANOMALIES`, or in natural language through the SQL Assistant notebook. Future releases will expand the model catalog.

**Confluent Assistant (NL2SQL) (Open Preview)** brings a conversational, notebook-style experience to Confluent Platform for Apache Flink (CP Flink), that allows you to query real-time Flink data using natural language; no SQL experience required. Users can ask business questions about real-time streaming data in plain English, and SQL Assistant generates the corresponding Flink SQL, while keeping the underlying SQL visible and controllable. The query and results appear together in the conversation, giving users an approachable way to explore live data. Users can ask follow-up questions, continue an investigation with context from earlier exchanges, and ask the SQL Assistant to explain the SQL or results. Experienced SQL users can also review and edit generated statements or write their own SQL in the same notebook-like interface. Every statement remains visible and runnable through the existing Flink SQL execution path.

## **Stream**

Stream is the foundation of the Streamhouse, serving as a durable multi-consumer record of every business change that applications, agents, and analytics systems can all read at their own pace. A single order event might update inventory, trigger fulfillment, inform fraud controls, and feed an AI agent, and the producer shouldn’t have to coordinate any of them. A Streamhouse feeds live applications and AI agents, so the stream beneath it must be easy to adopt, control, monitor, and quick to recover. This quarter, Confluent delivers on every one. On Confluent Cloud, you can recover from outages seamlessly, migrate one topic at a time to reduce multi-team coordination, and find platform capabilities faster. On private infrastructure, multi-tenancy in Confluent Private Cloud lets platform teams run Kafka as a shared service without choosing between isolation and efficiency.

### Automatic Failover

[Automatic Failover](https://docs.confluent.io/cloud/current/multi-cloud/cluster-linking/dr-automatic-failover-tutorial.html) is a fully managed active/passive [disaster recovery (DR)](https://docs.confluent.io/cloud/current/multi-cloud/cluster-linking/dr-failover.html) capability for Kafka in Confluent Cloud. By pairing primary and secondary clusters, it allows operators to easily trigger automatic failover for mission-critical workloads. Clients are automatically redirected without endpoint changes or workload restarts, while replication seamlessly reverses for failback, eliminating complex operational toil and delivering low RTO/RPO.

### Zero Cut Topic Migration with KCP

[Topic-based migration](https://docs.confluent.io/cloud/current/cp-component/gateway/gateway-topic-based-routing.html) gives platform teams a controlled, incremental path for moving Kafka workloads to Confluent. Supported by a single gateway endpoint and KCP orchestration, it removes application team coordination from the critical path. This allows teams to migrate and validate workloads in manageable batches based on business priorities, drastically minimizing the blast radius and overall migration risk.

### New Kafka clients for Rust, Python, .NET, JavaScript and C/C++

Confluent is introducing the next generation of non-Java [Kafka clients](https://docs.confluent.io/kafka-clients/overview.html) that will maintain feature parity with the Java client shipped in Apache Kafka. These clients are built on a shared Rust core derived from the Java reference implementation, delivering new Kafka capabilities within weeks of Java availability. They offer idiomatic APIs, improved performance, and reliability.

### New navigation and information architecture

The redesigned Confluent Cloud navigation helps users find resources faster by making core objects immediately accessible, and full Data Streaming Platform capabilities easier to discover. It includes an environment switcher that defaults to your last-used workspace and cleanly separates admin controls in the main menu from personal preferences in the user profile. This streamlined, scalable structure reduces clicks and ensures a clear home for future platform expansions.

### Apache Kafka 4.4 Now Available: Faster Kafka Streams Recovery, Expanded Queues, and Operational Hardening

The Apache Software Foundation is releasing [Apache Kafka 4.4](https://kafka.apache.org/44/), delivering [30 community-driven improvements](https://www.confluent.io/blog/introducing-apache-kafka-4-4-0/) to Apache Kafka. The release is led by a change that cuts Kafka Streams recovery from minutes to seconds, and by two of the most requested additions to Queues for Kafka.

### Multi-Tenancy for Confluent Private Cloud

[Multi-Tenancy for Confluent Private Cloud](https://docs.confluent.io/platform/current/private-cloud/multi-tenancy/quick-start.html) enables teams to safely host many isolated logical clusters (LKCs) on one physical Kafka cluster (PKC). Each LKC tenant is a logical slice of the PKC and has its own bootstrap URL, topics, consumer groups, RBAC, quotas, and observability. With multi-tenancy, your teams can consolidate Kafka clusters, lower TCO and onboard in minutes, all on your private infrastructure. For the tenant, there is no visibility into other tenants' data or the underlying tenancy mechanism, and it feels like a dedicated cluster. Broker-enforced quotas help protect tenants from noisy neighbors.

### Confluent Control Center (C3) Innovations

- [Multi-Tenancy for CPC](https://docs.confluent.io/control-center/current/release-notes.html#c3-release-notes)**:**Control Center is evolving to make private Kafka environments even easier to operate. C3 now natively supports CPC multi-tenancy.
- [Dark Mode](https://docs.confluent.io/control-center/current/release-notes.html#c3-release-notes): Control center now offers light, dark or system themes, and you can switch between them at any time. Dark mode is easier on the eyes during long, and the default light experience is unchanged.
- [Bring your own Prometheus](https://docs.confluent.io/control-center/current/release-notes.html#c3-release-notes)**:** Control Center can now connect to your existing Prometheus deployment, so it no longer has to install and operate its own bundled Prometheus. Teams that already run a scalable, highly available Prometheus can point Control Center at it. That lets them monitor large Kafka deployments on the Prometheus setup you already trust, at no extra cost. It works for both Confluent for Kubernetes and Ansible deployments.

### Security Updates

- [Advanced Security Add-On](https://docs.confluent.io/cloud/current/security/advanced-security.html) (LA): Advanced Security is an organization-level Confluent Cloud add-on that brings together all advanced enterprise security controls into one package, across all products (e.g., Kafka, Flink, Tableflow) and independent of cluster tier. Rather than managing security capabilities individually, customers get a more consistent security posture across their Confluent Cloud organization with less operational overhead. Features currently included in Advanced Security Add-on include: SCIM, BYOK, Higher IAM-related limits, Access Transparency in audit logs.
- [Access Transparency:](https://docs.confluent.io/cloud/current/monitoring/audit-logging/access-transparency-overview.html) Access Transparency lets security and compliance teams track when and why Confluent personnel access Kafka message content on dedicated clusters across AWS, Azure, and GCP. These detailed events, including timestamps, affected clusters, and access reasons, are easily reviewable through your existing logging integrations and the Audit Log Monitoring UI.

## **Process**

Stream processing turns raw data into actionable business insights to feed real-time context. Apache Flink® handles this workload upstream (Shift Left) closer to the source, so applications and AI agents read unified results while reducing ETL costs by 40–60%. This release introduces enterprise security, performance, and flexibility enhancements in Confluent Cloud for Apache Flink, along with AI capabilities in open preview for Confluent Platform.

### BYOK for Enterprise Clusters (LA)

Integrate customer-managed encryption keys (AWS KMS, Azure Key Vault, GCP KMS) to encrypt Flink state and transient data at rest, enforcing strict data sovereignty and key revocation policies across processing clusters.

### CSFLE and CSPE Support

Flink SQL can now seamlessly process Kafka records encrypted with Client-Side Field-Level Encryption and Payload Encryption. Governed by RBAC, only authorized principals with read permissions on Key Encryption Keys (KEKs) access cleartext.

### Streaming Bootstrap with Batch Execution (OP)

This new hybrid execution mode automatically runs historical catch-up queries using high-throughput batch operators before transitioning to low-latency streaming. This accelerates backfills by 1.3x–1.5x while lowering CFU consumption.

### dbt Support for Materialized Tables, Tableflow, Snapshot Queries, and OAuth

The Flink dbt adapter now manages Materialized Tables, orchestrates Tableflow Iceberg syncs, executes point-in-time Snapshot Queries, and authenticates via OAuth, enabling data engineering teams to build real-time pipelines using familiar declarative workflows.

### Unlimited State Storage on AWS (LA)

By decoupling state storage from compute via cloud object storage, Flink removes the 500 GB per-statement limit. Stateful joins and aggregations can now scale to multi-terabyte datasets while reducing recovery and rescaling times to seconds.

### Data Plane Statement SLA

Confluent now offers a financially backed uptime and availability SLA for Flink statement execution, guaranteeing processing availability and reliability for mission-critical streaming applications.

## **Query**

The newest pillar, Query, is the serving layer: It makes the current state of the business directly usable, in whatever form each consumer needs. Lightning Tables give applications low-latency SQL access to continuously maintained data, while the Real-Time Context Engine serves live business context to AI agents over MCP. Tableflow turns streams into Apache Iceberg or Delta Lake tables for lakehouse engines; Snapshot Queries run ad hoc SQL across live and historical data, and Streaming Queries push results out as they change. Because these are different ways of serving the same stream of changes, teams can support applications, agents, and analytics without building a separate data pipeline for each.

### Lightning Tables

[Lightning Tables](https://www.confluent.io/product/lightning-tables/) is a managed, read-only serving layer that durably materializes Kafka data into queryable tables. It gives applications and agents low-latency access to current business state - without separate ETL pipelines, databases, or caches - and is generally available on AWS.

- Data freshness at scale: Changes are available for serving within hundreds of milliseconds; queries return in 10–100 ms at 1,000+ queries per second.
- Multiple ways to query: Use SQL or API access directly, or expose fresh context to AI agents through the Real-Time Context Engine via MCP.
- Production controls: Lightning Tables supports BYOK, backward-compatible schema evolution, usage and performance metrics.

For example, a logistics company can combine vehicle telemetry, weather, traffic, and parcel data to answer, “What’s happening across our drivers and vehicles?” against a current view of operations – rather than stitching together separate, potentially stale systems.

That gives teams one continuously updated view of business state to serve applications, agents, and analytics.

## **Tableflow**

### **Google Cloud Platform (GCP) and BigQuery (BQ) Integration**

Tableflow on Google Cloud Platform (GCP) offers general availability (GA) and complete feature parity with AWS and Azure across all GCP regions supporting Confluent Cloud Flink. Tableflow materializes Kafka topics into open table formats—Apache Iceberg and Delta Lake—eliminating custom pipeline engineering and schema overhead.

Architecturally, organizations can store tables using Confluent Managed Storage (CMS) or Bring Your Own Storage (BYOS) with customer-owned Google Cloud Storage (GCS) buckets in single-region or dual-region configurations aligned with the cluster region. This release introduces native catalog synchronization with Google BigLake Metastore (BLMS), alongside Databricks Unity Catalog and Snowflake Open Catalog. As data streams, Tableflow writes Iceberg and Delta tables to GCS and asynchronously registers them in BLMS, ensuring immediate discoverability. Standard SQL queries in Google BigQuery execute directly against streaming data without manual DDL or table registration.

Enterprise capabilities include automated table compaction, snapshot retention, orphaned file cleanup, and schema evolution featuring engine-compatible metadata naming. Security is fortified via credential-free GCP Provider Integration with chained service account impersonation, customer-managed encryption keys via BYOK (Dedicated SKU), and Private Google Access (PGA) for private Kafka clusters.

### **Data Freshness Optimization**

Tableflow supports an automated five-minute default freshness target when materializing Kafka topics into Apache Iceberg and Delta Lake tables. This 66% latency reduction accelerates time-sensitive analytics, fraud detection, and operational dashboards without requiring pipeline re-architecture.

### **Simplified Role-Based Access Control (RBAC)**

Role-Based Access Control for Tableflow now features two predefined roles: Tableflow Admin for cluster-level management and Tableflow Developer for Kafka topics. This configuration streamlines permission management, prevents over-privileged assignments, and enforces least-privilege compliance across teams.

### **Private Iceberg REST Catalog Integration**

Secure network access to Tableflow’s Iceberg REST Catalog off the public internet using AWS PrivateLink and Azure Private Link. Analytics engines can discover and query live streaming tables over private network connections, meeting enterprise networking and compliance standards.

### **Native Debezium Support (EA)**

Transform Debezium Change Data Capture (CDC) streams directly into analytics-ready Iceberg or Delta tables without custom decoding layers. By natively processing event envelopes—handling inserts, updates, deletes, and schema evolution—Tableflow simplifies CDC-to-lakehouse architectures and reduces operational overhead.

### **Upsert Scalability to 100 billion Rows**

Tableflow Upsert supports up to 100 billion rows and 100,000 events per second. Advanced index checkpointing reduces object storage PUT/POST requests by over 50%, significantly lowering cloud provider request fees to under 1% of total operational costs.

## **Connect**

A Streamhouse architecture begins by connecting core operational databases, enterprise applications, SaaS platforms, datalakes and other legacy systems. Because these diverse systems cannot be consolidated onto a single platform, the Streamhouse must seamlessly integrate across existing environments. The Connect ecosystem now offers over 110 fully managed connectors. Recent enhancements expand these capabilities in three key areas: extending reach to self-managed and on-premises environments, deepening private network integrations, and accelerating incident resolution.

### New fully managed connectors

Confluent introduces **eight new fully managed connectors**—the [BigQuery JDBC Source Connector](https://docs.confluent.io/cloud/current/connectors/cc-gcp-bigquery-source.html#google-bigquery-source-jdbc-connector-for-ccloud), [Marketo Sink Connector](https://docs.confluent.io/cloud/current/connectors/cc-marketo-sink.html#marketo-sink-connector-for-ccloud), [Azure Data Explorer (Kusto) Sink Connector](https://docs.confluent.io/cloud/current/connectors/cc-azure-data-explorer-kusto-sink.html#az-data-explorer-kusto-database-sink-connector-for-ccloud), [DataStax Sink Connector](https://docs.confluent.io/cloud/current/connectors/cc-datastax-sink.html#datastax-sink-connector-for-ccloud), [Webhook Source Connector](https://docs.confluent.io/cloud/current/connectors/cc-webhook-source.html) (LA), [Microsoft Dynamics 365 CRM Source Connector](https://docs.confluent.io/cloud/current/connectors/cc-dynamics-365-crm-source.html#microsoft-dynamics-365-crm-source-connector-for-ccloud), [Stripe Source Connector](https://docs.confluent.io/cloud/current/connectors/cc-stripe-source/cc-stripe-source.html#stripe-source-connector-for-ccloud), and [ChromaDB Sink Connector](https://docs.confluent.io/cloud/current/connectors/cc-chromadb-sink.html#chromadb-sink-connector-for-ccloud)—further expanding our enterprise integration ecosystem.

### Hybrid Connectors (Monitoring via Unified Stream Manager)

[Hybrid Connectors monitored through Unified Stream Manager](https://docs.confluent.io/cloud/current/usm/monitor/connectors-cloud-kafka.html) (USM) integrate self-managed workloads into a centralized control plane. Monitoring is now Generally Available (GA), providing comprehensive health metrics and throughput tracking across hybrid environments. Additionally, Management features are now in Early Access (EA), enabling operators to pause, resume, restart, and configure eligible self-managed connectors directly within the Confluent Cloud Console.

Additionally, register for early access to [Hybrid Connector management with USM](https://docs.google.com/forms/d/e/1FAIpQLSeGeAGENxgEfiDGanei9DZFBIJkLVZq43lKz9--tAWl-sOLkA/viewform).

### Troubleshooting Agent for Fully managed connectors (EA)

The [Troubleshooting Agent](https://docs.confluent.io/cloud/current/connectors/reference/cflt-troubleshoot-assistant.html) for fully managed connectors diagnoses and resolves integration failures within the Confluent Cloud Console. By combining automated log analysis with human-approved configuration adjustments and automated rollbacks, it significantly reduces mean time to resolution and maintains pipeline availability.

### Custom SMT Egress Private Link Support for AWS

Custom Single Message Transforms (SMTs) in fully managed connectors now support private outbound requests via AWS Egress PrivateLink. This enables secure integrations with services such as AWS KMS and HashiCorp Vault without exposing traffic to the public internet.

### Custom Connectors Private Link Support on Azure

PrivateLink egress support is now extended to custom connectors on Microsoft Azure. This provides secure, private outbound connectivity to Azure resources and on-premises environments, ensuring multi-cloud networking parity with AWS.

## **Govern**

A Streamhouse is only as trustworthy as the data inside it. Stream Governance defines schema, quality and policy once at the source, so every consumer reads the same contract. This quarter, Schema Registry evolves to be the trust layer for the entire Streamhouse on Confluent, Confluent Gateway is now available across Confluent Platform, Confluent Cloud and Confluent Private Cloud, and Unified Stream Manager gives you one view of your deployments, wherever they run.

### Schema Registry Updates

The [Schema Registry](https://docs.confluent.io/cloud/current/sr/schemas-manage.html) is evolving. It’s not just about storing schemas anymore; it's going to be the trust layer for everything built on Kafka and across the Streamhouse. Schema Registry now delivers one logical schema directly integrated with topics and tables, with support for SQL-style definitions. By guaranteeing that Kafka, Flink, and the lakehouse use the same language and completely agree on what data means, the updates will enable the safe creation and evolution of schemas across the entire Streamhouse on Confluent. Every schema change is now proactively checked for safety across the stream, stream processing and the lakehouse before it ships. The first phase of launches delivers on end-to-end pipeline safety through three major pillars:

- **Bind the Topic to its Schema with****Explicit Topic-Subject Association:** A first-class, platform-enforced binding between a Kafka topic and its Schema Registry subject, replaces implicit, guess-work naming convention. The platform actively prevents the deletion of any schema a topic still depends on, permanently eliminating pipeline breaks and Sev-1 incidents caused by accidental deletions. This explicit relationship gives downstream engines (like Flink and Iceberg), data catalogs, and developers absolute confidence in their data contracts without having to trace application code or decode naming strategies.
- **Ensure One Schema Language with****Logical Types and Inline Data Quality Rules****:**Author schemas using native SQL-style types (like STRUCT and VARCHAR) to match the exact vocabulary of Flink and the lakehouse, rather than switching between serialization syntaxes (Avro, Protobuf, or JSON). The Schema Registry seamlessly manages the underlying formats to prevent client disruption. Declare data quality rules directly alongside field definitions using simple CHECK syntax to eliminate separate rule blocks and application-level code. This guarantees the structural integrity AI agents require to consume data safely and effectively.
- **Evolve without Breaking Downstream Engines with****Logical Compatibility Policy:** Evaluate every schema evolution against downstream realities at register time. The Logical Compatibility Policy proactively rejects schema updates that would silently break Flink jobs, Tableflow, or Lightning Tables, even if they pass standard Kafka wire checks. Developers see exactly why a change was rejected and which engine it would affect right in their pull request, long before the code ever ships.

### Streamhouse Accelerator

We are thrilled to announce the general availability of the Streamhouse Accelerator (formerly known as the DSP Starter Pack). Designed to help teams innovate faster without financial friction, this program provides eligible customers with a flexible, highly discounted budget built to accelerate experimentation and drive seamless workload adoption across Flink, Connect, Tableflow, Stream Governance, and Lightning Tables.By eliminating upfront cost barriers for early-stage data streaming initiatives, the Streamhouse Accelerator delivers immediate financial predictability and high ROI starting at a $25,000 commitment for $50,000 in total DSP list value (a 50% initial discount). Reach out to our account team for more details and to get started!

### Confluent Gateway

[Confluent Gateway](https://docs.confluent.io/platform/current/gateway/gateway-deploy-overview.html) is an enterprise-grade, stateless, self-managed, Kafka-protocol-aware gateway that sits between client applications and Kafka clusters, decoupling client applications from the underlying Kafka infrastructure. Gateway helps you simplify migrations, upgrades, and disaster recovery, gain secure partner access, and ensure consistent governance like encryption. You can now access Confluent Gateway across Confluent Platform, Confluent Private Cloud, and Confluent Cloud.

Confluent Gateway’s centralized governance and compliance capability enable you to access:

- **Schema ID Enforcement and Deep Schema Validation:**Help ensure compliant, well-formed data flows through your pipelines.
- **Field-Level Encryption (GWFLE) and Payload Encryption (GWPE):**Give teams more precise control over how sensitive data is protected in motion.
- **Centralized Governance Enforcement:**Enables platform operators to define policies once in Confluent Schema Registry and enforce them authoritatively through Gateway across client applications.

### Unified Stream Manager on GCP

USM support for GCP via the USM agent and Google Cloud Private Service Connect will be available later this month. USM on GCP allows you to monitor, manage and govern Confluent Platform and Confluent Private Cloud deployments on GCP alongside on-prem, private cloud and other public cloud deployments in one operational view. This extends USM’s governance, observability, and operational control across hybrid environments while keeping Kafka data and client workloads in your private environment. Since only essential metadata, telemetry, and Schema Registry information are shared with Confluent Cloud through Google Cloud Private Service Connect, teams gain centralized visibility and management without compromising data privacy.

## **WarpStream**

Just like Confluent DSP is the foundation for running a Streamhouse-ready platform, so is WarpStream – it covers every capability (capture, transport, transform, govern, and serve), and it all runs in your own cloud account, on your own object storage. [Learn more here](https://www.warpstream.com/streamhouse).

### Making Migrations Even Simpler

[WarpStream Orbit](https://www.warpstream.com/orbit-apache-kafka-migration-and-replication) already allows you to automatically migrate per topic from any Kafka-compatible source to WarpStream with zero downtime and no restarts. Now, you can replicate from more than one source cluster (avoiding one project per cluster) and different groups of Agents can reach the source cluster through different entry points, meaning migrations across multiple VPCs, regions, or accounts just work by default and don’t require workarounds.

### More Data Quality Guardrails

[WarpStream Data Governance](https://www.warpstream.com/data-governance-schema-registry-and-validation) is a suite of tools that span schema registry, validation, and linking. The latest updates add Protobuf to schema validation, so malformed records can be rejected before they land; native Confluent Protobuf types, which makes Confluent-to-WarpStream migrations easier as schemas built for Confluent work as is; and retry for brand-new schemas, so there are few false rejections when an app register a schema and writes it immediately.

### Faster, Cheaper Analytics

[WarpStream Tableflow](https://www.warpstream.com/tableflow) is an Iceberg-native database that materializes tables from any Kafka topic and automates ingestion, compaction, and maintenance. On the query performance front, new features include dictionary encoding (files are smaller and queries are faster on columns with repetitive values), better-shaped files (more rows are supported per Parquet file, so query engines can skip what they don’t need), and metadata is parallel-friendly (engines can split reads more efficiently). Turning to setup and security, Tableflow now allows each storage bucket to have its own access orle, giving security teams fine-grained, least-privilege access, and works out table locations automatically for Google’s Lakehouse runtime catalog, reducing manual configuration for Google Cloud users.

## **Start Building Your Streamhouse Today**

Confluent helps you build the most complete Streamhouse, keeping a continuously updated view of what’s happening across the business. By connecting data across systems, processing and governing it as it changes, and serving directly to agents, applications, and lakehouses, a Streamhouse helps teams act sooner.

To get started:

- [Sign up for Confluent](https://www.confluent.io/get-started/)
- [Sign up for WarpStream](https://console.warpstream.com/signup)
- [Register for the Streamhouse webinar](https://www.confluent.io/resources/online-talk/streamhouse-data-architecture-powers-ai)
- [Start building with the Streamhouse Quickstart](https://github.com/confluentinc/quickstart-streamhouse)

*The preceding outlines our general product direction and is not a commitment to deliver any material, code, or functionality. The development, release, timing, and pricing of any features or functionality described may change. Customers should make their purchase decisions based on services, features, and functions that are currently available.*

*Confluent and associated marks are trademarks or registered trademarks of Confluent, Inc.*

*Apache**®**, Apache Kafka**®**, Kafka**®**, Apache Flink**®**, Flink**®**, Apache Iceberg**TM**, Iceberg**TM**, Apache Parquet**TM**, and Parquet**TM**are either registered trademarks or trademarks of the Apache Software Foundation in the United States and/or other countries. No endorsement by the Apache Software Foundation is implied by using these marks. All other trademarks are the property of their respective owners.*

- Yashwanth Dasari is a Senior Product Marketing Manager at Confluent, leading the strategic messaging, positioning, and Go-to-Market (GTM) strategy for the Process, Connect, Govern, and Tableflow products on Confluent Cloud. Prior to Confluent, Yashwanth served as a management consultant at Boston Consulting Group (BCG), advising Fortune 500 companies on initiatives across the technology, marketing, and corporate strategy sectors. His professional background also includes experience as a software engineer at Optum and SAP Labs.
- Premika Srinivasan is a Senior Product Marketing Manager at Confluent responsible for Confluent Cloud and Confluent Platform go-to-market. She is passionate about helping customers solve their most significant pain points, ensuring they walk away with a clear understanding of the product's core value. Premika holds an MBA in Marketing and Analytics from the UConn School of Business.
- Shruthi Panicker is a Sr. Product Marketing Manager at Confluent where she focuses on Shift-Left in data management. Shruthi focuses on data and analytics with experience spanning BI, embedded analytics, data-as-a-service, and data streaming. She is passionate about working at the intersection of technology and business to tell great product stories that help drive customer value.
- Jason is a Senior Product Marketing Manager at WarpStream, part of IBM Confluent.

#### Webinar: Streamhouse - The Data Architecture that Powers AI at Machine Speed

[Register Now](https://www.confluent.io/resources/online-talk/streamhouse-data-architecture-powers-ai/)

#### Get started with Confluent Cloud

[Start Free](https://www.confluent.io/get-started/?product=cloud)

![](data:image/svg+xml;charset=utf-8,%3Csvg height='500' width='500' xmlns='http://www.w3.org/2000/svg' version='1.1'%3E%3C/svg%3E)

![Streamhouse: Built for Real Time. Engineered for Trust](https://images.ctfassets.net/8vofjvai1hpv/2DmrXI0npj5HA3ZF0MncJm/d4730bf8e196af422fc0d06945aa7d82/favicon__2_.png?w=500&h=500&q=90&fm=png&bg=transparent)

### Streamhouse: Built for Real Time. Engineered for Trust

Dec 2, 2026

Streamhouse gives every person, application, and AI agent one current, trusted view of the business. Here is how Confluent Cloud controls who can access that data, keeps it in your region under your keys, traces AI decisions back to their inputs, and keeps trust current with evidence.

- [Tushar Mehra](https://www.confluent.io/blog/author/tushar-mehra/)
- [Saurabh Ghelani](https://www.confluent.io/blog/author/saurabh-ghelani/)

---

![](data:image/svg+xml;charset=utf-8,%3Csvg height='1037' width='1975' xmlns='http://www.w3.org/2000/svg' version='1.1'%3E%3C/svg%3E)

![Managed Model Inference Brings AI into Real-Time Data Streams](https://images.ctfassets.net/8vofjvai1hpv/37NKdMuR5KkwkVA0lmTnoU/fe1285a650ed88690dadf790cd32f5a1/managed-model-inference-highlight.png?w=1975&h=1037&q=90&fm=png&bg=transparent)

### Managed Model Inference Brings AI into Real-Time Data Streams

Nov 18, 2026

Managed Model Inference for LLMs and embedding models is now Generally Available in Confluent Cloud. Forecasting, anomaly detection, and text analysis models are in Early Access.

- [Bilge Zeren Aksu](https://www.confluent.io/blog/author/bilge-zeren-aksu/)

---
