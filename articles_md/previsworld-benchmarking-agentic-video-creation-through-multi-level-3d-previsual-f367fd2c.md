---
title: "PrevisWorld: Benchmarking Agentic Video Creation through Multi-Level 3D Previsualization"
source: "Hugging Face Daily & Monthly Papers"
source_id: "huggingface-papers"
category: "paper"
url: "https://arxiv.org/pdf/2612.02018"
author: ""
published: "2026"
fetched_at: "2026-12-17T10:14:55+00:00"
tags: []
---

# PrevisWorld: Benchmarking Agentic Video Creation through Multi-Level 3D Previsualization

_Original: https://arxiv.org/pdf/2612.02018_

**Chenxing Jiang**\*, **Zihao Yang**\*, **Zhaohai Li**\*, **Xinyu Fang**\*, **Shifeng Liu**\*, **Songtao Jiang**\*, **Shuming Liu**, **Xin Zhou**, **Zongchuang Zhao**, **Zichao Nie**, **Sibo Song**, **Sirui Zhao**, **Bang Zhang**, **Yawen Zeng**, **Shaofeng Zhang**, **Dayiheng Liu**, **Fei Huang**, **Yu Cheng**, **Bo Zheng**, **Xiaoyong Zhu**, **Houwen Peng**†, **Zhibo Yang**†

Alibaba Token Hub, Alibaba Group

 Website | GitHub | Hugging Face |

ModelScope

**PrevisWorld benchmarks agentic video creation through multi-level 3D previsualization.** Each example pairs a **3D proxy reference** (curved inset) with its corresponding **generated video frame** (larger panel), illustrating how 3D previsualization guides realistic video generation across diverse creative tasks.

## Abstract

Modern video generators produce photorealistic imagery, but often struggle to maintain physical plausibility or follow precise directorial instructions for scene layout, trajectories, interactions, and camera staging. Agentic 3D previsualization bridges this gap by using code agents to construct executable Blender scenes and render proxy animations that guide downstream omni-reference video models. However, current agentic video pipelines combine multiple components, including the code agent, execution harness, proxy granularity, prompt engineering, and generative backend. Evaluating only the final videos makes it difficult to assess the contribution of each component or identify key bottlenecks. To disentangle this pipeline, we introduce **PrevisWorld**, a benchmark organized around three carefully designed proxy levels: spatial blockouts (L1), articulated actions (L2), and detailed part geometry (L3). The benchmark covers 205 tasks across text, image, and video inputs, varying proxy detail while keeping each task’s creative goal fixed. This design supports a systematic evaluation of component capabilities and failure modes across proxy levels. We use an evidence-grounded evaluation protocol to track task requirements from upstream proxy correctness to downstream conditioning fidelity, perceptual realism, and end-to-end task fulfillment. Experiments with eight frontier code agents and six state-of-the-art omni-reference video models reveals how upstream 3D construction, cross-modal prompting, and downstream reference conditioning interact across proxy levels, providing clear design principles for controllable agentic video generation.

\*Core contributors. Detailed individual contributions are provided in Appendix F. †Project leaders.

## 1 Introduction

Rapid advances in video generation have enabled photorealistic scenes, rich visual detail, and increasingly natural motion Chefer et al. (2025); Bai et al. (2026). This progress has encouraged treating video generators as world models and visual simulators. However, their apparent realism often breaks down when physical interactions unfold: objects interpenetrate, structures deform mid-motion, and effects occur without valid physical causes Chefer et al. (2025); Zhang et al. (2025b); Feng et al. (2026). These failures expose a fundamental gap between reproducing how the world looks and modeling how it evolves. In creative workflows, this evolution must also follow explicit directorial intent across scene layout, entity trajectories, interactions, shot composition, and camera movement. Physical reliability and creative control thus share a need for spatial and causal understanding to shape the generated sequence.

One prominent approach embeds this understanding directly into the generator’s learned representations. VA-VAE aligns the autoencoder’s latent space with pretrained visual features, while REPA supervises intermediate diffusion transformer (DiT) features with self-supervised representations. Both strategies accelerate convergence and improve visual quality Yao et al. (2025); Yu et al. (2024). Extending this idea to video, VideoREPA transfers spatiotemporal relations from video foundation models, and VideoJAM jointly models appearance and optical flow to improve physical plausibility and motion coherence Zhang et al. (2025b); Chefer et al. (2025). These gains, however, depend on compatibility between discriminative features and the generative objective. Discriminative encoders suppress appearance variation to extract stable semantics, yet that variation is precisely what a generator must produce. Enforcing persistent feature alignment can therefore easily over-constrain these visual details. HASTE shows that prolonged alignment stalls or degrades late-stage training, while early stopping restores quality Wang et al. (2025). Similarly, VideoREPA finds that rigid feature matching disrupts pretrained generative priors Zhang et al. (2025b). Spatial and physical understanding should therefore steer global scene evolution while preserving the generator’s freedom to synthesize local visual detail.

Agentic video generation resolves this tension by decoupling high-level planning from visual synthesis. Under this paradigm, an upstream agent reasons about scene dynamics and constructs an explicit plan, which a downstream video model then realizes. It offers a promising way to ease the conflict between understanding and generation objectives. Specifically, NEWTON uses tool-based planning to supply physical information omitted from text prompts, locking the conditions that govern motion and interaction prior to generation Feng et al. (2026). This division of labor points toward **minimally** **sufficient conditioning** as the core objective of upstream planning: supplying just enough structure to constrain the intended spatial and causal evolution, while leaving incidental appearance and local motion to the generator. By making event progression explicit without over-specifying surface details, tool-based planning, causal event chains, and editable physical simulations have substantially improved physical realism Feng et al. (2026); Wang et al. (2026c); Zhang et al. (2025a). Three-dimensional previsualization turns these planning conditions into an executable, editable form. Recent advances in multimodal code agents such as GPT-6 Astra have made programmatic 3D scene construction increasingly practical Bai et al. (2026), establishing previsualization as an interactive director’s workspace. Building on workflows like VideoCoCo, code agents write and execute Blender programs to render coarse 3D animations, which then guide a downstream video model to synthesize photorealistic footage Li et al. (2026). In this setup, code governs scene layout, state transitions, and camera trajectories, while the video generator acts as a neural renderer adding realistic textures and local dynamics. Because the scene program maintains world state persistently, creators can directly edit layouts, trajectories, or framing before generation instead of relying on trial-and-error video sampling. AgentGarten adopts a similar split to render interactive observations from code-maintained states Chi et al. (2026), while SolarRenderer accelerates video synthesis conditioned on structural proxies Fang et al. (2026a). In practice, however, building a 3D proxy that satisfies the task remains difficult. The agent must coordinate spatial layout, object interactions, event timing, and camera framing across the sequence. For example, a scene may require a character to maintain its grip while moving an object, keeping the grasp visible throughout the motion. A Blender script can run successfully and render plausible individual frames while the sequence still misses a required action or uses the wrong camera angle (Wang et al., 2026b; Chen et al., 2026). Verifying upstream construction is thus essential to know which constraints the proxy actually delivers to the generator. Even when a proxy is built, its ultimate value depends on how upstream planning interacts with downstream generation. An agentic previsualization pipeline tightly couples the code agent, execution harness, construction instructions, representation granularity, video-conditioning strategy, and generative backend. Increasing 3D detail locks in more of the intended scene, but it simultaneously raises the difficulty of code construction and tightens the constraints on visual synthesis. Across this boundary, a correct proxy can still lose a critical interaction during video generation, whereas a flawed proxy may be smoothed over by the generator or reproduced with its structural errors intact. Fidelity to the proxy and fulfillment of the original task can therefore diverge sharply. At its core, previsualization

![Figure 1](assets/previsworld-benchmarking-agentic-video-creation-through-multi-level-3d-previsual-f367fd2c/figure-01.png)

*Figure 1: **Overview of PrevisWorld.** Source curation defines T2C, I2C, and V2C tasks. A 19-dimensional rubric framework covering static, dynamic, and physical criteria guides time-scoped checkpoints (CPs), with L3 standards adapted to L1–L2. Agents construct editable Blender scenes and proxy videos at the requested levels; each proxy independently conditions generation with the original creative goal. Stage I evaluates proxy correctness. Stage II measures proxy fidelity, instruction following, and perceptual realism. Blind end-to-end evaluation compares proxy-conditioned and text-only Native videos against the original request. The inputs illustrate different tasks; the three rows show L1 Blockout, L2 Structured, and L3 Detailed proxies and generated frames from one V2C task (GPT-6 Astra →Seedance 2.5, *t* = 16 s). Generation prompts vary by level; these pairs illustrate the workflow.*

granularity reallocates scene-modeling work between construction and generation. Once rendered, the states and interactions specified in code become visual cues that the generator must reinterpret. Assessing minimally sufficient conditioning thus requires inspecting the final video to determine whether specified constraints actually govern the unfolding events and whether unspecified details are plausibly completed. Evaluation must trace the same creative requirements from the initial user request, through the executable 3D proxy, to the final synthesized video. To enable this end-to-end analysis, we introduce **PrevisWorld**, a benchmark designed to study how programmatic 3D structure translates into effective video control across three previsualization levels. While holding the final creative objective fixed, our hierarchy progressively increases the structural detail required from the upstream code agent. **L1, Spatial Previsualization (Blockout),** establishes the spatial foundation: minimal functional geometry specifies layout, subject trajectories, occlusion, and camera staging, probing scene organization and camera planning while leaving articulation and appearance to the video model. Building on this layout, **L2, Action Previsualization (Structured),** introduces articulated primitives, explicit poses, limb motion, and contact states, testing whether the agent can translate event descriptions into coordinated kinematics. Finally, **L3, Detailed Previsualization (Detailed),** further specifies local geometry and fine-grained actions, such as object parts, finger configurations, and expression timing. This highest tier tests both dense programmatic construction and downstream synthesis under strict geometric constraints. Together, L1–L3 trace a systematic shift from generative completion to explicit specification, turning the division of labor between code agents and video generators into a concrete axis of evaluation. Our evaluation framework links this three-level hierarchy back to the user’s original creative intent through stage-specific rubrics. At the upstream stage, task- and level-specific rubrics verify whether the previsualization captures the required layout, motion, contact, event order, camera behavior, and temporal continuity. At the downstream stage, the synthesized video is evaluated both for conditioning fidelity to the 3D proxy and for end-to-end fulfillment of the original request. Aligning evaluation criteria across both stages separates structural information that survives generation from errors introduced or repaired along the way. Moreover, because attributes left unconstrained at L1 are still evaluated in the finished video, our protocol directly quantifies what the generator successfully completes on its own. This two-stage design cleanly decouples an agent’s ability to author a valid 3D specification from a generator’s ability to realize it.

PREVISWORLD comprises 205 diverse tasks that challenge agents to construct 3D previsualizations from text prompts, reference images, or reference videos (T2C, I2C, and V2C). Across these tasks, we benchmark eight frontier code agents paired with six state-of-the-art omni-reference video models under a unified protocol. Comparisons across agents, representation levels, and video backends examine how their capabilities combine, where additional specification helps, and where construction or generative completion limits the realization of creative intent.

Our contributions are as follows:

1. **A three-level framework for previsualization.** We define a progression from spatial layout through articulated action to fine geometry, making the allocation of modeling responsibility between code agents and video generators an explicit axis of evaluation.

2. **A multimodal benchmark of creative tasks.** PrevisWorld comprises 205 tasks built around text, image, and video inputs, connecting executable 3D previsualization with the realization of the intended scene and events.

3. **Evaluation that connects requirements across stages.** Task- and level-specific rubrics link previsualization correctness to reference fidelity, photorealism, and final task completion, revealing how requirements are preserved, corrected, or completed during generation.

4. **A systematic evaluation of state-of-the-art systems.** We evaluate eight state-of-the-art code agents and six state-of-the-art omni-reference video models, examining how construction capability, reference granularity, and generative completion jointly affect pipeline performance.

## 2 Related Work

**Agentic 3D creation and reconstruction.** Language-model agents construct and revise 3D scenes through asset composition, executable code, and visual feedback. Holodeck combines language-derived spatial constraints, asset retrieval, and layout optimization to generate environments for embodied agents (Yang et al., 2024). BlenderAlchemy searches sequences of Blender edits using a visual edit generator and a state evaluator, supporting changes to geometry, materials, and lighting (Huang et al., 2024a). These mechanisms give agents direct access to scene parameters. Benchmarks assess whether the resulting artifacts satisfy their requests: 3DCodeBench evaluates procedural object modeling from text and image references (Gao et al., 2026); Code4Scene checks saved Unreal Engine scenes from text-guided construction and image-conditioned repair for task fulfillment, artifact integrity, and static physical validity (Ye et al., 2026); and BlenderWorld combines task-specific rubrics with visual quality assessment across text, image, and video creation briefs (Fang et al., 2026b). Frontier3DBench groups tasks by what agents build, from objects and scenes to interactive worlds, and evaluates native Blender and Unreal Engine projects through appearance, geometry, and executed behavior (Lin et al., 2026). In PrevisWorld, the three levels vary the geometry and motion detail required within a single task. These works motivate evaluating both visible outputs and underlying scene properties.

Video reconstruction adds trajectories, changing states, interactions, and camera behavior. BVB tests video understanding through animated Blender reconstruction, measuring spatiotemporal fact retention with Dual VQA and perceptual correspondence with Latent Similarity (Tang et al., 2026). CineRecon assesses how faithfully editable reconstructions reproduce each reference video at three settings (Proxy, Simplified, and Detailed). The settings vary geometry and appearance requirements while keeping the checks for spatial relations, camera behavior, and subject dynamics the same (Wang et al., 2026b). Its time-scoped checklists and timestamp-aligned frame comparisons cover camera, static, and dynamic consistency. BVB and CineRecon use reference videos as the source of scene content and evaluate the resulting Blender reconstructions. PrevisWorld supports tasks based on text, reference images, or reference videos. It also uses the rendered proxies to condition multiple video generators and quantitatively evaluates their final outputs (Table 1). For each task, the three levels keep the final creative objective fixed and vary how much geometry and motion the code agent must specify. Each proxy is judged against its level’s requirements. For example, a grasping task can require the code agent to specify finger motion at L3 and leave that detail for the video generator at L1.

**Executable previsualization and downstream generation.** Executable scene controls connect program construction to video synthesis: SceneCraft refines scene-graph-derived Blender code with visual feedback and demonstrates generated scenes as video controls (Hu et al., 2024), while VideoCoCo executes Blender programs to produce deterministic clay drafts that condition a video editor (Li et al., 2026). Video- Coder adds learned agent policies to draft construction through supervised fine-tuning and harnessnative reinforcement learning, combining execution rewards with judgments of the final generated video (Wang et al., 2026a). Physical planning provides temporal conditions through PhysChoreo’s part-

aware simulations with editable forces and material attributes (Zhang et al., 2025a), and NEWTON’s coordinated use of keyframes, scientific computation, prompt refinement, and verification (Feng et al., 2026). On the synthesis side, SolarRenderer maps structural video references, including blockouts, semantic maps, shaded geometry, and body meshes, through a shared rendering interface (Fang et al., 2026a). These mechanisms make scene evolution explicit through programs, simulation, or structured references before visual synthesis. VibePrevisBench provides a closely related benchmark setting, with script, photo, continuation, and reference-video briefs for dynamic Blender scenes (Chen et al., 2026). It separates rule-based checks of scene state from VLM-based screen checks of whether verified facts are visible in the rendered proxy. Two qualitative comparisons with Seedance 2.5 illustrate how proxy errors can persist in the generated videos. However, the paper limits quantitative evaluation to the 4D scenes and their rendered proxies (Chen et al., 2026). PrevisWorld compares the three proxy levels to test how much detail a video generator needs to complete the same task. We use proxies from the same code agent and compare all three levels within each video generator. We measure how faithfully the final video follows the supplied proxy and separately assess output quality, including realism. Our end-to-end evaluation further judges the finished video against the original request and its source references where applicable. This tests whether the generator can realize task details that coarser proxies leave unspecified (Table 1).

