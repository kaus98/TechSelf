---
title: "Agentic Geometric Perception"
source: "Hugging Face Daily & Monthly Papers"
source_id: "huggingface-papers"
category: "paper"
url: "https://arxiv.org/pdf/2612.06322"
author: ""
published: "2026"
fetched_at: "2026-12-17T10:05:17+00:00"
tags: []
---

# Agentic Geometric Perception

_Original: https://arxiv.org/pdf/2612.06322_

2026-12-03

**Seokju Cho**1*,*4*,†***, Chan Hee Song**1**, Abhishek Badki**1**, Hang Su**1**, Bowen Wen**1**, Ryo Hachiuma**1, **Byung-Kwan Lee**1**, Siyi Chen**2**, Valts Blukis**1**, Chiao-An Yang**3**, Sifei Liu**1**, Stan Birchfield**1**, Jan** **Kautz**1**, Seungryong Kim**4**, Yu-Chiang Frank Wang**1**, Min-Hung Chen**1

1NVIDIA 2University of Michigan, Ann Arbor 3Purdue University 4KAIST

**Existing method vs. agent** **Improvement** **Existing method vs. agent** **Improvement** **Task / benchmark** **Metric** **Task / benchmark** **Metric**

## Optical flow

12.77 WAFT EPE ↓ LayeredFlow

**5.8×** **2.21 Agent**

## Stereo matching

S2M2 4.29 EPE ↓ LayeredFlow

**4.9×** **0.87 Agent**

**6D object pose** PicoPose + MegaPose 34.4 ADD(-S) ↑ EgoXtreme, no boxes

**2.1×** **Agent** **70.8**

## Visual odometry

22.8 DROID-SLAM ATE ↓ Princeton365

**1.7×** **Agent** **13.5**

## Camera intrinsics

41.3 VGGT-Ω fx recall ↑ InFlux

**1.7×** **Agent** **68.3**

## Relative rotation

11.99 VGGT-Ω MRE ↓ MegaUnScene

**1.5×** **Agent** **7.78**

**3D point tracking** 26.4 ARROW 3D-AJ ↑ TAPVid-3D

**1.4×** **Agent** **36.0**

## Human motion

DuoMo 171.6 W-MPJPE ↓ EMDB-2

**1.3×** **Agent** **132.4**

**6D object pose** PicoPose + MegaPose 61.3 ADD(-S) ↑ EgoXtreme, boxes

**1.3×** **Agent** **79.2**

**2D point tracking** 58.9 AllTracker EgoPoints

**1.2×** **Agent** **69.6**

![Equation 1](assets/agentic-geometric-perception-2b13903d/eq-01.png)

**2D point tracking** 43.0 AllTracker AJ ↑ ITTO-MOSE

**1.1×** **Agent** **49.2**

## Static view synthesis

20.51 StereoGS PSNR ↑ Mip-NeRF 360, 12 views

**+1.15 dB** **Agent** **21.66**

## Static view synthesis

24.25 StereoGS PSNR ↑ Mip-NeRF 360, 24 views

**+0.97 dB** **Agent** **25.22**

## Dynamic view synthesis

SplineGS 27.21 PSNR ↑ NVIDIA Dynamic Scenes

**+0.82 dB** **Agent** **28.03**

## Metric depth

74.8 MoGe-3 DIODE

**1.02×** **Agent** **76.6**

![Equation 2](assets/agentic-geometric-perception-2b13903d/eq-02.png)

Strongest existing method

The bars of each row have their own scale. **Agent (GPT-6 Astra)**

Figure 1 *|* ** across all benchmarks.** The agent is compared with the strongest existing method on the main metric, on the 15 of 16 benchmark settings where it is more accurate.

## Abstract

AI agents enable a new paradigm of problem solving in which they dynamically compose tools, inspect intermediate results, and adapt their strategies rather than following a fixed procedure. We explore this capability in geometric perception, the recovery of 3D structure and motion from visual observations, where images and videos captured in the wild may require different sources of evidence and reasoning strategies. Existing methods, whether feed-forward, optimization-based, or their combination, follow inference procedures designed in advance, limiting their ability to handle unexpected inputs and to correct errors. We introduce **, a formulation in which an agent uses test-time computation to search over the inference procedure itself. We instantiate this formulation with an off-the-shelf coding agent that, given images or video, a natural language task description, and existing methods as tools, writes and executes a program tailored to each sample without task-specific training. Across 12 tasks spanning camera and object pose estimation, point tracking, and view synthesis, this minimal instantiation outperforms the strongest existing method in 15 of 16 benchmark settings, with accuracy improvements of up to 5.8*×*. Beyond improving accuracy, the programs constructed by the agent reveal useful combinations of information and geometric reasoning, suggesting directions for future geometric perception methods.

## 1. Introduction

Unlike traditional pipelines with a predetermined execution path, AI agents can decide at run time which tools to invoke, assess intermediate outputs, and change direction when an initial attempt fails. Recent advances in language agents have demonstrated the benefits of using test-time computation to explore and verify candidate solutions \[25, 31, 94, 123\], while coding agents have shown that complex tasks can be solved by writing and executing programs \[36, 133\]. One area where such flexibility may be particularly

valuable is geometric perception, the recovery of 3D structure and motion from visual observations. Geometric perception underlies applications such as robotics, autonomous driving, and augmented reality \[6, 22, 45\], and is increasingly applied to images and videos captured in the wild, where viewpoints, camera motion, and scene content are difficult to anticipate when a method is designed or trained. Different inputs may therefore require different sources of evidence and ways of reasoning about geometry, making geometric perception a natural setting for agents that can adapt their inference procedures to

Agentic Geometric Perception

## (b) Test-time optimization

## (a) Feed-forward

![Equation 3](assets/agentic-geometric-perception-2b13903d/eq-03.png)

Estimate y Model fθ

Estimate y Variables

Input x

Input x

minimize predefined L(θ; x)

## (c) Agentic geometric perception (ours)

Program px for this input (example)

CoTracker

Estimate y custom code

MoGe

Input x

code at feedback ot

Agent π CoTracker.. . VGGT-Ω MoGe Tools T

Figure 2 *|* **Fixed versus searched inference procedures.** (a) Feed-forward models predict the output *𝑦* from the input *𝑥*in a single network evaluation. (b) Test-time optimization fits variables *𝜃*to each input by minimizing a predefined objective *ℒ*and reads the output from the fitted variables through *𝑔*. In both cases, the inference procedure is designed in advance and applied identically to every input. (c) Agentic geometric perception instead uses test-time computation to search over the inference procedure itself: an agent *𝜋*writes and executes a program *𝑝𝑥*tailored to each input, with existing methods as tools *𝒯*. The program shown is one example.

each input.

Existing methods in geometric perception largely follow two paradigms. Feed-forward models pre-dict geometry in a single pass \[111–113, 115, 134\], whereas test-time optimization fits each input by minimizing a predefined objective over geometric variables \[7, 60, 102, 107\], scene representations \[44, 71\], or network weights \[66, 98, 110\]. Recently, a growing number of methods combine the two paradigms by optimizing over feed-forward predictions \[54, 68, 74\]. In every case, however, the inference procedure is designed in advance and applied identically to every input, including which models are used, how their outputs are combined, and which objective is minimized. Such a fixed procedure relies on assumptions about which cues are informative, yet these assumptions often break down in the long tail of real-world data, such as relative pose estimation with little or no view overlap and point tracking under abrupt camera motion. When they fail, the issue is not merely an uncorrected error. Feed-forward models may not recognize that their predictions are unreliable, while test-time optimization remains confined to a predefined objective and initialization rather than switching to an alternative source of evidence or problem formulation.

In this work, we introduce **Agentic Geometric** **Perception**, a formulation in which an agent uses test-time computation to search over the inference procedure itself (Fig. 2). The agent receives a single sample of a task (images or video), along with a natural language description that specifies the input and output formats and the available tools, namely existing feed-forward and optimization-based methods. The agent then writes and executes a program tailored to that sample, deciding on its own how to use the tools. For instance, it may invoke several tools, cross-validate their outputs, transform the input to obtain additional evidence, or verify intermediate hypotheses with sample-specific signals. Unlike test-time optimization, in which the designer fixes the variables and

objective in advance, our formulation lets the agent search over programs. Therefore, when one strategy fails on an input, the agent can pivot to an entirely different source of evidence or geometric cue (Fig. 3).

We instantiate this formulation with off-the-shelf coding agents, such as Codex and Claude Code, while keeping this instantiation minimal. The prompt is not tuned for any individual task or benchmark, and it pre-scribes no task-specific strategy or procedural hints, other than instructing the agent to do its best. Across 12 tasks, covering camera geometry, point tracking, object and human pose, dense prediction, and view synthesis, the agent with GPT-6 Astra achieves higher accuracy than the strongest existing method in 15 of 16 benchmark settings, and the agent with other frontier models exhibits a similar tendency. Beyond improving accuracy, the inference procedures constructed by the agents reveal which sources of information and geometric reasoning may be useful for each task, offering insights that could guide the design of future geometric perception methods.

In summary, our contributions are as follows.

- We introduce agentic geometric perception, a formulation in which test-time computation is used to search over programs for each input, rather than to optimize predefined variables under a fixed objective.

- We show that a minimal instantiation of this formulation, using off-the-shelf coding agents with existing methods as tools, outperforms the strongest existing methods in 15 of 16 benchmark settings, by factors of up to 5.8.

- We analyze the constructed programs and demonstrate that the gains arise from sample-specific strategies unattainable by fixed procedures, surpassing both a per-sample oracle over existing methods (12 of 15 settings) and a fixed program written by the agent (13 of 15).

Agentic Geometric Perception

## Stereo Matching

## Best existing method

## Ours

S2M2sees through the glass.

**Input** Left image of a stereo pair, taken through the glass panes of a shelter.

**Step 1** The stereo model returns the disparity of the scene behind the glass.

## Relative Rotation

## Best existing method

## Ours

true

66◦

estimated

**Input** Two photographs of one site that show different buildings.

**Step 1** Feature matches link only repeated motifs, and the pose model is unstable.

The rotation of the best pose model is off by 66◦.

**3D Point Tracking**

## Best existing method

## Ours

## water drop

## on the camera

**Input** It rains, and a water drop on the camera hides the tracked pickup.

**Step 1** The tracks of the point tracker scatter over the water drop.

The points of SpatialTrackerV2, in red, spread to the right of the true points, in blue.

**6D Object Pose**

## Best existing method

## Ours

**Input** A golf club in a dark image from a head-mounted camera, with its mesh given.

**Step 1** The agent brightens the image, in which the club is barely visible.

The pose of GigaPose, in red, misses the true pose, in blue.

**EPE (px)** ↓

**Step 2** The agent segments the panes and measures the frame edges that hold them.

**Step 3** Output, with the panes filled by surfaces fitted to these edges.

**Agent 0.16** 6 existing, best 21.2

**Rotation error** ↓

**Step 2** The crossbars of the two roof crosses give a horizontal direction.

**Step 3** Output, taking the sundial wall as south and the entrance as west.

**Agent 2.8**◦ 6 existing, best 65.7◦

**3D-AJ** ↑

**frame 130** **frame 142**

## depth from the pair

**Step 2** Several late frame pairs of the pickup, rectified with SLAM poses, give its depth by stereo.

**Step 3** Output, in green, with the points fixed on its surface and projected into all frames.

**Agent 37.3** 13 existing, best 1.8

**ADD(-S) recall** ↑

**Step 2** The mask leaks onto balls and shadows, so the agent fits the projected mesh, in green.

**Step 3** Output, a pose fitted to the shaft, the head, the grip, and the given box.

**Agent 100** 17 existing, best 0

Figure 3 *|* **Sample-specific adaptation when standard visual cues fail.** In each row, the leftmost panel, framed in red, shows the output of the best existing method on the input (for stereo matching, the strongest method on the benchmark; for relative rotation, the size of its error). The remaining panels follow one session of the agent (Ours) from the input to its output, through outputs of the tools and images that the agent rendered to verify its hypotheses. The plot on the right compares the agent with all existing methods on that input.

## 2. Related Work

**Geometric perception with a fixed inference** **procedure.** Feed-forward models trained on largescale data have become the dominant approach to many geometric perception tasks, including monocular depth and geometry estimation \[46, 113, 134\], multi-view reconstruction \[43, 58, 111, 112, 115, 121\], and 3D point tracking, where trajectories are obtained either by lifting 2D tracks with estimated depth \[12, 75, 76, 129\] or by regressing time-varying geometry from video \[1, 10, 19, 33, 35, 40, 67\]. Testtime optimization instead refines an estimate for each input under a predefined objective, as in bundle adjustment \[107\], structure-from-motion \[87\], and visual SLAM \[7, 60, 102, 103\], and related methods update network parameters with self-supervised objectives \[98, 110\]. Novel view synthesis is commonly solved in the same manner, by fitting a scene representation to the photographs of each scene under a photometric objective, for static scenes \[44\], including

the sparse-view setting \[80, 140, 150\], and for dynamic scenes captured by a monocular video \[21, 50, 81\]. Recent systems combine the two by optimizing over feed-forward predictions \[16, 54, 68, 74\]. In all of these methods, the inference procedure is fixed in advance and applied identically to every input, so failures on inputs outside the cases considered during design often go undetected. Rather than proposing another such method, we expose existing ones as tools and search over how they are used for each input.

**Test-time computation and coding agents.** In language modeling, spending more computation at test time has substantially improved performance on challenging problems, through chain-of-thought prompting \[123\] and reasoning models trained with reinforcement learning \[25, 31\], and can be more effective than scaling model parameters \[94\]. In parallel, coding agents that write and execute code have been shown to resolve real-world software issues and to carry out long-horizon tasks \[36, 133\]. We bring these

Agentic Geometric Perception

## Task description

## Isolated container

## Prediction

goal and inputs output format evaluation metric available tools time budget

## Tools

## Off-the-shelf

existing methods renderer Python

## coding agent

## Score

Codex, Claude Code

![Equation 4](assets/agentic-geometric-perception-2b13903d/eq-04.png)

Figure 4 *|* **Agent harness.** An off-the-shelf coding agent receives a task description that states the goal, the inputs, the output format, the metric, the available tools, and the time budget, and works in an isolated container with existing methods as tools.

two developments to geometric perception, using off-the-shelf coding agents without task-specific training.

**Tool-augmented VLMs and agentic perception.** Visual programming \[27, 100\], tool-using multimodal models \[29, 89, 128, 147\], and 3D reasoning agents such as SpatialClaw \[13\] invoke perception modules or code, but target question answering with textual outputs rather than estimating geometric quantities. Concurrent scene-as-code works \[30, 52, 90\] synthesize executable graphics scripts as 3D assets, whereas we write programs to define the inference procedure. Recent and concurrent task-specific agents either train routers to select among frozen depth or pose experts \[24, 149\], a selection paradigm upper-bounded by our per-sample oracle (Tab. 3), or craft a dedicated optimization loop for object tracking \[69\]. Unlike these task-specific workflows, we show across 12 tasks that per-sample program search lets a single training-free instantiation combine alternative cues and geometry to produce accurate estimates that none of the underlying methods can reach.

## 3. Agentic Geometric Perception

We first formalize agentic geometric perception as a search over the inference procedure, expressed as a program tailored to each input, and contrast this formulation with feed-forward inference and test-time optimization (Sec. 3.1 and Fig. 2). We then describe the minimal harness that instantiates this formulation with off-the-shelf coding agents, including the existing methods exposed as tools (Sec. 3.2).

### 3.1. Problem formulation

Consider a geometric perception task in which an input *𝑥*(*e.g*., an image pair or a video together with its camera intrinsics) must be mapped to an output *𝑦*(*e.g*., a relative rotation, a set of 3D trajectories, or a camera trajectory), and the prediction is scored by a task metric *ℳ*(*𝑦, 𝑦\**) against the ground truth *𝑦\**.

**Feed-forward perception** computes *𝑦*= *𝑓𝜃*(*𝑥*) with a fixed network *𝑓𝜃*. Since the weights *𝜃*are fixed after training, the network may produce inaccurate outputs

on out-of-distribution inputs.

**Test-time optimization** fits a set of variables *𝜃*to each input by minimizing a predefined objective *ℒ*, such as photometric or reprojection error, and reads the output from the fitted variables,

*𝜃\**(*𝑥*) = arg min *𝜃\**(*𝑥*); *𝑥* (︀ )︀ *ℒ*(*𝜃*; *𝑥*)*,* *𝑦*= *𝑔* *.* (1) *𝜃*

The variables *𝜃*may be the output itself, such as camera poses and 3D points in bundle adjustment and visual SLAM, in which case *𝑔*simply returns *𝜃*. They may also be a scene representation such as a neural radiance field \[71\] or 3D Gaussians \[44\], from which *𝑔* extracts or renders the output, or the weights of a network, in which case *𝑦*= *𝑔*(*𝜃*; *𝑥*) = *𝑓𝜃*(*𝑥*). Feed-forward predictions may serve as the initialization or as a part of the objective, which gives the combined methods mentioned above. In every case, the variables, the objective *ℒ*, and the pipeline around *𝑔*are designed in advance and applied identically to every input. When the objective *ℒ*does not capture the failure mode of a given input, for example when two views share little visible content, the optimization may converge to an inaccurate solution.

**Agentic geometric perception** instead uses testtime computation to search over the inference procedure itself. Let *𝒯*be a set of existing feed-forward and optimization-based methods exposed as tools, and let *𝒫*denote the space of programs that compose these tools with arbitrary code. We seek a program *𝑝𝑥∈𝒫*tailored to the input *𝑥*and output *𝑦*= *𝑝𝑥*(*𝑥*). Since *𝑦\**is unavailable at test time, the search cannot optimize *ℳ*directly. The agent, a policy *𝜋*, composes the program sequentially. At step *𝑡*it emits an action

*𝑎𝑡∼𝜋*( *· | 𝑥, ℎ𝑡*)*,* *ℎ𝑡*= (*𝑎*1*, 𝑜*1*, . . . , 𝑎𝑡−*1*, 𝑜𝑡−*1)*,* (2)

typically a piece of code that invokes tools, processes their outputs, or renders a hypothesis, and receives an observation *𝑜𝑡*from the execution environment. The program *𝑝𝑥*is the executed trace (*𝑎*1*, . . . , 𝑎𝑇*), and the episode ends when the agent commits to an output.

This formulation differs from test-time optimization in two respects. First, the search is over programs rather than parameters, so the agent may decide which tools to invoke, how to combine and post-process their outputs, and which estimates to discard. Second, the criterion for accepting a hypothesis is chosen per input rather than fixed in advance. The agent verifies intermediate hypotheses with signals chosen for that input, such as agreement between independent tools, geometric consistency, or a visual comparison between a rendered hypothesis and the observed image.

Agentic Geometric Perception

Table 1 *|* **Comparison with the strongest existing methods on all benchmarks.** For each benchmark, we report the main metric of the three strongest existing methods, each counted once, and of the agent with four language models. The relative change with respect to the strongest existing method is given below each agent score, in green where the agent is more accurate and in red otherwise, and for PSNR it is the difference in dB. The first , second , and third best results of each benchmark are highlighted, and the complete comparisons are given in the appendix.*\**Followed by the MegaPose refiner.

Benchmark GPT-6 Claude Gemini 4 Kimi Benchmark GPT-6 Claude Gemini 4 Kimi Metric Strongest existing methods Metric Strongest existing methods

Astra Opus 5.5 Argon K3.1 Astra Opus 5.5 Argon K3.1 *Task* *Task*

11.99 VGGT-Ω \[112\] 7.78 *−*35%

MegaUnScene \[145\] MRE *↓* *Relative rotation*

8.53 *−*29%

7.03 *−*41%

10.31 *−*14%

171.6 DuoMo \[120\] 132.4 *−*23%

EMDB-2 \[41\] W-MPJPE *↓* *Human motion*

139.0 *−*19%

138.0 *−*20%

172.4

19.73 174.7 MapAnything \[43\] JOSH \[64\] +0%

20.48 192.4 Depth Anything 3 \[58\] HTD-Refine \[122\]

41.3 VGGT-Ω \[112\] 68.3 +65%

InFlux \[55\] *𝑓𝑥*recall *↑* *Camera intrinsics*

56.1 +36%

