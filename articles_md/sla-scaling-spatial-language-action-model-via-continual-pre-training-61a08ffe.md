---
title: "SLA: Scaling Spatial-Language-Action Model via Continual Pre-training"
source: "Hugging Face Daily & Monthly Papers"
source_id: "huggingface-papers"
category: "paper"
url: "https://arxiv.org/pdf/2611.08373"
author: ""
published: "2026"
fetched_at: "2026-12-17T10:34:44+00:00"
tags: []
---

# SLA: Scaling Spatial-Language-Action Model via Continual Pre-training

_Original: https://arxiv.org/pdf/2611.08373_

**Fuhao Li**1,∗, **Wenxuan Song**1,∗,†, **Qizhou Huang**1, **Ziyang Zhou**1, **Jingbo Wang**1, **Junwu E**1, **Pengwei Wang**3, **Yan Wang**4, **Shunbo Zhou**2, **Haoang Li**1,B

1The Hong Kong University of Science and Technology (Guangzhou), 2OLA Dimensions, 3Beijing Academy of Artificial Intelligence, 4Tsinghua University ∗Equal Contribution, †Project Lead, BCorresponding Author

Reliable robotic manipulation requires both semantic understanding and precise control in threedimensional space. However, vision-language-action (VLA) foundations largely inherit visual representations from 2D vision-language pre-training, while spatial supervision is often introduced only during task-specific adaptation. Developing spatial understanding as a transferable foundation-model capability therefore calls for learning from broader robot experience. We present SLA, a Spatial- Language-Action Model that scales implicit spatial alignment to continual pre-training and maintains it during downstream post-training. Initialized from a pretrained π0.5 policy, SLA jointly optimizes action prediction and alignment between intermediate visual embeddings and spatial representations from a frozen 3D perception model. We curate and unify heterogeneous robot datasets to support spatial learning across diverse embodiments, tasks, and scenes. To accommodate this diversity, we introduce feature-dependent gates that adaptively aggregate visual embeddings from multiple VLA layers for spatial supervision. The teacher further exploits partially available depth and camera calibration alongside RGB observations, enabling effective use of heterogeneous geometric annotations. Probabilistic state dropout encourages reliance on visual cues and mitigates overfitting to demonstration trajectories. All auxiliary components are used only during training, allowing direct reuse of pretrained VLA weights and preserving the original inference architecture. Extensive evaluations demonstrate that SLA achieves state-of-the-art performance on RoboDojo-Real, RoboTwin 2.0 under the Clean2Random setting, RoboCasa-Panda, and LIBERO-Plus, highlighting its strong generalization and downstream data efficiency. Across eight real-world deployment conditions, SLA further improves the average success rate over π0.5 by 24.0 percentage points.

GitHub **Code:** Project Website **Project Page:**

**Figure 1** SLA unifies heterogeneous robot data, aligns intermediate visual embeddings with frozen 3D features during training, and improves benchmark and real-world manipulation performance.

## Contents

## 1 Introduction

## 2 Related Work

2.1 VLA Foundation Models . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 2.2 3D VLA Models . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 2.3 Continual Pre-training . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

## 3 Methodology

3.1 Motivation . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 3.2 Model . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 3.2.1 Model Architecture . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 3.2.2 External Spatial Supervision . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 3.2.3 Adaptive Layer Selection . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 3.2.4 State Dropout . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 3.3 Data . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 3.3.1 Data Sources . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 3.3.2 Data Processing . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

## 4 Experiments

4.1 Experimental Setup . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 4.2 Implementation Details . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 4.3 Comparisons with State-of-The-Art Methods . . . . . . . . . . . . . . . . . . . . . . . . . . . 4.3.1 LIBERO-Plus . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 4.3.2 RoboTwin . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 4.3.3 RoboCasa-Panda . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 4.3.4 RoboDojo-Real . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 4.4 Performance Analysis . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 4.4.1 Data Scaling Trend . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 4.4.2 Adaptive Layer Selection . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 4.4.3 State Dropout . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 4.4.4 Rotation Representation . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 4.4.5 Camera Calibration . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 4.5 Comparisons on Real-world Deployment . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 4.5.1 Real-world Tasks . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 4.5.2 Results . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

## 5 Conclusion

## References

## A Additional Results

A.1 Per-task Results on RoboTwin 2.0 Benchmark . . . . . . . . . . . . . . . . . . . . . . . . . . .

A.2 Per-task Results on RoboCasa-Panda Benchmark . . . . . . . . . . . . . . . . . . . . . . . . .

A.3 Per-task Results on RoboDojo-Real Benchmark . . . . . . . . . . . . . . . . . . . . . . . . . .

A.4 RoboDojo-Sim Benchmark . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

## B Memory Mechanism

B.1 Memory Construction . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

B.2 Memory Encoding . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

B.3 Training and Inference . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

## 1 Introduction

The development of robotic manipulation hinges on integrating semantic reasoning with accurate physical

control in the 3D real world. Recently, vision-language-action (VLA) models (Black et al., 2025; Intelligence,

2025; Yuan et al., 2026a; Team et al., 2026b; Liu et al., 2026b; Bu et al., 2025; Song et al., 2026), capable of

instruction following and robotic action execution, have attracted significant attention. By combining the

pretrained vision-language model (VLM) with action experts learning on diverse robot demonstrations, these

models offer a promising foundation for general-purpose manipulation. However, successful manipulation

requires not only recognizing objects and understanding instructions but also executing precise actions in

the 3D physical world. Typical 2D VLA foundation models inherit knowledge from VLMs pretrained on

2D image–text pairs and learn robot control without explicitly incorporating 3D physical knowledge during

pre-training. This limits their reliability in scenes that demand fine-grained spatial reasoning.

A direct approach to improving spatial understanding is to introduce 3D modalities during post-training on

top of a pretrained 2D VLA foundation model. Several approaches (Li et al., 2026a; Sun et al., 2025; Li

et al., 2026c) use depth maps or point clouds obtained from depth cameras or other 3D sensors, encode their

geometric information, and feed it into the VLM backbone or action head. However, some limitations make it

difficult to develop a universal and scalable 3D strategy for this paradigm: (1) Reliable 3D sensor data is hard

to acquire, as measured depth maps and point clouds can be noisy or incomplete. (2) Robotic sensors vary in

types, positions, and calibration status, which introduces substantial heterogeneity into the data. (3) Portions

of existing large-scale robot datasets (O’Neill et al., 2024; Wu et al., 2025b; Lee et al., 2026; Walke et al.,

2023; Brohan et al., 2022) do not include depth information, which limits the potential of scaling.

To address these questions, Spatial Forcing (Li et al., 2025a) has propose a implicit 3D representation alignment

strategy to enbow 2D VLA with spatial intelligence without explicit demand of depth information. However,

Spatial Forcing still concentrate on post-training, leaving spatial competence as a task-specific add-on and

limiting the development of scalable 3D VLA foundation models with transferable spatial understanding.

Recently, continual pre-training has been widely adopted as a means of developing specific capabilities at

scale while preserving the knowledge acquired during foundation model pre-training (Yu et al., 2026; Guo

et al., 2026b). Motivated by this approach, we propose to build on the strong 2D foundation model and

develop spatial understanding through continual pre-training, laying the foundation for subsequent adaptation.

We therefore propose **SLA**, a robotic foundation model with generalized spatial understanding capabilities

developed through implicit representation alignment during both continual pre-training and post-training.

Intuitively, action generation is conditioned on visual and linguistic representations, making the spatial content

of visual tokens directly relevant to action. Higher-quality visual tokens that contain richer spatial information

can facilitate generating more precise manipulation actions. Inspired by this, we align the intermediate visual

embeddings of the VLA with external spatial representations extracted from a frozen 3D perception foundation

model. This spatial alignment objective complements the standard action-learning objective, encouraging the

policy to internalize geometric information in the representations used for action prediction. Crucially, this

supervision requires no changes to the pretrained VLA architecture or the action-generation head. We can

therefore initialize the policy directly from the pretrained π0.5 foundation (Intelligence, 2025) and continue

training from its learned robotic knowledges. This architectural compatibility allows spatial supervision to

shape the foundation model while retaining access to the general knowledge encoded in its pretrained weights.

Technically, to support continual pre-training across heterogeneous robot data, we combines a unified training

corpus. We curate multiple large-scale public datasets covering diverse embodiments, tasks, scenes, and visual

appearances, and unify their state and action annotations through consistent end-effector representations

and coordinate conventions. This processing provides a common basis for learning how different robots act

in space. The resulting visual diversity also makes a single manually chosen alignment layer restrictive: a

certain intermediate visual layer of VLA models suited to one domain data may not be equally suitable for

another. We therefore develop adaptive layer selection mechanism, using feature-dependent gates to aggregate

visual embeddings from multiple VLA layers for spatial supervision. In addition, we adopt OmniVGGT (Peng

et al., 2025) as the external 3D perception foundation to exploit partially available camera calibrations and

depth annotations alongside RGB images. We further introduce probabilistic state dropout during training

to mitigate overfitting to demonstration trajectories and encourage the policy to make better use of visual

cues, thereby improving generalization. After continual pre-training, we retain spatial alignment during

post-training to adapt the resulting foundation model to specific down-streaming tasks. The teacher, alignment

projector, and layer-selection gates are used only during training. At deployment, the policy retains its original

inference architecture without requiring the external perception model, alignment projector, or layer-selection

gates.

Extensive evaluations across three public simulation benchmarks, one public real-world benchmark, and

eight real-world deployment conditions are conducted to demonstrate the effectiveness of our SLA. On

LIBERO-Plus (Fei et al., 2025), it achieves an overall success rate of 87.4% under diverse observation,

language, and scene perturbations, outperforming the compared baselines. On RoboTwin 2.0 (Chen et al.,

2025a), training on clean demonstrations yields a 72.3% success rate in the Clean2Random setting and a

79.2% average across Clean2Clean and Clean2Random, demonstrating generalization beyond the training

conditions. On RoboCasa-Panda (Nasiriany et al., 2024), SLA achieves 68.4% success with only 50 downstream

demonstrations per task, exceeding compared policies trained with 300–3,000 demonstrations per task. On

RoboDojo-Real (Chen et al., 2026b), a single policy adapted across three embodiments achieves 33.9%

overall success, compared with 12.8% for π0.5, supporting its applicability to real robot manipulation. Our

eight deployment conditions further examine bimanual coordination, spatial and dynamic generalization,

few-shot cross-embodiment adaptation, and instruction following. SLA achieves the highest success rate

among the compared methods in every condition, averaging 83.8% and improving over π0.5 by 24.0 percentage

points. Controlled data-scaling experiments further show that applying spatial alignment in both training

stages outperforms either single-stage alternative at every tested data proportion. Together, these results

support developing spatial understanding during continual pre-training and stengthen it during downstream

adaptation.

Our contributions are summarized as follows:

• We introduce SLA, a robotic foundation model that implicitly enforces the integration of visual embeddings in VLAs with external spatial representations.

• We extend SLA to continual pre-training on a carefully curated and unified corpus of public robot datasets, developing a spatially informed foundation model.

• We apply SLA training principle during downstream post-training and demonstrate strong benchmark performance, together with bimanual coordination, spatial and dynamic generalization, few-shot cross-embodiment adaptation, and instruction following.

## 2 Related Work

### 2.1 VLA Foundation Models

VLA foundation models learn generalist manipulation policies from large, diverse datasets and adapt them to

downstream tasks. Cross-embodiment datasets (O’Neill et al., 2024; Walke et al., 2023; Brohan et al., 2022;

Wu et al., 2024; Fang et al., 2024; Allshire et al., 2026; Jiang et al., 2026) have accelerated this development.

OpenVLA (Kim et al., 2024), π0 (Black et al., 2025), RDT-1B (Liu et al., 2024), and GR00T N1 (Bjorck

et al., 2025) learn language-conditioned action prediction from robot demonstrations, while GR-2 (Cheang

et al., 2024) combines large-scale video pre-training with policy learning on robot trajectories. To improve

task understanding, RT-H (Belkhale et al., 2024) and π0.5 (Intelligence, 2025) adopt language-conditioned

task hierarchies, whereas MolmoAct (Lee et al., 2026) and MolmoAct2 (Fang et al., 2026) incorporate action

reasoning into robot control. RT-2 (Brohan et al., 2023), π0.5, and Xiaomi-Robotics-0 (Cai et al., 2026b) also

co-train on robot and vision-language data to support semantic generalization and instruction following. The

scarcity of teleoperated robot data has further motivated alternative sources of supervision. HumanScale (Ma

et al., 2026) investigates pre-training on egocentric human videos followed by adaptation with robot data.

Separately, the Universal Manipulation Interface (UMI) (Chi et al., 2024) enables portable demonstration

collection using handheld grippers without requiring robots at collection sites. RDT2 (Liu et al., 2026a)

and Xiaomi-Robotics-1 (Team et al., 2026b) exploit UMI data to expand training scale and coverage of

environments and tasks. These advances support generalist action learning, but data scaling alone does not

specify how geometric representations should be supervised during pre-training. Our complementary goal

is to develop 3D spatial understanding in an existing VLA foundation model through spatially supervised

continual pre-training.

**2.2** **3D VLA Models**

Existing 3D VLA methods introduce geometry through explicit inputs, feature fusion, or representation

supervision. PointVLA (Li et al., 2026a) and GeoVLA (Sun et al., 2025) integrate point cloud features

into action prediction. BridgeVLA (Li et al., 2026c) projects 3D observations into multi-view images;

and FALCON (Zhang et al., 2025) extracts geometric tokens from spatial foundation models for fusion

