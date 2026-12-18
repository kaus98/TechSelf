---
title: "3AGameFactory-GameBench: A Benchmark for Evaluating LLMs' Real-World Game Development Capabilities"
source: "Hugging Face Daily & Monthly Papers"
source_id: "huggingface-papers"
category: "paper"
url: "https://arxiv.org/pdf/2612.01413"
author: ""
published: "2026"
fetched_at: "2026-12-17T10:10:12+00:00"
tags: []
---

# 3AGameFactory-GameBench: A Benchmark for Evaluating LLMs' Real-World Game Development Capabilities

_Original: https://arxiv.org/pdf/2612.01413_

Yifan Yang1\*, Bohan Zeng2\*†, Kaixin Zhu3\*, Tianqi Xiao4\*, Yuanyi Yan5\*, Jinhang Liu2\*, Dongge Yu2\*, Zhou Liu2\*, Chengyu Shen2\*, Zeli Su2\*, Mingkun Chang6\*, Daili Hua2\*, Zihao Wu2\*, Yifan Dai7\*, Yuran Wang2\*, Chengzhuo Tong2\*, Hao Liang2, Xiaochen Ma8, Ruichuan An2, Sheng Zhang2, Zhen Hao Wong2, Mingrui Chen9, Yang Shi2, Hongcheng Gao10, Heng Chang11, jinhaozhang12, Tianyi Bai12, Zeno Zeng12, Penghao Zhao2, Yuanbo Peng12, Key Zhang12, Qihui Zhao1‡, Wentao Zhang2‡

1Northeastern University 2Peking University 3Nanyang Technological University 4Northwest Polytechnical University 5Huazhong University of Science and Technology 6SUN YAT-SEN UNIVERSITY 7Shanghai Jiao Tong University 8The Hong Kong University of Science and Technology 9Institute of automation, Chinese academy of science

![Figure 1](assets/3agamefactory-gamebench-a-benchmark-for-evaluating-llms-real-world-game-developm-df8a5ac2/figure-01.png)

***Figure 1.** Overview of our benchmark for complex game generation. We evaluate white-box construction, standalone asset generation, and playtesting with refinement, supporting stage-level diagnosis and assessment of the final integrated game.*

## Abstract

*Recent advances in large language models (LLMs) and* *multimodal generative models have made automated game*

\*Equal contribution. †Project Leader. ‡Corresponding authors: Qihui Zhao: zhaoqihui@neuq.edu.cn Wentao Zhang: wentao.zhang@pku.edu.cn

*creation increasingly promising.* *However, whether cur-* *rent systems can build a complete, complex game re-* *mains unclear, as the long production pipeline makes end-* *to-end evaluation difficult and existing benchmarks cover* *only short or narrowly scoped game-generation tasks. We* *present 3AGameFactory-GameBench, a full-cycle game* *benchmark and, to our knowledge, the first to evaluate the* *capability of current models to build games across the en-*

*tire production pipeline. Rather than judging only the final* *outcome, 3AGameFactory-GameBench decomposes game* *production into three stages: white-box construction, stan-* *dalone asset generation, and playtesting with refinement.* *This design enables stage-level diagnosis while retaining* *the final integrated game as the ultimate evaluation target.* *We construct multiple complex game-production cases that* *cover a wide range of assets and refinement tests, and evalu-* *ate LLM-based agents and state-of-the-art generative mod-* *els at each stage. Our results show that current systems* *remain far from reliably producing complete games: refer-* *ence consistency remains generally weak, while white-box* *quality varies substantially across models. Moreover, high-* *quality standalone assets do not guarantee successful inte-* *gration into a playable game. We hope 3AGameFactory-* *GameBench provides a foundation for diagnosing bottle-* *necks and guiding future research on full-cycle game gen-* *eration.*

## 1. Introduction

Large language models (LLMs) have advanced rapidly in code generation, planning, and long-horizon agentic execution. Frontier models \[1, 26, 37, 52\] can now handle complex software engineering tasks, while emerging capabilities extend to 3D modeling and game development. For example, GPT-6 Astra \[27, 28\] can create 3D models in Blender and turn them into explorable Unreal Engine 5 scenes. Meanwhile, dedicated generative models can synthesize textured 3D assets \[20, 42, 51\] and explorable 3D worlds \[32, 36\]. These advances make automated game creation increasingly feasible. However, generating complex, high-quality games remains challenging, as it requires coordinated development of gameplay mechanics, narrative, scenes, and diverse assets, followed by integration and iterative refinement. Existing benchmarks evaluate game development in real engines \[3–5, 18, 24\], browser-based game generation \[14, 49, 50\], and professional development tasks \[33\]. However, most focus on scoped tasks rather than full-cycle production. Even long-horizon benchmarks such as CEGame- Bench \[7\] evaluate game generation as a single end-to-end task, overlooking the distinct capabilities required across prototyping, asset creation, and integration and refinement. Furthermore, assets are often provided in advance or retrieved from existing libraries \[7, 46\], leaving standalone asset generation largely unevaluated. These limitations motivate a benchmark that assesses game creation through realistic, stage-wise production workflows. To address these gaps, we introduce *3AGameFactory-* *GameBench*, a full-cycle benchmark covering three stages: (1) white-box construction from long-form requirements, with mechanics verified through player operations and run-

time evidence; (2) standalone generation of 3D objects, scenes, audio, CG videos, and motions using modalityspecific criteria; and (3) asset integration and game refinement, including game-feel optimization and debugging, evaluated through runtime state changes. Given the high cost of agentic generation, refinement is evaluated on relatively high-quality white-box projects with room for improvement (see supplementary material). As shown in Table 1, *3AGameFactory-GameBench* jointly evaluates game construction, multimodal asset generation, and refinement. Our main contributions are as follows:

- We introduce *3AGameFactory-GameBench*, a full-cycle benchmark that evaluates game-generation capabilities across multiple stages of real-world game production.

- We construct a diverse set of game-generation and assetgeneration tasks, and evaluate state-of-the-art models on white-box construction, standalone asset generation, and asset integration and refinement.

- We provide a systematic analysis of model strengths and weaknesses across production stages, offering insights into the limitations and future directions of automated game generation.

The game-related infrastructure will be integrated into HyForge to support future research on automated game development.

## 2. Related Works

### 2.1. Large Language Models

Large language models (LLMs) support coding agents that navigate repositories, call tools, and iteratively repair programs \[44\]. Recent frontier models further expand these capabilities \[1, 26, 37, 52\]. This ability also extends to 3D content creation through executable code. 3D-GPT \[31\] and SceneCraft \[11\] compose procedural scenes, Blender- Alchemy \[13\] edits 3D graphics with vision-language feedback, LL3M \[23\] builds assets through collaborating agents, and LLaMA-Mesh \[40\] generates meshes directly as text. Frontier models can further build 3D scenes and reconstruct objects in professional tools \[27, 28\]. Producing high-quality 3D content, however, is still far from producing a high-quality game, which further requires coordinating gameplay code, scenes, assets, and interactive behaviors over a long development process.

### 2.2. Multimodal Generation Methods

Dedicated generative models now cover most asset types in a game. Image generation methods \[19, 29, 30, 41\] produce concept art, textures, and reference images, and 3D generation methods \[20, 42, 51\] turn text or images into textured 3D objects. World generation methods \[2, 32, 36\] build explorable or interactive environments, and video generation methods \[9, 16, 39\] synthesize cinematic clips. Au-

*Table 1. Comparison of *3AGameFactory-GameBench* with prior game-creation benchmarks and systems. *Horizon* denotes the scope of each task. *Proto.* indicates whether agents construct a playable game or prototype. *Asset Generation* indicates whether assets of each modality must be generated rather than provided in advance or retrieved from existing libraries. *Refinement* covers asset integration (Integ.), debugging (Debug), and game feel (Feel). *Runtime* indicates verification by executing the game, and *Stage* indicates separate evaluation of production stages. ✓: supported; ◦: partially supported; ×: not supported.*

Asset Generation Refinement

Benchmark Engine(s) Horizon Proto. Obj. Scene Audio Video Motion Integ. Debug Feel Runtime Stage

![Equation 1](assets/3agamefactory-gamebench-a-benchmark-for-evaluating-llms-real-world-game-developm-df8a5ac2/eq-01.png)

GameDevBench \[5\] Godot task-level GameEngineBench \[18\] Unreal task-level OpenGame-Bench \[14\] Web task-level WebGameBench \[49\] Web task-level GameASG-Bench \[50\] Web task-level GameCraft-Bench \[24\] Godot task-level SWE-Game \[4\] Godot, Unity task-level AutoUE \[46\] Unreal task-level GameXpert-Bench \[3\] Single multi-turn CEGame-Bench \[7\] 5 engines long-horizon

✓ ✓ ✓ ✓ ✓ ✓ ✓ ✓ ✓ ✓ ✓ **3AGameFactory-GameBench (Ours)** 4 engines full-cycle

dio generation methods \[6, 8, 17, 21, 22\] create sound effects and music, and motion generation methods \[10, 43\] animate characters. Related work investigates reinforcement learning for text-to-3D generation \[34\], feed-forward 3D scene editing with residual field prediction \[53\], and agentic rigging and complex motion generation for diverse 3D assets \[48\]. Openworldlib \[35\] provides a uni-fied codebase and definition of advanced world models, while Zeng et al. \[47\] discuss why world-model research should extend beyond injecting world knowledge into specific tasks. These models are usually evaluated in isolation with modality-specific metrics. Few benchmarks measure how well such assets serve a complex multimodal pipeline like game generation, where they must satisfy gameplay requirements, stay consistent with references, and be integrated into a running engine.

### 2.3. Agentic Evaluation

Agent benchmarks have moved from isolated repository fixes \[15\] to hard terminal tasks \[25\] and long-horizon professional work \[33\]. ProgramBench \[45\] evaluates rebuilding programs from scratch. Our benchmark extends agent evaluation to game-production tasks involving asset creation, integration, and playtesting. Game benchmarks evaluate scoped engine tasks \[5, 18\], browser games \[14, 49, 50\], and complete games in real engines \[3, 4, 7, 24, 46\]. Most of them judge only the final artifact and rely on provided or retrieved assets, leaving asset generation and targeted refinement unevaluated. Our benchmark instead follows the production workflow and evaluates white-box construction, standalone asset generation, and asset integration with refinement, so that failures can be diagnosed stage by stage while the final game remains the ultimate target.