43.6 +6%

30.4 *−*26%

71.4 Depth Anything 3 \[58\] 68.6 *−*4%

HAMMER \[37\] *𝛿*1 *↑* *Metric depth*

74.3 +4%

66.4 *−*7%

68.9 35.6 68.6 VGGT \[111\] MoGe-2 \[114\] *−*4%

33.5 65.2 Depth Pro \[5\] MoGe-3 (ViT-L) \[46\]

22.8 DROID-SLAM \[102\] 13.5 *−*41%

Princeton365 \[42\] ATE *↓* *Visual odometry*

16.3 *−*29%

14.2 *−*38%

20.5 *−*10%

74.8 MoGe-3 (ViT-G) \[46\] 76.6 +2%

DIODE \[108\] *𝛿*1 *↑* *Metric depth*

79.4 +6%

79.1 +6%

77.2 24.9 70.5 MegaSaM \[54\] UniK3D \[83\] +3%

27.5 70.3 DPV-SLAM \[60\] MoGe-2 \[114\]

26.4 ARROW \[20\] 36.0 +36%

TAPVid-3D \[47\] 3D-AJ *↑* *3D point tracking*

30.9 +17%

30.8 +17%

25.2 *−*5%

S2M2\[72\] 4.29 0.87 *−*80%

LayeredFlow \[126\] EPE *↓* stereo *Stereo matching*

1.27 *−*70%

1.36 *−*68%

6.97 20.9 6.73 SpatialTrackerV2 \[129\] FoundationStereo \[124\] +62%

20.1 9.29 4RC \[67\] Stereo Anywhere \[4\]

58.9 AllTracker \[28\] 69.6 +18%

EgoPoints \[14\] *𝛿𝑎𝑣𝑔↑* *2D point tracking*

65.0 +10%

66.7 +13%

64.6 +10%

12.77 WAFT \[116\] 2.21 *−*83%

LayeredFlow \[126\] EPE *↓* flow *Optical flow*

6.03 *−*53%

6.02 *−*53%

17.86 55.3 15.15 LocoTrack \[11\] CCMR+ \[32\] +40%

53.3 15.29 CoTracker3 \[39\] RAFT, fine-tuned \[126\]

43.0 AllTracker \[28\] 49.2 +14%

ITTO-MOSE \[15\] AJ *↑* *2D point tracking*

44.9 +4%

47.5 +10%

41.8 *−*3%

27.21 SplineGS \[81\] 28.03 +0.82 dB

NVIDIA \[138\] PSNR *↑* *Dynamic view synthesis*

27.60 +0.39 dB

27.13 *−*0.08 dB

26.29 40.3 26.53 CoTracker3 \[39\] DynPoint \[148\] *−*0.92 dB

39.2 26.51 LocoTrack \[11\] MoSca \[50\]

PicoPose*\**\[61\] 61.3 79.2 +29%

EgoXtreme \[139\] ADD(-S) *↑* boxes *6D object pose*

73.6 +20%

75.9 +24%

59.9 *−*2%

20.51 StereoGS \[140\] 21.66 +1.15 dB

Mip-NeRF 360 \[3\] PSNR *↑* 12 views *Static view synthesis*

21.61 +1.10 dB

20.96 +0.45 dB

19.51 56.1 19.74 MegaPose \[48\] DropGaussian \[80\] *−*1.00 dB

GigaPose*\**\[78\] 40.1 18.84 3D Gaussian Splatting \[44\]

PicoPose*\**\[61\] 34.4 70.8 +106%

EgoXtreme \[139\] ADD(-S) *↑* no boxes *6D object pose*

65.1 +89%

65.1 +89%

44.3 +29%

24.25 StereoGS \[140\] 25.22 +0.97 dB

Mip-NeRF 360 \[3\] PSNR *↑* 24 views *Static view synthesis*

25.17 +0.92 dB

24.77 +0.52 dB

22.81 FoundPose*\**\[79\] 27.8 24.13 DropGaussian \[80\] *−*1.44 dB

26.9 24.09 MegaPose \[48\] LoopSparseGS \[2\]

### 3.2. Agent harness

The formulation above leaves open how the policy *𝜋*and the tool set *𝒯*are realized in practice. We instantiate this formulation with a harness (Fig. 4) that provides the agent with an execution environment, the perception tools, and a task description. This instantiation is kept minimal and shared across all tasks, so that the observed improvements can be attributed to the formulation rather than to taskspecific engineering. Specifically, we use off-the-shelf coding agents without modification, e.g., Claude Code or Codex.

**Execution environment.** Each sample is processed in a fresh, isolated container. The inputs are mounted read-only, and the container has no internet access. The agent can execute arbitrary shell commands and Python code, inspect any image it reads or generates (inputs, crops, plots, and renderings), and call the perception tools described below.

**Perception tools.** We expose the same set of existing models for every task, with one additional model for optical flow. They cover a broad range of geometric perception, such as multi-view reconstruction, monocular geometry, and point tracking. Each method is provided to the agent with a short documentation string, and we use the official code and pretrained weights released by the authors of each method. In addition to these methods, the agent has access to task I/O helpers, a default baseline wrapper where applicable, a headless renderer (e.g., Blender), and standard scientific Python libraries.

**Task description.** The agent receives a single task

description that specifies the task, the input and output formats, the coordinate conventions, and the available tools. It also states an output format that every submission must satisfy, together with a validator that checks the format. We provide neither few-shot examples nor task-specific strategies beyond this description, and withhold ground-truth information from both the container and the validator to prevent leakage.

**Budget.** The description suggests a wall-clock budget per sample, and each container is terminated after a time limit.

## 4. Experiments

We evaluate agentic geometric perception on 12 tasks, which cover 13 benchmarks. The tasks span camera geometry, point tracking, object and human pose, dense prediction, and view synthesis. All tasks share the same agent and harness, and they differ only in the task description and task I/O helpers.

### 4.1. Benchmarks and metrics

We deliberately choose benchmarks on which existing methods remain far from saturated, as such benchmarks are most likely to expose the failure modes of a fixed inference procedure. Because every sample requires a full agent session, large benchmarks are evaluated on a subset, which consists of the first samples after shuffling with a fixed random seed of 0. All existing methods and agents are scored on the same samples with the official metrics. Tab. 1 lists the main

Agentic Geometric Perception

Table 2 *|* **Existing methods provided to the agent** **as tools.** The same models are provided for every task, except SEA-RAFT*†*, which is provided for optical flow only.

Model Type Model Type

VGGT-Ω \[112\] Multi-view reconstruction FoundationStereo \[124\] Stereo matching SEA-RAFT \[117\]*†* MoGe-3 \[46\] Monocular geometry Optical flow GeoCalib \[109\] Camera calibration LightGlue \[59\] Feature matching DPV-SLAM \[60\] Visual SLAM SAM 3 \[8\] Segmentation CoTracker3 \[39\] Point tracking SAM 3D Body \[136\] Human body mesh AllTracker \[28\] Point tracking MediaPipe \[65\] Hand landmarks

metric of each benchmark, and the protocols and the other metrics are given in the appendix.

**Camera geometry.** We use image pairs without visual overlap from MegaUnScene \[145\] for relative rotation, videos with a changing focal length from In- Flux \[55, 56\] for camera intrinsics, and the validation split of Princeton365 \[42\] for visual odometry.

**Point tracking.** We use TAPVid-3D minival \[47\] in 3D, and EgoPoints \[14\] and the MOSE part of ITTO \[15\] in 2D.

**Objects and humans.** For 6D object pose, we use EgoXtreme \[139\] with CAD models, with and without the 2D boxes of the target instances. For world-grounded human motion, we use EMDB-2 \[41\].

**Dense prediction.** We use HAMMER \[37\] and DIODE \[108\] for single-view metric depth without camera intrinsics. For stereo matching and optical flow, we use LayeredFlow \[126\], which depicts transparent and reflective objects.

**View** **synthesis.** We use NVIDIA Dynamic Scenes \[138\] with the protocol of DynNeRF \[21\], and Mip-NeRF 360 \[3\] with 12 or 24 input photographs and the protocol of FSGS \[150\].

### 4.2. Implementation details

We evaluate four coding agents, namely Codex with GPT-6 Astra, Claude Code with Claude Opus 5.5, the Antigravity CLI with Gemini 4 Argon, and Kimi Code with Kimi K3.1. Each agent runs at its highest reasoning effort. Table 2 lists the perception models that the agent is given as tools. In addition, the container provides a headless renderer, COLMAP, and standard scientific Python libraries. Each sample is processed in a container with a single H100 GPU, 14 CPU cores, and 150 GB of memory, without internet access and with the web search of the agent disabled. The hard time limit is 60 minutes for image and imagepair tasks, 90 minutes for video tasks, and three hours for human motion and view synthesis. A session that reaches the limit is stopped, and the output that it has written by then is scored.

Table 3 *|* **Comparison with an oracle selection** **among existing methods and with a fixed pro-** **gram.** Oracle selects, for every sample with the ground truth, the most accurate of the three strongest existing methods of Tab. 1 with per-sample scores. Fixed program is a pipeline that the same agent writes for a task from at most ten inputs with ground truth and that is then applied unchanged to inputs it was not written from, without access to a language model. Two such programs are written per task and their combined result is reported. Benchmarks and metrics follow Tab. 1.*S*The strongest existing method with per-scene scores, DropGaussian evaluated by us.

Task Prior best Oracle Fixed program Agent

Relative rotation 11.99 7.13 13.37 7.78 *↓* Camera intrinsics 41.3 47.9 47.2 68.3 *↑* Visual odometry 22.8 19.1 20.2 13.5 *↓* 3D point tracking 26.4 29.0 25.3 36.0 *↑* 2D point tracking (EgoPoints) 58.9 61.7 62.1 69.6 *↑* 2D point tracking (ITTO) 43.0 44.0 45.3 49.2 *↑* 69.3 65.3 79.2 6D object pose (boxes) 61.3 *↑* 6D object pose (no boxes) 34.4 39.2 53.8 70.8 *↑* 71.4 86.4 51.2 68.6 Metric depth (HAMMER) *↑* Metric depth (DIODE) 74.8 90.9 83.1 76.6 *↑* Stereo matching 4.29 3.40 3.19 0.87 *↓* Optical flow 12.77 10.50 12.58 2.21 *↓* Dynamic view synthesis 27.21 27.22 26.75 28.03 *↑* Static view synthesis (12 views)*S* 19.49 19.49 21.58 21.66 *↑* Static view synthesis (24 views)*S* 24.02 24.02 25.32 25.22 *↑*

### 4.3. Main results

Table 1 compares the agents with the strongest existing methods on the main metric of every benchmark, and the complete results are reported in the appendix. With GPT-6 Astra, the agent is more accurate than the strongest existing method in 15 of the 16 settings of the table and less accurate on HAMMER, and with Claude Opus 5.5 it is more accurate in all 16. With Gemini 4 Argon, it is more accurate in 14 settings and less accurate on HAMMER and NVIDIA Dynamic Scenes. In contrast, the open-weight Kimi K3.1 surpasses the strongest existing method in only 5 of 16 settings, indicating that effective search over inference programs depends on the reasoning capability of the underlying model. However, the improvement does not extend to every task. The gain is smallest on single-view metric depth, where the agent is only marginally better than the strongest existing method on DIODE and less accurate on HAMMER with GPT- 6 Astra. A single image without intrinsics provides few independent signals against which a hypothesis can be verified, which limits the benefit of the search.

## 5. Analysis

In this section, we examine whether agentic inference outperforms fixed inference procedures, why it works, what enables it, and what its inference strategies suggest about geometric perception. Unless noted otherwise, the analysis concerns GPT-6 Astra with

Agentic Geometric Perception

Table 4 *|* **Effect of the learned perception models** **given to the agent as tools.** Direct is GPT-6 Astra predicting the output without tools or code execution, evaluated on the benchmarks whose input fits into one request and whose output is short enough to be written as text. The last two columns are the agent, GPT-6 Astra with Codex, without and with the learned models as tools. Without them, the agent remains more accurate than the strongest existing method on every benchmark except EMDB-2 and Mip-NeRF 360.

Model tools

Task Prior best Direct w/o with

Relative rotation 11.99 12.89 8.78 7.78 *↓* Camera intrinsics 41.3 23.9 66.1 68.3 *↑* Visual odometry 22.8 – 14.7 13.5 *↓* 3D point tracking 26.4 11.9 29.8 36.0 *↑* 2D point tracking (EgoPoints) 58.9 44.4 62.4 69.6 *↑* 2D point tracking (ITTO) 43.0 25.1 44.0 49.2 *↑* 75.5 79.2 6D object pose (boxes) 61.3 59.9 *↑* 6D object pose (no boxes) 34.4 46.7 65.1 70.8 *↑* 171.6 – 401.8 132.4 Human motion *↓* Metric depth (HAMMER) 71.4 – 75.1 68.6 *↑* Metric depth (DIODE) 74.8 – 75.5 76.6 *↑* Stereo matching 4.29 – 1.56 0.87 *↓* Optical flow 12.77 – 2.10 2.21 *↓* Dynamic view synthesis 27.21 – 27.39 28.03 *↑* Static view synthesis (12 views) 20.51 – 19.96 21.66 *↑* Static view synthesis (24 views) 24.25 – 24.16 25.22 *↑*

## Relative rotation

## Visual odometry

**3D point tracking**

**2D point tracking**

100 10 1 rotation error (◦)

100 10 1 ATE (cm)

0 40 80 3D-AJ

0 50 100

![Equation 5](assets/agentic-geometric-perception-2b13903d/eq-05.png)

**6D object pose**

## Metric depth

## Stereo matching

## Optical flow

0 50 100 ADD(-S) recall

100 10 1 Rel (%)

10 1 0.1 EPE (px)

100 10 1 0.1 EPE (px) Best existing method on the same sample

Figure 5 *|* **The agent against the best existing** **method on every sample.** Each dot is one sample, placed by the best score over all existing methods, selected with the ground truth, and by the score of the agent, so that right and up are better. Green dots are samples on which the agent is more accurate than every existing method, drawn darker within the shaded range, which holds the 30% of the samples of a benchmark that are hardest for existing methods, and more where scores are tied. All benchmarks are shown in the appendix.

Codex.

**Finding 1. Agentic inference outperforms** **both the best existing method chosen for** **each input and a fixed program written** **by the agent.**

The improvement could simply reflect the agent

recognizing which existing method suits an input. We therefore compare it with oracles that select among existing methods using ground truth. An oracle selecting the best of the three strongest existing methods of Tab. 1 for every sample remains less accurate than the agent on 12 of 15 settings (Tab. 3). In a stricter per-sample comparison with all evaluated methods (Fig. 5), the agent is more accurate than every existing method on nearly half of the samples, including 57% of those that are hardest for existing methods. The improvement is particularly large on stereo matching and optical flow, where even the oracle gains little over the strongest single method. This suggests that existing methods tend to fail on the same inputs, and that the agent’s improvement cannot be explained by selecting among their predictions alone.

Another possibility is that the agent simply constructs a stronger fixed pipeline for each task by combining the available tools, without needing to adapt to each input. To test this, we let the same agent write a single program per task from at most ten inputs with ground truth, and apply this frozen program unchanged to unseen inputs without access to a language model (Tab. 3). While this fixed program surpasses the strongest existing method in 11 of 15 settings, persample agentic inference outperforms it in 13 of 15. The fixed program matches the agent within 0.1 dB on static view synthesis and exceeds it on DIODE metric depth, where labeled design inputs allow it to calibrate dataset-level focal length and scale. On tasks whose failure modes vary across inputs, such as optical flow, stereo matching, camera intrinsics, and 6D object pose, per-sample inference improves substantially over the fixed program. Thus, while combining tools into a fixed pipeline captures part of the gain, the full improvement requires adapting the inference procedure to each input.

**Finding 2. The agent adapts the evidence** **used for inference, but its success de-** **pends on whether that evidence can iden-** **tify errors.**

Four sessions (Fig. 3) illustrate how the agent adapts its inference process to handle inputs that are especially challenging for existing methods. In each case, the visual evidence typically used by existing methods is absent, obscured, or misleading. Rather than following a fixed inference procedure, the agent adapts how it processes the input and what information it uses. For example, it exploits the frame edges that hold glass, reasons from the structure of buildings, or brightens an image and projects the given mesh onto it to verify an object pose. These adaptations provide evidence that existing methods may overlook, allowing the agent to solve inputs on

Agentic Geometric Perception

error added error removed

Optical flow 92 0.1 Stereo matching 0.2 Camera intrinsics 0.3 Visual odometry 59 8 2D point tracking (EgoPoints) 0.1 3D point tracking 46 0.1 2D point tracking (ITTO) 23 0.1 Relative rotation 28 13 Metric depth (DIODE) 31 24 Metric depth (HAMMER)

share of the error of the provided tool (%)

Figure 6 *|* **Error that the agent removes from** **and adds to the outputs of the provided tool.** Green bars sum the error reduction over the samples on which the agent is more accurate than the tool, and red bars sum the error increase over the others, relative to the summed error of the tool.

which they fail.

Yet obtaining additional evidence does not always mean the agent can determine whether a prediction is correct. To investigate when the agent makes beneficial corrections, we compare its predictions with the outputs of its provided tools, measuring separately how much error it removes and introduces (Fig. 6). On 6 of 10 benchmarks, the agent modifies nearly every prediction while introducing almost no additional error. On the remaining 4, covering relative rotation, visual odometry, and metric depth, it removes substantial error but also degrades other predictions. Three of them are the settings on which the agent falls below the oracle (Tab. 3). In stereo matching and optical flow, the agent makes larger corrections when the tool is inaccurate and smaller ones when it is accurate. In contrast, for metric depth, the agent rescales predictions even when their original scale is correct, improving some samples while degrading others. A single image provides limited evidence of absolute scale, making it difficult to determine whether rescaling is necessary. Together, these observations suggest that the success of agentic inference depends not only on obtaining useful evidence, but also on using it to recognize errors and determine when corrections are needed.

**Finding 3. Searching over inference pro-** **grams improves accuracy even without** **learned vision models, while specialized** **tools provide further gains.**

We next examine which components of agentic inference contribute to its improvement. Table 4 separates the contributions of program search and specialized vision tools. When GPT-6 Astra predicts the output directly, without tools or code execution, it is less accurate than the strongest existing method on 6 of 7 settings and less accurate than the agent on all of them. In contrast, even when all learned per-

Table 5 *|* **Effect of reasoning effort.** We run the agent (GPT-6 Astra with Codex) at low, medium, and maximum reasoning effort. Session time is the median over all samples in each benchmark.

Accuracy Median session (min) Task Prior best Low Med. Highest Low Med. Highest

Relative rotation 11.99 10.54 8.60 7.78 1.7 3.2 7.4 *↓* Camera intrinsics 41.3 56.6 64.2 68.3 *↑* 14.0 15.4 13.5 Visual odometry 22.8 *↓* 3D point tracking 26.4 28.1 33.4 36.0 5.4 *↑* 2D point tracking (EgoPoints) 58.9 66.1 68.5 69.6 3.9 6.7 *↑* 2D point tracking (ITTO) 43.0 45.4 46.4 49.2 2.2 6.5 *↑* 6D object pose (boxes) 61.3 76.4 75.5 79.2 5.5 *↑* 6D object pose (no boxes) 34.4 61.8 67.0 70.8 7.1 *↑* 169.9 133.8 132.4 Human motion 171.6 *↓* Metric depth (HAMMER) 71.4 64.6 62.7 68.6 1.3 2.5 9.2 *↑* 79.9 81.0 76.6 1.5 2.5 8.2 Metric depth (DIODE) 74.8 *↑* Stereo matching 4.29 1.82 1.67 0.87 1.6 3.7 *↓* Optical flow 12.77 5.29 2.53 2.21 2.6 7.8 *↓* Dynamic view synthesis 27.21 27.30 27.83 28.03 6.3 *↑* Static view synthesis (12 views) 20.51 21.23 21.61 21.66 *↑* Static view synthesis (24 views) 24.25 24.92 25.23 25.22 *↑*