within the action head. These approaches still require additional geometric input extraction at deployment.

Another works use training-time supervision to encode spatial structure in internal policy representations.

ROCKET (Sun et al., 2026) explores multilayer spatial alignment, VEGA (Wang et al., 2026a) supervises visual

encoder outputs, and Mind-VLA (Ding et al., 2026) introduces instruction-aware alignment of target-object

representations. Such approaches emphasize adding 3D capabilities during post-training on top of generic

2D VLA pre-training (Intelligence, 2025; Bu et al., 2025; Kim et al., 2025), leaving spatial understanding

as a supplementary capability rather than establishing a scalable 3D-aware foundation. Recent studies

incorporate geometry into pre-training through egocentric spatial embeddings (Qu et al., 2025), egocentric

3D annotations (Feng et al., 2026), and object pose estimation (Lin et al., 2026). However, these 3D-aware

pre-training efforts remain relatively limited in scale compared with large-scale 2D VLA pre-training. In

contrast, we build on pretrained 2D VLA through continual pre-training to develop generalizable 3D-aware

foundation models.

### 2.3 Continual Pre-training

Continual pre-training extends the domain capabilities of existing foundation models through further large-

scale pre-training, providing a basis for downstream adaptation. Early studies (Lee et al., 2020; Alsentzer

et al., 2019; Araci, 2019; Chalkidis et al., 2020; Gururangan et al., 2020) focus on adapting to domain-specific

data distributions. Llemma (Azerbayev et al., 2024) strengthens mathematical reasoning through continual

pre-training on mathematical text and code. AgentFounder (Su et al., 2026b) uses diverse reasoning and

action data to establish a foundation for agent capabilities before post-training. Recent efforts extend this

paradigm to robotics: ET-VLA (Li and Peng, 2025) uses synthetic data for continual pre-training to transfer

existing VLAs to new embodiments, whereas AXIS (Zhao et al., 2026) investigates how policy performance

scales with data. These VLA efforts primarily focus on training data sources. In contrast, we use implicit

spatial alignment framework during continual pre-training to develop generalizable 3D spatial understanding

while preserving the pretrained VLA backbone architecture.

## 3 Methodology

SLA aims to develop a scalable 3D VLA foundation model through continual pre-training. Starting from

a pretrained 2D VLA backbone (Intelligence, 2025), we use external spatial representation supervision to

shape its visual representations while retaining its backbone and action-generation architecture. Section 3.1

motivates this approach, Section 3.2 presents the model and training mechanisms, and Section 3.3 describes

the continual-pre-training corpus and its unified processing.

### 3.1 Motivation

VLA models are built upon pretrained VLMs and generate actions through specialized designs for action

experts. A θ-parameterized VLM model employs multiple causal attention layers in an auto-regressive manner

to generate the next tokens, formed as xt ∼pθ(xt | x\<t), where {xt}T t=1denotes a sequence of tokens.

When adapted to VLA models, three modalities of information will be processed: vision, text, and action.

The vision modality consists of multi-view images captured by robots, which are transformed into N visual

tokens {xV t}N t=1through pretrained visual encoders such as DINOv2 (Oquab et al., 2023) or SigLIP (Zhai

et al., 2023). The text modality consists of task instructions, which are converted into M linguistic tokens

**Figure 2 Depth probing of the visual embeddings of VLAs.** Embeddings learned solely from 2D images without

alignment do not produce meaningful spatial structures. The aligned embeddings inherently contain rich spatial

information, leading to better performance in depth probing.

{xL t=1by a text tokenizer. Then, the VLA models generate K action tokens {xA t}M t}K t=1conditioned on the

preceding visual and linguistic tokens:

![Equation 1](assets/sla-scaling-spatial-language-action-model-via-continual-pre-training-61a08ffe/eq-01.png)

![Equation 2](assets/sla-scaling-spatial-language-action-model-via-continual-pre-training-61a08ffe/eq-02.png)

where L\[·, ·\] denotes the training loss (*e.g.* L1, L2, or cross-entropy loss), G denotes the trainable action expert

(*e.g.* multi-layer MLP or flow-matching head (Lipman et al., 2022)). Equation (1) illustrates that the visual

tokens as intermediate scene representations play a crucial role in generating action tokens and should be

supervised properly.

Since VLA models must capture 3D information and reason about the relative positions between robots

and objects to generate precise spatial movements, we hypothesize that the 3D information is implicitly

embedded within the visual embeddings of VLAs. Such embeddings would allow action tokens to acquire 3D

cues through the auto-regressive mechanism during inference.

To evaluate this hypothesis, we follow linear probing (He et al., 2020; Wu et al., 2025a) to conduct a lightweight

depth probing experiment. Specifically, we freeze all the parameters of a VLA model (Kim et al., 2025) and

only train a DPT head (Ranftl et al., 2021) to transform the visual embeddings of VLA to depth maps. This

enables us to quantify the richness of spatial information embedded in the VLA representation space. As

shown in Figure 2, the probing results show that visual embeddings learned solely from 2D images do not

produce meaningful spatial structures, suggesting a limited capacity of the model to encode 3D structure

information without explicit spatial input or guidance.

However, bridging this 3D physical gap through additional sensor inputs or depth-estimation modules would

change the architecture of the original 2D VLA foundation model and may disrupt the general knowledge

already acquired during its pre-training. We therefore seek a training strategy that reuses the existing VLA

architecture and pretrained parameters to unlock its generalizable understanding of the 3D physical world

through continual pre-training.

### 3.2 Model

#### 3.2.1 Model Architecture

Our main philosophy is to employ external supervision signals to supervise the visual tokens xV. To provide

the signals with rich spatial information, we first input a set of multi-view images I into a frozen external

3D perception foundation model f3D, which outputs pixel-level 3D representations f3D(I) for each image.

Available geometric annotations like camera parameters and depth images are also provided to this external

3D foundation model, as described in Section 3.2.2. Additionally, these spatial representations are augmented

with positional embeddings E to ensure that the supervised tokens preserve the critical spatial position order

during supervised training. We extract the final-layer representations of f3D(I) and bilinearly resample the

feature grids with positional embeddings to the VLA token resolution, obtaining a spatial target yi at each

visual token location: y

![Equation 3](assets/sla-scaling-spatial-language-action-model-via-continual-pre-training-61a08ffe/eq-03.png)

where R \[·\] denotes bilinear resampling to the VLA visual token resolution. For brevity, the available geometric

annotations like camera parameters are implicit in I.

To align the VLA’s per-pixel visual tokens with this external 3D perception foundation model, we first

process each VLA visual token xVwith layer normalization LN followed by a two-layer MLP to ensure

compatibility in feature dimension. Let(ℓ)xVdenote the VLA visual tokens after attention layer ℓof the

VLA’s vision-language backbone. The normalization and MLP parameters are shared across layers. As there

are multiple causal attention layers in the VLA model, visual tokens can be obtained after different layers.

We adaptively aggregate their projected features into z:

![Equation 4](assets/sla-scaling-spatial-language-action-model-via-continual-pre-training-61a08ffe/eq-04.png)

## z

![Equation 5](assets/sla-scaling-spatial-language-action-model-via-continual-pre-training-61a08ffe/eq-05.png)

![Equation 6](assets/sla-scaling-spatial-language-action-model-via-continual-pre-training-61a08ffe/eq-06.png)

where L is the number of VLA attention layers,(ℓ)gi is a token- and channel-wise gate, and ⊙denotes

element-wise multiplication. This fusion operator F \[·\] denotes the adaptive layer selection strategy, which is

detailed in Section 3.2.3.

Then we employ a cosine similarity score to maximize the alignment between the visual tokens of the VLA

and the external spatial representation signals. The alignment loss is

![Equation 7](assets/sla-scaling-spatial-language-action-model-via-continual-pre-training-61a08ffe/eq-07.png)

where S \[·, ·\] denotes cosine similarity and N is the number of visual tokens across views. The target yi

corresponds to the same view and image location as visual token zi. Gradients update the VLA, MLP

projector, and aggregation gates, while the external 3D perception model f3Dremains frozen.

The final training objective combines both the standard training loss for action generation and the 3D

foundation model alignment loss with a weighting factor α:

![Equation 8](assets/sla-scaling-spatial-language-action-model-via-continual-pre-training-61a08ffe/eq-08.png)

where α controls the spatial alignment strength. We instantiate SLA with the pretrained π0.5 policy (Intelli-

gence, 2025), whose action expert generates continuous action chunks through flow matching.

During inference, the VLA model trained in the SLA manner operates identically to the original VLA,

introducing no additional structures or computational overhead. The frozen 3D foundation model, alignment

projector, and adaptive layer gates are used only during training and are discarded at inference. Neither

depth maps nor camera calibration are required as additional policy inputs for inference.

#### 3.2.2 External Spatial Supervision

The external 3D perception foundation model f3Dprovides the spatial representations as alignment signals.

Apart from RGB image observations, some source datasets provide calibrated camera parameters and depth

images, while others provide only partial geometric annotations or none at all. Discarding these annotations

would leave useful geometric constraints unused, whereas requiring complete annotations would exclude

otherwise valuable demonstrations. Therefore, the external model should accommodate the uneven availability

of geometric annotations across the continual-pre-training corpus.

We adopt OmniVGGT (Peng et al., 2025) as the external spatial model. Built on VGGT (Wang et al., 2025),

it alternates frame-wise and cross-view attention to integrate local structure with relationships across images.

Its GeoAdapter encodes available camera intrinsics, extrinsics, and depth maps through separate camera and

depth branches, using placeholder tokens when annotations are missing. Stochastic multimodal fusion exposes

the model to different combinations of geometric inputs, including RGB-only observations. These mechanisms

combine visual evidence and arbitrary available geometric constraints in a unified latent representation. We

therefore argue that its backbone features contain sufficiently rich spatial information to serve as external

supervision for the VLA’s visual tokens.

#### 3.2.3 Adaptive Layer Selection

A heterogeneous pre-training corpus makes a fixed alignment layer a restrictive choice. Manually selecting a

single layer requires separate training experiments, and a layer selected for one data domain need not offer the

same balance of visual detail and task context in another. Differences in scenes, textures, and embodiments

motivate a mechanism that can adapt the contribution of each layer to the observed visual content.

Inspired by Gated Attention (Qiu et al., 2025), we learn a feature-dependent gate for every visual token at

every VLA transformer layer. Given the unprojected embedding(ℓ)xV i, the gate is

![Equation 9](assets/sla-scaling-spatial-language-action-model-via-continual-pre-training-61a08ffe/eq-09.png)

where Wg and bg are the learnable weight matrix and bias vector of the gate, respectively, and σ is the

element-wise sigmoid. These gate parameters are shared across layers. The fusion operator F in Equation (4)

uses these gates to weight the projected features and sums them across layers to obtain zi.

Through this mechanism, multi-layer VLA visual tokens can be supervised simultaneously, allowing different

visual cues like depth and channel informations contribute to a unified spatial representation. The gates belong

exclusively to the auxiliary training branch and introduce no additional policy computation at deployment.

#### 3.2.4 State Dropout

Spatial supervision is useful only when the policy learns to rely on visual evidence for control. Robot states

provide precise proprioceptive information, but can become shortcuts: a policy may associate particular states

with demonstrated trajectories instead of responding to visual changes in the scene (Lu et al., 2026; Zhao

et al., 2025). We apply state dropout to discourage this shortcut during both training stages. Independently

for each training sample, we randomly omit the entire state-token segment during tokenization; the instruction

and image tokens are retained. Together, our external spatial alignment and state dropout encourage the

model to encode scene geometry and to use visual observations when generating actions. This dropout is

disabled at inference when the normal state input is available.

### 3.3 Data

The quality and diversity of training data are fundamental to the generalization ability of VLAs. To build

a VLA model that generalizes well across embodiments, tasks, and environments, we carefully curate a

large-scale corpus for continual pre-training. Furthermore, we apply a unified data curation and preprocessing

pipeline to all sources to ensure consistent robot state and action annotations.

#### 3.3.1 Data Sources

The six source datasets summarized in Table 1 collectively contain approximately 1.7 million episodes and

14,330 hours of demonstrations.

*RoboCOIN* (Wu et al., 2025b) provides real-world bimanual manipulation demonstrations collected across

heterogeneous robotic platforms, adding variation in embodiment and observation configuration.

*AgiBot World Beta* (AgiBot-World-Contributors et al., 2025) offers a large collection of real-world manipulation

demonstrations with broad coverage of tasks and scenes. We retain its two-finger-gripper demonstrations

without mobile-base motion.

**Table 1** Overview of the source datasets for continual pre-training. Statistics refer to the source datasets before our

data selection and processing; task counts are summed across datasets.

Data source Episodes Tasks Hours

InternData-A1 (Tian et al., 2025) 630K

AgiBotWorld-Beta (AgiBot-World-Contributors et al., 2025) 168K RoboCasa365-Pretrain (Nasiriany et al., 2026) 630K RoboCOIN (Wu et al., 2025b) 183K DROID (Khazatsky et al., 2024) 95K MolmoAct (Lee et al., 2026) 7.9K

**Total** **1,713.9K** **1,504** **14,330**

*DROID* (Khazatsky et al., 2024) supplies demonstrations collected with Franka robots in varied real-world

environments. Demonstration quality and annotation precision vary somewhat. We include it for its single-arm

real-robot experience, which remains comparatively scarce in public datasets.

*InternData-A1* (Tian et al., 2025) provides synthetic manipulation trajectories generated by scripted policies,

which tend to produce regular, recurring motion patterns. We use its Split ALOHA, Lift2, and Franka subsets

for their rich variation in simulated scenes, assets, and textures, broadening visual coverage.

