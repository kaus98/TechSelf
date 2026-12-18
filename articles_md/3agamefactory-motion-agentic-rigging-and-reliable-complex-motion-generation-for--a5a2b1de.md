---
title: "3AGameFactory-Motion: Agentic Rigging and Reliable Complex Motion Generation for Diverse 3D Assets"
source: "Hugging Face Daily & Monthly Papers"
source_id: "huggingface-papers"
category: "paper"
url: "https://arxiv.org/pdf/2611.30013"
author: ""
published: "2026"
fetched_at: "2026-12-17T10:29:58+00:00"
tags: []
---

# 3AGameFactory-Motion: Agentic Rigging and Reliable Complex Motion Generation for Diverse 3D Assets

_Original: https://arxiv.org/pdf/2611.30013_

Bohan Zeng1 Kaixin Zhu2 Yifan Yang3 Dongge Yu1 Zihao Wu1 Yifan Dai4

Zhou Liu1 Junbo Niu1 Xiaochen Ma5 Shiran Ge6 Zimo Meng1 Junzhu Liang1

Huanyao Zhang1 Jinhang Liu1 Tianqi Xiao1 Jinhao Zhang7 Tianyi Bai7 Zeno Zeng7

Penghao Zhao7 Yuanbo Peng7 Key Zhang7 Wentao Zhang1

1Peking University 2Nanyang Technological University 3Northeastern University

4Shanghai Jiao Tong University 5The Hong Kong University of Science and Technology

6Institute of Automation, Chinese Academy of Sciences 7Tencent Hunyuan

bhzeng25@stu.pku.edu.cn, wentao.zhang@pku.edu.cn

Code: `https://github.com/OpenDCAI/GameFactory-3A`

**0–1 s: fall; after 0.6 s: spread wings;** **1 s: kneel; 1–2 s: hold; 2–3 s: fold wings.**

**Rise and circle once in the air;**

## dive and land front feet first,

**with seven tails spread.**

**2.2 s: left punch, right punch,**

**0–1.5 s: climb to h**0 **+ 4L; 1.5–2.5 s:**

**then a spinning back kick.**

**dive; 2.5–3 s: pull up; 3–4 s: glide.**

**Bend into a C, flick the tail,** **and swim away in the opposite direction.**

**Keep the hull still and sweep the turret** **a full circle, raising the barrel each quarter turn.**

***Figure 1.** Overview of rigging and instruction-driven animation for diverse 3D assets.*

## Abstract

*Animating arbitrary 3D assets from instructions requires* *both structural inference and motion control, yet existing* *motion benchmarks mostly cover conventional human or* *animal skeletons with simple instructions. We introduce Di-* *vDynBench, which evaluates rigging and motion generation* *across six morphology categories, with instructions requir-* *ing multi-phase part coordination and explicit timing, an-* *gle, repetition, and trajectory constraints. With large lan-* *guage models, we systematically compare three common* *paradigms: specialized motion generation, video genera-* *tion followed by motion recovery, and direct agent-driven* *generation. We analyze their control capabilities, cross-* *morphology adaptability, and generation costs. Guided by* *this comparison, we propose an Agentic Motion Framework* *in which an agent writes compact parametric skeleton and*

*motion programs, and a deterministic executor performs* *rigging, kinematic solving, and geometric correction. Com-* *pact parameter control reduces generation overhead and* *improves rigging reliability and motion-control accuracy,* *providing practical guidance for deploying complex 3D mo-* *tion generation.*

## 1. Introduction

Recent motion generation models \[9, 19, 22, 33\] can synthesize natural and fluent motion from text, yet their controllability remains limited. Given a long-horizon instruction such as “raise the left wing to 60 degrees within two seconds, flap three times, then glide and land,” they rarely complete every phase in order or meet the specified timing, angle, and repetition requirements. Moreover, they are typi-

*Table 1. Three LLM-based paradigms for complex 3D motion generation. ✓, △, and ×indicate a relative strength, partial support, and a key limitation, respectively.*

Complex-shape Fine-grained Natural Low Representative Strategy cost motion generation control methods / combinations

Paradigm

LLM + specialized motion generator

Motion-Agent \[36\]; motion models such as MoMask \[9\] and UniMate \[19\]

Decomposes complex instructions into motion segments synthesized by specialized models

LLM + video generation and motion recovery

Seedance 2.0 \[29\] and Kling- Omni \[14\] generate video; DuoMo \[34\] and GENMO \[16\] recover human motion

Plans video motion, recovers part movement from the generated video, and retargets it to a 3D asset

Claude Opus 5.5, GPT-6; Uses spatiotemporal reasoning to GenRA \[49\] generate motion programs or joint keyframes

Direct LLM motion generation

cally trained on limited datasets, leaving generalization and complex-instruction handling limited, whereas real 3D assets range from multipeds and axial bodies to winged creatures, mixed-limb characters, and mechanical structures. Existing motion benchmarks share these assumptions, covering conventional skeletons with relatively simple instructions. Large language models (LLMs) offer a way to handle such complex instructions, and current systems use them in three ways (Table 1). A common practice is to let the LLM split the instruction into segments for a specialized motion generator; the result looks natural and is cheap to produce, but remains bound to the generator’s skeleton and coarse semantics. Another route has the LLM plan a video, from which 3D motion is recovered and retargeted. Video models bring strong visual priors, but generation is expensive, recovery models are developed mainly for humans, and pre-cise timing and amplitude are often lost along the way. The LLM can also write motion itself through spatiotemporal reasoning, which adapts to arbitrary structures and allows fine-grained control; however, frame-by-frame joint outputs consume many tokens and lack kinematic constraints. To compare these paradigms under diverse morphologies and complex instructions, we introduce *DivDynBench*, which evaluates rigging and motion generation across six morphology categories: humanoid, multiped, axial, winged, mixed-limb, and mechanical. Its text instructions and numeric constraints require multi-phase part coordination and explicit timing, angle, repetition, and trajectory control. The evaluation separates textual semantic compliance from program-verified numeric accuracy, and further assesses phase completeness, morphology fit, and animation quality. On this benchmark, we systematically analyze the control capabilities, cross-morphology adaptability, and generation costs of the three paradigms. The comparison shows that direct agent-driven generation holds the most promise for cross-morphology adaptability and fine-grained control, but outputting every joint

![Equation 1](assets/3agamefactory-motion-agentic-rigging-and-reliable-complex-motion-generation-for--a5a2b1de/eq-01.png)

![Equation 2](assets/3agamefactory-motion-agentic-rigging-and-reliable-complex-motion-generation-for--a5a2b1de/eq-02.png)

![Equation 3](assets/3agamefactory-motion-agentic-rigging-and-reliable-complex-motion-generation-for--a5a2b1de/eq-03.png)

coordinate frame by frame is costly and difficult, and the lack of bone-length and contact constraints makes the motion prone to interpenetration and hard to control. We therefore propose an Agentic Motion Framework. The agent first divides the instruction into motion phases and timing, and then selects key parts and end-effectors and plans their trajectories and targets in each phase. Next, the executor obtains full-body poses through kinematic solving and corrects interpenetration and ground contact using the deformed mesh. Finally, the exported animation is validated. Because the agent writes only a small set of semantic parameters, this pipeline reduces generation overhead and improves rigging reliability and motion-control accuracy. Our contributions are as follows:

- We analyze complex instruction-driven motion generation for diverse 3D assets, a task that requires multi-part coordination, multi-phase execution, and numeric control. And we summarize three common LLM-assisted paradigms.

- We propose *DivDynBench*, a benchmark covering six morphology categories. It evaluates rigging and complex motion generation, using visual scoring and program verification to measure instruction compliance, phase completeness, morphology fit, and animation quality.

- We compare the three paradigms on this benchmark in terms of control, cross-morphology adaptability, and generation cost. Based on this, we design an Agentic Motion Framework that improves rigging and motion generation.

Relevant methods for dynamic generation and fine-tuning will be integrated into **HyForge**.

## 2. Related Works

**2.1. 3D and 4D Generation**

3D and 4D content generation has become an active research area. Early zero-shot training methods \[21, 27, 35, 51\] optimize individual assets with pretrained 2D diffusion priors, improving fidelity, diversity, and image-guided ap-

pearance control. Image-conditioned feed-forward reconstruction and editing methods \[11, 26, 57\] greatly reduce per-asset generation time. Hunyuan3D 1.0 \[46\] combines multiview diffusion with feed-forward reconstruction for high-quality asset creation. Subsequent 3D generative models \[40, 56\] improve geometric detail and appearance, while approaches using 3D latent diffusion and sparse representations \[37, 38\] advance high-resolution shape generation. For dynamic content, 4D reconstruction methods \[43, 45\] recover scenes from multiview videos, achieving highfidelity, real-time novel-view synthesis and robust reconstruction under wide-range movements and scene changes. Diffusion-based generative methods \[3, 23\] synthesize dynamic assets, L4GM \[24\] enables feed-forward reconstruction from monocular video, and Animate3D \[13\] animates existing assets with multiview video diffusion. These advances improve visual quality and efficiency, but visual realism alone does not ensure execution of complex instructions involving coordinated parts, ordered phases, and pre-cise motion constraints.

### 2.2. Agentic Generation

To handle more complex and precise 3D and 4D generation requests, recent methods introduce language-model agents for planning, tool use, and iterative refinement. Holodeck \[47\] translates language into asset selection and spatial constraints for environment construction, and SceneCraft \[12\] generates Blender code from scene graphs and refines rendered scenes through visual feedback. Agentic 4D scene composition methods \[41, 50\] decompose multi-object scenes into trajectory-planned components and model geometry-aware temporal transitions between them. Beyond single-scene construction, world-model unified methods \[5, 10, 20, 39, 52\] combine agent planning, generation, and feedback to construct explorable 3D worlds and playable gaming worlds, argue for moving beyond injecting world knowledge into isolated tasks toward a uni-fied framework, and provide standardized codebases and definitions for such advanced world models. Recent coding models such as GPT-6 Astra and Claude Opus 5.5 also demonstrate strong interactive 3D scene-building capabilities in reported AA-3D and professional-environment evaluations \[2, 6, 7\]. However, constructing visually rich dynamic scenes remains distinct from generating precise, instruction-following motion for avatars with diverse articulated structures.

### 2.3. Avatar Motion Generation

