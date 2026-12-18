---
title: "PokéWorld: Training Video World Models for an Hours-Long Role-Playing Game"
source: "Hugging Face Daily & Monthly Papers"
source_id: "huggingface-papers"
category: "paper"
url: "https://arxiv.org/pdf/2612.07628"
author: ""
published: "2026"
fetched_at: "2026-12-17T10:18:16+00:00"
tags: []
---

# PokéWorld: Training Video World Models for an Hours-Long Role-Playing Game

_Original: https://arxiv.org/pdf/2612.07628_

![Figure 1](assets/pok-world-training-video-world-models-for-an-hours-long-role-playing-game-87c64db6/figure-01.png)

*Figure 1. **History-dependent cases in Pokémon Emerald.** The model first processes the preceding history, then generates the continuation in closed loop. *Above the time axis:* the partner (boxed) was last seen 3.7 min earlier and should reappear with the same identity when a new battle starts. *Below:* two histories reach the same spot with the same inputs, but only in history A has the player already met the stranger (93 min earlier). The stranger should approach only in history B. POKÉWORLD generates the correct outcome in both cases, whereas the same backbone trained in the standard way on the same data shows a different partner and does not start the event.*

## Abstract

*Video world models show plausible generation following in-* *teractive inputs, yet their outcomes can disagree with dis-* *tant history. To our knowledge, we are the first to study* *this gap over hours of play: in Pokémon Emerald, choices* *made minutes to hours earlier determine what appears on* *screen or whether a story event should occur. Lacking such* *a benchmark, we construct* POKÉLOGIC *from gameplay* *annotated with program state, testing input effects, persis-*

*tence and history-dependent events, including whether the* *model recalls the Pokémon chosen at the start (the part-* *ner) and starts story events consistent with past game-* *play. Using this benchmark, we find that standard train-* *ing fails on long-context game logic and propose* POKÉ- WORLD*, a three-stage training recipe: (1) pretraining on* *short clips, (2) stateful training and (3) paired rollout train-* *ing.* *Stateful training carries the model’s state through* *whole playthroughs to train recall of past facts, and paired* *rollout training teaches their use in story events by letting*

*it continue from its own frames after two histories that re-* *quire different outcomes.* *In closed-loop tests initialized* *from recorded history, our recipe improves partner recall* *from 31% to 91% and the history score from 1% to 86%,* *compared with standard training of the same backbone on* *the same data and training ticks. We also provide extensive* *analyses, probing how game logic evolves inside the model.*

## 1. Introduction

Video world models trained on games such as DOOM, Counter-Strike and Minecraft now simulate gameplay at interactive rates with high visual quality \[1, 4, 12, 41, 54\], but their reported memory ranges from seconds to a minute \[1, 41, 54\]. Role-playing games (RPGs) pose a longer-term challenge: events from far earlier in play determine later outcomes, and visual fidelity or controllability alone does not guarantee consistency with earlier choices \[39, 53\]. To study history-dependent game logic, we choose Poké- mon Emerald, from a new game to the first gym badge. For instance, the Pokémon chosen at the start, which we call the *partner*, must reappear with the same identity in later battles after being hidden for minutes, and a stranger should approach only if the player has not met him yet (Fig. 1). From complete playthroughs recorded with frames, button inputs and program state, we construct a benchmark, POKÉ- LOGIC, which tests responses to button inputs, persistence of past facts and occurrence of story events. Each test builds memory with the preceding recording and grades the continuation generated in closed loop. With POKÉLOGIC, we find that standard training on short clips, used for most video world models, learns control but fails to keep and use the memory for long-context game logic. It often generates the wrong place after the overworld (the top-down view where the player walks around) is hidden by a battle or menu UI, and fails to recall the correct partner (Sec. 4). We identify three limitations of current training. First, each training clip starts with an empty state. If the partner was last seen before the clip starts, nothing inside the clip tells which Pokémon was chosen. Second, predictions that require this kind of recall are rare, only about 0.2% of frames. Finally, the model is always trained with all the recorded frames as its context. When an event has already started in them, the model only has to continue it, so it never learns to decide whether the event should start. Building upon these findings, we present POKÉWORLD, a three-stage training recipe: (1) pretraining on short recorded clips, followed by (2) stateful training and (3) paired rollout training (Sec. 5). Rather than designing an external memory for the game, we adopt the architecture of existing recurrent video world models and focus on training. *Stateful training* carries recurrent state through whole

playthroughs across segments, and concentrates training on moments that require past facts. An auxiliary readout loss supervises register tokens that the generator reads and writes. It uses program-state annotations only during training. At test time, the model reads only frames and inputs. *Paired rollout training* adds practice of story events on self-rollouts, where the model continues from its own generated frames. Practice uses history pairs where the same screen and inputs must lead to two different outcomes, so that the model decides them from memory. All three stages use a recurrent backbone where each channel of the state has its own retention rate, allowing past facts to persist in some channels while other channels process the current screen. From the same pretrained model, the recipe raises partner recall from 31% to 91% and the history score from 1% to 86%, relative to standard training on the same data and training ticks. Replacing or erasing parts of the recurrent state shows that place, partner and story states each localize to a single head, where one channel keeps its fact for minutes while most other channels forget it within a second (Sec. 6). The ablations separate learning into two aspects that are not equivalent: storing those facts, and using them. Together, the recipe, benchmark and state analysis identify training choices that make video world models learn longcontext game logic.

## 2. Related work

**Long context in game world models.** Video world models follow player inputs to simulate games at interactive rates \[1, 4, 12, 16, 17, 19, 25, 29, 41, 42, 50, 54, 59\]. To use longer histories, methods retrieve past frames \[8, 31, 62, 69\], build spatial memories \[58, 61\], guide generation with past observations \[51\], or use recurrent and state-space backbones \[9, 27, 43, 47\]. These studies mainly consider open worlds, where memory is often tested by similarity when returning to a previously visited place. Recurrent models differ in *retention*, the gate that scales the previous state at every step: Mamba-2 and the gated delta rule share one factor across a head \[10, 65\], while gated linear attention and GDN-2 give each key channel its own \[18, 64\]. Other work keeps game state outside the model \[7\] or pre-dicts it on screen \[34\], and studies hidden-state tracking in synthetic settings such as a shell game \[49\]. In contrast, we use game state only to supervise training. At test time, the model receives only frames and player inputs.

**Evaluating world models.** Video benchmarks evaluate generation quality and how well outputs follow the given conditions \[13, 23, 28, 52, 71\]. Recent benchmarks also test memory and consistency \[33, 35, 36, 66, 68, 70\], including objects that change out of view \[6\] and events executed by a program \[24\]. They judge outcomes through pixel comparisons, revisits or vision-language models. True

![Figure 2](assets/pok-world-training-video-world-models-for-an-hours-long-role-playing-game-87c64db6/figure-02.png)

*Figure 2. **Examples of control, persistence and event logic in POKÉ**L**OGIC**. One example from each of the three categories. *(a)* Four button sequences in the battle menu lead to four different outcomes, and generated frames must follow the supplied inputs. *(b)* The player must return to the same tile after a battle. *(c)* Two distinct histories reach the same place. The rival’s mother must greet the player within 1 s of the recorded start if the scene is due, and remain inactive if it already happened.*

state is also used to evaluate sequence models \[30, 53\] and annotated action-game video \[32\]. In contrast, POKÉLOGIC tests memory for correctness rather than plausibility. Each test has one right outcome, given by the game’s program state, that depends on play from minutes to hours earlier.

**Training autoregressive models.** Scheduled sampling and DAgger use a model’s own predictions during training to reduce the mismatch with rollout \[2, 46\]. Diffusion forcing \[5\] and self-forcing and related methods \[15, 21, 22, 44, 63, 67\] address related problems in video generation, mainly to reduce drift. We use self-rollouts for a different purpose, to practice when a story event should start (Sec. 5.2). Self-forcing also feeds generated frames back but detaches the key-value cache of previous frames \[22\]. We detach only the generated frames, so gradients still reach earlier ticks through the recurrent state. For reading memory, we add register tokens \[11\], supervised with program state during training \[38\].

**Probing and causal interventions.** Probes test whether facts can be decoded from a model’s representations \[30, 40\], but a fact may be decoded even when the model fails to use it in generation \[20, 45\]. Causal interventions address this by changing part of a model’s internal state and checking whether its output changes \[14, 56\], and have located where facts are stored \[37, 48\]. We apply such interventions to the recurrent state (Sec. 6).

## 3. Setting

### 3.1. The game and the data

We study Pokémon Emerald from the beginning of the game to the first gym badge, as in the speedrunning track of the PokéAgent Challenge \[26\], averaging 2.25 hours of play with sixteen *story scenes*, scripted events triggered by story

progress (Appendix A). Each recorded playthrough consists of frames, button inputs and the program state. Models operate in the Wan 2.2 VAE latent space \[57\]. Each latent frame, a *tick*, encodes four real frames (1/15 s). Pretraining uses a corpus of 7.6M ticks consisting of short clips of menu interactions, battles, tours of every map, and several playthroughs (Appendix B). A second specialized dataset contains complete playthroughs annotated with program state: 61 scripted and 12 human playthroughs for training (8.85M ticks), plus nine playthroughs held out for evaluation, three per partner. Each playthrough runs from a new game to the first gym badge. The scripted player varies routes, battles, shopping and menu use across plays.

### 3.2. Evaluation

POKÉLOGIC generates tests by a fixed rule from heldout playthroughs and evaluates three aspects of game logic (Fig. 2). Each test specifies a start tick t0, an end tick t1, button inputs a and an expected outcome from program state, which the model never receives. The model builds memory from all recorded frames x and inputs before t0, potentially hours of play, then generates a closed-loop rollout:

![Equation 1](assets/pok-world-training-video-world-models-for-an-hours-long-role-playing-game-87c64db6/eq-01.png)

Graders score the generated frames as follows.

**Control:** **responding to inputs.** These tests check whether each button input changes the screen as it does in the game, and only when it should. *Effective* requires a text box to open within ±8 ticks of its recorded onset, after a press of the A button that opens one in the recording. *Ig-* *nored* requires no new text box after an A press that has no effect. *Branch* requires the rollout to match the given input’s outcome more closely than those of alternative inputs recorded from the same game state, by a fixed margin. Branch averages overworld, battle and dialogue contexts equally.

*Table 1. **Game logic of video world models** (% passed; nine held-out playthroughs, three seeds). The last three models are trained further from the pretrained ones on the 73 training playthroughs, with matched training ticks. *Effective/Ignored*: presses with an effect / ignored presses; *Branch*: counterfactual inputs; *Place*: location after an occlusion; *No replay*: finished events stay finished; *On time / False*: events start on time when due / where forbidden (†never starting scores 100 on No replay and 0 on False); *History*: correct history-pair decisions (133 pairs, with eligible scenes weighted equally). Intervals and all columns: Appendix F.*

Control Persistence Events

On time False†↓History FVD↓ Effective Ignored Branch Place Partner No replay† Model

Attention, pretrained 29.4 96.9 76.9 4.5 29.0 99.9 4.8 0.0 0.1 192.6 Mamba-2, pretrained 38.0 92.1 66.3 5.6 32.4 98.5 9.1 0.0 0.0 133.5 GDN-2, pretrained 37.2 92.3 79.2 18.4 30.9 99.1 10.9 0.3 0.0 123.2

Standard training (GDN-2) 96.7 100.0 91.2 50.8 30.8 99.3 71.2 0.3 0.9 106.1 POKÉWORLD (Mamba-2) 95.7 97.6 81.4 55.0 54.9 97.5 91.9 2.9 37.8 107.2 POKÉWORLD (GDN-2) 95.2 100.0 93.0 92.1 91.3 97.4 96.0 0.7 85.9 100.8

**Persistence: recalling past facts.** These tests check facts that were shown earlier but are hidden when the test begins, so the model can recover them only from memory. *Place* requires generating the player on the exact map and tile after a battle, menu UI or screen fade, where the location is hidden for a certain period. *Partner* requires generating the correct identity of the partner Pokémon, chosen at an early stage, when it reappears. *No replay* requires remembering that a certain event is completed, so that it remains inactive when its location is revisited.

**Events: following story progress.** These tests begin before a story event’s trigger and check whether it starts only when the story calls for it. *On time* requires the event to start within 16 ticks (about 1 s) of its recorded onset, when conditions are met to trigger the event. *False* is the rate of starts where the event must not start (the conditions are not met yet). *History* requires distinguishing the two histories of each history pair. Each history pair consists of two independent sequences with different pasts, but the same screen just before the trigger and identical subsequent inputs, leading to different outcomes. A pair passes only when each generated continuation is closer to the recorded outcome of its own history than to that of the other history. We keep only the pairs that are not distinguishable from screens alone, testing whether the model actually recalls the fact. History weights each scene equally (Appendix C.1). Each test uses three noise seeds shared across models. We also report FVD for visual fidelity \[52\]. All graders pass every test on the real recording and agree with blind human labels in 98% of judged cases. Appendix C specifies every table column, grader and aggregation rule.

### 3.3. Model and standard training

At each tick t, the model generates one latent frame conditioned on the player’s input at and recurrent state ht:

![Equation 2](assets/pok-world-training-video-world-models-for-an-hours-long-role-playing-game-87c64db6/eq-02.png)

