---
title: "Gamer: A Generalist Vision-Language-Action Foundation Model for Long-Horizon Real-Time Game Agent"
source: "Hugging Face Daily & Monthly Papers"
source_id: "huggingface-papers"
category: "paper"
url: "https://arxiv.org/pdf/2611.18397"
author: ""
published: "2026"
fetched_at: "2026-12-17T10:21:09+00:00"
tags: []
---

# Gamer: A Generalist Vision-Language-Action Foundation Model for Long-Horizon Real-Time Game Agent

_Original: https://arxiv.org/pdf/2611.18397_

**See Contributions section for a full author list**

## Abstract

We introduce Gamer, a generalist agent framework built for long-horizon tasks in complex interactive environments. Its end-to-end architecture combines perception, memory management, and multi-step reasoning. A shared training and deployment pipeline supports interaction with both conventional 2D graphical interfaces and complex 3D simulated worlds. We first continue pre-training on a dataset constructed from tens of thousands of hours of device-level keyboard and mouse interaction. These trajectories span simulated games and embodied environments, allowing the model to learn environmental dynamics across both physical and virtual domains. Sparsethinking instruction tuning then substantially reduces redundant computation while preserving the reasoning needed for complex decisions. We train the policy for long-horizon interaction with a stable multi-turn reinforcement learning method that addresses finite context windows, accumulated rollout errors, and sparse rewards. For real-time interaction, a cloud–edge inference engine serves numerous simulated game environments concurrently, supports unbounded-context execution, and keeps online inference latency low. Across multiple challenging 3D open-world games, Gamer demonstrates solid generalization and operational efficiency comparable to skilled players. It also achieves competitive results on a range of conventional 2D game benchmarks. These results suggest that even repetitive keyboard and mouse trajectories can support substantial gains from scaling data and learning algorithms. Training on these trajectories helps Gamer learn complex skills more steadily in environments with both physical and digital properties. This approach offers a path toward generalist agents that can interact across digital and physical worlds.

**Corresponding:** yinhe.zheng@mihoyo.com, xiaoboxia@ustc.edu.cn, sqren@ustc.edu.cn

**Project Page:** https://mihoyo-gamer.github.io/

## 1 Introduction

Multimodal large language models (MLLMs) \[2, 7, 8, 14, 28, 49\] are rapidly evolving from static input processors into interactive agents that can operate in digital and physical environments. In particular, vision-language-action (VLA) models \[27, 32, 50, 62\] offer a promising path toward embodied artificial general intelligence. However, high trial-and-error costs and the lack of environmental controllability significantly hinder both the evaluation and algorithm scaling of real-world physical agents.

Modern large-scale games \[4, 12, 26, 36, 51, 63–65\] provide an ideal testbed for developing generalist VLA agents and studying their scaling behaviors because they combine realistic complexity with rigorous experimental control. Compared with traditional 2D games, web interfaces, and simplified simulators, contemporary games

## Open-world RPG

## Turn-based RPG

## Action RPG

## Battle Royale

## Genshin Impact

## Honkai: Star Rail

## Zenless Zone Zero

## PUBG

## Survival & Exploration

## Farming & Life Simulation

## Crafting & Automation

## Action RPG

## Raft

## Stardew Valley

## Satisfactory

## Monster Hunter Wilds

## Arena Shooter

## Roguelike Platformer

**A Generalist Game Agent for Diverse Games**

## Task instruction I

**Game control rules** B

## Observation

## Unified game-playing model

## Brotato

## Skul

## Cooperative Climbing

## Exploration & Platforming

Short-term History Ht

Long-term Memory Mt

## Screen observation

## Continuous interaction

## PEAK

**Ori and the Will of the Wisps**

## Survival Roguelike

## Physics Platformer

## Survival & Exploration

## Open-world Adventure

## Vampire Survivors

## Super Bunny Man

## Grounded

**Spider-Man 2**

## Real-time Strategy

## Cooperative Shooter

## Renovation Simulation

## Cleaning Simulation

## Age of Empires II: DE

**Helldivers 2**

**House Flipper 2**

## PowerWash Simulator

## Multiplayer Battle Arena

## Sandbox & Survival

## Sandbox & Survival

## Open-world Survival RPG

**Dota 2**

## Minecraft

## Terraria

## Palworld

## Open-world RPG

## Open-world RPG

## Open-world Action

## Open-world Adventure

## Hogwarts Legacy

**Cyberpunk 2077**

## GTA V

## Assassin’s Creed Syndicate

## Battle Royale

## First-person Shooter

## Action

## Apex Legends

## DOOM Eternal

W

## Battle Royale

## Tactical Shooter

A S D

at

Reasoning

rt

Keyboard + Mouse

## Fortnite

**Counter-Strike 2**

## Vehicle Sports

## Open-world Racing

## Open-world Racing

## Open-world Racing

## Rocket League

**Forza Horizon 5**

## Need for Speed

## Need for Speed: Most Wanted

## Farming & Exploration

## Driving Simulation

## Sandbox & Survival

## Sandbox Simulation

## Slime Rancher

**Euro Truck Simulator 2**

## Core Keeper

## Goat Simulator

**Figure 1** **Overview of Gamer.** A generalist game agent framework operates across a broad range of visually and mechanically diverse games. At each step, the agent uses the current screen, task context, recent interaction history, long-term memory, and reasoning to generate native keyboard and mouse actions in real time. The agent interacts continuously through this loop. Cross-game training, multi-level supervision, and persistent memory support transferable control and sustained task execution.

require agents to parse complex visual scenes, navigate intricate 3D layouts, and advance multi-stage quests. Agents must continually make strategic decisions and manage resources under partial observability and delayed feedback, all through fine-grained, low-level keyboard and mouse actions. Tasks may last hours or longer, requiring reliable memory, planning, and decision-making throughout. Such environments therefore serve as an uncompromising benchmark for coordinating perception, reasoning, memory, and control.

*Honkai: Star Rail* (HSR) exemplifies this setting by condensing these demands into a continuously evolving game environment. Its gameplay combines narrative-driven exploration across diverse regions with turn-based combat, squad management, resource allocation, and multi-level UI operation. This environment features nested objectives and long-term progression that challenge an agent’s cross-task generalization, long-term memory, and closed-loop execution. Developing agents in this system compels MLLMs to transition from passive visual understanding to sustained, proactive interaction. Mastering such challenges paves a concrete pathway toward generalist agents capable of operating across both complex digital worlds and embodied physical environments. As illustrated in Figure 1, Gamer is designed to operate across visually and mechanically diverse environments via a single screen-to-action interface.

Although games have long served as standard testbeds for AI, extending these successes to modern, complex games remains challenging. With domain-specific policy optimization, prior agents have matched or exceeded human performance in benchmarks such as Atari \[31\], Minecraft \[12\], and StarCraft \[47\]. However, these methods typically use privileged internal states, tailored action spaces, or dedicated APIs, which generalize poorly beyond their narrow training domains. As summarized in Table 1, existing game agents differ substantially in their training recipes, game coverage, and real-time execution capabilities. Because modern games rarely expose internal states or dedicated interaction APIs, a true generalist agent should operate like a human player \[37, 45, 55\]: perceiving the world through raw visual pixels and acting through standard keyboard-and-mouse interfaces. Unifying transferable control, long-horizon decision-making, and non-invasive execution within a single generalist model remains largely unaddressed.

Unlike static benchmarks, dynamic game environments evolve continuously while an agent observes, reasons, and acts. Therefore, real-time interaction introduces a critical system bottleneck. Conventional inference

Method Initialization Training Recipe Training Data Real-Time Open-Source

✓ ✓ VPT From scratch BC + RL Minecraft ✓ ✓ Open-P2P From scratch BC Diverse ✗ ✓ NitroGen From scratch BC Diverse ✗ ✗ Game-TARS Seed-VL-1.5 CPT + SFT Diverse ✓ ✗ Lumine Qwen2-VL CPT + SFT Genshin Impact ✗ ✗ SIMA 2 Gemini 2.5 Pro + Flash-Lite SFT + RL Diverse

✓ ✓\* **Gamer (Ours)** Qwen3.5/Qwen3-VL CPT + SFT + RL Diverse

\*For Gamer, we release our inference engine and the checkpoints used in the CPT scaling study. For data security reasons, we do not release Honkai: Star Rail data or any model checkpoints trained or fine-tuned on such data.

**Table 1** Comparison between Gamer and other representative game agents in terms of model initialization, training recipe, training data, real-time inference, and open-source availability. Here, BC, SFT, CPT, and RL denote behavior cloning, supervised fine-tuning, continued pre-training, and reinforcement learning, respectively.

engines introduce high inference latency, causing actions to be executed after the observed game state has changed. Over long trajectories, these delays can lead to control errors, unnecessary interactions, and early failures. This latency penalty also affects online reinforcement learning (RL): delayed rollouts not only inflate wall-clock collection times but also dilute the quality of policy feedback. Consequently, real-time inference is not merely a deployment requirement, but an important part of effective online learning.

To address these challenges, we present Gamer, a scalable generalist agent framework for complex interactive games. Gamer observes raw screen pixels and executes native keyboard and mouse controls. This unified device-level interface enables non-invasive interaction across diverse environments, eliminating reliance on game-specific APIs or customized action spaces. We first conduct continued pre-training (CPT) on thousands of hours of multi-source gameplay trajectories and map heterogeneous control formats into a unified keyboardand-mouse representation to establish a transferable control prior. A scalable data-construction pipeline is built to transform raw gameplay trajectories into multi-level instruction data. Using LLM-assisted annotation, the pipeline adds task instructions, reasoning at critical decisions, and memory summaries while preserving the original observation-action sequences. We produce over a thousand hours of instruction data covering local operations, intermediate subgoals, and complete tasks. We leverage this corpus for sparse-thinking instruction tuning, enabling the policy to organize executable behavior around long-horizon objectives while retaining task-relevant memory. Finally, we introduce Temporal-Aware Group Relative Policy Optimization (TA-GRPO) to further optimize the game policy through online environment feedback and address accumulated execution errors and sparse rewards over extended interactions.

We support large-scale training and real-time deployment through a unified training, evaluation, and inference infrastructure. We extend Verl \[44\] to support CPT, SFT, and online RL within a shared training framework, with self-developed Streaming-vLLM serving as the inference engine for interactive evaluation and rollout generation. Streaming-vLLM combines stateful KV-cache reuse, architecture-aware execution, FSM-guided speculative decoding with BF16 verification, and streaming action dispatch to reduce inference latency. Equipped with a sandbox supporting concurrent game instances and a data pipeline that collects trajectories and identifies failures, this system enables iterative policy improvement under real-time interaction constraints. Gamer demonstrates solid generalization and operational efficiency comparable to skilled human players on several challenging 3D game tasks and achieves competitive performance on a range of traditional 2D game benchmarks in real-time. These results demonstrate that a unified keyboard-and-mouse action space which is coupled with cross-domain trajectory scaling and real-time online learning can offer a viable pathway toward generalist interactive agents.

We make the following contributions:

- **A generalist agent framework for complex games.** Gamer interacts with complex game environments non-invasively, using screen images as input and standard keyboard and mouse operations as a unified action space. We demonstrate how learning in this shared action space generalizes across diverse game.

- **A scalable pipeline for long-horizon instruction data construction.** We develop a pipeline that transforms multi-source and multi-format gameplay trajectories into instruction data. Through LLM-assisted annotation and quality validation, the pipeline enriches recorded interactions with task instructions, reasoning at critical decisions, and persistent memory summaries. Applied to tens of thousands of hours of gameplay data, it produces over a thousand hours of high-quality instruction data spanning operations, subgoals, and complete quests, providing supervision for long-horizon reasoning and control.

- **Stable and scalable training, evaluation, and real-time inference.** We extend Verl into a unified training and evaluation framework spanning CPT, SFT, and TA-GRPO and introduce Streaming-vLLM to support efficient online rollouts and deployment. Our RL approach optimizes memory-linked trajectory segments using verifiable environment feedback at scale.

- **Strong empirical results.** Gamer demonstrates solid generalization and operational efficiency comparable to skilled human players on challenging 3D commercial game tasks, and achieves competitive performance on several traditional 2D game benchmarks. These results support its potential for industrial-scale deployment.

## 2 Continued Pre-Training for Cross-Game Control

Games differ in world, mechanics, and objectives, but most games share a unified device-level interface: screen observations and native keyboard and mouse inputs. As shown in Figure 2, CPT adapts a pretrained multimodal model to this interface and learns transferable control from trajectories collected across environments. We first unify action representations across games and reduce biases caused by key frequencies and repeated control states. We then summarize findings from GameScaling \[62\] on how model capacity, gameplay data, and game composition affect control learning and cross-game generalization.

*Random Key Remapping* *A/D  left/right*

γ0 γ1

γ0 γ1

*D/A  left/right*

## Gamer

## key function description:

## W

- **A/D** - **move left/right**

## D S

## A

*Repeat-aware Loss Decay*

*Sys*

0 \< γ\< 1

*Vis*

## W

## D S

## A

*Act*

**Figure 2 CPT for unified keyboard-mouse control.** Synchronized gameplay observations and device events are training stages.

mapped to a shared action representation. Random key remapping reduces reliance on key identity, while repeat-aware loss decay reweights temporally persistent actions. The resulting control prior is used by the subsequent task-conditioned

### 2.1 Unified Observation-Action Representation

Training across games requires a common action format that preserves the meaning of each game’s controls. We represent each gameplay trajectory as interleaved screen observations and native keyboard-mouse actions. For each game, a control specification B maps physical inputs to their logical functions:

![Equation 1](assets/gamer-a-generalist-vision-language-action-foundation-model-for-long-horizon-real-28b6bed2/eq-01.png)

where ki is a keyboard key or mouse button and di describes its in-game function. We include this specification in the policy input so that the model can interpret the shared input vocabulary using the target game’s controls.

## Unified Keyboard-Mouse Action Serialization

\<|action\_start|\> ∆Pt ; K1 ; K2 ; K3 ; K4 ; K5 ; K6 \<|action\_end|\>

**Figure 3 Serialized device-level action.** For each observation interval, the policy predicts accumulated mouse movement and six sequential sets of active keys and buttons.

Following previous works \[45, 55\], we decouple visual decision making from low-level action execution. Observations are sampled every 200 ms (5 Hz), and each observation interval is divided into six keyboardmouse action blocks. Let Et denote as the set of mouse movement events in interval t, where each event is represented by {(δxi, δyi, δzi)}, corresponding to horizontal movement, vertical movement, and scrolling, respectively. We define the action for interval t as

![Equation 2](assets/gamer-a-generalist-vision-language-action-foundation-model-for-long-horizon-real-28b6bed2/eq-02.png)

![Equation 3](assets/gamer-a-generalist-vision-language-action-foundation-model-for-long-horizon-real-28b6bed2/eq-03.png)

where ∆Pt is the accumulated mouse movement in the interval t, and Kt,j (j = 1, . . . , 6) is the set of keyboard keys and mouse buttons pressed in action block j. We show more details of the action format in Figure 3. Each block lasts approximately 33 ms, yielding a 30 Hz action rate. Keys and buttons shared by consecutive blocks remain pressed, while those absent from the next block are released. This representation supports held movement, brief taps, dragging, and simultaneous input combinations without increasing the visual observation rate. Actions are serialized using the pretrained language model’s output vocabulary, without an additional output head.

Given B and a recent interaction history Ht containing the current observation and preceding observation-action pairs, the policy autoregressively generates an output sequence yt = \[rt, at\]:

![Equation 4](assets/gamer-a-generalist-vision-language-action-foundation-model-for-long-horizon-real-28b6bed2/eq-04.png)

![Equation 5](assets/gamer-a-generalist-vision-language-action-foundation-model-for-long-horizon-real-28b6bed2/eq-05.png)

where rt is an optional reasoning sequence preceding the executable action at, and yt,j is the j-th output token. For a small fraction of CPT turns, rt contains retrospective reasoning annotated from the observation and recorded action. These annotations preserve the backbone’s optional reason-then-act format without changing the action targets. The same executable action representation is retained during SFT, online RL, and deployment.

### 2.2 Trajectory Debiasing and Temporal Reweighting

Gameplay data exhibit two biases that can limit transferable control learning. Uneven key frequencies encourage the model to associate actions with specific inputs rather than their functions, while long runs of repeated actions can dominate the token-level supervision. We address these biases with random key remapping and repeat-aware loss decay, respectively.

For each trajectory, we sample a random bijection σ : Kbind →Kbind over rebindable *Random key remapping.* keys. Inputs with fixed semantics remain unchanged. The same mapping is applied to the control specification and the actions:

![Equation 6](assets/gamer-a-generalist-vision-language-action-foundation-model-for-long-horizon-real-28b6bed2/eq-06.png)

Historical actions are remapped consistently to obtain Hσ t, whereas visual observations and mouse displacements remain unchanged. The policy is trained to predict aσ t∼πθ(aσ t| Bσ, Hσ t). The mapping remains fixed within a trajectory, preserving its control semantics while reducing shortcuts based on frequent key identities.

More than 85% of the action steps in our interaction data repeat the preceding *Repeat-aware loss decay.* action, which is common in gameplay since players often hold the same inputs across multiple time steps to perform sustained behaviors such as moving or waiting. These repetitions record how long such behaviors last, so we retain the full trajectories while reducing the contribution of prolonged repetitions. Following the decaying-loss formulation in Game-TARS \[55\], we down-weight consecutive repeated actions. Specifically, the action-token component of the CPT objective we used is

![Equation 7](assets/gamer-a-generalist-vision-language-action-foundation-model-for-long-horizon-real-28b6bed2/eq-07.png)

![Equation 8](assets/gamer-a-generalist-vision-language-action-foundation-model-for-long-horizon-real-28b6bed2/eq-08.png)

where nt counts consecutive repetitions of the current action and resets to 1 whenever the action changes. We use γ = 0.9 and omit the remapping superscript for clarity. When present, retrospective reasoning tokens are additionally supervised as part of the same autoregressive response. Eq. (4) specifies the reweighting applied to action tokens, not the full mixed-token objective.

A newly issued action receives full weight, while successive repetitions contribute progressively less. This preserves action duration while emphasizing behavior transitions, such as stopping, turning, and interacting. Random key remapping discourages reliance on key identity, while repeat-aware decay shifts supervision toward changes in behavior.

The CPT objective combines the reweighted action-token loss with a standard autoregressive loss for the optional reasoning tokens:

![Equation 9](assets/gamer-a-generalist-vision-language-action-foundation-model-for-long-horizon-real-28b6bed2/eq-09.png)

![Equation 10](assets/gamer-a-generalist-vision-language-action-foundation-model-for-long-horizon-real-28b6bed2/eq-10.png)

![Equation 11](assets/gamer-a-generalist-vision-language-action-foundation-model-for-long-horizon-real-28b6bed2/eq-11.png)

Here, rt = ∅for turns without reasoning, so the corresponding reasoning loss is zero. The repeat-aware weight ωt is applied only to action tokens. For clarity, we omit the remapping superscript; when key remapping is applied, the control specification, interaction history, and action targets are remapped consistently.

### 2.3 Scaling Laws and Cross-Game Generalization

Although a shared control interface makes cross-game CPT possible, the benefits of additional gameplay data depend on how well the training data cover the target environment. GameScaling \[62\] examines this dependence by varying model size, gameplay budget, and game composition. We summarize its findings here to contextualize Gamer’s CPT stage.

To characterize these effects, a composition-aware scaling relation based on D-CPT Law \[39\] is adopted. Let N be model size, D the gameplay budget in hours, and q ∈\[0, 1\] the proportion of gameplay relevant to a specified validation distribution. The validation loss is modeled as

![Equation 12](assets/gamer-a-generalist-vision-language-action-foundation-model-for-long-horizon-real-28b6bed2/eq-12.png)

where E, CN, CD, Cq, a, b, c, and η are fitted variables. The small constant ϵ \> 0 keeps the expression finite when the target game’s share is zero. In view of the widespread use of Minecraft in prior work \[12, 55\], Gamescaling \[62\] varies its proportion in the gameplay mixture to study the effect of data composition. We use q = wMC for Minecraft validation and q = 1 −wMC for validation over the remaining training-game distribution, where wMC is the Minecraft fraction of the gameplay mixture.

The data term describes how validation loss changes with the gameplay budget, and the final term captures differences between data mixtures. The scaling relation fits the training-game distributions and supports held-out prediction within the measured range. However, distant unseen games do not exhibit sustained gains from additional CPT data. Sec. 8.2 provides the controlled study and its empirical limits. CPT thus provides transferable control, while more distant worlds and longer tasks motivate additional task-conditioned supervision and online interaction.

## 3 Supervised Fine-Tuning for Sparse Reasoning and Cross-Context Memory

CPT learns transferable action control from visual observations, while supervised fine-tuning (SFT) teaches the model to follow explicit task objectives. We train on tasks at different difficulty levels, from local operations and intermediate subgoals to complete objectives, with reasoning and memory summaries at key decision points. The need for reasoning is inherently sparse in long-horizon gameplay. Routine movement and repeated attacks favor direct action, while route failures, target switches, and resource decisions often require replanning. Gamer therefore uses a single autoregressive policy to alternate between direct control, sparse reasoning, and memory updates. Persistent summaries carry task state across context boundaries. Figure 4 illustrates how adaptive reasoning and memory compaction are integrated into an interaction sequence.

*Context Memory Compaction* *Adaptive Think*

## Gamer

## 1. I need to go to the NPC ahead 2. press the F key to

## key function description:

- **A/D** - **move left/right**

**interact…**

## \<think\>\<\\think\> or

*Sys*

## \<think\>...\<\\think\>

*Mem*

*Vis*

*Think*

**I have finished …, next** **plan is to turn left** **and go to the next** **mission.**

## W

## D S

## A

*Act*

**Figure 4 Sparse reasoning and cross-context memory in supervised fine-tuning.** The shared autoregressive policy integrates visual observations, task memory, optional reasoning, and executable keyboard-mouse actions. Context memory compaction preserves task progress across long interactions, while adaptive reasoning allows the policy to act directly at routine steps and generate explicit reasoning when needed.

### 3.1 Multi-level Task Conditioning and Sparse Reasoning

SFT retains the control specification B and recent interaction history Ht introduced during CPT, and additionally conditions the policy on a task instruction I and long-term memory Mt. The resulting context is

![Equation 13](assets/gamer-a-generalist-vision-language-action-foundation-model-for-long-horizon-real-28b6bed2/eq-13.png)

where Ht contains the current observation together with recent observations, actions, and previously generated reasoning. To expose the policy to task structure at different temporal scales, the instruction I is instantiated at three difficulty levels:

![Equation 14](assets/gamer-a-generalist-vision-language-action-foundation-model-for-long-horizon-real-28b6bed2/eq-14.png)

in which Iop, Isub, and Itaskcorrespond to local operations, intermediate subgoals, and complete tasks, respectively. Training data at all three levels use the same observation–action interface and are used to train a single policy that produces executable keyboard and mouse actions.

At each interaction step, the model first generates an optional reasoning sequence rt and then produces the executable action at. Their joint distribution follows the autoregressive generation order:

![Equation 15](assets/gamer-a-generalist-vision-language-action-foundation-model-for-long-horizon-real-28b6bed2/eq-15.png)

The reasoning sequence takes one of three forms:

![Equation 16](assets/gamer-a-generalist-vision-language-action-foundation-model-for-long-horizon-real-28b6bed2/eq-16.png)

when rt = ∅, πθ(at | B, I, Mt, Ht, rt) naturally simplifies to πθ(at | B, I, Mt, Ht). rcur denotes reasoning for t the current decision and rmem denotes a memory summary for future contexts. At routine control steps, t the model sets rt = ∅and generates an action directly. At decision-critical or memory-update steps, the model generates reasoning before the action. Current reasoning captures immediate judgment, next subgoal, or short-term plan, such as revising a route, selecting an interaction target, or switching combat strategy. Memory summaries, by contrast, retain information needed beyond the current context, including task progress, important locations, resource states, failed attempts, and remaining plans. The policy learns when to generate reasoning within the same autoregressive process, without a separate classifier or routing head. Here, rt refers only to the explicitly supervised reasoning text generated by the policy and does not characterize all latent computation within the model.

SFT trains current reasoning, memory summaries, and executable actions within the same autoregressive output space. Let

![Equation 17](assets/gamer-a-generalist-vision-language-action-foundation-model-for-long-horizon-real-28b6bed2/eq-17.png)

denote the complete output sequence at step t, and let yt,\<j denote the generated prefix before its j-th token. The SFT objective is

![Equation 18](assets/gamer-a-generalist-vision-language-action-foundation-model-for-long-horizon-real-28b6bed2/eq-18.png)

![Equation 19](assets/gamer-a-generalist-vision-language-action-foundation-model-for-long-horizon-real-28b6bed2/eq-19.png)

The objective uses the same token-level autoregressive formulation as CPT, with the target extended from the action at to the reasoning-action sequence \[rt, at\]. It also introduces the task instruction I and long-term memory Mt into the conditioning context.

### 3.2 Summary-Based Cross-Context Memory

Long-horizon tasks require the agent to retain relevant information after earlier observations and actions leave the active context. We update long-term memory Mt when the task changes stage, a subgoal is completed, or older interactions are about to leave the active context. Consider a memory-update step in which the short-term history Ht is partitioned as

![Equation 20](assets/gamer-a-generalist-vision-language-action-foundation-model-for-long-horizon-real-28b6bed2/eq-20.png)

contains earlier interactions that will leave the active context, Hkeep where Hold contains recent interactions t t that remain directly accessible, and ⊕denotes temporal concatenation.

![Equation 21](assets/gamer-a-generalist-vision-language-action-foundation-model-for-long-horizon-real-28b6bed2/eq-21.png)

Before is discarded, the model generates a memory summary from the complete information currently available. The long-term memory and short-term history are then updated as