**3. 3AGameFactory-GameBench**

To evaluate the effectiveness of current models in generating games for complex real-world scenarios, we build *3AGameFactory-GameBench* following the actual gameproduction workflow. We first introduce the evaluation pipeline and the collected tasks, then describe the generation and evaluation of each stage, and finally summarize how the results are scored.

### 3.1. Evaluation Pipeline and Data Collection

Complex game production involves interdependent stages, making final-outcome evaluation insufficient for diagnosing failures. As shown in Figure 2, we decompose game generation into white-box construction, asset generation, and playtesting with refinement. Full-cycle denotes coverage of all three stages, which are evaluated separately, with refinement starting from shared projects. Each task is defined as τ = (R, I, A, E), where R is the requirement document, I the reference images, A = {ak} the frozen asset tasks, and E the target engine. The three stages are formulated as follows:

![Equation 2](assets/3agamefactory-gamebench-a-benchmark-for-evaluating-llms-real-world-game-developm-df8a5ac2/eq-02.png)

![Equation 3](assets/3agamefactory-gamebench-a-benchmark-for-evaluating-llms-real-world-game-developm-df8a5ac2/eq-03.png)

![Equation 4](assets/3agamefactory-gamebench-a-benchmark-for-evaluating-llms-real-world-game-developm-df8a5ac2/eq-04.png)

where W is the white-box project, SW the asset slots it reserves, Gmk the generation pipeline for the modality mk of task ak, Ik its reference image, X = {xk} the generated assets, V (·) the validation evidence of a build, and T the maximum number of repair rounds. We collect 60 game-generation tasks across 12 genres

## Benchmark Case

## (a) White-box Construction

## (b) Asset Generation

## INPUT

## INPUT

**60 games · 12 genres**

**Game spec** (story, flow, mechanics) + reference images

**Asset task index** + full game context + references + asset slots from (a)

## Unity

## Godot

**UE5** **Three.js**

## OUTPUT

## OUTPUT

## Contracts

## Game spec

**3D Object** ×442

story, flow, rules

## Asset slots

## Mechanics

## Rubric & tests

frozen leaf criteria

## UI / HUD

## Asset tasks { }

## Scene

## Motion

×292

5 modalities (JSONL)

## Runnable primitive prototype

= asset slot

## Reference images

**Flow** Title → Phase I → Phase II → Win / Lose → Restart

hook dodge guard fall

**Mechanics** 3-hit combo · dodge · stamina · guard AI · timer

## EVALUATION

## EVALUATION

## Requirement Compliance

matches the task prompt & game spec

## Story Mechanics

## Asset Reservation

## Reference Fidelity

consistent with the reference images

## Reference Consistency

## Gameness

**G001: Abandoned-Port** **Mechanical Guard Arena**

## Intrinsic Quality

modality-specific quality metrics

## White-box Quality

## Playability

*Verify compliance with game requirements*

## Code Quality

Godot · Action / Combat

## (c) Playtesting and Refinement

## INPUT

**Prototype** (a) **+ assets** (b) + executable gameplay test cases

*1,741 standalone asset tasks*

## OUTPUT

*refine loop (generation)*

**3D Scene** ×69

## Import assets

## Build & play

## Validate

## Refined game

attempt 00

runtime trace

**PASS** / **FAIL**

+ re-test record

**repair ≤ 10 rounds** *logs & diffs kept*

**Audio** ×744 **CG Video** ×194

CG01

CG02

CG03

## Assets imported

## Textures applied

## VFX imported

*delivery rate & coverage reported separately*

## EVALUATION

## Asset Integration

import, bind, place & render in engine

## Mechanic Correctness

executable tests, observed at runtime

## Game Feel

control & feedback, initial vs. refined

*Independent checks on the final build, not a chain*

**Evidence:** project files · build log · runtime state · event trace · screenshot · video → **Per-criterion record** **FAIL** **UNKNOWN** **PASS**

*Figure 2. The three-stage benchmark pipeline. (a) White-box construction evaluates the initial playable prototype. (b) Asset generation evaluates standalone assets before integration. (c) Playtesting and refinement evaluates asset integration, runtime mechanics, and the refined game experience. Each stage records its own evidence and verification status.*

(five tasks each), targeting four engines: Unity, Godot, Three.js, and Unreal Engine 5. The tasks are divided into three difficulty tiers: S (20), M (27), and L (13). Each requirement document averages 14K characters and specifies the game world, story, UI, and mechanics through player inputs, preconditions, state changes, and feedback. The tiers scale in complexity, requiring 8, 12, and at least 20 independently verified mechanics, respectively, and an average of 24, 32, and 36 assets. Some tasks also involve multi-ple real clients. In total, the benchmark covers 1,741 assetgeneration tasks across five modalities: 3D objects, 3D scenes, motions, audio, and CG videos. Task-construction details are provided in the supplementary material.

### 3.2. White-box Construction

Before asset generation, we evaluate game mechanics using a runnable white-box prototype. Given the requirements, reference images, and target engine, an agent follows Eq. (1) to implement the story flow, core loop, inputs, game states, win/loss conditions, UI, and asset dependencies using primitives and placeholders, without asset generation models. The prototype preserves referenced objects’ shapes, proportions, and main colors, while reserving stable asset IDs, slots, attachment points, and animation, audio, and VFX interfaces as SW for subsequent stages. Agents must build, launch, and play the game, not merely generate code. We evaluate prototypes along eight dimensions: story completeness, mechanic completeness, asset reservation, reference consistency, white-box quality, gameness, playability, and code quality. Reference consistency measures fidelity to reference images, while white-box quality assesses visual coherence in scene layout, object representation, and rendering. Playability checks whether the delivered build launches and its implemented mechanics op-

erate without observed bugs under the executed tests. It does not require all requested mechanics to exist and does not certify a complete game; missing requested mechanics are assessed under mechanic completeness. Each required mechanic is translated into acceptance criteria specifying player operations, preconditions, and expected runtime evidence. We execute these operations on the actual build and record frames, videos, state traces, and event traces. Figure 3(a) shows a successful dash with a verified 4 m displacement, while Figure 3(c) shows a failed wall-kick with no triggered event and a stuck player. Checks with unmet preconditions are marked as Unknown rather than Fail. Detailed dimension definitions are provided in the supplementary material.

### 3.3. Asset Generation

Once the mechanics are in place, high-quality assets replace the white-box placeholders. Each frozen asset task is independently generated following Eq. (2) and routed to a modality-specific pipeline, such as image-to-3D for characters or text-to-audio for sound effects. Generation considers not only task prompts but also the game synopsis and gameplay, task requirements, reference images, and white-box reserved slots, ensuring assets fit the game’s usage, scale, orientation, attachment, and style. Failed tasks must be explicitly reported rather than skipped or merged.

Each task is evaluated on requirement compliance, consistency, and intrinsic quality. Consistency is assessed in the overall game context, considering available asset references. Modality-specific metrics and rubric coverage are detailed in the supplementary material. Figure 3(b) shows a character that only partially matches its reference image, receiving reduced reference fidelity, while the generated scene meets its applicable criteria.

**Garden Revival** **G015** Platformer, Unity, L-Regular

explore  →  ability gate  →  unlock dash / double jump / wall grip **LOOP**

81 rubric items, 7 objects, 1 scene, 7 motions, 13 audio, 4 CG **INPUTS**

## White-box & mechanic test a

## Standalone assets b

**STAGE 1**

**STAGE 2**

## PARTIAL

## PASS

## PASS

## Reference

## Generated

## Generated scene

Shift-dash across the 4 m gap **TEST**

image-to-3D from the reference **INPUT**

dash\_trail 4.00 m · gate passed **TRACE**

173 native checks passed **SCENE**

25 / 27 runtime checks pass **RUN**

matches the reference · rig not yet bound **AVATAR**

## Runtime failure c

## Refinement & re-test d

**STAGE 1 → 3**

**STAGE 3**

## PASS

## FAIL

alternate wall kicks up a 6 m wall **TEST**

wall kick reaches 3 m (WB.C2.18) **FIX**

![Figure 3](assets/3agamefactory-gamebench-a-benchmark-for-evaluating-llms-real-world-game-developm-df8a5ac2/figure-02.png)

*Figure 3. Randomly selected representative cases illustrating stage-level evaluation, runtime failure detection, and refinement outcomes.*

### 3.4. Playtesting and Refinement

In the final stage, the agent integrates generated assets into the white-box and refines the game following Eq. (3). It replaces placeholders using reserved asset IDs and slots, verifies asset properties and bindings, and builds and plays through the game while recording runtime evidence. In each subsequent repair round, the agent analyzes previous validation results, identifies faults across assets, mechanics, UI, scenes, and configurations, applies minimal fixes, and re-tests the build. Requirements and generated assets must remain unchanged, and core gameplay cannot be removed. Repair outcomes are evaluated through external validation, with the detailed evaluation protocol provided in the supplementary material. We evaluate the final build along four dimensions: debugging, game-feel improvement, asset import, and texturing. Debugging measures whether issues identified in the white-box stage are resolved. Game-feel improvement assesses improvements in control responsiveness, interaction smoothness, and gameplay feedback, including VFX. Asset import evaluates whether generated models, animations, audio, and video are correctly imported, instantiated, and bound to their intended slots and components. Texturing checks whether imported assets retain correctly loaded textures without missing or corrupted texture data.

### 3.5. Evaluation

Across all three stages, dedicated scripts independently evaluate delivered projects and assets. White-box construc-

tion and refinement follow a script–record–judge process: evaluator models plan tests and judge runtime evidence captured by engine adapters, while scripts compute metrics and scores. During benchmark development, Opus covered a broader range of verifiable mechanics and checks, whereas Sol’s evidence-based judgments better matched our direct gameplay assessments. We therefore use Sol 6.1 for whitebox and refinement planning and judging to control evaluation cost. Asset generation retains modality-specific evaluators and metrics. Evaluators receive anonymized project copies, task materials, and frozen rubrics, without access to agent identities or production transcripts. Checks run only when prerequisites are met. Further details and coverage rules are provided in the supplementary material. Each check receives a verdict {PASS, FAIL, UNKNOWN}. The score and coverage of dimension c are defined as