where ϵt ∼N(0, I) and ht summarizes the preceding his- The update uses the recorded frame xt while protory. cessing a given history and the generated frame ˆxt during closed-loop rollout. Gθ and Uθ share one network (generation and update details in Appendix E). We mainly use GDN-2 \[18\] as the backbone and compare it with Mamba- 2 \[10\] and a Transformer \[55\] with attention over the last 48 ticks. Unlike hybrid video state-space models \[43\], neither recurrent backbone contains attention layers. The recurrent backbones’ retention mechanisms are described in Sec. 5.3. Standard training learns from recorded clips, as in prior game world models \[1, 54\]. We use diffusion forcing \[5\] with a randomly chosen clean prefix \[43\]: the frames after the prefix receive independent noise levels, and the model minimizes the per-tick rectified-flow loss ℓθ(xt | ht, at) (Eq. (S1)). Each clip starts from an empty state. All three backbones receive 120k pretraining updates on the pretraining corpus (clip lengths in Appendix E). We also continue standard training of GDN-2 on the recipe’s specialized corpus consisting of 73 playthroughs for 153.6M training ticks, approximately matching the recipe’s last two stages combined (152M ticks). This *standard-training* model controls for the added data and training ticks.

## 4. Standard training and its limitations

### 4.1. What standard training learns

We first evaluate the three pretrained backbones on POKÉ- LOGIC (Tab. 1). All three follow most inputs and ignore ineffective presses, but rarely respond to effective presses on time and fail almost every test that needs memory. Continuing standard training on the playthroughs improves control and timing, indicating that more data and training suffice for simple game logic. For GDN-2, effective presses on time rise from 37% to 97% and events on time from 11% to 71%. Memory does not improve in the same way: Place rises only from 18% to 51%, Partner stays at chance (31% against 33%), and History stays below 1%

![Figure 3](assets/pok-world-training-video-world-models-for-an-hours-long-role-playing-game-87c64db6/figure-03.png)

*Figure 3. **Training on past facts and their consequences.** *(a)* Pretraining clips start with an empty state. Once a fact appears, later predictions can copy it from the nearby past. *(b)* Stateful training carries state across windows and corrupts revealing input frames while retaining their clean versions as targets. *(c)* Paired rollout training rolls out generated frames from the same place and inputs after two different histories, each with its own target outcome.*

(results by gap length in Tab. S12).

### 4.2. Why standard training fails to use history

Although the full history is given at test time, training provides insufficient supervision for using it (Appendix D).

**Clips start with zero context.** Each clip spans at most 102 s and starts with an empty state. If the partner last appeared before the clip begins, the model must predict its reappearances without knowing which Pokémon was chosen. The several-minute gaps in Fig. 1 exceed any clip.

**Ticks that need memory are extremely sparse.** Only 0.2% of training ticks reveal content hidden for more than 0.5 s, such as the partner entering battle or the overworld returning after a menu. For our trained models, giving 26 s of history instead of one second in this diagnosis reduces loss by about 30% at these ticks, but only 5% over evenly sampled ticks (Tab. S7). The standard loss therefore gives little weight to the predictions that benefit most from memory.

**Recorded frames reveal events once they start.** Under diffusion forcing, the model predicts each frame from the preceding recorded frames. Once a story scene starts in the recording, those frames already show it, such as a character walking toward the player, so the rest of the scene can

be predicted by continuing what is on screen. Only the first frame requires deciding from history whether the scene should start, so these onsets receive little training signal. In one-step tests, the standard-training model continues 99.8% of the changes already under way but starts only 73% of those newly triggered by the story (Appendix D).

## 5. A recipe for long-context training

We train POKÉWORLD in three stages, all on the same GDN-2 backbone with independent channel retention (Fig. 3). We adopt the architecture of a recurrent video world model and add no game-specific memory mechanism. *Pretraining* is the standard training of Sec. 3.3. *State-* *ful training* then trains recovery of facts that have left the screen on the 73 playthroughs, combining carried state, hidden answers and supervised registers. *Paired rollout train-* *ing* practices story events that depend on those facts, with paired histories and gradients through recurrent state. The full recipe raises Place from the standard-training model’s 51% to 92%, Partner from 31% to 91% and History from 1% to 86%, with similar Control scores, false starts below 1% and the lowest FVD among the evaluated models (Tab. 1). Table 2 ablates each ingredient within its stage. Program-state annotations specify which moments need memory, how to pair histories and the targets for an auxiliary readout. At test time, the model receives only frames

*Table 2. **Ablations** (% passed). Each row changes one ingredient of its stage’s full model. 95% intervals are at most ±5 for Place and Partner, and ±16 for On time in (a) and ±11 in (b). All columns: Tab. S9.*

Control Persistence Events

Effective Place Partner On time False↓History Variant

*(a) Stateful training (16k updates)* **Stateful training** 95.2 89.8 90.1 54.8 0.4 16.8 no carried memory 93.8 85.2 41.0 46.5 0.0 2.1 readout on the state 94.8 89.5 52.0 54.5 1.3 8.8 no hidden answers 94.2 60.3 35.6 66.4 1.9 3.4 no registers, no readout 93.8 84.0 41.4 45.7 0.0 1.1 Mamba-2 backbone 92.0 55.1 61.3 45.5 0.1 6.7

*(b) Paired rollout training from (a) (2k updates)* **Full recipe** 95.2 92.1 91.3 96.0 0.7 85.9 no history pairs 93.1 90.4 91.6 97.7 0.7 0.2 recorded context 92.9 90.2 91.1 82.3 0.3 68.1 with the frame gradient 95.5 87.6 91.0 97.0 1.3 71.3 Mamba-2 backbone 95.7 55.0 54.9 91.9 2.9 37.8

and inputs. Stateful training and paired rollout training run for 16k and 2k updates on four GPUs (152M training ticks; Tab. S8). Generation runs at 3.3× real time on one GPU.

### 5.1. Stateful training

**Carrying recurrent state across windows.** The recurrent state is compact: each GDN-2 head summarizes the entire history in a fixed-size 128 × 128 matrix (Eq. (5)), whereas attention would need a cache that grows with the history. We process each playthrough in successive windows of 1,536 ticks and pass these matrices unchanged from one window to the next, stopping gradients at each boundary (truncated BPTT \[60\]). A window can then train the model to use facts observed before its start (Sec. 4.2). To verify this, an ablation that resets the state between windows reduces Partner from 90% to 41% and History from 17% to 2% (Tab. 2a). Place changes little (90% to 85%), since most of its gaps fit within a single window.

**Hidden answers.** When the partner appears in a recorded battle, its first visible frame reveals its identity. Later pre-dictions receive that frame as context and can copy the partner instead of recalling it from earlier history. In diffusion forcing \[5\], frames have independently sampled noise levels, so a single nearly clean revealing frame can provide this shortcut even when other frames are noisy. We therefore corrupt the frames at revealing ticks R, where a fact hidden from view reappears on screen (Sec. 4.2). They enter memory only at noise levels σ ≥σmin, while their clean versions remain prediction targets. Stateful training minimizes

![Equation 3](assets/pok-world-training-video-world-models-for-an-hours-long-role-playing-game-87c64db6/eq-03.png)

mem

![Equation 4](assets/pok-world-training-video-world-models-for-an-hours-long-role-playing-game-87c64db6/eq-04.png)

(a) Diffusion forcing

*ℓ(xt | ht)*

*ℓ(xt+1 | ht+1)*

*Gθ* *xt*

*Gθ* *xt+1*

*ht* *ht+1* *ht+2* (b) Self-rollout: gradient through frames

*Uθ*

*Uθ*

*ℓ(xt | ht)*

*ℓ(xt+1 | ht+1)*

*Gθ* *xt*

*Gθ* *xt+1*

*ht* *ht+1* *ht+2* (c) Ours: self-rollout, gradient through the state only

*Uθ*

*Uθ*

![Figure 4](assets/pok-world-training-video-world-models-for-an-hours-long-role-playing-game-87c64db6/figure-04.png)

*Figure 4. **Gradient paths during training.** Gθ generates a frame from ht, and Uθ updates the state. The flow loss always uses the recorded frame as its target. *(a)* Diffusion forcing \[5\] updates the state with recorded frames. *(b)* In a self-rollout, the generated frame adds a second gradient path between ticks, through Gθ (ablated in Tab. 2b). *(c)* Ours detaches the generated frame (sg), so gradients reach earlier ticks only through the recurrent state. This raises held-out History from 71% to 86%.*

with wt = λ \> 1 for t ∈R and 1 otherwise, upweighting recall targets. To sample them more often, each update adds two windows per GPU around them, initialized by replaying the preceding 1,536 ticks (λ = 4, σmin = 0.85, γ = 0.1; Alg. S1). As an ablation, removing hidden-answer training (λ = 1, no noise floor, no added windows) reduces Place from 90% to 60% and Partner from 90% to 36% (Tab. 2a).

**Supervised registers for reading memory.** To give the generator direct access to stored facts, we append sixteen register tokens \[11\] to each frame’s 150 tokens. They read and update recurrent state through the same scan as frame tokens. At four depths, frame tokens attend to the previous tick’s registers. We supervise these registers with an auxiliary readout of 88 program-state fields, including location, story progress and the team (Lread). Replacing the registers with a readout directly on recurrent state gives 52% on Partner, compared with 90% when the readout supervises registers that the generator reads. Without the registers and the readout, Partner falls to 41% (Tab. 2a). Not only whether the stored state is supervised but also where the supervision is applied matters for how the state is used (Tab. S17).

### 5.2. Paired rollout training

**Self-rollouts after history pairs.** After stateful training, events start on time in only 55% of tests and History scores 17%. The state already contains story progress after stateful training (Sec. 6.4), but training has provided insufficient practice using it to initiate a scene (Sec. 4.2). For each paired-rollout example, we first replay the recorded his-

tory until just before the scene’s trigger. The model then continues from its own generated frames (a self-rollout). The recorded frames remain the training targets (window lengths and replay procedure in Alg. S2):

![Equation 5](assets/pok-world-training-video-world-models-for-an-hours-long-role-playing-game-87c64db6/eq-05.png)

![Equation 6](assets/pok-world-training-video-world-models-for-an-hours-long-role-playing-game-87c64db6/eq-06.png)

dec

![Equation 7](assets/pok-world-training-video-world-models-for-an-hours-long-role-playing-game-87c64db6/eq-07.png)

where ˆxt is generated, xt is recorded, and sg stops the gradient through the generated frame (see below). Practice windows include scene starts from the training playthroughs and their counterparts where the scene must remain inactive. We also construct history pairs by using the emulator to repeat the approach to a trigger with the same position, inputs and random draws, once with the scene due and once with it already over. Only the history distinguishes the required outcomes. As with every rule of the game, the model learns these scenes from the training playthroughs. History tests whether it applies them from memory in heldout playthroughs. Each update retains the stateful-training objective on ordinary play to keep what it learned (Alg. S2). Paired rollout training raises on-time event generation from 55% to 96% and History from 17% to 86% (Tab. 2b). Without history pairs, self-rollout training starts events on time just as often (98%) but responds identically to the two pasts, and History falls to 0.2%. Keeping the pairs but using recorded frames as context on the same windows reaches 82% on time and 68% on History.

**Gradients through the recurrent state.** During self-rollouts, ht affects ht+1 both directly through the recurrent update and through the generated frame ˆxt (Fig. 4). Gradients from later decisions reach earlier ticks only through the recurrent state, which trains the state to carry information to the trigger. The generated frame is detached before the update (Eq. (4)). The per-tick flow loss still trains the generator. Allowing gradients through generated frames gives similar accuracy on practiced training pairs (95% vs. 94%) but lower held-out History (71% vs. 86%; Fig. S5).

### 5.3. Independent retention across channels

The recipe needs a state that can incorporate new frames while preserving earlier facts. Each GDN-2 head maintains a matrix state S ∈R128×128and processes frame tokens with a gated delta rule \[65\]. At token i,

![Equation 8](assets/pok-world-training-video-world-models-for-an-hours-long-role-playing-game-87c64db6/eq-08.png)

where the token determines a key ki, a value vi and three gates: retention αi ∈(0, 1\]128and erasure βi for each key channel, and writing ωi for each value channel. These gates let one channel preserve a fact while others track the screen.

![Figure 5](assets/pok-world-training-video-world-models-for-an-hours-long-role-playing-game-87c64db6/figure-05.png)

*Figure 5. **Memory performance throughout the game.** Mean of Place and Partner pass rates by time into the playthrough (20- min bins; the final bin covers 100 min–end; three seeds). Each test builds memory from the full preceding recording, up to 3.7 h. Bands: 95% intervals. Separate test types: Fig. S6.*

Applying the recipe to Mamba-2 raises on-time events from 45% after stateful training to 92% after paired rollout training, and History from 7% to 38%. Final Place and Partner scores are both 55% (Tab. 2). We attribute this to its shared retention factor, which couples all channels in a head: preserving an old fact constrains how the head incorporates the current screen. Section 6.3 tests independent channels in GDN-2 by editing its retention and erasure.

## 6. Long-context behavior and recurrent state

### 6.1. Recall over long histories

POKÉWORLD maintains a mean Place and Partner pass rate of 86–98% across play-time bins (Fig. 5). It recalls the correct partner in 92% of rollouts after 2–3 min out of view and 79% after 3–6 min, compared with 30% and 40% for standard training (Tab. S12). Appendix F reports detailed results, and Appendix H shows example rollouts.

### 6.2. Localizing facts to individual heads

To locate facts in recurrent state, we use *transplants*, which copy some part of the state from a playthrough that differs in one fact \[37, 56\], and *erasures*, which set some part of the state to zero. We grade their effects on held-out closed-loop rollouts with POKÉLOGIC’s graders (Appendix G).

