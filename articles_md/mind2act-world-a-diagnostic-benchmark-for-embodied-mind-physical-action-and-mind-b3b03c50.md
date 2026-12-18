---
title: "Mind2Act World: A Diagnostic Benchmark for Embodied Mind, Physical Action, and Mind-Action Composition in Robotic Manipulation"
source: "Hugging Face Daily & Monthly Papers"
source_id: "huggingface-papers"
category: "paper"
url: "https://arxiv.org/pdf/2611.26444"
author: ""
published: "2026"
fetched_at: "2026-12-17T10:31:26+00:00"
tags: []
---

# Mind2Act World: A Diagnostic Benchmark for Embodied Mind, Physical Action, and Mind-Action Composition in Robotic Manipulation

_Original: https://arxiv.org/pdf/2611.26444_

18 November 2026

**Yuzhi Huang1,14**∗†**Jie Wu**1∗†**Fanding Huang**1∗**Junchao Lin1,14**∗**Weichen Zhang**1∗**Ziyi Xiong13,14**∗**Yang Li12**∗

**Zhengwei Xie12**∗**Zhimin Wang**1∗**Zhen Liu**1∗**Jiazhen Huang**1∗**Yuzheng Zhang12Yuche Liu12Hongyi Yang12Chen Tang**8

**Shixiang Tang**3**Hakan Aktas**2**Adam Wu**2**Duo Wu**1**Kangye Ji**1**Shuzhao Xie**1**Huanan Liu**1**Weijue Bu11Chenxin Li**8

**Xinyuan Wang**6**Tianyi Bai**7**Yinan Mao16Jiawei Wang15Minglei Li15Heng Yu**4**Ehsan Adeli**4‡**Minchen Li**5‡

**Yong-Lu Li10**‡**Cengiz Öztireli**2‡**Huazhe Xu**1‡**Chao Yu**1‡**Jing Zhang12**‡**Shanghang Zhang**9‡**Weitao Zhou15**‡

**Wenwu Zhu**1‡**Cheng Chi12**#**Jingyan Jiang1,14**#**Zhi Wang**1#

