---
title: "PyRUA-Dex: Learning Programmatic Policies for Dexterous Bimanual Manipulation with Coding Agents"
source: "Hugging Face Daily & Monthly Papers"
source_id: "huggingface-papers"
category: "paper"
url: "https://arxiv.org/pdf/2611.33144"
author: ""
published: "2026"
fetched_at: "2026-12-17T10:36:46+00:00"
tags: []
---

# PyRUA-Dex: Learning Programmatic Policies for Dexterous Bimanual Manipulation with Coding Agents

_Original: https://arxiv.org/pdf/2611.33144_

**Feixiang Ruan**1*,*4*∗*, **Guodong Lv**1*∗*, **Kewei Zhang**1*∗*, **Wenbo Huang**1*∗*, **Yintianrun Zhang**1, **Qiang Wang**1, **Ruiyang Si**1, **Shunyu Yang**1, **Shulong Jiang**1, **Weicheng Duan**4, **Rui Ni**1, **Jianxin Bi**1*,*2, **Lekai Wang**1, **Yuze Fan**4, **Haobo Li**4, **Zeliang Fu**4, **Jiankun Zhang**5, **Duomin Wang**3, **Enze Xie**3, **Daquan Zhou**1*†*

1Peking University, 2National University of Singapore, 3NVIDIA 4Tongji University, 5University of Chicago

*∗*Equal contribution, *†*Corresponding author

## Abstract

Learning for dexterous manipulation is limited by the scarcity of high-quality demonstrations: retargeting from human video is imprecise, teleoperation gives no force feedback to the operator, and exoskeleton-based collection is hard to scale up. We present **PyRUA-Dex**, a framework that enables coding agents to develop dexterous manipulation through *programmatic policy*, without the need of demonstrations. The programmatic policy is developed in two stages: during *exploration*, multiple agents explore in parallel for task skills and ways to compose them, and a distilling agent condenses the successful attempts into a task library and one program. During *refinement*, this program is improved through randomized layouts for enhanced robustness. In simulated environments, PyRUA-Dex achieves SOTA on the Bench2Dex leaderboard at the time of entry, with a score of 72.9, and reaches 81.0% success on DexJoCo under full randomization, ahead of every trained policy on both benchmarks; an ablation shows that parallel agents, shared memory and state resets are all needed. In real-world experiments on two bimanual platforms with different hands, the programs play the piano, write calligraphy and open a box, succeeding in 86 of 110 and 47 of 80 trials. These results suggest that PyRUA-Dex is an effective framework for developing dexterous manipulation policies with coding agents in the absence of high quality dexterous manipulation demonstrations.

 **Project Page:** `https://vme0522.github.io/PyRUA-Dex/`

§ **GitHub Repo:** `https://github.com/DAGroup-PKU/PyRUA-Lean/tree/dex`

# **Corresponding Author:** Daquan Zhou

**Date:** December 10, 2026

## 1 Introduction

Dexterous manipulation is learned today mainly from demonstrations. Imitation learning \[9, 56\], visionlanguage-action models \[3, 4, 19, 27, 57\] and world-action models \[13\] are all trained on teleoperated episodes, and data generators \[18, 26\] expand a few such episodes into many. For multi-fingered hands, however, high-quality demonstrations are scarce. Retargeting human video to a robot hand is imprecise, teleoperation gives the operator no force feedback during contact, and exoskeleton-based collection is hard to scale. The

**(a)**  Exploration-then-Refinement **Real-world platform**

through Real2Sim2Real

Goal as a language instruction

## Learning in simulation

Stage 1 **Exploration**

Stage 2 **Refinement**

## real-to-sim

8 agents  

1 agent

explore, share memory

fix limitations

distill into one program

select the best version

## sim-to-real

**Frozen program**

**(c)**  DexJoCo: success rate (%)

rand-obj rand-full

**PyRUA-Dex** **88.5** **81.0**

π0.5 54.1 40.3

GR00T N1.5 40.2 30.5

DP-C 47.6 28.4

ACT 35.5 22.7

*Learning Programmatic Policies* **for Dexterous Bimanual Manipulation with Coding Agents**

DP-T 50.4 20.0

GPT-6 Astra, 10× – 87.3

GPT-6 Astra, 1× – 78.2

PyRUA-Dex trained policies online agent

**(b)**  Real-World: successes / trials

Platform A: Sharpa Wave SE Platform B: Wuji Hand 2

**20/20** Cubes to basket **19/20**

**13/20** Stack cubes **12/20**

**9/20** Write Dex **6/20**

**16/20** Open the box **10/20** Piano: Ode to Joy **10/10**

Piano: Twinkle **10/10**

Piano: Frog **8/10**

frozen programs on the robot; in all, 86/110 (A) and 47/80 (B)

**tactile**

## sensing

**(d)**  Bench2Dex: progress score

**72.9**  **PyRUA-Dex**

ME-Dex 1.5 70.5

GigaWorld-Policy-0.6 64.6

Phoenix-MWA 59.1

MXI 50.9

Mora V0 48.2

GR00T N1.7 + tactile 44.6

GR00T N1.7 42.1

π0.5 42.0

**(e)**  Code drives diverse robot hands with/without tactile sensing   tactile sensing none \*DoF controllable in simulation, not the hand's actual DoF

**20 DoF\*** 

**20 DoF\*** 

**13 DoF\*** 

**9 DoF\*** 

**6 DoF\*** 

**6 DoF\*** 

**13 DoF\*** 

**13 DoF\*** 

## Sharpa

## Allegro

## Ability

**DexHand021**

## Orca

**Revo2**

## LEAP

**RH5DG2**

**Bench2Dex**

**(f)**  Simulated and Real-World Evaluation

**6 DoF\*** 

**22 DoF\*** 

**9 DoF\*** 

**20 DoF\*** 

**16 DoF\*** 

**22 DoF** 

**20 DoF** 

## Wuji

## Allegro

**RH56DFX**

## Shadow

## Schunk

## Sharpa Wave SE

**Wuji Hand 2**

## DexJoCo

## Real-World

Bench2Dex Real-World DexJoCo Real-World Bench2Dex Real-World Bench2Dex Real-World DexJoCo Real-World

## Pick, place and sort

## Stack and assemble

## Articulated objects

Bench2Dex 14 · DexJoCo 1 · Real-World 1

Bench2Dex 1 · DexJoCo 2 · Real-World 1

Bench2Dex 4 · DexJoCo 2 · Real-World 1

## Keys, buttons and screens

## Tools and pouring

Bench2Dex 5 · DexJoCo 3 · Real-World 1

Bench2Dex 2 · DexJoCo 3 · Real-World 8

**Figure 1 PyRUA-Dex at a glance.** Center: our real-world platform A playing the piano (a video frame, cut out), with tactile sensing at the fingertips. **(a)** Coding agents learn a task’s program in simulation in two stages, exploration and refinement; the frozen program is deployed in the real world (sim-to-real), and real-world feedback updates the simulation (real-to-sim; Section 3). **(b)** Successes / trials of the frozen programs on the two real-world platforms randomized as well (rand-full; Section 4.6). **(d)** The nine best of the thirteen four-channel entries on the Bench2Dex leaderboard, where PyRUA-Dex is the SOTA at the time of entry (Section 4.2). **(e)** The hands the programs drive, rendered from their models, with the joints driven per hand (DoF) and whether a program receives tactile sensing; *∗*the DoF controllable in simulation, not the hand’s actual DoF (Bench2Dex drives 20 of the Sharpa hand’s 22 joints classes, with the number of tasks per setting and one picture each from simulation and from the real world.

(Section 5). **(c)** DexJoCo success rate with the objects randomized (rand-obj) and with cameras, lighting and textures and 9 of the Allegro hand’s 16); Real-World: the hands of platforms A and B. **(f)** The tasks of the three settings in five

data are also tied to the hand they were collected on, so a new hand requires new data and retraining. Policies trained on such data remain fragile. On Bench2Dex, which evaluates bimanual tasks on 12 arm–hand embodiments \[53\], the strongest trained policies succeed in little more than half of the episodes \[2, 20\], and all of them degrade when the appearance or the placement of objects is perturbed.

Coding agents offer an alternative to collecting demonstrations. A *programmatic policy* represents behavior as a program rather than as network weights, so it can be read, tested and verified \[43, 44\]. Language models already write programs that control robots \[16, 21, 37\] and improve them from environment feedback \[25, 35, 45, 49\], and general coding agents run, test and debug software for hours \[28, 52\]. Robot programs, however, are typically written once from a prompt \[21\] or found by search in a small domain-specific language \[22, 42\], and are not tested for robustness across many scenes. For dexterous hands, the agent has so far stayed in the loop instead: it observes and acts in every test episode \[33\], consumes millions of tokens per episode, and still fails most episodes within the benchmark’s step budget. We ask whether a coding agent can *learn* a

dexterous task once, during development, and produce a program that then runs on its own, reliably and without per-episode cost.

Learning such a program poses two problems. The first is discovering a solution: the grasps, the order of the two hands and the motions that complete each stage of the task. This is a search problem that needs many attempts, and it goes faster when parallel agents share their progress. The second is making the solution robust. A dexterous task consists of consecutive stages, so its success rate is the product of the *stage success* *rates*. A program that works on one scene can therefore fail on most others: five stages at 80% each give an overall success rate of only 33%. Robustness requires measuring every stage over many scenes and improving the least reliable one.

PyRUA-Dex addresses the two problems in two stages (Figure 2). In the *exploration* stage, eight coding agents work on one task in parallel in simulation. They write and run code, reset the simulator to retry a stage, use the number of completed stages as feedback, and share their progress through a common memory. A distilling agent then condenses the successful programs into a task library and one program. In the *refinement* stage, an agent runs this program on many randomized scenes, measures the success rate of each stage, improves the least reliable one, and keeps a new version only if it does no worse on scenes that no agent has seen. The final program is plain Python and runs on its own.

Our contributions are as follows:

- **PyRUA-Dex, a framework that enables coding agents to develop dexterous manipulation policies as pro-** **grams.** Writing the success rate as a product of stage success rates, we split development into exploration, where parallel agents with state resets and a shared memory find a way through every stage, and refinement, where an agent repairs the stage that limits the success rate. The program takes the inputs of an ordinary policy and runs without a language model, and a primitive library generated from each robot’s description lets the same agents drive hands with 6 to 22 joints.

- **A comprehensive evaluation on both simulated and real-world tasks.** PyRUA-Dex scores 72.9 on Bench2Dex, the SOTA on its leaderboard at the time of entry, and succeeds in 81.0% of the DexJoCo \[46\] episodes under full randomization, against 40.3% for the strongest trained policy (Sections 4.2 and 4.6). At the benchmark’s step budget, the frozen programs succeed 2.4 times as often as the same model acting online (Section 4.5). Ablations show that parallel agents, the shared memory and state resets are each needed, and refinement adds 16.0 points. On two real bimanual platforms, the frozen programs succeed in 86 of 110 and 47 of 80 trials.

- **Verification of the Real2Sim2Real approach on two different hands in real-world tasks.** Programs are developed only in a calibrated simulation of each platform, updated between rounds of refinement with what the robot reveals; the robot runs them frozen, with no demonstrations and no tuning on the robot. The framework holds for 22-DoF hands with fingertip tactile sensors and for 20-DoF hands without them; on the first, fingertip tactile feedback raises the success rate from 53% to 78%.

## 2 Related Work

**Learning dexterous manipulation.** Reinforcement learning \[7, 30\] has produced dexterous skills in simulation and on hardware, at the price of task-specific rewards and large-scale training per skill. Imitation learning from teleoperated demonstrations \[9, 56\] and vision-language-action models \[3, 4, 19, 27, 55, 57\] are now the dominant recipe, with data generators \[18, 26\] reducing the number of human episodes, and recent benchmarks \[6, 24, 46, 47, 53\] evaluate them across hands and settings. To reach hardware, a common route is to train in a simulation built from the deployment scene \[8, 10, 41, 50\], with randomization \[31, 39\] covering what the model gets wrong. PyRUA-Dex takes the same route to the real robot but trains no network: agents write and test a program in simulation, and the program is what transfers.

**Programmatic policies.** Programmatic reinforcement learning \[43, 44\] represents a policy as a program in a symbolic language, which is easier to interpret and verify than a neural policy; to keep the search over programs tractable, the languages are small and the programs short \[22, 42\]. Language models write such programs directly: they compose perception and motion primitives from a task description \[16, 21, 37\], keep libraries of programs that worked \[45\], refine reward code from training outcomes \[25\] and generate tasks and

## Inputs

## Learning in simulation

**Stage 1 · Exploration** eight agents

**RGB cameras**

**× 8**

**Joint positions**

## Exploration with state resets

layout agent

program

**Tactile feedback**

 





## Shared

 **Task instruction**

state reset

## memory

**Primitive library**

 **Program evaluation**

**Stage count**

 **Distillation** **one program**

not given

