---
title: "WAMderer: Spatially Grounded World-Action Model for Coherent Traversals"
source: "Hugging Face Daily & Monthly Papers"
source_id: "huggingface-papers"
category: "paper"
url: "https://arxiv.org/pdf/2612.04359"
author: ""
published: "2026"
fetched_at: "2026-12-17T10:13:39+00:00"
tags: []
---

# WAMderer: Spatially Grounded World-Action Model for Coherent Traversals

_Original: https://arxiv.org/pdf/2612.04359_

Siyoon Jin1,∗ Dahyun Chung1 Deokhwa Kim2

Seungryong Kim1,† Somi Jeong2,† Kwonyoung Kim2

1KAIST AI 2NAVER LABS

https://cvlab-kaist.github.io/WAMderer/

## Generated video, action and depth

## User inputs

History (sparse)

Start anchor

Goal anchor

3D point cloud reconstructed from our predicted video, camera motion, and depth

## Spatially misaligned WAM (Baseline)

## Video-Action Mismatch

## Spatially aligned WAM (Ours)

## Video-Action Agreement

DA3 predicted action

![Figure 1](assets/wamderer-spatially-grounded-world-action-model-for-coherent-traversals-9075927e/figure-01.png)

*Figure 1. Given sparse observations and a goal image, **WAMderer** jointly predicts *where to move* (camera action) and *what to see* (visual observations), while also estimating scene depth for 3D reconstruction. Unlike joint generation without spatial alignment (top right), WAMderer achieves better video–action agreement (bottom right).*

## Abstract

*Imagining traversals from sparse egocentric observations* *and a goal image requires predicting where to move and* *what to see. Yet joint generation can produce camera trajec-* *tories that disagree with viewpoint changes in the video. We* *introduce* **WAMderer***, a spatially grounded world-action* *generation framework that jointly models camera motion* *and visual observations using image-aligned camera-ray* *tokens and shared spatiotemporal positional encoding. To* *capture 3D scene structure, we further introduce an auxil-* *iary depth branch predicting depth from shared features. We* *incorporate goal-relative supervision to encourage move-* *ment toward the destination, and develop a geometry-* *guided residual consistency loss to promote coherent vi-* *sual predictions across viewpoints. We construct a CARLA* *traversal dataset with aligned RGB, depth, and camera*

\*Work done during an internship at NAVER LABS. †Corresponding authors.

*poses, and evaluate video-action coherence by comparing* *predicted trajectories with motion recovered from generated* *videos. Experiments on synthetic and unseen real-world* *benchmarks demonstrate superior performance across most* *metrics. Our code will be publicly released.*

## 1. Introduction

What if we could imagine a journey through unseen parts of an environment using only a few egocentric images? This could enable virtual walkthroughs \[17, 37, 46, 71, 72\], goal-conditioned visual foresight \[31, 49\], and navigation \[5, 6, 10, 31, 65, 82\]. However, these input observations reveal only fragments of the environment, leaving intermediate camera motion and visual observations unknown. Since camera motion determines what becomes visible while unseen scene structure influences which movements are plausible, imagining a coherent traversal requires

![Figure 2](assets/wamderer-spatially-grounded-world-action-model-for-coherent-traversals-9075927e/figure-02.png)

*Figure 2. **Visually plausible world-action generation does not guarantee video-action coherence.** (a) A joint world–action model \[49\] in visual planning mode generates visually plausible observations. (b) Its predicted camera trajectory (red) disagrees with motion recovered from the generated video using DA3 \[35\] (blue), resulting in an inconsistent 3D reconstruction when using the predicted trajectory.*

predicting *where to move* and *what to see*, namely the intermediate camera trajectory and its corresponding visual observations, as illustrated in Fig. 1. Existing camera-controlled video generation \[26, 43, 58\] and world models \[17, 38, 62\] synthesize visual observations along predefined camera trajectories. In unseen regions, however, a plausible trajectory is itself unknown, since deciding where to move depends on scene structure, which is precisely what remains to be generated. To address these coupled unknowns, we frame traversal imagination as a *joint world-action generation* problem, in which camera motion and visual observations are modeled together so that each informs the other throughout generation. Recent world-action models explore joint motion and visual generation using discrete commands \[25\], compact motion vectors \[5, 65\], and camera-ray representations \[49\]. Since camera motion induces spatially varying visual changes, coherent traversal requires relating camera geometry to visual content at corresponding image locations. We therefore adopt camera-ray representations, which provide image-aligned viewing geometry. However, as illustrated in Fig. 2, even a geometry-aware joint model \[49\] can generate visually plausible observations whose viewpoint changes disagree with its predicted camera trajectory, resulting in *video-action incoherence*. This can arise since joint generation alone, even with channelwise fusion of camera-ray and visual features, leaves the relationship between camera motion and visual changes to be learned implicitly, without explicitly regularizing visual predictions across viewpoints. The key question is: *how can* *we jointly generate camera motion and visual observations* *that describe the same geometrically coherent traversal?* To address these challenges, we introduce **WAMderer**, a spatially grounded world-action generation framework for geometrically coherent traversal. We represent camera mo-

tion as dense, image-aligned camera-ray tokens and encode them using the same pretrained video VAE as RGB observations, yielding compatible spatiotemporal latent representations for joint modeling within a pretrained video diffusion transformer \[1\]. Since visual generation relies on viewing geometry to model spatially varying changes, while camera motion prediction benefits from visual scene context, each modality requires different spatial information from the other. We therefore maintain separate cameraray and visual tokens rather than fusing them channel-wise, enabling modality-specific queries to selectively exchange spatial information through shared self-attention. This allows each modality to learn distinct spatial attention patterns while exchanging information through shared self-attention and selectively attend to spatial information relevant to its own prediction. This separation also allows camera-ray tokens to operate at a lower spatial resolution while preserving fine-grained visual details. To maintain spatial correspondence between modalities despite their different resolutions, we employ shared 3D rotary positional embeddings \[48\], providing a common spatiotemporal reference for spatially aligned visual-camera interactions. However, spatially aligned visual-camera modeling alone does not provide explicit guidance on how to reach the goal. Since the goal is specified through an image rather than a predefined route, the model must learn how intermediate viewpoints relate spatially to the destination. We introduce goal-aware supervision that predicts goalrelative direction and remaining distance from camera-ray features, encouraging action representations to capture spatial progress toward the goal. We also augment goal images during training to reduce reliance on appearance similarity and encourage robust spatial and semantic grounding. Beyond goal-directed camera motion, a coherent traversal also requires visual observations that reflect viewpoint

![Figure 3](assets/wamderer-spatially-grounded-world-action-model-for-coherent-traversals-9075927e/figure-03.png)

*Figure 3. **Overall architecture.** (a) Joint world–action generation with auxiliary depth prediction. (b, c) Goal and depth supervision encourage goal-directed motion and scene-aware representations. (d) Cross-view consistency of visual latent residuals is enforced using ground-truth geometry during training.*

changes along the predicted trajectory. While imagealigned representations describe viewing geometry, scene depth provides information about the underlying 3D structure. We therefore introduce an auxiliary depth prediction branch to encourage geometry-aware visual representations alongside camera-ray modeling. To ground visual generation in this scene geometry and promote consistency across viewpoints, we develop a geometry-guided residual consistency loss using correspondences derived from ground-truth depth and camera poses. We apply this regularization in the compressed visual latent space for memory efficiency, matching reconstruction residuals rather than matching visual latents to preserve valid view-dependent differences. These objectives encourage geometrically coherent visual observations throughout the generated traversal. Real-world egocentric navigation datasets \[40, 52, 69\] provide synchronized videos and trajectories, but uncontrolled head movements and limited dense geometric annotations complicate cross-view supervision. To complement this, we construct a CARLA \[19\] traversal dataset with diverse movements and aligned RGB, depth, and poses. The recorded camera poses provide a reference for evaluating how accurately the model reproduces the observed motion. We also evaluate whether the generated video depicts the camera motion predicted by the model. Prior works assessed video–action consistency through action reconstruction \[2, 79\] or self-consistency \[29\]. For a coherent traversal, the viewpoint changes in the generated video should follow the predicted camera trajectory throughout the sequence. To test this, we introduce a trajectory-based measure of video–action coherence that compares the predicted camera trajectory with one independently recovered from the generated video. Experiments demonstrate improved coherence, with ablations validating our components. Our main contributions are summarized as follows.

- We introduce WAMderer, a spatially grounded worldaction framework that jointly generates camera motion and visual observations through separate image-aligned camera-ray and visual tokens with shared spatiotemporal positional encoding.

- We develop geometry-guided residual consistency, complemented by depth prediction and goal-aware supervision, to encourage coherent, goal-directed traversals.

- We construct a CARLA traversal dataset and introduce a video–action coherence metric to evaluate agreement between generated video and camera motion.

## 2. Related Works

**Camera-Conditioned** **World** **Models.** Cameraconditioned video generation synthesizes visual observations along specified camera trajectories \[26, 29, 58, 64, 76\]. They incorporate camera information through pose embeddings \[38, 58\], Pl ̈ucker raymaps \[7, 26\], or attention-based conditioning \[16, 76\]. Recent methods leverage explicit scene geometry \[27\], spatial memory \[32\], and geometric correspondence \[67, 75\] to improve spatial consistency across camera movements. Related sparse-view synthesis methods leverage generative priors to synthesize unseen appearances from limited observations \[22, 61, 73, 78\]. However, these approaches generally assume specified target viewpoints or camera trajectories. Given only sparse visual anchors, both the intermediate camera path and scene geometry remain unknown, motivating the joint generation of camera motion and visual observations. **World-Action Models.** Recent world-action models jointly predict visual observations and actions within unified frameworks \[23, 24, 68, 81\]. This paradigm extends to goal-conditioned navigation \[5, 12, 65, 77\], where visual foresight supports action prediction. To strengthen spatial

![Figure 4](assets/wamderer-spatially-grounded-world-action-model-for-coherent-traversals-9075927e/figure-04.png)

*Figure 4. **Importance of spatially aligned cross-modal attention.** (a) Bidirectional attention reveals spatial correspondence between visual and camera-ray tokens. (b) Progressively blocking local ray-to-video attention within (N×N) neighborhoods increases video–action errors and Goal Distance (mean endpoint-to-goal distance), highlighting the importance of spatially aligned interactions.*

and goal grounding, prior work explores geometry-aware modeling \[23, 49\], visual-guided action refinement \[12\], and self-consistency evaluation \[29\]. Building on these advances, we focus on the geometric agreement between generated camera motion and videos during goal-directed traversal. **Geometric Representations for Generative Modeling.** Pretrained video diffusion models have been adapted for geometric prediction, including depth estimation \[28, 45\] and 3D tracking \[39\]. Recent approaches incorporate viewingray geometry \[63\], relative camera pose encoding \[34\], and temporally aligned geometric latents \[39\] to improve spatial reasoning. Beyond geometric representations, prior work explores depth supervision \[8\], geometric feature guidance \[60\], joint geometric prediction \[18\], and geometryguided warping \[13\] to promote cross-view consistency.

## 3. Method

### 3.1. Problem Formulation and Overview

}Nhist−1 Given Nhist historical observations {Ihist , a starting t t=0 ancand goal anchor Ig anchor Is anc, we aim to jointly generate N RGB frames {ˆIt}N−1 t=0and corresponding camera actions {ˆAt}N−1 t=0, without a predefined intermediate camera trajectory or scene geometry. We formulate the conditional joint distribution as:

![Equation 2](assets/wamderer-spatially-grounded-world-action-model-for-coherent-traversals-9075927e/eq-02.png)

histhist anc, Ig anc).

Our objective is to generate goal-directed traversals in which predicted camera motion agrees with the viewpoint changes depicted in the generated observations. An overview of WAMderer is illustrated in Fig. 3.

### 3.2. Spatially Aligned World-Action

**Image-Aligned Camera-Ray Representation.** To jointly model camera motion and visual observations, we represent camera actions as spatially structured viewing geometry rather than compact frame-level motion vectors \[5, 65\]. While compact vectors describe global motion, they do not explicitly associate viewing geometry with individual image locations, making it less direct to model spatial relation-

ships between camera motion and visual content. We therefore adopt dense Pl ̈ucker raymaps, which associate each image location with its viewing ray and provide an imagealigned basis for visual–camera interactions. To leverage the spatiotemporal representations learned by the pretrained DiT \[1\], we encode camera geometry using the same RGB video VAE, providing a compatible video-latent interface for both modalities. This allows camera-ray and visual tokens to interact through shared self-attention, enabling joint modeling of viewing geometry and visual content. Specifically, each viewing ray at pixel (u, v) and time t is represented by its direction dt(u, v) and moment mt(u, v) = ot×dt(u, v), where ot denotes the camera center. We organize these per-pixel vectors into image-aligned direction and normalized moment maps, denoted by Rdir t and Rmom . To accommodate the three-channel input of the pretrained video VAE E, we form their temporal sequences as Rdir= {Rdir t=0and Rmom = {Rmom t}N−1 }N−1 t=0, encode t them separately, and concatenate the resulting latents along the channel dimension,

![Equation 1](assets/wamderer-spatially-grounded-world-action-model-for-coherent-traversals-9075927e/eq-01.png)

Za= ConcatC Zv= E({It}N−1 E(Rdir), E(Rmom)    , t=0). (2) The latents are projected through modality-specific patch embeddings and jointly processed by a shared video DiT. Details and analyses are provided in Appendix A and Appendix E. **Shared Spatiotemporal Positional Alignment.** Our image-aligned camera-ray representation and shared VAE provide spatially corresponding latent grids for joint camera–visual modeling. To reduce computational overhead, we construct camera-ray tokens at a lower spatial resolution than visual tokens. Since camera motion induces spatially varying visual changes, visual-camera interactions should associate viewing geometry with visual features at corresponding image locations, despite their different resolutions. We therefore employ shared 3D rotary positional embeddings (RoPE) \[48\], assigning both modalities coordinates within a common spatiotemporal reference frame,

![Equation 3](assets/wamderer-spatially-grounded-world-action-model-for-coherent-traversals-9075927e/eq-03.png)

## p

(3)

![Figure 5](assets/wamderer-spatially-grounded-world-action-model-for-coherent-traversals-9075927e/figure-05.png)

*Figure 5. **Visualization of goal-aware spatial learning.** (a) Goal-relative direction and remaining distance predicted by the auxiliary head across generated frames, compared against ground truth. Blue and white indicate predicted and ground-truth goal-relative states, respectively, while the inset shows the goal image. (b) Generated trajectory recovered from predicted raymaps (blue), compared with the ground-truth trajectory (gray). Goal-relative predictions evolve alongside generated camera motion. (Best viewed when zoomed in.)*

Wan FLF2V Wan VACE Wan Fun InP SEVA VGGT-Diff NWM DeepVerse LingBot-World EgoWM Aether **Ours** Ground-Truth GT Trajectory

*Figure 6. **Qualitative comparisons.** Best viewed when zoomed in.*

where τ denotes the temporal token index, (h, w) denotes the spatial indices, and ρ is the spatial resolution ratio between visual and camera-ray token grids. By sharing the same RoPE frequencies, both modalities use a consistent positional reference that facilitates interactions between spatially corresponding tokens. Fig. 4 (a) visualizes the resulting cross-modal attention between camera-ray and visual tokens, highlighting their spatial correspondence. Additional analyses are in Appendix E.1.

**World-Action Flow Matching.** We train visual and camera-ray latents using flow matching. For each modal- 0= Zm denote its clean latent. Given ity m ∈{v, a}, let xm Gaussian noise ϵm∼N(0, I) and noise level σ ∈\[0, 1\], we construct the noisy latent and target velocity as

![Equation 5](assets/wamderer-spatially-grounded-world-action-model-for-coherent-traversals-9075927e/eq-05.png)

## x

During joint generation, both modalities share the same noise level σ, and the shared DiT predicts their respective velocities conditioned on the historical observations and vi-

sual anchors. The flow-matching objectives are defined as:

![Equation 4](assets/wamderer-spatially-grounded-world-action-model-for-coherent-traversals-9075927e/eq-04.png)

(5) where ˆvmdenotes the velocity predicted by the shared DiT for modality m. We additionally employ a cameraconditioned mode that provides clean camera-ray latents and disables La FM.

### 3.3. Goal-Aware World-Action Learning

**Goal-Relative Direction and Distance Supervision.** The goal anchor specifies the destination but provides no explicit guidance on *how to reach it*. While joint flow matching learns goal-conditioned camera-ray generation, it does not directly supervise the spatial relationship between intermediate viewpoints and the goal. We therefore introduce goalrelative supervision on the generated camera-ray representations, encouraging them to capture how each viewpoint relates spatially to the destination. Using ground-truth camera poses, we compute the displacement from each intermediate viewpoint to the goal.

