---
title: "CodeV: Taming Video Generation via Agentic Coding"
source: "Hugging Face Daily & Monthly Papers"
source_id: "huggingface-papers"
category: "paper"
url: "https://arxiv.org/pdf/2612.07890"
author: ""
published: "2026"
fetched_at: "2026-12-17T10:15:17+00:00"
tags: []
---

# CodeV: Taming Video Generation via Agentic Coding

_Original: https://arxiv.org/pdf/2612.07890_

Longbin Ji∗ Wenxue Li∗ Kaifei Wang∗ Yujia Zhang∗ Jiaqi Xu Quande Liu† Songlian Li Xiaodi Li Le Wang Xi Chen

## Online Video BU, Tencent

∗Equal Contribution. †Corresponding Author.

https://codev-project.github.io/

**(1) Fine-grained Intent Alignment**

**0 s** **3.0 s** **6.0 s** **9.0 s** **12.0 s** **15.0 s**

**(2)  Accurate and Expressive Motion Dynamics**

**(3)  Persistent Scene-state Consistency**

## WIDE VIEW

![Figure 1](assets/codev-taming-video-generation-via-agentic-coding-5ff2048a/figure-01.png)

*Figure 1: CodeV enables video generation under complex constraints through agentic coding. We showcase three key capabilities of CodeV: (1) Fine-grained intent alignment, accurately satisfying detailed textual instructions and visual references, (2) Accurate and expressive motion dynamics, producing complex body movements with precise temporal coordination, and (3) Persistent scenestate consistency, maintaining coherent spatial layouts and object states throughout the video.*

## Abstract

Recent advances in video generation are shifting the paradigm from coarsegrained synthesis toward fine-grained directorial control. However, existing models still struggle to satisfy complex, compositional constraints, particularly in achieving fine-grained intent alignment, accurate and expressive motion dynamics, and persistent scene–state consistency across shots and viewpoints. To address these challenges, we propose **CodeV**, a framework that couples code-driven spatiotemporal proxy generation with diffusion-based photorealistic video synthesis. Rather than relying on implicit text prompts, CodeV leverages executable code as a verifiable symbolic bridge to explicitly decompose intricate instructions, enforce deterministic motion rules, and maintain persistent scene states, while delegating realistic appearance rendering to video diffusion models. To construct accurate proxies under intricate constraints, we develop Hierarchical Agent Orchestration for coordinated constraint interpretation, spatiotemporal planning, adaptive motion modeling, and code generation, together with Constraint-Aware Adaptive Refinement for execution-based verification and targeted iterative correction. We further introduce a Generalized Proxy Renderer that combines Cross-Granularity Proxy Training with proxy-prompt alignment, enabling precise spatiotemporal control and robust generalization across proxies of varying geometric complexity.

![Figure 2](assets/codev-taming-video-generation-via-agentic-coding-5ff2048a/figure-02.png)

*Figure 2: Limitations of existing video generation models in handling complex constraints. *Top*: Given a reference image and a specified camera trajectory, Seedance 2.5 \[39\] deviates from the intended camera path, whereas CodeV follows the prescribed trajectory more accurately. *Bottom*: Given an instruction to perform a side flip followed by a backflip, MiniMax H3 \[32\] instead generates three front flips, violating both the specified action types and the required sequence. In contrast, CodeV faithfully executes the requested actions in the correct order.*

Its versatility extends beyond agentic coding to broader 3D content creation and animation workflows. Furthermore, we introduce CodeVid-Bench, a comprehensive benchmark featuring intertwined action, camera, and scene-state constraints. Extensive experiments on CodeVid-Bench and a public benchmark demonstrate that CodeV substantially outperforms state-of-the-art open-source video generation models and achieves performance comparable to leading closed-source models in constraint satisfaction, motion quality, and scene-state consistency.

## 1 Introduction

The rapid evolution of video generation models \[53, 17, 40, 37, 44, 57, 13\] has enabled the synthesis of high-fidelity videos with remarkable visual realism. Meanwhile, recent advances in referenceconditioned video generation have substantially improved the ability to faithfully adhere to diverse reference inputs \[33, 3, 25, 24, 14, 18, 32, 27, 36, 39\]. Together, these advances are shifting video generation from coarse-grained synthesis toward fine-grained, directorial control, which requires models to simultaneously satisfy multiple intricate constraints.

However, synthesizing videos under complex constraints remains challenging (Fig. 2), manifested in three key aspects: **(1) Fine-grained intent alignment**: Existing models struggle to precisely satisfy intricate textual instructions and implicit visual references, particularly when multiple conditions must be met simultaneously. **(2) Accurate and expressive motion dynamics**: Precisely controlling subject movements and camera trajectories remains difficult, with generated videos frequently suffering from trajectory drift, temporal misalignment, and uncoordinated subject– camera interactions. **(3) Persistent scene state consistency**: Across shots, viewpoints, and time steps, models frequently fail to preserve coherent spatial layouts and underlying scene states.

Recently, large language models (LLMs) have demonstrated remarkable capabilities in under-standing complex instructions and generating executable programs. Compared with implicit natural language prompts, code provides a structured, verifiable representation for enforcing deterministic rules, such as timing, subject motion, camera trajectories, and shot transitions, while tracking explicit scene states across time and viewpoints. These programmatic constraints can be rendered into explicit spatiotemporal proxies (*e.g*., clay-rendered videos) that specify fine-grained spatial-temporal layout, whereas video diffusion models excel at turning such structural guidance into photorealistic visuals. Motivated by this, we propose CodeV, a framework that couples code-driven proxy generation with diffusion-based synthesis for controllable video generation with strong intent alignment, precise motion, and consistent scene states.

Constructing executable spatiotemporal scenes under complex constraints requires coordinated semantic understanding, spatiotemporal planning, motion control, and code implementation, making it challenging to jointly satisfy diverse and interdependent constraints. To address this,

our coding agent features two key designs. **First**, Hierarchical Agent Orchestration coordinates specialized agents for constraint interpretation, spatiotemporal planning, and code generation, while adaptively selecting scene representations and motion tools to balance control precision and motion expressiveness. **Second**, Constraint-Aware Adaptive Refinement addresses errors arising at different stages by verifying executed scenes against the original constraints, identifying constraint violations, and dynamically routing corrective actions to the appropriate agents and tools. Together, these designs enable precise and expressive proxy video construction through iterative verification and refinement.

Moreover, we introduce a generalized proxy-conditioned renderer that supports not only lightweight clay proxies generated by our coding agent but also structural proxies of varying geometric complexity, ranging from coarse blockouts to detailed 3D assets. Such versatility extends its applicability beyond our agentic coding framework to broader content creation workflows, such as transforming artist-authored 3D scenes and animations into high-quality videos.