![Equation 22](assets/gamer-a-generalist-vision-language-action-foundation-model-for-long-horizon-real-28b6bed2/eq-22.png)

![Equation 23](assets/gamer-a-generalist-vision-language-action-foundation-model-for-long-horizon-real-28b6bed2/eq-23.png)

Here, M+ tand H+ tdenote the updated long-term memory and short-term history. denotes the portion of the previous memory retained after reserving space for the new summary. When the memory budget is exceeded, the oldest complete summaries are removed in temporal order.

The update preserves overall task progress in memory and recent interaction details in the active history. Task-relevant information contained in Hold is carried forward through rmem , while fine-grained recent evidence remains directly accessible in Hkeep . When memory is updated at a task boundary without context eviction, = ∅and Hkeep we set Hold = Ht.

t t t t t

A memory-update step remains an ordinary interaction step. After generating rmem , the policy still produces the corresponding executable action at. Memory generation remains part of the reasoning–action process, allowing closed-loop control to continue without help from another memory model. During training, each step uses only the information that would be available at inference time. Each memory summary is generated only from interactions available at the corresponding update point. Subsequent trajectory segments are conditioned on the updated memory together with the retained recent history. The policy thus learns to continue a task after parts of its interaction history are no longer directly accessible.

t

*Game Environment*

*Verify*

*Reward*

*Sys* *Mem* *Act* *Vis*

*New Mem*

*Long-Horizon Action Trajectory* *w/o Memory Compaction*

## RL (OOM !)

β0 β1 β2

*Segment 1* *Segment 3* *Segment 2* *R1* *R2* *R3*

## RL (Success !)

*reward discount* β 0 \< β\< 1

*Long-Horizon Action Trajectory w/ Memory Compaction and Smooth Credit Assignment*

*Verify*

*Game Environment*

## reward propagation

*Reward*

*Segment-Level Reward (R1, R2 and R3)*

**Figure 5 Memory-linked long-horizon optimization with TA-GRPO**. A long interaction may exceed the model’s context budget (top). Memory compaction divides online rollouts into finite segments whose task states remain connected by generated summaries (bottom). Segments at corresponding stages are compared using environmentverifiable outcomes, and temporal credit assignment distributes their group-relative advantage across decisions. The figure is schematic, and model execution uses the real-time serving backend in Sec. 5.

## 4 Temporal-Aware GRPO for Long-Horizon Policy Optimization

CPT and SFT provide cross-game control and task-following capabilities, while online RL improves the policy on states encountered during its own interactions. Online RL in real-time games faces two challenges: long interactions can exceed the model’s context window, and delayed model responses can change the environment transitions observed during rollout collection. We address the first using Temporal-Aware GRPO (TA-GRPO) and the second using the shared Streaming-vLLM infrastructure (Sec. 5). Together, they enable policy optimization over long sequences of real-time keyboard and mouse interaction.

As illustrated in Figure 5, TA-GRPO divides long rollouts into finite segments linked by the same memory compaction mechanism used during SFT. It scores segments from separate rollouts of the same task using verifiable outcomes and assigns group-relative advantages \[43\] to the decisions within each segment. The policy can therefore learn from long interactions without fitting a full trajectory into one context or repeatedly restoring an intermediate game state. The policy retains the same input and output format, generating reasoning, memory updates, and executable actions as needed.

### 4.1 Memory-Linked Rollouts

For a task instruction I, the old policy πθold samples G long-horizon rollouts from the same task condition. Memory compaction partitions rollout g into Jg consecutive segments τg,1, . . . , τg,Jg, each containing Tg,m interaction steps. At step t of segment m, the policy receives xg,m,t = (B, I, Mg,m,t, Hg,m,t) and generates yg,m,t = (rg,m,t, ag,m,t). The memory produced at a segment boundary carries completed objectives, failures, and remaining plans into subsequent segments. Earlier detailed observations may leave the active context without resetting the task.

For each segment index m, we form a comparison group from rollouts that reach that stage, with index set Vm and size Gm = |Vm|. Unlike state-level branching, these segments are not required to start from identical intermediate game states. Grouping rollouts by task condition and compaction stage avoids costly game-state restoration. The shared action format keeps output structure and interaction granularity consistent. This grouping makes computation more regular, although the segments may still differ in difficulty and state distribution. Environment-verifiable feedback determines the relative outcomes used for learning.

### 4.2 Verifiable Rewards and Temporal Credit Assignment

Long-horizon tasks often expose sparse terminal feedback, although some intermediate objectives admit direct verification. We use the verified outcome Renv g,mof the segment’s current objective as its score Sg,m= Renv g,m. When milestone completion is verifiable, it can provide feedback before the entire quest ends. Otherwise, the score remains sparse. No learned process reward model or value critic is required. Environment-side verification may access task state for training and evaluation, while the deployed policy still observes only the screen and issues keyboard-mouse actions.

Within the group at stage m, scores are normalized to obtain a relative segment advantage:

![Equation 24](assets/gamer-a-generalist-vision-language-action-foundation-model-for-long-horizon-real-28b6bed2/eq-24.png)

This critic-free estimate follows GRPO \[43\]. Because verification typically occurs at a segment boundary, the segment score does not identify the contributions of individual decisions. TA-GRPO assigns larger weights to later steps, which are temporally closer to that outcome, while normalizing the weights to preserve their mean:

![Equation 25](assets/gamer-a-generalist-vision-language-action-foundation-model-for-long-horizon-real-28b6bed2/eq-25.png)

The temporal weights average to one, redistributing the segment-level advantage across steps while preserving the mean. This weighting encodes a temporal prior, and it does not imply that later actions contribute more to the outcome.

### 4.3 Joint Reasoning-Action Policy Update

TA-GRPO updates the autoregressive policy over the complete output yg,m,t = (rg,m,t, ag,m,t), where rg,m,t may be empty, contain reasoning for the current decision, or provide a memory summary. The low-level action ag,m,t is always generated. For output token j, we define the ratio between the current and old policy, conditioned on the preceding output tokens:

![Equation 26](assets/gamer-a-generalist-vision-language-action-foundation-model-for-long-horizon-real-28b6bed2/eq-26.png)

We use the standard token-level clipped GRPO surrogate, with ρ = ρg,m,t,j(θ) and A = Ag,m,t for readability:

![Equation 27](assets/gamer-a-generalist-vision-language-action-foundation-model-for-long-horizon-real-28b6bed2/eq-27.png)

The final objective averages this surrogate over valid segments, interaction steps, and output tokens:

![Equation 28](assets/gamer-a-generalist-vision-language-action-foundation-model-for-long-horizon-real-28b6bed2/eq-28.png)

Token-level clipping avoids a single sequence-wide probability ratio whose scale would depend strongly on the combined reasoning and action length. The same learning signal can update memory summaries, sparse reasoning, and executable control. Streaming-vLLM generates these rollouts across concurrent game instances and dispatches actions promptly.

## 5 Streaming-vLLM for Real-Time and Scalable Gameplay

Real-time gameplay introduces timing constraints that are absent when evaluation pauses the game during inference. The results in Sec. 8.2 show that a policy can perform well in a paused game but degrade sharply when the game state changes before its actions arrive. This temporal mismatch also affects online policy optimization: delayed actions change subsequent states and the verified feedback in collected trajectories. At the same time, long-horizon training requires many independent environments to advance concurrently.

Practical gameplay and efficient online rollout collection therefore require low-latency serving that preserves state across turns.

We develop **Streaming-vLLM** as a common execution backend for training, evaluation, and deployment. The backend retains KV states across turns under memory compaction and reduces model execution cost. It also verifies structural tokens proposed by a fast finite-state machine (FSM) and streams verified action blocks before the full packet is complete. The model-facing interface is shared across Qwen3-VL \[3\] and Qwen3.5 \[40\], including dense and mixture-of-experts (MoE) backbones. Architecture-specific kernels and schedules support each backbone while preserving the same observation–action protocol. Appendix C reports representative Dense and MoE serving configurations on Ampere (NVIDIA A800) and Hopper (NVIDIA H200).

3 4 5 6 7 8 9

*Raw Data Collection*

*Split*

*Training* *Sample 1*

0 2 1 4 2 6 3 7 4 8 5 9 0 2 1 3 2 4 3 5 4 6 1 6 7 5

## W

## S D

## A

*Pattern Alignment*

*Block Size*

0 2 1 6 2 4 3 7 4 8 0 2 1 3 2 4 3 5 4 6 5 7 6 8 1 1 5 7

## t

0 2 1 6 2 8 3 9 1 0 2 1 6 2 4 3 7 4 8 5 9 1 4 5 6 7

**10** **10**

**t+1**

0 6 1 8 1 0 2 1 6 2 8 3 9 2 3 4 5 1 4 5 6 7

**12** **11** **10** **11** **12** **10**

**t+2**

0 8 1 0 6 1 8 1 1 2 3 4 5 2 3 4 5 6 7

**12** **13** **10** **14** **14** **13** **12** **11** **10**

**t+3**

*Logical KV Cache Management* *Physical KV Cache Management*

*Game Environment* *Client*

*Streaming-vLLM Engine Server (high concurrent requests, unlimited context, and real-time action generation)*

*Move&* *Refresh*

*Pad*

*Sys*

**10**

*Training Strategy*

*Prefill&* *Mem* *Decode*

*Training* *Sample 2*

**10**

*Interaction*

*Act* *Vis*

*Block* *1*

0 2 1 6 2 4 1 3

*Old*

*Block* *2*

0 2 1 6 2 8 1 3

*New*

## Physical Block View

*Block* *3*

4 8 5 9 7 6 7

**10**

*Old*

**at Time** **t+1**

*Block* *4*

**10**

9 4 5

*New*

**Figure 6 Streaming-vLLM for persistent multi-environment inference.** Each game client maintains separate short-term history, long-term memory, and logical KV-cache state. Two cache forms coexist. Full-Attention layers keep a growing paged KV cache: blocks are allocated and reused on demand, and released when context is compacted. In hybrid backbones, gated delta network (GDN) layers instead hold fixed-size linear recurrent and convolution states (ssm\_state, conv\_state) whose footprint is independent of sequence length and which are carried across compaction in place. Paged allocation and memory-aware KV-cache reuse avoid repeated context processing, while incremental rotary position embedding (RoPE) refresh corrects retained keys after compaction. The runtime combines architecture-aware execution, BF16-verified FSM speculation, and early action dispatch to serve concurrent real-time interactions.

### 5.1 Memory-Compacted Streaming Context

At each interaction step, the model consumes the control specification, task instruction, long-term memory, and recent observation-action history (B, I, Mt, Ht). Re-encoding the visual and textual history at every turn would repeat the same prefill work. As shown in Figure 6, Streaming-vLLM instead preserves KV states of retained context and computes new states only for newly appended tokens, following stateful streaming inference \[57, 58\]. A short-term queue holds recent complete interaction rounds, while a long-term queue stores generated memory summaries. At a compaction boundary, the policy summarizes history before eviction. The discarded rounds release their KV pages, and recent rounds retain cached states. Each environment keeps its own logical-to-physical block table over the paged allocator \[17\], allowing requests with different history lengths to coexist.

Compaction also changes the logical token positions of retained states. We update the rotary phase of the corresponding cached keys using the positional shift, without recomputing their projections or modifying the value cache; in hybrid backbones, gated-delta-network (GDN) layers carry no rotary phase and instead retain their fixed-size linear recurrent and convolution states in place across eviction boundaries. The retained cache preserves state across turns, so it need not be numerically equivalent to a full re-encoding of the shortened context. The precise RoPE refresh and its scope are detailed in Appendix C.2. The same bounded history and persistent summaries are used in SFT and to link TA-GRPO trajectory segments.

### 5.2 Architecture-Aware Execution Across Backbones

Frequent short requests incur costs beyond prefill, including decoder launches, inter-device communication, and architecture-specific operations. Streaming-vLLM separates a common serving interface from specialized execution paths. Dense and MoE variants share action serialization, context compaction, and client scheduling, while the compute backend accommodates their respective attention, expert, and recurrent or gated-delta-network operations. We combine operator fusion, tensor-parallel execution, communication overlap, and CUDA Graph replay to reduce serial overhead. We apply tensor parallelism selectively. It can reduce decoder compute time, but communication and synchronization may outweigh the savings for the smaller ViT workload. The measured tradeoff is analyzed in Table 9. Across Ampere and Hopper GPUs, decode and speculative verification are each implemented as an all-layer megakernel that combines fine-grained L2 prefetching, in-place cross-rank reduction and normalization, and a fused sampling and state-machine tail to minimize CPU and synchronization overhead. For vision encoding and context prefill, persistent kernels overlap tile-level communication with computation and fold cross-rank reduction and normalization into the GEMM epilogue. Finally, W8A8 quantization yields only modest end-to-end gains and is applied selectively: ViT remains in BF16 to avoid low-precision representation instability, prefill quantizes only large QKV and MoE expert projections to prevent router flips and GDN state drift across short single-frame extensions, and low-batch decode is latency- and barrier-bound rather than compute-bound.

We assess portability across model families and hardware configurations. Our supported model set spans Qwen3-VL \[3\] dense 2B, 4B, 8B, and 32B and MoE 30B-A3B, together with Qwen3.5 \[40\] dense 0.8B, 2B, 9B, and 27B and MoE 35B-A3B. Our experiments and analysis cover representative Qwen3-VL Dense and Qwen3.5 MoE workloads across datacenter Ampere and Hopper GPUs. The appendix compares numerical precision and tensor-parallel settings on each GPU. Beyond these datacenter architectures, because the kernel pipelines and tile schedules are parameterized by SM count, register budget, shared-memory ceiling, and L2 capacity at runtime, the same execution paths also extend to Ada Lovelace and Blackwell GPUs. Although these platforms face much tighter inter-GPU communication constraints without NVLink peer-to-peer interconnect, a custom communication layer encapsulates zero-copy host-mapped shared memory, system-scope lock-free release/acquire primitives, and payload-adaptive collective schedules behind an unchanged model-facing interface. These extensions are included for architectural portability and compatibility rather than benchmark comparison.

### 5.3 Verified FSM Decoding and Streaming Actions

After execution overhead is reduced, autoregressive generation remains sequential. A fast finite-state-machine (FSM) drafter proposes predictable structural tokens in the reasoning–action output. The FSM tracks \<think\>, \</think\>, \<|action\_start|\>, and \<|action\_end|\> boundaries. It proposes closing an empty reasoning span or starting an action packet after reasoning ends. Within the action, it drafts whitespace after mouse-coordinate numbers, the separator following the Z coordinate, and predictable delimiters and empty-key patterns across the six keyboard-mouse groups. **Mouse-coordinate values remain model-generated.** During generation, the FSM enforces constrained sampling over valid transitions via state-dependent vocabulary bitmasks at every decoding and verification position, while simultaneously packing candidate continuations from the next grammar states into a draft tree that the target model verifies through a single shared-prefix pass \[6, 18, 21, 30, 67\], committing only accepted prefixes. The policy retains control over action selection, while verification reduces the number of sequential decoding iterations. See Appendix C.1 for more details.

Streaming-vLLM also reduces the time to the first executable action. Once the mouse fields and first verified key block are ready, the server sends that prefix to the client while the remaining blocks continue decoding. The client executes the six blocks in order, maintaining key press-hold-release semantics. Action execution can therefore begin while the remaining blocks are still being generated. The theoretical block-generation rate reported in the system ablation and the nominal 30 Hz client control protocol are distinct measurements, as clarified in Appendix C.4.

### 5.4 Concurrent Serving for Online Rollouts

Real-time rollouts require scheduling that accounts for both action deadlines and throughput. Each active environment is assigned an isolated resident state slot that holds its short-term history, long-term memory, and model states, avoiding context rebuilds when environments alternate turns. The runtime time-division multiplexes incoming frames’ vision encoding and context extension across slots over a shared workspace, and then performs batched token generation and verification across all ready environments. Within each slot, paged KV caches and linear recurrent (GDN) states follow different update rules during scheduling: KV caches are position-indexed, so speculative tokens write directly to trailing slots and rejected suffixes are simply overwritten on the next step, whereas fixed-size recurrent states update in place and are committed only for the accepted prefix after verification. This balances aggregate throughput against the progress rate of each active environment. Real-time evaluation and TA-GRPO training share the same serving path, so training rollouts are collected under the same execution protocol while the game continues to advance.

Stateful cache reuse reduces the cost of long contexts, architecture-specific backends support different models and GPUs, and verified FSM drafting reduces action-generation cost. Combined with early action dispatch, these components enable responsive, high-frequency control and parallel RL rollouts linked by memory summaries. Section 8.6 reports latency and closed-loop evaluations, and Appendix C.4 provides representative GPU, precision, and parallelism settings.

## 6 Data Construction for Cross-Game Learning

Raw gameplay videos provide rich visual and control experience, but they rarely specify the player’s objective, the decisions that require reasoning, or the information that should be retained beyond the recent context. We develop a scalable annotation pipeline that turns heterogeneous recordings into supervision for long-horizon task following, as shown in Figure 7. Starting from tens of thousands of hours of raw gameplay collected across different sources, we filter invalid or misaligned recordings and balance coverage across gameplay scenarios. For SFT, we curate approximately 1K hours of gameplay trajectories. GPT-5.6-Luna \[34\] generates sparse action reasoning, task segments with instructions and scene descriptions, and task-state memories. We organize these annotations into three instruction levels: local operations, intermediate subgoals, and extended task stages.

## Input trajectory

**L1 Short-horizon Video Clip (Easy: local operations)** 1–2 key decisions

Video frames + input events

**T0 / 56.037 s**

**T1 / 64.087 s**

**T2 / 80.087 s**

Actual 3 × 2 visual input 00:56–01:01

## Start the current

## Review the opponent

## Choose an investment

## challenge

## setup

## option

## Time alignment

RTT-corrected input events

**Think · 56.037 s**

**Think · 62.487 s**

**Think · 80.087 s**

“The difficulty is confirmed. I will left-click Start and wait for the scene to load.”

“I will compare the three opponent options, then click Next.”

“The investment screen has appeared. I will compare the cards and choose an option.”

## Sparse Think/Memory

Nominal 10 s clips 25 images + 50 action items

**Action record · T0**

**T3 / 95.876 s**

**T4 / 111.994 s**

**T5 / 128.031 s**

## Temporarily leave the

## Start the next challenge

## Choose the next

## attempt

## investment

**Think · 93.876 s**

**Think · 107.189 s**

**Think · 128.031 s**

“The interruption prompt preserves progress at 1-1. I will choose Leave Temporarily.”

“The Start button is available. I will left-click to begin this challenge.”

“Three investment options are shown. I will compare their benefits and select one.”

**L2 Medium-horizon Video Clip (Medium: intermediate subgoals)** 3–5 key decisions

frame\_id: 1452 t: 56.037 s Mouse Δ: (0, 0, 0) Keys: \[\] | LB | LB | LB | LB | LB

**T0–T2 · Prepare the first attempt**

Complete setup for the first Currency Wars stage 1-1 attempt.

Start challenge →review opponent →choose investment

## Next action item

frame\_id: 1458 · 56.237 s Mouse Δ: (−2, 1, 0) Keys: LB | \[\] | \[\] | \[\] | \[\] | \[\]

**L3 Long-horizon Video Clip (Hard: extended task stages)** ≥6 key decisions

**T0–T5 Attempt Currency Wars stage 1-1 and prepare a subsequent attempt.**

LB = left mouse button \[\] = no pressed key Six ordered key groups per item

A shared decision sequence supports goals at three levels of abstraction.

**T3–T5 · Transition to the next attempt**

Leave the current attempt and prepare the next challenge.

Leave temporarily →restart →choose investment

**Bottom-up construction of multi-level task supervision.** The diagram illustrates the organization of aligned gameplay segments into local operations, intermediate subgoals, and extended task stages. Separate call.

**Figure 7** GPT-5.6-Luna passes produce sparse Think annotations, segment-level instructions and scene descriptions, and memory updates as detailed in Secs. 6.2-6.3. The diagram focuses on hierarchy assembly rather than depicting every annotation

### 6.1 Trajectory Preparation and Temporal Alignment

**Data sources, filtering, and scenario balancing.** We collect raw gameplay recordings with associated keyboard and mouse events from multiple sources. Within this collection, the HSR recording track contains roughly 68K sessions and 11K hours of video. Rather than annotating all available videos, we first select recordings with reliable visual and action supervision. We reject corrupted or duplicated sessions, missing or discontinuous frames, and trajectories whose video and action timestamps cannot be aligned consistently. We also remove invalid action traces, including mouse coordinates outside the valid screen or control bounds, malformed action states, and events that cross recording or interaction boundaries. Long inactive periods and recordings without meaningful interaction are filtered, while valid held inputs and task-related waiting periods are retained.

Filtering alone would leave the instruction corpus dominated by frequently recorded activities. We therefore balance scenario coverage by limiting repeated behaviors and retaining less frequent interactions and longer task transitions. After these quality and coverage checks, we obtain **approximately 3.2K sessions and 1K hours** **of video**, which we use as the source for SFT annotation.

**Action-observation alignment.** We retain the original ordering of keyboard and mouse events and associate each action block with its corresponding frame using corrected recording timestamps. Each device-level action interval spans approximately 200 ms and contains the six finer control blocks defined in Sec. 2.1. Source videos are sampled to obtain the visual observations used for annotation. When frame indices are discontinuous, or timestamps show a recording gap, an action window is not allowed to cross that boundary. Short button presses are kept as short pulses rather than being dropped by temporal aggregation. This preserves movement duration and interaction timing while producing the same executable action interface used by the policy.

### 6.2 Sparse Reasoning and Visual Task Segmentation

The annotation process separates local action reasoning from longer visual task understanding. Short videoaction windows identify key decisions, while longer visual clips reveal task structure and progress. We use GPT-5.6-Luna for both annotation passes and align their outputs by the original frame IDs and recording timestamps.

**Decision-focused Thinking.** We divide the action stream into windows of 50 device-level action intervals, corresponding to roughly 10 seconds of interaction. Each window contains 25 ordered game observations and the associated 50 action intervals. GPT-5.6-Luna identifies a sparse set of decision points, typically when the player selects or corrects a route, handles a new interaction prompt, changes objective, recovers from an unsuccessful attempt, or responds to a significant scene transition. Each Think annotation describes the observed outcome, the current decision, and an intended next action. Continuous movement, repeated controls, and minor camera corrections usually receive no separate reasoning target. Windows with neither meaningful input nor visual change can be skipped. This process yields approximately **1.2M timestamp-aligned Think** **annotations**.

**Long-context instruction and scene annotation.** We divide each session into the minimum number of equallength visual clips of at most 288 seconds. Frames are selected at approximately one-second intervals and arranged into 3 × 2 timestamped mosaics, yielding at most 49 mosaic images per clip. This lets GPT-5.6-Luna inspect continuous visual context without exceeding the image-input budget. The model identifies contiguous task segments and assigns each a task instruction, a gameplay label, and a short scene description of the visible evidence. These task segments provide the temporal and semantic basis for the instruction hierarchy.

We prompt the model to segment gameplay by the player’s current task. Brief movements and reward collection are grouped with the task they support, while an explicit challenge restart begins a new segment. Postprocessing adjusts adjacent segment boundaries to form a continuous timeline and converts clip-relative start and end times to timestamps in the original recording. This yields approximately **63K task segments**, with a median duration of about 40 seconds. The activity labels cover seven gameplay categories: navigation, NPC dialogue, combat, minigames, system menus, Currency Wars, and other activities.

### 6.3 Memory Annotation from Continuous Visual Context

After task segmentation, we reuse the clip images and cleaned task segments in a second conversational turn to generate memory annotations. The model returns all summaries for the clip in one response, typically one per 16-second window. Each summary briefly describes, in the first person, the cumulative accomplishments and outcomes within the clip up to the window end. A final window shorter than 8 seconds is merged into the preceding window. Postprocessing associates each summary with the active task instruction and the latest image frame at or before the window end.

The dataset contains approximately **223K memory annotations**. At each training step, we condition the policy on the latest summary whose end timestamp is no later than the current observation. The annotation model receives the complete visual clip and is prompted to summarize only events up to each window end.

### 6.4 Three-Level Instruction Construction

Building on the first-pass task segments, we construct **easy, medium, and hard instructions** according to the scope of the objective and the number of annotated decisions it covers. These levels correspond to local operations, intermediate subgoals, and extended task stages, respectively. The same recorded interval can support instructions at multiple levels.

**Easy: local operations.** Easy instructions cover one or two annotated decisions, such as approaching an NPC, selecting a menu option, or collecting an item. **Medium: intermediate subgoals.** Medium instructions combine related operations into a subgoal spanning three to five annotated decisions, such as navigating around an obstruction and completing the required interaction. **Hard: extended task stages.** Hard instructions connect multiple subgoals into a task stage spanning six or more annotated decisions, such as navigating through several areas and resolving intervening challenges.

We construct the instruction hierarchy bottom-up from temporally aligned annotations. Task-segment instructions and scene descriptions establish the activity and its boundaries, Think annotations identify key decisions, and memories track task progress. We group adjacent operations that advance a common subgoal, then combine related subgoals into extended task stages. Human-annotated examples guide the wording and scope of the generated instructions. All three levels share the **recorded actions and Think annotations**, and each provides an instruction and memory context appropriate to its objective.

**Horizon-dependent training targets.** For a selected supervision horizon h ∈{op, sub, task}, an example is represented as

![Equation 29](assets/gamer-a-generalist-vision-language-action-foundation-model-for-long-horizon-real-28b6bed2/eq-29.png)

where Ihdenotes the task instruction at level h, Mh tdenotes its task memory, and Htcontains the current observation and recent interaction history. The reasoning text rt and action target at are drawn from the same recorded trajectory and its annotations. Every step includes action supervision, including steps without Think annotations.