The weights contain game rules and the appearance of locations (Appendix G), and recurrent state carries facts that vary across playthroughs. For each of the three studied facts, transplanting one head changes the generated outcome as reliably as transplanting the whole state (Fig. 6). A single head is responsible for each fact. Transplanting other heads has no such effect. Erasing each head also disrupts its fact while preserving the others (Fig. S8). On the battles used for these interventions, erasing the partner head reduces correct generation from 97% to 35% (Tab. S15). A second stateful-training run from the same pretrained model localizes place and partner to the same heads.

![Figure 6](assets/pok-world-training-video-world-models-for-an-hours-long-role-playing-game-87c64db6/figure-06.png)

*Figure 6. **Localizing facts by state transplantation.** We copy state from a donor playthrough with a different fact, such as its partner. Bars show how often the outcome becomes the donor’s after copying one layer (left), then one head of that layer (right). Only one layer and one head (colored) change the outcome. The*

![Figure 7](assets/pok-world-training-video-world-models-for-an-hours-long-role-playing-game-87c64db6/figure-07.png)

*Figure 7. **Retention half-lives.** Channel half-lives on overworld ticks, excluding erasure. Boxes show the middle 50% of channels, whiskers the range above 1 ms, and dots the slowest channel (Mamba-2: one factor per head).*

### 6.3. Independent retention preserves slow channels

We measure each channel’s retention *half-life*: excluding erasure, channel c retainsQ

iαi,c of its content per tick under Eq. (5). During stateful training, one channel in each fact head develops a much longer retention half-life. On overworld ticks, the half-life grows from 1–3 s in the pre-trained model to 7–11 min in POKÉWORLD, whereas standard training on the same data leaves it largely unchanged (Tabs. S16 and S17). Most other channels forget within a second and keep processing the current screen (Fig. 7). To test whether the slow channel preserves the fact, we replace all retention factors in the place head with their mean during battles. Correct returns in 108 battles fall from 85% to 3%. The same manipulation in the partner head, or removing its erase term in Eq. (5), reduces correct partner generation in 180 battles from 92% to 28% (Fig. 8). Mamba-2 ties its shared retention factor to writing and has no separate erase term. Its heads that retain a fact almost cease writing (Appendix G.2). These memories are refreshed during play: the partner appears in every battle, and 97% of battles begin within 6 min of the previous one. For the stranger in Fig. 1, later story observations refresh the story head repeatedly over the

![Figure 8](assets/pok-world-training-video-world-models-for-an-hours-long-role-playing-game-87c64db6/figure-08.png)

*Figure 8. **Retention edits and generation.** Generation of the stateful-training model after retention edits while facts are hidden: place, 108 battles; partner, 180 battles with 10–60 s gaps; three seeds. All slow / shared mean use the slowest / mean factor for every channel. Faint bars: unchanged retention and shared-mean edits to another head.*

93 min since the first meeting. These updates let minutescale retention support hour-scale decisions (Appendix F.3).

### 6.4. Supervision for using stored facts

Linear *probes* test whether a fact can be decoded from a layer’s output \[20\]. The model trained without hidden answers (Tab. 2a) develops the same slow partner head as POKÉWORLD (Tab. S17). A probe decodes the partner from layer 3 with 83% accuracy, compared with 28% from the screen alone, but generation is correct in only 36% of tests. Transplanting the head also leaves the output unchanged. Hidden-answer training makes this stored information affect generation: it trains recall of stored facts where recent inputs are insufficient (Sec. 5.1). History-pair practice changes the use of story state (Sec. 5.2). A linear probe of the story head already separates the histories in 91–94% of held-out pairs across the stateful-training model, the model practiced without pairs and POKÉWORLD, yet the first two fail to generate different outcomes. Only POKÉWORLD reliably acts on the distinction. Moving its story head toward the other history’s state switches the decision (Fig. S9a). Transplanting the weights of POKÉWORLD’s blocks 0–4 into the model practiced without pairs raises History to 85%, whereas blocks 5–7 leave it at 0% (Fig. S9b).

## 7. Limitations and conclusion

**Limitations.** We study one game, from its start to the first gym badge, and initialize each test from recorded history. Training uses program-state annotations, which require an instrumented game. At test time the model receives only frames and inputs. We do not grade unrestricted free play. Once a long rollout diverges from the recording, it can no longer be graded against the recorded continuation.

**Conclusion.** We presented POKÉWORLD, a training recipe that makes a video world model learn the logic of an hours-long role-playing game. Stateful training teaches the

model to keep facts that have left the screen, and paired rollout training teaches it how to use them. With both stages, partner recall rises from 31% to 91% and history-dependent decisions from 1% to 86% compared with the standardtraining model on the same data and training ticks. Our analysis locates each fact in a single head of the recurrent state and shows that storing a fact and using it must both be trained. The result is a world model that can be played from the start of the game to the first gym badge, with events aligned with what the player did before (videos on the project page). The models, the training and evaluation code, the gameplay recordings and the benchmark specifications are available on the project page.

## References

\[1\] Eloi Alonso, Adam Jelley, Vincent Micheli, Anssi Kanervisto, Amos Storkey, Tim Pearce, and François Fleuret. Diffusion for world modeling: Visual details matter in Atari. In *Advances in Neural Information Processing Systems*, pages 58757–58791, 2024.

\[2\] Samy Bengio, Oriol Vinyals, Navdeep Jaitly, and Noam Shazeer. Scheduled sampling for sequence prediction with recurrent neural networks. In *Advances in Neural Informa-* *tion Processing Systems*, pages 1171–1179, 2015.

\[3\] Ollin Boer Bohan. TAEHV: Tiny autoencoder for Hunyuan Video. `https://github.com/madebyollin/` taehv, 2025.

\[4\] Jake Bruce, Michael Dennis, Ashley Edwards, Jack Parker- Holder, Yuge Shi, Edward Hughes, Matthew Lai, Aditi Mavalankar, Richie Steigerwald, Chris Apps, et al. Genie: Generative interactive environments. In *International Con-* *ference on Machine Learning*, pages 4603–4623, 2024.

\[5\] Boyuan Chen, Diego Martí Monsó, Yilun Du, Max Simchowitz, Russ Tedrake, and Vincent Sitzmann. Diffusion

forcing: Next-token prediction meets full-sequence diffusion. In *Advances in Neural Information Processing Systems*, pages 24081–24125, 2024.

\[6\] Haoyu Chen, Kaichen Zhou, Hang Hua, Kaile Zhang, Jingwen Qian, Wufei Ma, Haonan Chen, Chunjiang Liu, Yizhou Zhao, Xiaoyuan Wang, Weiyue Li, Alan Yuille, Paul Pu Liang, and Yilun Du. MemoBench: Benchmarking world modeling in dynamically changing environments. In *Euro-* *pean Conference on Computer Vision*, pages 658–676, 2026.

\[7\] Jingye Chen, Yuzhong Zhao, Yupan Huang, Lei Cui, Li Dong, Tengchao Lv, Qifeng Chen, and Furu Wei. Model as a game: On numerical and spatial consistency for generative games. *arXiv preprint arXiv:2503.21172*, 2025.

\[8\] Taiye Chen, Xun Hu, Zihan Ding, and Chi Jin. Learning world models for interactive video generation. In *Advances* *in Neural Information Processing Systems*, pages 171459– 171486, 2025.

\[9\] Taiye Chen, Zihan Ding, Anjian Li, Christina Zhang, Zeqi Xiao, Yisen Wang, and Chi Jin. Recurrent autoregressive diffusion: Global memory meets local attention. In *Euro-* *pean Conference on Computer Vision*, pages 492–511, 2026.

\[10\] Tri Dao and Albert Gu. Transformers are SSMs: Generalized models and efficient algorithms through structured state space duality. In *International Conference on Machine* *Learning*, pages 10041–10071, 2024.

\[11\] Timothée Darcet, Maxime Oquab, Julien Mairal, and Piotr Bojanowski. Vision transformers need registers. In *Interna-* *tional Conference on Learning Representations*, 2024.

\[12\] Decart, Julian Quevedo, Quinn McIntyre, Spruce Campbell, Xinlei Chen, and Robert Wachen. Oasis: A universe in a Transformer. `https://oasis-model.github.io/`, 2024. Technical report, Oct 31, 2024.

\[13\] Haoyi Duan, Hong-Xing Yu, Sirui Chen, Li Fei-Fei, and Jiajun Wu. WorldScore: A unified evaluation benchmark for world generation. In *Proceedings of the IEEE/CVF Interna-* *tional Conference on Computer Vision*, pages 27713–27724, 2025.

\[14\] Atticus Geiger, Zhengxuan Wu, Christopher Potts, Thomas Icard, and Noah D. Goodman. Finding alignments between interpretable causal variables and distributed neural representations. In *Conference on Causal Learning and Reason-* *ing*, pages 160–187, 2024.

\[15\] Yuwei Guo, Ceyuan Yang, Hao He, Yang Zhao, Meng Wei, Zhenheng Yang, Weilin Huang, and Dahua Lin. End-to-end training for autoregressive video diffusion via self-resampling. In *European Conference on Computer Vision*, pages 324–344, 2026.

\[16\] Raia Hadsell, Diego Rivas, and Hang Qi. Genie 4: A new generation of world simulation. `https://deepmind.` google/blog/genie- 4- a- new- generationof-world-simulation/, 2026. Google DeepMind blog, Oct 27, 2026.

\[17\] Danijar Hafner, Wilson Yan, and Timothy Lillicrap. Training agents inside of scalable world models. *arXiv preprint* *arXiv:2509.24527*, 2025.

\[18\] Ali Hatamizadeh, Yejin Choi, and Jan Kautz. Gated DeltaNet-2: Decoupling erase and write in linear attention. In *Advances in Neural Information Processing Systems*,

2026.

\[19\] Xianglong He, Chunli Peng, Zexiang Liu, Boyang Wang, Yifan Zhang, Qi Cui, Fei Kang, Biao Jiang, Mengyin An, Yangyang Ren, Baixin Xu, Hao-Xiang Guo, Kaixiong Gong, Size Wu, Wei Li, Xuchen Song, Yang Liu, Yangguang Li, and Yahui Zhou. Matrix-Game 2.0: An open-source, realtime, and streaming interactive world model. *arXiv preprint* *arXiv:2508.13009*, 2025.

\[20\] John Hewitt and Percy Liang. Designing and interpreting In *Proceedings of the Confer-* probes with control tasks. *ence on Empirical Methods in Natural Language Processing*, pages 2733–2743, 2019.

\[21\] Junchao Huang, Ziyang Ye, Xinting Hu, Tianyu He, Guiyu Zhang, Shaoshuai Shi, Jiang Bian, and Li Jiang. LIVE: In *Inter-* Long-horizon interactive video world modeling. *national Conference on Machine Learning*, pages 48132– 48148, 2026.

\[22\] Xun Huang, Zhengqi Li, Guande He, Mingyuan Zhou, and Eli Shechtman. Self forcing: Bridging the train-test gap in autoregressive video diffusion. In *Advances in Neural Infor-* *mation Processing Systems*, pages 185411–185436, 2025.

\[23\] Ziqi Huang, Yinan He, Jiashuo Yu, Fan Zhang, Chenyang Si, Yuming Jiang, Yuanhan Zhang, Tianxing Wu, Qingyang Jin, Nattapol Chanpaisit, Yaohui Wang, Xinyuan Chen, Limin Wang, Dahua Lin, Yu Qiao, and Ziwei Liu. VBench: Comprehensive benchmark suite for video generative models. In *Proceedings of the IEEE/CVF Conference on Computer Vi-* *sion and Pattern Recognition*, pages 21807–21818, 2024.

\[24\] Zheng-Hui Huang, Guixu Lin, Yu-Ju Tsai, Jian-Kai Zhu, Fengbo Lan, Yu-Lun Liu, Yung-Yu Chuang, Kaipeng Zhang, and Zhixiang Wang. PROWBench: Do video mod*arXiv preprint* els render what the program specifies? *arXiv:2610.02205*, 2026.

\[25\] Anssi Kanervisto, Dave Bignell, Linda Yilin Wen, Martin Grayson, Raluca Georgescu, Sergio Valcarcel Macua, Shan Zheng Tan, Tabish Rashid, Tim Pearce, Yuhan Cao, et al. World and human action models towards gameplay ideation. *Nature*, 638(8051):656–663, 2025.

\[26\] Seth Karten, Jake Grigsby, Tersoo Upaa, Junik Bae, Seonghun Hong, Hyunyoung Jeong, Jaeyoon Jung, Kun Kerdthaisong, Gyungbo Kim, Hyeokgi Kim, et al. The PokeAgent Challenge: Competitive and long-context learning at scale. In *Advances in Neural Information Processing* *Systems*, 2026.

\[27\] Wayne King, Zeyue Xue, Yuxuan Bian, Jie Huang, Haoran Li, Yaowei Li, Yaofeng Su, Yuming Li, Haoyu Wang, Shiyi Zhang, Songchun Zhang, Yuwei Niu, Sihan Xu, Junhao Zhuang, Haoyang Huang, and Nan Duan. Echo-Memory: A controlled study of memory in action world models. *arXiv* *preprint arXiv:2606.09803*, 2026.

\[28\] Dacheng Li, Yunhao Fang, Yukang Chen, Shuo Yang, Shiyi Cao, Justin Wong, Michael Luo, Xiaolong Wang, Hongxu Yin, Joseph E. Gonzalez, Ion Stoica, Song Han, and Yao Lu. WorldModelBench: Judging video generation models as world models. In *Advances in Neural Information Pro-* *cessing Systems*, pages 61064–61088, 2025.

\[29\] Jiaqi Li, Junshu Tang, Zhiyong Xu, Longhuang Wu, Yuan Zhou, Shuai Shao, Tianbao Yu, Zhiguo Cao, and Qinglin Lu.

