---
title: "CohereWorld: Reinforcing Spatial and Long-Horizon Consistency in Interactive World Models"
source: "Hugging Face Daily & Monthly Papers"
source_id: "huggingface-papers"
category: "paper"
url: "https://arxiv.org/pdf/2612.02452"
author: ""
published: "2026"
fetched_at: "2026-12-17T10:17:23+00:00"
tags: []
---

# CohereWorld: Reinforcing Spatial and Long-Horizon Consistency in Interactive World Models

_Original: https://arxiv.org/pdf/2612.02452_

Junyuan Xiao1 Yawen Shao2 Siyu Ren3 Xin Zhou4 Jingqi Tian1

Cheng Chen4 Kepan Nan5 Chen Zhao5 Zhennan Chen5 Zhehan Kan1

Wenming Yang1\*Dingkang Liang4 Yanlin Liu1 FengJiao Chen3 Xuezhi Cao3

1Tsinghua University 2University of Science and Technology of China

3Meituan 4Huazhong University of Science and Technology 5Nanjing University

**Project page:** `https://archernsy.github.io/CohereWorld/`

## Abstract

*Interactive video world models often struggle to preserve* *scene identity and geometry across viewpoint changes and* *extended exploration. We present CohereWorld, a reinforce-* *ment learning post-training framework that introduces two* *complementary rewards for spatial and long-horizon con-* *sistency.* *The Cross-Action Branch Consistency Reward* *aligns jointly visible scene content across noise-matched* *action branches from a shared history, while the Long-* *Horizon Loop Consistency Reward evaluates scene recov-* *ery at pose-matched revisits along closed camera trajecto-* *ries. Both rewards combine semantic and geometric feed-* *back, with cross-action supervision additionally anchoring* *information preservation to the last history observation. To-* *gether with action-following and visual-quality feedback,* *they form a three-level reward framework. Stagewise re-* *ward training progresses from action-and-quality warm-up* *to cross-action training and then loop training, with no re-* *ward evaluation or optimization at inference. We further* *introduce CohereBench and the accompanying CohereData* *to support consistency training and evaluate cross-action* *scene preservation and single- and repeated-loop consis-* *tency over short, medium, and long horizons. Experiments* *demonstrate leading cross-action and loop consistency on* *CohereBench and improved subject and background consis-* *tency on VBench. Systematic ablations validate the benefits* *of our consistency rewards and stagewise training.*

## 1. Introduction

Advances in video foundation models \[43, 71\] have enabled interactive video world models \[23, 42\], which generate future observations from visual history and structured con-

\*Corresponding author.

trols \[13, 42\]. These models support exploration of generated environments \[6, 15\], with applications in autonomous driving \[10, 17\], embodied exploration \[56, 67\], and interactive content generation \[45, 61\]. Sustained interaction requires accurate action following, consistent scene structure and object identity, and coherent state evolution. However, maintaining spatial and long-horizon consistency remains a central challenge. Although current models generate realistic short clips under static or modest camera motion, they remain prone to errors under large viewpoint changes or extended exploration \[47, 54\]. Autoregressive generation conditions each prediction on preceding outputs, allowing local errors to propagate and accumulate along the trajectory \[5, 19\]. The resulting object deformation, disappearance, and geometric drift produce path-dependent layouts and altered landmarks upon revisiting earlier locations \[42, 54\]. Thus, local visual realism does not guarantee a consistent world across space and time. Prior work mitigates drift through higher-quality supervised fine-tuning (SFT) data \[46, 55\], memory mechanisms that retain past observations \[26, 54\], or explicit 3D priors \[18, 38\]. These approaches may increase training costs, require architectural changes, or introduce memory maintenance and geometric processing at inference \[26, 38, 55\]. More recently, WorldCompass \[50\], Astrolabe \[64\], and World-R1 \[47\] use reinforcement learning (RL) post-training with feedback on action following, visual preferences, or geometric consistency to refine video models. These advances motivate consistency rewards that directly supervise scene preservation during sustained interaction. RL post-training for action following and visual quality typically samples candidates under the same action condition and ranks them by individual rewards \[50\]. Our key insight is that observations across action branches and sub-sequent revisits should describe a single persistent scene,

## Background-masked

## (a) Relation-aware rollouts (b) Three-level reward

## consistency scoring

## Action-Following Reward

## Text condition

## Autoregressive

**Per-candidate** 1 **fidelity**

## Camera action

## world model

(tokens) *Δx Δy Δz Δφ Δθ*

RHPSv3,i Raction,i

*Gθ*

**Cross-Action Branch Consistency Reward** 2

## Cross: paired branch sampling

## Last history frame

**Branch A** **A reprojected to view B** **Branch B**

## = Local anchor

## Shared history h

## Geometric

## reprojection

## Policy update

**DA3 / DINOv2 / HPSv3**

## (c) DiffusionNFT policy update

## (frozen)

## Reward normalization

## Visual Quality Preservation Reward

**HPSv3**

## Advantage aggregation

2Aaction,i + AHPSv3,i + 0.25Acons,i

Ai =

Anchor Fanchor

Acons,i = 0 in warm-up

## Per-scene candidate selection

Ai

**Top 3**

**Bottom 3**

![Figure 1](assets/cohereworld-reinforcing-spatial-and-long-horizon-consistency-in-interactive-worl-863ce5a3/figure-01.png)

*Figure 1. **Overview of CohereWorld.** Cross-action branches share a history whose last observation serves as the local anchor, while loop rollouts follow closed camera trajectories. Three-level rewards combine per-rollout action and quality scores with cross-action branch and long-horizon loop consistency. Reward-derived advantages guide per-scene candidate selection and DiffusionNFT updates. Stagewise training progresses from warm-up to cross-action and then loop training, retaining action and quality rewards throughout.*

motivating two complementary consistency requirements. **Cross-action branch consistency** requires branches generated from a shared history under different actions to pre-serve the identity and 3D structure of jointly visible static content. **Long-horizon loop consistency** requires recovering the previously observed static scene at matching target camera poses along a reversible trajectory, including intermediate revisits and the final return. We use these relations to supervise online-generated candidates, reinforcing spatial and long-horizon consistency through RL post-training without architectural changes or additional SFT. Building on this insight, we propose CohereWorld (Fig. 1), an RL post-training framework with three reward levels: action following and visual quality preservation, cross-action branch consistency, and long-horizon loop consistency. Cross-action training compares noise-matched branches from a shared history under different actions, evaluating semantic and geometric consistency over jointly visible background regions \[29, 34\] and anchoring information preservation to the last history observation. Loop training samples independent rollouts along reversible camera trajectories and evaluates intermediate revisits and final returns at matching target poses. Stagewise reward training progresses from action-and-quality warm-up to cross-action and then loop training, with stage-specific rewards defining

candidate advantages for DiffusionNFT updates \[68\]. Action and quality rewards \[33, 50\] remain active throughout, and the trained model retains the original autoregressive inference procedure \[42\]. We introduce CohereBench (Fig. 2) to systematically evaluate cross-action branch and long-horizon loop consistency. Cross-action evaluation measures preservation of jointly visible content across branches, while single and repeated loops assess endpoint recovery, scene preservation along the path, and cross-cycle consistency across short- , mid-, and long-term settings. Action following and visual quality are also reported. Compared with state-of-the-art world models, CohereWorld achieves higher cross-action and multi-horizon loop consistency and visual quality scores (Table 1). VBench \[20\] shows gains in subject and background consistency (Table 2), and ablations validate our reward design and stagewise training (Table 3). Our main contributions are as follows. 1. **The CohereWorld post-training framework.** We derive consistency rewards from complementary cross-action branch and long-horizon revisit relations and strengthen persistent scene preservation in interactive world models through three-stage post-training. 2. **The CohereBench consistency benchmark.** We establish a unified protocol for cross-action and multi-horizon

## Evaluation Metrics Benchmark Tasks

## Action Following and Visual Quality Evaluation

## W A S D

## Action Accuracy

**Evaluate camera-motion accuracy and visual quality along the rollout.**

## W D

**HPSv3 Quality**

## Cross-Action Branch Evaluation

## Branch Consistency

**Evaluate scene consistency in regions jointly visible across action branches.**

## Geometric Consistency

Shared video history **Branch A**

## Information Retention

## Eight candidate pairs with matched noise

## Endpoint Consistency

## All pairs evaluated

## Single-Loop Evaluation

## Path Consistency Within-Loop

Evaluate scene recovery at the endpoint and along the return path.

## Initial observation Outbound action sequence

## Tracking Consistency

## W W

**Evaluated at 253 frames**

## Initial–final

## Revisit Fidelity

## comparison

## S S

**Evaluated at 253 frames**

## Inverse actions in reverse order

## Final return

## Cross-Cycle

## Phase Consistency

## Repeated-Loop Evaluation

## Evaluation Settings

## Rollout Lengths Short-term

*125 frames*

## Mid-term

*253 frames*

## Long-term

*381 frames*

## Jointly visible

## Branch B

## static regions

**Regular • Single Loop • Repeated Loop**

## Matched target

## Fixed-Horizon

## camera poses

## Turning point

## Evaluation

## W

**Cross-Action** *125 frames* **Cross-view scene** **consistency**

## Outbound–return

## comparisons

## S

## Loop

## Same-phase comparisons across cycles

![Figure 2](assets/cohereworld-reinforcing-spatial-and-long-horizon-consistency-in-interactive-worl-863ce5a3/figure-02.png)

*Figure 2. **CohereBench evaluation protocol.** Each row pairs a benchmark task with its metrics. The right panel summarizes the rollout lengths and fixed-horizon settings.*

loop evaluation and construct CohereData to support systematic consistency training and evaluation. 3. **Leading spatial and long-horizon consistency.** CohereWorld achieves leading consistency performance on CohereBench and VBench, with systematic ablations validating the effectiveness of our reward design and stagewise reward training.

## 2. Related Work

### 2.1. Interactive Video World Models

Interactive video world models predict future observations from latent actions or explicit controls \[6, 15, 45\]. CameraCtrl and its successors condition video diffusion on camera poses for viewpoint control \[13, 14\]. To sustain generation, Diffusion Forcing uses independent noise schedules for variable-length rollouts, CausVid reduces latency through causal distillation, and Self Forcing mitigates exposure bias by training on self-generated context \[7, 19, 59\]. WorldPlay combines action control, real-time generation, and historical context for interactive exploration \[42\]. Scene structure can still drift under large viewpoint changes or extended exploration \[47, 54\].

### 2.2. Spatial and Long-Horizon Consistency

Spatial and long-horizon consistency has been addressed through training data, memory, and geometric constraints. SpatialVID, OmniWorld, and UCM enrich supervision with spatial annotations, multimodal data, or simulated revisits \[46, 55, 69\]. Memory-based approaches retrieve relevant

observations \[21, 26, 54, 60\] or limit memory growth with compact representations \[16, 40, 70\]. Other methods guide generation with 3D caches, joint RGB and depth prediction, or point clouds \[18, 38, 66\] or enforce cross-view agreement through synchronization and epipolar attention \[24\]. Representation alignment provides complementary training signals through geometric features, spatiotemporal relations, or modality-expert features \[51, 52, 65\]. CohereWorld reinforces consistency through reward feedback during post-training and retains the base model’s inference procedure.

### 2.3. Reinforcement Learning for World Model Post-

## Training

Flow-GRPO and DiffusionNFT provide optimization methods for reward-based post-training \[32, 68\]. RLIR derives action rewards from inverse dynamics, WorldCompass jointly optimizes action following and visual quality, and Astrolabe aligns distilled autoregressive video models with visual preferences \[50, 57, 64\], while geometric feedback promotes structural coherence \[1, 8, 12, 47\]. Other approaches learn rewards for video or embodied tasks \[35, 48\], verify action execution through active exploration \[25\], or score dynamic consistency using 4D reconstruction and scene flow \[4\]. Cycle-World combines reverse-prediction training with inference-time cycle guidance to mitigate drift \[41\]. CohereWorld introduces the Cross-Action Branch Consistency Reward for action branches from a shared history and the Long-Horizon Loop Consistency Reward for pose-matched revisits. Stagewise reward training applies these objectives sequentially.