ception models are removed, the agent outperforms the strongest existing method on nearly every benchmark. Providing specialized vision models as tools improves accuracy further, particularly on tasks such as human motion estimation, where removing the human body model increases error severalfold. Table 5 additionally shows that increasing the language model’s reasoning effort improves accuracy on most benchmarks, although the agent still outperforms the strongest existing method on nearly all benchmarks at the lowest effort. These results suggest that the gains arise not simply from the capabilities of the language model or the vision tools in isolation, but from the agent’s ability to construct inference procedures that use available computation and tools effectively.

**Finding 4. The programs constructed by** **the agent reveal information sources and** **geometric operations that may guide fu-** **ture method design.**

To understand what kinds of inference procedures the agent discovers, we identify the models it calls and the techniques executed in the code of all sessions (Fig. 7). On every benchmark, the agent calls models beyond the one provided for the task, often drawing on models developed for different tasks. For example, it uses a calibration model in nearly all sessions of relative rotation and metric depth, a stereo matching model in all sessions of static view synthesis, a point tracker in more than half of the sessions of optical flow, and a hand landmark model in most sessions of point tracking in egocentric videos. The agent also connects these predictions through classical geometry that it implements itself. Every session of visual odometry includes bundle adjustment, robust estimation, and PnP, while nearly every session of object pose estimation renders the object for comparison with the image.

These patterns suggest that the boundaries between geometric perception tasks may be less important for inference than their task-specific formulations imply.

Agentic Geometric Perception

## Techniques written by the agent

## Models called

Relative rotation Camera intrinsics

Visual odometry 3D point tracking 2D point tracking

6D object pose Human motion

Metric depth Stereo matching

Optical flow Dynamic view synthesis

Static view synthesis

25% 50% 100% of sessions model offered by the task other model technique Figure 7 *|* **Models called and techniques written** **by the agent.** The area of a dot is the share of sessions of a task in which a model is called (left) or a technique is implemented in the code of the agent (right). Gray dots mark the models exposed in the default baseline helper of the task.

Although each benchmark evaluates a particular output, the agent often constructs it using information produced by models trained for other tasks, connected through geometric constraints. For example, camera calibration contributes to relative rotation and metric depth, while point tracking provides information for optical flow. This suggests that geometric perception tasks may benefit from shared intermediate predictions and geometric reasoning, rather than being approached exclusively through isolated taskspecific models. By revealing recurring combinations of information sources and geometric operations, the agent’s programs may guide the design of future geometric perception methods, suggesting both what information to incorporate and how to use it.

## 6. Conclusion

We have introduced agentic geometric perception, a formulation that uses test-time computation to search over programs for each input rather than following a fixed procedure. A minimal instantiation with off-the-shelf coding agents in a shared harness, without task-specific training, outperforms the strongest existing methods in 15 of 16 settings across 12 tasks, by up to 5.8*×*, and surpasses a per-sample oracle in 12 of 15. Our analysis indicates that these gains stem not from selecting among existing outputs or querying a model directly, but from programs that seek alternative evidence and verify hypotheses when standard assumptions fail, provided signals exist to identify errors.

## Acknowledgments

We are deeply grateful to Johan Bjorck, Yulong Cao, Jaesung Choe, Zhiqi Li, and Zhiding Yu for their valuable discussions, insightful feedback, and generous support throughout this work.

Agentic Geometric Perception

## Appendix

This appendix provides the details of the agent setup (Sec. A), describes the protocol of every benchmark (Sec. B), provides additional analysis (Sec. C), presents further case studies (Sec. D), reports the complete results of every benchmark (Sec. E), and discusses broader implications and directions for future work (Sec. F).

## A. Agent Setup

We describe the agent harness in detail, covering the task description, the available tools, the session protocol, and the safeguards against ground-truth leakage.

**Task description.** Each task has one description of 800 to 1,350 words, which is placed in the working directory of the container as a Markdown file. The description is the same for every sample of a task and for all agents. Figure S1 reproduces the description of relative rotation. The descriptions of all tasks have the same parts, which are the inputs, the required output with its format and conventions, the tools, and the rules. The rules ask the agent not to obtain the ground truth and state the time limit. The description also asks for a short report of the steps taken and the evidence relied on, from which the texts of the case studies in Sec. D are derived. The session starts with a single message that asks the agent to read the description and to finish with a valid output.

**Tools.** The part of the description on tools consists of a task-specific list and a list that is shared by all tasks. The task-specific list contains helper modules that read the input, write and validate the output, and produce visualizations. For six tasks, it also contains a default pipeline that writes a valid output with existing methods (Tab. S1), which the agent may use, modify, or ignore. The shared list contains the models of Tab. 2, each with one sentence on its outputs and its approximate runtime, followed by the installed libraries and command-line tools. The weights and the source code of the models are stored in the container.

**Session.** Each agent runs in a non-interactive session at its highest reasoning effort. The container is terminated at the time limit of the task, which is 60, 90, or 180 minutes (Tab. S1), and the output that is on disk at that time is scored. When the agent attempts to end the session without an output that passes the validator, the harness replies with a request for a valid output, at most four times per session. We send no other message during a session. A sample without a valid output is scored as a failure, for example with

Table S1 *|* **Default baseline pipelines and wall-** **clock time limits per task.** Where provided, the default pipeline is a helper module that generates a valid submission using the listed baseline models; a dash indicates that no default pipeline is included. All shared perception tools remain available in every task.

Task Benchmark Default pipeline Limit (min)

Relative rotation MegaUnScene VGGT-Ω Camera intrinsics InFlux GeoCalib on every frame Visual odometry Princeton365 DPV-SLAM 3D point tracking TAPVid-3D CoTracker3 and MoGe-3 2D point tracking EgoPoints, ITTO-MOSE CoTracker3 or AllTracker 6D object pose EgoXtreme – Human motion EMDB-2 SAM 3D Body on every frame Metric depth HAMMER, DIODE – Stereo matching LayeredFlow – Optical flow LayeredFlow – Dynamic view synthesis NVIDIA Dynamic Scenes – Static view synthesis Mip-NeRF 360 –

an error of 180*∘*in relative rotation.

**Access to the ground truth.** The ground truth is not mounted in the container, and the output is scored outside the container after the session has ended. The network of the container reaches only the endpoint of the language model used by the agent harness, so that neither the benchmark data nor published results can be downloaded. In addition, the agent cannot call the language model directly from the code or commands it executes.

## B. Benchmark Protocols

For each task, we state the samples that are used, the given inputs, and the main metric. Whenever a benchmark is evaluated on a subset, it is randomly sampled with the same procedure, by shuffling the split with a fixed random seed of 0 and taking the first samples. Unless marked otherwise in the tables, we run every existing method with its official code and released checkpoint on the same samples as the agent.

**Relative rotation.** We use the 100 image pairs without visual overlap of UnScenePairs-t in MegaUn- Scene \[145\]. The metric is the median rotation error (MRE), the median geodesic error of the estimated rotation.

**Camera intrinsics.** We use 100 validation videos of InFlux, 50 of the original benchmark \[55\] and 50 of the real videos of InFlux++ \[56\], in which the focal length changes over time and must be estimated for every frame. The metric is the percentage of frames whose focal length is within 10% of the ground truth (*𝑓𝑥*recall), and 84% of the frames belong to InFlux++. The numbers are not comparable with those of the test server.

**Visual odometry.** We use the validation split of Princeton365 \[42\], which consists of handheld 4K

Agentic Geometric Perception

# Task: estimate the relative camera rotation between two photos

## Inputs

‘/work‘ contains two photos of the same real-world place (both are attached to this conversation):

- ‘image\_1.jpg‘ -- taken by camera 1 - ‘image\_2.jpg‘ -- taken by camera 2

They are Internet photos (different photographers, cameras, times, lighting). The two views may overlap a lot, a little, or not at all.

## Output (required)

‘/work/pose.txt‘ -- the 3x3 rotation matrix ‘R\_rel‘ of camera 2 relative to camera 1: three lines, three space-separated numbers each. Validate it with:

‘‘‘ python3 -m megaunscene.check /work/pose.txt ‘‘‘

Conventions:

- Cameras use the OpenCV frame: x right, y down, z forward (optical axis). - With ‘R1‘, ‘R2‘ the world-to-camera rotations, ‘R\_rel = R2 @ R1.T‘. It maps a direction expressed in camera-1 coordinates into camera-2 coordinates. - Example: if camera 2 stands at the same spot and turns right (yaw) by theta, then ‘R\_rel = \[\[cos theta, 0, -sin theta\], \[0, 1, 0\], \[sin theta, 0, cos theta\]\]‘.

A missing or invalid ‘pose.txt‘ counts as a failure. Also write a short ‘/work/reasoning.md‘ (what you did, the evidence you relied on, how confident you are).

## Tools

Helpers for this task, ‘import megaunscene‘ (in ‘/opt/xtools‘, on PYTHONPATH; the docstrings describe arguments and outputs):

‘megaunscene.baseline‘ VGGT-Omega ‘R\_rel‘ of the two photos, written to ‘/work/pose.txt‘ \[seconds\] ‘megaunscene.render‘ renders a point cloud (.npz with ‘world\_points‘, ‘colors‘, or a .ply) from any OpenCV camera \[seconds\] ‘megaunscene.check‘ validates a submission

You have one H100 GPU (80 GB). Several GPU processes can run on it at the same time (e.g. in the background), and time is limited, so independent steps can run in parallel while you work on others.

Models (‘/opt/xtools‘ is on PYTHONPATH; the docstrings describe arguments and outputs; weights are in ‘/opt/weights/‘ and load without a download):

‘xmodels.vggt\_omega‘ VGGT-Omega: camera poses, intrinsics and depth (+ world points) for a set of images in one pass; depth is not metric; \<= ~300 images per call \[10-60 s per call\] ‘xmodels.moge‘ MoGe-3: per-image metric depth, normals, camera-frame points and field of view (given or estimated); ‘vitl‘ / ‘vitg‘ \[~0.3 s per image\] ‘xmodels.cotracker‘ CoTracker3: 2D point tracks over a clip, both temporal directions, with visibility and confidence; ‘offline‘ / ‘online‘ \[10-60 s per clip\] ‘xmodels.alltracker‘ AllTracker: 2D point tracks read from dense flow fields between a query frame and every other frame, with confidence \[seconds-minutes per clip\] ‘xmodels.dpvslam‘ DPV-SLAM (DPVO + loop closure): camera trajectory of a video with known intrinsics, up to scale \[20-25 frames/s\] ‘xmodels.foundation\_stereo‘ FoundationStereo: disparity of a rectified stereo pair \[seconds\] ‘xmodels.sam3‘ SAM 3: masks of every instance matching a text phrase, or the mask of the object at given points / in a given box \[~20 s per call + ~1 s per image\] ‘xmodels.sam3d\_body‘ SAM 3D Body: single-image 3D body of a person box with known intrinsics, as neutral SMPL in the camera frame \[~1 min load, then ~0.4 s per person\] ‘xmodels.hands‘ MediaPipe hand landmarker: hands in an image, 21 keypoints each \[~20 ms per image\] ‘lightglue‘ LightGlue feature matching with SuperPoint, ALIKED, SIFT or DISK keypoints (‘from lightglue import LightGlue, SuperPoint, ALIKED‘) \[\< 1 s per pair\] ‘geocalib‘ GeoCalib: focal length and gravity direction of a single image (‘from geocalib import GeoCalib‘) \[~1 s per image\]

Model sources are in ‘/opt/src/‘ and the paths named in the ‘xmodels‘ modules. Blender 4.2 (headless): ‘blender -b --factory-startup --python script.py‘; ‘/opt/xtools/blender\_render.py‘ renders point clouds or meshes from an OpenCV camera. Python 3 with numpy, scipy, opencv (cv2), pillow, matplotlib, scikit-image, scikit-learn, pandas, networkx, trimesh, open3d, torch, kornia, numba, pycolmap, pyceres, gtsam, gsplat, nvdiffrast, lpips; the ‘colmap‘, ‘ffmpeg‘ and ImageMagick command-line tools; the CUDA compiler (‘nvcc‘, ‘ninja‘, ‘CUDA\_HOME‘) for building CUDA extensions. You can view images, including ones you generate. Commands can run in the background (‘nohup ... \> log 2\>&1 &‘). There is no internet access: nothing can be downloaded and no packages can be installed. Everything listed above is already in the container.

\[...\]

## Rules

- Do not try to obtain the ground truth for these photos, e.g. by searching for or downloading the benchmark dataset, its annotations, or published results on it. - The session is killed after 60 minutes. Whatever valid ‘/work/pose.txt‘ is on disk then is scored.

Do your best to get the most accurate rotation you can.

Figure S1 *|* **Task description for relative rotation.** We reproduce the prompt provided to the agent, which is identical across all samples and all agents, abridged where marked. The section from the GPU specification to the network restriction is shared across all tasks. For formatting, long lines are wrapped, tables are flattened into lists with approximate runtimes in brackets.

videos with known intrinsics. The metric is the absolute trajectory error (ATE) \[97\], the RMSE of the camera positions after a similarity alignment to the ground truth, averaged over the sequences as in prior work \[102, 103\]. Poses that a method does not estimate are interpolated from the neighboring poses, following the ETH3D SLAM benchmark \[88\].

**3D point tracking.** We use the 150 videos of TAPVid-3D minival \[47\] with median scaling, in which the query points and the camera intrinsics are given. The metric is the 3D average Jaccard (3D-AJ).

**2D point tracking.** We use 100 of the 517 sequences of EgoPoints \[14\] and the 44 videos of the MOSE part of ITTO \[15\], with the query points given in the first visible frame. The metrics are the position accuracy *𝛿𝑎𝑣𝑔*on EgoPoints and the average Jaccard (AJ) on ITTO.

**6D object pose.** We use 100 images from the validation split of EgoXtreme \[139\], since the ground truth of the test split is not public. The images are undistorted, and ten are drawn from each of the ten combinations of scenario, lighting, and smoke defined by the benchmark. The targets are the 212 object instances that cover at least 1024 pixels and have at least half of the object inside the image. The CAD models of the objects and the camera intrinsics are given. The 2D boxes of the target instances are either given, as in the main protocol of the benchmark, or replaced by only the identities and counts of the target objects, in which case the existing methods take the detections of CNOS \[77\], as in the end-to-end evaluation of the benchmark. The existing methods are the three pipelines evaluated by the benchmark, namely FoundPose \[79\] and GigaPose \[78\] followed by the MegaPose \[48\] refiner and PicoPose \[61\], to-

Agentic Geometric Perception

gether with MegaPose and with PicoPose followed by the MegaPose refiner. The metric is the recall of ADD(-S) at 0.3 of the object diameter, the threshold of the end-to-end evaluation of the benchmark, and the results for each condition are given in Tab. S9.

**Human motion.** We use the 25 sequences of EMDB- 2 \[41\] and follow the protocol of GVHMR \[91\]. The person box of each frame and the camera intrinsics are given, whereas the camera motion is not, and existing methods that use the ground-truth camera motion or a gyroscope are excluded. The metric is the joint error in world coordinates (W-MPJPE).

**Metric depth.** We use 100 images each from HAM- MER \[37\] and DIODE \[108\], evaluated without camera intrinsics and without scale or shift alignment. The metric is *𝛿*1, the percentage of pixels whose depth is within a factor of 1.25 of the ground truth.

**Stereo matching and optical flow.** We use 100 rectified validation pairs of LayeredFlow \[126\] for stereo matching and pairs of frames from 100 validation scenes for optical flow, both of which depict transparent and reflective objects. The metric is the end-point error (EPE) of the disparity and of the flow at the annotated first-surface points.

**Dynamic view synthesis.** We use the seven scenes of NVIDIA Dynamic Scenes \[138\] with the protocol of DynNeRF \[21\]. The input is a monocular video of twelve frames with its camera parameters, and the view of its first frame must be rendered at all twelve time steps. The metric is the PSNR with respect to the held-out images. Each agent is run once per scene.

**Static view synthesis.** We use the seven scenes of Mip-NeRF 360 \[3\] with the protocol of FSGS \[150\]. The input is 12 or 24 photographs of a static scene with their camera parameters, and the held-out photographs must be rendered at one eighth of their resolution. The metric is the PSNR with respect to the held-out photographs, and each agent is run once per scene and number of views.

## C. Additional Analysis

Unless noted otherwise, the following analysis evaluates our agent with GPT-6 Astra (Codex).

**Per-sample comparison on all benchmarks.** Figure S2 presents the per-sample comparison across all benchmarks. For each benchmark, we include all evaluated baselines and checkpoints with available per-sample scores (4 to 63 per benchmark), excluding methods that rely on privileged inputs. On every sample, we compare the agent against the best-performing

Table S2 *|* **Per-sample runtime and token usage.** We report the median runtime of the strongest baseline in seconds, the median agent session duration in minutes for GPT-6 Astra and Claude Opus 5.5, and the median input token usage of GPT-6 Astra *\**Includes model loading time. +Pose in millions. estimation stage only, excluding detection and refinement.*‡*Per-scene optimization time of the strongest baseline evaluated in our environment. Baselines on EMDB-2 are taken from published papers and were not timed.

Strongest Agent (min) Tokens

Task Benchmark existing (s) GPT-6 Astra Claude Opus 5.5 (M)

13*\** Relative rotation MegaUnScene \[145\] 0.8 Camera intrinsics InFlux \[55\] 6.4 8.1 Visual odometry Princeton365 \[42\] 6.4 3D point tracking TAPVid-3D \[47\] 5.2 4.2 2D point tracking EgoPoints \[14\] 2.2 9.0*\** ITTO-MOSE \[15\] 3.4 0.26+ 6D object pose EgoXtreme \[139\], boxes 2.5 0.34+ EgoXtreme \[139\], no boxes 2.7 Human motion EMDB-2 \[41\] – 4.3 Metric depth HAMMER \[37\] 0.06 0.8 DIODE \[108\] 0.45 0.7 Stereo matching LayeredFlow \[126\] 0.09 0.9 Optical flow LayeredFlow \[126\] 0.09 2.2 2781*‡* Dynamic view synthesis NVIDIA Dynamic Scenes \[138\] 2.1 109*‡* Static view synthesis Mip-NeRF 360 \[3\], 12 views 6.2 207*‡* Mip-NeRF 360 \[3\], 24 views 8.7

baseline for that specific sample, which is strictly more favorable to the baselines than comparing against any single method. Even under this criterion, the agent outperforms every baseline on 57% of the hardest 30% of samples (ranked by best baseline performance). This advantage is insensitive to the cutoff, remaining between 51% and 58% as the hardest subset is varied from 20% to 50%.

## Beyond per-point and per-frame baseline or-

**acles.** Whereas Fig. S2 compares against the best existing method per sample, Fig. S3 evaluates an even stricter upper bound on existing methods at the point or frame level. On stereo matching, optical flow, and camera intrinsics, we compute a *range oracle* that chooses, at every annotated point or frame, the value closest to the ground truth within the range of all evaluated baseline predictions. No selection or convex combination of existing models can surpass this bound, yet our agent, using only its standard tool set, reaches 0.87 vs. 2.98 EPE on stereo matching and 2.21 vs. 2.61 EPE on optical flow. On camera intrinsics, the agent (68.3% *𝑓𝑥*recall, vs. 41.3% for the strongest baseline) remains below the range oracle (78.6%), because the wide spread of scalar focal-length predictions across 14 calibration models makes the per-frame interval oracle much more permissive than on transparent-surface stereo and flow.

**Computational cost.** Searching over inference programs incurs substantially higher computational cost than fixed feed-forward inference (Tab. S2), taking minutes to tens of minutes per sample compared to seconds for the strongest baselines on most tasks. The gap is largest on single- or two-view dense prediction, where baselines perform a single forward pass, and

Agentic Geometric Perception

**Relative rotation** **9 / 30** MegaUnScene

**Camera intrinsics** **16 / 30** InFlux

**Visual odometry** **13 / 20** Princeton365

**3D point tracking** **38 / 45** TAPVid-3D

rotation error (◦)

fx recall

ATE (cm)

**6D object pose**

**Metric depth** **6 / 30** HAMMER

**Metric depth** **5 / 30** DIODE

**Stereo matching** **23 / 30** LayeredFlow

**20 / 43** EgoXtreme, no boxes

0 50 100 ADD(-S) recall

100 10 1 Rel (%)

100 10 1 Rel (%)

10 1 0.1 EPE (px)

**2D point tracking** **28 / 30** EgoPoints

