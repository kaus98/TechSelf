---
title: "Deep-Learning the Hardest Go Problem in the World"
article: "deep-learning-the-hardest-go-problem-in-the-world-2f1efe0d.md"
source: "Jane Street Tech Blog"
url: "https://blog.janestreet.com/deep-learning-the-hardest-go-problem-in-the-world/"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:05:46+00:00"
---

# Summary: Deep-Learning the Hardest Go Problem in the World

## Summary
KataGo, a deep-learning Go bot, was trained specifically on the notoriously difficult Igo Hatsuyoron 120 problem, building upon its existing strength comparable to ELF OpenGo. The training involved running self-play games, with approximately 70% starting from positions within Igo Hatsuyoron 120. The outcome shows KataGo has a strong understanding of the problem, confirming human tactics and suggesting new moves that indicate White might win by 2 points, shifting from the tentative human best line's 3-point Black win.

## Key points
- KataGo reached the strength of ELF OpenGo after a 19-day run, requiring roughly a factor of 50 less computation than Facebook AI Research's run.
- The training involved 1 week of self-play on the Igo Hatsuyoron 120 problem using 28 GPUs.
- 70% of self-play games started from positions in Igo Hatsuyoron 120, while 30% were ordinary games for regularization.
- Training utilized the standard self-play process, but games were initiated from the problem positions rather than just the empty board.
- KataGo was not informed of the human-believed best move or evaluation during training.
- The bot confirmed known human tactics and found apparent mistakes/refutations in side variations of the problem.
- KataGo suggested new moves along the main line, leading to a tentative assessment that White wins by 2 points (vs. 3 points for Black in the human line).

## Why it matters
Software engineers and data practitioners should care because this demonstrates a powerful methodology—problem-specific self-play training—that allows AI agents to master highly complex, constructed challenges that generic self-play might overlook.