Motion generation methods explore diffusion-based modeling \[30\] and discrete motion representations \[9, 53\]. Textmotion datasets \[8, 48\] support language-conditioned human and animal motion, while methods \[15, 19, 32\] extend generation across diverse skeletons. Kimodo \[22\] ad-

*Table 2. Comparison of motion benchmarks by test size, subjects, and instruction type.*

Benchmark Cases Subjects Instruction type AnimalML3D \[48\] 318 Animal (SMAL) Short descriptive M-Bench \[17\] 450 Human Long descriptive T2MBench \[44\] 1,025 Human Multi-stage descriptive + numeric pose ArtiMo \[58\] 225 Articulated objects Phase-ordered joint commands **axial, winged,** **mixed-limb, mechanical**

## Multi-phase descriptive + timed

## 850 Humanoid, multiped, DivDynBench

## numeric

vances constrained human motion generation, and Motion- Bricks \[33\] combines a modular latent generative model with smart primitives for real-time locomotion and interaction control. Video-to-motion recovery methods \[16, 28, 34\] instead recover 3D motion from video for retargeting. Animating a given mesh also requires rigging and motion transfer. Automatic rigging methods \[18, 42, 54\] infer skeletons and skinning, while Puppeteer \[25\] connects rigging with video-guided animation. Neural Kinematic Networks \[31\] transfer motion across body proportions, and Skeleton-Aware Networks \[1\] support retargeting between different but homeomorphic skeletons. Agent-driven animators \[49, 58\] require pre-rigged or URDF-articulated assets and do not handle long multi-joint limbs. Despite these advances in control and skeletal coverage, reliably executing long-horizon, multi-part instructions on nonstandard skeletons remains challenging. Recent benchmarks \[17, 44\] examine instruction following and motion quality, while *DivDynBench* evaluates rigging and complex text/numeric motion across diverse morphologies.

## 3. DivDynBench

*DivDynBench* follows a common 3D asset import workflow: its inputs are readable GLB assets, rather than groundtruth motion clips on a standardized human skeleton. We define a rigging task starting from a raw mesh and an instruction-driven motion task using either a predicted rig or a provided reference rig.

### 3.1. Asset Collection and Morphology Coverage

To reflect practical user workflows, we collect outputs from 3D generative models, basic shapes downloaded directly from the internet, and assets from engine libraries. These cover humanoids, multipeds, axial bodies, winged creatures, mixed-limb characters, and articulated mechanical objects. Each asset is organized as a self-contained GLB with a manually designed skeleton and skinning weights as rigging ground truth. The 50 assets and their associated 850 motion tasks are shown in Fig. 2. Table 2 compares motion-generation case counts, morphology coverage, and task complexity. *DivDynBench* pro-

![Figure 2](assets/3agamefactory-motion-agentic-rigging-and-reliable-complex-motion-generation-for--a5a2b1de/figure-01.png)

*Figure 2. Overview of *DivDynBench*. The left panel displays white-mesh renderings of all 50 assets. The center panel compares the 428 text and 422 numeric instructions, while the right panel shows how the 850 motion tasks are distributed across six asset categories.*

![Figure 3](assets/3agamefactory-motion-agentic-rigging-and-reliable-complex-motion-generation-for--a5a2b1de/figure-02.png)

*Figure 3. Representative text (a) and numeric (b) tasks in *Div-* *DynBench*. Each example shows the asset and an abbreviated instruction, together with test targets and selected evaluation requirements withheld from the generator. The numeric example requires coordinated limb motion, a head-to-tail body wave, and synchronized touchdown.*

vides a rich collection of motion test cases with the broadest skeletal-morphology coverage among the compared benchmarks. Its challenging instructions demand coordinated multi-part motion, ordered multi-phase execution, and pre-cise adherence to temporal and numerical constraints.

### 3.2. Task Construction and Instruction Types

Each task pairs an asset with a motion instruction, itemized scoring criteria, and structured rules. Text tasks emphasize part coordination, action order, and phases. Numeric tasks additionally specify timing, angles, displacements, repetition counts, or tolerances, with pre-reviewed check specifications. The text task in Fig. 3(a) uses mainly qualitative descriptions rather than specifying every motion parameter pre-cisely. Its combined requirements for multi-part coordination and multi-stage execution test whether a model can translate compositional semantics into complete actions. Numeric tasks instead test precise adherence to specified angles, displacements, and timing, rather than merely generating semantically similar motion. Fig. 3(b) illustrates requirements on displacement, rhythm, and synchrony.

### 3.3. Evaluation Metrics

We evaluate structural inference and motion control through rigging and motion generation metrics. Evaluation combines programmatic measurements of geometry, motion, and numeric constraints with rubric-based visual scoring by a multimodal language model.

**Rigging.** Rigging evaluation metrics include Source Fidelity, J2J, mIoU, Joint validity, Edge p99, and Rigid RMS. Source Fidelity measures the proportion of valid rigs that keep the source mesh, while J2J and mIoU measure jointposition error and skinning segmentation agreement against manually designed ground truth. Joint validity measures the fraction of joints inside or near the mesh surface. Edge p99 and Rigid RMS measure edge-length changes under standard poses and non-rigid distortion of mechanical parts, respectively. All are computed programmatically.

**Motion.** Motion evaluation metrics include Semantic, Accuracy, Completeness, Morphology, Quality, Aesthetics, and Overall. Semantic assesses text instruction following against the scoring rubric, while Accuracy measures numeric constraint satisfaction programmatically. Completeness assesses phase order and completion through visual scoring for text tasks and programmatic checks for numeric tasks. Morphology and Aesthetics use visual scoring, with additional programmatic constraints on Morphology. Quality is computed from penetration, foot sliding, deformation, and smoothness tests. Scores are out of 100, and Overall is a weighted score computed per case. **Metric definitions** **and scoring details are provided in the supplementary** **material.**

## 4. Agentic Motion Framework

Generating joint coordinates for diverse skeletons is costly and difficult to control, often causing interpenetration and

## (a) Agentic Rigging

## (b) Agentic Motion Generation

## Multi-view joint annotation

## Instruction

## Motion program

## 1 Time segmentation

*“Rear up on the* *hind legs, paw the* *air alternately*

phases

0s 0.45s 1.15s 2.3s 2.85s 3.6s

## Output: animated GLB

## 3 Key parameter setting

root pitch (°) over time

stand rise paw ×2 land settle

![Figure 4](assets/3agamefactory-motion-agentic-rigging-and-reliable-complex-motion-generation-for--a5a2b1de/figure-03.png)

*Figure 4. Agentic Motion Framework. The agent writes skeleton configurations and parametric motion programs; the executor reconstructs the skeleton, computes skinning weights, solves kinematics, and exports animations. A provided rig bypasses the rigging stage.*

*Table 3. Rigging of raw 3D assets (49 of 50 assets; one of two similarly shaped spiders is excluded). Source Fidelity is category-macro-averaged; mIoU and joint validity assign zero to failures. Rigid RMS applies only to mechanical assets.*

Source Fidelity (%)↑ J2J↓ mIoU↑ Joint validity↑ Edge p99 ↓ Rigid RMS↓ Method Puppeteer \[25\] 98.48 0.0707 0.2738 0.8631 0.5951 0.0509 **0.0168** SkinTokens \[55\] 15.43 0.0534 0.0632 0.1504 0.4401 UniRig \[54\] 13.92 0.0696 0.0469 0.1316 0.3852 0.0490 RigAnything \[18\] 15.43 0.0690 0.0579 0.1369 0.4078 0.0295 GPT6.1-sol 67.82 0.0749 0.2316 0.4048 0.2529 0.0569 **100.00** **0.0389** **0.4174** **0.9718** GPT6.1-sol + Ours 0.2534 0.0265 **0.2484** Claude-ops5.5 66.29 0.0565 0.2610 0.5920 0.0415 **100.00** Claude-ops5.5 + Ours 0.0410 0.3846 0.9209 0.2493 0.0209

foot sliding. We instead let a vision-language agent write compact skeleton configurations and parametric motion programs, which a deterministic executor turns into rigs or animations, as shown in Fig. 4. Given a mesh M = (V, F) and instruction I, their interfaces are

![Equation 4](assets/3agamefactory-motion-agentic-rigging-and-reliable-complex-motion-generation-for--a5a2b1de/eq-04.png)

![Equation 5](assets/3agamefactory-motion-agentic-rigging-and-reliable-complex-motion-generation-for--a5a2b1de/eq-05.png)

Here, A and X denote the agent and executor. The agent observes calibrated asset views OM, or views with rig information OR, to write rigging configuration S and parametric motion program P. The executor produces rig R and animation Y . A provided rig sets R = Rin and bypasses rigging.

### 4.1. Agentic Rigging

**Skeleton construction.** In the rigging stage of Fig. 4(a), the agent identifies parts in calibrated views, annotates joints, and connects them into bone chains. The executor reconstructs 3D joint positions from these annotations and builds the specified hierarchy. Part-to-joint mappings associate instruction terms with the asset’s actual structure, without assuming a fixed human skeleton.

**Skinning** **and** **validation.** The executor computes distance-based skinning weights and smooths them within geodesically gated neighborhoods to limit influence across separate appendages. The agent can restrict influences by part and assign rigid components to individual bones. The rig is then reloaded and checked with probe deformations **Detailed** to guide skeleton and skinning refinement. **formulations** **are** **provided** **in** **the** **supplementary** **material.**

### 4.2. Agentic Motion Generation

Fig. 4(b) outlines how the agent plans phase timing, selects the parts to move, and specifies their trajectories and targets. These decisions form a compact program:

![Equation 6](assets/3agamefactory-motion-agentic-rigging-and-reliable-complex-motion-generation-for--a5a2b1de/eq-06.png)

![Equation 7](assets/3agamefactory-motion-agentic-rigging-and-reliable-complex-motion-generation-for--a5a2b1de/eq-07.png)

Here, T, f specify duration and frame rate, H, K specify phase windows and key events, and ξ configures refinement. Root control R0 applies operator o0 with parameters κ0 to root j0. For each part p ∈Q, Pp specifies a joint chain Γp, operator op, motion parameters κp, and contact windows Wp.

*Table 4. Motion generation on reference rigs across six asset categories (428 text and 422 numeric cases; per-case mean, out of 100). Semantic measures text compliance, while Accuracy measures program-verified numeric accuracy. Cost is the per-case generation cost in USD. Bold denotes the best value within each paradigm.*

![Table 5](assets/3agamefactory-motion-agentic-rigging-and-reliable-complex-motion-generation-for--a5a2b1de/table-01.png)