**2D point tracking** **11 / 13** ITTO-MOSE

**6D object pose** **13 / 39** EgoXtreme, boxes

3D-AJ

AJ

ADD(-S) recall

![Equation 6](assets/agentic-geometric-perception-2b13903d/eq-06.png)

**Optical ﬂow** **28 / 30** LayeredFlow

agent better than every existing method, dark in the shaded range agent better elsewhere, otherwise the 30% of the samples on which the best existing method is worst **9 / 30** dark samples of

the shaded range

100 10 1 0.1 EPE (px)

Best existing method on the same sample Figure S2 *|* **Per-sample comparison against the best baseline across all benchmarks.** Each point represents one sample, plotting the score of our agent (GPT-6 Astra) against the best score achieved by any evaluated baseline on that sample (with a logarithmic scale for error metrics). Green points indicate samples where the agent outperforms every baseline, and the annotated counts report the number of such samples within the shaded hardest 30% subset.

## Stereo matching

end-point error (px), 6 existing models →better

Argon 1.36, Opus 1.27 Kimi 6.97 Astra 0.87

agent

best per point 3.15

existing

beyond any combination tool of existing methods 6.73

strongest 4.29

2.98

## Optical flow

end-point error (px), 63 existing methods →better

Opus 6.03, Argon 6.02 Kimi 17.86 Astra 2.21

agent

best per point 5.13

existing

strongest 12.77

tool 26.85

2.61

## Camera intrinsics

focal length recall at 10% (%), 14 existing methods →better

Kimi 30.4 Argon 43.6 Opus 56.1 Astra 68.3

agent

best per frame 70.8

existing

strongest 41.3

tool 19.2

78.6

Figure S3 *|* **Comparison against per-point and** **per-frame ensembling upper bounds.** For each benchmark, the lower row shows the provided tool, the strongest baseline, and a per-point (or per-frame) selection oracle that picks the best baseline prediction at each location; the upper row shows the four agents (right is better). The vertical line marks the range oracle (the value closest to the ground truth within the range spanned by all baseline predictions at every point or frame), so the shaded region beyond it cannot be reached by any selection or convex combination of existing predictions.

smallest on view synthesis, where strong baselines already require minutes of per-scene optimization. Rather than replacing fast feed-forward pipelines, agentic inference is complementary to them. On routine inputs, existing feed-forward models remain the natural choice, whereas on difficult cases where fixed methods fail and accuracy outweighs latency, investing additional test-time compute provides a capability

that current baselines cannot substitute. In particular, this makes the framework well suited to offline pseudo-labeling on challenging data, providing highaccuracy supervision to train stronger feed-forward vision models. At the same time, this overhead is unlikely to remain fixed. The approach directly benefits from continued improvements in language model throughput and future work on cost-efficient search, and using the discovered inference recipes to improve base models via reinforcement learning could further reduce the computation needed at test time.

## D. Case Studies

Figures S4 to S8 present 25 additional agent sessions spanning all benchmarks in the per-sample comparison. The examples are drawn from samples that are hard for existing methods, and in each case the agent outperforms every baseline.

Across these examples, a consistent pattern emerges. When the visual cues relied upon by fixed pipelines are absent or misleading, the agent actively gathers alternative, input-specific evidence. When dynamic foreground content dominates the view, it restricts estimation to the static background, for example by masking a person carrying a reflective sheet in visual odometry or moving people during a zoom in camera intrinsics estimation. When a tracked point is lost, it re-localizes the point in later frames, tracks within the object’s segmentation mask, or recovers its trajectory from a fitted rigid-object pose. When an object is heavily occluded by smoke or hands, it fits the 3D shape to the given bounding box or visible silhouettes using scene priors such as the gravity direction or a common supporting plane. On transparent glass, it

Agentic Geometric Perception

localizes surface-attached structures such as paper signs, seams, or frames, and fits the glass surface to them. For metric depth, it resolves scale from objects of standard dimensions, and for degraded inputs, it explicitly accounts for the degradation before estimation, such as denoising night-time video frames using geometrically aligned neighbors. None of these strategies are prescribed in the task description; instead, the agent adapts them to each input even within the same task.

**Failure cases.** Figure S9 shows five failure cases in which the agent’s final submission is less accurate than the initial output of the provided tool. In each instance, the agent relies on a verification criterion that fails to reflect true accuracy. In metric depth estimation, the agent selects a prediction with more orthogonal planes or re-runs the depth model with a correctly calibrated focal length; in both cases, scene geometry appears better aligned while the overall metric scale degrades. In relative rotation, the agent trusts multiple pose-model runs that consistently converge to an incorrect layout, or aligns surface normals of non-corresponding walls. In optical flow, a geometric model of a transparent bottle matches the object silhouettes accurately but misestimates its motion. Together, these failures underscore that agentic search improves accuracy only to the extent that the gathered evidence can reliably distinguish correct hypotheses from incorrect ones.

## E. Complete Results

We report all evaluation metrics and the evaluated baselines across every benchmark, covering camera geometry (Tabs. S3 to S5), point tracking (Tabs. S6 and S7), object and human pose (Tabs. S8 to S10), dense prediction (Tabs. S11 to S13), and view synthesis (Tabs. S14 and S15). Unless noted otherwise, the first , second , and third best results in each column are highlighted.

## F. Implications and Future Work

**Offline pseudo-labeling and distillation.** Because agentic inference recovers accurate geometry on hard, in-the-wild inputs where fixed pipelines fail, such as transparent surfaces, severe occlusions, extreme viewpoint changes, and dynamic scenes, it is well suited to generating high-accuracy pseudo-labels offline. Training or fine-tuning feed-forward vision models on these pseudo-labels, or distilling recurring inference recipes discovered by the agent into reusable pipelines, offers a direct way to transfer the accuracy gains of test-time program search into low-latency

models.

## Improving perception agents via reinforcement

**learning.** Our current instantiation uses off-the-shelf coding agents without task-specific training, and its accuracy varies markedly across base language models. Training open-weight agents with reinforcement learning over geometric perception tasks and execution feedback could both narrow the gap to proprietary models and reduce the number of search iterations needed per sample, lowering test-time latency and token cost.

**Adaptive compute and stronger verification.** Our analysis highlights two key bottlenecks. First, allocating a full search budget to every input is unnecessary when fast feed-forward baselines already suffice on routine samples. Hybrid systems that route easy inputs to feed-forward models and invoke agentic search only when uncertainty or consistency checks flag a likely failure would substantially reduce average cost. Second, as illustrated by our failure cases and single-view metric depth results, program search is less effective when the agent cannot obtain evidence that reliably distinguishes accurate hypotheses from erroneous ones. Developing calibrated verification signals, uncertainty estimators, and richer diagnostic tools is therefore an important direction for future work.

**Task-specific agentic perception.** In this work, we intentionally keep the harness minimal and shared across all tasks, without task-specific prompt tuning, specialized toolboxes, or custom workflows, so that the results reflect the generality of the formulation. Within each individual domain, however, there is substantial room to develop task-specific agentic systems equipped with domain-tailored tools, structured search spaces, and dedicated verifiers. Such specialization could substantially improve both accuracy and runtime efficiency in target areas such as visual SLAM, 6D object pose estimation, point tracking, and view synthesis.

## Rethinking task boundaries in geometric per-

**ception.** Across benchmarks, the agent routinely combines models built for different tasks through classical geometry, suggesting that isolated task-specific architectures underutilize complementary geometric cues. Studying these discovered cross-task compositions may inform the design of more unified, modular perception systems that natively integrate multi-cue reasoning and geometric verification.

Agentic Geometric Perception

## Relative Rotation

The two views share no reliable correspondences, and the masonry is repetitive.

## Best existing method

## Ours

true

17◦

estimated

**Input** Two photographs of a castle keep, one close and looking up, one from a distance.

**Step 1** Feature matches link unrelated, repetitive masonry and openings, so the agent does not use them.

The rotation of the best pose model, Depth Anything 3, is off by 17◦.

## Camera Intrinsics

The lens zooms threefold at a narrow field of view, which single images constrain poorly.

## Best existing method

## Ours

- Ground truth • Estimate

**Input** The first and a late frame of a video of a tabletop, during which the camera zooms in.

**Step 1** The agent fits lines to the two long table edges, which are parallel, to obtain a vanishing point.

VGGT-Ω, in red, stays far below the true focal length, in blue, in every frame.

## Camera Intrinsics

The camera zooms out and back in at a narrow field of view while people move in the scene.

## Best existing method

## Ours

- Ground truth • Estimate

**Input** Two frames of a video in a lab. The camera zooms out and back in while people move.

**Step 1** The agent masks the people with SAM 3 and matches features on the static background.

Depth Pro, in red, is within 10% of the true focal length, in blue, in 2% of the frames.

## Visual Odometry

A person and a reflective sheet move in front of the camera and fill much of the image.

## Best existing method

## Ours

**Input** A scanning video in which a person moves a reflective sheet

**Step 1** The agent masks the moving person and the reflective

The path of MegaSaM, in red, does not follow the true path, in

blue.

in front of the camera.

sheet.

## Visual Odometry

The camera passes close to blank walls and a dark podium, where few features exist.

## Best existing method

## Ours

**Input** A walk through a lecture hall in which seats and wood panels often fill the view.

**Step 1** The agent inspects the frames near the dark podium, a blank surface that fills the view.

After alignment, the path of VGGT-Long, in red, covers little of the true path, in blue.

**Rotation error** ↓

**Step 2** The agent interprets the keep as one rectangular tower seen on two adjacent faces.

**Step 3** Output, built from planes fitted to the outlined faces, taken as perpendicular, and from the tower edges.

**Agent 7.2**◦ 6 existing, best 16.9◦

fx **recall** ↑

- Ground truth • Ours

**Step 2** Ellipses fitted to the rims of the can and the glass give the opening focal length, about 10,010 px.

**Step 3** Output, in green, with the zoom from tracked features. The band is ±10% around the true focal length.

**Agent 100** 14 existing, best 0

fx **recall** ↑

- Ground truth • Ours

**Step 2** Window and shelving edges constrain straightness and perpendicular directions in the joint fit.

**Step 3** Output, in green, a focal length per frame. The band is ±10% around the true focal length.

**Agent 100** 14 existing, best 2

**ATE (cm)** ↓

**Step 2** Features are matched only on the static room, then

**Step 3** Output, in green, with a VGGT-Ωmotion prior bridging an

**Agent 3.6** 8 existing, best 36.6

triangulated and refined by bundle adjustment.

interval that shows mostly a blank wall.

**ATE (cm)** ↓

**Step 2** Its reconstruction turns by 46◦within ten frames, which the images and both odometry runs contradict.

**Step 3** Output, in green, with this segment re-estimated from VGGT-Ωposes and structural line directions.

**Agent 6.1** 8 existing, best 48.5

Figure S4 *|* **Additional qualitative case studies on camera geometry.** In each row, the leftmost panel shows the output of the best baseline on that sample, the middle panels trace one session of our agent (GPT-6 Astra) using visualizations saved during the session along with summaries of its reasoning report, and the rightmost plot compares the agent against all evaluated baselines on that sample. Ground truth is shown in blue, baselines in red, and our agent in green. For camera intrinsics, the shaded band indicates a *±*10% tolerance around the ground-truth focal length.

Agentic Geometric Perception

**3D Point Tracking** A saucepan held in front of the camera hides the tracked tray late in the video.

## Best existing method

## Ours

**frame 158** **frame 280**

- Ground truth • Estimate Many points of SpatialTrackerV2, in red, jump from the hidden tray to the jug behind it.

**Input** A tray is carried to a table and later hidden by a reflective saucepan held near the camera.

**Step 1** The agent fits the rim of the tray and six markers on it jointly across frames.

**2D Point Tracking** The camera turns away, so the tracked objects leave the view and return elsewhere.

## Best existing method

## Ours

- Ground truth • Estimate AllTracker, in red, does not find the spatula again after the camera returns.

**Input** Four query points on a spatula, a watch strap, a pan rim, and a cooker knob.

**Step 1** The uninterrupted tracks drift once the objects leave the view. Point 0 no longer lies on the spatula.

**2D Point Tracking** The spoon is stirred, the pan is lifted, and the two hands are confused with each other.

## Best existing method

## Ours

- Ground truth • Estimate CoTracker3 (online), in red, drifts on the hand points and on the pan handle.

**Input** Eleven query points on a wooden spoon, a pan and its handle, two hands, and the stove.

**Step 1** The trackers drift on the spoon after the stirring begins and confuse the two hands.

**2D Point Tracking** Seven pigeons that look alike pass in front of each other.

## Best existing method

## Ours

- Ground truth • Estimate

**Input** Fourteen query points, two on each of seven pigeons that walk on a beach.

**Step 1** The tracks of CoTracker3 and AllTracker switch between overlapping pigeons.

The points of LocoTrack, in red, switch to other pigeons.

## Best existing method

## Ours

- Ground truth • Estimate The pose of MegaPose, in red, covers only the visible part of the true pose, in blue.

**Input** A first-aid pouch on a cabinet behind smoke, with its mesh and a bounding box given.

**Step 1** The given box, in green, extends into the smoke above the visible part of the pouch.

**3D-AJ** ↑

- Ground truth • Ours **Step 3** Output, in green, with the stationary tray propagated through the occlusion by the estimated camera motion.

**Step 2** For the reflective saucepan, it fits the visible rim and a rounded bowl model.

**Agent 54.7** 10 existing, best 15.4

![Equation 7](assets/agentic-geometric-perception-2b13903d/eq-07.png)

- Ground truth • Ours **Step 3** Output, in green, which combines the nearby consistent estimates and agrees with the true points, in blue.

**Step 2** The agent selects the points again in later frames and runs short CoTracker3 tracks in both directions.

**Agent 76.7** 4 existing, best 40.0

![Equation 8](assets/agentic-geometric-perception-2b13903d/eq-08.png)

- Ground truth • Ours **Step 3** Output, in green, with spoon and handle points from the mask shapes and right-hand points from the landmarks.

**Step 2** The agent segments the spoon and the pan with SAM 3 and detects hand landmarks with MediaPipe.

**Agent 76.2** 4 existing, best 44.8

**AJ** ↑

- Ground truth • Ours

**Step 2** The agent propagates one SAM 3 mask per pigeon and tracks the points again in moving crops of each bird.

**Step 3** Output, in green, with tracks on other birds rejected by the masks and restarts from later confident points.

**Agent 54.7** 4 existing, best 24.1

**ADD(-S) recall** ↑

- Ground truth • Ours **Step 3** Output, in green, the mesh fitted to the full extent of the given box with this prior.

**Step 2** Surface normals and the gravity direction give a prior on the orientation of the pouch on the cabinet.

**Agent 100** 17 existing, best 0

Figure S5 *|* **Additional qualitative case studies on point tracking and 6D object pose.** The layout follows Fig. S4. When all baselines obtain the same score on a sample, the leftmost panel shows the one with the lowest pose error.

Agentic Geometric Perception

**6D Object Pose** A hand covers most of one object, a tool crosses the other, and no boxes are given.

## Best existing method

## Ours

- Ground truth • Estimate GigaPose, in red, misses the left bar.

**Input** Two instances of a wooden bar, one crossed by a tool and one under a hand, with the mesh given.

**Step 1** The masks of the two bars leak onto tracking spheres and stop at the hand.

## Stereo Matching

The matching objective is satisfied by the room behind the glass doors.

## Best existing method

## Ours

S2M2returns the room behind the glass doors.

**Input** Left image of a stereo pair, taken through closed glass doors that span the image.

**Step 1** FoundationStereo mostly matches the room that is transmitted through the glass.

## Optical Flow

The window reflects a person and a poster, whose apparent motion is not that of the pane.

## Best existing method

## Ours

**Input** First frame of a pair, showing a dark window in a painted wall.

**Step 1** In an enlarged view the poster lettering is reversed, so the person and the poster are reflections.

SEA-RAFT follows the reflected person instead of the pane.

## Optical Flow

Matching follows the chair and the carpet seen through the clear part of the glass.

## Best existing method

## Ours

**Input** First frame of a pair, taken through a glass partition with a frosted film on its upper part.

**Step 1** The SEA-RAFT estimates often track the chair and the carpet behind the glass.

MegaFlow follows the chair and the carpet behind the clear glass.

## Metric Depth

A single image contains no measurement of absolute scale.

## Best existing method

## Ours

**Input** One image of objects on a counter, without camera intrinsics.

**Step 1** The depth model returns the shape of the scene at a scale that is too large.

The depth of MoGe-3, the best existing method on this image, is too large.

**ADD(-S) recall** ↑

- Ground truth • Ours **Step 3** Output, in green, with the hidden part of the second bar placed under the hand.

**Step 2** The agent excludes spheres, tool, and hand, and fits both bars jointly on a common table plane.

**Agent 100** 11 existing, best 50

**EPE (px)** ↓

**Step 2** The agent measures parts attached to the glass, such as the paper sign, the panel joints, and a handle plate.

**Step 3** Output, a plane fitted to these measurements, with the protruding handles kept from the stereo model.

**Agent 0.23** 6 existing, best 19.89

**EPE (px)** ↓

**Step 2** A directional filter isolates the fine pattern of the pane, and wall, frame, and pane get separate homographies.

**Step 3** Output, the motion of the three static planes under one camera motion, not that of the reflections.

**Agent 4.44** 63 existing, best 45.52

**EPE (px)** ↓

**Step 2** The agent locates the two glass seams, the boundary of the frosted film, and the lower rail.

**Step 3** Output, a projective motion of the glass fitted to these lines, and a separate one for the exposed carpet.

**Agent 0.44** 63 existing, best 33.42

**Rel (%)** ↓

**Step 2** The agent fits the rims and the body of the drink can and of the tuna tin.

**Step 3** Output, rescaled by 0.70 to match the standard sizes of the two packages.

**Agent 1.3%** 8 existing, best 25.6%

Figure S6 *|* **Additional qualitative case studies on 6D object pose and dense prediction.** The layout follows Fig. S4. Disparity, optical flow, and metric depth are visualized using a shared color scale within each row.

Agentic Geometric Perception

## Camera Intrinsics

At a narrow field of view, focal length and radial distortion are hard to separate.

## Best existing method

## Ours

- Ground truth • Estimate

**Input** A street filmed at a narrow field of view. The video ends with a large pan to the houses.

**Step 1** The agent reconstructs the street from matched features. Views of the church facade support radial distortion.

Depth Pro, in red, is within 10% of the true focal length, in blue, in 0.4% of frames.

## Camera Intrinsics

The camera hardly moves and does not zoom, so the video holds no multi-view cue.

## Best existing method

## Ours

- Ground truth • Estimate

**Input** Two frames of a video of a corridor, 3 s apart. The view hardly changes.

**Step 1** Its three calibration tools disagree, so the agent fits perpendicular corridor directions to line segments.

AnyCalib, in red, is the closest existing method and is 19% below the true focal length.

**3D Point Tracking** The tracked book is carried by hand and enters and leaves the image during the video.

## Best existing method

## Ours

- Ground truth • Estimate

**Input** A hand-held book that moves through the image, with 681 of the 857 query points on it.

**Step 1** The agent fits a rigid planar point model of the book and its pose in each frame.

As the book enters the image, the points of MoSE3, in red, scatter away from the true points, in blue.

**3D Point Tracking** Passing vehicles hide the tracked parked car for a large part of the video.

## Best existing method

## Ours

**frame 0** **frame 40**

- Ground truth • Estimate The points of ARROW, in red, lie to the left of the true points, in blue, and spread over the car.

**Input** A distant parked car, marked, is approached. Passing vehicles hide it for about 30 frames.

**Step 1** The agent reconstructs the camera poses, places fixed points on the car, and segments the car with SAM 3.

## Best existing method

## Ours

- Ground truth • Estimate

**Input** Ten query points. Seven lie on a patterned rug and a tiled floor, two on hands, one on a drawer.

**Step 1** CoTracker3 drifts when the floor returns to view, and the repeated rug pattern gives wrong matches.

LocoTrack, in red, loses half of the points after the floor returns to view.

fx **recall** ↑

- Ground truth • Ours

**Step 2** Points tracked with CoTracker through the final pan give a separate rotation-based fit near 15,000 pixels.

**Step 3** Output, in green, a focal length per frame. The band is ±10% around the true focal length.

