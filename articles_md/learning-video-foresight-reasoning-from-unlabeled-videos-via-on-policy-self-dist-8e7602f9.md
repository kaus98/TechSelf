---
title: "Learning Video Foresight Reasoning from Unlabeled Videos via On-Policy Self-Distillation"
source: "Hugging Face Daily & Monthly Papers"
source_id: "huggingface-papers"
category: "paper"
url: "https://arxiv.org/pdf/2611.26954"
author: ""
published: "2026"
fetched_at: "2026-12-17T10:37:43+00:00"
tags: []
---

# Learning Video Foresight Reasoning from Unlabeled Videos via On-Policy Self-Distillation

_Original: https://arxiv.org/pdf/2611.26954_

Jingchen Sun1\* Jiaxing Zhang\* Qingqiao Hu2 Dingqiang Ye3 Yuqi Jia4

Yijun Liang5 Dongdi Zhao† Changyou Chen1 Di Fu Yunjie Tian

1University at Buffalo 2Stony Brook University 3Johns Hopkins University 4Duke University 5University of Maryland, College Park

## Abstract

*Video foresight reasoning requires vision-language models* *to anticipate future events or next actions from currently* *observed videos. Existing methods fit future captions, ra-* *tionales, or full visual states, but face two limitations. First,* *they rely on annotations or external large models for su-* *pervision, limiting scalability.* *We address this with an* *on-policy self-distillation framework that turns past–future* *video pairs into a natural self-supervised signal without ex-* *tra annotations or LLM supervision. Second, they treat the* *whole future clip as equally valuable, although most of it* *is irrelevant context information. We address this by defin-* *ing a* foresight score*, from which we obtain a contrastive* *privilege advantage that drives the model to learn the most* *valuable future information. Since the score is intractable,* *we optimize a tractable lower-bound surrogate that interpo-* *lates this advantage, computed between the true and a ran-* *dom reference future, with a teacher–student distillation ad-* *vantage; together, they amplify decision-relevant content in-* *formation and suppress irrelevant context information. We* *call the resulting framework Future-OPSD. On open-ended* *prediction and closed-ended planning, Future-OPSD im-* *proves base models by up to 14.2 and 15.9 points without* *compromising general video understanding. Code will be* *available at https://jingchensun.github.io/future-opsd/.*

## 1. Introduction

Video foresight reasoning aims to infer plausible future events or states from an observed video by reasoning over its visual dynamics, causal relations, and agent intentions. This ability has been studied through diverse task formulations, including activity forecasting and action anticipation \[10, 17, 19, 22, 29, 62\], trajectory forecasting \[2, 23, 43\], future frame and representation prediction \[14, 39, 54\], and video-language future event prediction \[31, 59\]. With the advent of vision-language models (VLMs), recent work

\*Equal contribution. †Corresponding author.

## Content information

## tap

rinse the knife

## sponge

## dish rack

## Context information

tap, dish rack, sink, sponge

**Q:** Given what I see **now**, what will I do next?

## sink

now past **time** **future**

**Not all of the future is equally important**

![Figure 1](assets/learning-video-foresight-reasoning-from-unlabeled-videos-via-on-policy-self-dist-8e7602f9/figure-01.png)

*Figure 1. **Not all of the future is equally important.** To answer *what will I do next?* from what is seen now, only a small part of the future clip carries content information (*rinse the knife*); most of it is context information (tap, dish rack, sink, sponge) that neither answers the question nor reflects the expected action and trajectory of the ongoing event.*

recasts foresight as high-level reasoning, with dedicated benchmarks \[6, 21, 30, 46\] and reasoning-oriented training. Foresight underpins world models for planning and control \[3, 12, 24, 25\], and is essential for autonomous driving \[26\], embodied robotics \[3, 12, 14\], and proactive egocentric assistants \[10, 22\]. Recent VLM-based methods have begun to explicitly train foresight reasoning. Merlin \[60\] injects foresight through trajectory-based pre-training and instruction tuning. Next-Event Prediction \[55\] learns from captions of future segments and text-only LLM rationales, and further applies reinforcement learning with multiple-choice answers. Another line grounds reasoning in future visual states: TwiFF \[35\] reasons with explicit future frames, FUTURE- L1 \[27\] aligns latent reasoning with future-frame embeddings before answer-based reinforcement learning with an LLM judge, and IVT \[65\] adds next-embedding prediction to fine-tuning on annotated event descriptions. Despite this progress, these methods share two limitations. First, their supervision relies on ground-truth an-

swers, annotated descriptions, or external large models such as LLM rationale generators and judges \[27, 48, 55, 65\], which limits scalability. Second, they treat the future clip as a uniformly valuable target and fit its full textual or visual content \[27, 35, 55, 65\], yet future information is not equally useful for a given question. As shown in Fig. 1, to predict what to do next, only *rinse the knife* is event-relevant content information, while most of the scene (*e.g*., tap, dish rack, sink) is irrelevant context information. To address the first limitation, we adopt an on-policy self-distillation framework to turn naturally occurring past– future video pairs into a self-supervised learning signal. We split each video into a past clip and its future clip (the *paired* *future*). The *student* sees only the past and generates a reasoning-and-answer response, while a frozen copy of the initial student that additionally sees the paired future acts as the *teacher* and scores each token of that response. As supervision comes from the video’s own future, this framework needs no annotations or external large models and thus scales well. To address the second limitation, we define a *foresight* *score* to teach the model to identify the most valuable future information. It measures how well a student response matches the true future. Directly optimizing this score is intractable, as it averages over all possible futures. We therefore derive a tractable surrogate objective that provably lower-bounds the foresight score. The surrogate interpolates between a *contrastive privilege advantage*, which compares the teacher’s scores of the same response under the paired true future and an unrelated reference future, and a *teacher–student distillation advantage* toward the pairedfuture teacher. The joint interpolated objective suppresses shared context information and amplifies content information specific to the paired future (Fig. 2). We refer to the framework combining these two designs as Future-OPSD. We evaluate Future-OPSD on Qwen3-VL and Qwen3.5 across two video foresight tasks: open-ended prediction and closed-ended planning. Future-OPSD improves the foresight reasoning of the base models by up to 14.2 and 15.9 points, respectively, and consistently outperforms Naive OPSD, which does not optimize the foresight score (Tabs. 1 and 2). The gains transfer across tasks and largely preserve general video understanding. Stronger teachers and more data bring further gains. Token-level analyses and discussions show that the interpolated objective suppresses context information and amplifies content information. Our contributions are:

- We propose Future-OPSD, which is, to our knowledge, the first on-policy self-distillation framework for video foresight reasoning. It turns naturally occurring past– future video pairs into a self-supervised signal, requiring no extra annotations.

- We introduce a *foresight score* and derive its tractable

lower bound as a token-level training objective, which enables the model to automatically identify and learn the most valuable future information.

- Experiments on Qwen3-VL and Qwen3.5 show gains of up to 14.2 and 15.9 points on open-ended prediction and closed-ended planning, with strong cross-task transfer, no compromise in general video understanding, and gains that grow with stronger teachers and more data.

## 2. Related Work

