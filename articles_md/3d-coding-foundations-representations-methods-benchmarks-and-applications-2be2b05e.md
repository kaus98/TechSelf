---
title: "3D Coding: Foundations, Representations, Methods, Benchmarks, and Applications"
source: "Hugging Face Daily & Monthly Papers"
source_id: "huggingface-papers"
category: "paper"
url: "https://arxiv.org/pdf/2612.17181"
author: ""
published: "2026"
fetched_at: "2026-12-17T10:01:28+00:00"
tags: []
---

# 3D Coding: Foundations, Representations, Methods, Benchmarks, and Applications

_Original: https://arxiv.org/pdf/2612.17181_

**Junwei He**1*,∗,†*, **Hongbo Ma**2*,*3*,∗*, **Qinfeng Xiao**4*,∗*, **Jiakui Hu**5*,∗*, **Heyuan Li**6*,∗*, **Xiangchen Yin**7*,∗*, **Meng Luo**8, **Runyi Yang**9, **Liaoyuan Fan**10, **Yapeng Mi**7, **Song Wang**11, **Yanjun Zhao**3, **Yuanhao Su**12, **Xiao Cui**7, **Jie Huang**5*,*13, **Zhe Cao**14, **Dubing Chen**15, **Sibo Wang**16, **Shuangkang Fang**17, **Guanting Dong**18, **Guanyu Jiang**10, **Rui Huang**12

**Yiwu Zhong**5*,‡*, **Yanye Lu**5*,‡*, **Xiaoguang Han**6*,‡*, **Chenfanfu Jiang**19*,‡*, **Hao Zhang**20*,‡*, **Peter Wonka**21*,‡*, **Yizhou Yu**12*,‡*, **Houqiang Li**7*,‡*, **Ping Luo**12*,‡*, **Marc Pollefeys**22*,‡*, **Luc Van Gool**9*,‡*

1**Halley-Lab** 2**THU** 3**UIUC** 4**PolyU** 5**PKU** 6**CUHK-SZ** 7**USTC** 8**NUS** 9**INSAIT** 10**HKUST** 11**ZJU** 12**HKU** 13**OpenEnvision** 14**NJU** 15**UM** 16**ICT, CAS** 17**EITECH** 18**RUC** 19**UCLA** 20**SFU** 21**KAUST** 22**ETH Zurich**

*∗*Core contributors. *†*Project lead & corresponding author. *‡*Senior advisors.

## Abstract

Modern 3D generative models produce realistic meshes, radiance fields, and Gaussian splats, yet many such outputs do not directly expose construction history or parameter dependencies for editing, simulation, and manufacturing. *3D coding* instead represents spatial and dynamic content as executable programs that host software turns into geometry, appearance, and behavior. The field is growing quickly yet remains scattered across communities, with no shared formulation or evaluation standard. This paper places 3D coding under a unified formulation and taxonomy covering sketches, parametric CAD, procedural geometry, shaders, articulated physics, interactive scenes, animation scripts, and world-state transitions. For generation, reconstruction, editing, and library learning, we relate code pretraining, supervised fine-tuning, execution-guided reinforcement learning, and differentiable or symbolic search to multi-turn coding agents and Code World Models. We catalog 50 curated corpora and datasets and 71 benchmarks, identify four confounders that make reported scores hard to compare (execution filtering, extra target cues, shared procedural generated programs keep their design intent after edits. Finally, we analyze applications in engineering, BIM, robotics and autonomous driving, Web 3D and games, and visual media, and discuss open problems in frontier models, fast and deliberative inference, data scaling, evaluation, and links to native 3D generation, video world models, and embodied AI.

templates, and geometric normalization), and propose a counterfactual protocol that tests whether

**Correspondence:** halleylab.ai@gmail.com

**Project Page:** halley-lab.github.io/3d-coding

## Executable Representation

## Code Synthesis

## FreeCAD

## OpenSCAD

## Blender

## GLSL

**Ø 8 mm** **Ø 14 mm**

## CadQuery

- d = 8 + d = 14 top.hole(d)

## Three.js

## Godot

## URDF

## MuJoCo

## Contents

## 1 Introduction

1.1 Motivation: Coding as a Unified 3D Modeling Representation . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 1.2 Problem Formulation, Unified Notation, and Scope . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 1.3 Four Eras and the Current Inflection . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 1.4 Related Surveys and Contributions . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 1.5 Paper Organization . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 2.1 Sketch and Vector Programs . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 2.2 Solid Construction and Feature Programs . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 2.3 Procedural Geometry and Assembly Programs . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 2.4 Appearance and Material Programs . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 2.5 Articulation and Physics Programs . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 2.6 Scene Composition and Interaction Programs . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 2.7 Animation and Camera Programs . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 2.8 World State and Transition Programs . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 3.1 Text-to-Code Generation. . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 3.2 Image-to-Code Generation . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 3.3 3D Shape-to-Code Generation . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 3.4 Video-to-Code and Real2Sim Reconstruction . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 3.5 Interactive Code Editing and Co-Creation . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 3.6 Program Refactoring and Library Learning . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 4.1 Code Pretraining and Multimodal Encoding . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 4.2 Supervised Fine-Tuning and Distillation . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 4.3 Reinforcement Learning and Post-Training Optimization . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 4.4 Differentiable Optimization and Symbolic Search . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 5.1 Spatial Planning and Task Decomposition . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 5.2 Tool Use, MCP, and Execution Feedback . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 5.3 Retrieval, Memory, and Skill Libraries . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 5.4 Multi-Agent Collaborative Workflows . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 5.5 Code World Models and Persistent Simulation . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 6.1 CAD and Engineering Design . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 6.2 Object-Level Procedural Assets and Materials . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 6.3 Articulation and Physical Mechanisms . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 6.4 Scene-Level Layout and Environment Authoring . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 6.5 Games and Interactive 3D Worlds . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 6.6 4D Dynamics, Generative Rendering, and Code World Models . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

## 2 Executable Representations

## 3 Generation, Reconstruction, and Editing

## 4 Learning and Optimization

## 5 Coding Agents and World Models

## 6 Benchmarks and Datasets

## 7 Evaluation and Verification

7.1 Verification Channels and Coverage . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 7.2 Confounders in Score Comparison . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 7.3 Counterfactual Editability Protocol . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 8.1 Mechanical CAD, CAE, and Digital Fabrication . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 8.2 Architecture, BIM, and Urban Digital Twins . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 8.3 Sim-to-Real for Robotics and Autonomous Driving . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 8.4 Web 3D and Interactive Games . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 8.5 Code-to-Video, Cinematography, and Scientific Visualization . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 9.1 Frontier Models for 3D Coding . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 9.2 System 1 and System 2 in 3D Coding . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 9.3 Data Scaling and Pipelines for 3D Coding . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 9.4 Evaluation beyond Static Scores . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 9.5 3D Coding and Native 3D Generative Models . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 9.6 3D Coding for Video Generation and World Models . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 9.7 Programmable Worlds for Embodied AI . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . **References**

## 8 Applications

## 9 Open Challenges and Future Directions

## 10 Conclusion Limitations LLM Usage Statement

## 1 Introduction

*“Solving a problem simply means representing it so as to make the solution transparent.”*

Herbert A. Simon, *The Sciences of the Artificial* (1969)

### 1.1 Motivation: Coding as a Unified 3D Modeling Representation

Recent advances in 3D generative and reconstruction models have enabled rapid text- or imageconditioned synthesis of triangle meshes, neural radiance fields (NeRFs), and 3D Gaussian splats (3DGS) with near-photorealistic resting renders \[1–5\]. Yet two 3D assets can look virtually indistinguishable in a resting view while behaving completely differently the moment they enter engineering design, look-development, or physical simulation: stretching a static mesh flange along one axis shears circular bolt holes into ellipses; relighting a baked UV texture conflates cast shadows with surface albedo \[6, 7\]; and swinging a cabinet door tears fused vertices apart because no parent-local hinge axis or clearance envelope was ever represented. As soon as an engineer modifies a tolerance, a technical artist tweaks a shader node, or a robot actuates a joint, visually convincing static surfaces hit an immediate structural wall.

This wall stems from a representational mismatch. Computer graphics, mechanical engineering, and physical simulation have long separated how a 3D world is constructed and constrained from how it is rasterized into pixels. Construction and constraints typically rely on parametric feature trees, procedural grammars, material directed acyclic graphs (DAGs), kinematic joint chains, and engine scene graphs. Yet many 3D generators produce visually convincing geometry or appearance without exposing the construction rules and dependencies needed for controlled editing, tolerance preservation, and physical interaction.

At the same time, rapid progress in frontier code foundation models and agent harnesses is reshaping how spatial and physical systems are authored. Here, an agent harness denotes an executable runtime wrapper that exposes domain tools through standardized interfaces such as the Model Context Protocol (MCP), collects compiler tracebacks, geometric measurements, and multi-view renders, maintains persistent session state, and orchestrates closed-loop verification under compute budgets \[8–11\]. Just as video generation is evolving from black-box pixel synthesis toward generative renderers driven by upstream structured specifications \[12\], 3D content creation is moving upstream: delegating geometry, materials, articulation, and interaction rules to executable programs authored, verified, and refined by coding agents inside reproducible host engines.

This paper focuses on that upstream executable 3D, CAD, DCC, physics, and engine code stack (Figure 1). Rather than treating mechanical CAD macros, Blender procedural graphs, shader code, robot articulation specs, Web 3D scene scripts, and animation programs as isolated engineering formats, we examine them under a single unifying lens: coding is emerging as a unified 3D modeling and interactive world representation. This stack spans CAD scripting APIs and languages (CadQuery and FeatureScript), procedural authoring interfaces in Blender (bpy and Geometry Nodes), shader languages and material description formats (`GLSL` and MaterialX), formats for describing articulated and physical systems (`URDF` and `MJCF`), physics simulators such as Genesis, and interactive graphics libraries and game engines (Three.js and Godot). This unified representation brings together editability, reproducible execution under controlled seeds and runtime states, and multi-channel verification. At the same time, it gives rapidly advancing coding agents a native interface they can read, debug, and patch.

## Tasks a

## Learning & Agents b

## Executable Representations c

**§3**

**§4–§5**

**Code & family** **Compiled 3D** **Host & key works**

**§3.1 Text-to-Code**

**§4.1 Foundation MLLMs**

**§2.2 Solid CAD**

πφ**​(**P|x) ↦P(S, θ)

"Bearing, L=64mm,

Workplane().box(L,W,H)

4xM8, Ø14 bore"

.cboreHole(8, 14, 4)

**§4.2 SFT & Distill.** **1-pass**

**Text2CAD**· **Code2Video**

**Prompt → CAD & 4D**

**§2.3 Procedural DCC**

**Input** x **Policy** πφ​ **Prog.** P\*

GeoNodes('Vault')

## CAD-Llama· MeshCoder· StarVector

**§3.2–4 Recon. & Sim**

.instance(grid(4,2))

**2D CAD**

**§4.3 RL & Alignment** **RLVR**

**§2.4 Shaders & PBR**

**3D scans**

## Rollouts

**Host** E Rexec**​+**R3D​

**Video 4D**

n = fractal3d(5.2)

## CAD-Coder· cadrille· PartPO· MesaTask

bsdf(vein(n), .2\*n)

**CAD-Recode**· **Point2CAD**

**§4.4 Search & Fit** **Inner fit**

**Ortho2CAD**· **Real2Code**

**§2.5 Articulation**

**Cand. {**Pk**​}** **Grad/MCTS** ∇θ​Lfit​

\<joint type='hinge'

**§3.5–6 Edits & Libs**

range='0 90'/\>

## Szalinski· PyTorchGeoNodes · CADFit

P1**​(**S′,θ′)

Δx

P0**​(**S,θ)

**§5 Agents & CWM** **Multi-turn**

**§2.6–8 Scenes & 4D**

## Agent/CWM Live Host

## Trace+VLM

rm = Room(4.8, 3.6)

**3DCodeEdit**· **Treellis**

rm.place(desk, d\>=.5)

## ShapeCoder

## VIGA· CADSmith· CodeWM· MCP-Blender

## Rewards & traces

## Applications d

**§2 · Table 3**

**§8**

**Eng. & Fab.**

## OCCT · CadQuery · Libfive

## CAD/CAE · G-code

**DeepCAD**· **Text2CAD**

## CAD-Recode· CADSmith

## Foam-Agent· OpenVCAD

## Blender bpy · GeoNodes

## Robotics

## Infinigen· MeshCoder

**Sim2Real · Scenic**

## BrickGPT· BlenderFORGE

## DrEureka· ChatScene

## GLSL · MaterialX · Cycles

## MATch· MatFormer

**Media & 4D**

## VLMaterial· ShadAR

## Three.js · Games

## URDF · MJCF · Genesis

**Code2Video**· **GameDevBench**

## URDFormer· SplatSim

## PhysTalk· PartPO

## BIM & Twins

## Three.js · Godot · Scenic

## IFC · urban code

## ChatScene· Voyager

## CityCraft· ArcPro

## WorldClaw· WorldBench

## Execute & verify

**Benchmarks, Multi-Channel Oracles & Counterfactual Verification** e **§6–§7 · 71 suites · 50 corpora**

## 1 Host execution

## 2 Multi-channel oracles

## Compiler & AST

**Watertight &** βk​

E(P(S, θ**)) = (**G, M, Σ)

## VLM render VQA

## Contact & FEA

**CAD · DCC · Web · Sim · Video**

## 3 Benchmark audit controls

## 4 Counterfactual intent audit

**Edit(**P, ΔI) ↦ (G′, M′, Σ′)

## Lineage-disjoint splits

## Logged target-cue tiers

## Bores, lighting & joints hold

**Paired** SA​ ∩SB**​ subsets**

**Figure 1** End-to-end architecture and landscape of 3D coding. **(a):** multimodal generation, reconstruction, and interactive editing formulations (§3). **(b):** four representative program-generation workflows spanning SFT/distillation and post-training RL/alignment (supporting single-pass or multi-turn decoding), solver- and surrogate-in-the-loop optimization and search, and multi-turn coding agents and World Models (§4–§5). **(c):** five illustrated executable representation specimens alongside host kernels and representative systems (§2; all eight ecosystems appear in Table 3). **(d) & (e):** downstream deployments and multi-channel counterfactual verification (§6–§8).

### 1.2 Problem Formulation, Unified Notation, and Scope

To establish a consistent analytical vocabulary across Sections 2–7 (summarized in Table 1), we formalize the execution semantics, core problem classes, shared mathematical bottlenecks, and scope boundaries of 3D coding.

*3D coding*1represents a visual or spatial artifact as an *Executable programs and host semantics.* explicit symbolic program *P*(*S, θ*) (evaluated along time *t ∈*\[0*, T*\] as *P*(*S, θ*; *t*) for 4D animation and cinematography in §2.7), coupling discrete structural operators *S* (vector paths, Boolean combinators, sketch–extrude features, grammar rules, shader DAGs, kinematic joint trees, or scene statements) with structure-dependent continuous parameters *θ ∈*R*dS*(dimensions, spatial transforms, noise frequencies, keyframes, or physical constants). Executing *P*(*S, θ*) inside a host runtime *E* under fixed seeds and initial state (a CAD kernel, DCC suite, browser engine, or physics simulator; approximated by a differentiable proxy  ̃*E* during gradient-based search in §4.4) compiles a coupled

tuple of observables: *E*(*P*(*S, θ*)) = (*G, M,* Σ) *,* (1)

exposing explicit geometry *G*, spatially varying appearance *M*, and physical, kinematic, or interactive state Σ. When a program governs a persistent interactive environment (*Code World Model*, §5.5), an executable transition program *f*code advances explicit world state Σ*t* under actions *at*, and optionally projects Σ*t*+1 via a structural proxy Π(Σ*t*+1) to a rasterizer or generative renderer *R*render producing observation frames *It*+1 (generalized to stochastic transitions *p*code and memory-conditioned generative rendering *p*render in Eq. (22)):

Σ*t*+1 = *f*code(Σ*t, at*) *,* *It*+1 = *R*render(Π(Σ*t*+1)) *.* (2)

Research across Sections 3–5 centers on three coupled problems *Three core operational problems.* built over Eq. (1):

1. **Conditional synthesis and inverse reconstruction (§3.1–§3.4, §**4**):** Given multimodal input *x* (language, 2D sketches or blueprints, images, observed 3D geometry *G*obs, or video), infer a programˆ*P* whose compiled output *E*(ˆ*P*) satisfies *x*. Learned models encode inputs via *E*(*x*) and train policies *πϕ*(*P | x*) via supervised fine-tuning *L*SFT(*ϕ*) over tokenized program sequences *y∗*= (*y*1*, . . . , yL*) (§4.2) or reinforcement learning with verifiable reward *R*(*x, P*) aggregating execution, geometric (against reference *G∗*), and structural scores (*R*exec*, R*geom*, R*struct) under KL regularization weight *β*KL toward a reference policy *π*ref (§4.3); differentiable optimization and symbolic search minimize a regularized fitting objective *L*fit(  ̃*E*(*P*)*, x*) + *λ|P|* (§4.4). 2. **Stateful editing and closed-loop agentic refinement (§3.5, §5.1–§5.4):** Given an existing program *P*0 and edit request ∆*x*, produce a localized patch (*P*0*,* ∆*x*) *↦→P*1 that realizes ∆*x* while preserving undeclared invariants. For complex assemblies and scenes, planners externalize a spatial plan graph *G* = (*V, E*plan) assigning each node *v ∈V* a sub-specification *xv*, local coordinate frame T*v*, and sub-program *Pv* (§5.1). Inside an agent harness (§5.2), turn *t* gathers compiler tracebacks, renders, and solver probes via *ot* = Obs*t*(*E*(*Pt*)*, x*) and samples revisions *Pt*+1 *∼π*agent(*· | x, P*1:*t, o*1:*t*). 3. **Corpus refactoring and library induction (§3.6, §5.3):** Given programs *{Pi}N* *i*=1, induce a reusable parametric macro library *L*lib and rewritten calls *{P*(*L*lib) *}* minimizing descrip*i*=1DL(*P* (*L*lib) tion length DL(*L*lib) +∑︁*N* *| L*lib) subject to library-scoped execution fidelity dist(*EL*lib(*P*(*L*lib) )*, E*(*Pi*)) *≤ϵ*.

Across all eight ecosystems, 3D coding *Shared mathematical obstacles and verification criteria.* confronts three fundamental obstacles: (i) *many-to-one program equivalence*, where *E* is non-injective (*P*1 *̸*= *P*2 can yield *E*(*P*1) = *E*(*P*2)) so token-level cross-entropy penalizes valid alternative implementations; (ii) *hybrid discrete–continuous coupling*, where discrete syntax or topology choices *S* generally break smooth gradients *∇θE*, driving trade-offs among differentiable proxies, search, RL, and agent loops; and (iii) *evaluation bias and static-intent ambiguity* (§7). Because failed runs alter the valid sample pool, unconditional quality under execution rate *r* and failure penalty *q*0 decomposes as  ̄*q*all = *r*  ̄*q*valid + (1 *−r*) *q*0, requiring paired comparisons on common-success subsets *SA ∩SB* alongside topological checks such as Betti number *β*1 (§7.2). Moreover, resting fidelity cannot confirm whetherˆ*P* captured causal design intent: trustworthy evaluation binds *x* to an explicit design-intent contract *I*, applies held-out interventions ∆*I*, and verifies re-executed outputs *M′,*ˆΣ*′*) against reference targets (*G′∗, M′∗,* Σ*′∗*) (§7.3). *E*( ˆ*P′*) = ( ˆ*G′,*ˆ

**Table 1** Unified notation used across Sections 2–7 and Section 10, mapping core programmatic, execution, learning, agentic, library-induction, and verification symbols to their definitions and primary sections. Symbols are grouped into four thematic bands spanning nine numbered symbol scopes (

observables,

world models,

learning/RL,

programs,

executors,

search,

agents,

libraries,

verification).

*Symbolic notation (§1.2)* *Semantic definition* *Cross-references*

## Scope Core Symbols Unified Definition

**Sections & Eqs.**

**Programs, execution semantics, and world state (§2, §5.5)** *Executable structure, host kernels, compiled observables, and world transitions*

*P*(*S, θ*)*, P*(*S, θ*; *t*) Executable symbolic program coupling discrete structure *S* and continuous parameters *θ ∈*R*dS*(evaluated at time *t ∈*\[0*, T*\] for 4D/video)

1

Eq. (1), §2–§4, §7, §10

*E,* ̃*E, EL*lib Host executor (CAD/DCC/engine/physics runtime under controlled seeds and state), differentiable execution proxy, and library-scoped executor

2

Eqs. (1), (11), §2, §3.6, §4.4

(*G, M,* Σ)*, G*obs*, G∗* Compiled observables (geometry, appearance, physical/interactive state), observed 3D input, and reference target geometry

3

Eq. (1), §2, §3.3, §4.3, §7.3

*f*code (*p*code)*, at,* Π*,* Deterministic (or stochastic) Code World Model *R*render (*p*render)*, h*vis *, ct, It* transition, action, structural proxy, rasterizer (generative *t* renderer), visual memory, conditioning, and frame

4

Eqs. (2), (22), §2.8, §5.5

**Learning, RLVR alignment, and test-time search (§3–§4)** *Multimodal policies, verifiable rewards, and regularized fitting*

*x, E*(*x*)*, y∗, πϕ, π*ref*, β*KL*,* Multimodal input, encoder, tokenized program sequence, *L*SFT*, R*(*x, P*)*, R*exec*/*geom*/*struct policy/reference policy, KL weight, SFT loss, and composite/component RLVR rewards

5

Eqs. (14)–(19), §3.1–§3.4, §4.1–§4.3

*L*fit(  ̃*E*(*P*)*, x*) + *λ|P|* Test-time differentiable optimization or symbolic search objective combining fitting loss and program-complexity regularization

6

Eq. (20), §4.4

**Editing, coding agents, and library induction (§3.5–§3.6, §5)** *Spatial plans, tool-mediated loops, and MDL abstraction*

(*P*0*,* ∆*x*) *↦→P*1; *G* = (*V, E*plan)*,* Localized program edit; spatial plan graph with node (*xv,* T*v, Pv*); *ot, π*agent sub-specs, local frames, and sub-programs; runtime observation and agent policy

7

Eq. (21), §3.5, §5.1–§5.2

*L*lib*, {P*(*L*lib) *},* DL*,* dist(*·, ·*)*, ϵ* Induced reusable macro library, rewritten library calls, *i* minimum description length cost, and execution discrepancy tolerance

8

Eq. (11), §3.6, §5.3

**Evaluation bias and counterfactual verification (§7)** *Execution-rate decomposition, topology, and design-intent contracts*

*r,*  ̄*q*all*/*valid*, q*0*, SA ∩SB,* Execution rate, unconditional/valid score and failure *β*1*,* (*I,* ∆*I*) penalty, paired common-success subset, Betti number, and counterfactual contract

9

Eq. (23), §7.2–§7.3

Under Eq. (1), we deliberately include two closely coupled boundary domains: *Scope boundaries.* *2D constrained sketches and vector graphics* (`SVG`, TikZ, §2.1), which serve as the planar constraint substrate for 3D extrusion and revolution, and *4D animation, camera scripts, and code-driven video* (Manim, cinematography DSLs, §2.7), the temporal extension of spatial programs. Conversely, we exclude signal-processing compression coding, purely baked 3D/video generators lacking explicit symbolic handles (discussed only as baselines or hybrid rendering partners in §5.5), and general software-engineering code generation unrelated to spatial execution kernels.

### 1.3 Four Eras and the Current Inflection

As mapped in Figure 2, expressing 3D structure as code spans nearly six decades, progressing across four ascending levels of programmatic autonomy and execution-loop closure:

- **Era I: Symbolic grammars and solid foundations (1968–2016; L1):** Parallel L-systems \[13, 14\], formal shape and split grammars \[15–17\], constructive solid geometry (CSG) \[18, 19\], and procedural shade trees \[20, 21\] established exact executable representations. Early inverse procedural modeling relied on symmetry detection, Bayesian priors, or sequential Monte Carlo over hand-authored rules \[22–26\].

- **Era II: Neural DSL parsers and CAD history sequences (2017–2022; L2):** Deep networks began parsing shapes and sketches into domain-specific languages (DSLs) via policy gradients, differentiable convex/Boolean relaxations, and wake–sleep library induction \[27–33\]. Simultaneously, large human-authored CAD repositories (ABC, SketchGraphs, Fusion 360 Gallery, and DeepCAD \[34–37\]) cast parametric mechanical design as sequence modeling over custom command tokens \[38, 39\].

- **Era III: Foundation native-code emitters (2023–2024; L3):** Rather than inventing closed token vocabularies from scratch, multimodal foundation models shifted to emitting *native* *engine and software code*, including CadQuery Python, Blender bpy, procedural shader graphs, Layout CSS/JSON, and URDF, Unity, or simulation-reward scripts \[40–47\], unlocking strong code-pretraining priors and direct execution inside production tools \[48\].

- **Era IV: Execution-grounded RL, coding agents, and Code World Models (2025–2026;** **L4):** Accessible headless sandboxes and standardized tool protocols closed the loop between code synthesis and 3D/4D verification. At training time, reinforcement learning with verifiable rewards (RLVR), part-level policy optimization, and trajectory distillation align policies directly against kernel compilation, volumetric IoU, and structural fidelity \[49–53\]. At inference time, multi-turn coding agents connected via live protocols such as MCP inspect compiler tracebacks, B-rep measurements, multi-view VLM critiques, and physics or finite-element simulations to iteratively construct and repair CAD assemblies, Manim educational videos, Sim2Real randomization configs, and interactive Three.js/engine worlds, culminating in Code World Models that maintain persistent causal world states Σ*t* in code \[10, 54–61\].

Three developments help explain the 2025–2026 growth *Why now? Three drivers of recent growth.* in 3D coding: (i) *native code priors* in frontier LLMs overcame the expressivity limits of narrow custom DSLs, supporting loops, macros, and API composition directly in host languages; (ii) *coding* *agents and containerized execution sandboxes* matured across training (RLVR) and inference (MCP harnesses), turning tracebacks, geometric probes, and physics rollouts into automated feedback; and (iii) *pixel and static-field generators hit object-permanence and editability limits*, motivating hybrid systems in which executable code maintains explicit world state Σ*t* upstream of neural and video renderers \[12, 58, 64, 65\].

### 1.4 Related Surveys and Contributions

Despite confronting core mathematical obstacles *Comparison with prior and concurrent surveys.* (§1.2), 3D coding research remains scattered across graphics, mechanical CAD, computer vision, robotics, and machine learning venues with limited cross-citation. As summarized in Table 2, existing and concurrent reviews fall into four groups. A first group covers *procedural, neurosymbolic, and* *parametric CAD slices*: classical procedural virtual worlds \[66\], pre-LLM neurosymbolic graphics \[67\], and mechanical CAD modeling \[48, 68–71\] (complementing urban reconstruction and general code-LLM/agent reviews \[72–74\]). A second group surveys *static 3D asset and scene generation*, spanning text-to-3D and neural fields \[75, 76\] (building on 3D point-cloud representations \[77\]), indoor layout priors \[78\], production meshes and compositional assets \[79, 80\], and four-paradigm 3D scene generation \[81\], while treating procedural scripts at most as one branch without covering CAD/B-rep kernels, shaders, articulated physics code, RLVR, or code-level verification. A third group examines *concurrent 2026 world models, generative renderers, and embodied 3D*: Chu et al. \[82\] organize broad agentic world models by capability tiers and domain laws; Fan et al. \[8\] analyze video-centric agent harnesses and recursive self-improvement; Li et al. \[12\] examine how video models

**Evolutionary roadmap across domain tracks (1968–2026)** a **Foundational / SFT** **Diff. / Search** **RL & Align.** **Agentic Loop**

**L1** **Era I · Symbolic**

**L2** **Era II · Neural DSL**

## Domain Tracks

**1968–2016**

**2017–2022**

**Milestones (§2)**

## CSG & L-systems

## CAD & diff. DSLs

**L3** **Era III · Host Code**

**L4** **Era IV · Agents**

**2023–2024**

**2025–2026**

## Python · bpy · USD

## RLVR · MCP · CWM

CSGNet/InvCSG RequichaCSG DeepCAD/SkexGen Text2CAD/Point2CAD CADSmith/CADFS **Requicha CSG** **CSGNet / InvCSG** **DeepCAD / SkexGen** **Text2CAD / Point2CAD** **CADSmith / CADFS**

## Sketches &

## Solid Modeling

B-rep→CSG SECAD-Net/HNC SketchGraphs CAD-Recode/cadrille **B-rep → CSG** **SketchGraphs** **SECAD-Net / HNC** **CAD-Recode / cadrille**

MetropolisPCG L-Systems ShapeAssembly Infinigen/ShapeCoder MeshCoder/LL3M **L-Systems** **Metropolis PCG** **ShapeAssembly** **Infinigen / ShapeCoder** **MeshCoder / LL3M**

## Procedural

## Geometry

GRASS/REPL ShapeMOD/GeoCode BlenderAlchemy ShapeGrammars VIGA/PartPO **Shape Grammars** **GRASS / REPL** **ShapeMOD / GeoCode** **BlenderAlchemy** **VIGA / PartPO**

OneNoise/MaPa ShaderAgent CookShadeTrees MATch/BayesMat **Cook Shade Trees** **MATch / BayesMat** **OneNoise / MaPa** **ShaderAgent**

## Shader &

## Material Code

MatFormer PerlinNoise VLMaterial/MultiMat **Perlin Noise** **MatFormer** **VLMaterial / MultiMat**

AutoMate/JoinABLe MuJoCoMJCF DrEureka Articulate FEA-CAD/RoboBuilder **MuJoCo MJCF** **AutoMate / JoinABLe** **DrEureka** **Articulate** **FEA-CAD / RoboBuilder**

## Articulation

## & Simulation

SINGAPO/BrickGPT SAPIEN/Shape2Motion Real2Code/URDFormer **SAPIEN / Shape2Motion** **Real2Code / URDFormer** **SINGAPO / BrickGPT**

SceneScript/LLMR CGASplitGrammar ProcTHOR/ATISS CodeWM/WorldClaw **CGA Split Grammar** **ProcTHOR / ATISS** **SceneScript / LLMR** **CodeWM / WorldClaw**

## Scenes, Worlds

## & Animation

InverseFacades Voyager/Holodeck Code2Video/LayoutVLM **Inverse Facades** **Voyager / Holodeck** **Code2Video / LayoutVLM**

**Publication trajectory of the 612 dated cited references (1968–2026)** b **620 cited refs (612 dated + 8 specs) · 500+ core**

## Foundations, custom DSLs & surveys

**Exp. fit (R**2**=0.96)** **LLM/VLM host-code, RLVR & 3D agents**

**≤2016** **2017–19**

**Host-native & agentic surge (2023–2026)**

**Figure 2** Four-era evolution and literature trajectory of 3D coding (1968–2026). **(a)** Evolutionary roadmap across five domain tracks and four levels of programmatic autonomy (**Era I / L1** through **Era IV / L4**), highlighting 65 representative milestones \[62, 63\] shape-coded by paradigm (Foundational/SFT, Differentiable/Search, RL & Alignment, and Agentic Loop): from hand-authored symbolic grammars and solid kernels (1968–2016) and learned domain-specific CAD/shape programs (2017–2022) to foundation models generating native host code (2023–2024) and execution-feedback RLVR coders, MCP coding agents, and Code World Models (2025–2026). **(b)** Publication trajectory of the 612 dated references cited in this survey (alongside 8 undated software and format specifications, 620 cited references in total), paired with a least-squares exponential fit illustrating the 2023–2026 surge in foundation host-code, RLVR, and coding agents.

operate as generative renderers consuming external specifications; and Fan et al. \[83\] and Ye et al. \[84\] trace autoregressive/agentic 3D asset generation and 3D generation for embodied AI and robotic simulation. A fourth group surveys *agentic visual, graphics, and artifact creation*: Xing et al. \[85\], Liu et al. \[86\], and Wang et al. \[87\] review visual generation agents, agentic computer graphics, and cross-domain artifact creation. Across the seventeen surveys and one exploratory design-and-manufacturing study \[48\] compared in Table 2, none jointly synthesizes all eight executable 3D/4D representation families alongside execution-guided learning and search (§4), closed-loop MCP coding agents (§5), lineage-aware benchmark comparisons, and parameter- or interface-level counterfactual verification of newly generated 3D programs; this paper addresses that gap across representations, learning, coding agents, and evaluation.

Coding agents and agent harnesses are advancing rapidly: *Why 3D coding now? Core contributions.* frontier models can now plan, invoke live tools via MCP, interpret error tracebacks, and iteratively repair multi-file repositories. While structured geometric representations (such as B-rep graphs and scene hierarchies) and learned latent priors also support spatial reasoning and interaction, raw triangle meshes, NeRFs, and 3DGS expose no source-level program structure for a coding agent to inspect or patch directly; representing 3D assets, scenes, and physical environments as executable source code offers a complementary symbolic interface through which coding-agent toolchains connect directly to 3D kernels and simulators. Addressing four gaps left by existing 3D generation, CAD,

## Generated & edited objects Execution feedback

## Evaluation

**Geom.** **Mat.** **Artic.** **Scenes** **Learn** **Bench.** **Anim.** **Post-Edit** **Closed** **Survey / Study** **Year Primary focus** **/ CAD** **/ Shad.** **/ Phys.** **/ Inter.** **/ Cam.** **/ Search** **Agents** **/ Metrics** **Verif.**

## Procedural, Neurosymbolic & Parametric CAD Surveys

A Survey on Procedural Modelling for 2014 Procedural virtual Virtual Worlds \[66\] worlds

Neurosymbolic Models for Computer 2023 Neurosymbolic Graphics \[67\] graphics

How Can LLMs Help Humans in 2023 GPT-4 design & Design & Manufacturing?1\[48\] manufacturing

– – – –

– – – –

– – – – –

Large Language Models for 2026 LLM-assisted CAD – – Computer-Aided Design2\[68\]

**Static 3D Asset & Scene Generation Surveys** Text-to-3D Shape Generation \[75\] 2024 Text-to-3D shape generation

State of the Art on Diffusion Models 2024 Diffusion visual for Visual Computing \[76\] computing

Data-Driven Analysis & Synthesis of 2024 Data-driven indoor 3D Indoor Scenes \[78\] scenes

– – – – –

– –

– – – –

3D Scene Generation: A Survey \[81\] 2026 3D scene generation – Toward Production-Ready 3D Asset 2026 Production-ready 3D Generation \[79\] assets

Survey on Compositional 3D Indoor 2026 Compositional indoor scenes Scene Generation \[80\]

–

– – –

**World Models, Generative Renderers & Embodied 3D Surveys** Agentic World Modeling: Foundations, 2026 Agentic world Capabilities & Laws \[82\] modeling

– – –

Video Generation Meets Agent 2026 Video agents & world Harness \[8\] models

– –

Video Models as Generative 2026 Video models as Renderers \[12\] renderers 2026 AR & agentic 3D 3D Asset Generation: Autoregressive & Agent-Driven \[83\] assets

3D Generation for Embodied AI & 2026 Embodied AI & Robotic Simulation \[84\] robotics sim.

## Agentic Visual, Graphics & Artifact Systems

Agentic AIGC: A Survey of Visual 2026 Visual generation Generation Agents \[85\] agents

Advances in Agentic Computer 2026 Agentic computer Graphics \[86\] graphics Agentic Artifact Creation: Systems & 2026 Cross-domain artifact Evaluation \[87\] agents

## 2026 Executable 3D programs

– –

–

–

**Ours (3D Coding)** **Table 2** Thematic coverage comparison between prior/concurrent surveys and this work, grouped by primary research focus ( systematic synthesis with dedicated sections or cross-method comparisons; partial coverage with substantive discussion or examples; – no substantive discussion).1Makatura et al. \[48\] is retained from 2Represents the concurrent 2026 CAD modeling survey earlier comparisons as an influential case study. cluster \[68–71\]. Execution-guided learning/search requires execution, simulation, or rendering signals to update candidate programs or parameters; closed-loop agents use runtime feedback to decide subsequent code actions; post-edit verification evaluates both requested edit fulfillment and preservation of untouched properties.

and video-world surveys, this paper makes four contributions:

1. **A unified formulation and taxonomy for executable 3D representations (§**2**–§**3**):** Synthesizing over 500 core 3D coding methods, corpora, and benchmarks (within 620 cited references including foundational kernels, format specifications, general RL/agent algorithms, and related surveys) across mechanical CAD, procedural DCC graphics, material shaders, articulated robotics simulation, interactive Web/game scenes, and code-driven animation, we organize the field under one formal formulation (Eqs. (1)–(2)) and modular taxonomy (Figure 3) separating target representation, multimodal task, learning or search method, and runtime agent loop. 2. **Tracing how reproducible execution feedback reshapes 3D learning and coding**

**agents (§**4**–§**5**):** Grounded in 3D coding’s defining property that host kernels and simulators act as automated compilers and verifiers, we systematically analyze how tracebacks, Brep checks, multi-view renders, and physics rollouts drive the progression from SFT and differentiable or symbolic search to execution-reward RLVR, live MCP coding agents, multi-agent studios, and persistent Code World Models, clarifying accuracy, controllability, and compute trade-offs. 3. **Exposing four evaluation confounders and the counterfactual verification gap** **where “looks right”** *̸*= **“coded right” (§**6**–§**7**):** Examining 50 corpora and reference datasets alongside 71 public benchmarks, we identify four score-comparison confounders and quantify the first two empirically (§7.2; Figure 9): execution-rate survivorship shift, extra target-cue access that sharply lowers Chamfer and Betti errors, correlated items from shared parent CAD documents or procedural factories, and geometric scale or alignment normalization. Among the 71 tabulated suites, only CADEngBench applies a parameter-intervention check to newly generated code without source rewriting, motivating our four-stage counterfactual editability protocol (§7.3). 4. **Connecting executable 3D code to industrial pipelines and adjacent generative** **models (§**8**–§**9**):** Complementing concurrent video-rendering and world-model reviews, we analyze deployments across five domains (CAD/CAE and fabrication, urban BIM, robotics Sim-to-Real and autonomous driving, Web 3D and games, and media and STEM visualization) and organize open challenges from core 3D coding systems (frontier models, fast System 1 and deliberative System 2 inference, data scaling, and evaluation beyond static scores) to their interfaces with 3D-native generators, video world models, and embodied physical systems.

### 1.5 Paper Organization

As illustrated in Figure 3, the remainder of this paper follows six modular pillars:

- **Section** 2 **(Executable Representations)** covers eight programmatic ecosystems from 2D constrained sketches and vector graphics (§2.1) through parametric/implicit CAD (§2.2), procedural geometry (§2.3), material shaders (§2.4), articulated physics (§2.5), Web/game scenes (§2.6), and 4D animation, camera, and code-to-video scripts (§2.7) to world-state transition programs (§2.8; Table 3).

- **Section** 3 **(Generation, Reconstruction, and Editing)** organizes multimodal formulations across text-to-code (§3.1), image and blueprint reconstruction (§3.2), point-cloud and mesh reverse engineering (§3.3), video and Real2Sim (§3.4), interactive code editing (§3.5), and macro library learning (§3.6; Table 4).

- **Section** 4 **(Learning and Optimization)** connects amortized policy training (code pretraining and multimodal encoding in §4.1, SFT and execution-filtered trajectory distillation in §4.2, and post-training optimization spanning autoregressive RLVR, diffusion/flow trajectory RL, and training-free model merging or steering in §4.3) with solver- and surrogate-in-the-loop differentiable optimization, symbolic search, and equivalence refactoring (§4.4; Figure 6, Table 5).

- **Section** 5 **(Coding Agents and World Models)** analyzes spatial planning (§5.1), live tool use, MCP harnesses, and execution feedback (§5.2; Table 6), retrieval, memory, and skill libraries (§5.3), multi-agent collaboration (§5.4), and persistent Code World Models (§5.5).

- **Sections** 6–7 **(Benchmarks, Datasets, and Verification)** organize 71 benchmarks (65 with execution checks) and 50 lineage-tracked datasets and corpora along a six-tier diagnostic-to-data flywheel spanning CAD, object-level assets and materials, articulated physics, scene layouts,

3DCodeBench CADEngBench RFW-A **CAD, Assets & Phys.**

**§6.1–6.3**

BlenderGym

**Scenes, Games & 4D**

WorldBench

**§6.4–6.6**

4DCodeBench

## Benchmarks &

## Verification

**§6–§7** §6–§7

71 Suites · 50 Data

8-Ch. Audit

## Channels & Hazards

Survivorship

**§7.1–7.2**

Target Cues

## Counterfactual Eval

**§7.3**

Intent Contract Post-Edit Audit

Meta CWM CAD-Llama OmniSVG **Code & 3D Pretraining**

**§4.1**

SkexGen

## SFT & Distillation

Zero-to-CAD

**§4.2**

BlenderFORGE

## Learning &

## Optimization

**§4** §4

4 Paradigms

cadrille

## RL & Post-Training

PartPO

**§4.3**

Flow-GRPO

## Diff. Opt. & Search

**§4.4**

MATch CADFit LayoutVLM

DeepCAD SketchGraphs CAD-Recode **Sketch & Solid CAD**

**§2.1–2.2**

Infinigen

## Procedural & Material

MeshCoder

**§2.3–2.4**

MATch

## Executable

## Representations

**§2** §2

8 Ecosystems

URDFormer

## Articulation & Scenes

SplatSim

**§2.5–2.6**

SceneScript

## Animation & Worlds

**§2.7–2.8**

Code2Video CodeWM LAMP

**§1**

## Code & MLLM Priors

## Symbolic Program & Host Execution

Syntax & 3D grounding

P(S, θ**) →** E **→ (**G, M, Σ**) ·** Σ**t+1** = f**code**(Σt, at)

CityCraft Foam-Agent DrEureka **CAE, BIM & Sim2Real**

**§8.1–8.3**

Voyager

## Web, Games & Cinema

Code2Video

**§8.4–8.5**

DeTikZify

## Applications &

## Frontiers

**§8–§9** §8–§9

5 Apps · 7 Open

Code–3D FM

**FM, Sys 1/2 & Data**

Sys 1/2

**§9.1–9.3**

Data & Libs

**Eval, 3D/Video & Sim**

**§9.4–9.7**

CF & Curves Active Sim 3D+Video

HDSL 3D-CoS WorldClaw **Spatial Planning**

**§5.1**

MCP-Blender

## Tools, MCP & Repair

VIGA

**§5.2**

CADSmith

## Coding Agents

## & World Models

**§5** §5

5 Modules

BlenderRAG

## Memory & Multi-Agent

TraceCAD

**§5.3–5.4**

CoDeR

## Code World Models

**§5.5**

CodeWM Paintress CodeWM 2.0

CAD-Coder Text2CAD Img2CAD **Text & Image to Code**

**§3.1–3.2**

Point2CAD

**3D Shape to Code**

StepCAD

**§3.3**

SpatialLM

**Gen., Recon.**

## & Editing

**§3** §3

6 Formulations

RialTo

**Video & Real2Sim**

Real2Code

**§3.4**

Video2World

## Editing & Libraries

**§3.5–3.6**

FlexCAD ShapeCoder Treellis

## Executable Runtimes

OCCT · bpy · GLSL · MuJoCo

**Figure 3** Modular taxonomy of 3D coding across Executable Representations (§2), Generation, Reconstruction & Editing (§3), Learning & Optimization (§4), Coding Agents & World Models (§5), Benchmarks & Verification

(§6–§7), and Applications & Open Challenges (§8–§9).

interactive games and worlds, and code-driven video and Code World Models (§6.1–§6.6; Figure 8, Tables 7–8), compare eight verification channels, examine four score-comparison confounders (quantifying two in Figure 9), and formulate our four-stage counterfactual editability protocol (§7.3).

- **Sections** 8–**10** connect 3D coding to five deployment domains (§8), outline open challenges (§9), and conclude (§10).

## 2 Executable Representations

An executable representation specifies how visual or spatial content is constructed, evaluated, or updated. Its elements may describe geometric primitives, material operations, physical components, or scene entities, together with the rules and relationships that connect them. A host system interprets this description to produce geometry, appearance, or evolving scene states. We include imperative scripts, procedural graphs, and declarative descriptions with defined interpretation semantics. Our taxonomy classifies these interpreted descriptions themselves rather than static asset repositories, rendered observations, benchmarks, or the host engines that execute them.

We compare these representations through their basic elements, composition mechanisms, exposed parameters, dependencies, and execution semantics. These properties determine which structures can be expressed, how components can be reused, and which changes can be made through existing controls. A representation may provide operators for symmetry, attachment, or material coupling. The behavior of an individual program depends on which relationships it encodes and how its operations maintain them during execution.

We organize the following discussion by the content and behavior that a program primarily describes. Sketch and vector programs (Section 2.1), solid construction and feature programs (Section 2.2), and procedural geometry and assembly programs (Section 2.3) describe geometric content. Appearance and material programs are discussed in Section 2.4, followed by articulation and physics programs in Section 2.5. Sections 2.6 and 2.7 address scene composition and interaction, and animation and camera control, respectively. Section 2.8 considers persistent world states, transition rules, and their interfaces to visual generation. These families are complementary: a single environment may combine procedurally constructed geometry, material graphs, articulated assets, and interaction logic, and one host system may span several families. Within and across the families in Table 3, programs also vary along five orthogonal design dimensions: (i) *description form* (formal grammars, domain-specific languages, libraries in general-purpose languages, or visual node graphs); (ii) *stochasticity* (fixed construction scripts versus probabilistic programs that sample structural or scenario variations); (iii) *optimization coupling* (direct forward execution, solver-in-the-loop generation, or post-process constraint, physics, and gradient refinement); (iv) *geometry and scene representations* (polygonal meshes, NURBS and B-rep solids, 2D splines, sculpted or implicit fields, subdivision surfaces, voxels, and scene graphs); and (v) *data-flow semantics* (stateless functional calls, acyclic attribute graphs, or stateful iterative simulation). Two scene-composition programs (§2.6), for example, can target the same room layout while one runs a fixed placement script and the other samples a grammar before optimizing object clearances. Figure 4 illustrates all eight families.

**Core procedural authoring platforms.** A single authoring suite often spans several representation families. *SideFX Houdini* \[88\] processes polygonal meshes, NURBS, VDB volumes, materials, crowds, and multiphysics simulations through attribute-carrying dataflow graphs and embedded VEX or Python nodes, allowing one network to cover asset modeling, simulation, and USD scene assembly. *Grasshopper* for Rhino \[89\] passes hierarchical data trees across visual NURBS and B-rep components, while ecosystem plug-ins connect these graphs to structural and environmental solvers. *Adobe* *Substance 3D Designer* \[90\] focuses functional node graphs on resolution-independent procedural textures and SVBRDFs (§2.4), and *Blender Geometry Nodes* \[91\] combines context-evaluated spatial fields with repeat and simulation zones inside a Python-scriptable DCC runtime (§2.3), alongside code-first CAD tools such as OpenSCAD and CadQuery \[92, 93\].

Programs that match an observed configuration may encode different dependencies. For example, a

**Element / state** **Operation / rule** **Control / constraint** **Execution / result**

**§2.1 Sketch and Vector Programs** **2D · SVG**

## Lines and circles

## Solve sketch

**2D geometry**

## Relations and dimensions

## Controls

**Width · margin; symmetry · equal radii**

## Host

## Constraint solver

**§2.3 Procedural Geometry and Assembly Programs** **Rules · DAG**

**Repeat** N **columns**

## Assemble

R

## radius

## Blender scene

**Dome radius** R

## Controls

N **– column count;** R **– shared radius**

## Host

## Blender Python / custom generators

**§2.5 Articulation and Physics Programs** **URDF · MJCF**

## Parent

## Joint

## Child

## Simulate

## cabinet

## revolute

## door

## Articulated body

## Controls

**Axis · angular limits; link mass and inertia**

## Host

## URDF import / MuJoCo

**§2.7 Animation and Camera Programs** **Tracks · Splines**

**Door angle at** t

## Clock

## Render

**time** t

**Frame at** t

**Camera pose at** t

## Controls

**Duration · door angle; camera orbit and target**

## Host

## Blender animation

**§2.2 Solid Construction and Feature Programs** **CSG · B-rep**

## Profile

## Extrude

## Holes

## CAD kernel

## outline

## thickness

## layout · depth

## Solid geometry

## Controls

**Thickness · spacing; hole size and depth**

## Host

## CadQuery / OpenCASCADE

**§2.4 Appearance and Material Programs** **Shader · GLSL**

## Base-color map

## Texture

**Shader eval.**

**signal** s

## Appearance

**Metallic value** s

## Controls

## Pattern parameters; color and metallicity

## Host

## Blender shader graph / Cycles renderer

**§2.6 Scene Composition and Interaction Programs** **Frames · Events**

## Desk

## Click

## Handler

## Room

## event

## toggle visible

## Chair

**Update** chair.visible

## Controls

## Local object poses; event-to-property rule

## Host

## Three.js / browser

**§2.8 World State and Transition Programs** **State · Rules**

## Take key

## Observe

**key\_1**

**key\_1**

## unowned

## state update

## readout

owner = agent

## Controls

## Entity IDs and fields; transition rules

## Host

## Python state updates

**Figure 4** Programmatic anatomy of eight executable representation families (§2.1–2.8). Panels follow subsection order from left to right and top to bottom, pairing illustrative assets with representative computations, parameter dependencies, and state updates. Arrows indicate operations or dependencies, while plain links show part and scene relationships. The schematics highlight selected mechanisms and omit implementation details.

fixed part offset and an offset defined relative to an object dimension can produce the same initial placement but respond differently to resizing. Matching the observed output can therefore leave the underlying design relationships undetermined. We distinguish fidelity at the observed configuration from behavior under specified changes and interactions, which Section 7.3 evaluates through declared intervention contracts. These representations define the outputs studied in Section 3, while their structures and parameters supply the variables learned or optimized in Section 4. Their exposed dependencies and runtime state provide interfaces for coding agents (Section 5) and determine which properties datasets and benchmarks can supervise or test (Section 6). Valid execution alone does not guarantee structural editability, and whether fixed or coupled parameters are preferable depends on the intended edits.

### 2.1 Sketch and Vector Programs

Sketch and vector programs describe planar geometry through primitives such as points, line segments, circular arcs, and spline curves. Constrained engineering sketches specify declarative geometric relations to be solved jointly, whereas vector drawing programs specify explicit graphical paths, hierarchical groups, and rendering operations; both can couple continuous coordinates with symbolic expressions that govern how shapes update under edits.

**Table 3** Comparison of the eight executable representation families (§2) across program forms and execution hosts, LLM code-pretraining transfer, differentiability, structural controls, and primary failure modes. Families form three structural bands; host and format icons follow the notation of Tables 7–8; the listed properties depend on the specific program and runtime.

*Representation family, program forms, and runtimes (§2)* *Learning & gradients* *Editability & failure modes*

## Representation Icons Representative ecosystem

## Example execution

**Code prior** **Diff.** *∇θE* **Preserved** **Primary** **structural handles** **non-uniqueness &** **failure hazard**

## program forms & APIs

## hosts

**Geometric and solid construction (§2.1–§2.3)** *Planar constraints, B-rep/implicit solids, and procedural grammars*

̈ 6 Constrained CAD sketches, SVG paths, TikZ / PGF diagrams

1 **2D Sketches &** **Vector Graphics** (§2.1)

Onshape/ SolveSpace, browser/ Cairo, LaTeX

High Vector (XML/TeX) rasterization (DiffVG)

- CSG, CadQuery, FeatureScript, OpenSCAD, F-Rep/SDF (Libfive, OpenVCAD)

## 2 Parametric & Implicit CAD

Open- CASCADE, Parasolid, CGAL, Libfive

High Interval / 2D constraints, (Python/C) surrogate coaxial bores, implicit lattices

(§2.2)

## 3 Procedural Geometry & Assembly

Ð L-systems, CGA rules, assembly DSLs, Geometry Nodes, host scripts

Depends on Node subset model (PyTorch GeoNodes)

Grammar/ DSL interpreters, Blender, Houdini

**Programs** (§2.3)

Coincidence/ tangent constraints, Bézier handles, diagram nodes

Over-constrained loops fail solver; ungrouped raw paths hinder edits.

Reordered cuts yield identical B-rep; invalid loop or fillet crashes kernel.

Repetition counts, attachment coordinates, shared dimensions

Missing dependencies limit edits; disconnected parts.

**Appearance, articulation, and physical dynamics (§2.4–§2.5)** *Procedural shader graphs, kinematic chains, and simulation kernels*

## 4 Appearance & Material

Depends on Backendmodel specific (Mitsuba)

Cycles, Substance, OpenGL, Mitsuba

Material graphs, MaterialX, GLSL/OSL, graph-construction scripts

**Programs** (§2.4)

## 5 Articulation & Physics

MuJoCo, SAPIEN, DiffTaichi, Warp, MPM solvers

High (XML/ Per kernel Py) (DiffTaichi,

URDF, MJCF, host API models, numerical simulation kernels

**Programs** (§2.5)

Pattern scales, coordinate mappings, shared material signals

Incorrect coordinate binding; albedo–lighting ambiguity.

An initial pose does not determine motion constraints or physical response.

Joint frames and limits, inertial/contact parameters, update rules

Warp)

**Scenes, temporal control, and persistent worlds (§2.6–§2.8)** *Multi-entity scenes, timed tracks, and causal world-state transitions*

## 6 Scene Composition & Interaction

ú

DSL interpreters, Blender, browser runtimes,

Model / language dependent

Layout DSLs, scene hierarchies, host scripts, event handlers

**Programs** (§2.6)

Unity/Godot

## 7 Animation & Camera

K EProperty tracks, Manim scripts, camera DSLs, keyframes/rigs

Model / language dependent

Animation engines, Blender, Manim, control-video renderers

**Programs** (§2.7)

## 8 World State & Transition

\_

Entity-state schemas, transition functions, renderer-control programs (Programmable World Model, Code World Model)

Code runtimes, physics engines, video generators

Varies with Varies with Entity identities, language runtime relations, transition rules, rendering bindings

**Programs** (§2.8)

Relative placements can drift after edits, or events can address stale entities.

Runtime / operator dependent

Entity references, parent-local transforms, placement rules, behavior bindings

Runtime / operator dependent

Target properties, time origins and durations, camera paths and scene references

Misaligned clocks, stale camera targets, or invalid intermediate configurations.

Persistent state and generated observations may disagree.

**Constrained sketches.** A constrained sketch consists of geometric entities, their continuous parameters, and relational or dimensional constraints referring to entities or their sub-elements \[35, 100\]. Geometric constraints prescribe coincidence, parallelism, perpendicularity, tangency, and symmetry, while dimensional constraints fix lengths, angles, and radii. Let q denote the geometric variables and d the prescribed dimensions; for equality constraints, solver evaluation seeks an assignment satisfying *cj*(q*,* d) = 0*,* *j* = 1*, . . . , k.* (3)

Initial coordinates guide root selection when a consistent constraint system admits multiple configurations or retains degrees of freedom, whereas mutually inconsistent constraints render the system infeasible. Consider a rectangular plate modeled as a centered rectangle of width *W* and height *H* containing two radius-*r* circular holes whose centers lie on its horizontal centerline and are symmetric about its vertical centerline. A prescribed distance *m* from one center to the adjacent vertical side determines (*x±, y±*) = (*±*(*W/*2 *−m*)*,* 0) = (*±*28*,* 0)*,* (4)

for *W* = 80 and *m* = 12 (in millimeters), leaving a side clearance of *m−r*; for *W, H \>* 0 and 0 *\< m \<* *W/*2, both holes remain strictly interior and mutually disjoint whenever 0 *\< r \<* min(*m, H/*2*, W/*2*−* *m*). Learned models serialize these relational structures either as typed entity–constraint graphs, as in SketchGraphs \[35\], or as autoregressive token sequences that factor primitive declarations from constraint references, as in SketchGen, CAD-as-Language, and Vitruvion \[38, 100, 101\].

**Vector drawing programs.** Vector graphics formats combine planar curves with stroke, fill, clipping, and hierarchical transform semantics. Scalable Vector Graphics (SVG) composes cubic Bézier paths and grouped primitives, while TikZ embeds named coordinates, algebraic expressions, and reusable macros inside TEX. Fill rules determine how compound contours enclose area: a rectangular outer path paired with two circular subpaths under the even-odd rule leaves the hole interiors unpainted, and evaluating Eq. (4) inside TikZ or an SVG-emitting script keeps hole placement tied to *W* and *m*. Across generative and vectorization pipelines, keypoint-driven PolyVector flow recovers clean curves from line drawings \[102\], StruC models layered contour occupancy and local contour fragments via structured latent flow \[103\], and differentiable vector rasterization in DiffVG enables gradient-based path and color optimization such as diffusion-guided Bézier synthesis in SVGDreamer \[94, 104\]. Autoregressive vision-language models instead emit raw source or tokenized path commands directly: StarVector and DeTikZify generate native SVG and TikZ programs \[105, 106\], OmniSVG tokenizes path commands and coordinates in an end-to-end transformer \[107\], Chat2SVG initializes structured SVG templates from primitives before iterative refinement \[108\], and Qwen-SVG unifies static vector graphics, keyframed animation, multilingual typography, and embedded MDCT audio into a single executable SVG/code representation across nine multimodal tasks \[109\].

**Curve connectivity and solid profiles.** Planar topology can also be constructed without invoking an algebraic constraint solver: CurveGen predicts curve geometry over a vertex-based hypergraph, and TurtleGen generates closed profile loops through sequential drawing commands \[110\]. To drive 3D solid operations (§2.2), planar curves must bound well-defined material regions despite open strokes, self-intersections, or auxiliary construction lines; extracting manifold boundary loops and their nesting hierarchy bridges 2D sketching and 3D feature modeling (Table 3).

### 2.2 Solid Construction and Feature Programs

Solid construction programs define three-dimensional volumes through volumetric set expressions, parametric feature histories, or implicit fields. In classical solid modeling, a valid rigid solid is formalized as a bounded regular closed set *S ⊂*R3,

*S* = int(*S*)*,* (5)

excluding dangling faces, edges, or isolated points \[18, 19\]. While a construction program records editable operations and parameter dependencies, executing it in a boundary-representation (B-rep) kernel materializes explicit vertices, parametric edges, trimmed surfaces, and their topological

incidences. Modern CAD environments retain both layers, re-executing the symbolic history after parameter edits while querying or learning directly over B-rep face–edge graphs as in UV-Net, BRepNet, ComplexGen, SolidGen, and BrepGen \[111–115\].

**Constructive solid geometry.** Constructive solid geometry (CSG) composes positioned analytic primitives through regularized Boolean union, intersection, and difference, each taking the closure of the interior of the set-theoretic result \[18\]. Extruding the two-hole plate of Section 2.1 to thickness *T*plate = 6 corresponds to *S* = *B \\⋆*(*C−∪⋆C*+)*,* (6)

where *B* is a *W × H × T*plate cuboid, *C±* are radius-*r* through-cylinders at (*x±, y±*), and *⋆*denotes regularization. Neural parsers such as CSGNet emit postfix primitive-and-Boolean sequences \[28\], whereas convex and half-space relaxations in CvxNet, BSP-Net, and CSG-Stump replace deep trees with fixed-depth differentiable indicator assemblies for inverse reconstruction \[116–118\]. In host scripting languages such as OpenSCAD \[92\], CSG trees gain variables, loops, and parameterized modules, though semantically equivalent permutations (*P*1 *̸*= *P*2 with *E*(*P*1) = *E*(*P*2)) motivate e-graph equality saturation in Szalinski to recover compact canonical programs \[119\].

**Feature histories and CAD scripts.** Industrial CAD workflows organize modeling around 2D sketch profiles and sequential 3D features including extrusions, revolutions, sweeps, lofts, shells, and fillets \[36\]. The plate can be built either by extruding the outer rectangle and cutting two circular profiles, realizing the CSG difference in Eq. (6), or by extruding a compound profile with the holes already subtracted. Such histories are modeled through sequential command vocabularies (DeepCAD, Brep2Seq), hierarchical codebooks (SkexGen, HNC-CAD), contrastive representations (MultiCAD, ContrastCAD), and structure-aware diffusion (GeoFusion-CAD) \[37, 39, 120–124\].

Moving beyond fixed sketch-and-extrude token vocabularies, foundation models increasingly target host-native Python and CAD scripting APIs such as CadQuery, build123d, and Onshape FeatureScript \[48, 93, 125\], enabling reverse engineering and text-conditioned synthesis in CAD- Recode, Text-to-CadQuery, CodeCAD, and CADFS \[43, 126–128\]. Explicit algebraic expressions govern post-edit behavior: retaining Eq. (4) shifts hole centers from *±*28 to *±*48 when *W* widens from 80 to 120 while preserving margin *m* = 12, whereas hardcoded literal coordinates freeze centers at *±*28 and inflate the margin to 32. Because downstream features such as fillets or chamfers select boundary faces or edges created by earlier steps, upstream dimensional changes can alter entity indexing and trigger the topological naming problem \[129\], motivating persistent geometric-signature intermediate representations such as CADIR \[130\].

**Implicit and functional construction.** Implicit representations define a solid via a continuous scalar field *f*(x; θ) (writing bold θ for parameter vectors in this section to distinguish scalar angles in Eq. (10)) under an inside-negative convention,

*S* = *{*x *| f*(x; θ) *\<* 0*}.* (7)

Functional representation (F-rep) compilers such as libfive compose closed-form implicit primitives through arithmetic, coordinate warps, and R-function or min/max Booleans \[131\]: if *fB* and *f±* denote signed fields for the box and cylinders, *f* = max(*fB, −f−, −f*+) realizes Eq. (6) without B-rep intersection failures, though exact Euclidean signed-distance magnitude is generally not preserved across Boolean composition. Neural-implicit hybrids such as SECAD-Net relax sketch-and-extrude profiles into differentiable occupancy fields \[132\], while OpenVCAD extends implicit functional trees to spatially graded multi-material volumes \[133\], connecting solid modeling to the material programs of Section 2.4.

### 2.3 Procedural Geometry and Assembly Programs

**Rule-based construction.** Procedural geometry and assembly programs organize construction through repetition, part relationships, and reusable computations. Grammars expand an initial description through production rules. L-systems rewrite symbols in parallel before geometric interpretation \[14\]. Split grammars subdivide shapes into architectural elements \[16\], while CGA grammars use an oriented bounding box, or scope, as a local frame for subdivision and transformation \[17\]. Parameters control repetition counts, subdivision proportions, or branch angles. The procedural geometry panel in Figure 4 uses a shared radius for repeated columns and a dome.

**Part assemblies and coordinate references.** Assembly DSLs replace raw world coordinates with explicit part-to-part dependencies. ShapeAssembly combines cuboid proxies through attachments, symmetry macros, and nested programs that translate, rotate, or resize parts to align selected points \[32\]. PlankAssembly represents axis-aligned planks by six face coordinates, each storing either a scalar value or a same-axis reference to an existing plank or bounding-box face across an acyclic dependency graph \[134\]. Linking a shelf to the side panels’ inner faces propagates changes in panel separation automatically, whereas independent coordinates retain no such dependency and positive dimensions or clearances still require explicit checks.

**Geometry node graphs.** A geometry node graph connects operations and exposes their parameters. For acyclic evaluation in a fixed context, node *v* computes

(︂ )︂ *dv* = *fv* *d*pa(*v*); θ*v* (8) *,*

where *dv* is the output of *fv*, *d*pa(*v*) collects upstream outputs, and θ*v* contains local parameters and default inputs. Geometry connections carry data, while fields are functions evaluated in the geometry context of their consuming node \[91\]. Simulation and repeat zones additionally require state or iteration semantics. GeoCode exposes interpretable, editable parameters of Blender geometry-node programs \[135\]. PyTorchGeoNodes differentiates supported operations and combines genetic search over discrete and continuous parameters with gradient refinement of continuous parameters \[95\].

**Host scripts and reusable generators.** Host scripts also organize reusable procedural generators. Some scripts build a single asset, whereas procedural libraries such as Infinigen expose parameterized rules that sample families of geometry and materials \[136\]. At architectural scale, Li et al. \[137\] reconstruct mapped New York City buildings with a hierarchical building SDK and distill recurring motifs into tested skill functions, while Adversarial Procedural Modeling learns probabilistic interior-layout programs evaluated against reference statistics and spatial constraints \[138\]. Blender operators may additionally depend on the active object or selection \[139\]. ProcFunc standardizes generator inputs and outputs while configuring the required execution context \[140\]. Code-Any-Shape introduces GeoFunc, a functional geometry language embedded in Python and executed in Blender. Its CAD, mesh, and procedural operations return new geometry from explicit arguments without modifying their inputs \[141\].

### 2.4 Appearance and Material Programs

**Material graphs.** Appearance programs compute material properties, scattering descriptions, or image effects from coordinates, attributes, textures, and parameters. Shade trees and material graphs compose these computations \[20, 142\]. Image textures and procedural operators supply spatial signals \[21\]. A shared signal *s* can drive color c and roughness *r* through separate mappings,

*s* = *T*(q; θ*s*)*,* c = *fc*(*s*; θ*c*)*,* *r* = *fr*(*s*; θ*r*)*,* (9)

where q denotes texture coordinates, c base color, and *r* roughness. Parameters θ*s* control the shared pattern, while θ*c* and θ*r* control each channel independently; Figure 4 illustrates an analogous shared signal coupling base color and metalness. VLMaterial generates Python programs from images to construct Blender material graphs \[143\]. Image inputs and rasterized intermediates can limit detail at higher evaluation resolutions. MATch supports parameter fitting through DiffMat’s differentiable material-graph operations \[144\].

**Shader programs.** Shader languages express appearance computations through functions, texture accesses, and control flow. OpenGL Shading Language (GLSL) fragment shaders can supply color outputs for subsequent framebuffer operations \[145\]. Open Shading Language (OSL) surface shaders can construct scattering closures evaluated by the renderer’s integrator \[146\]. MaterialX generates shader code from node networks for supported target languages \[147\]. ShadAR extends shader generation to view-level effects, producing HLSL code that transforms an AR headset’s camera passthrough \[148\].

**Material assignment and coordinates.** Material assignments bind appearance programs to geometry, as in MaterialX’s geometry extensions \[149\]. For a surface sample *p*, Eq. (9) may use UV coordinates q = u(*p*) or world coordinates q = xw(*p*). Widening a cabinet panel while retaining the same UV range across it stretches the pattern. Fixed-scale world-space evaluation preserves pattern size in world units, but moving the panel can change its sampled pattern. Rendering combines material outputs with geometry, lighting, and the camera. Mitsuba 2 differentiates supported rendering computations and scene parameters \[96\]. Within a specified program structure, these derivatives support parameter fitting but do not by themselves identify the original program dependencies.

### 2.5 Articulation and Physics Programs

Articulation and physics programs couple geometric parts with kinematic joint constraints, inertial and frictional parameters, and dynamical evolution rules. Depending on the target runtime, a program either declares a multibody scene description consumed by a rigid-body solver or implements continuum and particle update kernels directly in code, extending the static assets of Sections 2.3–2.4 into physically interactive mechanisms.

**Articulated structure.** Multibody specifications such as `URDF` and MuJoCo `MJCF` in SAPIEN and MuJoCo, and OpenUSD Physics in Isaac Lab \[150–152\], connect rigid links via typed joints (revolute/hinge, prismatic/slide, spherical/ball, or format-specific cylindrical and planar mates, with native joint types and parameterizations varying by format) whose local joint frames, anchor offsets, and motion limits (such as scalar bounds \[*q*min*, q*max\] for single-degree-of-freedom joints) govern relative link motion. Tree-structured kinematic chains evaluate each link relative to its parent, whereas closed-loop linkages and industrial CAD mates require auxiliary loop-closure or assembly constraints, as modeled in AutoMate, JoinABLe, ArtiCAD, and MARC \[153–156\]. For the hinged cabinet in Figure 4, expressing the hinge frame in local cabinet coordinates ensures that relocating the carcass carries the door axis coherently, while computing the hinge offset from cabinet width preserves attachment under parametric resizing. Generative and inverse pipelines author these specifications either as declarative XML/USD schemas, as in URDFormer and PhysX- Anything \[157, 158\], or through imperative Python builders: Real2Code derives joint code from reconstructed part geometry \[44\], Code2Worlds-2 compiles generated scenes into MuJoCo `MJCF` \[61\], and RoboBuilder co-designs robotic assemblies from standard parts alongside control programs \[60\].

**Physical properties and execution.** Beyond kinematic limits, dynamic simulation requires

mass–inertia tensors, joint damping and armature parameters, actuator gains, and contact friction or restitution coefficients. Links commonly separate high-resolution visual meshes from convexdecomposed collision hulls generated by tools such as CoACD \[159\]. Simulators including MuJoCo, SAPIEN, and Isaac Lab step these descriptions forward from initial conditions under contact solvers \[150–152\]: two cabinet doors with identical resting geometry and hinge limits diverge dynamically under an applied torque whenever their inertias, damping, or contact tolerances differ.

**Numerical programs and deformable models.** When mechanics extend beyond rigid bodies to elastoplastics, cloth, fluids, or codimensional thin shells, physics programs specify the numerical timestepping operators themselves over particles, Eulerian grids, or tetrahedral meshes. Domain-specific Python compilers including DiffTaichi, NVIDIA Warp, Brax/MJX, and the unified Genesis physics platform \[97, 98, 160, 161\] JIT-compile simulation kernels while exposing automatic differentiation across supported state updates. Related inverse pipelines also build on specialized physics backends: CoDimRecon reconstructs codimensional contact over an IPC solver \[162, 163\], and PhySimCode synthesizes video-grounded simulation scripts in SciPy and PyBullet \[164\].

**Simulation state and rendering.** Coupling physical rollouts to visual synthesis requires binding simulated degrees of freedom back to rendering primitives. While classical pipelines drive mesh transforms, recent neuro-physical representations bridge simulation code directly with 3D Gaussian splats: PhysGaussian embeds continuum material point method (MPM) dynamics onto Gaussian kernels \[165\], SplatSim poses 3DGS visual twins via rigid-body PyBullet states for robot manipulation \[166\], and PhysTalk uses LLMs to synthesize executable particle and SPH proxy code that animates 3DGS scenes interactively \[167\]. Section 2.8 generalizes these bindings to world-state programs combining physical simulation with discrete semantic transitions.

### 2.6 Scene Composition and Interaction Programs

At room, building, traffic, and open-world scales, monolithic shape scripts give way to hierarchical scene composition and event-driven runtime programs that instantiate assets, enforce spatial layout constraints, and bind entities to interactive behaviors.

**Entities and transform hierarchies.** Scene programs vary in the abstraction assigned to each entity: SceneScript emits structured language tokens for architectural walls, openings, and object boxes \[168\], The Scene Language composes hierarchical entity functions carrying semantic class labels and visual identity embeddings \[169\], ArcPro maps building hierarchies into a mesh-generating architectural DSL \[170\], and BIMScript predicts element-level material and condition attributes verified for Revit and `IFC` export \[171\]. Across scene graphs, hierarchical evaluation composes each *p*(*i*)T*p*(*i*) (using column vectors), where T*p*(*i*) entity’s world transform from its parent *p*(*i*) via Tw *i*= Tw is the parent-local homogeneous transform. Parenting a cabinet’s carcass, interior shelf, and hinged door under one root frame ensures they move rigidly when the cabinet is relocated (Figure 5(a)), distinguishing coordinate inheritance from the articulated degrees of freedom in Section 2.5.

**Spatial relations and placement rules.** Scene programs specify spatial arrangements along a spectrum from explicit coordinates to declarative constraint programs. Direct and grammarbased scripts, including LayoutGPT, Procedural Scene Programs, SceneCode, and SpatialGrammar, emit CSS-style numeric placements, bird’s-eye-view grid DSLs, or loop-driven relative offsets over retrieved or procedural assets \[41, 172–174\]: a row of books on a shelf can share a single spacing variable in the shelf’s local frame so resizing or re-evaluating updates the entire row coherently. Conversely, relational and probabilistic DSLs delegate metric grounding to constraint solvers or differentiable optimizers. Infinigen Indoors, aDSL, and LayoutVLM formulate support hierarchies,

## a Scene composition & hierarchy

Tiw = Tp(i)wTip(i) **§2.6**

## Placement & rules

Tip(i)∈ **SE(3)**

## scene

**root (**Tw=I)

R t 0⊤ 1

## support

on(books, shelf)

## clearance

## cabinet

## camera

clear(door.sweep)

## part group

**orbit** TC(φ)

## loop

for k: x\_k=k·Δs

## body

## hinge

## door

## SceneScript · LayoutGPT

## carcass/shelf

**rot** θ(τ)

**+ handle** q

## Scenic · Infinigen Indoors

**Coordinate inheritance paired with declarative spatial constraints**

## b Interaction, clock & camera

u **= clamp(**τ/D**, 0, 1)** **§2.6–2.7**

## smoothstep

θ(τ**)=90°(3**u2**−2**u3)

## click(handle)

t0 **:= clock** τ=t−t0D**=2s**

## LLMR / C# handler

**linear (**K,q) TC(φ**),** φ**=90°·**u

**Orbit** TC(t)

## Dolly / Pan

**Zoom** K(t)

## Render & Ctrl

**Code2Video**

## ChatCam · LAMP

## CinemaTraj

**focal** Δf

**fixed** q & K

**Shared clock** τ **coordinates eased parts, camera rig, & conditioning**

c **Shared time, distinct controls** **§2.7** **Door** θ(τ) **Orbit** φ(τ) **FOV →** q **Top-down plan HUD (inset)**

τ **= 0 s**

τ **= 1 s**

θ**=45°**

q

θ**=0°** φ**=0°**

## orbit arc

## Easing curves

## Angular velocity

**90°**

## °/s

## graph-editor view

**67.5**

**Door** θ

**smoothstep 3**u2**−2**u3

**45**

**Orbit** φ

**linear** u = τ/D

0

**flat keys:** θ′ **= 0**

**0°**

**0°** **0 s** **1 s** **2 s**

**2 s**

τ **= 2 s**

θ**=90°**

q

q

θ**=45°** φ**=45°**

θ**=90°** φ**=90°**

## Spacing

**90°**

φ′ θ′

**every 0.25 s**

θ**: ease in/out** **dense at both ends**

φ**: uniform** **equal 11.25° steps**

τ **= 0, 1, 2 s views**

**Figure 5** Scene composition and time-dependent control. (a) A cabinet hierarchy uses parent-local transforms. (b) A click sets *t*0 for prescribed kinematic tracks. (c) Fixed external views at *τ* = 0*,* 1*,* 2 s show door and camera configurations. The door follows Eq. (10) with *D* = 2 s and *θ*max = 90*◦*. The camera orbits linearly from 0*◦*to 90*◦*around a fixed target q, with fixed intrinsics K. Bottom: normalized easing curves, angular velocities, and angle spacing every 0*.*25 s on the shared clock.

wall alignment, clearance envelopes, and non-overlap objectives solved via simulated annealing or gradient optimization \[175–177\], while in autonomous driving, probabilistic scenario languages such as Scenic define multi-agent traffic distributions compiled into `CARLA` simulation worlds by systems such as ChatScene \[178, 179\].

**Interactive behavior and engine runtimes.** Interactive 3D environments bind scene entities to input callbacks, state machines, and per-frame tick loops across browser and game-engine runtimes. In zero-install Web 3D, imperative Three.js scripts and declarative React Three Fiber (R3F) JSX component trees align naturally with LLM synthesis and localized AST patching, forming the primary runtime substrate in Code3DBench, WorldCoder-Bench, and WorldBench \[180–184\]. In voxel sandboxes and full game engines, agents author reusable Mineflayer JavaScript skills in Voyager \[185\], text-serialized Godot scene trees (.tscn) paired with GDScript gameplay logic in GameDevBench \[186, 187\], Unity C# mixed-reality components in LLMR \[45\], Unreal scene scripts in VoxelCodeBench and Code4Scene \[188, 189\], and causal multi-entity mechanisms in ExeWorldBench \[190\]. For the cabinet example, clicking the handle invokes an event binding that latches a time origin on the door entity and triggers the kinematic tracks of Section 2.7.

### 2.7 Animation and Camera Programs

Animation and camera programs extend spatial descriptions along time *t*, binding object transforms, rig parameters, visibility, and virtual cinematography to explicit temporal schedules or procedural clock functions that either render directly into finished videos or compile spatiotemporal control passes for neural video generators.

**Time-dependent properties.** An animation track associates a target attribute either with discrete keyframes and spline interpolants or with an explicit analytical function of time. For the cabinet in Figure 5, clicking the handle at *t*0 defines a local clock *τ* = *t −t*0 over duration *D \>* 0 and terminal angle *θ*max, with the door’s hinge angle *θ*(*τ*) following a smoothstep trajectory

0*, τ* (︃ (︃ *θ*(*τ*) = *θ*max(3*u*2*−*2*u*3)*,* *u* = min 1*,* max

)︃)︃ (10) *.*

*D*

This kinematic curve decouples opening duration from terminal angle and enforces zero angular velocity at both endpoints ( ̇*θ*(0) = ̇*θ*(*D*) = 0), prescribing motion directly without integrating the torque-and-damping dynamics of Section 2.5. Inside 3D DCC and assembly suites, temporal scripts similarly coordinate keyframe curves, skeletal rigs, and staged dynamic rollouts across DivDynBench and 4DBuildBench (SimWorlds) \[191, 192\].

**Code-to-video synthesis and temporal composition.** Multi-element code-to-video pipelines synchronize concurrent tracks through shared clocks, sequential barriers, and persistent scene checkpoints along two execution paths. Direct symbolic renderers compile code straight into final frames: Code2Video and TheoremExplainAgent translate mathematical topics into executable Python/Manim scripts enforcing spatial anchor layouts and ordered pedagogical transitions \[54, 193\], Qwen-SVG’s CodeVideo track animates keyframed vector groups alongside synchronized codeembedded audio \[109\], and SpriteStage maintains accepted spatial and narrative checkpoints across multi-scene productions so downstream shots inherit upstream state \[194\]. Proxy-mediated codeto-video frameworks instead compile compact visual-program DSLs or 3D/4D scene scripts into deterministic control videos and structural clay proxies consumed by diffusion video renderers, as in Program2Video, VideoCoCo, Coda-DaVinci, and CodeV \[195–198\]. Runtime evaluation semantics depend on statefulness: closed-form expressions defined explicitly in terms of time and fixed inputs permit direct random-access evaluation at any *τ*, whereas stateful physical or interactive simulations typically step forward from an initial or cached checkpoint (§2.5).

**Camera trajectories and scene references.** Virtual cinematography parameterizes a perspective camera via its camera-to-world pose Tw *C*(*t*) *∈*SE(3) and intrinsic matrix K(*t*), separating extrinsic motion (such as an orbit around target q) from optical focal-length changes. Recent camera-as-code frameworks ground shot primitives in scene geometry rather than regressing unconstrained 6-DoF coordinate sequences: ChatCam anchors trajectory segments to scene landmarks \[199\], LAMP defines a motion and camera DSL whose object-relative tracking and orbit operators keep moving subjects framed while projecting 3D bounding-box drafts into control videos for video diffusion \[200\], and CinemaTraj composes atomic shot primitives (orbit, dolly, pan) whose continuous parameters are optimized against scene signed-distance fields to avoid collisions and occlusions \[201\].

### 2.8 World State and Transition Programs

World state and transition programs elevate transient scene scripts into persistent, causally executable environments by maintaining entity identities, physical and nonvisual attributes (such as inventory, ownership, or task phase), and explicit state-evolution rules across long interaction horizons.

**Persistent state and transitions.** The symbolic world state Σ*t* stores the complete latent configuration required to evaluate future actions, including off-screen entities occluded or absent from the current camera frustum. Given action *at*, an executable transition function updates affected attributes, relations, or physics states to yield Σ*t*+1: in Figure 4, executing a take action on key\_1 updates its owner field while preserving its persistent identifier and leaving unrelated entities untouched. Purely symbolic and physics-backed world programs do not require a neural video generator: WorldCoder synthesizes Python transition and reward programs for model-based planning \[47\], while ChronoAgentic, SimWorld Studio, and WorldMirror compile multi-agent physical and Unreal/Blender simulation environments with verification-gated state updates \[202–204\].

**Geometric interfaces and visual observation consistency.** When coupled to neural video renderers (§5.5), an observation compiler Π(Σ*t*) projects selected geometric and semantic slices of the symbolic state into conditioning signals. Programmable World Model binds persistent entities to stateaugmented 3D oriented bounding boxes (OBBs) compiled into pixel-aligned renderer controls \[99\], whereas Code World Model (CodeWM) and CodeWM 2.0 separate executable world state from visual state, compiling structural proxy videos paired with structured text and appearance references to condition long-horizon video synthesis alongside prior visual history \[58, 64\]. Section 5.5 provides a concrete code-world-model instantiation of this separation in Eq. (22). Extending persistence across long camera absences, Eidetic Code World Model anchors an executable geometric proxy alongside a 3D Gaussian appearance memory within a shared metric frame so revisited regions retain fine visual detail \[205\]. The granularity of Π(Σ*t*) governs a core representational trade-off: coarse OBB or proxy-video interfaces reduce the geometric detail that transition code must author and update while delegating fine shape and texture completion to the video generator, whereas finer structural drafts can improve geometric adherence at the cost of coding complexity and reduced appearance fidelity \[206\]. Consequently, transition correctness and visual consistency require separate checks (§7.3): a valid state update may still produce an inconsistent observation, while visually plausible frames do not establish that the underlying state evolved correctly.

## 3 Generation, Reconstruction, and Editing

While Section 2 categorizes the executable representations used to describe digital worlds, this section examines how existing methods generate and modify such representations. Sections 3.1–3.3 focus on synthesizing executable programs for 3D objects and scenes. Section 3.3 also covers related methods that directly recover structured CAD geometry, such as boundary representations (B-reps). The three sections are organized by input: natural-language descriptions (§3.1), 2D images and drawings (§3.2), and 3D observations (§3.3). Video adds temporal evidence, such as part motion and physical interactions, for reconstructing executable scenes and simulation models (§3.4). Interactive editing applies a requested change to an individual asset or program (§3.5). At the collection level, program refactoring captures recurring patterns in existing code, and library learning can also induce reusable abstractions from geometry or design examples (§3.6).

### 3.1 Text-to-Code Generation

A text prompt can name the parts of an object or specify which objects should stand next to one another in a room. To build a 3D model from such a description, the program must assign dimensions to the parts or positions to the objects.

**Object-level programs.** A request for a four-legged oak desk with three drawers specifies the parts and their number but leaves the program to choose the leg lengths, the drawer widths, and where

**Table 4** Cross-axis design synthesis linking the six generation, reconstruction, editing, and refactoring formulations (§3) to their dominant source of ambiguity, target representations (§2), learning/agentic recipes (§4–§5), and open technical bottlenecks. Formulations are grouped into static synthesis, dynamic reconstruction, and stateful editing/abstraction; representative target icons match Tables 7–8 (

scenes/meshes,

URDF/MJCF,

articulated assets,

CAD,

material/shader graphs,

executable worlds/video, E programs/libraries).

*Task formulation, evidence, and ambiguity (§3)* *Target representation (§2)* *Methods & bottlenecks (§4–§5)*

**Formulation** **Input evidence** *x* **Dominant** **Targets Program output /** **Effective method** **Central unresolved** **ambiguity** **transformation** **recipe** **bottleneck**

**Static synthesis and inverse reconstruction (§3.1–§3.3)** *Inferring executable programs from language, 2D observations, or 3D geometry* **Text-to-Code Gen.** Natural-language (§3.1) descriptions of objects or scenes

Unspecified dimensions and spatial relations

CAD scripts, material graphs, and scene programs

Code generation, execution feedback, and layout optimization

Choosing dimensions and placements that satisfy the stated requirements. **Image-to-Code** Engineering **Gen.** (§3.2) drawings, sketches, renders, and photos

CAD programs, shader graphs, and scene layout programs

Image-conditioned decoding, geometric verification, and inverse rendering

Inferring hidden geometry and separating reflectance from lighting. **3D Shape-to-Code** Point clouds, **Gen.** (§3.3) meshes, and B-rep solids

Depth, occlusion, and unknown lighting

Different programs can produce the same geometry

Recovering part and scene relations that support the intended edits.

CSG trees, CAD scripts, URDF models, and scene layout commands

Program decoding, parameter fitting, and geometry-guided search

**Dynamic and temporal reconstruction (§3.4)** *Recovering articulation, scene layout, and physical parameters from video* **Video & Real2Sim** Camera **Recon.** (§3.4) walkthroughs, scans, interaction videos

Scene coverage, joint motion, physical parameters

Identifying inertia and friction from limited observations.

Multiview reconstruction, joint fitting, physics calibration

Layout commands, articulated assets, executable worlds

**Stateful editing and collection-level abstraction (§3.5–§3.6)** *Modifying existing programs and inducing reusable parametric libraries* **Interactive Editing** Base program *P*0 (§3.5) and text, image, or viewport edit

E Updated program, assembly tree, or feature history

Edit scope and dependent geometry

## Library Learning

E Parametric macros and function libraries

Abstraction granularity and reuse

Existing programs, (§3.6) geometry, or design examples

Preserving design constraints and boundary references.

Feature infilling, constrained manipulation, edit propagation

Preserving meaningful edit controls across instances.

Program compression, grammar induction, LLM proposals

the drawers sit beneath the desktop. Text2CAD \[207\] and CAD-Llama \[208\] predict CAD operation sequences from text, whereas Text-to-CadQuery \[126\] emits CadQuery scripts, CADFS \[128\] outputs FeatureScript, and GOPR-CAD \[209\] builds an intermediate operation graph for deterministic compilation. Valid syntax still leaves editable parametric structure unguaranteed. Intent2CAD \[210\] trains on CadQuery programs with parameter reuse and geometric relations, while Arko-T \[211\] organizes normalization and execution supervision around design states to retain parameters, features, and operations. Even a desk program that runs successfully can produce only two of the three requested drawers. During training, CAD-Coder \[49\] uses Chamfer distance to a reference shape and code format as rewards. At inference, Haag et al. \[212\] select a CAD candidate by comparing its geometry or topology with that of the other candidates. Query2CAD \[213\] revises macros from rendered views, CADCodeVerify \[214\] checks views against the prompt, and CADSmith \[56\] also measures dimensions and volume. Physical checks range from finite-element analysis \[57\] to reversing unstable brick placements in BrickGPT \[215\].

In Blender, Python scripts construct part hierarchies and mesh modifiers while shader nodes define surface appearance. Under text-only prompting over this broad API, BlenderLLM \[216\] adapts code models via self-improvement, whereas BlenderRAG \[217\] supplements prompts with retrieved descriptions, code, and renders. LL3M \[218\] and ShapeCraft \[219\] organize multi-part Blender geometry by separating structural planning from part-level coding, contrasting with direct mesh

generators such as MeshLLM \[220\] that autoregressively emit text-serialized vertices and faces. For the surface appearance of these assets, Hu et al. \[221\] and Material Apprentice \[222\] generate procedural material graphs from text to define surface reflectance.

**Scene-level programs.** When the description expands from a desk to a furnished study, the program must also place the desk, chair, and bookshelves in relation to one another. SpatialGrammar \[174\] describes indoor layouts with a spatial grammar, while BuildingBlock \[223\] represents building structure with hierarchical JSON rules. Other pipelines realize layouts through external assets or procedural backends. SceneTeller \[224\] assembles rooms via CAD asset retrieval, whereas Holodeck \[225\] optimizes the placement of its retrieved assets by separating spatial planning from execution. Sharing this planning-and-execution split, AnyHome \[226\] generates structured home layouts and 3D-GPT \[40\] invokes procedural modeling tools. CityCraft \[227\] and WorldCraft \[228\] extend planned layout generation to city and world scales.

Text descriptions often leave fine-grained spatial relations and visual coherence under-specified. Architect \[229\] introduces inpainted views as intermediate visual observations and lifts them into 3D layouts, whereas SceneCraft \[230\] and SceneWeaver \[231\] refine executed scenes through scene-level feedback. Across room and asset scales, SceneCode \[173\] executes and repairs individual object programs within a layout. Interactive scene programs also specify how environments evolve over time or respond to actions. SAGE \[232\] generates simulation environments for specified robot manipulation tasks, LLMR \[45\] generates interactive worlds, and ChronoAgentic \[202\] produces physics simulation scripts.

### 3.2 Image-to-Code Generation

Several desk designs or room layouts can satisfy the same text description. Given a drawing or photograph, a reconstructed model must also match the part outlines, surface appearance, or relative object positions visible in the image. Two models can look identical from that viewpoint yet differ in the regions hidden from view.

**Object-level programs.** Engineering drawings can show the same part or assembly in aligned orthographic views. Where present, dimension annotations provide additional constraints on its geometry. From pre-vectorized inputs, models translate 2D vector primitives into parametric CAD operations \[233\] or reconstruct plank-assembly programs from incomplete three-view drawings \[134\]. Directly from raster drawings, decoders map dimensioned orthographic views to CadQuery scripts \[51\], lift unannotated freehand views into sketch-and-extrude sequences \[234\], or synthesize industrial parametric scripts from single or multiple views \[235\]. Unlike engineering drawings, renderings and photographs show shaded shapes without explicit dimensions or aligned projections. Native CAD predictors map 2D views to sketches and 3D modeling commands \[236\], decode editable parametric sequences \[237\], or use a VLM to predict discrete command structures from which TrAssembler estimates continuous geometric parameters \[238\]. Script generators instead emit executable code, producing CadQuery Python from 2D views or text-and-image pairs with depth and mask supervision \[239, 240\] or Blender scripts from single views \[241\]. Image-conditioned script generation also leverages training data curated with geometric feedback \[242\] and rendering-to- Python construction plans \[243\]. Beyond mechanical parts, Code-Any-Shape decodes general objects from a single image into a unified Blender-executed geometry language in one forward pass, matching render-and-compare agents at about 1/200 of their cost \[141\]. Distinct from direct photo-to-CAD inference, RECAD generates user-editable intermediate raster sketches conditioned on extrusion boxes to anchor CAD modeling \[244\].

Procedural models can describe both the shape of an object and the appearance of its surface. To recover shape, methods fit yarn parameters to a sample image \[245\] or a crop model to depth estimated from multiple views \[246\]. Architectural methods fit grammar snippets to building sketches \[247\] or infer a CGA facade grammar from one photograph \[248\]. To recover surface appearance, methods fit material templates to images \[144\], approximate material nodes with differentiable proxies \[249\], or estimate discrete and continuous parameters by sampling \[250\] or mixed-integer optimization \[251\]. OneNoise models spatial variation with a noise node \[252\]. Other methods decompose reflectance maps into procedural materials and masks \[253\], or synthesize executable Blender shader code from a material image \[143\].

**Scene-level programs.** A room photograph also shows where furniture stands relative to walls and other objects. Top-down views translate directly into executable Blender room code \[254\], whereas sparse uncalibrated views constrain asset-grounded scene programs \[255\]. From a single image, layout predictors emit renderable compositional programs \[256\] or hybrid representations combining symbolic programs, semantic words, and visual embeddings \[169\]. Thinking in Blender \[257\] refines the scene program in stages, while LEGO-Anything \[258\] iteratively revises Blender code using feedback from the assembled scene and its renderings. To match the appearance of the furnished room, PhotoScene fits materials and lighting using roughly aligned CAD geometry \[259\]. PSDR- Room retrieves assets from a single photograph and jointly fits their poses, procedural materials, and lighting \[260\].

**3.3** **3D Shape-to-Code Generation**

Point clouds, voxels, meshes, and boundary representations (B-reps) provide 3D geometry directly. Different programs can produce the same shape. For example, two programs can generate identical desks even if one computes the leg positions from the tabletop dimensions and the other assigns fixed coordinates. The task is to recover an editable program *P* that reproduces the observed geometry *G*obs as closely as possible.

**Object-level programs.** One way to describe a solid is to record which primitives are combined by union, intersection, or difference, and in what order. These operations form a constructive solid geometry (CSG) tree. InverseCSG \[261\] synthesizes such trees, while CSGNet \[28\] learns to predict a construction program from a shape. Using shape supervision, UCSG-Net, CAPRI- Net, and D2CSG learn primitive assemblies or CSG structures \[31, 262, 263\], while CSG-Stump standardizes the Boolean structure \[118\]. SweepNet instead models swept planar profiles \[264\]. For broader 3D programs, PLAD trains with pseudo-labels \[265\], and SIRI rewrites candidate programs \[266\]. Mechanical parts can also be described by features such as extrusions. From B-reps, zone graphs search for sketch-and-extrude sequences \[267\], whereas Brep2Seq decodes construction sequences \[121\]. From voxels, Editable Prismatic CAD operates on rounded voxels \[268\], and SECAD-Net predicts sketch-extrude solids \[132\]. From points, Point2CAD recovers geometric boundaries and topology \[269\], while ExtrudeNet infers extrusions \[270\].

Direct CAD predictors map inputs straight to operation sequences or scripts. From point clouds, CAD-SIGNet and TransCAD predict CAD operations \[271, 272\], whereas CAD-Recode outputs CadQuery programs \[43\]. CAD-MLLM extends direct prediction to multimodal inputs \[273\]. During training, Cadrille applies reinforcement learning \[50\], and PLLM uses pseudo-labels on unannotated shapes \[274\].

Other CAD methods evaluate and compare candidate operations during incremental construction. CADFit fits candidate operations \[275\], while StepCAD searches candidate actions by geometric

overlap \[276\]. CADENA compares intermediate and target geometry at every step \[277\], and CADFather assesses alternatives using modeling tools alongside rendered views \[278\].

Editable asset methods either parameterize given templates or synthesize part scripts. GeoCode predicts interpretable shape parameters \[135\], whereas PyTorchGeoNodes searches and optimizes parameters of given shape programs \[95\]. MeshCoder and PartPO generate structured programs with editable parts \[52, 279\], and ArcPro recovers a single building as a hierarchical architectural program from sparse points \[170\]. Identifying parts and their relationships involves part segmentation \[280\], motion-part analysis \[281\], and CAD mating prediction \[153, 154\]. For executable articulation, URDF- Anything recovers links and joints from point clouds and text prompts \[282\]. In ArtiWorld \[283\], a scene description first supplies candidate objects and asset IDs, and Arti4URDF pairs sampled points from each retrieved 3D asset with a structured text prompt to generate its URDF.

**Scene-level programs.** For an articulated object, a program records how joints connect its parts. At building scale, a program can describe how walls and openings divide space into rooms and connect them. The geometry-only branch of SceneScript \[168\] maps a semi-dense point cloud to parametric commands for walls, openings, and object boxes. SpatialLM translates indoor point clouds into Python descriptions of structural elements and labeled oriented object boxes \[284\]. For BIM import, BIMScript projects image features onto indoor point clouds to generate parametric commands describing element layout, material, and condition \[171\]. At city scale, Demir and Aliaga recover a procedural grammar from existing 3D urban geometry in Guided Proceduralization \[285\].

### 3.4 Video-to-Code and Real2Sim Reconstruction

Camera walkthroughs and interaction recordings provide different evidence for reconstructing executable models. A walkthrough exposes stationary geometry from multiple viewpoints. An interaction adds observations of how parts move relative to one another and how the scene responds to actions. These inputs support outputs ranging from architectural layout commands to articulated assets and runnable simulations. For articulated objects and scenes with physical dynamics, an executable model can encode how parts move and interact, allowing the reconstructed system to be simulated under new actions.

- **Scene and part reconstruction from observations of static environments:** For mechanical inspection videos with human-derived camera motion, VidCADeau recovers executable CadQuery programs via pose-conditioned multiview retrieval and counterfactual program-edit supervision \[286\]. At indoor scale, SceneScript decodes architectural layout commands from semi-dense point clouds obtained from Aria visual inertial SLAM \[168\]. HoloScene reconstructs an interactive scene graph from posed views of a static indoor scene. CoDimRecon uses multiview RGB to construct editable scenes with rigid, articulated, and deformable assets, and NeoWorld-3 represents scenes reconstructed from images as editable programs \[163, 287, 288\]. In Real2Sim workflows, RialTo turns scans into USD twins with joints specified through a graphical interface. ACDC constructs a distribution of digital cousins with affordances similar to those of the observed scene \[289, 290\].

- **Articulation from appearance and observed motion:** Static observations support articulation inference through part geometry and learned priors. URDFormer predicts articulated scenes from images, while Real2Code predicts joint code from reconstructed parts \[44, 157\]. SINGAPO, PhysX-Anything, and URDF-Anything+ construct articulated assets from a single image \[158, 291, 292\]. TelePhysica constructs executable physical scenes from a photograph, and MARC represents closed chains and coupled joints through an executable kinematic graph

\[156, 293\]. When different joint configurations are observed, part motion provides additional evidence for the joint model. Ditto estimates part geometry and articulation from observations before and after interaction \[294\]. Articulate-Anything can condition its synthesis of `URDF` assets on video, while Track, Articulate, Act fits a dominant joint from tracked points in a monocular interaction video and instantiates the asset in MuJoCo \[295, 296\]. At scene scale, WorldMirror reconstructs executable world programs from robot demonstrations \[204\].

- **Dynamics from interactions and measurements:** Observed motion constrains the physical models that can explain an interaction. The available excitation and measurements determine which parameters, such as inertia and friction, can be identified (motivating active probing in §9.7). ∆ynamics converts monocular video of rigid bodies into structured scene descriptions for physics simulation \[297\]. PhysTwin fits a spring and mass model to multiview RGB-D recordings of deformable objects in interaction \[298\]. PhySimCode frames this problem as a benchmark task that asks models to infer dynamics from video and express them in executable Python \[164\]. When a simulator is already available, RealSimLoop uses visual feedback to update material properties online, while RoboBuilder uses physical measurements and videos of trials to refine the simulator during robot design \[60, 299\].

### 3.5 Interactive Code Editing and Co-Creation

Interactive editing applies a requested change to an existing asset or program. The request can be specified through a text instruction, a target view, or direct manipulation. In program editing, the task maps a source program *P*0 and an edit request ∆*x* to a revised program *P*1. When the source program encodes construction dependencies, the runtime can recompute dependent geometry after a parameter change. For example, widening a shelf can reposition its supports while preserving their thickness.

1. **Editing features and scene state:** StructEdit represents edits as geometric and structural changes in a part hierarchy \[300\]. In feature-based CAD, CAD-Editor locates and fills the region to change in a feature sequence, FlexCAD completes masked fields at a specified construction hierarchy level, and LLM4CAD-Editor expresses functional, operation, and parameter edits in a CAD DSL \[301–303\]. BlenderFORGE, BlenderAlchemy, and VIGA apply edits to an existing Blender scene, while IterCAD supports successive edits to a parametric CAD model \[42, 53, 55, 304\]. Edit-As-Act translates a requested scene change into goal predicates and plans actions with explicit preconditions and effects \[305\]. 2. **Direct manipulation and iterative design:** Visual CGA editing maps viewport selections to grammar elements, and bidirectional CAD maps geometric drags to parameter updates under constraints \[306, 307\]. Treellis couples viewport selections to an editable assembly tree, and Req2CAD uses a selected work surface to guide the creation of the next component \[308, 309\]. AgenticCADedit applies successive edits to a persistent CAD model so that each step builds on the current model state \[11\]. 3. **Creating and transferring editable structure:** ParSEL generates a parameterized editing program from a segmented mesh and a text request, then propagates the edit to dependent parts to preserve geometric relations \[310\]. Reverse parametrization recovers an editable model from a history-free STEP solid \[311\]. Given recorded construction dependencies, CADIR reconstructs editable feature histories in supported CAD backends \[130\].

### 3.6 Program Refactoring and Library Learning

A reusable library captures structure shared across designs and exposes parameters that control how it varies. Corpus refactoring starts from existing programs *{Pi}N* *i*=1and produces a library *L*lib together with programs rewritten to call it. A minimum description length (MDL) formulation balances the cost of the library against the cost of expressing the corpus with it.

DL(*L*lib) + min (*L*lib) *}* *L*lib*, {P* *i*

*EL*lib(*P*(*L*lib) (︂ )︂ s.t. dist )*, E*(*Pi*) *≤ϵ* *∀i.* *i*

*N* ∑︂

*P*(*L*lib) )︂ (︂ DL *| L*lib *i* *i*=1

(11)

Here *EL*lib executes the rewritten program with the library in scope. The discrepancy dist specifies which properties of the executed outputs are preserved within tolerance *ϵ*. A library can expose shared geometric relations as parameters. For example, one spacing parameter can control several repeated elements while their individual dimensions remain independently adjustable.

1. **Rewriting existing programs:** Szalinski recovers loops and other compact structure within individual CSG programs. ShapeMOD extracts macros that capture repeated command sequences and parameter relationships across shape programs. DreamCoder shows how library induction can be coupled with learning to recognize solutions for subsequent synthesis tasks \[33, 119, 312\]. 2. **Inducing abstractions from examples:** Inverse facade modeling recovers split grammars from layouts. ShapeCoder jointly infers programs and a library from collections of geometric primitives \[24, 25, 313\]. SceneMotifCoder generalizes example layouts into reusable arrangement programs \[314\]. ShapeLib uses design descriptions to propose functions, validates them on seed shapes, and trains recognizers to express further shapes with those functions \[315\]. A curated library such as ProcFunc exposes similar reusable interfaces for Blender workflows \[140\]. Beyond single-asset macros, Adversarial Procedural Modeling pairs generator and discriminator coding agents with line-level provenance tracking to learn probabilistic procedural programs that sample multi-story building interiors evaluated against reference statistics and spatial constraints \[138\]. Section 5.3 discusses how agents use libraries during execution.

## 4 Learning and Optimization

Synthesizing an executable visual or 3D program *P*(*S, θ*) whose compiled output *E*(*P*(*S, θ*)) = (*G, M,* Σ) in Section 1.2 satisfies a multimodal specification *x* across the representations of Section 2

and tasks of Section 3 requires overcoming two structural barriers: coupling discrete symbolic structure *S* with continuous parameters *θ ∈*R*d*across an executor without analytical gradients, and execution equivalence in which distinct valid programs compile to identical outputs under the deterministic host *E*. As organized in Figure 6 and Table 5, learning, post-training optimization, and inference methods address these barriers according to how domain priors, execution feedback, and search enter training or test-time computation. First, Section 4.1 builds foundation backbones through domain continual pretraining and trace mid-training, multimodal geometric and visual encoding *E*(*x*), and continuous coordinate parameterization. Second, Section 4.2 adapts these backbones to target program distributions via supervised fine-tuning and execution-filtered trajectory distillation while retaining fast single-pass decoding. Third, moving beyond token-level imitation, Section 4.3 examines post-training optimization across autoregressive RLVR and preference alignment, diffusion and flow-matching trajectory RL, and training-free model merging or representation steering. Fourth,

**Input / target** **Policy / operator** **Program / latent** **Executor / verifier**

**§4.1 Pretraining & Multimodal Encoding** **1-pass**

## Code & traces

## Adapter & LM

(S, θ**) heads**

E(x**) + priors**

## bins · flow

**3D & views** x

## Signal

**Continual/trace LM · adapters** E(x**) ·** θ **heads**

**§4.3 Autoregressive RLVR & Preference** **1-pass**

**Policy** πφ​

**Sandbox** E

**Rollouts {**Pi**​}**

## IoU · render

## group / pairs

## PPO·DPO·GRPO

**Verifiable reward / adv.** Âi​

## Signal

**Clipped PPO, offline DPO & group-relative GRPO**

**§4.3 Beyond-RL Merging & Steering** **0 rollouts**

**Models {**φk**​}**

## Subspace op

**Adapted** φ\*​

Δφk**​ ·** hl**​+**γvl​

**0-grad pass**

**Hidden** hl​

## Signal

## Task/null-space weight merge & activation shifts

**§4.4 Symbolic & Execution-Guided Search** K–BD​

## SMC / Tree

**Cand. (**S, θ)

**Live Exec.** E

## AST / prefix

**IoU ·** |P|

## e-graph · MCTS

**Pruning,** P′≡P **& consensus**

## Signal

## RJMCMC/SMC, e-graph saturation & bilevel search

**§4.2 Supervised SFT & Distillation** **1-pass**

**Decoder** πφ​

**Program** P

## Pairs / traces

## ref or pseudo

## token / span

## script / edit

**Offline** E **filter (distillation)**

## Signal

## Token/span MLE & execution-filtered self-labels

**§4.3 Diffusion & Flow Trajectory RL** Tden**​ steps**

**MDP** pφ​

**Noise** zTden​

**Clean** z0​

**Score** R

## prior

## SDE / mask

θ **/ scene**

**3D · KL**

## Trajectory credit update

## Signal

**Reverse-denoising MDP (**∇R**, Diff-DPO, Flow-GRPO)**

**§4.4 Differentiable & Surrogate Fit** K **steps**

**Diff. / Proxy** E~​

**Params** θ

**Target** x

**fixed** S

## render · SDF

**loss** Lfit​

**Gradient step −**η∇θ​Lfit​

## Signal

**Gradient descent via diff. engines, SDFs or proxies**

**§5 Closed-Loop Agents & World Models** Nrev**​ turns**

**Edit / Act** ΔPt​

## Agent / CWM

**Live Engine** E

**patch + §4.4**

**§4.1–4.3 + state**

## CAD · bpy · sim

**Tracebacks · VLM views · state** ot​

## Signal

**Multi-turn MCP tool calls, VLM critique & probes**

**Figure 6** Overview of learning, post-training optimization, search, and runtime paradigms in 3D coding (§4– §5), spanning foundation pretraining and multimodal encoding (§4.1), supervised fine-tuning and distillation (§4.2), autoregressive RLVR/preference alignment, diffusion/flow trajectory RL, and training-free model merging or steering (§4.3), differentiable/surrogate and symbolic/execution-guided search (§4.4), and closedloop agents and Code World Models (§5); practical pipelines routinely stack these stages and compose them at runtime. Solid forward arrows trace multimodal encoding, parameter adaptation, or candidate emission, while return tracks contrast offline filtering and training-time RL updates (dashed teal), inner-loop gradient or symbolic search feedback (gold), and online multi-turn runtime critique (purple).

complementing amortized policy learning, Section 4.4 embeds differentiable relaxations, neural surrogates, and symbolic or execution-guided search directly into solver-in-the-loop fitting and refactoring. Practical pipelines routinely stack these stages and compose trained generators or inner-loop solvers inside the closed-loop coding agents and Code World Models of Section 5.

### 4.1 Code Pretraining and Multimodal Encoding

Modern 3D coding models initialize from source-code foundation models rather than training closed-vocabulary parsers from scratch, inheriting syntactic fluency, procedural control flow such as for-loops and helper functions, and general spatial priors. Adapting a text-only code backbone to emit programs compiling under Eq. (1) addresses three architectural axes: continual pretraining and trace mid-training for domain APIs, multimodal encoding *E*(*x*) for non-textual conditioning, and coordinate parameterization linking symbolic structure *S* to continuous parameters *θ ∈*R*d*.

**Domain continual pretraining and trace mid-training.** Standard code corpora rarely cover parametric CAD idioms, feature dependencies, or host-kernel semantics. To bridge this gap before task tuning, CAD-Llama adapts code models on hierarchically structured parametric CAD code prior to instruction tuning \[208\]. Moving beyond static scripts, CWM mid-trains code models

**Table 5** Comparison of learning, post-training optimization, and inference paradigms for 3D coding (§4–§5) across four overarching workflows ( , , , ) by executor role, optimization signal, inference budget, strengths, bottlenecks, and representative systems. Host icons reuse the notation of Tables 7–8 (

Blender, 6 SVG, \_ traces,

meshes, ú scenes,

CAD,  CAD tokens,

bricks, Ð DSLs/code, J MCP,

materials,

video/worlds); bars mark relative inference cost ( single-pass, iterative steps/turns, combinatorial search).

*Paradigm & domains (§4–§5)* *Execution coupling, signal, and cost* *Trade-offs & representative systems*

## Paradigm / Hosts Executor /

**Optimization /** **Inference** **Core strength** **Characteristic** **Representative** **Sub-regime** **verifier role** **adaptation signal** **budget** **bottleneck** **systems**

**Pretraining, Supervised Fine-Tuning, and Distillation (§4.1–§4.2)** *Multimodal priors and execution-filtered imitation*

## 1 Pretraining & Multimodal

\_ Offline code & Continual LM, adapters *E*(*x*) & trace corpora quantization/flow heads

**Encoding** (§4.1)

## 2 Conditional SFT



6 Token MLE *L*SFT None at train (Eq. 14) or masked or test time span infilling

(§4.2)

## 3 Trajectory Distillation & Self-Labeling

MLE on validated synthetic pairs, rewrites, or teacher traces

Offline execution filtering

(§4.2)

*O*(1) Transfers code pass fluency; links 3D/visual inputs to *θ*

CAD-Llama, CWM, CAD-Recode, CAD-MLLM, Img2CAD

Unverified syntax; discretization vs. precision trade-off

*O*(1) Fast single-pass pass batched decoding; initializes RL & agents

Exposure bias; penalizes geometrically equivalent ASTs

DeepCAD, Text2CAD, MeshCoder, FlexCAD, OmniSVG

*O*(1) Relieves pass human-code scarcity; distills multi-turn traces

Zero-to-CAD, BlenderLLM, PLAD, SIRI, PLLM, GIFT

Capped by teacher/filter diversity; retains token MLE

**Reinforcement Learning and Post-Training Optimization (§4.3)** *Verifiable RL, denoising trajectory RL, and subspace adaptation*

## 4 Autoregressive RLVR &

6 Training sandbox rollouts (*E*) or pairs

PPO, offline DPO, or critic-free GRPO (Eqs. 16–18)

**Preference** (§4.3)

## 5 Diffusion & Flow Trajectory RL

ú Step or terminal spatial/mesh scorers

Denoising MDP (Eq. 19), 3D reward, or asset DPO

(§4.3)

## 6 Beyond-RL Merging &

Ð

None (gradient-free

Task-vector / null-space merging

**Steering** (§4.3)

*O*(1) Aligns policy pass with kernel compile, solid/part IoU & renders

CSGNet, CAD-Coder, cadrille, PartPO, Reason-SVG, MesaTask

Static-IoU reward hacking yields hardcoded scripts

*O*(*T*den) Aligns continuous *θ*, meshes & steps layouts without exact *pϕ*(*z*0)

Step credit variance; SDE rollout & memory cost

DreamReward, DreamDPO, Nabla-R2D3, Flow-GRPO, Flow3D-Pro

*S*3, VLM-Merge, Code-Merge,

*O*(1) Fuses specialists, pass curbs CoT &

Needs shared base or linear

Code-Steer, VLM-3DTopo

**Differentiable Optimization and Symbolic Search (§4.4)** *Solver-in-the-loop fitting, equivalence rewriting, and hybrid search*

## 7 Differentiable & Surrogate Fit

Gradient *∇θL*fit Diff. engine or neural proxy  ̃*E* (Eq. 20) or smooth SDF relaxation

(§4.4)

## 8 Probabilistic & Equivalence

Ð Exact evaluator *E* or rewrite rules

RJMCMC / SMC sampling or e-graph saturation with *|P|*

**Search** (§4.4)

## 9 Hybrid & Execution-Guided

Live kernel *E* or physics-guided sampling

Bilevel fit, physics-guided diffusion, SAT/MCTS, or consensus

**Search** (§4.4)

*O*(*K*) High continuous steps metric precision; self-supervised parsing

Local minima under wrong topology *S*; proxy gap

MATch, LayoutVLM, UCSG-Net, SECAD-Net, SweepNet

*O*(*K*)– *O*(*BD*) evals

Multimodal posteriors; exact loop & CAD refactoring

Combinatorial explosion on deep unrestricted ASTs

Metropolis, SMC-Proc, Szalinski, CarpentryCompiler

*O*(*K*)– *O*(*BD*) evals

Enforces validity; couples structure & metric repair

High per-shape latency from repeated kernel calls

PyTorchGeoNodes, PhyScene, CADFit, StepCAD, BrickGPT, CAD-Consensus

**Closed-Loop Runtime Agents and Code World Models (§5)** *Interactive tool-mediated repair and persistent world simulation*

## 10 Multi-Turn Agents & World

J

Online MCP / sandbox session

Tracebacks, VLM critiques, B-rep/FEA & world probes

**Models** (§5)

*O*(*N*rev) Iterative bug turns repair; persistent causal world state

Multi-turn tool/render latency; retries can regress semantics

CADCodeVerify, CADSmith, VIGA, Code2Video, CodeWM

on interpreter execution traces and multi-turn agent interactions to internalize operational state transitions, with long-horizon state tracking examined in Section 5.5 \[316\]. Continual and trace adaptation improve syntactic validity yet remain text-only without cross-modal encoders.

**Multimodal geometric and visual encoding.** Conditioning code generation on observed geometry *G*obs, drawings, or images requires projecting active modalities Ω(*x*) *⊆{*txt*,* img*,* 3D*}* into token embeddings via modality encoders *fm* and adapters *gm*:

\[︁*gm* )︁\]︁ (︁*fm*(*xm*) *E*(*x*) =

Ω(*x*) *⊆{*txt*,* img*,* 3D*}.* (12) *m∈*Ω(*x*)*,*

On point-cloud inputs *G*obs, CAD-Recode jointly trains a lightweight projector *g*3D with a code decoder for CadQuery scripts, MeshCoder maps point features to structured mesh programs, and CAD-SIGNet applies sketch-instance-guided attention \[43, 271, 279\]. Across multiple modalities, CAD-MLLM freezes encoders *fm* and trains projectors *gm* with LoRA adapters as modalities expand, while UniCAD-MLLM combines multimodal CadQuery generation with CAD question answering \[273, 332\]. Vision–language encoders *f*img likewise ground image-conditioned CAD, vector, and shader synthesis in OpenECAD, StarVector, VLMaterial, and OmniSVG \[105, 107, 143, 236\].

**Continuous coordinate parameterization.** Executing *P*(*S, θ*) in Eq. (1) couples discrete structure *S* with continuous parameters *θ ∈*R*d*, motivating the conditional factorization:

)︁*· π*param )︁= *π*struct (︁*θ | S, E*(*x*) )︁*.* (︁*P*(*S, θ*) *| x* (︁*S | E*(*x*) (13) *πϕ* *ϕ* *ϕ*

Fixed-grid quantization folds both factors into one discrete vocabulary via uniform coordinate bins in DeepCAD and Text2CAD or coarse spatial intervals in SceneScript, trading sub-bin accuracy for simple token likelihoods \[37, 168, 207\]. Factorized continuous branches retain explicit parameter regression: Img2CAD generates continuous attributes via flow matching after predicting structure, TransCAD hierarchically decodes histories while refining quantized sketch coordinates, and GeoFusion- CAD models parametric states via structure-aware diffusion \[124, 238, 272\]. Conversely, Text-to- CadQuery emits numeric literals directly as code tokens \[126\]. These choices govern sequence tractability, metric precision, and compatibility with continuous post-training in Section 4.3.

### 4.2 Supervised Fine-Tuning and Distillation

Given a pretrained multimodal backbone and encoding *E*(*x*) from Section 4.1, supervised adaptation aligns policy weights *πϕ*(*P | x*) with target program distributions while preserving batched single-pass decoding. This stage comprises two regimes: direct supervision over curated structures, paired scripts, or edit spans, and offline execution-filtered distillation or self-labeling that expands training targets when human-authored scripts are scarce.

**Unconditional priors and conditional SFT.** Unconditional generative models learn structural priors *p*(*P*) over part hierarchies in GRASS and StructureNet, constrained sketches in SketchGen, Vitruvion, and engineering sketch models, CAD histories in DeepCAD, SkexGen, and HNC, and material graphs in MatFormer \[27, 37–39, 100, 101, 110, 120, 142, 333\], while ProcTHOR supplies procedural room layouts for embodied training \[334\]. Conditional SFT trains *πϕ*(*P | x*) on full programs or localized edits (*P*0*,* ∆*x*) *↦→P*1 across text-to-CAD histories in Text2CAD, two-stage textand image-conditioned FeatureScript adaptation in CADFS, multi-task industrial CadQuery corpora in IndustryForge-27B, point-cloud scripts in CAD-Recode and MeshCoder, and masked hierarchy edits in FlexCAD \[43, 128, 207, 235, 279, 302\]. For a reference token sequence *y∗*= (*y*1*, . . . , yL*) and

encoding *E*(*x*), teacher-forced maximum likelihood minimizes:

\[︂*L* *L*SFT(*ϕ*) = *−*E(*x,y∗*) ∑︂

)︁\]︂ (︁*yk | y\<k, E*(*x*) log *πϕ* (14) *.* *k*=1

Because Eq. (14) avoids host execution during updates, it scales readily and yields the reference policy *π*ref for Sections 4.3 and 5.

**Trajectory distillation and iterative self-labeling.** To relieve human-code scarcity while retaining Eq. (14), distillation pipelines invoke *E* offline to filter candidatesˆ*P* from a teacher or prior policy *π*teach using an execution-grounded score *sE*( ˆ*P, x*):

{︁(ˆ*x,* ˆ*P*) ⃓⃓ˆ*P ∼π*teach(*· | x*)*, sE*( ˆ*P, x*) *≥τ*filt }︁*,* *D*filt = (15)

where *τ*filt thresholds compilation validity, geometric overlap, or visual alignment, and ˆ*x* is either the original prompt *x* or an observation rendered from *E*(ˆ*P*). Zero-to-CAD and BlenderLLM apply visual and geometric verification to retain valid CadQuery and Blender scripts \[216, 317\], whereas BlenderFORGE and GAMEGO distill offline multi-turn editing and game-development trajectories \[53, 335\]. From unlabeled shapes, PLAD retrains parsers on shape–program pseudolabels pairing inferred scripts with executed outputs *E*(ˆ*P*) \[265\]; SIRI injects rewritten and pruned candidates, PLLM ranks and refines executed CadQuery scripts by Chamfer distance, and GIFT bootstraps image-to-CAD synthesis via geometric-feedback soft-rejection sampling and failure-driven augmentation \[242, 266, 274\]. Offline filtering improves baseline validity, yet generalization stays capped by teacher diversity and filter recall.

Single-pass supervised decoding supports fast batched inference and initializes downstream RL and agentic loops, but execution validity enters only indirectly through curated targets. Token-level maximum likelihood therefore retains two bottlenecks from Section 1.2: *exposure bias and irreversible* *early commitment*, where generated prefixes diverge from training references and compound early errors, and *program equivalence mismatch*, where distinct valid programs *P*1 *̸*= *P*2 with *E*(*P*1) = *E*(*P*2) are penalized against a single reference *y∗*. These limitations directly motivate execution-based post-training in Section 4.3.

### 4.3 Reinforcement Learning and Post-Training Optimization

Beyond supervised imitation in Section 4.2, post-training optimization aligns pretrained generators with execution validity, geometric fidelity, and inference efficiency while preserving single-attempt decoding without test-time repair loops. This stage spans three complementary paradigms across generative architectures and compute budgets. First, for discrete autoregressive code policies, verifiable-reward reinforcement learning and preference alignment optimize token generation directly against host compilers, renderers, and physics sandboxes. Second, for continuous geometric, layout, and non-autoregressive generators, diffusion and flow-matching RL cast iterative denoising trajectories as finite-horizon decision processes guided by spatial and preference rewards. Third, avoiding costly online rollouts altogether, beyond-RL methods directly merge parameter subspaces or steer hidden activations to fuse domain capabilities, curb reasoning verbosity, and regulate API behavior without gradient updates.

**Autoregressive RLVR and preference alignment.** To address exposure bias and program equivalence mismatch without test-time repair loops, training-time reinforcement learning directly optimizes non-differentiable rewards *R*(*x, P*). Building on classical policy gradients such as REINFORCE \[336\]

and actor–critic sequence training (adapted with execution critics in CodeRL \[337\]), language-model RL commonly applies *Proximal Policy Optimization (PPO)* \[338\] over a program’s *L*-token sequence *y* = (*y*1*, . . . , yL*) via clipped token probability ratios *rk*(*ϕ*) = *πϕ*(*yk | y\<k, E*(*x*))*/πϕ*old(*yk | y\<k, E*(*x*)), advantage estimatesˆ*Ak* from a learned value critic *Vψ*, and an augmented KL penalty toward an SFT reference policy *π*ref:

*L* ∑︂

\[︄ 1 *L*

)︂ (︂ )︁ˆ*Ak* *rk*(*ϕ*) ˆ*Ak,* clip (︁*rk*(*ϕ*)*,* 1 *−ϵ*clip*,* 1 + *ϵ*clip min *k*=1

*J*PPO(*ϕ*) = E*x, P∼πϕ*old(*·|x*)

*−β*KL*D*KL(*πϕ*(*· | x*) *∥π*ref(*· | x*))

(16)

\]︄

*.*

To avoid the memory and rollout overhead of *Vψ*, *Direct Preference Optimization (DPO)* \[339\] reparameterizes KL-regularized rewards directly over offline preference pairs without an explicit reward or value model:

*β*KL log*πϕ*(*P* + *| x*)

\[︄

(︄

*L*DPO(*ϕ*) = *−*E(*x,P* +*,P −*)

log *σ*

)︄\]︄

*π*ref(*P*+*| x*)*−β*KL log *πϕ*(*P −| x*)

(17) *.*

*π*ref(*P−| x*)

Because static offline pairs limit on-policy exploration under distribution shift, *Reinforcement* *Learning with Verifiable Rewards (RLVR)* optimizes online rollouts directly against deterministic outcomes \[340, 341\]; as a widely used critic-free instantiation, *Group Relative Policy Optimization* *(GRPO)* \[342\] reclaims online rollouts without *Vψ* by sampling *M* candidates *{P*(*i*)*}M* *i*=1per prompt and standardizing verifiable rewards into group-relative advantages ˆ*Ai*:

*Li* ∑︂

*M* ∑︂

\[︄ 1 *M*

(︂ )︂ )︁ˆ*Ai* *ri,k*(*ϕ*) ˆ*Ai,* clip (︁*ri,k*(*ϕ*)*,* 1 *−ϵ*clip*,* 1 + *ϵ*clip min *k*=1

*J*GRPO(*ϕ*) = E*x, {P* (*i*)*}M* *i*=1*∼πϕ*old(*·|x*)

*Li*

*i*=1

*−β*KL*D*KL(*πϕ*(*· | x*) *∥π*ref(*· | x*))

\]︄

*.*

(18)

Subsequent GRPO variants further refine advantage normalization, asymmetric clipping, sequencelevel importance ratios, and contextual token-budget efficiency \[343–346\]. In 3D coding, host executors *E* supply verifiable rewards *R*(*x, P*) combining compilation validity, geometric or visual fidelity against reference targets such as *G∗*, and structural regularity. Early parsers such as CSGNet and REPL-CSG applied REINFORCE and value-guided search over CSG primitives, while SPIRAL trained actor–critic agents against black-box renderers \[28, 347, 348\]. Among host-native models, CAD-Coder, cadrille, and Ortho2CAD align CadQuery generation with kernel compilation and solid overlap; RLRF and Reason-SVG optimize SVG code through rendered visual feedback \[49– 51, 318, 349\]. PartPO assigns dense part-level rewards on Blender meshes, while BlenderFORGE and OpenGame extend sandbox RL to multi-turn scene editing and game coding \[52, 53, 350\]. MesaTask instead applies offline DPO over physically valid 3D layouts \[319\]. Optimizing static geometry alone still risks reward misspecification, favoring hardcoded coordinates that break under counterfactual edits.

**Diffusion and flow-matching reinforcement learning.** Beyond autoregressive policies, RL has been extended to diffusion and flow-matching models for continuous parameter synthesis, hybrid structure–diffusion backbones, and discrete code diffusion \[351, 352\]. Because the marginal likelihood

of a denoised sample *z*0 is intractable, Diffusion RL casts the *T*den-step reverse trajectory *z*0:*T*den as a finite-horizon MDP maximizing terminal reward under step-wise KL regularization:

*J*DiffRL(*ϕ*) = E*x∼D, z*0:*T*den*∼pϕ*(*·|x*) \[︁*R*(*x, z*0) \]︁

*T*den ∑︂

(19) )︁\]︂ \[︂ E*x∼D, zt∼pϕ,t*(*·|x*) (︁*pϕ*(*zt−*1 *| zt, x*) *∥p*ref(*zt−*1 *| zt, x*) *.* *D*KL *t*=1

*−β*KL

Eq. (19) summarizes a shared KL-regularized control perspective connecting online reward optimization (via truncated reward backpropagation in ReFL and DRaFT-K alongside full-trajectory differentiation in DRaFT, reverse-transition policy gradients in DDPO, exploratory ODE-to-SDE group rollouts in Flow-GRPO, and masked-likelihood RLVR for diffusion language models in d1) with offline preference alignment via denoising ELBO bounds in Diffusion-DPO \[323, 353–357\]. In 3D generation, DreamReward aligns text-to-3D synthesis with learned 3D preference rewards, DreamDPO optimizes per-asset 3D representations under pairwise preference losses, and Nabla-R2D3 matches 3D-native diffusion scores against 2D reward gradients without prior collapse \[320–322\]. For structured vector and motion representations, SVGDreamer and Chat2SVG refine parametric vector paths through diffusion priors \[104, 108\], StruC generates editable SVGs via contour latent flow \[103\], and ArticFlow learns action-conditioned flow fields for articulated motion \[358\]; extending trajectory RL directly to continuous-coordinate CAD flow and diffusion coders such as Img2CAD and GeoFusion-CAD offers a prospective route for aligning continuous heads with non-differentiable B-rep verifiers \[124, 238\].

**Beyond-RL model merging and representation steering.** To bypass costly simulator rollouts and reward hacking, post-training optimization beyond RL directly modifies parameter subspaces or hidden activations without online gradient loops. In parameter space, Model Soups and Task Arithmetic linearly combine fine-tuned checkpoints or task vectors, TIES-Merging, DARE, and AIM resolve parameter interference via pruning and activation saliency, and long-to-short merging and *S*3compose fast and thinking checkpoints in weight or spectral null subspaces to curb verbose reasoning \[325, 359–364\]. In activation space, RepE, ITI, and CAA shift intermediate hidden states along contrastive directions during inference without weight updates \[365–367\]. Across adjacent multimodal and coding domains, cross-modal checkpoint merging transfers structured reasoning directly into vision–language perception models without joint RL \[326\], while specialist code merging matches or exceeds costly multi-task data mixing \[327\]. At the representation level, activation steering controls target language and library selection in code LLMs without fine-tuning \[328\], and linear subspace interventions combined with lightweight regularization isolate and shape causal 3D scene-topology representations inside VLM hidden layers \[329\]. Although largely unexplored in executable 3D coding, these weight- and activation-space operators offer a direct training-free route to fuse 3D or orthographic perception with CadQuery, Blender Python, URDF, or GLSL specialists, compress verbose spatial chains-of-thought before emitting long assembly scripts, and enforce host-API discipline without costly kernel or rendering rollouts.

### 4.4 Differentiable Optimization and Symbolic Search

Complementing amortized policies from Sections 4.1–4.3, optimization and search methods embed the host executor *E* or a differentiable proxy ̃*E* directly into training or inference under Eq. (1). Given an image, observed geometry *G*obs, or spatial constraints *x*, inverse fitting minimizes a task discrepancy *L*fit regularized by program complexity *λ|P*(*S, θ*)*|*:

(︂ ̃*E*(*P*(*S, θ*))*, x* )︂ ˆ*S,* ˆ*θ* = arg min + *λ|P*(*S, θ*)*|.* (20) *S, θL*fit

Equivalence-search and consensus methods drop *x* to optimize program cost *|P|* or inter-sample agreement. Existing algorithms span differentiable relaxations and surrogates, exact symbolic search, and hybrid execution-guided solvers.

**Differentiable relaxation and neural surrogates.** With topology *S* fixed, Eq. (20) reduces to gradient descent via *θ*(*t*+1)= *θ*(*t*)*−η∇θL*fit( ̃*E*(*P*(*S, θ*(*t*)))*, x*). Differentiable vector rasterizers such as DiffVG optimize parametric paths in SVGDreamer \[94, 104\], while differentiable 3D renderers and shader compilers including Redner, Mitsuba, and Dr.Jit drive inverse fitting in MATch, PhotoScene, and PSDR-Room \[96, 144, 259, 260, 368, 369\]. Differentiable geometric and spatial constraints power Bidirectional CAD, LayoutVLM, and ReKep, while GPU physics engines including DiffTaichi, Brax, and Warp enable gradient-based system identification for articulated models in Section 2.5 \[97, 98, 160, 177, 307, 370\]. Where discrete Booleans block exact derivatives, UCSG-Net, CAPRI-Net, D2CSG, ExtrudeNet, and SECAD-Net relax primitives, Bézier sketches, and extrusions into smooth implicit fields for self-supervised parsing \[31, 132, 262, 263, 270\]. Complementarily, Differentiable Material Proxies, OneNoise, and SweepNet train neural or diffusion surrogates ̃*E* for procedural shaders, noise, and swept volumes \[249, 252, 264\]. Gradient solvers reach high metric precision yet stall under misspecified topology *S* or proxy mismatch.

**Probabilistic and equivalence-based symbolic search.** Instead of smoothing discrete syntax, symbolic search explores variable topologies directly against exact evaluators *E* or algebraic rewrites. Over procedural grammars, Metropolis procedural modeling, Stochastically-Ordered SMC, and Neurally Guided Procedural Models sample posteriors via RJMCMC, sequential Monte Carlo, or amortized proposals, while Bayesian material inference pairs optimization with Hamiltonian Monte Carlo for fixed shader graphs \[23, 26, 250, 371\]. Beyond inverse fitting, Szalinski and CarpentryCompiler apply e-graph equality saturation to shrink *|P|*, simplify CAD trees, and optimize fabrication plans as in Section 3.6 \[119, 330\]. Exact search captures multimodal posteriors and semantics-preserving refactors but faces combinatorial branching on deep ASTs.

**Hybrid optimization and execution-guided search.** Hybrid solvers pair discrete structural search with continuous refinement or live kernel pruning. Bilevel optimizers couple discrete choices with numeric updates: Mixed-Integer Capture optimizes shader switches alongside continuous parameters \[251\], PyTorchGeoNodes combines genetic search over Geometry Nodes with PyTorch gradient descent \[95\], and CADFit, PhyScene, Procedural Scene Programs, HoloScene, and VIGOR interleave synthesis or diffusion with IoU fitting, physics guidance, layout optimization, or geometric repair \[172, 275, 287, 331, 372\]. Decomposition and execution feedback further steer discrete branching toward Section 5.2: InverseCSG compiles CSG recovery into SAT synthesis \[261\], Zone graphs search B-rep partitions with GNNs \[267\], DeTikZify, StepCAD, and CADENA guide edits or prefixes via MCTS and geometry-guided tree search \[106, 276, 277\], and BrickGPT prunes placements via validity checks and physics-aware rollback \[215\]. Bridging to verification in Section 7.1, MultiMat enforces static shader validity via constrained tree search, while CAD consensus selection ranks *K* sampled scripts by pairwise geometric agreement without an external verifier \[212, 373\]. Live kernel search strengthens validity at higher per-shape cost, supplying inner-loop solvers for the coding agents of Section 5.

## 5 Coding Agents and World Models

While Section 4 focuses on offline parameter adaptation in §4.1–§4.3 and solver-in-the-loop singleprogram fitting in §4.4, complex multi-part assemblies, multi-file interactive worlds, and persistent simulations often benefit from closed-loop runtime orchestration. Agentic systems steer pretrained

**Agentic 3D Coding & World Models** a

## Agent / Multi-Agent Revision Policy

**Multimodal Task Spec** x

**“Create a well-lit room with a chair,**

## plan

## oak table & window; collision-free.”

G **= (**V, Eplan**​)**

**Text / intent** **Views / 2D CAD** **3D mesh / video**

## Spatial Planning b

## c Tools, MCP & Feedback

**§5.1**

**§5.2**

z

## # scene.py

y

## MCP /

add\_chair(T\_c)

## API

x

add\_table(T\_t)

**room (**T0**​)**

set\_light(hdr)

## query\_bbox()

## OCCT · bpy

## highlight\_sel()

## MuJoCo · WebGL

## chair table

## window

**clear ≥ 0.45 m**

## Exec & B-rep

## Visual VQA

## BEV & constraints

## solid, volume, IoU

## render & layout diff

## LayoutGPT · Holodeck

## Local-frame trees

## HDSL · WorldClaw

## Sim & FEA

## Live Session

## Spatial grounding

## motion, stress, CFD

## namespace & undo

## VADAR · ViperGPT

**runtime state** Σt​ **kernel / sim verify** **snapshot rollback**

**Persistent Code World Model (“World Brain”)** **§5.5** f

**world state** Σt​

**transition** fcode**​(**Σt**​,** at**​)**

**3D proxy** Π(Σt+1**​)**

**action** at**​: move chair −0.4 m**

**chair: {x: 1.2, y: 0.6, z: 0.0}**

## def step(state, a):

**table: {x: 2.0, y: 1.2, z: 0.0}**

**state\['chair'\]\['x'\] -= 0.4** **assert clear(state) \>= 0.45** return state

**window: {x: 3.0, y: 0.0, z: 1.2}**

**verified** Σt+1**​:** **chair: {x: 0.8, y: 0.6, z: 0.0}**

**poses · joints · mass · support**

**L1 OBB · L2 joints · L3 mesh**

**carry symbolic state** Σt**​ →** Σt+1​

## plan local frames & mates

## \</\> execute

## inspect

## update

## query kernels, VLM & FEA

ΔPt+1**​ · stop**

E(Pt**​) · MCP**

ot**​: B-rep·VLM**

## rescue failed builds

## d Retrieval, Memory, Skills

## e Multi-Agent Studio

**§5.3**

**§5.4**

## API & Error RAG

## docs & traceback patterns

## planner

## coder

## History & Session

## graph / mates

## host scripts

## step-feature links & undo

## typed contract

## shared state

## Skill Acquisition

## failure→patch & behaviors

## critic

## worker

## VLM + kernel

## sub-regions

## Geometric Macros

f(θ)

## MDL & semantic functions

**Roles: LL3M · CADSmith**

## Spatial: WorldCraft · CoDeR

## retrieve persist

## compose

**Four CWM Families (§5.5)**

**render** Rrender​

## 1. Transition & MPC

## 2. Proxy → Neural Video

## 3. Compiled Physics

## 4. Real2Sim Recovery

## Appearance memory

## observation & rollout feedback

**Figure 7** Agentic 3D coding and persistent Code World Models (§5). **(a)** Closed-loop agent: plan, execute, inspect, revise. **(b)** Spatial planning (§5.1) externalizes geometry as layouts, constraints, and task hierarchies. **(c)** Tool interfaces and MCP servers (§5.2) connect code to runtimes, renderers, and simulators for execution, geometric, visual, and simulation feedback. **(d)** Retrieval, memory, and skill libraries (§5.3) supply API spatially scoped workers via shared scenes and typed contracts. **(f)** Persistent Code World Models (§5.5) maintain explicit world states and executable transitions, illustrated by a chair move that updates symbolic state and its structural proxy before rendering.

code models at inference time through structured planning, live tool probes, external memory, and multi-agent verification against host engines *E*. As illustrated in Figure 7, this section first examines the four core runtime mechanisms of 3D coding agents: spatial planning and task decomposition in Section 5.1, tool use, MCP interfaces, and execution feedback in Section 5.2, retrieval, memory, and skill libraries in Section 5.3, and multi-agent collaborative workflows in Section 5.4. It then analyzes how these mechanisms combine inside persistent Code World Models in Section 5.5 that advance explicit symbolic world states Σ*t* across continuous interactions under Eq. (2).

### 5.1 Spatial Planning and Task Decomposition

Generating a full room, assembly, or long animation in one unstructured pass often causes floating parts, coordinate drift, and context exhaustion. On VSI-Bench, chain-of-thought prompting fails to improve multimodal video spatial reasoning on average, whereas explicit cognitive maps sharpen distance estimates \[374\]. Planners apply least-to-most and Parsel-style decomposition to externalize

structure before coding \[375, 376\]. A hierarchical spatial plan forms a graph *G* = (*V, E*plan) from Section 1.2, assigning each node *v ∈V* a sub-specification *xv*, local frame T*v*, and sub-program *Pv* composed along *E*plan. Three complementary mechanisms support spatial planning.

**Explicit spatial representations and constraint layouts.** Spatial planners factor layout construction into intermediate geometric or relational representations. LayoutGPT, DirectLayout, and SpatialGrammar use CSS-style layouts, staged bird’s-eye-view placements, or grid DSLs with varying geometric validation and refinement \[41, 174, 377\], whereas Holodeck, I-Design, Open- Universe Scenes, Infinigen Indoors, LayoutVLM, and aDSL rely on relational constraints or scene graphs grounded by downstream solvers and optimizers \[175–177, 225, 378, 379\]. Explicit coordinates allow direct instantiation alongside boundary and collision checks, while relational constraints encode dependencies directly with added solver overhead and feasibility limits. As related encoding and staging techniques, CAD-GPT projects positions and sketch orientations into linguistic space before decoding CAD sequences, 3D-CoS drafts blueprints before part-wise Blender coding, and Thinking in Blender stages geometry, materials, composition, and lighting \[241, 257, 380\].

**Hierarchical macro-to-micro decomposition.** Complex tasks organize into trees or graphs separating spatial scopes, part interfaces, or temporal stages. For scenes, HDSL nests rooms, regions, and objects in parent-relative coordinates so edits regenerate only affected subtrees and substantially cut token usage \[381\]; EmbodiedGen V2, Recursive Code World Models, and 3DCodeVerse traverse scene trees, nested programs, or agent stage DAGs \[382–384\]; WorldClaw, Code2Worlds, SceneX, and CityCraft plan macro regions, terrain, or urban blocks before local scripts; at building and urban scales, Li et al. \[137\] reconstruct mapped buildings through a hierarchical SDK while distilling recurring structures into reusable skill functions, and Adversarial Procedural Modeling learns probabilistic interior-layout generators via generator–discriminator agent loops \[59, 137, 138, 227, 385, 386\]. For assemblies, ArtiCAD specifies joint connectors before FreeCAD coding, Procedura checks OpenSCAD parts against typed-mate predicates, Composable CAD reconciles shared interfaces, GOPR-CAD grows operation graphs, and BrickWright cuts token cost via a validated assembly-level brick API \[155, 209, 387–389\]. For temporal horizons, Code2Video and TheoremExplainAgent plan Manim storyboards, SpriteStage advances scene by scene from checkpoints, and CinemaTraj, VideoDirectorGPT, and LVD plan camera paths or motion trajectories \[54, 193, 194, 201, 390, 391\].

**Programmatic spatial grounding.** Perception-side grounding queries observed geometry programmatically to obtain metric positions. ViperGPT, VisProg, NS3D, ZSVG3D, LLM-Grounder, and VADAR resolve spatial queries via program synthesis or tool-mediated reasoning over vision APIs, spatial relation modules, detectors, or dynamic Python geometry APIs \[392–397\], while Code as Policies, VoxPoser, and ReKep apply executable code, spatial value maps, and keypoint constraints to robotic control \[370, 398, 399\].

To limit error propagation from upstream layout or interface choices, recent planners support iterative revision: ArtiCAD rolls failures back to plans or part scripts, HDSL and SpriteStage replan from edited subtrees or checkpoints, and Edit-As-Act plans scene edits through PDDL-inspired goal regression with physical-feasibility checks \[155, 194, 305, 381\]. Plan granularity thus trades coarse ambiguity against excessive context length and global coupling.

### 5.2 Tool Use, MCP, and Execution Feedback

Executing a generated program inside *E* under Eq. (1) exposes runtime exceptions, malformed solids, and kinematic violations that static code inspection misses. Coding agents apply reasoning–action loops and execution-based debugging to revise programs over live host feedback \[400, 401\]. At the

granularity of full program revisions for task input *x*, the closed-loop cycle follows:

*ot* = Obs*t*(*E*(*Pt*)*, x*) *,* (21) *Pt*+1 *∼π*agent(*· | x, P*1:*t, o*1:*t*) *,*

where *t* indexes program revisions, *E* executes *Pt* from a fixed initial state, and Obs*t* gathers tracebacks, geometric measurements, and rendered views across tool calls while *Pt* remains fixed. The policy *π*agent selects or summarizes context from *P*1:*t* and *o*1:*t* to emit *Pt*+1 within a revision budget *N*rev, while incremental execution extends Eq. (21) by conditioning each operation on a persistent runtime state.

**Tool interfaces and execution state.** Tool interfaces define the actions an agent can issue and the observations it can query, spanning complete scripts, local AST patches, and structured modeling commands, while the execution environment determines whether each invocation resets to an initial scene or builds on a persistent session. The Model Context Protocol standardizes tool discovery, invocation, and context exchange between clients and servers \[9\], while scene persistence, rollback, and geometric probes depend on the underlying engine server. MCP for Blender exposes Python execution and scene inspection over Blender \[10\], while AgenticCADedit maintains a persistent CadQuery session supporting incremental edits alongside dimensional queries and highlighted face renders that confirm target regions before editing \[11\].

**Execution errors and geometric validation.** Executable scripts can still compile into empty volumes or broken B-reps, so agents pair traceback-guided syntax repair with kernel queries that check quantitative solid invariants. Runtime tracebacks from invalid API calls or failed Boolean operations guide low-level code fixes, while geometric probes inspect compiled solids directly. CADSmith separates an inner traceback-repair loop from an outer geometric-refinement loop over OpenCASCADE volume, bounding-box dimensions, topology counts, and solid validity, rejecting invalid solids regardless of visual judge scores and passing numerical discrepancies with renders to guide revision \[56\].

**Visual feedback.** Multi-view renders expose appearance, alignment, and spatial discrepancies that compiler logs miss. BlenderAlchemy proposes script edits, executes them, and compares rendered outputs against the design target to retain promising branches \[42\]. CADCodeVerify derives verification questions from the task description, answers them over rendered views with an option to report insufficient evidence, and turns the answers into corrective feedback \[214\]. At scene scale, SceneCraft reviews rendered layouts to update scene-graph relations, constraint functions, or layout parameters \[230\]. Visual assessments depend on the judging model and supplied viewpoints, pairing with deterministic CAD-kernel predicates for occluded structures and internal geometry.

**Simulation and solver feedback.** Physics simulators and engineering solvers extend feedback beyond resting geometry to articulated motion and structural behavior. Articulate-Anything uses collision checks during part placement and applies a VLM to compare observed and simulated joint motion when revising articulation code \[295\]. FEA-feedback CAD agents invoke finite-element analysis on generated assemblies and return unmet requirements, safety margins, and solver failures to update CadQuery scripts, design plans, or region selectors \[57\]. Foam-Agent adjusts boundary conditions, discretization schemes, time steps, and computational meshes in response to CFD solver diagnostics while keeping the CAD geometry fixed \[402\]. Across these workflows, solver convergence confirms execution feasibility, while physical accuracy remains governed by the underlying modeling assumptions.

**Table 6** Representative feedback mechanisms in agentic 3D coding (§5.2). Articulate-Anything is shown for video-conditioned joint prediction. Systems are grouped by feedback modality, with host icons matching Table 7 (

Blender, Ô articulated simulator, - physics/CFD solver).

CAD kernel,

*Agentic system & host (§5.2)* *Closed-loop verification & code refinement*

## System Host Feedback signal

## Revision target Role in refinement

**Execution, kernel, and geometric feedback** *Tracebacks, B-rep measurements, and geometric agreement scores* AgenticCADedit

Geometric measurements and Incremental CadQuery Inspect geometry and confirm edit highlighted renders code regions CADSmith

Tracebacks, kernel CAD program Inner error repair and outer geometric measurements, and renders refinement CADFather

Target and candidate renders, CAD program and Choose extensions or parameter geometric scores parameters updates and retain the best valid result

**Render-based visual feedback** *Multi-view rendered comparison and VLM requirement verification* BlenderAlchemy

Blender editing program Compare edits and retain the Rendered candidates and design goal preferred candidate CADCodeVerify

Render-based verification CAD program Check requirements and generate answers corrective feedback

**Simulation and solver feedback** *Articulated motion videos, mesh diagnostics, and numerical solver errors* Ô Input and simulated motion Joint-definition code Diagnose motion discrepancies and Articulate-Anything videos revise articulation - Foam-Agent Solver errors and mesh Simulation and mesh Diagnose failures, revise settings, and diagnostics settings rerun

**Repair and termination.** Execution feedback directs code patching, candidate retention, and stopping rules across the modalities compared in Table 6. RA-CAD produces post-execution critiques that decide between rewriting and acceptance up to the iteration limit \[403\], while CADFather maintains competing mesh-to-CAD programs, balances new structural proposals against parameter refinement, and returns the valid candidate with highest geometric agreement \[278\]. On the text track of 3DCodeBench, native coding-agent harnesses achieve near-complete execution success across evaluated backbones while conditional SigLIP-2 text–render similarity frequently trails single-turn generation \[404\]. Those conditional means aggregate over different surviving sample sets, and feedback loops vary in their access to target information as analyzed in Section 7.2, so execution rate and per-instance quality require separate assessment.

### 5.3 Retrieval, Memory, and Skill Libraries

Across multi-turn repairs and successive tasks, coding agents draw on external API documentation, session traces, acquired skills, and reusable geometric components at inference time, complementing the offline training stages of Sections 4.1–4.3. Four runtime mechanisms manage this knowledge reuse: static knowledge retrieval, within-session history and execution-state persistence, cross-task skill acquisition, and parameterized geometric abstractions.

**Retrieving knowledge and examples.** Retrieval supplies host-API documentation and analogous construction patterns inside the generation context for initial synthesis and traceback repair. CAD- Smith matches keywords from the prompt and design plan to API references for its coder and refiner, and indexes error–solution pairs by runtime tracebacks when execution fails \[56\]. BlenderRAG embeds textual descriptions to match queries against stored examples and inserts the retrieved descriptions and scripts into the prompt \[217\]. Grounding code generation in retrieved API specifications and patterns reduces hallucinated signatures and exposes adaptable construction idioms at inference time.

**Task history and execution state.** Preserving intra-task history and persistent execution state informs subsequent revisions and supports incremental editing. Reflexion records verbal failure reflections across trials \[405\], and Foam-Agent accumulates solver errors and diagnoses to guide multi-step simulation repairs \[402\]. For CAD repair, TraceCAD links requested design features to modeling steps, execution evidence, and candidate outcomes to locate faulty operations while preserving verified features \[406\], and 3DCodeVerse archives program versions, diagnostics, and generated artifacts across refinement rounds for inspection and selection \[384\]. At the runtime level, AgenticCADedit maintains a persistent CadQuery namespace that snapshots session state before each step, restores prior state after failed executions, and supports undo across incremental edits \[11\]. Session snapshots maintain continuity within a task, while cross-task reuse packages verified experience into persistent skill libraries.

**Skill acquisition and selection.** Experience-driven skill libraries convert verified repair trajectories and completed solutions into retrievable procedures for later tasks. TraceCAD packages eligible repair trajectories into skills containing failure conditions, repair policies, patch templates, and supporting evidence, retrieving them by failure and modeling-step context and updating their ranking from reuse outcomes \[406\]. Voyager stores verified Minecraft behavior programs in a compositional skill library retrieved for more complex tasks \[185\]. For scene generation, SceneCraft aggregates revisions to spatial-relation scoring functions across queries into a shared layout library \[230\], and Building New York City with Agents extracts recurring architectural motifs from frontier-agent traces into reusable SDK functions for smaller coders \[137\]. Complementing learned skills, 3DCodeVerse selects pre-authored instruction and code-reference bundles matched to task characteristics and diagnostic findings \[384\].

**Reusable geometric abstractions.** Agents also select, parameterize, and compose reusable macro libraries *L* under library-scoped execution *EL* from Sections 1.2 and 3.6, obtained independently of interaction history. Drawing on learned abstractions in ShapeCoder, semantically parameterized functions in ShapeLib, and typed input–output modules in ProcFunc \[140, 313, 315\], runtime composition matches structural topology and parameter ranges to the current design while enforcing unit conventions, coordinate frames, and host-API compatibility. Shared repetition and spacing parameters support localized pattern edits across multiple instances. Because validation on seed shapes covers only initial configurations, composed programs undergo execution and geometric checks at the chosen target parameters.

### 5.4 Multi-Agent Collaborative Workflows

Complex spatial workflows spanning interiors, multiphysics CAE pipelines, and multi-minute videos combine distinct planning, coding, and verification sub-problems. Building on general multi-agent frameworks including MetaGPT, ChatDev, AutoGen, MapCoder, and multi-agent debate \[407–411\], spatial teams also coordinate through shared executable scenes and world states so critics query live engines, solvers, and renderers alongside software tests. Collaboration follows two complementary, composable dimensions: functional role specialization and coordinator–worker decomposition.

**Functional role specialization.** Assigning dedicated roles narrows per-agent context and establishes explicit handoff artifacts. For assets and indoor layouts, 3D-GPT splits dispatch, conceptualization, and modeling, I-Design negotiates a shared scene graph across design and refinement roles, and LL3M, ShapeCraft, aDSL, and 3DCodeVerse separate planning, API retrieval, coding, and visual critique over Blender or DSL scripts \[40, 176, 218, 219, 378, 384\]. In CAD and articulated assemblies, CADSmith pairs CadQuery coding with OpenCASCADE checks and an independent VLM judge to substantially

improve median IoU over zero-shot generation \[56\], while ArtiCAD splits design, part coding, assembly, and review \[155\]. For dynamic scenes and videos, SimWorlds, ChronoAgentic, Code2Worlds, BWM- Forge, and LLMR chain planning, coding, and visual or physical inspection across Blender, PyChrono, and Unity, with ChronoAgentic outperforming text-to-video baselines on joint semantic and physical criteria in PhyWorldBench \[45, 192, 202, 385, 412\]; Kubrick, Code2Video, and TheoremExplainAgent apply director–programmer–reviewer roles to Blender and Manim animations \[54, 193, 413\]. In simulation and symbolic worlds, MetaOpenFOAM, Foam-Agent, and MechAgents split meshing, solver setup, execution, and diagnosis for CFD and FEA, FEABench evaluates FEA workflows end to end, and Agent2World isolates world-model testing \[402, 414–417\].

**Coordinator–worker decomposition by task or spatial scope.** Coordinator–worker teams dispatch modular sub-tasks, objects, or spatial regions to parallel workers and merge verified outputs. WorldCraft delegates asset customization to ForgeIt and spatial placement to ArrangeIt \[228\]. At the object and region level, NeoWorld-3 dispatches per-object subagents via engine APIs, WorldMirror builds along a fixed graph with verification-gated state commits, and CoDeR assigns workers to Three.js logical spaces joined by interface contracts before diffusion rendering \[65, 204, 288\].

Across both dimensions, typed connectors, layered scene protocols, and verification-gated commits support deterministic cross-agent checks \[65, 155, 192, 204\]. When interface checks are absent, teams encounter specification drift, misalignment, and verification gaps documented in general multi-agent LLM systems \[418\], alongside self-preference bias when an LLM evaluator scores its own outputs \[419\]. Role handoffs add latency and token overhead, while BrickWright and SAGE coordinate domain validators or generators in a unified loop \[232, 389\]; budget-matched comparisons in Section 9.4 clarify when added coordination cost is justified.

### 5.5 Code World Models and Persistent Simulation

Pixel-space world models such as GameNGen, DIAMOND, and Genie, alongside Cosmos, simulate interactive environments in video or latent space \[420–423\]. Operating on implicit frame histories, video models fail out-of-distribution on physical laws and show diverging visual realism and physical accuracy over long horizons \[424, 425\]. Extending Eq. (2) in §1.2 and proxies in §2, a Code World Model pairs symbolic state Σ*t* and transition program *p*code with renderer *p*render over structural proxy Π(Σ*t*+1): Σ*t*+1 *∼p*code(*· |* Σ*t, at*) *,*

(22) ⃓⃓⃓Π(Σ*t*+1)*, h*vis (︂ )︂ *It*+1 *∼p*render *·* *t, ct* *.*

Deterministic execution Σ*t*+1 = *f*code(Σ*t, at*) and rasterization *It*+1 = *R*render(Π(Σ*t*+1)) form special cases, while generative renderers use visual memory *h*vis and controls *ct* including views, camera paths, or language. Text-world and video-harness surveys formalize this state and rendering separation \[8, 426\], while trace-trained CWM in §4.1 exhibits permutation-tracking errors driven mainly by action generation \[316, 427\]. Work under Eq. (22) spans four complementary directions, intersected by observation recovery.

**Executable transition models for planning and physical reasoning.** A first direction induces and verifies *p*code. Following ByteSized32 on authoring Python text-game simulators \[428, 429\], WorldCoder, GIF-MCTS, and Code World Models for General Game Playing synthesize Python transitions for planning and tree search \[47, 430, 431\]. PoE-World composes modular experts into probabilistic Atari models \[432\], and Agent2World pairs synthesis with unit and simulation testers \[417\]. VisualPatchWorld fits parametric dynamics on offline traces for control \[433\], Code as Worlds

and Asking the World verify and query executable worlds \[434, 435\], and VisPhyWorld finds physical parameter misestimation in executable Three.js and p5.js simulators \[436\].

**Code-controlled neural rendering and appearance memory.** A second direction evolves symbolic state in code and renders appearance via *p*render. Early work conditioned video diffusion on bounding-box plans in LVD, Blender physics maps in GPT4Motion, and rigid-body simulation in PhysGen \[391, 437, 438\]. Persistent systems maintain symbolic state continuously: CodeWM compiles spatiotemporal proxies via an agent \[58\], Programmable World Model projects stateaugmented oriented bounding boxes into pixel controls \[99\], and CodeWM 2.0 Invoker-Render streams conditioned racing video across long rollouts \[64\]. Visual memory *h*vis preserves revisit *t* appearance via Three.js back-projection in CoDeR \[65\], validated object texture stores in Mallea \[439\], and persistent Gaussian memory preserving re-entering target details on Expedition-33 in Paintress \[205\]. BWM-Forge reuses embodied experience under this decoupling, and AgentGarten refines inherited playbooks across practice \[412, 440\].

**Code-compiled physical simulation.** A third direction grounds Σ*t*+1 in physics engines under mechanical constraints. Code2Worlds-2 compiles dynamic worlds into MuJoCo MJCF with convex collision meshes, VLM-estimated properties, and critic-refined support graphs \[61\]; EmbodiedGen V2 exports URDF, MJCF, and USD task worlds \[382\]; ChronoAgentic and WorldAgent verify multibody and Blender simulations \[202, 441\]; and PhysTalk drives Gaussian scenes through language-compiled proxies and particle dynamics \[167\]. Supporting generators produce open-ended tasks in OMNI- EPIC, robotic environments in RoboGen and GenSim, and Scenic driving scenarios in ChatScene \[178, 179, 442–444\].

**World programs recovered from observations.** Visual recordings also reconstruct executable worlds, connecting to §3.4. Video2Game converts NeRF captures into meshes, textures, and browserplayable physics scenes \[445\]. Recursive Code World Models builds recursive scene programs, NeoWorld-3 infers tunable twins supporting zero-shot real-robot trajectory execution \[288, 383\], and WorldMirror alongside Agentic Real2Sim turn robot and object recordings into simulatable twins \[204, 446\].

Explicit programs expose modeled dynamics for inspection and counterfactual edits, while neural renderers synthesize visual details with unmodeled dynamics. ExeWorldBench and the voxel, Three.js, and physical benchmarks in §6.5–§6.6 expose gaps in mechanism synthesis and parameter fidelity \[183, 184, 188, 190\], leaving interactive latency (§9.2) alongside state and appearance synchronization, pixel-level rule induction, and causal verification (§9.6) open.

## 6 Benchmarks and Datasets

Early 3D coding research repurposed static 3D vision archives and raw mechanical repositories that supplied reference shapes without host-native scripts, explicit design intent, or runtime execution contracts. Recent work instead follows a *diagnostic-to-data flywheel* (Figure 8). Researchers build public benchmark suites (71 multi-model suites in Table 7, 65 supporting host execution checks, including rubric-decomposed world evaluations such as WorldBench \[184\]) to expose concrete failure modes, including orthographic blueprint blindness, inverted normals and wireframe topology defects, corrupted kinematic frames, collateral scene-edit drift, multi-file game-engine fragility, and proxy-to-video rollout drift. They then curate targeted datasets and corpora (50 corpus and reference-dataset entries in Table 8) through multimodal relabeling, parameterized procedural factories, aligned proxy streams, and sandbox-verified agent trajectories to address those gaps.

**Diagnostic-to-data flywheel across six benchmark and corpus tiers (§6.1–§6.6)**

**71 suites · 50 corpora**

**Public benchmarks (Table 7, 65 with execution checks) expose bottlenecks that guide dataset curation (Table 8)**

## Benchmark suites

## Diagnosed bottleneck

**71 total · 65 check exec**

**6 domain failure regimes**

**Closed-loop re-audit on lineage-disjoint & held-out family splits**

**19 suites · 13 data** **§6.1**

**12 suites · 10 data** **§6.2**

## CAD & Engineering

## Objects & Materials

**CadQuery · STEP · FreeCAD · FEA**

**bpy · GLSL · SVG · Three.js**

**2D drawings, OOD parts & DFM** **Bottleneck**

## bpy crashes, cues & local edits

## Bottleneck

## CADBench, BenchCAD, CADEngBench

**3DCodeBench, MultiMat, 3DCodeEdit** **Harnesses**

## Harnesses

**CADFS, Ortho2CAD, Zero-to-CAD** **Corpora**

## VLMaterial, MMSVG, MeshCoder

## Corpora

**11 suites · 7 data** **§6.4**

**9 suites · 2 data** **§6.5**

## Scenes & Environments

**Games & 3D Worlds**

**bpy · IFC/BIM · UE5 · MuJoCo**

**Three.js · Godot · Unity · UE5**

**Layout drift & 3.4% BIM edits** **Bottleneck**

## Multi-file .tscn & fun vs. pass

## Bottleneck

**BlenderGym, Code4Scene, BIM-Edit** **Harnesses**

## WorldBench, GameDevBench, VWE

## Harnesses

## ProcTHOR, RoboCasa, BlenderFORGE

**GAMEGO (55K), OpenGame skills** **Corpora**

## Corpora

## Targeted curation

## Model & agent update

**50 corpora · Table 8**

**§4–§5 SFT · RLVR · MCP**

**6 suites · 10 data** **§6.3**

## Articulation & Physics

**URDF · MJCF · OpenUSD · Genesis**

**46-class cap, collisions & mass** **Bottleneck**

## Artisan, PhysX-Bench, DivDynBench

## Harnesses

**RFW-A (402K), ArtVIP, PhySimCode** **Corpora**

**14 suites · 4 data** **§6.6**

## Video & World Models

## Manim · MJCF · Proxy-to-Video

**L2/L3 drop, cue leak & 30m drift** **Bottleneck**

## PrevisWorld, WorldDraft, ExeWorld

## Harnesses

**CodeWM 2.0, Meta CWM, LAMP** **Corpora**

**Omnibus corpora (4):** **Objaverse-XL · 10M+** **3DCodeVerse-2M · 2.03M** **CAS-600K · 617K** **3DCodeFactory · 5K+**

**Figure 8** Diagnostic-to-data flywheel across six ascending 3D coding tiers (§6.1–§6.6) above four cross-tier omnibus corpora. Public benchmark suites (71 suites, 65 with execution checks; Table 7) expose domain bottlenecks that guide targeted dataset curation (50 datasets and corpora, Table 8) and model or agent updates (§4–§5), followed by re-evaluation on held-out family splits.

Following this co-evolution along ascending spatial scale and dynamical degrees of freedom (mirroring the representation ladder of Section 2 and culminating in the Code World Models of Section 5.5), we organize benchmarks and targeted corpora across six tiers: CAD and engineering design (§6.1), object-level procedural assets and materials (§6.2), articulation and physical mechanisms (§6.3), scene-level layout and environment authoring (§6.4), games and interactive 3D worlds (§6.5), and code-to-video, generative rendering, and Code World Models (§6.6). Spanning multiple tiers, cross-runtime omnibus corpora supply general pretraining and agent supervision: Objaverse-XL \[447\], 3DCodeVerse-2M \[448\], 3DCodeFactory \[449\], and CAS-600K \[141\], which pairs 617K executionverified image–3D–code triplets across mechanical parts and organic forms in the Blender-native pure-functional language GeoFunc alongside the 2,000-task CAS-Bench. Because synthetic corpora scale by mutating seed templates, headline sample counts in Table 8 often exceed independent *natural* *lineage units* (parent CAD documents, seed shader graphs, or procedural factories) by orders of magnitude. Benchmarks must therefore enforce lineage-disjoint splits or independent target curation so score gains reflect compositional generalization rather than template memorization (analyzed in Section 7).

### 6.1 CAD and Engineering Design

**Benchmarks and diagnosed bottlenecks.** Engineering suites test whether generated programs compile into watertight boundary representations (B-reps) that satisfy dimensional, topological, and multiphysics constraints (Table 7). Across hosts and input modalities, these harnesses expose four escalating bottlenecks between runnable code and buildable hardware:

- **Compilation without geometric or assembly fidelity.** Syntactic validity rarely guarantees the intended solid. Across multimodal reverse engineering and text-to-CAD benchmarks, bespoke token DSLs underutilize LLM code priors, generalist VLMs struggle to ground images into parametric operations, and high-level natural-language prompts in Text2CAD-Bench still yield 70–90% invalid outputs \[214, 332, 450, 451\]. Even when scripts compile on realistic industrial briefs (evaluated over text, dimensioned 2D drawings, multi-view renders, and walkthrough videos), high execution rates mask low geometric accuracy: averaged across six frontier models on the 1,770-task RealCADBench slice, mean conditional Surface IoU rises only from 0.112 on text inputs to 0.217 on rendered images (with execution rate rising from 56.5% to 81.2%), alongside large volumetric errors (41.6% for GPT-5.5 on 2D drawings in OmniMech’s 5,000-task zero-shot split), misselected chamfer or fillet edges, and weak part-level code comprehension \[452–455\]. Multi-part assemblies compound this drift: part-matching F1 hovers near 0*.*50 across CadQuery, OpenSCAD, Three.js, and `JSON` on P3D-Bench \[456\], while 25K industrial assemblies in OmniCAD expose persistent pose and mating-constraint failures \[457\].

- **Metric blind spots, template memorization, and brittle editing.** Standard overlap metrics often flatter broken designs. Executable B-rep predicates in CADTestBench catch requirement violations missed by volumetric IoU \[458\], while survivor-bias-free Chamfer tolerance-recall (*CD-TR*) curves in IterCAD-Bench show how conditional averages hide failed runs across drawing-to-code and editing loops \[304\]. Beyond resting overlap, holding out entire part families across 106 industrial categories triggers severe out-of-distribution collapse on BenchCAD \[459\], and re-executing generated CadQuery build(params) functions over 16 frozen parameter states in DepthBenchCAD exposes parameter-sweep fragility and templatelevel variance (§7) \[460\]. Constraint-aware history completion and downstream edit evaluation prove harder still: under identical model and history-description inputs on HistCAD, edit success drops from 52.4% on Academic parts to 29.0% on Industrial parts \[461\], and preserving mating interfaces during STEP modification remains unreliable on CADGenBench \[462\].

- **Orthographic blueprint blindness and native desktop fragility.** Lifting dense 2D drawings into exact geometry remains difficult even with render feedback. Solid-to-projection checks via DrawScore catch errors hidden behind 3D IoU *≥*0*.*95 across 1,188 agent outputs on *∼*200 parts \[463\], multi-view drawing tests expose cross-view correspondence errors \[464\], and civil 2D layered `DXF` reconstruction stalls at 59.9 layer-aware F1 on CivilCADBench \[465\]. Moving from Python APIs to desktop kernels compounds these failures: two-stage FreeCAD creation in Parametric CAD v3 scores zero on 30% of trials \[466\], while long-horizon GUI workflows in CADWorld peak at 17.5% versus 87.0% for human experts \[467\].

- **Manufacturability, parametric robustness, and multiphysics gaps.** A watertight solid matching a resting reference can still fail in fabrication or under load. Rulebook checks expose routine manufacturability violations \[468, 469\], and 58.1% (598 of 1,030) of executable outputs in CADEngBench violate at least one engineering or design-for-manufacturing requirement before testing parameter sweeps, assembly joint grounding, or CalculiX FEA \[470\]. Closing the solver loop reveals a final gap: end-to-end `COMSOL` geometry, meshing, and PDE solving remain largely unsolved on FEABench \[416\], while CADAgentBench optimization agents often overfit in-loop solver checks yet fail held-out loads \[471\].

**Dedicated datasets.** Early CAD datasets drew directly from human-authored Onshape and Fusion 360 exports: ABC supplies 1M B-rep solids \[34\], SketchGraphs provides 15M constrained 2D profiles \[35\], Fusion 360 Gallery releases 8,625 sketch–extrude reconstruction sequences alongside a

**Table 7** Verification-channel coverage across 71 public 3D coding benchmarks spanning the six tiers of Section 6 (continued below). **Scale (GT)** lists item counts and target type (*3D*/*4D* paired target, *Img*/*Vid*/*Dwg*/*2D* observation, *Pred* predicates, *Probe* behavioral test, *Rubric* judge). Verification channels (§7.1): **Exec** (all 65 applicable suites), **Geom** (61%), **Topo** (8%), **Vis** (62%), **Edit** (21%), **State** (41%), **Eff** (38%), and\***CF** parameter or interface interventions on newly generated code without source rewriting (1 of 71, parameter sweeps only). Host icons and table notes appear below.

*Benchmark, host, task, and scale (§2–§3)* *Verification channels* *Diagnostic takeaway*

**Benchmark** **Year Host Input** *→***Task** **Scale (GT)**

## Primary bottleneck diagnosed

**CAD and engineering design (§6.1)** *Parametric solids, drawings, B-rep predicates, and solver loops* - Spec*→*FEA model FEABench 2025 215 (Probe) – – – – – – Valid target on only 2/15 problems CADBench 2026

Img/Mesh*→*CAD 18,000 (3D) – – – – – Invalid shapes dominate IoU loss 2026  Hist.*→*Constr. (+edit) HistCAD 1,000 (Pred) – – – – – Edit pass: 52.4% acad., 29.0% ind. Op-CAD 2026

Op-level CAD steps Suite (3D) – – – – – – Chamfer/fillet edge selection UniCAD 2026

PC/Text/Img*→*CAD – High image*→*CAD error for VLMs 8,046 gen. (3D) – – – – – Text2CAD-Bench 2026

Text*→*CAD (4 tiers) 600 (3D) – – – – – 70–90% invalid on abstract prompts  Text/Dwg/Img*→*CAD RealCADBench 2026 1,770 / 12.6K (3D) – – – – Mean T–I: 56.5–81.2% exec, sIoU 0.11–0.22 OmniMech 2026

Dwg/MV/Vid*→*CAD 5K / 251K (3D) – – – – – GPT-5.5 (2D): 92.6% pass, 41.6% vol. err. P3D-Bench 2026

Text/Img*→*Part, Asm – Assembly part-matching F1 *≈*0.50 1,003 (3D) – – BenchCAD 2026

Img*→*CAD, Edit 17,900 (3D) – – – – – Collapse on held-out part families CADTestBench 2026

Text*→*CAD 200 (Pred) – – – – IoU misses requirement failures CADGenBench† 2026

![Equation 1](assets/3d-coding-foundations-representations-methods-benchmarks-and-applications-2be2b05e/eq-01.png)

Dwg*→*STEP, Edit 81 (3D) – – – – Interface-preserving STEP edits IterCAD-Bench 2026

Dwg*→*CAD, Edit 1,200 (3D) – – – – Mean CD hides failures (CD-TR)  Text/Dwg*→*CAD (2-stg) 100 (3D) – – – – – 30% of trials score zero Parametric CAD v3 2026  Task*→*GUI workflow CADWorld 2026 200 (Pred) – – – – 17.5% agent vs. 87.0% expert pass DrawScore† 2026

*∼*200 pts / 1,188 (Dwg) ∅ – IoU*≥*0.95 hides drawing errors CAD vs. drawings – – – – CivilCADBench 2026

Sheets*→*DXF 279 (2D) – – – – – – Layer-aware F1 only 59.9 CADEngBench 2026

Spec*→*Part, Edit, Asm 600 + 150 pairs (Pred) – – 58.1% of runnable parts fail eng./DFM CADAgentBench 2026

Spec*→*CAD, Optim. 200 (3D) – – – – Solver overfit; held-out loads fail

**Object-level procedural assets and materials (§6.2)** *Vector, shader, effect, brick, Three.js, and Blender programs* 6 Img/Text*→*SVG SVG-Bench 2025 10 sets (Img) – – – – – – Pixel metrics miss vector quality 6 Text/Img*→*SVG MMSVG-Bench 2025 Suite (Img) – – – – – – Long multi-element SVG programs MultiMat 2026

Img*→*Material graph Suite (Img) – – – – – – Brittle node-graph composition VFX-Bench 2026

Text/Video*→*Effect Suite (Rubric) – – – – – – Small tuned models trail agents BrickBench 2026

Text*→*LEGO build Suite (Probe) – – – – – – Valid builds below human designs Code3DBench 2026

Render*→*Three.js 1,012 (3D) – – – – – Geometry lags runtime success Nova3D-Bench 2026

Text/Img*→*Asset 54 (Rubric) – – – – – Best baseline 11/52; Nova3D 51/52 3DCodeBench 2026

Text/View*→*bpy – Exec. survivorship (*r*=0*.*45–0*.*89) 212/trk (3D) – – – 3DHarnessBench 2026

MV + cues*→*bpy 100 (3D) – – – GT part cues cut Betti err. 54% Text*→*Asset/Scene 3DCodeVerse 2026 Pairs (Rubric) – – – – – – Multi-domain asset orchestration 3DCodeEdit 2026

Script + instr.*→*Edit 2,592 (Rubric) – – – – – Mean edit success 37% (17 models)

MV*→*bpy, 5 skills 1,000 (3D) – – – – – – Cross-task skill transfer & reuse

EvoSkill3D-Bench 2026

CAD kernel,  FreeCAD,  Fusion 360, Ï Rhino, E Python/Manim,

## Icons:

Blender,

URDF, J MCP; host-agnostic: MuJoCo,

Unreal,

Three.js, \] p5.js, μ JS,

VFX,

DXF, multi-host,

separate 32,148-joint assembly subset \[36, 154\], AutoMate and JoinABLe annotate mechanical mating and joint relations \[153, 154\], DeepCAD quantizes 178K modeling sequences \[37\], and MFCAD labels machining-feature B-rep graphs \[505\]. To move past brittle token DSLs and sketch–extrude limits, recent corpora release richer native scripts and structured schemas. These include hierarchical Structured Parametric CAD Code (*SPCC*) in CAD-Llama \[208\], constraint-aware histories in HistCAD \[461\], 382K deduplicated Onshape FeatureScript models spanning 15 operations in CADFS \[128\], 76K human-authored OpenSCAD files in CodeCAD v2 \[127\], and *\>*170K JSONformatted CAD sequences paired with GPT-4.1 descriptions in CADmium \[506\]. A third wave adds multimodal, blueprint, and editing supervision: Text2CAD pairs DeepCAD solids with *∼*660K four-tier descriptions \[207\], Omni-CAD in CAD-MLLM adds aligned text, multi-view, and point-

**Table 7** (Continued.) Articulation, scene, game, and code-to-video tiers of Table 7; notation as above.

*Benchmark, host, task, and scale (§2–§3)* *Verification channels* *Diagnostic takeaway*

**Benchmark** **Year Host Input** *→***Task** **Scale (GT)**

## Primary bottleneck diagnosed

**Articulation and physical mechanisms (§6.3)** *Kinematic trees, joint frames, physical attributes, and rigs* PartNet-Mobility‡ Img/PC*→*URDF *∼*46 cls (3D) – Category starvation (*∼*46 classes) – – – – 2020 Ô Img/Text*→*Asset Artisan 2026 200 (3D) – – – Baselines collide or topple under gravity PhysX-Bench† Ô Img*→*Phys. asset Suite (Rubric) – – – – Weak scale, affordance & kinematics 2026 DivDynBench 2026

![Equation 2](assets/3d-coding-foundations-representations-methods-benchmarks-and-applications-2be2b05e/eq-02.png)

Asset*→*Rig + motion 850 (Probe) – – – – Multi-phase motion control E Video*→*Sim code – 7.7% of parameters within *±*20% PhySimCode 2026 2,430 (Vid) – – – – E Text*→*Sim code PhysCodeBench 2026 200 cases (Pred) – – – – – Runs but simulates wrong physics

**Scene-level layout and environment authoring (§6.4)** *Rooms, BIM models, Unreal and MuJoCo scenes, and scene edits* IR3D-Bench 2025

Img*→*Scene program – Relation accuracy *\<*0.30 1,500 (3D) – – – – BlenderGym 2025

Script + goal*→*Edit 245 (Img) – – – – Localized scene-edit drift Code-as-Room 2026

Top view*→*Room 41 (Rubric) – – – – – Direct VLM recall 17.8–42.2% BlenderWorld 2026

Brief*→*Project 223 (Rubric) – – – – Full pass on only 42.2% of briefs ReWorldBench 2026

Img*→*Scene, Edit 200 (3D) – – – – Physical scores lag layout accuracy Ï Scan*→*BIM/IFC S2Bench 2026 128 (3D) – – – – – 95.6% coverage but 63.2% mIoU r Text + IFC*→*Edit BIM-Edit 2026 324 (3D) – – – – Only 3.4% of tasks fully solved BlenderBench / VIGA 2026

Img*→*Multi-step edit 3 tiers (Img) – – – – – Multi-step edit accumulation Code4Scene 2026

Spec/Views*→*Scene 170 (Probe) – – – 34.2% of solved repairs alter extras SceneActBench 2026

JFrames*→*Scene state 520 (3D) – – – – Overall scores only 38.6–50.2 3DSceneBench 2026

Images*→*Sim world 471 (Probe) – – – – Best: func. 42.1; 28.6% complete

**Games and interactive 3D worlds (§6.5)** *Browser, Godot, Unity, and Unreal projects with playtests* WorldCoder-Bench 2026

Spec*→*Live world 205 / 2,026 (Probe) – – – – – State-transition contract failures WorldBench 2026

Spec*→*Voxel world 1 prompt / 5 tests / 280 pts (Rubric) – – – – – Unimplemented or unrendered items μ Prompt*→*Web game OpenGame-Bench 2026 150 (Rubric) – – – – – – 34.9% weighted reqs. not fully met μ Spec*→*3D game repo – Functional acceptance *̸*= enjoyment 108 (Probe) – – – 3D GameDev Arena 2026 s Repo + instr.*→*Edit GameDevBench 2026 333 (Probe) – – – – Cross-file scene trees; 53.8% pass Spec*→*Game, assets – Good assets *̸*= playable integration 3AGF-GameBench 2026 60 (Rubric) – – – VoxelCodeBench 2026

Text*→*Voxel build 220 (Rubric) – – – – – Spatial voxel construction Frontier3DBench 2026

Text/Img*→*Obj., Scene, World 145 (Probe) – – Runtime open-world behavior J Query*→*World, Edit VWE-Bench 2026 254 (Rubric) – – – – Collision-free placement 59–68%

**4D dynamics, generative rendering, and Code World Models (§6.6)** *Animation code, video-to-code, 4D proxies, and world state* E Topic*→*Lecture video 456 (Rubric) – – – – – Layout & knowledge-transfer gaps MMMC / TeachQuiz 2025 2025 6 μ Text*→*Motion gfx MoVer 5,600 (Probe) – – – – – 58.8% first-try pass (GPT-4o) E Prompt*→*Animation – API hallucination; exec *≤*0.667 ManiBench 2026 12 (Rubric) – – – – – – BVB 2026

Video*→*Anim. scene 288 (Vid) – – – – – Only 53.7% of spatial facts kept 4DCodeBench 2026

Video*→*4D code 200 (4D) – – Top: 0.91 static vs. 0.67 dyn. metrics E Video*→*Simulator Video2World 2026 222 (4D) – – – – 25.5% vs. 58.8% human-assisted 4DBuildBench 2026

Text*→*Dynamic scene 50 (Probe) – – – – – VLM scores tie; mechanisms differ SimCode4D 2026

Spec*→*Sim world 15 (Probe) – – – – – – Dynamic interaction 11/90 trials PrevisWorld 2026

T/I/V*→*3-tier previs 205 (Rubric) – – – – Fine-tier drop; V2C actions 26.1% WorldDraft†

![Equation 3](assets/3d-coding-foundations-representations-methods-benchmarks-and-applications-2be2b05e/eq-03.png)

4D draft*→*Video 432 (4D) – – – – Richer drafts hurt; 64% cue leakage ExeWorldBench 2026

Spec*→*Mechanism Suite (Rubric) – – – – – 82–100% exec; motion 1.04–6.32/10 VisPhyBench

\]Frames*→*Simulator 209 (Vid) – – – – – Runs (97.7%), wrong physics params CombatStateBench† 2026

∅– – State*→*Video 50 clips (Probe) – – – Death-state acc.: 8–58% vid. vs. 98% PWM CodeMemBench† 2026

∅– – Rollout*→*Video 43 (Vid) – – – – Appearance drift on re-entry

cloud annotations \[273\], Text-to-CadQuery and GenCAD-Code map prompts and rendered views onto 163K–170K executable CadQuery scripts \[126, 239\], CAD-Editor synthesizes locate-then-infill editing pairs \[301\], Ortho2CAD generates *\>*1M hidden-line orthographic STEP projections \[51\], and IterCAD pairs standard-compliant multi-view drawings with closed-loop editing trajectories \[304\]. Finally, to break the category ceiling of human archives, CAD-Recode procedurally generates 1M CadQuery programs with point clouds \[43\], and Zero-to-CAD 1M uses an autonomous agent inside an OpenCASCADE sandbox to accumulate 1M valid construction trajectories without human seeds \[317\].

### 6.2 Object-Level Procedural Assets and Materials

**Benchmarks and diagnosed bottlenecks.** At the single-asset and material level, evaluation harnesses test whether models emit executable vector, browser, or digital content creation (DCC) programs with clean geometry, valid topology, and editable structure (Table 7). Three bottlenecks recur across runtimes:

- **Format breadth versus structural and physical validity.** Across 2D vector, material, effect-graph, discrete-assembly, and web targets, pixel similarity and runtime pass rates

routinely conceal brittle program structure. On `SVG`, scientific TikZ, and symbolic-graphics suites, pixel metrics miss vector cleanliness, transformation invariance, and long multi-element path coherence \[105–107, 479, 507\]. Procedural shaders and real-time effect trees expose fragile node composition where small fine-tuned models trail coding agents \[373, 472\]; text-to-LEGO builds still trail human designs on BrickBench \[473\], Three.js geometry lags runtime success on Code3DBench \[182\], and on Nova3D-Bench the strongest baseline satisfies only 11 of 52 explicit numeric and count constraints compared with 51 for Nova3D \[474\].

- **Blender crash survivorship and cue sensitivity.** In headless Blender (bpy), single-turn generation suffers steep crash rates and execution survivorship bias on BlenderLLM’s 700-task CADBench \[216\] and on Infinigen-derived and multi-domain benchmarks in 3DCodeBench, 3DCodeData, and 3DCodeVerse \[136, 384, 404, 508\]. On 3DHarnessBench (100 objects), controlled 10-instance ablations show that ground-truth camera poses cut Chamfer error by 61% and part measurements cut normalized Betti-number error by 54% (§7.2) \[475\]. Complementary single-image evaluation on the 2,000-task CAS-Bench tests feedforward GeoFunc synthesis against multi-turn coding agents \[141\].

- **Brittle localized editing and weak cross-task skill reuse.** Maintaining an existing script or transferring modeling idioms across assets remains far harder than isolated generation. Localized revisions across 2,592 instructed edits in 3DCodeEdit average only 37% success across 17 models without disturbing untouched views \[476\], while EvoSkill3D-Bench shows that feedback-driven skill acquisition and multi-skill composition across five Blender idioms still transfer poorly across tasks \[477\].

**Dedicated datasets.** Non-code 3D and appearance archives, including ShapeNet \[509\], PartNet (573K parts across 26.7K shapes \[510\]), Objaverse and Objaverse-XL (800K to 10M+ web assets \[447,

511\]), and MatSynth (*\>*4,000 4K PBR texture-map sets, released without procedural shader node graphs \[512\]), supply shape and reflectance targets but no executable construction workflows. Dedicated object-coding corpora close this gap along three axes. First, DCC instruction corpora teach idiomatic Blender operator sequences: BlendNet pairs 12K instructions with bpy scripts \[513\], BlenderLLM curates paired CAD/modeling scripts \[216\], and BlenderLore organizes 22,360 Blender project instances linked to *\>*3K modeling tutorial videos, pairing an ongoing Hugging Face release (.blend assets, previews, and Markdown tutorials) with an agentic reproduce.py reconstruction pipeline on GitHub \[514\]. Second, relabeled vector archives and procedural generators scale structural supervision across formats: SVG-Stack (2.1M) and MMSVG-2M (2M) relabel web `SVG` programs \[105, 107\], DaTikZ and DaTikZ-V4 scale scientific TikZ code \[106, 507\], StableText2Brick curates *\>*47K physically stable LEGO assemblies \[215\], VLMaterial mutates 1,640 seed graphs into *\>*550K Blender shaders \[143\], and 3AGameFactory-VFX recombines 14K effect trees \[472\]. For procedural meshes, MeshCoder synthesizes up to 1M part-decomposed Infinigen \[136\] bpy scripts (100K released \[279, 515\]), while 3DCodeData samples 60 seeds across 212 Infinigen factories (12,720 rollouts), illustrating why splits must hold out entire factories rather than random seeds \[508\]. Third, cross-domain and repair corpora, including 3DCodeVerse-2M \[448\], CAS-600K (521K translated programs from 24 public corpora plus 96K agent-synthesized GeoFunc triplets \[141\]), and 3DCodeFactory \[449\], supervise unified asset synthesis and multi-turn error recovery.

### 6.3 Articulation and Physical Mechanisms

**Benchmarks and diagnosed bottlenecks.** Moving from rigid assets to actuatable mechanisms requires verifying kinematic part trees, joint axes and limits, collision clearance, and governed physical dynamics (§2.5, Table 7). Three bottlenecks stand out:

- **Category starvation in repurposed kinematic splits.** Early programmatic articulation (`URDF`, `MJCF`, and kinematic scripts) relied on repurposed PartNet-Mobility and GAPartNet test splits \[151, 478\] to score joint accuracy, axis error, and motion sweeps across pipelines such as Real2Code, Articulate-Anything, MARC, and 3DCodeVerse \[44, 156, 295, 384\] (whereas CAD assembly generators such as ArtiCAD evaluate on dedicated multi-part CAD suites \[155\]). These household splits cover roughly 46 categories and omit full dynamic properties.

- **Physical instability, missing attributes, and multi-phase motion control.** Testing beyond geometric part trees exposes severe physical failures. Unified evaluation on 200 Artisan cases (covering ArtVIP/LightWheel references, stability prompts, and mass-calibrated ABO assets) shows that generated mechanisms routinely self-collide or topple under gravity \[483\]. On in-the-wild rigid, deformable, and articulated objects, PhysX-Bench shows that models strong on geometry and appearance still lag on absolute scale, affordance, and kinematics \[484\], while DivDynBench (the 850-task benchmark of 3AGameFactory-Motion across six morphology categories) highlights persistent failures in rigging and multi-phase motion control \[191\].

- **Executable simulation code with wrong physical parameters.** Even when simulation scripts compile and run cleanly, their underlying physics often deviates from reality. On video-to-code physics recovery in PhySimCode, the strongest model recovers only 7.7% of parameters within *±*20% \[164\]; on text-to-Genesis evaluation across 200 tasks and 436 expert assertions in PhysCodeBench, runnable code routinely violates physical laws \[485\]; and on 334 human-verified physics-animation tasks across 52 concepts in SimuScene, top LLMs reach just 21.5% Avg@8 \[516\].

**Dedicated datasets.** Early kinematic repositories, such as Shape2Motion \[281\], PartNet-Mobility in SAPIEN \[151\], GAPartNet (8,489 actionable parts across 1,166 objects \[478\]), and synthetic image-to-`URDF` pairs in URDFormer \[157\], anchored initial articulation learning across a few dozen household categories but lacked calibrated dynamics. To add physical attributes, ArtVIP curates calibrated OpenUSD digital twins (206 objects across 26 categories in its initial release, expanded to 992 objects across 9 super-categories and 37 subcategories) \[517\], while PhysXNet \[518\], PhysX-Mobility (*\>*2K objects \[158\]), and PhysXVerse (8.7K assets across 2.9K categories \[484\]) label absolute scale, material, mass, affordance, and kinematics. To break category starvation, procedural and agentic pipelines synthesize executable articulation at scale: Infinite Mobility generates `URDF` trees procedurally \[519\], Articraft verifies 10K category-level articulated programs via 3D motion probes \[520\], and RFW-A scales agentic synthesis to 402K articulated assets across 531 categories \[521\], alongside `URDF` supervision in 3DCodeVerse-2M \[448\]. For governed physical simulation code, PhySimCode procedurally generates 160.6K SciPy and PyBullet scripts spanning 162 physics phenomena with paired videos and structured reasoning traces \[164\], complemented by 7,659 physics-animation scripts in SimuScene \[516\].

### 6.4 Scene-Level Layout and Environment Authoring

**Benchmarks and diagnosed bottlenecks.** Composing multiple assets, lights, cameras, and architectural shells introduces relational spatial constraints and stateful editing hazards absent in single-object synthesis (Table 7). Three bottlenecks dominate across indoor, BIM, and simulator suites:

- **Relational layout collapse and occlusion omissions.** Generating or reconstructing complete scenes exposes persistent spatial-relation errors, object interpenetration, floating placements, and missed occluded objects. Inverse scene-coding and room suites record low

**Table 8** Fifty training-corpus and reference-dataset entries for 3D coding across the six tiers of Section 6 plus cross-tier omnibus corpora (continued below). **Curation** traces four stages: 1 human/3D seeds, 2 multimodal 4 agent/trace rollouts. **Bottleneck addressed** links to Table 7 suites relabeling, 3 procedural factories, and (*→*), and **Natural lineage unit** marks the split boundary needed to prevent template leakage. Additional icons and notes appear below.

*Corpus, scale, and target format (§2–§6)* *Supervision* *Targeted failure mode & lineage unit (§7.2)*

**Dataset / Corpus** **Year** **Scale & unit** **Target format Curation** **Bottleneck addressed & scope** **Natural lineage unit**

**CAD and engineering design (§6.1)** *Human CAD archives, relabeled prompts and drawings, synthetic and agentic CadQuery* ABC 2019 1M B-rep models

1 Human seed Solid targets without construction code Onshape document ̈ SketchGraphs 2020 15M 2D sketches 1 Human seed 2D constraint priors; no 3D operations Parent CAD document  1 Human seed Design histories & assembly splits Source user design Fusion 360 Gallery 2021 8,625 seqs.; 32K joints \[154\]  DeepCAD 2021 178,238 CAD histories 1 Human seed Bespoke token DSL underuses code priors Deduplicated solid  *∼*660K prompts Tiered expert prompts (*→*Text2CAD-Bench) Text2CAD 2024 2 Relabel DeepCAD part Text-to-CadQuery 2025 170K prompt–code pairs

Token DSL to Python (*→*CADTestBench) 2 Relabel DeepCAD part *\>*163K image–code pairs GenCAD-Code 2025

Render-to-code grounding (*→*CADBench) 2 Relabel DeepCAD part CAD-Recode 2025 1M scripts

Human-CAD category ceiling (*→*CADBench) 3 Procedural Generator rule CADFS 2026 382,609 dedup. histories

1 Human seed Ops beyond sketch–extrude (*→*Op-CAD) Onshape part - 1 Human seed Idiomatic CSG scripts (*→*P3D-Bench) CodeCAD v2 2026 76,047 files Author repository *\>*1M orthographic views Ortho2CAD 2026

Blueprint blindness (*→*IterCAD-Bench, CADGenBench) STEP solid 2 Relabel Zero-to-CAD 1M 2026 1M agent sequences

No human seeds; OCC-verified (*→*BenchCAD) 4 Agent/trace Agent seed family IterCAD 2026 30K SFT/RL samples

Drawing-edit loops (*→*IterCAD-Bench) 4 Agent/trace Seed operation set

**Object-level procedural assets and materials (§6.2)** *Part and appearance targets, DCC scripts, and vector, shader, effect, and brick programs* ShapeNet/PartNet 2015/18 51K shapes / 573K parts

1 Human seed Part-hierarchy targets without code Parent 3D object *\>*4,000 4K PBR map sets MatSynth 2024

1 Human seed Appearance targets; texture maps only Source material BlendNet 2024 12K instruction pairs

DCC operator idioms (*→*3DCodeBench) 2 Relabel Base Blender script 6 2D vector priors (*→*SVG-Bench, MMSVG-Bench) SVG-Stack/MMSVG-2M 2025 2.1M / 2M SVGs 2 Relabel Source SVG asset *\>*47K brick builds StableText2Brick 2025

Physical buildability (*→*BrickBench) 3 Procedural ShapeNet obj. (28K) *\>*550K shader programs VLMaterial 2025

Brittle node graphs (*→*MultiMat) Seed shader (335*×*) 3 Procedural MeshCoder 2025 1M / 100K released

Part decomposition (*→*3DCodeBench) 3 Procedural Object factory 3AGameFactory-VFX 2026 14,064 effect trees

Cross-engine effect validity (*→*VFX-Bench) Seed tree (37*×*) 3 Procedural 3DCodeData 2026 12,720 asset rollouts

Factory coverage (*→*3DCodeBench) Factory (60*×*) 3 Procedural BlenderLore† 2026 22,360 project inst.

Op sequences & parts (agentic repo) (*→*3DCodeBench) Tutorial video (*\>*3K) 4 Agent/trace

**Additional icons** (beyond Table 7): - OpenSCAD,

JSON, Ð DSL script,  ̈ sketch constraints,  CAD tokens,

GLSL,

mesh/PBR, ú OpenUSD, \_ execution traces, K motion/camera splines. **Notes:** Auxiliary datasets cited only for narrative context in Section 6 lie outside this 50-corpus catalog.†Targeted project release scale.

**Table 8** (Continued.) Articulation, scene, game, code-to-video, and cross-tier omnibus corpora of Table 8; notation as above.

*Corpus, scale, and target format (§2–§6)* *Supervision* *Targeted failure mode & lineage unit (§7.2)*

**Dataset / Corpus** **Year Scale & unit** **Target format Curation** **Bottleneck addressed & scope** **Natural lineage unit**

**Articulation and physical mechanisms (§6.3)** *Kinematic annotations, digital twins, physics labels, and procedural and agentic URDF*

Mass & friction labels (*→*PhysX-Bench) 2 Relabel PartNet object Category starvation (*→*Artisan) Infinite Mobility 2025 Unbounded generator 3 Procedural Category program ú 1 Human seed Calibrated dynamics (*→*Artisan) ArtVIP 2026 206 (v1) / 992 (v2) obj. Digital twin PhysXVerse 2026 8.7K assets / 2.9K cats.

In-the-wild physics labels (*→*PhysX-Bench) 2 Relabel PartVerse asset E Motion-probe verification (*→*Artisan) 4 Agent/trace Category prompt Articraft 2026 10K assets / 245 cats. 46-class starvation (*→*Artisan, PhysX-Bench) 4 Agent/trace Category generator RFW-A 2026 402K assets / 531 cats. E Video-to-physics params (*→*PhySimCode) 3 Procedural Physics phenomenon (162) PhySimCode 2026 160.6K sim scripts

**Scene-level layout and environment authoring (§6.4)** *Static room priors, procedural environment generators, and scene-edit rollouts* 3D-FRONT 2021 18,968 rooms

Interactive houses (*→*SceneActBench) 3 Procedural House-spec sampler Ð Structured layout scripts (*→*IR3D-Bench) ASE / SceneScript 2024 100K indoor scenes 3 Procedural Procedural floorplan RoboCasa 2024 2.5K assets

Physics-ready kitchens (*→*3DSceneBench) 3 Procedural Fixture family Infinigen Indoors 2024 Unbounded generator

Interpenetration & floating (*→*IR3D-Bench) 3 Procedural Constraint template BlenderFORGE 2026 9,000 edit tasks

Scene-edit drift (*→*BlenderGym, Code4Scene) 4 Agent/trace Source scene

**Games and interactive 3D worlds (§6.5)** *Requirement-anchored repositories and debugged game projects* μ Multi-file web games (*→*OpenGame-Bench, 3D GameDev Arena) Game seed query 4 Agent/trace GAMEGO 2026 55,060 trajectories μ Playability debugging (*→*OpenGame-Bench) OpenGame 2026 5 template families 4 Agent/trace Phaser repository

Multi-level proxy drift (*→*PrevisWorld, WorldDraft) 4 Agent/trace Source video E Visual self-correction (*→*ManiBench, MMMC) ManimData 2026 24,034 revision records 4 Agent/trace STEM prompt / script

**Cross-tier omnibus corpora** *Web-scale assets, multi-runtime code, and multi-turn repair trajectories spanning several tiers* Objaverse / XL 2023 800K / 10M+ assets

Image-to-code beyond CAD (*→*3DCodeBench) 2 Relabel Program skeleton (386K) 3DCodeFactory 2026 5,045 trajectories

relation accuracy (*\<* 0*.*30 on IR3D-Bench) and wide direct-VLM object recall gaps (17.8– 42.2% on Code-as-Room) \[254, 486\]. Fine-grained requirement checks on 500 descriptions in SceneEval \[526\] and holistic 3D layout regression over 1,000 re-renderable Blender scenes in IDEAL-Bench (peaking at 62.1/100) \[527\] confirm that VLMs recognize objects far better than they measure spatial extent. At fuller project scale, open-ended Blender briefs pass all checks on at most 42.2% of BlenderWorld cases \[488\], physical plausibility lags layout accuracy on ReWorldBench \[489\], and architectural scan-to-BIM reconstruction in S2Bench achieves 95.6% element coverage yet only 63.2% volumetric mIoU \[490\].

- **Collateral drift during localized edits and GUI workflows.** Modifying an existing scene without disturbing untouched objects, lighting, or topology is substantially harder than greenfield synthesis. Multi-step visual editors accumulate drift across turns in Blender \[55, 487\], 34.2% (64 of 187) of target-recovering Code4Scene repairs in native Unreal Engine inadvertently alter unrelated objects \[189\], and structured edits over `IFC` building models in BIM-Edit are fully solved on only 3.4% of 324 tasks \[491\] (complemented by 1,027 adaptive-exploration BIM queries across 37 IFC models in IFC-Bench v2 \[528\]). General desktop GUI-action benchmarks reveal similar long-horizon fragility across creative and 3D software \[480, 481\].

- **Visual plausibility without physical or post-action functionality.** Scenes that pass static visual inspection often break once an embodied agent interacts with them. Verifying hidden post-action geometry across 520 action trials in SceneActBench keeps overall scores in the 38.6–50.2 range \[492\], while room construction across 49 MuJoCo environments in 3DSceneBench peaks at a 42.1 functional score and 28.6% full task completion under the top evaluated configuration \[493\].

**Dedicated datasets.** Static indoor repositories, including 19.0K furnished rooms in 3D- FRONT \[522\], 1,287 photorealistic inverse-rendering scenes in OpenRooms \[523\], and 27.8K LLM-annotated indoor layouts in IL3D \[529\], provide layout and lighting priors without executable placement programs. To supply programmatic layout logic and physical validity, procedural generators synthesize structured scenes at scale: ProcTHOR generates 10K embodied-AI houses \[334\], ASE / SceneScript pairs 100K procedurally generated indoor scenes with structured scene-language scripts \[168\], RoboCasa composes 2.5K articulated kitchen assets into procedural MuJoCo environments \[524\], Infinigen Indoors solves explicit spatial and structural constraints over procedural Blender interiors \[175\], and InternScenes integrates *∼*40K collision-resolved, simulatable scenes with dense small-item layouts \[530\]. For localized revision, BlenderFORGE distills 9,000 multi-turn editing rollouts \[53\] alongside reference-guided scene trajectories in 3DCodeFactory \[449\].

### 6.5 Games and Interactive 3D Worlds

**Benchmarks and diagnosed bottlenecks.** Unlike resting scenes, playable browser environments and game engines require multi-file repository coordination, user-input handlers, and deterministic runtime state transitions (Table 7). Three bottlenecks dominate across web and production-engine suites:

- **Runtime state-contract failures and unrendered features.** In browser-native WebGL harnesses, code that compiles and looks complete in source files often fails live checks. Automated StateProbe checks across 2,026 tasks in WorldCoder-Bench (205 in its held-out Core split) expose persistent state-transition contract failures \[183\], while autonomous biome navigation and clock-control checks in WorldBench catch features written in code that never render or execute \[184\]. Even on web games, 34.9% of weighted game-mechanic requirements go

partially or wholly unmet for the full system on OpenGame-Bench \[350\], with end-to-end agent synthesis further stress-tested across 124 queries in GameGoBench \[335\] and playable-game specifications in SWE-Game \[531\].

- **Acceptance passes and standalone assets without playable fun.** Functional execution and polished assets do not guarantee an engaging game. Long-horizon browser creation in 3D GameDev Arena (108 from-scratch games across 14 genres, averaging *∼*1,000 LLM calls per game) shows that functional acceptance diverges sharply from blind human enjoyment \[494\]. Multi-engine evaluation across Unity, Godot, Three.js, and Unreal Engine 5 in 3AGameFactory-GameBench (3AGF-GameBench) confirms the same split: strong standalone assets routinely fail to integrate into playable loops \[495\].

- **Cross-file scene-tree fragility and open-world placement physics.** Production engines and MCP-mediated worlds strain multi-file synchronization, networking, and physical placement. Multi-file Godot edits spanning GDScript, .tscn scene trees, shaders, and physics stall at 53.8% pass rate on GameDevBench \[187\]; Unity scene and scripting tasks are evaluated in UnityBench-Mini3D \[532\]; and 110 Unreal Engine 5 C++ tasks with Play-in-Editor and cross-client replication checks in GameEngineBench peak at 46.4% pass@1 \[533\]. At open-world scale, Unreal voxel builds and tiered Blender/UE5 harnesses expose fragile spatial assembly and runtime behavior \[188, 496\], while collision-free placement on VWE-Bench (254 held-out test queries drawn from 6,828 multimodal queries over 2,616 assets and 323 seed worlds) reaches only 59–68% \[497\].

**Dedicated datasets.** Static asset archives \[511\] and single-turn modeling scripts do not supervise multi-file engine architectures or interactive event loops. Dedicated corpora therefore record agentic repository construction and debugging: GAMEGO expands real web-game seeds into requirement documents and 55,060 development trajectories spanning 2D, 2.5D, and 3D browser games \[335\], and OpenGame pairs execution-grounded pretraining and RL data with reusable project templates and verified debugging skills \[350\]. Cross-tier corpora complement these with executable Three.js programs in 3DCodeVerse-2M \[448\] and 5,045 rubric-filtered multi-turn Blender and Three.js trajectories in 3DCodeFactory \[449\].

**6.6** **4D Dynamics, Generative Rendering, and Code World Models**

**Benchmarks and diagnosed bottlenecks.** At the 4D temporal frontier, harnesses evaluate programmatic animation, 3D-proxy-conditioned video generation, and persistent Code World Models (§2.7, §5.5, Table 7). Across symbolic renderers and neural generative renderers \[12\], four bottlenecks stand out:

- **API hallucinations and spatiotemporal logic errors in symbolic animation.** Direct code-to-video synthesis breaks down on both API usage and temporal choreography. In Manim educational videos, API hallucinations cap execution rates on ManiBench, while layout and knowledge-transfer gaps persist across MMMC, TeachQuiz, and TheoremExplainBench \[54, 193, 499\]; in motion graphics and general-purpose code-to-video synthesis, first-order spatiotemporal logic checks in MoVer and 2,100+ T2V, I2V, and V2V tasks in Code2Video-Compass expose frequent timing, dynamic-animation, and state-dependency errors \[498, 534\].

- **Perceptual fidelity without dynamic or physical truth in video-to-code.** Inverse 4D coding agents often reproduce static appearance while failing on motion and contact physics. Across Blender suites, BVB retains only 53.7% of spatial facts \[500\], and on 4DCodeBench the top frontier model drops sharply from static perceptual and 3D-geometry metrics (0.91)

to 2D/3D dynamic motion metrics (0.67) \[501\]. In physics sandboxes, autonomous video-to-simulator synthesis trails human-assisted workflows on Video2World (25.5% vs. 58.8%) \[502\], VLM judges tie on dynamic scenes whose underlying mechanisms differ in 4DBuildBench (SimWorlds) \[192\], joint semantic–physical checks on 80 PhyWorldBench cases expose large gains for verified simulation code over pure video generators \[202\], MuJoCo contact and reachability across 15 SimCode4D tasks succeed in only 11 of 90 dynamic interaction trials \[61\], and PhysCodeGym reruns reconstructed Blender scenes under counterfactual physical perturbations (§7) \[482\].

- **Upstream proxy collapse and source-cue leakage in offline generative rendering.** In offline proxy-to-video rendering \[12\], errors compound across the coding-to-rendering boundary. PrevisWorld shows upstream Blender agents degrading steeply from coarse spatial blockouts to articulated actions and fine part detail, with video-to-code action accuracy averaging 26.1% (versus 60.1–61.2% for text/image-to-code) \[503\]. Downstream, WorldDraft’s 3 *×* 3 factorial study across 432 cases reveals a striking paradox: finer 4D draft proxies can hurt visual quality and trigger up to 64% source-cue leakage when proxy appearance conflicts with target attributes \[206\].

- **Causal-mechanism errors and long-horizon memory drift in Code World Models.** Early symbolic world-model benchmarks such as ByteSized32 tested Python text-game simulators \[428\]; recent interactive world-model suites extend these evaluations to 3D mechanics and neural video rendering. ExeWorldBench exposes wide gaps in causal mechanism motion quality (1.04–6.32/10 despite 82–100% execution) \[190\], while VisPhyBench in VisPhyWorld shows web simulators executing reliably (97.7%) yet misestimating physical parameters \[436\]. At longer horizons, CombatStateBench measures entity-death state accuracy across 50 events (8–58% for pixel-video baselines versus 98% for OBB-conditioned PWM) \[99\], CodeWM 2.0 stresses 30-minute interactive streaming stability \[64\], and memory suites (CodeMemBench in MemoRenderer and Expedition-33 with 165 settings in Paintress) reveal appearance drift whenever previously visited objects re-enter view \[205, 504\].

**Dedicated datasets.** To address multi-granularity proxy sensitivity and long-horizon streaming drift, Code World Model 2.0 extends CodeWM’s aligned proxy–observation pairs into a *∼*200-hour multi-granularity proxy–video corpus \[58, 64\], complemented by multi-fidelity white-box and colored 3D proxy streams paired with RGB videos in WorldRender \[535\]. Each sequence pairs structural proxies (from coarse blockouts to fine articulated geometry), appearance references, and language with video observations, augmented by self-generated rollout histories for Progressive Forcing (*ProForcing*) causal distillation. For program-state and symbolic-animation supervision, Meta’s CWM mid-trains on Python interpreter and Docker observation–action execution traces \[316\], while ManimData curates 24,034 render-verified Manim generation and visual self-correction trajectories \[525\]. In camera and motion planning, LAMP procedurally synthesizes 400K motion-DSL programs and synchronized trajectories for controllable video generation \[200\]. By contrast, ChatCam curates roughly 1K manually crafted conversational camera trajectories over radiance fields without object motion \[199\], and CinemaTraj evaluates a zero-shot LLM camera agent on ScanNet++ without releasing a new training dataset \[201\].

## 7 Evaluation and Verification

Section 6 described what each benchmark asks a model to produce. This section asks what the benchmarks check and when their scores can be compared. We first examine which properties the 71 public suites in Table 7 verify, and ask whether their criteria suit the task and whether their

checkers apply them correctly (§7.1). We then discuss four confounders that make reported scores hard to compare: execution survivorship, access to target information, correlated test items, and geometric normalization and alignment (§7.2). Finally, we propose a protocol for testing whether a newly inferred program still behaves as intended after it is edited (§7.3).

### 7.1 Verification Channels and Coverage

Executing a program yields geometry *G*, appearance *M*, and state Σ (Eq. 1), and a benchmark can check any of them. We code each suite by what its released harness scores rather than by what its paper sets out to measure, and count a channel as present only when the harness produces a score for it. This gives eight channels (Table 7; Figure 9a):

- **Exec** (all 65 program-, scene-, or action-emitting suites). The program, edited scene, or action trace runs or loads cleanly in its host (Blender, a CAD kernel, a browser, a game engine, or a simulator) without an exception, a timeout, or an empty result. Some CAD harnesses are stricter; CADEngBench also requires a valid B-rep solid that survives STEP export and re-import \[470\].

- **Geom** (61%) and **Topo** (8%). Geom compares the resting geometry with a reference or with stated requirements, using Chamfer distance, volumetric IoU, F-score, dimension checks, or, in DrawScore, agreement with the projection lines of an engineering drawing \[463\]. Topo checks mesh or B-rep topology, for example through Betti-number error or executable B-rep predicates \[458, 475\].

- **Vis** (62%). Rendered images or videos are compared with a reference using CLIP, SigLIP-2, or DINOv2/v3 features, or are graded by a VLM or human judge \[188, 404, 488\].

- **Edit** (21%). The model changes a program, history, or project supplied by the benchmark, and the result must make the requested change while leaving everything else intact \[187, 189, 459, 476, 487\]; see §3.5 (HistCAD instead predicts masked sketch constraints without seeing the downstream dimensional edit that its evaluator subsequently applies \[461\]).

- **State** (41%). Runtime behavior is checked against a specification: physics or FEA results, the scene after an action, browser state transitions, or playtests \[183, 187, 192, 416\].

- **Eff** (38%). Token use, latency, or monetary cost is reported alongside quality.

- **CF** (1 of 71, partial). The benchmark applies a held-out intervention to a complete program *newly generated* by the model through an existing program interface and re-executes it without rewriting source code. Under this definition, only CADEngBench includes a counterfactual check, limited to parameter sweeps: it rebuilds each generated build(params) function over a family of parameter states, checks how the geometry follows the parameters, and repeats its FEA comparison at every state \[470\].

Coverage differs sharply across the tiers of Section 6 (Figure 9a). CAD suites almost always check geometry (18 of 19) but seldom appearance or runtime state (4 of 19 each). Object-level suites mostly check appearance (10 of 12) and rarely behavior (1 of 12). Articulation, game, and code-to-video suites usually check runtime state (22 of 29) but seldom edits (4 of 29). Only six suites check mesh or B-rep topology. Counterfactual interface checks are the rarest. Among the 71 general task suites in Table 7, apart from the parameter sweep in CADEngBench, none intervenes on an appearance program (for example, relighting a scene or changing a material node shared by several parts), moves a parent link to test whether joint frames follow, or alters the physical conditions of a simulation without rewriting source (Nova3D separately evaluates source-level local edits on 18 generated assets using automated validity, addressability, and hierarchy checks alongside blinded review, confirming

14 successful edits with locality preserved in all 18 cases \[474\]). Two dedicated perturbation studies analyzed alongside Table 7 evaluate counterfactual interventions in greater depth: DepthBenchCAD compares five generation systems across two CAD environments by re-executing generated CadQuery build(params) functions at 16 frozen parameter states per program \[460\], and PhysCodeGym compares nine coding agents on 156 physics tasks by rerunning copies of reconstructed Blender scenes under altered physical conditions, for example by redirecting a billiard ball toward the table edge to test whether it falls \[482\].

**Evaluation criteria and checker validity.** Coverage counts show what a benchmark scores, but not whether its criterion fits the task or whether its checker applies that criterion correctly. Consider the desk of Section 3.1: the request asks for three drawers but leaves their placement open. Suppose the reference desk has all three on the left. A candidate with three drawers on the right meets the request, whereas a candidate that is closer to the reference silhouette but has only two drawers does not, even though a visual similarity score may prefer it. When the task is generation from text, the reference is only one acceptable design, so drawers on the right are not an error. When the task is reconstruction of that particular desk, the reference is the target, and both the number and the placement of the drawers should be checked.

Even a suitable criterion can be applied incorrectly. WorldBench tested its judge by removing five features from a copy of one generated world, so that the correct verdict for each was known. One feature was deleted outright, while the code of the other four stayed in the file but never ran. A judge that read only the source gave full credit to all four of these. The WorldBench judge, which also checks frames captured from the running world, cut the credit kept on the removed features by about a third, from 5.44 to 3.55 of 7.11 points \[184\]. PhysCodeGym similarly checks its physicalvalidity protocol by perturbing submitted scenes and injecting known defects \[482\]. Execution checks also depend on the host version. In 3DCodeBench, most failures arise from mismatches with the Blender 5.0 API, and for two earlier-generation models excluded from its main analysis about 85% of failures are errors caused by API changes between Blender 4.x and 5.0 \[404\]. Benchmarks should therefore pin and report the host version, so that a difference in execution rates is not mistaken for a difference in modeling ability, and should validate their checkers on cases with known answers.

### 7.2 Confounders in Score Comparison

Scores reported on the same benchmark are often not comparable across papers. Four factors account for much of the difference, and Figure 9(b–c) quantifies the first two.

**Execution survivorship.** On 3DCodeBench, single-turn models produce a valid Blender result for 44.8–88.7% of text-to-3D tasks \[404\]. If a quality metric *q* is averaged only over successful runs ( ̄*q*valid), models with different execution rates *r* are scored on different subsets of tasks. If every failed task receives a fixed score *q*0, the mean over all tasks is

̄*q*all = *r*  ̄*q*valid + (1 *−r*) *q*0*.* (23)

A higher  ̄*q*all can therefore come from a higher *r* alone, and  ̄*q*valid can fall when a system begins to pass harder tasks. 3DCodeBench shows both effects (Figure 9b). Running nine backbones inside coding-agent harnesses raises *r* to 98.6–100%, yet SigLIP-2 over executable outputs drops for eight of them. On the tasks for which both settings produce executable output, the averages barely move across the eight in-budget backbones (*−*0*.*010 SigLIP-2, +0*.*001 Chamfer distance, *−*0*.*003 Uni3D) \[404\]. The harness thus improves execution reliability, while mean quality on these shared tasks changes little, and neither  ̄*q*valid nor  ̄*q*all reveals this on its own. Comparisons should report *r*,  ̄*q*all

**What do public 3D coding benchmarks verify? (§7.1)** a **71 suites · 65 check Exec**

**Verification channels scored across six spatial/dynamical tiers and their primary automated oracles**

## CAD

## Objects

**Articul.**

## Scenes

## Games

## Video/CWM

**Channel & harness oracle** **All 71 suites (count · share)** **n = 14**

**n = 19**

**n = 12**

**n = 6**

**n = 11**

**n = 9**

**Exec** **program runs in its host** **17/17** **12/12** **5/5** **11/11** **9/9** **11/11** **exit=0, non-empty, STEP round-trip**

**100%\*** **65/65**

**Geom** **resting geometry vs. target** **18/19** **5/12** **3/6** **10/11** **3/9** **4/14** **CD, IoU, F1, 2D proj. lines**

**61%** **43/71**

**Topo** **mesh / B-rep topology** **0/6** **0/9** **4/19** **1/12** **0/11** **1/14** **Betti** Δβk**​, watertight, B-rep pred.**

**8%** **6/71**

**Vis** **rendered appearance** **4/19** **10/12** **5/6** **8/11** **7/9** **10/14** **CLIP, SigLIP-2, DINOv2, VLM judge**

**62%** **44/71**

**Edit** **edits to supplied code** **0/6** **0/14** **5/19** **1/12** **5/11** **4/9** **target** Δ **+ unedited invariance**

**21%** **15/71**

**State** **runtime / physics state** **4/19** **1/12** **6/6** **2/11** **6/9** **10/14** **MuJoCo, CalculiX FEA, StateProbe**

**41%** **29/71**

**Eff** **tokens, latency or cost** **9/19** **2/12** **2/6** **5/11** **4/9** **5/14** **prompt/gen tokens, wall-clock s, $**

## CF

**edits to inferred code** 0 0 0 0 0 **1 partial** **re-execute build(params) + FEA**

**38%** **27/71**

**1.4%** **1/71** **CADEngBench param sweep only**

**\*Exec counted over 65 applicable suites. DepthBenchCAD & PhysCodeGym add domain CF checks.** **Checker audit: WorldBench code-only judge credits 4/5 deleted features · pin Blender 5.0**

**Agent harnesses rescue execution, not shape quality** b

**3DCodeBench (9 backbones, 600–900 s budget):** **Single turn**

## Agent harness

Δ **Execution rate** r **(44.8–88.7% → 98.6–100%)** **SigLIP-2** q̄ valid​

**Gemini 3.5 Flash**

**45**

**−0.021**

**Gemini 3 Flash**

**61**

**−0.005**

**Gemini 3.1 Flash Lite**

**61**

**−0.034**

**GPT-5.4 mini**

**67**

**Gemini 3.1 Pro**

**70**

**−0.002**

**Claude Sonnet 4.6**

**−0.012**

**GPT-5.4**

**86**

**−0.007**

**GPT-5.5**

**Claude Opus 4.7**

**−0.004**

**40%** **60%** **80%** **100%** **0.12** **0.15** **0.18**

**median** Δ**r: +28.8 pts** **Decomposition:** q̄ all​=r·q̄ valid​+(1−r)·q0​

**Tasks where both outputs execute (**SA​ ∩SB**​): SigLIP-2 −0.010 · Chamfer +0.001 · Uni3D −0.003**

## Extra target measurements improve scores

## c

**3DHarnessBench (10 instances, 1 agent) · target-cue access** ot**​ (§7.2)**

ot**​: no GT cues**

ot**​: GT mesh cues**

## + box, center,

## Images only

## part dims

## parts out of

## closer fit

## proportion

**−0.017**

**CD 15.0 · Betti .905**

**CD 8.4 (−44%)**

**SigLIP-2: 0.917**

**SigLIP-2: 0.931**

**Chamfer (×10−3​) ↓**

## Betti-number error ↓

**0.000**

**15.0**

**.905**

**−44%**

**−54%**

**.709**

**10.3**

**9.9**

**.578**

**8.4**

**.419**

## Images

## +Global

## +Parts

## +Both

## Images

## +Global

## +Parts

## +Both

**SigLIP-2: 0.917 → 0.931 (+Both) · GT camera poses also cut CD 19.9 → 7.7 (−61%)**

**Figure 9** Empirical analysis of evaluation practice (§7). **(a)** Verification channels scored by the released harnesses of the 71 public benchmarks in Table 7, split by the six tiers of Section 6; cell shade gives the share of suites in a tier that score the channel. Every applicable suite (65 of 71) checks execution, whereas an interface-level counterfactual check on newly generated code without source rewriting appears only once, as a parameter sweep in CAD. **(b)** Single-turn versus coding-agent harness results for nine backbones on 3DCodeBench \[404\]. The harness raises Blender execution rates from 44.8–88.7% to 98.6–100% (median gain 28.8 points), while SigLIP-2 averaged over executable outputs falls for eight backbones and is unchanged for the ninth (Eq. (23)). **(c)** Measurement ablation in 3DHarnessBench \[475\] (ten instances, one agent). Adding 0.0084 (Betti error 0.578), whereas adding part-level measurements alone lowers normalized Betti-number error from 0.905 to 0.419 (Chamfer 0.0099).

with the chosen *q*0, paired scores on the tasks for which both systems produce executable output (*SA ∩SB*), and the numbers of tasks gained and lost. The added reliability also costs time and tokens (each harness run in 3DCodeBench was allowed 600–900 s), yet only 27 of the 71 benchmark suites report token use, latency, or cost (Eff).

**Access to target information.** Systems also differ in what they know about the target. In the revision loop of Eq. (21), the observation *ot* can take three forms. It may describe only the candidate, as tracebacks and renders of *Pt* do. It may compare the candidate with the input *x*; in CADFit and StepCAD the input is the target mesh, and their search optimizes volumetric overlap with it (§4.4). Such search adds no information beyond *x*, but it compares candidates with the target far more often than a single-pass decoder can. Or it may carry information that is not in *x* at all, such as ground-truth camera poses or measurements of the ground-truth mesh. Benchmarks sometimes supply this information by design, and 3DHarnessBench measures its effect on ten instances with

one agent (Figure 9c). Adding the target’s bounding box, center, and dimensions together with part centers and dimensions lowers Chamfer distance from 0.0150 to 0.0084 and raises SigLIP-2 from 0.917 to 0.931, and the part measurements alone cut the normalized Betti-number error from 0.905 to 0.419. In a separate ablation with another agent, ground-truth camera poses lower Chamfer distance from 0.0199 to 0.0077 \[475\]. Because extra target information alone moves scores this much, each result should state which kinds of feedback it used and how many target comparisons it made, and leaderboards should rank single-pass decoders, self-checking agents, and systems that query the target separately.

**Correlated test items.** Many benchmarks derive several test items from one source. 3DCodeEdit poses 24 edit instructions for each of its 108 Blender programs \[476\], and SceneActBench builds 520 task cases from 210 source instances by pairing input conditions \[492\]. Items that share a source program, template, or procedural generator are correlated. Treating them as independent understates standard errors, and random splits can place items from the same generator on both sides of a train–test split (Table 8). DepthBenchCAD measures the first effect: when generated CadQuery programs are treated as independent, nominal 95% confidence intervals for model error achieve only 91.8% coverage on average, compared with 95.3% when the variance is decomposed over templates, generations, and edit states \[460\]. Confidence intervals and splits should therefore be grouped by the natural lineage unit of Section 6, as in BenchCAD’s held-out part families \[459\].

**Geometric normalization and alignment.** Two studies can both report Chamfer distance while ignoring different geometric errors. If a 40 mm part is reconstructed at twice its intended size, scaling the candidate and the reference independently to the unit sphere removes the size error before their surfaces are compared. This choice suits shape reconstruction when the scale is unknown, but not when a dimensioned drawing fixes the size of the part. Alignment matters for the same reason. 3DHarnessBench and 3DCodeBench both center each point cloud and scale it to the unit sphere, but 3DHarnessBench takes the minimum over all 24 right-handed axis-aligned rotations, whereas 3DCodeBench searches only four yaw rotations, and 3DHarnessBench therefore cautions that their Chamfer values are not directly comparable \[404, 475\]. Comparisons should state whether physical scale is preserved and which transformations are searched before scoring.

### 7.3 Counterfactual Editability Protocol

Resting metrics compare *E*(ˆ*P*) with a reference observation. They cannot tell whetherˆ*P* encodes the intended design or only reproduces the observed coordinates. Figure 10 gives an example: a flange program that places its bolt holes at *±L/*4 and one that places them at a fixed *±*10 mm build the same 40 mm part, but once the flange is resized to 64 mm their holes end up 6 mm apart. Dynamics raise the same problem. A scripted trajectory can make two balls appear to collide even when contact is disabled in the simulator \[482\]. Detecting such cases requires changing the inferred program and executing it again.

The few benchmarks that do this (§7.1) each cover one domain with their own interface and oracle: frozen parameter states for CadQuery programs \[460\], parameter families with FEA for engineering parts \[470\], and altered physical conditions for reconstructed simulations \[482\]. Methods have begun to target the same property. DIP-CAD builds explicit geometry references and sketch constraints into a CAD agent so that parameter edits preserve design intent \[536\], and Intent2CAD fine-tunes text-to-CAD models on programs that expose reusable parameters and relations, which improves intent-preserving edits \[210\]. We propose a four-stage protocol that applies one test format to any representation.

## Resize test a

## Topology b

## Solid CAD

**Two programs build identical resting solids, diverge under** ΔI

**R=10, r=4, L=48 mm: 1 mm web hides in IoU**

## Resting state

**hole\_x = ±L/4**

**hole\_x = ±10 mm**

ΔI**: resize** **L → 64 mm**

**(×1.60)**

**L = 40 mm** **Programs A & B**

## holes move with L

## holes stay put

**at ±16 mm as intended**

**6 mm off, cut into rib**

**IoU = 1.000**

**IoUedit​ = 1.000**

## rib breach · fails

**CD = 0.000**

## boss wall intact

**hardcoded magic const.**

**Vol. IoU = 0.996 & views match, yet bore seals**

**Resting metrics tie; param sweeps (CADEngBench, DepthBenchCAD) separate them**

## Appearance & joints

## c

**B-rep ·** β1​

**Same at rest, different after relight or move**

ΔI1**​: relight the scene (rotate key +120°)**

**.hole(8, depth=L)**

## through-bore

β1**​ = 1, shaft passes**

**clearance \> 0 mm**

## kinematic mate OK

**uv\_bake(hdr\_0)**

**Noise3D → BSDF**

## baked shadow

## shared noise node

## ignores the new light

## relights consistently

**.hole(8, depth=L-1)**

ΔI2**​: move the cabinet (+**Δ**x) & sweep door**

**1 mm blind web**

β1**​ = 0, shaft blocked**

## septum seals bore

## assembly collision

## hinge fixed in world

## hinge fixed to parent

## world-frame joint

## parent-frame joint

## door left behind

## door stays hinged

**Counterfactual editability protocol (§7.3)** d **Stages 1–2: Comparable Resting Audit** **Stages 3–4: Held-Out Design Intervention**

**Standardizes resting audits across single-pass & agentic harnesses, then tests programs via declared interfaces without LLM rewriting**

**Log budget & target access** 1

**Score the resting output** 2

**geometry, Betti** Δβk**​, watertight;**

**exec rate** r**, time, tokens, $;**

**cue tier** ot​ ∈ **{cand,** x, G**\*};**

## multi-view appearance & state;

## pinned host & query count

## unconditional & shared valid set

r**, cost,** ot**​ access tier**

q̄all**​ (**q0**) &** SA​ ∩SB​

**Declare intent contract** 3

**Intervene & audit drift** 4

**contract** I **fixes ambiguities in** x;

**apply** ΔI **directly, re-execute;**

**score target** Δ **& invariant drift;**

## exposes params, nodes, joints;

**holds out unseen edit** ΔI

**missing handle / crash** ⇒ **fail**

(x, I**) + held-out** ΔI

E(P̂′)↦(Ĝ′,M̂′,Σ̂′)

## 3 Unified across CAD, shaders, joints & physics Program editability (no LLM) ≠ agent Edit skill

1 2 **Lineage-grouped CIs & known-answer oracles**

**Figure 10** Why resting metrics miss design intent (§7.3). **(a)** Resize test: flanges with bolt holes at *±L/*4 and at a fixed *±*10 mm are identical at *L* = 40 mm (IoU = 1*.*000); after resizing to 64 mm, the fixed holes sit 6 mm inward from their intended *±*16 mm centers and cut into the inner ribs. **(b)** Topology: in an illustrative cylindrical bushing (*R*out = 10 mm, *R*in = 4 mm, *L* = 48 mm), leaving a 1 mm blind web keeps volumetric overlap near unity (IoU = 4032*/*4048 *≈*0*.*996) and exterior views virtually unchanged while closing the through-bore (*β*1: 1 *→*0) and blocking the shaft. **(c)** Appearance and joints: a shared noise node stays consistent under relighting, unlike a baked shadow, and a parent-frame joint keeps the door hinged when the cabinet moves. **(d)** Protocol stages: Stages 1–2 make resting scores comparable across systems, and Stages 3–4 edit the inferred program through a declared interface and re-execute it.

1. **Log budget and target access.** Record the unconditional execution rate *r*, wall-clock time, token and monetary cost, which target information the system received beyond *x* and how many target queries it made, and the type of self-feedback (none, self-render, or simulator diagnostics). 2. **Score the resting output.** Evaluate geometry, stating the scale and alignment conventions, together with topology (Betti numbers and watertightness) and multi-view appearance, over all tasks ( ̄*q*all) and on the tasks for which both compared systems produce executable output (*SA ∩SB*). 3. **Declare the intent.** Pair the input *x* with a short design-intent contract *I* that settles what the static target leaves open, such as “the mounting holes sit at *±L/*4,” “the gold inlay uses the same vein generator as the stone,” or “the door rotates in the cabinet frame.” The contract also names the interface through which changes are made: named parameters, material or light handles, joint frames, or scene events. Hold out an intervention ∆*I* that is not revealed at generation time, such as a resize, a lighting change, a move of the parent link followed by a joint sweep, or a physical regime and discretization change (§9.7). 4. **Intervene and check.** Apply ∆*I* through the declared interface and re-execute the edited *M′,*ˆΣ*′*). Compare the result with a verified reference program or a program, *E*(ˆ*P′*) = (ˆ*G′,*ˆ

behavioral or physical specification (*G′∗, M′∗,* Σ*′∗*), scoring whether the requested change took effect and whether anything that should stay fixed drifted; the program text need not match the reference. A candidate that lacks the declared interface or breaks under ∆*I* fails, and results are reported both over all tasks and over tasks whose nominal output was valid (Eq. (23)), as in DepthBenchCAD \[460\].

The protocol differs from existing counterfactual suites in three ways. First, it uses one contract format for geometry, appearance, kinematics, and dynamics, so that results can be compared across representations. Second, it separates *program editability*, where the intervention is applied through the declared interface without any model involved, from *agent edit skill*, the Edit channel, in which a model rewrites supplied code. Third, because Stages 1–2 are reported alongside it, a counterfactual gain cannot hide a difference in target access or execution rate. Two further rules matter in practice. Contract oracles should themselves pass known-answer tests, so that deliberately broken reference programs fail. The number of interventions per program should be set from pilot variance estimates, because under a fixed budget more checks per program can increase the error of model-level estimates when variation across templates or generations dominates \[460\].

## 8 Applications

3D coding supports five major deployment domains where static neural meshes, pixel-space videos, or 3D Gaussians fall short due to missing engineering tolerances, structural semantics, physical laws, interactive state logic, or deterministic temporal and symbolic control. Ordered from engineering design and physical fabrication to structured spaces, embodied simulation, real-time software, and visual media, these applications span mechanical CAD and fabrication (§8.1), building and urban digital twins (§8.2), closed-loop physical simulation for robotics and autonomous driving (§8.3), real-time interactive worlds (§8.4), and controllable media and scientific graphics (§8.5). Across these workflows, executable code provides an explicit representation for structure and control, either compiled directly into domain tools and visual runtimes or paired with physics solvers and neural rendering engines as a “white-box” layer encoding geometric constraints, physical dynamics, or causal state.

### 8.1 Mechanical CAD, CAE, and Digital Fabrication

The solid construction programs of Section 2.2 provide editable geometry for engineering workflows. Applications extend from reconstructing a part from its drawings to preparing simulation inputs and producing fabrication instructions. Downstream tasks add physical assumptions, material distributions, and process-specific operations to the geometric description.

1. **Design reconstruction and revision:** Drawing-to-CAD reconstruction makes engineering documentation available for parametric editing. Ortho2CAD translates rasterized orthographic drawings into CadQuery programs, while CADFS generates FeatureScript construction histories from text or images \[51, 128\]. These outputs expose modeling operations for subsequent revision, such as changing profile dimensions or adding geometric features. Recorded engineering procedures also support the generation of related designs. ArtisanCAD reuses procedures distilled from expert CATIA recordings to generate variants of four automotive components \[537\]. Reviewing a generated model requires checking its correspondence to the engineering specification. CADCodeVerify uses questions about rendered views to identify discrepancies and provide feedback for code revision \[214\]. In the drawing interpretation experiments of Picard et al. \[469\], GPT-4V frequently described a blind hole as a through

hole. This illustrates the need to check depth and other dimensional constraints explicitly. The verification channels in Section 7.1 distinguish these geometric requirements from visual similarity. 2. **Computer-aided engineering:** An engineering analysis requires a numerical model with material properties, boundary conditions, a discretization, and quantities to be evaluated. Generated programs can construct this model through a solver’s API or input files. MetaOpen- FOAM and Foam-Agent translate simulation requests into OpenFOAM case files and execution workflows, using feedback from failed runs to revise their inputs \[402, 414\]. FEABench evaluates the complementary task of constructing COMSOL models from problem descriptions and computing requested physical quantities. Its agent baseline uses API feedback to revise candidate solutions \[416\]. For CAD revision, Son et al. \[57\] evaluate submitted STEP assemblies using Gmsh and CalculiX and return failed engineering requirements to an agent that updates its CadQuery program and associated selectors. By linking stress, displacement, and buckling checks directly to an executable analysis setup, these workflows keep design revisions grounded in the loads, supports, and material assumptions under which a part is evaluated. 3. **Digital fabrication:** Fabrication programs translate geometric designs into process-specific instructions across different stages of the manufacturing workflow, from tool planning and material-graded slicing to machine code and physical assembly. Carpentry Compiler translates parametric woodworking designs into tool-specific instructions and optimizes trade-offs among fabrication time, material cost, and precision \[330\]. Its generated instructions were used to manufacture objects including a bookcase and birdhouse. For additive manufacturing, Open- VCAD jointly specifies geometry and spatial material distributions, then exports volumetric slices for printing functionally graded components \[133\]. At the machine-instruction level, Jignasu et al. \[538\] evaluate language models on G-code debugging, geometric transformations, and comprehension, using toolpath visualization to inspect the outputs. Discrete assembly introduces constraints on part selection and placement. BrickGPT uses static-equilibrium checks during generation and demonstrates human and robotic assembly \[215\]. BrickWright provides coding agents with an assembly API and feedback on invalid parts, collisions, floating elements, and connectivity \[389\]. These checks address the feasibility of a proposed assembly within the model and part vocabulary used by each system.

### 8.2 Architecture, BIM, and Urban Digital Twins

Programmatic models make building components, attributes, and layout rules explicit. Designers can revise individual components, transfer structured models into BIM tools, and regenerate geometry after a layout change.

1. **Architectural program reconstruction:** ArcPro reconstructs hierarchical architectural programs from sparse building point clouds \[170\]. Its domain-specific language describes the arrangement and dimensions of building volumes. Executing the program produces a mesh, and changing its parameters updates the generated geometry. 2. **Semantic BIM and engineering documentation:** Beyond geometry alone, architectural workflows require semantic building models and standardized drawing sheets. On synthetic indoor scans, BIMScript reconstructs scene programs that record the geometry, material, and condition of building elements. Its Revit add-in creates native walls and hosted doors and windows for IFC4 export \[171\]. Targeting 2D engineering documentation rather than 3D BIM semantics, CivilCADBench evaluates the recovery of editable, multi-sheet `DXF` drawing sets by checking entity layer assignments and cross-sheet value consistency \[465\], complementing the

part-level 3D reconstruction of Ortho2CAD in Section 8.1. 3. **Procedural building and urban environment generation:** At building and city scales, programmatic generators range from rule-driven structure to agentic synthesis and mapgrounded digital twins. BuildingBlock pairs generated layouts with procedural rules to organize hierarchical 3D buildings \[223\], whereas Adversarial Procedural Modeling uses generator and discriminator agents to synthesize probabilistic programs for complete multi-story interior datasets \[138\]. At the urban scale, CityCraft combines LLM-guided land-use planning over 2D layouts with Blender asset assembly \[227\], Building New York City with Agents compiles mapgrounded building programs into articulated urban twins with operable doors and windows \[137\], and Seoul World Model 2 plans agentic city-scale simulations with synchronized street-to-aerial multi-view video synthesis \[539\].

Across these settings, programmatic representations allow buildings and urban environments to be edited, standardized, and updated at the level of semantic components, drawing layers, and layout rules rather than as static meshes. Operational digital twins can further link these semantic 3D city objects to live sensor time series \[540\].

### 8.3 Sim-to-Real for Robotics and Autonomous Driving

Achieving reliable Sim-to-Real transfer in robotics and autonomous driving requires overcoming a *dual gap*: classical physics simulators preserve dynamics but suffer from a severe *visual Sim-* *to-Real gap* and expensive manual texturing, whereas unconstrained pixel-space video generators appear photorealistic but introduce a *physical and kinematic gap* by hallucinating contacts, drifting geometrically, and lacking ground-truth action or 3D layout labels. Recent academic and industrial pipelines address both gaps through a division of labor: 3D coding authors the executable “white-box” (geometric, kinematic, and semantic proxy) layer to enforce physical and kinematic constraints, while modern neural and world models serve as photorealistic, multi-sensor renderers to match real-world observations \[12, 58\]. We organize these Sim-to-Real applications into four complementary directions spanning environment construction, embodied transfer, autonomous driving, and deployment-time control:

1. **Simulation-ready world construction: Real2Sim reconstruction, procedural com-** **pilation, and physical verification:** Reliable Sim-to-Real transfer requires executable `URDF`/`MJCF`/OpenUSD environments inside SAPIEN, MuJoCo, Isaac Lab, Genesis, the differentiable GPU engine *Newton*, or decoupled pure-CUDA engines such as *SpatialRT* (accelerating photorealistic embodied simulation across city-scale *SpatialWorld* environments) \[151, 152, 161, 524, 541, 542\] rather than appearance-only meshes or raw 3DGS splats. These environments arise along two distinct construction paths. First, *Real2Sim reconstruction* pipelines, led by URDFormer, Real2Code, and HoloScene alongside ACDC, RialTo, and Scalable Real2Sim, recover articulated structures and collision proxies directly from RGB scans and demonstrations \[44, 157, 287, 289, 290, 543\]. Second, *SimReady compilation and procedural* *world generation* synthesize or compile simulation scenes forward from layouts, prompts, or images: *Code2Worlds-2* compiles visual layouts via convex decomposition, VLM physical priors, support graphs, and gravity settling \[61\]. *SAGE*, *SceneSmith*, *EmbodiedGen V2* (where online RL in generated simulation scenes lifts transferred real-robot task success from 21*.*7% to 75*.*0%), and *Genie Sim 3.0* automate diverse simulation-ready scene assembly \[232, 382, 544, 545\], while *ChronoAgentic* and *SimWorld Studio* author executable multi-body PyChrono and Unreal environments from language or image specifications \[202, 203\]. Across both paths, closed-loop edit-and-validate pipelines such as *SimFoundry* (reporting mean Pearson *r* = 0*.*911 real-world

policy correlation across seven tasks and five policy architectures) and *Agentic Real2Sim* iteratively align simulated behavior with real rollouts \[204, 288, 446, 546–549\]. Explicit physical verification is also necessary: *PhySimCode* finds that frontier MLLMs recover at most 7*.*7% of physical parameters within *±*20% from raw videos \[164\], and *PhysCodeGym* exposes failure under counterfactual support tests \[482\]. In *TelePhysica*, two-stage visual correction and physical equilibrium verification raise static equilibrium pass rates on 100 single-image tabletop scenes from 0% to 81%, although only 49% pass a full five-second force rollout \[293\]. 2. **Embodied Sim-to-Real: dynamics authoring, proxy rendering, and policy learning:** Once a verified environment is established, 3D coding supports robotic Sim-to-Real through three mechanisms. First, in *programmatic task and dynamics authoring*, *Eureka* and *DrEureka* synthesize reward code and domain-randomization bounds \[46, 550\], while *RoboGen*, *GenSim2*, *RoboTwin 2.0*, and *GraspVLA* (via *SynGrasp-1B*) generate verified programmatic manipulation and grasping datasets \[443, 551–553\]. *RoboBuilder* further closes the co-design loop between hardware and software by revising 3D-printed morphologies and control code against real-world failure videos \[60\]. Second, in *proxy-to-visual observation transfer*, *SplatSim* replaces synthetic mesh rendering with PyBullet-posed 3DGS splats \[166\]; *PhysOPSD* supplies executable code and rendered drafts as privileged teacher context during post-training so the distilled student runs without code at inference \[554\]; and proxy-conditioned robotic pipelines build on general 4D proxy-to-video mechanisms (*VideoCoCo*, *Video-Coder*, and *CodeWM* in §8.5) \[58, 196, 555\] by pairing code-rendered depth, segmentation, or untextured proxy videos with exact action labels to drive video renderers. Specifically, *Cosmos-Transfer1/2.5* translate simulator geometric passes into photorealistic trajectories \[556, 557\]. *DemoFoundry* and *BWM-Forge* compile Blender/MuJoCo proxy videos for fine-tuned video generators, lifting *DemoFoundry* realrobot success from 27*.*8% (raw sim) to 60*.*0% versus 62*.*2% for human teleoperation (with per-demonstration cost estimated to drop by roughly 65% at *N*=100 trajectories per task) \[412, 558\]. *Proxy2Policy* pairs simplified VLM-authored 3D proxies (99*.*0% replay success) with generative video observations to reach 73*.*8% real-robot success (vs. 42*.*5% for singleview baselines) \[559\], and *GigaWorld-0* combines 3DGS, differentiable system identification, and video synthesis for VLA training \[560\]. Third, in *world-model-based policy learning*, *Xiaomi Auto World Model 2.0* renders action-driven `URDF` robot white-boxes as explicit world controls inside a causal DiT for manipulation and World Action Model (WAM) planning \[561\]. Complementary action-conditioned video simulators and imagination-space RL platforms, including *GE-Sim 2.0*, *RISE*, *DreamDojo*, *Cosmos-H-Dreams*, and *1XWM* \[562–567\], instead learn dynamics directly from video and action trajectories without explicit 3D code white-boxes. 3. **Autonomous driving Sim-to-Real: programmable scenarios, reconstruction, and** **world models:** Autonomous driving presents a demanding Sim-to-Real setting involving rare safety-critical corner cases, reactive multi-agent traffic, and heterogeneous multi-camera and LiDAR rigs. Programmatic scenario construction makes road layouts and traffic configurations explicit. *Scenic* specifies distributions over driving scenes, and *ChatScene* generates scenario programs for simulation \[178, 179\]. *DriveArena* couples traffic simulation with generated driving observations, while *DriveDreamer-2* uses LLM-generated trajectories to guide driving video generation \[568, 569\]. Reconstruction-based simulators such as *UniSim*, *Street Gaussians*, and *HUGSIM* ground environments in recorded scenes; off-trajectory evaluation tests how well these reconstructions support departures from the captured views \[570–572\]. Controllable generation offers complementary tools: *MagicDrive* uses explicit geometric conditions for street-view generation, and *Cosmos-Drive-Dreams* scales synthetic driving-data generation with world foundation models \[573, 574\]. *DriveDreamer4D* uses world-model-generated data to

improve 4D driving-scene representations, while *ReconDreamer-RL* combines diffusion-based scene reconstruction with reinforcement learning \[575, 576\]. Driving-world-model platforms also include *GAIA-2/4*, *NVIDIA OmniDreams*, *Waymo World Model*, and *Apollo World* \[577–581\]. Industrial driving-world-model efforts explore different combinations of reconstruction, scene memory, and structured conditioning for safety evaluation and policy learning. Examples include *Xiaomi Auto World Model 1.0/2.0*, *DriveLaW*, *X-World 1.0/1.6*, *World Engine*, *ZYT-* *World*, *NWM 3.0*, and *PonyWorld 2.0* \[561, 582–589\]. For 3D coding, explicit layouts, object placements, and scenario parameters provide interfaces for controlled scene variation and repeatable evaluation. 4. **Deployment-time programmatic execution:** Extending Sim-to-Real transfer directly into real-world execution, *Code as Policies*, *VoxPoser*, and *ReKep* execute high-level plans on physical hardware via Python control loops, 3D affordance maps, and keypoint constraints \[370, 398, 399\], complemented by programmatic 3D grounding in ZSVG3D and VADAR \[395, 397\], runtime world synthesis for MPC in *Code as Worlds* \[434\], and offline trajectoryfitted parametric dynamics paired with live RGB replanning in *VisualPatchWorld* \[433\]. Across these physical transfer pipelines, proxy-rendering trade-offs between structural adherence and appearance observed in general controllable video synthesis (§8.5), together with heterogeneous sensor distortion, reactive multi-agent coupling, and non-rigid contact dynamics, remain open challenges discussed in Section 9.

### 8.4 Web 3D and Interactive Games

Interactive web experiences and 3D games show a clear representational divide: baked static meshes and 3D Gaussians lack event loops, collision contracts, and gameplay state machines, whereas purely pixel-space neural game engines (e.g., *GameNGen* \[420\]) suffer from rule drift, off-screen forgetting, and opaque weights that preclude iterative software maintenance. Executable 3D code bridges this divide by keeping scene graphs, physics, input handlers, and persistent world state Σ*t* explicit and patchable, while pairing with video generation models \[590–593\] as neural rendering engines (*R*render(Π(Σ*t*)), Eq. (2)) \[12\] to combine deterministic gameplay invariants \[594\] with photorealistic or stylized visuals. Across browsers, game engines, and spatial shaders, 3D coding spans three authoring workflows and corresponding evaluation and deployment gaps:

1. **Browser-native Web 3D and agentic web-game production:** Zero-install web stacks (Three.js \[180\], React Three Fiber \[181\], WebGL/WebGPU, and HTML5) power interactive configurators and playable 3D browser games, while real-time spatial shader programming extends similar programmable rendering pipelines to perceptual AR passthrough (*ShadAR* \[148\]). Multi-agent studios such as *Game-Creation-Agents (GCA)* \[595\] coordinate eight specialized agents across design contracts, parallel asset synthesis, serial scene coding, UI checks, and code-blind critique to ship runnable browser games. To train and evaluate web-game coders, *GAMEGO* \[335\] collects 55,060 asset-grounded development trajectories and *OpenGame* \[350\] combines reusable template and debugging skills with execution-reward RL. On the evaluation side, *3D GameDev Arena* \[494\] benchmarks long-horizon browser creation (*∼*1,000 LLM calls per game across 14 genres), *WorldBench* \[184\] tests interactive Three.js voxel worlds, and *WorldCoder-Bench* \[183\] verifies hidden runtime state transitions via automated StateProbe contracts. 2. **Engine-native multi-file game production:** Beyond browser canvases, coding agents increasingly target full 3D game engines (Godot \[186\], Unity, and Unreal Engine 5), where correctness depends on synchronized scene trees, prefabs, physics bodies, shaders, and live

runtime lifecycles. *AutoUE* \[596\] coordinates multi-agent asset retrieval, procedural scene layout, blueprint/code generation, and automated playtesting inside Unreal Engine with documentation RAG to curb tool hallucinations, while *3AGameFactory-GameBench* \[495\] decomposes cross-engine production into white-box staging, standalone assets, and playtest refinement. Repository- and runtime-level benchmarks, including *GameDevBench* \[187\] (Godot), *SWE-Game* \[531\] (Godot-to-Unity porting), *UnityBench-Mini3D* \[532\] (where Unity milestone pass rates drop from 80*.*9% on easy tasks to 35*.*2% on hard tasks), and *GameSWE* \[597\] (live-runtime modding), evaluate real execution directly without mocks alongside broader 3D coding suites such as *VoxelCodeBench* \[188\] and *Frontier3DBench* \[496\]. Together, these evaluations show that valid engine production requires joint verification of cross-file wiring, asset integration, and live runtime behavior. 3. **Code-grounded open worlds and hybrid video rendering:** At open-world scale, executable code acts both as a world builder and as a deterministic logic and memory layer upstream of generative video renderers. *WorldClaw* \[59\], *VibeWorlding* \[497\], and *AgentGarten* \[440\] support MCP-mediated 3D open-world authoring and self-evolving code worlds. Pairing this code layer with neural rendering, *Programmable World Model* (*CombatStateBench*) \[99\], *CodeWM 2.0* \[64\], *MemoRenderer* \[504\], and *WorldRender* (combining RGB videos with multi-fidelity white-box and colored 3D proxies under geometry-guided memory) \[535\] feed code-maintained entity, camera, and layout proxies into video generators to preserve causal game mechanics and off-screen object permanence, supplying the explicit mechanical invariants (goals, rules, and state) required for playable *AI-native games* \[594\]. In turn, *RLHEV* \[598\] uses agentic game development as a source of verifiable trajectory data, applying engine checks on collision, physics, navigability, and playability alongside developer feedback as grounded rewards for scaling spatial world models. 4. **Interactive evaluation and observed deployment gaps:** Live-engine and hybrid-world benchmarks reveal gaps between executability, correct mechanisms, and playable quality. *ExeWorldBench* \[190\] evaluates code-based executable 3D world modeling, exposing causalmechanism motion errors despite high execution rates, while *MemoRenderer* \[504\] measures long-horizon visual stability upon object revisits. *3AGameFactory-GameBench* \[495\] shows that standalone 3D asset fidelity does not guarantee playable scene integration, and *3D GameDev* *Arena* \[494\] finds that passing compilation and unit checks does not ensure human player enjoyment in blind playtests. Cross-file scene-tree wiring (*GameDevBench* \[187\]), cross-engine repository porting (*SWE-Game* \[531\]), and live multi-language runtime state (*GameSWE* \[597\]) (§9.1), together with real-time latency in hybrid code and video renderers (§9.2, §9.6), remain open engineering challenges.

### 8.5 Code-to-Video, Cinematography, and Scientific Visualization

Virtual production, motion authoring, and scientific communication require precise spatiotemporal control and post-hoc editability that pixel-space video generators and baked raster outputs struggle to guarantee, as unconstrained diffusion models often suffer from camera drift, desynchronized object timing, and garbled symbolic notation. Extending programmatic representations from real-time interactive worlds (§8.4) to directorial, pedagogical, and 2D/2.5D visual media, executable visual programs encode camera splines, rigging timelines, and resolution-independent vector or LaTeX primitives directly in source code, optionally driving neural video renderers with structural 3D/4D proxies across four deployment workflows:

1. **Virtual cinematography and controllable video generation:** Cinematography agents

compile directorial prompts into collision-free 3D camera splines in *ChatCam* \[199\] and *CinemaTraj* \[201\], or coupled camera-and-object motion trajectories in *LAMP* \[200\]. Extending to controllable code-to-video synthesis, *Program2Video* compiles compact visual-program DSLs into deterministic control videos \[195\], *Kubrick* \[413\], *GPT4Motion* \[437\], and *PhysGen* \[438\] drive rendering with scripted Blender and rigid-body plans, and general proxy-rendering frameworks including *CodeWM* \[58\], *CodeWM 2.0* \[64\], *CoDeR* \[65\], *Paintress* \[205\], *Coda-* *DaVinci* \[197\], and *CodeV* (orchestrating hierarchical coding agents to author and executionverify spatiotemporal clay proxies before diffusion rendering) \[198\] decouple programmatic 3D/4D white-boxes from neural video renderers to preserve long-horizon staging and appearance. Evaluations in *PrevisWorld* \[503\] and *WorldDraft* \[206\] reveal a trade-off in proxy granularity: overly fine-grained previews can induce up to 64% source leakage against text-specified appearance, motivating per-entity proxy routing. 2. **Procedural animation and visual effects:** Both 2D motion graphics and 3D/4D animations benefit from executable timelines and spatiotemporal constraints: *SpriteStage* \[194\] authors long-horizon multi-scene animations via progressive programming and deterministic replay, while *MoVer* \[498\] verifies 2D `SVG`/`GSAP` motion graphics against spatiotemporal logic predicates. In 3D and 4D media, *DyCraft* \[599\] synthesizes minute-long multi-shot Blender animations from text, *SimWorlds* \[192\] and *PhysTalk* \[167\] compile language into Blender physics scenes or real-time 3DGS particle and fluid code, and *3AGameFactory-Motion* \[191\] alongside *3AGameFactory-VFX* \[472\] generate fine-grained parametric rigs, multi-phase motion, and cross-engine effect trees extending the engine pipelines of Section 8.4. 3. **Educational video and mathematical visualization:** Where pixel diffusion garbles notation and multi-step proofs, *Code2Video* \[54\] and *TheoremExplainAgent* \[193\] combine storyboard planning, executable Manim Python synthesis, and VLM layout critique to produce STEM lectures whose equations, transforms, and easing curves remain deterministically editable. Evaluation suites including *MMMC*/*TeachQuiz* \[54\], *ManiBench* \[499\], and the 2,100-task T2V/I2V/V2V *Code2Video-Compass* benchmark \[534\] further evaluate layout fidelity, API accuracy, state dependencies, and knowledge transfer. 4. **Scientific diagram and vector graphics synthesis:** Extending early neurosymbolic sketch-to-TikZ induction \[29\], programmatic TikZ/`SVG` synthesizers including *DeTikZify* \[106\], *StarVector* \[105\], *Chat2SVG* \[108\], *OmniSVG* \[107\], *SVGDreamer* \[104\], *StruC* \[103\], and *Qwen-* *SVG* (extending pure SVG/code generation to unified visual, keyframe-animated, typographic, and audio synthesis) \[109\] generate or vectorize structured graphics from text, sketches, or raster images. Rather than baking bitmaps, their structured LaTeX and XML source preserves editable primitives, coordinate relationships, hierarchical grouping, and symbolic labels (such as Bézier handles or math annotations) for direct post-hoc publication editing.

Across these five domains, 3D coding moves spatial generation beyond static geometry by keeping design parameters, semantics, physical assumptions, and temporal or interactive behaviors explicit and executable within downstream workflows.

## 9 Open Challenges and Future Directions

The preceding sections show that executable programs make 3D content editable, verifiable, and composable with simulators and renderers, while also exposing where current systems fall short. We organize the remaining challenges from core 3D coding systems outward. We first examine the coding pipeline itself: what frontier models still fail to learn about spatial structure, continuous parameters, and multi-file dependencies (§9.1); how fast amortized prediction and slow verified search should

share compute and reuse experience (§9.2); where diverse training data and reusable libraries will come from (§9.3); and how intervention-based evaluation should measure progress beyond static scores (§9.4). We then turn to outward interfaces with adjacent generative and physical systems: coupling symbolic programs with native 3D surface generators (§9.5), synchronizing persistent code states with video generation and world models (§9.6), and closing observation-to-action loops in programmable worlds for embodied AI (§9.7).

### 9.1 Frontier Models for 3D Coding

Frontier code and multimodal models \[600–602\] now operate live 3D tools across web, DCC, and CAD workflows \[10, 496\]. On the text-to-3D track of 3DCodeBench, nine evaluated model– harness pairs executed 98.6–100% of their Blender scripts \[404\], yet executable code is not correct geometry \[374, 526\]. Coordinate frames, face orientations, and part offsets sit in text, while mistakes such as flipped normals, floating parts, or collisions often become apparent during execution or geometric inspection. Feeding rendered views back to the model closes only part of this gap: a front view can hide a depth offset, and fixing it by shifting a part rather than moving its parent changes every attached component. Multi-view self-critique accordingly adds little quality on scripts that already run \[404\] (§7.2), and reliable repair still depends on targeted probes, kernel queries, or camera and dimension cues \[55, 56, 475\]. An open question is how base models can learn to map a visual or geometric error directly to the right code edit and anticipate which nearby parts that edit will affect.

Continuous numbers and host semantics expose a second gap. Next-token training treats numeric literals as ordinary tokens and gives no metric penalty in physical units such as millimeters. Inside one part script, a model may need to copy a specified bore diameter, fit a fillet radius from an image, and express hole spacing as a formula of plate width. Specialized decoders such as Img2CAD pair discrete structure with continuous flow matching inside a fixed CAD grammar \[238\], but scaling hybrid heads to general code models, and deciding which values should be fitted continuously rather than written symbolically, remains open. For the engineering tasks in Sections 6.1 and 8.1, numeric accuracy must translate into the specified dimensions, functional features, and mating relations. Doing so requires distinguishing exact adherence to dimensions supplied in the input from inferring dimensions or dependencies that observations leave ambiguous; finer numeric decoding addresses the former without resolving the latter, while Section 9.5 extends this problem to combining precise functional interfaces with freeform surfaces. Host kernels also fail in ways that go beyond API lookup. Version drift changes API behavior across software releases: in 3DCodeBench, changes from Blender 4.x to 5.0 account for about 85% of failures in two earlier-generation models excluded from the main analysis \[404\]. Separately, semantic editing of structured building models remains difficult, with `IFC` edits succeeding on only 3*.*4% of BIM-Edit tasks \[491\]. Topological-naming instability adds a third failure mode: inserting a cut or fillet can re-index boundary entities so that an earlier face or edge selector binds to the wrong surface \[130\].

Post-training with reinforcement learning and preference signals (§4.3) faces a credit-assignment problem specific to 3D programs: rewards are computed on the executed result, whereas errors originate in specific operations, parameters, or tool calls. Whole-solid IoU can stay high even when a missing functional bore blocks a mating pin \[463\]; a terminal reward does not identify which earlier step caused a late Boolean failure; and checking a single parameter state does not show whether clearances survive dimensional edits \[470, 482\]. PartPO \[52\] localizes single-pass credit to per-part code blocks, and BlenderFORGE \[53\] trains multi-turn editing agents with trajectory SFT and episode-end sandbox rewards, yet two gaps persist: a shared parameter coupling several mating parts

still receives an undivided signal, and multi-turn repair loops lack step-level credit for individual tool calls and patches \[350\]. In open-ended worlds and games, policies also optimize against learned or agentic judges whose blind spots (§9.4) invite reward hacking \[184, 494\], motivating operation-traced rewards paired with parameter-perturbation rollouts.

Finally, moving from single scripts to multi-file repositories introduces non-local spatial and engine coupling. Components defined in separate files, such as a door frame, a hinge axis, and a collision box, occupy one physical space, so contact and clearance constraints cross module boundaries without appearing in function signatures \[187, 496\]. Translating projects across game engines in SWE-Game \[531\] or patching live multi-language runtime states in GameSWE \[597\] compounds this coupling with mismatched coordinate conventions, asset pipelines, and scene-tree lifecycles. On Code4Scene, 34*.*2% (64 of 187) of Unreal Engine repairs that fixed every requested target also altered unrelated objects \[189\]. Long text contexts and repeated batch renders are a slow substitute for compact 3D working memory. Even when stateful sessions and feature traces link viewport geometry back to modeling history \[11, 308, 406\], selecting one bolt can mean moving that single instance or editing the loop that generates the full pattern; tracing 3D selections to their code lineage without collateral edits remains unresolved.

### 9.2 System 1 and System 2 in 3D Coding

Even as frontier models improve (§9.1), 3D coding divides at inference time along a computational axis corresponding to *System 1* and *System 2* processing \[603\]. System 1 comprises fast, amortized neural predictors running in a single forward pass or a few denoising steps, including feedforward image- or point-cloud-to-code decoders \[43, 141\], 3D-native and video rendering priors, and lightweight neural surrogates or visual scorers \[249\]. These predictors propose global semantics, coarse program structure, and continuous appearance in seconds, yet provide no guarantee on watertight topology, mating clearances, or physical feasibility. System 2 denotes slow, deliberative computation: hierarchical spatial planning, multi-turn execution-and-repair loops, and deterministic B-rep, constraint, or physics solvers \[55–57\]. Early prototypes separate a slow reasoning evaluator from a low-latency scene editor \[604\] or pair a fast learned material scorer with a VLM critic \[605\], yet most pipelines still commit to one extreme. Single-pass decoders fail silently on deep feature dependencies and out-of-distribution constraints, whereas multi-turn harnesses serialize host launches and multi-view renders over minutes even for routine sub-parts, spending discrete reasoning tokens to guess continuous coordinates, camera poses, and shader scalars through visual trial and error.

Coordinating both regimes online introduces two bottlenecks. The first is selective escalation: deciding when a System 1 proposal suffices and when to invoke System 2 verification or localized repair. Rather than spending uniform multi-turn retry budgets across every task \[482\] (§9.1), selective escalation relies on low-cost triggers such as compiler exceptions, millisecond manifold and collision checks, or calibrated uncertainty, routing only failing subtrees or violated constraints to slow deliberation instead of restarting global synthesis. The second bottleneck is coupling across optimization and runtime timescales. In inverse reconstruction and editing, System 2 is best reserved for discrete structural rewrites *S* and constraint specification, while continuous parameter fitting *θ* (dimensions, 6-DoF poses, lighting, and material weights) runs inside inner-loop differentiable renderers, constraint solvers, or invertible neural proxies ̃*E* \[95, 606\]. Extending differentiable execution from isolated shaders and fixed procedural templates to general CAD feature histories and contact-rich scenes remains open. In live worlds, asynchronous execution must separate state updates needed for active interaction from background diagnostics and code repair \[59, 607\]. Contact resolution and state stepping must meet the active simulation’s timing budget, whereas expensive

checks of candidate revisions can run asynchronously; the open problem is deciding when a verified patch can land without interrupting interaction or applying edits whose assumptions no longer hold in the evolved state.

Reusing System 2 experience offline builds on trajectory distillation (§4.2) and persistent skill memory (§5.3). Offline pipelines such as BlenderFORGE already distill multi-turn editing trajectories and 3DCodeVerse archives revisions alongside execution evidence \[53, 384\], whereas verification traces produced during ad-hoc deployment sessions are rarely consolidated back into fast policies. Routes toward lower online cost include execution-filtered distillation, privileged code-to-weight transfer \[554\], persistent repair skills and macro libraries \[406\], and merging fast and reasoning checkpoints \[325, 364\]. Distinct from assigning credit within a repair loop (§9.1), the central question here is how much of a multi-turn loop’s gain survives when test-time retries are curtailed, and how latency savings trade off against solver reliability. Two properties remain hard to preserve under amortization: distilled System 1 decoders must retain parametric design intent under counterfactual edits rather than memorizing fixed coordinates from solved traces, and they must stay calibrated enough to hand control back to System 2 on unfamiliar topological or physical conflicts.

### 9.3 Data Scaling and Pipelines for 3D Coding

Scaling training data for 3D coding (§6) faces coupled limits in seed diversity, supervision horizon, and automated filtering. First, single-turn human- or artist-authored code–model pairs remain scarce because artists work in interactive GUIs and export static meshes rather than procedural scripts, leaving organic human code concentrated in simple CAD histories and shaders \[37, 127, 128\]. Large-scale corpora are therefore mostly synthetic, combining procedural factories, agentauthored generators, and multi-dialect rollouts \[279, 448, 449, 521\]. These sources fail differently: agent-authored corpora inherit current weaknesses in complex geometry, fine sub-assemblies, and parameterization \[475\], whereas procedural factories cover only the structural families and variation ranges encoded by their templates. More samples from a single generator add little structural diversity. Building on program refactoring and generator learning (§3.6, \[137, 138\]), an open problem is how to evaluate learned procedural generators on held-out floor plans or geometric requirements for validity, structural diversity, and cost per usable design while keeping parameters editable.

Second, short single-turn pairs (a median of 39 lines per script in 3DCodeVerse-2M \[384, 448\], as measured by Wang et al. \[449\]) aid one-shot executability but transfer poorly to complex scene construction and editing, motivating long-horizon render-and-repair trajectories and preference rollouts \[53, 384, 449\]. Multi-turn trajectory supervision outperforms single-turn final scripts on the same tasks (+11*.*75 points on BlenderWorld) and transfers zero-shot to editing \[449\], yet sandbox rollouts and million-token contexts are expensive and unfiltered traces propagate tool errors. Finally, data verification lags behind data generation. Existing pipelines filter synthetic rollouts mainly through execution checks, coarse surface distances, or noisy 2D VLM scores \[384, 449\], which miss mesh topology defects, poor structural editability, and broken part contacts under parameter changes \[470, 475\]. Scaling 3D coding corpora requires pairing broader procedural priors with fast, reference-free host verifiers that deterministically gate geometry, authored topology, counterfactual editability (§7.3), and physical validity.

### 9.4 Evaluation beyond Static Scores

Section 7 covers fixes that benchmarks can adopt now, but three problems need new methods. The first is testing whether a generated program stays correct when it is edited. Edit benchmarks start

from a supplied program and measure a different skill: on CADEngBench, 1,071 item–model pairs pass only the edit of supplied CAD, and 231 pass only generation, which includes parameter sweeps of the generated program \[470\]. Existing tests of generated CAD programs rely on curated part families and a declared parameter interface \[460, 470\], and they check relations that must hold after an edit rather than a target shape, as in metamorphic testing \[608\]. It remains open how to derive such relations for appearance, joints, and physics (for simulations, testing unseen loading conditions and checking numerical convergence separately, as in Section 9.7), and how to test a program inferred from an image, which declares no parameters, without revealing in advance which dimensions will be edited.

Second, a score from an agent belongs to a model, a harness, and a budget together. In PhysCodeGym, one backbone scores 0.479 in Codex and 0.450 in Claude Code. Under the same limit of 3 hours and 20 Blender launches, its lowest reasoning effort ranks first overall because it finishes more tasks, while its highest effort scores better on the outputs it produces \[482\]. Cost also lacks a common unit, since token totals include context resent at every turn and suites cap wall time, host launches, or tool calls differently \[278, 404, 482\]. Quality should be reported as a curve over budget \[609\], including hard wall-clock deadlines when environments evolve continuously without pausing during inference (§9.2); the same budget-matched curves are needed to tell when a multi-agent team repays its coordination cost over a single-agent tool loop (§5.4).

Third, every judge has blind spots. Rendered frames cannot separate simulated from keyframed motion, and engine-state checks cannot tell whether a scene looks as the prompt asked \[192\]. Judges that read the code and also act in the running world are agents with their own noise: on WorldBench, 7 of 32 untouched items changed verdict between two runs \[184\]. A judge can also agree with people on model rankings without being reliable on single outputs. SigLIP-2 similarity tracks human Elo at Pearson correlation 0*.*964 across 12 models \[404\], which supports ranking models but not a per-output verdict or an RL reward (§9.1). Judges therefore need reported run-to-run variance and item-level checks against human labels, such as the 800 expert-labelled records used to validate the DepthBenchCAD judge \[460\].

**9.5** **3D Coding and Native 3D Generative Models**

Turning from core 3D coding pipelines to their outward interfaces, tool-augmented coding agents can construct multi-part 3D assets inside DCC suites and CAD kernels without a dedicated 3D surface decoder \[10, 56, 602\], raising the question of how programmatic synthesis relates to native 3D latent diffusion and rectified-flow models \[4, 5, 610–612\]. Their boundary is set primarily by representational compressibility and structural editability. Symbolic programs *P*(*S, θ*) compactly encode rule-governed mechanical parts, assemblies, buildings, and interactive scenes where dimensions, symmetries, clearances, and parent-local joint frames must stay explicit for solver verification and counterfactual editing \[57, 470\]. Freeform organic assets such as characters, garments, and sculptures instead concentrate geometric detail in high-frequency surface curvature and spatially varying reflectance that resist a compact constructive grammar. When procedural scripts reconstruct complex or artist-authored shapes, outputs often collapse into coarse primitive approximations and over-simplified part hierarchies without meaningful edit handles \[475\], whereas native 3D generators model continuous shape priors directly in sparse-voxel or vector-set latent spaces alongside texture synthesis. Mapping the trade-off among structural editability, surface fidelity, and inference budget (§9.2) across iterative coding agents, single-pass program decoders \[141\], and native 3D generators remains an open benchmark problem.

Because production scenes and assemblies combine constraint-driven mechanisms with freeform surfaces, coupling discrete symbolic structure with continuous 3D priors spans workflow execution, representation design, and model training. In tool-mediated workflows, coding agents already invoke native 3D generators as leaf operators for organic components inside larger scene or assembly scripts \[10, 382\], yet generated meshes lack canonical metric frames, analytic boundaries, and semantic attachment handles \[484\]. Reliable composition requires metric frame registration, manifold Boolean compatibility with parametric solids, and kinematic joint grounding on unsegmented surfaces \[282\]. Tighter representational coupling could condition continuous 3D latent denoising on hard programmatic invariants such as exact symmetry or mating interfaces, or factorize objects into hybrid programs binding parametric code for functional mechanisms to neural or mesh leaves for freeform geometry. Reciprocally, programmatic synthesis can supply structural supervision for 3D generative models. Recent compositional 3D generators synthesize or decompose shapes into semantic parts \[613–615\], yet still emit static meshes without parametric handles, mating clearances, or calibrated dynamics because web-scraped 3D repositories rarely expose occluded interior interfaces or physical parameters. Procedural factories and verified coding trajectories (§6) offer occlusion-free part hierarchies and articulated ground truth, while CAD kernels, Betti-number checks, and physics simulators can supply structural signals for preference- and constraint-aligned 3D diffusion \[320–322, 331\].

**9.6** **3D Coding for Video Generation and World Models**

Coding agents and video models excel at complementary parts of visual synthesis. Code handles structured domains such as UI animations, data charts, science explainers, and kinetic typography with exact layout and timing, whereas photorealistic surface detail and complex unmodeled motion often rely on video models as neural renderers. Beyond dividing labor, video generation gives visual form to the spatial plans emitted by language models, while coding agents turn underspecified prompts into explicit scene and camera schedules. The harder question is deciding which state changes the program must track and which visual details the renderer can supply, then keeping both sides synchronized across edits.

A common forward path in code-to-video generation writes a visual-program DSL or 3D scene script, renders a structural draft, and synthesizes appearance with a video model \[58, 195, 196, 198, 555\] (complementing pure-code multimodal unification across vector graphics, animation, and audio in *Qwen-SVG* \[109\]). Without backward signals, draft flaws pass into the final clip and renderer drift, such as altered framing, goes uncorrected \[197\]. Passing only RGB drafts also discards host depth, normals, masks, and camera or object motion passes that modern generative renderers can condition on \[64, 535, 556\]. Pairing geometric buffers with backward feedback that localizes defects to objects or code lines enables targeted repair, while extending this feedback to pixel-level rule induction in Code World Models (§5.5) requires separating renderer drift and state-estimation error from faulty transition rules, then testing revised rules under new actions. Control granularity must also match what later edits require the program to remember. Rigid proxies can stiffen faces and limbs \[197, 206, 503\], while shot-level routing in VideoCoS \[616\] points toward future adaptive routers that keep layout, camera paths, and rigid-body mechanics in code and leave fine surface appearance to the video model. Deformable dynamics, however, cannot be handed off to pixel generation when structural edits intervene. *DressAgent* recovers 2D sewing patterns from a photograph using cloth simulation \[617\]. Consider a further test that lengthens a shirt sleeve and then raises the arm: the simulator must recompute cloth contact from the edited pattern in code, while the video renderer can supply the fabric weave. Multi-shot systems likewise need appearance memory \[205, 504\] so

earlier edits persist when the camera or lighting changes.

Training coding agents jointly with video renderers remains limited by paired corpora and rollout cost \[555, 618\], as each rollout traverses host execution and multi-step video diffusion where any crash wastes the trajectory \[555\]. Scaling training calls for reconstructing scenes from real footage \[482, 501\], pruning failures early with static checks and sandbox checkpoints, and scoring code, intermediate drafts, and final clips alongside host coordinates rather than sparse video frames alone \[503, 618–620\]. Evaluation and runtime deployment add two further constraints. First, causal verification must match task intent: analytically prescribed motion, as in *4DCodeBench* \[501\], is appropriate for authored animation, whereas physical world models must be tested under altered forces, supports, or initial conditions \[482\] alongside camera, timing, and appearance interventions (§7.3). Second, unlike offline video authoring, interactive hybrid worlds face an end-to-end action-to-observation deadline across symbolic state stepping, proxy rendering, neural video synthesis, and synchronization; fast code transitions alone do not yield responsive interaction unless the full rendering loop meets this budget (§9.2).

### 9.7 Programmable Worlds for Embodied AI

Constructing physically accurate simulation environments and narrowing the Real2Sim gap remain central obstacles for embodied AI. Although recent scene-authoring and Real2Sim pipelines (such as *Real2Code* \[44\], *Code2Worlds-2* \[61\], *SAGE* \[232\], *EmbodiedGen V2* \[382\], *WorldMirror* \[204\], and *NeoWorld-3* \[288\]) compile visual observations or task briefs into executable `URDF`, `MJCF`, or OpenUSD scenes, passive observations rarely identify the physical quantities governing contact. Static appearance leaves mass distributions, inertia, friction, damping, and internal mechanisms underdetermined, while the identifiability of physical parameters from recorded motion depends on the available excitation and measurements (§3.4). Reported benchmarks probe distinct aspects of this gap: *PhySimCode* \[164\] finds that frontier MLLMs recover at most 7*.*7% of physical parameters within *±*20% from raw videos; *PhysCodeGym* \[482\] exposes prediction failures under counterfactual physical perturbations; and *TelePhysica* \[293\] raises static equilibrium pass rates across 100 singleimage tabletop scenes from 0% to 81% (with 49% passing a five-second force rollout) via a two-stage visual and physical equilibrium verification loop. Equilibrium validity, counterfactual prediction, and true parameter recovery are not interchangeable.

Extending observation-grounded authoring beyond rigid bodies to deformable cloth, codimensional shells, granular media, and fluids builds on the continuum and particle programs in Section 2.5 (such as *C-IPC* \[162\] and the particle and fluid proxies in *PhysTalk* \[167\]), shifting verification toward unseen dynamic regimes and numerical convergence. *C-IPC* \[162\] illustrates qualitatively how pulling a tablecloth slowly drags dishes along whereas pulling rapidly leaves them on the table. As a quantitative verification test for generated deformable-contact code, we propose evaluating an unseen pull speed against measured plate displacement, then refining the cloth mesh and time step separately to check whether predicted displacement converges.

Active interactive Real2Sim can further reduce observational ambiguity, raising the question of how an agent selects its next experiment to separate competing physical hypotheses safely. Because both elastic and elastoplastic models can fit a gentle squeeze, an agent suspecting material yield can select a stronger squeeze past the hypothesized yield threshold, measure residual deformation after release, and validate the inferred constitutive law on a different loading cycle. Differentiable engines such as *Newton* \[541\] and *Genesis* \[161\] fit continuous parameters within a proposed topology; if no parameter setting fits the held-out cycle, the agent must revise the joint, contact, or material model

in code.

Scaling from isolated tabletop assets to full embodied sandboxes couples multi-sensor fidelity, reactive dynamics, and hardware–policy co-design. First, unlike RGB-only generative rendering (§9.6), robotics and autonomous driving require high-throughput programmable sandboxes (cf. decoupled CUDA rendering in *SpatialRT* \[542\]) that synthesize heterogeneous non-pinhole sensors, including calibrated multi-camera fisheye and pinhole rigs (*ZYT-World* \[587\]), depth and LiDAR noise, and high-frequency force–torque or visuotactile contact signals, together with reactive multi-agent behavior rather than open-loop traffic or pedestrian replays. Extending programmatic scenario and curriculum generators such as *Scenic* \[178\], *ChatScene* \[179\], *DrEureka* \[46\], *OMNI-EPIC* \[442\], and *RLHEV* \[598\] to closed-loop, policy-conditioned corner cases without producing physically unsolvable states remains open. Online Real2Sim2Real adaptation faces a strict timing constraint: when code generation, execution, and critique exceed the control interval of an evolving physical system, repair cannot sit synchronously inside every action step and must run asynchronously alongside fast control (cf. *Code as Worlds* \[434\], *VisualPatchWorld* \[433\], and §9.2). Second, executable 3D code allows mechanical morphology (`CAD`/`URDF`) and control policies to share one physical revision loop: *RoboBuilder* \[60\] revises both end-effector geometry and control scripts from real-robot failure videos, pointing to joint optimization across environment code, manufacturable hardware (§8.1), compliant actuation, and control policies under tight physical sample budgets.

Progress across these seven directions is tightly coupled. Stronger *Synthesis across directions.* spatial attribution and operation-level credit assignment in frontier models (§9.1), selectively escalated System 1 and System 2 compute (§9.2), and lineage-diverse, verifier-gated trajectories (§9.3) directly govern how reliably code composes with native 3D surface priors (§9.5), generative video renderers (§9.6), and embodied physical loops (§9.7). Conversely, hybrid generative and physical deployments supply the geometric, visual, and force-feedback signals absent from static text-code corpora, provided gains are measured under budget-matched, counterfactual evaluation (§9.4).

## 10 Conclusion

This paper has examined 3D coding as the representation of visual, spatial, and dynamic world content through explicit programs *P*(*S, θ*) that a host runtime executes into geometry, appearance, and interactive state. Across eight representation families spanning constrained sketches, solid CAD histories, procedural assemblies, material shaders, articulated physics, interactive scenes, animation scripts, and world-state transitions, source-level structure links multimodal generation and reconstruction directly to localized editing and library induction. Rather than training parsers for small closed grammars, recent systems adapt code-pretrained foundation models via supervised fine-tuning, trajectory distillation, execution-grounded reinforcement learning, and solver-in-the-loop optimization, while coding agents combine spatial planning, live MCP tool queries, persistent memory, and iterative repair. At the temporal frontier, Code World Models maintain explicit, inspectable state and transition programs rather than relying solely on the implicit frame histories of pixel-space world models, and can pair with generative renderers for visual synthesis.

Our lineage-unit catalog of 50 corpora and reference datasets and verification-channel analysis of 71 public benchmarks show that every applicable suite (65 of 71) checks execution and most score resting geometry or appearance, whereas few check topology, fewer than half report compute cost, and only one of the 71 tabulated suites applies a parameter-intervention sweep to newly generated code without source rewriting. Because reported scores also depend on execution survivorship, target-cue access,

correlated generator splits, and geometric normalization, our Counterfactual Editability Protocol logs budget and target access while re-executing inferred programs under held-out design-intent interventions. Applications in mechanical engineering and fabrication, semantic BIM, Sim-to-Real robotics and autonomous driving, Web 3D and games, and scientific media use these programs to edit geometry, verify dimensional tolerances, inspect physical dynamics, and replay interactions under controlled runtime states. Remaining challenges span both core 3D coding systems (frontier models, coordinating fast System 1 prediction with deliberative System 2 verification, lineage-diverse data scaling, and evaluation beyond static scores) and their outward interfaces with 3D-native generators, video world models, and embodied physical systems. Progress on these fronts is needed to move 3D coding from plausible static outputs to reliable, maintainable, and physically grounded spatial software.

## Limitations

This study synthesizes representative literature across computer graphics, mechanical CAD, 3D vision, robotics, and code-generating machine learning rather than an exhaustive bibliometric census; relative section sizes reflect purposive coverage of distinct representations, inference loops, and benchmarks. Rapidly emerging 2025–2026 preprints are included alongside peer-reviewed archival publications when they introduce new programmatic tasks, execution-RL algorithms, developer protocols, or standalone evaluation harnesses. Verification-channel assignments in Table 7 were coded directly from released benchmark implementations and specifications by the authors without multi-annotator kappa scoring, and quantitative pitfall analyses in Section 7.2 draw on benchmarks publishing paired model logs and controlled cue ablations.

## LLM Usage Statement

Large language models and generative tools were used in an assistive capacity during the preparation of this manuscript to support literature collection and bibliographic cross-checking, polish English phrasing for clarity and consistency, and assist with plotting scripts or illustrative visual assets in selected figures. All core intellectual contributions, including the conceptual formulation, unified taxonomy, verification-channel benchmark analysis, counterfactual editability protocol, and openchallenge analyses, were conceived, structured, and authored by the research team. Cited references, quantitative claims, table entries, and figures were inspected and verified against primary sources by the authors, who take full responsibility for all content in this paper.

## References

\[1\] Ben Mildenhall, Pratul P. Srinivasan, Matthew Tancik, Jonathan T. Barron, Ravi Ramamoorthi, and Ren Ng. NeRF: Representing Scenes as Neural Radiance Fields for View Synthesis. In *European* *Conference on Computer Vision (ECCV)*, 2020. URL `https://arxiv.org/abs/2003.08934`.

\[2\] Ben Poole, Ajay Jain, Jonathan T. Barron, and Ben Mildenhall. DreamFusion: Text-to-3D Using 2D Diffusion. In *International Conference on Learning Representations (ICLR)*, 2023. URL https:// `arxiv.org/abs/2209.14988`.

\[3\] Bernhard Kerbl, Georgios Kopanas, Thomas Leimkühler, and George Drettakis. 3D Gaussian Splatting for Real-Time Radiance Field Rendering. *ACM Transactions on Graphics (SIGGRAPH)*, 2023. URL `https://arxiv.org/abs/2308.04079`.

\[4\] Longwen Zhang, Ziyu Wang, Qixuan Zhang, Qiwei Qiu, Anqi Pang, Haoran Jiang, Wei Yang, Lan Xu,

and Jingyi Yu. CLAY: A Controllable Large-Scale Generative Model for Creating High-Quality 3D Assets.

*ACM Transactions on Graphics (SIGGRAPH)*, 2024. URL `https://arxiv.org/abs/2406.13897`.

\[5\] Jianfeng Xiang, Zelong Lv, Sicheng Xu, Yu Deng, Ruicheng Wang, Bowen Zhang, Dong Chen, Xin Tong, and Jiaolong Yang. Structured 3D Latents for Scalable and Versatile 3D Generation. In *Proceedings* *of the IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)*, 2025. URL

`https://arxiv.org/abs/2412.01506`.

\[6\] Elad Richardson, Gal Metzer, Yuval Alaluf, Raja Giryes, and Daniel Cohen-Or. TEXTure: Text- Guided Texturing of 3D Shapes. In *ACM SIGGRAPH 2023 Conference Proceedings*, 2023. URL `https://doi.org/10.1145/3588432.3591503`.

\[7\] Dave Zhenyu Chen, Yawar Siddiqui, Hsin-Ying Lee, Sergey Tulyakov, and Matthias Nießner. Text2Tex: Text-Driven Texture Synthesis via Diffusion Models. In *Proceedings of the IEEE/CVF International* *Conference on Computer Vision (ICCV)*, 2023. URL `https://arxiv.org/abs/2303.11396`.

\[8\] Liaoyuan Fan, Yuhao Zheng, Dongxing Mao, Hangyu Ran, Siyuan Hu, Weijia Mao, Rui Zhao, Weijia Wu, Guian Fang, Yanzhe Chen, Zeyu Zhu, Yuxin Jiang, Yiren Song, Yuchao Gu, Junchao Yi, Qi Hu, Dan Kong, Alex Jinpeng Wang, Kevin Qinghong Lin, Mike Zheng Shou, and Wei Liu. Video Generation Meets Agent Harness: Agentic Video Generation, Agentic World Modeling and Recursive Self-Improvement. *arXiv preprint arXiv:2610.40191*, 2026. URL `https://arxiv.org/abs/2610.40191`.

\[9\] Model Context Protocol. Model Context Protocol: Architecture Overview, 2026. URL https:// `modelcontextprotocol.io/docs/2026-07-28/learn/architecture`. Documentation version 2026- 07-28; accessed 2026-12-07.

\[10\] Siddharth Ahuja. MCP for Blender: Model Context Protocol Integration for Live Blender Sessions. Software release, 2025. URL `https://github.com/ahujasid/mcp-for-blender`.

\[11\] Saptarshi Neil Sinha, Mika Silvan Goschke, Paul Julius Kühn, Arjan Kuijper, and Michael Weinmann. AgenticCADedit: A Stateful, Tool-Mediated Agentic Approach to Multimodal 3D CAD Editing. *arXiv:2609.29621*, 2026. URL `https://arxiv.org/abs/2609.29621`.

\[12\] Xinye Li, Liuzhou Zhang, Te Sun, Shipeng Luo, Lingshuai Lin, Yijie Jin, Zirui Lang, Guian Fang, Haoqin Hong, Xuyang Liu, et al. Video Models as Generative Renderers: Foundations, Interfaces, Systems, and Beyond. *arXiv preprint arXiv:2612.02428*, 2026.

\[15\] George Stiny and James Gips. Shape Grammars and the Generative Specification of Painting and Sculpture. In *Information Processing 71 (Proceedings of IFIP Congress 1971)*, pages 1460–1465, 1972.

\[16\] Peter Wonka, Michael Wimmer, François Sillion, and William Ribarsky. Instant Architecture. *ACM* *Transactions on Graphics (SIGGRAPH)*, 22(3):669–677, 2003. URL `https://doi.org/10.1145/` 882262.882324.

\[17\] Pascal Müller, Peter Wonka, Simon Haegler, Andreas Ulmer, and Luc Van Gool. Procedural modeling `https://doi.org/10.1145/1141911.1141931`.

\[19\] Vadim Shapiro and Donald L. Vossler. Construction and Optimization of CSG Representations.

*Computer-Aided Design*, 1991. URL `https://doi.org/10.1016/0010-4485(91)90077-A`.

\[22\] Martin Bokeloh, Michael Wand, and Hans-Peter Seidel. A Connection Between Partial Symmetry and Inverse Procedural Modeling. *ACM Transactions on Graphics (SIGGRAPH)*, 2010. URL `https://doi.` `org/10.1145/1778765.1778841`.

\[26\] Daniel Ritchie, Ben Mildenhall, Noah D. Goodman, and Pat Hanrahan. Controlling Procedural Modeling Programs with Stochastically-Ordered Sequential Monte Carlo. *ACM Transactions on* *Graphics (SIGGRAPH)*, 2015. URL `https://doi.org/10.1145/2766895`.

\[27\] Jun Li, Kai Xu, Siddhartha Chaudhuri, Ersin Yumer, Hao Zhang, and Leonidas Guibas. GRASS: Generative Recursive Autoencoders for Shape Structures. *ACM Transactions on Graphics (SIGGRAPH)*, 2017. URL `https://doi.org/10.1145/3072959.3073637`.

\[28\] Gopal Sharma, Rishabh Goyal, Difan Liu, Evangelos Kalogerakis, and Subhransu Maji. CSGNet: Neural Shape Parser for Constructive Solid Geometry. In *CVPR*, pages 5515–5523, 2018. URL `https://arxiv.org/abs/1712.08290`.

\[29\] Kevin Ellis, Daniel Ritchie, Armando Solar-Lezama, and Joshua B. Tenenbaum. Learning to Infer Graphics Programs from Hand-Drawn Images. In *Advances in Neural Information Processing Systems* *(NeurIPS)*, 2018. URL `https://arxiv.org/abs/1707.09627`.

\[30\] Yonglong Tian, Andrew Luo, Xingyuan Sun, Kevin Ellis, William T. Freeman, Joshua B. Tenenbaum, and Jiajun Wu. Learning to Infer and Execute 3D Shape Programs. In *ICLR*, 2019. URL https:// `arxiv.org/abs/1901.02875`.

\[31\] Kacper Kania, Maciej Zieba, and Tomasz Kajdanowicz. UCSG-Net – Unsupervised Discovering of Constructive Solid Geometry Tree. In *Advances in Neural Information Processing Systems (NeurIPS)*, 2020. URL `https://arxiv.org/abs/2006.09102`.

Armando Solar-Lezama, and Joshua B. Tenenbaum. DreamCoder: growing generalizable, interpretable

knowledge with wake–sleep Bayesian program learning. *Philosophical Transactions of the Royal Society*

\[34\] Sebastian Koch, Albert Matveev, Zhongshi Jiang, Francis Williams, Alexey Artemov, Evgeny Burnaev,

Marc Alexa, Denis Zorin, and Daniele Panozzo. ABC: A Big CAD Model Dataset For Geometric Deep

Learning. In *Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition*

*(CVPR)*, 2019. URL `https://arxiv.org/abs/1812.06216`.

\[35\] Ari Seff, Yaniv Ovadia, Wenda Zhou, and Ryan P. Adams. SketchGraphs: A Large-Scale Dataset for Modeling Relational Geometry in Computer-Aided Design. *arXiv:2007.08506*, 2020. URL https:// `arxiv.org/abs/2007.08506`.

\[36\] Karl D. D. Willis, Yewen Pu, Jieliang Luo, Hang Chu, Tao Du, Joseph G. Lambourne, Armando Solar- Lezama, and Wojciech Matusik. Fusion 360 Gallery: A Dataset and Environment for Programmatic CAD Construction from Human Design Sequences. In *SIGGRAPH*, 2021. URL `https://arxiv.org/` `abs/2010.02392`.

\[38\] Yaroslav Ganin, Sergey Bartunov, Yujia Li, Ethan Keller, and Stefano Saliceti. Computer-Aided Design as Language. In *Advances in Neural Information Processing Systems (NeurIPS)*, volume 34, pages 5885–5897, 2021. URL `https://arxiv.org/abs/2105.02769`.

\[39\] Xiang Xu, Karl D. D. Willis, Joseph G. Lambourne, Chin-Yi Cheng, Pradeep Kumar Jayaraman, and Yasutaka Furukawa. SkexGen: Autoregressive Generation of CAD Construction Sequences with Disentangled Codebooks. In *ICML*, 2022. URL `https://arxiv.org/abs/2207.04632`.

\[41\] Weixi Feng, Wanrong Zhu, Tsu jui Fu, Varun Jampani, Arjun Akula, Xuehai He, Sugato Basu, Xin Eric Wang, and William Yang Wang. LayoutGPT: Compositional Visual Planning and Generation with Large Language Models. In *Advances in Neural Information Processing Systems (NeurIPS)*, volume 36, pages 18225–18250, 2023. URL `https://arxiv.org/abs/2305.15393`.

\[44\] Mandi Zhao, Yijia Weng, Dominik Bauer, and Shuran Song. Real2Code: Reconstruct Articulated Objects via Code Generation. In *ICLR*, pages 668–686, 2025. URL `https://arxiv.org/abs/2406.08474`. Proceedings.

\[46\] Yecheng Jason Ma, William Liang, Hung-Ju Wang, Sam Wang, Yuke Zhu, Linxi Fan, Osbert Bastani, *and Systems (RSS)*, 2024. URL `https://arxiv.org/abs/2406.01967`.

and Dinesh Jayaraman. DrEureka: Language Model Guided Sim-To-Real Transfer. In *Robotics: Science*

\[47\] Hao Tang, Darren Key, and Kevin Ellis. WorldCoder, a Model-Based LLM Agent: Building World Models *Systems (NeurIPS)*, volume 37, pages 70148–70212, 2024. URL `https://arxiv.org/abs/2402.12275`.

by Writing Code and Interacting with the Environment. In *Advances in Neural Information Processing*

\[48\] Liane Makatura, Michael Foshey, Bohan Wang, Felix Hähnlein, Pingchuan Ma, Bolei Deng, Megan

Tjandrasuwita, Andrew Spielberg, Crystal Elaine Owens, Peter Yichen Chen, Allan Zhao, Amy Zhu,

Wil J. Norton, Edward Gu, Joshua Jacob, Yifei Li, Adriana Schulz, and Wojciech Matusik. How Can

Large Language Models Help Humans in Design and Manufacturing? *arXiv:2307.14377*, 2023. URL

`https://arxiv.org/abs/2307.14377`.

\[50\] Maksim Kolodiazhnyi, Denis Tarasov, Dmitrii Zhemchuzhnikov, Alexander Nikulin, Ilya Zisman, Anna Vorontsova, Anton Konushin, Vladislav Kurenkov, and Danila Rukhovich. cadrille: Multi-modal CAD Reconstruction with Reinforcement Learning. In *ICLR*, 2026. URL `https://arxiv.org/abs/2505.` 22914.

\[51\] Aditya Joglekar, Amit Regmi, Kenji Shimada, and Levent Burak Kara. Ortho2CAD: 3D CAD generation from orthographic drawings using vision language models. *arXiv:2607.08891*, 2026. URL `https://arxiv.org/abs/2607.08891`.

\[52\] Hannuo Zhang, Zhixiang Chi, Xuanchen Li, Yiqun Zhou, Yang Wang, and Xinxin Zuo. PartPO: Part-Level Policy Optimization for Shape-to-Program Generation. *arXiv:2611.29213*, 2026. URL `https://arxiv.org/abs/2611.29213`.

\[53\] Zilin Guo, Tianrui Zhang, Yi Rong, Yichen Liu, Yuxin Guo, Jingcheng Ni, Lewei Lu, Zehuan Wu, and Dan Xu. BlenderFORGE: Framework for Optimizing Reactive 3D-Graphics Editing Ability of MLLMs. In *NEURIPS*, 2026. URL `https://arxiv.org/abs/2611.10768`.

\[54\] Yanzhe Chen, Kevin Qinghong Lin, and Mike Zheng Shou. Code2Video: A Code-centric Paradigm for Educational Video Generation. *arXiv preprint arXiv:2510.01174*, 2025. URL `https://arxiv.org/` `abs/2510.01174`.

\[56\] Jesse Barkley, Rumi Loghmani, and Amir Barati Farimani. CADSmith: Multi-Agent CAD Generation with Programmatic Geometric Validation. *arXiv:2603.26512*, 2026. URL `https://arxiv.org/abs/` 2603.26512.

\[57\] Guijin Son, Jehyun Park, Seyeon Park, Sunghee Ahn, and Youngjae Yu. Self-Improving CAD Generation Agents with Finite Element Analysis as Feedback. *arXiv:2605.17448*, 2026. URL `https://arxiv.org/` `abs/2605.17448`.

\[58\] Yiwen Chen, Guosheng Lin, and Chi Zhang. Code World Model: Coding Agent as World Brain. *arXiv* *preprint arXiv:2608.25927*, 2026. URL `https://arxiv.org/abs/2608.25927`.

\[59\] Chunchao Guo, Jinpeng Li, Yang Li, and Zilong Huang. WorldClaw: Agentic 3D Open-World Generation at Scale. *arXiv:2608.05248*, 2026. URL `https://arxiv.org/abs/2608.05248`.

\[60\] Ghadi Nehme, Dahyun Nam, Akshay Govind Srinivasan, and Faez Ahmed. RoboBuilder: Agentic Robot Co-Design with Real-World Video Feedback in the Loop. *arXiv:2611.23855*, 2026. URL `https://arxiv.org/abs/2611.23855`.

\[61\] Haoyu Zhang, Siming Li, Zeyu Zhang, Yi Zhang, Tat-Seng Chua, and Hao Tang. Code2Worlds-2: Physically Plausible Agent Harness for Embodied World Simulation. *arXiv preprint arXiv:2610.17651*, 2026. URL `https://arxiv.org/abs/2610.17651`.

\[62\] Despoina Paschalidou, Amlan Kar, Maria Shugrina, Karsten Kreis, Andreas Geiger, and Sanja Fidler. ATISS: Autoregressive Transformers for Indoor Scene Synthesis. *arXiv:2110.03675*, 2021. URL https:// `arxiv.org/abs/2110.03675`.

\[63\] Shangzhan Zhang, Sida Peng, Tao Xu, Yuanbo Yang, Tianrun Chen, Nan Xue, Yujun Shen, Hujun Bao, Ruizhen Hu, and Xiaowei Zhou. MaPa: Text-Driven Photorealistic Material Painting for 3D Shapes. *ACM Transactions on Graphics (SIGGRAPH)*, 2024. URL `https://arxiv.org/abs/2404.17569`.

\[64\] Ruoyu Wang, Hao Zhong, Yanming Yang, Jiahao Tian, Lin Liu, Biao Gong, Guoshan Lu, Yiding Tian, Chunhua Shen, Zhenzhong Lan, and Chi Zhang. Code World Model 2.0: Towards Infinite Controllable Video Generation. *arXiv preprint arXiv:2611.22925*, 2026. URL `https://arxiv.org/abs/2611.22925`.

\[65\] Zixun Fang, Yawen Shao, Kai Zhu, Jie Xiao, Shihan Chen, Yu Liu, Xueyang Fu, Yang Cao, Wei Zhai, and Zheng-Jun Zha. Code Plans, Diffusion Renders: Open-Ended Generative World Modeling. *arXiv* *preprint arXiv:2609.26458*, 2026. URL `https://arxiv.org/abs/2609.26458`.

\[72\] Przemyslaw Musialski, Peter Wonka, Daniel G. Aliaga, Michael Wimmer, Luc Van Gool, and Werner Purgathofer. A Survey of Urban Reconstruction. *Computer Graphics Forum*, 2013. URL `https://doi.` `org/10.1111/cgf.12077`.

\[73\] Juyong Jiang, Fan Wang, Jiasi Shen, Sungju Kim, and Sunghun Kim. A Survey on Large Language Models for Code Generation. *arXiv:2406.00515*, 2024. URL `https://arxiv.org/abs/2406.00515`.

\[74\] Lei Wang, Chen Ma, Xueyang Feng, Zeyu Zhang, Hao Yang, Jingsen Zhang, Zhiyuan Chen, Jiakai Tang, Xu Chen, Yankai Lin, Wayne Xin Zhao, Zhewei Wei, and Jirong Wen. A Survey on Large Language Model Based Autonomous Agents. *Frontiers of Computer Science*, 2024. URL `https://arxiv.org/` `abs/2308.11432`.

\[76\] Ryan Po, Wang Yifan, Vladislav Golyanik, Kfir Aberman, Jonathan T. Barron, Amit H. Bermano, Eric R. Chan, Tali Dekel, Aleksander Holynski, Angjoo Kanazawa, C. Karen Liu, Lingjie Liu, Ben State of the Art on Diffusion Models for Visual Computing. *Computer Graphics Forum (Eurographics* *STAR)*, 2024. URL `https://arxiv.org/abs/2310.07204`.

Mildenhall, Matthias Nießner, Bjorn Ommer, Christian Theobalt, Peter Wonka, and Gordon Wetzstein.

\[77\] Yulan Guo, Hanyun Wang, Qingyong Hu, Hao Liu, Li Liu, and Mohammed Bennamoun. Deep Learning for 3D Point Clouds: A Survey. *IEEE Transactions on Pattern Analysis and Machine Intelligence*, 43

\[78\] Akshay Gadi Patil, Supriya Gadi Patil, Manyi Li, Matthew Fisher, Manolis Savva, and Hao Zhang. Advances in Data-Driven Analysis and Synthesis of 3D Indoor Scenes. *Computer Graphics Forum*, 2024. URL `https://arxiv.org/abs/2304.03188`.

\[79\] Jiafeng Wu, Zhuofan Lou, Jian Liu, Dazhao Du, Chunchao Guo, and Song Guo. From Visual Synthesis to Interactive Worlds: Toward Production-Ready 3D Asset Generation. *arXiv:2604.23629*, 2026. URL `https://arxiv.org/abs/2604.23629`.

\[82\] Meng Chu, Xuan Billy Zhang, Kevin Qinghong Lin, Lingdong Kong, Jize Zhang, Teng Tu, Weijian Ma, Ziqi Huang, Senqiao Yang, Wei Huang, Yeying Jin, Zhefan Rao, Jinhui Ye, Xinyu Lin, Xichen Zhang, Qisheng Hu, Shuai Yang, Leyang Shen, Wei Chow, Yifei Dong, Fengyi Wu, Quanyu Long, Bin Xia, Shaozuo Yu, Mingkang Zhu, Wenhu Zhang, Jiehui Huang, Haokun Gui, Runyi Li, Chenyu Tang, Dong Huang, Xuhang Chen, Rui Liu, Chengzu Li, Shiyi Du, Xu Huang, Haoxuan Che, Long Chen, Qifeng Chen, Wenya Wang, Wenxuan Zhang, Xiaojuan Qi, Yang Deng, Yanwei Li, Mike Zheng Shou, Zhi-Qi Cheng, See-Kiong Ng, Ziwei Liu, Philip Torr, and Jiaya Jia. Agentic World Modeling: Foundations, Capabilities, Laws, and Beyond. *arXiv preprint arXiv:2604.22748*, 2026. URL `https://arxiv.org/abs/2604.22748`.

\[84\] Tianwei Ye, Yifan Mao, Minwen Liao, Jian Liu, Chunchao Guo, Dazhao Du, Quanxin Shou, Fangqi Zhu, and Song Guo. 3D Generation for Embodied AI and Robotic Simulation: A Survey. *arXiv preprint* *arXiv:2604.26509*, 2026. URL `https://arxiv.org/abs/2604.26509`.

\[86\] Hengyu Liu, Jihyeon Je, Ruiqi Wang, Mingxuan Wu, Haven Feng, Qixing Huang, Georgios Pavlakos, Hao Zhang, Jiajun Wu, Maneesh Agrawala, Leonidas Guibas, R. Kenny Jones, Shangzhe Wu, and `https://arxiv.org/abs/2611.01860`.

Guandao Yang. Advances in Agentic Computer Graphics. *arXiv preprint arXiv:2611.01860*, 2026. URL

\[87\] Tianfu Wang, Zhezheng Hao, Xilin Xia, Lixin Liu, Mengkang Hu, Hongzhang Liu, Xi Chen, Ziyan Liu, Xiankun Lin, Weijia Zhang, Nicholas Jing Yuan, and Hui Xiong. Agentic Artifact Creation: Systems, Evaluation, Principles, and Opportunities. *arXiv preprint arXiv:2608.28122*, 2026. URL `https://arxiv.org/abs/2608.28122`.

\[88\] SideFX. Houdini: 3D Procedural Animation and VFX Software. Node-based procedural 3D authoring and simulation suite, n.d. URL `https://www.sidefx.com/products/houdini/`. Accessed December 13, 2026.

\[89\] Robert McNeel & Associates. Grasshopper: Algorithmic Modeling for Rhino. Visual dataflow programming environment for NURBS and parametric design, n.d. URL `https://www.grasshopper3d.com/`. Accessed December 13, 2026.

\[90\] Adobe. Adobe Substance 3D Designer. Node-based procedural material and texture authoring suite, n.d. URL `https://www.adobe.com/products/substance3d/apps/designer.html`. Accessed December 13, 2026.

\[91\] Blender Foundation. Blender 4.5 LTS Manual: Geometry Nodes (Fields, Repeat and Simulation Zones), n.d. URL `https://docs.blender.org/manual/en/4.5/modeling/geometry_nodes/index.` html. Accessed December 8, 2026.

\[92\] Marius Kintel and OpenSCAD Contributors. OpenSCAD: The Programmers Solid 3D CAD Modeller. Open-source CSG scripting engine, 2015. URL `https://openscad.org/`.

\[93\] CadQuery Contributors. CadQuery: A Python Parametric CAD Scripting Framework Based on OCCT. Open-source B-rep Python library, 2024. URL `https://github.com/CadQuery/cadquery`.

\[95\] Sinisa Stekovic, Arslan Artykov, Stefan Ainetter, Mattia D’Urso, and Friedrich Fraundorfer. PyTorchGeoNodes: Enabling Differentiable Shape Programs for 3D Shape Reconstruction. In *Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)*, pages 16283–16292, 2025. URL `https://openaccess.thecvf.com/content/CVPR2025/html/Stekovic_` PyTorchGeoNodes\_Enabling\_Differentiable\_Shape\_Programs\_for\_3D\_Shape\_Reconstruction\_ CVPR\_2025\_paper.html.

\[97\] Yuanming Hu, Luke Anderson, Tzu-Mao Li, Qi Sun, Nathan Carr, Jonathan Ragan-Kelley, and Frédo Durand. DiffTaichi: Differentiable Programming for Physical Simulation. In *International Conference* *on Learning Representations (ICLR)*, 2020. URL `https://arxiv.org/abs/1910.00935`.

\[98\] Miles Macklin. Warp: A High-Performance Python Framework for GPU Simulation and Graphics. NVIDIA GPU Technology Conference (GTC), 2022. URL `https://github.com/NVIDIA/warp`.

\[99\] Zheng-Hui Huang, Guixu Lin, Jiacheng Lin, Yi-Chuan Huang, Ruihan Yu, Muyao Niu, Siqi Yang, Yu-Lun Liu, Yung-Yu Chuang, Kaipeng Zhang, and Zhixiang Wang. Programmable World Model. *arXiv:2609.10540*, 2026. URL `https://arxiv.org/abs/2609.10540`.

\[100\] Ari Seff, Wenda Zhou, Nick Richardson, and Ryan P. Adams. Vitruvion: A Generative Model of Parametric CAD Sketches. In *ICLR*, 2022. URL `https://arxiv.org/abs/2109.14124`. Proceedings.

\[101\] Wamiq Reyaz Para, Shariq Farooq Bhat, Paul Guerrero, Tom Kelly, Niloy Mitra, Leonidas Guibas, and Peter Wonka. SketchGen: Generating Constrained CAD Sketches. In *Advances in Neural Information* *Processing Systems (NeurIPS)*, volume 34, pages 5077–5088, 2021. URL `https://arxiv.org/abs/` 2106.02711.

\[102\] Ivan Puhachov, William Neveu, Edward Chien, and Mikhail Bessmeltsev. Keypoint-Driven Line Drawing Vectorization via PolyVector Flow. *ACM Transactions on Graphics (SIGGRAPH Asia)*, 2021. URL `https://doi.org/10.1145/3478513.3480529`.

\[103\] Mingrui Zhao, Pengkai Zhu, Sunil Hadap, and Seungbae Bang. StruC: Structured SVG Generation via Contour Latent Flow. *arXiv:2612.15910*, 2026. URL `https://arxiv.org/abs/2612.15910`.

\[104\] Ximing Xing, Haitao Zhou, Chuang Wang, Jing Zhang, Dong Xu, and Qian Yu. SVGDreamer: Text Guided SVG Generation with Diffusion Model. In *Proceedings of the IEEE/CVF Conference on* *Computer Vision and Pattern Recognition (CVPR)*, 2024. URL `https://arxiv.org/abs/2312.16476`.

\[105\] Juan A. Rodriguez, Abhay Puri, Shubham Agarwal, Issam H. Laradji, Pau Rodriguez, Sai Rajeswar, Code from Images and Text. In *Proceedings of the IEEE/CVF Conference on Computer Vision and* *Pattern Recognition (CVPR)*, pages 16175–16186, 2025. URL `https://arxiv.org/abs/2312.11556`.

David Vazquez, Christopher Pal, and Marco Pedersoli. StarVector: Generating Scalable Vector Graphics

\[106\] Jonas Belouadi, Simone Paolo Ponzetto, and Steffen Eger. DeTikZify: Synthesizing Graphics Programs

for Scientific Figures and Sketches with TikZ. In *Advances in Neural Information Processing Systems*

*(NeurIPS)*, volume 37, pages 85074–85108, 2024. URL `https://arxiv.org/abs/2405.15306`.

\[108\] Ronghuan Wu, Wanchao Su, and Jing Liao. Chat2SVG: Vector Graphics Generation with Large Language Models and Image Diffusion Models. In *IEEE/CVF Conference on Computer Vision and* *Pattern Recognition (CVPR)*, pages 23690–23700, 2025. URL `https://arxiv.org/abs/2411.16602`.

\[109\] Zekai Zhang, Yanran Zhang, Shengming Yin, Kun Yan, Xiao Xu, Dayiheng Liu, Bo Zheng, and Chenfei Wu. Qwen-SVG: Unified Vision-Language-Audio Generation via Pure Code Representation. *arXiv:2612.15631*, 2026. URL `https://arxiv.org/abs/2612.15631`.

\[110\] Karl D. D. Willis, Pradeep Kumar Jayaraman, Joseph G. Lambourne, Hang Chu, and Yewen Pu. Engineering Sketch Generation for Computer-Aided Design. In *Proceedings of the IEEE/CVF Conference* *on Computer Vision and Pattern Recognition Workshops (CVPRW)*, pages 2105–2114, 2021. URL

`https://arxiv.org/abs/2104.09621`.

\[111\] Pradeep Kumar Jayaraman, Aditya Sanghi, Joseph G. Lambourne, Karl D. D. Willis, Thomas Davies, Hooman Shayani, and Nigel Morris. UV-Net: Learning from Boundary Representations. *arXiv:2006.10211*, 2020. URL `https://arxiv.org/abs/2006.10211`.

\[112\] Joseph G. Lambourne, Karl D. D. Willis, Pradeep Kumar Jayaraman, Aditya Sanghi, Peter Meltzer, and Hooman Shayani. BRepNet: A topological message passing system for solid models. *arXiv:2104.00706*, 2021. URL `https://arxiv.org/abs/2104.00706`.

\[113\] Haoxiang Guo, Shilin Liu, Hao Pan, Yang Liu, Xin Tong, and Baining Guo. ComplexGen: CAD Reconstruction by B-Rep Chain Complex Generation. *arXiv:2205.14573*, 2022. URL `https://arxiv.` `org/abs/2205.14573`.

\[114\] Pradeep Kumar Jayaraman, Joseph G. Lambourne, Nishkrit Desai, Karl D. D. Willis, Aditya Sanghi, and Nigel J. W. Morris. SolidGen: An Autoregressive Model for Direct B-rep Synthesis. *Transactions* *on Machine Learning Research (TMLR)*, 2023. URL `https://arxiv.org/abs/2203.13944`.

\[115\] Xiang Xu, Joseph G. Lambourne, Pradeep Kumar Jayaraman, Zhengqing Wang, Karl D. D. Willis, and Yasutaka Furukawa. BrepGen: A B-rep Generative Diffusion Model with Structured Latent Geometry. *arXiv:2401.15563*, 2024. URL `https://arxiv.org/abs/2401.15563`.

\[116\] Boyang Deng, Kyle Genova, Soroosh Yazdani, Sofien Bouaziz, Geoffrey Hinton, and Andrea Tagliasacchi. *Vision and Pattern Recognition (CVPR)*, 2020. URL `https://arxiv.org/abs/1909.05736`.

CvxNet: Learnable Convex Decomposition. In *Proceedings of the IEEE/CVF Conference on Computer*

\[117\] Zhiqin Chen, Andrea Tagliasacchi, and Hao Zhang. BSP-Net: Generating Compact Meshes via Binary Space Partitioning. In *Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern* *Recognition (CVPR)*, 2020. URL `https://arxiv.org/abs/1911.06971`.

`https://arxiv.org/abs/2108.11305`.

\[120\] Xiang Xu, Pradeep Kumar Jayaraman, Joseph G. Lambourne, Karl D. D. Willis, and Yasutaka Furukawa. Hierarchical Neural Coding for Controllable CAD Model Generation. In *ICML*, 2023. URL `https://arxiv.org/abs/2307.00149`.

\[122\] Weijian Ma, Minyang Xu, Xueyang Li, and Xiangdong Zhou. MultiCAD: Contrastive Representation Learning for Multi-Modal 3D Computer-Aided Design Models. In *Proceedings of the ACM International* *Conference on Information and Knowledge Management (CIKM)*, 2023. URL `https://doi.org/10.` `1145/3583780.3614982`.

\[123\] Minseop Jung, Minseong Kim, and Jibum Kim. ContrastCAD: Contrastive Learning-Based Representation Learning for Computer-Aided Design Models. *arXiv:2404.01645*, 2024. URL `https://arxiv.org/` `abs/2404.01645`.

\[124\] Xiaolei Zhou, Chuangjie Fang, Jie Wu, Jingyi Yang, Boyi Lin, and Jianwei Zheng. GeoFusion-CAD: Structure-Aware Diffusion with Geometric State Space for Parametric 3D Design. *arXiv:2603.21978*, 2026. URL `https://arxiv.org/abs/2603.21978`.

\[125\] Gumyr and Build123d Contributors. build123d: A Python CAD Programming Library. Open-source OpenCASCADE Python algebra, 2024. URL `https://github.com/gumyr/build123d`.

\[126\] Haoyang Xie and Feng Ju. Text-to-CadQuery: Automating CAD Model Generation from Text with Scalable Large Language Models. *arXiv:2505.06507*, 2025. URL `https://arxiv.org/abs/2505.06507`.

\[128\] Vladislav Pyatov, Gleb Bobrovskikh, Saveliy Galochkin, Nikita Boldyrev, Oleg Voynov, Alexander Filippov, Gonzalo Ferrer, Peter Wonka, and Evgeny Burnaev. CADFS: A Big CAD Program Dataset and Framework for Computer-Aided Design with Large Language Models. In *CVPR*, 2026. URL `https://arxiv.org/abs/2605.01925`.

\[129\] Juergen Riegel, Werner Mayer, Yorik van Havre, and FreeCAD Contributors. FreeCAD: An Open-Source Parametric 3D CAD Modeler. Open-source parametric CAD suite v1.0, 2024. URL `https://www.` freecad.org/.

\[130\] Yu Liu, Jingzhe Ni, Yiming Chen, Junqi Huang, Ruofeng Tong, Min Tang, and Peng Du. CADIR: A Cross-Backend Editable Intermediate Representation for Agentic CAD Generation. *arXiv:2608.00891*, 2026. URL `https://arxiv.org/abs/2608.00891`.

\[131\] Matthew J. Keeter. Massively Parallel Rendering of Complex Closed-Form Implicit Surfaces. *ACM*

`https://doi.org/10.1145/3386569.3392429`.

\[132\] Pu Li, Jianwei Guo, Xiaopeng Zhang, and Dong-Ming Yan. SECAD-Net: Self-Supervised CAD Reconstruction by Learning Sketch-Extrude Operations. In *2023 IEEE/CVF Conference on Computer* URL `https://arxiv.org/abs/2303.10613`.

\[133\] Charles Wade, Graham Williams, Sean Connelly, Braden Kopec, and Robert MacCurdy. OpenVCAD: An Open Source Volumetric Multi-Material Geometry Compiler. *Additive Manufacturing*, 79:103912, 2024. URL `https://doi.org/10.1016/j.addma.2023.103912`.

\[134\] Wentao Hu, Jia Zheng, Zixin Zhang, Xiaojun Yuan, Jian Yin, and Zihan Zhou. PlankAssembly: Robust

3D Reconstruction from Three Orthographic Views with Learnt Shape Programs. In *Proceedings of the*

*IEEE/CVF International Conference on Computer Vision (ICCV)*, pages 18449–18459, 2023. URL

`https://arxiv.org/abs/2308.05744`.

\[137\] Zizhang Li, Carlos Esteves, Haochen Wang, Aleksander Hołyński, Noah Snavely, Jiajun Wu, and Ameesh Makadia. Building New York City with Agents. *arXiv:2612.07444*, 2026. URL `https://arxiv.org/` `abs/2612.07444`.

\[138\] Fedor Rodionov, Christian Stippel, Michael Birsak, Florian Rist, Ivan Viola, John Femiani, and Peter Wonka. Adversarial Procedural Modeling: Learning Programs for Building Interiors. *arXiv:2611.40922*, 2026. URL `https://arxiv.org/abs/2611.40922`.

\[139\] Blender Foundation. Blender Python API: Using Operators, n.d. URL `https://docs.blender.org/` `api/current/info_gotchas_operators.html`. Accessed December 8, 2026.

\[140\] Alexander Raistrick, Karhan Kayan, Jack Nugent, David Yan, Lingjie Mei, Meenal Parakh, Hongyu Wen, Dylan Li, Yiming Zuo, Erich Liang, and Jia Deng. ProcFunc: Function-Oriented Abstractions for Procedural 3D Generation in Python. *arXiv:2604.26943*, 2026. URL `https://arxiv.org/abs/2604.` 26943.

\[141\] Zehan Zheng, Wei Cao, Chenlong Wang, Xingrui Wang, Esther Xu Fei, Jianwen Xie, Yaoyao Liu, Jieneng Chen, and Alan Yuille. Code Any Shape: Feedforward 3D Program Generation from a Single Image. *arXiv:2612.11712*, 2026. URL `https://arxiv.org/abs/2612.11712`.

\[143\] Beichen Li, Rundi Wu, Armando Solar-Lezama, Changxi Zheng, Liang Shi, Bernd Bickel, and Wojciech Matusik. VLMaterial: Procedural Material Generation with Large Vision-Language Models. In *ICLR*, pages 33790–33810, 2025. URL `https://arxiv.org/abs/2501.18623`.

Matusik. MATch: Differentiable Material Graphs for Procedural Material Capture. *ACM Transactions*

\[145\] Graeme Leese, John Kessenich, Dave Baldwin, and Randi Rost. The OpenGL Shading Language. Version 4.60.8, The Khronos Group, 2023. URL `https://registry.khronos.org/OpenGL/specs/gl/` GLSLangSpec.4.60.pdf.

\[146\] Open Shading Language Contributors. Open Shading Language Specification, n.d. URL `https://open-` shading-language.readthedocs.io/en/stable/intro.html. Accessed December 8, 2026.

\[147\] Academy Software Foundation. MaterialX ShaderGen and MaterialXView, n.d. URL https:// `materialx.org/Tools.html`. Accessed December 8, 2026.

Driven Shader Generation to Transform Visual Perception in Augmented Reality. In *Proceedings of the*

\[149\] Academy Software Foundation. MaterialX Specification. Version 1.39, n.d. URL `https://materialx.`

`org/Specification.html`. Accessed December 8, 2026.

\[151\] Fanbo Xiang, Yuzhe Qin, Kaichun Mo, Yikuan Xia, Hao Zhu, Fangchen Liu, Minghua Liu, Hanxiao Jiang, Yifu Yuan, He Wang, Li Yi, Angel X. Chang, Leonidas J. Guibas, and Hao Su. SAPIEN: A SimulAted Part-based Interactive ENvironment. In *2020 IEEE/CVF Conference on Computer Vision and Pattern* *Recognition (CVPR)*, pages 11094–11104, 2020. URL `https://arxiv.org/abs/2003.08515`.

\[152\] Mayank Mittal, Pascal Roth, James Tigue, Antoine Richard, Octi Zhang, Peter Du, Antonio Serrano- Muñoz, Xinjie Yao, René Zurbrügg, Nikita Rudin, Marco Hutter, Animesh Garg, Yunrong Guo, David Hoeller, Gavriel State, et al. Isaac Lab: A GPU-Accelerated Simulation Framework for Multi-Modal Robot Learning. *arXiv:2511.04831*, 2025. URL `https://arxiv.org/abs/2511.04831`.

\[153\] Benjamin Jones, Dalton Hildreth, Duowen Chen, Ilya Baran, Vladimir G. Kim, and Adriana Schulz. AutoMate: A Dataset and Learning Approach for Automatic Mating of CAD Assemblies. *arXiv:2105.12238*, 2021. URL `https://arxiv.org/abs/2105.12238`.

\[154\] Karl D. D. Willis, Pradeep Kumar Jayaraman, Hang Chu, Yunsheng Tian, Yifei Li, Daniele Grandi, Aditya Sanghi, Linh Tran, Joseph G. Lambourne, Armando Solar-Lezama, and Wojciech Matusik. JoinABLe: Learning Bottom-up Assembly of Parametric CAD Joints. In *CVPR*, 2022. URL https:// `arxiv.org/abs/2111.12772`.

\[155\] Yuan Shui, Yandong Guan, Zhanwei Zhang, Juncheng Hu, Jing Zhang, Dong Xu, and Qian Yu. ArtiCAD: Articulated CAD Assembly Design via Multi-Agent Code Generation. *arXiv:2604.10992*, 2026. URL `https://arxiv.org/abs/2604.10992`.

\[156\] Xiong Yang, Junkun Hao, Zijian Xiao, Zipeng Ye, Yuchen Xie, and Ran Yi. MARC: Mechanism- Aware Reflective Correction for Articulated Object Code Generation. *arXiv:2610.33060*, 2026. URL `https://arxiv.org/abs/2610.33060`.

`https://roboticsproceedings.org/rss20/p124.html`.

\[158\] Ziang Cao, Fangzhou Hong, Zhaoxi Chen, Liang Pan, and Ziwei Liu. PhysX-Anything: Simulation-Ready Physical 3D Assets from Single Image. *arXiv:2511.13648*, 2025. URL `https://arxiv.org/abs/2511.` 13648.

\[159\] Xinyue Wei, Minghua Liu, Zhan Ling, and Hao Su. Approximate Convex Decomposition for 3D Meshes 1–18, 2022. URL `https://arxiv.org/abs/2205.02961`.

with Collision-Aware Concavity and Tree Search. *ACM Transactions on Graphics (SIGGRAPH)*, 41(4):

\[160\] C. Daniel Freeman, Erik Frey, Anton Raichuk, Sertan Girgin, Igor Mordatch, and Olivier Bachem. Brax – *Processing Systems Datasets and Benchmarks*, 2021. URL `https://arxiv.org/abs/2106.13281`.

A Differentiable Physics Engine for Large Scale Rigid Body Simulation. *Advances in Neural Information*

\[161\] Genesis Authors. Genesis: A Generative and Universal Physics Engine for Robotics and Beyond. Open-source platform, 2024. URL `https://github.com/Genesis-Embodied-AI/Genesis`.

\[163\] Shuzhao Xie, Lelin Wang, Guying Lin, Zhi Wang, and Minchen Li. CoDimRecon: Agentic Reconstruction of Sim-Ready 3D Scenes with Deformable Curves, Surfaces, and Volumes. *arXiv:2609.36024*, 2026. URL `https://arxiv.org/abs/2609.36024`.

\[164\] Souraja Kundu, Aditya Gupta, Joel Julin, Yizhou Zhao, Liuyue Xie, and Laszlo A. Jeni. PhySimCode:

A Benchmark and Evaluation Method for Physics Video to Code Generation. *arXiv:2610.15722*, 2026.

URL `https://arxiv.org/abs/2610.15722`.

\[165\] Tianyi Xie, Zeshun Zong, Yuxing Qiu, Xuan Li, Yutao Feng, Yin Yang, and Chenfanfu Jiang. Phys- Gaussian: Physics-Integrated 3D Gaussians for Generative Dynamics. In *Proceedings of the IEEE/CVF* *Conference on Computer Vision and Pattern Recognition (CVPR)*, pages 4389–4398, 2024. URL `https://arxiv.org/abs/2311.12198`.

\[166\] Mohammad Nomaan Qureshi, Sparsh Garg, Francisco Yandun, David Held, George Kantor, and Abhishesh Silwal. SplatSim: Zero-Shot Sim2Real Transfer of RGB Manipulation Policies Using Gaussian Splatting. In *IEEE International Conference on Robotics and Automation (ICRA)*, 2025. URL `https://arxiv.org/abs/2409.10161`.

\[167\] Luca Collorone, Mert Kiray, Indro Spinelli, Fabio Galasso, and Benjamin Busam. PhysTalk: Languagedriven Real-time Physics in 3D Gaussian Scenes. *arXiv preprint arXiv:2512.24986*, 2025. URL `https://arxiv.org/abs/2512.24986`.

`https://arxiv.org/abs/2410.16770`.

\[170\] Qirui Huang, Runze Zhang, Kangjun Liu, Minglun Gong, Hao Zhang, and Hui Huang. ArcPro: Architectural Programs for Structured 3D Abstraction of Sparse Points. In *2025 IEEE/CVF Conference* *on Computer Vision and Pattern Recognition (CVPR)*, pages 6563–6572, 2025. URL `https://arxiv.` `org/abs/2503.02745`.

\[171\] Prakash Kondibhau Naikade, Thomas B. Moeslund, and Andreas Møgelmose. BIMScript: Material- Aware Structured Scene Programs for BIM Ingestion. In *ECCV TwinWorld Workshop*, 2026. URL `https://arxiv.org/abs/2608.21447`.

Aguina-Kang, Stewart Morris, and Daniel Ritchie. Procedural Scene Programs for Open-Universe Scene

\[173\] Puyi Wang, Yuhao Wang, Linjie Li, Zhengyuan Yang, Kevin Qinghong Lin, Yangguang Li, and *arXiv:2605.19587*, 2026. URL `https://arxiv.org/abs/2605.19587`.

Yu Cheng. SceneCode: Executable World Programs for Editable Indoor Scenes with Articulated Objects.

\[174\] Song Tang, Kaiyong Zhao, Yuliang Li, Qingsong Yan, Penglei Sun, Junyi Zou, Qiang Wang, and Xiaowen Chu. SpatialGrammar: A Domain-Specific Language for LLM-Based 3D Indoor Scene Generation. *arXiv:2604.27555*, 2026. URL `https://arxiv.org/abs/2604.27555`.

\[175\] Alexander Raistrick, Lingjie Mei, Karhan Kayan, David Yan, Yiming Zuo, Beining Han, Hongyu Wen, Meenal Parakh, Stamatis Alexandropoulos, Lahav Lipson, Zeyu Ma, and Jia Deng. Infinigen Indoors: Photorealistic Indoor Scenes using Procedural Generation. In *Proceedings of the IEEE/CVF* *Conference on Computer Vision and Pattern Recognition (CVPR)*, pages 21783–21794, 2024. URL

`https://arxiv.org/abs/2406.11824`.

\[176\] Rui-Huan Wang, Si-Tong Wei, Jia-Qi He, Heng-Yi Wei, Baoquan Chen, and Peng-Shuai Wang. aDSL: Agentic 3D Creation via Joint Agent-Program Design. *arXiv:2608.17975*, 2026. URL `https://arxiv.` `org/abs/2608.17975`.

\[177\] Fan-Yun Sun, Weiyu Liu, Siyi Gu, Dylan Lim, Goutam Bhat, Federico Tombari, Manling Li, Nick Haber, and Jiajun Wu. LayoutVLM: Differentiable Optimization of 3D Layout via Vision-Language Models. In *Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition* *(CVPR)*, 2025. URL `https://arxiv.org/abs/2412.02193`.

\[178\] Daniel J. Fremont, Tommaso Dreossi, Shromona Ghosh, Xiangyu Yue, Alberto L. Sangiovanni-Vincentelli, and Sanjit A. Seshia. Scenic: A Language for Scenario Specification and Scene Generation. In *Proceedings* *of the 40th ACM SIGPLAN Conference on Programming Language Design and Implementation (PLDI)*, pages 63–78, 2019. URL `https://arxiv.org/abs/1809.09310`.

\[179\] Jiawei Zhang, Chejian Xu, and Bo Li. ChatScene: Knowledge-Enabled Safety-Critical Scenario Generation for Autonomous Vehicles. In *Proceedings of the IEEE/CVF Conference on Computer* *Vision and Pattern Recognition (CVPR)*, pages 15459–15469, 2024. URL `https://arxiv.org/abs/` 2405.14062.

\[180\] Ricardo Cabello and Three.js Contributors. Three.js: JavaScript 3D Library. WebGL / WebGPU scene-graph engine, 2024. URL `https://threejs.org/`.

\[181\] Poimandres Contributors. React Three Fiber: A React Renderer for Three.js. Open-source WebGL/WebGPU library, 2024. URL `https://github.com/pmndrs/react-three-fiber`.

\[182\] Code3DBench contributors. Code3DBench. Project repository or data card, 2026. URL https:// `github.com/VladimirGl/Code3DBench`.

\[183\] Shuo Lu, Yinuo Xu, Kecheng Yu, Siru Jiang, Yongcan Yu, Yubin Wang, Haitao Yang, Yuxiang Zhang, Bin Wang, Ran He, and Jian Liang. WorldCoder-Bench: Benchmarking Physically Grounded 3D World Synthesis. In *NEURIPS*, 2026. URL `https://arxiv.org/abs/2606.01869`.

\[184\] Krish Bakshi. WorldBench: Evaluating LLMs on Three.js Voxel World Generation. *arXiv:2610.10622*, 2026. URL `https://arxiv.org/abs/2610.10622`.

\[185\] Guanzhi Wang, Yuqi Xie, Yunfan Jiang, Ajay Mandlekar, Chaowei Xiao, Yuke Zhu, Linxi Fan, and Anima Anandkumar. Voyager: An Open-Ended Embodied Agent with Large Language Models. *Transactions* *on Machine Learning Research (TMLR)*, 2024. URL `https://arxiv.org/abs/2305.16291`.

\[186\] Godot Engine Contributors. Godot Engine: Free and Open Source 2D and 3D Game Engine. Open-source engine, 2024. URL `https://godotengine.org/`.

\[187\] Wayne Chi, Yixiong Fang, Arnav Yayavaram, Siddharth Yayavaram, Seth Karten, Qiuhong Anna Wei, *Learning (ICML)*, 2026. URL `https://arxiv.org/abs/2602.11103`.

Runkun Chen, Alexander Wang, Valerie Chen, Ameet Talwalkar, and Chris Donahue. GameDevBench:

Evaluating Agentic Capabilities Through Game Development. In *International Conference on Machine*

\[188\] Yan Zheng and Florian Bordes. VoxelCodeBench: Benchmarking 3D World Modeling Through Code Generation. *arXiv:2604.02580*, 2026. URL `https://arxiv.org/abs/2604.02580`.

\[189\] Xiaokang Ye, Siddhant Hitesh Mantri, Zimeng Chen, Edward Zhang, Zhaoxu Zheng, Yuanheng Li, Yizhao and Editing 3D Scenes. *arXiv:2609.36777*, 2026. URL `https://arxiv.org/abs/2609.36777`.

Chen, Tianyang Huang, and Lianhui Qin. Code4Scene: Benchmarking Coding Agents for Constructing

\[190\] Xinge Peng, Zhen Fang, Ruibing Wang, Yongxuan Lv, Haodong Li, Guohui Zhang, Xiaoxiao Ma, Yiting Lu, Lin Chen, Zehui Chen, Jie Huang, and Feng Zhao. ExeWorldBench: Benchmarking Code-Based Executable 3D World Modeling. *arXiv:2610.15166*, 2026. URL `https://arxiv.org/abs/2610.15166`.

\[191\] Bohan Zeng, Kaixin Zhu, Yifan Yang, Dongge Yu, Zihao Wu, Yifan Dai, Zhou Liu, Junbo Niu, Generation for Diverse 3D Assets. *arXiv:2611.30013*, 2026. URL `https://arxiv.org/abs/2611.30013`.

Xiaochen Ma, Shiran Ge, et al. 3AGameFactory-Motion: Agentic Rigging and Reliable Complex Motion

\[192\] Chunjiang Liu, Xiaoyuan Wang, Haoyu Chen, Yizhou Zhao, Ming-Hsuan Yang, and László A. Jeni. SimWorlds: A Multi-Agent System for Dynamic 3D Scene Creation. *arXiv:2607.01766*, 2026. URL `https://arxiv.org/abs/2607.01766`.

`https://aclanthology.org/2025.acl-long.332/`.

\[194\] Zhaoqi Wang, Zijian Zhang, and Jiamou Liu. SpriteStage: Long Horizon Animation Generation via Progressive Scene Programming and Replay. *arXiv:2610.24869*, 2026. URL `https://arxiv.org/abs/` 2610.24869.

\[195\] Niladri Shekhar Dutt, Hyeonho Jeong, Niloy J. Mitra, and Jakub Fiser. Program2Video: Visual Programs as a Unified Vocabulary for Controllable Video Generation. *arXiv:2612.13678*, 2026. URL `https://arxiv.org/abs/2612.13678`.

\[196\] Haodong Li, Tianfei Ren, Xiaoxiao Ma, Chunmei Qing, Zhen Fang, Sipeng He, Ziyu Guo, Haoyu Wu, Juanxi Tian, Yihang Zou, et al. VideoCoCo: Code-as-CoT for Physically-Consistent Video Generation via an Agentic Dual-Engine System. *arXiv preprint arXiv:2607.27380*, 2026.

\[197\] Yiyan Ji, Qixun Wang, Yang Shi, Zhuoran Zhang, Yifan Xu, Tengfei Liu, Yuqi Tang, Xiaohan Zhang, Shujie Li, Jiafu Tang, et al. Coda-DaVinci: Reimagining Video Generation with Code2Video. *arXiv* *preprint arXiv:2611.26595*, 2026.

\[198\] Longbin Ji, Wenxue Li, Kaifei Wang, Yujia Zhang, Jiaqi Xu, Songlian Li, Xiaodi Li, Le Wang, Quande Liu, and Xi Chen. CodeV: Taming Video Generation via Agentic Coding. *arXiv:2612.07890*, 2026. URL `https://arxiv.org/abs/2612.07890`.

\[199\] Xinhang Liu, Yu-Wing Tai, and Chi-Keung Tang. ChatCam: Empowering Camera Control through Conversational AI. In *Advances in Neural Information Processing Systems (NeurIPS)*, volume 37, pages 54483–54506, 2024. URL `https://arxiv.org/abs/2409.17331`.

\[200\] Muhammed Burak Kizil, Enes Sanli, Niloy J. Mitra, Erkut Erdem, Aykut Erdem, and Duygu Ceylan. LAMP: Language-Assisted Motion Planning for Controllable Video Generation. In *Proceedings of the* *IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)*, pages 12829–12838, 2026. URL `https://arxiv.org/abs/2512.03619`.

\[202\] Hongyu Wang, Jingquan Wang, Ashvin Anilkumar, Bocheng Zou, Radu Serban, and Dan Negrut. ChronoAgentic: A Code-Based Multi-Agent World Simulator for Physically Grounded Simulation Construction. *arXiv:2605.14398*, 2026. URL `https://arxiv.org/abs/2605.14398`.

\[203\] Haoqiang Kang, Xiaokang Ye, Yuhan Liu, Siddhant Hitesh Mantri, Lingjun Mao, James Fleming, Drishti Regmi, and Lianhui Qin. SimWorld Studio: Automatic Environment Generation with Evolving Coding Agent for Embodied Agent Learning. *arXiv:2605.09423*, 2026. URL `https://arxiv.org/abs/` 2605.09423.

\[204\] Tianling Xu, Weijie Wan, Honghao Su, Kailun Su, Junyuan Tang, Huichi Zhou, Haozheng Zhang, Qi Xiong, Ping Luo, Wenbo Ding, Tianxing Chen, and Yue Chen. WorldMirror: Agentic Real-to-Sim Generation of Interactive Worlds from In-the-Wild Robot Demonstrations. *arXiv:2610.31834*, 2026. URL `https://arxiv.org/abs/2610.31834`.

\[205\] Wenqing Tian, Zijian Zhang, Qiang Liu, and Liang Wang. Eidetic Code World Model. *arXiv preprint* *arXiv:2611.28878*, 2026. URL `https://arxiv.org/abs/2611.28878`.

\[206\] Zhiyu Hou, Wen-Jie Shu, Harold Haodong Chen, Weilin Ruan, Chenfei Liao, Liuzhou Zhang, Disen Lan, Xiaogang Xu, Qi Chen, and Ser-Nam Lim. WorldDraft: If Code Builds the World, Can Video Models Just Render It? *arXiv:2611.16217*, 2026. URL `https://arxiv.org/abs/2611.16217`.

\[208\] Jiahao Li, Weijian Ma, Xueyang Li, Yunzhong Lou, Guichun Zhou, and Xiangdong Zhou. CAD-Llama: Leveraging Large Language Models for Computer-Aided Design Parametric 3D Model Generation. In *Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)*, 2025. URL `https://arxiv.org/abs/2505.04481`.

\[209\] Yitian Pang, Yifan Li, Xiaowei Yue, and Li Zheng. GOPR-CAD: Graph-of-Operations Progressive Reasoning for CAD Generation. *arXiv:2611.11470*, 2026. URL `https://arxiv.org/abs/2611.11470`.

\[210\] Jinbo Yang, Mingyue Yuan, and Shikai Jing. Intent2CAD: How Semantic-Parametric Supervision Shapes Text-to-CAD Generation. *arXiv:2611.03449*, 2026. URL `https://arxiv.org/abs/2611.03449`.

\[211\] Liang Wang, Zhaoyang Xi, Zekai Xiang, Heng Meng, Qishan Zhang, Pingyi Zhou, Jin Liu, and Litao Chen. Arko-T: A Foundation Model for Text-to-Structured 3D Generation. *arXiv:2606.30429*, 2026. URL `https://arxiv.org/abs/2606.30429`.

\[212\] Aaron Haag, Altay Kacan, Bertram Fuchs, and Oliver Lohse. Test-Time Scaling for CAD Generation via Verifier-Free Consensus Selection. *arXiv:2608.09706*, 2026. URL `https://arxiv.org/abs/2608.09706`.

\[213\] Akshay Badagabettu, Sai Sravan Yarlagadda, and Amir Barati Farimani. Query2CAD: Generating CAD Models Using Natural Language Queries. *arXiv:2406.00144*, 2024. URL `https://arxiv.org/` `abs/2406.00144`.

\[214\] Kamel Alrashedy, Pradyumna Tambwekar, Zulfiqar Haider Zaidi, Megan Langwasser, Wei Xu, and Matthew Gombolay. Generating CAD Code with Vision-Language Models for 3D Designs. In *Interna-* *tional Conference on Learning Representations (ICLR)*, volume 2025, pages 52236–52262, 2025. URL

`https://arxiv.org/abs/2410.05340`.

\[215\] Ava Pun, Kangle Deng, Ruixuan Liu, Deva Ramanan, Changliu Liu, and Jun-Yan Zhu. Generating Physically Stable and Buildable Brick Structures from Text. In *2025 IEEE/CVF International Conference* *on Computer Vision (ICCV)*, pages 14798–14809. IEEE, 2025. URL `https://arxiv.org/abs/2505.` 05469.

\[216\] Yuhao Du, Shunian Chen, Wenbo Zan, Peizhao Li, Mingxuan Wang, Dingjie Song, Bo Li, Yan Hu, and Benyou Wang. BlenderLLM: Training Large Language Models for Computer-Aided Design with Self-improvement. *arXiv:2412.14203*, 2024. URL `https://arxiv.org/abs/2412.14203`.

\[217\] Massimo Rondelli, Francesco Pivi, and Maurizio Gabbrielli. BlenderRAG: High-Fidelity 3D Object Generation via Retrieval-Augmented Code Synthesis. *arXiv:2605.00632*, 2026. URL `https://arxiv.` `org/abs/2605.00632`.

\[218\] Sining Lu, Guan Chen, Nam Anh Dinh, Itai Lang, Ari Holtzman, and Rana Hanocka. LL3M: Large Language 3D Modelers. *arXiv:2508.08228*, 2025. URL `https://arxiv.org/abs/2508.08228`.

\[219\] Shuyuan Zhang, Chenhan Jiang, Zuoou Li, and Jiankang Deng. ShapeCraft: LLM Agents for Structured, 2025. URL `https://arxiv.org/abs/2510.17603`.

Textured and Interactive 3D Modeling. In *Advances in Neural Information Processing Systems (NeurIPS)*,

\[220\] Shuangkang Fang, I-Chao Shen, Yufeng Wang, Yi-Hsuan Tsai, Yi Yang, Shuchang Zhou, Wenrui Ding, Understand and Generate 3D Mesh. In *Proceedings of the IEEE/CVF International Conference on* *Computer Vision (ICCV)*, pages 14061–14072, 2025.

Takeo Igarashi, and Ming-Hsuan Yang. MeshLLM: Empowering Large Language Models to Progressively

\[221\] Yiwei Hu, Paul Guerrero, Miloš Hašan, Holly Rushmeier, and Valentin Deschaintre. Generating procedural materials from text or image prompts. In *ACM SIGGRAPH 2023 conference proceedings*, pages 1–11, 2023. URL `https://arxiv.org/abs/2304.13172`.

\[222\] Kunal Gupta, Gaurav Joshi, Yen-Ru Chen, Seemandhar Jain, Ishit Mehta, and Manmohan Chandraker.

Reflecting Process Expertise in Procedural Material Generation. In *ECCV*, 2026. URL `https://arxiv.`

`org/abs/2607.13318`.

\[224\] Başak Melis Öcal, Maxim Tatarchenko, Sezer Karaoğlu, and Theo Gevers. SceneTeller: Language-to-3D Scene Generation. In *European Conference on Computer Vision*, pages 362–378. Springer, 2024. URL `https://arxiv.org/abs/2407.20727`.

\[225\] Yue Yang, Fan-Yun Sun, Luca Weihs, Eli VanderBilt, Alvaro Herrasti, Winson Han, Jiajun Wu, Nick Haber, Ranjay Krishna, Lingjie Liu, et al. Holodeck: Language Guided Generation of 3D Embodied AI Environments. In *2024 IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)*, pages 16277–16287. IEEE, 2024. URL `https://arxiv.org/abs/2312.09067`.

\[226\] Rao Fu, Zehao Wen, Zichen Liu, and Srinath Sridhar. AnyHome: Open-Vocabulary Generation of Structured and Textured 3D Homes. In *European Conference on Computer Vision (ECCV)*, 2024. URL `https://arxiv.org/abs/2312.06644`.

\[227\] Jie Deng, Wenhao Chai, Junsheng Huang, Zhonghan Zhao, Qixuan Huang, Mingyan Gao, Jianshu Guo, Shengyu Hao, Wenhao Hu, Jenq-Neng Hwang, Xi Li, and Gaoang Wang. CityCraft: A Real Crafter for 3D City Generation. *arXiv:2406.04983*, 2024. URL `https://arxiv.org/abs/2406.04983`.

\[228\] Xinhang Liu, Chi-Keung Tang, and Yu-Wing Tai. WorldCraft: Photo-Realistic 3D World Creation and Customization via LLM Agents. *arXiv:2502.15601*, 2025. URL `https://arxiv.org/abs/2502.15601`.

\[229\] Yian Wang, Xiaowen Qiu, Jiageng Liu, Zhehuan Chen, Jiting Cai, Yufei Wang, Tsun-Hsuan Wang, Zhou Xian, and Chuang Gan. Architect: Generating Vivid and Interactive 3D Scenes with Hierarchical 2D Inpainting. In *Advances in Neural Information Processing Systems (NeurIPS)*, 2024. URL https:// `arxiv.org/abs/2411.09823`.

\[230\] Ziniu Hu, Ahmet Iscen, Aashi Jain, Thomas Kipf, Yisong Yue, David A. Ross, Cordelia Schmid, and Alireza Fathi. SceneCraft: An LLM Agent for Synthesizing 3D Scenes as Blender Code. In *ICML*, volume 235, pages 19252–19282, 2024. URL `https://proceedings.mlr.press/v235/hu24g.html`.

\[232\] Hongchi Xia, Xuan Li, Zhaoshuo Li, Qianli Ma, Jiashu Xu, Ming-Yu Liu, Yin Cui, Tsung-Yi Lin, Wei-Chiu Ma, Shenlong Wang, et al. SAGE: Scalable Agentic 3D Scene Generation for Embodied AI. *arXiv preprint arXiv:2602.10116*, 2026. URL `https://arxiv.org/abs/2602.10116`.

\[233\] Feiwei Qin, Shichao Lu, Junhao Hou, Changmiao Wang, Meie Fang, and Ligang Liu. Drawing2CAD: Sequence-to-Sequence Learning for CAD Generation from Vector Drawings. *arXiv:2508.18733*, 2025. URL `https://arxiv.org/abs/2508.18733`.

\[234\] Xiaolei Zhou, Xinjie Zhu, Chuangjie Fang, Chenyu Wang, and Jianwei Zheng. OrthoLatentCAD: Orthographic Spatial Latents for Hand-Drawn CAD Program Generation. *arXiv:2611.28646*, 2026. URL `https://arxiv.org/abs/2611.28646`.

\[235\] Nianchen Deng, Jiaxin Ai, Tao Hu, Shu Zou, Yurui Dong, Siqi Li, Xinyu Cai, Xuemeng Yang, Licheng Wen, Hongbin Zhou, Hairong Zhang, Pinlong Cai, and Botian Shi. IndustryForge-27B: A Domain-Enhanced Multimodal Foundation Model for Industrial CAD. *arXiv:2607.28050*, 2026. URL `https://arxiv.org/abs/2607.28050`.

\[236\] Zhe Yuan, Jianqi Shi, and Yanhong Huang. OpenECAD: An Efficient Visual Language Model for Editable 3D-CAD Design. *Computers & Graphics*, 2024. URL `https://arxiv.org/abs/2406.09913`.

\[237\] Md Ferdous Alam and Faez Ahmed. GenCAD: Image-Conditioned Computer-Aided Design Generation

with Transformer-Based Contrastive Representation and Diffusion Priors. *arXiv:2409.16294*, 2024. URL

`https://arxiv.org/abs/2409.16294`.

\[238\] Yang You, Mikaela Angelina Uy, Jiaqi Han, Rahul Thomas, Haotong Zhang, Yi Du, Hansheng Chen, Francis Engelmann, Suya You, and Leonidas Guibas. Img2CAD: Reverse Engineering 3D CAD Models from Images through VLM-Assisted Conditional Factorization. In *Proceedings of the SIGGRAPH Asia* *2025 Conference Papers*, pages 1–12, 2025. URL `https://arxiv.org/abs/2408.01437`.

\[240\] Husam Jubran and Jürg Alexander Schiffmann. CADeau: Multimodal Generation of CAD Models from Text and Images. *arXiv:2612.10754*, 2026. URL `https://arxiv.org/abs/2612.10754`.

\[241\] Yuhao Wang, Puyi Wang, Linjie Li, Zhengyuan Yang, Kevin Qinghong Lin, and Yu Cheng. 3D-CoS: A New 3D Reconstruction Paradigm Based on VLM Code Synthesis. *arXiv:2606.10478*, 2026. URL `https://arxiv.org/abs/2606.10478`.

\[242\] Giorgio Giannone, Anna Clare Doris, Amin Heyrani Nobari, Kai Xu, Akash Srivastava, and Faez Ahmed. GIFT: Bootstrapping Image-to-CAD Program Synthesis via Geometric Feedback. *arXiv:2603.27448*, 2026. URL `https://arxiv.org/abs/2603.27448`.

\[243\] Jizong Zhan. MIRAGE-CAD: Construction-Mediated Multimodal Generation of Executable CAD Programs. *arXiv:2608.28669*, 2026. URL `https://arxiv.org/abs/2608.28669`.

\[246\] Albert J. Zhai, Xinlei Wang, Kaiyuan Li, Zhao Jiang, Junxiong Zhou, Sheng Wang, Zhenong Jin, Kaiyu Guan, and Shenlong Wang. CropCraft: Complete Structural Characterization of Crop Plants From Images. In *3DV*, 2026. URL `https://arxiv.org/abs/2411.09693`.

\[247\] Gen Nishida, Ignacio Garcia-Dorado, Daniel G. Aliaga, Bedrich Benes, and Adrien Bousseau. Interactive Sketching of Urban Procedural Models. *ACM Transactions on Graphics (SIGGRAPH)*, 2016. URL `https://doi.org/10.1145/2897824.2925951`.

\[248\] Zichong Zhu, Zhihao Liu, Andrei Sharf, and Zhanglin Cheng. Visual-to-Executable Procedural Reconstruction of Buildings. *arXiv:2611.03143*, 2026. URL `https://arxiv.org/abs/2611.03143`.

`https://arxiv.org/abs/2207.07684`.

\[252\] Arman Maesumi, Dylan Hu, Krishi Saripalli, Vladimir G. Kim, Matthew Fisher, Sören Pirk, and Daniel Ritchie. One Noise to Rule Them All: Learning a Unified Model of Spatially-Varying Noise Patterns. *ACM Transactions on Graphics (SIGGRAPH)*, 2024. URL `https://arxiv.org/abs/2404.16292`.

\[253\] Yiwei Hu, Chengan He, Valentin Deschaintre, Julie Dorsey, and Holly Rushmeier. An Inverse Procedural Modeling Pipeline for SVBRDF Maps. *ACM Transactions on Graphics*, 2022. URL `https://arxiv.` `org/abs/2109.06395`.

\[254\] Yixuan Yang, Zhen Luo, Wanshui Gan, Jinkun Hao, Junru Lu, Jinghao Yan, Zhaoyang Lyu, and Xudong Xu. Code-as-Room: Generating 3D Rooms from Top-Down View Images via Agentic Code Synthesis. *arXiv:2605.18451*, 2026. URL `https://arxiv.org/abs/2605.18451`.

\[255\] Kai Li, Lutao Jiang, Zhenyang Li, Jiayu Dong, Jierui Zhang, Yingda Yin, Runze Zhang, Kai Yan, Xiaoyang Huang, Keyang Luo, Xin Wang, Xiangyu Zhao, and Weikai Chen. Scenix: Sparse-View 3D Scene Reconstruction via Executable Scene Programs. *arXiv:2608.07012*, 2026. URL `https://arxiv.` `org/abs/2608.07012`.

\[256\] Peter Kulits, Haiwen Feng, Weiyang Liu, Victoria Abrevaya, and Michael J. Black. Re-Thinking Inverse Graphics With Large Language Models. *Transactions on Machine Learning Research (TMLR)*, 2024. URL `https://arxiv.org/abs/2404.15228`.

\[257\] Guangzhao He, Rundong Luo, Wei-Chiu Ma, and Hadar Averbuch-Elor. Thinking in Blender: Staged Executable Inverse Graphics with Vision-Language Models. *arXiv:2606.02580*, 2026. URL https:// `arxiv.org/abs/2606.02580`.

\[258\] Xirui Li, Peng Shi, Mingwen Dong, Sheng Zhang, Zhuoyan Xu, Dongkyu Lee, Shuaichen Chang, Yi Xiang, Lin Pan, and Jiarong Jiang. LEGO-Anything: Coding Agents for 3D Scene Reconstruction. *arXiv:2609.36380*, 2026. URL `https://arxiv.org/abs/2609.36380`.

\[259\] Yu-Ying Yeh, Zhengqin Li, Yannick Hold-Geoffroy, Rui Zhu, Zexiang Xu, Miloš Hašan, Kalyan Sunkavalli, and Manmohan Chandraker. PhotoScene: Photorealistic Material and Lighting Transfer for Indoor Scenes. In *Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition* *(CVPR)*, 2022. URL `https://arxiv.org/abs/2207.00757`.

\[260\] Kai Yan, Fujun Luan, Miloš Hašan, Thibault Groueix, Valentin Deschaintre, and Shuang Zhao. PSDR- Room: Single Photo to Scene using Differentiable Rendering. *ACM Transactions on Graphics (SIG-* *GRAPH Asia)*, 2023. URL `https://arxiv.org/abs/2307.03244`.

\[262\] Fenggen Yu, Zhiqin Chen, Manyi Li, Aditya Sanghi, Hooman Shayani, Ali Mahdavi-Amiri, and Hao *of the IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)*, 2022. URL

Zhang. CAPRI-Net: Learning Compact CAD Shapes with Adaptive Primitive Assembly. In *Proceedings*

`https://arxiv.org/abs/2104.05652`.

\[263\] Fenggen Yu, Qimin Chen, Maham Tanveer, Ali Mahdavi-Amiri, and Hao Zhang. D2CSG: Unsupervised Learning of Compact CSG Trees with Dual Complements and Dropouts. In *Advances in Neural* *Information Processing Systems (NeurIPS)*, 2023. URL `https://arxiv.org/abs/2301.11497`.

\[264\] Mingrui Zhao, Yizhi Wang, Fenggen Yu, Changqing Zou, and Ali Mahdavi-Amiri. SweepNet: Unsupervised Learning Shape Abstraction via Neural Sweepers. In *European Conference on Computer Vision*, pages 302–320. Springer, 2024. URL `https://arxiv.org/abs/2407.06305`.

`https://arxiv.org/abs/2011.13045`.

\[266\] Aditya Ganeshan, R. Kenny Jones, and Daniel Ritchie. Improving Unsupervised Visual Program Inference with Code Rewriting Families. In *ICCV*, 2023. URL `https://arxiv.org/abs/2309.14972`.

\[267\] Xianghao Xu, Wenzhe Peng, Chin-Yi Cheng, Karl D. D. Willis, and Daniel Ritchie. Inferring CAD

Modeling Sequences Using Zone Graphs. In *CVPR*, 2021. URL `https://arxiv.org/abs/2104.03900`.

\[268\] Joseph G. Lambourne, Karl D. D. Willis, Pradeep Kumar Jayaraman, Longfei Zhang, Aditya Sanghi, and Kamal Rahimi Malekshan. Reconstructing Editable Prismatic CAD from Rounded Voxel Models. In *ACM* *SIGGRAPH Asia 2022 Conference Papers*, 2022. URL `https://doi.org/10.1145/3550469.3555424`.

\[269\] Yujia Liu, Anton Obukhov, Jan Dirk Wegner, and Konrad Schindler. Point2CAD: Reverse Engineering CAD Models from 3D Point Clouds. In *Proceedings of the IEEE/CVF Conference on Computer Vision* *and Pattern Recognition (CVPR)*, 2024. URL `https://arxiv.org/abs/2312.04962`.

\[270\] Daxuan Ren, Jianmin Zheng, Jianfei Cai, Jiatong Li, and Junzhe Zhang. ExtrudeNet: Unsupervised Inverse Sketch-and-Extrude for Shape Parsing. In *ECCV*, 2022. URL `https://arxiv.org/abs/2209.` 15632.

\[272\] Elona Dupont, Kseniya Cherenkova, Dimitrios Mallis, Gleb Gusev, Anis Kacem, and Djamila Aouada. TransCAD: A Hierarchical Transformer for CAD Sequence Inference from Point Clouds. In *European* *Conference on Computer Vision (ECCV)*, 2024. URL `https://arxiv.org/abs/2407.12702`.

\[273\] Jingwei Xu, Chenyu Wang, Zibo Zhao, Wen Liu, Yi Ma, and Shenghua Gao. CAD-MLLM: Unifying Multimodality-Conditioned CAD Generation With MLLM. *arXiv:2411.04954*, 2024. URL https:// `arxiv.org/abs/2411.04954`.

\[274\] Yuanbo Li, Dule Shu, Yanying Chen, Matt Klenk, and Daniel Ritchie. PLLM: Pseudo-Labeling Large Language Models for CAD Program Synthesis. *arXiv:2602.12561*, 2026. URL `https://arxiv.org/` `abs/2602.12561`.

\[275\] Ghadi Nehme, Eamon Whalen, and Faez Ahmed. CADFit: Precise Mesh-to-CAD Program Generation with Hybrid Optimization. *arXiv:2605.01171*, 2026. URL `https://arxiv.org/abs/2605.01171`.

\[276\] Ghadi Nehme and Faez Ahmed. StepCAD: Mesh-to-CAD Code Generation via LLM Policy and Geometry-Guided Search. *arXiv:2610.03799*, 2026. URL `https://arxiv.org/abs/2610.03799`.

\[277\] Soslan Kabisov, Gennadiy Savrasov, Maksim Elistratov, Antonio Rodriguez, Daniil Ignatiev, Nikita Dmitrii Zhemchuzhnikov. CADENA: Stepwise CAD Reverse Engineering. *arXiv:2608.00799*, 2026. URL `https://arxiv.org/abs/2608.00799`.

Gavrilov, Rustam Uzdenov, Alexey I. Boyko, Igor Pasechnik, Anton Konushin, Andrey Kuznetsov, and

\[278\] Gennadiy Savrasov, Maksim Elistratov, Nikita Gavrilov, Albert Garifullin, Oleg Pavlov, Soslan Kabisov, Vladimir Frolov, Anton Konushin, Andrey Kuznetsov, and Dmitrii Zhemchuzhnikov. CADFather: Autonomous CAD Reconstruction through Coordinated Tool Use. *arXiv:2610.09127*, 2026. URL `https://arxiv.org/abs/2610.09127`.

\[280\] Yunhan Yang, Yukun Huang, Yuan-Chen Guo, Liangjun Lu, Xiaoyang Wu, Edmund Y. Lam, Yan-Pei Cao, and Xihui Liu. SAMPart3D: Segment Any Part in 3D Objects. *arXiv:2411.07184*, 2024. URL `https://arxiv.org/abs/2411.07184`.

\[281\] Xiaogang Wang, Bin Zhou, Yahao Shi, Xiaowu Chen, Qinping Zhao, and Kai Xu. Shape2Motion: Joint Analysis of Motion Parts and Attributes from 3D Shapes. *arXiv:1903.03911*, 2019. URL `https://arxiv.org/abs/1903.03911`.

\[282\] Zhe Li, Xiang Bai, Jieyu Zhang, Zhuangzhe Wu, Che Xu, Ying Li, Chengkai Hou, and Shanghang Zhang.

\[284\] Yongsen Mao, Junhao Zhong, Chuan Fang, Jia Zheng, Rui Tang, Hao Zhu, Ping Tan, and Zihan Zhou. SpatialLM: Training Large Language Models for Structured Indoor Modeling. In *Advances in Neural* *Information Processing Systems (NeurIPS)*, volume 38, pages 45165–45195, 2025.

\[285\] Ilke Demir and Daniel G. Aliaga. Guided Proceduralization: Optimizing Geometry Processing and Grammar Extraction for Architectural Models. *Computers & Graphics*, 2018. URL `https://doi.org/` `10.1016/j.cag.2018.05.013`.

\[286\] Husam Jubran and Jürg Alexander Schiffmann. VidCADeau: Operation-Grounded Video-to-CAD Generation with Human-Derived Camera Motion. *arXiv:2612.10776*, 2026. URL `https://arxiv.org/` `abs/2612.10776`.

\[287\] Hongchi Xia, Chih-Hao Lin, Hao-Yu Hsu, Quentin Leboutet, Katelyn Gao, Michael Paulitsch, Benjamin Ummenhofer, and Shenlong Wang. HoloScene: Simulation-Ready Interactive 3D Worlds from a Single Video. In *Advances in Neural Information Processing Systems (NeurIPS)*, 2025. URL `https://arxiv.` `org/abs/2510.05560`.

\[288\] Eachen Soong, Zijian Niu, Haoran Xu, Haoan Yu, Yihong Dong, Yunbo Wang, and Xiaokang Yang. NeoWorld-3: From Pixels to Code-Defined Physical Worlds. *arXiv:2610.27690*, 2026. URL https:// `arxiv.org/abs/2610.27690`.

\[289\] Marcel Torne, Anthony Simeonov, Zechu Li, April Chan, Tao Chen, Abhishek Gupta, and Pulkit Agrawal. Reconciling Reality through Simulation: A Real-to-Sim-to-Real Approach for Robust Manipulation. In *Robotics: Science and Systems (RSS)*, 2024. URL `https://arxiv.org/abs/2403.03949`.

\[290\] Tianyuan Dai, Josiah Wong, Yunfan Jiang, Chen Wang, Cem Gokmen, Ruohan Zhang, Jiajun Wu, and Fei-Fei Li. Automated Creation of Digital Cousins for Robust Policy Learning. In *Conference on Robot* *Learning (CoRL)*, 2024. URL `https://arxiv.org/abs/2410.07408`.

\[291\] Jiayi Liu, Denys Iliash, Angel X. Chang, Manolis Savva, and Ali Mahdavi-Amiri. SINGAPO: Single *Representations (ICLR)*, 2025. URL `https://arxiv.org/abs/2410.16499`.

Image Controlled Generation of Articulated Parts in Objects. In *International Conference on Learning*

\[292\] Zhuangzhe Wu, Yue Xin, Chengkai Hou, Minghao Chen, Yaoxu Lyu, Jieyu Zhang, and Shanghang Zhang. 2026. URL `https://arxiv.org/abs/2603.14010`.

URDF-Anything+: End-to-End Generation for Simulation-Ready Articulated Assets. *arXiv:2603.14010*,

\[293\] Ruiqi Shu, Xufeng Zhan, Yuanzhi Liang, Haibin Huang, Chi Zhang, and Xuelong Li. TelePhysica: Agentic Reconstruction of Physically Interactive Scenes. *arXiv:2611.18078*, 2026. URL `https://arxiv.` `org/abs/2611.18078`.

\[294\] Zhenyu Jiang, Cheng-Chun Hsu, and Yuke Zhu. Ditto: Building Digital Twins of Articulated Objects from Interaction. In *Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern* *Recognition (CVPR)*, 2022. URL `https://arxiv.org/abs/2202.08227`.

\[295\] Long Le, Jason Xie, William Liang, Hung-Ju Wang, Yue Yang, Yecheng Jason Ma, Kyle Vedder, Arjun Objects via a Vision-Language Foundation Model. In *ICLR*, 2025. URL `https://arxiv.org/abs/` 2410.13882.

Krishna, Dinesh Jayaraman, and Eric Eaton. Articulate-Anything: Automatic Modeling of Articulated

\[296\] Jiaming Zhang and Homanga Bharadhwaj. Track, Articulate, Act: Generating Articulation from Casual Human Videos. *arXiv:2609.19119*, 2026. URL `https://arxiv.org/abs/2609.19119`.

\[297\] Chia-Hsiang Kao, Cong Phuoc Huynh, Chien-Yi Wang, Noranart Vesdapunt, Stefan Stojanov, Bharath Hariharan, Oleksandr Obiednikov, and Ning Zhou. ∆YNAMICS: Language-Based Representation for Inferring Rigid-Body Dynamics From Videos. In *Proceedings of the IEEE/CVF Conference on Computer* *Vision and Pattern Recognition (CVPR)*, pages 42364–42374, 2026. URL `https://arxiv.org/abs/` 2605.20576.

\[298\] Hanxiao Jiang, Hao-Yu Hsu, Kaifeng Zhang, Hsin-Ni Yu, Shenlong Wang, and Yunzhu Li. PhysTwin: Physics-Informed Reconstruction and Simulation of Deformable Objects from Videos. In *Proceedings of* *the IEEE/CVF International Conference on Computer Vision (ICCV)*, pages 7219–7230, 2025. URL

`https://openaccess.thecvf.com/content/ICCV2025/html/Jiang_PhysTwin_Physics-Informed_`

Reconstruction\_and\_Simulation\_of\_Deformable\_Objects\_from\_Videos\_ICCV\_2025\_paper.html.

\[300\] Kaichun Mo, Paul Guerrero, Li Yi, Hao Su, Peter Wonka, Niloy J. Mitra, and Leonidas J. Guibas. StructEdit: Learning Structural Shape Variations. In *Proceedings of the IEEE/CVF Conference on* *Computer Vision and Pattern Recognition (CVPR)*, 2020. URL `https://arxiv.org/abs/1911.11098`.

\[301\] Yu Yuan, Shizhao Sun, Qi Liu, and Jiang Bian. CAD-Editor: A Locate-then-Infill Framework with Automated Training Data Synthesis for Text-Based CAD Editing. In *ICML*, 2025. URL https:// `arxiv.org/abs/2502.03997`. Proceedings.

\[302\] Zhanwei Zhang, Shizhao Sun, Wenxiao Wang, Deng Cai, and Jiang Bian. FlexCAD: Unified and Versatile Controllable CAD Generation with Fine-Tuned Large Language Models. In *International* *Conference on Learning Representations (ICLR)*, 2025. URL `https://arxiv.org/abs/2411.05823`.

\[303\] Yuewan Sun and Zhenghui Sha. LLM4CAD-Editor: An Intent-Aware Large Language Model Framework for Multi-Level Computer-Aided Design Editing. *arXiv:2606.20607*, 2026. URL `https://arxiv.org/` `abs/2606.20607`.

\[304\] Tao Hu, Jiaxin Ai, Licheng Wen, Xueheng Li, Shu Zou, Siqi Li, Nianchen Deng, Xinyu Cai, Hongbin Zhou, Pinlong Cai, Daocheng Fu, Yu Yang, Hairong Zhang, Botian Shi, and Xuemeng Yang. IterCAD: An Iterative Multimodal Agent for Visually-Grounded CAD Generation and Editing. *arXiv:2606.13368*, 2026. URL `https://arxiv.org/abs/2606.13368`.

\[305\] Seongrae Noh, SeungWon Seo, Gyeong-Moon Park, and HyeongYeop Kang. Edit-As-Act: Goal- Regressive Planning for Open-Vocabulary 3D Indoor Scene Editing. In *Proceedings of the IEEE/CVF* *Conference on Computer Vision and Pattern Recognition (CVPR)*, pages 19864–19873, 2026. URL

`https://arxiv.org/abs/2603.17583`.

\[306\] Markus Lipp, Peter Wonka, and Michael Wimmer. Interactive Visual Editing of Grammars for Procedural Architecture. *ACM Transactions on Graphics (SIGGRAPH)*, 2008. URL `https://doi.` `org/10.1145/1360612.1360701`.

requirements and parametric CAD models to support conceptual 3D design. In *Proceedings of the 2026*

3791949. URL `https://doi.org/10.1145/3772318.3791949`.

\[311\] Yurim Lee, Sumin Lee, and Namwoo Kang. From Static Models to Editable CAD: A Design-Intent-Aware Framework for Reverse Parametrization. *arXiv:2611.00777*, 2026. URL `https://arxiv.org/abs/2611.` 00777.

\[316\] FAIR CodeGen Team. CWM: An Open-Weights LLM for Research on Code Generation with World Models. *arXiv preprint arXiv:2510.02387*, 2025. URL `https://arxiv.org/abs/2510.02387`.

\[317\] Mohammadmehdi Ataei, Farzaneh Askari, Kamal Rahimi Malekshan, and Pradeep Kumar Jayaraman. Zero-to-CAD: Agentic Synthesis of Interpretable CAD Programs at Million-Scale Without Real Data. *arXiv:2604.24479*, 2026. URL `https://arxiv.org/abs/2604.24479`.

\[318\] Ximing Xing, Ziteng Xue, Yandong Guan, Jing Zhang, Dong Xu, and Qian Yu. Reason-SVG: Enhancing Structured Reasoning for Vector Graphics Generation with Reinforcement Learning. *arXiv:2505.24499*, 2025. URL `https://arxiv.org/abs/2505.24499`.

\[319\] Jinkun Hao, Naifu Liang, Zhen Luo, Xudong Xu, Weipeng Zhong, Ran Yi, Yichen Jin, Zhaoyang Lyu, Feng Zheng, Lizhuang Ma, and Jiangmiao Pang. MesaTask: Towards Task-Driven Tabletop Scene 2025. URL `https://arxiv.org/abs/2509.22281`.

Generation via 3D Spatial Reasoning. In *Advances in Neural Information Processing Systems (NeurIPS)*,

\[320\] Junliang Ye, Fangfu Liu, Qixiu Li, Zhengyi Wang, Yikai Wang, Xinzhou Wang, Yueqi Duan, and Jun Zhu. DreamReward: Text-to-3D Generation with Human Preference. In *European Conference on* *Computer Vision (ECCV)*, 2024. URL `https://arxiv.org/abs/2403.14613`.

\[321\] Zhenglin Zhou, Xiaobo Xia, Fan Ma, Hehe Fan, Yi Yang, and Tat-Seng Chua. DreamDPO: Aligning 2025. URL `https://arxiv.org/abs/2502.04370`.

Text-to-3D Generation with Human Preferences via Direct Preference Optimization. *arXiv:2502.04370*,

\[322\] Qingming Liu, Zhen Liu, Dinghuai Zhang, and Kui Jia. Nabla-R2D3: Effective and Efficient 3D Diffusion Alignment with 2D Rewards. In *Advances in Neural Information Processing Systems (NeurIPS)*, 2025. URL `https://arxiv.org/abs/2506.15684`.

\[323\] Jie Liu, Gongye Liu, Jiajun Liang, Yangguang Li, Jiaheng Liu, Xintao Wang, Pengfei Wan, Di Zhang, and Wanli Ouyang. Flow-GRPO: Training Flow Matching Models via Online RL. *arXiv:2505.05470*, 2025. URL `https://arxiv.org/abs/2505.05470`.

\[324\] Zhen Zhou, Zhiwei Ning, Puhua Jiang, Sheng Zhang, Yifei Tang, Jie Yang, Xintong Han, Wei Liu, and Chunchao Guo. Flow Matching Reinforcement for 3D Mesh Generation via Dynamic Homing Optimization. *arXiv:2610.01233*, 2026. URL `https://arxiv.org/abs/2610.01233`.

\[325\] Hongbo Ma, Sansheng Cao, Jiajun Fan, Bangji Yang, and Ge Liu. *S*3: Spectral Null-Space Swap Makes Reasoning Models Efficient. *arXiv:2609.37976*, 2026. URL `https://arxiv.org/abs/2609.37976`.

\[326\] Shiqi Chen, Jinghan Zhang, Tongyao Zhu, Wei Liu, Siyang Gao, Miao Xiong, Manling Li, and Junxian He. Bring Reason to Vision: Understanding Perception and Reasoning through Model Merging. In *International Conference on Machine Learning (ICML)*, 2025. URL `https://arxiv.org/abs/2505.` 05464.

\[327\] Mingzhi Zhu, Boris Sobolev, Rahul Krishna, Raju Pavuluri, Stacy Patterson, and Michele Merler. Multi-task Code LLMs: Data Mix or Model Merge? *arXiv:2601.21115*, 2026. URL `https://arxiv.` `org/abs/2601.21115`.

\[328\] Md Mahbubur Rahman, Arjun Guha, and Harshitha Menon. Steering Code LLMs with Activation Directions for Language and Library Control. *arXiv:2603.23629*, 2026. URL `https://arxiv.org/abs/` 2603.23629.

\[329\] Haoming Wang and Wei Gao. Uncovering and Shaping the Latent Representation of 3D Scene Topology in Vision-Language Models. In *Advances in Neural Information Processing Systems (NeurIPS)*, 2026. URL `https://arxiv.org/abs/2605.07148`.

\[330\] Chenming Wu, Haisen Zhao, Chandrakana Nandi, Jeffrey I. Lipton, Zachary Tatlock, and Adriana Schulz. Carpentry Compiler. *ACM Transactions on Graphics (SIGGRAPH Asia)*, 38(6):195:1–195:14, 2019. URL `https://doi.org/10.1145/3355089.3356518`.

\[331\] Yandan Yang, Baoxiong Jia, Peiyuan Zhi, and Siyuan Huang. PhyScene: Physically Interactable 3D Scene Synthesis for Embodied AI. In *Proceedings of the IEEE/CVF Conference on Computer Vision* *and Pattern Recognition (CVPR)*, 2024. URL `https://arxiv.org/abs/2404.09465`.

\[332\] Jingyuan Chen, Sheng Jin, Haopeng Sun, Wentao Liu, and Chen Qian. UniCAD: A Unified Benchmark and Universal Model for Multi-Modal Multi-Task CAD. *arXiv:2606.05058v1*, 2026. URL https:// `arxiv.org/abs/2606.05058v1`.

\[333\] Kaichun Mo, Paul Guerrero, Li Yi, Hao Su, Peter Wonka, Niloy J. Mitra, and Leonidas J. Guibas. StructureNet: Hierarchical Graph Networks for 3D Shape Generation. *ACM Transactions on Graphics* *(SIGGRAPH Asia)*, 2019. URL `https://arxiv.org/abs/1908.00575`.

\[335\] Haoyue Yang, Jingyao Li, Zhengfan Wu, Jing Liu, Xuanle Zhao, and Kang Liu. GAMEGO: Training URL `https://arxiv.org/abs/2610.06910`.

Game-Dev Agents with Synthetic Trajectories Anchored in Real-World Assets. *arXiv:2610.06910*, 2026.

\[336\] Ronald J. Williams. Simple Statistical Gradient-Following Algorithms for Connectionist Reinforcement Learning. *Machine Learning*, 8(3–4):229–256, 1992.

\[337\] Hung Le, Yue Wang, Akhilesh Deepak Gotmare, Silvio Savarese, and Steven C. H. Hoi. CodeRL: *Neural Information Processing Systems (NeurIPS)*, 2022. URL `https://arxiv.org/abs/2207.01780`.

Mastering Code Generation through Pretrained Models and Deep Reinforcement Learning. In *Advances in*

\[338\] John Schulman, Filip Wolski, Prafulla Dhariwal, Alec Radford, and Oleg Klimov. Proximal Policy Optimization Algorithms. *arXiv:1707.06347*, 2017. URL `https://arxiv.org/abs/1707.06347`.

\[339\] Rafael Rafailov, Archit Sharma, Eric Mitchell, Stefano Ermon, Christopher D. Manning, and Chelsea *Neural Information Processing Systems (NeurIPS)*, 2023. URL `https://arxiv.org/abs/2305.18290`.

Finn. Direct Preference Optimization: Your Language Model is Secretly a Reward Model. In *Advances in*

\[340\] Nathan Lambert, Jacob Morrison, Valentina Pyatkin, Shengyi Huang, Hamish Ivison, Faeze Brahman,

Lester James V. Miranda, Alisa Liu, Nouha Dziri, Shane Lyu, Yuling Gu, Saumya Malik, Victoria Graf,

Jena D. Hwang, Jiangjiang Yang, Ronan Le Bras, Oyvind Tafjord, Chris Wilhelm, Luca Soldaini, Noah A.

Smith, Yizhong Wang, Pradeep Dasigi, and Hannaneh Hajishirzi. Tülu 3: Pushing Frontiers in Open

Language Model Post-Training. *arXiv:2411.15124*, 2024. URL `https://arxiv.org/abs/2411.15124`.

\[341\] Daya Guo, Dejian Yang, Haowei Zhang, Junxiao Song, Ruoyu Zhang, Runxin Xu, Qihao Zhu, Shirong Ma, Peiyi Wang, Xiao Bi, et al. DeepSeek-R1: Incentivizing Reasoning Capability in LLMs via Reinforcement Learning. *arXiv:2501.12948*, 2025. URL `https://arxiv.org/abs/2501.12948`.

\[342\] Zhihong Shao, Peiyi Wang, Qihao Zhu, Runxin Xu, Junxiao Song, Xiao Bi, Haowei Zhang, Mingchuan Zhang, Y. K. Li, Y. Wu, and Daya Guo. DeepSeekMath: Pushing the Limits of Mathematical Reasoning in Open Language Models. *arXiv:2402.03300*, 2024. URL `https://arxiv.org/abs/2402.03300`.

\[343\] Zichen Liu, Changyu Chen, Wenjun Li, Penghui Qi, Tianyu Pang, Chao Du, Wee Sun Lee, and Min Lin. Understanding R1-Zero-Like Training: A Critical Perspective. *arXiv:2503.20783*, 2025. URL `https://arxiv.org/abs/2503.20783`.

\[344\] Qiying Yu, Zheng Zhang, Ruofei Zhu, Yufeng Yuan, Xiaochen Zuo, Yu Yue, Weinan Dai, Tiantian Fan, Gaohong Liu, Lingjun Liu, Xin Liu, et al. DAPO: An Open-Source LLM Reinforcement Learning System at Scale. *arXiv:2503.14476*, 2025. URL `https://arxiv.org/abs/2503.14476`.

\[345\] Chujie Zheng, Shixuan Liu, Mingze Li, Xiong-Hui Chen, Bowen Yu, Chang Gao, Kai Dang, Yuqiong Liu, Rui Men, An Yang, Jingren Zhou, and Junyang Lin. Group Sequence Policy Optimization. *arXiv:2507.18071*, 2025. URL `https://arxiv.org/abs/2507.18071`.

\[346\] Bangji Yang, Hongbo Ma, Jiajun Fan, and Ge Liu. Batched Contextual Reinforcement. In *Forty-third* *International Conference on Machine Learning*, 2026. URL `https://openreview.net/forum?id=` 8Oc3Mx754M.

\[347\] Kevin Ellis, Maxwell Nye, Yewen Pu, Felix Sosa, Josh Tenenbaum, and Armando Solar-Lezama. Write, Execute, Assess: Program Synthesis with a REPL. In *Advances in Neural Information Processing* *Systems (NeurIPS)*, 2019. URL `https://arxiv.org/abs/1906.04604`.

\[348\] Yaroslav Ganin, Tejas Kulkarni, Igor Babuschkin, S. M. Ali Eslami, and Oriol Vinyals. Synthesizing Programs for Images using Reinforced Adversarial Learning. In *International Conference on Machine* *Learning (ICML)*, 2018. URL `https://arxiv.org/abs/1804.01118`.

\[349\] Juan A. Rodriguez, Haotian Zhang, Abhay Puri, Aarash Feizi, Rishav Pramanik, Pascal Wichmann, Arnab Mondal, Mohammad Reza Samsami, Rabiul Awal, Perouz Taslakian, et al. Rendering-Aware Reinforcement Learning for Vector Graphics Generation. *arXiv:2505.20793*, 2025. URL `https://arxiv.` `org/abs/2505.20793`.

\[350\] Yilei Jiang, Jinyuan Hu, Qianyin Xiao, Yaozhi Zheng, Ruize Ma, Kaituo Feng, Jiaming Han, Tianshuo *arXiv:2604.18394*, 2026. URL `https://arxiv.org/abs/2604.18394`.

Peng, Kaixuan Fan, Manyuan Zhang, and Xiangyu Yue. OpenGame: Open Agentic Coding for Games.

\[351\] Masatoshi Uehara, Yulai Zhao, Tommaso Biancalani, and Sergey Levine. Understanding Reinforcement `https://arxiv.org/abs/2407.13734`.

Learning-Based Fine-Tuning of Diffusion Models: A Tutorial and Review. *arXiv:2407.13734*, 2024. URL

\[352\] Zexiang Liu, Xianglong He, and Yangguang Li. Advances in GRPO for Generation Models: A Survey. *arXiv:2603.06623*, 2026. URL `https://arxiv.org/abs/2603.06623`.

\[353\] Jiazheng Xu, Xiao Liu, Yuchen Wu, Yuxuan Tong, Qinkai Li, Ming Ding, Jie Tang, and Yuxiao Dong. ImageReward: Learning and Evaluating Human Preferences for Text-to-Image Generation. In *Advances in Neural Information Processing Systems (NeurIPS)*, 2023. URL `https://arxiv.org/abs/` 2304.05977.

\[354\] Kevin Clark, Paul Vicol, Kevin Swersky, and David J. Fleet. Directly Fine-Tuning Diffusion Models on Differentiable Rewards. In *International Conference on Learning Representations (ICLR)*, 2024. URL `https://arxiv.org/abs/2309.17400`.

\[355\] Kevin Black, Michael Janner, Yilun Du, Ilya Kostrikov, and Sergey Levine. Training Diffusion Models

with Reinforcement Learning. In *International Conference on Learning Representations (ICLR)*, 2024.

URL `https://arxiv.org/abs/2305.13301`.

\[356\] Bram Wallace, Meihua Dang, Rafael Rafailov, Linqi Zhou, Aaron Lou, Senthil Purushwalkam, Stefano Ermon, Caiming Xiong, Shafiq Joty, and Nikhil Naik. Diffusion Model Alignment Using Direct Preference Optimization. In *Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition* *(CVPR)*, 2024. URL `https://arxiv.org/abs/2311.12908`.

\[357\] Siyan Zhao, Devaansh Gupta, Qinqing Zheng, and Aditya Grover. d1: Scaling Reasoning in Diffusion Large Language Models via Reinforcement Learning. *arXiv:2504.12216*, 2025. URL `https://arxiv.` `org/abs/2504.12216`.

\[358\] Jiong Lin, Jinchen Ruan, and Hod Lipson. ArticFlow: Generative Simulation of Articulated Mechanisms. *arXiv:2511.17883*, 2025. URL `https://arxiv.org/abs/2511.17883`.

\[359\] Mitchell Wortsman, Gabriel Ilharco, Samir Yitzhak Gadre, Rebecca Roelofs, Raphael Gontijo-Lopes, Ari S. Morcos, Hongseok Namkoong, Ali Farhadi, Yair Carmon, Simon Kornblith, and Ludwig Schmidt. Model Soups: Averaging Weights of Multiple Fine-Tuned Models Improves Accuracy Without Increasing Inference Time. In *International Conference on Machine Learning (ICML)*, 2022. URL `https://arxiv.` `org/abs/2203.05482`.

\[360\] Gabriel Ilharco, Marco Tulio Ribeiro, Mitchell Wortsman, Suchin Gururangan, Ludwig Schmidt, Hannaneh Hajishirzi, and Ali Farhadi. Editing Models with Task Arithmetic. In *International* *Conference on Learning Representations (ICLR)*, 2023. URL `https://arxiv.org/abs/2212.04089`.

\[361\] Prateek Yadav, Derek Tam, Leshem Choshen, Colin Raffel, and Mohit Bansal. TIES-Merging: Resolving Interference When Merging Models. In *Advances in Neural Information Processing Systems (NeurIPS)*, 2023. URL `https://arxiv.org/abs/2306.01708`.

\[362\] Le Yu, Bowen Yu, Haiyang Yu, Fei Huang, and Yongbin Li. Language Models are Super Mario: Absorbing Abilities from Homologous Models as a Free Lunch. In *International Conference on Machine* *Learning (ICML)*, 2024. URL `https://arxiv.org/abs/2311.03099`.

\[363\] Amin Heyrani Nobari, Kaveh Alimohammadi, Ali ArjomandBigdeli, Akash Srivastava, Faez Ahmed, and Navid Azizan. Activation-Informed Merging of Large Language Models. In *Advances in Neural* *Information Processing Systems (NeurIPS)*, 2025. URL `https://proceedings.neurips.cc/paper_` `files/paper/2025/hash/69b576be5219a18195f2dba1ae1ffceb-Abstract-Conference.html`.

\[364\] Han Wu, Yuxuan Yao, Shuqi Liu, Zehua Liu, Xiaojin Fu, Xiongwei Han, Xing Li, Hui-Ling Zhen, Tao Zhong, and Mingxuan Yuan. Unlocking Efficient Long-to-Short LLM Reasoning with Model Merging. *arXiv:2503.20641*, 2025. URL `https://arxiv.org/abs/2503.20641`.

\[365\] Andy Zou, Long Phan, Sarah Chen, James Campbell, Phillip Guo, Richard Ren, Alexander Pan, Xuwang Yin, Mantas Mazeika, Ann-Kathrin Dombrowski, et al. Representation Engineering: A Top-Down Approach to AI Transparency. *arXiv:2310.01405*, 2023. URL `https://arxiv.org/abs/2310.01405`.

\[366\] Kenneth Li, Oam Patel, Fernanda Viégas, Hanspeter Pfister, and Martin Wattenberg. Inference-Time Intervention: Eliciting Truthful Answers from a Language Model. In *Advances in Neural Information* *Processing Systems (NeurIPS)*, 2023. URL `https://arxiv.org/abs/2306.03341`.

\[367\] Nina Rimsky, Nick Gabrieli, Julian Schulz, Meg Tong, Evan Hubinger, and Alexander Matt Turner. Steering Llama 2 via Contrastive Activation Addition. In *Proceedings of the Annual Meeting of the* *Association for Computational Linguistics (ACL)*, 2024. URL `https://arxiv.org/abs/2312.06681`.

\[368\] Tzu-Mao Li, Miika Aittala, Frédo Durand, and Jaakko Lehtinen. Differentiable Monte Carlo ray tracing URL `https://doi.org/10.1145/3272127.3275109`.

\[369\] Wenzel Jakob, Sebastien Speierer, Nicolas Roussel, and Delio Vicini. Dr.Jit: A Just-In-Time Compiler for Differentiable Rendering. *ACM Transactions on Graphics (SIGGRAPH)*, 2022. URL `https://doi.` `org/10.1145/3528223.3530099`.

\[370\] Wenlong Huang, Chen Wang, Yunzhu Li, Ruohan Zhang, and Li Fei-Fei. ReKep: Spatio-Temporal Reasoning of Relational Keypoint Constraints for Robotic Manipulation. In *Conference on Robot* *Learning (CoRL)*, 2024. URL `https://arxiv.org/abs/2409.01652`.

\[371\] Daniel Ritchie, Anna Thomas, Pat Hanrahan, and Noah D. Goodman. Neurally-Guided Procedural Models: Amortized Inference for Procedural Graphics Programs using Neural Networks. In *Advances in* *Neural Information Processing Systems*, 2016. URL `https://arxiv.org/abs/1603.06143`. Proceedings.

\[372\] Fuqiang Wang, Zheng Guo, Xiaoming Wu, Hanlin Kong, Nayu Liu, Chuanting Zhang, Daojun Liang, and Jingxuan Wei. VIGOR: Verifiable Industrial Geometry Optimization and Repair in Scene Programs. *arXiv:2610.13145*, 2026. URL `https://arxiv.org/abs/2610.13145`.

\[373\] Jonas Belouadi, Tamy Boubekeur, and Adrien Kaiser. MultiMat: Multimodal Program Synthesis for Procedural Materials using Large Multimodal Models. In *ICLR*, 2026. URL `https://arxiv.org/abs/` 2509.22151.

\[374\] Jihan Yang, Shusheng Yang, Anjali W. Gupta, Rilyn Han, Li Fei-Fei, and Saining Xie. Thinking in Space: How Multimodal Large Language Models See, Remember, and Recall Spaces. In *Proceedings* *of the IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)*, 2025. URL

`https://arxiv.org/abs/2412.14171`.

\[375\] Denny Zhou, Nathanael Schärli, Le Hou, Jason Wei, Nathan Scales, Xuezhi Wang, Dale Schuurmans, Claire Cui, Olivier Bousquet, Quoc Le, and Ed Chi. Least-to-Most Prompting Enables Complex Reasoning in Large Language Models. In *International Conference on Learning Representations (ICLR)*, 2023. URL `https://arxiv.org/abs/2205.10625`.

\[376\] Eric Zelikman, Qian Huang, Gabriel Poesia, Noah D. Goodman, and Nick Haber. Parsel: Algorithmic Reasoning with Language Models by Composing Decompositions. In *Advances in Neural Information* *Processing Systems (NeurIPS)*, 2023. URL `https://arxiv.org/abs/2212.10561`.

\[377\] Xingjian Ran, Yixuan Li, Linning Xu, Mulin Yu, and Bo Dai. Direct Numerical Layout Generation for 3D Indoor Scene Synthesis via Spatial Reasoning. In *Advances in Neural Information Processing* *Systems (NeurIPS)*, 2025. URL `https://arxiv.org/abs/2506.05341`.

\[378\] Ata Celen, Guo Han, Konrad Schindler, Luc Van Gool, Iro Armeni, Anton Obukhov, and Xi Wang. I-Design: Personalized LLM Interior Designer. In *European Conference on Computer Vision (ECCV)*, 2024. URL `https://arxiv.org/abs/2404.02838`.

\[379\] Rio Aguina-Kang, Maxim Gumin, Do Heon Han, Stewart Morris, Seung Jean Yoo, Aditya Ganeshan, R. Kenny Jones, Qiuhong Anna Wei, Kailiang Fu, and Daniel Ritchie. Open-Universe Indoor Scene Generation using LLM Program Synthesis and Uncurated Object Databases. *arXiv:2403.09675*, 2024. URL `https://arxiv.org/abs/2403.09675`.

\[381\] Letian Li, Chao Shen, Shuzhao Xie, Chenghao Gu, ZhengXiao He, Yu Meng, Xin Yang, Wenyuan Generation and Localized Editing with LLM Agents. In *Proceedings of AACL-IJCNLP 2026 (Volume* *1: Long Papers)*, pages 5519–5538, 2026. URL `https://aclanthology.org/2026.aacl-long.247/`.

Jiang, and Zhi Wang. HDSL: A Hierarchical Domain-Specific Language for Structured 3D Indoor Scene

\[382\] Xinjie Wang, Liu Liu, Taojun Ding, Andrew Choi, Chaodong Huang, Mengao Zhao, Ziang Li, Jackson Jiang, Chunlei Yu, Shengxiang Liu, Wei Xu, and Zhizhong Su. EmbodiedGen V2: An Agentic, Simulation-Ready 3D World Engine for Embodied AI. *arXiv preprint arXiv:2607.07459*, 2026. URL `https://arxiv.org/abs/2607.07459`.

\[383\] Zhiqi Li, Yuxuan Liao, and Bo Zhu. Recursive Code World Models: Building Complex Worlds through Recursive Scene Programs. *arXiv:2609.11499*, 2026. URL `https://arxiv.org/abs/2609.11499`.

\[384\] Yipeng Gao, Ziyao Zeng, Jinfa Huang, Yijiang Li, Haolin Xiong, Wang Qin, Xinlei Yu, Youheng Yao, Jie Zhang, Kun-Yu Lin, Rong Liu, Yinyuan Zhao, Yajie Zhao, Meiqi Guo, Jiebo Luo, Lei Shu, Yunhao Ge, Xinyu Hu, and Laurent Itti. 3DCodeVerse: Exploring 3D Worlds as Code. *arXiv:2610.22341*, 2026. URL `https://arxiv.org/abs/2610.22341`.

\[385\] Yi Zhang, Yunshuang Wang, Zeyu Zhang, and Hao Tang. Code2Worlds: Empowering Coding LLMs for 4D World Generation. In *Proceedings of the International Conference on Machine Learning (ICML)*, volume 306 of *PMLR*, pages 159178–159205, 2026. URL `https://arxiv.org/abs/2602.11757`.

\[386\] Mengqi Zhou, Yuxi Wang, Jun Hou, Shougao Zhang, Yiwei Li, Chuanchen Luo, Junran Peng, and Zhaoxiang Zhang. SceneX: Procedural Controllable Large-Scale Scene Generation. *arXiv:2403.15698*, 2024. URL `https://arxiv.org/abs/2403.15698`.

\[387\] Youtian Lin, Yikang Yang, Zhanpeng Hu, Mengqi Zhou, Feihu Zhang, Xun Cao, Jiaheng Liu, and Yao Yao. Procedura: Agentic 3D Modeling with Procedural Control. *arXiv:2608.26238*, 2026. URL `https://arxiv.org/abs/2608.26238`.

\[388\] Yuanbo Li, Vivian Liu, Sean Liu, and Justin Matejka. Composable CAD: Sketch-to-CAD Program Synthesis in Parts. *arXiv:2611.01165*, 2026. URL `https://arxiv.org/abs/2611.01165`.

\[389\] Ava Pun, Kevin Dai, Sally Chen, Maxwell Jones, Ruixuan Liu, Kangle Deng, Changliu Liu, Maneesh Agrawala, Deva Ramanan, and Jun-Yan Zhu. BrickWright: Agentic Creation of Physically Feasible Brick Builds. *arXiv:2610.31651*, 2026. URL `https://arxiv.org/abs/2610.31651`.

\[390\] Han Lin, Abhay Zala, Jaemin Cho, and Mohit Bansal. VideoDirectorGPT: Consistent Multi-Scene Video Generation via LLM-Guided Planning. In *Conference on Language Modeling (COLM)*, 2024. URL `https://arxiv.org/abs/2309.15091`.

\[391\] Long Lian, Baifeng Shi, Adam Yala, Trevor Darrell, and Boyi Li. LLM-grounded Video Diffusion Models. In *International Conference on Learning Representations (ICLR)*, 2024. URL `https://arxiv.org/` `abs/2309.17444`.

\[392\] Didac Suris, Sachit Menon, and Carl Vondrick. ViperGPT: Visual Inference via Python Execution for Reasoning. In *Proceedings of the IEEE/CVF International Conference on Computer Vision (ICCV)*, 2023. URL `https://arxiv.org/abs/2303.08128`.

\[393\] Tanmay Gupta and Aniruddha Kembhavi. Visual Programming: Compositional Visual Reasoning Without Training. In *Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern* *Recognition (CVPR)*, 2023. URL `https://arxiv.org/abs/2211.11559`.

\[394\] Joy Hsu, Jiayuan Mao, and Jiajun Wu. NS3D: Neuro-Symbolic Grounding of 3D Objects and Relations. In *Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)*, 2023. URL `https://arxiv.org/abs/2303.13483`.

\[395\] Zhihao Yuan, Jinke Ren, Chun-Mei Feng, Hengshuang Zhao, Shuguang Cui, and Zhen Li. Visual Programming for Zero-Shot Open-Vocabulary 3D Visual Grounding. In *Proceedings of the IEEE/CVF* *Conference on Computer Vision and Pattern Recognition (CVPR)*, pages 20623–20633, 2024. URL

`https://arxiv.org/abs/2311.15383`.

\[396\] Jianing Yang, Xuweiyi Chen, Shengyi Qian, Nikhil Madaan, Madhavan Iyengar, David F. Fouhey, and Joyce Chai. LLM-Grounder: Open-Vocabulary 3D Visual Grounding with Large Language Model as an Agent. In *IEEE International Conference on Robotics and Automation (ICRA)*, 2024. URL `https://arxiv.org/abs/2309.12311`.

\[397\] Damiano Marsili, Rohun Agrawal, Yisong Yue, and Georgia Gkioxari. Visual Agentic AI for Spatial *Pattern Recognition (CVPR)*, 2025. URL `https://arxiv.org/abs/2502.06787`.

Reasoning with a Dynamic API. In *Proceedings of the IEEE/CVF Conference on Computer Vision and*

\[398\] Jacky Liang, Wenlong Huang, Fei Xia, Peng Xu, Karol Hausman, Brian Ichter, Pete Florence, and *Conference on Robotics and Automation (ICRA)*, 2023. URL `https://arxiv.org/abs/2209.07753`.

Andy Zeng. Code as Policies: Language Model Programs for Embodied Control. In *IEEE International*

\[399\] Wenlong Huang, Chen Wang, Ruohan Zhang, Yunzhu Li, Jiajun Wu, and Li Fei-Fei. VoxPoser: Composable 3D Value Maps for Robotic Manipulation with Language Models. In *Conference on Robot* *Learning (CoRL)*, 2023. URL `https://arxiv.org/abs/2307.05973`.

\[400\] Shunyu Yao, Jeffrey Zhao, Dian Yu, Nan Du, Izhak Shafran, Karthik Narasimhan, and Yuan Cao. ReAct: Synergizing Reasoning and Acting in Language Models. In *International Conference on Learning* *Representations (ICLR)*, 2023. URL `https://arxiv.org/abs/2210.03629`.

\[401\] Xinyun Chen, Maxwell Lin, Nathanael Schärli, and Denny Zhou. Teaching Large Language Models to Self-Debug. In *International Conference on Learning Representations (ICLR)*, 2024. URL https:// `arxiv.org/abs/2304.05128`.

\[403\] Shuhao Yan, Changhao He, Peng Hu, and Xi Peng. RA-CAD: Learning Post-Execution Critique for State- Aware Text-to-CAD Generation. *arXiv:2608.05714*, 2026. URL `https://arxiv.org/abs/2608.05714`.

\[404\] Yipeng Gao, Lei Shu, Genzhi Ye, Xi Xiong, Ameesh Makadia, Meiqi Guo, Laurent Itti, and Jindong Chen. 3DCodeBench: Benchmarking Agentic Procedural 3D Modeling Via Code. *arXiv:2606.01057*, 2026. URL `https://arxiv.org/abs/2606.01057`.

\[405\] Noah Shinn, Federico Cassano, Ashwin Gopinath, Karthik Narasimhan, and Shunyu Yao. Reflexion: Language Agents with Verbal Reinforcement Learning. In *Advances in Neural Information* *Processing Systems (NeurIPS)*, 2023. URL `https://proceedings.neurips.cc/paper/2023/hash/` 1b44b878bb782e6954cd888628510e90-Abstract-Conference.html.

\[406\] Fengxiao Fan, Jingzhe Ni, Fan Sang, Xiaolong Yin, Yu Liu, Ruofeng Tong, Min Tang, and Peng Du. TraceCAD: Trace-Guided Repair for Agentic CAD Generation. *arXiv:2608.03062*, 2026. URL `https://arxiv.org/abs/2608.03062v2`.

\[407\] Sirui Hong, Mingchen Zhuge, Jonathan Chen, Xiawu Zheng, Yuheng Cheng, Ceyao Zhang, Jinlin Wang, Zili Wang, Steven Ka Shing Yau, Zijuan Lin, Liyang Zhou, Chenyu Ran, Lingfeng Xiao, Chenglin Wu, and Jürgen Schmidhuber. MetaGPT: Meta Programming for A Multi-Agent Collaborative Framework. In *International Conference on Learning Representations (ICLR)*, 2024. URL `https://arxiv.org/` `abs/2308.00352`.

\[408\] Chen Qian, Wei Liu, Hongzhang Liu, Nuo Chen, Yufan Dang, Jiahao Li, Cheng Yang, Weize Chen, Agents for Software Development. In *Proceedings of the 62nd Annual Meeting of the Association for* *Computational Linguistics (ACL), Volume 1: Long Papers*, 2024. URL `https://aclanthology.org/` 2024.acl-long.810/.

Yusheng Su, Xin Cong, Juyuan Xu, Dahai Li, Zhiyuan Liu, and Maosong Sun. ChatDev: Communicative

\[409\] Qingyun Wu, Gagan Bansal, Jieyu Zhang, Yiran Wu, Beibin Li, Erkang Zhu, Li Jiang, Xiaoyun Zhang, Shaokun Zhang, Jiale Liu, Ahmed Hassan Awadallah, Ryen W. White, Doug Burger, and Chi Wang. AutoGen: Enabling Next-Gen LLM Applications via Multi-Agent Conversation. *arXiv preprint* *arXiv:2308.08155*, 2023. URL `https://arxiv.org/abs/2308.08155`.

\[410\] Md. Ashraful Islam, Mohammed Eunus Ali, and Md Rizwan Parvez. MapCoder: Multi-Agent Code Generation for Competitive Problem Solving. In *Proceedings of the 62nd Annual Meeting of the* *Association for Computational Linguistics (ACL), Volume 1: Long Papers*, 2024. URL https:// `aclanthology.org/2024.acl-long.269/`.

\[411\] Yilun Du, Shuang Li, Antonio Torralba, Joshua B. Tenenbaum, and Igor Mordatch. Improving Factuality and Reasoning in Language Models through Multiagent Debate. In *Proceedings of the International* *Conference on Machine Learning (ICML)*, 2024. URL `https://arxiv.org/abs/2305.14325`.

\[412\] BWM Team. BWM-Forge: Agentic World Programming for Embodied Intelligence. *arXiv:2611.16221*, 2026. URL `https://arxiv.org/abs/2611.16221`.

\[413\] Liu He, Yizhi Song, Hejun Huang, Pinxin Liu, Yunlong Tang, Daniel Aliaga, and Xin Zhou. Kubrick: Multimodal Agent Collaborations for Synthetic Video Generation. *arXiv preprint arXiv:2408.10453*, 2024. URL `https://arxiv.org/abs/2408.10453`.

\[414\] Yuxuan Chen, Xu Zhu, Hua Zhou, and Zhuyin Ren. MetaOpenFOAM: An LLM-Based Multi-Agent Framework for CFD. *arXiv preprint arXiv:2407.21320*, 2024. URL `https://arxiv.org/abs/2407.` 21320.

\[415\] Bo Ni and Markus J. Buehler. MechAgents: Large Language Model Multi-Agent Collaborations Can Solve Mechanics Problems, Generate New Data, and Integrate Knowledge. *arXiv preprint arXiv:2311.08166*, 2023. URL `https://arxiv.org/abs/2311.08166`.

\[416\] Nayantara Mudur, Hao Cui, Subhashini Venugopalan, Paul Raccuglia, Michael P. Brenner, and Peter Norgaard. FEABench: Evaluating Language Models on Multiphysics Reasoning Ability. *arXiv preprint* *arXiv:2504.06260*, 2025. URL `https://arxiv.org/abs/2504.06260`.

\[417\] Mengkang Hu, Bowei Xia, Yuran Wu, Ailing Yu, Yude Zou, Qiguang Chen, Shijian Wang, Jiarui Jin, Kexin Li, Wenxiang Jiao, Yuan Lu, and Ping Luo. Agent2World: Learning to Generate Symbolic World Models via Adaptive Multi-Agent Feedback. *arXiv preprint arXiv:2512.22336*, 2025. URL

`https://arxiv.org/abs/2512.22336`.

\[418\] Mert Cemri, Melissa Z. Pan, Shuyi Yang, Lakshya A. Agrawal, Bhavya Chopra, Rishabh Tiwari, Kurt Keutzer, Aditya Parameswaran, Dan Klein, Kannan Ramchandran, Matei Zaharia, Joseph E. Gonzalez, and Ion Stoica. Why Do Multi-Agent LLM Systems Fail? In *Advances in Neural Information Processing* *Systems (NeurIPS)*, 2025. URL `https://arxiv.org/abs/2503.13657`.

\[419\] Arjun Panickssery, Samuel R. Bowman, and Shi Feng. LLM Evaluators Recognize and Favor Their Own Generations. In *Advances in Neural Information Processing Systems (NeurIPS)*, volume 37, 2024. URL `https://proceedings.neurips.cc/paper_files/paper/2024/hash/` 7f1f0218e45f5414c79c0679633e47bc-Abstract-Conference.html.

\[420\] Dani Valevski, Yaniv Leviathan, Moab Arar, and Shlomi Fruchter. Diffusion Models Are Real-Time Game Engines. In *International Conference on Learning Representations (ICLR)*, 2025. URL https:// `arxiv.org/abs/2408.14837`.

\[421\] Eloi Alonso, Adam Jelley, Vincent Micheli, Anssi Kanervisto, Amos Storkey, Tim Pearce, and François Fleuret. Diffusion for World Modeling: Visual Details Matter in Atari. In *Advances in Neural Information* *Processing Systems (NeurIPS)*, 2024. URL `https://arxiv.org/abs/2405.12399`.

\[422\] Jake Bruce, Michael D. Dennis, Ashley Edwards, Jack Parker-Holder, Yuge Shi, Edward Hughes, Matthew Lai, Aditi Mavalankar, Richie Steigerwald, Chris Apps, Yusuf Aytar, Sarah Maria Elisabeth *on Machine Learning (ICML)*, pages 4603–4623, 2024. URL `https://arxiv.org/abs/2402.15391`.

Bechtle, Feryal Behbahani, Stephanie C. Y. Chan, Nicolas Heess, Lucy Gonzalez, Simon Osindero, Sherjil

Ozair, Scott Reed, Jingwei Zhang, Konrad Zolna, Jeff Clune, Nando de Freitas, Satinder Singh, and Tim

Rocktäschel. Genie: Generative Interactive Environments. In *Proceedings of the International Conference*

\[423\] NVIDIA. Cosmos World Foundation Model Platform for Physical AI. *arXiv preprint arXiv:2501.03575*, 2025. URL `https://arxiv.org/abs/2501.03575`.

\[424\] Bingyi Kang, Yang Yue, Rui Lu, Zhijie Lin, Yang Zhao, Kaixin Wang, Gao Huang, and Jiashi Feng. How Far Is Video Generation from World Model: A Physical Law Perspective. In *Proceedings of the* *International Conference on Machine Learning (ICML)*, pages 28991–29017, 2025. URL https:// `arxiv.org/abs/2411.02385`.

\[425\] Saman Motamed, Laura Culp, Kevin Swersky, Priyank Jaini, and Robert Geirhos. Do Generative *Applications of Computer Vision (WACV)*, 2026. URL `https://arxiv.org/abs/2501.09038`.

Video Models Understand Physical Principles? In *Proceedings of the IEEE/CVF Winter Conference on*

\[426\] Yixia Li, Hongru Wang, Peng Lai, Zhiwen Ruan, He Zhu, Youxin Zhu, Ganlong Zhao, Minda Hu, Yun Chen, Sibei Yang, Peng Li, Jeff Z. Pan, Jia Pan, Guanhua Chen, Yang Liu, and Guanbin Li. Bridging

the Agent-World Gap: Text World Models for LLM-based Agents. *arXiv preprint arXiv:2606.09032*,

2026. URL `https://arxiv.org/abs/2606.09032`.

\[427\] Babak Rahmani. Debugging Code World Models. *arXiv preprint arXiv:2602.07672*, 2026. URL

`https://arxiv.org/abs/2602.07672`.

\[430\] Nicola Dainese, Matteo Merler, Minttu Alakuijala, and Pekka Marttinen. Generating Code World Models with Large Language Models Guided by Monte Carlo Tree Search. In *Advances in Neural* *Information Processing Systems (NeurIPS)*, 2024. URL `https://arxiv.org/abs/2405.15383`.

\[431\] Wolfgang Lehrach, Daniel Hennes, Miguel Lázaro-Gredilla, Xinghua Lou, Carter Wendelken, Zun Li, Antoine Dedieu, Jordi Grau-Moya, Marc Lanctot, Atil Iscen, John Schultz, Marcus Chiam, Ian Gemp, Piotr Zielinski, Satinder Singh, and Kevin P. Murphy. Code World Models for General Game Playing. *arXiv preprint arXiv:2510.04542*, 2025. URL `https://arxiv.org/abs/2510.04542`.

\[432\] Wasu Top Piriyakulkij, Yichao Liang, Hao Tang, Adrian Weller, Marta Kryven, and Kevin Ellis. PoE-World: Compositional World Modeling with Products of Programmatic Experts. In *Advances in* *Neural Information Processing Systems (NeurIPS)*, 2025. URL `https://arxiv.org/abs/2505.10819`.

\[433\] Jiaxin Bai and Jiaxuan Xiong. VisualPatchWorld: Code LLMs as Hypothesis Generators for Executable World Models. *arXiv preprint arXiv:2607.25236*, 2026. URL `https://arxiv.org/abs/2607.25236`.

\[434\] Hanyang Wang, Yimo Cai, Weiliang Chen, Jiawei Chi, Haowen Sun, Qiyu Dai, Yi-Hsin Hung, Xingzhuo Guo, Jinshan Ren, Runmao Yao, Ziwei Liu, Mingsheng Long, Yueqi Duan, Jun Gao, Jiangran Lyu, Fangfu Liu, and Jialong Wu. Code as Worlds: Agentic Discovery of Executable World Representations for Physical Reasoning. *arXiv preprint arXiv:2608.27549*, 2026. URL `https://arxiv.org/abs/2608.` 27549.

\[435\] Shenxiang Zeng, Chen Yang, Peiyao Chen, Guohui Zhang, Jiansheng Fan, and Chen Wang. Asking the World: Generalist Physical Reasoning through Agentic World Modeling and Probing. *arXiv preprint* *arXiv:2609.39135*, 2026. URL `https://arxiv.org/abs/2609.39135`.

\[436\] Jiarong Liang, Max Ku, Ka-Hei Hui, Ping Nie, and Wenhu Chen. VisPhyWorld: Probing Physical Reasoning via Code-Driven Video Reconstruction. *arXiv preprint arXiv:2602.13294*, 2026. URL `https://arxiv.org/abs/2602.13294`.

\[437\] Jiaxi Lv, Yi Huang, Mingfu Yan, Jiancheng Huang, Jianzhuang Liu, Yifan Liu, Yafei Wen, Xiaoxin Chen, and Shifeng Chen. GPT4Motion: Scripting Physical Motions in Text-to-Video Generation via Blender-Oriented GPT Planning. In *Proceedings of the IEEE/CVF Conference on Computer Vision* *and Pattern Recognition Workshops (CVPRW)*, 2024. URL `https://arxiv.org/abs/2311.12631`.

\[438\] Shaowei Liu, Zhongzheng Ren, Saurabh Gupta, and Shenlong Wang. PhysGen: Rigid-Body Physics- Grounded Image-to-Video Generation. In *European Conference on Computer Vision (ECCV)*, 2024. URL `https://arxiv.org/abs/2409.18964`.

\[439\] Xuanyi Liu, Ruiqi Li, and Siwei Ma. Mallea: Building, Steering, and Memorizing Worlds with Coding Agent. *arXiv preprint arXiv:2610.21283*, 2026. URL `https://arxiv.org/abs/2610.21283`.

\[440\] Jiawei Chi, Shangchen Miao, Zhiyuan Shi, Kailu Wu, Hanyang Wang, Weiliang Chen, Qiyu Dai, Chengyang Li, Jinshan Ren, Jun Gao, Mingsheng Long, Yueqi Duan, Jiangran Lyu, Jialong Wu, and

Fangfu Liu. AgentGarten: Code Worlds for Evolving Agents. *arXiv preprint arXiv:2610.12374*, 2026.

URL `https://arxiv.org/abs/2610.12374`.

\[441\] Caoliwen Wang, Mengdi Wang, Yige Chen, Zejia Wu, Bowen Huang, Siyuan Chen, Guanxiong Chen, Lifu Wei, Heng Zhang, Qinghai Zhang, Yin Yang, Guandao Yang, Shiying Xiong, Peng Wang, Chenfanfu Jiang, and Peter Yichen Chen. WorldAgent: Verification-Guided Agentic Physical World Construction. *arXiv preprint arXiv:2609.33208*, 2026. URL `https://arxiv.org/abs/2609.33208`.

\[442\] Maxence Faldor, Jenny Zhang, Antoine Cully, and Jeff Clune. OMNI-EPIC: Open-endedness via Models of human Notions of Interestingness with Environments Programmed in Code. In *International* *Conference on Learning Representations (ICLR)*, 2025. URL `https://arxiv.org/abs/2405.15568`.

\[443\] Yufei Wang, Zhou Xian, Feng Chen, Tsun-Hsuan Wang, Yian Wang, Katerina Fragkiadaki, Zackory Erickson, David Held, and Chuang Gan. RoboGen: Towards Unleashing Infinite Data for Automated Robot Learning via Generative Simulation. In *International Conference on Machine Learning (ICML)*, 2024. URL `https://arxiv.org/abs/2311.01455`.

\[444\] Lirui Wang, Yiyang Ling, Zhecheng Yuan, Mohit Shridhar, Chen Bao, Yuzhe Qin, Bailin Wang, Huazhe Xu, and Xiaolong Wang. GenSim: Generating Robotic Simulation Tasks via Large Language Models. In *International Conference on Learning Representations (ICLR)*, 2024. URL `https://arxiv.org/` `abs/2310.01361`.

\[445\] Hongchi Xia, Zhi-Hao Lin, Wei-Chiu Ma, and Shenlong Wang. Video2Game: Real-time, Interactive, Realistic and Browser-Compatible Environment from a Single Video. In *Proceedings of the IEEE/CVF* *Conference on Computer Vision and Pattern Recognition (CVPR)*, 2024. URL `https://arxiv.org/` `abs/2404.09833`.

\[446\] Guanxiong Chen, Qianjun Xia, Jiawei Peng, Heng Zhang, Pengyu Jing, Bole Ma, Justin Qian, Yixian Cheng, Ziyi Jiao, Bingyang Zhou, Yiduo Qu, Luoxin Ye, Kaifeng Zhang, Kunyi Wang, Weijia Zeng, Yunuo Chen, Pengzhi Yang, Ziqiu Zeng, Siyuan Luo, Huamin Wang, Chao Liu, Alan Yuille, Fan Shi, Changxi Zheng, Yunzhu Li, Chenfanfu Jiang, and Peter Yichen Chen. Agentic Real2Sim: Physicsbased World Modeling with Vision-Language Agents. *arXiv preprint arXiv:2607.19190*, 2026. URL `https://arxiv.org/abs/2607.19190`.

\[447\] Matt Deitke, Ruoshi Liu, Matthew Wallingford, Huong Ngo, Oscar Michel, Aditya Kusupati, Alan Fan, Christian Laforte, Vikram Voleti, Samir Yitzhak Gadre, Eli VanderBilt, Aniruddha Kembhavi, Carl Vondrick, Georgia Gkioxari, Kiana Ehsani, Ludwig Schmidt, and Ali Farhadi. Objaverse-XL: A URL `https://arxiv.org/abs/2307.05663`.

Universe of 10M+ 3D Objects. In *Advances in Neural Information Processing Systems (NeurIPS)*, 2023.

\[448\] 3DCodeVerse contributors. 3DCodeVerse-2M data card. Project repository or data card, 2026. URL

`https://huggingface.co/datasets/3dcodeverse/3dcodeverse-2m`.

\[449\] Zhaoyu Wang, Xueru Wen, Xingyu Li, and Jie Lou. 3DCodeFactory: Scaling Training Data for 3D Code Agents. *arXiv:2611.28783*, 2026. URL `https://arxiv.org/abs/2611.28783`.

\[450\] Anna C. Doris, Jacob Thomas Sony, Ghadi Nehme, Era Syla, Amin Heyrani Nobari, and Faez Ahmed. CADBench: A Multimodal Benchmark for AI-Assisted CAD Program Generation. *arXiv:2605.10873*, 2026. URL `https://arxiv.org/abs/2605.10873`.

\[451\] Liang Wang, Heng Meng, Zekai Xiang, Jin Liu, Pingyi Zhou, Litao Chen, and Yongqiang Tang. 2026. URL `https://arxiv.org/abs/2605.18430`.

Text2CAD-Bench: A Benchmark for LLM-based Text-to-Parametric CAD Generation. *arXiv:2605.18430*,

\[452\] Guanlin Li, Zhichao Huang, Huimu Yu, Yichen Long, Hongsen Liu, Linxin Cai, Qiuhe Hong, Zongzhen Li, Wei Wang, Xianwen Zhong, and Yuchen Wang. RealCADBench: Benchmarking Parametric CAD Modeling from Industrial Design Intents. *arXiv:2609.03773*, 2026. URL `https://arxiv.org/abs/` 2609.03773.

\[453\] Taiting Lu, Runze Liu, Ziwei Dong, Sisong Bei, Jingying Zeng, Mingjia Wang, Zhenghao Li, Kaiyuan Lin, Yi-Shan Wu, Yangshoudu Zheng, Hongxing Pan, Kai Zhang, Guoliang Shi, Ling Ma, Yifan Yang,

Jiaying Lu, Qi He, Sung-Liang Chen, Yi-Chao Chen, Yincheng Jin, and Mahanth Gowda. OmniMech:

All-in-One Multimodal Mechanical Benchmark for 3D Reconstruction. *arXiv:2608.05539*, 2026. URL

`https://arxiv.org/abs/2608.05539`.

\[454\] Yixue Bai, Yufei Gu, and Zeke Xie. Op-CAD: Benchmarking and Investigating Operation-oriented CAD Generation. In *Proceedings of the 43rd International Conference on Machine Learning (ICML)*, volume 306 of *Proceedings of Machine Learning Research*, pages 5245–5264, 2026. URL `https://proceedings.` `mlr.press/v306/bai26a.html`.

\[456\] Yikang Yang, Zhanpeng Hu, Youtian Lin, Mengqi Zhou, Jingxi Xu, Feihu Zhang, Jiaheng Liu, and Yao Yao. P3D-Bench: Benchmarking MLLMs for Parametric 3D Generation and Structural Reasoning. *arXiv:2606.11152*, 2026. URL `https://arxiv.org/abs/2606.11152`.

\[457\] Mingjia Wang, Taiting Lu, Ziwei Dong, Sisong Bei, Jingying Zeng, Runze Liu, Kaiyuan Lin, Hongxing Pan, Kai Zhang, Yizheng Hou, Yangshoudu Zheng, Chenchen Guo, Weiyuan Meng, Shubin Lyu, Zhijun Zheng, Dexu Wang, Xinyu Bai, Shurui Qian, Zhangzixin, Mengyu Pan, Guoliang Shi, Ling Ma, Yifan Yang, Qi He, Yi-Chao Chen, Yincheng Jin, Sung-Liang Chen, and Mahanth Gowda. OmniCAD: A Large-Scale Benchmark for 3D Spatial Reasoning in Robotics Assemblies. *arXiv:2608.22637*, 2026. URL `https://arxiv.org/abs/2608.22637`.

\[458\] Dimitrios Mallis, Marco Wang, Ahmet Serdar Karadeniz, Elisa Ricci, Anis Kacem, and Djamila Aouada. Text-to-CAD Evaluation with CADTests. *arXiv:2605.07807*, 2026. URL `https://arxiv.org/abs/` 2605.07807.

\[459\] Haozhe Zhang, Kaichen Liu, Miaomiao Chen, Lei Li, Shaojie Yang, Cheng Peng, and Hanjie Chen. BenchCAD: A Comprehensive, Industry-Standard Benchmark for Programmatic CAD. *arXiv:2605.10865*, 2026. URL `https://arxiv.org/abs/2605.10865`.

\[460\] Hongye Yang, Zhihao Xie, Shengjun Xiong, and Boxiao Huang. DepthBenchCAD: When Does Deeper Auditing Yield More Reliable Conclusions? *arXiv:2609.15122*, 2026. URL `https://arxiv.org/abs/` 2609.15122.

\[461\] Xintong Dong, Chuanyang Li, Peng Zheng, Chuqi Han, Jiaxin Jing, Hailong Shen, Yanzhi Song, and Zhouwang Yang. HistCAD: Constraint-Aware Parametric CAD Histories for Evaluating Editability. *arXiv:2602.19171*, 2026. URL `https://arxiv.org/abs/2602.19171`.

\[462\] CADGenBench contributors. CADGenBench. Project repository or data card, 2026. URL https:// `github.com/huggingface/cadgenbench`.

\[463\] Haorui Chen, Shiteng Lu, Zhanyu Guo, Zaixi Li, Yunhe Ni, Yaosong Du, Yichen Xiang, Xiande *arXiv:2611.24681*, 2026. URL `https://arxiv.org/abs/2611.24681`.

Huang, and Rui Huang. DrawScore: Evaluating Generated CAD Models against Engineering Drawings.

\[464\] Alexander Valverde, Danny Xie-Li, Zhichao Wang, and Marcos V. Conde. Blueprint2CAD: Benchmarking Foundation Models on Engineering Drawing-to-CAD Render Correspondence. *arXiv:2611.02433*, 2026. URL `https://arxiv.org/abs/2611.02433`.

\[465\] Zelin Zheng, Difei Wu, Xinyan Liu, Minghong Chen, Antoni B. Chan, and Difan Zou. CivilCADBench: Benchmarking Multimodal LLMs for Understanding, Reconstructing, and Designing Civil Engineering Drawing Sets. *arXiv:2611.28853*, 2026. URL `https://arxiv.org/abs/2611.28853`.

\[466\] Mei Chen, Yu Xia, and Haipeng Mao. Parametric CAD Bench v3: Evaluating Agentic Parametric CAD Authoring from Text and Engineering Drawings. *arXiv:2611.02659*, 2026. URL `https://arxiv.org/` `abs/2611.02659`.

\[467\] Zihan Dong, Yuanzhe Liu, Zhiyuan Ma, Qishi Zhan, Dehan Kong, Guohao Li, and Kaixin Li. CADWorld:

Computer-Use Benchmark for Long-Horizon Computer-Aided Design. *arXiv:2609.16251*, 2026. URL

`https://arxiv.org/abs/2609.16251`.

\[468\] Anna C. Doris, Daniele Grandi, Ryan Tomich, Md Ferdous Alam, Mohammadmehdi Ataei, Hyunmin Cheong, and Faez Ahmed. DesignQA: A Multimodal Benchmark for Evaluating Large Language Models’ Understanding of Engineering Documentation. *Journal of Computing and Information Science in* *Engineering*, 2024. URL `https://arxiv.org/abs/2404.07917`.

\[470\] Harmanjot Singh, Abhra Dubey, and Jorge Alejandro Amador Herrera. CADEngBench: It Looks Like CAD, but Does It Work? Evaluating Parametric Design, Assembly Reasoning, and Physics Simulation. *arXiv:2608.09296*, 2026. URL `https://arxiv.org/abs/2608.09296`.

\[471\] Jiale Liu, Guanguan Ke, Shaokun Zhang, Xinchen Zhang, Huazheng Wang, and Qingyun Wu. CADAgent- Bench: Benchmarking LLM Agents on End-to-End Mechanical Engineering Workflows. *arXiv:2612.06015*, 2026. URL `https://arxiv.org/abs/2612.06015`.

\[472\] Dongge Yu, Yuran Wang, Bohan Zeng, Kaixin Zhu, Sheng Zhang, Yifan Yang, Zhou Liu, Daili Hua, Yifan Dai, Bozhou Li, et al. 3AGameFactory-VFX: Recovering Executable Effect Trees from Text and Video. *arXiv:2612.03822*, 2026. URL `https://arxiv.org/abs/2612.03822`.

\[473\] Peter Kulits, Yiqing Xu, R. Kenny Jones, Cordelia Schmid, and Jiajun Wu. BrickBench: Evaluating Agentic Brick Design. *arXiv:2610.12452*, 2026. URL `https://arxiv.org/abs/2610.12452`.

\[474\] Nimra Noor, Muhammad Bilal, Abdullah Hussain, and Hassan Baig. Nova3D: Code-Native Generation of Programmable 3D Assets. *arXiv:2607.22738*, 2026. URL `https://arxiv.org/abs/2607.22738`.

\[475\] Ling Liu, Bingchen Gong, Amal Dev Parakkat, and Maks Ovsjanikov. 3DHarnessBench: Probing Agentic 3D-to-Code Capabilities of Frontier Vision-Language Models. *arXiv:2609.06535*, 2026. URL `https://arxiv.org/abs/2609.06535`.

\[476\] Binjie Wang, Xinran Zhao, Shoubin Yu, Xiang Li, Silong Yong, Chenyang Yang, Tianyu Chen, Ruofei Du, He He, Chen Zhao, and Tongshuang Wu. 3DCodeEdit: Benchmarking Instruction-Guided 3D Program Editing. *arXiv:2610.38231*, 2026. URL `https://arxiv.org/abs/2610.38231`.

\[477\] Bolong Feng, Tianyu He, Pengfei Zhou, Zeyu Liang, Wenbo Yuan, Yihan Ma, Guanfei Duan, Kaixing in 3D Coding Agents. *arXiv:2611.38648*, 2026. URL `https://arxiv.org/abs/2611.38648`.

Li, Ruizhi Qiu, Dakai Wang, et al. EvoSkill3D: Benchmarking Skill-Centric Recursive Self-Improvement

\[478\] Haoran Geng, Helin Xu, Chengyang Zhao, Chao Xu, Li Yi, Siyuan Huang, and He Wang. GAPartNet: Cross-Category Domain-Generalizable Object Perception and Manipulation via Generalizable and Actionable Parts. In *Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern* *Recognition (CVPR)*, 2023. URL `https://arxiv.org/abs/2211.05272`.

\[479\] Zeju Qiu, Weiyang Liu, Haiwen Feng, Zhen Liu, Tim Z. Xiao, Katherine M. Collins, Joshua B. Tenenbaum, Adrian Weller, Michael J. Black, and Bernhard Schölkopf. Can Large Language Models Understand Symbolic Graphics Programs? In *International Conference on Learning Representations* *(ICLR)*, 2025. URL `https://arxiv.org/abs/2408.08313`.

\[480\] Kevin Qinghong Lin, Linjie Li, Difei Gao, Qinchen Wu, Mingyi Yan, Zhengyuan Yang, Lijuan Wang, and Mike Zheng Shou. VideoGUI: A Benchmark for GUI Automation from Instructional Videos. In *Advances in Neural Information Processing Systems (NeurIPS) Datasets and Benchmarks Track*, 2024. URL `https://arxiv.org/abs/2406.10227`.

\[481\] Wenkai Wang, Tao Xiong, Jingchen Ni, Yunpeng Bao, Xiyun Li, Tianqi Liu, Hongcan Guo, Zilong Huang, in-the-Loop Collaboration. *arXiv:2606.03103*, 2026. URL `https://arxiv.org/abs/2606.03103`.

and Shengyu Zhang. DeskCraft: Benchmarking Desktop Agents on Professional Workflows and Human-

\[482\] Shuai Shao, Jinchen He, Cunxin Fan, Zihan Guo, Shijian Wang, Qihan Ren, Kangning Zhang, Zunnan Xu, Haoyuan Li, Hao Wang, et al. PhysCodeGym: Benchmarking Coding Agents for Physically Verifiable 4D Reconstruction. *arXiv:2610.17288*, 2026. URL `https://arxiv.org/abs/2610.17288`.

\[483\] Xudong Cai, Ruijie Zhu, Haoliang Shang, Ruining Li, Marc Pollefeys, Shangzhe Wu, Andrea Vedaldi, and Chuanxia Zheng. Towards Physically Grounded Articulated 3D Assets: A Multi-Agent Pipeline and Benchmark. *arXiv:2610.13947*, 2026. URL `https://arxiv.org/abs/2610.13947`.

\[484\] Ziang Cao, Yinghao Liu, Haitian Li, Runmao Yao, Fangzhou Hong, Zhaoxi Chen, Liang Pan, and Ziwei Liu. PhysX-Omni: Unified Simulation-Ready Physical 3D Generation for Rigid, Deformable, and Articulated Objects. *arXiv:2605.21572*, 2026. URL `https://arxiv.org/abs/2605.21572`.

\[485\] Tianyidan Xie, Peiyu Wang, Jiaxin Hu, Yuyi Qian, Yuxuan Wang, Shenyi Wang, Rui Ma, Yanlun Peng, Lanjun Wang, Ying Tai, et al. PhysCodeBench: Benchmarking Physics-Aware Symbolic Simulation of 3D Scenes via Self-Corrective Multi-Agent Refinement. *arXiv:2604.23580*, 2026. URL `https://arxiv.` `org/abs/2604.23580`.

\[487\] Yunqi Gu, Ian Huang, Jihyeon Je, Guandao Yang, and Leonidas Guibas. BlenderGym: Benchmarking Foundational Model Systems for Graphics Editing. In *CVPR*, 2025. URL `https://arxiv.org/abs/` 2504.01786.

\[488\] Xinyu Fang, Yuchi Wang, Weihao Yu, Rongyao Fang, Zhaohai Li, Zhixun Li, Tiancheng Gu, Xilin Wei, Yuhang Zang, Hongsheng Li, Dahua Lin, Guofeng Zhang, Shuai Bai, Zhibo Yang, and Dayiheng Liu. BlenderWorld: Benchmarking Visual Agents for 3D Creation from Real-World References. *arXiv:2610.23986*, 2026. URL `https://arxiv.org/abs/2610.23986`.

\[489\] Ruibing Wang, Congyue Zhou, Zhen Fang, Xinge Peng, Yongxuan Lv, Haodong Li, Guohui Zhang, Xiaoxiao Ma, Lin Chen, Jie Huang, and Feng Zhao. ReWorldBench: Evaluating Code-Based Reconstruction and Editing of Realistic 3D Scenes. *arXiv:2611.36206*, 2026. URL `https://arxiv.org/abs/` 2611.36206.

\[490\] Changyu Du, Stavros Nousias, Syed Salman Ahmed, Kai Dietmair, Mohammad Alrabab’h, and André Borrmann. From Point Clouds to Engineering Models: Benchmarking Agentic 3D Reconstruction in the Built Environment. *arXiv:2611.28197*, 2026. URL `https://arxiv.org/abs/2611.28197`.

\[491\] Bharathi Kannan Nithyanantham, Clemens Kujat, Tobias Sesterhenn, Stefan Telgmann, Ashwin Nedungadi, Jörn Plönnigs, Christian Bartelt, and Stefan Lüdtke. BIM-Edit: Benchmarking Large Language Models for IFC-Based Building Information Modeling. *arXiv:2606.20146*, 2026. URL `https://arxiv.org/abs/2606.20146`.

\[492\] Yifei Zhao, Xiangxin Zhou, Wenhao Yang, Jiaqi Tang, Pu Jian, Huanjin Yao, Jiarui Yao, Haowei Lin, Can Agents Act on the 3D Scenes They See? *arXiv:2607.22393*, 2026. URL `https://arxiv.org/abs/` 2607.22393.

Chunchao Guo, Zhuo Chen, Wenkai Lyu, Jianzhu Ma, Xueqian Wang, and Wenxi Zhu. SceneActBench:

\[493\] Yani Zhang, Xinyu Wang, Hanwei Wu, Jindu Wang, Siyuan Luo, Jason Pho, Zonglin Di, Yiyou Sun, and Yi Zhu. 3DSceneBench: Can Coding Agents Build Functional and Versatile 3D Worlds? *Preprint*, 2026. URL `https://github.com/PranaLabs/3DSceneBench`.

\[494\] Bizhe Bai, Jiliang Jian, Yuqing Yan, Tao Chen, and Ying Wen. 3D GameDev Arena: Benchmarking 2026. URL `https://arxiv.org/abs/2611.24073`.

Coding Agents That Plan, Build, and Playtest Extreme Long-Horizon Browser Games. *arXiv:2611.24073*,

\[495\] Yifan Yang, Bohan Zeng, Kaixin Zhu, Tianqi Xiao, Yuanyi Yan, Jinhang Liu, Dongge Yu, Zhou Liu, Chengyu Shen, Zeli Su, et al. 3AGameFactory-GameBench: A Benchmark for Evaluating LLMs’

Real-World Game Development Capabilities. *arXiv:2612.01413*, 2026. URL `https://arxiv.org/abs/`

2612.01413.

\[496\] Xinjie Lin, Qingle Liu, Wenyi Li, John Lam, Xiaoqiu Wang, Deyao Hong, Mingju Gao, Zheng Jiang, Yizhe Chi, Youjie Zheng, Calvin Xiao, Kaisen Yang, and Huan ang Gao. Frontier3DBench: Benchmarking Coding Agents for 3D Creation across Objects, Scenes, and Interactive Open Worlds. *arXiv:2611.09017*, 2026. URL `https://arxiv.org/abs/2611.09017`.

\[497\] Yansong Ning, Jingwen Ye, Zhongkai Wu, Yang Sun, Yiqin Zhu, Xingyi Li, Weidong Zhang, and Hao Liu. VibeWorlding: Can Multimodal Agents Construct 3D Open Worlds End-to-End? *arXiv:2608.15265*, 2026. URL `https://arxiv.org/abs/2608.15265`.

\[498\] Jiaju Ma and Maneesh Agrawala. MoVer: Motion Verification for Motion Graphics Animations. *ACM* *Transactions on Graphics*, 44(4), 2025.

\[499\] Nabin Oli. ManiBench: A Benchmark for Testing Visual-Logic Drift and Syntactic Hallucinations in Manim Code Generation. *arXiv:2603.13251*, 2026. URL `https://arxiv.org/abs/2603.13251`.

\[500\] Yolo Y. Tang, Daiki Shimada, Jiayue Meng, Jing Bi, Pinxin Liu, Yicheng Wang, Yunzhong Xiao, Zhangyun Tan, Zeliang Zhang, Chao Huang, et al. BVB: Benchmarking Agentic Video Understanding via Programmatic Reconstruction in Blender. *arXiv:2609.15478*, 2026. URL `https://arxiv.org/abs/` 2609.15478.

\[501\] Ruihong Shen, Žiga Kovačič, Peter Kulits, Xingrui Wang, Zizhang Li, Joshua B. Tenenbaum, Alan Yuille, Jieneng Chen, and Jiajun Wu. 4DCodeBench: Benchmarking Agents on Inverse Graphics of Dynamic Scenes. *arXiv:2610.03715*, 2026. URL `https://arxiv.org/abs/2610.03715`.

\[502\] Jinzhou Tang, Zijun Zhang, Jing Yang, Yuchen Yan, Kun Zhou, Lingjun Mao, Ruobing Han, Jinglin Cao, Wenpeng Xu, Lukun He, et al. Video2World: Benchmarking Coding Agents for Interactive World Modeling from Embodied Videos. *arXiv:2610.04432*, 2026. URL `https://arxiv.org/abs/2610.04432`.

\[503\] Chenxing Jiang, Zihao Yang, Zhaohai Li, Xinyu Fang, Shifeng Liu, Songtao Jiang, Shuming Liu, Xin Zhou, Zongchuang Zhao, Zichao Nie, et al. PrevisWorld: Benchmarking Agentic Video Creation through Multi-Level 3D Previsualization. *arXiv:2612.02018*, 2026. URL `https://arxiv.org/abs/2612.02018`.

\[504\] Ming Lin, Li Yin, Zehuan Huang, Yuzhen Wang, Yang-Tian Sun, Haoran Feng, Jianyi Zhang, Zhenghao Song, Hongxing Fan, Yan-Pei Cao, and Lu Sheng. MemoRenderer: Code-Driven Generative World Rendering with Geometry-Aligned Memory. *arXiv:2611.37359*, 2026. URL `https://arxiv.org/abs/` 2611.37359.

\[505\] Weijuan Cao, Trevor Robinson, Yang Hua, Flavien Boussuge, Andrew R. Colligan, and Wanbin Pan. Graph Representation of 3D CAD Models for Machining Feature Recognition With Deep Learning. *Proceedings of the ASME IDETC/CIE*, 2020. URL `https://doi.org/10.1115/DETC2020-22355`.

\[506\] Prashant Govindarajan, Davide Baldelli, Jay Pathak, Quentin Fournier, and Sarath Chandar. CADmium: *Learning Research (TMLR)*, 2026. URL `https://arxiv.org/abs/2507.09792`.

Fine-Tuning Code Language Models for Text-Driven Sequential CAD Design. *Transactions on Machine*

\[507\] Christian Greisinger and Steffen Eger. TikZilla: Scaling Text-to-TikZ with High-Quality Data and `https://arxiv.org/abs/2603.03072`.

Reinforcement Learning. In *International Conference on Learning Representations (ICLR)*, 2026. URL

\[508\] 3DCodeBench contributors. 3DCode data card. Project repository or data card, 2026. URL https:// `huggingface.co/datasets/YipengGao/3DCode`.

\[509\] Angel X. Chang, Thomas Funkhouser, Leonidas Guibas, Pat Hanrahan, Qixing Huang, Zimo Li, Silvio Savarese, Manolis Savva, Shuran Song, Hao Su, Jianxiong Xiao, Li Yi, and Fisher Yu. ShapeNet: An Information-Rich 3D Model Repository. *arXiv:1512.03012*, 2015. URL `https://arxiv.org/abs/1512.` 03012.

\[510\] Kaichun Mo, Shilin Zhu, Angel X. Chang, Li Yi, Subarna Tripathi, Leonidas J. Guibas, and Hao Su.

PartNet: A Large-scale Benchmark for Fine-grained and Hierarchical Part-level 3D Object Understanding.

*arXiv:1812.02713*, 2018. URL `https://arxiv.org/abs/1812.02713`.

\[511\] Matt Deitke, Dustin Schwenk, Jordi Salvador, Luca Weihs, Oscar Michel, Eli VanderBilt, Ludwig Schmidt, Kiana Ehsani, Aniruddha Kembhavi, and Ali Farhadi. Objaverse: A Universe of Annotated 3D Objects. In *Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition* *(CVPR)*, 2023. URL `https://arxiv.org/abs/2212.08051`.

\[512\] Giuseppe Vecchio and Valentin Deschaintre. MatSynth: A Modern PBR Materials Dataset. In *Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)*, 2024. URL `https://arxiv.org/abs/2401.06056`.

\[513\] BlenderLLM contributors. BlendNet data card. Project repository or data card, 2024. URL https:// `huggingface.co/datasets/FreedomIntelligence/BlendNet`.

\[514\] BlenderLore contributors. BlenderLore: Dataset Card and Agentic Reconstruction Pipeline. Hugging Face dataset card and GitHub repository, 2026. URL `https://huggingface.co/` `datasets/FreedomIntelligence/BlenderLore`. Agentic reconstruction pipeline: `https://github.` `com/FreedomIntelligence/BlenderLore`.

\[515\] MeshCoder contributors. MeshCoder object-to-code training data release. Project repository or data card, 2025. URL `https://github.com/InternRobotics/MeshCoder`.

\[516\] Yanan Wang, Renxi Wang, Yongxin Wang, Xuezhi Liang, Fajri Koto, Timothy Baldwin, Xiaodan Liang, and Haonan Li. Training and Benchmarking Code Generation for Physics-Inspired Animations. *arXiv:2602.10840*, 2026. URL `https://arxiv.org/abs/2602.10840`.

\[517\] Zhao Jin, Zhengping Che, Tao Li, Zhen Zhao, Kun Wu, Yuheng Zhang, Yinuo Zhao, Zehui Liu, Qiang Zhang, Xiaozhu Ju, et al. ArtVIP: Articulated Digital Assets of Visual Realism, Modular Interaction, and Physical Fidelity for Robot Learning. In *International Conference on Learning Representations* *(ICLR)*, 2026. URL `https://arxiv.org/abs/2506.04941`.

\[518\] Ziang Cao, Zhaoxi Chen, Liang Pan, and Ziwei Liu. PhysX-3D: Physical-Grounded 3D Asset Generation. In *Advances in Neural Information Processing Systems (NeurIPS)*, 2025. URL `https://arxiv.org/` `abs/2507.12465`.

\[519\] Xinyu Lian, Zichao Yu, Ruiming Liang, Yitong Wang, Li Ray Luo, Kaixu Chen, Yuanzhen Zhou, Qihong Tang, Xudong Xu, Zhaoyang Lyu, Bo Dai, and Jiangmiao Pang. Infinite Mobility: Scalable High-Fidelity Synthesis of Articulated Objects via Procedural Generation. *arXiv:2503.13424*, 2025. URL `https://arxiv.org/abs/2503.13424`.

\[520\] Matt Zhou, Ruining Li, Xiaoyang Lyu, Zhaomou Song, Zhening Huang, Chuanxia Zheng, Christian Rupprecht, Andrea Vedaldi, and Shangzhe Wu. Articraft: An Agentic System for Scalable Articulated 3D Asset Generation. *arXiv:2605.15187*, 2026. URL `https://arxiv.org/abs/2605.15187`.

\[521\] Yuanbo Lyu, Changjian Pan, Saining Zhang, Yi Yang, Peishuo Li, Zhiheng Li, Jialu Liu, Junhao Chen, Jiawei Weng, Yupeng Gao, et al. RFW-A: Agentic Procedural Generation of 400K Articulated Assets over 500 Categories. *arXiv:2610.40333*, 2026. URL `https://arxiv.org/abs/2610.40333`.

\[522\] Huan Fu, Bowen Cai, Lin Gao, Lingxiao Zhang, Jiaming Wang, Cao Li, Qixun Zeng, Chengyue Sun, Rongfei Jia, Binqiang Zhao, and Hao Zhang. 3D-FRONT: 3D Furnished Rooms with layOuts and semaNTics. In *Proceedings of the IEEE/CVF International Conference on Computer Vision (ICCV)*, pages 10933–10942, 2021. URL `https://openaccess.thecvf.com/content/ICCV2021/papers/Fu_` 3D-FRONT\_3D\_Furnished\_Rooms\_With\_layOuts\_and\_semaNTics\_ICCV\_2021\_paper.pdf.

\[523\] Zhengqin Li, Ting-Wei Yu, Shen Sang, Sarah Wang, Meng Song, Yuhan Liu, Yu-Ying Yeh, Rui Zhu, Nitesh Gundavarapu, Jia Shi, Sai Bi, Zexiang Xu, Hong-Xing Yu, Kalyan Sunkavalli, Miloš Hašan, Ravi Ramamoorthi, and Manmohan Chandraker. OpenRooms: An End-to-End Open Framework for Photorealistic Indoor Scene Datasets. *arXiv:2007.12868*, 2020. URL `https://arxiv.org/abs/2007.` 12868.

\[524\] Soroush Nasiriany, Abhiram Maddukuri, Lance Zhang, Adeet Parikh, Aaron Lo, Abhishek Joshi, Ajay Mandlekar, and Yuke Zhu. RoboCasa: Large-Scale Simulation of Everyday Tasks for Generalist Robots. In *Robotics: Science and Systems (RSS)*, 2024. URL `https://arxiv.org/abs/2406.02523`.

\[525\] Zhengyang Liang and Lizi Liao. ManimCode: Learning Visual Self-Correction for Educational Animation. *arXiv:2611.08294*, 2026. URL `https://arxiv.org/abs/2611.08294`.

\[526\] Hou In Ivan Tam, Hou In Derek Pun, Austin T. Wang, Angel X. Chang, and Manolis Savva. SceneEval: Evaluating Semantic Coherence in Text-Conditioned 3D Indoor Scene Synthesis. In *Proceedings of the* *IEEE/CVF Winter Conference on Applications of Computer Vision (WACV)*, pages 7355–7365, 2026. URL `https://arxiv.org/abs/2503.14756`.

\[527\] Yuening Cai, Junwei Zhou, Youran Qu, and Yu-Wing Tai. IDEAL-Bench: Indoor Dataset and Evaluation suite for Analyzing 3D Layout reasoning. *arXiv:2607.03614*, 2026. URL `https://arxiv.org/abs/` 2607.03614.

\[529\] Wenxu Zhou, Kaixuan Nie, Hang Du, Dong Yin, Wei Huang, Siqiang Guo, Xiaobo Zhang, and Pengbo Hu. IL3D: A Large-Scale Indoor Layout Dataset for LLM-Driven 3D Scene Generation. *arXiv:2510.12095*, 2025. URL `https://arxiv.org/abs/2510.12095`.

\[530\] Weipeng Zhong, Peizhou Cao, Yichen Jin, Li Luo, Wenzhe Cai, Jingli Lin, Hanqing Wang, Zhaoyang Lyu, Tai Wang, Bo Dai, Xudong Xu, and Jiangmiao Pang. InternScenes: A Large-scale Simulatable Indoor Scene Dataset with Realistic Layouts. In *Advances in Neural Information Processing Systems* *(NeurIPS), Datasets and Benchmarks Track*, 2025. URL `https://arxiv.org/abs/2509.10813`.

\[531\] Xiaoyu Chen, Lai Wei, Jin Wang, Xiangyu Zou, Ruochen Fan, Enze Luo, Mingzhe Yao, Jiahui Zhu, et al. SWE-Game: Can Coding Agents Build the Games We Want? *arXiv preprint arXiv:2609.33678*, 2026. URL `https://arxiv.org/abs/2609.33678`.

\[532\] Yijun Zhou, Minghao Shao, Ke Zhang, Renkai Yuan, Hongbo Yuan, Bin Hu, Bozhao Qian, Hongxia Shen, et al. UnityBench-Mini3D: Evaluating LLM Agents for 3D Game Development in Unity. *arXiv* *preprint arXiv:2610.35980*, 2026. URL `https://arxiv.org/abs/2610.35980`.

\[533\] Brian La, Sungbin Jo, Sejoon Chang, Ben Kim, Junyoung Bae, Aamish Ahmad Beg, Sei Chang, and Gonzalo Gonzalez-Pumariega. GameEngineBench: Full-Session Verification of Coding Agents in a Networked Game Engine. *arXiv:2607.03525*, 2026. URL `https://arxiv.org/abs/2607.03525`.

\[534\] Zhenghan Chen, Zekai Shao, Xin Lin, Leting Cheng, and Siming Chen. Code2Video-Compass: A Comprehensive Benchmark for General-Purpose Code-Based Video Generation across T2V, I2V, and V2V. *arXiv:2610.28416*, 2026. URL `https://arxiv.org/abs/2610.28416`.

\[535\] Chaofan Luo, Zihao Yang, Wangbo Yu, Wenbo Hu, Xiao-Lei Li, Yiran Wang, Zhihang Zhong, Shaofeng Zhang, Ying Shan, and Yanyong Zhang. WorldRender: A Multi-Modal and Multi-Fidelity Dataset for Proxy-Conditioned World Modeling. *arXiv:2612.11702*, 2026. URL `https://arxiv.org/abs/2612.` 11702.

\[536\] Xi Cheng, Chenxi Zhai, Jie Xu, Hang Cheng, Mingyu Fan, Pingfa Feng, and Long Zeng. A Design- Intent-Preserving Agent Harness for Parametric CAD Modeling. *arXiv:2609.22688*, 2026. URL `https://arxiv.org/abs/2609.22688`.

\[537\] Yunhan Xu, Qifeng Wu, Xunjin Li, Yuanwei Bin, Qingsong Yao, Jianghang Gu, Guan Wang, Weihao Lv, Huiyu Yang, Wenfa Luo, Jiao Xiang, Yuntian Chen, and Shiyi Chen. ArtisanCAD: An Industrial- Level CAD Agent with Expert-Grounded Knowledge Distillation. *arXiv:2607.05750*, 2026. URL `https://arxiv.org/abs/2607.05750`.

\[538\] Anushrut Jignasu, Kelly O. Marshall, Baskar Ganapathysubramanian, Aditya Balu, Chinmay Hegde, and Adarsh Krishnamurthy. Towards Foundational AI Models for Additive Manufacturing: Language

Models for G-Code Debugging, Manipulation, and Comprehension. *arXiv preprint arXiv:2309.02465*,

2023. URL `https://arxiv.org/abs/2309.02465`.

\[539\] Geon Yeong Park, Gayoung Lee, Jungho Lee, Minhyeok Heo, Minkyung Kwon, Hyunwook Choi, Junho Kim, Jong Chul Ye, Sujung Kim, and Jin-Hwa Kim. Seoul World Model 2: Agentic Simulation of a Real City from Ground to Sky. *arXiv:2612.05086*, 2026. URL `https://arxiv.org/abs/2612.05086`.

\[541\] Disney Research and Google DeepMind and NVIDIA. Newton: An Open-Source, GPU-Accelerated, Extensible Physics Engine for Robotics. Linux Foundation Open Source Project, 2025. URL https:// `developer.nvidia.com/newton-physics`.

\[542\] Xukun Qin, Pingrui Zhang, Haotian Wang, Xianqiang Gao, Zhongrui You, Junli Liu, Delin Qu, Jiacheng Bao, Haoran Yang, Dong Wang, Zhigang Wang, and Bin Zhao. SpatialRT: Over 200x Acceleration for Photorealistic Embodied Simulation. *arXiv:2612.14607*, 2026. URL `https://arxiv.org/abs/2612.` 14607.

\[543\] Nicholas Pfaff, Evelyn Fu, Jeremy Binagia, Phillip Isola, and Russ Tedrake. Scalable Real2Sim: Physics- Aware Asset Generation via Robotic Pick-and-Place Setups. In *IEEE/RSJ International Conference on* *Intelligent Robots and Systems (IROS)*, pages 6296–6303, 2025.

\[544\] Nicholas Pfaff, Thomas Cohn, Sergey Zakharov, Rick Cory, and Russ Tedrake. SceneSmith: Agentic Generation of Simulation-Ready Indoor Scenes. *arXiv preprint arXiv:2602.09153*, 2026. ICML 2026 Spotlight.

\[545\] Chenghao Yin, Da Huang, Di Yang, Jichao Wang, Nanshu Zhao, Chen Xu, Wenjun Sun, Linjie Hou, Zhijun Li, Junhui Wu, Zhaobo Liu, Zhen Xiao, Sheng Zhang, Lei Bao, Rui Feng, Zhenquan Pang, Jiayu Li, Qian Wang, and Maoqing Yao. Genie Sim 3.0: A High-Fidelity Comprehensive Simulation Platform for Humanoid Robot. *arXiv preprint arXiv:2601.02078*, 2026.

\[546\] Nadun Ranawaka, Josiah Wong, Wei-Lin Pai, Wei-Teng Chu, Tianyuan Dai, Masoud Moghani, Hang Yin, Yunfan Jiang, Wesley Durbano, Brandon Huynh, Yu Fang, Danfei Xu, Ruohan Zhang, Li Fei-Fei, Linxi Fan, Bowen Wen, Ajay Mandlekar, and Yuke Zhu. SimFoundry: Modular and Automated Scene Generation for Policy Learning and Evaluation. *arXiv preprint arXiv:2606.28276*, 2026.

\[547\] Rundong Luo, Yunong Liu, Di Cao, Matthew Tancik, Shyamal Buch, Colton Stearns, and Wenqi Xian. *preprint arXiv:2610.28585*, 2026.

SceneRig: An Agentic System for Simulation-Ready 3D Scene Reconstruction from Single Images. *arXiv*

\[548\] Yifan Luo, Xin Wu, Xiancong Ren, Chenhui Deng, Huimin Ma, Jianxin Sun, Yifan Sun, Qinfan Zhang, Han Dong, Jin Xu, Zhiheng Liu, Chen Sun, Yong Dai, Bing Su, and Xiaozhu Ju. RoboExpand: A Real2Sim2Real Data Engine with Agentic Reconstruction and Multi-View Video Generation. *arXiv* *preprint arXiv:2611.36418*, 2026.

\[549\] Jinzhong Gu, Jiakai Chen, Xinyi Cao, Yan Shen, Hangke Sui, Shutian Zheng, Xiang Xiao, Haoran Lu, Fan Xu, Lu Shi, Daochen Shi, Ruihua Zhang, Wei Zhan, Masayoshi Tomizuka, and Ruihai Wu. Real2Worlds2Real: Scaling Self-Improving Agentic Real2Sim2Real for Robot Manipulation. *arXiv* *preprint arXiv:2611.31098*, 2026.

\[550\] Yecheng Jason Ma, William Liang, Guanzhi Wang, De-An Huang, Osbert Bastani, Dinesh Jayaraman, Yuke Zhu, Linxi Fan, and Anima Anandkumar. Eureka: Human-Level Reward Design via Coding `https://arxiv.org/abs/2310.12931`.

Large Language Models. In *International Conference on Learning Representations (ICLR)*, 2024. URL

\[551\] Pu Hua, Minghuan Liu, Annabella Macaluso, Yunfeng Lin, Weinan Zhang, Huazhe Xu, and Lirui Wang. GenSim2: Scaling Robot Data Generation with Multi-Modal and Reasoning LLMs. In *Conference on* *Robot Learning (CoRL)*, 2024. URL `https://arxiv.org/abs/2410.03645`.

\[552\] Tianxing Chen, Zanxin Chen, Baijun Chen, Zijian Cai, Yibin Liu, Zixuan Li, Qiwei Liang, Xianliang Lin, Yiheng Ge, Zhenyu Gu, et al. RoboTwin 2.0: A Scalable Data Generator and Benchmark with Strong Domain Randomization for Robust Bimanual Robotic Manipulation. *arXiv preprint arXiv:2506.18088*, 2025. ICML 2026.

\[553\] Shengliang Deng, Mi Yan, Songlin Wei, Haixin Ma, Yuxin Yang, Jiayi Chen, Zhiqi Zhang, Taoyu Yang, Xuheng Zhang, Wenhao Zhang, Heming Cui, Zhizheng Zhang, and He Wang. GraspVLA: a Grasping Foundation Model Pre-trained on Billion-scale Synthetic Action Data. *arXiv preprint arXiv:2505.03233*, 2025. CoRL 2025.

\[554\] Harold Haodong Chen, Rui Peng, Lingteng Qiu, Kejie Qiu, Chao Xu, and Zilong Dong. PhysOPSD: Code as Privilege for Physically Plausible Video Generation. *arXiv preprint arXiv:2611.12411*, 2026.

\[555\] Chaoyang Wang, Sicheng Gao, Junan Hu, Kunyang Li, Dongyang Chen, Yiyang Zhou, Huaxiu Yao, Yong Jae Lee, Radu Timofte, and Yuzhang Shang. Video-Coder: Reinforcing Agentic Coding for Video Generation. *arXiv preprint arXiv:2611.09894*, 2026.

\[556\] Hassan Abu Alhaija, Jose Alvarez, Maciej Bala, Tiffany Cai, Tianshi Cao, Liz Cha, Joshua Chen, Mike Chen, Francesco Ferroni, Sanja Fidler, et al. Cosmos-Transfer1: Conditional World Generation with Adaptive Multimodal Control. *arXiv preprint arXiv:2503.14492*, 2025.

\[557\] Arslan Ali, Junjie Bai, Maciej Bala, Yogesh Balaji, Aaron Blakeman, Tiffany Cai, Jiaxin Cao, Tianshi Cao, Elizabeth Cha, Yu-Wei Chabbert, et al. World Simulation with Video Foundation Models for Physical AI. *arXiv preprint arXiv:2511.00062*, 2025.

\[558\] Ruixiang Wang, Xinyue Yao, Xuanning Zhou, Yueci Deng, Yongyi Su, and Kui Jia. DemoFoundry: Toward Scalable Photorealistic Robot Data with Coding Agents and Generative Rendering. *arXiv* *preprint arXiv:2611.34671*, 2026.

\[559\] Aoxiang Gu, Wenlong Dong, Chao Tang, Dehao Huang, Guangcheng Chen, Zhitian Chen, Yanci Wen, Bolin Zou, and Hong Zhang. Proxy2Policy: From a Single Image to Robot Policies via a Proxy Scene. *arXiv preprint arXiv:2612.00289*, 2026.

\[560\] GigaWorld Team, Angen Ye, Boyuan Wang, Chaojun Ni, Guan Huang, Guosheng Zhao, Haoyun Li, Jiagang Zhu, Kerui Li, Mengyuan Xu, et al. GigaWorld-0: World Models as Data Engine to Empower Embodied AI. *arXiv preprint arXiv:2511.19861*, 2025.

\[561\] Zhenxin Zhu, Zhijian Huang, Cheng Chi, Yuru Wang, Jianhua Wu, Jiayi Guan, Yonggang Li, Mingfei Tu, JiaKui Hu, Tao Xu, Xianqi Wang, Hao Li, Yuechuan Pu, Qizeng Jia, Ruiling Yang, Hongxiao Yu, *preprint arXiv:2611.01677*, 2026.

Xuhan Sheng, Jian Mao, Ruiqiang Zhang, Yu Zhu, Guang Chen, Hangjun Ye, and Bing Wang. Xiaomi

Auto World Model 2.0: Causal World Models for Real-World Driving and Embodied Intelligence. *arXiv*

\[562\] Boxiang Qiu, Liliang Chen, Yue Liao, Nan Wang, Lintao Wang, Jiayi Luo, Wenzhi Zhao, Shengcong Chen, Di Chen, Ye Li, et al. GE-Sim 2.0: A Roadmap Towards Comprehensive Closed-loop Video World Simulators for Robotic Manipulation. *arXiv preprint arXiv:2605.27491*, 2026.

\[563\] Jiazhi Yang, Kunyang Lin, Jinwei Li, Wencong Zhang, Tianwei Lin, Longyan Wu, Zhizhong Su, Hao Policy with Compositional World Model. *arXiv preprint arXiv:2602.11075*, 2026. RSS 2026.

Zhao, Ya-Qin Zhang, Li Chen, Ping Luo, Xiangyu Yue, and Hongyang Li. RISE: Self-Improving Robot

\[564\] Shenyuan Gao, William Liang, Kaiyuan Zheng, Ayaan Malik, Seonghyeon Ye, Sihyun Yu, Wei-Cheng from Large-Scale Human Videos. *arXiv preprint arXiv:2602.06949*, 2026. ICML 2026.

Tseng, Yuzhu Dong, Kaichun Mo, Chen-Hsuan Lin, et al. DreamDojo: A Generalist Robot World Model

\[565\] Javier Gamazo Tejero, Lukas Zbinden, Keyur Sheth, Raghavendra K M, Nadim Daher, Diego Granero Maraña, Filip Binkiewicz, Patrick Thornycroft, Mahdi Azizian, and Sean D. Huver. NVIDIA Cosmos-H-Dreams: Real-Time Generative Physics Simulation for Surgical Robotics. *arXiv preprint* *arXiv:2608.24199*, 2026.

\[566\] 1X Technologies. 1X World Model: Enabling Humanoid Robots to Learn and Evaluate in Imagined

Futures. 1X Research Technical Blog, 2026. URL `https://www.1x.tech/discover/1x-world-model`.

\[567\] Yue Liao, Pengfei Zhou, Siyuan Huang, Donglin Yang, Shengcong Chen, Yuxin Jiang, Yue Hu, Jingbin Cai, Si Liu, Jianlan Luo, Liliang Chen, Shuicheng Yan, Maoqing Yao, and Guanghui Ren. Genie Envisioner: A Unified World Foundation Platform for Robotic Manipulation. *arXiv preprint* *arXiv:2508.05635*, 2025.

\[568\] Xuemeng Yang, Licheng Wen, Tiantian Wei, Yukai Ma, Jianbiao Mei, Xin Li, Wenjie Lei, Daocheng Fu, Pinlong Cai, Min Dou, Liang He, Yong Liu, Botian Shi, and Yu Qiao. DriveArena: A Closed-loop Generative Simulation Platform for Autonomous Driving. In *Proceedings of the IEEE/CVF International* *Conference on Computer Vision (ICCV)*, pages 26933–26943, 2025.

\[569\] Guosheng Zhao, Xiaofeng Wang, Zheng Zhu, Xinze Chen, Guan Huang, Xiaoyi Bao, and Xingang Wang. DriveDreamer-2: LLM-Enhanced World Models for Diverse Driving Video Generation. In *Proceedings* *of the AAAI Conference on Artificial Intelligence*, volume 39, pages 10412–10420, 2025.

\[570\] Ze Yang, Yun Chen, Jingkang Wang, Sivabalan Manivasagam, Wei-Chiu Ma, Anqi Joyce Yang, and Raquel Urtasun. UniSim: A Neural Closed-Loop Sensor Simulator. In *Proceedings of the IEEE/CVF* *Conference on Computer Vision and Pattern Recognition (CVPR)*, pages 1389–1399, 2023.

\[571\] Yunzhi Yan, Haotong Lin, Chenxu Zhou, Weijie Wang, Haiyang Sun, Kun Zhan, Xianpeng Lang, Xiaowei Zhou, and Sida Peng. Street Gaussians: Modeling Dynamic Urban Scenes with Gaussian Splatting. In *European Conference on Computer Vision (ECCV)*, pages 156–173, 2024.

\[572\] Hongyu Zhou, Longzhong Lin, Jiabao Wang, Yichong Lu, Dongfeng Bai, Bingbing Liu, Yue Wang, Andreas Geiger, and Yiyi Liao. HUGSIM: A Real-Time, Photo-Realistic and Closed-Loop Simulator for Autonomous Driving. *arXiv preprint arXiv:2412.01718*, 2024.

\[573\] Ruiyuan Gao, Kai Chen, Enze Xie, Lanqing Hong, Zhenguo Li, Dit-Yan Yeung, and Qiang Xu. Magic- Drive: Street View Generation with Diverse 3D Geometry Control. *arXiv preprint arXiv:2310.02601*, 2023. ICLR 2024.

\[574\] Xuanchi Ren, Yifan Lu, Tianshi Cao, Ruiyuan Gao, Shengyu Huang, Amirmojtaba Sabour, Tianchang Shen, Tobias Pfaff, Jay Zhangjie Wu, Runjian Chen, Seung Wook Kim, Jun Gao, Laura Leal-Taixe, Mike Chen, Sanja Fidler, and Huan Ling. Cosmos-Drive-Dreams: Scalable Synthetic Driving Data Generation with World Foundation Models. *arXiv preprint arXiv:2506.09042*, 2025.

\[575\] Guosheng Zhao, Chaojun Ni, Xiaofeng Wang, Zheng Zhu, Xueyang Zhang, Yida Wang, Guan Huang, Xinze Chen, Boyuan Wang, Youyi Zhang, Wenjun Mei, and Xingang Wang. DriveDreamer4D: World Models Are Effective Data Machines for 4D Driving Scene Representation. In *Proceedings of the* *IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)*, pages 12015–12026, 2025.

\[576\] Chaojun Ni, Guosheng Zhao, Xiaofeng Wang, Zheng Zhu, Wenkang Qin, Xinze Chen, Guanghong Jia, Guan Huang, and Wenjun Mei. ReconDreamer-RL: Enhancing Reinforcement Learning via Diffusionbased Scene Reconstruction. *arXiv preprint arXiv:2508.08170*, 2025.

\[577\] Lloyd Russell, Anthony Hu, Lorenzo Bertoni, George Fedoseev, Jamie Shotton, Elahe Arani, and Gianluca Corrado. GAIA-2: A Controllable Multi-View Generative World Model for Autonomous Driving. *arXiv preprint arXiv:2503.20523*, 2025.

\[578\] Wayve Research. GAIA-4: Multimodal World Models Powering Closed-Loop Simulation for Safe and Scalable Autonomy. Wayve Technical Blog, 2026. URL `https://wayve.ai/thinking/gaia-4/`.

\[579\] Aarti Basant, Amlan Kar, Despoina Paschalidou, Fangyin Wei, Francesco Ferroni, Guillermo Garcia Cobo, Haithem Turki, Huan Ling, Jaewoo Seo, James Lucas, et al. NVIDIA OmniDreams: Real- Time Generative World Model for Closed-Loop Autonomous Vehicle Simulation. *arXiv preprint* *arXiv:2606.03159*, 2026.

\[580\] Chiyu Max Jiang, Xander Masotto, and Bo Sun. The Waymo World Model: A New Frontier For Autonomous Driving Simulation. Waymo Technology Blog, 2026. URL `https://waymo.com/blog/`

`2026/02/the-waymo-world-model-a-new-frontier-for-autonomous-driving-simulation`.

\[581\] Chao Ban, Yangyang Chang, Kai Cheng, Yu Guo, Baicheng Li, Jixuan Li, Nengjia Li, Shuyuan Li, Shurui Liu, Ruilin Lu, et al. Apollo World: Building Driveable Worlds at Scale. *arXiv preprint* *arXiv:2611.36445*, 2026.

\[582\] Lijun Zhou, Hongcheng Luo, Zhenxin Zhu, Cheng Chi, Mingfei Tu, Kaixin Xiong, Lei Gong, Zhanqian Wu, Zehan Zhang, Fangzhen Li, et al. Xiaomi Auto World Model: A Joint World Model Integrating Reconstruction and Generation for Autonomous Driving. *arXiv preprint arXiv:2605.18137*, 2026.

\[583\] Tianze Xia, Yongkang Li, Lijun Zhou, Jingfeng Yao, Kaixin Xiong, Haiyang Sun, Bing Wang, Kun Ma, Guang Chen, Hangjun Ye, Wenyu Liu, and Xinggang Wang. DriveLaW: Unifying Planning and Video Generation in a Latent Driving World. In *Proceedings of the IEEE/CVF Conference on Computer* *Vision and Pattern Recognition (CVPR)*, pages 39701–39712, 2026.

\[584\] Chaoda Zheng, Sean Li, Jinhao Deng, Zhennan Wang, Shijia Chen, Liqiang Xiao, Ziheng Chi, Hongbin Lin, Kangjie Chen, Boyang Wang, Yu Zhang, and Xianming Liu. X-World: Controllable Ego-Centric Multi-Camera World Models for Scalable End-to-End Driving. *arXiv preprint arXiv:2603.19979*, 2026.

\[585\] GWM Team, Boyang Wang, Boyi Sun, Chaoda Zheng, et al. X-World 1.6: Building Controllable Virtual Cities with World Models. *arXiv preprint arXiv:2611.00596*, 2026. URL `https://arxiv.org/abs/` 2611.00596.

\[586\] Tianyu Li, Li Chen, Caojun Wang, Haochen Liu, Kashyap Chitta, Zhenjie Yang, Yuhang Lu, Naisheng Ye, Yihang Qiu, Yufei Wang, Luoxi Zou, Jiaxin Peng, Jin Pan, Zhaoyu Su, Andrei Bursuc, Shengbo Eben Li, Andreas Geiger, Peng Su, and Hongyang Li. World Engine: Towards the Era of Post-Training for Autonomous Driving. *arXiv preprint arXiv:2606.19836*, 2026.

\[587\] Boni Hu, Xiong Wei, Haoming Huang, et al. ZYT-World: A Real-Time Controllable World Model for Closed-Loop Autonomous-Driving Simulation. *arXiv preprint arXiv:2609.21712*, 2026. URL `https://arxiv.org/abs/2609.21712`.

\[588\] NIO Autonomous Driving Development. NIO WorldModel (NWM) 3.0: Scaling Physical Intelligence for Smart Driving. NIO IN 2026 Innovation and Technology Day, 2026. URL `https://www.nio.com/` `news/20261125001`.

\[589\] Pony.ai. PonyWorld 2.0: A Self-Improving Physical AI Engine for Autonomous Driving. Pony AI Technical Release, 2026. URL `https://blog.pony.ai/pony-ai-launches-ponyworld-2-0-a-self-` improving-physical-ai-engine-for-autonomous-driving/.

\[590\] Team Wan, Ang Wang, Baole Ai, Bin Wen, Chaojie Mao, Chen-Wei Xie, Di Chen, Feiwu Yu, Haiming Chen, Kai Zhu, Kang Zhao, Keyu Yan, Lianghua Huang, Mengyang Feng, Ningyi Zhang, Pandeng Li, Pingyu Wu, Ruihang Chu, Ruili Feng, Shiwei Zhang, Siyang Sun, Tao Fang, Tianxing Wang, Tianyi Shen, Wenyuan Yu, Xianzhong Shi, Xiaoming Huang, Xin Xu, Yan Kou, Yangyu Lv, Yifei Li, Yijing Liu, Yiming Wang, Yingya Zhang, Yitong Huang, Yong Li, You Wu, Yu Liu, Yulin Pan, Yun Zheng, Yuntao Hong, Yupeng Shi, Yutong Feng, Zeyinzi Jiang, Zhen Han, Zhi-Fan Wu, and Ziyu Liu. Wan: Open and advanced large-scale video generative models. *arXiv preprint arXiv:2503.20314*, 2025.

Zhao, Jianxiao Yang, Jianyuan Zeng, Jiayu Wang, Jingfeng Zhang, Jingren Zhou, Jinkai Wang, Jixuan

Gui, Tingyu Weng, Tong Shen, Wei Lin, Wei Wang, Wei Wang, Wenmeng Zhou, Wente Wang, Wenting

\[591\] JiaKui Hu, Jialun Liu, Liying Yang, Xinliang Zhang, Kaiwen Li, Shuang Zeng, Yuanwei Li, Haibin Huang, Chi Zhang, and Yanye Lu. Geometry-as-context: Modulating explicit 3D in scene-consistent video generation to geometry context. In *Proceedings of the IEEE/CVF Conference on Computer* *Vision and Pattern Recognition (CVPR)*, pages 4258–4268, 2026. URL `https://openaccess.` `thecvf.com/content/CVPR2026/html/Hu_Geometry-as-context_Modulating_Explicit_3D_in_` Scene-consistent\_Video\_Generation\_to\_Geometry\_CVPR\_2026\_paper.html.

\[592\] JiaKui Hu, Tailai Chen, Yuqi Pan, Xuerui Qiu, Jialun Liu, Xiao Cao, Zhenxin Zhu, Guang Chen, Hangjun Ye, Bing Wang, and Yanye Lu. Learning to retrieve: Internalizing memory retrieval for video world models. *arXiv preprint arXiv:2610.11444*, 2026. URL `https://arxiv.org/abs/2610.11444`.

\[593\] JiaKui Hu, Shanshan Zhao, Qing-Guo Chen, Xuerui Qiu, Jialun Liu, Zhao Xu, Weihua Luo, Kaifu Zhang, and Yanye Lu. Omni-View: Unlocking how generation facilitates understanding in unified 3D model based on multiview images. In *International Conference on Learning Representations (ICLR)*, volume 2026, pages 133697–133724, 2026. URL `https://arxiv.org/abs/2511.07222`.

\[594\] Zhiyue Xu, Fandi Meng, Kaijie Xu, Clark Verbrugge, Simon Lucas, and Jian Zhao. AI Native Games: A Survey and Roadmap. *arXiv preprint arXiv:2607.00527*, 2026. URL `https://arxiv.org/abs/2607.` 00527.

\[595\] Xiangxin Zhou, Jiaqi Tang, Ke Ma, Wenhao Yang, Jiarui Yao, Boye Niu, Haiyang Guo, Yifei Zhao, et al. Game-Creation-Agents: Autonomous Game Production. *arXiv preprint arXiv:2610.16776*, 2026. URL `https://arxiv.org/abs/2610.16776`.

\[596\] Lei Yin, Wentao Cheng, Zhida Qin, Tianyu Huang, Yidong Li, and Gangyi Ding. AutoUE: Automated Generation of 3D Games in Unreal Engine via Multi-Agent Systems. *arXiv preprint arXiv:2603.07106*, 2026. URL `https://arxiv.org/abs/2603.07106`.

\[597\] Hui Shen, Zhihan Liu, Xingzhi Li, Sihan Xu, Yifei Zuo, Wenhao Chai, Jisen Li, Zhuoran Yin, et al. GameSWE: Evaluating Coding Agents in Live Game Runtimes. *arXiv preprint arXiv:2611.39516*, 2026. URL `https://arxiv.org/abs/2611.39516`.

\[598\] Pengfei Zhou, Hexin Wang, Zhengfeiyang Zhang, Yixing Ma, Zhenglin Wan, Kaipeng Zhang, Wangbo Zhao, and Yang You. Agentic Game Development as a Verifiable Trajectory Data Engine for Scaling World Models. *arXiv preprint arXiv:2608.25518*, 2026. URL `https://arxiv.org/abs/2608.25518`.

\[599\] Jeff Tan, Hang Dai, Zeqian Long, Yanzhe Lyu, R. Kenny Jones, Shangzhe Wu, Chen Geng, and Jiajun Wu. DyCraft: An Agentic System for Long-Horizon 4D Scene Generation. *arXiv preprint* *arXiv:2610.40754*, 2026.

\[600\] Anthropic. Introducing Claude Opus 5. Anthropic Technical Release, 2026. URL `https://www.` `anthropic.com/news/claude-opus-5`.

\[601\] Anthropic. Introducing Claude Opus 5.5. Anthropic Technical Release, 2026. URL `https://www.` `anthropic.com/claude-opus-5-5`.

\[602\] OpenAI. GPT-6 Astra: A New Generation of Intelligence. OpenAI Technical Release, 2026. URL

`https://openai.com/index/gpt-6-astra/`.

\[603\] Daniel Kahneman. *Thinking, fast and slow*. Farrar, Straus and Giroux, 2011.

\[604\] Vu Dinh Xuan, Hao Vo, David Murphy, and Hoang D Nguyen. AgentSGEN: Multi-agent LLM in the loop for semantic collaboration and GENeration of synthetic data. *arXiv preprint arXiv:2505.13466*, 2025.

\[607\] Yihang Luo, Zunnan Xu, Shangchen Zhou, Yushi Lan, Kang Liao, Zerui Gong, Xiao-Ming Wu, Qingyi Tao, Zhonghua Wu, Bixuan Jin, Fei Wang, Zhi Hou, Xiaogang Wang, Xingang Pan, and Chen Change Loy. Mundo: Towards customizable world models. *arXiv preprint arXiv:2611.37932*, 2026.

\[609\] Sayash Kapoor, Benedikt Stroebl, Zachary S. Siegel, Nitya Nadgir, and Arvind Narayanan. AI Agents That Matter. *arXiv preprint arXiv:2407.01502*, 2024. URL `https://arxiv.org/abs/2407.01502`.

\[610\] Jianfeng Xiang, Xiaoxue Chen, Sicheng Xu, Ruicheng Wang, Zelong Lv, Yu Deng, Hongyuan Zhu, Yue

Dong, Hao Zhao, Nicholas Jing Yuan, and Jiaolong Yang. Native and Compact Structured Latents

for 3D Generation. In *Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern*

*Recognition (CVPR)*, pages 14419–14429, 2026. URL `https://arxiv.org/abs/2512.14692`.

\[611\] Yangguang Li, Zi-Xin Zou, Zexiang Liu, Dehu Wang, Yuan Liang, Zhipeng Yu, Xingchao Liu, Yuan-Chen Guo, Ding Liang, Wanli Ouyang, and Yan-Pei Cao. TripoSG: High-Fidelity 3D Shape Synthesis Using Large-Scale Rectified Flow Models. *IEEE Transactions on Pattern Analysis and Machine Intelligence*, 48(12):15787–15805, 2026. URL `https://arxiv.org/abs/2502.06608`.

\[612\] Zibo Zhao, Zeqiang Lai, Qingxiang Lin, Yunfei Zhao, Haolin Liu, Shuhui Yang, Yifei Feng, Mingxin Yang, Sheng Zhang, Xianghui Yang, et al. Hunyuan3D 2.0: Scaling Diffusion Models for High Resolution Textured 3D Assets Generation. *arXiv preprint arXiv:2501.12202*, 2025. URL `https://arxiv.org/` `abs/2501.12202`.

\[613\] Yuchen Lin, Chenguo Lin, Panwang Pan, Honglei Yan, Yiqiang Feng, Yadong Mu, and Katerina Fragkiadaki. PartCrafter: Structured 3D Mesh Generation via Compositional Latent Diffusion Transformers. In *Advances in Neural Information Processing Systems (NeurIPS)*, volume 38, pages 35387–35415, 2025. URL `https://arxiv.org/abs/2506.05573`.

\[614\] Yunhan Yang, Yufan Zhou, Yuan-Chen Guo, Zi-Xin Zou, Yukun Huang, Ying-Tian Liu, Hao Xu, Ding Liang, Yan-Pei Cao, and Xihui Liu. OmniPart: Part-Aware 3D Generation with Semantic Decoupling and Structural Cohesion. In *Proceedings of the SIGGRAPH Asia 2025 Conference Papers*, pages 1–12, 2025. URL `https://arxiv.org/abs/2507.06165`.

\[615\] Xinhao Yan, Jiachen Xu, Yang Li, Changfeng Ma, Yunhan Yang, Chunshi Wang, Zibo Zhao, Zeqiang Lai, Yunfei Zhao, Zhuo Chen, and Chunchao Guo. X-Part: High Fidelity and Structure Coherent Shape Decomposition and Completion. In *Proceedings of the IEEE/CVF Conference on Computer Vision and* *Pattern Recognition (CVPR)*, pages 27062–27071, 2026. URL `https://arxiv.org/abs/2509.08643`.

\[616\] Shoubin Yu, Daeun Lee, Zun Wang, Han Lin, Yue Zhang, and Mohit Bansal. VideoCoS: When Do Executable World States Help Video Reasoning and Generation? *arXiv preprint arXiv:2611.35375*, 2026.

\[617\] Nanxiang Jiang, Yunuo Chen, Zeng Tao, Zizhang Li, Qi Guo, Jiajun Wu, Yin Yang, and Chenfanfu Jiang. Inverse Garment Design with Visual Agents. *arXiv:2610.15582*, 2026. URL `https://arxiv.` `org/abs/2610.15582`.

\[618\] Cheng Chen, Yi Tan, Tianrun Chen, Qi Guo, Xinyao Liao, Deyi Ji, Qi Zhu, Lanyun Zhu, Keyu Wen, Generation. *arXiv preprint arXiv:2611.38151*, 2026.

Zhenshan Tan, Guosheng Lin, and Fayao Liu. VideoRSI: Verifiable Self-Improvement for Code-to-Video

\[619\] Zheng-Hui Huang, Guixu Lin, Yu-Ju Tsai, Jian-Kai Zhu, Fengbo Lan, Yu-Lun Liu, Yung-Yu Chuang, Kaipeng Zhang, and Zhixiang Wang. PROWBench: Do Video Models Render What the Program Specifies? *arXiv preprint arXiv:2610.02205*, 2026.

\[620\] Omri Kaduri, Kate Feingold, Phillip Isola, and Tali Dekel. IR4RL: Reinforcement Learning from Intermediate Renders for Image-to-Code Generation. *arXiv preprint arXiv:2609.34587*, 2026.

## Footnotes

**3D World Modeling**

1Throughout this paper, *3D coding* denotes synthesizing, reconstructing, editing, or simulating visual, 3D structural, and interactive world programs, distinct from signal-processing compression coding of 3D point clouds or multi-view video.

*i* *i* *i*

*i* *i*

operators)

or activation shifts

steers APIs training-free

subspace; nascent in 3D

ú

docs, session state, and reusable procedures. **(e)** Multi-agent collaboration (§5.4) coordinates role-specialized,

*t*

6SVG,sGodot,

brick, Ô mechanism,

shader,

proxy-to-video. **Notes:**†Scores non-program outputs without host execution (∅).‡Repurposed PartNet-Mobility/GAPartNet splits \[478\]. In CADEngBench, 120 of the 150 assembly pairs are used for formal model comparison. The 71 tabulated suites cover broad task benchmarks with executable or structured spatial outputs, including rubric-decomposed open-world specifications (e.g., WorldBench’s five-test, 280-point rubric over one prompt); auxiliary understanding or GUI suites and focused counterfactual perturbation studies discussed in §6–§7 are analyzed outside this 71-suite table \[455, 460, 464, 468, 469, 479–482\], while CADWorld is retained as a CAD-kernel GUI comparator.

rig, - FEA, r IFC/BIM,

1 Human seed Kinematic targets; *∼*46-class starvation Parent 3D object PartNet-Mobility 2020 2,346 obj. / 46 cats. Ô GAPartNet 2023 8,489 parts 1 Human seed Actionable cross-category part poses Parent object (1,166) *∼*318K image–URDF pairs URDFormer 2024 3 Procedural Image-to-URDF for objects & scenes URDF template PhysXNet/-Mobility 2025 26K / 2,024 objects

1 Human seed Layout priors without placement logic House plan OpenRooms 2020 1,287 scenes

2 Relabel Lighting & material priors; static ScanNet scan ProcTHOR 2022 10K houses

**4D dynamics, generative rendering, and Code World Models (§6.6)** *Proxy–video pairs, execution traces, motion DSLs, and revision trajectories* \_ Meta CWM 2025 Python & Docker traces 4 Agent/trace Program-state modeling; general code Source repository K Camera & motion planning (*→*PrevisWorld) LAMP 2026 400K DSL + trajectories 3 Procedural Motion DSL template *∼*200 h proxy–video CodeWM / 2.0 2026

1 Human seed Open-vocabulary assets; no code Repository / artist 3DCodeVerse-2M 2026 2.03M caption–code rows

2 Relabel Six dialects (`GLSL`, CadQuery, OpenSCAD, bpy, `URDF`, JS) Unique script CAS-600K 2026 617K image–3D–code triplets

4 Agent/trace Multi-turn runtime & topology repair Seed text / image

both global and part-level measurements from the ground-truth mesh lowers Chamfer distance from 0.0150 to
