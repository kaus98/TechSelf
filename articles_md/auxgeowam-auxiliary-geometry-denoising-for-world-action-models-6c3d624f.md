---
title: "AuxGeoWAM: Auxiliary Geometry Denoising for World Action Models"
source: "Hugging Face Daily & Monthly Papers"
source_id: "huggingface-papers"
category: "paper"
url: "https://arxiv.org/pdf/2612.21728"
author: ""
published: "2026"
fetched_at: "2026-12-17T10:12:24+00:00"
tags: []
---

# AuxGeoWAM: Auxiliary Geometry Denoising for World Action Models

_Original: https://arxiv.org/pdf/2612.21728_

ZhiYuan Feng1\*Zhenhua Liu2 Yu Deng2 Jianfeng Xiang1 Sicheng Xu2 Qixiu Li1

Jiaolong Yang2†Baining Guo2 Sen Ye3 Chengbo Yuan1 Zelong Lv2 Lin Luo2

1Tsinghua University 2Microsoft Research Asia 3Peking University

## Abstract

*World action models (WAMs) learn robotic manipulation through joint visual prediction and action generation. Yet* *reconstructing scene appearance does not explicitly constrain the relative 3D positions of the gripper, the object,* *and the placement target. A depth error of just a few centimeters can lead to a missed grasp or a misplaced object.* *Geometry can provide complementary supervision, but studying it through estimated targets can conflate the effect* *of supervision with reconstruction errors. We build on high-quality geometric supervision to study its contribution* *to policy learning while limiting the influence of estimation errors. In simulation, we construct these targets from* *ground-truth depth. Our method,* **AuxGeoWAM***, adds an auxiliary geometry diffusion transformer that denoises*

![Figure 1](assets/auxgeowam-auxiliary-geometry-denoising-for-world-action-models-6c3d624f/figure-01.png)

methods predict future scene geometry from visual features \[16, 19\]; others transfer motion cues or spatial and temporal relations from pretrained teachers \[27, 28, 32\].

\* Work done during an internship at Microsoft Research Asia. † Corresponding author.

**AuxGeoWAM recipe.** Figure 1. The geometry branch (dashed box) denoises XYZ point maps during training and is removed at inference.

Even when the target is depth, its source varies: GaussianWAM \[33\] renders depth from a 3D Gaussian field built from teacher estimates, whereas MVG-WAM \[6\] records simulator depth to give its multi-view representations a metric scale. A learned teacher can supply targets from RGB demonstrations alone, but a small gain in policy success does not tell us whether geometry offers little benefit or whether errors in those targets obscure its value. Even after per-frame scale alignment, VGGT- Ω\[23\] has mean absolute wrist-depth errors of 4.63– 6.45 cm and absolute relative errors of 17.65–21.50% across the two wrist cameras and both splits (Tab. 1). We therefore use simulator ground-truth depth to construct XYZ targets and study what geometric supervision can contribute without this source of estimation error. These XYZ targets can be constructed offline from recorded demonstrations. A policy that takes geometry as input \[12, 21\], by contrast, needs a reliable estimate of the current scene at decision time. Depth measurements can be noisy or incomplete \[1, 4\], while reconstructing geometry from RGB adds computation to the control loop. We therefore use geometry as a training target rather than a deployment input: it supervises the visual features used for action generation, but the robot can act without measuring depth or reconstructing the scene in 3D. We introduce **AuxGeoWAM**, which adds an auxiliary geometry denoising task to the original video and action objectives (Figs. 1 and 2). Within a mixtureof-transformers (MoT) architecture \[17\], a separate geometry diffusion transformer (Geometry DiT) uses features from the video stream to denoise XYZ point maps for current and future frames \[26\]. The connection is one-way throughout training: Geometry DiT can attend to visual features, but neither the video nor the action stream can attend to geometry tokens. Through this connection, gradients from the geometry loss flow back into the video stream, shaping the visual features used for action generation. At deployment, we remove Geometry DiT, and the backbone generates actions using its original inputs and inference procedure. In simulation, we use the Fast-WAM-Joint architecture for AuxGeoWAM. For the real-world experiments, we initialize the backbone from a pretrained LingBot-VA checkpoint and fine-tune it on G1 demonstrations. On the main simulation benchmarks, AuxGeoWAM achieves 99.25% success on LIBERO \[18\] and 93.17% on RoboTwin 2.0 \[5\] (Tab. 2). On LIBERO- Plus \[8\], the LIBERO-trained policy outperforms Fast- WAM-Joint by 6.35 percentage points without adaptation (Tab. 3). On RoboTwin, AuxGeoWAM outperforms

*Table 1. **VGGT-**Ω**depth error on RoboTwin 2.0.** Mean absolute error (MAE) and absolute relative error (AbsRel) over all 50 tasks after per-frame scale alignment. See Appendix A.4 (Table S2) for the protocol and full results.*

MAE (cm) AbsRel (%)

View Clean Random Clean Random

Head 5.08 2.93 6.98 4.52 Left wrist 5.02 4.63 17.76 17.65 Right wrist 6.45 5.11 21.50 18.48

the same baseline by 6.80 points on Random scenes when both are trained only on Clean demonstrations (Tab. 4). On four real-world pick-and-place tasks, Aux- GeoWAM achieves 75.0% success without depth at deployment, 22.5 percentage points above the strongest baseline evaluated (Fig. 5(c)). In a ten-task RoboTwin ablation with the three RGB views held fixed, mean success rises from 64.75% without geometry supervision to 73.20% with ground-truth XYZ supervision from all three views (Tab. 5). Our main contributions are as follows:

- **Auxiliary geometry for WAM training.** AuxGeoWAM adds a training-only geometry diffusion transformer that denoises current and future XYZ point maps conditioned on video features. Fixed one-way attention lets the geometry loss update those features without exposing geometry tokens to the video or action stream. The branch is removed at deployment, preserving the original policy inputs and inference procedure.

- **Manipulation performance in simulation and on** **hardware.** With Fast-WAM-Joint as the backbone, AuxGeoWAM achieves 99.25% success on LIBERO and 93.17% on RoboTwin 2.0. With LingBot-VA, it achieves 75.0% success across four real-world pickand-place tasks, 22.5 percentage points above the strongest evaluated baseline.

- **Generalization in simulation and robustness on** **hardware.** AuxGeoWAM outperforms Fast-WAM- Joint by 6.35 percentage points on LIBERO-Plus and by 6.80 points on RoboTwin Random scenes after Clean-only training. Without retraining, it achieves 67.5% success when the tabletop is lowered by 6 cm and 68.75% when its texture is changed at the original height (Fig. 6).

- **Controlled analysis of geometric supervision.** With the same three RGB inputs, adding wrist targets to head-only supervision lowers success with VGGT-Ω features but improves it with ground-truth XYZ. On

![Figure 2](assets/auxgeowam-auxiliary-geometry-denoising-for-world-action-models-6c3d624f/figure-02.png)

*Figure 2. **AuxGeoWAM training architecture.** The training-only Geometry DiT (orange) reads keys and values from the video stream to denoise XYZ point maps; the video–action backbone does not read geometry tokens (Fig. 3). The diagram shows the Fast-WAM-Joint configuration; text conditioning of Geometry DiT is omitted for clarity.*

ten RoboTwin tasks, supervising all three views with ground-truth XYZ raises mean success from 64.75% to 73.20% relative to training without geometry supervision.

## 2. Method

