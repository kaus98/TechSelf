---
title: "RSI-Exam 1.0: Benchmarking Recursive Self-Improvement through Executable Research"
article: "rsi-exam-1-0-benchmarking-recursive-self-improvement-through-executable-research-a12de802.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2612.12838"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:14:53+00:00"
---

# Summary: RSI-Exam 1.0: Benchmarking Recursive Self-Improvement through Executable Research

## Summary
RSI-Exam 1.0 is a new benchmark comprising 80 research tasks across six domains, designed to evaluate an agent's ability to recursively improve a working method such that the improvement generalizes to unseen inputs. Agents have up to 12 hours to improve a starter method, which is then verified on hidden inputs to measure generalization. Among the 19 evaluated model-harness systems, GPT-6.2 Astra with Codex achieved a mean score of 48.7 out of 100, indicating substantial room for improvement.

## Key points
- RSI-Exam 1.0 contains 80 research tasks across six domains: AI models and systems, robotics and perception, optimization and search, life sciences and chemistry, physical and engineering sciences, and finance, services, and software.
- The tasks consist of 35 public and 45 private problems.
- Agents are given up to 12 hours to improve a working method, followed by execution on hidden inputs by a separate verifier.
- Scores are reported on a scale where the starter is 0, a reference solution is 60, and the ceiling is 100.
- The strongest system evaluated, GPT-6.2 Astra with Codex, achieved a mean score of 48.7.
- Every system showed a score decrease from visible to hidden inputs ranging from 8.1% to 20.4%.
- The strongest system improved a starting point on 55% of tasks when the starter was replaced by the strongest available submission, compared to only 5% for weaker systems.
- Each task undergoes a four-stage review process involving domain experts to ensure quality and robustness against reward hacking.

## Why it matters
Software engineers and data practitioners should care because this benchmark provides a rigorous, generalization-focused evaluation of LLM agents' core research capability, moving beyond simple task completion. It offers a standardized measure of how well an agent can truly *improve* a solution rather than just optimizing for visible metrics.