place\_flat\_right reached by s01, s02, ..., s08

**Object poses**

How — **s06** whole-mask index pinch, reproduced by **s01**.

... pad/index width .025, clearance .025 ... Close .004

How — **s03**’s XY-only core recovery ... the carry lost the

**Simulator state**

driver; ... Restore the initial state, measure a current ...

## Real-to-sim: a calibrated simulation

**Sim-to-real: frozen programs on the real robot**

cameras hand drives tactile feedback objects

Real-World Simulation simulation's outlines Simulation Real-World

## Frozen program

example: Bench2Dex task 12

**Program** pseudo-code

**Stage 2 · Refinement** one agent

setup(cb, ctx) for stage in STAGES:

ok = stage(cb, ctx) # measure, act, check # failed stages run again # no language model

 **Stage-wise failure analysis**

held-out, of 32

**Program of Stage 1**

## exploration

Bench2Dex

## refinement

def setup(cb,ctx): ...

def place\_flat\_right(cb,ctx): **32 32**

def place\_phillips\_left(cb,ctx): **31 30**

def hammer\_strike\_wood(cb,ctx): 4 **17**

"""... one aimed blow.""" **bottleneck**

*“No report run executed the intended*  *downstroke or reached hammer deposition.”*

**SOTA, 72.9**

def place\_hammer(cb,ctx): 0 **15**

DexJoCo

**Bottleneck refinement**

**Program selection**

**88.5 / 81.0%**

   

## feedback

**Figure 2 Overview of PyRUA-Dex**, with Bench2Dex task 12 as the example (two screwdrivers into a box, one blow of the hammer on a block, the hammer into the box). All learning takes place in simulation. **Stage 1 (exploration):** eight agents (one is drawn) explore the task, each on a training layout of its own with state resets, and share a memory, from which two of their notes are quoted; their programs are evaluated without the agents and distilled into a task library and one program. **Stage 2 (refinement):** one agent finds the program’s bottleneck stage by a stage-wise failure analysis, refines it on randomized layouts and selects the version with the best held-out record; the program is shown as code, each stage function with the held-out layouts (of 32) that complete its stage after exploration and after refinement, and in the bottleneck’s band the agent’s own words on why it fails. The resulting program (right, as pseudo-code) runs frozen, without a language model. **Bottom:** for the real world, the simulation is built from the real scene (real-to-sim), both stages run in it, the frozen program is transferred (sim-to-real), and real-world feedback updates the simulation for the next round of refinement.

simulations \[48, 51\]. These systems write a program once or improve it over a handful of trials, mostly for parallel-jaw grippers \[11, 23, 38\]. PyRUA-Dex writes general Python programs for multi-fingered hands and develops them against success rates measured over hundreds of randomized layouts.

**Coding agents for robots.** A coding agent can control a robot directly, observing and issuing commands throughout every episode \[12, 17, 32, 33\]; it keeps its full reasoning at test time but pays for it in tokens, time and step budget in every episode. The alternative is to let agents develop programs that then run without them \[34\]. RAX \[14\] scales exploration by coding agents to as many as 256 episodes per task and compiles what it finds into modular programs, and the PyRUA family studies token-efficient execution \[36\], data generation \[54\], self-improvement on real robots \[49\] and what agents learn from a benchmark’s success criteria \[15\]. PyRUA-Dex belongs to this second line and targets dexterous hands: parallel agents explore a task in simulation, a second stage refines the resulting program stage by stage, and the program that is handed over calls no language model.

## 3 Method

PyRUA-Dex learns one programmatic policy per task in simulation and deploys it as a frozen program (Figure 2). Learning proceeds in two stages, both carried out by general coding agents: Codex CLI sessions \[28\] of GPT-6 Astra \[29\], each equipped with a shell, its own simulator instance and a library of perception and control primitives shared by all robots (the *codebox*). *Exploration* (Stage 1) searches for a program that completes the

task at all; *refinement* (Stage 2) improves how reliably that program completes the task on unseen layouts.

### 3.1 Problem Formulation

For each task *τ*, stated as a goal in natural language for two arms with multi-fingered hands, we seek a policy in the form of a program *πτ*. At step *t* it maps the observation history to an action,

*at* = *πτ*(*o≤t*)*,* (1)

where *ot* contains what a learned policy receives on the benchmark (the RGB images of the cameras with their calibration, the joint positions of arms and hands, and the fingertip tactile maps) and *at* is a joint-position target. The program may call the robot’s forward kinematics and a segmentation model \[5\], but it receives no simulator state, object pose, stage count or success signal, and it calls no language model.

A task is evaluated over *layouts ξ ∼Dτ*, initial states of the scene that differ in object poses, physical parameters and appearance, and its progress is measured by *K* ordered *stages*, sub-goals that the simulator counts the first time they are reached. Let *ρk*(*ξ*) *∈{*0*,* 1*}* indicate that *πτ* reaches stages 1*, . . . , k* on layout *ξ*, with *ρ*0 *≡*1, and let *σ*(*ξ*) *∈{*0*,* 1*}* indicate success, which requires all stages and the task’s final conditions within the episode’s step budget, so that *σ ≤ρK*. We define the *stage success rate* of stage *k* as the fraction of layouts that reach it among those that reached the stage before,

E*ξ* \[*ρk*(*ξ*)\] E*ξ* \[*ρk−*1(*ξ*)\]*,* *k* = 1*, . . . , K,* *rk*(*πτ*) = (2)

with the convention 0*/*0 = 0, so that the success rate factorizes along the chain of stages:

*K* ∏︂

SR(*πτ*) = E*ξ* \[*σ*(*ξ*)\] = *s*(*πτ*)

*s*(*πτ*) = Pr \[*σ* = 1 *| ρK* = 1\] *.* *rk*(*πτ*)*,* (3) *k*=1

The factorization in equation 3 motivates the two stages. A program is useful only once every stage success rate is positive, which requires a search over grasps, hand orders and motions on a few layouts: the task of exploration. Once every rate is positive, the product dominates, and because *∂*log SR*/∂rk* = 1*/rk*, the largest gain comes from the least reliable stage, the *bottleneck*, and finding it requires stage success rates estimated over many layouts: the task of refinement.

Learning a task is therefore a search over programs under a development budget:

*n*dev(*πτ*) *≤B,* *πτ ∈*ΠSR(*πτ*) max subject to (4)

where Π is the set of programs of the form given in equation 1, SR the success rate on the benchmark’s test layouts, *n*dev the number of simulated layouts spent on development and *B* their budget (Section 4.1). The test layouts are never used during development. Agents interact only with *training layouts*, on which they also see the simulator’s stage count, and a fixed set of 32 *validation layouts* per task, never shown to any agent, decides whether a new program replaces the current one.

### 3.2 Policy Representation

**Program structure.** Every program has the same staged form: a setup function that measures the scene, and one function *fk* per stage, executed in order by a fixed runner within the episode’s step budget (Appendix B, Figure 7). Each *fk* starts from where *fk−*1 left the robot and the scene, works toward stage *k* and returns whether, by the program’s own measurement, the stage holds. A failed function does not abort the episode: later functions check on entry what they need, and the runner calls the failed functions again while steps remain. This form lets measurements be reported per stage, functions written by different agents be combined, and a single stage be executed in isolation.

**Perception and control primitives.** Hands are what makes these tasks hard to program: the twelve hands of Bench2Dex have 6 to 22 driven joints, named and arranged differently on each robot, and whether a grasp holds is revealed only by touch. Agents and programs therefore control every robot through one library of primitives, which is generated from the robot’s description file. It models each hand as fingers and a thumb whose joints are grouped by function (bend, curl, spread), derives which object widths each set of fingers can hold, and exposes hand primitives at that level: shape the hand, grasp an object of a measured size, close until it is held, check that it is still held. Contact is read from the fingertip tactile maps and from the lag between commanded and measured joint positions. Arm primitives move a frame of the hand to a target and report an unreachable or colliding pose before moving, and perception primitives locate objects from the calibrated cameras with SAM 3 \[5\]. Every primitive returns an outcome with its reason, so a program can check each step and retry. The same primitives drive all hands in our experiments (Appendix B).

**Tactile feedback.** Tactile feedback tells a program what vision cannot: whether a finger has met an object and whether a grasp holds. It is used in the program itself and in both stages of its development. *In the* *program*, contact ends motions and verifies their result: a closing finger stops where it meets the object, a hand approaches a surface until it is felt, and after a grasp or a lift the program asks whether the object is held, has slipped or was never grasped. *During exploration*, an agent reads after any motion what each fingertip pad feels (in contact or not, where and how deep), so it learns why an attempt failed, not only that a stage was not counted; the checks it writes into a stage function are these same readings. *During refinement*, the outcomes that stage functions return on failed layouts (never grasped, slipped, lost in transport) show whether to repair the approach, the grasp or the transport. The primitives calibrate every fingertip once against what it reads with and without contact and add joint lag where a sensor is coarse (Section 6). On the real robot, the hands of one platform report force and contact point at each fingertip, and those of the other have no fingertip sensors, so their programs detect contact from the finger joints alone (Section 5).

### 3.3 Stage 1: Exploration

Exploration runs eight agents on a task in parallel. Each receives the task library, initialized from the task’s definition, a training layout of its own, and one of the stages not yet solved as its assignment.

**Exploration with state resets.** An agent controls the robot interactively through the primitives and queries the simulator’s stage count after each attempt. It can checkpoint the simulator’s state during an episode and reset to a checkpoint, eight times per layout, so that it retries one stage many times without repeating the stages before it.

**Shared memory.** The agents of a task share one memory with three parts. An *event log* is written automatically, not by an agent: for every finished attempt it records the stages the simulator counted, the step at which each was reached and the state resets used, and for every evaluated program how often each stage was reached. *Notes* are kept by a dedicated curating agent, which reads each event together with the code and working notes of the agent that produced it. They have a fixed structure: for each stage, the method that reached it (its primitives and parameters in order, and what must hold beforehand), what was tried without reaching it and how that failed, and what is still untried, followed by the record of each program and the assignment of each agent. A *code folder* holds, copied unchanged, each function that reached a stage. A stage reached for the first time is announced to all agents at once, and every agent receives what is new in the notes in its next tool reply, so a stage solved by one agent becomes the starting point of the others and a failed approach is not tried twice. Because its entries come from single attempts with state resets, the memory states that a method exists but gives no success rate, and it describes how a quantity is measured, never the coordinates of one layout.

**Program evaluation and distillation.** Each agent ends by writing a program that reproduces what it achieved, and every program that reached a stage is evaluated without the agent on eight fresh training layouts. A distilling agent then reads all evaluation records and writes the task library: what is established about the task, how each stage was solved and how often, with code, and what remains unsolved. It also selects the task’s program: the evaluated program with the best record (completions, then mean stage rate, then fewer steps), or a composition that takes each stage function from the agent whose program reaches that

stage most often, itself evaluated before it can be selected. The selected program replaces the current one only if it is no worse on the validation layouts.

### 3.4 Stage 2: Refinement

Refinement starts from the program and task library of exploration, and a single agent edits the program.

**Stage-wise failure analysis.** Before the agent starts, the program runs without the agent on 32 fresh training layouts, and the result is broken down by stage: for each stage, how many layouts entered it, how many reached it, how its function ended on the others and how much of the step budget was left. Layouts are grouped by the first stage they missed, which gives the stage success rates of equation 2 and shows the bottleneck before any change is made.

**Bottleneck refinement.** The agent works on one stage at a time, the bottleneck first. It opens failing layouts interactively, repairs the stage function with the help of state resets, and then runs the program without itself in the loop on tens of fresh layouts. To keep these measurements cheap, a *partial rollout* executes the program only up to the stage under work, so thirty layouts return in about the time those stages take on one. During refinement an episode has twice the benchmark’s step budget, so that a stage is made reliable before it is made fast.

**Program selection.** After every 160 training layouts, the current version is evaluated without the agent, at the benchmark’s step budget, on 32 fresh layouts and on a fixed held-out set of 32 layouts of which the agent sees only the counts. The agent stops when the task completes on most held-out layouts, when the stage success rates stop improving, or when its 1,500 layouts are used up. A distilling agent selects the version with the best held-out record, and, as in exploration, this version replaces the current program only if it is no worse on the validation layouts; otherwise the program from exploration is kept.

### 3.5 Sim-to-Real Transfer

For a real robot, both stages run in a simulation of the robot’s scene, and the robot itself only executes frozen programs (Figure 2, bottom). We build the simulation from the platform’s calibration and from objects reconstructed from photographs (real-to-sim), randomize in every layout what the calibration leaves uncertain, and run exploration once. Refinement then alternates with the robot: after each round the program is executed on the robot, the discrepancies it reveals are written back into the simulation as updated physical parameters or task rules, and the next round refines the same program in the updated simulation (Section 5). Each real platform has its own calibrated simulation, and no program is tuned on the robot.

## 4 Experiments