**Video Foresight Reasoning.** Early studies on video foresight focus on action anticipation with recurrent and transformer models \[18–20, 38, 54\], future event prediction in natural language \[31\], and LLM-based long-term action planning \[28, 62\]. With the rise of VLMs, benchmarks such as FutureBench, TwiFF-Bench, EgoPlan-Bench, and SEED-Bench-R1 evaluate future-event reasoning and nextaction planning \[7, 8, 35, 55\], while CausalVQA, Future- Omni, and RIVER extend evaluation to physical, audiovisual, and streaming settings \[6, 15, 46\]. Existing training methods fall into three lines: (i) supervised learning of textual future targets and rationales \[55, 60\]; (ii) modeling explicit or latent future visual states, or predictive video representations \[3, 27, 35, 49, 50, 65\]; and (iii) reinforcement learning with answer-, event-, or generation-based rewards \[9, 48, 55\]. These methods rely on annotations or external large models for supervision, or fit the whole future clip uniformly. In contrast, Future-OPSD does not fit the future: it uses future clips as privileged evidence to score the student’s own responses, without annotations or an extra large LLM as a judge to provide supervision signals. **On-Policy Self-Distillation.** Learning using privileged information trains a student with information available only during training \[37, 52\]. On-policy distillation has a teacher score student-generated trajectories to reduce exposure bias \[1\], and OPSD uses the same model, conditioned on privileged context, as its own teacher \[63\]. Multimodal variants use temporal, high-resolution, or localized visual evidence for video understanding \[32, 53, 56–58, 64\], and related ideas extend to world-action models and video generators \[13, 34\]. Recent analyses show that privileged context can shift the teacher in task-irrelevant ways, termed privilege illusions \[47, 61\]; RLCSD contrasts textual hints within outcome-reward RL \[40\]. In contrast, Future-OPSD is, to our knowledge, the first OPSD framework for video foresight reasoning, and differs from prior contrastive distillation in two ways. (1) *Data*: it contrasts the true future clip of the same video with a future clip from an unrelated video, rather than textual hints \[40\]. (2) *Objective*: grounded in a foresight score and its KL-regularized lower bound (Theorem 2), it interpolates contrastive and distillation advantages rather than relying on contrast alone.

## 3. Future-OPSD

We propose Future-OPSD, whose overview is shown in Fig. 2. We first set up the problem (Sec. 3.1) and define the foresight score (Sec. 3.2). We then derive a tractable contrastive surrogate (Sec. 3.3), control its gap with KL regularization (Sec. 3.4), and turn the objective into token-level PPO updates (Sec. 3.5).

### 3.1. Problem Setup and Notation

For paired data (X, Z) ∼p, X denotes past frames and a question, and Z the paired future, *i.e*., the subsequent clip recorded in the same video. The student πθ generates a reasoning-and-answer response Y from X alone; the frozen teacher π0 scores it given (X, Z). Thus, Y ∼πθ(· | X) and pθ(y | x, z) = πθ(y | x). This gives Y ⊥⊥Z | X and the Markov chain Z →X →Y . We sample a reference future ˜z ∼pZ from another video, independently of (X, Z, Y ), where pZ is the future marginal. Training requires no answer or rationale labels. Inference uses only the student. We assume finite past, future, and response spaces and positive teacher probabilities for all allowed responses. Full assumptions and proofs appear in Appendix A.

### 3.2. Defining the Foresight Score

**How to measure video foresight?** A general prediction may be compatible with many futures. Inspired by InfoNCE \[41, 51\], we measure how specifically the paired future supports a response by comparing its teacher probability with the average under reference futures. We define the **foresight score**

![Equation 5](assets/learning-video-foresight-reasoning-from-unlabeled-videos-via-on-policy-self-dist-8e7602f9/eq-05.png)

Normalizing the teacher likelihoods defines a verifier distribution q(z | x, y) ∝pZ(z)π0(y | x, z). Since the teacher is frozen, θ affects the foresight score only through the student’s sampling distribution πθ(y | x): different parameters generate different responses, which receive different relative support. The score corresponds to the limit of normalized InfoNCE as the number of reference futures tends to infinity; the connection is detailed in Appendix A.2.

**Theorem 1** (Foresight identity). *Under the conditions in* *Appendix A.1, a past-only student satisfies*

![Equation 8](assets/learning-video-foresight-reasoning-from-unlabeled-videos-via-on-policy-self-dist-8e7602f9/eq-08.png)

![Equation 9](assets/learning-video-foresight-reasoning-from-unlabeled-videos-via-on-policy-self-dist-8e7602f9/eq-09.png)

Here, D(θ) is the average KL divergence from the true conditional future distribution p(z | x) to the teacherdefined verifier q(z | x, y). Since I(X; Z) is fixed by the data, maximizing Φ is equivalent to reducing this discrepancy. Training thus favors responses that better align the

verifier with the true future distribution. The proof is provided in Appendix A.2. However, evaluating Φ requires the normalizer of q, an expectation over the full future distribution that is generally intractable to compute exactly. We therefore introduce a surrogate that can be estimated from sampled reference futures and decomposes over tokens.

### 3.3. Comparing Scores across Futures

**How to optimize** Φ(θ) **token by token?** We compare the teacher’s log-probabilities of the same response under paired and reference futures. Their difference decomposes over tokens, giving the surrogate:

![Equation 1](assets/learning-video-foresight-reasoning-from-unlabeled-videos-via-on-policy-self-dist-8e7602f9/eq-01.png)

Both teacher evaluations use the same past, response, and input format, so shared additive score components cancel. Log-probabilities add over tokens, enabling token-level supervision. However, the contrast includes an extra nonnegative Jensen gap:

![Equation 2](assets/learning-video-foresight-reasoning-from-unlabeled-videos-via-on-policy-self-dist-8e7602f9/eq-02.png)

![Equation 3](assets/learning-video-foresight-reasoning-from-unlabeled-videos-via-on-policy-self-dist-8e7602f9/eq-03.png)

![Equation 4](assets/learning-video-foresight-reasoning-from-unlabeled-videos-via-on-policy-self-dist-8e7602f9/eq-04.png)

The student may increase Γ by favoring responses with larger score differences across reference futures, raising the contrastive score without improving foresight. We therefore regularize this objective.

### 3.4. Controlling the Contrastive Gap

**How to control the gap between** L **and** Φ? We encourage future discrimination while using a KL penalty to limit the student’s deviation from the paired-future teacher. The sequence-level penalty is

![Equation 6](assets/learning-video-foresight-reasoning-from-unlabeled-videos-via-on-policy-self-dist-8e7602f9/eq-06.png)

We maximize the regularized objective

![Equation 7](assets/learning-video-foresight-reasoning-from-unlabeled-videos-via-on-policy-self-dist-8e7602f9/eq-07.png)

For 0 \< λ \< 1, set β = λ/(1 −λ) \> 0. A change-of-measure inequality gives Γ(θ) ≤R(θ)/β + Cβ (see Appendix A.3 for the derivation and proof). Substituting this into Φ = L −Γ yields a lower bound.

**Theorem 2** (KL lower bound on the foresight score). *Un-* *der the conditions in Appendix A.1, fix* 0 \< λ \< 1 *and* β = λ/(1 −λ)*. There is a finite constant* Cβ*, depending* *only on the data, frozen teacher, and* β*, such that*

![Equation 10](assets/learning-video-foresight-reasoning-from-unlabeled-videos-via-on-policy-self-dist-8e7602f9/eq-10.png)

For fixed λ, maximizing Jλ maximizes this lower bound. Since Cβ is independent of θ, training need not compute it. A higher bound need not imply a higher Φ.

## (c) Future-OPSD (ours)

## (a) SFT

label *y*⋆

**Teacher  (true future** *z*)

*“The person finishes*

*dicing the onion,* *pushes it aside, then*

*πθ*

+ *x*

*chops the cilantro* *finely with the knife.”*

trained

## “To make salsa,

## what’s next?”

## CE loss

**Teacher  (wrong future** ̃*z*)

−log*πθ*(*y*⋆|*x*)

*x*

+ *x*

