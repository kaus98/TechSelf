---
title: "Spec2Repo: Benchmarking Coding Agents on Software Generation from Behavioral Specifications"
article: "spec2repo-benchmarking-coding-agents-on-software-generation-from-behavioral-spec-5ba670f6.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2612.13254"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:18:22+00:00"
---

# Summary: Spec2Repo: Benchmarking Coding Agents on Software Generation from Behavioral Specifications

## Summary
Spec2Repo is a new benchmark designed to evaluate coding agents' ability to generate complete software repositories solely from a behavioral specification, without predefined internal design constraints. The benchmark comprises 150 tasks across five languages, utilizing 16,597 test cases grouped into 1,962 capabilities, which are checked via the public API. A large-scale evaluation of six frontier models showed that the best performer (Claude Opus 5 with mini-swe-agent) solved 73.2% of capabilities but only 8.7% of the total tasks. This indicates that models often implement most behaviors but fail due to missed edge cases or incorrect logic at component hand-offs.

## Key points
- **Task Definition:** Agents build software repositories from a natural language behavioral specification and an empty workspace.
- **Evaluation Focus:** Correctness is checked exclusively through the declared public interface, independent of internal design.
- **Dataset Size:** 150 tasks across five languages (Python, TypeScript, Rust, Java, Go).
- **Test Suite:** Contains 16,597 total test cases, grouped into 1,962 capabilities.
- **Metric:** Performance is measured using the Functional Completion Rate (FCR), the fraction of capabilities passing all test cases.
- **Key Finding:** The best model solved 73.2% of capabilities and 8.7% of tasks.
- **Error Analysis:** Failures often occur at component hand-offs, and models stop upon passing their self-written unit tests, even if the code is partially incorrect.

## Why it matters
Software engineers and data practitioners working with autonomous coding agents should care because Spec2Repo provides a rigorous, specification-driven evaluation standard that better reflects real-world "vibe coding" scenarios than benchmarks relying on reference solutions.