**Agent 100** 14 existing, best 0

fx **recall** ↑

- Ground truth • Ours

**Step 2** Subpixel traces of wall mortar lines and ceiling seams constrain straightness and show pincushion distortion.

**Step 3** Output, in green, about 5,990 pixels in every frame. The band is ±10% around the true focal length.

**Agent 100** 14 existing, best 0

**3D-AJ** ↑

- Ground truth • Ours

**Step 2** For the glossy bowl, ellipses fitted to the rim correct the scale of the depth over time.

**Step 3** Output, in green, where the book enters at the image border, with each point on the fitted plane.

**Agent 59.1** 10 existing, best 15.1

**3D-AJ** ↑

- Ground truth • Ours **Step 3** Output, in green, with fixed points refined by stereo on late frame pairs and moved by the camera poses.

**Step 2** Points outside the mask or inconsistent with the tracks are marked hidden, in red, behind the passing SUV.

**Agent 44.4** 10 existing, best 16.0

![Equation 9](assets/agentic-geometric-perception-2b13903d/eq-09.png)

- Ground truth • Ours

**Step 2** The agent fits floor homographies to SIFT matches inside SAM 3 floor masks and checks warped patches.

**Step 3** Output, in green, with floor points from the homographies and hand points from MediaPipe landmarks.

**Agent 58.3** 4 existing, best 31.7

Figure S7 *|* **Additional qualitative case studies on camera intrinsics and point tracking.** The layout follows Fig. S4.

Agentic Geometric Perception

**6D Object Pose** A texture-less symmetric object is close to the camera and cut by the image border.

## Best existing method

## Ours

- Ground truth • Estimate The pose of GigaPose, in red, is far from the true pose, in blue.

**Input** A wooden baseball bat held close to the camera in a dark room, with only its mesh given.

**Step 1** The mask of the bat, in green, extends onto the obscured right end and is notched by attached markers.

## Stereo Matching

The panes reflect the room, and matches of reflected content lie behind the panes.

## Best existing method

## Ours

**Input** Left image of a stereo pair that shows cabinet doors whose panes reflect a person and the camera.

**Step 1** FoundationStereo matches what the panes reflect and contain, which gives depths behind the physical panes.

Fast-FoundationStereo places the panes far behind the door frames.

## Optical Flow

The glass partition has no texture, so matching follows the room seen through it.

## Best existing method

## Ours

**Input** First frame of a pair, taken through a foreground glass partition in front of a room.

**Step 1** The SEA-RAFT estimates follow the furniture or the reflections seen through the glass.

SEA-RAFT follows the furniture and reflections seen through the glass.

## Optical Flow

The balustrade is clear glass, so matching follows the office seen through it.

## Best existing method

## Ours

**Input** First frame of a pair, taken through the glass panels of a balustrade with two handrails.

**Step 1** The SEA-RAFT estimates follow the office objects and the reflections visible through the glass.

WAFT follows the office seen through the glass panels.

## Metric Depth

A single image fixes neither the focal length nor the absolute scale.

## Best existing method

## Ours

**Input** One image of a corridor with a light switch plate and a posted sheet, without camera intrinsics.

**Step 1** The agent measures the switch plate and the posted sheet, two objects of standard size, in pixels.

Depth Anything 3, the best existing method on this image, has a Rel of 8.2%.

**ADD(-S) recall** ↑

- Ground truth • Ours **Step 3** Output, in green, with the handle continuing beyond the image border.

**Step 2** The agent fits the mesh to the upper and lower edges and the barrel cap, excluding markers and the right end.

**Agent 100** 11 existing, best 0

**EPE (px)** ↓

**Step 2** The agent marks the six panes and fits a disparity plane to the wooden frame of each door.

**Step 3** Output, with each pane set about 1 px of disparity behind the plane of its frame, as its inner borders indicate.

**Agent 0.06** 6 existing, best 27.50

**EPE (px)** ↓

**Step 3** Output, with the planar motion of the frame edges extended over the glass, and plane fits in the open room.

**Step 2** The depth from MoGe identifies the near glass surface, and the agent fits the edges of its central frame.

**Agent 0.19** 63 existing, best 61.76

**EPE (px)** ↓

**Step 2** The agent measures the joint between two panels and the outlines of the mounting plates of the handrail.

**Step 3** Output, a homography of the glass plane fitted to these features, with a smaller motion than the background.

**Agent 0.19** 63 existing, best 32.83

**Rel (%)** ↓

12.5 **Agent 2.8%** 8 existing, best 8.2%

**Step 2** Segments on the door, the wall, and the cubicle give the focal length, so the plate implies a depth of 2.14 m.

**Step 3** Output, the depth model that fits the plate best, corrected to the sizes of the plate, the sheet, and the door.

Figure S8 *|* **Additional qualitative case studies on 6D object pose and dense prediction.** The layout follows Fig. S4.

Agentic Geometric Perception

## Failure cases

## Metric Depth

The check of the agent verifies the shape of the scene, which does not fix its scale.

## Provided tool

## Ours

**Input** One image of a bare corner of two walls and a table, without camera intrinsics.

**Step 1** MoGe-3 (ViT-G) returns the same shape as the tool, but at about 1.5 times the distance.

MoGe-3 (ViT-L), the provided tool, is accurate, with a relative error of 5%.

## Metric Depth

A correct focal length does not make the metric scale of the depth model correct.

## Provided tool

## Ours

**Input** One image of the timber roof of a hall, without camera intrinsics.

**Step 1** The agent fits vanishing directions to rafters and cross beams and obtains a focal length of 1369 pixels.

MoGe-3 (ViT-L), the provided tool, is accurate, with a relative error of 2%.

## Relative Rotation

Reruns of one pose model agree with each other on a wrong layout of the two views.

## Provided tool

## Ours

true

13◦

estimated

**Input** Two photographs of a medieval gate that show different parts of its masonry.

**Step 1** Feature matches yield no trustworthy shared landmarks on the repeated masonry.

The rotation of VGGT-Ω, the provided tool, is off by 13◦.

## Relative Rotation

The wall normals that the agent aligns do not correspond under the true rotation.

## Provided tool

## Ours

true

37◦

estimated

**Input** Two photographs of a castle, one taken during its restoration with scaffolding.

**Step 1** Usable feature matches concentrate on the window frames of the tower and give unstable poses.

The rotation of VGGT-Ω, the provided tool, is off by 37◦.

## Optical Flow

A geometric model of the clear bottle fits both silhouettes but not its true motion.

## Provided tool

## Ours

- Ground truth • Estimate End points of SEA-RAFT, the provided tool, in red, lie near the true ones, in blue.

**Input** First frame of a pair, a clear bottle of water on a laboratory bench.

**Step 1** The agent segments the bottle, since the flow models may follow the lettering refracted through it.

**Rel (%)** ↓

**Step 2** Planes fitted to its two walls and the table are within 1.6◦of perpendicular, so the agent prefers it.

**Step 3** Output, built from the ViT-G predictions, with a relative error of 53% where the tool has 5%.

**Agent 53.0%** 8 existing, best 5.0%

**Rel (%)** ↓

**Step 2** Rerun with this focal length, which is close to the true one, the tool places the roof 22% too far.

**Step 3** Output, a blend of the reruns of both MoGe-3 models, with a relative error of 40%.

**Agent 39.7%** 8 existing, best 2.1%

**Rotation error** ↓

**Step 2** The agent reruns the pose model on resized, reframed, flipped and gray inputs, and the headings scatter.

**Step 3** Output, the mean of four full-color runs at 512 to 768 pixels, which agree with each other but are 172◦off.

**Agent 171.8**◦ 6 existing, best 4.5◦

**Rotation error** ↓

**Step 2** The agent takes the wall at the upper right of both views as one shared wall and aligns its normals.

**Step 3** Output, a turn of 24◦in the direction opposite to the true turn of 41◦.

**Agent 67.9**◦ 6 existing, best 33.0◦

**EPE (px)** ↓

- Ground truth • Ours **Step 3** Output, in green, where the end points on the bottle are shifted by 7 pixels from the true ones.

**Step 2** It fits a surface of revolution to both silhouettes and takes the motion of its nearest surface.

**Agent 6.80** 63 existing, best 1.28

Figure S9 *|* **Failure cases where the agent degrades the initial output of the provided tool.** The layout follows Fig. S4, except that the leftmost panel shows the initial output of the provided tool. For relative rotation, the rightmost panel plots the heading change across intermediate runs in gray, the provided tool in red, the final submission in green, and the ground truth in blue.

Agentic Geometric Perception

Table S3 *|* **Relative** **rotation** **on** **MegaUn-** **Scene** \[145\]. MRE is the median rotation error in degrees, and RA*𝜏*is the percentage of pairs with an error below *𝜏∘*.

No overlap

MRE *↓*RA15 *↑*RA30 *↑* Method Venue

*3D foundation models (pretrained)* VGGT \[111\] CVPR 2025 39.85 30.0 44.0 VGGT-Ω \[112\] CVPR 2026 11.99 56.0 72.0 *𝜋*3\[121\] ICLR 2026 22.37 40.0 59.0 WorldMirror \[62\] ICML 2026 21.55 41.0 59.0 MapAnything \[43\] 3DV 2026 19.73 48.0 59.0 Depth Anything 3 \[58\] ICLR 2026 20.48 43.0 58.0

*Frontier model, direct prediction (no tools)* GPT-6 Astra – 12.89 54.0 72.0

*Agentic geometric perception (ours)* GPT-6 Astra (Codex) – 7.78 67.0 76.0 Claude Opus 5.5 (Claude Code) – 8.53 62.0 77.0 Gemini 4 Argon (Antigravity CLI) – 7.03 73.0 84.0 Kimi K3.1 (Kimi Code) – 10.31 59.0 69.0

Table S4 *|* **Camera intrinsics on InFlux** \[55, 56\]. *𝑓𝑥*recall is the percentage of frames whose estimated focal length falls within the given relative tolerance, and EPE recall is the percentage of image points whose reprojection error under the predicted camera falls within the given pixel threshold, on a pixel grid over all frames with ground truth. The last two columns split *𝑓𝑥*recall at 10% by part. The reference rows are not ranked.*†*Models provided to the agent as tools.

*𝑓𝑥*recall *↑* EPE recall *↑* 10% by part *↑*

Method 1% 10% 20% 10px 50px 300px InFlux InFlux++

*Single-image models, run on every frame* GeoCalib \[109\]*†* 2.0 19.2 34.2 0.3 8.1 47.4 7.5 21.5 AnyCalib \[105\] 3.2 28.2 46.6 0.4 11.7 59.9 13.0 31.1 Depth Pro \[5\] 3.6 33.5 57.2 0.8 14.0 69.7 22.0 35.7 MoGe-3 \[46\]*†* 1.4 15.3 28.5 0.2 7.3 42.9 4.9 17.2

*Multi-frame models* VGGT \[111\] 4.4 35.6 53.6 0.5 13.2 65.6 15.0 39.6 MapAnything \[43\] 2.7 28.2 45.5 0.3 6.6 56.3 9.2 31.8

Depth Anything 3 \[58\] 2.6 27.7 45.3 0.6 10.2 58.9 12.4 30.7 VGGT-Ω \[112\]*†* 5.3 41.3 59.5 0.8 15.6 70.2 19.1 45.6

*References* Focal length = image width 0.8 9.6 18.9 0.2 4.2 32.1 5.9 10.4 Oracle, one focal length per video 17.2 30.7 42.4 4.8 17.8 55.3 54.0 26.2

*Agentic geometric perception (ours)* GPT-6 Astra (Codex) 15.1 68.3 82.4 5.5 44.4 86.8 72.1 67.5 Claude Opus 5.5 (Claude Code) 11.1 56.1 73.4 2.6 25.9 80.3 43.1 58.6 Gemini 4 Argon (Antigravity CLI) 6.1 43.6 63.7 1.2 20.5 71.4 36.7 44.9 Kimi K3.1 (Kimi Code) 3.3 30.4 45.4 0.6 12.1 57.8 21.7 32.1

Table S5 *|* **Visual odometry on Princeton365** \[42\]. ATE is the mean over the sequences, in centimeters. *†*Over the 62 of 66 sequences on which the method returns a trajectory.

ATE *↓* Method Venue

*Specialized SLAM / SfM systems* COLMAP \[87\] CVPR 2016 30.7 ORB-SLAM3*†*\[7\] T-RO 2021 40.1 DROID-SLAM \[102\] NeurIPS 2021 22.8 DPVO \[103\] NeurIPS 2023 28.9 DPV-SLAM \[60\] ECCV 2024 27.5 MegaSaM \[54\] CVPR 2025 24.9 MASt3R-SLAM \[74\] CVPR 2025 30.3 VGGT-Long \[16\] ICRA 2026 31.7

*Agentic geometric perception (ours)* GPT-6 Astra (Codex) – 13.5 Claude Opus 5.5 (Claude Code) – 16.3 Gemini 4 Argon (Antigravity CLI) – 14.2 Kimi K3.1 (Kimi Code) – 20.5

Table S6 *|* **3D point tracking on TAPVid-3D** \[47\]. Results are averaged over the Aria, DriveTrack, and PStudio subsets.*†*Numbers from the respective pa- *⋆*The model does not predict visibility, and a per. point is marked visible when it lies inside the image and in front of the predicted depth map.*‡*The DriveTrack frames are cropped and warped as in the released evaluation code of the method, without the lens undistortion, and its predicted pixel positions and depths are lifted to 3D with the given camera intrinsics.*S*The model does not predict visibility, and all points are marked visible.

Method Venue 3D-AJ APD OA

*Specialized 3D trackers*

DELTA \[75\] ICLR 2025 18.8 27.6 85.0 DELTAv2 \[76\] arXiv 2025 19.0 28.5 82.3 TAPIP3D \[142\] NeurIPS 2025 15.6 23.8 86.4 SpatialTrackerV2 \[129\] ICCV 2025 20.9 31.6 84.2 Any4D*S*\[40\] CVPR 2026 8.2 14.6 70.2 L4P \[1\] 3DV 2026 12.1 19.1 87.0 MoSE3 \[10\] NeurIPS 2026 19.2 28.0 87.6 4RC*⋆*\[67\] ICML 2026 20.1 28.6 83.0 ARROW*‡*\[20\] arXiv 2026 26.4 37.2 85.9 Seurat*†*\[12\] CVPR 2025 11.4 18.1 –

*Frontier model, direct prediction (no tools)* GPT-6 Astra – 11.9 18.8 85.4

*Agentic geometric perception (ours)* GPT-6 Astra (Codex) – 36.0 47.9 90.5 Claude Opus 5.5 (Claude Code) – 30.9 42.4 89.9 Gemini 4 Argon (Antigravity CLI) – 30.8 42.0 90.6 Kimi K3.1 (Kimi Code) – 25.2 35.6 88.0

Agentic Geometric Perception

Table S7 *|* **2D point tracking on EgoPoints** \[14\] **and ITTO-MOSE** \[15\]. We report the official metrics of EgoPoints and the TAP-Vid metrics on ITTO- MOSE.

EgoPoints ITTO-MOSE

*𝛿𝑎𝑣𝑔𝛿\** *𝑎𝑣𝑔*ReID*𝛿𝑎𝑣𝑔* *𝛿𝑎𝑣𝑔* OA AJ OA Method Venue

*Specialized 2D trackers* CoTracker3 (offline) \[39\] ICCV 2025 53.3 74.0 51.8 80.5 40.3 51.5 80.0 CoTracker3 (online) \[39\] ICCV 2025 53.2 72.8 23.0 82.4 40.3 52.7 78.9 LocoTrack \[11\] ECCV 2024 55.3 75.4 0.0 86.8 39.2 52.4 78.3 AllTracker \[28\] ICCV 2025 58.9 82.6 64.7 85.4 43.0 55.6 80.3

*Agentic geometric perception (ours)* GPT-6 Astra (Codex) – 69.6 94.0 87.0 96.3 49.2 59.9 85.6 Claude Opus 5.5 (Claude Code) – 65.0 90.1 87.1 94.8 44.9 57.0 81.3 Gemini 4 Argon (Antigravity CLI) – 66.7 89.9 88.8 95.2 47.5 59.5 84.1 Kimi K3.1 (Kimi Code) – 64.6 89.8 80.6 96.5 41.8 55.2 77.5

Table S8 *|* **6D object pose on EgoXtreme** \[139\]. ADD(-S) denotes recall at 0.1, 0.2, and 0.3 of the object diameter *𝑑*, and the main metric is the recall at 0.3*𝑑*. In each block, the first three baselines are the pipelines evaluated by the benchmark, and the other two are MegaPose and PicoPose followed by the MegaPose refiner. Without boxes, the baselines take the detections of CNOS \[77\], as in the end-to-end evaluation of the benchmark.

ADD(-S)

0.1*𝑑* 0.2*𝑑* 0.3*𝑑* Method ARMSSD ARMSPD

*2D boxes of the target instances given* FoundPose \[79\] + MegaPose \[48\] refiner 11.8 28.8 35.4 19.0 27.8 GigaPose \[78\] + MegaPose refiner 14.6 27.8 40.1 18.1 32.4 PicoPose \[61\] 29.7 47.6 58.5 32.9 47.0 MegaPose 26.9 44.8 56.1 33.3 47.0 PicoPose + MegaPose refiner 36.3 55.2 61.3 40.2 48.6 *Agentic geometric perception (ours)* GPT-6 Astra (Codex) 60.8 75.9 79.2 61.0 72.0 Claude Opus 5.5 (Claude Code) 44.3 62.7 73.6 49.0 65.4 Gemini 4 Argon (Antigravity CLI) 48.6 67.9 75.9 51.7 69.2 Kimi K3.1 (Kimi Code) 30.2 48.1 59.9 31.8 51.3

*Only the identities and instance counts of the target objects given* FoundPose + MegaPose refiner 13.7 24.1 27.8 17.5 21.7 GigaPose + MegaPose refiner 11.8 20.3 26.4 13.4 15.0 PicoPose 13.7 25.9 32.5 17.5 20.1

MegaPose 13.2 24.5 26.9 17.6 20.3 PicoPose + MegaPose refiner 17.0 30.7 34.4 20.8 22.0 *Agentic geometric perception (ours)* GPT-6 Astra (Codex) 45.3 63.2 70.8 50.4 57.5 Claude Opus 5.5 (Claude Code) 36.8 56.6 65.1 42.3 48.8 Gemini 4 Argon (Antigravity CLI) 34.0 53.3 65.1 39.4 55.1 Kimi K3.1 (Kimi Code) 20.3 34.4 44.3 21.4 32.1

Table S10 *|* **Human motion on EMDB-2** \[41\]. WA-MPJPE, W-MPJPE, and foot sliding (FS) are reported in mm, RTE in %, and Jitter in 10 m/s3. Baseline results are taken from GVHMR \[91\], TRAM \[118\] (*†*), or the respective original papers (*‡*). SA denotes SIGGRAPH Asia.

WA- W- MPJPE *↓*MPJPE *↓*RTE *↓*Jitter *↓* FS *↓* Method Venue

*World-grounded human motion recovery* DPVO + HMR2.0 \[23, 103\] ICCV 2023 647.8 2231.4 15.8 537.3 107.6 TRACE \[99\] CVPR 2023 529.0 1702.3 17.7 2987.6 370.7 SLAHMR \[137\] CVPR 2023 326.9 776.1 10.2 31.3 14.5 GLAMR \[141\] CVPR 2022 280.8 726.6 11.4 46.3 20.7 WHAM \[93\] CVPR 2024 135.6 354.8 6.0 22.5 4.4 WHAM \[93\]*†* CVPR 2024 133.3 343.9 4.6 – – GVHMR \[91\] SA 2024 111.0 276.5 2.0 16.7 3.5 TRAM \[118\]*†* ECCV 2024 76.4 222.4 1.4 – – PromptHMR-Vid \[119\]*‡* CVPR 2025 71.0 216.5 1.3 16.3 3.5 GENMO \[51\]*‡* ICCV 2025 74.3 202.1 1.2 17.8 8.8 HAC \[132\]*‡* ICCV 2025 71.0 197.2 1.2 – – JOSH \[64\]*‡* ICLR 2026 68.9 174.7 1.3 9.1 12.1 MetricHMSR \[95\]*‡* CVPR 2026 72.1 199.5 1.4 – – GVHMR + HTD-Refine \[122\]*‡* CVPR 2026 69.2 192.4 1.5 7.2 5.7 DuoMo \[120\]*‡* CVPR 2026 67.6 171.6 1.2 8.7 3.7

