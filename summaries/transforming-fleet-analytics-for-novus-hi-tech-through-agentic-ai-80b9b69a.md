---
title: "Transforming fleet analytics for Novus Hi-Tech through agentic AI"
article: "transforming-fleet-analytics-for-novus-hi-tech-through-agentic-ai-80b9b69a.md"
source: "AWS Architecture Blog"
url: "https://aws.amazon.com/blogs/architecture/transforming-fleet-analytics-for-novus-hi-tech-through-agentic-ai/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:30:17+00:00"
---

# Summary: Transforming fleet analytics for Novus Hi-Tech through agentic AI

## Summary
Novus Hi-Tech implemented FleetGPT, an agentic AI solution built on AWS services, to transform fleet analytics from passive dashboards to active, intelligent interventions. This multi-agent system processes massive streams of IoT data to provide natural language querying and automated responses. The outcome achieved a 46 percent reduction in road-behavior violations and a 55 percent drop in drowsiness alerts per 1,000 km.

## Key points
- FleetGPT utilizes a multi-agent system orchestrated by Strands Agents, running on AWS Fargate.
- The system features an "Analyst" layer for natural language querying and an "Intervention engine" for automated responses.
- Data is stored across Amazon Aurora PostgreSQL (structured data), Amazon DynamoDB (high-velocity event stream), and Amazon Bedrock Knowledge Bases (RAG).
- The Text-to-SQL sub-agent uses a plan-and-execute approach, grounded by a YAML schema injected into the prompt.
- The Data Processing sub-agent uses Claude Haiku 3.0 to generate and execute Python code for complex analysis.
- Video evidence retrieval is enabled via natural language queries resolved against DynamoDB's composite sort key.
- Multi-tenancy is enforced by scoping queries to authorized fleet IDs injected at session initialization.
- The Intervention engine uses DynamoDB Streams to push real-time events, initiating two-way AI voice calls to drivers.

## Why it matters
Software engineers and data practitioners should care because this architecture demonstrates a robust, scalable pattern for moving beyond traditional BI dashboards to proactive, conversational AI agents capable of real-time decision-making.
