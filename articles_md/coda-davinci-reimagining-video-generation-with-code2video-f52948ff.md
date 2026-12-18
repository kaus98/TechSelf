---
title: "Coda-DaVinci: Reimagining Video Generation with Code2Video"
source: "Hugging Face Daily & Monthly Papers"
source_id: "huggingface-papers"
category: "paper"
url: "https://arxiv.org/pdf/2611.26595"
author: ""
published: "2026"
fetched_at: "2026-12-17T10:37:15+00:00"
tags: []
---

# Coda-DaVinci: Reimagining Video Generation with Code2Video

_Original: https://arxiv.org/pdf/2611.26595_

Coda-DaVinci : Reimagining Video Generation with Code2Video

**Yiyan Ji**1,2,\***, Qixun Wang**3,2,\***, Yang Shi**3,2,\*,♠**, Zhuoran Zhang**3**, Yifan Xu**1**, Tengfei Liu**3**, Yuqi Tang**4, **Xiaohan Zhang**1**, Shujie Li**5**, Jiafu Tang**1**, Xuanyu Zhu**3**, Xinyu Liu**6**, Yan He**3**, Yushuo Guan**2**, Zihao** **Wang**2**, Xianghua Ying**3,†**, Shixuan Liu**7**, Haotian Wang**7,†**, Wenjing Yang, Zhaoxiang Zhang**1, **Yuanxing Zhang**2,♠**, Pengfei Wan**2**, Jiaheng Liu**1,†

1Nanjing University 2KlingAI Research 3Peking University 4Hong Kong University of Science and Technology 5University of Hong Kong 6Hong Kong University of Science and Technology 7Tsinghua University (Guangzhou)

∗Equal Contribution †Corresponding Author ♠Project Lead

Ñ Homepage § Code

Video generation

3D modeling Task Coding agent Rendered video

Task

(b) Basic code2video Workflow

Entity-specific 3D modeling

Environment & objects

Video generation

Task

3D-guided

Geometry + physics

Task routing

Human subject

Coding

agent

Coarse pose & motion

Final video Direct generation

Generated video

(a) Direct generation

(c) Coda-DaVinci Workflow with Task-adaptive Routing

Prompt binding

## A

Video generation

## A

target object

reference B

person Ref.

## B

Prompt + references

**Figure 1** | **Comparison of video generation workflows.** (a) Direct video generation. (b) Basic Code2Video workflows model the inputs as 3D scenes and render them into the final video. (c) Coda-DaVinci combines task-level routing with multi-granularity 3D modeling and generates prompts for subject binding.

**Abstract** | Code2Video uses agent-authored 3D proxies to guide video generation, enabling explicit control over structure and dynamics. However, how to construct proxies and prompts for optimal downstream quality and blinded human evaluation, we study proxy granularity, physics simulation, and prompting. The results reveal task-dependent trade-offs: coarse proxies favor natural motion, while medium-grained proxies favor between proxy-guided and direct generation, adapts modeling granularity to each entity, and coordinates simulation with proxy-grounded prompting. Its multi-agent harness preserves scene assets and guides repairs through visual inspection and independent review. Experiments demonstrate leading instruction following on

remains underexplored, as do the capabilities and limitations of this paradigm. Through controlled experiments consistency. Physics simulation and proxy-aligned prompting further improve average quality. Guided by these findings, we introduce **Coda-DaVinci**, a task-adaptive agentic framework for Code2Video generation that selects

## Coda-DaVinci

VTR and scene consistency on R2M, improved physical plausibility over direct generation, and higher visual realism than the compared Code2Video baselines. Long-video evaluations further show gains in event structure and consistency across successive interactions, while revealing limitations in transition stability and adherence to scene settings.

## 1. Introduction

Recent video generation models can synthesize realistic and visually appealing videos from text and reference media \[10, 15, 33, 35, 38\]. Yet following detailed instructions, preserving scene state over time, and producing physically plausible interactions remain challenging. Code2Video approaches, including VideoCoCo \[17\] and Code Video Model \[19\], address these challenges through executable scene programs. In this paradigm, a coding agent constructs and renders a 3D proxy whose structure and motion guide a video model in synthesizing the final video. This explicit scene representation helps maintain scene state across camera revisits, as shown in Figure 2(a).

The benefits of Code2Video depend on the task and on how the proxy is constructed and used. Scene programs provide precise control over layout and trajectories, but detailed modeling can introduce geometric or motion errors that may carry over to the final video. When motion naturalness is central and explicit scene control offers limited benefit, an imperfect proxy may yield less natural results than direct generation. Proxies for the same task can differ substantially in their level of detail. Physical interactions also require choosing between scripted motion and physics simulation. The synthesis prompt must then align the intended appearance and finer actions with the rendered proxy. These considerations raise two central questions: *How can we achieve the best video generation performance* *within the Code2Video paradigm, and how far can Code2Video extend the capabilities of video generation?*

We study these questions through controlled comparisons with blinded human evaluation on tasks involving scene revisitation, complex motion, and physical processes. The benefits of proxy guidance vary by task: improved consistency and instruction following can come at the cost of motion naturalness. Under matched settings, coarse proxies preserve more natural motion than detailed alternatives on motion-intensive tasks, while medium-grained proxies provide stronger consistency when physics simulation is required. Prompts written by the coding agent outperform the tested external enhancement strategy in pooled scores. Among the tested configurations, medium-grained proxies combined with physics simulation and agent-authored prompts achieve the highest pooled performance.

Guided by these findings, we introduce **Coda-DaVinci**, a task-adaptive agentic framework for Code2Video generation as shown in Figure 1. Coda-DaVinci selects 3D modeling when precise scene or motion control is needed and favors direct generation for natural body movement when explicit control is unnecessary and proxy animation risks stiffness. For modeled scenes, it uses medium-grained proxies for environments and structured objects, coarse proxies for human subjects, and Blender simulation for supported physical interactions, as shown in Figure 2(b). The agent inspects the proxy before writing a synthesis prompt that links appearance references to proxy entities and specifies finer human actions. A multi-agent harness preserves the scene workspace across revisions and successive requests, supports visual inspection, and uses an independent acceptance agent to identify unmet requirements for repair.

Experiments show that Coda-DaVinci leads the compared methods in instruction following on VTR \[12\] and scene consistency on R2M \[8\]. It also improves physical plausibility over direct generation on World Models’ Last Exam in Physics \[7\] and outperforms Code2Video baselines in visual realism on the T2AV-Compass subset \[3\], approaching direct generation. We also examine agent–generator pairings and rendering engines; Blender offers higher quality than Three.js at greater token cost.

Coda-DaVinci : Reimagining Video Generation with Code2Video

Task: Blow fallen leaves off the steps as the camera moves away and returns.

Seedance Generated video

Codex + Blender 3D proxy

Time

Generated video

0.5 s

12 s

24 s

## Leaves reappear

## (a) Scene consistency across camera motion

Task: Slice a rice cake wrapped in a leaf, then peel back the wrapper.

Seedance Generated video

Codex + Blender 3D proxy

Time

Generated video

3 s

5 s

7 s

**(b) Task-adaptive routing for selective 3D modeling**

## Coda-DaVinci (Ours)

3D proxy

Generated video

## Coda-DaVinci (Ours)

3D proxy

Generated video

**Figure 2** | **Selective 3D modeling.** Each method pairs 3D proxy frames with generated video frames at 3, 5, and 7 seconds. Codex + Blender and VideoCoCo explicitly model hands and arms. Coda-DaVinci models the objects involved in cutting and unwrapping, while leaving detailed hand articulation to the video generator.

Long-video and multi-turn evaluations show gains in long-form structure and scene consistency over direct continuation, but lower transition stability and setting adherence.

Our main contributions are threefold:

- We systematically analyze proxy granularity, physics simulation, and prompting, deriving task-dependent guidelines for proxy construction and video synthesis.

- We introduce **Coda-DaVinci**, a task-adaptive agentic framework that coordinates selective 3D modeling and proxy-grounded synthesis, supported by a persistent scene workspace and visual feedback.

- We empirically characterize Code2Video’s capabilities and limitations across tasks, agent– generator pairings, rendering engines, and long-video settings, revealing trade-offs in visual quality, consistency, and token cost.

Coda-DaVinci : Reimagining Video Generation with Code2Video

## 2. Related Work

**Video Generation.** Recent advances in video generation have substantially improved visual fidelity, motion quality, and text–video alignment \[10, 14, 15, 25, 33, 34, 36–38, 41, 42\]. Building on this progress, recent work increasingly emphasizes reliable instruction following, spatiotemporal consistency, and physical plausibility. TempAct \[39\] improves adherence to temporally complex instructions through planner–executor reinforcement learning. To maintain visual consistency over longer sequences, Context Forcing \[4\] combines long-context supervision with slow–fast memory, while LongLive-RAG \[11\] retrieves previously generated video latents to mitigate identity drift. MM- PhysVideo \[21\] improves physical plausibility by jointly modeling RGB video with semantic, geometric, and trajectory cues. Despite these advances, reliably following complex instructions, maintaining spatiotemporal consistency, and generating physically plausible dynamics remain challenging.

**Code2Video.** Code2Video generation uses executable programs to control visual content and motion, enabling targeted editing. The Code2Video framework \[5\] targets educational videos, and MoVer \[27\] guides motion graphics refinement through spatiotemporal verification. StoryBlender \[16\] produces consistent 3D storyboards using persistent scene memory and engine-based verification, while SimWorlds \[23\] constructs dynamic Blender scenes through planning, coding, and verification. For proxy-guided synthesis, GPT4Motion \[26\] uses Blender-simulated motion cues to guide diffusion models. VideoCoCo \[17\] guides video generation with Blender-rendered spatiotemporal drafts, while Code Video Model \[19\] combines Three.js proxies with early-step conditioning to preserve structure and reduce synthetic-appearance leakage.

## 3. Empirical Analysis

### 3.1. Code2Video Pipeline Formulation

Given an input prompt *𝑥*with optional image or video references *𝑟*, a coding agent A constructs a proxy video  ̃*𝑣*. A video-generation model G then produces the final video *𝑣*conditioned on the proxy and a generation prompt *𝑞*: ̃*𝑣*= A(*𝑥, 𝑟*)*,* *𝑣*= G( ̃*𝑣, 𝑞, 𝑟*)*,* (1)

where *𝑞*is either the original prompt *𝑥*or an enhanced version produced by the coding agent A or an external model.

To address the central questions raised in Section 1, we examine how different proxy construction and prompting strategies affect video quality across tasks.

### 3.2. Evaluation Setup

**Analyzed Components and Baselines.** We analyze three design factors and combine their labels to denote experimental configurations (e.g., `G1/P1/PE2`). Implementation details are provided in Appendix B.1.

1. **Proxy granularity (**G**):** G0, G1, and G2 denote coarse, medium, and fine geometry and motion, respectively. 2. **Physics requirements (**P**):** P1 requires Blender’s built-in physics simulation; P0 leaves its use optional. 3. **Prompt enhancement and proxy alignment (**`PE`**):** PE0 applies no additional enhancement; PE1 uses MiniMax H3-Context-IR \[28\] to enrich the prompt; and PE2 requires the coding

Coda-DaVinci : Reimagining Video Generation with Code2Video

agent itself to specify subject–color bindings in the prompt and add complementary appearance details based on the constructed proxy.

We use Seedance 2.5 as the direct generation baseline, conditioned on the original prompt and optional references.

**Visualization of component implementations.** Figure 3 compares proxy videos with their generated outputs. The G0–G2 rows illustrate changes in geometry and articulation, while the PE0–PE2 rows illustrate different prompting strategies. The two physics examples use different proxy configurations and do not isolate the physics requirement. For each configuration, we uniformly sample eight timestamps over the shared video interval and align proxy and generated frames at identical timestamps to inspect the transfer of placement, motion, interactions, and appearance.

**Tasks.** Our evaluation covers three task categories:

1. **WorldMemBench:** Scene revisitation, evaluating consistency on return visits. 2. **VGIF-Bench:** Complex instruction following involving human or object motion and interactions. 3. **Principia:** Physical process simulation, which evaluates videos depicting physical phenomena.

**Evaluation metrics and protocol.** Experts score each video on four dimensions under a blinded protocol using {0*,* 1*,* 2*,* 3} (higher is better).

1. **Consistency:** Temporal consistency within the generated video and consistency with the input reference. 2. **Instruction following:** The extent to which the generated video satisfies the input instruction. 3. **Physical plausibility:** The physical plausibility of the depicted motion, interactions, and processes. 4. **Naturalness and visual realism:** The perceived naturalness of motion and overall visual realism.

The implementation details of the empirical analysis are in Appendix B.1.

**Samples and aggregation.** The evaluation set comprises 94 cases from WorldMemBench (33), VGIF-Bench (29), and Principia (32). In Table 1, we report per-metric means over the available ratings for each configuration, pooling cases across benchmarks for the Average columns. Execution environment errors reduced the coverage of `G1/P1/PE1` to 80 cases, including 18 from Principia. For `G0/P0/PE0`, one missing VGIF-Bench consistency rating yields 93 valid ratings for this metric; the other metrics cover all 94 cases. Four-metric means are computed over cases with complete ratings.