### 2.1. Problem Formulation and Overview

We learn a language-conditioned manipulation policy πθ from robot demonstrations. At decision time t, the policy receives a task instruction ℓand the observations Ot available to the backbone up to that step, including RGB images and robot state. It predicts an action chunk At = (at, . . . , at+H−1) consisting of H robot control commands. During training, the demonstrated actions and subsequent RGB frames serve as prediction targets for the backbone’s video–action objective, denoted by LWAM. The recorded future frames are not supplied as observations at deployment. As shown in Fig. 2, AuxGeoWAM retains LWAM and adds an auxiliary geometry denoising objective. Within the mixture-of-transformers (MoT) architecture \[17\], a separate geometry diffusion transformer (Geometry DiT) uses features from the video stream to denoise current and future XYZ point maps for each supervised view. At deployment, we remove Geometry DiT. The trained backbone generates actions using its original observation inputs and decoding procedure, without requiring depth images or XYZ point maps.

### 2.2. Geometry DiT: Point-Map Denoising

Following PointDiT \[26\], Geometry DiT models XYZ point maps directly in coordinate space, without a separate geometry autoencoder. For each supervised view, we back-project valid depth pixels using the camera intrinsics. Each entry in the resulting point map stores the 3D position of a scene point in that camera’s coordinate frame. To form the clean denoising targets, we subtract a fixed centroid for each camera and divide all three coordinates by a single camera-specific scale (Sec. A). The supervised views need not cover all RGB inputs: for example, head-camera depth can provide targets for a policy that also observes wrist-camera RGB. We train Geometry DiT with a flow matching loss on XYZ point maps. Before patch embedding, we add noise to the normalized coordinates, using the same sampled noise level σ for all current and future geometry blocks in each example. Let Gi be the clean pointmap block at temporal index i and ϵi a standard Gaussian noise tensor of the same shape. With τ = 1 −σ ∈(0, 1) denoting the clean-signal coefficient during denoising training, the noisy input is

![Equation 1](assets/auxgeowam-auxiliary-geometry-denoising-for-world-action-models-6c3d624f/eq-01.png)

We split each noisy map into spatial patches and linearly project them into geometry tokens. Geometry DiT processes these tokens with its own transformer parameters, conditioned on the noise level, the task instruction em-

![Figure 3](assets/auxgeowam-auxiliary-geometry-denoising-for-world-action-models-6c3d624f/figure-03.png)

*Figure 3. **AuxGeoWAM training attention masks.** The panels show the masks after adding Geometry DiT to Fast-WAM- Joint (left) and LingBot-VA (right). Rows are queries and columns are keys. Geometry can read video features, but video and action cannot read geometry.*

bedding, and the visual features permitted by the attention mask. Its output head maps the tokens back to XYZ coordinates, yielding an estimateˆ︁Gi of the clean block Gi. Invalid pixels do not contribute to the geometry loss. The next section specifies the context available to each block.

### 2.3. Asymmetric Cross-Branch Attention

AuxGeoWAM retains the backbone’s original attention mask over video and action tokens and extends it with geometry queries and keys (Fig. 3). The added connections are one-way: geometry queries can attend to visual features, but not to action tokens; neither video nor action queries can attend to geometry tokens. The XYZ denoising loss can thus update the visual features used for action generation through backpropagation, without introducing a forward path from geometry tokens to the policy.

The one-way connection is the same in both variants of AuxGeoWAM, but the training scheme determines which time steps a geometry block can attend to. With the Fast-WAM-Joint backbone (Fig. 3, left), the current geometry block G0 attends only to the current video block V0 and itself. Under joint denoising, future geometry blocks such as G1 and G2 can attend to all current and future video and geometry blocks. With the LingBot-VA backbone (Fig. 3, right), we use causal teacher forcing. Within the attention window, a noisy geometry block at index i can read video conditioning blocks at indices j ≤i, but geometry conditioning blocks only at j \< i. It can also attend to its own noisy tokens. Thus, the block can use visual evidence from the current step without seeing the clean geometry it is trained to recover.

### 2.4. Training Objective and Inference

**Training objective.** For samples with point-map supervision, we use the clean XYZ coordinates as denoising targets for Geometry DiT and add the resulting geometry loss to the backbone’s original video–action objective:

![Equation 2](assets/auxgeowam-auxiliary-geometry-denoising-for-world-action-models-6c3d624f/eq-02.png)

The geometry flow matching loss Lgeo is computed only over valid coordinates, and λgeo sets its weight. Appendix A.1 describes how we compute this loss from the predicted XYZ coordinates. For samples without pointmap supervision, we optimize only LWAM. **Inference.** Because neither the video nor the action stream reads geometry tokens, we can remove Geometry DiT, its tokens, and its dedicated projections at inference. The trained backbone then generates actions using its original inputs and decoding procedure.

## 3. Experiments

3.1 Experimental Setup . . . . . . . . . . . . . . . . 3.2 Simulation Benchmark Results . . . . . . . . . . 3.3 Generalization in Simulation . . . . . . . . . . . 3.4 Real-World Manipulation Results . . . . . . . . . 3.5 Real-World Robustness . . . . . . . . . . . . . . 3.6 Ablation Study . . . . . . . . . . . . . . . . . . .

### 3.1. Experimental Setup

We test whether auxiliary XYZ supervision during training improves manipulation performance. At test time, we remove the geometry branch and its dedicated projections, leaving each backbone’s original inputs and inference procedure unchanged. On LIBERO \[18\] and RoboTwin 2.0 \[5\], we build AuxGeoWAM on the Fast-WAM-Joint architecture. For the main benchmark comparison in Table 2, we use the published Fast-WAM-Joint results \[30\] as the baseline without auxiliary geometry supervision. We construct XYZ targets by back-projecting simulator ground-truth depth using camera calibration. We train AuxGeoWAM for 30,000 steps on each benchmark’s demonstrations without initializing from a pretrained robot policy. The learning rate decays from 10−4to 10−6on a cosine schedule. The global batch size is 128 for LIBERO and 1,024 for RoboTwin 2.0. We follow each benchmark’s official trial counts and evaluate both Clean and Random conditions on RoboTwin 2.0. We compare AuxGeoWAM, LingBot-VA \[14\], and π0.5 \[11\] on four pick-and-place tasks with the G1 robot. AuxGeoWAM and the LingBot-VA baseline start from the same pretrained LingBot-VA backbone. All three policies follow the same two-stage training schedule, with a learning rate of 10−5and a global batch size

*Table 2. **Manipulation success rates (%) on LIBERO and RoboTwin 2.0.** Bold indicates the best score in each column across both groups; a dash indicates an unreported result. P.T. indicates whether the policy was pretrained on robot action data; visual or video pretraining alone does not count. AuxGeoWAM adds auxiliary geometry denoising to Fast-WAM-Joint during training.*

LIBERO RoboTwin 2.0

Model P.T. Object Goal Spatial Long Avg. Clean Random Avg.

## VLA policies

✓ π0.5 \[11\] 98.20 98.00 98.80 92.40 96.90 42.98 43.84 43.41 ✓ Spatial Forcing \[13\] 99.60 98.80 99.40 96.00 98.50 – – – ✓ X-VLA \[34\] 98.60 97.80 98.20 97.60 98.10 72.80 72.84 72.82

## World action models

![Equation 3](assets/auxgeowam-auxiliary-geometry-denoising-for-world-action-models-6c3d624f/eq-03.png)

