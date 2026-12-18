---
title: "Embo-Harness: Towards Understanding Frontier-Model-as-Policy Harness"
source: "Hugging Face Daily & Monthly Papers"
source_id: "huggingface-papers"
category: "paper"
url: "https://arxiv.org/pdf/2611.31201"
author: ""
published: "2026"
fetched_at: "2026-12-17T10:22:51+00:00"
tags: []
---

# Embo-Harness: Towards Understanding Frontier-Model-as-Policy Harness

_Original: https://arxiv.org/pdf/2611.31201_

https://dravenalg.github.io/projects/Embo-Harness/

Xiao-Ming Wu1, Kang Liao1, Yuexiao Ma1, Taolin Zhang1, Mingqian Zhou1

Nuo Chen5, Ziming Li6, Yihang Luo1, Rui Li1, Zhonghua Wu3

Tianyu Xie4, Xiawu Zheng4, Zhongang Cai3, Zhi Hou2, Chen Change Loy1\*

1S-Lab, Nanyang Technological University 2ACE Robotics 3SenseTime Research

4Xiamen University 5Lenovo Robotics Lab 6University of Connecticut

**(a) recipe:** *use frontier models’ native can-do* **(b) insight:** *robotic ability stems from spatial perception*

## Embo-Harness

harness time (min.) 13.9

14.8

14.6

13.6

100

10.5

10.5 8.6

**96.7**

**90.0** **83.3**

80

## baseline setup

joint absolute chunk 15

astra medium image 224

**65.0**

**58.3**

## baseline

**45.0**

**43.3** **43.3**

joint absolute

EEF absolute

chunk 8 astra xhigh

image

multiact

refine

**pi0.5**

640

VLA

## (c) demos

90

*low-level action,* *although understand,*

*directly generate and use*

*destination is enough*

70

*but not help*

60

**(-18.3)**

**(+5.0)**

**(-23.3)**

gen. gen. destination action

w/ joint-bias

w/o joint-bias

w/ w/o traj.-bias traj.-bias

Pour the water from the blue cup into the white cup. Stack the yellow block on top of the green block.

Pouring water forward avoids spilling it onto the gripper.

Place the potato in the basket.

*Place the lid of the same color onto the game piece on the table.*

![Figure 1](assets/embo-harness-towards-understanding-frontier-model-as-policy-harness-00794719/figure-01.png)

Remove the green block first before placing the yellow one on top.

Insert the flower into the vase.

Turn on the faucet to wash the dishes.

*Figure 1. **Embo-Harness: (a) Recipe.** We progressively develop a frontier-model-as-policy harness on RoboLab benchmark (20 tasks in 3 runs). Short multi-action sequences enable multiple consecutive actions in a single call. **(b) Insight.** Joint bias refers to direct jointangle generation without IK assistance, while trajectory bias refers to frame-wise action generation instead of target-pose prediction with interpolation. EEF destination prediction directly generates the final target pose. **(c) Demos.** Real-world manipulation demos.*

## Abstract

*Frontier multimodal models exhibit extraordinary gener-* *alization in generating robot actions from observations* *and instructions, enabling a new paradigm in which they* *serve directly as policies within closed-loop robotic har-* *nesses. However, the design principles of such harnesses,*

\*Corresponding author.

*and the capabilities underlying their strong performance,* *remain unclear. We present Embo-Harness, a framework* *for systematically studying frontier-model-as-policy har-* *nesses. We investigate four components of the robotic agen-* *tic loop, namely, prompting, planning, action execution,* *and tool use, and distill six empirical findings into a practi-* *cal recipe. This recipe prioritizes interfaces that exploit the* *model’s native visual reasoning and tool-use capabilities*

*over handcrafted plans, skills, or action priors, and iden-* *tifies effective choices for action representation, chunking,* *reasoning effort, visual observations, short multi-action se-* *quences, and policy refinement. On RoboLab-120, Embo-* *Harness achieves an 83.3% success rate, outperforming the* *strongest reported baseline by 26.2 percentage points. It* *also succeeds in 15 of 20 zero-shot trials across four real-* *world manipulation tasks. Beyond performance, controlled* *interventions indicate that the studied model depends more* *strongly on accurate spatial target estimation than on ex-* *plicit low-level joint or trajectory generation. These results* *provide both a practical recipe for building strong frontier-* *model-as-policy harnesses and a clearer account of the ca-* *pabilities that drive their performance.*

## 1. Introduction

Recent advances in frontier models, such as GPT-6- Astra \[49\], are reshaping robotic manipulation \[62, 74\]. Their remarkable generalization capabilities enable them to handle complex instructions, diverse environments, longhorizon manipulation, and failure recovery, substantially outperforming existing robot foundation models (RFMs), such as Vision-Language-Action models (VLAs) \[6, 36, 38, 67, 78\] and World Action Models (WAMs) \[42, 71, 73\], on recent benchmarks \[14, 46, 68, 77\], offering a different possibility for future robotic policies. A robotic harness is the software loop that connects observations and instructions to planning, tool use, action generation, execution, and feedback. As illustrated in Figure 2, existing robotic harnesses can be broadly divided according to how actions are produced. Tool- or code-as-policy \[16, 20, 24, 29, 31, 33, 34, 44, 65\] harnesses use multimodal models \[3, 27\] for high-level planning but execute actions through predefined tools or generated code. Model-as-policy \[56, 58, 75\] harnesses instead delegate action generation to specialized learned policies. Recent frontier-model-as-policy harnesses take a further step by using the frontier model itself to plan and generate robot actions within a closed loop. Recent studies have established the feasibility of this paradigm \[15, 43, 61– 63, 74\]. For example, SenseNova-RoboRSI \[62\] improves a frontier-model policy through recursive self-improvement based on prior training datasets and test-time execution rollouts, while GPT-as-Policy \[61\] and related studies \[17, 49\] profile the native robotic capabilities of frontier models. However, these works primarily demonstrate or improve the performance of particular systems. They do not systematically study which harness components are responsible for the gains, or why general-purpose frontier models can outperform policies specialized for robotic control. We address these questions through **Embo-Harness**, a controlled study for frontier-model-as-policy harnesses.

![Figure 2](assets/embo-harness-towards-understanding-frontier-model-as-policy-harness-00794719/figure-02.png)

*Figure 2. **Typical Robotic Harness Paradigms.** (1) *Tool/code-as-* *policy* harnesses leverage frontier models for high-level planning while relying on predefined tools or generated code for action execution. (2) *Model-as-policy* harnesses delegate action generation to specialized policy models. (3) *Frontier-model-as-policy* harnesses directly generate robot actions using frontier models. All three paradigms operate within a closed-loop framework, differing primarily in how robot actions are generated.*

Starting from a common baseline, we vary individual design factors and progressively integrate the effective choices, rather than optimizing the complete system as a single configuration. Our study covers four dimensions of the robotic agentic loop: prompting, planning, action execution, and tool use. The resulting six findings can be summarized into three principles. *First*, suitable action representations and execution strategies are essential: frontier models more effectively generate end-effector actions than jointspace actions and favor short, fixed-length action chunks over adaptive chunking. *Second*, their performance benefits substantially from stronger reasoning and richer visual observations, including higher resolutions and complementary viewpoints. *Third*, tools and learned policies should complement the model’s native capabilities rather than replace them: manually designed plans and failure-derived reminders provide limited benefits, whereas short multi-action sequences and VLA refinement improve effectiveness and efficiency. Guided by this recipe, Embo-Harness achieves an 83.3% success rate on RoboLab-120, compared with 57.1% for SenseNova-RoboRSI, the strongest existing baseline. It also completes 15 of 20 zero-shot trials across four real-world manipulation tasks. Beyond performance, we further investigate why frontier models succeed as robotic policies. Although they can generate joint-level and trajectory-level actions commonly learned by VLAs and WAMs, explicitly requiring such generation degrades performance. In contrast, directly predicting the final EEF destination outperforms short-range action generation, suggesting a stronger reliance on spatial perception than low-level action generation. We further validate

this hypothesis through spatial position estimation experiments, observing broadly aligned trends with manipulation performance across reasoning efforts and visual resolutions, as well as comparable errors between direct position estimates and gripper positions in failed grasps, both measured against ground-truth target positions. These findings further highlight the central role of spatial perception in frontier models’ robotic capabilities.

## 2. Revisiting Agentic Robotics