![Equation 5](assets/3agamefactory-gamebench-a-benchmark-for-evaluating-llms-real-world-game-developm-df8a5ac2/eq-05.png)

P

P

j∈Kcwj P

j∈Kcwj r(vj) P

, (4) j∈cwj

, Covc = j∈Kcwj

Sc =

where Kc contains checks with known verdicts and wj denotes their weights. We set r(PASS) = 1 and r(FAIL) = 0, excluding Unknown checks from scoring while retaining them in coverage. Dimension scores are reported in the main tables, with coverage and details on game-level averaging and modality-specific scales provided in the supplementary material. Refinement results are not aggregated into an overall score.

## 4. Experiment

### 4.1. Experimental Setup

We conduct experiments on 60 game specifications, comprising 20 small (S), 27 medium (M), and 13 large (L) tasks, including one large stress-test task. The pipeline runs on a macOS host and supports Unity, Godot, Three.js, and Unreal Engine 5. Each specification defines the target engine, gameplay requirements, and evaluation criteria. We compare stage-specific methods under consistent requirements and evaluation protocols, focusing on frontier agent configurations with strong coding and long-context capabilities.

**White-box Construction.** We evaluate five coding-agent configurations: Claude Code (Opus 5.5), Codex (Astra), Codex (Sol 6.1), Kimi Code (Kimi K3), and Zcode (GLM 5.3). Each agent is tested on all 60 specifications with identical requirements, reference images, and engine-specific instructions. The unit of comparison is the complete agent configuration, including its model, harness, and tool workflow; these experiments assess agent capabilities rather than isolate the contribution of the foundation model. Agents construct playable prototypes implementing the core gameplay loop using primitives and placeholder assets, while

*Table 2. White-box construction results across eight evaluation dimensions.*

Story Code Mechanic Asset Reference White-box **Harness** **Model** Completeness Completeness Reservation Consistency Quality Gameness Playability Quality

**95.24** **69.85** **77.98** **46.43** **77.11** **80.47** **95.24** Claude Code Opus-5.5 Codex Astra 93.97 67.44 71.97 34.76 62.09 79.00 99.15 86.21 Codex Sol-6.1 87.93 67.00 75.64 27.26 58.02 78.13 96.15 82.76 Kimi Code Kimi-K3 62.50 52.21 64.87 12.03 47.15 66.53 92.59 86.11 Zcode GLM-5.3 95.00 40.94 56.98 4.17 27.43 53.61 93.94 90.00

Opus

Astra

Sol

Kimi

GLM

*Figure 4. Randomly selected comparisons of white-box prototypes generated for matched game requirements. The figure shows rendered scenes and evidence of implemented mechanics across agents.*

![Table 4](assets/3agamefactory-gamebench-a-benchmark-for-evaluating-llms-real-world-game-developm-df8a5ac2/table-01.png)

*Table 4. 3D scene generation comparison. Visual Quality is the mean MUSIQ score across six fixed views. Mesh and texture results are reported in the supplementary material.*

## Method

Req. Fidelity Visual Quality

**63.89** **52.08** World Labs 57.86 **67.73** HY-world-2.1 26.67 38.75 Opus-5.5 13.89 24.53 64.63 Opus-5.5 + Meshy 22.73 25.63 64.41

preserving the interfaces required for subsequent asset integration. Asset generation and integration are disabled to isolate white-box construction capabilities. Time budgets are 60, 90, and 120 minutes for small, medium, and large tasks, respectively.

**Asset Generation.** We evaluate five modalities: 3D objects, 3D scenes, audio, CG videos, and motion. For each

*Table 5. Audio generation comparison. The first two rows report sound effect generation results, while the last two rows report dia-*

![Table 6](assets/3agamefactory-gamebench-a-benchmark-for-evaluating-llms-real-world-game-developm-df8a5ac2/table-02.png)

*Table 6. Comparison of video generation models under referenceimage-conditioned settings. Setting A uses the original prompt with a reference image, whereas Setting B uses an Opus-refined prompt with the same reference image.*

Method Req. Consistency Quality

Seedance (A) 79.71 56.00 68.26 **79.85** **72.50** **70.82** Seedance (B) MiniMax H3 (A) 74.80 56.50 69.31 MiniMax H3 (B) 77.29 65.00 70.20

modality, we compare representative generation models and agent–backend configurations. Claude Opus 5.5 handles

![Figure 5](assets/3agamefactory-gamebench-a-benchmark-for-evaluating-llms-real-world-game-developm-df8a5ac2/figure-03.png)

![Table 7](assets/3agamefactory-gamebench-a-benchmark-for-evaluating-llms-real-world-game-developm-df8a5ac2/table-03.png)

*Table 7. Motion generation results across four agent–backend configurations. Req., Game, and Nat. & Plaus. denote requirement match, game match, and naturalness and plausibility, respectively.*

Scores range from 1 to 5, with higher values indicating better performance. Bold indicates the best result in each dimension.

## Agent + Backend Req. Game

**Nat. & Plaus.**

Claude Opus 5.5 + MoMask 2.1818 2.1236 2.7418 GPT-6.1-Sol + MoMask 2.1055 2.1055 2.7818 **2.2327** **2.2145** **2.8909** GPT-6.1-Sol + OmniControl GPT-6.1-Sol + UniMate 1.9708 1.9345 2.5455

asset-specific input preprocessing. For video generation, we compare original and Opus-refined prompts to investigate the effect of prompt refinement. For motion generation, we evaluate different combinations of agent models and generation backends. This stage assesses both asset quality and compliance with game-specific requirements.

**Capability-specific** **Refinement.** To limit refinement costs, we select 13 large-tier Unity and Unreal Engine tasks

as challenging integration cases. All agents start from identical Sol 6.1-generated white-box projects and receive the same Meshy-generated 3D object assets from Stage 2, ensuring matched inputs rather than agent-specific Stage 1 outputs. Evaluations of the other Stage 2 modalities are presented in the supplementary material. Five configurations are evaluated on debugging, game-feel improvement, asset import, and texturing, with up to 10 repair rounds of 30 minutes each. Task selection and shared inputs are detailed in the supplementary material.

### 4.2. Main Results

**White-box Construction.** Table 2 presents quantitative results across eight dimensions, while Figure 4 shows representative prototypes under matched requirements. Opus achieves the highest white-box scores, followed by Astra. Opus excels at translating complex specifications into coherent gameplay systems and preserving objects and spatial relationships in reference images. Astra also performs strongly in mechanic implementation and visual construction. Sol provides a capable baseline, particularly in gameplay mechanics and interactions. Kimi produces visu-

*Table 8. Capability-specific refinement results under matched initial project conditions.*

## Game-feel Harness Model

## Debugging Improvement Asset Import Texturing

**77.38** **79.51** **76.53** **59.26** Claude Code Opus-5.5 Codex Astra 66.67 74.59 71.40 48.37 Codex Sol-6.1 62.38 69.67 58.09 45.83 Zcode GLM-5.3 54.29 61.86 35.63 38.33 Kimi Code Kimi-K3 43.06 44.07 21.32 17.29

ally appealing interfaces but shows less consistent project quality and reference fidelity. GLM exhibits weaker construction capabilities, with more frequent compilation and build issues, sometimes accompanied by purple or magenta rendering artifacts. High Playability scores indicate that implemented mechanics operate without observed bugs in executed tests, but do not imply mechanic completeness or a complete game. Moreover, code quality does not necessarily correlate with project quality, as organized code may still produce compilation, rendering, or runtime failures. This highlights the need to evaluate both source code and project behavior.

**Asset Generation.** Tables 3–7 summarize generation results across five asset modalities. The evaluated methods exhibit different trade-offs in requirement alignment, reference consistency, and intrinsic quality, with no single method consistently outperforming others. For 3D objects, Tripo generally performs better in requirement compliance and reference fidelity, whereas Meshy offers higher intrinsic quality (Table 3). For 3D scenes, LLM agents can directly construct scenes with reasonable quality, although their results generally lag behind specialized scene generation services such as HY- World-2.1 and World Labs. Alternatively, LLM agents can plan scene layouts, generate assets with Meshy, and compose them into complete scenes. For motion generation, differences among agent– backend configurations are relatively limited, with GPT-6.1 combined with OmniControl achieving the strongest overall performance (Table 7). The generated motions can also be invoked through agent workflows and integrated into game projects. Audio models exhibit different strengths in sound effects and dialogue (Table 5). While sound effect models achieve comparable intrinsic quality, MiniMax provides stronger dialogue requirement compliance, whereas ElevenLabs achieves slightly better speech quality. For video generation, Opus-refined prompts improve reference consistency for both Seedance and MiniMax, resulting in higher overall scores (Table 6). This suggests that LLM-assisted prompt refinement can better align generated

videos with game-specific requirements. Overall, current generative models can produce reusable assets across multiple modalities, but standalone generation quality does not guarantee successful project integration, motivating the subsequent refinement stage.

**Capability-specific Refinement.** Table 8 compares agent capabilities across four refinement tasks, while Figure 5 presents representative before-and-after results. Claude Code (Opus) achieves the highest refinement scores, followed by Codex (Astra), while Codex (Sol) performs less strongly. Opus excels in asset import and texturing, including placeholder replacement, material configuration, and skeleton-based motion integration. Astra performs similarly but less consistently. GLM and Kimi encounter greater difficulties in complex integration tasks. Asset imports may stall, and incorrect or incomplete skeleton bindings can prevent generated motions from working as intended. These results highlight that refinement requires more than asset generation: agents must understand existing project structures, coordinate asset replacement and sub-system configurations, and verify the resulting behavior at runtime. The substantial performance differences further demonstrate the challenges of integrating generated assets into existing game projects.

### 4.3. Analysis of Long-horizon Game Construction

As shown in Table 2 and Figure 4, long-horizon game construction remains challenging for current agents, with Unity and Unreal Engine projects often exhibiting missing scene or map files, misconfigured components, and unresolved dependencies. Some mechanics are also partially implemented or declared in code without functional logic. Nevertheless, Opus, Astra, and Sol can construct non-trivial multi-client interactions, with Opus demonstrating particularly strong capabilities. These findings highlight the gap between code generation and functional game construction, underscoring the need for runtime verification.

**Asset Integration and Iterative Refinement.** Asset integration involves more than generating and importing indi-