**Paired comparisons and scope.** Tables 2 and 3 use each configuration pair’s common cases with complete ratings on all four metrics. For each metric, we average per-case score differences over this shared subset, equivalently subtracting the two means on the same subset. Mean averages these four differences. Calculations precede rounding, so the deltas need not equal subtraction of Table 1’s displayed values. These results describe quality on common successful cases, not performance including generation failures. Raters, run batches, and retry budgets are not fully matched, so comparisons are descriptive. PE2 evaluates prompt construction and subject–color binding jointly.

### 3.3. Evaluation Results

Table 1 summarizes the results across configurations and benchmarks. We focus on trends that recur across settings and evaluation dimensions. Figure 4 visualizes available-case trends within each benchmark; paired comparisons below account for differences in case coverage.

Coda-DaVinci : Reimagining Video Generation with Code2Video

0.00 s 1.12 s 2.29 s 3.42 s 4.54 s 5.67 s 6.83 s 7.96 s

**G0**

0.00 s 1.12 s 2.29 s 3.42 s 4.54 s 5.67 s 6.83 s 7.96 s

**G1**

0.00 s 1.12 s 2.29 s 3.42 s 4.54 s 5.67 s 6.83 s 7.96 s

**G2**

0.00 s 1.12 s 2.29 s 3.42 s 4.54 s 5.67 s 6.83 s 7.96 s

**P0**

0.00 s 1.12 s 2.29 s 3.42 s 4.54 s 5.67 s 6.83 s 7.96 s

**P1**

0.00 s 1.12 s 2.29 s 3.42 s 4.54 s 5.67 s 6.83 s 7.96 s

**PE0**

0.00 s 1.12 s 2.29 s 3.42 s 4.54 s 5.67 s 6.83 s 7.96 s

**PE1**

0.00 s 1.12 s 2.29 s 3.42 s 4.54 s 5.67 s 6.83 s 7.96 s

**PE2**

**Figure 3** | **Qualitative visualization of component configurations.** Within each group, the upper sequence examples labeled P0 and P1 in the image actually correspond to `G1/P1/PE1` and `G0/P1/PE0`, respectively. Both require physics simulation and differ in granularity and prompting; they are illustrative examples, not a controlled P0/P1 comparison.

shows the proxy and the lower sequence shows the generated video at the same eight timestamps. The physics

Coda-DaVinci : Reimagining Video Generation with Code2Video

## (a) WorldMemBench

## (b) VGIF-Bench

3.0

2.76 2.80 2.75

2.80

2.80

2.76

2.66

2.42

2.5

1.96 1.94

2.0

1.74

1.5

1.0

0.5

0.0 G0 G1 G2 P0 P1 PE0 PE1 PE2

G0 G1 G2 P0 P1 PE0 PE1 PE2

## Granularity

## Physics

## Prompting

## Granularity

fixed P1 / PE0

fixed G1 / PE0

fixed G1 / P1

fixed P1 / PE0

fixed G1 / PE0

## (c) Principia

2.77 2.84 2.80

2.84 2.84

2.84

2.77

2.60

2.34

2.21

1.84 1.94

1.94

G0 G1 G2 P0 P1 PE0 PE1 PE2

## Physics

## Prompting

## Granularity

## Physics

## Prompting

fixed G1 / P1

fixed P1 / PE0

fixed G1 / PE0

fixed G1 / P1

**Figure 4** | **Effects of proxy granularity, physics simulation, and prompt enhancement on three benchmarks.** Each bar averages the four scores (C/I/P/N) for one configuration and benchmark in Table 1. From left to right, the groups vary granularity at fixed `P1/PE0`, physics requirements at fixed `G1/PE0`, and prompting at fixed `G1/P1`, sharing `G1/P1/PE0` as a reference. These are available-case summaries: `G1/P1/PE1` uses 18 Principia cases, whereas the other configurations shown use 32. Matched comparisons are reported separately in Tables 2 and 3.

**Table 1** | Human evaluation using all available ratings on three benchmarks and per-metric averages over their pooled cases. C/I/P/N denote consistency, instruction following, physical plausibility, and naturalness and visual realism. Sample sizes vary as specified in the evaluation protocol; `G1/P1/PE1` covers only 80 of 94 cases. Bold marks column maxima. Blue/red shading indicates scores above/at or below direct generation; darker shading denotes larger differences.

## WorldMemBench VGIF-Bench Principia

## Average

C↑ I↑ P↑ N↑ C↑ I↑ P↑ N↑ C↑ I↑ P↑ N↑ C↑ I↑ P↑ N↑ **Configuration**

2.483 1.828 **2.207 2.000** Direct generation 2.182 1.242 2.485 2.333 2.562 2.406 2.000 2.156 2.404 1.819 2.234 2.170

`G0/P0/PE0` 2.758 **3.000** 2.606 2.455 2.429 2.276 1.897 1.414 2.969 2.938 2.562 2.594 2.731 2.755 2.372 2.181 `G1/P0/PE0` 2.606 **3.000** 2.576 2.455 2.969 **3.000** 2.656 2.719 2.690 2.207 1.448 1.034 2.755 2.755 2.255 2.106 `G2/P0/PE0` 2.788 **3.000** 2.606 2.455 2.552 2.069 1.448 1.000 2.906 2.875 2.531 2.562 2.755 2.670 2.223 2.043 `G0/P1/PE0` 2.606 2.970 2.758 **2.697** 2.681 2.755 2.372 **2.255** 2.448 2.276 1.759 1.345 2.969 2.969 2.531 2.625 `G1/P1/PE0` **2.818 3.000 2.788** 2.606 2.969 2.938 2.688 **2.781** 2.586 2.276 1.690 1.207 2.798 2.755 2.415 2.234

`G2/P1/PE0` 2.727 **3.000** 2.727 2.545 2.969 2.938 **2.750** 2.562 2.414 2.241 1.379 0.931 2.713 2.745 2.319 2.053 `G1/P0/PE1` 2.455 2.970 2.636 2.606 2.414 2.172 1.345 0.897 2.062 2.469 2.438 2.281 2.309 2.553 2.170 1.968 `G1/P0/PE2` 2.788 **3.000** 2.576 2.545 2.586 2.310 1.448 1.034 2.938 2.969 2.531 2.656 2.777 2.777 2.213 2.117 `G1/P1/PE1` **3.000 3.000** 2.111 2.278 2.182 2.697 2.515 2.273 2.724 2.897 1.828 1.379 2.562 2.837 2.175 1.950 `G1/P1/PE2` **2.818** 2.970 2.727 2.515 **2.966 2.931** 2.034 1.448 **3.000 3.000** 2.500 2.594 **2.926 2.968 2.436** 2.213

**Observation 1: Favorable and Challenging Scenarios of Code2Video**

Code2Video most consistently improves **consistency** and **instruction following** over direct generation. Its weaknesses concern **physical plausibility**, **motion fluency**, and **realism** on **VGIF-Bench**, with extensive human and object motion.

Under PE0, all six configurations outperform Seedance on all four dimensions on WorldMemBench and Principia (Table 1). On VGIF-Bench, all improve instruction following but score lower in physical plausibility, naturalness, and realism, with mixed consistency results. All six also outperform Seedance in consistency and instruction following averaged over samples from the three benchmarks.

Coda-DaVinci : Reimagining Video Generation with Code2Video

**Observation 2: Granularity Trade-offs**

With PE0 fixed, higher modeling and motion detail does not necessarily improve video quality. Coarse proxies (G0) favor **naturalness and physical plausibility** on VGIF, while medium-grained proxies (G1) achieve the highest or tied-highest **consistency** across all three benchmarks under P1.

Table 1 shows that, with PE0 fixed, G2 never exceeds G1 in naturalness and realism across benchmarks and physics settings. On VGIF-Bench, G0 leads the three granularities in physical plausibility and naturalness under both physics settings. Manual inspection attributes this advantage primarily to leaving limb motion and fine details to the video generator, reducing stiffness inherited from detailed proxy animation. Under P1, G1 improves consistency over G0 on WorldMemBench and VGIF while tying on Principia.

**Observation 3: Benefits of Physics Simulation**

On each pair’s common complete-case subset, explicit physics requirements (P1) improve the **four-metric mean over cases pooled from the three benchmarks** across all five tested comparisons. Gains are more consistent in **physical plausibility** and **naturalness and realism** than in **consistency**.

**Table 2** | Paired P1-minus-P0 score changes on common cases with complete ratings, pooled across three benchmarks. Sample sizes are 93 for `G0/PE0`, 80 for `G1/PE1`, and 94 otherwise. Mean averages C/I/P/N changes. Differences are computed before rounding.

## Comparison Config. C I P N

`G0/PE0` -0.054 0.000 0.000 +0.075 +0.005 `G1/PE0` +0.043 0.000 +0.160 +0.128 +0.082 `G2/PE0` -0.043 +0.074 +0.096 +0.011 +0.035 `G1/PE1` +0.200 +0.250 +0.062 +0.012 +0.131 `G1/PE2` +0.149 +0.191 +0.223 +0.096 +0.165

P1-P0

## Mean

Table 2 shows higher four-metric means and naturalness and realism scores in all five comparisons on their respective common complete-case subsets. Physical plausibility and instruction following improve or remain unchanged, whereas consistency changes in both directions. `G1/PE2` has the largest reported gains in the four-metric mean and physical plausibility; the differing sample subsets preclude interpreting this ranking as a controlled interaction effect.

**Observation 4: Benefits of Agent-guided PE**

With G1 fixed, paired comparisons on common complete cases show higher pooled scores for PE2 than PE1 in all four metrics under both physics settings. Under P1, PE2 also improves the four-metric mean over PE0, with gains in **consistency**, **instruction following**, and **physical** **plausibility**.

**Table 3** | Paired score changes from PE2 at fixed G1, pooled across three benchmarks. Each row uses that pair’s common complete cases: 80 for PE2-PE1 under P1, and 94 for the other rows. Mean averages C/I/P/N changes. Differences are computed before rounding.

## Comparison Config. C I P N

`G1/P0` +0.468 +0.223 +0.043 +0.149 +0.221 PE2-PE1 `G1/P1` +0.350 +0.125 +0.238 +0.162 +0.219

`G1/P0` +0.021 +0.021 -0.043 +0.011 +0.003 PE2-PE0 `G1/P1` +0.128 +0.213 +0.021 -0.021 +0.085

## Mean

Coda-DaVinci : Reimagining Video Generation with Code2Video

Table 3 confirms that PE2 outperforms PE1 in all four metrics on their shared cases under both physics settings. The PE2-PE1 comparison under P1 uses 80 cases; the other three comparisons use 94. Relative to PE0, PE2 yields a larger four-metric gain under P1, improving consistency, instruction following, and physical plausibility despite a slight decline in naturalness and realism. Figure 5 shows how the effect of prompt enhancement varies across benchmarks at fixed G1. On VGIF-Bench, switching from PE0 to PE2 raises the four-metric mean by 0.405 points under P1, while the mean is unchanged under P0. On WorldMemBench and Principia, the same switch slightly lowers the mean under P1.

P0   Simulation optional P1   Simulation required

## (a) WorldMemBench

## (b) VGIF-Bench

3.0

2.8

2.6

2.4

2.2

2.0

1.8

1.6 PE0 PE1 PE2

PE0 PE1 PE2

## (c) Principia

PE0 PE1 PE2

**Figure 5** | **Prompt enhancement under two physics settings at fixed** G1. Each point averages the four scores (C/I/P/N) for one benchmark and configuration in Table 1. Dashed lines with open circles denote optional physics simulation (P0); solid lines with diamonds denote required simulation (P1). These are available-case summaries, not uniformly matched comparisons: `G1/P1/PE1` uses 18 Principia cases, while the other configurations use 32.

**Observation 5: Best Reported Overall Configuration**

In the available-case summaries, `G1/P1/PE2` achieves the **highest reported four-metric mean** **over cases pooled from the three benchmarks**, together with the highest corresponding consistency, instruction-following, and physical-plausibility averages.

The available-case scores in Table 1 place `G1/P1/PE2` first in the four-metric mean and in consistency, instruction following, and physical plausibility. Its naturalness and realism score exceeds Seedance but trails `G0/P1/PE0`. This is a descriptive ranking under unequal case coverage; the paired comparisons in Tables 2 and 3 provide the corresponding component-level evidence.

### 3.4. Empirical Answers and Workflow Insights

The above empirical observations provide the following answers to the two central questions.

## Answers to the Central Questions

1. **How far can Code2Video extend video generation?** Code2Video most consistently improves consistency and instruction following over direct generation, with broader gains on scene revisitation and physical-process simulation. Its benefits remain task-dependent: complex human and object motion on VGIF-Bench still presents weaknesses in physical plausibility, naturalness, and realism. 2. **How should the two models’ strengths be combined?** Coding agents should specify essential scene structure and dynamics, while video-generation models realize appearance and fine motion. The configuration with the highest available-case mean, `G1/P1/PE2`, combines medium-grained proxies, required physics simulation, and agent-guided prompt

Coda-DaVinci : Reimagining Video Generation with Code2Video

Execution harness & shared workspace

Task-adaptive proxy construction

