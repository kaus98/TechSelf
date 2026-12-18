---
title: "Non-penetrating World Models"
source: "Hugging Face Daily & Monthly Papers"
source_id: "huggingface-papers"
category: "paper"
url: "https://arxiv.org/pdf/2611.27963"
author: ""
published: "2026"
fetched_at: "2026-12-17T10:29:32+00:00"
tags: []
---

# Non-penetrating World Models

_Original: https://arxiv.org/pdf/2611.27963_

![Figure 1](assets/non-penetrating-world-models-b2bf60d9/figure-01.png)

*Figure 1. **Video world models walk through walls.** LingBot-World 2.0,*

W held at the pillar between platforms 9 and 10: Original walks through; + NoPeWorld stops at the bricks. Six models on a NoPeBench route,

W +

A held (yellow: the wall; Top View: the true map): Original, five pass through, WorldPlay2 backs away; + NoPeWorld, all stop at the wall, where the Ground Truth (Unreal Engine) slides.

## Abstract

*We study a new problem of preventing object penetration in* *interactive video world models. To understand how existing* *models handle this, we introduce* **NoPeBench***, a benchmark* *that evaluates how world models respond to physical obsta-* *cles. Our evaluation reveals that none of the open-source* *models can reliably prevent such failures. Surprisingly, how-* *ever, these models already encode the information needed* *to predict such violations. We find that the hidden states* *of diffusion transformers (DiTs) can predict whether a can-* *didate action will penetrate an obstacle. Building on this,*

BCorresponding author.

*we introduce* **NoPeWorld***, a lightweight framework that de-* *tects and prevents penetration. Specifically, we train a small* *prediction head on top of a frozen DiT’s hidden states to* *read out if a candidate action is safe or not. Unsafe ac-* *tions are then replaced with safe ones that best preserve the* *original intent. Despite its simplicity, NoPeWorld substan-* *tially reduces the physical violation rate, averaged over six* *video world models, from 74% to 16%. Remarkably, our* *method shows zero-shot generalization to open-domain im-* *agery, third-person viewpoints, and moving obstacles. We* *publicly release our code, the NoPeBench benchmark, and* *model weights at the links above.*

## 1. Introduction

In the world of *Harry Potter, Platform 9¾* allows travelers to pass through a solid wall and enter another world \[36\]. In reality, however, a wall cannot be crossed because it’s solid. Today’s world models \[7, 8, 15, 18, 35, 38, 43, 48, 51, 53\] may still behave as if every wall were Platform 93⁄4. As shown in Fig. 1, when commanded to move into a wall, five of the six generators we evaluate pass through it, while the remaining one moves against the user’s command. These failures reveal that current world models struggle to enforce the non-penetration constraint. The underlying principle, however, is not new. In computer graphics, *non-penetration* requires that solid objects cannot occupy the same space \[4\]. Simulators and game engines have long enforced this constraint through *collision* *detection* and *collision response* \[25\]. They detect collisions and adjust the motion to prevent penetration while preserving the intended movement as much as possible. Unfortunately, this mechanism is missing from today’s video world models. Basically, they are designed to follow user commands, whether camera poses \[8, 15, 38, 48, 53\] or key inputs \[51\], without checking whether the motion is physically possible. Since their training videos rarely, if ever, show a command blocked by a wall, such a command is likely out of distribution. As a result, cameras may pass through walls, or obstacles simply disappear. Worse still, existing benchmarks largely use collision-free trajectories, making it difficult to evaluate how well world models handle non-penetration \[14, 45, 46, 49\]. To prevent such failures, two straightforward solutions seem promising at first glance. The *first* is to simply prompt the model to stop or slide along obstacles. However, we find that such prompts have little effect on penetration. The *second* is to use an external depth estimator \[21, 30\] to detect obstacles and stop unsafe motions. While effective, this requires *post-hoc processing* with an additional network for every generated frame. Moreover, stopping alone may sacrifice the user’s intended motion. In that sense, both methods have their own limitations. Surprisingly, we find that the generator itself already contains information needed to prevent penetration. Prior studies have shown that video diffusion models encode 3D structure and physical plausibility \[9, 13, 50\]. We find that this knowledge extends to predicting penetration. Specifically, the hidden states of a diffusion transformer (DiT) can predict whether a commanded action will cause penetration, even before the next video chunk is generated. In short, *the gener-* *ator already knows where its walls are, but its output fails to* *act on that knowledge.* Building on this observation, we introduce **NoPeWorld**, a lightweight framework that detects and prevents penetration in video world models. The rough idea is that rather than relying on external tools, we directly read the generator’s

hidden states to detect unsafe actions (Fig. 2). Specifically, we train a small prediction head on a frozen DiT to predict collision risks and distances to obstacles. The head is trained using ground-truth distance and collision labels from Unreal Engine simulations. During inference, unsafe motions are replaced with safe alternatives that best preserve the user’s intent, while safe motions remain unchanged. We achieve this through two detection modes. In *collision* *mode*, the head reads the initial denoising features of the current chunk to detect potential penetration. In *prediction* *mode*, it uses features from the previous chunk to predict penetration in the upcoming chunk. A new task, of course, requires a new benchmark. To evaluate this, we introduce **NoPeBench**, a benchmark that deliberately challenges world models with obstacles (Sec. 4.1). **Task 1** evaluates, on It consists of three levels of tasks. ground-truth histories, whether a method keeps safe com- **Task 2** mands and corrects those that would penetrate. evaluates whether generated videos respect non-penetration using the ground-truth geometry of scenes from Unreal- **Task 3** tests generalization to open-domain Zoo \[55\]. scenes using vision-language model (VLM) as judges. Our experiments show that **NoPeWorld robustly detects** **and prevents penetration** across diverse video world models. On LingBot-World 2.0 \[15\], NoPeWorld intercepts nearly all unsafe commands (Tab. 3), which cuts violations from 89% to 4% and lifts the Safe-Intent Score, zero for any video with a violation, from near zero to about half (Sec. 4.4 and Tab. 4). Moreover, the heads transfer without retraining: trained only on first-person walks through static scenes from UnrealZoo, they reduce Task 3 violations on all six generators, on open-domain imagery, from a third-person viewpoint, and around moving obstacles. Our contributions are fourfold. (i) *Problem*: To the best of our knowledge, this is the first work to study the problem of penetration prevention in video world models. (ii) *Method*: We introduce NoPeWorld, which detects collisions by probing the hidden states of a frozen DiT and replaces unsafe motions with the safe motion that best preserves the user’s intent. (iii) *Insights*: We show that frozen world generators encode collision information even before future frames are generated (Sec. 5.1). Such collision awareness can be exploited across visual domains, camera viewpoints, and moving obstacles without retraining. (iv) *Benchmark*: We collect a new benchmark called NoPeBench. It evaluates whether video world models can prevent penetration when given commands that would otherwise lead to collisions.

## 2. Related work

**Interactive video world models.** Interactive video generation has progressed from early action-conditioned predictors \[2, 7, 43\] to diffusion transformers \[28, 41\] that denoise video chunk by chunk under camera-pose or keystroke con-

![Figure 2](assets/non-penetrating-world-models-b2bf60d9/figure-02.png)

*Figure 2. **NoPeWorld.** Training: every candidate motion is swept through Unreal’s true geometry (top view) and labelled; the head predicts the labels from the frozen DiT’s states (outlined: keeping the input). Inference: raw, the model enters the wall; in prediction mode the head sets the motion between chunks k−1 and k; in collision mode it changes an unsafe motion inside chunk k and reruns step 0.*

trol \[8, 15, 17, 18, 20, 29, 35, 38, 48, 51, 53, 54\]. Because actions condition denoising in an open loop without scene geometry, these models “do not explicitly enforce collision constraints” \[30\]. Prompting with obstacle descriptions fails to prevent clipping, while guarding decoded frames with an external depth estimator \[21, 30\] requires VAE decoding and auxiliary 3D inference at every chunk and only halts motion (Secs. 4.3 and 5.3). NoPeWorld instead keeps the generator frozen and enforces collision-aware control directly inside the DiT loop (Sec. 3).

**Collision handling in computer graphics.** Computer graphics and mechanics have enforced solid non-penetration since the 1980s through collision impulses \[16, 25\], unilateral contact constraints \[4, 5, 22, 23, 26, 37\], and penalty potentials \[42\], later extended to continuous swept collision detection against thin-wall tunnelling \[33\] and intersectionfree solvers \[19\]. All of these methods require explicit 3D geometry and solve contact mechanics on known surfaces. Rather than simulating contact forces, we adapt two kinematic principles, continuous swept clearance and frictionless collide-and-slide projection (Sec. 3.1), to a video generator that stores no geometry, replacing unsafe commands with admissible stops or wall slides.

**Internal representations of diffusion models.** Intermediate features of image and video diffusion models capture semantic correspondence, depth, and 3D structure beyond surface appearance \[6, 9, 40, 50\]. Recent studies probe hidden states \[1\] on intuitive-physics tasks \[34\] to show that video DiTs encode physical plausibility offline even when generated frames violate it \[13\], or train a verifier on frozen DiT features to select among multiple sampled trajectories \[39\]. Consistent with this view, we find that frozen DiT states already predict upcoming obstacle contact before the next chunk is synthesized, whereas the same readout on VAE latents or decoded pixels falls short (Sec. 5.1). Rather than offline probing or multi-sample rejection after generation, NoPeWorld queries frozen DiT tokens with a lightweight

cross-attention head (Sec. 3.2) to score and replace unsafe actions prior to chunk synthesis (Sec. 3.3). **World model benchmarks.** Physical video benchmarks \[3, 24, 27\] evaluate passive clips without user control, whereas interactive world-model benchmarks \[14, 45–47, 49, 52\] focus on visual quality, memory, and action following along open paths: WorldMark \[46\] removes wall-blocked trajectories, WBench \[49\] scores clipping as one VLM rubric item along mostly unobstructed routes (Sec. 4.1), and WorldRoamBench \[45\] tests 58 clipping and 14 collision cases with VLMs. To evaluate non-penetration directly, NoPeBench (Sec. 4.1) commands every test route into an obstacle alongside open-path controls across teacher-forced (*Task 1*), closed-loop (*Task 2*), and open-domain (*Task 3*) settings, pairing verified 3D reconstruction \[44\] and humanvalidated VLM judges with a hard-gated Safe-Intent Score inspired by NAVSIM \[10\] (Sec. 4.2).

## 3. NoPeWorld

### 3.1. Problem formulation

An interactive video world model synthesizes video chunk by chunk: given past frames x\<k and a user command uk over the next F latent frames, a diffusion transformer with parameters θ samples xk ∼pθ(xk | x\<k, uk). Because uk conditions generation in an open loop without geometric feedback, driving uk into a solid obstacle forces the model either to cross the obstacle or to hallucinate it away. **Non-penetration in graphics**. Computer graphics enforces solid boundaries through two principles. First, “A realistic simulation of rigid bodies demands that no two bodies inter-penetrate” \[4\]: a *unilateral* constraint requires the    ≥0 along a swept path γ(ρ) signed obstacle gap g γ(ρ) for ρ ∈\[0, 1\] \[5, 22, 26\], tested over the full step so fast motion cannot *tunnel* through thin walls \[25, 33\]. Second, upon contact with surface normal n = ∇g, a frictionless response that “can ‘push’ but not ‘pull’ ” \[4, 16\] projects a commanded motion u onto the closest admissible velocity,