1**THU** 2**UCam** 3**Oxford** 4**Stanford** 5**CMU** 6**HKU** 7**HKUST** 8**CUHK** 9**PKU** **10SJTU** **11FDU** **12RUC** **13SZU** **14Velabot AI** **15Simple AI** **16Baidu AI Cloud** ∗**Co-first Authors** †**Project Leaders** ‡**Advisors** # **Corresponding Authors**

 **Website:** mind2act-world.com ó **Tasks**  **Leaderboard** 3 **Diagnosis** \[ **Document** 2 **Community** § **Code:** Benchmark

**Mind**2**Act**

Mind

Act

History-Based Physical Execution Cognitive Reasoning

## W O R L D

Closed-Loop Composition through Environmental Feedback

M1 Workpiece Tracking

P2 Steamer Stack

CP04 Cooking

5 Real-World Scenarios

12 Capability Categories

Mind Act Mind2Act

Mind

9

8

5

5

3

memory, goal selection, planning 5 categories beyond one score policy data

Entity Rule Process Spatial Integrated

Act

3 levels timely, precise, stable execution 2 categories attributed to 2 scenes

Dynamic Response Precise Execution

Precise & Timely

CP07 Bridge Building

DR1 Conveyor Pickup

PR4 Cloth Folding

Diagnosis Loop Train

→ model profile card

stage + failure code first failure 30 tasks

Mind Act Composition

next step, by architecture Instruments & Home & Manufacturing & Companion & Assembly &

Evaluate Diagnose

agent hybrid VLA / WAM Tool Use Food Service Logistics Edutainment Physical Reasoning reasoning and execution via feedback 5 categories logs handoff training data tools, library

Mind2Act

Cumulative Repair Feedback Plan Predict

Lab instruments, Kitchen prep, meal Part checks, sorting, Cognitive, music and Building from drawings, behavioural profile: E/I ∙ S/N ∙ T/F ∙ J/P, tendencies not ability control panels, HMIs service, tidying interlocks, transport sports training chain mechanisms

Benchmark Highlights 30 Tasks Across 3 Views

Mind **10 tasks**

Mind2Act **10 tasks**

Act **10 tasks**

1 2 3

E2 Keypad Entry

S1 Tray Layout

CP02 Cake Decor

CP05 Key Replay

DR2 Light Buttons

DR3 Gate Crossing

S2 Hidden Zone

P1 Meal Order

CP08 Block Build

CP10 Ball Return

PR1 Resistor

PR6 Domino Chain

harder levels raise harder levels raise harder levels raise

Memory span ↑

Loop horizon ↑

Dynamics ↑

Logic depth ↑

Error compounding ↑

Precision ↑

Progressive pressure inside every task

Clean

## Easy Medium Hard

**= 180 configs** ×

Isaac Sim Bimanual Easy ∙ Medium ∙ Hard

Mind2Act Act Act

Mind2Act

Act

Act

next ingredient 1 both arms 2

Resistor ±0.2→0.12 Ω ∙ PR1 Moving Conveyor Pickup ∙ DR1

temperature → keep warm 3

Mind Mind2Act

Mind Mind2Act

Long-Horizon Cooking ∙ CP04

Order Memory ∙ P1 Build from Memory ∙ CP08

Process-Level Event Trace

∙ CP01 conveyor meal assembly: did the effect propagate to the next decision?

Memorize orders Set out plates Pick from moving belt Fulfil & update orders Random

1 2 3 4

goal selection prerequisite physical effect continuation action path target E M H what grows with the level 30 tasks  ×  3 levels  ×  2 scene settings

Open-Source Ecosystem Leaderboard

Evaluated Models

evaluated queued

Public Leaderboard end-to-end and agent boards ∙ Clean / Random

**20+**

Models ∙ 4 Paradigms Growing∙∙∙

Agent Infra tool API ∙ memory resolve ∙ closed-loop steps

Simulation ∙ 30 tasks × 3 levels ∙ Clean + Random

Strong Mind 52.7% + strong Act 39.0% ≠ Mind2Act 12.0%

Model Mind Act Mind2Act Overall

each cell: task score (bar) ∙ success rate

Agent ∙ acts through tools

GPT-6 Astra

**30.2**

OpenAI 53.9 52.7% 40.4 39.0% 13.3 12.0% 34.6%

1

DeepSeek V4.1 Flash

**6.1**

DeepSeek 12.4 11.0% 11.3 8.7% 0.3 0.0% 6.6% 7 models 6 models maps observations to actions predicts the world, then acts Google 5.0 4.3% 12.3 9.7% 0.1 0.0% 4.7%

VLA

WAM

Simulation Suite 180 configs ∙ Isaac Sim ∙ 4,500 demos

π0.5 X-VLA G0.5 KinRT GR00T N1.7 StarVLA DM0.5

Awomo OpenWAM X-WAM Liber-0 InternW0 FastWAM

Open Code & Policy Adapters scorers ∙ task specs ∙ plug-in VLA / WAM

2

Gemini 4 Argon **4.4**

3

End-to-end ∙ VLA / WAM

InternW0

**8.7** **7.9** **7.6** **6.2** **6.2** **3.1**

Shanghai AI Lab ∙ WAM 6.1 5.4% 20.3 17.6% 4.1 3.0% 8.7%

1

KinRT

IIGroup, Tsinghua ∙ VLA 5.6 4.4% 17.4 13.6% 4.3 2.9% 7.0%

2

π0.5

Physical Intelligence ∙ VLA 4.5 3.5% 15.9 12.0% 5.1 3.6% 6.4% 8 models 4 models

Agent

Hybrid

Model Profile Cards

3

G0.5

Galaxea AI ∙ VLA 2.8 1.9% 16.0 13.4% 3.1 2.3% 5.9% acts through tools planner + VLA / WAM executor

first failure ∙ Mind / Act ∙ behavioural profile

G0.5 GO-1 ME-Brain-1.0 Mem-0

DeepSeek V4.1 Gemini 4 GPT-6 Astra Claude Fable 5.2 Claude Opus 5.5 GLM-5.3 Kimi K3.1 HexaShell

Community WeChat ∙ QQ ∙ Feishu ∙ Discord

ranked with the end-to-end policies

![Fig. 1](assets/mind2act-world-a-diagnostic-benchmark-for-embodied-mind-physical-action-and-mind-b3b03c50/figure-01.png)

4

X-VLA

Tsinghua AIR ∙ VLA 1.4 1.0% 21.9 19.6% 0.7 0.2% 7.0%

5

FastWAM

Tsinghua ∙ WAM 1.2 0.9% 9.3 7.4% 0.9 0.5% 2.9%

6

Task score (0–100) and success rate, mean of Clean and Random over 30 tasks × 3 levels; Overall score = 0.25 Mind + 0.25 Act + 0.50 Mind2Act. 5 episodes per configuration for agents, 50 for end-to-end policies; ranked by Overall score within each board.

***Fig. 1. Overview of Mind2Act World.** Mind2Act World is a diagnostic benchmark for embodied mind, physical action and their composition in robotic manipulation. **Mind** tasks test history-based reasoning, **Act** tasks test precise and timely physical execution, and **Mind2Act** tasks test their closed-loop composition, where action outcomes guide subsequent decisions. The 30 tasks come from 5 real-world application domains and cover 12 capability categories. Each runs at 3 difficulty levels in *Clean* and *Random* scenes (180 configurations), with 4,500 expert demonstrations for training end-to-end policies. Agents and end-to-end policies share the same tasks, information contract and evaluator, and are ranked on separate leaderboards. A diagnosis loop then attributes the failed episodes of a system to **Mind**, **Act** or their composition and summarizes them in a model profile card that points to its next improvement. **Top:** the three views of Mind2Act World. **Middle:** the application domains, capability categories, tasks and diagnosis loop. **Bottom:** the open-source ecosystem, the evaluated models and the continuously updated leaderboards.*

## Contents

## 1 Introduction

## 2 Related Work

2.1 Embodied Policies and Agents . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

2.2 Evaluation for Manipulation and Embodied Agents . . . . . . . . . . . . . . . . . . . .

## 3 Mind2Act World Benchmark

3.1 Design Principles . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

3.2 Task Design . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

3.3 Difficulty Design . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

3.4 Training Data and Collection . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

3.5 Evaluation Setting . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

## 4 Technical Implementation and Evaluation Protocol

4.1 Platform and Policy Interfaces . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

4.2 Episode Protocol and Timing . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

4.3 Metrics and Aggregation . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

4.4 Evaluation Integrity . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

## 5 Benchmark Results

5.1 Experimental Setup . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

5.2 Main Results and Analysis . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

5.3 Which System Suits Which Task . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

## 6 Diagnostic Analysis

6.1 Diagnosis Harness and Model Profile Cards . . . . . . . . . . . . . . . . . . . . . . . .

6.2 Failure Patterns of the Evaluated Systems . . . . . . . . . . . . . . . . . . . . . . . . .

6.3 From Failure Codes to Directions . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

## 7 Limitations and Future Directions

7.1 Limitations . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

7.2 Future Directions . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

## 8 Conclusion

## References

Research preprint

## A BST R ACT

Embodied intelligence aims to enable robots to perform complex physical tasks with human-like adaptability

and reliability, which requires three complementary capabilities: history-based cognitive reasoning, precise

and timely physical execution, and the composition of reasoning and execution through environmental

feedback. Yet existing benchmarks often evaluate reasoning and execution within the same tasks, or evaluate

them in separate assessments without examining their composition, thus providing limited insight into

whether failures arise from reasoning, physical execution, or their composition. To fill this gap, we introduce

**Mind2Act World**, a diagnostic benchmark comprising 30 simulated manipulation tasks across five real-world

application domains. Each task features three difficulty levels and two scene settings (*Clean* and *Random*),

yielding 180 configurations. These tasks are organized into three views: **Mind** emphasizes decisions based

on historical observation, **Act** assesses precise and timely execution, and **Mind2Act** integrates reasoning and

physical execution in closed-loop tasks, where action outcomes guide subsequent decisions. By contrasting

performance across the three views, Mind2Act World reveals whether a system lacks a capability or fails to

compose the capabilities it already has. Furthermore, we develop a diagnosis harness that attributes the failed

episodes of three representative systems to **Mind**, **Act**, or their composition and summarizes each system in a

per-model report called a profile card. Our evaluation of multimodal agents, vision-language-action models

(VLAs), and world-action models (WAMs) shows that competence in a single view does not carry over to

Mind2Act tasks. Even the strongest agent succeeds in **52.7%** of **Mind** and **39.0%** of **Act** episodes but in only

**12.0%** of **Mind2Act** episodes. The strongest agent retains task state but struggles with sustained contact,

whereas end-to-end policies execute practiced motions but retain little task state. These findings point to the

composition of reasoning and execution through environmental feedback as the main open problem.

## 1 Introduction

— Wang Yangming

**“Knowledge is the beginning of action and action is the completion of knowledge.”**

The central ambition of embodied intelligence is to enable robots to perform complex physical tasks with

human-like adaptability and reliability. Studies of human sensorimotor control indicate that adaptive

and reliable manipulation involves reasoning over task-relevant information, executing physical actions

precisely, and adapting behavior through environmental feedback \[1–3\]. In the cooking task of Fig. 1,

a robot must remember which ingredient to add next, coordinate both arms to add the ingredient, and

switch the stove from heating to keep-warm mode based on temperature feedback. These requirements

motivate three capabilities. **Mind** decides what to do from earlier observations. **Act** produces the required

physical effect in time. **Mind-Action Composition** closes the loop, so that remembered information

guides each action and each physical outcome updates the next decision.

Recent embodied systems spanning multimodal agents \[32\], vision-language-action models (VLAs) \[19,

20\], world-action models (WAMs) \[23, 26\], and hybrid architectures \[27, 28\] have substantially advanced

robotic manipulation. However, their capabilities in **Mind**, **Act**, and **Mind-Action Composition** remain

poorly understood, which makes it difficult to identify capability bottlenecks and guide further development.

Two limitations of existing embodied benchmarks \[4, 6–8, 12\] explain why. First, conventional benchmarks

often assess cognitive reasoning and physical execution within the same tasks and report only whether a task

succeeds \[4–6\], so a failure cannot be traced to **Mind** or **Act**. Second, although recent benchmarks have

introduced finer-grained diagnostics and separate assessments of reasoning and physical execution \[8, 11–

13\], they rarely evaluate **Mind-Action Composition**, particularly whether physical outcomes can effectively

inform subsequent decisions. Closing this gap requires tasks that stress one capability while keeping the

others present but easy, a judgment of composition based on verified physical outcomes, and a comparison

of systems with different action interfaces and inference speeds on equal terms.

To this end, we introduce **Mind2Act World**, a diagnostic benchmark for **Mind**, **Act**, and **Mind-Action**

**Composition** in robotic manipulation (Fig. 1). Its 30 tasks come from five real-world application domains

and are organized into three views of ten tasks each, covering 12 capability categories. Each view

emphasizes one demand by design. **Mind** tasks keep physical operations simple, **Act** tasks state the

Research preprint

required operation explicitly, and **Mind2Act** tasks chain dependent operations so that each physical

outcome decides what comes next. Success is judged from physical predicates on the environment, and the

evaluator records stages and events within each episode. Each task has three difficulty levels that raise its

demands while keeping the objective fixed. Each level runs in a *Clean* and a *Random* scene, which share

the same instance but differ in clutter, materials and lighting (180 configurations in total). Agents and

end-to-end policies share the same tasks, information contract and evaluator, and 4,500 demonstrations

(75.8 hours) are provided for fine-tuning end-to-end policies. A diagnosis harness combines rule-based

analysis of the evaluator’s stage and event records with an LLM judge to attribute each failed episode of

three representative systems to **Mind**, **Act**, or their composition. It summarizes each of these systems

in a per-model report called a model profile card (Fig. 6; Appendix E.4).

Our evaluation on Mind2Act World reveals a clear pattern. Existing architectures are uneven across

**Mind** and **Act**, yet all struggle with **Mind-Action Composition**. The strongest agent retains task state

well but struggles to sustain contact, and its timed successes are measured with a simulator that pauses

during inference. End-to-end policies respond within a fraction of a second and execute practiced motions,

but retain little task state, and the memory of the VLAs largely disappears under scene randomization.

Notably, on **Mind2Act**, the strongest system succeeds in only 12.0% of episodes, far below its 52.7%

on **Mind** and 39.0% on **Act**, and no end-to-end policy exceeds 3.6%. Competence in either capability

therefore does not carry over to Mind2Act tasks.

The contributions of this work are summarized as follows:

• We introduce **Mind2Act World**, a diagnostic benchmark comprising 30 manipulation tasks grounded in real-world requirements. Organized into three views, it systematically evaluates **Mind**, **Act**, and **Mind-Action Composition**.

• We develop a diagnosis harness that combines rule-based analysis with an LLM judge to identify the stage at which each failed episode first breaks down and to attribute the failure to **Mind**, **Act**, or **Mind-Action Composition**. The harness also summarizes three representative models in model profile cards of their failure patterns and behavioral tendencies.

• We evaluate representative multimodal agents, VLAs, and WAMs on shared tasks and scoring, with separate leaderboards for agents and end-to-end policies. Our results show that systems differ in which of **Mind** and **Act** is weaker, and that all of them struggle with **Mind-Action Composition**.

## 2 Related Work

### 2.1 Embodied Policies and Agents

Robot manipulation policies have evolved from imitation learning \[15–17\] to large-scale generalist policies.

Vision-language-action models such as OpenVLA \[19\], *𝜋*0*.*5 \[20\], RDT2 \[21\] and G0.5 \[22\] improve

instruction following and cross-task transfer, while world-action models such as LDA-1B \[24\], Motus \[25\]

and DreamZero \[26\] couple predictive modeling with control. Agent-based systems take a different route,

turning language-model reasoning into executable programs \[32\] and feeding success detection back into

planning \[67, 68\]. Recent work also addresses memory-augmented manipulation \[29, 30, 55\], dynamic

manipulation \[61, 62\], and force- or tactile-aware control \[65, 66\].

Despite this progress, each line is usually evaluated where only its own demand is hard: memory methods

on tasks with simple execution, dynamic and contact-aware controllers on tasks whose target is given,

and agents on tasks where perceiving the outcome is assumed. In practice, a failure may come from

holding the wrong task state, missing the intended physical effect, or continuing without checking that

the effect occurred. Mind2Act World therefore makes all three demands hard within the same tasks

and evaluates agents, VLAs and WAMs on them.

Research preprint

**Table 1. Comparison with existing benchmarks.** Among the compared benchmarks, only Mind2Act World

assesses the same task demands both in isolation and in composition, and attributes each failure to reasoning,

execution or their composition, with per-model summaries in profile cards. *Scale*: *# Tasks* in each benchmark’s own

unit; *Avg. demo*, mean length of a training demonstration. *Task design*: *Workflow*, tasks derived from real-world

requirements. *Capability*: *Composition*, decisions conditioned on realized outcomes are tested; *Iso.+Comp.*, the

same task semantics are assessed in isolation and in composition. *Systems*: *VLA* includes other end-to-end policies.

*Diagnosis*: *Stage loc.*, failures are localized to the stage at which the episode broke down; *Attribution*, failures are

attributed to reasoning, execution or their composition; *Harness*, a dedicated tool analyses episode logs beyond

success and score; *Profile card*, a model receives a card summarizing where it fails and its behavioral tendencies.

stated focus, or evaluated in the original paper or on the official leaderboard; × not; “-” not reported or not applicable.

*Scale* *Task design* *Capability* *Systems* *Diagnosis*

## Benchmark

## Benchmarks designed mainly for end-to-end policies

× × × × × × × × × × × × × × ×

RLBench \[5\] - - × × × × × × × × × × × × × ×

LIBERO \[4\] - - × × × × × × × × × × × × × × ×

THE COLOSSEUM \[48\] - - × × × × × × × × × × × ×

Colosseum V2 \[49\] - - × × × × × × × × × ×

RoboLab \[45\] - - × × × × × × × × × × × × ×

RoboTwin 2.0 \[34\] - 397 × × × × × × × × × ×

BEHAVIOR-1K \[7\] - × × × × × × × × ×

RoboCasa365 \[35\] - × × × × × × × × × × ×

VLABench \[37\] - - × × × × × × × × × × ×

GenManip \[51\] - - × × × × × × × × × ×

RMBench \[31\] - - × × × × × × × × × ×

RoboMME \[38\] - × × × × × × × × × ×

GeoMind \[36\] - - × × × × × × × × × × ×

MIKASA-Robo-VLA \[53\] - × × × × × ×

RoboDojo \[8\] -

**Benchmarks designed mainly for embodied agents or for comparing system types** × × × × × × × × × × × × EmbodiedBench \[52\] - - × × × × × × × × × × RoboCerebra \[50\] - - × × × × × × × × Embodied Playground \[11\] - - × × × × × × × × Embodied First Exam \[14\] - - × × × × × × X2Real \[12\] - - × × × × × × × × × RoboColiseum \[13\] - -

**Mind2Act World (ours)**

### 2.2 Evaluation for Manipulation and Embodied Agents

Simulation benchmarks provide scalable testbeds for manipulation. RLBench \[5\], CALVIN \[33\] and

LIBERO \[4\] cover multi-task, language-conditioned and lifelong settings. RoboTwin 2.0 \[34\] evaluates

bimanual generalization, and THE COLOSSEUM \[48\] stresses distribution shift. BEHAVIOR-1K \[7\]

and RoboCasa \[6\] pose long household activities. Memory benchmarks such as RMBench \[31\] and

RoboMME \[38\] isolate history-dependent decisions, the latter with Easy, Medium and Hard levels

and timed stopping of moving objects. GeoMind \[36\] evaluates spatial reasoning and spatial memory

through structured manipulation tasks, with controlled scene variations and diagnostic metrics for

spatial understanding and execution failures. RoboDojo \[8\] and RobotWorld \[9\] diagnose capability

dimensions with stage scores or execution traces, and real-world benchmarks such as RoboArena \[41\]

Research preprint

assess deployed policies. For agents built on foundation models, EmbodiedBench \[52\] spans high-level

and low-level embodied tasks, and Embodied Playground \[11\] evaluates closed-loop behavior in which

earlier actions set up later prerequisites. X2Real \[12\] records subtask failure nodes, separates reasoning

from manipulation dimensions including dynamic operation, and compares VLA, WAM and agent routes.

RoboColiseum \[13\] reports a gap between task understanding and reliable execution. RLE-Bench \[10\]

and Embodied First Exam \[14\] instead evaluate agents that write and iterate on code to solve robot

control and robot learning engineering problems.

Most of these benchmarks entangle reasoning and execution within one task, so a failure cannot be attributed

to either, or measure them in separate evaluations, leaving open whether they hold together when one

realized outcome sets the conditions for the next decision. Mind2Act World addresses this gap by deriving

tasks from real-world requirements and organizing them into Mind, Act and Mind2Act views with graded

difficulty, so that the same demands are measured in isolation and in composition across architectures.

Table 1 compares Mind2Act World with 21 representative simulation benchmarks. Mind2Act World tasks

also have long horizons, with training demonstrations averaging 60.7 s overall and 99.6 s in the Mind2Act

view. Demonstrations in RoboTwin 2.0, RoboDojo, MIKASA-Robo-VLA and RoboCasa365 average 13 to

40 s, and only BEHAVIOR-1K, whose tasks are full household activities, has longer ones.

## 3 Mind2Act World Benchmark

Mind2Act World asks whether failures in manipulation tasks arise from incorrect reasoning, imprecise

execution, or a poor composition of the two. The benchmark comprises **30 simulation tasks** on a bimanual

ARX X5 platform, organized into **3 views** that place different demands on a system. *Mind* focuses on

history-dependent reasoning, *Act* emphasizes constrained physical execution, and *Mind2Act* focuses on

their composition. Each task has Easy, Medium, and Hard levels, and each level is evaluated in a *Clean*

and a *Random* scene setting, yielding **180 configurations**. Fig. 2 presents an overview of our 30 tasks.

The following sections describe the design principles (Section 3.1), task views (Section 3.2), difficulty

levels (Section 3.3), training data (Section 3.4), and evaluation setting (Section 3.5).

### 3.1 Design Principles

Four principles guide the benchmark design: (i) build tasks from real-world requirements, (ii) evaluate

reasoning and execution capabilities separately and in combination, (iii) verify physical outcomes and

record task progress, and (iv) support evaluation across different model architectures.

**(i) Tasks are built from real-world requirements.** Embodied agents in industry, homes, and service

settings must follow instructions across multiple stages and produce the required physical effects at

the right time. We construct tasks in three steps. First, we identify a practical requirement, such as

remembering orders after they leave view, maintaining a target instrument reading, intercepting objects

on a conveyor, or responding to appliance feedback. We then reproduce this requirement in a tabletop

scene and define completion conditions based on physical outcomes. Table 2 groups the tasks into five

application domains: home and food service, manufacturing and logistics, instrument operation and

dexterous tool use, assembly and physical reasoning, and companion and edutainment. It also identifies the

industrial or service requirement behind each task. In the companion and edutainment domain, structured

activities such as card matching and paddle ball represent cognitive and sports training for older adults

and children. All thirty tasks are tabletop abstractions of such needs. They isolate the requirement that

makes the activity hard for a robot and do not reproduce a deployed workflow in full.

**(ii) Capabilities are decoupled, then recoupled.** Long-horizon tasks often combine memory, planning,

precision, and timing, making the source of failure difficult to identify. Mind2Act World evaluates these

demands through three views with related task semantics. Mind tasks require only routine execution, so they

examine how a system maintains and uses task state. Act tasks specify the required operation to examine its

physical execution ability. Mind2Act tasks combine these demands and test composition in both directions.

Research preprint

![Fig. 2](assets/mind2act-world-a-diagnostic-benchmark-for-embodied-mind-physical-action-and-mind-b3b03c50/figure-02.png)

**Fig. 2. All 30 tasks, grouped by view and capability. Mind** tasks emphasize decisions based on historical

observation, **Act** tasks precise and timely physical execution, and **Mind2Act** tasks the closed-loop composition of

the two, in which action outcomes guide subsequent decisions. Each view has ten tasks, and together they cover

twelve capability categories and five application domains. The central wheel groups the capability categories by

view; the surrounding tiles show each task’s ID and scene, framed by view. Each task has three difficulty levels

and two scene settings (*Clean* and *Random*), giving 180 configurations.

**Table 2. Application domains of Mind2Act World.** Each task is built from a need in one of five domains.

Chips give task IDs colored by view: **Mind2Act**. **Mind** **Act**

*Application domain* *# Real-world need* *Tasks*

» **Home & Food Service** 8 Kitchen prep, meal service, tidying

ï **Manufacturing & Logistics** 5 Part checks, traceability, sorting, interlocks, transport

{ **Instruments & Tool Use** 9 Lab instruments, control panels, HMIs, office documents

ó **Assembly & Physical Reasoning** 3 Building from drawings, limited stock, chain mechanisms

**P1 P2 S1 PR4 CP01 CP02 CP03 CP04**

**E1 M1 DR1 DR3 DR4**

**E2 F1 DR2 PR1 PR2 PR3 PR5 CP06 CP09**

**PR6 CP07 CP08**

s **Companion & Edutainment** 5 Cognitive, music and sports training; puzzle play

**F2 M2 S2 CP05 CP10**

Retained task state guides actions, and the physical outcomes of those actions update that state. The views

define observable task demands, not internal policy modules. Each view emphasizes one demand without

removing the other. A Mind task still requires routine grasping and placing, and an Act task still requires

Research preprint

reading the cue that it responds to. Strong performance on the separate demands with weak performance

on their combination is therefore consistent with a composition problem. Because the views contain

different tasks and Mind2Act workflows are also longer, view-level differences do not by themselves

identify composition failures (Section 5.2). Matched interventions are left to future work (Section 7).

**(iii) Outcomes are physically verified and traced within the episode.** Task scores depend on simulator

states and events. A deposit counts only after an object is released and supported at the target. A dial

reading must remain stable after release, and a key strike must produce an effective press. The task

records also distinguish incorrect decisions from failed execution, such as selecting the wrong object

versus failing to place the correct one. Partial-progress scores and event records show which stages

were completed and where the first observable error occurred.

**(iv) Evaluation is architecture-agnostic.** The benchmark supports comparisons across architectures

using shared tasks, instances, and scoring rules. End-to-end policies act from observations after training on

the shared demonstrations; agents act through declared motion tools. Section 4 specifies what each interface

exposes, so that differences in performance can be read against differences in information and control.

### 3.2 Task Design

Task design follows the three views introduced above. Mind tests decisions that depend on earlier

information (Section 3.2.1). Act tests whether a specified operation produces the required physical

effect within spatial and temporal constraints (Section 3.2.2). Mind2Act tests their composition across

dependent operations (Section 3.2.3). Within each view, tasks are grouped by capability. The following

subsections explain each category through representative tasks and describe the failures it can reveal.

Appendix Table 20 lists all tasks, their source workflows, categories, and difficulty variables. Appendix F

provides the full specifications.

#### 3.2.1 Mind: Reasoning over Long-Horizon Dependencies

A decision may depend on information that is no longer visible, such as a part on an earlier tray, the effect

of an unlabeled control, or the portion of an order already served. These dependencies require a system to

retain evidence and update task state throughout an episode. Many end-to-end visuomotor policies use only

the current observation or a short history of recent frames \[15, 16, 19, 20\]. Recent memory-augmented

policies have begun to address this limitation \[29, 30, 55, 56\]. Mind tasks examine whether a system can

make correct decisions after relevant cues disappear, while requiring only routine execution.

**Memory categories.** The ten Mind tasks cover five memory categories, with two tasks per category. The

categories differ in how earlier information supports later decisions. *Entity memory* retains an object’s

identity or an associated value when its current appearance is insufficient. *Feedback-rule learning* uses

interaction to infer and retain a rule or hidden configuration. Examples include learning the effects of

unlabeled controls and recovering an arrangement from feedback that reports only the number of correct

positions. *Process memory* tracks completed operations and their order, such as fulfilled requests or the

original order of disassembled layers. *Spatial memory* retains locations when a reference frame moves

or a map is hidden. *Integrated memory* combines identity, location, and order, as in tracking a covered

workpiece or matching cards revealed two at a time. Difficulty increases the information to retain, such as

bindings, layers, hazard cells, card pairs, or exchanges, while keeping precision demands low.

**Representative cases.** We demonstrate representative cases in Fig. 3. In workpiece tracking and route

replay (M1), the robot remembers the target location and station route, tracks the hidden target through

cover exchanges, and retrieves it to visit the required stations in order. This tests integrated memory

of identity, location, and sequence. In steamer-stack order restoration (P2), the robot observes each

basket’s contents as it unstacks the baskets, then restores their original order and replaces the lid. On

Hard, distractor baskets have identical exteriors but different contents. The robot must retain the original

Research preprint

layer order and select the correct baskets, testing process memory.

**What Mind diagnoses.** Mind task records distinguish decision errors from execution errors, such as

choosing the wrong item versus failing to place the correct one. Because execution is routine, an error

on a Mind task usually comes from the task state a system maintains.

#### 3.2.2 Act: Dynamic Response and Precise Physical Execution

Correct decisions must be translated into physical effects that meet spatial and temporal constraints.

Common examples include intercepting conveyor objects, passing through cyclic gates, maintaining

instrument readings, carrying loose loads, and folding fabric. Act tasks specify *what* to do and evaluate

*how* it is executed. Act provides a reference for execution demands that also occur in Mind2Act workflows,

such as conveyor pickup in meal assembly. This allows performance on separate operations to be

compared with performance in a dependent workflow.

**Execution categories.** *Dynamic response* concerns the timing of an action’s effect relative to a changing

scene. Examples include intercepting objects before they leave the reachable region, pressing a button

within a cue window, and passing through a cyclic gate before it closes. Dynamic stability adds a related

demand. The robot must control its own motion without disturbing a carried load, such as loose balls on a

tray. Timing follows the simulation clock, which pauses during inference. *Precise physical execution*

concerns spatial accuracy, contact, and stability. It includes setting instrument readings, maintaining tool

contact along a path, controlling stamp orientation, folding cloth that remains flat after release, and spacing

dominoes to complete a physical chain to a bell. Difficulty increases through shorter time windows,

additional obstacles or loads, tighter tolerances, and less controllable materials or shapes.

**Representative cases.** Cases are demonstrated in Fig. 3. In domino chain to a bell (PR6), the robot

places dominoes upright along a curved band and pushes the first to trigger a chain that rings a bell.

This requires precise spacing and orientation so that contact propagates through the chain. Difficulty

increases with more dominoes, greater height variation, and a larger band span. In tray carrying with

loose balls (DR4), the robot carries loose balls on a tray past obstacles while keeping each ball within

its marked circle. This tests dynamic stability, as the robot must control tray motion to preserve the

positions of the balls throughout transport.

**What Act diagnoses.** Act tasks assess endpoint accuracy, stability after release, contact continuity,

and timing. By limiting long-horizon reasoning demands, they provide a reference for interpreting

execution failures in Mind2Act workflows.

#### 3.2.3 Mind2Act: Composition across Dependent Operations

Mind2Act evaluates how reasoning and execution interact across a workflow. Retained information, such

as an order, layout, or recipe sequence, determines the next operation and its execution requirements.

Each physical outcome then changes the task state on which later decisions depend. A system may

handle the separate demands yet struggle to combine them over time. Mind2Act therefore focuses

on *outcome-conditioned continuation*, that is, choosing subsequent actions from the state produced

by earlier operations. Each task combines a memory or reasoning demand with a physical execution

demand, as listed in Appendix Table 20.

**Composition mechanisms.** The tasks cover five composition mechanisms. In *cumulative progress* (CP01,

CP03), remaining demand or slot occupancy determines the next operation. Progress advances only after

successful delivery or stable plate placement. In *state-dependent prerequisites and repair* (CP02, CP08,

CP09), later operations require a valid physical state. The robot may need to stop a turntable before

covering a cake, rebuild a misplaced base to match a remembered blueprint, or redraw original strokes

removed during erasing. In *feedback-driven adjustment* (CP04, CP06), temperature or balance-beam

Research preprint

deflection guides the next operation. In *sequence and plan execution* (CP05, CP07), a remembered

sequence or a construction plan determines the order of operations. Progress requires effective strikes

or stable placements; CP07 also requires a toy car to cross the completed bridge. In *predictive decision*

*under time pressure* (CP10), the robot applies a fixed color rule to each incoming ball: return a white ball

and let a red ball pass. It must select and time its response before the ball arrives.

**Representative cases.** In rotating-cake decoration (CP02), the robot remembers a briefly shown macaron

layout and reproduces it on a rotating cake. It must stop the turntable and verify that the cake is stationary

before placing the cover. In temperature-controlled cooking (CP04), the robot adds ingredients in the

remembered recipe order, then uses temperature feedback to switch from HEAT to KEEP WARM within

the required time window. Bridge building for a toy car (CP07) requires selecting suitable parts and

executing a construction plan. The assembled bridge must remain stable after release and support the car

as it crosses the gap, linking plan execution to a physical test of the completed structure. In whiteboard

restoration (CP09), the robot compares the current board with a remembered drawing to identify added

strokes. It must erase these strokes and redraw any original content removed during erasing, so that the

final board matches the remembered colors, shapes, and layout.

**What Mind2Act diagnoses.** Mind2Act examines whether a system uses retained information to guide

execution and updates that information from physical outcomes. Comparisons across views, supported

by stage and event records, help identify composition failures.

**Difficulty inside the process.** Task difficulty often arises during intermediate operations. Fig. 3 shows

four steps from each of eight Hard-level demonstrations, two Mind, two Act and four Mind2Act tasks.

At Hard, M1 involves seven cover exchanges, two of them irrelevant, and P2 involves four steamer tiers

and two identical decoys. PR6 involves nine dominoes of mixed sizes along a 76 cm curved band, and

DR4 involves four loose balls, two pillars and a marked circle of 20 mm radius. CP02 shows its sample

for 3 s, CP04 involves bimanual jar handling and a switch from HEAT to KEEP WARM within 2 s of

the pot reaching 80 °C, CP07 uses 13 of 28 parts across a 36 cm river, and CP09 requires uncapping

pens with both hands. Failures in these intermediate operations can prevent later stages from succeeding,

so we report stage progress alongside final success (Section 4.3).

### 3.3 Difficulty Design

Aggregate scores can obscure the conditions under which performance declines. We therefore define

three difficulty levels for each task. The objective remains fixed, while memory load, reasoning demands,

precision, timing, or workflow dependencies increase. *Easy* tests the core requirement under the least

demanding conditions. *Medium* increases the information to retain, the required precision, or the number

of operations. *Hard* introduces greater demands through tighter constraints, longer dependent sequences,

or combinations of these factors. The levels define a progression within each task rather than a common

numerical scale across tasks. Comparing success and partial-progress scores across the three levels shows

how performance on the same task changes as its demands increase. Fig. 4 illustrates these variations.

Mind tasks increase the information to retain, such as unknown mappings, blocks, hidden hazards, or card

pairs, while requiring only routine execution. Act tasks vary physical demands, including load, path shape,

fold geometry, and domino count. Mind2Act tasks vary orders, river width, shapes, or balls to increase the

number and dependencies of operations. Appendix F specifies every task and difficulty level.

### 3.4 Training Data and Collection

To compare end-to-end policies fairly, we provide expert demonstrations collected under one protocol

for every task and level. Section 3.4.1 describes how they are generated and checked, and Section 3.4.2

summarizes the resulting data.

Research preprint

**M1 Workpiece tracking** *Hard: 7 swaps · 6-station route*

## Piece hidden

**7 swaps**

*track every swap*

## Lift right cover

## Replay the route

*under one cover*

*pick from memory*

*stations in order*

**PR6 Domino chain** *Hard: 9 mixed dominoes · 76 cm curved band*

**9 dominoes**

*7.7 to 13.4 cm tall*

## Stand on curve

## Set spacing

## Push once

*upright on a band*

*a gap breaks it*

*bell must ring*

**CP02 Cake decorating** *Hard: sample 3 s · spinning cake · cover*

**Sample, 3 s**

*note positions*

## Open the box

## Place, cake spins

## Stop, then cover

*box starts closed*

*moving target*

*stop cake first*

**CP07 Bridge building** *Hard: 36 cm river · 13 of 28 parts*

**36 cm**

**Pick 13 of 28**

*river too wide*

## Unequal piers

## Spans and ramp

## Car crosses

*U-shaped seats*

*must hold the car*

*car reaches end*

![Fig. 3](assets/mind2act-world-a-diagnostic-benchmark-for-embodied-mind-physical-action-and-mind-b3b03c50/figure-03.png)

**P2 Steamer stack** *Hard: 4 tiers · 2 identical decoys*

**4 tiers shown**

*remember order*

## Unstack

## Restack in order

## Lid on the pot

*2 identical decoys*

*same order again*

*all 4 tiers back*

**DR4 Ball tray** *Hard: 4 balls · 2 pillars · 20 mm radius*

## Balls in circles

## Lift, keep level

## Carry

## Set down

*balls roll freely*

*tilt moves balls*

*clear the pillar*

*balls still in place*

**CP04 Cooking** *Hard: 3 ingredients · keep warm within 2 s*

## Recipe shown

## Two arms: pour

## Jars back

## Keep warm

*memorise recipe*

*open, pour, return*

*caps to the tray*

*80 °C: 2 s to act*

**CP09 Whiteboard restore** *Hard: 4 shapes · 3 colours*

**Original, 3 s**

*remember drawing*

## Extras added

## Extras erased

## Uncap, redraw

*erase only extras*

*gaps to redraw*

*match colours*

faint trail: earlier frames of the same demo

**Fig. 3. Difficult steps inside eight Hard-level tasks.** Each panel follows one Hard-level demonstration through four

intermediate steps and shows what makes each step hard: the bold label under a frame names the operation, and the

italic line the demand that makes it difficult. A failure at any of these steps blocks the stages after it. The color of the

task ID gives its view, and the tag beside the task name the Hard-level setting; Fig. 4 compares the levels themselves.

#### 3.4.1 Data Collection and Quality Control

Each episode has a setup defined at three levels. The task determines the objective and rules, the difficulty

level determines the demands, and episode parameters specify variations such as object positions, orders, or

target readings. Task scripts define the operation sequence and end-effector targets. Inverse kinematics and

motion planning convert these targets into joint trajectories. Quality control checks physical completion

against simulator states and events. For example, CP01 requires the requested items to be released into the

correct tray and remain supported. Recording checks cover missing or corrupted frames, invalid state

or action values, timestamp alignment, and duplicates. Demonstrations must also satisfy task-specific

qualification conditions to provide clear examples for learning. A DR3 demonstration must retain at

least one second of withdrawal margin, and an M2 demonstration must use only information revealed by

actual card flips. These conditions are stricter than task success requirements and apply to demonstration

selection rather than policy scoring. Every retained demonstration passes the evaluator used at test time.

The collection therefore also shows that each task and level can be completed on this platform by a scripted

controller with access to simulator state. Demonstration and evaluation seeds are disjoint.

#### 3.4.2 Data Statistics

Each episode records the task instruction, RGB images from a head camera and two wrist cameras at

640 × 480, and joint states and targets. Physics runs at 120 Hz, and the recorded data are sampled at

30 Hz. Across the thirty tasks, the dataset contains **50 episodes per task and difficulty level**, resulting

in **4,500 episodes**, **8.19 million frames per camera**, and **75.8 hours** of recordings, as detailed in

Appendix Table 8. Mind and Mind2Act episodes average 58.5 and 99.6 seconds, compared with 23.9

seconds for Act. These averages are approximately 2.5 and 4.2 times the Act average, respectively.

Hard Mind2Act episodes average 127.6 seconds.

Research preprint

**Mind** *memory and reasoning*

**Act** *timing and precision*

## Easy Medium Hard

## Easy Medium Hard

**F1 Button mapping** *mapping to infer*

**DR4 Ball tray** *balls and pillars*

**Mind2Act** *memory–action coupling*

## Easy Medium Hard

**CP01 Meal assembly** *orders to assemble*

![Fig. 4](assets/mind2act-world-a-diagnostic-benchmark-for-embodied-mind-physical-action-and-mind-b3b03c50/figure-04.png)

**Fig. 4. Easy, Medium and Hard levels of twelve tasks.** Four tasks per view at **Easy**, **Medium** and **Hard**. A

harder level keeps the goal and raises one or more task demands: **Mind** tasks add more to remember or infer, **Act**

tasks require more spatial accuracy and physical stability, and **Mind2Act** tasks lengthen the workflow or shorten

the response window. The label under each frame gives the parameter that changes, and the icon beside each task

name gives the kind of demand (key below the panels; its counts cover all 30 tasks).

![Fig. 5](assets/mind2act-world-a-diagnostic-benchmark-for-embodied-mind-physical-action-and-mind-b3b03c50/figure-05.png)

**Fig. 5. Examples of the Clean and Random settings.** Every task is evaluated in both settings; shown are

the first head-camera frames of three example tasks. *Clean* scenes use default materials and lighting without

clutter, and each *Random* slot adds clutter and varies surfaces and lighting (dots: table color, light tint) while

keeping the task’s objects, targets and events.

### 3.5 Evaluation Setting

Policies are evaluated through closed-loop interaction with the environment. Each episode starts from a

predefined test instance, and the system selects actions using updated observations. Execution ends on

task completion, task-defined failure, system termination, or budget exhaustion. Each configuration is

defined by a task, a difficulty level, and a scene setting. An end-to-end policy runs all 50 instances of

each configuration, and an agent runs a shared subset of 5. Instance parameters are fixed in advance and

shared across systems within the same evaluation protocol to control variation between runs.

We report two metrics. *Final success rate* is the fraction of valid episodes that meet all completion

Research preprint

conditions. *Task score* ranges from 0 to 100 and measures partial progress under task-specific rules.

High task scores with low final success indicate that a system completes parts of a task but often fails to

meet all requirements. This distinction supports analysis of incomplete workflows in Mind2Act. Both

metrics are computed from simulator states and events. Invalid or missing runs are recorded separately.

Section 4 specifies the interfaces, timing, scoring, and aggregation rules.

#### 3.5.1 Episode Variation and Randomization

Episodes share the same objective, rules, and difficulty level but vary task-specific initial states and

parameters. These include object layouts, initial and target states such as end-effector poses, and event

sequences such as piano-key order. Some tasks also vary continuous and hidden parameters. In CP10,

launcher position and aim are sampled continuously, while the task seed determines the order of red

and white balls. In PR5, the target angle is sampled from a set defined for each difficulty level. The

sheet displays a target arrow without revealing the numerical angle or tolerance. These variations test

whether a system can adapt its behavior rather than replay a memorized trajectory. Using shared test

instances supports controlled comparisons. Each task and difficulty level is evaluated in two scene settings,

which we treat as separate configurations, giving 180 configurations in total (30 tasks × 3 levels × 2

settings). The *Clean* setting fixes scene appearance. The *Random* setting uses the same task instances

and additionally varies clutter, table and floor materials, and lighting as depicted in Fig. 5. Because the

two settings share task instances, comparing them isolates the effect of visual and scene perturbation

from that of task demands. Appendix A.4 details how the two settings are generated.

## 4 Technical Implementation and Evaluation Protocol

Systems that act through different interfaces must face the same scenes, the same clock and the same

notion of success. Building on the task design in Section 3, this section describes how policies connect to

the tasks, how an episode is executed and timed, and how its outcome is scored and protected against

shortcuts. Appendix B collects the implementation details needed for reproduction.

### 4.1 Platform and Policy Interfaces

Comparing agents and end-to-end policies requires a platform that both can drive and that produces the same

physical effects for both. We implement Mind2Act World in **Isaac Sim** with two ARX X5 arms and parallel

grippers. A fixed head camera captures the scene layout, while two wrist cameras capture local gripper-

object interactions. RGB images are rendered at 640 × 480 for all cameras. Task scenes combine shared

robot and workspace assets with task-specific objects and mechanisms as depicted in Fig. 7. Their geometry,

motion, and contact properties are configured to reproduce the physical effects required by each task.

All systems follow a common information contract detailed in Appendix B. Policies receive the task

instruction, selected RGB views, and declared robot state. History access is limited to information

previously exposed within the same episode. Hidden simulator state is accessible only to the evaluator.

This includes unannounced parameters used for scoring, such as the numerical target angle and tolerance

in PR5, gate timing in DR3, and allowable ball drift in DR4.

The benchmark supports two action interfaces. *End-to-end policies* predict joint or end-effector actions.

These predictions are converted to joint targets, and a configured number of actions is executed from

each chunk before the next prediction. *Agents* are multimodal language models that issue structured

tool calls. The move\_eef tool accepts an end-effector pose target and gripper command. The backend

handles inverse kinematics and motion planning. The wait\_steps tool advances simulation while

maintaining the current arm and gripper targets. Agents can use memory\_resolve to retrieve a previously

observed image by its observation identifier and add it to the model’s context. Retrieval does not advance

simulation. An agent can also call give\_up to end the episode itself. Every evaluated agent uses

this one fixed harness of tools, planner and history access. The same two interfaces cover every task

Research preprint

## Training

## Evaluation

**Observation** *𝑜𝑡* Ú instruction Å 3 views  state

j **Fine-tune**

*VLA · WAM*

## weights

## End-to-end policy

*𝜋*

*VLA · WAM* *action chunk*

**4,500**

\_ **Agent** *LLM*

*demos*

move\_eef(...)

memory\_resolve

**S1 Medium**

**Isaac Sim · 120 Hz**

 **Evaluator** *hidden state*

![Fig. 6](assets/mind2act-world-a-diagnostic-benchmark-for-embodied-mind-physical-action-and-mind-b3b03c50/figure-06.png)

**Fig. 6. Training, evaluation and diagnosis pipeline. Training**: end-to-end policies are fine-tuned on 4,500

demonstrations generated by scripted experts. **Evaluation**: the policies predict action chunks and the agents call

motion tools, while the evaluator decides success from simulator state hidden from both. **Diagnosis**: episode logs

feed a model profile card, which records where each failed episode first breaks down and whether the failure lies in

**Mind**, **Act** or their composition (Section 6.1). Dashed elements are the next stage of the loop. The failure codes on

a card become concrete changes (Table 7), and the improved model is evaluated again (Section 7). The evaluation

and diagnosis panels trace one recorded GPT-6 Astra episode on S1 Medium, and the card panel is illustrative.

interaction, including count-only feedback (F2), an unnumbered needle gauge (CP06), unnumbered

buttons (M2), keypad input (E2), bimanual uncapping (CP09), and tray carrying with loose balls (DR4).

No task requires a task-specific interface.

### 4.2 Episode Protocol and Timing

Each episode starts from a fixed instance for its task, difficulty level and scene setting, and systems

evaluated under the same protocol use the same instance list. Reset restores the robot, objects, task

stage, evaluator, and random-number state. Policy memory is cleared between episodes and retained

across stages within an episode. Physics simulation advances at **120 Hz**, while arm and gripper targets

are updated at **30 Hz**. Simulation pauses during model inference. Task deadlines use *simulation time*,

while inference latency and total runtime use *wall-clock time*, the elapsed real time. A delayed model

response therefore consumes wall-clock time without reducing the simulated response window, so timed

tasks measure responses in simulation time rather than real-time performance. For end-to-end policies,

each task and difficulty level has an episode horizon set to 1.2 times the 90th percentile of demonstration

durations, rounded up to a control step. These simulation-time limits range from 16.27–420.50 s for

Mind, 6.27–156.47 s for Act, and 34.40–308.50 s for Mind2Act. Agents receive four times this physics

budget and at most 150 decisions per episode, since a tool call spans many control steps. Wall-clock

limits are safety stops, not task limits. An episode stopped by one is scored like any other unfinished

episode. Episodes end on completion, policy termination, or budget exhaustion. Simulator crashes and

incomplete records are not counted as task failures, and infrastructure aborts are rerun. Appendices A

and B specify episode horizons, model-call budgets, and scheduling.

Research preprint

![Fig. 7](assets/mind2act-world-a-diagnostic-benchmark-for-embodied-mind-physical-action-and-mind-b3b03c50/figure-07.png)

**Fig. 7. Task setups grouped by application domain.** Nineteen of the thirty tasks are shown with the objects and

equipment each one uses. All thirty tasks are performed by the same two-arm ARX X5 robot.

### 4.3 Metrics and Aggregation

A success rate alone says how often a task is finished but not how far a failed episode got, while a

progress score alone can reward work that never completes the task. We therefore report the **final success**

**rate** (SR), where success requires the complete task predicate, together with a 0–100 **task score** that

credits task-specific progress and equals 100 exactly when the episode succeeds. Partial credit never

overrides an unmet terminal requirement. For a task, level and system with *𝑁*eligible attempts and

outcomes *𝑠𝑖*∈{0*,* 1}, the success rate is

ˆ*𝑆*=1

*𝑁*

*𝑁*

∑︁

*𝑠𝑖,* (1)

*𝑖*=1

with protocol timeouts counted as failures and infrastructure aborts rerun. View summaries average the ten

tasks of a view, each pooled over its three levels, and the primary result averages the *Clean* and *Random*

settings. A robot is useful when it completes whole workflows, and in such workflows remembered

information and physical execution depend on each other, so strength in either capability alone is not

enough. For this reason, the *Overall* score weights the views as 0*.*25 Mind + 0*.*25 Act + 0*.*50 Mind2Act,

so that Mind2Act counts as much as the two single views together. The Overall SR is the plain fraction

of successful episodes. A Mind2Act task is scored as a whole. Which side failed is assigned by the

episode-level diagnosis (Section 6). Partial-credit rules are task-specific, so scores are comparable across

systems on one task. For success rates we report 95% Wilson score intervals over episodes, which capture

sampling over the fixed instance lists rather than variation between tasks or repeated runs. As a descriptive

reference for composition, we also compare a system’s Mind2Act success rate with the product of its Mind

and Act success rates, the value expected if a Mind2Act workflow required one independent success of each

kind. The task score is defined in Appendix B.3, and per-task success predicates are listed in Appendix F.2.

### 4.4 Evaluation Integrity

Because an agent can declare that it has finished and a policy can repeat an action until something

happens, the evaluator has to judge outcomes. Completion is therefore assessed using *environment-side*

Research preprint

*predicates*. Commands and success declarations receive credit only when the required physical conditions

are met. Repeating an action earns credit only when it satisfies a new requirement. Task rules distinguish

irreversible failures, unscored actions, and valid exploration. For example, in DR4, a ball leaving its circle

causes failure even if it later rolls back. In F2, submitting an incomplete layout does not consume an

attempt. In M2, revealing a mismatched pair is valid exploration. Any action sequence that satisfies the

task rules is valid. A run is classified as a valid failure only when its record is sufficient to evaluate the final

success conditions. Unavailable observations and infrastructure interruptions are recorded separately.

## 5 Benchmark Results

Building on the protocol in Section 4, we evaluate nine systems that span the two main routes to embodied

manipulation: multimodal agents that act through tools and end-to-end policies trained on demonstrations.

Section 5.1 describes the systems and the evaluation procedure. Section 5.2 analyzes how well they reason,

act and compose the two, where and why they fall short across views, conditions and application domains,

and what the evaluation costs in time and money. Section 5.3 summarizes which system suits which task.

### 5.1 Experimental Setup

#### 5.1.1 Systems

We evaluate two system families, each ranked on its own leaderboard. *Agents* are multimodal language

models that select motion tools from camera images and robot state, without any training on Mind2Act

World. We evaluate GPT-6 Astra \[70\], DeepSeek-V4.1-Flash \[71\] and Gemini-4-Argon \[72\]. *End-to-end*

*policies* map observations and the instruction to robot actions after fine-tuning on the shared demonstrations.

We evaluate the VLAs KinRT \[73\], *𝜋*0*.*5 \[20\], G0.5 \[22\] and X-VLA \[74\], and the WAMs InternW0 \[76\]

and FastWAM \[75\]. Appendix C lists the evaluated systems.

#### 5.1.2 Training and Adaptation

We fine-tune each end-to-end policy from its public checkpoint on the shared collection of 4,500

demonstrations, fifty per task and difficulty level (Section 3.4.2), with the initialization, global batch

size, and training steps of each system detailed in Appendix C. In contrast, we use the agents directly

as provided through their APIs, without fine-tuning.

#### 5.1.3 Inference and Evaluation Instances

All evaluations run at 120 Hz physics and 30 Hz control/RGB observations, with simulation paused

during inference so that task deadlines are measured in simulation time and inference cost in wall-clock

time. Across the 180 configurations (30 tasks × 3 levels × 2 settings), the nine evaluated systems

account for 56,700 scored episodes.

At the start of an episode, each system receives the English task instruction, selected camera views,

and declared robot state. End-to-end policies generate action chunks that are converted to robot targets

at 30 Hz, whereas agents issue pose-level motion-tool requests and may retrieve earlier observations

from the same episode. For each task and difficulty level, we fix a shared list of 50 instances and

evaluate them in both *Clean* and *Random* settings (Table 3). End-to-end policies run on all 100 resulting

episodes per task and level (9,000 episodes per policy), while agents run on a shared subset of 5 *Clean*

and 5 *Random* episodes (900 episodes per agent).

*Random* instances preserve the underlying task instance while adding table clutter, one of 23 table materials,

and one of six light types (with RGB channels scaled in \[0*,* 2\] and intensity in \[0*.*8*,* 1*.*2\]). The range

is deliberately wide, so *Random* serves as an appearance stress test. End-to-end policies are allotted a

Research preprint

simulation-time horizon of 1*.*2× the 90th percentile of demonstration durations, shared across *Clean*

and *Random*, with a 2-hour wall-clock safety limit. Agents receive 4× this physics budget, up to 150

decisions per episode, and a 6-hour wall-clock safety limit. All three agents are evaluated at medium

reasoning effort. Appendix B details the remaining run settings.

**Table 3. Evaluation episodes per system.** Every system runs the same 180 configurations: thirty tasks at three

difficulty levels, each in a *Clean* and a *Random* scene setting. An end-to-end policy runs ten times as many

episodes per configuration as an agent. Counts are per system. The primary result combines the *Clean* and *Random*

configurations of each task and difficulty with equal weight.

## Allocation Agent

## End-to-end policy

Tasks / difficulty levels / scene settings 30 / 3 / 2 30 / 3 / 2

**Configurations**

Episodes per configuration

Clean + Random episodes per task and difficulty

Episodes per task, across three difficulties

Episodes per view, ten tasks 3,000

Clean episodes across the full suite (90 configurations) 4,500

Random episodes across the full suite (90 configurations) 4,500

**Total episodes across the full suite** **9,000**

#### 5.1.4 Metrics and Statistical Reporting

Following Section 4.3, we report the final success rate (SR) and partial-progress task score (0–100),

aggregated across difficulty levels and averaged equally over *Clean* and *Random* settings. Alongside

point estimates, we provide 95% Wilson score intervals in Appendix D.

### 5.2 Main Results and Analysis

A failure can come from forgetting task state, failing to execute, or failing to connect the two. We first ask

how well current systems reason, act and compose the two, taken as a whole (¡ **OVERALL**). We then look

at the two capabilities apart before putting them together. j **MIND** asks whether a system can remember

what it has seen. § **ACT** asks whether it can act precisely and on time. M **MIND2ACT** asks whether the two

still work together inside one workflow. ¶ **APPEARANCE** changes how the scene looks, and ó **DIFFICULTY**

makes the task harder. The last two look beyond the simulator. 7 **LATENCY & COST** asks whether a system

would keep up in real time, and what the evaluation costs.  **REAL WORLD** reads the results by application

domain and asks how far each is from deployment. Table 5 lists the success rate of every system on each

task, grouped by application domain, and Appendix E.2 gives the full episode counts.

¡ **OVERALL** *How well do current systems reason, act and compose the two?*

**Current systems can perform single skills but rarely combine them.** Table 4 ranks agents and end-

to-end policies on separate leaderboards because the two families are evaluated under different settings

(Section 5.1). On both leaderboards, the leading systems succeed in only a minority of episodes, with

34.6% for GPT-6 Astra among the agents and 8.7% for InternW0 among the end-to-end policies. The

remaining seven systems stay between 2.9% and 7.0%, far below either leader. These low rates are not

explained by the tasks themselves, because under the same evaluator a scripted controller with access

to simulator state completes every task at every level (Section 3.4.1). Nor is the agent harness the only

limit, since the three agents share one harness and GPT-6 Astra still succeeds more than five times as

often as the next agent. The shortfall therefore most likely lies in the models themselves.

This progress is also narrow, as Mind and Act tasks, each of which tests a single capability, supply between

81% and 100% of the successes of every system. Within these tasks, the successes cluster on a few

Research preprint

**Table 4. Mind2Act World leaderboards.** Each cell reports task score (0–100) / success rate (%) for one view.

For each model, the first row pools the three difficulty levels, and *All* is the mean of the *Clean* and *Random*

settings. The Overall score is 0*.*25 **Mind** + 0*.*25 **Act** + 0*.*50 **Mind2Act**, which gives **Mind2Act** as much weight as

the two single views together (Section 4.3). The Overall success rate pools all episodes. Agents and end-to-end

policies are ranked separately; within each leaderboard, the best and second-best *All* values of each column (by

task score) are marked as **Best** and Second Best.

## Model

## Type

## Mind

## All All All

*Clean* *Rand.* *Clean* *Rand.* *Clean* *Rand.*

## Agents under one fixed harness

## Act

**Mind2Act** **Overall**

**All** **53.9/52.7** **40.4/39.0** **13.3/12.0** **30.2/34.6** 55.9/54.7 51.9/50.7 44.6/43.3 36.3/34.7 13.3/12.0 13.3/12.0

Easy 64.7/64.0 65.1/64.0 64.3/64.0 44.9/44.0 47.7/46.0 42.0/42.0 27.3/26.0 27.0/26.0 27.5/26.0 41.0/44.7

Med. 52.1/50.0 63.2/62.0 40.9/38.0 41.0/39.0 45.2/44.0 36.8/34.0 8.5/7.0 7.8/6.0 9.3/8.0 27.5/32.0

Hard 44.9/44.0 39.4/38.0 50.4/50.0 35.5/34.0 40.8/40.0 30.1/28.0 4.2/3.0 5.2/4.0 3.2/2.0 22.2/27.0

**GPT-6 Astra** \[70\] Agent

OpenAI, 2026

## All

12.4/11.0 11.0/9.3 13.8/12.7 11.3/8.7 11.8/9.3 10.9/8.0 0.3/0.0 0.2/0.0 0.4/0.0 6.1/6.6

Easy 25.5/24.0 20.1/18.0 30.9/30.0 15.1/11.0 19.3/16.0 10.9/6.0 0.6/0.0 0.3/0.0 0.9/0.0 10.4/11.7

Med. 7.7/6.0 7.8/6.0 7.6/6.0 10.4/8.0 6.7/4.0 14.2/12.0 0.3/0.0 0.3/0.0 0.3/0.0 4.7/4.7

Hard 3.9/3.0 5.1/4.0 2.8/2.0 8.5/7.0 9.4/8.0 7.6/6.0 0.1/0.0 0.1/0.0 0.1/0.0 3.2/3.3

**DeepSeek-V4.1-Flash** \[71\] Agent

DeepSeek-AI, 2026

## All

5.0/4.3 5.7/5.3 4.2/3.3 12.3/9.7 13.2/10.7 11.4/8.7 0.1/0.0 0.1/0.0 0.1/0.0 4.4/4.7

Easy 12.1/11.0 12.9/12.0 11.2/10.0 12.5/8.0 15.2/10.0 9.7/6.0 0.3/0.0 0.3/0.0 0.2/0.0 6.3/6.3

Med. 2.6/2.0 4.1/4.0 1.1/0.0 11.1/9.0 11.1/10.0 11.2/8.0 0.0/0.0 0.0/0.0 0.1/0.0 3.5/3.7

Hard 0.2/0.0 0.1/0.0 0.3/0.0 13.1/12.0 13.1/12.0 13.1/12.0 0.0/0.0 0.0/0.0 0.0/0.0 3.3/4.0

**Gemini-4-Argon** \[72\] Agent

Google DeepMind, 2026

## End-to-end policies: VLAs and WAMs

## All

5.6/4.4 7.9/6.5 3.4/2.3 17.4/13.6 17.8/14.0 17.0/13.2 4.3/2.9 5.3/3.8 3.3/2.1 7.9/7.0

Easy 11.3/9.8 15.3/13.6 7.3/6.0 24.8/19.0 25.1/19.8 24.4/18.2 8.6/6.7 10.1/8.2 7.2/5.2 13.3/11.8

Med. 4.1/2.7 6.4/4.8 1.9/0.6 14.9/11.1 16.2/12.0 13.5/10.2 2.9/1.6 3.9/2.4 1.9/0.8 6.2/5.1 1.5/0.7 1.9/1.0 1.2/0.4 12.6/10.7 12.1/10.2 13.0/11.2 1.4/0.5 1.8/0.8 1.0/0.2 4.2/4.0

Hard

**KinRT** \[73\] VLA

IIGroup, Tsinghua, 2026

**5.1/3.6**

**All** 4.5/3.5 6.6/5.5 2.3/1.5 15.9/12.0 16.7/12.7 15.0/11.3 6.2/4.5 4.0/2.7 7.6/6.4

Easy 9.2/7.8 13.6/12.0 4.8/3.6 22.9/16.6 24.0/17.6 21.7/15.6 10.6/8.6 12.9/10.8 8.3/6.4 13.3/11.0

Med. 3.2/2.2 4.8/3.6 1.5/0.8 13.7/10.1 15.2/11.2 12.3/9.0 3.6/2.2 4.3/2.6 2.9/1.8 6.0/4.8 1.0/0.5 1.3/0.8 0.6/0.2 11.1/9.3 11.1/9.2 11.1/9.4 1.1/0.1 1.5/0.2 0.7/0.0 3.6/3.3

Hard

π0.5 \[20\] VLA

Physical Intelligence, 2025

## All

2.8/1.9 3.7/2.7 1.9/1.1 16.0/13.4 16.7/14.1 15.3/12.7 3.1/2.3 3.2/2.3 2.9/2.3 6.2/5.9

Easy 6.9/5.6 9.1/7.8 4.6/3.4 25.4/21.9 26.0/22.6 24.8/21.2 7.3/6.2 6.8/5.6 7.8/6.8 11.7/11.2 1.0/0.2 1.4/0.4 0.7/0.0 12.5/9.8 13.4/10.6 11.6/9.0 1.2/0.5 1.8/1.0 0.6/0.0 4.0/3.5

Med.

Hard 0.5/0.0 0.6/0.0 0.5/0.0 10.0/8.6 10.7/9.2 9.4/8.0 0.7/0.2 0.9/0.4 0.4/0.0 3.0/2.9

**G0.5** \[22\] VLA

Galaxea Team, 2026

**21.9/19.6**

**All** 1.4/1.0 2.1/1.6 0.7/0.5 23.2/21.1 20.6/18.2 0.7/0.2 0.9/0.3 0.5/0.1 6.2/7.0

Easy 3.3/2.8 5.0/4.4 1.5/1.2 28.2/24.7 29.8/26.6 26.6/22.8 1.5/0.6 1.9/0.8 1.2/0.4 8.6/9.4

Med. 0.6/0.2 0.8/0.2 0.5/0.2 14.6/12.6 16.2/14.2 13.1/11.0 0.3/0.0 0.4/0.0 0.2/0.0 4.0/4.3

Hard 0.4/0.1 0.5/0.2 0.2/0.0 22.9/21.6 23.6/22.4 22.1/20.8 0.3/0.0 0.4/0.0 0.2/0.0 5.9/7.2

**X-VLA** \[74\] VLA

Zheng et al., 2025

**6.1/5.4** **8.7/8.7**

**All** 6.0/5.2 6.2/5.5 20.3/17.6 20.9/18.2 19.8/17.0 4.1/3.0 4.9/3.7 3.4/2.3

Easy 14.4/13.5 13.5/12.4 15.4/14.6 24.6/20.6 25.0/21.0 24.3/20.2 9.4/8.0 10.9/9.6 7.9/6.4 14.5/14.0 3.0/2.1 3.4/2.4 2.6/1.8 22.1/19.5 21.8/19.2 22.3/19.8 1.8/0.8 2.4/1.2 1.3/0.4 7.2/7.5

Med.

Hard 1.0/0.5 1.2/0.8 0.7/0.2 14.3/12.7 15.9/14.4 12.7/11.0 1.2/0.3 1.3/0.4 1.0/0.2 4.4/4.5

**InternW0** \[76\] WAM

Cai et al., 2026

## All

1.2/0.9 2.0/1.5 0.4/0.3 9.3/7.4 13.3/10.7 5.4/4.1 0.9/0.5 1.3/0.9 0.4/0.1 3.1/2.9 3.0/2.5 4.9/4.2 1.0/0.8 11.2/7.9 14.4/10.2 7.9/5.6 2.1/1.6 3.4/2.8 0.8/0.4 4.6/4.0

Easy

**FastWAM** \[75\] WAM

Med. 0.4/0.2 0.7/0.4 0.1/0.0 10.4/8.7 13.3/11.0 7.6/6.4 0.2/0.0 0.2/0.0 0.2/0.0 2.8/3.0

Hard 0.2/0.0 0.3/0.0 0.2/0.0 6.4/5.6 12.2/11.0 0.7/0.2 0.2/0.0 0.3/0.0 0.2/0.0 1.8/1.9

Yuan et al., 2026

practiced motions. Gate passage (DR3) is the clearest case, as this single timed task supplies between

36% and 41% of all successes of KinRT, *𝜋*0*.*5 and X-VLA and about 70% of those of FastWAM. At

the other extreme, eight of the thirty tasks (M1, DR4, PR5, PR6, CP03, CP04, CP07 and CP09) are

completed by no system in any of the 56,700 episodes.

The overall ranking hides this, because a system can lead it on single skills alone. For example, InternW0

leads the end-to-end leaderboard because of its Mind and Act results, yet its Mind2Act success rate (3.0%)

is below that of *𝜋*0*.*5 (3.6%). The per-view results show that the two families fail in different ways, as

the strongest agent retains task state but struggles to sustain contact, whereas the end-to-end policies

execute practiced motions but retain little task state. Both families break down once the two capabilities

must work together in one workflow. The VLAs also lose much of their memory when the scene looks

different, and Mind2Act workflows collapse most steeply as the difficulty rises.

j **MIND** *Can it remember what it has seen?*

**Agents can remember what they have seen and end-to-end policies seldom can, but no system reliably**

**keeps track of objects that are moved.** The Mind view asks a system to decide what to do from earlier

observations, such as an item seen before, a rule learned from feedback, a layout, or the order of earlier

Research preprint

**Table 5. Final success rate (%) on every task, grouped by application domain.** Each block lists the tasks of one

domain of Table 2 and closes with the domain mean, the mean of its task rates. In each block, the first three columns

are the agents and the other six the end-to-end policies; task IDs are colored by view (**Mind**, **Act**, **Mind2Act**) and

named in Table 20. Each cell pools the *Clean* and *Random* settings and the three difficulty levels: 30 episodes per

task for an agent and 300 for an end-to-end policy. Shading, in the view’s color, deepens with the success rate, and a

gray 0 marks a task that the system never completes. M1, DR4, PR5, PR6, CP03, CP04, CP07 and CP09 have no

success in any of the 56,700 episodes. Appendix Table 13 gives task scores and the two settings separately.

## ID

## ID

» **Home & Food Service** ï **Manufacturing & Logistics**

**P1** **E1** 43 0 0 0.7 1.0 0 0 0.7 0.3 6.7 6.7 1.0 1.0

**P2** **M1** 0 0 0 15 14 2.0 0 1.3 0 **DR1**

**S1** 23 0 0 0 0 0 0.3 0.7 0 6.7 2.0

**PR4** **DR3** 0 0 0 18 10 17 64 6.3 0

**CP01** **DR4** 60 0 0 8.0 8.7 8.0 1.3 1.7 4.3 *Mean*

**CP02** **46.0** **10.7** **9.3** **20.9** **18.6** **15.2** **15.2** **19.2** **12.8** 17 0 0 0.3 0.7 0 0 0.3 0

**CP03** ó **Assembly & Physical Reasoning**

**CP04** 0 0 0 0 0 0 0 0 0

*Mean* **17.9** 0 0 **5.2** **4.3** **3.4** **8.2** **1.4**

{ **Instruments & Tool Use** **CP08** 2.7 6.0 *Mean* **4.4** **0.9** **2.0** 63 20 6.7 0.7 0 0 1.0 0.3 0.3

**F1** 6.7 3.0 5.7 8.3 5.0 9.3 4.0 s **Companion & Edutainment**

**DR2** 90 6.7 3.3 1.0 0 37 13 32 0

**PR1** **F2** 100 40 40 19 16 3.0 43 40 10 3.3 5.7 3.7 0.7

**PR2** **M2** 43 6.7 13 0.3 1.0 1.7 0.7 2.7 0.3 7.3 2.0 6.7 4.0 3.3

**PR3** **S2** 0 0 0 0 1.0 0 0 0 0 4.7 7.3 1.7

**PR5** **CP05** 0 0 0 0 0 0 0 0 0

**CP06** **CP10** 10 0 0 17 21 12 0.7 16 0.3 1.3 0.3 2.7 0.7 0.7 *Mean*

**CP09** **53.3** **10.7** **4.7** **3.8** **2.7** **2.4** **0.8** **8.5** **0.8** 0 0 0 0 0 0 0 0 0

*Mean* **42.6** **10.0** **7.8** **4.6** **5.0** **6.9** **7.0** **11.1** **1.7**

### 0.6 PR6 CP07

### 4.0 E2

operations. On this view, GPT-6 Astra leads by its widest margin and succeeds in 52.7% of Mind episodes

(Table 4). By comparison, the other two agents reach only 11.0% and 4.3%, and the end-to-end policies

stay between 0.9% and 5.4%. Even these few successes of the end-to-end policies come mostly at *Easy*,

where there is least to remember, so these policies retain little task state of any kind.

However, GPT-6 Astra does not remember equally well on every Mind task. It solves hidden-hazard

navigation (S2) in every episode and card matching (M2) in 93%, and it also does well on button mapping

(F1, 77%) and repeated-item recognition (E1, 73%). In all four tasks, what the agent remembers stays

fixed once seen, and the agent uses it through button presses or simple placements. In contrast, the agent

completes no episode of workpiece tracking (M1) or steamer-stack restoration (P2), and M1 remains

unsolved by every system. Unlike the other four, these two tasks move the objects that the agent must

remember. In M1 the covers are swapped while they hide the workpiece, and in P2 the baskets are unstacked

and must be restacked in their original order. As a result, the agent must keep identities, positions and

orders up to date while the robot itself lifts and moves the objects. Retrieving its earlier observations does

not help here, because a stored image no longer shows where a swapped cover or a moved basket now is.

P2 is also the only Mind task on which the end-to-end policies outperform all three agents, as four of the six

policies complete some episodes and KinRT and *𝜋*0*.*5 reach 15% and 14%. Because these policies retain

little task state on the other Mind tasks, their P2 successes more likely come from practiced handling of the

baskets than from memory. This also suggests that handling, and not memory alone, limits the agent on P2.

§ **ACT** *Can it execute precisely and on time?*

**End-to-end policies act on time and the strongest agent also acts precisely, but neither family sustains**

**control through contact.** The Act view isolates physical execution, since each task states what to do

and success depends on doing it precisely and on time. Every end-to-end policy performs best on this

view, where the four VLAs reach 12.0 to 19.6% (Table 4), but GPT-6 Astra still leads at 39.0%. For the

Research preprint

VLAs, timing is much easier than precision, as on average they succeed in 22 to 28% of the episodes

on the four dynamic tasks but in only 4 to 18% on the six precision tasks.

GPT-6 Astra succeeds where the target can be read from the scene and reached in a few deliberate moves.

It completes every resistance-adjustment episode (PR1) and 77 to 90% of the episodes on the three timed

tasks DR1 to DR3, and it also reaches 43% on voltage setting (PR2), on which no end-to-end policy

exceeds 3%. The end-to-end policies, by contrast, succeed where one practiced motion fits the task. On

gate passage (DR3), KinRT, *𝜋*0*.*5 and X-VLA succeed in 76 to 79% of episodes, close to the agent’s 80%,

and X-VLA folds the cloth (PR4) in 64% of episodes, where the agent never succeeds.

Both kinds of success break down once a task requires sustained control, meaning that the robot must keep

adjusting while it stays in contact with an object. Tasks such as DR4, PR3 and PR6 demand such control,

because every small slip changes the state that the next motion must respond to. GPT-6 Astra completes

none of the five tasks of this kind (DR4, PR3, PR4, PR5 and PR6), and its profile card shows that the

failures occur during the contact itself (Appendix E.4). All 30 of its DR4 episodes are lost while the tray

is lifted, and 21 of its 30 PR6 episodes end with dominoes knocked over during placement. Apart from

PR4, which one practiced fold can cover, the end-to-end policies fare no better, and no system completes

DR4, PR5 or PR6 in any of the 56,700 episodes. These failures point to missing correction during contact

rather than to a misunderstanding of the task. Both families execute open-loop between observations, as

the agent’s motion tools turn each target into a complete planned trajectory and each end-to-end policy

executes a fixed number of actions from each chunk before predicting again (Appendix B). A ball that

starts to roll or a domino that starts to tip therefore goes uncorrected until the next observation.

## (a) Success rate by view

*95% intervals*

Mind Act Mind2Act

9.7

8.7

4.3

5.4

4.4

3.6

3.5

2.9

2.3

1.9

1.0

0.0

0.0

0.2

*𝜋*0*.*5

GPT-6

DeepSeek

Gemini

KinRT

G0.5

X-VLA

InternW0

![Fig. 8](assets/mind2act-world-a-diagnostic-benchmark-for-embodied-mind-physical-action-and-mind-b3b03c50/figure-08.png)

## (b) Random vs. Clean successes

100%

50%

7.4

3.0

0.9

0.5

0%

*𝜋*0*.*5

FastWAM

KinRT

G0.5

X-VLA

InternW0

FastWAM

*Random successes as a share of Clean successes*

**Fig. 8. Success rates by view, and Random versus Clean successes. (a) Success rate by view.** Final success rate

policies, the ratio of successful *Random* episodes to successful *Clean* episodes on the same instances.

on **Mind**, **Act** and **Mind2Act**, with 95% Wilson intervals. **(b) Random vs. Clean successes.** For the six end-to-end

M **MIND2ACT** *Do reasoning and execution work together?*

**Mind2Act workflows mostly end at their first steps, before reasoning and execution ever have to work**

**together.** The Mind2Act view chains dependent operations into one workflow, in which remembered

information guides each action and each physical outcome decides what comes next. Table 4 and Fig. 8a

show that every system succeeds less often on this view than on Act. GPT-6 Astra drops from 52.7%

on Mind and 39.0% on Act to 12.0% on Mind2Act, while the other two agents complete no Mind2Act

episode. The end-to-end policies reach only 0.2 to 3.6%, close to their Mind rates and far below their

Act rates. For example, X-VLA, the strongest VLA on Act, drops from 19.6% to 0.2%. This shows that

strength on a single view does not carry over to workflows that need both, and that for the end-to-end

policies the missing memory, rather than execution, sets the limit.

The few Mind2Act successes come from workflows that a system can finish with steps it already performs

on the single views. GPT-6 Astra succeeds reliably only on conveyor meal assembly (CP01), in 60%

of its episodes, and the picks in CP01 resemble the conveyor pickup of DR1, on which it succeeds in

77%. CP01 alone supplies 18 of its 36 Mind2Act successes, whereas the agent completes no episode of

CP03, CP04, CP07, CP09 or CP10. The end-to-end policies, by contrast, succeed mostly at *Easy*, where

Research preprint

a single order or item turns the workflow into little more than an Act task. For KinRT, *𝜋*0*.*5 and G0.5,

produce weighing (CP06) and CP01 supply 81 to 88% of all Mind2Act successes, and *𝜋*0*.*5 succeeds

in 8.6% of its Mind2Act episodes at *Easy* but in only 0.1% at *Hard*. These successes therefore reflect

practiced steps rather than reasoning and execution working together.

Partial scores further indicate that most Mind2Act episodes fail early rather than near completion. For

every system, the Mind2Act score exceeds the success rate by at most 1.5 points, and on CP07 and CP09

no system reaches even the first scored stage. For example, G0.5 never grasps a piece in 202 of its 300

CP07 episodes (Appendix E.4). Errors in the composition itself appear only when an episode gets that far,

as when InternW0 switches on the heat before all ingredients are in the pot in 271 of its 300 CP04 episodes.

This suggests that Mind2Act failures are driven less by the coordination of reasoning and execution than

by single steps that reasoning or execution gets wrong. Reliable composition therefore first requires each

capability to hold up at every step of a workflow, which no current system achieves.

¶ **APPEARANCE** *Does it hold up when the scene looks different?*

**A change of appearance leaves the strongest agent’s memory largely intact, whereas the VLAs lose**

**most of theirs.** The *Clean* and *Random* settings use the same task instances, and *Random* only adds clutter

and changes the table materials and the lighting, so comparing the two shows how much a change of

appearance alone affects each system. Because all demonstrations were recorded in *Clean* scenes, *Random*

scenes also look different from what the end-to-end policies saw in training. In overall score the change

matters little, since no system gains or loses more than about three points (Appendix Table 11).

The four fine-tuned VLAs, however, keep most of their Act successes and lose most of their Mind

successes. They still complete 86 to 94% as many Act episodes in *Random* scenes as in *Clean* scenes, but

only 28 to 41% as many Mind episodes (Fig. 8b). Their Mind successes fall from 97 to 35 for KinRT,

from 82 to 23 for *𝜋*0*.*5, from 41 to 17 for G0.5 and from 24 to 7 for X-VLA. An Act task shows its

target in the current image, so the policy can still find it among new clutter and lighting. A Mind task

instead requires the policy to decide from earlier observations, and in *Random* scenes those observations

look unlike the demonstrations it was trained on. The VLAs therefore seem to remember how a scene

looked in training rather than what it contained.

GPT-6 Astra behaves the other way round, as its Mind success rate only moves from 54.7% to 50.7%

and its Mind2Act rate stays at 12.0%. It appears to remember what the scene contains, such as which

items it has seen and where they are, and new textures, lighting and clutter do not change that. Its Act

successes drop more, from 65 to 52 of 150, so for the agent a new appearance hurts execution more

than memory. The two world-action models differ from each other, as InternW0 completes 83 Mind

episodes in *Random* against 78 in *Clean* and keeps 93% of its Act successes, whereas FastWAM falls

from 198 to 67 successes overall. For the world-action models, coping with a new appearance therefore

depends on the individual model rather than on the model type.

ó **DIFFICULTY** *Does it hold up when the task gets harder?*

**Harder levels hurt most where they add dependent operations, so Mind2Act workflows collapse**

**while timed Act tasks barely change.** Each harder level keeps the goal of a task and raises the demand

its view is built around (Section 3.3), so Mind tasks give more earlier observations to decide from, Act

tasks require more precise or timely execution, and Mind2Act tasks chain more dependent operations.

Under these heavier demands every system succeeds less often, but four of the six end-to-end policies lose

far more than the strongest agent. Over all tasks, GPT-6 Astra keeps 60% of its success rate from *Easy* to

*Hard*, falling from 44.7% to 27.0%, whereas KinRT, *𝜋*0*.*5, G0.5 and InternW0 keep only 26 to 34%.

This loss is not spread evenly across the views but concentrates where a harder level adds dependent

operations. GPT-6 Astra falls from 64% to 44% on Mind and from 44% to 34% on Act, but from 26% to

3% on Mind2Act. This order follows the average length of the demonstrations, which is 23.9 seconds

on Act, 58.5 seconds on Mind and 99.6 seconds on Mind2Act (Section 3.4.2). Longer tasks contain

more operations that can fail, and each harder Mind2Act level adds more orders, shapes or balls, so a

Research preprint

**Table 6. Evaluation time and cost per system.** Time per call is the mean duration of one API request of an agent

or one action prediction of an end-to-end policy, run locally on one GPU; episode time is the mean wall-clock

time of an episode, over all tasks and by view. API cost is the mean cost of an agent episode at the providers’

list prices and the cost per successful episode.

## Model Type Time

## Episode time (min) API cost (USD)

**Mind** **Act** **Mind2Act**

*/ call* *All* */ episode* */ success*

**Agents under one fixed harness (900 episodes each)**

**GPT-6 Astra** Agent 11.0 s 22.2 19.1 16.8 30.7 25.13 72.7

**DeepSeek-V4.1-Flash** Agent 35.6 s 96.1 91.9 93.0 103.2 1.24 18.9

**Gemini-4-Argon** Agent 27.8 s 18.0 15.2 15.8 22.9 1.12 24.0

**End-to-end policies: VLAs and WAMs (9,000 episodes each)**

**KinRT** VLA 110.9 ms 4.8 3.5 3.3 7.5 – –

π0.5 VLA 77.1 ms 8.6 5.7 6.5 13.5 – –

**G0.5** VLA 170.3 ms 6.7 7.5 4.6 8.0 – –

**X-VLA** VLA 153.0 ms 16.5 16.0 6.5 27.2 – –

**InternW0** WAM 488.1 ms 19.2 17.6 7.4 32.5 – –

**FastWAM** WAM 262.1 ms 12.4 10.9 4.5 21.9 – –

workflow fails as soon as one added operation fails. The end-to-end policies follow the same pattern,

with Act holding up best. For example, InternW0 falls from 13.5% to 0.5% on Mind and from 8.0% to

0.3% on Mind2Act but still reaches 12.7% on Act at *Hard*. Robustness to appearance does not protect

against this loss, as InternW0’s Mind rate and GPT-6 Astra’s Mind2Act rate barely change between

*Clean* and *Random* but fall to 0.5% and 3% at *Hard*.

The timed Act tasks behave differently, because their harder levels mainly shorten the time in which the

physical effect must happen. In DR2 the time allowed to press a lit button drops from 4.0 to 2.6 seconds,

yet G0.5 still succeeds in 37, 39 and 34 of 100 episodes at the three levels. DR3 behaves the same way, as

the gates stay open for less time while *𝜋*0*.*5 succeeds in 76, 81 and 79 (Appendix Table 14). A policy with

a practiced motion can simply perform it faster, and less time adds no operation that could go wrong. On

the precision tasks, success can even depend on the fold a level asks for more than on its difficulty. X-VLA

folds the cloth (PR4) in 97 *Easy*, 1 *Medium* and 94 *Hard* episodes of 100, so its learned motion seems to

suit the rectangle and hexagon folds but not the diagonal fold of *Medium*. Harder levels therefore hurt

most when they add dependent operations and much less when they mainly shorten the time.

7 **LATENCY & COST** *Would it keep up in real time, and what does each success cost?*

**Agent episodes take longer and cost more as the workflow grows, while end-to-end policies respond**

**within a fraction of a second.** Simulation pauses while a model computes, so a timed task measures

whether the right action is chosen and executed, not whether it is chosen in time. The pause hides a

speed gap of one to nearly three orders of magnitude. As shown in Table 6, an agent call takes 11.0 to

35.6 s, whereas an end-to-end policy takes 77.1 to 488.1 ms, and model requests fill 67 to 86% of an

agent episode’s wall-clock time, against 2 to 29% for the end-to-end policies.

For an agent, this time goes to deliberation and grows with how much a task leaves to be decided. GPT-6

Astra spends 16.8 minutes on an Act episode and 19.1 on a Mind episode, but 30.7 on a Mind2Act

episode, where each physical outcome changes the next decision and its calls take longest (13.0 s against

9.2 s on Act), yet it completes only 12.0% of these workflows. A longer run does not by itself bring

more success, as DeepSeek-V4.1-Flash is the slowest agent (96.1 minutes per episode) but completes

only 6.6% of its episodes, against 34.6% for GPT-6 Astra. GPT-6 Astra, in turn, costs about twenty

times as much per episode as the other two agents (USD 25.13 against USD 1.12 to 1.24 at list price),

but because it succeeds far more often, its cost per success (USD 72.7) is only about four times that

of DeepSeek-V4.1-Flash (USD 18.9).

End-to-end policies are much faster, and X-VLA, for example, predicts in 153 ms, about seventy times

faster than a GPT-6 Astra call. It finishes an Act episode in 6.5 rather than 16.8 minutes and reaches

19.6% on Act, the highest among end-to-end policies and half the agent’s 39.0%. Speed also varies

among the end-to-end policies, as InternW0 succeeds slightly more often than KinRT (8.7% against

Research preprint

7.0%) but needs 19.2 rather than 4.8 minutes per episode. The agent’s lead on timed tasks depends

on the paused clock, because many of GPT-6 Astra’s Act successes come from conveyor pickup (DR1,

77%) and light-cued response (DR2, 90%), while its mean request time on Act tasks (9.2 s) is more

than three times the 2.6 s response window of the *Hard* light-cued task. In a real setting, the conveyor

would keep moving and the light keep changing during that time.

 **REAL WORLD** *How far is each application domain from deployment?*

**Domains built on pressing and placing reach at best about half of episodes, and kitchens and**

**assembly remain far from deployment.** Each task is built from a need in one of five application domains

(Table 2), so the per-task results can also be read by domain (*Mean* rows of Table 5). GPT-6 Astra

succeeds in 53.3% of the companion and edutainment episodes and in 46.0% and 42.6% of those in

manufacturing and logistics and in instrument and tool use, whose tasks mostly come down to pressing

buttons, setting a slider or placing an item. It falls to 17.9% in home and food service and to 4.4% in

assembly, where at least half of the tasks are Mind2Act workflows.

The end-to-end policies rank the domains differently, as they do best in manufacturing and logistics (KinRT

20.9%), where conveyor pickup and gate passage repeat one practiced motion, and stay below 12% in every

other domain. Four of the five domains each hold two tasks that no system completes, namely kitchen

loading and cooking (CP03, CP04), workpiece tracking and tray carrying (M1, DR4), oriented stamping

and whiteboard restoration (PR5, CP09), and the domino chain and bridge building (PR6, CP07).

The best domain value, 53.3%, still means failing about every second attempt, so no domain is yet close

to deployment even in simulation. Agents come closest in edutainment and manufacturing, end-to-end

policies come closest in repetitive factory motions, and neither comes close in kitchens or assembly.

### 5.3 Which System Suits Which Task

The leaderboards and the analysis of Section 5.2 show how the systems rank and where each of

them succeeds and fails. Together they show that agents and end-to-end policies currently handle

different kinds of task demand.

**Agents for reasoning-heavy steps.** A strong agent is suited to the steps of a task that turn on what was

seen before and on what to do next. GPT-6 Astra remembers and reasons well (52.7% on Mind), keeps

that memory when the scene changes, and solves tasks whose target can be read and reached in a few

deliberate moves. Its limits lie in contact and timing. It completes none of the five contact-rich tasks,

and its timed successes are measured with a simulator that waits for it. The other two agents use the

same tools yet differ widely on Mind, so this profile is specific to the model.

**End-to-end policies for execution-heavy steps.** End-to-end policies are suited to steps that one practiced

motion can cover. The four evaluated VLAs retain 86–94% of their Act successes under scene randomization,

and each has its own strength: G0.5 on timed reactions, X-VLA on resistance adjustment and cloth folding,

and KinRT and *𝜋*0*.*5 on memory, where the VLAs show little. They retain almost no task state, so any

step that depends on earlier information is better left to another system.

**World-action models differ widely.** InternW0 is the only end-to-end policy whose memory survives

scene changes, and it nearly matches the agent on the blueprint task. It still follows its learned sequence

without checking preconditions, as in cooking. FastWAM drops in both views under scene randomization,

so this advantage is not inherent to world-action models.

Some demands are met by no system yet. No evaluated system succeeds on M1, and GPT-6 Astra

completes no episode of P2. No system sustains contact under force (DR4, PR5 and PR6 are never

completed), and none completes Mind2Act workflows reliably. GPT-6 Astra reaches 12.0% on Mind2Act,

and no end-to-end policy exceeds 3.6%. Neither family yet covers both reasoning and execution.

Research preprint

## (a) Three-layer diagnosis

## (b) Beyond the success rate

*every failed episode (8,343 of 9,000)*

*failed episodes by where they stop*

i **Episode records**

whiteboard drawing success **0 of 300**

**CP09**

scorer, simulator events, video, actions

297 of 300 never take the board off its stand

**L1 Rules**

## about a third settled

scorer and simulator events

bridge construction success **0 of 300**

**CP07**

the rest to the judge

**L2 LLM judge**

video and actions; cannot overturn L1

265 of 300 stop at the grasp

**L3 Human check**

linear resistor success **8 of 300**

**PR1**

uncertain cases

255 of 292 stop at coarse adjustment

Perceive Reason Close **Execute**

grasp fails (CP07, 265/300)

## (c) Across all failures

*8,283 of 8,343 failed episodes*

first step failure code cases

**Perceive** M-PERCEIVE

905 (11%)

1,812

M-MEMORY

M-PLAN

M-RULE

M-SPATIAL

## Reason

3,460 (41%)

1,400

A-GRASP 1,121

A-PRECISION

A-COLLISION

## Execute

3,112 (37%)

C-PREREQ

C-NO-UPDATE

## Close

806 (10%)

![Fig. 9](assets/mind2act-world-a-diagnostic-benchmark-for-embodied-mind-physical-action-and-mind-b3b03c50/figure-09.png)

**Fig. 9. Failure diagnosis on an example profile card.** An illustrative example, the same as in Fig. 10 and on the

project website; the measured cards of three representative systems are in Appendix E.4. **(a) Three-layer diagnosis.**

The workflow as a funnel: in this example, the rule layer settles about a third of the failed episodes, and the rest

pass to the LLM judge and, where it is uncertain, to the human check. **(b) Beyond the success rate.** The example

end-to-end policy rarely completes these three tasks, and most of its failures on each task occur at a single early step.

**(c) Across all failures.** The card follows the failed episodes from the step at which each first breaks to its failure code.

## 6 Diagnostic Analysis

Success rates measure task completion, and task scores measure partial progress. But they cannot identify

where or why a system fails within an episode, which is what model developers need to know. In

this section, we examine where tasks fail, which errors recur across systems, and how these findings

inform improvement priorities. Episode-level diagnosis and model profile cards (Section 6.1) connect

failure patterns to task progress, budget use, and stopping decisions (Section 6.2), and the failure codes

point to directions for improvement (Section 6.3). Inference latency, runtime and API cost are analyzed

alongside success rates in Section 5.2.

### 6.1 Diagnosis Harness and Model Profile Cards

**Diagnosis harness design.** We classify failures by the first unrecoverable error identified in the episode,

using 21 failure codes (Appendix E.1). Mind errors concern perception and task reasoning, Act errors

concern physical execution, and composition errors concern using physical outcomes to guide subsequent

actions. Three episode-level codes capture timeouts, stalls, and cases with insufficient evidence. The label

follows the observed error, regardless of the task’s view. A Mind failure involves an error in perception or

task reasoning. Examples include selecting the wrong object based on a misremembered order (M-MEMORY)

and incorrectly predicting how the scene will change (M-PREDICT). An Act failure occurs when the system

selects an appropriate action but executes it incorrectly. Examples include losing a grasp (A-GRASP) and

executing the correct action too early or too late (A-TIMING). A composition failure occurs when the system

proceeds without verifying a required outcome or fails to update its next action based on feedback. For

example, the system may continue pressing the same button after the light cue changes (C-NO-UPDATE).

The harness combines three layers of review as in Fig. 9a. First, deterministic rules use scorer outputs

and simulator events to isolate the failure or bound the step at which it occurred. For cases left open by

rules, an LLM judge inspects the video and action or tool-call history without overturning rule-based

verdicts, flagging ambiguous cases as uncertain. Finally, human reviewers settle the cases the judge marks

as uncertain. Fig. 9 shows the workflow on an illustrative example, and Appendix E.4 reports the results

of this procedure for every failed episode of three representative systems.

Research preprint

**Model profile cards.** A model profile card summarizes the failure profile of a single system. Fig. 9 walks

through the diagnosis of an illustrative end-to-end policy, and Fig. 10 shows the full card format with

illustrative numbers. The cards of three representative evaluated systems are given in Appendix E.4.

è **Model profile card**

## Results by view

## Where failures break

**7.3%**

**2.6**

**16.6**

**2.6**

**8,343**

failed

success over all

9,000 episodes

Mind

Act

Mind2Act

*success rate (%) per view*

*first unrecoverable step*

## First failures

## Where tasks break

forgot or misremembered

M-MEMORY **1,812**

297 of 300 never lift the board

**CP09**

grasp failed or not held

A-GRASP **1,400**

265 of 300 stop at the first grasp

**CP07**

fine-control error

A-PRECISION **1,121**

236 of 297 forget the order

**P1**

misread an object or reading

M-PERCEIVE

*most frequent failure codes*

*where progress stops, three tasks*

## Capability profile

30 tasks, 12 capabilities

## Rings

Easy, Medium, Hard outward

## Success (%)

## Mind

0 1+ 10+ 30+ 60+

Mind

Act

M2A

*Act carries the successes;*

*Mind and Mind2Act stay pale*

## What could help

## 1 Memory of orders and progress

Memory errors are the largest cause of failure (1,812 episodes), concentrated

in meal orders, workpiece tracking and meal assembly.

Mind: process and integrated memory; Mind2Act: cumulative

**Where.**

progress.

**Data to add.** Demonstrations in which earlier information or progress must

![Fig. 10](assets/mind2act-world-a-diagnostic-benchmark-for-embodied-mind-physical-action-and-mind-b3b03c50/figure-10.png)

*an end-to-end VLA · illustrative example, as on the project website*

## Which side failed

perceive **10.8%**

Mind

reason **41.5%**

execute **37.3%**

Act

**52.7**

**37.6**

close the loop **9.7%**

composition

**9.7%**

episode level **0.7%**

*share of failures (%)*

## Model

## Example VLA

Æ

illustrative example

end-to-end board

behavioural profile

## ENFP

*Goalkeeper (App. E.6)*

## Under pressure

*success rate (%) by difficulty, bars 0–30%*

5.9 Easy

**Mind**

1.7

Medium

0.3

Hard

26.1 Easy

**Act**

14.4

Medium

9.3

Hard

5.8 Easy

**Mind2Act**

1.7

Medium

0.5

Hard

12.6 Easy

**All tasks**

5.9

Medium

3.4

Hard

*from the failure codes and breakpoints above*

## 2 The first physical contact

Building, drawing and slider-setting tasks break at the first grasp, lift or ad-

justment, before any reasoning step is tested.

**Where.** Act: precise execution; Mind2Act: prerequisites, repair and plan-

ning.

**Data to add.** Contact-rich demonstrations of grasping, lifting and millimetre-

**Fig. 10. Overview of the model profile card.** The card reads from top to bottom, as on the project website.

*Results by view* gives the success rate in each view. *Where failures break* and *Which side failed* give the step

at which failed episodes first break down and whether **Mind**, **Act** or their composition failed. *First failures* and

*Where tasks break* give the most frequent failure codes and where typical tasks stop. *Model* gives a four-letter

behavioral profile (Appendix E.6). *Capability profile* and *Under pressure* give the success of each task at Easy,

Medium and Hard, grouped by capability and view, and the success rate by difficulty. *What could help* turns

the codes into directions for improvement. The numbers are an illustrative example; the measured cards of three

representative systems are given in Appendix E.4.

Research preprint

### 6.2 Failure Patterns of the Evaluated Systems

We read the measured cards of G0.5, InternW0 and GPT-6 Astra (Appendix E.4), together with

the run logs of the agents.

**The overall pattern.** Physical execution is the largest diagnosed failure group in all three systems,

accounting for 41.4% of G0.5’s failures, 37.2% of InternW0’s, and 55.3% of GPT-6 Astra’s. GPT-6 Astra’s

failures are particularly concentrated in execution, whereas G0.5 and InternW0 also show substantial

perception and reasoning failures, at 27.7% and 32.8%, respectively; 6–11% of each system’s failures

occur while closing the loop. These proportions refer to the first unrecoverable error identified in

each failed episode. The rule layer alone would overstate Mind-side errors for the end-to-end policies

(Appendix Table 17), because scorer records reveal a misremembered item more readily than video

reveals a motor fault. A card therefore combines the layers.

The dominant execution errors differ across systems. Failed or lost grasps are the most frequent errors

for G0.5 and GPT-6 Astra, with 1,324 and 120 cases, while fine-control errors lead InternW0’s profile

with 1,132 cases. The two end-to-end policies also record 924 and 1,011 memory failures. These profiles

identify distinct priorities: grasp reliability for G0.5 and GPT-6 Astra, fine control for InternW0, and

task-state retention for both end-to-end policies.

**Differences across tasks.** The dominant failure also varies by task, even within the same system. For

G0.5, 202 of 300 bridge-building episodes (CP07) fail to grasp a construction piece (Fig. 13), making

object acquisition the main obstacle to further progress. In light-cued pressing (DR2), however, 90 of 190

failures involve a misread light (M-PERCEIVE) and 88 involve a response that is not updated after the light

changes (C-NO-UPDATE). Only eight concern the press itself or its timing. In incremental meal orders (P1),

memory errors account for 210 of G0.5’s 300 failed episodes and 245 of InternW0’s 298 failed episodes.

**Where progress stops.** No evaluated system completes whiteboard restoration (CP09) or bridge building

(CP07), and failures on such workflows often occur before their reasoning stages are reached. On

CP09, 299 of 300 G0.5 episodes stop before board removal. GPT-6 Astra fails during the lift in all

30 tray-carrying (DR4) episodes (Fig. 15). Zero success on these tasks is therefore consistent with

early physical bottlenecks rather than failures in downstream planning or repair. Most episodes fail in

Mind or Act before closed-loop composition is tested.

**Analysis of budget use.** Under the same decision budget, the agent logs show distinct termination patterns

(Appendix Table 18). Gemini-4-Argon voluntarily stops in 829 of 900 episodes and uses approximately

33 decisions per episode. DeepSeek-V4.1-Flash uses 111.8 decisions on average, voluntarily stops in 385

episodes, and exhausts the decision and physics budgets in 286 and 94 episodes, respectively. GPT-6

Astra averages 79.6 decisions per episode. It voluntarily stops in 460 episodes, and only one of them

succeeds, a gate-passage episode (DR3) whose task was already complete when it stopped. The other

459 account for 77.9% of its 589 failed episodes, and in 264 of them the agent has used no more than

100 of the 150 allowed decisions. Among these 459 stops, the first unrecoverable error is attributed

to execution in 289 cases, perception or reasoning in 127, and composition in 28. The remaining 15

cases fall outside these three capability groups.

These results distinguish resource limits from the errors that prevent task completion. DeepSeek frequently

exhausts its budget. GPT-6 Astra shows a different pattern: many unsuccessful episodes end with

substantial decision budget remaining, and execution errors dominate its voluntary stops, often after its

motion planner rejects the requested poses. For episodes affected by execution errors, additional decisions

are useful only if they enable effective retries or corrective actions (Table 7).

### 6.3 From Failure Codes to Directions

A diagnosis helps a model developer only if it says what to change, and the profiles narrow broad

improvement goals to specific behaviors. Because each failure code names the step and the side of the

Research preprint

loop at which an episode broke, a group of codes points to the capability that most needs to improve. An

evaluation speaks most directly to two levers that a developer can adjust without redesigning the model.

One is the training data of an end-to-end policy. The other is the harness of an agent, that is, the tools and

control loop through which it acts. Table 7 maps the three groups of the profile card, and the breakpoints

shared by all of them, to such directions. The paragraphs below give the evidence behind each.

**Table 7. Directions for improvement by failure group.** Grouped as on the profile card (**Mind**, **Act** and

**Composition**). The directions concern the training data of end-to-end policies and the harness of agents. Evidence

is from the measured cards of Appendix E.4 and the results of Section 5.

Failure group Evidence in this report Direction

**Mind**: M-MEMORY,

M-SPATIAL,

M-RULE

**Task state across stages**: keeping what was seen and recognizing

items under a new appearance. *Data*: varied scenes and longer gaps

between when information is shown and when it is needed

924 misremembered-information

failures of G0.5 and 1,011 of

InternW0; VLAs lose 59–72% of

Mind successes under *Random*

scenes

**Act**: A-GRASP,

A-PRECISION,

A-TIMING

**Grasp, contact and timing**: reliable grasps and fine contact, and

responses within the windows of DR2 and DR3. *Data*:

demonstrations weighted toward these segments, with more variation

in pose, contact and timing. *Harness*: finer motion tools

1,324 grasp failures of G0.5 and

1,132 fine-control failures of

InternW0; 202 of 300 G0.5

episodes on CP07 never grasp a

piece

**Checking and repairing outcomes**: checking a step before the next

one and repairing it when it failed. *Data*: demonstrations that include

failed steps and their repair. *Harness*: the outcome of each step

returned, a check required before moving on, and a retry before

stopping

**Composition**:

C-NO-VERIFY,

C-NO-REPAIR,

C-PREREQ

761 precondition failures of

InternW0, 271 of them on CP04,

which heats the pot before all

ingredients are in; agents that stop

with budget left (Section 6.2)

**All groups**, by **Targeted data for end-to-end policies**: demonstrations that start 299 of 300 G0.5 episodes on CP09

breakpoint end before the board is lifted from the states in which episodes stop and from perturbed states near them, instead of new full-length trajectories

**Mind failures: task state across stages.** Misremembered information is the most frequent **Mind**-side

code of both measured end-to-end policies, with 924 failures of G0.5 and 1,011 of InternW0, and the VLAs

lose 59–72% of their **Mind** successes when the scene is randomized (Section 5.2). These failures point to

maintaining task-relevant identities, order, and progress across operations, and to recognizing an item

under a new appearance. Closing this gap calls for data that stress what the failures expose, with varied

scene appearance and longer gaps between the moment information is shown and the moment it is needed.

**Act failures: grasp, contact and timing.** Failed or lost grasps account for 1,324 failures of G0.5 and

fine-control errors for 1,132 of InternW0. On bridge building (CP07), 202 of 300 G0.5 episodes never

grasp a piece. G0.5’s frequent grasp failures motivate training and control changes that improve contact

acquisition and object retention. InternW0’s fine-control errors motivate closer examination of action

resolution and feedback during manipulation. Responses must also fall within the short windows of timed

tasks such as the light-cued button (DR2) and the cyclic gates (DR3). On DR3, most failures of the two

end-to-end policies come from the withdrawal after delivery rather than from the gate timing. The arm is

still inside the gate corridor when the gate closes, or touches the gate while it closes. Demonstrations

can be weighted toward these segments, with more variation in object pose, contact and timing, instead

of being spread evenly over whole episodes.

**Composition failures: checking and repairing outcomes.** InternW0 has 761 precondition failures, 271

of them on cooking (CP04), where it switches on the heat before all ingredients are in the pot. Each step is

executed, but its outcome is not checked before the next one starts. Such failures call for checking whether

the required physical state has been achieved before proceeding, and repairing a step that failed. The

scripted demonstrations show only steps that succeed, so a policy never sees a failed step followed by

its repair. Recovery demonstrations can begin at frequently observed failures, such as a slipped grasp

or an incomplete placement, and show how to restore progress.

Research preprint

**Breakpoints: targeted data for end-to-end policies.** These diagnoses also guide data collection.

Because an end-to-end policy learns its behavior from demonstrations, the cards show where new data for

it should be built. On whiteboard restoration (CP09), 299 of 300 G0.5 episodes end before the board is

lifted off its stand, so the later stages of the task are never reached. Adding full-length demonstrations

would spend most of their steps on later stages, which the policy almost never reaches. Demonstrations

constructed around the breakpoint instead, starting from the states in which episodes stop and from

perturbed states near them, concentrate the training data where the policy fails.

**Agents: the harness.** For agents, the same codes also point to the harness. GPT-6 Astra breaks

down mostly during execution and often stops after its motion planner rejects the requested poses

(Section 6.2), so finer motion tools and a retry step before stopping come first. Tool feedback should

help distinguish an ineffective request from a completed operation and support an appropriate retry or

alternative action. The harness can also return the outcome of each step and require a check before

the next one, which addresses composition failures. It can also keep a record of earlier failures, so

that an agent recognizes a breakpoint it has met before.

## 7 Limitations and Future Directions

### 7.1 Limitations

**Limited causal attribution.** Each view is a set of tasks, not an intervention on one system. A Mind

task still requires routine manipulation, an Act task still requires the robot to perceive its cue, and the

Mind2Act workflows are longer than the single-view tasks and differ from them in content (Section 5.2).

A low Mind2Act result therefore cannot yet be separated from the effect of a longer horizon or of an

early execution error. The diagnosis harness attributes failures within each episode, where rules settle

22 to 38% of the failures of the three diagnosed systems and the LLM judge, with human review of

uncertain cases, attributes the rest.

**Paused clock and a fixed agent harness.** Simulation pauses during inference, so timed tasks test whether

an action is chosen and timed correctly in simulation time, not in real time (Section 5.2). The agents

also receive an inverse-kinematics and motion-planning service and four times the physics budget of the

end-to-end policies, and they are not trained on the benchmark. All three agents use the same fixed harness,

so the results do not show what a model would achieve with its own tools, controllers or memory. We

therefore rank agents and end-to-end policies on separate leaderboards and treat the lead of the strongest

agent as a result under the paused clock rather than as real-time ability.

**Limited system coverage.** The results cover three agents, four VLAs and two WAMs, and they include

no hybrid or memory-augmented system. This is enough to compare the two families but too few for a

broader analysis, for example of how model size, training data or architecture shapes the results on Mind,

Act and Mind2Act. Each agent is also evaluated on only ten episodes per task and level, so its results by

difficulty level are coarse. Some episodes were run again after infrastructure failures (Appendix B).

**Limited embodiments and settings.** All tasks are tabletop manipulation tasks in simulation on one

bimanual platform with parallel grippers, and each task and level uses one fixed English instruction. Other

embodiments and settings, such as dexterous hands, mobile manipulation, navigation and humanoid

robots, are not yet covered. The *Random* setting changes appearance over a wide range and is not meant

to model a deployment scene. Each capability category contains between one and six tasks, which is

too few to support claims about a single category. How the results in simulation relate to results on

the physical robot has not yet been measured.

### 7.2 Future Directions

We group the planned extensions into four directions that match the panels of Fig. 11, and the leaderboards

will be updated with new systems, tasks and results as these extensions are added.

Research preprint

**In this report:** 30 tasks · 3 views · 180 configurations · event traces · model profile cards

## Coverage and cost

4 **Outcome feedback**

shown 4

same history and goal

6

withheld

reruns × instances

**Fix** state, budget, remaining goal



**Add** longer sequences, new arms

+

**Vary** feedback after grasp or contact



**Repeat** same and new instances

o

Ì **Measure** valid actions, repairs, success

**Report** variation, time, resources

¡

è **Diagnosis: from cards to better models**

 **1 Evaluate**

è **2 Sharper cards**

30 tasks, 3 levels,

Clean and Random

every failed episode

attributed; process score

more models, incl. WAM, hybrid

score and success

o evaluate again on the same instances: did the change help?

¶ **Transfer**

á

á

á

á



á

á

á

task in

other suite

**CP02**

**CP04**

á

á á

workers

matched step conditions

**Pair** Mind2Act tasks with others



**Specify** when to proceed, when done



8 **Compare** traces under equal budgets

*cards are reported here; the loop is planned*

 **3 What helps**

å **4 Improve**

end-to-end →**targeted data**

hybrid →**plan–act handoff**

agent →**experience library**

the model developer

makes the change

we do not train the model

**Fig. 11. Planned work beyond this report. Top: Outcome feedback**, matched runs with and without it; **Coverage**

**and cost**, broader and repeated evaluation with its cost; **Transfer**, the analysis carried to other simulators. **Bottom:**

**Diagnosis**, sharper profile cards for more models and the planned loop from a card to a better model that is

evaluated again. The small drawings are schematic.

**Composition and outcome feedback.** The current views show where a system fails, and the next step is

to show why. On the Mind2Act tasks, an oracle for Mind will supply the task state that would otherwise

have to be remembered or inferred, and an oracle for Act will let a system call scripted skills for the

physical operations. The gain from each oracle shows how much that capability contributes, and the gap

that remains with both oracles shows the cost of composition. Each Mind2Act workflow will also be paired

with the Mind and Act tasks that share its demands, and progress will be reported for each stage as the share

of episodes that pass it among those that reach it, which removes the effect of horizon length. Matched pairs

of runs that start from the same task state and differ only in whether the system receives feedback on a grasp,

a placement or a contact will then measure how much the outcome of an action guides the next decision.

**Broader and fairer comparison.** The leaderboards will cover more systems and settings, so that the

comparison between the two families no longer rests on one fixed setup. The task suite will also grow

beyond tabletop bimanual manipulation to dexterous hands, mobile manipulation, navigation and humanoid

robots, so that the three views can be tested on other embodiments. Human teleoperation and a scripted

expert acting through each interface will give every task a reachable upper bound, and a version of the

protocol that adds inference time to the simulation clock will show how much of the agents’ result on

timed tasks remains in real time. A sandbox setting with its own leaderboard will let an agent bring its

own harness, which runs in an isolated container with access only to the cameras, the robot state and

joint-level control. The evaluated systems will extend to memory-augmented end-to-end policies, which

test whether the weak memory of the VLAs comes from their architecture, and to hybrid systems that

pair a language-model planner with a learned executor, which test whether combining the memory of

the best agent with the practiced motions of the VLAs closes part of the gap. Repeated runs of the same

instances will show how much results vary, together with the time and cost of each evaluation, and the

difficulty levels of tasks on which the levels currently make no difference will be recalibrated.

**From diagnosis to better models.** The diagnosis will move from explaining failures to guiding

improvement. It will cover every evaluated system rather than three representative ones, and its rules and

prompts will be released. The current harness reports only the first unrecoverable error of each episode,

which shows where an episode breaks but not what happens after it. The diagnosis will therefore trace the

Research preprint

whole course of a failed episode and record multiple breakpoints, including how an early error leads to

later ones and whether the system notices a mistake and recovers from it. Episodes will also start from

verified intermediate states of the scripted demonstrations, so that each stage of a workflow is measured

even when an earlier stage fails. A developer can then change a model in response to its profile card and

evaluate the new model on the same instances to check whether the change helped.

**Transfer to real robots.** The last direction tests whether the findings hold outside simulation. Mind2Act

World will add real-robot experiments in which its tasks are mapped to physical counterparts, starting with

Mind2Act tasks such as CP02 and CP04 and extending to a wider set of tasks, so that the Mind, Act and

Mind2Act results can be verified on physical hardware. The same tasks will also be paired with similar

tasks in other simulators, which shows how much of the failure analysis carries across platforms.

## 8 Conclusion

We introduce **Mind2Act World**, a benchmark that measures what a robot retains and decides, how well it

executes, and whether the two hold together when each physical outcome sets the next decision. Thirty

tasks in three views, each with three difficulty levels and paired *Clean* and *Random* scenes, yield 180

configurations, all scored from physical outcomes by the same evaluator for agents and end-to-end policies.

Our evaluation of three agents, four VLAs, and two WAMs over 56,700 episodes yields three main

findings. First, the strongest agent leads every view without task-specific training, operating under a

paused clock and with a motion planner, while the four fine-tuned VLAs have similar Overall success

rates and differ mainly in the tasks they handle best. Second, single-view ability does not carry over to

Mind2Act tasks: the best system falls from 52.7% on Mind and 39.0% on Act to 12.0% on Mind2Act,

and no end-to-end policy exceeds 3.6%. Third, the VLAs are limited even before composition, by

memory that mostly disappears when the scene changes and by the first physical contact of the longer

workflows. Eight of the thirty tasks are completed by no system.

Wang Yangming held that knowing and acting are one. In current embodied systems, they remain

separate abilities, unevenly developed and not yet joined. Mind2Act World makes the distance between

them measurable. The interventions, references and additional systems described in Section 7 are

our next steps toward explaining it.

## Acknowledgments

We thank Chang Wu and Jiaen Huang for the additional manual review in our evaluation loop, and

Yuankun Lv, Zixu Lin, and Yegang Tang for their work on optimizing the project website. We are

grateful to Velabot AI, Simple AI, and Baidu AI Cloud for providing computing resources, covering

API token costs, and optimizing our evaluation infrastructure.

Research preprint

## References

\[1\] Wolpert, D. M., Diedrichsen, J. and Flanagan, J. R. *Principles of Sensorimotor Learning*. Nature Reviews Neuroscience, 12, 739–751, 2011. https://doi.org/10.1038/nrn3112.

\[2\] Cisek, P. and Kalaska, J. F. *Neural Mechanisms for Interacting with a World Full of Action* *Choices*. Annual Review of Neuroscience, 33, 269–298, 2010. https://doi.org/10.1146/annu rev.neuro.051508.135409.

\[3\] Shadmehr, R., Smith, M. A. and Krakauer, J. W. *Error Correction, Sensory Prediction, and* *Adaptation in Motor Control*. Annual Review of Neuroscience, 33, 89–108, 2010. https://doi.or g/10.1146/annurev-neuro-060909-153135.

\[4\] Liu, B. et al. *LIBERO: Benchmarking Knowledge Transfer for Lifelong Robot Learning*. NeurIPS 2023. https://arxiv.org/abs/2306.03310.

\[5\] James, S. et al. *RLBench: The Robot Learning Benchmark and Learning Environment*. IEEE Robotics and Automation Letters, 2020. https://arxiv.org/abs/1909.12271.

\[6\] Nasiriany, S. et al. *RoboCasa: Large-Scale Simulation of Everyday Tasks for Generalist Robots*. RSS 2024. https://arxiv.org/abs/2406.02523.

\[7\] Li, C. et al. *BEHAVIOR-1K: A Benchmark for Embodied AI with 1,000 Everyday Activities and* *Realistic Simulation*. CoRL 2022. https://proceedings.mlr.press/v205/li23a.html.

\[8\] Chen, T. et al. *RoboDojo: A Unified Sim-and-Real Benchmark for Comprehensive Evaluation of* *Generalist Robot Manipulation Policies*. arXiv:2607.04434, 2026. https://arxiv.org/abs/2607.04434.

\[9\] Yang, Z. et al. *RobotWorld: Benchmarking Multimodal Agents for Robot Use Across Diverse Tasks* *and Embodiments*. arXiv:2610.10409v1, 2026. https://arxiv.org/abs/2610.10409.

\[10\] Ma, H. et al. *RLE-Bench: A Qualifying Exam for Coding Agents as Robot Learning Engineers*. arXiv:2609.34210, 2026. https://arxiv.org/abs/2609.34210.

\[11\] Chen, F. et al. *Embodied Playground: A Long-Horizon Agentic Robotics Benchmark for Physical,* *Strategic, and Spatial Reasoning*. arXiv:2610.27039v1, 2026. https://arxiv.org/abs/2610.27039.

\[12\] Ruan, L. et al. *X2Real: an eXtensive simulation benchmark for real-world generalist policies*. arXiv:2609.27449v2, 2026. https://arxiv.org/abs/2609.27449.

\[13\] Huang, D. et al. *Frontier LLMs Enter the World of Robotics: A Cross-Model Evaluation on* *RoboColiseum*. arXiv:2610.27865, 2026. https://arxiv.org/abs/2610.27865.

\[14\] Wang, K. et al. *Embodied First Exam*. arXiv:2611.12177, 2026. https://arxiv.org/abs/2611.12177.

\[15\] Zhao, T. Z. et al. *Learning Fine-Grained Bimanual Manipulation with Low-Cost Hardware*. 2023.

https://arxiv.org/abs/2304.13705.

\[16\] Chi, C. et al. *Diffusion Policy: Visuomotor Policy Learning via Action Diffusion*. RSS 2023.

https://arxiv.org/abs/2303.04137.

\[17\] Ze, Y. et al. *3D Diffusion Policy: Generalizable Visuomotor Policy Learning via Simple 3D* *Representations*. RSS 2024. https://arxiv.org/abs/2403.03954.

\[18\] Liu, Y. et al. *AVR: Active Vision-Driven Precise Robot Manipulation with Viewpoint and Focal* *Length Optimization*. 2025. https://arxiv.org/abs/2503.01439v4.

\[19\] Kim, M. J. et al. *OpenVLA: An Open-Source Vision-Language-Action Model*. 2024. https://ar xiv.org/abs/2406.09246.

Research preprint

\[20\] Physical Intelligence et al. *𝜋*0*.*5*: A Vision-Language-Action Model with Open-World Generalization*. 2025. https://arxiv.org/abs/2504.16054.

\[21\] Liu, S. et al. *RDT2: Exploring the Scaling Limit of UMI Data Towards Zero-Shot Cross-Embodiment* *Generalization*. 2026. https://arxiv.org/abs/2602.03310.

\[22\] Galaxea Team. *Galaxea G0.5 Technical Report*. 2026. https://opengalaxea.github.io/G05/.

\[23\] Li, S. et al. *WALL-WM: Carving World Action Modeling at the Event Joints*. 2026. https://ar xiv.org/abs/2606.01955v2.

\[24\] Lyu, J. et al. *LDA-1B: Scaling Latent Dynamics Action Model via Universal Embodied Data Ingestion*. RSS 2026. https://arxiv.org/abs/2602.12215.

\[25\] Bi, H. et al. *Motus: A Unified Latent Action World Model*. CVPR 2026. https://arxiv.org/ab s/2512.13030.

\[26\] Ye, S. et al. *World Action Models are Zero-shot Policies*. 2026. https://arxiv.org/abs/2602.15922.

\[27\] Shi, L. X. et al. *Hi Robot: Open-Ended Instruction Following with Hierarchical Vision-Language-* *Action Models*. ICML 2025. https://arxiv.org/abs/2502.19417.

\[28\] Gemini Robotics Team. *Gemini Robotics 1.5: Pushing the Frontier of Generalist Robots with Ad-* *vanced Embodied Reasoning, Thinking, and Motion Transfer*. 2025. https://arxiv.org/abs/2510.03342.

\[29\] Shi, H. et al. *MemoryVLA: Perceptual-Cognitive Memory in Vision-Language-Action Models for* *Robotic Manipulation*. 2025. https://arxiv.org/abs/2508.19236.

\[30\] Torne, M. et al. *MEM: Multi-Scale Embodied Memory for Vision Language Action Models*. 2026.

https://arxiv.org/abs/2603.03596.

\[31\] Chen, T. et al. *RMBench: Memory-Dependent Robotic Manipulation Benchmark with Insights into* *Policy Design*. 2026. https://arxiv.org/abs/2603.01229.

\[32\] Liang, J. et al. *Code as Policies: Language Model Programs for Embodied Control*. ICRA 2023.

https://arxiv.org/abs/2209.07753.

\[33\] Mees, O. et al. *CALVIN: A Benchmark for Language-Conditioned Policy Learning for Long-* *Horizon Robot Manipulation Tasks*. IEEE Robotics and Automation Letters, 2022. https://arxi v.org/abs/2112.03227.

\[34\] Chen, T. et al. *RoboTwin 2.0: A Scalable Data Generator and Benchmark with Strong Domain* *Randomization for Robust Bimanual Robotic Manipulation*. 2025. https://arxiv.org/abs/2506.18088.

\[35\] Nasiriany, S. et al. *RoboCasa365: A Large-Scale Simulation Framework for Training and Bench-* *marking Generalist Robots*. 2026. https://arxiv.org/abs/2603.04356.

\[36\] Wang, J. et al. *GeoMind: A Benchmark for Spatial Understanding in Robotic Manipulation*. arXiv:2611.12175, 2026. https://arxiv.org/abs/2611.12175.

\[37\] Zhang, S. et al. *VLABench: A Large-Scale Benchmark for Language-Conditioned Robotics Manipu-* *lation with Long-Horizon Reasoning Tasks*. ICCV, 2025. https://arxiv.org/abs/2412.18194.

\[38\] Dai, Y. et al. *RoboMME: Benchmarking and Understanding Memory for Robotic Generalist Policies*. 2026. https://arxiv.org/abs/2603.04639.

\[39\] Gao, N. et al. *EBench: Elemental Diagnosis of Generalist Mobile Manipulation Policies*. 2026.

https://arxiv.org/abs/2606.18239v3.

Research preprint

\[40\] Li, X. et al. *Evaluating Real-World Robot Manipulation Policies in Simulation*. 2024. https: //arxiv.org/abs/2405.05941.

\[41\] Atreya, P. et al. *RoboArena: Distributed Real-World Evaluation of Generalist Robot Policies*. CoRL 2025. https://robo-arena.github.io/.

\[42\] Mu, Y. et al. *RoboTwin: Dual-Arm Robot Benchmark with Generative Digital Twins*. CVPR 2025.

https://arxiv.org/abs/2504.13059.

\[43\] Lan, Z. et al. *AutoBio: A Simulation and Benchmark for Robotic Automation in Digital Biology* *Laboratory*. 2025. https://arxiv.org/abs/2505.14030.

\[44\] Wang, H. et al. *DexJoCo: A Benchmark and Toolkit for Task-Oriented Dexterous Manipulation* *on MuJoCo*. 2026. https://arxiv.org/abs/2605.16257.

\[45\] Yang, X. et al. *RoboLab: A High-Fidelity Simulation Benchmark for Analysis of Task Generalist* *Policies*. RSS 2026. https://arxiv.org/abs/2604.09860.

\[46\] Zhu, Y. et al. *robosuite: A Modular Simulation Framework and Benchmark for Robot Learning*. 2020. https://arxiv.org/abs/2009.12293.

\[47\] Yu, T. et al. *Meta-World: A Benchmark and Evaluation for Multi-Task and Meta Reinforcement* *Learning*. CoRL 2019. https://proceedings.mlr.press/v100/yu20a.html.

\[48\] Pumacay, W. et al. *THE COLOSSEUM: A Benchmark for Evaluating Generalization for Robotic* *Manipulation*. RSS 2024. https://arxiv.org/abs/2402.08191.

\[49\] Morgan, J. et al. *Colosseum V2: Benchmarking Generalization for Vision-Language-Action Models*. 2026. https://arxiv.org/abs/2605.27759.

\[50\] Han, S. et al. *RoboCerebra: A Large-scale Benchmark for Long-horizon Robotic Manipulation* *Evaluation*. 2025. https://arxiv.org/abs/2506.06677.

\[51\] Gao, N. et al. *GenManip: LLM-driven Simulation for Generalizable Instruction-Following Ma-* *nipulation*. 2025. https://arxiv.org/abs/2506.10966.

\[52\] Yang, R. et al. *EmbodiedBench: Comprehensive Benchmarking Multi-modal Large Language Models* *for Vision-Driven Embodied Agents*. 2025. https://arxiv.org/abs/2502.09560.

\[53\] Cherepanov, E. et al. *MIKASA-Robo-VLA: Benchmarking Memory in VLA Models for Long-Horizon* *Manipulation*. 2026. https://arxiv.org/abs/2610.00604.

\[54\] Fang, H. et al. *SAM2Act: Integrating Visual Foundation Model with A Memory Architecture for* *Robotic Manipulation*. 2025. https://arxiv.org/abs/2501.18564.

\[55\] Sridhar, A. et al. *MemER: Scaling Up Memory for Robot Control via Experience Retrieval*. 2025.

https://arxiv.org/abs/2510.20328.

\[56\] Li, H. et al. *CronusVLA: Towards Efficient and Robust Manipulation via Multi-Frame Vision-* *Language-Action Modeling*. 2025. https://arxiv.org/abs/2506.19816.

\[57\] Koo, M. et al. *HAMLET: Switch your Vision-Language-Action Model into a History-Aware Policy*. 2025. https://arxiv.org/abs/2510.00695.

\[58\] Hu, Y. et al. *ECHO: Continuous Hierarchical Memory for Vision-Language-Action Models*. 2026.

https://arxiv.org/abs/2605.10993.

\[59\] Di Palo, N. and Johns, E. *Keypoint Action Tokens Enable In-Context Imitation Learning in Robotics*. RSS 2024. https://arxiv.org/abs/2403.19578.

Research preprint

\[60\] Qian, J. et al. *ESCAPE: Episodic Spatial Memory and Adaptive Execution Policy for Long-Horizon* *Mobile Manipulation*. 2026. https://arxiv.org/abs/2604.13633.

\[61\] Black, K. et al. *Real-Time Execution of Action Chunking Flow Policies*. 2025. https://arxiv. org/abs/2506.07339.

\[62\] Xie, H. et al. *DynamicVLA: A Vision-Language-Action Model for Dynamic Object Manipulation*. 2026. https://arxiv.org/abs/2601.22153.

\[63\] Ye, Z. et al. *D*2*-VLA: Dual-Memory Dual-Frequency Vision-Language-Action Model for Long* *Dynamic Manipulation*. 2026. https://arxiv.org/abs/2609.34792.

\[64\] Chang, C. et al. *DynaWM: A Base-VLA-Guided World Foundation Model for Moving-Object* *Manipulation*. 2026. https://arxiv.org/abs/2607.02604.

\[65\] Yu, J. et al. *ForceVLA: Enhancing VLA Models with a Force-aware MoE for Contact-rich Ma-* *nipulation*. 2025. https://arxiv.org/abs/2505.22159.

\[66\] Huang, J. et al. *Tactile-VLA: Unlocking Vision-Language-Action Model’s Physical Knowledge for* *Tactile Generalization*. 2025. https://arxiv.org/abs/2507.09160.

\[67\] Huang, W. et al. *Inner Monologue: Embodied Reasoning through Planning with Language Models*. CoRL 2022. https://arxiv.org/abs/2207.05608.

\[68\] Liu, Z. et al. *REFLECT: Summarizing Robot Experiences for Failure Explanation and Correction*. CoRL 2023. https://arxiv.org/abs/2306.15724.

\[69\] Duan, J. et al. *AHA: A Vision-Language-Model for Detecting and Reasoning Over Failures in* *Robotic Manipulation*. 2024. https://arxiv.org/abs/2410.00371.

\[70\] OpenAI. *GPT-6 Astra*. Model documentation, 2026. https://developers.openai.com/api/do cs/models/gpt-6-astra.

\[71\] DeepSeek-AI. *DeepSeek-V4.1-Flash*. Model release, 2026. https://huggingface.co/deepseek-a i/DeepSeek-V4.1-Flash.

\[72\] Google DeepMind. *Gemini 4 Argon*. Model card, 2026. https://deepmind.google/models/m odel-cards/gemini-4-argon/.

\[73\] Yang, T., Zheng, Y., Wang, J., Kou, W.-B., Li, R. and Yang, Y. *Route by Kinematics, Act by* *Observation: Kinematics-Supervised Expert Routing in MoE-Augmented VLA*. arXiv:2607.26807, 2026. https://arxiv.org/abs/2607.26807.

\[74\] Zheng, J. et al. *X-VLA: Soft-Prompted Transformer as Scalable Cross-Embodiment Vision-Language-* *Action Model*. arXiv:2510.10274, 2025. https://arxiv.org/abs/2510.10274.

\[75\] Yuan, T. et al. *Fast-WAM: Do World Action Models Need Test-time Future Imagination?* arXiv:2603.16666, 2026. https://arxiv.org/abs/2603.16666.

\[76\] Cai, J. et al. *InternW0: A Foundational Physical World Model for Efficient Real-World Interactions*. arXiv:2609.27656, 2026. https://arxiv.org/abs/2609.27656.

Research preprint

## Appendix Overview

The appendices give the material needed to rebuild and use the benchmark. Appendices A–C describe the

platform, protocol and systems, Appendix D reports results by task and setting with confidence intervals,

Appendix E gives the diagnostic details, and Appendix F is the reference for the thirty tasks.

• **Appendix** A**, Simulation platform and data:** the simulator, assets and parallel evaluation, how demonstrations are collected and qualified, and how *Clean* and *Random* test instances are generated.

• **Appendix** B**, Evaluation protocol:** what a system observes and how it acts, episode horizons and budgets, how the task score is computed, and how results are selected and kept comparable.

• **Appendix** C**, Systems and training:** the initialization, global batch size and training steps of each evaluated end-to-end policy, and the API setting of the agents.

• **Appendix** D**, Detailed results:** outcomes by setting, success counts with confidence intervals, scores and success rates for every task, and successes by difficulty level.

• **Appendix** E**, Diagnostic details:** how a failed episode is assigned to a stage and a code, task-level results by view, the share of failures settled by each layer, the model profile cards of three representative systems, the stop reasons of the agent runs, and the behavioral profiles.

• **Appendix** F**, Task details:** the real-world needs behind the tasks, a summary table and the task cards.

## A Simulation Platform and Data Details

This appendix complements Section 4.1 with the details needed to rebuild the task scenes and to

regenerate the demonstration data.

**A.1 Simulation Platform**

Mind2Act World runs in Isaac Sim with two ARX X5 arms and parallel grippers. A fixed head camera

and two wrist cameras provide RGB images. Physics is stepped at 120 Hz and robot targets are updated at

30 Hz. Simulation pauses while a model computes, so task deadlines are measured in simulation time

and cost in wall-clock time. Each task is defined by a specification that fixes the scene, the objects and

mechanisms, the per-level parameters, the episode randomization and the evaluator. Changing the level

or the seed changes only these parameters, never the objective or the scoring rule.

**A.2 Assets and Parallel Evaluation**

As shown in Fig. 7, task scenes combine shared robot and workspace assets with task-specific objects,

instruments, and mechanisms. Their geometry, motion, and contact properties are configured so that

every required effect is physically realized: a button travels and releases, a dial retains its reading

after release, cloth stays folded only if it is laid flat, and a balance beam deflects under the actual

load. Physical completion checks compare simulator states and events with task requirements, including

release and support after placement.

Episodes run in isolated simulator processes. A scheduler distributes task-level conditions across the

available GPUs and checks the first result of each condition before launching its remaining seeds. A

valid policy failure lets evaluation continue, whereas a runtime failure blocks the remaining seeds for

inspection. Model services may persist across episodes, and requests from concurrent episodes are kept

apart, so that each episode observes its own visual-action sequence.

**A.3 Demonstration Collection**

Demonstrations are collected under one protocol for every task and level: 50 episodes per task and level

for all thirty tasks (4,500 in total), all recorded in *Clean* scenes. Each episode records the instruction,

three RGB streams at 30 Hz, and the joint states, with joint targets logged at 120 Hz. A demonstration

Research preprint

**Table 8. Training dataset statistics by benchmark view and difficulty level.** Statistics cover all 30 tasks, with

50 episodes per task at each difficulty level. Frames count synchronized samples per camera; durations use

the recorded sampling frequency of 30 Hz.

*Duration* *(h)* *Episodes*

*Difficulty* *Frames*

## Mind

*Avg. frames* */ episode*

*Avg. duration* */ episode (s)*

Easy 549,776 5.09 1,099.55 36.65

Medium 868,075 8.04 1,736.15 57.87

Hard 1,216,463 11.26 2,432.93 81.10

*Total* 2,634,314 24.39 1,500 1,756.21 58.54

**Act**

Easy 280,443 2.60 560.89 18.70

Medium 356,496 3.30 712.99 23.77

Hard 436,343 4.04 872.69 29.09

*Total* 1,073,282 9.94 1,500 715.52 23.85

**Mind2Act**

Easy 1,067,955 9.89 2,135.91 71.20

Medium 1,502,661 13.91 3,005.32 100.18

Hard 1,913,316 17.72 3,826.63 127.55

*Total* 4,483,932 41.52 1,500 2,989.29 99.64

## All views

**8,191,528** **75.85** **4,500** **1,820.34** **60.68**

qualifies only if the evaluator marks it successful. For timing-critical tasks it must also keep a margin, for

example at least 1 s between withdrawal and gate closure in DR3. Experts are scripted: task scripts set the

operation sequence and end-effector targets, and inverse kinematics and motion planning produce the joint

trajectories (Section 3.4.1). Recording checks identify missing or corrupted frames, invalid state or action

values, misaligned timestamps, and duplicate recordings. Together with the physical completion checks,

they ensure that demonstrations show the required behavior and yield consistent training records.

3 7 **Tick evidence**

1 Ô **Instance**

2 Æ **Expert**

task · level · seed

task script sets

logged on every

the step order and

end-effector targets

physics tick:

level parameters drawn

from the seed

 state, **32-D** action

 robot contacts

 three camera

readbacks

 task-state snapshot

IK + motion planning

give the joint

trajectories

instance contract

validated

Isaac Sim scene built

bimanual control at

**120 Hz**

o **any gate fails: episode discarded, new attempt**

5 õ **Episode**

4 è **Acceptance audit**

HDF5 with rows at

✓test-time scorer gives 100

## TASK

**30 Hz**:

✓expert done, timing margin kept

 state and action

 3 RGB, 640×480

 language instruction

✓no self- or cross-arm contact

**PHYSICS** ✓contacts recorded on every tick

✓gap-free 120 Hz ticks, finite actions

**RECORDING**

SHA-pinned in the task

manifest

✓RGB every 4th tick, clock-aligned

*every gate must pass*

![Fig. 12](assets/mind2act-world-a-diagnostic-benchmark-for-embodied-mind-physical-action-and-mind-b3b03c50/figure-11.png)

**Fig. 12. Demonstration collection and quality control.** A scripted expert executes each task instance at 120 Hz

while the robot state, contacts and camera readbacks are logged on every physics tick. An episode is kept only

if the test-time scorer gives it full score, timing-critical tasks keep the required margin, the arms make no self-

or cross-arm contact, and the recording is gap-free and clock-aligned. Otherwise it is discarded and collected

again. Kept episodes are stored as 30 Hz HDF5 files.

**A.4 Instance Generation: Clean and Random Settings**

Every task and level has a frozen set of 50 evaluation slots, and each slot can be run in two settings

that share the task instance and differ only in the scene around it. Each setting counts as a separate

configuration, so the thirty tasks, three levels and two settings give the 180 configurations of the benchmark.

Research preprint

Evaluation seeds are not used for training.

**Clean.** The slot’s task seed draws the task-relevant parameters described in Section 3.5.1: object layouts,

initial and target states, event orders and hidden parameters such as the PR5 stamp angle. Appearance is

fixed to the default scene, with its table and floor materials and lighting, and no unrelated objects are present.

**Random.** The same slot keeps its task seed, so objects, targets and events are identical to the clean

instance. A separate environment seed adds three kinds of scene perturbation. (i) Clutter objects are

drawn from a shared library and placed on free table space, and their poses are recorded after they settle

under physics. (ii) Table and floor materials are drawn from a texture library. (iii) The light type is drawn

from six (dome, rectangular, distant, sphere, cylinder, disk), its intensity is scaled by 0.8–1.2, and each

RGB channel is scaled by 0–2. The amount of clutter is set per task and, for most tasks, does not change

with the difficulty level. Clutter is placed only on free table space, never on a conveyor belt. The Random

scene of a slot is fixed, so systems run on the same slot start from the same scene.

Fig. 5 gives examples of the two settings. All nine evaluated systems cover all thirty tasks in both settings.

Reproducing a result requires the setting as well as the instance identifier.

## B Evaluation Protocol Details

With the scenes and test instances fixed by Appendix A, this appendix specifies how a system interacts

with them, expanding Section 4: what it observes and how it acts, how long an episode may run, how

the episode is scored, and how results are selected.

**B.1 Observations, Actions and Hidden State**

A policy receives the task instruction, the selected RGB cameras with arm joint positions and the declared

gripper state, and earlier public observations and permitted feedback. Hidden task state is excluded,

including unannounced targets and tolerances such as the PR5 angle, the DR3 gate timing and the DR4

drift radius. The evaluator uses it only to check contact, support, timing and completion.

End-to-end policies predict joint or end-effector actions. Joint predictions are denormalized and relative

offsets converted to absolute targets. Cartesian poses are transformed into the controller frame and

mapped to joint targets by inverse kinematics. Each policy executes its configured chunk before predicting

again. Agents instead select Cartesian targets through motion tools, which a local inverse-kinematics

and motion-planning service turns into trajectories using declared robot and fixed-scene geometry.

Depth and pixel-to-world queries are disabled, and agents may retrieve earlier public images without

advancing the simulation. The planner, history access and any adapter fallback are therefore part of

the evaluated system (Table 9).

**Table 9. System interfaces.** What each system family receives and returns under the shared protocol.

Family Input Output Must disclose

VLA / WAM Instruction, 1–3 RGB views, Joint or EEF action chunk Checkpoint, chunk, control joint state period, data

Agent Instruction, RGB, history, tool Motion-tool calls Model, harness, tools, budget, feedback latency

Hybrid As above, split across modules Planner calls and controller Module boundaries, fallbacks, actions cost

*Not available to any system: hidden targets and tolerances, gate timing, drift radii, depth and pixel-to-world queries.*

Research preprint

**B.2 Horizons and Budgets**

The end-to-end task horizon uses the 90th percentile of demonstration duration at each level, multiplied

by 1.2 and rounded up to a control step. *Clean* and *Random* share it. Agents use this physics budget

multiplied by four and at most 150 decisions per episode (Table 10). Rejected and invalid actions count

as decisions. Network retries do not, with up to 12 retries per decision. An agent episode ends when

the task is complete, when the agent stops, or when either budget is used. Wall-clock limits are safety

stops. An episode stopped by one is scored like any other unfinished episode.

**Table 10. Run budgets.** *𝐵*denotes the task- and level-specific end-to-end budget in physics steps.

Leaderboard Physics steps Decisions Wall-clock safety limit

*𝐵*

End-to-end unlimited 2 hours 4*𝐵*

Agent 6 hours

**B.3 Task Score**

The task evaluator produces a score between 0 and 100 using the task-specific rule shown on the task pages

of the project website. A successful episode scores 100. Any other outcome receives the partial credit

defined for that task, or zero. For example, CP01 gives credit for each requested item released into the

correct tray and remaining supported, and full success additionally requires every order to be complete

and the meal trays to be retrieved. Partial-credit scales differ between tasks, so scores are compared across

systems on one task and averaged within a view, but not compared across tasks.

For each task, the evaluator marks an episode as successful when it meets all completion criteria, satisfies

any prerequisites, and violates no rule that prevents success. We calculate each system’s success rate by

dividing the number of episodes marked as successful by the total number of evaluated episodes.

**B.4 Evaluation Integrity and Result Selection**

Every system on a leaderboard receives the same frozen list of task, level and seed instances. Reset

restores the robot, objects, task stage, evaluator and random state, and clears policy memory. Each episode

writes a manifest that binds the task, level, seed and configuration hashes to the observation profile, action

interface, model or checkpoint version, clocks, budgets, termination reason and scorer output, together

with an event record that separates the issued action from the evaluator’s completion check. All evaluations

in this report were run by the benchmark team on its own machines.

**Retained attempts.** Each system receives one result per test instance and scene setting. Infrastructure

failures can trigger a retry. A valid run in which the policy fails the task still counts as a failure. Earlier

attempts may remain in the logs for cost tracking, but each retained result counts only once.

## C Systems and Training Details

For reproducibility, this appendix reports the initialization, global batch size and number of training

steps of every evaluated end-to-end policy, the four VLAs and the two WAMs, each fine-tuned on the

4,500 demonstrations of Mind2Act World (Section 3.4.2). The three agents, GPT-6 Astra, DeepSeek-

V4.1-Flash and Gemini-4-Argon, require no training: each is called zero-shot through its API with

medium reasoning effort.

**G0.5.** G0.5 \[22\] is initialized from its public pretrained checkpoint and fine-tuned with a global batch

size of 240 for 136,526 steps.

*𝜋*0*.*5. *𝜋*0*.*5 \[20\] is initialized from its public pretrained checkpoint and fine-tuned with a global batch

size of 256 for 264,305 steps.

Research preprint

**KinRT.** KinRT \[73\] is initialized from its public pretrained checkpoint and fine-tuned with a global

batch size of 256 for 264,305 steps.

**X-VLA.** X-VLA \[74\] is initialized from its public pretrained checkpoint and fine-tuned with a global

batch size of 2,048 for 41,747 steps.

**InternW0.** The world action model InternW0 \[76\] is initialized from its public pretrained checkpoint

and fine-tuned with a global batch size of 2,048 for 32,000 steps.

**FastWAM.** The world action model FastWAM \[75\] is initialized from its public pretrained checkpoint

and fine-tuned with a global batch size of 512 for 79,210 steps.

## D Detailed Results

This appendix gives the numbers behind Section 5. Table 11 reports Overall scores and success counts

in each setting, Table 12 the success counts of each view with confidence intervals, Table 13 the task

scores and setting-level success rates of every task, and Table 14 the successes of two end-to-end policies

by difficulty level. Evaluation time and API cost are reported in Table 6.

![Table 12](assets/mind2act-world-a-diagnostic-benchmark-for-embodied-mind-physical-action-and-mind-b3b03c50/table-01.png)

**Table 12. Success counts and 95% confidence intervals.** Each cell gives the number of successful episodes

and, in brackets, the Wilson score interval of the success rate in percent. Intervals treat episodes as independent

draws and therefore describe sampling over the fixed instance lists; they do not include variation between

tasks or between repeated runs.

System Mind Act Mind2Act All episodes

**Agents (300 episodes per view)**

GPT-6 Astra 158 \[47.0, 58.2\] 117 \[33.7, 44.6\] 36 \[8.8, 16.2\] 311 \[31.5, 37.7\]

DeepSeek-V4.1-Flash 33 \[7.9, 15.0\] 26 \[6.0, 12.4\] 0 \[0.0, 1.3\] 59 \[5.1, 8.4\]

Gemini-4-Argon 13 \[2.5, 7.3\] 29 \[6.8, 13.5\] 0 \[0.0, 1.3\] 42 \[3.5, 6.2\]

**End-to-end policies (3,000 episodes per view)**

KinRT 132 \[3.7, 5.2\] 408 \[12.4, 14.9\] 88 \[2.4, 3.6\] 628 \[6.5, 7.5\]

*𝜋*0*.*5 105 \[2.9, 4.2\] 360 \[10.9, 13.2\] 109 \[3.0, 4.4\] 574 \[5.9, 6.9\]

G0.5 58 \[1.5, 2.5\] 403 \[12.3, 14.7\] 69 \[1.8, 2.9\] 530 \[5.4, 6.4\]

X-VLA 31 \[0.7, 1.5\] 589 \[18.3, 21.1\] 6 \[0.1, 0.4\] 626 \[6.4, 7.5\]

InternW0 161 \[4.6, 6.2\] 528 \[16.3, 19.0\] 91 \[2.5, 3.7\] 780 \[8.1, 9.3\]

FastWAM 27 \[0.6, 1.3\] 222 \[6.5, 8.4\] 16 \[0.3, 0.9\] 265 \[2.6, 3.3\]

Research preprint

**Table 13. Task scores and setting-level success rates.** For each task and system, the first number is the mean

task score (0–100) over both settings and the gray pair the success rate (%) in the *Clean* / *Random* setting. Each

setting has 15 episodes per task for an agent and 150 for an end-to-end policy.

![Table 14](assets/mind2act-world-a-diagnostic-benchmark-for-embodied-mind-physical-action-and-mind-b3b03c50/table-02.png)

Counts out of 100 episodes per level (50 *Clean* and 50

**Table 14. Successful episodes by difficulty level.**

*Random*) for two end-to-end policies, on the tasks where at least one of them succeeds repeatedly. The level

totals equal the task counts of the release.

*𝜋*0*.*5 G0.5

ID Task Easy Med. Hard Easy Med. Hard

DR1 Conveyor pickup

DR2 Light-cued response

DR3 Timed passage through cyclic gates

PR1 Resistance adjustment

PR4 Cloth folding and flat placement

P2 Steamer-stack order restoration

S2 Hidden-hazard navigation

F1 Unknown button mapping

M2 Card-matching game

CP01 Conveyor meal assembly

CP06 Produce weighing on a balance

CP08 Block structure from a shown blueprint

## E Diagnostic Details

This appendix defines the diagnostic steps and failure codes used in Section 6, gives the task-level

results behind the per-view discussion, lists what each diagnosis layer settles for the three diagnosed

systems, gives the model profile cards of three representative systems and the stop reasons of the agent

episodes, and closes with the behavioral profiles.

Research preprint

**E.1 Diagnostic Steps and Failure Codes**

For each failed episode, we look for the first error from which the system could no longer recover. An

error that the system later corrects does not count. We assign the failure to the earliest stage that explains

the observed outcome. For example, choosing the wrong object to grasp is a reasoning error. Choosing

the correct object but failing to hold it is an execution error.

We defined the failure codes by mapping the steps of each of the 30 tasks and identifying what could

go wrong at each step. Table 15 lists the resulting 21 codes. Eighteen describe failures in four stages:

perceiving the scene and reasoning about the next action (Mind), executing the action (Act), and checking

its physical outcome to decide what to do next (Mind-Action composition). The remaining three codes

apply to the episode as a whole: the system exhausts its physics or decision budget, stalls or repeats an

action, or leaves too little evidence to identify the failure. These codes are not assigned to a side. Each

task uses only the codes relevant to its steps. The side of a failure (Mind, Act or composition) follows

from its stage, whatever the view of the task. A misread cue in an Act task counts as a Mind failure. The

assignment is a classification of the first unrecoverable error and is not a causal test.

**Table 15. Failure codes used in episode diagnosis.** The table groups 18 codes by the stage at which the failure

occurs. Three episode-level codes cover an exhausted budget, stalled or repeated actions, and insufficient evidence.

**Perceive** *Mind* **Execute** *Act*

approach or positioning failed misrecognized an object, color or reading

M-PERCEIVE A-REACH

**Reason** *Mind* grasp failed or not held A-GRASP

misunderstood the goal of the task placement inaccurate or unstable

M-GOAL A-PLACE

forgot or misremembered information press, turn or other interaction had no

M-MEMORY A-PRESS effect

inferred a wrong rule or mapping A-PRECISION error in continuous fine control

M-RULE

wrong spatial mapping or layout action too early, too late or too slow

M-SPATIAL A-TIMING

wrong plan or step order A-COLLISION collision with or disturbance of the scene

M-PLAN

wrong prediction of how the scene

M-PREDICT changes

**Episode level** *not attributed*

**Close the loop** *composition* physics or decision budget ran out X-TIMEOUT

C-NO-VERIFY moved on without confirming the stalled or kept repeating the same actions X-STALL outcome

C-NO-UPDATE did not update the next step from X-UNCERTAIN evidence not sufficient to decide feedback

C-NO-REPAIR did not recover after a failure

acted before a physical prerequisite held

C-PREREQ

**E.2 Task-Level Results by View**

This section gives the task-level success counts behind the per-view discussion of Section 5.2.

**Success is concentrated in a few tasks.** For three of the four VLAs, one task, passing through gates that

open and close on a cycle (DR3), accounts for 36–41% of all successes: 238 of 628 for KinRT, 236 of

574 for *𝜋*0*.*5 and 227 of 626 for X-VLA. For X-VLA, three tasks (DR3, cloth folding PR4 and resistance

adjustment PR1) account for 549 of its 626 successes. Gemini-4-Argon shows the same pattern on a

smaller scale: resistance adjustment and gate passage together contribute 24 of its 42 successes.

**Eight tasks are completed by no system.** Workpiece tracking (M1), tray carrying with loose balls (DR4),

oriented stamping (PR5), the domino chain (PR6), moving-rack loading (CP03), temperature-controlled

cooking (CP04), bridge building (CP07) and whiteboard restoration (CP09) have no successful episode

among the 56,700. On four of them (DR4, PR6, CP07 and CP09), every system also has a mean task

Research preprint

score of zero, meaning that not even the first scored stage is reached. Each of these tasks has fifty scripted

demonstrations per level that pass the same evaluator, confirming platform feasibility.

## Mind

**End-to-end policies.** The VLAs complete few Mind episodes, and their successes are concentrated in a

narrow set of tasks. KinRT’s 132 Mind successes include 46 on steamer-stack restoration (P2), 22 on

card matching (M2), and 20 on repeated-item recognition (E1). Of the 105 successes of *𝜋*0*.*5, 43 are on

P2 and 22 on hazard navigation (S2). These successes occur mostly at the Easy level, where the least

information must be retained (Table 14 for *𝜋*0*.*5 and G0.5), and mostly in *Clean* scenes (Section 5.2).

Across the four VLAs, workpiece tracking (M1) is never completed and tray-layout restoration (S1) only

once. A policy that conditions on the current observation or on a short history cannot recover information

that has left its view, and the Mind results of the VLAs are consistent with this limitation. Evaluating

memory-augmented policies \[29, 30, 56\] on the Mind view provides a direct test.

**Agents.** GPT-6 Astra succeeds in 52.7% of Mind episodes, but its performance is uneven within three

of the five categories: 100% on hazard navigation (S2) against 23.3% on tray-layout restoration (S1),

93.3% on card matching (M2) against 0% on workpiece tracking (M1), and 43.3% on meal orders (P1)

against 0% on steamer-stack restoration (P2). The tasks it solves best are those in which the action is a

button press or a simple placement (S2, F1, M2, E2, E1), whereas the tasks it fails additionally require

lifting covers, routing a workpiece through stations, or unstacking and restacking baskets. Its Mind score

therefore reflects the reach of its motion tools as well as its memory, and because each category contains

only two tasks, category-level differences should not be read as differences between kinds of memory.

DeepSeek-V4.1-Flash shows the same pattern on a smaller scale: its 33 Mind successes all come from five

of these tasks (M2 10, E1 6, E2 6, S2 6 and F1 5). Gemini-4-Argon obtains its 13 on six tasks.

## Act

**End-to-end policies.** Act is the view in which the VLAs succeed most often, and their success comes

mainly from dynamic response. Averaged over tasks, the four VLAs reach 22–28% on the four dynamic

tasks and 4–18% on the six precision tasks. Although they are trained on the same demonstration collection,

the policies differ sharply from task to task, and no single policy leads throughout: G0.5 leads on DR1

and DR2, KinRT on DR3, and X-VLA on PR1 and PR4. G0.5 leads light-cued response (DR2, 110 of 300

episodes) but is last on resistance adjustment (PR1, 9), where X-VLA leads with 130. X-VLA also completes

192 cloth-folding episodes (PR4), against 30 to 54 for the other three. Apart from the zero-success tasks

DR4, PR5 and PR6, pen tracing (PR3) is completed only three times in 1,200 VLA episodes.

**Agents.** GPT-6 Astra completes every resistance-adjustment episode and most episodes of the three timed

tasks DR1, DR2, and DR3 (76.7%, 90.0%, and 80.0%), yet it completes no episode of the five tasks that

require continuous contact or a carried load (DR4, PR3, PR4, PR5, and PR6). The Hard level of DR2

allows 2.6 s to press a lit button, whereas the agent’s mean request time on Act tasks is 9.2 s. Because

simulation pauses during inference, the agent can still meet the deadline. These results show that the agent

selects and times actions correctly in simulation time. They do not test real-time reaction.

**Mind2Act**

Table 16 lists the completed Mind2Act episodes of every system by task.

**The composition gap of the strongest system.** GPT-6 Astra succeeds in 52.7% of Mind and 39.0%

of Act episodes. If a Mind2Act workflow required one independent success of each kind, 20.5% of its

Mind2Act episodes would succeed. It completes only 12.0% (36 of 300, 95% Wilson interval \[8.8, 16.2\]%).

Eighteen of the 36 successes come from conveyor meal assembly (CP01), and it completes none of CP03,

Research preprint

**Table 16. Completed Mind2Act episodes by task.** Each task has 30 episodes per agent and 300 per end-to-end

policy, pooled over the three difficulty levels and both settings.

GPT-6 DeepSeek Gemini KinRT *𝜋*0*.*5 G0.5 X-VLA InternW0 FastWAM

ID Task

CP01 Conveyor meal assembly

CP02 Rotating-cake decoration

CP03 Moving-rack loading

CP04 Temperature-controlled cooking

CP05 Piano replay

CP06 Produce weighing on a balance

CP07 Bridge building for a toy car

CP08 Block structure from a shown blueprint

CP09 Whiteboard restoration

CP10 Return or dodge incoming balls

*All ten tasks* **88 109**

CP04, CP07, CP09 or CP10. The two weaker agents complete no Mind2Act episode, which gives a

95% Wilson interval of \[0, 1.3\]% for each of their success rates.

**For the VLAs, composition is not the first bottleneck.** The VLAs complete 0.2–3.6% of Mind2Act

episodes, close to their Mind success rates (1.0–4.4%) and far below their Act rates. For KinRT, *𝜋*0*.*5 and

G0.5, the Mind2Act rate exceeds the product of the Mind and Act rates (for example, 3.6% against 0.4%

for *𝜋*0*.*5), and for X-VLA the two are about equal (0.2%). This reflects concentration: produce weighing

(CP06) and conveyor meal assembly (CP01) supply 75 of KinRT’s 88 Mind2Act successes, 88 of the 109

of *𝜋*0*.*5, and 61 of the 69 of G0.5, mostly at the Easy level. At Easy, CP01 has a single order and CP06 a

single item to weigh, so little must be remembered and a practiced motion carries most of the task. For

these policies, the two workflows then behave much like Act tasks. InternW0 departs from this pattern:

block structure from a shown blueprint (CP08) contributes 35 of its 91 Mind2Act successes, more than

any other end-to-end policy completes on that task, while produce weighing (CP06) contributes 48.

**Mind2Act workflows mostly fail early.** On the four workflows that no system completes (CP03, CP04,

CP07 and CP09), the mean task score of every system is at most 1.2 points out of 100. The profile

card of G0.5 (Fig. 13) shows why for one policy: 202 of its 300 bridge-building episodes (CP07) never

grasp a piece. Elsewhere, partial credit adds little. For every system, the Mind2Act score exceeds the

success rate by at most 1.5 points, so under the current scoring rules a failed Mind2Act episode has

usually failed early rather than near completion. For most systems evaluated here, these four workflows

therefore end at the first physical step, before the composition they were designed to test. InternW0 on

cooking (CP04) is the exception: in 271 of its 300 episodes it switches on the heat before all ingredients

are in the pot, which is a composition error.

**What the view-level comparison shows.** Conveyor meal assembly (CP01) reuses the conveyor interception

of DR1 and, like P1, depends on remembered food orders. Yet GPT-6 Astra completes CP01 more

often (60.0%) than P1 (43.3%), and every VLA that completes any CP01 episode does so more often

than the product of its P1 and DR1 rates would predict (8.0% for KinRT against 0.1%). A Mind2Act

task is thus not simply the conjunction of two single-view tasks, and a lower Mind2Act score cannot by

itself be attributed to composition. The views instead show a narrower finding: each system’s ability

is uneven across Mind and Act, the systems differ in which is weaker, and every system succeeds less

often on the Mind2Act workflows than on its stronger single view.

**E.3 What Each Diagnosis Layer Settles**

Table 17 lists, for the three systems of Appendix E.4, how many failed episodes the rule layer settles

and how many pass to the LLM judge. Where the judge is uncertain whether the evidence decides the

Research preprint

first unrecoverable step, or where repeated judge calls disagree, human reviewers settle the code. The

lower block compares the attribution of the rule-settled failures with that of all failures. For the two

end-to-end policies the rule layer attributes more failures to the Mind side than to any other, because

scorer records reveal a misremembered item more readily than video reveals a motor fault. Over all

failures, execution errors are the largest group.

**Table 17. Failures settled by each diagnosis layer.** Top: failed episodes settled by the rule layer and passed to

the LLM judge. Bottom: share of failures attributed to each side, among the failures the rules settle and among

all failures. The remainder carry episode-level codes.

System Failed Rule layer LLM judge

G0.5 (VLA) 8,470 3,230 (38.1%) 5,240

InternW0 (WAM) 8,220 2,760 (33.6%) 5,460

GPT-6 Astra (agent) 131 (22.2%)

Rule layer only All layers

System Mind Act Comp. Mind Act Comp.

G0.5 44.9% 31.8% 7.7% 27.7% 41.4% 6.1%

InternW0 53.0% 23.4% 23.4% 32.8% 37.2% 10.5%

GPT-6 Astra 27.5% 54.2% 18.3% 30.4% 55.3% 7.1%

**E.4 Model Profile Cards of Three System Types**

Figs. 13–15 give the model profile cards of G0.5, InternW0 and GPT-6 Astra, one representative system

of each evaluated type (a VLA, a WAM and an agent), in the format of Fig. 10. Unlike the examples

in Figs. 9 and 10, these cards report measured results. The success rates are those of Table 4. The

failure panels cover every failed episode: 8,470 for G0.5, 8,220 for InternW0 and 589 for GPT-6 Astra.

Rules settle the episodes they can decide, the judge reviews the rest, and human reviewers settle the

cases the judge marks as uncertain (Section 6.1).

**Reading the three cards.** The two end-to-end policies share a profile but break in different ways. G0.5

most often fails to grasp or hold an object (1,324 episodes) and stalls in 866 episodes. In repeated-item

recognition (E1), 250 of its 300 episodes stop before the batch is submitted. InternW0 stalls less, but in 761

episodes it proceeds before a precondition holds: in 271 of its 300 cooking episodes (CP04), it switches on

the heat before all recipe ingredients are in the pot. Fine-control errors are its most frequent code (1,132

episodes), and it misapplies the keypad rule in 288 of 299 failed episodes of E2. GPT-6 Astra fails mostly

on the execution side (55% of its failures, against 30% on the Mind side), led by grasp (120) and fine-control

errors (107): every tray-carrying episode (DR4) is lost during the lift, and 21 of 30 domino-chain episodes

(PR6) end with pieces knocked over while they are placed. The cards therefore point to different remedies:

grasp demonstrations and task-state memory for G0.5, contact-rich demonstrations and precondition

checks for InternW0, and finer motion tools with a check-and-retry step before stopping for the agent.

Research preprint

è **Model profile card**

## Results by view

## Where failures break

**5.9%**

**1.9**

**13.4**

**2.3**

**8,470**

failed

success over all

9,000 episodes

Mind

Act

Mind2Act

*success rate (%) per view*

*first unrecoverable step*

## First failures

## Where tasks break

grasp failed or not held

A-GRASP **1,324**

250 of 300 stall before submitting

**E1**

forgot or misremembered

M-MEMORY **924**

210 of 300 forget the order

**P1**

stalled or looped

X-STALL

202 of 300 never grasp a piece

**CP07**

fine-control error

A-PRECISION

*most frequent failure codes*

*failed episodes stopping there, three tasks*

## Capability profile

30 tasks, 12 capabilities

## Rings

Easy, Medium, Hard outward

## Success (%)

## Mind

0 1+ 10+ 30+ 60+

Mind

Act

M2A

*Act carries the successes;*

*Mind nearly empty past Easy*

## What could help

## 1 Grasp and hold

Grasp failures are its most frequent first failure (1,324), and 202 of 300 bridge-

building episodes (CP07) never grasp a piece.

**Change.** a grip check before lifting, with re-grasp when the object slips.

**Data to add.** Contact-rich demonstrations of grasping small parts, including

slips and the re-grasp that recovers them.

*G0.5 · an end-to-end VLA · 9,000 episodes*

## Which side failed

perceive **2.9%**

Mind **27.7**

reason **24.7%**

Act **41.4**

execute **41.4%**

composition **6.1**

close the loop **6.1%**

other **24.8**

**41**

episode level **24.8%**

*share of failures (%)*

## Model

**G0.5** **VLA**

Galaxea AI

end-to-end board

behavioural profile

## ENFP

*Goalkeeper · N, P weak*

## Under pressure

*success rate (%) by difficulty, bars 0–30%*

5.6 Easy

**Mind**

0.2

Medium

0.0

Hard

21.9 Easy

**Act**

9.8

Medium

8.6

Hard

6.2 Easy

**Mind2Act**

0.5

Medium

0.2

Hard

11.2 Easy

**All tasks**

3.5

Medium

2.9

Hard

*from the failure codes and breakpoints above*

## 2 Task state and the final step

924 memory failures and 866 stalls: 210 of 300 meal-order episodes (P1)

forget the order and 250 of 300 repeated-item episodes (E1) stall before sub-

mitting.

**Change.** a task-state memory that P1 checks before hand-over, and an escape

from repeated motions so that E1 reaches its submission.

**Data to add.** Long demonstrations that carry orders and items across steps

and end with the P1 hand-over or the E1 submission.

**Fig. 13. Model profile card of G0.5 (VLA).** Panels as in Fig. 10. *Other* in the side panel collects failures with

an episode-level code, such as stalls and cases the evidence cannot decide. The memory and lifestyle letters of

the behavioral profile (N, P) are weak leans (Appendix E.6).

Research preprint

è **Model profile card**

## Results by view

## Where failures break

**8.7%**

**5.4**

**17.6**

**3.0**

**8,220**

failed

success over all

9,000 episodes

Mind

Act

Mind2Act

*success rate (%) per view*

*first unrecoverable step*

## First failures

## Where tasks break

fine-control error

A-PRECISION **1,132**

271 of 300 heat too early

**CP04**

forgot or misremembered

M-MEMORY **1,011**

288 of 299 misapply the keypad rule

**E2**

grasp failed or not held

A-GRASP

245 of 298 forget the order

**P1**

acted before a precondition held

C-PREREQ

*most frequent failure codes*

*failed episodes stopping there, three tasks*

## Capability profile

30 tasks, 12 capabilities

## Rings

Easy, Medium, Hard outward

## Success (%)

## Mind

0 1+ 10+ 30+ 60+

Mind

Act

M2A

*Act holds up even at Hard;*

*Mind and M2A fade past Easy*

## What could help

## 1 Precise contact

Fine-control errors (1,132) and grasp failures (806) make up most of its Act

failures.

shorter action chunks and closed-loop correction near contact,

**Change.**

where its grasps and fine alignment fail.

**Data to add.** Demonstrations of grasping and fine alignment, with the cor-

rective motions near the target.

*InternW0 · an end-to-end WAM · 9,000 episodes*

## Which side failed

perceive **5.5%**

Mind **32.8**

reason **27.3%**

Act **37.2**

execute **37.2%**

composition **10.5**

close the loop **10.5%**

other **19.4**

**37**

episode level **19.4%**

*share of failures (%)*

## Model

**InternW0** **WAM**

Shanghai AI Lab

end-to-end board

behavioural profile

## ENFP

*Goalkeeper*

## Under pressure

*success rate (%) by difficulty, bars 0–30%*

13.5 Easy

**Mind**

2.1

Medium

0.5

Hard

20.6 Easy

**Act**

19.5

Medium

12.7

Hard

8.0 Easy

**Mind2Act**

0.8

Medium

0.3

Hard

14.0 Easy

**All tasks**

7.5

Medium

4.5

Hard

*from the failure codes and breakpoints above*

## 2 Memory and preconditions

1,011 memory and 761 precondition failures: 271 of 300 cooking episodes

(CP04) heat before all ingredients are in the pot, and 245 of 298 failed meal-

order episodes (P1) forget the order.

**Change.** a task-state memory and a precondition check: all ingredients in the

pot before HEAT in CP04, and the order checked before hand-over in P1.

**Data to add.** Demonstrations that check the pot before heating, and long

episodes that carry orders and rules across steps.

**Fig. 14. Model profile card of InternW0 (WAM).** Panels as in Fig. 13.

Research preprint

è **Model profile card**

## Results by view

## Where failures break

**34.6%**

**52.7**

**39.0**

**12.0**

**589**

failed

success over all

900 episodes

Mind

Act

Mind2Act

*success rate (%) per view*

*first unrecoverable step*

## First failures

## Where tasks break

grasp failed or not held

A-GRASP **120**

30 of 30 lose control in the lift

**DR4**

fine-control error

A-PRECISION **107**

21 of 30 fail to grasp a jar

**CP04**

misplaced on release

A-PLACE

21 of 30 knock pieces while placing

**PR6**

forgot or misremembered

M-MEMORY

*most frequent failure codes*

*failed episodes stopping there, three tasks*

## Capability profile

30 tasks, 12 capabilities

## Rings

Easy, Medium, Hard outward

## Success (%)

## Mind

0 1+ 10+ 30+ 60+

Mind

Act

M2A

*Mind and Easy rings fill up;*

*DR4 and PR6 stay empty*

## What could help

## 1 Finer grasp and pose tools

Act accounts for 55% of its failures: grasp (120), fine control (107) and place-

ment (47); all 30 lift episodes of DR4 lose control.

**Tools.** grasp-quality feedback and small relative pose moves, so a grasp can

be checked and corrected.

**Library to add.** failed grasps and lifts with the observation that showed the

![Fig. 15](assets/mind2act-world-a-diagnostic-benchmark-for-embodied-mind-physical-action-and-mind-b3b03c50/figure-12.png)

*GPT-6 Astra · an agent · 900 episodes*

## Which side failed

perceive **5.6%**

Mind **30.4**

reason **24.8%**

Act **55.3**

execute **55.3%**

composition **7.1**

close the loop **7.1%**

**55**

other **7.1**

episode level **7.1%**

*share of failures (%)*

## Model

**GPT-6 Astra** **Agent**

OpenAI

agent board

behavioural profile

## ISFJ

*Dispatcher*

## Under pressure

*success rate (%) by difficulty, bars 0–70%*

64.0 Easy

**Mind**

50.0

Medium

44.0

Hard

44.0 Easy

**Act**

39.0

Medium

34.0

Hard

26.0 Easy

**Mind2Act**

7.0

Medium

3.0

Hard

44.7 Easy

**All tasks**

32.0

Medium

27.0

Hard

*from the failure codes and breakpoints above*

## 2 Verify and retry before stopping

Typical tasks stop at one physical step: 21 of 30 cooking episodes (CP04) fail

to grasp a jar and 21 of 30 domino episodes (PR6) knock pieces while placing.

**Tools.** an observation after the tray lift (DR4), the jar grasp (CP04) and each

domino placement (PR6), and a retry before the episode is ended.

**Library to add.** recovered attempts (slip, check, retry) from earlier episodes

**Fig. 15. Model profile card of GPT-6 Astra (agent).** Panels as in Fig. 13. Each task and level has ten episodes,

and the difficulty bars run to 70%.

Research preprint

**E.5 Stop Reasons of Agent Episodes**

Table 18 gives the reasons for which the episodes of the three agents ended, as used in Section 6.2. A stop

by the agent is its own decision to end the episode. The completion flag is set by the environment, not by

the agent. It records how the episode ended and does not imply a full score, which comes from the task

evaluator. The two budget rows count episodes that reach the limit of 150 decisions or of simulated time.

The stop reasons are read from the termination field of each retained episode result. On average, an episode

uses 79.6 decisions for GPT-6 Astra, 111.8 for DeepSeek-V4.1-Flash and about 33 for Gemini-4-Argon.

Number of episodes by stop reason in the *Clean* and *Random*

**Table 18. Stop reasons of agent episodes.**

settings, 450 episodes each.

GPT-6 Astra DeepSeek-V4.1-Flash Gemini-4-Argon

Stop reason Clean Random Clean Random Clean Random

Stopped by the agent

Decision budget exhausted

Physics budget exhausted

Completion flag recorded

Adjudicated manually

Total

**E.6 Behavioral Profiles, Just for Fun**

Each model profile card also carries a four-letter behavioral profile, such as the ENFP of Fig. 10. It

borrows the MBTI format to turn four comparisons of success rates into a code that is easy to remember

and share. Each letter asks one MBTI-style question of a robot policy and answers it with two task groups

of the benchmark (Table 19). The system takes the letter of the group on which it succeeds more often, so

every profile has four letters. Where the two rates differ by less than one percentage point (G0.5’s N and

P), the card keeps the letter and marks the lean as weak. A profile says how a system tends to succeed and

fail, not how well it performs. The numbers behind it are in the quantitative sections of the card.

**Table 19. Definition of the four profile letters.** Each dimension keeps the question that MBTI asks about a

person and answers it with two task groups of the benchmark. The system takes the letter of the group on

which it does better. Letter 1 compares the two single-capability views, and letters 2–4 each compare two task

groups within one view (column *Measured on*).

Dimension Letter In MBTI, a person In Mind2Act World, a policy Measured on

## E

turns outward, to action Act-led: executes better than it reasons Act view

1 Energy I turns inward, to thought Mind-led: reasons better than it executes Mind view

keeps track of *what* each object is S attends to concrete facts E1, E2

2 Information keeps track of *where* things are N attends to the overall pattern S1, S2

## T

decides by objective criteria meets a fixed tolerance (precision) PR1–PR6

3 Decisions F decides by the situation acts as the scene changes (reactivity) DR1–DR4

## J

prefers a settled plan follows its own plan (feedforward) CP01, 03, 05, 07, 10

4 Lifestyle P stays open and adapts lets outcomes set the next step (feedback) CP02, 04, 06, 08, 09

**How the letters are borrowed.** Each MBTI dimension is matched to the closest contrast in the benchmark.

For example, extraverts get things done out in the world and introverts think things over, so a policy that

does better on Act is an E and one that does better on Mind is an I. The other three letters follow Table 19

in the same way. The information letter uses only entity memory (E1, E2) and spatial memory (S1, S2).

The other Mind categories mix several kinds of memory and stay out of the letters.

Research preprint

**Letter 1 Energy**

mbti: *outer world vs inner world*

here: *acting vs reasoning: Act vs Mind*

**Letter 2 Information**

mbti: *concrete facts vs big picture*

here: *what vs where: E1–2 vs S1–2*

## E

## S

Extravert →Act-led *executes better than it reasons*

I Introvert →Mind-led *reasons better than it executes*

Sensing →entity memory *tracks what each object is*

N Intuition →spatial memory *tracks where things are*

**Letter 3 Decisions**

mbti: *objective criteria vs situation*

here: *accuracy vs timing: PR vs DR*

**Letter 4 Lifestyle**

mbti: *settled plan vs staying open*

here: *plan vs outcome: two CP sets*

## T

## J

Thinking →precision *meets a fixed tolerance*

F Feeling →reactivity *responds as the scene changes*

Judging →feedforward *follows its own plan or record*

P Perceiving →feedback *lets outcomes set the next step*

Each MBTI question is asked of a robot policy: 2 × 2 × 2 × **2 = 16 profiles.** Each letter compares a model’s own results on two task sets.

J Judging: follows its own plan or record P Perceiving: lets outcomes set the next step

I ·· J **Feedforward Planner**

I + J ⇒m plans ahead 4 rarely corrects a drifting plan

T precision F reactivity

## ISTJ

## ISFJ

## S

entity

*Bookkeeper*

*Dispatcher*

## INTJ

## INFJ

## N

spatial

*Chess Player*

*Navigator*

E ·· J **Procedural Executor**

E + J ⇒m fixed, repetitive procedures 4 changing facts or rules

T precision F reactivity

## ESTJ

## ESFJ

## S

entity

*Assembler*

*Line Expert*

## ENTJ

## ENFJ

## N

spatial

*Engineer*

*Conductor*

I ·· P **Feedback Adapter**

I + P ⇒m corrects from what it sees 4 long, one-shot sequences

T precision F reactivity

## ISTP

## ISFP

## S

entity

*Inspector*

*Scout*

## INTP

## INFP

## N

spatial

*Surveyor*

*Pathfinder*

E ·· P **Servo Responder**

E + P ⇒m quick, fine adjustment 4 multi-step memory, planning

T precision F reactivity

## ESTP

## ESFP

## S

entity

*Fixer*

*Acrobat*

## ENTP

## ENFP

## N

spatial

*Tuner*

*Goalkeeper*

**Reading a code.** INTJ (Chess Player) = I reasons better than it executes + N tracks where things are + T accurate motion + J follows its own plan.

*Profiles describe relative tendencies across task sets; they do not measure overall ability and are not human MBTI personalities.*

**Fig. 16. The sixteen behavioral profiles.** Each letter keeps the question that MBTI asks about a person (top: energy,

information, decisions, lifestyle) and answers it with two task groups of the benchmark. Each letter keeps its color

wherever it appears. Letter 1 compares the Act and Mind views, and letters 2–4 each compare two task groups within

one view, giving 2×2×2×2 = 16 profiles. The first and last letters define the four families, and each family box gives

a playful reading of its two letters as a strength (m) and a weak spot (4). Within a family, rows give the memory

letter (S/N) and columns the execution letter (T/F). Codes, nicknames and pixel characters follow the project website.

As in MBTI, the first and last letters sort the codes into four families. *Feedforward Planners* (I ·· J) think

more than they do and stick to a plan made in advance. *Feedback Adapters* (I ·· P) think more than they

do and correct course step by step. *Procedural Executors* (E ·· J) do more than they think and follow a

fixed routine. *Servo Responders* (E ·· P) have steady hands that adjust as the scene changes. The middle

letters add the details: what the system remembers better (S or N) and whether its hands are more accurate

(T) or more timely (F). Since every end-to-end policy evaluated here succeeds more often on Act than

on Mind (Table 4), all of them start with E, while GPT-6 Astra starts with I.

**Meet the three diagnosed systems.** InternW0 is an **ENFP**, a Goalkeeper among the Servo Responders,

and holds all four letters firmly: it succeeds more often on Act than on Mind (17.6% against 5.4%), on

spatial than on entity memory (5.3% against 0.2%), on dynamic response than on precise execution (31.8%

against 8.1%), and on feedback-driven than on plan-driven workflows (5.6% against 0.5%). G0.5 is an

ENFP too, though only just on the memory and lifestyle letters (0.0% against 0.8%, and 2.1% against

2.5%). GPT-6 Astra is an **ISFJ**, a Dispatcher among the Feedforward Planners: Mind-led (52.7% against

39.0% on Act), better at entity than spatial memory (68.3% against 61.7%), more successful on dynamic

response than on precise execution (61.7% against 23.9%, though its F says only that the timed tasks go

Research preprint

better than the precision tasks, not that it reacts fast), and better on plan-driven than on feedback-driven

workflows (16.0% against 8.0%). In short, the two Goalkeepers do relatively best on dynamic response,

and the Dispatcher completes plan-driven workflows twice as often as feedback-driven ones.

## F Task Details

This appendix is the reference for the tasks. It explains where they come from, what each one asks, and

how it gets harder. Mind tasks emphasize retaining information and selecting actions, Act tasks emphasize

physical precision and timely response, and Mind2Act tasks combine remembered or inferred task state

with execution outcomes that constrain subsequent actions. Table 20 lists all thirty tasks. Every task has

50 demonstrations per level (4,500 in total) and is covered by all nine evaluated systems (Table 5).

The three levels describe changes in task demands rather than a calibrated difficulty ranking. Demonstra-

tion and evaluation seeds are disjoint. The common observation and scoring protocol in Section 4

applies throughout.

**F.1 From Real-World Requirements to Tasks**

Each task is built from a requirement that makes a real activity hard for a robot. Table 20 names, for every

task, the real-world source it is built from, its capability category (for Mind2Act, the demand pairing) and the

variables raised with difficulty. Fig. 17 groups the same tasks into the five application domains of Table 2.

![Fig. 17](assets/mind2act-world-a-diagnostic-benchmark-for-embodied-mind-physical-action-and-mind-b3b03c50/figure-13.png)

**Fig. 17. Tasks grouped by application domain.** Each task sits under the domain whose real-world requirement

it is built from. The color of each task ID gives its view.

Research preprint

**Table 20. Task summary of Mind2Act World.** Each view contains ten tasks, and every task has Easy, Medium,

and Hard levels. *Source* names the real-world requirement each task is built from; Table 2 groups the tasks by

application domain. The last column gives the capability category (for Mind2Act, the memory or inference demand

↔the execution demand) and, after the semicolon, the main variables raised with difficulty. Instructions and

success conditions are given on the task cards (Appendix F.2).

## View ID Task

**Source** **Category or demand pairing; difficulty variables**

E1 Repeated-item recognition Part inspection Entity memory; batches and objects

E2 Object-coded keypad Calculation from a Entity memory (object-value bindings); bindings, expression arithmetic reference length, repeats

F1 Unknown button mapping Unfamiliar control panels Feedback-rule learning; grid size and route length

F2 Mastermind-style trial Feedback-rule learning (hidden arrangement); blocks and Color-block arrangement by feedback submission budget

P1 Incremental meal orders Food-service orders Process memory; containers, deposits, and new orders

P2 Steamer-stack order Dim-sum steamer service Process memory (layer order); layers and distractor steamers restoration

*Mind*

S1 Tray-layout restoration Tray and station setup Spatial memory; rotation segments and reversals

S2 Hidden-hazard navigation Remembered safe routes Spatial memory (hidden map); board size and hazard cells

M1 Workpiece tracking and Workpiece routing Integrated memory; exchanges and repeated visits route replay

M2 Card-matching game Memory card game Integrated memory (pattern-location pairs); 2/4/8 pairs

DR1 Conveyor pickup Conveyor picking Dynamic response; number of parcels

DR2 Light-cued response Signal-light operation Dynamic response; response window

DR3 Timed passage through Interlocked access doors Dynamic response; open window, second gate cyclic gates

DR4 Tray carrying with loose Serving trays Dynamic response (stability); balls, pillars, allowed drift balls

*Act*

PR1 Resistance adjustment Instrument adjustment Precise execution; tick resolution, interpolation and tolerance

PR2 Voltage setting Instrument adjustment Precise execution; tick resolution, interpolation and tolerance

PR3 Pen tracing Tool-guided contact Precise execution; path curvature

PR4 Cloth folding and flat Folding linens Precise execution (deformable); fold type and outline placement

PR5 Oriented stamping Document stamping Precise execution (tool orientation); frame size and angle tolerance

PR6 Domino chain to a bell Domino setup Precise execution (placement for a physical chain); dominoes and size variation

Remaining demand ↔conveyor interception; orders,

CP01 Conveyor meal assembly Meal assembly line meal-tray stack Layout bindings, device state ↔placement on a rotating

CP02 Rotating-cake decoration Food decoration surface; macarons, rotation speed, box, turntable and cover

steps Loading progress, gear ↔moving-slot insertion; plates,

CP03 Moving-rack loading Dish-rack loading speed, clearance Recipe order, added ingredients ↔bimanual jar handling,

CP04 Temperature-controlled Cooking with appliances cooking thermal feedback; ingredients, drawer and pot cover, keep-warm window Note sequence ↔effective strikes with tools; keys, sequence

CP05 Piano replay Sequence reproduction length, mallets, volume Mass inferred from beam deflection ↔placing weights,

CP06 Produce weighing on a Weighing goods balance sliding rider; items, tolerance band Material selection and build plan ↔stacking and fitting parts; Construction with limited

CP07 Bridge building for a toy car stock span, stock, distractors Remembered blueprint, actual layer state ↔supported

CP08 Block structure from a Assembly from drawings shown blueprint stacking, rework; blocks, layers, distractors Remembered original, current board ↔bimanual erasing,

CP09 Whiteboard restoration Restoring a drawn board uncapping, redrawing; strokes, colors Color rule, predicted trajectory ↔timed blocker placement;

CP10 Return or dodge incoming Paddle ball game balls balls, rebounds, countdown

*Mind2Act*

Research preprint

**F.2 Task Cards**

Each card shows four frames from one expert recording. The frames illustrate the task and may come

from a lower level than the listed instruction. The card also gives the English instruction as stored in the

demonstrations (the Hard-level text where the levels differ, with a per-episode target inserted in PR1 and

PR2), the condition for final success, and the Easy/Medium/Hard configuration. The category follows

Section 3. Success is evaluated on simulator states and events, some of them checked throughout the

episode. A note in parentheses gives events that are irreversible or unscored. Every task is used for both

training and evaluation, with 50 demonstrations per task and level (Section 3.4.2). The score values of

each task and level are listed on the task pages of the project website.

## Mind tasks

Ten tasks that test memory and reasoning with routine execution.

**E1 Repeated-item recognition** *Entity memory*

**Instruction.** *Hard:* Observe and remember each batch of

items. After the first batch, place the one item that appeared in

any of the previous five batches into the submission tray.

**Success.** Every repeated item stably deposited in its

submission tray (first batch is observation-only).

**E / M / H.** 3/5/7 batches, 4/4/6 objects per batch and 2/4/6

submissions. Repeats come from the previous 1, up to 3, or up

to 5 batches.

**E2 Object-coded keypad arithmetic** *Entity memory*

**F1 Unknown button mapping**

**F2 Color-block arrangement by feedback**

Research preprint

**Instruction.** Observe the visible entity-value associations,

remember them, decode the physical expression, and enter its

exact result using only the closed gripper fingertips on the

nine keys.

**Success.** All digits of the exact result entered in order after

effective press-release, with no wrong, missing or extra press.

**E / M / H.** 3/4/6 object-value bindings shown, then hidden;

the board then shows an arithmetic expression over the same

objects (Medium and Hard repeat objects), whose result is

typed on keys 1–9.

*Feedback-rule learning*

**Instruction.** *Hard:* Probe the four unmarked buttons and

remember how each moves the slider. After the slider resets

and the goal appears, reach the visible goal on the 4 by 4 grid

using the fewest presses.

**Success.** Slider reaches the visible goal after the slider reset.

A held button does not retrigger, and out-of-bounds input has

no effect.

**E / M / H.** A linear track, a 3 by 3 grid, or a 4 by 4 grid, with

2/4/4 buttons. Shortest routes are 1–3/2–3/4–6 steps.

Exploration cost is recorded separately.

*Feedback-rule learning*

**Instruction.** Place one colored block in each slot, then press

and release the confirmation button on the right. The brief

feedback gives the number of correct positions. Infer the

hidden permutation in as few attempts as possible.

**Success.** Correct arrangement found within the submission

budget: one released, supported block per slot, stable ≥0.5 s,

then button released (press on an incomplete layout is not a

submission).

**E / M / H.** 3/4/5 blocks and slots; 5/6/7 valid submissions.

**P1 Incremental meal orders** *Process memory*

**Instruction.** *Hard:* Remember the initial orders and two

additional orders shown later. Place all requested ingredients

into the indicated containers; each additional order adds to

earlier demand.

**Success.** Each container holds exactly the requested types and

quantities.

**E / M / H.** 2/2/3 containers and 4/5/7 deposits. All levels start

with two orders requesting four items. Later additions are

none, one order adding one item, or two orders adding two

and one items.

**P2 Steamer-stack order restoration** *Process memory*

**Instruction.** *Hard:* Remove the lid, remember the dim sum

order as you unstack the baskets from top to bottom onto the

mats, then restack them in the same order from bottom to top

on the left steamer pot and replace the lid without using any

distractor baskets.

**Success.** Correct original baskets restacked in original order

on the left pot, stable, lid placed; the final stack holds no extra

basket (setting one aside temporarily is allowed).

**E / M / H.** 3/4/4 layers to restore; 0/0/2 distractor baskets that

look the same outside but hold different dumplings.

**S1 Tray-layout restoration** *Spatial memory*

**Instruction.** Remember the four colored slots, observe the

carousel rotation, then place each colored block into its

original matching slot after the carousel stops.

**Success.** All four blocks in their original tray-relative cells.

**E / M / H.** 1–2 slow rotation segments in one direction, 3–4

segments with reversals, or 5–6 faster segments with repeated

reversals. All levels use four colors, four placements and the

same placement tolerances.

**S2 Hidden-hazard navigation** *Spatial memory*

**M1 Workpiece tracking and route replay**

Research preprint

**Instruction.** Remember the briefly lit forbidden cells. Press

and release the arrow buttons to move one cell per press.

Reach the ring without entering a forbidden cell or leaving the

board. Do not touch the slider.

**Success.** Slider supported and inside the board throughout,

never touching a hazard, fully in the goal and stable ≥0.5 s

(any hazard contact or leaving the board precludes success).

**E / M / H.** 4 × 4/5 × 5/6 × 6 boards with 3/7/12 hazard cells;

shortest routes of 6/10/14 steps in the first instance.

*Integrated memory*

**Instruction.** Remember the target location and station route.

Track the target through the cover exchanges, uncover it, and

move it through the required stations in order.

**Success.** Target retrieved and initial station plus visits

replayed in order, each placement released and stable

(temporary tabletop placements do not count).

**E / M / H.** 4/4/6 stations and 3/5/7 exchanges, including 0/1/2

exchanges unrelated to the target. Replay requires 4/5/6

placements. Medium and Hard include at least one and two

revisits, respectively.

**M2 Card-matching game** *Integrated memory*

## Act tasks

**Instruction.** Press and release a card’s yellow button to turn it

face up, revealing at most two unmatched cards at a time.

Matching pictures stay face up; mismatches turn face down

automatically. Wait until the flip or pair result finishes before

selecting another card. Remember the pictures and their

positions and match every pair.

**Success.** All pairs matched and held face-up (mismatches are

exploration, not failure).

**E / M / H.** 2 × 2/2 × 4/4 × 4 layouts with 2/4/8 pairs.

Ten tasks that test timing and precision, with the operation stated in the instruction.

**DR1 Conveyor pickup** *Dynamic response*

**Instruction.** *Hard:* Pick up all 7 packages on the conveyor

belt and place them in the central collection tray.

**Success.** All required packages stably deposited within

budget, none missed (a package that leaves the reach region

counts as missed).

**E / M / H.** 3/5/7 packages arrive on the conveyor, and all of

them must be collected into the central tray.

**DR2 Light-cued response** *Dynamic response*

**Instruction.** *Hard:* Press the currently illuminated button

within 2.6 seconds and release within 1 second. Respond

correctly to all 10 cues; never press an unlit button.

**Success.** Ten correct press-release events, each released

within 1 s. A repeated cue needs a separate event.

**E / M / H.** Cue-to-press deadlines are 4.0/3.2/2.6 s. Button

geometry, ten-cue count and release timing stay fixed.

**DR3 Timed passage through cyclic gates** *Dynamic response*

**DR4 Tray carrying with loose balls**

Research preprint

**Instruction.** *Hard:* Grasp the eraser, time the moving gates,

and pass through the blue then the orange opening to place the

eraser stably in the green tray behind them. Withdraw the

whole gripper past the outer gate before they close. Do not

touch any gate, frame or rail.

**Success.** The eraser is carried through each open gate in order

and left supported in the tray. Dropping or throwing it into the

tray earns only the gate-passage credit. When a gate first

closes after the eraser has passed, both arms must be clear of

its passage on the near side (arm contact with a gate, frame or

rail during that closure precludes success).

**E / M / H.** One gate fully open for 6.6/6.0 s per 11.2/10.6 s

cycle on Easy/Medium; on Hard, two gates with 18.4 s and

9.2 s cycles whose shared openings alternate between 3.6 s,

too short for the measured 5.1 s action chain, and 6.4 s.

*Dynamic response (stability)*

**Instruction.** *Hard:* Carry the tray of four balls by its handle

from START to DESTINATION around the two staggered

columns, keeping each ball inside its marked circle. Set the

tray down stably, release it and retreat. Do not touch the balls

or hit anything.

**Success.** All balls stay on the tray and inside their circles

throughout; tray delivered within 20 mm, vertical error

*\<*3 mm, released, stable for the last 2 s (a ball leaving its circle,

with 0.5 mm tolerance, is a latched failure).

**E / M / H.** 2/3/4 balls, 0/1/2 pillars, and allowed drift radii of

30/25/20 mm.

**PR1 Resistance adjustment** *Precise execution*

**Instruction.** Adjust the resistance between the left terminal

and wiper to *𝑅*Ω, then release the slider and keep that reading

for 0.5 seconds. *(𝑅per episode.)*

**Success.** Reading within ±0.2/0.15/0.12 Ω, held for 0.5 s after

release.

**E / M / H.** One target per episode on a numbered major tick,

an unnumbered minor tick, or between minor ticks: 7/21/21

distinct targets, e.g. 10/16/35.75 Ω.

**PR2 Voltage setting** *Precise execution*

**Instruction.** Adjust the output voltage to *𝑉*V, then release

the knob and keep that reading for 1 second. *(𝑉per episode.)*

**Success.** Reading within ±1/0.5/0.5 V for 1 s after release.

**E / M / H.** One target per episode on a numbered major tick,

an unnumbered minor tick, or between minor ticks: 12/33/33

distinct targets, e.g. 160/165/147 V.

**PR3 Pen tracing** *Precise execution*

**Instruction.** Grasp the marker and trace the complete visible

path, then lift.

**Success.** At least 98% of the reference path lies within 3 mm

of ink and the RMS distance from the ink to the path is at most

2 mm. Only ink from actual contact counts.

**E / M / H.** A straight line, an S curve with two half-waves, or

a curve with four half-waves. All paths are 350 mm long with

±3 mm centerline tolerance. Curved paths have minimum

radii of about 54/25 mm.

**PR4 Cloth folding and flat placement** *Precise execution*

**PR5 Oriented stamping**

Research preprint

**Instruction.** *Hard:* Fold the hexagonal cloth once into the

displayed trapezoid, align its paired edges, release it fully and

leave it stable.

**Success.** Required fold made, layers and corners aligned

within tolerance, inside the target frame, released and lying

flat and stable.

**E / M / H.** Midline fold into a two-layer rectangle; diagonal

fold into a two-layer triangle; a single fold of a hexagon along

its symmetry axis into a two-layer trapezoid. All pieces have

the same area (400 cm2), mass, and material.

*Precise execution*

**Instruction.** Pick up square stamp A and stamp once, fully

inside the blue box, with its arrow aligned to the target arrow.

Do not drag or stamp twice. Return the stamp to its holder in

its original orientation and release it.

**Success.** Exactly one imprint with all four rotated corners

inside the frame and arrow within tolerance, no smear; stamp

returned, gripper withdrawn. The arrow defines the

orientation over the full 360°.

**E / M / H.** Frames of 100/80/74 mm and orientation

tolerances of ±5◦/±2◦/±1◦; targets sampled from 8/32/320

directions; minimum centered margins of 14.6/4.6/1.6 mm.

**PR6 Domino chain to a bell** *Precise execution*

**Mind2Act tasks**

**Instruction.** Stand the dominos anywhere inside the

continuous curve band, in order along the curve. Push the first

one so the chain of contacts rings the bell. Repair fallen or

stalled segments using as few pushes as possible.

**Success.** Dominoes released and held in the same valid order

for 0.5 s, the first one pushed, and the chain falling along the

band to strike the bell.

**E / M / H.** 5/7/9 dominoes; heights of 10.24

(uniform)/8.32–12.00/7.68–13.44 cm; band spans of

41.3/57.3/76.1 cm.

Ten tasks that combine remembered state and physical outcomes in one loop.

**CP01 Conveyor meal assembly** *Cumulative progress*

**Instruction.** At the start, watch the reference meal trays pass

on the conveyor and remember the three food types on each.

Then prepare the corresponding empty meal trays on the table

and fill each with the same three food types from the

continuously moving supply.

**Success.** All requested foods stably in the correct meal trays;

Medium and Hard also require the meal trays retrieved from

the stack (no recirculation or replacement supply).

**E / M / H.** 1/2/3 orders with 3/6/9 food items. Easy provides

one meal tray. Medium and Hard require retrieving 2 and 3

meal trays from the left stack, respectively. Belt speed remains

0.025 m/s across all levels.

**CP02 Rotating-cake decoration** *Prerequisites and repair*

**CP03 Moving-rack loading**

Research preprint

**Instruction.** *Hard:* Remember each macaron and its place on

the still cake shown for three seconds. Open the

ingredient-box lid, press the green button and recreate the

arrangement as the cake rotates. Then press the red button,

wait for the cake to stop, and place the cake cover over it.

**Success.** Full layout placed and all preparation and cleanup

steps done; Hard also requires the turntable stopped and at rest

before the cover is placed.

**E / M / H.** 4/6/6 macarons at speeds of 12/20/28◦/s. Easy

starts open and running. Medium and Hard add opening the

box lid and pressing the green button. Hard also adds the

stopping and covering sequence.

*Cumulative progress*

**Instruction.** *Hard:* Load 7 upright plates into the moving

empty slots without disturbing other plates. Tilt the lever fully

toward the back of the machine, away from the robot, release

it, then press the green button before loading.

**Success.** Every plate supported by both side supports and the

base, earlier plates undisturbed.

**E / M / H.** 3/5/7 plates at 12/16/20 mm/s. All levels start with

the green button; Medium first sets the lever upright in the

middle, Hard tilts it fully back. Support gaps are

approximately 36.5/30.5/26.5 mm. Hard reverses direction

with a 0.6 s end transition while insertions occur at cruise

speed.

**CP04 Temperature-controlled cooking** *Feedback-driven adjustment*

**Instruction.** *Hard:* Open the drawer. Pour each required jar

into the pot in the remembered recipe order, returning jars

upright and caps to the tray, then cover the pot. Turn the black

knob to HEAT and press the green button; within 2 s after

80 °C, switch to KEEP WARM, then press it again.

**Success.** Ingredients added in remembered order before

HEAT, KEEP WARM selected within the window before

shutdown, and jars and caps returned; Medium and Hard also

require the drawer opened and the pot covered.

**E / M / H.** 2/2/3 ordered ingredients from four jars, and HEAT

must be switched to KEEP WARM within 4/3/2 s after the pot

reaches 80 °C (green band up to 90/87.5/85 °C). All levels

return the jars upright and their caps to the tray; Medium and

Hard add opening the drawer and covering the pot. Geometric

tolerances remain unchanged.

**CP05 Piano replay** *Sequence and plan execution*

**Instruction.** *Hard:* Set volume to MAX and release the slider.

Pick up both side mallets, press the triangle-marked button

and watch the demonstration while holding both, then

reproduce the twelve key presses in order using either mallet.

Return and release both mallets, release all keys, withdraw

your arms, and keep volume at MAX.

**Success.** Effective strikes in the remembered sequence

(rhythm need not match), mallets returned and arms

withdrawn; Hard also requires the volume kept at MAX.

**E / M / H.** 7/14/21 candidate keys, 8/8/12 events and 1/2/2

mallets. Easy uses the central mallet; Medium and Hard pick

up and return both side mallets together, and Hard also sets

the volume slider from MIN to MAX and keeps it there.

Either mallet may strike.

**CP06 Produce weighing on a balance** *Feedback-driven adjustment*

**CP07 Bridge building for a toy car**

Research preprint

**Instruction.** *Hard:* With the empty scale stable, press ZERO.

Move all fruit and vegetables from the left tray onto the left

scale pan. Balance the scale using the weights on the right and

by physically moving the sliding weight, then release them

and keep the pointer in the green zone.

**Success.** All produce on the left pan, the weights needed for

balance on the right pan, nothing dropped, and the pointer

inside the green zone and stable for 1 s; Medium and Hard

also require ZERO pressed on the empty scale, and Hard the

sliding weight at its target position.

**E / M / H.** 1/2/3 produce items; Medium and Hard first press

ZERO on the empty scale; weight sets of

2 × 50+2 × 100 g/50–400 g/50–400 g, with a 0–40 g sliding

weight added on Hard; green zones of ±10/±8/±5 g; 9/16/80

candidate states, with a unique solution on Hard.

*Sequence and plan execution*

**Instruction.** *Hard:* Build a stable bridge across the gap with

continuous wheel paths on both sides. Choose suitable pieces

by shape and size from the stock, which includes extra blocks,

and leave unused blocks aside. Release the bridge pieces, then

press and release the button and let the car drive across to the

opposite bank.

**Success.** Piers, caps and deck stably in place, button triggered,

car upright and across the finish (unused distractor stock

allowed).

**E / M / H.** River widths of 18/28/36 cm; 1 pier and 2 spans/2

piers and 3 spans/2 unequal piers, sloped spans, and U-shaped

ramp supports; stock of 8/18/28 pieces, of which 8/13/13 are

needed.

**CP08 Block structure from a shown blueprint** *Prerequisites and repair*

**Instruction.** *Hard:* Remember the briefly shown front view,

then build the structure from memory, centred in the marked

area and aligned with the table reference line. If the base is

misplaced, move the beam above it aside and rebuild; put the

roof ridge-up on the cylinders. Use only reference-colour

blocks and release everything.

**Success.** Colors, shapes, positions, orientation and support

match the blueprint; beam and roof each borne by two blocks;

stable 1 s (Hard 5 s) after release (holding the structure up

does not count; 90◦roof error rejected).

**E / M / H.** 3 cuboids in 2 layers/3 cuboids and 1 cylinder in 3

layers/6 blocks in 4 layers with a prism roof; 0/1/2 distractors;

6/4/4 mm tolerance; 1/1/5 s hold after release.

**CP09 Whiteboard restoration** *Prerequisites and repair*

**Instruction.** *Hard:* Remember the briefly shown original

drawing on the whiteboard. Erase the added strokes, uncap

the pens of the colors needed, and redraw any original strokes

you erased, so the board matches the original.

**Success.** Final board matches the original in color, shape and

layout: extra strokes removed, over-erased parts redrawn;

Medium/Hard include uncapping.

**E / M / H.** 2/3/4 original elements in 1/2/3 colors; added

strokes of one line/a long and a short crossing line/two long

lines and an extra circle. The board starts on a raised stand;

the reference procedure first lays it flat on the table, though

only the final board is scored.

**CP10 Return or dodge incoming balls** *Predictive decision*

Research preprint

**Instruction.** Predict each ball from the launcher’s settled aim.

After two practice balls, use the sliding blocker to return every

white ball to the far net and let every red ball pass untouched

into the near net. Wait for each ball to settle before the next

shot.

**Success.** Every scored ball correct: white returned to the far

net, red cleared into the near net (two practice balls unscored).

**E / M / H.** 5/8/12 scored balls, of which 2/4/6 are red; shots

(direct/single-bounce/double-bounce) of 3/2/0 on Easy, 2/4/2

on Medium and 2/5/5 on Hard; countdowns of 4/3/2 s.