We evaluate PyRUA-Dex on two simulated benchmarks in this section and on two real bimanual platforms in Section 5. The experiments answer six questions, each about a separate comparison:

- **Q1:** Do programs written and iteratively refined by coding agents outperform policies trained on demonstrations? (Section 4.2)

- **Q2:** Which parts of exploration are needed? (Section 4.3)

- **Q3:** What does refinement contribute beyond exploration? (Section 4.4)

- **Q4:** Is a frozen program better than the same model acting online? (Section 4.5)

- **Q5:** Does the method generalize to another benchmark and simulator? (Section 4.6)

- **Q6:** Do the programs work on real robots with different hands, and does fingertip tactile feedback help there? (Section 5)

### 4.1 Experimental Setup

**Benchmarks and metrics.** We use Bench2Dex \[53\], with 26 bimanual tasks, each paired with one of 12 arm–hand embodiments, and DexJoCo \[46\], with 11 tasks for Allegro hands; together they cover twelve dexterous hands with 6 to 22 driven joints (Figure 1e,f). On Bench2Dex we follow the leaderboard protocol \[2\]:

**Table 1 Bench2Dex results** (26 tasks; success rate per channel and four-channel means).

Success rate per channel (%) Four-channel mean

Method Type Demos LLM None Equi. Inv. Full SR (%) LSCR (%) Eff Score

![Equation 1](assets/pyrua-dex-learning-programmatic-policies-for-dexterous-bimanual-manipulation-wit-ad14d56b/eq-01.png)

✗ ACT \[56\] IL 29.3 15.5 14.8 12.8 18.1 34.9 0.967 33.5 ✗ Diffusion Policy \[9\] IL 8.9 3.0 3.2 3.4 4.6 18.3 0.865 19.0 ✗ *π*0*.*5 \[3\] VLA 35.2 21.2 26.8 26.2 27.4 44.7 0.960 42.0 ✗ GR00T N1.5 \[27\] VLA 38.0 16.3 24.3 20.8 24.9 45.2 0.930 40.8 ✗ GR00T N1.5 + tactile VLA 38.5 17.2 23.3 22.8 25.5 46.5 0.946 41.9 ✗ GR00T N1.7 VLA 39.4 13.2 28.5 27.9 27.2 45.5 0.940 42.1 ✗ GR00T N1.7 + tactile VLA 44.2 14.5 30.7 29.2 29.7 48.4 0.950 44.6 ✗ Mora V0 VLA 38.8 29.5 32.5 32.1 33.2 52.3 0.974 48.2 ✗ MXI VLA 38.4 37.3 35.8 36.0 36.9 54.8 0.970 50.9 ✗ Phoenix-MWA \[1\] WAM 54.2 38.5 44.1 45.6 45.6 65.6 0.903 59.1 ✗ GigaWorld-Policy-0.6 \[13\] WAM 55.4 48.2 51.4 50.5 51.4 70.9 0.962 64.6 ✗ ME-Dex 1.5 \[20\] VTA 65.3 55.8 57.2 56.1 58.6 76.3 0.979 70.5

26.2*†* GPT-6 Astra agent, 1*×* \[33\] Agent ICL test – – – – – – – 61.5*†* GPT-6 Astra agent, 10*×* \[33\] Agent ICL test – – – – – – –

✗ Program without exploration, one run Agent dev. 1.3 0.7 0.8 1.3 1.0 6.2 0.736 10.6 ✗ Program without exploration, eight runs Agent dev. 10.2 9.2 9.1 9.2 9.4 33.9 0.844 27.9 ✗ PyRUA-Dex, exploration only Agent dev. 44.9 45.8 44.3 43.4 44.6 67.0 0.889 59.1 ✗ PyRUA-Dex Agent dev. 60.8 62.1 58.0 61.5 60.6 82.3 0.859 **72.9**

Baseline numbers are the official leaderboard’s. Demos: trained on the benchmark’s teleoperated demonstrations (ICL: read in context). LLM: none (✗), acting in every test episode (test), or used only during development (dev.). PyRUA-Dex: one development run per task, evaluated once. Programs without exploration: the same agent writes the program without controlling the robot interactively (Section 4.3).*†*Full channel only: the online agent’s leaderboard entries, 260 episodes at 1*×* the step budget and 78 at 10*×*; the 78 episodes that its report runs at every budget give 25.6% at 1*×*, which Section 4.5 uses.

every task is evaluated on four channels of 50 episodes, the unperturbed layouts (None) and layouts perturbed along the invariance axis, which leaves the correct action unchanged (Inv.), along the equivariance axis, which changes it (Equi.), or both (Full). We report the success rate (SR), the latched stage completion rate (LSCR, the mean fraction of stages reached), the efficiency (Eff, the expert’s steps divided by the steps of successful episodes) and the leaderboard’s Score = 0*.*45 SR + 0*.*45 LSCR + 10 Eff, with SR and LSCR in percent. On DexJoCo we report the success rate over three seeds of 50 episodes per task, with the objects randomized (rand-obj) and with cameras, lighting and textures randomized as well (rand-full). Appendix A describes both benchmarks.

**Implementation.** All agents are Codex CLI sessions of GPT-6 Astra at the highest reasoning effort, with no memory across sessions. Exploration uses eight agents per task, each with eight training layouts and eight state resets per layout. Refinement uses one agent per task and at most 1,500 training layouts, with an evaluation on 32 fresh and 32 held-out layouts after every 160 (the budget *B* of equation 4). A program replaces the current one only if it is no worse on the 32 validation layouts. No budget limits time or tokens. Each task is developed in a single run (one exception, Appendix C), and its final program is evaluated once on the benchmark’s test layouts, with access to the program’s own inputs only.

**Baselines.** We compare with three groups of methods (Appendix A lists them individually). *Trained policies* learn from the benchmarks’ teleoperated demonstrations: on Bench2Dex, every leaderboard entry that reports all four channels, covering imitation learning (IL), vision-language-action (VLA), world-action (WAM) and visuo-tactile action (VTA) models \[1, 2, 13, 20\]; on DexJoCo, the benchmark’s five trained policies \[46\]. The *online agent* is the GPT-6 Astra agent of SenseNova \[33\], which uses the same model as PyRUA-Dex but controls the robot in every test episode after preparing in context on the task’s training data. *Programs* *without exploration* use the same agent, primitives and task definition as PyRUA-Dex, but the agent never controls the robot interactively: it writes the program and runs it once, or runs and revises it eight times.

### 4.2 PyRUA-Dex Sets a New SOTA on Bench2Dex

PyRUA-Dex scores 72.9 on Bench2Dex, the SOTA on its leaderboard at the time of entry (Table 1, Figure 3a). Its success rate of 60.6% and stage completion of 82.3% exceed those of every trained policy, including ME-Dex

**(a)**  Bench2Dex score

**(b)**  Success rate vs. stage completion

**72.9**

## PyRUA-Dex

70.5

ME-Dex 1.5

+13.8

64.6

GigaWorld-Policy-0.6

**59.1** 59.1

## PyRUA-Dex, exploration only

70

Phoenix-MWA MXI

50.9

60

48.2

Mora V0

44.6

GR00T N1.7 + tactile GR00T N1.7 π0.5

42.1 42.0 41.9

40

GR00T N1.5 + tactile GR00T N1.5 ACT

30

40.8

33.5

19.0

Diffusion Policy

Bench2Dex score

**(c)**  Success rate vs. execution budget

## PyRUA-Dex

## PyRUA-Dex

## PyRUA-Dex,

60

ME-Dex 1.5 **exploration only**

ME-Dex 1.5

GigaWorld

50

## PyRUA-Dex,

## exploration

40

## only

**2.4×**

π0.5

online agent (GPT-6 Astra)

0.55× 1× 2× 3× 5× 10×

Success rate (%)

Execution budget (× benchmark steps)

**Figure 3 Bench2Dex results. (a)** Score of every four-channel entry; the dashed line marks the best trained policy. **(b)** Success rate against latched stage completion of the same entries. **(c)** Full-channel success rate against the execution budget; the frozen programs spend no tokens at test time; arrow: the benchmark’s own budget; dotted line: where the online agent matches them.

1.5, which fine-tunes one checkpoint per task. The lead is largest in stage completion (Figure 3b): when a program fails, it has usually completed part of the task, because each stage function checks its own result and the next one starts from what is there.

**The programs are robust to perturbations.** The success rate of PyRUA-Dex varies by only 4.1 points across the four channels, and the equivariance channel, in which the perturbation changes the correct action, is its best. Every trained policy loses most on the perturbed channels; GR00T N1.7 drops from 39.4% to 13.2%. A program measures the scene in every episode and computes its motions from that measurement, whereas a trained policy reproduces the mapping it saw in the demonstrations.

**The margin is widest where precision and order decide the task.** PyRUA-Dex exceeds the best trained policy on 15 of the 26 tasks (Appendix C, Figure 8). The widest margins are on the bimanual piano melody (99.5% against 32.0%), ball sorting and baking-tray preparation. A trained policy leads on the other 11 tasks. On three of them our programs almost never succeed, each with a stage that no agent solved during development: placing the pan with the bread on its stand, returning the bottle after pouring from hand to hand, and completing the jigsaw within the step budget. In answer to Q1, programs written and refined by coding agents outperform policies trained on demonstrations on the benchmark as a whole, but not on every task.

### 4.3 Exploration Needs Parallel Agents, Shared Memory and State Resets

Because a round of exploration costs hundreds of millions of tokens (Section 4.5), we run this ablation on a subset of five tasks. Each variant removes one part of exploration, runs a full round of exploration without it and ends, like PyRUA-Dex, with one distilled program, which is then evaluated once on the benchmark’s test episodes (Table 2, Appendix A). Without state resets, every attempt must start the task from the beginning, and the mean success rate drops from 54.2% to 14.4%. With one agent instead of eight, it drops to 9.7%. Without the shared memory, it drops to 27.9%. The three parts play different roles: parallel agents find more ways to solve a stage, the shared memory passes a solution to the other agents, and state resets let an agent practice a late stage without redoing the earlier ones.

**Without exploration, the agent solves few tasks.** When the agent writes the program without controlling the robot interactively, the success rate over the 26 tasks is 1.0% after one run and 9.4% after eight runs with revisions, against 44.6% after exploration (Table 1). With eight runs, the agent has a successful test episode on 7 of the 26 tasks, mostly tasks with simple contact; the best are the bimanual piano melody (84.5%) and the wine-glass balance (75.0%). On the other 19 tasks it has none, where exploration leaves four. In answer to Q2, all three parts of exploration are needed, and exploration itself is what makes most tasks solvable.

**Table 2 Ablation of exploration** (success rate, %, on five Bench2Dex tasks).

Task 42 62 44 67 06 Mean

Exploration (eight agents, shared memory, state resets) 39.5 55.0 65.0 60.5 51.0 **54.2** without state resets 17.5 36.5 0.5 0.0 17.5 14.4 without parallel agents (one agent) 0.0 2.0 0.0 0.0 46.5 9.7 without shared memory 11.5 40.5 13.0 11.0 63.5 27.9

Each variant removes one part of exploration; its program is evaluated on the task’s 200 test episodes.

### 4.4 Refinement Makes Explored Programs Reliable

Refinement raises the success rate from 44.6% to 60.6% and the score from 59.1 to 72.9, with gains on 20 of the 26 tasks (Appendix C). The largest gains are on stationery sorting (6.5% *→*49.0%), baking-tray preparation (26.0% *→*68.0%) and the hammer task, which exploration never completed (0% *→*37.0%).

**Explored programs fail at a single stage, with budget to spare.** We classify the 341 failed validation runs of the programs after exploration on the 22 tasks they completed at least once (Figure 4a). In 68% of them the program had returned with at least 30% of the step budget unused, and in 59% one stage function had failed once and every later function had returned at once; only 2% ran out of steps. Calling failed stage functions again puts the unused budget to work, and refining the bottleneck targets the stage that fails. On task 12 (Figure 4c), the program after exploration places both screwdrivers on almost every held-out layout but strikes the wooden block on 4 of 32 and returns the hammer on none; after refinement, on 17 and 15.

**The gain carries over to unseen layouts.** Held-out completions rise over successive versions on most tasks (Figure 4b). After exploration and after refinement the programs complete 43.6% and 61.7% of the 832 validation layouts, close to their test success rates of 44.6% and 60.6%. In answer to Q3, refinement adds 16.0 points by repairing the stage at which an explored program fails, and the gain holds on unseen layouts.

### 4.5 Frozen Programs Outperform the Same Model Acting Online

The online agent and PyRUA-Dex use the same model: the agent queries it in every test episode, PyRUA-Dex only during development. At the benchmark’s step budget, the frozen programs complete 61.5% of the Full-channel episodes, 2.4 times the online agent’s 25.6% on the 78 episodes that its report runs at every budget \[33\] (Figure 3c). The online agent reaches 61.5% only with ten times the step budget, at 33.7M tokens per episode.