![Figure 3](assets/cohereworld-reinforcing-spatial-and-long-horizon-consistency-in-interactive-worl-863ce5a3/figure-03.png)

*Figure 3. **Qualitative comparison on CohereBench.** The bottom strips enlarge the boxed regions at frames 65 and 189 for Single Loop on the left and frames 1 and 381 for Repeated Loop on the right.*

## 3. Method

CohereWorld reinforces scene preservation through cross-action branch consistency and long-horizon loop consistency. Given image–text conditioning c, an autoregressive policy with parameters θ generates video chunks from history h and camera actions a. As shown in Fig. 1, Cohere- World uses three reward levels: per-candidate action following and visual quality preservation, cross-action branch consistency, and long-horizon loop consistency. We score decoded observations and use the resulting rewards to guide policy updates in latent space. See Appendix A for supporting single-metric diagnostics. The trained model retains the original architecture and inference procedure.

### 3.1. Cross-Action Branch Consistency

To compare jointly visible content across different actions, we sample xk,m= Gθ(h, ak, c; ϵm), where Gθ is the policy sampler, k ∈{0, 1} indexes actions, and m = 1, . . . , 8 indexes pairs. The two branches share Gaussian noise ϵm within each pair, yielding 16 candidates. This pairing fixes stochastic initialization while varying actions. The last history observation serves as the local anchor Fanchor, or the conditioning image when generated history is unavailable. Frozen Depth Anything 3 (DA3) \[29\] jointly estimates depth and camera parameters from the context and both branches. Reprojection, visibility checks, and CohereData subject masks establish valid background correspondences. For pair m at sampled position t, we combine semantic correspondence P, geometric consistency G, and information preservation I:

![Equation 4](assets/cohereworld-reinforcing-spatial-and-long-horizon-consistency-in-interactive-worl-863ce5a3/eq-04.png)

All three components lie in \[0, 1\]. P compares normalized DINOv2 patch features \[34\] after bidirectional reprojection, weighting cosine similarities by overlap support. G combines exponentially mapped relative depth errors from bidirectional branch comparisons and both branch-to-anchor comparisons. Because two branches can agree while losing the same details, I measures information retained after reprojecting each branch to the anchor. Using masked visual information fidelity (VIF) \[39\] and edge preservation scores and, we set

![Equation 1](assets/cohereworld-reinforcing-spatial-and-long-horizon-consistency-in-interactive-worl-863ce5a3/eq-01.png)

VkEk. Thus, agreement contributes less when either branch loses anchor detail. The Cross-Action Branch Consistency Reward is

![Equation 2](assets/cohereworld-reinforcing-spatial-and-long-horizon-consistency-in-interactive-worl-863ce5a3/eq-02.png)

cross-action

![Equation 3](assets/cohereworld-reinforcing-spatial-and-long-horizon-consistency-in-interactive-worl-863ce5a3/eq-03.png)

where Vm indexes valid positions, ρlate is a mean over valid positions with linearly increasing weights, and ρm,end is the terminal score. The weighted mean captures overall preservation, while the worst and terminal terms retain sensitivity to localized failures and late drift. Both candidates share the normalized pair advantage in Eq. (4) but retain individual action and quality advantages. See Appendices E.1–E.2 for scoring, validity, and the terminal fallback.

m

### 3.2. Long-Horizon Loop Consistency

Γ = We construct a closed camera trajectory (∆1, . . . , ∆Lout, ∆−1 Lout, . . . , ∆−1 1) by following the Lout outbound transformations with their inverses in reverse order. The policy samples 16 complete rollouts with independent noise and histories. Cycles may repeat within the rollout budget. We pair outbound and return frames at

![Figure 4](assets/cohereworld-reinforcing-spatial-and-long-horizon-consistency-in-interactive-worl-863ce5a3/figure-04.png)

*Figure 4. **Qualitative ablation on CohereBench.** Red boxes mark local structural distortions.*

matching target poses, covering intermediate revisits and endpoint returns, with the conditioning image anchoring the origin. Pose matching defines the intended comparison, while the action reward separately checks whether the rollout follows the controls. These comparisons constrain background consistency and allow dynamic subjects to evolve independently of camera reversal. For rollout i, Ssem,i and Edepth,i average the cosine similarity of normalized global DINOv2 features and the bidirectional relative depth error from DA3, respectively, over valid subject-masked revisit pairs. The Long-Horizon Loop Consistency Reward is

  0.75 Nsem(Ssem,i) Rloop,i = clip

![Equation 6](assets/cohereworld-reinforcing-spatial-and-long-horizon-consistency-in-interactive-worl-863ce5a3/eq-06.png)

Each N uses the median and median absolute deviation of its own valid score pool within the scene. Cross normalizes composite pair rewards, whereas Loop normalizes semantic similarity and depth error separately before combining them. The resulting Rloop,i directly supplies the consistency advantage. Invalid or degenerate evidence yields neutral consistency feedback while preserving action and quality feedback. Repeated cycles contribute only within-cycle frame pairs to the training reward. See Appendices E.1–E.2 for pairing and normalization.

### 3.3. Stagewise Reward Training

We first warm up with action and quality rewards, then add cross-action feedback and replace it with loop feedback in the final stage. Each stage inherits the preceding training state, with action and quality rewards active throughout. Following WorldCompass \[50\], Raction,i averages camera translation and rotation classification accuracies, and

RHPSv3,i penalizes the mean absolute deviation of HPSv3 scores \[33\] from the reference observation’s score. Their normalized advantages are Aaction,i and AHPSv3,i. The consistency advantage for candidate i is

  

0, Warm-up, (4) Npair(Rcross-action,m) , Cross, Loop,

Acons,i =

![Equation 5](assets/cohereworld-reinforcing-spatial-and-long-horizon-consistency-in-interactive-worl-863ce5a3/eq-05.png)

where m indexes the noise-matched pair containing i in Cross. We aggregate the advantages as

Ai = 2Aaction,i + AHPSv3,i + 0.25Acons,i

. (5)

We rank eligible candidates within each scene by Ai and select high- and low-scoring rollouts for DiffusionNFT up-dates \[68\]. Cross updates the current chunk, whereas Loop uses full-trajectory feedback to update the final chunk with its own detached history. See Appendices E.2–E.4 for candidate selection and optimization.

## 4. Benchmark

### 4.1. CohereData

CohereData combines scene conditioning with cameraaction programs for consistency post-training. It comprises 4,228 training and 448 evaluation image–text records from DL3DV \[30\], MIND \[58\], Sekai \[27\], and WorldScore \[9\], spanning real-world and game-rendered environments. The splits use distinct conditioning images and may share source sequences. Each record contains an initial image and a Qwen3.5 \[36\] scene caption with action descriptions removed. For thirdperson inputs, Qwen2.5-VL \[3\] and SAM2 \[37\] provide

*Table 1. **CohereBench comparison across rollout lengths.** Bold marks the highest displayed mean in each column.*

**Short-term (125 frames)** **Mid-term (253 frames)**

## Regular Single Loop Repeated Loop

**Regular** **Single Loop** **Repeated Loop** **Method** Act. (%) ↑HPSv3 ↑Endpoint ↑Path ↑Phase ↑Return ↑Act. (%) ↑HPSv3 ↑Endpoint ↑Path ↑Phase ↑Return ↑

WorldPlay *8B, ICML’26* 27.97 3.4900 0.8704 0.8831 0.8918 0.8829 26.31 1.2010 0.7988 0.8255 0.8546 0.8452 WorldCompass *ICML’26* 34.02 4.5219 0.9019 0.9180 0.9292 0.9194 35.69 3.7591 0.8533 0.8879 0.9127 0.8954 LingBot-v2 *14B, arXiv’26* **80.62** **71.47** 4.6664 0.8607 0.8954 0.9122 0.9007 3.7799 0.7914 0.8401 0.8842 0.8642

**CohereWorld (Ours)** **5.0682** **0.9103** **0.9316 0.9426** **0.9308** **3.8912** **0.8649** **0.8979 0.9312** **0.9126** 49.72 50.84

**Long-term (381 frames)** **Fixed-horizon evaluations**

**Regular** **Single Loop** **Repeated Loop Cross-Action · 125 frames** **Loop · 253 frames** **Method** Act. (%) ↑HPSv3 ↑Endpoint ↑Path ↑Phase ↑Return ↑Cons. ↑Geom. ↑ Info. ↑ Loop Trk. ↑Phase Trk. ↑Rev. Fid. ↑

WorldPlay *8B, ICML’26* 19.42 0.7221 0.7831 0.8094 0.7969 0.2594 0.6740 0.3162 0.4162 0.4416 0.1733 WorldCompass *ICML’26* 33.84 2.6812 0.8007 0.8586 0.9027 0.8774 0.2840 0.7111 0.3320 0.4930 0.6058 0.2150 LingBot-v2 *14B, arXiv’26* **57.15** 3.0430 0.7202 0.7773 0.8464 0.8299 0.2387 0.6362 0.2956 0.4317 0.5271 0.1478

![Equation 7](assets/cohereworld-reinforcing-spatial-and-long-horizon-consistency-in-interactive-worl-863ce5a3/eq-07.png)

**CohereWorld (Ours)** **3.3587** **0.8440** **0.8700 0.9199 0.9003 0.2855 0.7299** **0.3355** **0.5675** **0.6984** **0.2516** 47.80

subject masks. Paired action sequences extend a shared camera trajectory to compare jointly visible scene content, while out-and-back trajectories define revisits at matching target camera poses. Appendix D illustrates the construction pipeline (Fig. 7).

### 4.2. CohereBench

CohereBench evaluates scene preservation across viewpoints and camera revisits \[54\] (Fig. 2). It compares action branches from a shared history and, following revisit benchmarks \[28, 58\], uses return trajectories to compare observations without reference future videos.

## Tasks and Settings. Cross-Action Branch Evaluation

measures preservation of jointly visible scene content across paired branches. **Single-Loop Evaluation** follows one out-and-back trajectory to assess the final return and intermediate revisits at matching target poses. **Repeated-** **Loop Evaluation** repeats the same trajectory four times without resetting generation to measure accumulated drift. **Action Following and Visual Quality Evaluation** (Regular) uses ordinary action rollouts. Regular and both loop tasks use 125, 253, and 381 frames for short-, mid-, and long-term evaluation. Cross-Action uses 125 frames and all eight pairs matched by suffix noise. Initial images, captions, action programs, and sampling seeds are matched across models, with results reported by task and horizon.

**Metrics.** Consistency scores use DINOv2 features \[34\], Depth Anything 3 geometry \[29\], and reprojection \[2\]. Branch Consistency combines aligned local semantic correspondence and depth agreement over valid background regions with information retention relative to the history anchor. We also report Geometric Consistency and Informa-

tion Retention separately. Loop scores combine global semantic similarity with a geometry score derived from bidirectional relative depth error. For Single Loop, Endpoint Consistency compares the final and initial observations, and Path Consistency aggregates pose-matched outbound and return frame pairs. For Repeated Loop, Cross-Cycle Phase Consistency compares later cycles with the first at matching phases, and Return Consistency compares each return with the initial image. At 253 frames, CoTracker \[22\] measures Within-Loop Tracking Consistency and Cross-Cycle Tracking Consistency. Revisit Fidelity separately scores fixed Single Loop revisit pairs. Regular reports Action Accuracy and HPSv3 Quality \[33\], following WorldCompass \[50\]. See Appendix C.