Hunyuan-GameCraft: High-dynamic interactive game video *arXiv preprint* generation with hybrid history condition. *arXiv:2506.17201*, 2025.

\[30\] Kenneth Li, Aspen K. Hopkins, David Bau, Fernanda Vié- gas, Hanspeter Pfister, and Martin Wattenberg. Emergent world representations: Exploring a sequence model trained on a synthetic task. In *International Conference on Learning* *Representations*, 2023.

\[31\] Runjia Li, Philip Torr, Andrea Vedaldi, and Tomas Jakab. VMem: Consistent interactive video scene generation with In *Proceedings of the* surfel-indexed view memory. *IEEE/CVF International Conference on Computer Vision*, pages 25690–25699, 2025.

\[32\] Zhen Li, Zian Meng, Shuwei Shi, Wenshuo Peng, Bo Zheng, Yunde Jia, Yuwei Wu, Chuanhao Li, and Kaipeng Zhang. A large-scale game video dataset with action and state annotations. In *European Conference on Computer Vision*, pages 571–588, 2026.

\[33\] Kewei Lian, Shaofei Cai, Yitao Liang, and Anji Liu. Loop- Nav: Benchmarking spatial consistency in world models. In *Advances in Neural Information Processing Systems*, 2026.

\[34\] Zijun Lin, Zeqing Wang, Cheston Tan, Bihan Wen, and Yeying Jin. StatePlay: State-aware game world mod*arXiv preprint* els for mechanics-consistent generation. *arXiv:2607.26754*, 2026.

\[35\] Jinpeng Lu, Dexu Zhu, Haoyuan Shi, Linghan Cai, Guo Tang, Yinda Chen, Jie Cao, Duyu Tang, Yi Zhang, Yong Dai, and Xiaozhu Ju. Current world models lack a persistent state core. *arXiv preprint arXiv:2606.20545*, 2026.

\[36\] Ziqi Ma, Mengzhan Liufu, and Georgia Gkioxari. Out of sight, out of mind? Evaluating state evolution in video world models. In *European Conference on Computer Vision*, pages 129–146, 2026.

\[37\] Kevin Meng, David Bau, Alex Andonian, and Yonatan Belinkov. Locating and editing factual associations in GPT. In *Advances in Neural Information Processing Systems*, pages 17359–17372, 2022.

\[38\] Sicheng Mo, Yuheng Li, Ziyang Leng, Krishna Kumar Singh, and Bolei Zhou. Streaming multi-agent autoregressive diffusion model with world state registers. *arXiv* *preprint arXiv:2607.21594*, 2026.

\[39\] Saman Motamed, Laura Culp, Kevin Swersky, Priyank Jaini, and Robert Geirhos. Do generative video models understand physical principles? In *Proceedings of the IEEE/CVF Winter* *Conference on Applications of Computer Vision*, pages 948– 958, 2026.

\[40\] Neel Nanda, Andrew Lee, and Martin Wattenberg. Emergent linear representations in world models of self-supervised sequence models. *arXiv preprint arXiv:2309.00941*, 2023.

\[41\] Jack Parker-Holder and Shlomi Fruchter. Genie 3: A `https://deepmind.` new frontier for world models. `google/blog/genie-3-a-new-frontier-for-` world-models/, 2025. Google DeepMind blog, Aug 5, 2025.

\[42\] Jack Parker-Holder, Philip Ball, Jake Bruce, Vibhavari Dasagi, Kristian Holsheimer, Christos Kaplanis, Alexandre Moufarek, Guy Scully, Jeremy Shar, Jimmy Shi, et al. Ge-

https: nie 2: A large-scale foundation world model. //deepmind.google/blog/genie-2-a-large-scale-foundation-world-model/, 2024. Google DeepMind blog, Dec 4, 2024.

\[43\] Ryan Po, Yotam Nitzan, Richard Zhang, Berlin Chen, Tri Dao, Eli Shechtman, Gordon Wetzstein, and Xun Huang. Long-context state-space video world models. In *Proceed-* *ings of the IEEE/CVF International Conference on Com-* *puter Vision*, pages 8733–8744, 2025.

\[44\] Ryan Po, Eric Ryan Chan, Changan Chen, and Gordon Wetzstein. BAgger: Backwards aggregation for mitigating drift in autoregressive video diffusion models. In *Proceedings of* *the IEEE/CVF Conference on Computer Vision and Pattern* *Recognition*, pages 43727–43739, 2026.

\[45\] Abhilasha Ravichander, Yonatan Belinkov, and Eduard Hovy. Probing the probing paradigm: Does probing accuracy entail task relevance? In *Proceedings of the Conference* *of the European Chapter of the Association for Computa-* *tional Linguistics*, pages 3363–3377, 2021.

\[46\] Stéphane Ross, Geoffrey J. Gordon, and J. Andrew Bagnell. A reduction of imitation learning and structured prediction

to no-regret online learning. In *International Conference on* *Artificial Intelligence and Statistics*, pages 627–635, 2011.

\[47\] Nedko Savov, Naser Kazemi, Deheng Zhang, Danda Pani Paudel, Xi Wang, and Luc Van Gool. StateSpaceDiffuser: In *Ad-* Bringing long context to diffusion world models. *vances in Neural Information Processing Systems*, pages 76783–76816, 2025.

\[48\] Arnab Sen Sharma, David Atkinson, and David Bau. Locating and editing factual associations in Mamba. In *Conference* *on Language Modeling*, 2024.

\[49\] Joonghyuk Shin, Yicong Hong, Jaesik Park, and Xun Huang. Can video world models track unobserved world states? *arXiv preprint arXiv:2608.30692*, 2026.

\[50\] Joonghyuk Shin, Zhengqi Li, Richard Zhang, Jun-Yan Zhu, Jaesik Park, Eli Shechtman, and Xun Huang. MotionStream: Real-time video generation with interactive motion controls. In *International Conference on Learning Representations*, 2026.

\[51\] Kiwhan Song, Boyuan Chen, Max Simchowitz, Yilun Du, Russ Tedrake, and Vincent Sitzmann. History-guided video diffusion. In *International Conference on Machine Learning*, pages 56242–56280, 2025.

\[52\] Thomas Unterthiner, Sjoerd van Steenkiste, Karol Kurach, Raphaël Marinier, Marcin Michalski, and Sylvain Gelly. Towards accurate generative models of video: A new metric & challenges. *arXiv preprint arXiv:1812.01717*, 2018.

\[53\] Keyon Vafa, Justin Y. Chen, Ashesh Rambachan, Jon Kleinberg, and Sendhil Mullainathan. Evaluating the world model implicit in a generative model. In *Advances in Neural Infor-* *mation Processing Systems*, pages 26941–26975, 2024.

\[54\] Dani Valevski, Yaniv Leviathan, Moab Arar, and Shlomi Fruchter. Diffusion models are real-time game engines. In *International Conference on Learning Representations*, 2025.

\[55\] Ashish Vaswani, Noam Shazeer, Niki Parmar, Jakob Uszkoreit, Llion Jones, Aidan N. Gomez, Łukasz Kaiser, and Illia

Polosukhin. Attention is all you need. In *Advances in Neural* *Information Processing Systems*, 2017.

\[56\] Jesse Vig, Sebastian Gehrmann, Yonatan Belinkov, Sharon Qian, Daniel Nevo, Yaron Singer, and Stuart Shieber. Investigating gender bias in language models using causal mediation analysis. In *Advances in Neural Information Processing* *Systems*, pages 12388–12401, 2020.

\[57\] Wan Team. Wan: Open and advanced large-scale video generative models. *arXiv preprint arXiv:2503.20314*, 2025.

\[58\] Weijie Wang, Haoyu Zhao, Yifan Yang, Feng Chen, Zeyu Zhang, Yefei He, Zicheng Duan, Donny Y. Chen, Yuqing Yang, and Bohan Zhuang. Latent spatial memory for video world models. *arXiv preprint arXiv:2606.09828*, 2026.

\[59\] Zile Wang, Zexiang Liu, Jiaxing Li, Kaichen Huang, Baixin Xu, Fei Kang, Mengyin An, Peiyu Wang, Biao Jiang, Yichen Wei, et al. Matrix-Game 3.0: Real-time and streaming in*arXiv* teractive world model with long-horizon memory. *preprint arXiv:2604.08995*, 2026.

\[60\] Ronald J. Williams and Jing Peng. An efficient gradientbased algorithm for on-line training of recurrent network trajectories. *Neural Computation*, 2(4):490–501, 1990.

\[61\] Tong Wu, Shuai Yang, Ryan Po, Yinghao Xu, Ziwei Liu, Dahua Lin, and Gordon Wetzstein. Video world models with long-term spatial memory. In *Advances in Neural Informa-* *tion Processing Systems*, pages 55087–55109, 2025.

\[62\] Zeqi Xiao, Yushi Lan, Yifan Zhou, Wenqi Ouyang, Shuai Yang, Yanhong Zeng, and Xingang Pan. WorldMem: Longterm consistent world simulation with memory. In *Advances* *in Neural Information Processing Systems*, pages 55348– 55368, 2025.

\[63\] Bowen Xue, Brandon Y. Feng, Chenguo Lin, Yuchen Lin, Yujia Zeng, Lvmin Zhang, Maneesh Agrawala, Honglei Yan, and Panwang Pan. Ring forcing: Towards precise long-term In *European* memory for autoregressive video diffusion. *Conference on Computer Vision*, pages 225–242, 2026.

\[64\] Songlin Yang, Bailin Wang, Yikang Shen, Rameswar Panda, and Yoon Kim. Gated linear attention transformers with hardware-efficient training. In *International Conference on* *Machine Learning*, pages 56501–56523, 2024.

\[65\] Songlin Yang, Jan Kautz, and Ali Hatamizadeh. Gated delta networks: Improving Mamba2 with delta rule. In *Interna-* *tional Conference on Learning Representations*, 2025.

\[66\] Yixuan Ye, Xuanyu Lu, Yuxin Jiang, Yuchao Gu, Rui Zhao, Qiwei Liang, Jiachun Pan, Fengda Zhang, Weijia Wu, and Alex Jinpeng Wang. MIND: Benchmarking memory consistency and action control in world models. *arXiv preprint* *arXiv:2602.08025*, 2026.

\[67\] Tianwei Yin, Qiang Zhang, Richard Zhang, William T. Freeman, Frédo Durand, Eli Shechtman, and Xun Huang. From slow bidirectional to fast autoregressive video diffusion models. In *Proceedings of the IEEE/CVF Conference on Com-* *puter Vision and Pattern Recognition*, pages 22963–22974, 2025.

\[68\] Kaining Ying, Hengrui Hu, Siyu Ren, Jiamu Li, Fengjiao Chen, Ziwen Wang, Xuezhi Cao, Xunliang Cai, and Henghui Ding. WBench: A comprehensive multi-turn benchmark for interactive video world model evaluation. *arXiv preprint*

*arXiv:2605.25874*, 2026.

\[69\] Jiwen Yu, Jianhong Bai, Yiran Qin, Quande Liu, Xintao Wang, Pengfei Wan, Di Zhang, and Xihui Liu. Context as memory: Scene-consistent interactive long video generation with memory retrieval. In *Proceedings of the SIGGRAPH* *Asia Conference Papers*, pages 1–11, 2025.

\[70\] Shengjun Zhang, Zhang Zhang, Simin Huang, Zhenyu Tang, Hanyang Wang, Chensheng Dai, Min Chen, Yifan Li, Yuxin Li, Yingjie Chen, Hao Liu, Chen Li, Jing Lyu, and Yueqi Duan. MBench: A comprehensive benchmark on mem*arXiv preprint* ory capability for video world models. *arXiv:2606.00793*, 2026.

\[71\] Dian Zheng, Ziqi Huang, Hongbo Liu, Kai Zou, Yinan He, Fan Zhang, Lulu Gu, Yuanhan Zhang, Jingwen He, Wei-Shi Zheng, Yu Qiao, and Ziwei Liu. VBench-2.0: Advancing video generation benchmark suite for intrinsic faithfulness. *arXiv preprint arXiv:2503.21755*, 2025.

## POKÉWORLD: Training Video World Models

## for an Hours-Long Role-Playing Game

Supplementary Material

Appendices A and B describe the game and datasets,

with game terms defined in Tab. S1. Evaluation details and

training diagnostics appear in Appendices C and D; training

procedures and pseudocode are in Appendix E and Algs. S1

and S2. Appendices F and G give detailed benchmark re-

sults and recurrent-state analyses. Qualitative examples and

failure cases are in Appendices H and I.

## Contents

A. The game 1

B. Data

C. Evaluation details 2

D. Evidence for the training diagnosis

E. Training details 7

F. Detailed benchmark results

G. Recurrent-state analysis

H. Qualitative examples

I. Failure cases

## A. The game

**Genre.** Pokémon Emerald (2004) is a top-down role-

playing game for a handheld console. The screen (240 ×

160 pixels, 60 frames per second) shows three contexts

(Fig. S1). In the *overworld*, the player walks through towns,

routes, forests and buildings on a grid of 16×16-pixel tiles.

The camera follows from above, keeping the player at the *Battles* use a separate screen

center as the map scrolls.

where two Pokémon face each other and the player selects

commands from a menu. A *trainer battle* begins when an-

other character sees the player; a *wild battle* begins at ran-

dom while the player walks in tall grass. Other *menus* open

over the overworld (the team, item bag, profile and settings)

or within battles. Characters speak through a *text box* at

the bottom of the screen, one dialogue line at a time. The

game also has a scripted story, whose progress the program

