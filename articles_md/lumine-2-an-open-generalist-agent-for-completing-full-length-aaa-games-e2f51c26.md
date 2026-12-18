---
title: "Lumine 2: An Open Generalist Agent for Completing Full-Length AAA Games"
source: "Hugging Face Daily & Monthly Papers"
source_id: "huggingface-papers"
category: "paper"
url: "https://arxiv.org/pdf/2612.02332"
author: ""
published: "2026"
fetched_at: "2026-12-17T09:53:32+00:00"
tags: []
---

# Lumine 2: An Open Generalist Agent for Completing Full-Length AAA Games

_Original: https://arxiv.org/pdf/2612.02332_

**Weihao Tan**1, **Zhiyuan Hu**2, **Bairen Yi**3, **Longtao Zheng**1, **Yuze Ma**3, **Wentao Zhang**1, **Liyuan Tan**3, **Rundong Wang**1,

**Huihui Li**3, **Qi Xiong**7, **Rui Huang**3, **Hongnan Ma**4, **Siyuan Li**5, **Xinrun Wang**6, **Bo An**1, **Mengyue Yang**4, **Yingtian Zou**7

1Nanyang Technological University, Singapore, 2National University of Singapore, 3Independent Researcher, 4University of Bristol, 5ETH Zurich, 6Singapore Management University, 7Shanghai Jiao Tong University

We introduce Lumine 2, an open generalist agent that completes full-length modern AAA games in real time and generalizes across seen and unseen worlds. Operating directly from raw pixels to keyboard and mouse actions, Lumine 2 pairs a 24-second recent history with a multi-minute episodic history. Together with a custom serving engine, our Sliding-And-Sawtooth Hybrid (SASH) inference maintains this two-timescale memory over arbitrarily long sessions while running in real time on a single consumer-grade RTX 5090 GPU shared with the game. Trained on over 10,000 hours of gameplay across 134 games, Lumine 2 is, to our knowledge, the first agent to complete the entire main storylines of modern AAA games, finishing Cyberpunk 2077 in 23.7 hours and Marvel’s Spider-Man 2 in about 23 hours. Starting from a fresh account, it completes the Mondstadt storyline of Genshin Impact in 14.3 hours. Notably, it also completes the main storyline of the Cyberpunk 2077: Phantom Liberty expansion, which was never seen during training. Beyond these titles, Lumine 2 delivers strong performance and makes hours of meaningful progress across more than 30 additional games spanning diverse genres, including World of Warcraft, Black Myth: Wukong, The Witcher 3, Diablo IV, and Death Stranding 2, as well as unseen titles such as Honkai: Star Rail and Phantom Blade Zero. Our analysis shows that low-level control is no longer the primary bottleneck; instead, recurring failures point to multimodal memory and in-context learning as the next frontier. We openly release the model weights, gameplay data, training recipe, and inference engine as a shared foundation toward multimodal intelligence living in continuous worlds.

**Project Page:** https://lumine2-ai.org

**Correspondence:** weihao001@ntu.edu.sg, zhiyuan\_hu@u.nus.edu, yingtianzou@sjtu.edu.cn

**Figure 1** Lumine 2, the first AI agent to beat entire AAA games and generalize across seen and unseen worlds.

## Contents

1 **Introduction** 2 **Related Work** 3 **The Lumine 2 Model** 4.1 Gameplay Data Collection . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 4.2 Instruction and Reasoning Annotation . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 5.1 Continual Pretraining Stage . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 5.2 Reasoning Training Stage . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 5.3 Hyperparameters and Computational Resources . . . . . . . . . . . . . . . . . . . . . . . . . .

## 4 Data Collection and Annotation

## 5 Training Recipe

## 6 Inference

6.1 Context Management with SASH . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 6.2 Real-Time Serving Engine . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 7.1 Capability Scaling during Continual Pretraining Stage . . . . . . . . . . . . . . . . . . . . . . 7.2 Benefits of Multi-Game Training . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 7.3 Effects of Reasoning Training . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 8.1 Long-Horizon Play in Reasoning-Supervised Games . . . . . . . . . . . . . . . . . . . . . . . . 8.2 Transfer beyond Reasoning Supervision . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 8.3 Generalization to Unseen Games and Expansions . . . . . . . . . . . . . . . . . . . . . . . . . 9.1 Recurring Failure Modes . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 9.2 Toward Multimodal Memory and In-Context Learning . . . . . . . . . . . . . . . . . . . . . . 9.3 Conclusion and Outlook . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

## 7 Quantitative Evaluation of Core Gameplay Capabilities

## 8 Qualitative Evaluation of Long-Horizon Gameplay and Generalization

## 9 Discussion and Conclusion

## References A Gameplay Dataset Analysis

A.1 Recording Length . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . A.2 Distribution Across Games . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . A.3 Primary Genres . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . A.4 Viewpoint, Presentation, and Pacing . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . A.5 Gameplay Mechanics . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . **B Inference System Details and Roofline Audit** B.1 SASH Hybrid State Mechanics and Drift Audit . . . . . . . . . . . . . . . . . . . . . . . . . . B.2 Operator Micro-Architecture and Speed-of-Light Formulation . . . . . . . . . . . . . . . . . . B.3 Co-Running Contention and Step-Normalized Ablations . . . . . . . . . . . . . . . . . . . . . **C Detailed Analysis of Capability Scaling during Continual Pretraining** C.1 Melee Combat . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . C.2 Shooting . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . C.3 GUI Operation . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . C.4 Navigation . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . C.5 Driving . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . **D Potential Applications in Game Development** D.1 Game Bugs and Runtime Anomalies . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . D.2 Missing and Misleading Quest Guidance . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . **E System Prompts**

## 1 Introduction

Developing generalist agents that can act effectively and persistently across diverse and complex environments has long been a grand challenge for artificial intelligence. In recent years, as models have steadily improved in multimodal understanding and reasoning, commercial video games, particularly visually rich, mechanically complex, and long-horizon titles, such as AAA releases, have increasingly served as platforms for developing and evaluating generalist agents \[1–8\]. Despite this growing interest, most existing agents still struggle to maintain competent gameplay over prolonged timescales. While Lumine 1 \[5\] has pushed this frontier to hours of continuous gameplay in open-world games, completing a full AAA game from start to finish remains out of reach, and achieving this while maintaining strong performance across multiple complex games poses an even greater challenge. Moreover, a substantial capability gap persists between leading proprietary systems and available open models. Consequently, the research community and players still lack readily deployable models that support both systematic study and autonomous gameplay.

To push the boundaries of long-horizon gameplay and extend the frontier of open-source model capabilities, we introduce Lumine 2, an open generalist agent that extends autonomous gameplay from hours of continuous interaction to day-long playthroughs that complete full AAA games, while generalizing across genres to titles seen and unseen during training. Retaining Lumine 1’s native human-like interface of raw pixels in and keyboard–mouse actions out, Lumine 2 scales the original recipe through longer contextual memory, more efficient real-time inference, and broader gameplay supervision.

Built on Qwen3.5-9B \[9\], Lumine 2 leverages its hybrid backbone of Gated DeltaNet (GDN) linear attention and full attention to scale its memory budget at modest cost. It extends the *recent history*, a short-term memory of consecutive observations, from 4 seconds in Lumine 1 to 24 seconds, and adds an *episodic history*, a long-term memory of earlier reasoning episodes spanning minutes. By linking recent visual feedback to past plans, this two-timescale memory keeps the agent’s decisions consistent over long stretches of play. Yet any finite context eventually fills up over hours of play. To maintain this memory throughout arbitrarily long sessions, we propose Sliding-And-Sawtooth Hybrid (SASH) inference, which manages the two histories in a single context under distinct policies, where the recent history is periodically cleared in a sawtooth pattern, while the episodic history is retained in a sliding window. Combined with adaptive thinking and system-level optimizations, Lumine 2 observes the screen at 5 Hz and issues keyboard–mouse actions at 30 Hz on a single consumer-grade RTX 5090 GPU, even while sharing it with the running game. Together, these designs allow Lumine 2 to play stably in real time for tens of hours without pausing or stalling.

Extended memory and real-time inference make long-horizon play possible, but competence across diverse games requires equally broad supervision. Lumine 2 is therefore trained on more than 10,000 hours of keyboard–mouse play across 134 games. Drawn primarily from acclaimed, time-tested AAA titles and genredefining classics, the collection covers a wide spectrum of genres, perspectives, control schemes, and gameplay mechanics, and records complete playthroughs by experienced players so that the model observes each game’s full progression rather than only its opening hours or random samples. Continual pretraining on these demonstrations, augmented with language-annotated instructions, equips the model with reactive keyboard– mouse control that can be directed toward specified goals. A subsequent reasoning stage then trains on hundreds of hours of high-quality reasoning data that pairs each thought with the actions that follow, teaching the model when and how to plan, reflect, and act on its own decisions.

Scaling continual pretraining yields steady gains in foundational gameplay capabilities, which ultimately translate into strong end-to-end performance. To the best of our knowledge, Lumine 2 is the first agent to complete the entire main storylines of modern AAA games from start to finish. It finishes Cyberpunk 2077 and Marvel’s Spider-Man 2 in roughly 24 hours of fully autonomous play each, completing Cyberpunk 2077 even faster than the average human player. More strikingly, it demonstrates strong generalization by completing the main story of the Cyberpunk 2077 expansion Phantom Liberty without any training on it. Starting from a fresh account, Lumine 2 reaches Adventure Rank 19 and completes the entire Mondstadt storyline of Genshin Impact in 14 hours, and raises a new character to level 31 in 21 hours in World of Warcraft. Beyond these achievements, we evaluate Lumine 2 on 31 additional games spanning a wide range of genres, 14 of which are unseen during training in Figure 2. Across these games, Lumine 2 advances through hours of main quests and defeats bosses that challenge even experienced human players. We further analyze its capabilities and remaining failure modes in detail.

**Figure2** The 35 games on which we evaluate Lumine 2, covering a wide spectrum of genres, gameplay styles, mechanics, and worlds, such as open-world role-playing, action, shooting, racing, survival, and management games. The top three rows show games seen during training, while the bottom two rows show games unseen during training.

These results reveal a clear path toward multimodal intelligence operating in continuous worlds, where action is no longer the main bottleneck: across diverse games, Lumine 2 is rarely blocked because it cannot move or fight. Instead, its recurring failures point to the next frontier: maintaining multimodal memory over hours and learning from it in context such as resuming interrupted goals, recognizing revisited places and recalling traversed routes, tracking newly encountered objects, and rapidly adapting to unfamiliar mechanics, without sacrificing real-time interaction. To support progress toward this frontier, we release Lumine 2’s model weights, 8,788 hours of gameplay data, training recipe, real-time inference engine, and deployment harness, offering the community its first open, deployable foundation model for agents that play entire games end to end.

## 2 Related Work

Video games have long served as testbeds for autonomous agents, **Agents in Commercial Video Games.** owing to their rich content and efficient interaction. Early research primarily focused on simplified environments built on legacy titles such as Atari games \[10\], Doom \[11\], Super Mario Bros. \[12\], and Quake III \[13\]. Their relatively constrained action spaces, controlled scenarios, and explicit rewards support systematic policy learning from scratch. Research subsequently expanded to more complex commercial competitive games, achieving expert or superhuman performance in Dota 2 \[14\], StarCraft II \[15\], and Gran Turismo Sport \[16\]. However, the resulting policies remain specialized to individual games with a small set of fixed maps rather than generalizing across titles, and such from-scratch approaches struggle to scale to larger, open-ended worlds such as Minecraft \[17\].

With the development of large language models (LLMs), DEPS \[18\] and Voyager \[19\] demonstrated strong planning and skill-composition capabilities in Minecraft, given access to game-specific state interfaces, controllers, or executable APIs. Cradle \[1\] generalized this setting to arbitrary computer software, proposing a general framework in which vision-language models (VLMs) interact through screenshots and keyboard– mouse actions without built-in APIs. It completed hour-long main story missions in the AAA game Red Dead Redemption 2 and also operated several other commercial games and software applications, establishing the feasibility of this shared interface. Although these agentic methods require no additional training, they rely on advanced proprietary models whose substantial inference latency precludes real-time control, requiring dynamic games to be paused while the model generates each response.

Given the strong zero-shot capabilities that VLMs have demonstrated, a natural next step is to train them into generalist game-playing policies. SIMA \[2\], SIMA 2 \[3\], and Game-TARS \[4\] demonstrated the feasibility

of learning such visual control across diverse environments, including commercial games, although their evaluations primarily concern short instructed tasks and bounded task sequences. Concurrently, Lumine 1 \[5\] demonstrated hours-long, real-time storyline progression in the complex open world of Genshin Impact. More recently, Gamer \[8\] followed this path and extended it to Honkai: Star Rail. Together, these results point to a promising path towards general agents capable of long-horizon play across complex environments.

Despite the encouraging progress, a significant gap persists between closed and open models. None of the capable models discussed above has released model weights or a deployable service, leaving their true capabilities questionable. In contrast, open policies such as VPT \[17\], JARVIS-VLA \[20\], Open-P2P \[7\], NitroGen \[6\], Player-1 \[21\], and GameScaling \[22\] exhibit considerably limited capabilities, and are mostly evaluated and deployed in synthetic or relatively simple open-source environments. To narrow this gap and push the frontier of long-horizon gameplay, we open-source the model weights, real-time inference engine, and deployment harness of Lumine 2, the most capable game agent to date, facilitating both research study and actual gameplay by users.

Commercial video games have also become a **Gameplay Datasets for Commercial Video Games.** major source of training data for agent policies and world models. Training a generalist game agent, however, requires data that simultaneously spans diverse games and provides precise, universal actions recorded at high frequency (e.g., keyboard–mouse inputs) and aligned with clean observations.

World-model datasets primarily target video prediction and visual dynamics induced by camera motion, pairing gameplay footage with semantic action labels, synthesized behavior-tree rollouts, or game-specific replay signals rather than directly recorded OS-level human keyboard–mouse demonstrations spanning diverse commercial genres \[23–26\], making them unsuitable for training generalist agent policies.

For policy learning, the early VPT \[17\] provided a large-scale Minecraft dataset that motivated a line of subsequent research. More recently, multi-game datasets have been collected specifically. NitroGen \[6\] collected 40,000 hours by mining online gameplay videos with visible gamepad overlays and parsing actions from them. However, such second-hand actions suffer from overlay delays, parsing errors, and inconsistent controller mappings, while the observations are cluttered with livestream chats and creator-specific layouts, yielding noisy supervision for policy learning. D2E \[27\] provides 259 hours of human demonstrations with directly recorded keyboard–mouse inputs across 20 modern games. However, the limited amount of data per game is insufficient to train robust policies from these demonstrations alone. Open-P2P \[7\] collected over 8,300 hours of gameplay videos with directly recorded keyboard–mouse inputs, providing valuable firsthand action supervision for policy learning. However, its data concentrate on Roblox experiences, shooters, and driving games, leaving much of the space of genres and interaction mechanics uncovered. The recent GameHorizon-Data \[28\] reports 5,000 hours of gameplay across 21 games with multi-horizon instruction annotations.

These efforts have expanded the data available for training game-playing policies. However, large-scale gameplay datasets spanning diverse genres of modern games remain scarce. To support the open-source community, we release 8,788 hours of gameplay collected from expert human players across 134 well-known modern titles. The dataset covers a broad range of AAA games and emphasizes hours-long human playthroughs. By making a substantial portion of our training data publicly available, we aim to facilitate further research on generalist game agents.

## 3 The Lumine 2 Model

As shown in Figure 3, Lumine 2 builds on the unified perceive–reason–act framework of Lumine 1 \[5\]. It adopts Qwen3.5-9B \[9\] as its backbone, whose hybrid architecture interleaves Gated DeltaNet layers with full-attention layers. This design enables Lumine 2 to expand its context budget from 32K in Lumine 1 to 128K tokens, accommodating longer interaction histories while preserving real-time inference.

Lumine 2 takes 720p screenshots captured at 5 Hz as **Perception: Visual Observations and History.** visual input. The 128K-token budget extends the recent history of consecutive observations from 20 frames in Lumine 1 to up to 120 frames, i.e., from 4 to 24 seconds. In addition, Lumine 2 maintains an episodic

## Episodic History Recent History

Image-Action pairs Action only Reasoning Action at 5 Hz

*A mushroom is among* *the dropped items.*

*The recipe shows* *zero mushrooms.*

*They should be where* *I searched before.*

**Lumine 2**

## Current Step · Two Generation Modes

*Enough ingredients.* *I can start cooking.*

*Enough ingredients.* Observation Reasoning Action *I can start cooking.*

**Figure 3** Overview of the Lumine 2 model. Built on Qwen3.5-9B, Lumine 2 combines an episodic history of reasoning episodes spanning minutes with a recent history of consecutive observations to output textual keyboard and mouse actions. At each step, it adaptively decides whether to reason before acting or emit actions directly for efficient real-time control.

history of up to 15 selected image–thought–action episodes spanning minutes. The recent history captures short-term visual dynamics for control, while the episodic history keeps earlier decisions and their visual evidence in view.

As in Lumine 1, each step produces an action, and **Reasoning: Adaptive Thinking and Memory.** the model adaptively decides whether to precede it with explicit reasoning. This decision is made by the first token generated at each step: the model either emits the special token \<|thought\_start|\> to enter reasoning mode, writes its thought, and closes it with \<|thought\_end|\> before acting, or emits \<|action\_- start|\> directly to act without reasoning. Lumine 2 additionally uses these reasoning steps to build its episodic history. Whenever the model emits explicit reasoning, the observation, thought, and action of that step are stored together as an episode. The episode stays in context after the surrounding recent history is cleared, so minutes later the model can still remember what it decided and the scene that prompted the decision. Like the panels of a comic, the episodes of a well-maintained episodic history are not contiguous in time, yet they convey enough of the narrative for the intervening events to be inferred. Thinking therefore serves two roles: it guides the current action and marks which moments are worth remembering.

Following Lumine 1, Lumine 2 expresses each action as text. **Action: Keyboard and Mouse Control.** A single action covers the next 200 ms and takes the form

\<|action\_start|\> X Y Z \<|action\_sep|\> K1 \<|action\_sep|\> · · · \<|action\_sep|\> K6 \<|action\_end|\>

where (X, Y ) is the relative mouse displacement in raw integer input units, Z is the scroll-wheel count, and K1, . . . , K6 are the sets of keys held during six consecutive 33 ms chunks, giving 30 Hz keyboard control. A key that appears in consecutive chunks stays pressed rather than being pressed again, and a key that is not listed is released; a chunk may also be empty. The special tokens \<|action\_start|\> and \<|action\_end|\> mark where the action begins and ends, separating it from any preceding reasoning. Lumine 1 separates the fields within an action with semicolons; since the semicolon is a valid key in Lumine 2, we introduce the special token \<|action\_sep|\> as the separator instead. As shown in Table 1, the key vocabulary consists of 85 canonical keyboard and mouse-button names that cover the keys commonly used in PC games, including distinct left and right modifiers. Most key names, together with their preceding space, are encoded as a single token for efficient inference.

**Table1** The complete keyboard and mouse vocabulary of Lumine 2. Digits use word names, and left and right modifiers are distinguished. Because punctuation keys, including the semicolon, are valid inputs, fields within an action are separated by the special token \<|action\_sep|\>.

Category Canonical names

