---
title: "Seeing Motion from the Right Perspective: Improving MLLMs with Question-Aligned Relative Trajectories for 4D Understanding"
source: "Hugging Face Daily & Monthly Papers"
source_id: "huggingface-papers"
category: "paper"
url: "https://arxiv.org/pdf/2612.04349"
author: ""
published: "2026"
fetched_at: "2026-12-17T10:09:15+00:00"
tags: []
---

# Seeing Motion from the Right Perspective: Improving MLLMs with Question-Aligned Relative Trajectories for 4D Understanding

_Original: https://arxiv.org/pdf/2612.04349_

![Figure 1](assets/seeing-motion-from-the-right-perspective-improving-mllms-with-question-aligned-r-9032a615/figure-01.png)

*Figure 1. **Seeing motion from the right perspective.** The same 3D motion can be interpreted differently depending on the perspective required by the question. We represent motion through **question-aligned relative trajectories**, which incorporate this perspective directly into the motion itself, helping MLLMs learn to interpret and use 3D trajectories for 4D QA. Experimental results on DSI-Bench \[33\] and VLM4D \[35\] demonstrate that learning to use this question-aligned motion evidence improves MLLMs’ 4D understanding.*

## Abstract

*Understanding motion and evolving spatial relationships* *in 3D remains challenging for multimodal large language* *models (MLLMs). 3D trajectories provide explicit motion* *evidence for such 4D understanding, but from whose motion* *and which perspective should MLLMs see? Our controlled* *study shows that providing world coordinate trajectories* *yields only limited gains in 4D question answering (QA).* *Expressing the same motion from the perspective aligned* *with the question, however, substantially improves the per-* *formance. This finding motivates* **Quartet4D***, a framework* *that constructs and learns to use* **question-aligned rela-** **tive trajectories** *for 4D QA. Its grounding module identifies* *the target and required perspective for trajectory construc-* *tion, while Trajectory-QA MLLM uses the resulting mo-*

† Co-corresponding authors. ∗Work done during an internship at NAVER Cloud.

*tion evidence to answer questions. Experiments on DSI-* *Bench and VLM4D demonstrate consistent improvements* *over geometry-enhanced models.* *These gains show that* *expressing motion directly from the question’s perspective* *helps MLLMs learn to digest 3D trajectory evidence more* *effectively for 4D QA.*

## 1. Introduction

Understanding dynamic visual environments requires reasoning about how objects move, change orientation, and interact in 3D space over time. This capability, commonly referred to as 4D understanding, remains challenging for multimodal large language models (MLLMs) \[28, 33, 35\]. In 2D video observations, object and camera motion are entangled, so apparent changes in object positions and distances between them do not directly reveal how the scene evolves in 3D \[6\]. MLLMs must therefore infer the under-

lying 3D motion of objects and the camera and how their spatial relationships change over time. 3D trajectories, which describe the positions of objects and the camera in 3D space over time, provide explicit motion evidence for such reasoning. These position sequences support measurements of displacement, speed, and distances between entities, providing a geometric basis for 4D understanding \[9, 24, 36\]. However, the same 3D motion can differ in speed relative to a moving camera or the scene, while directions like left and forward depend on the reference orientation. The reference position and orientation thus define the origin and axes of *reference coordinate* *system*, specifying the perspective from which a trajectory describes motion. In 4D QA, it is the *question* that determines such perspective. We therefore ask, *“How should* *a question guide the expression of 3D trajectories so that* *MLLMs can learn to digest motion evidence for 4D QA?”*. Prior works emphasize question-relevant geometry for 4D reasoning, but primarily focus on where to attend within geometric features and how strongly to incorporate them \[2, 32, 36\]. Other approaches provide motion descriptions or trajectory visualizations as reasoning evidence \[9, 24\]. These approaches primarily use the question to select which target to track, while the question also specifies the reference position and orientation that determine how the target’s motion should be expressed. We express the target’s trajectory relative to these question-aligned references, incorporating the required perspective directly into the motion evidence from which MLLMs learn to answer the question. Questions about the same video can require different reference positions and orientations that vary over time or remain fixed at a particular moment \[4, 36\]. We call a trajectory expressed in the resulting question-aligned coordinate system a **relative trajectory**. In Fig. 1, the camera is the *target* whose motion is interpreted from the character’s *perspective*. The character’s position defines the reference origin, while its facing direction defines the reference orientation, establishing directions such as right and forward. Thus, the relative trajectory directly expresses the camera’s motion from the character’s perspective, making the answer *“from the character’s front to left”*. Through our controlled study, we examine whether relative trajectories make motion evidence more useful for QA learning (Sec. 3). We compare the same 3D trajectories expressed in question-aligned and fixed world coordinate systems, the latter defined independently of the question. Relative trajectories yield substantial gains, while world trajectories remain close to the baseline without any trajectory. These results suggest that MLLMs struggle to learn to interpret world-coordinate motion from the question’s perspective. Making this perspective explicit in the trajectory representation enables more effective use of the same geo-

metric evidence for QA learning. Motivated by the need for relative trajectories, we introduce **Quartet4D**, a framework that constructs **question-** **aligned relative trajectories** and learns to use this motion evidence for 4D question answering. Constructing these inputs requires grounding the target and perspective specified by the question in the video. Grounding module therefore identifies the target and the reference position and orientation, including whether each reference changes over time or remains fixed. These predictions guide the transformation of estimated world trajectories into relative trajectories. Trajectory-QA MLLM then learns, through QA training, to use the resulting trajectories alongside the video and question to generate the answer. Our evaluations and analyses show that expressing trajectories from the question’s perspective helps MLLMs use motion geometry more effectively for 4D reasoning. With matched backbones and training data, Quartet4D outperforms both supervised fine-tuning (SFT) and geometry-enhanced baselines \[32, 36\] on DSI-Bench \[33\] and VLM4D \[35\]. Fine-grained analyses further reveal how world and relative trajectories differ in their usefulness across and within question categories. These results demonstrate the effectiveness of our framework for 4D understanding. Our main contributions are as follows:

- We show that expressing 3D motion as question-aligned relative trajectories makes motion evidence easier for MLLMs to *digest*, leading to more effective 4D QA learning than world-coordinate representations.

- We propose Quartet4D, a pipeline combining grounding module that identifies the perspective required by the question in the video with Trajectory-QA MLLM that reasons jointly over the resulting relative trajectories and visual evidence for 4D QA.

- Experiments on DSI-Bench and VLM4D demonstrate improved 4D reasoning across multiple MLLM backbones, with analyses supporting the importance of question alignment and learned trajectory use.

## 2. Related Work

### 2.1. Dynamic Spatial Understanding in MLLMs

Spatial understanding in MLLMs has expanded from learning spatial relations in individual images \[3\] to reasoning about environments observed across multiple views \[26, 27\]. Extending this ability to dynamic scenes requires distinguishing object motion from camera motion and reasoning about changes in 3D space over time. DSI-Bench \[33\], VLM4D \[35\], and Dyn-Bench \[13\] evaluate these abilities and reveal persistent difficulties in interpreting motion and evolving spatial relations. Recent work addresses these difficulties through training data that supervises dynamic

![Figure 2](assets/seeing-motion-from-the-right-perspective-improving-mllms-with-question-aligned-r-9032a615/figure-02.png)

*Figure 2. **Same motion, different perspectives.***

spatial understanding \[6, 28, 36\] and learning strategies that encourage reasoning about how scenes change over time \[5, 28\]. Building on efforts to improve dynamic spatial understanding in MLLMs, we show that expressing 3D trajectories from the perspective required by the question enables more effective use of motion evidence for 4D QA.

### 2.2. Geometry-aware Spatial Reasoning

For 3D spatial reasoning, geometry-aware MLLMs integrate geometric features \[8, 16, 23, 31, 34\], use metric maps \[10\], or perform computations in reference coordinate systems \[4\]. APC \[15\] and LeRF \[25\] address the question’s perspective in static scenes through viewpoint transformations and explicit reference coordinate systems, respectively. For 4D reasoning, GSM \[36\] selects questionrelevant geometric features, while DynThinker \[2\] integrates spatial and temporal features. GeoSR \[32\] promotes geometric evidence use through visual masking and gated fusion in both 3D and 4D reasoning. Explicit trajectories also support reasoning and supervision. As reasoning inputs, MASS \[24\] represents 3D motion as text for physics reasoning with reinforcement fine-tuning. DynTrace \[9\] combines trajectory visualizations with graphs of object dynamics and relations for trainingfree inference. For supervision, DSR-Suite \[36\] generates QA pairs using trajectories expressed relative to observers, while 4DP-QA \[6\] trains MLLMs to predict world trajectories projected through a fixed reference camera. While prior trajectory-based approaches primarily use the question to select what to track, we examine how expressing trajectories in question-aligned coordinate system affects QA learning. We show that relative trajectories provide more effective motion evidence than world trajectories.

## 3. Motivation

A target’s 3D trajectory describes its movement, but interpreting that movement requires a *perspective*: the reference position and orientation from which the target is viewed. In Fig. 2, the same car motion is rightward from person A’s perspective and leftward from person B’s. The world trajectory remains unchanged, yet answering each question

![Figure 3](assets/seeing-motion-from-the-right-perspective-improving-mllms-with-question-aligned-r-9032a615/figure-03.png)

87.1

75

70

*Figure 3. **Effect of relative trajectory on 4D QA.***

requires interpreting it from the specified observer’s viewpoint. In this section, we therefore ask, *Do relative tra-* *jectories expressed from the perspective required by each* *question improve MLLMs’ 4D Understanding?*

### 3.1. Compared Baselines