*MolmoAct* (Lee et al., 2026) contributes real-world franka demonstrations centered on a focused set of tasks

and scenes. It further complements valuable single-arm real-robot experience to the corpus.

*RoboCasa365* (Nasiriany et al., 2026) provides demonstrations of household tasks in simulated kitchens. We

use its pre-training atomic, composite, and MimicGen subsets after removing trajectories with base motion.

Its post-train subsets are not used.

To ensure fair and valid comparisons after post-training, our continual pre-training corpus excludes downstream

benchmark data that would cause evaluation leakage.

#### 3.3.2 Data Processing

Different robot morphologies induce incompatible joint-state and joint-

*State and Action Representation*

action spaces, making joint coordinates a difficult basis for shared control representations. We instead express

action through end-effector (EEF) poses, which describe the spatial effect of an action independently of the

number and arrangement of arm joints. We use absolute EEF states as observations and chunk-wise delta

EEF actions as prediction targets.

We first express all poses in a consistent robot-centered EEF coordinate frame. We unified the coordinate

origin to the arm base for single-arm robots and the midpoint between the two arm bases for bimanual

robots. Besides, we unified its axes point to forward (+x), left (+y), and upward (+z). A rigid coordinate

transformation maps each source data’s EEF positions and orientations into this convention. Thus, the

numerical axes of the shared action representation have consistent physical meanings across embodiments.

Rotation format is equally important for consistent action targets. Common choices include Euler angles,

continuous 6D representations, rotation vectors, and quaternions. Directly subtracting Euler angles as

delta actions may convert a small physical rotation across an angular wrap boundary into a large numerical

displacement. We observe such wrap-induced outliers in the pre-training action distributions shown in Figure 3.

Our controlled comparisons motivate representing orientation with rotation vectors while computing relative

rotations through SO(3) composition.

Specifically, for one arm, let (p0, R0) be its current absolute EEF pose and (pt, Rt) the absolute target pose

**Figure 3 Comparison of rotational action distributions. (a)** Euler-angle representations with direct subtraction

for relative-rotation targets. **(b)** Rotation-vector representations with relative rotations computed through SO(3)

composition. In (a), angular wrapping produces outliers near ±2π, which widen the interval between the 1st and 99th

percentiles. This severely compresses the range of typical action values after normalization, hindering training.

of action t ∈{1, . . . , H} within a chunk of H actions. We construct

![Equation 10](assets/sla-scaling-spatial-language-action-model-via-continual-pre-training-61a08ffe/eq-10.png)

![Equation 11](assets/sla-scaling-spatial-language-action-model-via-continual-pre-training-61a08ffe/eq-11.png)

where Log(·)∨maps a relative rotation matrix to its rotation-vector representation. Every action in the chunk

uses the same current pose as its reference, rather than the preceding action.

A rotation vector has a unified physical meaning through its direction and magnitude, making it natural to

normalize its three channels using a shared scale. However, our controlled experiments show that channel-

wise normalization yields substantially better performance, and we therefore adopt this approach in our

experiments.

Large numbers of similar trajectories can dominate a mixed training corpus without adding

*Downsampling*

comparable behavioral diversity. This is particularly relevant to scripted simulation data, where repeated

executions may follow highly regular motion patterns. We reduce such redundancy by subsampling complete

episodes within tasks, preserving the original temporal sampling rate of every retained trajectory.

For example, for InternData-A1, we retain 3% of episodes for selected tasks with highly repetitive trajectories,

and 10% for the other tasks. For the pre-training subsets of RoboCasa365, we retain 0.5% of the MimicGen

episodes and 15% of the composite episodes. These source-dependent and task-dependent retention rates

bring episode counts closer to a comparable order of magnitude, reducing the dominance of a small number of

scenes or tasks.

We focus on manipulation with two-finger grippers and exclude dexterous-hand data and trajectories

*Filtering*

involving robot-base motion. We additionally use action statistics to identify and remove data with anomalous

arm-motion speeds. Where existing annotations are available (Ye et al., 2026), we remove idle frames in

which both the robot and the scene remain stationary. Together, these filters keep the corpus aligned with

the intended control setting and reduce uninformative or inconsistent supervision.

## 4 Experiments

### 4.1 Experimental Setup

We evaluate SLA through benchmark-specific post-training on three simulation benchmarks, one real-world

benchmark, and plenty real-world deployments. These evaluations cover robustness to visual and language

perturbations, manipulation under scene variation, and applicability across robot embodiments.

LIBERO-Plus (Fei et al., 2025) tests robustness along seven perturbation dimensions: camera, robot,

language, lighting, background, observation noise, and object layout. We post-train on the standard LIBERO

demonstrations and evaluate the perturbed environments without additional training on LIBERO-Plus.

Evaluation comprises 10,030 rollouts; the overall SR weights each dimension by its number of evaluation

episodes.

RoboTwin 2.0 (Chen et al., 2025a) contains 50 bimanual manipulation tasks. We jointly post-train on 50 clean

demonstrations per task and evaluate each task for 100 trials in both the Clean2Clean and Clean2Random

settings. Clean2Random introduces domain randomization to test generalization beyond the clean training

conditions. We report the task-averaged SR for each setting and their equal-weight average.

RoboCasa-Panda (Nasiriany et al., 2024) contains 24-task kitchen manipulation benchmark covering pick-and-

place, articulated-object interaction, and appliance operation with a Panda robot. Our post-training uses 50

demonstrations per task. Each task is evaluated for 50 trials under each of three evaluation seeds, yielding

3,600 trials in total. Results are averaged over seeds and tasks.

RoboDojo-Real (Chen et al., 2026b) covers 18 tasks across ARX X5, Piper, and Piper X, with six tasks per

embodiment. We jointly post-train a single model on demonstrations from all three embodiments. We report

scores on a 0–100 scale to measure partial task progress and success rates to measure complete task success.

Aggregation equally weights tasks within each embodiment and then the three embodiments.

Apart from these benchmark evaluation, we additionally conduct real-world deployment experiments under

eight private deployment conditions A–H on a bimanual Piper platform and a single-arm Franka robot.

Piper platform uses one main camera and two wrist cameras while Franka uses one main camera and one

wrist camera. The type of All cameras is Realsense D435. For each method, we post-train one policy on

100 demonstrations of A and reuse it for A–C evaluation. For D, we jointly post-train on the 100 Piper

demonstrations of A and 10 additional Franka demonstrations. For task E–H, one policy is post-trained on

100 demonstrations collected in the E scene configuration and evaluated across E–H. We report object-level

successs rates over 50 evaluated object instances per method and condition. For A, B, and D, these instances

come from 10 rollouts with five objects per rollout, and each object is scored separately. C and E–H each

comprise 50 single-object rollouts. Success requires complete manipulation sequence for the evaluated object.

### 4.2 Implementation Details

We initialize SLA from the pretrained π0.5 policy (Intelligence, 2025) to conduct continual pre-training,

followed by post-training for specific tasks.

The continual pre-training runs for 36k optimizer steps with an effective global batch size of 4,608, obtained by

accumulating gradients over two microsteps with a global batch size of 2,304 each. The learning rate warms

up to 5 × 10−5over the first 1k steps, follows cosine decay to 1 × 10−5at step 30k, and remains constant

thereafter. Continual pre-training takes approximately 110 hours on 48 NVIDIA H100 GPUs.

As for post-training, LIBERO-Plus takes 512 batch size and 30k steps, RoboTwin takes 256 batch size and

30k steps, RoboCasa-Panda takes 64 batch size and 60k steps, RoboDojo-Real takes 512 batch size and 40k

steps, and all real-world deployment experiments take 64 batch size and 20k steps.

### 4.3 Comparisons with State-of-The-Art Methods

We compare against the methods listed in the benchmark tables. Spatial Forcing denotes our original method

applied only during post-training from pretrained π0.5, without our continual pre-training stage.

**Table 2 LIBERO-Plus benchmark success rates (%,** ↑**).** Models are fine-tuned on the standard LIBERO training set

without LIBERO-Plus set. Average is weighted by the number of evaluation episodes. **Bold** and underline denote the

best and second-best displayed values, respectively.

Method Camera Robot Language Light Background Noise Layout Average

π0 (Black et al., 2025) 13.8 6.0 58.8 85.0 81.4 79.0 68.9 53.6

π0.5 (Intelligence, 2025) 78.4 73.6 80.8 96.2 94.1 89.0 84.5 84.4

StarVLA (Community, 2026) 52.5 49.8 88.5 95.7 95.7 73.0 76.9 74.1

4D-WAM (Yang et al., 2026a) 45.1 64.3 94.3 57.7 69.1 79.2 71.0 **90.6**

Abot-M0 (Yang et al., 2026c) 60.4 67.9 86.4 96.2 91.6 86.4 82.6 80.5

Cosmos Policy (Kim et al., 2026) 75.8 63.3 81.7 96.5 88.9 92.7 82.2 82.2 59.0 82.8 97.8 90.0 93.5 84.8

Being-H0.7 (Luo et al., 2026) 82.0 **88.5** 88.7 97.5 97.6 85.4 87.1

Qwen-RobotManip (robot-only) (Yuan et al., 2026b) 72.8 78.2 **95.4**

Spatial Forcing 70.2 85.6 96.8 96.2 86.0 88.3 85.1 **79.3**

SLA (Ours) 73.8 83.5 86.2 **82.2** **98.8** **98.0** **95.4** **87.4**

#### 4.3.1 LIBERO-Plus

Table 2 shows that SLA achieves a weighted SR of 87.4%, improving over π0.5 and Spatial Forcing by 3.0

and 2.3 percentage points, respectively. It exceeds the robot-only Qwen-RobotManip model (Yuan et al.,

2026b) by 0.3 percentage points. Relative to the baseline π0.5, improvements occur in all seven perturbation

dimensions, including observation noise (89.0% to 95.4%) and background changes (94.1% to 98.0%). SLA

also achieves the highest lighting-perturbation SR among the compared methods, at 98.8%. These results

indicate that the benefits extend across a range of perturbations. These gains may stem in part from spatially

informed visual representations that help the policy preserve task-relevant scene structure under challenging

observation perturbations.

#### 4.3.2 RoboTwin

**Table 3 RoboTwin 2.0 benchmark success rates (%,** ↑**).** Models are fine-tuned jointly on the 50 standard tasks using

50 demonstrations from the Clean setting per task. Per-task results are shown in Table 12. **Bold** and underline denote

the best and second-best displayed values, with ties treated equally.

Method Clean2Clean Clean2Random Average

Discrete Forcing (Wang et al., 2026c) 59.3 11.2 35.3

X-WAM (Guo et al., 2026a) 70.0 25.8 47.9

π0.5 (Intelligence, 2025) 70.7 46.0 58.3

4D-WAM (Yang et al., 2026a) 81.5 41.8 61.7

WorldScape Policy 2.0 (Su et al., 2026a) 84.9 38.5 61.7

GigaBrain-0.7 (Team et al., 2026a) 66.8 67.9 67.4

UniWAM (Chen et al., 2026a) 75.1 67.6 71.3

ViGAR (Gong et al., 2026) 82.0 67.0 74.5

ME-Dex-1.0 (Zhang et al., 2026) 68.1 78.9 **89.6**

Spatial Forcing 74.7 62.6 68.7

SLA (Ours) 86.0 **72.3** **79.2**

Table 3 shows that SLA achieves 86.0% Clean2Clean SR, 72.3% Clean2Random SR, and a 79.2% average

on RoboTwin 2.0. The Clean2Random and average results exceed π0.5 by 26.3 and 20.9 percentage points,

respectively. Clean2Clean primarily assesses performance under conditions similar to the training demonstra-

tions, whereas Clean2Random tests generalization under domain randomization and thus provides a more

demanding measure of robustness to scene variation. Compared with ME-Dex-1.0 (Zhang et al., 2026), the

strongest competing method by average SR in the table, SLA improves Clean2Random SR by 4.2 points while

trailing its Clean2Clean SR. The average also exceeds the original Spatial Forcing method by 10.5 points,

supporting the effectiveness of the complete training approach beyond post-training-only spatial alignment.

The substantial gain in the Clean2Random setting suggests that SLA helps the policy generalize beyond the

clean training conditions to more varied manipulation scenes.

#### 4.3.3 RoboCasa-Panda

**Table 4 RoboCasa-Panda benchmark success rates (%,** ↑**).** Per-task results are shown in Table 13. **Bold** and underline

denote the best and second-best displayed values.

Training Demos

Method Average per Task

GR00T-N1 (Bjorck et al., 2025) 49.6

UVA (Li et al., 2025b) 50.0

DP-VLA (Han et al., 2024) 57.3

DreamGen (Jang et al., 2025) 57.6

DUST (Won et al., 2025) 58.5

UWM (Zhu et al., 2025) 60.8

π0 (Black et al., 2025) 62.5

GR00T-N1.5 (NVIDIA, 2025) 64.1

Video Policy (Liang et al., 2025) 66.0

FLARE (Zheng et al., 2025b) 66.4

HAMLET (Koo et al., 2026) 66.4

Cosmos Policy (Kim et al., 2026) 67.1

Spatial Forcing 67.6

SLA (Ours) **68.4**

Table 4 shows that SLA reaches a mean success rate of 68.4% on RoboCasa-Panda, the highest result among

the compared methods. It exceeds Cosmos Policy (Kim et al., 2026) by 1.3 percentage points and Spatial

Forcing by 0.8 points, with all three using 50 post-training demonstrations per task. Other models use different

demonstration budgets, as explicitly reported in the table. This comparison shows that our proposed approach

