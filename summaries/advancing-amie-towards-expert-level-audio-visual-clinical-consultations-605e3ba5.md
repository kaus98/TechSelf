---
title: "Advancing AMIE towards expert-level audio-visual clinical consultations"
article: "advancing-amie-towards-expert-level-audio-visual-clinical-consultations-605e3ba5.md"
source: "Google Research Blog"
url: "https://research.google/blog/advancing-amie-towards-expert-level-audio-visual-clinical-consultations/"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T09:58:03+00:00"
---

# Summary: Advancing AMIE towards expert-level audio-visual clinical consultations

## Summary
AMIE has been advanced to AMIE (Video), enabling real-time, expert-level audio-visual clinical consultations by integrating visual and auditory cues with dialogue. In a randomized controlled study across 100 scenarios and 300 live consultations, AMIE (Video) demonstrated expert-level performance, matching or exceeding human PCPs across core competencies. The system utilizes an asynchronous multi-agent architecture to maintain natural conversational flow while performing complex perception and reasoning tasks in real time.

## Key points
- AMIE (Video) conducts synchronous clinical video consultations, perceiving non-verbal cues and guiding physical examinations.
- The architecture features three parallel agents: Talker (low-latency interaction), Planner (continuous reasoning/goal refinement), and Perception (audio/visual cue identification).
- The evaluation study involved 100 scenarios across five body systems (cardiopulmonary, abdominal, HEENT, neurological/psychiatric, musculoskeletal).
- AMIE (Video) matched or exceeded PCPs in diagnostic accuracy, history-taking thoroughness, and management appropriateness.
- AMIE (Video) was rated significantly higher than both PCPs and AMIE (Text) for eliciting physical signs and guiding examinations.
- Patient actors strongly preferred the video experience over text-based chat, rating AMIE (Video) favorably on empathy and rapport.
- Automated evaluation uses a taxonomy of clinical audio-visual competencies, combining single-turn and multi-turn assessments.
- The study compared AMIE (Video), AMIE (Text), and PCP (Video) across clinical and patient preference metrics.

## Why it matters
Software engineers and data practitioners should care because this work provides a robust, expert-level blueprint for building multimodal, real-time clinical AI agents. It demonstrates how decoupling perception, planning, and dialogue into specialized agents can overcome latency constraints in complex medical applications.