## (b) Naive OPSD

*π*0

## distill

**Student  (past** *x* **only)**

+ *x*

*z*

*at* = *ℓz* *t*−*ℓS* *t*

❄frozen

*πθ* *x*

*πθ* *x*

## PPO loss

trained

## Objective

*ℓz* *t*

*π*0

## contrast

*t*−*ℓ*̃*z* *ℓz* *t*

❄frozen

*z*

**distill** *ℓz* *t*−*ℓS* *t*

## new

*at* = *λ* ¢ **contrast**

*ℓ*̃*z* *t*

*π*0

+(1 −*λ*) ¢ distill

**+3.0**

❄frozen

̃*z*

+0.1

+0.3

+0.3

*next*

*chop*

*the*

*cilantro*

## advantage

*ℓS* *t*

*At* = clip±5(*at*) −̄*a*

trained

**PPO loss** L(*θ*)

̂*y* *next* *chop* *the* *cilantro*

**update** *θ* ←*θ* −*η*r*θ*L

*Figure 2. **Overview of Future-OPSD and comparison with other training paradigms.** (a) **SFT** learns annotated future descriptions y⋆*

from past observations x using cross-entropy. (b) **Naive OPSD** uses a frozen future-aware teacher π0 to score the student’s own response ˆy, converting the teacher–student log-probability gap into token advantages for PPO. (c) **Future-OPSD (ours)** has a frozen teacher score the same response under the true future z (blue) and a reference future ˜z from another video (orange). The *contrastive privilege advantage* ℓz t−ℓ˜z tcompares the two futures, and the *teacher–student distillation advantage* ℓz t−ℓS tcompares the true-future teacher with the past-only student. Their interpolation at down-weights context tokens supported by both futures (*next / chop / the*) while keeping content tokens specific to the true future (*cilantro*), helping the student focus on the most valuable future information. The advantages are clipped and centered into At for PPO, and inference uses only the student.

The weight λ balances the contrastive privilege and teacher–student distillation advantages. At λ = 0, the objective reduces to naive distillation toward the paired-future teacher; at λ = 1, it retains only the contrast without teacher regularization, which may lead to training collapse (Fig. 5). We next derive token-level updates for this sequence objective.

### 3.5. Updating the Student Policy

**How to turn** Jλ **into a practical update?** We use immediate token advantages and clipped PPO updates. At each iteration, we fix a rollout policy πold, sample responses, and draw one reference future per response. Let ht = (x, y\<t), ℓu t= log π0(yt| ht, u) for u ∈{z, ˜z}, and ℓS t= log πold(yt| ht). We approximate the policy gradient by ignoring later rewards and using each token’s immediate reward under πold as its advantage (Appendix A.4):

![Equation 13](assets/learning-video-foresight-reasoning-from-unlabeled-videos-via-on-policy-self-dist-8e7602f9/eq-13.png)

contrastive privilege

teacher–student distillation

One independent reference gives an unbiased estimate of the reference-averaged contrast before clipping. The two terms provide the contrastive privilege advantage and the teacher–student distillation advantage, respectively.

We clip advantages to \[−c, c\] and center them over the set T of valid batch-token pairs (i, t), where i indexes responses:

![Equation 11](assets/learning-video-foresight-reasoning-from-unlabeled-videos-via-on-policy-self-dist-8e7602f9/eq-11.png)

![Equation 12](assets/learning-video-foresight-reasoning-from-unlabeled-videos-via-on-policy-self-dist-8e7602f9/eq-12.png)

Let ρi,t = πθ(yi,t | hi,t)/πold(yi,t | hi,t), with hi,t = (xi, yi,\<t), and ¯ρi,t = clip(ρi,t, 1 −ϵl, 1 + ϵh). Holding Ai,t fixed, we minimize the token-averaged PPO loss \[44\]:

LPPO(θ) = −1

X

   min ρi,tAi,t, ¯ρi,tAi,t . (10)

|T |

(i,t)∈T

Here, ϵl and ϵh set the clipping range. Only the student is updated; the teacher, rollout policy, and advantages remain fixed. Since at includes the KL penalty, no separate KL loss is needed. The algorithm flowchart and pseudocode are provided in Appendix A.5.

## 4. Experiments

We organize our experiments around three research ques- **RQ1:** tions (RQs) and three discussions (DSs). Does

*Table 1. **Open-ended prediction (trained on Future-L1).** Blue cells denote in-domain evaluation. Abbreviations: Temp. = TempCompass, T-B. = TemporalBench, V-M. = Video-MME, and MVB = MVBench. Bold marks the highest score in each column within each model. Future-OPSD improves in-domain performance by up to 14.2 points over the base models while preserving general video*

![Table 2](assets/learning-video-foresight-reasoning-from-unlabeled-videos-via-on-policy-self-dist-8e7602f9/table-01.png)

*Table 2. **Closed-ended planning (trained on EgoPlan-IT).** Yellow cells denote in-domain evaluation. Abbreviations: Temp. = TempCompass, T-B. = TemporalBench, V-M. = Video-MME, and MVB = MVBench. Bold marks the highest score in each column within each model. Future-OPSD improves in-domain performance by up to 15.9 points over the base models while preserving general video understanding.*

SEED-Bench-R1 TwiFF-Bench General Video Understanding

Model Method Labels L1 L2 L3 CoT Ans. Avg Temp. T-B. V-M. MVB Avg

Base – 45.4 47.5 39.7 58.6 48.7 53.6 78.3 18.6 61.7 65.5 56.0 ✓ SFT \[55\] 47.4 48.6 42.9 50.0 45.7 47.8 66.9 16.3 55.4 55.4 48.5 **78.9** **66.7** **56.7** TTRL \[66\] – 45.8 50.3 42.9 60.7 50.1 55.4 19.8 61.5 **20.1** Naive OPSD \[63\] – 50.1 51.7 44.9 60.9 47.7 54.3 78.6 61.3 65.7 56.4 **Future-OPSD** **54.3** **55.8** **50.6** **63.8** **53.1** **58.5** **62.7** – 78.8 19.3 65.1 56.5

**Qwen3-VL-8B**

![Equation 14](assets/learning-video-foresight-reasoning-from-unlabeled-videos-via-on-policy-self-dist-8e7602f9/eq-14.png)

∆vs. Base –

**61.2** **65.6** Base – 44.3 44.9 37.9 62.4 54.5 58.5 79.9 21.4 57.0 ✓ SFT \[55\] 47.5 50.1 44.9 53.1 48.1 50.6 73.5 17.4 57.0 57.2 51.3 TTRL \[66\] – 27.3 29.7 26.4 53.9 54.6 54.2 75.7 20.3 56.0 61.0 53.3 Naive OPSD \[63\] – 48.2 49.9 40.7 58.5 53.1 55.8 79.2 21.7 59.4 64.6 56.2 **Future-OPSD** **58.4** **59.7** **53.8** **63.7** **57.9** **60.8** **81.4** **21.9** **61.2** **57.4** – 65.0

**Qwen3.5-9B**

![Equation 15](assets/learning-video-foresight-reasoning-from-unlabeled-videos-via-on-policy-self-dist-8e7602f9/eq-15.png)

∆vs. Base –

Future-OPSD improve VLMs’ video foresight reasoning? **RQ2:** Do the performance gains persist with stronger teachers or more training data? **RQ3:** How does Future-OPSD work? **DS1:** How does Future-OPSD compare with GRPObased methods? **DS2:** Which design choices in Future- OPSD matter? **DS3:** What is the computational cost?

### 4.1. Main Results (RQ1)

