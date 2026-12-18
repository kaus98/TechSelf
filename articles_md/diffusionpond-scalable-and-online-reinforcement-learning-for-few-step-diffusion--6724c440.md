---
title: "DiffusionPOND: Scalable and Online Reinforcement Learning for Few-step Diffusion Models"
source: "Hugging Face Daily & Monthly Papers"
source_id: "huggingface-papers"
category: "paper"
url: "https://arxiv.org/pdf/2612.03900"
author: ""
published: "2026"
fetched_at: "2026-12-17T10:09:28+00:00"
tags: []
---

# DiffusionPOND: Scalable and Online Reinforcement Learning for Few-step Diffusion Models

_Original: https://arxiv.org/pdf/2612.03900_

**Zhenglin Cheng**1,2,3,4 **Peng Sun**1,3,4 **Jun Xie**1,2,3,4 **Jiacheng Liu**5

**Jiaming Liu**4,\* **Jiaqi Wang**2 **Tao Lin**3,†

1Zhejiang University 2SII 3Westlake University 4Tencent 5MBZUAI

Reinforcement learning (RL) directly on few-step generators reduces rollout cost **Abstract.** and avoids the reward degradation incurred when multi-step RL is followed by distillation. However, existing few-step RL methods still rely on pretrained teachers, composite training objectives, reward gradients or learned proxies, or explicit policy likelihoods. To eliminate these dependencies, we introduce DiffusionPOND, an online RL framework for few-step generators based solely on distribution matching over rollouts from the evolving policy. Using black-box rewards, DiffusionPOND ranks rollouts into positive and negative distributions and matches a mixture of the online and negative distributions to the positive target, pulling the generator toward high-reward outputs while pushing it away from low-reward ones. In text-to-image RL at four function evaluations (NFE = 4) on SD3.5-M-Turbo, DiffusionPOND leads few-step baselines on six of seven metrics and ranks among the top two methods on five of seven metrics against 40-step RL baselines. In text-to-video RL at NFE = 4 on Wan2.1, DiffusionPOND outperforms both multi-step and few-step baselines at 1.3B with a VBench score of 84.25, and scales to 14B to improve Gemini-judged test-set video quality by 20.1% over the four-step initialization and 10.9% over the 50-step base model. Scaling further to 33B MiniMax-H3 for joint audio–video RL at NFE = 6, DiffusionPOND effectively reinforces the Pika initialization and achieves competitive performance among open-source few-step H3 models. Beyond bidirectional generators, DiffusionPOND also directly reinforces autoregressive video models, providing a simple and scalable RL framework across few-step generative paradigms.

**Project Page:** https://zhenglin-cheng.com/diffusion\_pond **Code:** https://github.com/Tencent-TEXCH/DiffusionPOND **Models:** https://huggingface.co/Tencent-TEXCH/DiffusionPOND

## 1 Introduction

Multi-step diffusion reinforcement learning **Why perform RL directly on few-step generators?** (RL) methods such as DDPO (Black et al., 2024), Flow-GRPO (Liu et al., 2025a), and Diffusion- NFT (Zheng et al., 2026a) require many denoising steps per rollout, incurring high sampling cost. Distilling a reinforced multi-step model adds a second optimization stage that can erode the reward gains achieved during RL. Direct few-step RL therefore reduces rollout cost and avoids reward degradation from subsequent distillation (see e.g. Tab. 2).

\*Project Lead †Corresponding Author

Many flow-based multi-step RL **Can multi-step RL directly optimize a distilled generator?** objectives assume that the generator predicts an instantaneous velocity field along a probabilityflow ODE, whereas a distilled few-step generator parameterizes a direct multi-step jump. Applying such updates directly can disrupt the distilled few-step mapping and make optimization inefficient or unstable. For example, Flow-GRPO (Liu et al., 2025a) requires a valid flow field for marginalpreserving stochastic transitions, and DiffusionNFT (Zheng et al., 2026a) trains the generator as an instantaneous velocity predictor. Reusing these objectives requires a distilled generator that still yields instantaneous velocities, as in MeanFlowNFT (Huang et al., 2026c) for MeanFlow (Geng et al., 2025), restricting direct reuse on generators distilled with other objectives such as Distribution Matching Distillation (DMD) (Yin et al., 2024a,b).

Most few-step RL methods rely on combina- **What do existing few-step RL methods combine?** tions of three common mechanisms (detailed in App. A):

- **Pretrained teacher matching:** retaining pretrained teacher scores to regularize or tilt the generator, as in DMDR (Jiang et al., 2026), TDM-R1 (Luo et al., 2026a), RTDMD (Huang et al., 2026b), and DIDR (Wu et al., 2026).

- **Reward or proxy backpropagation:** differentiating rewards directly, as in DMDR (Jiang et al.,

2026) via ReFL (Xu et al., 2023) and RTDMD (Huang et al., 2026b), or through learned proxy rewards, as in LaSRO (Jia et al., 2025) and TDM-R1 (Luo et al., 2026a).

- **Policy likelihoods and density ratios:** optimizing transition or output likelihood ratios, as in RTDMD (Huang et al., 2026b), RLCM (Oertell et al., 2024), PSO (Miao et al., 2025), and FestDPO (Lee et al., 2026).

We aim to reinforce few- **Our approach: DiffusionPOND.** step generators without pretrained teachers, composite training objectives, reward gradients or learned proxies, or explicit policy likelihoods. Viewing RL as transporting the policy toward a higher-reward distribution, we construct that target directly from reward-selected rollouts of the evolving policy. To this end, we introduce DiffusionPOND, an online RL framework for few-step generators (Fig. 1 and Fig. 2). Using blackbox rewards, DiffusionPOND ranks rollouts from an exponential moving average (EMA) reference policy into evolving positive and negative distributions, trains auxiliary critics to estimate their noisy scores, and matches a mixture of the online and negative distributions to the positive target. This single generator update combines online-to-positive attraction with optional positive–negative contrast, decoupling off-policy rollout collection from online generator updates and applying across diverse distilled generators without velocity-field constraints or warm-up.

Our contributions are threefold: **Core contributions.**

***Figure 1. An interesting meme to il-** **lustrate DiffusionPOND.***

- **Teacher-free online RL for few-step generators.** DiffusionPOND reinforces few-step generators through a single distribution-matching generator objective over reward-ranked policy rollouts, removing external teachers, composite generator objectives, reward gradients or proxies, and policy likelihoods.

- **Mechanistic analysis of attraction–contrast dynamics.** We derive the mixture reverse-KL gradient, decompose it into online-to-positive attraction and positive–negative contrast, and link

rank selection, negative weighting, and EMA reference lag to training behavior through gradient analysis and ablations.

- **Scalable validation across modalities, scales, and architectures.** At four function evaluations (NFE = 4), DiffusionPOND leads few-step baselines on six of seven image metrics on SD3.5-M- Turbo (TensorArt, 2025), reaches a VBench (Huang et al., 2024) total score of 84.25 on Wan2.1- 1.3B (Team Wan et al., 2025), and generalizes across rCM (Zheng et al., 2026c), AnyFlow (Gu et al.,

2026), and SMD (Zhang et al., 2026) generators. Scaling to larger models, it improves Wan2.1-14B Gemini-judged test-set video quality by 20.1% over initialization (10.9% over the 50-step base) at NFE = 4, and effectively reinforces 33B MiniMax-H3 (MiniMax, 2026) from Pika (Pika Research, 2026) for joint audio–video generation at NFE = 6 with competitive performance among opensource few-step H3 models. Beyond bidirectional models, DiffusionPOND also directly reinforces Stage 2 autoregressive video generators.

## 2 Preliminary

### 2.1 Diffusion and Flow Models

Diffusion models, including DDPM (Ho et al., 2020) and score-based generative models (Song et al., 2021), generate samples by reversing a forward noising process. For clean data x0 ∼*p*0, Gaussian noising takes the form x*t* = *αt*x0 + *σt*z, where *t* ∈\[0, 1\], *αt*, *σt* are noise schedules, z ∼N (0, I) is independent noise, and I is the identity matrix. Flow matching (Lipman et al., 2023) learns a velocity field along the noising path. We use the linear-path specialization *αt* = 1 −*t* and *σt* = *t*:

x*t* = (1 −*t*)x0 + *t*z. (1)

We train the velocity field vθ with

h i ∥vθ(x*t*, *t*) −(z −x0)∥2 , (2) LFM(θ) = E*t*,x0,z

where θ denotes trainable parameters and *t* ∼U(0, 1) is independent of x0, z. The optimum v∗(x*t*, *t*) = E \[z −x0 | x*t*, *t*\] determines the score of *pt*, the distribution of x*t*:

sdata,*t*(x*t*) := ∇x*t* log *pt*(x*t*) = −x*t* + (1 −*t*)v∗(x*t*, *t*)

### 2.2 Policy Gradient for Diffusion Models

, 0 \< *t* \< 1. (3) *t*

For condition c and scalar reward *r*(x0, c), RL maximizes *J*(θ) = E \[*r*(x0, c)\], averaging policy outputs and a fixed distribution of conditions. DDPO (Black et al., 2024) models *K* denoising steps at 0 = *t*0 \< · · · \< *tK* = 1 as Gaussian transition policies. With a parameter-independent initial noise distribution, the on-policy gradient is

" *Aj* ∇θ log *π*θ(x*tj*−1 | x*tj*, c) ∑

*K* *j*=1

∇θ*J* = E

#

. (4)

Here *π*θ(x*tj*−1 | x*tj*, c) is the transition density. The expectation averages current-policy trajectories and conditions. The advantage *Aj* = *r*(x0, c) −*bj*(x*tj*, c) uses an action-independent baseline *bj*.

Flow-GRPO (Liu et al., 2025a) requires a valid flow field for ODE-to-SDE conversion. Diffusion- NFT (Zheng et al., 2026a) avoids transition likelihoods but uses velocity regression.

### 2.3 Distribution Matching Distillation

Distribution Matching Distillation (DMD) (Yin et al., 2024a,b) trains x0 = *G*θ(z, c) by matching its output policy *π*θ to a fixed teacher *π*tar:

LDM(θ) = E*t* \[*λ*(*t*) *D*KL(*π*θ,*t*∥*π*tar,*t*)\] , (5)

Here *D*KL denotes KL divergence, *t* ∼U(0, 1), and *λ*(*t*) ≥0. Noisy marginals follow (1) with independent standard Gaussian draws z, z′for generation and noising, respectively. Here z collects initial and intermediate sampling noise, while z′is independent forward-noising noise with the shape of x0. We suppress condition c.

![Equation 1](assets/diffusionpond-scalable-and-online-reinforcement-learning-for-few-step-diffusion--6724c440/eq-01.png)

*∂*x*t* *λt*

θDM E*t*,z,z

T sθ,*t*star,*t*

.

*∂*θ

Here sθ,*t* = ∇x*t* log *π*θ,*t* and star,*t* = ∇x*t* log *π*tar,*t* denote scores at x*t*. In practice, an auxiliary critic estimates the online score, and the teacher–online score difference guides generator updates through a stop-gradient regression loss.

## 3 Method

### 3.1 Problem Setup

We formulate online RL as iterative distribution transport **Online RL as distribution transport.** that shifts the generator’s output distribution toward higher-reward regions. Given a condition c and sampling noise z, the few-step generator x0 = *G*θ(z, c) induces an output policy *π*θ without requiring tractable transition densities. Our objective is to maximize *J*(θ) = E \[*r*(x0, c)\], the expected black-box reward over generated outputs and conditions, relying only on scalar evaluations rather than reward gradients. In each round, a sampling policy tracking *π*θ generates *N* ≥1 candidate outputs per condition, whose rewards guide the policy update and shape subsequent sampling.

The matching target need not come from a pretrained **Transporting beyond pretrained teachers.** teacher. In (5) and (6), *π*tar can be any distribution with the required noisy scores, making a pretrained teacher only one choice. For online RL, reward-evaluated rollouts supply an evolving high-reward target, turning distribution matching into online policy improvement.

The positive distribution *π*+defines the improvement **Positive attraction and negative contrast.** target, while the negative distribution *π*−offers optional contrastive guidance. Reward-guided selection builds these normalized distributions from high- and low-reward rollouts, with expected rewards no lower and no higher than those of the sampling policy (Prop. D.1). Unlike rejection fine-tuning (RFT) (Zheng et al., 2026a), which uses only positive samples, we match an online– negative mixture *π*mix to *π*+, pairing high-reward attraction with low-reward repulsion. Both selected distributions stay fixed during updates and refresh from new rollouts between rounds.

### 3.2 Positive–Negative Distribution Matching

For a clean output x0 ∼*π*, we draw independent **Learning reward-guided distribution critics.** *t* ∼U(0, 1) and z′∼N (0, I), form x*t* = (1 −*t*)x0 + *t*z′, and train the critic vφ with

![Equation 2](assets/diffusionpond-scalable-and-online-reinforcement-learning-for-few-step-diffusion--6724c440/eq-02.png)

vφx*t*, *t*zx0 Laux(φ; *π*) = Ex0∼*π*,*t*,z′ ,

2

![Figure 2](assets/diffusionpond-scalable-and-online-reinforcement-learning-for-few-step-diffusion--6724c440/figure-01.png)

***Figure 2. DiffusionPOND: positive–negative distribution matching.** Black-box rewards score evolving EMA rollouts into positive and negative distributions, and score critics match the online–negative mixture to the positive target for attraction and contrast.*

We fit a positive critic to *π*+and a mixture critic to *π*mix = (1 −*ρ*)*π*θ + *ρπ*−, with 0 ≤*ρ* ≤1. The positive critic uses high-reward reference outputs, while the mixture critic combines fresh online outputs with low-reward reference outputs:

![Equation 3](assets/diffusionpond-scalable-and-online-reinforcement-learning-for-few-step-diffusion--6724c440/eq-03.png)

aux(φ+) = Laux(φ+; *π*+), mix aux(φmix) = (1 −*ρ*)Laux(φmix; *π*θ) + *ρ*Laux(φmix; *π*−).

We sample detached online and negative outputs with probabilities 1 −*ρ* and *ρ*, holding both generators fixed. Via (3), vφ+ and vφmix estimate the scores s+,*t* = ∇x*t* log *π*+ *t*and smix,*t* = ∇x*t*log *π*mix,*t*, respectively.

We apply the DMD objective in Sec. 2.3 to match *π*mix **Transporting the online–negative mixture.** to *π*+, holding *π*+and *π*−fixed. Using the same noising process and noise-level weighting, the scaled loss and its generator gradient for *ρ* \< 1 are

 *λ*(*t*)

   *π*mix,*tπ* , (10) 1*ρD*KL *t*

![Equation 4](assets/diffusionpond-scalable-and-online-reinforcement-learning-for-few-step-diffusion--6724c440/eq-04.png)

L*ρ*(θ) = E*t*

*∂*x*t* *λt*

θ*ρ* E

*∂*θ

T smix,*t*s,*t*

,

where *λ*(*t*) = 2*t*2/(1 −*t*)2(App. D.8). For the generator update, we sample x0 = *G*θ(z, c) from *π*θ and re-noise it as x*t* = (1 −*t*)x0 + *t*z′. Querying both critics at this same (x*t*, *t*) gives the DMD surrogate i h   ∥x0 −sg(x0 + d)∥2 , vφmix(x*t*, *t*) −vφ+(x*t*, *t*) , (12) d = *t* L*G*(θ) = E

where sg stops gradients and expectations follow (6). In implementation, we normalize d in the stopped target and truncate generator backpropagation via backward simulation (App. D.8).