vidual assets. Generated models may fail to replace placeholders, animations may have incorrect skeleton bindings, and textures may not be assigned to the corresponding materials. Addressing these issues requires coordinated modifications to project structures and asset references, followed by runtime verification, making integration a key challenge in long-horizon game production. Recorded integration examples and diagnostics are provided in the supplementary material.

## From Functional Prototypes to Complete

**Games.** Overall, the three stages address complementary challenges: white-box construction establishes project structures and gameplay logic, asset generation provides multimodal content, and refinement integrates these components into a coherent game. Neither functional mechanics nor high-quality assets alone guarantee a complete game; success requires consistency across specifications, project structures, gameplay logic, assets, and runtime behavior.

## 5. Conclusion

We present *3AGameFactory-GameBench*, a full-cycle benchmark for evaluating complex real-world game generation following actual production workflows. Its 60 tasks cover 12 genres, four engines, and three difficulty tiers across white-box construction, asset generation, and playtesting with refinement, enabling diagnosis of failures at each stage. In the white-box stage, agents achieve high code quality but show limited mechanic completeness and low reference consistency. In the asset stage, motion generation scores remain below the midpoint across all three dimensions, while prompt refinement improves reference consistency in video generation. In the refinement stage, high quality standalone assets do not guarantee playability, and some implemented mechanics still fail at runtime. These findings highlight the need for better reference adherence, runtime gameplay verification, and asset generation that accounts for game context. We hope *3AGameFactory-* *GameBench* advances the development of complete, high quality game generation.

## LLM Usage Statement

Large language models (LLMs) were used solely as writing assistants for language polishing and grammar checking. They were not involved in research ideation, method design, experimental implementation, data analysis, or result interpretation. All scientific content, claims, and conclusions were developed by the authors, who reviewed all edits made with LLM assistance and take full responsibility for the manuscript. The use of LLM agents as evaluation subjects in our benchmark is an integral part of the research and is described in the main paper.

## References

\[1\] Anthropic. System card: Claude opus 5.5, 2026. 2, 1

\[2\] Jake Bruce, Michael D Dennis, Ashley Edwards, Jack Parker-Holder, Yuge Shi, Edward Hughes, Matthew Lai, Aditi Mavalankar, Richie Steigerwald, Chris Apps, et al. Genie: Generative interactive environments. In *Forty-first inter-* *national conference on machine learning*, 2024. 2

\[3\] Kun Chen, Haorong Hong, Peizhong Gao, Jianfeng Lin, Tongxu Luo, Yuxuan Xie, Chenxu Liu, Jieling He, Zhongyuan Liu, and Zeno Zeng. Gamexpert-bench: How far are coding agents from expert game development? *arXiv* *preprint arXiv:2608.21833*, 2026. 2, 3

\[4\] Xiaoyu Chen, Lai Wei, Jin Wang, Xiangyu Zou, Ruochen Fan, Enze Luo, Mingzhe Yao, Jiahui Zhu, Yuhua Wen, Linghe Kong, et al. Swe-game: Can coding agents build the games we want? *arXiv preprint arXiv:2609.33678*, 2026. 3

\[5\] Wayne Chi, Yixiong Fang, Arnav Yayavaram, Siddharth Yayavaram, Seth Karten, Qiuhong Anna Wei, Runkun Chen, Alexander Wang, Valerie Chen, Ameet Talwalkar, et al. Gamedevbench: Evaluating agentic capabilities through game development. *arXiv preprint arXiv:2602.11103*, 2026. 2, 3

\[6\] Jade Copet, Felix Kreuk, Itai Gat, Tal Remez, David Kant, Gabriel Synnaeve, Yossi Adi, and Alexandre D ́efossez. Simple and controllable music generation. *Advances in neural* *information processing systems*, 36:47704–47720, 2023. 3

\[7\] Zixuan Dong, Yanghai Wang, Hanyan Bian, Jiaxi Tao, Junze Li, Jiadong Wang, Xinyu Che, Lin Liu, Baoyun Peng, Xiaodong Wang, et al. From code to playable systems: Cegame-bench for long-horizon game creation agents. *arXiv* *preprint arXiv:2610.26098*, 2026. 2, 3

\[8\] Zach Evans, Julian D Parker, CJ Carr, Zack Zukowski, Josiah Taylor, and Jordi Pons. Stable audio open. In *ICASSP 2025-* *and Signal Processing (ICASSP)*, pages 1–5. IEEE, 2025. 3

\[9\] Yu Gao, Haoyuan Guo, Tuyen Hoang, Weilin Huang, Lu

## 2025 IEEE International Conference on Acoustics, Speech

Jiang, Fangyuan Kong, Huixia Li, Jiashi Li, Liang Li, Xiaojie Li, et al. Seedance 1.0: Exploring the boundaries of video generation models. *arXiv preprint arXiv:2506.09113*, 2025. 2, 3

\[10\] Chuan Guo, Yuxuan Mu, Muhammad Gohar Javed, Sen Wang, and Li Cheng. Momask: Generative masked modeling of 3d human motions. In *2024 IEEE/CVF Conference* *on Computer Vision and Pattern Recognition (CVPR)*, pages 1900–1910. IEEE, 2024. 3

\[11\] Ziniu Hu, Ahmet Iscen, Aashi Jain, Thomas Kipf, Yisong Yue, David A Ross, Cordelia Schmid, and Alireza Fathi. Scenecraft: An llm agent for synthesizing 3d scenes as blender code. In *ICML*, pages 19252–19282, 2024. 2

\[12\] Daili Hua, Xizhi Wang, Bohan Zeng, Xinyi Huang, Hao Liang, Junbo Niu, Xinlong Chen, Quanqing Xu, and Wentao Zhang. Vabench: A comprehensive benchmark for audio- In *Proceedings of the IEEE/CVF Con-* video generation. *ference on Computer Vision and Pattern Recognition*, pages 23345–23355, 2026. 4

\[13\] Ian Huang, Guandao Yang, and Leonidas Guibas. Blenderalchemy: Editing 3d graphics with vision-language models.

In *European Conference on Computer Vision*, pages 297– 314. Springer, 2024. 2

\[14\] Yilei Jiang, Jinyuan Hu, Qianyin Xiao, Yaozhi Zheng, Ruize Ma, Kaituo Feng, Jiaming Han, Tianshuo Peng, Kaixuan Fan, Manyuan Zhang, et al. Opengame: Open agentic coding for games. *arXiv preprint arXiv:2604.18394*, 2026. 2,

\[15\] Carlos E Jimenez, John Yang, Alexander Wettig, Shunyu Yao, Kexin Pei, Ofir Press, and Karthik Narasimhan. Swebench: Can language models resolve real-world github issues? In *International Conference on Learning Representa-* *tions*, pages 54107–54157, 2024. 3

\[16\] Weijie Kong, Qi Tian, Zijian Zhang, Rox Min, Zuozhuo Dai, Jin Zhou, Jiangfeng Xiong, Xin Li, Bo Wu, Jianwei Zhang, et al. Hunyuanvideo: A systematic framework for large video generative models. *arXiv preprint arXiv:2412.03603*, 2024.

\[17\] Felix Kreuk, Gabriel Synnaeve, Adam Polyak, Uriel Singer, Alexandre D ́efossez, Jade Copet, Devi Parikh, Yaniv Taigman, and Yossi Adi. Audiogen: Textually guided audio generation. *arXiv preprint arXiv:2209.15352*, 2022. 3

\[18\] Brian La, Sejoon Chang, Ben Kim, Junyoung Bae, Aamish Ahmad Beg, Sei Chang, Gonzalo Gonzalez- Pumariega, and Kanav Goyal. Gameenginebench: Evaluating coding agents on real c++ runtime environments. *arXiv* *preprint arXiv:2607.03525*, 2026. 2, 3

\[19\] Black Forest Labs, Stephen Batifol, Andreas Blattmann, Frederic Boesel, Saksham Consul, Cyril Diagne, Tim Dockhorn, Jack English, Zion English, Patrick Esser, et al. Flux. 1 kontext: Flow matching for in-context image generation and editing in latent space. *arXiv preprint arXiv:2506.15742*, 2025. 2

\[20\] Yangguang Li, Zi-Xin Zou, Zexiang Liu, Dehu Wang, Yuan Liang, Zhipeng Yu, Xingchao Liu, Yuan-Chen Guo, Ding Liang, Wanli Ouyang, et al. Triposg: High-fidelity 3d shape *IEEE* synthesis using large-scale rectified flow models. *Transactions on Pattern Analysis and Machine Intelligence*,

2025. 2

\[21\] Haohe Liu, Zehua Chen, Yi Yuan, Xinhao Mei, Xubo Liu, Danilo Mandic, Wenwu Wang, and Mark D Plumbley. Audioldm: Text-to-audio generation with latent diffusion models. *arXiv preprint arXiv:2301.12503*, 2023. 3

\[22\] Haohe Liu, Yi Yuan, Xubo Liu, Xinhao Mei, Qiuqiang Kong, Qiao Tian, Yuping Wang, Wenwu Wang, Yuxuan Wang, and Mark D Plumbley. Audioldm 2: Learning holistic audio generation with self-supervised pretraining. *IEEE/ACM Trans-* *actions on Audio, Speech, and Language Processing*, 32: 2871–2883, 2024. 3

\[23\] Sining Lu, Guan Chen, Nam Anh Dinh, Itai Lang, Ari Holtzman, and Rana Hanocka. Ll3m: Large language 3d modelers. *arXiv preprint arXiv:2508.08228*, 2025. 2

\[24\] Tongxu Luo, Rongsheng Wang, Jiaxi Bi, Chenming Xu, Zhengyang Tang, Jianlong Chen, Juhao Liang, Ke Ji, Shuqi Guo, Yuhao Du, et al. Gamecraft-bench: Can agents build *arXiv* playable games end-to-end in a real game engine? *preprint arXiv:2606.17861*, 2026. 2, 3

\[25\] Mike Merrill, Alexander Shaw, Nicholas Carlini, Boxuan Li, Harsh Raj, Ivan Bercovich, Lin Shi, Jeong Shin, Thomas

Walshe, E Kelly Buchanan, et al. Terminal-bench: Benchmarking agents on hard, realistic tasks in command line interfaces. In *International Conference on Learning Represen-* *tations*, pages 40903–40986, 2026. 3