WorldVLA \[3\] 96.20 83.40 87.60 60.00 81.80 42.50 32.20 37.35 Motus \[2\] 99.80 96.60 96.80 97.60 97.70 88.66 87.02 87.84 ✓ X-WAM \[9\] – – – – – 89.80 90.70 90.25 **100.00** Fast-WAM \[30\] 97.00 98.20 95.20 97.60 91.88 91.78 91.80 **99.60** Fast-WAM-Joint \[30\] 99.40 98.20 96.80 98.50 90.84 90.32 90.60 LingBot-VA \[14\] 99.60 97.20 98.50 98.50 98.50 92.90 91.50 92.20 4D-WAM \[28\] 99.50 98.60 98.80 97.40 98.60 91.92 90.76 91.34 **93.80** WAM4D \[16\] – – – – – 89.90 91.80 **100.00** GeoSem-WAM \[19\] 98.20 99.00 97.00 98.55 92.94 92.14 92.52 **100.00** 93.26 91.98 92.62 MECo-WAM \[32\] 98.20 98.80 95.80 98.20 **100.00** RGF-WAM \[27\] 98.60 99.40 96.60 98.65 92.92 92.50 92.71

![Equation 4](assets/auxgeowam-auxiliary-geometry-denoising-for-world-action-models-6c3d624f/eq-04.png)

![Equation 5](assets/auxgeowam-auxiliary-geometry-denoising-for-world-action-models-6c3d624f/eq-05.png)

![Equation 6](assets/auxgeowam-auxiliary-geometry-denoising-for-world-action-models-6c3d624f/eq-06.png)

![Equation 7](assets/auxgeowam-auxiliary-geometry-denoising-for-world-action-models-6c3d624f/eq-07.png)

![Equation 8](assets/auxgeowam-auxiliary-geometry-denoising-for-world-action-models-6c3d624f/eq-08.png)

![Equation 9](assets/auxgeowam-auxiliary-geometry-denoising-for-world-action-models-6c3d624f/eq-09.png)

![Equation 10](assets/auxgeowam-auxiliary-geometry-denoising-for-world-action-models-6c3d624f/eq-10.png)

**AuxGeoWAM (ours)** **99.20** **99.60** **98.60** **99.25** **93.80** **92.54** **93.17** 99.60

of 128 in both stages. Only AuxGeoWAM uses auxiliary geometry supervision, and only in the second stage: we construct XYZ targets from measured head-camera depth and the corresponding camera calibration.

### 3.2. Simulation Benchmark Results

**Results on LIBERO.** AuxGeoWAM succeeds in 1,985 of 2,000 trials (**99.25%**), compared with 98.50% reported for Fast-WAM-Joint (Table 2). It matches Fast- WAM-Joint on Spatial and improves on the other three suites. The largest gain is on LIBERO-Long, where success rises from 96.80% to 98.60%.

**Results on RoboTwin 2.0.** AuxGeoWAM achieves 93.80% success on Clean scenes and 92.54% on Random scenes, exceeding Fast-WAM-Joint by 2.96 and 2.22 percentage points, respectively. Its average success rate of **93.17%** is 2.57 points above the reported Fast-WAM-Joint average. On both benchmarks, Aux- GeoWAM ranks first in average success rate among the methods in Table 2.

### 3.3. Generalization in Simulation

**Generalization to LIBERO-Plus.** We evaluate the 28,500-step LIBERO-trained AuxGeoWAM checkpoint on LIBERO-Plus \[8\] without adaptation (Tab. 3), comparing against Fast-WAM-Joint, Fast-WAM, and 4D-

WAM with equal weighting across the seven perturbation categories. AuxGeoWAM achieves the highest average success rate in Table 3 (**74.72%**), exceeding our retrained Fast- WAM-Joint baseline by 6.35 percentage points and 4D- WAM by 3.24 points. Compared with Fast-WAM- Joint, AuxGeoWAM improves under changes in robot initial state, language instructions, lighting, and sensor noise. The largest gain is under sensor noise, where success rises from 56.03% to 82.01% (+25.98 percentage points), followed by changes in the robot’s initial state (+13.29 points).

**Clean-to-Random generalization on RoboTwin 2.0.** In a separate experiment from Tab. 2, we train only on Clean demonstrations: 50 per task across all 50 tasks (2,500 in total). We train Fast-WAM (action only), Fast- WAM-Joint (joint video and action denoising), and Aux- GeoWAM for 30,000 steps with a global batch size of 256. We evaluate the final checkpoints without adaptation on 100 trials per task in each condition. Clean provides an in-domain reference; Random tests the same policies in randomized scenes not used for training (Fig. S1). AuxGeoWAM achieves the highest success rate among the methods in Table 4 in both conditions. On unseen Random scenes, it reaches **13.46%**, compared with

*Table 3. **Generalization to LIBERO-Plus.** We report success rates (%) for LIBERO-trained policies evaluated without adaptation. We evaluate the official non-joint Fast-WAM policy and use our retrained Fast-WAM-Joint as the baseline. Both 4D-WAM and AuxGeoWAM use the Fast-WAM-Joint backbone architecture. Avg. is the unweighted mean across the seven perturbation categories. Bold marks the best score in each column.*

Model Camera Robot Language Light Background Noise Layout Avg.

Fast-WAM \[30\] 15.57 44.06 68.45 78.98 52.23 38.79 61.57 51.38 **58.09** **80.79** Fast-WAM-Joint \[30\] 44.72 58.52 88.16 92.29 56.03 68.37 **45.15** 4D-WAM \[28\] 64.26 90.63 94.29 57.71 69.08 79.21 71.48

**AuxGeoWAM** **71.81** **94.40** **94.83** **82.01** **74.72** 42.84 56.69 80.46

**Observed input** (t) **Fast-WAM-Joint** (t + 16) **AuxGeoWAM** (t + 16) **Demo reference** (t + 16)

*Figure 4. **Head-camera RGB forecasts on randomized RoboTwin 2.0 demonstrations.** Top: block handover; bottom: switch turning. Yellow boxes mark the 128 × 128 crops shown in the other columns. The last column is a frame from the recorded*

demonstration, not a rollout under either policy’s predicted actions.

6.66% for Fast-WAM-Joint (+6.80 percentage points). On the in-domain Clean split, it reaches **87.82%**, com-

![Table 4](assets/auxgeowam-auxiliary-geometry-denoising-for-world-action-models-6c3d624f/table-01.png)

*Table 4. **RoboTwin 2.0: Clean-to-Random generalization.** Avg. is the mean success rate (%) across both conditions. Only the first row is from the official leaderboard.*

Model Clean Random Avg.

Fast-WAM (leaderboard) 77.76 1.92 39.84

Fast-WAM 79.12 1.46 40.29 Fast-WAM-Joint 81.36 6.66 44.01 **AuxGeoWAM** **87.82** **13.46** **50.64**

seed, and 10 denoising steps. Neither model receives future demonstration frames or actions. At t + 16, the lower edge of the blue block and the gripper fingers remain distinct in the AuxGeoWAM handover forecast but blur together in the Fast-WAM-Joint forecast. In the switch example, the switch housing and the adjacent gripper finger are more clearly defined with auxiliary geometry.

### 3.4. Real-World Manipulation Results

We evaluate the three policies from Sec. 3.1 on four G1 pick-and-place tasks (Fig. 5). In each trial, the right arm must pick up the instructed product—grape juice, chips, mango, or candy—and place it in a felt bag. We randomize object positions and orientations; for example, the juice bottle may start upright or on its side. Each policy runs 20 trials per product. The cumulative score (0–3)