The mixture score reveals how negative samples affect **Attraction–contrast score decomposition.** the update. Writing *ωt* = *ρπ*− *t*(x*t*)/*π*mix,*t*(x*t*) ∈\[0, 1\] for the local negative fraction, we decompose the output descent direction as

![Equation 5](assets/diffusionpond-scalable-and-online-reinforcement-learning-for-few-step-diffusion--6724c440/eq-05.png)

s,*t*smix,*t*1*ωt*s,*t*sθ,*t*

online-to-positive attraction

.

*ωt*s,*t*s,*t*

positive–negative contrast

**Algorithm 1** DiffusionPOND: Online Reinforcement Learning for Few-step Diffusion Models

**Require:** Few-step policy *π*θ, reward *r*(x0, c), condition dataset. **Settings:** Candidate count *N* ≥1, EMA decay *β* ∈\[0, 1\], negative weight *ρ* ∈\[0, 1\]. **Initialize:** Reference  ̄θ ←θ and critics vφ+, vφmix. 1: **for** each training round **do**

*// Rollout and reward* **for** each sampled condition **c do** 2: Rollout x1:*N* 0, c), *i* = 1, . . . , *N* ∼*π*  ̄θ and score *r*(x*i* 3: Select high- and low-reward outputs for *π*+and *π*− 4:

Sample online outputs x0 ∼*π*θ 5: **end for** 6: *// Positive critic* Fit vφ+ via (8) on detached *π*+outputs 7: *// Mixture critic* Fit vφmix via (9) on detached (1 −*ρ*)*π*θ + *ρπ*−samples 8: *// Positive–negative distribution matching* Freeze critics and draw *t* ∼U(0, 1), z′∼N (0, I) 9: Replay x0 with gradients into x*t* = (1 −*t*)x0 + *t*z′ 10:

Query vφ+ and vφmix for s+,*t* and smix,*t* via (3) 11: Update *π*θ with (12) 12: *// EMA update* Soft-update  ̄θ ←*β* ̄θ + (1 −*β*)θ 13: 14: **end for**

**Output:** Optimized policy *π*θ.

Here sθ,*t* and s−,*t* denote online and negative scores at x*t*, combining positive attraction with low-to-high contrast while moving only the online component. This direction reduces to online-to-positive attraction at *ρ* = 0 and approaches pure contrast s+,*t* −s−,*t* as *ρ* →1.

### 3.3 Practical Implementation

The reference generator *G* ̄θ supplies rollouts for building *π*+and **Soft update of reference policy.** *π*−and stays fixed within each round to stabilize the target distributions. After each generator update, we smoothly track θ via EMA with decay *β* ∈\[0, 1\]:  ̄θ ←*β* ̄θ + (1 −*β*)θ.

Following DMD2 (Yin et al., 2024a), we use a 4:1 critic-to-generator **Generator update schedule.** update ratio, taking four gradient steps on both vφ+ and vφmix per generator update. This schedule keeps both score critics well calibrated as the online policy and targets evolve.

For generator updates, we replay online rollouts x0 ∼*π*θ with gradients **Online rollout replay.** and re-noise them with freshly sampled *t* ∼U(0, 1) and z′∼N (0, I) instead of regenerating outputs at each step. Reusing rollouts improves data efficiency and reduces generation overhead.

## 4 Experiments

### 4.1 Text-to-Image Generation

For image RL, we compare two groups of methods. The multi-step baselines include **Methods.** Flow-GRPO (Liu et al., 2025a), DiffusionNFT (Zheng et al., 2026a), and DiffusionART (Wan et al., 2026), and start from Stable Diffusion 3.5-Medium (SD3.5-M) (Stability AI, 2024). The few-step base-

***Table 1. Image RL on SD3.5-M.** DiffusionART eval GenEval peaks at 0.875 (step 300). **Bold**: best, underline: second best.*

**In-domain**↑ **Out-of-domain**↑ **Method** **NFE**

![Figure 3](assets/diffusionpond-scalable-and-online-reinforcement-learning-for-few-step-diffusion--6724c440/figure-02.png)

***Figure 3. Image RL reward versus compute.** The GPU hours are measured in the same codebase and infrastructure.*

lines include RTDMD (Huang et al., 2026b), TDM-R1 (Luo et al., 2026a), and MeanFlowNFT (Huang et al., 2026c), and share TensorArt’s four-step SD3.5-M-Turbo initialization (TensorArt, 2025) with DiffusionPOND.

Image RL has two settings. In single-reward optimization, we optimize GenEval (Ghosh **Rewards.** et al., 2023) for compositional alignment, OCR for text rendering, or PickScore (Kirstain et al., 2023) for human preference. In joint-reward optimization, we optimize GenEval, PickScore, CLIP- Score (Hessel et al., 2021), and HPSv2.1 (Wu et al., 2023).

All methods train generator LoRA adapters (rank r = 32, scale *α* = 64) at 512 × 512. **Training.** In DiffusionPOND, both critics use the generator’s starting checkpoint and LoRA initialization

scheme. Multi-step baselines train without classifier-free guidance (CFG) or KL regularization. For MeanFlowNFT, we add a target-time embedder to supply the second time input for MeanFlow.

We evaluate image methods at 1024 × 1024 resolution, following the evaluation **Evaluation.** protocol of Flow-GRPO (Liu et al., 2025a) and DiffusionNFT (Zheng et al., 2026a). Tab. 1 reports final checkpoints on seven metrics: GenEval (Ghosh et al., 2023), OCR accuracy, PickScore (Kirstain et al., 2023), CLIPScore (Hessel et al., 2021), HPSv2.1 (Wu et al., 2023), Aesthetic Score (Schuhmann, 2022), and ImageReward (Xu et al., 2023). For each RL method, we report GenEval, OCR, and PickScore from checkpoints optimized for their respective rewards and the other four metrics from the joint-reward checkpoint.

When compared with multi-step RL methods in Tab. 1, DiffusionPOND at **Experiment analysis.** NFE = 4 ranks first or second on five of the seven metrics, exceeding DiffusionNFT and Diffusion- ART on both out-of-domain metrics. DiffusionPOND uses 66.4% fewer candidates per rollout batch than the multi-step RL baseline mean. Counting the samples used to train both critics, Diffusion- POND still uses 12.5% fewer training samples per generator update (Fig. 3). DiffusionPOND leads few-step baselines in Tab. 1 on four of five in-domain and both out-of-domain metrics.

In DiffusionPOND’s GenEval training, 62.7% of candidate pairs tie and 28.7% of groups are entirely tied, leaving fewer candidates to rank and possibly explaining the GenEval gap to Flow-GRPO and DiffusionNFT in Tab. 1. We select randomly among tied candidates. Continuous rewards such as PickScore, CLIPScore, and HPSv2.1 rarely tie and order rollouts reliably.

Multi- **Distillation erodes RL gains.** step RL in Tab. 2 starts from the Flow- GRPO checkpoint of Tab. 1, and distillation uses DMD2 (Yin et al., 2024a) without adversarial training. Distilling the reinforced model to NFE = 4 lowers PickScore by 3.6% and ImageReward by 9.1%. Reinforcing the few-step generator directly avoids this compression, raising PickScore by 7.0% and ImageReward by 156%, so RL after distillation avoids such loss.

Pipeline NFE PickScore ImageReward

Multi-step RL 23.774 1.422 Multi-step RL then distill 22.924 (−0.850) 1.293 (−0.129)

Distill 22.331 0.526 Distill then few-step RL 23.885 (+1.554) 1.346 (+0.820)

### 4.2 Text-to-Video Generation

***Table 2. Order of RL and distillation.***

We compare multi-step and few-step RL on Wan2.1-T2V-1.3B (Team Wan et al., 2025). **Methods.** ReFL (Xu et al., 2023), Flow-GRPO Fast (Liu et al., 2025a), DiffusionNFT (Zheng et al., 2026a), and DiffusionART (Wan et al., 2026) share the Wan2.1-T2V-1.3B Base initialization. MeanFlowNFT (Huang et al., 2026c) and DiffusionPOND share its four-step rCM (Zheng et al., 2026c) initialization.

We employ VideoAlign’s VideoReward (Liu et al., 2025b) as the reward. During training, **Rewards.** we combine text alignment (TA) and motion quality (MQ) with a weighting ratio of TA : MQ = 3 : 1, reserving visual quality (VQ) as a held-out evaluation metric. MQ uses grayscale video inputs.

We train generator LoRA adapters (r = 64, *α* = 64) for 1,000 updates. In DiffusionPOND, **Training.** both critics use the generator’s starting checkpoint and LoRA initialization scheme. All methods train without CFG on the same 50,000 DanceGRPO (Xue et al., 2025) prompts, and all except MeanFlowNFT train without KL regularization. Rollouts use 81 frames at 832 × 480 and 16 fps.

***Table 3. Video RL on Wan2.1-T2V-1.3B.** and mark the best checkpoints of DiffusionNFT and DiffusionART, respectively. **Bold**: best, underline: second best.*

**VBench**↑ **Test Reward**↑ **GPU** **Method** **NFE** **Hours**

![Figure 4](assets/diffusionpond-scalable-and-online-reinforcement-learning-for-few-step-diffusion--6724c440/figure-03.png)

***Figure 4. Video RL reward versus steps.** Insets (b, d) show DiffusionART from step 250. and mark the best DiffusionNFT and DiffusionART checkpoints at step 200.*

Each method samples eight videos per prompt except ReFL, which samples one. For MeanFlowNFT, we also add a target-time embedder to receive the second time input.

We evaluate all methods on VBench (Huang et al., 2024) and 100 prompts from **Evaluation.** VidProM (Wang and Yang, 2024) (Tab. 3). Multi-step baselines use NFE = 50×2 with CFG scale 5, except DiffusionART (NFE = 50, no CFG). Few-step methods use NFE = 4 without CFG.

Against multi-step and few-step RL, DiffusionPOND reaches the highest **Experiment analysis.** VBench total (84.25), using fewer GPU hours (764) than DiffusionNFT, DiffusionART, and Mean- FlowNFT, and comparable hours to Flow-GRPO Fast. Fig. 5 shows that our videos are more natural and less oversaturated than the baselines.

**Prompt:** A cinematic and grainy photograph captures a white and orange tabby cat joyfully darting through a dense garden, as if chasing something. The cat’s eyes are wide and filled...

**Prompt:** A cinematic scene from a classic western movie, featuring a rugged man riding a powerful horse through the vast Gobi Desert at sunset. The man, dressed in a dusty cowboy...

![Figure 5](assets/diffusionpond-scalable-and-online-reinforcement-learning-for-few-step-diffusion--6724c440/figure-04.png)

***Figure 5. Qualitative video comparison on Wan2.1-T2V-1.3B.** DiffusionNFT and DiffusionART use 200-step checkpoints (others 1,000). DiffusionART collapses into near-static frames via reward hacking.*

From step 200 to 1,000, DiffusionNFT’s VBench total drops from 82.98 to 77.81 alongside declining test TA and combined reward. DiffusionART degrades further via reward hacking: by step 200 its videos nearly freeze (Fig. 5), and by step 1,000 frames turn oversaturated, lowering VBench total to 75.30 and test TA to −1.187 despite inflated MQ and VQ.

MeanFlowNFT behaves differently: its curves fluctuate in Fig. 4 (e)–(h), because the NFT RL objective on distilled models without a flow-map constraint is inefficient and unstable, and preference optimization must re-constrain the model with the flow-map loss. Such methods thus suit flow-map generators, not DMD ones. DiffusionPOND needs no flow-map loss and applies across distilled generators.

We **Extending to different generator types.** apply DiffusionPOND to three generators distilled from Wan2.1-T2V-1.3B. rCM (Zheng et al., 2026c) predicts the denoising end-point, while AnyFlow (Gu et al., 2026) learns flow maps between arbitrary timesteps. SMD (Zhang et al., 2026) matches teacher velocities along student rollouts. After 1,000 updates, DiffusionPOND improves the test reward for all three generators at NFE = 4 (Tab. 4), confirming generality across distillation setups.

***Table 4. Video RL on different types of generators.** Obj. = objective.*

Generator Distillation Obj. Before RL After RL

rCM sCM + DMD −1.588 **−0.701** (+0.887) AnyFlow MeanFlow + DMD −0.518 **−0.077** (+0.441) SMD Trajectory regression −1.836 **−1.186** (+0.650)

We scale Diffusion- **Scaling to larger variant.** POND to Wan2.1-T2V-14B (Team Wan et al., 2025) with weights TA : MQ : VQ = 7 : 2 : 1, training at 480 × 480 × 81 and running inference at 1280 × 720 × 81. Tab. 5 reports pairwise Gemini 3.8 Flash scores under the Appendix E template of SMD (Zhang et al., 2026), averaged over both presentation orders across 100 Vid- ProM prompts. Fig. 6 shows visual comparisons among Wan2.1-14B, rCM, and DiffusionPOND.

***Table 5. Pairwise evaluation on Wan2.1-T2V-14B.***

**vs. Wan2.1-14B** **vs. rCM**

Dimension Base Ours rCM Ours

NFE 50×2

Prompt Alignment 2.80 3.00 **3.05** **3.03** Structural Coherence 3.29 2.92 **3.60** **3.64** Temporal Coherence 3.13 2.86 **3.52** **3.53** Visual Naturalness 3.22 2.80 **3.63** **3.71**

**Prompt:** A stylish woman strolls down a bustling Tokyo street, the warm glow of neon lights and

![Figure 6](assets/diffusionpond-scalable-and-online-reinforcement-learning-for-few-step-diffusion--6724c440/figure-05.png)

![Table 6](assets/diffusionpond-scalable-and-online-reinforcement-learning-for-few-step-diffusion--6724c440/table-01.png)

![Figure 7](assets/diffusionpond-scalable-and-online-reinforcement-learning-for-few-step-diffusion--6724c440/figure-06.png)

***Figure 7. Last-step vs. random-step replay curves.***

***Table 6. VidProM100 rewards at step 800.***

## Strategy

**Combined**↑**MQ**↑ **TA**↑ **VQ**↑

rCM (base) −1.588 0.326 −0.638 0.021 + Last-step −0.555 0.755 **−0.437** 0.427 −0.513 **0.578** **+ Random-step** **0.023** **1.562**

**Prompt:** A cinematic 35mm film-style extreme close-up of a gray-haired man in his 60s, deeply...

![Figure 8](assets/diffusionpond-scalable-and-online-reinforcement-learning-for-few-step-diffusion--6724c440/figure-07.png)

***Figure 8. Replay comparison at step 800.** Random-step edits global composition beyond last-step.*

### 4.3 Large-scale Joint Audio–Video Generation

We apply Diffusion- **Model and reward.** POND to MiniMax-H3-33B (MiniMax, 2026) from Pika (Pika Research, 2026) (LoRA r 128). With two-step rollouts on VGGSound (Chen et al., 2020) and VA- Judger (Huang et al., 2026a) feedback, all rewards rise over 400 updates (Fig. 9).

![Equation 6](assets/diffusionpond-scalable-and-online-reinforcement-learning-for-few-step-diffusion--6724c440/eq-06.png)

We evaluate step 400 against **Evaluation.** LightX2V v1.2, HyperFlow H3 Flash, PDD (Shaul et al., 2026), SMD T2VA (Zhang et al., 2026), FastH3 v2, and Pika on 60 community prompts we collected (seeds 0/1, 1344 × 768, 5 s, 24 fps, Tab. 7, Fig. 10), scoring video with VA-Judger (Huang et al., 2026a) (swapped-order) and audio with PAM (Deshmukh et al., 2024) and Audiobox Aesthetics (Tjandra et al., 2025) Production Quality (PQ).

![Figure 9](assets/diffusionpond-scalable-and-online-reinforcement-learning-for-few-step-diffusion--6724c440/figure-08.png)

***Figure 9. Training rewards on MiniMax-H3.***

***Table 7. System-level comparison with open-source** **MiniMax-H3 post-trained models. Bold**: best.*

## Model

**NFE Video**↑**PAM**↑**Audiobox PQ**↑

LightX2V v1.2 0.7073 0.5050 6.4020 HyperFlow H3 Flash 0.7510 0.6914 6.6800 PDD 0.7443 0.7021 6.7523 SMD T2VA 0.7661 0.7109 6.7793 FastH3 v2 0.7536 0.7173 **6.9433**

Pika 0.7557 0.7421 6.9253 6.9419 **+ DiffusionPOND** **0.8005** **0.7475**

**Prompt:** A person paddles across a calm autumn lake beneath misty peaks, with rhythmic paddle strokes in water, small ripples, and a gentle breeze...

![Figure 10](assets/diffusionpond-scalable-and-online-reinforcement-learning-for-few-step-diffusion--6724c440/figure-09.png)

***Figure 10. Qualitative audio–video comparison on MiniMax-H3**. Rows: FastH3 v2 (8 steps), SMD T2VA (8 steps), Pika (6 steps), and DiffusionPOND (6 steps), with peak-normalized waveforms.*

### 4.4 Autoregressive Video Generation

DiffusionPOND is naturally suited for autoregressive video generation. Typical pipelines such as Self Forcing (Huang et al., 2025a), Rolling Forcing (Liu et al., 2026c), Causal Forcing (Zhu et al., 2026), and Self Gradient Forcing (Zhuang et al., 2026) comprise two stages: teacher forcing first

adapts a bidirectional diffusion model into a multi-step autoregressive model (Stage 1), followed by DMD distilling a few-step generator (Stage 2). While multi-step RL requires the correct velocity field preserved in Stage 1, this stage suffers from severe exposure bias (Huang et al., 2025a), and reducing rollout denoising steps worsens cross-chunk drift. In contrast, Stage 2 has much less exposure bias via DMD self-rollouts and operates in few steps, making DiffusionPOND a natural fit for autoregressive video generation.

Using the same setup as Sec. 4.2, we train DiffusionPOND on the Stage 2 model of CausalrCM (Zheng et al., 2026b) with chunk sizes 3 and 1. Both runs improve across the combined reward, MQ, TA, and held-out VQ (Fig. 11), showing that DiffusionPOND directly optimizes Stage 2 causal generators and avoids the strong exposure bias in Stage 1 models.

![Figure 11](assets/diffusionpond-scalable-and-online-reinforcement-learning-for-few-step-diffusion--6724c440/figure-10.png)

**(a)** ∆**Combined**

![Equation 7](assets/diffusionpond-scalable-and-online-reinforcement-learning-for-few-step-diffusion--6724c440/eq-07.png)

![Equation 8](assets/diffusionpond-scalable-and-online-reinforcement-learning-for-few-step-diffusion--6724c440/eq-08.png)

***Figure 11. Training reward gains for autoregressive video RL.***

### 4.5 Ablation Studies

**(d)** ∆**VQ (OOD)**

We sweep the candidate pool size *N* ∈{2, 4, 8, 16, 32} with *ρ* = 0.5, *β* = 0.99, **Candidate count** *N*. and Top-1/Bottom-1 selection. Relatively large pools yield higher rewards in both modalities (Fig. 12), while further scaling shows more pronounced diminishing returns at *N* = 32.

![Figure 12](assets/diffusionpond-scalable-and-online-reinforcement-learning-for-few-step-diffusion--6724c440/figure-11.png)

![Equation 9](assets/diffusionpond-scalable-and-online-reinforcement-learning-for-few-step-diffusion--6724c440/eq-09.png)

## (a) Training reward

## (c) Training reward

## (d) Test reward

![Equation 10](assets/diffusionpond-scalable-and-online-reinforcement-learning-for-few-step-diffusion--6724c440/eq-10.png)

***Figure 12. Candidate count** *N*.*

We vary *k* ∈{1, 2, 3} on the positive or negative side, keeping the **Top-***k* **and bottom-***k* **selection.** other at 1 and sampling uniformly, with *N* = 8, *ρ* = 0.5, and *β* = 0.99. While *k* = 2 helps image Top-*k* and video, *k* = 3 hurts image Bottom-*k* and video (Fig. 13).

![Figure 13](assets/diffusionpond-scalable-and-online-reinforcement-learning-for-few-step-diffusion--6724c440/figure-12.png)

**(a) Top-**k

**(d) Bottom-**k

![Equation 11](assets/diffusionpond-scalable-and-online-reinforcement-learning-for-few-step-diffusion--6724c440/eq-11.png)

***Figure 13. Top-***k* **and bottom-***k* **selection.***

Starting from **Rollout even fewer steps.** the same four-step rCM checkpoint, we

![Figure 14](assets/diffusionpond-scalable-and-online-reinforcement-learning-for-few-step-diffusion--6724c440/figure-13.png)

4 steps

![Figure 15](assets/diffusionpond-scalable-and-online-reinforcement-learning-for-few-step-diffusion--6724c440/figure-14.png)

![Figure 16](assets/diffusionpond-scalable-and-online-reinforcement-learning-for-few-step-diffusion--6724c440/figure-15.png)

***Figure 16. EMA decay** *β*.*

Fixing *N* = 8, *k* = 1, and *β* = 0.99, we vary *ρ* over {0, 0.25, 0.5, 0.75, 1} on **Mixture weight** *ρ*. image and {0, 0.5, 0.75, 1} on video. Positive matching alone (*ρ* = 0) converges slower than mixed targets, pure contrast (*ρ* = 1) is fast but unstable, and intermediate *ρ* balances the two, with *ρ* = 0.75 best (Fig. 17).

![Figure 17](assets/diffusionpond-scalable-and-online-reinforcement-learning-for-few-step-diffusion--6724c440/figure-16.png)

## (a) Training reward

![Equation 12](assets/diffusionpond-scalable-and-online-reinforcement-learning-for-few-step-diffusion--6724c440/eq-12.png)

***Figure 17. Mixture weight** *ρ*. Inset: full video range at *ρ* = 1.*

## (d) Test reward

−8

## 5 Conclusion

We present DiffusionPOND, a native online RL framework for few-step generators that relies solely on distribution matching, eliminating pretrained teachers, reward gradients or proxies, and policy likelihoods. Matching an online–negative rollout mixture from an EMA reference policy to high-reward targets decomposes the gradient into positive attraction and positive–negative contrast, with our ablations linking pool size, rank selection, rollout steps, mixture weight, and EMA decay to stability and reward gains.

Experiments validate DiffusionPOND across modalities, scales, and generator types. In four-step image RL on SD3.5-M-Turbo, it improves all seven metrics and leads few-step baselines on six while avoiding the reward erosion of distilling after multi-step RL. In video RL, it reaches a VBench score of 84.25 on Wan2.1-T2V-1.3B at NFE = 4 and extends to few-step generators trained with diverse distillation objectives, such as rCM, AnyFlow, and SMD. On Wan2.1-T2V-14B, DiffusionPOND lifts test Gemini-as-a-judge scores by 20.1% over initialization and 10.9% over the base model. It scales to 33B MiniMax-H3 for joint audio–video RL and directly reinforces Stage 2 autoregressive models.

We hope this work provides useful insights for few-step RL research. Promising directions include extending our framework to broader RL tasks, scaling to larger generators, and adapting it to interactive video world models.

## References

Kevin Black, Michael Janner, Yilun Du, Ilya Kostrikov, and Sergey Levine. Training diffusion models with reinforcement learning. In *International Conference on Learning Representations*, 2024.

Rizwan Chaudhry, Avinash Ravichandran, Gregory Hager, and René Vidal. Histograms of oriented optical flow and Binet-Cauchy kernels on nonlinear dynamical systems for the recognition of human actions. In *IEEE Computer Society Conference on Computer Vision and Pattern Recognition* *Workshops*, pages 1932–1939, 2009. URL https://doi.org/10.1109/CVPRW.2009.5206821.

Hansheng Chen, Kai Zhang, Hao Tan, Leonidas Guibas, Gordon Wetzstein, and Sai Bi. *π*-Flow: Policy-based few-step generation via imitation distillation. In *International Conference on Learning* *Representations*, 2026. URL https://arxiv.org/abs/2510.14974.

Honglie Chen, Weidi Xie, Andrea Vedaldi, and Andrew Zisserman. VGGSound: A large-scale audio-visual dataset. In *IEEE International Conference on Acoustics, Speech and Signal Processing*, pages 721–725, 2020. URL https://doi.org/10.1109/ICASSP40776.2020.9053174.

Zhenglin Cheng, Peng Sun, Jianguo Li, and Tao Lin. TwinFlow: Realizing one-step generation on large models with self-adversarial flows. In *International Conference on Learning Representations*, pages 151237–151264, 2026. URL https://arxiv.org/abs/2512.05150.

Jaemoo Choi, Wei Guo, Yuchen Zhu, Arash Vahdat, Molei Tao, Julius Berner, and Yongxin Chen. Scaling reinforcement learning for diffusion models via velocity matching. *arXiv preprint* *arXiv:2608.23664*, 2026. URL https://arxiv.org/abs/2608.23664.

Kevin Clark, Paul Vicol, Kevin Swersky, and David J. Fleet. Directly fine-tuning diffusion models on differentiable rewards. In *International Conference on Learning Representations*, 2024.

Mingyang Deng, He Li, Tianhong Li, Yilun Du, and Kaiming He. Generative modeling via drifting. In *Advances in Neural Information Processing Systems*, 2026. URL https://neurips.cc/virtual/2 026/poster/154240. To appear.

Soham Deshmukh, Dareen Alharthi, Benjamin Elizalde, Hannes Gamper, Mahmoud Al Ismail, Rita Singh, Bhiksha Raj, and Huaming Wang. PAM: Prompting audio-language models for audio quality assessment. In *Interspeech*, pages 3320–3324, 2024. URL https://www.isca-archive.org /interspeech\_2024/deshmukh24b\_interspeech.html.

Zihan Ding, Chi Jin, Difan Liu, Haitian Zheng, Krishna Kumar Singh, Qiang Zhang, Yan Kang, Zhe Lin, and Yuchen Liu. DOLLAR: Few-step video generation via distillation and latent reward optimization. In *Proceedings of the IEEE/CVF International Conference on Computer Vision*, pages 17961–17971, 2025. URL https://openaccess.thecvf.com/content/ICCV2025/html/Ding\_DOL LAR\_Few-Step\_Video\_Generation\_via\_Distillation\_and\_Latent\_Reward\_Optimization\_ICC V\_2025\_paper.html.

Ying Fan, Olivia Watkins, Yuqing Du, Hao Liu, Moonkyung Ryu, Craig Boutilier, Pieter Abbeel, Mohammad Ghavamzadeh, Kangwook Lee, and Kimin Lee. DPOK: Reinforcement learning for fine-tuning text-to-image diffusion models. In *Advances in Neural Information Processing Systems*, volume 36, pages 79858–79885, 2023.

Lan Feng, Peter Karkus, Maximilian Igl, Julius Berner, Yuxiao Chen, Shuhan Tan, Alexandre Alahi, Boris Ivanovic, and Marco Pavone. Parametric trajectory distillation for few-step video generation. *arXiv preprint arXiv:2610.11498*, 2026. URL https://arxiv.org/abs/2610.11498.

Kevin Frans, Danijar Hafner, Sergey Levine, and Pieter Abbeel. One step diffusion via shortcut models. In *International Conference on Learning Representations*, pages 34668–34684, 2025. URL https://arxiv.org/abs/2410.12557.

Zhengyang Geng, Mingyang Deng, Xingjian Bai, J. Zico Kolter, and Kaiming He. Mean flows for one-step generative modeling. In *Advances in Neural Information Processing Systems*, volume 38, pages 75460–75482, 2025. URL https://proceedings.neurips.cc/paper\_files/paper/2025/ hash/6d13e085b79d454da5910e4ca82a3d9d-Abstract-Conference.html.

Dhruba Ghosh, Hannaneh Hajishirzi, and Ludwig Schmidt. GenEval: An object-focused framework for evaluating text-to-image alignment. In *Advances in Neural Information Processing Systems*, volume 36, pages 52132–52152, 2023.

Yuchao Gu, Guian Fang, Yuxin Jiang, Weijia Mao, Song Han, Han Cai, and Mike Zheng Shou. AnyFlow: Any-step video diffusion model with on-policy flow map distillation. *arXiv preprint* *arXiv:2605.13724*, 2026. URL https://arxiv.org/abs/2605.13724.

Lin Gui, Cristina Gârbacea, and Victor Veitch. BoNBoN alignment for large language models and the sweetness of best-of-n sampling. In *Advances in Neural Information Processing Systems*, volume 37, pages 2851–2885, 2024. URL https://arxiv.org/abs/2406.00832.

Jiaqi Han, Puheng Li, Qiushan Guo, Renyuan Xu, Stefano Ermon, and Emmanuel J. Candès. One-step generative modeling via Wasserstein gradient flows. *arXiv preprint arXiv:2605.11755*, 2026a. URL https://arxiv.org/abs/2605.11755.

Yansen Han, Shengyi Liao, Peng Sun, Deyuan Liu, Yuanxing Zhang, Pengfei Wan, and Tao Lin. FlowCPO: A unified divergence view of preference alignment for flow models. *arXiv preprint* *arXiv:2609.09905*, 2026b. URL https://arxiv.org/abs/2609.09905.

Jack Hessel, Ari Holtzman, Maxwell Forbes, Ronan Le Bras, and Yejin Choi. CLIPScore: A referencefree evaluation metric for image captioning. In *Proceedings of the 2021 Conference on Empirical*

*Methods in Natural Language Processing*, pages 7514–7528, 2021. doi: 10.18653/v1/2021.emnlp-mai

n.595. URL https://aclanthology.org/2021.emnlp-main.595/.

Jonathan Ho, Ajay Jain, and Pieter Abbeel. Denoising diffusion probabilistic models. In *Advances in* *Neural Information Processing Systems*, volume 33, pages 6840–6851, 2020. URL https://arxiv.or g/abs/2006.11239.

Xun Huang, Zhengqi Li, Guande He, Mingyuan Zhou, and Eli Shechtman. Self Forcing: Bridging the train-test gap in autoregressive video diffusion. In *Advances in Neural Information Processing* *Systems*, volume 38, pages 167283–167308, 2025a. URL https://proceedings.neurips.cc/paper \_files/paper/2025/hash/f4823f831af67a3ef15e41a85434422a-Abstract-Conference.html.

Yinming Huang, Shuyuan Tu, Xi Yan, Zihan Yang, Jianhua Han, Hang Xu, Kaihang Pan, Yu-Gang Jiang, and Zuxuan Wu. VA-Judger: Reward modeling from human preference feedback for joint video-audio generation. *arXiv preprint arXiv:2608.18607*, 2026a. URL https://arxiv.org/abs/26 08.18607.

Yubo Huang, Hailong Guo, Fangtai Wu, Weiqiang Wang, Shifeng Zhang, Shijie Huang, Qijun Gan, Lin Liu, Sirui Zhao, Enhong Chen, Jiaming Liu, and Steven Hoi. Live Avatar: Streaming real-time audio-driven avatar generation with infinite length. *arXiv preprint arXiv:2512.04677*, 2025b. URL https://arxiv.org/abs/2512.04677.

Yushi Huang, Xiangxin Zhou, Ruoyu Wang, Chi Zhang, Jun Zhang, and Tianyu Pang. Reinforcing few-step generators via reward-tilted distribution matching. *arXiv preprint arXiv:2605.26108*, 2026b.

Yushi Huang, Xiangxin Zhou, Jun Zhang, Liefeng Bo, and Tianyu Pang. MeanFlowNFT: Bringing forward-process RL to average-velocity generators. *arXiv preprint arXiv:2607.15273*, 2026c. URL https://arxiv.org/abs/2607.15273.

Ziqi Huang, Yinan He, Jiashuo Yu, Fan Zhang, Chenyang Si, Yuming Jiang, Yuanhan Zhang, Tianxing Wu, Qingyang Jin, Nattapol Chanpaisit, Yaohui Wang, Xinyuan Chen, Limin Wang, Dahua Lin, Yu Qiao, and Ziwei Liu. VBench: Comprehensive benchmark suite for video generative models. In *Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition*, pages 21807– 21818, 2024. URL https://openaccess.thecvf.com/content/CVPR2024/html/Huang\_VBench\_C omprehensive\_Benchmark\_Suite\_for\_Video\_Generative\_Models\_CVPR\_2024\_paper.html.

Alexis Jacq, Guillaume Couairon, Quentin Berthet, Valentin De Bortoli, Arnaud Doucet, and Romuald Elie. Diffusion fine-tuning with rewarded moment matching distillation. In *Advances in* *Neural Information Processing Systems*, 2026. URL https://neurips.cc/virtual/2026/poster/1 50176. To appear.

Zhiwei Jia, Yuesong Nan, Huixi Zhao, and Gengdai Liu. Reward fine-tuning two-step diffusion models via learning differentiable latent-space surrogate reward. In *Proceedings of the IEEE/CVF* *Conference on Computer Vision and Pattern Recognition*, pages 12912–12922, 2025.

Dengyang Jiang, Dongyang Liu, Zanyi Wang, Qilong Wu, Liuzhuozheng Li, Hengzhuang Li, Xin Jin, Changsheng Lu, Zhen Li, Mengmeng Wang, Steven Hoi, Peng Gao, and Harry Yang. Distribution matching distillation meets reinforcement learning. In *European Conference on Computer Vision*, pages 281–299, 2026. URL https://link.springer.com/chapter/10.1007/978-3-032-37550-6 \_16.

Yuval Kirstain, Adam Polyak, Uriel Singer, Shahbuland Matiana, Joe Penna, and Omer Levy. Picka-Pic: An open dataset of user preferences for text-to-image generation. In *Advances in Neural* *Information Processing Systems*, volume 36, pages 36652–36663, 2023. URL https://proceeding s.neurips.cc/paper\_files/paper/2023/hash/73aacd8b3b05b4b503d58310b523553c-Abstrac t-Conference.html.

Jaewoo Lee, Kyuil Sim, Hyeongyu Kang, Kanghoon Lee, Woocheol Shin, and Jinkyoo Park. FestDPO: Few-step generator alignment with direct preference optimization. *arXiv preprint arXiv:2609.34673*, 2026. URL https://arxiv.org/abs/2609.34673.

Jiachen Li, Weixi Feng, Wenhu Chen, and William Yang Wang. Reward guided latent consistency distillation. *Transactions on Machine Learning Research*, 2024a. URL https://openreview.net/for um?id=z116TO4LDT.

Jiachen Li, Weixi Feng, Tsu-Jui Fu, Xinyi Wang, Sugato Basu, Wenhu Chen, and William Yang Wang. T2V-Turbo: Breaking the quality bottleneck of video consistency model with mixed reward feedback. In *Advances in Neural Information Processing Systems*, volume 37, pages 75692–75726, 2024b.

Junzhe Li, Yutao Cui, Tao Huang, Weijie Kong, Chuxuan Zeng, Yinping Ma, Chun Fan, Miles Yang, Zhao Zhong, and Liefeng Bo. MixGRPO: Unlocking flow-based GRPO efficiency with mixed ODE-SDE. In *European Conference on Computer Vision*, pages 231–248, 2026. URL https: //link.springer.com/chapter/10.1007/978-3-032-36984-0\_13.

Haitao Lin, Minsi Ren, Yang Li, Xingtong Ge, Zheyuan Hu, Peiyan Hu, and Tailin Wu. Few- StepRL: Fine-tuning few-step diffusion models with reinforcement learning. *arXiv preprint* *arXiv:2611.08240*, 2026. URL https://arxiv.org/abs/2611.08240.

Yaron Lipman, Ricky T. Q. Chen, Heli Ben-Hamu, Maximilian Nickel, and Matt Le. Flow matching for generative modeling. In *International Conference on Learning Representations*, 2023.

Deyuan Liu, Yansen Han, Kaiwen Zheng, Jun Xie, Jiacheng Liu, Zhenglin Cheng, Peng Sun, Jintao Zhang, Jianguo Li, and Tao Lin. Intrinsic distribution matching. *arXiv preprint arXiv:2610.39633*, 2026a. URL https://arxiv.org/abs/2610.39633.

Deyuan Liu, Peng Sun, Yansen Han, Zhenglin Cheng, Chuyan Chen, and Tao Lin. Self-adversarial one step generation via condition shifting. *arXiv preprint arXiv:2604.12322*, 2026b. URL https: //arxiv.org/abs/2604.12322.

Jie Liu, Gongye Liu, Jiajun Liang, Yangguang Li, Jiaheng Liu, Xintao Wang, Pengfei Wan, Di Zhang, and Wanli Ouyang. Flow-GRPO: Training flow matching models via online RL. In *Advances* *in Neural Information Processing Systems*, volume 38, pages 40783–40818, 2025a. URL https: //proceedings.neurips.cc/paper\_files/paper/2025/hash/3a10c46572628d58cb44fb705f2 5cbbf-Abstract-Conference.html.

Jie Liu, Gongye Liu, Jiajun Liang, Ziyang Yuan, Xiaokun Liu, Mingwu Zheng, Xiele Wu, Qiulin Wang, Menghan Xia, Xintao Wang, Xiaohong Liu, Fei Yang, Pengfei Wan, Di Zhang, Kun Gai, Yujiu Yang, and Wanli Ouyang. Improving video generation with human feedback. In *Advances* *in Neural Information Processing Systems*, volume 38, 2025b. URL https://proceedings.neurips. cc/paper\_files/paper/2025/hash/76227feb18ea0ee40bd15cf02c33e18e-Abstract-Confere nce.html.

Kunhao Liu, Wenbo Hu, Jiale Xu, Ying Shan, and Shijian Lu. Rolling Forcing: Autoregressive long video diffusion in real time. In *International Conference on Learning Representations*, 2026c. URL https://arxiv.org/abs/2509.25161.

Cheng Lu and Yang Song. Simplifying, stabilizing and scaling continuous-time consistency models. In *International Conference on Learning Representations*, pages 50611–50649, 2025. URL https: //arxiv.org/abs/2410.11081.

Simian Luo, Yiqin Tan, Longbo Huang, Jian Li, and Hang Zhao. Latent consistency models: Synthesizing high-resolution images with few-step inference. *arXiv preprint arXiv:2310.04378*, 2023. URL https://arxiv.org/abs/2310.04378.

Yihong Luo, Tianyang Hu, Weijian Luo, and Jing Tang. TDM-R1: Reinforcing few-step diffusion models with non-differentiable reward. In *International Conference on Machine Learning*, pages 82382–82399, 2026a. URL https://proceedings.mlr.press/v306/luo26j.html.

Yihong Luo, Tianyang Hu, and Jing Tang. Reinforcing diffusion models by direct group preference optimization. In *International Conference on Learning Representations*, 2026b. URL https://proc eedings.iclr.cc/paper\_files/paper/2026/hash/244da015b91e64f2d9362703fa2a902b-Abs tract-Conference.html.

Zichen Miao, Zhengyuan Yang, Kevin Lin, Ze Wang, Zicheng Liu, Lijuan Wang, and Qiang Qiu. Tuning timestep-distilled diffusion model using pairwise sample optimization. In *International* *Conference on Learning Representations*, 2025. URL https://proceedings.iclr.cc/paper\_files/ paper/2025/hash/243697ace81f57daef8737ff2c5cffd3-Abstract-Conference.html.

MiniMax. MiniMax H3: An open model breaking the boundaries between tasks and modalities.

https://www.minimax.io/blog/minimax-h3, 2026.

Lorenzo Mur-Labadia, Matthew Muckley, Amir Bar, Mahmoud Assran, Koustuv Sinha, Michael Rabbat, Yann LeCun, Nicolas Ballas, and Adrien Bardes. V-JEPA 2.1: Unlocking dense features in video self-supervised learning. *arXiv preprint arXiv:2603.14482*, 2026. URL https://arxiv.org/ abs/2603.14482.

Owen Oertell, Jonathan Daniel Chang, Yiyi Zhang, Kianté Brantley, and Wen Sun. RL for consistency models: Reward guided text-to-image generation with fast inference. *Reinforcement Learning* *Journal*, 4:1656–1673, 2024. URL https://rlj.org/papers/oertell2024consistency.

Yann Ollivier, Ludovic Arnold, Anne Auger, and Nikolaus Hansen. Information-geometric optimization algorithms: A unifying picture via invariance principles. *Journal of Machine Learning* *Research*, 18(18):1–65, 2017. URL https://jmlr.org/papers/v18/14-467.html.

Maxime Oquab, Timothée Darcet, Théo Moutakanni, Huy Vo, Marc Szafraniec, Vasil Khalidov, Pierre Fernandez, Daniel Haziza, Francisco Massa, Alaaeldin El-Nouby, Mahmoud Assran, Nicolas Ballas, Wojciech Galuba, Russell Howes, Po-Yao Huang, Shang-Wen Li, Ishan Misra, Michael Rabbat, Vasu Sharma, Gabriel Synnaeve, Hu Xu, Hervé Jégou, Julien Mairal, Patrick Labatut, Armand Joulin, and Piotr Bojanowski. DINOv2: Learning robust visual features without supervision. *arXiv preprint arXiv:2304.07193*, 2023. URL https://arxiv.org/abs/2304.07193.

Pika Research. Pika H3 Flex Technical Deep Dive. https://pika.art/blog/pika-h3-flex-resea rch, 2026.

Mihir Prabhudesai, Russell Mendonca, Zheyang Qin, Katerina Fragkiadaki, and Deepak Pathak. Video diffusion alignment via reward gradients. *arXiv preprint arXiv:2407.08737*, 2024.

Alec Radford, Jong Wook Kim, Chris Hallacy, Aditya Ramesh, Gabriel Goh, Sandhini Agarwal, Girish Sastry, Amanda Askell, Pamela Mishkin, Jack Clark, Gretchen Krueger, and Ilya Sutskever. Learning transferable visual models from natural language supervision. In *International Conference* *on Machine Learning*, pages 8748–8763, 2021. URL https://proceedings.mlr.press/v139/radfo rd21a.html.

Tim Salimans and Jonathan Ho. Progressive distillation for fast sampling of diffusion models. In *International Conference on Learning Representations*, 2022. URL https://arxiv.org/abs/2202.0 0512.

Axel Sauer, Frederic Boesel, Tim Dockhorn, Andreas Blattmann, Patrick Esser, and Robin Rombach. Fast high-resolution image synthesis with latent adversarial diffusion distillation. In *SIGGRAPH* *Asia Conference Papers*, pages 1–11, 2024a. URL https://arxiv.org/abs/2403.12015.

Axel Sauer, Dominik Lorenz, Andreas Blattmann, and Robin Rombach. Adversarial diffusion distillation. In *European Conference on Computer Vision*, pages 87–103, 2024b. URL https://arxiv. org/abs/2311.17042.

Christoph Schuhmann. CLIP+MLP aesthetic score predictor. GitHub repository, 2022. URL

https://github.com/christophschuhmann/improved-aesthetic-predictor.

Pier Giuseppe Sessa, Robert Dadashi, Léonard Hussenot-Desenonges, Johan Ferret, Nino Vieillard, Alexandre Ramé, Bobak Shahriari, Sarah Perrin, Abram Friesen, Geoffrey Cideron, Sertan Girgin, Piotr Stanczyk, Andrea Michi, Danila Sinopalnikov, Sabela Ramos Garea, Amélie Héliou, Aliaksei Severyn, Matthew Hoffman, Nikola Momchev, and Olivier Bachem. BOND: Aligning LLMs with best-of-N distillation. In *International Conference on Learning Representations*, pages 59040–59060, 2025. URL https://proceedings.iclr.cc/paper\_files/paper/2025/hash/947f37882a394140 f7add476bb99d1d3-Abstract-Conference.html.

Neta Shaul, Chao Liu, Arash Vahdat, and Julius Berner. Parallel decoding distillation for fast image and video generation. *arXiv preprint arXiv:2607.26004*, 2026. URL https://arxiv.org/abs/2607 .26004.

Yang Song, Jascha Sohl-Dickstein, Diederik P. Kingma, Abhishek Kumar, Stefano Ermon, and Ben Poole. Score-based generative modeling through stochastic differential equations. In *International* *Conference on Learning Representations*, 2021. URL https://arxiv.org/abs/2011.13456.

Yang Song, Prafulla Dhariwal, Mark Chen, and Ilya Sutskever. Consistency models. In *International* *Conference on Machine Learning*, pages 32211–32252, 2023. URL https://arxiv.org/abs/2303.0 1469.

Stability AI. Stable Diffusion 3.5 Medium. Official model card, 2024. URL https://huggingface. co/stabilityai/stable-diffusion-3.5-medium.

Peng Sun, Zhenglin Cheng, Deyuan Liu, Jun Xie, Xinyi Shang, and Tao Lin. Three-body scattering for generative modeling. *arXiv preprint arXiv:2607.18198*, 2026a. URL https://arxiv.org/abs/ 2607.18198.

Peng Sun, Xinyi Shang, Zhenglin Cheng, Deyuan Liu, Tao Lin, and Zhiqiang Shen. Duality models: An embarrassingly simple one-step generation paradigm. In *Advances in Neural Information* *Processing Systems*, 2026b. URL https://neurips.cc/virtual/2026/poster/148859. To appear.

Team Wan, Ang Wang, Baole Ai, Bin Wen, Chaojie Mao, Chen-Wei Xie, Di Chen, Feiwu Yu, Haiming Zhao, Jianxiao Yang, Jianyuan Zeng, Jiayu Wang, Jingfeng Zhang, Jingren Zhou, Jinkai Wang, Jixuan Chen, Kai Zhu, Kang Zhao, Keyu Yan, Lianghua Huang, Mengyang Feng, Ningyi Zhang, Pandeng Li, Pingyu Wu, Ruihang Chu, Ruili Feng, Shiwei Zhang, Siyang Sun, Tao Fang, Tianxing Wang, Tianyi Gui, Tingyu Weng, Tong Shen, Wei Lin, Wei Wang, Wei Wang, Wenmeng Zhou, Wente Wang, Wenting Shen, Wenyuan Yu, Xianzhong Shi, Xiaoming Huang, Xin Xu, Yan Kou, Yangyu Lv, Yifei Li, Yijing Liu, Yiming Wang, Yingya Zhang, Yitong Huang, Yong Li, You Wu, Yu Liu, Yulin Pan, Yun Zheng, Yuntao Hong, Yupeng Shi, Yutong Feng, Zeyinzi Jiang, Zhen Han, Zhi-Fan Wu, and Ziyu Liu. Wan: Open and advanced large-scale video generative models. *arXiv* *preprint arXiv:2503.20314*, 2025. URL https://arxiv.org/abs/2503.20314.

Zachary Teed and Jia Deng. RAFT: Recurrent all-pairs field transforms for optical flow. In *European* *Conference on Computer Vision*, 2020. URL https://arxiv.org/abs/2003.12039.

TensorArt. Stable Diffusion 3.5 Medium Turbo. Official model card, 2025. URL https://huggingf ace.co/tensorart/stable-diffusion-3.5-medium-turbo.

Andros Tjandra, Yi-Chiao Wu, Baishan Guo, John Hoffman, Brian Ellis, Apoorv Vyas, Bowen Shi, Sanyuan Chen, Matt Le, Nick Zacharov, Carleigh Wood, Ann Lee, and Wei-Ning Hsu. Meta Audiobox Aesthetics: Unified automatic quality assessment for speech, music, and sound. *arXiv* *preprint arXiv:2502.05139*, 2025. URL https://arxiv.org/abs/2502.05139.

Bram Wallace, Meihua Dang, Rafael Rafailov, Linqi Zhou, Aaron Lou, Senthil Purushwalkam, Stefano Ermon, Caiming Xiong, Shafiq Joty, and Nikhil Naik. Diffusion model alignment using direct preference optimization. In *Proceedings of the IEEE/CVF Conference on Computer Vision and* *Pattern Recognition*, pages 8228–8238, 2024.

Zhenglin Wan, Jiayu Chen, Zhengfeiyang Zhang, Pengfei Zhou, Wangbo Zhao, Fangyuan Kong, Pengfei Wan, Kun Gai, and Yang You. DiffusionART: Efficient, stable and scalable reinforcement of diffusion models. *arXiv preprint arXiv:2610.12572*, 2026. URL https://arxiv.org/abs/2610.1 2572.

Fu-Yun Wang, Zhaoyang Huang, Alexander William Bergman, Dazhong Shen, Peng Gao, Michael Lingelbach, Keqiang Sun, Weikang Bian, Guanglu Song, Yu Liu, Xiaogang Wang, and Hongsheng Li. Phased consistency models. In *Advances in Neural Information Processing Systems*, volume 37, pages 83951–84009, 2024. URL https://arxiv.org/abs/2405.18407.

Wenhao Wang and Yi Yang. VidProM: A million-scale real prompt-gallery dataset for text-to-video diffusion models. In *Advances in Neural Information Processing Systems*, volume 37, pages 65618– 65642, 2024. URL https://proceedings.neurips.cc/paper\_files/paper/2024/hash/78b3e78 36e3b7dea79d809b0c99cb097-Abstract-Datasets\_and\_Benchmarks\_Track.html.

Junyi Wu, Weijian Luo, Haoyang Zheng, Ruizhe Zhang, and Guang Lin. Diff-Instruct with diffused reward: Towards principled one-step generator RL. In *Advances in Neural Information Processing* *Systems*, 2026. URL https://neurips.cc/virtual/2026/poster/153078. To appear.

Xiaoshi Wu, Yiming Hao, Keqiang Sun, Yixiong Chen, Feng Zhu, Rui Zhao, and Hongsheng Li. Human Preference Score v2: A solid benchmark for evaluating human preferences of text-to-image synthesis. *arXiv preprint arXiv:2306.09341*, 2023. URL https://arxiv.org/abs/2306.093 41.

Jiazheng Xu, Xiao Liu, Yuchen Wu, Yuxuan Tong, Qinkai Li, Ming Ding, Jie Tang, and Yuxiao Dong. ImageReward: Learning and evaluating human preferences for text-to-image generation. In *Advances in Neural Information Processing Systems*, volume 36, pages 15903–15935, 2023. URL https://arxiv.org/abs/2304.05977.

Yixian Xu, Yuanrui Zhang, Shengjie Luo, Kaiyuan Gao, Liwei Wang, and Di He. Designing reinforcement learning for diffusion models: A unified path-space view. In *Advances in Neural* *Information Processing Systems*, 2026. URL https://neurips.cc/virtual/2026/poster/155438. To appear.

Shuchen Xue, Chongjian Ge, Shilong Zhang, Yichen Li, and Zhi-Ming Ma. Advantage weighted matching: Aligning RL with pretraining in diffusion models. In *International Conference on Machine* *Learning*, pages 143146–143169, 2026. URL https://proceedings.mlr.press/v306/xue26c.ht ml.

Zeyue Xue, Jie Wu, Yu Gao, Fangyuan Kong, Lingting Zhu, Mengzhao Chen, Zhiheng Liu, Wei Liu, Qiushan Guo, Weilin Huang, and Ping Luo. DanceGRPO: Unleashing GRPO on visual generation. *arXiv preprint arXiv:2505.07818*, 2025.

Jiawei Yang, Zhengyang Geng, Xuan Ju, Yonglong Tian, and Yue Wang. Representation Fréchet loss for visual generation. In *Advances in Neural Information Processing Systems*, 2026. URL https://neurips.cc/virtual/2026/poster/154990. To appear.

Tianwei Yin, Michaël Gharbi, Taesung Park, Richard Zhang, Eli Shechtman, Frédo Durand, and William T. Freeman. Improved distribution matching distillation for fast image synthesis. In *Advances in Neural Information Processing Systems*, volume 37, pages 47455–47487, 2024a. URL https://arxiv.org/abs/2405.14867.

Tianwei Yin, Michaël Gharbi, Richard Zhang, Eli Shechtman, Frédo Durand, William T. Freeman, and Taesung Park. One-step diffusion with distribution matching distillation. In *Proceedings of the* *IEEE/CVF Conference on Computer Vision and Pattern Recognition*, pages 6613–6623, 2024b.

Jiawei Zhang, Ziyu Wan, Nanye Ma, Long Zhao, Dong Chen, Hongyu Liu, Qifeng Chen, and Dongdong Chen. Simplifying and improving on-policy distillation for few-step diffusion. *arXiv* *preprint arXiv:2610.18472*, 2026. URL https://arxiv.org/abs/2610.18472.

Kaiwen Zheng, Huayu Chen, Haotian Ye, Haoxiang Wang, Qinsheng Zhang, Kai Jiang, Hang Su, Stefano Ermon, Jun Zhu, and Ming-Yu Liu. DiffusionNFT: Online diffusion reinforcement with forward process. In *International Conference on Learning Representations*, 2026a.

Kaiwen Zheng, Guande He, Min Zhao, Jintao Zhang, Huayu Chen, Jianfei Chen, Chen-Hsuan Lin, Ming-Yu Liu, Jun Zhu, and Qianli Ma. Causal-rCM: A unified teacher-forcing and self-forcing open recipe for autoregressive diffusion distillation in streaming video generation and interactive world models. *arXiv preprint arXiv:2606.25473*, 2026b. URL https://arxiv.org/abs/2606.25473.

Kaiwen Zheng, Yuji Wang, Qianli Ma, Huayu Chen, Jintao Zhang, Yogesh Balaji, Jianfei Chen, Ming- Yu Liu, Jun Zhu, and Qinsheng Zhang. Large scale diffusion distillation via score-regularized

continuous-time consistency. In *International Conference on Learning Representations*, pages 2582–

2603, 2026c. URL https://arxiv.org/abs/2510.08431.

Hongzhou Zhu, Min Zhao, Guande He, Hang Su, Chongxuan Li, and Jun Zhu. Causal Forcing: Autoregressive diffusion distillation done right for high-quality real-time interactive video generation. In *International Conference on Machine Learning*, pages 168030–168049, 2026. URL https://proceedings.mlr.press/v306/zhu26bf.html.

Junhao Zhuang, Shiyi Zhang, Yuxuan Bian, Yaowei Li, Yawen Luo, Yijun Liu, Weiyang Jin, Songchun Zhang, Xianglong He, Xuying Zhang, Haoran Li, Haoyang Huang, Zeyue Xue, and Nan Duan. Self Gradient Forcing: Native long video extrapolation. *arXiv preprint arXiv:2607.20368*, 2026. URL https://arxiv.org/abs/2607.20368.

## Appendix Contents

## A Related Work

A.1 Few-step Acceleration for Generative Models . . . . . . . . . . . . . . . . . . . . . . .

A.2 Reinforcement Learning for Multi-step Diffusion . . . . . . . . . . . . . . . . . . . . .

A.3 Reinforcement Learning for Few-step Generators . . . . . . . . . . . . . . . . . . . . .

A.4 Best-of-*N* Distillation for Language Models . . . . . . . . . . . . . . . . . . . . . . . .

## B Experiment Details

B.1 Text-to-Image Generation . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

B.2 Text-to-Video Generation . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

B.3 Joint Audio–Video Generation . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

B.4 Autoregressive Video Generation . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

B.5 Diversity Analysis . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

## C Additional Qualitative Comparisons

C.1 Text-to-Video Generation on Wan2.1-T2V-1.3B . . . . . . . . . . . . . . . . . . . . . .

C.2 Text-to-Video Generation on Wan2.1-T2V-14B . . . . . . . . . . . . . . . . . . . . . . .

C.3 Joint Audio–Video Generation on MiniMax-H3 . . . . . . . . . . . . . . . . . . . . . .

## D Theoretical Analysis

D.1 Rank Selection and the RL Objective . . . . . . . . . . . . . . . . . . . . . . . . . . . .

D.2 BoN and Top-*k* Special Cases . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

D.3 The On-Policy Case: *β* = 0 . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

D.4 The Mixture Objective and the Endpoints of *ρ* . . . . . . . . . . . . . . . . . . . . . . .

D.5 Fixed Points and the Limiting Clean Policy . . . . . . . . . . . . . . . . . . . . . . . .

D.6 EMA Lag and the Endpoints of *β* . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

D.7 A Reward Improvement Bound . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

D.8 DMD Surrogate and Backpropagation . . . . . . . . . . . . . . . . . . . . . . . . . . .

## Appendix A. Related Work

**A.1 Few-step Acceleration for Generative Models**

Progressive distillation (Salimans and Ho, 2022) iteratively trains a student

**Trajectory distillation.**

to replace two teacher steps with one. *π*-Flow (Chen et al., 2026) matches teacher velocities along

student trajectories, learning a velocity policy that advances solver substeps without extra network

evaluations. PDD (Shaul et al., 2026) predicts multiple denoising steps per network evaluation

by learning mean velocities without derivative regression. PTD (Feng et al., 2026) fits polynomial

trajectory segments using teacher guidance along student paths, discarding its curvature head at

inference. SMD (Zhang et al., 2026) combines on-policy velocity regression with a training-only

proxy for within-step variation and repulsion from weaker teacher predictions.

Consistency Models (Song et al., 2023) map points along

**Consistency and flow-map learning.**

a denoising trajectory to a shared endpoint, supporting both distillation and standalone training.

LCM (Luo et al., 2023) extends consistency distillation to guided latent diffusion for high-resolution

synthesis. PCM (Wang et al., 2024) supports refinement across multiple sampling steps and extends

to video generation. sCM (Lu and Song, 2025) stabilizes training with revised architectures and

objectives. Shortcut Models (Frans et al., 2025) condition predictions on step size to accommodate

variable sampling budgets. MeanFlow (Geng et al., 2025) learns average velocities through an

identity relating them to instantaneous velocities. Duality Models (Sun et al., 2026b) jointly train

instantaneous-velocity and flow-map heads on each sample using a shared backbone.

DMD (Yin et al., 2024a,b) matches student outputs to a

**Distribution matching and GANs.**

pretrained diffusion teacher using target and generated scores. Its improved formulation replaces

paired regression with real-image adversarial supervision across multiple steps. ADD (Sauer et al.,

2024b) combines teacher score distillation with an adversarial loss. LADD (Sauer et al., 2024a) uses

latent diffusion features for adversarial supervision.

FD-Loss (Yang et al., 2026) optimizes Fréchet distance in

**Feature-space distribution matching.**

frozen feature spaces, decoupling moment estimation from minibatches. Drifting Models (Deng

et al., 2026) train one-step generators through attraction to real samples and repulsion from gener-

ated ones. W-Flow (Han et al., 2026a) guides a one-step generator along the Wasserstein gradient

flow of Sinkhorn divergence. TBSM (Sun et al., 2026a) derives energy-distance descent targets,

attracting each generated sample toward a real sample and repelling it from an independent one.

TwinFlow (Cheng et al., 2026) uses negative time and APEX (Liu et al., 2026b)

**Hybrid methods.**

uses condition shifting to construct internal generated-distribution score branches. Both integrate

consistency or flow-map objectives with internal distribution-matching corrections, avoiding a

separate fake-score critic. rCM (Zheng et al., 2026c) augments continuous-time consistency with

score distillation as a long-skip regularizer. AnyFlow (Gu et al., 2026) unifies flow-map training, on-

policy DMD, and flow-map backward simulation to support variable inference budgets. IDM (Liu

et al., 2026a) couples internal DMD with EMA-based feature-moment matching. Live Avatar (Huang

et al., 2025b) distills a bidirectional video model into a causal few-step generator for real-time

streaming avatars.

**A.2 Reinforcement Learning for Multi-step Diffusion**

Extending beyond inference acceleration, DDPO (Black et al., 2024)

**Online reverse-pass RL.**

formulates the multi-step denoising chain as a sequential decision process and optimizes terminal

rewards with policy gradients. DPOK (Fan et al., 2023) combines online policy optimization with KL

regularization toward a pretrained diffusion policy. Both frameworks optimize black-box rewards

through tractable stochastic transition likelihoods. Flow-GRPO (Liu et al., 2025a) extends policy

gradients to flow matching through an ODE-to-SDE conversion, while DanceGRPO (Xue et al., 2025)

develops group-relative policy optimization across image and video generation. MixGRPO (Li et al.,

2026) confines stochastic sampling and GRPO updates to a localized sliding window, maintaining

deterministic ODE sampling outside it.

DiffusionNFT (Zheng et al., 2026a) applies forward noising to reward-

**Online forward-pass RL.**

labeled samples to train implicit positive and negative velocity predictors, avoiding transition

likelihoods and permitting black-box solvers. AWM (Xue et al., 2026) optimizes advantage-weighted

flow matching on generated samples. DGPO (Luo et al., 2026b) optimizes group preferences

through a forward objective supporting deterministic ODE sampling. DiffusionART (Wan et al.,

2026) aggregates reward–endpoint covariance into a shared prompt-level direction and regresses

velocity predictions at reverse-rollout states toward guided targets, pairing this update with drift-

dependent restoration and trust-region masking for stability. RVM (Choi et al., 2026) formulates

diffusion RL directly as reward-weighted velocity matching paired with an anchor regression term,

avoiding likelihood ratios while unifying velocity-based updates such as DiffusionNFT. A path-

space analysis (Xu et al., 2026) relates reverse-trajectory and forward-matching updates through

their gradient estimators.

On fixed preference datasets, Diffusion-DPO (Wallace et al., 2024) optimizes

**Offline diffusion RL.**

diffusion policies using a likelihood lower bound, while FlowCPO (Han et al., 2026b) trains on

static pairs with a contrastive flow-matching surrogate for forward-KL alignment. In contrast,

reward backpropagation optimizes fresh samples by differentiating through the sampling trajectory.

ReFL (Xu et al., 2023) directly backpropagates ImageReward gradients through a late denoising

step, DRaFT (Clark et al., 2024) differentiates through full or truncated sampling chains, and

VADER (Prabhudesai et al., 2024) applies reward-gradient alignment to video diffusion. However,

this approach strictly requires differentiable reward models.

**A.3 Reinforcement Learning for Few-step Generators**

Moving beyond multi-step RL, DMDR (Jiang et al.,

**Pretrained-teacher distribution matching.**

2026) uses reward-tilted distillation with dynamic guidance and re-noising before joint DMD and

RL. RTDMD (Huang et al., 2026b) decomposes matching a reward-tilted teacher into distribution

matching and reward maximization. TDM-R1 (Luo et al., 2026a) combines surrogate-guided gener-

ator updates with distribution-level reverse-KL regularization to a pretrained teacher. DIDR (Wu

et al., 2026) applies integral KL to compare time-indexed noisy marginals of a reward-tilted clean

target. RMMD (Jacq et al., 2026) integrates reward optimization with moment-matching distillation.

DOLLAR (Ding et al., 2025) combines variational score and consistency distillation with latent

reward optimization for video.

DMDR (Jiang et al., 2026) backpropagates rewards

**Backpropagation through reward or its proxy.**

using ReFL (Xu et al., 2023) in its default configuration. RTDMD (Huang et al., 2026b) differentiates

rewards through the last sampling step, while DIDR (Wu et al., 2026) estimates reward gradients

through a short differentiable denoising chain of the frozen reference. LaSRO (Jia et al., 2025) learns a

differentiable latent-space surrogate for black-box rewards to optimize one- and two-step generators.

TDM-R1 (Luo et al., 2026a) parameterizes surrogate guidance through denoising predictions and

combines it with an EMA of the surrogate model as the reference, a dependence distinct from

the CFG scale. RG-LCD (Li et al., 2024a) incorporates reward feedback into latent consistency

distillation, while T2V-Turbo (Li et al., 2024b) combines video consistency distillation with mixed

image and video reward feedback.

RLCM (Oertell et al., 2024) applies policy gradients

**Likelihood and policy-ratio optimization.**

to consistency models whose predictions define Gaussian transition means. PSO (Miao et al.,

2025) optimizes timestep-distilled models via relative trajectory likelihoods, including with online

reward-ranked samples. RTDMD (Huang et al., 2026b) applies SubGRPO to stochastic sampling

steps alongside teacher matching and reward backpropagation. FestDPO (Lee et al., 2026) estimates

sample densities to approximate DPO likelihood terms. DMDR (Jiang et al., 2026) also supports

DPO and GRPO beyond its default ReFL configuration.

MeanFlowNFT (Huang et al., 2026c) adapts Diffu-

**Forward-pass RL with flow-map constraints.**

sionNFT to flow-map generators using the MeanFlow identity. FewStepRL (Lin et al., 2026) unifies

adaptations of multi-step RL objectives to few-step generators via a shared loss decomposition.

**A.4 Best-of-***N* **Distillation for Language Models**

The shared role of reward ranking in defining a distillation target culminates in Best-of-*N* distil-

lation, transferring selection among *N* responses into a language model to reduce sampling costs.

BOND (Sessa et al., 2025) combines forward and reverse KL objectives to match this target, while

iterative J-BOND updates it through an EMA anchor. BoNBoN (Gui et al., 2024) instead pairs

supervised learning on winning responses with contrastive training on best- and worst-of-*N* pairs.

## Appendix B. Experiment Details

**B.1 Text-to-Image Generation**

All image RL methods train generator LoRA adapters (r = 32, *α* = 64) at 512 × 512

**Training.**

resolution with AdamW, gradient clipping at 1.0, and CFG disabled (Tab. 8). Multi-step baselines

start from SD3.5-M with 10-step rollouts, whereas few-step methods start from the four-step SD3.5-

M-Turbo checkpoint with four-step rollouts. All baselines train for 1,000 updates with group size

*N* = 24 (except DiffusionNFT on OCR and PickScore), while DiffusionPOND uses *N* = 8, *ρ* = 0.5,

and *β* = 0.99 over 5,000 updates.

All models in Tab. 1 are evaluated at 1024 × 1024 resolution with deterministic paired

**Evaluation.**

seeds 42 + *i* for global prompt index *i*. Pretrained SD3.5-M and SD3.5-M-Turbo use their released

weights. All RL baselines are evaluated at update 1,000 and DiffusionPOND at update 5,000,

using EMA checkpoints for Flow-GRPO, DiffusionNFT, RTDMD, TDM-R1, MeanFlowNFT, and

DiffusionPOND, and online weights for DiffusionART.

For inference sampling, pretrained SD3.5-M uses 40-step Euler sampling with CFG scale 4.5 (NFE =

40×2). Multi-step RL checkpoints use 40-step sampling without CFG (NFE = 40). Few-step

checkpoints use four-step sampling without CFG (NFE = 4) under each method’s native schedule,

**Table 8. Training settings for text-to-image RL.**†DiffusionNFT uses (48, 24) for prompts/*N* on GenEval and

Multi-reward, (64, 16) on OCR, and (64, 18) on PickScore.‡AC-DMD teacher weight (GRPO KL is 0).

## Multi-step RL Few-step RL

## Parameter

## Flow- GRPO DiffusionNFT DiffusionART

## Setting Reward

**RTDMD** **TDM-R1 MeanFlowNFT DiffusionPOND**

## Prompt source

GenEval Flow-GRPO GenEval split

Single-reward OCR Flow-GRPO OCR split PickScore Pick-a-Pic (Kirstain et al., 2023)

Multi-reward GenEval, PickScore, CLIPScore, HPSv2.1 Flow-GRPO GenEval split

Rollout size 512 × 512 LoRA (r, *α*) (32, 64) Optimizer AdamW

Gradient clip 1.0 CFG Off

Initialization SD3.5-M SD3.5-M-Turbo

Rollout sampler SDE DPM2 Euler CPS Renoise Flow map Renoise Rollout steps Update budget 1,000 5,000 48 / 64†

Prompts / batch 24† Group size *N* 3 × 10−4 3 × 10−4 3 × 10−4 3 × 10−6 2.5 × 10−5 3 × 10−6 1 × 10−4 Generator LR

3 × 10−5 1 × 10−4 1 × 10−4

Critic LR – – – –

AdamW (*β*1, *β*2) (0.9, 0.999) (0.9, 0.999) (0.9, 0.999) (0.9, 0.999) (0, 0.999) (0.9, 0.999) (0.9, 0.99) 10−4 10−4 10−4 10−4 10−4 10−4 Weight decay 10−3‡ 10−3 10−4 KL coefficient (*ρ*, *β*) – – – – – – (0.5, 0.99)

namely CPS with noise level 0.9 for RTDMD, the two-time flow-map sampler for MeanFlowNFT,

and four-step renoise sampling for SD3.5-M-Turbo, TDM-R1, and DiffusionPOND.

Each metric in Tab. 1 corresponds to a fixed checkpoint and test split. GenEval is evaluated from

the GenEval-trained checkpoint on 2,212 images (553 test prompts with four seeds each), reporting

unweighted macro-averaged accuracy across the six GenEval categories. OCR accuracy is evaluated

from the OCR-trained checkpoint on the 1,018-prompt OCR test split, and PickScore is evaluated

from the PickScore-trained checkpoint. CLIPScore, HPSv2.1, Aesthetic Score, and ImageReward are

scored on the 2,212 images generated by the joint-reward checkpoint on the GenEval test split, while

pretrained SD3.5-M and SD3.5-M-Turbo share their 2,212 GenEval-split images across GenEval and

these metrics.

**B.2 Text-to-Video Generation**

Tabs. 9 and 10 summarize the training hyperparameters for the Wan2.1-T2V-1.3B com-

**Training.**

parison and the Wan2.1-T2V-14B scaling run. On Wan2.1-T2V-1.3B, all six methods optimize LoRA

adapters (r = 64, *α* = 64) on 50,000 DanceGRPO (Xue et al., 2025) prompts using 32 prompts

per batch, AdamW with learning rate 1 × 10−4and (*β*1, *β*2) = (0.9, 0.99), zero weight decay, and

1,000 updates without CFG. For the Wan2.1-T2V-14B scaling run, DiffusionPOND trains with

two-step rollouts at 480 × 480 over 81 frames under VideoReward (Liu et al., 2025b) weights

TA : MQ : VQ = 7 : 2 : 1 (Fig. 18).

All models in Tab. 3 are evaluated at 832 × 480 resolution with 81 frames at

**VBench evaluation.**

16 fps on all 944 VBench (Huang et al., 2024) prompts. Following rCM (Zheng et al., 2026c), we

use enhanced (augmented) prompts for video generation with five fixed seeds (0–4) per prompt,

yielding 4,720 videos per checkpoint, and score against the standard VBench prompts and dimen-

sions. Pretrained Wan2.1-T2V-1.3B and Wan2.1-T2V-1.3B-rCM use their released weights. All RL

methods are evaluated with online weights at 1,000 updates, along with the step-200 checkpoints

of DiffusionNFT and DiffusionART marked in Tab. 3. For inference sampling, Wan2.1-T2V-1.3B,

ReFL, Flow-GRPO Fast, and DiffusionNFT use 50-step Euler sampling with shift 5 and CFG scale

5 (NFE = 50×2), while DiffusionART uses 50-step Euler sampling with shift 5 without CFG

(NFE = 50). MeanFlowNFT uses its native four-step flow-map sampler with shift 5 without CFG

(NFE = 4), whereas Wan2.1-T2V-1.3B-rCM and DiffusionPOND use four-step stochastic rCM

sampling without CFG (NFE = 4).

We evaluate the same checkpoints (pretrained bases, 1,000-

**VidProM100 test set evaluation.**

update online checkpoints for all RL methods, and step-200 checkpoints for DiffusionNFT and

DiffusionART) on 100 fixed test prompts from VidProM (Wang and Yang, 2024) using the original

prompts without augmentation. Each checkpoint generates one 832 × 480, 81-frame video per

prompt at 16 fps with deterministic seed 312 + *i* for zero-based prompt index *i*, following the same

inference sampler, step count, shift, and CFG schedule as in VBench. We report the fixed-normalized

MQ, TA, and VQ scores from VideoReward (Liu et al., 2025b) averaged over all 100 prompts.

On Wan2.1-T2V-14B (Tab. 5), we evaluate the step-700

**Gemini-as-a-judge pairwise evaluation.**

online checkpoint of DiffusionPOND (NFE = 4) against pretrained Wan2.1-T2V-14B (NFE = 50×2)

and Wan2.1-T2V-14B-rCM (NFE = 4) on 100 VidProM (Wang and Yang, 2024) prompts, generating

81-frame videos at 1280 × 720 resolution and 16 fps. Gemini 3.8 Flash scores each pair across both

presentation orders using the evaluation template in Appendix E of SMD (Zhang et al., 2026).

**B.3 Joint Audio–Video Generation**

Tab. 11 gives the settings for the run shown in Fig. 9.

**Training.**

We evaluate LightX2V v1.2 (4 steps), HyperFlow H3 Flash (6 steps), PDD (Shaul

**Evaluation.**

et al., 2026) (8 steps), SMD T2VA (Zhang et al., 2026) (8 steps), FastH3 v2 (8 steps), Pika (6 steps),

and our step-400 checkpoint (Pika’s 6-step official schedule) on 60 prompts we collected from

community usage with seeds 0 and 1 (120 samples per model), generating 5 s clips at 1344 × 768

resolution and 24 fps. For video evaluation, VA-Judger (Huang et al., 2026a) runs in batch-invariant

mode, averages scores across swapped pair orderings, and normalizes scores to \[0, 1\]. For audio

evaluation, we report PAM (Deshmukh et al., 2024) and the Production Quality (PQ) metric from

Audiobox Aesthetics (Tjandra et al., 2025).

**B.4 Autoregressive Video Generation**

Tab. 12 summarizes the training settings for the two autoregressive video RL runs in

**Training.**

Fig. 11. Both runs start from four-step Stage 2 self-forcing DMD (Huang et al., 2025a) checkpoints

of Causal-rCM (Zheng et al., 2026b) built on Wan2.1-T2V-1.3B (Team Wan et al., 2025), using

![Table 10](assets/diffusionpond-scalable-and-online-reinforcement-learning-for-few-step-diffusion--6724c440/table-02.png)

## Parameter

Prompt source Rollout size Reward model TA : MQ : VQ LoRA (r, *α*)

Prompts / batch Optimizer

AdamW (*β*1, *β*2) Weight decay Gradient clip Update budget CFG

## Few-step RL

## DiffusionPOND

Initialization Wan2.1-T2V-1.3B-rCM

Rollout sampler Renoise Rollout steps Group size *N* Generator LR

1 × 10−4

Critic LR

KL coefficient (*ρ*, *β*) (0.5, 0.99)

**Table 10. Training settings on Wan2.1-T2V-14B.**

## Parameter

Prompt source DanceGRPO (Xue et al., 2025) (50,000 prompts) Rollout size 480 × 480, 81 frames at 16 fps

Reward model VideoReward (Liu et al., 2025b)

TA : MQ : VQ 7 : 2 : 1 LoRA (r, *α*) (64, 64)

Prompts / batch Optimizer AdamW

AdamW (*β*1, *β*2) (0.9, 0.99) Weight decay Gradient clip 1.0 Update budget CFG Off

Initialization Wan2.1-T2V-14B-rCM

Rollout sampler Renoise Rollout steps Group size *N* 1 × 10−4 Generator LR

1 × 10−4

Critic LR

KL coefficient (*ρ*, *β*) (0.5, 0.99)

## DiffusionPOND

sCM initialization for chunk size 3 and dCM initialization for chunk size 1 (measured in latent

![Figure 18](assets/diffusionpond-scalable-and-online-reinforcement-learning-for-few-step-diffusion--6724c440/figure-17.png)

**Figure 18. Training rewards on Wan2.1-T2V-14B.** The curves show fixed-normalized rewards from the online

policy over updates 10–700 with debiased EMA smoothing at decay 0.99.

**Table 11. Training settings on MiniMax-H3.**

## Parameter

Prompt source VGGSound (Chen et al., 2020) (1,000 prompts) Rollout size 832 × 480, 124 frames at 24 fps Reward model VA-Judger (Huang et al., 2026a) LoRA (r, *α*) (128, 128)

Prompts / batch Optimizer AdamW

AdamW (*β*1, *β*2) (0.9, 0.99) Weight decay Gradient clip 1.0 Update budget CFG Off

Initialization Pika (Pika Research, 2026)

Rollout sampler Renoise Rollout steps Group size *N* 1 × 10−4 Generator LR

1 × 10−4

Critic LR

KL coefficient (*ρ*, *β*) (0.5, 0.98)

## DiffusionPOND

frames). Both follow the bidirectional Wan2.1-T2V-1.3B video RL protocol (Tab. 9) with independent

bidirectional Wan score-critic LoRAs and four-step chunkwise rollouts over 400 updates.

**Table 12. Training settings for autoregressive video RL on Causal-rCM.**

**Parameter** **Chunk size 3** **Chunk size 1**

Prompt source DanceGRPO (Xue et al., 2025) (50,000 prompts) Rollout size 832 × 480, 81 frames at 16 fps Reward model VideoReward (Liu et al., 2025b) TA : MQ : VQ 3 : 1 : 0 LoRA (r, *α*) (64, 64)

Prompts / batch Optimizer AdamW

AdamW (*β*1, *β*2) (0.9, 0.99) Weight decay Gradient clip 1.0 Update budget

**Table 12. Training settings for autoregressive video RL on Causal-rCM (continued).**

**Parameter** **Chunk size 3** **Chunk size 1**

CFG Off

Initialization Causal-rCM (sCM + SF-DMD) Causal-rCM (dCM + SF-DMD)

Chunk size (latent frames) Rollout sampler Renoise Rollout steps Group size *N* 1 × 10−4 Generator LR

1 × 10−4

Critic LR

KL coefficient (*ρ*, *β*) (0.5, 0.99)

**B.5 Diversity Analysis**

We compare the Wan2.1-T2V-1.3B-rCM initialization with the step-1,000 online check-

**Protocol.**

point of DiffusionPOND (*N* = 8, *ρ* = 0.5, *β* = 0.99) on the 100 VidProM (Wang and Yang, 2024)

prompts, generating eight videos per prompt under matched seeds and the same four-step sampler

(28 within-prompt pairs per prompt). We average pairwise distances within each prompt, weight

all 100 prompts equally, and compute paired 95% percentile CIs for relative changes via 10,000

prompt-level bootstrap replicates.

For appearance and semantics, we average CLS tokens from DINOv2-L (Oquab et al.,

**Metrics.**

2023) and visual embeddings from CLIP-L/14 (Radford et al., 2021) over 16 evenly spaced center-

cropped frames and compute cosine distance. For motion, we extract RAFT (Teed and Deng, 2020)

optical flow over 1/8 s intervals at 16 evenly spaced timestamps and average Hellinger distances

between magnitude-weighted eight-bin histograms of undirected orientation (HOOF, Chaudhry

et al., 2009). For spatiotemporal diversity, a frozen V-JEPA 2.1 (Mur-Labadia et al., 2026) ViT-L/16

encoder (384 × 384) processes two stride-four 16-frame views (starting at frames 0 and 20), spatially

pooled at eight temporal positions per view, using cosine distance on the view-and-time average

(pooled) and concatenation (ordered).

**Table 13. Within-prompt seed diversity on VidProM.** Mean pairwise distances across 100 prompts (8 seeds

each), relative changes against the rCM initialization, and paired 95% bootstrap CIs (10,000 replicates).

## Metric rCM init. DiffusionPOND

**Change (%)** **95% CI (%)**

DINOv2-L 0.3048 0.2814 −7.67 \[−11.84, −3.59\]

CLIP-L/14 0.1226 0.1241 +1.29 \[−4.10, +7.68\]

RAFT/HOOF 0.4290 0.4234 −1.32 \[−3.25, +0.40\]

V-JEPA 2.1 (pooled) 0.0637 0.0605 −4.91 \[−9.62, −0.56\]

V-JEPA 2.1 (ordered) 0.0910 0.0874 −3.96 \[−7.19, −0.84\]

In Tab. 13, DiffusionPOND avoids mode collapse after 1,000 updates. CLIP-L/14 (+1.29%)

**Results.**

and RAFT/HOOF (−1.32%) show no significant change (95% CIs span zero), while DINOv2-L

(−7.67%) and V-JEPA 2.1 (−4.91% pooled, −3.96% ordered) decrease modestly. Fig. 19 shows that

matched seeds preserve diverse layouts, viewpoints, and lighting with cleaner visuals.

## rCM initialization

**Prompt:** Walking down a long hallway in a mansion

**Prompt:** A lush forest with towering trees and dappled sunlight

**Prompt:** An aerial view of the Bhangarh Fort complex

**DiffusionPOND (step 1,000)**

**Figure 19. Matched-seed diversity on three VidProM prompts.** rCM initialization (left) vs. DiffusionPOND

at 1,000 updates (right) across eight matched seeds in corresponding 2 × 4 positions (midpoint frame, 2.5 s).

## Appendix C. Additional Qualitative Comparisons

**C.1 Text-to-Video Generation on Wan2.1-T2V-1.3B**

Figs. 20–21 compare eight Wan2.1-T2V-1.3B models on four additional prompts (seed 42), showing

six frames per row at one-second intervals. DiffusionNFT and DiffusionART use 200-update

checkpoints, while the other trained models use 1,000 updates.

**Prompt:** A stylish woman strolls down a bustling Tokyo street, the warm glow of neon lights and...

**Wan2.1-1.3B**

## ReFL

## DiffusionNFT

## DiffusionART

(200 steps)

## Flow-GRPO Fast

## rCM

## MeanFlowNFT

## DiffusionPOND

(ours)

**Prompt:** An astronaut running through a narrow alley in Rio de Janeiro, Brazil. The astronaut is dressed in...

![Figure 20](assets/diffusionpond-scalable-and-online-reinforcement-learning-for-few-step-diffusion--6724c440/figure-18.png)

**Figure 20. Additional Wan2.1-T2V-1.3B comparisons.** Tokyo street (top) and Rio astronaut (bottom).

**Prompt:** A side profile shot of a woman with a dramatic backdrop of fireworks exploding in the distance...

**Wan2.1-1.3B**

## ReFL

## DiffusionNFT

## DiffusionART

(200 steps)

## Flow-GRPO Fast

## rCM

## MeanFlowNFT

## DiffusionPOND

(ours)

**Prompt:** A macro shot of a volcanic eruption in a coffee cup, capturing the dramatic moment in vivid...

![Figure 21](assets/diffusionpond-scalable-and-online-reinforcement-learning-for-few-step-diffusion--6724c440/figure-19.png)

**Figure 21. Additional Wan2.1-T2V-1.3B comparisons.** Fireworks (top) and Coffee volcano (bottom).

**C.2 Text-to-Video Generation on Wan2.1-T2V-14B**

Figs. 22–23 compare pretrained Wan2.1-T2V-14B (NFE = 50×2), Wan2.1-T2V-14B-rCM (NFE = 4),

and DiffusionPOND at step 700 (NFE = 4) on six additional prompts at 1280 × 720 resolution,

showing six evenly spaced frames per row.

**Prompt:** A close-up 3D animated scene of a short, fluffy monster kneeling beside a melting red

candle...

**Wan2.1-14B**

## rCM

## DiffusionPOND

(ours)

**Prompt:** A cinematic photograph in the style of a warm family moment, capturing a grandmother

with neatly combed grey hair standing behind a colorful birthday cake adorned with numerous

pink frosting candles and sprinkles...

**Wan2.1-14B**

## rCM

## DiffusionPOND

(ours)

**Prompt:** A dynamic photograph in the style of action sports imagery, capturing a golden retriever

dog sprinting full speed ahead after being released from its leash...

![Figure 22](assets/diffusionpond-scalable-and-online-reinforcement-learning-for-few-step-diffusion--6724c440/figure-20.png)

**Figure 22. Additional Wan2.1-T2V-14B comparisons.** Candle monster (top), Birthday candles (middle), and

Golden retriever (bottom).

**Prompt:** A close-up shot of a confident fashion influencer in a chic winter outfit, posing for a photo

shoot...

**Wan2.1-14B**

## rCM

## DiffusionPOND

(ours)

**Prompt:** A close-up portrait of a woman, her face illuminated by the side lighting, capturing her

delicate features and expressive eyes...

**Wan2.1-14B**

## rCM

## DiffusionPOND

(ours)

**Prompt:** A vintage-style photograph of a young woman in a flowing floral dress dropping a coin

![Figure 23](assets/diffusionpond-scalable-and-online-reinforcement-learning-for-few-step-diffusion--6724c440/figure-21.png)

**Figure 23. Additional Wan2.1-T2V-14B comparisons.** Winter portrait (top), Blue gown (middle), and Wishing

well (bottom).

**C.3 Joint Audio–Video Generation on MiniMax-H3**

Figs. 24–25 show four high-scoring cases selected after evaluation from the 60-prompt MiniMax-H3

subset, all at seed 1. We show the initial Pika LoRA and the DiffusionPOND checkpoint obtained

by directly training it for 400 updates, alongside FastH3 v2 and SMD T2VA (Zhang et al., 2026).

**Prompt:** A hiker ascends a winding mountain trail. Boots step on dirt and stone amid fabric

rustling, steady breathing, wind, and distant birds.

**FastH3 v2**

(8 steps)

**SMD T2VA**

(8 steps)

## Pika

(6 steps)

## DiffusionPOND

(6 steps)

5 s

**Prompt:** A golden retriever plays in a sunny backyard. The dog pants, its paws land on grass, and

![Figure 24](assets/diffusionpond-scalable-and-online-reinforcement-learning-for-few-step-diffusion--6724c440/figure-22.png)

**Figure 24. Additional MiniMax-H3 comparisons.** Hiking (top) and golden retriever (bottom). Each row

shows six frames at matched times and an independently peak-normalized waveform on the same 0–5 s axis.

Prompts are abridged.

**Prompt:** A cooking instructor explains, mixes, and pours ingredients. The soundscape includes

foreground speech, bowl handling, stirring, pouring, and utensil clinks.

**FastH3 v2**

(8 steps)

**SMD T2VA**

(8 steps)

## Pika

(6 steps)

## DiffusionPOND

(6 steps)

5 s

**Prompt:** An astronaut runs over the rocky lunar surface. Muffled breathing, suit and equipment

movement, and muted footfalls accompany a minimal ambient drone.

![Figure 25](assets/diffusionpond-scalable-and-online-reinforcement-learning-for-few-step-diffusion--6724c440/figure-23.png)

**Figure 25. Additional MiniMax-H3 comparisons.** Cooking tutorial (top) and an astronaut running on the

Moon (bottom). The row order, frame times, and waveform normalization match Fig. 24.

## Appendix D. Theoretical Analysis

We suppress conditioning on c, as results extend by averaging over c. In expectations, *r* denotes the

sampled reward. Clean policies precede noising, and scores apply to noisy marginals at 0 \< *t* \< 1.

Here *m* is the round and *k* is the retained count.

**Assumption D.1** (Common setup). *Assume finite expectations, domination to exchange limits and*

*integration, and vanishing boundary terms. The reference, positive, and negative policies remain fixed within*

*an update, even at β* = 0*.*

**D.1 Rank Selection and the RL Objective**

Ranking and quantile weighting are established tools in distributional optimization (Ollivier et al.,

2017). Here we specialize the positive and negative distributions to finite-candidate rank selection,

characterizing this construction through explicit density formulas and a rank-reward interpretation.

Density ratios below denote Radon–Nikodym derivatives with respect to the reference measure,

requiring no evaluable generator likelihood.

Let *F*(*u*) = Prx∼*π*  ̄θ \[*r*(x) ≤*u*\] be the reference reward cumulative distribution function (CDF), where

*u* ∈R is a reward threshold. When the reward is atomless, *F*(*r*(x)) is its percentile.

**Proposition D.1** (Positive and negative rank-selected policies). *Let N* ≥1 *independent candidates be*

*drawn from π*  ̄θ *and sorted by increasing reward. For scalar weights* 0 ≤*w*1 ≤· · · ≤*wN summing to one,*

*select rank i with probabilities wi and wN*+1−*i to define π*+*and π*−*, respectively, denoting the corresponding*

*operators on a reference policy by T*+*and T*−*. For reward percentile v* ∈\[0, 1\]*, define*

![Equation 13](assets/diffusionpond-scalable-and-online-reinforcement-learning-for-few-step-diffusion--6724c440/eq-13.png)

*N*1 *i* −1

*N* ∑

*h*(*v*) = *N* *wi* *i*=1

*vi*−1(1 −*v*)*N*−*i*. (14)

*Then h is nondecreasing,*R 1 0*h*(*v*) d*v* = 1*, and* 0 ≤*h*(*v*) ≤*NwN. If the reference reward is atomless, the*

*selected policies satisfy*

*π*−(x) = *π*  ̄θ(x)*h*(1 −*F*(*r*(x))).

*π*+(x) = *π*  ̄θ(x)*h*(*F*(*r*(x))), (15)

*With or without ties, rewards under π*+*stochastically dominate reference rewards, which stochastically*

*dominate rewards under π*−*. In particular,*

E*π*+*r* ≥E*π*  ̄θ*r* ≥E*π*−*r*. (16)

*Here stochastic dominance means an equal or greater probability of exceeding every reward threshold.*

For an atomless reward, a candidate of percentile *v* has rank *i* when exactly *i* −1 of the other

**Proof**

*N* −1 candidates have smaller rewards. Its selection probability is the corresponding binomial

probability times *wi*. Summing over ranks and *N* exchangeable positions gives (14). Reversing

ranks replaces *v* by 1 −*v*. Each binomial basis term integrates to 1/*N*, proving normalization. The

number of other candidates below this percentile is binomial and stochastically increases with *v*. Its

increasing expected rank weight proves monotonicity. Every rank weight is at most *wN*, giving the

bound. Nonuniform monotone weights give strictly increasing *h* on (0, 1).

For any increasing bounded function *g* of reward, the values *g*(*r*(x(*i*))) are sorted. Their weighted

average with increasing weights is at least their uniform average, by the nonnegative covariance

of two sorted sequences. Reversed weights give the opposite inequality. Taking expectations and

choosing *g*(*r*) = 1{*r* \> *u*} proves stochastic dominance, including ties. Integrability then gives

(16).

**Remark D.1** (Reward ties). *Break ties by i.i.d. continuous keys independent of the candidates, ordering by*

*reward then key. Define F*−(*u*) = Pr*π*  ̄θ \[*r* \< *u*\] *and*

Z *v*

*H*(*v*) =

0*h*(*v*′) d*v*′, 0 ≤*v* ≤1. (17)

*At u* = *r*(x) *with F*(*u*) \> *F*−(*u*)*, the exact ratios are*

*π*−(x) ,

*F*(*u*) −*F*−(*u*)

*π*  ̄θ(x) = *H*(1 −*F*−(*u*)) −*H*(1 −*F*(*u*))

*π*+(x)

*π*  ̄θ(x) = *H*(*F*(*u*)) −*H*(*F*−(*u*))

. (18)

*F*(*u*) −*F*−(*u*)

*The extended percentile is uniform on* \[*F*−(*u*), *F*(*u*)\]*, so averaging h*(*v*) *or h*(1 −*v*) *on that interval yields*

*the ratios. At zero width, continuity of h gives the limits h*(*F*(*u*)) *and h*(1 −*F*(*u*))*, recovering* (15)*.*

*Original-index tie-breaking yields the same marginal policies by exchangeability of tied i.i.d. candidates.*

For atomless reference rewards, substituting (15) into the reverse

**The regularized rank reward.**

KL divergence gives

*D*KL(*π*θ∥*π*+) = *D*KL(*π*θ∥*π*  ̄θ) −E*π*θ log *h*(*F*(*r*(x))), (19)

for a policy absolutely continuous with respect to the reference, provided the terms in the KL

identity are finite. Positive matching optimizes a rank reward with reference-KL regularization.

The exact positive target solves

maximize E*π* log *h*(*F*(*r*)) −*D*KL(*π*∥*π*  ̄θ). (20) *π*

In the presence of ties, *h*(*F*(*r*)) is replaced by the positive ratio in (18). While these identities hold

for clean policies, noisy matching is not asserted to optimize the original raw-reward expectation.

Finally, selection is invariant to strictly increasing reward transformations because they preserve

ranks.

**D.2 BoN and Top-***k* **Special Cases**

Setting *wN* = 1 in (14) gives *h*(*v*) = *NvN*−1and *H*(*v*) = *vN*. For atomless

**Best and worst of** *N*.

reference rewards,

*π*+(x) = *Nπ*  ̄θ(x)*F*(*r*(x))*N*−1, *π*−(x) = *Nπ*  ̄θ(x)\[1 −*F*(*r*(x))\]*N*−1. (21)

The rank reward is log *N* + (*N* −1) log *F*(*r*), recovering the BoN matching interpretation in

BOND (Sessa et al., 2025). Its additive constant does not affect policy optimization.

For 1 ≤*k* ≤*N*, use *wi* = 1{*i* \> *N* −*k*}/*k*. A sample of percentile *v*

**Top and bottom** *k* **of** *N*.

belongs to the top *k* exactly when at most *k* −1 other candidates have larger rewards. Therefore

![Equation 14](assets/diffusionpond-scalable-and-online-reinforcement-learning-for-few-step-diffusion--6724c440/eq-14.png)

*N*1 *i* −1

*N*

*i*=*N*−*k*+1

*hN*,*k*(*v*) =*N*

∑

*k*

*vi*−1(1 −*v*)*N*−*i*. (22)

For atomless rewards, substitute this multiplier into (15) and (19) to obtain the Top-*k*/Bottom-*k*

policies and their regularized rank reward. With ties, use its integral in (18). Top-*k* means uniform

selection among the top *k*, not selection of the *k*th-ranked candidate. The case *k* = 1 is BoN/WoN.

At *k* = *N*, *h* = 1 and both policies equal the reference. Increasing *k* cannot be modeled by replacing

*N* with *N*/*k* in the BoN power function.

When *N* is even and *k* = *N*/2, Top-*k* and Bottom-*k*

**Balanced partition and DiffusionNFT.**

partition all candidate indices under a shared ordering, including the tie-breaking rule. Choosing

either half with probability 1/2 and then drawing uniformly within it selects every index with

probability 1/*N*. Averaging over the i.i.d. reference candidates therefore gives

2*π*+ + 1

*π*  ̄θ =1

*π*  ̄θ,*t* =1

2*π*−,

*t*+ 1

2*π*+

2*π*− *t*. (23)

The first identity holds even with reward ties, while the second follows by applying the same

forward noising kernel to all three policies and invoking its linearity.

This is the balanced case of the complementary positive/negative decomposition in Diffusion-

NFT (Zheng et al., 2026a), with both class probabilities equal to 1/2. Here the positive-class

probability of a sample is its probability of ranking in the upper half against *N* −1 independent

reference candidates, using exchangeable tie-breaking as in App. D.1. Averaging this probability

under the reference gives 1/2, and the two conditional policies are precisely *π*+and *π*−.

**Proposition D.2** (Selection strength and target shift). *For a fixed reference and N, increasing k nonstrictly*

*weakens positive stochastic dominance and negative stochastic suppression, and every Top-k reward law*

*stochastically dominates the reference reward law. The expected percentile and KL bound are given below.*

*k* + 1 *D*KL(*π*+∥*π*  ̄θ) ≤log*N*

E*π*+*F*(*r*) = 1 − 2(*N* + 1),

*k*. (24)

*The percentile identity assumes an atomless reward law, while the KL bound applies to either selector with or*

*without ties.*

Pointwise averages of increasing bounded functions over Top-*k* are nonincreasing in *k* and

**Proof**

at least the average over all candidates, and taking expectations proves the ordering. The argument

reverses for Bottom-*k*. Under atomless rewards, percentiles are uniform and the *i*th expected order

statistic is *i*/(*N* + 1), whose average over the top *k* gives the first formula. For either selector, the

selected-to-reference density ratio is *N*/*k* times the conditional inclusion probability, so at most

*N*/*k* including ties. Taking the selected expectation of its logarithm yields the KL bound.

The bound controls target shift from the current reference. At *k* = *N*, both policies equal the

reference: the ideal *ρ* \< 1 optimum is the reference and *ρ* = 1 contrast vanishes. Keeping WoN

while widening only the positive selection would retain contrast. For *k* \> *N*/2, the selected

candidate sets overlap.

(Sensitivity of Top-*k* selection). *µ*, *ν,* TV*µ*, *ν*

**Proposition** **D.3** *For* *policies* *define*

sup*A* |*µ*(*A*) −*ν*(*A*)| *over measurable events A. Fix Top-k weights for T*+*, with the same reward and*

*consistent tie-breaking under both policies. Let M* ∼Binomial(*N*, TV(*µ*, *ν*))*. Then*

TV(*T*+(*µ*), *T*+(*ν*)) ≤E min{1, *M*/*k*} ≤min{1,*N*

*The same bound holds for the Bottom-k operator T*−*.*

![Equation 15](assets/diffusionpond-scalable-and-online-reinforcement-learning-for-few-step-diffusion--6724c440/eq-15.png)

*k*TV(*µ*, *ν*)}. (25)

Maximally couple each pair of candidates and take *N* independent copies. There are *M*

**Proof**

unequal pairs. Share the independent tie-breaking keys between paired positions so that common

candidates keep their relative order. Replacing one candidate changes the uniform empirical top-*k*

policy by TV at most 1/*k*: either it is absent on both sides, it replaces a selected member, or it moves

one common member across the cutoff. The triangle inequality over *M* replacements bounds the

conditional TV by min(1, *M*/*k*). Mixing these empirical policies and applying convexity of TV gives

the first inequality. Concavity of the clipped linear function gives the second. Reversing rewards

proves the negative version.

At *k* = 1, the first bound equals 1 −(1 −TV(*µ*, *ν*))*N*, whereas at *k* = *N*, the selector is the identity

and the bound reduces to TV(*µ*, *ν*). Increasing *k* reduces both this worst-case amplification and the

selection gain.

**D.3 The On-Policy Case:** *β* = 0

At *β* = 0, reference and online policies coincide at collection, but nonuniform monotone weights

alter the selected policy for nonconstant rewards, so that even at *ρ* = 0 the two critics fit different

distributions.

**Theorem D.4** (Ideal iterative improvement). *Let Fm be the reward CDF of π*θ*m at update round m.*

*Fix nonuniform monotone rank weights and use fresh independent candidates. With β* = *ρ* = 0*, exactly*

*matching each round’s clean positive policy gives*

*Fm*+1(*u*) = *H*(*Fm*(*u*)). (26)

*Since H*(*v*) \< *v for* 0 \< *v* \< 1*, reward improves by first-order stochastic dominance, strictly in expectation*

*for integrable nonconstant rewards. For bounded rewards, its expectation converges to the initial essential*

*supremum. These statements include ties. For BoN, Fm*(*u*) = *F*0(*u*)*Nm. For Top-k, use the integral of hN*,*k,*

*with strict improvement when k* \< *N.*

The selected reward CDF is the integral of the rank multiplier over the extended percentiles

**Proof**

up to *Fm*(*u*), including complete tie intervals, and is therefore *H*(*Fm*(*u*)). Because the weights are

nonuniform and monotone, the multiplier *h* is strictly increasing with mean one, so its integral up

to any interior point is strictly smaller than that point. This yields first-order stochastic dominance,

with a strictly larger expectation for nonconstant integrable rewards. Iterating this update produces

decreasing CDF values, and for *F*0(*u*) \< 1 their limit must be a fixed point of continuous *H* below

one, which can only be zero. This establishes concentration near the initial essential supremum,

with boundedness guaranteeing expected-reward convergence. Uniform weights, including Top-*N*,

instead yield *H*(*v*) = *v*.

The BoN case recovers the iterative-selection principle in BOND (Sessa et al., 2025). Selection

alone cannot discover rewards outside the initial support, and weaker selection does not guarantee

long-term diversity preservation. These guarantees describe exact distribution updates rather than

individual neural-network steps, so finite fitting error can outweigh selection gains (Thm. D.10).

The analysis in App. D.5 extends the clean convergence result to 0 \< *ρ* \< 1.

**Remark D.2** (Why the target must stay fixed within a round). *Let the reference vary with a clean policy*

*π under which the reward distribution is atomless with CDF F, so that F*(*r*(x)) *is uniform on* (0, 1) *for*

x ∼*π. Applying the selection operator T*+*to this moving reference yields*

Z 1

*D*KL(*π*∥*T*+(*π*)) = −

0log *h*(*v*) d*v*. (27)

*Because the density ratio is a percentile function, this quantity depends only on the fixed selection weights*

*and N. It equals N* −1 −log *N for BoN, with hN*,*k substituted for Top-k. Similarly, defining hρ*(*v*) =

(1 −*ρ*) + *ρh*(1 −*v*) *for the mixture yields*

Z 1 1*ρπ ρTπTπ*

*D*KL

![Equation 16](assets/diffusionpond-scalable-and-online-reinforcement-learning-for-few-step-diffusion--6724c440/eq-16.png)

0*hρ*(*v*) log *hρ*(*v*)

*h*(*v*)d*v*,

*For clean atomless policies, both objectives are constant in π when the targets move with it. Within-round*

*matching instead freezes the targets constructed from π*θ*m during optimization.*

**D.4 The Mixture Objective and the Endpoints of** *ρ*

**Proposition D.5** (Exact mixture gradient and its limit). *Fix positive and negative policies π*+, *π*−*, and*

*let G*θ *be differentiable with parameter-independent sampling noise. For* 0 ≤*ρ* \< 1*, assume that the noised*

*densities are smooth and positive, with dominated and integrable parameter derivatives and score integrands.*

*Then* (11) *is the gradient of* (10)*. At a fixed noise level t, if the first variation at π*− *tis likewise dominated, the*

*centered limit is*

*t*) −*ρD*KL(*π*− = E*π*θ,*t* log*π*− *D*KL(*π*mix,*t*∥*π*+ *t*∥*π*+ *t*)

lim . (29) *t* 1 −*ρ* *π*+ *ρ*↑1 *t*

*Averaging with λ*(*t*) *gives* (32) *when domination also holds over t, while gradient convergence additionally*

*requires domination of the score integrands as ρ* ↑1*.*

Fix *t*. Because only *π*θ,*t* depends on the generator parameters, ∇θ*π*mix,*t* = (1 −*ρ*)∇θ*π*θ,*t*.

**Proof**

Combining this identity withR∇θ*π*θ,*t* dx*t* = 0 yields

![Equation 17](assets/diffusionpond-scalable-and-online-reinforcement-learning-for-few-step-diffusion--6724c440/eq-17.png)

*D*KL*π*mix,*tπ* *t* (∇θ*π*θ,*t*) log*π*mix,*t*

∇θ 1 −*ρ*

![Equation 18](assets/diffusionpond-scalable-and-online-reinforcement-learning-for-few-step-diffusion--6724c440/eq-18.png)

dx*t*.

*π*+ *t*

The right-hand side differentiates the expectation of a test function equal to log(*π*mix,*t*/*π*+ *t*) at

current parameters. Reparameterizing that expectation gives the sample-space score difference

in (11), and averaging over *t* completes the proof of the gradient identity. The log ratio is frozen

at current parameters only when representing the first variation, while the original objective still

depends on the mixture.

For the endpoint, write *π*mix,*t* = *π*− *t*+ (1 −*ρ*)(*π*θ,*t* −*π*− *t*), so that a first-order expansion as *ρ* ↑1

yields

![Equation 19](assets/diffusionpond-scalable-and-online-reinforcement-learning-for-few-step-diffusion--6724c440/eq-19.png)

*t*) log *π*− (*π*θ,*t* −*π*− *tD*KL*π* *tπ*

*D*KL(*π*mix,*t*∥*π*+ dx*t* + *o*(1 −*ρ*). *π*+

*t*

*t*

Adding (1 −*ρ*)*D*KL(*π*− *t*∥*π*+ *t*) to the left-hand difference and dividing by 1 −*ρ* leaves

E*π*θ,*t* log(*π*− *t*/*π*+ *t*) in the limit. This proves (29). The stated domination permits time averaging and

gradient convergence.

At *ρ* = 0, (10) is ordinary reverse-KL matching to the positive policy. At

**The endpoints of** *ρ*.

*ρ* = 1, the online component vanishes from the comparison distribution, and the centered limit in

(29) gives

L1(θ) = E*t*,x*t*∼*π*θ,*t*

![Equation 20](assets/diffusionpond-scalable-and-online-reinforcement-learning-for-few-step-diffusion--6724c440/eq-20.png)

*λt* log*π* *t*x*t* *π*+ *t*(x*t*)

. (32)

This endpoint performs pure positive–negative contrast. For clean atomless rank selection, negat-

ing the log ratio in the endpoint objective gives log *h*(*F*(*r*)) −log *h*(1 −*F*(*r*)), nondecreasing with

reward. BoN recovers (*N* −1) log\[*F*(*r*)/(1 −*F*(*r*))\]. These rank formulas do not carry over un-

changed to noisy marginals. Intermediate *ρ* retains the online-density term while adding contrast.

A larger *ρ* need not improve practical training.

Differentiating *π*mix,*t* = (1 −*ρ*)*π*θ,*t* + *ρπ*− *t*with respect to x*t* and dividing

**Attraction and contrast.**

by *π*mix,*t* gives

*ωt*(x*t*) =*ρπ*− *t*(x*t*)

smix,*t* = (1 −*ωt*)sθ,*t* + *ωt*s−,*t*, *π*mix,*t*(x*t*). (33)

Subtracting this identity from s+,*t* gives (13). Because the weights are local responsibilities rather

than global mixture proportions, the negative weight grows where its relative density is high. With *t*/*π*−

both positive and negative policies fixed, the contrast term is the gradient of log(*π*+ *t*) with

respect to x*t*. At *ρ* = 1, (32) is linear in the current policy and has no self-density regularizer, so at a *t*/*π*−

single noise level, a relaxed unrestricted density optimum can concentrate on maxima of *π*+ *t*or

fail to exist when that ratio is unbounded.

**Proposition D.6** (Ideal mixture optimum). *Fix strictly positive densities π*+, *π*−*with respect to a*

*common measure on their shared support, and let* 0 ≤*ρ* \< 1*. Among unrestricted densities π, assuming a*

*finite objective value at the stated solution, the mixture-KL minimizer is*

![Equation 21](assets/diffusionpond-scalable-and-online-reinforcement-learning-for-few-step-diffusion--6724c440/eq-21.png)

*Cπ*x*ρπ*x

![Equation 22](assets/diffusionpond-scalable-and-online-reinforcement-learning-for-few-step-diffusion--6724c440/eq-22.png)

,

1*ρ*

*where* \[·\]+ *clips negative values to zero and C* \> 0 *normalizes π*∗*, with C* = 1 *and π*∗= *π*+*at ρ* = 0*. For*

*the clean selectors of Prop. D.1 with independent random tie-breaking, the reward under π*∗*stochastically*

*dominates the reward under the positive policy, and hence also the reference reward.*

Write *π*mix = (1 −*ρ*)*π* + *ρπ*−. Optimizing *π* is equivalent to minimizing *D*KL(*π*mix∥*π*+)

**Proof**

subject to *π*mix ≥*ρπ*−andR *π*mix = 1. Stationarity and complementary slackness give

*π*∗ mix= max(*ρπ*−, *Cπ*+). (35)

The integral of this expression increases continuously from *ρ* to infinity as *C* increases, so den-

sity normalization uniquely determines *C*. Convexity of KL makes these conditions sufficient.

Substituting *π*∗= (*π*∗ mix−*ρπ*−)/(1 −*ρ*) proves (34).

For clean selection, the positive-to-reference density ratio increases weakly with reward and the

negative-to-reference ratio decreases weakly. This ordering also holds at ties because (18) averages

the two rank multipliers over ordered percentile intervals. Hence *π*∗/*π*+= \[*C* −*ρπ*−/*π*+\]+/(1 −

*ρ*) is nondecreasing in reward and has mean one under *π*+. Its covariance with 1{*r* \> *u*} is

nonnegative for every threshold *u*, proving stochastic dominance.

The proposition shows how increasing the role of negative samples can suppress low-ratio regions

through the positive-part operation. It does not assume that the mixture can match the positive

policy exactly, as that would require *π*+≥*ρπ*−everywhere, which need not hold. At a fixed

noise level, (34) also describes an unrestricted density optimization, but its optimizer need not be a

realizable Gaussian-smoothed generator policy, and the clean reward-dominance conclusion does

not transfer to that relaxed noisy problem. For uniform rank weights, including *N* = 1 and Top-*N*,

both selected policies equal the reference, so that *ρ* \< 1 simply matches it, while the *ρ* = 1 score

difference is zero.

**D.5 Fixed Points and the Limiting Clean Policy**

At *β* = 0, the single-round optimum in Prop. D.6 defines an update on clean policies. At round *m*,

draw *N* independent candidates from the current policy *πm* and break reward ties with independent

random keys. Hold the resulting population laws *T*+(*πm*) and *T*−(*πm*) fixed and let *πm*+1 minimize

the mixture KL over all clean policies, assuming a finite minimum at every round.

**Theorem D.7** (Fixed points and limiting policy). *Fix a bounded deterministic reward r, nonuniform*

*monotone rank weights as in Prop. D.1, and* 0 ≤*ρ* \< 1*. A policy is a fixed point if and only if its reward is*

*almost surely constant. From any initial policy π*0*, the expected reward converges to r*⋆= ess sup*π*0 *r. If the*

*highest reward set S*⋆= {x : *r*(x) = *r*⋆} *has positive initial mass, then*

   = 1 −*πm*(*S*⋆) −→0.

TV *πm*, *π*0(· | *S*⋆) (36)

*This limit uniquely minimizes D*KL(*ν*∥*π*0) *among policies ν* ≪*π*0 *with* E*νr* = *r*⋆*.*

Let *Fm* be the reward CDF under *πm*. The positive selector has reward CDF *H*(*Fm*(*u*)) by

**Proof**

Thm. D.4, and *πm*+1 stochastically dominates it in reward by Prop. D.6. Since *H* is nondecreasing,

iteration gives *Fm*(*u*) ≤*H*◦*m*(*F*0(*u*)), *Fm*+1(*u*) ≤*H*(*Fm*(*u*)), (37)

where *H*◦*m*denotes *m* compositions of *H*. For nonconstant rewards there is a threshold *u* with

0 \< *Fm*(*u*) \< 1. Since *H*(*v*) \< *v* on (0, 1), the update strictly reduces *Fm*(*u*). For constant rewards

both selectors equal *πm*, and (34) returns *πm*. This proves the fixed-point characterization.

For every *u* \< *r*⋆, *F*0(*u*) \< 1 and *H*◦*m*(*F*0(*u*)) →0 by Thm. D.4. Each update is absolutely continuous

with respect to the current policy, so *r* ≤*r*⋆almost surely at every round. Boundedness then gives

E*πmr* →*r*⋆.

If *π*0(*S*⋆) \> 0, taking the left limit at *r*⋆in (37) gives 1 −*πm*(*S*⋆) ≤*H*◦*m*(1 −*π*0(*S*⋆)) →0. By

(18) and (34), each update reweights the current policy by a function of reward alone. Hence

*πm*(· | *S*⋆) = *π*0(· | *S*⋆), which gives (36). Every *ν* ≪*π*0 with E*νr* = *r*⋆assigns unit mass to *S*⋆. For

such a policy,  −log *π*0(*S*⋆). *D*KL*νπ*0 *D*KL *ν*∥*π*0(· | *S*⋆)

![Equation 23](assets/diffusionpond-scalable-and-online-reinforcement-learning-for-few-step-diffusion--6724c440/eq-23.png)

The first term vanishes only at the stated limit.

If *π*0(*S*⋆) = 0, every finite iterate also assigns zero mass to *S*⋆, although (37) gives concentration

arbitrarily close to *r*⋆. The same bound explains the instability of a suboptimal fixed point at reward

*u*. Adding any positive mass above *u* gives *F*0(*u*) \< 1 for the perturbed policy, so its mass at or

below *u* tends to zero.

**Proposition D.8** (Finite convergence under Top-*k* selection). *Under the assumptions of Thm. D.7, use*

*Top-k and Bottom-k with k* \< *N and* 0 \< *ρ* \< 1*. There exists v*0 \> 0 *such that one update removes any lower*

*reward tail* {*r* ≤*u*} *or* {*r* \< *u*} *of current mass at most v*0*. If π*0(*S*⋆) \> 0*, the policy reaches π*0(· | *S*⋆) *in*

*finitely many rounds.*

The Top-*k* multiplier in (22) satisfies *h*(0) = 0 \< *h*(1). By continuity, choose *v*0 ∈(0, 1/2)

**Proof**

with *h*(*v*0) ≤*ρh*(1 −*v*0). On a lower tail of mass at most *v*0, the positive-to-reference density ratio is

at most *h*(*v*0) and the negative-to-reference ratio is at least *h*(1 −*v*0). The same bounds hold across

ties by (18). Normalization of max(*ρπ*−, *Cπ*+) gives *C* ≤1, so (34) assigns zero mass to the tail.

When *π*0(*S*⋆) \> 0, (36) brings the mass of {*r* \< *r*⋆} below *v*0 after finitely many rounds. The next

update removes this tail and preserves the conditional policy on *S*⋆.

**D.6 EMA Lag and the Endpoints of** *β*

At update round *m*, the EMA reference is refreshed after updating the generator:

̄θ*m*+1 = *β*  ̄θ*m* + (1 −*β*)θ*m*+1, ̄θ0 = θ0. (38)

At *β* = 0, reference and online policies coincide when collecting candidates, while the selected

policies remain fixed during the update. At *β* = 1, the reference stays at initialization and its targets

do not evolve. Intermediate *β* smooths parameter changes while introducing lag. The EMA acts in

parameter space. Expanding (38) gives

*m*

̄θ*m* = *βm*θ0 + (1 −*β*) *βm*−ℓθℓ. (39) ∑ ℓ=1

For a nonlinear generator, this does not imply an analogous mixture identity for *π*  ̄θ*m*. Total variation

distance is defined as in Prop. D.3.

**Proposition D.9** (Lag and selection-target shift). *Suppose each parameter step satisfies* ∥θ*m*+1 −θ*m*∥2 ≤

*D for a bound D* ≥0*, and the EMA starts at* θ0*. Then*





*Dβ*(1 −*βm*)

θ*m* ̄θ*m*2

, 0 ≤*β* \< 1,

1 −*β*

![Equation 24](assets/diffusionpond-scalable-and-online-reinforcement-learning-for-few-step-diffusion--6724c440/eq-24.png)

*mD*, *β* = 1.

θ −θ′

*If the clean output family has a continuity constant L* ≥0 *such that* TV(*π*θ, *π*θ′) ≤*L* 2*for all*

*parameter pairs, the off-policy distance at collection is at most*

*δm* := TV(*π*θ*m*, *π*  ̄θ*m*) ≤min{1, *L* ∥θ*m* − ̄θ*m*∥2}. (41)

*For either rank selector defined in Prop. D.1, changing the candidate policy from π*θ*m to π*  ̄θ*m changes the*

*selected policy by at most* 1 −(1 −*δm*)*N*≤*Nδm* (42)

*in total variation. For Top-k or Bottom-k, the sharper coupling bound in Prop. D.3 also applies, reducing the*

*linear amplification factor from N to N*/*k.*

Let *em* = ∥θ*m* − ̄θ*m*∥2 be the parameter lag. The EMA update and the triangle inequality

**Proof**

imply *em* ≤*βem*−1 + *βD*, *e*0 = 0. (43)

Summing the geometric series gives (40). At *β* = 1, the reference is θ0 and the bound follows by

telescoping. The Lipschitz assumption gives (41). For selection, couple one draw from each policy

so that they agree with probability 1 −*δm*. Take *N* independent copies of this coupling and share

tie-breaking keys and the sampled rank. If all paired draws agree, the selected outputs agree. The

probability that any pair differs is 1 −(1 −*δm*)*N*, which bounds the selected TV distance. The last

inequality is the union bound.

At *β* = 0, *em* = *δm* = 0 at collection, while at *β* = 1, targets stay anchored to initialization. For fixed

*D*, the lag bound grows with *β*, but the measured lag need not increase because changing *β* also

changes the training trajectory.

**Remark D.3** (Total variation bound under Gaussian smoothing). *Assume that the generators, coupled*

*through shared sampling noise* z*, satisfy the following condition for a constant LG* ≥0 *and all parameter*

*pairs:* θ −θ′2 Ez ∥*G*θ(z) −*G*θ′(z)∥2 2≤*L*2 2. (44)

*G*

*For fixed* 0 \< *t* \< 1*, both parameterizations share the law of* z*. Given* z*, the noisy outputs have means*

(1 −*t*)*G*θ(z) *and* (1 −*t*)*G*θ′(z) *with covariance t*2I*. The KL divergence of the joint laws of sampling noise*

*and noisy output equals the expectation over* z *of their conditional Gaussian KL divergence. Marginalizing*

*the common latent yields the first inequality in the chain, and the generator assumption yields the second:*

2≤(1 −*t*)2*L*2 θ −θ′2 Ez ∥*G*θ(z) −*G*θ′(z)∥2 2. *G*

2*t*2 2*t*2

*D*KL(*π*θ,*t*∥*π*θ′,*t*) ≤(1 −*t*)2

*Applying Pinsker’s inequality and the bound* TV ≤1 *yields*

 1, 1 −*t*

TV(*π*θ,*t*, *π*θ′,*t*) ≤min

 . (45)

θ −θ′

2*t LG*

*Substituting* (40) *controls noisy EMA lag. Because rank selection acts on clean outputs, the bound does not*

*supply the clean δm in* (42)*.*

**D.7 A Reward Improvement Bound**

We now relate the positive and negative reward gaps to the error in distribution matching and

the lag of the reference. This bound applies to any fixed positive and negative policies with the

stated reward range. Let the reward lie in an interval of width *R* ≥0. For any two policies *µ*, *ν*,

E*µr* −E*νr* ≤*R* TV(*µ*, *ν*).

**Theorem D.10** (One-round reward bound). *Let* θ *and* θ′*be generator parameters before and after an*

*update, with the reference and positive and negative policies fixed during the update. For* 0 ≤*ρ* \< 1*, define*

*the clean distances*  (1 −*ρ*)*π*θ′ + *ρπ*−, *π*+ *δ* = TV(*π*θ, *π*  ̄θ), *ε* = TV , (46)

*and the reward gaps* ∆−= E*π*  ̄θ*r* −E*π*−*r*. (47) ∆+ = E*π*+*r* −E*π*  ̄θ*r*,

*Then* E*π*θ′*r* −E*π*θ*r* ≥∆+ + *ρ*∆−−*Rε*

*In addition, Pinsker’s inequality gives*

q

*ε* ≤

−*Rδ*. (48)

1 −*ρ*

 (1 −*ρ*)*π*θ′ + *ρπ*−∥*π*+ . (49)

2*D*KL

The bounded-reward TV inequality implies

**Proof**

(1 −*ρ*)E*π*θ′*r* + *ρ*E*π*−*r* ≥E*π*+*r* −*Rε*. (50)

Subtracting (1 −*ρ*)E*π*  ̄θ*r* and dividing by 1 −*ρ* gives the first term on the right-hand side of (48).

Since E*π*θ*r* ≤E*π*  ̄θ*r* + *Rδ*, the remaining term is −*Rδ*. Applying Pinsker to the two distributions

defining *ε* proves (49).

For rank selection in Prop. D.1, both reward gaps are nonnegative by (16). The bound still holds

for other constructions, but the signs of the gaps require separate justification. When *β* = *ρ* = 0,

the bound reduces to ∆+ −*Rε*, guaranteeing strict improvement whenever *Rε* \< ∆+. For *β* \> 0,

Prop. D.9 controls the additional lag term under its step-size and continuity assumptions. When

*ρ* \> 0, the negative reward gap contributes *ρ*∆−, while the matching error is amplified by 1/(1 −*ρ*).

This explains both a benefit and a sensitivity of contrast without asserting an optimal *ρ*. In general,

exact mixture matching may be infeasible, so one cannot set *ε* = 0 without checking that constraint,

and the bound does not apply at *ρ* = 1.

Finally, (49) uses a *clean* KL. Because Gaussian smoothing contracts distinguishability, a small

noisy KL does not by itself upper-bound this clean error, and establishing such a converse requires

additional assumptions. The theorem therefore supplies a conditional improvement guarantee that

identifies the relevant errors, without claiming monotonic reward improvement for the practical,

finitely fitted and truncated update in Sec. 3.3.

**D.8 DMD Surrogate and Backpropagation**

The raw displacement d in (12) uses the positive and mixture critics at the same (x*t*, *t*). For exact

critics and 0 \< *t* \< 1, (3) gives

*t*2

d = *t*(vφmix −vφ+) =

1 −*t*(s+,*t* −smix,*t*). (51)

Stopping gradients through the target yields the samplewise surrogate gradient −2(*∂*x0/*∂*θ)Td.

With the full generator Jacobian, *∂*x*t*

*∂*θ= (1 −*t*)*∂*x0

*∂*θ. (52)

Whenever the required expectations are finite and differentiation under the expectation is valid, the

raw surrogate gradient therefore has the form of (11) with *λ*(*t*) = 2*t*2/(1 −*t*)2.

Our implementation replaces d in the stopped target of (12) with the normalized DMD (Yin et al.,

2024a,b) displacement

## d

+ *η* , (53)

dnorm = x0 −x*t* + *t*vφ+(x*t*, *t*) mean

where the mean averages coordinates and *η* \> 0 is a fixed numerical stabilizer. The denominator

uses the positive critic’s clean prediction x*t* −*t*vφ+(x*t*, *t*). The normalized surrogate has samplewise

gradient −2(*∂*x0/*∂*θ)Tdnorm, with the effective weight

2*t*2

*λ*eff =

+ *η* . (54) x0 −x*t* + *t*vφ+(x*t*, *t*)

(1 −*t*)2 mean

With exact critics and the full generator Jacobian, its gradient has the form of (11), replacing *λ*(*t*)

by the detached *λ*eff. A fixed loss rescaling, such as coordinate averaging, changes only the overall

constant. Because *λ*eff depends on the generated and noised samples, this identity does not make the

normalized surrogate the exact gradient of a KL objective with a fixed time-only weight. In addition,

backward simulation further truncates the generator Jacobian, so the distributional guarantees

above concern the stated ideal objectives.