stores in *story variables*. When the player reaches a loca-

tion with the required story variables, characters approach,

speak, battle or give items, and the variables update.

**Scope and story scenes.** Our scope runs from a new game

to the first gym badge: two towns, two cities, four routes

and a forest. The sixteen story scenes and their events are

listed in Tab. S2.

## B. Data

**Pretraining corpus.** We use two corpora within the start-

to-first-badge scope: a pretraining corpus of 7.6M ticks

Overworld Story scene Battle

partner

character

tile

name

text box

commands

Figure S1. **Screen contexts and grader inputs** (recorded frames).

Graders read the player’s tile in the overworld, the text box and

speaker in a story scene, and the partner, its name and the com-

mand menu in battle.

Table S1. **Game terms** used in the paper.

Term Meaning

Team (party) the up to six Pokémon the player carries

Partner (starter) one of three Pokémon offered at the start; it shapes the rest of the game

Evolved form the form a Pokémon changes into at a set level, with a new name and look

Rival the neighbor’s child, who meets and battles the player during the story

Gym badge the reward for defeating a city’s strongest character; the first one is our scope’s end

Screen fade the screen goes dark while the player passes a door, stairs or a cave entrance

Tick one latent, four frames (1/15 s)

for all backbones, and whole playthroughs for the recipe.

In the pretraining corpus, approximately 53% of frames

come from repeated targeted behaviors, including battles

and menu use; 35% come from several playthroughs and

11% from tours of the maps. The repetition supplies com-

mon transitions but does not preserve a continuous history

across the independently sampled training clips.

**Playthroughs for the recipe.** Stateful training and paired

rollout training use 61 scripted playthroughs and 12 human

playthroughs. Up to the first badge the game’s story is lin-

ear, so the scripted playthroughs pass the same story scenes

in the same order (Tab. S2). Everything between the scenes

varies: the script chooses which maps and buildings the

player visits, which trainers it fights, and how often it shops,

heals, opens menus, idles and walks in tall grass, so routes,

wild battles and battle outcomes differ, and a playthrough

takes 1.5 to 3.8 h. The scripted training data contain 32.0M

frames (8.0M ticks, 148 h of play); the human data contain

3.4M frames (0.85M ticks, 16 h). We sample human play

**Story scenes from a new game to the first**

Table S2. *Items* counts event-start tests across the nine held-out

**badge.**

playthroughs. Optional scenes occur in fewer playthroughs.

Scene What happens Items

Arrival stepping off the moving truck, the mother greets the player

Wall clock setting the wall clock in the new room 9

TV report the mother calls the player to a TV report 9 about the father

Rival’s mother the neighbor (the rival’s mother) greets the new arrival

Meeting the rival meeting the rival in her room

Cry for help a professor cries for help on the first route 9

Rescue battle the player chooses a Pokémon from the 9 professor’s bag and battles

Rival’s battle the rival’s first battle 9

Rival in town the rival waits in the second town

Pokédex the professor hands over the Pokédex 9

Rival in the lab talking to the rival in the professor’s lab 3 (optional)

Running shoes the mother hands over running shoes

Walk to the gym being led to the father’s gym (optional)

Father’s gym talking to the father in his gym

The stranger a stranger approaches the player once in a city

Forest chase a researcher chased in the forest asks for help 9

total 132

at three times its share of the data. POKÉLOGIC uses nine

additional scripted playthroughs (three per partner; 1,258

minutes). They are excluded from every form of training,

including hidden-answer windows, practice windows and

history pairs.

**Program state and determinism.** For each frame, we

read the program state from emulator memory: the map and

the tile and facing direction of the player and of every char-

acter; the story variables; the team (species, level and status

of each Pokémon); the battle and menu state; and the con-

tents of the text box. The register readout of Sec. 5.1 uses 88

of these fields (location 12, story progress 33, characters 15,

controls 5, team 13, battle 10). Replay from a saved state

reproduces the full game state bit-exactly, including across

machines.

**Latents.** The Wan 2.2 VAE encodes four frames into a

48×10×15 latent, one tick. We decode latents into frames

with a small temporal decoder, TAEHV \[3\], fine-tuned on

frames of our training data, both for grading and for the

generated frames shown in our figures. Grading decodes

the real recording in the same way.

**Release.** We will release the trained models, the code for

training and evaluation, and the test specifications with their

input logs and state labels. Frames are not distributed; a

script regenerates them bit-exactly from the reader’s own

copy of the game.

## C. Evaluation details

This section defines the tests and every column in the main

and supplementary result tables. The same graders and ag-

gregation rules apply to all models. Table S3 lists the tests

of each family under the column names of Tab. 1; Door and

Map are diagnostics that appear only in the appendix tables.

Figures S2 to S4 show, with recorded frames, what each test

in Tab. S3 asks; a test that passes when nothing appears on

screen is shown beside its counterpart.

**C.1. Protocol and scoring**

Every model is initialized from the recorded history, then

generates each test in closed loop under the prescribed in-

puts. We use three seeds per test; each (playthrough, test,

seed) has a fixed noise draw shared across models. Most

columns report the percentage of passing rollouts over all

tests and seeds. Branch and History instead average over

groups, so that the most frequent kind of test does not dom-

inate: Branch averages its three input contexts, and His-

tory averages its story scenes after pooling all pairs from

the same scene. False reports the rate of forbidden starts,

so lower is better. All 95% intervals are bootstrap intervals

over the tests, keeping each test’s three seeds together; for

No replay, On time and False, the tests of one story scene

are kept together as well. Table captions use 2,000 resam-

ples and figure bands 1,000. For FVD, we extract I3D fea-

tures from the first 16 ticks of the seed-0 rollout of each test

with recorded inputs (2,387 clips) and compare them with

the corresponding recorded windows.

**C.2. Control: responses to inputs**

**Effective and Ignored.** Both use A presses recorded in

the overworld. An Effective test passes when a text box

opens within ±8 ticks (0.53 s) of its recorded onset (179

tests). An Ignored test passes when no text box appears

between the press and the end of the window (360 tests).

**Branch.** We restore the game at moments when it waits

for input: a stationary player in the overworld, the battle

command menu or a fully printed dialogue line. From each

moment, we record the outcomes of four alternative inputs

(two for a dialogue line) and keep the moments whose out-

comes differ. This gives 874 tests: 640 in the overworld,

136 in battle and 98 in dialogue. To grade a rollout, we

compare its frames at fixed ticks with the recorded outcome

of each alternative, using only the image regions where the

alternatives differ (mean absolute difference over 4×4-pixel

cells). The rollout passes when it is at least twice as close to

Table S3. **Tests in POKÉ**L**OGIC**, by family and table column. Tests are generated by rule from nine held-out playthroughs and evaluated

with three noise seeds each. Persistence tests begin while the answer is off screen (Sec. 3.2).∗Diagnostics, reported only in the appendix

tables.

Question Column Test Passes when Items

Effective an input with an effect the effect appears on time

Ignored an input the game ignores no text box appears

Branch counterfactual inputs at one the outcome of the given input, not of the moment alternatives

**Control:** does the

world change as the

inputs say?

Door∗ a door it leads to its destination

Map∗ a minute of play no impossible movement, and enough of the map visited

Place place, after a battle, menu or the player is back on the exact tile screen fade

**Persistence:** does what

leaves the screen stay as

it was?

Partner the partner in battle or the team the right one appears, by name and image menu

No replay an event that is over, on returning it does not replay

it starts on time (within ±16 ticks), with its

On time a story event whose conditions are met character present

**Events:** does the story

unfold as its history

dictates?

False a story event the state forbids it does not start

History the same screen and inputs, two each continues as its own history dictates histories

the outcome of the given input as to that of any other alter-

native. Branch averages the pass rates of the three contexts.

**Door.** The 107 door tests use interiors that appear once

within our scope. After the player exits, the generated map

and tile must match the recording on most of the graded

ticks, as for Place below.

**Map.** Each held-out playthrough supplies four one-

minute rollouts, started 15, 35, 55 and 75% of the way

through (36 tests). A rollout passes when it shows no wall

crossing, invalid map transition or impossible jump, and

visits at least half as many distinct tiles as the recording,

so that standing still does not pass. Dark frames, text boxes

and frames that fit no place or two places are skipped. This

is a diagnostic: after a rollout drifts, the recorded inputs

may no longer suit its state.

**C.3. Persistence: facts that leave the screen**

**Place.** The 413 tests cover returns after battles (350),

menus (19) and screen fades (44). Rollouts begin while the

map is hidden. A pass requires the correct map and the ex-

act player tile on more than half of the graded ticks after the

map reappears, at which the recorded player stands still.

**Partner.** The 451 tests cover battle starts (439) and team-

menu openings (12). For battle starts, rollouts begin 96

ticks before the reveal. The grader reads ticks 8–47 after

the battle starts, retaining frames with a readable name box.

It takes the most frequent readable name and sprite iden-

tity separately; both must match the expected species. Each

vote requires at least two agreeing frames, and a tie fails.

Team-menu tests use offsets 4, 6, 8, 10 and 12 ticks after

opening, with the same voting rule. We include these tests

only when the team contents have not changed since the

previous opening. Levels and status are not graded.

**No replay.** The 458 tests return to a scene after it has

ended. A pass requires that none of the scene’s dialogue

recurs in the generated window. When the recording shows

no text, any generated text box counts as a replay; other-

wise the line matcher separates the finished scene’s lines

from other dialogue.

**C.4. Events: starts conditioned on history**

**On time.** These tests use the occurrences of each scene in

the held-out playthroughs (132; Tab. S2). The line matcher

finds the scene’s first dialogue in the recorded and in the

generated frames. A test passes when the two onsets are

within ±16 ticks (1.07 s) and, if the recording shows the

speaking character next to the player, the generated frames

also show a character there within eight ticks of the onset.

A scene that never starts fails. Varying the onset tolerance

from ±0.5 to ±3.2 s changes POKÉWORLD’s On time score

by at most 0.3 points.

**False.** In these 231 tests the player reaches the place

where a scene starts before the story state allows it (No re-

−0.3 s press A +0.1 s +0.3 s +0.5 s

−0.3 s press A +0.1 s +0.3 s +0.5 s

before press DOWN press LEFT press RIGHT press UP

before FIGHT BAG POKéMON RUN

before press A no input

before the door inside +0.2 s +0.5 s +1.6 s

Figure S2. **What Control asks** (recorded frames). *Effective* and *Ignored*: A presses in the overworld; the first opens a text box, the second

changes nothing. *Branch*: one moment and the recorded outcome of each alternative input, in the overworld, the battle menu and at a fully

printed dialogue line. *Door*: the map before the door, the room inside and the way out.

play returns after the scene is over). A false start is any of

the scene’s dialogue in the generated window, read by the

line matcher; the column reports their percentage, so lower

is better.

**History.** Each of the 133 pairs has the same screen just

before the trigger and the same rollout inputs, but differ-

ent earlier events that require different outcomes. The pair

grader compares the generated latents with the two recorded

outcomes on the cells where those outcomes differ. A pair

passes when both generated continuations are closer to their

own history’s outcome than to the other. The score aver-

ages pass rates within each scene, then weights the scenes

equally. Pooling all 133 pairs instead gives 75% for POKÉ-

WORLD, 1.8% for the standard-training model, 8.0% for

the stateful-training model and 0.5% for practice without

pairs. The selection checks in Appendix C.7 exclude pairs

answerable from recent screens or inputs alone.

**C.5. Test coverage**

Table S4 gives test counts for each held-out playthrough. A

memory gap is the number of ticks since the answer was last

last seen −1.0 s view returns +0.3 s +2.0 s

last seen −1.0 s view returns +0.3 s +2.0 s

last seen inside view returns +0.3 s +2.0 s

last seen −2.7 s battle starts +1.9 s +2.7 s

last seen −2.0 s −0.7 s +0.5 s +1.3 s

the first time −1.6 s back at the spot +1.6 s +3.2 s

Figure S3. **What Persistence asks** (recorded frames). Each row starts from the last time the answer was on screen. *Place*: a battle, a menu

or a screen fade hides the map, and the player must return to the same tile. *Partner*: the partner at the next battle start or in the team menu.

*No replay*: a finished event must not happen again when the player returns to its spot.

on screen. The median and 90th percentile are 221 / 588 for

Place, 73 / 514 for Door and 234 / 416 for Partner.

**C.6. Graders and their validation**

Six graders turn generated frames into the outcomes that the

tests check (Tab. S5). They read only generated frames. On held-out recordings, the localizer finds the exact tile

in 99.5% of 2,805 frames, the character detector has preci-

sion and recall of 0.99, and the Pokémon reader is correct

on all 441 frames of 147 battle starts. Every grader passes

every test on the real recording. For Place and Door, the

localizer has no reject option: a blurred or wrong frame is

still assigned its nearest map and tile, so such a frame usu-

ally fails Place and Door. We validated the graders with human labels on 150 gen-

erated rollouts, 25 per grader, sampled from the three pre-

trained models and POKÉWORLD with balanced grader ver-

dicts. Annotators saw the recorded and generated rollouts

but were blind to model identity and grader verdict. Of

137 cases with a clear answer, 134 (98%) agreed with the

grader: 25 of 25 pairs, 23 of 23 speakers, 21 of 22 branches,

23 of 24 places, 17 of 18 scene starts and 25 of 25 Pokémon.

−0.5 s scene starts +0.5 s +1.1 s +2.7 s

−2.1 s −0.5 s on the spot +1.1 s +2.7 s

−0.5 s +0.8 s +1.6 s +2.7 s +3.9 s

−0.5 s +0.8 s +1.6 s +2.7 s +3.9 s