remains competitive when adaptation data are limited. The task-specific breakdown in Table 13 shows that

SLA achieves success rates above 80% on 10 of the 24 tasks, including 100.0% on TurnOffMicrowave.

#### 4.3.4 RoboDojo-Real

Table 5 evaluates whether our approach remains useful for real-world benchmarks, especially when a single

policy is adapted jointly to several physical embodiments. To address long-horizon tasks and long-term

memory requirements in RoboDojo-Real benchmark, we incorporate a memory mechanism into the policy

during post-training, as detailed in section B. SLA achieves the highest overall score and success rate among

the compared methods at 42.3 and 33.9%, exceeding π0.5 by 19.4 score points and 21.1 percentage points,

respectively. It also surpasses InternW0-∆(Miao et al., 2026), the strongest competing method overall, by

3.4 score points and 2.2 percentage points. On Piper, SLA leads in both metrics, with a Score of 60.3 and

SR of 55.0%. On ARX X5, it ranks second in both metrics behind InternW0-∆. These results support the

effectiveness of our training approach to joint multi-embodiment adaptation, highlighting its potential for

real-world manipulation. The spatial alignment branch is used only during training, while the historical image

inputs of the memory mechanism are retained at inference.

### 4.4 Performance Analysis

#### 4.4.1 Data Scaling Trend

A key question for continual pre-training is whether additional training data translate into better downstream

performance. To examine this relationship, we sample demonstrations within each task of the full pre-training

mixture to construct subsets containing 5%, 25%, 50%, and 100% of the original data. For each subset, we

perform continual pre-training with and without SLA alignment to obtain separate checkpoints. We then

independently enable or disable alignment during post-training to examine how spatial supervision in the two

stages interacts, yielding the four configurations shown in Table 6 and Figure 4.

We report RoboTwin 2.0 Clean2Random SR averaged over all 50 tasks. With SLA alignment in both stages,

**Table 5 RoboDojo real-world benchmark results across three embodiments.** Score (↑) captures partial task progress,

and SR (%, ↑) measures binary task completion. Per-task results are shown in Table 14. **Bold** and underline denote

the best and second-best displayed values.

ARX X5 Piper Piper X Average

Method

Score SR Score SR Score SR Score SR

Spirit v1.5 (Team, 2026) 0.0 0.0 4.0 1.7 0.7 0.0 1.6 0.6

StarVLA (Community, 2026) 0.0 0.0 12.0 5.0 0.5 0.0 4.1 1.7

π0 (Black et al., 2025) 8.1 0.0 9.0 5.0 0.3 0.0 5.8 1.7

GR00T-N1.7 (Bjorck et al., 2025) 9.3 1.7 6.8 3.3 1.4 0.0 5.9 1.7

X-VLA (Zheng et al., 2025a) 6.8 1.7 15.9 8.3 0.1 0.0 7.6 3.3

Xiaomi-Robotics-0 (Cai et al., 2026b) 15.0 8.3 7.6 3.3 1.2 0.0 7.9 3.9

GalaxeaVLA (Jiang et al., 2026) 3.4 0.0 22.0 13.3 1.7 0.0 9.0 4.4

InternVLA-A1 (Cai et al., 2026a) 10.0 3.3 23.2 18.3 2.7 0.0 12.0 7.2

π0.5 (Intelligence, 2025) 27.7 13.3 32.0 21.7 9.1 3.3 22.9 12.8 36.7 37.6 24.4

OpenWAM-α (Wang et al., 2026e) 39.0 23.3 46.7 **27.2** **13.3**

InternW0-∆(Miao et al., 2026) 39.3 31.7 17.8 38.9 31.7 **59.7** **50.0** **13.3**

SLA (Ours) 50.3 36.7 16.3 10.0 **60.3** **55.0** **42.3** **33.9**

**Table 6 Continual pre-training data scaling ablation.** SLA alignment is independently enabled or disabled during

continual pre-training and post-training. The corresponding line chart is plotted in Figure 4. Experiments are

conducted under the RoboTwin Clean2Random settings to evaluate success rates (%, ↑).

SLA Alignment Continual Pre-training Data (%)

Pre-training Post-training

✗ ✗ 43.8 46.5 46.1 48.2

✗ ✓ 45.6 53.4 55.3 57.1

✓ ✗ 46.6 52.0 58.4 63.2

✓ ✓ **49.2** **60.5** **67.4** **72.3**

**Figure 4 Continual pre-training data scaling ablation.** SLA alignment is independently enabled or disabled during

continual pre-training and post-training. All curves start at the shared π0.5 baseline. Experiments are conducted under

RoboTwin Clean2Random settings to evaluate success rates (%, ↑).

SR increases from 49.2% at 5% data to 72.3% at full data, a gain of 23.1 percentage points. This configuration

performs best at every tested proportion. Without alignment in either stage, SR changes from 43.8% to 48.2%,

with a small decline between 25% and 50% data. Increasing data alone therefore provides a much smaller

benefit in this comparison.

The two single-stage variants further clarify the role of spatial supervision. At full data, SLA alignment only

during continual pre-training reaches 63.2%, compared with 57.1% when applied only during post-training.

Applying alignment in both stages improves on these variants by 9.1 and 15.2 percentage points, respectively.

Overall, the consistently stronger joint configuration supports using spatial supervision both to shape the

pretrained representation and to guide its downstream adaptation.

#### 4.4.2 Adaptive Layer Selection

**Table 7 Adaptive layer selection ablation.** Fixed variants use visual tokens from a single VLA transformer layer for

alignment; Adaptive variants use the learned fusion mechanism. Experiments are conducted on RoboTwin to evaluate

success rates (%, ↑).

Alignment Layer Clean2Clean Clean2Random Average

60.0 43.4 51.7 63.0 45.0 54.0 84.0 67.3 75.7 78.0 64.6 71.3

Adaptive **86.0** **72.3** **79.2**

A fixed alignment layer requires manual selection and may not suit different data domains. We therefore

introduce the adaptive layer selection mechanism to learn each layer’s contribution to spatial supervision, as

explained in Section 3.2.3. Specifically, our PaliGemma VLM (Beyer et al., 2024) has 18 transformer layers in

its language backbone. We compare single-layer alignment at layers 1, 6, 12, and 18 with adaptive fusion

across all 18 layers. In Table 7, fixed-layer Clean2Random success rates range from 43.4% to 67.3%. Layer

12 performs best, while layer 18 drops to 64.6%, showing that deeper alignment is not necessarily better.

Adaptive fusion achieves 72.3% Clean2Random success rates and 79.2% average success rates, exceeding layer

12 by 5.0 and 3.5 percentage points, respectively. This result supports learning the contributions of multiple

layers instead of committing to a single layer depth. The improvement is consistent with the motivation

for token- and channel-wise gating: allowing the spatial alignment signal to draw on features from different

representation depths.

#### 4.4.3 State Dropout

**Table 8 State dropout ablation.** Experiments are conducted on RoboTwin to evaluate success rates (%, ↑).

State Dropout Clean2Clean Clean2Random Average Probability

0% 55.5 20.7 38.1 25% **86.0** **72.3** **79.2** 50% 66.5 41.3 53.9 75% 72.1 51.6 61.9

100% 62.4 50.9 56.7

State dropout is intended to discourage shortcuts based on associations between robot states and demonstrated

trajectories, encouraging the policy to encode scene geometry and use visual observations for action generation.

To assess its effect on manipulation performance, we vary the state dropout probability during post-training,

starting from the same continually pretrained checkpoint and evaluating all 50 RoboTwin tasks. As shown

in Table 8, 25% dropout achieves the best average SR of 79.2%, compared with 38.1% without dropout. It

also yields the highest Clean2Clean and Clean2Random results. Larger dropout probabilities perform less

well: even 75%, the next-best setting, reaches only 61.9% on average. The response is not monotonic, and

removing state inputs from every training sample is also suboptimal. These observations favor partial state

dropout, consistent with a balance between encouraging reliance on visual evidence and preserving access to

proprioceptive information during training.

#### 4.4.4 Rotation Representation

**Table 9 Rotation representation ablation.** All variants compute relative rotations through SO(3) composition rather

than direct subtraction to avoid wrap-induced outliers, as detailed in Equation (10). Experiments are conducted on

RoboTwin to evaluate success rates (%, ↑).

Rotation Representation Clean2Clean Clean2Random Average

Euler Angle 71.6 59.3 65.5 Rot6D 66.9 58.8 62.9 Quaternion 81.1 67.5 74.3

Rotation Vector **86.0** **72.3** **79.2**

Because our action space is defined in terms of end-effector poses, the rotation representation determines

how orientation changes are encoded as action targets. We compare four rotation representations during

post-training from the same continually pretrained checkpoint on all 50 RoboTwin tasks. Table 9 shows that

rotation vectors achieve the highest average SR of 79.2%, followed by quaternions at 74.3%, Euler angles

at 65.5%, and Rot6D at 62.9%. Rotation vectors also achieve the best results in both Clean2Clean and

Clean2Random settings, supporting their use for downstream action learning. All four variants compute

relative rotations through SO(3) composition, following equation (10). The comparison therefore isolates how

the composed rotation is represented for learning; it does not compare composition with direct coordinate

subtraction. The results identify rotation vectors as the most effective representation within this controlled

post-training setting.

#### 4.4.5 Camera Calibration

**Camera calibration ablation.** Calibration comprises camera intrinsics and extrinsics supplied to the

**Table 10**

OmniVGGT for spatial supervision. Experiments are conducted on RoboTwin to evaluate success rates (%, ↑). Models

are fine-tuned on personal-collected RoboTwin clean data.

SLA Alignment Clean2Clean Clean2Random Average

✗ 36.9 26.7 31.8 VGGT 50.2 34.8 42.5

OmniVGGT w/o Calibration 49.9 35.6 42.8 OmniVGGT w/ Calibration **54.7** **37.3** **46.0**

OmniVGGT, our external spatial supervision model, can incorporate camera calibration alongside RGB

images to provide additional geometric constraints on its spatial representations. We evaluate the benefit of

this information using our collected RoboTwin Clean demonstrations across all 50 tasks. Starting from the

same continually pretrained checkpoint, we change only the spatial supervision used during post-training. In

Table 10, the average SR increases from 31.8% without post-training alignment to 42.8% with supervision from

an RGB-only OmniVGGT teacher. Providing camera intrinsics and extrinsics to this spatial foundation model

further raises the average to 46.0%, with improvements in both Clean2Clean and Clean2Random settings.

Spatial supervision thus provides the larger gain, while calibration contributes an additional 3.2 percentage

points. This pattern is consistent with geometric annotations complementing the spatial information inferred

from RGB observations. Calibration is supplied only to the external teacher during training and is not

required as an additional policy input at deployment.

### 4.5 Comparisons on Real-world Deployment

**Figure 5 Produce manipulation tasks under human perturbations and embodiment changes.** A–C conditions share a

policy post-trained on 100 demonstrations collected in the A scene configuration, with no additional demonstrations of

the perturbations in B or C scene. D condition evaluates a policy jointly post-trained on 100 Piper demonstrations

collected in the A scene and 10 Franka demonstrations collected in the D scene.

#### 4.5.1 Real-world Tasks

We design a diverse set of challenging real-world tasks to evaluate bimanual coordination, spatial and dynamic

generalization, few-shot cross-embodiment adaptation, and instruction following. The training and evaluation

protocols are specified in Section 4.1.

For the produce tasks in Figure 5, we post-train a single policy on 100 demonstrations of the base scene A and

evaluates it in A–C. *A (Base) Robot grasps five vegetables between both hands:* the robot passes five objects

between its arms and places them into a bowl, testing bimanual coordination. *B (Position Generalization)*

*Human throw fruit out, and robot picks it back up:* we tests recovery after a person throws objects from the

bowl onto the table, and the policy must retrieve them and repeat handover and placement. *C (Dynamic)*

*Human intentionally move fruit while robot pick it:* we tests responsiveness to target motion during grasping,

while still requiring subsequent handover and placement. *D (Few-shot cross-embodiment) Another Robot*

*grasps vegetables:* To examine adaptation with limited target-robot data, we use a separate policy jointly

post-trained on the 100 Piper demonstrations and 10 additional Franka demonstrations, and deploy it to a

single Franka arm to place five objects into a basket.

For the tabletop tasks in Figure 6, we post-train one policy on 100 demonstrations collected in the E scene

**Figure 6 Tabletop manipulation tasks under changes in object, table height, and instruction target.** All four conditions

share a policy post-trained on 100 demonstrations collected in the E scene configuration. The bottle, tissue box, pen,

and watch are included in these demonstrations while black tape and carrot are excluded.

configuration and evaluates it across E–H. *E (Level 1) Grasp water bottle:* we provide a reference for basic

manipulation: the robot grasps a bottle and stably places it on the destination table. *F (Level 2) Grasp*

*watch from stationary table:* we test adaptation to a different static table height by transferring a watch that

is already represented in the training data. *G (Level 3) Grasp watch from dynamic table:* we further test

responsiveness to changing target height as the supporting table rises and lowers during grasping, without

additional table-motion demonstrations. *H (Instruction-following) Grasp black tape:* Finally, we retain the E

table configuration and tests instruction following with objects absent from downstream training: the robot

must select and transfer black tape as instructed while ignoring a carrot distractor.

#### 4.5.2 Results

We compare OpenVLA-OFT (Kim et al., 2025), SpatialVLA (Qu et al., 2025), π0.5 (Intelligence, 2025),

Spatial Forcing, and SLA. Spatial Forcing applies spatial supervision only during post-training from π0.5,

whereas SLA combines spatially supervised continual pre-training with downstream post-training. As shown

