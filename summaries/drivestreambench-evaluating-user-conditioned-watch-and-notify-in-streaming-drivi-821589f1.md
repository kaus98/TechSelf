---
title: "DriveStreamBench: Evaluating User-Conditioned Watch-and-Notify in Streaming Driving Video"
article: "drivestreambench-evaluating-user-conditioned-watch-and-notify-in-streaming-drivi-821589f1.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2611.40972"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T18:58:25+00:00"
---

# Summary: DriveStreamBench: Evaluating User-Conditioned Watch-and-Notify in Streaming Driving Video

## Summary
DriveStreamBench is introduced as a new driving and streaming video benchmark designed to evaluate user-conditioned watch-and-notify capabilities in causal driving video streams. It organizes this capability spectrum into four cognitive levels (L1-L4), with L4 being the primary alerting task where models decide when to alert based on a user instruction. Evaluation under a unified streaming protocol shows that while models perform well on foundational tasks, they generally fall short of human calibration on L4, indicating current VLMs are not fully ready for reliable user-conditioned alerting.

## Key points
- **Four Cognitive Levels:** DriveStreamBench spans L1 (recognition), L2 (ego-centric relation understanding), L3 (temporal event comprehension), and L4 (streaming watch-and-notify).
- **L4 Task:** Models observe sequential video frames ($X_i$) and decide at each turn whether to issue an ALERT or NO REPLY based on a user instruction ($Q$).
- **Evaluation Protocol:** A causal streaming protocol is used, and performance is measured by AlertScore@$\tau$, which harmonically averages Hit@$\tau$ and Negative Silence Rate (NSR).
- **Gated Evaluation:** Paired L3/L4 sessions allow for L3-Gated AlertScore@$\tau$, ensuring alerts are grounded in correct temporal understanding.
- **Data Source:** The benchmark draws from nuPlan and web-collected dashcam footage, covering five indomain L4-Core event families and one held-out L4-OOD stress split.
- **System Study:** The evaluation tests diverse VLM families under a unified protocol, revealing that strong L1/L2 performance does not guarantee L3 or L4 success.
- **Baseline:** DriveStream-SFT, a supervised reference baseline, is provided for comparison.

## Why it matters
Software engineers and data practitioners working on autonomous driving perception and VLM deployment should care because this benchmark provides a rigorous, driver-centric evaluation of *online* decision-making, moving beyond simple reactive QA. It helps determine if a model can reliably maintain a watch condition and issue timely, non-false alerts in a real-time driving context.
