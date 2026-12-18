---
title: "Benchmarking and Improving Robot Policies under Timing Shifts of Uncontrolled Partners"
article: "benchmarking-and-improving-robot-policies-under-timing-shifts-of-uncontrolled-pa-2ad3d930.md"
source: "Hugging Face Daily & Monthly Papers"
url: "https://arxiv.org/pdf/2612.17541"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T18:53:33+00:00"
---

# Summary: Benchmarking and Improving Robot Policies under Timing Shifts of Uncontrolled Partners

## Summary
The paper introduces CollaParte, a benchmark designed to test how well robot policies trained on demonstrations can adapt when an uncontrolled partner's timing shifts (pausing or changing speed). Current policies like $\pi_{0.5}$ see their success rate drop sharply from 46% to 10% under long pauses, indicating they follow demonstration timing rather than partner timing. The proposed remedies, Fermata, more than double this success rate to between 27% and 34% under long pauses, demonstrating that policies "know what to do, but not when."

## Key points
- **CollaParte Benchmark:** Tests policies by fixing the partner's role and trajectory while varying its timing (pausing or changing speed) across ten tasks.
- **Performance Degradation:** $\pi_{0.5}$ drops from 46.4% success (Original timing) to 9.8% (8–16s pause).
- **Oracle Gate Recovery:** Using an oracle gate (which reads privileged state) restores $\pi_{0.5}$ success back to 46.4%, showing the policy understands the required action.
- **Cause of Failure:** The failure is traced to *action leakage* in action chunking, where the predicted action chunk already contains the departure that follows the wait.
- **Fermata Remedies:** Three solutions address action leakage:
    - **Fermata-hold:** Replaces the leaked departure in training targets with the held pose.
    - **Fermata-mask:** Removes the departure from the training loss.
    - **Fermata-gate:** Uses a learned binary gate to hold the ego at test time.
- **Fermata Results:** All three remedies more than double success under long pauses, with Fermata-gate performing the best.
- **Physical Validation:** On a physical robot, Fermata-hold raises success under an 8s pause from 22% to 50%.

## Why it matters
Software engineers and data practitioners working on robot control, reinforcement learning, or imitation learning should care because CollaParte provides a rigorous, controlled testbed for evaluating timing generalization, and Fermata offers practical, simple solutions to mitigate common action leakage issues.