![Figure 5](assets/auxgeowam-auxiliary-geometry-denoising-for-world-action-models-6c3d624f/figure-04.png)

*Figure 5. **Real-world setup, tasks, and policy performance.** (a) AGIBOT G1 workspace and the four target products. (b) Each column shows three frames from a single training demonstration, not an evaluation rollout. From top to bottom, the robot approaches the target (blue circle), picks it up, and places it in the felt bag. (c) Mean cumulative score (left, 0–3) and full-task success rate (right, %) for each policy, based on 20 trials per task. “Average” gives each of the four tasks equal weight.*

awards one point for approaching or attempting to grasp the correct product, one for lifting it, and one for placing it in the bag. Full-task success requires both pickup and placement of the correct product. Appendix B provides the training and evaluation details. AuxGeoWAM completes **60 of 80 trials (75.0%)**, compared with 50.0% for the LingBot-VA baseline and 52.5% for π0.5 (Fig. 5(c)). This corresponds to gains of 25 percentage points over the baseline with the same pretrained backbone and 22.5 points over the strongest baseline evaluated. AuxGeoWAM also achieves the highest mean cumulative score (**2.55 out of 3**). It leads both baselines in score and full-task success rate on each of the four products.

### 3.5. Real-World Robustness

We evaluate the three policies from Sec. 3.4 on the same four tasks without retraining. We test two changes to the tabletop separately (Fig. 6(a)). In the height test, we lower the tabletop from 74 to 68 cm. In the texture test, we keep it at 74 cm and randomize the surface texture

across trials. For each policy and product, the 20 texture trials span all five surfaces. AuxGeoWAM retains the highest observed full-task success rate for each of the four products, both on the lowered table and with randomized textures (Fig. 6(b)). It succeeds in **54 of 80 trials (67.5%)** on the lowered table and **55 of 80 (68.75%)** with randomized textures, compared with 60 of 80 (75.0%) in the Clean condition. Its overall success rate exceeds that of π0.5, the stronger baseline in both tests, by 22.5 percentage points on the lowered table and 20 points in the texture test. The largest per-product gains over the best baseline are on the mango in the height test (17 vs. 12 successes in 20 trials) and on the candy bag in the texture test (14 vs. 8 in 20).

### 3.6. Ablation Study

We first evaluate the effect of adding wrist-camera RGB inputs, then hold all three RGB views fixed to compare geometry supervision targets (Tab. 5). We select ten RoboTwin 2.0 tasks on which Fast-WAM reported rela-

![Figure 6](assets/auxgeowam-auxiliary-geometry-denoising-for-world-action-models-6c3d624f/figure-05.png)

*Figure 6. **Real-world robustness to changes in tabletop height and texture.** (a) Head-camera views of the five surface textures and the lowered tabletop (bottom right). (b) Full-task success rates for the height test (top) and texture test (bottom). *Overall* pools all 80 trials per policy and condition. Clean success rates are shown in Fig. 5(c).*

*Table 5. **Effect of RGB input views and geometry supervision on RoboTwin 2.0.** All variants are trained on the same ten tasks for five epochs (7,000 steps). In both view columns, *Head* denotes the head camera alone and *Three* denotes the head and both wrist cameras. All geometry-supervised variants use the same three RGB inputs; the supervision views specify which cameras provide training targets. A dash indicates no geometry supervision. *Avg.* is the mean of the Clean and Random success rates; bold marks the best result for each metric.*

Policy configuration Geometry supervision Success rate (%)

Variant RGB views Target Views Clean Random Avg.

Fast-WAM Three – – 67.50 62.00 64.75 Fast-WAM Head – – 57.80 59.10 58.45

Fast-WAM + VGGT-Ω Three Fused tokens Head 72.00 67.90 69.95 Fast-WAM + VGGT-Ω Three Fused tokens Three 69.80 66.00 67.90

AuxGeoWAM Three XYZ Head 70.90 69.60 70.25 **AuxGeoWAM** **74.10** **72.30** **73.20**

Three XYZ Three

tively low success rates; Table S1 in Appendix A.3 lists their identifiers and descriptions. We train all six variants for five epochs (7,000 steps, compared with 30,000 in the main experiments), using a global batch size of 1,024 and a cosine learning-rate schedule from 10−4to 10−6. We report mean success across the Clean and Random conditions. Without geometry supervision, adding both wrist views to the head-camera RGB input raises Fast-WAM’s mean success rate from 58.45% to 64.75%. We therefore use the three-view baseline to assess the benefit of XYZ supervision without changing what the policy observes. With the same RGB inputs, AuxGeoWAM reaches 70.25% when trained to denoise head-camera XYZ point maps and 73.20% when the targets also cover both wrists. These gains of 5.50 and 8.45 percentage points require no additional observations at inference:

simulator ground-truth depth is used only to construct the training targets.

With the three RGB inputs unchanged, adding wristview targets to head-view supervision raises mean success by 2.95 percentage points with ground-truth XYZ but lowers it by 2.05 points (from 69.95% to 67.90%) with fused features from VGGT-Ω\[23\]. As an indirect check on how well the teacher captures geometry in the wrist-camera views, Tab. 1 reports its mean absolute depth error in those views: 4.63–6.45 cm even after perframe scale alignment (Appendix A.4). The gain with ground-truth XYZ shows that geometry in these views can benefit the policy even when the teacher features do not.

## 4. Related Work

### 4.1. World Action Models for Manipulation

Video prediction can provide a plan for manipulation or a training signal for the policy. UniPi \[7\] generates a video plan and recovers actions through inverse dynamics. GR-1 \[24\] pretrains on future-frame pre-diction, then learns to predict both images and actions from robot demonstrations. VPP and Seer use predictive visual features rather than decoded frames to infer actions \[10, 22\]. VideoVLA \[20\] and Unified World Models \[35\] couple video and action diffusion to predict both robot actions and their visual consequences. DreamZero \[29\] builds on a pretrained video diffusion backbone and learns to jointly predict video and actions from heterogeneous robot data. Motus \[2\] varies the video and action denoising schedules to switch between joint prediction and inverse dynamics. Joint training need not entail joint generation at deployment: Fast-WAM \[30\] shows that video co-training can benefit control even when future video generation is skipped. Our work asks a complementary question: with the backbone’s inference procedure held fixed, can predicting 3D scene structure alongside future appearance during training further improve manipulation? We study this question with Fast-WAM- Joint, which jointly denoises video and actions, and LingBot-VA \[14\], which uses an autoregressive video– action model to incorporate new observations during closed-loop control.

### 4.2. Geometry-Aware World Action Models

Robot policies can use geometry as an observation for control \[21, 31\] or as a training target for visual representations \[13, 15\]. Even without depth as input, a WAM may still need to compute geometry to select an action. PrismWAM \[25\] starts from RGB observations but derives actions from a predicted sequence of depth maps. MVG-WAM \[6\] uses simulator depth as auxiliary supervision and disables its depth decoder at deployment, yet still conditions the policy on geometric features computed from synchronized camera views. Our aim is to improve what a policy learns from its existing observations without requiring it to acquire depth or reconstruct geometry before acting. Like GeoSem-WAM \[19\] and WAM4D \[16\], we therefore remove the auxiliary geometry branch at deployment. When geometry is used only during training, the choice of target determines what the model is asked to learn. 4D-WAM \[28\] aligns visual features with motion and destination cues from 3D trajectory fields, whereas RGF \[27\] matches pairwise feature relations rather than scene coordinates. MECo-WAM \[32\] trains a denois-

