---
title: "Does Scaling Toward AGI Depend on What System-1 Lets System-2 Execute?"
article: "does-scaling-toward-agi-depend-on-what-system-1-lets-system-2-execute-2fcd2c72.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2610.39497"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T18:57:28+00:00"
---

# Summary: Does Scaling Toward AGI Depend on What System-1 Lets System-2 Execute?

## Summary
Progress toward AGI has heavily relied on scaling the resource-intensive System-2, but this approach faces diminishing returns due to the cost of interactions. The paper proposes co-designing System-2 with a lightweight System-1, which acts as a predictor to filter candidate interactions before execution. This "conditional interaction" loop was studied across training, test-time reasoning, and agentic use, showing that under ideal conditions, execution compute can decrease by a factor approaching $1/\rho_u$. This suggests that the density of utility-relevant interactions ($\rho_u$) is a key metric for scaling efficiency, rather than just total compute.

## Key points
- The current AGI scaling paradigm focuses on resource-intensive System-2 (reasoning, planning) through increased model size, data, and compute.
- The proposed method is "conditional interaction": System-1 predicts utility, System-2 executes only high-utility interactions, and outcomes update System-1.
- The framework applies to training, test-time reasoning, adaptive decision-making, and agentic tool use.
- Under ideal screening and equal costs, execution compute falls by a factor approaching $1/\rho_u$, where $\rho_u$ is the density of utility-relevant interactions.
- Prediction errors, exploration, and distribution shift reduce the compute savings achieved by the conditional loop.
- The paper bounds selection regret by the predictor error and the utility margin.
- The central hypothesis is that $\rho_u$ is a measurable coordinate of scaling efficiency, making "informative compute" a better descriptor than "total compute."

## Why it matters
Software engineers and data practitioners should care because this framework suggests that optimizing *which* computations are run (informativeness) is as crucial as running *more* computations (quantity) for achieving AGI-level performance.