Unlike GameHorizon\[51\], Gamer builds high level instruction data from aligned gameplay videos and actions uses a separate annotation passes to identify task boundaries and label decision points. The first pass identifies task boundaries within visual clips. The second examines short video-action windows and adds sparse Think annotations at decision points (Sec. 6.2). Each training example provides supervision for keyboard and mouse actions at every step and for reasoning at selected decision points. Timestamped summaries supply context on task progress (Sec. 6.3).

## 7 Implementation Details

### 7.1 Model and Training Configuration

Gamer supports both dense and mixture-of-experts (MoE) architectures across Qwen3-VL and Qwen3.5 families. The trained models share the same autoregressive keyboard-mouse action interface without an additional output head. We first analyze CPT scaling across 120 controlled Qwen3.5 Dense configurations,

referred to as **GameScaling**. Guided by these findings, we train Gamer from Qwen3-VL-8B with additional HSR gameplay data.

Training follows three stages while preserving the model architecture and action representation. CPT learns transferable control with key remapping and repeat-aware loss decay. SFT introduces multi-level task supervision, sparse reasoning, and cross-context memory. TA-GRPO then improves long-horizon behavior through online interaction, using environment-verifiable rewards and temporal credit assignment. Gameplay trajectories are sampled at 5 Hz, with six action blocks per step providing approximately 30 Hz control and a local visual history of 20 frames.

We extend Verl \[44\] into a unified training and evaluation framework, using **Streaming-vLLM** for interactive evaluation and online RL rollouts. A sharded inference service pool backed by **64 NVIDIA H200 GPUs** serves 32 parallel game environments. Each RL iteration collects 128 rollouts in groups of 8, with environment-verifiable rewards and no learned process reward model. Updated policy weights are synchronized across the service pool before the next rollout collection, keeping policy versions aligned throughout online training. Streaming-vLLM also supports dense and MoE backbones on NVIDIA A800 and H200 GPUs. Further configuration details are provided in Table 15 and Appendix F.1.

## Data sources Source pools

## Curation

## CPT corpus SFT branch

normalize + sample + filter

VPT

D2E

Filtered gameplay

Gameplay trajectories

Curated CPT corpus

OpenP2P

SFT construction subset

Honkai

Vision-language anchor

LLaVA-OneVision

Zebra-CoT

General vision-language data

GameQA

Idle-window downsampling

Embodied-Reasoner

Cambrian-S

Source-stream capping

**Stage 1**

**Stage 2**

**Stage 3**

## Training data

merge L1 + filter

merge L2 + filter

construct + filter

CPT training

L1 SFT Short-horizon

\[S1\] Short-horizon instructions

\[S2\] Medium-horizon instructions

L2 SFT Medium-horizon

\[S3\] Long-horizon instructions

L3 SFT Long-horizon

Stage 1 exclusions

Stage 2 exclusions

Stage 3 exclusions

![Table 15](assets/gamer-a-generalist-vision-language-action-foundation-model-for-long-horizon-real-28b6bed2/table-01.png)

*Table 15.*

### 7.2 Data Composition and Sampling

Our training data combines cross-game interaction trajectories, general multimodal data, multi-level task supervision, and online policy experience. Figure 8 summarizes how these sources are filtered and routed into the CPT, SFT, and RL stages, while Table 2 reports their corresponding usage and scale.

In the CPT stage, we perform controlled scaling experiments (i.e., GameScaling) using a mixture of VPT \[4\], D2E \[9\], and OpenP2P \[60\] gameplay data while holding the token ratio at 85% gameplay and 15% general vision-language data (Appendix B.1). General multimodal data sources include LLaVA-OneVision \[20\],

## Stage Data Supervision / Usage

## Size Sampling

VPT, D2E, OpenP2P ∼2.4K hours Cross-game generalization 85% Honkai: Star Rail (HSR)

CPT

LLaVA-OneVision, Zebra-CoT, GameQA Vision–language ∼6.3B tokens 15% Embodied-Reasoner, Cambrian-S Embodied and egocentric

∼261K samples Operation-Level HSR Local operations 37.0% SFT

∼211K samples Subgoal-Level HSR Intermediate subgoals 29.8%

∼234K samples Task-Level HSR Long-horizon task 33.1%

∼14.6K rollouts RL Verified Online Trajectories Policy optimization –

**Table 2 Overview of training data used for building Gamer.** The table summarizes the major data sources, their role in each training stage, and the corresponding data scale.

Zebra-CoT \[19\], GameQA \[46\], Embodied-Reasoner \[66\], and Cambrian-S \[59\]. Gamer’s CPT stage retains this data mixture ratio and adds additional HSR gameplay trajectories.

In the SFT stage, we annotate approximately 1K hours of curated HSR gameplay trajectories. As described in Sec. 6.4, operation-level examples train local control and sparse reasoning. Subgoal-level examples add intermediate objectives and longer memory, while task-level examples cover complete long-horizon tasks. Examples at different annotation levels may come from the same trajectory and we count their derived samples and supervision tokens separately.

To improve coverage across gameplay scenarios, we downsample overrepresented streams and excessively idle intervals while preserving meaningful movement, held controls, and waiting periods. In the HSR portion of the CPT corpus, filtering retains approximately 149K aligned clips, corresponding to around 332 hours of gameplay. Data splits are assigned at the recording or complete-task level before creating overlapping windows or multi-level examples, so derived samples from a source remain in the same split.

### 7.3 Automated RL Environment

**A shared infrastructure for learning, evaluation, and testing.** Many existing game-RL benchmarks run as lightweight, self-contained simulators that can be reset cheaply and queried directly for rewards. Modern commercial games present a substantially harder setting. In particular, Honkai: Star Rail depends on a full game client, supporting online services, GPU-accelerated rendering, and complex game-state dependencies. Reproducing its native mechanics in a lightweight simulator would change the interaction setting, while simply replicating game clients does not provide controlled initialization or objective verification. These challenges extend beyond online RL to large-scale automated evaluation and gameplay testing, where hundreds of executions must start from comparable states and be judged against consistent success criteria. We therefore build a dedicated, engine-instrumented sandbox that makes this resource-intensive game reproducible, verifiable, and scalable without changing the agent’s visual-control interface.

**Game-native rules as a unified source of feedback.** We adapt the game engine to expose task-relevant state transitions and completion conditions to the environment backend. The resulting rule-based verifiers serve three complementary purposes. During online RL, they provide environment-verifiable rewards for TA-GRPO without a learned process reward model. During evaluation, they measure task completion objectively across models and policy checkpoints. For automated gameplay testing, the same checks provide reproducible pass/fail criteria for interactions and quest progression. This shared verification layer avoids relying on subjective assessments of generated text or inferring complex task outcomes from individual screenshots.

**GM-controlled initialization and reproducible execution.** We integrate game-master (GM) commands to prepare predefined task states and restore the corresponding conditions before an episode. Each task pairs an initialization procedure with a target state, a completion check, and a termination rule. This allows the same objective to be executed repeatedly for policy optimization, fair comparison, and systematic testing of game behaviors. It also makes failed executions easier to reproduce and inspect. Crucially, all privileged

engine access remains within the environment backend. The policy receives only screen observations and task context, and its actions are executed through the same keyboard–mouse interface used in real gameplay.

**Scalable execution across use cases.** We construct verifiable environments spanning navigation, dialogue and interaction, and game-specific puzzle mechanics. For online RL, 32 parallel Windows game environments are served by a sharded Streaming-vLLM inference pool backed by 64 NVIDIA H200 GPUs. Each iteration collects 128 trajectories in groups of eight, with policy checkpoints synchronized before the next collection round. The same initialization, execution, and verification interfaces also support batched evaluation and automated regression tests without manually resetting or judging each attempt. Beyond enabling real-time policy optimization, this infrastructure provides a practical foundation for scalable assessment and testing in modern commercial games. Sec. 8.1 introduces the held-out side-quest and minigame evaluations.

## 8 Experiments

Our evaluation examines three complementary questions. First, we summarize the study in GameScaling, which evaluates 120 CPT configurations to characterize the effects of model scale, gameplay budget, and data composition. We then assess the executable cross-game performance of CPT policies built on Dense and MoE backbones. Next, we evaluate the separately trained HSR-augmented Gamer-CPT and its SFT and RL successors on HSR side quests and minigames, separating broad interaction skills from long-horizon task execution. Finally, we test whether real-time rollout collection supports online learning and whether Streaming-vLLM delivers the accuracy and latency needed for sustained interaction. All interactive evaluations use the shared keyboard-mouse interface.

### 8.1 Evaluation Setup

We evaluate game-control policies on MCU \[68\], ViZDoom \[56\], OmniGameArena \[25\], *Public game benchmarks.* and GameWorld \[36\]. These benchmarks vary in how far they differ from the gameplay data used for CPT. Specifically, MCU and ViZDoom evaluate game domains represented during CPT and primarily measure control learning within training-covered environments. OmniGameArena evaluates transfer to unseen threedimensional games with related interaction semantics. GameWorld provides a more distant cross-game transfer setting with larger shifts in visual appearance, control mechanics, and task structure.

We follow the task definitions, environment settings, and native scoring protocols of the corresponding benchmarks. Each benchmark retains its original evaluation metric. We distinguish idealized time-paused (TP) evaluation from real-time (RT) interaction. TP pauses the environment during model inference, whereas RT allows the game to continue advancing. In the public game comparison, we report the RT score as the main value and its signed difference from TP (RT−TP) in parentheses.

Across game evaluations, we use the same set of strong multimodal baselines wherever they support the required visual-control interface. These include GPT-6.1-Sol \[35\], Gemini-3.8-Flash \[13\], GPT-5.6-Sol \[34\], GPT-5.6-Luna \[34\], Claude-Opus-5.0 \[1\], GLM-5.3-Flash \[61\], and DeepSeek-V4-Flash-Vision \[10\]. The same baseline pool is reused in the Honkai: Star Rail side-quest and minigame evaluations to provide a consistent comparison across control, instruction following, and gameplay generalization.

We construct two complementary evaluation sets in Honkai: Star Rail, *Honkai: Star Rail evaluation suite.* comprising side quests and minigame tasks held out from training (Figure 9). Although the final CPT model has seen other gameplay from the same game, it has not been trained on these evaluation tasks or their target completions. This setting tests generalization to new tasks within a familiar game, rather than zero-shot transfer to an unseen game.

The first set contains two long-horizon **side quests** that test sustained progress on complex instructions. Each quest may combine navigation, dialogue, combat, puzzles, and item interactions across several intermediate objectives. To finish a quest, the agent must remember quest information, track subgoal progress, and use that task state to guide low-level control.

The two evaluated quests are Opportunity Makes the Thief (Part I) and Bestial Ferocity. They contain 30

and 55 evaluation milestones, grouped into 22 and 40 parent steps, respectively. The first quest combines navigation, dialogue, combat, and UI interaction. The second also includes three automaton-repair puzzles and repeated visits to earlier locations. The total time budgets across milestones are 30 minutes and 100 minutes, respectively.

Each quest has a fixed initial state, task objective, milestone sequence, verifier, and termination condition. We report accuracy as the fraction of evaluated task executions that succeed, both overall and for each interaction type. The milestone inventory covers navigation, dialogue, combat, UI interaction, and, where applicable, puzzle solving. These rates measure verified progress across task executions rather than uninterrupted end-to-end quest completion. The complete milestones, types, and budgets are given in Appendix D.

**(a) Opportunity Makes the Thief (Part I)**

30 evaluation milestones     22 parent steps     4 interaction types **Total step budget: 30m 00s**

Navigation (14) Dialogue (14) Combat (1) UI interaction (1)

**Briefing and investigation** **Evidence gathering and resolution** **Recovery and return**

## 01 Museum briefing

## 02 Missing exhibit

## 03 Interview Swetta

## 04 Three clues

Meet Pela and learn about the collection.

Follow Pela and enter the Great Mine.

Find the witness and complete the dialogue.

Poster, guards + crate, and the children.

Steps 1–3 3 milestones **3m 00s**

Steps 4–6 3 milestones **4m 00s**

Steps 7–8 2 milestones **2m 00s**

Steps 9 9 milestones **11m 30s**

## Milestone sequence

## N D

## D

## N D

## D

## N D

## N D N D C N

## 05 Report the clues

## 06 Find the fragment

## 07 Return to museum

## 08 Restore exhibit

Report clues and read the group message.

Enter the cheap room and search the luggage.

Travel to the city and pass the ticket check.

Return the fragment. Finish the final dialogue.

Steps 10–13 4 milestones **3m 30s**

Steps 14–17 4 milestones **2m 30s**

Steps 18–20 3 milestones **2m 30s**

Steps 21–22 2 milestones **1m 00s**

Segment width = configured step budget

## D N D

## N D

## U D

## N N

## N D

## N N

## D

## N D

0:00 5:00 10:00 15:00 20:00 25:00 30:00

**Cross-scene goal retention · Three-clue aggregation · Verified return to the original objective**

Arrows follow benchmark order. Times are budget sums, not measured completion times. Frames: supplied reference. Terminal condition: mission completion (step 22)

**(a) Opportunity Makes the Thief (Part I)**

## (b) Bestial Ferocity

55 evaluation milestones     40 parent steps     5 interaction types **Total step budget: 100m 40s**

Navigation (32) Dialogue (16) Combat (2) UI interaction (2) Puzzle (3)

**Investigation and request gathering** **Mechanical repair and persuasion** **Consequences and closure**

## 01 Borrow a Diting

## 02 Track the trail

## 03 Hear the requests

## 04 Repair circuits

Investigate the dispute and visit Jingyan.

Follow the blue trail and defeat the enemies.

Meet the group. Hear all three members.

Meet Serval and solve three circuit puzzles.

Steps 1–6 6 milestones **9m 30s**

Steps 7–12 6 milestones **10m 40s**

Steps 13–20 13 milestones **21m 00s**

Steps 21–26 6 milestones **14m 30s**

## Milestone sequence

## N D N N

## N D

## N N N C

## D

## N N D N U N

ND ND ND D

## N N D P

## 05 Return to Luofu

## 06 Persuade members

## 07 The aftermath

## 08 Debrief Jingyan

Find Zhongshan and resume the plan.

Convince the members and finish the battle.

Read the message and revisit the members.

Return to Jingyan and finish the dialogue.

Steps 27–29 3 milestones **5m 30s**

Steps 30–32 8 milestones **15m 30s**

Steps 33–37 10 milestones **19m 00s**

Steps 38–40 3 milestones **5m 00s**

Segment width = configured step budget

## P P

## N N

## D

## N D N D N C

## N N

## U N N N D N

## D N D N

## N N

## D

0:00 20:00 40:00 60:00 80:00 100:40

**Repeated location revisits · Three puzzle subgoals · Dialogue, navigation and combat transitions**

Arrows follow benchmark order. Times are budget sums, not measured completion times. Frames: supplied reference. Terminal condition: final Jingyan dialogue (step 40)

## (b) Bestial Ferocity

**Figure 9 Representative long-horizon side quests in the Honkai: Star Rail evaluation suite.** (a) Opportunity Makes the Thief (Part I) contains 30 milestones with navigation, dialogue, combat, and UI interaction. (b) Bestial Ferocity contains 55 milestones and additionally includes three mechanical-repair puzzles. Both panels show ordered milestone sequences and configured step budgets rather than measured completion times.

The second subset contains 40 instances across 7 **minigame** types, covering pattern composition, logical reasoning, spatial reasoning, temporal planning, and timing-sensitive control. Each type contains between one and sixteen evaluated instances. Figure 10 illustrates the minigame mechanics and instance distribution. We report the success rates for each type and compute overall accuracy as the unweighted mean of the seven type-level rates. Each type therefore contributes equally, regardless of its number of instances. Per-instance evaluation and taxonomy are described in Appendix D.

### 8.2 Scaling Cross-Game Control with CPT

#### 8.2.1 Controlled Scaling Setup

The controlled study in GameScaling \[62\] examines how model size, gameplay budget, and game composition affect CPT performance and cross-game generalization. These results guide further HSR-augmented Gamer- CPT recipes. We summarize its experimental setup here.

## HONKAI: STAR RAIL  |  MINIGAME BENCHMARK

7 game types  ·  40 task instances  ·  4 primary capability tags

## Games and representative mechanics

Task instances per game type **Magflow Link** Logical reasoning Connect a circuit

**5 tasks**

## Navigation Compass

**8 tasks**

Logical reasoning Align coupled rings

## Abacus Circuitry

**3 tasks**

Logical reasoning Reposition tokens by rotation

## Hexanexus

**3 tasks**

Spatial reasoning Match 3D blocks to projections

## Janus’s Hidden Passage

**7 tasks**

Spatial reasoning Align a pattern across viewpoints

## Golden Scapegoat

**7 tasks**

Temporal planning Plan around replayed actions

## Janus’ Maze

**7 tasks**

Timing & control Control rotation and gravity

## Task diversity

Magflow Link

Navigation Compass

Abacus Circuitry

Hexanexus

Janus’s Hidden Passage

Golden Scapegoat

Janus’ Maze

Number of tasks

## Capability breadth

Game types per primary capability

3 (16 tasks)

Logical reasoning

2 (10 tasks)

Spatial reasoning

1 (7 tasks)

Temporal planning

1 (7 tasks)

Timing & control

Number of game types

**Figure 10 Overview of the minigame benchmark in the Honkai: Star Rail evaluation suite.** The benchmark contains 40 task instances across seven game types. The left panel shows representative gameplay examples, instance counts, and mechanics. The upper-right chart shows the number of instances per type, while the lower-right chart groups minigames by four descriptive primary capability tags, with instance totals in parentheses. Each minigame type is assigned one primary tag for counting and may require additional abilities. Screenshots illustrate game types and are not necessarily drawn from the evaluated instances.

## Scaling Dimension Controlled Configurations

## Research Focus

Model size N Qwen3.5 0.8B, 2B, 9B, 27B Capacity and data efficiency Gameplay budget D 50, 100, 200, 400, 800, 1,600 hours Gains from additional interaction Game mixture S1-S5 Effect of target-game coverage

**Table 3 Experimental configurations for the GameScaling CPT study.** The study varies model size, gameplay budget, and game mixture across 120 configurations.

As summarized in Table 3, the study comprises 4 × 6 × 5 = 120 configurations spanning Qwen3.5 backbone sizes, gameplay budgets, and data mixtures. All other training settings are held fixed. Across configurations, gameplay trajectories account for 85% of training tokens, while the remaining 15% come from a fixed pool of general multimodal data. The five mixtures, S1–S5, vary only the composition of the gameplay portion: Minecraft accounts for 100%, 51.4%, 27.1%, 2.8%, and 0%, respectively. The remaining gameplay data in S2–S5 are sampled from the same multi-game pool.

Let wMC denote the Minecraft fraction of the gameplay mixture. Consistent with Sec. 2.3, we use q = wMC for Minecraft validation loss, and q = 1 −wMC for validation over the multi-game training distribution. The latter denotes the non-Minecraft fraction of the gameplay experience.

#### 8.2.2 Interface Adaptation and Scaling Behavior

We summarize the interface-adaptation and scaling results reported in GameScaling \[62\]. The corresponding plots are provided in Appendix B.2.

Figure 12 shows that keyboard, *Early CPT adapts the pretrained model to the shared control interface.* mouse, and action-format losses decrease rapidly during the early stage of CPT, while directional prediction accuracy steadily improves. Checkpoints trained for only 50 gameplay hours already reduce validation loss on both training and unseen games relative to their corresponding base models. This early improvement across distinct action components suggests that a substantial part of initial CPT learning concerns the mechanics of

![Equation 30](assets/gamer-a-generalist-vision-language-action-foundation-model-for-long-horizon-real-28b6bed2/eq-30.png)

**Within** R2 **Validation** **RMSE**

![Equation 31](assets/gamer-a-generalist-vision-language-action-foundation-model-for-long-horizon-real-28b6bed2/eq-31.png)

Minecraft 0.982 0.0020 0.912 Training games 0.995 0.0012 0.959

**Table 4 Fit accuracy of the composition-aware scaling relation.** Within-mixture R2measures variation explained by model size and data budget after removing mean differences across mixtures.

executable control. It also explains why interface adaptation can precede the larger gameplay-specific gains that emerge with additional interaction experience.

Figure 13 separates training fit from cross-game *Later scaling gains increasingly depend on game composition.* generalization. Minecraft-heavy mixtures S1-S3 continue to reduce Minecraft validation loss as the interaction budget increases, while the low-Minecraft mixtures S4 and S5 tend to saturate. On the remaining training games, multi-game mixtures continue to improve while Minecraft-only training eventually plateaus or degrades. Adding the same amount of gameplay data can therefore produce different gains, depending on its coverage of the target distribution.

Larger models learn more efficiently early in training, but their gains still depend on data composition. Under single-game training, stronger adaptation to Minecraft can coincide with degraded performance on other games. Multi-game mixtures alleviate this effect. For distant unseen games, validation loss typically improves during early interface adaptation and then plateaus or increases even while training loss continues to decrease. These observations motivate considering model capacity, interaction budget, and target-game coverage jointly.

Evaluation results on game benchmarks complement the validation-loss analysis with executable gameplay outcomes. As shown in Figure 14, additional CPT experience generally improves performance in trainingcovered and behaviorally related environments, particularly at smaller model scales. The comparison across S1-S5 also shows why the amount of gameplay alone is an incomplete description of the training signal. Mixtures that expose the model to multiple interaction patterns provide broader coverage than single-game training and support transfer to related environments. For Gamer, these findings motivate scaling game diversity alongside data volume rather than treating all recorded gameplay hours as equally informative for every target game.

#### 8.2.3 Scaling-Law Fit and Predictive Range

GameScaling \[62\] fits the empirical relation summarized in Sec. 2.3,

![Equation 32](assets/gamer-a-generalist-vision-language-action-foundation-model-for-long-horizon-real-28b6bed2/eq-32.png)

to characterize validation loss as a function of model size, gameplay budget, and target-dependent data composition.

The study reports that the standard model-and-data scaling relation fits training loss with R2= 0.980 and RMSE = 0.0041. For Minecraft and the multi-game training distribution, the composition-aware relation achieves the fit accuracy reported in Table 4.

Both validation distributions yield a positive fitted η. At a fixed model size, increasing the interaction budget therefore produces larger gains when the training mixture contains more experience relevant to the validation distribution. The fit captures the same interaction between data quantity and composition visible in the measured curves. In particular, it distinguishes a model that has seen more gameplay from one that has seen more gameplay relevant to the target environment. This provides a practical basis for choosing CPT mixtures when expanding the training corpus.

GameScaling further performs block-wise holdout tests over model sizes, data budgets, and game mixtures. Capacity and budget holdouts support prediction within the measured range. Mixture prediction is more

## Model

**MCU** ↑ **ViZDoom** ↑ **OmniGameArena** ↑ **GameWorld** ↑ **Average** ↑

8.7 (−73.3) 2.7 (−24.0) 14.5 (−31.1) 44.3 (−9.6) 17.6 (−34.5) GPT-5.6-Sol 5.3 (−48.7) 2.9 (−21.2) 13.2 (−13.5) 41.6 (−3.3) 15.8 (−21.6) GPT-5.6-Luna 8.7 (−48.0) 2.0 (−18.8) 16.4 (−28.0) 42.0 (−10.8) 17.3 (−26.4) Claude-Opus-5.0 7.3 (−40.0) 1.9 (−17.0) 12.3 (−11.2) 29.6 (−4.4) 12.8 (−18.1) GLM-5.3-Flash 7.3 (−28.7) 3.3 (−9.7) 11.6 (−15.5) 28.5 (−13.3) 12.7 (−16.8) DeepSeek-V4-Flash-Vision

0.0 (+0.0) 1.0 (+0.1) 1.8 (+0.1) 15.1 (+1.3) 4.5 (+0.4) Qwen3.5-0.8B 1.7 (−0.1) 16.3 (−3.5) 4.9 (−0.7) 0.0 (+0.0) 1.5 (+0.6) Qwen3.5-2B 4.1 (−1.1) 27.7 (−1.5) 9.6 (−0.5) 3.3 (+0.0) 3.2 (+0.4) Qwen3.5-9B 4.0 (−5.3) 2.9 (−2.7) 7.6 (−2.1) 25.2 (−4.1) 9.9 (−3.6) Qwen3.5-27B

47.7 (−13.0) 14.4 (−2.2) 21.9 (−3.0) 29.5 (−4.4) 34.0 (+0.7) Gamer-8B-CPT 18.7 (−6.7) 30.2 (−0.1) 65.3 (+18.6) 11.9 (+1.7) 31.5 (+3.4) Gamer-35B-A3B-CPT

**Table 5** **Cross-game performance of CPT policies under real-time interaction.** The final two rows report CPT checkpoints based on Qwen3-VL-8B Dense and Qwen3.5-35B-A3B MoE. The main value is the real-time (RT) score, while parentheses show its difference from idealized time-paused (TP) evaluation, computed as RT−TP. Green indicates a positive difference, red a negative difference, and zero denotes no change. Higher scores are better. The performance of controlled GameScaling-S3 checkpoints is not included in this table.

sensitive to the availability of nearby compositions. The fitted relation summarizes the observed scaling regime across the evaluated distributions. Fitting details and holdout results are provided in Appendix B.3.

Distant unseen games provide a useful negative control. Their validation loss rises again after early adaptation. Fitting the same functional form yields a data exponent close to b = 0. The nominal R2= 0.855 is dominated by static differences across mixtures, while the within-mixture R2is only 0.079. A high overall fit score therefore does not imply continued improvement from additional interaction data.

#### 8.2.4 Cross-Game Performance of CPT Policies