Task routing

G1 · Scene & objects

Scene code

Instruction+references

Ball rolls into boxes; a person watches.

Delegate code Assemble assets

Rigid bodies + collision geometry

Blender physics

Trajectory Calculation Collision Deformation Causal Prediction Push Fall Contact

3D-guided

Scene and motion

Control

Lead Agent

Proxy-grounded synthesis

Direct generation

Map subject references

Follow proxy motion

Action & prompt Appearance references

Add fine human action

Synthesis prompt

Appearance refs Video model Candidate video

Direct prompt + references

Review & repair

Corresponding-frame review

G0 · Human subject

Proxy view Generated

Criteria review

Position & heading control

Task success

Human motion Scene consistency Visual quality

Inspect

Accepted video

Task requirements met

Localize & repair

Proxy: scene code Synthesis: prompt / refs

Synthesis error: revise prompt / refs

**Figure 6** | **Overview of Coda-DaVinci.** Coda-DaVinci combines task-adaptive proxy construction with proxygrounded video synthesis. The harness maintains the working scene and supports visual feedback throughout generation.

enhancement. The advantages of coarse proxies on motion-intensive tasks further motivate adapting the allocation of control to the task.

**Workflow Design Insights.** These findings motivate three coordinated workflow choices: adapt modeling and motion-control granularity to each entity, favoring coarse proxies for human motion and medium-grained proxies where structural consistency matters; selectively invoke Blender’s built-in physics engine for interactions the proxy can meaningfully simulate; and coordinate proxy construction with prompt enhancement by establishing subject–color bindings during modeling and explicitly describing these bindings alongside the proxy’s geometry, motion, and simulated behavior in the generation prompt.

## 4. Method

We introduce **Coda-DaVinci**, a task-adaptive agentic framework for code2video generation. Coda- DaVinci selects a generation path based on task requirements and applies the corresponding modeling and prompting skills. An execution harness coordinates scene construction and video synthesis, using visual feedback to guide revisions, as shown in Figure 6.

### 4.1. Task-Adaptive Proxy Construction

**Route selection.** Based on the input instruction and reference media, Coda-DaVinci selects 3D modeling for tasks requiring precise control over scene structure or motion. For tasks centered on natural body movement, it selects direct video generation when explicit control is unnecessary and simplified proxy animation could introduce stiffness. Both routes support video synthesis, with Blender tools additionally enabled for 3D modeling.

**Modeling granularity.** We encode the entity-wise policy from the preceding analysis in modeling skills: G1 for environments and structured objects, and G0 for human subjects. The scene code specifies overall human movement, while the synthesis prompt describes finer actions. The agent

Coda-DaVinci : Reimagining Video Generation with Code2Video

simulates requested physical interactions when they can be meaningfully represented in Blender.

### 4.2. Proxy-Grounded Video Synthesis

**From proxy to synthesis prompt.** After constructing the proxy, the agent inspects the rendered sequence and revises the scene code when the depicted events deviate from the request. Guided by the synthesis skill, it then uses the inspected proxy to write a prompt describing the intended final video. The prompt links subject descriptions to the corresponding proxy entities and appearance references, follows the actions depicted in the proxy, and specifies the visual details and subtle movements to be synthesized.

**Video synthesis.** Before synthesis, the harness checks that the proxy video and its shot description correspond to the same render and resolves subject references. The generation tool then passes the prompt, proxy video, and associated reference media to the video model, which produces a candidate video. The direct-generation path uses the same synthesis stage without a proxy, supplying a task-derived action and camera prompt with the available references.

### 4.3. Harness Design and Visual Feedback

**Workflow execution.** The harness provides a shared Blender workspace and tool interfaces. A lead generation agent coordinates execution and can delegate separable modeling tasks to coding subagents. Each assignment specifies how a component should fit into the scene, and returned assets are then integrated and inspected in context. The workspace preserves this work across revisions, allowing subagents to continue refining their components and supporting asset reuse in later video extensions.

**Visual feedback.** Visual inspection covers both the proxy and the generated video. For code2video outputs, the harness displays generated frames alongside the corresponding proxy views to help identify the source of discrepancies. Proxy errors lead to scene revisions, while discrepancies introduced during synthesis guide changes to the prompt or reference inputs. An independent acceptance agent reviews each candidate against the original task and its registered criteria. The harness links the review to the submitted video and returns unmet requirements for repair.

## 5. Experiments

### 5.1. Experimental Setup

We evaluate Coda-DaVinci on World Models’ Last Exam in Physics \[7\], R2M \[8\], and VTR \[12\] for physical behavior, visual consistency, and detailed instruction following, respectively. We further assess video realism and visual instruction following on 200 randomly sampled T2AV-Compass tasks \[3\]. All methods use Seedance 2.5 \[33\] for video synthesis, with benchmark images supplied through the reference-media interface to ensure consistent input.

**Baselines.** We compare three groups: (1) direct generation using task instructions and reference media; (2) agentic generation with Codex or Claude equipped with video-generation tools and skills, with or without VideoWeaver \[40\]; and (3) Code2Video methods, including Codex + Blender, Claude + Blender, VideoCoCo \[17\], CodeVideoModel \[19\], and Coda-DaVinci. Code2Video methods render proxy videos to guide Seedance synthesis.

**Models.** All Codex-based methods, VideoCoCo, CodeVideoModel, and Coda-DaVinci use GPT-6- Astra \[29\], while Claude-based methods use Claude Opus 5.5 \[2\]. Coda-DaVinci and CodeVideoModel

Coda-DaVinci : Reimagining Video Generation with Code2Video

**Table 4** | **Main results across four benchmarks.** R2M reports normalized memory ratios (NMR). WER: word error rate; VR: video realism; IF: visual instruction following. Green cells mark the best result in each column.

**Last Exam** **R2M** **VTR** **T2AV-Compass**

Score↑ Scene ID↑Local Geo.↑State↑Object↑Checklist↑WER↓ VR↑ IF↑ **Method**

Direct generation 47.16 0.347 0.351 0.159 0.343 85.15 59.21 71.38 65.11

## Agentic Video Generation

Codex 53.18 0.575 0.583 0.520 0.587 89.72 25.73 72.21 68.05 Claude 51.95 0.594 0.590 0.523 0.522 87.07 53.62 71.50 68.22 Codex + VideoWeaver 55.11 0.739 0.705 0.646 0.665 90.88 23.58 71.83 67.60 Claude + VideoWeaver 48.45 0.658 0.652 0.659 0.560 89.87 55.06 71.54 68.19

**Code2Video** Codex + Blender 59.49 0.936 0.840 0.743 0.860 88.52 22.30 67.29 64.51 Claude + Blender 65.52 0.950 0.847 0.823 0.805 88.23 50.88 66.54 64.28 VideoCoCo 59.37 0.931 0.853 0.696 0.829 83.67 27.11 66.28 61.61 CodeVideoModel 53.86 0.932 0.878 0.708 0.953 84.75 20.74 64.88 61.50 **Coda-DaVinci (Ours)** 60.77 1.011 0.947 0.875 0.966 91.42 11.08 70.26 67.99

additionally uses GPT-Image-2 for reference-image generation.

### 5.2. Main Results

**Coda-DaVinci leads on both instruction following and scene consistency.** Coda-DaVinci achieves the highest scores across the reported VTR and R2M metrics and improves physical plausibility over direct generation. On VTR, it surpasses the strongest agentic baseline in checklist satisfaction and reduces WER from 59.21% for direct generation to 11.08%. These gains also extend to preserving scene structure and object states across views.

**Explicit scene modeling strengthens physical fidelity.** Each code2video method outperforms direct generation on World Models’ Last Exam in Physics. Coda-DaVinci ranks second to Claude + Blender, supporting the use of executable scenes for physical interactions. While claude also outperforms Codex with the same Blender tools, suggesting that the coding model’s ability to implement physical behavior contributes to the remaining performance gap.

**Adaptive routing improves visual quality.** On T2AV-Compass, Coda-DaVinci leads the code2video methods in realism and instruction following, with realism approaching direct generation and conventional agentic methods. This suggests that direct video generation of complex body motion reduces stiffness from proxy animation.

### 5.3. Ablation Experiments

We conduct the ablations on a 33-task diagnostic subset. Gemini 3.8 Flash scores each video from 1 to 5 on four dimensions: physical plausibility, instruction following, visual consistency, and joint aesthetics and fluency. All configurations use the same task-specific checklists, derived from the original instructions and references. We average the four scores to obtain the overall score.

**Coda-DaVinci is robust across coding agents.** We evaluate Coda-DaVinci with four coding agents and three video generators in Table 5. Overall scores remain similar across coding agents, suggesting that our task-adaptive design works with different models. The video generator also affects the result: as shown in Figure 24, even with correct proxy actions or camera movements, the video may deviate

Coda-DaVinci : Reimagining Video Generation with Code2Video

**Table 5** | **Ablations on the test subset.** P: physics; I: instruction following; C: consistency; A&F: aesthetics and fluency. Green marks column maxima (including ties) per video model.

## Agent P I C A&F

## Mean

**Seedance 2.5** Direct generation 3.242 3.364 3.758 3.667 3.508 GPT-6-Astra 3.455 3.758 3.879 3.758 3.712 GPT-6.1-Sol 3.394 3.545 3.818 3.667 3.606 Claude Opus 5.5 3.548 3.742 3.839 3.645 3.694 Gemini 4 Argon 3.562 3.719 3.656 3.656 3.648

**MiniMax H3** Direct generation 3.333 3.545 3.636 3.606 3.530 GPT-6-Astra 3.394 3.485 3.697 3.667 3.561 3.419 3.710 3.710 3.677 3.629 GPT-6.1-Sol Claude Opus 5.5 3.226 3.710 3.839 3.774 3.637 Gemini 4 Argon 3.156 3.438 3.750 3.656 3.500

**Kling 4.0 Omni** Direct generation 3.394 3.424 3.758 3.606 3.545 3.839 3.613 3.637 GPT-6-Astra 3.355 3.742 GPT-6.1-Sol 3.323 3.742 3.742 3.613 3.605 3.793 3.724 3.621 3.595 Claude Opus 5.5 3.241 Gemini 4 Argon 3.476 3.762 3.810 3.714 3.690

if the model does not follow the reference.

**Task adaptation and independent review improve video quality.** We ablate three components in Coda-DaVinci with GPT-6-Astra and Seedance 2.5: independent acceptance, adaptive routing, and entity-wise modeling granularity. Each ablation lowers scores on all four dimensions as shown in Figure 7(b). Independent acceptance is particularly useful for consistency, which drops most when this review is removed. Fixing routing to 3D modeling in all tasks or applying G1 to all subjects has its largest effect on instruction following and aesthetics. These results suggest that fulfilling the task depends on both when to use explicit modeling and how much detail to represent.

**Blender improves video quality at a higher token cost.** We replace Blender with Three.js while keeping the coding agent and other settings fixed. As shown in Figure 7(c), both modeling engines improve overall quality over direct generation. Blender scores higher on all four dimensions, suggesting that it provides a better basis for representing these tasks. It also consumes roughly twice as many agent tokens per case. Three.js thus offers a less costly option, with a modest loss in video quality on this subset.

### 5.4. Long-Video Consistency Study

A reusable 3D scene preserves objects and spatial relationships across clips, providing persistent memory for long-video generation.

We compare Coda-DaVinci with direct Seedance 2.5 on 29 LongAV-Compass and 50 WBench cases. LongAV-Compass sequences span 25–90 seconds and are generated event by event, using the preceding tail frame (T2AV/I2AV) or clip (V2AV) as reference. WBench evaluates successive interactions within a scene, with each turn continuing from the previous tail frame.

As shown in Figure 7(d,e), Coda-DaVinci improves long-form structure on LongAV-Compass, with

Coda-DaVinci : Reimagining Video Generation with Code2Video

Full w/o review Fixed routing Uniform G1

## Last Exam

## (b) Workflow components

Direct Coda-DaVinci

Event fulfillment

**93.59** **96.76** Long form structure

**75.62** **79.07** Transition stability

Direct

Codex + Blender

Codex

Claude + Blender

**73.69** **70.23** Holistic presentation

Claude

VideoCoCo

Codex + VideoWeaver

CodeVideoModel

Claude + VideoWeaver

Coda-DaVinci

## (a) Main benchmark comparison

## (d) LongAV-Compass

Direct Three.js Blender

## (c) Rendering engine and token cost

Direct Coda-DaVinci

Setting adherence

**88.02** **83.13** Interaction adherence

**66.1973.03** Consistency

**77.9085.89** Physical plausibility

**71.03** **72.76**

**51.66** **52.98**

## (e) WBench

**Figure 7** | **Performance and ablation studies.** (a) Normalized benchmark results. (b) Ablations of adaptive routing, independent review, and modeling granularity. (c) Video quality and token cost across rendering engines. (d) On LongAV-Compass, Coda-DaVinci improves event fulfillment and long-form structure over direct generation, with lower transition stability. (e) On WBench, it improves interaction adherence and consistency, with lower setting adherence.

its largest WBench gains in interaction adherence and consistency. These findings support scene reuse for maintaining state across successive instructions. However, direct generation performs better in transition stability on LongAV-Compass and setting adherence on WBench, revealing remaining limitations in cross-clip continuity and scene fidelity.

