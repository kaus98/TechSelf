---
title: "Designing MCP Gateway Uber's MCP Management Platform"
article: "designing-mcp-gateway-uber-s-mcp-management-platform-1c8a607b.md"
source: "Uber Engineering"
url: "https://www.uber.com/blog/designing-mcp-gateway/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:55:53+00:00"
---

# Summary: Designing MCP Gateway Uber's MCP Management Platform

## Summary
Uber built the MCP Gateway to centralize and standardize how AI agents interact with internal systems, addressing fragmentation caused by ad-hoc integrations. This foundational microservice acts as an orchestration and routing layer, currently hosting over 800 MCP servers and 5000 tools. The Gateway achieves this by using a Control Plane (MCP Registry) and a Data Plane (Proxy Gateway) to manage and execute requests consistently across various protocols (HTTP, gRPC, TChannel). This design provides a scalable, fast, and consistent path for building agentic workflows across Uber.

## Key points
- The MCP Gateway is a foundational microservice acting as the orchestration and routing layer for all MCP interactions at Uber.
- It consists of two main components: the MCP Registry (Control Plane) and the Proxy Gateway (Data Plane).
- **AutoCrawler** is the discovery engine, a Cadence-powered workflow that scans Uber's IDL registry and internal signals.
- For IDL-backed services, AutoCrawler generates/updates MCP servers and tools, translating Protobuf/Thrift schemas into MCP-compatible JSON-RPC 2.0 schemas.
- The Proxy Gateway translates MCP calls into HTTP, gRPC, or TChannel requests and converts responses back to MCP format.
- Security is enforced via tool-level authorization using Uber's Access Control System (Charter policies) and includes out-of-the-box PII redaction.
- The Data Plane refreshes its in-memory state at a fixed cadence, allowing real-time configuration changes without restarts.
- Third-party integrations (e.g., Jira) are supported by the Gateway relaying user tokens and enforcing policies.

## Why it matters
Software engineers and data practitioners building agentic systems at Uber (or in environments with similar microservice complexity) should care because the Gateway provides a standardized, reusable abstraction layer, eliminating the need to reinvent core integration infrastructure.