**Explicit camera and object control.** Video controllers expose selected degrees of freedom through motion conditions. CameraCtrl conditions video diffusion on camera poses (He et al., 2024). MotionCtrl separately encodes camera poses and object trajectories, enabling independent control of camera and object motion (Wang et al., 2024). 3DTrajMaster extends entity control to multiple 3D position-and-orientation sequences through a gated object injector (Fu et al., 2025). Rendered previsualization depicts scene geometry, camera and object motion, task-relevant contacts, and changing visibility in a single visual condition. These directions motivate distinguishing the preservation of a condition from the quality and correctness of the generated appearance. We examine this interaction when the condition is a rendered 3D proxy whose detail level varies.

**Evaluating video quality and task fulfillment.** Video benchmarks further separate the requirements of a successful result: VBench decomposes visual and temporal quality into sixteen dimensions (Huang et al., 2024b); TC-Bench evaluates compositional transitions between specified initial and final states in text-to-video and image-to-video generation (Feng et al., 2025); and VideoPhy assesses caption adherence alongside physical commonsense in object and fluid interactions (Bansal et al., 2024). We evaluate proxy correctness and the final video’s fidelity, realism, and task fulfillment separately. For example, a generated video can match the proxy’s colors and lighting while omitting an action or camera movement specified in the original task.

## 3 Benchmark Construction

### 3.1 Task Definition

Each underlying task *i* specifies a final creative objective *bi* and a permitted reference set *ri*. To study how intermediate detail affects generation, we instantiate each task across three abstraction levels ℓ∈{1, 2, 3} through a level-specific proxy request *q*ℓ *i*. Given *q*ℓ *i*and *ri*, an upstream agent *A* constructs an editable Blender scene *S*ℓ *i*and renders its clay-style proxy video *P*ℓ *i*. Conditioned on this rendered proxy, a downstream video generator *G* then synthesizes the final video

![Equation 1](assets/previsworld-benchmarking-agentic-video-creation-through-multi-level-3d-previsual-f367fd2c/eq-01.png)

*V* *bi*, *P* *i*, *rG* *i G* *i*; *θG* ,

where *rG* *i*⊆*ri* denotes the subset of references permitted by the downstream protocol and *θG* records the generation settings. Across all three levels, the proxy request *q*ℓ *i*varies in granularity while the final creative objective *bi* is held strictly fixed.

### 3.2 Input Subsets and Levels of Detail

PREVISWORLD contains 205 independent tasks: 105 text-to-clay (T2C), 50 image-to-clay (I2C), and 50 video-to-clay (V2C) tasks. Each task has paired Blockout (L1), Structured (L2), and Detailed (L3) versions, yielding 615 level-specific versions.

#### 3.2.1 Input Subsets

**Text-to-Clay (T2C).** In T2C, text is the sole source of scene content supplied to the agent. The query describes subjects, spatial relationships, actions, event order, timing, and camera behavior. These

*Table 1: **Task and output coverage of related benchmarks.** Comparisons cover input modalities, evaluation of 3D artifacts and final videos, and same-task levels of detail. PrevisWorld combines text, image, and video inputs with three levels of proxy detail, assessing both proxy correctness and downstream video-generation performance.*

Task inputs Evaluation

Benchmark Text Image Video 3D artifacts Video Levels of detail

*Video quality and task fulfillment* ✓ ✓ VBench (Huang et al., 2024b) — — — — ✓ ✓ VideoPhy (Bansal et al., 2024) — — — — ✓ ✓ ✓ TC-Bench (Feng et al., 2025) — — —

*3D creation* ✓ ✓ ✓ 3DCodeBench (Gao et al., 2026) — — — ✓ ✓† ✓ Code4Scene (Ye et al., 2026) — — — ✓ ✓ ✓ ✓ BlenderWorld (Fang et al., 2026b) — — ✓ ✓ ✓ Frontier3DBench (Lin et al., 2026) — — —

*Video-to-3D reconstruction* ✓ ✓ BVB (Tang et al., 2026) — — — — ✓ ✓ CineRecon (Wang et al., 2026b) — — —

*Previsualization* ✓ ✓ ✓ ✓ VibePrevisBench (Chen et al., 2026) — —

✓ ✓ ✓ ✓ ✓ **PrevisWorld**

✓denotes evaluation coverage or a supported input modality; — indicates no corresponding setting. 3D artifacts denotes evaluation of objects, scenes, and dynamic reconstructions, including assessment through rendered views or proxy videos. Video denotes quantitative evaluation of final videos beyond proxy or reconstruction renders. Levels of detail counts variants of the same task with different geometric and appearance requirements.†Code4Scene’s image tasks are image-conditioned scene repair.

descriptions are constructed from source videos, grounding the tasks in observed scenes and motion; the footage itself is not provided to the agent. Target durations span 7.25–30.67 s (median 23.00 s). Human-motion tasks focus on articulated actions and interactions. The queries describe steps, turns, limb movements, changes in support, and contacts along a common timeline in natural language, using relative directions and approximate distances where needed. Background information unrelated to human motion is omitted.

**Image-to-Clay (I2C).** In I2C, the agent receives text and one or more ordered reference images. Images anchor visible geometry, spatial arrangement, and selected states; the text specifies events and camera motion between or beyond those states, together with each reference’s temporal role. The agent must infer depth and occluded structure and construct a coherent scene consistent with both the reference states and the written continuation.

References take the form of a first frame, a first frame with a red camera-path guide (Section 3.3.2), or two to four ordered images. Images assigned to output times constrain the corresponding rendered states; references outside the output timeline provide structural information. Target durations span 3.10–30.00 s (median 16.00 s).

**Video-to-Clay (V2C).** In V2C, the reference clip supplies the scene content, including entities, spatial layout, actions, interactions, timing, and camera staging. The query specifies the abstraction level and delivery requirements without narrative or timestamped scene descriptions. The agent must recover the sequence through visual observation and reconstruct it within the required level of detail. Clips span 11.00–55.00 s (median 23.60 s) and include continuous shots and multi-shot sequences.

#### 3.2.2 Three Levels of Detail

Across all three input subsets, the levels preserve entity correspondence, spatial relationships, event order, timing, and camera design while varying the required geometry and motion detail. All tasks require an editable Blender project and a sequence rendered from that scene at the specified duration and frame schedule. Cycles rendering uses simple matte materials, basic lighting, and stable auxiliary colors to distinguish entities, parts, and relevant states. *Blockout* (L1) uses minimal functional masses to retain coarse layout, global trajectories, key occlusions, support relationships, and camera staging. Additional masses or openings are included when needed

*Table 2: **Task inventory and target durations.** Each independent task has three level-specific versions. Durations refer to the requested proxy sequences and are reported in seconds.*

Input subset Independent tasks Level versions Duration range(s) Median duration(s)

Text (T2C) 7.25–30.67 23.00 Image (I2C) 3.10–30.00 16.00 Video (V2C) 11.00–55.00 23.60

to express an event, such as opening a door or drawer. *Structured* (L2) combines simple primitives into task-relevant parts and articulations, supporting the specified actions, contacts, openings, and state changes. *Detailed* (L3) adds recognizable silhouettes, local part structure, fine contact geometry, and relevant deformation. Appearance remains simplified across levels, with detail selected for its role in scene structure and motion. To assess agents’ ability to construct and animate characters using existing human models, we permit static Quaternius body models and Rigify controls in selected T2C human-motion cases at L2 and L3. Animations are authored for each task; pre-made actions and motion capture are excluded. At L2, the representation retains a complete articulated base body, including hands and feet, and the functional props needed for interaction. Props retain their task-required parts, connections, and rigid or deformable behavior. Clothing, hairstyles, decorative accessories, and facial-expression requirements are removed. L3 adds the recognizable clothing, hairstyles, accessories, major color regions, facial changes, and associated local motion described in the task.

### 3.3 Input Sources and Task Coverage

#### 3.3.1 Task Sources and Curation

Tasks are constructed from online videos and images using GPT-6.1 Sol with xhigh reasoning effort. Source selection prioritizes readable geometry, identifiable subjects, continuous motion, and interpretable camera changes. Human-motion sources additionally require discernible action phases and support changes. I2C visual anchors are checked against the source sequence so that the selected images and written continuation describe connected events. V2C selection excludes rapid-cut sequences, heavy overlays, and footage with insufficient scene or motion information; near-identical clips are deduplicated.

![Figure 2](assets/previsworld-benchmarking-agentic-video-creation-through-multi-level-3d-previsual-f367fd2c/figure-02.png)

*Figure 2: **Task coverage of PrevisWorld.** The 205 independent tasks comprise 105 text-to-clay, 50 image-to-clay, and 50 video-to-clay tasks, spanning diverse scene content, object dynamics, and camera design. The circular diagram summarizes this coverage, while examples on the right pair representative inputs with their corresponding Blender reconstructions. Each task has three corresponding levels of detail: Blockout (L1), Structured (L2), and Detailed (L3).*

Figure 2 summarizes coverage along three axes. *Scene content* spans characters, products and props, robots and machinery, vehicles, built environments, and nature. *Object dynamics* includes articulated motion, manipulation and interaction, mechanical operation and assembly, translation and rotation, deformation and state changes, and static scenes. *Camera design* covers static framing, subject tracking, traversal through a scene, cuts and transitions, dolly and zoom effects, orbiting views, camera rotation and translation, and line-guided motion. For line-guided I2C tasks, a red line on the first reference frame specifies the intended camera path. The query defines its realization as a 3D trajectory coordinated with scene geometry and framing; the guide is excluded from the rendered video. Together, these tasks require coordinated construction of scene structure, object motion, and shot design.

## (a) Two-stage generation

## Original request

## Clay proxy

Goal + source inputs

Blender construction

**T2C** **I2C** **V2C**

**L1** **L2** **L3**

## (b) Three evaluation protocols

### 4.3 Fidelity & quality

### 4.2 Clay correctness

## Finished video

Clay + prompt + allowed refs

Video synthesis

### 4.4 Task fulfillment

![Figure 3](assets/previsworld-benchmarking-agentic-video-creation-through-multi-level-3d-previsual-f367fd2c/figure-03.png)

*Figure 3: **Generation and evidence-based evaluation.** T2C/I2C/V2C proxies are judged per checkpoint in grouped requests and aggregated by rubric. Proxy-to-video evaluation measures conditioning fidelity and output quality, including realism; end-to-end evaluation checks the original goal. Paired comparisons retain actual inputs, temporal evidence, and coverage.*

### 3.4 Rubric Construction

Evaluating an agentic generation pipeline requires distinguishing upstream planning omissions from downstream synthesis failures. To achieve this separation, we construct dedicated rubrics for three evaluation targets: upstream proxy construction, downstream proxy-to-video synthesis, and end-to-end task fulfillment. First, proxy construction rubrics verify whether the 3D scene satisfies the structural and kinematic requirements of its assigned abstraction level. Second, proxy-to-video rubrics assess how faithfully the video generator preserves those supplied 3D controls while synthesizing the requested appearance and local dynamics. Third, end-to-end rubrics judge the finished video directly against the user’s original creative objective and permitted source references. Grounding each rubric strictly in the inputs of its corresponding stage allows us to trace where creative intent is preserved, refined, or lost across the pipeline. Full rubric definitions, checkpoint inventories, and dimension-level coverage are provided in Appendix A.

## 4 Generation and Evaluation Protocol

We document artifact-generation settings and evaluate the delivered proxies and finished videos (Figure 3). For T2C, I2C, and V2C, proxy correctness is assessed against level-specific checkpoints, whose decisions are aggregated into rubric scores. Proxy-to-video evaluation assesses structural and motion fidelity to the actual conditioning proxy and output quality, including perceptual realism for photorealistic targets. End-to-end evaluation assesses fulfillment of the original creative goal against the original request and permitted source references. These assessments remain distinct: faithfully reproducing a proxy error can preserve conditioning fidelity while failing the task.

### 4.1 Text/Image/Video to clay: Clay Video Construction and Evaluation

For task *i* at level ℓ, a construction query *q*ℓ **Clay Video Construction.** *i*and allowed source inputs are provided. Agents create scenes, place subjects and props, and animate subjects, joints, and cameras using tools such as the shell, Python, and Blender MCP. Agents continuously check rendering results, perform dynamic checks on motion and camera work using multiple rendered proxy frames, refine details as needed, and finally pass self-acceptance to obtain the output.

**Checkpoint and Rubric Scoring, and Score Aggregation.** The evaluation model checks each item required by CP for visibility, recording sub-condition judgments, applicable exceptions, and reasons. All required sub-conditions must pass to be judged as ‘pass‘; brief occlusion is acceptable if other evidence is sufficient to complete verification. If the required content is still not presented after thorough inspection and no applicable exception exists, it is judged as ‘fail‘. Both passes and failures must provide the checked time range and frame references; the executor verifies the returned results and maps the references back

to source frame numbers, timestamps, and image paths to facilitate further analysis. The program then aggregates CPs according to rubric attribution: if any CP fails, the rubric fails; a rubric passes only if all CPs pass. For output *i*, let *Pd* *i*and *Fd* *i*denote the numbers of passes and failures items at the checkpoint level (*d* = *C*) or rubric level (*d* = *R*), respectively. Then the checkpoint pass rate *Ci* and rubric pass rate *Ri* are given by

*PC* *PR* *i* *i* *Ci* = *Ri* = . (2) , *PR* *i*+ *FR* *PC* *i*+ *FC* *i* *i*

For each agent and level, T2C pools rubric counts across tasks and counts unresolved rubrics as failures. I2C averages the per-task rubric pass rates with equal task weights. V2C uses the reported filtered rubric pass rate for each level. Table 3 gives each of the three levels equal weight within a subset, then weights the three subset Overalls by their respective task counts.

Implementation settings and frame sampling appear in Appendix B.

### 4.2 Proxy-to-Video: Evaluating Reference-Conditioned Generation

A successful previsualization dictates how a scene unfolds in space and time, while leaving the down-stream generator sufficient freedom to synthesize convincing semantics and textures. To capture this interplay, we evaluate reference-conditioned generation across eleven dimensions grouped into three core pillars defined in Appendix A.2

Evaluating these decoupled pillars requires more than holistic quality ratings. Recent benchmarks such as Wan (Wan Team, 2025), Seedance (ByteDance Seed, 2025; ByteDance Seed Team, 2026), and Kling- Omni (Kling Team, 2025) rely on overall preference rankings, Good–Same–Bad (GSB) comparisons, and broad capability scores to assess general perceptual quality. However, diagnosing fine-grained reference conditioning demands spatiotemporally targeted evidence rather than static, uniform frame sampling. While a few sparse views suffice to verify overall spatial layout, validating a complex interaction like an object handover requires observing the exact sequence of approach, contact, release, and transferred ownership. Similarly, superficial visual resemblance to a proxy often reflects an undesirable carryover of coarse CG geometry rather than true preservation of the event sequence. Pinpointing the exact spatial or temporal cause of a generation failure therefore requires an active evaluator that can dynamically query evidence as ambiguities arise.