**Development is paid once.** Learning a task takes a median of 427M tokens and 21.6 agent hours in exploration and 214M tokens and 14.8 agent hours in refinement (Appendix C). Developing all 26 tasks took less than a third of the tokens that the online agent spends on the benchmark’s 5,200 test episodes at the step budget, and every further episode of a frozen program costs no tokens and runs at the control rate. In answer to Q4, a frozen program is better: moving the model’s reasoning from test time to development yields both higher success and lower cost.

### 4.6 The Method Generalizes to a Second Benchmark

DexJoCo differs from Bench2Dex in its simulator (MuJoCo), its use of all 16 Allegro joints and what it reveals during development: it defines no stages, so an agent learns only whether an episode succeeded. PyRUA-Dex succeeds in 88.5% of the rand-obj episodes and 81.0% of the rand-full ones, against 54.1% and 40.3% for the strongest trained policy, *π*0*.*5 (Table 3), and it exceeds the best trained policy on each of the 11 tasks in both settings (Appendix C, Figure 9). One program serves both settings and loses 7.5 points under full randomization, whereas the trained policies, each trained for one setting, lose 9.7 to 30.4.

The two stages and the comparison with the online agent behave as on Bench2Dex: refinement adds 29.8 points under rand-obj and 16.9 under rand-full, and at the benchmark’s step budget the online agent succeeds in 78.2% of the rand-full episodes at 7.5M tokens per episode, against 81.0% for the frozen programs at none,

**(b)**  Held-out completions per version **(c)**  Task 12, stage by stage **(a)**  Failures after exploration

**0→14** 12 Hammer

**1→15** 24 Stationery

**Returned with ≥30% of the steps unused**

32

**232  (68%)**

**One stage failed, every later one skipped**

**201  (59%)**

32 Baking tray **8→20**

**15→27** 64 Ball sort

Every stage function reported success

**62  (18%)**

Ran out of steps

**7  (2%)**

0 4

0 3

version evaluated during refinement (0: program after exploration)

**4→15** 21 Condiment

after exploration after refinement

32 **32** 31 **30**

**+13**

**+15**

**18→20** 42 Trash

flat driver

Phillips

hammer

hammer

0 5

driver

strike

back

**Figure 4 Refinement improves the success rate by repairing the stage at which an explored program fails. (a)** Explored programs fail in a way that can be repaired: most failed validation runs return with step budget unused, most stop at a single stage, and few run out of steps (341 runs on the 22 tasks that exploration completed at least once; a run can count in two classes). **(b)** The repairs hold on unseen layouts, and selection guards against regressions: held-out completions (of 32) mostly rise over the versions evaluated during refinement, and the version with the best held-out record is kept (large dot; version 0 and dotted line: after exploration). **(c)** The gain comes from the bottleneck: on task 12 the first two stages were reliable after exploration, and repairing the hammer strike opens the last stage.

and needs twice the budget to match them (Figure 9c). Development takes a median of 200M tokens and 9.1 agent hours per task in exploration and 52M tokens and 2.5 agent hours in refinement; all 11 tasks took 3.7B tokens (Appendix C), less than a third of what the online agent spends on the benchmark’s 1,650 rand-full test episodes at the step budget. In answer to Q5, the method generalizes: unchanged, and with an episode’s success as its only feedback, it leads on a second benchmark with a different simulator.

## 5 Real-World Experiments

We apply the same two stages to two real bimanual platforms (Figure 5). *Platform A* has two Franka FR3 arms with two Sharpa Wave SE hands (22 joints each, with a force and contact-point sensor in every fingertip). *Platform B* has the same arms with two Wuji Hand 2 (20 joints each), which have no fingertip sensors; contact is detected from the finger joints. Both have a ZED-M stereo camera above the table and an Intel RealSense D405 camera on each wrist, and each has its own calibrated simulation.

**Real-to-sim: a calibrated simulation of each platform.** The simulation is a MuJoCo \[40\] model built from the platform’s calibration: the cameras’ intrinsics and poses, the hand-eye transforms of the wrist

**Table 3 DexJoCo results** (success rate, %).

Method Type Demos LLM rand-obj rand-full

✓ ✗ ACT \[56\] IL 35.5 22.7 ✓ ✗ DP-T \[9\] IL 50.4 20.0 ✓ ✗ DP-C \[9\] IL 47.6 28.4 ✓ ✗ *π*0*.*5 \[3\] VLA 54.1 40.3 ✓ ✗ GR00T N1.5 \[27\] VLA 40.2 30.5

GPT-6 Astra agent, 1*×* \[33\] Agent ICL test – 78.2 GPT-6 Astra agent, 10*×* \[33\] Agent ICL test – 87.3

✗ 58.7 *±* 1.9 64.1 *±* 2.0 PyRUA-Dex, exploration only Agent dev. ✗ **88.5** *±* 1.0 **81.0** *±* 1.9 PyRUA-Dex Agent dev.

Three seeds of 50 episodes per task and setting; PyRUA-Dex: mean *±* standard deviation over the seeds. Baseline numbers as reported \[33, 46\]. Demos and LLM as in Table 1.

**(b)  Learning in simulation** (MuJoCo) **(a)  Real-to-sim: a calibrated simulation** **(c)  Sim-to-real: on the real robot**

**Head**

## camera

real sim sim outlines

cube to basket stack cubes

**Right wrist**

## camera

real sim sim outlines

piano open box

objects robot table

   **Exploration** frozen programs safety guard **Refinement**



manufacturer's model **our identified model** real hand vs. its commands

**Hand**

## drives

0.1° 0.3° 1° 3°

## (d)  Refinement rounds with real-robot feedback

joint error

real forces

1 N

index middle ring

**Fingertip**

## touch

real sim

little

Stack cubes (sim)

**Objects**

 real sim

 real sim

*“Pinch the brush farther* *from its hairs.”*

**User's**

Piano (sim)

## instruction

real, after

program

cube to basket stack cubes



feedback

piano open box

Ode to Joy Stack cubes

exploration 1 2 3 4

exploration

Little Jumping Frog Twinkle, Twinkle

exploration 1 2 3 4

exploration

refinement round simulation recalibrated

**Figure 5 Real-to-sim-to-real on platform A. (a)** Real-to-sim: what the calibrated simulation shares with the real robot (cameras, the hands’ drives, fingertip touch, objects and the user’s instructions). **(b)** Learning in simulation: exploration once, refinement in rounds. **(c)** Sim-to-real: the frozen programs on the real robot, behind a safety guard; one pass from (b) to (c) and back is one round. **(d)** Validation layouts completed in simulation (of 32) after exploration and after each round of refinement, for four of the tasks; *×*: the program measured again after the simulation was recalibrated.

cameras, the table, the transform between the arms and each hand’s mount. Objects are reconstructed from photographs or a phone video and a few measured sizes. The hands start from the manufacturer’s model, and their drives are identified on the real hands under the controller the robot uses (system identification, Appendix D.1), because programs read contact partly from the lag between a joint’s commanded and measured position, so a simulated finger must follow its commands as the real one does. On platform A, on motions held out from the fit, the simulated joints follow the real ones to 0.12–0.18*◦*, against 0.80–3.1*◦*for the manufacturer’s model. On platform B, the fitted joints respond with a lag of 15–35 ms, against 12–31 ms on the real hand and 44–63 ms with the manufacturer’s drives. What the calibration leaves uncertain, from the hands’ gains and friction to camera poses, lighting and object masses, is randomized in every layout (Appendix D.2). A program receives the three RGB images with their calibration, the head camera’s depth, the joint positions and, on platform A, each fingertip’s force and contact point, exactly as on the robot.

**Sim-to-real: refinement with real-robot feedback.** Exploration runs once, as on the benchmarks, and refinement is repeated in rounds. After each round the program is executed on the robot, where a safety guard rejects any motion that comes within a few millimeters of a joint limit, the table or the other arm. What the robot reveals is written back into the simulation, in its physics (the measured table height, the thumb’s coupled swing, softer contacts) or in the task’s rules (a wrist camera kept clear of the table), together with the instructions the user gives at the robot, and the next round starts in the updated simulation. Over these rounds the seven tasks of platform A rise from 129 to 189 of their 224 validation layouts (Table 4, Figure 5d); stacking three cubes improves from 6 to 20 and then to 30. When an update of the simulation breaks a program, the next round restores it: Ode to Joy goes from 32 to 0 and back to 31.

**Platform B: the programs adapted to a second hand.** For platform B, an agent adapts the programs of platform A to a hand with different joints and no fingertip sensors, in platform B’s own calibrated simulation. The four manipulation tasks are adapted; where a program of platform A reads a fingertip sensor, the adapted program detects contact from the finger joints. As on platform A, the robot runs only frozen programs, and no program is tuned on the robot.

**Protocol.** Each program is frozen before its trials and runs unchanged on the robot. Each manipulation task is run 20 times and each piano piece 10 times (5 times for Secret Base, the longest piece). A trial succeeds

**Platform A · Sharpa Wave SE hands (22 DoF, fingertip tactile feedback)** **Platform B · Wuji Hand 2 (20 DoF)**

## Cubes to basket

Left cube in 36 s Right hand grasps 60 s Both cubes in 95 s Left hand grasps 100 s Left cube in 137 s Both cubes in 204 s

## Stack three cubes

Right hand grasps 21 s Two stacked 45 s Three stacked 104 s Left hand grasps 25 s Two stacked 55 s Three stacked 84 s

## Open the box

close-up

Loop pinched 45 s Lid lifted 70 s Lid held open 124 s

## Write Dex

Loop pinched 61 s Lid lifted 91 s Lid held open 101 s

First stroke 205 s D written 237 s Dex written 320 s Brush lifted 112 s D written 184 s Dex written 240 s

**Figure 6 Frozen programs on the two real platforms** (head camera unless marked): platform A with Sharpa Wave SE hands (left) and platform B with Wuji Hand 2 (right). For each task, three moments of one trial, with the time since its start.

if both cubes end in the basket, if three cubes stand as a tower, if the brush is lifted and “Dex” can be read on the cloth, if the lid is lifted by its loop and held open, or if the piece is played to the end without a wrong or missing note; the criteria are the same on both platforms (Appendix D.3). Stopped or abandoned trials count as failures.

**Programs developed entirely in simulation succeed in 78% of the real-world trials on platform** **A.** The frozen programs succeed in 86 of 110 trials (Table 5, Figure 6, left). They put both cubes in the basket in all 20 trials, open the box in 16, and play Ode to Joy and Twinkle, Twinkle without a wrong note in every trial. Writing “Dex” with a brush is the hardest task (9 of 20).

**Fingertip tactile feedback raises the real-world success rate from 53% to 78%.** We also developed every task on platform A without fingertip readings, with the same two stages, in the simulation as calibrated after the rounds with the robot; these programs detect contact from the finger joints only. On the robot, they succeed in only 58 of 110 trials, against 86 with tactile feedback. The gap is largest on opening the box (7 against 16), stacking cubes (6 against 13) and writing (3 against 9). On the piano, it is 23 against 28 of 30 trials.

**The programs carry over to a second hand.** On platform B, the adapted programs succeed in 47 of 80 trials (Figure 6, right): 19 of 20 for the basket, 12 for the tower, 10 for the box and 6 for writing. On these four tasks, the programs of platform A succeed in 58 of 80 trials with fingertip tactile feedback and

**Table 4 Tasks learned for platform A** (validation layouts completed in simulation, of 32; steps at 30 Hz).

Task Goal Steps Exploration Refinement Rounds

Cubes to basket each hand puts its cube in the basket Stack three cubes a tower of three cubes Write “Dex” take the brush and write “Dex” on the cloth Open the box lift the lid by its fabric loop and hold it open Ode to Joy piano, the right hand, eight phrases Twinkle, Twinkle piano, two hands, six phrases Little Jumping Frog piano, two hands, eight phrases

Total 129/224 189/224

**Table 5 Real-world trials** (successes / trials).

Sharpa Wave SE Wuji Hand 2

Task w/o tactile w/ tactile w/o tactile

Cubes to basket 19/20 20/20 19/20 Stack three cubes 6/20 13/20 12/20 Write “Dex” 3/20 9/20 6/20 Open the box 7/20 16/20 10/20 Ode to Joy (right hand) 8/10 10/10 – Twinkle, Twinkle (two hands) 10/10 10/10 – Little Jumping Frog (two hands) 5/10 8/10 –

Total 58/110 47/80 **86/110**

**Table 6 New piano pieces** on platform A (successes / trials; two hands), made with the piano skill.

Piece Trials

Jasmine 10/10 Night Cruise 10/10 Secret Base 5/5 Little Jumping Frog, full 9/10 Canon 7/10

Total **41/45**

Sharpa Wave SE: platform A (22 DoF); Wuji Hand 2: platform B (20 DoF, no fingertip sensors). w/o tactile: contact is detected from the finger joints.