**First**, we introduce Cross-Granularity Proxy Training to train a single renderer on low-, mid-, and high-poly proxies. We mix these proxy-conditioned examples with camera-motion references, multi-reference samples, and text-to-video data. This enables the renderer to faithfully follow spatiotemporal guidance from diverse clay proxies while satisfying user-specified appearance and other fine-grained requirements. **Second**, we introduce proxy-prompt alignment to clarify the role of proxy references and resolve conflicts between the original textual instructions and proxy videos. Based on the program execution metadata, we align the action timing, camera trajectories, shot transitions, and subject states with the generated proxy. Together, these designs enable faithful constraint transfer and high-quality video synthesis across diverse proxy representations.

The main contributions of this work are:

- We propose **CodeV**, a framework for video generation under complex constraints that couples agentic proxy generation with diffusion-based video synthesis. We develop Hierarchical Agent Orchestration and Constraint-Aware Adaptive Refinement to construct spatiotemporal proxies that faithfully encode user-specified constraints, motion trajectories, and persistent scene states.

- We propose **Generalized Proxy Rendering** that combines Cross-Granularity Proxy Training with proxy-prompt alignment to achieve precise spatiotemporal control and robust generalization across proxies of varying geometric complexity, extending its applicability beyond agentic coding to broader 3D content creation and animation workflows.

- We construct **CodeVid-Bench**, a benchmark that features complex video generation requests with intertwined action, camera, and scene-state constraints to evaluate instruction following, motion quality, and scene consistency. Extensive experiments on CodeVid- Bench and public benchmark demonstrate the effectiveness and generalizability of CodeV.

## 2 Related Work

**Video Generation and Controllable Synthesis.** While text-to-video models have achieved remarkable visual quality \[53, 17, 40, 37, 44, 57, 13\], video generation is increasingly advancing toward finer-grained control and stronger instruction following. On one hand, prompt-driven methods have evolved from coarse descriptions toward detailed, structured, and instruction-following generation to specify scenes, actions, and temporal dynamics \[9, 47, 59, 51, 22, 30, 41, 55, 4\]. On the other hand, conditioning on reference images or reference videos has expanded toward reference-guided control across commercial systems \[3, 25, 36, 39, 24, 14, 18, 32, 27\] and academic models \[23, 19, 43, 50, 7, 35, 58, 5, 34, 29, 45, 6, 16\], introducing targeted visual cues such as subject appearance, motion, camera movement, or structure.

**Code-Driven Video Generation.** Generating videos from code or structured programs has emerged as a promising way to enforce spatial and physical consistency beyond unconstrained text prompts. Code-based world models track executable state transitions and render them through intermediate proxies \[8, 20, 10, 52, 46\]. CodeV focuses on video generation under complex and interdependent constraints, leveraging hierarchical agent orchestration to precisely coordinate subject actions and camera movements while maintaining scene-state consistency across shots.

![Figure 3](assets/codev-taming-video-generation-via-agentic-coding-5ff2048a/figure-03.png)

*Figure 3: **Overview of CodeV.** (a) **Proxy Generation via Agentic Coding.** Given textual instructions and visual references, CodeV generates executable code through hierarchical agent orchestration and iteratively refines it through constraint-aware verification, producing proxy videos that faithfully capture the intended spatial layout, motion dynamics, and camera trajectories. (b) **Generalized Proxy Rendering.** The CodeV-Renderer synthesizes high-quality videos from verified proxies and aligned prompts, while generalizing across proxy representations of varying geometric complexity and detail.*

**Proxy-Conditioned Video Generation.** Recent methods adapt video generators to structural proxies, enabling explicit control over scene layout, motion, and state changes \[8, 20, 12, 52, 48, 26\]. Further advances support real-time streaming and diverse structural conditions \[10, 56, 42, 31\]. We focus on robustness across geometric detail, training a unified renderer on clay proxy videos ranging from coarse blockouts to detailed meshes to support diverse proxy representations.

## 3 Method

As illustrated in Fig.3, CodeV addresses complex video generation constraints by separating explicit spatiotemporal modeling from realistic video synthesis. We first introduce a two-stage framework that bridges executable programs and realistic video generation (Sec.3.1). We then present Proxy Generation via Agentic Coding (Sec.3.2), which integrates hierarchical agent orchestration and execution-based adaptive refinement to construct proxies under complex spatiotemporal constraints. Finally, we introduce Generalized Proxy Rendering (Sec.3.3), which combines dedicated renderer training and and proxy-prompt alignment to enable faithful and high-quality video synthesis across diverse proxy representations.

### 3.1 Problem Formulation

Given a user input U = (T , R), comprising a text instruction T and optional visual references R, our goal is to generate a video V that faithfully satisfies complex spatial and temporal constraints, including subject interactions, action sequences, camera trajectories, and persistent scene states, while maintaining photorealistic appearance and natural motion.

To achieve this, we propose **CodeV**, a two-stage framework that combines agentic coding with proxy-conditioned video generation. First, a coding-agent pipeline translates user constraints into

an executable program C, which is executed to produce a proxy video P and execution metadata M recording subject trajectories, camera states, and shot timing:

![Equation 1](assets/codev-taming-video-generation-via-agentic-coding-5ff2048a/eq-01.png)

where E denotes the Three.js-based code execution process. Second, Generalized Proxy Rendering synthesizes the final video conditioned on the proxy and a proxy-aligned prompteT :

![Equation 2](assets/codev-taming-video-generation-via-agentic-coding-5ff2048a/eq-02.png)

*Gθ* ,

where *Gθ* denotes our proxy-conditioned renderer, which preserves the proxy’s spatial and temporal constraints while synthesizing realistic appearance and natural motion.

### 3.2 Proxy Generation via Agentic Coding

#### 3.2.1 Hierarchical Agent Orchestration

When reference images R (*e.g.*, character sheets, layout dia- **Global Spatiotemporal Planning.** grams, or trajectory charts) are provided, the *Parser* identifies the depicted subjects and extracts spatial constraints such as relative positions, poses, and facing directions. The *Director* then merges the text request and parsed visual constraints into a shot-by-shot storyboard specifying subject positions, action intervals, camera movements, and cross-shot state transitions. Crucially, the Director keeps actor and camera schedules separate on the same clock, enabling independent control over the same time interval.

