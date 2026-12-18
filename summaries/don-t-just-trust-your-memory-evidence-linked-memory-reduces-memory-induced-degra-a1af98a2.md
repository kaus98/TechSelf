---
title: "Don't Just Trust Your Memory: Evidence-Linked Memory Reduces Memory-Induced Degradation in LLM Agents"
article: "don-t-just-trust-your-memory-evidence-linked-memory-reduces-memory-induced-degra-a1af98a2.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2611.14320"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T18:57:40+00:00"
---

# Summary: Don't Just Trust Your Memory: Evidence-Linked Memory Reduces Memory-Induced Degradation in LLM Agents

## Summary
WikiTrace is an evidence-linked memory system designed to allow LLM agents to verify every lesson against its original execution trajectory, mitigating memory-induced degradation. It structures memory into three linked layers: concise *insights*, a summarizing *compilation*, and the *raw trajectory*. Validation across five agentic benchmarks showed WikiTrace consistently outperforms existing methods, improving average performance by 10.7 points over the no-memory baseline and reducing degradation (Regression) from 6.5% to 4.5%. This demonstrates that linking lessons to their evidence allows agents to correct erroneous guidance during task execution.

## Key points
- **WikiTrace Structure:** Stores lessons as concise *insights* linked to a *compilation* (summary of success/failure) and further linked to the *raw trajectory*.
- **Access Mechanism:** On a new task, the agent starts from all insights and descends through links using terminal tools when details are missing, conflicts arise, or the source task failed.
- **Memory-Induced Degradation:** This is the rate at which memory turns successes into failures, which existing methods often exhibit comparably or worse than no memory.
- **Failure Analysis:** In 52% of cases where an agent fails with memory but succeeds without, the failure traces back to a followed memory item.
- **Performance Gains:** WikiTrace improves average performance by 10.7 points over the no-memory baseline and 3.2 points over a baseline using only insights.
- **Degradation Reduction:** WikiTrace reduces memory-induced degradation (Regression) from 6.5% to 4.5%.
- **Application:** Validated on five agentic benchmarks spanning simulated text worlds and tool-use environments.

## Why it matters
Software engineers and data practitioners working with LLM agents should care because WikiTrace provides a robust mechanism to ensure that experience reuse actually improves performance rather than degrading it. It offers a concrete architectural pattern for building reliable, verifiable memory systems.