*Table 5. Motion generation on humanoid assets (90 text and 90 numeric cases; per-case mean, out of 100). Bold denotes the best value within each paradigm.*

Semantic↑ Accuracy↑ Completeness↑ Morphology↑ Quality↑ Aesthetics↑ Overall↑ Method *Specialized motion generation* GPT6.1-sol + MoMask \[9\] 7.00 4.08 5.42 43.17 30.24 47.56 20.23 Claude-ops5.5 + MoMask \[9\] 10.83 7.33 8.42 43.53 46.64 44.44 25.17 **52.33** **38.05** **45.82** **55.77** **51.96** **53.48** **49.09** Claude-ops5.5 + MotionBricks \[33\] *LLM + video generation and motion recovery* **7.68** **8.73** **39.23** **18.80** Seedance 2.5 \[4\] + DuoMo \[34\] 10.59 18.54 32.58 **12.15** **25.97** **37.96** Seedance 2.5 \[4\] + GenMo \[16\] 4.94 8.15 29.01 18.05 *Direct LLM motion generation* **54.67** **58.03** **58.00** **59.37** **58.88** **52.69** **57.27** Claude-ops5.5 + Ours

**Phase timing.** The agent sets phase boundaries and repetition counts to organize action order and rhythm. A control curve within phase \[ah, bh\] uses local progress. For an end-point transition,

![Equation 8](assets/3agamefactory-motion-agentic-rigging-and-reliable-complex-motion-generation-for--a5a2b1de/eq-08.png)

![Equation 9](assets/3agamefactory-motion-agentic-rigging-and-reliable-complex-motion-generation-for--a5a2b1de/eq-09.png)

Here, c0 h, c1 hare endpoint values and eh controls easing. Phase duration and easing determine transition speed, while count or frequency parameters control repeated actions.

**Part trajectories and targets.** Using the rig’s part mappings, the agent assigns motion to the relevant chains and Root parameters κ0 describe global disend-effectors. placement and orientation, while part parameters κp specify target positions, angles, or trajectories over the planned phases. Contact windows identify when an end-effector should remain anchored. This separates global motion from local coordination and allows edits to individual phases or parts.

**Chain solving.** Existing agent-driven methods \[49, 58\] depend on pre-built rigged USD or URDF assets and set joint values one by one, which scales poorly to long limbs such as tails and tentacles. Our end-effector operator instead bends a whole chain by one scalar distributed through

per-joint weights, so the agent shapes the motion of an entire chain of any length by adjusting only its end-effector trajectory through timed keys, contacts, and gait cycles, which supports complex motion on diverse chains. Each joint is placed at its parent’s position plus its rotated bone vector, so bone lengths never change. For an unreachable target, the bend stays within joint limits, the chain reaches the closest attainable distance while still pointing at the target, and the residual is passed to refinement. **Due to space** **limits, detailed formulations are provided in the supple-** **mentary material.**

**Execution and validation.** The executor is a parameterized Python program, *independent of our evaluation* *pipeline*, invoked directly by the agent as a tool. It solves joint poses with inverse and forward kinematics, deforms the mesh through skinning, and revises the input parameters based on mesh feedback to reduce penetration, contact errors, and end-effector deviations.

## 5. Experiments

We evaluate rigging and motion generation separately. Motion metrics such as morphology fit, penetration, foot sliding, and deformation are computed on the skinned mesh, so a predicted rig would entangle rigging failures with motionplanning failures. We therefore assess rigging from raw meshes and evaluate motion on a provided reference rig, so that motion scores reflect instruction following and kine-

## claude-

claude-

**GPT6.1-sol** Puppeteer SkinTokens UniRig RigAnything GPT6.1-sol

**ops5.5** **+ Ours**

ops5.5

## + Ours

## claude-

claude-

**GPT6.1-sol** Puppeteer SkinTokens UniRig RigAnything GPT6.1-sol

**ops5.5** **+ Ours**

ops5.5

## + Ours

*Figure 5. Comparison of skeletons, skinning weights, and probe poses for the same 3D asset.*

*The man does a martial-arts combo, a left punch, a right punch and a spinning back kick in sequence, total duration 2.2 s.*

**Claude-ops5.5 + Ours** Claude-ops5.5 GPT6.1-sol + MoMask GPT6.1-sol + DuoMo

## Unnatural motion, self-penetration

## No spin or back kick

## No punches

*The scorpion monster crawls half a circle around a target, its stinger always aimed at the centre, stabbing down toward the centre twice in a row on the way, its pincers open and facing the centre.*

![Figure 7](assets/3agamefactory-motion-agentic-rigging-and-reliable-complex-motion-generation-for--a5a2b1de/figure-05.png)

![Figure 6](assets/3agamefactory-motion-agentic-rigging-and-reliable-complex-motion-generation-for--a5a2b1de/figure-04.png)

*Figure 7. Comparison between user-study ratings and GPT6.1-sol scores used in this paper.*

matic control alone. End-to-end results that animate pre-dicted rigs are reported in the supplementary material.

### 5.1. Compared Methods and Scoring

For rigging, we compare specialized rig methods \[18, 25, 54, 55\] with GPT6.1-sol and Claude-ops5.5 writing skeleton configurations directly. For both rigging and motion, the same base agent with and without the Agentic Motion

Claude-ops5.5 + UniMate

*the same setup and a comparable num-* as its skill-free counterpart, so the pair is *fair*. : an LLM driving a specialized generator \[19\], instructions shows which route can actually satisfy multi-phase and numeric requirements on diverse morphologies. Humanoid-only methods \[9, 16, 33, 34\] are compared separately on the humanoid subset.

Rigging metrics are computed programmatically against the manually designed ground truth. For motion, every result is exported as an animated GLB on the reference rig, rendered from fixed views, and scored with the rubricbased and programmatic metrics of *DivDynBench* on a 0- 100 scale. Semantic and Accuracy average text and numeric

cases, respectively, while the other dimensions and the percase weighted Overall average all applicable cases, with invalid cases counted as zero. Generation receives only the source asset, the instruction, and, for motion, the reference rig, and all evaluation materials are fixed before generation.

### 5.2. Rigging Evaluation

Table 3 shows that equipping both agents with the Agentic Motion Framework makes them reliable at rigging raw assets, and the gains in Source Fidelity, J2J, mIoU, and joint validity are clearly visible. SkinTokens, UniRig, and Rig- Anything all process the input mesh, so their outputs differ from the source mesh that the rig must drive, which leads to their low Source Fidelity. Puppeteer keeps the mesh but still trails on J2J, mIoU, and joint validity. Edge p99 is essentially unchanged and Rigid RMS improves toward the best specialized value, so the gains do not come at the cost of larger deformation. Fig. 5 shows the skeletons predicted for a nine-tailed fox and a door in front, side, and top views. On the fox, the specialized methods produce sparse skeletons concentrated on the trunk and legs and leave most tails unrigged. GPT6.1- sol alone places several chains outside the mesh, most visibly beyond the tails in the top view, and Claude-ops5.5 alone again misses most tails. With the Agentic Motion Framework, both agents grow a separate chain into each tail while keeping the legs, head, and spine inside the body, and the skeleton stays consistent across all three views. On the door, the baselines draw diagonal bones across the panel or, in the case of UniRig, a humanoid-like tree, whereas with the framework the agents place the main bone along the hinge edge and a short bone at the handle, which matches the door’s rigid articulation and explains the lower Rigid RMS. These gains come from multimodal observation. The agent labels each joint in the view where the part is clearest, such as the top view for separating tails and the side view for the legs, and the executor fuses these labels into a 3D skeleton that follows the asset’s actual morphology rather than a template.

### 5.3. Motion Generation Evaluation

Table 4 shows that the three paradigms differ mainly in controllability. Specialized generators and video recovery produce plausible poses but rarely satisfy the ordered phases and numeric targets, since text segments or generated videos cannot impose a required angle. Direct LLM generation can instead design motion according to the specified angles, but its results vary strongly across agents. The Agentic Motion Framework makes such angle-based design stable by attaching root orientation, joint rotations, and end-effector targets to key events in the program, and the table shows clear gains for both agents, especially in Accuracy, Quality, and Overall. The comparison also shows that

direct LLM generation is very economical, and using our framework lowers its cost further. The supplementary material compares against a variant without chain solving and against ArtiMo \[58\], whose articulation model is more restricted. To examine humanoid-specific motion generators, we compare MoMask, MotionBricks, and video-based recovery on the humanoid subset in Table 5. MoMask and the recovery methods still score below 26 overall even on this familiar morphology, showing that segment-level prompting and recovered video motion do not enforce the full instruction or its angles. MotionBricks deserves separate attention because it supports trajectory guidance. When a Claudeops5.5 agent supplies structured IK targets and trajectories, it reaches 49.09 overall and leads all seven columns among the specialized generators. This large gain over MoMask shows that letting an agent plan trajectories while a specialized module solves them is an effective division of labor, although MotionBricks itself remains limited to humanoid skeletons. Claude-ops5.5 + Ours follows the same division of labor, but supports arbitrary skeletons and controls rhythm through explicit phases and key events, raising the score further to 57.27 on the same subset. This supports separating parametric program authoring from deterministic execution. Fig. 6 shows key poses for two instructions. The humanoid must throw a left punch, a right punch, and a spinning back kick in sequence within 2.2 s. Claude-ops5.5 + Ours raises its guard, throws both punches, turns its back during the spin, extends the leg backward for the kick, and recovers. Claude-ops5.5 without the framework produces unnatural poses with self-penetration. GPT6.1-sol + Mo- Mask stays in guard and crouch poses with neither spin nor back kick, and GPT6.1-sol + DuoMo performs a high kick and a lunge but no punches. The two humanoid-specific pipelines thus each drop a phase of the sequence. The scorpion must crawl half a circle around a target and stab toward the centre twice on the way. Claude-ops5.5 + Ours follows a half-circle root path and lowers its stinger forward to stab. Claude-ops5.5 without the framework follows a similar path, yet its stinger stays curled upward and never stabs, showing that direct generation can capture the global trajectory but loses the local part motion. The Seedance-based recovery and UniMate move the root only along a short zigzag or hooked segment, and the body stays in place instead of circling the target. In both examples, explicit phase timing, root trajectories, and part targets in the motion program let the agent satisfy the global path and the local actions together.

### 5.4. User Study