The *Choreographer* categorizes each planned action **Adaptive Representation and Tool Routing.** as easy, medium, or hard, and makes two adaptive routing decisions. *(i) Body representation selection.* To balance modeling complexity and motion expressiveness, when all planned actions are easy, actors use rigid blockout bodies to convey coarse trajectories and timing, leaving detailed body movements to the video generator. If any medium or hard action is present, all actors switch to articulated bodies to enable explicit joint-level control. *(ii) Action tool routing.* To improve motion accuracy and naturalness, hard actions (*e.g.*, martial arts and backflips) are routed to a specialized text-to-motion model \[38\] to obtain motion skeletal assets, while the remaining actions are implemented through code-driven motion.

Following the storyboard and routed motion assets, the *Coder* **State-Consistent Code Generation.** writes the executable program C to control 3D geometry, object states, trajectories, articulation, and cameras. To ensure persistent scene–state consistency across shots, the Coder maintains a single shared 3D world state along a continuous timeline: once an event modifies an object (*e.g.*, an item is removed or opened), that change permanently updates the world state and automatically persists in later shots. When skeletal motion sequences are used, the Coder adjusts their timing, orientation, and root trajectories to ensure spatiotemporal alignment with the scene layout and surrounding props.

#### 3.2.2 Constraint-Aware Adaptive Refinement

The *Verifier* operates at two stages. First, for scenes involving **Execution-Based Verification.** articulated bodies, it inspects sparse pose previews before full scene rendering to identify local motion issues, such as ground penetration, floating feet, incorrect body orientation, and unintended motion repetition. Second, after full program execution (P, M) = E(C), the *Verifier* jointly examines the execution metadata M and rendered preview P against the user-specified constraints. The execution metadata M enables direct assessment of spatial relationships, motion trajectories, and event timing, even beyond the camera’s field of view, while the rendered preview P provides visual evidence for assessing camera framing, subject visibility, and interactions. Together, these complementary signals enable verification of both local motion quality and global spatiotemporal constraints.

Based on the verification results, the *Verifier* diagnoses the underlying **Targeted Error Routing.** causes of constraint violations and adaptively routes corrective feedback to the corresponding agents. Depending on the error source, refinement may involve revising the spatiotemporal plan, adjusting motion guidance, or correcting the code implementation. The revised code is then re-executed and verified, forming an iterative refinement loop under a fixed budget.

### 3.3 Generalized Proxy Rendering

#### 3.3.1 Proxy Representation

We adopt lightweight clay proxies with simplified geometry, texture-free materials, and basic shading. This representation allows the coding agent to focus on satisfying spatiotemporal constraints rather than reproducing visual appearance, leaving realistic geometry, materials, lighting, and fine-grained motion details to the video generator. This simplified representation substantially reduces proxy construction complexity and computational cost.

#### 3.3.2 Cross-Granularity Proxy Training

Existing pretrained video generators struggle to faithfully follow structural proxies, particularly those with simplified geometry, often exhibiting motion deviations and undesirable appearance transfer. Meanwhile, an ideal renderer should generalize across proxies of varying geometric complexity, ranging from coarse blockouts to detailed 3D assets, enabling general-purpose proxyguided video generation.

Moreover, different proxy granularities offer complementary advantages for training. Low-poly proxies encode essential spatial layouts and motion trajectories with minimal appearance bias but may lack precise articulation and contact information. High-poly proxies provide finer guidance for complex poses, local geometry, and subject–object interactions but may introduce excessive geometric constraints and undesirable appearance transfer. Training across these representations encourages the renderer to adaptively leverage structural cues according to user-specified constraints while retaining flexibility in synthesizing unconstrained details.

To this end, we adopt a multi-source data mixing strategy to enhance structural adherence while preserving general video generation capabilities. Our CodeV-Renderer is built upon MiniMax- H3 \[32\] and fine-tuned using a balanced mixture of text-to-video (T2V) and reference-to-video (R2V) data at a 1:1 ratio. Within the R2V subset, 50% consists of proxy-conditioned generation samples spanning low-, mid-, and high-poly representations, 30% of camera-motion reference samples, and 20% of multi-reference samples involving diverse subject, scene, and appearance references. This training strategy enhances structural adherence across different proxy granularities while maintaining robust generalization across diverse reference conditions.

#### 3.3.3 Proxy-Prompt Alignment

The video renderer requires both a proxy video P providing spatiotemporal guidance and a structured prompt specifying fine-grained semantics and the role of the proxy (*e.g*., binding \<Video 1\> as the structural reference for camera motion and action sequences). However, the original user prompt may lack explicit proxy-referencing instructions and conflict with the generated proxy in shot timing, camera trajectories, subject visibility, and orientation, compromising structural adherence and visual quality.

To resolve this, we iteratively refine the original prompt based on the program execution metadata M. First, we extract shot boundaries, camera trajectories, subject visibility, facing directions, and action timing from M. Guided by these details and shot previews, a multimodal agent introduces explicit structural-reference instructions for \<Video 1\> and aligns shot descriptions and \<Subject N\> assignments with the actual execution, while preserving the original appearance, audio, and action semantics. Finally, a rule-based validator checks the aligned prompteT against M for temporal accuracy, subject visibility, and camera and motion consistency. Inconsistent descriptions are iteratively refined to ensure cross-modal alignment.

## 4 CodeVid-Bench

Existing video generation benchmarks \[21\] primarily evaluate individual generation capabilities using short, relatively simple prompts with limited constraints. However, real-world directorial video generation requires models to simultaneously achieve *fine-grained intent alignment*, *accurate* *and expressive motion dynamics*, and *persistent scene-state consistency*. In such scenarios, generation failures often arise from the complex interactions among multiple spatiotemporal constraints rather than from individual constraints alone. To systematically evaluate video generation models under such compound constraints, we introduce **CodeVid-Bench**.

![Figure 4](assets/codev-taming-video-generation-via-agentic-coding-5ff2048a/figure-04.png)

*Figure 4: **Overview of CodeVid-Bench.** *Left:* An example illustrating the interplay of complex spatial, temporal, motion, and camera constraints within a single video generation request. *Middle:* The hierarchical constraint space spanning five major dimensions. *Right:* Benchmark statistics, including target video duration, number of subjects, prompt length, and number of reference images.*

### 4.1 Constraint Space and Task Construction

**Constraint Space.** As illustrated in Fig. 4, we organize the constraint space of CodeVid-Bench into five categories: (i) **Subject and Identity**, covering appearance binding, reference role decoupling, subject count, and scale. (ii) **Scene, Object, and World State**, encompassing spatial layout, object permanence, transformations, and persistent state changes. (iii) **Motion and Action**, specifying subject trajectories, complex body actions, and physical contact. (iv) **Camera and Cinematography**, governing camera movements, shot framing, viewpoints, and lens control. and (v) **Temporal** **and Narrative**, defining shot structures, timestamped actions, and causal event ordering. Rather than treating these constraints as isolated generation tasks, CodeVid-Bench emphasizes their composition and interdependencies within individual generation requests.