Robot policies map task instructions and observations to executable actions \[2, 40, 47, 51\]. Traditionally, these policies relied on handcrafted rules and specialized tools \[8, 19, 59, 60\], while recent advances in neural networks and large-scale robot data have enabled learned policies \[7, 18, 26, 55, 76\] and robot foundation models (RFMs), including Vision-Language-Action models (VLAs) \[6, 36, 38, 67, 78\] and World Action Models (WAMs) \[42, 71, 73\]. Beyond standalone policies, **agentic robotics** employs software-based harnesses to coordinate perception, planning, action execution, and tool use within a closed-loop framework. As illustrated in Fig. 2, existing robotic harnesses can be broadly categorized into three paradigms based on how robot actions are generated. **Tool/code-as-policy.** These harnesses typically leverage vision-language models for perception and high-level planning, while relying on predefined tools or generated code for action execution \[10, 12, 16, 20, 21, 24, 25, 29– 31, 33, 34, 41, 44, 57, 65, 72\]. Such tools include object detection \[48\], segmentation \[9, 39, 52\], grasp detection \[11, 22, 66\], and motion planning \[19, 60\]. Code-as- Policy methods further enable flexible composition and invocation of these tools through code \[24, 25, 29, 44\]. **Model-as-policy.** Rather than relying solely on predefined tools, these harnesses delegate action generation to learned policy models, while VLMs coordinate high-level planning, execution, and feedback \[28, 32, 35, 53, 56, 58, 64, 70, 75\]. By integrating specialized policy models into the agentic loop, these approaches combine high-level reasoning with learned low-level control . **Frontier-model-as-policy.** Recent advances in frontier models, such as GPT-6-Astra, have introduced a new paradigm in which frontier models directly generate robot actions, integrating perception, planning, and action generation within a unified agentic loop \[15, 17, 37, 43, 45, 61– 63, 74\]. Recent studies show that frontier models exhibit remarkable generalization, outperforming several VLA and WAM baselines on robotic manipulation benchmarks \[62, 74\]. However, existing studies have primarily focused on demonstrating their capabilities, leaving open how to effectively design frontier-model-as-policy harnesses and what underlying capabilities drive their performance. Thus, we introduce **Embo-Harness** to systematically de-

![Figure 3](assets/embo-harness-towards-understanding-frontier-model-as-policy-harness-00794719/figure-03.png)

*Figure 3. **Overview of the Robotic Agentic Loop.** A robotic harness consists of four key dimensions: 1) *Prompting*, including task instructions and visual observations; 2) *Planning*, including context management, planning strategies, and model and reasoning effort selection; 3) *Tool Use*, including acting tools and policy models; and 4) *Action Execution*, including action formats, action chunking, and asynchronous execution. These dimensions operate within a closed-loop framework and form the design space systematically explored in Embo-Harness.*

velop a practical harness recipe and investigate the under-lying capabilities of frontier models. A concurrent online blog, Astranomy \[69\], similarly explores frontier models for robotic manipulation. Our work further develops a uni-fied recipe through progressive exploration and investigates their underlying capabilities, highlighting the importance of spatial perception over low-level action generation.

## 3. Developing Embo-Harness

Frontier models have reshaped robotic harnesses while introducing a fundamental design challenge: how to fully leverage their capabilities within an agentic loop. Toward this end, we systematically explore four key dimensions of the robotic agentic loop: prompting, planning, action execution, and tool use, as illustrated in Fig. 3. Specifically, prompting covers text prompts and visual inputs; planning involves context management, planning strategies, and model selection; action execution considers action representations, action chunk sizes, and asynchronous inference; and tool use further extends the harness through combined action generation and integration with robot policies. **Baseline Setup.** For our exploration, we follow the experimental setup of π0.5 \[36\]. Specifically, we adopt absolute joint positions as the action representation with an action chunk of 15, providing only task instructions and dualview images at a resolution of 224 × 126 as inputs. We use GPT-6-Astra with medium reasoning effort as our baseline, operating in goal mode for task execution. We adopt a progressive evaluation protocol, where each experiment varies a single design factor while keeping all others fixed. The best-performing configuration identified at each stage is then carried forward to subsequent experiments, progressively refining the harness recipe. The full exploration results are shown in Table 1. All experiments are conducted on a subset of 20 tasks from the RoboLab benchmark \[68\], with 3 trials per task to reduce the impact of randomness.

*Table 1. **Ablation across the robotic harness design space on** **RoboLab (20 tasks, 3 runs).** We evaluate the effects of different design choices across four key dimensions: action execution, planning, prompting, and tool use. We report success rate (SR), task completion score (Score), and harness execution time.*

## Model

## SR (%) Score Harness time (min.)

## Action Execution

*action space* joint absolute 43.3 52.2 13.6 joint delta 48.3 53.8 12.1 EEF absolute 43.3 51.9 8.6 EEF delta 45.0 51.4 9.0

*action chunking* chunk 4 40.0 50.8 9.0 chunk 8 58.3 68.3 10.5 chunk 15 43.3 51.9 9.0 chunk 30 21.7 28.1 5.0

*action exection* syn. exection 58.3 68.3 10.5 asyn. exection 51.7 53.6 12.5

## Planning

*model type and effort* GPT-6-astra-medium 58.3 68.3 10.5 GPT-6-astra-high 51.7 55.6 14.5 GPT-6-astra-xhigh 65.0 69.2 13.9 GPT-6.1-sol-medium 40.0 44.4 12.8 GPT-6.1-terra-medium 38.3 39.7 12.1

*planning* implicit planning 65.0 69.2 13.9 explicit planning 61.7 65.0 16.5

*context* full context 65.0 69.2 13.9 cut visual history context 8x token cost (regen. KV-cache)

## Prompting and Visual Inputs

*prompt* system prompt only 65.0 69.2 13.9 with notice reminder 60.0 60.3 15.3

*views* two views 65.0 69.2 13.9 single view 30.0 36.4 13.1

*visual resolution* image 224 × 126 65.0 69.2 13.9 image 320 × 180 71.7 73.6 13.4 image 640 × 360 83.3 86.7 14.6

## Tool and Policy Integration

*short action sequence as tool* one action at a time 83.3 86.7 14.6 with action sequence 90.0 90.0 10.5

*policy models as tool* frontier model only 90.0 90.0 10.5 select policy models 58.3 62.2 4.4 refine policy models 96.7 96.7 14.8

### 3.1. Action Execution

**Action Format.** We first investigate action execution, the dimension most closely related to robot control, by examining whether frontier models can understand and generate different action representations and identifying the most effective one. In robotic manipulation, two common action representations are end-effector (EEF) actions, which specify the spatial position of the robot end-effector, and joint-space actions, which specify the angles of individual robot joints. Given the robot’s kinematic parameters, EEF actions can be converted into joint-space actions through inverse kinematics (IK). Both representations can be further expressed as absolute values or relative offsets (delta) from the previous timestep, resulting in four action formats. As shown in Table 1, *frontier models can handle all four for-* *mats with comparable success rates. However, generating* *joint-space actions is more challenging and incurs longer* *execution times.* We observe that frontier models often resort to writing code to use IK to compute joint values, directly generating them in only approximately 30% of cases, typically for simple or repeated actions. Absolute and delta formats exhibit comparable performance and time cost. **Action Chunk.** We next investigate whether frontier models can adapt their generated actions to different action chunk sizes. We observe that frontier models tend to predict similar target positions regardless of the specified chunk size, suggesting limited awareness of action execution horizons (detail in appendix). Consequently, larger chunks result in slower movements and may exhaust the episode step budget, while smaller chunks may provide insufficient execution time to reach the target, requiring repeated action execution to the same target. As shown in Table 1, *a chunk size* *of 8 achieves the best performance by balancing movement* *speed and execution horizon, outperforming both larger* *and smaller chunk selections.* **Asynchronous Execution.** We next investigate whether frontier models can support asynchronous inference, a technique commonly used in robot policies to reduce execution latency. Specifically, asynchronous inference starts generating the next action chunk before the current chunk finishes executing, allowing the next chunk to be ready upon completion and thereby reducing the idle time between consecutive chunks. For frontier models, this requires anticipating the future robot state after executing the current chunk and generating subsequent actions accordingly. However, Table 1 shows that *frontier models struggle to anticipate* *such future states and instead focus primarily on immedi-* *ate movements*. Therefore, we do not employ asynchronous inference in subsequent experiments.

### 3.2. Planning

**Model Types.** Having established the recipe for action execution, we next turn our attention to model selection

and planning. We first investigate the impact of different frontier models and reasoning efforts. For instance, GPT models \[49\] offer different variants (*e.g*., 6-Astra, 6.1- Sol, 6.1-Terra) and reasoning efforts (*e.g*., xhigh, high, and medium). As shown in Table 1, *stronger model variants* *and higher reasoning efforts generally achieve better per-* *formance.* Interestingly, medium reasoning effort outperforms high, suggesting that more reasoning does not necessarily translate into better action execution. **Explicit Planning.** We next investigate whether explicit planning improves robotic manipulation performance. Specifically, we compare two strategies: implicit planning, where the goal model directly plans and executes the task, and explicit planning, where an additional model call in plan mode decomposes the task into subtasks, which are then sequentially executed by the goal model. As shown in Table 1, *explicit planning provides no performance im-* *provement while increasing execution time due to addi-* *tional planning overhead.* **Context Management.** We further investigate whether frontier models require the full interaction history for action generation. During task execution, the interaction history continuously grows with new observations, although earlier observations may not always be necessary for sub-sequent actions. Our experiments show that *removing his-* *torical observations reduces execution time while maintain-* *ing comparable performance. However, this substantially* *decreases the KV-cache hit rate from over 95% to approxi-* *mately 25%, resulting in a 7–8*× *increase in uncached token* *consumption.*