in 35 of 80 without it.

**A skill learned once transfers within a task family.** The piano tasks share one skill, a player distilled from the learned programs that arranges a score for two hands and plays it. With this skill, new pieces are made without new rounds of exploration and refinement, whereas the first pieces took exploration and up to five rounds of refinement. Five new pieces made this way (Jasmine, Night Cruise, Secret Base, the full Little Jumping Frog and Canon) are played to the end without a wrong note in 41 of 45 trials (Table 6). In answer to Q6, the frozen programs work on two different real hands, and fingertip tactile feedback makes them more reliable on the robot.

## 6 Limitations and Future Work

**Limitations.** Coding agents write motion well and sustained contact poorly. The programs are strongest where geometry, order and timing decide a task, and weakest where continuous control of force and slip is required: trained policies lead on the frying pan, the pour from hand to hand and the jigsaw puzzle, and assembly is the lowest of the DexJoCo tasks (34.0% under object randomization). A program acts through explicit targets and thresholds, and the simulated fingertip sensors render contact coarsely (the tactile maps of Bench2Dex respond only on flat faces square to the pad), so the programs infer contact mainly from joint lag. Refinement strengthens stages that already hold on some layouts; a stage that never holds remains a problem of exploration. Finally, each task is learned separately.

**Future work.** The most direct extension is to let a program hand its contact phases to learned controllers and to develop it against a more faithful tactile simulation. A second direction is transfer across tasks: a task library stores what worked, with code and measured rates, and the piano pieces show that a skill distilled from it carries over within a family; seeding the exploration of a new task with the libraries of related tasks would extend this across families.

## 7 Conclusion

We presented PyRUA-Dex, a framework in which coding agents learn programmatic policies for dexterous bimanual manipulation without demonstrations. Parallel agents explore a task in simulation and distill what they find into a task library and one program, and refinement makes this program reliable stage by stage on randomized layouts; the program then runs frozen, without a language model. PyRUA-Dex achieves SOTA on the Bench2Dex leaderboard at the time of entry, with a score of 72.9, and reaches 81.0% success on DexJoCo under full randomization, ahead of every trained policy on both benchmarks, and its frozen programs outperform the same model acting online at the benchmarks’ step budgets; every part of exploration is needed. Through calibrated simulations, the programs run on two real platforms with different hands, succeeding in 86 of 110 and 47 of 80 trials, and fingertip tactile feedback makes them more reliable on the robot. These results suggest that, where demonstrations for dexterous hands are scarce, coding agents can develop the policy directly as a program.

## References

\[1\] Anyverse and OpenPhoenix. Phoenix-MWA: Bench2Dex results. Leaderboard entry, `https://bench2dex.github.` `io/Bench2Dex-Leaderboard/`, 2026.

\[2\] Bench2Dex Team. Bench2Dex leaderboard. `https://bench2dex.github.io/Bench2Dex-Leaderboard/`, 2026. Accessed 2026-11-19.

\[3\] Kevin Black, Noah Brown, James Darpinian, et al. *π*0*.*5: A vision-language-action model with open-world generalization. In *Conference on Robot Learning (CoRL)*, 2025.

\[4\] Kevin Black, Noah Brown, Danny Driess, et al. *π*0: A vision-language-action flow model for general robot control. In *Robotics: Science and Systems (RSS)*, 2025.

\[5\] Nicolas Carion, Laura Gustafson, Yuan-Ting Hu, et al. SAM 3: Segment anything with concepts. In *International* *Conference on Learning Representations (ICLR)*, 2026.

\[6\] Tianxing Chen, Zanxin Chen, Baijun Chen, Zijian Cai, Yibin Liu, Zixuan Li, Qiwei Liang, Xianliang Lin, et al. RoboTwin 2.0: A scalable data generator and benchmark with strong domain randomization for robust bimanual robotic manipulation. In *International Conference on Machine Learning (ICML)*, 2026.

\[7\] Yuanpei Chen, Tianhao Wu, Shengjie Wang, Xidong Feng, Jiechuan Jiang, Zongqing Lu, Stephen McAleer, Hao Dong, Song-Chun Zhu, and Yaodong Yang. Towards human-level bimanual dexterous manipulation with reinforcement learning. In *Advances in Neural Information Processing Systems (NeurIPS), Datasets and Benchmarks* *Track*, 2022.

\[8\] Zoey Chen, Aaron Walsman, Marius Memmel, Kaichun Mo, Alex Fang, Karthikeya Vemuri, Alan Wu, Dieter Fox, and Abhishek Gupta. URDFormer: A pipeline for constructing articulated simulation environments from real-world images. In *Robotics: Science and Systems (RSS)*, 2024.

\[9\] Cheng Chi, Siyuan Feng, Yilun Du, Zhenjia Xu, Eric Cousineau, Benjamin Burchfiel, and Shuran Song. Diffusion policy: Visuomotor policy learning via action diffusion. In *Robotics: Science and Systems (RSS)*, 2023.

\[10\] Tianyuan Dai, Josiah Wong, Yunfan Jiang, Chen Wang, Cem Gokmen, Ruohan Zhang, Jiajun Wu, and Li Fei-Fei. Automated creation of digital cousins for robust policy learning. In *Conference on Robot Learning (CoRL)*, 2024.

\[11\] Letian Fu, Justin Yu, Karim El-Refai, Ethan Kou, Haoru Xue, Huang Huang, Wenli Xiao, Guanzhi Wang, Dantong Niu, Fei-Fei Li, Guanya Shi, Jiajun Wu, Shankar Sastry, Yuke Zhu, Ken Goldberg, and Linxi Fan. CaP-X: A framework for benchmarking and improving coding agents for robot manipulation. *arXiv preprint* *arXiv:2603.22435*, 2026.

\[12\] Galbot Team, Xuchuan Chen, Xiaoqian Cheng, Yu Deng, Lihe Ding, Shaocong Dong, Xiangjun Gao, et al. Systematically exploring the capabilities of GPT-6 Astra as embodied policies. *arXiv preprint arXiv:2609.38537*, 2026.

\[13\] GigaAI. GigaWorld-Policy. `https://open-gigaai.github.io/giga-world-policy/`, 2026. Bench2Dex results: version 0.6, evaluated 2026-10-28.

\[14\] Runhan Huang, Xiangcheng Zhang, Haoyu Chen, Yitong Li, Yen-Jen Wang, Bohan Lyu, Haotian Ye, Chuye Abbeel, Antonio Torralba, Dawn Song, Weirui Ye, and Yilun Du. Scaling online exploration for robot agents. *arXiv preprint arXiv:2610.22496*, 2026.

Hong, Yixuan Wang, Chloe Su, Haoyu Xiong, Yangzhen Wu, Enze Xie, Travis Manderson, Stefano Ermon, Pieter

\[15\] Wenbo Huang, Jianxin Bi, Shunyu Yang, Ruiyang Si, Rui Ni, Qiang Wang, Shulong Jiang, Yintianrun Zhang, Feixiang Ruan, Kewei Zhang, Ye Huang, Shukai Gong, and Daquan Zhou. Learning the task or learning the verifier? Rethinking criteria exposure in embodied self-improvement. *arXiv preprint arXiv:2611.08318*, 2026.

\[16\] Wenlong Huang, Chen Wang, Ruohan Zhang, Yunzhu Li, Jiajun Wu, and Li Fei-Fei. VoxPoser: Composable 3D value maps for robotic manipulation with language models. In *Conference on Robot Learning (CoRL)*, 2023.

\[17\] Mengzhao Jia, Yang Lin, Xixin Zhang, Zhihan Zhang, and Meng Jiang. Agent as policy for robotic manipulation. *arXiv preprint arXiv:2609.12541*, 2026.

\[18\] Zhenyu Jiang, Yuqi Xie, Kevin Lin, Zhenjia Xu, Weikang Wan, Ajay Mandlekar, Linxi Fan, and Yuke Zhu. *International Conference on Robotics and Automation (ICRA)*, 2025.

DexMimicGen: Automated data generation for bimanual dexterous manipulation via imitation learning. In *IEEE*

\[19\] Moo Jin Kim, Karl Pertsch, Siddharth Karamcheti, Ted Xiao, Ashwin Balakrishna, Suraj Nair, Rafael Rafailov, Ethan Foster, et al. OpenVLA: An open-source vision-language-action model. In *Conference on Robot Learning* *(CoRL)*, 2024.

\[20\] Li Auto. ME-Dex 1.5: Bench2Dex results. Leaderboard submission, `https://github.com/Bench2Dex/` Bench2Dex-Leaderboard/pull/9, 2026.

\[21\] Jacky Liang, Wenlong Huang, Fei Xia, Peng Xu, Karol Hausman, Brian Ichter, Pete Florence, and Andy Zeng. Code as policies: Language model programs for embodied control. In *IEEE International Conference on Robotics* *and Automation (ICRA)*, 2023.

\[22\] Guan-Ting Liu, En-Pei Hu, Pu-Jen Cheng, Hung-yi Lee, and Shao-Hua Sun. Hierarchical programmatic reinforcement learning via learning to compose programs. In *International Conference on Machine Learning* *(ICML)*, 2023.

\[23\] Yuyao Liu, Jiayuan Mao, David Hsu, Leslie Pack Kaelbling, and Tomás Lozano-Pérez. RAPID: Robot agentic programming from demonstrations. *arXiv preprint arXiv:2609.30249*, 2026.

\[24\] Tianwei Luo, Yiming He, Hongjin Wu, Ting Pan, Debin Ren, Haorui Guo, Junlin Yang, Yuxin Zuo, Zhehao Kou, Kaisen Yang, Zhuoqun Lai, Yi Ding, Jiale Yu, Yuchen Zhang, Zijie Qiu, Haozhan Li, and Ning Ding. HandsOn: A large-scale simulation benchmark for generalizable dexterous manipulation. *arXiv preprint arXiv:2610.26765*, 2026.

\[25\] Yecheng Jason Ma, William Liang, Guanzhi Wang, De-An Huang, Osbert Bastani, Dinesh Jayaraman, Yuke Zhu, Linxi Fan, and Anima Anandkumar. Eureka: Human-level reward design via coding large language models. In *International Conference on Learning Representations (ICLR)*, 2024.

\[26\] Ajay Mandlekar, Soroush Nasiriany, Bowen Wen, Iretiayo Akinola, Yashraj Narang, Linxi Fan, Yuke Zhu, and Dieter Fox. MimicGen: A data generation system for scalable robot learning using human demonstrations. In *Conference on Robot Learning (CoRL)*, 2023.

\[27\] NVIDIA, Johan Bjorck, Fernando Castañeda, Nikita Cherniadev, Xingye Da, Runyu Ding, Linxi Fan, et al. GR00T N1: An open foundation model for generalist humanoid robots. *arXiv preprint arXiv:2503.14734*, 2025.

\[28\] OpenAI. Codex CLI. `https://github.com/openai/codex`, 2025.

\[29\] OpenAI. GPT-6 Astra: A new generation of intelligence. `https://openai.com/index/gpt-6-astra/`, 2026.

\[30\] OpenAI, Marcin Andrychowicz, Bowen Baker, Maciek Chociej, Rafał Józefowicz, Bob McGrew, Jakub Pachocki, Arthur Petron, Matthias Plappert, Glenn Powell, Alex Ray, et al. Learning dexterous in-hand manipulation. *The* *International Journal of Robotics Research*, 39(1):3–20, 2020.

\[31\] Xue Bin Peng, Marcin Andrychowicz, Wojciech Zaremba, and Pieter Abbeel. Sim-to-real transfer of robotic control with dynamics randomization. In *IEEE International Conference on Robotics and Automation (ICRA)*, 2018.

\[32\] RoboDojo Team. RoboDojo sim leaderboard. `https://robodojo-benchmark.com`, 2026.

\[33\] SenseNova. Has GPT-6-Astra achieved embodied intelligence? Technical report, `https://www.sensenova.` `ai/has-gpt-6-astra-achieved-embodied-intelligence`, 2026. Code: `https://github.com/OpenSenseNova/` SenseNova-RoboRSI.

\[34\] Zeyu Shen, Haoxiang You, Yilang Liu, Zhicheng Zheng, Lihan Zha, Kashu Yamazaki, Mingtong Zhang, Suning dexterous robotics. *arXiv preprint arXiv:2609.27308*, 2026.

Huang, Jiankai Sun, Qianzhong Chen, Lucy He, Kaiyuan Liu, Haoran Chang, Katerina Fragkiadaki, Dhruv Shah,

Mac Schwager, Peter Henderson, Ian Abraham, and Canwen Xu. EmbodiedSWE: Coding agents for long horizon

\[35\] Noah Shinn, Federico Cassano, Ashwin Gopinath, Karthik Narasimhan, and Shunyu Yao. Reflexion: Language agents with verbal reinforcement learning. In *Advances in Neural Information Processing Systems (NeurIPS)*, 2023.

