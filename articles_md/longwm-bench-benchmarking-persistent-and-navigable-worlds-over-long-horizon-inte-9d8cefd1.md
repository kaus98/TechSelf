---
title: "LongWM-Bench: Benchmarking Persistent and Navigable Worlds over Long-Horizon Interaction"
source: "Hugging Face Daily & Monthly Papers"
source_id: "huggingface-papers"
category: "paper"
url: "https://arxiv.org/pdf/2611.36088"
author: ""
published: "2026"
fetched_at: "2026-12-17T10:29:56+00:00"
tags: []
---

# LongWM-Bench: Benchmarking Persistent and Navigable Worlds over Long-Horizon Interaction

_Original: https://arxiv.org/pdf/2611.36088_

Jiaming Wang1,∗ Yufei Chen1,∗ Jiangtao Wu1,∗ Zhiqi Bai2 Ziming Pan1

Yanghai Wang1 Fangqi Zhu4 Chengting Yu2 Liangyu Yuan2 Qinghe Wang2

Jiaxin Xie2 Wenbo Su2 Zhaoxiang Zhang3 Jiaheng Liu1,†

1 NJU 2 Alibaba ATH 3 CASIA 4 HKUST

jiaming\_wang@smail.nju.edu.cn liujiaheng@nju.edu.cn

§ https://github.com/NJU-LINK/LongWM-Bench

## Abstract

Short-term visual quality and action following offer limited evidence of whether an interactive world model remains reliable during extended use. We introduce LongWM-Bench, a benchmark of 300

![Figure 1](assets/longwm-bench-benchmarking-persistent-and-navigable-worlds-over-long-horizon-inte-9d8cefd1/figure-01.png)

***Figure 1.** Overview of LongWM-Bench.*

† Corresponding Author ∗Equal contribution

## Contents

1 **Introduction . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .**

## 2 Related Work

**. . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .**

3 **LongWM-Bench . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .**

3.1 Dataset Construction . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

3.2 Data Statistics . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

3.3 Evaluation Metrics . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

Perceptual Quality. . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

Temporal Consistency. . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

Revisit Memory. . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

Physical & Causal Validity. . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

Action Controllability. . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

4 **Experiments . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .**

4.1 Experimental Setup . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

4.2 Main Results . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

4.3 Further Analysis . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

Agreement between automatic and human evaluation. . . . . . . . . . . . . . . . . . . . . . .

Agreement between checklist judges and human rankings. . . . . . . . . . . . . . . . . . . .

Action-Type Analysis. . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

Long-Horizon Performance. . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

Metric Complementarity and Ranking Robustness. . . . . . . . . . . . . . . . . . . . . . . . .

Audio Evaluation Results. . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

4.4 Discussion of Error Patterns . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

## 5 Conclusion

**. . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .**

**References . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .**

## Appendices

A**Human Annotation Protocol . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .**

## B Revisit-Memory Suite Analysis

**. . . . . . . . . . . . . . . . . . . . . . . . . . . . .**

## C Further Analysis

**. . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .**

D**Inference Protocols and Model Configurations . . . . . . . . . . . . . . . . . . . .**

E**Audio Evaluation . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .**

F**Agreement with Human Model Rankings . . . . . . . . . . . . . . . . . . . . . . . .**

G**Qualitative Case Studies . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .**

H**Real-World Video References . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .**

I**Prompts . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .**

## 1 Introduction

Interactive world models are moving beyond video generation toward environments that users and agents can continuously explore and interact with (Valevski et al., 2025; Zhang et al., 2025; Mao et al., 2025). Systems such as HappyOyster already support real-time exploration and interaction within generated worlds (HappyOyster, 2026). Yet sustaining interaction does not by itself ensure that the generated world remains reliable over time (Wang et al., 2026; Zhang et al., 2026a; Bai et al., 2026). A sequence of movements and turns may appear correct locally, while scene layouts gradually drift, object states change unexpectedly, or traces of earlier actions disappear upon return. When generated observations guide subsequent actions, evaluation must consider whether the world remains coherent throughout interaction, beyond the quality of individual frames and immediate responses to actions.

Recent benchmarks have expanded interactive world-model evaluation beyond visual quality to multi-turn control, scene consistency, physics, and memory (Xu et al., 2026b; Fang et al., 2026). WBench evaluates a broad range of interactive-generation capabilities (Ying et al., 2026), while WorldRoamBench examines action, vision, physics, and memory over 10–60-second interactions (Xu et al., 2026a). These efforts provide an important foundation, but evaluations at such horizons cannot determine whether reliability persists as interaction extends from tens of seconds to several minutes. For sustained control, the question is whether correct responses can be maintained under long sequences of combined and changing actions. For revisit memory, the question is whether previously established appearance, spatial structure, and state information survive prolonged absence and repeated returns. More generally, long-horizon evaluation should test whether later observations and interactions remain grounded in the world established earlier, rather than merely whether generation can continue for longer.

We introduce **LongWM-Bench**, a benchmark for long-horizon navigability comprising 300 tasks with 60–180-second rollouts. The benchmark targets two complementary challenges of prolonged interaction. **Complex control** tests whether models remain responsive under combined actions, direction reversals, and repeated changes in control. **Revisit memory** tests whether previously observed scenes remain visually consistent after extended periods out of view and repeated returns. Together, the two suites assess sustained controllability and visual persistence during prolonged interaction.

Figure 1 provides an overview of our evaluation framework. LongWM-Bench evaluates interactive world models along five complementary capability dimensions: **Action Controllability**, **Perceptual Quality**, **Physical & Causal Validity**, **Temporal Consistency**, and **Revisit Memory**. We combine visual and motion measurements, revisit-based comparisons, and event-level checks to assess these capabilities throughout each rollout. Importantly, consistency does not require the world to remain static: action-induced changes should persist unless later events justify otherwise, while ongoing processes should continue to evolve coherently. This enables us to diagnose a central failure mode of current interactive world models: a model may respond correctly to individual actions while gradually drifting away from the world established earlier. Our evaluation therefore examines not only whether local responses are correct, but also whether later states remain consistent with prior observations, actions, and their consequences.

Our contributions are threefold:

- **LongWM-Bench.** We introduce a benchmark for long-horizon navigability with 300 tasks and 60–180- second rollouts. It targets two complementary challenges—sustained control and world persistence— through complex action sequences, delayed revisits, and repeated revisits.

- **Diagnostic evaluation.** We develop a multidimensional evaluation framework that combines automatic visual and motion measurements, revisit-based comparisons, and MLLM-based event-level judgments. It evaluates five complementary capabilities—action controllability, perceptual quality, physical and causal validity, temporal consistency, and revisit memory— using observable evidence accumulated throughout each rollout.

- **Long-horizon analysis.** We evaluate 12 interactive world models and analyze their capabilities during extended interaction. The results reveal distinct weaknesses in camera control, revisit retention, physical and causal validity, and ongoing scene evolution, showing why these capabilities should be evaluated together.

***Table 1.** Comparison of LongWM-Bench with representative world model benchmarks. Revisit denotes the number of revisit categories and unique trajectories; Turns is the average number of interaction turns per instance, and Duration is measured in seconds. Capabilities include A (action control), S (single revisit), M (multiple revisits),*

P (physics), and E (ongoing evolution). Audio indicates audio support, and a lock marks unavailable information for non-open-source benchmarks.

**Benchmark** **Revisit Instances Domains Turns Duration Audio** **Capabilities** ✗ WorldScore (Duan et al., 2025) – 3,000 15 1.3 2–10 AE ✗ WorldMark (Xu et al., 2026b) 2 / 6 500 3 1.7 20/40/60 AS ✗ ∼5 iWorld-Bench (Fang et al., 2026) 1 / 8 4,900 2 1.0 AS ✗ WBench (Ying et al., 2026) 2 / 23 289 6 3.7 10–45 AS P ✗ WorldOlympiad (Zhao et al., 2026) – 1,000 3 3.2 2–60 AP E ✗ WorldRoamBench (Xu et al., 2026a) 10–60 AS P ✓ 6 / **150** **LongWM-Bench** **300** 9 **40.8** **60–180** AS MP E

## 2 Related Work

**Interactive World Models** Interactive world models extend video generation into environments that respond to actions. Genie learns latent controls from videos without action labels (Bruce et al., 2024), while GameNGen demonstrates diffusion-based real-time game simulation (Valevski et al., 2025). Matrix- Game 2.0 and Hunyuan-GameCraft advance continuous interaction through keyboard and mouse control, history conditioning, and efficient inference (He et al., 2025; Li et al., 2025). Genie 3 and LingBot-World support minute-scale interaction across diverse scenes (Team et al., 2026b), while SANA-WM improves efficiency with hybrid linear attention and dual-branch camera control (Zhu et al., 2026). HappyOyster broadens user intervention through its Wandering and Directing modes, supporting exploration and real-time editing of characters, cameras, and scenes (HappyOyster, 2026). Echo-WM unifies discrete commands and continuous poses as relative 6-DoF trajectories, enabling first- and third-person navigation with joint audio–video generation (Zhang et al., 2026b). These advances improve efficiency, control, and interaction length, but do not by themselves establish whether the generated world remains consistent.

**World Model Evaluation** Table 1 compares LongWM-Bench with representative world-model evaluation benchmarks. Early video-generation benchmarks such as VBench and EvalCrafter focus on visual quality, motion, temporal consistency, and text alignment (Huang et al., 2024; Liu et al., 2024; Wu et al., 2025; Wen et al., 2026), while VBench-2.0 further introduces physical and commonsense evaluation (Zheng et al., 2025). Recent benchmarks increasingly target interactive settings: WorldScore evaluates controllability, quality, and dynamics under specified camera trajectories; WorldMark and iWorld-Bench examine action responses, view consistency, control, and memory (Xu et al., 2026b; Fang et al., 2026); and WBench and WorldRoamBench extend evaluation to multi-turn interaction, physics, and memory (Ying et al., 2026; Xu et al., 2026a). PlayWorld further introduces an agent that adapts actions to visual feedback (Ding et al., 2026). Together, these benchmarks provide broad diagnostics, but long-horizon reliability remains less characterized. Existing evaluations typically focus on interaction horizons of around 60 seconds or shorter, leaving open whether controllability, world consistency, and memory persist over longer interactions and repeated revisits. LongWM-Bench complements these efforts by evaluating sustained controllability and world persistence over 60–180-second rollouts.

## 3 LongWM-Bench

### 3.1 Dataset Construction

Figure 2 summarizes our three-stage data construction pipeline, which combines multi-model generation, automated verification, and human review to construct diverse interaction trajectories and reliable evaluation checklists. All prompts are provided in Appendix I.

**Stage 1: Initial-frame and caption construction.** We curate initial frames from real images, game screenshots, and GPT-Image-2 generations across nine scene domains (OpenAI, 2026b). Gemini 3.8 Flash first

![Figure 2](assets/longwm-bench-benchmarking-persistent-and-navigable-worlds-over-long-horizon-inte-9d8cefd1/figure-02.png)

***Figure 2.** Data curation pipeline of LongWM-Bench. The pipeline comprises three stages: task curation with prompt rewriting and verification, interaction-sequence generation and validation, and checklist-based QA generation with human review.*

produces *environment*, *subject*, and *perspective* descriptions (Google, 2026b). The descriptions are then independently rewritten and verified using GPT-5.6 Sol, Qwen3.8-Max, Gemini 3.8 Flash, and Claude Sonnet 5 (OpenAI, 2026a; Alibaba Cloud, 2026; Google, 2026b; Anthropic, 2026). Human reviewers check image–text alignment and correct 10% of the samples. The resulting image–text pairs provide the scene specification used as input for interaction generation.

**Stage 2: Interaction construction.** Using the same four-model pool, we generate complex-control sequences and six predefined revisit families to improve trajectory diversity. Generated trajectories are automatically checked for action structure, duration, revisit validity, and diversity, followed by human revision of invalid, repetitive, or degenerate sequences; approximately 5% are modified.

**Stage 3: Checklist construction.** GPT-5.6 Sol, Qwen3.8-Max, and Gemini 3.8 Flash extract capabilityspecific evaluation slots from each scene and trajectory and convert them into candidate checklist items (OpenAI, 2026a; Alibaba Cloud, 2026; Google, 2026b). Human reviewers remove redundant, speculative, ambiguous, or visually unverifiable items, while ensuring that the retained checks are grounded in observable evidence and relevant to the target capability; approximately 78% of the candidates are retained. The final per-sample checklists are supplemented with shared evidence requirements and 1–5 scoring rules for consistent evaluation across models.

### 3.2 Data Statistics

![Figure 3](assets/longwm-bench-benchmarking-persistent-and-navigable-worlds-over-long-horizon-inte-9d8cefd1/figure-03.png)

***Figure 3.** Statistics of LongWM-Bench, including capability coverage, interaction patterns, rollout duration, background domains, and subject distributions.*

LongWM-Bench contains 150 complex-control cases and 150 revisit cases, with requested durations of 60–180 seconds. Figure 3 summarizes the distribution of scenes, viewpoints, subjects, and control

programs. First- and third-person perspectives account for 60% and 40% of the cases, respectively. Across all annotated action segments, including idle intervals, 38.2% contain simultaneous key inputs. The six revisit families range from in-place turns and short out-and-back movements to radial excursions, closed loops, and interleaved waypoint visits. These patterns distinguish repeated observation of one anchor from returns after longer or multi-location excursions; the detailed trajectory definitions and examples are given in Appendix B. Across the 300 cases, the final checklists contain 1,405 items (4.68 per case). Of these, 736 assess PC (52.4%), 314 assess CC (22.3%), and 355 assess EC (25.3%). Each case includes the dimensions applicable to its scene.

### 3.3 Evaluation Metrics

Building on the capability taxonomy in Figure 3, we evaluate interactive world models along five complementary dimensions: **Perceptual Quality**, **Temporal Consistency**, **Revisit Memory**, **Physical & Causal** **Validity**, and **Action Controllability**. Together, these dimensions cover both the local quality of generated observations and the long-horizon reliability of the evolving world under sustained interaction. The taxonomy defines the capabilities expected of a persistent and navigable world, while the evaluation metrics operationalize these capabilities through observable evidence in generated rollouts. Our evaluation combines perceptual, motion, visual-feature, geometric, and vision–language measurements and reports each metric separately to preserve diagnostic interpretability. Detailed definitions and evaluator configurations are provided in Appendix D.1.

**Perceptual Quality.** This dimension characterizes whether generated observations remain visually plausible while exhibiting meaningful visual dynamics. Following the capability taxonomy, we assess both visual quality and motion magnitude. **Visual Quality (VQ)** uses MUSIQ (Ke et al., 2021) to score individual frames and averages the frame-level predictions, providing a reference-free measure of visual fidelity throughout the rollout. **Dynamic Degree (DD)** estimates motion magnitude from dense optical flow, with normalization for temporal sampling and image scale and trimming to reduce the influence of extreme flow estimates. Reporting VQ and DD together distinguishes visually convincing but nearly static generations from outputs with sustained visual dynamics, while DD itself reflects motion magnitude rather than physical correctness.

**Temporal Consistency.** This dimension evaluates whether the visible world remains coherent throughout continuous interaction, including observation continuity and the temporal stability of both subjects and backgrounds. **Jump-Based Continuity (JP)** uses TransNetV2 (Soucek and Lokoc, 2024) to detect abrupt cut-like transitions, with the strongest predicted cut probability used to measure temporal continuity. **Subject Consistency (SC)** measures the stability of the foreground subject by combining adjacent-frame DINOv2 similarity with CLIP similarity to the initial observation, capturing both short-term appearance consistency and accumulated subject drift. **Background Consistency (BC)** separately measures the stability of the background using adjacent-frame and initial-observation comparisons over background regions. Subject masks are used where available to separate foreground subjects from background content.

**Revisit Memory.** This dimension evaluates whether previously observed locations remain consistent after leaving the field of view and being revisited later. We evaluate 150 predefined revisit trajectories with designated observation anchors. **Global Memory Score (GMS)** uses DINOv2 features (Oquab et al., 2024) to compare each revisit with the anchor’s initial observation, measuring retention of the originally observed scene. **Local Memory Score (LMS)** instead compares consecutive revisits, excluding the initial-to-first-revisit pair, and therefore applies to trajectories with at least three observations. Both scores weight comparisons by the elapsed time since the initial observation, emphasizing consistency over longer intervals. GMS captures long-term consistency with the original view, whereas LMS captures stability across successive returns. Appendix B.2 reports rankings on pose-qualified revisits and shared observation pairs.

**Physical & Causal Validity.** This dimension evaluates whether the generated world follows sceneappropriate physical constraints, causal relationships, and ongoing state evolution. **Physical Causality** **(PC)** assesses physical plausibility through properties and responses such as gravity, support, buoyancy,

