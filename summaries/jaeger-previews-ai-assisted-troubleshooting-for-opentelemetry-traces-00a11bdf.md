---
title: "Jaeger Previews AI-Assisted Troubleshooting for OpenTelemetry Traces"
article: "jaeger-previews-ai-assisted-troubleshooting-for-opentelemetry-traces-00a11bdf.md"
source: "InfoQ"
url: "https://www.infoq.com/news/2026/12/jaeger-ai-troubleshooting-otel/?utm_campaign=infoq_content&utm_source=infoq&utm_medium=feed&utm_term=global"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:41:49+00:00"
---

# Summary: Jaeger Previews AI-Assisted Troubleshooting for OpenTelemetry Traces

## Summary
Jaeger, the CNCF-graduated distributed tracing project, has previewed AI-assisted troubleshooting capabilities in Jaeger v2.22, aiming to simplify incident investigation in complex production systems. These features include an in-product natural-language assistant ("Ask Jaeger") and native Model Context Protocol (MCP) tools that allow AI agents to interact with trace data. Benchmarking showed that Jaeger's tiered MCP tools solved 30 out of 36 tasks correctly, significantly outperforming a naive approach which averaged 29 times the input tokens. This allows engineers to leverage AI to navigate massive traces by focusing on relevant evidence.

## Key points
- **Jaeger v2.22 Preview:** Features integrated AI-assisted troubleshooting and GenAI observability for OpenTelemetry traces.
- **"Ask Jaeger":** An experimental in-product natural-language assistant with visible tool calls for transparency.
- **Native MCP Integration:** An opt-in endpoint providing nine focused tools for service discovery, error examination, topology mapping, and path identification.
- **Reusable Diagnostic Skills:** Built-in workflows for AI agents, such as error root-cause analysis and N+1 query detection.
- **GenAI-aware Trace Visualization:** Views that incorporate OpenTelemetry's GenAI semantic conventions to show model interactions, token usage, and tool execution within traces.
- **Progressive Disclosure:** A design principle where AI agents retrieve only necessary trace evidence for each step, avoiding sending entire traces to the LLM.
- **Architecture:** Combines MCP, Agent Client Protocol (ACP), and AG-UI on top of OpenTelemetry, supporting any ACP-compatible agent.
- **Benchmarking Result:** Tiered MCP tools solved 30/36 tasks correctly, while the naive design averaged 29x the input tokens.

## Why it matters
Software engineers and data practitioners using Jaeger can now evaluate AI-assisted investigation directly against their existing telemetry data, reducing manual navigation through massive traces. This capability allows organizations to adopt advanced AI observability without being locked into a single commercial vendor's platform.