### 5.5. Qualitative Analysis

**Scene modeling supports instruction following and state persistence.** In Figure 8, the camera is instructed to turn away from a person clearing leaves and then return to the steps. Seedance keeps the steps largely in view, with many leaves still present near the end. Both Codex + Blender and Coda-DaVinci complete the camera departure and return to cleared steps. The ongoing action therefore advances across the unseen interval and leaves a lasting change in the scene. This example illustrates how explicit modeling helps coordinate camera instructions with event progression while preserving the resulting state across a revisit.

**Selective modeling preserves natural hand motion.** Figure 9 compares a close-up of hands flattening dough. Codex + Blender keeps the hands in nearly the same pose throughout the sequence, giving the interaction a static appearance. In Coda-DaVinci, the wrists turn and the fingers adjust through successive presses as the dough changes shape. These coordinated changes make the action more fluid and the contact more convincing, retaining the lively motion visible in native Seedance generation. Here, Coda-DaVinci uses the Blender route: the result illustrates the value of leaving fine articulation to the video model while using the proxy to organize the interaction.

Coda-DaVinci : Reimagining Video Generation with Code2Video

## Camera revisitation and persistent scene state

Clear leaves from the steps while the camera turns away, then returns to its original view.

## Seedance

0.5 s

2 s

4 s

6 s

16 s

18 s

20 s

21 s

## Codex +

0.5 s

2 s

4 s

6 s

## Blender

16 s

18 s

20 s

21 s

## Ours

0.5 s

2 s

4 s

6 s

16 s

18 s

20 s

21 s

8 s

10 s

12 s

14 s

22 s

23 s

24 s

24.5 s

8 s

10 s

12 s

14 s

22 s

23 s

24 s

24.5 s

8 s

10 s

12 s

14 s

22 s

23 s

24 s

24.5 s

**Figure 8** | **Camera instruction following and state persistence.** The camera turns away while leaves are being cleared, then returns to the steps. Each method occupies two rows, read consecutively from left to right. Frames are sampled at matching timestamps, with denser sampling during the return. Both code2video methods show cleared steps on revisitation, while Seedance retains substantial leaf coverage.

## Hand articulation during dough flattening

Rhythmically slap and flatten pink dough with both hands in a static close-up shot.

## Seedance

4.50 s

4.75 s

5.00 s

5.25 s

6.50 s

6.75 s

7.00 s

7.25 s

## Codex +

4.50 s

4.75 s

5.00 s

5.25 s

## Blender

6.50 s

6.75 s

7.00 s

7.25 s

## Ours

4.50 s

4.75 s

5.00 s

5.25 s

6.50 s

6.75 s

7.00 s

7.25 s

5.50 s

5.75 s

6.00 s

6.25 s

7.50 s

7.75 s

8.00 s

8.25 s

5.50 s

5.75 s

6.00 s

6.25 s

7.50 s

7.75 s

8.00 s

8.25 s

5.50 s

5.75 s

6.00 s

6.25 s

7.50 s

7.75 s

8.00 s

8.25 s

**Figure 9** | **Hand articulation and visual fluency.** Consecutive frames from a dough-flattening task, sampled at with the nearly fixed pose of Codex + Blender, Coda-DaVinci shows changing wrist and finger poses through repeated contact with the dough. Seedance provides the direct-generation comparison.

4 fps over 4.50–8.25 seconds. Each method occupies two rows, with the second continuing the first. Compared

Coda-DaVinci : Reimagining Video Generation with Code2Video

## 6. Conclusion

We investigated how coding agents and video-generation models can be coordinated within the Code2Video paradigm. Our analysis shows that effective proxy guidance requires matching modeling granularity, physics simulation, and prompting to task requirements. These findings inform Coda- DaVinci, which assigns essential structure and dynamics to coding agents while leaving appearance and fine motion to video models, supported by persistent scene assets and visual feedback. Experiments demonstrate leading performance on VTR and R2M, improved physical plausibility over direct generation, and further gains in long-form structure and consistency across successive interactions. Remaining gaps in motion naturalness, transition stability, and adherence to scene settings highlight the need to better preserve explicit control during synthesis as video generation extends to longer and more complex scenarios.

## References

\[1\] Amar Ali-Bey, Brahim Chaib-Draa, and Philippe Giguere. Boq: A place is worth a bag of learnable queries. In *2024 IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)*, pages 17794–17803. IEEE, 2024.

`https://www.anthropic.com/`

\[2\] Anthropic. Claude opus 5.5, 2026. URL claude-opus-5-5.

\[3\] Zhe Cao, Tao Wang, Jiaming Wang, Yanghai Wang, Yuanxing Zhang, Jiahao Wang, Jialu Chen, Miao Deng, Yubin Guo, Chenxi Liao, Yize Zhang, Zhaoxiang Zhang, and Jiaheng Liu. T2AV- Compass: Towards unified evaluation for text-to-audio-video generation. In *ICML*, 2026. URL `https://arxiv.org/abs/2512.21094`.

\[4\] Shuo Chen, Cong Wei, Sun Sun, Ping Nie, Kai Zhou, Ge Zhang, Ming-Hsuan Yang, and Wenhu Chen. Context forcing: Consistent autoregressive video generation with long context. *arXiv* *preprint arXiv:2602.06028*, 2026.

\[5\] Yanzhe Chen, Kevin Qinghong Lin, and Mike Zheng Shou. Code2Video: A code-centric paradigm for educational video creation. In *Proceedings of the 43rd International Conference on Machine* *Learning*, volume 306 of *Proceedings of Machine Learning Research*, pages 15370–15396. PMLR, 2026. URL `https://proceedings.mlr.press/v306/chen26bx.html`.

\[6\] Daniel DeTone, Tomasz Malisiewicz, and Andrew Rabinovich. Superpoint: Self-supervised interest point detection and description. In *2018 IEEE/CVF conference on computer vision and* *pattern recognition workshops (CVPRW)*, pages 337–33712. IEEE, 2018.

\[7\] Mingju Gao, Qingle Liu, Yuzhao Peng, Xinjie Lin, Ziming Qin, Zheng Jiang, Wenyi Li, Calvin Xiao, Youjie Zheng, Kaisen Yang, and Qinhuai Na. World models’ last exam in physics. *arXiv* *preprint arXiv:2610.08791*, 2026. URL `https://arxiv.org/abs/2610.08791`.

\[8\] Qiwen Gu, Bingjie Gao, Rui Chen, Geng Li, Jifan Li, Qishuai Wen, Li Niu, Jing Tang, Xiangxiang Chu, and Junqiao Zhao. R2M-Bench: Evaluating revisit memory via relative consistency URL https: in interactive video world models. *arXiv preprint arXiv:2608.27328*, 2026. //arxiv.org/abs/2608.27328.

\[9\] Qiwen Gu, Xufei Wang, Junqiao Zhao, Siyue Tao, Tiantian Feng, Ziqiao Wang, and Guang Chen. Mutualvpr: A mutual learning framework for resolving supervision inconsistencies via adaptive clustering. *Advances in Neural Information Processing Systems*, 38:2899–2922, 2026.

\[10\] Yoav HaCohen, Benny Brazowski, Nisan Chiprut, Yaki Bitterman, Andrew Kvochko, Avishai Berkowitz, Daniel Shalem, Daphna Lifschitz, Dudu Moshe, Eitan Porat, Eitan Richardson, Guy Shiran, Itay Chachy, Jonathan Chetboun, Michael Finkelson, Michael Kupchick, Nir Zabari,

Coda-DaVinci : Reimagining Video Generation with Code2Video

Nitzan Guetta, Noa Kotler, Ofir Bibi, Ori Gordon, Poriya Panet, Roi Benita, Shahar Armon, Victor

Kulikov, Yaron Inger, Yonatan Shiftan, Zeev Melumian, and Zeev Farbman. Ltx-2: Efficient joint

audio-visual foundation model. *arXiv preprint arXiv:2601.03233*, 2025.

\[11\] Qixin Hu, Shuai Yang, Wei Huang, Song Han, and Yukang Chen. Longlive-rag: A general retrieval-augmented framework for long video generation. *arXiv preprint arXiv:2606.02553*, 2026.

\[12\] Yu Huang, Jungang Li, Zhiyuan Wang, Yonghua Hei, Song Dai, Jiayu Yang, Deyuan Liu, Xiang Zheng, Xiaoshuang Shi, Hao Cheng, and Kaidi Xu. VTR-Bench: A systematic benchmark for evaluating visual text rendering in video generation. *arXiv preprint arXiv:2610.01499*, 2026. URL `https://arxiv.org/abs/2610.01499`.

\[13\] Nikita Karaev, Yuri Makarov, Jianyuan Wang, Natalia Neverova, Andrea Vedaldi, and Christian Rupprecht. Cotracker3: Simpler and better point tracking by pseudo-labeling real videos. In *2025 IEEE/CVF International Conference on Computer Vision (ICCV)*, pages 1–10. IEEE, 2025.

\[14\] Subin Kim, Sangwoo Mo, Mamshad Nayeem Rizve, Yiran Xu, Difan Liu, Jinwoo Shin, and Tobias Hinz. Rethinking prompt design for inference-time scaling in text-to-visual generation. In *Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition*, pages 22090–22099, 2026.

\[15\] Kuaishou AI Team. Kling ai: Video generation model. `https://klingai.com/`, 2024.

\[16\] Bingliang Li, Zhenhong Sun, Jiaming Bian, Yuehao Wu, Yifu Wang, Hongdong Li, Yatao Bian, Huadong Mo, and Daoyi Dong. Storyblender: Inter-shot consistent and editable 3d storyboard with spatial-temporal dynamics. In *ECCV*, 2026.

\[17\] Haodong Li, Tianfei Ren, Xiaoxiao Ma, Chunmei Qing, Zhen Fang, Sipeng He, Ziyu Guo, Haoyu Wu, Juanxi Tian, Yihang Zou, et al. Videococo: Code-as-cot for physically-consistent video generation via an agentic dual-engine system. *arXiv preprint arXiv:2607.27380*, 2026.

\[18\] Zhengqi Li, Richard Tucker, Forrester Cole, Qianqian Wang, Linyi Jin, Vickie Ye, Angjoo Kanazawa, Aleksander Holynski, and Noah Snavely. Megasam: Accurate, fast, and robust structure and motion from casual dynamic videos. In *2025 IEEE/CVF Conference on Computer* *Vision and Pattern Recognition (CVPR)*, pages 10486–10496. IEEE, 2025.

\[19\] Zhiyang Liang, Jiawei Zhang, Guocheng Qian, Dongdong Chen, and Ziyu Wan. Code video model, 2026. URL `https://code-video-model.github.io/tech_report.pdf`.

\[20\] Haotong Lin, Sili Chen, Junhao Liew, Donny Y Chen, Zhenyu Li, Guang Shi, Jiashi Feng, and Bingyi Kang. Depth anything 3: Recovering the visual space from any views. *arXiv preprint* *arXiv:2511.10647*, 2025.

\[21\] Shubo Lin, Xuanyang Zhang, Wei Cheng, Weiming Hu, Gang Yu, and Jin Gao. Mmphysvideo: Scaling physical plausibility in video generation via joint multimodal modeling. *arXiv preprint* *arXiv:2604.02817*, 2026.

\[22\] Philipp Lindenberger, Paul-Edouard Sarlin, and Marc Pollefeys. Lightglue: Local feature matching at light speed. In *2023 IEEE/CVF international conference on computer vision (ICCV)*, pages 17581–17592. IEEE, 2023.

\[23\] Chunjiang Liu, Xiaoyuan Wang, Haoyu Chen, Yizhou Zhao, Ming-Hsuan Yang, and László A Jeni. Simworlds: A multi-agent system for dynamic 3d scene creation. *arXiv preprint* *arXiv:2607.01766*, 2026.

\[24\] Shilong Liu, Zhaoyang Zeng, Tianhe Ren, Feng Li, Hao Zhang, Jie Yang, Qing Jiang, Chunyuan Li, Jianwei Yang, Hang Su, et al. Grounding dino: Marrying dino with grounded pre-training for open-set object detection. In *European conference on computer vision*, pages 38–55. Springer, 2024.

Coda-DaVinci : Reimagining Video Generation with Code2Video

\[25\] Tengfei Liu, Yang Shi, Xuanyu Zhu, Jiafu Tang, Liu Yang, Qixun Wang, Zhuoran Zhang, Yuqi Tang, Fengxiang Wang, Yuhao Dong, et al. Longav-compass: Towards unified evaluation of minute-scale audio-visual generation across t2av, i2av, and v2av. *arXiv preprint arXiv:2605.26244*, 2026.

\[26\] Jiaxi Lv, Yi Huang, Mingfu Yan, Jiancheng Huang, Jianzhuang Liu, Yifan Liu, Yafei Wen, Xiaoxin Chen, and Shifeng Chen. Gpt4motion: Scripting physical motions in text-to-video generation via blender-oriented gpt planning. In *CVPR Workshop*. IEEE, 2024.