To verify the reasonableness of scoring with GPT6.1-sol, we conduct a user study in which 30 volunteers rate each

result on Semantic, Completeness, Morphology, and Aesthetics for GPT6.1-sol + UniMate, Seedance 2.5 + Claudeops5.5, and Claude-ops5.5 + Ours. The subjective score averages all four dimensions for text tasks, and only Morphology and Aesthetics for numeric tasks, whose Accuracy and Completeness are computed programmatically. As shown in Fig. 7, the volunteer ratings follow the same trend as the LLM scores on both tasks and rank the three methods in the same order, confirming the reasonableness of the original scoring.

## 6. Conclusion

We find that LLMs can already animate 3D assets directly from complex instructions, but not reliably. Rigging and complete multi-phase motion succeed only intermittently, with large variation across agents and morphologies. Existing benchmarks, built around conventional skeletons and *DivDyn-* simple prompts, do not expose this instability. *Bench* closes that gap across six morphology categories. Comparing three LLM-based paradigms, we find specialized models efficient but skeleton-bound, video generation with motion recovery visually strong yet imprecise in timing and amplitude, and direct LLM-agent generation comparatively the most viable, though still unstable. Our Agentic Motion Framework, which couples agent-authored parametric programs with deterministic rigging and kinematics, markedly improves rigging quality and the controllability and stability of motion generation using the same base agents. We hope the benchmark and framework support the deployment of instruction-driven animation for diverse 3D assets.

## LLM Usage Statement

Large language models (LLMs) were used as generalpurpose writing assistants for this manuscript, performing language polishing and grammar checking through Codex, an LLM-based coding agent. They did not contribute to research ideation, method design, experimental implementation, data analysis, result interpretation, or the drafting of substantive content. All scientific content, claims, and conclusions were conceived and written by the authors, who reviewed every LLM-suggested edit and take full responsibility for the paper. The use of LLM agents as subjects of evaluation in our benchmark and framework is part of the research itself and is described in this paper.

## References

\[1\] Kfir Aberman, Peizhuo Li, Dani Lischinski, Olga Sorkine- Hornung, Daniel Cohen-Or, and Baoquan Chen. Skeletonaware networks for deep motion retargeting. *ACM Transac-* *tions on Graphics*, 2020. 3

\[2\] AlphaSignal Newsroom. Artificial analysis’ AA-3D ranks 21 ai models by 3d scenes they build. 3

\[3\] Sherwin Bahmani, Ivan Skorokhodov, Victor Rong, Gordon Wetzstein, Leonidas Guibas, Peter Wonka, Sergey Tulyakov, Jeong Joon Park, Andrea Tagliasacchi, and David B. Lindell. 4D-fy: Text-to-4d generation using hybrid score distillation sampling. In *CVPR*, 2024. 3

\[4\] ByteDance Seed Team. Seedance 2.5, 2026. 6

\[5\] DataFlow Team, Bohan Zeng, Daili Hua, Kaixin Zhu, Yifan Dai, Bozhou Li, Yuran Wang, Chengzhuo Tong, Yifan Yang, Mingkun Chang, Jianbin Zhao, Zhou Liu, Hao Liang, Xiaochen Ma, Ruichuan An, Junbo Niu, Zimo Meng, Tianyi Bai, Meiyi Qiang, Huanyao Zhang, Zhiyou Xiao, Tianyu Guo, Qinhan Yu, Runhao Zhao, Zhengpin Li, Xinyi Huang, Yisheng Pan, Yiwen Tang, Juanxi Tian, Yang Shi, Yue Ding, Xinlong Chen, Hongcheng Gao, Minglei Shi, Jialong Wu, Zekun Wang, Yuanxing Zhang, Xintao Wang, Pengfei Wan, Yiren Song, Mike Zheng Shou, and Wentao Zhang. Open- WorldLib: A unified codebase and definition of advanced world models. *arXiv preprint arXiv:2604.04707*, 2026. 3

\[6\] Hongcheng Gao, Hailong Qu, Yu Lei, Henghui Sun, Haoyang Li, Yipeng Wei, Naihao Xue, Xiaohan Yu, Zhuo Tao, Yihe Zang, Yajiao Wang, Jingyi Tang, Yi Li, Jingjing Zhou, Jie Luo, Bohan Zeng, Chengyu Shen, Hao Jiang, Chong Chen, Bowen Qu, Olive Huang, and Zeqiang Wang. EngiWorld: What can frontier agents deliver in *arXiv preprint* professional engineering environments? *arXiv:2609.37686*, 2026. 3

\[7\] Hongcheng Gao, Hailong Qu, Jingyi Tang, Jiahao Wang, Zihao Huang, Hengkang Qiao, Shihong Huang, Junming Yang, Yi Li, Hongyixuan Yuan, Wenjie Li, Bohan Zeng, Wenbo Li, Bo Wang, Jianhui Liu, Olive Huang, Haoyang Huang, Wentao Zhang, Guoqing Huang, Nan Duan, and Yinpeng Dong. SpatialWorld: Benchmarking interactive spatial reasoning *arXiv preprint* of multimodal agents in real-world tasks. *arXiv:2606.09669*, 2026. 3

\[8\] Chuan Guo, Shihao Zou, Xinxin Zuo, Sen Wang, Wei Ji,

Xingyu Li, and Li Cheng. Generating diverse and natural 3d human motions from text. In *CVPR*, 2022. 3 \[9\] Chuan Guo, Yuxuan Mu, Muhammad Gohar Javed, Sen Wang, and Li Cheng. MoMask: Generative masked modeling of 3d human motions. In *CVPR*, 2024. 1, 2, 3, 6, 7

\[10\] Chunchao Guo, Jinpeng Li, Yang Li, and Zilong Huang. WorldClaw: Agentic 3d open-world generation at scale. *arXiv preprint arXiv:2608.05248*, 2026. 3

\[11\] Yicong Hong, Kai Zhang, Jiuxiang Gu, Sai Bi, Yang Zhou, Difan Liu, Feng Liu, Kalyan Sunkavalli, Trung Bui, and Hao Tan. LRM: Large reconstruction model for single image to 3d. In *ICLR*, 2024. 3

\[12\] Ziniu Hu, Ahmet Iscen, Aashi Jain, Thomas Kipf, Yisong Yue, David A. Ross, Cordelia Schmid, and Alireza Fathi. SceneCraft: An llm agent for synthesizing 3d scenes as blender code. In *ICML*, 2024. 3

\[13\] Yanqin Jiang, Chaohui Yu, Chenjie Cao, Fan Wang, Weiming Hu, and Jin Gao. Animate3D: Animating any 3d model with multi-view video diffusion. In *NeurIPS*, 2024. 3 *arXiv*

\[14\] Kling Team et al. Kling-Omni technical report. *preprint arXiv:2512.16776*, 2025. 2

\[15\] Wonkwang Lee, Jongwon Jeong, Taehong Moon, Hyeon- Jong Kim, Jaehyeon Kim, Gunhee Kim, and Byeong-Uk Lee. How to move your dragon: Text-to-motion synthesis for large-vocabulary objects. In *ICML*, 2025. 3

\[16\] Jiefeng Li, Jinkun Cao, Haotian Zhang, Davis Rempe, Jan Kautz, Umar Iqbal, and Ye Yuan. GENMO: A generalist model for human motion. In *ICCV*, 2025. 2, 3, 6, 7

\[17\] Jing Lin, Ruisi Wang, Junzhe Lu, Ziqi Huang, Guorui Song, Ailing Zeng, Xian Liu, Chen Wei, Wanqi Yin, Qingping Sun, Zhongang Cai, Lei Yang, and Ziwei Liu. The quest for generalizable motion generation: Data, model, and evaluation. In *ICLR*, 2026. 3

\[18\] Isabella Liu, Zhan Xu, Yifan Wang, Hao Tan, Zexiang Xu, Xiaolong Wang, Hao Su, and Zifan Shi. RigAnything: Template-free autoregressive rigging for diverse 3d assets. *ACM Transactions on Graphics*, 2025. 3, 5, 7

\[19\] Linzhan Mou, Jiahui Lei, Zhiyang Dou, Chenyue Cai, Chaoyue Song, Adam Finkelstein, and Szymon Rusinkiewicz. UniMate: One unified model to animate diverse skeletons. In *SIGGRAPH Asia*, 2026. 1, 2, 3, 6, 7

\[20\] OpenDCAI. 3agamefactory: Open-source 3a game generation skills and asset framework. `https://github.com/` `OpenDCAI/GameFactory-3A`, 2026. Open-source software repository. 3

\[21\] Ben Poole, Ajay Jain, Jonathan T. Barron, and Ben Mildenhall. DreamFusion: Text-to-3d using 2d diffusion. In *ICLR*, 2023. 2

\[22\] Davis Rempe, Mathis Petrovich, Ye Yuan, Haotian Zhang, Xue Bin Peng, Yifeng Jiang, et al. Kimodo: Scaling controllable human motion generation. *arXiv preprint* *arXiv:2603.15546*, 2026. 1, 3

\[23\] Jiawei Ren, Liang Pan, Jiaxiang Tang, Chi Zhang, Ang Cao, Gang Zeng, and Ziwei Liu. DreamGaussian4D: Generative 4d gaussian splatting. *arXiv preprint arXiv:2312.17142*, 2023. 3

\[24\] Jiawei Ren, Kevin Xie, Ashkan Mirzaei, Hanxue Liang, Xi-

aohui Zeng, Karsten Kreis, Ziwei Liu, Antonio Torralba, Sanja Fidler, Seung Wook Kim, and Huan Ling. L4GM: Large 4d gaussian reconstruction model. In *NeurIPS*, 2024. 3

\[25\] Chaoyue Song, Xiu Li, Fan Yang, Zhongcong Xu, Jiacheng Wei, Fayao Liu, Jiashi Feng, Guosheng Lin, and Jianfeng Zhang. Puppeteer: Rig and animate your 3d models. In *NeurIPS*, 2025. 3, 5, 7

\[26\] Jiaxiang Tang, Zhaoxi Chen, Xiaokang Chen, Tengfei Wang, Gang Zeng, and Ziwei Liu. LGM: Large multi-view gaussian model for high-resolution 3d content creation. In *ECCV*, 2024. 3