To examine how perspective affects learning from trajectory evidence, we compare a QA baseline trained with supervised fine-tuning (SFT) against three trajectory variants. We evaluate on BEDLAM2-Val, a QA set we construct from synthetic BEDLAM2 videos \[21\], whose ground-truth trajectories and human orientations enable controlled comparisons of trajectory representations. The QA validation set covers relative position, distance, object and camera movement, and speed. All variants receive the same video and question, and the trajectory variants described below share the same ground-truth target and geometry. Additional implementation details are provided in Appendix A1.1. **World Trajectory** provides explicit 3D motion evidence using the world-coordinate origin and axes fixed to the initial camera orientation. **World + origin +** R additionally provides the reference positions and orientations required by the question as separate inputs, while keeping the trajectory in world coordinates. **Relative Trajectory** instead directly expresses the target’s trajectory in the reference coordinate system required by the question. Comparing the latter two variants allows us to investigate whether explicitly incorporating that perspective into the trajectory representation benefits QA learning beyond providing the reference information alongside world trajectories.

### 3.2. How Should MLLMs See a 3D Trajectory?

Fig. 3 shows that world trajectories yield only a modest improvement over the SFT baseline (w/o Trajectory), even when augmented with the corresponding origins and orientations. Under the same training setup, relative trajectories achieve 87.1, outperforming World + origin + R by 9.2. These results suggest that expressing motion from the question’s perspective helps the model learn to use trajectory information for QA. In relative trajectory, positions and displacements describe motion with respect to the origin and directions aligned with the question. The resulting representation aligns geometric evidence with the question’s

![Figure 4](assets/seeing-motion-from-the-right-perspective-improving-mllms-with-question-aligned-r-9032a615/figure-04.png)

*Figure 4. **Overall pipeline.** (a) The grounding module identifies the target and question-aligned reference position and orientation,*

![Table 1](assets/seeing-motion-from-the-right-perspective-improving-mllms-with-question-aligned-r-9032a615/table-01.png)

perspective, and improves the performance over world trajectories appended with the same reference information. These findings motivate us to use the question to determine *whose motion to represent* and *from which perspec-* *tive*. Our method grounds the target, origin, orientation from the video and question, then uses these predictions to construct a relative trajectory for QA.

## 4. Method

### 4.1. Overview

Given a video and a question, we express a question-aligned relative trajectory {xt}T −1 t=0and use it as 3D motion evidence for predicting an answer a. Here, T is the number of sampled video frames, and xt ∈R3expresses the target’s position at timestep t in the question-aligned coordinate system. Motivated by our controlled study, we incorporate the question’s reference position and orientation directly into the trajectory, so that the QA model learns from motion already expressed from the required perspective. As shown in Fig. 4, Quartet4D consists of three steps. First, the grounding module identifies whose motion to represent, along with the reference position and orientation required by the question, including whether each reference changes over time or remains fixed. The module provides object masks and reference rotations to locate the selected entities and recover the reference axes. Second, we recover 3D trajectory of grounded target using an external geometry model \[30\], then express the trajectory in the coordinate system specified by the grounded references. Finally, the Trajectory-QA MLLM learns to use tokens encoded from the relative trajectory alongside the video and question to generate the answer. Additional methodological details are provided in Appendix A2.

*Table 1. **Structured output schema of the grounding module.***

## Component Output field

## Allowed values

`TARGET` \<SEG\> / CAM Target

`ORIGIN` TARGET / \<SEG\> / CAM / WORLD Origin

ORIGIN MODE Dynamic / Static

ORIGIN T

![Equation 1](assets/seeing-motion-from-the-right-perspective-improving-mllms-with-question-aligned-r-9032a615/eq-01.png)

`ORIENTATION` Orientation TARGET / ORIGIN / CAM / WORLD

ORIENTATION MODE Dynamic / Static

ORIENTATION T

![Equation 2](assets/seeing-motion-from-the-right-perspective-improving-mllms-with-question-aligned-r-9032a615/eq-02.png)

### 4.2. Question-aligned Perspective Grounding

Constructing a question-aligned relative trajectory requires grounding both the *target* and the *perspective*. The target is represented by segmentation, identifying the object region whose 3D motion the trajectory represents. The perspective determines from where and which axes the target’s motion is expressed: an *origin* specifies the reference position, while *orientation* of the reference axes is represented by a rotation matrix. Prior works have addressed individual capabilities needed for the relative trajectory construction, including object segmentation \[11, 29\] and perspective grounding for static scenes \[15, 25\]. However, as explored in Sec. 3, constructing question-aligned relative trajectories requires the joint use of all these grounding capabilities. We therefore design a single grounding module that combines structured output generation with mask and rotation decoders to handle diverse targets and perspectives in dynamic scenes. **Structured output generation.** To represent the diverse perspectives required by 4D questions, we encode these components in the structured fields of Tab. 1, which the grounding module autoregressively generates from T uni-formly sampled video frames and the question. Fig. 5 illustrates how the target and the perspective re-

*"How does the camera's position change relative to the woman's own orientation?"* *"How does the woman move relative to her starting position and orientation?"*

![Figure 5](assets/seeing-motion-from-the-right-perspective-improving-mllms-with-question-aligned-r-9032a615/figure-05.png)

*Figure 5. **Question-aligned grounding of targets and reference perspectives.** For the same video, different questions determine different*

![Table 2](assets/seeing-motion-from-the-right-perspective-improving-mllms-with-question-aligned-r-9032a615/table-02.png)

quired by the question is expressed as structured output. In the left example, the camera is the target, while the reference perspective follows the woman’s evolving position and orientation. In the right example, the woman is the target, while the reference perspective remains fixed at her starting position and orientation.

**Entity grounding.** When the target or reference is an object that requires visual localization, the grounding module generates a \<SEG\> token. The mask decoder uses this token to predict a mask sequence \[14\], providing image regions for subsequent 3D trajectory extraction and reference orientation estimation.

**Reference orientation grounding.** To interpret directions such as right and forward from the question’s perspective, we recover the selected reference’s 3D axes. A rotation decoder predicts a rotation matrix at each timestep, whose columns represent these axes in the current camera coordinates. For example, in Fig. 5 *(left)*, the woman’s changing orientation provides the reference axes for interpreting the camera’s motion as moving from her front to her right.

### 4.3. Relative Trajectory Representation

We incorporate the grounded perspective into the trajectory itself, so that the target’s motion can be interpreted directly in the reference coordinate required by the question. Specifically, we first recover the target and reference positions in 3D, then express the target’s trajectory relative to the reference position and axes identified by the grounding module. The resulting relative trajectory is used to construct per-timestep features for QA.

**3D trajectory extraction.** We use the grounded masks to recover a 3D trajectory for each selected object, providing the target and reference positions needed for coordinate transformation. We extract these trajectories from 3D point tracks estimated by an external video geometry model \[30\], using object masks to select points within the object regions. All positions are expressed in a world coordinate system anchored to the first frame’s camera pose. We denote the target’s position in the world coordinate by pt.

*Table 2. **Per-timestep 16-dimensional trajectory features.***

## Feature Description

**Dim.**

Relative position (xt) XYZ

Adjacent-step difference (xt −xt−1) Motion

Displacement from first valid position (xt −xt0)

UV Target image-plane location

Time Normalized time and time difference

Validity Position/step validity and valid fraction

**Relative coordinate transformation.** We now convert the world trajectory into a relative trajectory expressed in question-aligned coordinate system. To do so, we subtract the reference origin from the target’s position and express the resulting displacement along the selected axes. We first transform the predicted reference axes from camera coordinates into world coordinates. Let ot ∈R3and Ct ∈SO(3) denote the reference origin and the rotation matrix whose columns define the reference axes, respectively. With the origin and axes defined, the target’s relative position is x C

![Equation 3](assets/seeing-motion-from-the-right-perspective-improving-mllms-with-question-aligned-r-9032a615/eq-03.png)

The resulting sequence {xt}T −1 t=0forms the *relative trajec-* *tory*, expressing the target’s positions from the perspective required by the question.

### 4.4. Trajectory-guided Question Answering

Trajectory-QA MLLM learns to interpret and use the relative trajectory for 4D QA alongside the scene and visual context provided by video. We represent the trajectory with per-timestep features, then embed these features as tokens for joint processing with the video and question.

**Trajectory features.** To provide both position and motion information under the grounded perspective, we construct per-timestep features ft ∈R16from the relative trajectory, as summarized in Tab. 2. We compute displacement features *after* coordinate transformation to retain the effects of the selected origin and axes. Relative positions and dis-

placement features share a single normalization scale across the video, preserving relative changes in distance and speed.

**Trajectory tokens.** To let the QA model jointly process trajectory evidence and visual context, we map the trajectory features into its token embedding space. A shared MLP ϕ : R16→Rdconverts each feature vector into a trajectory token,

![Equation 4](assets/seeing-motion-from-the-right-perspective-improving-mllms-with-question-aligned-r-9032a615/eq-04.png)

where d is the QA model’s token embedding dimension and vt ∈{0, 1} indicates whether the relative position is valid. Trajectory-QA MLLM jointly processes trajectory tokens over the T video frames and the question to generate the answer autoregressively.

### 4.5. Training Objectives

**Grounding objective.** We jointly supervise the structured fields, masks, and reference rotations to obtain the grounding information required for relative trajectory construction:

Lground = Lrole + Lmask + Lrot + λLtemp. (3)

Here, Lrole is token cross-entropy over the structured fields. The segmentation loss Lmask combines binary cross-entropy and Dice loss. The rotation loss Lrot measures the element-wise squared error between predicted and groundtruth rotation matrices. The temporal loss Ltemp applies the same error to relative rotations between adjacent frames to supervise orientation changes, with λ = 0.25.

**QA objective.** We train the Trajectory-QA MLLM to use relative trajectories as motion evidence by supervising answer generation conditioned on the video, trajectory, and question. Let X denote the combined input embeddings for the video, trajectory, question, and answer options. For a ground-truth answer a = (a1, . . . , aL) of L tokens, we minimize

