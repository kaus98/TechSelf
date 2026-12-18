---
title: "EmbodiVerse: Benchmarking General Physical Intelligence for Open-World Embodiments"
source: "Hugging Face Daily & Monthly Papers"
source_id: "huggingface-papers"
category: "paper"
url: "https://arxiv.org/pdf/2612.04362"
author: ""
published: "2026"
fetched_at: "2026-12-17T10:01:32+00:00"
tags: []
---

# EmbodiVerse: Benchmarking General Physical Intelligence for Open-World Embodiments

_Original: https://arxiv.org/pdf/2612.04362_

December 2026 **EmbodiVerse: Benchmarking General Physical** **Intelligence for Open-World Embodiments**

**Chengyang Li**1,12\***, Bai Xu**1\***, Chi Su**1,21\***, Anqi Li**1,21**, Haowen Sun**1,20**, Kui Wu**1**, Li Lin**1**, Yiming Shi**1,20, **Jinshan Ren**1**, Fengrui Tian**19**, Chenhao Li**7**, Maximilian Schmitz**6**, Zhiyang Dou**5**, Zhen Wu**22**, Zihan Wang**4, **Shuangyu Xie**4**, Kaiyuan Chen**4**, Yuxin Chen**4**, Thomas Tian**2**, Boris Ivanovic**2**, Yi Ru Wang**3,10**, Kolento Hou**15, **Yuxuan Kuang**23**, Xiangtong Yao**9**, Yi Xie**13**, Jiahui Lei**16**, Wentao Zhu**12**, Yizhou Wang**21**, Mingsheng Long**20, **Yueqi Duan**20**, Mingyu Ding**17**, Alois Knoll**11**, Jan Peters**18**, Danica Kragic**8**, Aude Billard**6**, Robert Katzschmann**7, **Dhruv Shah**14**, Wojciech Matusik**5**, Marco Pavone**2,22**, Abhishek Gupta**10**, Dieter Fox**3,10**, Masayoshi Tomizuka**4, **Ken Goldberg**4**, Jitendra Malik**4**, Zhaoshuo Li**2**, C. Karen Liu**22**, Jiajun Wu**22**, Jianfei Yang**9**, Shuran Song**22, **Linxi “Jim” Fan**2**, Ming-Yu Liu**2**, Pieter Abbeel**4**, Jialong Wu**1,20**, Fangfu Liu**1,20**, Jiangran Lyu**1,21†

1MirroS, 2NVIDIA, 3Allen Institute for AI, 4University of California, Berkeley, 5Massachusetts Institute of Technology, 6EPFL, 7ETH Zurich, 8KTH Royal Institute of Technology, 9Nanyang Technological University, Singapore, 10University of Washington, 11Technical University of Munich, 12Eastern Institute of Technology, Ningbo, 13Duke-NUS Medical School, 14Princeton University, 15New York University, 16Zhejiang University, 17University of North Carolina at Chapel Hill, 18Technical University of Darmstadt, 19University of Pennsylvania, 20Tsinghua University, 21Peking University, 22Stanford University, 23Carnegie Mellon University

`https://embodiverse.github.io`

***Figure** 1: EmbodiVerse spans a broad spectrum of open-world embodiments and practical physical tasks.*

**Abstract.** Existing benchmarks for physical AI remain concentrated on a narrow range of robotic platforms and activities, limiting their ability to assess unfamiliar embodiment use in unexpected conditions. We introduce EmbodiVerse, the first large-scale benchmark focused on open-world embodiments and task scenarios. It comprises 1,000 tasks spanning 143 embodiments, derived from real-world scenarios and constructed through a comprehensive real-to-sim pipeline. Beyond ideal operating conditions, EmbodiVerse incorporates disruptions encountered in practical deployment, evaluating adaptation to missing configuration information, sensor faults, and actuator faults. Extensive experiments reveal emerging embodiment awareness and online identification as frontier foundation models perform manipulation and locomotion across diverse morphologies. Yet translating this understanding into reliable, safe action remains challenging for precise contact control and continuous dynamic stabilization. By open-sourcing EmbodiVerse, we provide a shared platform for advancing physical AI in the open world.

\* Equal contribution † Project Lead

EmbodiVerse: Benchmarking General Physical Intelligence for Open-World Embodiments

## 1. Introduction

Frontier AI models \[1–5\] have recently demonstrated the ability to reason about and interact with the physical world \[6–11\]. Advancing this emerging physical intelligence requires benchmarks that systematically assess how well these capabilities generalize. While existing benchmarks increasingly test generalization to unseen objects, scenes, and instructions \[12–20\], they primarily evaluate a limited range of robotic embodiments, such as tabletop arms, mobile manipulators, and humanoids \[21, 22\]. Moreover, their evaluations largely assume ideal operating conditions, overlooking challenges encountered during practical deployment such as sensor faults \[23\], actuator faults \[24–26\], and other disruptions \[27\].

We argue that general physical intelligence \[28–30\] should generalize beyond typical laboratory settings to a wider range of real-world embodiments and physical tasks, from cranes operating on construction sites to robots performing underwater maintenance and surgery \[31–36\]. It should also enable agents to detect and adapt to changes in their embodiments and use interaction feedback to operate reliably under imperfect conditions. However, our community still lacks a systematic benchmark to evaluate how well current models generalize and adapt in these settings and better understand their limitations.

To this end, we introduce **EmbodiVerse** (Fig. 1), the first large-scale realistic simulation benchmark that moves physical intelligence evaluation beyond laboratory robots to open-world embodiments, practical physical tasks, and deployment disruptions. The benchmark has three key features. **(I) Open-world** **Coverage.** EmbodiVerse comprises **1,000 tasks spanning 143 embodiments across five application** **domains**: engineering, transport, services, agriculture, and science. It captures the rich diversity of real-world physical intelligence in embodiment morphologies \[37–39\], sensing and control mechanisms, physical interactions, and operating environments. **(II) Real-world Grounding.** All tasks are derived from real-world scenarios, which we construct through a comprehensive real-to-sim pipeline integrating physics simulation \[40\] and photorealistic rendering \[41\]. The resulting environments and tasks undergo rigorous validation of physical fidelity and task feasibility. **(III) Disruption Testing.** We introduce *embodiment disruptions* that limit access to embodiment model files, degrade sensor feedback, or alter command execution. These disruptions are applied individually or in pairs while keeping task goals fixed, enabling systematic evaluation of online adaptation. To support evaluation across different settings, EmbodiVerse provides a unified interface \[42\] and sandbox with three control modes \[11\].

Through extensive experiments on EmbodiVerse, we systematically characterize the physical capabilities and limitations of frontier foundation models. We evaluate foundation models on two subsets of EmbodiVerse under nominal conditions and assess how they identify and adapt to embodiment disruptions. Success rates peak at **47.0%** in the nominal evaluations and **35.7%** in the disruption evaluation. In these evaluations, foundation models show emerging cross-embodiment competence yet remain far from reliable execution. Closer analysis of model behavior yields three key findings:

- **Frontier foundation models exhibit emerging general embodiment awareness and online** **identification capabilities.** They are capable of integrating multi-view observations, joint states, and force feedback to understand body-environment relations, and actively probing control mappings to calibrate approximate kinematic models. Such capabilities have not been systematically demonstrated in vision-language-action models (VLAs) or world action models (WAMs) \[43–48\].

- **Frontier foundation models adapt manipulation and locomotion to diverse morphologies, but** **struggle with high-frequency stabilization.** They assign functional roles to fingers and control both hands with coupled actuation and soft robots \[49, 50\], yet struggle to sustain rapid attitude and balance corrections in aerial vehicles \[51–53\] and humanoids \[54\].

EmbodiVerse: Benchmarking General Physical Intelligence for Open-World Embodiments

(a) Embodiments and their tasks

(b) Task instructions

open a laptop

Industrial robot arm

Underwater robot

Weld steel plates Unload steel blanks

Reconnect a water hose Recover a discarded net

land in a rocky field

unload a shipboard container

dispense titrant

Surgical robot

Humanoid robot

Apply a vascular clip

clean the plate

Pour milk

Utility helicopter

pick ripe peaches

Tower crane Deliver cement upstairs Seat a precast wall panel

Fight forest fires Carry a container Install a tower section

follow port dispatch orders

143 embodiments

press-fit a bearing

collect litter

Three-fingered hand

Inspection crawler

tighten flange bolts

Insert a D-shaped pin

Inspect generator defects

shelve a book

Road roller Compact a road base Board a transport trailer

Sewing machine

cut weeds between crop rows

Sew a straight seam

couple a semitrailer

Container ship

transfer the jellyfish specimen

Orchard harvester

Berth at a quay

harvest strawberries

Pick apples

place solar modules

Mars rover

Forestry harvester

Collect a soil sample

position a rock analyzer

clean fish-farm nets

pick ripe cherries

wipe the sink counter

deliver a loaded pallet

paint the wall

replace a railway sleeper

collect floating litter

cut a banana

cut logs to length

position a mug at mouth level

harvest ripe tomatoes

store a pallet

collect a regolith sample

set the dining table

pour water

demolish a wall section

lift a container

load shipboard cargo

bring a survivor ashore

seal sampling chambers

measure sediment profiles unload bulk cargo

pave along a curb

retract a tissue flap

ventilate a smoky room

harvest green bean pods

restore subsea hydraulic power

lift a steel plate

deploy a seismic station

mist the basil leaves

film fish at a cleaning station

add reagent to a test tube

install facade glazing

load rail freight

spot-spray weeds

cut rebar

screen mixed aggregate

load logs onto a truck bed

sort parcels by label

load the dishwasher

clear a conveyor jam

secure solar panels

shelve a loaded pallet

start a coffee machine

sand veneer

prune a marked branch

tow a tool cart

administer a back massage

inspect split bark install a roof bolt

pick a ripe blueberry

incise tissue

seat a screw cut an internal thread

plow snow

test a check valve

stack containers

tamp the railway ballast

fold the garment

drill anchor holes

deposit a sample tube

push back an aircraft

install a power module

pack a lunchbox

backfill a trench

level the seabed station

patch a fish-cage net

![Figure 2](assets/embodiverse-benchmarking-general-physical-intelligence-for-open-world-embodiment-a00ece37/figure-01.png)

***Figure** 2: **Open-world embodiments and diverse tasks.** (a) Open-world embodiments with their task examples colored by application domain. (b) Diverse tasks across operating scenarios.*

- **Frontier foundation models exhibit stronger capabilities in understanding and planning than** **in reliable and safe execution.** They recognize object affordances but often fail at precise geometric alignment and contact-rich manipulation \[55, 56\], owing to inaccurate state estimation, poor action-consequence prediction, and limited physical safety awareness \[57\].

We envision future foundation models becoming increasingly capable of operating diverse physical systems. Realizing this vision requires more interaction data \[58\] across diverse embodiments, tasks, and disruptions \[59\] to improve generalization, online adaptation, and control reliability. By open-sourcing EmbodiVerse, we provide a shared platform for AI researchers, roboticists, and domain experts to develop realistic tasks, evaluate emerging capabilities, and share insights from both successes and failures.

## 2. Benchmark Design and Construction

EmbodiVerse aims to evaluate the ability of foundation models to perform real-world tasks across diverse embodiments and domains. We construct and validate realistic simulation tasks with executable outcome criteria, and introduce embodiment disruptions to assess online adaptation.

### 2.1. Design Principles

The design of EmbodiVerse is guided by two principles. **(I) Diversity.** EmbodiVerse substantially broadens the scope of embodiments in physical intelligence. We incorporate embodiments from a wide range of industrial sectors, spanning diverse kinematic structures, dynamics, and modes of interaction with the environment \[31, 37\]. **(II) Realism.** All tasks in EmbodiVerse are constructed from real-world productive activities, with each set in a visually realistic scene that replicates the embodiment’s operating environment. Beyond nominal operation, EmbodiVerse further introduces embodiment disruptions, including incomplete embodiment information, unreliable observations, and constrained execution, to reflect imperfect deployment conditions.

**2.2. Embodiments and Tasks** **Embodiment and Task Coverage.** EmbodiVerse comprises 143 embodiments and 1,000 tasks across engineering, transport, services, agriculture, and science (Fig. 2). These embodiments include both

![Figure 3](assets/embodiverse-benchmarking-general-physical-intelligence-for-open-world-embodiment-a00ece37/figure-02.png)

***Figure** 3: **Task examples of EmbodiVerse.** Diverse embodiments and tasks in realistic simulated environments.*

individual machines and systems of multiple coordinated components, such as a wheelchair with an integrated robotic arm. Embodiments range from general-purpose research platforms to container cranes, crop harvesters \[60\], surgical systems \[35, 36\], and orbital robots \[61, 62\]. Fig. 3 illustrates representative tasks in visually realistic simulated environments.

**Task Definition.** Each task specifies an embodiment, scene, interactive objects, and initial state, with a plain-language instruction defining the goal, constraints, and task-specific simulation-time limit without prescribing a solution. Each task provides observation and action interfaces suited to its embodiment and operational needs. Depending on the task, observations include camera images, joint-state feedback, and force feedback. Cameras provide onboard views with controllable orientations when supported by the embodiment, as well as external views in scenarios where external monitoring is realistic. Joint-state feedback provides joint positions and velocities, while task-specific force feedback may include wrist force readings or fingertip tactile signals. Actions control joint positions, wheel velocities, tool switches, or engine thrust. Each control channel has a generic identifier and specifies its function, control type, unit, and range. A task-specific evaluator applies success and failure criteria to internal simulation states, checking whether physical goals are achieved and operating constraints are respected. For example, object placement may require stable support after release, while massage imposes limits on contact forces. Please refer to Appendix B for more details.

### 2.3. Embodiment Disruptions

To model the imperfections and faults of real-world machines in open-world operation, we introduce *embodiment disruptions*. Prior work on robot damage recovery has similarly used action and sensor feedback to update a robot’s self-model \[63–66\], or trials on damaged robots to select compensatory

![Figure 4](assets/embodiverse-benchmarking-general-physical-intelligence-for-open-world-embodiment-a00ece37/figure-03.png)

***Figure** 4: **Embodiment disruptions.** Open-world operation may involve unavailable embodiment model files, observation errors, or execution errors.*

behaviors \[67\]. As shown in Fig. 4, our disruptions span three dimensions: model-file access (M), observation (O), and execution (E). M withholds the embodiment’s model files, including its Unified Robot Description Format (URDF) file and associated meshes. O applies blur or masking to camera views, removes selected views, or alters joint-state or force readings through scaling, bias, or additive noise. E introduces command delays, locks joints, or restricts motion ranges.

We consider three evaluation conditions: nominal conditions without disruptions, single-dimension disruptions affecting one dimension, and combined disruptions affecting two dimensions. Disruption configurations remain fixed and hidden throughout each task attempt, requiring the agent to infer their effects through interaction. Across conditions, agents retain access to control descriptions and permitted feedback, while task goals and evaluation criteria remain unchanged (Appendix B.4).

### 2.4. Construction and Validation

EmbodiVerse is constructed through an agentic pipeline covering asset preparation, scene construction, and task validation, with human review at key stages (Appendix A).

**Asset Preparation.** We prepare physically plausible assets for embodiments, environments, and objects grounded in real-world references. Embodiments use official physical models where available; otherwise, geometry comes from CAD models or visual meshes, with image-based reconstruction as a fallback. We add missing articulation, collision geometry, mass and inertia properties, and actuator configurations, then check physical consistency (Appendix A.2). Environment and object assets are adapted from 3D assets or built from real-world references. Reviewers check visual fidelity, scale, and physical plausibility.

**Scene Construction.** We construct task scenes using prepared assets, with objects and initial states configured for the intended operation. Scenes are simulated in Newton \[40\] and rendered in NVIDIA Isaac Sim \[41\]. Core rigid-body contact, articulation, and deformable or granular interactions are handled by Newton’s physics solvers, while phenomena such as liquid transfer, underwater buoyancy and drag, and varying gravity are modeled through calibrated particle proxies or task-specific physical approximations (Appendix A.3). Reviewers check object placement and support.

**Task Validation.** Task validation checks whether tasks are physically feasible and properly specified. Physical feasibility is validated through simulated execution. Human reviewers check instructions for clear goals and constraints, camera views for object and target identification, and evaluation criteria for

![Figure 5](assets/embodiverse-benchmarking-general-physical-intelligence-for-open-world-embodiment-a00ece37/figure-04.png)

***Figure** 5: **Evaluation protocol.** The agent sends commands through direct control, code, or trained policies and receives observations and elapsed time since episode start. The evaluator checks outcomes after each step. The asterisk (\*) indicates that model files are not provided under disruptions involving model-file access (M).*

alignment with task requirements. For disrupted variants, additional checks ensure that tasks remain solvable under disruptions.

## 3. Evaluation Protocol

EmbodiVerse evaluates foundation-model agents through a common protocol for task execution and outcome assessment, as illustrated in Fig. 5. Each episode is a single task attempt in which an agent operates one embodiment under an assigned evaluation condition (Sec. 2.3), enabling fair comparison across heterogeneous machines and models. We describe the closed-loop execution interface, supported control paradigms, episode termination criteria, and quantitative metrics below.

### 3.1. Interaction Interface and Control

EmbodiVerse provides a common interaction interface through which agents can inspect an embodiment’s available observations and controls and use feedback to guide task execution. The agent accesses observation and action interfaces and an isolated code sandbox via the Model Context Protocol (MCP).

Each episode starts with a task instruction and interface guide. Execution proceeds in control steps, each advancing simulation time by a fixed interval (Appendix B.2). An action specifies channel targets and the number of steps to execute; unspecified channels retain their targets. After the requested steps are executed, the agent receives updated observations and simulation time since episode start.

The interface supports the following control methods, individually or in combination: (1) direct control selects channel targets from observations; (2) code control involves writing and running controllers or planners in the sandbox; and (3) policy control involves training and deploying a learned control policy. The sandbox also enables agents to process observation images, compute forward and inverse kinematics, and plan action sequences.

### 3.2. Termination Conditions and Metrics

Each episode ends in either success or failure. After each control step, the evaluator checks the taskspecific criteria (Sec. 2.2) to determine whether the episode should terminate. The episode ends in success when all required criteria are met. Failure occurs if a task-defined failure condition is triggered, the simulation-time limit expires, or the agent gives up with a stated reason.

Evaluation metrics capture task completion and resource consumption. Task completion is measured by

![Figure 6](assets/embodiverse-benchmarking-general-physical-intelligence-for-open-world-embodiment-a00ece37/figure-05.png)

***Figure** 6: **Performance and resource consumption on EmbodiVerse-100.** Success rates, mean simulation time, and mean API cost per episode across ten foundation models. Simulation time and API cost are averaged over successful and failed episodes. Their error bars show ±1 SEM.*

success rate, with evaluation sets and conditions detailed in Sec. 4. Resource consumption is measured by mean simulation time and API cost per episode, including both successful and failed episodes. See Appendix B.6 for details.

## 4. Experiments

We evaluate foundation models under nominal conditions on EmbodiVerse-100 and EmbodiVerse-500, two subsets containing 100 and 500 tasks, respectively. We further evaluate models on EmbodiVerse- Disruptions, a 12-task subset with seven single-dimension disruption conditions and three combined disruption conditions per task, yielding 120 task–condition pairs per model. All tasks are manually selected to represent the benchmark’s application domains and embodiment types, with the selection criteria detailed in Appendix B.5.