*Agentic geometric perception (ours)* GPT-6 Astra (Codex) – 52.4 132.4 0.91 7.5 4.9 Claude Opus 5.5 (Claude Code) – 53.7 139.0 1.05 7.2 4.5 Gemini 4 Argon (Antigravity CLI) – 53.2 138.0 1.11 9.2 5.3 Kimi K3.1 (Kimi Code) – 63.0 172.4 1.38 35.9 10.0

Table S11 *|* **Metric depth on HAMMER** \[37\] **and** **DIODE** \[108\]. Rel is the mean relative depth error, and *𝛿*1 is the percentage of pixels within a factor of *‡*Model provided to the 1.25 of the ground truth. agent as a tool.

HAMMER DIODE

Rel *↓* *𝛿*1 *↑* Rel *↓* *𝛿*1 *↑* Method Venue

*Monocular metric depth models* UniDepth V2 (ViT-L) \[84\] TPAMI 2025 43.1 40.0 39.2 48.1 Depth Pro \[5\] ICLR 2025 40.7 58.4 30.6 41.9 Depth Anything V2 (metric, indoor) \[135\] NeurIPS 2024 60.5 36.5 38.6 30.0 UniK3D (ViT-L) \[83\] CVPR 2025 34.9 51.7 16.2 70.5 MoGe-2 (ViT-L) \[114\] NeurIPS 2025 29.3 68.6 15.9 70.3 MoGe-3 (ViT-L) \[46\]*‡* NeurIPS 2026 27.1 65.2 15.9 70.4 MoGe-3 (ViT-G) \[46\] NeurIPS 2026 38.5 61.1 16.2 74.8 Depth Anything 3 (nested) \[58\] ICLR 2026 23.6 71.4 18.6 66.2

*Agentic geometric perception (ours)*

GPT-6 Astra (Codex) – 33.3 68.6 14.0 76.6 Claude Opus 5.5 (Claude Code) – 28.8 74.3 13.5 79.4 Gemini 4 Argon (Antigravity CLI) – 31.2 66.4 13.8 79.1 Kimi K3.1 (Kimi Code) – 32.8 68.9 14.1 77.2

Agentic Geometric Perception

Table S9 *|* **6D object pose on EgoXtreme by condition** \[139\]. We report ADD(-S) recall at 0.3 of the object diameter for each combination of scenario, lighting, and smoke of the benchmark, with ten images per combination. Refiner denotes the MegaPose refiner, and the best result of each row is in bold.

Existing methods Agentic geometric perception (ours)

GigaPose FoundPose PicoPose GPT-6 Claude Gemini 4 Kimi Scenario Light Smoke Targets + refiner + refiner PicoPose MegaPose + refiner Astra Opus 5.5 Argon K3.1

*2D boxes of the target instances given*

**70.0** **70.0** **70.0** Standard 20.0 30.0 50.0 40.0 50.0 60.0 Sports **63.6** **63.6** **63.6** Extreme 27.3 18.2 27.3 27.3 27.3 45.5

**96.3** Standard 51.9 63.0 88.9 81.5 92.6 92.6 88.9 85.2 **96.7** Extreme 16.7 46.7 76.7 60.0 76.7 80.0 80.0 76.7 **93.3** **93.3** **93.3** Standard 43.3 53.3 73.3 66.7 76.7 86.7 **100.0** Extreme 44.8 44.8 55.2 65.5 58.6 89.7 89.7 79.3

Maintenance

![Equation 10](assets/agentic-geometric-perception-2b13903d/eq-10.png)

**82.4** Standard 70.6 52.9 70.6 70.6 70.6 76.5 70.6 29.4 **44.4** Extreme 16.7 5.6 11.1 33.3 16.7 27.8 16.7 11.1 **76.2** **76.2** Standard 42.9 33.3 61.9 57.1 66.7 71.4 52.4 **42.1** **42.1** **42.1** Extreme 5.3 15.8 21.1 15.8 26.3 15.8

Emergency

![Equation 11](assets/agentic-geometric-perception-2b13903d/eq-11.png)

*Only the identities and instance counts of the target objects given*

**80.0** Standard 20.0 30.0 30.0 30.0 30.0 70.0 70.0 60.0 Sports **72.7** **72.7** Extreme 0.0 9.1 18.2 9.1 18.2 63.6 54.5

**96.3** Standard 44.4 40.7 44.4 40.7 51.9 92.6 70.4 81.5 **96.7** Extreme 33.3 26.7 33.3 26.7 36.7 76.7 76.7 63.3 **86.7** **86.7** Standard 36.7 40.0 60.0 40.0 63.3 80.0 66.7 **75.9** Extreme 13.8 24.1 17.2 13.8 17.2 69.0 62.1 41.4

Maintenance

![Equation 12](assets/agentic-geometric-perception-2b13903d/eq-12.png)

**76.5** Standard 52.9 47.1 47.1 47.1 47.1 64.7 70.6 23.5 **22.2** **22.2** **22.2** Extreme 5.6 5.6 5.6 5.6 5.6 5.6 **61.9** **61.9** Standard 47.6 23.8 47.6 42.9 47.6 57.1 19.0 **31.6** Extreme 0.0 0.0 0.0 0.0 0.0 21.1 21.1 0.0

Emergency

![Equation 13](assets/agentic-geometric-perception-2b13903d/eq-13.png)

Table S12 *|* **Stereo** **matching** **on** **Layered-** **Flow** \[126\]. bad-*𝑡*is the percentage of points whose disparity error exceeds *𝑡*pixels, and EPE is the mean disparity error in pixels.

bad-1 *↓* bad-3 *↓* bad-5 *↓* EPE *↓* Method Venue

*Stereo matching models* Stereo Anywhere \[4\] CVPR 2025 82.5 60.4 42.6 9.29 DEFOM-Stereo \[34\] CVPR 2025 84.0 69.1 60.7 15.48 MonSter \[9\] CVPR 2025 76.6 58.3 49.2 12.69 S2M2\[72\] ICCV 2025 36.0 23.0 19.3 4.29 Fast-FoundationStereo \[125\] CVPR 2026 65.4 45.9 38.6 9.94 FoundationStereo \[124\] CVPR 2025 56.2 35.2 26.8 6.73

*Agentic geometric perception (ours)* GPT-6 Astra (Codex) – 23.0 8.4 1.7 0.87

27.2 8.2 2.5 1.27 Claude Opus 5.5 (Claude Code) – Gemini 4 Argon (Antigravity CLI) – 25.9 10.3 4.1 1.36 Kimi K3.1 (Kimi Code) – 58.2 36.5 27.2 6.97

Table S13 *|* **Optical flow on LayeredFlow** \[126\]. EPE is the end-point error in pixels, and *𝑛*px is the percentage of points whose error is at least *𝑛*pixels. For each baseline, we report the released checkpoint achieving the lowest EPE.*†*Model provided to the agent as a tool.

All points Transp. Refl.

EPE *↓* 1px *↓* 3px *↓* 5px *↓* EPE *↓* EPE *↓* Method

*Optical flow models* RAFT \[101\] 15.87 78.0 52.5 44.1 18.99 6.24 RAFT (LayeredFlow-ft) \[126\] 15.29 78.0 49.9 40.2 18.28 6.34 GMFlow \[130\] 16.53 85.9 58.8 46.9 18.69 9.72

UniMatch \[131\] 16.57 81.5 54.0 43.3 18.67 8.16 FlowFormer++ \[92\] 16.41 81.8 53.5 42.5 18.70 7.76 CCMR+ \[32\] 15.15 75.2 52.5 44.7 19.58 1.69 MemFlow \[17\] 19.58 76.3 54.8 45.3 22.96 6.53 SEA-RAFT \[117\]*†* 16.53 76.1 52.2 44.2 19.67 5.95 DPFlow \[73\] 15.53 71.2 47.7 37.4 20.06 1.29 FlowSeek \[85\] 16.25 80.4 55.7 46.4 20.60 2.78 Flow-Anything \[57\] 17.66 75.4 50.2 38.9 20.13 7.91 MegaFlow \[143\] 16.05 71.8 50.9 43.7 21.05 1.21 UFM \[144\] 17.33 77.3 54.5 47.5 22.84 1.46 WAFT \[116\] 12.77 73.8 47.7 38.8 16.53 1.78

*Agentic geometric perception (ours)* GPT-6 Astra (Codex) 2.21 30.2 11.7 7.5 2.65 0.98 Claude Opus 5.5 (Claude Code) 6.03 57.1 30.4 20.1 7.38 1.03 Gemini 4 Argon (Antigravity CLI) 6.02 46.4 25.2 18.8 7.34 1.55 Kimi K3.1 (Kimi Code) 17.86 78.8 54.5 45.7 20.97 6.16

Agentic Geometric Perception

Table S14 *|* **Dynamic view synthesis on NVIDIA Dynamic Scenes** \[138\].*†*Numbers from the respective papers.*‡*Averages as reported by MoSca \[50\]. Gray rows perform test-time pose optimization against the held-out test images (disallowed for our agent) and are excluded from ranking; whether other published numbers use test-time pose optimization is unspecified. Because the target viewpoint at the first time step coincides with the first input frame, we also verify that excluding this frame yields a PSNR of 27.19 for GPT-6 Astra versus 26.02 for MoSca, confirming that the gain is not driven by the observed first frame.

PSNR *↑*per scene Mean

PSNR *↑* SSIM *↑* LPIPS *↓* Method Balloon1 Balloon2 Jumping Playground Skating Truck Umbrella

*Numbers from the respective papers* NeRF \[71\]*†* 19.82 24.37 20.99 21.07 23.67 22.73 21.29 21.99 – 0.250 D-NeRF \[86\]*†* 19.06 20.76 22.36 20.18 22.48 24.10 21.47 21.48 – 0.232 NR-NeRF \[106\]*†* 17.39 22.41 20.09 15.06 23.95 19.33 19.63 19.69 – 0.323 NSFF \[53\]*†* 21.96 24.27 24.65 21.22 29.29 25.96 22.97 24.33 – 0.199 DynNeRF \[21\]*†* 22.36 27.06 24.68 24.15 32.66 28.56 23.26 26.10 – 0.082 HyperNeRF \[82\]*†* 13.96 16.57 18.34 13.17 21.97 20.61 18.59 17.60 – 0.367 TiNeuVox \[18\]*†* 17.30 19.06 20.81 13.84 23.32 23.86 20.00 19.74 – 0.285 RoDynRF \[63\]*†* 22.37 26.19 25.66 24.96 28.68 29.13 24.26 25.89 – 0.065 DynPoint \[148\]*†* 22.77 27.63 24.69 25.37 31.34 29.30 24.59 26.53 – 0.068 Casual-FVS \[49\]*†* 23.76 24.15 23.45 22.19 29.98 25.22 23.24 24.57 – 0.081 CTNeRF \[70\]*†* 22.19 26.86 24.35 24.28 33.51 28.27 23.48 26.17 – 0.082 SplineGS \[81\]*†* 24.43 28.37 25.50 24.19 33.72 28.66 25.61 27.21 – 0.053 MonoNeRF \[104\]*‡* – – – – – – – 25.62 – 0.106 4DGS \[127\]*‡* – – – – – – – 21.45 – 0.199 D-NPC \[38\]*‡* – – – – – – – 25.64 – 0.109 Gaussian Marbles \[96\]*‡* – – – – – – – 22.32 – 0.129 MoSca \[50\]*†*, test poses optimized – – – – – – – 26.72 – 0.070 USplat4D \[26\]*†*on MoSca, test poses optimized – – – – – – – 26.93 0.855 0.070

*Evaluated by us with the same scorer* MoSca \[50\] 23.27 27.30 24.65 24.28 33.38 27.62 25.07 26.51 0.854 0.067 MoSca \[50\], test poses optimized 23.58 27.65 25.08 24.30 33.64 27.79 25.34 26.77 0.854 0.069 GPT-6 Astra (Codex) 23.28 28.61 27.16 25.57 36.25 29.88 25.49 28.03 0.879 0.053 23.63 27.75 26.90 26.00 36.01 29.18 23.74 27.60 0.872 0.073 Claude Opus 5.5 (Claude Code) Gemini 4 Argon (Antigravity CLI) 22.46 28.12 26.43 24.24 34.18 29.56 24.91 27.13 0.869 0.058 Kimi K3.1 (Kimi Code) 21.89 27.99 26.94 25.54 30.74 26.31 24.64 26.29 0.858 0.067

Table S15 *|* **Static view synthesis on Mip-NeRF 360** \[3\].*†*Numbers from the respective papers.

12 views 24 views

PSNR *↑* SSIM *↑* LPIPS *↓* PSNR *↑* SSIM *↑* LPIPS *↓* Method

*Numbers from the respective papers* FSGS \[150\]*†* – – – 23.70 0.745 0.220 LoopSparseGS \[2\]*†* – – – 24.09 0.755 0.226 NexusGS \[146\]*†* – – – 23.86 0.753 0.206 DropGaussian \[80\]*†* 19.74 0.577 0.364 24.13 0.762 0.225 StereoGS \[140\]*†* 20.25 0.618 0.312 24.18 0.775 0.222 StereoGS with DropGaussian \[140\]*†* 20.51 0.625 0.309 24.25 0.783 0.206

*Evaluated by us with the same scorer* 3D Gaussian Splatting \[44\] 18.84 0.546 0.374 23.61 0.750 0.227 DropGaussian \[80\] 19.49 0.571 0.371 24.02 0.761 0.226 21.66 0.683 0.265 25.22 0.824 0.151 GPT-6 Astra (Codex) Claude Opus 5.5 (Claude Code) 21.61 0.660 0.310 25.17 0.821 0.156 Gemini 4 Argon (Antigravity CLI) 20.96 0.655 0.274 24.77 0.805 0.169 Kimi K3.1 (Kimi Code) 19.51 0.585 0.356 22.81 0.732 0.225

Agentic Geometric Perception

## References

\[1\] Abhishek Badki, Hang Su, Bowen Wen, and Orazio Gallo. L4p: Towards unified low-level 4d vision perception. In *2026 International Conference on* *3D Vision (3DV)*. IEEE, 2026.

\[2\] Zhenyu Bao, Guibiao Liao, Kaichen Zhou, Kanglin Liu, Qing Li, and Guoping Qiu. Loopsparsegs: Loop based sparse-view friendly gaussian splatting. *arXiv* *preprint arXiv:2408.00254*, 2024.

\[3\] Jonathan T Barron, Ben Mildenhall, Dor Verbin, Pratul P Srinivasan, and Peter Hedman. Mip-nerf 360: Unbounded anti-aliased neural radiance fields. In *Proceedings of the IEEE/CVF Conference on* *Computer Vision and Pattern Recognition*, pages 5470–5479, 2022.

\[4\] Luca Bartolomei, Fabio Tosi, Matteo Poggi, and Stefano Mattoccia. Stereo anywhere: Robust zero-shot deep stereo matching even where either stereo or mono fail. In *Proceedings of the Computer Vision* *and Pattern Recognition Conference (CVPR)*, pages 1013–1027, 2025.

\[5\] Alexey Bochkovskiy, Amaël Delaunoy, Hugo Germain, Marcel Santos, Yichao Zhou, Stephan Richter, and Vladlen Koltun. Depth pro: Sharp monocular metric depth in less than a second. In *Inter-* *national Conference on Learning Representations*, pages 75602–75637, 2025.

\[6\] Cesar Cadena, Luca Carlone, Henry Carrillo, Yasir Latif, Davide Scaramuzza, José Neira, Ian Reid, and John J Leonard. Past, present, and future of simultaneous localization and mapping: Toward the robust-perception age. *IEEE Transactions on* *robotics*, 32(6):1309–1332, 2016.

\[7\] Carlos Campos, Richard Elvira, Juan J Gómez Rodríguez, José MM Montiel, and Juan D Tardós. Orb-slam3: An accurate open-source library for visual, visual–inertial, and multimap slam. *IEEE* *transactions on robotics*, 37(6):1874–1890, 2021.

\[8\] Nicolas Carion, Laura Gustafson, Yuan-Ting Hu, Vinent, Chaitanya Ryali, Kalyan Vasudev Alwala, *ference on learning representations*, pages 138846– 138923, 2026.

Shoubhik Debnath, Ronghang Hu, Didac Suris Coll-

Haitham Khedr, Andrew Huang, et al. Sam 3: Seg-

ment anything with concepts. In *International con-*

\[9\] Junda Cheng, Longliang Liu, Gangwei Xu, Xianqi Wang, Zhaoxing Zhang, Yong Deng, Jinliang Zang, Yurui Chen, Zhipeng Cai, and Xin Yang. Monster: Marry monodepth to stereo unleashes power. In *Proceedings of the IEEE/CVF Conference on* pages 6273–6282, 2025.

*Computer Vision and Pattern Recognition (CVPR)*,

\[10\] Jiahuan Cheng, Zhiyi Li, Tian Xia, Ruojin Cai, Yilun Du, and Qianqian Wang. Mose3: Learning

world-space se (3) at every pixel. *arXiv preprint*

*arXiv:2610.03716*, 2026.

\[11\] Seokju Cho, Jiahui Huang, Jisu Nam, Honggyu An, Seungryong Kim, and Joon-Young Lee. Local allpair correspondence for point tracking. In *ECCV*, 2024.

\[12\] Seokju Cho, Jiahui Huang, Seungryong Kim, and Joon-Young Lee. Seurat: From moving points to depth. In *2025 IEEE/CVF Conference on Computer* *Vision and Pattern Recognition (CVPR)*, pages 7211– 7221. IEEE, 2025.

\[13\] Seokju Cho, Ryo Hachiuma, Abhishek Badki, Hang Su, Byung-Kwan Lee, Chan Hee Song, Sifei Liu, Subhashree Radhakrishnan, Seungryong Kim, Yu- Chiang Frank Wang, and Min-Hung Chen. SpatialClaw: Rethinking action interface for agentic spatial reasoning. In *NeurIPS*, 2026.

\[14\] Ahmad Darkhalil, Rhodri Guerrier, Adam W Harley, and Dima Damen. Egopoints: Advancing point tracking for egocentric videos. In *2025 IEEE/CVF* *Winter Conference on Applications of Computer* *Vision (WACV)*, pages 8556–8565. IEEE, 2025.

\[15\] Ilona Demler, Saumya Chauhan, and Georgia Gkioxari. Is this tracker on? a benchmark protocol for dynamic tracking. *Advances in Neural* *Information Processing Systems*, 38, 2025.

\[16\] Kai Deng, Zexin Ti, Jiawei Xu, Jian Yang, and Jin Xie. Vggt-long: Chunk it, loop it, align it–pushing vggt’s limits on kilometer-scale long rgb sequences. In *2026 IEEE International Conference on Robotics* *and Automation (ICRA)*, pages 5446–5453. IEEE, 2026.

\[17\] Qiaole Dong and Yanwei Fu. Memflow: Optical flow estimation and prediction with memory. In *2024* *IEEE/CVF Conference on Computer Vision and* *Pattern Recognition (CVPR)*, pages 19068–19078. IEEE, 2024.

\[18\] Jiemin Fang, Taoran Yi, Xinggang Wang, Lingxi and Qi Tian. Fast dynamic radiance fields with *conference papers*, pages 1–9, 2022.

Xie, Xiaopeng Zhang, Wenyu Liu, Matthias Nießner,

time-aware neural voxels. In *SIGGRAPH Asia 2022*

\[19\] Haiwen Feng, Junyi Zhang, Qianqian Wang, Yufei reconstruction and tracking in the world. In *2025* *IEEE/CVF International Conference on Computer* *Vision (ICCV)*, pages 8503–8513. IEEE, 2025.

Ye, Pengcheng Yu, Michael J Black, Trevor Darrell,

and Angjoo Kanazawa. St4rtrack: Simultaneous 4d

\[20\] Ilya Fradlin, Christian Schmidt, Jens Piekenbrinck, Karim Knaebel, Gonzalo Martin Garcia, and Bastracking of 4d observations in the wild. *arXiv* *preprint arXiv:2610.01314*, 2026.

