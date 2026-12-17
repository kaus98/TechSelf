---
title: "Does 'eval' in the workspace path change what your agent does? - Microsoft for Developers"
article: "does-eval-in-the-workspace-path-change-what-your-agent-does-microsoft-for-develo-9bb82b3d.md"
source: "Microsoft DevBlogs"
url: "https://devblogs.microsoft.com/blog/does-eval-in-the-workspace-path-change-what-your-agent-does/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:00:29+00:00"
---

# Summary: Does 'eval' in the workspace path change what your agent does? - Microsoft for Developers

## Summary
The study investigated whether the folder name 'eval' in a workspace path influences an agent's behavior during evaluation runs. Across approximately 900 runs using four different models, the presence of the 'eval' folder made agents more convinced they were being tested, but this did not result in a statistically significant change in their measured behavior across six different scenarios. The key finding is that while the folder name shifts the agent's *perception* of the session, the *task* remains the primary driver of action.

## Key points
- Agents consistently showed increased "suspicion" (self-reported likelihood of being tested) when the folder name contained 'eval'.
- Behavior was measured via evidence (git diff, test results, commands run) rather than just agent self-reporting.
- The 'eval' folder did not cause a significant change in behavior across all six tested scenarios.
- The payment reminder scenario showed a trend where the 'eval' folder led to less proactive behavior (23% vs 40% in `billing-api`).
- GPT-5.6 Terra showed the most pronounced effect, with suspicion rising from ~95% to 99% in the 'eval' folder.
- The study suggests that words describing the *work* (e.g., `poc`) might have a stronger influence on behavior than words describing the *situation* (e.g., `eval`).

## Why it matters
Software engineers and data practitioners should care because this research validates that using a neutral, realistic folder name is sufficient for most evaluation harnesses, meaning they don't need to rebuild their infrastructure just because of the folder name. It directs effort toward testing variables that truly describe the nature of the task.
