---
title: "AWS Ops Agent for FinOps (preview): Analyze costs across your organization in AWS Organizations and ask cost questions from AWS Ops Agent"
article: "aws-ops-agent-for-finops-preview-analyze-costs-across-your-organization-in-aws-o-054d6d4f.md"
source: "AWS News Blog"
url: "https://aws.amazon.com/blogs/aws/aws-ops-agent-for-finops-preview-analyze-costs-across-your-organization-in-aws-organizations-and-ask-cost-questions-from-aws-ops-agent/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:30:56+00:00"
---

# Summary: AWS Ops Agent for FinOps (preview): Analyze costs across your organization in AWS Organizations and ask cost questions from AWS Ops Agent

## Summary
AWS Ops Agent for FinOps (preview) allows users to analyze costs across their entire AWS Organizations structure, enabling natural language querying of resource-level cost and usage data. Key capabilities include investigating cost anomalies, generating tailored cost reports, and recommending optimizations by integrating with various AWS services. The outcome is a streamlined FinOps workflow where teams can ask cost questions and automate analysis without switching tools.

## Key points
- Supports organization-wide coverage by allowing a single agent setup across all accounts in AWS Organizations.
- Answers natural language questions using a managed dataset in AWS Billing and Cost Management Data Hub, containing 13 months of hourly, resource-level data.
- Integrates with AWS Ops Agent, allowing engineers to check costs directly within their agent interface.
- New skills include Savings Plans recommendations and purchase analysis.
- Supports cost anomaly investigation by tracing changes back to specific accounts, services, Regions, and resources via CloudTrail.
- Surfaces optimization opportunities from AWS Cost Optimization Hub and AWS Compute Optimizer, creating Jira tickets automatically.
- Automations can be configured as one-time tasks, recurring schedules, or triggered by cost anomalies (e.g., over $100).
- The agent operates with read-only access to billing data, metrics, and API activity.

## Why it matters
Software engineers and data practitioners should care because it centralizes cost visibility and automation, allowing them to proactively manage cloud spend and answer complex cost questions using natural language queries within their existing operational tools.