\[36\] Ruiyang Si, Jianxin Bi, Shunyu Yang, Rui Ni, Wenbo Huang, Qiang Wang, Shulong Jiang, Yintianrun Zhang, Feixiang Ruan, Kewei Zhang, Duomin Wang, Xiuyu Li, Haiwen Feng, Zhen Dong, and Daquan Zhou. Fewer tokens, better action: GPT-6 Astra robot agents with 14% higher success rate but 65% fewer tokens. *arXiv* *preprint arXiv:2610.01939*, 2026.

\[37\] Ishika Singh, Valts Blukis, Arsalan Mousavian, Ankit Goyal, Danfei Xu, Jonathan Tremblay, Dieter Fox, Jesse Thomason, and Animesh Garg. ProgPrompt: Generating situated robot task plans using large language models. In *IEEE International Conference on Robotics and Automation (ICRA)*, 2023.

\[38\] Xiao Tan, Yixuan Wang, Zhexi Wang, and Wenzhen Yuan. FORCA: A force-aware coding agent for contact-rich robot manipulation. *arXiv preprint arXiv:2610.31841*, 2026.

\[39\] Josh Tobin, Rachel Fong, Alex Ray, Jonas Schneider, Wojciech Zaremba, and Pieter Abbeel. Domain randomization for transferring deep neural networks from simulation to the real world. In *IEEE/RSJ International Conference* *on Intelligent Robots and Systems (IROS)*, 2017.

\[40\] Emanuel Todorov, Tom Erez, and Yuval Tassa. MuJoCo: A physics engine for model-based control. In *IEEE/RSJ* *International Conference on Intelligent Robots and Systems (IROS)*, 2012.

\[41\] Marcel Torne, Anthony Simeonov, Zechu Li, April Chan, Tao Chen, Abhishek Gupta, and Pulkit Agrawal. Reconciling reality through simulation: A real-to-sim-to-real approach for robust manipulation. In *Robotics:* *Science and Systems (RSS)*, 2024.

\[42\] Dweep Trivedi, Jesse Zhang, Shao-Hua Sun, and Joseph J. Lim. Learning to synthesize programs as interpretable and generalizable policies. In *Advances in Neural Information Processing Systems (NeurIPS)*, 2021.

\[43\] Abhinav Verma, Vijayaraghavan Murali, Rishabh Singh, Pushmeet Kohli, and Swarat Chaudhuri. Programmatically interpretable reinforcement learning. In *International Conference on Machine Learning (ICML)*, 2018.

\[44\] Abhinav Verma, Hoang M. Le, Yisong Yue, and Swarat Chaudhuri. Imitation-projected programmatic reinforcement learning. In *Advances in Neural Information Processing Systems (NeurIPS)*, 2019.

\[45\] Guanzhi Wang, Yuqi Xie, Yunfan Jiang, Ajay Mandlekar, Chaowei Xiao, Yuke Zhu, Linxi Fan, and Anima Anandkumar. Voyager: An open-ended embodied agent with large language models. *Transactions on Machine* *Learning Research*, 2024.

\[46\] Hanwen Wang, Weizhi Zhao, Xiangyu Wang, Siyuan Huang, He Lin, Boyuan Zheng, Rongtao Xu, Gang Wang, Yao Mu, He Wang, Lue Fan, Hongsheng Li, Zhaoxiang Zhang, and Tieniu Tan. DexJoCo: A benchmark and toolkit for task-oriented dexterous manipulation on MuJoCo. *arXiv preprint arXiv:2605.16257*, 2026.

\[47\] Kangrui Wang, Qineng Wang, Changhe Chen, Pingyue Zhang, Chi Gui, Feishi Wang, Canyu Chen, Wenli Xiao, Xiaoyu Huang, Tonghe Zhang, Linjie Li, Zihan Wang, et al. Embodied first exam. *arXiv preprint arXiv:2611.12177*, 2026.

\[48\] Lirui Wang, Yiyang Ling, Zhecheng Yuan, Mohit Shridhar, Chen Bao, Yuzhe Qin, Bailin Wang, Huazhe Xu, and Xiaolong Wang. GenSim: Generating robotic simulation tasks via large language models. In *International* *Conference on Learning Representations (ICLR)*, 2024.

\[49\] Qiang Wang, Jianxin Bi, Shulong Jiang, Ruiyang Si, Wenbo Huang, Kaiqi Chen, Jiaxin Li, Liyun Li, Xuanyi Li, *preprint arXiv:2611.06768*, 2026.

and Daquan Zhou. PyRUA-REAL: Robot exploration and adaptive learning through RSI in the real world. *arXiv*

\[50\] Yidi Wang, Feixiang Ruan, Ruoqu Chen, Jie Yin, Yang Yu, Mengdi Xu, and Kaifeng Zhang. R2S-Eval: Robot evaluation with real-to-sim calibration via vision-language models. *arXiv preprint arXiv:2609.03276*, 2026.

\[51\] Yufei Wang, Zhou Xian, Feng Chen, Tsun-Hsuan Wang, Yian Wang, Katerina Fragkiadaki, Zackory Erickson, David Held, and Chuang Gan. RoboGen: Towards unleashing infinite data for automated robot learning via generative simulation. In *International Conference on Machine Learning (ICML)*, 2024.

\[52\] John Yang, Carlos E. Jimenez, Alexander Wettig, Kilian Lieret, Shunyu Yao, Karthik Narasimhan, and Ofir Press. SWE-agent: Agent-computer interfaces enable automated software engineering. In *Advances in Neural* *Information Processing Systems (NeurIPS)*, 2024.

\[53\] Zhenjie Yang, Yideng Zhang, Dongjie Zhang, Chenyu Jiang, Xianshuai Liu, Yufeng Li, Zuhao Ge, Xingyu Jiao, Zheng Zhang, Kaiyu He, He Wang, Yuwen Zhong, Yi Deng, Muyun Jiang, Xianliang Huang, Haisheng Su, Donghang Zhang, Jian Zhang, Xue Yang, Hongyang Li, Zuxuan Wu, Yu-Gang Jiang, Xiaosong Jia, and Junchi Yan. Bench2Dex: Benchmarking visuo-tactile bimanual dexterous manipulation across dexterous hands. *arXiv* *preprint arXiv:2609.15726*, 2026.

\[54\] Kewei Zhang, Juncheng Ma, Guodong Lv, Duomin Wang, Feixiang Ruan, Ruiyang Si, Chuanrui Zhang, Yuxuan Chen, Hao Chen, Yichen Liu, Yintianrun Zhang, Yufan Deng, Enze Xie, and Daquan Zhou. PyRUA-DataFarm: LLM agent as a cost-efficient teleoperator for real-ready robot data. *arXiv preprint arXiv:2611.05320*, 2026.

\[55\] Zongzheng Zhang, Jingrui Pang, Zhuo Yang, Kun Li, Minwen Liao, Saining Zhang, Guoxuan Chi, Jinbang Guo, Huan-ang Gao, Modi Shi, Dongyun Ge, Yao Mu, Jiayuan Gu, Rui Chen, Hao Dong, Huazhe Xu, Li Yi, Yixin Zhu, Hang Zhao, Pengwei Wang, Shanghang Zhang, Guocai Yao, Jianyu Chen, Hongyang Li, and Hao Zhao. Dexora: Open-source VLA for high-DoF bimanual dexterity. *arXiv preprint arXiv:2605.18722*, 2026.

\[56\] Tony Z. Zhao, Vikash Kumar, Sergey Levine, and Chelsea Finn. Learning fine-grained bimanual manipulation with low-cost hardware. In *Robotics: Science and Systems (RSS)*, 2023.

\[57\] Brianna Zitkovich, Tianhe Yu, Sichun Xu, Peng Xu, Ted Xiao, Fei Xia, Jialin Wu, Paul Wohlhart, Stefan Welker, Ayzaan Wahid, et al. RT-2: Vision-language-action models transfer web knowledge to robotic control. In *Conference on Robot Learning (CoRL)*, 2023.

## A Benchmarks, Baselines and Evaluation

**Bench2Dex.** Bench2Dex \[53\] runs in Isaac Lab and pairs each of its 26 bimanual tasks with one of 12

arm–hand embodiments: UR5, xArm7, Franka Panda, KUKA IIWA7, RM65 and JAKA ZU7 arms with

Shadow, Allegro, LEAP, Ability, Orca, Schunk, Wuji, Sharpa, Revo2, DexHand021, RH56DFX and RH5DG2

hands, with 6 to 22 driven joints per hand. The tasks include tool use (hammer and screwdrivers, a ladle for

soup), articulated objects (microwave, fridge, toilet lid, faucet), pouring, sorting and multi-stage packing, and

a bimanual piano melody. Each scene has five cameras, among them a head camera and one camera on each

wrist, and tactile maps on the fingertip pads. We evaluate under the leaderboard’s protocol (5,200 episodes).

Efficiency is averaged over the tasks with at least one success, and SR, LSCR and Eff are averaged equally

over channels and tasks.

DexJoCo \[46\] runs in MuJoCo and has 11 tasks for Franka arms with 16-DoF Allegro hands, six

**DexJoCo.**

for one arm (hammering a nail, clicking a mouse, picking up a bucket, pinching tongs, folding glasses, watering

a plant) and five for two (unlocking an iPad, the Tower of Hanoi, assembly, cooking with a microwave, taking

a photograph). Its rand-obj setting randomizes the placement of the objects and the height of the table;

rand-full also randomizes the camera poses, the lighting and the tabletop texture. A program receives the

benchmark’s policy observation, the RGB images of its cameras without calibration, the flange poses and

the hand joints, and commands flange poses and hand joint targets at 30 Hz. Both stages run in rand-full.

Refinement ran on all 11 tasks; on the photograph task its program completed 16 of the 32 validation layouts

against 17 for the program from exploration, which was therefore kept. One frozen program per task is

evaluated in both settings under the official protocol, three seeds of 50 episodes per task and setting (1,650

episodes per setting).

**Baselines.** On Bench2Dex the trained policies are imitation learning (ACT \[56\], Diffusion Policy \[9\]),

vision-language-action models (*π*0*.*5 \[3\], GR00T N1.5 \[27\] and N1.7 with and without tactile input, Mora V0,

MXI), world-action models (Phoenix-MWA \[1\], GigaWorld-Policy-0.6 \[13\]) and ME-Dex 1.5, a visuo-tactile

action model with task-specific checkpoints \[20\]; all of them train on the benchmark’s 1.3K teleoperated

demonstrations. The online GPT-6 Astra agent prepares in context on each task’s training data and then

controls the robot in every test episode; it reports the Full channel only. Its report runs 78 episodes (three

per task) at budgets from 0.55*×* to 10*×* the step budget and gives its token costs \[33\]; we compare at equal

budget and cost on those episodes, and Table 1 lists its leaderboard entries (260 episodes at 1*×*, 78 at 10*×*).

On DexJoCo the trained policies are ACT, Diffusion Policy with transformer and CNN backbones (DP-T,

DP-C), *π*0*.*5 and GR00T N1.5, each trained per task and setting on 100 teleoperated demonstrations \[46\], and

the online agent runs at 0.5–10*×* the step budget in rand-full \[33\]. RAX also reports DexJoCo results \[14\],

with a different model (Claude Opus 5.5 in Claude Code).

**Ablation and programs without exploration.** Each variant of the ablation (Table 2) runs one full

round of exploration with one part changed and everything else as in PyRUA-Dex: one agent instead of eight

(*without parallel agents*), agents that neither read nor write the shared memory (*without shared memory*), or

no state resets, so that every attempt starts the task from its first stage (*without state resets*). The round ends,

as in PyRUA-Dex, with one distilled program, which is evaluated once on the benchmark’s 200 test episodes

of the task. The full row is the program after exploration that PyRUA-Dex submitted for the task. The two

programs without exploration (Table 1) come from one agent with the same primitives, task definition and

instructions, which never controls the robot interactively and has no state resets: it writes the task’s program

and runs it once on one training layout (*one run*), or runs it on eight training layouts and revises it after each

run (*eight runs*). A program is evaluated like the others; a task with no program that runs to the end counts

with no success.

**Agents and compute.** Exploration ran eight agents per task (208 sessions), one agent that curates the

shared memory and one distilling agent; refinement ran one agent per task and one distilling agent. Each agent

is one conversation. Simulators run on NVIDIA B200 nodes with eight GPUs each, one to four simulators per

GPU, and every simulator shares its GPU with a SAM 3 worker; three refinement runs used an RTX PRO

6000 cluster.

**Test evaluation.** The test evaluation runs the final program under the benchmark’s protocol with access

to the program’s own calls only (observation, stepping, calibration, tactile maps, forward kinematics and

segmentation), without stage count and without a language model. A task whose refinement produced no

better program keeps the test record of its program from exploration.

## B Method Details

**Algorithm 1** PyRUA-Dex for one task. *π∗*: the current program; Val(ˆ*π*) *⪰*Val(*π∗*): no fewer completions on the 32