## 5. Experiments

### 5.1. Experimental Setup

**Implementation Details.** We post-train the non-distilled 8B autoregressive HY-WorldPlay model \[42\] on 4,228 CohereData inputs, without additional supervised fine-tuning. Following WorldCompass \[50\], we use DiffusionNFT-style optimization \[68\]. Training uses 16 candidates per input and proceeds from action and quality warm-up (steps 1–20) to Cross (21–36) and Loop (37–54). Action and quality rewards remain active throughout. We evaluate the step-54 EMA checkpoint. See Appendix E for details.

**Baselines.** We compare with WorldPlay \[42\], our backbone before post-training, and WorldCompass \[50\], our implementation of action and quality post-training on the same backbone. We also compare with the 14B LingBotv2 \[11\] and include GEN3C \[38\], which uses a 3D cache, on VBench.

*Table 2. **VBench comparison across rollout lengths.** The short-term, mid-term, and long-term settings use 125, 253, and 381 frames, respectively. The overall mean gives equal weight to each video. Bold marks the best displayed scores for each quality metric. CohereWorld scores highest on both subject and background consistency at all three rollout lengths.*

**Short-term (125 frames)** **Mid-term (253 frames)**

## Method

Aesth.↑ S.Cons↑ B.Cons↑ Img.↑ Mot.↑ Dyn. Aesth.↑ S.Cons↑ B.Cons↑ Img.↑ Mot.↑ Dyn.

LingBot-v2 *(14B, arXiv’26)* 0.563 0.890 0.915 0.672 0.978 1.000 0.546 0.853 0.901 0.669 0.977 1.000 GEN3C *(CVPR’25)* **0.990** **0.991** 0.518 0.859 0.901 0.564 1.000 0.499 0.818 0.885 0.542 1.000

![Figure 5](assets/cohereworld-reinforcing-spatial-and-long-horizon-consistency-in-interactive-worl-863ce5a3/figure-05.png)

*Figure 5. **Training dynamics of CohereWorld.***

**Evaluation Protocol.** We evaluate scene consistency on CohereBench and video quality on VBench \[20\], matching initial images, captions, action programs, and sampling seeds at 480 × 832 resolution. CohereBench follows the task-specific horizons in Sec. 4.2, and VBench uses Regular rollouts. Evaluation uses the same scoring configuration across models. WorldPlay, WorldCompass, and CohereWorld use 50 inference steps, while LingBot-v2 and GEN3C use 4 and 35, respectively. See Appendix C for

**Qualitative Results.** Figure 3 illustrates errors that become apparent when comparing revisits. CohereWorld better preserves floor markings between matched outbound and return views in a 253-frame Single Loop and the layout of the sofa, shelving, and kitchen across cycles in a 381-frame Repeated Loop.

### 5.3. Ablation Studies

All ablations use the HY-Video-1.5 version of WorldPlay and a shared evaluation protocol (Table 3).

*Table 3. **CohereBench ablation results.** The best score in each column is bolded and the second best is underlined.*

**Short-term (125 frames)** **Mid-term (253 frames)**

## Regular Single Loop Repeated Loop

**Regular** **Single Loop** **Repeated Loop** **Group** **Method** Act. %↑HPSv3↑Endpoint↑Path↑Phase↑Return↑Act. %↑HPSv3↑Endpoint↑Path↑Phase↑Return↑

35.69 3.7591 0.8425 0.8879 0.9127 0.8954 WorldCompass 34.02 4.5219 0.8929 0.9180 0.9292 0.9194 Cross-Action Only 36.92 5.1737 0.8846 0.9151 0.9256 0.9149 37.09 3.7063 0.8372 0.8789 0.9025 0.8813 Loop Only 41.28 4.4659 0.8977 0.9226 0.9384 0.9271 45.10 3.2111 0.8511 0.8900 0.9170 0.8999

## Reward

## Components

Alternating 47.13 4.9541 0.8943 0.9224 0.9408 0.9287 43.64 3.3078 0.8445 0.8820 0.9213 0.9086 Joint 40.12 4.8063 0.8790 0.9163 0.9303 0.9185 42.16 3.0600 0.8120 0.8809 0.8960 0.8741 **Stagewise (Ours)** **0.9103** **0.9316 0.9426** **0.9308** **50.84** **0.8649** 0.8979 **0.9312** **0.9126** 49.72 5.0682 3.8912

## Training

## Strategy

**0.9039** 0.9299 DINO 36.04 4.6842 0.8793 0.9261 0.9354 0.9198 35.62 3.3145 0.8259 0.9007 40.03 2.8770 0.8155 0.8531 0.9002 0.8800 CoTracker 41.20 4.1267 0.8759 0.9072 0.9361 0.9236 **49.82** **5.3842** **4.3360** SSIM 0.8805 0.9111 0.9329 0.9172 44.59 0.8067 0.8719 0.9086 0.8893

## Consistency

## Scoring

**Long-term (381 frames)** **Fixed-horizon evaluations**

**Regular** **Single Loop** **Repeated Loop Cross-Action · 125 frames** **Loop · 253 frames** **Group** **Method** Act. %↑HPSv3↑Endpoint↑Path↑Phase↑Return↑Cons.↑Geom.↑ Info.↑ Loop Trk.↑Phase Trk.↑Rev. Fid.↑

WorldCompass 33.84 2.6812 0.7992 0.8586 0.9027 0.8774 0.2840 0.7111 0.3320 0.4813 0.6058 0.2135 0.8408 0.8856 0.8613 **0.2975** 0.7287 **0.3465** Cross-Action Only 35.41 3.3347 0.7934 0.4718 0.6222 0.2283 Loop Only 43.87 2.3501 0.7981 0.8449 0.9041 0.8821 0.2801 0.7034 0.3297 0.5150 0.6310 0.2374

## Reward

## Components

**0.8730** 0.9078 0.8890 0.2681 0.7215 **0.7185** Alternating 39.66 2.4579 0.8271 0.3148 0.5139 0.2247 Joint 36.94 2.3857 0.7660 0.8366 0.8775 0.8544 0.2785 0.7111 0.3281 0.4526 0.6125 0.1997 **Stagewise (Ours)** **47.80** **0.8440** 0.8700 **0.9199 0.9003** 0.2855 0.7299 **0.5675** **0.2516** 3.3587 0.3355 0.6984

## Training

## Strategy

0.8715 0.9122 0.8724 0.2905 **0.7392** DINO 36.42 2.4088 0.8102 0.3358 0.5091 0.6632 0.2508 CoTracker 34.24 1.9488 0.7215 0.7812 0.8573 0.8415 0.2565 0.6678 0.3095 0.4428 0.5878 0.1746 **3.7085** SSIM 42.45 0.7251 0.8343 0.8771 0.8522 0.2683 0.7001 0.3182 0.3503 0.4891 0.1969

## Consistency

## Scoring

**Consistency Objectives.** Cross-Action Only yields the highest Branch Consistency and Information Retention among ablations, with inconsistent gains on loop metrics. Relative to WorldCompass, Loop Only raises Action Accuracy at all lengths and Within-Loop Tracking Consistency from 0.4813 to 0.5150, but reduces HPSv3 Quality. Cross supervises inter-branch alignment and retention of details from the history anchor. Loop supervises pose-matched revisits and can improve tracking even when visual quality declines. These differences motivate using both objectives.

**Stagewise Reward Training.** Alternating-Reward Training alternates Cross and Loop tasks, while Joint-Reward Training applies both rewards to the same branching trajectories. Stagewise (Ours) improves Endpoint Consistency, Cross-Cycle Phase Consistency, Return Consistency, Action Accuracy, and HPSv3 Quality over both schedules at all three lengths. It also improves VBench subject and background consistency, while Alternating leads on Cross-Cycle Tracking Consistency. Figure 4 shows better preservation of facade structure and furniture under Stagewise training.

**Consistency Feedback.** SSIM \[49\] yields the highest HPSv3 Quality, yet its 381-frame Cross-Cycle Phase Consistency trails Stagewise (0.8771 vs. 0.9199). Co- Tracker \[22\] also trails Stagewise in long-horizon loop scores and VBench subject and background consistency,

while DINO \[34\] leads in Geometric Consistency. These differences show that a higher quality score or stronger geometric agreement alone does not ensure better revisit consistency. See Appendices A.1–A.3 for reward diagnostics.

Figure 5 shows the evolution of action following, visual quality, and consistency during CohereWorld post-training. Action Accuracy, HPSv3 Quality, and loop consistency improve over the displayed interval, while Branch Consistency rises initially and subsequently remains above its initial level.

## 6. Conclusion

We presented CohereWorld, a reinforcement learning post-training framework that turns cross-action branches and long-horizon revisits into complementary consistency supervision. Its three-level reward design and stagewise training strengthen persistent scene preservation while retaining the original autoregressive inference procedure. We further introduced CohereBench and the accompanying Cohere- Data for consistency training and evaluation. Experiments demonstrate leading cross-action and loop consistency on CohereBench and improved subject and background consistency on VBench, while ablations validate the reward design and stagewise training. Extending consistency supervision to dynamic scene evolution and object interactions is a promising direction for future work.

**CohereWorld: Reinforcing Spatial and Long-Horizon Consistency in Interactive** **World Models**

Appendices

## Appendix Overview

The table summarizes Appendices A–G and lists the corresponding main-paper sections.

## Main-paper Appendix Contents

## sections

Appendix A Diagnosing Consistency Metrics 3, 5.3 Appendix B Rationale for Baseline Warm-Up 3.3, 5.3 Appendix C CohereBench Evaluation Protocol 4.2, 5.1–5.2 Appendix D CohereData Construction 4.1 Appendix E Reward Computation and 3.1–3.3, 5.1 Optimization

Appendix F Additional Results and Analysis 5.2–5.3 Appendix G Extended Related Work 2

## A. Diagnosing Consistency Metrics

CohereWorld uses consistency feedback to reinforce scene preservation. Available measures span pixel similarity, perceptual semantics, 3D geometry, and point trajectories or optical flow. Their diversity raises a question for reward design. **Which consistency signals are suitable for rein-** **forcing spatial and long-horizon consistency in interac-** **tive world models?** We report controlled diagnostics for 12 representative metric configurations spanning these four families. In observed training failures, rising rewards accompany darkening or blur; Fig. 6 illustrates rapid darkening in rollouts from SSIM-based post-training. Controlled degradations likewise expose blind spots in the tested metrics. These findings highlight the risk of **reward hacking** when an individual metric serves as a proxy for scene consistency: optimizing a partial proxy may favor higher scores at the expense of visual information. For example, adjacent-frame SSIM \[49\] does not penalize severe global darkening in our diagnostics, exposing a potential reward shortcut. **Key Finding. No configuration penalizes every de-** **graded variant.** **These blind spots motivate Cohere-** **World to combine multiple types of consistency feed-** **back for post-training.**

**A.1. Diagnostic Protocol**

We select one archived training video from each of 32 source/context groups drawn from DL3DV \[30\], first- and third-person MIND \[58\], WorldScore \[9\], and Sekai \[27\], independently of the evaluated scores. We exclude sources associated with the registered evaluation manifests and

*Table 4. Severe perturbations used in the primary diagnosis. Frame indices are zero-based.*

## Transformation

## Parameter

Darkening multiplier 0.16 Gaussian kernel size Freeze start index Shuffle start index

identifiable pilot sources. Distinct source/context groups may share a physical scene.

Each video is uniformly sampled into 17 RGB frames at 384 × 224 resolution. Applying severe darkening, blur, freezing, and temporal shuffling produces 128 original– variant contrasts. Table 4 specifies the perturbations. Freezing repeats the selected frame throughout the suffix; shuffling permutes the suffix with a fixed seed.

A penalty response occurs when degradation lowers a score marked ↑or raises one marked ↓. We report response counts over valid original–variant pairs, treating ties as non-responses and excluding undefined pairs.