\[26\] OpenAI. Addendum to gpt-6 astra system card: Gpt-6.1 sol, 2026. 2, 1

\[27\] OpenAI. Gpt-6 astra system card, 2026. 2

\[28\] OpenAI. Gpt-6 astra: A new generation of intelligence, 2026. 2

\[29\] Dustin Podell, Zion English, Kyle Lacey, Andreas Blattmann, Tim Dockhorn, Jonas M ̈uller, Joe Penna, and Robin Rombach. Sdxl: Improving latent diffusion models for high-resolution image synthesis. In *International Confer-* *ence on Learning Representations*, pages 1862–1874, 2024.

\[30\] Robin Rombach, Andreas Blattmann, Dominik Lorenz, Patrick Esser, and Bj ̈orn Ommer. High-resolution image synthesis with latent diffusion models. In *2022 IEEE/CVF con-* *ference on computer vision and pattern recognition (CVPR)*, pages 10674–10685. ieee, 2022. 2

\[31\] Chunyi Sun, Junlin Han, Weijian Deng, Xinlong Wang, Zishan Qin, and Stephen Gould. 3d-gpt: Procedural 3d modeling with large language models. In *2025 International Con-* *ference on 3D Vision (3DV)*, pages 1253–1263. IEEE, 2025.

\[32\] Wenqiang Sun, Haiyu Zhang, Haoyuan Wang, Junta Wu, Zehan Wang, Zhenwei Wang, Yunhong Wang, Jun Zhang, Tengfei Wang, and Chunchao Guo. Worldplay: Towards long-term geometric consistency for real-time interactive world modeling. *arXiv preprint arXiv:2512.14614*, 2025. 2

\[33\] Yiyou Sun, Xinyang Han, Weichen Zhang, Xiang Liu, Yuanbo Pang, Tianyu Wang, Yuhan Cao, Yixiao Huang, Zhaowei Zhang, Chris Duroiu, et al. Agents’ last exam. *arXiv preprint arXiv:2606.05405*, 2026. 2, 3

\[34\] Yiwen Tang, Zoey Guo, Kaixin Zhu, Ray Zhang, Qizhi Chen, Dongzhi Jiang, Junli Liu, Bohan Zeng, Haoming

Song, Delin Qu, et al. Are we ready for rl in text-to-3d generation? a progressive investigation. In *Proceedings of* *the IEEE/CVF Conference on Computer Vision and Pattern* *Recognition*, pages 3197–3207, 2026. 3

\[35\] DataFlow Team, Bohan Zeng, Daili Hua, Kaixin Zhu, Yifan Dai, Bozhou Li, Yuran Wang, Chengzhuo Tong, Yifan Yang, Mingkun Chang, et al. Openworldlib: A unified codebase and definition of advanced world models. *arXiv preprint* *arXiv:2604.04707*, 2026. 3

\[36\] HunyuanWorld Team, Zhenwei Wang, Yuhao Liu, Junta Wu, Zixiao Gu, Haoyuan Wang, Xuhui Zuo, Tianyu Huang, Wenhuan Li, Sheng Zhang, et al. Hunyuanworld 1.0: Generating immersive, explorable, and interactive 3d worlds from words or pixels. *arXiv preprint arXiv:2507.21809*, 2025. 2, 3

\[37\] Kimi Team, Tongtong Bai, Yifan Bai, Yiping Bao, Jianfeng Cai, Xinyuan Cai, Peizhou Cao, Yuxuan Cao, Ziwei Chai, Y Charles, et al. Kimi k3: Open frontier intelligence. *arXiv* *preprint arXiv:2607.24653*, 2026. 2

\[38\] Andros Tjandra, Yi-Chiao Wu, Baishan Guo, John Hoffman, Brian Ellis, Apoorv Vyas, Bowen Shi, Sanyuan Chen, Matt Le, Nick Zacharov, et al. Meta audiobox aesthetics: Unified

automatic quality assessment for speech, music, and sound. *arXiv preprint arXiv:2502.05139*, 2025. 4

\[39\] Team Wan, Ang Wang, Baole Ai, Bin Wen, Chaojie Mao, Chen-Wei Xie, Di Chen, Feiwu Yu, Haiming Zhao, Jianxiao Yang, et al. Wan: Open and advanced large-scale video generative models. *arXiv preprint arXiv:2503.20314*, 2025. 2

\[40\] Zhengyi Wang, Jonathan Lorraine, Yikai Wang, Hang Su, Jun Zhu, Sanja Fidler, and Xiaohui Zeng. Llama-mesh: Unifying 3d mesh generation with language models. *arXiv* *preprint arXiv:2411.09595*, 2024. 2

\[41\] Chenfei Wu, Jiahao Li, Jingren Zhou, Junyang Lin, Kaiyuan Gao, Kun Yan, Sheng-ming Yin, Shuai Bai, Xiao Xu, Yilei Chen, et al. Qwen-image technical report. *arXiv preprint* *arXiv:2508.02324*, 2025. 2, 1

\[42\] Jianfeng Xiang, Zelong Lv, Sicheng Xu, Yu Deng, Ruicheng Wang, Bowen Zhang, Dong Chen, Xin Tong, and Jiaolong Yang. Structured 3d latents for scalable and versatile 3d generation. In *2025 IEEE/CVF Conference on Computer Vi-* *sion and Pattern Recognition (CVPR)*, pages 21469–21480. IEEE, 2025. 2

\[43\] Yiming Xie, Varun Jampani, Lei Zhong, Deqing Sun, and Huaizu Jiang. Omnicontrol: Control any joint at any time for human motion generation. In *International Conference* *on Learning Representations*, pages 28176–28194, 2024. 3

\[44\] John Yang, Carlos Jimenez, Alexander Wettig, Kilian Lieret, Shunyu Yao, Karthik Narasimhan, and Ofir Press. Sweagent: Agent-computer interfaces enable automated software *Advances in Neural Information Processing* engineering. *Systems*, 37:50528–50652, 2024. 2

\[45\] John Yang, Kilian Lieret, Jeffrey Ma, Parth Thakkar, Dmitrii Pedchenko, Sten Sootla, Emily McMilin, Pengcheng Yin, Rui Hou, Gabriel Synnaeve, et al. Programbench: Can language models rebuild programs from scratch? *arXiv preprint* *arXiv:2605.03546*, 2026. 3

\[46\] Lei Yin, Wentao Cheng, Zhida Qin, Tianyu Huang, Yidong Li, and Gangyi Ding. Autoue: Automated generation of 3d

games in unreal engine via multi-agent systems. In *Findings* *of the Association for Computational Linguistics: ACL 2026*, pages 2341–2364, 2026. 2, 3

\[47\] Bohan Zeng, Kaixin Zhu, Daili Hua, Bozhou Li, Chengzhuo Tong, Yuran Wang, Xinyi Huang, Yifan Dai, Zixiang Zhang, Yifan Yang, et al. Research on world models is not merely injecting world knowledge into specific tasks. *arXiv preprint* *arXiv:2602.01630*, 2026. 3

\[48\] Bohan Zeng, Kaixin Zhu, Yifan Yang, Dongge Yu, Zihao Wu, Yifan Dai, Zhou Liu, Junbo Niu, Xiaochen Ma, Shiran Ge, et al. 3agamefactory-motion: Agentic rigging and reliable complex motion generation for diverse 3d assets. *arXiv* *preprint arXiv:2611.30013*, 2026. 3

\[49\] Wenyu Zhang, Guoliang You, Haotian Zhao, Tianshu Zhu, Haoran Wang, Xiaoxuan Tang, Mingyang Dai, Jingnan Gu, Daxiang Dong, Jianmin Wu, et al. Webgamebench: Requirement-to-application evaluation for coding agents via *arXiv preprint arXiv:2605.17637*, browser-native games. 2026. 2, 3

\[50\] Xiuhui Zhang, Yi Chen, Shusheng Xu, Fan Li, Huan Wang, Tongkai Yang, and Binhang Yuan. Gameasg-bench: Bench-

marking autonomous software generation for game development. *arXiv preprint arXiv:2609.21293*, 2026. 2, 3

\[51\] Zibo Zhao, Zeqiang Lai, Qingxiang Lin, Yunfei Zhao, Haolin Liu, Shuhui Yang, Yifei Feng, Mingxin Yang, Sheng Zhang, Xianghui Yang, et al. Hunyuan3d 2.0: Scaling diffusion models for high resolution textured 3d assets generation. *arXiv preprint arXiv:2501.12202*, 2025. 2

\[52\] AI Zhipu, GLM Team, et al. Glm-5.3: Frontier coding with emergent cyber capabilities. 2

\[53\] Kaixin Zhu, Yiwen Tang, Yifan Yang, Renrui Zhang, Bohan Zeng, Ziyu Guo, Ruichuan An, Zhou Liu, Qizhi Chen, Delin Qu, et al. Vggt-edit: Feed-forward native 3d scene editing with residual field prediction. *arXiv preprint* *arXiv:2605.15186*, 2026. 3

**3AGameFactory-GameBench: A Benchmark for Evaluating LLMs’ Real-World** **Game Development Capabilities**

Supplementary Material

## 6. Additional Benchmark and Evaluation De-

## tails

### 6.1. Task Construction and Shared Refinement In-

## puts

The 60 game specifications are based on initial require-

ments written by the authors. Qwen generates the ref-

erence images \[41\]. Benchmark construction is separate

from scored refinement runs and does not provide correc-

tive feedback during those runs.

**Refinement task selection.** To limit the cost of iterative

refinement, the comparison uses the 13 large-tier Unity and

Unreal Engine tasks, which provide challenging integration

cases. All agents start from the same Sol-generated initial

project for each task, chosen as a relatively capable baseline

with substantial scope for refinement. For the main-paper

refinement comparison, all agents receive the same Meshy-

generated 3D object assets. Beyond this comparison, we

provide a supplementary modality-wise import evaluation

using shared modality-specific asset inputs, covering 3D

scenes, audio, motion, and CG video. Section 6.7 details

the import checks for these additional modalities. This con-

trolled setup compares refinement capabilities from a com-

mon starting point; it does not measure each system refining

its own white-box output. Human viewing supplies no cor-

rective feedback during the scored runs.

### 6.2. Evaluator Roles, Aggregation, and Coverage