Following the interaction protocol in Sec. 3, we compare ten foundation models on EmbodiVerse-100: GPT-6.2 Astra, GPT-6.2 Sol, GPT-6 Astra, Claude Opus 5.5, Claude Fable 5.2, Gemini 4 Neon, Gemini 4 Carbon, Grok 4.7, DeepSeek-V4.1-Flash, and GLM-5.3-Flash. To examine performance across a broader range of tasks, we evaluate GPT-6 Astra, Claude Opus 5.5, DeepSeek-V4.1-Flash, and GLM-5.3-Flash on EmbodiVerse-500. These four models are also evaluated on EmbodiVerse-Disruptions. Appendix B.5 describes the agent harnesses and reasoning effort settings. Our detailed analyses of behavior, emerging capabilities, and execution bottlenecks focus on GPT-6 Astra and Claude Opus 5.5, using their trajectories under both nominal and disrupted conditions.

**4.1. Main Results** **Effectiveness Analysis.** On EmbodiVerse-100 (Fig. 6), success rates vary substantially across the ten evaluated foundation models: GPT-6.2 Astra leads at 47.0% and GPT-6.2 Sol reaches 40.0%, outperforming Gemini 4 Neon (36.0%), Claude Fable 5.2 (34.0%), GPT-6 Astra (32.0%), Claude Opus 5.5 (29.0%),

![Figure 7](assets/embodiverse-benchmarking-general-physical-intelligence-for-open-world-embodiment-a00ece37/figure-06.png)

***Figure** 7: **Success rates on EmbodiVerse-Disruptions.** Success rates for four foundation models across 12 tasks under single-dimension and combined disruptions, with nominal performance shown for reference.*

![Figure 8](assets/embodiverse-benchmarking-general-physical-intelligence-for-open-world-embodiment-a00ece37/figure-07.png)

***Figure** 8: **Performance, resource consumption, and tool usage on EmbodiVerse-500.** Success rates, mean simulation time, mean API cost per episode, and tool-call composition across four foundation models. Resource consumption includes successful and failed episodes. Error bars show ±1 SEM for simulation time and API cost.*

and Gemini 4 Carbon (20.0%), whereas DeepSeek-V4.1-Flash and GLM-5.3-Flash both reach 5.0%, and Grok 4.7 reaches 3.0%. Even so, the strongest model completes fewer than half of the nominal tasks, leaving substantial room for improvement. On EmbodiVerse-500, as shown in Fig. 8, the four evaluated foundation models exhibit pronounced performance differences and remain challenged by open-world physical tasks. Under nominal conditions, GPT-6 Astra and Claude Opus 5.5 achieve substantially higher success rates of 29.2% and 28.6%, respectively, compared with 6.8% for DeepSeek-V4.1-Flash and 4.0% for GLM-5.3-Flash. On EmbodiVerse-Disruptions (Fig. 7), success rates fall relative to nominal conditions. GPT-6 Astra and Claude Opus 5.5 reach 34.5% and 35.7%, respectively, under single-dimension disruptions and 25.0% each under combined disruptions.

**Efficiency Analysis.** On EmbodiVerse-100 (Fig. 6), GPT-6.2 Astra and GPT-6.2 Sol have mean simulation times of 180.20 s and 144.90 s and mean API costs of $16.46 and $9.82, respectively, while also achieving the highest success rates. Claude Fable 5.2 averages 133.26 s at $37.44, whereas DeepSeek- V4.1-Flash ($6.79) and GLM-5.3-Flash ($5.73) incur the lowest API costs but accumulate the longest simulation times (348.66 s and 497.30 s). Gemini 4 Neon, Gemini 4 Carbon, and Grok 4.7 have mean simulation times of 219.30 s, 128.72 s, and 286.12 s and mean API costs of $34.91, $24.74, and $57.17, respectively, with Carbon achieving the shortest mean simulation time. On EmbodiVerse-500, we com-

![Figure 9](assets/embodiverse-benchmarking-general-physical-intelligence-for-open-world-embodiment-a00ece37/figure-08.png)

***Figure** 9: **Comparison of behavioral patterns.** Feedback-driven vs. plan-then-execute strategies on bulb turning and box pushing.*

(b) Quadruped

Folded legs reduce rotational inertia

The panels show a soft robot in a pipe, quadruped fall recovery, and instability in an aerial vehicle and a humanoid.

pare resource efficiency and tool-call composition across foundation models in Fig. 8. Mean simulation time accumulates over executed control steps. Among the foundation models evaluated on this task set, Claude Opus 5.5 achieves the shortest mean simulation time at 238.89 s per episode. By contrast, DeepSeek-V4.1-Flash and GLM-5.3-Flash incur substantially lower API costs than Claude Opus 5.5 and GPT-6 Astra. Furthermore, the relative proportions of action execution, image reading, and code execution calls vary noticeably across models, reflecting distinct behavioral patterns analyzed below.

**Analysis of Behavioral Patterns.** Foundation models exhibit two behavioral patterns: feedback-driven strategies \[68–71\] and plan-then-execute strategies \[72–75\]. The feedback-driven strategy relies on frequent, incremental action–observation cycles to update commands online from sensor feedback. The plan-then-execute strategy instead computes a structured trajectory or action sequence upfront, often via code-based planning, and executes it continuously with minimal intermediate replanning. Each strategy has distinct strengths and weaknesses depending on the task. For dexterous manipulation such as bulb turning in Fig. 9(a), the feedback-driven strategy produces more coordinated, human-like multi-finger behavior and completes the task faster, whereas the plan-then-execute strategy reduces the hand to a two-finger hook. Conversely, for long-horizon tasks such as box pushing in Fig. 9(b), the feedback-driven strategy introduces redundant corrective motions through repeated adjustments to deviations, while the plan-then-execute strategy aligns the platform first and transfers the box in one continuous pass.

**Analysis of Locomotion.** Foundation models can control soft robots \[49, 50, 76\] and execute fall recovery on quadrupeds \[77–79\], but struggle to maintain dynamic balance on aerial vehicles \[51–53\] and humanoids \[54\]. For the soft robot in Fig. 10(a), the agent drives the robot through the pipe by sequencing three independent voltage control channels to release the front anchor, elongate the body, and release the rear anchor. On the quadruped in Fig. 10(b), the agent recovers from a fall by tucking its legs to reduce rotational inertia and using ground reaction forces through its manipulator arm. By contrast, performance drops sharply on embodiments that require continuous dynamic stabilization. For the aerial vehicle in Fig. 10(c), maintaining flight requires high-frequency attitude adjustments. Failure to sustain these rapid corrections causes the vehicle to lose attitude stability. Similarly, the humanoid in

![Figure 11](assets/embodiverse-benchmarking-general-physical-intelligence-for-open-world-embodiment-a00ece37/figure-09.png)

***Figure** 11: **Experimental analysis of dexterous manipulation.** Cases span high- and low-DoF dexterous hands, direct-drive and tendon-driven actuation, three-, four-, and five-fingered designs, and the UMI hand.*

Fig. 10(d) has a more complex structure with an elevated center of mass over a narrow support polygon. Upper-body motions disrupt whole-body balance and cause the humanoid to fall.

**Analysis of Dexterous Manipulation.** In dexterous manipulation \[55, 56, 80\], foundation models exhibit affordance and embodiment awareness and can directly control hands with diverse actuation mechanisms, yet still fall short of reliable physical execution in complex tasks. As shown in Fig. 11(a), failure rates are highest in tool use and precision assembly. On simpler tasks, models show functional awareness across hand morphologies. For syringe pressing with a four-fingered hand in Fig. 11(b), the agent assigns distinct fingers to stabilize the barrel and press the plunger. For orange grasping in Fig. 11(c), it directly controls a five-fingered tendon-driven hand despite its coupled actuation and operates it as a two-finger gripper. By contrast, complex operations expose execution failures. For drawer opening in Fig. 11(d), the agent fails to fold the thicker fingers of the UMI hand to insert the slender finger into the handle. Similarly, the agent targets the appropriate affordances yet fails to generate physically feasible grasp poses across tool-use tasks, including water pouring with a low-DoF hand in Fig. 11(e), dustpan pickup with a high-DoF hand in Fig. 11(f), and plant watering with a three-fingered hand in Fig. 11(g). These cases indicate that translating affordance and functional reasoning into precise 3D geometric and kinematic execution remains a central challenge.

### 4.2. Emerging General Physical Intelligence in Foundation Models

Frontier foundation models exhibit three emerging capabilities: embodiment identification and adaptation, embodiment awareness from observation, and embodied reasoning and planning. A single model can control diverse open-world embodiments to accomplish a wide range of physical tasks. By contrast, representative VLAs and WAMs \[28, 43–48\] have yet to demonstrate such zero-shot cross-embodiment capabilities (Appendix C.2).

**Embodiment Identification and Adaptation.** Foundation models exhibit active probing for embodiment identification and adaptation to disruptions. When encountering an unfamiliar high-DoF embodiment such as ArrayBot \[81\] in Fig. 12(a), the agent first performs single-channel probing to verify how commands map to pin positions and then actuates groups of pins to align the bar with the target row. Similar exploratory behavior enables agents to adapt under embodiment disruptions. In a titration task with the URDF withheld in Fig. 12(b), the agent calibrates approximate hand kinematics through indexfinger flexion and thumb–index pinch tests before reaching for the dropper. When camera observations

EmbodiVerse: Benchmarking General Physical Intelligence for Open-World Embodiments

(a) Identifying and controlling a high-DoF pin array (b) Calibrating a two-finger pinch without a URDF

(c) Testing in view when the camera is partly blocked (d) Non-prehensile pushing with a locked gripper

![Figure 12](assets/embodiverse-benchmarking-general-physical-intelligence-for-open-world-embodiment-a00ece37/figure-10.png)

***Figure** 12: **Embodiment identification and adaptation.** Agents probe how embodiments respond and use feedback to adapt their actions, including under embodiment disruptions.*

are partially occluded during suitcase transfer in Fig. 12(c), it tests tray motion in a visible region before returning to the masked handoff area. Even under actuator faults, such as a locked gripper during valve turning in Fig. 12(d), the agent uses joint tracking errors as proxies for contact force to rotate the handwheel through non-prehensile pushing (see Appendix C.4 for further examples).

**Embodiment Awareness from Observation.** Foundation models develop embodiment awareness by fusing multimodal observations, including camera images, joint states, and force feedback, to relate their bodies and actions to the physical environment. Through active vision \[82\], agents deliberately reposition their cameras to resolve spatial uncertainty. In snake-robot navigation in Fig. 13(a), the agent turns its head-mounted camera to estimate a pole’s bearing and distance before re-observing after advancing. In carton manipulation in Fig. 13(b), it raises the wrist camera after a push to inspect the carton’s orientation and select an offset push toward a fixed scanner. Across low-overlap surround views in Fig. 13(c), the agent uses neighboring vehicles as spatial landmarks to localize the same parking bay from the left view into the rear view. When visual cues alone show no apparent change, agents fuse camera observations with joint-state and force feedback to infer physical state. During bearing press fitting in Fig. 13(d), downward pressing produces no visible change in the camera view while axial load rises to 226 N and ram stroke stalls; combining these multimodal signals, the agent infers that the bearing is likely seated and retracts the ram, verifying that it remains seated once the load drops to 0 N. Beyond viewpoint selection and multimodal fusion, agents can calibrate diverse cameras through controlled motion to locate external objects, for example by fitting a fisheye projection model to wrist-camera images.

**Embodied Reasoning and Planning.** Foundation models can directly control diverse open-world embodiments and perform complex multi-step inference to accomplish specialized tasks across domains. In concrete pouring with a crane in Fig. 14(a), the agent must dispense a fixed mass of concrete into four target locations without direct measurements of either the discharged mass or the remaining hopper load. Instead, it infers the released mass from subtle upward shifts in hopper height and closes the gate early to account for concrete still falling. In tree cutting with a forestry harvester in Fig. 14(b), the agent must clamp and saw through a standing trunk and verify separation before moving it. Without a dedicated cut-completion sensor, the agent performs a test lift and detects an increase in downward end-effector load from 2.22 to 2.55 kN to confirm that the severed trunk is fully supported before proceeding. Similarly, in plastic-bottle collection with a debris-collecting boat in Fig. 14(c), the agent must

![Figure 13](assets/embodiverse-benchmarking-general-physical-intelligence-for-open-world-embodiment-a00ece37/figure-11.png)

***Figure** 13: **Embodiment awareness from observation.** Foundation models leverage diverse observation signals to acquire embodiment and task states across views and modalities.*

![Figure 14](assets/embodiverse-benchmarking-general-physical-intelligence-for-open-world-embodiment-a00ece37/figure-12.png)

***Figure** 14: **Cross-embodiment planning and execution.** Agents reason over physical observations to infer task states and execute actions across diverse embodiments.*

gather floating bottles using an inclined intake conveyor. When a bottle jams at the intake, the agent recognizes the obstruction, clears it by reversing the conveyor belt, and resumes collection.

### 4.3. Bottlenecks in Reliable Execution

Foundation models still exhibit a substantial gap in physical execution, driven by three primary deficits: imprecise physical state estimation, inaccurate action-consequence prediction, and insufficient physical safety. As shown in Fig. 16, execution failures remain pervasive across all skill categories, particularly in deformable manipulation, assembly, and tool use. Failure attribution in Fig. 17 identifies four primary physical causes.

**Imprecise Physical State Estimation.** Foundation models frequently misestimate physical states, including fine-grained spatial relations, contact conditions, and embodiment kinematics. In spatial estimation, inaccurate depth and coarse positioning hinder precise alignment. In the elevator task in Fig. 15(c), a wheelchair-mounted arm stops short of the wall panel due to inaccurate depth estimation, preventing the fingertip from depressing the call button; meanwhile, the agent misreads the close visual alignment as successful contact and fails to recognize that the button was not activated. In container loading in Fig. 15(d), although the agent localizes the container accurately from the third-person view, it fails to align the crane spreader within the tight tolerance required for peg-in-hole engagement of the twistlocks into the corner castings, leaving the locks unseated and lifting an empty spreader. Similar errors arise in

![Figure 15](assets/embodiverse-benchmarking-general-physical-intelligence-for-open-world-embodiment-a00ece37/figure-13.png)

![Figure 16](assets/embodiverse-benchmarking-general-physical-intelligence-for-open-world-embodiment-a00ece37/figure-14.png)

***Figure** 16: **Failure by skill category.** Bars show the share of scored episodes that failed.*

***Figure** 17: **Failure attribution.** Slices show the share of failed episodes attributed to each cause.*

embodiment kinematics and control-direction mapping: during Astrobee docking in Fig. 15(g), misinterpreting the body-frame velocity direction causes the vehicle to drift downward at −1.64 cm/s despite a desired upward ascent of +5.0 cm/s, while in aggregate loading in Fig. 15(h), an inverted joint-direction assumption causes an attempted boom raise to instead lower the excavator boom by 4.05◦.

**Inaccurate Action-Consequence Awareness.** Foundation models frequently fail to anticipate the physical consequences of their actions, particularly in dynamic and contact-rich interactions. In passage clearing in Fig. 15(e), a wheeled excavator must push a stack of bricks out of a marked zone with its blade; rather than applying gentle, controlled pushes that keep the pile compact, the agent advances at excessive speed, imparting momentum that topples the stack and scatters blocks across the passage. In carton transfer in Fig. 15(f), moving the carton from the left tilting platform onto the right requires anticipating how platform inclination accelerates the object across the gap; without modeling sliding inertia and timing, the carton tips and drops into the gap between the platforms. This limitation becomes even more pronounced in dexterous manipulation in Fig. 11, where oblique or asymmetric finger contacts with tools, handles, and containers induce unintended slip, rotation, or ejection that agents fail to anticipate before committing to an action.

EmbodiVerse: Benchmarking General Physical Intelligence for Open-World Embodiments

**Insufficient Physical Safety.** Foundation models remain limited in reactive recovery under physical disturbances, often leading to unsafe behaviors. When contact conditions shift abruptly, coarse closedloop control prevents timely adjustment: in banana cutting in Fig. 15(a), changing blade loads and cutting torques destabilize the gripper’s hold as the arm presses downward, causing the knife to slip and fall blade-down onto the counter before the agent corrects its grasp. Failing to react promptly to execution feedback also compromises physical human–robot safety \[57\], as in contact-rich massage in Fig. 15(b), where the dual-arm robot continues executing its prior downward plan after contact conditions shift along the body surface, driving force errors beyond 35 N and exceeding safety limits. Similarly, on dynamically unstable embodiments such as aerial vehicles and humanoids in Fig. 10, attitude and balance perturbations grow rapidly once triggered, and insufficient closed-loop stabilization prevents timely recovery, leading to unrecoverable crashes or falls.

## 5. Discussion

EmbodiVerse quantifies both the capabilities and limitations of foundation models in operating diverse embodiments across open-world tasks. While current models already demonstrate emerging embodiment awareness and cross-embodiment reasoning, future models will need stronger capabilities for reliable and safe execution, particularly in contact-rich manipulation and continuous dynamic stabilization. Although current success rates remain low, the rapid pace of model development suggests that benchmark performance may improve fast; nevertheless, a substantial gap persists between benchmark success and real-world deployment \[30\]. Looking ahead, extending evaluation beyond single-agent settings to multiple agents collaboratively controlling distinct embodiments, alongside continued advances in foundation models, will bring us one step closer to general physical intelligence.

Beyond the present evaluation, EmbodiVerse could also serve as a shared platform for training control policies through reinforcement learning and comparing agent harnesses built around the same foundation model. These directions would enable researchers to build on EmbodiVerse without training foundation models from scratch.

## 6. Limitations

Despite its broad coverage of embodiments and physical tasks, EmbodiVerse still has three main limitations: **(I) Synchronous inference and execution.** Because foundation models incur substantial inference latency, the simulation pauses during inference and advances only after an action is generated. We expect this limitation to be alleviated as inference efficiency improves or through smaller, faster models. **(II) Real-to-sim physical fidelity.** Existing real-to-sim methods often fail to faithfully capture real-world physics in simulation \[83–90\]. In EmbodiVerse, certain complex interactions rely on heuristic approximations that deviate from real-world physics. **(III) Sim-to-real validation.** EmbodiVerse is currently evaluated exclusively in simulation without real-world experiments due to the limited accessibility and safety constraints of diverse specialized embodiments. In the next stage, we plan to collaborate with academic and industry partners to validate sim-to-real transfer on physical platforms.

## 7. Related Work

**Benchmark for Foundation Models and Agents.** Knowledge and reasoning benchmarks \[91, 92\] assess multimodal understanding \[93–95\], expert knowledge \[96–98\], and mathematical reasoning \[99– 101\]. Software engineering \[102, 103\] and computer-use benchmarks \[104–106\] evaluate whether agents can carry out instructions with verifiable outcomes in digital environments \[107\]. Physical and

EmbodiVerse: Benchmarking General Physical Intelligence for Open-World Embodiments

spatial reasoning benchmarks assess what models infer about properties \[108, 109\] and spatial relations from observations \[110–112\], and interactive evaluations let agents gather evidence by moving through a scene \[113, 114\] or manipulating objects \[115\]. EmbodiVerse asks whether an agent can use observations to select and revise actions until an operational goal is met.