*Table 1. **Quantitative comparison.** Results before and after the slash (/) correspond to the CARLA \[19\] validation benchmark (synthetic) and the unseen real-world benchmark \[40\], respectively. ∗indicates action errors computed from predefined trajectories obtained through VGGT-Ω\[54\] pose estimation with SLERP interpolation or external planning \[47\], yielding identical results for methods sharing the same trajectory. For reference, ground-truth videos have MEt3R scores of 0.039 / 0.045.*

Video Quality Goal Action Faithfulness Video Motion Accuracy 3D Cons.

FVD16 ↓ FVDall ↓ SR↑ CamMC↓ TransErr↓ ATE/Len↓ CamMC↓ TransErr↓ ATE/Len↓ MEt3R↓ Method

![Equation 6](assets/wamderer-spatially-grounded-world-action-model-for-coherent-traversals-9075927e/eq-06.png)

*Video only* Wan2.1-FLF2V-14B \[53\] – 597.7 / 565.4 680.6 / 807.0 0.183 / 0.233 – – – 0.666 / 0.455 0.600 / 0.295 0.108 / 0.078 0.081 / 0.097 Wan2.1-VACE-14B \[30\] – 562.3 / 488.9 761.4 / 921.8 0.142 / 0.183 – – – 0.623 / 0.458 0.536 / 0.307 0.104 / 0.081 0.073 / 0.041 Wan2.2-Fun-A14B-InP \[53\] – 361.1 / 376.9 412.2 / 545.9 0.267 / 0.292 – – – 0.493 / 0.424 0.399 / 0.261 0.073 / 0.070 0.038 / 0.032

*Pose-then-generate* 0.733 / 0.450 0.533∗/ 0.375∗0.442∗/ 0.232∗0.078∗/ 0.060∗0.543 / 0.371 0.456 / 0.227 0.080 / 0.060 0.035 / 0.036 VGGT-Ω\[54\] + SEVA \[78\] Interpolation 511.0 / 514.8 499.8 / 765.2 **0.892** / 0.483 0.533∗/ 0.375∗0.442∗/ 0.232∗0.078∗/ 0.060∗0.554 / 0.373 0.465 / 0.231 0.081 / 0.060 0.034 / 0.033 VGGT-Ω\[54\] + VGGT-Diff \[15\] Interpolation 535.7 / 591.9 581.9 / 1038.7

*Plan-then-generate* 0.000 / 0.017 0.576∗/ 0.547∗0.433∗/ 0.344∗0.075∗/ 0.087∗1.518 / 1.079 1.447 / 0.945 0.264 / 0.240 **0.025** / 0.024 NWM \[10\] NoMaD \[47\] 1045.3 / 765.8 1120.6 / 935.4 0.133 / 0.058 0.576∗/ 0.547∗0.433∗/ 0.344∗0.075∗/ 0.087∗0.468 / 0.489 0.360 / 0.307 0.063 / 0.079 0.036 / 0.029 DeepVerse \[14\] NoMaD \[47\] 692.5 / 785.2 617.5 / 1138.9 0.167 / 0.117 0.576∗/ 0.547∗0.433∗/ 0.344∗0.075∗/ 0.087∗0.636 / 0.553 0.490 / 0.360 0.085 / 0.091 0.062 / 0.037 LingBot-World \[50\] NoMaD \[47\] 442.7 / 685.9 559.6 / 738.0 1091.1 / 1044.2 0.083 / 0.050 0.576∗/ 0.547∗0.433∗/ 0.344∗0.075∗/ 0.087∗0.760 / 0.554 0.645 / 0.373 0.071 / 0.094 0.027 / **0.023** EgoWM \[6\] NoMaD \[47\] 582.2 / 625.8

*Joint action-video generation* Aether \[49\] Joint 333.9 / 340.5 262.2 / 414.6 0.592 / 0.375 0.646 / 0.455 0.569 / 0.342 0.102 / 0.090 0.592 / 0.400 0.509 / 0.289 0.091 / 0.078 0.038 / 0.035 WAMderer (**Ours**) **261.2** / **328.0** **209.9** / **387.4** 0.708 / **0.567** **0.278** / **0.353** **0.170** / **0.145** **0.032** / **0.041** **0.331** / **0.355 0.243** / **0.169 0.044** / **0.041** 0.047 / 0.058 Joint

Given the camera position **pos**k, heading ψk, and goal position **pos**g corresponding to latent timestep k, we define:

![Equation 7](assets/wamderer-spatially-grounded-world-action-model-for-coherent-traversals-9075927e/eq-07.png)

## ∆

![Equation 8](assets/wamderer-spatially-grounded-world-action-model-for-coherent-traversals-9075927e/eq-08.png)

## ∆

## u

where **pos**k, **pos**g ∈R2, Rot(−ψk) transforms the displacement into the egocentric coordinate frame, sg \> 0 is a distance scaling factor, and δ \> 0 ensures stability. Since camera-ray tokens represent camera motion and incorporate goal-conditioned information through shared self-attention, we apply goal-relative supervision to their final DiT features. Let Ha kdenote the camera-ray hidden features at latent frame k. As the supervision targets describe each camera viewpoint rather than individual rays, we spatially aggregate these features and apply an auxiliary prediction head gϕ as:

![Equation 9](assets/wamderer-spatially-grounded-world-action-model-for-coherent-traversals-9075927e/eq-09.png)

## u

whereˆdk and ˆuk denote the predicted goal-relative distance and direction, respectively. We supervise these using:

![Equation 10](assets/wamderer-spatially-grounded-world-action-model-for-coherent-traversals-9075927e/eq-10.png)

where Na is the number of predicted camera-ray latent frames and λdir weights the direction loss. Fig. 5 compares the predicted goal-relative distance and direction with their ground-truth ones across generated viewpoints, alongside the corresponding camera trajectory. **Appearance-Robust Goal Conditioning.** Goal images may vary in appearance across weather conditions, potentially encouraging reliance on visual similarity rather than

spatial cues. To reduce this dependence, we randomly replace the goal image with its cross-weather counterpart while preserving the original goal pose and goal-relative supervision. We additionally provide a conditioning mode embedding to indicate whether the goal image has been replaced. This encourages goal-conditioned motion generation to remain robust to appearance variations. Details and analyses are in Appendix C.2 and Appendix E.2.

### 3.4. Depth-Guided Geometric Supervision

Spatially aligned world-action representations enable joint visual–camera modeling, while goal-aware supervision encourages motion toward the destination. However, camera rays describe viewing geometry without determining the scene structure or correspondences across views. We therefore introduce auxiliary depth prediction to encourage scene-aware representations and geometry-guided residual consistency to promote cross-view coherence. **Auxiliary Depth Prediction.** Beyond goal-directed motion, coherent traversal generation also requires visual observations to remain consistent with the underlying scene geometry across viewpoints. Since camera rays describe viewing geometry but not the depths of observed surfaces, we introduce auxiliary depth supervision to encourage scene-aware visual representations. Rather than treating depth as an additional generative modality, we predict disparity maps from intermediate DiT features using copyinitialized transformer blocks followed by a DPT head \[42\]. Following Depth Anything 3 \[35\], we employ a scale-and-shift-invariant depth objective \[41\] as: Ldepth = Lssi + λgradLgrad, where Lssi measures aligned disparity error and Lgrad penalizes spatial gradients of the disparity residual. **Geometry-Guided Residual Consistency Loss.** While auxiliary depth supervision encourages scene-aware representations, it does not directly regularize visual predictions across viewpoints. Inspired by prior work on latent-space

![Figure 7](assets/wamderer-spatially-grounded-world-action-model-for-coherent-traversals-9075927e/figure-06.png)

*Figure 7. **3D lifting on the unseen real-world dataset \[40\].** (a) Comparison of generated frames with ground truth. (b) 3D reconstructions*

![Table 2](assets/wamderer-spatially-grounded-world-action-model-for-coherent-traversals-9075927e/table-01.png)

warping \[9, 56\], we use ground-truth depth and camera poses to establish cross-view correspondences directly in the compressed video latent space, avoiding costly RGB decoding \[3\]. However, directly matching warped latents can penalize even perfect reconstructions, as ground-truth latents may differ due to view-dependent appearances, non-equivariant VAE encoding, and resampling errors. We therefore align reconstruction residuals rather than the latents themselves, using visibility masks to exclude invalid correspondences. This objective incurs no penalty for perfect reconstructions while encouraging prediction errors to remain consistent across viewpoints. Using the flowmatching, we define the visual reconstruction residual at latent timestep k as ek = xv σ,k−σˆvv k−xv 0,k. Given a geometric warping operator Ws→t derived from ground-truth depth and poses, we define the residual consistency loss as:

![Equation 12](assets/wamderer-spatially-grounded-world-action-model-for-coherent-traversals-9075927e/eq-12.png)

where P denotes sampled frame pairs, Mts masks invalid correspondences, ∥·∥1,Mts denotes the masked ℓ1 sum, and sg stops gradients through the warped source residual. Further analyses are in Appendix E.3.

## 4. Experiments

### 4.1. Experimental Setup

**Datasets.** We evaluate on the validation split of synthetic \[19\] traversal dataset and on LookOut \[40\], an unseen real-world egocentric navigation benchmark. Our CARLA \[19\] traversal dataset provides synchronized RGB

*Table 2. **Depth estimation and video-action coherence.** For both methods, we measure coherence between the trajectory recovered from jointly generated actions and the trajectory estimated by DA3 from the generated video. Aether \[49\] in goal-conditioned visual planning mode receives an additional ground-truth intermediate frame for its two-chunk rollout (Appendix B.4).*

Depth Estimation Video–Action Coherence

![Equation 11](assets/wamderer-spatially-grounded-world-action-model-for-coherent-traversals-9075927e/eq-11.png)

AbsRel RotErr↓ TransErr↓ CamMC↓ ATE/Len↓ Method

Aether \[49\] 0.506 / 0.502 0.571 / 0.582 0.739 / 0.816 4.134 / 4.054 0.048 / 0.049 0.119 / 0.118 0.057 / 0.052 WAMderer (**Ours**) **0.175** / **0.190 0.801** / **0.707 0.903** / **0.847 1.864** / **1.862 0.018** / **0.016 0.052** / **0.062 0.022** / **0.023**

frames, depth maps, and ground-truth camera poses across diverse routes and weather conditions. Additional details are provided in Appendix C. **Metric.** We evaluate video quality using FVD \[51\], reporting FVD16 and FVDall over 16-frame clips and fulllength videos, respectively. We assess 3D consistency using MEt3R \[4\]. For goal-directed traversal, we report Goal Success Rate (Goal SR) and evaluate three tra- *Action Faithfulness* compares pre-jectory agreements. dicted trajectories against ground truth, while *Video Motion* *Accuracy* compares trajectories estimated from generated videos using Depth Anything 3 \[35\] against ground truth. *Video-Action Coherence* measures agreement between pre-dicted and video-derived trajectories. All three use absolute translation error (TransErr), normalized trajectory error (ATE/Len), and absolute camera motion consistency (CamMC), with additional absolute rotation error (RotErr) for Video-Action Coherence. Details are in Appendix B. **Video–Action Coherence.** A coherent generation requires predicted camera motion to explain the viewpoint changes depicted in the generated video. However, Action Faithfulness and Video Motion Accuracy evaluate each output against ground truth separately, without directly assessing

*Table 3. **Ablation study.***

Video Quality Goal Action Faithfulness Video–Action Coherence 3D Consistency

FVD16 ↓FVDall ↓ SR↑ RotErr↓ATE/Len↓CAMMC ↓RotErr↓ATE/Len↓CAMMC ↓MEt3R↓PSNR↑LPIPS↓ Variant

(I) Joint FM + Compact Action Token 329.74 384.11 0.467 11.59 0.053 0.432 3.74 0.029 0.108 0.096 15.129 0.495 (II) Joint FM + Spatially Aligned Action Token 289.62 253.62 0.542 10.33 0.038 0.346 2.83 0.026 0.076 0.061 15.744 0.457 **246.31** (III) (II) + Goal Aux. 238.73 0.633 8.73 0.037 0.309 3.55 0.029 0.096 0.067 16.590 0.416 (IV) (III) + Depth Prediction 261.90 225.71 0.667 8.09 0.032 0.279 2.87 0.024 0.075 0.052 16.585 0.416

(IV) + Residual Consistency. (**Ours**) **209.88** **0.708** **7.89** **0.032** **0.278** **1.86** **0.022** **0.052** **0.047** **16.646** **0.401** (V) 261.17

their agreement. Moreover, multiple valid paths may connect the same start and goal, limiting reference-based evaluation. We therefore introduce Video–Action Coherence, inspired by prior action-reconstruction and camera self-consistency evaluations \[2, 29, 79\]. Specifically, we compare generated camera trajectories with motion independently recovered from generated videos using Depth Anything 3 \[35\]. Details are provided in Appendix B.2. **Baseline.** We compare against four categories of methods based on how intermediate camera action is obtained. *Video-only* methods generate intermediate observations without explicit camera trajectories \[30, 53\]. *Pose-* *then-generate* methods first estimate start and goal anchor poses using VGGT-Ω\[54\], interpolate the intermediate trajectory, and provide it to camera-conditioned models \[15, 78\]. *Plan-then-generate* methods obtain trajectories through model-based planning with a external goalconditioned navigation policy \[47\], followed by actionconditioned world model \[6, 10, 14, 50\]. We compare with Aether \[49\], a unified world model for geometric reconstruction, video prediction, and goal-conditioned visual planning. Implementation details are in Appendix B.4.

### 4.2. Results

**Qualitative Results.** Fig. 6 presents qualitative comparisons across diverse traversal scenarios. Video-only methods \[30, 53\] exhibit abrupt scene changes or appearance drift when viewpoint changes reveal previously unseen regions, disrupting visual continuity. Pose-then-generate methods \[15, 54, 78\] interpolate camera trajectories without considering scene traversability, potentially intersecting unseen obstacles. Plan-then-generate methods \[6, 10, 14, 47, 50\] incorporate goal-directed planning, but exhibit structural distortions and scene drift along the planned trajectories. Existing joint world-action models \[49\] struggle with substantial viewpoint changes, often preserving existing structures without progressively revealing unseen regions. This suggests that joint prediction alone does not ensure meaningful spatial progression. In contrast, our method more consistently reveals new regions while preserving recognizable structures across intermediate viewpoints. Fig. 7 illustrates 3D reconstruction on unseen real-world scenes using own generated video, depth, and camera trajectory. Compared with Aether \[49\], our method better preserves

scene structure while achieving closer agreement between predicted and video-derived camera trajectories. **Quantita-** **tive Results.** Tab. 1 compares our framework with videoonly \[30, 53\], pose-then-generate \[15, 54, 78\], plan-then-generate \[10, 14, 47, 50\], and joint world-action modeling \[49\] methods. Our method achieves strong performance across overall metrics on both synthetic and real-world benchmarks. In particular, compared with Aether \[49\], our method improves both Action Faithfulness and Video Motion Accuracy, demonstrating more accurate camera trajectories and visual motion. Although some baselines achieve lower MEt3R scores than even ground-truth videos, they exhibit substantially lower goal success and motion accuracy. This observation aligns with prior findings that favorable consistency scores may accompany limited camera motion \[4\], highlighting the importance of evaluating spatial progression alongside multi-view consistency. Further analysis is in Appendix E. Tab. 2 compares depth estimation and Video-Action Coherence against Aether \[49\]. WAMderer substantially improves depth accuracy and achieves consistently lower errors between predicted and video-derived camera trajectories. These results demonstrate more faithful and coherent goal-directed traversal, highlighting the benefits of our key components. Additional results are in Appendix D.

### 4.3. Ablation Studies

Tab. 3 evaluates the contribution of each component. (I) establishes a joint flow matching baseline with compact 3- DoF action tokens lacking explicit spatial correspondence to visual tokens. (II) introduces spatially aligned cameraray tokens with shared 3D RoPE, improving video quality, action faithfulness, and video–action coherence by facilitating interactions between spatially corresponding action and visual features. Fig. 4 (b) shows that progressively blocking local ray-to-video attention degrades videoaction coherence and goal reaching accuracy, highlighting the importance of spatially corresponding cross-modal interactions. (III) adds goal-aware supervision, improving goal success and action accuracy, but reducing video–action coherence, as it guides camera motion toward the goal without explicitly constraining visual changes. (IV) introduces auxiliary depth prediction to encourage geometryaware visual representations, improving action faithfulness

