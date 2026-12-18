---
title: "CausalViT: A Native Causal Vision Encoder at Million-Token Scale"
source: "Hugging Face Daily & Monthly Papers"
source_id: "huggingface-papers"
category: "paper"
url: "https://arxiv.org/pdf/2612.11463"
author: ""
published: "2026"
fetched_at: "2026-12-17T10:07:15+00:00"
tags: []
---

# CausalViT: A Native Causal Vision Encoder at Million-Token Scale

_Original: https://arxiv.org/pdf/2612.11463_

## KlingAI Research

**Abstract.** We introduce **CausalViT**, a native causal vision encoder that scales to millions of visual tokens under constant history memory while preserving fine-grained spatial semantics. At its core lies a 3:1 hybrid spatiotemporal backbone pairing intra-frame bidirectional interaction with strict cross-frame causality: Kimi Delta Attention (KDA) propagates long-range temporal context through a fixed-size recurrent state, while Mixture-of-Time Attention (MoTA) provides direct access to bounded recent neighborhoods, backed by continuous-time encoding and bespoke hardware-efficient kernels. Pretrained in two stages—first on 20B image–text pairs, then on 5B image–text and 1M-hour video–text data (captions and QA)—CausalViT serves as a standalone, transferable visual backbone. To further cut downstream LLM prefill cost, we pair it with **PatchSelector**, a query-independent sparse token selector over CausalViT’s contextualized features, and dense-to-sparse on-policy distillation (D2S-OPD). Under fair comparisons, CausalViT surpasses mainstream vision encoders across image retrieval, image understanding (+3.40 average), and frozen-encoder long-video benchmarks, while PatchSelector removes 60%–75% of visual tokens with near-lossless accuracy and delivers a 2.23× LLM prefill speedup at 256K context. These results establish CausalViT as a scalable, drop-in causal vision backbone for image understanding, hour-long video reasoning, live video streams, and multi-turn multimodal agents.

**Keywords:** Causal Vision Encoder, Long-Horizon Video Understanding, Kimi Delta Attention, Mixture-of-Time Attention, Sparse Visual Token Selection, On-Policy Distillation

**Date:** December 9, 2026

**Homepage:** https://causalvit.github.io/

## (c) CausalViT (Ours)

## (a) Frame-wise ViT

Independent encoding per frame

Long-range context via fixed-size recurrent state (channel-wise decay) **KDA layers**

*St−*2 *St−*1

*update / read*

*t−*1 *t*+1 t

No temporal context *·* Frame-isolated

## (b) Global Spatiotemporal

*t−*2 *t−*1 *t*+1 (future)

All-to-all attention across every frame

Full in-frame + bounded local neighborhood over recent past frames **MoTA layers**

## Hybrid backbone

*t−*1 *t*+1 (future) t

## Patch Causal

*×*6 **KDA** **KDA** **KDA** **MoTA** **Emb** **Tokens**

Non-causal *· O*((*T P* )2) cost

**Bidirectional in-frame** *·* **Causal across frames**

St *Future masked*

## t (current)

**Figure 1 Spatiotemporal visual encoding paradigms.** (a) Frame-wise ViTs encode each frame in isolation without temporal context; (b) global spatiotemporal attention attends across all frames (including future frames) at quadratic cost; (c) **CausalViT** preserves bidirectional in-frame interaction under strict cross-frame causality via a hybrid backbone, combining fixed-size **KDA** recurrent states (St) with bounded local **MoTA** attention over recent past frames at constant history memory.

## Contents

## 1 Introduction

## 2 CausalViT Architecture

## Technical Report

2.1 Hybrid Causal Backbone . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 2.2 From GDN to Kimi Delta Attention (KDA) . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 2.3 Mixture-of-Time Attention (MoTA) . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 2.4 Continuous-Time Encoding . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

## 3 Two-Stage Visual Pretraining

3.1 Stage 1: Image–Text Semantic Pretraining . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 3.2 Stage 2: Causal Image–Video Pretraining . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

## 4 PatchSelector and Decoder Adaptation

4.1 Query-Independent Scorer and Chunked Selection . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 4.2 Caption-Likelihood Reward Design . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 4.3 Group-Relative Policy Learning . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 4.4 Dense-to-Sparse On-Policy Distillation . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

## 5 Training and Inference Infrastructure

5.1 Long-Sequence Latency and Backbone Choice . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 5.2 Kernel Design across Training and Inference . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 5.2.1 Halo-Shared MoTA Kernels . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 5.2.2 Sequence-Parallel KDA Kernel Adaptations . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 5.3 Context Parallelism and Training Execution . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

## 6 Experiments

6.1 Image Retrieval and Understanding . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 6.2 Video Understanding with Frozen CausalViT . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 6.3 PatchSelector and D2S-OPD . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 6.4 Ablations and Analysis . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 6.4.1 Stage 1 Pretraining Ablations . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 6.4.2 Causal Video vs. Frame-wise Encoding . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 6.4.3 MoTA Window Analysis . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

## 7 Conclusion

## Contributors

## References

## A Temporal Feature Diagnostics

A.1 Feature Repetition and Temporal Dependence . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

A.2 MoTA Attention Patterns . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

## 1 Introduction

## Technical Report

As multimodal large language models (MLLMs) evolve into increasingly capable agents \[3, 6, 14, 27, 28, 35\], the

representational and computational demands of visual perception—particularly in long-horizon video settings—are be-

coming a central bottleneck. This shift toward hour-long videos \[11, 19, 42\], live video streams \[8, 10\], and multi-turn

multimodal agent tasks \[12, 18\], where models must continuously process millions of visual tokens, exposes key limita-

tions in current visual encoding paradigms. In particular, encoding frames independently omits temporal dynamics and

pushes long-context reasoning onto the large language model (LLM), whereas global spatiotemporal attention incurs

quadratic compute and memory costs, hindering throughput, million-token scaling, and real-time interactivity.

Existing encoders fall short on either temporal modeling or scalability. Mainstream ViTs—such as SigLIP/SigLIP 2 \[40,

51\], Meta’s Perception Encoder (PE) \[5\], MoonViT \[27\], and the vision encoder of Qwen2.5-VL \[3\]—deliver strong

spatial semantics at scale, but process only single frames or short local clips. Spatiotemporal attention architectures \[2, 4,

16\] restore cross-frame interaction inside the vision backbone, yet remain non-causal or scale super-linearly in compute

and memory with video length. The core challenge remains: building a vision encoder that combines fine-grained spatial

semantics with causal temporal modeling at bounded cost—essential for scalable long-horizon multimodal agents.

In this work, we present **CausalViT**, a native causal vision encoder that scales to **millions of visual tokens** with bounded

history memory (Figure 1). At its core lies a **hybrid spatiotemporal backbone** that preserves bidirectional interaction

within each frame while enforcing strict causality across frames. Kimi Delta Attention (KDA) \[26\] propagates long-

range temporal context through a fixed-size recurrent state with channel-wise decay gates. Complementing KDA’s

compressed memory, our Mixture-of-Time Attention (MoTA)—inspired by MoDA \[53\]—attends globally within the

current frame while attending only to a bounded local spatial neighborhood across recent past frames, preserving fine

visual detail at minimal extra cost. Crucially, both KDA’s recurrent state and MoTA’s short-window KV cache remain

constant regardless of video length, and we implement MoTA efficiently via a custom TileLang \[41\] kernel paired with

FlashAttention \[15\]. To support variable frame rates and varying image sizes, continuous-time encoding embeds frame

order and timestamps, while static images are processed natively as single dynamic-resolution frames \[17\].

Even with bounded-memory encoding, feeding all video tokens into a downstream LLM incurs heavy prefill over-

heads \[9, 37, 48\]. Because CausalViT integrates cross-frame context inside the encoder, we introduce **PatchSelector**,

a lightweight, query-independent module selecting a budgeted subset of contextualized features before the vision–

language projector. The selected features can be cached across queries and reused by different downstream LLMs.

Following reward-based selection \[32, 43\], we train the selector via caption likelihood with the encoder frozen, and use

dense-to-sparse on-policy distillation (D2S-OPD) \[1\] to adapt downstream LLMs to compressed inputs.

To realize CausalViT at scale, we develop a two-stage visual pretraining pipeline (Figure 2). Initialized from a hybrid

language model \[35\], Stage 1 trains on **20B image–text pairs** with SigLIP and SuperClass objectives \[6, 22, 51\] to

establish spatial and text-rich semantics. Stage 2 extends this image encoder to causal video modeling on **5B image–text**

and **1M-hour video–text data** (captions and QA) via multimodal language modeling, yielding a standalone, transferable

visual encoder. Across image–text retrieval \[29, 39, 49\] and downstream image and long-video benchmarks \[19, 21,

42, 45, 52\], CausalViT achieves substantial improvements over mainstream vision encoders. On Qwen3.5-0.8B-LM,

PatchSelector removes **75%** of visual tokens with a mean drop of 0.38 points. With additional D2S-OPD on Qwen3.5-

4B, removing **60%** of visual tokens yields a mean drop of 0.22 points relative to the adapted model’s full-input reference.

## Contributions

• **CausalViT:** a native causal hybrid vision encoder combining KDA, MoTA, and continuous-time encoding to scale to millions of visual tokens with constant history memory.

• **PatchSelector:** a query-independent, multi-budget token selector over CausalViT’s contextualized features (paired with D2S-OPD) enabling cross-query reuse and 60%–75% token removal with near-lossless accuracy.

• **Fair empirical validation at scale:** through two-stage visual pretraining on 20B image–text pairs and then 5B image– text and 1M-hour video–text data (captions and QA), CausalViT delivers substantial gains over mainstream vision encoders across image–text retrieval, image understanding, and long-video benchmarks.

## Technical Report

**Stage 1: Images** **Stage 2: Images + Video** **Downstream Adaptation**

*L*image

## Multimodal LM loss

+

*L*SigLIP

*L*SuperClass

## Large-scale LLM

## SigLIP

## SuperClass

## Projector

## Global pooling

## convert

## CausalViT

## CausalViT

GDN + frame attention

KDA + MoTA

## LM

## Projector

## PatchSelector

*optional*

## freeze

## CausalViT

KDA + MoTA

**20B image–text pairs** **5B images** + **1M video hours** **Videos**

**Figure 2 Two-stage pretraining and downstream adaptation of CausalViT.** Stage 1 learns image–text semantics on 20B pairs with

joint SigLIP and SuperClass supervision; Stage 2 extends the Stage 1 encoder to causal temporal modeling (KDA + MoTA) on 5B

image–text and 1M-hour video–text data (captions and QA) with a large-scale LLM; Downstream Adaptation freezes CausalViT and

adapts a downstream LM through a projector, with an optional PatchSelector (or direct bypass) for visual token compression.

## 2 CausalViT Architecture