**Models and datasets.** We use two open VLM families, Qwen3-VL \[4\] and Qwen3.5 \[42\], with Qwen3-VL-8B- Instruct and Qwen3.5-9B as the students in RQ1. Both use reason-then-answer prompting, with native thinking disabled for Qwen3.5-9B. We consider two video foresight (a) *Open-ended prediction*: tasks: we train on Future- L1 \[27\] (50K clips, one open-ended question per clip) and evaluate in-domain on TwiFF-Bench \[35\] (1,078 questions). (b) *Closed-ended planning*: we train on EgoPlan-IT \[8\] (43,294 four-way next-action questions on 30.5K progress

clips from 610 EPIC-KITCHENS-100 videos \[11\]) and evaluate in-domain on SEED-Bench-R1 \[7\] (L1–L3).

**Training and evaluation.** We fine-tune all student parameters for 100 steps (256 queries, one rollout each), with learning rate 10−6, temperature 1.0, c = 5, λ = 0.75, and no separate KL loss (Sec. 3.4). Teachers remain frozen at initialization and receive up to three future frames; reference futures use the same format from other videos. Following Future-L1 \[27\], a Qwen3.6-27B judge scores openended reasoning and answers separately on a 1–5 scale, rescaled to 0–100; planning uses A–D accuracy (%). We also report accuracy (%) on TempCompass \[36\], TemporalBench \[5\], Video-MME \[16\], and MVBench \[33\] under standard settings.

(i) *Base*: **Baselines.** pretrained models without taskspecific fine-tuning. (ii) *SFT* \[55\]: cross-entropy predic-

tion of future states and answers from current observations, using textual targets generated from future frames by a stronger external model. (iii) *Naive OPSD* \[63\]: token-level distillation from a frozen teacher with future context to a past-only student, without future contrast. (iv) *TTRL* \[66\]: label-free RL with majority-vote pseudo-rewards from eight rollouts (closed-ended planning only). **Future-OPSD improves video foresight reasoning in** **both open-ended prediction and closed-ended planning** **while preserving general video understanding.** Table 1 evaluates Qwen3-VL-8B and Qwen3.5-9B trained on Future-L1, using TwiFF-Bench for open-ended prediction. Table 2 uses the same students trained on EgoPlan-IT, with SEED-Bench-R1 for closed-ended planning. Both show consistent gains over Base and Naive OPSD without answer labels, spanning reasoning and answer quality as well as planning across all three generalization levels. The gains also transfer across foresight tasks while retaining general video understanding.

### 4.2. Teacher and Data Scaling (RQ2)

**Using stronger VLM teachers further improves video** **foresight reasoning.** We train on EgoPlan-IT in two settings: (i) a Qwen3-VL-2B-Instruct student with a frozen Qwen3-VL-4B teacher, and (ii) a Qwen3-VL-4B student with a frozen Qwen3-VL-8B teacher. As all else is fixed, the gain of Future-OPD over Future-OPSD comes from the stronger teacher. It improves in-domain planning in both settings and transfers to open-ended prediction (Tab. 3). **Future-OPSD improves video foresight reasoning** **with more training data, and a stronger teacher further** **amplifies the gains.** We train Qwen3-VL-2B-Instruct on increasing amounts of EgoPlan-IT data, up to 50K prompts, with either a frozen self-teacher or a frozen Qwen3-VL-4B- Instruct teacher. Figure 3 shows that Future-OPSD scales better than Naive OPSD and overtakes SFT and GRPO at larger scales without answer labels, while the stronger teacher enables more sustained gains.

### 4.3. How Does Future-OPSD Work? (RQ3)

**Future-OPSD amplifies supervision on content informa-** **tion and suppresses supervision on context information.** In Fig. 4, Naive OPSD reinforces generic descriptions such as “observation” while penalizing the decision-relevant token “greaseproof.” Future-OPSD redirects supervision toward evidence for the immediate next action. After training, it correctly predicts picking up the paper (A), whereas Naive OPSD jumps to placing dough on it (B). This case illustrates how future contrast helps distinguish the next step from the overall goal.

### 4.4. Comparison with GRPO (DS1)

**GRPO is less effective than Future-OPSD for open-** **ended prediction.** We compare Qwen3-VL (2B/8B) and

*Table 3. **Teacher scaling on EgoPlan-IT.** OPSD uses a frozen copy of the student as teacher; OPD uses a larger frozen teacher (Qwen3-VL-4B for the 2B student, Qwen3-VL-8B for the 4B student). Stronger teachers improve planning and open-ended prediction, and future contrast outperforms naive distillation.*

SEED-Bench-R1 (%) TwiFF

Method L1 L2 L3 Avg Avg

*Qwen3-VL-2B-Instruct student*

![Figure 3](assets/learning-video-foresight-reasoning-from-unlabeled-videos-via-on-policy-self-dist-8e7602f9/figure-02.png)

**Data scaling on EgoPlan-IT (Qwen3-VL-2B).** We Figure 3. compare SFT and GRPO trained with answer labels against Naive OPSD, Future-OPSD, and its stronger-teacher variant (frozen Qwen3-VL-4B-Instruct). Future-OPSD scales better than naive distillation and surpasses SFT and GRPO at larger data scales, with further gains from a stronger teacher.

Qwen3.5 (2B/9B) trained on Future-L1. GRPO \[45\] runs for 100 steps with eight rollouts per query, using the student’s frozen base model as its reward judge. It underper-

**Goal: place dough on greaseproof paper.** **Q: What is my next step toward this goal?** **A. pick up greaseproof paper**  **B. put dough on greaseproof paper C. put down chopstick D. pick up dough balls**

*𝑧*: the **true** future from the same video

video frames of the current progress

## greaseproof paper

̃*𝑧*: the **wrong** future from another video

**The rollout of the initial student model:** The current observation shows ... the greaseproof paper is visible on the counter ... based on the goal, ... pick up ...

(a) Context tokens are suppressed (b) Content tokens are amplified

1.5 1

1.4

1.1

0.8

0.5

0.5

0.3

0.2

current Ct=1.1   It=0.0

observation Ct=1.2   It=0.2

based Ct=0.7   It=0.1

−3

**The rollout of the trained student model (Naive OPSD):**

The current observation shows ... The next logical step, based on the context ..., is to place the prepared dough onto the greaseproof

1.4

Naive OPSD Future-OPSD

0.7

0.6

0.2

0.1

greaseproof Ct=−5.7   It=2.8

visible Ct=−0.5   It=0.7

pick Ct=−0.8   It=0.9

−2.9

**The rollout of the trained student model (Future-OPSD):**

... The greaseproof paper is visible on the counter, but not yet in

use. The next logical step ... is to pick up the greaseproof paper.

![Figure 4](assets/learning-video-foresight-reasoning-from-unlabeled-videos-via-on-policy-self-dist-8e7602f9/figure-03.png)

*Figure 4. **Case study: why Future-OPSD improves video foresight reasoning.** On an EgoPlan-IT example with Qwen3-VL-8B, we compare the initial token advantages and trained predictions of Naive OPSD and Future-OPSD. A frozen teacher scores the same initial rollout under the paired future z and a reference future ˜z student’s log-probability. The context and content components are Ct = ℓ*

![Table 5](assets/learning-video-foresight-reasoning-from-unlabeled-videos-via-on-policy-self-dist-8e7602f9/table-03.png)

![Table 4](assets/learning-video-foresight-reasoning-from-unlabeled-videos-via-on-policy-self-dist-8e7602f9/table-02.png)

*Table 4. **GRPO versus Future-OPSD.** Models are trained on Future-L1 and evaluated on TwiFF-Bench and SEED-Bench-R1 (mean of L1–L3). GRPO uses the student’s own base model as an LLM judge to provide rewards. Blue cells indicate in-domain evaluation.*

