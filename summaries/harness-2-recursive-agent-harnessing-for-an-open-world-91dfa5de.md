---
title: "Harness^2: Recursive Agent Harnessing for an Open World"
article: "harness-2-recursive-agent-harnessing-for-an-open-world-91dfa5de.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2610.14224"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T12:03:23+00:00"
---

# Summary: Harness^2: Recursive Agent Harnessing for an Open World

## Summary
Harness2 introduces a plug-and-play, recursive agent harnessing framework designed to overcome challenges in open-world LLM agent deployment, specifically the lack of ground-truth verifiers and task-specific generalization. It employs two levels of recursion: task-level recursion uses a contrastive Propose–Probe–Compose step to refine the current execution harness, while harnessing-level recursion updates a continual improvement harness based on these edits. Across evaluations, a single step consistently improves GLM-5 and Gemini 3.5 Flash, achieving gains up to 11.5 points on WorkBuddy-Bench, 4.5 points on JobBench, and 11.8 percentage points on LAB.

## Key points
*   **Framework:** Harness2 is a plug-and-play, recursive agent harnessing framework for open-world settings.
*   **Task-level Recursion:** Refines the current task's execution harness using a contrastive Propose–Probe–Compose step, enabling edits without ground-truth verifiers.
*   **Harnessing-level Recursion:** Updates a continual improvement harness by extracting experience from task-level edits, aiding future task adaptation.
*   **Task-level Recursion Methods:** Supports parallel and sequential recursion for exploring and composing harness edits.
*   **Components:** The execution harness includes 8 components: system prompt, guardrails, memory, skills, tool guidance, scripts, subagents, and middleware.
*   **Results (Single Step):** Consistent improvement across three benchmarks (WorkBuddy-Bench, JobBench, LAB) for GLM-5 and Gemini 3.5 Flash.
*   **Results (Max Gains):** Up to 11.5 points on WorkBuddy-Bench, 4.5 points on JobBench, and 11.8 percentage points on LAB.
*   **Benefit of Recursion:** Task-level exploration benefits subsequent harnessing, with libraries transferring performance across different benchmarks.

## Why it matters
Software engineers and data practitioners working with LLM agents in dynamic, real-world environments should care because Harness2 provides a robust, self-improving mechanism to ensure agents adapt and perform well across unseen tasks without constant manual tuning.