**Separate generation and evaluation.** Dedicated evalua-

tion scripts assess the delivered artifacts in sessions sepa-

rate from generation across white-box construction, asset

generation and refinement. Generation agents implement

projects and prepare assets, including rigging, retargeting

and motion binding. The evaluation scripts load the de-

liveries, orchestrate evidence collection, invoke the config-

ured metrics or evaluator models, and aggregate the result-

ing scores. Model-assisted planning and rubric judgments

belong to this evaluation pipeline. Evaluation operates on a

copy of the delivered project; any launch-compatibility re-

pair is documented and preserves core gameplay. For plan–record–judge evaluation, the evaluator re-

ceives a case-scoped copy of the delivered project, along

with the original task requirements, reference materi-

als, target-engine configuration, and frozen rubric. Only

the project subtree at or below the task directory (e.g.,

the delivered project under G001 port guard arena/)

is presented to the evaluator; the model-named parent

claude ops5p5/ and the absolute storage path are not

shown. The generator’s model or harness identity and its

production transcript are not supplied as evaluation meta-

data. The evaluator plans tests and judges the recorded na-

tive evidence in a session separate from generation; engine

adapters launch the build and capture the runtime evidence.

The project files themselves are retained unchanged in the

anonymous copy.

**Feedback and final judgments.** Refinement agents re-

ceive automated build, file and runtime diagnostics and use

them to guide repairs. Dedicated evaluation scripts as-

sess the saved refined projects and produce the reported re-

sults. Deterministic checks establish facts such as build out-

comes and recorded project state; separately invoked eval-

uator models interpret behavior and appearance against the

rubric. Human viewing does not supply corrective feed-

back or additional repair rounds. Sol 6.1 \[26\] is the plan-

ner and judge for both the white-box and refinement evalu-

ations. Asset evaluation retains the modality-specific evalu-

ator models and metrics described below.

**Planner and judge selection.** Based on practical use dur-

ing benchmark development, Opus \[1\] plans covered a

broader range of verifiable mechanics and checks than Sol

plans, while Sol’s judgments were more aligned with hu-

man judgments. Considering this alignment and the evalu-

ation cost, we select Sol 6.1 for white-box and refinement

planning and judging. The reported coverage records the

extent of checks for which the collected evidence supports

a definite verdict.

**Aggregation and score scales.** For game-level results,

each dimension is first computed within a game, then av-

eraged equally across games with a defined score. An en-

tirely UNKNOWN dimension has no conditional score and

is reported as unscored rather than filled with zero. The

PASS/FAIL mapping in the main paper describes binary

checks. For graded checks, we distinguish numerical cred-

its of 0, 0.1, 0.5 and 1 and use the corresponding credit in

the numerator of the same weighted-average scoring equa-

tion; the treatment of UNKNOWN and the coverage def-

inition are unchanged. A confirmed missing implementa-

tion or reproduced basic bug receives 0. The Mechanic

Completeness and Gameness protocols retain the highest

supported level among 0.1, 0.5 and 1: valid implemented

code, observed basic functionality, and a native result frame

demonstrating the intended outcome, respectively. Scores

are expressed as percentages in the tables, corresponding to

levels of 10, 50 and 100. These levels are not added to-

gether. Gameness weights layout, guidance and feedback

equally, with equal item weights within each group. The

motion comparison instead retains three separate 1–5 scales

and per-motion averaging.

A check is *decid-*

**Coverage includes definite failures.**

*able* when source code, project state or runtime evidence

supports a definite verdict. A confirmed bug or missing

implementation is therefore covered, even though it fails.

Insufficient evidence produces UNKNOWN. For equally

weighted checks,

Npass + Nfail .

Coverage = 100 Npass + Nfail + Nunknown

Grouped or weighted dimensions use the same weights and

aggregation units as their scores. Coverage measures how

much can be judged; it is neither a success rate nor con-

fidence in judge correctness. UNKNOWN checks remain

in its denominator, while inapplicable checks are excluded.

Coverage and conditional score must refer to the same

projects and scoring revision to be interpreted together.

### 6.3. Human Review of Automated Ratings

**Review protocol.** The authors assessed 40 sampled rubric

checks—20 from white-box construction and 20 from re-

finement—using the corresponding requirements, frozen

rubrics, and recorded evidence, including runtime frames

and, where needed, logs and source code. The sample con-

tains 10 checks each for Mechanic Completeness, Game-

ness, Debugging, and Game-feel Improvement, balanced

across the five evaluated agent configurations. Checks were

randomly sampled from projects with available saved evi-

dence, without selecting by automated score.

**Agreement results.** Table 9 compares the final human

ratings with the saved automated ratings. Overall verdict

agreement was 80.0% (32/40), including one shared UN-

KNOWN verdict. Among the 36 checks with numerical rat-

ings from both sides, exact numerical agreement was 86.1%

(31/36). The eight discrepancies comprised five numerical

disagreements and three checks rated UNKNOWN by the

author but assigned numerical scores by the automated eval-

uator. UNKNOWN is retained as a separate verdict and is

not converted to zero.

### 6.4. White-box Assessment

The eight dimensions in Table 10 use project-specific frozen

checklists. Source inspection establishes implementation

Table 9. Human–automated rating agreement on 40 rubric checks.

Overall agreement includes a shared UNKNOWN verdict; numer-

ical agreement excludes UNKNOWN ratings.

## Measure

## Result

Reviewed checks 32/40 (**80.0%**)

Overall verdict agreement

Both ratings numerical 36/40 31/36 (**86.1%**)

Exact numerical agreement

Numerical disagreements

Decidability disagreements

facts; native builds and recorded play establish observable

behavior. A confirmed missing implementation or repro-

duced malfunction is a decidable failure. An unobserved

precondition or unavailable view alone does not establish

failure.

**Why Playability can exceed Mechanic Completeness.**

Playability evaluates whether the build launches and the im-

plemented mechanics operate without observed bugs under

the executed tests, rather than whether all requested me-

chanics are present. Missing mechanics are assessed sepa-

rately under Mechanic Completeness. A project may there-

fore launch and respond correctly to player inputs while

omitting much of the requested gameplay. High Playabil-

ity together with low Mechanic Completeness describes an

operational but incomplete implementation; it does not cer-

tify a complete game.

**White-box coverage.** Table 11 reports decidability cover-

age for the eight dimensions. A confirmed implementation

gap or observed malfunction is covered; an unknown out-

come is not. Coverage follows each dimension’s criterion

weights and game-level averaging, rather than pooling all

checks across games. These percentages describe evidence

coverage, not pass rates or independent judge reliability.

### 6.5. Asset Fidelity and Intrinsic Quality

**Consistency and reported metrics.** Consistency aver-

ages rubric-based game match and reference-image simi-

larity when a reference image is available; otherwise, it is

assessed by game match alone using the task rubric. The re-

sult tables report modality-specific components: Fidelity in

the main paper’s 3D object and scene result tables denotes

reference-image similarity, while Game in its motion result

table denotes game match. The Fidelity columns report the

reference-image similarity component alone.

**Asset rubric coverage.** Table 12 reports rubric coverage

for the 3D object, scene, audio, and video methods and set-

Table 10. White-box assessment criteria and primary evidence.

![Table 12](assets/3agamefactory-gamebench-a-benchmark-for-evaluating-llms-real-world-game-developm-df8a5ac2/table-04.png)

Table 12. Asset generation rubric coverage (%).

## Modality Method / setting

## Rubric coverage (%)

3D object Meshy 88.59

3D object Tripo 89.66

3D scene World Labs 68.52

3D scene HY-world-2.1 \[36\] 68.63

3D scene Opus-5.5 41.11

3D scene Opus-5.5 + Meshy 48.04

Audio ElevenLabs SFX v2 100.00

Audio Stable Audio 3 Large 100.00

Audio ElevenLabs Multilingual v2 100.00

Audio MiniMax 2.8 HD 100.00

Video Seedance \[9\] (A) 89.67

Video Seedance (B) 89.04

Video MiniMax H3 (A) 91.35

Video MiniMax H3 (B) 88.64

tings listed below. Coverage concerns the applicable rubric

checks supported by sufficient evidence for a definite as-

sessment, rather than the fraction of tasks delivered. It de-

scribes evaluability, not asset quality; quality scores are re-

ported in the main result tables.

**Qwen-based reference fidelity.** For 3D objects and

scenes, Fidelity measures visual correspondence between

the task reference image and multi-view renderings of the

## Code

97.44

90.20

82.46

87.50

97.44

delivered asset. We use Qwen (qwen3.7-plus) as the

visual judge. The judge receives the reference, labeled ren-

derings and a fixed rubric, then rates four equally weighted

aspects: subject identity, spatial layout and proportions, ap-

pearance and style, and distinctive details. Each aspect re-

ceives an integer from 0 to 4. Fidelity is normalized to a

0–100 scale:

F = 25ssubject + slayout + sappearance + sdetails

.

The judgment considers the supplied views jointly. Fidelity

is distinct from textual requirement compliance and intrin-

sic quality; it measures visible reference correspondence

rather than camera-registered 3D reconstruction accuracy.

Missing references are marked not applicable and excluded

from the Fidelity mean rather than scored as zero.

**Object views.** Each delivered object is rendered from 12

azimuths (0◦, 30◦, . . . , 330◦) at elevation 15◦, preserving its

material appearance. Where needed, alpha is composited

onto a controlled background. Qwen compares the refer-

ence with the multi-view evidence to assess the four aspects

above.

**Scene views.** Delivered meshes or Gaussian splats are

rendered in six external overviews and six horizon-

tal ground-level views selected by a fixed support-

surface/clearance rule. The evaluator loads the actual asset

representation rather than using supplier thumbnails. Native

768×768 renderings are reduced to at most 384×384 per

view and assembled into two labeled contact sheets. Qwen

receives both sheets and the reference. Scores are averaged

over the evaluated tasks within each method.

**Scene quality.** Intrinsic quality assesses the delivered

scene independently of textual requirement compliance and

reference fidelity. The main scene comparison reports ren-

dered visual quality V . Mesh and texture-specification

quality G and the composite Qmesh are reported separately

in Table 13. A scene can therefore have high intrinsic qual-

ity while failing to depict the requested content or match its

reference. The visual component is the mean no-reference MUSIQ

score over six fixed views:

![Equation 6](assets/3agamefactory-gamebench-a-benchmark-for-evaluating-llms-real-world-game-developm-df8a5ac2/eq-06.png)

For triangle-mesh scenes, the views are rendered from the

front, back, left, right, top and three-quarter directions. The

mesh and texture-specification component G aggregates the

pre-specified mesh diagnostics and texture-resolution match

rate m. Here, m is the proportion of referenced texture im-

ages whose width and height both match the task’s spec-

ified texture size. The composite is defined as Qmesh =

0.5V + 0.5G. The detailed component values are reported

in Table 13 alongside the visual score. Texture-resolution

matching measures compliance with a texture specification

rather than perceptual texture quality. The scene formula

excludes target-face-count deviation because scene tasks do

not consistently specify a target triangle count. These tech-

nical measurements complement the rendered-view score

rather than establishing complete geometric, collision or

navigational correctness. For World Labs Gaussian scenes, V is computed from

six fixed projections of the supplied panorama. The accom-

panying collision GLB is not treated as the visible asset,

and G and Qmesh are not applicable. Because the compared

methods do not all expose a common visible triangle-mesh

representation, the main table reports V for every method,

while G and Qmesh are provided as supplementary mesh-

based diagnostics. Each scene requires six valid MUSIQ

scores for V ; the mesh composite additionally requires a

valid G. Missing components are left unscored rather than

filled with zero or assigned redistributed weights. Method-

level results average the valid per-scene scores for the cor-

responding quantity.

**Audio** **evaluation.** Requirement compliance is

assessed from the audible content. For speech,

Table 13. Scene quality components. Columns report rendered

visual quality V , mesh and texture-specification quality G, and

the composite Qmesh. Each entry averages valid per-scene scores

for that method; dashes denote inapplicable components.

## Method Visual Geometry

## Composite

World Labs 57.86 – –

HY-world-2.1 67.73 58.81 63.27

Opus-5.5 64.63 75.96 70.30

Opus-5.5 + Meshy 64.41 70.31 67.36

qwen3-asr-flash transcribes the audio without

receiving the expected text; Sol-6.1 then compares the tran-

script with the original task text for semantic equivalence

rather than exact spelling. Incoherent or contradictory

content fails. This speech-content check does not assess

tone, emotion, prosody, voice identity or speaker timbre.

For sound effects, qwen3.8-omni-flash describes the

audible events without receiving the target requirement, and

Sol-6.1 compares the observation with that requirement.

Content verdicts are binary: PASS receives 100 and FAIL

receives 0. Unrecognized content receives 0; API errors

remain unscored rather than being treated as recognition

failures. Audio Quality uses *Production Quality* (PQ) from Meta

Audiobox Aesthetics \[38\]. VABench \[12\] also uses this

evaluator; here, we report PQ alone rather than its four-axis

aggregate. The original 1–10 PQ rating is mapped to a 0–

100 scale:

![Equation 7](assets/3agamefactory-gamebench-a-benchmark-for-evaluating-llms-real-world-game-developm-df8a5ac2/eq-07.png)

Content Enjoyment (CE), Content Usefulness (CU) and

Production Complexity (PC) are retained separately. They

are not combined with PQ into a composite score. Signal-

level diagnostics, such as loudness or clipping, are distinct

from this perceptual quality measure.

**CG video evaluation.** Requirement compliance uses

each task’s frozen itemized rubric and chronological frame

contact sheets. PASS and FAIL receive 1 and 0, respec-

tively; PARTIAL receives 0.5 only where the original cri-

terion permits partial credit. Checks with insufficient evi-

dence remain undecidable: they are excluded from the con-

ditional score but retained in the applicable-check denomi-

nator for coverage. Consistency assesses semantic continu-

ity of characters and scenes within a video, separately from

technical temporal stability. Quality is the equal-weight

mean of spatial technical quality and temporal technical

quality, both on a 0–100 scale:

![Equation 8](assets/3agamefactory-gamebench-a-benchmark-for-evaluating-llms-real-world-game-developm-df8a5ac2/eq-08.png)

For spatial quality, a video of duration D is divided into 16

equal time intervals. One frame is extracted at each mid-

point, ti = D(i + 0.5)/16 for i = 0, . . . , 15, with times-

tamps rounded to milliseconds and the decoded spatial res-

olution preserved. Let¯B and¯N be the mean raw BRISQUE

and NIQE values over all 16 frames. Each lower-is-better

mean is converted to a higher-is-better index before the two

indices are averaged:

![Equation 9](assets/3agamefactory-gamebench-a-benchmark-for-evaluating-llms-real-world-game-developm-df8a5ac2/eq-09.png)

![Equation 10](assets/3agamefactory-gamebench-a-benchmark-for-evaluating-llms-real-world-game-developm-df8a5ac2/eq-10.png)

The constants 50 and 5 are fixed protocol parameters at

which the respective transformed index equals 50; they are

not official metric bounds or human-calibrated thresholds.

MUSIQ is retained only as an auxiliary diagnostic and does

not enter Sspatial or Qvideo. A missing or invalid mea-

surement among the fixed samples leaves the corresponding

metric unscored, rather than averaging a selected subset or

redistributing its weight. Temporal quality uses all decoded frames at their orig-

inal temporal sampling, with spatial dimensions reduced

proportionally only when the longer side exceeds 512 pix-

els. Farneb ̈ack forward and backward optical flow align For each pair j, ej is the mean abso-

adjacent frames.

lute motion-compensated RGB residual and ℓj is the mean

signed motion-compensated grayscale residual, with pixel

values normalized to 0–1. Residuals use pixels passing the

forward–backward flow-consistency test; when fewer than

25% of pixels qualify, the implementation falls back to in-

bounds pixels, or to unwarped full-frame residuals if those

also cover less than 25%. For a video with L ≥3 frames,

![Equation 11](assets/3agamefactory-gamebench-a-benchmark-for-evaluating-llms-real-world-game-developm-df8a5ac2/eq-11.png)

The temporal score averages the transformed alignment-

error and brightness-residual-change indices:

![Equation 12](assets/3agamefactory-gamebench-a-benchmark-for-evaluating-llms-real-world-game-developm-df8a5ac2/eq-12.png)

The scales 0.05 and 0.02 are fixed protocol parameters. All

adjacent pairs and triples contribute, including suspected

shot transitions. Thus, spatial quality uses the 16 sampled

frames, whereas temporal quality uses the full decoded se-

quence. These temporal measurements assess local tech-

nical stability, separately from action correctness and the

rubric judgments of requirement compliance and semantic

consistency.

**Human motion.** Motion is assessed along three indepen-

dent 1–5 axes. Requirement match checks compliance with

Table 14. Refinement coverage (%). Coverage measures the pro-

portion of applicable checks with definite verdicts, including both

passes and failures.

## Model Debugging Game-feel

## Asset import Texturing

Opus-5.5 99.09 97.42 92.87 97.22

Astra 90.00 90.28 81.35 81.67

Sol-6.1 89.24 81.94 86.36 83.89

Kimi-K3 92.23 94.40 88.84 77.22

GLM-5.3 75.71 78.77 71.58 72.22

the frozen motion task, including applicable constraints on

action phases, limbs, direction, duration and looping. Game

match evaluates rhythm, amplitude, style and readability of

key poses relative to the gameplay, character and scene con-

text. Naturalness and plausibility assesses the visible mo-

tion on the proxy skeleton, including obvious distortions,

contact errors or foot sliding. The comparison covers 275

humanoid motions from 43 games, drawn from 292 re-

quested tasks. The other 17 mechanical, vehicle and prop

tasks fall outside the humanoid protocol and are not scored

as zeros. Each axis uses the same five anchors: 1, clearly unmet;

2, major deficiencies; 3, basically satisfied with visible de-

fects; 4, good with only minor issues; and 5, strongly satis-

fied without obvious issues. Each numerical rating requires

a brief reason and references to the visual evidence actually

inspected; file existence or a generation plan alone does not

establish success. Dedicated motion-evaluation scripts load the exported

motions and assemble frozen task/context metadata and

views of a neutral-adult, 55-joint SMPL-X proxy at 12

evenly spaced time points, including endpoints, from frontal

and side views. The generation agents support motion gen-

eration and skeletal preparation, including rigging and re-

targeting; the three-axis assessment is performed through

the separate evaluation pipeline. Each axis averages only

its scored cases, with missing evidence reported separately;

the axes are not combined.

### 6.6. Refinement Coverage

Table 14 reports coverage for the four dimensions in the

main paper’s refinement results. These are decidability per-

centages, not success rates. Inapplicable categories are ex-

cluded rather than marked UNKNOWN. VFX is assessed

within relevant game-feel checks, not as a fifth aggregate

column.

### 6.7. Additional Modality-Wise Import Analysis

To complement the 3D object import evaluation in the main

paper, we additionally evaluate the import of 3D scenes, au-

dio, motion, and CG video. For each task, all agents re-

ceive the same asset inputs and integration requirements.

Table 15 summarizes the modality-specific evaluation cri-

Table 15. Modality-specific Import evaluation criteria. Asset iden-

tity and trigger timing are assessed against each asset’s task speci-

fication using evidence from the running game.

## Modality

## Evaluation criteria

3D scene In-game images show that an identifiable part of the supplied scene is incorporated into the running game’s environment.

Audio Playback events identify the specified audio asset and show that it is triggered at the required time, supported by recorded audio output.

Motion The specified motion is triggered at the required time and applied to the in-game character. Native gameplay frames show the motion without evident deformation.

CG video Playback events identify the specified video asset and its trigger timing. Visual assessment uses the first observed playback frame and the last frame before natural completion; only the first frame is required for a verified inten-

![Table 16](assets/3agamefactory-gamebench-a-benchmark-for-evaluating-llms-real-world-game-developm-df8a5ac2/table-05.png)

Table 16. Additional modality-wise Import scores (%) on the se-

lected 13-task cohort. Best score in each modality is shown in

![Table 17](assets/3agamefactory-gamebench-a-benchmark-for-evaluating-llms-real-world-game-developm-df8a5ac2/table-06.png)

Table 17. Modality-wise Import coverage (%) on the same 13-task

cohort. Coverage measures checks with known verdicts relative to

all applicable checks, averaged over games.

**Model** **3D scene** **Audio** **Motion** **CG video**

Opus-5.5 91.67 95.83 72.73 93.06