LB RB MB Mouse buttons Zero One Two Three Four Five Six Seven Eight Nine Digits A through Z Letters F1 through F12 Function keys Caps Esc Alt Ctrl Shift RAlt RCtrl RShift Space Tab Backspace Enter Modifiers and control PrintScreen Insert Delete Screen and editing Home End PageUp PageDown Left Up Right Down Navigation ; = , - . / \` \[ \\ \] ' Punctuation

## 4 Data Collection and Annotation

Lumine 2 is trained on human gameplay recordings together with two annotated instruction data and reasoning data. This section describes how each is collected.

### 4.1 Gameplay Data Collection

As shown in Figure 4, our primary gameplay dataset, which we release publicly, comprises 8,788 hours of human play across 134 games in 13 primary genres. Game selection balances quality against breadth. Within as wide a range of genres and gameplay styles as possible, we prioritize high-quality, widely known titles that are representative of their genres. Most games use first- or third-person perspectives (104 of 134) and 3D presentation (113 of 134), the visual and control settings characteristic of AAA titles. The dataset also covers top-down/isometric, side-view, and interface-led games, 2D and mixed visual presentations, and turn-based or decision-paced interaction.

Each game is recorded by collectors experienced with that title. To keep the data from concentrating on tutorials and early missions, for most major titles with a well-defined main storyline, we collect at least five complete playthroughs by different collectors. Collectors are instructed to avoid prolonged inactivity and aimless actions, and every recording undergoes manual quality review. Unless otherwise stated, recordings exclude downloadable content (DLC). The recordings capture extended gameplay rather than fragmented clips: of the 7,689 videos, 99.2% last at least 30 minutes and 72.6% at least one hour. We provide more analysis of the dataset in Appendix A.

Each recording contains 1080p video at 60 Hz with synchronized keyboard and mouse events. To keep mouse input consistent across collectors and machines, all recordings use 100% Windows display scaling and the default pointer sensitivity with enhanced pointer precision disabled. Input logs store both relative mouse displacements and absolute cursor coordinates.

Because of their vast scale and content, two online games are subject to additional scope constraints. As in Lumine 1, Genshin Impact recordings are limited to the Mondstadt region. For World of Warcraft, we use the Mists of Pandaria Classic version, in which players create a new Dwarf Hunter and level it from scratch for ten hours, following the route provided by the RestedXP add-on. We had considerable difficulty recruiting experienced World of Warcraft players, so we had to train novice players to collect data for this title. Although their control appears fluid, a clear gap remains relative to skilled players in ability and item usage, navigation, and combat technique. For the four games used in our long-horizon evaluations, Cyberpunk 2077, Genshin Impact, Marvel’s Spider-Man 2, and World of Warcraft, we additionally collect 2,000 hours of gameplay under guidelines.

### 4.2 Instruction and Reasoning Annotation

Instruction data pairs gameplay segments with natural-language objectives and comprises 263 hours of automatically annotated gameplay across different games. The annotation pipeline first splits gameplay into

## Recording Hours by Game

## (a)

**AC Odyssey**332 h

134 h **RDR2**

**11**

**14** **15**

49 h Devil May Cry 5

## Games for Numbered Tiles in (a)

## (b)

**24–33** **Shooter**

**52–55** **Management**

**1–7** **Action RPG**

50 h Satisfactory **52** 36 h **53** Gas Station Simulator 23 h **54** Retro Rewind - Video Store Simulator 18 h **55** Dyson Sphere Program

23 h 1 Diablo IV 21 h 2 Tale of Immortal 15 h 3 Wo Long: Fallen Dynasty 14 h 4 Lies of P 13 h No Rest for the 5 Wicked 12 h Persona 5 Strikers 6 12 h 7 Diablo II: Resurrected

32 h **24** Escape from Tarkov 32 h **25** Deep Rock Galactic 24 h **26** Payday 2 20 h **27** Atomic Heart 19 h **28** Ready or Not 19 h **29** Metro: Last Light Metro 2033 14 h **30** 14 h Battlefield 4 **31** 13 h **32** Borderlands 4 11 h **33** Left 4 Dead 2

**56–61** **Platformer**

31 h **56** Ori and the Will of the Wisps 27 h **57** Human Fall Flat

**8–15** **Action/adventure**

17 h **58** Hollow Knight: Silksong 15 h **59** Hollow Knight 14 h **60** Little Nightmares II 14 h **61** Ori and the Blind Forest

**34–44** **Survival/crafting**

33 h 8 Dynasty Warriors: Origins 31 h 9 28 h Ghostrunner 2 **10** 21 h **11** Far Cry Primal 20 h **12** Stellar Blade 19 h Sea of Thieves **13** 17 h Warhammer: **14** Vermintide 2 7 h Just Cause 3 **15**

31 h **34** Unturned 30 h **35** The Long Dark 27 h **36** Grounded 26 h **37** Conan Exiles 25 h The Forest **38** 24 h **39** ARK: Survival Evolved 24 h **40** Subnautica 24 h **41** Green Hell 23 h Breathedge **42** 20 h **43** Sons Of The Forest 11 h Don't Starve Together **44**

Watch Dogs 2

**62–67** **Roguelike**

18 h **62** Warm Snow 17 h **63** Dead Cells 13 h **64** Hades II 13 h 20 Minutes Till Dawn 11 h **66** The Binding of Isaac: Rebirth 9 h **67** Vampire Survivors

**16–23** **Role-playing**

40 h **16** Trails in the Sky 1st Chapter 23 h **17** The Scroll of Taiwu : Beyond The Dome 21 h **18** Like a Dragon: Infinite Wealth 17 h **19** Disco Elysium 15 h **20** Divinity: Original Sin 2 13 h **21** Clair Obscur: Expedition 33 10 h **22** Persona 5 Royal 2 h **23** Octopath Traveler

**45–51** **Simulation**

32 h **45** House Flipper 21 h **46** Slime Rancher 2 21 h **47** Ultimate Epic Battle Simulator 20 h **48** Construction Simulator 18 h **49** Volcano Princess 16 h **50** Bus Simulator 21 Next Stop 12 h **51** Drug Dealer Simulator

**68–69** **Puzzle adventure**

24 h **68** FAR: Lone Sails 16 h **69** Escape Simulator

**70–71** **Racing**

19 h **70** Forza Horizon 5 18 h **71** Need for Speed Unbound

69 h **Civ 6**

**35**

**39**

**42** **43** **44**

**53** **54**

**59**

**61**

## (c)   Games and Hours by Genre

**8,788**

games recording hours

**Action RPG  22**16%

**2,397 h**27%

## Action/

**adventure19**14%

**Role-playing  12**9.0% **1,888 h**21%

**Shooter  27**20% **1,196 h**14%

## Survival/

**crafting17**13% **1,149 h**13%

**Simulation  12**9.0% **779 h**8.9%

21.5% **Party** **574 h**6.5%

53.7% **Management** **246 h**2.8%

64.5% **Platformer** **190 h**2.2%

**118 h**1.3% 64.5% **Roguelike**

**80 h**0.9% 10.7% **Strategy** **69 h**0.8% **Puzzle** 32.2% **65 h**0.7% **adventure**

21.5% **36 h**0.4% **Racing**

**Figure4** Composition of the released primary gameplay dataset. (a) Recording hours by game. Tile area is proportional to recording hours, and color indicates primary genre. The nine Call of Duty titles share a single tile; games with fewer hours whose titles do not fit in (a) are shown as numbered tiles and identified in (b). (b) Key to the numbered tiles in (a), grouped by primary genre with each game’s rounded recording hours. (c) Share of games and recording hours in each primary genre, with game counts and rounded hours shown beside the bars. Each game is assigned one primary genre according to its dominant gameplay loop.

event-level trajectories using rule-based activity labels. For each trajectory, a VLM receives sampled frames together with the label and writes an instruction that states the trajectory’s objective. The VLM also discards segments whose label is inconsistent with the frames. Each retained instruction is then paired with the observations and recorded actions of its trajectory.

Reasoning data comprises 288 hours of gameplay with manually annotated thoughts from four games: Cyberpunk 2077, Genshin Impact, Marvel’s Spider-Man 2, and World of Warcraft. Only a small portion comes from World of Warcraft, as annotators proficient in the game are difficult to recruit. Each thought is attached to a specific observation. It links the current visual state to the intended objective and explains the next decision, and the recorded actions that follow serve as its execution. Thoughts are annotated only at selected steps, so the steps between consecutive thoughts remain action-only.

## 5 Training Recipe

Lumine 2 is trained in two stages. Continual pretraining learns a reactive keyboard–mouse policy from gameplay demonstrations and grounds it in language, while reasoning training teaches the model when to reason explicitly and how to use both current thoughts and earlier reasoning episodes to guide its actions. Figure 5 shows the sample format of each stage and the token-level data mixture of continual pretraining.

## (a) Continual Pretraining

## (c) Continual Pretraining Mixture

... System *O*3 *A*3 *O*1 *O*2 *OT*−2 *OT*−1 *OT* *A*1 *A*2 *AT*−2 *AT*−1 *AT* Prompt

*Trajectory Of T* ≤135 *Observations* · *Loss On Every Action*

## (b) Reasoning Training

**399.2B**

Tokens

... ... System *Rtk* *Rt*1 *Otk* *Otk*+1 *Atk* *Atk*+1 *Ot*1 *At*1 *Rt* *Ot*−1 *Ot* *At*−1 *At* Prompt

*Recent History* · ≤120 *Observations (Loss)* *Episodic History* · *k* ≤15 *Episodes (Masked)*

Observation Reasoning / Action, In Loss Reasoning / Action, Masked Context

Gameplay 343.6B 86.1% Game Instruction 11.9B 3.0% Game Reasoning 0.3B 0.1% General Data 43.4B 10.9%

**Figure 5** Training sample formats and data mixture. (a) Continual pretraining samples are trajectories of observation– action pairs, with loss applied only to actions. (b) Reasoning samples begin with the episodic history, which is excluded from the loss, followed by the recent history: observation–action pairs that end with the next thought, where the loss covers both actions and reasoning. (c) Token mixture of continual pretraining during training: gameplay demonstrations, game instruction-following data, a small amount of game reasoning data, and general multimodal

data.

### 5.1 Continual Pretraining Stage

As shown in Figure 5c, continual pretraining consumes 399.2B tokens across four sources **Data Mixture.** with complementary roles: (i) gameplay demonstrations (343.6B tokens, 86.1%), spanning three epochs over 10K hours of gameplay data to supervise low-level control; (ii) game instruction data (11.9B tokens, 3.0%), spanning three epochs over the 263-hour instruction set to condition these control skills on natural-language objectives; (iii) general multimodal data from LLaVA-OneVision \[29\] (43.4B tokens, 10.9%), preserving the backbone’s visual and language capabilities during action-centric training; and (iv) a small portion of game reasoning data (0.3B tokens, 0.1%), comprising roughly 1% of the reasoning dataset.

For each gameplay recording, frames are resized to 720p **Trajectory Construction and Supervision.** and sampled at 5 Hz, and input events within each 200 ms interval are serialized into six 33 ms action chunks, with mouse displacements quantized to integer multiples of 5. We discard 95% of idle steps, defined as steps with no key presses and negligible mouse motion, and partition the remaining stream into trajectories of up to 135 observations, nearly filling the 128K-token context window. Each trajectory opens with a gamespecific system prompt that specifies the game name, its key bindings, and the thinking mode, together with the annotated objective for instruction trajectories. The prompt supports two modes: in *Instant* mode, the model outputs actions directly at every step, whereas in *Adaptive Thinking* mode, it precedes its actions

with explicit reasoning only when the situation calls for it. Continual pretraining uses Instant mode, and reasoning training switches to Adaptive Thinking mode. We provide the template and an example of the system prompt we use in Appendix E for reference. As illustrated in Figure 5a, the model is trained with standard autoregressive next-token prediction on the action tokens at every step, jointly updating the vision encoder, visual aligner, and language model.

### 5.2 Reasoning Training Stage

Reasoning training adapts the continual pretraining checkpoint for five epochs, totaling **Data Mixture.** 32.3B tokens drawn exclusively from the 288 hours of manually annotated reasoning data. In this stage, the vision encoder is frozen while the visual aligner and language model continue to be updated.

To eliminate train–test mismatch, reasoning samples mir- **Inference-Aligned Sequence Construction.** ror the two-timescale context layout used at inference, as shown in Figure 5b. Each sample begins with an episodic history of up to 15 earlier reasoning episodes in chronological order, where each episode retains only the observation that triggered a thought together with that thought and its action; intervening action-only frames are omitted. The episodic history is followed by the recent history, a segment of consecutive steps that ends at the next new thought or after 120 observations. Within this segment, steps with an annotated thought reason before acting, whereas unannotated steps act directly.

Earlier reasoning episodes serve strictly as context: their thoughts and **Loss Masking and Supervision.** actions are masked out, and the training loss applies only to the model’s responses in the recent history. The model therefore learns to integrate immediate visual feedback with earlier decisions whose surrounding frames are no longer in context. Because every step of this segment supervises the first generated token, which chooses between \<|thought\_start|\> and \<|action\_start|\>, the placement of human annotations teaches when to reason, the annotated thoughts teach how to reason, and the subsequent actions teach how to execute the stated decision.

### 5.3 Hyperparameters and Computational Resources

Both stages are trained with the ms-swift framework \[30\], packing sequences to 128K tokens, with BF16 computation and full activation recomputation. Both stages also optimize an auxiliary multi-token prediction (MTP) objective with one prediction layer and a loss weight of 0.1; the resulting MTP head later drafts tokens for speculative decoding. Table 2 lists the hyperparameters and computational resources of each stage.

**Table 2** Hyperparameters and computational resources used by Lumine 2 during the two-stage training process.

Hyperparameters Continual Pretraining Reasoning Training

LLM Learning Rate

![Equation 1](assets/lumine-2-an-open-generalist-agent-for-completing-full-length-aaa-games-e2f51c26/eq-01.png)

ViT Learning Rate Frozen Aligner Learning Rate

LR Scheduler Constant Cosine Minimum LR –

![Equation 2](assets/lumine-2-an-open-generalist-agent-for-completing-full-length-aaa-games-e2f51c26/eq-02.png)

Gradient Norm Clip 1.0 1.0 Optimizer Weight Decay 0.01 0.01 Warm-up Steps Batch Packing Length 131,072 131,072 Global Batch Size Micro Batch Size Gradient Accumulation Steps Tensor Parallel Size Training Epochs GPU Num (H100) Training Time (hours)

![Equation 3](assets/lumine-2-an-open-generalist-agent-for-completing-full-length-aaa-games-e2f51c26/eq-03.png)

## Context

*E*0 *E*1 *O*53 *A*53 *t* = 53 S

System Prompt

Upper: Episodic History

*E*0 *E*1 *O*53 *O*54 *A*53 *A*54 *t* = 54 S

O R A

O R A

O R A

O R A

*Ei*−5

*Ei*−3

*Ei*−4

*Ei*−6

... *E*0 *R*71 *E*1 *O*53 *A*53 *A*70 *O*71 *A*71 *t* = 71 S

*Slid Out*

O R A

O R A

O R A

*Ei*−2

*Ei*−1

*Ei* (New)

*E*0 *E*1 *O*72 *A*72 *E*2 *t* = 72 S

Lower: Recent History

O A

*E*0 *E*1 *E*2 *O*73 *A*73 *O*72 *A*72 *t* = 73 S

O A O A

O A

O A

O A O A O A

O A

... *E*0 *R*158 *E*1 *E*2 *O*158 *A*157 *A*158 *O*72 *A*72 *t* = 158 S

O A O A O A O A

O A O A O A O A O A

O A O A

*O*159 *A*159 *E*1 *E*2 *E*3 *t* = 159 S

O A O A O A O A O A

O R A

O A

New Thought

*Sawtooth Reset*

Reasoning Observation Action O R A

## (a) SASH Context Window

*E*2

*E*3

System Prompt Reasoning Episode (O, R, A) *Ej* S

Reasoning *Rt* *Ot* *At* Observation Action

## (b) History Updates across Turns

**Figure 6** SASH context management in Lumine 2. (a) SASH pictures the context as a double-hung window. Below the protected system prompt, the upper sash holds the sparse episodic history of reasoning episodes, each keeping the observation, reasoning, and action of one reasoning turn. The lower sash holds the recent history of observation–action turns, which grows by one turn per step and traces a sawtooth: a *sawtooth reset* discards all of it at once whenever the model produces a new thought or the segment reaches context threshold. On a new thought, that turn is first promoted into the upper sash as the newest episode, and once the upper sash is full, the oldest episode slides out. (b) Step-by-step evolution of the context, with the upper sash limited to three episodes for illustration. From t = 53, the model acts directly, appending observation–action turns to the recent history. At t = 71, it generates a thought, forming a new reasoning episode E2; at t = 72, E2 is promoted into the episodic history and a sawtooth reset discards turns 53–70. The next thought, at t = 158, forms E3; at t = 159, E3 is promoted, a sawtooth reset discards turns 72–157, and E0 slides out of the full episodic history.

## 6 Inference

Operating in fast-paced, continuous 3D worlds, Lumine 2 must perceive native 720p streaming video at 5 Hz and emit 30 Hz actions in real time. Because the dynamic world never waits, the agent can neither pause it while deciding what to do next nor frequently stand idle while compacting its history into lengthy summaries. Inside a fixed 128K-token context window, the agent must retain both episodic history for multi-minute plans and recent history for immediate control, while completing routine perception–action turns within 200 ms. This streaming setting places tight, coupled demands on context management and inference speed, requiring us to co-design *what stays in memory* with *how each turn is executed*. We pair SASH, a two-timescale context manager tailored to Lumine 2’s hybrid backbone, with a custom single-session real-time serving engine.

### 6.1 Context Management with SASH

As shown in Figure 6, Lumine 2 manages its context with SASH (Sliding-And-Sawtooth Hybrid inference), named after the two sashes of a double-hung window. The 128K-token budget forms the fixed window frame. Beneath a protected system-prompt prefix, two sashes share the remaining space to hold episodic history and recent history, respectively. The two sashes follow distinct update policies, with an *upper sash* of reasoning episodes that slides and a *lower sash* of dense execution turns that follows a sawtooth.

The lower sash holds the recent history, namely the current execution **Lower Sash: Sawtooth Execution.** segment, which is a contiguous run of image–action turns appended at 5 Hz. Its length grows with every

observation and drops to zero at the next segment boundary, tracing a sawtooth over time. A boundary occurs either when the model generates a new reasoning passage or when the segment reaches a certain turn or length limit without one (120 turns in our experimental setup). Whenever this sawtooth reset triggers, all accumulated recent history is discarded at once, and the lower sash begins accumulating from scratch.

Each new reasoning passage triggers a sawtooth reset of the lower sash. **Meeting Rail:** **Promotion.** Before the reset, the entire reasoning turn, comprising its observation, thought, and action, is promoted from the recent history into the episodic history of the upper sash. The lower sash therefore passes up the decision point itself, with the visual evidence behind it, rather than a summary of the discarded execution frames.

The upper sash maintains the episodic history promoted from the **Upper Sash: Sliding Reasoning.** lower sash, appending each new episode in chronological order up to a certain capacity (15 episodes in our experimental setup). Because these episodes preserve the agent’s evolving task state and intent, they anchor long-horizon coherence and cannot be cleared all at once like the lower sash. Instead, once the upper sash is full, each promotion triggers a sliding update that evicts the oldest episode to admit the newest one. Since episodes arrive only at reasoning events, this compact window spans minutes of gameplay within a small share of the context budget, keeping earlier plans and visual evidence available long after the surrounding execution frames are discarded.

The lower sash is naturally cache-friendly. Each new turn is appended **Cache Reuse in the Lower Sash.** to the end of the context, so all previously cached key–value (KV) entries are reused unchanged and only the incoming observation is prefilled; a sawtooth reset simply discards the trailing execution turns. The only subtlety comes from the hybrid backbone. Qwen3.5-9B interleaves 8 full-attention layers with 24 GDN recurrent layers, and while full-attention KV entries can be dropped cleanly, recurrent layers fold every incoming frame into fixed-size state matrices, so routine frames cannot be sliced out afterward. SASH therefore lets the meeting rail double as a cache *checkpoint*. Right after an episode enters the upper sash, the engine snapshots the recurrent states alongside the attention cache pointers. A sawtooth reset restores this checkpoint, rewinding the model to its clean post-reasoning state in a single device-to-device copy with zero recomputation. At a reasoning boundary, SASH rewinds to the checkpoint, prefills only the newly promoted episode (reusing its cached visual embeddings rather than re-running the vision encoder), and saves an updated checkpoint before the next observation opens a fresh lower sash. Lower-sash updates are thus both natural and efficient.

The sliding update of the upper sash poses a greater challenge for **Cache Reuse in the Upper Sash.** cache reuse. Evicting the oldest episode removes tokens from the front of the cached history, breaking the positional integrity of every surviving entry after it, so the existing cache can no longer be reused as is. Re-prefilling the entire upper sash would re-encode the images of all retained episodes at every slide, far too costly within a 200 ms control budget. To maximize cache reuse, SASH instead edits the cache in place. For the 8 full-attention layers, the engine compacts the surviving KV entries and shifts their multimodal rotary positions (M-RoPE) back by the removed span so the remaining context stays contiguous, taking only about 5 ms. The trace of the evicted episode cannot be explicitly removed from the GDN states; nevertheless, offline replay audits confirm that SASH discards over 84% of transitional action history while keeping output action distributions virtually indistinguishable from full-history retention. To keep boundary maintenance off the control critical path, the server returns each predicted action to the game client immediately and executes checkpoint restoration, episode promotion, and upper-sash compaction asynchronously during the client’s 200 ms action-execution window. We provide more analysis in Appendix B.1.

### 6.2 Real-Time Serving Engine

In closed-loop real-time play, the environment does not pause for the agent, so delayed actions land on outdated states and degrade time-sensitive control. Each routine turn must therefore finish within 200 ms. Inference for each turn proceeds in two phases. *Prefill* encodes the incoming 720p frame (880 visual tokens) and appends it to the cached history in a single parallel pass. *Decode* then generates the response one token at a time (16.3 ± 4.6 tokens on average for an action, preceded by another 45.5 ± 16.3 tokens of reasoning

ViT Encode LLM Prefill Decode (20 tokens) Host / Runtime

**200 ms (5 Hz)**

**R0** BF16 Eager Baseline

RTX 5090 D v2

H100 NVL

**R1** + Speculative Decoding + CUDA Graphs

RTX 5090 D v2

4 **248 ms  (2.23×)**

H100 NVL

**R2** + FP8 Weights + 4K Draft Vocab

3 **232 ms  (3.21×)**

RTX 5090 D v2

4 **144 ms  (3.84×)**

H100 NVL

**R3** + FP8 KV Cache + Fused Kernels

3 **156 ms  (4.79×)**

RTX 5090 D v2

4 **100 ms  (5.55×)** **11 46**

H100 NVL

## Scale-out

**10 31 28** 4 **73 ms  (7.59×)**

2×H100 NVL

+ 2-GPU Tensor Parallelism (TP=2)

3 **745 ms  (1×)**

**22.4**

4 **552 ms  (1×)**

**23.7**

3 **402 ms  (1.85×)**

**22.3**

**24.6**

**16.1**

**16.1**

**14.1**

**14.2**

**9.0** **per GPU**

Turn latency (ms)

Peak GPU memory (GB)

**Figure 7** Matched 20-token action-turn latency breakdown (left) and peak GPU memory (right) at 123K context (1280 × 720 input) on **RTX 5090 D v2** and **H100 NVL**. Latency is split into **ViT encode**, **LLM prefill**, **decode**, and **host/runtime** (CPU frame decoding/preprocessing, tokenization, detokenization, and per-turn orchestration); speedups are relative to **R0** on the same hardware. Both GPUs apply the same optimization stages **R1–R3**, reaching 156 ms (4.79×, 14.1 GB) on RTX 5090 and 100 ms (5.55×, 14.2 GB) on one H100. Scaling out to two H100s with TP=2 further reduces latency to 73 ms (7.59×; 1.37× over single-GPU **R3**) at 9.0 GB per GPU. All memory bars report uniform PyTorch peak allocated memory at 123K inference (excluding 36 MB of raw NVLink IPC buffers on TP=2); remote deployment adds 7 ms of network overhead.

when the model reasons). Although actions are short, every decoded token requires reading the full model weights from GPU memory, so decode accounts for 74–83% of the turn in an unoptimized BF16 baseline.

Standard serving frameworks \[31, 32\] are built to maximize throughput across many concurrent users rather than the latency of a single stream, and they cannot rewind recurrent states or shift cached rotary positions mid-session, both of which SASH requires. We therefore build a single-session engine that keeps one game’s history resident on the GPU and uploads and preprocesses the next frame while the current 200 ms action chunk is still executing. The same engine runs on two deployment targets: a local consumer GPU that also renders the game simultaneously (RTX 5090 D v2, 24 GB) and a remote server (H100 NVL GPUs) that communicates with a local game client over the network.

Figure 7 reports matched 20-token action-turn latency and peak GPU memory at near-full context (123K tokens, 135 frames) on both deployment targets, for a BF16 baseline (**R0**) and three successive optimization stages (**R1**–**R3**), with latency decomposed into ViT encode, LLM prefill, decode, and host/runtime overhead (CPU-side frame decoding and preprocessing, tokenization, detokenization, and per-turn serving orchestration, excluding remote network transport). The stages first reduce the number and launch cost of decoding passes and then cut memory traffic across weights, prefill, and long-context attention; dedicated servers can additionally scale out to a second GPU:

- **R0**→**R1: Speculative Decoding and CUDA Graphs.** Instead of running one model pass per token, the MTP head drafts three candidate tokens and the main model verifies all four positions in a single pass, keeping the longest matching prefix (∼3 accepted tokens per step, reducing a 20-token action from 20 serial passes to ∼6.3–6.8 passes). Because four-position speculation triples per-step kernel fan-out across draft, verification, and rollback ops, pairing it with full-step CUDA graphs is essential to eliminate CPU launch bubbles (745 →402 ms on RTX 5090 and 552 →248 ms on H100). We draft a single chain rather than a tree of alternatives, since every branch would require its own copy of the 24 GDN recurrent states, erasing the speedup.

Action turns (20 tokens) Reasoning turns (65 tokens)

**RTX 5090 D v2**

**200 ms (5 Hz)**

1K 32K 64K 96K 123K

1K 32K 64K 96K 123K

Cached context (tokens)

**H100 NVL**

**2×H100 NVL (TP=2)**

1K 32K 64K 96K 123K

**Figure 8** Controlled turn latency from 1K to 123K cached tokens (1280 × 720 input, n=30 snapshot-rewind turns per point) on **RTX 5090 D v2** (standalone), one **H100 NVL** (TP=1, used across Section 8), and two **H100 NVL** GPUs (TP=2). Lines show the mean; bands show mean–p95 for action turns (20 tokens) and p25–p75 for reasoning turns (65 tokens). Action turns stay within the 200 ms (5 Hz) budget (shaded) on every tier across the full context range, reaching 156, 100, and 73 ms at 123K. Reasoning turns stay within budget only on two H100s.

- **R1**→**R2: FP8 Weights and a Smaller Draft Vocabulary.** Because decoding is limited by weight-read bandwidth, quantizing linear-layer weights from BF16 to FP8 roughly halves weight traffic, trims both ViT and LLM prefill, and cuts peak allocated memory to 16.1 GB on both GPUs (22.3 →16.1 GB on RTX 5090 and 24.6 →16.1 GB on H100). Once the backbone moves to FP8, however, projecting every draft token onto the full ∼248K vocabulary bottlenecks decode bandwidth. Yet action outputs draw on only a small set of valid tokens, mostly key names and numbers. The draft head therefore drafts reasoning over a broad 64K-token shortlist and switches to a compact 4K-token shortlist once the action begins, eliminating that bottleneck without lowering acceptance and shaving an additional 19 ms on RTX 5090 and 9 ms on H100 beyond FP8 weights alone. Together, FP8 weights and the draft shortlist cut turn latency from 402 →232 ms on RTX 5090 and 248 →144 ms on H100. At this point, long-context attention and vision encoding become the main remaining costs.

- **R2**→**R3: FP8 KV Cache, Fused Kernels, and Ahead-of-Time Compilation.** Storing the 8-layer attention KV cache in FP8 halves KV memory reads and storage over 123K tokens (saving another ∼2 GB), while architecture-tuned kernels co-evolve with FP8 quantization scales to fuse epilogues, Split-KV attention, and sparse grammar-constrained action projection without extra memory round-trips; every kernel shape is compiled at startup so no turn stalls during play. Together, these cut ViT and LLM prefill to 22+ 70 ms on RTX 5090 (11+46 ms on H100) and lower total latency to 156 ms on RTX 5090 (14.1 GB peak allocated memory) and 100 ms on one H100 (14.2 GB).

- **Scale-Out: Two-GPU Tensor Parallelism (TP** = **2).** For dedicated multi-GPU deployment, we shard each layer of the fully optimized **R3** stack across two H100s over a custom low-latency NVLink path, trimming LLM prefill to 31 ms and 20-token decode to 28 ms for an end-to-end latency of 73 ms (10 ms ViT, 4 ms host), a further 1.37× over single-GPU **R3**, while lowering peak allocated memory to 9.0 GB per GPU.

Overall, matched 20-token action turns at 123K context run 4.79× faster on RTX 5090 and 5.55× faster on one H100 than their respective BF16 baselines, and scaling out to two H100s raises the H100 speedup to 7.59×. On RTX 5090, the optimized kernel stack reaches 72% speed-of-light efficiency, running within 1.4× of the theoretical lower bound set by GPU memory bandwidth and compute. We provide more per-operator details and the speed-of-light analysis in Appendix B.2.

Figure 8 shows how controlled 20-token action and 65-token reasoning turns scale **Latency in Live Play.** from 1K to 123K cached tokens on each deployment tier: standalone RTX 5090, single-GPU H100 (TP=1), and two-GPU H100 (TP=2). Locally, standalone RTX 5090 scales from 120 to 156 ms across 1K–123K, while co-rendering Genshin Impact at 30 fps on the same GPU slows action turns by roughly 15%. Under

this co-running load, a plain 135-frame sliding window stays pinned near 124K tokens throughout continuous play and regularly exceeds the deadline (185 ms mean, 229 ms p99). SASH lowers latency here, not just memory: its periodic lower-sash resets hold the average context near 41.4K tokens, so most turns run on a much shorter history. As a result, live SASH co-running achieves 136 ms mean and 187 ms p99, meeting the 200 ms deadline on 99.6% of action turns. More analysis can be found in Appendix B.3.

Remotely, dedicated H100 servers avoid sharing the GPU with game rendering at the cost of 7 ms mean network overhead. Single-GPU H100 (TP=1), the tier used for long-horizon gameplay evaluation, comfortably clears the 200 ms action budget across the entire 128K window (77 →100 ms at 20 tokens; 100 ms p95 and 116 ms p99 across N=11,786 live Cyberpunk 2077 replay turns). Adding a second H100 (TP=2) keeps action latency nearly flat (69 →73 ms at 20 tokens; 77 ms overall p95 and 89 ms steady-state p99 across N=3,167 live replay turns, 100% ≤200 ms). This flatness comes from the hybrid backbone: the 24 GDN layers keep fixed-size O(1) recurrent states whose cost does not grow with history, and the MTP draft head attends only to a bounded local window, so only the 8 full-attention layers grow with context.

Reasoning turns generate much longer responses and are correspondingly slower. Across 1K–123K, mean reasoning-turn latency for generating 65 tokens, spans ∼172–184 ms on two H100s, ∼201–255 ms on one H100, and ∼327–447 ms standalone (∼350–475 ms when co-running 30 fps Genshin Impact) on RTX 5090. The sub-200 ms results above therefore describe routine action turns, not every decision. Reasoning still runs inline without pausing the game, but it can delay the next action while the game keeps running. In practice, reasoning is sparse: across 18,834 reasoning turns, consecutive reasoning turns are 11.84 ± 9.84 s apart on average. A reasoning turn that slightly overruns the 200 ms budget is thus an isolated hitch between long stretches of on-time action turns, and it does not noticeably degrade perceived smoothness or impede control.

## 7 Quantitative Evaluation of Core Gameplay Capabilities

We evaluate Lumine 2 after each of its two training stages on a set of predefined, controlled tasks. We first study the base model, examining how basic capabilities emerge and scale over continual pretraining and whether training on many games outperforms training on a single game. We then compare the reasoning model with the base model on the same tasks to measure the benefits of reasoning.

We select five capabilities with distinct control demands and evaluate each in a single commercial **Tasks.** game under a fixed configuration. For each capability, we choose a reproducible scenario with a clearly specified goal. To guard against overfitting, all tasks are built on games that are sparsely represented in our training data, each accounting for less than 3% of total gameplay hours and none covered by our reasoning data. The results therefore reflect general capabilities rather than memorized gameplay. Each task is evaluated over five independent runs. Figure 9 shows the starting state of each task.

- **Melee** (Black Myth: Wukong): The agent fights each of five bosses (Baw-Li-Guhh-Lang, Lingxuzi, Guangzhi, Guangmou, and Wandering Wight) in Challenge Mode at normal difficulty (Young Sage), equipped with end-game gear. We report the success rate over all fights.

- **Shooting** (Counter-Strike 2): In a fixed-position setup on the Aim Botz training map, where the agent cannot move from its firing booth to approach the targets, it uses an AK-47 to shoot distant bots that do not return fire. We test a single-target setting with 1 bot and a multi-target setting with 12 bots, and each run ends after 600 s or 100 kills, whichever comes first. We report kills per minute.

- **GUI Operation** (The Witcher 3): Starting from a fixed menu state, the agent performs five single-step menu operations, such as opening the settings or expanding the list of completed quests, with a 5 s budget for each. We report the success rate over all operations.

- **Navigation** (The Witcher 3): The agent follows the minimap from Temple Isle to the Novigrad harbor, 371 world units away, and has 300 s to reach it. We report the progress ratio 1−dmin/d0, where d0 is the initial horizontal distance to the goal and dmin is the closest horizontal distance the agent reaches.

- **Driving** (Forza Horizon 5): The agent is instructed to “Drive along the track and complete one lap” and has 240 s to do so. We report route coverage.

## (a) Melee in Black Myth: Wukong

Baw-Li-Guhh-Lang

Lingxuzi

Guangzhi

Guangmou

Wandering Wight

**(b) Shooting in Counter-Strike 2** **(c) Navigation in The Witcher 3** **(d) Driving in Forza Horizon 5**

Single Target (1 Bot)

Multiple Targets (12 Bots)

**(e) GUI Operation in The Witcher 3**

Continue Game

Open Settings

Hover over Silver Sword

Route to Novigrad Harbor

One Lap of the Track

Select a Side Quest

Expand Completed Quests

**Figure 9** Starting states of the five controlled evaluation tasks. (a) Five early-game bosses in Black Myth: Wukong. (b) Single- and multi-target Aim Botz settings in Counter-Strike 2. (c) Minimap navigation from Temple Isle to Novigrad harbor in The Witcher 3. (d) Single-lap driving in Forza Horizon 5. (e) Five menu operations in The Witcher 3. Yellow boxes in (e) are overlaid for visualization to mark the target scoring regions and are not shown to the agent; in-game interfaces are in Chinese.

All experiments run on a single NVIDIA RTX 5090 D v2. Actions are sampled with temperature 1 **Setup.** and top-p 1. The base model runs in instant mode, specified in the system prompt, and keeps no episodic history. Its context holds at most the 135 most recent observation–action pairs, matching the trajectory length used in continual pretraining, and once this limit is exceeded, the oldest steps slide out of the context.

### 7.1 Capability Scaling during Continual Pretraining Stage

We evaluate checkpoints at 100, 200, 500, 1k, 2k, 4k (1 epoch), 8k (2 epochs), and 12k (3 epochs) training steps on all five tasks. As shown in Figure 10b, the continual pretraining stage substantially and steadily improves all five capabilities relative to early checkpoints, and continuing training for multiple epochs yields clear further gains, though their learning trajectories differ. GUI operation emerges within the first few hundred steps and melee wins most fights against the easiest boss by 200 steps, while the other capabilities make most of their first-epoch gains at 2k–4k steps. Additional epochs improve shooting, GUI operation, and navigation beyond their first-epoch performance, whereas driving largely saturates after one epoch and melee peaks at 8k before declining at 12k. The behavioral analyses below examine these distinct trajectories using the process measures in Figure 10c, with further details provided in Appendix C.

At 100 steps the model barely defends, with a median of 1.2 **Melee: Defense First, Then Pressure.** dodges per minute and no heals per fight, and it wins only 1 of 25 fights. Defensive behavior is the first to emerge. By 200 steps the model heals a median of 7 times per fight, and dodging rises steadily through the first epoch, from 6 presses per minute at 200 steps to 25 at 4k, after which it levels off at 26–27. Wins, however, follow attack pressure. Attacks peak at 2k (47 presses per minute, 60% wins) and 8k (77, 88% wins) and drop at 4k (23, 48%) and 12k (36, 68%). Checkpoint 8k is the only one that beats every boss at least three times, including 3 of 5 fights against the hardest boss, Wandering Wight, whereas 12k wins only 1 of 5 against it. Checkpoint 12k still dodges and heals about as often as 8k (26 vs. 27 dodges per minute and 6 vs. 5 heals per fight), so the declines at 4k and 12k come with less pressure on the boss, not with less dodging

## Continual Pretraining Loss

Epoch 1 Epoch 2 Epoch 3

0.1 0.2 0.5 1 Training steps (K)

## GUI Operation

0.5

0.4

0.1 0.2 0.5 1 Training steps (K)

Training steps (K)

## Melee

## Shooting (Single-Target)

## Shooting (Multi-Target)

0.1 0.2 0.5 1 Training steps (K)

0.1 0.2 0.5 1 Training steps (K)

## Navigation

## Driving

0.1 0.2 0.5 1 Training steps (K)

0.1 0.2 0.5 1 Training steps (K)

**(a) Training Dynamics of Base Models.** **(b) Capability Emergence of Base Model.**

## Melee

## Shooting (Multi-Target)

Cursor reached target Success after reaching

Heals per fight Attack Dodge

Shots per minute Damaging shots

100 80

800

40

8

80

0.1 0.2 0.5 1 8 12 Training steps (K)

0.1 0.2 0.5 1 8 12 Training steps (K)

0.1 0.2 0.5 1 8 12 Training steps (K)

**(c) Behavior Change Behind Capability Emergence.**

## GUI

## Navigation

## Driving

Fatal fall rate Speed

Forward along lap Wrong way Wandering Mean speed

100 80

6

1200

0.1 0.2 0.5 1 8 12 Training steps (K)

0.1 0.2 0.5 1 8 12 Training steps (K)

**Figure 10** Scaling analysis of the Lumine 2 base model during continual pretraining. (a) Training loss over three epochs. (b) Primary metric of each of the five capabilities across checkpoints; error bars show one standard deviation. (c) Behavior changes behind the trends in (b). The gray region covers epochs 2 and 3.

or healing.

Up to 1k the model kills few bots in either setting, at most **Shooting: From Spraying to Aimed Fire.** 0.5 kills per minute with a single target and 2.1 with multiple targets. Kill rates jump at 2k and 4k, level off at 8k, and roughly double again at 12k, from 3.4 to 6.8 kills per minute with a single target and from 9.6 to 21.3 with multiple targets; all five multi-target runs at 12k reach the 100-kill cap, in a median of 265 s of the 600 s limit. This improvement stems from better aim rather than heavier fire. At 100 steps the model sprays almost blindly: in the multi-target setting it fires about 580 times per minute, but only 0.3% of its shots deal damage. Firing is erratic up to 1k and peaks again at 2k (628 shots per minute, 5.0% damaging). From 4k the model fires less and hits more often, and at 12k it fires 255 times per minute while 31.4% of its shots deal damage. The plateau at 8k coincides with a return to heavier firing (406 shots per minute, 9.5% damaging). The single-target setting follows the same pattern.

Even at 100 steps the model succeeds in 3 of 25 episodes **GUI: Later Epochs Refine the Final Click.** (12%), and from 200 to 4k steps it succeeds in 32–52% of them. Success then rises in the later epochs, to 56% at 8k and 72% at 12k. The two phases improve different parts of the operation: the first epoch mainly teaches the model to bring the cursor onto the target, and later epochs teach it to finish the operation once there. The cursor enters the target box in 20% of episodes at 100 steps but in 44–84% from 200 to 4k, while only about half of these episodes end in success. Later epochs leave reach in the same range (52% at 8k and 76% at 12k) but raise success after reaching to 77% and 84%. Only at 12k does the model reliably succeed on one of the hardest targets, hovering over the silver sword to inspect it, which it does in all five episodes.

At 100 steps the agent barely moves (1.9 world **Navigation: Later Epochs Trade Speed for Safety.** units per second), and all five episodes time out. Its progress ratio rises from 9% at 100 steps to 40% at 4k, 59% at 8k, and 67% at 12k. Behind this trend lies a trade-off between speed and safety. Through the first

**Table 3** Comparison with single-game specialists and the reasoning model. The specialist columns report the Black Myth: Wukong specialist for melee and the Forza Horizon 5 specialist for driving. The generalist columns report the 1-epoch (4k) and 3-epoch (12k) continual pretraining checkpoints, and the reasoning model is trained from the 3-epoch generalist without any reasoning data covering these evaluated games. Time below 25% health is the median over bosses of the per-boss median fraction of each fight. Kills per minute pool all kills over all active minutes of the five runs. For GUI, success after reaching target is the success rate among episodes in which the cursor enters the target box, and first click on target is the share of episodes with a click whose first click lands inside the target box. Furthest from start is the per-episode maximum distance from the start, averaged over episodes. Arrows indicate whether higher (↑) or lower (↓) values are better; in each row, the best result is bolded with darker shading and the second-best result is highlighted with lighter shading.

Specialist Generalist Reasoning

Task Metric 1 epoch 3 epochs 1 epoch 3 epochs 5 epochs

Win rate (↑) **84%** 28% 28% 48% 68% Win rate vs. Wandering Wight (↑) **Melee** **60%** 0% 0% 0% 20% Time below 25% health (↓) **5.1%** 28.0% 16.2% 16.9% 11.2%

Single-target kills/min (↑) **6.79** – – 3.42 2.46 **Shooting** Multi-target kills/min (↑) **21.25** – – 9.58 11.23

Success rate (↑) **76%** – – 32% 72% Success after reaching target (↑) **GUI** **90%** – – 33% 84% First click on target (↑) **100%** 50% – – 23%

Progress ratio (↑) **82.6%** – – 40.4% 67.4% Arrival rate (↑) **80%** – – 0% 20% Speed (units/s, ↑) **5.79** 4.46 3.51 – – Fatal fall rate (↓) **0%** – – 60% 20%

## Navigation

Route coverage (↑) **29.8%** 0.0% 2.4% 21.2% 23.3% Mean speed (km/h, ↑) **23.4** 0.0 1.7 17.8 15.3 Stationary share (↓) **24%** 100% 93% 36% 30% Furthest from start (m, ↑)

## Driving

epoch the agent learns to leave the start and moves faster, reaching 4.5 units per second at 4k, but it often falls while descending from the elevated starting area: from 200 to 4k, 64% of episodes end in a fatal fall, most within the first minute. Because a fall ends the episode, these falls cap progress. Checkpoint 8k moves fastest (5.3 units per second) but still falls in 60% of its episodes, each time after covering only 28–49% of the way. Checkpoint 12k moves more slowly (3.5 units per second) but never falls, so its episodes keep advancing until the time limit, ending at 24–84% progress or at the goal, which gives it the highest mean progress.

Through 2k steps, coverage stays below 9%, and several episodes **Driving: Saturation after One Epoch.** stall at a bend about 280 m from the start. Coverage jumps to 21% at 4k, when four of the five episodes pass this bend, and then stays at 18–23%; no checkpoint completes a lap. Most of the first-epoch gain comes simply from keeping the car moving: mean speed rises from 2.8 km/h at 100 steps to 17.8 km/h at 4k, and forward progress grows from 120 m to 840 m per episode. Beyond 4k, speed does not increase further (12.9–15.3 km/h) and overall coverage stays in a narrow range, though directional stability improves. At 4k, control is still unstable: when reversing to recover at the 280 m bend, its fastest episode (22 km/h) turns around and drives about 1 km the wrong way, stalling its progress. By contrast, checkpoint 12k drives slightly more slowly (15.3 km/h) but advances steadily in the right direction across all episodes, yielding higher mean forward progress (930 m vs. 840 m) and slightly higher coverage (23% vs. 21%).

### 7.2 Benefits of Multi-Game Training

To test whether multi-game training helps or dilutes in-domain performance, we deliberately select two tasks that either feature distinctive gameplay scenarios or have relatively little similar-genre data in our training mixture: boss-focused melee combat in Black Myth: Wukong and driving in Forza Horizon 5. For each, we train a single-game specialist from Qwen3.5-9B for three epochs on only that game’s recordings in our dataset.

As shown in Table 3, we evaluate them in the melee and driving setups, respectively, after both their first and third epochs. The generalist checkpoints see the same recordings as part of the full mixture.

The Black Myth: Wukong specialist struggles to win boss fights reliably, even with about 118 hours of targetgame data. It wins only 7 of 25 fights after both one and three epochs, compared with 12/25 for the generalist at 4k and 17/25 at 12k, with most wins coming against the easiest boss, Baw-Li-Guhh-Lang. Even after three epochs, it lacks the balance of attack and defense behind the generalist’s wins: it attacks aggressively while dodging and healing far less effectively, leaving it at low health for longer and ending fights early.

The Forza Horizon 5 specialist, trained on even less target-game data (about 19 hours), fails to learn to drive. After one epoch, it fails to reach the first valid route checkpoint (30 m), resulting in 0% route coverage. After three epochs, its route coverage is 2.4%, below even the 100-step generalist (3.3%) and far below the generalist at 4k (21.2%) and 12k (23.3%). Because it lacks the ability to reverse, it keeps trying to drive straight forward even after hitting obstacles, leaving the car stationary 93% of the time and reaching on average only 105 m and at most 174 m from the start.

Given identical target-game data, only the generalist learns to win boss fights or to drive reliably, indicating that basic control behaviors, such as healing or dodging under pressure, holding the throttle, and steering toward a visible path, transfer from the broader gameplay mixture rather than being learned from target-game data alone.

### 7.3 Effects of Reasoning Training

We next examine whether reasoning training can build on the control skills acquired during continual pre-training to improve sustained, goal-directed task execution. We compare the final pretraining checkpoint (12k) with the reasoning model obtained by further training this checkpoint, over all tasks. The reasoning model uses its own prompt and context configuration, with a reasoning step forced after 120 steps without one. As summarized in Table 3, the clearest gains are observed in navigation, driving, and melee, while GUI performance remains close to that of the base model with higher clicking precision, and shooting scores drop under a fixed-position protocol.

Across most evaluated capabilities, reasoning training **Gains in Navigation, Driving, GUI, and Melee.** improves both effectiveness and execution quality over checkpoint 12k. Improvements on navigation, driving, and GUI interaction are largely expected, as similar traversal, vehicle control, and menu operations appear frequently in our reasoning training data. In navigation, the reasoning model reaches the goal far more reliably and quickly, moving faster with fewer pauses rather than adopting the slow, cautious pace of checkpoint 12k, and when it accidentally enters a building or room, it quickly exits and resumes heading toward the goal. In driving, it likewise achieves higher route coverage and speed, consistently advancing farther along the track and passing the bottleneck where checkpoint 12k stalls. In GUI operation, overall success remains close to checkpoint 12k because these brief single-step episodes rarely trigger explicit reasoning, though clicking precision improves noticeably, with first clicks landing directly on target far more reliably. More surprisingly, boss-focused melee combat in Black Myth: Wukong, whose combat logic differs substantially from the games in our reasoning data, also shows a notable gain. The reasoning model achieves a higher win rate, especially against tougher bosses such as Lingxuzi and Wandering Wight, shifting to a more spell-driven style with more efficient damage output, spending less time at low health, and finishing fights faster.

In contrast, the reasoning model records lower kill rates than checkpoint **Lower Kill Rates in Shooting.** 12k in both the single-target and multi-target shooting settings. Although the evaluation fixes the player’s position and permits only aiming and firing, the model repeatedly generates reasoning calling for it to walk forward and shoot the bots from closer range. Following these thoughts, it spends much of each run on futile movement attempts, and when it finds itself unable to move, it even suspects a game bug, complains that the task is impossible to complete, and tries pressing Esc to exit the game rather than continuing to shoot. This failure highlights a limitation of the reasoning mode. When the model encounters a setting whose rules differ sharply from those covered in its reasoning training data, it struggles to analyze the situation accurately, and these flawed thoughts in turn prevent it from producing the right actions.

## World of Warcraft

**Cyberpunk 2077**

## Genshin Impact

**Marvel's Spider-Man 2**

Action RPG First-Person Shooter 2020

Action/Adventure Third Person 2023

Action RPG Third Person Open World 2020

Role-playing Third Person MMORPG 2025

## Hogwarts Legacy

**Persona 5 Royal**

## Black Myth: Wukong

## Final Fantasy VII Remake

Action RPG Third Person 2021

Action RPG Third Person Open World 2023

Role-playing Third Person Turn-Based 2019

Action RPG Third Person Boss Fights 2024

**Forza Horizon 5**

## Vampire Survivors

## No Man's Sky

**Death Stranding 2**

Roguelike Top-Down Pixel Art 2022

Survival/Crafting First Person Open World 2016

Action/Adventure Third Person 2025

Racing Third Person Photorealistic 2021

## God of War

**The Witcher 3**

## Assassin's Creed Odyssey

Action/Adventure Third Person 2018

Action/Adventure Third Person 2018

Role-playing Third Person Story Rich

## Monster

## Diablo IV

## Terraria

## Hunter: World

Action RPG Third Person Exploration 2018

Action RPG Isometric Exploration 2023

Survival/Crafting Side View Pixel Art

## Volcano Princess

**Watch Dogs 2**

## Fall Guys

Party Third Person Obstacle Course 2020

Action/Adventure Third-Person Shooter 2016

Simulation Fixed View Strategy

**Figure 11** In-domain evaluation games. The first four panels are the focal games, which each contribute more than 500 hours of demonstrations and tens of hours of reasoning annotations; the remaining games appear only in continual pretraining, with tens to a few hundred hours of demonstrations without reasoning annotations.

Overall, reasoning training yields its clearest benefits on tasks requiring sustained goal-directed progress and multi-step decision-making, while leaving brief reactive operations largely unchanged and showing that flawed reasoning in unfamiliar rule regimes can actively hinder action execution. These results confirm that reasoning transfers well beyond the reasoning-supervised games on sustained tasks, while underscoring the need for broader reasoning coverage and stronger adaptation to unfamiliar rules.

## 8 Qualitative Evaluation of Long-Horizon Gameplay and Generalization

We next evaluate Lumine 2 in extended, real-time autonomous play across three tiers of generalization: (i) the four focal games covered by reasoning training, testing full-storyline completion and multi-hour progression; (ii) other games seen only during continual pretraining, testing whether capabilities transfer without game-specific reasoning supervision; and (iii) games and expansions excluded from all training data, testing generalization to unfamiliar worlds and mechanics. For each setting, we analyze both how far the agent progresses and the recurring bottlenecks that limit long-horizon autonomy.

All games run on a client machine with an NVIDIA RTX 3060 GPU, while model inference runs on **Setup.** a remote NVIDIA H100 server. The model runs in adaptive thinking mode, specified in the system prompt. Reasoning text is sampled with temperature 1 and top-p 0.95, and actions with temperature 1 and top-p 0.99 to reduce malformed outputs. Inference uses FP8 weights, a BF16 KV cache, and SASH, keeping at most 15 reasoning episodes in its episodic history and 120 observation–action pairs in its recent history. If the model produces no reasoning for 120 consecutive steps, the system forces a reasoning step. Unless otherwise noted, all runs are fully autonomous, without human intervention.

Note that our evaluations are conducted in a shared laboratory environment, where inference runs on an 8-GPU node alongside other concurrent workloads sharing the same host CPU and GPU infrastructure. In practice, occasional resource contention, clock throttling, and client–server network fluctuations introduce noticeable variance in end-to-end inference latency. Under dedicated hardware and stable network conditions, responsiveness and consequently the gameplay performance reflected in our provided demonstrations and the analyses below would likely be modestly better.

### 8.1 Long-Horizon Play in Reasoning-Supervised Games

We first evaluate Lumine 2 on the four focal games covered by both continual pretraining and reasoning training: Cyberpunk 2077, Marvel’s Spider-Man 2, Genshin Impact, and World of Warcraft (top row of Figure 11). Across these titles, Lumine 2 completes the full main storylines of Cyberpunk 2077 and Marvel’s

**Cyberpunk 2077**

Takemura Johnny Other side jobs Voodoo Boys Main story Panam Judy Rogue

**ACT 1** **ACT 2** **ACT 3**

The Corpo-Rat 22m

The Rescue 20m

The Ripperdoc 16m

The Ride 10m

The Information 1h 18m

The Pickup 45m The Heist 1h 10m

Love Like Fire 13m

Playing for Time 35m

Human Nature 1m

Tune Up 10m

Epistrophy: North Oak 28m

Heroes 38m

Playing for Time 17m

Automatic Love 36m

Tapeworm (1/3) 4m

## PLAYING FOR TIME

The Space in Between 12m

Disasterpiece 38m Double Life 10m

## DISASTERPIECE

## TRANSMISSION

## GHOST TOWN

Life During Wartime 44m Gimme Danger 45m Epistrophy: Rancho Coronado 33m

## LIFE DURING WARTIME

## PLAY IT SAFE

## CHIPPIN' IN

**NOCTURNE OP55N1**

## WHERE IS MY MIND?

## THE RIPPERDOC

## THE PICKUP

## HUMAN NATURE

## HEROES

## AUTOMATIC LOVE

Cyberpsycho Sighting 1h 34m 4 M'ap Tann Pèlen 25m

## DOUBLE LIFE

I Walk the Line 58m Never Fade Away 38m Transmission 9m

Tapeworm (2/3) 3m

## NEVER FADE AWAY

Down on the Street 45m

Ghost Town 58m

Lightning Breaks 16m

Play It Safe 1h 06m Search and Destroy 20m

Tapeworm (3/3) 7m Chippin' In 52m Riders on the Storm 1h 00m

Epistrophy: Badlands 13m

Epistrophy: The Glen 17m Epistrophy: Wellsprings 45m Shoot to Thrill 34m Nocturne Op55N1 36m

Last Caress 7m Totalimmortal 56m Where Is My Mind? 36m

Hours of play

**Figure 12** Full playthrough timeline of Cyberpunk 2077. Lumine 2 completes 43 quests in 23.7 hours and reaches The Devil ending. Each row is one quest with its duration and deaths; colors mark questlines.

Spider-Man 2, finishes the Mondstadt storyline in Genshin Impact from a fresh account, and levels a World of Warcraft character from 1 to 31.

#### 8.1.1 Cyberpunk 2077

Cyberpunk 2077 is a first-person open-world action role-playing game. The **Core Gameplay Challenges.** player navigates dense, realistic city streets and interiors while engaging in combat, dialogue, and quest man-

agement. Missions typically admit several solutions, so the agent must identify enemy positions, interactable objects, and possible routes in order to fight openly, sneak past, or exploit cameras and terminals. Braindance investigations further require scrubbing through a recorded scene, switching among visual, audio, and thermal layers, and scanning clues. The main story consists of several questlines that can be advanced in an interleaved order; some main quests begin only after another character calls, at an unpredictable time, and side quests appear continually during exploration. The agent therefore has to judge which questline can currently be advanced while local objectives and available quests keep changing.

Starting with the Corpo life path on the easy difficulty, Lumine 2 completes **Main Story Completion.** the main story in about 23.7 hours and reaches The Devil ending, as shown in Figure 12. For reference, the average completion time reported by players is about 27.3 hours.1Act 1 takes 4.6 hours. Act 2, in which the four main questlines can be advanced in any order, takes 16.9 hours. During this act, the agent completes Judy’s questline and then the Voodoo Boys questline, begins Takemura’s questline, completes Panam’s in the meantime, and then returns to finish Takemura’s, advancing Johnny’s “Tapeworm” between questlines. Along the way it also takes on the side questlines of Delamain, Jackie, Rogue, and Panam, including five “Epistrophy” jobs. Act 3 then takes the remaining 2.3 hours. The run completes 43 quests, 31 main and 12 side, and incurs 24 deaths, mainly from falls, landmines, and being surrounded by large gang groups. After failures, the agent can reload the latest checkpoint on its own and resume progress. The playthrough spans urban and indoor navigation, gunfights, driving, dialogue choices, terminal operation, and braindance investigation, and requires the agent to repeatedly recognize the current situation, understand interface rules, and organize dependent operations. Maintaining these abilities throughout a full playthrough that includes side content and failure recovery demonstrates both broad interaction competence in a complex open world and the ability to keep executing and recovering across a long quest chain.

One major factor limiting efficiency **Limitations in Quest Prioritization and Character Progression.** is unstable prioritization and recovery across questlines. Calls, new quest notifications, and roadside events readily change the objective the agent is tracking, while the agent does not consistently keep track of the interrupted quest’s progress, its remaining steps, or when to resume it. For example, after starting Rogue’s side job “Blistering Love,” the agent switched to Panam’s “Riders on the Storm” when she called, and after finishing it went on to “Nocturne Op55N1” instead of returning to Rogue’s quest, which could have opened a path to The Sun ending. The agent thus understands and executes whichever objective is currently presented, but does not systematically manage its earlier plan, quest dependencies, and subsequent order when switching tasks.

Long-term coordination between character growth and combat style also leaves room for improvement. The agent tends to invest in the Body attribute and can compare weapons, swap equipment, and allocate perks, but some choices follow the options immediately available or local stat differences rather than a stable build. The pistols, rifles, shotguns, and light machine guns it actually uses are not consistently matched to its perks, engagement distance, or ammunition. Although the agent performs each progression operation, it does not yet connect attribute allocation, perk selection, equipment updates, and combat behavior so that long-term investment reliably supports later play.

#### 8.1.2 Marvel’s Spider-Man 2

Marvel’s Spider-Man 2 is a third-person action-adventure game with a **Core Gameplay Challenges.** linear main story, combining city traversal, combat, stealth, environmental puzzles, and minigames. The player switches between Peter Parker and Miles Morales, each with distinct abilities. Traversal centers on web-swinging and web-wing gliding, which requires the agent to judge direction, distance, and target position under a rapidly changing camera, weave between skyscrapers, and switch smoothly among aerial movement, ground interaction, and melee combat.

Compared with Cyberpunk 2077, the main challenge lies in real-time execution and timing. In combat, the agent must track enemy attacks, on-screen warnings, and its own status at once, and choose quickly among attacks, dodges, parries, and abilities. Against some late-game elite enemies and bosses, relentless attacking is

**Marvel's Spider-Man 2**

Peter Parker (16) Both in Turn (8) MJ (3) Miles Morales (6)

Surface Tension 35m

One Thing at a Time 43m

Show Me New York 3m

Suit Is Sandy 9m

Roll Like We Used To 54m

Not on My Watch 35m

Amends 18m

Healing the World 38m

Bad Guys on the Block 39m

Make Your Own Choices 55m

Master Illusionist 16m

A Second Chance 32m

Science Buddy 7m

Spider-Spy? 4m

## A Second Chance

Hunt to Live, Live to Hunt 38m

Funky 31m

Good Men 52m

The Flames Have Been Lit 53m

Stay Positive 32m

Wings of My Own 13m

## Stay Positive

## New Threads

I'm the Hero Here 6m No Escape 3h 55m Standing Still 4h 42m

## No Escape

## Trouble with Harry

## Together

Hours of play

## Surface Tension

## Show Me New York

## Not on My Watch

## Bad Guys on the Block

## Master Illusionist

## Hunt to Live, Live to Hunt

## The Flames Have Been Lit

New Threads 1h 15m

It Chose You 1h 10m

Wake Up 55m

## It Chose You

Anything Can Be Broken 55m

Don't Be Scared 28m Trouble with Harry 39m

This Isn't You 25m Set Things Right 30m

It's All Connected 0m

Finally Free 1h 05m

Together 51m

**Figure 13** Full playthrough timeline of Marvel’s Spider-Man 2. Lumine 2 completes all 33 main missions in about 23 hours. Each row is one mission; colors mark the playable character, and hatching marks a 3h 55m stall.

often ineffective, and the agent must dodge according to the attack type or parry precisely to open a counterattack. The game also interleaves environmental puzzles, scientific analysis, and tracking investigations, which require inferring rules from interface prompts and scene cues, identifying interactable objects, completing dependent multi-step operations, and adjusting the control rhythm when switching between modes.

On the Friendly Neighbor difficulty, Lumine 2 completes all 33 main missions **Main Story Completion.** in about 23 hours (Figure 13), compared with an average player time of about 17.3 hours.2Throughout the run, the agent adjusts its movement to the objective position and camera changes while traversing the city, organizes its combat actions around enemy defenses and attack cues, and corrects its puzzle solutions using interface feedback. These abilities combine repeatedly over more than twenty hours, carrying the agent through character switches, mode changes, multi-phase boss fights, and retries after failure until the end of the main story. In a third-person action game that demands fast reactions, spatial judgment, and precise control at once, Lumine 2 thus turns visual understanding, rule inference, and continuous control into steady progress.

Much of the gap to the average player time comes from **Prolonged Stall and Autonomous Recovery.** a single prolonged stall. During the mission “No Escape,” Spider-Man crawled into a corner of a cave ceiling where the screen became almost completely black. The agent persistently concluded that a cutscene was playing and kept waiting for the black screen to end, remaining in place for about 3.9 hours before it eventually moved out of the corner and resumed normal play. This stall was an isolated occurrence and was not observed in our other Spider-Man 2 test runs; we nevertheless report this run unedited because, as the first trajectory to complete the game, it gives a representative picture of the agent’s overall behavior. Although Lumine 2 can occasionally misjudge its situation and become stuck, it retains the ability to recover on its own and continue the main story, demonstrating robustness over long-horizon play. Excluding this stall, the run takes about 19.2 hours, comparable to the average completion time of human players.

#### 8.1.3 Genshin Impact

Genshin Impact is a third-person open-world action role-playing game **Core Gameplay Challenges.** centered on story and regional exploration. The player controls a party of several characters, switching among them in combat and exploration and exploiting their weapons, elements, and skills; exploration involves climbing, swimming, gliding, and environmental puzzles, and complex terrain and vertical space require route planning, movement control, and stamina management. Unlike a linear game, the main story is gated by Adventure Rank, an account-level progression rank raised by accumulating Adventure EXP from quests, map exploration, chests, and daily commissions. Later story chapters unlock only once the required rank is reached, so the agent must actively pursue these activities between chapters. Character growth further depends on leveling, ascension, weapons, and artifacts; healing items are obtained by cooking; and Original Resin, which regenerates in real time, must be spent to obtain key upgrade materials as well as Adventure EXP. Completing the Mondstadt storyline from a fresh account therefore tests not only guided task execution but also autonomous goal selection when guidance is absent, together with the coordination of character development and resource use.

Genshin Impact was the primary environment of **Storyline Completion and Gains over Lumine 1.** the original Lumine 1 \[5\], and Lumine 2 improves on it markedly. Using only about one third of Lumine 1’s Genshin Impact data, and playing exclusively with the four starting characters (the Traveler, Amber, Kaeya, and Lisa), Lumine 2 starts from a fresh account and, in 14.3 hours, completes all three acts of the Mondstadt storyline together with the free play between acts needed to unlock each subsequent chapter, reaching Adventure Rank 19, as shown in Figure 14. The most notable change is in autonomous planning. Lumine 1 could only advance main quests with explicit guidance and, in side quests and open exploration, often failed to determine its own objectives. When the main story is blocked by the Adventure Rank requirement, Lumine 2 instead opens the quest log on its own to choose its next quest, proactively spends resin, and reads the minimap to accumulate Adventure EXP by exploring, opening chests, and collecting Anemoculi. These autonomous choices let the agent cross the rank gates between chapters and connect otherwise separate story segments into a complete playthrough. Specifically, the agent completes Act I in 1.4 hours, reaching AR 6. It then spends about 3 hours exploring the open world and completing the story quests of Kaeya and Amber, reaching AR 10 and unlocking Act II. After about 40 minutes of Act II, it is distracted by the daily commissions and leaves the main story for another 45 minutes of exploration, during which it begins Xiangling’s story quest and reaches AR 12, and then returns to finish Act II in a further 2.2 hours, at AR 13. Before Act III, it spends another 4.5 hours exploring, carrying out daily commissions, and completing the story quests of Xiangling and Lisa, raising its rank to AR 18. It then completes Act III in 1.8 hours, ending at AR 19.

Compared to Lumine 1, control and character maintenance improve as well. The agent aims its bow more accurately, dodges enemy attacks more proactively, and levels and ascends characters, swaps and upgrades weapons, and equips artifacts. It also uses map teleportation reliably, teleporting to a nearby Statue of the Seven to recover when the party is in poor condition and then returning to the quest area. The Stormterror fight illustrates these gains. Lumine 1 repeatedly failed even with all four characters at level 40 and fully equipped with +15 artifacts, and eventually lowered the difficulty to easy, where it still struggled before clearing the fight. Lumine 2, with only one character at level 40 and all artifacts at +0, defeats Stormterror at normal difficulty on its first attempt.

## Genshin Impact

Main Story Character Story Quest Free Play

Level

**Act I 1–6** **Act II 11–13** **Act III 19** **Free Play 7–10** **Free Play 14–18**

1–6

Act I: The Outlander Who Caught the Wind 1h 26m

Exploration 42m

7

Secret Pirate Treasure 1h 12m

8

Wind, Courage, and Wings 51m

9

**10**

Exploration 11m **Act II**

10

Act II: For a Tomorrow Without Tears 41m

11

Exploration + Mondstadt Gastronomy Trip 45m

12

13

## Act II Main Story

14

15

## Xiangling's Story Quest

Exploration + Daily Commissions 48m

16

17

18

Exploration + Daily Commissions 1h 23m **Act III**

19

Act III: Song of the Dragon and Freedom 1h 48m

## Act III Main Story

## Act I Main Story

## Kaeya's Story Quest

## Amber's Story Quest

Act II: For a Tomorrow Without Tears 2h 13m

Exploration + Daily Commissions 45m

Mondstadt Gastronomy Trip 53m

Troublesome Work 41m

## Lisa's Story Quest

**18**

Hours of play

**Figure 14** Storyline timeline of the Genshin Impact run from a fresh account. Lumine 2 completes all three acts of Mondstadt in 14.3 hours, reaching Adventure Rank 19. Each row is one segment of play; colors denote activity type.

The agent nevertheless remains weak at long- **Limitations in Resource Management and Reflection.** term resource planning and failure reflection. It equips artifacts but does not actively upgrade them or assemble sensible sets; it is aware of spending resin but not very proactive about it; and it never initiates cooking on its own, so the healing and revival items granted by quests run out quickly, after which it can only teleport to a Statue of the Seven to recover and run back to the objective. This detour adds travel overhead, and on the way back the agent occasionally loses its original objective or switches tasks, stalling main story progress. When crossing rivers, it sprints blindly until its stamina runs out and it drowns, and after reviving it repeats the same strategy. These behaviors indicate that long-term memory, failure reflection, and long-horizon planning remain limited.

#### 8.1.4 World of Warcraft

World of Warcraft is a representative massively multiplayer online role- **Core Gameplay Challenges.** playing game (MMORPG), featuring open-zone exploration, class-based combat, gathering and crafting, and

## World of Warcraft

Coldridge Valley Dun Morogh Elwynn Forest Loch Modan Duskwood Northern Stranglethorn

**Level 1–10** **Level 11–20** **Level 21–31**

Level

1

Hold the Line! 3m

2

Lockdown in Anvilmar 13m

Boar Loins and Wolf Pelts 9m

3

Scouting the Troll Camp 10m

4

5

Gyrocopter to Kharanos 47m **Dun Morogh**

5

Frostmane and Shimmerweed 12m

6

7

Via Ironforge to Elwynn 25m **Elwynn Forest**

7

Princess Must Die! 20m

8

Wanted: James Clark 1h 10m **18**

9

**10**

Rescue at Gol'Bolar Quarry 30m **Dun Morogh**

10

Beast Mastery Learned 52m

11

**12**

Dark Iron Plot Foiled 47m **Loch Modan**

12

Troggs of Stonesplinter Valley 1h 12m

13

Settling in at Thelsamar 50m

14

Silver Stream Mine 47m

15

Thelsamar Blood Sausages 17m

16

17

18

19

## Loch Modan

20

21

22

23

24

## Duskwood

Restless Souls, Worgen Curse 43m

25

26

Nesingwary's Expedition 1h 26m

27

28

29

## Northern Stranglethorn

30

31

Hours of play

## Coldridge Valley

## Elwynn Forest

## Dun Morogh

Crocolisk Jaws by the Loch 1h 10m

Guarding Huldar's Caravan 54m

Foxes, Thistles and Boars 47m

Lynx Hunt at Farstrider Lodge 52m

**21**

Duskwood 36m **Duskwood**

Night Watch and Blind Mary 36m

Skeletons and Rot Blossoms 29m

Stalvan Summoned and Slain 39m

**26**

Mor'Ladim Defeated 48m **Northern Stranglethorn**

Kurzen and the Rebel Camp 1h 16m

Tigers and Panthers 49m

Bloodscalp Tablets 1h 21m

Level 31 Reached 21h 12m

**Figure 15** Leveling timeline of the World of Warcraft run (Dwarf Hunter, RestedXP guide). Lumine 2 levels from 1 to 31 in 21.2 hours across six zones, with four human interventions. Each row is one level, labeled with its duration and deaths; colors denote zones.

a variety of special quests, alongside dungeons and multiplayer cooperation. Its content is vast, its mechanics intricate, and its native quest guidance limited, making it hard to pick up even for human players. Its controls also differ markedly from the preceding games. Whereas they mainly use WASD to move and the mouse to steer the camera, World of Warcraft by default uses A/D to turn the character, and attacking or interacting usually requires first locating and selecting a target with the mouse; gathering and looting likewise rely on frequent mouse movement and clicks, demanding accurate target recognition and precise control. The action bars hold dozens of distinct abilities and items, from which the agent must choose and sequence according to range, cooldowns, resource costs, and target state. The complex equipment system and large variety of

items require understanding class mechanics, character attributes, and item functions in order to choose gear, organize the bags, and manage resources. Quest objectives are scattered across a large world, so the agent must combine quest text, map information, and environmental cues to plan routes while alternating among movement, combat, and interaction.

Given this difficulty, we use World of Warcraft: Mists of Pandaria Classic **Setup and Leveling Progress.** and restrict evaluation to leveling a Dwarf Hunter from level 1. To reduce the navigation burden, we use the RestedXP add-on, which provides step-by-step quest guidance and a directional arrow pointing to the current objective. As Figure 15 shows, Lumine 2 levels from 1 to 31 in 21.2 hours, progressing through Coldridge Valley, Dun Morogh, and Elwynn Forest, then Loch Modan, Duskwood, and Northern Stranglethorn; a skilled player takes about 10 hours. We observe no persistent blocking caused by the difficulty of the quests themselves. The efficiency gap to human players lies mainly in combat and death recovery, inventory and interface management, and equipment and character maintenance.

In combat, the agent follows a basic resource **Efficiency Bottlenecks and Human Interventions.** rotation built around Kill Command, Steady Shot, and Arcane Shot, but rarely uses other abilities. When additional enemies join, it often fails to retreat and keeps fighting four or five monsters in place until it dies, losing considerable time to death and the corpse run. After reviving, it does not deliberately avoid enemies and sometimes attacks nearby monsters immediately, dying again. Recovering from deaths inside caves is particularly difficult, because the guide arrow points to the surface location directly above the corpse rather than to the cave entrance, which is usually far away and hard to find even for human players. The agent cannot infer the actual route into the underground space from this cue and remains at the wrong location for long periods. Inventory management exposes a conflict between interface operation and environmental monitoring. Once the bags are open, the agent’s attention stays on the items, and it may stand still while being attacked until it dies. Because it recognizes item icons poorly and cannot remember earlier inspections, it hovers over every slot to read item descriptions each time it opens the bags, sometimes repeating a full pass immediately, which incurs substantial interface overhead. When the bags are full, it often does not clear space and therefore cannot loot quest items. Equipment and character maintenance are also weak. The agent’s understanding of gear and items is limited, and it sometimes sells better equipment or valuable items and does not always equip upgrades promptly. Equipment durability is a more serious obstacle. Having repeatedly chosen to resurrect at the spirit healer, the agent exhausted its equipment durability; with a broken weapon, the Hunter can only fight in melee and cannot use most abilities, effectively ending normal combat, yet the agent shows no intent to find a blacksmith for repairs. For these two problems, failing to reach a corpse after dying in a cave and depleted durability, we intervened twice each, respectively skipping the blocked quest and taking the character to a repair vendor, repairing its equipment, and returning.

### 8.2 Transfer beyond Reasoning Supervision

Each of the aforementioned four focal games contributes more than 500 hours of demonstrations and tens of hours of reasoning annotations. We further examine the remaining in-domain games in Figure 11, which have no reasoning annotations and only tens to a few hundred hours of continual pretraining demonstrations, observing performance across different visual styles, control schemes, and mechanics.

In classic role-playing and action-adventure **Classic Role-Playing and Action-Adventure Games.** games such as Assassin’s Creed Odyssey, God of War (2018), The Witcher 3, Final Fantasy VII Remake, Hogwarts Legacy, and Persona 5 Royal, Lumine 2 typically starts a new game, plays continuously for several hours, completes multiple main quests, and in some cases advances through several full chapters. Navigation guidance takes different forms across these games. Assassin’s Creed Odyssey and God of War show objective direction and distance on a compass bar at the top of the screen; The Witcher 3 uses a minimap with objective markers along its edge; Final Fantasy VII Remake offers a toggleable directional indicator and minimap; Hogwarts Legacy draws a golden guide trail in the scene; Persona 5 Royal presents area layouts and markers on a minimap; and Watch\_Dogs 2 displays a minimap with objective markers in the bottom-left corner. The agent understands and uses each of these forms, converting objective bearings, map routes, and scene cues into action, and finds its own path when given only a rough direction or search area. As play

proceeds, however, the agent tends to get stuck on puzzles, on determining objectives when quest guidance is unclear or insufficient, on boss fights lost because of underdeveloped characters and equipment, and on navigation through height differences and complex spatial structures. In mazes, the agent sometimes finds the exit through repeated exploration, but this can take hours. When objectives or guidance become unclear, the agent also tends to wander without a clear purpose.

In third-person action role-playing games centered on difficult boss fights, **Boss-Focused Action RPGs.** such as Black Myth: Wukong and Monster Hunter: World, Lumine 2 shows stronger combat ability than we expected. These fights require recognizing attack patterns, timing dodges, and using healing items and skills judiciously to deal enough damage within limited openings. In Black Myth: Wukong, using a save with all collectibles obtained and end-game equipment, Lumine 2 defeats 84 of the 87 bosses in the Return of Rivals mode at normal difficulty (Young Sage), and clears the Three Tigers and Four Monks challenges in the Gauntlet of Legends mode. Compared with the first playthrough, these bosses have 2–10 times the damage and health, which is demanding even for human players. In Monster Hunter: World with the Iceborne expansion, we test six master-rank Special Arena quests (Pukei-Pukei, Paolumu, Legiana, Barroth, Rathian, and Anjanath). Equipped with the Fatalis Zaggespanon long sword and the Fatalis β armor set, Lumine 2 defeats all six. The agent uses potions, whetstones, items that cure status ailments, the Clutch Claw, and environmental features, and often chains multiple moves and skills fluidly into combos. In contrast, it progresses inefficiently through the main storylines of both games, because large maps and limited guidance make exploration harder, while its short memory span and limited knowledge of the mechanics and story context make it difficult to keep track of explored routes and decide on the next objective, leading to frequent backtracking.

Diablo IV is a top-down action role-playing game. Unlike the preceding third- **Isometric Action RPGs.** person games, its classic control scheme moves the character by clicking on the ground and attacks by pointing at enemies with the mouse while pressing skill keys. The mouse thus serves both to choose movement destinations and to aim attacks, requiring coordination of positioning, target selection, and skill use. Lumine 2 handles movement and combat well most of the time, advancing through several hours of the main storyline on normal difficulty and reaching level 16, but it occasionally still tries to move with WASD or presses interface hotkeys by mistake, repeatedly opening and closing the skill page. Its understanding of skill allocation is also limited. Even with only one usable skill, it keeps upgrading that skill instead of unlocking new ones, leaving the six action-bar slots underused for long periods. The agent also shows the same equipment-maintenance problems as in World of Warcraft: it neither equips better gear promptly nor repairs or replaces broken equipment, and so falls into a vicious cycle of broken equipment, reduced combat strength, lost fights, and further wear.

Terraria and Vampire Survivors are both two-dimensional, but differ **2D Action and Survival Games.** in genre and control emphasis. Terraria is a side-scrolling sandbox adventure game combining exploration, digging, building, crafting, and combat; we test the combat-only Boss Rush mode of its Calamity mod, which requires moving and aiming in side-view space while keeping an appropriate distance from the boss. Vampire Survivors is a survival game built around automatic attacks, emphasizing positioning to avoid enemy swarms, collecting experience, and choosing upgrades. In Boss Rush, Lumine 2, with end-game melee equipment, defeats the first 18 of 44 bosses in succession before losing to the Brimstone Elemental. In Vampire Survivors, it survives for about 5 minutes, close to the survival time of novice human players, moving toward regions with fewer enemies and choosing skills on its own at each level-up.

No Man’s Sky and Death Stranding 2 both emphasize open-world **3D Exploration and Survival Games.** exploration and resource management, with different focuses. No Man’s Sky centers on survival exploration, requiring the player to gather resources, craft materials, repair equipment, and switch between ground exploration and piloting a starship, whereas Death Stranding 2 centers on delivery missions, emphasizing route planning, traversal of difficult terrain, and cargo and equipment management. In No Man’s Sky, Lumine 2 follows the tutorial to repair its starship in about 1 hour and advances to piloting the ship to explore the star system, chaining resource gathering, crafting, and device interaction into a complete multi-step task. However, it sometimes repeats a prompted interaction at a position where the interaction is not available, and

**Cyberpunk 2077:** **Phantom Liberty**

## Honkai: Star Rail

## Wuthering Waves

## Arknights: Endfield

Action RPG First-Person Shooter 2023

Role-playing Third Person Turn-Based 2023

Action RPG Third Person Open World 2024

Action RPG Third Person Base Building 2026

## Dragon Sword:

**Borderlands 3**

## Roco Kingdom: World

## Final Fantasy XVI

## Awakening

Role-playing Third Person Turn-Based 2026

Action RPG Third Person Open World 2026

Action RPG Third Person Story Rich 2023

Shooter First-Person Shooter 2019

## Zenless Zone Zero

## Honor of Kings: World

## Infinity Nikki

Action RPG Third Person 2024

Action RPG Third Person Open World 2026

Action/Adventure Third Person Dress-Up

## Death Stranding:

## Phantom Blade Zero

## RoboCop: Rogue City

## Director's Cut

Shooter First-Person Shooter 2023

Action RPG Third Person Boss Fights 2026

Action/Adventure Third Person Open World

**Figure 16** Out-of-distribution evaluation games and content, excluded from our continual pretraining and reasoningtraining datasets.

forgets the Portable Refiner it has already placed, leading to redundant exploration and ineffective actions. In Death Stranding 2, Lumine 2 delivers the Chiral Network Gateway to Ciudad Nudo del Norte (C1) and remote medical units to Villa Libre, connects both facilities to the Chiral Network, unlocks the Portable Chiral Constructor (PCC), and then takes on the order to recover the Chiral Density Gauges stolen by bandits. This sequence involves long mountainous deliveries, map and route-simulator operation, cargo loading and handover, and tutorials for new devices, and requires switching among route planning, character movement, and terminal interaction while adapting to terrain, load, and stamina. The agent plots routes on the map from its current position to the destination and actively searches for alternatives when it encounters difficult terrain or slopes it cannot climb. After falling into water, however, it does not understand that swimming requires clicking the left and right mouse buttons, showing that its understanding of some mechanics remains inaccurate.

Forza Horizon 5 and Fall Guys shift the emphasis from combat to precise **Racing and Party Games.** continuous movement control, requiring the agent to coordinate speed with steering, and to jump, avoid obstacles, and survive under time pressure, respectively. In Forza Horizon 5, Lumine 2 follows the guide line, slows down for corners, and after collisions recovers by reversing or rewinding time, sometimes adjusting its direction based on the previous failure. At high speed, however, it tends to oversteer, and after trees block its view it may keep driving off course. In Fall Guys, the agent completes classic race maps and advances to the second round, but performs worse on maps with frequent height changes and consecutive obstacles, and in survival rounds. These games show that the agent completes tasks when the route is clear and the control rhythm manageable, and has some capacity for local error correction, while spatial judgment and fine action timing in rapidly changing scenes still limit its performance.

Volcano Princess is a simulation game with progression and **Simulation and Management Games.** management elements, centered on schedule planning and character training. Unlike the action-oriented games above, it is played almost entirely through mouse clicks on menus, schedules, and dialogue options. Lumine 2 handles this interface reliably and keeps the game progressing, advancing the in-game calendar by about three months within one hour of play. Along the way, it farms, greets and converses with non-player characters, trades with merchants, and arranges the daughter’s daily activities. It shows a marked preference for morning exercise, which it schedules repeatedly, raising her Stamina to 130.

### 8.3 Generalization to Unseen Games and Expansions

As shown in Figure 16, we finally evaluate Lumine 2 on games and expansions excluded from both continual pretraining and reasoning training, spanning an unseen expansion built on familiar mechanics (Cyberpunk 2077: Phantom Liberty) and unseen titles with distinct interaction requirements. Without training on the target content, Lumine 2 completes the Phantom Liberty storyline, clears the opening chapter of Honkai: Star Rail, and defeats 23 of 42 evaluated bosses in Phantom Blade Zero. Across additional unseen titles, it plays continuously through the early game for several hours, though unfamiliar mechanics and progression requirements often limit further advancement.

Phantom Liberty is a story expansion (DLC) of Cyberpunk 2077 **Cyberpunk 2077: Phantom Liberty.** centered on a spy thriller in the new district of Dogtown. It retains the base game’s core gameplay while introducing a new map, enemy types, and quest mechanics. Dogtown’s dense buildings and multi-level spaces require the agent to identify objectives, plan routes, and interact in an unfamiliar environment, and new enemies and boss fights require it to adapt to different attack patterns and fight phases. The expansion therefore tests whether the agent can transfer existing skills to new scenes and new quests.

We use Phantom Liberty as fully out-of-distribution content, with no fine-tuning on the expansion. The run uses the easy difficulty and continues on the same save immediately after the base-game run, inheriting its level and equipment; a human operator installed some cyberware with the limited funds available on the account. The agent must transfer the interaction skills learned in the base game to unseen areas, quests, and story, completing everything from local operations to long-horizon quest progress under new layouts and quest dependencies.

Lumine 2 completes the entire main story of the expansion except the epilogue in 22.9 hours, following the Songbird route. In the final confrontation, the agent first refused to hand Songbird over to Reed and was shot; on its next attempt it changed its choice and handed her over. The agent then played for about 12 more hours, during which it completed the base-game ending twice, before finally completing the expansion’s epilogue. For reference, the average player completion time is about 13.3 hours.3Without any training on the expansion, the agent combines navigation, combat, dialogue, and quest execution to advance through unseen main story content to completion, demonstrating generalization to new quest chains built on shared core mechanics.

This transfer also extends to unfamiliar environments and new combat. The expansion contains narrow ducts, multi-level passages, dark scenes with limited visibility, and areas reachable only through consecutive jumps. The agent judges traversable space from local visual cues and adjusts its route and actions while exploring. In combat, the expansion introduces new boss fights and more intense encounters against large numbers of enemies, requiring the agent to adapt to new attack patterns and coordinate movement, target selection, and attacks under heavy fire. Although some navigation and combat segments take a long time, the agent eventually overcomes them and continues the story.

The run records 76 deaths, 43 of which were triggered by game bugs. The remaining 33 come mainly from falls, failing to escape the Chimera boss, and poor story choices, reflecting remaining weaknesses in movement control on complex terrain, timed escapes, and narrative decisions. Each reload after death also takes about 1.5 minutes, so repeated retries add to the total run time.

The main efficiency bottleneck is again long-horizon goal maintenance. After finishing the main story, while waiting for Reed’s call to start the epilogue, the agent drifted into the base-game quest “Nocturne Op55N1” and completed the base-game ending twice before reaching the epilogue, substantially lengthening the total time. When the current objective depends on an external trigger, the agent tends to turn to other available quests rather than keep its original plan. Thus, although its existing abilities suffice to complete unseen content, maintaining goals, choosing actions while waiting, and switching tasks remain key to long-horizon efficiency.

In Honkai: Star Rail, an out-of-distribution game with turn-based combat, Lumine 2 **Honkai: Star Rail.** completes the first chapter on Herta Space Station, “Today Is Yesterday’s Tomorrow,” in only 3.5 hours, defeating the final boss, the Doomsday Beast, finishing the Simulated Universe tutorial, and entering the second chapter on the planet Jarilo-VI. Lumine 1 took about 7 hours for the same segment, so Lumine 2 halves the completion time, mainly through smoother navigation and combat. This segment spans exploration, quest interaction, turn-based combat, and tutorials for new systems, requiring the agent to switch among different interaction phases. After arriving on Jarilo-VI, we were surprised to find that Lumine 2 smoothly solves several Magflow Link puzzles to advance the story. It then progresses for another 2.7 hours to the fight against Bronya, acting commander of the Silvermane Guards, but loses. Throughout, the agent keeps its initial three-character party, never fills the fourth slot, and neither develops its characters sufficiently nor uses their defensive skills. These behaviors reflect a limited understanding of party composition, character progression, and defensive strategy, which constrains its ability to handle later fights.

In Phantom Blade Zero, we use a mod to skip level progression and evaluate boss **Phantom Blade Zero.** fights only. The character’s main weapons are at roughly level 15–25 and passive upgrades are nearly maxed out, while maximum health and Sha-Chi remain at their initial values. In this configuration, Lumine 2 defeats 23 of 42 bosses on Hellwalker, the hardest standard difficulty. The agent acts according to the combat state. It tries to dodge when it sees an incoming attack, backs off and uses medicine when its health is low, summons Phantom Edges to assist when facing multiple enemies, and sometimes chooses the medicine appropriate to its condition. After we state explicitly in the prompt that blue attacks must be parried and red attacks dodged with Shift, the agent follows these instructions in some cases. Its main problem is unfamiliarity with the enemies’ attack patterns, while its current memory mechanism does not let it keep learning from earlier encounters. Consequently, against bosses such as Hua, Deadly Betrothed, and The Gold-Masked One, it frequently fails to dodge in time and triggers execution attacks, and against bosses with fast lunges or ranged attacks, such as Bai Chilian, Lady of the Twin Serpents, it struggles to dodge or parry effectively. This suggests that basic combat execution is not the main bottleneck; the real challenge is learning from experience and rapidly adapting strategy in high-frequency combat.

In a range of other out-of-distribution role-playing games with **Other Out-of-Distribution Games.** varied styles, including Wuthering Waves, Arknights: Endfield, Zenless Zone Zero, Honor of Kings: World, Infinity Nikki, Roco Kingdom: World, Dragon Sword: Awakening, and Final Fantasy XVI, as well as shooters such as Borderlands 3 and RoboCop: Rogue City, Lumine 2 likewise starts from scratch, follows the in-game guidance and tutorials, and keeps making progress for several hours, but often eventually gets stuck because it cannot understand a particular game mechanic or solve a puzzle. In Death Stranding, the predecessor of the training game Death Stranding 2, the terrain and missions are entirely different, but the gameplay format is similar. Lumine 2 generalizes well and completes delivery missions for several hours, but struggles with swimming, where the character cannot simply move freely through water with the directional keys but must simultaneously cope with currents, stamina, cargo load, and balance. These results show that the agent’s existing navigation, combat, and GUI interaction skills suffice for early-game progress in many unseen games, whereas understanding and using new mechanics remains a major factor limiting long-horizon play.

## 9 Discussion and Conclusion

The experiments in Sections 7 and 8 show that Lumine 2 keeps making progress even when games differ widely in visual style, camera perspective, and control scheme. The evaluated environments span first- and third-person 3D worlds as well as top-down and side-scrolling scenes, and the gameplay covers open-world exploration, navigation, real-time and turn-based combat, GUI manipulation, environmental puzzles, and resource management. In many of these games, the agent starts a new game and plays for hours while continuing to advance. The failures encountered along the way are equally informative: the agent is rarely blocked because it cannot perform basic movement or combat. For game agents, basic action execution is no longer the main bottleneck. The recurring failures fall into the following categories, which reveal the capabilities that game agents still lack in long play sessions and point to directions for future research.

### 9.1 Recurring Failure Modes

The agent understands and executes the objective in front of **1.** **Long-Horizon Goal Maintenance.** it, but when several questlines coexist or the flow of play is interrupted, it is sometimes distracted from its original plan. Calls, new quest notifications, roadside events, and conspicuous interface elements such as red dots and icons can all change the objective the agent is tracking. Once such a deviation occurs, the agent has difficulty returning to the original task: the progress, remaining steps, and resumption point of the interrupted task are not retained, so after finishing the inserted task the agent tends to move on to the next available entry point rather than resume the original one. Even a brief detour, such as leaving to recover or resupply, can cause the agent to lose its original objective on the way back. These deviations accumulate; at best they substantially lengthen the total play time, and at worst they stall progress for long periods and eventually leave the agent stuck.

Because **2.** **Limited Memory Span:** **Forgetting What Was Done and What Was Learned.** the context length is limited, the agent’s effective memory covers only roughly the last few minutes, and information beyond this window may be forgotten. This forgetting has two aspects. First, the agent forgets what it has done and repeats completed or ineffective operations: it buys items it has just bought, forgets facilities and items it recently placed or obtained and fails to use existing resources, repeatedly attempts the same interaction in a confined space or chooses the same dialogue option again, and, in large maps or complex scenes, cannot remember routes it has just explored and backtracks. Second, the agent forgets what it has learned. A new game presents many visual elements and rules the agent has never seen, such as item and skill icons, the mapping between action-bar positions and keys, the locations of functions in menus, the appearance of new enemies, and the triggers of new mechanics. The agent can understand these in the moment by reading descriptions, following prompts, or trying operations, but this understanding persists only within the memory window. A few minutes later, when the same icon reappears, the agent may no longer recognize it and must again inspect item descriptions one by one, search for menu entries, and rediscover mechanics. It therefore cannot accumulate repeated observations into stable game knowledge, which incurs heavy repeated interface overhead in games that require frequent menu use. This cycle of forgetting on a scale of minutes can waste tens of minutes or even hours.

Failure reflection is closely tied to memory: to adjust its strategy, the **3. Lack of Failure Reflection.** agent must first remember what it did in the previous attempt, where it failed, and why. The agent keeps only a limited number of past reasoning episodes, a single failure often spans a long stretch of interaction, and death or reloading resets the scene, so this information is easily lost before the next attempt. As a result, after failing the agent often retries in the same way under the same conditions, as if facing the problem for the first time. Failures caused by poor stamina management recur in the same way; the agent re-enters a dangerous area right after reviving and dies again; after its view is obstructed and it veers off course, it keeps heading in the wrong direction; and when an operation does not produce the expected feedback, instead of trying alternatives it misjudges the task objective or the game state. Even when the cause of failure is still visible in recent memory, the agent does not necessarily attribute it correctly and turn it into a new strategy. Successful reflection mostly occurs when the interval between failure and retry is short and the cause is obvious, such as changing a dialogue choice right after it led to failure or adjusting the route right after hitting an obstacle, but this behavior is not consistent.

The agent is capable of character **4. Insufficient Long-Term Resource and Character Planning.** progression. In familiar games with ample training data, it proactively levels characters, ascends them, swaps weapons, and equips gear; when prompted by tutorials or forced guidance, it also completes leveling, attribute allocation, equipment changes, and purchases. The problem arises mainly in unfamiliar games, where the agent lacks the habit of proactive progression because it does not know, or cannot remember, which signals in that particular game indicate that it is time to develop the character. Experienced players treat acquiring new gear, leveling up, receiving skill points, notification badges in the interface, or an upcoming boss fight as occasions to review and adjust their characters. In a new game these signals take unfamiliar forms that the agent struggles to recognize, so it rarely opens the character, equipment, skill, or inventory screens on its own, and its build may remain at its initial state even after repeated combat failures. When it does open these screens, its choices tend to follow the immediately available options or local stat differences rather than a stable long-term build: attribute and perk investments do not match the weapons and combat style it actually uses; better equipment is not equipped promptly and is sometimes even sold; skill points are concentrated on existing skills while skill slots stay empty; and party slots go unfilled. In resource maintenance, the agent seldom crafts or replenishes consumables, so starting supplies run out quickly; it does not clear a full inventory and therefore cannot pick up key items; and it does not repair or replace broken equipment, falling into a vicious cycle of broken gear, reduced combat strength, lost fights, and further wear. Moreover, even when the agent realizes it lacks a resource, it often does not know where to obtain it, such as which NPC repairs or sells equipment or which activities yield the required materials, and falls back on inefficient workarounds such as teleporting to recover health and running back and forth. The agent also understands little of mechanics that require accumulated knowledge, such as elemental or type advantages.

The agent progresses reliably when explicit guidance **5. Difficulty Setting Goals Without Guidance.** is available, including quest markers, directional arrows, compasses, guide trails, and quest text. When guidance is missing, ambiguous, or limited to a rough search area, it has difficulty deciding what to do next on its own. Experienced players draw on their understanding of a game’s structure to explore unvisited areas, talk to NPCs, and consult the quest log or map, finding cues for progress in the environment. The agent lacks this ability to generate its own goals: it tends to wander aimlessly or backtrack between explored areas, and when it must search for a target itself, it may fail to recognize the icon or appearance of the key object and lose track of it. This problem is most pronounced in games with large maps and limited guidance, where progress is much slower than in guided segments. There are encouraging signs: in some games, the agent opens the quest log or places a waypoint when it has no current objective, and when the main story is gated by a level requirement, it selects side quests and daily activities on its own to clear the gate. This autonomy nevertheless remains unreliable in unfamiliar games.

In new games without targeted **6.** **Insufficient Understanding of New Mechanics and Puzzles.** training data, the agent most often gets stuck on specific mechanics and puzzle rules. It struggles to map abstract descriptions in quest text onto concrete objects in the scene, and to infer unconventional movement or interaction methods, such as a special swimming control or a double jump. It rarely explores interface content that is hidden until the player scrolls or turns a page. When an operation does not produce the expected result, it may misjudge its own mistake as a game bug.

The agent navigates well when routes are clear on a **7. Difficulty Navigating Complex 3D Spaces.** plane and guidance is explicit, but its efficiency drops sharply in complex spatial structures involving height differences, multiple floors, underground spaces, or mazes. When a guidance marker indicates only the planar direction of a target rather than the actual entrance, the agent struggles to infer the real path to the target and remains at the wrong location for long periods. In scenes with frequent vertical movement, its limited understanding of spatial connectivity, compounded by its inability to remember the routes it has taken, leads it to pass through the same segments repeatedly; maze-like areas can take hours. On complex terrain, the agent may also overlook cliffs or ledges and fall to its death, or become stuck on terrain and take a long time to free itself.

The agent exe- **8. Limited Adaptation to Unfamiliar Combat Rhythms and Control Schemes.** cutes reliably under familiar control conditions and enemy behaviors, but when the game dynamics or control scheme change, it struggles to adjust during play. In control, the agent tends to keep its habitual patterns. For example, it stays stable in mostly low-speed driving, but once the speed increases substantially, it keeps holding the steering keys for the same durations as before, oversteering and repeatedly drifting off course. In games built around mouse-click movement, it usually operates correctly but occasionally still tries to move with the keyboard or presses interface hotkeys by mistake. After switching from 3D scenes to a side-scrolling view, it adjusts its positioning less flexibly and tends to keep moving in a single direction, drifting ever farther from its target. In combat, when facing unfamiliar enemy attacks, the agent has difficulty extracting attack patterns from repeated encounters. Even after the same boss has used the same attack many times, the agent cannot reliably anticipate its timing to dodge or counter, and it struggles especially against fast lunges and ranged attacks. Even when the prompt explicitly specifies how to respond to different attacks, the rate at which the agent responds correctly remains low, indicating that it cannot quickly turn new rules into stable control habits. These observations suggest that the agent’s control competence depends heavily on the control schemes and enemy behaviors seen in training; faced with a new feel of control or a new combat rhythm, it lacks a process of observing and recalibrating during play.

### 9.2 Toward Multimodal Memory and In-Context Learning

These failures can be divided into two groups according to how they might be addressed.

The first group stems from a lack of understanding and knowledge of the game, including not knowing the signals for character progression or where resources come from (4), difficulty setting goals without guidance (5), and insufficient understanding of new mechanics and puzzles (6). These problems can be partly mitigated by retrieving game guides or by calling larger models with more world knowledge. This route, however, rests

on a fundamental premise: that the required knowledge already exists and is accessible. For a newly released game with no guides yet, or a completely unfamiliar environment, such as the first human landing on an unexplored planet, there is no prior knowledge to retrieve, and even the most capable model has nothing to draw on. In such cases, the agent can only acquire knowledge of the new environment during interaction, by observing, experimenting, and summarizing on its own. Yet failure mode 2 shows that even when the agent has come to understand an icon, interface, or mechanic during play, that understanding disappears with the memory window a few minutes later. Knowledge-related failures therefore reflect not only missing prior knowledge but also the inability to retain and accumulate knowledge acquired during play.

The second group could potentially be resolved by stronger reasoning, including long-horizon goal maintenance (1) and failure reflection (3): as long as the agent can see its original plan, the operations it has already performed, and the course of its previous failure, stronger reasoning should suffice to return to the original task, avoid repetition, and adjust its strategy. All of this presupposes sufficient context, yet the agent’s effective memory currently covers only the last few minutes (2). Game interaction produces continuous video with extremely high information density, and maintaining memory of such video efficiently is itself a hard problem. Plain-text summaries are clearly insufficient: dozens or hundreds of new item and skill icons (2), the visual appearance of new mechanics, the wind-up motions that precede a boss’s attack, and the spatial layout of 3D scenes together with the routes already traversed (7) are all difficult to compress faithfully into text.

With basic action execution no longer the main bottleneck, these problems ultimately converge on a single direction. We believe the next core challenge for game agents is *maintaining multimodal memory* and *multimodal in-context learning*, at two timescales. At the low-frequency planning level, the agent needs to remember goals, plans, failures, and progressively accumulated game knowledge, and use them to adjust subsequent decisions. Concretely, it must preserve overarching goals across interruptions while tracking past actions and clues (1, 2); build a persistent mental map of 3D environments that recognizes revisited places, recalls traversed routes, and guides efficient exploration of new areas without external maps (7); recognize newly encountered objects and interfaces, along with their functions, after only a handful of sightings (2, 6); and reflect on prior failures to revise its strategy across attempts (3). Accumulating such experience is also what would allow the agent to move beyond following on-screen guidance toward proactive, self-directed planning over hours of play (4, 5). At the high-frequency action level, the agent needs to learn from repeated observations during play, rapidly adapting to unfamiliar rules and control dynamics through interaction (6, 8) and inferring an adversary’s behavior patterns within a few encounters, for example by mastering the attack patterns of an unfamiliar boss or recalibrating its control rhythm after the feel of control changes (8). A further challenge is to combine these capabilities with real-time interaction. A real-time game world does not wait for the agent to think: reasoning, memory retrieval, and action generation must all finish within a limited time at every step, whereas longer multimodal memory and more complex in-context learning inevitably bring greater computational cost, in direct conflict with real-time requirements. How to maintain multimodal memory and perform in-context learning without sacrificing real-time responsiveness remains an open problem. Only when an agent can continually accumulate and use multimodal experience during real-time interaction can it truly play autonomously over the long term in entirely new environments without prior knowledge.

### 9.3 Conclusion and Outlook

Lumine 2 demonstrates that a single open generalist agent, operating strictly through raw pixels and human keyboard–mouse controls, can complete the entire main storylines of modern AAA games end to end in real time and make hours of continuous progress across dozens of seen and unseen games. Beyond showing that competent real-time gameplay across diverse 3D worlds is now within reach of open models, these full-storyline playthroughs already offer immediate practical value for game development, surfacing latent runtime defects and level-design blind spots at a scale manual playtesting struggles to cover (Appendix D). Such advances in game development can in turn strengthen game agents themselves through richer, higher-quality interactive environments, and further help bootstrap the capability to generate complex virtual worlds.

Larger backbone models, broader pretraining data, richer reasoning data, and reinforcement learning will continue to push these capabilities further. Yet our long-horizon evaluations also expose a fundamental

ceiling that current methods and frameworks cannot resolve through scaling alone: human-level, long-horizon, dynamic multimodal memory and learning during real-time interaction. This challenge has long loomed as a cloud on the horizon, yet remained difficult to study systematically because prior agents were held back by low-level control bottlenecks and lacked a capable foundation model that could support hours of coherent play across complex environments efficiently.

By openly releasing Lumine 2’s gameplay dataset, model weights, training recipe, and real-time inference framework, we aim to remove that barrier and provide the community with a shared, deployable testbed to confront this frontier directly. We hope Lumine 2 opens the path toward multimodal intelligence living in continuous worlds.

## Ethics Statement

This work strictly adheres to the ethical standards in research involving artificial intelligence systems, human gameplay data, and virtual environments. Because Lumine 2 is openly released alongside its training data and code, we also address the additional responsibilities that accompany making these resources broadly available.

All gameplay data used in this study were collected from consenting adult participants who were compensated at fair market rates. Participants were informed that their keyboard, mouse, and screen recordings would be used solely for research on AI agents. Recordings capture only gameplay and the associated input events, excluding webcam footage, voice, and other personal activity, and every recording undergoes manual review prior to inclusion.

We release the model weights, gameplay dataset, annotations, training recipe, and inference engine to promote reproducibility, lower the barrier to research on long-horizon generalist agents, and provide a shared foundation for studying memory, planning, and control. The code and model weights are released under the Apache License 2.0, and the dataset and annotations under the Creative Commons Attribution 4.0 International License (CC BY 4.0). These licenses apply only to the materials we created. The raw gameplay footage depicts commercial games whose content remains the intellectual property of their respective developers and publishers, and any use or redistribution of these recordings may additionally be subject to each publisher’s end-user license agreement and intellectual property guidelines. We will respond promptly to removal requests from rights holders.

Responsible deployment of the released system also requires safeguarding the host computer. Because Lumine 2 acts through operating-system-level keyboard and mouse events rather than a game-specific API, its actions are not confined to the game window. Erroneous or unexpected outputs, such as clicks outside the game, unintended key combinations, or interactions with system dialogs, can reach other applications or the operating system itself and could, in the worst case, modify or delete files, alter system settings, or otherwise damage the host machine. We therefore strongly recommend running Lumine 2 only in an isolated environment, such as a virtual machine or a dedicated machine with no access to personal or sensitive data, under a restricted user account and continuous human supervision capable of interrupting execution at any time.

All gameplay evaluations were limited in scale and conducted solely for research measurement, without seeking any competitive advantage, and we emphasize that our system is developed for academic research only. Lumine 2 is not intended for cheating, gaining competitive advantage, or deploying automated play at scale. We explicitly oppose any use of this technology that undermines fair play, game integrity, or player experience.

We acknowledge that the risk of misuse as game bots, cheats, or unauthorized automation tools is more concrete for Lumine 2: it completes full campaigns, progresses characters in online games, and runs in real time on a single consumer GPU through the same pixel and keyboard–mouse interface used by human players, while its open release lowers the barrier to deployment and may make automated play difficult to distinguish from human play. We hope that the openly released data and model will also support countermeasures, such as research on detecting automated play. At the same time, we recognize that automation and general intelligence represent an inevitable and transformative direction for the future, one that may not only reshape video

games—through applications such as automated game testing, accessibility, and interactive assistance—but also fundamentally influence how humans and intelligent agents coexist across digital and physical domains.

Therefore, instead of merely preventing misuse, we call for an open, collaborative dialogue within the research, developer, and player communities to explore new frameworks and governance models that balance innovation, creativity, and fairness. We believe that by working together, the community can establish shared ethical standards and technological safeguards that enable the positive and responsible evolution of intelligent agents and game development.

## Acknowledgments

We thank Chuqiao Zong, Zhiyi Lyu, Lang Feng, Xin Cheng, Yixuan Li, Qi Wei, Fuchao Yang and other NTU AMI lab members for their support with evaluation. We also thank Chao Wu for assistance with data curation. We further thank Yunhao Fang for valuable suggestions on model training. We are grateful to Desen He and Hongliang Zhang for their partial data and evaluation resource support. This work is partially supported by Shanghai Jiao Tong University through the Grant No. WL220353105.

## References

\[1\] Weihao Tan, Wentao Zhang, Xinrun Xu, Haochong Xia, Ziluo Ding, Boyu Li, Bohan Zhou, Junpeng Yue, Jiechuan Jiang, Yewen Li, et al. Cradle: Empowering foundation agents towards general computer control. *arXiv preprint* *arXiv:2403.03186*, 2024.

\[2\] Maria Abi Raad, Arun Ahuja, Catarina Barros, Frederic Besse, Andrew Bolt, Adrian Bolton, Bethanie Brownfield, Gavin Buttimore, Max Cant, Sarah Chakera, et al. Scaling instructable agents across many simulated worlds. *arXiv preprint arXiv:2404.10179*, 2024.

\[3\] Adrian Bolton, Alexander Lerchner, Alexandra Cordell, Alexandre Moufarek, Andrew Bolt, Andrew Lampinen, Anna Mitenkova, Arne Olav Hallingstad, Bojan Vujatovic, Bonnie Li, et al. SIMA 2: A generalist embodied agent for virtual worlds. *arXiv preprint arXiv:2512.04797*, 2025.

\[4\] Zihao Wang, Xujing Li, Yining Ye, Junjie Fang, Haoming Wang, Longxiang Liu, Shihao Liang, Junting Lu, Zhiyong Wu, Jiazhan Feng, et al. Game-TARS: Pretrained foundation models for scalable generalist multimodal game agents. *arXiv preprint arXiv:2510.23691*, 2025.

\[5\] Weihao Tan, Xiangyang Li, Yunhao Fang, Heyuan Yao, Shi Yan, Hao Luo, Tenglong Ao, Huihui Li, Hongbin Ren, Bairen Yi, et al. Lumine: An open recipe for building generalist agents in 3D open worlds. *arXiv preprint*

*arXiv:2511.08892*, 2025.

\[6\] Loïc Magne, Anas Awadalla, Guanzhi Wang, Yinzhen Xu, Joshua Belofsky, Fengyuan Hu, Joohwan Kim, Ludwig Schmidt, Georgia Gkioxari, Jan Kautz, et al. NitroGen: An open foundation model for generalist gaming agents. *arXiv preprint arXiv:2601.02427*, 2026.

\[7\] Yuguang Yue, Irakli Salia, Samuel Hunt, Chris Green, Wenzhe Shi, and Jonathan J Hunt. Scaling behavior cloning improves causal reasoning: An open model for real-time video game playing. *arXiv preprint arXiv:2601.04575*, 2026.

\[8\] Run Luo, Kuan Zhang, Qi Deng, Yukun Chen, Zhihao Yang, Yufei Zhang, Renrong Hu, Yi Zhang, Guiyu Ma, Tianyu Fan, et al. Gamer: A generalist vision-language-action foundation model for long-horizon real-time game agent. *arXiv preprint arXiv:2611.18397*, 2026.

\[9\] Qwen Team. Qwen3.5: Towards native multimodal agents, February 2026. URL https://qwen.ai/blog?id=qwen3. 5.

\[10\] Marc G Bellemare, Yavar Naddaf, Joel Veness, and Michael Bowling. The arcade learning environment: An evaluation platform for general agents. *Journal of Artificial Intelligence Research*, 47:253–279, 2013.

\[11\] Michał Kempka, Marek Wydmuch, Grzegorz Runc, Jakub Toczek, and Wojciech Jaśkowski. ViZDoom: A Doom-based AI research platform for visual reinforcement learning. In *2016 IEEE Conference on Computational* *Intelligence and Games (CIG)*, pages 1–8. IEEE, 2016.

\[12\] Sergey Karakovskiy and Julian Togelius. The Mario AI benchmark and competitions. *IEEE Transactions on* *Computational Intelligence and AI in Games*, 4(1):55–67, 2012. URL https://researcher.itu.dk/en/publications/ the-mario-ai-benchmark-and-competitions/.

\[13\] Charles Beattie, Joel Z Leibo, Denis Teplyashin, Tom Ward, Marcus Wainwright, Heinrich Küttler, Andrew Lefrancq, Simon Green, Víctor Valdés, Amir Sadik, et al. DeepMind Lab. *arXiv preprint arXiv:1612.03801*, 2016.

\[14\] Christopher Berner, Greg Brockman, Brooke Chan, Vicki Cheung, Przemysław Dębiak, Christy Dennison, David Farhi, Quirin Fischer, Shariq Hashme, Chris Hesse, et al. Dota 2 with large scale deep reinforcement learning. *arXiv preprint arXiv:1912.06680*, 2019.

\[15\] Oriol Vinyals, Igor Babuschkin, Wojciech M Czarnecki, Michaël Mathieu, Andrew Dudzik, Junyoung Chung, David H Choi, Richard Powell, Timo Ewalds, Petko Georgiev, et al. Grandmaster level in StarCraft II using multi-agent reinforcement learning. *Nature*, 575(7782):350–354, 2019.

\[16\] Peter R Wurman, Samuel Barrett, Kenta Kawamoto, James MacGlashan, Kaushik Subramanian, Thomas J Walsh, Roberto Capobianco, Alisa Devlic, Franziska Eckert, Florian Fuchs, et al. Outracing champion Gran Turismo drivers with deep reinforcement learning. *Nature*, 602(7896):223–228, 2022.

\[17\] Bowen Baker, Ilge Akkaya, Peter Zhokhov, Joost Huizinga, Jie Tang, Adrien Ecoffet, Brandon Houghton, Raul Sampedro, and Jeff Clune. Video PreTraining (VPT): Learning to act by watching unlabeled online videos. *arXiv* *preprint arXiv:2206.11795*, 2022.

\[18\] Zihao Wang, Shaofei Cai, Guanzhou Chen, Anji Liu, Xiaojian Ma, and Yitao Liang. Describe, explain, plan and select: Interactive planning with large language models enables open-world multi-task agents. *arXiv preprint* *arXiv:2302.01560*, 2023.

\[19\] Guanzhi Wang, Yuqi Xie, Yunfan Jiang, Ajay Mandlekar, Chaowei Xiao, Yuke Zhu, Linxi Fan, and Anima Anandkumar. Voyager: An open-ended embodied agent with large language models. *arXiv preprint arXiv:2305.16291*, 2023.

\[20\] Muyao Li, Zihao Wang, Kaichen He, Xiaojian Ma, and Yitao Liang. JARVIS-VLA: Post-training large-scale vision language models to play visual games with keyboards and mouse. *arXiv preprint arXiv:2503.16365*, 2025.

\[21\] Mingyu Ouyang, Yiran Wang, Siyuan Hu, Xingyilang Yin, Huiqiang Sun, Guangzhi Wang, Junfu Pu, Cheng Cheng, Honghao Chen, Ying Shan, et al. Player-1: Learning to play from synthetic experience. *arXiv preprint* *arXiv:2610.20584*, 2026.

\[22\] Kuan Zhang, Yukun Chen, Zhihao Yang, Yue Su, Xiangnan Wu, Zirong Chen, Run Luo, Jinkun Hou, Tao Tan, Yinhe Zheng, et al. Scaling in games: Continued pre-training for embodied agents in diverse virtual worlds. *arXiv* *preprint arXiv:2610.28698*, 2026.

\[23\] Haoxuan Che, Xuanhua He, Quande Liu, Cheng Jin, and Hao Chen. GameGen-X: Interactive open-world game video generation. In *International Conference on Learning Representations*, pages 37546–37593, 2025.

\[24\] Rongjin Guo, Dong Liang, Yuhao Liu, Fang Liu, Tianyu Huang, Gerhard P Hancke, and Rynson WH Lau. EgoCS-400K: An egocentric gameplay dataset for world models. *arXiv preprint arXiv:2606.18180*, 2026.

\[25\] Weiyu Ma, Zeyuan Gong, Xuhui Liu, Wenxuan Zhang, Jian Ding, Xinyu Cui, Jian Zhao, and Mohamed Elhoseiny. Esports World Model Dataset. *arXiv preprint arXiv:2610.16166*, 2026.

\[26\] Zhen Li, Zian Meng, Shuwei Shi, Wenshuo Peng, Yuwei Wu, Bo Zheng, Chuanhao Li, and Kaipeng Zhang. WildWorld: A large-scale dataset for dynamic world modeling with actions and explicit state toward generative ARPG. *arXiv preprint arXiv:2603.23497*, 2026.

\[27\] Suhwan Choi, Jaeyoon Jung, Haebin Seong, Minchan Kim, Minyeong Kim, Yongjun Cho, Yoonshik Kim, Yubeen Park, Youngjae Yu, and Yunsung Lee. D2E: Scaling vision-action pretraining on desktop data for transfer to embodied AI. *arXiv preprint arXiv:2510.05684*, 2025.

\[28\] Yiran Wang, Xingyilang Yin, Junfu Pu, Guangzhi Wang, Kaifeng Li, Mingyu Ouyang, Huiqiang Sun, Lingen Li, Cheng Cheng, Wangbo Yu, et al. GameHorizon suite: Multi-horizon data and evaluation in gameplay. *arXiv* *preprint arXiv:2609.25001*, 2026.

\[29\] Bo Li, Yuanhan Zhang, Dong Guo, Renrui Zhang, Feng Li, Hao Zhang, Kaichen Zhang, Peiyuan Zhang, Yanwei Li, Ziwei Liu, et al. LLaVA-OneVision: Easy visual task transfer. *arXiv preprint arXiv:2408.03326*, 2024.

\[30\] Yuze Zhao, Jintao Huang, Jinghan Hu, Xingjun Wang, Yunlin Mao, Daoze Zhang, Zeyinzi Jiang, Zhikai Wu, Baole Ai, Ang Wang, Wenmeng Zhou, and Yingda Chen. SWIFT: A scalable lightweight infrastructure for fine-tuning. *arXiv preprint arXiv:2408.05517*, 2024.

\[31\] Woosuk Kwon, Zhuohan Li, Siyuan Zhuang, Ying Sheng, Lianmin Zheng, Cody Hao Yu, Joseph E. Gonzalez, Hao Zhang, and Ion Stoica. Efficient memory management for large language model serving with PagedAttention. In *Proceedings of the ACM SIGOPS 29th Symposium on Operating Systems Principles*, 2023.

\[32\] Lianmin Zheng, Liangsheng Yin, Zhiqiang Xie, Chuyue Sun, Jeff Huang, Cody H Yu, Shiyi Cao, Christos Kozyrakis, Ion Stoica, Joseph E Gonzalez, et al. SGLang: Efficient execution of structured language model programs. *Advances in Neural Information Processing Systems*, 37:62557–62583, 2024.

## Appendix

## A

## Gameplay Dataset Analysis

This appendix complements Section 4.1 with statistics on recording length, the distribution of hours across

games, primary genres, viewpoint and presentation, and gameplay mechanics.

**A.1** **Recording Length**

Figure 17a shows the duration distribution of individual videos. The mean length is 68.6 minutes, and lengths

cluster tightly around one hour: 67.4% of videos last between 50 and 70 minutes. Overall, 72.6% of videos

last at least one hour, and these account for 79.3% of recorded hours.

**(a) Duration of 7,689 recordings** **(b) Visual and temporal diversity**

**72.6% last at least 1 h**

**59.1**

60

40

26.6

**8.4**

**4.7**

0.82

**0.22** **0.12**

Recording duration (min)

## Games Hours

Games (134) Hours

## PRIMARY VIEWPOINT

2,523 First-person 5,128 Third-person Top-down / isometric Side-view Menu interface

**VISUAL PRESENTATION\***

8,251 3D 2D-dominant 2.5D / mixed 2D–3D

**PRIMARY PACING\***

8,285 Real-time / continuous

Turn-based / decision-paced

Share of games / hours (%)

**Figure 17** Recording length and visual and temporal coverage. (a) Duration distribution of the 7,689 videos in the

gameplay dataset, in 30-minute bins; no video is shorter than 20 minutes, so the first bin spans 20–30 minutes; values

give percentages of recordings, and darker bars mark recordings of at least one hour. (b) Primary viewpoint, visual

presentation, and gameplay pacing. Within each category, the thin dark bar shows the share of 134 games and the

thick light bar shows the share of recorded hours; columns at right give game counts and rounded hours. Each

dimension assigns one category per game, so game and hour shares each sum to 100% before rounding. Asterisks

mark editorial visual and pacing classifications. Pacing follows the main combat, strategy, or progression loop: real-

time/continuous includes pausable continuous combat, while turn-based/decision-paced includes turn-based systems

and narrative progression through discrete choices.

**A.2** **Distribution Across Games**

Figure 18a ranks games by recording hours. Per-game hours are strongly right-skewed. The median game

contributes 26.1 hours (interquartile range 15.8–96.8 hours), compared with a mean of 65.6 hours. Thirty-

two games exceed 100 hours, whereas 49 have fewer than 20 hours. The four focal games, Cyberpunk 2077,

Marvel’s Spider-Man 2, Genshin Impact, and World of Warcraft, are the four most-recorded titles and

together account for 16.4% of hours, and the top 20 games hold half of all hours (50.6%). The concentration

is deliberate. Focal games receive dense coverage for evaluation and reasoning annotation, while the long tail

contributes breadth across titles.

**A.3** **Primary Genres**

Table 4 extends the genre overview in Figure 4c with video counts and the median hours per game. Hours are

more concentrated than titles. Action RPGs and action-adventure games contain the most heavily recorded

titles and together hold nearly half of all hours, whereas shooters form the largest genre by title count but

have the lowest median hours per game among genres with at least ten games.

## (a) Recording hours across games

Median 26.1 h  ·  IQR 15.8–96.8 h  ·  Gini 0.57

**4 focal games: 16.4%**

20 games hold half

of all hours

Games ranked by recording hours

## (b) Gameplay-mechanic coverage

Games (134) Hours **Games** **Hours** **Genres**

Exploration 6,475 Aimed shooting 2,950

Building / management 1,884 Melee combat 2,215 Resource / crafting 1,547 Ability combat 3,691 Tactics / planning 1,470 Stealth 3,113 Active traversal 2,276 Dialogue / choices 2,015 Driving / racing Puzzles Precision timing

Share of games / hours (%)

**Figure 18** Distribution of recording hours across games and gameplay-mechanic coverage. (a) Recording hours of each

of the 134 games, ranked in descending order (bars, left axis), and the cumulative share of all recording hours (line,

right axis). The four focal games are highlighted. (b) Title-level gameplay-mechanic labels for the 134 games. For

each mechanic, the thin dark bar shows the share of games carrying the label and the thick light bar shows the share

of recording hours; columns at right give game counts, rounded hours, and the number of primary genres in which

the mechanic occurs. Games can carry several labels, so shares do not sum to 100%. A missing label means that the

mechanic is not documented, not that it is absent, and hours include all recordings of the labeled games rather than

time spent performing the mechanic.

**Table 4** Recording statistics by primary genre, ordered by recording hours. Each game has exactly one primary genre.

*Median h/game* is the median recording hours of the games in the genre.

Primary genre Games Videos Hours Hours (%) Median h/game

Action RPG 1,926 2,397 27.3 82.1

Action & adventure 1,592 1,888 21.5 86.2

Role-playing 1,127 1,196 13.6 21.8

Shooter 1,144 1,149 13.1 17.4

Survival & crafting 8.9 26.7

Simulation 6.5 25.9

Party 2.8 122.9

Management & building 2.2 35.6

Platformer 1.3 16.1

Roguelike 0.9 13.0

Strategy 0.8 69.1

Puzzle adventure 0.7 24.1

Racing 0.4 18.0

Total 7,689 8,788 100.0 26.1

**A.4** **Viewpoint, Presentation, and Pacing**

Figure 17b assigns each game one primary viewpoint, one visual presentation, and one pacing category. First-

person and third-person games are nearly equal in number (53 and 51), but third-person games contribute

twice the hours (58.3% versus 28.7%) because they average 100.5 recording hours per game versus 47.6. 3D

presentation and real-time play dominate, covering 93.9% and 94.3% of hours, respectively.

Table 5 shows that viewpoint is not determined by genre. Ten of the 13 genres span at least two viewpoints,

and role-playing, survival-and-crafting, and simulation games each span four. Some combinations nevertheless

dominate. Shooters are almost exclusively first-person (24 of 27), whereas action RPGs and action-adventure

games are mostly third-person (30 of 41). This within-genre variation means that both camera control and

cursor-based interaction recur across genres, rather than appearing only in a single genre.

**Table 5** Number of games by primary genre and primary viewpoint. 1P: first-person; 3P: third-person; TD/Iso: top-

down or isometric; Side: side-view; Menu: menu-driven interface. A dash denotes no game in the combination.

Primary genre 1P 3P TD/Iso Side Menu Total

Action RPG – –

Action & adventure – – –

Role-playing –

Shooter – – –

Survival & crafting –

Simulation –

Party – – – –

Management & building – –

Platformer – – –

Roguelike – – –

Strategy – – – –

Puzzle adventure – –

Racing – – – –

Total

**A.5** **Gameplay Mechanics**

Figure 18b summarizes 13 overlapping mechanic labels derived from publisher descriptions, Steam community

tags, and manual review. Games carry 3.0 labels on average, and every mechanic appears in at least five

primary genres, so no mechanic is confined to a single genre.

Comparing game shares with hour shares reveals where recording depth concentrates. Ability-based combat

appears in 23.1% of games but 42.0% of hours, stealth in 20.1% of games but 35.4% of hours, and dialogue or

story choices in 12.7% of games but 22.9% of hours. Role-playing, action RPG, and action-adventure games,

which are among the most heavily recorded titles, account for 82.5%, 87.8%, and 97.3% of the hours associated

with these three mechanics, respectively. Building or management (26.1% of games, 21.4% of hours) and

resource gathering or crafting (23.1% of games, 17.6% of hours) show the opposite pattern. They are spread

across many lightly recorded games, mainly survival-and-crafting titles. Combat itself is diverse: 24 games,

with 1,575 hours, carry at least two of the melee, aimed-shooting, and ability-combat labels. Finally, 32

games, accounting for 35.1% of hours, are documented as open-world by publishers or storefronts.

## B

## Inference System Details and Roofline Audit

This appendix details the hybrid state-checkpointing mechanics, operator micro-architecture, strict Speed-of-

Light (SOL) roofline formulation, and contention ablations supporting Section 6.

**B.1** **SASH Hybrid State Mechanics and Drift Audit**

During 5 Hz play, incoming 720p observations and predicted actions

**Two-Timescale Checkpointing.**

(Ot, At) append incrementally to the lower sash. A boundary event triggers either when adaptive thinking

emits an explicit reasoning span or when the lower sash reaches 120 action turns (24 s). At the boundary

between the upper and lower sashes, the engine maintains a clean checkpoint comprising all 24 Gated DeltaNet

(GDN) recurrent state matrices, the 3-slot state buffers of the 4-tap causal convolutions, the 8-layer full-

attention KV cursors, and the multimodal rotary position (M-RoPE) offsets. When the 120-frame lower sash

clears without a new thought, a single grouped device-to-device copy restores this checkpoint, discarding all

transient action frames with zero recomputation and zero recurrent state pollution. When a reasoning turn

Ei = (Oi, Ri, Ai) occurs, the engine first rewinds to the checkpoint to shed preceding action frames, appends

Ei directly onto the upper sash, and immediately snapshots the updated checkpoint before opening a fresh

lower sash.

Once the 15-episode upper sash fills, pro-

**Upper-Sash Compaction and Asynchronous Execution.**

moting a new episode evicts the oldest episode E0. Surviving KV blocks across the 8 full-attention layers shift

leftward in a batched compaction pass while keys undergo an inverse M-RoPE rotation. Because 720p visual

frames advance fewer rotary positions than raw token counts, keys spin back by the exact M-RoPE span of

E0 while values shift unrotated; the bounded MTP draft cache trims its entries using aligned M-RoPE offsets.

Both the Blackwell paged and Hopper contiguous spin-back kernels adopt a same-thread paired-register lay-

out (d ∈\[0, 32) paired with d+32), halving global memory reads and eliminating cross-warp read-after-write

hazards without synchronization barriers. Across a 124.7K-token cache (4.01 GB read–write traffic), 8-layer

compaction and inverse rotation finish in 5.15 ms (57.9% of pin-bandwidth SOL).

To keep boundary maintenance off the control critical path, HTTP responses flush immediately upon action

completion and return compact frame-reference handles instead of raw base64 echoes (∼6.5 KiB vs. 5.59 MiB

on average), which cuts loopback IPC from 10.09 ms to 1.36 ms p50. Meanwhile, checkpoint restoration,

episode promotion, and upper-sash compaction run asynchronously on a background worker during the

200 ms client tick. Reusing cached 720p visual embeddings (bypassing image decoding and the 27-block ViT),

skipping unused vocabulary projections during replay, and inheriting the active worker’s hot CPU core affinity

reduce off-path compaction to 48.4 ms p50 / 52.5 ms p95 while preserving bit-identical state to synchronous

execution.

An offline replay audit over a 2,175-turn navigation trajectory

**Long-Horizon Distributional Fidelity.**

(45 promoted episodes, 30 upper-sash slides) isolates lower-sash reset fidelity from multi-slide recurrent drift.

Prior to upper-sash eviction (Turn 90; 4 promoted episodes and 78 cleared action turns compressing 83,380

tokens to 13,273 active tokens, an 84.1% reduction), SASH next-token logits closely match both retained-

history recomputation (cos = 0.999993, KL = 3.0 × 10−4) and the full uncompacted trajectory (cos =

0.999980, KL = 1.08 × 10−3). Across 13–30 upper-sash slides (Turns 890–2,039), turn-opening divergence

remains small (KL = 5.0×10−4to 0.047); optional periodic state refresh every 10 episodes further suppresses

20-slide divergence from KL = 2.78 × 10−4to 4.9 × 10−5for multi-hour horizons. A continuous 2,400-turn

closed-loop stress test at 5 Hz (peak 126,011 cached tokens, 14 upper-sash slides) confirms 0/2,400 action

format errors, exact cache-cursor invariants, and zero post-warmup kernel compilations, maintaining 138.8 ms

p50 / 171.6 ms p95 on action turns and 380.7 ms p50 on reasoning turns (82.6 mean tokens at 4.53 ms/token).

**B.2** **Operator Micro-Architecture and Speed-of-Light Formulation**

Unlike multi-tenant continuous-batching engines,

**Single-Session Streaming and Zero-JIT Warmup.**

our runtime keeps session history resident on GPU while overlapping next-frame network streaming and

off-lock CPU image preprocessing (1.3 ms p50 in-lock preparation) with execution of the current six-slice

(200 ms) action chunk. Warm turns prefill only the new frame and chat framing (T=892 tokens), while the

MTP draft cache maintains a bounded local window (∼3.5K–6.1K tokens covering task instructions, the

upper-sash tail, and the current turn) rather than full 128K history. At startup, the engine pre-compiles an

orthogonal matrix of ∼230 kernel specializations spanning ViT grids, aligned and unaligned prefill lengths,

speculative epilogues, and compaction buckets, eliminating runtime JIT tail spikes entirely.

Standard T=1 decoding requires 20.4

**Chained** T=4 **Speculation and Device-Resident Sampling.**

serial passes per action turn (400.9 ms in our graphed T=1 BF16 baseline). Chaining Lumine 2’s post-norm

MTP head to propose three draft tokens and verify four positions per pass collapses 123K action decoding to

6.51 steps (3.14 accepted tokens/step; 95.9%, 81.1%, and 57.1% acceptance across Hops 1–3). Phase-specific

draft shortlists cut projection traffic substantially. Valid action tokens form a small, closed set, consisting

mostly of key names and numbers, so action drafting projects onto a 4,096-token shortlist (16.8 MB vs.

1,017.1 MB full vocabulary, 47 µs in FP8). Reasoning needs broader lexical coverage and drafts over a 65,536-

token shortlist with 2-hop speculation and a fused 0.75 proposal temperature (improving per-token reasoning

decode speed by 12.3% over 3-hop drafting). Within a reasoning turn, the draft head uses the 64K shortlist

while the model reasons and switches to the 4K shortlist as soon as the action segment begins. Opting into

a sparse 473-token grammar-constrained target head further trims L2-cold action decode by 0.81 ms/step (to

9.74 ms/step, or 154.8 ms end-to-end).

Inside captured CUDA graphs, a register-resident phase tracker switches sampling parameters across thought

boundaries (T=1.0; zero-sort action top-p=1.0; BF16 radix reasoning top-p=0.95 with parallel Gumbel-max

verification over all 248,320 tokens) while an atomic six-slot syntax automaton masks invalid action transitions.

Four-position GDN and causal-convolution kernels record intermediate slot states so rejected draft suffixes

roll back across all 24 recurrent layers in a single 111 µs copy; if semantic range validation fails after a valid

thought, the engine rewinds to decode start, replays the closed thought once, and resamples only the action

suffix. Wider tree speculation (T=8, 16) proves counter-productive on hybrid backbones: branching 51.5 MB

of 24-layer GDN state across 7–15 edges adds 89.1–186.4 ms per pass, leaving fused tree decoding 1.11×

slower per token than linear T=4 chaining.

Quantizing ViT, LLM, and MTP linear

**Architecture-Aware FP8 Backends and Lock-Free** TP=2.

layers to FP8 alongside 8-layer FP8 E4M3 KV caches reduces single-GPU PyTorch peak allocated memory

from 22.4 GB to 14.1 GB on RTX 5090 D v2 (23.13 to 13.60 GiB in the full-vocabulary audit below) and from

23.7 GB to 14.2 GB on H100 NVL (17.67 GiB / 19.0 GB total nvidia-smi process memory including caching-

allocator and workspace overhead); sharding across two H100s (TP=2) further lowers 123K peak allocated

memory to 9.0 GB per GPU (Rank 0: 9.02 GB including ViT; Rank 1: 8.88 GB; plus 36 MB of raw NVLink

IPC buffers). Beneath a shared scheduling layer, hardware-specific backends dispatch architecture-native

kernels:

• **Consumer Blackwell (RTX 5090 D v2):** Warp-specialized paged FP8 TMA split-KV prefill attention reaches 33.49 ms at 123K (80.0% compute SOL), paired with single-pass paged FP8 T=4 decode attention at 2.11 ms/step (71.1% bandwidth SOL).

• **Datacenter Hopper (H100 NVL):** Wave-aligned contiguous FP8 KV layouts pair native TMA WGMMA prefill and FlashAttention-3 ViT with Split-K FP8 decode epilogues. For two-GPU deployment (TP=2), custom 1-shot NVLink P2P AllReduce kernels fuse residual RMSNorm and dynamic FP8 quantization directly over IPC memory slabs with acquire/release ordering inside full-step CUDA graphs.

Across both tiers, fused kernels combine ViT QKV–RoPE and GELU–FP8 epilogues, fold grouped-value ex-

pansion into GDN prefill preprocessing, and drive bandwidth-bound T=4 decode projections to 7.81 ms/step

on RTX 5090 (83.1% of pin-bandwidth SOL across 8.72 GB of weights).

Section 6.2 (Fig-

**Reconciling Controlled Matched Benchmarks with Roofline and Live Traces.**

ures 7 and 8) evaluates all three hardware tiers on a controlled snapshot-rewind suite matched to exactly 20

action tokens (65 total tokens for reasoning) starting from an ungraphed eager T=1 BF16 baseline (745.0 ms

on RTX 5090; 552.3 ms on H100), with the sparse 473-token grammar head enabled, uniform PyTorch peak

allocated memory at 123K inference in decimal GB across all rows, and an explicit host/runtime compo-

nent capturing CPU-side 720p JPEG decoding, bicubic resizing, host-to-device transfer, tokenization/detok-

enization, and Python request orchestration outside GPU prefill and decode kernels (155.5 ms / 14.1 GB on

RTX 5090; 99.5 ms / 14.2 GB on 1×H100; 72.8 ms / 9.0 GB per GPU on 2×H100, excluding 36 MB of raw

NVLink IPC buffers; nvidia-smi process totals are 19.0 GB on 1×H100 and 11.2 GB/GPU on 2×H100 includ-

ing peer-map CUDA context, with TP=2 prefill calibrated to the dedicated full-clock EPYC 9654 host). In

contrast, Figure 19 and Table 6 report the earlier strict L2-cold roofline audit on RTX 5090 starting from a

graphed T=1 BF16 baseline (590.8 ms, 400.9 ms decode, 3.69× speedup) and using the full 248K vocabulary

head (160.03 ms at 6.51 steps/turn; opt-in sparse grammar trims this to 154.8 ms), while Table 7 preserves

that graphed BF16 baseline alongside natural-length live gameplay traces (13.0–20.4 natural action tokens,

GiB memory footprints; nvidia-smi process GiB on H100 NVL) across 30 fps Genshin Impact co-running and

live Cyberpunk 2077 replay.

We evaluate L2-cold operator efficiency on an

**Strict Algorithmic Speed-of-Light Formulation.**

NVIDIA RTX 5090 D v2 (GB202, 170 SMs, 96 MiB L2, 384-bit 24 GB GDDR7 at 28 Gbps = 1,344 GB/s pin

bandwidth) against theoretical hardware ceilings:

 Falg Balg

TSOL = max , TFLOPSspec BWpin

 %SOL =TSOL ,

(1) ,

Tmeas

**(a) Progression & Single-GPU 30 fps Co-Run**

≥115K Deep Mean

Prefill

Decode

Host / Evict

SASH Live (5.1 st)

**590.8**

600

Prefill FP8 GEMMs (T=892)

## Live Game Co-Run

Prefill Split-KV Attn (14.4 TF)

**(Genshin, 30 fps)**

**E2E Decode Step (10.83 GB)**

**416.1**

**Full E2E Turn (T=892 + 6.5x step)**

**184.9** **(≥115K,**

**6.6 st, 79%≤200)**

Decode Paged Attn (2.01 GB KV)

**166.4**

**(≥115K,**

Paged Eviction (4.01 GB R+W)

**218.3**

**5.1 st)**

**200 ms Budget**

**160.0**

ViT CUDA Graph (1280x720)

**71.7%**

## SOL

Decode GDN + Sampler

100

**136.4**

**99.6%**

**167.2**

**89.4%**

**≤200**

Prefill GDN + Norms (24x)

**≤200**

R0 Eager

R1 Graph

R2 FP8

R3-SOL

R3+FIFO

R3+SASH

(Idle)

(Idle)

(Idle)

(123K)

+Game

+Game

**(b) 123K Algorithmic Roofline (% SOL)**

**100% Theoretical SOL (FP32-acc)**

86.6% (27.7/23.9 ms)

80.0% (33.5/26.8 ms)

**77.8% (10.4/8.1 ms)**

**71.7% (160.0/114.7 ms)**

71.1% (2.11/1.50 ms)

57.9% (5.15/2.98 ms)

51.4% (21.9/11.3 ms)

24.4% (0.31/0.07 ms)

3.0% (8.71/0.26 ms)

Theoretical Efficiency (% SOL)

**Figure 19** Theoretical Speed-of-Light (SOL) and single-GPU co-running analysis on RTX 5090 D v2 (1,344 GB/s pin

BW; 537.9 TFLOPS FP8 / 269.0 TFLOPS BF16 FP32-acc ceilings; 1280 × 720, T=892 prefill tokens, 6.51 steps/turn

at kv=122,880). (a) Progression from graphed T=1 BF16 (590.8 ms) to standalone R3-SOL FP8 (160.0 ms, 71.7%

SOL) and live 30 fps Genshin Impact co-running under 135-frame FIFO vs. SASH. (b) Module-level L2-cold roofline

efficiency.

**Table 6** Strict algorithmic L2-cold roofline breakdown for R3-SOL FP8 at kv = 122,880 (1280 × 720 input, T=892

prefill tokens, 6.51 T=4 steps/turn, full-vocabulary head) on RTX 5090 D v2 (1,344 GB/s pin BW). Opt-in sparse

473-token grammar projection trims decode traffic to 9.81 GB/step (9.74 ms/step, 154.8 ms full turn). Datacenter

H100 NVL latencies appear in Table 7.

Pipeline stage / module Measured (ms) Algorithmic SOL (ms) % SOL (limiting resource)

ViT CUDA graph (1280 × 720, 21.94 11.29 51.4% (1.55 TF BF16 + 2.96 TF FP8)

27 blocks)

LLM prefill FP8 GEMMs 27.67 23.95 86.6% (12.48 TF + 1.02 GB)

(T=892 + lm\_head)

LLM prefill FP8 TMA split-KV 33.49 26.81 80.0% (FP8 tensor cores, 14.42 TF)

attn (8×, 123K)

LLM prefill GDN & 8.71 0.26 3.0% (launch / L2 epilogues)

non-GEMM (24×, residual)

**End-to-end prefill (ViT + LLM;** **92.60** **62.31** **67.3%**

**69.87 ms LLM)**

Decode step FP8 GEMMs (T=4 7.81 6.48 83.1% (8.72 GB weights)

+ 3×MTP)

Decode step paged FP8 attn 2.11 1.50 71.1% (2.01 GB FP8 KV read BW)

(8×, 123K)

Decode step non-GEMM & 0.31 0.07 24.4% (0.10 GB GDN state R+W)

spec. sampler

**End-to-end decode step (**T=4) **10.36** **8.06** **77.8%** (1,045 GB/s pin BW)

**End-to-end turn (**+6.51 **spec.** **160.03** **114.74** **71.7%** (54.4% vs. FP16-acc)

**steps)**

SASH paged eviction + 5.15 2.98 57.9% (4.01 GB R+W)

M-RoPE spin-back (124.7K)

**Table 7** Natural-length live-trace and full-vocabulary 123K optimization progression (1280×720, T=892 prefill tokens)

across local RTX 5090 D v2 (24 GB) and remote H100 NVL (TP=1, TP=2) tiers, complementing the matched 20-

token controlled ladder in Figure 7. Deployed columns report live action turns (All / ≥115K Deep) under 30 fps

Genshin Impact co-running on RTX 5090 and live Cyberpunk 2077 replay on H100 NVL.

Configuration Standalone (ms) % SOL (SOL ms) Deployed All / Deep (ms) Peak VRAM (GiB)

R0-graph: Graphed

BF16 T=1 baseline

(20.41 st)

590.8 – – 23.13

R1: CUDA graphs +

fusions + T=4 MTP

(6.85 st)

416.1 – – 22.32

R2: FP8 GEMMs + 4K

draft + BF16 attn∗

218.3 – 213.2 / 254.3 15.68

(6.51 st)

**160.0** **71.7%** (114.7) **13.60**

R3-SOL FP8: Full fused 167.2 / 184.9

stack, 135-frame FIFO∗

**160.0** **71.7%** (114.7) **136.4** / **166.4** **13.60**

R3-SOL FP8 + SASH:

Full fused stack +

SASH†

H100 NVL (TP=1):

Shared stack + H100

kernels‡

86.2 – 81.0 / 92.4 (+7.3 ms net.) 17.67

**61.5** **65.0** / **65.9** (+7.3 ms net.) **10.61**/GPU –

H100 NVL (TP=2):

Shared stack + 2-GPU

TP2‡

∗61-task FIFO suite (82.0K mean KV; steady-state \> 135-turn play pins at 124.6K with 185.0 ms raw / 184.0 ms at 6.51 steps/turn, 78.9% ≤200 ms).†2,541-turn live navigation rollout (5.06 steps/turn, 41.4K mean KV; 151.3 / 182.6 ms

normalized to 6.51 steps/turn, 99.6% ≤200 ms).‡H100 NVL 123K standalone (n=30/rung, 4.0 steps; nvidia-smi process GiB, corresponding to 13.21 GiB / 14.2 GB PyTorch allocated on TP=1 and 8.40 GiB / 9.0 GB max per GPU on TP=2) and live

Cyberpunk 2077 replay (TP=1: N=11,786 action / 209 reasoning; TP=2: N=3,167 action / 75 reasoning, 34.3 ms p50 off-path compaction).

counting only mandatory algorithmic FLOPs Falg and weight/KV/state bytes Balg. Accounting for GeForce

Blackwell’s half-rate FP32-accumulate Tensor Core throughput at 3.09 GHz boost (269.0 TFLOPS BF16,

537.9 TFLOPS FP8; empirical streaming peaks: 1,257.2 GB/s, 226.9 TFLOPS BF16, 496.0 TFLOPS FP8),

Figure 19 and Table 6 show that standalone 123K turn latency drops 3.69× from 590.8 ms (graphed T=1

BF16) to 160.03 ms (R3-SOL FP8), achieving **71.7%** of the 114.74 ms theoretical SOL floor (67.3% on prefill;

77.8% on decode at 1,045 GB/s effective bandwidth).

**B.3** **Co-Running Contention and Step-Normalized Ablations**

Co-running 30 fps Genshin Impact on the same

**Isolating Context Compaction from Output Length.**

RTX 5090 D v2 adds +11.9% to 123K prefill (92.6 →103.6 ms) and +14.9% to step-matched turn latency

(160.0 →183.8 ms) due to L2/GDDR7 contention. Comparing FIFO against SASH on identical binaries

(Table 7) separates generation length from KV footprint: (i) above 115K tokens, both policies lie on the

same hardware curve once normalized to 6.51 steps/turn (183.8 vs. 182.6 ms), showing that the 18.5 ms raw

gap (184.9 vs. 166.4 ms) comes from shorter action bursts (5.09 vs. 6.60 steps); (ii) across long episodes

(\> 135 turns), FIFO pins at 124.6K tokens (184.0 ms step-matched, 78.9% ≤200 ms), whereas SASH’s 120-

frame sawtooth resets hold active context at 41.4K mean tokens, saving 32.7 ms at matched step counts

(184.0 →151.3 ms: 24.4 ms in prefill plus ∼8 ms in decode attention) and achieving 136.4 ms raw mean

/ 186.9 ms p99 (99.6% ≤200 ms). Because live SASH play rarely accumulates ≥115K tokens (n=1 native

reasoning turn in the 2,541-turn trace), calibrating 19 snapshot-rewind 122K turns against the measured 30 fps

co-running offset yields a co-running reasoning latency of 474.6 ms mean (409.5–486.9 ms IQR), consistent

with the +15% contention overhead above the standalone 123K curve in the RTX 5090 panel of Figure 8.

When offloading inference from an RTX 3060

**Client–Server Network Breakdown on Remote H100.**

game client to a remote H100 NVL server, eliminating local rendering contention yields 123K action la-

tency of 99.5 ms (TP=1) and 72.8 ms (TP=2) at matched 20-token budgets (86.2 ms and 61.5 ms on natural

13-token standalone turns; 81.0–92.4 ms on TP=1 and 65.0–65.9 ms on TP=2 in live Cyberpunk 2077 re-

play), while end-to-end network overhead averages just 7.30 ms (6.70 ms p50, 9.55 ms p95; comprising 3.96 ms

for 212.5 KiB 720p JPEG upload, 1.17 ms bare network RTT, and HTTP/JSON framing with \< 10.6 KiB

response payloads).

## C

**Detailed Analysis of Capability Scaling during Continual Pretraining**

This appendix supplements Section 7 with per-condition breakdowns and process measures for each of the

five capabilities. Appendices C.1–C.5 cover the checkpoint series of Section 7.1, one capability each. Table 8

lists the exact primary metrics behind Figure 10b.

**Table 8** Primary metrics by checkpoint. Melee reports wins over valid fights against five bosses; shooting reports

kills per minute, pooled over 5 runs; GUI reports successes over 25 episodes; navigation and driving report 5-episode

means, with arrivals at the navigation goal in parentheses.

Shooting (kills/min)

Steps Epochs Melee Single Multi GUI Navigation Driving

0.03 1/25 (4%) 0.1 0.3 3/25 (12%) 9.3% (0/5) 3.3% 0.05 5/25 (20%) 0.2 1.7 8/25 (32%) 15.5% (0/5) 5.8% 0.12 11/25 (44%) 0.5 1.1 12/25 (48%) 19.4% (0/5) 4.8% 1k 0.25 10/25 (40%) 0.5 2.1 10/25 (40%) 15.3% (0/5) 7.8% 2k 0.5 15/25 (60%) 2.0 7.7 13/25 (52%) 33.4% (1/5) 8.6% 4k 12/25 (48%) 3.4 9.6 8/25 (32%) 40.4% (0/5) 21.2% 8k 22/25 (88%) 2.9 10.9 14/25 (56%) 58.8% (1/5) 18.1%

12k 17/25 (68%) 6.8 21.3 18/25 (72%) 67.4% (1/5) 23.3%

**C.1** **Melee Combat**

**(a) Wins / valid fights per boss**

## (b) Attack and dodge

2.0

Attack

Baw-Li-

1/5 4/5 5/5 5/5 5/5 5/5 5/5 5/5

Guhh-Lang

Dodge

1.5

0/5 0/5 2/5 1/5 3/5 2/5 5/5 3/5

Lingxuzi

0/5 1/5 1/5 0/5 4/5 2/5 5/5 5/5

1.0

Guangzhi

0/5 0/5 3/5 4/5 2/5 3/5 4/5 3/5

Guangmou

0.5

Wandering

0/5 0/5 0/5 0/5 1/5 0/5 3/5 1/5

Wight

0.0

100 200 500 1k 2k 4k 8k 12k

Training steps

Training steps

## (c) Spells

## (d) Healing

**(e) Below 25% health**

Training steps

Training steps

Training steps

**Figure 20** Melee breakdown in Black Myth: Wukong. (a) Wins over valid fights for each boss and checkpoint; bosses

are listed in the order of Section 7, and the dashed line marks the end of the first epoch. (b–e) Process measures per

checkpoint: presses of the attack, dodge, spell, and healing keys, and the share of fight time the player spends below

25% health. Each point is the median across the five bosses of per-boss medians over valid fights. Key presses are

acknowledged key-down events, and a held key counts once.

Pooled over all eight checkpoints, the bosses differ widely in

**Per-boss breakdown and process details.**

difficulty (Figure 20a): Baw-Li-Guhh-Lang (35/40 wins), Guangmou (19/40), Guangzhi (18/40), Lingxuzi

(16/40), and Wandering Wight (5/40). Beyond the attack, dodge, and heal rates discussed in Section 7.1,

Figure 20c and e and the fight logs show three further trends. Time spent below 25% health falls from 33%

at 100 steps (where the agent never dodges in 10 of 25 fights and heals in only 8) to 21% at 200 steps and

8.0% at 2k, rises again to 17% at 4k, reaches its minimum of 6.3% at 8k, and rises to 11.2% at 12k, mirroring

the swings in attack rate. Median boss health removed in losses rises from 6% at 200 steps to 51% at 2k and

65–66% at 8k and 12k. Spell casting stays low throughout (≤1.6 presses per minute). Per-boss logs confirm

that the 4k–8k–12k swing holds within every boss. From 4k to 8k, the attack rate rises against all five bosses

(e.g., from 22 to 77 per minute against Lingxuzi, 12 to 60 against Guangzhi, and 23 to 71 against Wandering

Wight), and time at low health drops against all five. At 12k, attacks fall against all five bosses, heals drop

against the two most heal-intensive bosses (Lingxuzi: 5 vs. 10 per fight; Guangmou: 7 vs. 10), and time at

low health climbs to 13% against Lingxuzi and 21% against Wandering Wight.

**C.2** **Shooting**

**Table 9** Shooting breakdown in Counter-Strike 2 Aim Botz. Kills are means over 5 runs (capped at 100); time to 100

kills is the median over runs that reached the cap. Fire and damage are event counts per effective minute, pooled

over the 5 runs, and damage/fire is their ratio.

Single-target Multi-target

Steps Kills Fire/min Dmg/fire Dmg/min Kills 100 kills Time (s) Fire/min Dmg/fire Dmg/min

0.8 0.04% 0.2 3.0 0/5 – 0.3% 1.8 1.6 0.13% 0.4 16.6 0/5 – 1.3% 6.1 4.6 2.2% 1.8 10.6 0/5 – 7.3% 4.0 1k 4.8 0.9% 1.9 20.6 0/5 – 3.3% 9.5 2k 20.2 1.4% 7.4 74.0 1/5 5.0% 31.1 4k 34.2 7.5% 9.9 88.2 2/5 17.6% 34.7 8k 28.8 3.7% 9.9 95.6 4/5 9.5% 38.4

12k 67.4 18.2% 23.3 100.0 5/5 31.4% 80.2

Table 9 decomposes the kill-rate trends of Section 7.1 into fire rate, damage per

**Event-level breakdown.**

fire, and time to the 100-kill cap in both settings. At 100 steps, the ten runs of both settings fire 59,698

times in total but deal damage only 104 times (0.04% of single-target and 0.3% of multi-target shots) and

kill 19 bots. Between 4k and 12k, the single-target fire rate stays nearly constant (133 vs. 128 per minute)

while damage per fire rises from 7.5% to 18.2%, lifting damage per minute from 9.9 to 23.3 (and from 34.7

to 80.2 in the multi-target setting). Across 2k–12k in the multi-target setting, kills per damage event stay at

0.25–0.28, so higher kill rates come from landing more of the shots fired rather than from more lethal hits.

**C.3** **GUI Operation**

**(a) Successes / 5 per target**

Select quest

Expand

completed

Resume game

Open settings

20

0 0 0 0 3 0 1 5

Inspect sword

1k 2k 4k 8k 12k

Training steps

## (b) Reaching vs. completing

## (c) First-click accuracy

Cursor reached target

Success | reached

Training steps

Training steps

**Figure 21** GUI breakdown in The Witcher 3. (a) Successes out of 5 episodes for each target and checkpoint; the

dashed line marks the end of the first epoch. (b) Share of the 25 episodes in which the cursor entered the target box,

and share of those episodes that ended in success. (c) Share of episodes whose first complete click (press and release)

lands inside the target box, among episodes with an evaluable click. Error bars are 95% Wilson intervals.

Figure 21a shows wide variation across the five menu

**Per-target breakdown and click precision.**

targets. Resuming the game succeeds 1–4/5 at every checkpoint, often by leaving the pause menu with the

keyboard rather than clicking the button, and opening settings never exceeds 2/5. Pooled over 8k–12k vs.

100–4k, every target improves (32/50 vs. 54/150 overall), with the largest gains on hovering over the silver

sword (6/10 vs. 3/30) and expanding completed quests (9/10 vs. 14/30), and 12k solves three of the five

targets in all five episodes. Complementing the reach and completion breakdown in Figure 21b, the median

closest cursor distance to the target is 105 pixels at 100 steps, and first-click accuracy (Figure 21c) rises from

20 of 77 evaluable episodes over 100–4k to 13 of 27 over 8k–12k.

**C.4** **Navigation**

## (a) Episode outcomes

## (b) When falls occur

Within 60 s After 60 s

Training steps

Training steps

Arrived Fatal fall Time limit Left navigation

## (c) Movement speed

## (d) Stationary

Training steps

Training steps

**Figure 22** Navigation breakdown in The Witcher 3 (5 episodes per checkpoint). (a) How each episode ends: arriving

at the goal, a fatal fall, the 300-second limit, or leaving the navigation state. (b) Number of fatal falls in the first

60 s of the episode and later. (c) Mean horizontal movement speed in world units per second. (d) Share of time spent

stationary.

The route descends about 42 world units from elevated ground to

**Episode outcomes and fall timing.**

the harbor, so the agent must find a safe way down. Figure 22a–d details episode outcomes and movement

dynamics. Across all checkpoints, only three episodes reach the goal (one each at 2k in 191 s, 8k in 120 s,

and 12k in 292 s), and one 8k episode leaves the navigation state 39 units from the goal. Falls concentrate

on the initial descent: 13 of the 19 fatal falls (68%) happen within the first 60 s (median 40 s; Figure 22b).

Stationary time drops from 65% at 100 steps to 15% at 4k as the agent moves faster, then rises back to 37%

at 12k along with its slower, fall-free movement (Figure 22d).

**C.5** **Driving**

Figure 23a shows that stalls cluster at two track gates.

**Stall points and trajectory decomposition.**

Six episodes (two each at 100 and 200 steps, and one each at 2k and 4k) stop advancing at the 280 m bend,

and three of the ten episodes at 8k and 12k stall at a second gate near 960 m. The median furthest in-order

point grows only from 860 m at 4k to 960 m at 12k, and the best episode, at 12k, covers 33% of the lap

(about 1,340 m). Stationary time falls from 68% at 100 steps to 24% at 4k and sits at 34–36% at 8k–12k

(Figure 23c).

To separate forward progress from wrong-way and off-route movement, we continuously match each trajectory

position (resampled roughly every 6 m, so track resets are undetected) to the nearest point along the 4,080 m

human reference lap; positions over 30 m away count as off-route. The resulting forward distance agrees with

route coverage within a few percent (e.g., 1,309 m vs. 1,342 m on the best 12k run). This is the forward

progress reported in Section 7.1: its mean per episode rises from 120 m at 100 steps to 840 m at 4k and

930 m at 12k. It differs from the distance furthest from the start in Table 3, which is a straight-line distance.

Off-route driving is rare (at most 67 m per episode), and only two of the 40 episodes drive the wrong way:

the fastest 4k run described in Section 7.1 and one 2k run (300 m at the start).

## (a) Where episodes stall

## (b) Speed

Training steps

Passed 960 m Stalled at 960 m gate Stalled at 280 m gate Stalled elsewhere

## (c) Stationary

Training steps

Training steps

**Figure 23** Driving breakdown in Forza Horizon 5 (5 episodes per checkpoint). (a) Where each episode stops advancing

in order along the reference lap: at one of two gates, near 280 m and 960 m, where many episodes stall; past 960 m;

or elsewhere. (b) Mean speed, averaged over the 5 episodes. (c) Share of time the car is stationary.

## D

## Potential Applications in Game Development

During long-horizon autonomous evaluation, playing continuously through full storylines brings the agent

into contact with a wide variety of scenes and complex state transitions. This process not only probes the

boundaries of the agent’s own capabilities, but also naturally exposes issues on the game side. Beyond combat

bottlenecks, we observe that stalls and interrupted runs often stem from two external factors: technical

defects and runtime anomalies in the games themselves, and missing or misleading quest guidance. These

observations highlight the significant potential of long-horizon game agents in game development, particularly

for automated game testing and level-design diagnosis.

**D.1** **Game Bugs and Runtime Anomalies**

Across our long-horizon runs in Cyberpunk 2077, Phantom Liberty, and Marvel’s Spider-Man 2, aside from

network fluctuations, issues within the games themselves repeatedly interrupted execution or blocked progress.

Such issues noticeably impeded our evaluation and would likewise significantly degrade the experience of

human players. These anomalies included rendering failures (such as a complete loss of scene lighting that

turned the screen pitch-black, causing the agent to fall to its death repeatedly), application crashes, and faulty

checkpoint or respawn placement (for example, reloading the latest checkpoint after death only to spawn in

mid-air and repeatedly fall to death, or respawning directly in front of a landmine whose tripwire was not

visible). We also observed logic and physics defects that hindered main story progression: in Cyberpunk 2077,

the boss Sandayu Oda entered stealth, failed to uncloak even when struck, and then fled, preventing the fight

from continuing normally; in Marvel’s Spider-Man 2, the character clipped through geometry multiple times,

becoming trapped in environment crevices or inside object models and unable to move.

**D.2** **Missing and Misleading Quest Guidance**

Another common cause of stalls is unclear level guidance, a class of design issues that often troubles human

players as well. In Dragon Sword: Awakening, early-game quest guidance is clear and the agent advances

easily. During the quest “An Ancient Puzzle: Find the Unidentified Part,” however, the golden main-quest

marker remains fixed on the final delivery point up on the mountain without indicating the search area for

the part. The surrounding mountainside contains numerous puzzle elements and enemies, whereas the target

part actually lies inside a distant hillside cave, where a gear-shaped object on the cave floor is marked only

with a tiny white arrow rather than the golden arrow conventionally used for main quests. While exploring,

the agent located the cave and defeated all enemies inside, yet overlooked the part because it failed to

recognize the object’s connection to the quest objective. This segment can just as easily confuse human

players, indicating clear room to improve the guidance design.

Similar issues appear in Honor of Kings: World. During the early tutorial quest “Hidden World: Proceed to

the Upper Area,” the path leading upward is a “broken staircase,” and pressing F to interact with it displays

only the prompt “Huge claw marks cover this area; the stairs are broken.” This message readily misleads

players into assuming the route is impassable and searching for another way. The agent remained stuck here

for an hour, turning back each time it saw the prompt, until it finally tried jumping straight across and

cleared the gap. Similarly, in the quest “Rebirth of Creation: Destroy the Upper Weak Point,” the player

controls Luban No. 7 against a mechanical tower at the center of a plaza whose top-mounted weapon attacks

continuously. Following the quest prompt, a player naturally attacks the circular blue glass panel on the

upper section of the tower; yet shattering it produces no quest progress while the tower continues to attack.

Lumine 2 remained stalled here for an extended period and ultimately failed to pass, because completing the

quest actually also requires destroying two circular blue glass panels on the lower section of the tower, which

directly contradicts the instruction to “destroy the upper weak point.” Such contradictions between quest

guidance and actual completion conditions make it hard for players to identify the correct solution; we even

saw a human player leave an in-game message in the scene complaining that it “took half an hour to clear.”

Taken together, these cases show that long-horizon autonomous playthroughs of complete storylines can

thoroughly cover scene combinations and state branches that manual playtesting struggles to exhaust. On

the one hand, continuous autonomous play helps consistently trigger and expose latent software defects and

edge-case anomalies; on the other hand, the points where an agent gets stuck on quest guidance closely align

with genuine player pain points. Integrating such agents into game development workflows therefore opens a

practical avenue for uncovering blind spots in level design and conducting large-scale automated game testing

and player-experience evaluation.

## E

## System Prompts

Lumine 2 is conditioned on a system prompt that specifies the observation and action timing, the action

output format, the set of valid key names, and the game-specific context. The prompt is available in both

English and Chinese.

**Template.** The template, shown below in English and Chinese, is shared across all games and supports two

operating modes. In Instant mode, the model always outputs actions only and never reasons; this mode is used

by the continual pretraining model. In Adaptive Thinking mode, the model outputs actions by default and

precedes them with explicit reasoning only when the situation calls for it; this mode is used by the reasoning

model. The placeholders \<game\_name\>, \<key\_description\>, \<thinking\_mode\>, and \<goal\> are filled

in for each game and task, with \<thinking\_mode\> set to either Instant or Adaptive Thinking.

## English System Prompt Template

You are an experienced PC gamer, highly skilled at using the keyboard and mouse. You know the game mechanics and

pacing well, can quickly identify key information in live gameplay images based on the current objective, and can make

precise decisions.

You will receive consecutive historical images sampled at 200ms intervals and the corresponding actions that have already

been executed. Use the historical images, historical actions, current image, and current objective to plan the actions for the

next 200ms. The actions consist of 6 time steps spaced 33ms apart; each action starts at its corresponding time and lasts

33ms, until the next step begins.

You have two operating modes:

1. Instant mode

- Always output actions only.

- Do not output any reasoning.

2. Adaptive Thinking mode

- Output actions only by default.

- Output reasoning only when the current situation changes significantly, the previous strategy no longer applies, or you

need to reassess the objective or adjust your tactics.

- If the previous strategy still applies to the current situation, the objective has not changed, and the image contains no

significant new information, do not output reasoning; output actions directly.

- Even when you output reasoning, you must also output actions.

\*\*Output Format\*\*

- In Instant mode, or when no reasoning is needed in Adaptive Thinking mode:

\<|action\_start|\>dx dy wheel\<|action\_sep|\> k1 k2 k3\<|action\_sep|\> k4 k5\<|action\_sep|\> k6\<|action\_sep|\>

k7\<|action\_sep|\> k8\<|action\_sep|\> k9 k10\<|action\_end|\>

- When reasoning is necessary in Adaptive Thinking mode:

\<|thought\_start|\>reasoning content\<|thought\_end|\>\<|action\_start|\>dx dy wheel\<|action\_sep|\> k1 k2

k3\<|action\_sep|\> k4 k5\<|action\_sep|\> k6\<|action\_sep|\> k7\<|action\_sep|\> k8\<|action\_sep|\> k9 k10\<|action\_end|\>

\*\*Instructions\*\*

1. Always output keyboard and mouse actions, enclosed in the \<|action\_start|\> and \<|action\_end|\> tags.

2. In Adaptive Thinking mode, output reasoning only when necessary, enclosed in the \<|thought\_start|\> and

\<|thought\_end|\> tags.

3. Mouse movement: first provide the relative displacement dx, dy and the scroll-wheel amount wheel.

- dx\>0 means moving the mouse to the right; dx\<0 means moving it to the left.

- dy\>0 means moving the mouse down; dy\<0 means moving it up.

- wheel\>0 means scrolling the wheel up; wheel\<0 means scrolling it down.

4. Key sequence: after the mouse movement, list exactly 6 groups of keys, each corresponding to 33ms.

- Separate multiple keys in the same group with spaces.

- Separate different groups with \<|action\_sep|\>.

- If a group has no keys, leave that group empty, but retain \<|action\_sep|\>.

5. Every key name must exactly match the spelling in the "Valid Key Names" list below.

6. Output only a plain string in the required format, with no line breaks, explanations, or quotation marks.

\*\*Valid Key Names\*\*

- Mouse buttons: LB RB MB

- Number keys: Zero One Two Three Four Five Six Seven Eight Nine

- Letter keys: A B C D E F G H I J K L M N O P Q R S T U V W X Y Z

- Function keys: F1 F2 F3 F4 F5 F6 F7 F8 F9 F10 F11 F12

- Control keys: Caps Esc Alt Ctrl Shift RAlt RCtrl RShift Space Tab Backspace Enter

- Screenshot key: PrintScreen

- Editing keys: Insert Delete

- Navigation keys: Home End PageUp PageDown Left Up Right Down

- Symbol keys: ; = , - . / \` \[ \\ \] '

\*\*Key Constraints\*\*

- Alt Ctrl Shift mean left Alt, left Ctrl, and left Shift by default; RAlt RCtrl RShift mean right Alt, right Ctrl, and right

Shift, respectively.

- Use English names for number keys: output One for 1 and Two for 2; do not output 1/2/3/4 directly.

- Use LB/RB/MB for the left, right, and middle mouse buttons, respectively; do not output LMB/RMB/MMB.

- Do not output any key that is not in the valid key names list.

\*\*Current Game\*\*

\<game\_name\>

\*\*Basic Controls for the Current Game\*\*

\<key\_description\>

\*\*Operating Mode\*\*

\<thinking\_mode\>

\*\*Overall Objective\*\*

\<goal\>

\*\*Historical Reasoning\*\*

Below are up to 15 historical turns that triggered reasoning, ordered from earliest to latest. Each turn contains the image,

actions, and reasoning from that time. Intermediate frames that did not trigger reasoning and produced only actions are not

retained, so the turns may be separated by many frames and do not form a continuous history. Their information may also

be outdated and is provided for reference only.

The most recent reasoning turn represents the current plan, which should continue to be executed by default. It is followed

by consecutive execution frames spaced 200 ms apart. Use the latest image to assess the execution status of the current

plan: continue executing it if it still applies and is not yet complete; replan if it is complete or if the latest observations

indicate that it no longer applies.

## Chinese System Prompt Template

你是一名经验丰富的PC 玩家,熟练使用键盘和鼠标进行高水平操作。你熟知游戏机制和操作节奏,能够根据当前目标从实时画面

中迅速提取关键信息,并做出精准决策。

你会接收按200ms 间隔采样的连续历史画面及其对应的已执行动作。请结合历史画面、历史动作、当前画面和当前目标,规划接

下来200ms 内的操作。操作由6 个时间片组成,每个时间片间隔33ms;每步动作从对应时刻开始持续33ms,直到下一步开始。

你有两种运行模式:

1. Instant 模式

- 始终只输出动作。

- 禁止输出任何思考内容。

2. Adaptive Thinking 模式

- 默认只输出动作。

- 只有在当前局势发生明显变化、先前策略不再适用、需要重新判断目标或调整战术时,才允许输出思考内容。

- 若当前情境延续前一策略、目标未变化、画面无明显新信息,则不要输出思考内容,直接输出动作。

- 即使输出思考内容,也必须同时输出动作。

\*\*输出格式\*\*

- Instant 模式,或Adaptive Thinking 模式下无需思考时:

\<|action\_start|\>dx dy wheel\<|action\_sep|\> k1 k2 k3\<|action\_sep|\> k4 k5\<|action\_sep|\> k6\<|action\_sep|\>

k7\<|action\_sep|\> k8\<|action\_sep|\> k9 k10\<|action\_end|\>

- Adaptive Thinking 模式下确有必要思考时:

\<|thought\_start|\>思考内容\<|thought\_end|\>\<|action\_start|\>dx dy wheel\<|action\_sep|\> k1 k2 k3\<|action\_sep|\> k4

k5\<|action\_sep|\> k6\<|action\_sep|\> k7\<|action\_sep|\> k8\<|action\_sep|\> k9 k10\<|action\_end|\>

\*\*说明\*\*

1. 键鼠动作必须始终输出,并且放在\<|action\_start|\>和\<|action\_end|\>标签内。

2. Adaptive Thinking 模式下,仅当确有必要时,才允许输出思考内容,并且必须放在\<|thought\_start|\>和\<|thought\_end|\>

标签内。

3. 鼠标位移:首先给出相对位移dx, dy 以及滚轮量wheel。

- dx\>0 表示鼠标向右移动,dx\<0 表示鼠标向左移动。

- dy\>0 表示鼠标向下移动,dy\<0 表示鼠标向上移动。

- wheel\>0 表示滚轮上滚,wheel\<0 表示滚轮下滚。

4. 按键序列:鼠标位移之后,必须列出6 组按键,每组对应33ms。

- 同组内多个按键用空格分隔。

- 不同组之间用\<|action\_sep|\>分隔。

- 若某组无按键,则该组留空,但必须保留\<|action\_sep|\>。

5. 每个按键名称必须严格使用下方“合法按键名称”中的写法。

6. 只输出符合格式的纯字符串,不换行、不加解释、不加引号。

\*\*合法按键名称\*\*

- 鼠标按键: LB RB MB

- 数字键: Zero One Two Three Four Five Six Seven Eight Nine

- 字母键: A B C D E F G H I J K L M N O P Q R S T U V W X Y Z

- 功能键: F1 F2 F3 F4 F5 F6 F7 F8 F9 F10 F11 F12

- 控制键: Caps Esc Alt Ctrl Shift RAlt RCtrl RShift Space Tab Backspace Enter

- 截屏键: PrintScreen

- 编辑键: Insert Delete

- 导航键: Home End PageUp PageDown Left Up Right Down

- 符号键: ; = , - . / \` \[ \\ \] '

\*\*按键约束\*\*

- Alt Ctrl Shift 默认表示左Alt 左Ctrl 左Shift;RAlt RCtrl RShift 分别表示右Alt 右Ctrl 右Shift。

- 数字键必须用英文名:1 输出为One,2 输出为Two,禁止直接输出1/2/3/4。

- 鼠标键必须用LB/RB/MB,分别代表鼠标左键、右键和中键,禁止输出LMB/RMB/MMB。

- 禁止输出不在合法按键名称列表中的任何按键。

\*\*当前进行的游戏\*\*

\<game\_name\>

\*\*当前游戏的基础按键介绍\*\*

\<key\_description\>

\*\*运行模式\*\*

\<thinking\_mode\>

\*\*总体目标\*\*

\<goal\>

\*\*历史思考\*\*

下面依次提供最多15 轮曾触发思考的历史记录,按时间从早到晚排列。每轮包含当时的图片、动作和思考过程。未触发思考、仅

输出动作的中间帧不会保留,因此各轮之间可能相隔多帧,并非连续历史;其中的信息也可能已经过时,仅供参考。

最后一轮思考代表当前计划,默认延续执行。其后为连续执行帧,相邻帧间隔200 ms。结合最新画面判断当前计划的执行状态:

若仍适用且未完成,则继续执行;若已完成,或最新观察表明计划不再适用,则重新规划。

**Example: Genshin Impact.** We show the complete English and Chinese system prompts for Genshin Impact in

Adaptive Thinking mode, with the overall objective of advancing the main storyline. The two versions are

direct translations of each other. In practice, Lumine 2 performs better with the Chinese prompt.

## English System Prompt for Genshin Impact

You are an experienced PC gamer, highly skilled at using the keyboard and mouse. You know the game mechanics and

pacing well, can quickly identify key information in live gameplay images based on the current objective, and can make

precise decisions.

You will receive consecutive historical images sampled at 200ms intervals and the corresponding actions that have already

been executed. Use the historical images, historical actions, current image, and current objective to plan the actions for the

next 200ms. The actions consist of 6 time steps spaced 33ms apart; each action starts at its corresponding time and lasts

33ms, until the next step begins.

You have two operating modes:

1. Instant mode

- Always output actions only.

- Do not output any reasoning.

2. Adaptive Thinking mode

- Output actions only by default.

- Output reasoning only when the current situation changes significantly, the previous strategy no longer applies, or you

need to reassess the objective or adjust your tactics.

- If the previous strategy still applies to the current situation, the objective has not changed, and the image contains no

significant new information, do not output reasoning; output actions directly.

- Even when you output reasoning, you must also output actions.

\*\*Output Format\*\*

- In Instant mode, or when no reasoning is needed in Adaptive Thinking mode:

\<|action\_start|\>dx dy wheel\<|action\_sep|\> k1 k2 k3\<|action\_sep|\> k4 k5\<|action\_sep|\> k6\<|action\_sep|\>

k7\<|action\_sep|\> k8\<|action\_sep|\> k9 k10\<|action\_end|\>

- When reasoning is necessary in Adaptive Thinking mode:

\<|thought\_start|\>reasoning content\<|thought\_end|\>\<|action\_start|\>dx dy wheel\<|action\_sep|\> k1 k2

k3\<|action\_sep|\> k4 k5\<|action\_sep|\> k6\<|action\_sep|\> k7\<|action\_sep|\> k8\<|action\_sep|\> k9 k10\<|action\_end|\>

\*\*Instructions\*\*

1. Always output keyboard and mouse actions, enclosed in the \<|action\_start|\> and \<|action\_end|\> tags.

2. In Adaptive Thinking mode, output reasoning only when necessary, enclosed in the \<|thought\_start|\> and

\<|thought\_end|\> tags.

3. Mouse movement: first provide the relative displacement dx, dy and the scroll-wheel amount wheel.

- dx\>0 means moving the mouse to the right; dx\<0 means moving it to the left.

- dy\>0 means moving the mouse down; dy\<0 means moving it up.

- wheel\>0 means scrolling the wheel up; wheel\<0 means scrolling it down.

4. Key sequence: after the mouse movement, list exactly 6 groups of keys, each corresponding to 33ms.

- Separate multiple keys in the same group with spaces.

- Separate different groups with \<|action\_sep|\>.

- If a group has no keys, leave that group empty, but retain \<|action\_sep|\>.

5. Every key name must exactly match the spelling in the "Valid Key Names" list below.

6. Output only a plain string in the required format, with no line breaks, explanations, or quotation marks.

\*\*Valid Key Names\*\*

- Mouse buttons: LB RB MB

- Number keys: Zero One Two Three Four Five Six Seven Eight Nine

- Letter keys: A B C D E F G H I J K L M N O P Q R S T U V W X Y Z

- Function keys: F1 F2 F3 F4 F5 F6 F7 F8 F9 F10 F11 F12

- Control keys: Caps Esc Alt Ctrl Shift RAlt RCtrl RShift Space Tab Backspace Enter

- Screenshot key: PrintScreen

- Editing keys: Insert Delete

- Navigation keys: Home End PageUp PageDown Left Up Right Down

- Symbol keys: ; = , - . / \` \[ \\ \] '

\*\*Key Constraints\*\*

- Alt Ctrl Shift mean left Alt, left Ctrl, and left Shift by default; RAlt RCtrl RShift mean right Alt, right Ctrl, and right

Shift, respectively.

- Use English names for number keys: output One for 1 and Two for 2; do not output 1/2/3/4 directly.

- Use LB/RB/MB for the left, right, and middle mouse buttons, respectively; do not output LMB/RMB/MMB.

- Do not output any key that is not in the valid key names list.

\*\*Current Game\*\*

Genshin Impact

\*\*Basic Controls for the Current Game\*\*

Basic Movement

Move forward: W

Move backward: S

Move left: A

Move right: D

Attack: LB

Sprint/Dodge: RB

Activate Elemental Sight: MB

Combat Controls

Toggle walk/run: Ctrl

Elemental Skill: E

Elemental Burst: Q

Sprint/Dodge: Shift

Jump: Space

Toggle aiming mode: R

Interaction Controls

Drop down: X

Pick up/Interact: F

Quick-use gadget: Z

Quick-switch gadget (hold): Z

Interact in specific gameplay modes: T

Start quest tracking: V

Show current quest-stage objectives (hold): V

Abort challenge: P

Party Switching

Switch to party member 1: One

Switch to party member 2: Two

Switch to party member 3: Three

Switch to party member 4: Four

Switch to party member 5: Five

Switch to the corresponding party member and use their Elemental Burst: Alt + One or Alt + Two or Alt + Three or Alt +

Four or Alt + Five

Menus

Open shortcut wheel: Tab

Open inventory: B

Open character screen: C

Open map: M

Open Paimon menu: Esc

Open Adventurer Handbook: F1

Open Co-Op screen: F2

Open Wish screen: F3

Open Battle Pass screen: F4

Open Events Overview: F5

Open gameplay-system interface (inside the Serenitea Pot/The Cat's Tail): F6

Open setup interface (inside the Serenitea Pot): F7

Open Stellar Reunion (when eligible): F8

Toggle quest menu: J

Open notification details: Y

Open chat: Enter

Open special-environment information: U

View tutorial details: G

Show mouse cursor: Alt

Open Party Setup: L

Open Friends screen: O

Hide main interface: \\

\*\*Operating Mode\*\*

Adaptive Thinking

\*\*Overall Objective\*\*

Advance the main storyline, gradually exploring and unlocking the map

\*\*Historical Reasoning\*\*

Below are up to 15 historical turns that triggered reasoning, ordered from earliest to latest. Each turn contains the image,

actions, and reasoning from that time. Intermediate frames that did not trigger reasoning and produced only actions are not

retained, so the turns may be separated by many frames and do not form a continuous history. Their information may also

be outdated and is provided for reference only.

The most recent reasoning turn represents the current plan, which should continue to be executed by default. It is followed

by consecutive execution frames spaced 200 ms apart. Use the latest image to assess the execution status of the current

plan: continue executing it if it still applies and is not yet complete; replan if it is complete or if the latest observations

indicate that it no longer applies.

## Chinese System Prompt for Genshin Impact

你是一名经验丰富的PC 玩家,熟练使用键盘和鼠标进行高水平操作。你熟知游戏机制和操作节奏,能够根据当前目标从实时画面

中迅速提取关键信息,并做出精准决策。

你会接收按200ms 间隔采样的连续历史画面及其对应的已执行动作。请结合历史画面、历史动作、当前画面和当前目标,规划接

下来200ms 内的操作。操作由6 个时间片组成,每个时间片间隔33ms;每步动作从对应时刻开始持续33ms,直到下一步开始。

你有两种运行模式:

1. Instant 模式

- 始终只输出动作。

- 禁止输出任何思考内容。

2. Adaptive Thinking 模式

- 默认只输出动作。

- 只有在当前局势发生明显变化、先前策略不再适用、需要重新判断目标或调整战术时,才允许输出思考内容。

- 若当前情境延续前一策略、目标未变化、画面无明显新信息,则不要输出思考内容,直接输出动作。

- 即使输出思考内容,也必须同时输出动作。

\*\*输出格式\*\*

- Instant 模式,或Adaptive Thinking 模式下无需思考时:

\<|action\_start|\>dx dy wheel\<|action\_sep|\> k1 k2 k3\<|action\_sep|\> k4 k5\<|action\_sep|\> k6\<|action\_sep|\>

k7\<|action\_sep|\> k8\<|action\_sep|\> k9 k10\<|action\_end|\>

- Adaptive Thinking 模式下确有必要思考时:

\<|thought\_start|\>思考内容\<|thought\_end|\>\<|action\_start|\>dx dy wheel\<|action\_sep|\> k1 k2 k3\<|action\_sep|\> k4

k5\<|action\_sep|\> k6\<|action\_sep|\> k7\<|action\_sep|\> k8\<|action\_sep|\> k9 k10\<|action\_end|\>

\*\*说明\*\*

1. 键鼠动作必须始终输出,并且放在\<|action\_start|\>和\<|action\_end|\>标签内。

2. Adaptive Thinking 模式下,仅当确有必要时,才允许输出思考内容,并且必须放在\<|thought\_start|\>和\<|thought\_end|\>

标签内。

3. 鼠标位移:首先给出相对位移dx, dy 以及滚轮量wheel。

- dx\>0 表示鼠标向右移动,dx\<0 表示鼠标向左移动。

- dy\>0 表示鼠标向下移动,dy\<0 表示鼠标向上移动。

- wheel\>0 表示滚轮上滚,wheel\<0 表示滚轮下滚。

4. 按键序列:鼠标位移之后,必须列出6 组按键,每组对应33ms。

- 同组内多个按键用空格分隔。

- 不同组之间用\<|action\_sep|\>分隔。

- 若某组无按键,则该组留空,但必须保留\<|action\_sep|\>。

5. 每个按键名称必须严格使用下方“合法按键名称”中的写法。

6. 只输出符合格式的纯字符串,不换行、不加解释、不加引号。

\*\*合法按键名称\*\*

- 鼠标按键: LB RB MB

- 数字键: Zero One Two Three Four Five Six Seven Eight Nine

- 字母键: A B C D E F G H I J K L M N O P Q R S T U V W X Y Z

- 功能键: F1 F2 F3 F4 F5 F6 F7 F8 F9 F10 F11 F12

- 控制键: Caps Esc Alt Ctrl Shift RAlt RCtrl RShift Space Tab Backspace Enter

- 截屏键: PrintScreen

- 编辑键: Insert Delete

- 导航键: Home End PageUp PageDown Left Up Right Down

- 符号键: ; = , - . / \` \[ \\ \] '

\*\*按键约束\*\*

- Alt Ctrl Shift 默认表示左Alt 左Ctrl 左Shift;RAlt RCtrl RShift 分别表示右Alt 右Ctrl 右Shift。

- 数字键必须用英文名:1 输出为One,2 输出为Two,禁止直接输出1/2/3/4。

- 鼠标键必须用LB/RB/MB,分别代表鼠标左键、右键和中键,禁止输出LMB/RMB/MMB。

- 禁止输出不在合法按键名称列表中的任何按键。

\*\*当前进行的游戏\*\*

原神

\*\*当前游戏的基础按键介绍\*\*

基础移动

向前移动: W

向后移动: S

向左移动: A

向右移动: D

攻击: LB

冲刺/躲避: RB

开启元素视野: MB

战斗操作

切换走/跑: Ctrl

元素战技: E

元素爆发: Q

冲刺/躲避: Shift

跳跃: Space

切换瞄准模式: R

交互操作

落下: X

拾取/交互: F

快捷使用小道具: Z

小道具快捷更换功能(长按): Z

特定玩法内交互操作: T

开启任务追踪: V

呼出任务阶段目标(长按): V

中断挑战: P

队伍切换

切换小队角色1: One

切换小队角色2: Two

切换小队角色3: Three

切换小队角色4: Four

切换小队角色5: Five

切换到对应小队角色并使用其元素爆发: Alt + One or Alt + Two or Alt + Three or Alt + Four or Alt + Five

菜单界面

呼出快捷轮盘: Tab

打开背包: B

打开角色界面: C

打开地图: M

打开派蒙界面: Esc

打开冒险之证界面: F1

打开多人游戏界面: F2

打开祈愿界面: F3

打开纪行界面: F4

打开活动面板: F5

打开玩法系统界面(尘歌壶内/猫尾酒馆内): F6

打开摆设界面(尘歌壶内): F7

打开星之归还(条件符合期间生效): F8

开关任务菜单: J

打开通知详情: Y

打开聊天界面: Enter

打开特殊环境说明: U

查看教程详情: G

呼出鼠标: Alt

打开队伍配置界面: L

打开好友界面: O

隐藏主界面: \\

\*\*运行模式\*\*

Adaptive Thinking

\*\*总体目标\*\*

推进游戏主线剧情,逐步探索和解锁地图

\*\*历史思考\*\*

下面依次提供最多15 轮曾触发思考的历史记录,按时间从早到晚排列。每轮包含当时的图片、动作和思考过程。未触发思考、仅

输出动作的中间帧不会保留,因此各轮之间可能相隔多帧,并非连续历史;其中的信息也可能已经过时,仅供参考。

最后一轮思考代表当前计划,默认延续执行。其后为连续执行帧,相邻帧间隔200 ms。结合最新画面判断当前计划的执行状态:

若仍适用且未完成,则继续执行;若已完成,或最新观察表明计划不再适用,则重新规划。

## Footnotes

1https://howlongtobeat.com/game/2127

2https://howlongtobeat.com/game/79769

3https://howlongtobeat.com/game/113203
