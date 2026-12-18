---
title: "MobileRUA: An Agent Framework for Household Mobile Manipulation"
article: "mobilerua-an-agent-framework-for-household-mobile-manipulation-7031f9b5.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2612.14377"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T19:08:41+00:00"
---

# Summary: MobileRUA: An Agent Framework for Household Mobile Manipulation

## Summary
MobileRUA is a generalist Robot-Use Agent (RUA) framework designed to handle complex, long-horizon household mobile manipulation tasks by coupling spatial prompts, language priors, and two-tier primitives. It addresses challenges like constrained workspaces, slow inference, and loss of global context by projecting reachability masks and building an online TSDF map. Using GPT-6.2-sol, MobileRUA achieved a 0.5485 mean Q-score and 42.00% success rate on 100 BEHAVIOR-1K tasks, and a 70.5 five-dimension average on 37 RobotAgentBench tasks, outperforming prior generalist models.

## Key points
- **Framework:** MobileRUA is a generalist RUA framework for household mobile manipulation.
- **Core Components:** It couples spatial prompts, offline language priors, and switchable two-tier primitives.
- **Spatial Prompting:** It projects single-arm reachability masks onto the head view for stance and arm choice.
- **Mapping:** It builds a truncated signed distance field (TSDF) map online via SLAM to maintain global spatial perception.
- **Primitives:** It uses goal-level primitives (e.g., cross-room navigation) and motion-level primitives to reduce query frequency.
- **Performance (B1K):** Achieved 0.5485 mean Q-score and 42.00% success rate on 100 BEHAVIOR-1K tasks.
- **Performance (RAB):** Reached a 70.5 five-dimension average on 37 RobotAgentBench tasks.
- **Generalization:** It performs these tasks zero-shot without per-task fine-tuning or routing.

## Why it matters
Software engineers and data practitioners working on embodied AI, robotics, and large language model agents should care because MobileRUA provides a highly effective, generalist architecture that successfully bridges the gap between high-level reasoning and low-level, continuous physical control in complex household environments.
