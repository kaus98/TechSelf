---
title: "Connect agents to any Oracle database with ADK, MCP, and A2UI"
article: "connect-agents-to-any-oracle-database-with-adk-mcp-and-a2ui-d4fd9bc4.md"
source: "Google Cloud Developers & Practitioners Blog"
url: "https://cloud.google.com/blog/topics/developers-practitioners/connect-agents-to-any-oracle-database-with-adk-mcp-and-a2ui"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:04:56+00:00"
---

# Summary: Connect agents to any Oracle database with ADK, MCP, and A2UI

## Summary
This architecture connects Gemini agents to various Oracle databases—including Autonomous AI Database, Exadata, and self-managed 19c on Compute Engine—using the Agent Development Kit (ADK) and Model Context Protocol (MCP). A single Gemini orchestrator coordinates four subagents across five pluggable MCP backends, allowing agents to query live data in place. This enables business analysts to get faster, interactive answers across mixed Oracle environments without data copying or synchronization lag, while maintaining strict data governance.

## Key points
- The system uses a Gemini orchestrator built with the open-source Agent Development Kit (ADK) coordinating four subagents via the Agent2Agent (A2A) protocol.
- Five Model Context Protocol (MCP) options allow connection to different database transports (e.g., GCP Managed, Custom FastMCP, ORDS HTTPS).
- The Data execution layer queries live data on Oracle AI Database@Google Cloud and 19c on Compute Engine VM instances.
- Subagents include an A2A bridge, MCP Data executor (for reads/writes), Custom visualization, and Live web grounding.
- Interactive UIs are rendered using A2UI (for rich dashboards like KPI ribbons and Vega-Lite charts) and MCP Apps (for embedded, sandboxed workflows).
- Connection flexibility is achieved via a YAML router (`config/database_config.yaml`) that maps schemas to specific MCP backends.
- Data governance is enforced by running queries under least-privilege roles and implementing human approval hooks before writes.

## Why it matters
Software engineers and data practitioners working with complex, multi-database Oracle environments should care because this architecture eliminates the need for constant data ETL and rebuilding access rules. It allows teams to deliver immediate, governed AI insights directly within a familiar chat interface.
