---
title: "MemRSI: Learning Self-Improving Memory Agents via Recursive Policy-Harness Evolution"
article: "memrsi-learning-self-improving-memory-agents-via-recursive-policy-harness-evolut-156f2905.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2611.36706"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:07:06+00:00"
---

# Summary: MemRSI: Learning Self-Improving Memory Agents via Recursive Policy-Harness Evolution

## Summary
*MemRSI* introduces a framework for self-improving memory agents by recursively evolving the policy and its guiding harness. The framework builds a multimodal Memory Environment, initializes the manager using SFT and State-Conditioned GRPO (SC-GRPO), and then employs Recursive Policy–Harness Evolution where the manager diagnoses its own failures to revise the harness. On three main multimodal long-term conversational memory benchmarks, *MemRSI* achieved an average judge score increase of 8.6 points over the strongest controlled baseline, and the evolved 9B policy generalized to seven unseen settings.

## Key points
- **Framework:** *MemRSI* utilizes Recursive Policy–Harness Evolution to allow the memory manager to guide its own learning process.
- **Memory Environment:** It is multimodal and structured, featuring a Memory Bank, validated operations, source evidence access, and outcome feedback.
- **Initialization:** The memory manager is initialized via Memory Policy Learning using Supervised Fine-Tuning (SFT) and State-Conditioned GRPO (SC-GRPO).
- **Evolution Mechanism:** The manager diagnoses its experience, proposes a harness revision, and only keeps the revision if further learning under the new harness improves memory utility.
- **Performance (Benchmarks):** Achieved an average judge score improvement of 8.6 points over the strongest baseline across three main multimodal long-term conversational memory benchmarks.
- **Generalization:** The evolved 9B policy successfully generalized to seven additional evaluation settings without requiring further adaptation.
- **Scalability:** Benefits were demonstrated across memory managers of 4B, 9B, and 27B parameters.
- **Model Compatibility:** The improvements extend to diverse answer models, including proprietary LLMs like GPT and Claude.

## Why it matters
Software engineers and data practitioners working on long-horizon conversational agents should care because *MemRSI* provides a mechanism to overcome the limitations of fixed learning harnesses, allowing agents to adapt their memory management strategy as they improve.