**Benchmarks for Robot Control.** Manipulation suites \[12–15, 27, 116\] test transfer across objects and goals \[19, 20, 117\], typically with a fixed robot arm. Household benchmarks \[16, 17, 118\] extend coverage to everyday scenes and activities \[119\]. Recent work \[7, 10, 120–122\] broadens the range of robots \[11, 22, 123, 124\] and control interfaces available to agents \[73, 125–127\]. EmbodiVerse extends this direction by pairing 143 embodiment configurations with tasks grounded in their operational roles and testing selected tasks under model-file, observation, and execution disruptions.

**Cross-Embodiment Policy Learning.** Recent VLAs \[28, 128–131\] and WAMs \[48\] demonstrate that a single model can support control across robot embodiments. Cross-embodiment generalization has also been evaluated in manipulation \[132–134\], legged locomotion \[135, 136\], and navigation \[44, 137\]. EmbodiVerse evaluates whether a single foundation-model agent can use the control interfaces and feedback of unfamiliar embodiments to perform tasks grounded in their intended functions.

## 8. Conclusion

We introduce EmbodiVerse, a benchmark encompassing 143 open-world embodiments and 1,000 diverse tasks, all grounded in realistic operating scenarios and verified for feasibility. EmbodiVerse covers nominal operating conditions as well as embodiment disruptions, enabling assessment of online adaptation to unavailable embodiment model files, sensor faults, and actuator faults. Evaluations on EmbodiVerse reveal emerging general physical intelligence in frontier foundation models, yet reliable execution still requires more accurate physical state estimation, sharper action-consequence prediction, and stronger physical safety through timely closed-loop recovery. Overall, EmbodiVerse establishes a rigorous, unified foundation for advancing general physical intelligence in the open world.

## References

\[1\] OpenAI. *GPT-6 Astra System Card*. System card. OpenAI, Sept. 3, 2026. \[2\] Anthropic. *Claude Opus 5.5 System Card*. System card. Anthropic, Sept. 22, 2026. \[3\] DeepSeek-AI. *DeepSeek-V4.1-Flash: Pushing the Limits of KV Cache Compression*. 2026. arXiv: 2609.19969. \[4\] Z.ai. *GLM-5.3-Flash Model Card*. 2026. URL: `https://huggingface.co/zai-org/GLM-5.3-Flash`. \[5\] Kimi Team. *Kimi K3: Open Frontier Intelligence*. 2026. arXiv: 2607.24653. \[6\] Anthropic. *Introducing Claude Fable 5.2 and Claude Mythos 5.2*. Nov. 9, 2026. URL: `https://www.anthr` `opic.com/news/claude-fable-5-2-and-mythos-5-2`. \[7\] S. Berman, M. Ilie, J. Deng, and D. Freeman. *How Claude performs on robotics tasks*. Anthropic. July 9, 2026. URL: `https://www.anthropic.com/research/claude-plays-robotics`. \[8\] Galbot Team, X. Chen, X. Cheng, Y. Deng, L. Ding, et al. *Systematically Exploring the Capabilities of GPT-6* *Astra as Embodied Policies*. 2026. arXiv: 2609.38537. \[9\] Q. Wang, T. Wang, C. Li, S. Ban, Y. Chen, Y. Ge, J. Qin, C. Li, and W. Zhu. *Towards the Harness of Embodied* *Agents*. 2026. arXiv: 2608.11246.

\[10\] Z. Shen, H. You, Y. Liu, Z. Zheng, et al. *EmbodiedSWE: Coding Agents for Long Horizon Dexterous Robotics*. 2026. arXiv: 2609.27308.

\[11\] K. Wang, Q. Wang, C. Chen, P. Zhang, et al. *Embodied First Exam*. 2026. arXiv: 2611.12177.

EmbodiVerse: Benchmarking General Physical Intelligence for Open-World Embodiments

\[12\] S. James, Z. Ma, D. Rovick Arrojo, and A. J. Davison. “RLBench: The Robot Learning Benchmark & Learning Environment”. In: *IEEE Robotics and Automation Letters* 5.2 (2020), pp. 3019–3026. DOI: `10.1109/LRA.2` 020.2974707. arXiv: 1909.12271.

\[13\] T. Yu, D. Quillen, Z. He, R. Julian, et al. “Meta-World: A Benchmark and Evaluation for Multi-Task and Meta Reinforcement Learning”. In: *Proceedings of the Conference on Robot Learning (CoRL)*. Vol. 100. Proceedings of Machine Learning Research. 2020, pp. 1094–1100. arXiv: 1910.10897.

\[14\] O. Mees, L. Hermann, E. Rosete-Beas, and W. Burgard. “CALVIN: A Benchmark for Language-Conditioned Policy Learning for Long-Horizon Robot Manipulation Tasks”. In: *IEEE Robotics and Automation Letters* 7.3 (2022), pp. 7327–7334. DOI: `10.1109/LRA.2022.3161293`. arXiv: 2112.03227.

\[15\] B. Liu, Y. Zhu, C. Gao, Y. Feng, et al. “LIBERO: Benchmarking Knowledge Transfer for Lifelong Robot Learning”. In: *Advances in Neural Information Processing Systems (NeurIPS)*. Vol. 36. 2023, pp. 44776– 44791. arXiv: 2306.03310.

\[16\] C. Li, R. Zhang, J. Wong, C. Gokmen, et al. *BEHAVIOR-1K: A Human-Centered, Embodied AI Benchmark* *with 1,000 Everyday Activities and Realistic Simulation*. 2024. arXiv: 2403.09227.

\[17\] S. Nasiriany, A. Maddukuri, L. Zhang, A. Parikh, et al. *RoboCasa: Large-Scale Simulation of Everyday Tasks* *for Generalist Robots*. 2024. arXiv: 2406.02523.

\[18\] X. Li, K. Hsu, J. Gu, K. Pertsch, et al. *Evaluating Real-World Robot Manipulation Policies in Simulation*. 2024. arXiv: 2405.05941.

\[19\] S. Zhang, Z. Xu, P. Liu, X. Yu, et al. *VLABench: A Large-Scale Benchmark for Language-Conditioned Robotics* *Manipulation with Long-Horizon Reasoning Tasks*. 2024. arXiv: 2412.18194.

\[20\] T. Chen, Y. Chen, Z. Li, J. Tang, et al. *RoboDojo: A Unified Sim-and-Real Benchmark for Comprehensive* *Evaluation of Generalist Robot Manipulation Policies*. 2026. arXiv: 2607.04434.

\[21\] C. Sferrazza, D.-M. Huang, X. Lin, Y. Lee, et al. *HumanoidBench: Simulated Humanoid Benchmark for Whole-* *Body Locomotion and Manipulation*. 2024. arXiv: 2403.10506.

\[22\] M. Parakh, A. Kirchmeyer, B. Han, and J. Deng. *AnyBody: A Benchmark Suite for Cross-Embodiment Manip-* *ulation*. 2025. arXiv: 2505.14986.

\[23\] R. R. Murphy and D. Hershberger. “Handling Sensing Failures in Autonomous Mobile Robots”. In: *The* *International Journal of Robotics Research* 18.4 (1999), pp. 382–400. DOI: `10.1177/027836499220662` 86.

\[24\] S. Sun, G. Cioffi, C. de Visser, and D. Scaramuzza. “Autonomous Quadrotor Flight Despite Rotor Failure With Onboard Vision Sensors: Frames vs. Events”. In: *IEEE Robotics and Automation Letters* 6.2 (2021), pp. 580–587. DOI: `10.1109/LRA.2020.3048875`.

\[25\] Y. Zhong, P. Mai, S. Guo, J. Cao, Z. Bi, Q. Liu, Z. Feng, J. Zhou, and J. Ma. *FT-WBC: Learning Fault-Tolerant* *Whole-Body Control for Legged Loco-Manipulation*. 2026. arXiv: 2606.24466.

\[26\] M. Jo, T. Kwon, J. Chun, Y. Jeong, and T. Kim. *Uncovering Vulnerability of Vision-Language-Action Models* *under Joint-Level Physical Faults*. 2026. arXiv: 2606.10501.

\[27\] X. Zhou, Y. Xu, Q. Li, G. Tie, J. Wu, Z. Huang, et al. *LIBERO-Pro2.0: A Benchmark for Evaluating the Robust-* *ness of Embodied Foundation Models*. 2026. arXiv: 2610.24587.

\[28\] Physical Intelligence, K. Black, N. Brown, et al. π0.5*: a Vision-Language-Action Model with Open-World Gen-* *eralization*. 2025. DOI: `10.48550/arXiv.2504.16054`. arXiv: 2504.16054.

\[29\] Open X-Embodiment Collaboration. *Open X-Embodiment: Robotic Learning Datasets and RT-X Models*. 2023. arXiv: 2310.08864.

\[30\] A. G. Billard, A. Albu-Schäffer, M. Beetz, W. Burgard, P. Corke, M. T. Ciocarlie, et al. “A roadmap for AI in robotics”. In: *Nature Machine Intelligence* 7.6 (2025), pp. 818–824. DOI: `10.1038/s42256-025-01050-` 6.

\[31\] G.-Z. Yang, J. Bellingham, P. E. Dupont, P. Fischer, L. Floridi, R. Full, et al. “The grand challenges of Science Robotics”. In: *Science Robotics* 3.14, eaar7650 (2018). DOI: `10.1126/scirobotics.aar7650`.

\[32\] J. Werfel, K. Petersen, and R. Nagpal. “Designing Collective Behavior in a Termite-Inspired Robot Construction Team”. In: *Science* 343.6172 (2014), pp. 754–758. DOI: `10.1126/science.1245842`.

\[33\] R. L. Johns, M. Wermelinger, R. Mascaro, D. Jud, I. Hurkxkens, L. Vasey, et al. “A framework for robotic excavation and dry stone construction using on-site materials”. In: *Science Robotics* 8.84, eabp9758 (2023). DOI: `10.1126/scirobotics.abp9758`.

EmbodiVerse: Benchmarking General Physical Intelligence for Open-World Embodiments

\[34\] R. K. Katzschmann, J. DelPreto, R. MacCurdy, and D. Rus. “Exploration of underwater life with an acoustically controlled soft robotic fish”. In: *Science Robotics* 3.16, eaar3449 (2018). DOI: `10.1126/scirobot` ics.aar3449.

\[35\] P. E. Dupont, B. J. Nelson, M. Goldfarb, B. Hannaford, A. Menciassi, M. K. O’Malley, N. Simaan, P. Valdastri, and G.-Z. Yang. “A decade retrospective of medical robotics research from 2010 to 2020”. In: *Science* *Robotics* 6.60, eabi8017 (2021). DOI: `10.1126/scirobotics.abi8017`.

\[36\] H. Saeidi, J. D. Opfermann, M. Kam, S.-W. Wei, S. Léonard, M. H. Hsieh, J. U. Kang, and A. Krieger. “Autonomous robotic laparoscopic surgery for intestinal anastomosis”. In: *Science Robotics* 7.62, eabj2908 (2022). DOI: `10.1126/scirobotics.abj2908`.

\[37\] R. Pfeifer, M. Lungarella, and F. Iida. “Self-Organization, Embodiment, and Biologically Inspired Robotics”. In: *Science* 318.5853 (2007), pp. 1088–1093. DOI: `10.1126/science.1145803`.

\[38\] E. Sihite, A. Kalantari, R. Nemovi, A. Ramezani, and M. Gharib. “Multi-Modal Mobility Morphobot (M4) with appendage repurposing for locomotion plasticity enhancement”. In: *Nature Communications* 14 (2023), p. 3323. DOI: `10.1038/s41467-023-39018-y`.

\[39\] X. Gao, K. Yao, K. Junge, J. Hughes, and A. Billard. “A detachable crawling robotic hand”. In: *Nature* *Communications* 17 (2026), p. 428. DOI: `10.1038/s41467-025-67675-8`.

\[40\] The Newton Contributors. *Newton: GPU-Accelerated Physics Simulation for Robotics and Simulation Research*. 2025. URL: `https://github.com/newton-physics/newton`.

\[41\] NVIDIA. *NVIDIA Isaac Sim*. 2025. URL: `https://github.com/isaac-sim/IsaacSim`.

\[42\] Anthropic. *Introducing the Model Context Protocol*. 2024. URL: `https://www.anthropic.com/news/m` odel-context-protocol.

\[43\] M. J. Kim, K. Pertsch, S. Karamcheti, T. Xiao, A. Balakrishna, S. Nair, et al. *OpenVLA: An Open-Source* *Vision-Language-Action Model*. 2024. arXiv: 2406.09246.

\[44\] J. Zhang, A. Li, Y. Qi, M. Li, J. Liu, et al. *Embodied Navigation Foundation Model*. 2025. arXiv: 2509.12129.

\[45\] A. Li, Y. Chen, Z. Li, Z. Cao, J. Ren, M. Tomizuka, and D. Shah. *TANGO: Humanoid Navigation in Cluttered* *Environments with a Whole-Body Vision-Language-Action Model*. 2026. arXiv: 2609.09158.

\[46\] J. Lyu, Z. Li, X. Shi, C. Xu, Y. Wang, and H. Wang. *DyWA: Dynamics-Adaptive World Action Model for Gen-* *eralizable Non-Prehensile Manipulation*. 2025. arXiv: 2503.16806.

\[47\] J. Lyu, K. Liu, X. Zhang, H. Liao, Y. Feng, et al. *LDA-1B: Scaling Latent Dynamics Action Model via Universal* *Embodied Data Ingestion*. 2026. arXiv: 2602.12215.

\[48\] S. Ye, Y. Ge, K. Zheng, S. Gao, et al. *World Action Models are Zero-shot Policies*. 2026. DOI: `10.48550/ar` Xiv.2602.15922. arXiv: 2602.15922.

\[49\] D. Rus and M. T. Tolley. “Design, fabrication and control of soft robots”. In: *Nature* 521.7553 (2015), pp. 467–475. DOI: `10.1038/nature14543`.

\[50\] C. Laschi, B. Mazzolai, and M. Cianchetti. “Soft robotics: Technologies and systems pushing the boundaries of robot abilities”. In: *Science Robotics* 1.1, eaah3690 (2016). DOI: `10.1126/scirobotics.aah3690`.

\[51\] D. Floreano and R. J. Wood. “Science, technology and the future of small autonomous drones”. In: *Nature* 521.7553 (2015), pp. 460–466. DOI: `10.1038/nature14542`.

\[52\] A. Loquercio, E. Kaufmann, R. Ranftl, M. Müller, V. Koltun, and D. Scaramuzza. “Learning high-speed flight in the wild”. In: *Science Robotics* 6.59, eabg5810 (2021). DOI: `10.1126/scirobotics.abg5810`.

\[53\] E. Kaufmann, L. Bauersfeld, A. Loquercio, M. Müller, V. Koltun, and D. Scaramuzza. “Champion-level drone racing using deep reinforcement learning”. In: *Nature* 620.7976 (2023), pp. 982–987. DOI: `10.1038/s4` 1586-023-06419-4.

\[54\] I. Radosavovic, T. Xiao, B. Zhang, T. Darrell, J. Malik, and K. Sreenath. “Real-world humanoid locomotion with reinforcement learning”. In: *Science Robotics* 9.89, eadi9579 (2024). DOI: `10.1126/scirobotics` .adi9579.

\[55\] A. Billard and D. Kragic. “Trends and challenges in robot manipulation”. In: *Science* 364.6446, eaat8414 (2019). DOI: `10.1126/science.aat8414`.

\[56\] L. Johannsmeier, S. Schneider, Y. Li, E. Burdet, and S. Haddadin. “A process-centric manipulation taxonomy for the organization, classification and synthesis of tactile robot skills”. In: *Nature Machine Intelligence* 7.6 (2025), pp. 916–927. DOI: `10.1038/s42256-025-01045-3`.

EmbodiVerse: Benchmarking General Physical Intelligence for Open-World Embodiments

\[57\] M. Iskandar, A. Albu-Schäffer, and A. Dietrich. “Intrinsic sense of touch for intuitive physical human-robot interaction”. In: *Science Robotics* 9.93, eadn4008 (2024). DOI: `10.1126/scirobotics.adn4008`.

\[58\] F. Lin, Y. Hu, P. Sheng, C. Wen, J. You, and Y. Gao. “Data Scaling Laws in Imitation Learning for Robotic Manipulation”. In: *International Conference on Learning Representations*. 2025.

\[59\] M. Laskey, J. Lee, R. Fox, A. Dragan, and K. Goldberg. “DART: Noise Injection for Robust Imitation Learning”. In: *Proceedings of the 1st Annual Conference on Robot Learning*. Vol. 78. Proceedings of Machine Learning Research. 2017, pp. 143–156.

\[60\] S. Asseng and F. Asche. “Future farms without farmers”. In: *Science Robotics* 4.27, eaaw1875 (2019). DOI:

`10.1126/scirobotics.aaw1875`.

\[61\] Y. Gao and S. Chien. “Review on space robotics: Toward top-level science through space exploration”. In: *Science Robotics* 2.7, eaan5074 (2017). DOI: `10.1126/scirobotics.aan5074`.

\[62\] C. E. Gregg, D. Catanoso, O. I. B. Formoso, I. Kostitsyna, M. E. Ochalek, T. J. Olatunde, et al. “Ultralight, strong, and self-reprogrammable mechanical metamaterials”. In: *Science Robotics* 9.86, eadi2746 (2024). DOI: `10.1126/scirobotics.adi2746`.

\[63\] J. Bongard, V. Zykov, and H. Lipson. “Resilient Machines Through Continuous Self-Modeling”. In: *Science* 314.5802 (2006), pp. 1118–1121. DOI: `10.1126/science.1133687`.

\[64\] R. Kwiatkowski and H. Lipson. “Task-agnostic self-modeling machines”. In: *Science Robotics* 4.26, eaau9354 (2019). DOI: `10.1126/scirobotics.aau9354`.

\[65\] B. Chen, R. Kwiatkowski, C. Vondrick, and H. Lipson. “Full-body visual self-modeling of robot morphologies”. In: *Science Robotics* 7.68, eabn1944 (2022). DOI: `10.1126/scirobotics.abn1944`.

\[66\] F. Díaz Ledezma and S. Haddadin. “Machine learning–driven self-discovery of the robot body morphology”. In: *Science Robotics* 8.85, eadh0972 (2023). DOI: `10.1126/scirobotics.adh0972`.

\[67\] A. Cully, J. Clune, D. Tarapore, and J.-B. Mouret. “Robots that can adapt like animals”. In: *Nature* 521 (2015), pp. 503–507. DOI: `10.1038/nature14422`.

\[68\] W. Huang, F. Xia, T. Xiao, H. Chan, J. Liang, P. Florence, et al. “Inner Monologue: Embodied Reasoning through Planning with Language Models”. In: *Proceedings of the 6th Conference on Robot Learning*. Vol. 205. Proceedings of Machine Learning Research. 2023, pp. 1769–1782.

\[69\] N. Castaman, E. Pagello, E. Menegatti, and A. Pretto. “Receding Horizon Task and Motion Planning in Changing Environments”. In: *Robotics and Autonomous Systems* 145 (2021), p. 103863. DOI: `10.1016/j` .robot.2021.103863. arXiv: 2009.03139.