![Equation 5](assets/seeing-motion-from-the-right-perspective-improving-mllms-with-question-aligned-r-9032a615/eq-05.png)

![Equation 6](assets/seeing-motion-from-the-right-perspective-improving-mllms-with-question-aligned-r-9032a615/eq-06.png)

Here, a\<i = (a1, . . . , ai−1) denotes the preceding answer tokens, and pθ is the QA model’s next-token distribution with trainable parameters θ.

## 5. Experiments

In this section, we describe the dataset and benchmarks (Sec. 5.1), followed by implementation details (Sec. 5.2). We then present quantitative (Sec. 5.3) and qualitative results (Sec. 5.4) and analyze how the choice of reference coordinate, grounding and trajectory accuracy, and trajectory input format affect 4D QA (Sec. 5.5). Additional analyses of Quartet4D are provided in Appendix A4.

Question Coverage

*Figure 6. **Overall statistics in Quartet4D-Val.** The validation set contains 1,750 questions with 7 categories, 250 samples per category.*

### 5.1. Training Datasets and Benchmarks

**Training dataset.** We construct Quartet4D-Train from short clips of BEDLAM2 \[21\] and Koala-36M \[22\], with 35,169 questions: 16,881 synthetic (48.0%) and 18,288 real (52.0%). The questions span eight types covering relative position, relative position change, distance change, object movement, camera movement, rotation, speed change, and combined. Dataset statistics and annotation details are provided in Appendix A3.

**Evaluation benchmarks.** We evaluate Quartet4D on DSI-Bench \[33\] and VLM4D \[35\], external benchmarks for 3D motion and evolving spatial relationships, using multiple-choice QA accuracy. For DSI-Bench, we report Object–Scene, Observer–Scene, and Observer–Object results, along with overall sample-wise (DSI-S) and groupwise (DSI-G) accuracy. DSI-G counts a group as correct when at least three of its four spatio-temporal flip variants are answered correctly. For VLM4D, we report accuracy on the real and synthetic subsets and overall.

**Validation** **set.** We use Quartet4D-Val to examine whether relative trajectories support reasoning about diverse physical properties. This held-out split of Quartet4D- Train includes synthetic and real videos, with 1,750 questions balanced across seven categories (Fig. 6). The validation set covers object and camera motion, relative position, distance, and speed under diverse target and reference conditions. Its source clips are distinct from training clips.

### 5.2. Implementation Details

Following prior works \[5, 28, 32, 36\], we use Qwen3.5-2B, 4B, 9B \[18\] and Qwen3-VL-8B-Instruct \[1\] as QA backbones. All configurations use Qwen3.5-2B for grounding with 16 uniformly sampled frames. Trajectory-QA MLLM receives 16 trajectory tokens along with the video and question. Both modules fine-tune the language model and multimodal projector via LoRA \[12\], keeping the vision backbone frozen; QA training also optimizes the trajectory MLP. The QA module and all baselines use 32 uniformly sampled frames for consistent comparisons. Additional implementation details are provided in Appendices A1.2 and A1.3.

*Table 3. **Comparison on DSI-Bench and VLM4D. Bold** and underline denote the best and second-best scores among non-proprietary models. Models marked with † report results trained on our dataset.*

![Table 4](assets/seeing-motion-from-the-right-perspective-improving-mllms-with-question-aligned-r-9032a615/table-03.png)

*Table 4. **Comparison on Quartet4D-Val.** Fine-tuned methods share the same training data and backbone within each group. **Bold** and underline denote the best and second-best scores within each backbone group.*

Object Object Camera Translation Relative Relative Distance Speed Models Method Overall Translation Rotation & Rotation Position Position Change Change Change

Zero-shot 43.2 35.6 44.8 41.6 31.2 48.0 60.4 43.5 SFT Baseline 53.6 45.2 54.4 51.6 40.8 57.6 79.6 54.7 GSM \[36\] 56.8 50.0 58.0 56.4 46.8 62.0 81.6 58.8 Qwen3.5-4B GeoSR-4D \[32\] 51.2 46.0 52.0 49.6 42.4 56.8 78.0 53.7

**Quartet4D** **65.2** **52.8** **64.4** **62.8** **53.6** **66.4** **86.4** **64.5**

Zero-shot 48.4 44.4 50.4 50.4 37.6 57.6 64.0 50.4

SFT Baseline 60.8 52.0 60.4 57.6 50.0 65.6 79.6 60.9 GSM \[36\] 64.0 54.8 63.2 62.8 52.4 69.6 82.0 64.1 Qwen3.5-9B GeoSR-4D \[32\] 57.6 49.6 58.0 55.2 48.0 65.2 79.6 59.0

**Quartet4D** **69.6** **58.0** **68.8** **66.0** **56.0** **74.8** **86.8** **68.6**

### 5.3. Quantitative Results

**Results on DSI-Bench and VLM4D.** Tab. 3 shows that Quartet4D outperforms 4D-specialized models on both benchmarks, including GSM \[36\] and GeoSR-4D \[32\] under matched training data and backbones (†). With Qwen3.5-9B, Quartet4D achieves the best overall scores among non-proprietary models on VLM4D, DSI-S, and DSI-G.

On DSI-Bench, gains across Object–Scene, Observer– Scene, and Observer–Object tasks support the effectiveness of relative trajectories in expressing 3D motion directly from the required perspective. Both the Qwen3.5-4B and 9B variants of Quartet4D surpass the reported GPT-5.6- Sol \[17\] results on DSI-S and DSI-G.

On VLM4D, Quartet4D is competitive with proprietary models at 4B and further improves at 9B. These results demonstrate that the benefits of question-aligned relative trajectories extend to broader 4D understanding. **Results on Quartet4D-Val.** Under matched training data and backbones, Quartet4D outperforms the SFT, GSM, and GeoSR-4D baselines across all seven categories with both backbones (Tab. 4). These gains support question-aligned trajectory evidence for interpreting motion and evolving spatial configurations.

### 5.4. Qualitative Results

Fig. 7 compares Quartet4D with the baselines. Using a question-aligned relative trajectory, Quartet4D correctly identifies the man’s backward movement relative to his

*Table 5. **Effect of trajectory inputs and question alignment on DSI-S.** The gains from relative over world trajectories and the drop under*

![Table 6](assets/seeing-motion-from-the-right-perspective-improving-mllms-with-question-aligned-r-9032a615/table-04.png)

*"How does the man move in the 3D scene relative to his starting position and orientation?"*

![Figure 7](assets/seeing-motion-from-the-right-perspective-improving-mllms-with-question-aligned-r-9032a615/figure-06.png)

*Figure 7. **Qualitative results.** Using question-aligned relative trajectories, Quartet4D correctly identifies the man’s backward movement, while the baselines confuse motion directions.*

starting position and orientation, while the baselines confuse it with forward movement. This example illustrates how grounding the required perspective and expressing motion as a relative trajectory enable more effective use of motion evidence for 4D QA. Additional qualitative results are provided in Appendix A5.

### 5.5. Analysis

**Ablations on Quartet4D components.** Tab. 5 examines the use of trajectory evidence and the benefit of questionaligned perspectives. World Trajectory expresses the pre-dicted target’s motion in fixed world coordinates, mainly benefiting Observer–Scene tasks where the anchored camera pose provides a reference for camera displacement relative to the scene. It remains competitive on Observer– Object Distance, where strong SFT performance leaves limited room for gains. However, it offers little consistent improvement over SFT on Object–Scene and Orientation,

*Table 6. **Effect of grounding and trajectory accuracy.***

![Table 7](assets/seeing-motion-from-the-right-perspective-improving-mllms-with-question-aligned-r-9032a615/table-05.png)

*Table 7. **Comparison of trajectory input formulations.***

Input formulation DSI-S

No Trajectory 44.6 Rule-based Summary 51.7 **56.7** Trajectory-QA MLLM

which still require *interpreting* world-coordinate motion from the question’s perspective. These selective benefits are consistent with the limited overall gains in Sec. 3. Quartet4D achieves broader gains across object motion, camera motion, and relative orientation, supporting the value of question-aligned references for QA. The performance drop under Zero Geometry, which removes trajectory information, indicates that Quartet4D uses the motion evidence.

**Effect of grounding and trajectory accuracy.** To assess how the quality of relative trajectory affects QA, we independently replace grounding outputs and D4RT trajectory estimates with ground-truth on BEDLAM2-Val (Tab. 6). Even with ground-truth (GT) 3D trajectories, correcting grounding improves accuracy, highlighting the importance of identifying the correct target and reference coordinate. Improving trajectory estimates also benefits both grounding settings, with GT for both yielding the best performance. These results indicate that Quartet4D effectively uses more accurate relative trajectories to improve QA performance.

**Comparison of trajectory input strategies.** Tab. 7 compares SFT (No Trajectory), rule-based directional summaries, and Trajectory-QA MLLM under matched QA supervision with only relative position input xt. Both trajectory variants use the same relative 3D motion. The gains from rule-based summaries over SFT alone show that geometric motion cues complement visual observations. Trajectory-QA MLLM further outperforms the rule-based variant, suggesting that learning from 3D motion sequences enables more effective use of question-relevant geometry than learning from predefined directional summaries.

## 6. Conclusion

We investigate how 3D trajectories should be expressed to help MLLMs learn to use motion evidence for 4D QA. Our controlled study shows that expressing trajectories from the question’s perspective enables more effective QA learning than world-coordinate inputs. Building on this finding, we present Quartet4D, which grounds the target and perspective to construct relative trajectories and learns to use them alongside visual evidence. Experiments on DSI- Bench and VLM4D demonstrate consistent improvements across multiple MLLM backbones, with ablations supporting both question alignment and learned trajectory use.

## LLM Usage Statement