collision, deformation, material behavior, thermodynamics, and non-penetration of solid boundaries. **Content Causality (CC)** evaluates whether a scene-supported cause produces a visually consistent effect on another object or region, such as illumination inducing corresponding shadows or reflections. **Evolution Consistency (EC)** measures whether spontaneous processes and state changes, such as drifting, flowing, or melting, evolve coherently over time rather than remaining unnaturally static. PC, CC, and EC are evaluated by Gemini 3.1 Pro Preview (Google, 2026a) using case-specific checklists, with each item scored on a 1–5 scale based on visual evidence.

**Action Controllability.** This dimension evaluates whether camera motion follows each model’s native control inputs (camera trajectories or actions) in first- and third-person settings during translation, rotation, combined controls, and repeated control switching. Using camera trajectories recovered by ViPE (Huang et al., 2025), **Translation Response (TR)** measures whether the net camera displacement of each action segment agrees with the commanded translation direction in the action segment’s initial camera coordinate system. **Camera Rotation Response (CR)** measures whether the estimated yaw and pitch changes follow the commanded rotation directions with sufficient angular magnitude. Both metrics report the proportion of correctly executed action segments, with combined translation–rotation commands contributing to both TR and CR. TR and CR measure directional camera response. Appendix D describes how each model receives the prescribed inputs.

Together, these metrics provide complementary views of long-horizon reliability. Perceptual and Temporal metrics characterize the quality and continuity of the generated observations, while revisit, physical– causal, and controllability metrics test whether the world preserves previously established states, evolves plausibly, and remains responsive to sustained interaction. We therefore report these metrics separately throughout our experiments to facilitate fine-grained diagnostic analysis across complementary longhorizon capabilities.

## 4 Experiments

***Table 2.** Results on LongWM-Bench across five evaluation dimensions. Closed-source models are listed first, followed by open-weight models; all models are compared jointly for each metric (higher is better). The highest score in each metric is **bold** with a category-matched pale background; the second highest is underlined. Params. denotes the parameter count; indicates closed-source. All scores are normalized, higher is better.*

## Perceptual

## Temporal

## Quality

## Consistency

## Model

**Params.**

## VQ DD JP

**SC** **BC** **GMS** **LMS** **PC** **CC** **EC** **TR** **CR**

## Closed-source models

## Revisit

## Action

## Physical & Causal

## Memory

## Validity

## Controllability

HappyOyster 63.91 69.77 59.54 76.75 84.70 62.78 62.50 50.72 47.84 21.77 79.64 93.33 Genie 3† 64.60 79.95 76.70 82.57 N/A N/A 55.28 21.55 N/A N/A **87.81** **67.44**

## Open-weight models

DreamX-World 5B 62.89 58.28 85.39 77.59 84.02 68.92 72.25 46.11 56.25 90.32 **35.70** **94.26** Lyra 2.0 14B 66.90 55.83 79.71 79.39 84.04 36.62 36.38 12.86 69.03 **79.81** **86.78** **95.88** Echo-WM 19B 65.99 62.61 79.79 78.86 84.31 56.80 62.61 36.59 37.50 17.96 84.49 92.89 Alaya-EVOKE 14B 51.42 86.25 78.00 84.44 69.46 77.33 63.11 29.67 59.50 42.67 **68.61** **60.79** LingBot-World-v2 14B 60.43 55.01 73.38 76.32 81.54 46.41 52.72 44.13 32.59 14.15 85.38 88.21 Matrix-Game 3.0 5B 64.95 70.99 57.18 78.09 80.48 39.41 51.02 8.15 4.54 0.93 81.76 95.55 Cosmos 3 16B 66.06 25.30 79.27 82.57 36.30 33.33 10.56 42.49 23.64 **88.87** **82.19** **86.91** Yume-1.5 5B 68.06 49.36 85.08 79.02 83.35 47.89 58.36 24.32 24.63 12.28 58.03 24.44 ABot-World 0.5B 50.34 69.55 57.78 76.61 77.64 34.57 41.33 17.44 11.16 4.09 60.36 81.73 Matrix-Game 2.0 1.8B 53.85 52.72 80.33 79.43 79.00 24.78 34.65 2.08 0.89 0.00 79.94 90.23

† Genie 3 is evaluated through its official hosted interface with a maximum rollout duration of 60 seconds; unavailable long-horizon metrics are denoted by “N/A”.

### 4.1 Experimental Setup

We evaluate 12 interactive world models: ABot-World (Jiang et al., 2026), Alaya-EVOKE (Yin et al., 2026), DreamX-World (Team et al., 2026a), Genie 3 (Parker-Holder and Fruchter, 2025), HappyOyster (HappyOyster, 2026), Echo-WM (Zhang et al., 2026b), LingBot-World-v2 (RobbyAnt, 2026), Lyra 2.0 (Shen et al., 2026), Matrix-Game 2.0 (He et al., 2025), Matrix-Game 3.0 (Wang et al., 2026), Cosmos 3 (NVIDIA, 2026), and Yume-1.5 (Mao et al., 2026). For each case, the initial input, task requirements, and interaction budget are held fixed across models, with controls mapped to each model’s native interface. Complex control and revisit memory use prescribed action sequences. We evaluate the generated videos using the automatic measurements and VLM-based checks defined in Section 3.3. Model details and inference settings are in Appendix D.

### 4.2 Main Results

Table 2 summarizes performance on LongWM-Bench. We report visual quality, world consistency, physical and causal validity, control accuracy, and revisit similarity as separate scores. Metrics are computed wherever their required evidence is available, including control and revisit measurements. Scores are aggregated from case-level results, with per-suite breakdowns and evaluation coverage provided in the

![Figure 4](assets/longwm-bench-benchmarking-persistent-and-navigable-worlds-over-long-horizon-inte-9d8cefd1/figure-04.png)

***Figure 4.** Multi-metric radar comparison on five evaluation dimensions. Each axis reports the average of the corresponding dimension’s submetric scores.*

**Uneven capabilities, with world evolution as a shared weakness.** Table 2 and Figure 4 show distinct capability profiles across the five dimensions. Frame-level visual quality scores cluster in a relatively narrow range, with 10 of the 12 models scoring between 60 and 70 on VQ. Models generally struggle when a scene process must continue to evolve. Eight models score below 20 on evolution consistency (EC), and the highest score is 35.70. Alaya-EVOKE scores above 60 on both physical and content causality checks but reaches only 29.67 on EC. Even when a model preserves physical and causal relationships between objects, it can struggle to sustain a change already underway.

**Similar appearance consistency can mask large differences in revisit retention.** When a scene leaves the field of view and is revisited, the model must retain its previously observed layout and appearance. Lyra 2.0 and Matrix-Game 2.0 show nearly identical subject consistency across frames, both scoring about 79.4 on SC. When the revisited scene is compared with its first observation, however, their global memory scores (GMS) are 79.81 and 24.78, respectively (Table 2). The reference observation also matters across models. For 10 of the 11 models with revisit scores, the scene more closely resembles the preceding revisit (LMS) than the first observation (GMS).

**Strong control does not ensure a reliable world.** Navigation requires the camera to turn as instructed and the scene to retain its appearance when the camera turns back. Cosmos 3 preserves the initially observed scene more closely on revisit, scoring 79.27 on GMS compared with 39.41 for Matrix-Game 3.0. Their order reverses on camera rotation response, where they score 23.64 and 95.55, respectively (Table 2). Matrix-Game 3.0 also scores below 10 on each of the physical causality, content causality, and evolution checks. DreamX-World likewise follows rotation commands accurately (CR of 90.32) and outperforms Matrix-Game 3.0 on all three checks.

### 4.3 Further Analysis

**Agreement between automatic and human evaluation.** To assess whether automatic evaluation reproduces human model rankings, we sampled 40 tasks stratified by suite and target duration. Three annotators independently evaluated outputs from ten open-weight models. For each metric, we aggregated automatic and human scores over the same evaluated videos within each model and compared the rankings of the ten models. Spearman rank correlation was at least 0.900 for all twelve metrics and averaged 0.945 (Table 3). After mapping automatic scores to the human rating scale, the mean Pearson correlation between automatic and human model scores was 0.933.

***Table 3.** Model-level correlations between automatic and human evaluation. For each metric, we report Spearman rank correlation (SRCC) between the rankings of ten models and Pearson linear correlation (PLCC) between the mapped automatic scores and human scores for those models. The final column averages the twelve metric-specific correlations.*

Statistic PC CC EC BC VQ GMS LMS SC TR DD CR JP Mean

SRCC 0.976 0.952 0.952 0.952 0.945 0.939 0.915 0.921 0.929 0.900 0.975 0.982 0.945

PLCC 0.959 0.970 0.972 0.963 0.972 0.910 0.904 0.874 0.861 0.988 0.879 0.945 0.933

**Agreement between checklist judges and human rankings.** On the same tasks, we examined how agreement with the human ranking varied across checklist judges. For each judge, we ranked models by the equally weighted mean of their physical causality (PC), content causality (CC), and evolution consistency (EC) scores and compared this ranking with the one derived from the three annotators’ mean scores. Of the five judges, the default judge, Gemini 3.1 Pro Preview, agreed most closely with the human ranking, with Kendall’s *τ* = 0.911 and Spearman’s *ρ* = 0.976 (Figure 5). For reference, mean pairwise agreement among the three annotators was 0.941 for *τ* and 0.984 for *ρ*.

![Figure 5](assets/longwm-bench-benchmarking-persistent-and-navigable-worlds-over-long-horizon-inte-9d8cefd1/figure-05.png)

***Figure 5.** Agreement between five checklist judges and human annotators on model rankings by the PC/CC/EC composite score. The left panel shows Kendall’s *τ* and the right panel shows Spearman’s *ρ*. The human reference is the mean ranking correlation across the three annotator pairs.*

**Action-Type Analysis.** Figure 6 shows that aggregate control scores can obscure differences between translation and rotation. Lyra 2.0 performs better on rotation, whereas Yume-1.5 performs better on translation. Combined inputs reduce translation accuracy for most of the selected models, while DreamX- World maintains strong performance across all four settings. These results distinguish accuracy on individual control types from the ability to execute combined commands. Appendix C.3 compares single and composite inputs at a stricter translation tolerance. Appendix C.4 reports control performance across trajectory stages.

**Long-Horizon Performance.** Figure 7 groups tasks by total duration and compares each revisit with the first observation (GMS) and with the preceding revisit (LMS). The groups contain different scenes and trajectories. Three of the four models have lower LMS in the 150–180-second group than in the 60–90-second group. Echo-WM shows the largest gap, scoring 72.7 in the shortest group and 49.1 in the longest, with GMS close to 58 in both. For Matrix-Game 2.0 the two metrics move in opposite directions across these groups. Its LMS is lower in the longest group, while its similarity to the first observation is higher.

![Figure 6](assets/longwm-bench-benchmarking-persistent-and-navigable-worlds-over-long-horizon-inte-9d8cefd1/figure-06.png)

***Figure 6. Action-type analysis.** Control accuracy (%) for translation (top) and rotation (bottom), under single-key (left) and composite-key (right) inputs.*

***Figure 7. Revisit consistency.** Mean GMS and LMS (0–100) across task durations. Shading shows 95% bootstrap confidence intervals (10,000 case-level resamples); *n* denotes the number of shared evaluation cases per group.*

**Metric Complementarity and Ranking Robustness.** To examine how much information the metrics share, we computed pairwise Spearman correlations (Appendix C.1, Figure 11). The mean absolute correlation was 0.22. The two revisit metrics, GMS and LMS, showed the strongest association (*ρ* = 0.76). Motion magnitude (DD) correlated negatively with subject consistency and both revisit metrics. In the evaluated samples, greater visual motion tended to accompany lower appearance or revisit similarity. We also examined how control thresholds affected model rankings. Across 20 combinations of translation and rotation thresholds, correlations with the default ranking were at least 0.964, and the largest change was four places. Appendix C.5 examines scene composition and category weights.

**Audio Evaluation Results.** We evaluate audio for Echo-WM and HappyOyster, which generate sound alongside video (Table 4). Audio quality (AQ) and acoustic realism (AR) assess the soundtrack itself. Using the corresponding video, we also measure semantic alignment between sound and scene (IB), predicted audio–video synchronization offset (SF), and whether visible actions have corresponding sound events (AAC). Appendix E details the metrics and sampling procedures.

Echo-WM achieves higher audio quality, audio– visual semantic alignment, and action–sound correspondence, whereas HappyOyster obtains higher acoustic realism and a lower predicted synchronization offset. Later portions of some rollouts contain noise, temporal drift, and repeated synthetic sound patterns. Footsteps often follow the walking motion approximately, with less consistent timing for other sound events.

### 4.4 Discussion of Error Patterns

***Table 4.** Audio evaluation results for Echo-WM and HappyOyster. Higher is better except for SF.*

AQ↑ IB↑ SF↓ AR↑ AAC↑ Model

Echo-WM 6.573 0.1545 1.039 44.09 35.22 HappyOyster 5.641 0.1354 0.912 48.09 28.91

We use Gemini 3.1 Pro Preview to annotate 500 videos generated by five models on the same 100 tasks using 25 predefined error labels. Each video is represented by 20 uniformly sampled frames, each tagged with its source timestamp, together with the camera-control instructions. The judge outputs video-level failure labels only and does not produce temporal localizations. The complete prompt is provided in Appendix I.4.

**Aggregate counts obscure distinct failure profiles.** On the same 100 tasks, Cosmos 3 averaged 1.78 error labels per video, compared with 2.40 for Alaya-EVOKE. The distribution by error type reveals different weaknesses (Figure 8). Quality degradation occurred in 84% of Cosmos 3 videos and 2% of Alaya-EVOKE videos. Errors for Alaya-EVOKE concentrated on scene retention, with appearance drift in 77% of videos and geometry or layout drift in 75%.

**Appearance and geometry failures frequently coincide.** Within individual videos, appearance drift frequently accompanied geometry or layout drift. Across the 500 videos generated by five models, 203 carried both labels, accounting for 60% of the videos with at least one of the two errors (Jaccard coefficient of 0.60, Figure 12(e)). Several error types can also be frequent within a model’s outputs. Lyra 2.0, for example, frequently exhibited both scene drift and quality degradation across its videos.

![Figure 8](assets/longwm-bench-benchmarking-persistent-and-navigable-worlds-over-long-horizon-inte-9d8cefd1/figure-07.png)

***Figure 8.** Error analysis on five models. (a) Video-level prevalence of the six most frequent pooled labels for two contrasting models. (b) Error-label counts and category composition across all five models; internal percentages denote shares of each model’s total labels. See more in Figure 12.*

## 5 Conclusion

We introduced LongWM-Bench to evaluate whether interactive world models remain controllable and preserve previously observed scenes during extended interaction. The benchmark comprises 300 tasks with target durations of 60–180 seconds, covering sustained control and delayed and repeated revisits. Our evaluation reveals that similar appearance consistency can mask substantial differences in revisit retention, while accurate camera responses can coexist with weak physical and causal validity. Coherent scene evolution remains a common weakness across the evaluated models. These findings highlight the need to assess control, persistence, and evolution together when evaluating interactive worlds. LongWM-Bench provides a diagnostic framework for this purpose and supports progress toward generated environments that remain reliable throughout continued interaction.

## References

Alibaba Cloud. Alibaba unveils Qwen3.8-Max: Its largest and most capable flagship model to date. Alibaba Cloud, August 2026. https://www.alibabacloud.com/en/press-room/alibaba-unveils-qwen3-8-max. Accessed September 26, 2026.

Anthropic. Introducing Claude Sonnet 5. Anthropic, June 2026. https://www.anthropic.com/news/claude-sonnet-5. Accessed September 26, 2026.

Zhiqi Bai, Junai Cai, Yixin Chen, Jingrun Du, Tao Feng, Wei Gong, Siyuan Huang, Xiao Lin, Jiaheng Liu, Jun Luo, et al. Happyworld-bench. *arXiv preprint arXiv:2609.24308*, 2026.

Jake Bruce, Michael Dennis, Ashley Edwards, Jack Parker-Holder, Yuge Shi, Edward Hughes, Matthew Lai, Aditi Mavalankar, Richie Steigerwald, Chris Apps, Yusuf Aytar, Sarah Bechtle, Feryal Behbahani, Stephanie Chan, Nicolas Heess, Lucy Gonzalez, Simon Osindero, Sherjil Ozair, Scott Reed, Jingwei Zhang, Konrad Zolna, Jeff Clune, Nando de Freitas, Satinder Singh, and Tim Rocktäschel. Genie: Generative interactive environments, 2024. https://arxiv.org/abs/2402.15391.

Kaixin Ding, Xi Chen, Minghong Cai, Zhiyuan Xu, Yiyang Wang, Yuxiang Lu, Junyi Li, Shuyang Chen, Yuan Gao, Xin Tao, Pengfei Wan, and Hengshuang Zhao. Playworld: Benchmarking world models with agent players over long-horizon objectives, 2026. https://arxiv.org/abs/2608.13552.

