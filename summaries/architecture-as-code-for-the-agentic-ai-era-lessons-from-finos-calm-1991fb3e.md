---
title: "Architecture as Code for the Agentic AI Era: Lessons from FINOS CALM"
article: "architecture-as-code-for-the-agentic-ai-era-lessons-from-finos-calm-1991fb3e.md"
source: "InfoQ"
url: "https://www.infoq.com/articles/architecture-as-code-finos-calm/?utm_campaign=infoq_content&utm_source=infoq&utm_medium=feed&utm_term=global"
model: "Gemma-4-E4B"
generated_at: "2026-12-15T10:31:24+00:00"
---

# Summary: Architecture as Code for the Agentic AI Era: Lessons from FINOS CALM

## Summary
Architecture as Code (AaC) addresses the problem of hand-drawn architecture diagrams quickly becoming outdated and unreliable, especially in the context of AI coding agents. The FINOS Common Architecture Language Model (CALM) formalizes architecture into versioned, machine-verifiable JSON documents, utilizing JSON Schema and Spectral linting. This approach allows for automated validation of system boundaries and security controls, ensuring consistency across local Git workflows and central registries. The outcome is that AI agents are grounded in a reliable architectural map, catching configuration violations before human reviewers even see the pull request.

## Key points
- CALM uses JSON Schema and Spectral linting to convert software architectures, patterns, and security controls into machine-verifiable code.
- CALM models five core elements: **nodes** (services, databases, etc.), **relationships** (connections), **flows** (business transitions), **controls** (compliance requirements), and **metadata/ADRs**.
- Governance scales by separating the core **Meta-Schema** from reusable **Patterns** (constraints) and concrete **Architectures** (system descriptions).
- The `calm validate` CLI tool enforces adherence to both the core CALM schema and organizational Pattern/Spectral rules in CI/CD.
- CALM complements tools like Backstage and Structurizr by adding JSON Schema pattern inheritance and machine-enforced control validation.
- In agentic workflows, CALM provides context in a fraction of the tokens needed to scan raw source code.
- A concrete example showed an AI agent omitting a required `controls` block, which `calm validate` immediately flagged via JSON Schema failure.

## Why it matters
Software engineers and data practitioners working in regulated environments should care because CALM provides the necessary guardrails to ensure that AI-generated code adheres to enterprise architectural standards automatically. This drastically reduces the cognitive load and risk associated with auditing complex, rapidly evolving systems.