\[27\] Yiwen Tang, Zoey Guo, Kaixin Zhu, Ray Zhang, Qizhi Chen, Dongzhi Jiang, Junli Liu, Bohan Zeng, Haoming Song, Delin Qu, et al. Are we ready for rl in text-to-3d generation? a progressive investigation. In *Proceedings of* *the IEEE/CVF Conference on Computer Vision and Pattern* *Recognition*, pages 3197–3207, 2026. 2

\[28\] Ye Tao, Yuxin Yao, Kendong Liu, Dapeng Wu, and Junhui Hou. SkelMo: Universal skeletal motion generation for 3d rigged shapes. In *ECCV*, 2026. 3

\[29\] Team Seedance et al. Seedance 2.0: Advancing *arXiv preprint* video generation for world complexity. *arXiv:2604.14148*, 2026. 2

\[30\] Guy Tevet, Sigal Raab, Brian Gordon, Yonatan Shafir, Daniel Cohen-Or, and Amit H. Bermano. Human motion diffusion model. In *ICLR*, 2023. 3

\[31\] Ruben Villegas, Jimei Yang, Duygu Ceylan, and Honglak Lee. Neural kinematic networks for unsupervised motion retargetting. In *CVPR*, 2018. 3

\[32\] Miaowei Wang, Qingxuan Yan, Zhi Cao, Yayuan Li, Oisin Mac Aodha, Jason J. Corso, and Amir Vaxman. BiMotion: B-spline motion for text-guided dynamic 3d character generation. In *CVPR*, 2026. 3

\[33\] Tingwu Wang, Olivier Dionne, Michael De Ruyter, David Minor, Davis Rempe, Kaifeng Zhao, Mathis Petrovich, Ye Yuan, Chenran Li, Zhengyi Luo, Brian Robison, Xavier Blackwell, Bernardo Antoniazzi, Xue Bin Peng, Yuke Zhu, and Simon Yuen. MotionBricks: Scalable real-time motions with modular latent generative model and smart primitives. *ACM Transactions on Graphics*, 2026. 1, 3, 6, 7

\[34\] Yufu Wang, Evonne Ng, Soyong Shin, Rawal Khirodkar, Yuan Dong, Zhaoen Su, Jinhyung Park, Kris Kitani, Alexander Richard, Fabian Prada, and Michael Zollhofer. DuoMo: Dual motion diffusion for world-space human reconstruction. In *CVPR*, 2026. 2, 3, 6, 7

\[35\] Zhengyi Wang, Cheng Lu, Yikai Wang, Fan Bao, Chongxuan Li, Hang Su, and Jun Zhu. ProlificDreamer: High-fidelity and diverse text-to-3d generation with variational score distillation. In *NeurIPS*, 2023. 2

\[36\] Qi Wu, Yubo Zhao, Yifan Wang, Xinhang Liu, Yu-Wing Tai, and Chi-Keung Tang. Motion-Agent: A conversational framework for human motion generation with llms. In *ICLR*, 2025. 2

\[37\] Shuang Wu, Youtian Lin, Feihu Zhang, Yifei Zeng, Jingxi Xu, Philip Torr, Xun Cao, and Yao Yao. Direct3D: Scalable image-to-3d generation via 3d latent diffusion transformer. In *NeurIPS*, 2024. 3

\[38\] Shuang Wu, Youtian Lin, Feihu Zhang, Yifei Zeng, Yikang Yang, Yajie Bao, Jiachen Qian, Siyu Zhu, Xun Cao, Philip Torr, and Yao Yao. Direct3D-S2: Gigascale 3d generation made easy with spatial sparse attention. In *NeurIPS*, 2025. 3

\[39\] Wei Wu, Ziyang Xu, Zeyu Zhang, Yang Zhao, and Hao Tang. Code2Games: Enabling coding agents for gaming world generation. *arXiv preprint arXiv:2610.05033*, 2026.

\[40\] Jianfeng Xiang, Zelong Lv, Sicheng Xu, Yu Deng, Ruicheng Wang, Bowen Zhang, Dong Chen, Xin Tong, and Jiaolong Yang. Structured 3d latents for scalable and versatile 3d generation. In *CVPR*, 2025. 3

\[41\] Dejia Xu, Hanwen Liang, Neel P. Bhatt, Hezhen Hu, Hanxue Liang, Konstantinos N. Plataniotis, and Zhangyang Wang. Comp4D: Llm-guided compositional 4d scene generation. In *WACV*, 2026. 3

\[42\] Zhan Xu, Yang Zhou, Evangelos Kalogerakis, Chris Landreth, and Karan Singh. RigNet: Neural rigging for articulated characters. *ACM Transactions on Graphics*, 2020. 3

\[43\] Zhen Xu, Sida Peng, Haotong Lin, Guangzhao He, Jiaming Sun, Yujun Shen, Hujun Bao, and Xiaowei Zhou. 4K4D:

Real-time 4d view synthesis at 4k resolution. In *CVPR*, 2024. 3

\[44\] Bin Yang, Rong Ou, Weisheng Xu, Jiaqi Xiong, Xintao Li, Taowen Wang, Luyu Zhu, Yuetong Fang, Xu Jiang, Jing Tan, and Renjing Xu. T2MBench: Evaluating text-to-motion generation under diverse language instructions. In *IJCNLP-* *AACL*, 2026. 3

\[45\] Ling Yang, Kaixin Zhu, Juanxi Tian, Bohan Zeng, Mingbao Lin, Hongjuan Pei, Wentao Zhang, and Shuicheng Yan. WideRange4D: Enabling high-quality 4d reconstruction with wide-range movements and scenes. *arXiv preprint* *arXiv:2503.13435*, 2025. 3

\[46\] Xianghui Yang, Huiwen Shi, Bowen Zhang, Fan Yang, Jiacheng Wang, Hongxu Zhao, et al. Hunyuan3D 1.0: A uni-fied framework for text-to-3d and image-to-3d generation. *arXiv preprint arXiv:2411.02293*, 2024. 3

\[47\] Yue Yang, Fan-Yun Sun, Luca Weihs, Eli VanderBilt, Alvaro Herrasti, Winson Han, Jiajun Wu, Nick Haber, Ranjay Krishna, Lingjie Liu, Chris Callison-Burch, Mark Yatskar, Aniruddha Kembhavi, and Christopher Clark. Holodeck: Language guided generation of 3d embodied ai environments. In *CVPR*, 2024. 3

\[48\] Zhangsihao Yang, Mingyuan Zhou, Mengyi Shan, Bingbing Wen, Ziwei Xuan, Mitch Hill, Junjie Bai, Guo-Jun Qi, and Yalin Wang. OmniMotionGPT: Animal motion generation with limited data. In *CVPR*, 2024. 3

\[49\] Andrii Yaroshevych, Pavlo Kryven, Mariya Hirna, and Maksym Shamrai. GenRA: End-to-end framework for llmdriven animation of rigged 3d models. In *ECCV Workshops*, 2026. 2, 3, 6

\[50\] Bohan Zeng, Ling Yang, Siyu Li, Jiaming Liu, Zixiang Zhang, Juanxi Tian, Kaixin Zhu, Yongzhen Guo, Fu-Yun Wang, Minkai Xu, Stefano Ermon, and Wentao Zhang. Trans4D: Realistic geometry-aware transition for compositional text-to-4d synthesis. *arXiv preprint* *arXiv:2410.07155*, 2024. 3

\[51\] Bohan Zeng, Shanglin Li, Yutang Feng, Ling Yang, Hong

Li, Sicheng Gao, Jiaming Liu, Conghui He, Wentao Zhang, Jianzhuang Liu, Baochang Zhang, and Shuicheng Yan. IPDreamer: Appearance-controllable 3d object generation with complex image prompts. In *ICLR*, 2025. 2

\[52\] Bohan Zeng, Kaixin Zhu, Daili Hua, Bozhou Li, Chengzhuo Tong, Yuran Wang, Xinyi Huang, Yifan Dai, Zixiang Zhang, Yifan Yang, Zhou Liu, Hao Liang, Xiaochen Ma, Ruichuan An, Tianyi Bai, Hongcheng Gao, Junbo Niu, Yang Shi, Xinlong Chen, Yue Ding, Minglei Shi, Kai Zeng, Yiwen Tang, Yuanxing Zhang, Pengfei Wan, Xintao Wang, and Wentao Zhang. Research on world models is not merely inject*arXiv preprint* ing world knowledge into specific tasks. *arXiv:2602.01630*, 2026. 3

\[53\] Jianrong Zhang, Yangsong Zhang, Xiaodong Cun, Shaoli Huang, Yong Zhang, Hongwei Zhao, Hongtao Lu, and Xi Shen. T2M-GPT: Generating human motion from textual descriptions with discrete representations. In *CVPR*, 2023. 3

\[54\] Jia-Peng Zhang, Cheng-Feng Pu, Meng-Hao Guo, Yan-Pei Cao, and Shi-Min Hu. One model to rig them all: Diverse skeleton rigging with UniRig. *ACM Transactions on Graph-* *ics*, 2025. 3, 5, 7

\[55\] Jia-Peng Zhang, Cheng-Feng Pu, Meng-Hao Guo, Yan-Pei Cao, and Shi-Min Hu. SkinTokens: A learned compact representation for unified autoregressive rigging. *ACM Trans-* *actions on Graphics*, 2026. 5, 7

\[56\] Zibo Zhao, Zeqiang Lai, Qingxiang Lin, Yunfei Zhao, Haolin Liu, Shuhui Yang, et al. Hunyuan3D 2.0: Scaling diffusion models for high resolution textured 3d assets generation. *arXiv preprint arXiv:2501.12202*, 2025. 3

\[57\] Kaixin Zhu, Yiwen Tang, Yifan Yang, Renrui Zhang, Bohan Zeng, Ziyu Guo, Ruichuan An, Zhou Liu, Qizhi Chen, Delin Qu, Jaehong Yoon, and Wentao Zhang. VGGT-Edit: Feedforward native 3d scene editing with residual field prediction. *arXiv preprint arXiv:2605.15186*, 2026. 3

\[58\] Chunyu Zou, Peng Dai, Yi-Hua Huang, Ze Yuan, Jingwei Huang, Yeming Yao, and Xiaojuan Qi. ArtiMo: *arXiv preprint* Agent-driven articulated mesh animation. *arXiv:2608.20699*, 2026. 3, 6, 8, 18

**3AGameFactory-Motion: Agentic Rigging and Reliable Complex Motion** **Generation for Diverse 3D Assets**

Supplementary Material

## 7. Evaluation Details

This section gives the metric definitions and scoring details