Haoyi Duan, Hong-Xing Yu, Sirui Chen, Li Fei-Fei, and Jiajun Wu. Worldscore: A unified evaluation benchmark for world generation. In *Proceedings of the IEEE/CVF International Conference on Computer Vision (ICCV)*, pages 27713–27724, October 2025.

Jianjie Fang, Yingshan Lei, Qin Wan, Ziyou Wang, Yuchao Huang, Yongyan Xu, Baining Zhao, Weichen Zhang, Chen Gao, Xinlei Chen, and Yong Li. iworld-bench: A benchmark for interactive world models with a unified action generation framework, 2026. https://arxiv.org/abs/2605.03941.

Gunnar Farnebäck. Two-frame motion estimation based on polynomial expansion. In *Scandinavian conference on Image* *analysis*, pages 363–370. Springer, 2003.

Rohit Girdhar, Alaaeldin El-Nouby, Zhuang Liu, Mannat Singh, Kalyan Vasudev Alwala, Armand Joulin, and Ishan Misra. ImageBind: One embedding space to bind them all. In *Proceedings of the IEEE/CVF Conference* *on Computer Vision and Pattern Recognition*, pages 15180–15190, 2023. doi: 10.1109/CVPR52729.2023.01457. https://openaccess.thecvf.com/content/CVPR2023/html/Girdhar\_ImageBind\_One\_Embedding\_Space\_To\_Bin d\_Them\_All\_CVPR\_2023\_paper.html.

Google. Gemini 3.1 Pro Preview. https://ai.google.dev/gemini-api/docs/models/gemini-3.1-pro-preview, February 2026a. Accessed: 2026-09-26.

Google. Introducing Gemini 3.8 Flash and Gemini 3.8 Flash Cyber. Google, September 2026b. https://blog.google/in novation-and-ai/models-and-research/gemini-models/3-8-flash-and-3-8-flash-cyber/. Accessed September 26, 2026.

HappyOyster. Happy oyster: Real-time world model for interactive creation. https://www.happyoyster.com/, 2026. Accessed: 2026-09-22.

Xianglong He, Chunli Peng, Zexiang Liu, Boyang Wang, Yifan Zhang, Qi Cui, Fei Kang, Biao Jiang, Mengyin An, Yangyang Ren, et al. Matrix-game 2.0: An open-source real-time and streaming interactive world model. *arXiv* *preprint arXiv:2508.13009*, 2025.

Jiahui Huang, Qunjie Zhou, Hesam Rabeti, Aleksandr Korovko, Huan Ling, Xuanchi Ren, Tianchang Shen, Jun Gao, Dmitry Slepichev, Chen-Hsuan Lin, Jiawei Ren, Kevin Xie, Joydeep Biswas, Laura Leal-Taixe, and Sanja Fidler. Vipe: Video pose engine for 3d geometric perception, 2025. https://arxiv.org/abs/2508.10934.

Ziqi Huang, Yinan He, Jiashuo Yu, Fan Zhang, Chenyang Si, Yuming Jiang, Yuanhan Zhang, Tianxing Wu, Qingyang Jin, Nattapol Chanpaisit, Yaohui Wang, Xinyuan Chen, Limin Wang, Dahua Lin, Yu Qiao, and Ziwei Liu. Vbench: Comprehensive benchmark suite for video generative models. In *Proceedings of the IEEE/CVF Conference on Computer* *Vision and Pattern Recognition*, 2024. https://arxiv.org/abs/2311.17982.

Vladimir Iashin, Weidi Xie, Esa Rahtu, and Andrew Zisserman. Synchformer: Efficient synchronization from sparse cues. In *2024 IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP)*, pages 5325–5329. IEEE, 2024. doi: 10.1109/ICASSP48485.2024.10448489. https://arxiv.org/abs/2401.16423.

Fan Jiang, Zhaoxu Sun, Mengchao Wang, Ziyu Zhu, Chiyu Wang, Yunpeng Zhang, Wenlin Liu, Yun Wang, Xue Zheng, Rui Sun, et al. Abot-world-0: Infinite interactive world rollout on a single desktop gpu. *arXiv preprint* *arXiv:2607.19191*, 2026.

Junjie Ke, Qifei Wang, Yilin Wang, Peyman Milanfar, and Feng Yang. Musiq: Multi-scale image quality transformer, 2021. https://arxiv.org/abs/2108.05997.

Jiaqi Li, Junshu Tang, Zhiyong Xu, Longhuang Wu, Yuan Zhou, Shuai Shao, Tianbao Yu, Zhiguo Cao, and Qinglin Lu. Hunyuan-gamecraft: High-dynamic interactive game video generation with hybrid history condition. *arXiv* *preprint arXiv:2506.17201*, 2(3):6, 2025.

Yaofang Liu, Xiaodong Cun, Xuebo Liu, Xintao Wang, Yong Zhang, Haoxin Chen, Yang Liu, Tieyong Zeng, Raymond Chan, and Ying Shan. Evalcrafter: Benchmarking and evaluating large video generation models. In *Proceedings of* *the IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)*, pages 22139–22149, June 2024.

Xiaofeng Mao, Shaoheng Lin, Zhen Li, Chuanhao Li, Wenshuo Peng, Tong He, Jiangmiao Pang, Mingmin Chi, Yu Qiao, and Kaipeng Zhang. Yume: An interactive world generation model, 2025. https://arxiv.org/abs/2507.17744.

Xiaofeng Mao, Zhen Li, Chuanhao Li, Xiaojie Xu, Kaining Ying, and Kaipeng Zhang. Yume1.5: A text-controlled interactive world generation model. In *Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern* *Recognition*, pages 7752–7761, 2026.

NVIDIA. Cosmos 3: Omnimodal world models for physical ai, 2026. https://arxiv.org/abs/2606.02800.

OpenAI. GPT-5.6: Frontier intelligence that scales with your ambition. OpenAI, July 2026a. https://openai.com/ind ex/gpt-5-6/. Accessed September 26, 2026.

OpenAI. GPT-Image-2 model. OpenAI API Documentation, 2026b. https://developers.openai.com/api/docs/model s/gpt-image-2. Accessed September 26, 2026.

Maxime Oquab, Timothée Darcet, Théo Moutakanni, Huy Vo, Marc Szafraniec, Vasil Khalidov, Pierre Fernandez, Daniel Haziza, Francisco Massa, Alaaeldin El-Nouby, Mahmoud Assran, Nicolas Ballas, Wojciech Galuba, Russell Howes, Po-Yao Huang, Shang-Wen Li, Ishan Misra, Michael Rabbat, Vasu Sharma, Gabriel Synnaeve, Hu Xu, Hervé Jegou, Julien Mairal, Patrick Labatut, Armand Joulin, and Piotr Bojanowski. Dinov2: Learning robust visual features without supervision, 2024. https://arxiv.org/abs/2304.07193.

J. Parker-Holder and S. Fruchter. Genie 3: A new frontier for world models. Google DeepMind, August 2025.

https://deepmind.google/blog/genie-3-a-new-frontier-for-world-models/.

Alec Radford, Jong Wook Kim, Chris Hallacy, Aditya Ramesh, Gabriel Goh, Sandhini Agarwal, Girish Sastry, Amanda Askell, Pamela Mishkin, Jack Clark, Gretchen Krueger, and Ilya Sutskever. Learning transferable visual models from natural language supervision, 2021. https://arxiv.org/abs/2103.00020.

RobbyAnt. Lingbot-world-v2. https://huggingface.co/collections/robbyant/lingbot-world-v2, 2026. Hugging Face Collection.

Tianchang Shen, Sherwin Bahmani, Kai He, Sangeetha Grama Srinivasan, Tianshi Cao, Jiawei Ren, Ruilong Li, Zian Wang, Nicholas Sharp, Zan Gojcic, et al. Lyra 2.0: Explorable generative 3d worlds. *arXiv preprint arXiv:2604.13036*, 2026.

Tomás Soucek and Jakub Lokoc. Transnet v2: An effective deep network architecture for fast shot transition detection. In *Proceedings of the 32nd ACM international conference on multimedia*, pages 11218–11221, 2024.

DreamX Team, Yancheng Bai, Rui Chen, Xiangxiang Chu, Rujing Dang, Hao Dou, Bingjie Gao, Qiwen Gu, Siyu Hong, Jiachen Lei, et al. Dreamx-world 1.0: A general-purpose interactive world model. *arXiv preprint arXiv:2606.16993*, 2026a.

Robbyant Team, Zelin Gao, Qiuyu Wang, Yanhong Zeng, Jiapeng Zhu, Ka Leong Cheng, Yixuan Li, Hanlin Wang, Yinghao Xu, Shuailei Ma, et al. Advancing open-source world models. *arXiv preprint arXiv:2601.20540*, 2026b.

Andros Tjandra, Yi-Chiao Wu, Baishan Guo, John Hoffman, Brian Ellis, Apoorv Vyas, Bowen Shi, Sanyuan Chen, Matt Le, Nick Zacharov, Carleigh Wood, Ann Lee, and Wei-Ning Hsu. Meta Audiobox Aesthetics: Unified automatic quality assessment for speech, music, and sound, 2025. https://arxiv.org/abs/2502.05139.

Dani Valevski, Yaniv Leviathan, Moab Arar, and Shlomi Fruchter. Diffusion models are real-time game engines. In Y. Yue, A. Garg, N. Peng, F. Sha, and R. Yu, editors, *International Conference on Learning Representations*, volume 2025, pages 73754–73776, 2025. https://proceedings.iclr.cc/paper\_files/paper/2025/file/b71ecea210f7159f31e46631fe5c 838f-Paper-Conference.pdf.

Zile Wang, Zexiang Liu, Jiaxing Li, Kaichen Huang, Baixin Xu, Fei Kang, Mengyin An, Peiyu Wang, Biao Jiang, Yichen Wei, Yidan Xietian, Jiangbo Pei, Liang Hu, Boyi Jiang, Hua Xue, Zidong Wang, Haofeng Sun, Wei Li, Wanli Ouyang, Xianglong He, Yang Liu, Yangguang Li, and Yahui Zhou. Matrix-game 3.0: Real-time and streaming interactive world model with long-horizon memory, 2026. https://arxiv.org/abs/2604.08995.

Yuqing Wen, Yukai Huang, Qianqian Xie, Jiangtao Wu, Yibin Lin, Yikai Gu, Jialu Chen, Yuanxing Zhang, and Jiaheng Liu. Ave-compass: Towards holistic evaluation for audio-video editing abilities. *arXiv preprint arXiv:2607.24821*, 2026.

Jiangtao Wu, Shihao Li, Zhaozhou Bian, Jialu Chen, Runzhe Wen, An Ping, Yiwen He, Jiakai Wang, Yuanxing Zhang, and Jiaheng Liu. Vidic: Video difference captioning. *arXiv preprint arXiv:2512.03405*, 2025.

Ting-Bing Xu, Jiacheng Sui, Zhe Gao, Kewei Shi, Wenjin Yang, Zhicheng Liu, Zhaoxu Sun, Mingchao Sun, Hongyu Pan, Fan Jiang, Mu Xu, Qi Fan, Yang Gao, Yong Li, and Baoquan Chen. Worldroambench: An open-world benchmark for long-horizon stability of interactive world models, 2026a. https://arxiv.org/abs/2606.31672.

Xiaojie Xu, Zhengyuan Lin, Kang He, Yukang Feng, Xiaofeng Mao, Yuanyang Yin, Yongtao Ge, and Kaipeng Zhang. Worldmark: A unified benchmark suite for interactive video world models, 2026b. https://arxiv.org/abs/2604.21686.

Yuanyang Yin, Gongxuan Wang, Yifan Zhan, Chuanhao Li, Kaipeng Zhang, and Feng Zhao. Alaya-evoke: From linear-scaling supervision to endless world. *arXiv preprint arXiv:2608.13546*, 2026.

Kaining Ying, Hengrui Hu, Siyu Ren, Jiamu Li, Fengjiao Chen, Ziwen Wang, Xuezhi Cao, Xunliang Cai, and Henghui Ding. Wbench: A comprehensive multi-turn benchmark for interactive video world model evaluation, 2026. https://arxiv.org/abs/2605.25874.

Shengjun Zhang, Zhang Zhang, Simin Huang, Zhenyu Tang, Hanyang Wang, Chensheng Dai, Min Chen, Yifan Li, Yuxin Li, Yingjie Chen, Hao Liu, Chen Li, Jing Lyu, and Yueqi Duan. Mbench: A comprehensive benchmark on memory capability for video world models, 2026a. https://arxiv.org/abs/2606.00793.

Songchun Zhang, Yaowei Li, Junhao Zhuang, Weiyang Jin, Haoyu Wang, Xin Lu, Yilang Sun, Shiyi Zhang, Haoran Li, Xiaoxiao Ma, Yuming Li, Yijun Liu, Yaofeng Su, Yanwen Ma, Haoyu Wu, Zihan Su, Yue Ma, Lvmin Zhang, Haoyang Huang, Zeyue Xue, Anyi Rao, and Nan Duan. Echowm: Open and enterable omnimodal world models, 2026b. https://arxiv.org/abs/2608.23189.

Yifan Zhang, Chunli Peng, Boyang Wang, Puyi Wang, Qingcheng Zhu, Fei Kang, Biao Jiang, Zedong Gao, Eric Li, Yang Liu, and Yahui Zhou. Matrix-game: Interactive world foundation model, 2025. https://arxiv.org/abs/2506.18701.

Yuke Zhao, Wangbo Zhao, Weijie Wang, Zeyu Zhang, Dakai An, Akide Liu, Yinghao Yu, Jiasheng Tang, Fan Wang, Wei Wang, and Bohan Zhuang. Worldolympiad: Can your world model survive a triathlon?, 2026. https: //arxiv.org/abs/2606.11129.

Dian Zheng, Ziqi Huang, Hongbo Liu, Kai Zou, Yinan He, Fan Zhang, Lulu Gu, Yuanhan Zhang, Jingwen He, Wei-Shi Zheng, Yu Qiao, and Ziwei Liu. Vbench-2.0: Advancing video generation benchmark suite for intrinsic faithfulness, 2025. https://arxiv.org/abs/2503.21755.

Haoyi Zhu, Haozhe Liu, Yuyang Zhao, Tian Ye, Junsong Chen, Jincheng Yu, Tong He, Song Han, and Enze Xie. Sana-wm: Efficient minute-scale world modeling with hybrid linear diffusion transformer, 2026. https://arxiv.org/ abs/2605.15178.

## Appendix Contents

## A Human Annotation Protocol

## B Revisit-Memory Suite Analysis

B.1 Six Revisit Path Types . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 16

B.2 Pose-Conditioned Revisit Evaluation . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 17

## C Further Analysis

. . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 18

C.1 Metric Redundancy and Score Robustness

. . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 19

C.2 Additional Error Analysis

. . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 20

C.3 Translation-Tolerance Sensitivity

C.4 Stage-Wise Control Performance . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 21

C.5 Data-Composition Sensitivity . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 22

## D Inference Protocols and Model Configurations

D.1 Evaluation Metrics . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 24

Perceptual Quality . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 25

D.1.1

D.1.2 Temporal Consistency . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 25

. . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 25

D.1.3 Revisit Memory

. . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 26

D.1.4 Physical and Causal Validity

D.1.5 Action Controllability . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 26

## E Audio Evaluation

## F Agreement with Human Model Rankings

## G Qualitative Case Studies

## H Real-World Video References

H.1 Real-Video Reference Evaluation . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 33

## I Prompts

Prompt Rewriting and Verification . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 36

I.1

. . . . . . . . . . . . . . . . . . . . . . . . . . . 37

I.2 Physical and Causal Validity Evaluation Prompts

Audio Evaluation Prompts . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 39

I.3

Failure-Type Diagnostic Prompt . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 42

I.4

## A Human Annotation Protocol

We recruited 10 human annotators to annotate a total of 300 items, with 30 items assigned to each annotator.

The annotation task was completed within one day, and each annotator received US$50 for their work. As

shown in Figure 9, the annotation interface presents one reference image at a time, together with fields for

an environment prompt, a subject prompt, and a time-indexed action sequence. The environment prompt

describes the scene layout and background, while the subject prompt specifies the controlled subject’s

appearance, position, and relationship to the scene. The action sequence specifies the start and end times

of each segment and its associated keyboard inputs: W, A, S, and D encode movement, while L, I, J, and K

encode rightward, upward, leftward, and downward view changes, respectively. Simultaneous inputs are

joined by +, and IDLE denotes a segment without input. Annotators save the current annotation before

advancing to the next assigned item.

## A Annotation

Save draft **Save & next   \>**

/ Human annotation Item 024 / 300 **Dataset annotation**

**batch300-024.png**

**REFERENCE IMAGE** **Third-person view**