**Task Construction.** Each generation request comprises detailed textual instructions and multiple visual references that jointly specify the intended video content and its associated constraints. Beyond conventional appearance references (*e.g.*, character identity sheets and scene style guides), we incorporate structural control references (*e.g.*, top-view camera route maps with waypoint headings and timed multi-person scheduling diagrams) to specify spatial configurations, motion trajectories, and temporal relationships that are difficult to express precisely through text alone. Each request combines constraints from multiple categories, requiring video generators to jointly reason about and faithfully execute subject actions, camera movements, and scene-state evolution.

### 4.2 Coverage and Construction Statistics

CodeVid-Bench consists of 60 challenging, densely constrained generation requests spanning 5–18,s in duration. Each request contains 1–9 visual reference images and involves 1–8 subjects, covering diverse single-shot and multi-shot scenarios. Fig. 4 presents the distributions of target video duration, subject count, prompt length, and reference image count.

To ensure sufficient coverage of compound constraints, 65.0% of the requests simultaneously combine full-body action sequences, explicit camera trajectories, and object state changes within a single video. Moreover, 70.0% prescribe at least five sequential full-body actions, 81.7% involve multiple subjects, and 41.7% require multi-shot transitions. These statistics highlight the complexity of CodeVid-Bench in terms of both individual constraints and their composition.

### 4.3 Evaluation Dimensions and Metrics

We employ Gemini 3.1 Pro \[15\] as the VLM judge to evaluate generated videos on CodeVid-Bench across four complementary dimensions, each targeting a key aspect of video generation under complex constraints.

- **Constraint Satisfaction:** We evaluate whether the generated video faithfully executes the user’s intent across three sub-metrics: (i) *Action Accuracy*, measuring accuracy on subject

![Table 2](assets/codev-taming-video-generation-via-agentic-coding-5ff2048a/table-01.png)

*Table 2: Quantitative comparison on VGIF-Bench \[49\].*

**Constraint Satisfaction** (↑) **Motion Quality** (↑) **Scene-State Consistency** (↑) **Visual** **Overall** **Method** **Quality** (↑) **Score** (↑) Action Camera Instr. Action Body Motion Env. State Scene Acc. Acc. Follow. Compl. Integ. Natural. Consist. Persist. Consist.

**1.000** **0.996** **0.958** Seedance 2.5 \[39\] 0.855 0.813 0.903 0.967 0.935 0.976 0.519 0.829 **0.540** MiniMax-H3 \[32\] 0.823 0.938 0.809 0.902 0.960 0.879 0.946 0.890 0.938 0.810

**CodeV (Ours)** **0.899** **1.000** **0.868** **0.910** **0.978** **0.960** **0.978** **0.836** 0.984 0.899 0.522

positions, movement paths, action ordering, and timing, (ii) *Camera Control Accuracy*, measuring adherence to prescribed shot sizes, viewpoints, and camera trajectories, and (iii) *Instruction Following*, which assesses overall narrative fulfillment and the completion of the requirements beyond individual action or camera items.

- **Motion Quality:** We assess dynamic human and object movements using (i) *Action* *Completeness*, which jointly measures the completion rate of requested full-body actions (ii) *Body Integrity*, which evaluates anatomical structure preservation and contact plausibility (*i.e.*, absence of limb distortion, structural collapse, or body–object interpenetration), and (iii) *Motion Naturalness*, which evaluates the physical realism, weight shift, rhythm, and fluidity of the executed movements.

- **Scene Consistency:** We evaluate whether the video maintains a consistent physical world across frames and shot transitions using three sub-metrics: (i) *Environment Consistency*, the average score measuring how stable the background, spatial layout, and surrounding objects remain throughout the video, (ii) *State-change Persistence*, which checks whether requested changes in the scene actually happen and stay that way in later shots without resetting, and (iii) *Scene Consistency Rate*, a stricter pass-rate metric measuring the percentage of videos that keep the entire scene 100% consistent without any spatial errors.

- **Visual Quality:** We assess the perceptual quality of the generated video based on aesthetics, visual clarity, and structural and physical plausibility.

We report an overall score computed as the equally weighted average of the four dimension-level scores.

## 5 Experiment

### 5.1 Experimental Setup

**Benchmarks and Baselines.** We compare CodeV with the open-source state-of-the-art (SOTA) model MiniMax-H3 \[32\] and the closed-source SOTA model Seedance 2.5 \[39\]. We additionally include CodeV-Render without agentic proxy guidance to isolate the contribution of agentic coding. Evaluations are conducted on our proposed CodeVid-Bench and 50 randomly sampled instances from VGIF-Bench \[49\], using the same evaluation protocol across four dimensions: constraint satisfaction, motion quality, scene-state consistency, and visual quality. To further assess the effectiveness of our code-driven generation framework, we compare CodeV with Code Video Model (CVM) \[28\].

**Implementation Details.** For agentic proxy generation, we use Claude Opus 5.5 \[2\] as the underlying LLM for all agents, consistent with the LLM used in the Code Video Model baseline

## POV route

**0–0.5 s**

**2.0–2.5 s**

3. Arrive at

Squidward’s House

1. Leave Home

2. Arrive at

**0.5–2.0 s**

**2.5–7.5 s**

Patrick’s

House

**0–2.0 s**

**2.2–3.5 s**

**2.0–2.2 s**

**3.5–5.2 s**

**7.5–8.5 s**

**9.0–11.5 s**

**12.0–14.0 s**

**8.5–9.0 s**

**11.5–12.0 s**

**14.0–15.0 s**

**5.2–9.0 s**

**11.0–13.0 s**

**9.0–11.0 s**

**13.0–15.0 s**

*Figure 5: Qualitative comparison on CodeVid-Bench under complex spatiotemporal constraints. In both (a) POV navigation and (b) character animation involving scale transformation, baseline models exhibit constraint violations and scene-state inconsistencies. Through explicit proxy guidance, CodeV better preserves the prescribed spatial relationships, motion trajectories, and temporal dependencies.*

![Figure 6](assets/codev-taming-video-generation-via-agentic-coding-5ff2048a/figure-05.png)

*Figure 6: Qualitative comparison with Code Video Model. By combining lightweight clay proxies with a generalized proxy-conditioned renderer, CodeV achieves high-fidelity video synthesis from substantially simpler proxy representations.*

to ensure a fair comparison. To train our generalized proxy-conditioned renderer, we fine-tune MiniMax-H3 \[32\] for 5k steps with a batch size of 128 and a learning rate of 1 × 10−5. We then distill the model into an 8-step generator using distribution matching distillation (DMD) \[54\] on 20k samples.