TwiFF SEED Train data Model Method Avg Avg

GRPO 52.1 26.5 **Qwen3-VL-2B** **Future-OPSD** **59.2** **35.5**

GRPO 66.1 41.3 **Qwen3-VL-8B** **Future-OPSD** **67.8** **44.8**

Future-L1

GRPO 52.7 32.8 **Qwen3.5-2B** **Future-OPSD** **55.9** **35.2**

GRPO 64.4 41.6 **Qwen3.5-9B** **Future-OPSD** **68.2** **43.5**

forms on both in-domain TwiFF-Bench and cross-domain SEED-Bench-R1 (Tab. 4). We see two possible causes: (1) open-ended answers lack verifiable rewards, and the LLM judge cannot provide accurate reward signals; (2) even with accurate rewards, reinforcing only the student’s own roll-

*Table 5. **Text versus image privilege on Future-L1.** Teachers receive future text or frames during Future-L1 training; students are evaluated on TwiFF-Bench. Blue parentheses show gains over the paired Naive OPSD row. Future frames outperform text, and Future-OPSD surpasses Naive OPSD with either modality.*

Method CoT Ans. Avg

**Qwen3-VL-8B**

Naive OPSD (z = text) 63.4 52.6 58.0 **Future-OPSD** (z = text) 67.9 (+4.5) 58.5 (+5.9) 63.2 (+5.2) Naive OPSD (z = image) 66.0 56.4 61.2 **Future-OPSD** (z = image) **71.9** (+5.9) **63.5** (+7.1) **67.8** (+6.6)

**Qwen3.5-9B**

Naive OPSD (z = text) 64.4 59.0 61.7 **Future-OPSD** (z = text) 69.6 (+5.2) 62.1 (+3.1) 65.8 (+4.1) Naive OPSD (z = image) 66.2 59.1 62.7 **Future-OPSD** (z = image) **70.4** (+4.2) **66.1** (+7.0) **68.2** (+5.5)

outs may not yield cross-domain generalization.

### 4.5. Which Design Matters? (DS2)

**Images outperform text.** On Future-L1, z = text comprises descriptions generated by Qwen3.5-27B from the

frames used as z = image. Both methods achieve higher scores with images (Tab. 5). A possible explanation is that captions compress the future before teacher scoring, whereas frames let the teacher select event evidence conditioned on the prediction question. The Qwen3-VL-8B image advantage is consistent with retaining cues omitted by question-agnostic captions, although the score comparison alone does not establish this mechanism. **Our search identifies** λ = 0.75 **as the best overall set-** **ting.** We sweep λ ∈{0, 0.25, 0.5, 0.75, 1} for both students on EgoPlan-IT and Future-L1 (Fig. 5). Combining contrastive and distillation signals improves performance, while pure contrast (λ = 1) collapses training on Future- L1. This is consistent with Sec. 3.4: at λ = 1, the KL anchor to the frozen future-conditioned teacher disappears, allowing policy drift and a larger surrogate gap without im-

![Figure 5](assets/learning-video-foresight-reasoning-from-unlabeled-videos-via-on-policy-self-dist-8e7602f9/figure-04.png)

*Figure 5. **Search over the mixing weight** λ. We sweep λ ∈ {0, 0.25, 0.5, 0.75, 1} for Qwen3-VL-8B and Qwen3.5-9B on both tasks: (a) EgoPlan-IT training with SEED-Bench-R1 evaluation; (b) Future-L1 training with TwiFF-Bench evaluation. Among the tested values, λ = 0.75 achieves the best overall performance, balancing contrastive learning and distillation.*

**A frozen teacher and a trainable vision encoder work** **best.** We vary which components are updated during training: the teacher (frozen at initialization or updated by EMA) and the student’s vision encoder (trained or frozen). Keeping the teacher frozen without EMA works best, suggesting that a fixed teacher gives a more stable reference, and jointly training the vision encoder further improves SEED-Bench- R1 accuracy (Fig. 6).

### 4.6. What Is the Computational Cost? (DS3)

## Future-OPSD adds only constant-factor overhead to

**Naive OPSD.** Let U denote student forward/backward optimization, R rollout generation and shared policy scoring, and F one frozen-teacher forward pass. For matched up-date budgets, SFT costs U, Naive OPSD R + U + F, and Future-OPSD R+U +2F per query. The additional scoring pass reuses the teacher without extra generation, backpropagation, or optimizer states, preserving asymptotic complexity. Table 6 shows approximately 19–33% more FLOPs and

![Figure 6](assets/learning-video-foresight-reasoning-from-unlabeled-videos-via-on-policy-self-dist-8e7602f9/figure-05.png)

*Figure 6. **Teacher weights and vision encoder** (Qwen3.5-2B, EgoPlan-IT). Each variant changes one setting of the default (frozen teacher, trained ViT).*

8–15% more training time than Naive OPSD with similar memory, consistent with bounded overhead.

*Table 6. **Training cost of Qwen3-VL-8B (8 B200 GPUs).** FLOPs in EFLOPs; Mem is the peak allocated memory averaged over the eight GPUs (GiB); Time is wall-clock hours (node-normalized for Future-OPSD on Future-L1).*

Data Method FLOPs Mem Time (h) Score

SFT 4.0 63.4 0.62 44.3 EgoPlan-IT Naive OPSD 9.4 53.6 3.28 48.9 **Future-OPSD** **53.6** 11.2 54.0 3.77

SFT 1.4 68.4 0.20 57.3 Future-L1 Naive OPSD 4.3 43.0 1.60 61.2 **Future-OPSD** **66.9** 5.7 42.5 1.73

## 5. Conclusion

Existing methods for video foresight reasoning depend on annotations or external large models, and learn from the entire future clip even though not all of it is equally important. To address both limitations, we proposed Future-OPSD. It adopts on-policy self-distillation to turn naturally occurring past–future video pairs into a self-supervised signal, and optimizes a tractable lower bound of a foresight score that interpolates a contrastive privilege advantage with a teacher–student distillation advantage, helping the student focus on the most valuable future information. Experiments on Qwen3-VL and Qwen3.5 show that Future-OPSD improves video foresight reasoning without compromising general video understanding, and scales with stronger teachers and more data. Token-level analyses confirm that it amplifies content information and suppresses context information. Although our conclusions are limited to the datasets and models studied here, we believe our findings provide useful guidance for improving VLM foresight reasoning.

## References

\[1\] Rishabh Agarwal, Nino Vieillard, Yongchao Zhou, Piotr Stanczyk, Sabela Ramos Garea, Matthieu Geist, and Olivier Bachem. On-policy distillation of language models: Learning from self-generated mistakes. In *International Confer-* *ence on Learning Representations (ICLR)*, 2024. 2

\[2\] Alexandre Alahi, Kratarth Goel, Vignesh Ramanathan, Alexandre Robicquet, Li Fei-Fei, and Silvio Savarese. Social LSTM: Human trajectory prediction in crowded spaces. In *IEEE Conference on Computer Vision and Pattern Recog-* *nition (CVPR)*, 2016. 1

\[3\] Mido Assran, Adrien Bardes, David Fan, Quentin Garrido, Russell Howes, Mojtaba Komeili, Matthew Muckley, Ammar Rizvi, Claire Roberts, Koustuv Sinha, Artem Zholus, Sergio Arnaud, Abha Gejji, Ada Martin, Francois Robert Hogan, Daniel Dugas, Piotr Bojanowski, Vasil Khalidov, Patrick Labatut, Francisco Massa, Marc Szafraniec, Kapil Krishnakumar, Yong Li, Xiaodong Ma, Sarath Chandar, Franziska Meier, Yann LeCun, Michael Rabbat, and Nicolas Ballas. V-JEPA 2: Self-supervised video models enable understanding, prediction and planning. *arXiv preprint* *arXiv:2506.09985*, 2025. 1, 2