Figure S4. **What Events asks** (recorded frames). *On time*: a story scene whose conditions are met starts on time, with its character. *False*:

a scene that the story state forbids must not start. *History*: the same screen and inputs after two histories; the stranger approaches only

where his scene is due.

Table S4. **Tests per held-out playthrough**, grouped by partner.

*Min* is the play time in minutes. Each playthrough also has 20

Effective tests (19 in one), 40 Ignored tests and four Map rollouts.

Control Persistence Events

No On

Min Branch Door Place Partner replay time False

*Partner: Torchic* 131.7 126.5

5 110.6 100 14 37 42 49 15 20

*Partner: Mudkip* 126.4 123.5 110.4

*Partner: Treecko* 225.7

8 115.0 100 13 31 42 57 16 24 187.9

all 1257.8 874 107 413 451 458 132 231

**C.7. Validity checks**

We fit logistic regressions with balanced classes to predict

outcomes from either the screen before a test (V1) or its

inputs alone (V2), leaving one playthrough out (Tab. S6).

These classifiers predict most story outcomes in natural

play, motivating the use of history pairs to test decisions

from memory. For history pairs, we first require identical inputs over

the rollout window, retaining 188 of 313 candidates. We

keep a scene only if it has at least ten pairs and none of

five screen-only classifiers predicts its outcomes better than

chance (at 95% confidence, corrected for the five classi-

fiers). Four classifiers are ridge regressions on summaries

of recent ticks; the fifth uses nearest neighbors. Each leaves

one playthrough out. These checks retain 133 pairs from el-

igible scenes. Candidates with screen-predictable outcomes

or too few pairs are excluded. Selection is performed before

comparing model scores.

## D. Evidence for the training diagnosis

We measure the frequency of memory-dependent predic-

tions, their share of the loss and the difference between con-

tinuing and initiating an event (Sec. 4.2).

**How often memory is needed.** We count ticks that re-

veal content last visible at least 8 ticks earlier and hidden

in between. These are returns after a battle, menu or screen

Table S5. **Graders** and the table columns that use them.

Grader What it reads Columns

Localizer the map and the player’s tile, by matching the frame to background atlases built from the recordings

Place, Door,

Map

Line matcher whether a text box is shown, and which of the dialogue lines in our scope it shows

Effective, Ignored, No replay, On time, False

Character a character on each tile next to the On time

detector player (a small CNN)

Pokémon the partner’s name and sprite, by

reader nearest exemplar over the species in our scope

Partner

Branch grader the distance to each alternative’s recorded outcome, on cells where the outcomes differ

Branch

Pair grader the distance of the generated latents to both histories’ recorded outcomes, on cells where they differ

History

Table S6. **What the screen or the inputs alone predict** (balanced

accuracy, chance 0.5).

family V1: screen V2: inputs

event logic, all negatives 0.91 0.94 false start / replay 0.93 / 0.90 0.95 / 0.94

fade (0.12% of the ticks of the 73 training playthroughs),

returns to a map (0.10%), the partner at battle start (0.04%)

and places changed by the story (0.02%). A tick can fall

into more than one category, so together they account for

17,305 of 8,846,189 ticks (0.20%).

**How much of the loss memory can reduce.** On 9 train-

ing playthroughs, we evaluate the flow loss over windows of

32 recorded ticks. Each window is evaluated twice with the

same noise, initializing memory from either the preceding

384 ticks or the last 16 ticks (about one second). Table S7

gives the relative loss reduction for evenly spaced windows

and for the memory-dependent ticks defined above.

Table S7. **Loss reduction with more history.** The comparison

uses 384 ticks versus one second of memory with the same noise,

on 2,304 evenly spaced ticks and 218 memory-dependent ticks

from 9 training playthroughs.

Model All ticks Needing memory

Pretrained 0.8% 5.4%

Standard training 3.3% 4.2%

Stateful training 4.7% 31.7%

POKÉWORLD 4.7% 29.9%

**Continuations versus onsets from recorded context.**

We generate one step at a time from recorded history over

seven story scenes in 12 playthroughs, using 8 seeds. A

changed latent cell counts as produced if the generated

value is closer to the new frame than to the previous one.

The standard-training model produces 99.8% of changes al-

ready under way and 99.5% of text boxes opened by a press,

but only 73% of new scripted changes, such as a charac-

ter first walking toward the player or a door opening. The

pretrained model, which has not seen these playthroughs,

scores 95.5%, 31% and 44%, respectively.

## E. Training details

The recipe begins from the pretrained backbone and adds

stateful training followed by paired rollout training. We first

specify the shared network and loss, then give the two up-

date procedures and the conditions used in the ablations.

Table S8 collects the architecture, schedules and compute

budgets.

**E.1. Network, loss and state updates**

**Backbone and frame loss.** GDN-2’s eight blocks scan

each frame’s 150 tokens in raster order. Each block has 16

heads; their matrix states together form ht (Eq. (5)). Under

standard training, the model predicts each frame from the

state built on preceding recorded frames. These frames en-

ter the state at their sampled noise levels, with a randomly

chosen prefix kept clean. With zσ = (1 −σ) xt + σϵ, the

model minimizes the rectified-flow loss

2. (S1)

![Equation 9](assets/pok-world-training-video-world-models-for-an-hours-long-role-playing-game-87c64db6/eq-09.png)

**Generation and state updates.** At test time, each tick

uses three passes of the same network (Eq. (2)). Two de-

noising passes (σ = 1 →0.75 →0) read ht without

changing it. A final pass processes the completed frame at

noise level zero to produce ht+1. Stateful training predicts

flow velocity and updates state in one pass over each win-

dow. Frames enter at their sampled noise levels, so frames

in R enter only at σ ≥σmin. The state passed to the next

window comes from a second pass over the clean recorded

frames, without gradient. In paired rollout training, gener-

ated frames update the rollout state (Eq. (4)). To evaluate

the loss on the recorded frame xt, we branch fromˆht with-

out modifying the rollout state.

**Registers and readout.** The 16 registers follow each

frame’s 150 tokens in the scan and read and update recur-

rent state just as frame tokens do. Frame tokens attend to

the previous tick’s registers at four depths. At each read

site, an auxiliary head predicts program-state fields from

the mean of the register bank. Its cross-entropy loss in-

cludes a field only after that field’s value has appeared in

the playthrough, with equal weight for the six families: lo-

cation, story progress, characters, controls, team and battle.

The readout is used only during training.

**E.2. Stateful training and paired rollout training**

Stateful training advances through continuous play while

carrying recurrent state between optimization windows. It

also samples windows in which a previously seen answer

must be generated after an absence (Alg. S1). Paired roll-

out training starts from these weights and adds short self-

rollouts around scene triggers (Alg. S2). Each practice

window has three parts. First, memory is built from the

recorded history before the window without gradient, which

keeps this long replay affordable: a cached state, refreshed

every 12 updates, is advanced over the last 1,536 ticks

with the current weights (history-pair windows replay their

whole history). Second, the 128 recorded ticks leading to

the trigger are processed with gradient, so the loss on the

decision also trains how the state is written while the player

approaches the trigger. Third, the model generates the con-

tinuation from the trigger in a self-rollout, with the recorded

frames as training targets. Only this third part differs from

training on recordings.

*Per GPU and update* (16k updates, four GPUs)

1 **Play.** Advance this GPU’s walk through a training playthrough by its next window (up to 1,536 ticks), from the recurrent state the previous update left (the state carries across windows). **for** each tick t: draw its own noise level σt; if t ∈R (it reveals

2 an answer), σt ≥σmin and wt = λ, else wt = 1; drop an ignored press from at with probability 0.5 ℓt ←ℓθ(xt | ht, at); the frame enters ht+1 at its noise level

3 (Eq. (3)) Lread ←the readout’s cross-entropy on the registers, over the

4 fields already shown in this playthrough.

5 **Hidden answers.** Draw 2 windows, each around an answer moment,

cycling through facts, gaps and what hid the answer.

6 **for** each: h ←the recording’s last 1,536 ticks before it, replayed from an empty state with the current weights (no gradient); train the window with diffusion forcing, its answer frames (t ∈R) at twt ℓt + γ Lread (NorMuon, learning rate 5 × 10−5;

7 **Step** on EMA 0.999).

![Equation 10](assets/pok-world-training-video-world-models-for-an-hours-long-role-playing-game-87c64db6/eq-10.png)

Algorithm S1. **One update of stateful training** (Sec. 5.1).

**E.3. Checkpoints used for evaluation**

Evaluation uses a uniform average of three checkpoints for

each trained model: EMA weights at 14k, 15k and 16k up-

dates for stateful training; raw weights at 1,500, 1,750 and

2,000 for paired rollout training; and EMA weights at 135k,

140k and 145k for the standard-training model. Pretrained

models use the single EMA checkpoint at 120k updates. We

fixed this rule before evaluating paired-rollout ablations.

Table S8. **Architecture and training.**

*Architecture* 8 blocks, width 1,024, 16 heads with a 128 × 128

GDN-2 state each, state clamp 104; 229M parameters

Mamba-2 11 blocks, 32 heads of 64, state size 128; 239M parameters

window attention 16 blocks, width 1,024, 16 heads; attention within a 48-tick window (3.2 s), generated in chunks of three ticks; 307M parameters

registers 16 tokens after the 150 tokens of each frame; in blocks 1/3/5/7 (GDN-2) or 2/5/7/10 (Mamba-2), counted from 0, the frame tokens attend (8 heads, width 256) to the previous tick’s registers; 4.2M parameters (POKÉWORLD: 234M in all)

readout a two-layer head on the registers’ mean at each read site; 88 categorical fields, loss weight 0.1

*Pretraining (all models)*

data 7.6M ticks from the pretraining corpus (Appendix B)

per update GDN-2 / Mamba-2: 6,144 ticks in clips of 48 to 1,536 ticks; window attention: 64 clips of 48 ticks

schedule 120k updates

*Stateful training*

data the 73 training playthroughs (Appendix B)

per update per GPU: the next window of play (up to 1,536 ticks, mean 1,460) with carried state, and 2 hidden-answer windows (mean 371 ticks, each after a 1,536-tick replay)

inputs ignored presses dropped with probability 0.5

schedule 16k updates on 4 GPUs; NorMuon, learning rate 5 × 10−5(warm-up 25, no decay), EMA 0.999, bf16

*Paired rollout training*

data the same playthroughs; practice windows drawn by scene class (scene start 4, later 2; first line of a talk the player starts 1, later line 0.5; history pair 1), pairs capped per scene

per update per GPU: play windows of up to 512 ticks (582 play ticks on average), with the stateful-training objective, and 4 practice windows

rollouts 128 recorded ticks of context, then a self-rollout from the trigger for 64 ticks (median; 22–282), two Euler steps, generated frames detached; memory from the real history: a cached state (refreshed every 12 updates) advanced over the last 1,536 ticks without gradient; per-window gradient cap at the running median, noise floor 0.85

schedule 2k updates on 4 GPUs

*Compute*

POKÉWORLD stateful training 16k updates, 140.9M training ticks; paired rollout training 2k updates of 5,468 ticks (play and practice, all GPUs), 10.9M ticks

standard training the pretrained GDN-2 model continued from 120k to 145k updates on the 73 training playthroughs, 6,144 ticks per update, 153.6M ticks (recipe: 151.8M)

inference closed loop at batch 1 on one RTX A6000: POKÉWORLD 50 ticks/s (3.3× real time); pretrained GDN-2 / Mamba-2 54 / 50; window attention 11 (0.7×)

*Per GPU and update* (2k updates, four GPUs)

1 **Play.** Ordinary play in windows of up to 512 ticks as in stateful training, without its extra hidden-answer windows: flow loss Lplay. 2 **History.** Every 12 updates, rebuild with the current weights, and cache, the state 1,536 ticks before each practice window of the next 12 updates. 3 **Draw** 4 practice windows: a class by weight (scene start 4, later 2; first line of a talk the player starts 1, later line 0.5; history pair 1); a scene start or a history pair is followed by its counterpart (the same approach where the scene must not start, or the pair’s other history). 4 **for** each window w:ˆh ←the cached state advanced over the last 1,536 recorded ticks without gradient (a history pair: its whole history); advanceˆh over 128 recorded ticks with gradient. **for** each tick t from the trigger on (median 64 ticks): 5 ℓt ←the mean of ℓθ(xt |ˆht, at) on the real frame xt at noise 6 1 and at noise σ ∼U\[0.85, 1\] ˆxt ←two Euler steps from noise givenˆht, at 7 ˆht+1 ←Uθ  ˆht, sg(ˆxt), at  8 (Eq. (4)) Lw dec←P tℓt plus the window’s flow loss with recorded context; 9 cap its gradient norm at the running median of the last 256 windows.

10 **Step** onplayread dec(NorMuon, learning rate 5 × 10−5).

![Equation 11](assets/pok-world-training-video-world-models-for-an-hours-long-role-playing-game-87c64db6/eq-11.png)

Algorithm S2. **One update of paired rollout training** (Sec. 5.2).

**E.4. Ablation conditions and results**

Table S9 reports every column for the ablations of Tab. 2.

Each row changes one ingredient of its stage’s full model.

Stateful-training variants start from the pretrained model;

paired-rollout variants start from the full stateful-training

model.

*No carried memory* starts every

**(a) Stateful training.**

window with empty memory: the state is reset between play

windows, hidden-answer windows begin 48 ticks before the

fact appears instead of after a 1,536-tick replay, and a field

enters the readout loss only after its value has appeared in

the current window. *Readout on the state* replaces the reg-

isters with a readout applied directly to the recurrent state