CausalViT is a native causal vision encoder for both images and long-horizon videos, scaling to millions of visual

tokens with constant history memory (Figure 3). Pairing bidirectional spatial interaction within each frame with strict

temporal causality across frames, it comprises a 3:1 hybrid causal backbone (Section 2.1), Kimi Delta Attention (KDA)

converted from Gated DeltaNet (Section 2.2), Mixture-of-Time Attention (MoTA) over bounded recent neighborhoods

(Section 2.3), and continuous-time encoding (Section 2.4).

### 2.1 Hybrid Causal Backbone

**Shared visual path and frame-level causality.** CausalViT processes images and videos through one shared visual path-

way. A learned patch embedding maps aspect-ratio-preserving, native-resolution inputs \[17\] into the backbone hidden

space, with static images entering natively as single-frame sequences. Causality is enforced strictly at the frame level:

every patch attends bidirectionally across the current frame, while cross-frame access is restricted solely to preceding

frames, leaving future frames inaccessible.

**3:1 hybrid architecture.** As shown in Figure 3, the 24-block encoder is organized into six groups, each stacking three

linear-attention blocks (GDN →KDA) followed by one frame-attention block (Attn →MoTA), with block internals

illustrated on the right. Within this 3:1 layout, KDA compresses long-range temporal context into a fixed-size recurrent

state, while MoTA preserves global intra-frame semantics and direct access to a bounded recent-frame KV cache.

Together, they keep history memory constant across video lengths and scale compute linearly with frames (Section 5.1).

**Initialization and stage-wise extension.** We initialize the 24-block backbone from Qwen3.5-0.8B-LM \[35\] (3 GDN

+ 1 Attention). Stage 1 confines the recurrent state and spatial attention within each image to learn visual semantics

with GDN \[46\] and frame attention (Section 3.1). Extending to video in Stage 2 (Section 3.2), state propagation carries

across frames, the linear-attention blocks convert from GDN to KDA \[26\], the frame-attention blocks extend to MoTA,

and continuous-time features are added to distinguish frame order from elapsed time (orange in Figure 3), while static

images pass through identically with empty history.

## CausalViT backbone

All patch features

RMSNorm

+

SwiGLU

*h/√dh* *t/√dh* *QK⊤*

*QK⊤*

RMSNorm

*Q, Kt* *Q, Kh*

1*×*

*QKt, Kh* *Vt, Vh*

+

2D RoPE

Attn. *→*MoTA

RMSNorm

RMSNorm

*Wq*

6*×*

+

SwiGLU

RMSNorm

3*×*

+

GDN *→*KDA

*qi* *ki*

RMSNorm

*ℓ*2

SiLU

Conv

Time embedding

+

*Wq*

Patch embedding

Image / video

## Technical Report

**Frame attention** *→***MoTA**

*Wo*

*W* = 8*,* 3*×*3

*×*

*PfVt* + *PhVh* *Vt, Vh*

Joint softmax

*×*

2D RoPE

1 + *η* tanh

*σ*

RMSNorm

*Wg*

*Wv*

*Wk*

*Wz*

*hi*

**GDN** *→***KDA**

*Wo*

*×*

RMSNorm

Kimi Delta Attention

α*i* *βi*

*vi*

*ℓ*2

α*i*

*σ*

SiLU

SiLU

SiLU

+

Conv

Conv

*Wδ*

init = 0

*Wβ*

*Wk*

*Wv*

*Wα*

*Wz*

*hi*

**Figure 3 CausalViT hybrid causal architecture.** The 24-block encoder consists of six groups, each stacking three linear-attention

blocks (GDN →KDA) followed by one frame-attention block (Attn →MoTA). Orange marks Stage 2 temporal extensions:

continuous-time embeddings, the zero-initialized channel-wise decay residual Wδ in KDA, and MoTA’s gated historical branch

(W = 8, 3 × 3) with joint softmax.

### 2.2 From GDN to Kimi Delta Attention (KDA)

Stage 1 inherits Gated DeltaNet (GDN) \[46\], which pairs a delta-rule update with a single scalar forget gate shared

across all key channels in each head. In video, however, global scene context persists across many frames while local

motion shifts rapidly. Converting to Kimi Delta Attention (KDA) \[26\] replaces the scalar gate αi with a channel-wise

decay vector αi ∈(0, 1)dk, allowing each key channel to learn its own retention horizon within the same fixed-size

state. Using the key-first convention of Kimi Linear \[26\] with state Si ∈Rdk×dv, query qi ∈Rdk, key ki ∈Rdk, value

vi ∈Rdv, and write gate βi ∈(0, 1), the two updates read:

 *I −βikik⊤* *i*



=

*S*GDN *i*

 *I −βikik⊤* *i*





diag

=

*S*KDA *i*

*oi* = *S⊤* *iqi.*

## Technical Report

*αi*

*βikiv⊤*

+ *i*

*Si−*1

(1)



*βikiv⊤*

+ *i*

*αi,*1 *αi,dk* *· · ·*

*Si−*1

**Function-preserving conversion.** Because GDN is an exact special case of KDA, we convert Stage 1’s GDN layers

without perturbing learned image representations at step zero. For head h and channel j, we copy all pretrained GDN

parameters—scalar logit ai,h, decay scale Ah, write gate, and q/k/v projections—and add a zero-initialized channel

residual δi,h,j (Wδ in Figure 3) with bias initialized to bGDN : h

![Equation 1](assets/causalvit-a-native-causal-vision-encoder-at-million-token-scale-548181bc/eq-01.png)

init= bGDN init= αGDN =⇒ i,h1.

δi,h,j init= 0, bh,j αi,h h

At initialization, diag(αi,h) = αGDN i,hI, so Equation (1) reproduces GDN identically on any sequence. We preserve

GDN’s original unbounded softplus parameterization rather than adding a new log-decay clamp (numerical handling is

detailed in Section 5.2.2), letting Stage 2 specialize channel retention at constant state size O(dkdv) per head.

### 2.3 Mixture-of-Time Attention (MoTA)

**Causal candidate set and gated joint softmax.** To retain fine local detail beyond KDA’s compressed state, MoTA

extends the cross-source key–value mixing of MoDA \[53\] along time. For a query at spatial position p in frame t, its

candidate set Ct,p combines all patches Pt in the current frame (bidirectional) with the k × k neighborhood Nk(p)

across the preceding min(W, t) frames (strictly causal, excluding out-of-bounds offsets and unavailable history):

min

![Equation 2](assets/causalvit-a-native-causal-vision-encoder-at-million-token-scale-548181bc/eq-02.png)

![Equation 3](assets/causalvit-a-native-causal-vision-encoder-at-million-token-scale-548181bc/eq-03.png)

For query i = (ti, pi) with hidden state hi and candidate j = (tj, pj) ∈Ci, MoTA keeps current-frame logits unmodu-

lated (gi,j = 1) and modulates historical logits via a head-shared, query-conditioned gate indexed by relative lag ti −tj

and offset pj −pi (scaled by ηhist, head dimension dh), then applies a single joint softmax across Ci:

( 1, tj = ti,    1 + ηhist tanh \[Wghi + bg\]ti−tj, pj−pi , tj \< ti,

gi,j =

![Equation 4](assets/causalvit-a-native-causal-vision-encoder-at-million-token-scale-548181bc/eq-04.png)

exp

**Exact dual-branch decomposition.** The joint softmax in Equation (4) decomposes exactly into an intra-frame branch

(Of, ℓf) and a historical branch (Oh, ℓh) merged via their per-query log-sum-exp normalizers:

![Equation 5](assets/causalvit-a-native-causal-vision-encoder-at-million-token-scale-548181bc/eq-05.png)

logaddexp

When history is empty (Oh = 0, ℓh = −∞), MoTA collapses identically to standard intra-frame attention for static

images and the first video frame. Decoupling the two branches also pairs stock FlashAttention \[15\] for the dense current

frame with our halo-shared TileLang \[41\] kernel for sparse history (Section 5.2.1).

**Window budget and constant history memory.** We use W = 8 and k = 3 (3×3), adding at most Wk2= 72 historical

candidates per query; Section 6.4.3 verifies empirically that historical attention concentrates sharply within this window

(see also Appendix A). For T frames with P patches each, one MoTA layer evaluates at most

![Equation 6](assets/causalvit-a-native-causal-vision-encoder-at-million-token-scale-548181bc/eq-06.png)

![Equation 7](assets/causalvit-a-native-causal-vision-encoder-at-million-token-scale-548181bc/eq-07.png)

## Technical Report

At fixed resolution P, compute scales linearly with T and the historical KV cache remains constant at O(WPd) re-

gardless of video length, pairing with KDA to bound total history memory.

### 2.4 Continuous-Time Encoding

Under variable frame rates, discrete frame indices capture order but cannot distinguish rapid motion from long pauses.

CausalViT therefore encodes frame index ft, elapsed seconds τt = ut−u0, and causal sampling interval ∆t = ut−ut−1

(∆0 = 0, where ut is the timestamp) using Fourier and normalized logarithmic features:

![Equation 8](assets/causalvit-a-native-causal-vision-encoder-at-million-token-scale-548181bc/eq-08.png)

timetime

Here Pf, Pτ are logarithmically spaced period sets and each ℓ(·) uses its signal-specific unit s0 and reference scale R. A

learned affine layer projects ϕt to et, which is added to all patch embeddings in frame t before the visual blocks (Figure 3).

Because et depends only on (u0, ut−1, ut), the encoding is strictly causal and handles irregular sampling rates without

modifying model parameters; when timestamps are absent (including static images), the timestamp channels are zeroed

while frame-order features remain active.

## 3 Two-Stage Visual Pretraining

We train CausalViT through a two-stage visual pretraining pipeline (Figure 2). Stage 1 establishes spatial and text-

rich image semantics on 20B image–text pairs using complementary SigLIP and SuperClass supervision (Section 3.1).

Stage 2 then extends it to causal video modeling on 5B image–text and 1M-hour video–text data (captions and QA) via

multimodal language modeling (Section 3.2), yielding a frozen encoder for downstream MLLMs.

### 3.1 Stage 1: Image–Text Semantic Pretraining

**Data curation and native-resolution input.** Stage 1 trains on a Chinese and English image–text mixture combining

web pairs, recaptioned images, and OCR-oriented examples. To control data quality, we score collected pairs with

SigLIP 2 \[40\] and regenerate captions for selected low-scoring images; the retained original and recaptioned pairs form

our **20B** Stage 1 corpus. Following NaViT \[17\], aspect-ratio-preserving inputs are segmented into 14×14 patches with

per-image pixel area bounded to \[3,136, 200,704\] (16–1,024 patches, equivalent to 562–4482), which covers the vast

majority of the pretraining corpus while keeping batch compute balanced.

**Language-model weight initialization.** Rather than training from random weights or introducing a separate masked-

image-modeling pre-stage, we initialize the 24-block visual backbone directly from Qwen3.5-0.8B-LM \[35\], which sig-

nificantly accelerates early visual–semantic convergence compared with random initialization (Section 6.4). Through-

out Stage 1, GDN recurrence and frame attention operate strictly within each image.

**Complementary SigLIP and SuperClass supervision.** Following Seed1.5-VL \[6\], we supervise the globally pooled

visual representation jointly with SigLIP \[51\] and SuperClass \[22\] at equal weights (Limage = LSigLIP + LSuperClass).

SigLIP applies a pairwise sigmoid objective over ℓ2-normalized image and caption embeddings for global cross-modal

alignment, while SuperClass predicts the deduplicated caption vocabulary using smoothed online IDF targets, down-

weighting common words to emphasize discriminative concepts and text-rich details.

**Muon optimization.** We optimize the visual backbone with Muon \[23\] using Moonlight \[31\] update-RMS scaling.

Under identical initialization and a 5 × 10−4peak learning rate, Muon converges markedly faster than AdamW on

zero-shot retrieval (Section 6.4).

**Logit-scale capping.** To stabilize SigLIP representation geometry at scale, we cap the learned logit scale α at 30. This

intermediate operating point avoids the late-stage rise in unmatched-pair similarity observed under a tighter cap of 20

while preserving a wider positive–negative separation margin than a loose cap of 100 (Section 6.4).

**Two-phase training schedule.** Using a global batch size of 32K under the same joint objective, Stage 1 runs in two

consecutive sub-stages: an initial phase over roughly 12B seen image–text pairs at a peak learning rate of 5 × 10−4,

followed by a second phase resuming from that checkpoint over roughly 9B seen pairs at a 1 × 10−4peak learning

## Technical Report

rate (approximately one pass over the 20B corpus). Image retrieval and transfer evaluations appear in Section 6.1, with

design-choice ablations in Section 6.4.

### 3.2 Stage 2: Causal Image–Video Pretraining

**Causal temporal extension.** Stage 2 resumes from Stage 1 and activates the three temporal extensions of Section 2—

function-preserving GDN-to-KDA conversion, MoTA over bounded recent neighborhoods, and continuous-time

encoding—integrating temporal context before the language model. Images and video frames share the same

14 × 14 patch size, with pixel area bounded to \[3,136, 200,704\] (16–1,024 patches) per video frame and up to

\[3,136, 16,056,320\] (16–81,920 patches) for static images.

**Mixed image–video multimodal corpus.** Stage 2 trains on **5 billion images** and **1 million hours of videos**, with both

image and video samples paired with captions or question answering (QA) across general scenes, text-rich imagery,

spatial relations, science and math, and actions and events. Joint image–video training preserves fine spatial and OCR

perception while supervising cross-frame dynamics.

**Multimodal language-modeling supervision.** Stage 2 connects CausalViT (Eθ) via a vision–language projector (Πψ)

to the large-scale LLM (Pϕ). Given image or video X, prompt x, and target text response y = (y1, . . . , yL) (a caption

or QA answer), the objective is:

![Equation 9](assets/causalvit-a-native-causal-vision-encoder-at-million-token-scale-548181bc/eq-09.png)

![Equation 10](assets/causalvit-a-native-causal-vision-encoder-at-million-token-scale-548181bc/eq-10.png)

**Two-phase training schedule.** Under Equation (8), negative log-likelihood is evaluated strictly on target response

tokens (batch balancing and context parallelism appear in Section 5). Stage 2 runs in two phases: an alignment phase

freezing the Stage 1 backbone and the large-scale LLM while training only CausalViT’s new temporal modules (KDA

decay residuals, MoTA historical gates, and continuous-time encoding) with Πψ, followed by a joint phase unfreezing

all modules (Eθ, Πψ, and Pϕ) end-to-end. Afterward, the LLM is detached and CausalViT is exported frozen for

downstream transfer (Figure 2, Section 6.2) and PatchSelector (Section 4).

## 4 PatchSelector and Decoder Adaptation

Although CausalViT encodes long videos with constant history memory, feeding every output visual token into a down-

stream language model remains expensive at long horizons. Moreover, because CausalViT integrates temporal context

inside the encoder, adjacent frames exhibit substantial feature redundancy: at the final checkpoint, 57.6% of spatially

merged tokens match a 3 × 3 neighbor in the preceding frame with cosine similarity above 0.95 (Appendix A). We

therefore introduce **PatchSelector**, a lightweight, query-independent module that selects a budgeted subset of frozen

CausalViT’s spatially merged features prior to the vision–language projector (Figure 4).

Inspired by our companion work Re2Re \[32\], we design PatchSelector to rely solely on visual features—with no question

text, caption, or language-model attention map—so the compressed representation can be cached across follow-up

queries and reused across different downstream language models sharing CausalViT’s feature space. We train it via

caption-likelihood rewards from a frozen language model and pair it with dense-to-sparse on-policy distillation (D2S-

OPD) \[1\] to further adapt downstream decoders to compressed visual inputs (evaluations appear in Section 6.3).

## (a) Query-Independent Sparse Selection (Inference)

Budget *ρ ∈{*10%*,* 25%*,* 40%*}*

## Video frames

**PatchSelector** *θ*sel

*ZF*

## CausalViT

Cues: *zi,* ∆*zi, ri,d*

2*×*2 merged

Chunked Top-*K*

*t*1 *t*2 *t*3

## (b) Selector Learning (GRPO)

**Update** *θ*sel **only**

## Bernoulli sampling

calibrated E\[*r*\]=*ρ*

## PatchSelector

Scores *sρ*(*ZF* )

*{ZMg }G* *g*=1

*L*sel

## Reward & GRPO

## Proj. + LM

Quality *q*(*M*) + budget *Bρ*

Caption *y* NLL *ℓj*(*M*)

vs. full *ZF* / empty ∅

Caption *y* (training only)

## Technical Report

**Visual cues only** *·* **Reusable across queries & LMs**

**Retained** *ZM* **(e.g., 40%)**

*Mρ*

*ZM* **Projector**

## LM

*t*1 *t*2 *t*3

Sequence-ordered gather

## Answer

## (c) Dense-to-Sparse OPD

**Update** *ϕ* **only**

*p*T*,j*

## Teacher LM

**Full** *ZF*

100% tokens

̄*ϕ*, dense input

## Reverse KL

Student rollout ˆ*y\<j*

*D*KL(*p*S*,j∥p*T*,j*)

## Student LM

**Selected** *ZM*

*ρ* tokens

*ϕ*, sparse input

*p*S*,j*

CausalViT, Proj., *L*D2S-OPD

Selector frozen

(a) Frozen CausalViT features ZF are scored purely from visual cues

**Figure 4** **PatchSelector and D2S-OPD overview.**

(zi, ∆zi, ri,d) and compressed by chunked Top-K selection (40% example), then gathered for the projector and LM. (b) Selec-

tor learning samples subsets via calibrated Bernoulli masks evaluated by a frozen projector and LM with caption-likelihood and

budget rewards, updating only θsel via GRPO. (c) D2S-OPD aligns student LM ϕ (ZM) to frozen teacher¯ϕ (ZF ) on shared student

rollouts ˆy\<j via reverse KL.

### 4.1 Query-Independent Scorer and Chunked Selection

**Spatiotemporal cue extraction.** Let ZF = {zi}N i=1denote the complete sequence of spatially merged visual fea-

tures output by CausalViT, where token zi = zt,h,w carries spatiotemporal coordinates (t, h, w). To identify both

semantic salience and frame-to-frame novelty, PatchSelector extracts temporal differences across consecutive frames

(using ∆zi = zi on the first frame) alongside local spatial contrast against each of the eight spatial neighbors nd(i)

(d ∈{1, . . . , 8}) via a shared projection:

![Equation 11](assets/causalvit-a-native-causal-vision-encoder-at-million-token-scale-548181bc/eq-11.png)

GELU

**Multi-budget scoring.** Binary flags bi = (bi,1, . . . , bi,8) mark in-bounds neighbors so boundary tokens retain explicit

validity indicators while invalid relations are zeroed. A shared MLP fuses the token feature, temporal difference, ordered

neighbor relations, and validity flags; three linear heads then produce budget-specific importance scores across target

retention ratios B = {0.10, 0.25, 0.40}:

![Equation 12](assets/causalvit-a-native-causal-vision-encoder-at-million-token-scale-548181bc/eq-12.png)

![Equation 13](assets/causalvit-a-native-causal-vision-encoder-at-million-token-scale-548181bc/eq-13.png)

The budget heads share the lightweight cue extractor while remaining free to learn distinct token rankings for aggressive

versus moderate compression.

**Deterministic chunked Top-**K **inference.** At inference, PatchSelector runs a single scoring pass with no stochastic

sampling or reward evaluation. Given a requested retention ratio ρ, the total token budget is K = max(1, ⌊ρN⌋). We

partition the sequence into consecutive temporal chunks Cc and allocate quotas Kc proportionally to chunk lengths

(distributing integer remainders soP

cKc = K), then apply deterministic Top-Kc selection within each chunk:

X

\[ Mρ=

sρ i,

Mρ arg max c=

M⊆Cc, |M|=Kc

i∈M

X

Mρ c,

(11)

Kc = K.

c

c

## Technical Report

Per-chunk quotas prevent any single dense segment from exhausting the entire video’s budget. The retained original

features ZM ρ and their spatiotemporal coordinates are gathered in sequence order and passed to the vision–language

projector. CausalViT still executes its full causal encoding pass; PatchSelector shortens the visual sequence entering

the downstream language model.

### 4.2 Caption-Likelihood Reward Design

**Visually weighted caption quality.** Following caption-rewarded visual-token selection \[43\], a retained subset should

preserve the visual evidence needed to match full-input caption prediction. Captions serve solely as training supervision

and never enter the selector. Given caption y = (y1, . . . , yL) and prompt x, a frozen projector and language model Pfrozen

evaluate target-token negative log-likelihood ℓj(M) under retained features ZM, full features ZF , and empty input ∅,

defining weighted losseC(M) and normalized quality q(M) ∈\[0, 1\]:

![Equation 14](assets/causalvit-a-native-causal-vision-encoder-at-million-token-scale-548181bc/eq-14.png)

max

![Equation 15](assets/causalvit-a-native-causal-vision-encoder-at-million-token-scale-548181bc/eq-15.png)

0clips to \[0, 1\], and d normalizes degradation against the visual benefit eC(∅) −eC(F) with a positive floor for

Here \[·\]1

stability (q = 1 matches full-input prediction). To focus supervision on visually grounded words rather than generic

syntax, weights wj track the positive loss increase \[ℓk(∅) −ℓk(F)\]+ when visual input is removed, smoothed over a

local caption window Wj with sensitivity exponent γ \> 0:

X

1

uj = |Wj|

¯u = 1 \[ℓk(∅) −ℓk(F)\]+,

k∈Wj

 ay

  uj wmin + max(¯u, ϵ)

wj = stopgrad

L

X

uj,

j=1

L

(13)

!

γwmax

L

X

1

, L

wj = 1.

j=1

wmin

Here \[·\]+ = max(·, 0), bounds satisfy 0 \< wmin ≤1 ≤wmax, and per-caption scale ay \> 0 normalizes clipped

weights to unit mean (defaulting to wj = 1 when visual sensitivity is negligible). Bounding wj preserves full-caption

supervision while curbing outlier tokens; weights are detached and shared across candidate masks of the same caption.

**Quality-gated budget reward.** Because stochastic sampling fluctuates around target ratio ρ, we measure budget agree-

ment Bρ(M) from realized retention r(M) = |M|/N and gate it by caption quality. With unweighted caption loss

C(M) = L−1 PL j=1ℓj(M) and ratio c(M) = C(M)/ max(C(F), ϵ), a smooth Hermite gate g(M) ∈\[0, 1\] couples

quality interval q−\< q+ with tolerance interval c−\< c+, blending low- and high-quality branches (floor κ, threshold

q0, quality weight λq, bonus cap η):

1

 1 −|r(M) −ρ|

Bρ(M) =

C(M)

, c(M) = max(C(F), ϵ),

min(ρ, 1 −ρ)

q(M) −q− 0)2  

H(u) = (\[u\]1 3 −2\[u\]1 , g(M) = H

0

 c+ −c(M) H

 ,

(14)

q+ −q−

c+ −c−

  

Rlow = κ\[q(M)/q0\]1 Rhigh = κ + (1 −κ) λqq(M) + (1 −λq)Bρ(M) 0, ,

 1 (1 −g(M))Rlow + g(M)Rhigh + η\[q∗(M) −1\]1

R(M) = 0.

Requiring both factors in g(M) to be large prevents degenerate masks that score well on a few high-weight words while

degrading overall fluency, and smooth gating avoids discontinuities at the tolerance boundary. Within Rhigh, visual

quality dominates while Bρ penalizes symmetric deviations above and below ρ; the bounded bonus η\[q∗−1\]1 0rewards

subsets that outperform full visual input.

### 4.3 Group-Relative Policy Learning

## Technical Report

**Chunk-calibrated Bernoulli policy.** To explore discrete masks during training, each budget head parameterizes a

stochastic Bernoulli policy. Within temporal chunk c of size Nc, scores sρ iare standardized to ˆsρ i, and a differentiable

bias aρ,c calibrates the mean retention probability to ρ:

![Equation 16](assets/causalvit-a-native-causal-vision-encoder-at-million-token-scale-548181bc/eq-16.png)

Bernoulli

**Group-relative policy updates.** For each video and budget ρ ∈B, we sample a group Gρ of independent candidate

masks, score them with Equation (14), and apply GRPO-style within-group normalization \[36\] using the group reward

mean µρ and standard deviation σρ:

![Equation 17](assets/causalvit-a-native-causal-vision-encoder-at-million-token-scale-548181bc/eq-17.png)

![Equation 18](assets/causalvit-a-native-causal-vision-encoder-at-million-token-scale-548181bc/eq-18.png)

log

sel

![Equation 19](assets/causalvit-a-native-causal-vision-encoder-at-million-token-scale-548181bc/eq-19.png)

stopgradsel

The loss weights all three budgets equally and skips zero-variance groups. Throughout this stage, CausalViT, the

vision–language projector, and the captioning LLM remain completely frozen; gradients propagate solely through mask

probabilities to update the lightweight selector parameters θsel (Figure 4).

### 4.4 Dense-to-Sparse On-Policy Distillation

Because PatchSelector operates purely on CausalViT’s frozen feature space, a trained selector can be reused directly

across downstream language models sharing the same encoder (Section 6.3). However, a downstream language model

trained only on full visual inputs may still exhibit a performance gap when directly fed sparse, compressed token subsets.

We therefore introduce **dense-to-sparse on-policy distillation (D2S-OPD)** \[1\] to adapt the downstream decoder to

compressed inputs while keeping CausalViT, the projector, and PatchSelector fixed.

Teacher P ¯ϕ and student Pϕ are initialized from the same downstream

**Dense-to-sparse reverse-KL objective.** B, the student generates an on-policy rollout

language-model checkpoint. For prompt and budget

ˆy ∼Pϕold(· | x, ZM) conditioned on the selected visual tokens ZM, while the frozen teacher evaluates the iden-

tical generated prefix conditioned on the full visual sequence ZF . Aligning response positions j = 1, . . . , L by token

order despite the differing visual-prefix lengths, we minimize full-vocabulary reverse KL:

![Equation 20](assets/causalvit-a-native-causal-vision-encoder-at-million-token-scale-548181bc/eq-20.png)

![Equation 21](assets/causalvit-a-native-causal-vision-encoder-at-million-token-scale-548181bc/eq-21.png)

D2S-OPDold

Here ϕold denotes the rollout policy and the loss averages over response tokens and then examples. Only the student

language model’s trainable backbone parameters are updated; CausalViT, the projector, PatchSelector, and token em-

bedding/output weights remain frozen. Together, caption-likelihood reward learning determines which contextualized

visual tokens to retain without query dependence, while D2S-OPD aligns downstream decoders to reason accurately

over those retained tokens (Section 6.3).

## 5 Training and Inference Infrastructure

We build on existing attention kernels and parallel algorithms, adapting them to CausalViT’s causal video neighbor-

hoods, unbounded recurrent decay, and mixed KDA–MoTA backbone. This section presents the single-layer scaling

## Technical Report

evidence motivating our recurrent backbone choice alongside the kernel, context-parallelism, and memory optimiza-

tions required across training and inference.

### 5.1 Long-Sequence Latency and Backbone Choice

Figure 5 compares single-layer KDA and DeepSeek Sparse Attention (DSA) \[16\] forwards at the encoder hidden size,

in BF16 with batch size one, over 8K–4M visual tokens before merging or selection. KDA latency grows approximately

linearly; the tested DSA implementation scores each query against all keys before selection. At 4M tokens, latency is

1.67 versus 94.6 s (56.6×), and peak memory including input/output activations is 16.6 versus 76.1 GiB. These results

support the recurrent KDA component of the video backbone \[26\], which retains fixed-size state and linear-scan updates

(Section 2.2); the reported ratio describes the tested KDA and DSA layers.

## (a) Forward latency

## (b) Peak memory

100

KDA

DSA

0.1

0.01

0.001

8K 32K 128K 512K 4M **Sequence length (tokens)**

8K 32K 128K 512K 4M **Sequence length (tokens)**

## (c) Latency ratio

**56.6×**

### 76.1 GiB

28.9×

14.8×

### 16.6 GiB

7.9×

2.5× 1.2×

1.0×

8K 32K 128K 512K 4M **Sequence length (tokens)**

**Figure5 Single-layer KDA vs. DSA scaling (8K–4M tokens, BF16, batch size 1).** (a) Forward latency on a log scale, (b) peak memory

including input and output activations, and (c) DSA-to-KDA latency ratio, reaching 56.6× at 4M tokens.

### 5.2 Kernel Design across Training and Inference

#### 5.2.1 Halo-Shared MoTA Kernels

**Spatial halo reuse.** MoDA \[53\] provides prior work on chunk-aware and group-aware K/V access for depth attention.

We adapt tiled K/V reuse to MoTA’s 3 × 3 spatial neighborhoods across preceding frames. Our TileLang \[41\] kernel

loads one shared 2D halo per query tile and history frame, applies temporal gates and per-query spatial/history masks,

and packs query heads sharing a K/V head along the matrix row dimension. For an interior 4 × 8 query tile, the shared

6 × 10 halo contains 60 unique locations rather than 288 expanded neighborhood entries, reducing these K/V loads by

4.8× (Figure 6). The 60 halo positions are padded to 64 columns; with four query heads per K/V head, the 32 spatial

queries form a 128 × 64 score tile.

**Training with the stock FlashAttention backward.** Current-frame attention uses standard variable-length FlashAtten-

tion \[15\], paired with the historical kernel. The branches return normalized outputs and log-sum-exp values and use the

exact merge in Equation (5). Because the stock backward does not expose an external LSE-gradient input, our backward

bridge passes the merged output O and global LSE ℓto the unmodified current-frame backward, so its reconstructed

probabilities and correction D = ⟨dO, O⟩correspond to the joint candidate set. The history branch receives gradi-

ents for both its output and LSE, jointly computes Q/K/V and temporal-gate gradients, and accumulates shared K/V

gradients in FP32, preserving exact joint normalization without materializing the attention matrix.

**Inference-specific sub-tiling and merging.** Short inference chunks require finer parallelism to occupy the device, while

the absence of backward removes the need to save branch statistics for gradient recomputation. We therefore use a 4×4

query tile sharing a 6 × 6 historical halo, then split it into 2 × 2 sub-tiles that each multiply against a local 4 × 4 halo

slice. This exposes finer parallelism and raises the valid-entry density from 9/64 in the padded training tile to 9/16.

We also seed online softmax with the current-frame LSE: m(0)= ℓf, l(0)= 1, and u(0)= 0. After scanning history,

the running maximum m, denominator l, and history accumulator u yield

![Equation 22](assets/causalvit-a-native-causal-vision-encoder-at-million-token-scale-548181bc/eq-22.png)

⊙σ(gout).

## (a) Shared Spatial Halo

4*.*8*×* **fewer K/V loads**

## One history frame

## Current query tile

3*×*3

per query

4*×*8 = 32 **queries**

6*×*10 = 60 **unique K/V**

Naive 32*×*9 = 288 loads *−→***60 unique halo K/V**

## Technical Report

## (b) Grouped-Query Tiling

**GQA** *G* = 4

## Shared on-chip K/V (SRAM)

## HBM

+4 pad

9*/*64

valid

*×*

*K⊤*: *d×*64

*Q* : 128*×d*

## Valid mask

32 queries *×* 4 heads = 128 rows *·* 60 halo + 4 pad = 64 cols

**(c) Streaming Online Softmax, Exact Merge & Backward** **Exact joint softmax** *·* **Stock FA backward**

## Online Softmax

**Gate & Mask** *· · ·*

*t−*1 *t−*2 *t−W*

FP32 (*m, l, u*)

TileLang BF16

stream update

**Current-Frame FA** *t*

**Current frame**

Stock FlashAttention (dense)

**Saved merged** (*O, ℓ*)

## Unmodified FA Backward

## Backward bridge

no *P* materialized

uses merged (*O, ℓ*) for joint *D*

*Oh, ℓh*

## Exact LSE Merge

*O*

*ℓ*= logaddexp(*ℓf , ℓh*)

*O* = *eℓf −ℓOf* + *eℓh−ℓOh*

*Of , ℓf*

**Saved** (*Oh, ℓh*)

## History Backward (TileLang)

recompute probs *·* FP32 K/V & gate grads

**Figure 6 Halo-shared MoTA training kernel.** (a) Shared 6 × 10 historical halo per 4 × 8 query tile (4.8× fewer K/V loads), (b)

grouped-query matrix tiling (128 × 64) with local valid mask, and (c) online softmax streaming with exact current/history branch

merging; backward recomputes probabilities from saved statistics.

Because current-frame terms stay in the denominator throughout the scan, branch merging and sigmoid gating finish

in one epilogue without intermediate history-output/LSE writes. Asynchronous halo loading overlaps memory access

with matrix products, while the final history step reuses freed buffers to prefetch frame output and gate.

#### 5.2.2 Sequence-Parallel KDA Kernel Adaptations

**Parallelexecution.** For a long visual window with few local attention heads, chunk-serial KDA exposes too few indepen-

dent recurrence chains to occupy the device. We adopt temporal segmentation and affine state composition \[26, 27, 47\]:

segments compute transition summaries in parallel, a prefix pass recovers incoming states, and local recurrences run

concurrently, preserving causality while exposing sequence parallelism.

**Numerical stability.** CausalViT preserves the unbounded softplus decay inherited from GDN (Section 2.2), whose steep

log-decay exponents can overflow standard sub-block formulations. Our implementation applies adaptive midpoint

rescaling on diagonal sub-blocks with an exact pairwise fallback under extreme decay, adjusting the evaluation path

while retaining the exact recurrence. To curb state drift across repeated segment transitions and visual windows, we

retain high-precision transition summaries and apply unbiased rounding during affine composition.

**Operator fusion.** We fuse normalization, gating, and joint triangular inversion, and ingest the preceding depthwise-

convolution output directly in its existing tensor layout, eliminating intermediate transposes and memory round-trips.

Together, these numerical and layout adaptations enable the adopted parallel execution scheme to satisfy CausalViT’s

unbounded decay and state-carrying requirements.

### 5.3 Context Parallelism and Training Execution

## Technical Report

**Frame-intact, chunk-aligned context parallelism.** We build on FLA’s native state-passing context parallelism (CP) for

KDA \[27, 47\]. Our hybrid backbone additionally requires a shared partition that preserves KDA’s contiguous recurrence

while keeping MoTA’s current-frame attention local. We therefore align shard boundaries jointly to complete frames

and KDA chunks: for Ppatch tokens per frame and chunk size Cchunk, the atomic group spans

Cchunk

gcd(Ppatch, Cchunk).

![Equation 23](assets/causalvit-a-native-causal-vision-encoder-at-million-token-scale-548181bc/eq-23.png)

This prevents variable-resolution frame splits from shifting KDA chunk boundaries, keeping CP \> 1 numerically closer

to CP = 1. Under these alignment constraints, a binary-search planner partitions contiguous frame groups to minimize

the maximum token count per rank; the rule applies within each sample, with the final partial group ending at the sample

boundary where the next sample resets the chunk origin. Both layer types run on the same shards with zero cross-layer

redistribution (Figure 7): KDA exchanges compact states and transition matrices via the existing FLA implementation,

while MoTA runs intra-frame FlashAttention locally and uses precomputed P2P routes to exchange only the required

K/V from at most Whist preceding frames, returning boundary gradients along reverse routes.

## (a) ViT-DP Load Balancing

**Full-step input (1 LLM DP replica)**

Order-preserving FLOPs cut

**V3 (Long)**

**I1** **V1** **I2** **V2** **I3** **I4**

Image (I) Video (V) Order I1*. . .* I4 *→*LLM

**Order-preserving** *·* **Analytical FLOPs**

## FLOPs sync

## Balanced ViT-DP instances

**ViT 0** **I1** **V1**

**ViT 1** **I2** **V2**

**V3** *·* **R0**

**I3** **V3** *·* **R1** **V3** *·* **R2** **V3** *·* **R3** **I4**

**ViT 2**

CP = 4

**(b) Context Parallelism over Shared Shards (**3*×* **KDA +** 1*×* **MoTA)** **ViT 2 (CP**=4) *·* **Zero cross-layer re-layout**

*×* **Splits C0** **Aligned cut** **V3***·***R0** **V3***·***R1**

**Frames (32)**

**F0** **F1** **F2** **F3** **F4** **F5** **F6** **F7**

∆*f* = *C*chunk*/* gcd(*P*patch*, C*chunk)

*×*

e.g., *P*patch=32*, C*chunk=64 *⇒*∆*f*=2

**Chunks (64)**

**C0** **C1** **C2** **C3**

**KDA (***×*3**): State All-Gather** **MoTA (***×*1**): Boundary History P2P**

**Shared shards**

## Chunk KDA

**R0**

**V3***·***R0**

**I3**

All *H* heads

## All-Gather

## Chunk KDA

**R1**

**V3***·***R1**

(*S, M*)

All *H* heads

Zero

re-layout

## Chunk KDA

Bwd:

(*dS, dM*)

**R2**

**V3***·***R2**

All *H* heads

## Chunk KDA

**R3**

**V3***·***R3** **I4**

All *H* heads

## Sparse KV

*Y*0

**LSE merge**

## QKV

## Intra-Frame FA

*≤W*hist **K,V**

## Sparse KV

*Y*1

**LSE merge**

## QKV

## Intra-Frame FA

*≤W*hist **K,V**

## Sparse KV

*Y*2

**LSE merge**

## QKV

## Intra-Frame FA

*≤W*hist **K,V**

## Sparse KV

*Y*3

**LSE merge**

## QKV

## Intra-Frame FA

**MoTA P2P (***≤W*hist **K,V):** *O*(*W*hist*P*patch*d*)

**KDA All-Gather** (*S, M*): *O*(*Hdk*(*dv*+*dk*)) **Bwd grads:** (*dS, dM*; *dK, dV* )

**Figure 7 Context parallelism and ViT-DP load balancing for the hybrid backbone.** (a) Order-preserving, analytical-FLOPs bal-

ancing across ViT-DP instances for mixed image–video steps; (b) shared frame-intact, chunk-aligned shards coupling FLA KDA

state-passing CP with MoTA bounded boundary-history P2P exchange.

**Order-preserving ViT-DP load balancing.** For mixed image–video batches, each LLM data-parallel replica pairs with

multiple ViT-DP instances. Visual samples in each step are partitioned into order-preserving contiguous groups bal-

anced by analytical FLOPs, distributing compute across samples while preserving alignment with language-model

inputs. When a long video cannot be balanced at the sample level, CP shards it across ranks within its ViT-DP instance;

each instance runs one vision forward per step and one backward after collecting LLM micro-batch gradients.

**Staged backward and tensor lifetimes.** We complete the projector backward first and release its outputs along with

upstream language-model gradients before launching the vision-backbone backward. Within KDA layers, intermedi-

ates are released immediately after their last use. Together, these lifetime optimizations reduce peak vision-backward

memory by approximately 10 GB at 256K context length.

## 6 Experiments

## Technical Report

We evaluate CausalViT across four axes: image–text retrieval and image understanding from Stage 1 (Section 6.1),

frozen-encoder video understanding from Stage 2 (Section 6.2), visual token selection with PatchSelector and D2S-

OPD adaptation across language decoders (Section 6.3), and ablations covering Stage 1 pretraining choices, causal

versus frame-wise video encoding, and MoTA’s historical window budget (Section 6.4).

### 6.1 Image Retrieval and Understanding

**Zero-shot image–text retrieval.** We evaluate the final Stage 1 CausalViT checkpoint trained on 20B image–text pairs

under the two-phase SigLIP + SuperClass recipe of Section 3.1. Using its pretrained vision and text encoders directly

without downstream tuning, we compare against SigLIP \[51\] and SigLIP 2 \[40\] on Flickr30K \[49\], COCO \[29\] (Karpa-

thy test splits \[24\]), and English/Chinese Crossmodal-3600 (XM3600) \[39\].

**Table 1 Zero-shot image–text retrieval.** Recall@1 (%) for text-to-image (T→I) and image-to-text (I→T) retrieval, with XM3600

averaging English and Chinese results. **Bold** and underlined mark the best and second-best scores per column.

Flickr30K COCO XM3600

Encoder

T→I I→T T→I I→T T→I I→T

SigLIP 83.04 94.30 54.31 72.38 30.74 39.08

SigLIP 2 83.40 94.50 56.19 72.04 54.51 64.33

**CausalViT** **85.74** **95.70** **59.56** **78.04** **68.52** **76.24**

CausalViT leads in both retrieval directions across all three benchmarks (Table 1), surpassing SigLIP 2 by +2.34/+1.20

Recall@1 on Flickr30K, +3.37/+6.00 on COCO, and +14.01/+11.91 on bilingual XM3600.

**Multimodal image understanding.** To evaluate how the same Stage 1 CausalViT checkpoint transfers to downstream

image understanding, we pair each pretrained image encoder—KeyeViT-2.0 \[28\], SigLIP 2 \[40\], MoonViT-V2 \[27\],

and Stage 1 CausalViT—with Qwen3-0.6B \[45\], keeping the visual encoder frozen throughout a two-stage adaptation

on identical image–text data: connector alignment on 0.5B total tokens (training only the projector) followed by mul-

timodal tuning on 2B total tokens (training both the projector and language model). Table 2 reports results across six

benchmarks: OCRBench \[30\], RealWorldQA \[44\], MMStar \[7\], AI2D \[25\], TextVQA \[38\], and SimpleVQA \[13\].

**Table 2 Multimodal image understanding with Qwen3-0.6B.** All vision encoders share identical alignment and instruction-tuning

data. **Bold** and underlined mark the best and second-best scores per column.

Encoder OCRBench RealWorldQA MMStar AI2D TextVQA SimpleVQA Avg.

KeyeViT-2.0 41.10 44.84 36.67 30.93 44.72 22.16 36.74

SigLIP 2 45.70 45.88 33.40 29.34 48.00 23.96 37.71

MoonViT-V2 52.40 48.37 45.70 22.58 40.15 **38.73** **33.13** 38.00 30.44

**CausalViT** **56.80** **50.33** **58.62** **27.10** **43.55**

CausalViT outperforms the strongest baseline by +3.40 points on average (43.55 vs. 40.15) and ranks first on four of six

benchmarks (Table 2). Large margins on TextVQA (+10.62 over SigLIP 2) and OCRBench (+4.40 over MoonViT-V2)

confirm strong text-rich perception, while gains on RealWorldQA and SimpleVQA reflect broad visual understanding.

### 6.2 Video Understanding with Frozen CausalViT

## Technical Report

After Stage 2 pretraining on 5B image–text and 1M-hour video–text data (captions and QA) with the large-scale LLM

(Section 3.2), we detach Stage 2 CausalViT as a standalone encoder and evaluate frozen transfer alongside SigLIP 2 \[40\],

MoonViT-V2 \[27\], and Stage 1 CausalViT. Keeping each encoder frozen, we train a fresh projector and Qwen3.5-

0.8B-LM \[35\] via two-stage adaptation on identical video–image–text data—connector alignment on 1B tokens (pro-

jector only) followed by multimodal tuning on 6B tokens (projector and LM)—then evaluate on Video-MME \[19\],

MMVU \[52\], and LVBench \[42\] with full visual input and non-thinking decoding alongside native Qwen3.5-0.8B.

**Table 3 Frozen-encoder video understanding with Qwen3.5-0.8B-LM.** Evaluated with full visual input and non-thinking decoding;

Mean is the unweighted average across all three benchmarks. Qwen3.5-0.8B (native, own ViT) is the official multimodal checkpoint

evaluated with its built-in vision encoder. **Bold** and underlined mark the best and second-best scores per column.

Configuration Video-MME MMVU LVBench Mean

Qwen3.5-0.8B (native, own ViT) 48.33 38.99 41.11 **36.00**

Language model: Qwen3.5-0.8B-LM (frozen vision encoder)

SigLIP 2 47.33 32.60 36.80 38.91

MoonViT-V2 47.93 32.70 37.96 39.53

CausalViT (Stage 1, framewise) 51.48 34.70 40.93 42.37 35.91

**CausalViT (Stage 2, causal video)** **51.93** **42.67** **43.50**

With the visual encoder completely frozen, Stage 2 CausalViT achieves the highest mean score of **43.50** (Table 3),

improving upon framewise Stage 1 CausalViT by +1.13 points, MoonViT-V2 by +3.97 points, SigLIP 2 by +4.59

points, and the native Qwen3.5-0.8B reference by +2.39 points, with its largest gain on long-horizon LVBench (42.67

vs. 37.96 for MoonViT-V2).

### 6.3 PatchSelector and D2S-OPD

We train PatchSelector once via caption-likelihood group-relative policy learning (Sections 4.2–4.3) with three bud-

get heads ({10%, 25%, 40%}), keeping both Stage 2 CausalViT and the adapted Qwen3.5-0.8B-LM from Section 6.2

frozen. We evaluate it on Qwen3.5-0.8B-LM first, then reuse the same selector on a CausalViT-backed Qwen3.5-4B-LM

checkpoint (before and after D2S-OPD) and directly on the large-scale LLM without further training.

**Multi-budget token selection on Qwen3.5-0.8B-LM.** Using the trained PatchSelector atop the frozen CausalViT +

Qwen3.5-0.8B-LM model, Table 4 compares 10%, 25%, and 40% visual-token retention against full visual input on

Video-MME, MMVU, and LVBench.

**Table 4 PatchSelector token selection with CausalViT + Qwen3.5-0.8B-LM.** Scores are percentages; ∆Mean is the change relative

to 100% visual input (computed before rounding).

Retention Video-MME MMVU LVBench Mean ∆Mean

100% 51.93 35.91 42.67 43.50 —

10% 48.96 35.30 42.09 42.12

25% 50.07 36.00 43.31 43.13

40% 50.14 34.70 42.67 42.50

![Equation 24](assets/causalvit-a-native-causal-vision-encoder-at-million-token-scale-548181bc/eq-24.png)

Retaining 25% of visual tokens achieves a mean score of **43.13** versus **43.50** for full input—a drop of only 0.38 points

while removing 75% of visual tokens (Video-MME drops by 1.86 points while MMVU and LVBench slightly improve).

The 10% and 40% budgets show mean drops of 1.39 and 1.00 points, respectively; because each budget head learns an

independent token ranking, 25% retention offers the strongest operating point on the 0.8B decoder.

**Cross-decoder transfer and D2S-OPD on Qwen3.5-4B-LM.** Next, we pair the same frozen Stage 2 CausalViT encoder

with a larger Qwen3.5-4B-LM multimodal model and reuse the 0.8B-trained PatchSelector directly (Before D2S-OPD).

We then apply D2S-OPD (Section 4.4), updating only the 4B student language model against its frozen full-input teacher

while keeping CausalViT, the projector, and PatchSelector frozen (After D2S-OPD). Table 5 compares both checkpoints

across all retention budgets.

## Technical Report

**Table5 PatchSelector with CausalViT + Qwen3.5-4B-LM before and after D2S-OPD.** Each 100% row evaluates the corresponding

student checkpoint on full visual input, and ∆Mean is measured against that reference (computed before rounding).

Adaptation Retention Video-MME MMVU LVBench Mean ∆Mean

Before D2S-OPD 100% 63.77 55.50 52.80 57.36 —

10% 60.52 51.90 45.10 52.51

25% 63.67 53.00 48.93 55.20

40% 64.22 53.00 48.81 55.34

![Equation 25](assets/causalvit-a-native-causal-vision-encoder-at-million-token-scale-548181bc/eq-25.png)

After D2S-OPD 100% 66.41 54.20 52.94 57.85 —

10% 62.81 50.70 49.97 54.49

25% 64.15 53.90 51.39 56.48

40% 64.67 55.40 52.81 57.63

![Equation 26](assets/causalvit-a-native-causal-vision-encoder-at-million-token-scale-548181bc/eq-26.png)

Without decoder adaptation, directly reusing the 0.8B-trained selector on Qwen3.5-4B-LM leaves a wider gap to full

visual input (55.20 and 55.34 at 25% and 40% vs. 57.36 full, with LVBench dropping by 3.87–3.99 points; Table 5).

D2S-OPD closes this gap markedly across all three budgets: at 40% retention, it lifts the mean score from 55.34 to

**57.63**, within 0.22 points of the adapted student’s full-input reference (57.85) while discarding 60% of visual tokens;

at 25% retention, the gap shrinks from −2.16 to −1.37 points. Moreover, the D2S-OPD-adapted model surpasses the

original unadapted 100% baseline (57.36) at both full input (57.85, +0.49) and 40% retention (**57.63**, +0.27).

**Training-free generalization and prefill speedup on the large-scale LLM.** Finally, we apply the same 0.8B-trained

selector directly to the CausalViT-backed large-scale LLM at 40% token retention, with neither selector retraining nor

decoder adaptation (Table 6).

**Table 6 Training-free PatchSelector generalization to the large-scale LLM at 40% retention.** Accuracies (%) on matched ques-

tions across five video benchmarks; ∆is PS 40% minus Full (computed before rounding).

Video- Video-MME Video-

Input LVBench MMVU Mean MME v2 MMMU

Full 88.44 61.25 77.86 76.00 84.11 77.53

PS 40% 89.11 62.19 76.82 76.90 84.56 77.92

![Equation 27](assets/causalvit-a-native-causal-vision-encoder-at-million-token-scale-548181bc/eq-27.png)

At 40% retention, PatchSelector achieves a mean accuracy of **77.92** versus **77.53** for full visual input (+0.38 points,

improving four of the five benchmarks; Table 6). At the 256K setting, retaining 40% of visual tokens yields a 2.23×

**speedup in language-model prefill**.

### 6.4 Ablations and Analysis

#### 6.4.1 Stage 1 Pretraining Ablations

We ablate the three core Stage 1 training choices introduced in Section 3.1: backbone initialization, optimizer, and

SigLIP logit-scale capping.

**Language-model weight initialization.** We compare random initialization against initializing the 24-block backbone

from Qwen3.5-0.8B-LM \[35\], using identical image–text losses, data, and AdamW \[33\] schedule (peak learning rate 5×

10−4). Figure 8 tracks SigLIP/SuperClass losses and zero-shot retrieval through 6k steps; language-model initialization

lowers early losses and outperforms random initialization across both directions on all three benchmarks (Table 7).

## Technical Report

**Table 7 Initialization ablation at 6k training steps.** Recall@1 (%) for T→I and I→T retrieval.

Flickr30K COCO XM3600

Initialization

T→I I→T T→I I→T T→I I→T

Random initialization 5.00 35.90 1.49 17.42 3.58 21.01

Qwen3.5-0.8B-LM **10.10** **44.60** **4.48** **23.86** **6.80** **34.60**

Qwen3.5 init (Ours) Random init I2T (image-to-text) T2I (text-to-image)

## (a) SigLIP loss

## Training step (thousands)

**(c) Flickr30K**

## (d) COCO

## Training step (thousands)

## Training step (thousands)

## (b) SuperClass loss

## Training step (thousands)

**(e) XM3600**

## Training step (thousands)

**Figure 8 Stage 1 initialization ablation through 6k steps.** (a–b) Logged and EMA SigLIP and SuperClass training losses; (c–e)

zero-shot I2T (solid circles) and T2I (dashed triangles) Recall@1 on Flickr30K, COCO, and XM3600.

**Optimizer comparison (Muon vs. AdamW).** Under identical Qwen3.5-0.8B-LM initialization and a 5 × 10−4peak

learning rate, we compare AdamW \[33\] against Muon \[23\] with Moonlight \[31\] update-RMS scaling. Across 15k

training steps, Muon accelerates convergence sharply (Figure 9) and surpasses AdamW in both directions on every

benchmark at 15k steps, including +22.14 T→I Recall@1 on Flickr30K and +14.95 on XM3600 (Table 8).

Muon (Ours) AdamW I2T (image-to-text) T2I (text-to-image)

**(a) Flickr30K**

## (b) COCO

## Training step (thousands)

## Training step (thousands)

**(c) XM3600**

## Training step (thousands)

**Figure 9 Optimizer comparison on zero-shot retrieval through 15k steps.** Muon with Moonlight scaling consistently outperforms

AdamW across I2T (solid circles) and T2I (dashed triangles) on Flickr30K, COCO, and XM3600.

## Technical Report

**Table 8 Optimizer comparison at 15k training steps.** Metrics follow Table 7 (T→I and I→T Recall@1, %).

Flickr30K COCO XM3600

Optimizer

T→I I→T T→I I→T T→I I→T

AdamW 28.72 75.80 13.97 45.92 24.66 54.67

**Muon** **50.86** **84.80** **26.10** **55.52** **39.61** **62.56**

**Logit-scale cap and representation geometry.** To analyze how bounding the SigLIP scale α shapes embedding geom-

etry, we compare caps of 20, 30, and 100 over steps 0.4k–14k by tracking mean matched-pair cosine µ+, unmatched-pair

cosine µ−, and separation gap ∆pair over B \> 1 normalized image–text embeddings:

![Equation 28](assets/causalvit-a-native-causal-vision-encoder-at-million-token-scale-548181bc/eq-28.png)

## v

Cap 30 (Ours) Cap 20 Cap 100

## (a) Positive-pair cosine

## (b) Negative-pair cosine

0.00

0.8

-0.05

0.6

-0.10

-0.15

0.4

-0.20

0.2

-0.25

## Training step (thousands)

## Training step (thousands)

## v

∆pair = µ+ −µ−.

## (c) Positive–negative gap

0.8

0.6

0.4

## Training step (thousands)

**Figure 10 Embedding geometry under three SigLIP logit-scale caps.** Left to right: mean positive-pair cosine µ+, mean negative-

pair cosine µ−, and separation gap ∆pair over steps 0.4k–14k (pale raw logs, solid EMA).

Under cap 20, positive-pair cosine remains high, yet negative-pair cosine climbs back up in the second half of training,

signaling weaker separation of unmatched pairs (Figure 10). Under cap 100, positive-pair alignment degrades steadily

and the positive–negative gap shrinks. Cap 30 provides a balanced operating point—maintaining lower unmatched-

pair similarity than cap 20 while preserving a substantially wider gap than cap 100—balancing the observed geometric

trends rather than maximizing a single cosine statistic.

#### 6.4.2 Causal Video vs. Frame-wise Encoding

To isolate the net effect of cross-frame visual modeling in Stage 2, we initialize two visual encoders from the same Stage 1

CausalViT checkpoint and train both jointly with the same large-scale LLM under the same image–video multimodal

LM objective: a frame-wise baseline that processes every frame independently, and our causal video encoder with KDA,

MoTA, and continuous-time encoding enabled. Table 9 compares both checkpoints across three video benchmarks—

Video-MME \[19\], Video-MMMU \[21\], and LVBench \[42\]—and three image benchmarks—OCRBench \[30\], Math-

Vista \[34\], and MMMU \[50\].

## Technical Report

**Table 9 Controlled ablation: causal video vs. independent-frame encoding.** Both encoders initialize from the same Stage 1 check-

point and train jointly with the same large-scale LLM under the same multimodal LM objective. Scores are percentages; Avg.

denotes the unweighted mean within each modality group, and ∆is causal minus frame-wise in percentage points (computed before

rounding).

Video Image

Encoder

Video- Video- MathVista MMMU LVBench Avg. OCRBench Avg. MME MMMU (mini) (dev–val)

Frame-wise 45.78 43.33 25.31 38.14 58.70 59.60 58.29 58.86

Causal video 45.28 44.89 27.57 58.84 59.32 60.67 **39.25** **59.61**

![Equation 29](assets/causalvit-a-native-causal-vision-encoder-at-million-token-scale-548181bc/eq-29.png)

Causal video encoding raises the three-benchmark video average by +1.11 points (39.25 vs. 38.14)—led by Video-

MMMU (+1.56) and LVBench (+2.26)—while slightly improving the three-benchmark image average by +0.75 points

(59.61 vs. 58.86, including +2.38 on MMMU), with Video-MME, OCRBench, and MathVista staying within 0.50

points (Table 9). These results confirm that cross-frame modeling strengthens video reasoning without degrading static

image perception (feature-level sensitivity diagnostics appear in Appendix A).

#### 6.4.3 MoTA Window Analysis

To ground MoTA’s W = 8 and 3 × 3 design (Section 2.3), we train two diagnostic CausalViT encoders under the

Stage 2 multimodal LM objective probing spatial extent and history depth separately: one with 8 historical frames and

a 7 × 7 neighborhood, and one with 32 historical frames and a 3 × 3 neighborhood. Figure 11 summarizes attention

distributions across all six MoTA layers (encoder layers 4, 8, 12, 16, 20, and 24) and their pre-normalization aggregate.

MoTA Layer 1

MoTA Layer 4

MoTA Layer 2

MoTA Layer 5

## (a) Spatial attention distribution

**Uniform: 2.04%**

3

## Spatial ring radius

## (c) Temporal attention distribution

## Look-back distance (frames)

MoTA Layer 3

MoTA Layer 6

Aggregated

## (b) Cumulative spatial coverage

**32.1%**

All historical attention

Above-uniform component

1×1 3×3 5×5 7×7 **Spatial neighborhood**

## (d) Cumulative temporal attention

**36.9%**

**12.0%**

## Look-back distance (frames)

**Figure 11 MoTA historical window analysis.** (a,b) Spatial attention density per ring and cumulative coverage (positive excess above

the 1/49 uniform baseline normalized separately); (c,d) attention share by look-back distance and cumulative share over 32 historical

frames (shading marks the most recent 8 frames). Spatial panels normalize within history; temporal panels by all attention.

## Technical Report

**Spatial neighborhood extent.** Historical attention peaks sharply at the spatially aligned offset and decays rapidly with

ring radius (Figure 11(a,b)). A 3 × 3 neighborhood spans only 18.4% of a 7 × 7 window yet captures 32.1% of its

historical attention; moreover, when subtracting the uniform reference (1/49) per offset and weighting positive excess

by ring size, essentially all above-uniform concentration lies inside the 3 × 3 neighborhood.

**Temporal history depth.** Historical attention likewise concentrates on recent frames (Figure 11(c,d)). In the 32-frame

model, the most recent 8 frames receive 12.0% of total attention out of 36.9% allocated to the entire historical branch—

carrying 32.5% of historical attention with 25% of temporal positions. Fixing a 3×3 neighborhood and setting W = 8

instead of W = 32 cuts the per-query historical candidate cap from 288 to 72 (4× smaller cache and compute), focusing

MoTA on recent fine details while KDA’s recurrent state carries longer-range context. Feature-level sensitivity under

six inference-time interventions and final-checkpoint SSV2 attention measurements are detailed in Appendix A.

## 7 Conclusion

We have presented **CausalViT**, a native causal vision encoder that scales to millions of visual tokens under bounded his-

tory memory while preserving fine-grained spatial semantics. By pairing intra-frame bidirectional interaction with strict

cross-frame causality in a 3:1 hybrid backbone—combining Kimi Delta Attention (KDA) for fixed-size recurrent state

propagation, Mixture-of-Time Attention (MoTA) for direct access to bounded recent neighborhoods, and continuous-

time encoding for variable-rate streams—CausalViT resolves the long-standing trade-off between frame-wise isolation

and quadratic spatiotemporal attention. With halo-shared TileLang kernels, sequence-parallel KDA, and frame-intact

context parallelism, the encoder sustains linear throughput and constant history memory over long horizons.

Through two-stage visual pretraining—first on 20B image–text pairs, then on 5B image–text and 1M-hour video–text

data (captions and QA)—CausalViT establishes strong spatial and text-rich semantics while transferring effectively as a

standalone frozen encoder across downstream MLLMs, outperforming mainstream vision encoders on image retrieval,

image understanding, and long-video benchmarks. Building on CausalViT’s temporally contextualized features, our

query-independent **PatchSelector** and **dense-to-sparse on-policy distillation (D2S-OPD)** substantially reduce the vi-

sual sequence entering downstream language decoders while preserving accuracy: removing 75% of visual tokens on

Qwen3.5-0.8B-LM incurs only a 0.38-point mean drop, removing 60% on D2S-OPD-adapted Qwen3.5-4B-LM stays

within 0.22 points of its full-input reference, and training-free transfer at 40% retention to the large-scale LLM preserves

full accuracy while delivering a 2.23× language-model prefill speedup at 256K context.

Overall, these results validate a clean division of labor across the visual–language pipeline: **CausalViT** models temporal

dynamics natively inside the vision encoder with constant history memory, while **PatchSelector** filters its contextual-

ized output so that only informative visual tokens enter the language model. Together, they provide a practical foundation

for hour-long video understanding, live video streams, and multi-turn multimodal agents.

## Contributors (Alphabetical order)

## Core Contributors

Muxi Diao, Lele Yang

## Project Leaders

Jiankang Chen, Bin Wen

## Contributors

Jiapeng Chen, Xiaohui Chen, Yulong Chen, Yuzhe Chen, Anran Ding, Haonan Fan, Yiyang Fan, Hongyi Fu,

Xujie Han, Yufei Han, Wentao Hong, Kaiyu Jiang, Shixin Jiang, Bingyi Li, Chunyang Li, Xiaowei Li, Yingxin Li,

Zihan Lin, Changyi Liu, Mingqiao Liu, Xikai Liu, Xinwei Long, Yancheng Long, Zeyi Lu, Na Nie, Yijie Nie,

Rui Peng, Qile Su, Jianxiong Wang, Xu Wang, Yunkun Wang, Zeyu Wang, Qingliu Wu, Yu Xia, Hanwei Xiao,

Haoyang Xu, Wenbin Xu, Zhonghao Yan, Haoyu Zhang, Luoyuan Zhang, Qi Zhang, Tianke Zhang, Xuanyu Zheng,

Lingzhi Zhou

## Project Sponsors

Tingting Gao, Chengru Song

## References

## Technical Report

\[1\] R. Agarwal et al. On-Policy Distillation of Language Models: Learning from Self-Generated Mistakes. In *ICLR*, 2024.

\[2\] A. Arnab et al. ViViT: A Video Vision Transformer. In *ICCV*, 2021.

\[3\] S. Bai et al. Qwen2.5-VL Technical Report. arXiv:2502.13923, 2025.

\[4\] G. Bertasius, H. Wang, and L. Torresani. Is Space-Time Attention All You Need for Video Understanding? In *ICML*, 2021.

\[5\] D. Bolya et al. Perception Encoder: The Best Visual Embeddings Are Not at the Output of the Network. In *NeurIPS*, 2025.

\[6\] ByteDance Seed. Seed1.5-VL Technical Report. arXiv:2505.07062, 2025.

\[7\] L. Chen et al. Are We on the Right Way for Evaluating Large Vision-Language Models? In *NeurIPS*, 2024.

\[8\] J. Chen et al. VideoLLM-online: Online Video Large Language Model for Streaming Video. In *CVPR*, 2024.

\[9\] L. Chen et al. An Image is Worth 1/2 Tokens After Layer 2: Plug-and-Play Inference Acceleration for Large Vision-Language Models. In *ECCV*, 2024.

\[10\] J. Chen et al. LiveCC: Learning Video LLM with Streaming Speech Transcription at Scale. In *CVPR*, 2025.

\[11\] Y. Chen et al. LongVILA: Scaling Long-Context Visual Language Models for Long Videos. In *ICLR*, 2025.

\[12\] Y. Chen et al. VibePrevisBench: Evaluating Agentic Coding for 4D Scene Generation in Blender. arXiv:2611.15789, 2026.

\[13\] X. Cheng et al. SimpleVQA: Multimodal Factuality Evaluation for Multimodal Large Language Models. In *ICCV*, 2025.

\[14\] G. Comanici et al. Gemini 2.5: Pushing the Frontier with Advanced Reasoning, Multimodality, Long Context, and Next Generation Agentic Capabilities. arXiv:2507.06261, 2025.

\[15\] T. Dao et al. FlashAttention: Fast and Memory-Efficient Exact Attention with IO-Awareness. arXiv:2205.14135, 2022.

\[16\] DeepSeek-AI. DeepSeek-V3.2: Pushing the Frontier of Open Large Language Models. arXiv:2512.02556, 2025.

\[17\] M. Dehghani et al. Patch n’ Pack: NaViT, a Vision Transformer for any Aspect Ratio and Resolution. In *NeurIPS*, 2023.

\[18\] M. Diao et al. VibeVideoBench: Evaluating Multimodal Agents on Code-Driven Video Generation. arXiv:2610.35864, 2026.

\[19\] C. Fu et al. Video-MME: The First-Ever Comprehensive Evaluation Benchmark of Multi-modal LLMs in Video Analysis. In *CVPR*, 2025.

\[20\] R. Goyal et al. The Something Something Video Database for Learning and Evaluating Visual Common Sense. In *ICCV*, 2017.

\[21\] K. Hu et al. Video-MMMU: Evaluating Knowledge Acquisition from Multi-Discipline Professional Videos. arXiv:2501.13826,

2025.

\[22\] Z. Huang, Q. Ye, B. Kang, J. Feng, and H. Fan. Classification Done Right for Vision-Language Pre-Training. In *NeurIPS*, 2024.

\[23\] K. Jordan et al. Muon: An Optimizer for Hidden Layers in Neural Networks. Author’s technical article, 2024.

\[24\] A. Karpathy and L. Fei-Fei. Deep Visual-Semantic Alignments for Generating Image Descriptions. In *CVPR*, 2015.

\[25\] A. Kembhavi et al. A Diagram Is Worth A Dozen Images. In *ECCV*, 2016.

\[26\] Kimi Team. Kimi Linear: An Expressive, Efficient Attention Architecture. arXiv:2510.26692, 2025.

\[27\] Kimi Team. Kimi K3: Open Frontier Intelligence. arXiv:2607.24653, 2026.

\[28\] Kwai Keye Team. Kwai Keye-VL-2.0 Technical Report. arXiv:2606.10651, 2026.

\[29\] T.-Y. Lin et al. Microsoft COCO: Common Objects in Context. In *ECCV*, 2014.

\[30\] Y. Liu et al. OCRBench: On the Hidden Mystery of OCR in Large Multimodal Models. *Science China Information Sciences*, 2024.

\[31\] J. Liu et al. Muon is Scalable for LLM Training. arXiv:2502.16982, 2025.

\[32\] X. Long et al. Reconstruct to Retain: Reinforced Visual Token Compression via Semantics-Preserving Rewards. arXiv:2612.03818, 2026.

\[33\] I. Loshchilov and F. Hutter. Decoupled Weight Decay Regularization. In *ICLR*, 2019.

## Technical Report

\[34\] P. Lu et al. MathVista: Evaluating Mathematical Reasoning of Foundation Models in Visual Contexts. In *ICLR*, 2024.

\[35\] Qwen Team. Qwen3.5: Towards Native Multimodal Agents. Official model release, 2026. Qwen3.5-0.8B model card.

\[36\] Z. Shao et al. DeepSeekMath: Pushing the Limits of Mathematical Reasoning in Open Language Models. arXiv:2402.03300, 2024.

\[37\] Y. Shu et al. Video-XL: Extra-Long Vision Language Model for Hour-Scale Video Understanding. In *CVPR*, 2025.

\[38\] A. Singh et al. Towards VQA Models That Can Read. In *CVPR*, 2019.

\[39\] A. V. Thapliyal, J. Pont-Tuset, X. Chen, and R. Soricut. Crossmodal-3600: A Massively Multilingual Multimodal Evaluation Dataset. In *EMNLP*, 2022.

\[40\] M. Tschannen et al. SigLIP 2: Multilingual Vision-Language Encoders with Improved Semantic Understanding, Localization, and Dense Features. arXiv:2502.14786, 2025.

\[41\] L. Wang et al. TileLang: A Composable Tiled Programming Model for AI Systems. arXiv:2504.17577, 2025.

\[42\] W. Wang et al. LVBench: An Extreme Long Video Understanding Benchmark. In *ICCV*, 2025.

\[43\] S. Wang, Y. Hua, Z. Tao, H. Cao, and L. Xu. Dynamic Token Compression for Efficient Video Understanding through Reinforcement Learning. arXiv:2603.26365, 2026.

\[44\] xAI. RealWorldQA. Official dataset release, 2024.

\[45\] A. Yang et al. Qwen3 Technical Report. arXiv:2505.09388, 2025.

\[46\] S. Yang, J. Kautz, and A. Hatamizadeh. Gated Delta Networks: Improving Mamba2 with Delta Rule. In *ICLR*, 2025.

\[47\] S. Yang and Y. Zhang. FLA: A Triton-Based Library for Hardware-Efficient Implementations of Linear Attention Mechanism. Software, 2024.

\[48\] S. Yang et al. VisionZip: Longer is Better but Not Necessary in Vision Language Models. In *CVPR*, 2025.

\[49\] P. Young, A. Lai, M. Hodosh, and J. Hockenmaier. From Image Descriptions to Visual Denotations: New Similarity Metrics for Semantic Inference over Event Descriptions. *TACL*, 2014.

\[50\] X. Yue et al. MMMU: A Massive Multi-discipline Multimodal Understanding and Reasoning Benchmark for Expert AGI. In *CVPR*, 2024.

\[51\] X. Zhai, B. Mustafa, A. Kolesnikov, and L. Beyer. Sigmoid Loss for Language Image Pre-Training. In *ICCV*, 2023.

\[52\] Y. Zhao et al. MMVU: Measuring Expert-Level Multi-Discipline Video Understanding. In *CVPR*, 2025.

\[53\] L. Zhu et al. Mixture-of-Depths Attention. arXiv:2603.15619, 2026.

## Appendix

## A Temporal Feature Diagnostics

## Technical Report

We analyze the final Stage 2 checkpoint on a fixed diagnostic set of 64 SSV2 \[20\] videos.

**A.1** **Feature Repetition and Temporal Dependence**

**Cross-frame repetition.** For each spatially merged token, we find the most similar feature in the corresponding 3 × 3

neighborhood of the preceding frame. Let bzt,p denote a unit-normalized feature and N3(p) the valid neighborhood.

The best-match similarity rt,p and the within-video fraction Rτ above threshold τ are

![Equation 30](assets/causalvit-a-native-causal-vision-encoder-at-million-token-scale-548181bc/eq-30.png)

max

(S1)

Here, Ωcontains valid positions after the first frame. On average, 57.6% of positions have a local match with co-

sine similarity above 0.95. As a complementary control, we sample four relative target-frame positions and a 4 × 4

spatial grid, comparing each probe with the corresponding position in its preceding frame and in every other video,

without searching for a maximum. Adjacent-frame similarity exceeds this cross-video control by 0.200, supporting the

observation of repeated features across neighboring frames.

**History and time dependence.** We keep the last frame unchanged and apply the six inference-time interventions

in Table S1. For its spatially merged features Zt and their intervened values Z(u) , we measure relative change as t

Du = ∥Z(u) −Zt∥F /∥Zt∥F . KDA state resets retain the convolution branch, and removing MoTA history leaves KDA t

recurrence active. Changes to historical context or time information alter the target-frame representation, indicating de-

pendence on cross-frame information and temporal relationships. These measurements characterize feature sensitivity

rather than downstream performance gains.

**Table S1 Feature changes under inference-time interventions.** Mean relative L2 changes Du and 95% confidence intervals across

64 SSV2 diagnostic videos.

Intervention Mean Du 95% CI

Remove MoTA history 0.669 \[0.623, 0.713\]

Reset KDA state each frame 0.786 \[0.746, 0.831\]

Remove time encoding 0.852 \[0.813, 0.899\]

Shuffle historical frames 0.602 \[0.552, 0.651\]

Time spacing ×0.5 0.662 \[0.617, 0.710\]

Time spacing ×2 0.683 \[0.639, 0.729\]

**A.2** **MoTA Attention Patterns**

At the final checkpoint, MoTA attends to both the current frame and historical context, allocating 22.8% of its attention

to history on SSV2 (Figure S1). Within history, attention favors recent frames and spatially aligned positions, consistent

with MoTA’s design for aggregating local cross-frame information.

## MoTA attention structure

Key patches

![Equation 31](assets/causalvit-a-native-causal-vision-encoder-at-million-token-scale-548181bc/eq-31.png)

![Equation 32](assets/causalvit-a-native-causal-vision-encoder-at-million-token-scale-548181bc/eq-32.png)

![Equation 33](assets/causalvit-a-native-causal-vision-encoder-at-million-token-scale-548181bc/eq-33.png)

Future frames

masked

![Equation 34](assets/causalvit-a-native-causal-vision-encoder-at-million-token-scale-548181bc/eq-34.png)

![Equation 35](assets/causalvit-a-native-causal-vision-encoder-at-million-token-scale-548181bc/eq-35.png)

![Equation 36](assets/causalvit-a-native-causal-vision-encoder-at-million-token-scale-548181bc/eq-36.png)

![Equation 37](assets/causalvit-a-native-causal-vision-encoder-at-million-token-scale-548181bc/eq-37.png)

![Equation 38](assets/causalvit-a-native-causal-vision-encoder-at-million-token-scale-548181bc/eq-38.png)

## Technical Report

## Two sources, one softmax

## Current frame

Global attention

within the frame

**77.2%**

of all attention

**Previous 8 frames**

Local 3 × 3

neighborhoods

**22.8%**

of all attention

![Equation 39](assets/causalvit-a-native-causal-vision-encoder-at-million-token-scale-548181bc/eq-39.png)

![Equation 40](assets/causalvit-a-native-causal-vision-encoder-at-million-token-scale-548181bc/eq-40.png)

Measured mean attention (%)

**77.2**

2.8 1.6 2.0 1.8 2.4 2.5 3.8 5.7

Aligned position: 31.2%

Gate g

## Joint softmax

Full current frame + local history

**Figure S1 MoTA connectivity and measured attention allocation.** The schematic matrix uses 7×7 patch grids: green blocks denote

within-frame global attention, orange blocks denote historical 3 × 3 neighborhoods, dark orange highlights spatial alignment, and

future frames are masked. Insets show the two candidate sets, historical gating, and joint softmax. Percentages are final-checkpoint

means over 31 SSV2 videos with complete eight-frame histories, averaging layers within each video and videos equally. Current

and historical frames receive 77.2% and 22.8% of total attention; the bottom row reports shares by frame distance, and the aligned-

position value (31.2%) is candidate-corrected spatial preference within history (values independently rounded).