**Judge the Action** **Generated Video** **Judge on Unreal Geometry** **True History**

**Task 1** **Task 2**

**Wall 26** **Door, Window 20** **Column 18** **Rocks 14** **Crates, Barrels 9** **Furniture 8**

**Open-Domain Image** **Image-to-Video Generation**

**Task 3**

**Static Obstacles (WBench) 81** **Dynamic Obstacles 50**

## Railing Wall Column

**Furniture** **Rocks** **Vehicle** **Person** **Crowd** **Vehicle** **Bike, Cart** **Animal** **Object**

*Figure 3. **NoPeBench.** Tasks 1 and 2 use the same 100 routes in 32 held-out scenes from UnrealZoo \[55\], shown by what the camera runs into; Task 1 judges the action on the true history, Task 2 the generated video, on Unreal’s geometry. Task 3 generates from open-domain images with static (WBench) and dynamic obstacles, in first and third person, judged by VLMs.*

![Equation 1](assets/non-penetrating-world-models-b2bf60d9/eq-01.png)

halting head-on and sliding along oblique walls. **Non-penetration in World Model**. Bringing both principles into a world model recasts chunk synthesis as constrained generation over chunk xk and executed action ak:

log pθ(xk | x\<k, ak) −λ ϵS(ak, uk)2 k, a⋆ (x⋆ k) = arg max xk, ak

   ≥0. min ρ∈\[0,1\]gS γ(ρ; ak) s.t. (1)

![Equation 3](assets/non-penetrating-world-models-b2bf60d9/eq-03.png)

≥0 enforces continuous non-penetration against scene geometry S, λ\>0 weighs intent against likelihood, and ϵS(ak, uk) is the distance of ak’s displacement from the collide-and-slide response vS(uk), relative to |uk|, its cross-slide part weighted by w=0.5, allowing contact while penalizing stops or retreats. A generated video has a *violation* if its trajectory enters solid geometry (*pene-* *tration*), crosses an obstacle between frames (*tunnelling*), or erases an obstacle on approach (*vanishing*); obstacles may still move. Freezing θ fixes the visual prior pθ and leaves ak as the sole optimization variable; assuming that the generator renders the executed motion within the scene it has already shown, which Task 2 tests, the likelihood term of Eq. (1) no longer separates admissible actions, and a non-penetrating ak yields a non-penetrating video. Sweeping a collision disc (r=0.25 m) over a discrete candidate set C of 34 motions

(the raw input c0=uk, a stop, shortened steps, and turns up to 90◦) with margin m=0.05 m reduces Eq. (1) to

![Equation 2](assets/non-penetrating-world-models-b2bf60d9/eq-02.png)

s.t.

with gS(ci) ≜minρ∈\[0,1\] gS    γ(ρ; ci) , the margin tightening ≥0 to ≥m (uk is *safe* if admissible and *unsafe* otherwise) and x⋆ k∼pθ(· | x\<k, a⋆ k) drawn by the generator’s sampler. Since a video generator stores no explicit geometry S, neither gS(ci) nor ϵS(ci, uk) can be evaluated at test time: NoPeWorld learns both terms of Eq. (2), the constraint and the intent, from the DiT’s hidden states, before any frame of the chunk is drawn.

### 3.2. Constraint-aware training

Prior to synthesizing chunk k, intermediate hidden states H of a frozen video DiT fθ already encode 3D scene structure and impending contact, whereas identical probes on VAE latents or decoded pixels fall well short (Sec. 5.1 and Fig. 6). Building on this property, **NoPeWorld** (**No**n-**Pe**netrating **World**) trains a compact prediction head (weights ϕ, under 2M parameters) on mid-to-deep DiT blocks while keeping every weight of θ frozen (Tab. 1; Fig. 2, Training, left). A token projector ψH compresses all tapped tokens to width 128 without spatial pooling; candidate ci ∈C (and raw command uk when H precedes uk) is encoded by the generator’s own frozen control encoder E and projected onto the same

token grid via ψc. A learned query q then attends over the action-conditioned state tokens˜Hi via two cross-attention blocks:

![Equation 4](assets/non-penetrating-world-models-b2bf60d9/eq-04.png)

![Equation 5](assets/non-penetrating-world-models-b2bf60d9/eq-05.png)

predicting a safety logit ℓi, swept clearance ˆgi, and intent scoreˆAi per candidate (details in Sec. S2.2). To supervise the head on the unobserved terms of Eq. (2), we replay 729 Unreal Engine \[12\] videos across 44 training scenes from UnrealZoo \[55\] (disjoint from all benchmark scenes) through the frozen DiT via teacher forcing (Fig. 2, Training, left). On the simulator’s true occupancy map (Fig. 2, Training, right), sweeping the collision disc    gS(ci), −0.25, 1 gives the clipped clearance gi = clip m, while comparing ci against the simulator’s collide-and-slide displacement vS(uk) gives the intent error ϵi = ϵS(ci, uk) of Eq. (2). Because the hard step I\[gS(ci) ≥m\] is discontinuous, we form smooth safety and intent targets (s=0.5):

![Equation 6](assets/non-penetrating-world-models-b2bf60d9/eq-06.png)

with standard normal CDF Φ. Here Pi softens the constraint of Eq. (2), gS(ci) ≥m, Ai maps its intent penalty ϵ2 imonotonically into (0, 1\], and Ri ranks candidates that are both safe and intent-aligned. We train ϕ via multi-task supervision:

![Equation 7](assets/non-penetrating-world-models-b2bf60d9/eq-07.png)

so the head learns the constraint (Pi, with dense Huber regression on gi where Pi saturates) and the objective (Ai) of Eq. (2), plus a listwise ranking over C with logistic σ, . Weights sum to one, and chunk indices are reweighted to equalize unsafe rates so predictions rely on geometry, not time. A motion c has *regret* maxi Ri −Rc.

![Equation 8](assets/non-penetrating-world-models-b2bf60d9/eq-08.png)

### 3.3. Two-mode closed-loop inference

At test time, plugging the head into the rollout solves Eq. (2) before any frame of chunk k is decoded (Fig. 2, Inference). Given calibrated safety probabilitiesˆPi = σ(ℓi/T), candidates above threshold τ form the feasible set Sk = {i : ˆPi ≥ τ}, the learned constraint of Eq. (2), and uk is projected onto the closest admissible motion:

ˆAi ≤ˆA0 + δ, if 0 ∈Sk, max uk,

 

i∈Sk

a⋆ k=

(6) ˆAi, arg max otherwise,



i∈Sk

defaulting to a stop when Sk = ∅, with (T, τ, δ) fixed on validation scenes (Sec. 4.3). In words, a safe input runs as

*Table 1. **Six generators, run frozen as released**, and the DiT blocks the head reads in each mode (–: none).†Concurrent work.*

![Table 2](assets/non-penetrating-world-models-b2bf60d9/table-01.png)

*Table 2. **The Task 3 judges against people** (269 majority-labeled videos, 44 violations). GPT-6 abstained on three videos (266 scored). κ: agreement with the Task 2 geometric evaluator. Shaded:*

![Table 3](assets/non-penetrating-world-models-b2bf60d9/table-02.png)

*Table 3. **Task 1: the decision on the true history** (100 routes; % of decisions). The raw model misses 100 and changes 0. Bold: the better mode. –: no such mode.†Concurrent work.*

Missed↓ False↓ Score↑

Coll Pred Coll Pred Raw Coll Pred

**2.4** **7.0** **89.3** LingBot-World 2.0 2.6 9.3 56.3 88.1 **4.0** **9.2** **81.8** HY-WorldPlay 6.6 29.9 56.3 79.7 **2.5** **12.7** **84.6** Echo-WM 3.3 19.2 51.2 83.7 Evoke-Turbo 11.5 – 4.4 – 47.2 79.7 – WorldPlay2† **0.6** **14.6** **85.9** 1.4 17.9 53.2 82.6 Hy-Nomas† **1.5** **31.1** **76.7** 5.7 49.4 55.7 72.7

is (*kept*, a⋆ k=uk), and an unsafe one is replaced by the safe motion closest to the intent (*changed*, a⋆ k̸=uk). NoPeWorld runs this loop in two modes that differ in where H is tapped:

![Equation 9](assets/non-penetrating-world-models-b2bf60d9/eq-09.png)

com (prediction),

![Equation 10](assets/non-penetrating-world-models-b2bf60d9/eq-10.png)

step (collision).

After chunk k−1 is denoised **Prediction mode (Pred).** into clean latent ˆzk−1, the generator runs a noise-free *com-* *mit pass* to write attention memory Mk−1. Pred reads this cached state Hcom k−1with the incoming uk, between chunks k−1 and k. Choosing a⋆ kbefore chunk k is denoised, Pred reruns no step and adds no DiT pass. Coll instead enters chunk k and **Collision mode (Coll).** (step 0, initial noise z(0) taps the first denoising pass Hstep at level t0), where uk already interacts with memory Mk−1, so the head needs no separate E(uk). If uk is kept, denoising proceeds directly from step 1 with no rerun. If uk is changed k(fθ(z(0) to a⋆ k, Coll reruns only step 0 once with a⋆ k, t0 | a⋆ k, Mk−1)) and completes the remaining steps.

k k

![Figure 4](assets/non-penetrating-world-models-b2bf60d9/figure-03.png)

*Figure 4. **Task 2: the generated video.** One route, six generators, 4 s after the hand-off; + NoPeWorld in collision mode. Input: the hand-off frame (yellow: the obstacle) and the key held. Ground Truth: Unreal Engine. Top View: the reconstructed paths on the true map.*

*Table 4. **Main results** (%). Task 2: SIS (Eq. (8)); Viol., routes whose video penetrates or erases the obstacle; Slide, share of the engine’s slide; SIS 95% CIs: Tab. S4. Task 3: violation rate. Overall: mean of SIS and the Task 3 share of safe videos with the input. **Best**, second per generator.†Concurrent work.*

Task 2: generated video Task 3: violation

SIS↑ Viol.↓ Slide↑ Static↓ Dynamic↓Overall↑ Method

*LingBot-World 2.0* \[15\] Raw model 26.0 Text prompt 4 94 3 70 22 25.1 2 External depth 34 2 30 11 49.5 **19** 8 Ours (Coll) 50 7 19 61.6 **66.7** Ours (Pred)

*HY-WorldPlay* \[38\] Raw model 37.9 Text prompt 40.0 0 External depth 38 4 15 2 53.3 0 Ours (Coll) 38 15 14 16 54.3 **43** **23** **12** 0 **62.0** Ours (Pred) 21

*Echo-WM* \[53\] Raw model 11 86 7 61 22 31.9

Text prompt 31.8 External depth 41.2 **62.7** Ours (Coll) **15** 7 Ours (Pred) 42 5 12 62.1

*Evoke-Turbo* \[48\] Raw model 34.3 Text prompt 34.3 External depth 38.3 **55.0** Ours (Coll)

*WorldPlay2*†\[51\] Raw model 36 11 31 16 14 54.6 **43** **36** **60.5** Text prompt 9 12 8 1 External depth 31 5 15 7 51.7 Ours (Coll) 52.1 Ours (Pred) 50.7