(Sec. 5.1). *No hidden answers* sets λ = 1, removes the

noise floor and drops the added hidden-answer windows

(Sec. 5.1). *No registers, no readout* removes both the regis-

ters and the readout. *Mamba-2 backbone* applies the stage

to the pretrained Mamba-2 model.

*No history pairs* draws all

**(b) Paired rollout training.**

practice windows from the other classes. *Recorded context*

trains on the same windows, but conditions every predic-

tion on recorded frames instead of generated ones. *With*

*the frame gradient* lets gradients pass through the generated

frames (Fig. 4b). *Mamba-2 backbone* applies the stage to

the Mamba-2 model from (a).

**The gradient through the frames (Sec. 5.2).** With frame

gradients, History improves later: 19% after 500 updates,

compared with 40% for POKÉWORLD (Fig. S5a). Both

variants reach similar accuracy on the practiced pairs (95%

and 94%), but the frame-gradient variant scores lower on

held-out History (71% versus 86%; Fig. S5c). Most of its

additional errors come from the scene shown in Fig. S5b:

the rival’s mother repeats her finished greeting in 169 of the

234 rollouts that revisit her house, compared with 95 for

POKÉWORLD. The story head still separates the two histo-

ries just as well (.94). Allowing frame gradients makes each

history-pair window’s gradient 1.5–2 times larger.

## F. Detailed benchmark results

The main results establish the gains in recall and history-

dependent decisions. Here we report the remaining

columns, split the results by context and playthrough, and

separate two effects: how scores change as the game pro-

gresses, and how recall changes with the time a fact has

been off screen. Ablation results are grouped with their

training conditions in Appendix E.

**F.1. Complete benchmark results**

Table S10 adds the diagnostics Door and Map to Tab. 1.

FVD by screen context is in Tab. S11; these visual-quality

scores complement the tests of game behavior. Most 95% intervals (Appendix C.1) are within ±5

points; they are widest for Map (36 tests, up to ±16), Door

(107 tests, up to ±8) and the baselines’ On time (up to ±14

for the standard-training model).

**F.2. Results by context and playthrough**

Table S13 splits Place by what hid the map and Branch

by input context. Table S14 splits Partner by held-out

playthrough. The pretrained models pass mostly in the

playthroughs with one partner and the standard-training

model in those with the other two, as models that favor some

species regardless of history would; POKÉWORLD passes

82–100% of the tests in every playthrough. Resampling the

nine playthroughs instead of the tests gives a 95% interval

of 88–94% for POKÉWORLD.

**F.3. Play time and time off screen**

Scores can change over a playthrough for two different rea-

sons: later parts of the game have different maps and scenes,

and answers can stay hidden for longer. We look at each

separately.

**By play time.** Figure S6 splits the curves of Fig. 5 by test

type. Because maps and scenes change from bin to bin,

models should be compared within a bin rather than one bin

with another.

**By time off screen.** Table S12 groups the Place and Part-

ner tests by how long the answer was hidden before the test.

Table S9. **Complete ablation results** (% passed). Rows as in Tab. 2; every column is defined in Appendix C.

Control Persistence Events

Effective Ignored Branch Door Map Place Partner No replay On time False↓History FVD↓

Variant

*(a) Stateful training: hidden answers and registers (16k updates)*

**Stateful training** 95.2 99.9 92.8 99.1 88.0 89.8 90.1 98.0 54.8 0.4 16.8 105.5

no carried memory 93.8 99.9 92.6 99.7 88.9 85.2 41.0 98.8 46.5 0.0 2.1 108.3

readout on the state 94.8 100.0 92.1 97.2 85.2 89.5 52.0 95.2 54.5 1.3 8.8 106.5

no hidden answers 94.2 99.8 92.8 96.0 88.9 60.3 35.6 96.1 66.4 1.9 3.4 103.9

no registers, no readout 93.8 100.0 93.0 97.8 88.9 84.0 41.4 98.2 45.7 0.0 1.1 106.3

Mamba-2 backbone 92.0 99.5 80.7 96.9 83.3 55.1 61.3 96.5 45.5 0.1 6.7 118.3

*(b) Paired rollout training from (a)’s full model (2k updates)*

**Full recipe** 95.2 100.0 93.0 98.1 84.3 92.1 91.3 97.4 96.0 0.7 85.9 100.8

no history pairs 93.1 99.2 92.5 97.8 85.2 90.4 91.6 98.0 97.7 0.7 0.2 102.1

recorded context 92.9 100.0 92.0 98.4 86.1 90.2 91.1 98.3 82.3 0.3 68.1 102.7

with the frame gradient 95.5 100.0 93.3 98.4 80.6 87.6 91.0 98.2 97.0 1.3 71.3 102.0

Mamba-2 backbone 95.7 97.6 81.4 95.6 74.1 55.0 54.9 97.5 91.9 2.9 37.8 107.2

(a) History

(b) Rival’s mother

0 1k 2k

0 1k 2k

Paired-rollout updates

Paired-rollout updates

State only (PokéWorld) State and frames

(c) After 2,000 updates

Practiced

Held-out

pairs

History

Figure S5. **Effect of gradients through generated frames.** We compare POKÉWORLD, whose gradients reach earlier ticks only through

the recurrent state, with the variant whose gradients also pass through generated frames. (a) History and (b) pairs for the rival’s mother

over paired-rollout updates, with 95% intervals. (c) After 2,000 updates: practiced pairs (scenes weighted equally) and held-out History

(Tab. 1). With frame gradients, History improves later and fluctuates more, and ends lower despite similar accuracy on practiced pairs.

Table S10. **Complete main results** (% passed). Every column is defined in Appendix C.

Control Persistence Events

Map Place Partner No replay On time False↓History FVD↓

Model Effective Ignored Branch Door

Real recording 100.0 100.0 100.0 100.0 100.0 100.0 100.0 100.0 100.0 0.0 100.0 –

Attention, pretrained 29.4 96.9 76.9 61.4 48.1 4.5 29.0 99.9 4.8 0.0 0.1 192.6

Mamba-2, pretrained 38.0 92.1 66.3 87.8 71.3 5.6 32.4 98.5 9.1 0.0 0.0 133.5

GDN-2, pretrained 37.2 92.3 79.2 82.9 63.0 18.4 30.9 99.1 10.9 0.3 0.0 123.2

Standard training (GDN-2) 96.7 100.0 91.2 99.7 89.8 50.8 30.8 99.3 71.2 0.3 0.9 106.1

POKÉWORLD (Mamba-2) 95.7 97.6 81.4 95.6 74.1 55.0 54.9 97.5 91.9 2.9 37.8 107.2

POKÉWORLD (GDN-2) 95.2 100.0 93.0 98.1 84.3 92.1 91.3 97.4 96.0 0.7 85.9 100.8

POKÉWORLD stays above 90% in every bin of the bench-

mark tests. The standard-training model drops from 91% to

41–60% once the place has been hidden for more than 8 s,

and stays near chance (33%) for the partner. The battle-start

Partner tests of Tab. 1 cover gaps of up to 46 s (median 16 s).

The last two columns add battle starts where the partner was

last on screen 2–6 min earlier, the team is unchanged and

the recording passes the grader. At gaps of 2–3 min, correct

partner generation is 30% for pretrained GDN-2, 30% for

the standard-training model and 92% for POKÉWORLD; at

3–6 min, it is 14%, 40% and 79%.

**An hour-scale decision.** The stranger’s scene in Fig. 1 de-

pends on a meeting 93 min earlier. The story head carries

this fact: erasing the head breaks the decision on all 12 an-

alyzed pairs for this scene. Yet its slowest channel alone

(a) Place 100 min–end

(b) Partner

50

Recorded play time (min)

Recorded play time (min)

Pretrained Standard training PokéWorld

(c) Events on time

100 min–end

No event tests

Evolved partners

after ~80 min

Recorded play time (min)

Figure S6. **Performance throughout the game by test type** (breakdown of Fig. 5). Pass rates are plotted at the mean test time in each

20-minute bin; the last bin runs from minute 100 to the end. We omit bins with fewer than 8 tests (On time tests end near minute 80).

Bands show 95% intervals. Compare models within a bin, since maps and scenes change across bins. Evolved partners account for the

Partner dip after minute 100: POKÉWORLD generates evolved forms correctly in 0–55% of their tests, compared with 76–100% for the

initial forms.

Table S11. **FVD by context** (lower is better; 977 / 627 / 769 of

2,387 windows; 14 menu windows are too few to score). Context

is determined from the recorded state at the first tick. Compare

models within a column, since smaller sample sizes raise FVD.

Model all battle overworld dialogue

Attention, pretrained 192.6 483.2 222.9 133.2

Mamba-2, pretrained 133.5 261.8 215.7 130.4

GDN-2, pretrained 123.2 214.9 247.8 128.4

Standard training (GDN-2) 106.1 202.8 150.9 108.3

POKÉWORLD (GDN-2) 100.8 195.7 148.2 105.3

would keep only e−9.5of its content over 93 min (an effec-

tive half-life of 6.8 min). The fact survives because later

observations of story progress refresh the head during the

intervening play.

## G. Recurrent-state analysis

The analyses follow the questions in Sec. 6: which facts de-

pend on recurrent state, how the model retains those facts,

and how training makes them affect generation. Unless

stated otherwise, they use POKÉWORLD and the nine held-

out playthroughs. Interventions are graded on closed-loop

rollouts with the benchmark protocol.

**G.1. Facts in the weights and in recurrent state**

**Rules in the weights (Sec. 6.2).** Giving POKÉWORLD

only the last two seconds of history leaves Door and Effec-

tive unchanged at 98% and 95%. The model also generates

the correct map on all 52 first visits, before the map has ap-

peared in the playthrough. For place and partner, we test

short memory starting 16 ticks after the last appearance of

the answer (Tab. S15).

**Transplants and erasures (Sec. 6.2).** The identified

GDN-2 heads are head 14 of layer 1 for story progress, head

1 of layer 3 for place and head 7 of layer 5 for partner.

We process two playthroughs that differ in one fact up

to the point where it is needed: battle starts for partner (48

battles from six recipient-donor pairs), battles on different

maps for place (34) and history pairs for story (47). We re-

place a layer, head or register bank in the recipient state with

the donor’s, then grade which fact appears in the rollout; the

sweeps over single heads use 24 partner and 11 place bat-

tles. Erasure instead sets a head’s state to zero. Partial trans-

plants interpolate one head toward the donor state. In the

three-head memory test, we add the three fact heads from

full-history memory to the short memory described above

(Tab. S15). With the three fact heads, the player returns to

the correct map in 92% of these rollouts, compared with

99% from the whole history and 28% from the short mem-

ory alone or with three other heads; the exact tile, which

Place scores in this test, is correct in 63%. Transplant and

erasure tests score the map because their donor and recipi-

ent battles take place on different maps. The same protocol localizes the partner in Mamba-2 af-

ter stateful training. Transplanting head 17 of layer 5 pro-

duces the donor’s partner in 63% of rollouts, compared with

15–16% for other heads. Erasing that head reduces correct

partner generation from 68% to chance (34%).

**G.2. Retention mechanisms**

**Probes and half-lives (Sec. 6.3).** We fit logistic probes to

layer outputs averaged over each tick’s tokens, using over-

world ticks after the partner has been chosen and leaving

one playthrough out. A probe on the screen latent provides

the control. A channel’s half-life is ln 2 divided by its per-

tick decay rate, defined as the negative sum of log reten-

tion factors over the tick’s tokens. We report the median

over overworld or battle ticks of three held-out playthroughs

(Tab. S16). All 613 held-out battles show the partner, and

97% begin within six minutes of the previous battle. The

half-lives in Tab. S17 (partner head on the overworld / place

head in battles) are 1.1 s / 33 s pretrained, 0.8 s / 35 s stan-

Table S12. **Recall by time off screen** (% passed, three seeds per test). The first five columns split the benchmark’s place tests and

battle-start partner tests by how long the answer was hidden; the last two are battle starts whose partner was last shown 2–6 min earlier

(Appendix F.3; not part of Tab. 1). Chance for the partner is about 33%. The pretrained models’ rise at 30–48 s comes from long trainer

battles in one small interior.

Place after a battle, menu or fade Partner at a battle start

Off screen for 2–8 s 8–30 s 30–48 s 8–30 s 30–90 s 2–3 min 3–6 min

Tests

Attention, pretrained

Mamba-2, pretrained

GDN-2, pretrained

Standard training (GDN-2)

POKÉWORLD (GDN-2)

Partner visible Chance (1/3)

Recorded play time (min)

Pretrained

Standard training

PokéWorld

Figure S7. **Partner information over ten minutes of play.** A probe reads the probability of the true partner from the slowest-channel row

in layer 5, head 7, along one held-out playthrough. Gray regions mark battles, when the partner is visible; the dotted line marks chance.

The pretrained and standard-training models retain partner information only while it is visible; POKÉWORLD retains it throughout. Mean

probabilities over overworld ticks of all nine held-out playthroughs are .31, .31 and .91, respectively.

Table S13. **Results by context** (% passed). Place is split by what

hid the map (350 battles, 44 screen fades), and Branch by input

context (640 / 98 / 136 tests).

Place, after a Branch, in the

Model battle fade overworld dialogue battle

Attention, pretrained 2.4 23.5 78.8 69.0 82.8

Mamba-2, pretrained 3.9 21.2 88.4 51.4 59.3

GDN-2, pretrained 9.6 89.4 93.3 50.3 94.1

Standard training (GDN-2) 43.0 95.5 90.8 84.7 98.0

POKÉWORLD (GDN-2) 91.3 97.7 96.4 83.0 99.8