validation layouts, then no lower mean stage rate.

**Stage 1: Exploration**

1: *L ←*library initialized from the task’s definition

2: **for** agents *i* = 1*, . . . ,* 8 **in parallel do**

3: explore a training layout with state resets

4: add every attempt to the shared memory *πi ←*program that reproduces the attempt

5: evaluate *πi* without the agent on 8 fresh layouts

6:

7: (*L,* ˆ*π*) *←*Distill(evaluation records)

8: *π∗←*ˆ*π* **if** Val(ˆ*π*) *⪰*Val(*π∗*)

**A program, written by the agents for one task**

STAGES = \["grasp", "place"\] # the task’s stages, in order

AGAIN = True # call stages that did not end ok again

def setup(codebox, context):

# measure once what the stages need

context\["table"\] = codebox.table()

context\["box"\] = codebox.locate("box")

def grasp(codebox, context):

tool = codebox.locate("screwdriver") # measure

codebox.move\_to("right", grasp\_point(tool)) # act

codebox.close("right")

if not codebox.holding("right"): # check return Outcome(False, "not held")

return Outcome(True, "held")

def place(codebox, context):

if not codebox.holding("right"): # check on entry return Outcome(False, "nothing held")

codebox.move\_to("right", above(context\["box"\]))

codebox.release("right")

seen = codebox.relocate("screwdriver") # measure again

return Outcome(inside(seen, context\["box"\]), "in box")

**Stage 2: Refinement**

analyze *π∗*per stage on 32 fresh layouts

9:

10: **while** layouts remain **and not** submitted **do** *k ←*bottleneck stage; repair *fk* with state resets

11: partial rollouts of stage *k* on tens of layouts

12:

13: every 160 layouts: 32 fresh + 32 held-out

14: ˆ*π ←*best version on the held-out set, else *π∗*

15: *π∗←*ˆ*π* **if** Val(ˆ*π*) *⪰*Val(*π∗*)

16: **return** *π∗▷*runs frozen, no language model

**The runner, the same for every task**

def run\_episode(program, robot):

codebox, context = Codebox(robot), {}

program.setup(codebox, context)

todo, last = program.STAGES, {}

while todo and codebox.steps\_left() \> 0:

used = codebox.steps\_used

for name in todo: # in order stage = getattr(program, name) last\[name\] = stage(codebox, context) # a failed stage does not stop the ones after it

# one pass, unless AGAIN and the pass used steps

if not program.AGAIN or codebox.steps\_used == used:

break

todo = \[n for n in program.STAGES if not last\[n\].ok\]

context\["again"\] = last # how each last ended

## An episode’s log (example)

\[stage\] setup begins at step 0

\[stage\] grasp: not held (not ok)

\[stage\] place: nothing held (not ok)

\[stage\] pass 2: again for grasp, place

\[stage\] grasp: held (ok)

\[stage\] place: in box (ok)

**Figure 7 The form of every program.** Left: the template every program fills in, here with two stages; the agents’

programs fill each stage with many more calls (the final program of task 12 has 2,241 lines in 22 files). Right: the

runner, the same for every task, condensed from its code. It calls setup, then the stage functions in order; a failed

stage does not stop the ones after it, and with AGAIN = True the stage functions that did not end ok are called again

while steps remain and a pass still uses steps. Below the runner, an example of the log it writes for one episode: the

first call of grasp fails, place returns at once, and the second pass completes both.

A programmatic policy for a task with stages 1*, . . . , K* consists of a setup function

**Program and runner.**

and one stage function *fk* per stage (Figure 7). setup measures the scene into a context; *fk* starts where

*fk−*1 left robot and scene and returns an outcome that says whether, by the program’s own measurement, the

stage holds. With AGAIN = True the runner makes further passes, in which every function that did not end

ok is called again, in order, while steps remain and a pass still uses steps; each function is told how it last

ended. A program reads its remaining step budget from the codebox and never assumes a number.

**A model of every hand.** The codebox builds a model of each hand once, from the robot’s public description

alone: the kinematic tree, the commanded and coupled joints with their ranges, the links’ collision shapes and

the links that carry the fingertip pads. It reads no link or joint name. Each fingertip link makes a finger, and

the thumb is the finger whose base stands out of the row of the others. A finger’s joints are grouped by what

they do: the joints that bend the finger at its base, those that curl the rest of it, and those that spread it

sideways, each group on one scale from open (0) to closed (1); the thumb can also oppose and flex. Which

way a joint closes is read from its range.

**Grasps instead of joint angles.** From the model the codebox works out, for every set of fingers, which

object widths their pads can hold squarely (the pads within 30*◦*of facing each other) or at an angle (up to

45*◦*), and which bars the palm can wrap. A program asks to grasp an object it has measured, and the codebox

picks the fingers and how far to open them. The same calls (shape, close with a squeeze, grasp, release

and single-finger motions) drive the hands of all 12 Bench2Dex robots and the hands of our two real platforms.

**Touch.** A program does not assume that a grasp held; it checks. holding reads the fingertips’ touch and

compares how far the hand closed with how far it closes when empty, and feel moves a hand until something

is touched. Touch comes from the fingertip maps and from joint lag, the gap between a joint’s commanded

and measured position: a finger that meets an object falls behind its command. Each robot’s drive responses

(lag, ramps, settling) were measured once in the simulator, so this lag is told apart from the lag of a free

motion.

**Arms.** Arm calls put a frame of the hand (the grasp point, the palm, a fingertip or a pad) at a point, with

an approach direction, via points and a hand shape formed on the way. arc moves the hand on a circle about

an axis, for doors, lids and knobs, and together runs one call per arm at the same time. Every call plans

whole before it moves: it solves all its poses first and, without having moved, returns ik\_unreachable with

the nearest pose it can take, table when a link would go below the measured table, or needs\_reconfigure

with the cost of reconfiguring the arm, which it takes only when allowed. All motions run at the joints’ speed

limits, so a program saves steps by needing fewer motions, not by moving faster.

**Perception.** Sensing uses only the episode’s camera calibration and the robot’s own sensors. segment

returns SAM 3 \[5\] masks for a ladder of prompts, from an object’s name to its appearance; locate combines

an object’s masks in the calibrated fixed cameras into its position, footprint, height and yaw, at no cost in

steps; relocate and look measure it again with a wrist camera, from where the hand is or from close above;

table and probe measure the table’s height, from the cameras and by a light touch-down. Every call returns

an outcome with its reason, data and the steps it took, and never raises for a failure it names.

**From an episode to a program.** An agent explores interactively, and what it found must become a

program that runs alone. When an explored layout that reached a stage is closed, the harness compiles the

path the agent kept into a *recipe*: the palm’s waypoints relative to the objects the agent located, split into

phases at every closing and opening of a hand, with the grasps it made. It also writes a draft program in the

staged form whose stage functions play the phases that led to each stage. A recipe is open loop: it carries free

motion and targets relative to objects, and contact does not carry over by itself. The agent turns the draft

into a program by closing the loop: measuring again before contact, checking that a hand holds, and stating

how each stage function fails.

**Exploration.** A state reset returns the episode to a checkpoint by running it again from its start, and

no simulated time passes while an agent thinks. An agent’s session has eight fresh training layouts, one to

explore and seven on which its program then runs whole without the agent. The shared memory holds single

episodes with state resets: its entries say that a method exists, never how often it works, and a program

copies what it uses rather than depending on them. Only what earned a stage enters the task library, and

every rate in it comes from evaluations without the agent. The library has fixed sections: the task and what

is established about it; what scored; how each stage scored and where it failed, with method, code and rate as

*n* of *N* fresh layouts; the checks these runs depend on; the step budget; and what is not solved yet, from

which the next assignments are drawn.

**Refinement.** A partial rollout runs the program up to and including the function of a chosen stage, holds

the robot for 3 s of simulated time so that a released object comes to rest, and ends the episode there; its

record is the simulator’s own count. Every reply to the agent reports the stages: for each, the layouts that

entered and reached it, how the function ended on the others, the steps of a call, how often the function

was called again and with what result, and whether the program’s own verdict agreed with the simulator’s

count. Every episode the agent starts and every layout of a rollout counts toward its 1,500 training layouts;

the periodic evaluations draw their own layouts, and further work is refused until the evaluation that is due

has been run. Between versions that differ by a layout or two on the held-out set, the agent keeps the one

whose stages hold more often. The submitted program and the current one also run on 32 fresh layouts, which

gives an unbiased rate. On the benchmarks refinement runs once per task; for the real robot it is repeated in

rounds (Section 5).

**What an agent is given.** Every agent of either stage receives the same material: the primitives’ manual

(the calls of the codebox, their arguments and how each reports its outcome); the robot’s structure as the

hand model derives it (fingers, joints, limits, grasp frames) and the measured joint responses; the benchmark’s

rules (what an episode is, what a program may read, the step limit); and the task’s goal in words, written

by hand from the task’s definition, with every stage stated in terms an agent can see and measure. While

developing, an agent reads the simulator’s stage count after each episode. Exploration starts from an empty

task library, and refinement starts from the library and program that exploration left.

## C Additional Results

**Failure modes of the online agent.** The online agent’s report names the two failure modes that refinement

targets: a failed prerequisite that blocks every later subtask, and progress that a later motion undoes \[33\]. Its

leaderboard entry of 260 episodes at the step budget has 26.2%, against 25.6% on the 78 episodes of its report.

**Cost.** Exploration ran 208 agent sessions, 11.7B tokens and 615 agent hours over the 26 tasks, a median of

427M tokens and 21.6 agent hours per task. Refinement ran 6.6B tokens and 362 agent hours over the 23

tasks with recorded counts, a median of 214M tokens and 14.8 agent hours per task. The cost of refinement

follows the difficulty of the task: nearly solved tasks such as the cleaner box and the piano melody were

submitted after one evaluation and about four agent hours, while the hardest, such as the frying pan and the

wine pour from hand to hand, used all or nearly all 1,500 layouts and up to 38 agent hours. Refinement for

all 26 tasks ran in about three days of wall-clock time on shared GPU clusters.

On DexJoCo, exploration ran 104 agent sessions, 3.0B tokens and 143 agent hours over the 11 tasks, a median

of 200M tokens and 9.1 agent hours per task; the photograph task was explored three times, and only the

third exploration ended with a program (1.1B tokens and 55 agent hours for the three). Refinement ran 0.65B

tokens and 48 agent hours, a median of 52M tokens and 2.5 agent hours per task. Development of all 11 tasks

thus took 3.7B tokens; the online agent spends 7.5M tokens per episode at the step budget, or 12.4B on the

benchmark’s 1,650 rand-full test episodes.

**Table 7 Exploration versus refinement** on the same 26 Bench2Dex tasks.

After exploration After refinement

Agents per task 8 in parallel

Validation layouts completed (26 tasks *×* 32) 363/832 (43.6%) 513/832 (61.7%)

Test success rate (%) 44.6 60.6

Test latched stage completion (%) 67.0 82.3

Efficiency (tasks with a success) 0.889 (22) 0.859 (24)

Bench2Dex score 59.1

Tasks with no success

Tasks above the best trained policy 8/26 15/26

Agent tokens per task, median (M)

Agent hours per task, median 21.6 14.8

Layouts used for development 8 per agent, 8 per agent-free replay 245–1500 per task

**72.9**

Agent tokens and hours of refinement: over the 23 tasks with recorded counts.

after exploration after refinement refinement kept the exploration program best trained policy PyRUA-Dex above it

**(a)**  Success rate per task

Bimanual Piano Melody Toilet Lid Cleaner Pour Citrus Plate Loading

Cleaner Box Loading

Medicine Shoebox Pack Gaming Desk Setup

Sports Ball Cup Sort

Microwave Bowl Loading

Wine Glass Plate Balance Fruit Bowl Loading

Shoebox Accessory Pack Breadbasket Loading Ball Box Loading

Baking Tray Prep

Faucet Cup Water Fill Trash Disposal

Canned Food Tray

Stationery Sorting

Condiment Box Loading Tool Box Loading

Screwdriver & Hammer Soup Serving

Fridge Fruit Sorting

Frypan Stand & Pour Fridge Wine Pour

Jigsaw Puzzle Assembly

Success rate (%)

**(b)**  Latched stage completion per task

Latched stage completion (%)

**Figure 8 Per-task results on Bench2Dex. (a)** Success rate and **(b)** latched stage completion on each task: the program

after exploration (light bar) above the program after refinement (dark bar), and the best trained policy on the task

(tick). Hollow bar: refinement kept the program from exploration. Triangles: PyRUA-Dex above the best trained

policy (15 of 26 tasks in success rate, 14 in stage completion).

**Table 8 Per-task results on Bench2Dex.**

SR LSCR Val. (of 32) Refinement

ID Task Embodiment Expl. Ref. Expl. Ref. Expl. Ref. Layouts Evaluations Tokens