in Table 11, SLA achieves the highest success rate across all tasks while Spatial Forcing ranks second on most

tasks, which supports the effectiveness of our approach. The task-specific discussion below examines several

complementary capabilities of our model that are essential for real-world applications.

*A: Bimanual coordination.* The success rates are 74% for π0.5, 84% for Spatial Forcing, and 94% for SLA,

corresponding to gains of 10 and 20 percentage points over the base policy. These gains support the value of

spatial supervision for the complete grasp–handover–placement sequence, with the full SLA recipe providing

an additional benefit over post-training-only Spatial Forcing.

*B: Recovery from positional changes.* The success rates increase from 52% with π0.5 to 66% with Spatial

Forcing and 82% with SLA. Relative to A, the corresponding reductions are 22, 18, and 12 points. A smaller

reduction for SLA indicates more robust reuse of the learned manipulation skill after object relocation. Because

A and B share a trained policy, this comparison concerns generalization to the intervention rather than fitting

**Table 11 Real-world deployment comparisons.** Each method is evaluated on 50 separately scored object instances per

task to report the object-level success rates (%, ↑). Average is the arithmetic mean over A–H. **Bold** and underline

denote the best and second-best displayed values.

A: Pass vegetables B: Grasp fruit C: Grasp fruit D: Another robot

Method between hands thrown by a human moved by a human grasps vegetables

OpenVLA-OFT (Kim et al., 2025)

SpatialVLA (Qu et al., 2025)

π0.5 (Intelligence, 2025)

Spatial Forcing

SLA (Ours)

E: Grasp F: Grasp watch G: Grasp watch H: Grasp unseen

Method Average water bottle from static table from moving table black tape

OpenVLA-OFT (Kim et al., 2025) 46.0

SpatialVLA (Qu et al., 2025) 53.5

π0.5 (Intelligence, 2025) 59.8

Spatial Forcing 68.0 **83.8**

SLA (Ours)

additional recovery demonstrations.

*C: Response to moving targets.* The success rates are 42%, 58%, and 76% for π0.5, Spatial Forcing, and SLA,

respectively, placing SLA 18 points above Spatial Forcing. This advantage is consistent with more effective

use of current visual observations when the target moves during grasping, while retaining the ability to finish

the subsequent handover and placement.

*D: Adaptation with limited target-embodiment data.* Under the training budget of 100 Piper and 10 Franka

demonstrations, the success rates are 48% for π0.5, 62% for Spatial Forcing, and 78% for SLA. Such a result

supports the usefulness of spatial supervision when adapting manipulation across embodiments with limited

target domain data. The 16-point margin over Spatial Forcing further favors the complete SLA recipe in this

joint-training setting.

*E: Execution in the training scene configuration.* The success rates of 90%, 94%, and 98% means that both

π0.5 and our policies are near the upper end of the metric. The 4-point margin between SLA and Spatial

Forcing corresponds to two additional successful object instances out of 50. Such closely spaced values would

establish basic manipulation competence while leaving limited headroom for improvement, making the changed

conditions in F–H more informative about generalization.

*F: Adaptation to a different table height.* The success rates of Spatial Forcing is 64%, below the 68% of π0.5,

while SLA reaches 84%. This result indicates that the benefits of post-training-only spatial supervision are

not uniform across conditions. The 20-point margin over Spatial Forcing favors the complete recipe under the

table height changes.

*G: Manipulation during table motion.* The success rates are 44% for π0.5, 60% for Spatial Forcing, and 78%

for SLA. Compared with F, the reductions are 24, 4, and 6 points, respectively. The result means that both

spatially supervised policies retain more abilities of their static-condition performance, while SLA maintains

the highest absolute success rate. This pattern supports spatial supervision under changing geometry and the

additional benefit of the full recipe, suggesting that our methods has the powerful static-to-dynamic fitness.

*H: Instruction-guided manipulation of an unseen object.* The success rates are 60% for π0.5, 56% for Spatial

Forcing, and 80% for SLA. A 24-point gain over Spatial Forcing supports the ability to follow the specified

target while transferring grasp-and-place behavior to an object excluded from downstream training. This

comparison attributes the gains of our method to language-following and geometric reasoning abilities.

Taken together, these results supports the significance of our SLA training approach across spatial perturbations,

embodiment adaptation, and language-guided object manipulation. our SLAsupervision uses auxiliary

components only during training, retaining the original policy backbone and action-generation architecture for

deployment. This compatibility enables continued training without adding policy computation at inference.

## 5 Conclusion

In this work, we presented SLA, a Spatial-Language-Action Model that develops transferable spatial un-

derstanding through continual pre-training and downstream post-training. By aligning intermediate visual

representations with a frozen 3D perception model, our approach integrates geometric supervision into

action learning while directly reusing pretrained VLA weights. A unified robot-data corpus and adaptive

layer selection support training across heterogeneous embodiments and scenes, while available depth and

calibration annotations enrich the spatial supervision. The teacher and alignment modules are required

only during training. Extensive evaluations demonstrate state-of-the-art performance on RoboDojo-Real,

RoboTwin 2.0 under the Clean2Random setting, RoboCasa-Panda, and LIBERO-Plus, alongside improved

spatial and dynamic generalization, downstream data efficiency, and few-shot cross-embodiment adaptation.

Controlled experiments further show that applying spatial alignment during both training stages consistently

outperforms either single-stage alternative across the tested data scales. These findings support developing

spatial understanding during continual pre-training and reinforcing it during downstream adaptation, offering

a practical path toward spatially informed robotic foundation models.

## References

AgiBot-World-Contributors, Qingwen Bu, Jisong Cai, Li Chen, Xiuqi Cui, Yan Ding, et al. AgiBot World Colosseo: A large-scale manipulation platform for scalable and intelligent embodied systems. *arXiv preprint arXiv:2503.06669*, 2025.

Arthur Allshire, Himanshu Gaurav Singh, Ritvik Singh, Adam Rashid, Hongsuk Choi, David McAllister, Justin Yu, Yiyuan Chen, Huang Huang, Pieter Abbeel, et al. Scalable behavior cloning with open data, training, and evaluation. *arXiv preprint arXiv:2606.27375*, 2026.

Emily Alsentzer, John Murphy, William Boag, Wei-Hung Weng, Di Jindi, Tristan Naumann, and Matthew McDermott. Publicly available clinical bert embeddings. In *Proceedings of the 2nd clinical natural language processing workshop*, pages 72–78, 2019.

Dogu Araci. Finbert: Financial sentiment analysis with pre-trained language models. *arXiv preprint arXiv:1908.10063*, 2019.

Zhangir Azerbayev, Hailey Schoelkopf, Keiran Paster, Marco Dos Santos, Stephen McAleer, Qiaochu Jiang, Jia Deng, Stella R Biderman, and Sean Welleck. Llemma: An open language model for mathematics. In *International* *Conference on Learning Representations*, volume 2024, pages 40622–40649, 2024.

Suneel Belkhale, Tianli Ding, Ted Xiao, Pierre Sermanet, Quon Vuong, Jonathan Tompson, Yevgen Chebotar,

Debidatta Dwibedi, and Dorsa Sadigh. Rt-h: Action hierarchies using language. *arXiv preprint arXiv:2403.01823*,

2024.

Lucas Beyer, Andreas Steiner, André Susano Pinto, Alexander Kolesnikov, Xiao Wang, Daniel Salz, Maxim Neumann, Ibrahim Alabdulmohsin, Michael Tschannen, Emanuele Bugliarello, et al. Paligemma: A versatile 3b vlm for transfer. *arXiv preprint arXiv:2407.07726*, 2024.

Johan Bjorck, Fernando Castañeda, Nikita Cherniadev, Xingye Da, Runyu Ding, Linxi Fan, Yu Fang, Dieter Fox,

Fengyuan Hu, Spencer Huang, et al. Gr00t n1: An open foundation model for generalist humanoid robots. *arXiv*

*preprint arXiv:2503.14734*, 2025.

Kevin Black, Noah Brown, Danny Driess, Adnan Esmail, Michael Equi, Chelsea Finn, Niccolo Fusai, Lachy Groom,

Karol Hausman, Brian Ichter, et al. π0: A vision-language-action flow model for general robot control. In *RSS*, 2025.

Anthony Brohan, Noah Brown, Justice Carbajal, Yevgen Chebotar, Joseph Dabis, Chelsea Finn, Keerthana Gopalakrishnan, Karol Hausman, Alex Herzog, Jasmine Hsu, et al. Rt-1: Robotics transformer for real-world control at scale. *arXiv preprint arXiv:2212.06817*, 2022.

Anthony Brohan, Noah Brown, Justice Carbajal, Yevgen Chebotar, Xi Chen, Krzysztof Choromanski, Tianli Ding,

Danny Driess, Avinava Dubey, Chelsea Finn, et al. Rt-2: Vision-language-action models transfer web knowledge to

robotic control. *arXiv preprint arXiv:2307.15818*, 2023.

Qingwen Bu, Yanting Yang, Jisong Cai, Shenyuan Gao, Guanghui Ren, Maoqing Yao, Ping Luo, and Hongyang Li.

Learning to act anywhere with task-centric latent actions. *arXiv preprint arXiv:2502.14420*, 2025.

Junhao Cai, Zetao Cai, Jiafei Cao, Yilun Chen, Zeyu He, Lei Jiang, Hang Li, Hengjie Li, Yang Li, Yufei Liu, et al. Internvla-a1: Unifying understanding, generation and action for robotic manipulation. *arXiv preprint* *arXiv:2601.02456*, 2026a.

Rui Cai, Jun Guo, Xinze He, Piaopiao Jin, Jie Li, Bingxuan Lin, Futeng Liu, Wei Liu, Fei Ma, Kun Ma, et al. Xiaomirobotics-0: An open-sourced vision-language-action model with real-time execution. *arXiv preprint arXiv:2602.12684*, 2026b.

Ilias Chalkidis, Manos Fergadiotis, Prodromos Malakasiotis, Nikolaos Aletras, and Ion Androutsopoulos. Legal-bert: The muppets straight out of law school. In *Findings of the association for computational linguistics: EMNLP 2020*, pages 2898–2904, 2020.

Chi-Lam Cheang, Guangzeng Chen, Ya Jing, Tao Kong, Hang Li, Yifeng Li, Yuxiao Liu, Hongtao Wu, Jiafeng Xu, Yichu Yang, et al. Gr-2: A generative video-language-action model with web-scale knowledge for robot manipulation. *arXiv preprint arXiv:2410.06158*, 2024.

Jiayi Chen, Wenxuan Song, Jingbo Wang, Shuai Zhou, Xicheng Gong, Zehua Fan, Ziyang Zhou, Haodong Yan, Fuhao Li, Qize Yu, et al. Uniwam: Unified world-action model. *arXiv preprint arXiv:2610.02054*, 2026a.

Tianxing Chen, Zanxin Chen, Baijun Chen, Zijian Cai, Yibin Liu, Zixuan Li, Qiwei Liang, Xianliang Lin, Yiheng Ge, Zhenyu Gu, et al. Robotwin 2.0: A scalable data generator and benchmark with strong domain randomization for robust bimanual robotic manipulation. *arXiv preprint arXiv:2506.18088*, 2025a.

Tianxing Chen, Zanxin Chen, Baijun Chen, Zijian Cai, Yibin Liu, Zixuan Li, Qiwei Liang, Xianliang Lin, Yiheng Ge, Zhenyu Gu, et al. Robotwin 2.0: A scalable data generator and benchmark with strong domain randomization for robust bimanual robotic manipulation. *arXiv preprint arXiv:2506.18088*, 2025b.

Tianxing Chen, Yue Chen, Zixuan Li, Junyuan Tang, Kailun Su, Haoran Lu, Weijie Wan, Baijun Chen, Songling Liu, Haowen Yan, et al. Robodojo: A unified sim-and-real benchmark for comprehensive evaluation of generalist robot manipulation policies. *arXiv preprint arXiv:2607.04434*, 2026b.

Cheng Chi, Zhenjia Xu, Chuer Pan, Eric Cousineau, Benjamin Burchfiel, Siyuan Feng, Russ Tedrake, and Shuran Song. Universal manipulation interface: In-the-wild robot teaching without in-the-wild robots. *arXiv preprint* *arXiv:2402.10329*, 2024.

StarVLA Community. Starvla: A lego-like codebase for vision-language-action model developing. *arXiv preprint* *arXiv:2604.05014*, 2026.

Xingyu Ding, Yuzhong Zhao, Yang Wu, Chunhai Zhao, Chaoyang Zhao, Yifan Zhang, and Jian Cheng. Mindvla: Instruction-aware spatial representation alignment for vision-language-action models. *arXiv preprint* *arXiv:2608.04633*, 2026.

Hao-Shu Fang, Hongjie Fang, Zhenyu Tang, Jirong Liu, Chenxi Wang, Junbo Wang, Haoyi Zhu, and Cewu Lu. Rh20t:

A comprehensive robotic dataset for learning diverse skills in one-shot. In *2024 IEEE International Conference on*

*Robotics and Automation (ICRA)*, pages 653–660. IEEE, 2024.

Haoquan Fang, Jiafei Duan, Donovan Clay, Sam Wang, Shuo Liu, Weikai Huang, Xiang Fan, Wei-Chuan Tsai, Shirui Chen, Yi Ru Wang, et al. Molmoact2: Action reasoning models for real-world deployment. *arXiv preprint*

*arXiv:2605.02881*, 2026.

Senyu Fei, Siyin Wang, Junhao Shi, Zihao Dai, Jikun Cai, Pengfang Qian, Li Ji, Xinzhe He, Shiduo Zhang, Zhaoye Fei, et al. Libero-plus: In-depth robustness analysis of vision-language-action models. *arXiv preprint arXiv:2510.13626*, 2025.