and video–action coherence. This suggests that geometric supervision complements goal-directed guidance by helping model viewpoint changes associated with camera motion. (V) introduces geometry-guided residual consistency to regularize visual prediction errors across viewpoints, improving video–action coherence while achieving the best goal success and action faithfulness. This suggests that cross-view regularization provides complementary benefits beyond (IV). Additional analyses are in Appendix E.

## 5. Conclusion

We introduced WAMderer, a spatially grounded worldaction framework for imagining goal-directed traversals through unseen environments. By representing camera motion through image-aligned ray tokens, our approach jointly models where to move and what to see within a shared video DiT. Goal-aware supervision encourages movement toward the destination, while auxiliary depth prediction and geometry-guided residual consistency promote coherent visual observations across viewpoints. We also construct a CARLA traversal dataset and introduce a video–action coherence evaluation to assess agreement between generated camera trajectories and viewpoint changes in synthesized videos. Our work emphasizes the importance of spatial and geometric grounding for coherent world-action generation.

## LLM Usage Statement

We used Claude (Anthropic) and ChatGPT (OpenAI) to edit and refine content produced by the authors in the text, the code and implementation, the design, execution, and analysis of the experiments. No LLM or AI tool was used to collect citations or to generate research ideas, hypotheses, claims, or conclusions. All research decisions, technical content, experimental results, and conclusions were reviewed and verified by the authors, who take full responsibility for this submission.

## References

\[1\] Arslan Ali, Junjie Bai, Maciej Bala, Yogesh Balaji, Aaron Blakeman, Tiffany Cai, Jiaxin Cao, Tianshi Cao, Elizabeth Cha, Yu-Wei Chao, et al. World simulation with *arXiv preprint* video foundation models for physical ai. *arXiv:2511.00062*, 2025. 2, 4, 14

\[2\] CtrlWAM Aligned. Ctrlwam: Controllable world action models with aligned intent and foresight. 3, 8

\[3\] Zhaochong An, Orest Kupyn, Th ́eo Uscidda, Andrea Colaco, Karan Ahuja, Serge Belongie, Mar Gonzalez-Franco, and Marta Tintore Gazulla. Vggrpo: Towards world-consistent video generation with 4d latent reward. In *European Con-* *ference on Computer Vision*, pages 305–322. Springer, 2026. 7

\[4\] Mohammad Asim, Christopher Wewer, Thomas Wimmer, Bernt Schiele, and Jan Eric Lenssen. Met3r: Measur-

In *2025* ing multi-view consistency in generated images. *IEEE/CVF Conference on Computer Vision and Pattern* *Recognition (CVPR)*, pages 6034–6044. IEEE, 2025. 7, 8, 17, 26, 36 \[5\] Daichi Azuma, Taiki Miyanishi, Koya Sakamoto, Shuhei Kurita, Yaonan Zhu, Petr Khrapchenkov, Motoaki Kawanabe, Yusuke Iwasawa, and Yutaka Matsuo. Navwam: A navigation world action model for goal-conditioned visual navigation. *arXiv preprint arXiv:2606.13494*, 2026. 1, 2, 3, 4 \[6\] Anurag Bagchi, Zhipeng Bao, Homanga Bharadhwaj, Yu- Xiong Wang, Pavel Tokmakov, and Martial Hebert. Walk through paintings: Egocentric world models from internet priors. In *European Conference on Computer Vision*, pages 472–489. Springer, 2026. 1, 6, 8, 17, 18, 21, 25, 26, 36 \[7\] Sherwin Bahmani, Ivan Skorokhodov, Aliaksandr Siarohin, Willi Menapace, Guocheng Qian, Michael Vasilkovsky, Hsin-Ying Lee, Chaoyang Wang, Jiaxu Zou, Andrea Tagliasacchi, et al. Vd3d: Taming large video diffusion transformers for 3d camera control. In *International Con-* *ference on Learning Representations*, pages 66712–66737, 2025. 3 \[8\] Yunpeng Bai, Shaoheng Fang, Chaohui Yu, Fan Wang, and Qixing Huang. Geovideo: Introducing geometric regularization into video generation model. *Advances in Neural Infor-* *mation Processing Systems*, 38:57602–57622, 2026. 4 \[9\] Yuxiang Bao, Di Qiu, Guoliang Kang, Baochang Zhang, Bo Jin, Kaiye Wang, and Pengfei Yan. Latentwarp: Consistent diffusion latents for zero-shot video-to-video translation. *arXiv preprint arXiv:2311.00353*, 2023. 7

\[10\] Amir Bar, Gaoyue Zhou, Danny Tran, Trevor Darrell, and Yann LeCun. Navigation world models. In *2025 IEEE/CVF* *Conference on Computer Vision and Pattern Recognition* *(CVPR)*, pages 15791–15801. IEEE, 2025. 1, 6, 8, 17, 18, 21, 25, 26, 36

\[11\] Mathilde Caron, Hugo Touvron, Ishan Misra, Herv ́e J ́egou, Julien Mairal, Piotr Bojanowski, and Armand Joulin. Emerging properties in self-supervised vision transformers. In

## 2021 IEEE/CVF international conference on computer vi-

*sion (ICCV)*, pages 9630–9640. IEEE, 2021. 17

\[12\] Hong Chen, Daqi Liu, Zehan Zhang, Haiguang Wang, Tianhao Lu, Longfei Yan, Haiyang Sun, Fangzhen Li, Hongwei Xie, Bing Wang, et al. Pondering the way: Spatialperceiving world action model for embodied navigation. In *European Conference on Computer Vision*, pages 454–472. Springer, 2026. 3, 4

\[13\] Jiacheng Chen, Ziyu Jiang, Mingfu Liang, Bingbing Zhuang, Jong-Chyi Su, Sparsh Garg, Ying Wu, and Manmohan Chandraker. Autoscape: Geometry-consistent long-horizon scene generation. In *2025 IEEE/CVF International Conference on* *Computer Vision (ICCV)*, pages 25700–25711. IEEE, 2025.

\[14\] Junyi Chen, Haoyi Zhu, Xianglong He, Yifan Wang, Jianjun Zhou, Wenzheng Chang, Yang Zhou, Zizun Li, Zhoujie Fu, Jiangmiao Pang, et al. Deepverse: 4d autoregres*arXiv preprint* sive video generation as a world model. *arXiv:2506.01103*, 2025. 6, 8, 17, 18, 21

\[15\] Kangjie Chen, Xiangyu Li, Dongbin Zhang, Chaoda Zheng, Shijia Chen, Jinhao Deng, Hongbin Lin, Choo Sin Wai,

Minqi Wang, Minghao Yang, et al. Vggt-diff: Visual geometry meets diffusion for sparse-view novel view synthesis. *arXiv preprint arXiv:2609.33253*, 2026. 6, 8, 17, 18, 21

\[16\] Yipeng Chen, Zhichao Ye, Zhenzhou Fan, Xinyu Chen, Xiaoyu Zhang, Jialin Liu, Nan Wang, Guofeng Zhang, and Haomin Liu. Postcam: Camera-controllable novel-view video generation with query-shared cross-attention. *arXiv* *preprint arXiv:2511.17185*, 2025. 3

\[17\] Jinhyeok Choi, JoungBin Lee, Jongmin Lee, Minkyeong Jeon, Jiyoung Kim, Kaeun Han, Yoonjin Yoon, and Seungryong Kim. L3g-world: Real-time infinite world gen*arXiv preprint* eration with latent 3d gaussian memory. *arXiv:2610.40614*, 2026. 1, 2

\[18\] Yixiang Dai, Fan Jiang, Chiyu Wang, Mu Xu, and Yonggang Qi. Fantasyworld: Geometry-consistent world modeling via unified video and 3d prediction. In *International Conference* *on Learning Representations*, pages 103603–103622, 2026. 4

\[19\] Alexey Dosovitskiy, German Ros, Felipe Codevilla, Antonio Lopez, and Vladlen Koltun. Carla: An open urban driving simulator. In *Conference on robot learning*, pages 1–16. PMLR, 2017. 3, 6, 7, 15, 20, 23, 28

\[20\] David Eigen, Christian Puhrsch, and Rob Fergus. Depth map prediction from a single image using a multi-scale deep network. *Advances in neural information processing systems*, 27, 2014. 17

\[21\] Stephanie Fu, Mark Hamilton, Laura E Brandt, Axel Feldmann, Zhoutong Zhang, and William Freeman. Featup: A model-agnostic framework for features at any resolution. In *International Conference on Learning Representations*, pages 45324–45350, 2024. 17

\[22\] Ruiqi Gao, Aleksander Holynski, Philipp Henzler, Arthur Brussee, Ricardo Martin-Brualla, Pratul Srinivasan, Jonathan T Barron, and Ben Poole. Cat3d: Create anything *arXiv preprint* in 3d with multi-view diffusion models. *arXiv:2405.10314*, 2024. 3

\[23\] Jun Guo, Qiwei Li, Peiyan Li, Zilong Chen, Nan Sun, Yifei Su, Heyun Wang, Yuan Zhang, Xinghang Li, and Huaping Liu. Unified 4d world action modeling from video priors with asynchronous denoising. *arXiv preprint* *arXiv:2604.26694*, 2026. 3, 4

\[24\] Yanjiang Guo, Yucheng Hu, Jianke Zhang, Yen-Jen Wang, Xiaoyu Chen, Chaochao Lu, and Jianyu Chen. Prediction with action: Visual policy learning via joint denoising process. *Advances in Neural Information Processing Systems*, 37:112386–112410, 2024. 3

\[25\] Yuncheng Guo, Zhanqiu Zhang, Yiwen Guo, and Weijia Li. Gamewam: A world action model for video games. *arXiv* *preprint arXiv:2608.26200*, 2026. 2

\[26\] Hao He, Yinghao Xu, Yuwei Guo, Gordon Wetzstein, Bo Dai, Hongsheng Li, and Ceyuan Yang. Cameractrl: Enabling camera control for text-to-video generation. *arXiv preprint* *arXiv:2404.02101*, 2024. 2, 3

\[27\] JiaKui Hu, Jialun Liu, Liying Yang, Xinliang Zhang, Kaiwen Li, Shuang Zeng, Yuanwei Li, Haibin Huang, Chi Zhang, and Yanye Lu. Geometry-as-context: Modulating explicit 3d in scene-consistent video generation to geometry context.

In *Proceedings of the IEEE/CVF Conference on Computer* *Vision and Pattern Recognition*, pages 4258–4268, 2026. 3

\[28\] Wenbo Hu, Xiangjun Gao, Xiaoyu Li, Sijie Zhao, Xiaodong Cun, Yong Zhang, Long Quan, and Ying Shan. Depthcrafter: Generating consistent long depth sequences for open-world videos. In *2025 IEEE/CVF Conference on Computer Vision* *and Pattern Recognition (CVPR)*, pages 2005–2015. IEEE, 2025. 4

\[29\] Wonbong Jang, Shikun Liu, Soubhik Sanyal, Juan Camilo Perez, Kam Woh Ng, Sanskar Agrawal, Juan-Manuel Perez- Rua, Yiannis Douratsos, and Tao Xiang. Rays as pixels: Learning a joint distribution of video and camera trajectories. In *Forty-third International Conference on Machine Learn-* *ing*, 2026. 3, 4, 8

\[30\] Zeyinzi Jiang, Zhen Han, Chaojie Mao, Jingfeng Zhang, Yulin Pan, and Yu Liu. Vace: All-in-one video creation and editing. In *2025 IEEE/CVF International Conference on* *Computer Vision (ICCV)*, pages 17191–17202. IEEE, 2025. 6, 8, 17, 18

\[31\] Jing Yu Koh, Honglak Lee, Yinfei Yang, Jason Baldridge, and Peter Anderson. Pathdreamer: A world model for indoor navigation. In *2021 IEEE/CVF International Conference on* *Computer Vision (ICCV)*, pages 14718–14728. IEEE, 2021.

\[32\] JoungBin Lee, Jaewoo Jung, Jisang Han, Takuya Narihira, Kazumi Fukuda, Junyoung Seo, Sunghwan Hong, Yuki Mitsufuji, and Seungryong Kim. 3d scene prompting for sceneconsistent camera-controllable video generation. In *Inter-* *national Conference on Learning Representations*, pages 73753–73777, 2026. 3

\[33\] Vincent Leroy, Yohann Cabon, and J ́erˆome Revaud. Grounding image matching in 3d with mast3r. In *European confer-* *ence on computer vision*, pages 71–91. Springer, 2024. 17

\[34\] Chunyang Li, Yuanbo Yang, Jiahao Shao, Hongyu Zhou, Katja Schwarz, and Yiyi Liao. Rerope: Repurposing rope for relative camera control. *arXiv preprint arXiv:2602.08068*,

2026. 4

\[35\] Haotong Lin, Sili Chen, Junhao Liew, Donny Y Chen, Zhenyu Li, Guang Shi, Jiashi Feng, and Bingyi Kang. Depth anything 3: Recovering the visual space from any views. *arXiv preprint arXiv:2511.10647*, 2025. 2, 6, 7, 8, 16, 17

\[36\] Lu Ling, Yichen Sheng, Zhi Tu, Wentian Zhao, Cheng Xin, Kun Wan, Lantao Yu, Qianyu Guo, Zixun Yu, Yawen Lu, et al. Dl3dv-10k: A large-scale scene dataset for deep In *2024 IEEE/CVF Conference* learning-based 3d vision. *on Computer Vision and Pattern Recognition (CVPR)*, pages 22160–22169. IEEE, 2024. 15, 19, 21, 32

\[37\] Hyeongju Mun, In-Hwan Jin, Sohyeong Kim, and Kyeongbo Kong. Livingworld: Interactive 4d world generation with environmental dynamics. In *European Conference on Com-* *puter Vision*, pages 333–352. Springer, 2026. 1

\[38\] Jisu Nam, Yicong Hong, Chun-Hao Paul Huang, Feng Liu, JoungBin Lee, Jiyoung Kim, Siyoon Jin, Yunsung Lee, Jaeyoon Jung, Suhwan Choi, et al. Worldcam: Interactive autoregressive 3d gaming worlds with camera pose as a unifying geometric representation. *arXiv preprint arXiv:2603.16871*, 2026. 2, 3

\[39\] Jisu Nam, Jahyeok Koo, Soowon Son, Jaewoo Jung, Honggyu An, Junhwa Hur, and Seungryong Kim. Trackcraft3r: Repurposing video diffusion transformers for dense 3d tracking. *arXiv preprint arXiv:2605.12587*, 2026. 4

\[40\] Boxiao Pan, Adam W Harley, Francis Engelmann, C Karen Liu, and Leonidas J Guibas. Lookout: Real-world hu- In *2025 IEEE/CVF Inter-* manoid egocentric navigation. *national Conference on Computer Vision (ICCV)*, pages 24977–24988. IEEE, 2025. 3, 6, 7, 15, 19, 20, 21, 23, 25, 30, 31

\[41\] Ren ́e Ranftl, Katrin Lasinger, David Hafner, Konrad Schindler, and Vladlen Koltun. Towards robust monocular depth estimation: Mixing datasets for zero-shot cross-dataset transfer. *IEEE transactions on pattern analysis and machine* *intelligence*, 44(3):1623–1637, 2020. 6

\[42\] Ren ́e Ranftl, Alexey Bochkovskiy, and Vladlen Koltun. Vision transformers for dense prediction. In *Proceedings of* *the IEEE/CVF International Conference on Computer Vision* *(ICCV)*, pages 12179–12188, 2021. 6

\[43\] Xuanchi Ren, Tianchang Shen, Jiahui Huang, Huan Ling, Yifan Lu, Merlin Nimier-David, Thomas M ̈uller, Alexander Keller, Sanja Fidler, and Jun Gao. Gen3c: 3d-informed world-consistent video generation with precise camera control. In *2025 IEEE/CVF Conference on Computer Vision and* *Pattern Recognition (CVPR)*, pages 6121–6132. IEEE, 2025. 2

\[44\] Dhruv Shah, Benjamin Eysenbach, Gregory Kahn, Nicholas Rhinehart, and Sergey Levine. Rapid exploration for open*arXiv preprint* world navigation with latent goal models. *arXiv:2104.05859*, 2021. 19, 22, 32

\[45\] Jiahao Shao, Yuanbo Yang, Hongyu Zhou, Youmin Zhang, Yujun Shen, Vitor Guizilini, Yue Wang, Matteo Poggi, and Yiyi Liao. Learning temporally consistent video depth from video diffusion priors. In *2025 IEEE/CVF Conference on* *Computer Vision and Pattern Recognition (CVPR)*, pages 22841–22852. IEEE, 2025. 4