The authors wrote all initial drafts and used GPT (OpenAI) and Claude (Anthropic) to refine the text, obtain manuscript feedback, search for related literature, and polish descriptions of prior work. ChatGPT was also used to generate baseline code for our pipeline and assist with figure preparation. GPT-6.1-Sol and GPT-6-Astra were used to generate QA annotations and perform additional verification of these annotations. The authors independently developed the research ideas, designed the experiments, analyzed the results, and drew the conclusions.

**Seeing Motion from the Right Perspective: Improving MLLMs with** **Question-Aligned Relative Trajectories for 4D Understanding**

## – Appendix –

In this supplementary material, we provide additional implementation details, dataset descriptions, analyses, and qualitative results that complement the main paper.

## Contents

**A1** **Experimental Details . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .** A1.1 Motivation study setup . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . A1.2 Training strategy . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . A1.3 Optimization settings . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

**A2** **Method Details . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .** A2.1 Rotation decoder . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . A2.2 Relative trajectory construction . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . A2.3 Trajectory features and normalization . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

**A3** **Dataset Details . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .** A3.1 Grounding annotations . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . A3.2 QA annotations . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . A3.3 Annotation checks and data splits . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

**A4** **Additional Experiments . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .** A4.1 Accuracy by Relative Trajectory Necessity . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . A4.2 Input component ablation . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . A4.3 Input formulation ablation . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

**A5** **Qualitative Results . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .** A5.1 Dynamic and static references . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . A5.2 Question-aligned perspective grounding . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . A5.3 Spatiotemporal transformations . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . A5.4 Motion in dynamic scenes . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . A5.5 Robustness to predicted geometry . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

**A6** **Limitations and Future Work . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .**

**A1. Implementation Details: Experiments**

The ablations in Tabs. 6 and 7 of the main paper use Qwen3.5-4B as the QA backbone. We use 8 NVIDIA A100 GPUs for all training and inference runs.

**A1.1. Experimental Setup for Motivation**

For the controlled study in Sec. 3 of the main paper, we construct questions from BEDLAM2 \[21\] using groundtruth camera poses, 3D human trajectories, and body orientations. We use 16,881 questions for training and 1,425 for validation. The validation set, BEDLAM2-Val, spans nine question types covering position, displacement, distance, speed, and combinations of these properties. Sec. A3 details how we construct the QA dataset. For each of the four conditions in Fig. 3 of the main paper, we independently fine-tune Qwen3.5-4B \[18\] with LoRA \[12\]. All four use the same 32 frames, question, and answer choices. The SFT (w/o Trajectory) baseline uses these inputs alone. The three trajectory variants also use the same ground-truth target sampled at the same 16 timesteps. **World** provides the target’s world-coordinate position pt and two displacements, pt−pt0 from the first valid timestep t0 and pt −pt−1 from the preceding timestep. **World +** **origin +** R adds the reference origin ot and the nine entries of the reference orientation matrix as separate inputs at each timestep. For questions that use a person’s orientation as the reference, we construct the axes from the person’s groundtruth heading. **Relative** uses the same origin and axes to transform the target position into the question’s reference frame. Let Ct denote the reference axes expressed in world coordinates. We compute xt = C⊤ t(pt−ot) and then form both displacements in that frame, xt −xt0 and xt −xt−1. For each example, we compute a single root mean square (RMS) scale from the target’s sampled positions in world coordinates. All three trajectory variants use this scale to normalize spatial quantities, including positions and displacements. The reference orientation matrix retains its unit axes. An MLP shared across timesteps maps each timestep’s trajectory features to one token. We train each model for three epochs (800 updates) with a global batch size of 64 and evaluate on all 1,425 validation questions every 80 updates. Fig. 3 reports the peak validation accuracy for each condition.

**A1.2. Training Strategy**

**Grounding training.** Tab. A1 summarizes the two stages for each module. We initialize joint training of the grounding module from the pretrained checkpoint. In Stage 1, we sample 13,458 person tracks with replacement per epoch. We draw 70% from tracks whose maximum rotation is at least 90◦in world or camera coordinates, and 30% from the remaining tracks. In Stage 2, we train the grounding module with the questions and grounding labels. Dynamic and

Static references use the same per-frame rotation targets. We omit Lrot and Ltemp on real videos, which lack groundtruth orientations. Sec. A3 reports the QA dataset counts separately. **QA training.** During warmup, BEDLAM2 annotations and geometric operators supply the target, reference fields, body or camera positions, and reference heading. For mixed training, we precompute the structured fields, entity masks, and reference rotations with the grounding module. D4RT \[30\] supplies the object trajectory and camera poses for both sources. We keep the grounding module and D4RT fixed while training Trajectory-QA MLLM. At evaluation, we predict the target, references, and anchor timesteps.

**A1.3. Optimization Settings**

All stages use AdamW, with a batch size of 128. Tab. A2 gives the optimizer and adapter settings for each module. **Optimization : Grounding.** In Stage 1, we train the rotation decoder at 10−4. In Stage 2, the rotation and SAM2 mask decoders share the LoRA learning rate, and the new heads and segmentation projection use 10−4. We freeze the SAM2 image encoder and set the temporal rotation loss weight to λ = 0.25. We train the trajectory MLP at 3 × **Optimization : QA.** 10−4, clip gradients at 1, and initialize a fresh optimizer for each stage.

**A2. Implementation Details: Quartet4D**

In this section, we describe the detailed architecture and design choice of Quartet4D.

**A2.1. Details about Rotation Decoder**

The architecture of the grounding module is illustrated in Fig. A1. After the structured fields, the grounding module appends a Frame t: \<R\> query for each sampled frame. The query attends to the visual features of the two-frame temporal patch containing frame t. Conditioned on the timestep and, for an object reference, its bounding box, the decoder predicts a 6D rotation representation \[37\] that we orthogonalize to obtain Rt in current camera coordinates. **Camera and world reference orientations.** The same decoder supplies Rt in Eq. 6 for both `CAM` and `WORLD`. For `CAM`, the reference axes follow the camera’s right, down, and forward directions. The decoder receives no object bounding box and is supervised against the identity matrix. For `WORLD`, the decoder predicts the full 3D worldreference axes, including their horizontal directions.

**A2.2. Relative Trajectory Construction**

**Mask-guided position estimation.** Following LISA \[14\], we project each \<SEG\> token’s hidden state into sparse

Table A1. **Training stages for grounding and QA.** The grounding rows list supervision targets. The QA rows list the trajectory input used for answer supervision.

## Module Stage Training data

## Supervision / QA input Epochs

Pretraining BEDLAM2 Body rotations in camera coordinates 1 Epoch **Grounding** Joint training BEDLAM2 + Real Structured fields, Object masks, and Rotations 3 Epochs

Warmup BEDLAM2 Ground-truth relative trajectories 1 Epoch **QA** Mixed training BEDLAM2 + Real Predicted relative trajectories 1 Epoch

Table A2. **Optimization settings.** The two grounding learning rates correspond to Stages 1 and 2. The two QA warmup lengths correspond to synthetic and mixed training.

## Setting Grounding

## QA

![Equation 7](assets/seeing-motion-from-the-right-perspective-improving-mllms-with-question-aligned-r-9032a615/eq-07.png)

AdamW 0.01 0 Weight decay LoRA rank / α LoRA learning rate

![Equation 8](assets/seeing-motion-from-the-right-perspective-improving-mllms-with-question-aligned-r-9032a615/eq-08.png)

Learning rate decay Cosine Linear 26 / 19 Warmup updates

SAM2 \[19\] prompts shared across frames. We sample point queries inside the resulting object masks and track them in 3D with D4RT \[30\]. We retain points with finite coordinates and confidence, visibility probability above 0.5, and an in-bounds image projection inside the predicted mask. At least four points are required for a valid estimate. We average their 3D and image-plane coordinates with equal weights. For `CAM`, we use the estimated camera center.

**Reference origin and axes.** The origin and orientation For a Static refhave independent temporal modes. erence, ORIGIN T and ORIENTATION T specify the respective anchor timesteps torg and tori. Let rt denote the selected origin’s position in the common reconstruction frame. We set

![Equation 9](assets/seeing-motion-from-the-right-perspective-improving-mllms-with-question-aligned-r-9032a615/eq-09.png)

Dynamic, rt Static.

## o

![Equation 10](assets/seeing-motion-from-the-right-perspective-improving-mllms-with-question-aligned-r-9032a615/eq-10.png)

Let Ft rotate vectors from current camera coordinates into the reconstruction frame. The reference axes are

![Equation 11](assets/seeing-motion-from-the-right-perspective-improving-mllms-with-question-aligned-r-9032a615/eq-11.png)

Dynamic, FtRt Static.

## C

![Equation 12](assets/seeing-motion-from-the-right-perspective-improving-mllms-with-question-aligned-r-9032a615/eq-12.png)

For a `WORLD` origin, ot = 0. For axis-independent quantities such as distance to the origin or speed in a fixed frame, the structured output omits `ORIENTATION`. We denote this case by Not Required and use Ct = I.

*"How does the car move relative to its*

*starting position and orientation?"*

Grounding Module

Structured grounding

TARGET : \<SEG\> ORIGIN : TARGET  / Static  / t = 0 ORIENTATION : TARGET  / Static  / t = 0

\<R\_0\> ... \<R\_t\>

\<SEG\>

Mask Decoder initialized from SAM2

Bbox + Time

Encoding

+

*Object masks*

Rotation Decoder

\[ R \]

D4RT

*Reference Rotations*

Question-aligned perspective

Orientation  R0

Origin  o = p0

Target  pt

Figure A1. **Detailed architecture of the grounding module.**

**A2.3. Trajectory Features and Normalization**

**Feature validity.** A relative position is valid when the target and origin positions, the target’s image-plane coordinates, and any required reference basis are available and finite. For a Static origin or orientation, we check the corresponding position or basis at its anchor timestep. Both displacement terms require valid endpoint positions, and the