To guide this active inspection, each evaluation session begins by establishing an explicit control contract. The evaluator receives an anonymized candidate video, its conditioning proxy, the generation prompt, and any permitted reference images. Before inspecting the video frames, the evaluator parses these inputs to determine which structural attributes are locked by the proxy and which semantic details must be refined via the prompt. Our agentic evaluation harness executes this contract by turning visual ambiguities into targeted inspections. Starting from timestamped overview frames, the judge calls collect\_evidence to zoom into specific temporal windows, shot boundaries, or cropped spatial regions while preserving full-frame context and exact frame indices. It then invokes review\_dimensions to map these observations to the eleven rubric dimensions via 35 subordinate checks. During this step, the judge accounts for confounding factors such as transient occlusions and requests denser frame sampling whenever needed. To prevent hallucinated citations, an underlying execution engine strictly verifies that all referenced frames and timestamps exist in the source video. Once all ambiguities are resolved or the observation budget is reached, submit\_assessment outputs anchored 1–5 scores in 0.5 increments, complete with verifiable frame citations and anchor justifications.

Figure 4 illustrates closed-loop inspection through a question about the blue car’s structural consistency across shots. To determine whether the observed body-shape change occurs within a shot or across a cut, the judge uses collect\_evidence to inspect adjacent native frames around the transition. Dense temporal sampling locates a shot cut, while spatial zooming into a later side view reveals the changed door and window configuration. Through review\_dimensions, the judge connects these observations to the relevant rubric criteria and requests further inspection when an interpretation remains unresolved. The combined evidence identifies a cross-shot structural inconsistency. The full-video ratings distinguish this defect from preserved capabilities: Motion Trajectory Fidelity receives 5.0, while Subject and State Consistency and 3D Consistency each receive 3.0. Visual and Temporal Quality remains high at 5.0. This case shows why preserving driving trajectories and producing a technically coherent video do not by themselves establish consistent subject identity and geometry.

![Figure 4](assets/previsworld-benchmarking-agentic-video-creation-through-multi-level-3d-previsual-f367fd2c/figure-04.png)

*Figure 4: **Agentic V2V evaluation through targeted evidence collection.** (a) The user prompt, proxy video, and generated video define dimension-specific questions. (b) The highlighted question concerns the blue car’s structure across shots. Dense temporal sampling locates the cut, and a full-frame/crop pair exposes the door and window mismatch. Evidence review directs further inspection when needed before scoring. (c) Full-video ratings cover all eleven dimensions, with R6 and R7 highlighted for the illustrated question.*

### 4.3 End-to-End: Evaluating the Realized Creative Task

End-to-end evaluation determines whether the complete pipeline fulfills the user’s original creative objective across text-, image-, and video-sourced tasks. In this stage, the evaluator receives only the original request, its permitted source references, and the finished video. Both the intermediate 3D proxy and all system identities are strictly withheld. This blind setup keeps the assessment independent of the intermediate construction route. Consequently, a generated video is judged solely on whether it realizes the requested event, even if its conditioning proxy omitted or misrepresented that action. Comparing these end-to-end scores against proxy-to-video fidelity reveals whether strict adherence to an intermediate proxy ultimately helps or hinders the original creative goal.

Scoring these shared and modality-specific dimensions reliably requires separating objective observation from subjective grading. We therefore employ a two-stage protocol using two distinct models, both blinded to agent, generator, and level metadata. Before candidate inspection begins, a fixed specification locks the original task requirements. In the first stage, Gemini-4-Argon acts as an objective observer, logging timestamped descriptions of events, identity shifts, interactions, and motion trajectories without assigning scores. In the second stage, GPT-6.1-Sol serves as the grader. It applies dimension-specific anchors using the observation log, 2-fps overview sheets, eight uniformly sampled full-resolution frames, and verified video metadata. For source-fidelity dimensions, both models also receive the permitted original reference. The grader outputs integer scores from 1 to 5 paired with supporting observation or frame IDs, while leaving inapplicable dimensions as null.

We apply this two-stage protocol to benchmark our proxy-conditioned pipelines against direct generation baselines across 50 tasks and four video backends. To ensure a controlled comparison, each evaluation is restricted to a common set of evaluable tasks and a complete set of agents across all three instruction levels. Within each task, we average scores across agents before weighting all tasks equally. In our primary study, this controlled setup quantifies the end-to-end gains of proxy conditioning over a direct text-only baseline. Moreover, because the protocol evaluates source fidelity directly against permitted original inputs, it naturally supports matched-input comparisons with native image- and video-conditioned routes. This capability isolates exactly when explicit 3D construction outperforms direct reference conditioning.

## 5 Experiments and Analysis

Our experiments trace the full pipeline from proxy construction to downstream video generation. We first evaluate how well code agents satisfy the requirements at each previsualization level, and validate whether automated L3 scores align with human preferences. Turning to downstream synthesis, we fix the upstream agent to GPT-6 Astra and compare six video generators across L1–L3. Finally, we evaluate the generated videos against the original text, image, or video tasks, comparing proxy-conditioned pipelines with available Native outputs. Across these stages, we examine which structural constraints survive

*Table 3: **Proxy rubric accuracy across input subsets and levels.** Eight agents are evaluated on 205 tasks, each with L1–L3 versions (615 task-level versions). Scores are rubric pass rates (%). Each subset Overall is the arithmetic mean of its three reported level scores, rounded to two decimals. The benchmark Overall weights the displayed T2C, I2C, and V2C Overalls by task count (105, 50, and 50). Rows follow decreasing overall accuracy across all tasks; bold marks the highest accuracy in each column. Pale-blue bars in the four Overall columns are proportional to overall accuracy on a common 0–100% scale.*

T2C (105 tasks) I2C (50 tasks) V2C (50 tasks) All tasks

Agent L1 L2 L3 Overall L1 L2 L3 Overall L1 L2 L3 Overall Overall

GPT-6 Astra **78.33** **66.07** 57.95

**67.45** **64.59** 70.95 55.39

**39.17**

**59.62** Claude Opus 5.5 **58.22** 77.54 65.95

67.24 **74.55** **58.16** 64.00

63.64 **36.70** **29.80** 51.00

**65.57** 47.30 33.70 28.50

36.50

59.34 GPT-6.1 Sol 70.45 60.24 53.18

61.29 72.09 57.92 55.48

Gemini-4-Argon 65.72 50.61 38.49

51.61 63.53 56.28 47.60

61.83 **52.50** 30.60 24.10

35.73

55.19

55.80 40.40 28.30 21.30

30.00

47.36 Kimi-K3.1-Pro 61.94 46.16 38.12

48.74 53.25 47.50 37.15

45.97 29.00 18.40 12.10

19.83

41.01 DeepSeek-Flash 50.75 34.22 26.09

37.02 47.88 37.62 36.64

Qwen3.8 Max 53.43 35.72 21.37

36.84 51.15 40.46 23.40

40.71 21.20 13.80 9.70

14.90

32.52

38.34 26.50 15.90 9.50

17.30

32.44 GLM-5.3-Flash 38.61 23.60 16.70

26.30 46.37 31.23 17.63

31.74 22.50 11.20 5.00

12.90

24.36

into the generated video, when finer 3D detail pays off, and how proxy granularity shapes final task fulfillment.

### 5.1 Agent Capability at Each Level

We evaluated eight agents on the 205 tasks across all three input subsets and L1–L3. Table 3 reports level-specific rubric pass rates, their equal-weight mean within each subset, and the task-count-weighted benchmark score. Each reconstruction is evaluated against its level-specific requirements, following Section 4.1. Pass-rate differences are reported in percentage points (pp). GPT-6 Astra achieved the highest overall accuracy (59.62%), followed by Claude Opus 5.5 (59.34%) and GPT-6.1 Sol (55.19%). Gemini-4-Argon (47.36%) and Kimi-K3.1-Pro (41.01%) ranked fourth and fifth across all tasks. DeepSeek-Flash (32.52%), Qwen3.8 Max (32.44%), and GLM-5.3-Flash (24.36%) followed in that order. GPT-6 Astra also led T2C (67.45%) and V2C (39.17%) in overall accuracy, whereas Claude Opus 5.5 led I2C (65.57%). GPT-6 Astra, Claude Opus 5.5, and GPT-6.1 Sol occupied the top three positions in all nine subset–level combinations. Gemini-4-Argon and Kimi-K3.1-Pro ranked fourth and fifth in each combination. V2C accuracy was lower than the corresponding T2C and I2C accuracies for every agent at every level. V2C requires closer replication of the reference sequence’s scene structure, motion, timing, and camera staging. A visually plausible reconstruction can therefore fail if it departs from the observed sequence. Accuracy also declined from L1 to L2 to L3 in all 24 agent–subset combinations. The L1–L3 reductions ranged from 11.24 pp for DeepSeek-Flash on I2C to 32.06 pp for Qwen3.8 Max on T2C. Finer construction requirements therefore challenged even the agents with the highest overall accuracy.

#### 5.1.1 Quantitative analysis

We analyze CP pass rates across the nineteen evaluation dimensions in Table 7 to identify the requirements underlying the rubric accuracy results. Figure 5 reports agent-specific CP pass rates pooled across L1–L3 within each subset. Dimensions with fewer than 20 scored CPs are marked as low-sample and excluded from dimension rankings.

Figure 6 summarizes dimension difficulty across agents and its change from L1 to L3. Across well-sampled dimensions in Figure 5, the highest CP pass rates were achieved by GPT-6 Astra, Claude Opus 5.5, or GPT-6.1 Sol. The dimension-level results reveal four recurring limitations.

**Finding 1.** *Interaction is difficult across subsets, while state and identity persistence are more reliable.*

In Figure 6a, interaction (B-D2) ranked among the four hardest well-sampled dimensions in each subset, with eight-agent mean CP pass rates of 53.3%, 52.2%, and 29.3% in T2C, I2C, and V2C. State and identity persistence (B-D4) ranked among the four easiest, at 75.5%, 72.8%, and 49.6%, exceeding interaction by about 20–22 pp in every subset. Event completion, order, and timing (B-D3), and contact, friction, and support (B-P2), fell between these extremes. This ordering indicates that agents maintained identities and states more reliably than they executed the required interactions between entities.

The contrast was also visible within agents (Figure 5). Interaction fell below each agent’s overall checkpoint pass rate in T2C and I2C, while persistence exceeded each agent’s subset-wide rate in all three subsets. The difficulty of interaction also varied across agents: in T2C, the gap between the four highest-

![Figure 5](assets/previsworld-benchmarking-agentic-video-creation-through-multi-level-3d-previsual-f367fd2c/figure-05.png)

*Figure 5: **Checkpoint pass rates across agents and evaluation dimensions.** Cells show CP pass rates (%), rounded to integers and pooled over L1–L3 within each subset. Each CP contributes to its primary dimension. The *All* column includes every scored CP, including appearance and deliverable requirements outside the nineteen dimensions. The *Mean of 8* row averages each dimension’s pass rate equally across the eight agents. Gray cells indicate fewer than 20 scored CPs within a subset. Agents are ordered by their task-averaged V2C CP pass rates.*

ranked and four lowest-ranked agents in Table 3 was 33.5 pp, compared with 9.1 pp for geometric validity (B-S5). In V2C, even GPT-6.1 Sol, the leading agent on interaction, passed only 47.1% of interaction CPs.

**Finding 2.** *Reference-specific actions and camera staging are especially difficult to reconstruct in V2C.*

Action CPs (B-D1) averaged 60.1% and 61.2% in T2C and I2C, compared with 26.1% in V2C. Camera behavior (B-D6) averaged 61.7%, 67.2%, and 30.1% across the same subsets. These lower V2C pass rates are consistent with the requirement to recover and reproduce the action progression and camera staging of an observed sequence. Actions also fell below every agent’s overall checkpoint pass rate in T2C and V2C, indicating a shared difficulty that was especially pronounced in reference-video reconstruction. Within V2C, actions and camera behavior both scored below event timing (B-D3) and state persistence (B-D4). This ordering suggests that agents met event requirements more reliably than they reproduced the movements and viewpoints through which events unfolded. Even the leading agents passed fewer than half of the relevant CPs: GPT-6 Astra led actions at 44.3%, and Claude Opus 5.5 led camera behavior at 49.8%. V2C action pass rates ranged from 33.8–44.3% among the four highest-ranked agents in Table 3, compared with 8.7–16.3% among the four lowest-ranked agents.

**Finding 3.** *Deformation is the least reliable well-sampled requirement in T2C and I2C.*

Deformation response (B-P5) had the lowest well-sampled mean CP pass rate in T2C (37.6%) and I2C (18.3%). It also fell below every agent’s overall CP pass rate in both subsets, indicating a shared weakness in reproducing deformation. V2C contained too few scored deformation CPs for a reliable ranking. Deformation CPs assess task-specified shape changes under forces and contact, including material recovery where required. These criteria can be satisfied through custom dynamics or shape-key animation.

To characterize agents’ implementation choices, we examined the Blender scripts generated by the agents for the 36 T2C L3 source tasks with deformation requirements. The task instructions permitted simulation

![Figure 6](assets/previsworld-benchmarking-agentic-video-creation-through-multi-level-3d-previsual-f367fd2c/figure-06.png)

*Figure 6: **Dimension difficulty and changes across levels of detail.** (a) Eight-agent mean CP pass rates in T2C, I2C, and V2C, with 95% source-task bootstrap intervals. Dotted lines indicate each subset’s overall checkpoint pass rate; hollow markers denote dimensions with fewer than 20 scored CPs. (b) Differences in mean CP pass rate from L1 to L3 (L3 minus L1), in pp, shown only where both levels contain at least 10 CPs. Negative values indicate lower pass rates at L3. Rows align across panels by evaluation dimension.*

when needed. Among these agent-generated Blender scripts, 59% used shape keys, and none invoked Blender’s cloth or soft-body solvers.

**Finding 4.** *Finer detail stresses local structure and interaction in I2C and V2C, while also increasing timeline* *difficulty in T2C.*

Across levels, event order, timing, and camera design are preserved while requirements for parts, articulation, and local contact geometry increase. Figure 6b shows pronounced losses in local structure and interaction in I2C and V2C. From L1 to L3, I2C CP pass rates fell by 28.9 pp for required parts (B-S2) and 41.0 pp for interaction (B-D2). In V2C, geometric validity (B-S5) fell by 33.7 pp and interaction by 23.5 pp. These declines indicate difficulty realizing the additional structure and the interactions it must support. Event completion, order, and timing (B-D3) changed much less in I2C and V2C, falling by only 3.4 pp and 0.6 pp, respectively. Their level-dependent losses were therefore concentrated more in local structure and interaction than in event timing. In T2C, timing declined by 25.1 pp, comparable to the reductions of 23.5 pp for actions and 23.7 pp for interaction. Higher detail was thus accompanied by less reliable execution of the shared event schedule in T2C, alongside the action and interaction losses.

#### 5.1.2 Qualitative Analysis

**Comparison across levels.** Figure 7 compares eight agents on representative T2C, I2C, and V2C tasks, using a common output timestamp within each task. The frames illustrate the requested progression: L1 preserves coarse volumes and spatial layout, L2 adds task-relevant parts and articulation, and L3 introduces recognizable contours and finer local geometry. The opera performers progress from body blocks to articulated humans and then to distinctive costumes and headdresses; the courtyard and assembly line similarly gain architectural components and mechanical detail. Within a level, GPT-6 Astra, GPT-6.1 Sol, and Claude Opus 5.5 generally produce more complete scene structure and more faithful composition in these examples, consistent with their higher aggregate rubric accuracy in Table 3. At L3, Astra and Opus capture the opera performers’ robes and long headdress plumes, while their courtyard outputs retain the staircase, lower arch openings, and furnishings. The V2C L3 example also exposes differences in temporal alignment. At *t* = 8 s, the reference shows robot arms converging around a centrally framed car body. Astra and Opus broadly preserve this arrangement, whereas DeepSeek-Flash shows an oblique close view, Qwen3.8 Max a side view, and GLM-5.3-Flash a tightly cropped overhead view. Their camera views and robot–car configurations differ from the reference at the same timestamp, illustrating that recognizable mechanical detail alone does not ensure alignment with the required action and camera timeline. Localized failure cases and checkpoint-level analyses are presented in Appendix C.1 (Figure 14).

