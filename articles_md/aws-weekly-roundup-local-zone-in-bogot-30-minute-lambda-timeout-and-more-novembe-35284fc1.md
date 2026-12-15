---
title: "AWS Weekly Roundup: Local Zone in Bogotá, 30-minute Lambda timeout, and more (November 24, 2026)"
source: "AWS News Blog"
source_id: "aws-news-blog"
category: "company"
url: "https://aws.amazon.com/blogs/aws/aws-weekly-roundup-local-zone-in-bogota-30-minute-lambda-timeout-and-more-november-24-2026/"
author: "@DCABib"
published: "2026-11-24"
fetched_at: "2026-12-15T06:07:26+00:00"
tags: []
---

# AWS Weekly Roundup: Local Zone in Bogotá, 30-minute Lambda timeout, and more (November 24, 2026)

_Original: https://aws.amazon.com/blogs/aws/aws-weekly-roundup-local-zone-in-bogota-30-minute-lambda-timeout-and-more-november-24-2026/_

| [![Voiced by Polly](https://a0.awsstatic.com/aws-blog/images/Voiced_by_Amazon_Polly_EN.png)](https://aws.amazon.com/polly/) |
|---|

Some limits shape architecture more than any feature does. [AWS Lambda](https://aws.amazon.com/lambda/) launched in 2014 with a 60-second timeout, moved to 5 minutes in 2015 and to 15 minutes in 2018, and then stayed there for eight years. Last week the limit doubled, and in the same week Lambda learned to run on GPUs and gave platform teams their own runtimes. That is a lot of Lambda for one week.

Two other threads ran through the week. A new AWS Local Zone in Bogotá brought AWS infrastructure closer to users in Colombia. And [AWS Security Token Service (AWS STS)](https://docs.aws.amazon.com/STS/latest/APIReference/welcome.html), [Amazon Cognito](https://aws.amazon.com/cognito/), and [Amazon CloudFront](https://aws.amazon.com/cloudfront/) each shipped a piece of identity for agents: who an agent is when it shows up at your door, and how little it should be allowed to do. Now, let’s get into this week’s AWS news…

**Headlines**  
[AWS Local Zone in Bogotá, Colombia](https://aws.amazon.com/about-aws/whats-new/2026/11/aws-local-zone-bogota-colombia/) – AWS opened a new Local Zone in Bogotá, so you can now run applications that need single-digit millisecond latency closer to users in Colombia. [AWS Local Zones](https://aws.amazon.com/about-aws/global-infrastructure/localzones/) place compute, storage, and networking near large metropolitan areas with the same APIs and tools as a Region, for workloads like real-time gaming, live streaming, and financial transactions. The Bogotá Local Zone supports [Amazon EC2](https://aws.amazon.com/ec2/) C7i, M7i, and R7i instances, [Amazon EBS](https://aws.amazon.com/ebs/) gp3, gp2, and io1 volumes with local snapshots, [Amazon S3](https://aws.amazon.com/s3/) One Zone-Infrequent Access, [Amazon ECS](https://aws.amazon.com/ecs/), [Amazon EKS](https://aws.amazon.com/eks/), [AWS Direct Connect](https://aws.amazon.com/directconnect/), and Application Load Balancer. To start, enable `us-east-1-bog-1a` in AWS Global View.

[AWS Lambda now supports a 30-minute timeout for on-demand Event Functions](https://aws.amazon.com/about-aws/whats-new/2026/11/aws-lambda-30-minute-ondemand-event-functions/) – You can now configure any Event Function with a timeout of up to 30 minutes (1,800 seconds), double the previous limit, for synchronous, asynchronous, and event source mapping invocations. On Lambda Managed Instances, synchronous invocations also go to 30 minutes, while asynchronous and event source mapping invocations keep the 90-minute timeout from September. Standard Lambda pricing applies, in all commercial Regions. Agentic requests that chain model and tool calls, media transcoding, and file conversion are the workloads AWS calls out. Before raising the value, read the considerations in the [Compute blog post](https://aws.amazon.com/blogs/compute/announcing-30-minute-timeout-for-on-demand-aws-lambda-event-functions/): a service that invokes your function synchronously applies its own timeout, client read and socket timeouts need to be longer, and a NAT gateway drops idle connections after 350 seconds, so long calls need keep-alives. For longer work, durable functions still run for up to a year, and now emit [OpenTelemetry traces](https://aws.amazon.com/about-aws/whats-new/2026/11/lambda-durable-otel/).

[AWS Lambda now supports GPU instances for Event Functions on Lambda Managed Instances](https://aws.amazon.com/blogs/aws/aws-lambda-now-supports-gpu-instances-for-event-functions-on-lambda-managed-instances/) – You can now run GPU-accelerated inference, media processing, rendering, and scientific computing as Lambda functions, packaged as OCI container images, with no GPU drivers, CUDA versions, or AMIs to reconcile. In the walkthrough, four concurrent requests shared one copy of the model on a single GPU and finished in about the same time as one. It’s optimized for inference with custom models, on G-series instances from G4dn to G6e. You pay the EC2 instance fee (Savings Plans and Reserved Instances apply), a 9.75% management fee for GPU instances, and $0.20 per million requests.

**Last week’s launches**  
 Here are some launches and updates from this past week that caught my attention:

[Amazon Polly now supports voice cloning](https://aws.amazon.com/about-aws/whats-new/2026/11/amazon-polly-now-supports-voice-cloning/) – You can now create a custom voice in [Amazon Polly](https://aws.amazon.com/polly/) from a few minutes of recordings of a consenting speaker, running on the Polly generative engine. It launches in seven languages, including English, Spanish, and Portuguese, and each cloned voice speaks the language it was recorded in. Polly doesn’t keep the recordings or train on them. Creating a voice is free, and you pay for the speech you synthesize. It’s a gated release, so request access through your account team. The [ML blog post](https://aws.amazon.com/blogs/machine-learning/amazon-polly-launches-voice-cloning-a-unique-voice-for-your-brand/) covers brand-voice use cases for contact centers, voice agents, and content.

[AWS Lambda now supports customer-managed runtimes](https://aws.amazon.com/about-aws/whats-new/2026/11/aws-lambda-customer-managed-runtimes/) – You can now manage a Lambda runtime as its own resource, separate from function deployment. Platform teams package approved SDKs, certificates, and security or monitoring agents as an OCI image in [Amazon ECR](https://aws.amazon.com/ecr/), and functions pick up updates as Lambda recycles execution environments, with no per-function redeploys. Updates can be staged, with health metrics and rollback. There’s no additional charge, and the [Compute blog walkthrough](https://aws.amazon.com/blogs/compute/control-your-aws-lambda-runtimes-with-customer-managed-runtimes/) shows the platform-team workflow.

[AWS STS announces GetScopedCredentials to scope down permissions at runtime](https://aws.amazon.com/about-aws/whats-new/2026/11/sts-getscopedcredentials/) – You can now take the temporary credentials a workload already holds and derive narrower ones, cutting permissions, session duration, or both. The result keeps the caller’s original identity, and permissions only ever narrow, so a sub-agent can never end up with more access than whoever created it. Access to the API is controlled with [IAM](https://aws.amazon.com/iam/) policies, and every call lands in [AWS CloudTrail](https://aws.amazon.com/cloudtrail/). It’s available in all commercial Regions and beyond, including GovCloud (US) and China.

[Amazon Cognito now supports dynamic client registration](https://aws.amazon.com/about-aws/whats-new/2026/11/cognito-dynamic-client-registration/) – You can now let MCP clients and AI agents register themselves at runtime (RFC 7591) instead of creating an app client in advance for each one. You choose between requiring an access token with a registration scope or opening registration to any client, and dynamically registered clients carry a client ID prefix so you can filter and manage them with the rest. It’s available on the Essentials and Plus plans, and [client ID metadata documents](https://aws.amazon.com/about-aws/whats-new/2026/11/cognito-client-id-metadata-documents/) arrived the same week.

[Amazon CloudFront Functions now supports network calls](https://aws.amazon.com/about-aws/whats-new/2026/11/cloudfront-functions-network-calls/) – You can now call your own APIs from a function with `cf.fetch()` and act on the response, so authorization, personalization, or fraud checks that used to need Lambda@Edge or a trip to the origin can run at the edge. AWS’s own example: check an AI agent’s permissions and usage budget before the request reaches your API or MCP server. Network calls cost $0.10 per million on top of invocation charges and are included in the Pro flat-rate plan and above. The [Networking blog post](https://aws.amazon.com/blogs/networking-and-content-delivery/introducing-network-calls-in-amazon-cloudfront-functions/) also covers `cf.beacon()` for background analytics.

[Amazon Aurora DSQL now supports multi-Region peering across continents](https://aws.amazon.com/about-aws/whats-new/2026/11/aurora-dsql-intercontinental-multi-region-clusters/) – You can now build a multi-Region [Amazon Aurora DSQL](https://aws.amazon.com/rds/aurora/dsql/) cluster with peers on different continents, such as US East (N. Virginia) and Europe (Ireland), and read and write to one strongly consistent database from both. It was a busy week for DSQL: [PL/pgSQL](https://aws.amazon.com/about-aws/whats-new/2026/11/aurora-dsql-plpgsql-support/) functions and procedures arrived, and storage upgrades brought [up to 50% higher write throughput](https://aws.amazon.com/about-aws/whats-new/2026/11/aurora-dsql-higher-write-throughput/) at no additional cost.

For a full list of AWS announcements, be sure to keep an eye on the [What’s New with AWS](https://aws.amazon.com/new/) page.

**Other AWS news**  
 Here are some additional posts and resources that you might find interesting:

[How the BMW Group governs hundreds of agents across thousands of developers](https://aws.amazon.com/blogs/machine-learning/how-the-bmw-group-governs-hundreds-of-agents-across-thousands-of-developers/) – With more than 12,500 developers in R&D, BMW treats governance as deterministic code outside the agent’s reasoning loop, mostly in the CI/CD pipeline, so neither the agent nor its prompts can override it.

[AI coding agents on Amazon EC2 Mac: How Cognition scales Devin for macOS](https://aws.amazon.com/blogs/architecture/ai-coding-agents-on-amazon-ec2-mac-how-cognition-scales-devin-for-macos/) – Cognition starts a fresh macOS VM for each Devin session in under a minute on [Amazon EC2 Mac](https://aws.amazon.com/ec2/instance-types/mac/) hosts across six Regions. The detail worth stealing: sessions are decoupled from hosts, and Cognition reports that about 90% release their VM when idle and resume from a snapshot in seconds.

[How Klaviyo processes 3 billion daily events at scale with Amazon MSK Express](https://aws.amazon.com/blogs/big-data/how-klaviyo-processes-3-billion-daily-events-at-scale-with-amazon-msk-express/) – Timely reading for Black Friday week. Klaviyo moved from RabbitMQ to [Amazon MSK](https://aws.amazon.com/msk/) Express brokers to absorb roughly 7 times normal event volume during Black Friday and Cyber Monday. Running one set of processors across three priority topics, instead of separate infrastructure per level, cut costs by roughly 30%, according to the team.

**Upcoming AWS events**  
 Check your calendar and sign up for upcoming AWS events:

[AWS re:Invent](https://aws.amazon.com/events/reinvent/) – It’s next week: join the community in Las Vegas from November 30 to December 4, or register for the free livestream to follow the keynotes and selected sessions remotely.

[AWS Community Days](https://aws.amazon.com/events/community-day/) – Find community-led technical talks, workshops, and hands-on learning near you. Check each organizer’s page for current dates and registration details.

Join the [AWS Builder Center](https://builder.aws.com/build/capabilities?trk=f11c83db-08fa-4852-aa10-20185beeaef6&sc_channel=el) to connect with builders, share solutions, and access content that supports your development. Browse [here](https://aws.amazon.com/events/) for upcoming AWS-led in-person and virtual events and developer-focused events.

That’s all for this week. Check back next Monday for another Weekly Roundup!

– Daniel Abib

*This post is part of our Weekly Roundup series. Check back each week for a quick roundup of interesting news and announcements from AWS!*