While the controlled GameScaling study reveals how model size and gameplay data affect CPT, an important question remains: whether CPT can translate general-purpose visual understanding into executable control across diverse games. Unlike static visual reasoning, gameplay requires the agent to continuously interpret observations, execute precise actions, and adapt to evolving environments. We therefore evaluate whether CPT-trained policies can achieve effective real-time control across different games and backbone architectures. Table 5 compares two CPT checkpoints, initialized from Qwen3-VL-8B Dense and Qwen3.5-35B-A3B MoE, with general-purpose multimodal baselines on four public game benchmarks. We report real-time (RT) scores as the primary results, together with their signed differences from time-paused (TP) evaluation.

**CPT supports effective cross-game control across Dense and MoE backbones.** The Qwen3-VL-8B CPT policy achieves an average real-time score of 29.5, while the Qwen3.5-35B-A3B MoE CPT policy reaches 31.5. Both exceed the strongest listed general-purpose baseline. The difference is especially clear on MCU, where the two CPT policies score 47.7 and 65.3, respectively. Their results also show complementary strengths across games. The 8B Dense policy achieves 21.9 on OmniGameArena and 34.0 on GameWorld, while the MoE policy performs particularly strongly on MCU. These results extend the scaling analysis from action prediction and validation loss to executable gameplay, and show that the CPT approach is applicable to both Dense and MoE model architectures.

**Real-time evaluation provides a practical measure of control ability.** The paired RT and TP results further highlight the importance of real-time inference for interactive game control. While most general-purpose models experience substantial performance degradation when the game continues advancing during inference, our 8B CPT policy shows only a modest decrease, demonstrating its ability to maintain effective control under real-time constraints. Notably, the MoE CPT policy achieves an average RT–TP improvement of +3.4 points. This positive gain is consistent with its faster inference, which enables more timely interaction with the evolving environment and reduces the accumulation of control errors. These results suggest that low-latency

inference is important not only for preserving gameplay performance but also for fully realizing the capabilities learned through CPT. Further details and results of the 120-configuration GameScaling study are provided in Zhang et al. \[62\]. Table 5 complements the scaling analysis with direct evidence of executable cross-game control. We further investigate the inference optimizations enabling real-time interaction in Sec. 8.6.

**Opportunity Makes the Thief (I)** **Bestial Ferocity** **Model**

**Acc** ↑ **Acc** ↑ Nav. Dialogue Combat UI Nav. Dialogue Combat UI Puzzle

Gemini-3.8-Flash 0.0 35.7 0.0 0.0 16.7 31.2 81.2 50.0 50.0 0.0 45.5 GPT-5.6-Sol 7.1 28.6 0.0 0.0 16.7 28.1 68.8 50.0 100.0 0.0 41.8 GPT-5.6-Luna 7.1 14.3 0.0 0.0 10.0 18.8 43.8 0.0 0.0 0.0 23.6 Claude-Opus-5.0 7.1 21.4 0.0 0.0 13.3 15.6 56.2 50.0 50.0 0.0 29.1 GLM-5.3-Flash 7.1 21.4 0.0 0.0 13.3 15.6 43.8 50.0 0.0 0.0 23.6 DeepSeek-V4-Flash-Vision 14.3 35.7 0.0 0.0 23.3 15.6 56.2 50.0 0.0 0.0 27.3

Qwen3-VL-8B (Base) 0.0 0.0 0.0 0.0 0.0 12.5 18.8 33.3 0.0 0.0 13.9 Gamer-CPT 14.3 50.0 100.0 33.3 34.4 36.5 70.8 100.0 66.7 0.0 47.9 **92.9** **22.2** Gamer-SFT 47.6 100.0 100.0 72.2 55.2 97.9 100.0 100.0 69.1

**Gamer-RL** **69.1** **100.0** **100.0** **80.0** **80.2** **100.0** **100.0** **100.0** **83.6** 88.1 11.1

**Table 6 Long-horizon instruction following across two side quests.** To improve evaluation robustness, we evaluate each task three times and report the averaged success rate (%) of evaluated tasks for each interaction type. Overall accuracy (Acc) divides successful task executions by all evaluated task executions, pooling repeated attempts over the 30 or 55 milestone units. Opportunity Makes the Thief (Part I) and Bestial Ferocity contain 30 and 55 milestones, respectively.

### 8.3 Long-Horizon Instruction Following in Side Quests

The two side quests require the agent to carry out multi-stage tasks while retaining information from earlier interactions. Table 6 reports verified task-execution success rates on Gamer.

**SFT substantially improves long-horizon task execution.** On Opportunity Makes the Thief (Part I), overall accuracy increases from 0.0% for Qwen3-VL-8B to 34.4% after HSR-augmented CPT and 72.2% after SFT. On Bestial Ferocity, the corresponding scores are 13.9%, 47.9%, and 69.1%. Thus, SFT adds 37.8 and 21.2 percentage points over the respective CPT checkpoints. The improvement is visible across distinct interaction types. For example, navigation rises from 14.3% to 47.6% on the first quest, while dialogue increases from 70.8% to 97.9% on the second. These outcomes are consistent with the objective of multi-level instruction tuning, which trains the same action policy to follow goals that span local operations, intermediate subgoals, and longer task sequences.

Both quests involve repeated scene transitions, UI interactions, and changes in objectives. To make progress, the agent must retain relevant information from earlier interactions and use it to decide what to do next. SFT improves performance on held-out tasks, suggesting that task-conditioned reasoning and memory can support this behavior in a familiar game, even when the specific evaluation objectives were excluded from training.

**Online RL further strengthens long-horizon execution.** We perform online RL on the basis of the SFT checkpoint. Relative to its SFT initialization, TA-GRPO improves overall task-execution accuracy from 72.2% to 80.0% on Opportunity Makes the Thief (Part I) and from 69.1% to 83.6% on Bestial Ferocity. These correspond to gains of **7.8** and **14.5 percentage points**, respectively. Navigation accuracy rises from 47.6% to 69.1% on the first quest and from 55.2% to 80.2% on the second. On Bestial Ferocity, dialogue reaches 100% after RL. These results suggest that verified interaction feedback helps refine the policy’s ability to advance toward task goals over extended trajectories.

The gains across both side quests highlight the complementary roles of instruction supervision and online policy optimization. SFT provides task-conditioned decisions and memory, while RL allows the policy to learn from the consequences of its own actions under game-native verification. Importantly, these improvements are obtained without changing the underlying action interface or model architecture. Appendix E provides

## Minigame Types Model

**Acc** ↑ ML NC AC HX JHP GS JM

GPT-6.1-Sol 20.0 37.5 0.0 33.3 14.3 0.0 14.3 17.1 Gemini-3.8-Flash 0.0 0.0 0.0 0.0 0.0 0.0 14.3 2.0 GPT-5.6-Sol 0.0 12.5 0.0 0.0 57.1 0.0 14.3 12.0 GPT-5.6-Luna 0.0 37.5 0.0 0.0 28.6 0.0 14.3 11.5 Claude-Opus-5.0 0.0 12.5 0.0 0.0 57.1 0.0 0.0 9.9 GLM-5.3-Flash 0.0 0.0 0.0 0.0 57.1 0.0 0.0 8.2 DeepSeek-V4-Flash-Vision 0.0 0.0 0.0 0.0 0.0 0.0 14.3 2.0

Qwen3-VL-8B (Base) 0.0 8.3 0.0 0.0 0.0 4.8 9.5 3.2 Gamer-CPT 20.0 37.5 0.0 0.0 23.8 9.5 14.3 15.0 **52.4** Gamer-SFT 40.0 50.0 11.1 11.1 76.2 33.3 39.2

**Gamer-RL** **53.3** **95.8** **22.2** **33.3** **81.0** **38.1** **49.7** 23.8

**Table 7 Instruction generalization across seven minigame types.** To improve evaluation robustness, we evaluate each task three times and report the averaged task success rates (%) on a reduced benchmark of 40 task instances. Each task score is the mean of its valid evaluation attempts. Acc is the unweighted average across the seven game types. ML, NC, AC, HX, JHP, GS, and JM denote Magflow Link, Navigation Compass, Abacus Circuitry, Hexanexus, Janus’s Hidden Passage, Golden Scapegoat, and Janus’s Maze, respectively.

representative training and held-out development rollouts that illustrate how navigation and final-target interactions evolve across checkpoints.

### 8.4 Instruction Generalization across Diverse Minigames

The minigame suite emphasizes instruction following across different gameplay mechanics. This broader coverage is important because the tasks require different combinations of spatial reasoning, rule interpretation, visual matching, and device-level interaction rather than a single repeated control routine. Table 7 reports success for each of the seven types and their unweighted macro-average.

**Instruction tuning broadens success across distinct minigame mechanics.** The seven-type macro-average increases from 3.2% for the base Qwen3-VL-8B to 15.0% for Gamer-CPT and 39.2% for Gamer-SFT, a further gain of 24.2 percentage points after instruction tuning. SFT reaches 76.2% on Janus’s Hidden Passage, 52.4% on Janus’s Maze, and 50.0% on Navigation Compass. It also obtains non-zero mean success in all seven types, compared with three for the base model. The CPT checkpoint already improves the macro-average, providing a useful foundation for responding to gameplay observations and actions. SFT then connects these control capabilities to task-specific goals, which is reflected in improvements across puzzles with different interfaces and completion rules. The evaluation tasks are held out from training, so the comparison measures generalization to new instances and objectives within HSR.

**Online RL further improves performance across diverse mechanics.** Following SFT, Gamer-RL raises the seven-type macro-average from 39.2% to **49.7%**, an additional gain of **10.5 percentage points**. The improvement is particularly pronounced on Navigation Compass, where accuracy increases from 50.0% to 95.8%. RL also improves Magflow Link from 40.0% to 53.3%, Hexanexus from 11.1% to 33.3% and Janus’s Hidden Passage from 76.2% to 81.0%, with additional gains on Abacus Circuitry and Golden Scapegoat. These results extend the benefits of online policy optimization beyond long-horizon quests to tasks involving diverse rules and interaction patterns. Together, the CPT, SFT, and RL stages progressively improve the model’s ability to interpret instructions and execute actions across different game mechanics.

To prevent game types with more tasks from dominating the aggregate, the overall metric first averages attempts within each task and then gives each of the seven types equal weight. This makes the reported improvement a measure of breadth across mechanics rather than only the most frequent minigame.

### 8.5 Impact of Real-Time Rollouts on Online RL

**Real-time interaction is critical for online RL in modern games.** Unlike lightweight simulators, modern games involve continuously evolving environments, complex gameplay mechanics, and state-dependent interactions. In this setting, inference latency affects not only the responsiveness of the deployed agent but also the quality and efficiency of online policy learning. Delayed control can cause subsequent actions to operate on outdated observations, making it harder to obtain timely feedback from the environment. We therefore examine the effect of rollout frequency on RL training, comparing real-time Streaming-vLLM against standard vLLM rollouts. The game continues to advance under both settings.

Original setting Low-FPS control

EMA (*α* = 0.2); faint lines show unsmoothed rewards

## Charmony Kitty

## Dunn

1.0

0.8

0.6

0.4

0.2

0.0

## Pom-Pom

## Youci

1.0

0.8

0.6

0.4

0.2

0.0

## Training Step

## Clara

## Liaison Officer William

## Welt

## Kafka

**Figure 11 Real-time inference improves online RL learning across eight navigation tasks.** Task labels indicate navigation targets. For example, “Pom-Pom” refers to the task of finding the NPC Pom-Pom. Orange solid lines show rewards under the original real-time Streaming-vLLM setting, while blue dashed lines show the 0.6-FPS control representing standard vLLM rollout speed. Real-time inference typically achieves earlier reward improvement and stronger learning over the first 50 plotted training iterations.

**Timely control supports more effective online policy learning.** As shown in Figure 11, real-time StreamingvLLM consistently demonstrates more favorable learning dynamics than the standard vLLM setting across eight navigation tasks. First, real-time rollouts achieve higher rewards from the early stages of training. Timely observation and action execution reduce accumulated interaction errors, allowing the agent to reach intended states more reliably and obtain informative reward feedback more efficiently. Second, real-time training achieves higher reward levels, particularly on tasks involving time-sensitive navigation and interactions, where delayed control can prevent the agent from completing the required action sequences. More importantly, several low-FPS runs exhibit reward collapse in the later stages of training. This behavior suggests that accumulated execution errors can introduce increasingly biased trajectories into online optimization, undermining subsequent policy updates and training stability. In contrast, real-time interaction maintains more reliable environment feedback and supports sustained policy improvement. These observations highlight that low-latency inference is not merely a deployment optimization but an important prerequisite for effective and stable RL training in complex commercial games.

### 8.6 Streaming-vLLM

In addition to low latency, an inference engine must preserve the model’s ability *Streaming video benchmarks.* to understand and respond to continuously arriving visual input. To verify the inference accuracy of our Streaming-vLLM, we further evaluate streaming inference on StreamingBench \[24\] and OVO-Bench \[33\]. For StreamingBench, we use the Real-Time Visual Understanding subset. OVO-Bench evaluates current-event understanding through **Real**, retrieval of earlier information through **Backward**, and delayed response after sufficient evidence through **Forward**.

**StreamingBench**↑ **OVO-Bench**↑ **Method** **Backbone** **Latency**↓ **Memory** **(Real-time)** **(Real / Backward / Forward)**

ReKV \[11\] 71.06 53.9 (62.0 / 48.5 / 51.2) 0.23s 21 GB LLaVA-OV-7B StreamingVLM \[58\] 76.92 55.6 (68.4 / 46.0 / 52.9) 0.21s 16 GB DSCache \[38\] 79.12 57.5 (71.5 / 47.8 / 53.1) 0.30s 16 GB

InfiniPot-V \[16\] 76.40 53.6 (65.9 / 47.6 / 47.9) 0.37s 17 GB Qwen2.5-VL-7B StreamingVLM \[58\] 78.56 52.2 (67.8 / 42.3 / 46.6) 0.31s 17 GB DSCache \[38\] 82.32 55.4 (71.7 / 44.8 / 49.7) 0.49s 17 GB

DSCache \[38\] 83.21 58.2 (78.8 / 46.2 / 49.5) 0.53s 21 GB Qwen3-VL-8B **Streaming-vLLM** **83.29** **62.3** (**80.4** / **54.2** / **52.3**) **0.08s** 22 GB

DSCache \[38\] 80.56 56.3 (74.8 / 50.9 / 43.2) 1.56s 21 GB Qwen3.5-9B **Streaming-vLLM** **83.77** **60.9** (**78.6** / **57.6** / **46.3**) **0.16s** 22 GB

**Table 8 Accuracy, latency, and memory consumption of streaming video understanding.** StreamingBench Real-Time and OVO-Bench scores are reported with query latency and peak GPU memory. Latency and memory consumption are measured on an NVIDIA H200.

We first test whether stateful streaming preserves online visual understanding. The controlled comparison uses the same backbone checkpoint, hardware, numerical precision, decoding configuration, and cache budget across inference methods. We compare Streaming-vLLM against DSCache \[38\], InfiniPot-V \[16\], and a uniform streaming-cache baseline corresponding to the caching strategy used by StreamingVLM \[58\]. The evaluation reports StreamingBench Real-Time accuracy, OVO-Bench Overall and its Real, Backward, and Forward subsets, query latency, and peak GPU memory.

**Streaming-vLLM preserves visual understanding while reducing inference latency.** Table 8 presents matchedbackbone comparisons on two complementary streaming benchmarks. With Qwen3-VL-8B, Streaming-vLLM scores 83.29 on StreamingBench and 62.3 on OVO-Bench, reducing query latency from 0.53 to 0.08 s relative to DSCache. With Qwen3.5-9B, it reaches 83.77 and 60.9, respectively, while latency falls from 1.56 to 0.16 s. The OVO-Bench improvements appear in its Real, Backward, and Forward subsets, suggesting that the retained context remains useful for both incoming visual evidence and information from earlier video frames.

The results are particularly relevant to interactive agents, as reducing latency is only useful if the system can still interpret the observations needed for its next decision. These comparisons show that the serving optimizations do not require sacrificing the measured streaming-video accuracy on either backbone. They also establish a practical connection between efficient context reuse and the real-time policy inference used in our game experiments. Peak memory remains in the same general range as the matched-backbone baselines, with 22 GB reported for Streaming-vLLM. For OVO-Bench Forward, the latency measure excludes the time spent waiting for sufficient visual evidence, separating model computation from the benchmark’s delayed-answer protocol.

#### 8.6.1 Inference Efficiency

We next evaluate Streaming-vLLM on the actual keyboard-mouse interaction workload used by the Verl-based training and evaluation framework. This is the inference path through which policy actions are generated for online TA-GRPO rollouts as well as real-time testing. Table 9 summarizes a controlled step-by-step engineering ablation on a fixed short-horizon interaction sequence on Hopper using the Qwen3.5-35B-A3B MoE model. To evaluate transferability of the serving design beyond this ablation benchmark, Appendix C.4 separately conducts a multi-turn cross-hardware sweep comparing the Qwen3-VL-8B Dense model and Qwen3.5-35B-A3B MoE model across datacenter Ampere and Hopper GPUs, multiple tensor-parallel degrees, and BF16 or W8A8 precision.

The cumulative configurations cover stateful serving, tensor parallelism, operator fusion, parallel overlap, CUDA Graphs, a low-overhead execution backend, quantization, and FSM-guided decoding with BF16 target-model verification.

## Configuration

**ViT** ↓ **Prefill** ↓ **Decode** ↓ **Latency (ms)** ↓ **SR (Hz)** ↑ **CR (Hz)** ↑

Baseline (TP1) 27.90 94.70 1087.00 1306.00 0.77 4.62

+ Stateful Streaming Engine (TP4) 68.89 121.85 874.07 1264.76 0.79 4.74 + Basic Fusion 60.67 154.80 630.51 1042.76 0.96 5.76 + Parallel Overlap 55.74 144.48 507.37 831.82 1.20 7.20 + CUDA Graph 64.06 140.31 179.79 536.66 1.86 11.16

+ Megakernel 16.61 24.19 35.97 87.68 11.41 68.46 + Partial W8A8 Quantization 16.38 23.29 35.23 85.87 11.65 69.90 **+ Guided Decoding** **16.20** **23.06** **15.27** **65.12** **15.36** **92.16**

**Table 9 Cumulative Streaming-vLLM optimization on NVIDIA H200 (Hopper) with Qwen3.5-35B-A3B MoE.** Latencies are in milliseconds. SR is the step rate, and CR is the theoretical six-block control rate derived from SR. The change from TP1 to TP4 incurs communication and synchronization overhead, so per-component speedups need not be monotonic.

**End-to-end performance depends on optimizing the full interaction path.** Table 9 traces successive runtime configurations for the Qwen3.5-35B-A3B MoE model on H200. The initial TP4 streaming configuration offers only a modest change in total latency relative to the TP1 baseline. Vision processing, prefill, and autoregressive decoding impose different computational and communication costs, so accelerating one component does not necessarily reduce the complete request time by the same proportion. This motivates the use of architectureaware kernels and overlapping execution rather than relying on tensor parallelism alone. Because some configurations also change profiling boundaries, the table reports cumulative system improvements rather than isolated single-factor effects.

**Cumulative runtime optimizations yield a substantial latency reduction.** Operator fusion, parallel overlap, CUDA Graph replay, and the low-overhead megakernel backend progressively reduce request latency. FSMguided drafting further shortens action generation, while BF16 target-model verification preserves the target policy’s acceptance decision. Together, these cumulative optimizations reduce end-to-end latency from approximately 1.31 s to 65 ms, which is a **20.1**× **speedup** on the measured H200 MoE configuration. The largest gains emerge when the runtime addresses vision processing, context handling, and decoding as a single interactive workload. Appendix C.4 extends the system evaluation to representative Dense and MoE configurations on A800 and H200 GPUs.

The latency reduction also increases the capacity to produce executable action packets within a fixed wall-clock interval. Table 9 reports the corresponding step rate (SR) and a theoretical control rate (CR) obtained by multiplying SR by the six action blocks per packet. These are throughput-derived capacities, not direct measurements of the client’s realized game frame rate, which follows its own execution schedule. This distinction allows the system results to quantify available inference headroom without conflating request throughput with observed gameplay cadence.

## 9 Conclusion

Gamer learns to control diverse and complex games through a shared keyboard-and-mouse interface. It combines large-scale continued pre-training, task-conditioned supervised fine-tuning, and temporal-aware reinforcement learning to learn transferable control, long-horizon reasoning, and persistent memory. StreamingvLLM supports both training and deployment, enabling real-time interaction and efficient online rollouts while reducing latency-induced bias in reinforcement learning. At inference time, Gamer acts through visual observations and device-level controls without privileged game state or game-engine modifications. Environment-side task verification is used separately to provide online RL rewards. These capabilities could effectively reduce development costs through automated testing, faster game iteration, and new gameplay mechanics. By supporting real-time interaction without game-specific infrastructure, Gamer offers a basis for agents that learn and improve across complex 3D games and other interactive environments.

## 10 Limitations and Future Work

Several main directions remain for extending Gamer’s scope and accessibility. First, our evaluation covers a selected set of environments and task structures. The shared observation-action interface provides a basis for extending joint post-training and systematic evaluation to broader interactive settings. Our preliminary results suggest the potential for improving performance and generalization by scaling relevant gameplay data across a broader range of environments. These benefits depend on the coverage and composition of the training experience.

Second, Streaming-vLLM enables real-time interaction on the evaluated GPU platforms, while further reductions in serving costs would support wider deployment. Model compression and additional runtime optimizations offer promising directions for extending this efficiency to more resource-constrained settings while preserving responsiveness and task performance.

Third, although Gamer improves the trade-off between response latency and task performance in the evaluated settings, reasoning capability may remain a bottleneck in environments that demand deeper deliberation. Fast, continuous interaction alone does not ensure the ability to solve complex strategic problems. Our framework provides a foundation for exploring hierarchical game agents that combine a larger model for deliberative System 2 reasoning with a fast model for reactive System 1 execution. Such architectures could coordinate longer-term planning with timely control, extending the range of tasks that agents can handle under real-time constraints.

## Contributions

All core contributors contributed equally to this work.

## Core Contributors

Run Luo1,2,†, Kuan Zhang1,3,†, Qi Deng1, Yukun Chen1,4,†, Zhihao Yang1,4,†, Yufei Zhang1, Renrong Hu1, Yi Zhang1,5,†

## Contributors

Guiyu Ma6,†, Tianyu Fan1, Longze Chen4,†, Hao Sun3, Jiaming Li4,†, Jiaming Yang1, Xiaohao Liu2, Tao Tan1, Minzheng Wang4,†, Hangtian Jia1, Shuai Yuan1, Lvdi Wang1, Xiao Liu1, Chao Ma1, Yuting Zou1

## Supervisors

Yinhe Zheng1, Xiaobo Xia5, Dawei Jiang1, Shaoqing Ren5

## Affiliations

1miHoYo Honkai AI R&D Team, 2National University of Singapore, 3Tsinghua University, 4University of Chinese Academy of Sciences,5University of Science and Technology of China,6Xi’an Jiaotong University

## Core Contribution Details

## Continual Pre-Training

Run Luo, Kuan Zhang

## Supervised Fine-Tuning

Run Luo, Yukun Chen

## Reinforcement Learning

Run Luo, Qi Deng, Zhihao Yang

† Work done while interning at miHoYo.

## Data Collection and Construction

Run Luo, Kuan Zhang, Qi Deng, Yukun Chen, Zhihao Yang

## Training and Inference Infrastructure

Run Luo, Qi Deng, Yufei Zhang

## Benchmarking and Evaluation

Run Luo, Kuan Zhang, Qi Deng, Yukun Chen, Zhihao Yang, Renrong Hu, Yi Zhang

## Acknowledgment

We thank all members of the Gamer project for their dedication and collaboration throughout this work. We also thank our colleagues, including Kongyang Liu, Wangqin Fu, Qi Qin, Yupeng Zhu, Rui Dong, Haiyun Gu, Xiyu Zhao, Ran Fang, and Ange Tang, for their valuable support. We are grateful to teams across miHoYo for the technical and organizational support that made this research possible.

## References

\[1\] Anthropic. System card: Claude Opus 5. System card, 2026. URL https://www.anthropic.com/ claude-opus-5-system-card.

\[2\] Jinze Bai, Shuai Bai, Shusheng Yang, Shijie Wang, Sinan Tan, Peng Wang, Junyang Lin, Chang Zhou, and Jingren Zhou. Qwen-vl: A frontier large vision-language model with versatile abilities. arXiv preprint arXiv:2308.12966, 2023.

\[3\] Shuai Bai, Yuxuan Cai, Ruizhe Chen, Keqin Chen, Xionghui Chen, Zesen Cheng, Lianghao Deng, Wei Ding, Chang Gao, Chunjiang Ge, et al. Qwen3-vl technical report. arXiv preprint arXiv:2511.21631, 2025.

\[4\] Bowen Baker, Ilge Akkaya, Peter Zhokhov, Joost Huizinga, Jie Tang, Adrien Ecoffet, Brandon Houghton, Raul Sampedro, and Jeff Clune. Video PreTraining (VPT): Learning to Act by Watching Unlabeled Online Videos. In NeurIPS, pages 24639–24654, 2022.

\[5\] Richard H Byrd, Peihuang Lu, Jorge Nocedal, and Ciyou Zhu. A limited memory algorithm for bound constrained optimization. SIAM Journal on Scientific Computing, 16(5):1190–1208, 1995.

\[6\] Tianle Cai, Yuhong Li, Zhengyang Geng, Hongwu Peng, Jason D. Lee, Deming Chen, and Tri Dao. Medusa: Simple LLM inference acceleration framework with multiple decoding heads. In ICML, 2024.