\[46\] Tianchang Shen, Sherwin Bahmani, Kai He, Sangeetha Grama Srinivasan, Tianshi Cao, Jiawei Ren, Ruilong Li, Zian Wang, Nicholas Sharp, Zan Gojcic, et al. Lyra 2.0: Explorable generative 3d worlds. *arXiv preprint* *arXiv:2604.13036*, 2026. 1

\[47\] Ajay Sridhar, Dhruv Shah, Catherine Glossop, and Sergey Levine. Nomad: Goal masked diffusion policies for navigation and exploration. In *2024 IEEE International Con-* *ference on Robotics and Automation (ICRA)*, pages 63–70. IEEE, 2024. 6, 8, 17, 18, 21, 22

\[48\] Jianlin Su, Murtadha Ahmed, Yu Lu, Shengfeng Pan, Wen Bo, and Yunfeng Liu. Roformer: Enhanced transformer with rotary position embedding. *Neurocomputing*, 568:127063, 2024. 2, 4

\[49\] Aether Team, Haoyi Zhu, Yifan Wang, Jianjun Zhou, Wenzheng Chang, Yang Zhou, Zizun Li, Junyi Chen, Chunhua Shen, Jiangmiao Pang, and Tong He. Aether: Geometricaware unified world modeling, 2025. 1, 2, 4, 6, 7, 8, 17, 18, 21, 22, 23, 33

\[50\] Robbyant Team, Zelin Gao, Qiuyu Wang, Yanhong Zeng, Jiapeng Zhu, Ka Leong Cheng, Yixuan Li, Hanlin Wang,

Yinghao Xu, Shuailei Ma, et al. Advancing open-source world models. *arXiv preprint arXiv:2601.20540*, 2026. 6, 8, 17, 18, 21

\[51\] Thomas Unterthiner, Sjoerd Van Steenkiste, Karol Kurach, Raphael Marinier, Marcin Michalski, and Sylvain Gelly. Towards accurate generative models of video: A new metric & challenges. *arXiv preprint arXiv:1812.01717*, 2018. 7, 16

\[52\] Sagar M Waghmare, Kimberly Wilber, Dave Hawkey, Xuan Yang, Matthew Wilson, Stephanie Debats, Cattalyya Nuengsigkapian, Astuti Sharma, Lars Pandikow, Huisheng Wang, et al. Sanpo: A scene understanding accessibility and human navigation dataset. In *Proceedings of the Win-* *ter Conference on Applications of Computer Vision*, pages 7855–7864, 2025. 3, 19

\[53\] Team Wan, Ang Wang, Baole Ai, Bin Wen, Chaojie Mao, Chen-Wei Xie, Di Chen, Feiwu Yu, Haiming Zhao, Jianxiao Yang, et al. Wan: Open and advanced large-scale video generative models. *arXiv preprint arXiv:2503.20314*, 2025. 6, 8, 14, 15, 17, 18, 35

\[54\] Jianyuan Wang, Minghao Chen, Shangzhan Zhang, Nikita Karaev, Johannes Sch ̈onberger, Patrick Labatut, Piotr Bojanowski, David Novotny, Andrea Vedaldi, and Christian VGGT-ω. *arXiv preprint arXiv:2605.15195*, Rupprecht. 2026. 6, 8, 17, 18, 21, 22

\[55\] Weizhuo Wang, Yanjie Ze, C Karen Liu, and Monroe Kennedy. Learning humanoid navigation from human data. *IEEE Robotics and Automation Letters*, 2026. 19

\[56\] Weijie Wang, Haoyu Zhao, Yifan Yang, Feng Chen, Zeyu Zhang, Yefei He, Zicheng Duan, Donny Y Chen, Yuqing Yang, and Bohan Zhuang. Latent spatial memory for video world models. *arXiv preprint arXiv:2606.09828*, 2026. 7

\[57\] Zhou Wang, Alan C Bovik, Hamid R Sheikh, and Eero P Simoncelli. Image quality assessment: from error visibility to structural similarity. *IEEE transactions on image processing*, 13(4):600–612, 2004. 17

\[58\] Zhouxia Wang, Ziyang Yuan, Xintao Wang, Yaowei Li,

Tianshui Chen, Menghan Xia, Ping Luo, and Ying Shan. Motionctrl: A unified and flexible motion controller for video generation. In *ACM SIGGRAPH 2024 Conference Pa-* *pers*, pages 1–11, 2024. 2, 3

\[59\] Chenfei Wu, Jiahao Li, Jingren Zhou, Junyang Lin, Kaiyuan Gao, Kun Yan, Sheng-ming Yin, Shuai Bai, Xiao Xu, Yilei Chen, et al. Qwen-image technical report. *arXiv preprint* *arXiv:2508.02324*, 2025. 20

\[60\] Haoyu Wu, Diankun Wu, Tianyu He, Junliang Guo, Yang Ye, Yueqi Duan, and Jiang Bian. Geometry forcing: Marrying video diffusion and 3d representation for consistent world modeling. In *International Conference on Learning* *Representations*, pages 119186–119209, 2026. 4

\[61\] Qi Wu, Khiem Vuong, Minsik Jeon, Srinivasa Narasimhan, and Deva Ramanan. Framecrafter: Novel view synthesis as video completion. In *European Conference on Computer Vi-* *sion*, pages 73–91. Springer, 2026. 3

\[62\] Tong Wu, Shuai Yang, Ryan Po, Yinghao Xu, Ziwei Liu, Dahua Lin, and Gordon Wetzstein. Video world models with long-term spatial memory. *Advances in Neural Information* *Processing Systems*, 38:49371–49393, 2026. 2

\[63\] Chendong Xiang, Jiajun Liu, Jintao Zhang, Xiao Yang, Zhengwei Fang, Shizun Wang, Zijun Wang, Yingtian Zou, Hang Su, and Jun Zhu. Geometry-aware rotary position embedding for consistent video world model. *arXiv preprint* *arXiv:2602.07854*, 2026. 4

\[64\] Dejia Xu, Weili Nie, Chao Liu, Sifei Liu, Jan Kautz, Zhangyang Wang, and Arash Vahdat. Camco: Cameracontrollable 3d-consistent image-to-video generation. *arXiv* *preprint arXiv:2406.02509*, 2024. 3

\[65\] Ning Yang, Yan Huang, Kaiwen Peng, Ziheng He, Kai Wang, Cui Miao, Kailin Lyu, Guo Li, Xiaofeng Wang, Zheng Zhu, et al. Wam-nav: Asymmetric latent worldaction modeling for unified visual navigation. *arXiv preprint* *arXiv:2606.04907*, 2026. 1, 2, 3, 4

\[66\] Zhuoyi Yang, Jiayan Teng, Wendi Zheng, Ming Ding, Shiyu Huang, Jiazheng Xu, Yuanming Yang, Wenyi Hong, Xiaohan Zhang, Guanyu Feng, et al. Cogvideox: Text-to-video diffusion models with an expert transformer. In *In-* *ternational Conference on Learning Representations*, pages 83048–83077, 2025. 19

\[67\] Zesong Yang, Weikai Chen, Liyuan Cui, Lutao Jiang, Runze Zhang, Yingda Yin, Xiaoyang Huang, Kai Yan, Keyang Luo, Wangguandong Zheng, et al. Geometry as address: Routing attention to visual memory for longhorizon camera-controlled video generation. *arXiv preprint* *arXiv:2609.34722*, 2026. 3

\[68\] Seonghyeon Ye, Yunhao Ge, Kaiyuan Zheng, Shenyuan Gao, Sihyun Yu, George Kurian, Suneel Indupuru, You Liang Tan, Chuning Zhu, Jiannan Xiang, et al. World *arXiv preprint* action models are zero-shot policies. *arXiv:2602.15922*, 2026. 3

\[69\] Ahmad Yehia, Abduallah Mohamed, Tianyi Wang, Jiseop Byeon, Kun Qian, Junfeng Jiao, and Christian Claudel. Egotraj: Real-world egocentric human trajectory dataset. In *European Conference on Computer Vision*, pages 643–660. Springer, 2026. 3, 19

\[70\] Chandan Yeshwanth, Yueh-Cheng Liu, Matthias Nießner,

and Angela Dai. Scannet++: A high-fidelity dataset of 3d indoor scenes. In *2023 IEEE/CVF International Conference* *on Computer Vision (ICCV)*, pages 12–22. IEEE, 2023. 15

\[71\] Hong-Xing Yu, Haoyi Duan, Junhwa Hur, Kyle Sargent, Michael Rubinstein, William T Freeman, Forrester Cole, Deqing Sun, Noah Snavely, Jiajun Wu, et al. Wonderjourney: Going from anywhere to everywhere. In *2024 IEEE/CVF* *Conference on Computer Vision and Pattern Recognition* *(CVPR)*, pages 6658–6667. IEEE, 2024. 1

\[72\] Hong-Xing Yu, Haoyi Duan, Charles Herrmann, William T Freeman, and Jiajun Wu. Wonderworld: Interactive 3d scene generation from a single image. In *2025 IEEE/CVF Confer-* *ence on Computer Vision and Pattern Recognition (CVPR)*, pages 5916–5926. IEEE, 2025. 1

\[73\] Wangbo Yu, Jinbo Xing, Li Yuan, Wenbo Hu, Xiaoyu Li, Zhipeng Huang, Xiangjun Gao, Tien-Tsin Wong, Ying Shan, and Yonghong Tian. Viewcrafter: Taming video diffusion models for high-fidelity novel view synthesis. *arXiv preprint* *arXiv:2409.02048*, 2024. 3

\[74\] Richard Zhang, Phillip Isola, Alexei A Efros, Eli Shechtman, and Oliver Wang. The unreasonable effectiveness of deep

features as a perceptual metric. In *2018 IEEE/CVF confer-* *ence on computer vision and pattern recognition*, pages 586– 595. IEEE, 2018. 17

\[75\] Yisu Zhang, Chenjie Cao, Tengfei Wang, Xuhui Zuo, Junta Wu, Jianke Zhu, and Chunchao Guo. Worldstereo: Bridging camera-guided video generation and scene re*arXiv preprint* construction via 3d geometric memories. *arXiv:2603.02049*, 2026. 3

\[76\] Guangcong Zheng, Teng Li, Rui Jiang, Yehao Lu, Tao Wu, and Xi Li. Cami2v: Camera-controlled image-to-video diffusion model. *arXiv preprint arXiv:2410.15957*, 2024. 3

\[77\] Changqing Zhou, Yueru Luo, Zeyu Jiang, and Changhao Chen. Uninav: A unified world-action diffusion model for visual navigation. *arXiv preprint arXiv:2608.03244*, 2026. 3

\[78\] Jensen Zhou, Hang Gao, Vikram Voleti, Aaryaman Vasishta, Chun-Han Yao, Mark Boss, Philip Torr, Christian Rupprecht, and Varun Jampani. Stable virtual camera: Generative view In *2025 IEEE/CVF In-* synthesis with diffusion models. *ternational Conference on Computer Vision (ICCV)*, pages 12405–12414. IEEE, 2025. 3, 6, 8, 17, 18, 21

\[79\] Shiyang Zhou, Xionghao Wu, Wenbo Li, Shenghe Zheng, Jiyao Zhang, Songsong Yu, Yijun Yang, Jianhui Liu, Haoze Sun, Senqiao Yang, et al. Evo-wam: Evolving world action models through video-action verification. *arXiv preprint* *arXiv:2609.38057*, 2026. 3, 8

\[80\] Tinghui Zhou, Richard Tucker, John Flynn, Graham Fyffe, and Noah Snavely. Stereo magnification: Learning *arXiv preprint* view synthesis using multiplane images. *arXiv:1805.09817*, 2018. 15

\[81\] Chuning Zhu, Raymond Yu, Siyuan Feng, Benjamin Burchfiel, Paarth Shah, and Abhishek Gupta. Unified world models: Coupling video and action diffusion for pretraining on *arXiv preprint arXiv:2504.02792*, large robotic datasets. 2025. 3

\[82\] Deyi Zhu, Haoyu Fan, Yinan Zhu, Weichen Zhang, Shilin Ma, Xinlei Chen, and Yansong Tang. Uncertainty-aware

world model for aerial image-goal navigation. *arXiv preprint*

*arXiv:2608.05597*, 2026. 1

## Supplementary Material

## Content

## A

**Implementation Details** . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 14

A.1 Model Architecture Details . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 14

A.2 Training Strategy and Objectives . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 14

A.3 Inference Details . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 15

## B

**Evaluation Details**. . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .15

B.1 Experimental Setup . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 15

B.2 Video-Action Coherence Metric . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 16

B.3 Evaluation Metric Details. . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .16

B.4 Baseline Implementation Details . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 17

## C

**Dataset Construction**. . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .19

C.1 Traversal Dataset Collection . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 19

C.2 Goal Appearance Augmentation. . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .19

C.3 Dataset Statistics. . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .20

## D

**Additional Results** . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 20

D.1 Additional Qualitative Comparisons . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 20

D.2 Additional Quantitative Comparisons . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 21

D.3 3D Reconstruction and Trajectory Visualizations. . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .21

D.4 Real-World Generalization . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 21

D.5 Zero-shot Navigation Results . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 22

D.6 Appearance-Robust Results. . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .22

D.7 Camera-Controlled Generation . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 22

## E

**Additional Analyses** . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 23

E.1 Spatially-Aligned Action Representations . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 23

E.2 Goal-Aware Supervision and Appearance Robustness. . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .23

E.3 Geometry-Guided Residual Consistency. . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .24

E.4 Camera-Ray VAE Reconstruction Fidelity . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 25

E.5 Understanding Multi-View Consistency Metrics. . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .25

## F

**Limitations and Future Work**. . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .26

## A. Implementation Details

**A.1. Model Architecture Details**

WAMderer builds on the pretrained Cosmos-Predict2.5-

2B \[1\] video diffusion transformer (DiT), which consists

of 28 transformer blocks with a hidden dimension of 2,048,

16 attention heads, and a spatial patch size of 2 × 2. We use

the frozen Wan2.1 VAE \[53\] to encode RGB observations

into 16-channel latents, with temporal and spatial compres-

sion factors of 4 and 8, respectively. For an input video of

77 frames at 512×512 resolution, producing a latent tensor

of size 16 × 20 × 64 × 64. The first latent frame, which

is a starting anchor Is anc, serves as a clean visual condition, }Nhist−1