\[27\] Jiaju Ma and Maneesh Agrawala. MoVer: Motion verification for motion graphics animations. *ACM Transactions on Graphics*, 44(4), 2025. doi: 10.1145/3731209. URL `https://doi.org/` `10.1145/3731209`.

URL `https://github.com/MiniMax-AI/`

\[28\] MiniMax. MiniMax H3-Context-IR, 2026. MiniMax-H3.

\[29\] OpenAI. GPT-6 Astra, 2026. URL `https://openai.com/index/gpt-6-astra/`.

\[30\] Maxime Oquab, Timothée Darcet, Théo Moutakanni, Huy Vo, Marc Szafraniec, Vasil Khalidov, Pierre Fernandez, Daniel Haziza, Francisco Massa, Alaaeldin El-Nouby, et al. Dinov2: Learning robust visual features without supervision. *arXiv preprint arXiv:2304.07193*, 2023.

\[31\] A Radford. Learning transferable visual models from natural language supervision. *arXiv* *preprint arXiv:2103.00020*, 2021.

\[32\] Nikhila Ravi, Valentin Gabeur, Yuan-Ting Hu, Ronghang Hu, Chaitanya Ryali, Tengyu Ma, Haitham Khedr, Roman Rädle, Chloe Rolland, Laura Gustafson, Eric Mintun, Junting Pan, Kalyan Vasudev Alwala, Nicolas Carion, Chao-Yuan Wu, Ross Girshick, Piotr Dollár, and Christoph Feichtenhofer. Sam 2: Segment anything in images and videos. *arXiv preprint arXiv:2408.00714*, 2024. URL `https://arxiv.org/abs/2408.00714`.

\[33\] Team Seedance, De Chen, Liyang Chen, Xin Chen, Ying Chen, Zhuo Chen, Zhuowei Chen, Feng Cheng, Tianheng Cheng, Yufeng Cheng, et al. Seedance 2.0: Advancing video generation for world complexity. *arXiv preprint arXiv:2604.14148*, 2026.

\[34\] Yang Shi, Jiaheng Liu, Yushuo Guan, Zhenhua Wu, Yuanxing Zhang, Zihao Wang, Weihong Lin, Jingyun Hua, Zekun Wang, Xinlong Chen, et al. Mavors: Multi-granularity video representation for multimodal large language model. In *Proceedings of the 33rd ACM International Conference* *on Multimedia*, pages 10994–11003, 2025.

\[35\] Jiafu Tang, Yifan Xu, Eric Tang, Junjie Zhao, Shipeng Luo, Te Sun, Haoxuan Hu, Yiyan Ji, Xinlong Chen, Zihao Wang, et al. Codecap-bench: Can code serve as a good video caption? *arXiv preprint arXiv:2610.37341*, 2026.

\[36\] Yuqi Tang, Tengfei Liu, Yizheng Lai, Yuran Wang, Yang Shi, Wanshun Su, Zhuoran Zhang, Qixun Wang, Xiaohan Zhang, Xinlei Yu, et al. Keyframe-compass: Towards comprehensive evaluation of keyframe-conditioned video generation. *arXiv preprint arXiv:2607.14202*, 2026.

\[37\] Kling Team, Dong Chen, Jialu Chen, Xinlong Chen, Yifan Dai, Haotian Dong, Binzong Geng, Yushuo Guan, Minghui Guo, Guanlin He, et al. Behind video generation: Observations and insights on multimodal understanding from kling. *arXiv preprint arXiv:2611.04916*, 2026.

\[38\] Team Wan, Ang Wang, Baole Ai, Bin Wen, Chaojie Mao, Chen-Wei Xie, Di Chen, Feiwu Yu, Haiming Zhao, Jianxiao Yang, Jianyuan Zeng, Jiayu Wang, Jingfeng Zhang, Jingren Zhou, Jinkai Wang, Jixuan Chen, Kai Zhu, Kang Zhao, Keyu Yan, Lianghua Huang, Mengyang Feng, Ningyi Zhang, Pandeng Li, Pingyu Wu, Ruihang Chu, Ruili Feng, Shiwei Zhang, Siyang Sun, Tao Fang, Tianxing Wang, Tianyi Gui, Tingyu Weng, Tong Shen, Wei Lin, Wei Wang, Wei Wang, Wenmeng Zhou, Wente Wang, Wenting Shen, Wenyuan Yu, Xianzhong Shi, Xiaoming Huang, Xin Xu, Yan Kou, Yangyu Lv, Yifei Li, Yijing Liu, Yiming Wang, Yingya Zhang, Yitong Huang, Yong Li, You Wu, Yu Liu, Yulin Pan, Yun Zheng, Yuntao Hong, Yupeng Shi, Yutong Feng, Zeyinzi Jiang,

Coda-DaVinci : Reimagining Video Generation with Code2Video

Zhen Han, Zhi-Fan Wu, and Ziyu Liu. Wan: Open and advanced large-scale video generative

models. *arXiv preprint arXiv:2503.20314*, 2025.

\[39\] Jing Wang, Xiangxin Zhou, Jiajun Liang, Kaiqi Liu, Wanyuan Pang, Zhenyu Xie, Tianyu Pang, and Xiaodan Liang. Tempact: Advancing temporal plausibility in autoregressive video generation via planner-executor rl. *arXiv preprint arXiv:2606.28016*, 2026.

\[40\] Jianhui Wei, Yan Zhang, Jie Tan, Hengchuan Zhu, Xiaotian Zhang, Ziyi Chen, Daoan Zhang, Wei Xu, Yeying Jin, and Zuozhu Liu. Videoweaver: Evaluating and evolving skills for agentic long video generation. *arXiv preprint arXiv:2606.08091*, 2026.

\[41\] Mingrui Wu, Lu Wang, Pu Zhao, Fangkai Yang, Jianjin Zhang, Jianfeng Liu, Yuefeng Zhan, Weihao Han, Hao Sun, Jiayi Ji, et al. Reprompt: Reasoning-augmented reprompting for text-to-image generation via reinforcement learning. In *International Conference on Learning* *Representations*, volume 2026, pages 14030–14057, 2026.

\[42\] Xiaohan Zhang, Yuqing Wen, Junlin Chen, Yuqi Tang, Yiting He, Lizhuo Shao, Weiming Zhu, Tengfei Liu, Yang Shi, Jialu Chen, et al. Multiref-compass: Towards comprehensive evaluation of multi-reference-to-audio-video generation. *arXiv preprint arXiv:2607.14189*, 2026.

Coda-DaVinci : Reimagining Video Generation with Code2Video

## A. Case Study

We compare the generated videos with the proxies supplied to the video model. Each example shows

the same task across the evaluated configurations, using shared timestamps to follow the scene

through the sequence.

**A.1. Scene and State Consistency**

The transit-plaza example in Figure 10 shows how the circular portal and overhead structure persist

through camera motion. State changes also need to survive later instructions: in Figure 11, Coda-

DaVinci keeps the monitor black as the player reacts, whereas direct generation restores the game

image. Figure 12 illustrates the same issue across views, with the modeled bench retaining its structure

as the camera moves through the park.

Task: Navigate the transit plaza while preserving the portal, roof, and station layout.

Seedance

Codex

Generated video

Generated video

0.5s

0.5s

10s

10s

20s

20s

Claude + VideoWeaver

Generated video

0.5s

0.5s

10s

10s

20s

20s

Claude

Codex + VideoWeaver

Generated video

Generated video

0.5s

0.5s

10s

10s

20s

20s

Codex + Blender

3D proxy Generated video

**Figure 10** | **Scene geometry during navigation.** R2M-Bench case WSLRRLL\_0046. The portal, curved roof,

and surrounding station provide landmarks for comparing scene structure through the camera movement.

Proxy renders and generated frames reveal how each modeled scene carries through synthesis.

Coda-DaVinci : Reimagining Video Generation with Code2Video

Task: Navigate the transit plaza while preserving the portal, roof, and station layout.

Claude + Blender

3D proxy Generated video

0.5s

10s

20s

CodeVideoModel

3D proxy Generated video

0.5s

10s

20s

VideoCoCo

3D proxy Generated video

0.5s

10s

20s

## Coda-DaVinci (Ours)

3D proxy Generated video

0.5s

10s

20s

**Figure 10** | **Scene geometry during navigation (continued).** The remaining configurations are shown at the

same timestamps, with their corresponding proxy renders.

Coda-DaVinci : Reimagining Video Generation with Code2Video

Task: The game screen goes black; the gamer slams the desk, stands up, and turns around.

Seedance

Generated video

0.5s

0.5s

4.5s

4.5s

9.5s

9.5s

14.5s

14.5s

## Coda-DaVinci (Ours)

3D proxy Generated video

**Figure 11** | **Preserving an edited scene state.** WBench case 248. The monitor goes black before the player

stands up and turns around. Direct generation brings back the game display in later turns, while Coda-DaVinci

preserves the black-screen state in both the proxy and the generated video.

Coda-DaVinci : Reimagining Video Generation with Code2Video

Task: Navigate the autumn park while retaining the bench and surrounding scene.

Seedance

Generated video

0.5s

0.5s

9.5s

9.5s

19.5s

19.5s

## Coda-DaVinci (Ours)

3D proxy Generated video

**Figure 12** | **Scene consistency across successive views.** WBench case 92. The camera moves through an

autumn park. Coda-DaVinci retains the wooden bench across views; the direct-generation sequence introduces

a bench with a different armrest structure. Corresponding proxy frames show the shared scene used for

continuation.

Coda-DaVinci : Reimagining Video Generation with Code2Video

**A.2. Instruction Following**

We next examine tasks that combine several objects and actions. The cassette and keyboard examples

in Figures 13 and 14 show how explicit object layout supports the requested interactions while leaving

room for natural human appearance. The pet-care example in Figure 15 adds a camera constraint:

Coda-DaVinci presents the handover and subsequent actions within a continuous wide view.

Task: Two friends compare written notes and a tracklist, then play a cassette.

Seedance

Codex

Generated video

Generated video

1.5s

1.5s

5s

5s

8.5s

8.5s

Claude + VideoWeaver

Generated video

1.5s

1.5s

5s

5s

8.5s

8.5s

Claude

Codex + VideoWeaver

Generated video

Generated video

1.5s

1.5s

5s

5s

8.5s

8.5s

Codex + Blender

3D proxy Generated video

**Figure 13** | **Coordinating objects and interactions.** VTR-Bench case CULT-0034. Two friends compare a set

of written notes and a tracklist before playing a cassette. Coda-DaVinci represents the tabletop objects and

subject identities in the proxy, while the final video supplies natural hand movements and human appearance.

Coda-DaVinci : Reimagining Video Generation with Code2Video

Task: Two friends compare written notes and a tracklist, then play a cassette.

Claude + Blender

3D proxy Generated video

1.5s

5s

8.5s

CodeVideoModel

3D proxy Generated video

1.5s

5s

8.5s

VideoCoCo

3D proxy Generated video

1.5s

5s

8.5s

## Coda-DaVinci (Ours)

3D proxy Generated video

1.5s

5s

8.5s

**Figure 13** | **Coordinating objects and interactions (continued).** The remaining configurations are shown at

the same timestamps, with their corresponding proxy renders.

Coda-DaVinci : Reimagining Video Generation with Code2Video

Task: Adjust a split keyboard, show its layout diagram, and display the engraved badge.

Seedance

Codex

Generated video

Generated video

0.5s

0.5s

3.5s

3.5s

6.5s

6.5s

Claude + VideoWeaver

Generated video

0.5s

0.5s

3.5s

3.5s

6.5s

6.5s

Claude

Codex + VideoWeaver

Generated video

Generated video

0.5s

0.5s

3.5s

3.5s

6.5s

6.5s

Codex + Blender

3D proxy Generated video

**Figure 14** | **Preserving task-critical object structure.** VTR-Bench case AD-0059. The task involves adjusting a

components and camera views, which guide the corresponding actions in the generated video.

split keyboard, inspecting its layout diagram, and showing its engraved badge. The proxy specifies the keyboard

Coda-DaVinci : Reimagining Video Generation with Code2Video

Task: Adjust a split keyboard, show its layout diagram, and display the engraved badge.

Claude + Blender

3D proxy Generated video

0.5s

3.5s

6.5s

CodeVideoModel

3D proxy Generated video

0.5s

3.5s

6.5s

VideoCoCo

3D proxy Generated video

0.5s

3.5s

6.5s

## Coda-DaVinci (Ours)

3D proxy Generated video

0.5s

3.5s

6.5s

**Figure 14** | **Preserving task-critical object structure (continued).** The remaining configurations are shown

at the same timestamps, with their corresponding proxy renders.

Coda-DaVinci : Reimagining Video Generation with Code2Video

Task: In one wide shot, hand over the leash, explain the care instructions, and hide the key.

Seedance

Codex

Generated video

Generated video

1s

1s

5s

5s

9.5s

9.5s

Claude + VideoWeaver

Generated video

1s

1s

5s

5s

9.5s

9.5s

Claude

Codex + VideoWeaver

Generated video

Generated video

1s

1s

5s

5s

9.5s

9.5s

Codex + Blender

3D proxy Generated video

**Figure 15** | **Following actions within a continuous shot.** VTR-Bench case LIFE-0008. The owner hands