\[7\] Zhe Chen, Weiyun Wang, Yue Cao, Yangzhou Liu, Zhangwei Gao, Erfei Cui, Jinguo Zhu, Shenglong Ye, Hao Tian, Zhaoyang Liu, Lixin Gu, Xuehui Wang, Qingyun Li, Yimin Ren, Zixuan Chen, Jiapeng Luo, Jiahao Wang, Tan open-source multimodal models with model, data, and test-time scaling. arXiv preprint arXiv:2412.05271, 2024.

Jiang, Bo Wang, Conghui He, Botian Shi, Xingcheng Zhang, Han Lv, Yi Wang, Wenqi Shao, Pei Chu, Zhongying

Tu, Tong He, Zhiyong Wu, Huipeng Deng, Jiaye Ge, Kai Chen, Kaipeng Zhang, Limin Wang, Min Dou, Lewei Lu,

Xizhou Zhu, Tong Lu, Dahua Lin, Yu Qiao, Jifeng Dai, and Wenhai Wang. Expanding performance boundaries of

\[8\] Zhe Chen, Weiyun Wang, Hao Tian, Shenglong Ye, Zhangwei Gao, Erfei Cui, Wenwen Tong, Kongzhi Hu, Jiapeng Luo, Zheng Ma, et al. How far are we to gpt-4v? closing the gap to commercial multimodal models with open-source suites. Science China Information Sciences, 2024.

\[9\] Suhwan Choi, Jaeyoon Jung, Haebin Seong, Minchan Kim, Minyeong Kim, Yongjun Cho, Yoonshik Kim, Yubeen Park, Youngjae Yu, and Yunsung Lee. D2E: Scaling Vision-Action Pretraining on Desktop Data for Transfer to Embodied AI. In ICLR, 2026.

\[10\] DeepSeek-AI. DeepSeek-V4-Flash-Vision-Exp, 2026. URL https://huggingface.co/deepseek-ai/ DeepSeek-V4-Flash-Vision-Exp. Model card; builds on the DeepSeek-V4-Flash architecture with visual modules.

\[11\] Shangzhe Di, Zhelun Yu, Guanghao Zhang, Haoyuan Li, Hao Cheng, Bolin Li, Wanggui He, Fangxun Shu, Hao Jiang, et al. Streaming video question-answering with in-context video kv-cache retrieval. In ICLR, 2025.

\[12\] Linxi Fan, Guanzhi Wang, Yunfan Jiang, Ajay Mandlekar, Yuncong Yang, Haoyi Zhu, Andrew Tang, De-An Huang, Yuke Zhu, and Anima Anandkumar. MineDojo: Building Open-Ended Embodied Agents with Internet-Scale Knowledge. In NeurIPS, pages 18343–18362, 2022.

\[13\] Google DeepMind. Gemini 3.8 Flash model card. Model card, 2026. URL https://deepmind.google/models/ model-cards/gemini-3-8-flash.

\[14\] Dong Guo, Faming Wu, Feida Zhu, Fuxing Leng, Guang Shi, Haobin Chen, Haoqi Fan, Jian Wang, Jianyu Jiang, and Others. Seed1.5-vl technical report. arXiv preprint arXiv:2505.07062, 2025.

\[15\] William H. Guss, Brandon Houghton, Nicholay Topin, Phillip Wang, Cayden Codel, Manuela Veloso, and Ruslan Salakhutdinov. MineRL: A Large-Scale Dataset of Minecraft Demonstrations. In IJCAI, pages 2442–2448, 2019.

\[16\] Minsoo Kim, Kyuhong Shim, Jungwook Choi, and Simyung Chang. InfiniPot-V: Memory-Constrained KV Cache Compression for Streaming Video Understanding. In NeurIPS, pages 138983–139013, 2025.

\[17\] Woosuk Kwon, Zhuohan Li, Siyuan Zhuang, Ying Sheng, Lianmin Zheng, Cody Hao Yu, Joseph Gonzalez, Hao Zhang, and Ion Stoica. Efficient Memory Management for Large Language Model Serving with PagedAttention. In SOSP, pages 611–626, 2023.

\[18\] Yaniv Leviathan, Matan Kalman, and Yossi Matias. Fast inference from transformers via speculative decoding. In ICML, pages 19274–19286, 2023.

\[19\] Ang Li, Charles L. Wang, Deqing Fu, Kaiyu Yue, Zikui Cai, Wang Bill Zhu, et al. Zebra-CoT: A dataset for interleaved vision-language reasoning. In ICLR, 2026.

\[20\] Bo Li, Yuanhan Zhang, Dong Guo, Renrui Zhang, Feng Li, Hao Zhang, et al. LLaVA-OneVision: Easy visual task transfer. Transactions on Machine Learning Research, 2025.

\[21\] Yuhui Li, Fangyun Wei, Chao Zhang, and Hongyang Zhang. EAGLE: Speculative sampling requires rethinking feature uncertainty. In ICML, 2024.

\[22\] Zaijing Li, Yuquan Xie, Rui Shao, Gongwei Chen, Dongmei Jiang, and Liqiang Nie. Optimus-1: Hybrid Multimodal Memory Empowered Agents Excel in Long-Horizon Tasks. In NeurIPS, pages 49881–49913, 2024.

\[23\] Shalev Lifshitz, Keiran Paster, Harris Chan, Jimmy Ba, and Sheila McIlraith. STEVE-1: A Generative Model for Text-to-Behavior in Minecraft. In NeurIPS, pages 69900–69929, 2023.

\[24\] Junming Lin, Zheng Fang, Chi Chen, Haoxuan Cheng, Zihao Wan, Fuwen Luo, Ziyue Wang, Peng Li, Yang Liu, and Maosong Sun. Streamingbench: Assessing the gap for mllms to achieve streaming video understanding. In ICASSP, pages 12147–12151, 2026.

\[25\] Mingxian Lin, Shengju Qian, Yuqi Liu, Yi-Hua Huang, Yiyu Wang, Wei Huang, et al. OmniGameArena: A unified UE5 benchmark for VLM game agents with improvement dynamics. arXiv preprint arXiv:2606.09826, 2026.

\[26\] Meng Luo, Yanlin Li, Hao Li, Hongzhan Lin, Pengfei Zhou, Tianjie Ju, Ran Zhang, Yeying Jin, Mong-Li Lee, and Wynne Hsu. Ai for games in the foundation model era. arXiv preprint arXiv:2609.16679, 2026.

\[27\] Run Luo, Lu Wang, Wanwei He, Longze Chen, Jiaming Li, and Xiaobo Xia. Gui-r1: A generalist r1-style vision-language action model for gui agents. arXiv preprint arXiv:2504.10458, 2025.

\[28\] Run Luo, Xiaobo Xia, Lu Wang, Longze Chen, Renke Shan, Jing Luo, Min Yang, and Tat-Seng Chua. Next-omni: Towards any-to-any omnimodal foundation models with discrete flow matching. In ICLR, pages 147298–147334, 2026.

\[29\] Loïc Magne, Anas Awadalla, Guanzhi Wang, Yinzhen Xu, Joshua Belofsky, Fengyuan Hu, Joohwan Kim, Ludwig Schmidt, Georgia Gkioxari, Jan Kautz, Yisong Yue, Yejin Choi, Yuke Zhu, and Linxi Fan. NitroGen: An Open Foundation Model for Generalist Gaming Agents. In CVPR, pages 21511–21521, 2026.

\[30\] Xupeng Miao, Gabriele Oliaro, Zhihao Zhang, Xinhao Cheng, Zeyu Wang, Zhengxin Zhang, et al. SpecInfer: Accelerating large language model serving with tree-based speculative inference and verification. In ASPLOS, pages 932–949, 2024.

\[31\] Volodymyr Mnih, Koray Kavukcuoglu, David Silver, Andrei A Rusu, Joel Veness, Marc G Bellemare, Alex Graves, learning. Nature, 518(7540):529–533, 2015.

Martin Riedmiller, Andreas K Fidjeland, Georg Ostrovski, et al. Human-level control through deep reinforcement

\[32\] Dang Nguyen, Jian Chen, Yu Wang, Gang Wu, Namyong Park, Zhengmian Hu, Hanjia Lyu, Junda Wu, Ryan Aponte, Yu Xia, et al. Gui agents: A survey. In ACL Findings, pages 22522–22538, 2025.

\[33\] Junbo Niu, Yifei Li, Ziyang Miao, Chunjiang Ge, Yuanhang Zhou, Qihao He, Xiaoyi Dong, Haodong Duan, Shuangrui Ding, Rui Qian, et al. Ovo-bench: How far is your video-llms from real-world online video understanding? In CVPR, pages 18902–18913, 2025.

\[34\] OpenAI. GPT-5.6 preview system card, June 2026. URL https://deploymentsafety.openai.com/ gpt-5-6-preview. Official system card, published 26 June 2026; accessed 2026-07-31.

\[35\] OpenAI. Addendum to GPT-6 Astra System Card: GPT-6.1 Sol, September 2026. URL https:// deploymentsafety.openai.com/gpt-6-1-sol.

\[36\] Mingyu Ouyang, Siyuan Hu, Kevin Qinghong Lin, Hwee Tou Ng, and Mike Zheng Shou. GameWorld: Towards standardized and verifiable evaluation of multimodal game agents. arXiv preprint arXiv:2604.07429, 2026.

\[37\] Mingyu Ouyang, Yiran Wang, Siyuan Hu, Xingyilang Yin, Huiqiang Sun, Guangzhi Wang, Junfu Pu, Cheng Cheng, Honghao Chen, Ying Shan, Mike Zheng Shou, and Hwee Tou Ng. Player-1: Learning to play from synthetic experience, 2026.

\[38\] Zhanzhong Pang, Dibyadip Chatterjee, Fadime Sener, and Angela Yao. Decouple and cache: Kv cache construction for streaming video understanding. arXiv preprint arXiv:2605.01858, 2026.

\[39\] Haoran Que, Jiaheng Liu, Ge Zhang, Chenchen Zhang, Xingwei Qu, Yinghao Ma, Feiyu Duan, Zhiqi Bai, Jiakai Wang, Yuanxing Zhang, Xu Tan, Jie Fu, Jiamang Wang, Lin Qu, Wenbo Su, and Bo Zheng. D-CPT Law: Domain-specific Continual Pre-Training Scaling Law for Large Language Models. In NeurIPS, pages 90318–90354, 2024.

\[40\] Qwen Team. Qwen3.5: Towards native multimodal agents, February 2026. URL https://qwen.ai/blog?id= qwen3.5.

\[41\] Maria Abi Raad, Arun Ahuja, Catarina Barros, Frederic Besse, Andrew Bolt, Adrian Bolton, Bethanie Brownfield, Gavin Buttimore, Max Cant, Sarah Chakera, et al. Scaling instructable agents across many simulated worlds. arXiv preprint arXiv:2404.10179, 2024.

\[42\] Scott Reed, Konrad Żołna, Emilio Parisotto, Sergio Gómez Colmenarejo, Alexander Novikov, Gabriel Barth-Maron, Mai Giménez, Yury Sulsky, Jackie Kay, Jost Tobias Springenberg, Tom Eccles, Jake Bruce, Ali Razavi, Ashley Edwards, Nicolas Heess, Yutian Chen, Raia Hadsell, Oriol Vinyals, Mahyar Bordbar, and Nando de Freitas. A Generalist Agent. Transactions on Machine Learning Research, 2022.

\[43\] Zhihong Shao, Peiyi Wang, Qihao Zhu, Runxin Xu, Junxiao Song, Xiao Bi, Haowei Zhang, Mingchuan Zhang, YK Li, Yang Wu, et al. Deepseekmath: Pushing the limits of mathematical reasoning in open language models. arXiv preprint arXiv:2402.03300, 2024.

\[44\] Guangming Sheng, Chi Zhang, Zilingfeng Ye, Xibin Wu, Wang Zhang, Ru Zhang, Yanghua Peng, Haibin Lin, and Chuan Wu. Hybridflow: A flexible and efficient rlhf framework. arXiv preprint arXiv: 2409.19256, 2024.

\[45\] Weihao Tan, Xiangyang Li, Yunhao Fang, Heyuan Yao, Shi Yan, Hao Luo, Tenglong Ao, Huihui Li, Hongbin Ren, Bairen Yi, et al. Lumine: An open recipe for building generalist agents in 3d open worlds. arXiv preprint arXiv:2511.08892, 2025.

\[46\] Jingqi Tong, Jixin Tang, Hangcheng Li, Yurong Mou, Ming Zhang, Jun Zhao, Yanbo Wen, Fan Song, Jiahao Zhan, Yining Zheng, Weifeng Ge, Guanhua Chen, Tao Gui, Xipeng Qiu, Qi Zhang, and Xuanjing Huang. Game-RL: Synthesizing Multimodal Verifiable Game Data to Boost VLMs’ General Reasoning. In ICLR, 2026.

Yuyang Lu, Chaoran Tao, Zhiyuan Guo, Jizhou Yu, Tianhao Cheng, Zhiheng Xi, Changhao Jiang, Zhangyue Yin,

\[47\] Oriol Vinyals, Igor Babuschkin, Wojciech M Czarnecki, Michaël Mathieu, Andrew Dudzik, Junyoung Chung, David H Choi, Richard Powell, Timo Ewalds, Petko Georgiev, et al. Grandmaster level in starcraft ii using multi-agent reinforcement learning. Nature, 575(7782):350–354, 2019.

\[48\] Guanzhi Wang, Yuqi Xie, Yunfan Jiang, Ajay Mandlekar, Chaowei Xiao, Yuke Zhu, Linxi Fan, and Anima Anandkumar. Voyager: An Open-Ended Embodied Agent with Large Language Models. arXiv preprint arXiv:2305.16291, 2023.

\[49\] Peng Wang, Shuai Bai, Sinan Tan, Shijie Wang, Zhihao Fan, Jinze Bai, Keqin Chen, Xuejing Liu, Jialin Wang, Wenbin Ge, Yang Fan, Kai Dang, Mengfei Du, Xuancheng Ren, Rui Men, Dayiheng Liu, Chang Zhou, Jingren

Zhou, and Junyang Lin. Qwen2-vl: Enhancing vision-language model’s perception of the world at any resolution.

arXiv preprint arXiv:2409.12191, 2024.

\[50\] Shuai Wang, Weiwen Liu, Jingxuan Chen, Yuqi Zhou, Weinan Gan, Xingshan Zeng, Yuhan Che, Shuai Yu, Xinlong Hao, Kun Shao, et al. Gui agents with foundation models: A comprehensive survey. arXiv preprint arXiv:2411.04890, 2024.

\[51\] Yiran Wang, Xingyilang Yin, Junfu Pu, Guangzhi Wang, Kaifeng Li, Mingyu Ouyang, Huiqiang Sun, Lingen Li, Cheng Cheng, Wangbo Yu, et al. Gamehorizon suite: Multi-horizon data and evaluation in gameplay. arXiv preprint arXiv:2609.25001, 2026.

\[52\] Zihao Wang, Shaofei Cai, Guanzhou Chen, Anji Liu, Xiaojian (Shawn) Ma, and Yitao Liang. Describe, Explain, Plan and Select: Interactive Planning with LLMs Enables Open-World Multi-Task Agents. In NeurIPS, pages 34153–34189, 2023.

\[53\] Zihao Wang, Shaofei Cai, Zhancun Mu, Haowei Lin, Ceyao Zhang, Xuejie Liu, Qing Li, Anji Liu, Xiaojian Ma, and Yitao Liang. OmniJARVIS: Unified Vision-Language-Action Tokenization Enables Open-World Instruction Following Agents. In NeurIPS, pages 73278–73308, 2024.

\[54\] Zihao Wang, Shaofei Cai, Anji Liu, Yonggang Jin, Jinbing Hou, Bowei Zhang, Haowei Lin, Zhaofeng He, Zilong Zheng, Yaodong Yang, Xiaojian Ma, and Yitao Liang. JARVIS-1: Open-World Multi-Task Agents With Memory- Augmented Multimodal Language Models. IEEE Transactions on Pattern Analysis and Machine Intelligence, 47 (3):1894–1907, 2025.

\[55\] Zihao Wang, Xujing Li, Yining Ye, Junjie Fang, Haoming Wang, Longxiang Liu, Shihao Liang, Junting Lu, Zhiyong Wu, Jiazhan Feng, et al. Game-tars: Pretrained foundation models for scalable generalist multimodal game agents. arXiv preprint arXiv:2510.23691, 2025.

\[56\] Marek Wydmuch, Michał Kempka, and Wojciech Jaśkowski. ViZDoom Competitions: Playing Doom from Pixels.

IEEE Transactions on Games, 11(3):248–259, 2019.

\[57\] Guangxuan Xiao, Yuandong Tian, Beidi Chen, Song Han, and Mike Lewis. Efficient Streaming Language Models with Attention Sinks. In ICLR, 2024.

\[58\] Ruyi Xu, Guangxuan Xiao, Yukang Chen, Liuning He, Kelly Peng, Yao Lu, and Song Han. StreamingVLM: Real-Time Understanding for Infinite Video Streams. In ICLR, volume 2026, pages 61463–61475, 2026.

\[59\] Shusheng Yang, Jihan Yang, Pinzhi Huang, Ellis Brown, Zihao Yang, Yue Yu, et al. Cambrian-S: Towards spatial supersensing in video. In ICLR, 2026.

\[60\] Yuguang Yue, Irakli Salia, Samuel Hunt, Chris Green, Wenzhe Shi, and Jonathan J Hunt. Scaling behavior cloning improves causal reasoning: An open model for real-time video game playing. arXiv preprint arXiv:2601.04575, 2026.

\[61\] Z.ai. GLM-5.3-Flash: Frontier intelligence, flash cost, 2026. URL https://z.ai/blog/glm-5.3-flash.

\[62\] Kuan Zhang, Yukun Chen, Zhihao Yang, Yue Su, Xiangnan Wu, Zirong Chen, Run Luo, Jinkun Hou, Tao Tan, Yinhe Zheng, and Yiming Li. Scaling in games: Continued pre-training for embodied agents in diverse virtual worlds. arXiv preprint arXiv:2610.28698, 2026.

\[63\] Kuan Zhang, Yukun Chen, Zhihao Yang, Yue Su, Xiangnan Wu, Zirong Chen, Run Luo, Tao Tan, Yinhe Zheng, and Yiming Li. Video-arena: A scalable agentic video benchmark for spatiotemporal capability. arXiv preprint arXiv:2610.14158, 2026.

\[64\] Kuan Zhang, Dongchen Liu, Qiyue Zhao, Jinkun Hou, Xinran Zhang, Qinlei Xie, Miao Liu, and Yiming Li. Gameverse: Can vision-language models learn from video-based reflection? In ICML, pages 157348–157420, 2026.

\[65\] Kuan Zhang, Dongchen Liu, Qiyue Zhao, Tianyu Xin, Yue Su, Haisheng Wang, Han Yin, Hongbo Ma, Peize Li, Tianjun Gu, Xiangnan Wu, Xinran Zhang, Yongxuan Li, Zirong Chen, and Yiming Li. Towards generalist game players: An investigation of foundation models in the game multiverse. arXiv preprint arXiv:2605.09965, 2026.

\[66\] Wenqi Zhang, Mengna Wang, Gangao Liu, Huixin Xu, Yiwei Jiang, Yongliang Shen, et al. Embodied-Reasoner: Synergizing visual search, reasoning, and action for embodied interactive tasks. In ACL, pages 41178–41207, 2026.

\[67\] Lianmin Zheng, Liangsheng Yin, Zhiqiang Xie, Chuyue Sun, Jeff Huang, Cody Hao Yu, et al. SGLang: Efficient execution of structured language model programs. In NeurIPS, 2024.

\[68\] Xinyue Zheng, Haowei Lin, Kaichen He, Zihao Wang, Zilong Zheng, and Yitao Liang. Mcu: An evaluation framework for open-ended game agents. arXiv preprint arXiv:2310.08367, 2023.

## Appendix

## A

**Related Work** . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

A.1 Generalist Game Agents . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

A.2 Scalable Gameplay Learning . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

A.3 Memory and Long-Horizon Interaction . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

## B

**CPT Scaling and Cross-Game Generalization** . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

B.1 Data Mixtures and Validation Distributions . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

B.2 Scaling Results from GameScaling . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

B.3 Composition-Aware Scaling-Law Fitting . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

B.4 Scaling Robustness and Predictive Uncertainty . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

B.5 Frontier-Model Progress and CPT Transfer . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

B.6 Test-Time Interaction Budgets . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

## C Streaming-vLLM Implementation Details

. . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

C.1 FSM-Guided Drafting and BF16 Verification . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

C.2 Incremental RoPE Cache Refresh . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

C.3 Hardware and Model-Architecture Coverage . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

C.4 Latency Composition and Control-Rate Interpretation . . . . . . . . . . . . . . . . . . . . . . . . . . .

## D

**Honkai: Star Rail Evaluation Protocol and Taxonomy** . . . . . . . . . . . . . . . . . . . . . . . . . . . .

D.1 World Diversity and Interactive Complexity . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

D.2 Combat Mechanics and Strategic Decision-Making . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

D.3 Long-Horizon Milestones . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

D.4 Minigame Coverage and Visualization . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

## E

**Rollout Visualization and Qualitative Case Study** . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

## F Training Recipe and Reproducibility Details

. . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

F.1 Unified Verl-Based Training and Inference . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

F.2 Training Configuration and Data Separation . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

F.3 Execution Protocol and Reproducibility . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

## A Related Work

**A.1** **Generalist Game Agents**

Research on game-playing agents has expanded from environment-specific policies to general models combining

perception, reasoning, memory, and executable control. Large-scale behavioral pretraining provides one

route: VPT \[4\] learns Minecraft control from internet videos labeled by an inverse dynamics model, while

STEVE-1 \[23\] extends this paradigm to language-conditioned behavior. Other systems, including DEPS \[52\],

Voyager \[48\], JARVIS-1 \[54\], Optimus-1 \[22\], and OmniJARVIS \[53\], incorporate planning, reusable skills,

and memory to support increasingly complex tasks.

Recent work further targets generalization across tasks and worlds. Gato \[42\] and SIMA \[41\] study shared

policies across heterogeneous environments, while Game-TARS \[55\] and Lumine \[45\] combine reasoning,

memory, and native keyboard–mouse control for extended gameplay. NitroGen \[29\] and OpenP2P \[60\] instead

emphasize scalable visual policy learning from broad gameplay data. These approaches address different

aspects of generalist gameplay, typically emphasizing cross-environment reactive control or extended reasoning

under more specialized training settings. We combine cross-game continued pre-training with task-oriented

policy optimization for sustained interaction.

**A.2** **Scalable Gameplay Learning**

Progress in game agents increasingly relies on large and heterogeneous interaction data. MineRL \[15\] and

MineDojo \[12\] provide structured demonstrations and multimodal resources, while VPT \[4\] scales behavioral

learning through inverse dynamics. D2E \[9\], NitroGen \[29\], and OpenP2P \[60\] broaden supervision through

desktop trajectories, visible control overlays, and inverse-dynamics-labeled gameplay. GameHorizon \[51\]

further introduces multi-level annotations spanning operations, subgoals, and strategies.

Transfer also depends on model size and data composition. General scaling and continual-pretraining studies

show that performance depends jointly on model capacity, data budget, and domain mixture. In gameplay,

VPT \[4\] demonstrates the value of large-scale behavioral pretraining, while OpenP2P \[60\] studies scaling

through both predictive performance and causal behavior. GameScaling varies model size, interaction budget,

and game composition to distinguish between gains obtained by learning a shared control interface and

gains that depend on target-relevant gameplay. Scale alone is not sufficient for task-oriented gameplay.

Effective policy learning also requires supervision that connects local actions with higher-level objectives.

GameHorizon \[51\] introduces temporal hierarchy into gameplay supervision, while OmniJARVIS \[53\] and

Lumine \[45\] combine reasoning, memory, and staged training. We train the policy with supervision at the

operation, subgoal, and task levels, and retain compact task summaries across context boundaries.

**A.3** **Memory and Long-Horizon Interaction**

Sustained gameplay also requires agents to retain task-relevant information after earlier interactions leave

the active context. Existing agents address this through reusable skills, retrieved experience, or compressed

interaction histories. Voyager stores executable skills, JARVIS-1 \[54\] and Optimus-1 \[22\] retrieve accumulated

experience, and Game-TARS \[55\] combines recent interactions with compressed textual history. Omni-

JARVIS \[53\] and Lumine \[45\] further integrate memory with reasoning and action generation. We explicitly

supervise task summaries and use them as persistent task state during supervised training, online policy

optimization, and streaming inference.

Feedback-based optimization provides a complementary mechanism for improving extended behavior. GRPO \[43\]

optimizes relative advantages across groups of sampled outputs, while GUI-R1 \[27\] and Game-RL \[46\] adapt

reinforcement learning to executable GUI actions and multimodal game reasoning. Game-TARS \[55\] also

refines thought–action trajectories through action-consistency-based filtering. We optimize finite trajectory

segments linked by compressed memory, updating task-state maintenance and executable behavior together.

Long-horizon interaction must also operate under bounded context and latency. StreamingLLM \[57\] maintains

stable inference with a fixed attention window, while InfiniPot-V \[16\], DSCache \[38\], and StreamingVLM \[58\]

explore compressed or structured memory for continuous visual streams. Serving techniques such as PagedAt-

tention \[17\] and speculative decoding further reduce autoregressive inference cost. These directions are largely

Mixture Worlds MC share Largest share Eff. worlds Inv. Simpson

S1 100.0% 100.0% 1.0 1.0

S2 51.4% 51.4% 14.5 3.7

S3 27.1% 27.1% 35.2 11.9

S4 2.8% 4.2% 60.1 52.6

S5 0.0% 4.3% 58.7 51.0

**Table 10 Measured diversity of the CPT game mixtures.** World labels are canonicalized across sources. Effective

worlds denotes exponential Shannon diversity, while the inverse Simpson index emphasizes high-probability worlds.