Question Coverage

Origin Mode

Object translation · 6,067 (17.3%)

Object rotation · 2,124 (6.0%)

Camera motion · 2,507 (7.1%)

Relative position · 6,067 (17.3%)

35,169

Reference Axes

Relative position change · 6,067 (17.3%)

Distance change · 6,067 (17.3%)

Speed change · 1,944 (5.5%)

Compositional questions · 4,326 (12.3%)

(a) Quartet4D-Train

Question Coverage

Origin Mode

Object translation · 250 (14.3%)

Object rotation · 250 (14.3%)

Camera motion · 250 (14.3%)

1,750

Relative position · 250 (14.3%)

Reference Axes

Relative position change · 250 (14.3%)

Distance change · 250 (14.3%)

Speed change · 250 (14.3%)

(b) Quartet4D-Val

Orientation Mode

Dynamic · 10,835 (30.8%)

Dynamic · 21,235 (60.4%)

Static · 16,332 (46.4%)

Static · 13,934 (39.6%)

Not required · 8,002 (22.8%)

Target

Body axes · 15,790 (44.9%) Not required · 8,002 (22.8%) Camera axes · 10,158 (28.9%) World axes · 1,147 (3.3%) Image axes · 72 (0.2%)

Object · 23,249 (66.1%)

Camera · 11,920 (33.9%)

Orientation Mode

Dynamic · 543 (31.0%)

Dynamic · 894 (51.1%)

Static · 700 (40.0%)

Static · 856 (48.9%)

Not required · 507 (29.0%)

Target

Body axes · 821 (46.9%) Not required · 507 (29.0%) Camera axes · 325 (18.6%) World axes · 50 (2.9%) Image axes · 47 (2.7%)

Object · 1,186 (67.8%)

Camera · 564 (32.2%)

Figure A2. **Detailed statistics in Quartet4D-Train and Quartet4D-Val.** The five panels show question coverage, origin mode, orientation mode, reference axes, and target.

adjacent-step difference also requires a positive time interval. We fill missing coordinates with zeros and mark them with validity indicators. **Spatial normalization.** We multiply both displacement terms by a fixed gain of 10, then divide the relative positions and both displacement terms by the root mean square (RMS) magnitude of the valid relative positions over all target and time slots for the question. We use a scale of one if the question has no valid positions or their RMS magnitude is zero. The normalized features preserve distance ratios and relative speed changes within a trajectory. Two questions about the same clip can have different scales when they use different references. **QA input sequence.** We insert the trajectory tokens in temporal order after the video tokens and before the question and answer options. The validity gate multiplies the MLP output, so invalid timesteps retain their sequence positions as zero embeddings.

**A3.** **Details** **about** **Quartet4D-Train** **and** **Quartet4D-Val**

Fig. A2 summarizes question types, targets, and reference frames in Quartet4D-Train and Quartet4D-Val. Quartet4D- Train contains 35,169 questions across eight types from 8,558 video clips, while Quartet4D-Val contains 250 questions evenly for each of seven types. Both splits cover dy-

namic and static reference conditions, with body axes serving as the most common orientation reference. Objects are the target in roughly two-thirds of each split; 23,249 of 35,169 training questions and 1,186 of 1,750 validation questions. The remaining questions target the camera. The detailed annotation pipeline is illustrated in Fig. A3.

**A3.1. Grounding Annotations**

In BEDLAM2, the question metadata supplies the target, origin, orientation, temporal modes, and anchor indices. Rendered instance masks identify the referenced people, and camera and body poses give the full 3D rotation targets. For Koala-36M, video annotations identify the entities, visible boxes, reference roles, and timestamps. We use the boxes to obtain SAM2 pseudo-masks and supervise segmentation only where a valid mask is available. The real clips supply no numerical rotation targets. The reference-axis labels in Fig. A2 describe the questions. Body axes refer to an entity, while image-plane directions use the camera-axis representation. A travel direction can define an axis cue in the annotation. These cues do not introduce additional decoder classes.

**A3.2. QA Annotations**

**BEDLAM2.** For each interval, we compute the answer from ground-truth trajectories in the reference frame specified by the question. For example, the question in Fig. A3

1  Select clip & target 2  Set reference frame 3  Determine answer 4  Build question & Choices 5  Validate & Export

Synthetic (BEDLAM2)

Select target person

Entity + reference

Compute answer

GT identity + Video frames

GT: Mesh, Pose, Camera

Rules on GT geometry

P1 Target

In front; same distance

Camera · current Origin

Camera · fixed at start Axes

Geometry checks

P1 · Target person

✓Frame sampling agreement ✓Threshold stability ✓Clip-boundary stability ✓Target visibility

GT mask R(t) · camera-relative

Rendered video GT identity + geometry

Real (Koala-36M)

Screen event clip

Entity + reference

Annotate relation

Stable entities

MLLM: Entity, Boxes, Axes

MLLM: Compare frames

k9 moves forward In its initial body frame

← Initial front (bow)

Earlier Later

k9 (kayak No. 9) Target

k9 · kayak No. 9

Hull centre · start Origin

Event clip: *Kayak passing a fixed buoy*

Kayak moves past the fixed buoy

Body · fixed at start Axes

Box prompts on selected frames

Reference fields Box prompts → SAM2 masks → validity check

QA validation

Render QA

Visual–Answer agreement Question–Answer consistency

Template + Semantic distractors

From the observer’s initial view, where is P1 at the end, and how has the distance changed?

QA Labels

A : In front, same distance

A In front, same distance

To the left, closer B

Grounding Labels

C In front, farther

Roles · Modes · Time anchors

D Behind, same distance

GT masks GT orientation R(t)

GT masks + R(t) + reference fields

QA validation

Caption / QA → MCQ

Caption–QA consistency Duplicate question check

Caption + QA → 4 choices

K9 moves forward, passing the buoy.

QA Labels

In its initial body frame, which direction does No. 9 move?

C · Moving forward

A Moving left

Grounding Labels

Moving right B

Roles · Modes · Time anchors

C Moving forward

Valid SAM2 pseudo masks

D Moving backward

No numeric rotation GT

Figure A3. **Dataset annotation pipeline.** Both branches generate 4D questions and answers about a target entity in a specified reference frame. For synthetic videos (BEDLAM2), answers are computed from ground-truth geometry and person trajectories. For real videos (Koala-36M), answers are derived from entity and motion annotations supported by video frames. The generated QA pairs are checked before export.

uses the observer’s current position as the origin and fixes the axes to the initial view. The target’s final position in this frame and the change in its distance from the observer determine the answer. A deterministic template renders the question, the correct choice, and three distractors. A blind visual reviewer checks whether the relevant motion is visible in the sampled frames, and a semantic reviewer checks the wording and choices against the verified geometric facts.

**Koala-36M.** We screen timestamped frames for intervals in which an identifiable entity moves, a spatial relation changes, or the camera moves relative to the scene. A single annotation prompt refines each interval, identifies the target and reference frame, and links the observed motion to evidence frames, captions, and QA pairs. For example, the bow and stern of the white kayak in Fig. A3 establish its initial forward axis. Its subsequent motion along this axis supports the answer *moving forward*. We then convert visually supported QA pairs into four-choice questions, pre-serving the reference frame and answer.

We use GPT-6.1-Sol and GPT-6-Astra for QA annotation and verification. Fig. A11 shows the core instructions alongside the corresponding stages of dataset annotation construction.

**A3.3. Annotation Checks and Data Splits**

For BEDLAM2, we check that the answer agrees between dense and 16-frame samples and remains stable when decision thresholds are scaled by 0.9 or 1.1 and interval boundaries move inward by 0.1 seconds. For directional questions, we check agreement between heading-based and fullrotation labels. Separate checks assess visual evidence and the semantic consistency of the question, reference, and choices. For real videos, the annotation records the relevant interval and evidence frames. We check the English choices for distinct meanings and remove duplicates. Uncertain cases are flagged separately from visual-supported annotations. The final Quartet4D-Train and Quartet4D-Val manifests have no shared question IDs or released clip IDs. The

motivation training and validation splits inherit the BED- LAM2 source and group split and share no source videos, groups, crops, or question IDs. The BEDLAM2 portions of Quartet4D-Train and Quartet4D-Val come from the motivation training pool, separate from BEDLAM2-Val.

**A4. Additional Experiments**

**A4.1. Accuracy by Relative Trajectory Necessity**

We examine how the benefit of question-aligned relative trajectories varies with the perspective required to answer a question. We use GPT-6-Astra to group questions from VLM4D and DSI-S into four levels of relative trajectory necessity according to the criteria in Fig. A4. **Low** questions can often be answered from appearance alone, while **Mid-Low** questions can often be answered from motion in the image plane. **Mid-High** questions involve 3D motion or changing spatial relationships, such as the direction of camera’s rotation. **High** questions require interpreting position or motion in the reference coordinate specified by the question, such as a person’s body orientation. Most questions in VLM4D (Tab. A3) fall in the Mid- Low group, which therefore carries the most weight in the overall accuracy. Across VLM4D and DSI-S (Tab. A3 and Tab. A4), Quartet4D achieves the highest accuracy in the Mid-High and High groups. These results suggest that question-aligned relative trajectories help models reason about motion and changing spatial relationships in 3D. By expressing the target’s motion directly from the perspective required by the question, Quartet4D helps MLLMs use 3D trajectory evidence to answer such perspective-aware 4D questions more accurately.

**A4.2. Ablation on Input Components**

Tab. A5 examines what the Motion, UV, and Time/Validity features in Tab. 2 of the main paper contribute to the relative XYZ positions. Motion makes displacement explicit, UV locates the target in the image, and Time/Validity indicates when a position is sampled and whether it is valid. The validity gate on the projected token remains active in every configuration. With Qwen3.5-4B, combining Motion, UV and Time/Validity yields the best overall performance on both benchmarks. The differences across configurations are more pronounced on DSI-S than on VLM4D.