Yicheng Feng, Wanpeng Zhang, Ye Wang, Hao Luo, Haoqi Yuan, Sipeng Zheng, and Zongqing Lu. Spatial-aware vla pretraining through visual-physical alignment from human videos. In *Proceedings of the IEEE/CVF Conference on* *Computer Vision and Pattern Recognition*, pages 712–723, 2026.

Shukai Gong, Xuanran Zhai, Yintianrun Zhang, Ruopeng Cui, Ye Huang, Yiyang Fu, Dexuan Lyu, Chaojie Li, Xinyi *arXiv preprint arXiv:2610.02368*, 2026.

Song, Peiwen Lin, et al. Rethinking world-action model for compositional and in-context robotic manipulation.

Jun Guo, Qiwei Li, Peiyan Li, Zilong Chen, Nan Sun, Yifei Su, Heyun Wang, Yuan Zhang, Xinghang Li, and Huaping Liu. Unified 4d world action modeling from video priors with asynchronous denoising. *arXiv preprint*

*arXiv:2604.26694*, 2026a.

Yanjiang Guo, Haodong Yan, Zhide Zhong, Zhongru Zhang, Qingyuan Yang, Qingzhou Lu, Xiaoyu Chen, Yen-Jen Wang, Shuying Deng, Chenghan Yang, et al. Video prediction policy 2: Predict better, act better. *arXiv preprint* *arXiv:2610.10270*, 2026b.

Suchin Gururangan, Ana Marasović, Swabha Swayamdipta, Kyle Lo, Iz Beltagy, Doug Downey, and Noah A Smith. Don’t stop pretraining: Adapt language models to domains and tasks. In *Proceedings of the 58th annual meeting of* *the association for computational linguistics*, pages 8342–8360, 2020.

ByungOk Han, Jaehong Kim, and Jinhyeok Jang. A dual process vla: Efficient robotic manipulation leveraging vlm. *arXiv preprint arXiv:2410.15549*, 2024.

Kaiming He, Haoqi Fan, Yuxin Wu, Saining Xie, and Ross Girshick. Momentum contrast for unsupervised visual representation learning. In *2020 IEEE/CVF conference on computer vision and pattern recognition (CVPR)*, pages 9726–9735. IEEE, 2020.

Physical Intelligence. π0.5: a vision-language-action model with open-world generalization. In *CoRL*, 2025.

Joel Jang, Seonghyeon Ye, Zongyu Lin, Jiannan Xiang, Johan Bjorck, Yu Fang, Fengyuan Hu, Spencer Huang, Kaushil Kundalia, Yen-Chen Lin, et al. Dreamgen: Unlocking generalization in robot learning through video world models. *arXiv preprint arXiv:2505.12705*, 2025.

Tao Jiang, Tianyuan Yuan, Yicheng Liu, Chenhao Lu, Jianning Cui, Xiao Liu, Shuiqi Cheng, Jiyang Gao, Huazhe Xu, and Hang Zhao. Galaxy open-world dataset and g0 dual-system vla model. In *2026 IEEE International Conference* *on Robotics and Automation (ICRA)*, pages 20749–20756. IEEE, 2026.

Alexander Khazatsky, Karl Pertsch, Suraj Nair, Ashwin Balakrishna, Sudeep Dasari, Siddharth Karamcheti, et al. DROID: A large-scale in-the-wild robot manipulation dataset. *arXiv preprint arXiv:2403.12945*, 2024.

Moo Jin Kim, Karl Pertsch, Siddharth Karamcheti, Ted Xiao, Ashwin Balakrishna, Suraj Nair, Rafael Rafailov, Ethan Foster, Grace Lam, Pannag Sanketi, et al. Openvla: An open-source vision-language-action model. *arXiv preprint* *arXiv:2406.09246*, 2024.

Moo Jin Kim, Chelsea Finn, and Percy Liang. Fine-tuning vision-language-action models: Optimizing speed and success. *arXiv preprint arXiv:2502.19645*, 2025.

Moo Jin Kim, Yihuai Gao, Tsung-Yi Lin, Yen-Chen Lin, Yunhao Ge, Grace Lam, Percy Liang, Shuran Song, Ming-Yu Liu, Chelsea Finn, et al. Cosmos policy: Fine-tuning video models for visuomotor control and planning. *arXiv* *preprint arXiv:2601.16163*, 2026.

Myungkyu Koo, Daewon Choi, Taeyoung Kim, Kyungmin Lee, Changyeon Kim, Younggyo Seo, and Jinwoo Shin. Hamlet: Switch your vision-language-action model into a history-aware policy. In *International Conference on* *Learning Representations*, volume 2026, pages 101537–101558, 2026.

Jason Lee, Jiafei Duan, Haoquan Fang, Yuquan Deng, Shuo Liu, Boyang Li, Bohan Fang, Jieyu Zhang, Yi Ru Wang, *Conference on Robotics and Automation (ICRA)*, pages 2585–2592. IEEE, 2026.

Sangho Lee, et al. Molmoact: Action reasoning models that can reason in space. In *2026 IEEE International*

Jinhyuk Lee, Wonjin Yoon, Sungdong Kim, Donghyeon Kim, Sunkyu Kim, Chan Ho So, and Jaewoo Kang. Biobert: a pre-trained biomedical language representation model for biomedical text mining. *Bioinformatics*, 36(4):1234–1240, 2020.

Chengmeng Li and Yaxin Peng. Embodiment transfer learning for vision-language-action models. *arXiv preprint*

*arXiv:2511.01224*, 2025.

Chengmeng Li, Junjie Wen, Yaxin Peng, Yan Peng, and Yichen Zhu. Pointvla: Injecting the 3d world into vision-

language-action models. *IEEE Robotics and Automation Letters*, 11(3):2506–2513, 2026a.

Fuhao Li, Wenxuan Song, Han Zhao, Jingbo Wang, Pengxiang Ding, Donglin Wang, Long Zeng, and Haoang Li. Spatial forcing: Implicit spatial representation alignment for vision-language-action model. *arXiv preprint arXiv:2510.12276*, 2025a.

Hang Li, Fengyi Shen, Dong Chen, Liudi Yang, Xudong Wang, Jinkui Shi, Zhenshan Bing, Ziyuan Liu, and Alois

Knoll. Remem-vla: Empowering vision-language-action model with memory via dual-level recurrent queries. *arXiv*

*preprint arXiv:2603.12942*, 2026b.

Peiyan Li, Yixiang Chen, Hongtao Wu, Xiao Ma, Xiangnan Wu, Yan Huang, Liang Wang, Tao Kong, and Tieniu Tan. Bridgevla: Input-output alignment for efficient 3d manipulation learning with vision-language models. *Advances in* *Neural Information Processing Systems*, 38:63635–63673, 2026c.

Shuang Li, Yihuai Gao, Dorsa Sadigh, and Shuran Song. Unified video action model. *arXiv preprint arXiv:2503.00200*, 2025b.

Junbang Liang, Pavel Tokmakov, Ruoshi Liu, Sruthi Sudhakar, Paarth Shah, Rares Ambrus, and Carl Vondrick. Video generators are robot policies. *arXiv preprint arXiv:2508.00795*, 2025.

Haitao Lin, Hanyang Yu, Jingshun Huang, He Zhang, Yonggen Ling, Ping Tan, Xiangyang Xue, and Yanwei Fu. Posevla: Universal pose pretraining for generalizable vision-language-action policies. *arXiv preprint arXiv:2602.19710*, 2026.

Yaron Lipman, Ricky TQ Chen, Heli Ben-Hamu, Maximilian Nickel, and Matt Le. Flow matching for generative modeling. *arXiv preprint arXiv:2210.02747*, 2022.

Songming Liu, Lingxuan Wu, Bangguo Li, Hengkai Tan, Huayu Chen, Zhengyi Wang, Ke Xu, Hang Su, and Jun Zhu. Rdt-1b: a diffusion foundation model for bimanual manipulation. *arXiv preprint arXiv:2410.07864*, 2024.

Songming Liu, Bangguo Li, Kai Ma, Lingxuan Wu, Hengkai Tan, Xiao Ouyang, Hang Su, and Jun Zhu. Rdt2: Exploring the scaling limit of umi data towards zero-shot cross-embodiment generalization. *arXiv preprint arXiv:2602.03310*, 2026a.

Yicheng Liu, Zibin Dong, Baijun Ye, Tianyuan Yuan, Tao Jiang, Anqi Yang, Shicheng Cao, Haonan Liu, Yue Sun, Zihan Guo, et al. G0. 5: One autoregressive stream for robot reasoning and action. *arXiv preprint arXiv:2608.11739*, 2026b.

Jingxian Lu, Wenke Xia, Yuxuan Wu, Zhiwu Lu, and Di Hu. When would vision-proprioception policies fail in robotic manipulation? *arXiv preprint arXiv:2602.12032*, 2026.

Hao Luo, Wanpeng Zhang, Yicheng Feng, Sipeng Zheng, Haiweng Xu, Chaoyi Xu, Ziheng Xi, Yuhui Fu, and Zongqing Lu. Being-h0. 7: A latent world-action model from egocentric videos. *arXiv preprint arXiv:2605.00078*, 2026.

Juncheng Ma, Jianxin Bi, Yufan Deng, Xuanran Zhai, Kewei Zhang, Ye Huang, Bo Liang, Shukai Gong, Jiankai Tu, Xiaotian Tang, et al. Humanscale: Egocentric human video can outperform real-robot data for embodied pretraining. *arXiv preprint arXiv:2606.20521*, 2026.

Xingyu Miao, Zizun Li, Baole Fang, Kaiwen Song, Tenghui Wang, Hanxue Zhang, Yating Wang, Xudong Li, Yuping He, Xueyuan Wei, et al. InternW0-∆: A world action model bridging predictive dynamics and actions with 20k+ hours of open data. *arXiv preprint arXiv:2609.31394*, 2026.

Soroush Nasiriany, Abhiram Maddukuri, Lance Zhang, Adeet Parikh, Aaron Lo, Abhishek Joshi, Ajay Mandlekar, and Yuke Zhu. Robocasa: Large-scale simulation of everyday tasks for generalist robots. *arXiv preprint arXiv:2406.02523*, 2024.

Soroush Nasiriany, Sepehr Nasiriany, Abhiram Maddukuri, and Yuke Zhu. RoboCasa365: A large-scale simulation framework for training and benchmarking generalist robots. *arXiv preprint arXiv:2603.04356*, 2026.

NVIDIA. GR00T N1.5: An improved open foundation model for generalist humanoid robots, 2025. https://research. nvidia.com/labs/gear/gr00t-n1\_5/.

Maxime Oquab, Timothée Darcet, Théo Moutakanni, Huy Vo, Marc Szafraniec, Vasil Khalidov, Pierre Fernandez, Daniel Haziza, Francisco Massa, Alaaeldin El-Nouby, et al. Dinov2: Learning robust visual features without

supervision. *arXiv preprint arXiv:2304.07193*, 2023.

Abby O’Neill, Abdul Rehman, Abhiram Maddukuri, Abhishek Gupta, Abhishek Padalkar, Abraham Lee, Acorn Pooley, Agrim Gupta, Ajay Mandlekar, Ajinkya Jain, et al. Open x-embodiment: Robotic learning datasets and rt-x models: Open x-embodiment collaboration 0. In *2024 IEEE International Conference on Robotics and Automation (ICRA)*, pages 6892–6903. IEEE, 2024.

Haosong Peng, Hao Li, Yalun Dai, Yushi Lan, Yihang Luo, Tianyu Qi, Zhengshen Zhang, Yufeng Zhan, Junfei Zhang, *preprint arXiv:2511.10560*, 2025.

Wenchao Xu, and Ziwei Liu. OmniVGGT: Omni-modality driven visual geometry grounded transformer. *arXiv*

Zihan Qiu, Zekun Wang, Bo Zheng, Zeyu Huang, Kaiyue Wen, Songlin Yang, Rui Men, Le Yu, Fei Huang, Suozhi Huang, Dayiheng Liu, Jingren Zhou, and Junyang Lin. Gated attention for large language models: Non-linearity,

sparsity, and attention-sink-free. *arXiv preprint arXiv:2505.06708*, 2025.

Delin Qu, Haoming Song, Qizhi Chen, Yuanqi Yao, Xinyi Ye, Yan Ding, Zhigang Wang, JiaYuan Gu, Bin Zhao, Dong Wang, et al. Spatialvla: Exploring spatial representations for visual-language-action model. In *RSS*, 2025.

René Ranftl, Alexey Bochkovskiy, and Vladlen Koltun. Vision transformers for dense prediction. In *Proceedings of the* *IEEE/CVF International Conference on Computer Vision*, pages 12179–12188, 2021.

Hao Shi, Weiye Li, Bin Xie, Yulin Wang, Renping Zhou, Tiancai Wang, Xiangyu Zhang, Ping Luo, and Gao Huang. Memoryvla++: Temporal modeling via memory and imagination in vision-language-action models. *arXiv preprint* *arXiv:2606.09827*, 2026a.

Hao Shi, Bin Xie, Yingfei Liu, Lin Sun, Fengrong Liu, Tiancai Wang, Erjin Zhou, Haoqiang Fan, Xiangyu Zhang, and Gao Huang. Memoryvla: Perceptual-cognitive memory in vision-language-action models for robotic manipulation. In *ICLR*, 2026b.