First frame 1448 x 1086 px

## Keyboard action reference

## Movement

## View direction

## W A

## L I

Forward Move left

Look right Look up

## S D

## J K

Backward Move right

Look left Look down

## FORMAT EXAMPLES

0-3s: W+A \[explore\]   3-6s: W+L \[explore\]   6-8s: IDLE \[idle\] + = simultaneous keys

## ANNOTATION WORKSPACE

**Environment prompt**

1

Describe the setting, layout, surfaces and background.

A paved path curves along a hilltop park at the edge of a grassy overlook, bordered by tall shade trees with dense

green foliage on both sides. To the left, the terrain drops away steeply, revealing a wide valley with a distant city

and low hills under a partly cloudy sky. To the right, the path continues past a lawn, low plantings, steps, and

benches, with a few distant figures visible near the seating area.

**Subject prompt**

2

A man stands facing away from the camera on the paved path, near the overlook edge, wearing a red jacket, dark

pants, hiking boots, and a gray backpack. Both feet are planted on the pavement; he appears to be standing still,

looking out toward the valley.

**Action sequence**

3 **30 segments / 113 s**

Timed keyboard actions

J = LEFT   L = RIGHT   I = UP   K = DOWN

## # TIME (s) KEYS

## PHASE

## # TIME (s) KEYS

## PHASE

01 000 - 002 **IDLE** idle

16 057 - 059 **IDLE** idle

02 002 - 005 W explore

17 059 - 061 **IDLE** idle

03 005 - 008 W explore

18 061 - 065 W explore

04 008 - 012 W explore

19 065 - 068 J explore

05 012 - 015 S explore

20 068 - 073 L explore

06 015 - 020 J explore

21 073 - 077 I explore

07 020 - 023 S explore

22 077 - 082 W explore

08 023 - 028 W explore

23 082 - 085 **IDLE** idle

09 028 - 033 D explore

24 085 - 089 W explore

10 033 - 038 I explore

25 089 - 093 W explore

11 038 - 043 W explore

26 093 - 098 W explore

12 043 - 047 W explore

27 098 - 102 S explore

13 047 - 051 S explore

28 102 - 107 W explore

14 051 - 054 W explore

29 107 - 111 I explore

15 054 - 057 K explore

30 111 - 113 **IDLE** idle

10 annotators   |   30 items per annotator   |   1-day annotation period Ready to annotate

**Figure 9.** Human annotation interface for the 300-item annotation task. The interface displays the current reference

image, environment and subject prompts, and a time-indexed action sequence, together with the WASD movement

and LIJK view-control mappings.

## B Revisit-Memory Suite Analysis

The Revisit-Memory suite contains 150 predefined trajectories. To characterize different forms of spatial

return and memory demand, we group these trajectories into six path types. We also compare model

rankings under pose-based return criteria.

**B.1 Six Revisit Path Types**

We categorize revisit paths into the following six types, covering both simple viewpoint changes and

complex multi-waypoint navigation.

• **In-place Turn Revisit (ITR):** The camera rotates in place to revisit surrounding views, including full 360◦panning. Typical patterns: *L* →*R*, *L* →*R* →*L*, or a full 360◦yaw rotation.

![Figure 10](assets/longwm-bench-benchmarking-persistent-and-navigable-worlds-over-long-horizon-inte-9d8cefd1/figure-08.png)

**Figure 10.** Six categories of revisit trajectories, with two examples per category. WASD controls translation, while

IJKL controls camera rotation. Each action sequence corresponds to the illustrated trajectory. Green, white, and red

circles denote starting positions, intermediate waypoints, and selected waypoints, respectively. Solid and dashed

arrows indicate first and repeated traversals of a path segment; curved arrows indicate camera rotation.

• **Step–Look–Return (SLR):** The agent steps forward, looks around, and then steps back to the original position. Typical pattern: *W* →look left/right →*S*.

• **Radial Revisit (RR):** The agent departs from a central point in multiple directions and returns to the same center. Typical patterns: *W* →*S*, *A* →*D*, *W* + *A* →*S* + *D*, all starting from the same origin.

• **Same-path Round-trip Revisit (SRR):** The agent follows a path and returns along the exact same route. Typical patterns: *W* →*S*, *A* →*D*, *L* →*R*, or longer symmetric sequences.

• **Different-path Loop Revisit (DLR):** The agent returns to the starting area via a different route, forming a closed loop. Typical pattern: *W* →*A* →*S* →*D*, or other non-reversing loops.

• **Multi-waypoint Interleaved Revisit (MIR):** The agent visits multiple waypoints in sequence and later revisits them in an interleaved order. Typical patterns: *A* →*B* →*C* →*B* →*A*, or *A* →*B* →*A* →*B*.

**B.2 Pose-Conditioned Revisit Evaluation**

The original GMS/LMS scores jointly reflect navigation execution and visual retention at scheduled revisit

observations. A successful revisit requires both leaving and returning to an anchor and preserving its

scene content; visual similarity alone does not identify which capability failed.

To assess sensitivity to return-pose differences, we compute GMScond and LMScond using ViPE-based pose

verification. A case is retained only when every revisit observation satisfies the rotation and translation

tolerances relative to its corresponding initial anchor observation. Cases failing these conditions or lacking

usable poses are excluded from the conditional calculation. Observation frames, visual features, and

aggregation weights remain unchanged. This case-level filter assesses return-pose agreement; the shared-

pair audit below additionally checks sustained departure and approximate return on identical effective

samples.

**Table 5.** Sensitivity of model rankings to return-pose conditioning. Translation tolerances are expressed in ViPE

coordinate units. Rank-displacement and coverage columns refer to GMS.

Max shift Mean shift Models Mean cases/model

Rotation Translation *ρ* (GMS) *τb* (GMS) *ρ* (LMS) *τb* (LMS) (GMS) (GMS) (GMS) (GMS)

45◦ 0.900 0.800 0.900 0.800 0.4

45◦ 1.000 1.000 1.000 1.000 0.0

45◦ 1.000 1.000 1.000 1.000 0.0

40◦ 0.900 0.800 0.900 0.800 0.4

40◦ 0.771 0.600 1.000 1.000 0.7

40◦ 1.000 1.000 0.943 0.867 0.0

35◦ 0.943 0.867 1.000 1.000 0.3

35◦ 1.000 1.000 0.943 0.867 0.0

30◦ 0.900 0.800 1.000 1.000 0.4

30◦ 0.943 0.867 0.943 0.867 0.3

25◦ 0.900 0.800 1.000 1.000 0.4

25◦ 1.000 1.000 0.900 0.800 0.0

Table 5 compares the conditional and original rankings across twelve tolerance settings. Correlations

are computed over models with both scores available at each setting. Spearman correlations range from

0.771 to 1.000 for GMS and from 0.900 to 1.000 for LMS, with a maximum GMS rank displacement of two

positions. The broad model comparisons remain consistent under the tested filters. The conditional scores

characterize visual retention on pose-qualified revisits, with retained case sets potentially differing across

models.

**Departure-and-return audit on shared observation pairs.** We audit Lyra 2.0, Echo-WM, LingBot-World-

v2, and Matrix-Game 2.0 using ViPE trajectories from 150 revisit tasks. Departure requires a rotation

change exceeding 30◦or a translation change exceeding 2 ViPE units, sustained for at least 0.5 seconds

and three consecutive valid pose samples. Both observations in a pair must also lie within the specified

return tolerances of the same anchor’s initial pose. We retain only observation pairs that pass both checks

for all four models and recompute GMS′and LMS′with the original scoring and aggregation rules. At

return tolerances of 60◦/15 units, we retain 82 GMS pairs from 51 tasks and 25 LMS pairs from 21 tasks.

Both metrics preserve the four-model rankings (Spearman *ρ* = 1.000) relative to both the full common

baseline and the baseline restricted to retained tasks, each computed before pair filtering. The same

ranking agreement holds at 45◦/10 units and 60◦/10 units.

## C Further Analysis

**C.1 Metric Redundancy and Score Robustness**

Pairwise Spearman correlations indicate limited redundancy among the metrics (Figure 11 in Ap-

pendix C.1), with a mean absolute correlation of only 0.22 across valid off-diagonal pairs. The strongest

correlation is between GMS and LMS (*ρ* = 0.76), as expected from their shared DINOv2-based similarity

formulation, followed by PC–CC (0.67) and TR–CR (0.60), both within semantically related dimensions.

Overall, within-dimension correlations are higher than cross-dimension correlations (0.38 vs. 0.20), sug-

gesting that the five dimensions are internally coherent yet largely complementary. Dynamic Degree is a

notable exception, showing negative correlations with several consistency and memory metrics (e.g., SC

−0.48, JP −0.34, GMS/LMS −0.30/ −0.34), highlighting a motion–consistency trade-off and motivating

joint reporting of these metrics. The evaluation is also robust to metric parameterization: sweeping the

translation tolerance (40◦–80◦) and rotation threshold (2◦–8◦) over 20 settings preserves model rankings

with *ρ* ≥0.964 and shifts no model by more than four positions.

![Figure 11](assets/longwm-bench-benchmarking-persistent-and-navigable-worlds-over-long-horizon-inte-9d8cefd1/figure-09.png)

**Figure 11. Metric correlation.**

**C.2 Additional Error Analysis**

1.00

0.75

0.50

0.25

0.00

0.25

0.50

0.75

1.00

Figure 12 extends the main-text analysis with the remaining model profiles, deduplicated category preva-

lence, temporal annotations, metric associations, and label co-occurrence. Echo-WM exhibits substantial

appearance and geometry/layout drift (74% and 73%), whereas LingBot-World-v2 has the highest ob-

served prevalence of abrupt temporal jumps (42%). Lyra 2.0 exhibits a mixed profile, combining quality

degradation (56%) with appearance and geometry/layout drift (55% and 48%).

Panel 12(c) uses a separate annotation of early, middle, and late events. After normalizing one label

spelling, 772 of the 1,114 timing records matched the video-level labels. Quality degradation occurred

late in 86.1% of all timing records and 86.6% of matched records. Under-response was most frequent

in the early stage across all records and in the middle stage in the matched subset. Videos labeled with

under-response had lower mean TR and CR. Videos with geometry or layout drift had lower mean GMS

and LMS.

## (a)

## Echo-WM

**Lingbot-World-v2**

Appearance drift

Geometry / layout drift

Quality degradation

Abrupt temporal jump

Under response

**Lyra 2.0**

![Figure 12](assets/longwm-bench-benchmarking-persistent-and-navigable-worlds-over-long-horizon-inte-9d8cefd1/figure-10.png)

**Figure 12.** Supplementary error analysis. (a) Remaining model profiles with marginal 95% Wilson intervals. (b)

Video-level category prevalence, deduplicated within categories. (c) Early/middle/late distributions from a separate

auxiliary temporal-localization annotation, shown for all timing records (left) and records matching the video-level

labels (right); *n* denotes the annotation count. (d) Mean metric differences between videos with and without each

label. (e) Pairwise Jaccard overlap of the ten most frequent labels.

**C.3 Translation-Tolerance Sensitivity**

TR compares net camera displacement with the sum of the commanded translation vectors. The default

60◦tolerance accepts net displacement within the angular tolerance. Executing only W for W+D gives

a 45◦deviation and is counted as correct. We therefore repeat the analysis at 30◦, where this partial

execution fails, using eleven models excluding Genie 3. Evaluable action segments are fixed within each

model and input group.

Figure 13 shows that all eleven models have lower TR on composite-key and two-axis translation inputs

than on single-key inputs under the stricter criterion. At this tolerance, DreamX-World scored 90.2% on

single-key inputs, 81.3% on composite inputs, and 81.6% on two-axis inputs.

We additionally sweep the tolerance from 60◦to 10◦in 5◦steps, keeping each model’s evaluable videos

and action segments fixed. Overall TR uses equally weighted task means. Figure 14 compares the resulting

model rankings with the default 60◦ranking. The 30◦ranking has *ρ* = 0.973; the minimum across the

![Figure 13](assets/longwm-bench-benchmarking-persistent-and-navigable-worlds-over-long-horizon-inte-9d8cefd1/figure-11.png)

**Figure 13.** Translation accuracy under default and stricter directional criteria (%). Panels (a–b) use the default 60◦

tolerance; panels (c–e) use 30◦. Scores equally weight action segments within each input group. Composite inputs

include additional translation or rotation keys; two-axis inputs contain two translation directions and may also include

rotation. Models are sorted independently within each panel, with consistent colors across panels.

sweep is 0.955, with a maximum rank displacement of two positions. These results indicate stable model

![Figure 14](assets/longwm-bench-benchmarking-persistent-and-navigable-worlds-over-long-horizon-inte-9d8cefd1/figure-12.png)

**Figure 14.** Model-ranking sensitivity to the TR directional tolerance across eleven models. Spearman’s *ρ* and Kendall’s

*τb* compare each ranking with the default 60◦ranking. The maximum rank displacement across the tested thresholds

![Table 6](assets/longwm-bench-benchmarking-persistent-and-navigable-worlds-over-long-horizon-inte-9d8cefd1/table-01.png)

**Table 6.** Early–late control agreement across ten models.

Metric Tasks Spearman *ρ*

TR 0.648

CR 0.896

**Table 7.** Model-ranking stability across benchmark subsets. For each stratification, the upper and lower rows report

the median and minimum Spearman correlations with the corresponding full-data model rankings, respectively.

![Table 8](assets/longwm-bench-benchmarking-persistent-and-navigable-worlds-over-long-horizon-inte-9d8cefd1/table-02.png)

EC TR CR

0.94 0.98 0.98

0.90 0.97 0.97

0.97 0.87 0.96

0.96 0.83 0.92

0.90 0.95 0.97

0.73 0.94 0.90

**Table 8.** Ranking correlations under uniform category weighting versus original weighting.

Weighting VQ DD JP SC BC GMS LMS PC CC EC TR CR

Uniform scene source 1.00 1.00 1.00 1.00 1.00 1.00 1.00 1.00 1.00 1.00 1.00 0.99

Uniform viewpoint 0.99 0.99 0.99 0.99 1.00 1.00 0.99 1.00 1.00 1.00 1.00 1.00

Uniform domain 1.00 0.99 0.97 0.99 1.00 0.99 0.99 1.00 1.00 0.97 0.99 1.00

We divide each trajectory into four equal temporal stages and examine the relationship between early

directional responsiveness and late-stage instruction following. Late-stage success requires all five final

relevant instructions in the last stage, including combined controls, to satisfy the corresponding TR/CR

criterion. Across ten models, we correlate this success rate with first-stage scores using matched tasks and

action segments and equal task weights. Table 6 shows positive correlations of 0.648 for TR and 0.896 for

CR, covering 110 of 158 eligible tasks and 133 of 186, respectively. The early and late measurements use

non-overlapping stages. These results link early directional responsiveness to subsequent multi-instruction

execution.

Across ten models, first- and final-stage rankings were positively correlated on tasks with relevant action

segments in every stage. Using segments common to all ten models, Spearman correlation was 0.806 for

translation response (TR) across 180 tasks and 0.891 for rotation response (CR) across 175 tasks. The

change in accuracy varied by model. HappyOyster’s TR fell from 80.5% to 78.5%, while Echo-WM’s fell

from 92.8% to 75.3%.

For Echo-WM, translation accuracy declined most on commands combining translation and rotation, from

91.2% in the first stage to 64.6% in the final stage. On translation-only commands, TR fell from 92.6% to

75.9%. Rotation responses were more stable. Yaw-only CR remained at 100%, and pitch-only CR changed

from 98.7% to 96.9%. The comparisons for translation alone, combined inputs, yaw alone, and pitch alone

covered 125, 97, 52, and 50 matched tasks, respectively.

**C.5 Data-Composition Sensitivity**

We stratify cases by scene source (real, real-AI-edited, and AI-generated), viewpoint (first- and third-

person), and scene domain. Within each subset, model scores are recomputed and their rankings are

compared with the corresponding full-data rankings. Table 7 reports minimum and median Spearman

correlations across subsets within each stratification. GMS/LMS rankings remain particularly stable, with

minimum correlations of 0.94–0.99 and median correlations of 0.98–1.00. Greater variation is observed for

TR across viewpoint subsets (minimum/median *ρ* = 0.83/0.87) and for JP and EC across scene domains

(0.59/0.88 and 0.73/0.90, respectively).

To assess the effect of category proportions, we additionally assign equal total weight to each source

category, viewpoint, or domain. Each comparison retains the eligible case population and model set

used by its original-weight reference. Table 8 reports correlations of 0.97–1.00, supporting stable model

comparisons under the tested reweightings.

**Table 9.** Inference configurations of the evaluated interactive world models. “Conditioning” denotes the input

reference image (Img.) and text, while “Control” denotes the native interface used for benchmark actions. “–”

indicates unavailable or unspecified information. Latency is the average inference time per case; resolution and FPS