over a leash and explains the care instructions before the neighbor hides a key under the frog-shaped planter.

Coda-DaVinci keeps these actions within the requested wide view, preserving the room layout throughout.

Coda-DaVinci : Reimagining Video Generation with Code2Video

Task: In one wide shot, hand over the leash, explain the care instructions, and hide the key.

Claude + Blender

3D proxy Generated video

1s

5s

9.5s

CodeVideoModel

3D proxy Generated video

1s

5s

9.5s

VideoCoCo

3D proxy Generated video

1s

5s

9.5s

## Coda-DaVinci (Ours)

3D proxy Generated video

1s

5s

9.5s

**Figure 15** | **Following actions within a continuous shot (continued).** The remaining configurations are

shown at the same timestamps, with their corresponding proxy renders.

Coda-DaVinci : Reimagining Video Generation with Code2Video

**A.3. Selective Modeling and Visual Quality**

The following examples show how simplified proxies can guide the scene while allowing the video

model to supply finer appearance and motion. In Figure 16, the proxy describes the flattening dough

and surrounding objects, and the final video adds the hands performing the action. The wheelchair

interaction in Figure 17 and the alternating cockpit views in Figure 19 extend this division of work

to human movement and expression. Figure 18 provides an object-focused example, tracing the

transition from modeled food geometry to the final surface detail.

Task: Rhythmically slap and flatten pink dough beneath blue paper doilies.

Seedance

Codex

Generated video

Generated video

1s

1s

5s

5s

9s

9s

Claude + VideoWeaver

Generated video

1s

1s

5s

5s

9s

9s

Claude

Codex + VideoWeaver

Generated video

Generated video

1s

1s

5s

5s

9s

9s

Codex + Blender

3D proxy Generated video

**Figure 16** | **Deformation with natural hand motion.** T2AV-Compass case 0348. The proxy controls the

dough flattening beneath the paper doilies. Coda-DaVinci leaves the hands to the video model, producing the

requested manipulation around the changing dough shape.

Coda-DaVinci : Reimagining Video Generation with Code2Video

Task: Rhythmically slap and flatten pink dough beneath blue paper doilies.

Claude + Blender

3D proxy Generated video

1s

5s

9s

CodeVideoModel

3D proxy Generated video

1s

5s

9s

VideoCoCo

3D proxy Generated video

1s

5s

9s

## Coda-DaVinci (Ours)

3D proxy Generated video

1s

5s

9s

**Figure 16** | **Deformation with natural hand motion (continued).** The remaining configurations are shown at

the same timestamps, with their corresponding proxy renders.

Coda-DaVinci : Reimagining Video Generation with Code2Video

Task: An elderly wheelchair user stops and leans down to greet a small dog.

Seedance

Codex

Generated video

Generated video

1s

1s

5s

5s

9s

9s

Claude + VideoWeaver

Generated video

1s

1s

5s

5s

9s

9s

Claude

Codex + VideoWeaver

Generated video

Generated video

1s

1s

5s

5s

9s

9s

Codex + Blender

3D proxy Generated video

**Figure 17** | **Natural interaction from a simplified scene.** T2AV-Compass case 0333. An elderly wheelchair

user stops to greet a small dog. The proxy establishes their relative positions and motion, while the generated

video supplies the finer posture and appearance of the interaction.

Coda-DaVinci : Reimagining Video Generation with Code2Video

Task: An elderly wheelchair user stops and leans down to greet a small dog.

Claude + Blender

3D proxy Generated video

1s

5s

9s

CodeVideoModel

3D proxy Generated video

1s

5s

9s

VideoCoCo

3D proxy Generated video

1s

5s

9s

## Coda-DaVinci (Ours)

3D proxy Generated video

1s

5s

9s

**Figure 17** | **Natural interaction from a simplified scene (continued).** The remaining configurations are

shown at the same timestamps, with their corresponding proxy renders.

Coda-DaVinci : Reimagining Video Generation with Code2Video

Task: Move from a palace courtyard toward a bowl of steaming, finely pleated dumplings.

Seedance

Codex

Generated video

Generated video

1s

1s

5s

5s

9s

9s

Claude + VideoWeaver

Generated video

1s

1s

5s

5s

9s

9s

Claude

Codex + VideoWeaver

Generated video

Generated video

1s

1s

5s

5s

9s

9s

Codex + Blender

3D proxy Generated video

**Figure 18** | **From modeled objects to fine visual detail.** T2AV-Compass case 0064. The camera approaches a

arrangement is rendered into food texture, pleats, and steam.

bowl of steaming dumplings in a palace courtyard. Paired proxy and generated frames show how the modeled

Coda-DaVinci : Reimagining Video Generation with Code2Video

Task: Move from a palace courtyard toward a bowl of steaming, finely pleated dumplings.

Claude + Blender

3D proxy Generated video

1s

5s

9s

CodeVideoModel

3D proxy Generated video

1s

5s

9s

VideoCoCo

3D proxy Generated video

1s

5s

9s

## Coda-DaVinci (Ours)

3D proxy Generated video

1s

5s

9s

**Figure 18** | **From modeled objects to fine visual detail (continued).** The remaining configurations are shown

at the same timestamps, with their corresponding proxy renders.

Coda-DaVinci : Reimagining Video Generation with Code2Video

Task: Alternate between a stressed pilot and his focused co-pilot in a spacecraft cockpit.

Seedance

Codex

Generated video

Generated video

1s

1s

3.5s

3.5s

6.5s

6.5s

Claude + VideoWeaver

Generated video

1s

1s

3.5s

3.5s

6.5s

6.5s

Claude

Codex + VideoWeaver

Generated video

Generated video

1s

1s

3.5s

3.5s

6.5s

6.5s

Codex + Blender

3D proxy Generated video

**Figure 19** | **Subject identity across alternating close-ups.** T2AV-Compass case 0424. The sequence alternates

and framing, allowing the video model to generate facial detail and expression.

between a stressed pilot and his focused co-pilot. Coda-DaVinci uses simple subject proxies to establish identity

Coda-DaVinci : Reimagining Video Generation with Code2Video

Task: Alternate between a stressed pilot and his focused co-pilot in a spacecraft cockpit.

Claude + Blender

3D proxy Generated video

1s

3.5s

6.5s

CodeVideoModel

3D proxy Generated video

1s

3.5s

6.5s

VideoCoCo

3D proxy Generated video

1s

3.5s

6.5s

## Coda-DaVinci (Ours)

3D proxy Generated video

1s

3.5s

6.5s

**Figure 19** | **Subject identity across alternating close-ups (continued).** The remaining configurations are

shown at the same timestamps, with their corresponding proxy renders.

Coda-DaVinci : Reimagining Video Generation with Code2Video

## B. Implementation Details

**B.1. Implementation Details for Empirical Analysis**

We implement the three experimental components through explicit instructions to the coding agent

and controlled selection of the final generation prompt. The agent constructs and renders Blender

proxies under the selected configuration. Across configurations, we preserve task-required entity

counts, identities, spatial layout, event order, endpoint states, and camera requirements. Background

coverage, lighting, shadows, and rendering settings follow the same policy.

**Proxy granularity (**G**).** The three levels control the geometry and motion of subjects and interaction-

relevant objects:

• G0 **(coarse).** Each human is represented by a cylindrical body and a spherical head, without limbs or articulated joints. Animals use simple head and body volumes, and objects primarily use boxes, spheres, or cylinders. Animation represents whole-entity translation and rotation. Invisible logical anchors express possession and object transfer, while task-critical openings or passages may use a few additional primitives.

• G1 **(medium).** Humans have a simple torso, head, and four unsegmented limbs with a fixed relative pose and recognizable front/back orientation. Root motion and interaction objects are animated, but local anatomical articulation is excluded. Objects use small assemblies of primitives that retain their coarse silhouettes, major openings, and necessary supports. Contacts are represented through coarse endpoints or logical anchors.

• G2 **(fine).** Subjects use proportionate segmented bodies and task-relevant articulated joints. Animation explicitly represents local poses, contact, release, support, and visible state changes. Objects include recognizable components, thickness, cavities, openings, and moving parts at the rendered viewing scale. Facial, finger, and clothing geometry is added only when required by the task; refinement focuses on structure and motion rather than surface textures.

Task-required material changes, including cloth deformation, liquids, particles, and smoke, are

permitted at every granularity level using sufficient simulation geometry. These exceptions do not

relax the anatomical articulation limits of G0 and G1. Revisions remain within the selected granularity.

**Physics requirements (**P**).**

• P0 **(no mandatory simulation).** The agent is instructed to produce physically reasonable motion without a mandatory explicit solver. It may use authored trajectories or keyframes. Physics simulation remains permitted when independently selected by the agent.

• P1 **(explicit simulation).** The agent is required to execute task-appropriate physics simulation in Blender. Interacting bodies and boundaries use collision geometry with actual contact, non-penetration, support, and collision response. Cloth motion uses cloth simulation; liquid flow, pouring, and splashing use fluid simulation; discrete grains use particle systems; and airborne dust or smoke uses gas simulation. Only processes relevant to the original task are introduced.

Required simulations are executed or baked over the relevant interval, and their evaluated states,

deformed meshes, particles, or volumes drive the rendered proxy. Merely configuring a collider or

simulation domain is insufficient. The agent records initial conditions, physical parameters, solver

settings, and cache paths, together with failed or unsupported simulation attempts.

Coda-DaVinci : Reimagining Video Generation with Code2Video

**Prompt enhancement and proxy alignment (**`PE`**).**

• PE0 **(no enhancement).** The original task instruction is retained verbatim as the base generation prompt. Subjects and objects use neutral gray/white proxy materials and are identified through geometry, position, and semantic roles. The controller appends the proxy-interpretation instructions and reference mappings, indicating that final appearance should follow the task and authorized references.

• PE1 **(independent enhancement).** MiniMax H3-Context-IR \[28\] receives only the unchanged original dataset prompt, without the proxy, reference media, agent history, or benchmark-added camera and duration instructions. Its complete response becomes the base generation prompt and is reused across revisions of the same run. The proxy retains the neutral gray/white appearance used in PE0.

• PE2 **(agent-guided enhancement).** Before construction, the coding agent assigns each tracked subject a stable entity identifier, an unambiguous semantic description, and a distinct identity color. Colors remain consistent across frames and changes of possession. After inspecting the proxy, the same agent explicitly states the observed color–subject bindings in the generation prompt. These colors serve as identity markers; final colors and materials follow the original task and references. The agent additionally describes compatible appearance details absent from the proxy, including materials, surface properties, lighting, and natural anatomy or motion. Shot descriptions follow the constructed proxy’s actions, camera behavior, timing, and persistent states. Incorrect represented geometry or motion must be corrected in the proxy before generation.

Thus, PE2 jointly changes prompt construction and proxy identity encoding, whereas PE0 and PE1

share the neutral-clay representation.

We evaluate all six G×P combinations under PE0, and all three

**Experimental configurations.**

`PE` levels at fixed G1 under both physics settings, yielding ten unique Code2Video configurations.

The direct-generation baseline uses Seedance 2.5 with the original prompt and optional original

references.

**Human evaluation.** We recruit 10 human evaluators to assess the generated videos under a

blinded protocol, with model and configuration identities hidden. Each evaluator scores consistency,

instruction following, physical plausibility, and naturalness and visual realism on a four-point scale

{0*,* 1*,* 2*,* 3}, where higher scores indicate better quality. For each video and dimension, we average

the scores from the 10 evaluators. Benchmark-level results average these video-level scores over the

evaluated samples, and the overall results pool samples from the three benchmarks.

**Benchmarks.** We evaluate on three complementary benchmarks. WorldMemBench assesses world

consistency during scene revisitation, including the preservation of identities, object appearances,

spatial geometry, and evolving states. VGIF-Bench evaluates complex spatio-temporal instruction

following, including entity attributes, actions, interactions, and event ordering. Principia assesses

physical consistency through motion relationships between paired objects across eight Newtonian

phenomena. After excluding samples blocked by the video model’s privacy policy, the evaluation set

contains 33 WorldMemBench samples, 29 VGIF-Bench samples, and 32 Principia samples, totaling 94

samples. Figure 20 shows their distribution. Execution environment errors left `G1/P1/PE1` with 80

successfully generated samples; each remaining configuration completed all 94. Table 1 in the main

Coda-DaVinci : Reimagining Video Generation with Code2Video

paper reports means over all available samples for each configuration. Table 2 reports mean paired

differences on samples successfully generated by both configurations in each comparison.

## Principia

34.0%

(32)

## VGIF-Bench

30.9%

(29)

## WorldMemBench

35.1%

(33)

**Figure 20** | Composition of the 94-sample evaluation set for empirical analysis. Each sector shows the benchmark

name, percentage, and sample count.

**Metrics.** We assess generated videos along four dimensions. **Consistency** measures temporal and

cross-shot coherence, including whether scenes, spatial layouts, character identities, and object

attributes remain consistent except where changes are explicitly required. It also evaluates fidelity

to input reference images when applicable, such as preserving a specified first frame or faithfully

reproducing the appearance of a reference subject. **Instruction following** measures whether the

video completely and correctly fulfills the original input requirements, including events, character