### 3.3. Prompting and Visual Inputs

**Notice Reminder.** Having explored model selection and planning, we next investigate whether additional prompt guidance improves robotic manipulation performance. Specifically, we employ recursive self-improvement (RSI) to analyze failure cases from baseline rollouts and distill 12 task-agnostic textual reminders, also removing all task-specific information to retain only task-agnostic guidance. As shown in Table 1, *these reminders decrease per-* *formance and also increase execution time, suggesting that* *introducing failure-derived robotic skills offers limited ben-* *efits to frontier models.* Details of reminders are provided in the appendix. **Visual Views.** Multi-view observations are a key design choice in robotic policies, providing complementary visual information for manipulation. We next investigate whether this design is equally important for frontier-model-as-policy harnesses. Following conventional robot policies, our baseline uses both third-person and wrist-view observations, which we compare against using only a single third-person view. As shown in Table 1, *removing the wrist view leads* *to a performance drop, highlighting the importance of com-*

*plementary visual viewpoints for robotic manipulation.* **Visual Resolution.** We next investigate the impact of visual input resolution on robotic manipulation performance. Specifically, we evaluate different input resolutions to examine their effects on action execution. As shown in Table 1, *higher-resolution visual inputs provide finer spa-* *tial details, leading to substantial improvements in harness* *performance.* For the remaining experiments, we adopt a higher visual resolution of 640 × 360.

### 3.4. Tool and Policy Integration

**Short Multi-action Sequences.** We further investigate whether additional tools can further enhance harness performance, focusing on short multi-action sequences that enable multiple consecutive actions to be executed together. Specifically, we introduce an additional tool that allows frontier models to generate multiple consecutive actions in a single output without observing intermediate states. As shown in Table 1, *this strategy further improves both task* *performance and execution speed.* We further analyze the short multi-action sequences employed during task execution and identify three common patterns: (1) approach, grasp, and retreat; (2) lower, release, and withdraw; and (3) repetition of previously executed action sequences. Over-all, short multi-action sequences are used in approximately 30% of cases, with an average of three actions generated per sequence. These results motivate the inclusion of short multi-action sequences as a tool in our harness. **VLA Integration.** Finally, we investigate how to integrate VLAs into the harness to assist action execution. Specifically, we explore two strategies: (1) *VLA selection*, where frontier models decide at each step whether to execute actions themselves or delegate execution to a VLA; and (2) *VLA refinement*, where a VLA proposes an action at each step, which frontier models then refine and execute. As shown in Table 1, VLA selection substantially reduces execution time but also degrades task performance. We observe that frontier models struggle to accurately assess VLA capabilities and tend to delegate most actions to the VLA, even when its predictions are unreliable. In contrast, *VLA* *refinement achieves the best performance, suggesting that* *VLAs and frontier models possess complementary capabil-* *ities and that refining VLA-proposed actions leads to more* *effective task execution*. It is noteworthy that this result does not rule out selection as a strategy: calibrated exposure to the VLA’s successes and failures, or an explicit estimate of its confidence, may enable more reliable delegation. We leave this possibility to future work.

### 3.5. Recipe Summary

Through systematic exploration, we distill a practical recipe for building strong frontier-model-as-policy harnesses, as

![Figure 4](assets/embo-harness-towards-understanding-frontier-model-as-policy-harness-00794719/figure-04.png)

*Figure 4. **Overview of Embo-Harness.** Embo-Harness is designed to leverage the model’s native visual reasoning and tool-use capabilities over handcrafted plans, failure-derived skills, or action priors. The harness takes task instructions and high-resolution visual observations as inputs to GPT-6-Astra with xhigh reasoning effort. The frontier model produces short, fixed-length chunks of absolute end-effector (EEF) actions. Short multi-action sequences and VLA refinement are further integrated as tools to enhance manipulation performance. Zoom in for best view of the demos.*

illustrated in Fig. 4. Overall, our findings highlight the importance of leveraging frontier models’ native capabilities through effective choices for action representation, chunking, reasoning effort, visual observations, short multi-action sequences, and policy refinement.

### 3.6. Evaluating Embo-Harness

**Benchmark Evaluation.** We evaluate our method on RoboLab-120 \[68\], a high-fidelity simulation benchmark built on NVIDIA Isaac Lab. The benchmark consists of 120 tabletop manipulation tasks spanning three key competencies: visual, relational, and procedural reasoning. We adopt the DROID robot configuration, featuring a 7-DoF Franka Panda arm equipped with a Robotiq 2F-85 gripper and ZED camera observations. All methods are evaluated out of the box without task-specific fine-tuning, ensuring a fair and consistent comparison. We report two performance metrics, success rate (SR) and task completion score (Score), following Yang *et al*. \[68\]. SR measures the percentage of successfully completed episodes, while Score measures the

**Real-world robotic setup for Embo-Harness.** Our setup consists of a Franka Research 3 (FR3) robot arm equipped with a Robotiq 2F-85 gripper, a wrist-mounted ZED Mini camera, and an external ZED 2 camera. We illustrate the objects and workspace used for real-world tabletop manipulation tasks.

average proportion of successfully completed subtasks per **Real-World Evaluation.** To further validate the effectiveness of our method in real-world environments, we establish a physical robot setup closely matching the RoboLab configuration, as seen in Figure 5. We evaluate our method on four real-world tabletop manipulation tasks.

#### 3.6.1. Benchmark Evaluation Results

We evaluate Embo-Harness on the full RoboLab-120 benchmark against three categories of baselines: VLAs, WAMs, and agentic methods. Among the agentic baselines, SenseNova-RoboRSI \[62\] is a closely related frontiermodel-as-policy approach that, like ours, employs GPT-6- Astra for robot action generation. As shown in Table 2, Embo-Harness achieves an SR of 83.3% and a Score of 89.2, outperforming all compared methods on both metrics where reported. Notably, relative to SenseNova-RoboRSI, the strongest baseline, it improves SR by 26.2 percentage points and Score by 19.3. These results demonstrate the effectiveness of our systematically developed harness recipe, highlighting the importance of leveraging frontier models’ native capabilities rather than imposing handcrafted robotic priors. We note that the concurrent work AMP1 \[10\] also reports strong performance. However, its reliance on an external high-accuracy depth estimator makes the evaluation settings different, precluding a direct comparison.

#### 3.6.2. Real-World Evaluation Results

We further evaluate Embo-Harness on four real-world manipulation tasks: block stacking, fruit packing, dish washing, and flower arranging. All experiments are conducted in a purely zero-shot setting, without any task-specific memory or hints. As shown in Table 3, Embo-Harness consistently outperforms our baseline setup, achieving 5/5 successes in both block stacking and fruit packing, 2/5 in dish washing, and 3/5 in flower arranging. The remaining failures primarily stem from limitations in fine-grained spatial

**Comparison on the full RoboLab-120 benchmark.** Table 2. **best** We report the success rate (SR) and score. The and

![Table 3](assets/embo-harness-towards-understanding-frontier-model-as-policy-harness-00794719/table-01.png)

*Table 3. **Real-world evaluation of Embo-Harness.** We compare Embo-Harness with the baseline across four real-world manipulation tasks: block stacking, fruit packing, dish washing, and flower arranging. We report the success/total number for each task.*

## Policy Block Stacking

## Fruit Packing

Baseline 4/5 3/5 **5/5** **5/5** Embo-Harness

## Policy Dish Washing

## Flower Arranging

Baseline 0/5 0/5 **2/5** **3/5** Embo-Harness

perception. Specifically, dish washing requires precise localization of a small faucet switch, which remains challenging for current frontier models. Similarly, flower arranging requires accurate alignment with the vase opening, which becomes difficult to observe from the wrist-view camera at tilted orientations. Despite these challenges, Embo-Harness demonstrates promising zero-shot generalization to realworld robotic manipulation.

## 4. Why Frontier Models Succeed in Robotics

The emergence of frontier models as competitive robot policies raises a broader question for embodied intelligence: what capabilities enable general-purpose multimodal models, not specifically designed for low-level robot control, to rival or even surpass specialized VLA and WAM policies? Answering this question is important not only for under-standing current systems, but also for determining which capabilities and training signals future robot foundation models should prioritize. We investigate three related questions: whether frontier models encode low-level joint and trajec-

tory patterns, whether such knowledge contributes to successful manipulation, and, if not, which more general capability accounts for their performance.

### 4.1. Evaluating Low-level Action Generation