### 5.2 Balancing Reference Control and Realism

A useful previsualization must constrain the intended event while leaving the video generator sufficient freedom to synthesize convincing details. We study this balance on the 205-task benchmark, fixing the

**(a) T2C · Opera duet** Outputs at t = 1.75 s

**Text prompt** **GPT-6 Astra** **Claude Opus 5.5** **GPT-6.1 Sol** **Gemini-4-Argon** **Kimi-K3.1-Pro** **DeepSeek-Flash** **Qwen3.8 Max** **GLM-5.3-Flash** **Level**

**L1**

*“Two performers* *coordinate a duet*

**L2**

*with twin sabers*

*and a spear.”*

**L3**

**(b) I2C · Courtyard reveal** Outputs at t = 12.00 s

**Input image** **GPT-6 Astra** **Claude Opus 5.5** **GPT-6.1 Sol** **Gemini-4-Argon** **Kimi-K3.1-Pro** **DeepSeek-Flash** **Qwen3.8 Max** **GLM-5.3-Flash** **Level**

**L1**

**L2**

**L3**

![Figure 7](assets/previsworld-benchmarking-agentic-video-creation-through-multi-level-3d-previsual-f367fd2c/figure-07.png)

*Figure 7: **Qualitative comparison of eight agents across L1–L3.** The top, middle, and bottom blocks show T2C opera choreography, the I2C courtyard reveal, and a V2C robotic assembly line. Each block places the input context first, followed by the same eight agents; rows correspond to Blockout (L1), Structured (L2), and Detailed (L3). Output frames use a common timestamp within each task: 1.75 s, 12.00 s, and 8.00 s, respectively. The I2C input image anchors the opening at 0 s; the V2C reference frame is sampled at 8.00 s. T2C text summarizes the shared creative intent. Original framing and appearance are retained.*

Code Agent to GPT-6 Astra and evaluating six video backends at each of the three proxy levels. Table 4 reports proxy fidelity (R1–R7), instruction following (IF), and output quality (Q1–Q3), including the fidelity and quality means.

**Finding 5.** *Minimal blockouts (L1) best support photorealistic synthesis, whereas high-consistency detailed* *proxies (L3) over-constrain current omni-reference models, creating a fundamental control–realism trade-off.*

Across the six backends, mean fidelity increases from 3.97 at L1 to 4.11 at L2 and 4.17 at L3, while Perceptual Realism falls from 3.95 to 3.53 and 2.96 (Figure 8). Moving from L1 to L2 adds 0.14 fidelity points and loses 0.42 realism points; the next step to L3 adds only 0.06 fidelity points while losing another 0.57 realism points. The realism ordering, L1 \> L2 \> L3, holds for every backend. Paired comparisons confirm the L1–L3 realism decline for all six backends. The broader quality summary follows the same ordering: *Q* decreases from 4.28 at L1 to 4.08 at L2 and 3.82 at L3, with a monotonic decline for all six backends. Physical Plausibility falls from 4.22 to 4.04 and Visual and Temporal Quality from 4.67 to 4.48 between L1 and L3, alongside the larger decline in Perceptual Realism. L1’s advantage therefore extends across the quality rubric, while the individual Q scores show that realism accounts for the largest deterioration. Figure 9 illustrates this balance across models and domains. In the highway-crash example (d), L1 supports richly textured vehicles and road scenes, whereas L3 outputs retain more of the proxy’s simplified appearance. This pattern supports the functional-necessity principle behind our L1 representation (Section 3.2.2). Minimal bounding masses establish entity correspondence, relative placement, global trajectories, primary occlusions, support relations, and camera staging. Secondary parts or openings are introduced when an event depends on them, such as a door swinging open along a subject’s path. At L1, the six-backend means are 3.61 for Camera Motion Fidelity, 4.00 for Motion Trajectory Fidelity, and 3.81 for Event Fidelity, alongside the highest realism score of 3.95. L1 therefore provides the benchmark’s minimum sufficient

*Table 4: **V2V results on the 205-task benchmark.** GPT-6 Astra is fixed; six video backends are evaluated at three proxy levels.*

Proxy-reference fidelity Task Output quality

*RQ* Video backend Level R1 R2 R3 R4 R5 R6 R7 IF Q1 Q2 Q3

**4.46**

**4.51** L2 4.70 4.44 4.48 4.65 4.51 4.71 4.84

Seedance 2.5 L1 4.53 4.21 4.31 4.39 4.29 4.65 4.82

3.44 4.35 4.91 4.29

**4.62**

**4.30** L3 4.71 4.47 4.45 4.66 4.47 4.79 4.91

3.65 4.29 4.90 3.72

**4.64**

**3.93**

3.53 4.04 4.83 2.90

**4.03**

**4.42** L2 4.13 3.96 4.28 4.31 4.01 4.48 4.65

Kling 4.0 L1 3.82 3.64 4.02 3.91 3.70 4.45 4.67

3.33 4.28 4.92 4.06

**4.26**

**4.25** L3 4.34 4.09 4.36 4.43 4.16 4.64 4.82

3.54 4.25 4.80 3.71

**4.41**

**4.08**

3.51 4.14 4.82 3.29

**4.07**

**4.27** L2 4.58 4.14 3.92 4.57 4.16 4.06 4.43

Wan 3.0 L1 4.37 3.77 3.55 4.30 3.95 4.09 4.45

3.44 4.21 4.50 4.11

**4.27**

**4.05** L3 4.50 4.25 3.96 4.57 4.20 4.19 4.50

3.59 4.15 4.32 3.69

**4.31**

**3.90**

3.51 4.11 4.34 3.27

**3.94**

**4.30** L2 4.60 3.71 3.65 4.02 3.80 4.05 4.33

MiniMax H3 L1 4.29 3.60 3.49 3.96 3.91 4.02 4.33

3.24 4.25 4.81 3.84

**4.02**

**4.05** L3 4.66 3.74 3.62 4.05 3.86 4.30 4.67

3.36 4.19 4.70 3.25

**4.13**

**3.63**

3.25 4.01 4.47 2.42

**3.67**

**4.00** L2 4.09 3.79 3.38 4.28 3.76 3.59 3.94

Wan 2.7 VideoEdit L1 4.02 3.34 3.07 3.89 3.62 3.68 4.06

3.30 4.08 4.36 3.55

**3.83**

**3.84** L3 4.05 3.85 3.45 4.26 3.83 3.59 3.98

3.43 4.06 4.14 3.31

**3.86**

**3.77**

3.42 4.00 4.10 3.20

**3.64**

**4.18** L2 4.10 3.19 3.19 3.57 3.24 3.91 4.38

LightX2V H3 L1 3.96 3.08 3.12 3.56 3.40 3.97 4.36

3.15 4.13 4.53 3.88

**3.65**

**4.01** L3 4.14 3.19 3.20 3.62 3.26 4.06 4.39

3.15 4.10 4.41 3.52

**3.69**

**3.64**

3.03 3.91 4.31 2.68

**3.97**

**4.28** L2 4.37 3.87 3.82 4.23 3.91 4.13 4.43

Six-backend mean L1 4.16 3.61 3.59 4.00 3.81 4.14 4.45

3.32 4.22 4.67 3.95

**4.11**

**4.08** L3 4.40 3.93 3.84 4.27 3.96 4.26 4.54

3.45 4.17 4.55 3.53

**4.17**

**3.82**

3.38 4.04 4.48 2.96

R1–R7: Spatial Layout Fidelity, Camera Motion Fidelity, Shot Structure Fidelity, Motion Trajectory Fidelity, Event Fidelity, Subject and State Consistency, and 3D Consistency. IF: Instruction Following (rubric ID L1, distinct from proxy level). Q1: Physical Plausibility; Q2: Visual and Temporal Quality; Q3: Perceptual Realism. Scores and bars share the original 1–5 scale. *R* averages R1–R7 means, and *Q* averages Q1–Q3 means. Aggregation details appear in Appendix B.2. LightX2V H3 uses four steps. Backends use their respective submitted proxies and prompts.

![Figure 8](assets/previsworld-benchmarking-agentic-video-creation-through-multi-level-3d-previsual-f367fd2c/figure-08.png)

*Figure 8: **Reference control and realism across proxy levels.** (a,b) Per-backend means from Table 4. (c) Six-backend mean paired L3–L1 differences. Error bars are pointwise 95% intervals from 10,000 source-task bootstrap resamples. More detailed proxies improve camera, trajectory, and event fidelity, while realism decreases.*

structural representation: it communicates the scene plan while leaving body morphology, surface appearance, and local articulation available for downstream synthesis. The practical workflow is to establish the route, event sequence, and shot plan in coarse 3D, adding local geometry where a particular interaction requires it. Figure 10 illustrates this division of labor across ten domains: coarse proxies specify composition and scene progression, while Seedance 2.5 supplies detailed subjects, materials, and environments. The additional control at L2 and L3 has a clear perceptual cost in these generated outputs. Detailed proxies specify more local silhouettes, articulation, and contact geometry, but recognizable meshes and continuous keyframes alone do not ensure realistic weight transfer or fluid transitions. One interpretation of the observed trade-off is that generators preserve authored approximations along with the intended

## (a) Human motion: Street dance

**Proxy video** **Seedance 2.5** **Wan 3.0** **MiniMax-H3** **Kling 4.0**

**L1**

## (b) Camera motion: Kitchen walkthrough

**Proxy video** **Seedance 2.5** **Wan 3.0** **MiniMax-H3** **Kling 4.0**

**L1**

![Figure 9](assets/previsworld-benchmarking-agentic-video-creation-through-multi-level-3d-previsual-f367fd2c/figure-09.png)

*Figure 9: **Video generation across models and proxy levels.** GPT-6 Astra provides L1–L3 proxies for ten tasks across distinct domains. Within each panel, rows vary the level; columns show the proxy followed by Seedance 2.5, Wan 3.0, MiniMax H3, and Kling 4.0.*

event. The end-to-end evaluation provides a complementary view: L1 also has higher Motion Naturalness than L3 on all four backends (Section 5.3). Together, these findings motivate separating task-critical motion structure from the local performance that a video generator must reconstruct. Overcoming this kinematic rigidity requires video models to learn a task-dependent abstraction of the conditioning reference. Given an over-specified L3 proxy, an ideal generator should extract the governing entities, trajectories, contacts, and event timing, while regenerating incidental geometry and local performance from scratch. The right level of abstraction depends on the action. Precise finger placement is essential for a grasping interaction, whereas decorative clothing geometry is irrelevant to a walking trajectory. Training generators on paired geometric simplifications and diverse renderings of the same verified event offers a promising roadmap. **Rather than treating every input proxy as a** **rigid pixel template, next-generation omni-reference models must learn adaptive proxy degradation:** **automatically stripping away incidental L2/L3 geometry and stiff keyframe interpolations to recover** **the minimally sufficient structural plan before synthesizing realistic video**.

**Finding 6.** *Text prompts and 3D proxies compete for directorial control. Resolving this conflict requires* *proxy-aware prompt engineering that explicitly delegates camera staging and spatial trajectories to the proxy.*

## (a) Human motion: Street dance

## Proxy

## videos

## (b) Camera motion: Downhill skiing

## Proxy

## videos

![Figure 10](assets/previsworld-benchmarking-agentic-video-creation-through-multi-level-3d-previsual-f367fd2c/figure-10.png)

*Figure 10: **Video generation from L1 proxies across domains.** Each panel pairs three moments from a GPT-6 Astra L1 proxy (top) with its Seedance 2.5 output (bottom), arranged in temporal order from left to right.*

Just as geometric over-specification degrades realism, uncalibrated textual expansion disrupts proxy adherence. Across different video backbones, taming the trade-off between prompt detail and proxy fidelity is critical because the two modalities frequently issue conflicting directorial instructions. In our prompt-refinement experiments, expanding the text prompt often weakened adherence to the 3D proxy. This degradation arises from cross-modal competition between two conflicting descriptions of the scene. While the proxy video supplies a locked spatiotemporal plan, verbose text often introduces implicit expectations about poses, camera framing, or action pacing that demand a different plan. Even generic requests for heightened realism can push the generator to alter body proportions or movement timing already fixed in the proxy. Prompt effectiveness therefore depends more on cross-modal compatibility than on text length. Detailed descriptions of compatible surface appearance preserve fidelity, whereas redundant or conflicting kinematic instructions degrade it.

Effective prompt engineering must therefore assign distinct responsibilities to each conditioning modality. The 3D proxy should govern spatial routes, shot timing, entity correspondence, and task-critical contacts. Meanwhile, the text prompt should specify subject identity, surface materials, lighting, and local performance texture within that structural plan. Any textual event descriptions must share the proxy’s timeline, and targeted edits should state both the visual attribute to modify and the spatial relation to preserve. Users can then layer appearance instructions incrementally, checking camera, trajectory, and event fidelity after each revision. With the proxy and generation settings fixed, explicitly instructing the model to reconstruct surface appearance replaced a clay-like miniature display with a photorealistic warehouse, while faithfully preserving the vehicle’s path around two cargo islands. An effective prompt supplies missing visual semantics without writing a competing directorial plan.

**Finding 7.** *Strong video generators preserve realism on detailed proxies by selectively relaxing stiff proxy* *kinematics and camera staging, highlighting the need for lightweight agents specialized in cinematic layout and* *shot design.*

Video backends differ substantially in how they handle imperfections in agent-authored proxies. At L1, Seedance 2.5 achieves the highest fidelity (4.46) and realism (4.29). At L3, however, Seedance 2.5 remains the strictest follower (4.64 fidelity) at the cost of a steep realism drop (2.90), whereas Kling 4.0 achieves the highest L3 realism (3.29) by trading off strict adherence (4.41 fidelity). In practice, current code agents often roll out mechanical camera trajectories and rigid shot staging that fall short of natural cinematography. Consequently, top-performing generators under dense conditioning boost perceptual realism precisely by slightly deviating from stiff proxy camera paths and keyframe motion. **Developing** **a lightweight planning agent specialized in rolling out natural camera movements, shot transitions,** **and spatial blocking is therefore a practical priority for future agentic pipelines.** Individual dimensions reveal where added detail contributes little to the intended event. MiniMax H3 improves 3D Consistency from 4.33 at L1 to 4.67 at L3, yet Event Fidelity changes from 3.91 to 3.86. LightX2V shows an even sharper limitation: L1–L3 fidelity rises only from 3.64 to 3.69, Event Fidelity falls from 3.40 to 3.26, and realism declines from 3.88 to 2.68. Wan 3.0 gains modest fidelity from L2 to L3 (4.27 to 4.31) while realism falls from 3.69 to 3.27. These profiles support selecting the least detailed proxy that supplies the required control, then inspecting the specific camera, trajectory, or event dimension that motivates any additional structure. Section 5.3 tests whether those controls ultimately serve the original creative task.

### 5.3 Does Previsualization Improve the Final Video?

While Section 5.2 evaluated how faithfully generators follow a 3D proxy, our end-to-end study shifts the evaluation target to the original creative task. Here, we ask whether the complete agent–proxy–video pipeline ultimately delivers the content and visual quality the user requested. We benchmark four video backends across 50 text-, image-, and video-sourced tasks, evaluating seven shared dimensions (V1–V7) alongside source-reference fidelity (S1–S5) where applicable. Our primary baseline is direct text-only generation (Native) across all source modalities. Table 5 summarizes the shared outcomes.

*Table 5: **End-to-end task fulfillment and quality.** All seven rubric dimensions are shown alongside their mean.*

Video backend Condition V1 V2 V3 V4 V5 V6 V7 Mean

**4.24** **4.02** **4.12** **3.72** **4.06** Seedance 2.5 Native 2.46 4.00

**3.80** L1 2.22 4.07 3.82 3.53 3.54 3.32 3.65

3.45 L2 2.48 4.29 3.25 3.13 3.13 3.06 3.25