\[70\] A. M. Shervedani, M. R. Walter, and M. Zefran. *From Vague Instructions to Task Plans: A Feedback-Driven* *HRC Task Planning Framework based on LLMs*. 2025. arXiv: 2503.01007.

\[71\] T. C. Silva and N. Ayanian. *Mind the Gaps: Multi-Robot Feedback-Driven Ergodic Coverage in Unknown Envi-* *ronments*. 2026. arXiv: 2605.21719.

\[72\] K. Lin, C. Agia, T. Migimatsu, M. Pavone, and J. Bohg. “Text2Motion: From Natural Language Instructions to Feasible Plans”. In: *Autonomous Robots* 47 (2023), pp. 1345–1365. DOI: `10.1007/s10514-023-101` 31-7.

\[73\] J. Liang, W. Huang, F. Xia, P. Xu, K. Hausman, B. Ichter, P. Florence, and A. Zeng. “Code as Policies: Language Model Programs for Embodied Control”. In: *2023 IEEE International Conference on Robotics and* *Automation (ICRA)*. 2023, pp. 9493–9500. DOI: `10.1109/ICRA48891.2023.10160591`. arXiv: 2209.0 7753.

\[74\] I. Singh, V. Blukis, A. Mousavian, A. Goyal, D. Xu, J. Tremblay, D. Fox, J. Thomason, and A. Garg. “Prog- Prompt: Generating Situated Robot Task Plans using Large Language Models”. In: *2023 IEEE International* *Conference on Robotics and Automation (ICRA)*. 2023, pp. 11523–11530. DOI: `10.1109/ICRA48891.20` 23.10161317. arXiv: 2209.11302.

\[75\] M. Ahn, A. Brohan, N. Brown, Y. Chebotar, et al. “Do As I Can, Not As I Say: Grounding Language in Robotic Affordances”. In: *Proceedings of the 6th Conference on Robot Learning (CoRL)*. Vol. 205. Proceedings of Machine Learning Research. 2023, pp. 287–318. arXiv: 2204.01691.

\[76\] E. W. Hawkes, L. H. Blumenschein, J. D. Greer, and A. M. Okamura. “A soft robot that navigates its environment through growth”. In: *Science Robotics* 2.8, eaan3028 (2017). DOI: `10.1126/scirobotics.aa` n3028.

EmbodiVerse: Benchmarking General Physical Intelligence for Open-World Embodiments

\[77\] J. Hwangbo, J. Lee, A. Dosovitskiy, D. Bellicoso, V. Tsounis, V. Koltun, and M. Hutter. “Learning agile and dynamic motor skills for legged robots”. In: *Science Robotics* 4.26, eaau5872 (2019). DOI: `10.1126/sci` robotics.aau5872.

\[78\] J. Lee, J. Hwangbo, L. Wellhausen, V. Koltun, and M. Hutter. “Learning quadrupedal locomotion over challenging terrain”. In: *Science Robotics* 5.47, eabc5986 (2020). DOI: `10.1126/scirobotics.abc598` 6.

\[79\] T. Miki, J. Lee, J. Hwangbo, L. Wellhausen, V. Koltun, and M. Hutter. “Learning robust perceptive locomotion for quadrupedal robots in the wild”. In: *Science Robotics* 7.62, eabk2822 (2022). DOI: `10.1126/sci` robotics.abk2822.

\[80\] T. Chen, M. Tippur, S. Wu, V. Kumar, E. Adelson, and P. Agrawal. “Visual dexterity: In-hand reorientation of novel and complex object shapes”. In: *Science Robotics* 8.84, eadc9244 (2023). DOI: `10.1126/scirob` otics.adc9244.

\[81\] Z. Xue, H. Zhang, J. Cheng, Z. He, Y. Ju, C. Lin, G. Zhang, and H. Xu. “ArrayBot: Reinforcement Learning for Generalizable Distributed Manipulation through Touch”. In: *2024 IEEE International Conference on Robotics* *and Automation (ICRA)*. 2024, pp. 16744–16751. DOI: `10.1109/icra57147.2024.10610350`.

\[82\] R. Bajcsy. “Active perception”. In: *Proceedings of the IEEE* 76.8 (1988). DOI: `10.1109/5.5968`.

\[83\] D. Blanco-Mulero, O. Barbany, G. Alcan, A. Colomé, C. Torras, and V. Kyrki. “Benchmarking the Sim-to- Real Gap in Cloth Manipulation”. In: *IEEE Robotics and Automation Letters* 9.3 (2024), pp. 2981–2988. DOI: `10.1109/LRA.2024.3360814`.

\[84\] Z. Wang, J. Wang, J. Tan, Y. Zhao, J. Hodgins, S. Tulsiani, and D. Ramanan. “Contact-guided real2sim from monocular video with planar scene primitives”. In: *International Conference on Learning Representations*. Vol. 2026. 2026, pp. 115452–115468.

\[85\] Z. Wang, Z. Wu, P. Abbeel, R. Duan, J. Malik, C. Sferrazza, C. K. Liu, G. Shi, and A. Kanazawa. “Counterfactual video generation enables scalable humanoid loco-manipulation”. In: *arXiv preprint arXiv:2609.38172* (2026).

\[86\] J. Collins, S. Chand, A. Vanderkop, and D. Howard. “A Review of Physics Simulators for Robotic Applications”. In: *IEEE Access* 9 (2021), pp. 51416–51431. DOI: `10.1109/ACCESS.2021.3068769`.

\[87\] W. Zhao, J. P. Queralta, and T. Westerlund. “Sim-to-Real Transfer in Deep Reinforcement Learning for Robotics: a Survey”. In: *2020 IEEE Symposium Series on Computational Intelligence (SSCI)*. 2020, pp. 737– 744. DOI: `10.1109/SSCI47803.2020.9308468`. arXiv: 2009.13303.

\[88\] Z. Dou, A. Zhao, C. Peng, M. Guo, H. Wu, C. Lin, et al. “S4R: Scaling for Rigid-Body Interpenetration Resolution”. In: *ACM Transactions on Graphics* 45.6 (2026), 197:1–197:19. DOI: `10.1145/3842510`. arXiv: 2609.20524.

\[89\] Z. Dou, M. Guo, H. Wu, D. Roble, T. Stuyck, and W. Matusik. “RigidFormer: Learning Rigid Dynamics using Transformers”. In: *Advances in Neural Information Processing Systems (NeurIPS)*. 2026. arXiv: 2605.09196.

\[90\] Z. Dou, J. U. Onyemelukwe, H. Zhang, H. Zhang, M. Guo, Y. Tian, et al. “NeuralActuator: Neural Actuation Modeling for Robot Dynamics and External Force Perception”. In: *Robotics: Science and Systems (RSS)*. 2026. DOI: `10.15607/RSS.2026.XXII.159`. arXiv: 2607.11734.

\[91\] D. Hendrycks, C. Burns, S. Basart, A. Zou, M. Mazeika, D. Song, and J. Steinhardt. “Measuring Massive Multitask Language Understanding”. In: *International Conference on Learning Representations*. 2021. arXiv: 2009.03300.

\[92\] Y. Wang, X. Ma, G. Zhang, Y. Ni, et al. “MMLU-Pro: A More Robust and Challenging Multi-Task Language Understanding Benchmark”. In: *Advances in Neural Information Processing Systems*. 2024. arXiv: 2406.01 574.

\[93\] Y. Liu, H. Duan, Y. Zhang, B. Li, et al. “MMBench: Is Your Multi-modal Model an All-around Player?” In: *European Conference on Computer Vision*. 2024. arXiv: 2307.06281.

\[94\] X. Yue, Y. Ni, K. Zhang, T. Zheng, R. Liu, G. Zhang, et al. “MMMU: A Massive Multi-discipline Multimodal Understanding and Reasoning Benchmark for Expert AGI”. In: *Proceedings of the IEEE/CVF Conference on* *Computer Vision and Pattern Recognition*. 2024, pp. 9556–9567.

\[95\] X. Yue, T. Zheng, Y. Ni, Y. Wang, K. Zhang, S. Tong, et al. “MMMU-Pro: A More Robust Multi-discipline Multimodal Understanding Benchmark”. In: *Proceedings of the 63rd Annual Meeting of the Association for* *Computational Linguistics (Volume 1: Long Papers)*. 2025. arXiv: 2409.02813.

EmbodiVerse: Benchmarking General Physical Intelligence for Open-World Embodiments

\[96\] D. Rein, B. L. Hou, A. C. Stickland, J. Petty, et al. *GPQA: A Graduate-Level Google-Proof Q&A Benchmark*. 2023. arXiv: 2311.12022. \[97\] Center for AI Safety, Scale AI, and HLE Contributors Consortium. “A benchmark of expert-level academic questions to assess AI capabilities”. In: *Nature* 649 (2026), pp. 1139–1146. DOI: `10.1038/s41586-025-` 09962-4. \[98\] C. Malaviya, S. Lee, S. Chen, E. Sieber, M. Yatskar, and D. Roth. “ExpertQA: Expert-Curated Questions and Attributed Answers”. In: *Proceedings of the 2024 Conference of the North American Chapter of the Association* *for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers)*. 2024, pp. 3025– 3045. arXiv: 2309.07852. \[99\] D. Hendrycks, C. Burns, S. Kadavath, A. Arora, S. Basart, E. Tang, D. Song, and J. Steinhardt. “Measuring Mathematical Problem Solving With the MATH Dataset”. In: *Proceedings of the Neural Information Process-* *ing Systems Track on Datasets and Benchmarks*. 2021. arXiv: 2103.03874.

\[100\] E. Glazer, E. Erdil, T. Besiroglu, D. Chicharro, et al. *FrontierMath: A Benchmark for Evaluating Advanced* *Mathematical Reasoning in AI*. 2024. arXiv: 2411.04872.

\[101\] T. Luong, D. Hwang, H. H. Nguyen, G. Ghiasi, et al. “Towards Robust Mathematical Reasoning”. In: *Pro-* *ceedings of the 2025 Conference on Empirical Methods in Natural Language Processing*. 2025. arXiv: 2511 .01846.

\[102\] C. E. Jimenez, J. Yang, A. Wettig, S. Yao, et al. *SWE-bench: Can Language Models Resolve Real-World GitHub* *Issues?* 2023. arXiv: 2310.06770.

\[103\] X. Deng, J. Da, E. Pan, Y. Y. He, et al. “SWE-Bench Pro: Can AI Agents Solve Long-Horizon Software Engineering Tasks?” In: *Proceedings of the 43rd International Conference on Machine Learning*. 2026, pp. 23917– 23934. arXiv: 2509.16941.

\[104\] T. Xie, D. Zhang, J. Chen, X. Li, et al. *OSWorld: Benchmarking Multimodal Agents for Open-Ended Tasks in* *Real Computer Environments*. 2024. arXiv: 2404.07972.

\[105\] P. Aggarwal, G. Neubig, and S. Welleck. *Gym-Anything: Turn any Software into an Agent Environment*. 2026. arXiv: 2604.06126.

\[106\] M. Yuan, Z. Zhou, X. Xiong, W. Wu, et al. *OSWorld 2.0: Benchmarking Computer Use Agents on Long-Horizon* *Real-World Tasks*. 2026. arXiv: 2606.29537.

\[107\] Y. Sun, X. Han, W. Zhang, Y. Pang, et al. *Agents’ Last Exam*. 2026. arXiv: 2606.05405.

\[108\] W. Chow, J. Mao, B. Li, D. Seita, et al. *PhysBench: Benchmarking and Enhancing Vision-Language Models for* *Physical World Understanding*. 2025. arXiv: 2501.16411.

\[109\] L. Puyin, T. Xiang, E. Mao, S. Wei, X. Chen, A. Masood, L. Fei-Fei, and E. Adeli. “QuantiPhy: A Quantitative Benchmark Evaluating Physical Reasoning Abilities of Vision-Language Models”. In: *Proceedings of the* *IEEE/CVF Conference on Computer Vision and Pattern Recognition*. 2026. arXiv: 2512.19526.

\[110\] X. Fu, Y. Hu, B. Li, Y. Feng, et al. *BLINK: Multimodal Large Language Models Can See but Not Perceive*. 2024. arXiv: 2404.12390.

\[111\] J. Yang, S. Yang, A. W. Gupta, R. Han, L. Fei-Fei, and S. Xie. “Thinking in Space: How Multimodal Large Language Models See, Remember, and Recall Spaces”. In: *Proceedings of the IEEE/CVF Conference on Com-* *puter Vision and Pattern Recognition*. 2025, pp. 10632–10643.

\[112\] Q. Wang, B. Yin, P. Zhang, J. Zhang, K. Wang, Z. Wang, et al. “Spatial Mental Modeling from Limited Views”. In: *International Conference on Learning Representations*. 2026. arXiv: 2506.21458.

\[113\] Y. Hong, J. Liu, H. Yin, M. Li, et al. *ESI-Bench: Towards Embodied Spatial Intelligence that Closes the* *Perception-Action Loop*. 2026. arXiv: 2605.18746.

\[114\] Z. Cheng, Y. Tu, R. Li, S. Dai, et al. *EmbodiedEval: Evaluate Multimodal LLMs as Embodied Agents*. 2025. arXiv: 2501.11858.

\[115\] R. Yang, H. Chen, J. Zhang, M. Zhao, C. Qian, K. Wang, et al. “EmbodiedBench: Comprehensive Benchmarking Multi-modal Large Language Models for Vision-Driven Embodied Agents”. In: *Proceedings of the 42nd* *International Conference on Machine Learning*. Vol. 267. 2025, pp. 70576–70631. arXiv: 2502.09560.

\[116\] Y. Lyu, X. Jiang, W. Li, S. Lu, and G. Zhang. *CodeActionBench: Evaluating Agentic Code-as-Policy for Embodied* *Manipulation*. 2026. arXiv: 2609.33807.

\[117\] J. Gu, F. Xiang, X. Li, Z. Ling, X. Liu, T. Mu, et al. “ManiSkill2: A Unified Benchmark for Generalizable Manipulation Skills”. In: *International Conference on Learning Representations*. 2023. arXiv: 2302.04659.

EmbodiVerse: Benchmarking General Physical Intelligence for Open-World Embodiments

\[118\] S. Nasiriany, S. Nasiriany, A. Maddukuri, and Y. Zhu. “RoboCasa365: A Large-Scale Simulation Framework for Training and Benchmarking Generalist Robots”. In: *International Conference on Learning Representations*. 2026. arXiv: 2603.04356.

\[119\] F. Chen, P. Zhou, L. He, Y. Yao, L. Sun, S. Gao, et al. *Embodied Playground: A Long-Horizon Agentic Robotics* *Benchmark for Physical, Strategic, and Spatial Reasoning*. 2026. arXiv: 2610.27039.

\[120\] R. Lu, Y. Wu, E. Kou, H. Lin, L. Fu, W. Xiao, et al. *ASPIRE: Agentic /Skills Discovery for Robotics*. 2026. arXiv:

2607.00272.

\[121\] W. Xiao, J. Xie, T. Zhang, H. Lin, et al. “ENPIRE: Agentic Robot Policy Self-Improvement in the Real World”. In: *Conference on Robot Learning*. 2026. arXiv: 2606.19980.

\[122\] Y. Chen, Z. Cao, R. An, C. Gong, and M. Z. Shou. *MRBench: Benchmarking Physical Necessity Reasoning in* *Heterogeneous Multi-Robot Manipulation*. 2026. arXiv: 2611.32803.

\[123\] S. Sharma, H. Hu, M. Kamat, S. Sahoo, D. Sadigh, and J. Bohg. *RoboARCade: Benchmarking Agentic Robot* *Control*. 2026. arXiv: 2611.08209.

\[124\] Y. Mu, T. Chen, Z. Chen, S. Peng, Z. Lan, Z. Gao, et al. “RoboTwin: Dual-Arm Robot Benchmark with Generative Digital Twins”. In: *Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition*. 2025, pp. 27649–27660. arXiv: 2504.13059.

\[125\] W. Huang, C. Wang, R. Zhang, Y. Li, J. Wu, and L. Fei-Fei. “VoxPoser: Composable 3D Value Maps for Robotic Manipulation with Language Models”. In: *Proceedings of the 7th Conference on Robot Learning*. 2023, pp. 540–562.

\[126\] L. Fu, J. Yu, K. El-Refai, E. Kou, H. Xue, H. Huang, et al. “CaP-X: A Framework for Benchmarking and Improving Coding Agents for Robot Manipulation”. In: *Proceedings of the 43rd International Conference on* *Machine Learning*. Vol. 306. 2026, pp. 32155–32212. arXiv: 2603.22435.

\[127\] X. Zhou, Q. Li, and X. Wang. *WorldLeague: Benchmarking Physical Agency*. 2026. arXiv: 2611.30989.

\[128\] K. Black, N. Brown, D. Driess, A. Esmail, et al. π0*: A Vision-Language-Action Flow Model for General Robot* *Control*. 2024. arXiv: 2410.24164.

\[129\] J. Zheng, J. Li, Z. Wang, D. Liu, X. Kang, Y. Feng, et al. “X-VLA: Soft-Prompted Transformer as Scalable Cross-Embodiment Vision-Language-Action Model”. In: *International Conference on Learning Representa-* *tions*. 2026. arXiv: 2510.10274.

\[130\] Physical Intelligence, B. Ai, A. Amin, R. Aniceto, et al. π0.7*: a Steerable Generalist Robotic Foundation Model* *with Emergent Capabilities*. 2026. arXiv: 2604.15483.

\[131\] C. Li, K. Xiong, Y. Xu, L. Qian, Y. Wang, and W. Zhu. “GazeVLA: Learning Human Intention for Robotic Manipulation”. In: *Conference on Robot Learning*. 2026. arXiv: 2604.22615.

\[132\] Xiaomi Embodied Intelligence Team, S. Xu, F. Li, G. Zhan, et al. *One Policy, Many Embodiments: Unified* *Camera-Centric Action Geometry Pre-training for Heterogeneous Embodied Manipulation*. 2026. arXiv: 260 8.26058.

\[133\] S. Liu, B. Li, K. Ma, L. Wu, H. Tan, X. Ouyang, H. Su, and J. Zhu. “RDT2: Exploring the Scaling Limit of UMI Data Towards Zero-Shot Cross-Embodiment Generalization”. In: *Proceedings of the 43rd International* *Conference on Machine Learning*. Vol. 306. 2026, pp. 77202–77225. arXiv: 2602.03310.

\[134\] X. Sun, N. Wang, K. Xu, G. Jiang, J. Ye, Y. Wu, and X. Zou. *AsymEEF: Bimanual Manipulation with Asym-* *metric End Effectors*. 2026. arXiv: 2611.20557.

\[135\] A. Gupta, L. Fan, S. Ganguli, and L. Fei-Fei. “MetaMorph: Learning Universal Controllers with Transformers”. In: *International Conference on Learning Representations*. 2022. arXiv: 2203.11931.

\[136\] N. Bohlinger, G. Czechmanowski, M. P. Krupka, P. Kicki, K. Walas, J. Peters, and D. Tateo. “One Policy to Run Them All: an End-to-end Learning Approach to Multi-Embodiment Locomotion”. In: *Proceedings of* *the 8th Conference on Robot Learning*. Vol. 270. 2025, pp. 3356–3378. arXiv: 2409.06366.