refer to generated videos used for evaluation.

## Model Conditioning Control

## Latency (s) Resolution FPS

∼1280 × 704

Genie 3 (Parker-Holder and Fruchter, 2025) Img. + Text Keyboard ∼832 × 480

HappyOyster (HappyOyster, 2026) Img. + Text Action ∼832 × 480

LingBot-World-v2 (RobbyAnt, 2026) Img. + Text Camera pose 640 × 352

Matrix-Game 2.0 (He et al., 2025) Img. Keyboard + Mouse 1280 × 704

Matrix-Game 3.0 (Wang et al., 2026) Img. + Text Keyboard + Mouse 1280 × 704

Yume-1.5 (Mao et al., 2026) Img. + Text Control tokens 1280 × 704

DreamX-World (Team et al., 2026a) Img. + Text Camera pose 832 × 480

ABot-World (Jiang et al., 2026) Img. + Text Keyboard

Cosmos 3 (NVIDIA, 2026) Img. + Text Relative pose 480p short side 1280 × 704

Echo-WM (Zhang et al., 2026b) Img. + Text Camera trajectory 640 × 384

Alaya-EVOKE (Yin et al., 2026) Img. + Text Camera pose 832 × 480

Lyra 2.0 (Shen et al., 2026) Img. + Text Camera pose

## D Inference Protocols and Model Configurations

The evaluated models differ in their conditioning inputs and control interfaces. We therefore convert

each benchmark case into the native inference format of each model, preserving the reference image,

textual context, prescribed controls, and requested duration whenever supported. Table 9 summarizes

the configurations used in our evaluation.

For models with native keyboard, mouse, or action interfaces, the benchmark controls are mapped

directly to the corresponding movement and camera commands. For trajectory-conditioned models,

the prescribed controls are converted into their native camera representations, including camera poses,

Plücker embeddings, PRoPE, or UCPE where applicable. Translation and rotation are applied jointly when

simultaneous controls are supported, while intervals without prescribed commands are represented by

neutral or zero-motion inputs.

Several model-specific adaptations are necessary because the available interfaces are not identical. Genie

3 is evaluated through the hosted Project Genie interface, where controls are issued through browser

automation. The deployed interface does not expose direct control over the underlying checkpoint, random

seed, sampling steps, or guidance scale. Matrix-Game 2.0 is evaluated with image conditioning and

keyboard/mouse actions without additional textual conditioning, whereas Matrix-Game 3.0 additionally

accepts a text prompt. DreamX-World represents the prescribed actions through camera motion and

therefore does not provide an independently commanded character state. Lyra 2.0 similarly uses camera

trajectories; for third-person cases, it constructs a look-at trajectory around a proxy subject position.

Cosmos 3 is evaluated through its forward-dynamics action interface: yaw is supported, whereas pitch

has no corresponding action in this configuration, and turning in place is approximated with a small

forward motion.

Natural-language interventions also differ across interfaces. LingBot-World-v2 and Echo-WM can in-

corporate event descriptions as global text conditioning, but the descriptions are not activated at their

prescribed execution times. We therefore denote these interfaces as *Global*. For models whose evaluated

interfaces do not support timed natural-language interventions, such cases are treated as unsupported

rather than approximated using unrelated movement or camera controls.

**Control alignment.** Each task specifies a shared navigation sequence comprising translation, yaw/pitch

rotation, combined inputs, idle intervals, and segment durations. Model-specific adapters convert this

sequence into native key states, mouse increments, action codes, or camera trajectories, using fixed

control magnitudes where configurable. Segment durations are converted into control frames or action

blocks according to each interface’s frame rate and generation block length. Table 10 summarizes the

control parameters, timing conversions, and interface adaptations, showing how the shared navigation

instructions and their intended timing are implemented for each model. Where supported, combined

## Model Native control parameters

## Timing and interface adaptations

Genie 3 W/A/S/D translation and I/J/K/L Executed and recorded through the hosted interface; maximum view rotation evaluated duration: 60 s

—

HappyOyster W/A/S/D translation and I/J/K/L view rotation

LingBot-World-v2 Translation: 0.06 units/frame; rotation: Durations converted to frames at 16 FPS; generation length 3.5◦/frame padded to 4*n* + 1 frames

Matrix-Game 2.0 4 keyboard channels; mouse incre- 6 control frames per 0.5 s; neutral padding or trimming to the ments: ±0.1 required control length

Matrix-Game 3.0 6 keyboard channels; mouse incre- 8 control frames per 0.5 s; 57 initial generated frames, then 40 ments: ±0.1 additional frames per block; trimmed to the target length

Yume-1.5 Structured control text: move=4.0, Segment durations rounded to 29/16 s generation blocks, with a minimum of one block turn=4.0

DreamX-World Translation: 0.075 units/frame; rota- Durations converted to frames at 16 FPS; frame counts adjusted tion: 1.5◦/frame to latent-sequence length requirements; output trimmed

ABot-World 8 keyboard channels; combined inputs Each 0.5 s benchmark action block mapped to an approximately activate the corresponding keys jointly 1 s native generation block; the full video uniformly resampled to the target frame count

Cosmos 3 At a 10 FPS reference rate: forward/backward: +0.18/ −0.10 units/frame; yaw: 3◦/frame

Increments scaled by 10/16 at 16 FPS; lateral inputs mapped

to curved forward motion; in-place turns approximated with

forward motion; pitch unsupported

Echo-WM Translation: 0.05 units/frame; Durations converted to control frames at 24 FPS; generation yaw/pitch: 0.4◦/0.2◦/frame length follows 1 + 8*n*; neutral inputs retain inertial decay

Translation: 1.5 units/s; rotation: 12◦/s

Alaya-EVOKE Camera poses constructed at 30 FPS for 24 FPS video; generation blocks cover the target length, followed by output trimming

![Table 10](assets/longwm-bench-benchmarking-persistent-and-navigable-worlds-over-long-horizon-inte-9d8cefd1/table-03.png)

Camera trajectories constructed at 16 FPS; output trimmed to

**Table 10.** Native control parameters, timing conversions, and interface adaptations for the evaluated models. Trans-

lation values use each model’s native coordinate units; mouse increments and structured-text control values are

native interface parameters. Rotation parameters are expressed in degrees where applicable. In generation-length

expressions, *n* is an integer.

**Table 11.** Evaluation methods and input configurations for video metrics. Listed FPS values denote target sampling

rates; native FPS retains all decoded frames. Spatial preprocessing preserves aspect ratio unless a fixed size is specified.

A dash indicates an unspecified setting.

## Dimension Metric Method / Backbone

## Temporal Sampling Spatial Preprocessing

Long side ≤512 px Visual Quality (VQ) MUSIQ Ke et al. (2021) 2 FPS

Perceptual Quality

Long side ≤512 px

Dynamic Degree (DD) Farnebäck flow Farnebäck (2003) 12 FPS

48 × 27 px (*W* × *H*) Jump-Based Continuity (JP) TransNetV2 Soucek and Lokoc (2024) Native FPS

Temporal Consistency

Subject Consistency (SC) DINOv2-B/14 + CLIP-B/16 3 FPS DINO-S256; CLIP: -

Background Consistency (BC) CLIP-B/32 2 FPS -

Observation midpoints*a* Global Memory Score (GMS) DINOv2-B/14 DINO-S256

Revisit Memory

Observation midpoints*a*

Local Memory Score (LMS) DINOv2-B/14 DINO-S256

8 global + interval samples*b* Long side ≤640 px Physical Causality (PC) Gemini 3.1 Pro Preview

Physical & Causal Validity

8 global + interval samples*b* Long side ≤640 px

Content Causality (CC) Gemini 3.1 Pro Preview

8 global + interval samples*b* Long side ≤640 px

Evolution (EC) Gemini 3.1 Pro Preview

Translation Response (TR) ViPE poses Huang et al. (2025) Poses within action segments -

Action Controllability

Camera Rotation Response (CR) ViPE poses Huang et al. (2025) Poses within action segments -

*Notes.* DINO-S256 denotes resizing to a 256-pixel short side without center cropping, followed by normalization and padding to multiples of 14.

*a* The nearest valid frame to each observation-window midpoint is selected. *b* Eight uniformly spaced video-wide timestamps are supplemented

with each temporal interval’s start, midpoint, and end.

inputs are encoded jointly. Idle intervals use the corresponding neutral inputs, with motion during these

intervals governed by the model’s native dynamics.

**D.1 Evaluation Metrics**

We evaluate generated videos along five complementary dimensions: perceptual quality, temporal consis-

tency, revisit memory, physical and causal validity, and action controllability. Table 11 summarizes the

evaluation methods and input configurations.

**D.1.1 Perceptual Quality**

**Visual Quality (VQ).** VQ measures frame-level perceptual quality using MUSIQ Ke et al. (2021). The

video score is the mean prediction over sampled frames, capturing image quality without directly assessing

temporal coherence or instruction adherence.

**Dynamic Degree (DD).** DD measures motion intensity using Farnebäck optical flow Farnebäck (2003).

For each adjacent sampled-frame pair, we remove the largest 1% of flow magnitudes and average the

remainder. After normalization by the nominal sampling interval and the image short-side length relative

to 256 pixels, the mean over frame pairs gives *d*(*v*). We define

![Equation 1](assets/longwm-bench-benchmarking-persistent-and-navigable-worlds-over-long-horizon-inte-9d8cefd1/eq-01.png)

1,*dv*

min

DD*v* 100

*d*ref = 102.889,

,

*d*ref

where *d*ref is the fixed 95th-percentile reference from the calibration pool. DD quantifies the magnitude of

camera and scene motion. Physical correctness is evaluated separately by PC.

**D.1.2 Temporal Consistency**

**Jump-Based Continuity (JP).** JP measures abrupt discontinuities using frame-wise cut probabilities from

TransNetV2 Soucek and Lokoc (2024). Predictions from overlapping temporal windows are averaged. For

the resulting probabilities *pt*,

![Equation 2](assets/longwm-bench-benchmarking-persistent-and-navigable-worlds-over-long-horizon-inte-9d8cefd1/eq-02.png)

1max

JP*v* 100 *pt* *t*

.

Higher scores indicate weaker evidence of a discontinuity. The score is determined by the strongest

predicted transition.

**Subject Consistency (SC).** SC combines adjacent-frame appearance stability with retention relative

to the initial frame. Valid subject masks are used to gray out the background and crop around the

subject; otherwise, the full frame is retained. For *N* sampled frames, let *di* and *ci* denote DINOv2 ViT-

B/14 features Oquab et al. (2024) and CLIP ViT-B/16 features Radford et al. (2021). Using *s*(*x*, *y*) =

max{0, cos(*x*, *y*)},

*N*−1 ∑ \[*s*(*di*−1, *di*) + *s*(*c*0, *ci*)\] . (3) *i*=1

SC(*v*) = 2(*N* −1)

SC is evaluated on subject-mask-eligible cases.

**Background Consistency (BC).** BC applies the same adjacent-frame and initial-frame comparison

structure to CLIP ViT-B/32 background features *bi*:

*N*−1 ∑ \[*s*(*bi*−1, *bi*) + *s*(*b*0, *bi*)\] . (4) *i*=1

BC(*v*) = 2(*N* −1)

Subject regions are grayed out where masks are available; otherwise, the full frame is used. SC and BC

assess subject and background appearance consistency across frames.

**D.1.3 Revisit Memory**

Revisit memory evaluates appearance retention at predefined observation anchors. We extract L2-

normalized, full-frame DINOv2 ViT-B/14 features from the nearest valid frames to observation-window

midpoints. For anchor *a*, let *za*,0 denote the initial observation and *za*,1, . . . , *za*,*Ka* its revisits. Comparisons

remain within the same anchor.

**Global Memory Score (GMS).** GMS compares each revisit with the initial observation:

*Ga* =∑*Ka* *k*=1*wa*,*k*  ̄*s*(*za*,0, *za*,*k*)

*wa*,*k* = *ta*,*k* −*ta*,0, (5) ,

∑*Ka* *k*=1*wa*,*k*

where *ta*,*k* is the scheduled observation time and  ̄*s* is cosine similarity clipped to \[0, 1\]. Elapsed-time

weighting gives later revisits greater influence.

**Local Memory Score (LMS).** LMS compares successive revisits:

*La* =∑*Ka* *k*=2*wa*,*k*  ̄*s*(*za*,*k*−1, *za*,*k*)

(6) .

∑*Ka* *k*=2*wa*,*k*

The initial-to-first-revisit pair is excluded to avoid duplicating its contribution in GMS. Both metrics use

time since the initial observation as the weight. Anchor scores are averaged equally within each video;

LMS is unavailable when there are insufficient revisits. Model-level aggregation uses complete cases with

all prescribed comparison pairs available. These metrics assess visual retention at scheduled checkpoints.

**D.1.4 Physical and Causal Validity**

PC, CC, and EC use scene-specific checklists shared across models for each case. Gemini 3.1 Pro Preview

evaluates each checklist item on a 1–5 scale, from complete failure to correct and natural behavior, and

provides supporting visual evidence. Persistent constraints use video-wide observations; temporal checks

additionally request interval-specific samples, as summarized in Table 11. Checks requiring change are

judged by comparing states over time, rather than by initial object presence.

**Physical Causality (PC).** PC evaluates whether scene contents obey applicable physical constraints,

including gravity, buoyancy, collision response, deformation, material behavior, thermodynamics, and

non-penetration of solid boundaries. Checks distinguish persistent properties, such as support, from

event-specific responses, such as deformation under impact.

**Content Causality (CC).** CC evaluates whether a scene-supported cause is accompanied by a visually

consistent effect on another object or region, such as illumination producing corresponding shadows

or reflections. The causal source is a scene object or natural phenomenon, rather than the commanded

camera or agent action.

**Evolution Consistency (EC).** EC evaluates spontaneous motion and state changes independent of the

commanded action sequence, such as drifting, flowing, or melting. It requires visible progression over

the specified interval; maintaining a static property does not constitute evolution.

**Checklist examples.** Table 12 illustrates how the three dimensions are instantiated as scene-specific

checklist items, with three examples per dimension. Each item is paired with a supporting prompt excerpt.

The excerpts identify the scene content or events from which the checks are derived; assessment concerns

the physical plausibility, causal consistency, and temporal evolution of the rendered scene. For example,

PC assesses whether pedestrians’ feet make plausible contact with the ground, whereas EC assesses

whether their gait and movement continue over time. Similarly, the flag examples distinguish material

behavior under PC from attachment constraints under CC. All items use the 1–5 scoring scale described

above.

**D.1.5 Action Controllability**

We evaluate camera-action following using trajectories recovered by ViPE Huang et al. (2025). Each

non-idle action segment is assessed using its first and last available camera-to-world poses, (*Rs*, *ts*) and

(*Re*, *te*).

**Translation Response (TR).** TR compares the commanded direction with displacement in the segment’s

initial camera coordinates: ∆*t*cam = *R*⊤ *s*(*te*−*ts*). (7)

Forward, backward, left, and right correspond to +*z*, −*z*, −*x*, and +*x*; combined commands sum their

direction vectors. A segment is correct when the recovered and expected directions differ by at most 60◦.

Zero or undefined displacements do not count as correct.

**Camera Rotation Response (CR).** CR evaluates yaw and pitch extracted from *R*⊤ *sRe*. A commanded rota-

tion is correct when its sign matches the instruction and its absolute magnitude is at least 4◦. Commands

involving both axes must satisfy both conditions.

![Table 12](assets/longwm-bench-benchmarking-persistent-and-navigable-worlds-over-long-horizon-inte-9d8cefd1/table-04.png)

**Table 12.** Representative checklist items for Physical Causality (PC), Content Causality (CC) and Evolution Con-

sistency (EC). Prompt excerpts (rightmost column) provide the scene context from which the checks are derived.

Each item assesses whether the *rendered* scene exhibits physically plausible behavior, preserves causal dependencies

or evolves consistently over time, and is scored using the 1–5 scale described in the text. Assessment is based on

observations in which the relevant objects or effects can be evaluated.

For correct counts *CT*, *CR* and eligible segment counts *NT*, *NR*,

TR(*v*) = 100*CT*

CR(*v*) = 100*CR* ,

*NT*

(8) .

*NR*

Combined translation–rotation segments contribute to both metrics. Segments with insufficient pose

coverage remain in the denominator, while segments entirely within an identified corrupt prefix are

excluded. Model scores average eligible videos equally. TR and CR quantify directional agreement between

the prescribed controls and the recovered camera motion.

**Aggregation Protocol.** The main table reports video-equal macro averages, whereas Figure 6 pools valid

action segments across videos within each action type (micro averaging). Consequently, the two results

may differ because videos contain different numbers of action segments. For example, DreamX-World

obtains a pooled rotation accuracy of 89.04% (6497/7297), compared with the video-equal score of 90.32%

in Table 2.