ing expert on frozen VGGT features and gradually withdraws the policy’s access to current-frame geometry during training. Learned teachers can provide geometric supervision from RGB demonstrations alone, but errors in the geometry they recover can make policy gains difficult to interpret. We therefore construct XYZ targets from ground-truth depth to study what coordinate pre-diction contributes to policy learning without relying on a teacher’s reconstruction. Following PointDiT \[26\], our branch denoises current and future point maps directly in coordinate space. Neither the video nor the action stream can read geometry tokens at any stage of training; instead, the denoising loss updates the visual features used for action generation.

## 5. Conclusion

AuxGeoWAM uses an auxiliary branch to denoise current and future XYZ point maps during world action model training. Through asymmetric attention, the geometry loss updates the backbone’s visual features without making the video or action stream depend on geometry tokens. AuxGeoWAM outperforms Fast-WAM- Joint by 0.75 percentage points on LIBERO and 2.57 points on RoboTwin 2.0. Across four real-world pickand-place tasks in the Clean condition, it achieves 75.0% full-task success, 22.5 percentage points above the strongest evaluated baseline. On ten RoboTwin tasks with the RGB inputs held fixed, extending supervision to the wrist views improves success with ground-truth XYZ but lowers it with VGGT-Ωfeatures. These results show that XYZ denoising can improve manipulation as a training objective: the auxiliary branch is removed at deployment, leaving the backbone’s original inputs and decoding procedure unchanged.

## References

\[1\] Boshi An, Yiran Geng, Kai Chen, Xiaoqi Li, Qi Dou, and Hao Dong. RGBManip: Monocular image-based robotic manipulation through active object pose estimation. In *2024 IEEE International Conference on Robotics* *and Automation (ICRA)*, pages 7748–7755. IEEE, 2024.

\[2\] Hongzhe Bi, Hengkai Tan, Shenghao Xie, Zeyuan Wang, Shuhe Huang, Haitian Liu, Ruowen Zhao, Yao Feng, Chendong Xiang, Yinze Rong, et al. Motus: A uni- In *Proceedings of the* fied latent action world model. *IEEE/CVF Conference on Computer Vision and Pattern* *Recognition*, pages 35101–35113, 2026. 5, 9

\[3\] Jun Cen, Chaohui Yu, Hangjie Yuan, Yuming Jiang, Siteng Huang, Jiayan Guo, Xin Li, Yibing Song, Hao Luo, Fan Wang, et al. WorldVLA: Towards *arXiv preprint* autoregressive action world model. *arXiv:2506.21539*, 2025. 5

\[4\] Avishek Chatterjee and Venu Madhav Govindu. Noise in structured-light stereo depth cameras: Modeling and its applications. *arXiv preprint arXiv:1505.01936*, 2015. 2

\[5\] Tianxing Chen, Zanxin Chen, Baijun Chen, Zijian Cai, Yibin Liu, Zixuan Li, Qiwei Liang, Xianliang Lin, Yiheng Ge, Zhenyu Gu, et al. RoboTwin 2.0: A scalable data generator and benchmark with strong domain randomization for robust bimanual robotic manipulation. *arXiv preprint arXiv:2506.18088*, 2025. 2, 4

\[6\] Wenbo Chen, Tianfu Li, Haoxuan Xu, Zhihao Cao, Zhenghan Chen, Zhengming Zhu, Zizhou Luo, Guosheng Yang, Yuan Liu, Lujia Wang, Wen Chen, and Haoang Li. MVG-WAM: Multiple view geometry-aware world-action modeling for robotic manipulation. *arXiv* *preprint arXiv:2609.37793*, 2026. 2, 9

\[7\] Yilun Du, Sherry Yang, Bo Dai, Hanjun Dai, Ofir Nachum, Josh Tenenbaum, Dale Schuurmans, and Pieter Abbeel. Learning universal policies via text-guided

video generation. *Advances in neural information pro-* *cessing systems*, 36:9156–9172, 2023. 9 \[8\] Senyu Fei, Siyin Wang, Junhao Shi, Zihao Dai, Jikun Cai, Pengfang Qian, Li Ji, Xinzhe He, Shiduo Zhang, Zhaoye Fei, et al. LIBERO-Plus: In-depth robustness analysis of vision-language-action models. *arXiv* *preprint arXiv:2510.13626*, 2025. 2, 5 \[9\] Jun Guo, Qiwei Li, Peiyan Li, Zilong Chen, Nan Sun, Yifei Su, Heyun Wang, Yuan Zhang, Xinghang Li, and Huaping Liu. Unified 4D world action modeling from video priors with asynchronous denoising. *arXiv preprint* *arXiv:2604.26694*, 2026. 5

\[10\] Yucheng Hu, Yanjiang Guo, Pengchao Wang, Xiaoyu Chen, Yen-Jen Wang, Jianke Zhang, Koushil Sreenath, Chaochao Lu, and Jianyu Chen. Video prediction policy: A generalist robot policy with predictive visual representations. *arXiv preprint arXiv:2412.14803*, 2024. 9

\[11\] Physical Intelligence, Kevin Black, Noah Brown, James Darpinian, Karan Dhabalia, Danny Driess, Adnan Esmail, Michael Equi, Chelsea Finn, Niccolo Fusai, et al. π0.5: A vision-language-action model with open-world

generalization. *arXiv preprint arXiv:2504.16054*, 2025. 4, 5

\[12\] Tsung-Wei Ke, Nikolaos Gkanatsios, and Katerina Fragkiadaki. 3D diffuser actor: Policy diffusion with 3D scene representations. *arXiv preprint arXiv:2402.10885*, 2024. 2

\[13\] Fuhao Li, Wenxuan Song, Han Zhao, Jingbo Wang, Pengxiang Ding, Donglin Wang, Long Zeng, and Haoang Li. Spatial forcing: Implicit spatial representation alignment for vision-language-action model. In *International Conference on Learning Representations*, pages 132324–132345, 2026. 5, 9

\[14\] Lin Li, Qihang Zhang, Yiming Luo, Shuai Yang, Ruilin Wang, Fei Han, Mingrui Yu, Zelin Gao, Nan Xue, Xing Zhu, et al. Causal world modeling for robot control. *arXiv preprint arXiv:2601.21998*, 2026. 1, 4, 5, 9

\[15\] Yixuan Li, Yuhui Chen, Mingcai Zhou, Haoran Li, Zhengtao Zhang, and Dongbin Zhao. QDepth-VLA: Quantized depth prediction as auxiliary supervision *arXiv preprint* for vision-language-action models. *arXiv:2510.14836*, 2025. 9

\[16\] Ying Li, Xiaobao Wei, Jiajun Cao, Hao Wang, Xiaowei Chi, Chengyu Bai, Qianpu Sun, Jiajun Li, Xiaojie Zhang, Peidong Jia, et al. WAM4D: Fast 4D world action model via spatial register tokens. *arXiv preprint* *arXiv:2606.14048*, 2026. 1, 5, 9