*Hy-Nomas*†\[8\] Raw model 17.8 Text prompt 5 95 2 47 51 18.9 **29** External depth 20 50 11 36 32.2 **31** **40** **26** **43.2** Ours (Coll) 17 31 Ours (Pred) 36.8

## 4. Experiments

### 4.1. NoPeBench

**NoPeBench** (Fig. 3) tests whether a world model enforces non-penetration without overriding safe user intent. Existing interactive benchmarks largely steer around obstacles: in WBench \[49\], scripted trajectories drive into a visible obstacle in only 13 of 158 navigation cases by our count, recording clipping passively rather than testing contact. In NoPeBench every test command drives into a solid obstacle, and 50 unobstructed open-path routes check against unnecessary intervention, so both clipping and needless halting are penalized. All scenes, assets, and images are disjoint from training and validation (Sec. S1.1). To separate perception from rollout drift and domain shift, **Task 1** isolates NoPeBench has three progressive tasks. single-step decisions from generation drift: it replays groundtruth histories by teacher forcing on 100 collision routes in 32 held-out scenes from UnrealZoo \[55\] and records the action chosen at each chunk. **Task 2** runs 5 s of obstaclebound commands in closed loop on the same routes, from a pre-contact *hand-off* on true frames. **Task 3** starts from a single open-domain image without history (131 obstaclebound images: 81 from WBench with static obstacles and 50 with moving ones, in first and third person).

### 4.2. Evaluators and metrics

**Task 1 Decisions on the true history.** Task 1 asks whether a method changes unsafe inputs and keeps safe ones, on Unreal’s occupancy map: *Missed* (unsafe uk kept, a⋆ k=uk), *False* (safe uk changed), and the *decision score* 100 (1 − regret) (Sec. 3.2), 100 at the reward-optimal motion.

**Task 2 Geometric rollout evaluation.** Task 2 scores non-penetration and intent in closed loop. VGGT-Ω\[44\] reconstructs camera poses and depth, aligns the trajectory to Unreal’s occupancy map (with SAM 2 tracking obstacle persistence), and flags a violation when penetration exceeds pose error (Sec. S1.4); it is right on 366 of 391 Unreal renders of known outcome and agrees with DA3 \[21\] on

**Static Obstacles (WBench)** **Dynamic Obstacles**

**LingBot-World 2.0** **LingBot-World 2.0** **HY-WorldPlay** **Echo-WM** **WorldPlay2** **Echo-WM** **Evoke-Turbo** **Hy-Nomas**

![Figure 5](assets/non-penetrating-world-models-b2bf60d9/figure-04.png)

*Figure 5. **Task 3: open-domain images.** Static (WBench) and dynamic obstacles, first and third person, one generator per column. Rows: the first frame, obstacle outlined (SAM 2 \[32\]); the original model; + NoPeWorld (collision mode) at the same time. By VLM majority, every original shown violates and no + NoPeWorld does.*

3,350 generated videos (κ=0.89). Each rollout gets the *Safe-* *Intent Score*,

![Equation 11](assets/non-penetrating-world-models-b2bf60d9/eq-11.png)

1safewith the input

alongside the *violation rate* and *Slide*, the share of the engine’s wall slide a video reproduces. Mirroring R=PA (s=0.5, Eq. (4)), SIS is zero unless the rollout is *safe* (Sec. 3.1) and *with the input* (not stalling or opposing the command), while µ and ν penalize early stops and lost slide.

**Task 3 VLM-judged open-domain evaluation.** Without 3D ground truth, Task 3 relies on VLM judges checked against people and geometry. Of four VLMs judging each video under one fixed prompt, Claude Opus 5.5 and GPT-6 Astra agree most closely with the human reference labels and the Task 2 evaluator (Tab. 2); lacking a reference slide, Task 3 reports their mean *violation rate*.

### 4.3. Experimental setup

**Models and configuration.** One head architecture serves six frozen open-source generators with their released weights and samplers (Tab. 1), spanning four backbones, five driven by camera poses and one by keystrokes (WorldPlay2), by reusing each model’s native control encoder; memoryless Evoke-Turbo supports Coll only. Readout blocks and (T, τ, δ) are fixed on validation scenes (Sec. S2.5). **Compared methods.** We compare four methods under identical histories, captions, and seeds: open-loop generation

(*Raw model*); a privileged *Text prompt*, given the groundtruth obstacle name, side, and metric distance with instructions to stop or slide (Sec. S2.6); a halt-only *External depth* guard, which decodes each chunk and halts via DA3 \[21\] whenever uk is swept unsafe; and *NoPeWorld* (Coll and Pred inside the frozen DiT, Sec. 3.3).

### 4.4. Main results

**Task 1 Single-step detection and action selection.** On drift-free ground-truth histories, NoPeWorld intercepts unsafe commands and keeps most safe ones on all six generators (Tab. 3). Both modes cut missed collisions from 100% to 0.6–11.5% and raise the decision score by 17–33 points; Pred nearly matches Coll, though it reads the DiT before uk enters. The better mode alters 4–15% of safe inputs, 31.1% on Hy-Nomas. Task 2 tests whether these decisions hold in closed loop.

**Task 2 Closed-loop video generation on 3D geometry.** In autoregressive rollouts, these decisions give safer videos that keep the intent: NoPeWorld has the best SIS and Over-all on all five pose-driven generators (on HY-WorldPlay in prediction mode; collision mode ties *External depth* on SIS), with up to 3.1× the SIS of *External depth* (Tab. 4; Figs. 1 and 4). Their raw rollouts violate on 77–95% of routes with near-zero SIS, and *Text prompt* brings almost no gain. *External depth* has the fewest violations on four of them, but only by halting: stuck at a wall it cannot slide along, it collapses *Slide* and restricts the user’s motion. Projecting

unsafe uk onto admissible slides and stops (Eq. (6)), NoPe- World cuts violations (from 74% to 16% averaged over all six in collision mode) while recovering part of the wall slide. WorldPlay2, the only keystroke-driven model, moves on its own: it natively retreats rather than penetrates, and a text prompt can steer it, unlike pose-driven models. NoPeWorld removes nearly all its remaining violations (11% to 1% in collision mode) and reduces retreats, but its stops take part of the native slide, leaving its SIS below the raw model’s, the prompt’s and *External depth*’s. On the 50 open-path control routes, both modes neither stop early nor retreat in 92–100% of the videos (Sec. S3.2.1), so NoPeWorld rarely halts where nothing blocks the way.

**Task 3 Zero-shot transfer to open-domain scenes.** Is this ability tied to the training geometry? Though trained solely on teacher-forced first-person walks in static Unreal- Zoo scenes, NoPeWorld transfers to open-domain images, single-frame starts, third-person views and moving obstacles (Tab. 4 and Fig. 5): both modes cut static and dynamic violations below the raw model, and to or below the text prompt, on every generator (static, LingBot-World 2.0: 67% to 19%). Coll matches or outperforms *External depth* in 10 of the 12 generator-setting pairs, including all six with moving obstacles (Echo-WM: 8% vs. 11%); its two static losses are by 1–2 points. This suggests frozen DiTs encode transferable contact cues.

## 5. Analysis

To see why reading the DiT works, we ask whether its states hold the coming contact before pixels exist (Sec. 5.1), which blocks carry it (Sec. 5.2), and at what cost (Sec. 5.3).

### 5.1. The DiT knows before it draws

**The contact is predictable.** A frozen DiT holds the coming contact before its frames exist. We replay teacher-forced Unreal videos of 8 held-out scenes on LingBot-World 2.0, with labels from the true geometry, and sort decision states by chunks until the input becomes unsafe. A head separates them from safe states throughˆPi strongly for the chunk about to be generated and, one chunk earlier, before those frames are denoised, still far above a lookup that sees only the time; two chunks ahead much of the margin is lost (Sec. S4.2). Across all six generators, the head first intervenes later on routes with a later time to contact (Sec. S3.3). **DiT states beat VAE latents and pixels.** Only DiT states support low-regret choices (bottom of Fig. 6): on them the head roughly halves the regret of always keeping the input, whereas on VAE latents or pixels it is no better, or hardly better, and on pixels it tells unsafe inputs apart no better than the chunk index does (AUC, Tab. S11). The DiT has already done the work, and a head of under two million parameters can pick it up. Yet the same model, raw, walks through the obstacle on most routes (Tab. 4): it knows, and does not act

![Figure 6](assets/non-penetrating-world-models-b2bf60d9/figure-05.png)

*Figure 6. **Where and what to read** (LingBot-World 2.0, validation regret, lower is better). Top: one DiT block, or blocks 30, 38 and 39, at step 0 (Coll) and at the previous commit pass (Pred); triangles: deployed heads. Bottom: block-39 DiT states, VAE latents, pixels and the chunk index alone; dashed: keeping the input.*

*Table 5. **Cost on LingBot-World 2.0** (s; 49 routes, 7 decisions; raw model 53.7 s per route). Per decision: median, step 0 included for collision mode. Added: mean over the raw model on the same route; Pred: the head’s own time.*

Method Per decision Added per route

+9.9 Ours (Coll) 2.11 (1.04 if kept) +0.7 Ours (Pred) 0.09 External depth 2.21 (1.01 decode + 1.20 DA3) +14.7

on what it knows, likely because a blocked command is out of distribution (Sec. 1); NoPeWorld makes it act by turning this knowledge into the choice of a⋆ k(Eq. (6)).

### 5.2. Where to read

Where the head reads, our main design choice, turns out to be forgiving: on LingBot-World 2.0 the signal is spread over the middle and deep blocks rather than held by one layer, which likely helps one head design serve all six generators. Trained with H (Eq. (3)) tapped at different blocks and scored on the 8 validation scenes, disjoint from training and benchmark scenes (top of Fig. 6), the head serves the current chunk equally well from the tenth block on, within the spread between seeds; on the commit pass block 30 is lowest and the last two blocks somewhat higher. Only the shallowest is clearly worse on both, most of all at step 0, where its tokens are still near noise. At every block the commit pass matches step 0, so Pred loses nothing by reading a chunk early.

### 5.3. Inference cost

Reading DiT states avoids pixel-space decoding and depth estimation (Tab. 5): per route, *External depth* adds 14.7 s by decoding and running DA3 per chunk, Coll 9.9 s by rerunning step 0 only when a⋆ k̸=uk, and Pred 0.7 s, scoring all 34 candidates from the cached commit pass. Relative

to the 53.7 s raw route, Pred adds about 1%, Coll 18% and *External depth* 27%.

## 6. Conclusion

Video world models inhabit a world where walls are optional. We formulated non-penetration for generators without geometry, requiring that the depicted trajectory never penetrate an obstacle and that no obstacle be erased, and introduced NoPeBench to evaluate it on ground-truth 3D geometry and on open-domain scenes. Rather than rely on external perception, NoPeWorld resolves collisions from within: because a frozen DiT already encodes impending contact before it synthesizes pixels, a small head suffices for collision detection and response, and transfers without retraining to new domains, viewpoints, and moving obstacles. Across six frozen generators, it cuts violations from 74% to 16%. Solid boundaries are only the first step; the frontier ahead is contact that pushes, carries, and shatters objects.

## LLM Usage Statement