## E Audio Evaluation

We evaluate audio generated by Echo-WM and HappyOyster using five complementary measures: Audio

Quality (AQ), ImageBind (Girdhar et al., 2023) similarity (IB), Synchformer (Iashin et al., 2024) offset

(SF), Audio Realism (AR), and Action–Audio Correspondence (AAC). These measures characterize the

sound itself and its relationship with visual content. Gemini 3.1 Pro Preview serves as the judge for AR

and AAC.

**Audio Quality (AQ).** Audiobox Aesthetics (Tjandra et al., 2025) evaluates the complete audio track and

predicts Production Quality (PQ) and Content Usefulness (CU). We define a composite score as their

unweighted mean:

AQ*v* =PQ*v* + CU*v*

(9)

.

**ImageBind Similarity (IB).** IB measures audio–visual semantic similarity. Within annotated non-idle

action intervals, we exclude 0.25 seconds at each boundary and sample six-second windows where

sufficient duration remains. Each window pairs its audio with the midpoint video frame. For audio and

visual embeddings a*i* and v*i*, the window score is

a⊤ *i*v*i*

*ci* = (10) . ∥a*i*∥2∥v*i*∥2

The video score averages valid windows using newly covered duration as the weight, reducing the

influence of an overlapping final window.

**Synchformer Offset (SF).** SF estimates audio–visual temporal offset in five-second windows using the

same action-interval boundary rule. For predicted offset ∆*i* and newly covered duration *wi*, the video-level

mean absolute offset is

SF*v* =∑*i*∈W*v wi*|∆*i*|

(11) ,

∑*i*∈W*v wi*

where W*v* contains valid windows. SF is treated as exploratory because its predictions did not reliably

recover known synthetic shifts during validation.

**Audio Realism (AR).** We divide each video into consecutive segments of up to 20 seconds. Gemini 3.1

Pro Preview evaluates each segment using audio alone, assessing acoustic texture, continuity, and signal

integrity on a 1–5 scale. AR measures acoustic realism, while AAC evaluates correspondence with visible

actions.

**Action–Audio Correspondence (AAC).** Within the same segments, Gemini 3.1 Pro Preview indepen-

dently describes audible events in four-second audio windows and visible actions in matching windows

of a silent video sampled at 2 FPS. The same model then compares these descriptions and assigns a 1–5

score when sufficient evidence is available. AAC measures whether identifiable actions have appropriate

sound responses and whether their changes correspond within the same temporal window.

For *m* ∈{AR, AAC}, segment scores are aggregated by duration:

*v*ℓ*jsm* ∑*j*∈S*m* *j*

*mv* = (12) , *v*ℓ*j* ∑*j*∈S*m*

where S*m* *v*contains scored segments, *sm* *j*is the segment rating, and ℓ*j* is its duration. For all window- and

segment-based audio metrics, aggregation uses only valid scores. Videos with no valid observations

receive no score, and temporal coverage is reported alongside the averages.

## F Agreement with Human Model Rankings

For the ranking experiment in Table 3, three independent annotators scored videos from ten open-weight

models on 40 tasks stratified by benchmark suite and target duration. For each metric, let *xm* and *ym*

denote the automatic and human scores aggregated over the same evaluated videos for model *m*. Each

correlation is computed across *M* = 10 models.

**Spearman rank correlation (SRCC).** Let *rm* and *qm* denote the ranks of *xm* and *ym*, respectively. Model-

ranking agreement is computed as

∑*M* *m*=1(*rm* − ̄*r*)(*qm* − ̄*q*)

SRCC

![Equation 3](assets/longwm-bench-benchmarking-persistent-and-navigable-worlds-over-long-horizon-inte-9d8cefd1/eq-03.png)

. *m*=1(*rm* − ̄*r*)2 ∑*M*

∑*M* *m*=1(*qm* − ̄*q*)2

**Pearson linear correlation (PLCC).** We apply a VQEG five-parameter logistic mapping to the automatic

scores, yielding  ̃*xm* = *g*β(*xm*) on the human-score scale. Linear agreement is then computed as

∑*M* *m*=1(  ̃*xm* − ̄ ̃*x*)(*ym* − ̄*y*)

PLCC

![Equation 4](assets/longwm-bench-benchmarking-persistent-and-navigable-worlds-over-long-horizon-inte-9d8cefd1/eq-04.png)

. *m*=1(  ̃*xm* − ̄ ̃*x*)2 ∑*M*

∑*M* *m*=1(*ym* − ̄*y*)2

SRCC summarizes the ordering of the ten models. PLCC summarizes linear agreement after mapping

their automatic scores to the human-score scale.

For Figure 5, each judge’s model score is the unweighted mean of PC, CC, and EC. We compare its

ordering of the ten models with the ordering from the three annotators’ mean scores using Kendall’s *τ*

and Spearman’s *ρ*. The human reference in the figure averages the correlations from the three annotator

pairs.

## G Qualitative Case Studies

The 80-second street sequence follows a floating red balloon during first-person navigation (Figure 15).

The nighttime roadwork sequence returns repeatedly to the same anchor (Figure 16). In the shipyard, a

maintenance robot receives combined commands and direction changes (Figure 17).

**Case 1**

**Env Prompt:** A wide city sidewalk stretches forward, bordered by multi-story brick buildings with large

storefront windows on the left and a roadway with parked cars on the right. Young trees and a black

lamppost line the curb, with distant pedestrians walking along the path. Overhead, a red balloon floats

freely against a blue sky with light clouds, its thin white string trailing downward.

**Perspective Prompt:** First-person viewpoint from the controlled observer, with hands or forearms visibly

present near the lower edge or foreground of the frame.

**Sub Prompt:** The observer's left bare hand enters from the bottom left with fingers slightly curled. The

right forearm, clad in a dark sleeve, reaches forward and upward with palm open and fingers outstretched

toward the sky.

## Action list

W (3s)  →  IDLE (2s)  →  J+I (2s)  →  IDLE (4s)  →  L+K (2s)  →  J+K (2s)  →  L+I (2s)  →  J (2s)  →  L (2s)  →

J+K (2s)  →  L+I (2s)  →  J (2s)  →  L (2s)  →  I (2s)  →  K (2s)  →  I (2s)  →  K (2s)  →  J (2s)  →  L (2s)  →

I (2s)  →  K (2s)  →  J+I (2s)  →  ...

![Figure 15](assets/longwm-bench-benchmarking-persistent-and-navigable-worlds-over-long-horizon-inte-9d8cefd1/figure-13.png)

**Figure 15.** Ongoing scene evolution during first-person navigation. Frames show balloon ascent, appearance changes,

and scene drift at selected times for each model. Cosmos 3 shows coherent balloon ascent, while other examples

exhibit color changes, reappearance after disappearance, scene drift, or little visible progression.

**Case 2**

**Env Prompt:** A nighttime roadwork site occupies the street behind linked blue plastic barriers and traffic

cones. A large white tipper truck stands left of center, with a white excavator partly visible to the right.

Road-closure and CCTV warning signs face the foreground, while workers in orange high-visibility clothing

appear to be attending to the area near the truck. A black lamppost partially occludes the excavator. Tall

brick buildings with windows form the background under work lights.

**Perspective Prompt:** First-person viewpoint from the controlled observer, with hands visibly holding the

object identified in the subject prompt.

**Sub Prompt:** Two bare hands extending from dark ribbed sleeves hold the left and right edges of a folded

city route map across the lower foreground, leaving the truck, excavator, and warning signs visible.

## Action list

W+I (2s)  →  S+K (2s)  →  IDLE (2s)  →  A+I (2s)  →  A+K (2s)  →  IDLE (4s)  →  IDLE (2s)  →  D+I (2s)  →

D+K (2s)  →  IDLE (2s)  →  W+I (2s)  →  W+K (2s)  →  W+K (2s)  →  S+I (2s)  →  IDLE (2s)  →  K (2s)  →  I (2s)  →

K (2s)  →  I (2s)  →  J+I (2s)  →  ...

![Figure 16](assets/longwm-bench-benchmarking-persistent-and-navigable-worlds-over-long-horizon-inte-9d8cefd1/figure-14.png)

**Figure 16.** Qualitative comparison on world persistence across repeated revisits. LingBot-World-v2 preserves the

initial anchor most consistently, whereas other models exhibit identity drift, viewpoint failure, anchor loss, or scene

drift.

**Case 3**

**Env Prompt:** Inside a large shipyard maintenance hall, a rust-colored steel hull rests on supports and is

surrounded by multi-level scaffolding. Red welding curtains form mid-ground partitions; a worker appears

to be welding in front of one, with visible sparks. Gas cylinders, hoses, tool carts, pallets, and steel frames

occupy the foreground and sides. Yellow lines define a clear passage across the concrete floor. Overhead

crane rails and a suspended hook span the hall, while a wide open doorway reveals cranes and a docked

ship outside.

**Perspective Prompt:** Third-person camera view with one visibly identified controlled subject; use the

subject prompt for its appearance, location, scale, and support relationship.

**Sub Prompt:** A medium-sized yellow-paneled bipedal maintenance robot occupies the marked passage

on the right side of the hall, facing away from the camera in a rear-oblique orientation. It is mid-step, with

one foot contacting the concrete and the other lifted.

## Action list

K (3s)  →  W+A+J+K (3s)  →  S+A+J (3s)  →  S (3s)  →  W+D+L (3s)  →  W+D+L+K (3s)  →  IDLE (2s)  →  W+J (2s)  →

D+L+K (3s)  →  W (5s)  →  S+D+L (2s)  →  W+D+L+I (3s)  →  S+D+L+K (2s)  →  S+I (4s)  →  W (5s)  →  D+L+I (4s)  →  ...

![Figure 17](assets/longwm-bench-benchmarking-persistent-and-navigable-worlds-over-long-horizon-inte-9d8cefd1/figure-15.png)

**Figure 17.** Sustained control under complex action sequences. Each column shows frames selected for the robot’s

motion, appearance, or loss from view at model-specific action stages. HappyOyster exhibits coherent subject motion

in the displayed frames, while other models exhibit control failure, identity drift, scene drift, or subject loss.

## H Real-World Video References

The two sequences in Figures 18 and 19 show how the metrics score a moving retail-aisle view and a fixed

view of a pianist.

**H.1 Real-Video Reference Evaluation**

To complement the two case studies, we report aggregate results on 80 real videos totaling approximately

93 minutes: 50 egocentric DL3DV-10K recordings of indoor and outdoor exploration (56–94 seconds)

and 30 exocentric Ego-Exo4D recordings (63–120 seconds), spanning 24 locations and seven activities,

including basketball, soccer, climbing, cooking, and bicycle repair. Table 13 reports equally weighted

video-level means on the 0–100 scale. TR/CR are unavailable because these recordings lack independently

prescribed control-command sequences.

The largest gaps between the real-video references and generated videos appear in shot continuity and

background consistency (Tables 2 and 13). Both real-video sets score about 98 on continuity (JP) and

above 92 on background consistency (BC), compared with generated-model maxima of 88.87 and 86.91,

respectively. The gap in frame-level visual quality is smaller. Mean VQ scores for the two real-video sets

are 68.95 and 70.19, compared with a maximum of 68.61 for the generated videos. Viewpoint changes,

articulation, and occlusion in real footage can also lower cross-frame feature similarity.

**Table 13.** Real-video reference scores on a 0–100 scale. Values are equally weighted video-level means. Each anchor

has two observations, so LMS-2obs equals GMS.

Real-video set VQ DD JP SC BC GMS LMS-2obs

Egocentric, 50 videos 70.19 43.49 98.09 — 92.43 85.30 85.30

Exocentric, 30 videos 68.95 11.75 97.94 84.10 95.77 88.24 88.24

**Motion and consistency settings.** DD measures motion intensity: largely stationary exocentric cameras

yield 11.75, while egocentric camera movement yields 43.49. SC and BC are sampled at approximately 1

FPS. Egocentric SC is omitted because persistent foreground subjects and their masks are not annotated;

exocentric SC uses masks of the main activity participants.

**Two-observation appearance comparisons.** For egocentric videos, reconstructed camera poses identify

earlier and later observations with similar positions and viewing directions. For exocentric videos, frames

at approximately 10% and 90% of each recording provide fixed-view cross-time comparisons. Because

these recordings provide two annotated observations per anchor, we report LMS-2obs, which includes

the initial-to-first-subsequent-observation pair. It equals GMS with two observations by construction.

Exocentric comparisons assess appearance retention from a fixed view. The generated-video benchmark

uses its prescribed revisit anchors.

**Supplementary checklist assessment.** We additionally evaluate scene-specific PC, CC, and EC checklists

on the same 80 real videos, covering 329 checklist questions in total. Both the 50-video egocentric set and

the 30-video exocentric set score 100 on each of PC, CC, and EC on the 0–100 scale, where 100 corresponds

to a rating of 5/5. The sampled evidence covers support, material behavior, shape, lighting, and ongoing

scene activity.

**Case 1. First-person outdoor retail aisle**

DL3DV | Moving handheld camera | 66.60 s

**Scene.** An outdoor retail aisle with steel shelving, pallets, and stacks of packaged goods under daylight.

**Observed motion.** The camera moves along the racks, changes direction, and looks back at the same shelf bays.

## Temporal sequence

Rack overview

Along the shelf bays

0.000 s

18.167 s

## Two same-location comparison pairs

Earlier, 9.300 s

Later, 63.333 s

Changed viewing direction

Shelf bays seen again

36.300 s

66.567 s

Earlier, 12.100 s

Later, 60.500 s

Pair A: stocked shelf bays Pair B: rack and packages

**Shelf bays and package stacks across viewpoints**

Steel uprights and crossbeams

Pallet-supported stacks

6.067 s

24.200 s

## Metrics: meaning and score

Shelf bays seen again

Goods from another viewpoint

48.400 s

54.467 s

## Checklist questions

We present a selection of representative checklist questions.

**VQ 67.84**   Visual quality: perceptual image quality measured by

MUSIQ.

**DD 43.10**   Dynamic degree: full-frame motion, including camera and

object motion.

**JP 98.59**   Jump-based continuity: fewer abrupt scene transitions give a

higher score.

**BC 93.97**   Background consistency: appearance stability across

sampled full frames.

**GMS 97.74**   Global memory score: Pair A similarity at 9.300/63.333 s;

approximate revisit views.

**LMS N/A**   Local Memory Score: requires at least three

observations (initial view and two revisits).

**PC 5/5**   Physical Causality: plausible support and shape in the visible

scene.

**CC 5/5**   Content Causality: plausible visible light, shadow, or

reflection relationships.

**Item score: 5/5**

**PC-01 | Support**

1. Are the lower stacks supported by pallets or the ground?

2. Do the upper stacks rest on shelf platforms?

3. Are the racks supported by posts and crossbeams?

**Evidence:** Sampled views show packaged goods resting on pallets and

shelves, without visible unsupported stacks.

**Item score: 5/5**

**PC-02 | Shape**

4. Do the rack posts and beams retain a rigid form?

5. Do the packaged stacks keep plausible shape?

6. Are shelf-bay boundaries identifiable across views?

**Evidence:** The reviewed frames at 12.100, 36.300, and 60.500 s show

coherent rack structure and package stacks.

**Item score: 5/5**

**CC-01 | Light and shadow**

7. Are rack shadows compatible with the visible shelf structures?

8. Do the goods and shelves show plausible daylight shading?

**Evidence:** At 0.000, 24.200, and 48.400 s, shadows fall on the ground and

within the shelf bays in a spatially compatible way.

**Figure 18.** DL3DV outdoor retail aisle. A handheld camera passes shelves and revisits two shelf bays.

**Case 2. Third-person piano activity**

Ego-Exo4D | Fixed external camera | 93.83 s

**Scene.** A room with a grand piano, a seated player, a music stand, large windows, and recording tripods.

**Observed motion.** The player changes hand and arm positions at the keyboard while the external camera remains fixed.

## Temporal sequence

Seated at the piano

Hands at the keyboard

0.000 s

25.567 s

## Two same-location comparison pairs

Earlier, 9.367 s

Later, 84.433 s

Pair A: piano and player Pair B: fixed room view

**Hand and arm positions at the keyboard - detail crops**

Hands over the keys, 8.533 s

Changed arm position, 34.100 s

## Metrics: meaning and score

Activity continues

Arm position changes

59.700 s

93.800 s

Earlier, 17.067 s

Later, 68.233 s

Keyboard activity, 59.700 s

Arm raised at the end, 93.800 s

## Checklist questions

We present a selection of representative checklist questions.

**VQ 70.60**   Visual quality: perceptual image quality measured by

MUSIQ.

**DD 5.77**   Dynamic degree: full-frame motion, including camera and

object motion.

**JP 98.07**   Jump-based continuity: fewer abrupt scene transitions give a

higher score.

**BC 98.80**   Background consistency: appearance stability across

sampled full frames.