**Stage-wise Evaluation.** In addition to end-to-end video evaluation in CodeVid-Bench, we introduce a complementary diagnostic protocol for two-stage video generation frameworks that construct intermediate proxies before video synthesis. This protocol decouples intent realization during proxy construction from structural adherence and perceptual refinement during video rendering. **(1) Text-to-Proxy.** We evaluate *Intent Realization Accuracy* by decomposing the original user request into atomic constraints across subjects, objects, spatial trajectories, actions, camera movements, and other constraints. Each constraint is independently verified against the proxy video and its execution metadata, with accuracy computed as the proportion of satisfied constraints. **(2) Proxy-to-Video.** Given a proxy video and its corresponding generated video, we evaluate three complementary aspects:

- *Proxy Following*: measures the preservation of subject movements, action sequences, camera movements, and shot timing through temporally aligned proxy–video comparisons. Each constraint is scored as pass (1), minor deviation (0.75), or fail (0), excluding unverifiable items. Subject-level, camera-level, and holistic scores are equally weighted.

- *Motion Quality*: evaluates motion naturalness, motion richness, and motion improvement over the input proxy. Each aspect is assessed on a five-point scale.

- *Visual Quality*: evaluates the renderer’s ability to transform proxy representations into visually refined videos. We assess the removal of proxy-like appearance across subjects, backgrounds, and lighting, together with the absence of visual artifacts such as deformation, flickering, and blurring. The two components are weighted by 70% and 30%, respectively.

These stage-wise metrics complement the end-to-end evaluation by identifying whether generation failures originate from inaccurate proxy construction or insufficient proxy-conditioned rendering.

### 5.2 Main Results

**Quantitative Comparison.** As shown in Tab. 1, CodeV achieves the highest overall score on CodeVid-Bench, consistently outperforming all baselines across the three constraint satisfaction metrics. It also achieves superior action completeness, state persistence, and scene consistency, while maintaining competitive motion naturalness and visual quality compared to Seedance 2.5.

![Table 3](assets/codev-taming-video-generation-via-agentic-coding-5ff2048a/table-02.png)

*Table 3: Efficiency comparison with Code Video Model \[28\].*

shown in Fig. 6, Code Video Model \[28\] constructs appearancerich proxies and relies on the pretrained MiniMax-H3 \[32\] for video synthesis, often inheriting undesirable visual characteristics from the proxies. In contrast, CodeV adopts lightweight, appearance-neutral clay proxies to encode essential spatiotemporal structures, together with a specialized renderer that generalizes across diverse proxy representations. These complementary designs reduce scene modeling complexity and unwanted appearance transfer, enabling high-fidelity video synthesis even from coarse proxies. As reported in Tab. 3, CodeV reduces the average generation cost by 60.5% and runtime by 68.2% compared with Code Video Model, highlighting the efficiency advantages of adopting lightweight clay proxies over appearance-rich representations.

## Avg. Avg. Time Method

**Cost ($)** (↓) **(min)** (↓)

Code Video Model \[28\] 11.4 92.0 **CodeV (Ours)** **4.5** **29.3**

**Stage-wise Comparison.** As evidenced by the end-to-end results in Tab.4, this complementary design enables CodeV to achieve substantially better constraint satisfaction, motion quality, and scene-state consistency while maintaining comparable visual quality. Moreover, we conduct a stage-wise comparison following the evaluation protocol introduced in Sec.5.1. As shown in Tab.5, although CodeV achieves lower intent realization accuracy during proxy construction than CVM, it substantially outperforms CVM across all three proxy-to-video metrics. This highlights the advantage of functionally decoupling proxy construction from video rendering. Rather than explicitly modeling every detail at the proxy stage, CodeV focuses on encoding essential spatiotemporal structures, allowing the renderer to complete fine-grained actions, subject–object interactions, and visual details while preserving structural guidance.

**Comparison of Proxy Rendering.** As shown in Fig. 7, we compare our renderer with MiniMax- H3 \[32\] and Seedance 2.5 \[39\] using identical proxy videos as spatiotemporal and narrative references. Although both baseline models generate visually compelling results, they struggle to faithfully preserve the spatial arrangements, character poses, camera viewpoints, and action sequences specified by the proxies. In contrast, our renderer exhibits stronger adherence to the underlying spatiotemporal structures while maintaining high visual fidelity. These results demonstrate the effectiveness of our generalized CodeV-Renderer in leveraging structured proxy guidance for precise and controllable video generation.

*Figure 7: Qualitative comparison of proxy-conditioned video generation. Given identical proxy videos as structural references, our renderer better preserves character poses, spatial relationships, camera viewpoints, and action execution while maintaining high visual fidelity. Red dashed boxes highlight discrepancies between the generated results and the input proxies.*

*Figure 8: Qualitative comparison of proxy-conditioned video generation with mid-poly proxies.*

*Figure 9: Qualitative comparison of proxy-conditioned video generation with high-poly proxies.*

![Table 8](assets/codev-taming-video-generation-via-agentic-coding-5ff2048a/table-03.png)

*Table 8: Ablation study of the agentic coding framework \[1\] and underlying LLM \[2, 11\] on a 20-sample subset of CodeVid-Bench.*

## Constraint Motion Scene-State

**Visual** **Overall** **Agentic Framework** **LLM** **Video Generator** **Satisfaction** (↑) **Quality** (↑) **Consistency** (↑) **Quality** (↑) **Score** (↑)

**0.837** **0.826** – – Seedance 2.5 \[39\] 0.789 0.754 0.802

Claude Code Claude Opus 5.5 \[2\] CodeV-Render 0.802 0.752 0.729 0.777 0.765 CodeV DeepSeek-V4.1-Flash \[11\] CodeV-Render 0.743 0.771 0.745 0.775 0.759 **CodeV (Ours)** **0.861** **0.762** **0.816** Claude Opus 5.5 \[2\] CodeV-Render 0.834 0.808

**Generalization across Proxy Representations.** Beyond the low-poly proxies evaluated above, we further investigate the generalization capability of our renderer on mid- and high-poly proxies (Fig. 8 and Fig. 9). Compared with MiniMax-H3 and Seedance 2.5, our renderer exhibits stronger structural adherence across different levels of geometric complexity, faithfully preserving camera viewpoints, character poses, fine-grained motion, and subject–object interactions while maintaining high visual fidelity. These results demonstrate that our renderer is not limited to the coarse proxies produced by our agentic coding framework, but supports general-purpose proxy-guided video generation across diverse proxy representations.

### 5.3 Ablation Study