3.23 **2.49** **4.32** L3 2.72 2.81 2.87 2.79 2.94

2.99

**2.31** **3.90** **3.57** **3.31** **3.37** **3.84** MiniMax H3 Native 2.73

**3.29** L1 1.95 2.93 3.46 3.31 3.24 3.12 3.38

3.06 L2 2.14 2.99 2.93 3.03 2.94 2.86 2.95

2.83 **3.29** L3 2.19 2.46 2.64 2.60 2.51 2.60

2.61

**2.57** **3.80** **4.37** **4.16** **3.96** **3.71** **4.08** Wan 3.0 Native

**3.81** L1 2.09 2.93 3.47 3.22 3.23 3.08 3.52

3.08 L2 2.42 3.26 3.09 2.93 2.89 2.86 3.20

2.95 L3 2.48 3.31 2.77 2.74 2.74 2.67 2.97

2.81

**2.62** **3.78** **3.58** **3.68** **3.62** **4.02** Kling 4.0 Native 3.92

**3.60** L1 1.95 3.68 3.62 3.35 3.48 3.23 3.58

3.27 L2 2.38 3.78 3.36 3.19 3.25 3.18 3.46

3.23 **3.92** L3 2.40 3.04 2.92 2.94 2.88 3.22

3.05

All scores are 1–5; higher is better. V1: Instruction Following; V2: Temporal Consistency; V3: Visual Quality; V4: Physical Plausibility; V5: Motion Naturalness; V6: Expressiveness; V7: Aesthetic Quality. Native is text-only. Aggregation details appear in Appendix B.2.1. Bold denotes the highest point estimate within a backend, not statistical significance.

**Finding 8.** *Current code agents roll out less natural camera staging and action pacing than native text priors,* *making minimal L1 blockouts the most effective 3D conditioning tier for end-to-end generation.*

Among the three proxy levels, L1 achieves the highest seven-dimension mean across every backend, whereas unconstrained text-only generation (Native) leads L1 in overall mean by 0.23 to 0.73 points

![Figure 11](assets/previsworld-benchmarking-agentic-video-creation-through-multi-level-3d-previsual-f367fd2c/figure-11.png)

*Figure 11: **End-to-end outcomes across generation conditions.** (a) Seven-dimension mean. (b) Instruction Following (V1). (c) Motion Naturalness (V5). All panels use the comparisons in Table 5. Hollow markers and dashed segments distinguish text-only Native from proxy-conditioned generation.*

(Figure 11a). Because general-purpose code agents often construct mechanical camera moves and rigid timing, conditioning on their rendered proxies constrains the generator’s native cinematic priors. Inspecting the individual dimensions reveals a sharp divergence as proxy detail increases from L1 to L3. Specifically, Instruction Following and Temporal Consistency steadily improve, while Visual Quality, Physical Plausibility, Motion Naturalness, Expressiveness, and Aesthetic Quality all decline. Specifying denser 3D structure locks more of the requested scene, but forcing the generator to follow that structure pulls it away from its natural video prior. For current omni-reference video models, 3D previsualization therefore functions as a targeted structural constraint rather than a universal enhancer of visual quality.

**Finding 9.** *Current omni-reference models fail to decouple high-level event constraints from low-level motion* *execution, improving action completion at L3 only by sacrificing motion naturalness.*

Examining the action metrics explains why current models pay this perceptual tax when heavily constrained. On Kling, moving from L1 to L3 raises Instruction Following from 1.95 to 2.40, yet drives Motion Naturalness down from 3.48 to 2.94 (Figure 11b–c). Across all four backends, L1 leads L3 in Motion Naturalness by 0.48 to 0.67 points, with all paired confidence intervals strictly above zero. This divergence occurs because the two dimensions measure distinct capabilities. Instruction Following checks whether the requested action happens at all, whereas Motion Naturalness judges whether its coordination, speed changes, and transitions look fluid. Current omni-reference models copy dense proxy trajectories frame by frame instead of interpreting them as event-level constraints. **Bridging this gap makes local motion** **reconstruction a primary goal for next-generation generators, which must refine stiff proxy kinematics** **into natural performance while preserving the action’s participants, contacts, and outcomes**. Breaking down performance by source modality further separates static staging from temporal sequence reconstruction (Table 13). On image-sourced tasks, L1 matches the overall Native mean on both MiniMax and Kling, and even outperforms Native on MiniMax in Motion Naturalness by 0.46 points (95% CI \[0.10, 0.89\]). On video-sourced tasks, however, L1 trails Native in Instruction Following by 0.54 to 1.05 points across all four backends. This contrast reflects the upstream reconstruction burden. A reference image anchors a single static composition. A source video, by contrast, requires the upstream agent to visually parse an evolving action sequence and reconstruct it in 3D before downstream generation even begins. Temporal sequence reconstruction thus acts as a major upstream bottleneck. This gap explains why finished videos must be evaluated directly against the original reference, beyond measuring how well the generator follows the intermediate proxy. Figure 12 makes this upstream dependence visible with Seedance 2.5 fixed: the basketball, ring, and warehouse examples retain agent-specific differences in pose, framing, and object structure, connecting final-video differences to the proxies constructed for the same task and level.

**Finding 10.** *Explicit 3D detail (L3) is essential for transmitting fine-grained spatial and temporal con-* *straints from visual references, yet strong downstream adherence simultaneously locks in upstream sequence-* *reconstruction omissions.*

Evaluating fidelity to the original source reference identifies where detailed L3 construction actually pays off (Table 12). Despite its lower perceptual quality, L3 outperforms L1 in mean source fidelity by

## (a) Human motion: Instrument-top dance

**Seedance 2.5  |  L1**

**Claude Opus 5.5** **GPT-6 Astra** **GPT-6.1 Sol** **Gemini-4-Argon** **Qwen3.8 Max** **Kimi-K3.1-Pro** **DeepSeek-Flash** **GLM-5.3-Flash**

## Proxy

## video

## Generated

## video

## (b) Human motion: Basketball freestyle

**Seedance 2.5  |  L2**

**Claude Opus 5.5** **GPT-6 Astra** **GPT-6.1 Sol** **Gemini-4-Argon** **Qwen3.8 Max** **Kimi-K3.1-Pro** **DeepSeek-Flash** **GLM-5.3-Flash**

## Proxy

## video

## Generated

## video

## (c) Human motion: Stage combat

**Seedance 2.5  |  L2**

**Claude Opus 5.5** **GPT-6 Astra** **GPT-6.1 Sol** **Gemini-4-Argon** **Qwen3.8 Max** **Kimi-K3.1-Pro** **DeepSeek-Flash** **GLM-5.3-Flash**

## Proxy

## video

## Generated

## video

## (d) Camera motion: Industrial FPV flight

**Seedance 2.5  |  L1**

**Claude Opus 5.5** **GPT-6 Astra** **GPT-6.1 Sol** **Gemini-4-Argon** **Qwen3.8 Max** **Kimi-K3.1-Pro** **DeepSeek-Flash** **GLM-5.3-Flash**

## Proxy

## video

![Figure 12](assets/previsworld-benchmarking-agentic-video-creation-through-multi-level-3d-previsual-f367fd2c/figure-12.png)

*Figure 12: **Code Agent comparisons in end-to-end video generation.** Each panel compares eight agents on the same task and proxy level with Seedance 2.5 fixed. Columns identify the agents; the top row shows their proxies and the bottom row shows the generated videos.*

0.34 to 0.52 points on image-sourced tasks and by 0.24 to 0.46 points on video-sourced tasks. For image inputs, the largest L3 gains appear in spatial layout preservation. For video inputs, the gains concentrate in event ordering and temporal completeness. Detailed geometry and motion therefore help transmit reference-specific constraints through the pipeline even as overall visual quality declines. Still, the modest L3 video-source event scores of 2.42 to 2.76 show that this transmission remains incomplete. This ceiling captures the exact failure mode our two-stage evaluation is built to expose: a downstream generator can faithfully follow an intermediate proxy that has already omitted critical dynamics from the original event. For creative workflows, these results establish a clear principle for pairing 3D previsualization with current omni-reference generators. Rather than defaulting to maximum geometric detail, creators should choose the coarsest representation that resolves task ambiguities while preserving downstream synthesis freedom. Our findings establish L1 as the strongest starting point for spatial layout, routes, and camera staging. Advancing to L2 or L3 is warranted only when a task hinges on an explicit contact, moving part, or state transition. Even then, the added structure should be verified before rendering, and the final video must be checked against the original creative goal. Together, our construction and video studies converge on one practical design rule: allocate 3D detail strictly where it resolves a task ambiguity, and let the video model complete the remaining appearance and performance. Human preference alignment for both pipeline stages is reported in Appendix D.

## 6 Conclusion

**Conclusion.** We introduced PREVISWORLD, a benchmark that frames agentic video creation as two coupled problems: constructing an executable 3D previsualization and using it to condition a video generator. Its205 tasks span text, image, and video inputs, and each task is specified at three levels— Blockout (L1), Structured (L2), and Detailed (L3)—that hold the creative goal fixed while varying howmuch of the scene the code agent must specify. The evaluation follows shared requirements from the original request through the delivered proxy to the final video: checkpoint rubrics assess proxycorrectness, an evidence-seeking V2V judge assesses proxy-reference fidelity and visual quality, and end-to-end rubrics assess task fulfillment and fidelity to the original source.

Proxy construction remains far from solved. Across the eight evaluated agents, overall rubric scores range from 24.36% to 59.62%, with GPT-6 Astra (59.62%) and Claude Opus 5.5 (59.34%) nearly tied at the top. For every agent and every input subset, pass rates decrease monotonically from L1 to L3, showing that each additional level of required structure and articulationimposes a real construction cost. This cost is larger for weaker agents: GPT-6 Astra retains about three quarters of its T2C L1 pass rate at L3 (78.33% to 57.95%), whereas GLM-5.3-Flash retainsless than half (38.61% to 16.70%). Reconstruction from reference videos is the most difficult setting. No agent exceeds 40% overall on V2C or 30% at V2C L3, whereas the best L3 pass rates onT2C and I2C are about 58%. Recovering a complete spatiotemporal sequence through visual observation thus remains a central bottleneck for code agents. Human validation over 526 blind pairwise comparisons across 106 L3 tasks confirms that both rubric and checkpoint scores reproduce the exact eight-agent human ordering under Bradley-Terry aggregation (*ρ* = *τb* = 1.000), while checkpoint pass rates substantially improve discrimination on closely matched outputs (59.70% versus 36.57% pairwise agreement). Downstream, additional proxy detail mainly reallocates work between the agent and the generator; it does not uniformly improve the final video. With GPT-6 Astra proxies and six generators, meanproxyreference fidelity rises from 3.97 at L1 to 4.17 at L3, while Perceptual Realism falls from 3.95 to 2.96, with a realism decline for every backend. End to end, moving from L1 to L3 improvesInstruction Following, Temporal Consistency, and original-reference fidelity, particularly spatial layout for image sources and event and timing fidelity for video sources. The same move lowersvisual quality, physical plausibility, motion naturalness, expressiveness, and aesthetic quality for every backend. L1 is both the easiest level to construct and already communicates much of theuseful camera, trajectory, and event control while retaining the most realism among the proxy levels, supporting its role as a minimally sufficient spatial previsualization. The useful levelnevertheless depends on the generator and the source task. Text-only Native generation still leads L1 in the overall matched comparison; on image-source tasks, L1 matches or slightly exceeds Nativefor some backends; and video-source tasks remain the most demanding at both stages, with L1 trailing Native in Instruction Following and L3 Event and Causal Fidelity remaining between 2.42 and2.76. A proxy should therefore be chosen according to the controls a task requires, the agent’s ability to construct them, and the generator’s ability to use them, rather than by maximizing detail.

**Limitations and Paradigm Bottlenecks.** While agentic 3D previsualization offers clear structural advantages such as low-cost iterative editing and persistent world memory, our end-to-end results show that the full pipeline still trails direct text-to-video (T2V) generation in overall perceptual quality. Our

## (a) Motion trajectory: Warehouse AGV

Behind the left island, through the middle, then in front of the right island.

**1 s** **4.5 s** **6.5 s** **10 s** **15 s**

## Native

## Proxy-

## conditioned

## (b) Event timing: Forklift loading

Hold (0-4 s), lift (4-8 s), place the box, then withdraw.

**1 s** **3.5 s** **6.5 s** **10 s** **15.5 s**

## Native

## Proxy-

## conditioned

## (c) Spatial layout: Courtyard orbit

Background order: arch, pine, bench, pool, then arch again.

**0.5 s** **4 s** **8 s** **12 s** **15.5 s**

## Native

## Proxy-

## conditioned

## (d) Shot timing: Product advertisement

Five shots, with hard cuts at 2, 5, 8, and 12 seconds.

**0.5 s** **2.125 s** **5.125 s** **8.125 s** **12.125 s**

## Native

## Proxy-

## conditioned

## (e) Occlusion continuity: Passing travelers

Red traveler moves right; blue traveler moves left. Each retains their luggage.

![Figure 13](assets/previsworld-benchmarking-agentic-video-creation-through-multi-level-3d-previsual-f367fd2c/figure-13.png)

*Figure 13: **Direct and proxy-conditioned video generation.** Native text-to-video outputs and outputs generated through a code-agent previsualization pipeline are shown at matched timestamps. The five tasks specify a vehicle trajectory, action timing, a spatial layout, shot boundaries, and identity continuity through occlusion. Each panel states the corresponding task constraint.*

diagnostics trace this gap to three systemic bottlenecks across current models rather than a flaw in the previsualization paradigm itself. First, on detailed queries, downstream text prompts frequently conflict with the rendered 3D proxy. Current proxy-to-video prompt engineering (PE) lacks a reliable mechanism to resolve this cross-modal competition. Second, general-purpose code agents currently author mechanical camera trajectories, rigid shot staging, and overly smooth keyframe interpolations at L2 and L3. These programmatic motions lack realistic weight transfer and fall short of the cinematic priors triggered directly by text prompts. Third, current omni-reference video generators treat conditioning videos as rigid pixel templates, sacrificing visual realism and motion fluidity whenever they follow a dense proxy closely. Crucially, these bottlenecks do not diminish the value of introducing code agents and 3D proxies into video generation. The qualitative comparisons in Figure 13 illustrate how explicit 3D previsualization can preserve spatial and temporal controls that direct text-to-video generation may miss. These controls include spatial layout, motion trajectories, action timing, shot boundaries, and identity continuity through occlusion. By exposing where upstream construction and downstream synthesis currently friction, PREVISWORLD establishes a concrete foundation for the next generation of code agents and video models to robustly master controllable generation.

**Future Work.** Closing these gaps points to four high-leverage research directions across the agentic generation stack:

- **Lightweight Agents for Natural Kinematics and Cinematography.** Rather than relying on heavy, general-purpose coding loops that produce stiff interpolations, future work should develop lightweight planning agents specialized in cinematic shot design and physically grounded motion. Grounding programmatic animation in natural motion priors will improve L2 and L3 realism while significantly reducing agent rollout latency and compute overhead.

- **Adaptive Reference Degradation in Omni-Reference Models.** Next-generation omni-reference video generators must learn to handle user proxies of arbitrary granularity without suffering a realism penalty. A key direction is teaching generators intelligent reference degradation: automatically abstracting away incidental L2/L3 geometry, clay textures, and robotic keyframe pacing to recover the underlying structural plan before synthesizing fluid, photorealistic motion.

- **Proxy-Aware Prompt Engineering.** To eliminate cross-modal competition in proxy-to-video synthesis, future conditioning interfaces and prompt strategies must enforce an orthogonal division of labor. Automated prompt refinement should explicitly delegate spatial layout, camera paths, and contact timing to the 3D proxy, while restricting text instructions to compatible surface materials, lighting, and local performance texture.