To answer the first two questions, we investigate whether frontier models exhibit characteristic biases of low-level robotic actions and whether these biases contribute to their manipulation capabilities. Specifically, we consider two levels of low-level actions: 1) **trajectory-level bias**, which captures frame-to-frame motion patterns, and 2) **joint-level** **bias**, which captures the movements of individual robot joints. Existing VLAs and WAMs typically learn low-level action patterns through imitation learning, with most methods modeling trajectory-level patterns with an action chunking strategy and some, such as π0.5 \[36\], additionally modeling joint-level patterns. We therefore examine whether frontier models exhibit these two biases and whether explicitly leveraging them improves manipulation performance. **Joint-level bias.** We compare direct joint-angle generation (disable inverse kinematics (IK) usage) with joint-angle generation assisted by inverse kinematics (IK). As shown in Table 4, direct joint control achieves a 20.0% zero-shot success rate, indicating that frontier models possess some understanding of joint-level actions. However, this performance is 23.3 percentage points lower than that of IKassisted control, suggesting that explicitly generating jointlevel actions does not improve manipulation performance. **Trajectory-level bias.** We further compare explicit multi-frame action generation, where frontier models predict an action for each frame, with predicting a future target pose several frames ahead. As shown in Table 4, explicit multi-frame action generation (indicated by the row ‘direct chunk 8’) achieves a 40.0% zero-shot success rate, demonstrating that frontier models can generate low-level trajectories. But this approach underperforms target pose prediction by 18.3 percentage points (indicated by the row ‘chunk 8’), suggesting that explicitly modeling frame-level motion patterns also fails to improve manipulation performance. Overall, these results show that frontier models possess some ability to generate joint-level actions and frame-level trajectories. However, the evaluated harness performs sub-stantially better when the model predicts spatial targets and delegates low-level execution to IK or trajectory interpolation. This suggests that its strong manipulation performance does not primarily depend on explicit low-level action generation, although the model may still use implicit action knowledge during spatial reasoning and target selection. We further find that frontier models generate similar action displacements across different execution horizons, indicating limited sensitivity to frame-level temporal information. Their rollout trajectories also exhibit broader spatial distributions than those of π0.5 \[36\], suggesting distinct

*Table 4. **Probing robot-specific action biases in GPT-Astra on** **RoboLab (20 tasks in 3 runs).** We investigate two potential action biases: direct joint control versus IK/FK-assisted control, and direct action chunk generation versus end-effector prediction followed by interpolation. While GPT-Astra demonstrates some ability to generate robot actions directly, the substantial performance drops suggest that its strong manipulation capabilities are not primarily driven by learned robot action priors. We report success*

![Table 5](assets/embo-harness-towards-understanding-frontier-model-as-policy-harness-00794719/table-02.png)

*Table 5. **Probing spatial perception in GPT through EEF con-** **trol on RoboLab (20 tasks in 3 runs).** We compare absolute and delta end-effector control with direct EEF destination prediction to investigate the role of spatial perception in robotic manipulation. We report success rate (SR) and task completion score (Score).*

## Policy SR (%)

## Score

EEF absolute 43.3 51.9 EEF delta 45.0 51.4 EEF destination 50.0 (+5.0) 55.0 (+3.1)

motion patterns from policies trained on low-level actions. These findings provide additional evidence for our conclusions, with detailed results presented in the supplementary material.

### 4.2. Evaluating Spatial Perception

We now turn to the third question: if low-level action understanding is not the primary driver of frontier models’ manipulation capabilities, where do these capabilities come from? We hypothesize that their strength primarily stems from accurate 3D spatial perception. To investigate this hypothesis, we compare two action generation strategies: generating short-range action chunks, as in our previous experiments, and directly predicting the final EEF destination. As shown in Table 5, directly predicting the final destination achieves slightly higher success rates than short-range action generation, suggesting that spatial perception may play a more fundamental role than low-level action generation. To further examine this hypothesis, we directly evaluate the 3D position estimation accuracy of frontier models under different reasoning efforts, visual resolutions, and

*Table 6. **Evaluation of spatial position estimation and grasp** **execution errors (20 tasks, 1 run).** We report average and median position errors (cm), along with the percentage of errors within 5 cm, under different reasoning efforts, visual resolutions, and movement priors. We further compare these results with the gripper-to-target errors observed in failed grasp executions.*

**avg. (cm) med. (cm)** ≤**5 cm (%)** **Setting**

*model effort* medium 14.10 11.24 7.4 high 10.67 9.21 10.0 xhigh 9.07 7.04 28.1

*visual resolution* 224 × 126 14.14 11.39 10.0 320 × 180 11.57 9.58 12.5 640 × 360 9.07 7.04 28.1

*moving prior* normal 9.07 7.04 28.1 moving closer 7.15 5.48 48.4

*execution reference (failed grasps)* grasp position error 11.04 8.39 17.2

movement priors. As shown in Table 6, higher reasoning effort and visual resolution substantially reduce spatial position estimation errors, broadly aligning with the manipulation performance trends in Table 1. These results suggest that improved spatial perception may contribute to stronger manipulation capabilities. Interestingly, the position estimation errors are comparable in magnitude to the gripperto-target errors observed in failed grasps under short-range action generation (11.04 cm on average), suggesting that manipulation accuracy is closely related to spatial position estimation. We further observe overlapping trajectory distributions between the two strategies, suggesting shared spatial characteristics. These analyses, detailed in the supplementary material, further support the important role of spatial perception in frontier models’ robotic capabilities.

### 4.3. Discussion

Frontier models are most effective when used to infer taskrelevant spatial targets, rather than low-level actions. Three observations from our experiments support this view. First, direct joint and frame-level trajectory generation is possible but consistently underperforms IK-assisted or targetpose control. Second, stronger reasoning and higher visual resolution reduce 3D localization errors in parallel with improvements in task success. Third, real-world failures are concentrated in tasks requiring precise localization and alignment. These findings do not imply that frontier models lack implicit action knowledge or that low-level action data are unnecessary, as the observed performance gaps may also reflect limitations in action interfaces and numerical generation. Nevertheless, they highlight the importance of spa-

tial perception and motivate greater emphasis on spatially grounded models, datasets, and benchmarks. More broadly, these insights suggest a promising direction for developing new robot policy paradigms beyond conventional VLAs and WAMs, potentially achieving strong manipulation performance and efficient execution without relying heavily on low-level action imitation.

## 5. Conclusion

We have introduced Embo-Harness to investigate how to build strong frontier-model-as-policy harnesses and why frontier models achieve remarkable robotic manipulation performance. Through a systematic exploration of prompting, planning, action execution, and tool use, we distilled six key findings into a practical recipe that emphasizes leveraging frontier models’ native capabilities rather than imposing handcrafted plans, skills, or action priors. Guided by this recipe, Embo-Harness achieves state-of-the-art performance on RoboLab-120 and demonstrates strong performance in real-world experiments. Beyond harness design, we further investigated the underlying capabilities of frontier models, revealing that their manipulation performance primarily stems from accurate spatial perception rather than low-level action understanding. These findings not only provide practical guidance for developing stronger robotic harnesses but also suggest a promising direction for future robot datasets and foundation models. **Limitations and Future Research.** Our findings depend on the capabilities of current frontier models and may evolve with future advances. While spatial perception may enable general-purpose gripper-based manipulation, dexterous manipulation, locomotion, and tactile perception require additional low-level and dynamic capabilities, pre-senting promising directions for future research.

## References

\[1\] Niket Agarwal, Arslan Ali, Jon Allen, Martin Antolini, Adeline Aubame, Alisson Azzolini, Junjie Bai, Maciej Bala, Yogesh Balaji, Josh Bapst, et al. Cosmos 3: Omnimodal world *arXiv preprint arXiv:2606.02800*, models for physical ai. 2026. 7

\[2\] Brenna D. Argall, Sonia Chernova, Manuela M. Veloso, and Brett Browning. A survey of robot learning from demonstration. *Robotics Auton. Syst.*, 2009. 3

\[3\] Jinze Bai, Shuai Bai, Yunfei Chu, Zeyu Cui, Kai Dang, Xiaodong Deng, Yang Fan, Wenbin Ge, Yu Han, Fei *arXiv preprint* Huang, et al. Qwen technical report. *arXiv:2309.16609*, 2023. 2

\[4\] Lucas Beyer, Andreas Steiner, Andr ́e Susano Pinto, Alexander Kolesnikov, Xiao Wang, Daniel Salz, Maxim Neumann, Ibrahim Alabdulmohsin, Michael Tschannen, Emanuele Bugliarello, et al. Paligemma: A versatile 3b vlm for transfer. *arXiv preprint arXiv:2407.07726*, 2024. 7

\[5\] Johan Bjorck, Fernando Casta ̃neda, Nikita Cherniadev, Xingye Da, Runyu Ding, Linxi Fan, Yu Fang, Dieter Fox, Fengyuan Hu, Spencer Huang, et al. Gr00t n1: An open *arXiv* foundation model for generalist humanoid robots. *preprint arXiv:2503.14734*, 2025. 7