**A.2. Sensitivity to Controlled Degradations**

Table 5 covers the four metric families with distinct temporal pairings. Pixel-level comparisons use peak signal-to-noise ratio (PSNR), SSIM, and normalized cross-correlation (NCC) between adjacent frames without geometric alignment \[62\]. DINOv2 \[34\] features support classtoken (CLS) similarity and feature-variance measurements, while LPIPS \[63\] compares endpoints. We compute relative depth errors from Depth Anything 3 (DA3) \[29\] estimates on endpoint or sampled adjacent pairs, and warping and forward/backward cycle errors from RAFT \[44\] optical flow. CoTracker3 \[22\] tracks support our mirroredtrajectory proxy on ordinary clips. These diagnostic pairings differ from CohereWorld’s action-conditioned comparisons.

Adjacent SSIM and PSNR yield no penalty responses to severe darkening, blur, or freezing. DINO feature variance responds to every frozen variant but no shuffled variants; RAFT cycle error shows the opposite pattern. End-point DINO similarity and depth error penalize only 4/32 and 6/32 frozen variants, respectively. Sensitivity thus depends on both the metric and the degradation.

![Figure 6](assets/cohereworld-reinforcing-spatial-and-long-horizon-consistency-in-interactive-worl-863ce5a3/figure-06.png)

*Figure 6. **Rapid brightness degradation.** Training retains the standard action-following and visual-quality rewards, using only SSIM \[49\] for the consistency component. Generated videos exhibit rapid, global darkening over time. Frames are shown without brightness adjustment.*

*Table 5. Representative metric responses to severe perturbations. Entries count penalty responses over valid original–variant pairs. Arrows indicate the preferred direction of raw scores.*

## Group Configuration Direction

## Dark Blur Freeze Shuffle

PSNR (adjacent) 0/32 0/32 0/32 32/32 **Pixel / Local Structure** SSIM (adjacent) 0/32 0/32 0/32 31/32 NCC (adjacent) 28/32 1/32 0/32 32/32

![Equation 8](assets/cohereworld-reinforcing-spatial-and-long-horizon-consistency-in-interactive-worl-863ce5a3/eq-08.png)

![Equation 9](assets/cohereworld-reinforcing-spatial-and-long-horizon-consistency-in-interactive-worl-863ce5a3/eq-09.png)

![Equation 10](assets/cohereworld-reinforcing-spatial-and-long-horizon-consistency-in-interactive-worl-863ce5a3/eq-10.png)

DINO CLS cosine (endpoints) 14/32 19/32 4/32 2/32 DINO CLS cosine (adjacent) 13/32 23/32 0/32 32/32 DINO feature variance 18/32 6/32 32/32 0/32 LPIPS (endpoints) 0/32 3/32 3/32 4/32

## Perceptual / Visual

## Feature

![Equation 11](assets/cohereworld-reinforcing-spatial-and-long-horizon-consistency-in-interactive-worl-863ce5a3/eq-11.png)

![Equation 12](assets/cohereworld-reinforcing-spatial-and-long-horizon-consistency-in-interactive-worl-863ce5a3/eq-12.png)

![Equation 13](assets/cohereworld-reinforcing-spatial-and-long-horizon-consistency-in-interactive-worl-863ce5a3/eq-13.png)

![Equation 14](assets/cohereworld-reinforcing-spatial-and-long-horizon-consistency-in-interactive-worl-863ce5a3/eq-14.png)

DA3 relative-depth error (endpoints) 12/32 17/32 6/32 5/31 **Geometry** DA3 relative-depth error (adjacent) 12/32 23/32 0/32 29/32

![Equation 15](assets/cohereworld-reinforcing-spatial-and-long-horizon-consistency-in-interactive-worl-863ce5a3/eq-15.png)

![Equation 16](assets/cohereworld-reinforcing-spatial-and-long-horizon-consistency-in-interactive-worl-863ce5a3/eq-16.png)

RAFT warping error 0/32 1/32 0/32 32/32 RAFT forward/backward cycle error 21/32 27/32 0/32 32/32 CoTracker mirrored-trajectory proxy 10/32 14/32 1/32 7/32

## Optical Flow / Point

## Trajectory

**A.3. Implications for Reward Design**

Building on these diagnostics, we evaluate alternative consistency signals, reward combinations, and training schedules in post-training experiments (main-paper Table 3 and Table 9) to select CohereWorld’s final rewards and stagewise training scheme.

The Cross-Action Branch Consistency Reward combines geometrically aligned DINOv2 patch correspondence, DA3 depth consistency, and history-anchored information preservation. The latter uses masked visual information fidelity (VIF) \[39\] and edge preservation to measure detail preserved relative to the shared history. The Long-Horizon Loop Consistency Reward combines global DINOv2 CLS similarity and bidirectional depth error on subject-masked, target-pose-matched revisits, normalizing each component independently before weighted combination. Section E details these computations. The main paper’s benchmark comparisons and training ablations (Tables 1, 2, and 3) as-

![Equation 17](assets/cohereworld-reinforcing-spatial-and-long-horizon-consistency-in-interactive-worl-863ce5a3/eq-17.png)

![Equation 18](assets/cohereworld-reinforcing-spatial-and-long-horizon-consistency-in-interactive-worl-863ce5a3/eq-18.png)

![Equation 19](assets/cohereworld-reinforcing-spatial-and-long-horizon-consistency-in-interactive-worl-863ce5a3/eq-19.png)

sess the resulting post-training benefits.

## B. Rationale for Baseline Warm-Up

**Experimental Setup.** We examine early consistency training from the pretrained WorldPlay backbone \[42\] for 50 steps, without a separate action-and-quality warmup. WorldCompass optimizes action-following and visualquality rewards \[50\]; DINO and Cross-Action Only retain these rewards and add their respective consistency feedback from the outset. We evaluate checkpoint 50 on the same fixed set of 64 scenes. RAFT \[44\] scores aggregate eight matched-noise action pairs per scene.

**Results and Implications.** Relative to WorldCompass, both consistency-trained variants improve HPS quality and drift \[33\], DINO similarity, and geometric and flow-aligned consistency scores (Table 6). However, **Action falls from** **0.689 to 0.389 with DINO and 0.318 with Cross-Action**

*Table 6. **Direct consistency training without baseline warm-up.** DINO \[34\] measures endpoint feature similarity; Loop is a CoTracker proxy \[22\]; DA3 depth error \[29\] is relative. Higher HPS drift scores are better. Depth error and warp L1 are lower-is-better; other metrics are higher-is-better. Bold marks the best value in each column.*

**Loop** **HPS** **DA3** **Spatial** ↑**Temporal** ↑ **proxy** ↑**DINO** ↑ **geometry** ↑ **drift** ↑

## HPS Method

**Action** ↑ **quality** ↑

## RAFT warp

**DA3 depth** **error** ↓

## RAFT

**SSIM** ↑

**L1** ↓

**0.689** WorldCompass 3.030 −3.803 0.824 0.556 0.447 0.893 0.713 0.013845 0.800 0.036589 **0.831** **0.642** **0.519** **0.919** DINO 0.389 3.296 −3.327 0.741 0.012135 0.843 0.028928 **3.737** −**2.826** **0.747** **0.012036** **0.846** **0.027934** Cross-Action Only 0.318 0.777 0.600 0.476 0.918

**Only.** The latter also reduces Spatial from 0.824 to 0.777. Thus, higher consistency and quality scores do not ensure preserved action responsiveness. **These results sup-** **port first establishing action-following ability through** **action-and-quality warm-up before introducing consis-** **tency feedback.**

## C. CohereBench Evaluation Protocol

**Evaluation Settings.** All models are evaluated with matched initial images, captions, action programs, and noise. Regular and Cross-Action share 64 inputs, while Single Loop and Repeated Loop share a separate set of 64. Regular and both loop tasks are evaluated at 125, 253, and 381 frames. Cross-Action uses 125-frame rollouts with eight pairs of noise-matched action branches extending a shared history. Single Loop pairs outbound and return observations by their target camera poses. Repeated Loop executes four consecutive cycles without resetting generation, matching later cycles to the first at corresponding phases and comparing each return with the initial observation \[53\]. Path evaluation excludes endpoint pairs, turningpoint self-comparisons, duplicates, and hold pairs. Thirdperson evaluations reuse precomputed, dilated SAM2 sub-ject masks \[37\].

**Metric Definitions.** Branch Consistency combines geometrically aligned DINOv2 semantic correspondence \[34\], DA3 depth consistency \[29\], and information retention relative to the history anchor, measured using masked VIF \[39\] and edge preservation. Geometric Consistency and Information Retention are also reported separately as component metrics. Their computations are detailed in Sec. E.1. For a loop frame pair (u, v), let suv denote the cosine similarity between global DINO features after sub-ject masking, and let euv denote the relative depth error in Eq. (7), averaged over both reprojection directions. We fix the evaluation temperature at τL = 0.04 for all models and compute the geometry score as guv = exp(−euv/τL). The pairwise consistency score is

![Equation 20](assets/cohereworld-reinforcing-spatial-and-long-horizon-consistency-in-interactive-worl-863ce5a3/eq-20.png)

Averaging these scores over the corresponding pair sets yields Endpoint Consistency, Path Consistency, Cross- Cycle Phase Consistency, and Return Consistency. Evaluation uses raw scores without the candidate-group normalization applied during training. At 253 frames, CoTracker \[22\] measures Within-Loop Tracking Consistency on mirrored pairs and Cross-Cycle Tracking Consistency on phase-matched pairs. Revisit Fidelity combines aligned semantic correspondence, geometry, and information retention over a fixed set of mirrored frame pairs from Single Loop. Following WorldCompass \[50\], Action Accuracy measures agreement between estimated and prescribed joint motion labels over groups of four consecutive frame transitions. HPSv3 Quality \[33\] evaluates the final frame of each group using a fixed quality prompt. Both metrics are averaged within each Regular video and reported separately by rollout length.

**Score Aggregation.** We first aggregate valid comparisons within each input, then average equally across scorable inputs. Undefined scores remain unscorable and are not imputed as zero. Cross-Action evaluation includes all eight branch pairs. Model differences are computed on jointly scorable inputs, whereas failure statistics cover all planned inputs. Comparisons across rollout lengths use fixed 32- input subsets for Regular and Loop separately. VBench \[20\] reuses the Regular videos at all three lengths.

## D. CohereData Construction

**Data Sources and Splits.** Table 7 summarizes the 4,228 training and 448 evaluation image–text records from DL3DV \[30\], MIND \[58\], Sekai \[27\], and WorldScore \[9\]. Splits separate conditioning images rather than source sequences: some MIND and Sekai sequences contribute different frames to both sets, so evaluation observations may depict shared scenes.

**Conditioning Preparation.** We manually select clear images with recognizable spatial structure. Qwen3.5-35B- A3B \[36\] captions scene layout, object appearance, and spatial relationships; camera-motion and action-execution de-

![Table 7](assets/cohereworld-reinforcing-spatial-and-long-horizon-consistency-in-interactive-worl-863ce5a3/table-01.png)

*Table 7. **CohereData composition.** Counts refer to image–text conditioning records. Different records may originate from the same source sequence.*

## Source Content / viewpoint Train

## Eval

DL3DV \[30\] Real environments, 1,062 118 built structures

MIND (1st) \[58\] Game-rendered, first-person 1,321 MIND (3rd) \[58\] Game-rendered, 1,071 120 third-person characters

Sekai \[27\] Outdoor exploration, 355 40 natural scenery

WorldScore \[9\] Indoor and outdoor scenes 419 23

## Total

**4,228** **448**