**Effectiveness of Proxy Generation via Agentic Coding.** To assess the impact of the Choreographer on downstream video synthesis, we adopt the three proxy-to-video evaluation metrics introduced in Sec.5.1. As shown in Tab. 6, removing the Choreographer leads to a notable decline in instruction following and motion quality. This highlights the importance of adaptive body representation and specialized motion guidance in constructing expressive proxies, particularly for complex actions that are difficult to implement through code alone. To evaluate the contributions of the Parser and Constraint-Aware Adaptive Refinement, we report two sub-metrics of *Intent Real-* *ization Accuracy* (in Sec.5.1) at the text-to-proxy stage: Action Accuracy and Camera Accuracy. As shown in Tab. 7, removing either component degrades both metrics, highlighting the importance of accurate constraint extraction and iterative refinement in realizing complex spatiotemporal constraints.

**Impact of Agentic Framework and LLM.** We compare our agentic framework with the generalpurpose Claude Code \[1\] harness on a 20-sample subset of CodeVid-Bench. As shown in Tab. 8,

![Table 9](assets/codev-taming-video-generation-via-agentic-coding-5ff2048a/table-04.png)

**Effectiveness of CodeV-Renderer.** We investigate the contributions of renderer fine-tuning and proxy-prompt alignment using the proxy-to-video evaluation metrics introduced in Sec.5.1. As shown in Tab.9, without fine-tuning, the pretrained MiniMax-H3 struggles to faithfully follow proxy guidance and synthesize natural motion, with motion quality dropping from 0.817 to 0.675. Removing proxy-prompt alignment also leads to consistent degradation across all metrics, highlighting the importance of explicit proxy referencing and

*Table 9: Ablation of CodeV-Renderer. We evaluate the effectiveness of fine-tuning and proxy-prompt alignment.*

## Proxy Motion Visual

**Configuration** **Following** (↑) **Quality** (↑) **Quality** (↑)

w/o Fine-Tuning 0.845 0.675 0.910 w/o Proxy-Prompt Alignment 0.863 0.754 0.941 **CodeV (Ours)** **0.932** **0.817** **0.978**

resolving inconsistencies between textual instructions and executed proxies.

## 6 Conclusion

In this work, we present **CodeV**, a framework that couples agentic proxy generation with diffusionbased video synthesis to address complex and interdependent constraints in video generation. Through Hierarchical Agent Orchestration and Constraint-Aware Adaptive Refinement, CodeV constructs accurate spatiotemporal proxies that faithfully encode user-specified constraints and persistent scene states. We further develop a Generalized Proxy Renderer that enables precise spatiotemporal structure transfer and high-quality video synthesis across proxies of varying geometric complexity, extending its applicability beyond agentic coding to broader 3D content creation and animation workflows. Extensive experiments on our newly introduced CodeVid- Bench and a public benchmark demonstrate the effectiveness and generalizability of CodeV in constraint satisfaction, motion quality, and scene-state consistency.

## References

\[1\] Anthropic. Claude Code. https://code.claude.com/docs/en/overview, 2025.

\[2\] Anthropic. Introducing Claude Opus 5.5. https://www.anthropic.com/claude-opus-5-5, 2026.

\[3\] Fan Bao, Chendong Xiang, Gang Yue, Guande He, Hongzhou Zhu, Kaiwen Zheng, Min Zhao, Shilong Liu, Yaole Wang, and Jun Zhu. Vidu: a highly consistent, dynamic and skilled text-to-video generator with diffusion models, 2024. URL https://arxiv.org/abs/2405.04233.

\[4\] Yequan Bie, Dengyang Jiang, Zhixuan Chen, Xiaozhuan Liang, Haoxuan Che, Quande Liu, Xi Chen, and Hao Chen. Evoworld: Towards out-of-sight world evolution in generative video models. *arXiv preprint arXiv:2611.06748*, 2026.

\[5\] Yuanhao Cai, He Zhang, Xi Chen, Jinbo Xing, Kai Zhang, Yiwei Hu, Yuqian Zhou, Zhifei Zhang, Soo Ye Kim, Tianyu Wang, Yulun Zhang, Xiaokang Yang, Zhe Lin, and Alan Yuille. Omnivcus: Feedforward subject-driven video customization with multimodal control conditions. In *NeurIPS*, 2025.

\[6\] Junyi Chen, Tong He, Zhoujie Fu, Pengfei Wan, Kun Gai, and Weicai Ye. Vino: A unified visual generator with interleaved omnimodal context. *arXiv preprint arXiv:2601.02358*, 2026.

\[7\] Liyang Chen, Tianxiang Ma, Jiawei Liu, Bingchuan Li, Zhuowei Chen, Lijie Liu, Xu He, Gen Li, Qian He, and Zhiyong Wu. Humo: Human-centric video generation via collaborative multi-modal conditioning, 2025.

\[8\] Yiwen Chen, Guosheng Lin, and Chi Zhang. Code world model: Coding agent as world brain. *arXiv preprint arXiv:2608.25927*, 2026.

\[9\] Jiale Cheng, Ruiliang Lyu, Xiaotao Gu, Xiao Liu, Jiazheng Xu, Yida Lu, Jiayan Teng, Zhuoyi Yang, Yuxiao Dong, Jie Tang, et al. Vpo: Aligning text-to-video generation models with prompt optimization. In *2025 IEEE/CVF International Conference on Computer Vision (ICCV)*, pp. 15636–15645. IEEE, 2025.

\[10\] Jiawei Chi, Shangchen Miao, Zhiyuan Shi, Kailu Wu, Hanyang Wang, Weiliang Chen, Qiyu Dai, Chengyang Li, Jinshan Ren, Jun Gao, et al. Agentgarten: Code worlds for evolving agents. *arXiv preprint arXiv:2610.12374*, 2026.

\[11\] DeepSeek-AI. Introducing DeepSeek-V4.1-Flash. https://deepseek.com/en/news/deepsee k-v4-1-flash/, 2026.

\[12\] Zixun Fang, Yawen Shao, Kai Zhu, Jie Xiao, Shihan Chen, Yu Liu, Xueyang Fu, Yang Cao, Wei Zhai, and Zheng-Jun Zha. Code plans, diffusion renders: Open-ended generative world modeling. *arXiv preprint arXiv:2609.26458*, 2026.

\[13\] Google DeepMind. Veo 3.1. https://deepmind.google/technologies/veo/, 2025.

\[14\] Google DeepMind. Gemini Omni — Google DeepMind. https://deepmind.google/models /gemini-omni/, 2026.

\[15\] Google Gemini. Gemini 3.1 pro. https://gemini.google.com/app/, 2026.