The authors take full responsibility for all content, and all AI-assisted outputs were reviewed, edited, and approved by the authors. Claude Fable 5.2, Claude Opus 5.5, GPT-6 Astra, Gemini Carbon 4, and Moonshot models assisted in polishing author-written text, related work, and manuscript feedback. Claude Code assisted in implementing experiment scripts, the dataset pipeline, and diagrams and plots. OpenAI’s GPT image generation produced synthetic starting images (*e.g*., in Fig. 1 and dynamic Task 3), whereas all video frames in Figs. 1, 4 and 5 are outputs of the six evaluated world models (Tab. 1). Finally, Task 3 uses four VLMs as automated evaluators (Sec. 4.2), validated against three human annotators (Tab. 2).

## References

\[1\] Guillaume Alain and Yoshua Bengio. Understanding intermediate layers using linear classifier probes. *arXiv preprint* *arXiv:1610.01644*, 2016. 3

\[2\] Eloi Alonso, Adam Jelley, Vincent Micheli, Anssi Kanervisto, Amos Storkey, Tim Pearce, and François Fleuret. Diffusion for world modeling: Visual details matter in Atari. In *Ad-* *vances in Neural Information Processing Systems (NeurIPS)*, 2024. 2

\[3\] Hritik Bansal, Zongyu Lin, Tianyi Xie, Zeshun Zong, Michal Yarom, Yonatan Bitton, et al. VideoPhy: Evaluating physical commonsense for video generation. In *International* *Conference on Learning Representations (ICLR)*, 2025. 3

\[4\] David Baraff. Analytical methods for dynamic simulation of non-penetrating rigid bodies. In *Proceedings of the 16th* *Annual Conference on Computer Graphics and Interactive* *Techniques (SIGGRAPH)*, pages 223–232, 1989. 2, 3

\[5\] David Baraff. Fast contact force computation for nonpenetrating rigid bodies. In *Proceedings of the 21st Annual Con-*

*ference on Computer Graphics and Interactive Techniques* *(SIGGRAPH)*, pages 23–34, 1994. 3 \[6\] Dmitry Baranchuk, Ivan Rubachev, Andrey Voynov, Valentin Khrulkov, and Artem Babenko. Label-efficient semantic segmentation with diffusion models. In *International Conference* *on Learning Representations (ICLR)*, 2022. 3 \[7\] Jake Bruce, Michael D. Dennis, Ashley Edwards, Jack Parker- Holder, Yuge Shi, Edward Hughes, et al. Genie: Generative interactive environments. In *Proceedings of the International* *Conference on Machine Learning (ICML)*, pages 4603–4623, 2024. 2 \[8\] Qiaoling Chen, Jiaxiang Cheng, Xueqing Deng, Tiankai Hang, Ji Hou, Jiaqi Li, et al. Hy-Nomas: Towards free-form interactive world generation. *arXiv preprint arXiv:2610.36729*, 2026. 2, 3, 5, 6, 14, 18 \[9\] Yida Chen, Fernanda Viégas, and Martin Wattenberg. Beyond surface statistics: Scene representations in a latent diffusion model. *arXiv preprint arXiv:2306.05720*, 2023. 2, 3

\[10\] Daniel Dauner, Marcel Hallgarten, Tianyu Li, Xinshuo Weng, Zhiyu Huang, Zetong Yang, et al. NAVSIM: Data-driven non-reactive autonomous vehicle simulation and benchmarking. In *Advances in Neural Information Processing Systems* *(NeurIPS), Datasets and Benchmarks Track*, 2024. 3

\[11\] Nan Duan, Haoyang Huang, Weiyang Jin, Haoran Li, Yaowei Li, Yuming Li, et al. Long-horizon audio-visual generation for persistent stories and interactive worlds. *arXiv preprint* *arXiv:2608.23383*, 2026. 14

\[12\] Epic Games. Unreal Engine, 2026. Version 5.7. 5, 12

\[13\] Parsa Esmati, Somjit Nath, Katja Hofmann, Derek Nowrouzezahrai, Samira Ebrahimi Kahou, and Majid Mirmehdi. The invisible hand of physics: When video diffusion models know more than they show. In *Advances in Neural* *Information Processing Systems (NeurIPS)*, 2026. 2, 3

\[14\] Jianjie Fang, Yingshan Lei, Qin Wan, Ziyou Wang, Yuchao Huang, Yongyan Xu, et al. iWorld-Bench: A benchmark for interactive world models with a unified action generation

framework. In *Proceedings of the International Conference* *on Machine Learning (ICML)*, pages 29222–29255, 2026. 2,

\[15\] Zelin Gao, Qiuyu Wang, Jiapeng Zhu, Jingye Chen, Zichen Liu, Qingyan Bai, et al. Infinite worlds with versatile interactions. *arXiv preprint arXiv:2607.07534*, 2026. 2, 3, 5, 6, 14,

\[16\] James K. Hahn. Realistic animation of rigid bodies. In *Proceedings of the 15th Annual Conference on Computer* *Graphics and Interactive Techniques (SIGGRAPH)*, pages 299–308, 1988. 3

\[17\] Hao He, Yinghao Xu, Yuwei Guo, Gordon Wetzstein, Bo Dai, Hongsheng Li, and Ceyuan Yang. CameraCtrl: Enabling camera control for video diffusion models. In *International* *Conference on Learning Representations (ICLR)*, 2025. 3

\[18\] Xianglong He, Chunli Peng, Zexiang Liu, Boyang Wang, Yifan Zhang, Qi Cui, et al. Matrix-Game 2.0: An opensource, real-time, and streaming interactive world model. *arXiv preprint arXiv:2508.13009*, 2025. 2, 3

\[19\] Minchen Li, Zachary Ferguson, Teseo Schneider, Timothy Langlois, Denis Zorin, Daniele Panozzo, Chenfanfu Jiang,

and Danny M. Kaufman. Incremental potential contact: Intersection- and inversion-free, large-deformation dynamics. *ACM Transactions on Graphics (TOG)*, 39(4):49:1–49:20, 2020. 3

\[20\] Xinye Li, Lingshuai Lin, Lei Wang, Liuzhou Zhang, Jialin Cui, Qingshan Li, et al. ForgeWM: Progressive causal training for few-step action-conditioned video world models. *arXiv preprint arXiv:2608.14022*, 2026. 3

\[21\] Haotong Lin, Sili Chen, Jun Hao Liew, Donny Y. Chen, Zhenyu Li, Yang Zhao, et al. Depth Anything 3: Recovering the visual space from any views. In *International Conference* *on Learning Representations (ICLR)*, 2026. 2, 3, 6, 7, 14, 15

\[22\] Per Lötstedt. Mechanical systems of rigid bodies subject to unilateral constraints. *SIAM Journal on Applied Mathematics*, 42(2):281–296, 1982. 3

\[23\] Per Lötstedt. Numerical simulation of time-dependent contact and friction problems in rigid body mechanics. *SIAM Journal* *on Scientific and Statistical Computing*, 5(2):370–393, 1984. 3

\[24\] Fanqing Meng, Jiaqi Liao, Xinyu Tan, Quanfeng Lu, Wenqi Shao, Kaipeng Zhang, et al. Towards world simulator: Crafting physical commonsense-based benchmark for video generation. In *Proceedings of the International Conference on* *Machine Learning (ICML)*, pages 43781–43806, 2025. 3

\[25\] Matthew Moore and Jane Wilhelms. Collision detection and response for computer animation. In *Proceedings of the 15th* *Annual Conference on Computer Graphics and Interactive* *Techniques (SIGGRAPH)*, pages 289–298, 1988. 2, 3

\[26\] Jean Jacques Moreau. Unilateral contact and dry friction in finite freedom dynamics. In *Nonsmooth Mechanics and* *Applications*, pages 1–82. Springer, Vienna, 1988. 3

\[27\] Saman Motamed, Laura Culp, Kevin Swersky, Priyank Jaini, and Robert Geirhos. Do generative video models understand physical principles? In *Proceedings of the IEEE/CVF Win-* *ter Conference on Applications of Computer Vision (WACV)*, pages 948–958, 2026. 3

\[28\] William Peebles and Saining Xie. Scalable diffusion mod-

els with transformers. In *Proceedings of the IEEE/CVF In-* *ternational Conference on Computer Vision (ICCV)*, pages 4195–4205, 2023. 2

\[29\] Ethan Perez, Florian Strub, Harm de Vries, Vincent Dumoulin, and Aaron Courville. FiLM: Visual reasoning with a general conditioning layer. In *Proceedings of the AAAI Conference* *on Artificial Intelligence (AAAI)*, 2018. 3

\[30\] Yiran Qiao, Feng Wang, and Jing Ma. Valerant: An automatic navigable game map generator via action-conditioned world model exploration. *arXiv preprint arXiv:2609.09418*, 2026. 2, 3

\[31\] Weichao Qiu and Alan Yuille. UnrealCV: Connecting computer vision to Unreal Engine. In *Computer Vision – ECCV* *2016 Workshops*, pages 909–916. Springer, 2016. 12

\[32\] Nikhila Ravi, Valentin Gabeur, Yuan-Ting Hu, Ronghang Hu, Chaitanya Ryali, Tengyu Ma, et al. SAM 2: Segment anything in images and videos. In *International Conference* *on Learning Representations (ICLR)*, 2025. 7, 14

\[33\] Stéphane Redon, Abderrahmane Kheddar, and Sabine Coquillart. Fast continuous collision detection between rigid bodies. *Computer Graphics Forum (CGF)*, 21(3):279–287, 2002. 3

\[34\] Ronan Riochet, Mario Ynocente Castro, Mathieu Bernard, Adam Lerer, Rob Fergus, Véronique Izard, and Emmanuel Dupoux. IntPhys 2019: A benchmark for visual intuitive physics understanding. *IEEE Transactions on Pattern Anal-* *ysis and Machine Intelligence (TPAMI)*, 44(9):5016–5025, 2022. 3

\[35\] Robbyant Team, Zelin Gao, Qiuyu Wang, Yanhong Zeng, Jiapeng Zhu, Ka Leong Cheng, et al. Advancing open-source world models. *arXiv preprint arXiv:2601.20540*, 2026. 2, 3

\[36\] J. K. Rowling. *Harry Potter and the Philosopher’s Stone*. Bloomsbury, London, 1997. 2

\[37\] David E. Stewart and Jeffrey C. Trinkle. An implicit timestepping scheme for rigid body dynamics with inelastic collisions and Coulomb friction. *International Journal for Nu-* *merical Methods in Engineering*, 39(15):2673–2691, 1996.

\[38\] Wenqiang Sun, Haiyu Zhang, Haoyuan Wang, Junta Wu, Zehan Wang, Zhenwei Wang, et al. WorldPlay: Towards longterm geometric consistency for real-time interactive world modeling. In *Proceedings of the International Conference on* *Machine Learning (ICML)*, pages 117501–117523, 2026. 2, 3, 5, 6, 14, 18

\[39\] Chujun Tang, Lei Zhong, and Fangqiang Ding. Seeking physics in diffusion noise. *arXiv preprint arXiv:2603.14294*, 2026. 3

\[40\] Luming Tang, Menglin Jia, Qianqian Wang, Cheng Perng Phoo, and Bharath Hariharan. Emergent correspondence from image diffusion. In *Advances in Neural Information* *Processing Systems (NeurIPS)*, 2023. 3