\[17\] Weixin Liang, Lili Yu, Liang Luo, Srinivasan Iyer, Ning Dong, Chunting Zhou, Gargi Ghosh, Mike Lewis, Wentau Yih, Luke Zettlemoyer, and Xi Victoria Lin. Mixtureof-Transformers: A sparse and scalable architecture for *Transactions on Ma-* multi-modal foundation models. *chine Learning Research*, 2025. 2, 3

\[18\] Bo Liu, Yifeng Zhu, Chongkai Gao, Yihao Feng, Qiang Liu, Yuke Zhu, and Peter Stone. LIBERO: Benchmarking knowledge transfer for lifelong robot learning. *Ad-* *vances in Neural Information Processing Systems*, 36:

44776–44791, 2023. 2, 4

\[19\] Fulong Ma, Daojie Peng, Wenjun Yue, Jiahang Cao, Bintao Wang, Qiang Zhang, and Jun Ma. GeoSem- WAM: Geometry-and semantic-aware world action models. *arXiv preprint arXiv:2606.03188*, 2026. 1, 5, 9

\[20\] Yichao Shen, Fangyun Wei, Zhiying Du, Yaobo Liang, Yan Lu, Jiaolong Yang, Nanning Zheng, and Baining Guo. VideoVLA: Video generators can be generalizable robot manipulators. In *Advances in Neural Information* *Processing Systems*, pages 95597–95621, 2025. 1, 9

\[21\] Mohit Shridhar, Lucas Manuelli, and Dieter Fox. Perceiver-Actor: A multi-task transformer for robotic manipulation. In *Conference on Robot Learning*, pages 785–799. PMLR, 2023. 2, 9

\[22\] Yang Tian, Sizhe Yang, Jia Zeng, Ping Wang, Dahua Lin, Hao Dong, and Jiangmiao Pang. Predictive inverse dynamics models are scalable learners for robotic manipulation. In *International Conference on Learning Repre-* *sentations*, 2025. 9

\[23\] Jianyuan Wang, Minghao Chen, Shangzhan Zhang, Nikita Karaev, Johannes Sch ̈onberger, Patrick Labatut,

Piotr Bojanowski, David Novotny, Andrea Vedaldi, VGGT-Ω. *arXiv preprint* and Christian Rupprecht. *arXiv:2605.15195*, 2026. 2, 8, 13

\[24\] Hongtao Wu, Ya Jing, Chilam Cheang, Guangzeng Chen, Jiafeng Xu, Xinghang Li, Minghuan Liu, Hang Li, and Tao Kong. Unleashing large-scale video generative pre-training for visual robot manipulation. In *International* *Conference on Learning Representations*, 2024. 9

\[25\] Tianyu Xin, Wanqi Zhong, Bowen Hu, Zhangchi Guo, Lijie Wang, Yiming Wang, Haoran Liao, Heyang Yu, Xiaoyu Tian, Zhiding Yu, et al. PrismWAM: Decoupling state representations in world action models. *arXiv* *preprint arXiv:2610.26564*, 2026. 9

\[26\] Haofei Xu, Rundi Wu, Philipp Henzler, Nikolai Kalischek, Michael Oechsle, Fabian Manhardt, Marc Pollefeys, Andreas Geiger, Federico Tombari, and Michael Niemeyer. PointDiT: Pixel-space diffusion *arXiv preprint* for monocular geometry estimation. *arXiv:2607.02515*, 2026. 2, 3, 9

\[27\] Yuan Xu, Yixiang Chen, Qisen Ma, Jiabing Yang, Peiyan Li, Kai Wang, Jianhua Yang, Jianlou Si, Jun Huang, Jing Liu, et al. Relational geometry forcing for world action models. *arXiv preprint arXiv:2610.29282*, 2026. 1, 5, 9

\[28\] Lishan Yang, Wenxuan Song, Xi Wang, Pingyue Sheng, Zheng Fang, Ziyang Zhou, Junjie He, Haodong Yan, Jiayi Chen, Nan Sun, et al. 4D-WAM: Infusing spatiotemporal awareness into world action models through trajectory fields. *arXiv preprint arXiv:2608.08023*, 2026. 1, 5, 6, 9

\[29\] Seonghyeon Ye, Yunhao Ge, Kaiyuan Zheng, Shenyuan Gao, Sihyun Yu, George Kurian, Suneel Indupuru, You Liang Tan, Chuning Zhu, Jiannan Xiang, et al. *arXiv* World action models are zero-shot policies. *preprint arXiv:2602.15922*, 2026. 1, 9

\[30\] Tianyuan Yuan, Zibin Dong, Yicheng Liu, and Hang Zhao. Fast-WAM: Do world action models need *arXiv* *preprint* test-time future imagination?

*arXiv:2603.16666*, 2026. 1, 4, 5, 6, 9

\[31\] Yanjie Ze, Gu Zhang, Kangning Zhang, Chenyuan Hu, Muhan Wang, and Huazhe Xu. 3D diffusion policy: Generalizable visuomotor policy learning via simple 3D representations. *arXiv preprint arXiv:2403.03954*, 2024. 9

\[32\] Jianjun Zhang, Jian Zhu, Taiyi Su, Chong Ma, Zitai Huang, Yi Xu, and Hanli Wang. Learning 4D geometric priors for inference-efficient world action models. *arXiv* *preprint arXiv:2607.05468*, 2026. 1, 5, 9

\[33\] Zijian Zhang, Yuqing Jiang, Weitao Zhou, Minglei Li, Jinhao Zhang, Yao Mu, Xiaofan Li, Hao Zhao, and Haibao Yu. GaussianWAM: Distilling geometry and semantics from 3D gaussian fields into world-action models. *arXiv preprint arXiv:2608.24714*, 2026. 2

\[34\] Jinliang Zheng, Jianxiong Li, Zhihao Wang, Dongxiu Liu, Xirui Kang, Yuchun Feng, Yinan Zheng, Jiayin Zou, Yilun Chen, Jia Zeng, et al. X-VLA: Softprompted transformer as scalable cross-embodiment vision-language-action model. In *International Confer-* *ence on Learning Representations*, pages 60580–60606, 2026. 5

\[35\] Chuning Zhu, Raymond Yu, Siyuan Feng, Benjamin Burchfiel, Paarth Shah, and Abhishek Gupta. Unified world models: Coupling video and action diffusion for pretraining on large robotic datasets. In *Proceedings of* *Robotics: Science and Systems*, 2025. 9

## Appendix

## Appendix Contents

## A. Simulation Setup and Analysis

A.1. Training Details . . . . . . . . . . . . . . . .

A.2. Evaluation Details . . . . . . . . . . . . . . .

A.3. Setup for the Ten-Task Ablation . . . . . . . .

A.4. Analysis of VGGT-ΩDepth Errors . . . . . . 13

## B. Real-World Experimental Setup

B.1. Data Collection . . . . . . . . . . . . . . . . 13

B.2. Two-Stage Training and Deployment Inputs . . 15

B.3. Evaluation and Robustness Protocols . . . . . 16

## A. Simulation Setup and Analysis

**A.1. Training Details**

The LIBERO and RoboTwin 2.0 demonstration files we

used for training lack the depth observations required

for XYZ supervision. We replayed these demonstra-

tions in their respective simulators to record paired RGB

and depth images and the intrinsics and extrinsics of

each camera. In LIBERO, we discarded trajectories that

failed to complete the task during replay. We back-project each depth image using the intrin-

sics of its camera. The resulting XYZ point map stays

in that camera’s coordinate frame rather than a shared

world frame. Across LIBERO, RoboTwin 2.0, and the