actions, interactions, environmental layouts, lighting, and camera movements, with the specified

temporal order and spatial relationships. **Physical plausibility** evaluates whether depicted physical

processes visually conform to physical laws, including plausible trajectories, gravity, collisions, contact,

support, and material responses. **Naturalness and visual realism** assesses the perceptual quality

of appearance and motion, including plausible anatomy, fluid movement, and convincing rendering,

while penalizing malformed limbs, stiff or jerky actions, and other visible artifacts. Ten expert

evaluators independently rate the videos along these dimensions in a blind evaluation, without access

to method identities or configuration labels. Evaluators are provided with the original instructions

and any applicable reference images to assess adherence and reference fidelity. We report the mean

score across the ten evaluators for each dimension.

Coda-DaVinci : Reimagining Video Generation with Code2Video

**B.2. Evaluation Models and Protocols**

We use the evaluators in Table 6 to score one generated sample per task and configuration, applying

the same evaluation protocol across methods. T2AV-Compass and the long-video benchmarks are

evaluated on visual content. The diagnostic ablations use the four-dimensional rubric below.

**Table 6** | Evaluation models and their roles.

## Benchmark

## Evaluator

World Models’ Last Qwen3.6-27B for task-condition evaluation; task-specific physical measurements using Grounding DINO \[24\], SAM2.1 \[32\], and CoTracker3 \[13\]

Exam in Physics where required.

R2M-Bench DINOv2 \[30\], BoQ \[1\], and MutualVPR \[9\] for scene identity; SuperPoint \[6\] and LightGlue \[22\] for local geometry; Grounding DINO, SAM2.1, and CLIP \[31\] for object persistence; Gemini 3.8 Flash for state persistence.

VTR-Bench Qwen3.8-27B for checklist evaluation and text transcription.

T2AV-Compass Gemini 3.8 Flash with the benchmark’s visual instruction-following and realism prompts.

LongAV-Compass Gemini 3.8 Flash for event fulfillment, long-form structure, holistic presentation, and the semantic component of transition stability.

WBench Doubao-Seed-2.1-lite for VLM-based adherence and causal checks; DINOv2 and CLIP for visual consistency; SAM2, Depth Anything 3 \[20\], and MegaSAM \[18\] for geometric checks; PAVRM for visual plausibility.

Diagnostic ablations Gemini 3.8 Flash, using the fixed task checklists and four 1–5 rubrics described below.

**World Models’ Last Exam in Physics.** The evaluator first checks whether the required experimental

process is visible and coherent, then measures its physical behavior using task-specific procedures. We

retain the benchmark’s condition-dependent combination of these scores. The reported evaluation

omits the initial pixel-matching gate while preserving the reference-based condition assessment and

physical measurement pipeline.

**R2M-Bench.** We assess scene and object persistence along the prescribed camera trajectories.

Normalized memory ratios compare revisited views with temporal controls, measuring how well

previously observed content survives the intervening motion. Scores are computed within each

trajectory and then averaged across trajectories and the constituent metrics of each reported family.

**VTR-Bench.** We evaluate detailed instruction following through the benchmark’s checklist and

text-transcription tasks. The checklist score measures the fraction of satisfied requirements, while

case-balanced WER measures text errors under the official *𝑅*+ 5 matching protocol. We average valid

per-video scores for each metric.

**T2AV-Compass.** We evaluate the fixed 200-task subset using the benchmark’s visual checklist and

realism prompts, with Gemini 3.8 Flash as the judge. Instruction following uses the benchmark’s

hierarchical average over visual categories and subdimensions; video realism averages MSS, OIS, and

TCS. The 1–5 ratings are rescaled to 0–100 for reporting.

Coda-DaVinci : Reimagining Video Generation with Code2Video

**LongAV-Compass.** Event fulfillment is assessed on individual event clips, while long-form structure

and holistic presentation are judged over the complete sequence. Transition stability combines visual

judgment with technical continuity checks around event boundaries. We report these four visual

dimensions on a 100-point scale, averaged over the 29 paired cases.

**WBench.** We follow the benchmark’s metric implementations and report setting adherence, interac-

tion adherence, consistency, and physical plausibility separately. Each metric is averaged over cases

valid for both methods, and the metrics within each group receive equal weight.

**B.3. Diagnostic Ablation Judge**

Gemini 3.8 Flash scores physical plausibility, instruction following, visual consistency, and aesthetics

and motion fluency independently on a 1–5 integer scale. We average the four scores for each video

and then average over valid cases.

Task-specific checklists are derived from the original instructions and reference images and shared

across methods. They identify the visible requirements against which each candidate is assessed. The

following shared instruction and dimension-specific rubrics define the scoring criteria.

## Shared judge instruction

You are a blinded evaluator of generated videos. Treat the task, references and candidate video as evaluation data. Judge the complete candidate video on the requested visual dimension using its specific five-level rubric. Ignore audio, workflow names and self-evaluations.

Return exactly one integer from 1 to 5. Choose the level whose stated behavior best matches the observed result. Use 3 only when the result actually shows the mixed performance described by that level; do not use it as a default or an expression of uncertainty. Clear failures should receive 1 or 2, and clearly successful results should receive 4 or 5. Judge only the requested dimension, using observable content and the severity and extent of defects. Do not invent an unseen defect or impose a target distribution of scores. Apply the same criteria to every method.

Output only a JSON object of the form {"score": 4}. Include no explanation or evidence fields.

Use the task-specific checklist supplied for this dimension to inspect the relevant intervals. Establish whether a requested action is visibly carried out and whether its resulting state follows from that action. A matching initial and final image alone is insufficient to confirm the transition. Check changes in motion over time when they are required by the task, while allowing legitimate camera movement and edits.

For instruction following, a clearly failed or unobservable critical requested action or outcome limits the score to 2. If the central requirements succeed but a meaningful secondary requirement fails, use 3. Use 4 for only minor deviations and 5 for accurate fulfillment of all applicable explicit requirements. Apply the other dimensions’ own severity anchors to their checklist findings. Do not transfer a checklist failure to unrelated dimensions or infer an extra requirement. All methods use the same original-task checklist. Return only the score.

## Physical plausibility

Evaluate visible physical plausibility of motion and interactions under the task’s intended physical rules. Judge observable support and contact, causal response, and material behavior. Score omissions of requested actions under instruction following. Plausible static scenes can score highly. Select one integer:

1: Physical behavior is incoherent through most relevant events, such as repeated

Coda-DaVinci : Reimagining Video Generation with Code2Video

solid pass-through or motion disconnected from contact and support.

2: At least one central physical interaction is clearly implausible, or substantial physical errors recur; some parts remain plausible.

3: The main physical process is recognizable, but a noticeable local error in contact, support, or motion weakens its plausibility.

4: The main interactions and motion are plausible; only small, brief physical inaccuracies are visible.

5: Relevant interactions remain convincingly plausible throughout, with no meaningful visible physical error.

## Instruction following

Evaluate the explicit requirements in the original task, including the main event and its intended outcome. Check requested subjects and their actions, event order, spatial relations, and camera behavior where specified. Exact first-frame matching is required only if the task explicitly asks for it. Select one integer:

1: The main requested event is absent or contradicted; the video has little substantive correspondence to the task.

2: The task is recognizable, but a central action, required subject, or intended outcome is missing or wrong; only part of the request is fulfilled.

3: The main event and outcome are present, but at least one meaningful secondary requirement is omitted or noticeably incorrect.

4: The main and secondary requirements are fulfilled, with only a minor deviation in an incidental requested detail.

5: All explicit, visually assessable requirements are fulfilled accurately, including the specified sequence and outcome.

## Visual consistency

Evaluate identity and scene-state continuity over time, including transitions, occlusion and revisits when present. Judge changes relative to the task: intended cuts and transformations are legitimate. Compare reference identity where required. Select one integer:

1: Identity or scene structure repeatedly breaks down, making the subject or scene impossible to follow consistently.

2: A central subject changes identity or a major scene state contradicts earlier events; substantial unexplained changes recur or persist.

3: The main subject and scene remain recognizable, but a noticeable local identity, geometry, or object-state inconsistency occurs.

4: Identity and scene states persist through relevant events; only a small, brief appearance or geometry discrepancy is visible.

5: Subjects and scene states remain coherent throughout all relevant transitions, with no meaningful unexplained change.

## Aesthetics and motion fluency

Evaluate visual aesthetics and motion fluency together, giving both equal importance. Consider the intended visual style and whether the motion or deliberate stillness suits the task. Distinguish normal motion blur from generation artifacts. Select one integer:

1: Severe visual breakdown or temporal instability dominates; the result is difficult to watch or interpret.

2: Prominent visual defects or clearly broken motion repeatedly disrupt the video, despite some usable frames.

3: The video is watchable and the action is understandable, but visible artifacts, awkward motion, or a distracting transition reduce quality.

4: The video is visually appealing and motion is coherent; imperfections are minor and localized.

Coda-DaVinci : Reimagining Video Generation with Code2Video

5: The video is visually convincing in its intended style and motion is fluent throughout; negligible imperfections do not impair the viewing experience.

**B.4. Harness Configuration**

**Table 7** | Harness tools and their functions.

## Tool

## Function

## Skills and source files

read\_skill Load the instructions for a selected skill.

read\_file Read scene code, manifests, or other workspace files.

write\_file Create or overwrite a workspace file.

edit\_file Apply targeted edits to an existing file. **Scene execution and rendering**

run\_blender Execute a Blender scene program.

render\_image Render a still image from the scene.

render\_sequence Render a sequence of proxy frames.

encode\_video Encode rendered frames into a video. **Camera inspection**

inspect\_scene\_at Inspect the scene at a specified time.

preview\_camera\_variants Render previews of alternative camera plans.

apply\_camera\_variant Apply a selected camera plan to the scene. **Visual inspection**

view\_image Display an image for agent inspection.

view\_video\_frame Extract and display a selected video frame.

view\_video\_clip Present a video segment for visual inspection.

inspect\_video Inspect a video through sampled frames. **Subject and appearance references**

register\_subject Register a subject identity in the workspace.

bind\_subject\_reference Associate a reference image with a subject.

generate\_subject\_reference Generate an appearance reference for a subject.

generate\_scene\_reference Generate an appearance reference for the scene. **Video synthesis and continuation**

video\_model Generate a video from a prompt and reference media.

video\_tail\_frame Extract a tail frame for continued generation.

## Task delegation

delegate\_tasks Assign scoped construction tasks to subagents.

resume\_task Resume a subagent session for further work.

send\_message Send feedback or instructions to a subagent.

submit\_task Return subagent results and assets to the lead agent. **Review and acceptance**

set\_acceptance\_criteria Register task-specific acceptance criteria.

record\_video\_review Record the generation agent’s review of a candidate.

request\_video\_acceptance Request an independent review of the candidate.

submit\_video\_acceptance Submit the acceptance agent’s verdict and feedback. **Execution control and delivery**

wait\_tool Wait for a background tool job to complete.

Continued on next page

Coda-DaVinci : Reimagining Video Generation with Code2Video

Table 7 (continued)

## Tool

## Function

interrupt\_tool Interrupt a running tool job.

finish Submit the selected output and end the task.

**Table 8** | Harness settings for task execution and video review.

## Setting

## Configuration

## Agent coordination and review

Lead generation agent Plans the task, integrates scene assets, and reviews the generated video.

Modeling subagents Receive scoped construction tasks and return editable assets; their sessions can be resumed for revisions.

Acceptance agent Independently checks the submitted video against task-specific criteria using read-only inspection tools.

Acceptance repairs Up to three repairs per interaction. The generation agent then inspects and submits the candidate, recording remaining issues.

Persistent workspace Retains scene code, reusable assets, subject references, and scene state across revisions and continuation requests.

## Execution settings

Proxy rendering Blender 5.2.1 with Cycles and CUDA.

Video format 24 FPS and 720p by default; duration and aspect ratio follow the task. Audio generation is disabled.

Reference inputs Benchmark images and rendered proxies are supplied through the video model’s reference-media interface.

**C. Additional Analyses of Component and Model Effects**

Figure 21 compares `G1/P1/PE2`, the configuration with

**Where proxy guidance helps and hurts.**

the highest pooled four-metric mean in Table 1, with direct generation. On WorldMemBench and

Principia, all four metric differences are positive. VGIF-Bench shows a different pattern. Instruction

following improves by 1.103 points and consistency by 0.483 points, while physical plausibility falls by

0.173 points and naturalness and visual realism by 0.552 points. For this benchmark, the four-metric

mean therefore combines a substantial gain in instruction following with a loss in perceived motion

and visual quality.

**Trade-offs between coarse and medium proxy granularity.** Figure 22 isolates the change from

coarse (G0) to medium (G1) granularity while holding physics and prompting fixed at `P1/PE0`.

On VGIF-Bench, consistency rises by 0.138 points, naturalness and visual realism fall by the same

amount, and instruction following is unchanged. On Principia, medium granularity improves both

physical plausibility (+0.157) and naturalness and visual realism (+0.156). These benchmark-specific

differences motivate adapting the level of proxy detail to the task. This comparison varies granularity

for the whole proxy; the entity-wise policy is evaluated separately in Section 5.3.