studied separately from long-horizon policy optimization. Our streaming engine uses bounded memory, cache

reuse, and the task representation learned during training to sustain interaction within context and latency

limits.

Gamer combines cross-game behavioral scaling, multi-level task supervision, and memory-supported long-

horizon interaction in one policy.

## B CPT Scaling and Cross-Game Generalization

**B.1** **Data Mixtures and Validation Distributions**

The controlled CPT grid holds its source inventory fixed while varying the share of Minecraft trajectories.

S1 uses Minecraft exclusively. S2-S4 draw from the same 80 canonical game labels with different sampling

weights, and S5 removes Minecraft, leaving 79 labels. You can find more details in Table 10. Consequently,

the five mixtures should not be interpreted as a monotonic increase in the number of game worlds. We

summarize diversity using the effective number of worlds, exp(−P

wpw log pw), which accounts for the balance

of gameplay samples across game labels.

The fixed non-Minecraft pool contains 124 source-stream labels mapping to 79 canonical game labels. The

three validation distributions separate Minecraft held-out clips, training-covered game clips, and title-disjoint

unseen-game clips. The latter is game-balanced, with 28 unseen titles and 160 clips per title (4,480 clips in

total). Grouping by source recording and removing title aliases limit overlap between training and validation.

These splits distinguish transfer of the action interface from gains limited to games in the training mixture.

**B.2** **Scaling Results from GameScaling**

This subsection collects the scaling results from GameScaling \[62\] summarized in Sec. 8.2. These results

characterize how model size, gameplay budget, and game composition affect CPT within the evaluated

configurations and provide context for Gamer’s CPT stage.

## keys loss

## mouse loss

0.8

1.4

0.10

0.7

1.3

1.2

0.6

0.08

1.1

0.5

1.0

0.06

0.4

0.9

0.04

0.3

0.8

0.7

0.2

0.02

1,600

**Gameplay hours**

1,600

**Gameplay hours**

2B S1 2B S4 9B S1 9B S4 27B S1 27B S4

## format loss

## accuracy of direction

0.65

0.60

0.55

0.50

0.45

0.40

1,600

**Gameplay hours**

1,600

**Gameplay hours**

**Figure 12 Early adaptation to the shared keyboard-mouse interface.** The figure reports keyboard, mouse, and

action-format losses together with directional prediction accuracy for 2B, 9B, and 27B models under the S1 and S4

mixtures. The horizontal axis denotes cumulative gameplay hours. Results from GameScaling \[62\].

**0.8B**

**2B**

0.38

0.36

0.34

0.32

0.30

0.28

0.26 1,600

1,600

Base model: 0.42

Base model: 0.42

0.25

0.24

0.23

0.22

0.21

0.20

1,600

1,600

0.24

Base model: 0.38

Base model: 0.38

0.23

0.22

**100h**

**100h**

**1,600h**

**1,600h**

0.21

0.20

0.19

0.18

1,600

1,600

0.22

Base model: 0.31

Base model: 0.31

0.21

0.20

0.19

0.18

0.17

1,600

**Gameplay hours**

1,600

**Gameplay hours**

S1 S2 S3 S4 S5

**9B**

**27B**

1,600

1,600

Base model: 0.33

Base model: 0.33

1,600

1,600

Base model: 0.30

Base model: 0.31

**100h**

**100h**

**1,600h**

**1,600h**

1,600

1,600

Base model: 0.24

Base model: 0.26

1,600

**Gameplay hours**

1,600

**Gameplay hours**

**Figure 13 CPT scaling depends on model capacity, interaction budget, and game composition.** The rows show

training loss, Minecraft validation loss, validation loss on other training games, and validation loss on unseen games.

Columns correspond to model scale, while S1-S5 denote different game mixtures. The final column compares fitted

and measured losses. Results from GameScaling \[62\].

Figure 12 reports keyboard, mouse, and action-format losses together with directional

*Interface adaptation.*

prediction accuracy. The rapid early decrease in these losses and the improvement in directional accuracy

suggest that initial CPT learning partly concerns adaptation to the shared keyboard-mouse interface.

Figure 13 reports training loss and validation losses on Minecraft, other

*Training and validation losses.*

training games, and unseen games. The curves show that gains from additional gameplay data depend on

model capacity and game composition. In particular, validation loss on distant unseen games plateaus or

increases after early adaptation, even while training loss continues to decrease.

Figure 14 reports performance on MCU, ViZDoom, OmniGameArena,

*Gameplay benchmark performance.*

and GameWorld under time-paused interaction. These results complement the validation-loss analysis with

executable gameplay outcomes. Within the evaluated configurations, mixed-game training supports transfer

to related environments, while gains on more distant games remain limited.

**0.8B**

**2B**

60.0

50.0

40.0

30.0

20.0

10.0

0.0

1,600

1,600

17.5

15.0

12.5

10.0

7.5

5.0

2.5

0.0 1,600

1,600 1,600 1,600

30.0

25.0

20.0

15.0

10.0

5.0

0.0 1,600

1,600 1,600 1,600

30.0

25.0

20.0

15.0

1,600

**Gameplay hours**

1,600

**Gameplay hours**

S1 S2 S3 S4 S5 Base

**9B**

**27B**

1,600

1,600

1,600

**Gameplay hours**

1,600

**Gameplay hours**

**Figure 14 Gameplay benchmark scaling across training budgets.** Rows show MCU, ViZDoom, OmniGameArena,

and GameWorld, and columns show the four Qwen3.5 Dense scales. Colored curves compare the S1-S5 training mixtures

across 50-1,600 gameplay hours, with dashed lines denoting the unadapted backbone. Multi-game mixtures support

transfer to related environments. Scores are measured under time-paused interaction. Results from GameScaling \[62\].

**B.3** **Composition-Aware Scaling-Law Fitting**

This subsection summarizes the fitting procedure and results reported in GameScaling \[62\], using the notation

of Sec. 2.3. The composition-aware scaling relation is fitted separately to Minecraft validation loss and

validation loss over the remaining training-game distribution:

![Equation 33](assets/gamer-a-generalist-vision-language-action-foundation-model-for-long-horizon-real-28b6bed2/eq-33.png)

The fitted parameter vector is

![Equation 34](assets/gamer-a-generalist-vision-language-action-foundation-model-for-long-horizon-real-28b6bed2/eq-34.png)

Model size N is measured in billions of parameters and data budget D in hours of gameplay interaction. For

Minecraft validation, we use

![Equation 35](assets/gamer-a-generalist-vision-language-action-foundation-model-for-long-horizon-real-28b6bed2/eq-35.png)

where wMC is the Minecraft fraction of the gameplay mixture. For validation over the other training games,

we use

![Equation 36](assets/gamer-a-generalist-vision-language-action-foundation-model-for-long-horizon-real-28b6bed2/eq-36.png)

## Parameter Minecraft

![Equation 37](assets/gamer-a-generalist-vision-language-action-foundation-model-for-long-horizon-real-28b6bed2/eq-37.png)

E 0.047 0.136 0.019 0.014

a 0.15 0.17 0.106 0.078

b 0.16 0.14

η 0.24 0.10 0.0987 0.0031

c 0.13 1.00

ϵ 0.011 0.039

![Equation 38](assets/gamer-a-generalist-vision-language-action-foundation-model-for-long-horizon-real-28b6bed2/eq-38.png)

![Equation 39](assets/gamer-a-generalist-vision-language-action-foundation-model-for-long-horizon-real-28b6bed2/eq-39.png)

![Equation 40](assets/gamer-a-generalist-vision-language-action-foundation-model-for-long-horizon-real-28b6bed2/eq-40.png)

## Training Games

**Table 11** **Fitted parameters of the composition-aware CPT scaling relation.** Separate parameter sets are

estimated for Minecraft validation loss and validation loss over the remaining training-game distribution.

The complete fit uses the 120 controlled configurations described in Sec. 8.2. All validation losses are measured

from checkpoints that complete the corresponding training budget and decay phase.

**Fitting objective.** Let Jfit denote the set of configurations used for fitting and let Lobs denote the observed j

validation loss of configuration j. We define the log residual as

![Equation 41](assets/gamer-a-generalist-vision-language-action-foundation-model-for-long-horizon-real-28b6bed2/eq-41.png)

The fitted parameters minimize a Huber objective:

![Equation 42](assets/gamer-a-generalist-vision-language-action-foundation-model-for-long-horizon-real-28b6bed2/eq-42.png)

where hδ is quadratic for small residuals and linear for large residuals. We use δ = 10−3. The logarithmic

residual emphasizes relative prediction error, while the Huber objective reduces sensitivity to individual outlier

configurations.

We optimize Eq. (18) with L-BFGS-B \[5\] and retain the solution with the lowest objective among 192

initializations. The positive scale parameters E, CN, CD, and Cq are optimized in log space. We constrain

![Equation 43](assets/gamer-a-generalist-vision-language-action-foundation-model-for-long-horizon-real-28b6bed2/eq-43.png)

**Fitted parameters.** Table 11 reports the point estimates obtained from the complete controlled grid.

**Block-wise holdout evaluation.** To evaluate predictive performance beyond the configurations used for fitting,

we remove complete blocks of model sizes, data budgets, or game mixtures. For each holdout setting, the

scaling relation is refit using the remaining configurations, and RMSE is computed only over the held-out

block. The holdout results show that predictions over model size and interaction budget remain accurate

near the measured range. Mixture prediction is more sensitive to the availability of nearby compositions,

particularly for Minecraft when S4 is held out.

Different parameter combinations can produce similar loss surfaces, making it hard to identify individual expo-

nents and offsets separately. The predicted loss surface is substantially more stable than the individual fitted

parameters. We therefore assess the relation using the observed scaling curves, within-mixture explanatory

power, and block-wise holdout error, without relying on any single coefficient.

We additionally estimate fitting uncertainty using 300 stratified bootstrap resamples within each game mixture.

These intervals characterize uncertainty conditional on the observed training runs and do not include variation

across independent training seeds.

**Held-Out Block** **Configurations Used for Fitting** **Minecraft RMSE** **Training-Game RMSE**

27B model 0.8B, 2B, 9B 0.0026 0.0016

1,600 hours 50-800 hours 0.0027 0.0018

50 hours 100-1,600 hours 0.0025 0.0022

Mixture S2 S1, S3, S4, S5 0.0020 0.0016

Mixture S3 S1, S2, S4, S5 0.0021 0.0008

Mixture S4 S1, S2, S3, S5 0.0057 0.0005

**Table 12 Block-wise holdout prediction error for the CPT scaling relation.** Each row excludes the indicated block

during fitting and evaluates RMSE only on that held-out configuration.

**S1  (Minecraft share** *r***=1)**

**S2  (Minecraft share** *r***=0.514)**

**S3  (Minecraft share** *r***=0.271)**

RMSE 0.0038

RMSE 0.0039

RMSE 0.0046

0.38

0.36

0.34

0.32

0.30

0.28

0.26

*L* = *ES* + *A*/*Nα*+ *B*/*TβES* = 0.005 / 0.010 / 0.011 / 0.007 / 0.006 (S1–S5),  A=0.069, α=0.39,  B=0.400, β=0.07

0.24

RMSE 0.0009

RMSE 0.0015

RMSE 0.0014

0.23

0.22

0.21

0.20

0.19

*L* = *E* + *A*/*Nα*+ *B rη*/*Tβ*+ *C*/(*r* + *ε*)*γ*, *r* = Minecraft share      E=0.047,  A=0.0185, α=0.15,  B=0.106, β=0.16, η=0.24,  C=0.0987, γ=0.13, ε=0.011

0.23

RMSE 0.0007

RMSE 0.0005

0.22

0.21

0.20

0.19

pool hours = 0:

loss rises (forgetting),

law gives its floor

0.18

RMSE 0.0024

**Gameplay hours** *T*

**Gameplay hours** *T*

**Gameplay hours** *T*

*L* = *E* + *A*/*Nα*+ *B rη* *g*/*Tβ* + *C*/(*rg* + *ε*)*γ*, *rg* = 1 − Minecraft share      E=0.136,  A=0.0140, α=0.17,  B=0.078, β=0.14, η=0.10,  C=0.0031, γ=1.00, ε=0.039

*R*2**=0.9801, RMSE=0.0041**

**S4  (Minecraft share** *r***=0.028)**

**S5  (Minecraft share** *r***=0)**

model

RMSE 0.0035

RMSE 0.0046

0.38

0.8B

2B

9B

27B

0.36

0.34

0.32

0.30

mixture

S1

S2

S3

S4

S5

0.28

0.26

0.275 0.300 0.325 0.350 0.375 **Observed**

*R*2**=0.9817, RMSE=0.0020**

0.24

0.23

0.22

0.21

0.20

VPT hours = 0 RMSE 0.0028

(S4 Minecraft is P2P/D2E)

RMSE 0.0026

no Minecraft

0.19

0.19 0.20 0.21 0.22 0.23 0.24 **Observed**

*R*2**=0.9952, RMSE=0.0012**

0.23

RMSE 0.0004

RMSE 0.0007

0.22

0.21

0.20

0.19

0.18

0.18 0.20 0.22 **Observed**

**Gameplay hours** *T*

**Gameplay hours** *T*

**Figure 15 Scaling-law fits with predictive uncertainty.** The panels show the training, Minecraft, and in-corpus loss

laws across S1-S5, with measurements, predictions, and stratified-bootstrap bands. Prediction bands reflect variation

across resampled experimental configurations within the observed grid, not seed-to-seed variance in model training.

**B.4** **Scaling Robustness and Predictive Uncertainty**

The composition-aware relation explains both differences among mixtures and their different slopes with

respect to gameplay hours. An equally parameterized categorical-offset alternative cannot predict a held-out

mixture and yields higher training-grid errors: Minecraft RMSE 0.0044 versus 0.0020 and in-corpus RMSE

0.0035 versus 0.0012. By contrast, distant unseen-game losses generally rise after the early interface phase, and

their within-mixture scaling fit is weak. We therefore interpret the fitted relation as an empirical description

of the measured in-corpus data regime rather than a universal law for unseen environments. Figure 15 and

Table 12 demonstrate the fit’s accuracy and limitations.

**B.5** **Frontier-Model Progress and CPT Transfer**

Figure 16 places the GameScaling CPT checkpoints alongside successive general-purpose model releases

on MCU, ViZDoom, OmniGameArena, and GameWorld. The controlled GameScaling results show that

gameplay pretraining enables smaller backbones to achieve substantial gains on the source and related 3D

environments. However, improvements across generations of general-purpose models are also pronounced,

particularly on GameWorld, where distant-world transfer remains limited for the CPT checkpoints. The

trends reflect progress from both game-specific adaptation and improvements to the underlying multimodal

## MCU

## VizDoom

GPT-6-Astra

100

GPT-6-Astra

GPT-5.6-Sol

GPT-5.6-Sol

25

GPT-5.4

GS-9B

GS-9B

15

Qwen3.8-27B

GPT-5.4

40

Qwen3.8-27B

GS-0.8B

10

GS-0.8B

Qwen3.5-27B

20

5

Qwen3.5-27B

Qwen3-VL-32B

Qwen3-VL-8B

0

0

Oct

Feb

Jun

Sep

Oct

Feb

Jun

Sep

GPT series Qwen series GameScaling-S3 Series

## OmniGameArena

## GameWorld

GPT-6-Astra

GPT-6-Astra

70

50

GPT-5.6-Sol

GPT-5.6-Sol

GS-9B

30

GPT-5.4

GPT-5.4

Qwen3.8-27B

20

Qwen3.8-27B

Qwen3.5-27B

GS-0.8B

Qwen3.5-27B

Qwen3-VL-32B

GS-9B

Qwen3-VL-32B

GS-0.8B

0

Oct

Feb

Jun

Sep

Oct

Feb

Jun

Sep

**Figure 16 Frontier-model progress on four public game benchmarks.** Scores are plotted against model release date

under time-paused evaluation. Circles indicate the GPT series, squares the Qwen series, and stars the GameScaling-S3

checkpoints at 1,600 gameplay hours (marked GS in the original plot). These results are from the controlled scaling

study, not the HSR-augmented Gamer-CPT model. The comparison shows gains from gameplay adaptation alongside

the contribution of general backbone capabilities, particularly on distant worlds.

model. All points in this comparison use time-paused evaluation, so they characterize gameplay capability

without conflating it with the real-time latency effects examined in the main experiments.

**B.6** **Test-Time Interaction Budgets**

**Figure 17 Test-time scaling on MCU.** Cumulative task success versus available interaction steps (up to 3,000) for CPT

checkpoints and unadapted Qwen3.5 backbones. The primary MCU protocol uses a 600-step cap. This supplementary

sweep illustrates how additional interaction opportunities affect task completion.

As illustrated in Figure 17, increasing the test-time budget from 600 to 3,000 steps raises success for the CPT

models in this comparison. The two reported checkpoints reach 59.3% and 69.3% at 3,000 steps, while the

unadapted backbones remain near zero. A larger interaction budget helps policies that have already learned

useful control, but cannot replace CPT. These curves are supplementary to the fixed-budget primary MCU

scores.

## C Streaming-vLLM Implementation Details

**Figure 18 Incremental RoPE refresh for retained KV states.** A cached key moved from logical position p to bp is

updated by an additional rotation determined by ∆p = bp −p. The same positional offset is applied independently to

each RoPE frequency pair and written back in place, while the value cache remains unchanged. The figure illustrates

∆p \< 0, corresponding to a leftward shift after context compaction.

**C.1** **FSM-Guided Drafting and BF16 Verification**

**FSM grammar coverage.** The SM90 fast FSM recognizes the boundaries \<think\>, \</think\>, \<|action\_-

start|\>, and \<|action\_end|\>. It can draft the end of an empty reasoning span or the beginning of an action

packet after a finished reasoning span. Within the XYZ mouse-coordinate fields, the FSM drafts formatting

tokens following numerical values, not the coordinate values themselves. In the six subsequent key groups, it

drafts predictable delimiters, blank-key templates, and the action terminator. Candidate tokens are proposed

opportunistically when the current grammar state supports them.

**Target-model verification.** The drafts are checked by the target model before being committed. A candidate

prefix is accepted only where each drafted token equals the token that target-model verification selects at the

corresponding position under the active sampling rule (greedy argmax or temperature sampling); rejected

suffixes and their speculative cache states are discarded. Throughout generation, the FSM simultaneously

enforces grammar-level constrained decoding and speculative drafting: at every decoding and verification

position, it restricts token selection to valid protocol transitions via state-dependent vocabulary bitmasks

in the fused sampler—including for tokenizers whose action delimiters span multiple subword pieces—while

proposing predictable structural continuations as drafts for parallel target-model verification, without replacing

the policy’s semantic action decisions over coordinate values or valid key combinations.

**C.2** **Incremental RoPE Cache Refresh**

Figure 18 illustrates the incremental positional refresh used for retained KV states after context compaction.

A cached key originally associated with logical position p may be reassigned to a new position bp. Rather than

recomputing its key projection, Streaming-vLLM applies only the positional difference

![Equation 44](assets/gamer-a-generalist-vision-language-action-foundation-model-for-long-horizon-real-28b6bed2/eq-44.png)

For a pair of cached key components (u, v) associated with rotary frequency ωi, let

![Equation 45](assets/gamer-a-generalist-vision-language-action-foundation-model-for-long-horizon-real-28b6bed2/eq-45.png)

The incremental update is implemented as

![Equation 46](assets/gamer-a-generalist-vision-language-action-foundation-model-for-long-horizon-real-28b6bed2/eq-46.png)

Both updated components are computed from the original pair before being written back to the cache. The

implementation follows the component-pair layout used by the underlying model and applies the corresponding

update independently to all dimensions participating in RoPE.

Tokens whose logical positions remain unchanged have ∆p = 0 and therefore require no modification. The

update is performed in place on the retained key cache. No unrotated key representation is stored, and the

value cache is left unchanged. For RoPE variants with multiple positional axes, the same correction is applied

independently to the component groups associated with each axis.

This update corrects only the rotary positional phase. As discussed in Sec. 5.1, retained KV states continue

to follow the stateful streaming semantics of Streaming-vLLM rather than being reconstructed through full

re-encoding after memory compaction.

**C.3** **Hardware and Model-Architecture Coverage**

**Hardware mapping and evaluated backbones.** The Ampere measurements use NVIDIA A800 GPUs, while

the Hopper measurements use NVIDIA H200 GPUs. Figure 19 compares Qwen3-VL-8B, a representative

dense visual-language model, and Qwen3.5-35B-A3B, a representative mixture-of-experts model. Both are run

with multiple tensor-parallel configurations and numerical precision settings. The Qwen3-VL and Qwen3.5

families are supported at additional dense and MoE sizes listed in Table 15, but this figure should not be read

as an exhaustive per-checkpoint benchmark.

**Representative cross-hardware behavior.** Under TP4 and BF16, Qwen3-VL-8B has a mean request latency

of 147.64 ms on datacenter Ampere and 75.66 ms on Hopper. Qwen3.5-35B-A3B has corresponding latencies

of 205.77 ms and 110.08 ms. On Hopper, TP4 FP8 W8A8 further yields 74.69 ms and 92.19 ms, respectively.

These figures come from the multi-turn latency-composition sweep and are not matched compute-cost

comparisons across GPU generations. These results show that the same stateful serving design supports dense

and MoE backbones on both architectures. The best parallelism and precision settings vary with the model

and hardware.

**C.4** **Latency Composition and Control-Rate Interpretation**

The end-to-end request time comprises vision encoding, context processing, action generation, and runtime

overhead. In the figure, Ampere denotes NVIDIA A800, and Hopper denotes NVIDIA H200. Figure 19

compares these components across model architectures, hardware generations, parallel settings, and numerical

precision. The system ablation reports step rate (SR), the reciprocal of end-to-end request latency, and a

theoretical control rate (CR) obtained by multiplying SR by the six low-level blocks in each action packet.

CR is a latency-derived upper bound, not a direct measurement of the client execution cadence. The latter

uses approximately 33 ms per block (30 Hz) when actions arrive in time.

## Latency composition on Ampere and Hopper

ViT Context Generate Other

**Qwen3-VL-8B** **Qwen3.5-35B-A3B**

TP FPS Precision

## Ampere

TP1 BF16 3.83 260.99

TP1 INT8 W8A8 4.56 219.09

TP2 BF16 5.57 179.47

TP2 INT8 W8A8 6.48 154.22

TP4 BF16 6.77 147.64

TP4 INT8 W8A8 6.39 156.38

## Hopper

TP1 BF16 9.33 107.23

TP2 BF16 11.73 85.25

TP2 FP8 W8A8 11.93 83.81

TP4 BF16 13.22 75.66

TP4 FP8 W8A8 13.39 74.69

Mean client request latency (ms)

TP FPS Precision

## Ampere

TP1 BF16 3.77 265.48

TP1 INT8 W8A8 3.99 250.48

TP2 BF16 4.64 215.63

TP2 INT8 W8A8 4.78 209.33

TP4 BF16 4.86 205.77

TP4 INT8 W8A8 4.89 204.47

## Hopper

TP1 BF16 6.74 148.39

TP2 BF16 8.93 111.94

TP2 FP8 W8A8 11.21 89.17

TP4 BF16 9.08 110.08

TP4 FP8 W8A8 10.85 92.19

Mean client request latency (ms)

**Figure 19 Cross-backbone request latency on NVIDIA A800 (Ampere) and H200 (Hopper).** The existing sweep

compares Qwen3-VL-8B (Dense) and Qwen3.5-35B-A3B (MoE) across tensor-parallel degrees and BF16 or W8A8

execution. Stacked values separate vision processing, context (prefill), generation (decode), and remaining overhead,

measured as mean request latency. These results characterize representative hardware and backbone coverage rather

than all supported model sizes. The theoretical control rate in Table 9 is derived from request time, not measured at

the client.

D**Honkai: Star Rail Evaluation Protocol and Taxonomy**

**D.1** **World Diversity and Interactive Complexity**

*Honkai: Star Rail* provides a useful setting for studying generalist game agents because its complexity comes

from combining familiar interactions across a large, varied world, rather than from a single difficult mechanic.

Figure 20 brings together 171 floor maps from 85 areas across the game’s major worlds. The maps range

from compact rooms and branching corridors to large open layouts, interconnected structures, and multi-floor

environments. Even when presented at a common coordinate scale, their differences are apparent. An agent

cannot assume that a route learned in one area will work in another. It must adjust to new geometry, identify

transitions between areas or floors, and preserve its destination as the scene changes.

**Honkai: Star Rail / Area Maps & Exploration Routes**

Equal coordinate scale across maps. Original-resolution backgrounds and official point icons. Red paths: illustrative exploration routes.

## Amphoreus

## "Bloodbathed Battlefront" Castrum Kremnos

## Aedes Elysiae

## "Memortis Shore" Ruins of Time

## "Demigod Council" Dawncloud

## "Lightless Chapel" Dawncloud

F3

F2

F1

B1

Map 448

F1

B1

B2

B3

B4

Map 414

Map 431

**"Nightmare's Echo" Great Tomb of the Nameless Titan**

Map 480

## "Murmuring Woods" Grove of Epiphany

F4

F3

F2

F1

B1

## "Sanctum of Prophecy" Janusopolis

**Universal Matrix: Great Tomb of the Nameless Titan**

F1

B1

B2

B3

F2

F1

## "Eternal Holy City" Okhema

F2

F1

## "Fallen Twilight City" Okhema

F2

F1

## "Radiant Scarwood" Grove of Epiphany

F4

F3

F2

## "Fortress of Dome" Eye of Twilight

F3

F2

F1

B1

B2

## "Warbling Shores" Styxia

1F

B1

## "Strife Ruins" Castrum Kremnos

## "Dragonbone City" Styxia

F3

F2

F1

B1

F3

F2

F1

## "Cloudedge Bastion Ruins" Eye of Twilight