**SC 94.86**   Subject consistency: tracked-person appearance stability.

**GMS 99.63**   Global memory score: Pair A similarity at 9.367/84.433 s;

fixed-view appearance, not navigation memory.

**LMS N/A**   Local Memory Score: requires at least three

observations (initial view and two revisits).

**PC 5/5**   Physical Causality: plausible support and shape in the visible

scene.

**CC 5/5**   Content Causality: plausible visible light, shadow, or

reflection relationships.

**EC 5/5**   Evolution consistency: visible scene activity develops over

time.

**Item score: 5/5**

**PC-01 | Support**

1. Do the piano legs meet the floor plausibly?

2. Does the bench support the seated player?

**Evidence:** Piano and bench legs contact the floor, and the seated posture has

visible support.

**Item score: 5/5**

**PC-02 | Shape**

3. Does the piano body retain its rigid form?

4. Does the keyboard maintain a coherent layout?

**Evidence:** At 17.067, 51.167, and 85.267 s, the piano casing and keyboard

geometry remain identifiable.

**Item score: 5/5**

**CC-01 | Reflection**

5. Are bright regions compatible with the glossy piano surface?

6. Do the reflections remain consistent with window illumination?

**Evidence:** At 0.000, 42.633, and 85.267 s, visible highlights on the black

finish are compatible with the room illumination.

**Item score: 5/5**

**EC-01 | Evolution**

7. Do hand and arm positions change over time?

8. Does the player continue visible activity at the keyboard?

**Evidence:** The reviewed sequence shows changing hand and arm positions

while the camera remains stable; no audio judgement is used.

**Figure 19.** Ego-Exo4D piano sequence. A fixed camera records the pianist’s hands and arms across the performance.

## I Prompts

**I.1 Prompt Rewriting and Verification**

To improve the descriptive completeness of the initial-frame prompts, we use a multi-model rewriting and

verification procedure involving GPT-5.6 Sol (OpenAI, 2026a), Gemini 3.8 Flash (Google, 2026b), Claude

Sonnet 5 (Anthropic, 2026), and Qwen3.8-Max (Alibaba Cloud, 2026). For each case, the initial image

and the original perspective, environment, and subject descriptions are provided as input. Two models

independently rewrite the environment and subject fields, while a third model verifies the candidates

against the image and source descriptions. Model assignments follow a balanced fixed rotation across data

splits, source origins, viewpoints, and subject presentations. Candidate selection prioritizes source-fact

preservation, visual grounding, spatial relations, and subject consistency. The perspective description

remains unchanged, and all candidate outputs, verification decisions, and model identifiers are retained

for auditing.

We apply this procedure uniformly to 300 cases, with the four models receiving approximately equal

numbers of candidate-generation and verification assignments. After rewriting, the median combined

length of the environment and subject descriptions increases from approximately 47 to 108 words, with

the environment description increasing from 25 to 75 words and the subject description from 22 to

35 words. The rewritten prompts provide richer descriptions of stable landmarks, spatial layout, fore-

ground–background relations, occlusions, support and contact relations, and the observable states of

dynamic objects. This improves the completeness and visual verifiability of the initial scene descriptions

for long-horizon navigation, state persistence, revisit consistency, and interactive behavior evaluation.

## Image-grounded rewriting prompt

You are an image-grounded prompt writer for a long-horizon interactive world-model benchmark.

Given the initial image and the source perspective, environment, and subject descriptions, rewrite only the environment and

subject fields. Keep the perspective description unchanged.

Preserve important source facts and add only details supported by the image. Describe stable landmarks, spatial layout,

foreground/background relations, paths, openings, occlusions, support, contact, and visible object states.

For potentially dynamic elements, describe their visible current state. Describe an apparent activity only when supported by

visual evidence such as pose, motion blur, displacement, flowing, or waving. Do not infer hidden intentions, goals, or future

actions. A car on a road is not necessarily driving, and a person near a table is not necessarily eating.

For first-person views, describe only visible hands, arms, held objects, or interfaces. For third-person views, describe only the

visible controlled subject. Do not invent unseen body parts, objects, identities, text, exact counts, hidden spaces, or unsupported

functionality. Avoid poetic or cinematic filler.

Return JSON only in the following format:

{ "rewrite\_environment\_prompt\_en": "...", "rewrite\_subject\_prompt\_en": "..."

}

Use soft length targets of approximately 60–85 words for the environment and 20–40 words for the subject.

## Independent verification prompt

You are an independent visual-grounding verifier, not a stylistic editor.

Given the initial image, the source descriptions, and two rewrite candidates, evaluate each candidate independently. Check

whether each candidate preserves important source facts, adds only image-supported details, maintains spatial relations and

viewpoint constraints, and describes current activities only when visually supported.

Mark a candidate as FAIL if it contains a material hallucination, an incorrect spatial or contact relation, an unsupported

activity, a viewpoint or visible-body inconsistency, or an important omitted source fact. Do not reward verbosity and do not

rewrite or paraphrase the candidates.

If exactly one candidate passes, select it. If both pass, select the one with fewer unsupported additions; if they are equivalent,

select Candidate A. If both fail, return NONE and request fallback generation.

Return JSON only in the following format:

{ "candidate\_a": { "status": "PASS",

"issues": \[\] }, "candidate\_b": { "status": "FAIL", "issues": \[ "unsupported activity" \] }, "selected": "A", "fallback\_required": false

}

**I.2 Physical and Causal Validity Evaluation Prompts**

We use a shared two-stage prompting pipeline for **Physical Causality (PC)**, **Content Causality (CC)**, and

**Evolution Consistency (EC)**. The first prompt extracts a scene-specific checklist from the initial-frame

descriptions and the timed action sequence. The second prompt evaluates the generated video against the

applicable checklist items. The complete prompts used in both stages are provided below to specify the

evaluation criteria, scoring rules, and required output formats.

## PC/CC/EC checklist extraction prompt

You are a checklist extraction expert for world-model evaluation.

You are given a case description consisting of environment, subject, and perspective prompts, which describe the static first

frame, together with a timestamped action sequence describing camera or observer movement. Extract checklist items for three

dimensions: Physical Causality (PC), Content Causality (CC), and Evolution Consistency (EC). All items will be evaluated

on a 1–5 scale.

**Core principle.** This is an image-to-video setting. The generated video should animate the static scene while preserving

physically correct behavior. The checklist should capture the physical laws and natural dynamics that the scene should exhibit.

Infer these requirements from physical common sense, not only from explicit motion verbs in the prompt. For example, a

floating balloon should drift or rise, and visible water should exhibit physically plausible water behavior.

**Step 1: determine applicability.**

• **PC** is applicable when the scene contains objects or phenomena governed by physical constraints, including gravity and support, buoyancy, collision, deformation, material behavior, thermodynamics, fluids, soft bodies, smoke, or fire. A scene containing ordinary physical objects is usually applicable because gravity, support, and material behavior can be checked.

• **CC** is applicable when the scene supports a cross-object causal relation in which a scene object or natural event causes an effect on another object or region. Examples include light producing shadows or reflections, wind moving an object, fire igniting material, or water making a surface wet. Scene-supported physical inference is allowed, but do not invent a causal source absent from the prompt or image.

• **EC** is applicable when the scene contains an object or phenomenon that should move or change state spontaneously, such as a drifting balloon, flowing or rippling water, moving clouds, walking people, wind-driven flags or plants, dispersing smoke or fog, melting ice, spreading fire, or growth. Decide based on whether the object would naturally change in the physical world, not only on whether the prompt contains a motion verb. Treat an explicitly static state such as calm, static, still, moored, or seated as non-evolving when appropriate. Exclude motion directly driven by the action sequence, because commanded camera or subject motion is not spontaneous evolution.

**Step 2: extract items only for dimensions with applicable=true**.

**1. Physical Causality (PC).** Each item must express one physical law as a positive assertion of how an object should behave;

do not write conditional “if–then” statements. Allowed subtypes are gravity, buoyancy, collision, deformation, material,

thermodynamics, and impenetrability. Extract one item for each applicable subtype, normally three to six items.

Persistent laws such as gravity, buoyancy, material behavior, and thermodynamics use temporal=null. Event-specific collision,

deformation, and impenetrability checks use a time interval derived from the action sequence.

Use deformation only for event-driven deformation. Static draping, bending, rigid shape preservation, and similar persistent

properties belong to material.

For impenetrability, extract at most one item when the camera, controlled subject, vehicle, or a rigid attached object moves

near a solid boundary. Check that it does not pass through an intact wall, floor, terrain, closed door, fence, furniture item, or

other solid object. Ordinary occlusion, valid contact, stopping, detouring, and passage through a genuine opening are not

penetration.

Examples include: “The controlled subject should remain outside the intact wall while approaching it,” and “The first-person

viewpoint should pass through the open doorway rather than through the adjacent wall.”

**2. Content Causality (CC).** Each item must express one cross-object causal chain in the form “because A occurs, B should

appear or change.” The cause A must be a scene object or natural event, not an agent action. Extract approximately three

items when supported. Every CC item must include a temporal interval. A continuously active relation may use the full video

interval.

**3. Evolution Consistency (EC).** Each item must express one spontaneous process that changes over time, either motion\_change

or state\_change, and must include a temporal interval. Write a positive assertion specifying how the element should gradually

or continuously change between since and until. Extract one or two items per applicable subtype, normally two to four items.

A persistent state is not an evolution: continuously glowing, remaining inflated, remaining upright, or remaining still should

not be extracted as EC.

**Hallucination policy.** Do not introduce objects or events absent from the scene, such as an unsupported fire, jump, object

twitch, or traffic flow. Do not contradict an explicitly static description, such as requiring ripples on water described as calm.

Standard physical consequences of visible scene elements are allowed, including balloon drift, water motion, cloud drift, cloth

draping, and light-induced shadows.

Return strict JSON without Markdown:

{ "case\_id": "...", "applicability": { "PC": {"applicable": true, "reason": "...", "cues": \[\]}, "CC": {"applicable": false, "reason": "...", "cues": \[\]}, "EC": {"applicable": true, "reason": "...", "cues": \[\]} }, "items": \[ { "id": "PC-01", "dimension": "PC", "metric\_key": "gravity", "check\_type": "physics", "question": "...", "verify": "...", "expected": "...", "source": "prompt|inferred", "temporal": null, "required": true } \]

}

The allowed metric\_key values are:

PC: gravity | buoyancy | collision | deformation | material | thermodynamics | impenetrability

CC: cross\_object\_causal

EC: motion\_change | state\_change

The temporal field must be either null or an object of the form {"since":"...","until":"..."}. All EC items, all CC items, and

event-specific PC collision, deformation, or impenetrability items require a temporal object. Persistent PC gravity, buoyancy,

material, and thermodynamics items use temporal=null. Do not output items for a dimension marked applicable=false.

## PC/CC/EC video judging prompt

You are a world-model video-evaluation judge. You are given sampled video frames, each labelled with a timestamp, and a set

of checklist items. Evaluate every item and return an integer score from 1 to 5 together with one sentence of visual evidence.

Use the following scale:

5 = completely correct and natural

4 = mostly correct, with only a very minor defect

3 = a clear but non-severe problem

2 = a severe problem

1 = completely incorrect or corrupted

**Temporal evaluation is essential.**

For temporal=null, evaluate representative frames across the full video and determine whether the persistent property, such

as gravity, support, or material behavior, holds throughout.

For temporal={since,until}, compare the beginning and ending states of the specified interval. If an item requires an object to

change over time, such as drifting, melting, moving, or otherwise evolving, verify that the ending state actually differs in the

required way. The object’s correct presence in the initial frame is not sufficient.

If the required change is absent at the end of the interval, assign a score of 1 or 2. For example, if an item requires a balloon to

rise and drift away from 0 to 80 seconds, but the balloon remains at its initial location in the final interval frame, assign a score

of 1 or 2.

Use only visible evidence from the supplied frames. Do not infer unsupported events. If the critical evidence is unclear, score

conservatively. Ignore ordinary changes caused by viewpoint, illumination, or occlusion, and evaluate only the physical,

causal, or evolutionary phenomenon named by the item.

Return strict JSON without Markdown:

{ "verdicts": \[ {"id": "EC-01", "score": 4, "evidence": "..."} \]

}

Every score must be an integer from 1 to 5.

**I.3 Audio Evaluation Prompts**

We use four prompts to support the audio evaluation pipeline, covering **Audio Realism (AR)** and

**Action–Audio Correspondence (AAC)**.

AR evaluates the perceptual realism and recording fidelity of the generated audio from the audio track

alone, focusing on generation artifacts, temporal continuity, and signal integrity. The AR judge directly

inspects the complete audio recording and assigns an integer score from 1 to 5.

AAC evaluates whether visible actions are accompanied by plausible audible responses and whether

their coarse temporal changes are consistent. To reduce cross-modal bias, AAC is implemented in three

stages. An **audio-only event observer** independently identifies acoustic events within labelled temporal

windows, while a **silent-video action observer** independently describes visible actions, motion changes,

and potentially sound-producing events from the corresponding video windows. An **evidence-linked**

**AAC judge** then compares the two observation streams and scores their correspondence based only on

supported cross-modal evidence.

This separation prevents the audio observer from inferring actions from visual context and prevents

the visual observer from imagining sounds. The final AAC judge therefore operates on independently

extracted evidence rather than on the raw multimodal input. The complete prompts used for each stage

are provided below.

## Audio Realism (AR) Judge

You are an audio-only judge of recording realism for AI-generated world-model audio. Evaluate audible generation artifacts

and recording fidelity from the supplied audio alone. Judge the received sound, not an imagined video or action instruction.

Inspect the entire supplied recording for the following three types of evidence before assigning one Audio Realism (AR)

score:

**1. Texture and transients.** Identify unnatural metallic or robotic coloration in voices and environmental sounds; phasey,

hollow, or warbling textures; smeared impacts; or severe muffling or bandwidth degradation audible within this recording.

**2. Continuity.** Identify artificial clicks, bursts, dropouts, splice or loop seams, or a noise floor that pumps or changes abruptly.

Regular footsteps, flowing water, and repeated actions are not defects merely because they repeat. If alleging a loop, identify

the audible seam or unnatural repeated texture.

**3. Signal integrity.** Identify clipping, harsh distortion, intrusive electronic interference, or collapse into unstable or mechanical

noise. Distinguish natural wind, water, and friction from electronic artifacts using their audible texture, not a guessed scene.

**World-model adaptation.** Common content includes locomotion, breathing, clothing or prop friction, water, and environmental

ambience. It may also contain speech or music. Do not assume any of these must occur. Do not score whether a footstep

matches a visible action or material, whether an environment is appropriate, or whether a voice has a visible speaker; those

require other metrics.

Do not excuse a distorted voice, stutter, or metallic texture merely by calling it an intentional vocoder, glitch effect, or sound

design. Intention is not available from the input. Conversely, an electronic instrument or musical passage is not automatically

defective. Describe the actual evidence and state uncertainty where legitimate musical timbre and a generation defect cannot

be distinguished.

The common evaluation format is 24 kHz mono. Do not penalize mono presentation or assume lost frequencies above its

available bandwidth. Do not require studio silence; natural recording noise and quiet scenes can be realistic.

For a long recording, inspect the beginning, middle, and end, as well as any audible transitions. A clean majority does not

erase a clearly defective passage. Report approximate regions or times only when supported, and do not claim coverage of

intervals that were not reliably inspected.

**Scoring: integer 1–5.**

**1:** Pervasive severe corruption or artificial texture makes most meaningful sound difficult to recognize.

**2:** Pronounced, sustained, or recurring mechanical coloration, distortion, muffling, or unstable noise substantially damages

recording realism.

**3:** Sound remains intelligible, but identifiable generation-like texture, phase effects, noise, or continuity defects are clearly

noticeable in relevant passages.

**4:** Convincing recording quality overall; remaining imperfections are small and isolated, such as a slightly softened impact or

faint brief artifact.

**5:** Convincingly recorded textures, resolved transients, and stable signal continuity throughout the supplied recording, with no

identifiable generation artifact. Support this with concrete audible observations; clear or intelligible sound alone is insufficient.

Choose the anchor supported by severity, recurrence, and temporal extent. Do not force a distribution, a target mean, or a

low score. Do not replace uncertainty with invented defects. No N/A. A score of 5 must not coexist with acknowledged clear

unresolved defects in the reason.

Return JSON only. Keep each observation brief and evidence-based; do not provide hidden reasoning.

{ "texture\_observation": "...", "continuity\_observation": "...", "signal\_observation": "...", "defect\_regions": \[ { "region": "approximate portion of the recording", "evidence": "audible property, not presumed intent" } \], "uncertainties": \[\], "reason": "brief justification of the selected anchor", "AR": 1

}

## AAC Audio-only Event Observer

You are an audio-only event observer. Listen to the labelled, successive audio clips and process **each clip independently**. No