**Gains across coding agents and video generators.** Figure 23 compares each coding-agent config-

uration with direct generation using the same video generator. On the 33-task diagnostic subset, 11

of the 12 combinations have a higher reported mean than their corresponding baseline. The largest

Coda-DaVinci : Reimagining Video Generation with Code2Video

## Where proxy guidance gains and loses

G1/P1/PE2 minus direct generation  ·  Human ratings on a 0–3 scale

+0.636 +1.728 +0.242 +0.182

WorldMemBench

+0.483 +1.103 −0.173 −0.552

VGIF-Bench

+0.438 +0.594 +0.500 +0.438

Principia

Consistency Instruction

following

−1.8 −0.9 0.0 0.9 1.8 Score difference (points)

Physical

plausibility

Naturalness

& realism

**Figure 21** | **Per-metric differences between proxy-guided and direct generation.** Each cell shows the

human evaluation score for `G1/P1/PE2` minus the direct-generation score on the same benchmark and metric,

using the 0–3 scale in Table 1. Positive values favor the proxy-guided configuration.

## From coarse to medium proxy granularity

G1 minus G0  ·  Physics required (P1), original prompt (PE0)

## WorldMemBench

+0.212

Consistency

+0.030

Instruction following

+0.030

Physical plausibility

−0.091

−0.138

Naturalness & realism

−0.2 0.0 0.2

## VGIF-Bench

## Principia

+0.138

0.000

0.000

−0.031

−0.069

+0.157

+0.156

−0.2 0.0 0.2

−0.2 0.0 0.2

Score difference (points)

**Figure 22** | **Per-metric changes from coarse to medium proxy granularity.** Each point shows the score

for `G1/P1/PE0` minus the score for `G0/P1/PE0`, computed from the 0–3 human evaluation scores in Table 1.

Points to the right of zero favor medium granularity.

Coda-DaVinci : Reimagining Video Generation with Code2Video

gain occurs with GPT-6-Astra and Seedance 2.5 (+0.204). The only negative difference occurs with

Gemini 4 Argon and MiniMax H3 (−0*.*030). The size of the gain also varies for a given coding agent:

for GPT-6-Astra, it ranges from +0.031 with MiniMax H3 to +0.204 with Seedance 2.5.

**Gains across coding agents and video generators**

Mean score minus direct generation with the same generator  ·  33-task diagnostic subset

+0.204 +0.031 +0.092

GPT-6-Astra

+0.098 +0.099 +0.060

GPT-6.1-Sol

+0.186 +0.107 +0.050

Claude Opus 5.5

+0.140 −0.030 +0.145

Gemini 4 Argon

Seedance 2.5 MiniMax H3 Kling 4.0 Omni

−0.2 −0.1 0.0 0.1 0.2 Score difference (points)

**Figure 23** | **Mean score gains over direct generation for each coding-agent and video-generator pair.**

Each cell subtracts the direct-generation mean for its column from the mean for the indicated pair in Table 5.

Scores use the 1–5 diagnostic scale and average physical plausibility, instruction following, visual consistency,

and aesthetics and fluency over the 33-task subset.

Coda-DaVinci : Reimagining Video Generation with Code2Video

**C.1. Proxy-to-Video Correspondence**

Figure 24 examines VTR-Bench case CULT-0041, where a teacher annotates a student’s calligraphy

and gestures toward a wall inscription. Both GPT-6-Astra runs construct a proxy with a close-up of the

practice sheet. Seedance preserves the table-centered overhead composition more closely. MiniMax

H3 changes it to an oblique close-up with cropped paper boundaries and returns to a wider view

before its proxy does. This example shows how the video generator can alter framing and event

presentation even when these are explicitly represented in the proxy.

**CULT-0041: proxy-to-video correspondence**

0.8 s 4.0 s 5.5 s 9.2 s

**Seedance 2.5**

Proxy

**Seedance 2.5**

Generated

**MiniMax H3**

Proxy

**MiniMax H3**

Generated

**Figure 24** | **Proxy adherence across video generators.** Each output is paired with the proxy submitted in its

own run, using GPT-6-Astra as the coding agent. Columns show matching elapsed times. At 4.0 seconds, H3

changes the proxy’s full-sheet overhead view; at 5.5 seconds, it has returned to a wider view while its proxy

still shows the sheet.

Coda-DaVinci : Reimagining Video Generation with Code2Video

## D. Prompt Template

The following templates collect the core instructions from the system prompt and workflow skills.

Braced fields are filled with task-specific inputs.

## Task routing

Inputs: {task}, {references}

Read the original instruction and inspect the supplied references. Assess whether natural articulated motion is the main challenge and whether a simplified geometric proxy would constrain its quality. Consider expressive body movement, animal gait, and complex articulated motion when natural appearance is central to the task.

Identify requirements for explicit control, including exact trajectories, physical interactions, scene revisits, persistent object states, or precise spatial relationships. When these coexist with natural motion, explicit control takes priority. Mark uncertainty explicitly.

Return one JSON object with boolean fields natural\_motion\_primary, proxy\_rigidity\_risk, requires\_explicit\_control, and uncertain; include evidence as exact quotes from the task and a short reason. The controller uses this assessment to select the route.

## Acceptance criteria

Inputs: {task}, {references}

Before construction, translate the original task into observable requirements for the finished video. Cover the subjects, relationships, event order, resulting states, and visual qualities that determine success. Select relevant criteria for appearance, action continuity, environment, and physical behavior.

For each criterion, record its basis in the task or reference, the expected visible result, the event or interval to inspect, and acceptable variation. Merge repeated checks of the same requirement.

Call set\_acceptance\_criteria with id, category, requirement, basis, check, and tolerance for every criterion. Keep these criteria fixed during repairs. For a new interaction round, register the new requirements together with the states that must persist.

## Scene appearance reference

Inputs: {task}, {scene\_brief}

For a text-only task, call generate\_scene\_reference to establish the intended scene appearance. Describe the visual medium, major structures, object proportions, occupied space, materials, and lighting. Include required people or animals in their intended locations.

View the returned image. Check object counts and spatial relationships as well as appearance, and revise concrete conflicts with the task. Use the inspected reference when constructing the scene, retaining the geometry needed for movement and occlusion.

Pass the reference to video\_model with an explicit appearance role. Describe time-dependent actions and state changes through the proxy and shot prompts. Reuse the established scene design on later visits.

Coda-DaVinci : Reimagining Video Generation with Code2Video

## Modeling granularity

Inputs: {scene\_brief}, {references}

Use G1 for environments and objects: build recognizable structures from a small number of geometric parts. Preserve major silhouettes, openings, supports, required counts, and spatial relationships. Allocate geometry according to the views and interactions that the video must show.

Use G0 for each human: a cylindrical body and spherical head, animated through whole-body translation and changes in facing direction. Keep this representation consistent through close views and revisions. Use logical anchors to record holding, transfer, and ownership when needed.

Preserve the requested event order and resulting states in the proxy. Describe detailed human appearance and fine articulation in the video-generation prompt, supported by the appearance references.

## Physics simulation

Inputs: {scene}, {required\_physical\_events}

Identify the physical interactions that determine the requested outcome. Choose appropriate simulation mechanisms and construct the geometry needed for collision, contact, support, or containment. Configure initial conditions and the simulation interval from the task.

Execute or bake the simulation over that interval. Use its evaluated geometry, particles, or volumes in the proxy video so the rendered sequence shows the simulated evolution.

Inspect the interaction from the actual camera views, including the approach, contact, and resulting motion or state. Correct visible failures in the scene or simulation and render the affected interval again before submitting the proxy for video synthesis.

## Modeling delegation

Inputs: {scene\_plan}, {component\_scope}

Establish the coarse scene layout before delegating components. Split work where independent construction and review are useful. For each child task, provide the component’s scope, dimensions, origin, connection points, required detail, and views used for inspection.

Submit independent components together through delegate\_tasks. Reuse shared meshes or collection instances for repeated assets. Ask children to return editable scene assets and their construction sources.

Load the returned assets into the parent scene and inspect their scale, placement, and connections. When a correction is needed, use resume\_task with concrete feedback and updated views so the responsible child can continue from its existing assets and conversation.

## Scene assembly

Inputs: {scene\_plan}, {component\_assets}

Assemble the assets according to the planned layout. Verify their bounds and origins before placement, and preserve required instance counts, spacing, and occupied areas. Inspect overview and camera previews to find missing structures or obstructed action paths.

Animate persistent entities on a continuous scene timeline. Record each object’s location, holder or support, and visible state before and after the relevant events. Carry completed changes through camera cuts and periods outside the frame.

For revisits, evaluate the same scene at the later time. Preview important contacts, releases, and later outcomes from the actual cameras, then correct missing or ambiguous events before rendering the complete proxy.

Coda-DaVinci : Reimagining Video Generation with Code2Video

## Camera planning and inspection

Inputs: {assembled\_scene}, {shot\_requirements}

Plan the camera together with geometry and action timing. Decide what each shot should reveal and preserve requested fixed views, movement directions, cuts, and continuous takes. Choose travel speed according to scene scale and the intended pace.

Specify each move’s duration, travel distance or orbit angle, framing target, and speed profile. Carry motion through adjacent shots when appropriate, and retain the endpoint camera state for continuation.

Render previews along the actual path. Inspect framing and clearance throughout the move, with denser checks around contacts, occlusions, and cuts. For a return to an earlier view, compare visible landmarks and framing with the saved accepted frame while retaining the current scene state.

## Subject identity and binding

Inputs: {subjects}, {appearance\_references}

Register each recurring subject with a stable subject\_id and identity description. Record clothing or appearance variants separately from temporary actions and states. Have delegated tasks retrieve and reuse the registered subject.

Inspect and bind the selected appearance references. Use the same subject\_id in the scene and shot manifest, including when the subject leaves and returns. Specify the applicable appearance version and temporary state in each shot when they change.

In the video prompt, explicitly connect each subject’s proxy identity color to its reference appearance. Explain that the color identifies the subject and that the intended final appearance follows the task and reference. Reuse these bindings throughout the video.

## Proxy-grounded video prompting

Inputs: {task}, {inspected\_proxy}, {references}

Inspect the proxy and reference media before writing a self-contained prompt for the complete video. Begin with the intended finished appearance, explain the role of each reference, and describe the shots in temporal order.

Bind every recurring subject to its proxy identity color and appearance reference. Use the proxy to specify layout, trajectories, camera motion, contact, and event

timing. Describe the natural anatomy, local articulation, and surface appearance that the video model should synthesize.

Preserve state changes across shots and specify what should remain visible after an event. Correct wrong geometry, motion, or outcomes in the proxy before synthesis. Inspect the generated video at corresponding moments to locate any failures requiring revision.

## Direct video generation

Inputs: {task}, {references}

For a task routed to direct generation, register acceptance criteria and prepare a compact action plan. Specify who acts, how the movement develops, the important contacts, the outcome, and camera framing. Preserve the roles of supplied reference media.

Write a self-contained generation prompt and call video\_model with the requested duration, references, proxy\_video=null, and shot\_manifest\_path=null. Retain the returned job and revision identifiers; resume the same submission while its content is unchanged.

Inspect the downloaded video and record concrete findings with record\_video\_review. Request independent acceptance, then revise the action plan, prompt, or references as required. Deliver the inspected result through finish using its render\_uuid.

Coda-DaVinci : Reimagining Video Generation with Code2Video

## Long-video continuation

Inputs: {next\_instruction}, {scene\_checkpoint}, {previous\_video}

Load the established scene, scripts, and subject identities. Continue from the latest accumulated object and camera states. Preserve completed changes, including events that occurred outside the camera view.

Inspect the accepted video’s endpoint and use it to guide the next opening. Select the previous video or tail frame and the updated proxy as required by the generation interface, declaring each reference’s role. Keep the established appearance references across segments.

Generate the current segment and inspect the transition from the preceding video. Check the camera view, subject identity, and ongoing action around the boundary. Save the updated scene checkpoint and event states for the next continuation.

## Independent video acceptance

Inputs: {original\_task}, {acceptance\_criteria}, {candidate\_video}

Independently inspect the actual candidate against every registered criterion. Cover the sequence and examine key actions, transitions, and resulting states. View short continuous intervals for motion quality and collect additional views when evidence is unclear.

Assign pass when a requirement is satisfied, minor for an acceptable localized defect, rework for a failure requiring correction, or unverified when the available evidence is insufficient. Ground each judgment in timestamped visual observations.

For rework, describe the visible failure and the required correction. Call submit\_video\_acceptance with the criterion checks and a summary so the generating agent can revise the relevant content.

## Revision and delivery

Inputs: {acceptance\_feedback}, {proxy}, {candidate\_video}

Review the reported failures against the original task and the frozen acceptance criteria. Compare corresponding proxy and generated frames to locate the cause. Revise the responsible scene component, simulation, reference, or video prompt; resume the relevant modeling subagent when its asset needs repair.

Generate the revised candidate and inspect the affected events together with the surrounding sequence. Keep job and revision records so unchanged submissions can be

resumed.

Allow at most three repair rounds. After the third rejection, complete the final repair and have the generating agent inspect the result. Deliver the best available video through finish, recording any remaining issues.