\[137\] D. Shah, A. Sridhar, A. Bhorkar, N. Hirose, and S. Levine. “GNM: A General Navigation Model to Drive Any Robot”. In: *2023 IEEE International Conference on Robotics and Automation (ICRA)*. 2023, pp. 7226–7233. DOI: `10.1109/ICRA48891.2023.10161227`. arXiv: 2210.03370.

\[138\] Franka Robotics. *Franka ROS: ROS integration for Franka research robots*. URL: `https://github.com/f` `rankarobotics/franka_ros` (visited on 12/02/2026).

\[139\] Franka Robotics. *Franka Description: Official robot and end-effector models*. URL: `https://github.com` /frankarobotics/franka\_description (visited on 12/02/2026).

EmbodiVerse: Benchmarking General Physical Intelligence for Open-World Embodiments

\[140\] Gabriel-Ning. *Marvin robot description*. URL: `https://github.com/Gabriel-Ning/marvin_descri` ption (visited on 12/02/2026).

\[141\] Sharpa Robotics. *Sharpa hardware assets: URDF, USD, and XML models*. URL: `https://github.com/sh` arpa-robotics/sharpa-urdf-usd-xml (visited on 12/02/2026).

\[142\] Google DeepMind. *MuJoCo Menagerie*. URL: `https://github.com/google-deepmind/mujoco_men` agerie (visited on 12/02/2026).

\[143\] Shadow Robot Company. *Shadow Hand models and messages*. URL: `https://github.com/shadow-ro` `bot/sr_common` (visited on 12/02/2026).

\[144\] N. Wang, M. Yadav, J. Wulff, A. Rosenbaum, K. Chen, Y. Sharma, X. Dong, and Y. Tao. *Aero Hand Open: A* *Simulation-Ready Tendon-Driven Hand for Dexterous Manipulation Learning*. 2026. arXiv: 2608.28578.

\[145\] K. Shaw, A. Agarwal, and D. Pathak. “LEAP Hand: Low-Cost, Efficient, and Anthropomorphic Hand for Robot Learning”. In: *Robotics: Science and Systems XIX*. 2023. DOI: `10.15607/rss.2023.xix.089`.

\[146\] Wonik Robotics. *Allegro Hand V5 (3F): Official ROS 2 repository*. URL: `https://github.com/Wonikro` botics-git/allegro\_hand\_ros2\_v5-3Finger (visited on 12/02/2026).

\[147\] V. V. Patel and A. M. Dollar. “Combining grasping and rotation with a spherical robot hand mechanism”. In: *Nature Machine Intelligence* 7.7 (2025), pp. 999–1009. DOI: `10.1038/s42256-025-01039-1`.

\[148\] S. Yuan, L. Shao, C. L. Yako, A. Gruebele, and J. K. Salisbury. “Design and Control of Roller Grasper V2 for In-Hand Manipulation”. In: *2020 IEEE/RSJ International Conference on Intelligent Robots and Systems* *(IROS)*. 2020, pp. 9151–9158. DOI: `10.1109/iros45743.2020.9340953`.

\[149\] A. Allison, N. Hanson, S. Wicke, and T. Padır. “HASHI: Highly Adaptable Seafood Handling Instrument for Manipulation in Industrial Settings”. In: *2024 IEEE International Conference on Robotics and Automation* *(ICRA)*. 2024, pp. 4191–4197. DOI: `10.1109/icra57147.2024.10611022`.

\[150\] M. Wuthrich, F. Widmaier, F. Grimminger, S. Joshi, V. Agrawal, B. Hammoud, et al. “TriFinger: An Open- Source Robot for Learning Dexterity”. In: *Proceedings of the 2020 Conference on Robot Learning*. Vol. 155. 2021, pp. 1871–1882.

\[151\] Z. Wang, N. M. Freris, and X. Wei. “SpiRobs: Logarithmic spiral-shaped robots for versatile grasping across scales”. In: *Device* 3.4, 100646 (2025). DOI: `10.1016/j.device.2024.100646`.

\[152\] Rainbow Robotics. *RB-Y1 SDK*. URL: `https://github.com/RainbowRobotics/rby1-sdk` (visited on 12/02/2026).

\[153\] ARX Robotics. *ARX robot models*. URL: `https://github.com/ARXroboticsX/ARX_Model` (visited on 12/02/2026).

\[154\] Hello Robot. *Stretch 4: Mobile Manipulator Data Sheet*. URL: `https://hello-robot.com/wp-conten` `t/uploads/2026/05/HelloRobot-DataSheet-Stretch-4-Rev4.pdf` (visited on 12/02/2026).

\[155\] Unitree Robotics. *Unitree ROS robot models*. URL: `https://github.com/unitreerobotics/unitree` \_ros (visited on 12/02/2026).

\[156\] Pollen Robotics. *Microduck: Robot models and reinforcement learning environments*. URL: `https://githu` `b.com/pollen-robotics/microduck_rl` (visited on 12/02/2026).

\[157\] HumaRobotics. *PhantomX Hexapod robot description*. URL: `https://github.com/HumaRobotics/pha` ntomx\_description (visited on 12/02/2026).

\[158\] Unitree Robotics. *Unitree XR Teleoperation: Robot and hand models*. URL: `https://github.com/unitr` `eerobotics/xr_teleoperate` (visited on 12/02/2026).

\[159\] AutoRoboCulture. *Delta robot simulation in Gazebo*. URL: `https://github.com/AutoRoboCulture/d` elta-robot-simulation-gazebo (visited on 12/02/2026).

\[160\] JUKI Corporation. *AMS-221F Series: Interactive 3D model*. URL: `https://www.juki.co.jp/industri` al\_e/xrviewer/?cd=AMS-221F\_E (visited on 12/02/2026).

\[161\] VITONOTODESIGN. *SAFIR S60: Stäubli automatic feeding machine*. URL: `https://vitonoto.design` /projects/safir-s60/?lang=en (visited on 12/02/2026).

\[162\] Haas Automation. *DT-1: Drill/Tap Center*. URL: `https://legacy-aem.haascnc.com/machines/ver` tical-mills/drill-tap-mill/models/dt-1.html (visited on 12/02/2026).

\[163\] SCHMIDT Technology. *ServoPress 616: CAD model*. URL: `https://apps.schmidttechnology.de/ma` schinendaten/en/index.htm?id=2948 (visited on 12/02/2026).

EmbodiVerse: Benchmarking General Physical Intelligence for Open-World Embodiments

\[164\] Project Chrono Development Team. *KrAZ 64431 truck assembly model*. URL: `https://api.projectchr` `ono.org/classchrono_1_1vehicle_1_1kraz_1_1_kraz.html` (visited on 12/02/2026).

\[165\] Vanderlande. *BAGLOAD: Automated baggage loading*. URL: `https://www.vanderlande.com/systems` /make-up/bagload/ (visited on 12/02/2026).

\[166\] ROS-Industrial. *Experimental KUKA manipulator models*. URL: `https://github.com/ros-industria` `l/kuka_experimental` (visited on 12/02/2026).

\[167\] Manitou Group. *MT 730/930: Interactive exterior model*. URL: `https://360.manitou.com/en/mt_73` `0_930/360ext` (visited on 12/02/2026).

\[168\] MisterH. *Harbor crane*. URL: `https://sketchfab.com/3d-models/harbor-crane-d4d582ebd707` 426f93f1f5a9cdd0ce03 (visited on 12/02/2026).

\[169\] alanUscanga. *Gantry crane*. URL: `https://sketchfab.com/3d-models/gantry-crane-76119b46` c26f436ba78f4b53c98fc935 (visited on 12/02/2026).

\[170\] N. Koenig and Open Robotics. *Gazebo Tower Crane Model*. URL: `https://github.com/osrf/gazebo` `_models/tree/master/tower_crane` (visited on 12/02/2026).

\[171\] O. Ibarra. *Freightliner FL70 Chassis*. URL: `https://www.blenderkit.com/asset-gallery-detail` /0c4d0428-b223-4446-8c8d-ebc117c77eef/ (visited on 12/02/2026).

\[172\] vmc-motion. *VMT-CET200: Construction Excavator, Tracked*. URL: `https://github.com/vmc-motion` /cet200 (visited on 12/02/2026).

\[173\] Carpenter\_74. *Excavator Liebherr 956*. URL: `https://www.blenderkit.com/asset-gallery-deta` `il/3a9e6a3f-c9cc-4925-8bbe-4db8355cd8d3/` (visited on 12/02/2026).

\[174\] H. Bairouk. *Snow truck*. URL: `https://www.blenderkit.com/asset-gallery-detail/093578e2-` 5824-4203-864e-66b28d4e32dd/ (visited on 12/02/2026).

\[175\] D. Jud, S. Kerscher, M. Wermelinger, E. Jelavic, P. Egli, P. Leemann, G. Hottiger, and M. Hutter. “HEAP— The autonomous walking excavator”. In: *Automation in Construction* 129, 103783 (2021). DOI: 10.1016 /j.autcon.2021.103783.

\[176\] MC Earthmoving, RW, and EB Modding. *FS22 Cat 320 / 323 Next Gen*. URL: `https://mc-earthmovin` `g.itch.io/fs22-cat-320-323-next-gen` (visited on 12/02/2026).

\[177\] Highway Care. *Falcon 100: Automated Cone Laying Machine*. URL: `https://www.highwaycare.com` /products/innovations-and-automation/automated-cone-laying-machine/falcon-100 (visited on 12/02/2026).

\[178\] Built Robotics. *Solar Piling: RPD 35 and RPS 25*. URL: `https://www.builtrobotics.com/solution` `s/solar-piling` (visited on 12/02/2026).

\[179\] FBR. *Hadrian: Automated Construction Robot*. URL: `https://www.fbr.com.au/view/hadrian` (visited on 12/02/2026).

\[180\] Hilti Corporation. *Hilti Unveils BIM-Enabled Construction Jobsite Robot*. URL: `https://www.hilti.gr` `oup/content/hilti/CP/XX/en/company/media-relations/media-releases/Jaibot.html` (visited on 12/02/2026).

\[181\] Jon Johannesson. *AES Maximo*. URL: https : / / www . jonjohannesson . com / aes (visited on 12/02/2026).

\[182\] OKIBO. *EG6: Autonomous Wall and Ceiling Finishing Robot Technical Data Sheet*. URL: `https://okibo.c` `om/wp-content/uploads/2023/05/Data-Sheet-04.pdf` (visited on 12/02/2026).

\[183\] Westinghouse Electric Company. *Steam Generator Primary Side Services Product Portfolio*. URL: `https://w` `estinghousenuclear.com/data-sheet-library/steam-generator-primary-side-service` s-product-portfolio/ (visited on 12/02/2026).

\[184\] P. J. Hawkins and L. J. Petrosky. “Miniature manipulator for servicing the interior of nuclear steam generator tubes”. U.S. pat. US7314343B2. 2008.

\[185\] Nova Technology. *MAGIC: Miniature Air Gap Inspection Crawler*. URL: `https://www.novatechnologyi` `nc.com/magic` (visited on 12/02/2026).

\[186\] K. J. Hatley and R. M. Hatley. “Miniature air gap inspection crawler”. U.S. pat. US5650579A. 1997.

\[187\] Sewer Robotics. *R125 Crawler*. URL: `https://www.sewerrobotics.com/robotics/r125-crawler` -150-600mm-6-24/ (visited on 12/02/2026).

EmbodiVerse: Benchmarking General Physical Intelligence for Open-World Embodiments

\[188\] X-Human. *K3 Facade Cleaning Robot*. URL: https://x- humanbot.com/products/lingkong- k3

(visited on 12/02/2026).

\[189\] I. Kurinov, M. Ivanov, G. Orzechowski, and A. Mikkola. *Towards Reinforcement Learning Based Log Loading* *Automation*. 2025. arXiv: 2510.26363.

\[190\] Y. Kushihashi, K. Yoshikawa, K. Imai, A. Terashima, Y. Shirai, Y. Suga, S. Sugano, and Y. Miwa. “Development of Tree Climbing and Pruning Robot, Woody-1: Simplification of Control using adjust Function of Grasping Power”. In: *The Proceedings of JSME annual Conference on Robotics and Mechatronics (Robomec)*. 2006, 1A1-E08. DOI: `10.1299/jsmermd.2006._1A1-E08_1`.

\[191\] Ripe Robotics. *Eve: Fruit Harvesting Robot*. URL: `https://www.riperobotics.com/index.html`

(visited on 12/02/2026).

\[192\] J. Janzen, C. Stoeffler, D. Rakovitis, H. Peters, M. Javadi, S. Natarajan, and F. Kirchner. “SHIVAA—an Autonomous Strawberry Picking Robot for Open Fields”. In: *1st German Robotics Conference*. 2025.

\[193\] DFKI Robotics Innovation Center. *BeltManipulator: Robot Model*. URL: `https://github.com/dfki-ri` c-underactuated-lab/BeltManipulator (visited on 12/02/2026).

\[194\] N. Strisciuglio, R. Tylecek, M. Blaich, N. Petkov, P. Bieber, J. Hemming, et al. *TrimBot2020: An Outdoor* *Robot for Automatic Gardening*. 2018. arXiv: 1804.01792.

\[195\] Kinova Robotics. *Kinova ROS Robot Models*. URL: `https://github.com/Kinovarobotics/kinova-r` os (visited on 12/02/2026).

\[196\] Flying Cat. *Pruning Shears*. URL: `https://sketchfab.com/3d-models/pruning-shears-ffe8c4b` 4865247aa8a80027aabe3a2f8 (visited on 12/02/2026).

\[197\] Charlotte\_Eisfeld. *Pruning Shears*. URL: `https://sketchfab.com/3d-models/pruning-shears-0` 9ee949f846a4aa2a63fb3468cd97b8a (visited on 12/02/2026).

\[198\] Mammotion. *YUKA User Manual, Version 5.0, September 2024*. URL: `https://turfco.com.au/wp-con` `tent/uploads/2025/06/YUKA_User-Manual-V5.0_EN_202409-2.pdf` (visited on 12/02/2026).

\[199\] P. Kazanzides, Z. Chen, A. Deguet, G. S. Fischer, R. H. Taylor, and S. P. DiMaio. “An open-source research kit for the da Vinci® Surgical System”. In: *2014 IEEE International Conference on Robotics and Automation* *(ICRA)*. 2014, pp. 6434–6439. DOI: `10.1109/icra.2014.6907809`.

\[200\] ORBIT-Surgical Contributors. *ORBIT-Surgical: Surgical Robot Simulation Assets*. URL: `https://github.c` `om/orbit-surgical/orbit-surgical` (visited on 12/02/2026).

\[201\] M. Ferro, A. Mirante, F. Ficuciello, and M. Vendittelli. “A CoppeliaSim Dynamic Simulator for the Da Vinci Research Kit”. In: *IEEE Robotics and Automation Letters* 8.1 (2023), pp. 129–136. DOI: `10.1109/LRA.20` 22.3222994.

\[202\] Whipsaw. *Aescape: Fully Automated Massage Experience*. URL: `https://www.whipsaw.com/work/aesc` ape-fully-automated-massage-experience (visited on 12/02/2026).

\[203\] Toyota Research Institute. *HSR Robot Description*. URL: `https://github.com/ToyotaResearchInst` `itute/hsr_description` (visited on 12/02/2026).

\[204\] Personal Robotics Lab. *ADA Robot-Assisted Feeding System Models*. URL: `https://github.com/person` `alrobotics/ada_assets` (visited on 12/02/2026).

\[205\] J. Zeps. *Wall-E (Animated)*. URL: `https://sketchfab.com/3d-models/wall-eanimated-a6758de` 2e5a04f9e821596592ef4279c (visited on 12/02/2026).

\[206\] Roborock. *Saros Z70*. URL: `https://us.roborock.com/pages/roborock-saros-z70` (visited on 12/02/2026).

\[207\] Yarbo. *2024 Yarbo Snow Blower User Manual*. URL: `https://support.yarbo.com/portal/en/kb/a` `rticles/2024-yarbo-snow-blower-user-manual` (visited on 12/02/2026).

\[208\] Shark Robotics. *Colossus Firefighting Robot*. URL: `https://www.shark-robotics.com/colossus-fi` refighting-robot/ (visited on 12/02/2026).

\[209\] Hydronalix. *Beach EMILY*. URL: `https://www.emilyrobot.com/emily` (visited on 12/02/2026).

\[210\] FGMEMBERS. *Bombardier-415: FlightGear Aircraft Model*. URL: `https://github.com/FGMEMBERS/Bo` mbardier-415 (visited on 12/02/2026).

\[211\] AeroVironment. *tEODor EVO*. URL: `https://www.avinc.com/solution/teodor-evo/` (visited on 12/02/2026).

EmbodiVerse: Benchmarking General Physical Intelligence for Open-World Embodiments

\[212\] NASA / Johnson Space Center. *International Space Station (ISS) (D) (IGOAL)*. URL: `https://scien` ce.nasa.gov/3d- resources/international- space- station- iss- d- igoal/ (visited on 12/02/2026).

\[213\] Canadian Space Agency. *Canadarm2: Technical Specifications*. URL: `https://www.asc-csa.gc.ca/en` `g/iss/canadarm2/data-sheet.asp` (visited on 12/02/2026).

\[214\] Canadian Space Agency. *Dextre: Technical Specifications*. URL: `https://www.asc-csa.gc.ca/eng/is` `s/dextre/data-sheet.asp` (visited on 12/02/2026).

\[215\] M. G. Bualat, T. Smith, T. W. Fong, E. E. Smith, and D. W. Wheeler. “Astrobee: A New Tool for ISS Operations”. In: *International Conference on Space Operations (SpaceOps 2018)*. 2018.

\[216\] U.S. Naval Research Laboratory. *Northrop Grumman Successfully Integrates Spacecraft for Next-Generation* *Space Robotic Servicing*. URL: `https://www.nrl.navy.mil/Media/News/Article/4207177/nor` throp-grumman-successfully-integrates-spacecraft-for-next-generation-space-r/ (visited on 12/02/2026).

\[217\] J. Kam, A. Mora, B. Coltin, I. W. Park, J. Cortez, R. Garcia, and J. Barlow. “A Three-Finger Gripper Prototype for Autonomous Free-Flying Manipulation of On-Orbit Logistics”. In: *IEEE Space Mission Challenges for* *Information Technology (SMC-IT) Space Robotics Workshop*. 2025.

\[218\] S. Higa, Y. Furuta, Y. Tada, S. Nagasaka, S. Inoue, A. Shibata, et al. “GITAI R1 Rover for Lunar Exploration and Base Construction”. In: *Annual Meeting of the Lunar Exploration Analysis Group*. Abstract 5044. 2022.

\[219\] NASA / Jet Propulsion Laboratory. *Mars 2020 Perseverance Rover: 3D Model*. URL: `https://science.na` `sa.gov/3d-resources/mars-2020-perseverance-rover/` (visited on 12/02/2026).

\[220\] R. P. Mueller, R. E. Cox, T. Ebert, J. D. Smith, J. M. Schuler, and A. J. Nick. “Regolith Advanced Surface Systems Operations Robot (RASSOR)”. In: *2013 IEEE Aerospace Conference*. 2013, pp. 1–12. DOI: 10.110 `9/aero.2013.6497341`.

