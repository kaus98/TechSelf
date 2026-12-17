---
title: "Securing Agentic AI with Docker AI Governance"
article: "securing-agentic-ai-with-docker-ai-governance-4ffd1f83.md"
source: "Docker Blog"
url: "https://www.docker.com/blog/agentic-ai-security-docker-governance/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:12:15+00:00"
---

# Summary: Securing Agentic AI with Docker AI Governance

## Summary
Agentic AI introduces a security challenge by allowing models to execute actions beyond simple responses, creating a "trust gap" regarding necessary access. Docker AI Governance addresses this by implementing controls around the agent's environment, capabilities, and actions through three layers: Sandbox Policies, MCP Tool Governance, and Audit + Visibility. Together, these layers ensure agents operate within defined boundaries, can only use authorized tools, and provide a verifiable record of their activity. This allows organizations to adopt autonomous agents safely without relying solely on the model's behavior for security.

## Key points
- **Sandbox Policies:** Define *where* an agent can operate by providing isolated microVM environments with centralized control over network and filesystem access.
- **MCP Tool Governance:** Defines *what* an agent can do by applying policies (written in Cedar) to external tools accessed via Docker's MCP Gateway.
- **Audit + Visibility:** Provides the ability to see *what happened* by recording structured audit records of policy decisions and session events.
- **Docker Hardened Images (DHI):** Addresses the software supply-chain side by providing minimal, secure container artifacts with signed SBOMs and SLSA Build Level 3 provenance.
- **Enforcement:** Controls are enforced at the infrastructure layer (network proxy/filesystem mount) rather than relying solely on agent instructions.
- **Policy Application:** Sandbox policies can be checked proactively (e.g., `sbx policy check network api.anthropic.com`) before agent execution.
- **MCP Policy Detail:** Policies can explicitly permit actions (e.g., `invokeTool`) based on tool metadata, even requiring confirmation for sensitive calls.
- **Integration:** The three governance layers work with DHI to control runtime authority alongside artifact trust.

## Why it matters
Software engineers and data practitioners should care because these tools allow them to deploy autonomous agents with confidence, knowing their actions are constrained by verifiable policies. Security teams should care because this framework provides the necessary evidence and control to bridge the gap between model capability and organizational authorization.