scriptions are removed. Each record stores the image, caption, and precomputed image and text features. For thirdperson inputs, Qwen2.5-VL \[3\] localizes the character in the initial image, and its predicted box prompts SAM2 \[37\]. The resulting mask is dilated to accommodate limited displacement, stored with the record, and reused across frames for background consistency comparisons.

**Camera-Action Programs.** Action programs are constructed during training. Cross extends a shared trajectory with paired control sequences, integrating transformations from the last shared pose and repeating each control within its segment. Rotation, lateral translation, and axial translation are sampled with probabilities 0.50, 0.30, and 0.20, respectively. Rotation includes yaw and combined yaw– pitch pairs; translations use left/right and forward/backward controls. Loop samples outbound blocks of basic camera motion or combined translation–yaw motion, then appends

inverse transformations in reverse order to retrace position and orientation. For a budget of C chunks, the cycle count K is sampled from {1, 2, 4, 8}, subject to K | C and either K = 1 or C/K ≥2. Admissible cycle counts therefore depend on the rollout budget. Selection uses a deterministic random generator seeded by the run seed plus 1,000,003g, where g is the training-step index.

## E. Reward Computation and Optimization

Following the main paper’s notation, candidate i denotes a branch-pair member (k, m) in Cross or an independent trajectory in Loop.

**E.1. Consistency Reward Computation**

**Rollout Configuration.** Following the autoregressive rollout procedure of WorldPlay \[42\] and WorldCompass \[50\], we use eight-way data parallelism and 40 sampling steps per candidate. Steps 1–20 use action and quality feedback; steps 21–36 add Cross feedback; steps 37–54 switch to Loop feedback. Warm-up samples 16 single-action candidates with shared history. Cross samples eight noise-matched branch pairs, whereas Loop samples 16 independent trajectories, both using the current policy. The increasing chunk-budget schedule cycles through 1–16 chunks, each containing four latent time steps. Loop follows the cycle constraints in Sec. D and scores withincycle revisits, excluding turning-point self-comparisons and padding holds. Cross-cycle training has zero weight. Figure 8 visualizes the computations underlying the two consistency rewards by replaying existing evaluation rollouts through the frozen scoring functions. For cross-action branches, geometric alignment establishes jointly visible regions for semantic and depth comparisons, while the last shared frame anchors information preservation. For loops,

## (a) Cross-Action Branch Consistency

**Shared History & Branches** **Geometric Alignment** **Semantic & Geometric Scoring** **Anchor Information Preservation**

Reprojection*A*→*B*

Last Shared Frame*F*anchor

Reprojection*B*→*F*anchor

Aligned DINOv2 Patch Similarity

![Figure 8](assets/cohereworld-reinforcing-spatial-and-long-horizon-consistency-in-interactive-worl-863ce5a3/figure-07.png)

*Figure 8. **Visualizing consistency reward computation.** (a) Cross-Action Branch Consistency: geometric alignment, semantic and depth comparisons, and history-anchored information preservation. (b) Long-Horizon Loop Consistency: pose-matched revisits and bidirectional geometric comparisons. Gray denotes excluded pixels.*

observations with matching target camera poses are compared using global semantic similarity and bidirectional relative depth error. The displayed values correspond to one cross-action sampling position and one pair of loop frames matched by their target camera poses.

**Cross-Action Correspondence.** The scorer retains up to eight shared-context frames and samples three evenly spaced positions from each nine-frame decoded chunk.

DINOv2 ViT-L/14 \[34\] operates at 224 × 392, producing a 16 × 28 patch grid. Invalid-overlap pixels receive RGB (124, 116, 104). The overlap mask is area-resized to this grid; patches with support above 0.25 contribute normalized-feature cosine similarities, weighted by sup- Their weighted mean s is mapped to clip((s + port. 1)/2, 0, 1). Subject masks follow Sec. D.

For DA3 depth estimates \[29\], let dp be projected source depth and dt the bilinearly sampled target depth. Over valid

projected background locations Mu→v, the directional error is

*Table 8. Active evidence and normalization thresholds. These govern reward validity, not offline diagnostic labels.*

![Equation 21](assets/cohereworld-reinforcing-spatial-and-long-horizon-consistency-in-interactive-worl-863ce5a3/eq-21.png)

Source, projected, and sampled depths must exceed 0.01. Source points use stride max(1, ⌊Ns/1500⌋), where Ns counts eligible source pixels. Cross maps errors to gu→v = exp(−eu→v/τg), using the fixed training calibration τg = 0.044765155974480886. Loop instead normalizes raw depth errors; these training operations are distinct from the evaluation mapping in Sec. C. Let pu→v denote the mapped patch similarity. Using the main paper’s history anchor, the semantic and geometric components are

![Equation 28](assets/cohereworld-reinforcing-spatial-and-long-horizon-consistency-in-interactive-worl-863ce5a3/eq-28.png)

**Anchor Information Preservation.** Masked VIF \[39\] uses 8-bit grayscale intensities, Gaussian windows (17, 9, 5, 3), and standard deviations (3.4, 1.8, 1.0, 0.6), with images and masks area-downsampled by two between scales. At each scale, νanchor and νB denote the masked local variances of the anchor and warped candidate, canchor,B respectively, and denotes their covariance. Define a = max(canchor,B/ max(νanchor, 10−8), 0) and νres = max(νB −acanchor,B, 10−8). Negative pre-clipping gain uses the floored candidate variance. Pooling supported locations and scales gives

![Equation 29](assets/cohereworld-reinforcing-spatial-and-long-horizon-consistency-in-interactive-worl-863ce5a3/eq-29.png)

Valid locations require Gaussian mask support ≥0.80, area-resized mask value \> 0.5, and anchor variance ≥2; each scale requires at least 64 informative pixels. Edge preservation uses Scharr gradients after Gaussian smoothing at scales 1 and 2. Anchor edges above the 0.75 gradient-magnitude quantile define the support, with at least 64 locations. For anchor and candidate magnitudes manchor, mB and nonnegative cosine orientation agreement o,

P manchor o min(1, mB/manchor) P manchor Es =

P mB  P manchor · min 1,

(10)  .

Sums use the selected anchor edges, and denominators are floored at 10−8. Valid scales are averaged with weights P manchor. The energy factor penalizes lost edge strength despite preserved orientation. Branch-level VIF and edge scores are clipped to \[0, 1\] and combined through the main paper’s minimum-branch definition of I. The resulting components enter main-paper Eq. (1).

## Condition

## Threshold

Directional overlap pixels Directional image coverage Cross informative anchor fraction ≥2 of 3 Cross valid frames per chunk ≥⌈C/2⌉ Cross valid chunks, if multiple Loop valid matched-pair fraction Loop mean valid-pair coverage Valid scores for robust normalization Robust scale 1.4826 MAD

![Equation 22](assets/cohereworld-reinforcing-spatial-and-long-horizon-consistency-in-interactive-worl-863ce5a3/eq-22.png)

![Equation 23](assets/cohereworld-reinforcing-spatial-and-long-horizon-consistency-in-interactive-worl-863ce5a3/eq-23.png)

![Equation 24](assets/cohereworld-reinforcing-spatial-and-long-horizon-consistency-in-interactive-worl-863ce5a3/eq-24.png)

![Equation 25](assets/cohereworld-reinforcing-spatial-and-long-horizon-consistency-in-interactive-worl-863ce5a3/eq-25.png)

![Equation 26](assets/cohereworld-reinforcing-spatial-and-long-horizon-consistency-in-interactive-worl-863ce5a3/eq-26.png)

![Equation 27](assets/cohereworld-reinforcing-spatial-and-long-horizon-consistency-in-interactive-worl-863ce5a3/eq-27.png)

Let Tℓdenote the target cam- **Loop Consistency Scoring.** era pose after step ℓ. For a cycle with Lout outbound transformations, Tℓ= T2Lout−ℓdefines intermediate and end-point revisit pairs, with the conditioning image anchoring the origin. Over valid subject-masked pairs, Ssem,i averages cosine similarities of normalized global DINOv2 CLS features, and Edepth,i averages bidirectional depth errors 2(eu→v + ev→u). The components are normalized separately in main-paper Eq. (3); the resulting reward directly supplies the Loop advantage in main-paper Eq. (4), without further normalization. Loop does not use patch-warped DINO, VIF, or edge preservation.

**E.2. Advantage Estimation and Candidate Selection**

**Validity and Temporal Aggregation.** Table 8 lists the active thresholds. Directional evidence additionally requires finite depth error and geometry score; Cross information evidence requires valid VIF and edge scores. Loop validates both projection directions before trajectory-level checks. Missing evidence is invalid rather than zero-valued. Cross applies the reducer in main-paper Eq. (2) first within chunks and then across chunks. Increasing weights 1, . . . , T are renormalized over available values; an invalid terminal score falls back to the worst available score.

**Consistency Advantage Normalization.** For a scenewise pool V of valid finite scores,

 r −median(V) NV(r) = clip

 1.4826 MAD(V), −1, 1 . (11)

Here, MAD is the median absolute deviation. Cross normalizes the valid rewards among eight pairs and shares each advantage between the paired candidates. Loop computes independent statistics for semantic scores and depth errors. Pools with fewer than three values or scale below 10−4return zero consistency advantages; if either Loop pool is unusable, its combined consistency contribution is neutral. In-

valid candidates or pairs likewise receive zero consistency advantage but retain action and quality feedback.

**Action and Quality Rewards.** Following WorldCompass \[50\], Raction,i averages translation and rotation classification accuracies. The Visual Quality Preservation Reward is

RHPSv3,i = −1

X

|Q(Fi,t) −Q(Fref)| , (12) t∈Ti

|Ti|

where Ti indexes sampled frames in the updated chunk and Q is HPSv3 \[33\] with a fixed quality prompt. Cross uses the first decoded frame of its reward clip as Fref; Loop uses the initial conditioning image. This reference differs from the Cross history anchor, and the reward differs from the raw HPSv3 Quality metric.

Warm-up and Loop subtract scene-wise candidate means and divide by the batch-wide sample standard deviation plus 10−8. Cross instead uses the mean and sample standard deviation of each action-branch pool across the batch. These operations produce Aaction,i and AHPSv3,i, while consistency normalization remains scene-wise. The advantages are combined according to main-paper Eq. (5).

**Candidate Selection.** Cross checks that action, HPSv3, and health-diagnostic values are finite, without additional calibrated action or quality gates or brightness and sharpness thresholds. Finite candidates with unavailable consistency evidence remain eligible under the neutral-feedback rule. Within each scene, we rank eligible candidates by Ai and select disjoint top-three and bottom-three sets. A scene lacking either set contributes zero gradient. In distributed updates, inactive ranks retain the collective graph with zero loss, while active ranks are rescaled by the total-to-active rank ratio. The optimizer round is skipped only when all ranks are inactive.

**E.3. DiffusionNFT Optimization**

Following the base model’s flow-matching parameterization \[31\], a clean latent zn, Gaussian noise ϵ ∼N(0, I), and flow time σ ∈\[0, 1\] define

![Equation 32](assets/cohereworld-reinforcing-spatial-and-long-horizon-consistency-in-interactive-worl-863ce5a3/eq-32.png)

![Equation 33](assets/cohereworld-reinforcing-spatial-and-long-horizon-consistency-in-interactive-worl-863ce5a3/eq-33.png)

Here, n indexes chunks, and the conditioning variables hn, an, c follow the main paper.

We adopt DiffusionNFT-style updates \[50, 68\]. For selected candidate i, let zi be the fixed latent of the updated

chunk and ui = (zi,σ, σ; hi, ai, ci). The positive and negative velocity predictions are

![Equation 30](assets/cohereworld-reinforcing-spatial-and-long-horizon-consistency-in-interactive-worl-863ce5a3/eq-30.png)

where vEMA = v¯θ uses the policy-reference EMA and sg stops gradients. With bz± = zi,σ −σv± and ωi = 2+ i i 4clip(Ai, −2, 2), the objective is

