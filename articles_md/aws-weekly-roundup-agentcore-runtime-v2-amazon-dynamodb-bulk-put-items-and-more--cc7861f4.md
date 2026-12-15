---
title: "AWS Weekly Roundup: AgentCore Runtime V2, Amazon DynamoDB bulk put items, and more (November 9, 2026)"
source: "AWS News Blog"
source_id: "aws-news-blog"
category: "company"
url: "https://aws.amazon.com/blogs/aws/aws-weekly-roundup-agentcore-runtime-v2-amazon-dynamodb-bulk-put-items-and-more-november-9-2026/"
author: "@DCABib"
published: "2026-11-09"
fetched_at: "2026-12-15T11:03:38+00:00"
tags: []
---

# AWS Weekly Roundup: AgentCore Runtime V2, Amazon DynamoDB bulk put items, and more (November 9, 2026)

_Original: https://aws.amazon.com/blogs/aws/aws-weekly-roundup-agentcore-runtime-v2-amazon-dynamodb-bulk-put-items-and-more-november-9-2026/_

| [![Voiced by Polly](https://a0.awsstatic.com/aws-blog/images/Voiced_by_Amazon_Polly_EN.png)](https://aws.amazon.com/polly/) |
|---|

Most of the cost of adopting something new isn’t the new thing, it’s the move. Moving a Hive table to Apache Iceberg has typically meant weeks of engineering work. Last week, [Amazon S3 Tables](https://aws.amazon.com/s3/features/tables/) turned that into three steps: start, sync as often as you need, complete. The source stays writable except for a few minutes at cutover. The same week, [Amazon DynamoDB](https://aws.amazon.com/dynamodb/) started loading data from S3 into tables that already exist.

The pattern I like is that neither one asks you to stop what’s running. That’s also the way to read the agent news this week. The new [Amazon Bedrock AgentCore](https://aws.amazon.com/bedrock/agentcore/) Runtime is a single field on the runtime you already have, and Web Answer is a tool you attach to a gateway you already run. Now, let’s get into this week’s AWS news…

**Headlines**  
[The new AgentCore Runtime: elastic, optimized, and consistently fast starts](https://aws.amazon.com/blogs/machine-learning/the-new-agentcore-runtime-elastic-optimized-and-consistently-fast-starts/) – If you run agents on AgentCore and haven’t tried the [new runtime](https://aws.amazon.com/about-aws/whats-new/2026/09/new-agentcore-runtime-generally-available/) since it became generally available, it’s worth a look. It changes two things. First, memory: sessions start small, page in more on demand, and give memory back when it goes cold instead of holding the peak, so you pay for what your agent uses. Second, cold starts: AgentCore prepares your environment once, snapshots it, and restores the snapshot for every new instance. In the team’s tests, that kept P75 cold starts at about 2 seconds for images from 200 MB up to 2 GB, while the original runtime rose from roughly 5.4 seconds to nearly 30 seconds as images grew. The per-unit rate is higher, but you use far fewer GB-hours, so the team expects most agents to see a lower bill, though that isn’t guaranteed.

To opt in, you set `platformVersion` to `V2` when you create or update a runtime. Create and update take several minutes while the snapshot is prepared, and your container must report healthy on `/ping` within 120 seconds, so report health only after initialization finishes. The docs cover [how to optimize your agent for V2](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-v2-optimize.html). V2 is available in [10 Regions](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-how-it-works.html#runtime-platform-versions), and committed baseline pricing is coming soon.

[Amazon S3 Tables now offer managed migration of Apache Hive tables to Apache Iceberg](https://aws.amazon.com/blogs/aws/amazon-s3-tables-now-offer-managed-migration-of-apache-hive-tables-to-apache-iceberg/) – You can now migrate Parquet tables registered in the [AWS Glue](https://aws.amazon.com/glue/) Data Catalog into S3 Tables without building a pipeline or provisioning compute. S3 Tables validates the source and produces a compatibility report covering every object in scope. Each sync copies only what changed, so production keeps writing until cutover. Afterward you can query the table with [Amazon Athena](https://aws.amazon.com/athena/), [Amazon SageMaker Unified Studio](https://aws.amazon.com/sagemaker/unified-studio/), or any engine that speaks the Iceberg REST API. You pay only for the data copied, with no charge for the conversion, and objects in [S3 Intelligent-Tiering](https://aws.amazon.com/s3/storage-classes/intelligent-tiering/) keep their tier. At launch it works within the same account and Region, in 10 Regions.

**Last week’s launches**  
 Here are some launches and updates from this past week that caught my attention:

[Amazon DynamoDB now supports bulk put items](https://aws.amazon.com/about-aws/whats-new/2026/11/amazon-dynamodb-now-supports-bulk-put-items/) – You can now load line-delimited DynamoDB JSON or Amazon Ion files from [Amazon S3](https://aws.amazon.com/s3/) into existing tables as a managed, asynchronous job. Each record can carry its own condition expression, so one file can mix plain, insert-only, and version-guarded writes. Writes use dedicated system capacity and cost less than the equivalent per-request writes. An Accelerated tier handles deadline-bound jobs. The [Database blog post](https://aws.amazon.com/blogs/database/introducing-bulk-put-items-for-amazon-dynamodb-load-data-from-amazon-s3-into-existing-tables-at-scale/) gives illustrative Accelerated times of less than 1 hour for 100 million 1 KB items. One thing to know before you start: canceling doesn’t roll back items already written.

[Announcing Web Answer on Amazon Bedrock AgentCore](https://aws.amazon.com/about-aws/whats-new/2026/11/web-answer-amazon-bedrock/) – You can now give an agent a single tool call that returns a synthesized, cited answer to a natural-language question, instead of building your own search, retrieval, and citation pipeline. Web Answer plans its own searches, runs several in parallel, and decides when it has enough evidence. You attach it as a target on AgentCore gateway and call it over MCP, and you can limit it with domain include and deny lists and publish-date filters. It’s available in US East (N. Virginia). The [getting started post](https://aws.amazon.com/blogs/machine-learning/getting-started-with-web-answer-on-amazon-bedrock-agentcore/) explains when to use it instead of Web Search, which returns ranked results for your own model to synthesize.

[AWS Lambda now supports queues for Apache Kafka in self-managed Kafka event sources](https://aws.amazon.com/about-aws/whats-new/2026/11/aws-lambda-queue-kafka-esm/) – You can now process records from a single Kafka partition across many parallel [AWS Lambda](https://aws.amazon.com/lambda/) invocations. Classic consumer groups cap parallelism at the partition count. Queue mode uses Kafka share groups and needs Kafka 4.2 or later with share groups enabled. It works with self-managed clusters and managed offerings such as Confluent Cloud. You give up ordering and get at-least-once delivery, so your functions need to be idempotent. The [Compute blog walkthrough](https://aws.amazon.com/blogs/compute/introducing-queue-consumption-mode-for-apache-kafka-in-aws-lambda/) covers poller scaling and when to keep stream mode.

[AWS announces AWS Interconnect – last mile preview with Equinix](https://aws.amazon.com/about-aws/whats-new/2026/11/interconnect-last-mile-preview-equinix/) – You can now set up a private, managed connection from Equinix’s network of 282 data centers to AWS without ordering cross-connects or configuring routers. Capacity is quad-redundant across two locations and four links, with BGP and VLANs configured for you, a 99.99% availability SLA, and MACsec by default. You pick a Region, bandwidth, and [AWS Direct Connect](https://aws.amazon.com/directconnect/) gateway, then paste the activation key into Equinix Fabric. The preview covers the San Jose metro and, as of [last Thursday](https://aws.amazon.com/about-aws/whats-new/2026/11/interconnect-last-mile-northern-virginia/), Northern Virginia, with 1 Gbps connections at no charge.

[AWS Security Hub now provides an SBOM inventory for your compute resources](https://aws.amazon.com/about-aws/whats-new/2026/11/security-hub-sbom-inventory/) – You can now see every software package installed across your organization’s [Amazon EC2](https://aws.amazon.com/ec2/) instances, [Amazon ECR](https://aws.amazon.com/ecr/) images, and Lambda functions in [AWS Security Hub](https://aws.amazon.com/security-hub/), with each package’s version and how many resources run it. That’s the list you want the next time a widely used library has a vulnerability. The inventory builds on the SBOMs that [Amazon Inspector](https://aws.amazon.com/inspector/) already generates, so it fills in automatically wherever Inspector is enabled. It’s included in Security Hub Essentials at no additional cost.

For a full list of AWS announcements, be sure to keep an eye on the [What’s New with AWS](https://aws.amazon.com/new/) page.

**Other AWS news**  
 Here are some additional posts and resources that you might find interesting:

[Serverless ICYMI Q3 2026](https://aws.amazon.com/blogs/compute/serverless-icymi-q3-2026/) – Julian Wood’s quarterly recap is a quick serverless catch-up before re:Invent: Lambda SnapStart for container images, a 90-minute timeout on Lambda Managed Instances, Lambda MicroVMs in 10 Regions, 1 MiB payloads in [Amazon SNS](https://aws.amazon.com/sns/), and the new AgentCore Runtime.

[AWS contributes a large-transaction binary log optimization to MySQL](https://aws.amazon.com/blogs/database/aws-contributes-a-large-transaction-binary-log-optimization-to-mysql/) – With binlog on, a huge transaction holds a global commit lock while its events are copied, blocking every other commit. The optimization, which [Amazon Aurora](https://aws.amazon.com/rds/aurora/) MySQL has run in production since 2019, promotes the spill file into the binlog instead of copying it. In AWS’s tests, commit latency for a 50 GiB transaction dropped from about 7 minutes to about 2 to 2.5 seconds. It has now shipped to community MySQL.

[How OrderServ achieved up to 64% cost savings with multi-tenant ECS](https://aws.amazon.com/blogs/architecture/how-orderserv-achieved-up-to-64-cost-savings-with-multi-tenant-ecs/) – Cognizant’s food-ordering platform went from one [Amazon ECS](https://aws.amazon.com/ecs/) cluster per brand on [AWS Fargate](https://aws.amazon.com/fargate/) to a shared cluster on EC2 Auto Scaling groups with warm pools. The 64% applies to a 3-year Compute Savings Plan (47% with a 1-year plan). Scaling time also fell from 5–7 minutes to 30–60 seconds.

**Upcoming AWS events**  
 Check your calendar and sign up for upcoming AWS events:

[AWS re:Invent](https://aws.amazon.com/events/reinvent/) – re:Invent returns to Las Vegas from November 30 to December 4. The [event catalog](https://registration.awsevents.com/flow/awsevents/reinvent2026/eventcatalog/page/eventcatalog) is live and reserved seating is open, so [register](https://registration.awsevents.com/flow/awsevents/reinvent2026/reg) and claim your spots before they fill up.

[AWS Community Days](https://aws.amazon.com/events/community-day/) – Community-led conferences planned and delivered by community leaders, with a few more before the year ends: [Belém, Brazil](https://awscommunityday.com.br/#norte) (November 14), [JAWS FESTA 2026 in Akita, Japan](https://jawsfesta2026.jaws-ug.jp/) (November 17), and [Port Harcourt, Nigeria](https://www.meetup.com/aws-womens-user-group-port-harcourt/events/316776385/) (December 12).

Join the [AWS Builder Center](https://builder.aws.com/build/capabilities?trk=f11c83db-08fa-4852-aa10-20185beeaef6&sc_channel=el) to connect with builders, share solutions, and access content that supports your development. Browse [here](https://aws.amazon.com/events/) for upcoming AWS-led in-person and virtual events and developer-focused events.

That’s all for this week. Check back next Monday for another Weekly Roundup!

– Daniel Abib

*This post is part of our Weekly Roundup series. Check back each week for a quick roundup of interesting news and announcements from AWS!*