used in our experiments. Rigging lengths are normalized

by s, the longest side of the bounding box of the ground-

truth rest mesh. Motion lengths are normalized by L, the

rest-mesh height for text cases and the length fixed by the

frozen specification for numeric cases.

### 7.1. Baseline Setup and Fairness

As shown in Table 6, no baseline has access to the bench-

mark’s checking specification or evaluation results during

generation; each method only sees the instruction. All

methods share the same agent backbone, output format, and

asset/rig inputs, and the turn budget is comparable across

methods, so score differences reflect the generation pipeline

itself rather than unequal access to evaluation signals or un-

equal optimization effort.

### 7.2. Rigging Metrics

**Validity and Source Fidelity.** A submission is valid only

if it is a skinned asset that keeps the source mesh. Skin-

ning weights must be nonnegative, sum to one within 10−3,

and use at most four influences per vertex. The skeleton

must have a single root and no degenerate bone, and ev-

ery vertex must be bound. The mesh must keep the vertex

count and the triangle set, and every rest position must stay

within 10−4s of the source, while vertex reordering is al-

lowed. Missing and invalid submissions count as failures,

and Source Fidelity is the category-macro average of the

valid ratio.

Let P and G be the predicted and

**Skeleton and skinning.**

ground-truth joint positions. J2J is the symmetric Chamfer

distance and requires no joint correspondence,

![Equation 10](assets/3agamefactory-motion-agentic-rigging-and-reliable-complex-motion-generation-for--a5a2b1de/eq-10.png)

## ppg

## p

## g

![Equation 11](assets/3agamefactory-motion-agentic-rigging-and-reliable-complex-motion-generation-for--a5a2b1de/eq-11.png)

For mIoU, each vertex is labeled by its dominant bone in

both rigs. Area-weighted IoU is computed between pre-

dicted and ground-truth parts, parts are matched one to one

by the Hungarian algorithm, and unmatched ground-truth

parts receive zero before averaging over ground-truth parts.

Joint validity is the fraction of predicted joints that lie inside

the mesh, with a generalized winding number above 0.5, or

within 0.01s of the nearest vertex.

Each non-leaf joint is rotated by ±30◦

**Deformation.**

about each local axis while the others stay at rest, and the

mesh is deformed by linear blend skinning. For each pose,

Edge p99 takes the 99th percentile of |l′ e/le−1| over mesh

edges e, and the median over poses is reported. Rigid RMS

applies to mechanical assets. In each pose, a rigid transform

is fitted to every rigid part by the Kabsch algorithm, and the

residual RMS divided by s is taken over the worst pose and

part. mIoU and joint validity count failures as zero over all

submissions, while J2J, Edge p99, and Rigid RMS average

only over the valid submissions on which they are measur-

able; all four are then averaged within each category and

macro-averaged across categories, as for Source Fidelity.

### 7.3. Motion Metrics

**Validity.** Each output is sampled at 30 fps on the reference

rig. An output is invalid if it is shorter than the required

duration, contains non-finite values, or changes the skeleton

or the mesh, and all its applicable dimensions then score

zero. In the end-to-end setting 9.1, the skeleton and mesh

are instead checked against the predicted rig.

**Semantic.** For text cases, the judge scores each rubric

item at its allowed levels of full, partial, and zero points,

and items involving repetition are scored in proportion to

the completed count. A gate checks whether the core action

appears, and Semantic and Completeness are zero when the

gate fails. A pseudo pass is flagged when global root motion

replaces the required part motion, the mesh is rescaled, a

required attachment stays static, the motion is almost static,

or the root moves more than 0.2L in one frame. Such cases

score zero in Semantic, Completeness, and Morphology.

**Accuracy.** Each numeric case has a frozen specification

of signals, checks, tolerances, and time windows. Signals

include positions, velocities, joint and heading angles, dis-

tances, heights, and event times, and window boundaries

allow a margin of 0.1 s. A check with error e and tolerance

τ receives

which decreases linearly from τ to 2τ. A scoring item P

k worth nk points receives nk

cωcac/ P

cωc over its

checks c, and Accuracy sums the items to 100. Anti-

shortcut checks carry no points, but Accuracy becomes zero

if any of them fails.

Table 6. Baseline setup and parameters. All methods use essentially the same setting: the same rigged assets and benchmark cases,

and rig-compatible 30 fps GLB motion as output. Seedance refers to Seedance 2.5 image-to-video followed by CoTracker3 tracking and

known-rig fitting. The video-to-motion pipelines use the same agent as the other methods to post-process the generated results. For Ours,

the IK regularization and ground weight correspond to λIK and λg in the main text. Program checks are checking programs that each agent

builds from the input requirements, unrelated to evaluation.

![Table 7](assets/3agamefactory-motion-agentic-rigging-and-reliable-complex-motion-generation-for--a5a2b1de/table-02.png)