LNFT(θ) = Ei,σ,ϵ ωi ℓ(bz+  i, zi)

(15) + (1 −ωi) ℓ(bz−  , i, zi)

using the implemented reconstruction normalization

![Equation 31](assets/cohereworld-reinforcing-spatial-and-long-horizon-consistency-in-interactive-worl-863ce5a3/eq-31.png)

Means are taken over one candidate’s latent dimensions. The positive and negative terms use separate denominators, computed in double precision without gradients. Loss weights depend on aggregate advantage values rather than candidate ranks.

**E.4. Parameter Updates and EMA**

**Noise Sampling and Gradient Accumulation.** Optimization uses the 40 nonzero points of a 41-point uniform grid from 1 to 0, transformed by σ = 5s/(1 + 4s). For each candidate, 20 levels are sampled without replacement and shuffled. Their losses are summed without division by 20, and each candidate’s loss is divided by the accumulation factor 2. One high-scoring and one low-scoring candidate form an optimizer update; six candidates yield three updates per complete valid training step.

Only the current chunk receives gradients in Cross, and only the final chunk in Loop. Loop reconstructs each selected trajectory’s own historical key–value cache without gradients; the policy and policy EMA receive the same detached history. Earlier chunks and frozen reward estimators receive no gradients. We use the Muon optimizer as in WorldCompass \[50\], with learning rate 10−5, BF16 computation, and gradient-norm clipping at 2, distinct from advantage clipping.

**Policy and Checkpoint EMA.** Two FP32 EMA states are updated after each optimizer update. The policy-reference decay is dg = min(0.9, 0.2+0.01g), where g indexes training steps; the checkpoint EMA uses decay 0.9. Stage transitions restore model, optimizer, and both EMA states. The policy EMA defines the reference prediction in Eq. (14), whereas the checkpoint EMA at training step 54 supplies the evaluated model.

*Table 9. **VBench ablation results.** Bold marks the highest displayed scores for each quality metric.*

**Short-term (125 frames)** **Mid-term (253 frames)**

## Group Method

Aesth.↑ S.Cons↑ B.Cons↑ Img.↑ Mot.↑ Dyn. Aesth.↑ S.Cons↑ B.Cons↑ Img.↑ Mot.↑ Dyn.

WorldCompass 0.568 0.913 0.922 0.678 0.986 1.000 0.539 0.881 0.908 0.698 0.985 1.000 **0.922** Cross-Action Only 0.569 0.924 0.674 0.986 0.984 0.541 0.882 0.909 0.698 0.985 0.969 **0.911** Loop Only 0.569 0.913 0.922 0.668 0.984 1.000 0.540 0.885 0.681 0.985 1.000

## Reward

## Components

**0.694** Alternating 0.562 0.913 0.922 0.985 1.000 0.537 0.875 0.899 0.702 0.984 1.000 Joint 0.567 0.907 0.916 0.678 0.984 1.000 0.538 0.874 0.903 0.693 0.984 1.000 **Stagewise (Ours)** **0.571** **0.927** **0.548** **0.887** **0.911** 0.920 0.679 0.986 1.000 0.700 0.986 1.000

## Training

## Strategy

**0.988** **0.887** **0.988** DINO 0.562 0.919 0.924 0.665 0.984 0.540 0.910 0.675 1.000 0.535 0.851 0.895 0.685 0.978 1.000 CoTracker 0.557 0.890 0.913 0.667 0.979 1.000 **0.703** SSIM 0.566 0.914 0.913 0.690 0.987 1.000 0.538 0.882 0.897 0.986 1.000

## Consistency

## Scoring

**Long-term (381 frames)** **Overall Mean**

## Group Method

Aesth.↑ S.Cons↑ B.Cons↑ Img.↑ Mot.↑ Dyn. Aesth.↑ S.Cons↑ B.Cons↑ Img.↑ Mot.↑ Dyn.

WorldCompass 0.530 0.849 0.898 0.702 0.984 1.000 0.551 0.889 0.913 0.689 0.985 1.000 **0.539** Cross-Action Only 0.852 0.894 0.695 0.984 1.000 0.555 0.895 0.913 0.685 0.985 0.984 Loop Only 0.534 0.858 0.898 0.664 0.983 1.000 0.553 0.892 0.913 0.670 0.984 1.000

## Reward

## Components

**0.708** **0.699** Alternating 0.523 0.846 0.889 0.983 1.000 0.546 0.887 0.908 0.984 1.000 Joint 0.525 0.839 0.888 0.680 0.982 1.000 0.549 0.881 0.906 0.682 0.984 1.000 **Stagewise (Ours)** **0.866** **0.903** **0.557** **0.898** **0.917** 0.537 0.699 0.985 1.000 0.689 0.986 1.000

## Training

## Strategy

**0.987** **0.988** DINO 0.518 0.854 0.898 0.675 1.000 0.545 0.895 0.914 0.670 0.992 CoTracker 0.520 0.815 0.882 0.677 0.973 1.000 0.542 0.862 0.901 0.674 0.977 1.000 SSIM 0.530 0.853 0.888 0.706 0.984 1.000 0.550 0.891 0.903 0.697 0.986 1.000

## Consistency

## Scoring

## F. Additional Results and Analysis

**VBench Ablations.** Table 9 reports VBench \[20\] ablations of reward components, training strategies, and consistency scoring at 125, 253, and 381 frames. Aesth., S.Cons, B.Cons, Img., Mot., and Dyn. denote aesthetic quality, sub-ject consistency, background consistency, imaging quality, motion smoothness, and dynamic degree, respectively. The overall mean weights each video equally. Dynamic degree detects motion and has no default quality direction. Stagewise (Ours) achieves the highest overall aesthetic quality, subject consistency, and background consistency. Across all three rollout lengths, its subject and background consistency exceed those of Alternating and Joint, showing that the benefits of the stagewise schedule also appear in Regular rollouts. Among reward-component variants, Cross-Action Only attains the highest short-term subject consistency, whereas Stagewise better preserves both subject and background consistency at 381 frames. This contrast highlights the distinction between short-term consistency and sustained scene preservation. Among consistency-scoring variants, DINO \[34\] achieves higher motion smoothness and SSIM \[49\] higher imaging quality than Stagewise at all three lengths, but both yield lower subject and background consistency at 381 frames. These results support the stagewise configuration for sustained visual consistency while revealing distinct trade-offs among perceptual criteria.

**Complementary Roles of Consistency Rewards.** The CohereBench ablations in main-paper Table 3 reveal dis-

tinct effects of the two consistency objectives. Cross supervision promotes agreement between action branches and preserves information relative to their shared history, but does not explicitly constrain recovery after extended exploration. Loop supervision directly compares pose-matched revisits, without the explicit history-anchored informationpreservation term used by Cross. These differences help explain why strong branch consistency need not translate into better long-horizon recovery, and why improved tracking can coexist with lower visual quality. They motivate Cross training for scene preservation before Loop training for long-horizon recovery.

**Scene Consistency across Revisits.** In the Single Loop example in main-paper Fig. 3, corresponding outbound and return views reveal changes in the organization of floor markings. In the Repeated Loop example, successive revisits expose changes in furniture appearance, spatial arrangement, and return framing. CohereWorld more closely pre-serves recognizable scene content across the displayed observations. The porch ablation in main-paper Fig. 4 further highlights local blur and structural distortions during intermediate revisits, including changes around columns and facade details, while CohereWorld retains more stable structures. Full views provide the context needed to distinguish these changes from normal visibility and framing differences; an object leaving a crop alone does not establish inconsistency. These examples show how individually plausible frames can depict incompatible scene details across revisits, complementing the quantitative results.

**Long-Horizon Consistency across Diverse Scenes.** Figures 9, 10, 11, and 12 extend the comparison to an outdoor courtyard, a palace courtyard, woodland, and an office, respectively. Each figure compares WorldPlay \[42\], LingBot-v2 \[11\], WorldCompass \[50\], and CohereWorld under matched input conditions and target camera trajectories. These examples illustrate CohereWorld’s preservation of scene layout and recognizable visual details across single returns and repeated loop cycles.

## G. Extended Related Work

**Memory and Geometric Representations.** Memorybased methods preserve scene information through distinct retrieval and storage mechanisms. WorldMem \[54\], Context-as-Memory \[60\], and VMem \[26\] retrieve historical observations using state-aware attention, field-of-view overlap, and surfel indexing, respectively. RELIC \[16\] compresses historical tokens, whereas Honeycomb \[40\] uses a fixed-size scene representation to control memory growth. Geometric representations provide another form of persistent scene state: GEN3C \[38\] renders from a 3D cache, and Spatia \[66\] updates a point cloud during generation.

## Consistency Feedback for

**Post-Training.** Rewardbased post-training differs in the observations and properties being compared. WorldReward evaluates action following and visual quality through pairwise comparisons of candidates under the same conditions \[48\]. Stream4D assesses dynamic consistency using 4D reconstruction and scene-flow rewards \[4\]. CohereWorld supervises relationships across generated observations: the Cross-Action Branch Consistency Reward compares noise-matched action branches from a shared history, while the Long- Horizon Loop Consistency Reward compares pose-matched revisits along closed camera trajectories. These relational objectives directly target scene preservation across action choices and extended exploration.

![Figure 9](assets/cohereworld-reinforcing-spatial-and-long-horizon-consistency-in-interactive-worl-863ce5a3/figure-08.png)

*Figure 9. **Long-horizon consistency in an outdoor courtyard.** A 381-frame Single Loop comparison. The outbound and revisit columns*

share the same target camera pose, revealing scene changes during exploration and return.

![Figure 10](assets/cohereworld-reinforcing-spatial-and-long-horizon-consistency-in-interactive-worl-863ce5a3/figure-09.png)

*Figure 10. **Long-horizon consistency in a palace courtyard.** A 253-frame Single Loop comparison highlighting the preservation of*

architectural details and scene layout across pose-matched revisits and the final return.

![Figure 11](assets/cohereworld-reinforcing-spatial-and-long-horizon-consistency-in-interactive-worl-863ce5a3/figure-10.png)

*Figure 11. **Repeated-loop consistency in woodland.** The initial view and four successive returns from a 381-frame Repeated Loop rollout, illustrating accumulated scene drift without resetting the initial observation between cycles.*

![Figure 12](assets/cohereworld-reinforcing-spatial-and-long-horizon-consistency-in-interactive-worl-863ce5a3/figure-11.png)

*Figure 12. **Long-horizon consistency in an office.** A 381-frame Single Loop comparison highlighting the preservation of room structure*

and furniture arrangement across pose-matched revisits and the final return.

## References

\[1\] Zhaochong An, Orest Kupyn, Th ́eo Uscidda, Andrea Colaco, Karan Ahuja, Serge Belongie, Mar Gonzalez-Franco, and Marta Tintore Gazulla. Vggrpo: Towards world-consistent video generation with 4d latent reward. In *European Con-* *ference on Computer Vision*, pages 305–322. Springer, 2026.

\[2\] Mohammad Asim, Christopher Wewer, Thomas Wimmer, Bernt Schiele, and Jan Eric Lenssen. MEt3R: Measur- In *2025* ing multi-view consistency in generated images. *IEEE/CVF Conference on Computer Vision and Pattern* *Recognition (CVPR)*, pages 6034–6044, 2025. 6

\[3\] Shuai Bai, Keqin Chen, Xuejing Liu, Jialin Wang, Wenbin Ge, Sibo Song, Kai Dang, Peng Wang, Shijie Wang, Jun Tang, Humen Zhong, Yuanzhi Zhu, Mingkun Yang, Zhaohai Li, Jianqiang Wan, Pengfei Wang, Wei Ding, Zheren Fu, Yiheng Xu, Jiabo Ye, Xi Zhang, Tianbao Xie, Zesen Cheng, Hang Zhang, Zhibo Yang, Haiyang Xu, and Junyang Lin. Qwen2.5-VL technical report, 2025. 5, 12

