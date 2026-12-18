---
title: "SWE-Trail: History-Guided Trajectory Collection for Coding Agent Training"
article: "swe-trail-history-guided-trajectory-collection-for-coding-agent-training-5ea323eb.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2611.02074"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:19:31+00:00"
---

# Summary: SWE-Trail: History-Guided Trajectory Collection for Coding Agent Training

## Summary
SWE-Trail is a trajectory collector designed to guide subsequent collection efforts using the history of earlier trajectories, without exposing this history to the coding agent's context during generation. The method identifies useful states based on history and then uses the agent to propose candidates, which SWE-Trail validates before selection. For a 124B student trained on SWE-Trail trajectories, mean resolution improved by 2.33 and 1.60 percentage points on SWE-bench Multilingual and Pro, respectively, demonstrating the value of history-guided collection over independent sampling.

## Key points
- SWE-Trail uses earlier trajectories (history) to guide *where* collection effort is spent, while the coding agent decides *what* to generate from its ordinary context.
- During rollout, SWE-Trail identifies useful states and uses history to determine which states need more collection effort.
- The agent proposes candidate next actions from its ordinary context, and SWE-Trail briefly executes them from the same checkpoint to decide the best route.
- On SWE-bench Multilingual, SWE-Trail (H5) improved mean resolution by 2.33 points over independent sampling (SeedBank).
- On SWE-bench Pro, SWE-Trail (H5) improved mean resolution by 1.60 points over independent sampling (SeedBank).
- The control setting (H0, no history) improved resolution by only 0.11 points on Multilingual, showing collection success alone is insufficient.
- The gain generalizes across models, improving Qwen3-14B-Base by 3.11 and 2.42 points on Multilingual and Pro, respectively.
- Analysis shows that independent sampling suffers from diminishing coverage gains and redundancy, but history provides "allocation signals" at decision points.

## Why it matters
Software engineers and data practitioners training coding agents should care because SWE-Trail provides a superior, context-aware method for collecting high-quality training data, leading to significant downstream performance gains without introducing train-test mismatch.
