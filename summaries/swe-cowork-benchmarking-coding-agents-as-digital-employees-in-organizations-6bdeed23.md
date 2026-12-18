---
title: "SWE-CoWork: Benchmarking Coding Agents as Digital Employees in Organizations"
article: "swe-cowork-benchmarking-coding-agents-as-digital-employees-in-organizations-6bdeed23.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2611.20218"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:19:19+00:00"
---

# Summary: SWE-CoWork: Benchmarking Coding Agents as Digital Employees in Organizations

## Summary
SWE-CoWork is a benchmark featuring 101 development assignments across 101 real repositories, 11 languages, and 12 application domains, simulating a collaborative engineering organization with 26 digital colleagues. Evaluations on eleven models show that while leading agents like Claude-Opus-5.5 and GPT-6 Astra pass 63% of fail-to-pass (F2P) tests, they complete less than 8% of the total assignments. The study reveals that providing complete requirements upfront boosts F2P by about 16 percentage points for some models, but this does not improve overall task completion, indicating persistent tracking is the core challenge.

## Key points
- The benchmark comprises 101 assignments across 101 real repositories, 11 programming languages, and 12 application domains.
- Each assignment involves interaction with 26 digital colleagues possessing distinct responsibilities and bounded knowledge.
- Leading models (Claude-Opus-5.5 and GPT-6 Astra) achieve $\sim$63% F2P test pass rate but complete $<8\%$ of assignments.
- Providing complete requirements upfront improves pooled F2P by $\sim$16 percentage points for Seed Evolving and GPT-6 Astra.
- Requirement-level analysis shows failures occur throughout the process: unraised cards, unfollowed deferred questions, and 31% of reported requirements failing tests.
- Claude-Opus-5.5 directs 93% of first questions to accountable owners but only obtains 64% of colleague-held requirements.
- The benchmark tests four core organizational capabilities: Continuous, Proactive, Efficient, and Persistent.
- The evaluation uses private executable tests (F2P/P2P) and a paired Oracle-Spec condition.

## Why it matters
Software engineers and data practitioners working with LLM coding agents should care because this benchmark quantifies the gap between agents being mere "spec executors" and becoming true "digital software engineers." It highlights that sustained requirement tracking across complex organizational workflows is the key hurdle for reliable autonomous software delivery.