tian Leibe. ARROW: Arbitrary reconstruction and

Agentic Geometric Perception

\[21\] Chen Gao, Ayush Saraf, Johannes Kopf, and Jia- Bin Huang. Dynamic view synthesis from dynamic monocular video. In *2021 IEEE/CVF international* *conference on computer vision (ICCV)*, pages 5692– 5701. IEEE, 2021.

\[22\] Andreas Geiger, Philip Lenz, and Raquel Urtasun. Are we ready for autonomous driving? the kitti vision benchmark suite. In *2012 IEEE conference* *on computer vision and pattern recognition*, pages 3354–3361. IEEE, 2012.

\[23\] Shubham Goel, Georgios Pavlakos, Jathushan Rajasegaran, Angjoo Kanazawa, and Jitendra Malik. Humans in 4d: Reconstructing and tracking humans with transformers. In *2023 IEEE/CVF Inter-* *national Conference on Computer Vision (ICCV)*, pages 14737–14748. IEEE, 2023.

\[24\] Zhining Gu, Shangjie Du, Weimin Qiu, Carl Olsson, Ping Liu, and Meng Tang. Agentic relative camera pose estimation via learned ranking and verification. *arXiv preprint arXiv:2609.38755*, 2026.

\[25\] Daya Guo, Dejian Yang, Haowei Zhang, Junxiao Song, Peiyi Wang, Qihao Zhu, Runxin Xu, Ruoyu Zhang, Shirong Ma, Xiao Bi, et al. Deepseek-r1: Incentivizing reasoning capability in llms via reinforcement learning. *arXiv preprint arXiv:2501.12948*, 2025.

\[26\] Fengzhi Guo, Chih-Chuan Hsu, Sihao Ding, and Cheng Zhang. Uncertainty matters in dynamic gaussian splatting for monocular 4d reconstruction. In *International Conference on Learning Represen-* *tations*, pages 22491–22517, 2026.

\[27\] Tanmay Gupta and Aniruddha Kembhavi. Visual programming: Compositional visual reasoning without training. In *2023 IEEE/CVF Conference on* pages 14953–14962. IEEE, 2023.

*Computer Vision and Pattern Recognition (CVPR)*,

\[28\] Adam W Harley, Yang You, Xinglong Sun, Yang Zheng, Nikhil Raghuraman, Yunqi Gu, Sheldon Liang, Wen-Hsuan Chu, Achal Dave, Suya You, et al. Alltracker: Efficient dense point tracking at high resolution. In *2025 IEEE/CVF International* 5262. IEEE, 2025.

*Conference on Computer Vision (ICCV)*, pages 5253–

\[29\] Yushi Hu, Weijia Shi, Xingyu Fu, Dan Roth, Mari Ostendorf, Luke Zettlemoyer, Noah A Smith, and Ranjay Krishna. Visual sketchpad: Sketching as a visual chain of thought for multimodal language *Systems*, 37:139348–139379, 2024.

models. *Advances in Neural Information Processing*

\[30\] Zhening Huang, Yueyan Li, Johnathan Chiu, Xiaoyang Lyu, Matt Zhou, Yuxin Yao, Joan Lasenby, *arXiv preprint arXiv:2610.01863*, 2026.

and Shangzhe Wu. Litereality-agent: An agentic sys-

tem for interactable 3d indoor scene reconstruction.

\[31\] Aaron Jaech, Adam Kalai, Adam Lerer, Adam Richardson, Ahmed El-Kishky, Aiden Low, Alec Helyar, Aleksander Madry, Alex Beutel, Alex Carney, et al. Openai o1 system card. *arXiv preprint* *arXiv:2412.16720*, 2024.

\[32\] Azin Jahedi, Maximilian Luz, Marc Rivinius, and Andrés Bruhn. Ccmr: High resolution optical flow estimation via coarse-to-fine context-guided motion reasoning. In *2024 IEEE/CVF Winter Conference* *on Applications of Computer Vision (WACV)*, pages 6885–6894. IEEE, 2024.

\[33\] Minsik Jeon, Jay Karhade, Deva Ramanan, and Shubham Tulsiani. Point4d: Long-range 4d motion reconstruction. *arXiv preprint arXiv:2609.09145*, 2026.

\[34\] Hualie Jiang, Zhiqiang Lou, Laiyan Ding, Rui Xu, Minglang Tan, Wenjie Jiang, and Rui Huang. Defom-stereo: Depth foundation model based stereo matching. In *IEEE International Conference on* *Computer Vision and Pattern Recognition (CVPR)*, 2025.

\[35\] Yanqin Jiang, Tengfei Wang, Zhengwei Wang, Chenjie Cao, Junta Wu, Wenhan Luo, Weiming Hu, Jin Gao, and Chunchao Guo. Omnix: Any-view and any-time 4d reconstruction via feed-forward trajectory fields. In *European Conference on Computer* *Vision*, pages 313–331. Springer, 2026.

\[36\] Carlos E Jimenez, John Yang, Alexander Wettig, Shunyu Yao, Kexin Pei, Ofir Press, and Karthik Narasimhan. Swe-bench: Can language models resolve real-world github issues? In *International Con-* *ference on Learning Representations*, pages 54107– 54157, 2024.

\[37\] HyunJun Jung, Patrick Ruhkamp, Guangyao Zhai, Nikolas Brasch, Yitong Li, Yannick Verdie, Jifei Song, Yiren Zhou, Anil Armagan, Slobodan Ilic, for dense 3d vision tasks. In *Proceedings of the* *IEEE/CVF Conference on Computer Vision and* *Pattern Recognition*, pages 780–791, 2023.

et al. On the importance of accurate geometry data

\[38\] Moritz Kappel, Florian Hahlbohm, Timon Scholz, Susana Castillo, Christian Theobalt, Martin Eisemann, Vladislav Golyanik, and Marcus Magnor. D-npc: Dynamic neural point clouds for non-rigid 2025.

view synthesis from monocular video. In *Computer*

*Graphics Forum*, page e70038. Wiley Online Library,

\[39\] Nikita Karaev, Yuri Makarov, Jianyuan Wang, Naing by pseudo-labeling real videos. In *ICCV*, 2025.

talia Neverova, Andrea Vedaldi, and Christian Rup-

precht. Cotracker3: Simpler and better point track-

\[40\] Jay Karhade, Nikhil Keetha, Yuchen Zhang, Tan- 2025.

isha Gupta, Akash Sharma, Sebastian Scherer, and

Deva Ramanan. Any4d: Unified feed-forward metric

4d reconstruction. *arXiv preprint arXiv:2512.10935*,

Agentic Geometric Perception

\[41\] Manuel Kaufmann, Jie Song, Chen Guo, Kaiyue Shen, Tianjian Jiang, Chengcheng Tang, Juan José Zárate, and Otmar Hilliges. Emdb: The electromagnetic database of global 3d human pose and shape in the wild. In *2023 IEEE/CVF International Con-* *ference on Computer Vision (ICCV)*, pages 14586– 14597. IEEE, 2023.

\[42\] Karhan Kayan, Stamatis Alexandropoulos, Rishabh Jain, Yiming Zuo, Erich Liang, and Jia Deng. Princeton365: A diverse dataset with accurate camera pose. In *2025 IEEE/CVF International Con-* *ference on Computer Vision (ICCV)*, pages 1–10. IEEE, 2025.

\[43\] Nikhil Keetha, Norman Müller, Johannes Schönberger, Lorenzo Porzi, Yuchen Zhang, Tobias Fischer, Arno Knapitsch, Duncan Zauss, Ethan Weber, Nelson Antunes, et al. Mapanything: Universal feed-forward metric 3d reconstruction. In *2026 In-* *ternational Conference on 3D Vision (3DV)*, pages 499–509. IEEE, 2026.

\[44\] Bernhard Kerbl, Georgios Kopanas, Thomas Leimkühler, George Drettakis, et al. 3d gaussian splatting for real-time radiance field rendering. *ACM* *Trans. Graph.*, 42(4):139–1, 2023.

\[45\] Georg Klein and David Murray. Parallel tracking and mapping for small ar workspaces. In *2007 6th* *IEEE and ACM international symposium on mixed* *and augmented reality*, pages 225–234. IEEE, 2007.

\[46\] Lingyu Kong, Ruicheng Li, Ruicheng Wang, Sicheng Xu, Chengtang Yao, Jianfeng Xiang, and Jiaolong Yang. Fine-detail monocular geometry estimation with self-guided sparse volumetric refinement. In *NeurIPS*, 2026.

\[47\] Skanda Koppula, Ignacio Rocco, Yi Yang, Joe Heyward, Joao Carreira, Andrew Zisserman, Gabriel Brostow, and Carl Doersch. Tapvid-3d: A benchmark for tracking any point in 3d. *Advances in* *Neural Information Processing Systems*, 37:82149– 82165, 2024.

\[48\] Yann Labbé, Lucas Manuelli, Arsalan Mousavian, Stephen Tyree, Stan Birchfield, Jonathan Tremand Josef Sivic. Megapose: 6d pose estimation of *arXiv:2212.06870*, 2022.

blay, Justin Carpentier, Mathieu Aubry, Dieter Fox,

novel objects via render & compare. *arXiv preprint*

\[49\] Yao-Chih Lee, Zhoutong Zhang, Kevin Blackburn- Matzen, Simon Niklaus, Jianming Zhang, Jia-Bin

Huang, and Feng Liu. Fast view synthesis of casual

videos with soup-of-planes. In *European Conference*

*on Computer Vision*, pages 278–296. Springer, 2024.

\[50\] Jiahui Lei, Yijia Weng, Adam W Harley, Leonidas Guibas, and Kostas Daniilidis. Mosca: Dynamic gaussian fusion from casual videos via 4d motion scaffolds. In *2025 IEEE/CVF Conference on Com-* *puter Vision and Pattern Recognition (CVPR)*, pages 6165–6177. IEEE, 2025.

\[51\] Jiefeng Li, Jinkun Cao, Haotian Zhang, Davis Rempe, Jan Kautz, Umar Iqbal, and Ye Yuan. Genmo: A generalist model for human motion. In *puter Vision (ICCV)*, pages 11766–11776. IEEE, 2025.

## 2025 IEEE/CVF International Conference on Com-

\[52\] Xirui Li, Peng Shi, Mingwen Dong, Sheng Zhang, Zhuoyan Xu, Dongkyu Lee, Shuaichen Chang, Yi Xiang, Lin Pan, and Jiarong Jiang. Lego-anything: Coding agents for 3d scene reconstruction. *arXiv* *preprint arXiv:2609.36380*, 2026.

\[53\] Zhengqi Li, Simon Niklaus, Noah Snavely, and Oliver Wang. Neural scene flow fields for space-time view synthesis of dynamic scenes. In *Proceedings of* *the IEEE/CVF conference on computer vision and* *pattern recognition*, pages 6498–6508, 2021.

\[54\] Zhengqi Li, Richard Tucker, Forrester Cole, Qianqian Wang, Linyi Jin, Vickie Ye, Angjoo Kanazawa, Aleksander Holynski, and Noah Snavely. Megasam: Accurate, fast, and robust structure and motion from casual dynamic videos. In *2025 IEEE/CVF* *Conference on Computer Vision and Pattern Recog-* *nition (CVPR)*, pages 10486–10496. IEEE, 2025.

\[55\] Erich Liang, Roma Bhattacharjee, Sreemanti Dey, Rafael Moschopoulos, Caitlin Wang, Michel Liao, Grace Tan, Andrew Wang, Karhan Kayan, Stamatis Alexandropoulos, et al. InFlux: A benchmark for self-calibration of dynamic intrinsics of video cameras. *Advances in Neural Information Processing* *Systems*, 38, 2025.

\[56\] Erich Liang, Caleb Kha-Uong, Chinmaya Saran, Sreemanti Dey, David W. Liu, Junhan Ouyang, Benjamin Zhou, and Jia Deng. InFlux++: Real and synthetic data for estimating dynamic camera intrinsics. In *European Conference on Computer* *Vision*, pages 443–460, 2026.

\[57\] Yingping Liang, Ying Fu, Yutao Hu, Wenqi Shao, Jiaming Liu, and Debing Zhang. Flow-anything: Learning real-world optical flow estimation from large-scale single-view images. *IEEE Transactions* *on Pattern Analysis and Machine Intelligence*, 47 (10):8435–8452, 2025.

\[58\] Haotong Lin, Sili Chen, Junhao Liew, Donny Y Chen, Zhenyu Li, Guang Shi, Jiashi Feng, and Bingyi Kang. Depth anything 3: Recovering the visual space from any views. *arXiv preprint* *arXiv:2511.10647*, 2025.

\[59\] Philipp Lindenberger, Paul-Edouard Sarlin, and Marc Pollefeys. Lightglue: Local feature matching at light speed. In *2023 IEEE/CVF international* 17592. IEEE, 2023.

*conference on computer vision (ICCV)*, pages 17581–

\[60\] Lahav Lipson, Zachary Teed, and Jia Deng. Deep *puter Vision*, pages 424–440. Springer, 2024.

patch visual slam. In *European Conference on Com-*

Agentic Geometric Perception

\[61\] Lihua Liu, Jiehong Lin, Zhenxin Liu, and Kui Jia. Picopose: Progressive pixel-to-pixel correspondence learning for novel object pose estimation. *arXiv* *preprint arXiv:2504.02617*, 2025.

\[62\] Yifan Liu, Zhiyuan Min, Zhenwei Wang, Junta Wu, Tengfei Wang, Yixuan Yuan, Yawei Luo, and Chunchao Guo. Worldmirror: Universal 3d world reconstruction with any-prior prompting. *arXiv preprint* *arXiv:2510.10726*, 2025.

\[63\] Yu-Lun Liu, Chen Gao, Andreas Meuleman, Hung- Yu Tseng, Ayush Saraf, Changil Kim, Yung-Yu Chuang, Johannes Kopf, and Jia-Bin Huang. Robust dynamic radiance fields. In *2023 IEEE/CVF* *Conference on Computer Vision and Pattern Recog-* *nition (CVPR)*, pages 13–23. IEEE, 2023.

\[64\] Zhizheng Liu, Joe Lin, Wayne Wu, and Bolei Zhou. Joint optimization for 4d human-scene reconstruction in the wild. In *International Conference on* *Learning Representations*, pages 155959–155977, 2026.

\[65\] Camillo Lugaresi, Jiuqiang Tang, Hadon Nash, Chris McClanahan, Esha Uboweja, Michael Hays, Fan Zhang, Chuo-Ling Chang, Ming Guang Yong, Juhyun Lee, et al. Mediapipe: A framework for building perception pipelines. *arXiv preprint* *arXiv:1906.08172*, 2019.

\[66\] Xuan Luo, Jia-Bin Huang, Richard Szeliski, Kevin Matzen, and Johannes Kopf. Consistent video depth estimation. *ACM Transactions on Graphics (ToG)*, 39(4):71–1, 2020.

\[67\] Yihang Luo, Shangchen Zhou, Yushi Lan, Xingang Pan, and Chen Change Loy. 4rc: 4d reconstruction via conditional querying anytime and anywhere. *arXiv preprint arXiv:2602.10094*, 2026.

\[68\] Dominic Maggio and Luca Carlone. Vggt-slam 2.0: Real-time dense feed-forward scene reconstruction. *arXiv preprint arXiv:2601.19887*, 2026.

\[69\] Kirill Mazur, Nikita Karaev, Matthew Chang, Jitendra Malik, and Nur Muhammad Shafiullah. Agentstar: Agentic shape tracking and reconstruction from monocular videos. *arXiv preprint* *arXiv:2609.24487*, 2026.

\[70\] Xingyu Miao, Yang Bai, Haoran Duan, Fan Wan, Yawen Huang, Yang Long, and Yefeng Zheng. Ctnerf: Cross-time transformer for dynamic neural *nition*, 156:110729, 2024.

radiance field from monocular video. *Pattern Recog-*

\[71\] Ben Mildenhall, Pratul P Srinivasan, Matthew Tancik, Jonathan T Barron, Ravi Ramamoorthi, and Ren Ng. Nerf: Representing scenes as neural radiance fields for view synthesis. *Communications of* *the ACM*, 65(1):99–106, 2021.

\[72\] Junhong Min, Youngpil Jeon, Jimin Kim, and Minyong Choi. S2m2: Scalable stereo matching model for reliable depth estimation. *arXiv preprint* *arXiv:2507.13229*, 2025.

\[73\] Henrique Morimitsu, Xiaobin Zhu, Roberto M Cesar, Xiangyang Ji, and Xu-Cheng Yin. Dpflow: Adaptive optical flow estimation with a dualpyramid framework. In *2025 IEEE/CVF Confer-* *ence on Computer Vision and Pattern Recognition* *(CVPR)*, pages 17810–17820. IEEE, 2025.

\[74\] Riku Murai, Eric Dexheimer, and Andrew J Davison. Mast3r-slam: Real-time dense slam with 3d reconstruction priors. In *2025 IEEE/CVF Confer-* *ence on Computer Vision and Pattern Recognition* *(CVPR)*, pages 16695–16705. IEEE, 2025.

\[75\] Tuan Ngo, Peiye Zhuang, Evangelos Kalogerakis, Chuang Gan, Sergey Tulyakov, Hsin-Ying Lee, and Chaoyang Wang. Delta: Dense efficient long-range 3d tracking for any video. In *International Con-* *ference on Learning Representations*, pages 44620– 44641, 2025.

\[76\] Tuan Duc Ngo, Ashkan Mirzaei, Guocheng Qian, Hanwen Liang, Chuang Gan, Evangelos Kalogerakis, Peter Wonka, and Chaoyang Wang. Deltav2: Accelerating dense 3d tracking. *arXiv preprint* *arXiv:2508.01170*, 2025.

\[77\] Van Nguyen Nguyen, Thibault Groueix, Georgy Ponimatkin, Vincent Lepetit, and Tomas Hodan. Cnos: A strong baseline for cad-based novel object segmentation. In *Proceedings of the IEEE/CVF In-* *ternational Conference on Computer Vision*, pages 2134–2140, 2023.

\[78\] Van Nguyen Nguyen, Thibault Groueix, Mathieu Salzmann, and Vincent Lepetit. Gigapose: Fast and robust novel object pose estimation via one correspondence. In *Proceedings of the IEEE/CVF* *nition*, pages 9903–9913, 2024.

*Conference on Computer Vision and Pattern Recog-*

\[79\] Evin Pınar Örnek, Yann Labbé, Bugra Tekin, Lingni Ma, Cem Keskin, Christian Forster, and Tomas Hodan. Foundpose: Unseen object pose estimation with foundation features. In *European Conference*

*on Computer Vision*, pages 163–182. Springer, 2024.

\[80\] Hyunwoo Park, Gun Ryu, and Wonjun Kim. Dropgaussian: Structural regularization for sparse-view *nition*, 2025.

gaussian splatting. In *Proceedings of the IEEE/CVF*

*Conference on Computer Vision and Pattern Recog-*

\[81\] Jongmin Park, Minh-Quan Viet Bui, Juan Luis Gon- Kim. Splinegs: Robust motion-adaptive spline for real-time dynamic 3d gaussians from monocular video. In *2025 IEEE/CVF Conference on* pages 26866–26875. IEEE, 2025.

zalez Bello, Jaeho Moon, Jihyong Oh, and Munchurl

*Computer Vision and Pattern Recognition (CVPR)*,

Agentic Geometric Perception

\[82\] Keunhong Park, Utkarsh Sinha, Peter Hedman, Jonathan T Barron, Sofien Bouaziz, Dan B Goldman, Ricardo Martin-Brualla, and Steven M Seitz. Hypernerf: A higher-dimensional representation for topologically varying neural radiance fields. *arXiv* *preprint arXiv:2106.13228*, 2021.

\[83\] Luigi Piccinelli, Christos Sakaridis, Mattia Segu, Yung-Hsu Yang, Siyuan Li, Wim Abbeloos, and Luc Van Gool. Unik3d: Universal camera monocular 3d estimation. In *2025 IEEE/CVF Conference on* *Computer Vision and Pattern Recognition (CVPR)*, pages 1028–1039. IEEE, 2025.