G1 robot experiments, we use the same per-camera nor-

malization rule: each valid point p from camera c is nor-

malized as (p −µc)/sc. Here µc is the centroid of the

valid points and sc is their mean Euclidean distance to

that centroid. All three axes use the same scale. We esti-

mate these statistics offline, weighting episodes equally,

and hold them fixed during training. Invalid points are

set to zero and excluded from the geometry loss.

**Geometry flow matching loss.** Geometry DiT pre-

dicts the clean coordinatesˆ︁Gi rather than a velocity.

Along the linear path in Eq. (1), the corresponding ve-

locity residual is (ˆ︁Gi −Gi)/(1 −τ). We therefore

weight the mean squared error over valid XYZ coor-

dinates by wv/(1 −τ)2, where wv is the scheduler’s

velocity-loss weight at the sampled noise level. For the main simulation experiments, we adopt the

Fast-WAM-Joint architecture and train AuxGeoWAM

directly on each benchmark’s demonstrations. We do

not initialize from a trained Fast-WAM-Joint checkpoint

or any other pretrained robot policy. We train for 30,000

steps and decay the learning rate from 10−4to 10−6

with a cosine schedule. The global batch size is 128

for LIBERO and 1,024 for RoboTwin 2.0. In the joint

mask (Fig. 3, left), V0 and V1, V2 represent the current

(F0) and future (F+) video blocks in Fig. 2, respectively.

The current video block attends only to itself; each fu-

ture video block attends to all video blocks. The action

chunk A attends to all video blocks and itself, but not to

geometry.

**Geometry DiT initialization.** In the 30k-step exper-

iments on both LIBERO and RoboTwin 2.0, we ini-

tialize the Geometry DiT backbone from the pretrained

Wan2.2 Video DiT, matching blocks one to one. We

copy weights of matching shape and linearly interpo-

late weights whose shapes differ. The XYZ patch em-

bedding and output head retain their own initial values.

After initialization, the two branches do not share pa-

rameters.

**A.2. Evaluation Details**

For the AuxGeoWAM results in Table 2, the policy uses

10 denoising steps to predict each 32-action chunk. On

RoboTwin 2.0, it executes all 32 actions before replan-

ning; on LIBERO, it executes only the first 10. Evalua-

tion trial counts follow the respective benchmark pro-

tocols. At evaluation, the auxiliary geometry branch

and its dedicated projections are removed, preserving

the backbone’s original observation inputs and inference

procedure. We evaluate the LIBERO-trained policy on LIBERO-

Plus without additional training or adaptation and re-

port the unweighted mean success rate across the seven

perturbation categories. In our separate RoboTwin 2.0

generalization experiment (Table 4), we train on Clean

demonstrations only. We evaluate without adaptation in

both Clean and Random scenes, running 100 trials per

task in each condition (Fig. S1).

## Clean

## Random

Place can

in basket

Press

stapler

Figure S1. **Clean and Random scenes on RoboTwin 2.0.**

Each row shows the initial head-camera views from separate

demonstrations with the same task and recorded seed. These

examples illustrate the conditions in Tab. 4.

**A.3. Setup for the Ten-Task Ablation**

To limit the computational cost of the ablation in

Table 5, we selected ten RoboTwin 2.0 tasks on

which Fast-WAM reported relatively low success rates

(Tab. S1). We trained all six variants on this subset

for five epochs (7,000 steps) with a global batch size of

1,024 and a cosine learning-rate schedule from 10−4to

10−6. We evaluated each variant under both Clean and

Random conditions. These runs are separate from the

30,000-step main experiments.

Table S1. **RoboTwin 2.0 tasks used in the ablation.** Task

identifiers follow the benchmark.

Task ID Task description

open\_microwave Open the microwave door.

hanging\_mug Hang a mug on the mug rack.

turn\_switch Toggle the switch.

move\_stapler\_pad Move the stapler onto the pad.

place\_can\_basket Put the can in the basket, then lift the basket.

stack\_bowls\_three Stack three bowls.

pick\_diverse\_bottles Pick up one bottle with each arm and move each bottle to its target.

place\_mouse\_pad Place the mouse on the mouse pad.

place\_object\_basket Put the object in the basket, then lift the basket.

put\_object\_cabinet Open the cabinet drawer and place the object inside.

**A.4. Analysis of VGGT-**Ω**Depth Errors**

In a separate diagnostic from the ten-task policy ablation

in Sec. 3.6, we compare VGGT-Ω\[23\] depth predictions

with simulator ground truth across all 50 RoboTwin 2.0

tasks (Tab. S2). The evaluation covers 27,500 trajecto-

ries and 145,213 three-frame windows (13,213 Clean;

132,000 Random). We evaluate at the policy’s RGB in-

put resolutions: 256×320 for the head and 128×160 for

each wrist. We use only pixels in the all valid mask;

no frame was excluded for insufficient valid pixels. Each window contains nine depth maps (three cam-

eras at three time steps). We align the same predictions

in three ways: one scale per map, one per camera over

time, or one for all nine maps from the same forward

pass at a given resolution. Each scale is the median ratio

of ground-truth to predicted depth over valid pixels in

its group. For each split and camera, we compute errors

within each frame, then average frames within each tra-

jectory, trajectories within each task, and finally the 50

Table S2. **VGGT-**Ω**depth errors on all 50 RoboTwin 2.0**

**tasks.** Per-frame alignment fits a separate scale to each depth

map. The last two columns instead share a scale across three

time steps, either within each camera or across all three cam-

eras. Lower is better.

Shared-scale AbsRel (%)

Per-frame alignment

RMSE AbsRel MAE

Split View (%) (mm) (mm)

Per-view All-view window window

Clean Head 6.98 50.8 76.4 7.08 18.94 Left wrist 17.76 50.2 81.4 22.24 84.49 Right wrist 21.50 64.5 107.6 25.62 77.13

Random Head 4.52 29.3 54.3 4.60 8.14 Left wrist 17.65 46.3 78.1 21.19 51.17 Right wrist 18.48 51.1 90.7 21.62 55.11

tasks, weighting each level equally. For RMSE, we take

the square root before averaging frames. Even with a separate scale per frame, wrist depth has

a mean absolute error of 4.63–6.45 cm across cameras

and splits. Absolute relative error (AbsRel) is higher for

either wrist than for the head on both splits. Requiring

a single scale across cameras and time further increases

wrist AbsRel: on Clean, from 17.76% to 84.49% for the

left wrist and from 21.50% to 77.13% for the right. This

increase occurs on all 50 Clean tasks for both wrists; on

Random it occurs on 49 of 50 tasks for the left wrist

and all 50 for the right. These aligned depth errors indi-

cate that wrist predictions are less accurate and that the

views do not consistently share a scale. The discrepancy

between the depth predicted from VGGT-Ω’s features

and the simulator ground truth thus provides an indirect

indication of how faithfully those features encode scene

geometry.

## B. Real-World Experimental Setup

**B.1. Data Collection**

Stage 1 uses 3,712 single-instruction episodes: 1,975

from Supermarket and 1,737 from PickPlace. All but

two of the Supermarket episodes have complete head-

camera depth. These 1,973 episodes (999 pickup and

974 placement) form the stage 2 training set (Tab. S3).

We count pickup and placement segments separately.

Because the two segments of a demonstration are not

always retained together, these counts do not give the

number of complete demonstrations. The four evaluation products have the same desti-

nation, a felt bag, but differ in shape, pose, and pack-