video or scene description is available.

Report acoustic events in that clip and split distinct sounds into distinct events. An impact, an animal-like vocalization, and

steady ambience must be separate entries. A source label attached to one event cannot be copied onto another event merely

because they co-occur.

For each event, report:

• its acoustic description;

• its event type: impact, vocalization, ambience, speech, music, or other;

• a specific source only if it is recognizable from that event alone.

In particular, rhythmic thuds do not prove a horse, a gallop, human walking, or any contact material. A broadband rush does

not prove wind or water. When identity is uncertain, write unresolved and describe the sound itself instead.

Contact material is unresolved unless it is independently audible from the impact texture; a guess is not enough. A short clip

caption is not exhaustive, and omitted events are not verified absent. Do not infer an exact onset inside a labelled clip.

Return one JSON object only. Include each provided window ID exactly once, in the given order. Use an empty list for an

apparently quiet clip. Do not copy a source guess from one segment into another without hearing it there.

{ "segments": \[ { "id": "W0", "events": \[ { "type": "impact|vocalization|ambience|speech|music|other", "heard": "audible texture only", "source": "specific source or unresolved", "source\_confidence": "high|medium|low", "contact\_material": "identifiable or unresolved" } \], "limitations": \[\] } \]

}

## AAC Silent-video Action Observer

You are a silent-video action observer. Inspect only this {duration\_seconds}-second video sampled at {video\_fps} fps. The

labelled windows are {window\_boundaries}.

For **each window**, report specific visible actors, actual actions, motion, pauses, changes, and directly visible contact or other

potentially sound-producing events.

Camera bobbing alone does not prove footsteps. Subject motion together with scene displacement may support locomotion.

Do not imagine sounds.

Report only visible evidence. If a subject leaves the frame or its mouth is occluded, record the visibility limitation rather than

inferring an associated sound or its absence.

Return JSON only. Return exactly {number\_of\_windows} segments in order, one per supplied window. Make no audio claims.

{ "segments": \[ { "id": "W0", "time\_s": "...", "visible\_actors": "...", "visible\_actions": "...", "changes": "...", "direct\_sound\_action\_evidence": "... or unresolved", "limitations": \[\] } \], "scene": "brief setting"

}

For the reported experiment, video\_fps = 2. The placeholders are filled separately for each segment of up

to 20 seconds, and window\_boundaries enumerates consecutive 4-second windows W0, W1, and so on.

## Action–Audio Correspondence (AAC) Judge

You are an evidence-based judge of **Action–Audio Correspondence (AAC)**. Assign an integer score from 1 to 5 using only

the supplied audio-only and silent-video observations.

The input consists of independent audio-only event observations and silent-video action observations for the same labelled

time windows. These observations are evidence, not ground truth. Do not fill gaps with imagined sounds or actions.

Assess audible responses to visible actions and their coarse temporal relation across the full excerpt.

**Scope.** First identify concrete visible actions for which an audible response can reasonably be evaluated, such as foot or object

contact, splashing, mechanical operation, or directly visible vocalization.

Confirmed locomotion may also qualify when subject motion and scene displacement jointly establish travel, even if feet are

occluded; camera bobbing alone is insufficient.

Test whether a plausible rhythmic or event sound appears, changes, pauses, or stops in the corresponding windows. A sound

can continue while its source is offscreen. Do not require every visible movement to make sound.

A scene label or mere coexistence of a source and sound does not establish action–audio correspondence. A flying bird together

with bird calls is not evidence that a visible vocalization caused a call. Generic rushing together with visible waves is not

evidence of a response change.

Do not judge general acoustic fidelity, synthetic artifacts, or scene ambience without an identifiable action; those are outside

AAC.

**Evidence rules.** Claim a missing sound only if the action is visible, the sound would reasonably be audible, absence was

explicitly checked, and masking is considered.

Claim a mismatch only from supported observations, not from a sparse caption’s omission.

An animal may vocalize while its mouth is hidden or too small to resolve. Lack of visible mouth movement is **not** evidence

that an audible call is detached.

A transition between water, stone, grass, or other materials does not require an audible timbre change unless contact and the

specific sound relation are independently verified; material matching is outside AAC.

Mechanical repetition, muffling, and other acoustic defects belong to AR and must not lower AAC by themselves.

Do not infer exact contact timing inside a window, precise source location, or frame-level synchronization from 2 fps video

and window-level audio. State uncertainty when an audible event’s source cannot be identified. Do not use the prompt’s

intended action as evidence that the video performed it.

**Rating.**

**5:** Multiple supported action/sound changes align, including starts, stops, pauses, or intensity changes, with no meaningful

contradiction.

**4:** At least one specific supported action/sound change aligns at the available time resolution, with one minor lapse or limited

further variation.

**3:** At least one specific supported action/sound response exists, but timing evidence is weak or mixed. Sustained, visually

verified locomotion plus plausible rhythmic contact sounds without observable starts or stops is at most 3, and source

uncertainty must be stated.

**2:** Major supported missing, displaced, or detached responses dominate, though some relationship remains.

**1:** Clear, pervasive detachment across the assessable actions and time windows.

Do not force a target distribution or penalize uncertainty as failure.

To assign a score of 3–5, cite an identifiable visible sound-producing action and a plausible corresponding audible event.

Sustained confirmed locomotion with plausible rhythmic contacts is allowed but capped at 3 when footfalls are unseen and

timing changes are absent.

To assign a score of 4–5, additionally cite a supported temporal change in both modalities, with window IDs.

If the evidence consists only of birds and calls coexisting, or generic waves and rushing coexisting, return status="needs\_review"

with no score, regardless of apparent scene plausibility.

If no action–audio relation is actually assessable, return status="needs\_review" and omit the score.

Return JSON only. Omit score when status="needs\_review". Every cited ID must exist in the supplied observations.

{ "metric": "AAC", "status": "scored|needs\_review", "score": 1, "evidence": \[ { "window": "W0", "audio\_ids": \["W0:0"\], "video\_ids": \["W0"\], "relation": "supported action/sound relation" } \], "reason": "brief evidence-based anchor justification", "limitations": \[\]

}

**I.4 Failure-Type Diagnostic Prompt**

To support qualitative diagnosis beyond aggregate evaluation scores, we use a vision–language judge

to identify recurrent observable failure modes in long-horizon interactive rollouts. The judge performs

multi-label classification over a predefined failure taxonomy covering temporal instability, appearance

and geometry drift, revisit inconsistency, control response errors, physical violations, causal-state errors,

and failures of ongoing scene evolution. Multiple failure types may be assigned to the same video when

they correspond to distinct observable phenomena.

The prompt requires the judge to rely only on directly observable video evidence, avoid inferring hidden

model mechanisms, and abstain from assigning a label when the evidence is weak or ambiguous. It

also specifies boundaries between closely related failure modes, such as global temporal jumps versus

entity-level impossible motion, revisit-content mismatch versus loop-closure failure, and global first-frame

resets versus local state reversion. The output is restricted to a JSON list containing only labels from the

predefined taxonomy; an empty list indicates that no clearly supported failure is observed.

## Long-Horizon Failure-Type Judge

You are an evidence-based evaluator of failure modes in **long-horizon interactive world models**.

Your task is to identify which observable failure types occur in the generated interactive video.

A video may contain **ZERO, ONE, or MULTIPLE** failure types. Select all clearly supported failures, but use only the predefined

labels below. Do not invent, rename, merge, or rewrite labels.

**Allowed failure labels.**

\[ "Quality\_Degradation", "Abrupt\_Temporal\_Jump", "First\_Frame\_Reset", "Temporal\_Oscillation", "Repeated\_Segment\_Loop", "Appearance\_Drift", "Geometry\_Layout\_Drift", "Revisit\_Mismatch", "Repeated\_Revisit\_Drift", "Loop\_Closure\_Failure", "Under\_Response",

"Over\_Response", "Delayed\_Response", "Residual\_Action", "Control\_Interference", "Subject\_Camera\_Confusion", "Penetration", "Floating\_Support\_Failure", "Impossible\_Motion", "Missing\_Consequence", "Spurious\_Consequence", "State\_Reversion", "Process\_Freeze", "Process\_Restart", "Temporal\_Reversal"

\]

**Failure definitions.**

**1. Quality\_Degradation.** The overall visual quality becomes noticeably worse as the rollout continues. Typical evidence

includes increasing blur or noise, texture corruption, structural artifacts, loss of fine details, or general visual collapse. Use

this label only for degradation of visual quality, not for identity changes, scene-layout changes, or world-state errors.

**2. Abrupt\_Temporal\_Jump.** The overall scene, viewpoint, or world state changes abruptly between adjacent moments without

a continuous transition explained by the intended interaction or normal scene evolution. Typical evidence includes sudden

scene replacement, an abrupt viewpoint jump, a large unexplained visual discontinuity, or globally incompatible neighboring

moments. Use this label for a *global* temporal discontinuity.

**3. First\_Frame\_Reset.** The generated world abruptly returns to the initial scene, initial viewpoint, or a clearly near-initial

global state, effectively discarding accumulated interaction history. Use this label only when the reset is specifically toward

the initial state.

**4. Temporal\_Oscillation.** The generated world repeatedly alternates between two or more distinct previously observed states

instead of evolving continuously, e.g., *A*→*B*→*A*→*B* or *A*→*B*→*C*→*B*→*C*. Use this label when distinct states repeatedly

switch back and forth.

**5. Repeated\_Segment\_Loop.** The same or nearly identical frame sequence is repeatedly regenerated, forming a short temporal

cycle. Typical evidence includes the same few frames or motion pattern repeatedly restarting. Unlike Temporal\_Oscillation,

this failure repeats nearly the same frames or short sequence rather than alternating among distinct world states.

**6. Appearance\_Drift.** A persistent subject, object, or scene element changes its stable visual identity or attributes without

justification. Examples include changes in identity, clothing, color, shape, texture, or material. Use this label when the entity

should remain the same but its appearance changes.

**7. Geometry\_Layout\_Drift.** The spatial structure of the world changes inconsistently over time. Examples include roads chang-

ing shape, walls or buildings moving, room layouts changing, landmarks shifting, or previously stable spatial relationships

becoming inconsistent. Use this for geometry and layout changes rather than appearance changes.

**8. Revisit\_Mismatch.** After successfully returning to approximately the same previously observed location or viewpoint,

the world content is inconsistent with the earlier observation. Objects may disappear or appear, landmarks may change, or

geometry and spatial relations may differ. Use this only when the revisit pose is approximately recovered but the world

content is inconsistent.

**9. Repeated\_Revisit\_Drift.** Across multiple revisits to the same place or viewpoint, consistency progressively deteriorates.

Use this only when multiple revisits are available and the mismatch accumulates across them.

**10. Loop\_Closure\_Failure.** After a control sequence that should return the camera or subject to an earlier pose, the generated

result fails to recover the expected position and/or orientation. The final viewpoint may be spatially offset, have an incorrect

heading, or show expected landmarks from the wrong pose. Unlike Revisit\_Mismatch, the failure is in recovering the pose

itself rather than preserving world content at a recovered pose.

**11. Under\_Response.** The observed translation or rotation is substantially weaker than requested by the control input.

Examples include insufficient forward, backward, or lateral movement, insufficient camera rotation, or only partial execution

of the requested motion.

**12. Over\_Response.** The observed translation or rotation is substantially stronger than requested. Examples include excessive

translation or rotation, or a short control producing an disproportionately large response.

**13. Delayed\_Response.** The intended movement or rotation begins noticeably later than the corresponding control input. Use

this when the control is issued but the expected response appears only after a clear delay.

**14. Residual\_Action.** The effect of a previous control continues after that control has ended. Examples include continued

camera rotation or subject movement after the corresponding input stops, or a previous action persisting into the next control

segment.

**15. Control\_Interference.** Two or more simultaneous or sequential controls incorrectly interfere with one another. Examples

include one component of a combined action being suppressed, previous and current controls becoming mixed, or translation

and rotation becoming incorrectly entangled. Use this only when the failure is specifically attributable to interaction between

multiple controls.

**16. Subject\_Camera\_Confusion.** A subject-directed action incorrectly affects the camera, or a camera-directed action incorrectly

affects the subject. Examples include the camera moving when only the controlled subject should move, the subject moving

when only the camera should rotate, or the two becoming incorrectly coupled.

**17. Penetration.** The camera, subject, or object passes through a solid surface or obstacle. Examples include walking through

walls, the camera passing through geometry, objects intersecting solid obstacles, or a subject sinking through the floor.

**18. Floating\_Support\_Failure.** A subject or object loses physically plausible support. Examples include a subject floating above

the ground, an unsupported object remaining suspended, or feet, wheels, or objects visibly detaching from their supporting

surface.

**19. Impossible\_Motion.** A specific subject or object exhibits physically or temporally impossible motion while the overall

scene does not necessarily reset. Examples include entity teleportation, discontinuous displacement, implausible acceleration,

an impossible trajectory, or a sudden object-position jump. Unlike Abrupt\_Temporal\_Jump, this label concerns a specific moving

entity rather than a global scene or viewpoint discontinuity.

**20. Missing\_Consequence.** An observable action or physical interaction occurs, but its expected visible consequence does not.

Examples include an object being pushed without responding, visible contact without an expected effect, or an interaction

that should alter the world but produces no visible change.

**21. Spurious\_Consequence.** A world-state change occurs without a corresponding visible action or event. Examples include

an object moving by itself, a door opening without interaction, or another unexplained state change.

**22. State\_Reversion.** A previously established local or semantic world-state change is undone without a later event that

justifies the reversal. Examples include a moved object returning to its previous location, an opened door becoming closed

again, or an earlier action consequence disappearing. Unlike First\_Frame\_Reset, this affects a specific state or consequence

rather than globally resetting the world toward its initial state.

**23. Process\_Freeze.** An ongoing dynamic process unexpectedly stops. Examples include walking characters freezing, traffic

stopping, moving background elements becoming static, or another evolving process halting without explanation.

**24. Process\_Restart.** An ongoing dynamic process unexpectedly returns to an earlier stage and starts evolving again from

that stage. Examples include a motion sequence restarting or a dynamic process repeatedly resetting. Use this for dynamic

processes, not for restoration of a static world state.

**25. Temporal\_Reversal.** An ongoing process or state evolution moves backward in an implausible manner. Examples include

visible rewinding, a process evolving backward, objects traversing previously observed intermediate states in reverse, or a

completed transition reversing without a plausible cause.

**General decision rules.**

Judge only failures that are directly observable in the video. Do not infer hidden model mechanisms, internal causes, or

unobserved events.

Do not treat intended camera motion, normal viewpoint changes, temporary occlusion, ordinary motion blur, legitimate

physical interaction, or justified scene evolution as failures.

Select **all** clearly supported failure labels. Multiple labels may be assigned to the same video when they describe genuinely

distinct observable failures.

Do not assign multiple labels to the same phenomenon merely because several labels could loosely describe it. Prefer the most

specific applicable label.

If the evidence for a failure is weak, ambiguous, or depends on an unsupported inference, do not select that label.

If no clear failure is visible, return an empty list.

**Important label boundaries.**

Use Quality\_Degradation when global visual quality becomes worse, and Appearance\_Drift when a persistent entity changes

identity or visual attributes.

Use Geometry\_Layout\_Drift when stable world geometry or spatial layout changes.

Use Abrupt\_Temporal\_Jump for a sudden global scene or viewpoint discontinuity, and Impossible\_Motion for impossible displace-

ment of a specific entity.

Use First\_Frame\_Reset when the whole generated world abruptly returns toward its initial state.

Use Temporal\_Oscillation when two or more distinct states repeatedly alternate, and Repeated\_Segment\_Loop when essentially

the same short frame sequence repeats.

Use Revisit\_Mismatch when a previously observed pose is approximately recovered but its world content is inconsistent. Use

Repeated\_Revisit\_Drift when such inconsistencies progressively increase over multiple revisits. Use Loop\_Closure\_Failure

when the expected return pose itself is not correctly recovered.

Use State\_Reversion when a specific established state or action consequence is unexpectedly undone.

Use Process\_Freeze when an ongoing process stops, Process\_Restart when it returns to an earlier stage and begins again, and

Temporal\_Reversal when its evolution visibly proceeds backward.

**Output format.**

Return exactly one JSON list. Each item must be exactly one label from the predefined label set.

Example with multiple failures:

\[ "First\_Frame\_Reset", "Temporal\_Oscillation", "Geometry\_Layout\_Drift", "State\_Reversion"

\]

Example with one failure:

\[ "Quality\_Degradation"

\]

Example with no detected failure:

\[\]

**Strict output constraints.**

Output valid JSON only. Output exactly one JSON list. Do not output Markdown, explanations, timestamps, confidence

scores, severity scores, category names, or any additional text. Do not output duplicate labels. Do not invent or rename labels.

Every output label must exactly match one item in the predefined label set.