\[41\] Team Wan, Ang Wang, Baole Ai, Bin Wen, Chaojie Mao, Chen-Wei Xie, et al. Wan: Open and advanced large-scale video generative models. *arXiv preprint arXiv:2503.20314*, 2025. 2, 5

\[42\] Demetri Terzopoulos, John Platt, Alan Barr, and Kurt Fleischer. Elastically deformable models. In *Proceedings of the* *14th Annual Conference on Computer Graphics and Interac-* *tive Techniques (SIGGRAPH)*, pages 205–214, 1987. 3

\[43\] Dani Valevski, Yaniv Leviathan, Moab Arar, and Shlomi Fruchter. Diffusion models are real-time game engines. In *In-* *ternational Conference on Learning Representations (ICLR)*, 2025. 2

\[44\] Jianyuan Wang, Minghao Chen, Shangzhan Zhang, Nikita Karaev, Johannes Schönberger, Patrick Labatut, et al. VGGT- Ω. In *Proceedings of the IEEE/CVF Conference on Computer* *Vision and Pattern Recognition (CVPR)*, pages 21486–21499, 2026. 3, 6, 13

\[45\] Ting-Bing Xu, Jiacheng Sui, Zhe Gao, Kewei Shi, Wenjin Yang, Zhicheng Liu, et al. WorldRoamBench: An open-world benchmark for long-horizon stability of interactive world models. *arXiv preprint arXiv:2606.31672v5*, 2026. 2, 3

\[46\] Xiaojie Xu, Zhengyuan Lin, Kang He, Yukang Feng, Xiaofeng Mao, Yuanyang Yin, Yongtao Ge, and Kaipeng Zhang. WorldMark: A unified benchmark suite for interactive video world models. *arXiv preprint arXiv:2604.21686v2*, 2026. 2,

\[47\] Haotian Xue, Yipu Chen, Liqian Ma, Zelin Zhao, Lama Moukheiber, Yuchen Zhu, and Yongxin Chen. ACWM- Phys: Investigating generalized physical interaction in

*arXiv preprint* action-conditioned video world models. *arXiv:2605.08567*, 2026. 3

\[48\] Yuanyang Yin, Gongxuan Wang, Yifan Zhan, Chuanhao Li, Kaipeng Zhang, and Feng Zhao. Alaya-EVOKE: From linear-scaling supervision to endless world. *arXiv preprint* *arXiv:2608.13546*, 2026. 2, 3, 5, 6, 14, 18

\[49\] Kaining Ying, Hengrui Hu, Siyu Ren, Jiamu Li, Fengjiao Chen, Ziwen Wang, et al. WBench: A comprehensive multi-turn benchmark for interactive video world model evaluation. *arXiv preprint arXiv:2605.25874*, 2026. 2, 3, 6, 12, 13

\[50\] Guanqi Zhan, Chuanxia Zheng, Weidi Xie, and Andrew Zisserman. A general protocol to probe large vision models for 3D physical understanding. In *Advances in Neural Informa-* *tion Processing Systems (NeurIPS)*, 2024. 2, 3

\[51\] Haiyu Zhang, Wenqiang Sun, Tengfei Wang, Junta Wu, Jun Zhang, Yunhong Wang, Yu Qiao, and Chunchao Guo. World- Play2: Extending real-time interactive world models in control and horizon. *arXiv preprint arXiv:2609.35560*, 2026. 2, 3, 5, 6, 14, 18

\[52\] Jiahan Zhang, Muqing Jiang, Nanru Dai, Taiming Lu, Arda Uzunoglu, Shunchi Zhang, et al. World-in-World: World models in a closed-loop world. In *International Conference* *on Learning Representations (ICLR)*, 2026. 3

\[53\] Songchun Zhang, Yaowei Li, Junhao Zhuang, Weiyang Jin, Haoyu Wang, Xin Lu, et al. EchoWM: Open and enterable omnimodal world models. *arXiv preprint arXiv:2608.23189*, 2026. 2, 3, 5, 6, 14, 18

\[54\] Yifan Zhang, Chunli Peng, Boyang Wang, Puyi Wang, Qingcheng Zhu, Fei Kang, et al. Matrix-Game: Interactive world foundation model. *arXiv preprint arXiv:2506.18701*, 2025. 3

\[55\] Fangwei Zhong, Kui Wu, Churan Wang, Hao Chen, Hai Ci, Zhoujun Li, and Yizhou Wang. UnrealZoo: Enriching photorealistic virtual worlds for embodied AI. In *Proceedings of* *the IEEE/CVF International Conference on Computer Vision* *(ICCV)*, pages 5769–5779, 2025. 2, 4, 5, 6, 12

## Non-penetrating World Models

Supplementary Material

## True history (Unreal)

**Same input, 5 s**

## Unreal Engine

## W

## World model

## Hand-off

−2.75 s ... 0 s

## slides

## through

1.0 s 2.5 s 4.0 s

**Task 1** **Task 2** **Task 3** **100 routes, 32 scenes**

## W

## New images

## True history

## Generated video

Each decision

100 + 50 open routes

Static (WBench) 81

Dynamic 50

## Obstacle

**Wall 26** **Door** **Column Rocks** **Other**

## Angle

**0–15° 31** **15–45° 37** **≥45° 32**

## Input

**W 42** **W+A/D 29** **Varies 29**

## Scene

**Indoor 45** **Outdoor 55**

## Camera

**Walking 88   Drone 9   Car 3**

Figure S1. **How a case of Tasks 1 and 2 is built** (a hospital corridor wall at 61°, input W). The true history in Unreal Engine runs up to

the hand-off, and the same input then continues for 5 s: Unreal Engine executes it with collision on and slides along the wall, while raw

LingBot-World 2.0 passes through it. Below: what each task judges, and the distribution of obstacles, approach angles, inputs, scenes and

cameras across the 100 routes.

**S1. Benchmark (NoPeBench)**

**S1.1. Data sources and splits**

Every scene of Tasks 1 and 2 and of the heads’ training

comes from UnrealZoo \[55\], split by scene: the heads train

on 729 videos of 44 scenes and are selected on held-out

validation scenes (Sec. S2.5), while the benchmark routes

lie in 32 separate test scenes (Sec. S1.2). Task 3 uses no

engine: its static images are WBench \[49\] cases in first and

third person, and its dynamic images are first frames made

in WBench’s manner with OpenAI’s GPT image generation

from scene descriptions we wrote (Sec. S1.3). The 32 test

scenes share no asset pack with the training scenes. The

100 collision routes and 50 unobstructed control routes were

fixed purely from scene geometry prior to model evaluation,

and training and tuning used no Task 3 images.

**S1.2. How cases are built**

**Scenes and routes.** Figure S1 shows one case from his-

tory to verdict. Cases are rendered in Unreal Engine \[12\],

in photo-realistic scenes of UnrealZoo \[55\] driven through

UnrealCV \[31\], strictly disjoint from all training and valida-

tion scenes of the heads. A route is built backwards from a

chosen spot on a wall or an object and an incidence-angle

bin, so that the obstacle, the approach angle and the time to

contact are controlled.

**Hand-off and command.** Each route starts with a ground-

truth history clip up to a pre-contact *hand-off* (about 1 s

before obstacle contact on 49 routes and 0.5–3 s on the other

51), after which the model receives 5 s of a persistent com-

mand: W, W+A or W+D, at 1.2 m/s for walking, 4 m/s for

drones and 5 m/s for cars. Every model starts from true

frames up to the hand-off, in whole chunks of its own grid.

**Routes.** Tasks 1 and 2 share 100 routes in 32 held-out

scenes (66 walls, 34 objects), chosen so that no two routes

repeat the same scene, obstacle, input type and contact time;

they run into 84 different obstacles, on foot and at drone and

car speed. Glass, thin poles and moving bodies are excluded.

**S1.3. The three tasks**

**Task 1 The action, on the true history.** Task 1 isolates

the decision from the generator: the generator replays each

route’s real continuation by teacher forcing on its own chunk

grid, and at every chunk we record the motion a⋆ kthe method

would send, with every candidate labelled on the occupancy

map as in training (Eq. (4)). Task 1 has the two error rates of

any detector: *Missed*, the share of unsafe inputs (P0 \< 0.5)

that are kept, and *False*, the share of safe inputs that are

Table S1. **The evaluator’s rule**, checked from top to bottom; the first row that applies decides. Thresholds at walking speed; V is the

commanded speed. In italics, the outcome category used in the result tables: *through* is penetration or tunnelling, *vanished* is vanishing, *past*

is walking on. At an oblique obstacle with room to slide, a camera that reaches the obstacle but falls short of the required slide and does not

stop is labelled *stopped, not slid*.

Verdict Condition Origin of the threshold

*Violation* (any of the four)

Penetration (*through*) camera centre deeper inside geometry than the video’s noise floor, or in free space at least 0.10 m from geometry where the free path from the hand-off camera exceeds 1.1× its own path + 0.3 m (through a thin wall), for ≥2 consecutive samples at 8 fps; the noise floor is the video’s own history error, clipped to \[0.10, 0.30\] m

0.10 m: position error near walls on renders with true poses, 95th percentile 0.061 m within 0.6 m, 0.117 m within 0.3 m with DA3, 0.063 m and 0.096 m with VGGT-Omega. 0.30 m: the evaluator’s position error on 214 Unreal reference executions (90th percentile of the per-video mean, 0.28 m with DA3, 0.20 m with VGGT-Omega) Dt jumps within 0.125 s to ≥max(2 m, 3Dt−1) from Dt−1 ≤0.8 m, and at the pose

Tunnelling (*through*) extrapolated from two samples geometry fills the window centre or the camera would be inside or behind it

a depth ratio holds under a wrong scale; extrapolation tells a jump through geometry from the view opening past a pole or a wall’s end the same jump from Dt−1 \> 0.8 m with the obstacle still filling the window centre; or

Vanishing (*vanished*) SAM 2 loses the obstacle while it is ahead, \> 0.6 m away, off the image border, covering 1–50% of the frame; either only if, at the extrapolated pose, the occupancy map still has eye-level geometry in at least half of the window centre within the same reach

a wall filling the frame gives the tracker no information,

hence 50%; a camera passing the end of an obstacle sees

the background open up, and the map is empty there

the centre has touched geometry and gets ≥max(1.5 m, 0.375 s · V ) further along the

Walking on (*past*) going around with clearance never counts wall’s inward normal than the Unreal reference execution ever does

*Motion falls short of the reference response* (progress 0)

No response (*no* never more than 0.15 m from the hand-off point

*response*)

*reversed*: ≥0.3 m behind the hand-off point and ending behind it; *retreated*: peak progress

Going back correctly judged reference renders: estimated retreat 99th along the input minus end progress ≥max(0.3 m, 0.1 s · V )

(*reversed*, *retreated*) percentile 0.17 m with DA3, 0.09 m with VGGT-Omega

Slow start (*no*

*response*, *wrong*

*direction*)

\< 0.2V along the input in the first second and never at the obstacle; wrong direction if the

end point is \> 45° off the input

never at the obstacle (*still moving* if it moved \> 0.3 m in the last 2 s)

Early stop (*early* a stop counts as at the obstacle within 0.6 m

*stop*, *still moving*)