- **Toward Engine-Grade Previsualization and Lightweight Neural Rendering.** Looking further ahead, as code agents advance toward authoring physics-compliant, AAA-engine-grade 3D scenes and kinematics, the downstream burden on heavy video diffusion models will diminish. Pairing highfidelity programmatic scenes with ultra-lightweight, real-time neural renderers—analogous to nextgeneration neural shading and frame-synthesis pipelines such as DLSS 5—offers a compelling path toward interactive, fully controllable photorealistic world simulation.

## References

Zhiqi Bai, Junai Cai, Yixin Chen, Jingrun Du, Tao Feng, Wei Gong, Siyuan Huang, Xiao Lin, Jiaheng Liu, Jun Luo, Yongzhe Lyu, Liya Ma, Zenan Meng, Lin Qu, Wenbo Su, Jiaming Wang, Qinghe Wang, Shaofei Wang, Yanghai Wang, Zequn Wang, Ziming Wang, Hu Wei, Jiangtao Wu, Ruiqi Wu, Jiaxin Xie, Yuchi Xu, Ze Xu, Chengting Yu, Liangyu Yuan, Gang Zeng, Yawen Zeng, Xingyao Zhang, Zizheng Zhang, Bo Zheng, Jiancheng Zhu, and Song-Chun Zhu. HappyWorld-Bench, 2026. URL https://arxiv.org/abs/2609.24308.

Hritik Bansal, Zongyu Lin, Tianyi Xie, Zeshun Zong, Michal Yarom, Yonatan Bitton, Chenfanfu Jiang, Yizhou Sun, Kai-Wei Chang, and Aditya Grover. VideoPhy: Evaluating physical commonsense for video generation, 2024. URL https://arxiv.org/abs/2406.03520.

ByteDance Seed. Seedance 1.0: Exploring the boundaries of video generation models. *arXiv preprint arXiv:2506.09113*, 2025. URL https://arxiv.org/abs/2506.09113.

ByteDance Seed Team. Official launch of Seedance 2.0. Official technical blog, 2026. URL

https://seed.bytedance.com/en/blog/official-launch-of-seedance-2-0.

Hila Chefer, Uriel Singer, Amit Zohar, Yuval Kirstain, Adam Polyak, Yaniv Taigman, Lior Wolf, and Shelly Sheynin. VideoJAM: Joint Appearance-Motion Representations for Enhanced Motion Generation in Video Models, 2025. URL https://arxiv.org/abs/2502.02492.

Yuzhe Chen, Muxi Diao, Lele Yang, Wenbin Xu, Xuyang Liu, Qile Su, Changyi Liu, Jiankang Chen, Kaiyu Jiang, Haoyu Zhang, Hongyi Fu, Jianxiong Wang, Tianke Zhang, Haonan Fan, Yingxin Li, Bingyi Li, Xu Wang, Xuanyu Zheng, Bin Wen, Tingting Gao, Wentao Zhang, and Jiale Cao. VibePrevisBench: Evaluating agentic coding for 4D scene generation in blender. Preprint, 2026. URL https://vibeprevisbench.github.io/VibePrevisBench.pdf. Project-hosted preprint accessed November 16, 2026.

Jiawei Chi, Shangchen Miao, Zhiyuan Shi, Kailu Wu, Hanyang Wang, Weiliang Chen, Qiyu Dai, Chengyang Li, Jinshan Ren, Jun Gao, Mingsheng Long, Yueqi Duan, Jiangran Lyu, Jialong Wu, and Fangfu Liu. AgentGarten: Code Worlds for Evolving Agents, 2026. URL https://arxiv.org/abs/2610.12374.

Guian Fang, Shengju Qian, Dongyue Lu, Junchao Huang, Lutao Jiang, Xin Wang, Yiren Song, Li Jiang, and Mike Zheng Shou. SolarRenderer: Few-Step Generative Reference Rendering, 2026a. URL https://arxiv.org/abs/2610.28630.

Xinyu Fang, Yuchi Wang, Weihao Yu, Rongyao Fang, Zhaohai Li, Zhixun Li, Tiancheng Gu, Xilin Wei, Yuhang Zang, Hongsheng Li, Dahua Lin, Guofeng Zhang, Shuai Bai, Zhibo Yang, and Dayiheng Liu. BlenderWorld: Benchmarking visual agents for 3D creation from real-world references, 2026b. URL https://arxiv.org/abs/2610.23986.

Weixi Feng, Jiachen Li, Michael Saxon, Tsu-Jui Fu, Wenhu Chen, and William Yang Wang. TC-Bench: Benchmarking temporal compositionality in conditional video generation. In *Findings of the Association for Computational* *Linguistics: ACL 2025*, pp. 4638–4662. Association for Computational Linguistics, 2025. doi: 10.18653/v1/2025.findings-acl.241. URL https://aclanthology.org/2025.findings-acl.241/.

Yuxiang Feng, Juncheng Wang, Chao Xu, Yijie Qian, Huihan Wang, Wenlong Hou, Yang Liu, Baigui Sun, Yong Liu, and Shujun Wang. NEWTON: Agentic Planning for Physically Grounded Video Generation, 2026. URL https://arxiv.org/abs/2605.18396.

Xiao Fu, Xian Liu, Xintao Wang, Sida Peng, Menghan Xia, Xiaoyu Shi, Ziyang Yuan, Pengfei Wan, Di Zhang, and

Dahua Lin. 3DTrajMaster: Mastering 3D trajectory for multi-entity motion in video generation. In *International* *Conference on Learning Representations*, 2025. URL https://arxiv.org/abs/2412.07759.

Yipeng Gao, Lei Shu, Genzhi Ye, Xi Xiong, Ameesh Makadia, Meiqi Guo, Laurent Itti, and Jindong Chen. 3DCodeBench: Benchmarking agentic procedural 3D modeling via code, 2026. URL https://arxiv.org/abs/2606.01057.

Hao He, Yinghao Xu, Yuwei Guo, Gordon Wetzstein, Bo Dai, Hongsheng Li, and Ceyuan Yang. CameraCtrl: Enabling camera control for text-to-video generation, 2024. URL https://arxiv.org/abs/2404.02101.

Ziniu Hu, Ahmet Iscen, Aashi Jain, Thomas Kipf, Yisong Yue, David A. Ross, Cordelia Schmid, and Alireza Fathi. SceneCraft: An LLM agent for synthesizing 3D scene as blender code, 2024. URL https://arxiv.org/abs/2403.01248.

Ian Huang, Guandao Yang, and Leonidas Guibas. BlenderAlchemy: Editing 3D graphics with vision-language models. In *Computer Vision – ECCV 2024*, 2024a. doi: 10.1007/978-3-031-73024-5\_18. URL https://arxiv.org/abs/2404.17672.

Ziqi Huang, Yinan He, Jiashuo Yu, Fan Zhang, Chenyang Si, Yuming Jiang, Yuanhan Zhang, Tianxing Wu, Qingyang Jin, Nattapol Chanpaisit, Yaohui Wang, Xinyuan Chen, Limin Wang, Dahua Lin, Yu Qiao, and Ziwei Liu. VBench: Comprehensive benchmark suite for video generative models. In *Proceedings of the IEEE/CVF Conference on* *Computer Vision and Pattern Recognition*, pp. 21807–21818, 2024b. URL https://openaccess.thecvf.com/content/CVPR2024/html/Huang\_VBench\_Comprehensive\_Benchmark\_ Suite\_for\_Video\_Generative\_Models\_CVPR\_2024\_paper.html.

Kling Team. Kling-Omni technical report. *arXiv preprint arXiv:2512.16776*, 2025. URL

https://arxiv.org/abs/2512.16776.

Haodong Li, Tianfei Ren, Xiaoxiao Ma, Chunmei Qing, Zhen Fang, Sipeng He, Ziyu Guo, Haoyu Wu, Juanxi Tian, Yihang Zou, Ruichuan An, Dongzhi Jiang, Boxue Yang, Ji Xie, Xu Huang, Wenhao Yan, Jialv Zou, Zhengrong Yue, Yaxin Luo, Xiaotong Li, Yuzhu Wang, Junyan Ye, Jinjing Zhao, Zehui Chen, Lin Chen, Renye Yan, Feng Zhao, and

Pheng-Ann Heng. VideoCoCo: Code-as-CoT for Physically-Consistent Video Generation via an Agentic Dual-Engine System, 2026. URL https://arxiv.org/abs/2607.27380.

Xinjie Lin, Qingle Liu, Wenyi Li, John Lam, Xiaoqiu Wang, Deyao Hong, Mingju Gao, Zheng Jiang, Yizhe Chi, Youjie Zheng, Calvin Xiao, Kaisen Yang, and Huan-ang Gao. Frontier3DBench: Benchmarking coding agents for 3D creation across objects, scenes, and interactive open worlds, 2026. URL https://arxiv.org/abs/2611.09017.

Yolo Y. Tang, Daiki Shimada, Jiayue Meng, Jing Bi, Pinxin Liu, Yicheng Wang, Yunzhong Xiao, Zhangyun Tan, Zeliang Zhang, Chao Huang, Susan Liang, Qianxiang Shen, Luchuan Song, Ali Vosoughi, Mingqian Feng, Melika Filvantorkaman, and Chenliang Xu. BVB: Benchmarking agentic video understanding via programmatic reconstruction in blender, 2026. URL https://arxiv.org/abs/2609.15478.

Wan Team. Wan: Open and advanced large-scale video generative models. *arXiv preprint arXiv:2503.20314*, 2025. URL https://arxiv.org/abs/2503.20314.

Chaoyang Wang, Sicheng Gao, Junan Hu, Kunyang Li, Dongyang Chen, Yiyang Zhou, Huaxiu Yao, Yong Jae Lee, Radu Timofte, and Yuzhang Shang. Video-Coder: Reinforcing agentic coding for video generation, 2026a. URL https://arxiv.org/abs/2611.09894.

Jialei Wang, Zehan Wang, XiaoYang Wu, Ziang Zhang, Siyu Chen, Jiaer Huang, Yujia Zhang, Tianyu Pang, and Hengshuang Zhao. CineRecon: Benchmarking frontier models for agentic cinematic reconstruction, 2026b. URL https://arxiv.org/abs/2610.16577.

Zhouxia Wang, Ziyang Yuan, Xintao Wang, Yaowei Li, Tianshui Chen, Menghan Xia, Ping Luo, and Ying Shan. MotionCtrl: A unified and flexible motion controller for video generation. In *ACM SIGGRAPH 2024 Conference* *Papers*, pp. 1–11, 2024. doi: 10.1145/3641519.3657518. URL https://doi.org/10.1145/3641519.3657518.

Ziqiao Wang, Wangbo Zhao, Yuhao Zhou, Zekai Li, Zhiyuan Liang, Mingjia Shi, Xuanlei Zhao, Pengfei Zhou, Kaipeng Zhang, Zhangyang Wang, Kai Wang, and Yang You. REPA Works Until It Doesn’t: Early-Stopped, Holistic Alignment Supercharges Diffusion Training, 2025. URL https://arxiv.org/abs/2505.16792.

Zixuan Wang, Yixin Hu, Haolan Wang, Feng Chen, Yan Liu, Wen Li, and Yinjie Lei. Chain of Event-Centric Causal Thought for Physically Plausible Video Generation, 2026c. URL https://arxiv.org/abs/2603.09094.

Yue Yang, Fan-Yun Sun, Luca Weihs, Eli Vanderbilt, Alvaro Herrasti, Winson Han, Jiajun Wu, Nick Haber, Ranjay Krishna, Lingjie Liu, Chris Callison-Burch, Mark Yatskar, Aniruddha Kembhavi, and Christopher Clark. Holodeck: Language guided generation of 3D embodied AI environments. In *Proceedings of the IEEE/CVF* *Conference on Computer Vision and Pattern Recognition*, 2024. doi: 10.1109/CVPR52733.2024.01536. URL https://openaccess.thecvf.com/content/CVPR2024/html/Yang\_Holodeck\_Language\_Guided\_Generation\_ of\_3D\_Embodied\_AI\_Environments\_CVPR\_2024\_paper.html.

Jingfeng Yao, Bin Yang, and Xinggang Wang. Reconstruction vs. Generation: Taming Optimization Dilemma in Latent Diffusion Models, 2025. URL https://arxiv.org/abs/2501.01423.

Xiaokang Ye, Siddhant Hitesh Mantri, Zimeng Chen, Edward Zhang, Zhaoxu Zheng, Yuanheng Li, Yizhao Chen, Tianyang Huang, and Lianhui Qin. Code4Scene: Benchmarking coding agents for constructing and editing 3D scenes. Project repository, 2026. URL https://github.com/SimWorld-AI/Code4Scene. Official repository citation; accessed November 16, 2026.

Sihyun Yu, Sangkyung Kwak, Huiwon Jang, Jongheon Jeong, Jonathan Huang, Jinwoo Shin, and Saining Xie. Representation Alignment for Generation: Training Diffusion Transformers Is Easier Than You Think, 2024. URL

https://arxiv.org/abs/2410.06940.

Haoze Zhang, Tianyu Huang, Zichen Wan, Xiaowei Jin, Hongzhi Zhang, Hui Li, and Wangmeng Zuo. PhysChoreo: Physics-Controllable Video Generation with Part-Aware Semantic Grounding, 2025a. URL https://arxiv.org/abs/2511.20562.

Xiangdong Zhang, Jiaqi Liao, Shaofeng Zhang, Fanqing Meng, Xiangpeng Wan, Junchi Yan, and Yu Cheng. VideoREPA: Learning Physics for Video Generation through Relational Alignment with Foundation Models, 2025b. URL https://arxiv.org/abs/2505.23656.

## A Rubric Definitions and Coverage

**A.1** **Proxy Construction Rubrics**

## Shared Rubric Design

We organize evaluation into nineteen dimensions in three groups: static content

and spatial structure (B-S), actions, interactions, timing, and camera behavior (B-D), and physical laws and

dynamic response (B-P). These dimensions distinguish whether a scene contains the required structure,

realizes the specified sequence, and maintains plausible functional relationships (Table 7).

Given the L3 query and permitted reference inputs, GPT-6.1 Sol with xhigh reasoning effort uses this

framework to construct task-specific rubrics, each comprising related checkpoints (CPs). Each checkpoint

states a judgeable condition and its applicable time point or interval. The L2 and L1 checklists are derived

from L3 by adapting structural and motion requirements to the corresponding abstraction level while

preserving shared events, timing, and camera constraints.

## Checkpoint Grounding and Scoring

Checkpoint conditions follow the information supplied in each

subset. T2C conditions are grounded in the text, including its spatial constraints and action timeline. I2C

conditions combine visible reference states with the temporal roles and continuation specified in the query.

V2C conditions use the reference sequence for scene content and the query for the required abstraction.

Physical criteria address the support, contact, motion transfer, mechanical constraints, deformation, and

flow relevant to the task.

GPT-6.1 Sol with xhigh reasoning effort judges each checkpoint against the delivered proxy and permitted

task inputs, returning a binary result with evidence from the relevant time scope. A rubric passes when

all its constituent checkpoints pass; Table 6 reports the mean numbers of rubrics and checkpoints per

task, calculated within each input subset and level.

## Coverage of Evaluation Dimensions

Table 7 reports rubric and checkpoint counts for the nineteen eval-

uation dimensions, pooling levels within each input subset. For the coverage analysis, each checkpoint is

assigned a primary dimension for its main judged condition and, where relevant, secondary dimensions

for additional aspects it tests. For example, a timed handover can test event timing (B-D3), interaction

(B-D2), and contact and support (B-P2).

At the input-subset level, the rubric and checkpoint inventories cover all nineteen dimensions. The

coverage extends from entity identity, part structure, and spatial layout to action trajectories, state