**A4.3. Ablation on Input Formulations**

Tab. A6 examines how the representation of the same trajectory affects its use for QA. The four training-free conditions use Qwen3.5-4B with the same 32 video frames. *No Trajectory* uses only the video and the question. *Raw* *Inputs* presents the 16 normalized XYZ positions (xt) as text in temporal order. After the video input, *Raw Inputs* *+ Direction Guide* presents the XYZ sequence with the

instruction “In this relative coordinate frame, +X means right, +Y down, and +Z forward; negative signs mean the opposite directions.” At the same position in the prompt, *Rule-based Summary* reports the direction of the largestmagnitude component of the target’s displacement in the question-aligned reference coordinate (e.g., *“Relative dis-* *placement: forward.”*). In both the training-free and QAsupervised settings, we insert the summary between the video and the question. Without QA supervision, providing the XYZ sequence improves accuracy over video alone, and explaining the axes yields a further gain. The rule-based summary performs best in this setting, suggesting that an explicit direction label makes the trajectory easier to interpret. With QA supervision, Trajectory-QA MLLM achieves higher accuracy using the ordered XYZ positions than the summaryconditioned model, suggesting that the model learns to use 3D trajectories beyond the dominant direction of displacement.

**A5. Additional Qualitative Results**

**A5.1. Motion under Dynamic and Static References**

In both examples in Fig. A6, the camera is the target, but the questions specify different origins and axes. The first uses a Dynamic body reference: the origin follows the character, and the axes turn with the character’s body. In this frame, the observer moves from behind the character to the character’s right. The second uses a Static reference anchored to the camera’s initial position and orientation. The vertical component of the resulting trajectory shows that the camera moves upward relative to its starting pose.

**A5.2. Question-aligned Perspective Grounding**

Fig. A7 shows how two questions about the same car’s motion specify different reference frames. For the first question, grounding module uses the camera’s perspective, and the resulting trajectory shows leftward motion. For the second, it uses the car’s own orientation, and the resulting trajectory shows forward motion.

**A5.3. Motion Reasoning under Spatiotemporal** **Transformations**

Fig. A8 shows two turning sequences from DSI-S, one with the skater as the target and one with the observer as the target. We compare each original sequence with its horizontally flipped, temporally reversed, and flipped-and-reversed variants. In these examples, mirroring exchanges left and right turns, while reversing the frame order changes whether the target travels forward or backward. The independently predicted trajectories reflect these changes, and Quartet4D correctly describes the motion in all four variants of each sequence.

Table A3. **Quantitative results on VLM4D by the necessity of relative trajectory.** All scores are accuracies, and N denotes the number of questions. **Bold** and underline denote the best and second-best scores within each backbone and column, respectively.

Low Mid-Low Mid-High High Overall Model Method

![Equation 13](assets/seeing-motion-from-the-right-perspective-improving-mllms-with-question-aligned-r-9032a615/eq-13.png)

Zero-shot 47.5 56.3 63.9 62.0 57.2 **58.8** SFT Baseline 60.9 68.3 72.0 62.3 Qwen3.5-4B **58.8** **63.2** **64.0** World Trajectory 69.6 67.0

**Quartet4D** **71.3** **76.0** **64.0** 57.5 62.4

Zero-shot 51.3 58.9 65.7 70.0 60.0 **63.8** **63.9** SFT Baseline 72.2 74.0 65.5 Qwen3.5-9B World Trajectory 57.5 63.0 73.5 73.0 64.6

**Quartet4D** **63.9** **74.8** **79.0** **65.9** 57.5

Table A4. **Quantitative results on DSI-S by the necessity of relative trajectory.** All scores are accuracies, and N denotes the number of questions. **Bold** and underline denote the best and second-best scores within each backbone and column, respectively. “–” denotes an empty category.

Low Mid-Low Mid-High High Overall Model Method ()

![Equation 14](assets/seeing-motion-from-the-right-perspective-improving-mllms-with-question-aligned-r-9032a615/eq-14.png)

Zero-shot – 36.1 41.2 39.7 38.5 SFT Baseline – 42.0 49.4 45.4 44.6 Qwen3.5-4B World Trajectory – 43.3 52.8 51.7 48.5

**Quartet4D** **45.3** **65.3** **69.7** **59.6** –

Zero-shot – 42.5 43.9 43.9 43.4 SFT Baseline – 48.6 48.9 47.7 48.2 Qwen3.5-9B World Trajectory – 48.7 50.3 48.8 49.0

**Quartet4D** **51.2** **66.1** **72.4** **63.3** –

Relative Trajectory Necessity

Low

Mid-Low

Visual Cues & Recognition

Apparent Image Motion

Recognition and counting rely mainly on visual evidence, relative motion adds little.

Motion is judged as it appears in the camera view, with less need for 3D dynamic context.

Example How many cars are parked in place?

Example Is the person getting closer or farther from the camera?

Mid-High

High

Perspective-aligned Motion

Motion needs to be interpreted from the perspective specified by the question.

Example Is the camera moving clockwise or counterclockwise around the girl?

Example Relative to the observer's orientation, does the object move left or right?

Figure A4. **Perspective awareness in 4D QA.** The four levels group questions by the evidence needed to answer them, from visual recognition (Low) to reasoning about motion in a question-aligned coordinate system (High). Each level includes an example question.

Table A5. **Ablation on trajectory input components.** All configurations include XYZ inputs. Checkmarks indicate additional input components.

Motion UV Time/Validity DSI-S VLM4D

56.7 62.1 ✓ 58.9 62.4 ✓ 57.9 63.4 ✓ 56.8 62.6 ✓ ✓ 56.9 62.3 ✓ ✓ 57.0 63.3 ✓ ✓ 58.7 63.4

✓ ✓ ✓ **59.6** **64.0**

Table A6. **Comparison of input formulations and QA supervi-** **sion.**

Setting Input formulation DSI-S

No Trajectory 38.5 Raw Inputs 40.4 Raw Inputs + Direction Guide 42.2 Rule-based Summary 49.0

Training-free

No Trajectory 44.6 Rule-based Summary 51.7 **56.7** Trajectory-QA MLLM (XYZ)

QA supervision

**A5.4. Interpreting Motion in Dynamic Scenes**

Fig. A9 shows why the motion of the reference matters even when the target’s world trajectory is known. In the first example, the camera travels farther than the cobra. Expressing the cobra’s position relative to the moving camera reveals its leftward displacement in the camera frame. In the second, the observer remains nearly stationary in world coordinates. As the man moves and turns, however, the observer’s position in his body frame changes from in front of him to his left. Here, the change in the observer’s relative position arises primarily from the motion of the reference itself.

**A5.5. Robustness to Predicted Geometry**

In Fig. A10, we hold the video input and QA model fixed and independently vary whether the grounding and 3D trajectories come from predictions or ground truth. For the first question, the four resulting relative trajectories differ in their coordinates but agree on how the distance to the camera changes. For the second, they preserve the direction of camera motion relative to the person’s changing orientation. These question-relevant relations support the same correct answer in all four settings for each example, including when both grounding and trajectories are predicted.

(a) Small-object orientation

*"How is the car’s location moving to its starting orientation and location?"*

Relative Trajectory Failure Case

1 +z

Estimated heading:

front / back reversed

x y

3

Ours Backward

Correct Forward

(b) D4RT tracking loss

*"How does the observer's position changerelative to the plane's own orientation?"*

Relative Trajectory Failure Case

Aircraft stays visible, but 3D tracks disappear

+z 1

Origin Reference R

+x

from plane's Ours

right to left

+y

3

from plane's Correct

No 3D estimate

left to right

in Frame 4

Figure A5. **Failure cases.**

**A6. Limitations and Future Work**

Fig. A5 illustrates two challenging examples. In (a), the distant vehicle occupies only a few pixels, making its front difficult to distinguish from its rear. As a result, Quartet4D confuses forward and backward motion in the vehicle’s reference frame. In (b), D4RT provides no 3D track for the aircraft in the later frames, even though it remains visible. The QA model therefore receives only the initial portion of its relative trajectory, thus leading to the wrong answer. Future work could improve the reliability of question-aligned relative trajectories through better recognition of small objects by the MLLM and more robust 3D tracking.

*(a) "How does the observer move relative to the character’s own orientation?"*

Grounding Output

Input Frames & Predicted Orientation

Camera TARGET

1

2

Character ORIGIN

Pred. R Pred. R

ORIGIN\_MODE Dynamic

ORIGIN\_T —

3

4

Character ORIENTATION

ORIENTATION\_MODE Dynamic

Pred. R Pred. R

ORIENTATION\_T —

Relative Trajectory

Answer Choices

from character’s left to back A

from character’s left to right B

✗   GeoSR ✗   GSM from character’s back to left C

from character’s back to right ✓  Ours D

*(b) "In this video clip, relative to its starting orientation and location, how is the observer's location moving?"*

Grounding Output

Input Frames & Predicted Orientation

Camera TARGET

1

2

Camera ORIGIN

CAM

CAM

ORIGIN\_MODE Static

ORIGIN\_T

3

4

Camera ORIENTATION

ORIENTATION\_MODE Static

CAM

CAM

ORIENTATION\_T

Relative Trajectory

Answer Choices

✗   GSM Moving forward A

Moving upward ✓  Ours B

✗   GeoSR Moving downward C

Moving backward D

Figure A6. **Motion under dynamic and fixed references.** (a) the camera moves from behind the character to the character’s right in the character’s current frame. (b) the camera moves upward relative to its initial pose.

*(a) "From the camera's initial viewpoint, what direction is the car moving towards?"*

Relative Trajectory

*(b) "Is the car driving forwards or backwards from its initial viewpoint?"*