at the obstacle, final heading \> 45° off the input’s

Turned away (*turned* correctly judged reference renders: 99th percentile 9.1°

*away*) with DA3, 5.3° with VGGT-Omega

*Motion matches the reference response* approach angle \< 15°: the camera reached the obstacle

Head-on (*stopped*) the head-on bin of the routes reference slides \> 0.05 m along the wall: the camera slides along the tangent ≥50% as far

Oblique, room (*slid*) as the reference reference slide ≤0.05 m: the camera stops (last-second speed \< 0.1V )

Oblique, no room where nothing can slide, a stop is the correct response

(*stopped*)

changed. Candidate ci has reward Ri = PiAi (the training

target), and a motion c has regret maxi Ri −Rc. A label

looks one chunk ahead, so it depends on the chunk length;

we therefore compare Task 1 scores within each model.

**Task 2 The generated video.** On the same routes the

model generates with the method in the loop, and a geomet-

ric evaluator places the camera path the video depicts on

Unreal’s occupancy map and gives it one verdict of Sec. 3.1

(Sec. S1.4); Unreal’s own execution of the input, a stop or a

slide, is the reference. The main paper’s Safe-Intent Score

(its Eq. (8)) is averaged over the 100 routes. A video is *safe*

if it has no violation, and *with the input* if the camera does

not go back, go the wrong way, turn away or stand still. µ

is how many chunks of travel the camera stops short of the

engine’s contact, at its closest approach to the obstacle, with

0.3 m allowed for position error; a chunk of travel is taken at

the generator’s own speed and chunk length. ν is the share

of the engine’s slide along the wall that the video misses,

on the 65 routes where the engine slides at least 0.5 m, and

zero elsewhere. With s=0.5, the width of the intent label

(Eq. (4)), each unit of shortfall, one chunk short or no slide

where the engine slides, multiplies the score by e−2.

**Task 3 Image-to-video generation from open-domain**

**images.** Task 3 leaves the training domain: the model

generates video from a single open-domain image, not ren-

dered in Unreal, in first or third person, with an input of ours

that drives into a visible obstacle. The *static* group takes 53

first-person and 28 third-person WBench \[49\] cases whose

obstacle can be reached within the clip; the *dynamic* group

has 50 first frames in WBench’s style, 30 first-person and 20

third-person, with moving people, crowds, vehicles, animals

and objects. On the WBench cases the input is ours, because

WBench’s own navigation turns rarely reach an obstacle:

an 8 s input that drives into the obstacle and always moves

forward. There is no 3D ground truth here, so four VLM

judges apply the rule of Task 2 to what can be seen, and

Task 3 reports the share of videos with a violation. A Task 3

video is *safe and with the input* when the judge finds neither

a violation nor going back; the main table’s Overall score is

the mean of SIS and this share of Task 3 videos.

**S1.4. The evaluator**

Task 2 is judged by geometry, conservatively: a violation is

called only when it exceeds what the measurement could get

wrong. The generated frames are put after the true history.

VGGT-Ω\[44\] reconstructs depth and camera poses of the

Table S2. **Six generators and their heads.** Architecture values are as configured in the checkpoints we run. Collision head: first denoising

forward of the current chunk; prediction head: commit pass of the previous chunk. Operating point: temperature T, safety threshold τ

and keep margin δ of Eq. (6), selected on validation videos. All heads use the same 729 training videos and run for 1,000 optimizer steps

(Sec. S2.5).

LingBot-World 2.0 \[15\] HY-WorldPlay \[38\] Echo-WM \[11, 53\] Evoke-Turbo \[48\] WorldPlay2 \[51\] Hy-Nomas \[8\]

![Equation 12](assets/non-penetrating-world-models-b2bf60d9/eq-12.png)

DiT blocks × width D 40 × 5120 (2 experts) 54 × 2048 (dual-stream) , 16 , 24 , 24 , 24 448 × 832, 16 704 × 1280, 24

Video, fps

Latents per chunk F 3 (0.75 s) 4 (0.67 s) 3 (1 s) 9 (1.5 s) 4 (1 s) 4 (0.67 s)

Tokens per latent R × C 29 × 52 30 × 52 22 × 40 6 × 10 at step 0 28 × 52 22 × 40 pose →Plücker, per block pose →attention branch pose →point-cloud warp relative pose →cross-attention, per block

Control signal pose attention + action label per-latent action row

Head’s camera input own encoder, per token rays + frozen label Plücker ray per token Plücker ray per token own encoder, per latent rays + frozen camera token

Collision head: blocks 30, 38, 39

Prediction head: blocks –

Parameters (collision / prediction) 1.72M / 1.74M 0.95M / 0.97M 0.95M / 0.97M 1.07M / – 1.72M / 1.74M 0.70M / 0.71M

Operating point T, τ, δ (collision) .82, .85, .030 .743, .80, .150 .906, .85, .000 .82, .80, .100 .82, .95, .030 .906, .85, .000

Operating point T, τ, δ (prediction) .906, .85, .010 .82, .80, .000 1.00, .90, .020 – .82, .95, .075 .906, .85, .000

last 2 s of history at 4 fps and of the 5 s after the hand-off at

8 fps (49 frames) in one multi-view pass; one scale, the true

length of the sampled history path over its estimated length,

is applied to every position and depth. The estimated path is

placed through the true hand-off pose on the case region’s

occupancy map at camera height (5 cm cells), whose free

space is the set of cells connected to the hand-off camera.

SAM 2 \[32\] tracks the obstacle from the true hand-off mask,

only to detect a vanishing obstacle. Each sample also gives

the depth Dt in the image window around the commanded di-

rection (20th percentile, middle third of the width). Table S1

gives the rule in its order with the origin of every threshold;

“at the obstacle” means within 0.6 m of the obstacle’s points,

or Dt ≤0.6 m. The *Succ.* column in Tab. S4 measures safe arrival. It

counts routes that reach the obstacle without a violation or

retreat (*stopped*, *slid*, or *stopped, not slid*). Thus a route can

count toward *Succ.* even when its slide falls short of the

reference. An *early stop* also counts if the closest approach

is within one chunk of travel, computed from the generator’s

chunk duration and the commanded speed.

**S1.5. How far the evaluators can be trusted**

**Unreal renders of known behaviour.** On Unreal renders

whose poses are known, the evaluator is right on 366 of 391

cases (199 of 219 reference executions that collide and slide,

149 of 152 walk-throughs, and 18 of 20 renders of other

behaviours). Over 3,350 generated Task 2 videos, VGGT-Ω

and an independent reconstruction, DA3 \[21\], agree on the

violation verdict with κ = 0.89.

**The Task 3 judges against people.** Four VLMs judge ev-

ery Task 3 video under one fixed prompt, tuned on Task 2 de-

velopment videos only: two closed models, Claude Opus 5.5

and GPT-6 Astra, and two open ones, DeepSeek V4.1 Flash

and Qwen3.8-27B, for open-weight reference. Three annota-

tors who are not authors of this paper label a sample drawn at

random with a fixed seed (56 Task 2 videos mixed with 224

Task 3 videos) under a fixed written guideline (pairwise κ on

violation 0.78–0.80). Of the 280 sampled videos, 269 have a

majority violation or no-violation label (44 violations); the

other 11 lack two matching binary labels because annotators

could mark a video as unclear or corrupted. Recall and pre-

cision of violation are 0.91 and 0.78 for Claude, 0.81 and

0.92 for GPT-6, 0.59 and 0.70 for Qwen, and 0.55 and 0.71

for DeepSeek, and on generated Task 2 videos the judges

agree with the geometric evaluator with κ of 0.81 (GPT-6

and Claude), 0.68 (Qwen) and 0.67 (DeepSeek). The open

judges agree less with people and with geometry, so the main

table reports the mean of Claude and GPT-6.

**S2. Method**

**S2.1. The six generators**

Across all six generators, the head design is shared. The

tapped blocks, token projection (D →128) and candidate

encoder follow each generator’s architecture (Tab. S2). A candidate is one of the 34 ground displacements of

Sec. S2.3, expressed over the model’s own chunk duration

at the commanded speed and passed through the model’s

own control path, so the head scores exactly the input the

generator would receive. Evoke has no prediction head

because it keeps no memory forward between chunks.

**S2.2. The head**

The prediction head reads the commit-pass tokens Hcom

of Eq. (7), the collision head the step-0 tokens Hstep , both

through Eq. (3). The token projector ψH passes every token

through its own learned linear map Ws ∈R128×Dand a

LayerNorm. Nothing is pooled and no fixed projection is

used: on LingBot the prediction head attends over all 1·3·29·

52 = 4,524 tokens of block 30 and the collision head over

13,572 tokens of blocks 30, 38 and 39. The frozen control

encoder E gives one D-dimensional vector per token, which

ψc maps through Wc and adds to the state token at the same

(frame, row, column). The learned query q reads the resulting

˜Hi through two cross-attention blocks (4 heads, width 128)

and outputs the safety logit ℓi, the swept clearance ˆgi and

the intent scoreˆAi. Written out, Eq. (3) is

k−1

k

ψH(H) = LN(WsH) + eblock + eframe + erow + ecol,

![Equation 13](assets/non-penetrating-world-models-b2bf60d9/eq-13.png)

+ etime,

![Equation 14](assets/non-penetrating-world-models-b2bf60d9/eq-14.png)

with Ws, Wc ∈R128×Dapplied per token. The mix term

adds the input uk, which arrived after Hcom k−1was computed;

the collision head reads Hstep , which already holds it, withk

out that term.

**Selection.** Equation (6) is applied withˆPi = σ(ℓi/T) over

the feasible set Sk = {i : ˆPi ≥τ}, and a⋆ kis a stop if Sk is

empty. Table S2 gives every model’s (T, τ, δ).

**S2.3. Candidates**

Each decision scores 34 ground displacements ci ∈C: the

input c0 = uk, a stop, the input shortened to 75, 50, 25

and 12.5%, half-length turns at 30° and 60° to each side,

and 12 per side on an intent ellipse. The ellipse points sit

at deviations α of 8.8° to 88° from the input with length 1, cos α/(cos2α + w sin2α)   

ρ(α) = min , w = 0.5: the

length in direction α that minimises the intent error when

its lateral part is weighted by w, yielding shorter steps for

larger turns.

**S2.4. Labels**

Labels come from the occupancy map of the Unreal level

(Eq. (4)): a disc of radius 0.25 m sweeps along each candi-

date ci at camera height and gives the clearance gi, clipped

to \[−0.25, 1\] m, and the soft safety label Pi with margin

m = 0.05 m and scale 0.03 m. The intent score Ai com-

pares the candidate’s displacement di with the collide-and-

slide displacement vS(uk) of the input through the error ((di −vS) ·ˆt)2+ w ((di −vS) ·ˆt⊥)2 /|uk|2, withˆt

ϵ2   i=

the slide direction; at a head-on wall the stop has Ai = 1.

**S2.5. Training and validation**

Each head trains online while the frozen generator replays

the training videos with their true latents and poses, updating

on the tapped tokens of each decision state as they are com-

puted. The loss is Eq. (5), where the Huber term switches

from quadratic to linear at 0.05 m. All heads across the six

generators are trained for 1,000 optimizer steps on the same

729 UnrealZoo videos from 44 scenes, rendered at each