\[4\] Yuanhao Ban, Jiaqi Feng, Hengguang Zhou, Xiaohuan Pei, Justin Cui, and Cho-Jui Hsieh. Stream4d: 4d-consistency for streaming autoregressive diffusion video models. *arXiv* *preprint arXiv:2608.19556*, 2026. 3, 17

\[5\] Samy Bengio, Oriol Vinyals, Navdeep Jaitly, and Noam Shazeer. Scheduled sampling for sequence prediction with recurrent neural networks. *Advances in neural information* *processing systems*, 28, 2015. 1

\[6\] Jake Bruce, Michael D Dennis, Ashley Edwards, Jack Parker-Holder, Yuge Shi, Edward Hughes, Matthew Lai, Aditi Mavalankar, Richie Steigerwald, Chris Apps, et al. Genie: Generative interactive environments. In *Forty-first inter-* *national conference on machine learning*, 2024. 1, 3

\[7\] Boyuan Chen, Diego Mart ́ı Mons ́o, Yilun Du, Max Simchowitz, Russ Tedrake, and Vincent Sitzmann. Diffusion forcing: Next-token prediction meets full-sequence diffu-

sion. *Advances in Neural Information Processing Systems*, 37:24081–24125, 2024. 3 \[8\] Hongyang Du, Junjie Ye, Xiaoyan Cong, Runhao Li, Jingcheng Ni, Aman Agarwal, Zeqi Zhou, Zekun Li, Randall Balestriero, and Yue Wang. Videogpa: Distilling geometry priors for 3d-consistent video generation. *arXiv preprint* *arXiv:2601.23286*, 2026. 3 \[9\] Haoyi Duan, Hong-Xing Yu, Sirui Chen, Li Fei-Fei, and Jiajun Wu. WorldScore: A unified evaluation benchmark for world generation. In *Proceedings of the IEEE/CVF interna-* *tional conference on computer vision*, pages 27713–27724, 2025. 5, 9, 11, 12

\[10\] Shenyuan Gao, Jiazhi Yang, Li Chen, Kashyap Chitta, Yihang Qiu, Andreas Geiger, Jun Zhang, and Hongyang Li. Vista: A generalizable driving world model with high fidelity and versatile controllability. *Advances in Neural Information* *Processing Systems*, 37:91560–91596, 2024. 1

\[11\] Zelin Gao, Qiuyu Wang, Jiapeng Zhu, Jingye Chen, Zichen Liu, Qingyan Bai, Jiahao Wang, Yufeng Yuan, Hanlin Wang, Yichong Lu, Ka Leong Cheng, Haojie Zhang, Jian Gao, Tianrui Feng, Yuzheng Liu, Yao Yao, Yinghao Xu, Xing

Zhu, Yujun Shen, and Hao Ouyang. Infinite worlds with versatile interactions. *arXiv preprint arXiv:2607.07534*, 2026. 6, 17

\[12\] Haoyang He, Jay Patrikar, Dong-Ki Kim, Max Smith, Daniel McGann, Ali-akbar Agha-mohammadi, Shayegan Omidshafiei, and Sebastian Scherer. Grndctrl: Grounding world models via self-supervised reward alignment. *arXiv preprint* *arXiv:2512.01952*, 2025. 3

\[13\] Hao He, Yinghao Xu, Yuwei Guo, Gordon Wetzstein, Bo Dai, Hongsheng Li, and Ceyuan Yang. Cameractrl: Enabling camera control for video diffusion models. In *International* *Conference on Learning Representations*, 2025. 1, 3

\[14\] Hao He, Ceyuan Yang, Shanchuan Lin, Yinghao Xu, Meng Wei, Liangke Gui, Qi Zhao, Gordon Wetzstein, Lu Jiang, and Hongsheng Li. Cameractrl ii: Dynamic scene exploration via camera-controlled video diffusion models. In *sion (ICCV)*, pages 13416–13426. IEEE, 2025. 3

\[15\] Xianglong He, Chunli Peng, Zexiang Liu, Boyang Wang, Yifan Zhang, Qi Cui, Fei Kang, Biao Jiang, Mengyin An, Yangyang Ren, et al. Matrix-game 2.0: An open-source, *arXiv* real-time, and streaming interactive world model. *preprint arXiv:2508.13009*, 2025. 1, 3

\[16\] Yicong Hong, Yiqun Mei, Chongjian Ge, Yiran Xu, Yang Zhou, Sai Bi, Yannick Hold-Geoffroy, Mike Roberts, Matthew Fisher, Eli Shechtman, et al. Relic: Interactive video world model with long-horizon memory. *arXiv* *preprint arXiv:2512.04040*, 2025. 3, 17

\[17\] Anthony Hu, Lloyd Russell, Hudson Yeo, Zak Murez, George Fedoseev, Alex Kendall, Jamie Shotton, and Gianluca Corrado. Gaia-1: A generative world model for autonomous driving. *arXiv preprint arXiv:2309.17080*, 2023.

\[18\] Tianyu Huang, Wangguandong Zheng, Tengfei Wang, Yuhao Liu, Zhenwei Wang, Junta Wu, Jie Jiang, Hui Li, Rynson Lau, Wangmeng Zuo, et al. Voyager: Long-range and worldconsistent video diffusion for explorable 3d scene genera-

## 2025 IEEE/CVF International Conference on Computer Vi-

*ACM Transactions on Graphics (TOG)*, 44(6):1–15, tion. 2025. 1, 3

\[19\] Xun Huang, Zhengqi Li, Guande He, Mingyuan Zhou, and Eli Shechtman. Self Forcing: Bridging the train-test gap In *Advances in Neural* in autoregressive video diffusion. *Information Processing Systems 38 (NeurIPS 2025)*, pages 167283–167308, 2025. 1, 3

\[20\] Ziqi Huang, Yinan He, Jiashuo Yu, Fan Zhang, Chenyang Si, Yuming Jiang, Yuanhan Zhang, Tianxing Wu, Qingyang Jin, Nattapol Chanpaisit, et al. Vbench: Comprehensive benchmark suite for video generative models. In *2024 IEEE/CVF* *Conference on Computer Vision and Pattern Recognition* *(CVPR)*, pages 21807–21818. IEEE, 2024. 2, 7, 11, 16

\[21\] Hongbo Jin, Jingqi Tian, Jiayu Ding, Qiaoman Zhang, Wenhao Zhang, Siyi Xie, Yang Liu, and Sijie Cheng. Videomem: Enhancing ultra-long video understanding via adaptive memory management. In *Findings of the Associ-* *ation for Computational Linguistics: EMNLP 2026*, pages 2066–2081, 2026. 3

\[22\] Nikita Karaev, Yuri Makarov, Jianyuan Wang, Natalia Neverova, Andrea Vedaldi, and Christian Rupprecht. Co-

Tracker3: Simpler and better point tracking by pseudo- In *2025 IEEE/CVF International* labelling real videos. *Conference on Computer Vision (ICCV)*, pages 6013–6022. IEEE, 2025. 6, 8, 9, 11

\[23\] Weijie Kong, Qi Tian, Zijian Zhang, Rox Min, Zuozhuo Dai, Jin Zhou, Jiangfeng Xiong, Xin Li, Bo Wu, Jianwei Zhang, et al. Hunyuanvideo: A systematic framework for large video generative models. *arXiv preprint arXiv:2412.03603*, 2024. 1

\[24\] Zhengfei Kuang, Shengqu Cai, Hao He, Yinghao Xu, Hongsheng Li, Leonidas J Guibas, and Gordon Wetzstein. Collaborative video diffusion: Consistent multi-video generation with camera control. *Advances in Neural Information Pro-* *cessing Systems*, 37:16240–16271, 2024. 3

\[25\] Pu Li, Zhigang Lin, Qiang Wu, Yongxuan Lv, Fei Wang, and Shan You. Reward as an agent for embodied world models. *arXiv preprint arXiv:2606.19990*, 2026. 3

\[26\] Runjia Li, Philip Torr, Andrea Vedaldi, and Tomas Jakab. Vmem: Consistent interactive video scene generation with In *2025 IEEE/CVF Inter-* surfel-indexed view memory. *national Conference on Computer Vision (ICCV)*, pages 25690–25699. IEEE, 2025. 1, 3, 17

\[27\] Zhen Li, Chuanhao Li, Xiaofeng Mao, Shaoheng Lin, Ming Li, Shitian Zhao, Zhaopan Xu, Xinyue Li, Yukang Feng, Jianwen Sun, Zizhen Li, Fanrui Zhang, Jiaxin Ai, Zhixiang Wang, Yuwei Wu, Tong He, Yunde Jia, and Kaipeng Zhang. Sekai: A video dataset towards world exploration. In *Advances in Neural Information Processing Systems 38* *(NeurIPS 2025), Datasets and Benchmarks Track*, 2025. 5, 9, 11, 12

\[28\] Kewei Lian, Shaofei Cai, Yitao Liang, and Anji Liu. Loop- Nav: Benchmarking spatial consistency in world models. *arXiv preprint arXiv:2505.22976*, 2025. 6

\[29\] Haotong Lin, Sili Chen, Jun Hao Liew, Donny Y Chen, Zhenyu Li, Yang Zhao, Sida Peng, Hengkai Guo, Xiaowei Zhou, Guang Shi, Jiashi Feng, and Bingyi Kang. Depth Anything 3: Recovering the visual space from any views. In *In-*

*ternational Conference on Learning Representations*, 2026. 2, 4, 6, 9, 11, 13

\[30\] Lu Ling, Yichen Sheng, Zhi Tu, Wentian Zhao, Cheng Xin, Kun Wan, Lantao Yu, Qianyu Guo, Zixun Yu, Yawen Lu, et al. DL3DV-10K: A large-scale scene dataset for deep learning-based 3D vision. In *2024 IEEE/CVF Conference* *on Computer Vision and Pattern Recognition (CVPR)*, pages 22160–22169. IEEE, 2024. 5, 9, 11, 12

\[31\] Yaron Lipman, Ricky TQ Chen, Heli Ben-Hamu, Maximilian Nickel, and Matt Le. Flow matching for generative modeling. *arXiv preprint arXiv:2210.02747*, 2022. 15

\[32\] Jie Liu, Gongye Liu, Jiajun Liang, Yangguang Li, Jiaheng Liu, Xintao Wang, Pengfei Wan, Di Zhang, and Wanli Ouyang. Flow-grpo: Training flow matching models via on-line rl. *Advances in neural information processing systems*, 38:40783–40818, 2025. 3

\[33\] Yuhang Ma, Xiaoshi Wu, Keqiang Sun, and Hongsheng Li. HPSv3: Towards wide-spectrum human preference score. In *sion (ICCV)*, pages 15086–15095. IEEE, 2025. 2, 5, 6, 10, 11, 15

## 2025 IEEE/CVF International Conference on Computer Vi-

\[34\] Maxime Oquab, Timoth ́ee Darcet, Th ́eo Moutakanni, Huy Vo, Marc Szafraniec, Vasil Khalidov, Pierre Fernandez, Daniel Haziza, Francisco Massa, Alaaeldin El-Nouby, et al. DINOv2: Learning robust visual features without supervision. *Transactions on Machine Learning Research*, 2024. 2, 4, 6, 8, 9, 11, 13, 16

\[35\] Baorui Peng, Wenyao Zhang, Liang Xu, Zekun Qi, Jiazhao Zhang, Hongsi Liu, Wenjun Zeng, and Xin Jin. Reworld: Multi-dimensional reward modeling for embodied world models. *arXiv preprint arXiv:2601.12428*, 2026. 3

\[36\] Qwen Team. Qwen3.5: Towards native multimodal agents, 2026. 5, 11