\[6\] Kevin Black, Noah Brown, Danny Driess, Adnan Esmail, Michael Equi, Chelsea Finn, Niccolo Fusai, Lachy Groom, Karol Hausman, Brian Ichter, Szymon Jakubczak, Tim Jones, Liyiming Ke, Sergey Levine, Adrian Li-Bell, Mohith Mothukuri, Suraj Nair, Karl Pertsch, Lucy Xiaoyang Shi, James Tanner, Quan Vuong, Anna Walling, Haohuan Wang, and Ury Zhilinsky. π0: A vision-language-action flow model for general robot control. *arXiv preprint arXiv:2410.24164*, 2024. 2, 3, 7

\[7\] Anthony Brohan, Noah Brown, Justice Carbajal, Yevgen Chebotar, Joseph Dabis, Chelsea Finn, Keerthana Gopalakrishnan, Karol Hausman, Alexander Herzog, Jasmine Hsu, Julian Ibarz, Brian Ichter, Alex Irpan, Tomas Jackson, Sally Jesmonth, Nikhil J. Joshi, Ryan Julian, Dmitry Kalashnikov, Yuheng Kuang, Isabel Leal, Kuang-Huei Lee, Sergey Levine, Yao Lu, Utsav Malla, Deeksha Manjunath, Igor Mordatch, Ofir Nachum, Carolina Parada, Jodilyn Peralta, Emily Perez, Karl Pertsch, Jornell Quiambao, Kanishka Rao, Michael S. Ryoo, Grecia Salazar, Pannag R. Sanketi, Kevin Sayed, Jaspiar Singh, Sumedh Sontakke, Austin Stone, Clayton Tan, Huong T. Tran, Vincent Vanhoucke, Steve Vega, Quan Vuong, Fei Xia, Ted Xiao, Peng Xu, Sichun Xu, Tianhe Yu, and Brianna Zitkovich. RT-1: robotics transformer for real-world control at scale. In *RSS*, 2023. 3

\[8\] Rodney A. Brooks. A robust layered control system for a mobile robot. *IEEE J. Robotics Autom.*, 1986. 3

\[9\] Nicolas Carion, Laura Gustafson, Yuan-Ting Hu, Shoubhik Debnath, Ronghang Hu, Didac Suris Coll-Vinent, Chaitanya Ryali, Kalyan Vasudev Alwala, Haitham Khedr, Andrew Huang, Jie Lei, Tengyu Ma, Baishan Guo, Arpit Kalla, Markus Marks, Joseph Greer, Meng Wang, Peize Sun, Roman R ̈adle, Triantafyllos Afouras, Effrosyni Mavroudi,

Katherine Xu, Tsung-Han Wu, Yu Zhou, Liliane Momeni, Rishi Hazra, Shuangrui Ding, Sagar Vaze, Francois Porcher, Feng Li, Siyuan Li, Aishwarya Kamath, Ho Kei Cheng, Piotr Doll ́ar, Nikhila Ravi, Kate Saenko, Pengchuan Zhang, and Christoph Feichtenhofer. SAM 3: Segment anything with concepts. In *ICLR*, 2026. 3

\[10\] Chen Chen, Omid Bagherieh, Naveen Nikamanth Appiah Balaji, Jesse T Gonzalez, Negin Heravi, Fahad Islam, Xueting Li, Jean-Baptiste Regli, Kejia Ren, Petr ˇSvec, *arXiv preprint* et al. On agentic manipulation policies. *arXiv:2611.09892*, 2026. 3, 6

\[11\] Nuo Chen, Xiao-Ming Wu, Guohao Xu, Jian-Jian Jiang, Zibo Chen, and Wei-Shi Zheng. Motiongrasp: Long-term grasp motion tracking for dynamic grasping. *RAL*, 2025. 3

\[12\] Nuo Chen, Shizeng Zhang, Yujie Yang, Jinghong Wang, Zhenyang Qu, Xiao-Ming Wu, Yunfei Guo, Zhongwen Lu, Haojie Liu, Chunpeng Lu, et al. Thinklocomanip: A wholebody control agentic harness for legged loco-manipulation. *arXiv preprint arXiv:2610.34370*, 2026. 3

\[13\] Siyi Chen, Hugo Hadfield, Alex Zook, Mikaela Angelina Uy, Chan Hee Song, Erwin Coumans, Xuning Yang, Faisal Lad-

hak, Qing Qu, Stan Birchfield, et al. Volo: A physical orchestrator for open-vocabulary long-horizon manipulation. *arXiv* *preprint arXiv:2606.07723*, 2026. 7

\[14\] Tianxing Chen, Yue Chen, Zixuan Li, Junyuan Tang, Kailun Su, Haoran Lu, Weijie Wan, Baijun Chen, Songling Liu, Haowen Yan, et al. RoboDojo: A unified sim-and-real benchmark for comprehensive evaluation of generalist robot *arXiv preprint arXiv:2607.04434*, manipulation policies. 2026. 2

\[15\] Yanzhe Chen, Zechen Bai, Zhijun Cao, Wenzheng Zeng, Kevin Qinghong Lin, Yiqi Lin, Guoqiang Liang, Kevin Yuchen Ma, Qiming Huang, and Mike Zheng Shou. *arXiv* Show-harness: Just a vlm agent can play robots. *preprint arXiv:2609.10522*, 2026. 2, 3

\[16\] Yitong Chen, Zezheng Huai, Sixian Li, Yubang Wang, Haozhe Zhang, Yifei Zhang, Hechang Chen, Jingjing Gong, Yu-Gang Jiang, and Xipeng Qiu. Eta: A new *arXiv preprint* agentic paradigm for embodied tasks. *arXiv:2608.03924*, 2026. 2, 3

\[17\] Dongzhou Cheng, Taoran Yi, Ye Fang, Xingwu Zhang, Fan Feng, Yixuan Li, Gengxiong Zhuang, Rongze Wang, Shuai Yang, Wei Song, et al. In-context robot learning with vlm agents. *arXiv preprint arXiv:2609.19138*, 2026. 2, 3

\[18\] Cheng Chi, Zhenjia Xu, Siyuan Feng, Eric Cousineau, Yilun Du, Benjamin Burchfiel, Russ Tedrake, and Shuran Song. Diffusion policy: Visuomotor policy learning via action diffusion. *IJRR*, 2025. 3

\[19\] David Coleman, Ioan Sucan, Sachin Chitta, and Nikolaus Correll. Reducing the barrier to entry of complex *arXiv preprint* robotic software: a moveit! case study. *arXiv:1404.3785*, 2014. 3

\[20\] Karthik Dharmarajan, Wenlong Huang, Jiajun Wu, Li Fei- Fei, and Ruohan Zhang. Dream2flow: Bridging video generation and open-world manipulation with 3d object flow. In *ICRA*, 2026. 2, 3

\[21\] Yijia Fan, Xilin He, Yilei Jiang, Dongming Wu, Ji-

axu Wang, and Xiangyu Yue. Captain: A pipeline for *arXiv preprint* post-training code-as-policy robot agents. *arXiv:2610.40799*, 2026. 3

\[22\] Haoshu Fang, Chenxi Wang, Hongjie Fang, Minghao Gou, Jirong Liu, Hengxu Yan, Wenhai Liu, Yichen Xie, and Cewu Lu. Anygrasp: Robust and efficient grasp perception in spatial and temporal domains. *TRO*, 2023. 3

\[23\] Black Forest Labs. Flux 3 action, 2026. 7

\[24\] Letian Fu, Justin Yu, Karim El-Refai, Ethan Kou, Haoru Xue, Huang Huang, Wenli Xiao, Guanzhi Wang, Dantong Niu, Fei-Fei Li, et al. Cap-x: A framework for benchmarking and improving coding agents for robot manipulation. In *ICML*, 2026. 2, 3

\[25\] Shijia Ge, Alex Zhou, Jianshu Zeng, Yexing Wan, Di Wu, Zelin Zheng, Yazhe Wang, Zhiqi Jia, Xuan Shangguan, Jay Zhu, et al. Make code as policy great again: Frontier *arXiv preprint* agents write, call, and evolve robot tools. *arXiv:2609.39018*, 2026. 3

\[26\] Dibya Ghosh, Homer Rich Walke, Karl Pertsch, Kevin Black, Oier Mees, Sudeep Dasari, Joey Hejna, Tobias Kreiman, Charles Xu, Jianlan Luo, You Liang Tan,

Lawrence Yunliang Chen, Quan Vuong, Ted Xiao, Pannag R. Sanketi, Dorsa Sadigh, Chelsea Finn, and Sergey Levine. Octo: An open-source generalist robot policy. In *RSS*, 2024.

\[27\] Aaron Grattafiori, Abhimanyu Dubey, Abhinav Jauhri, Abhinav Pandey, Abhishek Kadian, Ahmad Al-Dahle, Aiesha Letman, Akhil Mathur, Alan Schelten, Alex Vaughan, *arXiv preprint* et al. The llama 3 herd of models. *arXiv:2407.21783*, 2024. 2