\[4\] Shuai Bai, Yuxuan Cai, Ruizhe Chen, Keqin Chen, Xionghui Chen, Zesen Cheng, Lianghao Deng, Wei Ding, Chang Gao, Chunjiang Ge, Wenbin Ge, Zhifang Guo, Qidong Huang, Jie Huang, Fei Huang, Binyuan Hui, Shutong Jiang, Zhaohai Li, Mingsheng Li, Mei Li, Kaixin Li, Zicheng Lin, Junyang Lin, Xuejing Liu, Jiawei Liu, Chenglong Liu, Yang Liu, Dayiheng Liu, Shixuan Liu, Dunjie Lu, Ruilin Luo, Chenxu Lv, Rui Men, Lingchen Meng, Xuancheng Ren, Xingzhang Ren, Sibo Song, Yuchong Sun, Jun Tang, Jianhong Tu, Jianqiang Wan, Peng Wang, Pengfei Wang, Qiuyue Wang, Yuxuan Wang, Tianbao Xie, Yiheng Xu, Haiyang Xu, Jin Xu, Zhibo Yang, Mingkun Yang, Jianxin Yang, An Yang, Bowen Yu, Fei Zhang, Hang Zhang, Xi Zhang, Bo Zheng, Humen Zhong, Jingren Zhou, Fan Zhou, Jing Zhou, Yuanzhi Zhu, and Ke Zhu. Qwen3-VL technical report. *arXiv preprint* *arXiv:2511.21631*, 2025. 5

\[5\] Mu Cai, Reuben Tan, Jianrui Zhang, Bocheng Zou, Kai Zhang, Feng Yao, Fangrui Zhu, Jing Gu, Yiwu Zhong, Yuzhang Shang, Yao Dou, Jaden Park, Jianfeng Gao, Yong Jae Lee, and Jianwei Yang. TemporalBench: Benchmarking fine-grained temporal understanding for multimodal video models. *arXiv preprint arXiv:2410.10818*, 2024. 5

\[6\] Qian Chen, Jinlan Fu, Changsong Li, Min Zhang, See- Kiong Ng, and Xipeng Qiu. FutureOmni: Evaluating future forecasting from omni-modal context for multimodal LLMs. In *International Conference on Machine Learning (ICML)*, pages 14208–14231, 2026. 1, 2

\[7\] Yi Chen, Yuying Ge, Rui Wang, Yixiao Ge, Lu Qiu, Ying Shan, and Xihui Liu. Exploring the effect of reinforcement learning on video understanding: Insights from SEED- Bench-R1. *arXiv preprint arXiv:2503.24376*, 2025. 2, 5

\[8\] Yi Chen, Yuying Ge, Yixiao Ge, Mingyu Ding, Bohao Li, Rui Wang, Ruifeng Xu, Ying Shan, and Xihui Liu. EgoPlan- Bench: Benchmarking multimodal large language models

*International Journal of Com-* for human-level planning. *puter Vision*, 134(3):118, 2026. 2, 5 \[9\] Junhao Cheng, Liang Hou, Xin Tao, and Jing Liao. Videoas-answer: Predict and generate next video event with Joint- GRPO. In *IEEE/CVF Conference on Computer Vision and* *Pattern Recognition (CVPR)*, 2026. 2

\[10\] Dima Damen, Hazel Doughty, Giovanni Maria Farinella, Sanja Fidler, Antonino Furnari, Evangelos Kazakos, Davide Moltisanti, Jonathan Munro, Toby Perrett, Will Price, and Michael Wray. Scaling egocentric vision: The EPIC- KITCHENS dataset. In *European Conference on Computer* *Vision (ECCV)*, 2018. 1

\[11\] Dima Damen, Hazel Doughty, Giovanni Maria Farinella, Antonino Furnari, Evangelos Kazakos, Jian Ma, Davide Moltisanti, Jonathan Munro, Toby Perrett, Will Price, and Michael Wray. Rescaling egocentric vision: Collection, pipeline and challenges for EPIC-KITCHENS-100. *Inter-* *national Journal of Computer Vision*, 130(1):33–55, 2022.

\[12\] Yilun Du, Mengjiao Yang, Bo Dai, Hanjun Dai, Ofir Nachum, Joshua B. Tenenbaum, Dale Schuurmans, and Pieter Abbeel. Learning universal policies via text-guided video generation. In *Advances in Neural Information Pro-* *cessing Systems (NeurIPS)*, 2023. 1

\[13\] Pengcheng Fang, Hongli Chen, and Xiaohao Cai. Privileged foresight distillation: Zero-cost future correction for world action models. *arXiv preprint arXiv:2604.25859*, 2026. 2

\[14\] Chelsea Finn, Ian Goodfellow, and Sergey Levine. Unsupervised learning for physical interaction through video prediction. In *Advances in Neural Information Processing Systems* *(NeurIPS)*, 2016. 1

\[15\] Aaron Foss, Chloe Evans, Sasha Mitts, Koustuv Sinha, Ammar Rizvi, and Justine T. Kao. CausalVQA: A physically grounded causal reasoning benchmark for video models. *arXiv preprint arXiv:2506.09943*, 2025. 2

\[16\] Chaoyou Fu, Yuhan Dai, Yongdong Luo, Lei Li, Shuhuai Ren, Renrui Zhang, Zihan Wang, Chenyu Zhou, Yunhang Shen, Mengdan Zhang, Peixian Chen, Yanwei Li, Shaohui Lin, Sirui Zhao, Ke Li, Tong Xu, Xiawu Zheng, Enhong Chen, Caifeng Shan, Ran He, and Xing Sun. Video-MME: The first-ever comprehensive evaluation benchmark of multi-modal LLMs in video analysis. In *IEEE/CVF Conference* *on Computer Vision and Pattern Recognition (CVPR)*, pages 24108–24118, 2025. 5

\[17\] Antonino Furnari and Giovanni Maria Farinella. What would you expect? anticipating egocentric actions with rollingunrolling LSTMs and modality attention. In *IEEE/CVF In-* *ternational Conference on Computer Vision (ICCV)*, 2019.

\[18\] Antonino Furnari and Giovanni Maria Farinella. Rollingunrolling LSTMs for action anticipation from first-person video. *IEEE Transactions on Pattern Analysis and Machine* *Intelligence*, 43(11):4021–4036, 2021. 2

\[19\] Rohit Girdhar and Kristen Grauman. Anticipative video In *IEEE/CVF International Conference on* transformer. *Computer Vision (ICCV)*, pages 13505–13515, 2021. 1

\[20\] Dayoung Gong, Joonseok Lee, Manjin Kim, Seong Jong Ha, and Minsu Cho. Future transformer for long-term action an-

ticipation. In *IEEE/CVF Conference on Computer Vision and* *Pattern Recognition (CVPR)*, pages 3052–3061, 2022. 2

\[21\] Zhantao Gong, Liaoyuan Fan, Qing Guo, Xun Xu, Xulei Yang, and Shijie Li. Thinking ahead: Foresight intelligence in MLLMs and world model. In *European Conference on* *Computer Vision (ECCV)*, 2026. 1

