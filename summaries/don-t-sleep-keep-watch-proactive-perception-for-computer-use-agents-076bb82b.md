---
title: "Don't Sleep, Keep Watch: Proactive Perception for Computer-Use Agents"
article: "don-t-sleep-keep-watch-proactive-perception-for-computer-use-agents-076bb82b.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2611.28947"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T18:57:52+00:00"
---

# Summary: Don't Sleep, Keep Watch: Proactive Perception for Computer-Use Agents

## Summary
Computer-use agents (CUAs) built on vision-language models often suffer from a perception-action gap due to discrete snapshot observations and VLM inference latency in dynamic environments. NightWatch is a plug-and-play framework that provides continuous, temporally grounded perception by coupling the CUA with a lightweight 0.8B System-1 watcher. Experiments on OSWorld-Verified and DynaCU-Bench show that NightWatch reduces non-reasoning wallclock time by 33% and wasted time by 53% on OSWorld while maintaining or improving task success.

## Key points
- NightWatch is a plug-and-play framework that adds continuous, temporally grounded perception to any CUA without altering its model, prompt, or action space.
- The framework uses NightWatch-0.8B, a lightweight System-1 model, to perform streaming monitoring of the interface state.
- NightWatch intervenes by interrupting reasoning, voiding pending actions, and waking the agent based on estimated interface state changes.
- On OSWorld-Verified (100 tasks), NightWatch reduces non-reasoning wallclock time by 33% and wasted time by 53% compared to vanilla methods.
- On DynaCU-Bench (49 dynamic web tasks), NightWatch raises success from 39.5% to 44.2% when paired with the large VLM agent.
- NightWatch is more efficient than passive baselines like AOI and PUSV, and the 0.8B watcher is faster and more successful than a System-1 decision model over 30× its size.
- The watcher is trained on desktop interaction trajectories and procedurally generated synthetic interfaces without requiring benchmark task data.

## Why it matters
Software engineers and data practitioners working with autonomous agents should care because NightWatch offers a proven, low-cost method to transition agents from reactive to proactive perception, significantly improving efficiency and reliability in dynamic tasks.