\[28\] Yanjiang Guo, Yen-Jen Wang, Lihan Zha, and Jianyu Chen. Doremi: Grounding language model by detecting and recovering from plan-execution misalignment. In *IROS*, 2024. 3

\[29\] Kairui Hu, Siyuan Hu, Fangzhou Hong, Zhaoxi Chen, and Ziwei Liu. Embodied turing machines: Stateful code for robot recursive self-improvement. *arXiv preprint* *arXiv:2610.12369*, 2026. 2, 3

\[30\] Siyuan Huang, Zhengkai Jiang, Hao Dong, Yu Qiao, Peng Gao, and Hongsheng Li. Instruct2act: Mapping multi-modality instructions to robotic actions with large language model. *arXiv preprint arXiv:2305.11176*, 2023.

\[31\] Wenlong Huang, Pieter Abbeel, Deepak Pathak, and Igor Mordatch. Language models as zero-shot planners: Extracting actionable knowledge for embodied agents. In *ICML*, 2022. 2, 3

\[32\] Wenlong Huang, Fei Xia, Ted Xiao, Harris Chan, Jacky Liang, Pete Florence, Andy Zeng, Jonathan Tompson, Igor Mordatch, Yevgen Chebotar, Pierre Sermanet, Tomas Jackson, Noah Brown, Linda Luu, Sergey Levine, Karol Hausman, and Brian Ichter. Inner monologue: Embodied reasoning through planning with language models. In *CoRL*, 2022.

\[33\] Wenlong Huang, Chen Wang, Ruohan Zhang, Yunzhu Li, Jiajun Wu, and Li Fei-Fei. Voxposer: Composable 3d value maps for robotic manipulation with language models. In *CoRL*, 2023. 2, 3

\[34\] Wenlong Huang, Chen Wang, Yunzhu Li, Ruohan Zhang, and Li Fei-Fei. Rekep: Spatio-temporal reasoning of re-

lational keypoint constraints for robotic manipulation. In *CoRL*, 2024. 2, 3

\[35\] Brian Ichter, Anthony Brohan, Yevgen Chebotar, Chelsea Finn, Karol Hausman, Alexander Herzog, Daniel Ho, Julian Ibarz, Alex Irpan, Eric Jang, Ryan Julian, Dmitry Kalashnikov, Sergey Levine, Yao Lu, Carolina Parada, Kanishka Rao, Pierre Sermanet, Alexander Toshev, Vincent Vanhoucke, Fei Xia, Ted Xiao, Peng Xu, Mengyuan Yan, Noah Brown, Michael Ahn, Omar Cortes, Nicolas Sievers, Clayton Tan, Sichun Xu, Diego Reyes, Jarek Rettinghouse, Jornell Quiambao, Peter Pastor, Linda Luu, Kuang-Huei Lee, Yuheng Kuang, Sally Jesmonth, Nikhil J. Joshi, Kyle Jeffrey, Rosario Jauregui Ruano, Jasmine Hsu, Keerthana Gopalakrishnan, Byron David, Andy Zeng, and Chuyuan Kelly Fu. Do as I can, not as I say: Grounding language in robotic affordances. In *CoRL*, 2022. 3

\[36\] Physical Intelligence, Kevin Black, Noah Brown, James Darpinian, Karan Dhabalia, Danny Driess, Adnan Esmail, Michael Equi, Chelsea Finn, Niccolo Fusai, et al. π0.5: A vision-language-action model with open-world generalization. *arXiv preprint arXiv:2504.16054*, 2025. 2, 3, 7

\[37\] Bosung Kim, Alexander Trevithick, Ruiyi Wang, and Prithviraj Ammanabrolu. Bridging frontier reasoning and robot execution: From autonomous demonstration gen*arXiv preprint* eration to dense language supervision. *arXiv:2610.03615*, 2026. 3

\[38\] Moo Jin Kim, Karl Pertsch, Siddharth Karamcheti, Ted Xiao, Ashwin Balakrishna, Suraj Nair, Rafael Rafailov, Ethan Paul Foster, Pannag R. Sanketi, Quan Vuong, Thomas Kollar, Benjamin Burchfiel, Russ Tedrake, Dorsa Sadigh, Sergey Levine, Percy Liang, and Chelsea Finn. Openvla: An opensource vision-language-action model. In *CoRL*, 2024. 2, 3

\[39\] Alexander Kirillov, Eric Mintun, Nikhila Ravi, Hanzi Mao, Chlo ́e Rolland, Laura Gustafson, Tete Xiao, Spencer Whitehead, Alexander C. Berg, Wan-Yen Lo, Piotr Doll ́ar, and Ross B. Girshick. Segment anything. In *ICCV*, 2023. 3

\[40\] Jens Kober, J. Andrew Bagnell, and Jan Peters. Reinforcement learning in robotics: A survey. *IJRR*, 2013. 3

\[41\] Teyun Kwon, Norman Di Palo, and Edward Johns. Language models as zero-shot trajectory generators. *RA-L*, 2024. 3

\[42\] Lin Li, Qihang Zhang, Yiming Luo, Shuai Yang, Ruilin Wang, Fei Han, Mingrui Yu, Zelin Gao, Nan Xue, Xing Zhu, et al. Causal world modeling for robot control. *arXiv* *preprint arXiv:2601.21998*, 2026. 2, 3

\[43\] Long Li, Qichao Zhao, Yue Yang, Fan Xu, Zhe Wang, Alan Wee-Chung Liew, Chao Qu, Heng Tao Shen, and Shirui Pan. Spotter: Let the embodied model lead, and the vlm reflect for it. *arXiv preprint arXiv:2609.36808*, 2026. 2, 3

\[44\] Jacky Liang, Wenlong Huang, Fei Xia, Peng Xu, Karol Hausman, Brian Ichter, Pete Florence, and Andy Zeng. Code as policies: Language model programs for embodied control. In *ICRA*, 2023. 2, 3

\[45\] Tao Lin, Yuxin Du, Haoxiao Wang, Zile Zhong, and Bo Zhao. Fastharness: Experience-driven review schedul*arXiv preprint* ing for vision-language-action policies. *arXiv:2610.31427*, 2026. 3

\[46\] Bo Liu, Yifeng Zhu, Chongkai Gao, Yihao Feng, Qiang Liu, Yuke Zhu, and Peter Stone. LIBERO: benchmarking knowl-

edge transfer for lifelong robot learning. In *NeurIPS*, 2023.

\[47\] Yueen Ma, Zixing Song, Yuzheng Zhuang, Jianye Hao, and Irwin King. A survey on vision-language-action models for embodied AI. *TNNLS*, 2026. 3

\[48\] Matthias Minderer, Alexey Gritsenko, Austin Stone, Maxim Neumann, Dirk Weissenborn, Alexey Dosovitskiy, Aravindh Mahendran, Anurag Arnab, Mostafa Dehghani, Zhuoran Shen, et al. Simple open-vocabulary object detection. In *ECCV*, 2022. 3

\[49\] OpenAI. GPT-6 and Intelligent UI for Everyone, 2026. 2, 5

\[50\] Karl Pertsch, Kyle Stachowicz, Brian Ichter, Danny Driess, Suraj Nair, Quan Vuong, Oier Mees, Chelsea Finn, and Sergey Levine. Fast: Efficient action tokenization for visionlanguage-action models. *arXiv preprint arXiv:2501.09747*, 2025. 7

\[51\] Chonghan Qin, Dongming Wu, Kaituo Feng, Jiaxu Wang, Xinlei Yu, Peiwen Sun, Yijia Fan, Xilin He, Bingao Chen, Weitong Lian, et al. Towards agentic robots: Model, data, environment, and harness. *arXiv preprint arXiv:2610.20442*, 2026. 3

\[52\] Nikhila Ravi, Valentin Gabeur, Yuan-Ting Hu, Ronghang Hu, Chaitanya Ryali, Tengyu Ma, Haitham Khedr, Roman R ̈adle, Chlo ́e Rolland, Laura Gustafson, Eric Mintun, Junting Pan, Kalyan Vasudev Alwala, Nicolas Carion, Chao- Yuan Wu, Ross B. Girshick, Piotr Doll ́ar, and Christoph Feichtenhofer. SAM 2: Segment anything in images and videos. In *ICLR*, 2025. 3

\[53\] Lucy Xiaoyang Shi, Brian Ichter, Michael Robert Equi, Liyiming Ke, Karl Pertsch, Quan Vuong, James Tanner, Anna Walling, Haohuan Wang, Niccolo Fusai, Adrian Li-Bell, Danny Driess, Lachy Groom, Sergey Levine, and Chelsea Finn. Hi robot: Open-ended instruction following with hierarchical vision-language-action models. In *ICML*. PMLR / OpenReview.net, 2025. 3