\[22\] Kristen Grauman, Andrew Westbury, Eugene Byrne, Zachary Chavis, Antonino Furnari, Rohit Girdhar, Jackson Hamburger, Hao Jiang, Miao Liu, Xingyu Liu, Miguel Martin, Tushar Nagarajan, Ilija Radosavovic, Santhosh Kumar Ramakrishnan, Fiona Ryan, Jayant Sharma, Michael Wray, Mengmeng Xu, Eric Zhongcong Xu, Chen Zhao, Siddhant Bansal, Dhruv Batra, Vincent Cartillier, Sean Crane, Tien Do, Morrie Doulaty, Akshay Erapalli, Christoph Feichtenhofer, Adriano Fragomeni, Qichen Fu, Abrham Gebreselasie, Cristina Gonz ́alez, James Hillis, Xuhua Huang, Yifei Huang, Wenqi Jia, Weslie Khoo, J ́achym Kol ́aˇr, Satwik Kottur, Anurag Kumar, Federico Landini, Chao Li, Yanghao Li, Zhenqiang Li, Karttikeya Mangalam, Raghava Modhugu, Jonathan Munro, Tullie Murrell, Takumi Nishiyasu, Will Price, Paola Ruiz, Merey Ramazanova, Leda Sari, Kiran Somasundaram, Audrey Southerland, Yusuke Sugano, Ruijie Tao, Minh Vo, Yuchen Wang, Xindi Wu, Takuma Yagi, Ziwei Zhao, Yunyi Zhu, Pablo Arbel ́aez, David Crandall, Dima Damen, Giovanni Maria Farinella, Christian Fuegen, Bernard Ghanem, Vamsi Krishna Ithapu, C. V. Jawahar, Hanbyul Joo, Kris Kitani, Haizhou Li, Richard Newcombe, Aude Oliva, Hyun Soo Park, James M. Rehg, Yoichi Sato, Jianbo Shi, Mike Zheng Shou, Antonio Torralba, Lorenzo Torresani, Mingfei Yan, and Jitendra Malik. Ego4D: Around the In *IEEE/CVF* world in 3,000 hours of egocentric video. *Conference on Computer Vision and Pattern Recognition* *(CVPR)*, pages 18995–19012, 2022. 1

\[23\] Agrim Gupta, Justin Johnson, Li Fei-Fei, Silvio Savarese, and Alexandre Alahi. Social GAN: Socially acceptable trajectories with generative adversarial networks. In *IEEE/CVF* *Conference on Computer Vision and Pattern Recognition* *(CVPR)*, 2018. 1

\[24\] David Ha and J ̈urgen Schmidhuber. Recurrent world models facilitate policy evolution. In *Advances in Neural Informa-* *tion Processing Systems (NeurIPS)*, 2018. 1

\[25\] Danijar Hafner, Timothy Lillicrap, Jimmy Ba, and Mohammad Norouzi. Dream to control: Learning behaviors by latent imagination. In *International Conference on Learning* *Representations (ICLR)*, 2020. 1

\[26\] Anthony Hu, Lloyd Russell, Hudson Yeo, Zak Murez, George Fedoseev, Alex Kendall, Jamie Shotton, and Gianluca Corrado. GAIA-1: A generative world model for autonomous driving. *arXiv preprint arXiv:2309.17080*, 2023. 1

\[27\] Tianxiang Jiang, Linquan Wu, Sheng Xia, Songze Li, Ziang Yan, Haoyu Yang, Yu Qiao, and Yi Wang. Imagine before you predict: Interleaved latent visual reasoning for video event prediction. In *Conference on Empirical Methods in* *Natural Language Processing (EMNLP)*, 2026. 1, 2, 5

\[28\] Sanghwan Kim, Daoji Huang, Yongqin Xian, Otmar Hilliges, Luc Van Gool, and Xi Wang. PALM: Predicting

actions through language models. In *European Conference* *on Computer Vision (ECCV)*, 2024. 2

\[29\] Kris M. Kitani, Brian D. Ziebart, J. Andrew Bagnell, and Martial Hebert. Activity forecasting. In *European Confer-* *ence on Computer Vision (ECCV)*, 2012. 1

\[30\] Kehan Lan, Kaining Ying, and Henghui Ding. FeVOS: Fore- In *European* sight expression video object segmentation. *Conference on Computer Vision (ECCV)*, 2026. 1

\[31\] Jie Lei, Licheng Yu, Tamara Berg, and Mohit Bansal. What is more likely to happen next? video-and-language future event prediction. In *Conference on Empirical Methods in* *Natural Language Processing (EMNLP)*, pages 8769–8784, 2020. 1, 2

\[32\] Jiaze Li, Hao Yin, Haoran Xu, Boshen Xu, Wenhui Tan, Zewen He, Jianzhong Ju, Zhenbo Luo, and Jian Luan. Video- OPD: Efficient post-training of multimodal large language models for temporal video grounding via on-policy distil- In *International Conference on Machine Learning* lation. *(ICML)*, pages 71914–71931, 2026. 2

\[33\] Kunchang Li, Yali Wang, Yinan He, Yizhuo Li, Yi Wang, Yi Liu, Zun Wang, Jilan Xu, Guo Chen, Ping Luo, Limin Wang, and Yu Qiao. MVBench: A comprehensive multi-modal video understanding benchmark. In *IEEE/CVF Conference* *on Computer Vision and Pattern Recognition (CVPR)*, pages 22195–22206, 2024. 5

\[34\] Hongyu Liu, Chun Wang, Feng Gao, Xuanhua He, Yue Ma, Ziyu Wan, Yong Zhang, Xiaoming Wei, and Qifeng Chen. OPSD-V: On-policy self-distillation for post-training *arXiv preprint* few-step autoregressive video generators. *arXiv:2607.08766*, 2026. 2

\[35\] Junhua Liu, Zhangcheng Wang, Zhike Han, Ningli Wang, Guotao Liang, and Kun Kuang. TwiFF (think with future frames): A large-scale dataset for dynamic visual reasoning. *arXiv preprint arXiv:2602.10675*, 2026. 1, 2, 5

\[36\] Yuanxin Liu, Shicheng Li, Yi Liu, Yuxiang Wang, Shuhuai Ren, Lei Li, Sishuo Chen, Xu Sun, and Lu Hou. TempCompass: Do video LLMs really understand videos? In *Findings* *of the Association for Computational Linguistics: ACL 2024*, pages 8731–8772, 2024. 5

\[37\] David Lopez-Paz, L ́eon Bottou, Bernhard Sch ̈olkopf, and Vladimir Vapnik. Unifying distillation and privileged information. In *International Conference on Learning Represen-* *tations (ICLR)*, 2016. 2

\[38\] Zongnan Ma, Fuchun Zhang, Zhixiong Nan, and Yao Ge. Intention action anticipation model with guide-feedback loop mechanism. *Knowledge-Based Systems*, 292:111626, 2024.

\[39\] Michael Mathieu, Camille Couprie, and Yann LeCun. Deep multi-scale video prediction beyond mean square error. In *In-* *ternational Conference on Learning Representations (ICLR)*, 2016. 1

\[40\] Leyi Pan, Shuchang Tao, Yunpeng Zhai, Lingzhe Zhang, Zhaoyang Liu, Bolin Ding, Aiwei Liu, and Lijie Wen. RLCSD: Reinforcement learning with contrastive on-policy self-distillation. *arXiv preprint arXiv:2606.11709*, 2026. 2

\[41\] Ben Poole, Sherjil Ozair, Aaron van den Oord, Alex Alemi, and George Tucker. On variational bounds of mutual infor-

mation. In *International Conference on Machine Learning* *(ICML)*, pages 5171–5180, 2019. 3