while an additional history latent {Ihist and a goal t t=0

anchor Ig anclatent provide contextual observations. The his-

tory latent corresponds to the earliest frame of the 4 frame

history input. We initialize the DiT from pretrained weights

and fine-tune the entire backbone, while keeping the VAE

and text encoder frozen. The text encoder receives a fixed

caption throughout training. To represent camera motion, we construct dense Pl ̈ucker

raymaps from camera poses expressed relative to the first

frame. Each ray is parameterized by its unit direction d

and moment m = o × d, where o denotes the camera ori-

gin in the reference coordinate system. Ray directions are

normalized to unit length, while moments are scaled by a

fixed factor of 8 meters and clipped to \[−1, 1\]. We con-

struct raymaps at 256×256 resolution with correspondingly

adjusted camera intrinsics. The direction and moment com-

ponents are independently encoded as three-channel videos

using the same frozen VAE as RGB observations. Their

normalized latents are then concatenated into a 32-channel

camera-ray representation of size 32 × 20 × 32 × 32. This

allows camera geometry and visual observations to share a

common latent encoding scheme while retaining separate

modality representations. Visual and camera-ray latents are tokenized using sepa-

rate patch embeddings, producing 32×32 visual tokens and

16×16 camera-ray tokens per latent frame. We concatenate

the history, video, goal, and camera-ray tokens into a single

sequence, allowing both modalities to interact through the

shared self-attention layers of the DiT without channel-wise

fusion. To maintain spatial correspondence between modal-

ities at different resolutions, we use shared 3D rotary posi-

tional embeddings (RoPE) with a spatial resolution ratio of

ρ = 2. Following Eq. 3, a camera-ray token at spatial in-

dex j is assigned coordinate 2j + 0.5 in the visual-token

grid, corresponding to the center of its associated 2 × 2

visual-token region. Camera-ray tokens share temporal in-

dices 0, . . . , 19 with the video tokens, while the history and

goal tokens use indices −1 and 21, respectively. After the

final transformer block, camera-ray features are processed

through a separate output projection from 2,048 to 128 di-

mensions and spatially unpatchified to predict 32-channel

camera-ray velocities for flow matching. We introduce two auxiliary branches to encourage goal-

directed and geometry-aware representations. The goal

progress head operates on camera-ray features from the

final transformer block. Features are spatially averaged

at each latent timestep and passed through a two-layer

MLP to predict the goal-relative direction and remaining

distance. The direction is represented by a normalized

two-dimensional vector, while distance is normalized by a

fixed scale of 5 meters. For geometry-aware learning, the

depth branch separates from the backbone after the 18th

transformer block and comprises ten additional transformer

blocks initialized from the corresponding final backbone

blocks. We extract features from the branch input and af-

ter its third, seventh, and tenth blocks, and feed them into

a DPT-based decoder with multi-scale feature fusion. The

decoder predicts a 256 × 256 disparity map at each latent

timestep. These branches provide complementary supervi-

sion for goal-relative spatial progress and scene geometry

during training.

**A.2. Training Strategy and Objectives**

We train our framework using two complementary modes,

camera-conditioned generation and joint world-action gen-

eration, sampled with equal probability. In camera-

conditioned mode, ground-truth camera-ray latents are pro-

vided as clean conditions, allowing the model to generate

visual observations along specified camera trajectories. In

joint prediction mode, both visual and camera-ray latents

are corrupted at the same sampled noise level and jointly de-

noised by the shared transformer. Both modes use the initial

observation, history, and goal image as visual conditions.

To distinguish these configurations, we introduce a learned

mode embedding added to the diffusion timestep embed-

ding. The embedding represents the camera conditioning

mode and whether the goal image has been appearance-

augmented, resulting in four configurations. An additional

null embedding is used with a dropout probability of 0.1. We optimize the visual and camera-ray flow-matching

objectives together with auxiliary supervision for goal-

relative spatial reasoning and geometric consistency. The

overall training objective is defined as

![Equation 13](assets/wamderer-spatially-grounded-world-action-model-for-coherent-traversals-9075927e/eq-13.png)

![Equation 14](assets/wamderer-spatially-grounded-world-action-model-for-coherent-traversals-9075927e/eq-14.png)

where Lv FMand La FMdenote the visual and camera-ray

flow-matching losses, respectively, as defined in Eq. 5.

and the remaining terms correspond to auxiliary objec-

tives. During camera-conditioned training, camera-ray la-

tents serve as conditioning inputs, and La FMis disabled. To encourage goal-directed camera motion, we supervise

the spatial relationship between intermediate viewpoints

and the destination through goal-relative direction and re-

maining distance, as defined in Sec. 3.3 in the main paper.

The targets are derived from ground-truth camera and goal

poses, with direction represented as a unit vector in the ego-

centric frame and distance normalized by sg = 5 meters,

following Eq. 6. For the goal loss Lgoal of Eq. 8, we use

a Smooth L1 loss for distance and a cosine loss for direc-

tion, with the directional weight λdir = 2. The combined

goal objective is weighted by λgoal = 0.05. We exclude the

initial timestep and frames associated with inter-frame dis-

placements exceeding 5 meters to avoid supervision from

discontinuous movements. To reduce reliance on appear-

ance similarity, we additionally augment goal images by

randomly replacing them with cross-weather counterparts

while preserving the original goal pose and goal-relative

targets. The mode embedding indicates whether this re-

placement has been applied, encouraging goal-relative spa-

tial learning despite appearance variations. More details

about goal augmentation is provided in Sec. C.2.

For geometry-aware learning demonstrated in Sec. 3.4 in

the main paper, we first supervise the auxiliary depth branch

using a scale- and shift-invariant L1 loss on predicted dis-

parity maps. We estimate a single affine alignment for

each temporal window rather than aligning frames indepen-

dently, maintaining a common disparity alignment across

the sequence. Following the depth objective in Sec. 3.4, we

additionally apply gradient matching at four spatial scales

with λgrad = 0.5 to encourage the preservation of local ge-

ometric structures and depth boundaries. The overall depth

objective is weighted by λdepth = 0.1. This supervision en-

courages scene-aware visual representations alongside joint

world-action generation.

While depth supervision encourages the model to cap-

ture scene geometry, it does not directly regularize visual

predictions across viewpoints. We therefore employ the

geometry-guided residual consistency objective in Eq. 9,

using correspondences derived from ground-truth depth and

camera poses. Specifically, we construct geometric warps

between sampled frame pairs in the compressed visual la-

tent space and use visibility masks to exclude invalid cor-

respondences. Rather than directly matching warped vi-

sual latents, we compare their reconstruction residuals, as

defined in Sec. 3.4 in the main paper. We stop gradients

through the warped source residual and normalize the loss

by the number of valid correspondences. This formulation

avoids penalizing differences between geometrically corre-

sponding latent appearances, which may arise from view-

dependent effects, non-equivariant VAE encoding, and re-

sampling errors. The residual consistency objective there-

fore complements depth supervision by regularizing cross-

view visual prediction errors. Ground-truth geometry is

used only to construct training correspondences and is not

required as an additional input during joint generation at in-

ference.

**A.3. Inference Details**

At inference, we use the joint prediction mode to generate

intermediate visual observations and camera motion from

sparse history, starting observation, and goal image, with-

out a predefined camera trajectory. We initialize the visual

and camera-ray latents with independent Gaussian noise

and jointly update them using the flow velocities predicted

by the shared DiT. Both modalities follow the same sam-

pling schedule, while the input observations remain fixed

as conditioning information throughout generation. We use

the joint prediction mode embedding and retain the fixed

text conditioning used during training. After sampling, we decode the generated visual latents

into RGB frames using the frozen Wan2.1 VAE \[53\]. For

camera motion, we separate the predicted camera-ray la-

tents into direction and moment components, decode them

with the same VAE, and invert the normalization applied

during encoding. We then recover camera poses from the

resulting Pl ̈ucker raymaps, obtaining a sequence of relative

rotations and translations with respect to the initial camera

frame. This converts the generated spatial ray representa-

tions into explicit camera trajectories for visualization and

evaluation, as illustrated in Fig. 5 (b). The auxiliary depth branch also predicts scene disparity

from the generated representations. Together with the gen-

erated RGB observations and recovered camera trajectory,

the predicted geometry enables reconstruction of the traver-

sal in 3D. Fig. 7 in the main paper visualizes the resulting

reconstructions from different viewpoints, illustrating how

the generated observations and camera motion can be rep-

resented in a common 3D coordinate system.

## B. Evaluation Details

**B.1. Experimental Setup**

**Datasets.** We evaluate our framework on two complemen-

tary benchmarks to assess geometric coherence and gener-

alization to real-world navigation. For controlled evalua-

tion, we use CARLA \[19\], which provides accurate camera

poses and depth annotations across diverse traversal sce-

narios. Our held-out validation set contains 120 sequences

spanning five towns and 11 weather conditions, with 40 se-

quences per difficulty level. Difficulty is determined by the

net heading change, with easy, medium, and hard corre-

sponding to 30◦–50◦, 55◦–75◦, and 80◦–100◦, respectively.

We exclude stationary, excessively oscillatory, and discon-

tinuous trajectories. For real-world evaluation, we use

LookOut \[40\], which provides egocentric walking videos

with natural camera movements and scene dynamics. Un-

like scene-centric multi-view datasets \[36, 70, 80\], Look-

Out captures navigation-oriented traversals in real environ-

ments, where viewpoint changes, occlusions, and mov-

ing objects introduce additional challenges for coherent

world–action generation. Moreover, LookOut is entirely ex-

cluded from training, enabling evaluation of generalization

to unseen real-world environments.

**Evaluation Protocol.** For each evaluation sequence, our

model receives four preceding history frames, a starting ob-

servation, and a goal image. The four history frames are

encoded into a single history latent, while the starting ob-

servation is provided as a clean visual condition. We gen-

erate 77 frames at 512 × 512 resolution and 16 fps, with

the goal image taken from frames t0 + 78. Baselines gen-

erate 79 frames and use the frame at t0 + 78 as the goal,

with model-specific conditioning detailed in Sec. B.4. No

method receives ground-truth intermediate camera poses as

generation inputs.

**B.2. Video-Action Coherence Metric**

We evaluate video-action coherence by comparing the cam-

era trajectory predicted by the model with the trajectory es-

timated by Depth Anything 3 (DA3) \[35\] from the model-

generated RGB frames. This comparison assesses whether

the predicted camera motion agrees with the viewpoint

changes depicted in the generated video, without requiring

the traversal to follow the ground-truth trajectory. We rept, ˆψm

resent each planar camera pose as ˆqm = (ˆxm t, ˆym t), t t) denotes the planar position and ˆψm