\[54\] Shijun Shi, Zhe Liu, Zhi Hou, Yinan Chen, Tao Zhang, Kai Hu, Yong Liu, and Jiangning Zhang. Atomic-wam: Execution-grounded atomic-motion reasoning for world action models. *arXiv preprint arXiv:2610.20157*, 2026. 7

\[55\] Mohit Shridhar, Lucas Manuelli, and Dieter Fox. Perceiveractor: A multi-task transformer for robotic manipulation. In *CoRL*, 2022. 3

\[56\] Ruiyang Si, Jianxin Bi, Shunyu Yang, Rui Ni, Wenbo Huang, Qiang Wang, Shulong Jiang, Duomin Wang, Xiuyu Li, Haiwen Feng, et al. Fewer tokens, better action: GPT-6 astra robot agents with 14% higher success rate but 65% fewer tokens. *arXiv preprint arXiv:2610.01939*, 2026. 2, 3

\[57\] Ishika Singh, Valts Blukis, Arsalan Mousavian, Ankit Goyal, Danfei Xu, Jonathan Tremblay, Dieter Fox, Jesse Thomason, and Animesh Garg. Progprompt: Generating situated robot task plans using large language models. In *ICRA*, 2023. 3

\[58\] Austin Stone, Ted Xiao, Yao Lu, Keerthana Gopalakrishnan, Kuang-Huei Lee, Quan Vuong, Paul Wohlhart, Sean Kirmani, Brianna Zitkovich, Fei Xia, Chelsea Finn, and Karol Hausman. Open-world object manipulation using pre-trained vision-language models. In *CoRL*, 2023. 2, 3

\[59\] Ioan Alexandru Sucan, Mark Moll, and Lydia E. Kavraki.

The open motion planning library. *IEEE Robotics Autom.* *Mag.*, 2012. 3

\[60\] Balakumar Sundaralingam, Siva Kumar Sastry Hari, Adam Fishman, Caelan Reed Garrett, Karl Van Wyk, Valts Blukis, Alexander Millane, Helen Oleynikova, Ankur Handa, Fabio Ramos, Nathan D. Ratliff, and Dieter Fox. Curobo: Parallelized collision-free robot motion generation. In *ICRA*, 2023. 3

\[61\] Galbot Team, Xuchuan Chen, Xiaoqian Cheng, Yu Deng, Lihe Ding, Shaocong Dong, Xiangjun Gao, Haozhe Jia, Zekai Li, Zhoujian Li, et al. Systematically exploring the *arXiv* capabilities of GPT-6 Astra as embodied policies. *preprint arXiv:2609.38537*, 2026. 2, 3

\[62\] Joint Research Team, Zhongang Cai, Ziang Cao, Tailai Chen, Han Chong Chua, Linjun Dai, Hanming Deng, Hokin Deng, Haiwen Diao, Chenjing Ding, et al. Has GPT*arXiv preprint* 6-Astra achieved embodied intelligence? *arXiv:2610.22471*, 2026. 2, 3, 6, 7

\[63\] Wenqing Tian, Zeyu Zhang, Zhaocheng Liu, Fengwei Liu, Qiang Liu, and Liang Wang. PhysEvo: Astra can act, let it. *arXiv preprint arXiv:2610.08995*, 2026. 2, 3

\[64\] Jiayu Wang, Yue Yu, Bin Zhu, Zhiyao Yang, and Jingjing Chen. Spatialharness: Test-time spatial scaffolding for fine *arXiv preprint arXiv:2610.12457*, robotic manipulation. 2026. 3

\[65\] Yen-Jen Wang, Haozhe Jiang, Shuying Deng, Haoru Xue, Weirui Ye, Rocky Duan, Nika Haghtalab, S Shankar Sastry, Pieter Abbeel, and Haozhi Qi. Reconstruct, practice, go real: Guided self-improvement for embodied agents. *arXiv* *preprint arXiv:2610.02204*, 2026. 2, 3

\[66\] Xiao-Ming Wu, Jia-Feng Cai, Jian-Jian Jiang, Dian Zheng, Yi-Lin Wei, and Wei-Shi Zheng. An economic framework for 6-dof grasp detection. In *ECCV*, 2024. 3

\[67\] Xiao-Ming Wu, Bin Fan, Kang Liao, Jian-Jian Jiang, Runze Yang, Yihang Luo, Zhonghua Wu, Wei-Shi Zheng, and Chen Change Loy. Vlanext: Recipes for building strong VLA models. In *ICML*, 2026. 2, 3

\[68\] Jenai Xuning Yang, Rishit Dagli, Alex Zook, Hugo Hadfield, Ankit Goyal, Stan Birchfield, Fabio Ramos, and Jonathan Tremblay. Robolab: A high-fidelity simulation benchmark for analysis of task generalist policies. *arXiv preprint* *arXiv:2604.09860*, 2026. 2, 3, 6

\[69\] Jenai Xuning Yang, Ashna Khetan, and Shun Zhang. Astranomy: The study of GPT-6 Astra as a native robot policy. `https://research.nvidia.com/labs/srl/` `projects/astranomy/`, 2026. Blog post. 3

\[70\] Yifei Yao, Yude Zou, Guanbo Jiao, Xing Gao, Ning Gao, Yukai Wang, Jiantong Chen, Zihou Zhu, Xinyu Li, Ningyu Yan, et al. Profiling a frontier agent with ebench: From *arXiv preprint* direct control to harness with policy. *arXiv:2610.35832*, 2026. 3

\[71\] Seonghyeon Ye, Yunhao Ge, Kaiyuan Zheng, Shenyuan Gao, Sihyun Yu, George Kurian, Suneel Indupuru, You Liang Tan, Chuning Zhu, Jiannan Xiang, et al. World *arXiv preprint* action models are zero-shot policies. *arXiv:2602.15922*, 2026. 2, 3, 7

\[72\] Takuma Yoneda, Jiading Fang, Peng Li, Huanyu Zhang,

Tianchong Jiang, Shengjie Lin, Ben Picker, David Yunis, Hongyuan Mei, and Matthew R. Walter. Statler: Statemaintaining language models for embodied reasoning. In *ICRA*, 2024. 3

\[73\] Tianyuan Yuan, Zibin Dong, Yicheng Liu, and Hang Zhao. Fast-wam: Do world action models need test-time future *arXiv preprint arXiv:2603.16666*, 2026. 2, imagination?

\[74\] Wenbo Zhang, Kaixuan Wang, Yutao Ouyang, Xiaoyu Huang, Liyang Li, Kailun Su, Weiyang Jin, Wenhao Chai, Haotian Liang, Zhiyang Dou, et al. An unexpected robot policy: Early evaluations of GPT-6 Astra on RoboDojo and beyond. *arXiv preprint arXiv:2609.24170*, 2026. 2, 3

\[75\] Yixian Zhang, Huanming Zhang, Feng Gao, Xiao Li, Zhihao Liu, Yi Nie, Chunyang Zhu, Jiaxing Qiu, Yuchen Yan, Jiyuan Liu, et al. Harness vla: Steering frozen vlas into reliable manipulation primitives via memory-guided agents. *arXiv* *preprint arXiv:2607.08448*, 2026. 2, 3

\[76\] Tony Z. Zhao, Vikash Kumar, Sergey Levine, and Chelsea Finn. Learning fine-grained bimanual manipulation with low-cost hardware. In *RSS*, 2023. 3

\[77\] Xueyang Zhou, Yangming Xu, Guiyao Tie, Yongchao Chen, Guowen Zhang, Duanfeng Chu, Pan Zhou, and Lichao Sun. Libero-pro: Towards robust and fair evaluation of vision-language-action models beyond memorization. *arXiv* *preprint arXiv:2510.03827*, 2025. 2

\[78\] Brianna Zitkovich, Tianhe Yu, Sichun Xu, Peng Xu, Ted Xiao, Fei Xia, Jialin Wu, Paul Wohlhart, Stefan Welker, Ayzaan Wahid, Quan Vuong, Vincent Vanhoucke, Huong T. Tran, Radu Soricut, Anikait Singh, Jaspiar Singh, Pierre Sermanet, Pannag R. Sanketi, Grecia Salazar, Michael S. Ryoo, Krista Reymann, Kanishka Rao, Karl Pertsch, Igor Mordatch, Henryk Michalewski, Yao Lu, Sergey Levine, Lisa Lee, Tsang-Wei Edward Lee, Isabel Leal, Yuheng Kuang, Dmitry Kalashnikov, Ryan Julian, Nikhil J. Joshi, Alex Irpan, Brian Ichter, Jasmine Hsu, Alexander Herzog, Karol Hausman, Keerthana Gopalakrishnan, Chuyuan Fu, Pete Florence, Chelsea Finn, Kumar Avinava Dubey, Danny Driess, Tianli Ding, Krzysztof Marcin Choromanski, Xi Chen, Yevgen Chebotar, Justice Carbajal, Noah Brown, Anthony Brohan, Montserrat Gonzalez Arenas, and Kehang Han. RT-2: vision-language-action models transfer web knowledge to robotic control. In *CoRL*, 2023. 2, 3