\[16\] Xu Guo, Fulong Ye, Qichao Sun, Liyang Chen, Bingchuan Li, Pengze Zhang, Jiawei Liu, Songtao Zhao, Qian He, and Xiangwang Hou. Dreamid-omni: Unified framework for controllable human-centric audio-video generation. *arXiv preprint arXiv:2602.12160*, 2026.

\[17\] Yoav HaCohen, Nisan Chiprut, Benny Brazowski, Daniel Shalem, Dudu Moshe, Eitan Richardson, Eran Levin, Guy Shiran, Nir Zabari, Ori Gordon, et al. Ltx-video: Realtime video latent diffusion. *arXiv preprint arXiv:2501.00103*, 2025.

\[18\] HappyHorse. HappyHorse: The Simple, All-in-One AI Video Platform. https://www.happyh orse.com, 2026.

\[19\] Teng Hu, Zhentao Yu, Zhengguang Zhou, Sen Liang, Yuan Zhou, Qin Lin, and Qinglin Lu. Hunyuancustom: A multimodal-driven architecture for customized video generation. *arXiv* *preprint arXiv:2505.04512*, 2025.

\[20\] Zheng-Hui Huang, Guixu Lin, Jiacheng Lin, Yi-Chuan Huang, Ruihan Yu, Muyao Niu, Siqi Yang, Yu-Lun Liu, Yung-Yu Chuang, Kaipeng Zhang, et al. Programmable world model. *arXiv preprint arXiv:2609.10540*, 2026.

\[21\] Ziqi Huang, Yinan He, Jiashuo Yu, Fan Zhang, Chenyang Si, Yuming Jiang, Yuanhan Zhang, Tianxing Wu, Qingyang Jin, Nattapol Chanpaisit, Yaohui Wang, Xinyuan Chen, Limin Wang, Dahua Lin, Yu Qiao, and Ziwei Liu. Vbench: Comprehensive benchmark suite for video generative models. In *Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern* *Recognition (CVPR)*, pp. 21807–21818, June 2024.

\[22\] Yizhuo Jia, Jingyun Hua, and Yuanxing Zhang. Cape-t2v: Captioner-anchored prompt enhancement toward two-sided conditioning alignment in text-to-video generation. *arXiv* *preprint arXiv:2608.03046*, 2026.

\[23\] Zeyinzi Jiang, Zhen Han, Chaojie Mao, Jingfeng Zhang, Yulin Pan, and Yu Liu. Vace: Allin-one video creation and editing. In *Proceedings of the IEEE/CVF International Conference on* *Computer Vision*, pp. 17191–17202, 2025.

\[24\] Team Kling. Kling-omni technical report, 2025. URL https://arxiv.org/abs/2512.16776.

\[25\] Debang Li, Zhengcong Fei, Tuanhui Li, Yikun Dou, Zheng Chen, Jiangping Yang, Mingyuan Fan, Jingtao Xu, Jiahua Wang, Baoxuan Gu, Mingshan Chang, Wenjing Cai, Yuqiang Xie, Binjie Mao, Youqiang Zhang, Nuo Pang, Hao Zhang, Yuzhe Jin, Zhiheng Xu, Dixuan Lin, Guibin Chen, and Yahui Zhou. Skyreels-v3 technique report, 2026.

\[26\] Haodong Li, Tianfei Ren, Xiaoxiao Ma, Chunmei Qing, Zhen Fang, Sipeng He, Ziyu Guo, Haoyu Wu, Juanxi Tian, Yihang Zou, et al. Videococo: Code-as-cot for physically-consistent video generation via an agentic dual-engine system. *arXiv preprint arXiv:2607.27380*, 2026.

\[27\] Wenxue Li, Peiyan Guan, Haoyang Jiang, Junxian Cai, et al. OmniVBench: A benchmark and large-scale dataset for omni reference-to-video generation. *arXiv preprint arXiv:2609.22069*, 2026.

\[28\] Zhiyang Liang, Jiawei Zhang, Guocheng Qian, Dongdong Chen, and Ziyu Wan. Code video model, October 2026. URL https://code-video-model.github.io/tech report.pdf. Preprint.

\[29\] Chenchen Liu, Junyi Chen, Lei Li, Lu Chi, Mingzhen Sun, Zhuoying Li, Yi Fu, Ruoyu Guo, Yiheng Wu, Ge Bai, and Zehuan Yuan. Bernini: Latent semantic planning for video diffusion. *arXiv preprint arXiv:2605.22344*, 2026.

\[30\] Do Xuan Long, Xingchen Wan, Hootan Nakhost, Chen-Yu Lee, Tomas Pfister, and Sercan ̈O Arik. Vista: A test-time self-improving video generation agent. In *Proceedings of the IEEE/CVF* *conference on computer vision and pattern recognition*, pp. 6021–6032, 2026.

\[31\] Yanzuo Lu, Tian Ye, Yitong Li, Shuchen Xue, Haozhe Liu, Song Han, and Enze Xie. Streamrender-h3: Interactive coding worlds with real-time streaming diffusion render. https://nvlabs.github.io/Sana/Sol-Engine/StreamRender-H3/, 2026. Project page.

\[32\] MiniMax. MiniMax H3. https://www.minimax.io/, 2026.

\[33\] OpenAI. Sora 2. https://openai.com/sora, 2025.

\[34\] Kaihang Pan, Qi Tian, Jianwei Zhang, Weijie Kong, Jiangfeng Xiong, Yanxin Long, Shixue Zhang, Haiyi Qiu, Tan Wang, Zheqi Lv, Yue Wu, Liefeng Bo, Siliang Tang, and Zhao Zhong. Omniweaving: Towards unified video generation with free-form composition and reasoning, 2026. URL https://arxiv.org/abs/2603.24458.

\[35\] Shen Sang, Tiancheng Zhi, Tianpei Gu, Jing Liu, and Linjie Luo. Lynx: Towards high-fidelity personalized video generation. In *Proceedings of the IEEE/CVF Conference on Computer Vision* *and Pattern Recognition (CVPR)*, pp. 9192–9202, June 2026.

\[36\] Team Seedance. Seedance 2.0: Advancing video generation for world complexity, 2026. URL

https://arxiv.org/abs/2604.14148.

\[37\] Meituan LongCat Team, Xunliang Cai, Qilong Huang, Zhuoliang Kang, Hongyu Li, Shijun Liang, Liya Ma, Siyu Ren, Xiaoming Wei, Rixu Xie, and Tong Zhang. Longcat-video technical report, 2025.

\[38\] Tencent Hunyuan 3D Digital Human Team. Hy-motion 1.0: Scaling flow matching models for text-to-motion generation. *arXiv preprint arXiv:2512.23464*, 2025.

\[39\] Team Seedance. Seedance 2.5. https://jimeng.jianying.com/, 2026.