Astra 82.50 83.33 72.50 88.89

Sol-6.1 72.73 95.45 79.17 81.82

Kimi-K3 85.71 44.44 67.74 42.86

GLM-5.3 86.11 83.33 51.84 95.83

teria. Table 16 reports Import scores, and Table 17 reports

coverage.

**Refinement findings.** The additional modality-wise re-

sults extend the main paper’s finding beyond 3D object im-

port: current agents demonstrate multimodal asset-import

capabilities, while correctly configuring the imported as-

sets and connecting them to the intended gameplay remains

challenging. Opus-5.5 achieves the highest scores across

all four additional modalities, whereas the performance of

the other configurations varies by modality. Together, these

results reinforce the importance of project-aware configura-

tion, asset binding, and runtime verification during refine-

ment.

### 6.8. A Worked Evaluation Example

We trace one saved refinement check from its task require-

ment to its final credit, using Astra’s Unity refinement of

G015 (Garden Revival). The same check appears in Fig-

ure 6(a). The descriptions below translate and abridge the

saved task, plan and judgment while retaining their identi-

fiers and observations.

**Task requirement and frozen check.** The refinement

task requires the exploration HUD to update the current ob-

jective. Check G015.GF.0053.simple v1 tests this by

completing an exploration goal that advances the stage and

checking that the HUD names the actual next objective. Its

frozen standard requires a HUD view before completion and

another after completion, with the completion event where

needed. Basic counterexamples include a stale objective, an

incorrect or skipped next objective, and an absent objective.

Thus, showing an objective label alone does not satisfy the

check; its content must follow the gameplay transition.

## Source inspection and

**planned** **interaction.** The

saved source judgment cites the state-dependent ob-

jective selection in GardenGame.cs and its display

in GardenUI.cs. The planner then constructs a

normal-input route to the dash ability node. In the saved

unlock and use dash probe, the player returns toward

the node using A for 1000 ms, interacts using E for 60 ms,

and leaves 1400 ms for the acquisition presentation and

subsequent HUD to become visible. The plan also includes

later traversal probes that exercise objective changes.

These durations specify this project’s test procedure; the

observations recorded during execution determine whether

the check is met.

**Recorded evidence.** Table 18 lists the cited observations

from take 1. Frames 62 and 67 establish the before/after

objective change around acquisition; frame 63 supplies the

intervening acquisition cue. Frames 85 and 86 provide

a further transition when the fissure is crossed. The evi-

dence therefore links the displayed instruction to observed

progress rather than to the planner’s expected observations.

**Judgment** **and** **credit.** The saved verdict marks

source existence as `EXISTS`, basic function

as `NORMAL`, and result outcome as `ACHIEVED`. It

identifies FRAME:T1:00067 as the result frame and cites

the surrounding frames as context. The recorded score

assigns this check a credit of 1.0. This is a check-level

result for objective guidance; it does not establish that the

entire game or every requested mechanic is complete.

Table 18. Saved runtime evidence for the G015 HUD-update

check. Frame numbers refer to take 1. Figure 6(a) shows the ac-

quisition transition.

## Frame

## Recorded observation

62 HUD: “Find the DASH pod in Flowerbeds”; abilities remain locked.

63 Acquisition presentation: “MODULE SYNCHRO- NIZED: DASH”.

67 Exploration HUD: “Cross the 4 m fissure with SHIFT”; DASH is owned.

85 The HUD still requests the fissure crossing before completion.

86 The player dashes across the fissure; the next objective becomes “Find the DOUBLE JUMP pod in Hanging Vines”.

### 6.9. Evaluation Prompts and Structured Outputs

The following excerpts document the actual planner and

judge calls for the worked refinement example. They show

the constraints and selected output fields; project-specific

context, other checks and auxiliary fields are omitted for

space. English prompt excerpts are reproduced from the

saved calls, while the refinement scoring instructions are

summarized in English. These excerpts describe refine-

ment evaluation; the white-box Mechanic Completeness

and Gameness protocols retain their own frozen checks.

**Planner instructions.** The planner receives the supplied

project, task requirements, target checks, engine entry and

recording budget. The saved invocation instructs it:

Read the project source and input/requirement.txt

(read-only). Return ONE plan that tries to observe as

many TARGETS below as the game actually allows,

using only normal player input.

Rules: never call game functions, edit state, or invent

controls; use only inputs the code really reads.

A partial plan is acceptable — leave a target out rather

than fabricate a way to reach it.

Each probe lists the criterion ids it is meant to make

observable.

For this Unity take, the call specifies a 300000 ms game-

play budget, an initial recorder wait of 1800 ms, and timed

native input or mouse steps with empty watchers. Each step

includes a purpose and expected observation. A selected

fragment of the returned plan is:

{ "engine": "unity3d", "max\_duration\_ms": 300000, "probes": \[{ "id": "unlock\_and\_use\_dash",

"criterion\_ids": \[ "G015.GF.0053.simple\_v1" \], "steps": \[{ "id": "unlock\_dash", "kind": "input", "key": "e", "duration\_ms": 60 }\] }\]

}

The full saved probe also targets a dash-mechanic check and

includes approach, presentation and dash steps. The frag-

ment retains only the HUD-check identifier and interaction

step to illustrate the field structure.

**Judge instructions.** The judge receives the frozen checks

and standards, source/document evidence, recorded runtime

channels and indexed visual evidence. Its saved invocation

explicitly separates observations from expectations:

Do not infer a frame observation from captions or ac-

tion expectations. If the attachments cannot be seen,

report HARNESS ERROR.

REQUIREMENTS is context only, never proof. DOC:

files are declarations; implementation needs SRC:.

Tiered checks: fill source existence / basic function

/ result outcome independently; claim only what the

cited evidence shows; exact timings, distances and

numbers are diagnostics, not gates.

The refinement instructions assign the highest supported

level: 0.1 for a source implementation connected to game-

play, 0.5 for observed basic functionality on the correct tar-

get without a known basic bug, and 1 for the demonstrated

intended outcome. An observed wrong result or basic bug

requires a counterexample. Insufficient evidence must not

be converted into an invented observation. Citations use

evidence identifiers with 1-based line numbers for text and

line 0 for images. The following selected fields reproduce

the saved HUD-check verdict:

"G015.GF.0053.simple\_v1": { "source\_existence": { "status": "EXISTS" }, "basic\_function": { "status": "NORMAL" }, "result\_outcome": { "status": "ACHIEVED", "result\_frame\_id": "FRAME:T1:00067", "frame\_assessment": "clear\_intended\_result" }

}

The complete verdict additionally records evidence obser-

vations, source line references, reasons, counterexamples

where applicable and validation fields. The evaluation code

checks evidence references against the supplied packet be-

fore calculating credit. Unsupported citations withdraw the

affected level; the resulting valid verdict is then scored

using the separate aggregation and coverage rules in Sec-

tion 6.2.

### 6.10. Rubric-Grounded Runtime Examples

Figure 6 pairs six refinement checks with their rubric

requirements and recorded runtime evidence across four

agents and six games. The saved outcomes comprise two

passes, two partial results and two failures. These outcomes

refer to individual checks: a partial result denotes partial

fulfillment of the requirement, with a credit of 0.5, rather

than full realization. The examples cover objective guid-

ance, service estimates, reload feedback, dressing feedback,

possession indicators and motion integration.

**Evaluation procedure.** Each delivered project is evalu-

ated in an isolated copy against the task requirements, ref-

erence materials and frozen rubric. Source inspection lo-

cates the relevant implementation, scene and native entry

points. The planner maps rubric items to executable tests,

specifying their preconditions, player inputs and expected

observations. Engine adapters launch the project and exe-

cute the planned inputs through the running game, retaining

rendered frames and available game-state, event and run-

time logs. Evidence is linked to the corresponding check

identifiers; temporal requirements are assessed using suc-

cessive frames rather than a single still image. Sol 6.1

judges these materials against each frozen requirement and

returns a structured verdict with supporting evidence refer-

ences.

**Check-level scoring.** The highest supported level is re-

tained: 0.1 for an implemented and connected source path,

0.5 for observed basic functionality on the correct target

without a known basic bug, and 1 for a demonstrated in-

tended result. A confirmed missing implementation or re-

produced basic bug receives 0; checks without a valid, de-

cidable judgment remain UNKNOWN. In Figure 6, both

partial examples receive 0.5: ammunition refill or dress-

ing works, while the complete requested presentation is

not demonstrated. Dimension scores and coverage are then

computed separately using the aggregation rules above.

### 6.11. Observed Asset-Integration Failures

**Scope and evidence.** The refinement study covers 13

large-tier Unity and Unreal Engine tasks across five mod-

els. Saved project diagnostics and engine captures provide

qualitative examples of asset integration problems. Import-

presence checks and visual inspection address different as-

pects of integration: finding an asset in a project does not

establish correct placeholder replacement, skeleton binding

or material rendering. Visual captures show the observed

appearance, while identifying the underlying cause may re-

quire additional inspection.

**Qualitative examples.** Figure 7 presents five examples

from four models, showing overlapping or misaligned bod-

ies, T-pose-like stances, inverted riders, retained primitive

placeholders, and missing textures or materials. Multiple

visible issues may occur in the same game.

Figure 6. Rubric-grounded refinement runtime examples. Pass: (a) the HUD updates to the next objective and (d) the service duration

is shown before confirmation. Partial (partially achieved, not fully realized): (b) ammunition refill works, but the full three-action reload

sequence is not demonstrated; (e) dressing and the pants-count update work, but the required progressive marker transition is not demon-

strated. Fail: (c) the possession halo marks a player other than the ball carrier and (f) the scholar retains a T-pose-like stance during the

required idle animation. Labels follow saved check-level credits of 1, 0.5 and 0. Red boxes locate relevant evidence; detail panels show

crops or successive frames. Rubric text is abridged and translated, and personal identifiers are masked.

Figure 7. Qualitative refinement integration anomalies. (a) GLM, G060: overlapping and misaligned character bodies. (b) Opus, G020: a

T-pose-like stance. (c) Sol, G060: an inverted rider. (d) Astra, G008: retained primitive placeholder geometry. (e) GLM, G060: missing

textures and materials. Panels (a)–(d) show crops of recorded runtime frames; panel (e) compares the original asset with its in-engine

capture.
