---
title: "Elastic Security brings agentic security operations to air-gapped SOCs"
article: "elastic-security-brings-agentic-security-operations-to-air-gapped-socs-9a0b0fbb.md"
source: "Elastic Blog"
url: "https://www.elastic.co/blog/elastic-security-alertzero-nvidia-nemotron-3-ultra"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:02:49+00:00"
---

# Summary: Elastic Security brings agentic security operations to air-gapped SOCs

## Summary
Elastic validated a reference architecture allowing AlertZero, the agentic layer of Elastic Security, to run entirely on-premises, keeping security data and model inference within the organization. This architecture utilizes NVIDIA Nemotron 3 Ultra, which offers 5x faster inference and up to 30% lower cost compared to other models. The validation covered 69 scenarios across various SOC functions, demonstrating that the system operates within an isolated deployment while allowing analysts to approve key actions.

## Key points
- The architecture runs AlertZero on-premises, keeping data and model inference in-house.
- NVIDIA Nemotron 3 Ultra is the open model powering the agentic layer, served via NVIDIA NIM microservices.
- The system integrates Elastic Security's data, investigation tools, and workflows without external model service dependency.
- Validation spanned 69 scenarios across 6 Workers within 4 Watches (Detection, Forensics, Hunt, Triage).
- The Triage Watch correctly identified all 260 benign alerts in its test set as false positives.
- The Detection Watch's Rule Tuning Worker proposed exceptions for 13 noisy rules, with 12 reducing noise in preview.
- The Forensics Watch exercised three controlled endpoint cases, keeping response actions behind analyst approval.
- The tested configuration uses one NVIDIA HGX B200 server with eight NVIDIA Blackwell GPUs.

## Why it matters
Security teams, especially those in air-gapped environments, should care because this architecture enables advanced, agentic security operations while maintaining strict data sovereignty and privacy. It provides a proven design for running powerful AI models locally alongside existing security tools.
