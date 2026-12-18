---
title: "INTACT: Isomorphic Intent-to-Action Learning for Search-Free World Models"
source: "Hugging Face Daily & Monthly Papers"
source_id: "huggingface-papers"
category: "paper"
url: "https://arxiv.org/pdf/2607.26056"
author: ""
published: "2026"
fetched_at: "2026-12-17T09:51:06+00:00"
tags: []
---

# INTACT: Isomorphic Intent-to-Action Learning for Search-Free World Models

_Original: https://arxiv.org/pdf/2607.26056_

Junhan Sun1*,*2, Qizhao Geng2*,*∗, Jiawei Du2*,*∗, Haoyan Xu2*,*∗, Yuchen Wang2*,*∗, Mingzhe Liu2*,*∗, Qiaozhi Wang2, Guangxin Yang2, Zengxiang Huang2, Haoyang Luo2, Jianjie Chen2, Haifeng Zhang2, Zhengdong Hong1, Jingjing Wang1, Yuke Zhu1, Yigui Feng2, Zhexiong Wang2, Fanrong Dong2, Hao Zhao3*,*2*,*†, Guofeng Zhang1*,*4*,*†

1State Key Laboratory of CAD&CG, Zhejiang University 2RoboParty Lab 3AIR, Tsinghua University 4InSpatio ∗Joint second authors †Corresponding authors

## INTACT DIRECT

**LEWM CEM 300×30**

## SUCCESS GAP

## PAIRED SUCCESS FLIPS

## ONLY

## TRAINING BUDGET

## INFERENCE TIME

## SR  ·  RELATIVE

![Fig. 1](assets/intact-isomorphic-intent-to-action-learning-for-search-free-world-models-9c1abd29/figure-01.png)

*Fig. 1. **INTACT turns latent intent into direct control.** The teaser compares search-first LeWM control with INTACT’s shared intent-to-action interface across four visual domains. Direct mode produces a plan without search; a plan-centered verifier uses 384 candidate slots compared with 9,000 in the 300×30 baseline. The Cube inset shows a shared-encoder E5 example, while the right-hand comparison uses task-specific models. Tables I–IV report the quantitative results.*

**Abstract— Latent world models learn how actions change the** **world, while goal-conditioned control typically requires solving** **the inverse problem at deployment: sample candidate actions,** **predict their outcomes, and search for those that reach the** **goal. We ask whether this expensive online search is necessary,** **or whether the inverse can instead be learned during world-** **model training. We introduce INTACT (INtent-To-ACTion),** **which learns an executable latent intent space from reward-free,** **action-labeled trajectories. Each demonstrated action is paired** **with two complementary intents: a physically grounded local** **transition and a future goal available before acting. A single** **shared intent-to-action operator is trained on both, allowing** **local inverse supervision to shape action-relevant representations** **while transferring the same action semantics to goal-conditioned** **control. In Direct mode, the operator maps a visual goal to** **an action plan without search. Across four visual-control tasks,** **INTACT achieves 95.61% macro success with search-free control** **after only one epoch of end-to-end training, while reducing** **planner-side latency by about 300**× **relative to CEM-based** **control. Optional local verification raises success to 96.58%** **using only 384 candidates instead of 9,000. Ablations show that** **neither local nor goal supervision alone matches the shared** **construction, and representation diagnostics strongly correlate** **learned action structure with control success. Without real-world** **fine-tuning, simulation-trained INTACT further achieves 60%** **success on unseen real-robot scenes.**

I. Introduction

Latent world models learn a forward conditional: given a visual state and an action, predict what happens next. Goalconditioned control then numerically inverts this map by proposing action sequences, rolling them through the model, and retaining those that approach a goal \[1\]–\[4\]. The cross-

entropy method (CEM) and model predictive path integral (MPPI) control both begin deployment from generic action distributions and become task-directed only after repeated rollout, scoring, and refitting \[5\], \[6\]. The model learns what a supplied action will do, but not which action should realize a requested latent change. The missing supervision already exists in offline trajectories. Even without rewards or ordered task labels, every actionlabeled transition reveals a state-conditioned motion intent and an action that realizes it. We use that observation to jointly train the visual representation, forward predictor, and an intent-conditioned action distribution. The same intent construction is available from a goal image at deployment, so the learned latent becomes an **action-intent generation** **space** rather than only a trajectory-scoring space. INTACT trains attached local and detached goal intents through one shared action operator (Fig. 2). At deployment, the operator emits the first action block before any Forward call; Forward recurrence begins only after that block, constructs later blocks executed according to the receding horizon, and supports the optional verifier. The key asymmetry is that the physical successor *𝑧𝑡*+1 is a valid inverse condition but is unavailable before acting, whereas a future goal *𝑧𝑔*is available but is not a one-step physical successor. INTACT uses one nonlinear action operator for both condition families and routes endpoint gradients according to their physical and deployment roles. The two calls are structurally isomorphic: they share the typed input graph, parameters, and action-law codomain, while their endpoint coordinates need not coincide.

*Fig. 2. **INTACT training and proposal generation.** Four visual domains share one encoder and retain task-specific predictor pairs. Within each domain, local intent *𝑧𝑡*+1 −*𝑧𝑡*and detached goal intent sg(*𝑧𝑔*) −*𝑧𝑡*enter the same four-slot INTACT action operator and supervise the same action block. At deployment, the goal-conditioned mean produces the first block in Direct mode before any Forward call. Forward recurrence constructs later blocks, a configured prefix of which may execute before replanning, and supports optional verification.*

Joint training lets action likelihood preserve controllable distinctions in the RGB latent. At deployment, the current goal-conditioned mean produces the first action block directly. Subsequent actor calls use Forward-predicted latents to construct the rest of the plan, whose configured prefix is executed before replanning. The same rollout supports a small optional verification budget. Our contributions are:

- We train one action model on attached one-step and detached goal intents through structurally identical inputs and asymmetric endpoint gradients. Shared action supervision promotes action-aligned latent structure without requiring endpoint coordinates to coincide.

- We provide zero-candidate Direct control and an optional 384-slot local-search mode for higher task-specific success. Their planner-side latencies are approximately 1/300 and 1/7 of actor-on CEM, respectively.

- Our end-to-end isomorphic-input training supports both task-specific and task-unified models, jointly improving the representation and action map without a separate frozen-encoder stage. With only 1/10 of LeWM’s training epochs, INTACT-Guarded A reaches 96.58% macro success on the four-task LeWM suite (Table I).

II. Related Work

**Latent world models.** PlaNet learns a compact belief state for online planning, Dreamer improves a policy through imagined trajectories, and TD-MPC2 combines latent consistency with value and policy learning \[1\], \[2\], \[7\]. Reconstructionfree models instead predict future embeddings. DINO-WM and V-JEPA 2-AC plan over frozen pretrained visual features, while LeWorldModel (LeWM) trains its encoder and predictor end-to-end with Gaussian regularization \[3\], \[4\], \[8\], \[9\]. PLDM studies reward-free latent planning; C-JEPA exposes compact object-level state through object-level masking; and Fast-LeWM predicts action-prefix futures in parallel \[10\]– \[12\]. Qantara unifies latent planning, behavior cloning, and video-inverse control, whereas FF-JEPA uses an action-free

latent planner to propose subgoals \[13\], \[14\]. Progress-JEPA learns directed temporal progress, and Traj-LeWM augments endpoint distance with a trajectory-level cost \[15\], \[16\]. INTACT instead learns the inverse execution interface jointly with the world model: its goal call emits the next action block without CEM-style search. **Action-aligned and goal-conditioned representations.** Inverse-dynamics objectives can focus visual representations on controllable structure, while invariance, bisimulation, and exogenous-noise filtering provide complementary state abstractions \[17\]–\[22\]. SMWM and Delta-JEPA co-train local inverse decoders with JEPA predictors: the former decodes adjacent endpoints, while the latter decodes their displacement. PSG-JEPA instead adds training-only grounding of individual latents in physical state and latent pairs in state change \[23\]–\[25\]. RIG imagines visual goals and GCSL hindsightrelabels achieved futures for goal-conditioned policies \[26\], \[27\]. Unified World Models jointly diffuse video and action, whereas DreamGen infers pseudo-actions from generated video for policy learning \[28\], \[29\]. INTACT makes this connection internal to the world model: one shared operator uses an attached one-step endpoint to shape the encoder and a detached future endpoint as the same operator’s deployable request. **Amortized and hierarchical planning.** UPN differentiates through latent plans, while Diffuser and BESO use iterative generative inference \[30\]–\[32\]. iCEM improves sample reuse but remains an online trajectory optimizer. MBOP, GLAMOR, Biased-MPPI, and PRISM instead guide online candidates with learned policies, inverse models, ancillary controllers, or state-conditioned priors \[33\]–\[37\]. GC-IDM decodes frozen LeWM embeddings directly, whereas LePlanner iteratively refines action sequences through a frozen predictor \[38\], \[39\]. Structured 4D and HWM reduce long-horizon search with learned subgoals or temporal hierarchy \[40\], \[41\]. INTACT instead amortizes control into the end-to-end world-model objective itself: Direct uses no candidates, while Guarded adds optional local verification.

III. Method

*A. Problem Setting and Window Protocol*

Figure 2 gives the complete training/deployment map. For domain *𝜏*, let the offline data contain pixel–action trajectories D*𝜏*= {(*𝒐𝜏* *𝑖,𝑠, 𝒖𝜏* *𝑖,𝑠*)}. We group *𝐵*= 5 primitive controls into *𝒂𝑠*= \[*𝒖𝐵𝑠*; *. . .* ; *𝒖𝐵𝑠*+*𝐵*−1\] and encode *𝑧𝑠*= *𝐸𝜃*(*𝑜𝑠*) ∈R*𝑑*. Training uses eight-frame clips *𝑧𝑡*:*𝑡*+*𝑇*with *𝑇*= 7. Every clip supplies all seven adjacent Forward targets. At each *𝑗*∈{0*, . . . ,𝑇*−1}, the same demonstrated block *𝑎𝑡*+ *𝑗*also supervises one local and one fixed-terminal goal call, with *𝑧𝑔*= *𝑧𝑡*+*𝑇*. Thus both action objectives use all seven transitions (the 7/7 protocol). Let *𝑎*− *𝑠*denote the block preceding the actor target. For *𝑗\>* 0, *𝑎*− *𝑡*+ *𝑗*= *𝑎𝑡*+ *𝑗*−1; at *𝑗*= 0, an interior clip uses its true preceding block. At an episode boundary, only unavailable primitive-action history is filled with raw zeros before normalization. The causal Forward Predictor uses a maximum history of *𝑁*= 3. With *𝑛𝑗*= min{*𝑁, 𝑗*+ 1}, latent prediction and sketched isotropic Gaussian regularization (SIGReg) give

  b*𝑧𝑡*+*𝑗*+1 = *𝐹𝜙𝜏* *𝑧𝑡*+ *𝑗*−*𝑛𝑗*+1:*𝑡*+ *𝑗, 𝐴𝜔𝜏*(*𝑎𝑡*+ *𝑗*−*𝑛𝑗*+1:*𝑡*+ *𝑗*) *,*

*𝑇*−1 ∑︁

world= 1 L*𝜏*

