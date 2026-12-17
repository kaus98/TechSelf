---
title: "Toward provably private learning from federated data"
article: "toward-provably-private-learning-from-federated-data-b9b18411.md"
source: "Google Research Blog"
url: "https://research.google/blog/toward-provably-private-learning-from-federated-data/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:29:01+00:00"
---

# Summary: Toward provably private learning from federated data

## Summary
A new Federated Learning (FL) system leverages Trusted Execution Environments (TEEs) to provide externally verifiable and auditable privacy guarantees while shifting computation to the server for improved performance. This TEE-based system ensures that only metrics and differentially private model weights are visible to workload operators, moving beyond the need to trust the server operator. For instance, Gboard has adopted this system, resulting in substantially faster compute times compared to previous FL systems.

## Key points
- The new system provides fully verifiable and auditable data anonymization guarantees by running logic in TEEs, which are remotely attestable, confidential, and integral.
- Data upload involves clients encrypting data and publishing an access policy to a public transparency log (Rekor).
- The Key Management System (KMS), built on TEEs using RAFT consensus, only releases decryption keys to matching server-side TEE workloads.
- Training logic is executed in a "root" TEE, which delegates tasks to worker TEEs using Federated Language.
- The system achieves stronger privacy guarantees and improved accuracy, as shown by the privacy-utility curves compared to previous systems.
- Gboard deployment shows training times reduced significantly, moving bottlenecks to the server and allowing dynamic scheduling to mitigate diurnal availability constraints.
- The system supports dynamic sideloading, allowing proprietary logic to run in TEEs while maintaining external verifiability.

## Why it matters
Software engineers and data practitioners should care because this system offers a path toward provably private FL, allowing them to deploy models with strong, externally verifiable privacy assurances without needing to blindly trust the server infrastructure.
