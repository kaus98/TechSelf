---
title: "Solving the Identity Crisis for AI Agents"
article: "solving-the-identity-crisis-for-ai-agents-d21c78f4.md"
source: "Uber Engineering"
url: "https://www.uber.com/blog/solving-the-agent-identity-crisis/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:17:48+00:00"
---

# Summary: Solving the Identity Crisis for AI Agents

## Summary
Uber addressed the identity crisis in its rapidly expanding AI agent ecosystem by implementing a robust, verifiable cryptographic identity model. This system solves two core problems: current models fail to describe agency, and original provenance is lost across agent hops. The architecture uses a combination of the Agent Registry, STS, and AI Agent Mesh to mint short-lived, context-rich JWTs, ensuring end-to-end traceability for every action. This results in complete auditability, allowing systems to know precisely "who did what, when and why" throughout complex agentic workflows.

## Key points
- **Problem 1:** Current identity models don't describe agency, failing to capture that agents act on behalf of others.
- **Problem 2:** Execution context (originating user, intermediate agents) is dropped across agent hops, leading to incomplete audits.
- **Architecture Components:** Agent Registry (source of truth), AI Agent Mesh (data plane), STS (dynamic trust broker), MCP Gateway (policy enforcement point), and AI Gateway (model integration).
- **Identity Provisioning:** Agents fetch a cryptographically signed workload SVID from SPIRE, then request a JWT from STS, which verifies authorization via the Agent Registry.
- **Token Characteristics:** Tokens are single-hop, short-lived (minutes), and embed the fully attested actor chain.
- **Contextual Attribution:** STS embeds the entire lineage (e.g., engineer $\rightarrow$ Oncall Agent $\rightarrow$ Investigation Agent) into the JWT.
- **Deployment:** Agents can be built via Python SDK (orchestration-framework agnostic) or No-code UI, deploying on Kubernetes.

## Why it matters
Software engineers and data practitioners building complex, multi-agent systems must care because this architecture provides the necessary foundation for reliable auditing, fine-grained security enforcement, and executive trust in AI-driven workflows.