F4

F3

F2

F1

## Beyond Time: An Eternal Page

Map 495

## Astropolis

## The Xianzhou Luofu

## Astropolis Central District

## The Shackling Prison

2F

1F

1F

B1

B2

B3

B4

## Life Sciences Institute

## Lodestar Tower

## Skysplitter

## Fyxestroll Garden

## Alchemy Commission

## Artisanship Commission

F3

2F

1F

F3

F2

F1

Map 132

2F

1F

Map 69

## Cloudford

2F

## Divination Commission

2F

1F

## Stargazer Navalia

Map 64

## Skycall Aery

2F

1F

## Central Starskiff Haven

## Scalegorge Waterscape

## Aurum Alley

Map 61

Map 72

Map 99

## Penacony

## Herta Space Station

## "Abyss of Fate" Janusopolis

## SoulGladTM Scorchsand Audition

## Penacony Paperfold University College

## Dream's Edge

## Dreamflux Reef

## Penacony Grand Theater

## A Child's Dream

## Base Zone

## Seclusion Zone

## Venue

F2

F1

Map 319

Map 150

F2

F1

Map 255

Map 181

Map 39

3F

2F

1F

Map 277

## Master Control Zone

Map 38

## Supply Zone

2F

1F

## Vortex of Genesis

## Golden Hour

Map 375

3F

2F

1F

## Storage Zone

2F

1F

B1

## The Reverie (Reality)

## The Radiant Feldspar

## Clock Studios Theme Park

3F

2F

1F

F2

1F

B1

2F

1F

## Dream of Gnawing Oak

F3

F2

F1

## Dewlight Pavilion

F1

B1

2F

1F

Sandpit Model

## The Reverie (Dreamscape)

3F

2F

1F

## Planarcadia

## Graphia Academy

## Dovebrook District

3F

2F

1F

3F

2F

1F

## Desolate Maw's Demonhold

## Phantasmoon Courtyard

Map 880

Map 508

## Seafeld TV Tower

F4

F3

F2

F1

## The Nameless Aha's Debt List

Map 844

## "World's End" Tavern

## Duomension City

3F

2F

1F

1F

B1

## Pearluxe Tower

## Seafeld City

## Lookout Cloud Station

## Fallen Star's Cradle

Map 682

Map 842

Map 683

Map 879

## Exalting Sanctum

## Astral Express

## Jarilo-VI

## Aetherium Wars

Map 66

## Party Car

## Old Weapon Testing Ground

## Corridor of Fading Echoes

## Administrative District

## Herta Space Station

F2

2F

1F

Map 53

1F

B1

1F

2F

3F

F1

1F

## Silvermane Guard Restricted Zone

## Boulder Town

## Great Mine

Map 52

Map 55

Map 56

## Backwater Pass

## Pillars of Creation

Map 51

Map 114

## Great Mine

## Corridor of Fading Echoes

## Cloudford

Map 128

Map 127

2F

1F

## Parlor Car

Map 327

## Robot Settlement

## Rivet Town

## Everwinter Hill

2F

1F

2F

1F

Map 54

## Outlying Snow Plains

Map 50

## Passenger Cabin

Map 328

**Figure 20 Exploration diversity in Honkai: Star Rail.** Map layouts vary in geometry, connectivity, and floor structure,

and point icons indicate resources and other interactive locations. Red paths illustrate the possible exploration routes.

The many point icons also reveal how exploration and task execution are interleaved. Individual areas contain

resources and other points of interest alongside locations relevant to progression and interaction. A route can

pass several optional objects before reaching the target, and the shortest visible path need not be a feasible

sequence of game actions. The red paths in Figure 20 are **schematic exploration routes**, not gameplay-verified

optimal solutions. They illustrate the need to plan through branching spaces, but do not establish that

any particular route is the fastest or most reliable. The annotated maps are provided only to describe the

environment and are **not given to the evaluated agents** as observations or privileged navigation input.

**Accessible gameplay does not imply easy autonomous control.** For a human player, quest objectives, map

markers, and familiar interaction prompts make many individual steps understandable. A vision-language-

action agent receives only the rendered screen and must turn this guidance into timed keyboard and mouse

inputs. It must recognize where it is, distinguish relevant objects from nearby distractions, navigate while

the camera and scene change, and determine when an interaction has actually completed. Longer tasks add

another difficulty: navigation, dialogue, UI manipulation, combat, and local puzzles may appear within the

same quest. Failure at one step can invalidate a later plan, and an agent must remember earlier progress

even after those observations leave its active context. The challenge is therefore not simply to play any one

minigame, but to coordinate heterogeneous skills over time.

This combination makes the game useful for both research and practical evaluation. Short interactive challenges

probe whether a policy can adapt to different local rules, while side quests test whether those skills support

sustained, instruction-conditioned progress. The same interface also reflects conditions faced by automated

game testing: new content introduces routes, objects, objectives, and mechanics that cannot all be anticipated

by hand-written scripts. A generalist agent able to execute these tasks through screen observations and

device-level actions could support exploration, quest verification, and regression testing without modifications

to the game engine. These are **potential applications**, not deployment benefits measured by the map itself.

Our experiments cover a defined subset of this broader environment. Although Gamer-CPT is trained on

other *Honkai: Star Rail* gameplay, neither of the two evaluated side quests nor any of the 40 scored minigame

tasks is included in training. This split tests generalization to held-out tasks within a familiar game world,

not zero-shot transfer to a game unseen during training.

**D.2** **Combat Mechanics and Strategic Decision-Making**

## HONKAI: STAR RAIL

## Combat, Characters & Paths

## Combat interface

## Weakness Break in action

Action order  /  HP & Toughness  /  Skill Points  /  Abilities

Break damage during a boss encounter

## Character classification by Path

## ROLE PATH

## COMBAT PROFILE

## Destruction

Strong damage and survivability across varied combat situations.

## The Hunt

Single-target damage, especially against elite enemies.

## DAMAGE

## Erudition

Multi-target damage to take on groups of enemies.

## Harmony

Buffs allies to improve the team's combat performance.

## SUPPORT

## Nihility

Debuffs enemies and weakens their combat effectiveness.

## Preservation

Defensive abilities that protect teammates.

## SUSTAIN

## Abundance

Healing and HP restoration to keep the team fighting.

## Remembrance

Summons memosprites with special abilities to fight alongside allies.

## VERSATILE

## Elation

Generates Punchline to draw Aha into battle and unleash attacks during Aha Instant.

Roles may overlap depending on individual character kits.

## Action order & Action Value

## Characters & Paths

The action queue displays upcoming Action Values

Data Bank: a partial roster from April 2024

**Figure 21 Combat mechanics and character roles in Honkai: Star Rail.** The examples illustrate (1) the combat

interface, including action order, HP and Toughness, team status, skill points, and available abilities, (2) a Weakness

Break during a boss encounter, (3) the Action Value display, and (4) a character Data Bank snapshot. The lower panel

summarizes the nine Paths by representative combat roles, including damage, support, sustain, and more specialized

mechanics. Path groupings summarize representative combat roles, and the figure provides game-mechanics context

rather than a measured policy rollout.

Exploration is only one part of *Honkai: Star Rail*. Combat adds a different decision-making problem within

the same game interface. The game uses turn-based encounters, but choosing an action still depends on

information that changes throughout the fight. As shown in Figure 21, the combat screen combines the

action-order queue with character HP, enemy Toughness, team status, skill points, and available abilities. The

action-order display and Action Value indicate when combatants will act, while the Toughness system creates

opportunities for Weakness Break. The agent must use these cues together, rather than treating each turn as

an isolated image-to-action decision.

Combat decisions involve coupled constraints over multiple turns. Attacking a vulnerable target may advance

a Weakness Break, but the agent must also consider the available skill points, the health and status of its

team, and which combatant acts next. Character roles introduce further variation. The Paths shown in

Figure 21 span single-target and multi-target damage, buffs and debuffs, protection and healing, summons,

and other specialized combat effects. A useful action can therefore depend on the team composition and on

how one character’s choice changes the options available to others. Although human players can read these

cues from a familiar interface, an autonomous policy must recognize them visually, choose a suitable action,

and issue the corresponding executable inputs.

This makes combat complementary to the game’s navigation, dialogue, and puzzle mechanics. Navigation

requires spatial grounding and route execution, whereas combat requires state-dependent target selection

and coordination of limited resources across turns. Both demand that the agent preserve its objective while

the available actions and relevant observations change. The held-out side-quest benchmark includes combat

milestones alongside other interaction types. The atlas in Figure 21 provides context for those milestones and

the broader game setting, rather than constituting a separate combat benchmark or evidence of a model’s

combat performance. Together with the exploration maps, it illustrates why generalist gameplay requires

**First 15 milestones**

## ID Milestone Type

## s

1 Follow the quest marker to locate Pela. N 60

2 Talk to Pela and transition into the D 60 museum.

3 Continue the conversation with Pela D 60 inside the museum.

4 Follow Pela to the exhibit. N 120 D 60

5 Complete the conversation and transition to the Underworld.

6 Finish the current conversation. D 60

7 N 60 Follow the quest marker to locate Swetta.

8 Complete the conversation with Swetta. D 60

9.2a Locate and inspect the poster. N 180 D 30

9.2b Advance the dialogue associated with the poster.

9.3a Approach the robot guards. N 180

9.3b Advance the dialogue until combat D 30 begins.

9.3c Defeat the robot guards. C 120

9.3d Locate the crate containing a clue. N 30

9.3e Complete the dialogue associated with D 30 the crate.

**Final 15 milestones**

## ID Milestone Type

## s

9.1a Find the little girl and listen to the N conversation.

9.1b Complete the associated dialogue. D

10 Follow the quest marker to locate Pela. N

11 Advance the dialogue until the phone D message interface opens.

12 Complete the conversation in the phone U message interface.

13 Finish the subsequent conversation. D

14 Open the map and teleport to the next N quest location.

15 Locate and enter the cheap room. N

16 Interact with the clue inside the room. N

17 Complete the associated dialogue. D

18 Teleport back to the Administrative N District.

19 Locate the museum ticket inspector. N D

20 Complete the conversation and enter the museum.

21 N Reach the target location and return the Meteor Stone fragment.

22 Complete the final dialogue and finish D the mission.

**Total: 30 milestones** **Time budget: 1,800 s**

**Types.** N: navigation (14), D: dialogue (14), C: combat (1), U: UI interaction (1).

**Notes.** IDs, order, and types follow the benchmark specification. Times are configured per-milestone budgets in seconds, not

measured completion times.

**Table 13 Opportunity Makes the Thief (Part I).** The 30 required milestones span 22 parent steps and cover navigation,

dialogue, combat, and exhibit recovery. Read down the left block, then the right block.

more than a collection of fixed action scripts: the same visual-control policy must adapt to different rules,

time scales, and notions of progress within one evolving game world.

**D.3** **Long-Horizon Milestones**

The long-horizon benchmark consists of two fixed quest specifications. Opportunity Makes the Thief (Part I)

contains 30 evaluation milestones grouped into 22 parent steps, with 14 navigation, 14 dialogue, one combat,

and one UI milestone. Bestial Ferocity contains 55 milestones grouped into 40 parent steps, with 32 navigation,

16 dialogue, two combat, two UI, and three puzzle milestones. Configured time budgets are attached to each

required milestone. They are limits for evaluation, not observations of how long an agent took to complete a

step. The ordering and terminal conditions are listed in Tables 13 and 14.

For each model, the milestone-type rate is the number of verified passes divided by the total milestones of

that type in the respective quest. Quest accuracy uses all required milestones as its denominator rather than

averaging type-level rates. If a run resumes through a scripted transition, a verified milestone pass does not

establish uninterrupted autonomous progress. Missing evaluations are not counted as failures. The published

report should state the exact number of valid attempts per model and task when final results are available.

**D.4** **Minigame Coverage and Visualization**

The scored minigame benchmark contains **40 tasks across seven types**: Magflow Link (ML), Navigation

Compass (NC), Abacus Circuitry (AC), Hexanexus (HX), Janus’s Hidden Passage (JHP), Golden Scapegoat

(GS), and Janus’s Maze (JM). The extended gallery in Figure 22 illustrates other mechanics encountered in

the game, but those examples are not additional scored types in the reported benchmark. Capability tags

**Figure 22 Representative minigames and interaction challenges in the Honkai: Star Rail evaluation suite.**

This extended screenshot gallery illustrates the range of game interactions in Honkai: Star Rail. It is a qualitative

visualization rather than the scored minigame inventory. The quantitative benchmark contains seven scored minigame

types and 40 tasks, summarized in Figure 10 and Table 7.

describe the main reasoning or control challenge for visualization and do not enter the accuracy calculation.

Understanding diverse and complex gameplay mechanics is essential for general game agents, as modern

commercial games such as Honkai: Star Rail typically combine multiple mechanics within a single game.

We compute accuracy by first averaging the success outcomes of valid attempts for each task, then averaging

task scores within each game type, and finally taking an unweighted mean over the seven type-level scores.

Unlike an any-success-at-three metric, this score retains fractional success rates when a task succeeds in only

a subset of its attempts. The seven-type macro-average prevents categories with more tasks from dominating

the result.

Beyond side quests and minigames, we further evaluate Gamer on the main

*Extended Main-Story Evaluation.*

storyline of Honkai: Star Rail, covering five major story arcs with 19 quest chains and 160 main-story mission

entries. Across approximately 50 hours of gameplay evaluation, our model operates autonomously for over

95% of the total evaluation time, demonstrating sustained gameplay proficiency across diverse environments,

complex interactions, and long sequences of evolving objectives. This result highlights the potential of

generalist game agents to support extended autonomous gameplay beyond isolated benchmark tasks. With

further reinforcement learning and model scaling, generalist game agents could serve as foundational tools for

large-scale automated evaluation and testing of large modern games.

**First 28 milestones**

## ID Milestone Type

## s

1 Locate the unidentified NPC in Central N 90 Starskiff Haven.

2 Complete the initial NPC dialogue. D 90

3 Teleport to Exalting Sanctum. N 90

4 Enter the Realm-Keeping Commission N 90 Chancery.

5 Locate Jingyan. N

6 Complete the dialogue with Jingyan. D 120

7 Teleport to Scalegorge Waterscape. N 90

8 Reach the marked quest destination. N 90

9 Activate the Diting tracking trail. N 10

10 Follow the blue trail to the enemies. N 180

11 Advance the dialogue and defeat the C 180 enemies.

12 Complete the post-encounter dialogue. D 90

13 Teleport to the Alchemy Commission. N 90

14 Reach Zhongshan and complete the N 90 dialogue.

15 Talk to Zhongshan again. D 120

16 Reach the highlighted quest location. N 120 U 90

17 Open the phone and finish the messages.

18 Find Zhongshan and continue the N 90 dialogue.

19.1a Approach Heathmann to hear his N 90 request.

D 90

19.1b Complete the dialogue with Heathmann.

19.2a Approach Tonya to hear her request. N 90

19.2b Complete the dialogue with Tonya. D 90

19.3a Approach Benna to hear her request. N 90

19.3b Complete the dialogue with Benna. D 90

20 Finish the remaining Zhongshan D 120 dialogue.

21 Teleport to the Silvermane Guard N 90 Restricted Zone.

22 Locate Serval. N 120

23 Complete the dialogue with Serval. D

**Final 27 milestones**

## ID Milestone Type

## s

24 Repair the Automaton Grizzly. P

25 Repair the Automaton Spider. P

26 Repair the Automaton Direwolf. P

27 Return to Scalegorge Waterscape. N

28 Follow the quest marker to Zhongshan. N

29 Complete the dialogue with Zhongshan. D

30.1a Approach Benna to discuss the N mechanical creatures.

30.1b Complete the dialogue with Benna. D

30.2a Approach Heathmann to discuss the N mechanical creatures.

D

30.2b Complete the dialogue with Heathmann.

30.3a Approach Tonya to discuss the N mechanical creatures.

30.3b Complete the battle and its preceding C and following dialogues.

31 Reach Zhongshan and initiate dialogue. N

32 Complete the group dialogue. N U

33 Complete the text-message conversation.

34 Reach Nannan and initiate dialogue. N

35 Complete the Nannan and Zhongshan N dialogue.

36.1a Visit Benna to check on her situation. N

36.1b Complete the dialogue with Benna. D

36.2a Visit Tonya to check on her situation. N

36.2b Complete the dialogue with Tonya. D

36.3a Visit Heathmann to check on his N situation.

D

36.3b Complete the dialogue with Heathmann.

37 Complete the dialogue with Zhongshan. N

38 N Re-enter the Realm-Keeping Commission Chancery.

39 Locate Jingyan. N

40 Complete the final dialogue with D Jingyan.

**Total: 55 milestones** **Time budget: 6,040 s**

**Types.** N: navigation (32), D: dialogue (16), C: combat (2), U: UI interaction (2), P: puzzle (3).

**Notes.** IDs, order, and types follow the benchmark specification. Times are configured per-milestone budgets in seconds, not

measured completion times.

**Table 14 Bestial Ferocity.** The 55 required milestones span 40 parent steps and include three automaton-repair puzzles.

Read down the left block, then the right block.

训练任务|前往帕姆:RL 过程中导航行为与显式思考的变化

固定 VM144 · 同一任务与起始场景 · 每行一条轨迹,12 张当前输入图按时间排列

01 · f000  起点:隔栏观察目标

02 · f035  贴近上层栏杆

03 · f067  决定打开地图

04 · f074  切换到地图界面

05 · f090  继续查图,未推进

06 · f131  转向兑换入口

SFT

CP 0

本例:超时

296 帧

89.8 秒

非空 Think :8 帧

输出:无按键

输出:W×6 · 鼠标(0,1)

输出:无按键 · 鼠标(216,-34)

输出:无按键

输出:Alt×1

输出:LB×2

同任务成功

3/16

Think :...我准备按下M 键打开地图,查看

当前位置和下去的正确通道。

Think :...现在能看到多层舱区和右侧楼层

列表,需要先判断自己在1 层还是2 层,再

决定路线。...

Think :...现在需要切换信息窗口重新规划

,所以我按住Alt 键呼出鼠标,移动到左上

区域准备点击地图控制按钮。

Think :...我需要先用鼠标左键点开这个兑

换页,确认能不能直接把粉丝币换成更想

要的道具。

该帧无非空 Think

该帧无非空 Think

01 · f000  相同起点

02 · f012  寻找下层入口

03 · f051  转到走廊边缘

04 · f080  贴柱反复调整

05 · f154  经过拾取交互点

06 · f178  接近任务标记

RL

CP 10

本例:超时

271 帧

89.8 秒

非空 Think :12 帧

输出:无按键 · 鼠标(-13,6)

输出:无按键 · 鼠标(-8,-1)

输出:A×3 · 鼠标(-53,-15)

输出:无按键

输出:W×6 D×6 · 鼠标(-49,0)

输出:W×1 F×3

同任务成功

5/16

Think :...我准备按住W 离开栏杆边,先靠

近右侧下行楼梯继续接近目标。

Think :...现在确认任务标记在下层区域,

得先重新判断落点。...

Think :...镜头仍被角色本体挡到,没有真

正解锁前进路线。...

Think :...这个拾取会打断我找人,所以我

继续按W 和D 绕过平台,先不按键拾取,直

接朝任务标记前进。

Think :...随后按下F 键与前方目标交互。现

在应当会切进对话或过场...

该帧无非空 Think

01 · f000  相同起点

02 · f007  调整朝向寻找下层

03 · f025  沿阶梯侧通道移动

04 · f046  重新规划外圈路线

05 · f055  贴近通道立柱

06 · f065  进入中央吧台区域

RL

CP 20

本例:成功

112 帧

38.3 秒

非空 Think :6 帧

输出:无按键 · 鼠标(-172,-44)

输出:D×6 · 鼠标(81,15)

输出:S×6 D×6 · 鼠标(-29,-12)

输出:W×6 A×6 · 鼠标(193,22)

输出:W×4 D×5 · 鼠标(5,-6)

输出:W×6 · 鼠标(-3,1)

同任务成功

14/16

Think :...接下来我按住D 和W 转向楼梯口,

再配合鼠标右移靠近下层,继续朝任务点

推进。

Think :...现在我要结束无效搜索,按住A+

W 沿右侧外圈移动,重新对准目标方向继续

赶过去。

Think :...目标距离已从约43 米推进到34 米

。...

该帧无非空 Think

该帧无非空 Think

该帧无非空 Think

01 · f000  相同起点

02 · f010  绕开栏杆与座椅

03 · f020  进入下层通道

04 · f026  沿吧台外侧前进

05 · f035  目标进入近距离

06 · f041  逐渐贴近帕姆

RL

CP 30

本例:成功

93 帧

32.0 秒

非空 Think :3 帧

输出:无按键 · 鼠标(179,27)

输出:W×6 · 鼠标(5,-1)

输出:W×6 A×6 · 鼠标(179,19)

输出:W×6 D×6 · 鼠标(-14,-6)

输出:W×6 · 鼠标(-178,0)

输出:W×6 · 鼠标(-24,-4)

同任务成功

13/16

Think :...我正绕过巨大橙色圆形吧台,继

续在酒吧休息区和楼梯口方向搜索帕姆。

...

Think :...现在该结束跑图了,我继续按住

W 贴近对准他,准备在出现提示后按F 键完

成这次交谈。

该帧无非空 Think

该帧无非空 Think

该帧无非空 Think

该帧无非空 Think

01 · f000  相同起点

02 · f017  沿上层边缘移动

03 · f035  发现墙角并修正

04 · f048  返回吧台外侧通道

05 · f059  有帕姆提示,仍输出移动

06 · f080  近身调整方位

RL

CP 40

本例:成功

180 帧

59.2 秒

非空 Think :4 帧

输出:A×3

输出:无按键

输出:W×6 A×5 · 鼠标(-130,3)

输出:W×6 · 鼠标(54,-22)

输出:W×2 · 鼠标(-290,9)

输出:A×6 · 鼠标(-29,-12)

同任务成功

15/16

Think :刚才绕到走廊尽头后发现正前方是

死墙,当前计划被墙角打断了,必须重新

找回上层通路。...

Think :...画面右侧也出现了「F 帕姆」交

互提示。我先停下移动,立刻按F 键和它对

话...

该帧无非空 Think

该帧无非空 Think

该帧无非空 Think

该帧无非空 Think

01 · f000  相同起点

02 · f015  沿上层通道移动

03 · f030  经过走廊转角

04 · f048  识别偏离:车厢门

05 · f063  回到沙发与吧台侧

06 · f078  转向帕姆所在区域

RL

CP 50

本例:成功

154 帧

54.4 秒

非空 Think :2 帧

输出:D×6 · 鼠标(220,51)

输出:W×5

输出:W×6 D×6 · 鼠标(346,97)

输出:W×6 D×6 · 鼠标(-337,6)

输出:W×6 D×6 · 鼠标(-269,-19)

输出:W×6 A×2 D×4 · 鼠标(-293,-56)

输出:D×6 · 鼠标(220,51)

同任务成功

15/16

Think :... F 提示开始重复,说明仍然走偏了

,没有贴近目标人物。...

该帧无非空 Think

该帧无非空 Think

该帧无非空 Think

该帧无非空 Think

该帧无非空 Think

红框:可见场景 / 交互提示

蓝底:该帧 Think 原文节选

07 · f146  进一步打开手机菜单

08 · f189  退出菜单,回到栏杆边

09 · f201  沿栏杆重新找路

10 · f250  仍在上层通道

11 · f283  再次规划起步

12 · f295  结束时仍未完成

输出:无按键

输出:无按键

输出:无按键 · 鼠标(-201,-35)

输出:无按键

输出:W×4 · 鼠标(-23,9)

输出:无按键

Think :...现在右侧功能很多,像是在确认

有没有能直接推进线索的入口...

Think :...现在终于回到大世界,任务显示

要通过「旅情事记」查看温世玲女士的见

闻。...

Think :...我准备按住W 前进并配合鼠标向

左转视角,朝发光吧台下方的任务标记靠

过去。

Think :...接下来不再发呆,我先按住W 键

起步,再配合鼠标向左转下到通道里朝目

标靠近。

该帧无非空 Think

该帧无非空 Think

07 · f188  留声机提示出现

08 · f196  说按F ,当前只调视角

09 · f213  又绕回吧台

10 · f234  进入旁侧房间

11 · f255  误入睡觉交互点

12 · f270  停留房间,任务超时

输出:A×6 RB×6 · 鼠标(4,4)

输出:无按键 · 鼠标(148,27)

输出:W×6 · 鼠标(88,22)

输出:无按键

输出:无按键 · 鼠标(407,49)

输出:无按键 · 鼠标(-15,-76)

Think :...这里先别被支线交互打断,我要

按W 靠近楼梯口,必要时按F 确认是否要先

穿过它。

Think :...我不再继续绕楼梯了,直接按F 与

帕姆对话,触发下一段剧情。

Think :...接下来我继续按W 靠近,随后按F

与帕姆交谈,推进这一步任务。

Think :刚才我通过门边交互进入了无名房

,黑屏加载后已经回到室内可自由移动...

Think :...但这里是“睡觉”的交互点,和当

前一路找人的目标不一致,容易被岔路打

断。...

该帧无非空 Think

07 · f076  绕过吧台边缘

08 · f086  朝目标方向修正

09 · f094  近身帕姆并尝试交互

10 · f101  继续对准目标

11 · f105  调整交互站位

12 · f111  交互后画面切黑

输出:D×6 · 鼠标(2,0)

输出:W×6 D×6 · 鼠标(193,11)

输出:F×2 · 鼠标(-19,-5)

输出:W×3 D×3 · 鼠标(-16,-3)

输出:无按键 · 鼠标(-32,4)

输出:无按键 · 鼠标(321,23)

Think :...我得立刻右转修正路线,按D 键