\[37\] Nikhila Ravi, Valentin Gabeur, Yuan-Ting Hu, Ronghang Hu, Chaitanya Ryali, Tengyu Ma, Haitham Khedr, Roman R ̈adle, Chloe Rolland, Laura Gustafson, et al. SAM 2: Segment anything in images and videos. In *International Con-* *ference on Learning Representations*, 2025. 5, 11, 12

\[38\] Xuanchi Ren, Tianchang Shen, Jiahui Huang, Huan Ling, Yifan Lu, Merlin Nimier-David, Thomas M ̈uller, Alexander Keller, Sanja Fidler, and Jun Gao. Gen3c: 3d-informed world-consistent video generation with precise camera control. In *2025 IEEE/CVF Conference on Computer Vision and* *Pattern Recognition (CVPR)*, pages 6121–6132. IEEE, 2025. 1, 3, 6, 17

\[39\] Hamid R Sheikh and Alan C Bovik. Image information and visual quality. *IEEE Transactions on image processing*, 15 (2):430–444, 2006. 4, 10, 11, 14

\[40\] Jack Wei Lun Shi, Kaichen Zhou, Haoyu Chen, Yufeng Weng, Keane Ong, Ruojin Cai, Hang Hua, Justin K.W. Yeoh, and Mengyu Wang. Honeycomb: Constant-size scene memory representation for video world models. *arXiv preprint* *arXiv:2609.37690*, 2026. 3, 17

\[41\] Zihan Su, Teng Hu, Jiangning Zhang, Ruiyan Wang, Ran Yi, Lizhuang Ma, and Dacheng Tao. Cycle-world: Mitigating error accumulation in long-term video world models via reverse-prediction cycle consistency. In *European Confer-* *ence on Computer Vision*, pages 647–664. Springer, 2026.

\[42\] Wenqiang Sun, Haiyu Zhang, Haoyuan Wang, Junta Wu, Zehan Wang, Zhenwei Wang, Yunhong Wang, Jun Zhang, Tengfei Wang, and Chunchao Guo. Worldplay: Towards long-term geometric consistency for real-time interactive world modeling. *arXiv preprint arXiv:2512.14614*, 2025. 1, 2, 3, 6, 10, 12, 17

\[43\] Team Wan, Ang Wang, Baole Ai, Bin Wen, Chaojie Mao, Chen-Wei Xie, Di Chen, Feiwu Yu, Haiming Zhao, Jianxiao Yang, et al. Wan: Open and advanced large-scale video generative models. *arXiv preprint arXiv:2503.20314*, 2025.

\[44\] Zachary Teed and Jia Deng. Raft: Recurrent all-pairs field transforms for optical flow. In *European conference on com-* *puter vision*, pages 402–419. Springer, 2020. 9, 10

\[45\] Dani Valevski, Yaniv Leviathan, Moab Arar, and Shlomi Fruchter. Diffusion models are real-time game engines. In *International Conference on Learning Representations*, 2025. 1, 3

\[46\] Jiahao Wang, Yufeng Yuan, Rujie Zheng, Youtian Lin, Jian Gao, Lin-Zhuo Chen, Yajie Bao, Chang Zeng, Yanxi

Zhou, Xiao-Xiao Long, et al. Spatialvid: A large-scale In *Proceedings of* video dataset with spatial annotations. *the IEEE/CVF Conference on Computer Vision and Pattern* *Recognition*, pages 42592–42603, 2026. 1, 3

\[47\] Weijie Wang, Xiaoxuan He, Youping Gu, Yifan Yang, Zeyu Zhang, Yefei He, Yanbo Ding, Xirui Hu, Donny Y Chen, Zhiyuan He, et al. World-r1: Reinforcing 3d constraints for text-to-video generation. *arXiv preprint arXiv:2604.24764*, 2026. 1, 3

\[48\] Yibin Wang, Zehan Wang, Junshu Tang, Zhimin Li, Yujie Zhou, Jiazi Bu, Pengyang Ling, Feng Han, Zhixiong Zhang, Long Xing, et al. Worldreward: Reward model*arXiv preprint* ing for camera-conditioned world models. *arXiv:2609.03952*, 2026. 3, 17

\[49\] Zhou Wang, Alan C Bovik, Hamid R Sheikh, and Eero P Simoncelli. Image quality assessment: from error visibility to structural similarity. *IEEE transactions on image processing*, 13(4):600–612, 2004. 8, 9, 10, 16

\[50\] Zehan Wang, Tengfei Wang, Haiyu Zhang, Xuhui Zuo, Junta Wu, Haoyuan Wang, Wenqiang Sun, Zhenwei Wang, Chenjie Cao, Hengshuang Zhao, Chunchao Guo, and Zhou Zhao. WorldCompass: Reinforcement learning for long-horizon world models. *arXiv preprint arXiv:2602.09022*, 2026. 1, 2, 3, 5, 6, 10, 11, 12, 15, 17

\[51\] Haoyu Wu, Diankun Wu, Tianyu He, Junliang Guo, Yang Ye, Yueqi Duan, and Jiang Bian. Geometry forcing: Marrying video diffusion and 3d representation for consistent world modeling. In *International Conference on Learning* *Representations*, 2026. 3

\[52\] Junyuan Xiao, Dingkang Liang, Xin Zhou, Yixuan Ye, Tongtong Su, Guangmo Yi, Bin Xia, Qiang Lyu, Shurui Shi, Jun Huang, et al. Divide and conquer: Decoupled representation alignment for multimodal world models. In *European Con-* *ference on Computer Vision*, pages 433–451. Springer, 2026.

\[53\] Junyuan Xiao, Guangmo Yi, Jingqi Tian, Cheng Chen, Lionel Z. Wang, Wenming Yang, and Xinjie Li. DiffRAC:

Repetitive action counting with video diffusion motion priors. *arXiv preprint arXiv:2611.41907*, 2026. 11

\[54\] Zeqi Xiao, Yushi Lan, Yifan Zhou, Wenqi Ouyang, Shuai Yang, Yanhong Zeng, and Xingang Pan. WorldMem: Longterm consistent world simulation with memory. *Advances* *in Neural Information Processing Systems*, 38:49632–49652, 2025. 1, 3, 6, 17

\[55\] Tian-Xing Xu, Zi-Xuan Wang, Guangyuan Wang, Li Hu, Zhongyi Zhang, Peng Zhang, Bang Zhang, and Song-Hai Zhang. UCM: Unified modeling of camera control and memory with time-aware positional encoding warping for world In *Proceedings of the Special Interest Group on* models. *Computer Graphics and Interactive Techniques Conference* *Conference Papers*, pages 1–12, 2026. 1, 3

\[56\] Mengjiao Yang, Yilun Du, Kamyar Ghasemipour, Jonathan Tompson, Dale Schuurmans, and Pieter Abbeel. Learn*arXiv preprint* ing interactive real-world simulators. *arXiv:2310.06114*, 1(2):6, 2023. 1

\[57\] Yang Ye, Tianyu He, Shuo Yang, and Jiang Bian. Reinforcement learning with inverse rewards for world model post-training. *arXiv preprint arXiv:2509.23958*, 2025. 3

\[58\] Yixuan Ye, Xuanyu Lu, Yuxin Jiang, Yuchao Gu, Rui Zhao, Qiwei Liang, Jiachun Pan, Fengda Zhang, Weijia Wu, and Alex Jinpeng Wang. MIND: Benchmarking memory consistency and action control in world models. *arXiv preprint* *arXiv:2602.08025*, 2026. 5, 6, 9, 11, 12

\[59\] Tianwei Yin, Qiang Zhang, Richard Zhang, William T Freeman, Fredo Durand, Eli Shechtman, and Xun Huang. From slow bidirectional to fast autoregressive video diffusion models. In *2025 IEEE/CVF Conference on Computer Vision and* *Pattern Recognition (CVPR)*, pages 22963–22974. IEEE, 2025. 3

\[60\] Jiwen Yu, Jianhong Bai, Yiran Qin, Quande Liu, Xintao Wang, Pengfei Wan, Di Zhang, and Xihui Liu. Context as memory: Scene-consistent interactive long video generation with memory retrieval. In *Proceedings of the SIGGRAPH* *Asia 2025 Conference Papers*, pages 1–11, 2025. 3, 17

\[61\] Jiwen Yu, Yiran Qin, Xintao Wang, Pengfei Wan, Di Zhang, and Xihui Liu. GameFactory: Creating new games with In *2025 IEEE/CVF Inter-* generative interactive videos. *national Conference on Computer Vision (ICCV)*, pages 11590–11599. IEEE, 2025. 1

\[62\] Yunchen Yuan, Junyuan Xiao, and Xinjie Li. Are conditional latent diffusion models effective for image restoration? *arXiv preprint arXiv:2412.09324*, 2024. 9

\[63\] Richard Zhang, Phillip Isola, Alexei A Efros, Eli Shechtman, and Oliver Wang. The unreasonable effectiveness of deep features as a perceptual metric. In *2018 IEEE/CVF confer-* *ence on computer vision and pattern recognition*, pages 586– 595. IEEE, 2018. 9

\[64\] Songchun Zhang, Zeyue Xue, Siming Fu, Jie Huang, Xianghao Kong, Y Ma, Haoyang Huang, Nan Duan, and Anyi Rao. Astrolabe: Steering forward-process reinforcement learning *arXiv preprint* for distilled autoregressive video models. *arXiv:2603.17051*, 2026. 1, 3

\[65\] Xiangdong Zhang, Jiaqi Liao, Shaofeng Zhang, Fanqing Meng, Xiangpeng Wan, Junchi Yan, and Yu Cheng. Vide-

orepa: Learning physics for video generation through relational alignment with foundation models. *Advances in Neu-* *ral Information Processing Systems*, 38:122647–122676, 2025. 3

\[66\] Jinjing Zhao, Fangyun Wei, Zhening Liu, Hongyang Zhang, Chang Xu, and Yan Lu. Spatia: Video generation with up-datable spatial memory. In *Proceedings of the IEEE/cvf con-* *ference on computer vision and pattern recognition*, pages 4245–4257, 2026. 3, 17

\[67\] Haoyu Zhen, Qiao Sun, Hongxin Zhang, Junyan Li, Siyuan Zhou, Yilun Du, and Chuang Gan. Tesseract: learning 4d embodied world models. *arXiv preprint arXiv:2504.20995*, 2025. 1

\[68\] Kaiwen Zheng, Huayu Chen, Haotian Ye, Haoxiang Wang, Qinsheng Zhang, Kai Jiang, Hang Su, Stefano Ermon, Jun Zhu, and Ming-Yu Liu. Diffusionnft: Online diffusion reinforcement with forward process. In *International Conference* *on Learning Representations*, 2026. 2, 3, 5, 6, 15

\[69\] Yang Zhou, Yifan Wang, Jianjun Zhou, Wenzheng Chang, Haoyu Guo, Zizun Li, Kaijing Ma, Xinyue Li, Yating Wang, Haoyi Zhu, et al. Omniworld: A multi-domain and

multi-modal dataset for 4d world modeling. *arXiv preprint* *arXiv:2509.12201*, 2025. 3

\[70\] Tianrui Zhu, Shiyi Zhang, Zhirui Sun, Jingqi Tian, and Yansong Tang. Memorize-and-generate: Towards long-term *arXiv preprint* consistency in real-time video generation. *arXiv:2512.18741*, 2025. 3

\[71\] Yubo Zhu, Yawen Shao, Ziyun Dai, Zixun Fang, Kai Zhu, Siyang Sun, Haolan Xue, Chuxin Wang, Tingyu Weng, Jingming Luo, et al. WanPE: Towards cinematic prompt *arXiv* enhancement for modern text-to-video generation. *preprint arXiv:2609.30221*, 2026. 1