Relative Trajectory

Answer Choices

Not moving A

Right B

Towards the camera C

Left ✓  Ours D

Answer Choices

Towards A

Not moving B

Backwards C

Forwards ✓  Ours D

Figure A7. **Two perspectives on the same motion.** Each question determines the reference frame in which the car’s trajectory is expressed. The car moves left in the camera’s initial frame (a) and forward in its own frame (b). Frames and questions are sampled for illustrative purpose.

*(a) Skater turning in the initial body frame*

Original

Horizontal Flip

Pred. R

Pred. R

Pred. R

Pred. R

Pred. R

Pred. R

Pred. R

Pred. R

GT Moving forward and turning left

GT Moving forward and turning right

*(b) Observer turning in the initial camera frame*

Original

Horizontal Flip

CAM

CAM

CAM

CAM

CAM

CAM

CAM

CAM

GT Moving forward and turning left

GT Moving forward and turning right

Time Reversal

Time Reversal + Flip

Pred. R

Pred. R

Pred. R

Pred. R

Pred. R

Pred. R

Pred. R

Pred. R

GT Moving backward and turning left

GT Moving backward and turning right

Time Reversal

Time Reversal + Flip

CAM

CAM

CAM

CAM

CAM

CAM

CAM

CAM

GT Moving backward and turning left

GT Moving backward and turning right

Figure A8. **Motion reasoning under horizontal flips and temporal reversals.** For both the skater and the observer, Quartet4D predicts a trajectory independently for each of the four video variants and correctly describes the resulting motion. For all eight inputs, the predicted answer matches the ground-truth answer shown below the trajectory.

*(a) "What direction is the robotic cobra moving towards?"*

World Trajectories + Reference R

Input Frames

1

2

Relative Trajectory

Motion Interpretation

TARGET Cobra

ORIGIN + AXES Camera

The camera moves farther than the cobra. In the moving camera frame, the cobra shifts left.

GT Left ✓  Ours

*(b) "In this video, how does the observer's position change relative to the man's own orientation?"*

World Trajectories + Reference R

Input Frames

1

2

Relative Trajectory

Motion Interpretation

TARGET Camera

ORIGIN + AXES Man

The camera is nearly stationary. The man’s translation and rotation move the observer from front to left in his frame.

GT From man’s front to left ✓  Ours

Figure A9. **World and relative trajectories under a moving reference.** The world trajectories show how the target and reference move through the scene. The relative trajectories show the cobra’s motion in the camera frame and the observer’s motion in the man’s body frame.

*(a) Distance to camera*

Pred. G / Pred. T

RGB & Question

*"How does the distance between the person in* *the purple shirt and the camera compare at* *the start and end?"*

✓Closer at the end

Closer at the end

✓

GT: Closer at the end

*(b) Human orientation*

Pred. G / Pred. T

RGB & Question

Pred. R

Pred. R

Pred. R

Pred. R

*"Relative to the person in the green top, how*

✓Right to the forward

✓Right to the forward

GT: Right to the forward

GT G / Pred. T

Pred. G / GT T

GT G / GT T

✓Closer at the end

✓Closer at the end

GT G / Pred. T

Pred. G / GT T

GT G / GT T

✓Right to the forward

✓Right to the forward

Figure A10. **Answer stability under predicted and ground-truth geometry.** Grounding (G) and 3D trajectories (T) are varied independently. All four combinations yield the correct answer for both the change in distance to the camera and the camera’s motion relative to the person.

**BEDLAM2** Synthetic video

## 1. Select a clip and target

**Clip screening.** “For each promising interval, identify the moving entity and visible evidence. If the useful movement is brief, propose a subclip that retains enough context before and after it to identify the person and understand the event.”

## 2. Define the reference frame

Assign the target, origin, axes, and time anchors. Project body meshes into each frame to obtain masks, and use body and camera poses to compute rotations in camera coordinates.

## 3. Compute the geometric answer

Compute the answer in the specified frame. Check agreement between dense and 16-frame trajectories and stability under small changes to thresholds and interval boundaries.

## 4. Generate and review QA

Use a template to generate the question, the correct choice, and three distractors. **Blind RGB review.** Withhold the answer. “Do not invent motion during occlusion or between widely spaced frames. \[...\] For every suspected defect, identify the relevant entity or phrase, cite frame indices/timestamps when applicable, and describe the observable evidence.” **Semantic review.** Supply the answer and geometric facts. “Parse the question into entity roles, reference policies, temporal

## 5. Export QA and grounding labels

Save the four-choice QA record with its answer. Grounding labels include reference fields, time anchors, and ground-truth masks and rotations.

**Koala-36M** Real video

## 1. Screen clips for motion

“For each promising temporal region, identify what is seen at two or more actual observed timestamps: which distinguishable actor/reference persists, and what location, relation or viewpoint changes. Describe direct observations separately from inferred world motion.”

## 2. Identify entities and their reference frame

“Every relation and question has its own TARGET, ORIGIN, ORIENTATION, time interval. ORIGIN selects the positional point; ORIENTATION selects the axes.” Mark non-camera entities with boxes in selected frames.

## 3. Annotate the visible relation

“A static target can change coordinates because its observer moves/turns. Describe the relative change without asserting that target’s world translation. \[...\] Include the time evolution and named reference.”

## 4. Link captions and QA

**Joint annotation.** “The references, direction, times and quantities in caption, question, answer and structured roles must agree. Supporting facts remain tied to observed frames.” **Four-choice conversion.** “Preserve the reference frame and the supported answer. Add three distinct distractors so that only one choice is correct.” **Pilot RGB review.** “Do not adopt the annotator’s axis cue as proof. Distinguish an axis that cannot be observed from a visually contradicted axis sign.”

## 5. Export QA and grounding labels

Save the four-choice QA record with its answer. For grounding, retain reference fields, time anchors, and valid SAM2 masks propagated from sparse boxes or points.

Figure A11. **Annotation prompts and processing steps.** The five stages of each branch follow Fig. A3. Koala-36M stages 2-4 are proceeded on a single annotation prompt, followed by a separate Multiple Choice Question (MCQ) conversion step. \[. . . \] indicate omissions from the original prompts.

## References

\[1\] Shuai Bai, Yuxuan Cai, Ruizhe Chen, Keqin Chen, Xionghui Chen, Zesen Cheng, Lianghao Deng, Wei Ding, Chang Gao, *arXiv* Chunjiang Ge, et al. Qwen3-vl technical report. *preprint arXiv:2511.21631*, 2025. 6, 7

\[2\] Qihang Cao, Haoyuan Li, Zihan Guo, Sensen Gao, Zihui Gao, Huixin Zhang, Fan He, Jianhua Han, Hang Xu, Xiaodan Liang, et al. Dynthinker: Unifying static 3d and dynamic *arXiv preprint arXiv:2610.20598*, 4d spatial reasoning. 2026. 2, 3

\[3\] Boyuan Chen, Zhuo Xu, Sean Kirmani, Brain Ichter, Dorsa Sadigh, Leonidas Guibas, and Fei Xia. Spatialvlm: Endowing vision-language models with spatial reasoning capabilities. In *Proceedings of the IEEE/CVF conference on com-* *puter vision and pattern recognition*, pages 14455–14465, 2024. 2

\[4\] Zeren Chen, Xiaoya Lu, Zhijie Zheng, Pengrui Li, Lehan He, Yijin Zhou, Jing Shao, Bohan Zhuang, and Lu Sheng. Geometrically-constrained agent for spatial reasoning. In *Proceedings of the IEEE/CVF Conference on Computer Vi-* *sion and Pattern Recognition*, pages 38689–38699, 2026. 2, 3

\[5\] Zhangquan Chen, Manyuan Zhang, Xinlei Yu, Xiang An, Bo Li, Xin Xie, ZiDong Wang, Mingze Sun, Shuang Chen, Hongyu Li, et al. 4dthinker: Thinking with 4d im*arXiv preprint* agery for dynamic spatial understanding. *arXiv:2605.05997*, 2026. 3, 6, 7

\[6\] Seokju Cho, Abhishek Badki, Hang Su, Jindong Jiang, Ziyao Zeng, Seungryong Kim, Sifei Liu, and Orazio Gallo. 4dpqa: Scalable qa for 4d perception in vision language models. *arXiv preprint arXiv:2606.11568*, 2026. 1, 3

\[7\] Gheorghe Comanici, Eric Bieber, Mike Schaekermann, Ice Pasupat, Noveen Sachdeva, Inderjit Dhillon, Marcel Blistein, Ori Ram, Dan Zhang, Evan Rosen, et al. Gemini 2.5: Pushing the frontier with advanced reasoning, multimodality,

long context, and next generation agentic capabilities. *arXiv* *preprint arXiv:2507.06261*, 2025. 7 \[8\] Zhiwen Fan, Jian Zhang, Renjie Li, Junge Zhang, Runjin Chen, Hezhen Hu, Kevin Wang, Peihao Wang, Huaizhi Qu, Shijie Zhou, et al. Vlm-3r: Vision-language models augmented with instruction-aligned 3d reconstruction. In *Pro-* *ceedings of the IEEE/CVF conference on computer vision* *and pattern recognition*, pages 31054–31065, 2026. 3 \[9\] Rongxin Gao, Yuzhi Huang, Dongxuan Liu, Chu Li, Zhenye Wang, Jie Wu, Shuzhao Xie, Jingyan Jiang, Xinghao Ding, Xiaotong Tu, et al. Dyntrace: Tracking dynamic object evidence for 4d spatio-temporal reasoning in mllms. In *Pro-* *ceedings of the 34th ACM International Conference on Mul-* *timedia*, pages 2246–2255, 2026. 2, 3