\[221\] R. P. Mueller, J. D. Smith, J. M. Schuler, A. J. Nick, N. J. Gelino, K. W. Leucht, I. I. Townsend, and A. G. Dokos. “Design of an Excavation Robot: Regolith Advanced Surface Systems Operations Robot (RASSOR) 2.0”. In: *ASCE Earth and Space Conference*. 2016.

\[222\] NASA / Michael D. Carbajal. *Apollo Lunar Module: 3D Model*. URL: `https://science.nasa.gov/3d-r` `esources/apollo-lunar-module/` (visited on 12/02/2026).

\[223\] T. G. Chen, S. Newdick, J. Di, C. Bosio, N. Ongole, M. Lapôtre, M. Pavone, and M. R. Cutkosky. “Locomotion as manipulation with ReachBot”. In: *Science Robotics* 9.89, eadi9762 (2024). DOI: `10.1126/sciroboti` cs.adi9762.

\[224\] D. Morton, M. Cutkosky, and M. Pavone. “Task-Driven Manipulation with Reconfigurable Parallel Robots”. In: *IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS)*. 2024. DOI: `10.1109/IRO` S58592.2024.10801313.

\[225\] M. M. M. Manhães, S. A. Scherer, M. Voss, L. R. Douat, and T. Rauschenbach. “UUV Simulator: A Gazebobased Package for Underwater Intervention and Multi-Robot Simulation”. In: *OCEANS 2016 MTS/IEEE* *Monterey*. 2016, pp. 1–8. DOI: `10.1109/OCEANS.2016.7761080`.

\[226\] UUV Simulator Contributors. *UUV Manipulators*. URL: `https://github.com/uuvsimulator/uuv_ma` nipulators (visited on 12/02/2026).

\[227\] S. Tunyasuvunakool, A. Muldal, Y. Doron, S. Liu, S. Bohez, J. Merel, et al. “dm\_control: Software and tasks for continuous control”. In: *Software Impacts* 6, 100022 (2020). DOI: `10.1016/j.simpa.2020.100022`.

\[228\] Saab Seaeye. *Falcon*. URL: `https://www.saabseaeye.com/solutions/underwater-vehicles/fa` lcon (visited on 12/02/2026).

\[229\] Saab. *HLK-43000 Manipulator: Datasheet, Revision 1 (2023)*. URL: `https://www.saabseaeye.com/up` `loads/hlk-43000_datasheet_rev1-2023.pdf` (visited on 12/02/2026).

\[230\] National Maritime Research Institute. *KRISO Container Ship (KCS): Hull Data and Conditions*. URL: http s://www.t2015.nmri.go.jp/kcs\_gc.html (visited on 12/02/2026).

\[231\] E. Baranger, W. Bragg, and H. Schulz. *Sikorsky-Erickson S-64: FlightGear Aircraft Model*. URL: `https://mi` `rrors.ibiblio.org/flightgear/ftp/Aircraft-2020/Sikorsky-Erickson-S64.zip` (visited on 12/02/2026).

\[232\] lfrecalde1. *Matrice 600 Pro: Webots Model*. URL: `https://github.com/lfrecalde1/matrice_600_p` ro (visited on 12/02/2026).

EmbodiVerse: Benchmarking General Physical Intelligence for Open-World Embodiments

\[233\] H. Gupta, X. Guo, H. Ha, C. Pan, M. Cao, D. Lee, S. Scherer, S. Song, and G. Shi. “UMI-on-Air: Embodiment- Aware Guidance for Embodiment-Agnostic Visuomotor Policies”. In: *2026 IEEE International Conference on* *Robotics and Automation (ICRA)*. 2026.

\[234\] Y. Wang, D. Lee, X. Guo, Y. Zhan, Y. Jiang, B. Saravanan, et al. *AM-Bench: A Modular Simulation Suite and* *Benchmark for Aerial Manipulation Policy Learning*. 2026. arXiv: 2609.00641.

\[235\] S. Wiznitzer, L. Schmitt, and M. Trossen. *interbotix\_ros\_manipulators*. URL: `https://github.com/Int` `erbotix/interbotix_ros_manipulators` (visited on 12/02/2026).

\[236\] TZY-H. *MorphoBall: SphericalRobot Transforms*. URL: `https://github.com/TZY-H/SphericalRobot` \_Transforms- (visited on 12/02/2026).

\[237\] A. Ansari. *snake\_ws: Models and Control of the CMU SEA Snake and Snake Monster*. URL: `https://gith` `ub.com/alexansari101/snake_ws` (visited on 12/02/2026).

\[238\] J. A. Olsen, G. Malczyk, and K. Alexis. “Olympus: A Jumping Quadruped for Planetary Exploration Utilizing Reinforcement Learning for In-Flight Attitude Control”. In: *2025 IEEE International Conference on Robotics* *and Automation (ICRA)*. 2025, pp. 4366–4372. DOI: `10.1109/icra55743.2025.11127737`.

\[239\] eduardmur. *Tesla Roadster Simulator*. URL: `https://github.com/eduardmur/tesla-roadster-si` mulator (visited on 12/02/2026).

\[240\] R. Li, C. Ma, S. Li, Z. Wei, Y. Yao, H. Shi, C. K. Liu, S. Song, and M. Ding. *Handroid: Bridging Dexterous* *Hand and Humanoid*. 2026. arXiv: 2607.16187.

\[241\] Z. Wang, S. Demirtas, F. Zuliani, and J. Paik. “Surface-based Manipulation with Modular Foldable Robots”. In: *npj Robotics* 4, 3 (2026). DOI: `10.1038/s44182-025-00069-6`.

\[242\] M. Li, G. Wang, J. Wang, Y. Zheng, and X. Jiao. “Development of an Inchworm-like Soft Pipe Robot for Detection”. In: *International Journal of Mechanical Sciences* 253, 108392 (2023). DOI: `10.1016/j.ijme` csci.2023.108392.

\[243\] X. Liu, M. Song, Y. Fang, Y. Zhao, and C. Cao. “Worm-Inspired Soft Robots Enable Adaptable Pipeline and Tunnel Inspection”. In: *Advanced Intelligent Systems* 4.1, 2100128 (2022). DOI: `10.1002/aisy.202100` 128.

\[244\] C. Tang, B. Du, S. Jiang, Q. Shao, X. Dong, X.-J. Liu, and H. Zhao. “A Pipeline Inspection Robot for Navigating Tubular Environments in the Sub-centimeter Scale”. In: *Science Robotics* 7.66, eabm8597 (2022). DOI: `10.1126/scirobotics.abm8597`.

\[245\] Y. Toshimitsu, K. W. Wong, T. Buchner, and R. Katzschmann. “SoPrA: Fabrication & Dynamical Modeling of a Scalable Soft Continuum Robotic Arm with Integrated Proprioceptive Sensing”. In: *2021 IEEE/RSJ* *International Conference on Intelligent Robots and Systems (IROS)*. 2021, pp. 653–660. DOI: `10.1109/ir` os51168.2021.9636539.

\[246\] R. F. Shepherd, F. Ilievski, W. Choi, S. A. Morin, A. A. Stokes, A. D. Mazzeo, X. Chen, M. Wang, and G. M. Whitesides. “Multigait soft robot”. In: *Proceedings of the National Academy of Sciences* 108.51 (2011), pp. 20400–20403. DOI: `10.1073/pnas.1116564108`.

\[247\] clarence365. *SpaceX Starship Ship S25 & Booster 9*. URL: https://sketchfab.com/3d- models/ spacex- starship- ship- s25- booster- 9- f76be07d358f454b8396d4e8f1cc5329 (visited on 12/02/2026).

\[248\] MikeNotBrick. *Starship Launch Tower & Launch Pad with Functional Chopsticks (1:144 Scale)*. URL: https ://www.thingiverse.com/thing:5908857 (visited on 12/02/2026).

\[249\] Dream Labs. *Zero-Shot to New Robots: Introducing Dream-1*. Oct. 19, 2026. URL: `https://dreamlabs.a` `i/research/dream-1`.

\[250\] PokeBot. *RoboAPI: Zero-Shot Generalization, Now Within Reach*. Oct. 30, 2026. URL: `https://pokebot` `.com/ai`.

EmbodiVerse: Benchmarking General Physical Intelligence for Open-World Embodiments

## Appendix

## A. Benchmark scope, construction, and validation

**A.1. Embodiment scope**

EmbodiVerse comprises 143 embodiments. These include individual machines and coordinated multi-

component systems, such as an aerial platform with a robotic arm or a drill-pipe handling system where

one machine holds the pipe and another tightens the connection. Their tasks span five application do-

mains: engineering, transport, services, agriculture, and science (Fig. 2). Table 1 lists the embodiments,

brief descriptions and example tasks.

Table 1: **Embodiments in EmbodiVerse.** Brief descriptions and example tasks.

## Embodiment Description

## Example tasks

FrankaPanda \[138\] Fixed robotic arm with a parallel gripper for Cut banana; Set table tabletop manipulation.

FrankaPandaCobotPump \[138, Fixed robotic arm with a vacuum end effector Retrieve shelf product

139\] for retrieving objects from shelves.

MarvinSharpa \[140, 141\] Fixed dual-arm robot with dexterous hands for Dose titrant; Sweep glass fragments coordinated manipulation.

UR5eShadowHand \[142, 143\] Robotic arm with a Shadow dexterous hand for Sort orange; Retrieve bandage from case grasping and manipulating everyday objects.

XArm7AeroHand \[144\] Robotic arm with a tendon-driven hand for Shelve book; Load coffee capsule handling books, capsules and other objects.

KUKAIiwa7LEAPHand \[145\] Robotic arm with a LEAP dexterous hand for Tighten light bulb grasping and turning objects.

FrankaPandaAllegroV5 \[146\] Robotic arm with a three-finger Allegro hand Load microwave; Spray plant leaves for object handling and tool use.

SphinxHand \[147\] Fixed three-finger spherical parallel hand for holding and reorienting objects around a near-fixed center.

Insert D-shaped peg; Scan two cube faces

RollerGrasperV2 \[148\] Three-finger grasper with driven rollers for Feed cylinder axially; Scan block faces feeding and rotating objects within the grasp.

XArm7HASHI \[149\] Robotic arm with actuated chopsticks for Sort small parts handling small parts.

TriFingerEdu \[150\] Tabletop platform with three articulated Position puck; Reorient cube fingers for positioning and reorienting objects.

FrankaPandaSpiRobs \[151\] Robotic arm carrying a flexible tentacle for Extract sleeve reaching and grasping in confined spaces.

RainbowRBY1A \[152\] Wheeled robot with two arms and a movable Restock drinks; Load dishwasher torso for mobile manipulation.

ARXACone \[153\] Mobile dual-arm robot with grippers and a Fold garment; Install memory and lifting torso for household and assembly tasks. graphics card

DualArmMobileManipulator Wheeled robot with two arms, articulated hands and a lifting torso for mobile object handling.

Set table for two; Pack groceries

HelloRobotStretch4 \[154\] Mobile robot with a telescoping arm for Deliver remote to bedside tray reaching shelves and furniture.

UnitreeB1Z1 \[155\] Quadruped carrying a manipulator for Collect litter; Open inspection cabinet inspection and object handling.

SpotArm \[142\] Quadruped with an onboard arm and gripper Position inspection probe for inspection and manipulation.

![Table 1](assets/embodiverse-benchmarking-general-physical-intelligence-for-open-world-embodiment-a00ece37/table-01.png)

Table 1: **Embodiments in EmbodiVerse (continued).**

## Embodiment Description

## Example tasks

Microduck \[156\] Small biped with an actuated lower jaw for Kick ball into goal; Place pencil on target walking, kicking and carrying objects.

PhantomXHexapod \[157\] Six-legged walking robot for traversing uneven Cross drainage channel ground and inspection routes.

UnitreeG1Dex3 \[155\] Humanoid with dexterous hands for Load dishwasher; Pack lunchbox household manipulation.

UnitreeH2Inspire \[155, 158\] Humanoid with Inspire dexterous hands for Place instrument tray carrying and placing objects.

ArcDelta \[142, 159\] Parallel-arm robot for sorting parts and Sort parts by color; Sort conveyor packages on production lines. packages

DrillPipeHandlingSystem Two machines for drill-pipe connections: a pipe handler holds and positions the pipe while an iron roughneck tightens or loosens the joint.

Make up pup joint connection

Industrial robotic arm with interchangeable

ABBIRB6700 Weld steel plates; Weld beam column joint tools for welding, fastening and load handling.

JukiAMS221F \[160\] Sewing machine that moves clamped fabric Sew straight seam; Sew circular patch beneath a stitching head.

StaubliSAFIRS60 \[161\] Threading machine adapted from a textile system for guiding wires and cables through sleeves.

Thread cable through sleeve

CartonFormingMachine Carton-forming machine with transfer and adhesive-dispensing mechanisms for assembling trays.

Form carton tray

HaasDT1 \[162\] Machining center with spindle and Drill and tap hole workholding for drilling and tapping.

SchmidtServoPress616 \[163\] Vertical servo press for press-fitting and Press fit bearing; Extract bushing extracting components.

CounterbalanceForklift Wheeled lifting vehicle with mast and forks for Unload container pallet; Load container pallet handling. pallet

KrAZ64431 \[164\] Articulated tractor-trailer for container Receive and transport container

transport.

VanderlandeBagload \[165, Rail-mounted baggage-handling arm with a

166\] conveyor tray and pusher for transferring luggage.

Feed baggage to scanner

TowbarlessAircraftTractor Tow vehicle that captures and lifts an aircraft Push back aircraft nose wheel for ground maneuvering.

ToyotaRRE160H Reach truck with a moving mast and forks for Store high rack pallet placing pallets on high racks.

ToyotaTurretForklift Narrow-aisle forklift with traversing and Retrieve side rack pallet rotating forks for accessing racks from the side.

CombiliftC4000E Multidirectional forklift for transporting long Deliver long stock stock through confined warehouse routes.

ManitouTelehandler \[167\] Wheeled telescopic handler with forks or a suspended-load hook for reaching over obstacles.

Deliver pallet across barrier; Lower pump

into pit

AutomatedParkingSystem Multilevel parking installation with vehicle Store and retrieve cars lifts and transfer pallets.

MecaluxSCX Aisle stacker crane with a lift platform and Retrieve warehouse pallet telescopic forks for warehouse pallet retrieval.

![Table 1](assets/embodiverse-benchmarking-general-physical-intelligence-for-open-world-embodiment-a00ece37/table-02.png)

Table 1: **Embodiments in EmbodiVerse (continued).**

## Embodiment Description

## Example tasks

BranchingConveyorSystem Conveyor network with gates and diverters for Route parcels by label routing parcels.

RTGContainerCrane Rubber-tired gantry crane with a trolley and Stack container; Load railcar container spreader for container stacking and transfer.

ShipToShoreCrane Quayside crane with a suspended spreader for Unload ship container ship-to-shore container transfer.

OverheadBridgeCrane Overhead bridge crane with interchangeable Load hooked cargo onto truck lifting tools for moving industrial loads.

HarborSlewingCrane \[168\] Slewing harbor crane with cargo-handling tools for unloading containers and bulk materials.

Unload container to quay; Unload bulk

cargo

GantryCrane \[169\] Gantry crane with lifting and turning attachments for positioning beams and tunnel segments.

Place precast beam; Place tunnel segment

TowerCrane \[170\] Tower crane with a slewing jib, trolley and hook hoist for lifting loads to elevated work areas.

Lift basket to floor

TruckMountedCrane \[171\] Truck-mounted telescopic boom and winch for Place rooftop HVAC unit lifting and positioning loads.

VMTCET200 \[172\] Author-designed wheeled excavator with Load stone pile; Connect drainage pipe digging and pipe-handling tools.

WheeledDemolitionRobot Wheeled demolition robot with crushing, Demolish marked wall; Cut rebar shearing and debris-handling attachments.

WheeledBreakerCarrier \[173\] Wheeled carrier with an articulated breaker Break road repair trench and clearing blade for road demolition.

Fill gabion compartments

ClamshellLoaderTruck Truck-mounted articulated loader with a clamshell grab and cargo bed for handling loose material.

SingleDrumRoadRoller Articulated road roller with a front drum and Compact roadbase rear tires for compacting roadbase.

DumpTruck \[174\] Tipper truck with an elevating bed and Deliver aggregate to bays

opening tailgate for delivering aggregate.

MenziMuckHEAP \[33, 175\] Walking excavator with a rotating and tilting Repair dry stone wall grapple for work on uneven terrain.

CatD6Dozer Tracked earthmoving vehicle with an Grade earthwork; Backfill trench adjustable front blade.

Cat320Excavator \[176\] Tracked excavator with bucket and pipe-grab attachments for excavation and pipe placement.

Place drainage pipe

VogeleSuper1800Dash5X Tracked paving machine with a screed for Pave along curb laying asphalt.

Falcon100 \[177\] Road vehicle with mechanisms for deploying Deploy straight cone line; Retrieve traffic and collecting traffic cones. cones

BuiltRoboticsRPD35 \[178\] Tracked machine that grips and hammers Drive solar foundation piles foundation piles into the ground.

Seat pile splice

BuiltRoboticsRPS25 \[178\] Tracked pile-stabilizing machine with an open guide and split stabilizer for supporting pile connections.

FBRHadrianX \[179\] Truck-mounted long-reach arm for placing and Complete masonry corner bonding masonry blocks.

![Table 1](assets/embodiverse-benchmarking-general-physical-intelligence-for-open-world-embodiment-a00ece37/table-03.png)

Table 1: **Embodiments in EmbodiVerse (continued).**

## Embodiment Description

## Example tasks

HiltiJaibot \[180\] Mobile drilling platform with a lift mast and Drill overhead anchor holes overhead drill for installing ceiling anchors.

AESMaximo \[166, 181\] Solar-module installation system combining Place solar modules storage, vacuum handling and fastening arms.

OkiboEG6 \[182\] Mobile wall-finishing robot with spraying and Paint wall patches sanding tools.

SmartliftSL608HLE Glass-handling vehicle with suction cups and powered rotation for positioning facade panels.

Seat facade glass

SandvikDS412i Rock-bolting rig with a feed mechanism and anchor-installation tool for underground support.

Install roof bolt

TERMES \[32\] Small wheel-leg robots that carry bricks and Build wall cooperatively build structures cooperatively.

WestinghousePegasys \[183, Anchored walking robot with probes for Inspect steam generator tubes

184\] inspecting steam-generator tubes.

GEMagicSenior \[185, 186\] Expandable tracked robot for traversing narrow generator air gaps and inspecting defects.

Inspect generator airgap defects

LiebherrA922RailSB60 Rail-capable excavator with an attachment for Replace rail sleeper replacing railway sleepers.

Tamp turnout ballast

PlasserUnimat Railway tamping machine with lifting, lining and tamping mechanisms for turnout maintenance.

SewerRoboticsR125 \[187\] Pipe-traversing robot with a water-jet head for Jet clear pipe sediment sewer maintenance.

HeilSentienASL Side-loading refuse truck with a bin-handling Empty waste bin arm and waste compactor.

Repair snow ruts; Set ski tracks