**UniMate** **Seedance + track** **MoMask / MotionBricks /** **DuoMo / GENMO**

Released checkpoints + same agent; MotionBricks adds agent-authored IK recipe; DuoMo/GENMO take Seedance video

Instruction, rig Rig render + instruction Text segments + durations prompt (video for DuoMo/GENMO)

Geometry checks Program and Geometry Program checks checks

UniMate + same agent; Seedance 2.5 I2V +

agent writes prompts + fit CoTracker3 offline + agent fit

3 / 1.88 3 / 2.26 5 / 1.64 MoMask T =18, cond. 4.0;

CFG 3.0; window 60 / 400 pts; tracker 512 px;

overlap 10 vis. 0.9 MotionBricks seg. 0.55 s

Table 7. Quality terms for ground-legged assets. Weights change

with the environment of the asset.

![Equation 12](assets/3agamefactory-motion-agentic-rigging-and-reliable-complex-motion-generation-for--a5a2b1de/eq-12.png)

Term Measurement Weight Maximum depth below ground in L

Ground penetration 0.01 0.05 20

Foot skating Ratio of sliding contact frames 0.05 0.30

Floating Ratio of unsupported airborne frames 0.02 0.20 Maximum depth between parts in L

Self-penetration 0.01 0.05 20 Rigid edge change / edge stretch p99

Geometry 0.01 / 0.05 0.05 / 0.20

Smoothness 0.01 0.10 15

![Table 8](assets/3agamefactory-motion-agentic-rigging-and-reliable-complex-motion-generation-for--a5a2b1de/table-03.png)

Table 8. User study setup.

Item Setting

*Participants* 30 volunteers

Compared methods GPT6.1-sol + UniMate, Seedance 2.5 + Claude-ops5.5, Claude-ops5.5 + Ours

Scoring dimensions and Text: Semantic, Completeness, Morphology,

scale Aesthetics (0–100 each); Numeric: Morphology, Aesthetics (0–100 each)

Case count and 150 cases sampled per volunteer from the full

stratification case pool

Method anonymization The three methods are anonymized as A/B/C,

and order randomization with their presentation order independently randomized for each case

Workload per rater Each case presents all three anonymized outputs together with the scoring rubric, and raters score them by direct comparison

Workload and On average about 4 hours per volunteer to

compensation complete all ratings, compensated CNY 200 per person, and no volunteer raised any objection to this payment

**Completeness.** For text cases, the judge scores whether

each phase occurs in the required order and whether sus-

tained requirements hold. Phases share 100 points, or 80

points when 20 points are reserved for sustained require-

ments. For numeric cases, each phase receives the mean

rate of its linked accuracy items, a rate of at least 0.9 earns

full points, and phases not covered by the animation score

zero.

**Morphology and Aesthetics.** Morphology has four items

worth 30, 25, 25, and 20 points, covering correct part use,

motion style suited to the morphology, joint ranges, and

follow-through of secondary parts. Let r be the fraction of

frames in which a joint bent at rest flips its bending direc-

tion. The joint-range item then scores zero when r \> 0.1

and at most 12 points when 0.02 \< r ≤0.1. Aesthet-

ics scores smoothness, weight, timing, follow-through, and

pose silhouette, each worth 20 points at the levels 20, 14, 7,

and 0.

**Quality.** Quality is computed programmati-

cally. Each term maps its measurement to which gives full

credit at f and zero at z, with the values in Table 7. Term

weights depend on the environment of the asset. Terms that

do not apply, such as foot skating without ground contact,

are removed, and the remaining weights are renormalized

to 100.

![Equation 13](assets/3agamefactory-motion-agentic-rigging-and-reliable-complex-motion-generation-for--a5a2b1de/eq-13.png)

Overall combines the applicable dimensions d

**Overall.**

of each case as

![Equation 14](assets/3agamefactory-motion-agentic-rigging-and-reliable-complex-motion-generation-for--a5a2b1de/eq-14.png)

dwd, with wd equal to 0.35

for Semantic or Accuracy, 0.20 for Completeness, 0.15 for

Morphology, 0.20 for Quality, and 0.10 for Aesthetics. Text

and numeric cases use the same weights.

**Judging.** The judge views time-stamped front and side

contact sheets of the exported animation together with the

instruction, the rubric, and a short summary of the root tra-

jectory, and scores each item once. Every score must be one

of the allowed levels and cite the view, the time, and the ob-

served behavior. Quantities computed by the program are

never judged visually.

Table 9. End-to-end motion generation with predicted rigs, by asset category (per-case mean, out of 100). Reference denotes the provided

rig used in the main paper; results are shown for the three categories with predicted-rig evaluation.

Semantic↑ Accuracy↑ Completeness↑ Morphology↑ Quality↑ Aesthetics↑ Overall↑

Method Rig *Humanoid*

Claude-ops5.5 + Ours Reference 54.67 58.03 58.00 59.37 58.88 52.69 57.27

Claude-ops5.5 + Ours Predicted 47.17 46.60 47.25 42.97 61.32 52.27 49.80 *Axial*

Claude-ops5.5 + Ours Reference 35.00 36.32 33.09 44.33 50.10 46.07 40.37

Claude-ops5.5 + Ours Predicted 24.78 27.12 25.05 36.82 50.09 49.54 34.58 *Mixed-limb*

Claude-ops5.5 + Ours Reference 43.69 48.39 46.67 46.73 55.65 47.32 48.33

Claude-ops5.5 + Ours Predicted 65.85 37.51 49.84 47.60 54.25 51.94 51.20

### 7.4. User Study Setup

The main-text user study invites 30 volunteers to score out-

puts of GPT6.1-sol + UniMate, Seedance 2.5 + Claude-

ops5.5, and Claude-ops5.5 + Ours, with the setup given

in Table 8. Text cases are scored on Semantic, Complete-

ness, Morphology, and Aesthetics, while numeric cases are

scored only on Morphology and Aesthetics, using the same

0–100 scale as the main-text rubric.

**Ethics.** This study is a low-risk anonymized rating task

that involves no sensitive personal information, and was

exempt from formal ethics review under institutional pol-

icy. Participants gave informed consent before rating, and

method identities were anonymized as A/B/C during scor-

ing. Incidentally, all benchmark assets come from open-

source sources, and the annotators who labeled the data

were paid for their work.

## 8. Framework Implementation Details

This section details the deterministic executor used for rig-

ging, motion solving, and mesh-feedback refinement. We

use the main-text notation: M = (V, F) is the input mesh,

S the rigging configuration, R the rig, and P the motion

program.

### 8.1. Rigging Details

For joint j, the agent

**Joint reconstruction and topology.**

annotates pixel position pjv and confidence γjv in cali-

brated view v. Let Vj be its annotated views and Avx + bv

the orthographic projection. The executor reconstructs the

joint by weighted least squares:

![Equation 18](assets/3agamefactory-motion-agentic-rigging-and-reliable-complex-motion-generation-for--a5a2b1de/eq-18.png)

For a joint annotated in only one view, ray–mesh intersec-

tions determine depth. Ordered bone chains and attachment

joints define parent relationships pa(j). The root controls

global translation and orientation and is typically placed at

the trunk base connecting the main chains, rather than fixed

to a human pelvis. In an existing rig, it is the unique joint

whose parent lies outside the skin-joint set. Part mappings

record chains, categories, and laterality to associate instruc-

tion terms with actual joints.

Let dij be the Euclidean dis-

**Geodesic-gated skinning.**

tance from vertex vi to the bone segments driven by joint

j, and gij the bounded geodesic distance along the mesh

surface. With gating parameters ρ and δ, the allowed influ-

ence set is Ωi = {j : aij = 1}. The executor initializes

weights using a distance-decay kernel K and smooths them

over surface neighbors:

![Equation 15](assets/3agamefactory-motion-agentic-rigging-and-reliable-complex-motion-generation-for--a5a2b1de/eq-15.png)

![Equation 16](assets/3agamefactory-motion-agentic-rigging-and-reliable-complex-motion-generation-for--a5a2b1de/eq-16.png)

![Equation 17](assets/3agamefactory-motion-agentic-rigging-and-reliable-complex-motion-generation-for--a5a2b1de/eq-17.png)

Here, di collects vertex-to-bone distances, η is the smooth-

ing coefficient, and w(m) is the neighborhood mean at iterai

tion m. The operator ΠΩi restricts weights to allowed influ-

ences, retains at most four, and normalizes them. Geodesic

gating limits weight transfer between spatially adjacent but

surface-separated appendages. The agent can further re-

strict influences by mesh part or view region and bind

rigid parts entirely to individual bones. The exported rig

is reloaded and tested with probe deformations.

### 8.2. Motion Control and Kinematic Solving

**Control parameters.** In the main-text motion program

P, root control R0 = (j0, o0, κ0) acts on the hierarchy root

j0 of R. Each part program Pp = (Γp, op, κp, Wp) spec-

ifies a joint chain, an operator, its parameters, and contact

windows. Operators support end-effector targets, rotation,

aiming, and translation. Parameters include control curves,

reference frames, joint ranges, and bend-direction prefer-

ences. Time can be specified in seconds, as a fraction of

duration, or by event and phase references. Repetition is

controlled by count or frequency within a phase.

For curve-based root control, κ0 con-

**Root trajectory.**

tains displacement curves x0, y0, z0 and yaw, with optional

With its body standing still, the robot spins its big head horizontally about its neck two full turns, and then turns it back one turn the other way to face front.

ArtiMo + Claude-ops5.5

**Ours + Claude-ops5.5** **Head disintegrates into particles**

Ours w/o chain solving + Claude-ops5.5 Ours w/o time separation + Claude-ops5.5

The long-tailed humanoid first wraps its tail once around its waist, then suddenly releases and flings it out, pulling it into a straight line in front of the body and holding it

there.

ArtiMo + Claude-ops5.5

**Ours + Claude-ops5.5** **Rigid tail: no waist wrap, ends up inside the body**

Ours w/o chain solving + Claude-ops5.5 Ours w/o time separation + Claude-ops5.5

The man does a standing backflip: 0 0.4 s bends his knees to gather power, at 0.4 s jumps, lands on both feet at about 1.2 s, and 1.2 2.0 s cushions to stand steady.

ArtiMo + Claude-ops5.5

**Ours + Claude-ops5.5** **Rigid limbs: no deep knee bend, no tuck, stiff landing**

![Figure 8](assets/3agamefactory-motion-agentic-rigging-and-reliable-complex-motion-generation-for--a5a2b1de/figure-06.png)

Figure 8. Key poses on the robot, long-tailed humanoid, and standing backflip cases under the same assets and instructions. The top row

shows Claude-ops5.5 + Ours (left) and ArtiMo with Claude-ops5.5 (right), for comparison with a related agent-based method; the bottom

row shows our method without chain solving (left) and without time separation (right), two ablation variants. Red text marks the observed

failure of each variant.

pitch, roll, or forward/lateral speed. Let ℓbe a characteris-

tic lower-limb length, or the skeleton scale when no lower

limbs are present, and Q0 the body frame in the rest pose.

The basic displacement term gives the root’s world position:

![Equation 19](assets/3agamefactory-motion-agentic-rigging-and-reliable-complex-motion-generation-for--a5a2b1de/eq-19.png)

## Skinning weights

## Skeleton

Ground truth

Claude-ops5.5 + Ours

Claude-ops5.5 + Ours

Claude-ops5.5 + Ours

Claude-ops5.5 + Ours

(front)

(front)

(side)

(top)

(front)

Figure 9. Additional rigging results of Claude-ops5.5 + Ours. The

ground-truth skeleton is shown beside our predicted skeleton in the

front view, followed by the side and top views and the predicted

skinning weights.

Displacement curves use ℓas their unit, so metric targets

are converted to this scale. Speed curves add integrated dis-

placement along the current yaw heading, and a configured

rotation pivot adds compensation. The executor converts the

target position and orientation into the parent-relative local

transform Lj0(t). Forward kinematics (FK) propagates this

transform through the hierarchy rather than planning the tra-

jectory.

**End-effector solving.** At each sampled frame, the execu-

tor establishes the root pose and preceding local rotations

before solving end-effector targets with inverse kinematics

(IK). Contact windows anchor targets in world space unless

sliding is specified. The end-effector operator handles chains of arbitrary

length, such as legs, tails, tentacles, and spines. For part p,

the program selects a contiguous chain Γp = (j0, . . . , jN)

with N ≥2 and specifies only the trajectory yn of the end

joint jN through keys, plants, or gait windows. The inte-

rior joints j1, . . . , jN−1 receive no individual targets. In-

stead, they share one scalar bend θ, which is distributed by

the bend side π, the flexion limits \[β− k, β+ k\], and the bend

weights wk in κp, normalized so thatP

k|wk| = 1. Let

xk be the joint positions after the root and preceding rota-

tions, bk = xk+1 −xk the current bones, and h the unit

hinge axis along π ×P

kbk. Keeping the base fixed, the

executor bends the chain about h and rebuilds it bone by

bone:

![Equation 20](assets/3agamefactory-motion-agentic-rigging-and-reliable-complex-motion-generation-for--a5a2b1de/eq-20.png)

ex0 = 0,

![Equation 21](assets/3agamefactory-motion-agentic-rigging-and-reliable-complex-motion-generation-for--a5a2b1de/eq-21.png)

Here, dn = ∥yn −x0∥2 is the target distance at frame n,

\[θ−, θ+\] is the range of total bend admitted by the flexion

limits, and µ is a small continuity weight that suppresses

frame-to-frame flips. The minimizer is found by a grid

search followed by bisection. The bent chain is then ro-

tated rigidly about the base so that its tip points at the target

and its bend side faces π:

![Equation 22](assets/3agamefactory-motion-agentic-rigging-and-reliable-complex-motion-generation-for--a5a2b1de/eq-22.png)

## x

Here, F(a, c) is the orthonormal frame whose first axis is a

and whose second axis is the component of c orthogonal to

a, and Rjk is the world rotation of jk before solving.

**Relative motion of chain joints.** Each interior joint thus

moves only through its neighbors. Since x′ k+1−x′ k=

An Rot(h, φk)bk, every joint keeps its bone length to both

the parent and the child, rotates by the bend accumulated

over the joints above it, and preserves the twist and non-

planar shape of the current chain. A positive weight bends

a joint toward π, a negative weight bends it the other way,

which yields alternating folds such as a Z-shaped foreleg,

and a zero weight keeps the joint straight. The base j0 is not

moved by this operator and follows its parent. Joints below

jN follow through FK. When the chain carries a rigid tip

segment with a specified end orientation, the target is first

offset by that segment under the orientation, and the orien-

tation of jN is written after solving. Chains are solved in

hierarchy order, so a chain attached to a previously solved

chain starts from the updated base.

If dn lies outside the reach admit-

**Unreachable targets.**

ted by the flexion limits, θ∗ ngives the closest reachable dis-

tance and An still aligns the tip with the target direction.

The end joint therefore stops at x0 + ∥exN(θ∗ n)∥2(yn−

x0)/dn, on the line from the base toward the target. The

residual ∥x′ N−yn∥2 is measured against the original tar-

get and enters the IK term eIK of Eq. (13). This closest-

reachable guarantee holds within the one-parameter bend

family of Eq. (9) rather than over the full IK search space,

and the continuity term µ|θ−θ∗ n−1| trades a small amount of

The door is violently kicked open, swings extremely fast to the stop, hits it and

rebounds, bangs back and forth three times with decreasing amplitude, and finally

comes to rest nearly fully open.

In flight the fly rolls upside down and keeps flying on its back for a stretch, then rolls

back upright, its wings vibrating nonstop.

The loong coils up a pole: 0 4.5 s it spirals three turns upward around a vertical axis

at x=0, z=0.3L, 4.5 5.5 s raises its head.

Like a giant swinging a sword, the robot arm slashes diagonally at extreme speed

from high on one side to low on the other, sweeps back horizontally with a

backhand, and finally raises up and stops.

With one beat of its wings the winged humanoid dashes forward, throws a left and a

right punch in a row in the air, after the second punch carries on into a mid-air front

flip followed by a downward right-leg axe kick, and then spreads its wings and

hovers.

The ant rights itself: 0 1.0 s kicks wildly on its back, 1.0 1.6 s swings its abdomen

and hooks the ground to roll upright, 1.6 2.0 s stands steady.

Figure 10. Additional key-pose sequences generated by Claude-ops5.5 + Ours on six assets: a door, a robot arm, a fly, a winged humanoid,

a loong, and an ant.

this optimality for frame-to-frame stability. When dn = 0

or π is parallel to the chain direction, the hinge axis h is

undefined; the executor then falls back to the hinge axis and

alignment frame from the previous frame, or to a fixed de-

fault axis on the first frame.

For the arm-arc operator, parameters κp,n at

**Arm arcs.**

frame n construct a target from angle, radius, and lateral Previously computed parent transforms Gpre(tn)

offset.

provide the reference-frame conversion. Shoulder flexion,

abduction, swivel, and elbow flexion angles α are solved as

![Equation 23](assets/3agamefactory-motion-agentic-rigging-and-reliable-complex-motion-generation-for--a5a2b1de/eq-23.png)

![Equation 24](assets/3agamefactory-motion-agentic-rigging-and-reliable-complex-motion-generation-for--a5a2b1de/eq-24.png)

![Equation 25](assets/3agamefactory-motion-agentic-rigging-and-reliable-complex-motion-generation-for--a5a2b1de/eq-25.png)

Here, lp,1, lp,2 are the upper- and lower-arm lengths in R,

n1, n2 are bone directions in the parent-driven chest frame,

and yp,n is the shoulder-relative target after workspace cor-

rection. The joint-angle domain Dp, regularization coeffi-

cient λa,p, and elbow-plane preference αp,n are specified

by κp, not additional per-frame controls.

**Pose propagation and mesh deformation.** Given local

rigid transforms Lj(t), FK computes global transforms, and

linear blend skinning (LBS) deforms the mesh:

![Equation 26](assets/3agamefactory-motion-agentic-rigging-and-reliable-complex-motion-generation-for--a5a2b1de/eq-26.png)

![Equation 27](assets/3agamefactory-motion-agentic-rigging-and-reliable-complex-motion-generation-for--a5a2b1de/eq-27.png)

## v

![Equation 28](assets/3agamefactory-motion-agentic-rigging-and-reliable-complex-motion-generation-for--a5a2b1de/eq-28.png)

Here, is the skin-joint set, an inverse bind matrix,

and vi a homogeneous vertex coordinate. FK preserves

non-skin scene ancestors and uses an identity parent trans-

form only for nodes without a parent. Root motion propa-

gates through the hierarchy, while IK adjusts contact limbs

toward anchored targets. The exported animated GLB is

validated by reloading it.

### 8.3. Mesh-feedback Refinement

Refinement makes incremental parameter adjustments on

top of P. Using the deformed mesh, the executor accu-

mulates four additive correction terms across iterations and

layers them onto the kinematic solve, instead of editing κ0

or any κp directly. The four terms are an arm-clearance off-

set on arm-arc targets, a foot lift on stance height, an end-

effector offset on collision-avoiding effector targets, and a

root-height lift on top of the position R0 specifies. Each

term uses the corresponding operator to apply an incremen-

tal adjustment on its own parameters; the arm-clearance off-

set perturbs targets through operator op = arm arc, the foot

lift and end-effector offset perturb targets through operator

op ∈{effector, foot swing, contact path} with the end-

effector offset zeroed during each part’s own Wp so planted

frames stay anchored, and the root-height lift perturbs the

height of the position through root operator o0. Candidate r

is evaluated by

![Equation 29](assets/3agamefactory-motion-agentic-rigging-and-reliable-complex-motion-generation-for--a5a2b1de/eq-29.png)

Here, eenv measures forearm intrusion into the trunk enve-

lope, eIK is the IK residual, and hg is ground-penetration

depth. Optional collision depth hc and ground-touch error

et are enabled by χc and χt. The coefficients λIK and λg

weight the residual terms, and ℓis the characteristic length

defined above. A candidate is accepted only if the score

strictly decreases. Otherwise, refinement stops and returns

the best accepted result, with at most five re-solves. σr

is computed solely from the current asset’s own mesh and

skeleton, the program P derived from the instruction, and

this geometric feedback; it never reads a hidden grading

rubric, a benchmark’s checking specification, or any eval-

uation result. This additive correction loop runs inside a single ex-

ecutor call and only covers small, continuous deviations

such as residual interpenetration or ground contact. If the

exported animation is still clearly unnatural, e.g., an end-

effector chain Γp is poorly chosen for the required reach

or a targeted part still collides severely, the agent inspects

the result and can revise P itself, for example reselecting

Γp, switching op, or rewriting κp, then invokes the executor

again in a new turn.

## 9. Additional Results

### 9.1. End-to-end evaluation

The main paper evaluates motion on a provided reference

rig so that motion scores are not entangled with rigging

errors. Here we remove this separation, so the input is

only the raw, unrigged mesh together with the motion in-

struction, and Claude-ops5.5 + Ours automatically runs the

full pipeline from rigging to motion generation, after which

only the resulting motion is scored. We evaluate on the hu-

manoid, axial, and mixed-limb categories, which differ sub-

stantially in skeletal topology and body shape and are cho-

sen to be representative. The same motion instructions and

scoring are used, and only the rig source differs. Predicted

rigs still yield solid results, with Overall scores of 49.80,

34.58, and 51.20 on the three categories, and Quality and

Aesthetics stay close to the values obtained with the refer-

ence rigs. On mixed-limb assets, Overall (48.33→51.20)

is even slightly higher than with the reference rig, despite

a drop in Accuracy (48.39→37.51). Our analysis sug-

gests this relates to mixed-limb assets typically having out-

stretched limbs with little complex clothing or curling, a

body shape that is generally easier to rig accurately, and

also because this is an end-to-end pipeline, rigging and mo-

tion generation are directly coupled, and this coupling may

itself contribute to the Overall gain. These results suggest

that our agent framework can carry out reasonably reliable

end-to-end motion generation from a raw mesh.

### 9.2. Comparison with Related Agent-based Meth-

## ods

ArtiMo \[58\] is a fairly representative related agent-based

motion generation method, but its articulation model is

more restricted than ours, and it is not specifically designed

to handle diverse or complex morphologies. Fig. 8 (top-left

and top-right of each case) compares it with Claude-ops5.5

+ Ours on the same assets and instructions, with ArtiMo

driven by Claude-ops5.5. On the robot, both spin the head

about the neck, but ArtiMo’s head breaks into particles dur-

ing the turns, whereas ours stays intact and returns to face

front. For the long-tailed humanoid, ours wraps the tail

around the waist and then flings it into a straight line in front

of the body, while ArtiMo’s tail stays rigid, never wraps the

waist, and ends up inside the body. For the standing back-

flip, ours bends the knees, tucks in the air, and cushions the

landing, whereas ArtiMo’s limbs stay rigid, with no deep

knee bend or tuck and a stiff landing. These cases require

the motion of multi-joint parts such as a tail or limbs to fol-

low the phases of the instruction, consistent with the more

restricted articulation model of ArtiMo, while our programs

can set targets for each chain in each phase.

### 9.3. Ablation Study

Fig. 8 (bottom-left and bottom-right of each case) further

shows two ablations, Ours w/o chain solving and Ours w/o

time separation, both compared against the full method at

the top-left of each case. Chain solving distributes an end-effector target across

the intermediate joints of the whole chain. Without it, the

robot’s head likewise disintegrates briefly into particles dur-

ing the turn, the long-tailed humanoid’s tail stays in a near-

rest, drooping shape throughout, neither wrapping the waist

nor flinging out, and the legs adopt an unnatural, overly

raised pose during the crouch phase of the standing back-

flip. These observations indicate that without solving the

chain as a whole, multi-joint parts struggle to reach the tar-

get shape required by the instruction and tend to show stiff

or disintegrated intermediate poses. Time separation splits an instruction into an ordered se-

quence of phases that are then solved separately. Without

it, the long-tailed humanoid’s tail alternates between an ex-

tended and a drooping shape across frames, flinging toward

the front before it has wrapped the waist, and the frame

corresponding to the power-gathering phase of the stand-

ing backflip shows the arms thrown overhead, an action that

does not belong to that phase. These observations indicate

that without separating phases, the target poses may still be

reached, but their order can be inconsistent with the phase

structure of the instruction.

### 9.4. Qualitative results

To further demonstrate the effectiveness of our framework,

we provide more visualizations of its rigging and motion

generation results in Fig. 9 and Fig. 10. Fig. 9 shows rigging results of Claude-ops5.5 + Ours on

a winged paladin, a giraffe, and a centaur, with the ground-

truth skeleton placed beside our skeleton in the front view.

In all three cases, the predicted skeleton matches the ground

truth in overall topology and joint count. On the paladin, the

skeleton follows the ground truth with a spine, two arms,

two legs, and a long chain through each wing, so the wings

and the cape can move independently of the torso, though

the hip and shoulder joints sit slightly lower than in the

ground truth. On the giraffe, the neck chain, the four legs,

and the tail match the layout of the ground truth, and the

side and top views confirm that the joints lie inside the body,

though the forelimb joints leave some room to better match

the ground truth. On the centaur, our skeleton correctly

joins a humanoid upper body (spine and two arms) with a

quadruped lower body (four horse legs and a tail) in a single

chain, and the side view confirms that the torso and limb ori-

entations match the ground truth, with a similar margin for

improvement in the forelimb joints. The skinning weights

follow the same structure. They vary smoothly along the

neck and legs of the giraffe, and separate the humanoid up-

per body from the quadruped lower body of the centaur into

distinct regions. Fig. 10 shows key poses on six assets from different mor-

phology categories. The mechanical assets follow rigid and

numerically specified motion, with the door swinging open

and bouncing back, and the robot arm slashing and sweep-

ing. The fly rolls onto its back and returns upright, and the

winged humanoid dashes, strikes, flips, and hovers, which

shows that the framework handles winged assets and in-

structions with many ordered phases. The loong spirals up-

ward along a vertical axis, and the ant kicks on its back

before rolling upright, covering an axial body and a multi-

legged body. In each case the poses follow the order of

phases in the instruction.