aging. Their approximate dimensions (length × width

× height, in cm) are 16 × 6 × 3.5 for the juice bottle,

## (a) One instruction over time

## (b) RGB inputs and training-only geometry

## Policy visual inputs

## Head RGB

## Left-wrist RGB

## (c) Left-arm placement from three views

## Head RGB

## Left-wrist RGB

*“Pick up the metal spatula with the left arm”*

*“Pick up the bottled grape juice with the right arm”*

## Training-only target

## Right-wrist RGB

## Head XYZ point map

*“Place the tennis ball into the pink bowl with the left arm”*

## Right-wrist RGB

Figure S2. **Real-world training examples.** Each row shows a different training episode, not an evaluation rollout. (a) Four evenly

spaced head-camera frames show the left arm picking up a metal spatula. (b) During a right-arm grape-juice pickup, the three

RGB views are policy inputs; the head-camera XYZ map is a training-only target. Red, green, and blue encode X, Y , and Z,

respectively; black marks invalid pixels. (c) Three RGB views from the same time step show the left gripper holding a tennis ball

during placement into a pink bowl.

**Self-collected real-world training data.**

Table S3. The

second-stage set is a subset of the first-stage training set. The

last row counts distinct instruction texts, not tasks.

Item Stage 1 Stage 2

Supermarket (complete head depth) 1,973 1,973

Remaining episodes 1,739 0

Total episodes 3,712 1,973

Processed frames 544,896 215,045

Distinct instruction texts 940 8

22 × 15 × 5 for the green potato chip bag, 11 × 6 × 5

for the mango, and 20 × 15 × 6 for the yellow candy

bag. For the candy bag, 6 cm is the height at its taller

side. The juice bottle can stand upright or lie flat; in the

latter pose, the gripper must approach close to the table-

top while maintaining clearance. The mango presents

a curved grasping surface, and the candy packaging is

stiffer than the chip bag. Each of the four grocery products has two right-arm

instructions: one for pickup and one for placement in

the felt bag (Tab. S4; Fig. S3(a)). The additional Pick-

Place episodes cover other objects, both arms, and place-

ments into a bowl or a box (Fig. S3(b)). For example,

Fig. S2(a) follows the left arm as it picks up a metal

spatula.

Table S4. **Language instructions for the four real-world evaluation tasks.** For each product, the operator issues the placement

instruction only after a successful pickup.

## Product

## Language instruction

## Bottled grape juice

Pick up the bottled grape juice with the right arm

Place the bottled grape juice into the felt bag with the right arm

## Green potato chip bag

Pick up the green potato chip bag with the right arm

Place the green potato chip bag into the felt bag with the right arm

## Mango

Pick up the mango with the right arm

Place the mango into the felt bag with the right arm

## Yellow bag of candy

Pick up the yellow bag of candy with the right arm

Place the yellow bag of candy into the felt bag with the right arm

## (a) In-domain grocery tasks

## Bottled grape juice

## Green chip bag

Right arm · Place in felt bag

Right arm · Pick up

## (b) Additional PickPlace tasks

## Whisk

## Rubber duck

Left arm · Pick up

Right arm · Pick up

## Rubik's cube

## Facial cleanser

Left arm · Pick up

Right arm · Pick up

## Mango

## Yellow candy bag

Right arm · Pick up

Right arm · Place in felt bag

## Striped towel

## Mini basketball

Left arm · Pick up

Right arm · Pick up

## Tennis ball

## Blue block

Left arm · Place in pink bowl

Right arm · Place in cardboard box

Figure S3. **Task diversity in the real-world training data.** (a) Pickup or placement instructions for the four in-domain grocery

products. (b) Eight additional PickPlace examples with different objects, arms, and placement targets. Each panel shows one head-

camera frame from a distinct training episode. Labels summarize the recorded instruction, not the outcome.

**B.2. Two-Stage Training and Deployment Inputs**

The G1 recordings contain RGB images from the

head and both wrist cameras, language instructions,

end-effector poses for both arms, and gripper trajec- All three policies—π0.5, LingBot-VA, and

tories.

AuxGeoWAM—use all three RGB views during train-

ing and deployment, regardless of which arm performs

the task. For geometry supervision, we use only the

measured head-camera depth. We process the RGB-

aligned depth with LingBot-Depth and back-project it

using the head-camera intrinsics to obtain XYZ targets

in the head-camera coordinate frame. Neither wrist cam-

era supplies a depth target. Figure S2(b) shows the three

RGB inputs and the corresponding head-camera XYZ

target for a right-arm pickup; panel (c) shows the three

RGB views during a left-arm placement. LingBot-VA and AuxGeoWAM start from the same

pretrained LingBot-VA backbone, while π0.5 starts from

its own pretrained checkpoint. In stage 1, we train

all three policies on the full set of 3,712 episodes for

10,000 steps using their original objectives, without aux-

iliary geometry supervision. In stage 2, we fine-tune

all three policies for another 10,000 steps on the 1,973-

episode Supermarket subset. Only AuxGeoWAM uses

the depth in this stage: its Geometry DiT denoises the

head-camera XYZ targets. Both stages use a learning

rate of 10−5and a global batch size of 128. During

training with the LingBot-VA backbone, we sample the

causal attention window W from 4 to 64. It bounds the

distance between query and key phase indices: chunk i

has video phase 2i and action phase 2i + 1. At deployment, we remove the auxiliary geometry

branch and run AuxGeoWAM using LingBot-VA’s orig-

inal inference procedure. The policy takes the three

RGB views, the current language instruction, and the

robot state as input; no depth images or XYZ point maps

are required.

**B.3. Evaluation and Robustness Protocols**

Unlike the single-instruction training episodes, each

evaluation trial consists of two sequential right-arm in-

structions for the same product: pickup and placement

(Tab. S4). The operator issues the placement instruction

only after a successful pickup; a failed grasp cannot be

retried within the trial. In the Clean setup, the tabletop is 74 cm above the

floor and the robot is positioned 50 cm from the table.

Before each trial, we reset the waist pitch to 30◦, waist

lift to 0.25 m, head yaw to 0◦, and head pitch to 25◦, and

command both grippers to open (target value 0). We ran-

domize the initial object positions and orientations using

the same procedure for all three policies. For example,

the juice bottle may start upright or on its side.

**Scoring and success criteria.** A human evaluator

scores each trial from 0 to 3. The robot earns one point

for approaching or attempting to grasp the instructed

product, one additional point for grasping and lifting it,

and a final point for placing it in the felt bag. Points

are awarded in order and only for the correct product.

The first point requires neither contact nor a success-

ful grasp. For each task, *Score* is the mean cumulative

score across all trials, including failures. Full-task suc-

cess rate (*SR*) is the percentage of trials in which the

robot picks up the instructed product and places it in the

felt bag. Figure 5(c) reports both metrics, with the four

tasks weighted equally.

**Tabletop perturbations.** We evaluate the same poli-

cies without retraining under two separate tabletop per-

turbations (Fig. 6(a)). In the height test, we lower the

tabletop from 74 to 68 cm. In the texture test, we keep

it at 74 cm and randomize the surface across trials. For

each policy, we conduct 20 trials per product in each

condition, for a total of 80 trials per condition. In the

texture test, the 20 trials for each product are distributed

across all five textures. Both tests use the same full-

task success criterion as Clean. Figure 6(b) reports per-

product success rates and an overall rate pooled over the

80 trials.