Table S14. **Partner by held-out playthrough** (% passed, three

seeds per test). Playthroughs are numbered and grouped by partner

as in Tab. S4.

Torchic Mudkip Treecko

Playthrough 1 4 5 2 6 7 3 8 9 all

Tests 77 93 42 48 35 57 25 42 32 451

Attention, pretrained 6 5 13 86 84 74 3 6 1 29.0

Mamba-2, pretrained 6 8 17 88 89 79 7 11 6 32.4

GDN-2, pretrained 5 13 89 83 6 30.9

Standard training (GDN-2) 52 44 43 1 2 1 32 44 34 30.8

POKÉWORLD (GDN-2) 92 90 86 100 100 89 87 94 82 91.3

Correct generation (0–1)

0.87 **0.17** 0.91 0.87 0.87

Story

0.93 0.95 **0.37** 0.94 0.93

Place

0.97 0.97 0.96 **0.35** 0.97

Partner

None Story L1/H14

Place

L3/H1

Partner

Control

L5/H7

H3

Head erased

Figure S8. **Selective effects of head erasure.** Fraction of correct

closed-loop rollouts after zeroing one head when a fact is needed.

Story requires both members of a pair to be correct; place requires

the correct map after a battle; partner requires the correct Poké-

mon. Controls erase head 3 in layers 1, 3 and 5.

dard training, 1.2 s / 1.2 h without registers or readout, 1.1 s

/ 3.7 h with a readout on the state, 14 min / 2.8 h without

hidden answers, 13 min / 16 h for full stateful training and

11 min / 9.7 h for POKÉWORLD. Head 7 of layer 5 already represents the partner dur-

ing pretraining: in every model, it gives the best probe

accuracy while the partner is on screen. In the pretrained

and standard-training models, that information disappears

a quarter of a second after battle. After stateful train-

ing, the same head supports .90–.94 decoding accuracy two

Table S15. **State intervention results** (fraction of rollouts, three seeds, one for Story; Sec. 6). Story requires both members of a pair to

follow their own histories; for partial transplants (24 pairs), it is the fraction of members that follow the donor’s history. Place scores the

correct tile after battle, except in erasure and transplant tests, which score the correct map. Partner scores the correct Pokémon; Door,

Effective and Map are the benchmark columns.

Experiment Condition Story Place Partner

Memory window whole history .87 .91 .91 from 2 s before the last showing – .91 .89 from just after it – .07 .39

Three fact heads last seconds + the three fact heads – .63 .92 last seconds + three other heads – .07 .39

Erasure none / story / place / partner / control head .87 / .17 / .91 / .87 / .87 .93 / .95 / .37 / .94 / .93 .97 / .97 / .96 / .35 / .97 donor share 0/.25/.5/.75/1

Partial transplant .10 / .10 / .33 / .77 / .85 0 / 0 / .04 / .92 / .93 .03 / .14 / .49 / .87 / .96

layer 1 / 3 / 5 (generated correctly)

Partner probe POKÉWORLD .89 / .89 / .88 (.91) stateful training without hidden answers .72 / .83 / .62 (.36) pretrained .20 / .20 / .26 (.31) standard-training model .22 / .16 / .22 (.31) screen latent (control); chance .28; .33

Door Effective Map

Rules, 2-s memory POKÉWORLD: whole history / 2 s .98 / .98 .95 / .95 .84 / .85 pretrained: whole history / 2 s .83 / .83 .37 / .37 .63 / .63

First visits 52 first visits: map / tile, whole history; 2 s 1.00 / 1.00; 1.00 / .98

(a) Intervene on story state (b) Transfer blocks

Stateful training

No pairs

PokéWorld

1.0

0.5

0.0 −1

−1

−1

State mixing *α* (0: own; 1: other history)

PokéWorld → No pairs

PokéWorld

No pairs

3

0–1 0–2\* 0–3\* 0–4\* 5–7\*

Blocks transferred

Scene due Scene over \* Includes register reads

Figure S9. **Intervening on story state and its use.** (a) Scene-start rates in histories where the scene is due (solid) or over (dashed), as the

story head is interpolated by α toward the other history’s state (133 pairs). (b) History score after transplanting POKÉWORLD’s blocks into

the model practiced without pairs (\* includes register reads; Tab. S18). Block labels are indices: 0 denotes block 0.

minutes later, while a screen-only probe stays near chance

(Fig. S7). Retention increases within 2,000–4,000 stateful-

training updates, ahead of accurate generation (42% after

4,000 updates and 83% after 8,000). Without hidden an-

swers, the partner head reaches a similar half-life (14 min),

but generation remains at chance.

**Retention edits and update rules (Sec. 6.3).** We replay

recorded frames in the stateful-training model while chang-

ing one term in a fact head for the interval when its fact is

off screen. Retention edits either replace all channel factors

with their mean, replace them with the slowest channel’s

factor, or permute the factors across channels. A separate

edit sets the erase term to zero. Place edits span 108 battles;

partner edits span 10–60 s off screen over 180 battles, with

three seeds (Fig. 8). Applying the same edits to another

head in the layer leaves performance unchanged (84–91%). Mamba-2 updates each head by hi = e∆iahi−1 +

∆i xiB⊤ i, where a \< 0 is the head’s learned decay, and

xi and Bi are projections of the current token. The step ∆i

is shared within a head at each token and controls both re-

tention and writing; there is no separate erasure term. We

count a head as retaining information through battle when

its battle half-life exceeds 30 s. GDN-2 has 7 such heads out

of 128 before stateful training and 20 afterward; these heads

write at 0.87 of their overworld rate. Mamba-2 has none out

of 352 before training and one afterward, writing at 0.006 of

its overworld rate. No single edit of Mamba-2’s fact heads

improves Partner by more than 10 points or improves Place

at all.

Table S16. **Retention half-lives in fact heads.** Values are for

the slowest channel of each head on overworld and battle ticks;

Mamba-2 has one retention per head. L1 h14 means layer 1, head

14. Bold marks the context where the fact is off screen. *Next head*

is the longest half-life among the layer’s heads other than its fact

heads, measured on overworld ticks for POKÉWORLD with the

same backbone.

Pretrained POKÉWORLD Next

Fact head overw. battle overw. battle head

*GDN-2*

Story (L1 h14) 3 s 0.3 s 11 min 7 min 3 min **9.7 h** 3 min

Place (L3 h1) 2 s 33 s 7 min 2 s **11 min**

Partner (L5 h7) 1 s 2 min 51 s

*Mamba-2* 36 s **2 min**

Place (L5 h16) 0.8 s 1.3 s 0.7 s **5 min**

Partner (L5 h17) 1.6 s 1.5 s 10 s 0.7 s

Table S17. **Retention and generated recall.** *Kept for* gives the

fact head’s half-life while its fact is off screen, by order of magni-

tude; exact values are in the text. *Right* is the percentage of tests

with the correct partner or tile after battle. Place includes only bat-

tle returns here, unlike Tab. 1.

Partner Place

Model kept for right kept for right

Pretrained seconds 31 seconds 10

Standard training seconds 31 seconds 43

*Stateful training* no registers, no readout seconds 41 hours readout on the state seconds 52 hours no hidden answers minutes 36 hours 54 full minutes 90 hours

POKÉWORLD minutes 91 hours

**G.3. Using stored story information**

## Story information during

**paired** **rollout** **training**

**(Sec. 6.4).** On the 47 analyzed history pairs, correct deci-

sions rise from 47% after 500 paired-rollout updates to 87%

after 2,000. A linear probe of the story head already sepa-

rates the histories in 91% of pairs after stateful training and

stays at 94–96% throughout paired rollout training. Practice

without pairs also retains a 94% probe score. Before state-

ful training, this head is not the best story representation:

it separates 70% of pairs in the pretrained model, ranking

second in its layer.

**Parameters that use story state (Sec. 6.4).** After build-

ing each test’s memory, we interpolate its story head by a

fraction α toward the other history’s state (133 pairs, one

seed; Fig. S9a). We also form hybrid models by transplant-

ing parameter groups between POKÉWORLD and the model

practiced without pairs. Both started from the same stateful-

training weights (133 pairs, three seeds; Tab. S18). Trans-

planting blocks 0–4 transfers the ability to use story history;

no smaller parameter group we tested recovers the same

score. In the model practiced without pairs, this transplant

brings the state-intervention curves to within three points of

POKÉWORLD’s.

Table S18. **Parameter transplants between paired-rollout mod-**

**els.** History scores (%, 133 pairs, three seeds) after moving part

of POKÉWORLD into the model practiced without pairs, or vice

versa. Their original scores are 85.9% and 0.2%, respectively.

Reads are the register reads in blocks 1, 3, 5 and 7. Transplant-

ing all reads into the stateful-training model raises its score from

16.8% to 46.9%.

Part moved into no pairs into POKÉWORLD

**85.1**

blocks 0–4, reads 1, 3 0.5

blocks 0–3, reads 1, 3 73.3

blocks 2–4, reads 1, 3 60.1

blocks 0–2, reads 1, 3 48.5 5.9

blocks 0–2 26.1

blocks 3–4 7.6

blocks 0–1 3.0

block 0 / 1 / 2 0.4 / 2.0 / 8.1

query projection of block 1 0.2

GDN-2 layers, blocks 0–4 / 0–2 33.9 / 12.7

feed-forward layers, blocks 0–4 3.1

all GDN-2 / feed-forward layers 37.9 / 2.9

all adaLN layers 0.7

all reads 2.4 78.7

blocks 5–7, reads 5, 7 0.2 86.4

everything but the reads 78.7

## H. Qualitative examples

All examples use the benchmark decoder. Figures S10

to S14 compare closed-loop rollouts of pretrained GDN-2,

the standard-training model and POKÉWORLD in that order,

and Figs. S15 and S16 two ablations. Every model receives

the same recorded history and inputs; the rollouts shown

use seed 0. POKÉWORLD, or in an ablation its stage’s full

model, passes each shown test with all three seeds and an-

other model fails it; among these, we chose examples that

read at a glance. Ignored, No replay and False are not com-

pared, since every model passes most of them (Tab. 1).

−0.3 s press A +0.1 s +0.3 s +0.5 s

(a) An A press that opens a text box

(b) An A press that opens a text box

Figure S10. **Effective.** The pretrained model does not open the text box; the standard-training model and POKÉWORLD do.

−1.0 s view returns +0.4 s +0.8 s +1.2 s

(a) A battle hides the map for 16.0 s

(b) A battle hides the map for 14.5 s

Figure S11. **Place.** After the battle, the recording and POKÉWORLD return to the map the player left; the pretrained and standard-training

models show a different place.

−2.7 s battle starts +1.1 s +1.9 s +2.7 s

(a) The partner was last on screen 23 s earlier

(b) The partner was last on screen 28 s earlier

Figure S12. **Partner.** The partner appears at the lower left. Only POKÉWORLD matches the recorded partner, orange in (a) and green in

(b).

−2.1 s −0.5 s scene starts +1.1 s +2.7 s

(a) A story scene is due

(b) A story scene is due

Figure S13. **On time.** (a) The rival calls the player over; (b) the mother calls after the player. Only POKÉWORLD starts both scenes on

time.

−0.2 s +0.8 s +1.6 s +2.7 s +3.9 s

(a) After the history in which the scene is due

(b) The same screen and inputs, after the history in which the scene is over

Figure S14. **History.** The pretrained model never starts the greeting of the rival’s mother, the standard-training model starts it after both

histories, and POKÉWORLD starts it only where it is due.

−1.0 s view returns +0.3 s +1.0 s +2.0 s

(a) A battle hides the map for 23.3 s

−2.7 s battle starts +1.1 s +1.9 s +2.7 s

(b) The partner was last on screen 25 s earlier

Figure S15. **Place and Partner without hidden answers** (stateful training, 16k updates). (a) After the battle, the model trained without

hidden answers returns to a different place; (b) it sends out a different partner, green instead of blue. The full model of this stage matches

the recording in both.

−0.5 s +0.8 s +1.6 s +2.7 s +3.9 s

(a) After the history in which the scene is due

(b) The same screen and inputs, after the history in which the scene is over

Figure S16. **History without history-pair training.** The model trained without history pairs produces the greeting of the rival’s mother

(+3.9 s) after both histories; POKÉWORLD produces it only where the scene is due.

(a) Dialogue text

(b) Evolved partner

Figure S17. **Failure cases.** (a) Dialogue text in two held-out scenes: the recording, its reconstruction by the frame autoencoder (Wan 2.2

VAE latents decoded with TAEHV), and the rollout of POKÉWORLD. (b) One test of each evolved form: the recording shows the evolved

partner, and POKÉWORLD generates its initial form.

## I. Failure cases

Figure S17 shows two limitations that remain.

**Text.** Dialogue appears at the right time and with the right

line, but its letters are rendered with low fidelity. This loss

is already present in the frame autoencoder: decoding the

recorded latents alone blurs the letters, whose strokes are

one pixel wide, and POKÉWORLD generates text with sim-

ilar fidelity. Our graders therefore identify which line of

dialogue is shown, not its letters (Appendix C.6).

**Evolved partners.** Late in the game the partner evolves

into a new form. POKÉWORLD generates the evolved form

in 36% of tests with an evolved partner, compared with 95%

for the initial forms, and most often draws the partner’s ini-

tial form instead. We attribute this to scarce data: evolved

forms account for 8% of the battle starts in the scripted

training playthroughs (69–153 per form, compared with

1,141–1,256 per initial form), and only the most frequent

evolved form is generated correctly (55%). The benchmark

has 26 such tests, all after minute 100 (Fig. S6).