+ *𝜆𝜏* sigR*𝜏* E (1) ∥b*𝑧𝑡*+ *𝑗*+1 −*𝑧𝑡*+ *𝑗*+1∥2 2/*𝑑* SIG*.*   *𝑗*=0

*𝑇*

The first two transitions therefore use the available one and two latent–action pairs; later transitions use the latest three. Missing latent history is neither repeated nor padded. This objective models how a supplied action changes the latent, but does not infer an action from a goal request.

*B. Local and Goal Intent*

At a fixed current latent *𝑧*, let *𝑝★* *𝐸*(*𝑎*| *𝑧, 𝑦*) be the expert one-block action law for a supported endpoint *𝑦*. We call *𝑦* and *𝑦*′action-equivalent at *𝑧*when

*𝑝★* *𝐸*( · | *𝑧, 𝑦*) = *𝑝★* *𝑦*∼*𝑧𝑦*′ *𝐸*( · | *𝑧, 𝑦*′)*.* ⇐⇒

Action equivalence concerns the conditional action law: equivalent endpoints need not coincide in latent space. For example, two distant goals may require the same first action before a doorway and diverge only after a junction. We use *𝑚𝑧*(*𝑦*) = *𝑦*−*𝑧*as an endpoint coordinate and instantiate the two roles as

*𝑚*goal (2) *𝑚*local = *𝑧𝑠*+1 −*𝑧𝑠,* = sg(*𝑧𝑔*) −*𝑧𝑠.* *𝑠* *𝑠*

The observed successor *𝑧𝑠*+1 provides a physically grounded endpoint and remains attached to the encoder. The terminal goal *𝑧𝑔*is available before acting but need not be a one-step successor. We therefore stop gradients through *𝑧𝑔*only in *𝑚*goal ; *𝑧𝑠*and the role-shared action operator remain trainable. *𝑠* One conditional operator *𝐺𝜂𝜏*represents *𝑝𝜂𝜏*(*𝑎*| *𝑧, 𝑚, 𝑎*−) for both endpoint families and is trained by the paired proper likelihood

L*𝜏* *, 𝑎*− I2A= *𝜆*invE\[−log *𝑝𝜂𝜏*(*𝑎𝑠*| *𝑧𝑠, 𝑚*local *𝑠*)\] *𝑠*

+ *𝜆*goalE\[−log *𝑝𝜂𝜏*(*𝑎𝑠*| *𝑧𝑠, 𝑚*goal *, 𝑎*− (3) *𝑠*)\]*.* *𝑠*

Equation (3) presents both endpoint families to the same model with *𝑚*= *𝑦*−*𝑧𝑠*. Under well specification, the population minimizer recovers the expert conditional on the observed local and goal supports. Sharing one nonlinear operator supplies the inductive bias for transferring action structure between nearby state–intent regions. Section IV-C evaluates this design against forward-only, local-intent-only, and goal-only controls.

*C. Shared Actor and Single-Task Training*

Both calls in Fig. 2 use exactly the same actor input and output grammar:

*𝑥𝑠*(*𝑚*) = \[*𝑧𝑠*; *𝑚*; *𝑧𝑠*⊙*𝑚*; *𝐴𝜔𝜏*(*𝑎*− *𝑠*)\]*,*

(*𝜇𝑠*(*𝑚*)*, ℓ𝑠*(*𝑚*)) = *𝐺𝜂𝜏*(*𝑥𝑠*(*𝑚*))*,*

*𝜎𝑠*(*𝑚*) = exp(clip(*ℓ𝑠*(*𝑚*)*,* −5*,* 2)) *,*

  *𝑝𝜂𝜏*(*𝑎𝑠*| *𝑧𝑠, 𝑚, 𝑎*− *𝑎𝑠*; *𝜇𝑠*(*𝑚*)*,* diag(*𝜎*2 *𝑠*(*𝑚*)) *,* *𝑠*) = N

L*𝜏* single= L*𝜏* world+ L*𝜏* (4) I2A*.*

Equation (4) defines the actor input and its diagonal-Gaussian output. Direct uses the predicted mean *𝜇𝜂𝜏*(*𝑧𝑠, 𝑚, 𝑎*− *𝑠*) = *𝜇𝑠*(*𝑚*). The interaction feature *𝑧𝑠*⊙*𝑚*lets the same displacement map to different actions under different contact, pose, or obstacle states. The three-layer MLP clips log standard deviation to \[−5*,* 2\], bounding the scale while leaving its mean unconstrained. The two likelihood calls route endpoint gradients differently. The local call updates *𝑧𝑠*, the physical successor *𝑧𝑠*+1, the action embedding, and the shared operator. The goal call updates *𝑧𝑠*, the action embedding, and the shared operator, **but not the terminal-goal encoding**. The world loss updates the encoder, action embedding, and Forward stack.

*D. Joint Multi-Task Training*

For the four-task model, the ViT encoder and two-layer projector are shared across domains. Each task *𝜏*∈T retains its own Forward Predictor, action embedding, prediction projector, and action operator; each action operator is shared between its local and goal calls, but not across domains. Let *𝜃*denote the shared parameters and *𝜓𝜏*the task-specific parameters. Every synchronized step processes one batch of 256 clips from each task on a separate rank and applies the following gradient split:

∇*𝜃*L*𝜏* single*,* *𝜏*∈T

∑︁

*𝑔*shared = |T |

*𝑔𝜏* head= ∇*𝜓𝜏*L*𝜏* (5) single*.*

The shared gradient in (5) is averaged across ranks at every update, while each task-specific gradient updates only its corresponding modules. An epoch lasts as long as the largest task loader; shorter loaders cycle so that every update still contains all four tasks. SIGReg is applied within every task loss with *𝜆*sig = 0*.*03 in the joint model. By matching random one-dimensional latent projections to an isotropic Gaussian, it discourages representational collapse. All scaled-dot-product attention

*Fig. 3. **LeWM and INTACT deployment.** LeWM searches frozen rollouts against goal cost (a). In Direct mode, INTACT maps goal intent and action history to a plan, executes a prefix, then re-encodes and replans. Guarded A optionally adds local CEM (b,c).*

calls use the deterministic math backend, with flash, memoryefficient, and cuDNN kernels disabled. At evaluation, the known domain index selects the corresponding task-specific modules. Each task retains its native action space and official evaluator, and the reported Macro is the unweighted mean over the four task success rates. We diagnose the learned geometry after training. For task *𝜏*, let *𝑝𝑗*be normalized eigenvalues of the centered endpointlatent covariance, *𝑐𝑟*= std*𝑖*∥*𝑧𝑖*∥2/mean*𝑖*∥*𝑧𝑖*∥2, and *𝑐𝜒*(*𝑑*) the radial coefficient of variation of a chi distribution. We define

!

∑︁ −

*,*

*𝑑*eff = exp

*𝑝𝑗*log *𝑝𝑗* *𝑗*

√︄

*𝑑*eff

*𝑐𝑟* log  − *𝐷*exp *𝑐𝜒*(*𝑑*eff)

 (6) *.*

SRS*𝜏*= 100

SRS uses *𝐷*= 192 and is averaged across tasks. For paired actor means and expert blocks in native action coordinates, pointwise *𝑅*2measures coordinate recovery; centered linear CKA measures global geometry; and *𝑂*15 averages |N15(b*𝑢𝑖*)∩ N15(*𝑢𝑖*)|/15 after per-coordinate standardization and self-neighbor exclusion. These are post-training diagnostics, not optimization terms.

*E. Direct Mode and Optional Prior-Guided Search*

Figure 2 identifies the deployment branch, and Fig. 3 shows its rollout and optional search branch. At deployment, encode the current and goal images as *𝑧𝑡*and *𝑧𝑔*. Direct constructs *𝐻*= 5 action blocks, conditioning every step on the raw goal displacement *𝑧𝑔*−e*𝑧𝑘*. Initialize e*𝑧*0 = *𝑧𝑡*. For each *𝑘*= 0*, . . . , 𝐻*−1, use *𝑎*− *𝑘*= *𝑎*− *𝑡* when *𝑘*= 0 and *𝑎*− *𝑘*=  ̄*𝑎𝑘*−1 thereafter. This specifies the history supplied to every Direct rollout step. Here \[ · ; · \] denotes temporal concatenation, tail*𝑁*keeps the newest *𝑁*entries, and the empty slice e*𝑧*1:0 is omitted.

The first block  ̄*𝑎*0 uses the observed *𝑧𝑡*before any *𝐹𝜙*call, so predicted states affect only  ̄*𝑎*1:*𝐻*−1. At each rollout step, the action operator produces one block and Forward predicts the next latent:

*𝑚𝑘*= *𝑧𝑔*−e*𝑧𝑘,*

 *,*  e*𝑧𝑘, 𝑚𝑘, 𝑎*− ̄*𝑎𝑘*= *𝜇𝜂𝜏* *𝑘*

Z*𝑘*= tail*𝑁*(\[*𝑧𝑡*−*𝑁*+1:*𝑡*;e*𝑧*1:*𝑘*\]) *,*

A*𝑘*= tail*𝑁*(\[*𝑎𝑡*−*𝑁*+1:*𝑡*−1;  ̄*𝑎*0:*𝑘*\]) *,*

 Z*𝑘, 𝐴𝜔𝜏*(A*𝑘*) *.* (7) e*𝑧𝑘*+1 = *𝐹𝜙𝜏*

Early rollout steps combine observed history with preceding predictions; subsequent steps retain the same *𝑁*= 3 Forward signature as (1). Let *𝑅*exec ∈{1*, . . . , 𝐻*} be the receding horizon. With *𝑅*exec = 1, only the actor-produced first block is executed; larger values also execute Forward-conditioned later blocks before replanning from the next encoded observation. Direct is search-free: it uses actor/Forward recurrence but no candidate generation, terminal-cost calls, or distribution refits. Its reported latency includes the full Forward recurrence. Guarded A instead treats the Direct plan as a prior, draws local raw-action perturbations around it, and returns the global best sequence across the retained reference, evaluated perturbations, and re-scored final mean.

IV. Experiments

*A. Experimental Setup* We evaluate PushT, OGBench Cube, DeepMind Control Suite (DMC) Reacher, and TwoRoom with the official LeWM task interfaces and success predicates \[4\], \[42\]. At deployment, the controller receives a current RGB observation and a fixed RGB goal image, then outputs a block of five environment actions. Simulator state never enters the controller; it is used only by the official success test and diagnostic probes. Each trained checkpoint is evaluated on three episode sets,

TABLE I: **Published training context and matched INTACT methods.** Published rows retain their original training and evaluation protocols. The two INTACT rows use the same task-specific one-epoch checkpoint family. Published Macro deviations are propagated from taskwise deviations assuming independence.

*Published results under paper-specific protocols*

Training Success rate (%) ↑ Method

Regime Epochs PushT Cube Reacher TwoRoom Macro

PLDM \[10\] E2E 78*.*0±5*.*0 65*.*0±2*.*8 78*.*0±5*.*4 97*.*0±1*.*2 79*.*50±1*.*99 DINO-WM \[3\] frozen *𝐸* 74*.*0±4*.*5 86*.*0±4*.*7 79*.*0±5*.*1 100*.*0±0*.*0 84*.*75±2*.*07 LeWM \[4\] E2E 96*.*0±4*.*0 74*.*0±3*.*0 86*.*0±5*.*0 87*.*0±2*.*5 85*.*75±1*.*88 Fast-LeWM \[12\] E2E 96.0 80.0 88.0 98.0 90.50 Fast-LeWM + SC \[12\] E2E 98.0 82.0 90.0 98.0 92.00 Qantara \[13\] E2E 90*.*1±1*.*1 93*.*7±0*.*7 80*.*9±1*.*8 100*.*0±0*.*0 91*.*18±0*.*56 GC-IDM \[38\] frozen *𝐸* 84*.*7±5*.*0 99*.*3±1*.*2 100*.*0±0*.*0 100*.*0±0*.*0 96*.*00±1*.*29

*Matched INTACT methods, one epoch* INTACT-Direct E2E 87*.*44±1*.*26 **100***.***00**±0*.***00** 97*.*33±0*.*00 **97***.***67**±1*.***20** 95*.*61±0*.*59 INTACT-Guarded A E2E **91***.***56**±0*.***69** 99*.*67±0*.*33 **97***.***56**±0*.***51** 97*.*56±1*.*26 **96***.***58**±0*.***44**

TABLE II: **Matched inference cost and Macro success.** These rows use the same task-specific one-epoch checkpoint family; schedule, candidate count, and planner-side latency from a separate timing benchmark are reported with Macro success.

Candidates Latency Macro SR Inference Schedule (ms) ↓ (%) ↑ ↓

Pure CEM 9,000 1,650 80*.*86±0*.*51 300×30 Actor-on CEM 9,000 1,480 94*.*61±0*.*82 300×30 Direct – 95*.*61±0*.*59 0 **3.9–4.8** Guarded A **96***.***58**±0*.***44** 128×3

with evaluation seeds {0*,* 1*,* 42} and 100 episodes per seed. We first average those 300 episodes for each checkpoint, then report the mean and sample standard deviation across three independently trained checkpoints. At expert-trajectory continuation starts, the actor receives the preceding five normalized primitive actions. Slots before the initial episode frame use the normalized representation of the default zero action; the target action is excluded. Executed actions update this history. Actor-enabled main rows use *𝑅*exec = 5. **Task-specific protocol.** Each model is trained from scratch for one full-data epoch with batch size 256, AdamW learning rate 5×10−4, and training seeds {3072*,* 3073*,* 3074}. The final

Action probe *R*2 (×100) Pure CEM 30×10 SR

**77.3**

**78.8** **75.7**

80

**70.7** **64.9** **62.2** **60.6** **57.2**

60

model uses SIGReg 0.02 and the raw goal displacement in (2). All task-specific results use the E1 checkpoint family. **Shared-encoder protocol.** Joint E5 training follows Sec. III with SIGReg 0.03, Math-SDPA, batch size 256 per task, and seeds {0*,* 42*,* 3072}. The factorial contains forward-only LeWM, local-intent-only, goal-intent-only, and full INTACT. Figure 4 evaluates their PushT-specific modules with Pure CEM 30×10 and a fixed episode-disjoint probe split of 320/80 episodes (12,800/3,200 samples). **Planner configurations.** Direct mode uses no candidates or terminal-cost calls. Pure CEM disables the INTACT action operator and evaluates 300×30 = 9*,*000 raw-action sequences as an actor-free test of the encoder–Forward stack; actoron CEM uses the same budget with the learned plan as initialization. Guarded A evaluates 384 candidate slots using *𝐾*= 128 samples over *𝐼*= 3 refits and *𝜎*0 = 0*.*25 (the action prior is already accurate, whereas a larger variance would dilute sampling around viable actions). It always retains the Direct reference and the global best. The three interfaces are evaluated on the same checkpoint families. **Implementation details.** A two-layer projector follows the encoder. Forward uses six causal transformer layers, 16 heads, and history length three. The INTACT action operator is a three-layer, width-1024 LayerNorm/GELU MLP. The backbone and shared action operator contain 18.03 and 2.91 million trainable parameters. Images and actions use ImageNet and training-split normalization. Strict records bind each result to its checkpoint, data manifest, evaluator, task, solver, and training/evaluation seeds.

*B. RQ1: Can Direct Mode Replace Search?*

After one epoch (one tenth of LeWM’s training epochs), INtakes 4.8 ms per plan, about 300× faster than actor-on CEM (1.48 s for 9,000 candidates). Disabling the actor isolates the encoder–Forward stack and yields 80.86% macro success with pure CEM. Guarded A uses 384 candidates (23*.*44× fewer than pure CEM) and achieves 96.58% macro success (+15*.*72 points over pure CEM). It raises the lowest task

![Fig. 4](assets/intact-isomorphic-intent-to-action-learning-for-search-free-world-models-9c1abd29/figure-02.png)

*Fig. 4. **Control and action-readable representations.** Matched sharedencoder E5 checkpoints from four-task joint training are evaluated on PushT with actor-disabled Pure CEM 30×10 and an episode-disjoint frozen ridge probe. The probe predicts the five-step block *𝑎𝑡*from observed one-block transition features \[*𝑧𝑡*; *𝑧𝑡*+1; *𝑧𝑡*+1 −*𝑧𝑡*; *𝑧𝑡*⊙*𝑧𝑡*+1\], excluding terminal goal *𝑧𝑔*. Probe *𝑅*2is scaled by 100. Bars and error bars report the mean and sample standard deviation over three training seeds; each CEM score first averages three 100-episode evaluation seeds.*

TABLE III: **Shared-encoder objective and planner ablations.** Objective variants compare five-epoch training objectives under their native inference interfaces; planner ablations vary only inference on the same full-INTACT encoder family.

Success rate (%) ↑ Method / objective Planner

PushT Cube Reacher TwoRoom Macro

*Objective variants: shared encoder, five epochs; native inference* LeWM CEM 300×30 74*.*56±3*.*67 67*.*33±1*.*86 83*.*11±0*.*96 39*.*67±8*.*39 66*.*17±2*.*67 Local intent only Direct 36*.*11±0*.*19 67*.*56±4*.*03 90*.*56±1*.*35 78*.*56±6*.*68 68*.*19±0*.*67 Goal-intent only Direct 81*.*78±0*.*96 **100***.***00**±0*.***00** 88*.*67±0*.*33 69*.*22±7*.*04 84*.*92±1*.*86 INTACT Direct **86***.***11**±0*.***96** **100***.***00**±0*.***00** **97***.***22**±0*.***84** **81***.***56**±3*.***67** **91***.***22**±0*.***51**

*Planner ablation: same INTACT encoder, five epochs* INTACT Pure CEM 78*.*11±1*.*17 70*.*33±3*.*00 80*.*33±2*.*03 51*.*56±4*.*53 70*.*08±1*.*13 INTACT Direct **86***.***11**±0*.***96** **100***.***00**±0*.***00** **97***.***22**±0*.***84** **81***.***56**±3*.***67** **91***.***22**±0*.***51** INTACT Guarded A 85*.*44±2*.*78 99*.*22±0*.*38 97*.*00±0*.*88 80*.*44±3*.*36 90*.*53±0*.*32

TABLE IV: **Matched one-epoch PushT control of action-operator sharing.** A separate training cohort is used for all rows; raw-goal four-slot inputs, local/goal supervision, boundary-aware causal history, and Direct *𝐻*= *𝑅*exec = 5 are matched; deltas use unrounded means.

Action operator Params (M) Direct SR (%) ↑ Δ SR (pp)

Fully shared 2.913 0.00 **87***.***56**±0*.***38** Shared trunk, two heads 2.914 84*.*11±0*.*51 −3*.*44 Independent, matched 2.912 85*.*00±1*.*20 −2*.*56 Independent, 2× capacity 5.827 84*.*56±0*.*69 −3*.*00

success from 87.44% in Direct mode to 91.56%. Direct mode exceeds actor-on CEM by 1.00 macro point. Varying *𝑅*exec = 1/2/5 on matched PushT gives Direct success of 89*.*11 ± 0*.*96, 89*.*22 ± 1*.*84, and 87*.*44 ± 1*.*26%. Executing five blocks reduces replanning frequency, with a 1.67-point success decrease relative to executing one block. INTACT conditions every rollout step on the raw goal displacement *𝑧𝑔*−e*𝑧𝑘*; its nonlinear action operator determines state-dependent progress.

*C. RQ2: Does the Shared Construction Matter?*

Table III isolates local and goal supervision. Local-intent-only retains the attached physical call, whereas goal-intent-only retains the deployable goal call; both use Direct mode. Table IV then isolates parameter sharing while matching the objective, history, parameter count, and inference protocol. The fully shared operator reaches 87*.*56±0*.*38%, outperforming matched two-head and independent alternatives, including the double-capacity control, by 2.56–3.44 points. The gain therefore cannot be explained by parameter count alone. The E5 factorial gives the direct quantitative test: localintent-only and goal-intent-only reach 68.19% and 84.92% macro success, whereas the full isomorphic construction reaches 91.22%. Relative to goal-intent-only, the attached physical call adds 4.33 points on PushT, 8.56 on Reacher, and 12.33 on TwoRoom; both methods reach 100% on Cube. Relative to matched shared-encoder LeWM, full INTACT improves PushT/Cube/Reacher/TwoRoom by 11.55/32.67/14.11/41.89 points without candidate search. With the actor disabled, the CEM macro rises from 66.17% to 70.08%. Restoring Direct reaches 91.22%, whereas Guarded A reaches 90.53%: local verification does not improve the shared model on average.

*D. Representation and Action-Family Diagnostics*

Figure 4 pairs actor-disabled control with frozen action readability for the same four-task jointly trained E5 factorial, using each model’s PushT-specific modules. Pure CEM 30×10 gives 57*.*22±3*.*86, 60*.*56±1*.*84, 62*.*22±2*.*71, and 64*.*89±1*.*26% for LeWM, local-intent-only, goal-intent-only, and INTACT. Their frozen action-probe *𝑅*2values are 0*.*707±0*.*016, 0*.*773± 0*.*033, 0*.*757±0*.*001, and 0*.*788±0*.*012, respectively. INTACT leads both readouts, while each single-intent control shows complementary gains over LeWM. Across 15 INTACT checkpoints (three seeds, E1–E5), pointwise action *𝑅*2, linear CKA, standardized 15-nearest-neighbor predicted–expert action overlap, and SRS as defined in (6) track Direct success with Pearson *𝑟*= 0*.*983, 0*.*988, 0*.*968, and 0*.*940, respectively (Fig. 5). Figure 6 follows E1–E5 checkpoints from one training run selected at random and qualitatively visualizes increasing cross-task mixing; Fig. 5 quantifies rank and radial geometry

![Fig. 5](assets/intact-isomorphic-intent-to-action-learning-for-search-free-world-models-9c1abd29/figure-03.png)

*Fig. 5. **Checkpoint diagnostics and success in Direct mode.** The 15 INTACT checkpoints comprise three seeds over E1–E5. The first three panels report action-alignment and representation-geometry diagnostics; SRS follows (6). All metrics are computed per task and then averaged. Purple shades denote epochs; lines show linear fits. Higher values indicate stronger alignment or geometry; these metrics are diagnostics, not training objectives. The fits are descriptive and are not used for model selection.*

![Fig. 6](assets/intact-isomorphic-intent-to-action-learning-for-search-free-world-models-9c1abd29/figure-04.png)

*Fig. 6. **Shared-representation evolution from E1 to E5.** Checkpoints from one randomly selected run are visualized with 2D (top) and 3D (bottom) *𝑡*-SNE; colors identify the four tasks. Column labels report that run’s effective rank and Direct macro success. Across-seed Direct macro means at E1–E5*

![Fig. 7](assets/intact-isomorphic-intent-to-action-learning-for-search-free-world-models-9c1abd29/figure-05.png)

![Fig. 8](assets/intact-isomorphic-intent-to-action-learning-for-search-free-world-models-9c1abd29/figure-06.png)

*Fig. 8. **ClickBell outcomes.** LeWM fails in (a)–(c); INTACT succeeds in (d). Both are simulation-trained and directly deployed in unseen real scenes on Piper; inference uses an RTX 5060.*

*E. RQ3: When Is Local Verification Useful?*

Guarded A provides a task-dependent correction around the learned plan. The verifier selects perturbations using the Forward model’s predicted cost. Its 384 candidate slots use

and the physical task has no clear task-specific horizon. INTACT instead executes one action chunk, re-encodes the new observation, and replans in closed loop; planner-side inference takes 15–16 ms on an RTX 5060. Direct mode needs neither a fixed horizon nor terminal-cost evaluation, explaining the near-real-time loop and stable sim-to-real transfer.

V. Conclusion

INTACT learns a role-shared action operator for attached local and detached goal intents. Its first Direct block precedes Forward rollout and therefore requires no candidate search. Task-specific INTACT reaches its reported performance after one end-to-end epoch, 1/10 of LeWM’s disclosed epoch budget, while improving representation quality and task success and reducing planner-side inference latency to roughly 1/300 of actor-on CEM. Task-specific models reach 95.61% macro success, or 96.58% with 384-candidate verification. A shared four-domain encoder reaches 91.22%. Simulationtrained INTACT reaches 60% in real scenes unseen during training across both bell variants. Together, these results expose INTACT’s compression principle: executable semantics in latent displacements amortize large-scale online candidate search into one learned intent-to-action evaluation. **Limitations and future work.** The shared controller assumes known domain indices and task-specific modules. Training currently uses only successful expert trajectories and no explicit recovery demonstrations; when a deviation exceeds the controller’s generalized recovery capability, it may fail to return to a successful trajectory. Gaussian means can average incompatible action modes, while Forward errors can affect later blocks. Future work will incorporate recovery trajectories and explore longer horizons, automatic task inference, and transfer across more objects and tasks.

References

\[1\] D. Hafner *et al.*, “Learning latent dynamics for planning from pixels,” in *Int. Conf. Mach. Learn.*, vol. 97, 2019, pp. 2555–2565. \[2\] N. Hansen, H. Su, and X. Wang, “TD-MPC2: Scalable, robust world models for continuous control,” in *Int. Conf. Learn. Represent.*, 2024. \[3\] G. Zhou, H. Pan, Y. LeCun, and L. Pinto, “DINO-WM: World models on pre-trained visual features enable zero-shot planning,” in *Int. Conf.* *Mach. Learn.*, vol. 267, 2025, pp. 79 115–79 135. \[4\] L. Maes, Q. Le Lidec, D. Scieur, Y. LeCun, and R. Balestriero, “LeWorldModel: Stable end-to-end joint-embedding predictive architecture from pixels,” *arXiv:2603.19312*, 2026. \[5\] P.-T. de Boer, D. P. Kroese, S. Mannor, and R. Y. Rubinstein, “A tutorial on the cross-entropy method,” *Annals of Operations Research*, vol. 134, no. 1, pp. 19–67, 2005. \[6\] G. Williams *et al.*, “Information theoretic MPC for model-based reinforcement learning,” in *IEEE International Conference on Robotics* *and Automation*, 2017. \[7\] D. Hafner, J. Pasukonis, J. Ba, and T. Lillicrap, “Mastering diverse control tasks through world models,” *Nature*, vol. 640, pp. 647–653, 2025. \[8\] M. Assran *et al.*, “V-JEPA 2: Self-supervised video models enable understanding, prediction and planning,” *arXiv:2506.09985*, 2025. \[9\] R. Balestriero and Y. LeCun, “LeJEPA: Provable and scalable self-supervised learning without the heuristics,” *arXiv:2511.08544*, 2025. \[10\] U. Sobal, W. Zhang, K. Cho, R. Balestriero, T. G. J. Rudner, and Y. LeCun, “Learning from reward-free offline data: A case for planning with latent dynamics models,” in *Adv. Neural Inf. Process. Syst.*, vol. 38, 2025. \[11\] H. Nam, Q. Le Lidec, L. Maes, Y. LeCun, and R. Balestriero, “Causal- JEPA: Learning world models through object-level latent masking,” in *Int. Conf. Mach. Learn.*, vol. 306, 2026, pp. 91 808–91 832. \[12\] Y. Gao and X. Xu, “Fast LeWorldModel,” *arXiv:2606.26217*, 2026. \[13\] R. Rakhimov, G. Bredis, Y. Maksyuta, and D. Gavrilov, “Qantara: Bridge-Flow Training for Multi-Paradigm JEPA Inference,” *arXiv:2607.04978v2*, 2026. \[14\] S. Masip, J. Swinnen, Y. Du, R. Detry, and T. Tuytelaars, “FF-JEPA: Action-Free Task-Conditioned Subgoal Learning for Long-Horizon Planning with Latent World Models,” *arXiv:2606.09311v2*, 2026.

\[15\] J. Bai and J. Xiong, “Progress-JEPA: Plan-Aware Representation Learning for Latent World Model Predictive Control,” *arXiv:2607.25337v3*, 2026. \[16\] X. Huang *et al.*, “Traj-LeWM: Path-aware world-model planning via latent trajectory cost,” *arXiv:2608.14125*, 2026. \[17\] P. Agrawal, A. V. Nair, P. Abbeel, J. Malik, and S. Levine, “Learning to poke by poking: Experiential learning of intuitive physics,” in *Adv.* *Neural Inf. Process. Syst.*, vol. 29, 2016. \[18\] D. Pathak, P. Agrawal, A. A. Efros, and T. Darrell, “Curiosity-driven exploration by self-supervised prediction,” in *Int. Conf. Mach. Learn.*, vol. 70, 2017, pp. 2778–2787. \[19\] D. Brandfonbrener, O. Nachum, and J. Bruna, “Inverse dynamics pretraining learns good representations for multitask imitation,” in *Adv.* *Neural Inf. Process. Syst.*, vol. 36, 2023. \[20\] A. Zhang, R. McAllister, R. Calandra, Y. Gal, and S. Levine, “Learning invariant representations for reinforcement learning without reconstruction,” in *Int. Conf. Learn. Represent.*, 2021. \[21\] P. Hansen-Estruch, A. Zhang, A. Nair, P. Yin, and S. Levine, “Bisimulation makes analogies in goal-conditioned reinforcement learning,” in *Int. Conf. Mach. Learn.*, vol. 162, 2022, pp. 8407–8426. \[22\] Y. Efroni, D. Misra, A. Krishnamurthy, A. Agarwal, and J. Langford, “Provably filtering exogenous distractors using multistep inverse dynamics,” in *Int. Conf. Learn. Represent.*, 2022. \[23\] P. Ivashkov, R. Balestriero, and B. Schölkopf, “Sensorimotor world models: Perception for action via inverse dynamics,” *arXiv:2606.20104*, 2026. \[24\] Z. Zhang *et al.*, “Delta-JEPA: Learning action-sensitive world models via latent difference decoding,” *arXiv:2606.31232*, 2026. \[25\] H. Yan *et al.*, “Is forward prediction enough? physical state grounding for JEPA world models,” *arXiv:2608.06799*, 2026. \[26\] A. V. Nair, V. Pong, M. Dalal, S. Bahl, S. Lin, and S. Levine, “Visual reinforcement learning with imagined goals,” in *Adv. Neural* *Inf. Process. Syst.*, vol. 31, 2018. \[27\] D. Ghosh *et al.*, “Learning to reach goals via iterated supervised learning,” in *Int. Conf. Learn. Represent.*, 2021. \[28\] C. Zhu, R. Yu, S. Feng, B. Burchfiel, P. Shah, and A. Gupta, “Unified world models: Coupling video and action diffusion for pretraining on large robotic datasets,” in *Robotics: Science and Systems*, 2025. \[29\] J. Jang *et al.*, “DreamGen: Unlocking generalization in robot learning through video world models,” in *Conf. Robot Learn.*, vol. 305, 2025, pp. 5170–5194. \[30\] A. Srinivas, A. Jabri, P. Abbeel, S. Levine, and C. Finn, “Universal planning networks: Learning generalizable representations for visuomotor control,” in *Int. Conf. Mach. Learn.*, 2018, pp. 4732–4741. \[31\] M. Janner, Y. Du, J. B. Tenenbaum, and S. Levine, “Planning with diffusion for flexible behavior synthesis,” in *Int. Conf. Mach. Learn.*, 2022, pp. 9902–9915. \[32\] M. Reuss, M. Li, X. Jia, and R. Lioutikov, “Goal-conditioned imitation learning using score-based diffusion policies,” in *Robotics: Science* *and Systems*, 2023. \[33\] C. Pinneri *et al.*, “Sample-efficient cross-entropy method for real-time planning,” in *Proc. 2020 Conf. Robot Learn.*, vol. 155, 2021, pp. 1049–1065. \[34\] A. Argenson and G. Dulac-Arnold, “Model-based offline planning,” in *Int. Conf. Learn. Represent.*, 2021. \[35\] K. Paster, S. A. McIlraith, and J. Ba, “Planning from pixels using inverse dynamics models,” in *Int. Conf. Learn. Represent.*, 2021. \[36\] E. Trevisan and J. Alonso-Mora, “Biased-MPPI: Informing samplingbased model predictive control by fusing ancillary controllers,” *IEEE* *Robotics and Automation Letters*, vol. 9, no. 6, pp. 5871–5878, 2024. \[37\] Y. Wang *et al.*, “PRISM: PRior-guided imagination sampling in world models,” *arXiv:2606.07974v2*, 2026. \[38\] H. Nguyen, X. Xu, and X. Huang, “Latent geometry beyond search: Amortizing planning in world models,” *arXiv:2605.08732*, 2026. \[39\] S. Bansal, O. Naphade, C. Aggarwal, and Vrishin M, “LePlanner: An iterative amortized controller for world models,” *arXiv:2609.13845*, 2026. \[40\] Z. Li, P. Wu, X. Han, R. Cai, and Y. Du, “Structured 4D latent predictive model for robot planning,” *arXiv:2607.01166*, 2026. \[41\] W. Zhang *et al.*, “Hierarchical planning with latent world models,” in *Conf. Robot Learn.*, 2026. \[42\] S. Park, K. Frans, B. Eysenbach, and S. Levine, “OGBench: Benchmarking offline goal-conditioned RL,” in *Int. Conf. Learn. Represent.*, 2025.

Appendix

The supplementary control results use a separate RTX 4090 evaluation with aligned action histories in the Forward rollout (Appendix D). For task-specific models, macro success is 95.58% in *Direct* mode and 96.92% with Guarded A, compared with 95.61% and 96.58% in Table II. All comparisons within an evaluation use the same rollout implementation.

*A. Identification on Local and Goal Supports*

Fix the action history and suppress *𝑎*−in the notation. Let *𝜈*loc be the distribution of (*𝑧𝑠, 𝑧𝑠*+1) and *𝜈*goal the distribution of (*𝑧𝑠,* sg(*𝑧𝑔*)) induced by the training clips, and let *𝑝★* *𝐸*(· | *𝑧, 𝑦*) be the expert one-block action law at a supported pair. The two terms of (3) are the risks

*𝑅𝜈*(*𝜂*) = E(*𝑧,𝑦*)∼*𝜈*E*𝑎*∼*𝑝★* (8) −log *𝑝𝜂*(*𝑎*| *𝑧, 𝑦*) *,*   *𝐸*(·|*𝑧,𝑦*)

with *𝜈*∈{*𝜈*loc*, 𝜈*goal}, so that LI2A = *𝜆*inv*𝑅𝜈*loc + *𝜆*goal*𝑅𝜈*goal. **Proposition 1 (Local supervision does not fix goal** **behavior).** If *𝑝𝜂*(· | *𝑧, 𝑦*) = *𝑝𝜂*′ (· | *𝑧, 𝑦*) for *𝜈*loc-almost every (*𝑧, 𝑦*), then *𝑅𝜈*loc(*𝜂*) = *𝑅𝜈*loc(*𝜂*′). In particular, *𝑅𝜈*loc cannot distinguish two operators that differ only on goal conditions outside supp *𝜈*loc. *Proof.* The integrand of (8) at (*𝑧, 𝑦*) depends on the operator only through *𝑝𝜂*(· | *𝑧, 𝑦*). Equal integrands *𝜈*localmost everywhere give equal integrals. □ When a deployment goal condition lies outside the local support, the local inverse risk does not constrain its action law. The goal term supplies supervision on the goal support. **Proposition 2 (Paired likelihood recovers both supports).** Let *𝜆*inv*, 𝜆*goal *\>* 0 and assume the model class contains some *𝜂★*with *𝑝𝜂★*= *𝑝★* *𝐸*on supp *𝜈*loc∪supp *𝜈*goal. Then *𝜂*minimizes LI2A if and only if *𝑝𝜂*(· | *𝑧, 𝑦*) = *𝑝★* *𝐸*(· | *𝑧, 𝑦*) for *𝜈*loc- and *𝜈*goal-almost every (*𝑧, 𝑦*). Hence two supported endpoints with *𝑦*∼*𝑧𝑦*′receive the same predicted action law, and endpoints with different expert laws receive different predicted laws. *Proof.* At every supported pair,

E*𝑎*∼*𝑝★* *𝐸*\[−log *𝑝𝜂*(*𝑎*| *𝑧, 𝑦*)\]

(9)  *.*  *𝑝★* *𝑝★* *𝐸*∥*𝑝𝜂* = *𝐻* *𝐸*(· | *𝑧, 𝑦*) + *𝐷*KL  

Integrating over both supports, the entropy terms do not depend on *𝜂*, and the weighted KL terms are nonnegative. They vanish for *𝜂★*, so the minimizers are exactly the operators with zero KL almost everywhere on both supports. The last statement follows because action equivalence is defined by equality of expert laws. □ **Parameter sharing.** Proposition 2 holds for any well-specified model, shared or not. With finite data and capacity, a shared parameter set couples the local and goal objectives. Table IV compares shared and separate operators with matched parameter counts. **Action selection in Direct mode.** For the diagonal Gaussian in (4), minimizing *𝐷*KL(*𝑝★* *𝐸*∥*𝑝𝜂*) matches the mean and variance of each action coordinate. At this optimum, Direct mode executes the conditional mean. If the expert uses several distinct actions at the same input, their mean can fall between those actions.

**Encoder optimization.** With a fixed encoder, the best achievable risk is *𝐻*(*𝑎*| *𝑧, 𝑚*) = *𝐻*(*𝑎*| *𝑜, 𝑧, 𝑚*)+*𝐼*(*𝑎*; *𝑜*| *𝑧, 𝑚*). The second term is positive when two observations that need different actions under the same intent are mapped to the same latent. Back-propagating the likelihood into *𝐸𝜃*provides a training signal to separate such observations; a frozen encoder retains these ambiguities. **Paired versus sampled endpoints.** Drawing one endpoint per transition (local with probability 1 −*𝑝*, goal with probability *𝑝*) gives the same expected loss as a weighted sum of the two risks. We evaluate both calls on every transition and set their relative weight with *𝜆*inv and *𝜆*goal.

*B. Method Derivations*

**Waypoint intent.** The waypoint variant minimizes the sum of squared latent increments over the remaining steps of a horizon-*𝐻*segment,

*𝐻*−1 ∑︁

*𝐻*−1 ∑︁

s.t. ∥*𝛿𝑗*∥2 *𝑗*=*𝑘*

(10) *𝛿𝑗*= *𝑧𝑔*−*𝑧𝑡*+*𝑘.* *𝑗*=*𝑘*

min *𝛿𝑘,..., 𝛿𝐻*−1

The solution splits the remaining displacement evenly,

*𝑡*+*𝑘*= sg(*𝑧𝑔*) −*𝑧𝑡*+*𝑘* *𝑚*wp

*𝑞𝑡*+*𝑘*= *𝑧𝑡*+*𝑘*+ *𝑚*wp (11) *,* *𝑡*+*𝑘,* *𝐻*−*𝑘*

and the waypoint *𝑞𝑡*+*𝑘*replaces *𝑧𝑔*in the goal call. This rescales the goal request by the remaining horizon and assigns equal latent progress to each step. The raw displacement *𝑚*goal= sg(*𝑧𝑔*) −*𝑧𝑠*keeps both direction and distance and lets the operator choose how far to move from the current state. The two versions share all other components; Appendices E and F compare them. **Latent rollout geometry.** During a rollout in Direct mode, the realized step can be written as

Δ*𝑧𝑘*= *𝛼𝑘*(*𝑧𝑘, 𝑚𝑘, 𝑎*− (12) *𝑘*) *𝑚𝑘*+ *𝑟𝑘,*

where *𝛼𝑘*is the progress chosen by the operator and *𝑟𝑘* collects detours, contact changes, and other residuals. INTACT does not penalize *𝑟𝑘*. The alternative is a linearity loss that pulls intermediate latents onto the chord,

*𝐻*−1 ∑︁

2 (13) *𝐻𝑧𝑔* 2*.*

(1 −*𝑘* *𝑧𝑡*+*𝑘*− 

*𝐻*)*𝑧𝑡*+ *𝑘*

Llin =

*𝑘*=1

Appendix I tests this loss directly. **Interaction slot.** For an endpoint input *𝑞*= *𝑧*+ *𝛿*, the product slot equals *𝑧*⊙*𝑞*= *𝑧*⊙*𝑧*+ *𝑧*⊙*𝛿*, so part of it does not depend on the request. With a displacement input *𝑚*, the product *𝑧*⊙*𝑚*is a pure state–intent interaction. If this interaction matters, the product should help more for displacement inputs than for endpoint inputs. Table VII tests this with matched pairs, and variant G centers only the product of an endpoint input. **Goal-call inputs.** The goal call is not conditioned on the remaining horizon. Within a clip, the goal *𝑧𝑡*+*𝑇*lies *𝑇*−*𝑗*∈ {1*, . . . ,* 7} steps ahead of the current latent, but the operator sees only the current latent, the displacement, the interaction slot, and the previous action block.

TABLE V: **Architecture and training settings.** Where two values are given, the first is the task-specific E1 model and the second the shared-encoder E5 model.

Component Setting

Encoder ViT-Tiny/14, 224×224 RGB, from scratch Projector 2-layer MLP, hidden 2048, BatchNorm, *𝑑*= 192 Forward Predictor causal transformer, 6 layers, 16 heads, head dim 64, MLP 2048, dropout 0.1, *𝑁*= 3 Action block *𝐵*= 5 primitive actions Action operator 3-layer MLP, width 1024, LayerNorm, GELU Output diagonal Gaussian, log *𝜎*∈\[−5*,* 2\] Clip length 8 frames (*𝑇*= 7 transitions)

Optimizer AdamW, lr 5×10−4, weight decay 10−3

Gradient clipping 1.0 Batch size 256 (per task for the shared encoder) Loss weights forward 1.0, *𝜆*inv = 0*.*1, *𝜆*goal = 0*.*05 SIGReg 17 knots, 1024 projections; 0.02 / 0.03 Epochs 1 / 5 Training seeds {3072*,* 3073*,* 3074} / {0*,* 42*,* 3072} Attention math SDPA, deterministic algorithms Data split 90% train / 10% validation

*C. Implementation Details*

Table V lists the architecture and optimization settings. The task-specific and shared-encoder models differ only in the rows that show two values. The backbone (encoder, projector, Forward Predictor, and action embedding) has 18.03M trainable parameters per task, and the action operator adds 2.91M. The shared-encoder implementation also passes one constant-zero latent slot to the operator; it has no effect on the output.

*D. Evaluation Protocol*

**Episodes and statistics.** All tasks use the official LeWM environments, start–goal sampler, and success predicates. Each checkpoint is evaluated with seeds {0*,* 1*,* 42} and 100 episodes per seed. The 300 episodes are pooled per checkpoint; tables report the mean and sample standard deviation over three training seeds. Macro values are first averaged over tasks within each training seed, so a Macro deviation can be smaller than the taskwise deviations. **Action history.** At an expert-continuation start *𝑡*, the actor receives the five preceding primitive actions of the expert trajectory. Slots before the first frame use the raw zero action, normalized with the training statistics. After each environment step, the executed primitive action enters this window and the oldest one leaves. Within a rollout in Direct mode, every Forward call receives the action context A*𝑘*of (7): the newest *𝑁*blocks after appending the current proposal  ̄*𝑎𝑘*. **Planners.** Table VI lists the planner settings. CEM operates on normalized raw-action sequences of *𝐻*= 5 blocks with the Forward terminal cost of LeWM. Pure CEM initializes from a zero mean and does not call the action operator. Actor-on CEM replaces the zero mean with the Direct plan. Guarded A also starts from the Direct plan, but each round keeps the Direct reference and the best sequence observed so far as fixed candidates, refits the mean and standard deviation to the top 16 of 128 samples, and finally re-scores the refitted mean; it returns the lowest-cost sequence observed. All planners use

TABLE VI: **Planner settings.** *𝐾*: samples per iteration; *𝐼*: iterations; *𝜎*0: initial standard deviation in normalized action units.

Planner Top-*𝑘* Init. Operator *𝐾*×*𝐼* *𝜎*0

Direct – – – – ✓ Pure CEM 30 1.0 zero – 300×30 Pure CEM (Fig. 4) 5 1.0 zero – 30×10 Actor-on CEM 30 1.0 Direct ✓ 300×30 Guarded A 16 0.25 Direct ✓ 128×3

TABLE VII: **PushT intent-input grammar.** Direct SR (%). *𝑞𝑡*is the waypoint of (11); E is the final model (Table I).

ID Intent input Interaction Direct SR

A *𝑞𝑡* *𝑧𝑡*⊙*𝑞𝑡* 83*.*33±0*.*58 B – *𝑞𝑡* 84*.*56±1*.*50 G *𝑞𝑡* *𝑧𝑡*⊙(*𝑞𝑡*−*𝑧𝑡*) 84*.*11±1*.*02 C *𝑞𝑡*−*𝑧𝑡* *𝑧𝑡*⊙(*𝑞𝑡*−*𝑧𝑡*) 86*.*89±2*.*14 D – *𝑞𝑡*−*𝑧𝑡* 86*.*33±1*.*76 F – *𝑧𝑔*−*𝑧𝑡* 86*.*22±0*.*19 E *𝑧𝑔*−*𝑧𝑡* *𝑧𝑡*⊙(*𝑧𝑔*−*𝑧𝑡*) **87***.***67**±1*.***53**

batch size 1 and execute *𝑅*exec = 5 blocks before replanning unless stated otherwise. **Hardware.** We use NVIDIA RTX 4090 GPUs for the supplementary simulation evaluations. Table I gives the published baselines, and Table II reports latency from a separate timing run.

*E. Design Selection*

We compare input designs on PushT using one fulldata epoch, three training seeds (3072–3074), and the math backend for scaled dot-product attention. We evaluate in Direct mode unless stated otherwise. **Intent input.** Table VII varies the intent coordinate and the interaction slot. Moving from the waypoint endpoint to its displacement (A→C) adds 3.56 points, and replacing the waypoint displacement with the raw goal displacement (C→E) adds another 0.78. The product slot helps with displacement inputs (C−D = +0*.*56, E−F = +1*.*45) but not with the raw endpoint (A−B = −1*.*23). Centering only the product of an endpoint input (G) recovers part of the gap to C. Most of the gain therefore comes from giving the operator a displacement; the product and the raw goal add smaller improvements relative to the observed variation across three training seeds. **Re-encoding interval.** Replanning after 1, 2, or 5 executed blocks gives 89.00/89.33/87.67% for E and 88.56/87.44/86.22% for F. Executing all five blocks costs 1.3–2.3 points while replanning five times less often. **Gradient routing and latent straightening.** In the waypoint model A, detaching the encoder from the goal branch gives 81.89% and adding a chord penalty of weight 0.01 gives 82.44%, compared with 83.33% for the jointly trained model. The penalty lowers chord error but not the control error. A strong flexible linearity weight of 0.3 reduces Direct SR to 17.67% (Appendix I). **Optimization.** For the waypoint model, SIGReg weights 0.02/0.03/0.04/0.09 give 83.11/81.89/83.00/79.00%. The lower weights give similar success rates in this sweep. A single-seed Huber-regression actor reaches 62.33%, well below the probabilistic actor at the same setting. Forward-loss

weights 1.0/0.3/0.1 give 81.89/79.78/72.56%; removing the Forward loss and bypassing the predictor gives 28.44%, so action learning does not replace world prediction. A higher learning rate of 7*.*5×10−4gives 84*.*56±2*.*67%. Training for a second epoch raises SR from 79*.*44±1*.*57% (epoch 1 of the same two-epoch schedule) to 85*.*56±0*.*96%. The two-epoch model also has a higher effective rank (about 59, against 44 for the selected one-epoch model). **Verifier.** Table VIII compares the search rules built around the Direct plan. Every rule that starts from the plan improves PushT, where Direct is weakest. Without a guard, search can also hurt: at *𝜎*0 = 1*.*0 Reacher drops from 97.11% to 87.56%, and the trust penalties and actor particles lose 1.8–3.2 points on Reacher. The four guarded rules keep Reacher above 98% and lie within 0.2 points of each other in Macro. Guarded A uses 384 candidates and no extra terms, so it is the verifier reported in the main text. The actor-particle rule with three rounds gives the best worst-task score (93.67%) and is an alternative when PushT matters most. With the actor switched off, the same 384-candidate budget reaches only 69.22%.

*F. Extended Results*

**Task-specific planners.** Table IX reports per-task success for the four planners in the RTX 4090 evaluation. Starting CEM from the Direct plan raises PushT from 87.67% to 92.67% but lowers Cube to 97.11% and Reacher to 90.33%. With 9,000 unit-variance candidates, the search can move far away from a plan that was already good. Guarded A always keeps the Direct plan as a candidate and samples with *𝜎*0 = 0*.*25. It keeps most of the PushT gain (91.78%) and does not lose on Reacher (98.11%). **Corrected protocol.** Table X repeats the evaluation under CLEAR-LeWM Moderate (Appendix L). The three planners keep the same order as under the official protocol, and Direct and Guarded A stay within one point of their official Macro. Cube drops for Pure CEM, from 67.44% to 48.89%, because CLEAR removes start–goal pairs that are already solved. **Waypoint attribution chain.** Table XI adds the components of the waypoint model one at a time. A local inverse loss alone barely supports Direct control (36.56%) but already improves the actor-free planner from 41.22% to 57.22%. Adding the goal call lifts Direct to 79.00%. Lowering SIGReg to 0.03 improves both interfaces and both probes while reducing effective rank, so a higher rank is not required for a better action representation. **Shared encoder.** Table XII compares six shared-encoder objectives under the same evaluation conditions. After one epoch, waypoint INTACT is the strongest Direct model (43.17%), but by E5 goal INTACT leads by 12.8 points (91.22% against 78.39%). Table XIII shows the crossover at E2: the waypoint model stalls near 78% while goal INTACT keeps improving, mainly on Reacher. The E1 ranking is therefore not the final ranking. With the action operator switched off, every objective with an action loss beats forwardonly LeWM in Macro, and goal INTACT is best (70.58%). Guarded A raises the two waypoint models by 6.3–6.8 points, local intent only by 3.7, and goal intent only by 2.9, but

lowers goal INTACT by 0.6. Under CLEAR Moderate, goal INTACT keeps the best Macro (91.56%), 31.1 points above LeWM. **Representation.** Table XIV reports the offline snapshots. Rank grows from about 25 to about 90 between E1 and E5 for all objectives. At E5, LeWM has the highest rank but the lowest action probe, and goal INTACT has the highest probe with a lower rank. Effective rank alone does not explain the performance ordering in this comparison. **Gauge controls.** These tests ask whether a trained action operator still works on the encoder of another run once the two latent spaces are aligned by a linear map fitted on calibration episodes. All are evaluated with CLEAR Moderate Direct. Matching waypoint INTACT’s encoder to a waypoint-intent-only operator gives 77.92%; the same map fitted on shuffled pairs gives 9.38%. With 4/16/64 calibration episodes the matched transfer reaches 31.50/66.00/76.92%, with transfer performance approaching 77% at 64 episodes. Operators moved between seeds of the same objective reach 87.92% (waypoint INTACT) and 79.54% (waypoint intent only). Encoders trained with only a local inverse loss or only LeWM, aligned into a waypoint INTACT operator, reach 84.75% and 75.67%. In the reverse direction, a waypoint INTACT encoder paired with the action head of the LeWM run reaches 5.50%, and with a local-inverse head 65.25%: alignment can reuse a trained goal operator but cannot create one. **Paired Cube example.** We repeat the paired Cube comparison of Fig. 1 using the E5 models from training seed 3072. INTACT Direct solves 300/300 episodes (100 on each evaluation seed), and LeWM CEM 300×30 solves 198/300 (66 on each seed). Because INTACT solves every episode, all 102 discordant pairs favor INTACT and none favor LeWM. **Actor-disabled control and probe by seed.** Table XV reports per-seed PushT success when we repeat the actordisabled comparison of Fig. 4. INTACT has the highest Pure CEM 30×10 success on two of three seeds and the lowest spread.

*G. Actor Sharing in the Waypoint Model*

Table IV uses the final goal-displacement model. An earlier cohort ran the same question on the waypoint model with six designs (Table XVI). Parameter counts match within 0.12% except for the double-capacity control. Designs in which both losses reach the same parameters (fully shared, condition token, shared trunk) are within one point of each other. The matched independent operator loses 3.44 points (*𝑝*= 0*.*002), and removing the local call loses 8.67. Doubling the independent operator’s capacity recovers part of the gap. Across the six designs, the shuffle response in Table XVII follows SR with Spearman *𝜌*= 0*.*94: better controllers react more to the goal. The waypoint-intent-only model has the lowest Forward consistency error but the lowest SR, so agreeing with the Forward model does not by itself make an action correct.

TABLE VIII: **Planner matrix on the task-specific E1 checkpoints.** Official SR (%), three training seeds; Worst is the lowest task. “Plan” starts the raw-action CEM from the Direct plan; trust variants add a penalty with weight one. Guarded rules keep the Direct plan and the best observed sequence as candidates in every round.

Planner Setting PushT Cube Reacher TwoRoom Macro Worst

Direct – 87.67 97.11 97.56 95.58 87.67 **100.00** Actor particles *𝐾*128, *𝐼*1 92.22 95.33 96.42 92.22 **100.00** **98.11** Actor particles *𝐾*128, *𝐼*3 93.89 97.33 96.22 **93.67** **100.00** **93.67**

Plan + raw CEM 90.56 97.44 97.67 96.42 90.56 *𝜎*0 = 0*.*05 **100.00** Plan + raw CEM 91.33 97.00 97.89 96.56 91.33 *𝜎*0 = 0*.*10 **100.00** Plan + raw CEM 92.11 99.78 97.33 97.89 96.78 92.11 *𝜎*0 = 0*.*25 Plan + raw CEM 93.22 99.78 94.44 97.89 96.33 93.22 *𝜎*0 = 0*.*50 Plan + raw CEM 88.78 99.56 87.56 98.00 93.47 87.56 *𝜎*0 = 1*.*00 Plan + L2 trust 93.44 99.78 94.67 97.89 96.44 93.44 *𝜎*0 = 0*.*50 Plan + actor-NLL trust 93.11 94.78 97.89 96.44 93.11 *𝜎*0 = 0*.*50 **100.00**

Guarded A *𝐾*128, *𝐼*3, *𝜎*0 = 0*.*25 91.78 99.78 98.11 98.00 96.92 91.78 Guarded B *𝐾*256, *𝐼*3, *𝜎*0 = 0*.*25 92.33 99.89 98.22 98.00 92.33 **97.11** Guarded C *𝐾*128, *𝐼*5, smoothed 91.56 99.78 97.78 96.94 91.56 **98.67** Guarded D *𝐾*128, *𝐼*3, actor cov. + L2 92.00 99.78 98.22 97.03 92.00 **98.11**

Pure raw CEM *𝐾*128, *𝐼*3 58.00 65.22 73.89 79.78 69.22 58.00 Pure raw CEM *𝐾*300, *𝐼*30 87.89 67.44 83.33 83.22 80.47 67.44

TABLE IX: **Task-specific E1 models under all four planners.** RTX 4090 re-evaluation under the official task protocol. Entries give success rate (%), mean ± sample SD over three training seeds.

Planner Candidates PushT Cube Reacher TwoRoom Macro

Pure CEM 300×30 9,000 87*.*89±3*.*40 67*.*44±1*.*17 83*.*33±1*.*76 83*.*22±0*.*51 80*.*47±1*.*13 Actor-on CEM 300×30 9,000 **92***.***67**±2*.***60** 97*.*11±1*.*02 90*.*33±2*.*08 **98***.***22**±1*.***26** 94*.*58±0*.*60 Direct 87*.*67±1*.*53 **100***.***00**±0*.***00** 97*.*11±0*.*51 97*.*56±1*.*26 95*.*58±0*.*60 Guarded A 91*.*78±0*.*51 99*.*78±0*.*19 **98***.***11**±0*.***19** 98*.*00±0*.*88 **96***.***92**±0*.***30**

TABLE X: **Official protocol and CLEAR-LeWM v0.9 Moderate on the task-specific E1 checkpoints.** Same checkpoints and seeds for both protocols; scores from different protocols are not averaged together.

Protocol Planner PushT Cube Reacher TwoRoom Macro

Official Pure CEM 300×30 87*.*89±3*.*40 67*.*44±1*.*17 83*.*33±1*.*76 83*.*22±0*.*51 80*.*47±1*.*13 Official Direct 87*.*67±1*.*53 100*.*00±0*.*00 97*.*11±0*.*51 97*.*56±1*.*26 95*.*58±0*.*60 Official Guarded A 91*.*78±0*.*51 99*.*78±0*.*19 98*.*11±0*.*19 98*.*00±0*.*88 96*.*92±0*.*30

CLEAR Moderate Pure CEM 300×30 89*.*67±2*.*33 48*.*89±2*.*04 82*.*22±1*.*39 72*.*22±2*.*01 73*.*25±0*.*60 CLEAR Moderate Direct 88*.*33±1*.*76 100*.*00±0*.*00 98*.*11±0*.*38 95*.*44±2*.*52 95*.*47±0*.*98 CLEAR Moderate Guarded A 94*.*33±0*.*58 99*.*89±0*.*19 98*.*78±0*.*84 95*.*67±2*.*03 97*.*17±0*.*50

TABLE XI: **PushT waypoint attribution chain.** Pure CEM disables the action operator. Probes are frozen and trained on disjoint episodes. The last row also changes SIGReg from 0.09 to 0.03.

State Action CEM Training Direct Rank *𝑅*2 *𝑅*2 30×10

LeWM – .616 .673 63.7 41*.*22±10*.*24 + local inverse .652 .791 67.0 36*.*56±1*.*07 57*.*22±2*.*27 + waypoint intent .658 .786 67.0 79*.*00±0*.*88 59*.*44±2*.*59 SIGReg 0.03 43.7 **81***.***89**±1*.***95** **69***.***22**±1*.***71** **.680** **.804**

*H. Diagnostics*

**Definitions.** For each task, the action diagnostics compare the goal-call mean b*𝑢𝑖*with the expert block *𝑢𝑖*on 640 transitions per task in native action coordinates. *𝑅*2 actis the pointwise coefficient of determination. Linear CKA is *𝑈*∥*𝐹*∥*𝑈*⊤*𝑈*∥*𝐹*) for column-centeredb *𝑈*and *𝑈*. *𝑈*⊤*𝑈*∥2 *𝑈*⊤b ∥b *𝐹*/(∥b *𝑂*15 standardizes each coordinate, excludes the query point, and averages |N15(b*𝑢𝑖*) ∩N15(*𝑢𝑖*)|/15. SRS follows (6). All metrics are computed per task and averaged over the four tasks. To measure how much the operator uses its goal input, let

(*𝜇𝑡, 𝜎𝑡*) be the Gaussian for the deployed goal and (e*𝜇𝑡,*e*𝜎𝑡*) the Gaussian for a different goal at the same state. We use the RMS standardized mean shift

1/2i (14) *.*

(*𝜇𝑡, 𝑗*−e*𝜇𝑡, 𝑗*)2 h *𝐺*sep = E*𝑡* 1 Í *𝑗* *𝑑𝑎*

2(*𝜎*2 *𝑡, 𝑗*+e*𝜎*2 *𝑡, 𝑗*)+*𝜖*

1

It measures the size of the response relative to the operator’s own uncertainty, not whether the response is correct. **Correlation analysis.** We repeat the correlation analysis of Fig. 5 using success rates from the supplementary evaluation. Table XVIII reports results across 15 checkpoints (three runs, E1–E5). The first-difference column correlates the change of a metric between consecutive epochs of one run with the change in success (*𝑛*= 12). The last column first subtracts the mean of each epoch from both quantities. This lowers the correlations to 0.39–0.67, so most of the association comes from how the models change during training. Table XIX shows the per-epoch means. *𝑅*2 actand CKA saturate at E3 together with Cube and Reacher success, whereas *𝑂*15 and SRS continue to rise through E5. **Earlier objective study.** Before the final factorial, we

TABLE XII: **Shared-encoder objectives at E1 and E5.** Six training objectives with the same encoder and seeds {0*,* 42*,* 3072}. “Waypoint” variants use the waypoint goal call of (11); “goal” variants use the raw displacement. LeWM has no action operator and is evaluated with Pure CEM throughout.

Objective Planner PushT Cube Reacher TwoRoom Macro

*E1* LeWM CEM 300×30 17*.*00±7*.*02 51*.*78±3*.*10 **22***.***56**±4*.***02** 33*.*44±1*.*35 31*.*19±2*.*10 Local intent only Direct 28*.*89±4*.*34 51*.*44±5*.*18 12*.*89±3*.*01 59*.*56±13*.*07 38*.*19±3*.*83 Waypoint intent only Direct 19*.*22±0*.*69 68*.*44±7*.*52 11*.*22±4*.*19 44*.*89±31*.*24 35*.*94±7*.*89 Goal intent only Direct 27*.*33±2*.*60 **74***.***00**±2*.***00** 11*.*67±1*.*45 47*.*33±16*.*01 40*.*08±5*.*03 Waypoint INTACT Direct **31***.***89**±8*.***22** 69*.*56±10*.*60 10*.*89±6*.*38 **60***.***33**±9*.***64** **43***.***17**±7*.***43** Goal INTACT Direct 27*.*33±6*.*39 63*.*11±8*.*76 11*.*22±3*.*20 48*.*78±21*.*64 37*.*61±5*.*95

*E5, actor-disabled Pure CEM* 300×30 LeWM Pure CEM 74*.*00±2*.*89 67*.*11±1*.*92 83*.*78±1*.*90 39*.*89±9*.*34 66*.*19±2*.*76 Local intent only Pure CEM 74*.*78±0*.*51 66*.*56±2*.*22 82*.*78±0*.*96 50*.*89±0*.*69 68*.*75±0*.*22 Waypoint intent only Pure CEM 77*.*56±4*.*82 68*.*11±0*.*19 84*.*00±4*.*91 38*.*89±8*.*34 67*.*14±3*.*58 Goal intent only Pure CEM **80***.***11**±3*.***15** 68*.*33±2*.*03 **85***.***11**±1*.***92** 40*.*78±9*.*79 68*.*58±2*.*14 Waypoint INTACT Pure CEM 78*.*67±4*.*16 **71***.***00**±2*.***65** 81*.*67±0*.*33 45*.*00±4*.*37 69*.*08±1*.*01 Goal INTACT Pure CEM 77*.*67±1*.*76 70*.*22±3*.*42 81*.*67±1*.*33 **52***.***78**±3*.***66** **70***.***58**±0*.***51**

*E5, Direct* Local intent only Direct 36*.*67±0*.*33 67*.*56±3*.*98 91*.*22±0*.*38 78*.*56±6*.*75 68*.*50±1*.*09 Waypoint intent only Direct 76*.*00±0*.*58 99*.*44±0*.*51 66*.*44±3*.*50 72*.*89±9*.*32 78*.*69±2*.*92 Goal intent only Direct 82*.*00±0*.*88 **100***.***00**±0*.***00** 86*.*00±0*.*88 69*.*33±6*.*56 84*.*33±2*.*05 Waypoint INTACT Direct 80*.*67±2*.*40 98*.*78±0*.*51 56*.*33±6*.*23 77*.*78±2*.*22 78*.*39±1*.*51 Goal INTACT Direct **85***.***78**±0*.***84** **100***.***00**±0*.***00** **97***.***22**±1*.***64** **81***.***89**±3*.***53** **91***.***22**±0*.***48**

*E5, Guarded A* 128×3 Local intent only Guarded A 49*.*11±2*.*01 69*.*44±4*.*48 92*.*56±0*.*77 77*.*56±6*.*05 72*.*17±0*.*65 Waypoint intent only Guarded A 77*.*89±3*.*67 **99***.***89**±0*.***19** 87*.*44±2*.*01 74*.*78±10*.*18 85*.*00±3*.*91 Goal intent only Guarded A 83*.*78±2*.*01 99*.*33±0*.*58 95*.*22±1*.*35 70*.*44±5*.*48 87*.*19±1*.*61 Waypoint INTACT Guarded A 84*.*44±3*.*34 99*.*22±0*.*69 82*.*89±1*.*35 74*.*22±6*.*88 85*.*19±1*.*58 Goal INTACT Guarded A **86***.***11**±3*.***53** 99*.*22±0*.*19 **97***.***33**±0*.***58** **79***.***78**±4*.***34** **90***.***61**±0*.***83**

*E5, CLEAR-LeWM v0.9 Moderate, native interface* LeWM Pure CEM 77*.*67±1*.*76 51*.*11±0*.*69 80*.*22±0*.*51 32*.*89±15*.*03 60*.*47±3*.*90 Local intent only Direct 33*.*56±0*.*84 40*.*78±3*.*02 62*.*78±2*.*52 70*.*33±1*.*86 51*.*86±1*.*63 Waypoint intent only Direct 76*.*11±1*.*07 99*.*56±0*.*19 64*.*33±5*.*69 68*.*11±9*.*98 77*.*03±2*.*96 Goal intent only Direct 84*.*11±4*.*22 **100***.***00**±0*.***00** 84*.*00±4*.*10 60*.*11±5*.*68 82*.*06±1*.*26 Waypoint INTACT Direct 81*.*78±1*.*07 98*.*67±0*.*58 57*.*89±5*.*64 73*.*33±4*.*36 77*.*92±0*.*46 Goal INTACT Direct **88***.***78**±1*.***71** 99*.*89±0*.*19 **97***.***89**±1*.***07** **79***.***67**±4*.***81** **91***.***56**±0*.***67**

TABLE XIII: **Shared-encoder INTACT Direct from E1 to E5.** The same three training runs per objective, evaluated after each epoch.

Objective Epoch PushT Cube Reacher TwoRoom Macro

Goal INTACT E1 27*.*33±6*.*39 63*.*11±8*.*76 11*.*22±3*.*20 48*.*78±21*.*64 37*.*61±5*.*95 Goal INTACT E2 71*.*22±6*.*67 98*.*00±1*.*33 60*.*44±25*.*60 81*.*11±1*.*90 77*.*69±7*.*54 Goal INTACT E3 82*.*67±0*.*88 99*.*56±0*.*77 94*.*11±2*.*67 81*.*78±2*.*87 89*.*53±0*.*41 Goal INTACT E4 83*.*56±2*.*50 **100***.***00**±0*.***00** 96*.*44±0*.*96 79*.*67±3*.*38 89*.*92±0*.*36 Goal INTACT E5 **85***.***78**±0*.***84** **100***.***00**±0*.***00** **97***.***22**±1*.***64** **81***.***89**±3*.***53** **91***.***22**±0*.***48**

Waypoint INTACT E1 31*.*89±8*.*22 69*.*56±10*.*60 10*.*89±6*.*38 60*.*33±9*.*64 43*.*17±7*.*43 Waypoint INTACT E2 64*.*00±7*.*62 92*.*67±5*.*21 39*.*89±15*.*58 75*.*78±2*.*14 68*.*08±6*.*41 Waypoint INTACT E3 75*.*67±4*.*51 98*.*67±1*.*00 59*.*33±11*.*79 77*.*67±5*.*61 77*.*83±2*.*62 Waypoint INTACT E4 79*.*11±1*.*71 99*.*00±0*.*67 62*.*44±6*.*77 74*.*67±3*.*00 78*.*81±2*.*17 Waypoint INTACT E5 80*.*67±2*.*40 98*.*78±0*.*51 56*.*33±6*.*23 77*.*78±2*.*22 78*.*39±1*.*51

TABLE XIV: **Shared-encoder representation snapshots.** Fixed samples;  ̄*𝜎*is the mean per-dimension latent standard deviation, Cos. the mean pairwise cosine, and Act. *𝑅*2a frozen action probe trained on disjoint episodes. These are offline measurements and do not depend on the planner.

E1 E5

Objective Rank Cos. Act. *𝑅*2 Rank Cos. Act. *𝑅*2 ̄*𝜎* ̄*𝜎*

LeWM 25.53 .830 .554 .309 .964 .039 .366 **94.06** Local intent only 24.03 .902 .590 .372 85.24 .956 .087 .401 Waypoint intent only 24.83 .846 .582 .328 93.87 .959 .049 .393 Goal intent only 24.45 .839 .604 .349 93.47 .965 .047 .390 Waypoint INTACT .877 .587 87.17 .960 .080 .406 **25.73** **.383** Goal INTACT 25.34 .888 .616 .382 89.26 .958 .081 **.409**

trained 14 single-seed objectives on all four tasks (56 method– task units, E5) and evaluated them with CLEAR-LeWM v0.9 Direct in Moderate and Strict mode. Table XX correlates the

geometry and actor metrics of these units with success after subtracting the mean of each task. Effective rank and *𝐺*sep rise with success and the deployment NLL falls with it, under

TABLE XV: **PushT Pure CEM** 30×10 **success by training seed.** Sharedencoder E5 models of Fig. 4; each entry pools 300 episodes. The last column repeats the frozen action-probe *𝑅*2.

Objective s0 s42 s3072 Mean Probe *𝑅*2

LeWM 60.67 55.00 54.33 56*.*67±3*.*48 0*.*707±0*.*016 Local only 59.67 62.00 60.33 60*.*67±1*.*20 0*.*773±0*.*033 Goal only 61.33 60.00 62*.*11±2*.*59 0*.*757±0*.*001 **65.00** INTACT 63.67 **63***.***89**±0*.***38** 0*.***788**±0*.***012** **63.67** **64.33**

TABLE XVI: **Actor sharing in the PushT waypoint model.** Direct SR (%). *𝑝*: exact McNemar test on 900 paired episodes against the fully shared operator.

Design Params (M) Direct SR *𝑝* Δ

Waypoint intent only 3.110 1*.*6×10−11 74*.*44±1*.*17 −8*.*67

Independent, matched 3.114 0.002 79*.*67±1*.*00 −3*.*44 Independent, 2× capacity 6.220 0.20 81*.*67±2*.*03 −1*.*44 Shared trunk, two heads 3.110 0.36 82*.*11±0*.*77 −1*.*00 Condition token 3.111 0.64 **83***.***67**±1*.***20** +0*.*56 Fully shared 3.110 – 83*.*11±1*.*07

TABLE XVII: **Mechanism measurements for Table XVI.** Offline, on fixed PushT batches. Shared: fraction of operator parameters reached by both losses. Cos.: cosine between the local and goal gradients. Shuffle: action change when goals are permuted. Cons.: Forward consistency error of the goal-call action.

Design Shared Cos. Shuffle Cons.

Condition token 1.000 0.506 1.256 0.1320 Fully shared 1.000 0.1275 **0.575** **1.263** Shared trunk, two heads 0.987 0.138 1.200 0.1309 Independent, 2× 1.030 0.1382 Independent, matched 1.029 0.1370 Waypoint intent only 1.000 0.321 0.889 **0.1133**

TABLE XVIII: **Diagnostic metrics versus Direct Macro success.** 15 sharedencoder INTACT checkpoints. *𝑟*: Pearson; *𝜌*: Spearman; Δ: first differences; *𝑟*ep: epoch-adjusted partial correlation.

Metric *𝑟* *𝜌* *𝑟*ep Δ

0.984 0.870 0.972 0.471 *𝑅*2 act Linear CKA 0.989 0.781 0.984 0.665 0.974 0.971 0.951 0.503 *𝑂*15 SRS 0.947 0.974 0.954 0.390

TABLE XIX: **Diagnostic trajectory of the shared-encoder model.** Mean over three training runs at each epoch.

E1 E2 E3 E4 E5

Direct Macro (%) 37.61 77.69 89.53 89.92 91.22 0.325 0.399 0.418 0.417 0.418 *𝑅*2 Linear CKA 0.436 0.507 0.529 0.526 0.529 0.130 0.180 0.205 0.211 0.216 *𝑂*15 SRS 31.7 45.4 51.6 55.4 58.3

act

both modes. Over the ten intent-coordinate configurations of this study, the four-task SRS follows Moderate and Strict Direct SR with Pearson *𝑟*= 0*.*985 and 0*.*981 (Spearman *𝜌*= 0*.*76 and 0*.*81). **Pooled checkpoints.** Pooling the 30 checkpoints of goal and waypoint INTACT (three runs each, E1–E5) with 15 checkpoints from the earlier study, predicted–expert CKA and kNN overlap correlate with Direct SR at *𝑟*= 0*.*896 and 0*.*953, pointwise action *𝑅*2at 0*.*813, and expert-action NLL at −0*.*785. Leaving out one epoch at a time keeps CKA within \[0*.*887*,* 0*.*912\] and kNN within \[0*.*945*,* 0*.*961\]. Each point is

TABLE XX: **Task-centered correlation with E5 Direct success in the** **earlier objective study.** 56 method–task units, CLEAR-LeWM v0.9.

Metric Moderate Strict

Effective rank 0.938 0.902 0.841 0.850 *𝐺*sep Deployment NLL −0*.*659 −0*.*643

TABLE XXI: **PushT latent-linearity stress test.** Official SR (%), three training seeds. Pure CEM disables the action operator.

Linearity term Weight Direct Pure CEM 30×10

None (control) 34*.*67±1*.*45 **42***.***33**±6*.***17** Flexible 0.01 35*.*89±0*.*19 40*.*78±2*.*52 Strict 0.01 **36***.***22**±1*.***02** 40*.*56±3*.*95 Strict 0.03 35*.*56±1*.*64 42*.*22±1*.*68 Flexible 0.30 – 17*.*67±0*.*67

one checkpoint, not one transition.

*I. Latent Linearity Stress Test*

This separately trained PushT cohort uses four-frame clips, one epoch, learning rate 10−4, batch size 256, local inverse weight 0.1, and SIGReg 0.09; only the linearity term changes. The control has the local inverse loss and no linearity term. The flexible penalty lets the latent move off the chord by a learned amount; the strict penalty targets the chord directly. Small penalties change neither Direct nor actor-free planning by more than 1.8 points. A large flexible weight halves Direct success, lowers effective rank to 41.96, and drops the frozen action probe to *𝑅*2= 0*.*111. These results support using goal displacement as an operator input without imposing it as a latent-path target. The local-inverse experiment in Table XI uses eight-frame clips and a different seed set, so its absolute success rates are not directly comparable.

*J. Earlier Latent-Flow Experiment*

We evaluated a variant that replaces LeWM’s deterministic predictor with five-step flow matching on PushT. With the original LeWM evaluator (CEM, 50 episodes), the deterministic model reaches 20/92/94/98% at E1/E5/E10/E15. The flow model with SIGReg 0.03 reaches 8/78/90/88%, and the one with matched SIGReg 0.09 reaches 2/44/74/80%. At matched optimizer steps the flow model also takes 18.4% longer per step (0.568 s against 0.479 s). The SIGReg 0.03 comparison changes both the predictor and regularization weight. Neither flow configuration improves success over the deterministic model at the reported epochs.

*K. Episode-Disjoint Evaluation*

The PushT data are split by episode into 14,948/1,868/1,869 train/validation/test episodes with no overlap. We retrain a local-inverse model and a waypoint INTACT model on the training split only and evaluate Direct on 100 start–goal pairs drawn from test episodes, for each of three training seeds and three evaluation seeds. The INTACT model solves 82.89% of the held-out pairs against 42.11% for the local-inverse model (Table XXII). Of the 900 paired episodes, 381 are solved only by INTACT and 14 only by the local-inverse model (exact McNemar

TABLE XXII: **PushT Direct successes on held-out episodes.** 100 test-only start–goal pairs per cell.

Local inverse Waypoint INTACT

Train seed e0 e1 e42 e0 e1 e42

Pooled 42.11 **82.89**

TABLE XXIII: **Automatic success under the official and CLEAR protocols.** Initially solved: share of valid pairs that start inside the official threshold. Random controllers average three runs (official) or evaluation seeds 0/1/42 (CLEAR).

Initially Official Moderate Strict Task solved random random random

PushT 0.22 4.00 4.00 5.00 Cube 38.38 49.00 15.67 6.00 Reacher 0.57 13.00 7.33 8.00 TwoRoom 8.82 26.00 6.67 1.67

*𝑝*= 5×10−94; episodes from the same checkpoint are not independent; the pooled test is descriptive). Every training seed improves, from 41.67/41.67/43.00% to 83.00/83.67/82.00%. The 82.89% on unseen episodes is close to the 81.89% achieved with the same training recipe on the standard split (Table XI).

*L. Corrected Evaluation Protocol*

All main results use the official LeWM protocol for comparability with prior work. CLEAR-LeWM is a separate, versioned benchmark that fixes several issues of that protocol. We use CLEAR-LeWM v0.9: the public release v0.8.0 (commit e8292bb) with the causal action history of Appendix D, the aligned rollout, and a full provenance record for every result, evaluated only on RTX 4090. Its manifests and success predicates are those of v0.8. CLEAR and official scores are reported separately. **Sampling and evaluator changes.** The official sampler draws rows uniformly and keeps pairs that are already solved at the start. This favors long episodes and adds automatic successes: 38.38% of valid Cube pairs and 8.82% of TwoRoom pairs start inside the success threshold, and a random controller reaches 49% and 26% on them. CLEAR Moderate removes initially solved pairs, samples episodes uniformly, restores the last valid row, and fixes the evaluator defects listed in Table XXIV. Random success on Cube and TwoRoom drops to 15.67% and 6.67% (Table XXIII). Strict keeps the same data handling but requires precise task completion. **Success criteria.** Table XXIV gives the criterion for each task. On Cube, a policy can meet the Moderate position threshold while leaving the block in the wrong orientation. Strict also checks orientation up to cube symmetry and requires the pose to hold for three steps. Reacher changes the quantity being scored: Moderate measures joint-angle error, whereas Strict measures fingertip position.

TABLE XXIV: **CLEAR-LeWM v0.9 task definitions.** Hold: consecutive successful environment steps required.

Task Moderate Strict

T only, *\<* 10 px and *\<* 10◦; PushT Pusher and T position *\<* 20 px, T angle *\<* 20◦; first hit. hold 3. Initially unsolved; cube center Center ≤3 cm and orientation Cube ≤15◦up to cube symmetry; ≤4 cm; first hit. hold 3. Reacher Only the shoulder angle wraps; joint error *\<* 0*.*05 rad; dmcontrol’s own termination disabled; first hit.

Fingertip within 1 cm; hold 2.

TwoRoom Clean cross-room pair, sweptdisk collision, endpoint *\<* 16 px.

Legal doorway crossing, goalside arrival, endpoint *\<* 8 px.

**Comparison on CLEAR.** Under Moderate, Direct mode exceeds the released LeWM by 3.0, 49.7, 18.4, and 11.8 percentage points on PushT, Cube, Reacher, and TwoRoom, respectively (Table XXV). On Cube, where all sampled starts are initially unsolved, Direct reaches 100% while the random policy reaches 15.67%. The task-specific INTACT models in this table were evaluated only under Moderate. On Reacher, the released LeWM scores 79.67% under Moderate and 87.00% under Strict. The fingertip can be near the goal even when the joint angles differ. Both CLEAR settings disable the simulator’s early termination so that CLEAR scores the trajectory using its own criterion.

TABLE XXV: **CLEAR-LeWM v0.9 Moderate/Strict results.** Each cell: Moderate/Strict SR (%). INTACT uses the task-specific Direct models (Strict not run); LeWM and random average evaluation seeds 0/1/42; community rows are self-reported single-seed submissions on the same manifests, without Reacher.

Model PushT Cube Reacher TwoRoom

INTACT Direct **88.33**/– **100.00**/– **98.11**/– **95.44**/– Official LeWM 85.33/70.00 50.33/22.00 79.67/87.00 83.67/51.67 Random 4.00/5.00 15.67/6.00 7.33/8.00 6.67/1.67 DINOv2 No-Proprio 8/7 43/17 –/– 55/26 GCBC Joint 9/9 16/3 –/– 15/9

**Paired outcomes of local verification.** We compare Direct and Guarded A on the same CLEAR Moderate start–goal pairs using the same task-specific checkpoint. Each task contributes 900 paired outcomes: three training seeds, three evaluation seeds, and 100 starts per evaluation seed. This pairing distinguishes successes gained through verification from successes lost, which the aggregate rates in Table X combine. On PushT, 62 pairs succeed only with Guarded A and eight only in Direct mode. The net gain is 54 out of 900, or 6.0 percentage points, with a gain for each of the three training seeds. Of the 105 PushT trials that fail in Direct mode, verification recovers 62; it loses eight of the 795 that already succeed. On Cube, Direct solves all 900 and verification loses one. Reacher gains 12 successes and loses six; TwoRoom gains five and loses three. Thus PushT accounts for 54 of the 61 net additional successes across the four tasks.