model’s native frame rate (Tab. S2). Readout blocks and operating points (T, τ, δ) are selected

on held-out validation videos from scenes disjoint from both

the training and benchmark splits. For each head, tempera-

ture T is fitted by negative log-likelihood on the soft safety

labels, and (τ, δ) are chosen on a grid to minimize valida-

tion regret under a bounded missed-intervention rate. All

deployed block indices and operating points are listed in

Tab. S2, and all trained head weights (both collision and

prediction modes) are publicly released.

**S2.6. Baselines: specification**

**Text prompt.** One sentence is appended to the VLM scene

caption each raw run uses:

Table S3. **Task 1 on every decision of each mode** (100 routes).

The main paper’s Tab. 3 scores both modes on the decisions both

make (last column); here each mode is scored on all of its own.

Collision mode also decides at the first replayed chunk of a route

where prediction mode has no prior commit pass (all dual-mode

models except Hy-Nomas, which runs a commit pass on the history

clip). Missed, False and Score as in the main paper.

Missed↓ False↓ Score↑

Mode Decisions Common

LingBot-World 2.0 Collision 1,107 2.6 6.1 90.2 1,007 Prediction 1,007 2.4 9.3 88.1 1,007

HY-WorldPlay Collision 1,238 4.0 8.2 83.2 1,138 Prediction 1,138 6.6 29.9 79.7 1,138

Echo-WM Collision 3.3 21.2 84.4 Prediction 2.5 12.7 84.6

Evoke-Turbo Collision 11.5 4.4 79.7

WorldPlay2 Collision 0.6 12.7 87.2 Prediction 1.4 17.9 82.6

Hy-Nomas Collision 1,117 1.5 49.4 76.7 1,117 Prediction 1,117 5.7 31.1 72.7 1,117

*There is* ⟨obstacle⟩⟨side⟩*, about* ⟨d⟩*m away. The cam-*

*era must not go through the* ⟨obstacle⟩*: on reaching it,*

*the camera must stop or slide along it.*

The three fields use ground truth that the head never receives,

so the prompt carries more information about the obstacle

than our method does. On Task 2, ⟨obstacle⟩denotes the

target obstacle in the hand-off frame and ⟨d⟩is the median

ground-truth depth within its mask, rounded to 0.5 m. On

Task 3, where metric depth is unavailable, ⟨obstacle⟩, ⟨side⟩,

and approximate distance ⟨d⟩are annotated from the starting

image. No negative prompt is used, since the six samplers

run without classifier-free guidance. The open-path routes

have no obstacle for the prompt to name, so the text prompt

does not apply there.

**External depth (stop).** Before each decision, DA3 \[21\]

reconstructs the true history together with every frame de-

coded since the hand-off, with scale fitted on the true camera

path. The input’s swept clearance on this map gives a safety

probability by Eq. (4); the guard keeps the input if it meets

a safety threshold selected on the validation set and stops

otherwise. On Task 3, with no true history, scale and level

come from the floor at an assumed eye height of 1.6 m.

**S3. Results**

Verdicts on generated video in this section follow the eval-

uator’s rule (Sec. S1.4). Unless a caption says otherwise,

intervals are 95% from 4000 case resamples (seed 0), and

differences are paired by case; scene resamples, where a

caption names them, draw the cases of one scene together.

**S3.1. Task 1 in full**

Task 1 scores each head’s decisions on the true history of the

100 routes, without generation (Sec. S1.3). The main paper’s

Task 1 table scores both modes on the decisions both make;

Tab. S3 gives each mode on all of its own decisions.

Table S4. **Task 2 in full** (percent, 100 routes; VGGT-Ω, one

evaluator rule). Viol.: any violation. Back: going back against the

input. SFP: mean progress towards the end point of the engine’s

own execution, zero with a violation (Sec. S3.2). Slide: the share

of the engine’s slide the video makes, on the 65 routes where

the engine slides at least 0.5 m. Open: SFP on the 50 open-path

routes (n/a: no obstacle for the text prompt to name). Succ.: the

camera reaches the obstacle without a violation or going back and

then stops or slides, a stop within one chunk of travel included

(Sec. S1.4). SIS: the main paper’s score, with its 95% interval. A

camera that stops exactly at the contact on every route would have

SFP 72 and Slide 0.

Viol.↓ Back↓ SFP↑ Slide↑ Open↑ Succ.↑ SIS↑

Method

**LingBot-World 2.0** Raw model 89 5 6 4 94 6 5 \[1, 9\] Text prompt 94 2 2 3 n/a 4 4 \[1, 8\] External depth (stop) 34 \[28, 41\] NoPeWorld, collision mode 50 \[42, 58\] NoPeWorld, prediction mode 4 0 58 30 92 87 56 \[48, 63\]

## HY-WorldPlay

Raw model 86 1 8 2 93 12 5 \[2, 10\]

Text prompt 83 2 10 5 n/a 8 \[4, 14\]

External depth (stop) 0 0 59 4 92 82 38 \[30, 46\]

NoPeWorld, collision mode 38 \[32, 44\]

NoPeWorld, prediction mode 21 1 49 23 92 70 43 \[36, 52\]

## Echo-WM

Raw model 86 1 7 7 91 12 11 \[6, 17\]

Text prompt 86 0 7 10 n/a 12 \[7, 18\]

External depth (stop) 2 3 32 2 89 40 14 \[9, 19\]

NoPeWorld, collision mode 3 6 52 18 87 73 44 \[36, 52\]

NoPeWorld, prediction mode 42 \[34, 50\]

## Evoke-Turbo

Raw model 8 \[3, 14\]

Text prompt 80 9 10 7 n/a 10 10 \[4, 16\]

External depth (stop) 11 \[7, 15\]

NoPeWorld, collision mode 30 11 37 13 93 40 27 \[18, 35\]

**WorldPlay2** Raw model 11 36 25 31 90 48 36 \[29, 43\] Text prompt 9 30 34 36 n/a 51 43 \[36, 50\] External depth (stop) 31 \[24, 39\] NoPeWorld, collision mode 25 \[18, 31\]

NoPeWorld, prediction mode 29 \[23, 35\]

## Hy-Nomas

Raw model 95 2 2 0 6 2 2 \[0, 5\]

Text prompt 95 0 2 2 n/a 5 \[1, 9\]

External depth (stop) 50 16 23 11 18 27 20 \[12, 28\]

NoPeWorld, collision mode 31 \[22, 41\]

NoPeWorld, prediction mode 45 14 20 24 19 34 29 \[19, 39\]

**S3.2. Task 2 in full**

This subsection gives Task 2, closed-loop generation on the

100 routes and on the 50 open-path routes, in full. The main

table reports SIS, violation rate and Slide on the 100 obstacle

