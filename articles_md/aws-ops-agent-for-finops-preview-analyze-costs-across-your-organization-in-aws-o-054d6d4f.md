---
title: "AWS Ops Agent for FinOps (preview): Analyze costs across your organization in AWS Organizations and ask cost questions from AWS Ops Agent"
source: "AWS News Blog"
source_id: "aws-news-blog"
category: "company"
url: "https://aws.amazon.com/blogs/aws/aws-ops-agent-for-finops-preview-analyze-costs-across-your-organization-in-aws-organizations-and-ask-cost-questions-from-aws-ops-agent/"
author: "@DCABib"
published: "2026-12-14"
fetched_at: "2026-12-15T06:03:50+00:00"
tags: []
---

# AWS Ops Agent for FinOps (preview): Analyze costs across your organization in AWS Organizations and ask cost questions from AWS Ops Agent

_Original: https://aws.amazon.com/blogs/aws/aws-ops-agent-for-finops-preview-analyze-costs-across-your-organization-in-aws-organizations-and-ask-cost-questions-from-aws-ops-agent/_

| [![Voiced by Polly](https://a0.awsstatic.com/aws-blog/images/Voiced_by_Amazon_Polly_EN.png)](https://aws.amazon.com/polly/) |
|---|

Today, AWS Ops Agent for FinOps is now available as [AWS Ops Agent for FinOps](https://aws.amazon.com/finops-agent/), part of the AWS Ops Agent family. AWS Ops Agent for FinOps (preview) investigates cost anomalies, answers cost questions, recommends cost optimizations, and runs recurring cost reports for FinOps and finance teams. Since the preview launch in June, users have created more than 15,000 agent spaces and run hundreds of thousands of automated tasks to help their teams scale.

With this update, you can set up one agent for your whole organization in AWS Organizations, ask questions in natural language about your resource-level cost and usage data in AWS Billing and Cost Management Data Hub, and connect the agent to AWS Ops Agent so engineers can check costs without switching tools. If you already use the preview, only the name and branding change. Your agent spaces, automations, context, and memory stay the same.

![AWS Ops Agent for FinOps console overview page](https://d2908q01vomqb2.cloudfront.net/da4b9237bacccdf19c0760cab7aec4a8359010b0/2026/11/24/edited_s1_ops_finops.png)

**What’s new**  
 This release adds four capabilities.

**Organization-wide coverage.** You can now set up one agent that analyzes costs across all accounts in your [AWS Organizations](https://aws.amazon.com/organizations/) organization, from your management account or from a delegated administrator account. The agent gets read-only access to cost and usage data across your member accounts, plus [Amazon CloudWatch](https://aws.amazon.com/cloudwatch/) metrics and [AWS CloudTrail](https://aws.amazon.com/cloudtrail/) activity for investigations. AWS recommends running the agent from a delegated administrator account, so day-to-day FinOps work stays out of your management account.

**Natural language questions on resource-level cost data.** The agent answers questions from a managed dataset in [AWS Billing and Cost Management Data Hub](https://aws.amazon.com/blogs/aws-cloud-financial-management/ask-aws-finops-agent-resource-level-cost-questions-with-aws-billing-and-cost-management-data-hub-preview/) (preview), such as cost by resource, by tag, or by IAM principal. The dataset holds 13 months of hourly, resource-level data in the cost_usage schema, which follows the [AWS Cost and Usage Report](https://aws.amazon.com/aws-cost-management/aws-cost-and-usage-reporting/) 2.0 data dictionary. AWS provisions and refreshes it for you, so the agent doesn’t read your own Cost and Usage Report export. To cover your whole organization, create the dataset from your management account. Provisioning takes up to 24 hours. Then turn on Data Hub when you create an agent space, or later in the settings of an existing agent space. Data Hub doesn’t include data from AWS GovCloud (US) or the AWS China (Beijing and Ningxia) Regions.

![Asking AWS Ops Agent for FinOps about AI spend by IAM principal using Cost and Usage Report data](https://d2908q01vomqb2.cloudfront.net/da4b9237bacccdf19c0760cab7aec4a8359010b0/2026/11/24/edited_s3c_ops_finops.png)

**AWS Ops Agent integration.** Teams using AWS Ops Agent can connect their agent space to an AWS Ops Agent for FinOps agent space and ask cost questions in chat. Engineers working through an incident or a deployment can check the cost of the services they run without switching tools. Answers follow the permissions of the connected FinOps agent space.

**New skills.** New skills include Savings Plans recommendations and Savings Plans purchase analysis.

![Enabling organization-wide access in AWS Ops Agent for FinOps](https://d2908q01vomqb2.cloudfront.net/da4b9237bacccdf19c0760cab7aec4a8359010b0/2026/11/24/s2a_enable_org_access_ops_finops.png)

**What the agent helps with**  
 Once you set up the agent and connect your data sources, your team can use it to support recurring FinOps work.

**Cost anomaly investigation.** The agent integrates with [AWS Cost Anomaly Detection](https://aws.amazon.com/aws-cost-management/aws-cost-anomaly-detection/) and traces each cost change to the account, service, Region, usage type, and resource that caused it. It checks AWS CloudTrail management events to find the IAM principal and the API calls, deployments, or configuration changes behind the charges.

**Cost reporting and analysis.** The agent retrieves data from [AWS Cost Explorer](https://aws.amazon.com/aws-cost-management/aws-cost-explorer/) and your Data Hub dataset to prepare cost reports and month-over-month analysis for engineering and finance leaders. The agent tailors each report to its audience and delivers it on the schedule you choose.

**Optimization opportunities.** The agent surfaces cost optimization opportunities from [AWS Cost Optimization Hub](https://aws.amazon.com/aws-cost-management/cost-optimization-hub/) and [AWS Compute Optimizer](https://aws.amazon.com/compute-optimizer/), and creates Jira tickets in your connected Jira project, naming the team that owns each resource.

**Tagging hygiene and invoice reconciliation.** The agent finds resources that are untagged or tagged inconsistently and recommends how to clean them up. It also explains your AWS invoices, including what’s due, and reconciles them against your Cost Explorer data.

**Built for continuous FinOps work**  
 You assign work once and choose how it runs: as a one-time task, on a recurring schedule, or in response to a Cost Anomaly event. For example, you can tell the agent, “When a cost anomaly over $100 is detected, investigate the root cause and post the findings to the #finops Slack channel.” The agent sends its findings as Jira tickets or as notifications to the Slack channels you choose.

You can review, pause, or delete any automation along with the full history of every task it has run.

You can also upload context files with the information you would give a new member of your FinOps team, such as cost policies, account ownership, and reporting schedules. The agent uses this context to explain cost changes in terms of your teams and applications and to send each finding to the right owner.

**Getting started**  
 You create agent spaces in the AWS Ops Agent for FinOps console. For organization-wide coverage, start in your management account: designate a delegated administrator account and enable AWS Organizations trusted access. Then, from the delegated administrator account, follow the creation wizard to create the agent.

To ask cost questions from AWS Ops Agent, add the FinOps specialist in the AWS Ops Agent console.

![Connecting an AWS Ops Agent agent space to AWS Ops Agent for FinOps](https://d2908q01vomqb2.cloudfront.net/da4b9237bacccdf19c0760cab7aec4a8359010b0/2026/11/24/s4_opsagent_finops_specialist_ops_finops.png)

**Things to know**

- Read-only access: The agent reads billing data, recommendations, metrics, and API activity, but it does not change your applications, infrastructure, or AWS resources. It creates only Jira tickets, Slack notifications, and the reports, context files, and task history stored in the agent.
- Regions: The agent runs in US East (N. Virginia) and analyzes cost and usage across all commercial AWS Regions, except the AWS GovCloud (US) and China Regions.
- AWS Ops Agent connection: One AWS Ops Agent agent space connects to one FinOps agent space in the same AWS account, in US East (N. Virginia).
- Jira tickets: You can review a drafted Jira ticket before the agent creates it when you ask for one interactively. Automations create tickets without per-ticket approval so they can run around the clock, and you control their scope through the instruction you give. The agent keeps track of the tickets it creates, so when the same issue comes up again, it adds it to the existing ticket instead of opening a new one.
- Slack and Jira: Slack notifications are one-way, go to the channels you choose rather than to direct messages, and can include attachments. During the preview, Slack and Jira notifications for FinOps automations are set up in your FinOps agent space, separately from the integrations in AWS Ops Agent.

**Pricing and availability**  
 AWS Ops Agent for FinOps is available in preview in the US East (N. Virginia) Region. You can access AWS Ops Agent for Finops, as a FinOps Specialist within your use of AWS Ops Agent ([Ops Agent pricing](https://aws.amazon.com/ops-agent/pricing/)) or directly via a stand-alone console experience (not charged during preview).

To get started, visit the [AWS Ops Agent for FinOps](https://aws.amazon.com/finops-agent/) page. For Regional availability, visit [AWS Capabilities by Region](https://builder.aws.com/capabilities/?trk=f11c83db-08fa-4852-aa10-20185beeaef6&sc_channel=el). To search documentation and check Regional availability for this feature, try the [AWS MCP Server](https://docs.aws.amazon.com/agent-toolkit/latest/userguide/getting-started-aws-mcp-server.html) and [plugins](https://docs.aws.amazon.com/agent-toolkit/latest/userguide/plugins.html) with your preferred AI tool. Share your feedback on [AWS re:Post](https://repost.aws/tags/TAF-OeSePUTO6-bKAVIv7NqQ/cloud-financial-management) or through your usual AWS Support contacts.

— Daniel Abib