where (ˆxm t, ˆym det

notes the heading angle. Here, t denotes the frame index,

and m ∈{act, vid} distinguishes action-derived and video-

derived poses. The corresponding trajectory is defined as , where is the number of evaluated

frames. To obtainˆTact, we recover camera poses from the gener-

ated Pl ̈ucker raymaps and integrate their relative egocentric

motions from the initial camera pose. To obtainˆTvid, we

apply DA3 to the generated RGB frames without providing

the predicted camera trajectory. We convert both trajecto-

ries into planar positions and headings and align them to

account for differences in coordinate frames and the scale

ambiguity of monocular camera estimation. We quantify their agreement using absolute rotation er-

ror (RotErr), translation error (TransErr), camera motion

consistency (CamMC), and absolute trajectory error nor-

malized by path length (ATE/Len). These metrics mea-

sure complementary aspects of rotational and translational

agreement between the two trajectories. Lower values in-

dicate stronger consistency between the predicted camera

motion and the viewpoint changes inferred from the gener-

ated video.

**Validation against Simulator Poses.** Our video–action

coherence metric compares a predicted camera trajectory

with motion recovered from video by DA3. Since the true

camera motion in a generated video is unknown, we vali-

![Equation 15](assets/wamderer-spatially-grounded-world-action-model-for-coherent-traversals-9075927e/eq-15.png)

date this measurement on CARLA videos with known cam-

era poses. For each candidate trajectory, Fig. 8 plots the er-

ror measured against simulator poses on the horizontal axis

and the error measured against DA3 poses recovered from

the same video on the vertical axis. Points on the diagonal

indicate exact agreement between the two measurements.

**Agreement on Predicted Trajectories.** Fig. 8 (a) examines

how closely trajectory errors measured using DA3 agree

with those measured using simulator poses. We evaluate

predictions from nine models and trajectories constructed

using three motion heuristics on the same 120 CARLA win-

dows. For the model predictions, the two measurements

agree across individual windows, with r = 0.99 for RotErr

and r = 0.94 for ATE/Len, and preserve the ordering of the

nine checkpoints by mean error. The heuristics introduce

motion patterns independently of WAMderer by interpolat-

ing between ground-truth endpoints, moving straight along

the initial heading, or maintaining the velocity estimated

from the first four frames. The two measurements also re-

main strongly correlated across these heuristic trajectories,

with r = 0.998 for RotErr and r = 0.972 for ATE/Len.

**Sensitivity to Controlled Trajectory Errors.** Fig. 8 (b)

examines whether the coherence metric detects a growing

mismatch between a camera trajectory and the motion de-

picted in a fixed video. For each synthetic video, we start

from its ground-truth trajectory and progressively vary a

single aspect of motion, such as the amount of turning,

the magnitude of heading or position jitter, or the varia-

tion in speed. Holding the video fixed allows us to isolate

how the measured error responds to each type of mismatch.

Within each perturbation type, DA3-based errors generally

increase with the discrepancies measured against simulator

poses. The zero-perturbation condition provides a reference

for interpreting small errors by showing how much discrep-

ancy pose recovery alone introduces when the trajectory and

video agree exactly. Based on the results in Fig. 8 (a) and (b), we use tra-

jectories recovered by DA3 from generated videos as the

reference for evaluating video–action coherence.

**B.3. Evaluation Metric Details**

**Video Quality.** We evaluate the perceptual quality and tem-

poral realism of generated videos using Fr’echet Video Dis-

tance (FVD) \[51\], reporting FVD16 using 16 frames uni-

formly sampled from each video and FVDall using full-

length sequences. Both metrics measure distributional sim-

ilarity between generated and ground-truth videos, with

lower scores indicating better video quality.

**Goal Success Rate.** We evaluate goal-reaching perfor-

mance using camera trajectories estimated from generated

videos by DA3. The estimated trajectories are aligned to

ground-truth camera poses before evaluating the terminal

position and heading. A traversal is considered success-

![Figure 8](assets/wamderer-spatially-grounded-world-action-model-for-coherent-traversals-9075927e/figure-07.png)

Figure 8. **Validation of DA3 \[35\]-based trajectory error measurements.** Both panels compare trajectory errors measured against

simulator poses (horizontal axis) and DA3 poses recovered from the same video (vertical axis). (a) WAMderer predictions for individual

windows (light circles), checkpoint means (dark circles), and heuristic trajectories (triangles). (b) Controlled trajectory errors. Markers

show means over 120 windows, and bars span the 25th to 75th percentiles. Dashed diagonals indicate exact agreement. Dotted horizontal

lines mark the mean DA3-based error at zero perturbation.

ful if its final positional error, normalized by the ground-

truth path length, is below 0.1 and its heading error is be-

low 10◦. The target pose corresponds to the final evaluated

frame, while the reference path length is computed from 20

uniformly sampled ground-truth poses. We report the pro-

portion of successful traversals as Goal Success Rate (Goal

SR).

**Camera Trajectory Evaluation.** We evaluate camera tra-

jectories from three complementary perspectives. *Action*

*Faithfulness* compares the model-predicted camera trajec-

tory against ground truth, measuring the accuracy of gen-

erated actions. *Video Motion Accuracy* compares the tra-

jectory estimated by Depth Anything 3 \[35\] from gener-

ated RGB frames against ground truth, assessing whether

the generated video depicts the intended camera motion.

*Video-Action Coherence* instead compares these two pre-

dicted trajectories directly, measuring their mutual agree-

ment without requiring either to follow the ground-truth

path, as detailed in Sec. B.2. Across these comparisons,

we use absolute translation error (TransErr), camera mo-

tion consistency (CamMC), and absolute trajectory error

normalized by path length (ATE/Len). TransErr measures

mean positional discrepancy, CamMC measures the aver-

age difference between corresponding camera pose matri-

ces, and ATE/Len normalizes the root-mean-square posi-

tional error by the reference trajectory length. We addition-

ally report absolute rotation error (RotErr) for Video-Action

Coherence to quantify orientation agreement. Lower values

indicate better trajectory agreement.

**3D Consistency.** We evaluate cross-view geometric con-

sistency using MEt3R \[4\], which measures whether gener-

ated observations preserve consistent scene structure across

viewpoints. We compute MEt3R between consecutive gen-

erated frames with a temporal stride of one, yielding 76

frame pairs for each 77-frame sequence. Following the stan-

dard configuration, frames are resized to 256×256, and the

metric uses MASt3R \[33\]-based geometry and DINO \[11\]

features with FeatUp \[21\]. Scores are averaged across

frame pairs and evaluation sequences. We additionally re-

port PSNR, SSIM \[57\], and LPIPS \[74\] as complementary

reference-based measures of visual fidelity along the gen-

erated traversal. Each generated frame is compared with

its temporally corresponding ground-truth observation, and

scores are averaged over frames and sequences. Unlike

MEt3R, these metrics assess correspondence to reference

appearances rather than directly measuring cross-view geo-

metric consistency.

**Depth Estimation.** We evaluate the auxiliary depth pre-

dictions against DA3-estimated depth. To account for scale

and shift ambiguity, we apply a single affine alignment to

the predicted disparity over each temporal window. We

report absolute relative error (AbsRel) \[20\] and threshold

accuracies δ1 and δ1.5, corresponding to depth-ratio thresh-

olds of 1.25 and 1.5, respectively. Lower AbsRel and higher

threshold accuracies indicate better agreement with the ref-

erence depth.

**B.4. Baseline Implementation Details**

**Common Evaluation Protocol.** We evaluate all base-

lines \[6, 10, 14, 15, 30, 49, 50, 53, 54, 78\] on 79-frame

traversal windows at 16 fps, using the first observation and

goal image as the primary conditioning inputs. For meth-

ods requiring additional history, the preceding three obser-

vations are provided only to the NoMaD \[47\] planner. No

baseline is given intermediate ground-truth camera trajec-

tories, actions, or depth maps. We use publicly released

checkpoints and follow their native inference configura-

tions, adapting the conditioning inputs and output lengths

to our benchmark. Models generating 80 or 81 frames are

resampled to 79 frames using nearest-frame indexing, while

models operating at a lower temporal rate are aligned to the

evaluation timeline by holding their generated frames. For

methods requiring non-square inputs, we apply the corre-

sponding crop to the ground-truth frames when computing

image-based metrics.

**Video-Only Generation.** We evaluate three first-and-

last-frame-conditioned video generation models, Wan2.1-

FLF2V \[53\], Wan2.1-VACE \[30\], and Wan2.2-Fun-

InP \[53\]. All three models generate 81 frames at 512 × 512

resolution using 50 denoising steps. For Wan2.1-FLF2V,

we provide the initial and goal observations through the

model’s first- and last-frame conditioning interface, using

classifier-free guidance (CFG) of 5.5 and a flow shift of

16.0. For Wan2.1-VACE, we adopt its frame-extension for-

mulation, placing the initial and goal frames at the two end-

points of a control video while masking the intermediate

frames for generation. We use CFG 5.0, a sigma shift of

5.0, and a VACE conditioning scale of 1.0. For Wan2.2-

Fun-InP, we provide the two observations as the input and

end images, respectively, and use its high-noise and low-

noise diffusion experts with CFG 5.0 and a sigma shift of

5.0. All three methods use the same domain-specific text

prompts and generate RGB videos without predicting cam-

era trajectories. We evaluate VGGT-Ω\[54\] com-

**Pose-then-Generate.**

bined with VGGT-Diff \[15\] and Stable Virtual Camera

(SEVA) \[78\]. Since these generators require target cam-

era trajectories rather than goal images alone, we first esti-

mate the relative poses of the initial and goal observations

using the released VGGT-Ω1B model. We then construct

a trajectory by linearly interpolating camera positions and

applying spherical linear interpolation (SLERP) to camera

rotations. This procedure uses only the estimated endpoint

poses, without accessing intermediate ground-truth trajec-

tories. Both generators internally normalize camera transla-

tions, making video generation independent of the arbitrary

scale of the VGGT-Ωpose estimates. For VGGT-Diff, we use the released trajectory-

generation checkpoint at 832×480 resolution. As the model

expects six source views, we repeat the initial and goal im-

ages three times each and provide 80 interpolated target

poses. We generate all frames jointly using 50 sampling

steps without additional CFG and resample the output to 79

frames. For SEVA, we use the image-to-trajectory-video

mode, providing the two endpoint images and 79 interpo-

lated target poses at 832 × 512 resolution. We follow its

two-pass generation procedure, first producing intermedi-

ate anchor views and then filling the remaining frames, us-

ing 50 sampling steps per forward pass and CFG scales of

3.0 and 2.0, respectively.

**Plan-then-Generate.** We evaluate four action- or camera-

conditioned generators using a shared goal-conditioned tra-

jectory predicted by NoMaD \[47\]. Since these generators

do not directly accept a goal image, NoMaD provides the

intermediate motion plan, which is subsequently converted

into each generator’s action representation. Specifically,

NoMaD receives four consecutive observation frames and

the goal image, resized to 96 × 96, and predicts eight two-

dimensional waypoints. We draw eight candidate trajecto-

ries and select the first sample. The predicted relative dis-

placements are accumulated into a waypoint path, which is

resampled at approximately constant speed. Camera head-

ings are obtained from the path tangent. The resulting tra-

jectory is shared across all four generators, ensuring that

their motion conditioning originates from the same goal-

conditioned plan. For NWM \[10\], we use the Ego4D-trained CDiT-XL

checkpoint with EMA weights. The planned trajectory is

converted into 20 relative 3-DoF actions comprising for-

ward displacement, lateral displacement, and yaw change.

Starting from four repeated copies of the initial observa-

tion, NWM generates frames autoregressively at 224 × 224

resolution. For DeepVerse \[14\], we discretize the same tra-

jectory into ten action tokens, each encoding translation

direction and steering over an eight-frame interval. We

use its discrete-action inference mode at 512 × 384 reso-

lution with five sampling steps and retain the first 79 frames

of the generated sequence. For EgoWM \[6\], we convert

the planned trajectory into 20 relative 3-DoF actions and

generate frames autoregressively using three eight-frame

chunks. We use the released SVD-xt navigation checkpoint

at 512×512 resolution with 25 sampling steps and CFG 2.0.

The 21 native frames produced by NWM and EgoWM are

aligned to the 79-frame evaluation window using nearest-

frame holding. For LingBot-World \[50\], we use the camera-conditioned

base model and convert the NoMaD trajectory into 81 cam-

era poses with corresponding intrinsics. We generate the

entire sequence in a single pass at 832 × 480 resolution,

guidance scale 5.0, and shift 3.0, followed by resampling

to 79 frames. Unlike NWM, DeepVerse, and EgoWM,

which receive discrete or low-dimensional motion actions,

LingBot-World is conditioned on an explicit camera trajec-

tory. For all four plan-then-generate baselines, the reported

action trajectory is the shared NoMaD-derived plan rather

than a trajectory recovered from the generated video. Con-

sequently, their action-faithfulness metrics are effectively

identical, differing only through each model’s resampling of

the shared plan onto its own frame grid, while their video-

motion accuracy and video-action coherence differ.

**Joint World-Action Generation.** We compare against

Aether \[49\] in its goal-conditioned planning mode, which

jointly predicts RGB frames, disparity, and camera ray

maps. We use the released CogVideoX-5B \[66\]-based

model at its native 480 × 720 resolution, with 50 sampling

steps, guidance scale 3.0, and dynamic CFG. Since Aether

generates 41 frames per inference call, we use two consec-

utive chunks spanning frames 1-41 and 41-79 of the evalu-

ation window. The first chunk is conditioned on the initial

observation and the ground-truth boundary frame as an in-

termediate sub-goal. The second chunk uses the final gen-

erated frame of the first chunk and the original goal image.

This intermediate sub-goal is required by Aether’s fixed

output length and constitutes an exception to the common

two-endpoint conditioning protocol. We resample each

chunk to its corresponding temporal span using nearest-

frame indexing and remove the duplicated boundary frame

to obtain 79 frames. For each chunk, we recover the action

trajectory from the camera raymaps that Aether jointly gen-

erates with the RGB frames in goal-conditioned visual plan-

ning mode. We align the two chunk trajectories and com-

bine them into a single trajectory for evaluation. To measure

video–action coherence, we compare this trajectory with

camera motion independently estimated by DA3 from the

generated RGB sequence. For depth evaluation, we use the

disparity that Aether generates jointly with the RGB frames

in goal-conditioned visual planning mode, so that its pre-

dicted geometry and camera trajectory come from the same

forward pass.

## C. Dataset Construction

**C.1. Traversal Dataset Collection**

**Synthetic Data Construction.** Learning geometrically co-

herent world–action generation requires accurately aligned

RGB observations, depth maps, and camera poses, as errors

in geometric annotations can introduce noise into the cross-

view correspondences used for spatial grounding. Although

existing real-world egocentric datasets capture diverse nat-

ural movements, they present several challenges for this

purpose. Some contain substantial head movements that

are difficult to disentangle from body locomotion \[40, 69\],

while others rely on estimated depth \[52, 69\] or SLAM-

based camera poses \[55\], potentially introducing uncer-

tainty into geometric supervision. Moreover, exploration-

oriented recordings may include irregular movements that

do not consistently reflect goal-directed traversal \[44\].

These limitations make it challenging to obtain both reli-

able geometric correspondences and controlled traversal be-

haviors within a unified dataset. We therefore construct a

CARLA-based dataset that provides precise geometric an-

notations while allowing explicit control over goal-directed

camera motion. We simulate pedestrian agents navigating toward image-

specified goals across five towns and twelve weather condi-

tions, as illustrated in Fig. 9 (a). To retain natural egocen-

tric motion while ensuring accurate supervision, we model

head and body movements separately, incorporating pur-

poseful gaze behaviors such as looking both ways at cross-

ings. We also emphasize turning trajectories to capture sub-

stantial viewpoint changes and newly visible scene regions.

Each sequence provides synchronized RGB, metric depth,

camera and body poses, and goal-relative annotations. This

allows us to retain diverse camera movements while main-

taining accurate visual and geometric correspondences for

spatial grounding. The resulting dataset comprises approximately 17.1K

trajectories and 4.78M frames across three complementary

subsets. *Goal navigation* provides goal-directed traversals

with diverse turning behaviors. To expose the model to

appearance variations without changing the underlying ge-

ometry, *appearance variation* renders identical trajectories

under different weather conditions while preserving cam-

era motion. We further augment goal images using pose-

matched cross-weather observations and appearance-edited

variants, as illustrated in Fig. 9 (b), to encourage goal-

directed predictions that are robust to appearance changes.

Further details are provided in Appendix C.2. Finally,

*multi-route* provides different valid trajectories between the

same start–goal pair, as shown in Fig. 9 (c), allowing the

model to learn multiple plausible ways of reaching a given

goal. These subsets provide controlled variations in camera

motion and visual appearance while preserving the geomet-

ric supervision required for coherent world–action genera-

tion.

**Real-World Training Data.** While synthetic data provides

accurate geometric supervision, relying exclusively on sim-

ulated environments may limit generalization to real-world

appearances and scene structures. We therefore supplement

training with selected real-world sequences from DL3DV-

10K \[36\] to reduce dependence on synthetic visual distri-

butions. Since many DL3DV sequences involve orbit-like

camera movements intended for multi-view scene capture,

which differ from progressive goal-directed traversal, we

filter for sequences exhibiting traversal-like motion. This

allows us to incorporate real-world visual diversity while

retaining CARLA as the primary source of controlled geo-

metric supervision.

**C.2. Goal Appearance Augmentation**

The same spatial goal may appear substantially different

across observations captured under varying illumination,

weather, or seasonal conditions. Such appearance variations

can make goal-directed traversal challenging when the start-

ing observation and goal image are captured under different

environmental conditions. To encourage the model to rea-

son about their spatial relationship rather than relying pri-

marily on appearance similarity, we augment goal images

while preserving the corresponding goal poses. We employ

two complementary strategies based on cross-weather ren-

dering and generative image editing.

**Cross-Weather** **Goal** **Augmentation.** We render

CARLA \[19\] traversals under ten weather presets,

combining five weather conditions with noon and sunset

settings. To obtain different appearances of the same traver-

sal, we use weather-independent random seeds for route

generation and synchronize simulator randomness across

weather conditions. For each start-goal pair, we render four

routes under a reference weather condition and additionally

render one route under two alternative conditions. We

retain cross-weather variants only when their camera poses

and frame indices match exactly, ensuring that the same

goal location is observed under different appearances. We

further filter variants based on appearance differences and

image brightness, obtaining 587 sequences with one or two

valid cross-weather counterparts.

**Editing-based Goal Augmentation.** To introduce appear-

ance variations beyond predefined simulator conditions, we

employ Qwen-Image-Edit-2509 \[59\] with a four-step Light-

ning LoRA for prompt-guided goal image editing. We de-

sign five transformations covering different times of day

(golden hour and dawn), photorealistic rendering, and sea-

sonal changes (spring and autumn). We select time-of-day

and seasonal variations because they can substantially alter

the appearance of the same location while largely preserv-

ing its spatial layout. Specifically, time-of-day changes af-

fect scene-wide illumination and shadows, while seasonal

changes modify the color and density of vegetation. Photo-

realistic rendering further diversifies surface appearance be-

yond simulator-specific visual characteristics. Rather than

requesting unrestricted scene transformation, we explicitly

instruct the model to preserve the original viewpoint, road

layout, and existing static objects while modifying their ap-

pearance. This is important because unconstrained editing

may introduce new objects or alter traversable regions, in-

validating the original goal pose and spatial supervision.

For seasonal changes, we additionally restrict modifications

to the foliage of existing vegetation to prevent changes in

scene structure. We filter edited images using segmentation-

guided geometric checks, appearance diversity, and visi-

bility criteria, retaining 17,973 goal variants across 2,363

sequences. The complete editing prompts and geometry-

preserving constraints are provided in Tab. 4.

**Training Augmentation.** During training, we randomly

replace goal images with their corresponding appearance

variants while preserving the original goal poses and goal-

relative supervision. A conditioning-mode embedding in-

dicates whether the goal appearance has been modified.

By associating different visual appearances with the same

spatial target, these augmentations encourage goal-directed

motion generation to remain robust to appearance varia-

tions.

**C.3. Dataset Statistics**

Fig. 10 provides a detailed analysis of our dataset, exam-

ining scene diversity, goal configurations, and camera mo-

tion characteristics. Fig. 10 (a) illustrates the coverage of

different towns, weather conditions, and times of day, with

Town05 held out from training to evaluate generalization

to unseen environments. Fig. 10 (b) shows that goal loca-

tions span diverse directions and distances, including tar-

gets outside the initial field of view. Such cases require the

model to infer intermediate camera movements rather than

simply moving toward a visible target. Fig. 10 (c) further

highlights the diversity of traversal patterns, with the evalu-

ation benchmark emphasizing turns that expose previously

unseen scene regions. Finally, Fig. 10 (d) compares ego-

centric motion characteristics across synthetic training, syn-

thetic evaluation, and real-world sequences. While traversal

distances are comparable, the synthetic sequences exhibit

smaller deviations between head orientation and walking

direction, reflecting our controlled motion design. These

statistics illustrate how our dataset combines diverse goal-

directed traversals and challenging viewpoint changes with

controlled camera motion, enabling reliable geometric su-

pervision for world–action generation.

## D. Additional Results

**D.1. Additional Qualitative Comparisons**

To complement the quantitative results in the main paper,

we provide additional qualitative comparisons across syn-

thetic and unseen real-world environments. Fig. 11 presents

generated traversals in diverse CARLA scenes, including

forward movements and turns that reveal previously unseen

regions. Across different environments and weather condi-

tions, WAMderer follows the overall viewpoint progression

of the ground-truth sequences while preserving recogniz-

able scene structures. These examples illustrate its ability

to generate plausible intermediate observations under sub-

stantial changes in camera viewpoint.

We further examine whether these capabilities extend to

unseen real-world environments using LookOut \[40\]. As

shown in Fig. 12, the generated traversals capture the over-

all spatial progression across outdoor scenes with varying

illumination and scene layouts. Despite differences in lo-

cal appearance from the ground truth, WAMderer maintains

recognizable environmental structures and produces plausi-

ble viewpoint transitions. These additional examples pro-

vide qualitative evidence of traversal generation beyond the

controlled synthetic environments used for geometric super-

vision.

Table 4. **Editing prompts for goal appearance augmentation.** Each prompt consists of a variant-specific instruction followed by a shared

geometry-preserving suffix. Golden hour, dawn, and photoreal use the standard suffix, while spring and autumn use the seasonal suffix.

All prompts are reproduced verbatim from our implementation.

## Variant

## Editing Prompt

Golden hour Relight this scene as golden hour: a low warm sun raking in from one side, long soft shadows cast by the objects already present, amber highlights on every surface facing the sun, a warm hazy sky near the horizon.

Dawn Relight this scene as the blue hour just before sunrise: a deep even blue sky with no sun disc anywhere, everything lit by soft cold skylight, the street lamps already present still switched on with warm pools beneath them, weak diffuse shadows, visible low-light sensor noise.

Photoreal Re-render this exact scene with photorealistic materials and lighting: asphalt, concrete, paint and glass that read as real surfaces rather than clean flat shading, natural sky and sunlight, soft bounced light and proper contact shadows where surfaces meet, and the faint grain and shallow depth of field of a real camera. Keep every surface in the condition it is already in: do not crack, stain, age or repaint anything, and do not repaint any kerb or road marking.

Spring Reskin this scene as early spring: the trees and shrubs already present in fresh pale-green new leaf with some blossom, the grass bright and new, soft bright overcast light, a cool clean atmosphere.

Autumn Reskin this scene as late autumn: the leaves on the trees and shrubs already present turned orange, red and yellow and thinning out, with a thin scatter of fallen leaves lying flat on the grass and in the gutters, low warm light and a pale washed-out sky.

*Shared prompt suffixes*

Standard Keep the scene itself unchanged: the same camera viewpoint, the same road and pavement layout, and the same buildings, walls, fences, poles, street lamps, signs, road markings and vegetation, all exactly where they already are. Do not add, remove or move any of them, and do not place anything new on the road or the pavement. Change only surface appearance, materials, lighting and weather.

Seasonal Keep the scene itself unchanged: the same camera viewpoint, the same road and pavement layout, and the same buildings, walls, fences, poles, street lamps, signs and road markings, all exactly where they already are. Every tree, shrub and hedge that is already there also stays exactly where it is, at the same size and the same number: do not plant new ones and do not remove any. Only the colour and the density of their leaves may change with the season. Add no new object anywhere in the frame, and put nothing new on the road or the pavement.

**D.2. Additional Quantitative Comparisons**

**Additional Trajectory and Goal Accuracy.** To comple-

ment the normalized trajectory errors reported in the main

paper, Tab. 5 evaluates absolute camera motion and goal-

reaching accuracy. WAMderer achieves the lowest Ac-

tion ATE and Video ATE across both synthetic and unseen

real-world benchmarks, demonstrating improved agreement

with ground-truth motion in both predicted trajectories and

generated observations. For goal-position accuracy, *pose-*

*then-generate* methods \[15, 54, 78\] benefit from predefined

trajectories connecting estimated start and goal poses, while

*plan-then-generate* approaches \[6, 10, 14, 47, 50\] rely on

externally planned paths. In contrast, WAMderer must in-

fer the intermediate camera trajectory directly from sparse

observations and the goal image. Despite this distinction,

WAMderer achieves the second-lowest goal-position error

on synthetic data and remains competitive on real-world

scenes, outperforming Aether \[49\] on both benchmarks.

These results suggest that WAMderer can generate goal-

directed motion without relying on predefined trajectories

while maintaining strong agreement between the generated

observations and ground-truth camera motion.

**D.3. 3D Reconstruction and Trajectory Visualiza-** **tions**

While Fig. 7 in the main paper demonstrates 3D lifting on

unseen real-world scenes, we provide additional examples

in Fig. 13 to further examine the geometric coherence of

WAMderer across diverse environments and camera move-

ments. Beyond generating visually plausible observations,

coherent traversal generation requires the predicted depth

and camera motion to jointly explain the scene geometry de-

picted in the video. As shown, lifting our generated obser-

vations into 3D using the predicted depth and camera trajec-

tories produces recognizable scene structures across differ-

ent viewpoints. Moreover, the bird’s-eye views reveal close

agreement between the predicted camera trajectories and

motion independently recovered from the generated videos

using DA3. These additional examples further support the

ability of WAMderer to generate mutually coherent visual

observations, depth, and camera motion across diverse real-

world traversals.

**D.4. Real-World Generalization**

While we demonstrate real-world generalization on the

LookOut benchmark \[40\] in the main paper, we further eval-

uate WAMderer on DL3DV-10K \[36\] to examine its ap-

Table 5. **Additional trajectory and goal-reaching evaluation.**

Action ATE and Video ATE measure Action Faithfulness and

Video Motion Accuracy, respectively, by comparing the action tra-

jectory and the trajectory recovered by DA3 from the generated

video against the ground-truth trajectory. Results before and after

the slash correspond to synthetic and unseen real-world bench- ∗denotes Action ATE computed from a

marks, respectively.

shared input trajectory. The two pose-then-generate methods use

the same trajectory interpolated between VGGT-Ω\[54\] endpoint

poses, and the four plan-then-generate methods use the same No-

MaD \[47\] plan. Action ATE is therefore identical within each

group.

Action ATE↓ Video ATE↓ Video Goal Pos.↓

Method

*Video only*

Wan2.1-FLF2V-14B – 0.679 / 0.328 0.255 / 0.183

Wan2.1-VACE-14B – 0.651 / 0.351 0.460 / 0.247

Wan2.2-Fun-A14B-InP – 0.459 / 0.289 0.235 / 0.187

*Pose-then-generate* 0.491∗/ 0.258∗

VGGT-Ω+ SEVA 0.505 / 0.252 0.105 / 0.122 0.491∗/ 0.258∗

VGGT-Ω+ VGGT-Diff **0.061 / 0.121** 0.513 / 0.256

*Plan-then-generate* 0.472∗/ 0.372∗

NWM 1.641 / 1.062 0.601 / 0.554 0.472∗/ 0.372∗

DeepVerse 0.395 / 0.336 0.389 / 0.234 0.472∗/ 0.372∗

LingBot-World 0.542 / 0.389 0.306 / 0.252 0.472∗/ 0.372∗

EgoWM 0.703 / 0.407 0.404 / 0.279

*Joint world-action generation*

Aether 0.638 / 0.383 0.570 / 0.328 0.148 / 0.155

**WAMderer** (**Ours**) **0.199 / 0.168** **0.280 / 0.191** 0.094 / 0.127

plicability to a broader range of real-world environments.

Unlike our goal-directed traversal setting, DL3DV primar-

ily contains multi-view scene captures with broad view-

point coverage, often involving camera movements around

a scene rather than progressive traversal toward a desti-

nation. Since these motion patterns do not directly align

with our task, we select sequences exhibiting traversal-like

camera motion for additional qualitative evaluation. Using

real-world observations from these sequences as sparse vi-

sual anchors, we examine whether WAMderer can generate

plausible intermediate views in unseen environments. As

shown in Fig. 14, WAMderer generates progressive view-

point changes while preserving recognizable scene struc-

tures across diverse environments, including walkways, ar-

chitectural structures, and courtyards. These results provide

further qualitative evidence of generalization across real-

world scenes beyond those evaluated in the main paper.

**D.5. Zero-shot Navigation Results**

Visual navigation is a natural downstream application of

goal-conditioned traversal generation, as reaching a target

requires reasoning about both the camera motion and the

visual observations encountered along the way. To explore

this connection, we conduct zero-shot inference on the real-

world RECON navigation dataset \[44\], without any dataset-

specific training or fine-tuning. RECON contains robot tra-

jectories collected through open-world exploration, often

involving irregular movements that do not consistently cor-

respond to progressive, goal-directed traversals. We there-

fore use selected navigation sequences for additional qual-

itative evaluation rather than incorporating the dataset into

our training or primary benchmark. As shown in Fig. 15,

WAMderer generates plausible intermediate observations

that broadly follow the visual progression of the reference

sequences while preserving recognizable scene structures

across diverse outdoor environments. Although this evalua-

tion does not measure closed-loop navigation performance,

it provides preliminary evidence that WAMderer can gen-

eralize to unseen robot navigation scenarios and potentially

support goal-conditioned visual foresight.

**D.6. Appearance-Robust Results**

**Evaluation Setup.** To evaluate robustness to goal appear-

ance variations, we replace the original goal image with an

appearance-modified counterpart while preserving its spa-

tial location and camera pose. Following the augmentation

strategies described in Appendix C.2, these variants intro-

duce changes in weather, illumination, or visual appearance

without altering the underlying goal geometry. By keeping

the starting observations and target location fixed, we exam-

ine whether the model can maintain goal-directed traversal

generation despite differences in goal appearance.

**Qualitative Analysis.** Since the goal is specified by an im-

age, appearance variations may introduce misleading visual

cues even when the target location remains unchanged. We

therefore examine whether WAMderer maintains consistent

spatial progression when conditioned on different appear-

ances of the same goal. As shown in Fig. 16, the gener-

ated traversals exhibit similar viewpoint changes under both

original and appearance-modified goals, despite substantial

differences in their visual appearance. These observations

suggest that WAMderer can preserve goal-directed spatial

progression under appearance variations, rather than rely-

ing primarily on visual similarity to the goal image.

**D.7. Camera-Controlled Generation**

**Quantitative Comparison.** To further examine the ver-

satility of our framework, we compare WAMderer with

Aether \[49\], an existing joint world–action model that also

supports camera-controlled generation. By conditioning

both models on identical ground-truth camera trajectories,

we remove differences in predicted camera motion and eval-

uate how effectively each model generates visual obser-

vations consistent with the prescribed viewpoints. Since

camera trajectories are provided rather than predicted, *Ac-*

*tion Faithfulness* is not evaluated. Moreover, *Video–Action*

*Coherence* becomes equivalent to *Video Motion Accuracy*

when the conditioning trajectory matches ground truth, so

we report only the latter. As shown in Tab. 6, WAMderer

achieves better video quality, goal success, and depth es-

timation across synthetic and unseen real-world bench-

Table 6. **Camera-controlled generation.** Results before and after the slash (/) correspond to the CARLA \[19\] validation benchmark

(synthetic) and the unseen real-world benchmark \[40\], respectively. We compare Aether \[49\] and WAMderer under ground-truth camera

trajectory conditioning to evaluate their ability to generate visual observations consistent with prescribed camera motion. Since the condi-

tioning trajectory matches the ground truth, Video Motion Accuracy and Video–Action Coherence are equivalent under the same evaluation

protocol, so only the former is reported.

Video Quality Goal Video Motion Accuracy Depth Estimation 3D Consistency

![Equation 16](assets/wamderer-spatially-grounded-world-action-model-for-coherent-traversals-9075927e/eq-16.png)

FVD16 ↓ FVDall ↓ SR↑ RotErr↓ ATE/Len↓ CAMMC↓ AbsRel MEt3R↓ PSNR↑ LPIPS↓

Method

0.054 / **0.059**

Aether 325.87 / 432.38 570.86 / 693.74 0.647 / 0.450 3.361 / 3.929 0.037 / 0.041 0.099 / 0.116 0.556 / 0.651 0.647 / 0.623 0.774 / 0.770 13.846 / 12.614 0.495 / 0.555

**WAMderer (Ours)** **172.17** / **291.69** **157.66** / **334.84** **0.867** / **0.783** **2.262** / **3.811** **0.032** / **0.034** **0.059** / **0.097** **0.159** / **0.182** **0.820** / **0.711** **0.911** / **0.858** **0.052** / 0.064 **18.913** / **13.904** **0.257** / **0.499**

marks. It also achieves generally lower Video Motion Accu-

racy errors, indicating that its generated observations more

faithfully reflect the prescribed camera movements. Fur-

thermore, WAMderer improves PSNR and LPIPS while

achieving comparable MEt3R scores. Importantly, these

results demonstrate that WAMderer supports both joint

world–action generation and camera-controlled video gen-

eration within a single framework. By switching between

jointly predicting camera-ray latents and conditioning on

predefined ones, the same model accommodates both gen-

eration modes while maintaining strong performance under

explicit camera control.

**Qualitative Comparison.** Fig. 17 further examines how

both models visually realize the same ground-truth camera

trajectories. Although accurate camera motion is provided

to both models, Aether exhibits noticeable scene distortions

and appearance drift across intermediate viewpoints, partic-

ularly in the narrow street and arcade scenes. In contrast,

WAMderer better preserves recognizable scene structures

and their appearance throughout the prescribed traversal.

These observations illustrate the ability of WAMderer to

generate visually coherent observations under explicit cam-

era control, complementing its joint world–action genera-

tion capability.

## E. Additional Analyses

**E.1. Spatially-Aligned Action Representations**

**Implementation Details.** To complement the ablation

study in the main paper, we investigate four world–action

representations under identical training objectives to ex-

amine the effects of spatial representation, modality fu-

sion, and positional encoding. (I) uses compact 3-DoF ac-

tion tokens as a baseline without dense spatial correspon-

dence between visual and action representations. (II) adopts

channel-wise fusion, a widely used strategy for incorpo-

rating camera information into camera-controllable video

models and joint world models such as Aether \[49\]. Specif-

ically, it concatenates RGB and camera-ray features along

the channel dimension with single-grid 3D RoPE to exam-

ine whether directly coupling spatially corresponding fea-

tures facilitates coherent joint generation. (III) instead rep-

resents RGB and camera rays as separate tokens with inde-

pendent 3D RoPE to investigate the benefits of preserving

modality-specific representations over direct feature fusion.

Finally, (IV) retains separate modality tokens but adopts

shared 3D RoPE to examine whether a common spatial po-

sitional encoding can improve their coordination without

sacrificing visual generation quality.

**Quantitative Analysis.** As shown in Tab. 7, replacing

compact 3-DoF action tokens (I) with channel-wise RGB-

ray fusion (II) degrades video quality, action faithfulness,

and video-action coherence. Although dense raymaps pro-

vide spatially aligned geometric information, directly mix-

ing RGB and ray features may interfere with learning their

distinct visual and geometric representations. Separating

RGB and ray tokens (III) alleviates this potential inter-

ference, substantially improving visual quality, with lower

FVD and LPIPS and higher PSNR. It also improves goal-

directed motion generation, as reflected by higher goal suc-

cess and more accurate camera trajectories and visual mo-

tion compared with (II). However, despite these improve-

ments, video-action coherence remains worse than the com-

pact action baseline (I). This suggests that learning more ac-

curate visual and geometric representations separately does

not necessarily ensure their agreement, particularly when

their positional encodings lack a shared spatial reference.

Shared 3D RoPE (IV) addresses this limitation by assigning

consistent spatial coordinates to RGB and ray tokens while

preserving their modality-specific representations. This fa-

cilitates interactions between corresponding visual and geo-

metric features, improving both individual prediction accu-

racy and video–action coherence. Compared with indepen-

dent 3D RoPE (III), it reduces coherence RotErr by 36.2%

and CAMMC by 38.7% at identical computational cost.

Moreover, (IV) outperforms the compact action baseline (I)

across all reported quality and accuracy metrics, with com-

putational cost increasing from 201.4 to 279.6 TFLOPs.

These findings suggest that both modality separation and

shared spatial encoding are important for coherent world–

action generation.

**E.2. Goal-Aware Supervision and Appearance Ro-** **bustness**

**Effect of Goal-Aware Supervision.** Our goal-aware su-

pervision predicts the relative direction and remaining dis-

Table 7. **Effect of world–action representations and spatial alignment.** We compare compact action tokens, channel-wise fusion,

separate modality tokens, and shared 3D RoPE under identical training objectives to evaluate the effects of action representation, token

![Table 8](assets/wamderer-spatially-grounded-world-action-model-for-coherent-traversals-9075927e/table-02.png)

Table 8. **Effect of goal-aware supervision.** We compare goal-relative direction and distance supervision, individually and jointly, under

identical training settings to evaluate their contributions to goal-directed motion and video–action coherence.

Video Quality Goal Action Faithfulness Video Motion Accuracy Video–Action Coherence 3D Consistency

FVD16 ↓ FVDall ↓ SR↑ RotErr↓ ATE/Len↓ CAMMC↓ RotErr↓ ATE/Len↓ CAMMC↓ RotErr↓ ATE/Len↓ CAMMC↓ MEt3R↓ PSNR↑ LPIPS↓

Variant Direction Distance

![Equation 17](assets/wamderer-spatially-grounded-world-action-model-for-coherent-traversals-9075927e/eq-17.png)

**0.049** **2.83** **0.026** **0.076** **0.061** (I) Without Goal Aux. 289.62 253.62 0.542 10.33 0.038 0.346 9.07 0.368 15.744 0.457 Direction Only 302.49 271.96 0.575 10.65 0.042 0.364 9.10 0.054 0.386 3.42 0.028 0.091 0.069 15.491 0.454

(II)

(III) Distance Only 329.57 241.06 0.442 10.22 0.046 0.378 10.18 0.051 0.402 3.06 0.032 0.083 0.063 15.183 0.475

**(IV)** **Direction + Distance** **246.31** **238.73** **0.633** **8.73** **0.037** **0.309** **8.08** **0.360** **16.590** **0.416** 0.051 3.55 0.029 0.096 0.067

tance to the goal, providing complementary spatial guid-

ance for camera motion. Tab. 8 examines their individ-

ual and combined contributions. Direction-only supervi-

sion improves goal success but degrades action faithfulness,

suggesting that knowing where the goal lies without esti-

mating the remaining distance provides insufficient guid-

ance for accurate motion. Conversely, distance-only super-

vision fails to improve goal success, as proximity to the goal

alone does not specify the direction of movement. Combin-

ing both provides a more complete representation of goal-

relative spatial relationships, improving goal success and

action faithfulness. However, video–action coherence de-

teriorates despite these gains, since goal-aware supervision

guides camera-ray representations without explicitly con-

straining the corresponding visual changes. This motivates

complementary geometric supervision to encourage agree-

ment between predicted camera motion and generated ob-

servations.

**Robustness to Goal Appearance.** Since the target is spec-

ified visually, differences in weather, illumination, or scene

appearance may affect motion prediction even when the

goal location remains unchanged. To examine whether the

model relies on spatial goal information rather than appear-

ance similarity alone, we compare traversals conditioned

on the original goal image and appearance-modified coun-

terparts with identical camera poses and target locations.

As shown in Fig. 16, WAMderer maintains similar view-

point progression toward the same goal despite substantial

changes in its visual appearance. These observations sug-

gest that goal-conditioned motion remains relatively stable

under appearance variations, consistent with the intended

effect of our pose-preserving goal augmentation strategies

described in Appendix C.2.

**E.3. Geometry-Guided Residual Consistency**

**Why Residual Consistency?** Although ground-truth depth

and camera poses provide accurate cross-view correspon-

dences, geometrically corresponding visual latents are not

necessarily identical after warping. This discrepancy arises

because the pretrained video VAE does not explicitly en-

force geometric warp equivariance, potentially causing di-

rect latent matching to penalize correct visual predictions.

To investigate this limitation, Fig. 18 (a) evaluates consis-

tency losses on ground-truth latents across different tem-

poral gaps. Direct matching produces nonzero discrepan-

cies that increase with temporal separation, whereas resid-

ual consistency yields zero loss at the ground truth by con-

struction. We further examine whether this mismatch leads

to conflicting optimization behavior by minimizing each ob-

jective directly in latent space. As shown in Fig. 18 (b),

optimizing direct consistency moves latents away from the

ground truth even when initialized at the correct represen-

tation. When starting from perturbed latents, residual con-

sistency instead moves the predictions closer to the ground

truth, while direct matching can reduce its own loss without

recovering accurate visual representations. The correspond-

ing decoded frames in Fig. 18 (c) confirm this distinction,

with residual consistency better preserving the reference ap-

pearance. These findings suggest that directly enforcing la-

tent agreement can conflict with accurate visual reconstruc-

tion, motivating our residual-aware formulation to regular-

ize cross-view prediction errors rather than inherent differ-

ences between ground-truth latents.

**Effect on Generation.** To examine whether the objective

mismatch identified above affects learned generation, we

compare models trained without consistency regularization,

with direct latent matching, and with our residual-aware

formulation under identical geometric correspondences and

training settings. As shown in Tab. 9, direct matching de-

Table 9. **Effect of geometry-guided residual consistency.** Comparison of direct latent matching and residual-based consistency under

identical geometric correspondences and training settings. All values are rounded to three decimal places, while rankings are determined

using unrounded values.

Depth Estimation Video–Action Coherence Action Faithfulness Video Motion Accuracy 3D Consistency

![Equation 18](assets/wamderer-spatially-grounded-world-action-model-for-coherent-traversals-9075927e/eq-18.png)

AbsRel RotErr↓ ATE/Len↓ CAMMC↓ RotErr↓ ATE/Len↓ CAMMC↓ RotErr↓ ATE/Len↓ CAMMC↓ MEt3R↓ PSNR↑ LPIPS↓

Variant

**0.320**

Without Consistency 0.191 0.801 0.899 2.87 0.024 0.075 8.09 0.032 0.279 7.58 0.047 0.052 16.59 0.416

Direct Latent Matching 0.341 0.746 0.867 10.65 0.041 0.267 16.09 0.066 0.559 12.63 0.084 0.578 0.090 15.34 0.474

Residual Matching (**Ours**) **0.175** **0.802** **0.903** **1.86** **0.022** **0.052** **7.89** **0.032** **0.278** **7.50** **0.044** **0.047** **16.65** **0.401** 0.331

grades video–action coherence and 3D consistency even

compared with the model without consistency regulariza-

tion. This behavior is consistent with our earlier analysis,

as directly minimizing latent discrepancies can encourage

changes to otherwise accurate visual predictions to satisfy

an imperfect latent correspondence. In contrast, residual-

aware consistency avoids penalizing the intrinsic mismatch

between ground-truth latents, allowing geometric regular-

ization to focus on inconsistencies in visual prediction er-

rors. This distinction is further illustrated in Fig. 19. While

direct matching generates substantially different scene con-

tent and viewpoint progression, our residual-aware model

better preserves the reference scene layouts, including road

boundaries, buildings, and surrounding objects. The lower

warping errors in both examples provide complementary

evidence of improved geometric consistency. These results

suggest that the effectiveness of geometric regularization

depends not only on accurate correspondences but also on

whether the objective preserves the fidelity of visual predic-

tions, supporting our choice of residual-aware consistency.

**E.4. Camera-Ray VAE Reconstruction Fidelity**

Our framework encodes camera-ray representations using a

pretrained video VAE originally designed for RGB observa-

tions. Since camera trajectories are recovered from decoded

raymaps, it is important to verify that VAE compression pre-

serves the geometric information required for motion recov-

ery. We first assess reconstruction fidelity independently of

generative prediction. Fig. 20 (a) compares ground-truth

ray direction and moment maps with their VAE reconstruc-

tions, showing that the decoded raymaps closely preserve

the original spatial patterns with minor reconstruction er-

rors. To contextualize these errors, Fig. 20 (b) compares

their distributions against RGB reconstruction errors ob-

tained using the same VAE and normalization. Notably,

both ray components exhibit substantially lower reconstruc-

tion errors than RGB observations, with similarly low errors

across synthetic and real-world sequences. This suggests

that the pretrained video VAE can represent camera-ray ge-

ometry with limited information loss, despite being trained

for visual appearance. While low raymap reconstruction errors indicate that

the VAE preserves individual ray values, they do not nec-

essarily establish whether the resulting representations re-

tain the geometric information needed to describe camera

motion. We therefore examine whether camera trajecto-

ries can be faithfully recovered from VAE-reconstructed

raymaps. Fig. 21 (a) shows that the recovered trajecto-

ries closely follow ground-truth camera paths across dif-

ferent motion patterns. Fig. 21 (b) further evaluates net

displacement and total yaw change, demonstrating that the

reconstructed raymaps preserve both translational and rota-

tional information across varying motion magnitudes. Be-

yond reconstruction, we investigate whether raymaps gen-

erated by our model retain the geometric structure of a

rigid camera. As shown in Fig. 21 (c), generated raymaps

exhibit relatively small angular residuals relative to their

best-fitting rigid camera models, despite additional devia-

tions introduced during generation. These results suggest

that the VAE preserves not only the appearance of raymap

signals but also their utility for representing camera ge-

ometry, supporting our design of modeling camera motion

through image-aligned representations using a pretrained

video VAE.

**E.5. Understanding Multi-View Consistency Met-** **rics**

**Motion Dependence of MEt3R.** As shown in Tab. 1 in

the main paper, several baselines, particularly NWM \[10\]

and EgoWM \[6\], achieve lower MEt3R scores than even

ground-truth videos despite substantially worse Video Mo-

tion Accuracy. MEt3R evaluates multi-view consistency by

comparing geometrically reprojected visual features within

overlapping image regions, without assessing whether gen-

erated camera motion matches the ground-truth trajectory.

Consequently, limited viewpoint changes may yield favor-

able scores, as similar observations are easier to match with-

out requiring substantial spatial progression. To investigate

this limitation, Fig. 22 examines MEt3R against generated

camera motion magnitude normalized by ground truth. We

observe strong positive Spearman correlations of 0.945 and

0.841 across methods on synthetic and real-world bench-

marks \[40\], respectively. In particular, NWM and EgoWM

exhibit substantially less motion than ground truth while

achieving low MEt3R scores. Notably, providing Aether

with ground-truth camera control brings its motion magni-

tude closer to the reference, yet increases its MEt3R score

compared with joint generation. These observations suggest

that lower MEt3R does not necessarily indicate more faith-

ful traversal generation, as limited viewpoint changes may

favorably influence the metric. We therefore complement

MEt3R with Video Motion Accuracy and Video–Action

Coherence to assess both motion fidelity to ground truth

and agreement between generated visual observations and

predicted camera trajectories.

**Qualitative Analysis of Motion-Dependent MEt3R.** To

further understand why some methods achieve unusually

low MEt3R scores, Fig. 23 presents qualitative compar-

isons focusing on NWM \[10\] and EgoWM \[6\], which report

some of the lowest MEt3R \[4\] scores in Tab. 1 in the main

paper, even outperforming ground-truth videos. Despite

these favorable scores, both methods exhibit substantially

limited viewpoint changes compared with the reference

traversals. For instance, NWM generates only 0.10 and

0.09 times the ground-truth motion magnitude in the syn-

thetic and real-world mall scenes, respectively, yet achieves

lower MEt3R scores than even the ground-truth videos. In

contrast, WAMderer produces viewpoint changes closer in

magnitude to ground truth, although its MEt3R scores are

higher. These examples illustrate that lower MEt3R scores

can coincide with insufficient spatial progression, reinforc-

ing the need to evaluate geometric consistency alongside

camera motion fidelity.

## F. Limitations and Future Work

Our framework focuses on fixed-length, goal-conditioned

traversals with goal images sampled shortly beyond the

prediction horizon, leaving more distant goals and alter-

native goal specifications unexplored. Rather than target-

ing open-ended video generation, our formulation models

bounded traversals between visual observations. Extending

this approach to longer routes through hierarchical subgoal

planning and successive local traversals is a promising di-

rection, although maintaining visual and geometric consis-

tency across segments remains challenging. Additionally,

our geometry-guided consistency objective relies on depth

and camera poses during training, which limits its direct ap-

plicability to videos without geometric annotations. Future

work could explore more robust pseudo-geometric super-

vision and self-supervised objectives to reduce this depen-

dency and extend training to unconstrained real-world data.

Figure 9. **Overview of dataset construction and augmentation.** (a) Examples of synthetic egocentric observations collected in CARLA

across diverse environments and weather conditions. (b) Goal-image appearance augmentation, showing appearance-edited variants of the

same goal while preserving its location and viewpoint. (c) Multi-route examples illustrating two distinct trajectories connecting the same

start and goal, together with sampled observations along each route. These designs provide controlled geometric supervision, diverse goal

appearances, and multiple plausible traversals for goal-conditioned world–action generation. (Best viewed when zoomed in.)

![Figure 10](assets/wamderer-spatially-grounded-world-action-model-for-coherent-traversals-9075927e/figure-08.png)

Figure 10. **Statistics of our egocentric traversal dataset.** (a) Scene coverage across CARLA \[19\] towns, weather conditions, and times

of day, with Town05 held out from training. (b) Goal positions relative to the initial camera viewpoint. (c) Distribution of trajectory types

in training and evaluation. (d) Comparison of traversal distance, turning magnitude, and egocentric camera motion across synthetic and

real-world data.

Figure 11. **Additional qualitative comparisons on synthetic traversals.** Ground-truth (GT) and generated (WAMderer) observations

across diverse CARLA environments and camera movements. The rightmost frames (purple borders) indicate the goal viewpoints. (Best

viewed when zoomed in.)

Figure 12. **Additional qualitative comparisons on unseen real-world traversals.** Ground-truth (GT) and generated (WAMderer) obser-

vations on LookOut \[40\]. The rightmost frames (purple borders) indicate the goal viewpoints. (Best viewed when zoomed in.)

(a) Generation Comparison with Ground-Truth Frames

(b) Reconstruction Results

(c) BEV + Traj.

Figure 13. **Additional 3D lifting results on the unseen real-world dataset \[40\].** (a) Comparison of generated frames with ground

truth. (b) 3D reconstructions using depth maps and camera trajectories, visualized from two viewpoints (90◦and 180◦). For WAMderer,

reconstruction uses the generated camera trajectory and depth. (c) Bird’s-eye views of DA3 reconstructions. Yellow indicates trajectories

recovered from videos using DA3, while pink denotes ground-truth poses (GT) or predicted poses (WAMderer). Pink trajectories are

aligned by rotation and scale while preserving the shared starting point (green). Closer overlap indicates stronger video–action coherence.

Figure 14. **Qualitative results on DL3DV-10K \[36\].** Comparison of generated traversals with ground-truth observations on selected real-

world sequences exhibiting traversal-like camera motion. The rightmost frames indicate the goal images. WAMderer produces plausible

intermediate observations while maintaining recognizable scene structures and progressive viewpoint changes. (Best viewed when zoomed

in.)

Figure 15. **Zero-shot traversal generation on the RECON navigation dataset \[44\].** Qualitative comparison between ground-truth (GT)

observations and generated traversals (WAMderer) across unseen real-world navigation scenes. Given sparse visual observations and a

target goal image (purple border), WAMderer generates intermediate views without training or fine-tuning on RECON. The generated

sequences exhibit similar visual progression toward the goals while preserving recognizable scene structures.

(a) Synthetic

(b) Real

Figure 16. **Qualitative results under goal appearance variations.** Comparison of generated traversals conditioned on original and

appearance-modified goal images. The rightmost image in each sequence shows the goal, with purple and pink borders indicating the

original goal (matching ground truth) and the appearance-swapped goal, respectively. Both goals correspond to the same location and

viewpoint despite their different appearances. WAMderer maintains similar spatial progression under both conditions. (Best viewed when

zoomed in.)

frame 0

frame 40

frame 76

frame 0

frame 40

frame 76

frame 0

frame 40

frame 76

Figure 17. **Qualitative comparison under ground-truth camera control.** Given identical ground-truth camera trajectories, WAMderer

better preserves scene structure and visual appearance than Aether \[49\], demonstrating its effectiveness in camera-controlled generation.

(Best viewed when zoomed in.)

![Figure 18](assets/wamderer-spatially-grounded-world-action-model-for-coherent-traversals-9075927e/figure-09.png)

Figure 18. **Analysis of direct and residual-aware latent consistency.** (a) Consistency losses evaluated on ground-truth (GT) latents across

temporal gaps. Direct matching retains nonzero discrepancies, whereas residual consistency yields zero loss at GT by construction. (b)

Diagnostic optimization of each objective, initialized either from GT or perturbed latents. Direct matching can move latents away from GT

even while reducing its loss, whereas residual consistency moves perturbed latents toward GT. (c) Decoded results showing that residual

consistency better preserves visual reconstruction while direct matching introduces substantial distortions.

![Figure 19](assets/wamderer-spatially-grounded-world-action-model-for-coherent-traversals-9075927e/figure-10.png)

Figure 19. **Qualitative comparison of direct and residual-aware latent consistency.** Two examples comparing ground-truth (GT)

observations with models trained using direct latent matching and our residual-aware formulation. Intermediate frames and corresponding

geometric warping errors are shown, with highlighted regions indicating notable differences in generated content. Compared with direct

matching, our residual-aware model better preserves scene structure and viewpoint progression while exhibiting lower warping errors in

both examples.

![Figure 20](assets/wamderer-spatially-grounded-world-action-model-for-coherent-traversals-9075927e/figure-11.png)

Figure 20. **Camera-ray VAE reconstruction fidelity.** (a) Ground-truth ray direction and moment maps, their reconstructions using

the pretrained video VAE \[53\], and corresponding reconstruction errors. (b) Distributions of reconstruction errors across synthetic and

real-world windows, compared with RGB frames reconstructed using the same VAE. All errors are normalized by the VAE input range.

Camera-ray representations exhibit substantially lower reconstruction errors than RGB observations, with similarly low errors across

synthetic and real-world data.

![Figure 21](assets/wamderer-spatially-grounded-world-action-model-for-coherent-traversals-9075927e/figure-12.png)

Figure 21. **Camera trajectory recovery and geometric rigidity of camera-ray representations.** (a) Ground-truth camera trajectories

and trajectories recovered from VAE-reconstructed raymaps on sequences. (b) Comparison of net displacement and total yaw change

between ground-truth and recovered trajectories. (c) Angular residuals relative to the best-fitting rigid camera model for VAE-reconstructed

ground-truth raymaps and generated raymaps. The close trajectory agreement and low angular residuals demonstrate that camera-ray

representations preserve meaningful geometric structure through VAE reconstruction and generative prediction.

![Figure 22](assets/wamderer-spatially-grounded-world-action-model-for-coherent-traversals-9075927e/figure-13.png)

Figure 22. **Motion dependence of MEt3R \[**4**\].** Relationship between generated camera motion magnitude relative to ground truth and

MEt3R on synthetic and real-world benchmarks. Strong positive Spearman correlations (0.945 and 0.841, respectively) indicate that

methods generating limited viewpoint changes tend to achieve lower MEt3R scores, despite producing substantially less camera motion

than the reference traversals. This highlights the limitations of MEt3R as a standalone metric for evaluating traversal generation.

![Figure 23](assets/wamderer-spatially-grounded-world-action-model-for-coherent-traversals-9075927e/figure-14.png)

Figure 23. **Qualitative comparison of MEt3R \[**4**\] and camera motion.** Representative frames from synthetic and real-world traversals,

comparing ground truth, WAMderer, NWM \[10\], and EgoWM \[6\]. The bottom annotations report the MEt3R score (lower is better)

and camera motion magnitude normalized by ground truth (1.0×). While WAMderer generates viewpoint changes closer in magnitude to

the reference, NWM and EgoWM exhibit substantially reduced camera motion despite achieving lower MEt3R scores. These examples

illustrate that low MEt3R scores do not necessarily reflect faithful traversal generation.