\[42\] Qwen Team. Qwen3.5: Towards native multimodal agents, 2026. 5

\[43\] Tim Salzmann, Boris Ivanovic, Punarjay Chakravarty, and Marco Pavone. Trajectron++: Dynamically-feasible trajectory forecasting with heterogeneous data. In *European Con-* *ference on Computer Vision (ECCV)*, 2020. 1

\[44\] John Schulman, Filip Wolski, Prafulla Dhariwal, Alec Radford, and Oleg Klimov. Proximal policy optimization algorithms. *arXiv preprint arXiv:1707.06347*, 2017. 4

\[45\] Zhihong Shao, Peiyi Wang, Qihao Zhu, Runxin Xu, Junxiao Song, Xiao Bi, Haowei Zhang, Mingchuan Zhang, Y. K. Li, Y. Wu, and Daya Guo. DeepSeekMath: Pushing the limits of mathematical reasoning in open language models. *arXiv* *preprint arXiv:2402.03300*, 2024. 6

\[46\] Yansong Shi, Qingsong Zhao, Tianxiang Jiang, Xiangyu Zeng, Yi Wang, and Limin Wang. RIVER: A real-time interaction benchmark for video LLMs. In *International Confer-* *ence on Learning Representations (ICLR)*, 2026. 1, 2

\[47\] Samyak Shrestha and Alexander Tessier. Rethinking priv*arXiv* ileged information in on-policy self-distillation. *preprint arXiv:2608.18271*, 2026. 2

\[48\] Qile Su, Jing Tang, Rui Chen, Lei Sun, and Xiangxiang Chu. Video-CoE: Reinforcing video event prediction via chain of events. In *IEEE/CVF Conference on Computer Vision and* *Pattern Recognition (CVPR)*, 2026. 2

\[49\] Xiaokun Sun, Zezhong Wu, Zewen Ding, and Linli Xu. MVP: Enhancing video large language models via self-supervised masked video prediction. In *Annual Meeting of* *the Association for Computational Linguistics (ACL)*, pages 19478–19493, 2026. 2

\[50\] Izzeddin Teeti, Rongali Sai Bhargav, Vivek Singh, Andrew Bradley, Biplab Banerjee, and Fabio Cuzzolin. Temporal DINO: A self-supervised video strategy to enhance action prediction. In *IEEE/CVF International Conference on Com-* *puter Vision Workshops (ICCVW)*, pages 3281–3291, 2023. 2

\[51\] Aaron van den Oord, Yazhe Li, and Oriol Vinyals. Representation learning with contrastive predictive coding. *arXiv* *preprint arXiv:1807.03748*, 2018. 3

\[52\] Vladimir Vapnik and Akshay Vashist. A new learning paradigm: Learning using privileged information. *Neural* *Networks*, 22(5–6):544–557, 2009. 2

\[53\] Shravan Venkatraman, Wenshuai Zhao, Mohammad Hassan Vali, and Arno Solin. Temporal self-distillation: Learning visual state tracking in videos without supervision. *arXiv* *preprint arXiv:2609.04203*, 2026. 2

\[54\] Carl Vondrick, Hamed Pirsiavash, and Antonio Torralba. Anticipating visual representations from unlabeled video. In *IEEE Conference on Computer Vision and Pattern Recogni-* *tion (CVPR)*, pages 98–106, 2016. 1, 2

\[55\] Haonan Wang, Hongfu Liu, Xiangyan Liu, Chao Du, Kenji Kawaguchi, Ye Wang, and Tianyu Pang. Fostering video reasoning via next-event prediction. In *International Con-* *ference on Learning Representations (ICLR)*, 2026. 1, 2, 5

\[56\] Kaishen Wang, Dongdi Zhao, Yijun Liang, Dingqiang Ye, Ruibo Chen, Heng Huang, and Di Fu. Where to look matters: On-policy self-distillation for long-video understanding. *arXiv preprint arXiv:2608.25356*, 2026. 2

\[57\] Ziyue Wang, Shiqi Huang, Weiwen Xu, Bihan Wen, and Xudong Jiang. Video-OPSD: Exploiting privileged visual evidence for on-policy self-distillation in video large language models. *arXiv preprint arXiv:2608.27065*, 2026.

\[58\] Keming Wu, Baoyi Wang, Kaichen Zhang, Xiang An, Zuhao Yang, Sudong Wang, Haowei Zhu, Tingxuan Huang, Hongcheng Gao, and Bin Wang. StreamOPD: A post-training recipe with spatio-temporal cue gating for streaming video understanding. *arXiv preprint arXiv:2608.16320*, 2026. 2

\[59\] Kexin Yi, Chuang Gan, Yunzhu Li, Pushmeet Kohli, Jiajun Wu, Antonio Torralba, and Joshua B. Tenenbaum. CLEVRER: Collision events for video representation and In *International Conference on Learning Rep-* reasoning. *resentations (ICLR)*, 2020. 1

\[60\] En Yu, Liang Zhao, Yana Wei, Jinrong Yang, Dongming Wu, Lingyu Kong, Haoran Wei, Tiancai Wang, Zheng Ge, Xiangyu Zhang, and Wenbing Tao. Merlin: Empowering multi-modal LLMs with foresight minds. In *European Conference* *on Computer Vision (ECCV)*, 2024. 1, 2

\[61\] Xinlei Yu, Gen Li, Qingyi Si, Guibin Zhang, Yuqi Xu, Congcong Wang, Shuai Dong, Kaiwen Tuo, Xiangyu Zeng, Kaituo Feng, Qunzhong Wang, Yang Shi, Xiaobin Hu, Xiangyu Yue, Jiaqi Wang, and Shuicheng Yan. DOPD: Dual *arXiv preprint arXiv:2606.30626*, on-policy distillation. 2026. 2

\[62\] Qi Zhao, Shijie Wang, Ce Zhang, Changcheng Fu, Minh Quan Do, Nakul Agarwal, Kwonjoon Lee, and Chen Sun. AntGPT: Can large language models help long-term In *International Confer-* action anticipation from videos? *ence on Learning Representations (ICLR)*, 2024. 1, 2

\[63\] Siyan Zhao, Zhihui Xie, Mengchen Liu, Jing Huang, Guan Pang, Feiyu Chen, and Aditya Grover. Self-distilled reasoner: On-policy self-distillation for large language models. In *International Conference on Machine Learning (ICML)*, pages 162433–162448, 2026. 2, 5, 6

\[64\] Qihui Zhu, Yuchen Wang, Zijian Wen, Tao Zhang, Mengjie Zhang, Yang Liu, Shuangwu Chen, Siying Wu, Jian Yang, and Xiaofeng Jiang. RP-OPSD: Resolution-privileged on-policy self-distillation for multimodal large language models. *arXiv preprint arXiv:2607.24447*, 2026. 2

\[65\] Xiaoyu Zhu, Xinke Deng, Suresh Taddewadikar, Arnab Kumar Mondal, Zhongyu Jiang, Ian Fasel, and Joerg Liebelt. Beyond visual CoT: Internalized visual thinking for proac*arXiv preprint arXiv:2608.15869*, tive video reasoning. 2026. 1, 2

\[66\] Yuxin Zuo, Kaiyan Zhang, Li Sheng, Shang Qu, Ganqu Cui, Xuekai Zhu, Haozhan Li, Yuchen Zhang, Xinwei Long, Ermo Hua, Biqing Qi, Youbang Sun, Zhiyuan Ma, Lifan Yuan, Ning Ding, and Bowen Zhou. TTRL: Test-time re- In *Advances in Neural Information* inforcement learning. *Processing Systems (NeurIPS)*, 2025. 5, 6