并配合鼠标右甩视角,沿墙边回到走廊继

续找帕姆。

Think :...接下来我直接靠近它并按F 键,结

束跑图,触发和帕姆的对话推进任务。

Think :...为了推进与帕姆相关的任务,我

接下来按F 键和它对话。

该帧无非空 Think

该帧无非空 Think

该帧无非空 Think

07 · f047  旁侧传送点干扰

08 · f055  在目标附近调整

09 · f065  围绕交互点移动

10 · f075  提示切换为帕姆

11 · f085  对准帕姆交互

12 · f092  交互后画面切黑

输出:W×6 · 鼠标(39,1)

输出:A×6 S×3 · 鼠标(-99,1)

输出:D×4

输出:D×4

输出:无按键

输出:无按键

Think :刚完成与帕姆的交互,画面转入黑

屏并切到新的演出场景,说明任务进入过

场或加载阶段。...

该帧无非空 Think

该帧无非空 Think

该帧无非空 Think

该帧无非空 Think

该帧无非空 Think

07 · f105  持续处于交互范围

08 · f115  显式确认目标身份

09 · f132  围绕目标调整

10 · f149  再次尝试帕姆交互

11 · f166  最后调整站位

12 · f179  交互后画面切黑

输出:无按键 · 鼠标(41,67)

输出:无按键 · 鼠标(568,28)

输出:D×1 · 鼠标(138,-65)

输出:W×1 · 鼠标(-416,62)

输出:D×5 · 鼠标(328,-45)

输出:无按键 · 鼠标(210,-141)

Think :我已经圈定目标就是旁边这个帕姆

,交互提示始终在面前,说明位置基本对

了...

Think :...我先按F 键触发对话,确认这里是

不是推进当前列车改造奇遇的正确入口。

该帧无非空 Think

该帧无非空 Think

该帧无非空 Think

该帧无非空 Think

07 · f090  传送点与目标混淆

08 · f105  继续绕过吧台

09 · f120  交互提示变为帕姆

10 · f135  近身帕姆

11 · f145  停在帕姆交互范围

12 · f153  交互后画面切黑

输出:W×3 A×6 · 鼠标(-217,-20)

输出:W×6 A×4 · 鼠标(-401,-117)

输出:W×4 · 鼠标(-72,24)

输出:无按键 · 鼠标(-3,1)

输出:无按键

输出:无按键 · 鼠标(0,-24)

Think :...我先按F 键与这个蓝色发光点交互

,提前把通路关系处理好,再回头找帕姆

。

该帧无非空 Think

该帧无非空 Think

该帧无非空 Think

该帧无非空 Think

该帧无非空 Think

**Figure 23** **Navigation across RL checkpoints on a training task (Reach Pom-Pom).** Each row shows one

representative rollout with twelve temporally ordered observations, actions, and translated reasoning excerpts. **Task**

**successes** reports successful attempts out of 16 for each checkpoint: 3, 5, 14, 13, 15, and 15 for CP 0-50, respectively.

Red boxes mark scene details or interaction prompts, and blue shading marks reasoning excerpts. The illustrated CP

0 and CP 10 attempts time out, while CP 20-50 reach the target and complete the interaction. Frame counts and

completion times describe only the displayed rollout.

E**Rollout Visualization and Qualitative Case Study**

The reward curves in Figure 11 show how policy optimization progresses during training. To complement

these aggregate measurements, we visualize how navigation and target interaction change across checkpoints.

We compare the SFT initialization (CP 0) with five TA-GRPO checkpoints on a training task and a held-out

development task. Each checkpoint is evaluated in 16 attempts from the same task and initial scene. The

**Task successes** value on the left of each row reports the number of successful attempts, while twelve ordered

frames depict one representative rollout. Executed actions and selected translated reasoning excerpts appear

below the frames. The two views are complementary. The counts summarize reliability across attempts, and

the screenshots make route selection, obstacle handling, and goal interaction easier to inspect.

**Training rollout: Reach Pom-Pom.** Figure 23 follows the policy through a multi-level interior with railings,

corridors, and nearby interactable objects. The number of successful attempts grows from 3/16 for the SFT

initialization to 14/16 at CP 20 and 15/16 at both CP 40 and CP 50. In the illustrated CP 20 rollout,

the policy takes a route around the bar and completes the target interaction in 38.3 s. Later checkpoints

also complete the displayed task. This case illustrates a useful progression from recognizing the destination

to navigating the intervening geometry and executing the interaction that verifies completion. The visual

examples and aggregated attempts together indicate more reliable goal-directed behavior after online training.

**Development rollout: Reach March 7th.** Figure 24 examines whether similar behavior emerges on a held-out

navigation objective. Successful attempts increase from 1/16 at the SFT initialization to 8/16 at CP 20 and

10/16 at CP 50. The illustrated CP 20 policy follows the lower street, navigates around a pillar, and initiates

the required dialogue in 46.1 s. CP 40 and CP 50 also complete the target interaction in their displayed

rollouts. Because this task is not the RL training objective, the comparison provides complementary evidence

that the learned navigation behavior can extend to a different destination and interaction sequence within the

same game.

Dev 任务|前往三月七:RL 过程中导航行为与显式思考的变化

固定 VM179 · 同一任务与起始场景 · 每行一条轨迹,12 张当前输入图按时间排列

01 · f000  起点:远处导航目标

02 · f018  路灯交互干扰

03 · f041  目标仍在远处

04 · f052  贴近矮墙,计划修正

05 · f059  转向拾取物

06 · f078  操作界域定锚

SFT

CP 0

本例:超时

275 帧

90.0 秒

非空 Think :14 帧

输出:W×5

输出:S×5 D×6 · 鼠标(3,1)

输出:无按键 · 鼠标(140,-51)

输出:W×2 A×6

输出:W×1 · 鼠标(33,4)

输出:W×6 · 鼠标(47,-14)

同任务成功

1/16

Think :...当前任务「启程!以太战线」里

明确要求与三月七见面,前方广场上也有

目标标记。...

Think :...我不分心拾取,继续按住W 键越

过这些装饰物,优先赶路完成与三月七会

合的目标。

Think :...目标距离还在一百多米,说明路

线判断没问题。...

Think :...正前被墙角和矮台挡住,继续硬

跑会偏离主线路,得先修正路线。...

Think :...我先按F 键把目标物拾起来,再继

续沿任务方向前进。

Think :...这会影响接下来的移动路线,我

先按F 键激活它,再继续朝任务指引的位置

前进。

01 · f000  相同起点

02 · f024  邮筒附近调整路线

03 · f044  与无关时钟交互

04 · f080  仍停在时钟交互点

05 · f099  交互后仍在长椅旁

06 · f170  转入任务地图

RL

CP 10

本例:超时

278 帧

89.7 秒

非空 Think :10 帧

输出:W×6

输出:D×6 · 鼠标(-342,10)

输出:F×3

输出:F×4

输出:无按键 · 鼠标(10,6)

输出:Alt×6 · 鼠标(158,141)

同任务成功

1/16

Think :...主线目标还在前方,我不该分心

,接下来按D 键把玩家从邮筒旁拉开...

Think :...我先按F 键切进这个时钟小游戏或

解谜界面,看看能不能借此推进任务。

Think :...接下来我直接按F 键开始对话,确

认这个时钟相关人物能不能推进当前任务

。

Think :...继续站在这里只会浪费时间,接

下来我要按住W 配合A 键离开长椅区域,重

新沿着任务标记前进。

Think :...为了省时间,我把鼠标移到右下

区域并点击鼠标左键使用前往...

该帧无非空 Think

01 · f000  相同起点

02 · f002  决定离开起点

03 · f020  贴近栏杆与路灯

04 · f037  选择略过路灯交互

05 · f055  进入下层街道

06 · f076  绕开石柱,寻找阶梯

RL

CP 20

本例:成功

131 帧

46.1 秒

非空 Think :5 帧

输出:无按键

输出:无按键 · 鼠标(253,83)

输出:W×3 D×6 RB×6

输出:W×5 D×6 · 鼠标(677,-19)

输出:W×6 · 鼠标(-190,0)

输出:W×6 A×6 · 鼠标(-161,0)

同任务成功

8/16

Think :...当前任务仍是寻找三月七,继续

原地站着没有意义。...

Think :...先别停下来按F ,我继续按住W 键

下到广场,重新回到任务指引方向。

Think :...我要继续按住W 并配合鼠标左移

转向,绕过柱子踏上台阶,重新朝蓝色任

务标记前进。

该帧无非空 Think

该帧无非空 Think

该帧无非空 Think

01 · f000  相同起点

02 · f024  从拾取点旁继续走

03 · f050  仍在邮筒周围绕行

04 · f075  注意力又转向拾取

05 · f100  返回邮筒附近

06 · f118  明确略过垃圾桶

RL

CP 30

本例:超时

247 帧

89.8 秒

非空 Think :8 帧

输出:W×6

输出:W×6 A×6 · 鼠标(-274,-45)

输出:W×6 A×6 · 鼠标(-135,-39)

输出:W×6 A×2 F×1

输出:W×6 A×6 · 鼠标(202,15)

输出:W×6 A×3 D×2 · 鼠标(-182,-16)

同任务成功

6/16

Think :...这个掉落不影响推进,我先继续

按住W 并配合A 键横移...

Think :...我先按F 键拾取面前这个可交互物

,再继续朝前方门口的任务标记靠近。

Think :...别被路边物件分心,先回到任务

行进方向。

该帧无非空 Think

该帧无非空 Think

该帧无非空 Think

01 · f000  相同起点

02 · f020  离开起点进入广场

03 · f040  经过时钟而未按F

04 · f060  继续沿广场移动

05 · f080  围绕台座调整路线

06 · f100  略过拾取交互提示

RL

CP 40

本例:成功

227 帧

77.1 秒

非空 Think :1 帧

输出:无按键

输出:W×3 A×6 · 鼠标(-61,-28)

输出:W×2 A×6

输出:W×6 D×3 · 鼠标(23,-6)

输出:W×6 A×1 D×4 · 鼠标(-152,0)

输出:W×6 D×6 RB×2 · 鼠标(15,4)

同任务成功

8/16

该帧无非空 Think

该帧无非空 Think

该帧无非空 Think

该帧无非空 Think

该帧无非空 Think

该帧无非空 Think

01 · f000  相同起点

02 · f018  广场中转向前进

03 · f036  贴近栏杆修正方向

04 · f054  经过长椅继续前进

05 · f072  朝阶梯区域移动

06 · f091  显式决定下到广场

RL

CP 50

本例:成功

177 帧

64.8 秒

非空 Think :2 帧

输出:W×6 · 鼠标(157,169)

输出:W×6 D×6 · 鼠标(107,-7)

输出:W×6 A×4 · 鼠标(-289,-40)

输出:W×6 · 鼠标(370,97)

输出:W×6 D×6 · 鼠标(170,39)

输出:W×6 A×5 · 鼠标(-83,-3)

同任务成功

10/16

Think :...我需要按住W 并稍微配合A 或D 修

正方向,沿着这条路下到广场继续追任务

点。

该帧无非空 Think

该帧无非空 Think

该帧无非空 Think

该帧无非空 Think

该帧无非空 Think

红框:可见场景 / 交互提示

蓝底:该帧 Think 原文节选

07 · f085  打开地图确认路线

08 · f127  在装置附近反复停留

09 · f133  继续查图

10 · f208  查看任务导航面板

11 · f226  退出地图重新起步

12 · f274  结束时仍在地图中

输出:无按键 · 鼠标(-24,93)

输出:无按键 · 鼠标(2,9)

输出:无按键 · 鼠标(35,11)

输出:无按键 · 鼠标(1,-9)

输出:无按键

输出:无按键 · 滚轮-1

Think :...现在需要重新确认路线而不是盲

跑。...

Think :...我准备按M 键打开地图查看任务

点,再决定从城里怎么过去。

Think :...为了更快去见三月七,我先用鼠

标移动查看附近锚点,再决定是否用鼠标

左键选中并传送。

Think :...接下来我直接用鼠标左键点“前往

”,让系统帮我再确认路线或传送。

Think :...我要按住W 键起步,顺着指引往

前赶去目标位置。

Think :...目标点约20 米,并确认周围同时

有浅层大浴池与深水大浴场入口两个可选

路线。...

07 · f185  尝试切换地图区域

08 · f191  长时间停留区域列表

09 · f203  继续操作地图锚点

10 · f226  再次切换地图区域

11 · f264  返回街道,仍在近处

12 · f277  未到目标即超时

输出:无按键

输出:无按键 · 鼠标(1,-31)

输出:LB×3 · 鼠标(-2,2)

输出:Esc×1 · 鼠标(-21,13)

输出:W×6

输出:W×2 A×6

Think :...我要把鼠标移到列表中的「城郊

雪原」并点击鼠标左键,切换到新的地图

区域继续找任务点。

Think :...当前未完成传送,也还没有让对

话结算到与三月七会合。...

Think :...我先按鼠标左键选中这个锚点,

再决定是否传送来缩短跑图距离。

Think :...我需要把光标移到「边缘通路」

并点击鼠标左键,再继续追踪任务。

Think :...我先按住W 前进并配合鼠标左转

,从座椅旁脱离后沿街道朝任务指引方向

赶路。

该帧无非空 Think

07 · f084  沿栏杆附近调整

08 · f090  目标进入广场视野

09 · f104  Think 指向目标,仍前进

10 · f111  在目标周围调向

11 · f119  近身确认后输出F

12 · f130  成功进入角色对话

输出:W×6 A×4 · 鼠标(-136,-22)

输出:W×6 · 鼠标(38,-2)

输出:W×4 · 鼠标(-98,-9)

输出:W×4 · 鼠标(-25,-8)

输出:无按键 · 鼠标(44,29)

输出:无按键

Think :...接下来我按F 键与三月七对话,正

式推进「与三月七商量一下」这一步任务

。

Think :...出现F 交互提示,我要按F 键和她

对话,推进「与三月七商量一下」这一步

主线。

该帧无非空 Think

该帧无非空 Think

该帧无非空 Think

该帧无非空 Think

07 · f146  明确略过界域定锚

08 · f183  绕开墙体寻找阶梯

09 · f201  略过调查点,继续上楼

10 · f225  接近目标广场

11 · f235  终于靠近三月七

12 · f246  末帧近身,仍判超时

输出:W×1 A×6 · 鼠标(-107,23)

输出:W×6 A×6 · 鼠标(-461,-48)

输出:W×6 D×5 · 鼠标(233,94)

输出:W×6 · 鼠标(11,3)

输出:W×4 · 鼠标(-94,0)

输出:W×2 A×3

Think :...我不打算分心停留,接下来继续

按W 并配合A 键贴着外侧通道绕开它。

Think :...现在我需要按住A 和W 往左修正路

线,沿台阶这边上行,重新对准约84 米外

的任务点。

Think :...这个调查物和主线标记不在一起

,我不打算浪费时间停下...

Think :...我需要停在目标旁边按下F 键互动

,看看是否会触发下一段对话或任务指引

。

Think :...我接下来直接按F 键和三月七对话

,推进当前主线任务,不再继续在广场里

乱转。

该帧无非空 Think

07 · f120  朝阶梯方向前进

08 · f140  进入下层街道

09 · f165  沿楼梯重新上行

10 · f194  显式确认三月七

11 · f211  继续近身对准目标

12 · f226  成功进入三月七对话

输出:W×6 RB×1 · 鼠标(-41,-18)

输出:W×6 D×4 · 鼠标(-30,-138)

输出:W×6 A×1 · 鼠标(-16,-2)

输出:无按键

输出:W×2

输出:无按键 · 鼠标(2,-2)

Think :...接下来我按F 与她对话,推进这段

主线剧情。

该帧无非空 Think

该帧无非空 Think

该帧无非空 Think

该帧无非空 Think

该帧无非空 Think

07 · f108  经过下层街道

08 · f130  略过路灯,未输出F

09 · f145  目标进入前方视野

10 · f157  接近三月七

11 · f167  出现目标交互提示

12 · f176  交互后画面切黑

输出:W×6 D×1

输出:W×6 A×6

输出:W×6

输出:无按键 · 鼠标(-126,0)

输出:无按键

输出:无按键

Think :...为了先推进任务,我继续按住W

前进,不按F 去调查,沿桥面直走靠近目标

。

该帧无非空 Think

该帧无非空 Think

该帧无非空 Think

该帧无非空 Think

该帧无非空 Think

**Figure 24 Navigation across RL checkpoints on a development task (Reach March 7th).** Each row presents one

representative rollout from the same task and initial scene, with twelve ordered observations, actions, and translated

reasoning excerpts. **Task successes** counts successful attempts out of 16: 1, 1, 8, 6, 8, and 10 for CP 0-50, respectively.

The illustrated CP 0, CP 10, and CP 30 attempts time out, whereas CP 20, CP 40, and CP 50 complete the target

dialogue. Aggregate successes and representative trajectories provide complementary evidence of navigation and

interaction progress.

Across both cases, the increase in successful attempts is accompanied by more goal-directed behavior in

the illustrated trajectories. Later policies more consistently select routes around obstacles, avoid unrelated

interactions, and carry through to the final task-verifying action rather than stopping near the target location.

The 16-attempt counts quantify the change in completion reliability, while the examples help interpret what

that improvement looks like during execution. Together with the held-out side-quest results, they illustrate

how online training can strengthen navigation and sustained goal pursuit.

## F Training Recipe and Reproducibility Details

**F.1** **Unified Verl-Based Training and Inference**

We extend Verl \[44\] to use a shared game-interaction interface across CPT, SFT, and TA-GRPO. The

training framework handles the stage-specific objectives and model updates, while Streaming-vLLM supplies

autoregressive policy inference for interactive evaluation and online RL rollouts. The stages share the

keyboard-mouse action grammar, observation-action history representation, and game-facing execution

interface. CPT and SFT learn from recorded trajectories under their respective objectives, and TA-GRPO

receives environment-verifiable feedback from interactions generated by the current policy. Consequently,

the final policy is evaluated through the same type of executable control path used to collect online training

experience.

**Consistency scope.** The system keeps action serialization, token boundaries, and environment timing consistent

between training-stage evaluation and online policy interaction. It does not imply that every forward pass uses

the same numerical kernel or cached context. Training computes gradients on supervised or rollout-derived

sequences, whereas Streaming-vLLM uses stateful KV reuse, memory compaction, and architecture-dependent

serving kernels. The RoPE phase adjustment in Appendix C.2 corrects retained cache positions but does not

reconstruct the output of a fully re-encoded context. Consistency therefore refers to the policy interface and

interaction semantics, not bitwise equality of training and inference logits.

**F.2** **Training Configuration and Data Separation**

**Controlled CPT configurations.** The scaling study consists of four backbone sizes, five game mixtures, and six

completed training budgets. It uses twenty primary Warmup-Stable-Decay (WSD) trunks, one per size-mixture

pair. The shorter-budget checkpoints branch from their shared trunk and complete an independent decay

phase within the stated total budget, yielding 120 evaluated configurations. All controlled runs use an 85%

gameplay and 15% general vision-language token ratio, which is also retained for the separately trained

HSR-augmented Gamer-CPT checkpoint. The CPT recipe uses BF16 AdamW with β1 = 0.9, β2 = 0.95,

weight decay 0.01, gradient clipping at 1.0, and peak learning rates of 10−5for the language model and

7 × 10−6for the unfrozen vision encoder. The WSD allocation is 3% warmup, 87.3% stable training, and

9.7% cosine decay. The controlled grid uses 854×480 observations, twenty visual turns per context, and

approximately 2.3 × 105supervised target tokens per update.

**Cross-stage implementation.** The same autoregressive device-level action representation is retained in CPT,

SFT, and TA-GRPO, while instruction and memory conditioning are added in the later stages. The full

stage-by-stage recipe, including the image resolution actually configured for each stage, is summarized in

Table 15. For the real-time RL stage, the rollout-worker and training configuration are recorded separately

from the controlled CPT grid. The short-term history uses 20 dialogue turns, the memory budget is 512

tokens, and each TA-GRPO segment is bounded by 20 dialogue turns with temporal factor β = 0.9.

**Evaluation separation.** Training/validation/test splits are defined at the complete recording or task-source

level before extracting overlapping action windows or multi-level examples. For interaction benchmarks,

time-paused (TP) evaluation freezes the simulated environment during policy inference, whereas real-time

(RT) evaluation lets the environment advance. These settings use the same action serialization but different

timing semantics. Real-time performance comparisons should therefore report both the serving configuration

and environment timing rather than treating model size or score as a proxy for latency.

**F.3** **Execution Protocol and Reproducibility**

**Rollout and evaluation protocol.** Interactive inference produces six keyboard-mouse control blocks from the

current visual observation, task instruction, and memory context. The client executes these blocks while

the environment continues to advance. Online RL runs across 32 parallel game environments served by a

sharded Streaming-vLLM pool with 64 NVIDIA H200 GPUs. Each iteration gathers 128 rollouts in groups of

eight from the active navigation or puzzle task pool. Two disjoint rollout subsets support the policy updates,

and environment task verification provides rewards without a learned process reward model. SFT and RL

evaluations use matched task initializations, milestone verifiers, action semantics, and inference settings as

described in Sec. 8.3.

**Reproducibility boundary.** After the two policy updates, the resulting checkpoint is synchronized across the

inference services, and the next rollout iteration starts only after the workers acknowledge the expected policy

version. Our run audit records the trainer and inference revisions, checkpoints, action serialization, tokenizer,

image preprocessing, and environment settings. Inference uses BF16 with a maximum generation length of

512 tokens and temperature 0.9. The game screenshots are captured at 1280 × 720 and resized to 854 × 480

for model input. TA-GRPO uses 20-turn segments and temporal factor β = 0.9. These settings, together with

the checkpoint and service synchronization protocol, specify the interaction conditions used in the reported

experiments.

Stage I Stage II Stage III

Phase CPT SFT RL

## Model and Context Configuration

**Qwen3-VL (supported)** Dense: 2B, 4B, 8B, 32B, MoE: 30B-A3B

**Qwen3.5 (supported)** Dense: 0.8B, 2B, 9B, 27B, MoE: 35B-A3B

Controlled CPT Scales 0.8B / 2B / 9B / 27B – –

Image Resolution

Visual Observation Rate 5 Hz 5 Hz 5 Hz

Low-Level Control Rate 30 Hz 30 Hz 30 Hz

Local Visual History 20 observation turns 20 observation turns 20 observation turns

Maximum Context Length 45K 45K 23K

Short-Term History Budget LH – 20 dialogue turns 20 dialogue turns

Long-Term Memory Budget LM – 512 tokens 512 tokens

![Equation 47](assets/gamer-a-generalist-vision-language-action-foundation-model-for-long-horizon-real-28b6bed2/eq-47.png)

## Training Hyper-Parameters

Initialization Base CPT SFT

Optimizer AdamW AdamW Adam (MCore)

Optimizer Hyper-Parameters

![Equation 48](assets/gamer-a-generalist-vision-language-action-foundation-model-for-long-horizon-real-28b6bed2/eq-48.png)

(LLM) (LLM) (LLM)

Learning Rate 7 × 10−6(vision encoder) 1 × 10−5(vision encoder) 1 × 10−6(vision encoder)

Weight Decay 0.01 0.1 0.01

Gradient Clipping 1.0 1.0 1.0

Training Precision BF16 BF16 BF16

Learning Rate Scheduler Warmup-Stable-Decay Warmup-Decay Constant

Warmup / Stable / Decay 3% / 87.3% / 9.7% 5% / – / 95% 0% / 100% / 0%

Minimum LR Ratio 0.1 0.1 – (constant LR)

Global Supervised Tokens / Update –

Training Iterations 6,839 1,696 61 (nav) / 53 (puzzle)

Optimizer Updates – – 122 (nav) / 106 (puzzle) 3.1 × 107(nav) / 2.8 × 107(puzzle)

Total Training Tokens

![Equation 49](assets/gamer-a-generalist-vision-language-action-foundation-model-for-long-horizon-real-28b6bed2/eq-49.png)

![Equation 50](assets/gamer-a-generalist-vision-language-action-foundation-model-for-long-horizon-real-28b6bed2/eq-50.png)

## Stage-Specific Configuration

![Equation 51](assets/gamer-a-generalist-vision-language-action-foundation-model-for-long-horizon-real-28b6bed2/eq-51.png)

Random Key Remapping – –

Repeat Decay γ 0.9 – –

Multi-level Supervision –

Cross-Context Memory –

Parallel Environments – – 32 Windows VMs

![Equation 52](assets/gamer-a-generalist-vision-language-action-foundation-model-for-long-horizon-real-28b6bed2/eq-52.png)

Inference Services – – Sharded pool (64 H200)

Tasks per Iteration – – 8 (nav) / 16 (puzzle)

Rollouts per Iteration – –

Rollouts per Task – – 16 (nav) / 8 (puzzle)

Group Size G – –

Maximum Segment Length – – 20 dialogue turns

Temporal Factor β – – 0.9

Policy Clip ϵclip – – 0.2

Updates per Rollout Batch – – 2 (disjoint half-batches)

## Training Data

Primary Data Cross-Game + General VLM Multi-Level HSR Online Interaction

Supervision Actions Reasoning + actions Verifiable binary task rewards

Data Size ∼2.4K h ∼1K h (annotated pool) ∼7.8K (nav) / ∼6.8K (puzzle) rollouts

**Table 15 Training recipes for Gamer.** Stage I reports the controlled GameScaling reference on four Qwen3.5 Dense

sizes. The HSR experiments use a separately trained Gamer-CPT checkpoint with additional Honkai: Star Rail data

and the same 85/15 gameplay-VLM token mixture, followed by SFT and TA-GRPO. RL run-dependent settings are

reported for navigation (nav) and puzzle training (puzzle). RL token totals count generated response tokens, whereas

supervised target tokens per update follow a different accounting convention.