persistence, camera staging, and functional physical behavior. Criteria for collisions, deformation, and

flow occur where those processes are part of the task, alongside the more frequent structural and motion

requirements.

**A.2** **Proxy-to-Video Rubric**

While upstream rubrics verify the 3D asset in isolation, the proxy-to-video rubric evaluates how a down-

stream generator balances reference conditioning against prompt fulfillment. For each task, a structured

specification first partitions the inputs into locked controls and open synthesis targets. Specifically, it

records the spatial and temporal constraints supplied by the rendered proxy alongside the semantic

actions, surface textures, and local geometry requested by the text prompt. Consider a task where a

coarse proxy block dictates a global route and the prompt calls for a realistic person walking along that

path. Under this specification, our rubric grounds trajectory fidelity in the proxy while judging limb

articulation and visual realism against the prompt.

To formalize this division of labor, we organize the rubric into eleven dimensions across three core

pillars (Table 8). First, *Proxy-Reference Fidelity* measures the preservation of spatial layout, camera motion,

shot structure, trajectories, and event timing (R1–R5), together with subject, state, and 3D structural

continuity (R6–R7). Second, *Instruction Following* (IF) evaluates whether the video fulfills the semantic

actions and functional outcomes specified in the generation prompt. Third, *Output Quality* assesses

Physical Plausibility, Visual and Temporal Quality, and Perceptual Realism (Q1–Q3). Together, these

pillars cleanly separate the structural controls inherited from the proxy from the visual and dynamic

qualities synthesized by the video model.

To ensure consistent grading across these eleven dimensions, the rubric decomposes high-level criteria

into 35 fine-grained subordinate checks. These checks pinpoint the exact spatial relations, interaction

phases, state transitions, and local visual artifacts relevant to each rating. Dimension-specific anchors

then translate these observed defects into a 1–5 score in 0.5 increments based on their structural severity

and temporal duration. Final ratings are assigned at the eleven-dimension level, while the 35 subordinate

checks provide the explicit diagnostic basis for evidence collection and score justification (Section 4.2).

Table 6: **Mean rubrics and checkpoints per task.** Entries give rubrics / checkpoints, averaged within each input

subset and level and rounded to two decimal places. Parentheses give task counts.

![Table 7](assets/previsworld-benchmarking-agentic-video-creation-through-multi-level-3d-previsual-f367fd2c/table-01.png)

Table 7: **Rubric and checkpoint counts by evaluation dimension.** Entries give rubrics / checkpoints, pooled over

L1–L3 within each subset. A rubric is counted once in a dimension if at least one constituent checkpoint has that

dimension as its primary label; checkpoint counts include primary and secondary labels. Items can appear in

![Table 8](assets/previsworld-benchmarking-agentic-video-creation-through-multi-level-3d-previsual-f367fd2c/table-02.png)

Table 8: **V2V evaluation dimensions.** R1–R5 compare encoded proxy controls; R6–R7 assess subject, state, and

structural continuity. The I1 metric assesses the frozen task; Q dimensions assess output quality. All use 1–5 ratings

with half points.

ID Dimension Principal evidence and criterion

R1 Spatial Layout Fidelity Required entities, spatial topology, relative positions and scale.

R2 Camera Motion Fidelity Camera movement, viewpoint progression, and subject framing.

R3 Shot Structure Fidelity Shot order, shot function, continuity, and authorized cut timing.

R4 Motion Trajectory Fidelity Root trajectories, direction, waypoints, and endpoints.

R5 Event Fidelity Encoded events, participant relations, causal order, and outcomes.

R6 Subject and State Persistent identity, object ownership, and established states. Consistency

R7 3D Consistency Persistent geometry and connectivity across informative views.

I1 Instruction Following Core subjects, actions, functional relations, and task outcomes.

Q1 Physical Plausibility Actual motion, contact, support, body coordination, and inertia.

Q2 Visual and Temporal Quality Image integrity, texture/contour and exposure stability, temporal progression.

Q3 Perceptual Realism Credible subjects, materials, lighting, and integration in the target style.

**A.3** **End-to-End Rubric**

Whereas the proxy-to-video rubric measures adherence to the intermediate 3D reference, the end-to-end

rubric evaluates the finished video directly against the original creative objective and source inputs.

Before candidate inspection begins, a task specification locks the required subjects, actions, spatial

relationships, and causal outcomes defined by the user’s initial request. Accordingly, the T2C, I2C,

and V2C construction routes map directly to T2V, I2V, and V2V evaluation endpoints named after their

original input modality. Benchmarking against this original target exposes the true utility of the complete

Table 9: **End-to-end rubric and task applicability.** V1–V7 assess task fulfillment and realized quality across all three

task types. Original-reference dimensions add source correspondence for I2V and V2V. All applicable dimensions

use integer 1–5 ratings.

ID Dimension What the rating measures T2V I2V V2V

*Task fulfillment and realized quality*

V1 Instruction Following Required subjects, actions, relationships, outcomes, and delivery Yes Yes Yes specifications.

V2 Temporal Consistency Persistence of identity, appearance, shape, and spatial relations. Yes Yes Yes

V3 Visual Quality Yes Yes Yes Credible subject appearance, body/object form, surfaces, and scene integration.

V4 Physical Plausibility Yes Yes Yes Support, bodily control, weight, interaction, and physical causality.

V5 Motion Naturalness Coordination, speed changes, initiation, and transitions of actual Yes Yes Yes movement.

V6 Expressiveness Attention, intention, interaction, performance rhythm, and visual Yes Yes Yes presentation.

V7 Aesthetic Quality Coherence of style, materials, lighting, color, and composition. Yes Yes Yes

*Original-reference fidelity: optional source-dependent module*

R1 Subject Fidelity – Opt. Opt. Required subjects and visible identity attributes inherited from the source.

R2 Spatial Layout Fidelity Source-relative positions, support, occlusion, and spatial – Opt. Opt. organization.

R3 Camera and Shot Fidelity Source framing and viewpoint; camera motion and shot structure – Opt. Opt. for video references.

R4 Event and Causal – – Opt. Source actions, contacts, state changes, event order, and outcomes. Fidelity

Source event timing, pacing, shot boundaries, and ending – – Opt.

R5 Temporal Alignment and Completeness completeness.

Opt. marks additional reference dimensions whose applicability is determined by the original task input. For

first-frame I2V tasks, R2–R3 apply at output *t* = 0, while R1 checks inherited identity throughout visible intervals.

V2V reference dimensions apply across the entire source clip. Note that these original-reference IDs (also denoted

S1–S5 in Section 5.3) evaluate correspondence to the source input, distinct from the proxy-reference dimensions

R1–R7 in Appendix A.2. Direct text-only (Native) baselines are evaluated on V1–V7 only.

pipeline. In particular, it penalizes failure modes where a generator faithfully renders an upstream proxy

that already omitted critical task requirements.

Across all three modality endpoints, seven shared dimensions evaluate task fulfillment and realized

video quality on an anchored 1–5 integer scale (Table 9). We group these dimensions into three diagnostic

areas. First, *Instruction Following* and *Temporal Consistency* verify whether required events occur and

whether subject identity, geometry, and spatial relations persist over time. Second, *Physical Plausibility*

and *Motion Naturalness* assess physical support, contact causality, and movement coordination. Third,

*Visual Quality*, *Expressiveness*, and *Aesthetic Quality* evaluate rendering fidelity, subject performance, and

cinematic presentation. Reporting these three areas separately clarifies whether a pipeline configuration

improves semantic task completion, motion credibility, or visual appeal.

For tasks originating from image or video inputs, the end-to-end rubric adds a dedicated module that

measures fidelity to the original source reference rather than the intermediate clay proxy. Both visual

modalities evaluate *Subject Fidelity*, *Spatial Layout Fidelity*, and *Camera and Shot Fidelity* to verify whether

source identity, composition, and cinematography survive the two-stage pipeline. Their temporal

scope, however, adapts to the source modality. For first-frame image tasks (I2V), layout and camera

correspondence apply at the initial output frame, while inherited subject identity is tracked across all

visible intervals. For video-sourced tasks (V2V), these criteria extend across the entire reference sequence

and are paired with *Event and Causal Fidelity* and *Temporal Alignment and Completeness*. Section 4.3 details

the blind observation and grading protocol used to score these dimensions.

## B Generation and Evaluation Implementation

**B.1** **Construction Runtime and Deliverables**

Proxy videos are rendered frame-by-frame by Blender 4.5.3 LTS in a Linux CPU container via Cycles,

equipped with 16 CPUs and 32 GB of memory. Rendering uses simple matte materials and basic lighting,

using stable auxiliary colors to distinguish the subject and related states. Resolution, duration, and frame

settings follow the query, with a standard frame rate of 24 fps. Harbor is responsible for run orchestration.

GPT-6 Astra and GPT-6.1 Sol use Codex 0.153.4, while the remaining six agents use Claude Code 2.1.263.

Models supporting ‘xhigh‘ use ‘xhigh‘, and other models use the highest available reasoning level. The

token limit per generation request is set to 128,000. Each run delivers a proxy video, editable ‘.blend‘

scenes, and construction code.

**Eval Preparation: Frame Extraction and Mosaicking.** After producing the proxy video, the evaluation

and scoring stage begins. T2C, I2C, and V2C share a proxy video scoring framework, evaluated by default

by GPT-6.1 Sol with ‘xhigh‘ reasoning intensity, with a maximum output per scoring request of 128,000

tokens. Scoring inputs include the full query, checkpoints (CP), rubric definitions, and multi-frame

mosaics of the delivered proxy video. Scoring requirements are expressed by CP definitions, while the

query is used to further explain objects, actions, and temporal roles, assisting subsequent frame extraction

and mosaicking, helping the model better understand the specific context of the CPs, and making scoring

more precise. The framework first detects video metadata, then extracts frames according to a predefined

plan: basic sampling selects the nearest source frame on a global time grid, dense sampling preserves all

native frames within a specified interval, and boundary moments select adjacent frames corresponding

to rounding down and rounding up. Sampling is clipped to the video range and deduplicated, without

frame padding or interpolation. The union of required frames for all request groups is extracted only

once and cached. Selected frames retain their original resolution and are arranged into a complete

mosaic of up to 4 × 4 cells based on consecutive time intervals; overlapping intervals are merged, and

disconnected intervals are paginated separately. Each cell is labeled with the source frame number *n* and

time *t* = *n*/ *f*src, and its mapping to local image numbers within the request is preserved. All mosaic

pages for each group are sent for review along with the query and that group’s CP definitions. Predefined

context frames help identify objects and context, but cannot replace evidence within the time period

specified by CP, nor can they infer unprovided continuous actions from disconnected intervals.

**B.2** **Reporting Conventions**

R1–R7: Spatial Layout Fidelity, Camera Motion Fidelity, Shot Structure Fidelity, Motion Trajectory Fidelity,

Event Fidelity, Subject and State Consistency, and 3D Consistency. IF: Instruction Following (rubric ID L1,

distinct from proxy level). Q1: Physical Plausibility; Q2: Visual and Temporal Quality; Q3: Perceptual

Realism. Scores and bars share the original 1–5 scale. *R* averages R1–R7 means, and *Q* averages Q1–Q3

means. LightX2V H3 uses four steps. Backends use their respective submitted proxies and prompts.

**B.2.1** **End-to-End Aggregation**

All scores are 1–5; higher is better. V1: Instruction Following; V2: Temporal Consistency; V3: Visual

Quality; V4: Physical Plausibility; V5: Motion Naturalness; V6: Expressiveness; V7: Aesthetic Quality.

Native is text-only. Bold denotes the highest point estimate within a backend, not statistical significance.

The matched-task and agent aggregation protocol is specified in Section 4.3.

## C Additional Construction Analyses

**C.1** **Localized Failure Cases**

Figure 14 presents nine checkpoint-level contrasts across L2 and L3. *Geometry*

**Localized failure modes.**

*and spatial layout* are violated when a toy straddles the upper cords instead of hanging below them

(a). *Action and articulation* errors include an omitted arm-spread pose (b), reversed lifting roles (c), and

an implausibly bent knee chain during a high kick (g). *Contact and physical response* errors appear as

insufficient dough deformation (d), fingers penetrating a solid board (h), and a liquid surface tilting

with its container (i). The remaining examples expose *timing* and *camera* failures: delayed completion

of a required state (e) and a missing camera push-in (f). Panels (c, d, f) are L2 outputs, showing that

these violations already arise before the finest geometry is requested. Together, the examples motivate

checking local structure, interaction roles, contact, event timing, and camera behavior within otherwise

recognizable scenes. The matched passing outputs and failure annotations refer only to the selected

checkpoints; these illustrative cases do not estimate failure frequencies or model rankings.

## D Alignment with Human Preferences

We conclude with human preference studies of proxy construction and proxy-to-video generation.

Both studies examine whether automated scores recover human rankings of competing systems and

distinguish outputs for the same task. Reviewers compare anonymized pairs, while the corresponding

evaluation scores provide independent predictions of their preferences.

**D.1** **Proxy Construction**

We sampled 106 of 205 eligible L3 tasks with complete references and outputs from all eight agents. We

selected half the tasks in each modality and content group, rounding up within each group (53 T2C, 27

## (a) Layout

## (b) Motion & pose

V2C · L3 · 15.00 s

CP38 · The toy hangs below the upper cords.

V2C · L3 · 13.90 s

CP33 · The lead returns with arms spread.

**Gemini 4 Argon**

**Reference** **GPT-6.1 Sol**

**Reference** **Opus 5.5** **Qwen 3.8 Max**

*The toy straddles the upper cords.*

*Hands stay low; the arms do not spread.*

## (d) Deformation

## (e) Timing

T2C · L2 · 5.88 s

CP21 · The soft dough edge bends and hangs.

V2C · L3 · 1.10 s

CP14 · The shrimp mound is complete by 1 s.

**Text input** **Opus 5.5** **GLM 5.3 Flash**

**Reference** **GPT-6 Astra** **Kimi K3.1 Pro**

*Turn soft dough*

*with its edge*

*hanging.*

*A flat disc replaces the hanging sheet.*

*Two shrimp are still airborne.*

## (g) Articulation

## (h) Interpenetration

T2C · L3 · 12.29 s

CP46 · High kicks preserve a valid knee chain.

T2C · L3 · 5.58 s

CP20 · No fingers pierce solid board faces.

## (c) Interaction

I2C · L2 · 17.90 s

CP020 · The man lifts the woman into inversion.

**Source** **GPT-6.1 Sol** **GLM 5.3 Flash**

*The man is inverted instead of the woman.*

## (f) Camera

V2C · L2 · 39.80 s

CP49 · The camera moves in on the rear seats.

**Reference** **GPT-6 Astra** **DeepSeek Flash**

*The rear view stays too wide.*

## (i) Gravity

I2C · L3 · 2.00 s

CP036 · Liquid stays level as the bottle tilts.

![Figure 14](assets/previsworld-benchmarking-agentic-video-creation-through-multi-level-3d-previsual-f367fd2c/figure-14.png)

Figure 14: **Localized checkpoint failures across L2 and L3.** Panels (c, d, f) show L2 examples; the other six show L3

examples. Each panel includes input or source context, an output that passes the selected checkpoint (green), and

one that fails it (red). The upper text abbreviates the requirement; italic text identifies the violation. Verdicts apply

to the selected checkpoint. T2C text cards summarize the requests. The I2C source-video frames in (c, i) provide

explanatory context; agents receive only the prescribed input images and text. Timestamps refer to the displayed

proxy frames, and red boxes localize details in (g, h).

I2C, and 26 V2C tasks). Seven reviewers assessed disjoint task sets. Each task supplied five anonymized

pairs covering all eight agents, with randomized A/B order and one judgment per pair. Reviewers

assessed geometry, motion, and camera behavior using the task inputs, with source clips shown for