## Embo-Harness: Towards Understanding Frontier-Model-as-Policy Harness

Supplementary Material

## 6. Supplementary of Embo-Harness

**Detail of the Notice Reminder.** In our recipe exploration,

we found that the notes distilled through recursive self-

improvement (RSI) provide limited benefits to manipulation

performance. Here, we show the note we used to illustrate

its content and format. As shown below, the notes consist

of general, task-agnostic reminders distilled from common

failure cases, with task-specific information removed. They

primarily highlight potential pitfalls in robotic manipula-

tion that frontier models may encounter during execution.

But frontier models mostly understand how to fix the error,

rather than just relying on predefined notes.

## Manipulation Note:

• **Plan:** Briefly plan before acting, then adjust based on feedback.

• **Move:** Use smooth, collision-free motions and approach targets from a stable direction. Consider larger travel distances in clear space.

• **Fine movement:** Use small, precise motions near objects and during contact.

• **Grasp & place:** Grasp near the object’s stable center; place it close to the target surface before releasing.

• **Push & pull:** Apply force near a stable contact point and align the motion with the intended direction.

• **Track:** Track required objects, destinations, counts, and order; preserve completed work.

• **Observe:** Use both views to resolve uncertainty; re-localize objects after unexpected motion.

• **Geometry:** Match grasps to jaw span and account for hand/object offsets.

• **Align:** Align the object’s actual pose and footprint with the required support or opening.

• **Verify:** Confirm pickup, release, and final stability from observations.

• **Recover:** Diagnose failures and change the grasp or approach when retries stall.

• **Budget:** Reserve enough steps for remaining transfers, releases, and withdrawal.

**Detail of the Real-world Experiments.** We evaluate

Embo-Harness on four real-world manipulation tasks: (1)

block stacking, which requires stacking blocks on top of

each other; (2) fruit packing, which involves placing fruits

into a basket; (3) dish washing, which requires turning on

the faucet of a toy sink; and (4) flower arranging, which

involves inserting flowers into a vase. **Details of the Spatial Estimation Experiments.** We

evaluate spatial estimation accuracy on the same subset

of 20 RoboLab tasks used in our recipe exploration. For

each task, we select the target object of manipulation and

ask GPT to estimate its 3D position, compared against the

ground-truth position. For each setting, we run one spatial

Table 7. **Effect of action chunk size on action displacement (20**

**tasks, 3 runs in RoboLab benchmark).** We report success rate

(SR) and average action displacement over 60 trajectories, normal-

ized to that of chunk size 8 (1.00×). Adaptive chunking is further

analyzed across different selected chunk sizes.

![Figure 6](assets/embo-harness-towards-understanding-frontier-model-as-policy-harness-00794719/figure-05.png)

Figure 6. **Trajectory distribution difference between GPT and**

π0.5 **(120 tasks, 10 runs in RoboLab benchmark).** We compare

the distributions of (a) translation speed, (b) angular speed, and (c)

jerk magnitude, along with (d) PCA projections of rollout trajec-

tories. GPT Harness exhibits a broader trajectory distribution than

π0.5 in the PCA projection, suggesting distinct motion patterns.

estimation trial per task. For the moving closer setting, GPT

first generates and executes an action to approach the target

object before estimating its 3D position.

![Figure 7](assets/embo-harness-towards-understanding-frontier-model-as-policy-harness-00794719/figure-06.png)

Figure 7. **Trajectory Distribution Comparison between EEF**

**Absolute and EEF Destination Control (20 tasks, 3 runs in**

**RoboLab benchmark).** We compare the distributions of (a) trans-

lation speed, (b) angular speed, and (c) acceleration magnitude,

along with (d) PCA projections of rollout trajectories. Despite dif-

ferences in motion magnitudes caused by their execution rules, the

two strategies exhibit broadly similar distributional patterns and

overlapping trajectory projections, suggesting shared spatial mo-

tion characteristics.

## 7. More Analysis of the Frontier Models

**Action Displacement Analysis.** To better understand how

frontier models perceive action execution horizons, we an-

alyze the generated action displacements under different

chunking strategies. As shown in Table 7, despite increas-

ing the fixed chunk size from 4 to 30, the average action dis-

placement remains nearly unchanged, ranging from 0.95×

to 1.10× relative to chunk size 8. Interestingly, adaptive

chunking also exhibits a comparable overall displacement

of 0.96×, despite dynamically selecting different chunk

sizes. These observations suggest that frontier models tend

to generate similar target displacements regardless of the

chunking strategy, indicating limited sensitivity to execu-

tion horizons. Overall, these findings highlight the diffi-

culty frontier models face in consistently aligning action

displacements with execution horizons, motivating the use

of a short, fixed action chunk. **Trajectory Distribution Analysis across Policy Strate-**

**gies.** To further investigate the motion patterns of fron-

tier models, we compare the rollout trajectories of GPT

Harness with those of π0.5 \[36\], a VLA trained on low-

level robotic action data. As shown in Fig. 6, the two

methods exhibit comparable translation speed distributions,

with median values of 0.0475 and 0.0398 m/s, respectively.

However, GPT Harness exhibits substantially lower angular

speed (0.0109 vs. 0.0938 rad/s) and jerk magnitude (0.0735

vs. 2.1 m/s3), although these differences may also be in-

fluenced by their action execution strategies. More impor-

tantly, the PCA visualization reveals that GPT Harness ex-

hibits a broader trajectory distribution, whereas π0.5 pro-

duces more concentrated trajectories. These observations

highlight distinct motion characteristics between frontier

models and conventional VLAs, providing complementary

evidence that frontier models do not simply reproduce the

low-level action patterns learned by imitation-based poli-

cies. **Trajectory** **Distribution** **Analysis** **across** **Action**

**Strategies.** To further investigate whether short-range

action generation and direct destination prediction share

similar spatial behaviors, we compare their rollout tra-

jectory distributions. Specifically, EEF absolute control

predicts short-range target poses, with execution velocities

determined by the predicted displacements, whereas EEF

destination control predicts the final target pose and moves

toward it incrementally at predefined velocities. As shown

in Fig. 7, despite differences in motion magnitudes caused

by their execution rules, the two strategies exhibit broadly

similar distributional patterns in translation speed, angular

speed, and acceleration, along with overlapping trajectory

distributions in the PCA projection. These observations

suggest shared spatial motion characteristics, supporting

our hypothesis that frontier models’ action generation is

primarily guided by spatial target estimation rather than

precise low-level action modeling.

## 8. More Visualizations

We further visualize representative successful rollouts of

Embo-Harness from the 120 tasks in the RoboLab bench-

mark, and demonstrations from a diverse set of real-world

manipulation tasks. All tasks are executed in a purely zero-

shot setting, without task-specific training or fine-tuning.

These demonstrations highlight the strong generalization

and task understanding capabilities of Embo-Harness across

diverse instructions and environments. The corresponding

rollouts are provided in the supplementary video. From the rollout videos in both simulation and real-

world experiments, we observe a recurring behavior: fron-

tier models first move toward the estimated target position

and then attempt to grasp. Although the initial grasp of-

ten fails, subsequent corrections and adjustments frequently

lead to successful execution. These observations provide

further qualitative evidence that frontier models rely primar-

ily on spatial perception and iterative correction rather than

precise low-level action generation.

Write “Embo” on the paper

Place the lid of the same color onto the game piece on the table.

The game piece is red, so I

should use the red lid.

Pour the water from the blue cup into the white cup.

Insert the flower into the vase.

Place the potato in the

basket.

Stack the yellow block on top of the green block.

Remove the green block first before

placing the yellow one on top.

Turn on the faucet to wash the dishes.

![Figure 8](assets/embo-harness-towards-understanding-frontier-model-as-policy-harness-00794719/figure-07.png)

Figure 8. **Visualization of Real-World Rollout Demos Produced by Embo-Harness (Zoom in for best view).** On the left is the view

from the third-person camera, and on the right is the one from the wrist camera.

Stack the blocks in the order from bottom to top: red, blue, green, yellow

Remember the order is red, blue,

green and yellow

Put the two mugs on the shelf

Mugs are the two on the right.

Take the spatula off the shelf and put it on the table

Put the whiteboard marker in the mug

Put all of the serving spoons with no holes in the pot

There's one with a hole in it—

don't grasp it.

Put the non-hammer tools in the right bin

The non-hammer tools are a plier

and a power drill.

Put the electronic devices in the grey bin

The electronic devices are mouse,

remote control, and cell phone

Put the bigger pumpkin in the bin

The bigger one is the one in front

Unstack the rubiks cube tower

I can just knock them down

Put the red mug upright so that the opening is facing upwards.

Figure 9. **Visualization of Simulation Rollout Demos Produced by Embo-Harness (Zoom in for best view).** On the left is the view

from the third-person camera, and on the right is the one from the wrist camera.