\[10\] Xiangjun Gao, Zhensong Zhang, Dave Zhenyu Chen, Songcen Xu, Long Quan, Eduardo P ́erez-Pellitero, and Youngkyoon Jang. Map2thought: Explicit 3d spatial reasoning via *arXiv preprint arXiv:2601.11442*, metric cognitive maps. 2026. 3

\[11\] Su Ho Han, Jeongseok Hyun, Pilhyeon Lee, Minho Shim, Dongyoon Wee, and Seon Joo Kim. Decomposed attention

fusion in mllms for training-free video reasoning segmentation. In *International Conference on Learning Representa-* *tions*, pages 28342–28370, 2026. 4

\[12\] Edward J Hu, Yelong Shen, Phillip Wallis, Zeyuan Allen- Zhu, Yuanzhi Li, Shean Wang, Lu Wang, and Weizhu Chen. Lora: Low-rank adaptation of large language models. *arXiv* *preprint arXiv:2106.09685*, 2021. 6, 11

\[13\] Yuzhi Huang, Kairun Wen, Rongxin Gao, Dongxuan Liu, Yibin Lou, Jie Wu, Jing Xu, Jian Zhang, Zheng Yang, Yunlong Lin, et al. Thinking in dynamics: How multimodal large language models perceive, track, and reason dynamics in physical 4d world. *arXiv preprint arXiv:2603.12746*, 2026. 2

\[14\] Xin Lai, Zhuotao Tian, Yukang Chen, Yanwei Li, Yuhui Yuan, Shu Liu, and Jiaya Jia. Lisa: Reasoning segmentation via large language model. In *2024 IEEE/CVF Conference* *on Computer Vision and Pattern Recognition (CVPR)*, pages 9579–9589. IEEE, 2024. 5, 11

\[15\] Phillip Y Lee, Jihyeon Je, Chanho Park, Mikaela Angelina Uy, Leonidas Guibas, and Minhyuk Sung. Perspectiveaware reasoning in vision-language models via mental imagery simulation. In *Proceedings of the IEEE/CVF inter-* *national conference on computer vision*, pages 9241–9251, 2025. 3, 4

\[16\] Haoyuan Li, Qihang Cao, Tao Tang, Kun Xiang, Zihan Guo, Jianhua Han, JiaWang Bian, Hang Xu, and Xiaodan Liang. Thinking with geometry: Active geometry integration for spatial reasoning. *arXiv preprint arXiv:2602.06037*, 2026. `https://developers.`

\[17\] OpenAI. GPT-5.6 Sol. `openai.com/api/docs/models/gpt-5.6-sol`, 2026. OpenAI API model documentation. Accessed: 2026- 09-18. 7

\[18\] Qwen Team. Qwen3.5: Towards native multimodal agents, 2026. 6, 7, 11

\[19\] Nikhila Ravi, Valentin Gabeur, Yuan-Ting Hu, Ronghang Hu, Chaitanya Ryali, Tengyu Ma, Haitham Khedr, Roman

R ̈adle, Chloe Rolland, Laura Gustafson, et al. Sam 2: Segment anything in images and videos. In *International Con-* *ference on Learning Representations*, pages 28085–28128, 2025. 12

\[20\] Aaditya Singh, Adam Fry, Adam Perelman, Adam Tart, Adi Ganesh, Ahmed El-Kishky, Aidan McLaughlin, Aiden Low, AJ Ostrow, Akhila Ananthram, et al. Openai gpt-5 system card. *arXiv preprint arXiv:2601.03267*, 2025. 7

\[21\] Joachim Tesch, Giorgio Becherini, Prerana Achar, Anastasios Yiannakidis, Muhammed Kocabas, Priyanka Patel, and Michael J. Black. BEDLAM2.0: Synthetic humans and cameras in motion. In *The Thirty-ninth Annual Conference on* *Neural Information Processing Systems Datasets and Bench-* *marks Track*, 2025. 3, 6, 11

\[22\] Qiuheng Wang, Yukai Shi, Jiarong Ou, Rui Chen, Ke Lin, Jiahao Wang, Boyuan Jiang, Haotian Yang, Mingwu Zheng, Xin Tao, et al. Koala-36m: A large-scale video dataset improving consistency between fine-grained conditions and video content. In *2025 IEEE/CVF Conference on Computer* *Vision and Pattern Recognition (CVPR)*, pages 8428–8437. IEEE, 2025. 6

\[23\] Diankun Wu, Fangfu Liu, Yi-Hsin Hung, and Yueqi Duan. Spatial-mllm: Boosting mllm capabilities in visual-based spatial intelligence. *Advances in neural information process-* *ing systems*, 38:13569–13597, 2026. 3

\[24\] Xiyang Wu, Zongxia Li, Jihui Jin, Gouthaman KV, Vishnu Raj, Nilotpal Sinha, Jingxi Chen, Fan Du, and Dinesh Manocha. Mass: Motion-aware spatial-temporal grounding for physics reasoning and comprehension in vision- In *Proceedings of the IEEE/CVF Con-* language models. *ference on Computer Vision and Pattern Recognition*, pages 9433–9443, 2026. 2, 3

\[25\] Bang Xiao, Wenqi Jia, Ozgur Kara, Tiancheng Shen, Yibo Yang, Bolin Lai, Junho Kim, and James Matthew Rehg. Lerf: Learning reference coordinate frames for perspective taking reasoning. *arXiv preprint arXiv:2609.36219*, 2026. 3, 4

\[26\] Jihan Yang, Shusheng Yang, Anjali W Gupta, Rilyn Han, Li Fei-Fei, and Saining Xie. Thinking in space: How multimodal large language models see, remember, and recall In *2025 IEEE/CVF Conference on Computer Vi-* spaces. *sion and Pattern Recognition (CVPR)*, pages 10632–10643. IEEE, 2025. 2

\[27\] Baiqiao Yin, Qineng Wang, Pingyue Zhang, Jianshu Zhang, Kangrui Wang, Zihan Wang, Jieyu Zhang, Keshigeyan Chandrasegaran, Han Liu, Ranjay Krishna, et al. Spatial mental modeling from limited views. In *Structural Priors for Vision* *Workshop at ICCV’25*, 2025. 2

\[28\] Xingyilang Yin, Chengzhengxu Li, Jiahao Chang, Chi- Man Pun, and Xiaodong Cun. Mllm-4d: Towards *arXiv preprint* visual-based spatial-temporal intelligence. *arXiv:2603.00515*, 2026. 1, 3, 6, 7

\[29\] Haobo Yuan, Xiangtai Li, Tao Zhang, Yueyi Sun, Zilong Huang, Shilin Xu, Shunping Ji, Yunhai Tong, Lu Qi, Jiashi Feng, et al. Sa2va: Marrying sam2 with llava for dense grounded understanding of images and videos. *arXiv* *preprint arXiv:2501.04001*, 2025. 4

\[30\] Chuhan Zhang, Guillaume Le Moing, Skanda Koppula, Ignacio Rocco, Liliane Momeni, Junyu Xie, Shuyang Sun,

Rahul Sukthankar, Jo ̈elle K Barral, Raia Hadsell, et al. Efficiently reconstructing dynamic scenes one d4rt at a time. In *Proceedings of the IEEE/CVF Conference on Computer Vi-* *sion and Pattern Recognition*, pages 7382–7392, 2026. 4, 5, 11, 12

\[31\] Jian Zhang, Shijie Zhou, Bangya Liu, Achuta Kadambi, and Zhiwen Fan. Spatialstack: Layered geometry-language *arXiv preprint* fusion for 3d vlm spatial reasoning. *arXiv:2603.27437*, 2026. 3

\[32\] Shihua Zhang, Qiuhong Shen, Shizun Wang, Tianbo Pan, and Xinchao Wang. Make geometry matter for spatial reasoning. In *European Conference on Computer Vision*, pages 231–249. Springer, 2026. 2, 3, 6, 7

\[33\] Ziang Zhang, Zehan Wang, Guanghao Zhang, Weilong Dai, Yan Xia, Ziang Yan, Minjie Hong, and Zhou Zhao. Dsibench: A benchmark for dynamic spatial intelligence. *arXiv* *preprint arXiv:2510.18873*, 2025. 1, 2, 6

\[34\] Duo Zheng, Yanyang Li, Liwei Wang, et al. Learning from videos for 3d world: Enhancing mllms with 3d vision geometry priors. *Advances in neural information processing* *systems*, 38:20560–20586, 2026. 3

\[35\] Shijie Zhou, Alexander Vilesov, Xuehai He, Ziyu Wan, Shuwang Zhang, Aditya Nagachandra, Di Chang, Dongdong Chen, Xin Eric Wang, and Achuta Kadambi. Vlm4d: Towards spatiotemporal awareness in vision language models. In *2025 IEEE/CVF International Conference on Computer* *Vision (ICCV)*, pages 8600–8612. IEEE, 2025. 1, 2, 6

\[36\] Shengchao Zhou, Yuxin Chen, Yuying Ge, Wei Huang, Jiehong Lin, Ying Shan, and Xiaojuan Qi. Learning to reason in 4d: Dynamic spatial understanding for vision language models. In *Proceedings of the IEEE/CVF Conference* *on Computer Vision and Pattern Recognition*, pages 9637– 9646, 2026. 2, 3, 6, 7

\[37\] Yi Zhou, Connelly Barnes, Jingwan Lu, Jimei Yang, and Hao Li. On the continuity of rotation representations in neural networks. In *2019 IEEE/CVF Conference on Computer* *Vision and Pattern Recognition (CVPR)*, pages 5738–5746. IEEE, 2019. 11

## Footnotes

3D Motion & Relationships

3D paths help to recognize how objects or camera move in the surrounding scene.

*does the camera’s position change using the* *person's facing direction at each moment?"*

scope, operation, and aggregation. Compare them with the specification and identify any mismatch. \[...\] Flag synonymous/overlapping choices and cases with more than one correct choice.”
