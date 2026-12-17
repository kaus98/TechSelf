---
title: "More agents, fewer blind spots: Inside GitHub Copilot code review"
article: "more-agents-fewer-blind-spots-inside-github-copilot-code-review-626298ec.md"
source: "GitHub Blog (Engineering)"
url: "https://blog.github.com/ai-and-ml/github-copilot/more-agents-fewer-blind-spots-inside-github-copilot-code-review/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:53:37+00:00"
---

# Summary: More agents, fewer blind spots: Inside GitHub Copilot code review

## Summary
GitHub Copilot code review enhances bug detection by employing multiple, independent AI reviewers, which significantly increases the probability of finding a bug while managing noise. By combining findings using voting or agentic aggregation, the system achieves high-quality reviews across different tiers. The Max tier, utilizing a mix of four GPT-6.1 Sol, two Claude Opus 5.5, and two GPT-6 Astra reviewers with agentic aggregation, achieved the highest recall (67%) and F1 score (69%) in online experiments.

## Key points
- Independent reviewers are used to increase the probability of finding a bug; for $n$ reviewers with probability $p$, the chance of finding a bug is $1 - (1 - p)^n$.
- Combining reviewers can be done via **voting** (fast, cost-effective) or **agentic aggregation** (slower, more expensive, higher quality).
- **Voting** suppresses findings below a set threshold, controlling noise and balancing precision/recall.
- **Mixed-model reviews** (e.g., GPT-6.1 Sol + Claude Opus 5.5) outperform single-model runs, achieving a 4.9 percentage point gain in critical bug catch rate at a \$3 budget.
- **Lite Tier:** 4× GPT-5.6 Luna reviewers + voting.
- **Balanced Tier:** 3× GPT-6.1 Sol reviewers + agentic aggregation by GPT-6 Astra.
- **Max Tier:** 4× GPT-6.1 Sol, 2× Claude Opus 5.5, 2× GPT-6 Astra reviewers + agentic aggregation by GPT-6.1 Sol.
- Online results showed Max tier achieved 67% recall and 69% F1 score, with a median cost of \$7.90 and 12 minutes.

## Why it matters
Software engineers and data practitioners should care because these tiered options allow them to select the optimal balance between review quality (finding critical bugs) and cost/latency for their specific pull requests.
