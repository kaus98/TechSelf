---
title: "Managing context in long-run agentic applications"
article: "managing-context-in-long-run-agentic-applications-faf455bb.md"
source: "Slack Engineering"
url: "https://slack.engineering/managing-context-in-long-run-agentic-applications/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:49:18+00:00"
---

# Summary: Managing context in long-run agentic applications

## Summary
Complex, long-running agentic applications require careful context management to maintain coherent reasoning across many interactions. The system utilizes three complementary context channels—the Director’s Journal, Critic’s Review, and Critic’s Timeline—to balance continuity and creativity. These mechanisms allow agents to maintain a tailored view of the investigation state, preventing context window overload and ensuring alignment. The outcome is a robust investigation process where findings are scored for credibility, enabling informed decision-making.

## Key points
- Agent frameworks manage stateless LLM APIs by accumulating message history, but complex investigations require specialized context handling.
- Three context channels are used: Director’s Journal (structured working memory), Critic’s Review (annotated findings with credibility scores), and Critic’s Timeline (consolidated chronological findings).
- The Director's Journal supports six entry types: decision, observation, finding, question, action, and hypothesis.
- Agents receive the current content of the Director’s Journal in their prompt, guided by system prompts explaining its purpose.
- The Critic assesses Experts' findings using four tools: `get_tool_call`, `get_tool_result`, `get_toolset_info`, and `list_toolsets`.
- The Critic assigns a five-level credibility score (0.0-1.0) to findings, ranging from "Misguided" to "Trustworthy."
- Over 170,000 reviewed findings showed that slightly over a quarter did not meet the plausibility threshold (score $\ge 0.5$).

## Why it matters
Software engineers and data practitioners building multi-agent systems should care because these techniques provide a blueprint for designing long-term memory and state management that prevents context degradation and ensures high-quality, coherent reasoning.