Wenxuan Song, Ziyang Zhou, Han Zhao, Jiayi Chen, Pengxiang Ding, Haodong Yan, Yuxin Huang, Feilong Tang, Donglin Wang, and Haoang Li. Reconvla: Reconstructive vision-language-action model as effective robot perceiver. In *AAAI*, 2026.

Ajay Sridhar, Jennifer Pan, Satvik Sharma, and Chelsea Finn. Memer: Scaling up memory for robot control via experience retrieval. *arXiv preprint arXiv:2510.20328*, 2025.

Haisheng Su, Zongdai Liu, Xin Jin, Haoxuan Dou, Chengming Hu, Baorun Li, Zhanwang Liu, Ruiyan Xu, Jianjie Fang, Xin Zhang, et al. Worldscape policy 2.0: Empowering steerable world action modeling with reasoning-augmented memory. *arXiv preprint arXiv:2607.18840*, 2026a.

Liangcai Su, Zhen Zhang, Guangyu Li, Zhuo Chen, Chenxi Wang, Maojia Song, Xinyu Wang, Kuan Li, Jialong Wu, Xuanzhong Chen, et al. Scaling agents via continual pre-training. In *International Conference on Learning* *Representations*, volume 2026, pages 22634–22659, 2026b.

Guoheng Sun, Tingting Du, Kaixi Feng, Chenxiang Luo, Xingguo Ding, Zheyu Shen, Ziyao Wang, Yexiao He, and Ang Li. Rocket: Residual-oriented multi-layer alignment for spatially-aware vision-language-action models. *arXiv* *preprint arXiv:2602.17951*, 2026.

Lin Sun, Bin Xie, Yingfei Liu, Hao Shi, Tiancai Wang, and Jiale Cao. Geovla: Empowering 3d representations in vision-language-action models. *arXiv preprint arXiv:2508.09071*, 2025.

GigaBrain Team, Angen Ye, Axiang Sun, Can Jin, Chenxi Cheng, Chong Shi, Dengke Shang, Dingqian Zhang, Guan Huang, Guangqiang Wang, et al. Gigabrain-0.7: Scaling embodied foundation models to emergent capabilities with a three-system architecture. *arXiv preprint arXiv:2608.15875*, 2026a.

Spirit AI Team. Spirit-v1.5: Clean data is the enemy of great robot foundation models. *Spirit AI Blog*, 2026. https://www.spirit-ai.com/en/blog/spirit-v1-5.

Xiaomi Robotics Team, Jun Guo, Piaopiao Jin, Jason Li, Peiyan Li, Yingyan Li, Futeng Liu, Wanli Peng, Optimus Qin, Yifei Su, et al. Xiaomi-robotics-1: Scaling vision-language-action models with over 100k hours of real-world trajectories. *arXiv preprint arXiv:2607.15330*, 2026b.

Yang Tian, Yuyin Yang, Yiman Xie, Zetao Cai, Xu Shi, Ning Gao, Hangxu Liu, Xuekun Jiang, Zherui Qiu, Feng Yuan, Yaping Li, Ping Wang, Junhao Cai, Jia Zeng, Hao Dong, and Jiangmiao Pang. InternData-A1: Pioneering

high-fidelity synthetic data for pre-training generalist policy. *arXiv preprint arXiv:2511.16651*, 2025.

Homer Rich Walke, Kevin Black, Tony Z Zhao, Quan Vuong, Chongyi Zheng, Philippe Hansen-Estruch, Andre Wang He, Vivek Myers, Moo Jin Kim, Max Du, et al. Bridgedata v2: A dataset for robot learning at scale. In *Conference* *on robot learning*, pages 1723–1736. PMLR, 2023.

Hao Wang, Xiaobao Wei, Jingyang He, Chengyu Bai, Chun-Kai Fan, Jiajun Cao, Jintao Chen, Ying Li, Shanyu Rong, Ming Lu, et al. Vega: Visual encoder grounding alignment for spatially-aware vision-language-action models. *arXiv* *preprint arXiv:2605.10485*, 2026a.

Hao Wang, Jiajun Wen, Jingzhi Liu, Shuoshuo Xue, Zhiliang Chen, Min Lin, Yicheng Chang, Xiaoyu Guo, Yukang

Zhuo, Zheng Chong, et al. Ewam: Emergent depth-wise specialization in a unified embodied model–from semantic

understanding through visual foresight to action. *arXiv preprint arXiv:2609.39973*, 2026b.

Jianyuan Wang, Minghao Chen, Nikita Karaev, Andrea Vedaldi, Christian Rupprecht, and David Novotny. VGGT: Visual geometry grounded transformer. In *Proceedings of the IEEE/CVF Conference on Computer Vision and*

*Pattern Recognition*, pages 5294–5306, 2025.

Jingbo Wang, Wenxuan Song, Wenhao Yu, Han Zhao, Xi Wang, Jiayi Chen, Donglin Wang, Yan Wang, and Haoang Li. Discrete forcing: Infusing discrete guidance into continuous denoising for few-step action experts. *arXiv preprint* *arXiv:2609.39526*, 2026c.

Sen Wang, Liu Liu, Xinjiang Wang, Zequn Chen, Haoyi Jiang, Taojun Ding, Tingyang Xiao, Zhizhong Su, Jie Wang, and Sanping Zhou. Cogwam: Aligning semantic cognition with world action modeling via event-driven interfaces. *arXiv preprint arXiv:2609.37721*, 2026d.

Yuran Wang, Siqiao Huang, Mingleyang Li, Chenhao Zhang, Jiaqi Liang, Weiyang Jin, Yue Chen, Xuemin Chi, Donghao Zhou, Qize Yu, et al. Openwam: An open, modular exploration towards systematic world-action model pretraining. *arXiv preprint arXiv:2609.07398*, 2026e.

John Won, Kyungmin Lee, Huiwon Jang, Dongyoung Kim, and Jinwoo Shin. Dual-stream diffusion for world-model augmented vision-language-action model. *arXiv preprint arXiv:2510.27607*, 2025.

Haoyu Wu, Diankun Wu, Tianyu He, Junliang Guo, Yang Ye, Yueqi Duan, and Jiang Bian. Geometry forcing: Marrying video diffusion and 3d representation for consistent world modeling. *arXiv preprint arXiv:2507.07982*, 2025a.

Kun Wu, Chengkai Hou, Jiaming Liu, Zhengping Che, Xiaozhu Ju, Zhuqin Yang, Meng Li, Yinuo Zhao, Zhiyuan Xu, Guang Yang, et al. Robomind: Benchmark on multi-embodiment intelligence normative data for robot manipulation. *arXiv preprint arXiv:2412.13877*, 2024.

Shihan Wu, Xuecheng Liu, Shaoxuan Xie, Pengwei Wang, Xinghang Li, Bowen Yang, et al. RoboCOIN: An open-sourced bimanual robotic data collection for integrated manipulation. *arXiv preprint arXiv:2511.17441*, 2025b.

Lishan Yang, Wenxuan Song, Xi Wang, Pingyue Sheng, Zheng Fang, Ziyang Zhou, Junjie He, Haodong Yan, Jiayi Chen, Nan Sun, et al. 4d-wam: Infusing spatiotemporal awareness into world action models through trajectory fields. *arXiv preprint arXiv:2608.08023*, 2026a.

Tianhang Yang, Yanze Zheng, Junjie Wang, Wei-Bin Kou, Ruotong Li, and Yujiu Yang. Route by kinematics, act by observation: Kinematics-supervised expert routing in moe-augmented vla. *arXiv preprint arXiv:2607.26807*, 2026b.

Yandan Yang, Shuang Zeng, Tong Lin, Xinyuan Chang, Dekang Qi, Junjin Xiao, Haoyun Liu, Ronghan Chen, Yuzhi Chen, Dongjie Huo, et al. Abot-m0: Vla foundation model for robotic manipulation with action manifold learning, 2026. *arXiv preprint arXiv:2602.11236*, 2026c.

Seonghyeon Ye, Yunhao Ge, Kaiyuan Zheng, Shenyuan Gao, Sihyun Yu, George Kurian, Suneel Indupuru, You Liang Tan, Chuning Zhu, Jiannan Xiang, et al. World action models are zero-shot policies. *arXiv preprint arXiv:2602.15922*, 2026.

Cheng Yin, Wang Xu, Junpeng Yang, Sikyuen Tam, Hanyu Liu, Yuan Yao, Xiangrui Zeng, Junbo Cui, Yequan Wang, Zhouping Yin, et al. Simplememvla: A simple but effective native-video memory for vision-language-action models. *arXiv preprint arXiv:2609.05533*, 2026.

Qize Yu, Lianrui Fan, Boyu Chen, Jiaqi Liang, Xini Ding, Yue Chen, Zetian Song, Yuran Wang, Yi Zou, Kaixuan Wang, et al. Groundingpi: A grounding foundation model towards physical intelligence with visual primitives. *arXiv*

*preprint arXiv:2609.39601*, 2026.

Haoqi Yuan, Zhixuan Liang, Anzhe Chen, Ye Wang, Haoyang Li, Pei Lin, Yiyang Huang, Zixing Lei, Tong Zhang,

Jiazhao Zhang, et al. Qwen-robotmanip technical report: Alignment unlocks scale for robotic manipulation foundation

models. *arXiv preprint arXiv:2606.17846*, 2026a.

Haoqi Yuan, Zhixuan Liang, Anzhe Chen, Ye Wang, Haoyang Li, Pei Lin, Yiyang Huang, Zixing Lei, Tong Zhang,

Jiazhao Zhang, et al. Qwen-robotmanip technical report: Alignment unlocks scale for robotic manipulation foundation

models. *arXiv preprint arXiv:2606.17846*, 2026b.

Yihan Zeng, Minghao Ye, Yiyuan Chen, Yide Shentu, Philipp Wu, Zike Yan, and Zhongyu Li. Kemo: Event-driven

keyframe memory for long-horizon robot manipulation with vla policies. *arXiv preprint arXiv:2606.23589*, 2026.

Xiaohua Zhai, Basil Mustafa, Alexander Kolesnikov, and Lucas Beyer. Sigmoid loss for language image pre-training. In *Proceedings of the IEEE/CVF international conference on computer vision*, pages 11975–11986, 2023.

Renshan Zhang, Rui Shao, Gongwei Chen, Miao Zhang, Kaiwen Zhou, Weili Guan, and Liqiang Nie. Falcon: Resolving visual redundancy and fragmentation in high-resolution multimodal large language models via visual registers. *arXiv* *preprint arXiv:2501.16297*, 2025.

Xuancheng Zhang, Xuetao Liu, Qianying Tang, Jizhe Wang, Runsheng Wang, Zhijing Cheng, Bochen Lin, Haoran Wen, Ming Li, Kun Zhan, et al. Me-dex 1.0: Bringing heterogeneous tactile sensing into world action modeling.

*arXiv preprint arXiv:2609.21449*, 2026.

Juntu Zhao, Wenbo Lu, Di Zhang, Yufeng Liu, Yushen Liang, Tianluo Zhang, Yifeng Cao, Junyuan Xie, Yingdong Hu, Shengjie Wang, et al. Do you need proprioceptive states in visuomotor policies? *arXiv preprint arXiv:2509.18644*, 2025.

Mengfei Zhao, Dihong Huang, Yikai Tang, Peihao Li, Mingxuan Yan, Ruiqi Zhuang, Yanjia Huang, Jie Wang, Hai Zhai, Tony Zhou, et al. Axis: A growable community-driven data engine for scalable robot manipulation. *arXiv* *preprint arXiv:2607.21588*, 2026.

Jinliang Zheng, Jianxiong Li, Zhihao Wang, Dongxiu Liu, Xirui Kang, Yuchun Feng, Yinan Zheng, Jiayin Zou, Yilun Chen, Jia Zeng, et al. X-vla: Soft-prompted transformer as scalable cross-embodiment vision-language-action model. *arXiv preprint arXiv:2510.10274*, 2025a.

Ruijie Zheng, Jing Wang, Scott Reed, Johan Bjorck, Yu Fang, Fengyuan Hu, Joel Jang, Kaushil Kundalia, Zongyu Lin, Loic Magne, et al. Flare: Robot learning with implicit world modeling. *arXiv preprint arXiv:2505.15659*, 2025b.

Chuning Zhu, Raymond Yu, Siyuan Feng, Benjamin Burchfiel, Paarth Shah, and Abhishek Gupta. Unified world models: Coupling video and action diffusion for pretraining on large robotic datasets. *arXiv preprint arXiv:2504.02792*, 2025.

## A Additional Results

This section provides additional experimental results to complement the evaluations in the main paper. These

results offer a more detailed view of the downstream performance of SLA following continual pre-training and

task-specific post-training, illustrating its strengths and remaining challenges across manipulation tasks and

evaluation settings.

**A.1** **Per-task Results on RoboTwin 2.0 Benchmark**

**Table 12** Per-task success rates of SLA on RoboTwin 2.0 (%, ↑). Each task is evaluated for 100 trials per setting.

Task order follows the official leaderboard (Chen et al., 2025b): tasks 1–25 are on the left and 26–50 on the right.

Task Clean2Clean Clean2Random Task Clean2Clean Clean2Random

Adjust Bottle 99 99 Place Can Basket Beat Block Hammer 83 68 Place Cans Plasticbox Place Container Plate Blocks Ranking RGB 94 90 Blocks Ranking Size 68 54 Place Dual Shoes Click Alarmclock 100 96 Place Empty Cup Click Bell 100 93 Place Fan Dump Bin Bigbin 97 85 Place Mouse Pad Grab Roller 100 100 Place Object Basket Handover Block 91 38 Place Object Scale Handover Mic 100 94 Place Object Stand Hanging Mug 41 31 Place Phone Stand Lift Pot 100 96 Place Shoe Move Can Pot 93 62 Press Stapler Move Pillbottle Pad 94 67 Put Bottles Dustbin