\[40\] Team Wan. Wan: Open and advanced large-scale video generative models. *arXiv preprint* *arXiv:2503.20314*, 2025.

\[41\] Jiapeng Wang, Chengyu Wang, Jun Huang, and Lianwen Jin. Hallucination-aware prompt optimization for text-to-video synthesis. In *IJCAI*, pp. 10198–10206, 2025.

\[42\] Ruoyu Wang, Hao Zhong, Yanming Yang, Jiahao Tian, Lin Liu, Biao Gong, Guoshan Lu, Yiding Tian, Chunhua Shen, Zhenzhong Lan, and Chi Zhang. Code world model 2.0: Towards infinite controllable video generation, 2026. URL https://arxiv.org/abs/2611.22925.

\[43\] Cong Wei, Quande Liu, Zixuan Ye, Qiulin Wang, Xintao Wang, Pengfei Wan, Kun Gai, and Wenhu Chen. Univideo: Unified understanding, generation, and editing for videos. In *International Conference on Learning Representations*, volume 2026, pp. 113905–113933, 2026.

\[44\] Bing Wu, Chang Zou, Changlin Li, Duojun Huang, Fang Yang, Hao Tan, Jack Peng, Jianbing Wu, Jiangfeng Xiong, Jie Jiang, et al. Hunyuanvideo 1.5 technical report. *arXiv preprint* *arXiv:2511.18870*, 2025.

\[45\] Jianzong Wu, Hao Lian, Jiongfan Yang, Dachao Hao, Ye Tian, Yunhai Tong, Jingyuan Zhu, Biaolong Chen, Qiaosong Qi, Aixi Zhang, Wanggui He, Mushui Liu, Pipei Huang, and Hao Jiang. Loomvideo: Unifying multimodal inputs into video generation and editing. *arXiv* *preprint arXiv:2606.06042*, 2026.

\[46\] Yuzhe Wu, Zijun Lin, and Yeying Jin. Wizard: Manipulate any world in real time via agentic control. *arXiv preprint arXiv:2610.40339*, 2026.

\[47\] Ziyi Wu, Aliaksandr Siarohin, Willi Menapace, Ivan Skorokhodov, Yuwei Fang, Varnith Chordia, Igor Gilitschenski, and Sergey Tulyakov. Mind the time: Temporally-controlled multi-event video generation. In *2025 IEEE/CVF Conference on Computer Vision and Pattern* *Recognition (CVPR)*, pp. 23989–24000. IEEE, 2025.

\[48\] Hongli Xu, Weilong Yan, Anbang Wang, Chunyu Zou, Siyu Hong, and Jingwei Huang. Proxy2world: Learning to generate worlds from lightweight proxies without seeing them. *arXiv preprint arXiv:2609.35023*, 2026.

\[49\] Songyu Xu, Xin Wang, Qiang Chen, Xinran Wang, Muxi Diao, Yuxuan Zhang, Kongming Liang, Rui Lin, and Zhanyu Ma. Vgif-score: Interpretable and diagnostic evaluation of spatio-temporal instruction following in video generation. *arXiv preprint arXiv:2607.13527*, 2026.

\[50\] Bowen Xue, Zheng-Peng Duan, Qixin Yan, Wenjing Wang, Hao Liu, Chun-Le Guo, Chongyi Li, Chen Li, and Jing Lyu. Stand-in: A lightweight and plug-and-play identity control for video generation. In *Proceedings of the IEEE/CVF conference on computer vision and pattern* *recognition*, pp. 23314–23324, 2026.

\[51\] Chengyi Yang, Pengzhen Li, Jiayin Qi, Aimin Zhou, Ji Wu, and Ji Liu. Scmapr: Self-correcting multi-agent prompt refinement for complex-scenario text-to-video generation. In *Findings of* *the Association for Computational Linguistics: ACL 2026*, pp. 6942–6973, 2026.

\[52\] Xindi Yang, Baolu Li, Liam Lee, Zhenfei Yin, Songxin Zhang, Zhuoyang Song, Xu Jia, Jianfei Cai, Tien-Tsin Wong, Bingyi Jing, and Mengyue Yang. Oneira: From open-ended generation to open-world interaction in video world models. *arXiv preprint arXiv:2610.01614*, 2026.

\[53\] Zhuoyi Yang, Jiayan Teng, Wendi Zheng, Ming Ding, Shiyu Huang, Jiazheng Xu, Yuanming Yang, Wenyi Hong, Xiaohan Zhang, Guanyu Feng, et al. Cogvideox: Text-to-video diffusion models with an expert transformer. *arXiv preprint arXiv:2408.06072*, 2024.

\[54\] Tianwei Yin, Micha ̈el Gharbi, Richard Zhang, Eli Shechtman, Fredo Durand, William T Freeman, and Taesung Park. One-step diffusion with distribution matching distillation. In *2024 IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)*, pp. 6613–6623. IEEE, 2024.

\[55\] Jiwen Yu, Jianhong Bai, Yiran Qin, Quande Liu, Xintao Wang, Pengfei Wan, Di Zhang, and Xihui Liu. Context as memory: Scene-consistent interactive long video generation with memory retrieval. In *Proceedings of the SIGGRAPH Asia 2025 Conference Papers*, pp. 1–11, 2025.

\[56\] Jihai Zhang, Runjia Qian, Kaiqin Kong, Biao Jiang, Puyi Wang, Siru Chen, Tianle Li, Guanjie Chen, Junyi Wu, Chubin Chen, et al. Matrix-game 4.0: Harnessing video models for real-time playable game worlds. *arXiv preprint arXiv:2610.27999*, 2026.

\[57\] Yifu Zhang, Hao Yang, Yuqi Zhang, Yifei Hu, Fengda Zhu, Chuang Lin, Xiaofeng Mei, Yi Jiang, Bingyue Peng, and Zehuan Yuan. Waver: Wave your way to lifelike video generation. *arXiv* *preprint arXiv:2508.15761*, 2025.

\[58\] Donghao Zhou, Guisheng Liu, Hao Yang, Jiatong Li, Jingyu Lin, Xiaohu Huang, Yichen Liu, Xin Gao, Cunjian Chen, Shilei Wen, Chi-Wing Fu, and Pheng-Ann Heng. Omnishow: Unifying multimodal conditions for human-object interaction video generation. In *ICML*, 2026.

\[59\] Yubo Zhu, Yawen Shao, Ziyun Dai, Zixun Fang, Kai Zhu, Siyang Sun, Haolan Xue, Chuxin Wang, Tingyu Weng, Jingming Luo, et al. Wanpe: Towards cinematic prompt enhancement for modern text-to-video generation. *arXiv preprint arXiv:2609.30221*, 2026.
