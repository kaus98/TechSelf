---
title: "How we used DSPy to turn AI evaluations into better responses in Dash chat"
article: "how-we-used-dspy-to-turn-ai-evaluations-into-better-responses-in-dash-chat-7e6adbbf.md"
source: "Dropbox Tech Blog"
url: "https://dropbox.tech/machine-learning/how-we-turned-ai-evaluations-into-better-responses-in-dash-chat"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:33:49+00:00"
---

# Summary: How we used DSPy to turn AI evaluations into better responses in Dash chat

## Summary
Dropbox used DSPy to transform its AI agent evaluations into a continuous improvement loop for its Dash chat agent. The process involved first calibrating LLM judges against human labels across five dimensions, and then using DSPy algorithms like GEPA and MIPROv2 to optimize the agent's system prompt based on these reliable judges. This resulted in users experiencing significantly fewer incomplete answers and a reduction in overall token usage without sacrificing answer quality.

## Key points
- Agent evaluation assesses multi-step processes beyond final responses, including intent interpretation, context gathering, and tool use.
- Evaluation dimensions include user intent following, semantic relevance, tool calling, instruction following, and context selection.
- Human evaluators scored responses on a 1–5 scale and provided structured reasoning notes and failure codes.
- DSPy was used with optimization algorithms (GEPA and MIPROv2) to automatically propose and test prompt changes for the judges.
- The improved judges were then used to drive the optimization of the chat agent's system prompt.
- The optimization loop involved replaying candidate prompts on historical chats and scoring them with production-aligned evaluators.
- Optimization focused on concrete failure modes such as wrong context selection, incomplete answers, and missed ambiguity.
- The final outcome showed statistically meaningful improvements in semantic relevance and answer quality.

## Why it matters
Software engineers and data practitioners building LLM-powered applications should care because this demonstrates a scalable, automated method for moving beyond manual prompt tuning to achieve reliable, measurable improvements in agent performance.