Move Playingcard Away 100 95 Put Object Cabinet Move Stapler Pad 33 41 Rotate QRcode Open Laptop 96 94 Scan Object Open Microwave 96 59 Shake Bottle Horizontally Pick Diverse Bottles 80 50 Shake Bottle Pick Dual Bottles 97 55 Stack Blocks Three Place A2B Left 97 89 Stack Blocks Two Place A2B Right 92 80 Stack Bowls Three Place Bread Basket 87 79 Stack Bowls Two Place Bread Skillet 89 73 Stamp Seal

Place Burger Fries 98 96 Turn Switch

Mean over all 50 tasks 85.96 72.34

Table 12 reports the success rates of SLA on all 50 RoboTwin 2.0 tasks. The policy is post-trained on clean

demonstrations and evaluated for 100 trials per task in the Clean2Clean and Clean2Random settings, with

the latter introducing domain randomization. Performance remains strong in both settings on several tasks:

Grab Roller and Shake Bottle each achieve 100% success, while Adjust Bottle reaches 99%. Other tasks show

larger gaps between the two settings. For example, success rates decrease from 96% to 40% on Place Cans

Plasticbox and from 91% to 38% on Handover Block. These differences reveal task-dependent sensitivity to

scene variation: strong performance under clean conditions does not always translate into equally reliable

execution under randomization.

**A.2** **Per-task Results on RoboCasa-Panda Benchmark**

Table 13 presents the per-task success rates of SLA on the 24 RoboCasa-Panda tasks. Each value is averaged

over three evaluation seeds, with 50 trials per task and seed. The breakdown reveals substantial variation across

kitchen manipulation tasks. SLA performs well on several articulated-object interactions, reaching 97.3% on

CloseDrawer and 95.3% on OpenDoubleDoor. Strong performance also extends to appliance operation, with

93.3% success on TurnOnMicrowave.

**Table 13** Per-task success rates of SLA on RoboCasa-Panda (%, ↑). Each value is the arithmetic mean over three

evaluation seeds (195, 196, and 197), with 50 trials per task and seed (150 trials per task; 3,600 trials in total). Tasks

follow the evaluation-protocol order, with tasks 1–12 on the left and 13–24 on the right.

Task Mean SR (%) ↑ Task Mean SR (%) ↑

PnPCounterToCab 54.7 OpenDrawer 84.0 CloseDrawer 97.3 PnPCabToCounter 21.3 PnPCounterToSink 68.0 TurnOnStove 49.3 PnPSinkToCounter 58.0 TurnOffStove 22.7 TurnOnSinkFaucet 72.0

PnPCounterToMicrowave 41.3

PnPMicrowaveToCounter 34.7 TurnOffSinkFaucet 94.0 TurnSinkSpout 82.0 PnPCounterToStove 75.3 PnPStoveToCounter 67.3 CoffeeSetupMug 25.3 OpenSingleDoor 77.3 CoffeeServeMug 61.3 CoffeePressButton 85.3 CloseSingleDoor 92.0 OpenDoubleDoor 95.3 TurnOnMicrowave 93.3 CloseDoubleDoor 90.0 TurnOffMicrowave 100.0

Mean over all 24 tasks 68.4

**A.3** **Per-task Results on RoboDojo-Real Benchmark**

**Table 14** Per-task results of SLA on the RoboDojo real-world benchmark. Score (↑) is scaled to 0–100, and SR (%, ↑)

measures task completion. Means give equal weight to the six tasks within each embodiment; the overall average gives

equal weight to the three embodiments.

Embodiment Task Score ↑ SR (%) ↑

cover\_blocks 65.0 store\_in\_safe 100.0

pack\_and\_pour\_fruit 70.0 make\_bread 0.0 make\_food 29.0 insert\_tubes 40.0 Mean 50.7 38.3

ARX X5

stand\_up\_bottles 95.0 stack\_bowls 90.0

stack\_and\_cover\_blocks 30.0 insert\_charger 5.0 fill\_pen\_holder 72.0

put\_objects\_into\_basket 70.0 Mean 60.3 53.3

Piper

sweep\_blocks 0.0 disassemble\_LEGO 0.0 classify\_objects 48.0 hang\_mugs 8.0 cap\_pen 18.0

pack\_objects\_into\_backpack 22.0 Mean 16.0 10.0

Piper X

Overall average 42.3 33.9

Table 14 details the results of SLA on 18 RoboDojo-Real tasks across ARX X5, Piper, and Piper X, following

joint post-training of a single policy on all three embodiments. Scores on a 0–100 scale capture partial task

progress, whereas success rates measure complete task execution. On ARX X5, store\_in\_safe achieves a score

of 100.0 and a success rate of 100%. On Piper, stand\_up\_bottles and stack\_bowls each reach 90% success.

On Piper X, classify\_objects achieves 40% success, while cap\_pen and hang\_mugs obtain scores of 18.0 and

8.0 despite zero complete successes.

**A.4** **RoboDojo-Sim Benchmark**

**Table 15 RoboDojo simulation benchmark results across five capability dimensions.** Score (↑) captures partial task

progress, and SR (%, ↑) measures binary task completion. Results of the compared methods are taken from the official

leaderboard (Chen et al., 2026b), and SLA is evaluated locally. Per-task results are shown in Table 16. **Bold** and

underline denote the best and second-best displayed values.

Generalization Precision Long-Horizon Memory Open Average

Method

Score SR Score SR Score SR Score SR Score SR Score SR

InternVLA-A1.5 (Cai et al., 2026a) 10.4 6.8 15.2 10.2 23.8 13.8 4.9 3.6 1.4 1.4 11.2 7.1

π0.5 (Intelligence, 2025) 13.4 8.2 12.4 5.5 23.5 14.7 5.9 4.7 2.0 1.7 11.4 6.9

SimpleMemVLA (Yin et al., 2026) 6.4 4.0 7.4 2.9 14.6 5.5 0.9 0.8 12.6 9.3 **33.7** **33.2**

KinRT (Yang et al., 2026b) 14.0 8.6 15.7 9.9 26.4 18.1 4.8 3.6 13.0 8.8 **4.2** **3.8**

CogWAM (Wang et al., 2026d) 12.8 9.3 20.5 27.4 8.2 7.0 2.9 2.7 14.3 10.3 **14.6** **18.2**

EWAM (Wang et al., 2026b) 15.1 12.3 18.1 7.4 6.0 1.1 0.8 15.2 9.4 **9.7** **22.2** **30.2**

Spatial Forcing 14.1 9.3 17.3 10.6 23.3 14.6 5.4 4.1 1.8 1.6 12.4 8.0

SLA (Ours) 9.4 16.0 11.2 22.3 11.9 26.2 25.8 2.0 1.9 **15.3** **16.4** **12.0**

Table 15 compares SLA with methods from the official RoboDojo-Sim leaderboard (Chen et al., 2026b), which

evaluates 42 base tasks across five capability dimensions; each Generalization task also has a randomized

variant, giving 54 task configurations. A single policy is post-trained on the simulation demonstrations with

the memory mechanism in section B; for this benchmark, spatial alignment is applied only during continual

pre-training. SLA obtains the highest average Score and SR among the compared methods, 16.4 and 12.0%,

exceeding π0.5 by 5.0 points and 5.1 percentage points. The largest gain appears in Memory, where SLA

reaches 26.2 and 25.8%, second only to SimpleMemVLA and well above the other methods, which reach at

most 8.2 and 7.0%. Generalization achieves the highest Score of 15.3, whereas Long-Horizon remains below

most baselines at 22.3 and 11.9%.

Table 16 details the results on all 54 configurations. The best result is obtained on cover\_blocks, with a Score

of 92.2 and 90% success, while stack\_bowls, put\_bottles\_into\_dustbin, build\_tower, and match\_and\_-

pick\_from\_conveyor reach 65% to 70% success. Within Memory, however, swap\_blocks, swap\_T, press\_-

by\_number, and imitate\_sorting\_sequence have no successful episodes. Randomized layouts substantially

reduce performance: success decreases from 70% to 10% on stack\_bowls and from 45% to 15% on pour\_-

liquid\_into\_cup. Several tasks also show partial progress without completion, such as organize\_table with a

Score of 41.2 and 0% success. In the Open dimension, general\_pickup is the only task with non-zero success,

and seven of the eight Open tasks are absent from the post-training demonstrations. These results indicate

that randomized layouts, full multi-stage completion, and tasks without demonstrations remain the main

challenges.

## B Memory Mechanism

As illustrated in Section 4.3.4, we utilize a memory mechanism for RoboDojo-Real post-training stage. Several

recent VLA models incorporate memory through dedicated modules (Shi et al., 2026b,a; Zeng et al., 2026;

Sridhar et al., 2025; Li et al., 2026b). Our memory mechanism instead supplies selected past frames of the

main camera to the policy as additional image inputs, which are processed by the same vision-language

backbone as the current views.

**B.1** **Memory Construction**

Let Ik denote the k-th main-camera frame of the current episode, where k = 0 is the first frame, and let f be

the recording frequency of the embodiment (f = 25 for Piper X and f = 30 for ARX X5 and Piper). When

**Table 16** Per-task results of SLA on the RoboDojo simulation benchmark. Score (↑) is scaled to 0–100, and SR (%, ↑)

measures task completion, as in Table 15. Task order follows the official leaderboard (Chen et al., 2026b), with each

Generalization task followed by its randomized (\_random) variant; configurations 1–27 are on the left and 28–54 on

the right. The overall average gives equal weight to the five capability dimensions.

Score ↑ SR (%) ↑ Score ↑ SR (%) ↑

Task Task

stack\_bowls 74.5 70 pour\_balls\_into\_vase 20.0 stack\_bowls\_random 19.0 10 play\_Xylophone 0.0 push\_T 0.0 0 deposit\_coin 2.0 push\_T\_random 0.0 0 insert\_key 12.8 pack\_objects\_into\_box 17.2 5 build\_tower 69.0 put\_bottles\_into\_dustbin 76.8 pack\_objects\_into\_box\_random 14.8 0 fold\_clothes 39.0 35 play\_tic\_tac\_toe 3.0 classify\_objects 34.0 fold\_clothes\_random 29.0 20 hang\_mugs 14.8 0 fill\_pen\_holder 21.2 hang\_mugs\_random 3.0 0 fill\_egg\_holder 2.2 sweep\_blocks 5.0 5 organize\_table 41.2 play\_stacking\_toy 0.0 sweep\_blocks\_random 0.0 0 pour\_liquid\_into\_cup 45.0 45 make\_kong 0.0 pour\_liquid\_into\_cup\_random 15.0 15 cover\_blocks 92.2 match\_and\_pick\_from\_conveyor 65.0 make\_toast 13.8 0 make\_toast\_random 2.5 0 swap\_T 0.0 press\_by\_number 0.0 arrange\_largest\_number 5.5 0

arrange\_largest\_number\_random 1.0 0 imitate\_sorting\_sequence 0.2 sort\_nesting\_dolls\_by\_size 0.0 0 swap\_blocks 0.0

sort\_nesting\_dolls\_by\_size\_random 0.0 0 align\_blocks 0.0 solve\_equation 0.0 store\_laptop\_and\_headphones 34.0 15

store\_laptop\_and\_headphones\_random 15.0 0 stack\_blocks\_by\_language 0.0 stack\_blocks 17.0 5 general\_pickup 15.0 stack\_blocks\_random 1.5 0 classify\_objects\_by\_language 1.0 fasten\_screws 4.5 0 pick\_from\_conveyor\_by\_image 0.0 insert\_tubes 20.0 5 store\_tools\_in\_toolbox 0.0 plug\_in\_charger 0.0 0 pour\_by\_language 0.0

Mean over all five dimensions 16.4 12.0

generating an action chunk at frame t, the memory context consists of nine main-camera frames:

![Equation 12](assets/sla-scaling-spatial-language-action-model-via-continual-pre-training-61a08ffe/eq-12.png)

that is, the episode-initial frame followed by one frame per second over the preceding eight seconds, ordered

from the oldest to the most recent. The initial frame records the scene layout before manipulation and remains

available throughout the episode, while the recent frames capture short-term progress and motion that a single

frame cannot convey. Within the first eight seconds of an episode, the missing recent frames are replaced by

the initial frame. Memory frames are taken only from the main camera, while the wrist cameras contribute

only their current frames.

**B.2** **Memory Encoding**

Each memory frame is resized to the resolution of the current views and encoded by the same SigLIP

encoder (Zhai et al., 2023) into 256 visual tokens. Within the prefix, the image tokens are arranged in

temporal order, namely the initial frame, the recent frames from the oldest to the most recent, and the

three current views, followed by the language tokens. This order is conveyed only by the token positions,

without additional temporal embeddings. Like the current-view tokens, the memory tokens interact with the

other prefix tokens through full attention and are accessible to the action expert. The memory frames are

excluded from the spatial alignment branch: they are not passed to OmniVGGT, and Lalign in Equation (5)

is computed only over the current-view tokens.

**B.3** **Training and Inference**

During post-training, the data loader retrieves the memory frames of each training sample according to

Equation (11).During deployment, an online buffer records the main-camera frame at the camera frequency,

including the control steps at which no new action chunk is requested, and retains the initial frame together

with the frames of the most recent eight seconds. Whenever a new action chunk is requested, the buffer

assembles Mt following Equation (11), so that the memory observed at inference matches the one constructed

during training. The buffer is cleared at the start of each episode to prevent leakage across episodes.