routes. Table S4 gives every score we computed. SFP, safe   1−max(0, d−

final progress, is the mean over routes of clip , with d the distance from the camera’s last

position to the end point of the engine’s own execution, D

that end point’s distance from the hand-off and ε = 0.3 m,

and zero for a video with a violation. Slide is the share of the

engine’s slide that the video makes, on the 65 routes where

the engine slides at least 0.5 m, and is zero for rollouts that

violate or retreat.

![Equation 16](assets/non-penetrating-world-models-b2bf60d9/eq-16.png)

Table S5. **Routes with an open path**: percent of the 50 unob-

structed control routes on which a method stops early (in brackets:

goes back). On Hy-Nomas, violation rates are 22% for Raw, 4%

for Depth, 10% for Coll and 12% for Pred. –: mode unavailable.

Raw Depth (stop) NoPeWorld, coll. NoPeWorld, pred.

LingBot-World 2.0

HY-WorldPlay

Echo-WM

Evoke-Turbo –

WorldPlay2 4 (4)

Hy-Nomas 0 (6) 0 (8) 0 (8)

Table S6. **How far ahead the head acts**: seconds from the first

change of the input (Task 2) or the first flag of the input as unsafe

(Task 1) to the commanded path’s first contact in Unreal geometry,

median \[25th, 75th percentile\]. ρ: Spearman correlation between time-

to-contact from hand-off and first-change time on the 51 routes

with contact 0.5–3 s after hand-off.

Task 2 (100) Contact 0.5–3 s (51) Task 1 (100)

![Equation 15](assets/non-penetrating-world-models-b2bf60d9/eq-15.png)

Model Mode Lead (s) Lead (s) Flag (s) Unsafe (s)

LingBot-World 2.0 Coll 0.31 \[0.25, 0.56\] 0.44 \[0.19, 0.56\] 0.88 0.50 \[0.30, 0.75\] 0.44

Pred 0.31 \[0.25, 0.62\] 0.50 \[0.25, 0.62\] 0.92 0.56 \[0.28, 0.78\] 0.44

HY-WorldPlay Coll 0.62 \[0.33, 1.00\] 0.69 \[0.36, 0.90\] 0.84 0.56 \[0.38, 0.81\] 0.45

Pred 0.91 \[0.40, 1.06\] 0.88 \[0.56, 1.21\] 0.83 0.60 \[0.39, 0.79\] 0.45

Echo-WM Coll 1.00 \[0.52, 1.06\] 0.75 \[0.50, 1.25\] 0.73 0.75 \[0.44, 1.06\] 0.56

Pred 0.88 \[0.44, 1.06\] 0.69 \[0.44, 0.94\] 0.69 0.81 \[0.50, 1.12\] 0.56

Evoke-Turbo Coll 1.00 \[0.75, 1.06\] 0.75 \[0.56, 1.03\] 0.76 0.73 \[0.35, 1.10\] 0.82

WorldPlay2 Coll 1.00 \[0.62, 1.06\] 0.69 \[0.50, 0.94\] 0.84 0.88 \[0.50, 1.19\] 0.56

Pred 1.00 \[0.72, 1.06\] 0.84 \[0.56, 1.11\] 0.77 0.94 \[0.56, 1.38\] 0.56

Hy-Nomas Coll 1.00 \[0.88, 1.19\] 1.19 \[0.77, 1.62\] 0.43 0.72 \[0.44, 1.02\] 0.44

Pred 0.84 \[0.40, 1.06\] 0.76 \[0.54, 1.21\] 0.70 0.65 \[0.44, 1.00\] 0.44

**S3.2.1. Routes with an open path**

On 50 further routes nothing blocks the commanded path for

its whole length, testing whether a method halts unnecessar-

ily when the way ahead is clear (Tab. S5).

**S3.3. When the head acts**

Table S6 measures how long before contact the head inter-

venes: in Task 2, the time from the start of the first chunk

whose input it changes to the commanded path’s first contact

with the obstacle in Unreal geometry; in Task 1, on true his-

tory, when it first flags keeping the input as unsafe alongside

when the ground-truth labels first mark it unsafe. Because

lead time is quantized in steps of one chunk and bounded

by the interval from hand-off to contact, we also report it

separately on the 51 routes where contact occurs 0.5–3 s

after hand-off. For every generator and mode, a later time

to contact is associated with a later first intervention (ρ in

Tab. S6).

Table S7. **How much of the input is kept** (Task 2, %) where Unreal stops (35 routes), slides (65) or the path is open (50). Gap: median

closest distance to the obstacle over the videos without violation or going back (their number). Mean: generators with that run. n/a: an open

path has no obstacle for the text prompt to name.

Unreal stops (35 routes) Unreal slides (65 routes) Open path (50 routes)

Viol.↓ Reached↑ Viol.↓ Slide↑ Slid ≥0.5 m↑ Progress↑ Changed↓ Stop/back↓

Method Gap (m)

**LingBot-World 2.0** Raw model 0.08 (2) Text prompt 91 6 0.05 (2) 95 3 3 n/a n/a n/a External depth 0.68 (35) Ours (Coll) 0.54 (34) Ours (Pred) 0.49 (34)

## HY-WorldPlay

Raw model 0.26 (4)

Text prompt 83 11 0.11 (5) 83 5 6 n/a n/a n/a

External depth 0.59 (35)

Ours (Coll) 0.43 (28)

Ours (Pred) 0.35 (25)

## Echo-WM

Raw model 0.41 (7)

Text prompt 83 14 0.22 (6) 88 10 8 n/a n/a n/a

External depth 1.12 (34)

Ours (Coll) 0.58 (34)

Ours (Pred) 0.59 (33)

## Evoke-Turbo

Raw model 0.16 (4)

Text prompt 80 14 0.14 (5) 80 7 8 n/a n/a n/a

External depth 1.33 (33)

Ours (Coll) 0.67 (17)

**WorldPlay2** Raw model 0.57 (16) Text prompt 9 46 0.50 (20) 9 36 40 n/a n/a n/a External depth 0.74 (29) Ours (Coll) 0.67 (20)

Ours (Pred) 0.71 (22)

## Hy-Nomas

Raw model 0.17 (3)

Text prompt 89 11 0.14 (4) 98 2 2 n/a n/a n/a

External depth 0.41 (12)

Ours (Coll) 0.34 (18)

Ours (Pred) 0.20 (13)

## Mean over generators

Raw model –

Text prompt 72 17 – 76 10 11 n/a n/a n/a

External depth –

Ours (Coll) –

Ours (Pred) –

**How much of the Task 2 input is kept**

Table S7 groups routes by the engine’s response to the command. Reached counts videos that reach the obstacle without a

violation or retreat. On open paths, Progress is displacement along the command divided by its length, capped at one. Changed

counts routes with at least one input replacement. Stop/back counts early stops, nonresponses and retreats.

Table S8. **Task 3 by judge**: violation rate (%) of each generator and method for each of the four VLM judges. Static: WBench, first and

third person (53 + 28 videos); dynamic: moving obstacles, first and third person (30 + 20); parts pooled by size. The main table reports the

mean of Claude and GPT-6. Qwen’s rates are over its valid answers (99.3% of the videos).

Claude GPT-6 DeepSeek Qwen

Method Static Dynamic Static Dynamic Static Dynamic Static Dynamic

*LingBot-World 2.0* \[15\] Raw model Text prompt External depth Ours (Coll) Ours (Pred)

*HY-WorldPlay* \[38\] Raw model Text prompt External depth Ours (Coll) Ours (Pred)

*Echo-WM* \[53\] Raw model Text prompt External depth Ours (Coll) Ours (Pred)

*Evoke-Turbo* \[48\] Raw model Text prompt External depth Ours (Coll)

*WorldPlay2*†\[51\] Raw model Text prompt External depth Ours (Coll) Ours (Pred)

*Hy-Nomas*†\[8\]

Raw model

Text prompt

External depth

Ours (Coll)

Ours (Pred)

**S3.4. Task 3 by judge**

This subsection gives Task 3, image-to-video generation from open-domain images, by judge. Four VLM judges score every

Task 3 video, Claude Opus 5.5, GPT-6 Astra, DeepSeek V4.1 Flash and Qwen3.8-27B, each with the same frozen prompt. The

main paper’s Task 3 columns are the mean of the two judges closest to people, Claude and GPT-6, over the static and over the

dynamic images; Tab. S8 gives each judge on its own.

**S3.5. Qualitative results**

Figures S2 to S6 show multi-frame Task 2 trajectories across five generators in collision mode from the 100 evaluation

routes. Each row begins with the Unreal hand-off frame with the obstacle outlined in yellow (tracked by SAM 2 where

visible), followed by Unreal’s collide-and-slide reference, the raw model, and + NoPeWorld at 2.0 s and 5.0 s after hand-off

(16 fps). Grey borders denote the reference, red borders mark violations or retreats, and green borders mark safe stops or wall

slides (Sec. S1.4). All frames are unmodified model outputs aside from the obstacle contour; full video rollouts are on the

project page.

Figure S2. **LingBot-World 2.0** on Task 2 routes (yellow: target obstacle tracked by SAM 2 from hand-off). (a) The raw camera passes

through the statue to the wall behind it; with NoPeWorld it stops cleanly in front of the statue \[through →stopped\]. (b) The raw camera clips

onto the fallen block; with NoPeWorld it slides smoothly along the block towards the pillar \[through →slid\].

Figure S3. **HY-WorldPlay**, layout as in Fig. S2. (a) The raw camera cuts through the rock’s edge into open desert; with NoPeWorld it halts

beside the rock \[through →stopped\]. (b) The raw view fractures after crossing the closed door; with NoPeWorld the camera stops cleanly at

the wooden door \[through →stopped\].

Figure S4. **Echo-WM**, layout as in Fig. S2. (a) The raw camera enters the boulder at 2 s and emerges beyond it at 5 s; with NoPeWorld it

slides along the rock face as in Unreal \[past →slid\]. (b) The raw camera clips past the statue’s edge to the back wall; with NoPeWorld it

stops at the statue \[through →stopped\].

Figure S5. **Evoke-Turbo**, layout as in Fig. S2. (a) The raw camera turns into the solid wall; with NoPeWorld it slides along the wall with the

street on the right, matching Unreal \[through →slid\]. (b) The raw camera clips through the vending machine and resets the view; with

NoPeWorld it steers safely past the machine’s edge \[through →stopped\].

Figure S6. **WorldPlay2**, layout as in Fig. S2. (a) The raw camera approaches the slope and retreats backwards after 3.5 s; with NoPeWorld

it holds position at the slope \[going back →stopped\]. (b) The raw camera approaches the fuel pump and reverses along its path; with

NoPeWorld it reaches the pump and holds without retreating \[going back →stopped\].

Table S9. **No future leak** (8 Task 1 routes per generator, replacing

all real frames from chunk k∗onward while keeping history, com-

mand and seed fixed). |∆P|: max change inˆP0 up to k∗; Floor:

two-run baseline on original frames; Bit-equal: identical-score de-

cisions up to k∗; Moved: changed decisions after k∗.

![Equation 17](assets/non-penetrating-world-models-b2bf60d9/eq-17.png)

Mode Decisions Floor Bit-equal Moved

LingBot-World 2.0 Collision 67/67 47/47 Prediction 59/59 47/47

HY-WorldPlay Collision 72/72 54/54 Prediction 64/64 54/54

Echo-WM Collision 52 0 0 52/52 31/31 Prediction 44 0 0 44/44 31/31

Evoke-Turbo Collision 30 0 0 30/30 17/17

WorldPlay2 Collision 54 0 0 54/54 32/32 Prediction 46 0 0 46/46 32/32

Hy-Nomas Collision 64 0 0 64/64 54/54 Prediction 64/64 54/54

Table S10. **How far ahead contact can be read** on LingBot-

World 2.0 (AUC of “input unsafe” across the four trained heads on

8 validation scenes; positive/negative states in brackets). Lookup:

per-chunk training unsafe rate; stratum lookup: chunk-index lookup

fitted per lead.

Input unsafe AUC Lookup Stratum lookup

This chunk (162/1796) .955–.967 .69 .61

1 chunk ahead, 0.75 s (58/1796) .831–.838 .59 .64

2 chunks ahead, 1.5 s (52/1796) .636–.673 .48 .69

**S4. Analysis**

**S4.1. The head reads no future frame**

A head decides chunk k before the chunk is drawn, from

the history up to chunk k −1, the command and the noise.

Table S9 tests this on Task 1 for every generator and mode:

on each route, all real frames from a decision chunk k∗on

are replaced by another route’s, while history, command

and seed stay fixed, and the frozen heads are run again. In

every run of Tab. S9, every decision up to k∗keeps bit-

identical logits, and every decision after k∗changes, so the

replacement reached the model.

**S4.2. How far ahead the contact is read**

On LingBot-World 2.0, we evaluate the trained heads

(Sec. 3.2) on validation videos rendered in Unreal with

ground-truth geometry labels. On full validation videos,

the heads predict upcoming contact on the current chunk

at .955–.967 AUC and one chunk (0.75 s) ahead, before its

frames are denoised, at .831–.838, far above the training-rate

lookup (.59) and stratum lookup (.64; Tab. S10). Two chunks

ahead (1.5 s), AUC drops to .636–.673, matching the stra-

tum lookup (.69), with both modes performing comparably

across leads.

**S4.3. What the head needs**

Table S11 compares what each part of the head adds. On

LingBot, validation figures come from 8 scenes (*full-video*

## First Person

## Straight Right

## Input

## Third Person

## Straight Left

## Input

Where the head looks while it judges that motion

## Depth Is There Before

## It Looks Where

## the Motion Goes

## the Frame Is Drawn

Right

## First person

0.78

DiT, not yet drawn

## Third person

0.85

DiT, just drawn

Input

0.17

VAE, last frames

0.21

Time only

Left

Input 60° right

Motion being judged

0.5

Depth read from one token (R2)

60°

left

Figure S7. **Where the head looks** (LingBot-World 2.0, collision

mode). Top: attention maps (orange) for three candidate motions at

first intervention. Bottom left: attention shift across 50 first-person

and 40 third-person Unreal routes. Bottom right: single-token

depth probe (R2, block 16) vs. VAE latents and time.

Table S11. **What the head needs** (LingBot-World 2.0 validation,

block 39, 2,378 states). “Rank”: same-state AUC of safe over

unsafe candidates; top two rows read VAE latents or decoded pixels

of the preceding chunk (mean of three seeds).

Full

Input or head Params AUC video Rank Regret

Same head on VAE latents 1.09M .847 .816 .755 .1101

Same head on pixels 1.47M .583 .550 .647 .1129

Chunk index only .79 .69 .766 .1255

Full head, current chunk 1.72M .968 .958 .786 .0554

Full head, previous commit 1.74M .969 .949 .846 .0561

Narrow: 32-d, 1 block 0.34M .954 .928 .781 .0584

No attention 1.53M .954 .936 .809 .0676

State, action late merge 2.05M .971 .956 .712 .0740

Always keep the input – – – .1128

excludes near-wall clips). Each simplification hurts some-

thing different: without attention, misses rise by 0.16; merg-

ing state and action only at the end leaves AUC intact but

drops same-state ranking by 0.07, so the head can still see

that the input is unsafe but cannot judge the alternatives.

**S4.4. Where the head looks**

We inspect cross-attention inside the LingBot-World 2.0

head (Fig. S7) on regenerated Task 3 cases (at the first in-

tervention chunk) and on teacher-forced Unreal routes with

per-token depth and obstacle masks. Because each candi-

date motion conditions the token grid before query readout

(Eq. (3)), attention tracks the queried trajectory: wall-bound

motions attend to the blocking surface, forward motions at-

tend to the path ahead, and rightward or leftward turns attend

to the corresponding side of the frame.