03 Wine Glass Plate Balance xArm7 + Ability 77.0 77.0 92.5 93.7

06 Fruit Bowl Loading UR5 + RH56DFX 51.0 75.0 81.4 94.2

07 Citrus Plate Loading UR5 + RH5DG2 77.5 93.0 86.1 97.8

08 Frypan Stand & Pour UR5 + Schunk 0.0 2.5 46.2 60.2

09 Cleaner Box Loading xArm7 + LEAP 72.5 92.0 83.0 95.8

12 Screwdriver Box & Hammer UR5 + RH56DFX 0.0 37.0 53.6 74.1

21 Condiment Box Loading UR5 + Wuji 20.5 48.5 45.5 75.3 47.0*∗*

22 Tool Box Loading Panda + Orca 47.0 76.8 76.8

24 Stationery Category Sorting RM65 + Revo2 6.5 49.0 42.6 81.0

26 Canned Food Tray Arrangement IIWA7 + Sharpa 41.5 59.5 80.2 89.6

27 Ball Box Loading UR5 + Wuji 74.5 70.5 91.4 90.4 – – –

32 Baking Tray Prep IIWA7 + Sharpa 26.0 68.0 70.9 89.1

34 Fridge Wine Interhand Pour UR5 + RH5DG2 0.0 0.0 40.3 48.7

42 Trash Disposal UR5 + RH56DFX 39.5 64.0 66.7 86.7

43 Fridge Fruit Shelf Sorting UR5 + Shadow 7.5 20.5 44.4 69.9 – – –

44 Microwave Bowl Loading UR5 + Schunk 65.0 81.0 76.1 91.0

51 Toilet Lid Cleaner Pour xArm7 + LEAP 85.5 97.5 90.0 98.3

60 Breadbasket Fast-Food Loading UR5 + RH5DG2 46.0 72.0 53.9 80.2 – – –

61 Medicine Shoebox Pack Panda + Orca 79.5 90.5 87.8 96.8

62 Shoebox Accessory Pack xArm7 + LEAP 55.0 75.0 68.2 93.2

64 Sports Ball Cup Sort Panda + Allegro 47.0 81.5 58.8 86.2

67 Faucet Cup Water Fill RM65 + Revo2 60.5 66.5 74.4 80.8

73 Jigsaw Puzzle Assembly IIWA7 + Sharpa 0.0 0.0 37.0 44.1

76 Soup Serving UR5 + Shadow 14.0 24.5 25.0 59.9

79 Bimanual Piano Melody xArm7 + Ability 83.0 99.5 83.0 99.8 83.5*∗*

80 Gaming Desk Setup JAKA ZU7 + DexHand021 83.5 86.8 86.8

SR and LSCR: four-channel means (%). Val.: completions on the 32 validation layouts. Layouts, evaluations and tokens (M): the

refinement of the task (“–”: not recorded).*∗*Refinement kept the program from exploration.

after exploration after refinement refinement kept the exploration program best trained policy PyRUA-Dex above it

**(a)**  rand-obj  (58.7 → 88.5)

**(b)**  rand-full  (64.1 → 81.0)

Unlock iPad

Click mouse

Microwave cook

Tower of Hanoi

Pinch tongs

Pick bucket

Hammer nail

Water plant

Fold glasses

Photograph

Assembly

Success rate (%)

Success rate (%)

**(c)**  Success rate vs. execution budget

## PyRUA-Dex

## PyRUA-Dex,

## exploration only

online agent

(GPT-6 Astra)

50

π0.5

40

0.5× 1× 2× 5× 10×

Execution budget (× benchmark steps)

**Figure 9 DexJoCo results per task. (a)** rand-obj and **(b)** rand-full success rate: the program after exploration (light

bar) above the program after refinement (dark bar), with the averages in the panel titles, and the best trained policy

on the task (tick). Hollow bar: refinement kept the program from exploration (photograph). Triangles: PyRUA-Dex

above it, on all 11 tasks. **(c)** rand-full success rate against the execution budget; the frozen programs spend no tokens

at test time, the dotted line marks where the online agent matches them, and the diamond is the best trained policy,

*π*0*.*5.

**Table 9 DexJoCo per task** (success rate, %, mean *±* std over three seeds).

rand-obj rand-full

Task Arms Expl. Ref. Trained Expl. Ref. Trained

70.7 *±* 3.1 49.3 *±* 6.4 84.7 (*π*0*.*5)

Hammer nail 38.7 (GR00T)

Click mouse*†* 97.3 *±* 1.2 93.3 *±* 1.2 85.3 (GR00T) 74.0 (GR00T) 42.7 *±* 9.2 73.3 *±* 5.0 84.0 (*π*0*.*5) 78.7 (*π*0*.*5)

Pick bucket 0.0 *±* 0.0 46.0 *±* 3.5

Pinch tongs 57.3 (DP-C) 28.7 (DP-C) 56.0 *±* 8.0 46.7 *±* 5.8 72.0 (*π*0*.*5) 39.3 (*π*0*.*5)

Fold glasses 90.7 *±* 1.2 53.3 *±* 4.2 88.7 (*π*0*.*5) 75.3 (*π*0*.*5)

Water plant 100.0 *±* 0.0 100.0 *±* 0.0 32.7 (*π*0*.*5)

Unlock iPad 52.0 (DP-C) 99.3 *±* 1.2 76.0 *±* 6.9 33.3 (*π*0*.*5)

Tower of Hanoi 24.7 (DP-T) 0.0 *±* 0.0 26.0 *±* 2.0

Assembly 4.7 (DP-T) 1.3 (GR00T) 22.0 *±* 13.1 94.0 *±* 5.3 69.3 (*π*0*.*5)

Microwave cook 73.3 (DP-T)

Photograph*∗* 66.7 *±* 4.2 47.3 *±* 3.1 23.3 (*π*0*.*5) 56.7 (DP-T)

**98.0** *±* **3.5** **88.0** *±* **6.9** **98.7** *±* **2.3** **98.0** *±* **2.0** **99.3** *±* **1.2** **91.3** *±* **1.2**

**100.0** *±* **0.0** **91.3** *±* **3.1**

**88.0** *±* **10.6** **83.3** *±* **11.7** **92.0** *±* **2.0** **79.3** *±* **7.6**

**100.0** *±* **0.0** **99.3** *±* **1.2** **99.3** *±* **1.2** **95.3** *±* **1.2** **34.0** *±* **2.0** **19.3** *±* **9.0** **97.3** *±* **2.3** **98.0** *±* **3.5** **66.7** *±* **4.2** **47.3** *±* **3.1**

54.1 (*π*0*.*5) 40.3 (*π*0*.*5)

Average 58.7 64.1

**88.5** **81.0**

Expl., Ref.: PyRUA-Dex after exploration and after refinement. Trained: the best of the benchmark’s five trained policies \[46\].

Bold: above it.*∗*Refinement kept the program from exploration.*†*With a fallback to the fixed camera when the randomized one

is absent; without it, 0.0 under rand-obj (rand-obj averages 49.8 and 79.5).

## D Real-Robot Details

**D.1** **System Identification of the Hands**

System identification estimates the parameters of a model from measurements of the real system, so that

the model responds to a command as the real system does. We apply it to the drives of the hands, because

the programs depend on them: the codebox reads contact from the lag between a joint’s commanded and

measured position (Appendix B), so a simulated finger that follows its commands differently from the real one

would report contact where there is none, or miss it, once the program runs on the robot. The manufacturer’s

model describes the hand’s geometry, but its drive parameters do not match the hand as we run it: on the

test motions below, its joints deviate from the real ones by 0.80–3.1*◦*(Table 10).

**What is identified.** We keep the links, joints and meshes of the manufacturer’s MJCF model of the Sharpa

Wave SE and set, for each of the 22 joints of a hand, three groups of drive parameters. The first is the

controller. On the robot, a joint with angle *q* and reference *q*refis driven with the torque

*q*ref*−q* ̇*q*ref*−* ̇*q* (︁ )︁ (︁ )︁

*τ* = *Kp* + *Kd* *,* (5)

where *Kp* is the stiffness and *Kd* the damping. Our controller raises the factory gains (1.5 to 2 times the

stiffness, up to 1.7 times the damping), adds an 80 Hz dither scheduled by each joint’s reference speed, and

corrects the reference in advance. In simulation, each joint has a position actuator with the same gains, whose

torque is *Kp*(*u −q*) *−Kd*  ̇*q* for a command *u*; commanding *u* = *q*ref+ (*Kd/Kp*)  ̇*q*refreproduces the torque of

the robot’s controller exactly. The second group is the joint’s range and its speed and torque limits, which we

read from the real hand (the model’s 0–15*◦*for the little finger’s CMC joint is 0–25*◦*on the hand). The third

group is the joint’s friction loss *f* (its dry friction) and its armature *a* (the inertia of the rotor as seen at the

joint), which we fit to the real joint’s response.

**Fitting.** For joint *j* we record the real joint while it follows single-joint reference motions at 10, 50 and

150*◦*/s, and replay the same references in simulation. With *Mj* the set of these recordings and *Tm* the number

of samples of recording *m*, the parameters *θj* = (*fj, aj*) minimize the mean squared difference between the

simulated and the measured joint angle,

∑︂

*θ∗* *j*= arg min *|Mj|* *θj*

*Tm*

*m∈Mj*

*Tm*

∑︂

)︁2 *,* *j,m*(*t*; *θj*) *−q*real *q*sim

(︁ *j,m*(*t*) (6)

*t*=1

where *q*real *j,m*(*t*) is the joint’s measured angle at sample *t* of recording *m* and *q*sim *j,m*(*t*; *θj*) its simulated angle under

the parameters *θj*. We solve this problem with the Nelder–Mead method, one joint at a time, for the 44 joints

of the two hands.

**Validation.** We test the identified model on motions that the fit did not use: one joint moving slowly,

five-finger grasps at three speeds, a finger wave and random smooth motions of all joints (Table 10). The

simulated joints follow the real ones to 0.12–0.18*◦*, against 0.80–3.1*◦*for the manufacturer’s model. The

real hand follows its own references to 0.11–0.22*◦*on the same motions, so the remaining difference between

simulation and robot is as small as the hand’s own tracking error.

**Arms and fingertips.** For the arms, the simulation uses the FR3’s own limits and the same trajectory

generator as the robot, and it reports each fingertip’s force and contact point as the robot does. What

identification leaves uncertain is randomized, as described next.

**Platform B.** The drives of platform B’s Wuji Hand 2 (20 joints per hand) are identified in the same way.

These hands have no fingertip sensors, so their programs detect contact from the finger joints alone, and what

matters is how fast a joint responds to its command: the fitted joints respond with a lag of 15–35 ms, against

12–31 ms on the real hand and 44–63 ms with the manufacturer’s drives.

**D.2** **Randomization and Objects**

**Randomization.** Every layout of the simulation draws what the calibration leaves uncertain: the hands’

gains, friction and armature, the pads’ friction, the cameras’ poses within their calibration accuracy, the arms’

bases, the cameras’ noise and color, the lighting, distractor objects, and the objects’ masses and frictions.

**Table 10 System identification of the hands** (root-mean-square difference of joint angles in degrees, on motions not

used in the fit).

Manufacturer’s model Identified model Real hand

Motion Joints L R L R L R

One joint at 2*◦*/s 0.80 0.81 0.14 0.12 0.13 0.11

Five-finger grasp, slow 1.02 1.05 0.13 0.13 0.13 0.13

Five-finger grasp, medium 1.53 1.58 0.15 0.14 0.15 0.15

Five-finger grasp, fast 3.07 3.09 0.17 0.18 0.22 0.21

Finger wave 2.34 2.37 0.13 0.13 0.15 0.14

Random smooth motion 0.99 1.00 0.16 0.16 0.16 0.16

Median over the joints that move, for the left (L) and right (R) hand. Manufacturer’s and identified model: simulation against

the real hand. Real hand: the real hand against its own reference.

**Cubes to basket.** Cubes to basket is the running example of Figure 5: its objects were reconstructed from

a phone video, and every layout draws the cubes’ edge, the basket’s size, all masses and frictions, and the

placement of basket and cubes.

**D.3** **Real-World Trials**

The success criteria of Tables 5 and 6 follow the task definitions in simulation and are the same on both

platforms. A stopped or abandoned trial counts as a failure.

• **Cubes to basket:** both cubes lie in the basket, below its rim and within its walls, at rest and not touched by the robot, and the basket stands on the table.

• **Stack three cubes:** the three cubes stand on the table as a tower, the center of each upper cube within half an edge of the center of the cube below, at rest and not touched by the robot.

• **Write “Dex”:** the brush has left its stand, and “Dex” (a capital D, a lowercase e and an x) can be read on the cloth, with no other strokes.

• **Open the box:** the right hand pinches the fabric loop and lifts the lid, and the left hand pinches the lid and holds it open.

• **Piano pieces:** the piece is played to the end without a wrong or missing note.