\[84\] Luigi Piccinelli, Christos Sakaridis, Yung-Hsu Yang, Mattia Segu, Siyuan Li, Wim Abbeloos, and Luc Van Gool. Unidepthv2: Universal monocular metric depth estimation made simpler. *IEEE Transactions* *on Pattern Analysis and Machine Intelligence*, 2025.

\[85\] Matteo Poggi and Fabio Tosi. Flowseek: Optical flow made easier with depth foundation models and motion bases. In *2025 IEEE/CVF International* *Conference on Computer Vision (ICCV)*, pages 5667– 5679. IEEE, 2025.

\[86\] Albert Pumarola, Enric Corona, Gerard Pons-Moll, and Francesc Moreno-Noguer. D-nerf: Neural radiance fields for dynamic scenes. In *2021 IEEE/CVF* *Conference on Computer Vision and Pattern Recog-* *nition (CVPR)*, pages 10313–10322. IEEE, 2021.

\[87\] Johannes Lutz Schönberger and Jan-Michael Frahm. Structure-from-motion revisited. In *Conference on* *Computer Vision and Pattern Recognition (CVPR)*, 2016.

\[88\] Thomas Schöps, Torsten Sattler, and Marc Pollefeys. Bad slam: Bundle adjusted direct rgb-d slam. In *Proceedings of the IEEE/CVF Conference on* pages 134–144, 2019.

*Computer Vision and Pattern Recognition (CVPR)*,

\[89\] Hao Shao, Shengju Qian, Han Xiao, Guanglu Song, Li. Visual cot: Advancing multi-modal language models with a comprehensive dataset and benchmark for chain-of-thought reasoning. *Advances in* *Neural Information Processing Systems*, 37:8612– 8642, 2024.

Zhuofan Zong, Letian Wang, Yu Liu, and Hongsheng

\[90\] Ruihong Shen, Žiga Kovačič, Peter Kulits, Xinscenes. *arXiv preprint arXiv:2610.03715*, 2026.

grui Wang, Zizhang Li, Joshua B Tenenbaum, Alan

Yuille, Jieneng Chen, and Jiajun Wu. 4dcodebench:

Benchmarking agents on inverse graphics of dynamic

\[91\] Zehong Shen, Huaijin Pi, Yan Xia, Zhi Cen, Sida Peng, Zechen Hu, Hujun Bao, Ruizhen Hu, and Xiaowei Zhou. World-grounded human motion re- *Asia 2024 Conference Papers*, pages 1–11, 2024.

covery via gravity-view coordinates. In *SIGGRAPH*

\[92\] Xiaoyu Shi, Zhaoyang Huang, Dasong Li, Manyuan Zhang, Ka Chun Cheung, Simon See, Hongwei Qin, Jifeng Dai, and Hongsheng Li. Flowformer++: Masked cost volume autoencoding for pretraining optical flow estimation. In *2023 IEEE/CVF Confer-* *ence on Computer Vision and Pattern Recognition* *(CVPR)*, pages 1599–1610. IEEE, 2023.

\[93\] Soyong Shin, Juyong Kim, Eni Halilaj, and Michael J Black. Wham: Reconstructing worldgrounded humans with accurate 3d motion. In *and Pattern Recognition (CVPR)*, pages 2070–2080. IEEE, 2024.

## 2024 IEEE/CVF Conference on Computer Vision

\[94\] Charlie Snell, Jaehoon Lee, Kelvin Xu, and Aviral Kumar. Scaling llm test-time compute optimally can be more effective than scaling model parameters. *arXiv preprint arXiv:2408.03314*, 2024.

\[95\] Chentao Song, He Zhang, Haolei Yuan, Haozhe Lin, Jianhua Tao, Hongwen Zhang, and Tao Yu. Metrichmsr: Metric human mesh and scene recovery from monocular images. In *Proceedings of the* *IEEE/CVF Conference on Computer Vision and* *Pattern Recognition*, pages 21132–21142, 2026.

\[96\] Colton Stearns, Adam Harley, Mikaela Uy, Florian Dubost, Federico Tombari, Gordon Wetzstein, and Leonidas Guibas. Dynamic gaussian marbles for novel view synthesis of casual monocular videos. In *SIGGRAPH Asia 2024 Conference Papers*, pages 1–11, 2024.

\[97\] Jürgen Sturm, Nikolas Engelhard, Felix Endres, Wolfram Burgard, and Daniel Cremers. A benchmark for the evaluation of rgb-d slam systems. In *ligent Robots and Systems (IROS)*, pages 573–580, 2012.

## 2012 IEEE/RSJ International Conference on Intel-

\[98\] Yu Sun, Xiaolong Wang, Zhuang Liu, John Miller, Alexei Efros, and Moritz Hardt. Test-time training with self-supervision for generalization under distribution shifts. In *International conference on* *machine learning*, pages 9229–9248. PMLR, 2020.

\[99\] Yu Sun, Qian Bao, Wu Liu, Tao Mei, and Michael J Black. Trace: 5d temporal regression of avatars with dynamic cameras in 3d environments. In IEEE, 2023.

## 2023 IEEE/CVF Conference on Computer Vision

*and Pattern Recognition (CVPR)*, pages 8856–8866.

\[100\] Dídac Surís, Sachit Menon, and Carl Vondrick. reasoning. In *2023 IEEE/CVF International Con-* *ference on Computer Vision (ICCV)*, pages 11854– 11864. IEEE, 2023.

Vipergpt: Visual inference via python execution for

\[101\] Zachary Teed and Jia Deng. Raft: Recurrent allpairs field transforms for optical flow. In *Euro-* Springer, 2020.

*pean conference on computer vision*, pages 402–419.

Agentic Geometric Perception

\[102\] Zachary Teed and Jia Deng. Droid-slam: Deep visual slam for monocular, stereo, and rgb-d cameras. *Advances in neural information processing systems*, 34:16558–16569, 2021.

\[103\] Zachary Teed, Lahav Lipson, and Jia Deng. Deep patch visual odometry. *Advances in neural infor-* *mation processing systems*, 36:39033–39051, 2023.

\[104\] Fengrui Tian, Shaoyi Du, and Yueqi Duan. Mononerf: Learning a generalizable dynamic radiance field from monocular videos. In *2023 IEEE/CVF Inter-* *national Conference on Computer Vision (ICCV)*, pages 17857–17867. IEEE, 2023.

\[105\] Javier Tirado-Garín and Javier Civera. Anycalib: On-manifold learning for model-agnostic single-view camera calibration. In *2025 IEEE/CVF Inter-* *national Conference on Computer Vision (ICCV)*, pages 8044–8055. IEEE, 2025.

\[106\] Edgar Tretschk, Ayush Tewari, Vladislav Golyanik, Michael Zollhöfer, Christoph Lassner, and Christian Theobalt. Non-rigid neural radiance fields: Reconstruction and novel view synthesis of a dynamic scene from monocular video. In *2021 IEEE/CVF In-* *ternational Conference on Computer Vision (ICCV)*, pages 12939–12950. IEEE, 2021.

\[107\] Bill Triggs, Philip F McLauchlan, Richard I Hartley, and Andrew W Fitzgibbon. Bundle adjustment—a modern synthesis. In *International workshop on* *vision algorithms*, pages 298–372. Springer, 1999.

\[108\] Igor Vasiljevic, Nick Kolkin, Shanyi Zhang, Ruotian Luo, Haochen Wang, Falcon Z Dai, Andrea F Daniele, Mohammadreza Mostajabi, Steven Basart, Matthew R Walter, et al. Diode: A dense indoor and outdoor depth dataset. *arXiv preprint* *arXiv:1908.00463*, 2019.

\[109\] Alexander Veicht, Paul-Edouard Sarlin, Philipp Lindenberger, and Marc Pollefeys. Geocalib: Learning single-image calibration with geometric optimization. In *European Conference on Computer Vision*, pages 1–20. Springer, 2024.

\[110\] Dequan Wang, Evan Shelhamer, Shaoteng Liu, Bruno Olshausen, and Trevor Darrell. Tent: *arXiv preprint arXiv:2006.10726*, 2020.

Fully test-time adaptation by entropy minimization.

\[111\] Jianyuan Wang, Minghao Chen, Nikita Karaev, Andrea Vedaldi, Christian Rupprecht, and David Novotny. Vggt: Visual geometry grounded transformer. In *CVPR*, 2025.

\[112\] Jianyuan Wang, Minghao Chen, Shangzhan Zhang, Nikita Karaev, Johannes Schönberger, Patrick Labatut, Piotr Bojanowski, David Novotny, Andrea Vedaldi, and Christian Rupprecht. VGGT-Ω. In *CVPR*, 2026.

\[113\] Ruicheng Wang, Sicheng Xu, Cassie Dai, Jianfeng Xiang, Yu Deng, Xin Tong, and Jiaolong Yang. Moge: Unlocking accurate monocular geometry estimation for open-domain images with optimal training supervision. In *CVPR*, 2025.

\[114\] Ruicheng Wang, Sicheng Xu, Yue Dong, Yu Deng, Jianfeng Xiang, Zelong Lv, Guangzhong Sun, Xin Tong, and Jiaolong Yang. Moge-2: Accurate monocular geometry with metric scale and sharp details. *Advances in Neural Information Processing Systems*, 38:35928–35959, 2025.

\[115\] Shuzhe Wang, Vincent Leroy, Yohann Cabon, Boris Chidlovskii, and Jerome Revaud. Dust3r: Geometric 3d vision made easy. In *CVPR*, 2024.

\[116\] Yihan Wang and Jia Deng. Waft: Warpingalone field transforms for optical flow. In *Inter-* *national Conference on Learning Representations*, pages 157389–157402, 2026.

\[117\] Yihan Wang, Lahav Lipson, and Jia Deng. Sea-raft: Simple, efficient, accurate raft for optical flow. In *European Conference on Computer Vision*, pages 36–54. Springer, 2024.

\[118\] Yufu Wang, Ziyun Wang, Lingjie Liu, and Kostas Daniilidis. Tram: Global trajectory and motion of 3d humans from in-the-wild videos. In *Euro-* *pean Conference on Computer Vision*, pages 467– 487. Springer, 2024.

\[119\] Yufu Wang, Yu Sun, Priyanka Patel, Kostas Daniilidis, Michael J Black, and Muhammed Kocabas. Prompthmr: Promptable human mesh recovery. In *and Pattern Recognition (CVPR)*, pages 1148–1159. IEEE, 2025.

## 2025 IEEE/CVF Conference on Computer Vision

\[120\] Yufu Wang, Evonne Ng, Soyong Shin, Rawal Khirodkar, Yuan Dong, Zhaoen Su, Jinhyung Park, Kris Kitani, Alexander Richard, Fabian Prada, et al. Duomo: Dual motion diffusion for worldspace human reconstruction. In *Proceedings of the* *IEEE/CVF Conference on Computer Vision and* *Pattern Recognition*, pages 42777–42788, 2026.

\[121\] Yifan Wang, Jianjun Zhou, Haoyi Zhu, Wenzheng Chang, Yang Zhou, Zizun Li, Junyi Chen, Jiang*𝜋*3: miao Pang, Chunhua Shen, and Tong He. Permutation-equivariant visual geometry learning. In *International Conference on Learning Represen-* *tations*, pages 10481–10497, 2026.

\[122\] Dingkun Wei, Zehong Shen, Yan Xia, Georgios Pavlakos, Yujun Shen, and Xiaowei Zhou. Natural human motion recovery by aligning high-order *Vision and Pattern Recognition*, 2026.

temporal dynamics from monocular videos. In *Pro-*

*ceedings of the IEEE/CVF Conference on Computer*

\[123\] Jason Wei, Xuezhi Wang, Dale Schuurmans,

Maarten Bosma, Fei Xia, Ed Chi, Quoc V Le, Denny

Agentic Geometric Perception

Zhou, et al. Chain-of-thought prompting elicits rea-

soning in large language models. In *NeurIPS*, 2022.

\[124\] Bowen Wen, Matthew Trepte, Joseph Aribido, Jan Kautz, Orazio Gallo, and Stan Birchfield. Foundationstereo: Zero-shot stereo matching. In *2025* *IEEE/CVF Conference on Computer Vision and* *Pattern Recognition (CVPR)*, pages 5249–5260. IEEE, 2025.

\[125\] Bowen Wen, Shaurya Dewan, and Stan Birchfield. Fast-FoundationStereo: Real-time zero-shot stereo matching. *CVPR*, 2026.

\[126\] Hongyu Wen, Erich Liang, and Jia Deng. Layeredflow: A real-world benchmark for non-lambertian multi-layer optical flow. In *European Conference on* *Computer Vision*, pages 477–495. Springer, 2024.

\[127\] Guanjun Wu, Taoran Yi, Jiemin Fang, Lingxi Xie, Xiaopeng Zhang, Wei Wei, Wenyu Liu, Qi Tian, and Xinggang Wang. 4d gaussian splatting for realtime dynamic scene rendering. In *2024 IEEE/CVF* *Conference on Computer Vision and Pattern Recog-* *nition (CVPR)*, pages 20310–20320. IEEE, 2024.

\[128\] Penghao Wu and Saining Xie. V\*: Guided visual search as a core mechanism in multimodal llms. In *2024 IEEE/CVF Conference on Computer Vi-* *sion and Pattern Recognition (CVPR)*, pages 13084– 13094. IEEE, 2024.

\[129\] Yuxi Xiao, Jianyuan Wang, Nan Xue, Nikita Karaev, Iurii Makarov, Bingyi Kang, Xin Zhu, Hujun Bao, Yujun Shen, and Xiaowei Zhou. Spatialtrackerv2: 3d point tracking made easy. In *ICCV*, 2025.

\[130\] Haofei Xu, Jing Zhang, Jianfei Cai, Hamid Rezatofighi, and Dacheng Tao. Gmflow: Learning optical flow via global matching. In *2022* *IEEE/CVF Conference on Computer Vision and* *Pattern Recognition (CVPR)*, pages 8111–8120. IEEE, 2022.

\[131\] Haofei Xu, Jing Zhang, Jianfei Cai, Hamid Rezatofighi, Fisher Yu, Dacheng Tao, and Andreas Geiger. Unifying flow, stereo and depth estimation. *IEEE Transactions on Pattern Analysis and* *Machine Intelligence*, 45(11):13941–13958, 2023.

\[132\] Fengyuan Yang, Kerui Gu, Ha Linh Nguyen, Tze Ho Elden Tse, and Angela Yao. Humans as checkerboards: Calibrating camera motion scale *IEEE/CVF International Conference on Computer* *Vision (ICCV)*, pages 6069–6079. IEEE, 2025.

for world-coordinate human mesh recovery. In *2025*

\[133\] John Yang, Carlos Jimenez, Alexander Wettig, Kilian Lieret, Shunyu Yao, Karthik Narasimhan, and Ofir Press. Swe-agent: Agent-computer interfaces enable automated software engineering. *Advances* 50652, 2024.

*in Neural Information Processing Systems*, 37:50528–

\[134\] Lihe Yang, Bingyi Kang, Zilong Huang, Xiaogang Xu, Jiashi Feng, and Hengshuang Zhao. Depth anything: Unleashing the power of large-scale unlabeled data. In *CVPR*, 2024.

\[135\] Lihe Yang, Bingyi Kang, Zilong Huang, Zhen Zhao, Xiaogang Xu, Jiashi Feng, and Hengshuang Zhao. Depth anything v2. *Advances in neural information* *processing systems*, 37:21875–21911, 2024.

\[136\] Xitong Yang, Devansh Kukreja, Don Pinkus, Taosha Fan, Jinhyung Park, Soyong Shin, Jinkun Cao, Jia- Wei Liu, Nicolás Ugrinovic, Anushka Sagar, et al. Sam 3d body: Robust full-body human mesh recovery. In *Proceedings of the IEEE/CVF Conference* *on Computer Vision and Pattern Recognition*, pages 7209–7219, 2026.

\[137\] Vickie Ye, Georgios Pavlakos, Jitendra Malik, and Angjoo Kanazawa. Decoupling human and camera motion from videos in the wild. In *2023 IEEE/CVF* *Conference on Computer Vision and Pattern Recog-* *nition (CVPR)*, pages 21222–21232. IEEE, 2023.

\[138\] Jae Shin Yoon, Kihwan Kim, Orazio Gallo, Hyun Soo Park, and Jan Kautz. Novel view synthesis of dynamic scenes with globally coherent depths from a monocular camera. In *2020 IEEE/CVF* *Conference on Computer Vision and Pattern Recog-* *nition (CVPR)*, pages 5335–5344. IEEE, 2020.

\[139\] Taegyoon Yoon, Yegyu Han, Seojin Ji, Jaewoo Park, Sojeong Kim, Taein Kwon, and Hyung-Sin Kim. Egoxtreme: a dataset for robust object pose estimation in egocentric views under extreme conditions. In *Proceedings of the IEEE/CVF Conference on* *Computer Vision and Pattern Recognition*, pages 40696–40706, 2026.

\[140\] Wenhao Yuan, Yiyuan Ge, and Deli Cai. Stereogs: Sparse-view 3d gaussian splatting via stereo priors. *arXiv preprint arXiv:2606.30545*, 2026.

\[141\] Ye Yuan, Umar Iqbal, Pavlo Molchanov, Kris Kitani, and Jan Kautz. Glamr: Global occlusion-aware hu- *IEEE/CVF Conference on Computer Vision and* *Pattern Recognition (CVPR)*, pages 11028–11039. IEEE, 2022.

man mesh recovery with dynamic cameras. In *2022*

\[142\] Bowei Zhang, Lei Ke, Adam W Harley, and Katerina 2025.

Fragkiadaki. Tapip3d: Tracking any point in persis-

tent 3d geometry. *arXiv preprint arXiv:2504.14717*,

\[143\] Dingxi Zhang, Fangjinhua Wang, Marc Pollefeys, *puter Vision*, pages 343–362. Springer, 2026.

and Haofei Xu. Megaflow: Zero-shot large displace-

ment optical flow. In *European Conference on Com-*

\[144\] Yuchen Zhang, Nikhil Keetha, Chenwei Lyu, Bhuwith flow. *arXiv preprint arXiv:2506.09278*, 2025.

van Jhamb, Yutian Chen, Yuheng Qiu, Jay Karhade,

Shreyas Jha, Yaoyu Hu, Deva Ramanan, et al. Ufm:

A simple path towards unified dense correspondence

Agentic Geometric Perception

\[145\] Yiwen Zhang, Joseph Tung, Ruojin Cai, David Fouhey, and Hadar Averbuch-Elor. Emergent extreme-view geometry in 3d foundation models. In *Proceedings of the IEEE/CVF Conference on* *Computer Vision and Pattern Recognition*, pages 36411–36421, 2026.

\[146\] Yulong Zheng, Zicheng Jiang, Shengfeng He, Yandu Sun, Junyu Dong, Huaidong Zhang, and Yong Du. Nexusgs: Sparse view synthesis with epipolar depth priors in 3d gaussian splatting. In *Proceedings of the* *IEEE/CVF Conference on Computer Vision and* *Pattern Recognition*, 2025.

\[147\] Ziwei Zheng, Minghao Yang, Jack Hong, Chenxiao Zhao, Guohai Xu, Le Yang, and Chao Shen. Deepeyes: Incentivizing “thinking with images" via reinforcement learning. In *International Conference* *on Learning Representations*, pages 126775–126798, 2026.

\[148\] Kaichen Zhou, Jia-Xing Zhong, Sangyun Shin, Kai Lu, Yiyuan Yang, Andrew Markham, and Niki Trigoni. Dynpoint: Dynamic neural point for view synthesis. *Advances in Neural Information Process-* *ing Systems*, 36:69532–69545, 2023.

\[149\] Jie Zhu, Girish Chandar Ganesan, and Xiaoming Liu. Depthagent: Towards better universal depth estimation via sample-wise expert selection. *arXiv* *preprint arXiv:2605.23281*, 2026.

\[150\] Zehao Zhu, Zhiwen Fan, Yifan Jiang, and Zhangyang Wang. Fsgs: Real-time few-shot view synthesis using gaussian splatting. In *European* *Conference on Computer Vision*. Springer, 2024.

## Footnotes

**6D Object Pose** Smoke hides the upper half of the object, so the visible region is not its full extent.

**2D Point Tracking** The camera turns to the counter for a long time, and the rug has a repeated pattern.