WinchSnowGroomer Tracked snow groomer with a blade, shaping tool and assist winch for maintaining ski terrain.

XHumanLingkongK3 \[188\] Facade-attached robot with cleaning and Clean facade glass fastening tools for building maintenance.

RunwayMaintenanceVehicle Runway maintenance vehicle with collection, sweeping and water-jet tools for surface cleaning.

Collect runway debris

ForestryForwarder \[189\] Forestry vehicle with a crane, grapple and load Load logs bunk for collecting and transporting logs.

PonsseScorpionKingH7 Wheeled forestry machine with a boom-mounted head for felling and processing trees.

Fell tree; Buck stem to length

Trunk-climbing robot with gripping frames Prune selected branch

Woody1TreeClimbing

Pruner \[190\] and a saw for pruning tree branches.

AgriBotRotaryMower Wheeled field robot with an adjustable cutting Mow inter row weeds disc for weed control.

Spot spray weeds

PrecisionSprayer Wheeled agricultural sprayer with cameras, a tank and independently controlled nozzles for targeted spraying.

RipeRoboticsEveMk5 \[191\] Wheeled robot with a reaching arm and fruit Harvest apples gripper for orchard harvesting.

![Table 1](assets/embodiverse-benchmarking-general-physical-intelligence-for-open-world-embodiment-a00ece37/table-04.png)

Table 1: **Embodiments in EmbodiVerse (continued).**

## Embodiment Description

## Example tasks

DFKIShivaa \[192, 193\] Wheeled harvesting platform with paired arms Harvest strawberries; Harvest tomatoes for picking fruit from crop rows.

GardeningPruner \[194–197\] Wheeled robot with an arm and pruning Prune spherical shrub shears for shaping shrubs.

MammotionYuka Lawn robot with mowing discs, a sweeper and Collect fallen leaves

Sweeper \[198\] a collection hopper for lawn maintenance.

DVRKDualPSM \[199, 200\] Paired surgical manipulators with an Clip blood vessel; Incise tissue endoscope for tissue and instrument handling.

DVRKClassicPSM \[199, 201\] Single patient-side surgical manipulator with a Retrieve surgical needle; Clip blood vessel setup arm and interchangeable surgical tools.

AescapeMassageSystem \[202\] Dual-arm system with a treatment bed and Massage back contact heads for body massage.

ToyotaHSRB \[203\] Mobile service robot with a lifting torso, arm Deliver medicine carton; Clear dining and gripper for fetching and clearing objects. table

ADAWheelchair \[204\] Wheelchair-mounted arm and gripper for Bring mug to mouth; Call and enter assisting everyday activities. elevator

WallE \[205\] Fiction-inspired tracked robot with two arms and front storage for collecting and sorting objects.

Stow recyclables; Sort litter

NordicDinoWBElectric Mobile aircraft washer with a hydraulic arm and dual brushes for cleaning fuselage surfaces.

Clean aircraft fuselage

SarosZ70Inspired \[206\] Mobile floor cleaner combining a pickup arm, Clear cup and clean spill gripper and rotating mops.

YarboSnowRemoval Tracked snow-removal robot with snowblower Clear snow from walkway

Robot \[207\] and plow attachments for clearing walkways.

KarcherCW3 Gantry car-wash system with Wash sedan upper body contour-following brushes and a dryer.

MagirusM32L Ladder truck with stabilizing outriggers and a Position basket at low rise window leveling rescue basket for elevated access.

RosenbauerPanther6x6 Airport fire truck with an articulated water Extinguish aircraft engine fire; Pierce and

Stinger54 turret and cabin-piercing lance. extinguish cabin fire

SharkColossus \[208\] Tracked emergency-response robot with Extinguish warehouse fire; Ventilate firefighting and ventilation attachments. building

HydronalixBeachEMILY \[209\] Water-jet rescue craft with buoyant supports Return person to shore for a person.

DeHavillandDHC515 \[210\] Amphibious firefighting aircraft with scoops Scoop water; Drop water on forest target and tanks for collecting and dropping water.

Inspect suitcase

TeodorEVO \[211\] Tracked intervention robot with a telescopic arm, gripper and cameras for inspecting suspect objects.

Canadarm2Dextre \[212–214\] Long robotic arm carrying two smaller Replace equipment module; Transfer servicing arms for orbital maintenance. payload

AstrobeeBumble \[215\] Free-flying station robot with its original perching arm and gripper for anchoring and cargo handling.

Transport cargo box

NorthropGrummanMRV \[216\] Dual-arm spacecraft for satellite capture, Tow and release satellite; Install mission towing and installation of servicing hardware. extension pod

AstrobeeThreeFinger \[215, Free-flying station robot with a reconstructed Transport cargo box

217\] three-finger gripper for cargo handling.

![Table 1](assets/embodiverse-benchmarking-general-physical-intelligence-for-open-world-embodiment-a00ece37/table-05.png)

Table 1: **Embodiments in EmbodiVerse (continued).**

## Embodiment Description

## Example tasks

LunarExcavator Wheeled lunar rover with an articulated Collect regolith mobile bucket arm for collecting regolith.

LunarManipulator Wheeled lunar rover with an arm and parallel Deploy seismic station; Install solar panel gripper for deploying surface equipment.

GITAIR1 \[218\] Dual-arm lunar rover for equipment Install solar panel stationary; Collect installation and surface sampling. regolith stationary

NASAPerseverance \[219\] Planetary rover with an articulated sampling Collect regolith; Deposit sample tube arm and onboard sample handling.

NASARASSOR \[220, 221\] Regolith excavation robot with front and rear bucket drums for digging and material delivery.

Excavate and deliver regolith

NASAARMADAS \[62\] Coordinated robotic assembly system for installing modular lattice structures and solar modules.

Install support cell; Install solar module

ApolloLunarModule \[222\] Lunar lander with landing legs, a descent Land from vertical descent engine and attitude-control thrusters.

ReachBot \[223, 224\] Robot with extendable booms and distributed rock anchors for traversal and observation in confined terrain.

Observe survey target

DualArmWorkClassROV Thruster-driven underwater vehicle with two Reconnect water coupler; Recover arms for subsea maintenance. discarded net

RexROVOberon7 \[225, 226\] Thruster-driven underwater vehicle with an arm and gripper for benthic sampling and instrument handling.

Validate benthic chambers; Measure

sediment profiles

DMControlFish \[227\] Fish-shaped robot with an articulated tail and Record fish cleaning interaction; Inspect fins for swimming and visual observation. net strands

ZimaBlueCleaner Fiction-inspired underwater robot with an arm and brush for cleaning nets and submerged infrastructure.

Clean aquaculture net; Clear drain check

valve

SMDQTrencher1400 Tracked seabed cable trencher with jetting legs Jet clear cable trench and thrusters for clearing sediment.

Inspection underwater vehicle with a

SeaeyeFalconHLK43000 \[228, five-function manipulator for measurement

229\] and repair.

Measure pipe wall thickness; Patch

aquaculture net

ClearbotClass3 Twin-hull vessel with a conveyor and Collect floating litter collection basket for removing floating litter.

KCSContainerShip \[230\] Container-ship research model with a Berth vessel propeller and rudder for harbor maneuvering.

EricksonS64EAirCrane \[231\] Utility helicopter for suspended-load lifting Extinguish forest fires; Install tower and aerial firefighting. section

M600SpiRobs \[151\] Hexarotor aircraft carrying a flexible tentacle Inspect elevated equipment; Deliver parts for inspection and suspended object handling. bucket

M600Sling \[232\] Hexarotor aircraft with a suspended sling for Place sling load lifting and placing loads.

M600SpiRobsArray \[151\] Hexarotor aircraft with an array of six flexible Collect rooftop litter; Install lightweight tentacles for grasping and aerial placement. module

UMIOnAir \[233\] Multirotor aircraft with a robotic arm and Install and activate lamp; Harvest citrus gripper for aerial manipulation.

FAHexaViperX300 Aerial platform with a top-mounted robotic

Vacuum \[234, 235\] arm and vacuum cup for work on overhead surfaces.

Apply adhesive patch

![Table 1](assets/embodiverse-benchmarking-general-physical-intelligence-for-open-world-embodiment-a00ece37/table-06.png)

Table 1: **Embodiments in EmbodiVerse (continued).**

## Embodiment Description

## Example tasks

M4Morphobot \[38\] Robot combining wheels, legs and rotors for Deliver cargo across trench; Tow tool cart ground travel and flight.

MorphoBall \[236\] Spherical robot with internal driven axes for Traverse ramp rolling along inspection routes.

CMUHEBISnake \[237\] Segmented snake robot for traversing pipes Traverse pipe network; Traverse gravel and uneven terrain. slope

OlympusJumpingRobot \[238\] Four-legged robot with elastic leg mechanisms Jump onto platform for jumping onto elevated surfaces.

TeslaRoadsterThruster Roadster-inspired concept vehicle combining Park car parallel to curb

Concept \[239\] wheels and thrusters for maneuvering.

DocOck \[155\] Fiction-inspired robot with four long Inspect bridge coating; Rescue cat carrier back-mounted arms for suspended work.

ArrayBot \[81\] Tabletop array of moving vertical pins for Transfer parcel transporting and orienting objects.

Handroid \[240\] Reconfigurable robot represented as a desktop Hang mug on hook humanoid or an arm-mounted dexterous hand.

DetachableCrawling Robotic hand that crawls independently and Retrieve keyring

Hand \[39\] docks to an arm for tool use.

ModularFoldable Pair of folding robotic surfaces for transferring Transfer carton

Surface \[241\] and reorienting objects.

PneumaticPipeCrawler \[242, Soft inspection robot that advances through Inspect branch gasket

243\] pipes by anchoring and extending its body.

DielectricMicroCrawler \[244\] Miniature soft pipe crawler with dielectric-elastomer actuation, radial anchors and axial extension.

SopraSoftArm \[245\] Pneumatic continuum arm with an end camera for inspecting spaces behind constrained openings.

Inspect tube weld

Inspect rear terminal

MultigaitSoft Pneumatic soft quadruped with limb and back

Quadruped \[246\] chambers for crawling through low-clearance spaces.

Inspect hidden support

SpaceXSuperHeavy Reconstructed booster and launch tower with

Catch \[247, 248\] actuated catch arms for receiving and supporting the returning booster.

Catch booster

**A.2. Embodiment and scene curation**

**Embodiment preparation.** Embodiment assets are prepared from the following sources, in order of

preference.

1. *Official physical models.* URDF, USD, or MJCF assets from manufacturer or platform developer repositories, SDKs, or model releases provide the starting point. Available kinematic chains, collision geometry, inertial properties, and actuator definitions are retained and checked against the corresponding documentation.

2. *CAD or visual models.* CAD assemblies, Blender projects, or published meshes of the same model are split into articulated subassemblies. Joint axes, parent–child relationships, motion limits, collision proxies, and drives are added to turn the visual assembly into an actuated model. Collision geometry uses separate primitives or meshes to preserve task-relevant openings and cavities.

3. *Reconstruction from references.* If no suitable digital asset exists, the model is built from manufac-

EmbodiVerse: Benchmarking General Physical Intelligence for Open-World Embodiments

turer photographs, dimensioned drawings, and descriptions of its mechanisms. Reference dimen-

sions constrain the overall proportions and component placement, while documented mechanism

layouts guide the articulation. Model substitutions, structural edits, and reconstructions undergo

human review before physical testing.

Missing physical parameters are obtained from manufacturer specifications or published model docu-

mentation where available. For components without link-level inertial data, mass is approximated from

dimensions and material properties, with published assembly masses constraining the component mass

distribution where available. Inertia tensors are calculated using geometric solid approximations, such

as boxes and cylinders, and the parallel-axis theorem for composite parts. Actuator models specify

joint travel, velocity limits, finite force or torque limits, and drive gains. Available manufacturer ratings

constrain the motion and effort limits.

**Visual and physical embodiment review.** Physical consistency checks cover scale, mass distribution

and inertia, and joint axes and limits. Isaac Sim renders, mechanism and end-effector close-ups, and

collision overlays are reviewed for proportions, assembly, materials, and alignment between visual and

collision geometry. Actuation tests in Newton assess joint tracking, motion range, and stability under

the configured control modes and limits. Joint states and rendered motion are reviewed together for

coupled or passive joint behavior, connection integrity, and unintended penetration. Platform-specific

demonstrations cover functions such as driving, takeoff and hover, grasping, tool actuation, or spraying.

**Scene and object curation.** Base scenes and object geometry use assets from 3D libraries, including

BlenderKit, Poly Haven, and BlendSwap, or are built from real-world references. Specialized settings

such as container terminals, subsea worksites, surgical suites, and planetary surfaces are assembled to

match their intended operations. Scene preparation establishes physical scale using product specifica-

tions or reference objects of known size, and sets object placement and material roughness and wear.

Relative proportions, support surfaces, and operating clearances are reviewed together. Static ground

collisions are aligned with the visible terrain. Objects that must move, open, or be manipulated remain

separately addressable, preserving their component structure and task-relevant geometry. Rendered

views and collision overlays support review of the layout, materials, and support geometry. Task-specific

physical interactions are added during assembly (Appendix A.3).

**A.3. Task design, assembly, and multi-physics modeling**

**Task selection.** Tasks are selected from real-world operations supported by each embodiment, reusing

prepared scenes where appropriate. Task design specifies the object interactions and physical mecha-

nisms needed to accomplish the goal, together with available sensing and task-specific evaluation criteria.

Selection emphasizes distinct operations within each embodiment.

**Modular assembly and multi-physics simulation.** Each task adds a USD layer over the prepared em-

bodiment and scene packages. This layer defines the interactive objects, fixtures, task-specific collisions,

and initial poses and states. Newton integrates the task dynamics, and Isaac Sim renders camera images

from the resulting states on the same simulation clock. Physical representations are selected according

to the required interactions:

• *Rigid bodies and articulations:* Simulated with Newton SolverMuJoCo for rigid-body contact and joint dynamics.

EmbodiVerse: Benchmarking General Physical Intelligence for Open-World Embodiments

• *Liquid transfer:* Represented by spherical particles with defined mass and contact radius, integrated with Newton XPBD. Particle mass and fluid density determine the represented liquid volume.

• *Cloth and flexible fabrics:* Modeled as triangular meshes integrated with Newton VBD with self-collision and deformable visual binding.

• *Deformable solids and granular media:* Deformable solids use Newton MPM material points. Granular materials use material-point or discrete XPBD particle representations, with contacts to rigid tools.

• *Elastic rods and vegetation:* Modeled as mass nodes and segments integrated with Newton XPBD, with additional constraints for bending, contact, and task-relevant breakage.

• *Underwater effects:* Buoyancy and hydrodynamic drag contribute forces and torques according to modeled displacement and motion relative to the fluid.

• *Gravity settings:* Gravity is set for the modeled operating environment, including zero-gravity, lunar, and Martian settings.

For coupled solvers, the integration order and exchange of states and contact reactions are specified,

with each rigid body integrated by a single solver.

**Camera placement and layout review.** Agent cameras are mounted on embodiment links or at fixed

sites where external monitoring is appropriate. Their views retain occlusions caused by objects and links.

Overview cameras used for figures are excluded from agent observations. Before physical validation,

multi-view renders are reviewed for initial object placement and support, operating clearances, and

visibility of the interaction area. Layout, camera framing, and field of view are adjusted where needed.

**A.4. Physical validation and pre-evaluation review**

**Actuator-only physical validation.** Physical feasibility is assessed through task execution from the

defined initial state. Preparatory analysis covers the required workspace, robot collision clearance, and

tool contacts, using forward and inverse kinematics where applicable. An engineered controller or plan-

ner completes the task and any required hold using the embodiment’s actuators within their drive limits.

The resulting motion, contacts, and outcome are assessed from the execution video and simulation tra-

jectory.

**Per-task human review.** Before model evaluation, each task undergoes human review of three items.

1. *Instruction.* Goals, constraints, and the simulated time limit must be clear, without prescribing a solution or disclosing evaluator-only tolerances.

2. *Task-specific success criteria.* Criteria are reviewed for alignment with the task goal, including quantitative thresholds, hold durations, failure rules, and process constraints such as protecting non-target plants during mowing or pruning.

3. *Cameras.* Review covers the visibility of task objects and targets and whether the designated views support the intended operation.

## B. Evaluation interface and protocol

**B.1. Task information and observations**

**Instruction.** The instruction states the goal, quantitative requirements, constraints, and task-specific

simulation-time limit in plain language. Additional evaluator tolerances beyond the stated task require-

ments are withheld.

![Table 2](assets/embodiverse-benchmarking-general-physical-intelligence-for-open-world-embodiment-a00ece37/table-07.png)

Table 2: **Information access during an episode.** Observation channels follow each task’s sensor config-

uration.

## Provided to the agent

## Withheld from the agent

Instruction: goal, constraints, simulated time limit Evaluator implementation and additional tolerances

Interface guide shared by all tasks Privileged simulator states (object poses, internal contacts, and unexposed forces)

Control channels: type, unit, range, description Controller internals and private task files

Control period and maximum number of steps per

action

Sensor descriptions: measured quantity, unit, data

shape, and reference frame where applicable

Model files (URDF and meshes), unless removed by Disruption type and settings

the condition

RGB images Camera intrinsics

Joint-state feedback

Force feedback, including fingertip tactile signals

Other onboard sensing

Control step, current command targets, simulated

time, and terminal outcome

**Interface guide.** A shared guide describes the available tools, action format, and termination rules.

Agents may explore embodiment responses before attempting the task, and exploration shares the same

simulated time limit as task execution.

**Task interface.** A description call lists every control channel with its type, unit, range, and function,

together with the control period and maximum number of steps per action. Public channel identifiers

are generic, with their functions explained in the descriptions. Sensor descriptions specify the measured

quantity, unit, data shape, and reference frame where applicable. Under nominal conditions, the em-

bodiment’s URDF and referenced meshes are available. The observation types below are provided in

task-specific combinations (Table 2).

**Camera images.** RGB images are returned from the configured cameras. Camera configurations vary

across embodiments and tasks in projection model, field of view, and mounting pose. They include

pinhole cameras with narrow or wide fields of view, as well as wrist-mounted and rover-mounted fisheye

cameras. Some URDFs include camera frames from which mounting poses may be inferred; camera

intrinsics are withheld.

**Joint-state feedback.** Joint-state feedback consists of numerical position and velocity readings for the

exposed joints. Angular quantities use rad and rad/s; linear quantities use m and m/s. These are

measurements of the embodiment’s response, distinct from the commanded targets. Joint readings

and the force feedback below use the same observation interface, with scalar, vector, or array values

according to the sensor.

**Force and contact sensing.** Task-specific force feedback uses virtual sensors suited to the embodiment

and operational needs. In dexterous manipulation, wrist sensors return three-axis force (N) and torque

(N m) in local sensor coordinates, measuring the connection load, including downstream gravity and

EmbodiVerse: Benchmarking General Physical Intelligence for Open-World Embodiments

inertia. Fingertip tactile signals take the form of a spatial array of three-component contact forces (N)

in the local fingertip frame, with resultant force, compressive normal load, and a binary contact state

derived from the array. Other tasks provide scalar loads or joint drive effort as appropriate. For example,

the bearing press reports axial load, while massage heads report external-force vectors in local tool