context in T2C and I2C. Excluding four *cannot judge* responses left 526 comparisons, including 51 human

ties.

We use rubric (*R*) and checkpoint (*C*) pass rates for each output, following the original scoring rules for

each modality. For a given pair and score, we predict a win for the output with the higher pass rate and a

tie when the two rates are equal. Using the same set of pairs, we fit separate Bradley–Terry (BT) models

to human judgments, *R* predictions, and *C* predictions. In each fit, we count a tie as half a win for each

agent and add one pseudo-tie per unordered pair of agents. We also rank agents separately by their mean

*R* and *C* scores across tasks, giving each task equal weight.

Table 10: **Human alignment of L3 proxy scores at model and comparison levels.** Rank correlations compare the

human BT ordering with orderings from score-derived BT fits and equal-weight task means.

Model rank correlation (↑)

Score BT Task mean All Decisive Score

Pairwise alignment

\< 10 pp

(% ↑) (% ↑) (% ↑)

Score ties *ρ* *τb* *ρ* *τb*

*R* (rubric) 1.000 1.000 0.976 0.929 67.49 36.57 81.21

*C* (checkpoint) 1.000 1.000 0.976 0.929 73.19 59.70 82.15

All reports exact A/B/tie agreement on the 526 valid pairs. Both scores use the same 134 close-score pairs, with

|100(*RA* −*RB*)| \< 10 percentage points. Decisive reports agreement when both choices are non-ties (*n* = 431 for *R*,

*n* = 465 for *C*). Score ties counts exact ties in the score predictions.

Both *R* and *C* recover the exact human BT ordering of the eight agents on the sampled L3 tasks (Table 10).

Ranking agents by equal-weight task means also agrees closely with the human ordering (*ρ* = 0.976,

*τb* = 0.929). Exact agreement is 5.70 percentage points higher for *C* overall (95% CI \[2.84, 8.73\]) and

23.13 points higher on the shared close-score subset (95% CI \[13.11, 32.85\]). In each input modality, *C* has

higher observed agreement on both sets. On the other 392 pairs, the difference is −0.26 points (95% CI

\[−1.79, 1.26\]). We compute the paired intervals from 10,000 source-task bootstrap resamples stratified

by input modality, retaining all valid comparisons within each resampled task. The intervals capture

variation across tasks for the observed outputs and reviewers.

Exact A/B/tie agreement counts a tie on only one side as a disagreement. When the reviewer and the

score both choose a side, agreement is about 82% for either score, with a separate subset for each. All 49

rubric ties fall in the close-score subset, along with 10 of the 13 checkpoint ties. Among the 44 rubric ties

for which reviewers chose a side, *C* agreed with the reviewer in 27 cases (61.36%).

Reporting both scores captures two aspects of proxy construction. The rubric score measures whether

complete groups of requirements are satisfied. The checkpoint score captures partial fulfillment within

those groups, which helps distinguish closely matched outputs.

**D.2** **Proxy-to-Video Generation**

We examine whether the agentic harness preserves human preferences when ranking video generators.

The study covers 60 source tasks (30 text-, 18 image-, and 12 video-sourced), with 20 tasks at each of

L1–L3 and proxies from three Code Agents. Three outputs per task form two comparisons, yielding 180

videos and 120 pairs across five generators, with 12 pairs for each generator combination. Three reviewers

each assess a disjoint set of 40 pairs, with generator identities hidden and A/B positions randomized.

Each pair shares the same proxy, Code Agent, and level.

Reviewers compare proxy fidelity, instruction following, and output quality. The corresponding harness

scores are the mean of R1–R7, IF, and the mean of Q1–Q3. The higher aspect score predicts the preferred

video, while equal scores predict a tie. Following the 2C protocol, we fit Bradley–Terry models to human

choices and harness-derived preferences, splitting ties equally and adding one pseudo-tie per model

pair. Spearman’s *ρ* and Kendall’s *τb* measure alignment of the five-generator rankings. We also report

exact A/B/tie agreement and directional agreement when both human and harness express a non-tie

preference. All 120 pairs are valid for proxy fidelity and output quality; one *cannot judge* response leaves

119 instruction-following comparisons.

Table 11: **Human alignment of the V2V harness at model and comparison levels.** Rank correlations compare human

and harness-derived Bradley–Terry orderings of the five generators.

Model rank correlation (↑) Pairwise alignment

Aspect Pairs All (%) Decisive (%) Score ties *ρ* *τb*

Proxy fidelity 1.000 1.000 58.33 69.79 (96)

Instruction following 1.000 1.000 45.38 80.95 (42)

Output quality 1.000 1.000 63.33 75.28 (89)

All is exact A/B/tie agreement over valid comparisons. Decisive measures directional agreement when both the

human and harness express a non-tie preference; its subset size is in parentheses. Score ties counts harness predictions

of a tie.

Across the five generators, the harness reproduces the human ordering for proxy fidelity, instruction

following, and output quality (*ρ* = *τb* = 1.000 for all three aspects; Table 11). Directional agreement

on comparisons where both human and harness express a non-tie preference reaches 69.79%, 80.95%,

and 75.28% for proxy fidelity, instruction following, and output quality, respectively. These consistent

model orderings support using the harness’s aspect-specific scores for system-level comparisons of video

generators.

Together, the two studies support system-level comparisons across the creation pipeline. Construction

scores recover the human ordering of Code Agents, while the V2V harness captures generator preferences

in proxy fidelity, instruction following, and output quality. These complementary evaluations connect

the benchmark’s multi-dimensional scores to human judgments of both the intermediate scene and the

generated video.

![Table 12](assets/previsworld-benchmarking-agentic-video-creation-through-multi-level-3d-previsual-f367fd2c/table-03.png)

Table 12: **Original-reference fidelity for I2V and V2V.** The optional reference module in Section 4.3 is expanded by

dimension, backend, and proxy level.

I2V: original image reference V2V: original video reference

Video backend Level S1 S2 S3 Mean S1 S2 S3 S4 S5 Mean

Seedance 2.5 L1 2.77 2.93 3.41

3.04 2.42 2.66 2.69 2.36 2.60

2.54

L2 2.81 3.33 3.66

3.27 2.55 2.96 2.93 2.79 2.93

2.83

L3 3.07 3.39 3.68

MiniMax H3 L1 2.54 2.66 2.97

3.38 2.61 2.99 2.89 2.76 2.95

2.84

2.72 2.32 2.34 2.05 2.15 2.15

2.20

L2 2.63 3.10 3.20

2.98 2.31 2.72 2.18 2.35 2.30

2.37

L3 2.83 3.25 3.23

Wan 3.0 L1 2.81 3.08 3.49

3.11 2.46 2.75 2.29 2.42 2.30

2.44

3.13 2.42 2.47 2.31 2.13 2.34

2.34

L2 2.88 3.42 3.86

3.39 2.47 2.78 2.42 2.33 2.68

2.54

L3 3.13 3.53 3.90

Kling 4.0 L1 2.54 2.53 2.99

3.52 2.43 2.82 2.59 2.52 2.78

2.63

2.68 2.23 2.35 2.26 2.14 2.24

2.24

L2 2.70 3.01 3.34

3.02 2.46 2.73 2.69 2.57 2.83

2.66

L3 2.92 3.21 3.48

3.20 2.58 2.88 2.80 2.58 2.71

2.71

S1: Subject Fidelity; S2: Spatial Layout Fidelity; S3: Camera and Shot Fidelity; S4: Event and Causal Fidelity; S5:

Temporal Alignment and Completeness. I2V uses S1–S3; S4–S5 are inapplicable. Reference means are separate from

V1–V7. I2V and V2V means cover different criteria and are not pooled. Native has no reference scores in the available

evaluation.

Table 13: **End-to-end outcomes by source modality.** Seven-dimension means use the corresponding task subsets of

Table 5. The final column reports the paired L1–Native difference and its 95% task-bootstrap interval.

L1 −Native \[95% CI\]

Task Video backend Native L1 L2 L3

T2V Seedance 2.5

3.26

2.98

MiniMax H3

3.06

2.50

Wan 3.0

3.44

2.49

Kling 4.0

3.21

2.72

I2V Seedance 2.5

4.08

3.86

MiniMax H3

3.28

3.38

Wan 3.0

3.81

3.47

Kling 4.0

3.71

3.76

V2V Seedance 2.5

4.09

3.51

MiniMax H3

3.53

3.28

Wan 3.0

4.18

3.25

Kling 4.0

3.91

3.33

−0.28 \[-0.62, +0.05\]

2.34

2.66

−0.56 \[-0.77, -0.35\]

2.06

2.33

−0.94 \[-1.23, -0.64\]

2.12

2.41

−0.49 \[-0.76, -0.23\]

2.38

2.78

−0.22 \[-0.46, +0.00\]

3.41

3.60

+0.10 \[-0.09, +0.32\]

2.97

3.23

−0.34 \[-0.57, -0.08\]

3.34

3.45

+0.06 \[-0.21, +0.36\]

3.63

3.68

−0.58 \[-0.87, -0.29\]

3.24

3.44

−0.25 \[-0.50, -0.03\]

2.79

2.91

−0.93 \[-1.16, -0.72\]

2.95

2.97

−0.58 \[-0.83, -0.32\]

3.13

3.23

T2V/I2V/V2V identify the original task input. Native uses text only in all three subsets; these rows compare the

available pipelines, not equal original-reference access. The source-reference dimensions for I2V/V2V are reported

separately in Table 12.

## F Author Contributions

The following statements describe the individual contributions of the six core contributors.

**F.1** **Chenxing Jiang**

**Engineering Contributions.** Developed the queries, scoring rubrics, and checkpoint-based judging

workflow for the Text-to-Clay (T2C) benchmark. Designed the L2 (Structured) and L3 (Detailed) specifi-

cations for 3D proxies.

**Intellectual Contributions.** Co-developed the core ideas behind query scenario selection and rubric

construction with Zhaohai Li. Refined the T2C evaluation methodology by translating query requirements

into rubric criteria and clarifying how the judge should apply them. Iterated on the levels of detail to

define which aspects of the same creative task each level should preserve or simplify.

**Writing Contributions.** Wrote the Related Work section, the Benchmark Construction section, and the

3D proxy generation portion of Experiments and Analysis. Revised the manuscript’s coverage of 3D

previsualization across sections.

**F.2** **Zihao Yang**

**Engineering Contributions.** Designed the query composition scheme, organizing creative task require-

ments and proxy-construction instructions into a consistent format for benchmark construction. Designed

the evaluation rubrics and benchmark frameworks for both proxy-to-video (V2V) generation and end-

to-end (E2E) creative task realization. Designed the L1 (Blockout) and L2 (Structured) specifications

for 3D proxies. Developed the skills for source-to-clay (2C) query rewriting and construction, as well

as the skills and prompt-engineering workflows for transforming proxy references into realistic videos.

Carried out all proxy-to-video generation for the benchmark, applying the generation workflows across

the evaluated tasks and proxy levels.

**Intellectual Contributions.** Refined the V2V and E2E evaluation methodologies, clarifying how to

assess reference-conditioned generation and the realization of the original creative task. Iterated on

the L1–L3 levels of detail and used these iterations to inform evaluation across the overall framework,

including the relationship between proxy detail, reference control, realism, and final task fulfillment.

Refined the approaches to 2C query construction and V2V realistic video generation across different tasks

and domains, specifying which task requirements should be retained in the proxy and how the proxy

should guide downstream generation.

**Writing Contributions.** Led manuscript writing and the refinement of the full text. Wrote the Abstract,

Introduction, Section 3.4 (Rubric Construction), Section 4.2 (Proxy-to-Video: Evaluating Reference-

Conditioned Generation), Section 4.3 (End-to-End: Evaluating the Realized Creative Task), Section 5.2

(Balancing Reference Control and Realism), and Section 5.3 (Does Previsualization Improve the Final

Video?). Wrote the discussion of Limitations and Paradigm Bottlenecks in Section 6 (Conclusion).

Revised the manuscript throughout to improve clarity, terminology consistency, and the coherence of the

benchmark, evaluation, and analysis narratives.

**Open-Source and Project Presentation Contributions.** Designed the visual style of the project website

and organized its content for release. Refined the presentation and content of the GitHub README to

communicate the project and its resources. Contributed to creating the teaser figure and preparing the

manuscript layout, aligning the presentation of the paper, website, and repository.

**F.3** **Zhaohai Li**

**Engineering Contributions.** Led the organization and coordination of 3D previsualization generation

and evaluation. Authored 20 assembly-focused T2C queries and designed their corresponding evaluation

rubrics.

**Intellectual Contributions.** Co-developed the core ideas behind query scenario selection and rubric

construction with Chenxing Jiang.

**Writing Contributions.** Revised the Introduction and Contributions sections. Produced Figure 1

(Overview), Figure 7 (Qualitative comparison of eight agents across L1–L3), and Figure 14 (Localized

checkpoint failures across L2 and L3).

**Open-Source and Project Presentation Contributions.** Developed the overall structure of the project

website and curated its showcase cases. Is responsible for the subsequent release and ongoing mainte-

nance of the open-source code repository.

**F.4** **Xinyu Fang**

**Engineering Contributions.** Co-developed the queries and scoring rubrics for the Text-to-Clay (T2C)

benchmark. Architected, built, and maintained the unified rollout pipelines spanning Text-to-Clay (T2C),

Image-to-Clay (I2C), and Video-to-Clay (V2C) tasks. Led the end-to-end execution of the full T2C rollout

and evaluation workflows, ensuring pipeline stability and reproducibility across evaluated models.

**Intellectual Contributions.** Contributed to the iterative refinement of the T2C evaluation methodology,

focusing on improving rubric clarity, consistency, and alignment with the task requirements. Helped

formalize the unified evaluation workflow across different input modalities.

**Writing Contributions.** Wrote Section 4.1, assisted in structuring and organizing Section 4, and designed

and prepared Figure 3 to illustrate the experimental setup and results.

**Open-Source and Project Presentation Contributions.** Led the organization, documentation, and

maintenance of the project’s open-source repository, consolidating the benchmark datasets, rollout scripts,

and evaluation codebases for public release.

**F.5** **Shifeng Liu**

**Engineering Contributions.** Was responsible for the full-scale V2V and E2E evaluations, including

building the evaluation pipelines, running the evaluations, and iteratively improving the evaluation

systems. Refined and calibrated the evaluation rubrics and optimized the evaluation workflows.

**Intellectual Contributions.** Designed and implemented the V2V agentic evaluation harness, intro-

ducing targeted evidence gathering from specific temporal segments and spatial regions to improve

the reliability of LLM judges and their agreement with human judgments. Designed the dual-model

evaluation system for E2E assessment.

**Writing Contributions.** Contributed to the drafts of Sections 4.2 (Proxy-to-Video: Evaluating Reference-

Conditioned Generation), 4.3 (End-to-End: Evaluating the Realized Creative Task), 5.2 (Balancing Refer-

ence Control and Realism), and 5.3 (Does Previsualization Improve the Final Video?). Organized and

analyzed the V2V/E2E evaluation results and prepared the corresponding figures and tables: Figures 8–12

and Tables 4–5.

**Open-Source and Project Presentation Contributions.** Was responsible for refining and iteratively im-

proving the project website, including page layout, visual style, narrative structure, and interactive video

comparisons. Contributed to refining the GitHub README and creating the teaser figure. Organized the

V2V/E2E evaluation code and data for inclusion in the project repository.

**F.6** **Songtao Jiang**

**Engineering Contributions.** Contributed to the construction of all V2C benchmarks, including query

construction and benchmark evaluation.

**Intellectual Contributions.** Contributed to discussions on benchmark design and the analysis and

interpretation of V2C evaluation results.

**Writing Contributions.** Contributed to writing the V2C section of the manuscript, preparing figures,

and analyzing experimental results.