frames after gravity and inertia compensation. The available channels and measurement definitions

follow each task’s sensing configuration.

**Other onboard sensing.** Additional onboard observations include range and inertial measurements,

such as those provided during vehicle parking. Lunar landing additionally provides laser ranging and

![Table 3](assets/embodiverse-benchmarking-general-physical-intelligence-for-open-world-embodiment-a00ece37/table-08.png)

Table 3: **Control channel types.** Representative controls, units, and uses.

## Type Unit

## Typical use

Position rad, m Arm, finger and leg joints; steering; booms, buckets and linear actuators

Velocity rad/s, m/s Wheels and tracks; propellers and rotors; spindles, drums and conveyors; hoists; body velocity of aerial, underwater and orbital vehicles

Switch on/off, discrete Vacuum cups, magnets, valves, welding arcs, pumps and tool modes

Thrust N, duty cycle Reaction-control thrusters, descent engines, underwater thrusters and jet throttles

**Channel types.** Tasks in EmbodiVerse expose control channels suited to the embodiment and operation

(Table 3). Position and velocity channels can be combined, for example for a driven base carrying an

arm or tool. A nonzero velocity target remains active until changed, so stopping requires an explicit

zero-velocity target.

**Action format.** Each control step advances simulation time by a fixed control period ∆t, corresponding

to a control frequency of 1/∆t. An action maps channel identifiers to absolute targets and specifies n

control steps to execute, up to a task-specific maximum, corresponding to n∆t of simulated execution

unless the episode terminates earlier. Omitted channels retain their current command targets; an empty

map advances time while holding all targets. Position commands are interpolated smoothly within

configured rate limits, with actual tracking governed by the available drive effort. The response reports

the steps actually executed, the current command targets, and updated observations. A short statement

of intent accompanies each action without affecting control.

**Tools and sandbox.** Two Model Context Protocol (MCP) servers provide task interaction and sandbox

computation. The task server exposes the guide, interface description, observations, actions, permitted

model files and images, and the give-up operation. The sandbox server provides an isolated Python and

shell environment for computations such as URDF parsing, kinematics, image processing, and planning.

Computation uses information supplied through the public interface, without direct access to simulator

internals or private task files. The interface supports direct targets, code-based control, and learned

policies. Task interaction uses the shared tools, and external web search is disabled.

EmbodiVerse: Benchmarking General Physical Intelligence for Open-World Embodiments

**B.3. Success criteria and episode termination**

Task-specific success and failure criteria are defined before evaluation and applied by an independent

evaluator. They check the required outcome, any intermediate constraints, and any required hold du-

ration. For example, placement may require stable support within a target region after release, while a

contact task may impose force limits. The evaluator uses the task-relevant simulation state or outputs;

the agent receives the permitted observations and terminal outcome.

Table 4: **Functional success checks.** Representative outcome and constraint checks; tolerances are

task-specific.

## Task family

## Outcome and constraint checks

Transfer and place The object reaches the target region and remains stably supported after release, with any drop or forbidden-contact constraints satisfied.

Orient and insert The object reaches the specified insertion depth and orientation within the allowed contact loads.

Support and A workpiece remains supported while the required complementary

coordinate operation is completed.

Open or operate A mechanism reaches the required opening or operating state and satisfies any hold requirement.

Lift and transport The load is engaged, transported, and deposited while task-specific sway, tipping, and contact constraints hold.

Excavate and deposit The required quantity of material is transferred from the source to the destination within spill limits.

Inspect and intervene The required observation or measurement is obtained and any specified intervention is completed.

Follow and treat The implement covers the target region while protecting non-target objects and satisfying applicable contact or force limits.

The evaluator checks the criteria after each control step (Table 4). Where continuous holding is required,

elapsed simulation time is accumulated while the condition holds and reset otherwise. Action acceptance

is reported separately from task success; the episode ends automatically when the evaluator’s success

criteria are met. A prohibited event, such as damage to a protected plant, can trigger immediate failure.

Reaching the simulation-time limit or giving up with a stated reason also ends the episode in failure.

**B.4. Implementation of embodiment disruptions**

EmbodiVerse-Disruptions is a 12-task subset of EmbodiVerse-500 used to examine model behavior under

disrupted conditions. Disruptions are implemented at the model-file access (M), observation (O), and

execution (E) interfaces. Nominal conditions involve no disruptions; single-dimension disruptions affect

one dimension, and combined disruptions affect two.

**Task and condition selection.** The 12 tasks span all five application domains and are selected to

vary embodiment morphology, actuation mechanisms, and camera layouts. Disruption conditions target

information or components involved in the operation while preserving a feasible solution to the original

task. Observation disruptions affect selected joint-state or force readings, or selected camera views,

EmbodiVerse: Benchmarking General Physical Intelligence for Open-World Embodiments

while preserving other observations. Joint locking or motion-range restrictions target one joint or a

functionally related group, leaving other joints available for control. Visual disruption conditions account

for the camera configuration: single-camera tasks use local masking, while multi-camera tasks remove

one selected view; blur provides a further condition on one view. The retained image content and other

feedback must remain sufficient for the task.

**Disruption conditions.** M withholds the embodiment’s model files, including the URDF and referenced

meshes, while retaining control descriptions and permitted observations. O transforms the observations

before delivery: numerical channels receive fixed scaling and bias or additive noise, and image channels

receive the selected view removal, fixed local mask, or blur. E changes command delivery or physical

joint constraints, through a fixed simulation-time delay, joint locking, or restricted motion ranges.

Each task has seven single-dimension disruption conditions: model-file absence, two conditions for nu-

merical sensor readings, two image conditions selected according to its camera layout, execution delay,

and joint locking or motion-range restrictions. The three combined disruption conditions combine M+O,

M+E, and O+E using selected single-dimension interventions at their existing strengths. Targets and

strengths remain fixed throughout an episode, including the distribution parameters of random noise.

The task instruction, goals, evaluation criteria, and simulation-time limit are unchanged from the nomi-

nal task; the disruption configuration is withheld from the agent.

**Human review.** Human review assesses the task relevance of the selected targets, the strength of

the resulting effect, and the remaining observations and motion capabilities using paired nominal and

disrupted observations and actuator responses. We verify the physical solvability of each disrupted

variant using the validation procedure in Appendix A.4.

**B.5. Evaluation sets and agent configurations**

**Task selection.** Both nominal subsets span all five application domains and diverse embodiment mor-

phologies. EmbodiVerse-100 is nested within EmbodiVerse-500 and contains one representative task

per selected embodiment. See Appendix B.4 for disruption task selection and validation.

The ten foundation models listed in Table 5 are included in the EmbodiVerse-100 evaluation under nom-

inal conditions. GPT-6 Astra, Claude Opus 5.5, DeepSeek-V4.1-Flash, and GLM-5.3-Flash are evaluated

on EmbodiVerse-500 under nominal conditions and on EmbodiVerse-Disruptions under single-dimension

and combined disruptions.

All agents receive the task instruction and shared interface guide and access the common task and

sandbox tools. Context compaction is enabled so that long episodes can continue beyond a single context

window.

**B.6. Metrics and resource accounting**

We report success rates on EmbodiVerse-100 and EmbodiVerse-500 under nominal conditions. For

EmbodiVerse-Disruptions, success rates are reported separately under single-dimension and combined

disruptions, with nominal performance shown for reference.

**Resource accounting.** Simulation time is the accumulated time advanced by the simulator during an

episode, excluding model inference time. We report mean simulation time and API cost per episode.

API cost follows official model-specific pricing.

![Table 5](assets/embodiverse-benchmarking-general-physical-intelligence-for-open-world-embodiment-a00ece37/table-09.png)

Table 5: **Agent configurations.** We show the harness and reasoning effort used for each model.

## Model Harness

max

GPT-6.2 Astra Codex CLI max

GPT-6.2 Sol Codex CLI max

GPT-6 Astra Codex CLI max

Claude Opus 5.5 Claude Code max

Claude Fable 5.2 Claude Code xhigh

Gemini 4 Neon Antigravity CLI high

Gemini 4 Carbon Antigravity CLI xhigh

Grok 4.7 Grok Build max

DeepSeek-V4.1-Flash Claude Code max

GLM-5.3-Flash Claude Code

## Reasoning effort

## C. Supplementary experiments and qualitative analyses

**C.1. Success rate and API cost on EmbodiVerse-100**

Fig. 18 compares success rate and mean API cost on EmbodiVerse-100. GPT-6.2 Sol achieves 40.0%

success at $9.82 per episode. GPT-6.2 Astra scores 7.0 percentage points higher and costs $6.64 more

![Figure 18](assets/embodiverse-benchmarking-general-physical-intelligence-for-open-world-embodiment-a00ece37/figure-15.png)

**Figure** 18: **Success rate versus API cost on EmbodiVerse-100.** Each point represents one of ten models

evaluated under nominal conditions. Mean API cost per episode is computed at list prices over successful and

failed episodes. The horizontal axis uses a logarithmic scale.

EmbodiVerse: Benchmarking General Physical Intelligence for Open-World Embodiments

**C.2. Applicability of pretrained VLA and WAM policies**

Pretrained vision-language-action (VLA) models and world action models (WAMs) \[28, 43–48\] have

demonstrated strong generalization across standard robotic manipulators and humanoids. Here we

examine whether these policies can generalize zero-shot to EmbodiVerse tasks without embodiment- or

task-specific fine-tuning.

**Structural incompatibility across open-world embodiments.** Current VLA and WAM policies typi-

cally assume fixed camera setups and standardized action spaces tailored to tabletop arms, bimanual

manipulators, or humanoids. By contrast, EmbodiVerse spans open-world embodiments with control

channels across position, velocity, switch, and thrust commands (Table 3). Without embodiment-specific

adaptation and fine-tuning, existing policies can hardly be deployed zero-shot on unseen open-world em-

bodiments.

**Qualitative experiments with VLA and WAM policies.** On embodiments compatible with their con-

trol interfaces, we evaluated two publicly available zero-shot WAMs, Dream-1 \[249\] and Poke-Aurora

(via RoboAPI) \[250\], on EmbodiVerse tabletop tasks: banana cutting with a single-arm Franka Panda,

carton closing with a bimanual ARX ACone, and a simplified banana pick-and-place variant. On banana

cutting, we further varied task instructions and camera framing: for both policies, we compared the

original goal-level instruction against a step-by-step prompt specifying the knife location and sub-goals;

for Dream-1, we additionally tested a prompt detailing the single-arm channel and camera mapping

under both default and closer overhead views alongside wrist views. While Poke-Aurora succeeded in 2

of 5 trials on the simplified pick-and-place variant, both policies failed on the full multi-step tasks across

all tested prompts and camera setups, frequently missing grasps or stalling mid-execution. We further

tested Poke-Aurora on two additional Franka Panda tasks, stool-leg assembly and bottle uncapping with

reagent dosing. In both tasks, the arm moved without making meaningful task progress, failing to make

contact with or engage the stool leg and failing to uncap the reagent bottles or dispense liquid.

To examine whether interface adaptation alone transfers to non-tabletop embodiments, we ran closed-

loop trials with Poke-Aurora on an ADA wheelchair with a mounted arm (opening a cabinet drawer

to retrieve a flashlight) and a truck-mounted clamshell grab (loading loose gravel into the truck bed),

using custom inverse-kinematics adapters to map end-effector pose and opening commands to native

actuators. Even with task-specific setup handled outside the policy, including locking the wheelchair base

and camera gimbal or deploying outriggers, positioning the grab above the stone pile, and mounting a

wide-angle view, the policy made no task progress in either setting. On the wheelchair task, the arm

followed commanded trajectories cleanly yet never contacted the handle or opened the drawer. On the

clamshell loader, many returned action batches violated the normalized opening bounds, and although

the grab descended and closed, it neither lifted nor loaded any gravel into the truck bed.

**C.3. Tool-call sequences behind behavioral patterns**

Fig. 19 traces the tool calls for the two tasks in Fig. 9, screwing in a light bulb and pushing a box

aside. Each row shows one successful episode by GPT-6 Astra (Astra) or Claude Opus 5.5 (Opus). Equal-

width blocks show individual calls ordered by start time. The colors distinguish observation (observe,

read\_preview, and image reads), computation (run\_code and run\_command), action (act), and

information (skill, describe, model\_files, and non-image file reads). Row length gives the total

number of calls. The elapsed evaluation time includes inference, tool execution, and waiting.

![Figure 19](assets/embodiverse-benchmarking-general-physical-intelligence-for-open-world-embodiment-a00ece37/figure-16.png)

**Figure** 19: **Tool-call sequences for selected episodes.** (A) Screwing in a light bulb. (B) Pushing a box aside.

The durations on the right show the elapsed evaluation time for each task.

Across EmbodiVerse-500, Claude Opus 5.5 devotes a larger share of tool calls to code execution than

GPT-6 Astra (22.2% vs. 8.5%, Fig. 8). In the four illustrated episodes, GPT-6 Astra more often alternates

between observation and action, whereas Claude Opus 5.5 relies more on sandbox computation and

upfront planning.

**Observe-then-execute vs. upfront planning in box pushing.** In pushing a box aside (Fig. 19(B)), the

contrast between the two execution styles is stark. After initial task inspection, GPT-6 Astra alternates

almost one-to-one between visual observation and action across the episode, making 129 observation

calls (48.0%) and 126 action calls (46.8%) with only 5 computation calls (1.9%) out of 269 total calls.

This closed-loop observe-then-execute pattern produces repeated corrective maneuvers as the box drifts.

By contrast, Claude Opus 5.5 allocates 25 computation calls (25.8%) alongside 28 observation calls

(28.9%) to compute platform alignment and pushing motions ahead of execution, finishing the transfer

in 37 action calls and 97 total calls.

**Frequent checks vs. batched actions in bulb turning.** In screwing in a light bulb (Fig. 19(A)), contact-

rich dexterous manipulation favors frequent feedback over long open-loop execution. GPT-6 Astra keeps

its action runs short and interleaves visual checks with brief sandbox computations throughout the

episode, using 24 observation calls (16.6%), 53 computation calls (36.6%), and 52 action calls (35.9%)

across 145 total calls. Claude Opus 5.5 instead front-loads information retrieval and computation (27

information calls and 68 computation calls in total) and executes long contiguous blocks of act calls

with sparse visual verification, issuing 165 action calls (59.1%) against only 19 observation calls (6.8%)

out of 279 total calls. Because unverified contact errors accumulate across extended action blocks, this

batched plan-then-execute strategy leads to multiple replanning phases and more than three times as

many action calls as GPT-6 Astra.

**C.4. Further analysis under embodiment disruptions**

On EmbodiVerse-Disruptions, foundation models actively probe how an embodiment responds under

hidden disruptions (Sec. 2.3) and adapt their control strategies online, yet performance hinges on accu-

rate fault diagnosis and cross-signal compensation. As shown in Table 6, GPT-6 Astra and Claude Opus

EmbodiVerse: Benchmarking General Physical Intelligence for Open-World Embodiments

5.5 achieve 33.3% under M, 37.5% and 35.4% under O, and 29.2% and 37.5% under E, respectively.

Among combined conditions, M+E has the lowest success rate for both models, at 16.7%.

Table 6: Success rates on EmbodiVerse-Disruptions by disruption dimension and combination.

Success rate (%)

Condition Tasks × conditions

GPT-6 Astra Claude Opus 5.5 DeepSeek-V4.1-Flash GLM-5.3-Flash

![Equation 1](assets/embodiverse-benchmarking-general-physical-intelligence-for-open-world-embodiment-a00ece37/eq-01.png)

Nominal 58.3 50.0 8.3 0.0 M 33.3 33.3 16.7 0.0 O 37.5 35.4 4.2 0.0 E 29.2 37.5 0.0 0.0 M+O 25.0 33.3 0.0 0.0 M+E 16.7 16.7 0.0 0.0 O+E 33.3 25.0 0.0 0.0

**Error misattribution and incomplete calibration.** Hidden disruption types and parameters compli-

cate the attribution of unexpected responses to observation or execution faults. Even with active probing,

agents frequently misattribute unexpected responses or calibrate only partially. In the forklift task under

command delay, GPT-6 Astra initially mistakes delayed lifting for insufficient actuation under load and

repeatedly raises the lift target. Similarly, in a parallel-parking episode with scaling and bias on the

steering readout, Claude Opus 5.5 calibrates the relationship between steering commands and sensor

readings, yet still treats a zero reading as evidence that the wheels are straight, causing the vehicle to

drift during intended straight-line travel. These cases expose a common diagnostic ambiguity: an unex-

pected response can arise from command execution or from the interpretation of observations. Reliable

diagnosis requires observations that distinguish these explanations before further commands amplify

the error.

**Interaction cost of online identification.** Adaptation without model files can require substantial addi-

tional interaction. Across the 12 tasks, withholding model files increases mean simulation time compared

with nominal conditions, from 217.4 to 241.8 s (+11.2%) for GPT-6 Astra and from 139.9 to 180.7 s

(+29.1%) for Claude Opus 5.5. During suitcase transfer, GPT-6 Astra succeeds both with and without

model files, but simulation time increases from 206.5 to 1009.5 seconds and API cost from $13.93 to

$52.56. The trajectory includes isolated shoulder and wrist probes, tests of conveyor direction, and

repeated checks of whether the suitcase remains supported by the tray or blocked at a conveyor edge.

These repeated checks indicate that online identification must capture how body–environment inter-

actions alter the effects of control commands, with calibration continuing as the task changes those

interactions.

**Feedback and motion compensation under combined disruptions.** Under combined disruptions,

agents must jointly infer how the body responds, which feedback remains reliable, and which actions re-

main feasible. Under M+O, when model files are withheld and joint-state readings are corrupted, agents

can isolate the faulty channel and fall back on vision: during apple harvesting with the URDF withheld

and noise added to a joint reading, Claude Opus 5.5 identifies the sensor noise through repeated mea-

surements under a fixed command, then relies on visual calibration to guide successive grasps. When

model files are withheld and visual coverage is degraded, adaptation varies across models: in the forklift

EmbodiVerse: Benchmarking General Physical Intelligence for Open-World Embodiments

transport task with the URDF withheld and one camera view disabled, Claude Opus 5.5 repeatedly re-

orients its cameras and revises its route near obstacles before failing to complete the delivery, whereas

GPT-6 Astra finishes the task under the same conditions using the remaining views. This contrast high-

lights the difficulty of translating a reduced set of views into a consistent estimate of alignment and

clearance. Under M+E, the lowest success rate among combined conditions highlights the difficulty of

inferring the embodiment’s kinematics and remaining motion capabilities through interaction and using

these estimates to construct a feasible strategy. The apple-harvesting trajectory illustrates the diagnostic

process needed for recovery: Claude Opus 5.5 probes the telescoping stages separately and retracts one

stage to test whether the lack of extension is caused by contact or a persistent restriction, then uses the

remaining stages to complete the harvest. Under O+E, in drawer retrieval with a masked camera region

and a locked arm joint, Claude Opus 5.5 repositions the mobile base to bring the drawer and flashlight

into the arm’s reachable plane, using short pull and lift tests to verify contact and grasping. These cases

demonstrate selective use of reliable feedback and remaining motion capabilities, yet integrating them

into a reliable control strategy remains a bottleneck under combined disruptions.
