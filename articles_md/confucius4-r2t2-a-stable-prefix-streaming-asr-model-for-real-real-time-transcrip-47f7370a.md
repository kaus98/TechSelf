---
title: "Confucius4-R2T2: A Stable-Prefix Streaming ASR Model for Real Real-Time Transcription"
source: "Hugging Face Daily & Monthly Papers"
source_id: "huggingface-papers"
category: "paper"
url: "https://arxiv.org/pdf/2611.06043"
author: ""
published: "2026"
fetched_at: "2026-12-17T10:36:13+00:00"
tags: []
---

# Confucius4-R2T2: A Stable-Prefix Streaming ASR Model for Real Real-Time Transcription

_Original: https://arxiv.org/pdf/2611.06043_

**Daniel Huang***†***, Qi He***†***, Shaoxiong Duan***‡***, Yingjie Li***†***, Qiao Cheng***†***, Yitao Duan***†*

## Abstract

Streaming speech recognition is increasingly consumed by machines, such as translators and voice agents, that act on each token as it appears. A token that is later revised costs wasted work or a wrong action. In this work, we present Confucius4-R2T2 (short for Real Real-Time Transcription), a stable-prefix streaming ASR model that never modifies its earlier R2T2 is oboutput while maintaining high accuracy and low latency. tained by post-training Qwen3-ASR-1.7B on 1,500 hours of Chinese and English audio while freezing its pre-trained audio encoder and projector. The adaptation is based on the concept of *Longest Stable Preﬁx* (LSP), a new notion that we introduce in this work. We prove that LSP is monotone under the prefix order, consistent with the full-audio output, and maximal among labels that equal a whole earlier output. Learning from LSP labels converts a full-context model into a stable-prefix streaming one *without* any architectural change. Extensive evaluations show that R2T2 brings streaming recognition close to the base model’s full-context quality while delivering stable text with low emission lag. Its gains extend beyond the post-training languages, demonstrating a practical path from fullcontext ASR to stable streaming. We open-source the model weights and code at `https://huggingface.co/netease-youdao/Confucius4-R2T2` and `https://github.com/netease-youdao/Confucius4-R2T2`.

## 1 Introduction

Streaming automatic speech recognition (ASR) must produce useful transcriptions while audio is still arriving. The rapid advance of large language models (LLMs) with strong reasoning and tool-use capabilities increases the demand for partial transcripts to be consumed immediately by something else: a live caption on a screen, a downstream machine translation system, or a voice AI agent that must decide when to respond and which tool to call. In all of these settings, an emitted token is an *action*, in the sense that downstream components start working on it. A well-documented failure mode is that tokens emitted early are later revised as more audio arrives, a phenomenon variously called *ﬂicker* \[Shangguan et al., 2020\], *revision* \[Niehues et al., 2018\], or *hypothesis instability* \[Bruguier et al., 2023\]. When the recognizer revises a token, the consumer must discard or redo the work built on it, and a human reader sees the text change. A revision is therefore not a cosmetic defect. It is wasted computation and, in an agent, a possibly wrong side effect. This irreversibility is why *output stability*, meaning that earlier output is never modified by later output, matters as much as accuracy and latency.

Stability has been recognized as a practical concern for some time, and prior work addresses it from different perspectives and under different terms. Some methods rely on inferencetime commitment rules. Liu et al. \[2020\] introduce *local agreement*, which commits only

*†*NetEase Youdao, Beijing, China. Corresponding author: huangd@rd.netease.com. *‡*UC San Diego. s4duan@ucsd.edu.

the longest common prefix of two consecutive partial hypotheses. Polák et al. \[2022\] extend this to the beam level, call the committed output a *stable preﬁx*, and compare several Arivazhagan et al. \[2020\] propose *target-* commitment strategies (Hold-*n*, LA-*n*, SP-*n*). *suﬃx deletion* (mask-*k*), which discards the last *k* tokens of each partial hypothesis. A complementary line trains for stability indirectly. *Preﬁx training* \[Niehues et al., 2016, 2018\] exposes the model to randomly truncated training pairs, and self-training \[Sen et al., 2023\] further improves the flicker–latency trade-off. Both lower the revision rate, but neither guarantees that earlier tokens are never revised. In simultaneous machine translation, Hoang et al. \[2026\] train on stable-prefix targets and obtain stability by construction through prefix decoding.

In this work, we present Confucius4-R2T2, a streaming ASR model that treats output stability as a first-class requirement. Before proceeding, we state precisely what we require of such a model, because the word “stable” has been used for different objects such as a statistic of a system’s output over time \[McGraw and Gruenstein, 2012\], an inference-time commit rule applied to an unchanged model \[Liu et al., 2020\], or a training target \[Hoang et al., 2026\]. **Deﬁnition 1** (Stable-prefix streaming ASR model). *Let x≤t be the audio received up to* *time t. A streaming ASR model M is a recognizer together with its decoding strategy. Let* *yt* = *M*(*x≤t*) *be its released text at time t. M is a* stable-prefix *streaming ASR model if,* *for every audio signal x and all t ≤t′, yt ⪯yt′, where ⪯denotes the preﬁx order.*

We highlight two key properties. First, it is purely *behavioral*. It constrains only the ordering of outputs, not mechanisms such as causal encoders or chunked attention, nor training recipes. Such mechanisms are neither sufficient (a causal encoder can feed a decoder that still revises) nor necessary (a bidirectional encoder behind a non-retracting commit rule is stable). Second, stability is *orthogonal* to accuracy and latency. A system that emits nothing until the end of the utterance is stable but slow, and one that emits a fixed token sequence is stable but inaccurate. Accuracy and latency already have well-calibrated metrics, so we treat stability as a *constraint* to be satisfied while optimizing them. These considerations motivate our definition of the longest stable prefix in Section 4.3, leading to some subtle but important differences from related concepts, and enabling an effective non-streaming-to-streaming adaptation method.

Confucius4-R2T2, short for Real Real-Time Transcription, is a stable-prefix streaming ASR model built by post-training Qwen3-ASR-1.7B on 1*,*500 hours of additional Chinese and English audio. It retains the pre-trained audio encoder and its bidirectional processing within the available audio window, so the encoder is neither causalized nor masked. Confucius4- R2T2 supports configurable chunk sizes from 80 ms to 2 s. Our main contributions are as follows:

1. We introduce a new concept of Longest Stable Prefix (LSP) and prove a number of its properties. We show that our definition provides the label that can be extracted from a non-stable model to train a stable one. We prove that our label is monotone under the prefix order, consistent with the full-audio output, and maximal among labels that equal a whole earlier output. 2. We present LSP learning, a two-stage training recipe that converts a full-context model into a stable-prefix streaming model with LSP labels, without causalizing the encoder or using attention masks. 3. We open-source Confucius4-R2T2 and conduct extensive evaluations on a range of benchmarks. Our experiments show that Confucius4-R2T2 achieves state-of-the-art performance in terms of recognition accuracy (approaching full-context recognizers) and latency, even compared against proprietary models, while maintaining a stableprefix guarantee.

## 2 Related Work

Streaming ASR trades offaccuracy, emission latency, and output stability. We organize prior work by which of these it controls. Stability, meaning that emitted text is never revised, is

a property of the whole model, including its decoding and commit rule, not of the encoder alone.

**Architectures.** Streaming architectures bound the acoustic context seen by the encoder, through monotonic attention \[Chiu and Raffel, 2018\], or through chunked, cascaded, or dual-mode models that serve both streaming and full-context operation \[Yu et al., 2021, Zhang et al., 2021, Wu et al., 2021, Narayanan et al., 2021\]. Released systems include the streaming Zipformer transducer X-ASR \[Guo, 2026\] and the cache-aware FastConformer– RNNT model Nemotron 3.5 \[NVIDIA, 2026\]. Pre-trained full-context models have also been converted for streaming, by adding a CTC branch with streaming attention masks \[Zhou et al., 2025\] or by causalizing the encoder \[Krichli et al., 2026\]. These designs decide how context is processed. They do not by themselves guarantee that emitted text is final.

**Output stability.** Work on stability falls into three groups. *Measurement:* McGraw and Gruenstein \[2012\] call a prefix stable if all later incremental results share it, and estimate, per word, the probability of this event so that a client can display the longest prefix above a threshold; Shangguan et al. \[2020\] analyze instability of partial hypotheses. *Inference-time* *repair:* reranking favors consistency with earlier output \[Bruguier et al., 2023\], while Local Agreement and hold-*n* commit a common prefix of successive hypotheses or withhold their last *n* tokens \[Liu et al., 2020\]. The same idea is used with frozen Whisper models \[Macháček et al., 2023, Wang et al., 2024\], and the Qwen3-ASR-1.7B configuration in our comparisons re-decodes accumulated audio and revises an unconfirmed suffix \[Shi et al., 2026\]. These are per-step rules. Paired with a buffer that never retracts, they yield non-retracting output, but the underlying recognizer keeps revising and agreement is not learned. *Training:* in simultaneous translation, Hoang et al. \[2026\] train on targets anchored to the translation of the complete source, keeping the committed length nondecreasing, and obtain flicker-free output by decoding with the committed prefix forced. Our target follows the same finalanchored principle.4It differs in crediting a raw output only when the whole output is a prefix of the full-audio output, and it is used in speech recognition.

**Emission timing in speech language models.** Speech ReaLLM defers generation with a BLANK token and alignment-based training \[Seide et al., 2024\], SpeechLLM-XL uses chunk-aligned targets from CTC alignment \[Jia et al., 2025\], and Voxtral Realtime learns delayed emission from timestamp-based targets with non-emitting padding \[Mistral AI, 2026b\]. Other work learns segmentation policies or derives read/write decisions at inference from output confidence \[Wan et al., 2026, Guo et al., 2025\]. These methods time emission against the acoustics. We instead time it against what the full-context model will output.

## 3 Preliminaries

### 3.1 Notation

Let *x* = (*x*1*, . . . , xT* ) be an utterance of *T* audio frames of *δ* = 80 ms, and *x≤t* its first *t* frames. The recognizer *M* maps any audio prefix to a token sequence. Write

̄*y* = *M*(*x*)*,* (1) *yt* = *M*(*x≤t*)*,* *nt* = *|yt|,* (2)

lcp(*yt,*  ̄*y*) *,* *ℓt* = (3)

where lcp(*·*) denotes the longest common prefix shared by all input sequences and  ̄*y* is the *full-context output*, not a human reference: it is what the same model produces when it sees the whole utterance (so *yT* =  ̄*y*). We write *u ⪯v* if *u* is a prefix of *v*. In streaming operation the model is queried every ∆, a chunk length that is a multiple of *δ*. At each query the encoder is applied to the audio received so far, so the representations of *x≤t* may differ from those of the first *t* frames of the full utterance.

### 3.2 Goals

Besides the stable-prefix property (Definition 1), we aim for:

- **High accuracy:** WER comparable to full-context ASR models of similar size.

- **Low latency:** below 500 ms at the smallest chunk sizes.

- **Conﬁgurability:** the chunk length ∆is configurable to prioritize either quality or speed, without retraining.

- **Uniﬁed dual-mode model:** the same model runs in streaming and full-context modes, and recovers most of the full-context quality in the latter.

### 3.3 Challenges

The key issue in streamizing a model is *context bounding*: how much context is appropriate (sufficient but not excessive) to decode the right content? This needs a target for what the model should emit at time *t*, and a practical way to label that target at scale.

**Targets.** A forced aligner such as Qwen3-ForcedAligner \[Shi et al., 2026\] gives word timestamps, which could serve as context boundaries. However, a token’s own acoustic features are often insufficient to determine it, and later audio disambiguates; requiring emission at the timestamp would force the model to guess.

**Residual interference.** More context is not always better. Revision of earlier words as audio arrives is a known effect \[McGraw and Gruenstein, 2012, Shangguan et al., 2020\]. In our setting, when we feed audio progressively to a full-context model, the number of correct tokens does not grow monotonically, because the newly appended tail disturbs earlier tokens, a phenomenon we call *residual interference*. A streaming model must be trained to be resilient against such interference.

Prior work bounds context by construction, through chunk-wise incremental decoding \[Shi et al., 2026\] or limited look-ahead \[Wang et al., 2020, Moritz et al., 2020\], rather than learning when the available context suffices.

## 4 Approach

### 4.1 Design Considerations

Accuracy and latency conflict, and the stable-prefix property is trivial to obtain if either is ignored. The open problem is stability *together with* full-context accuracy and low latency.

We therefore adapt a full-context model with a *frozen encoder*: no causalization or attention masks. A pre-trained model brings strong representations, data efficiency and a withinmodel reference for measuring streaming loss \[Kumar et al., 2025\]. Its main liability is the train–test mismatch: the encoder was trained on complete utterances, so its representations of truncated audio differ from those of the full utterance. XLSR-Transducer \[Kumar et al., 2025\], Two-Pass Whisper \[Zhou et al., 2025\] and Chunked AED \[Zeineldeen et al., 2024\] address the mismatch by training the encoder with chunking or masking. Since our encoder is frozen, we address it in the decoder, through longest-stable-prefix learning: the decoder learns to emit Wait when the audio received so far does not determine the next token. The mismatch is thus handled by deciding when to commit, not by changing the representations.

Freezing the encoder keeps the bidirectional representations that give the pre-trained model its accuracy, and leaves full-context decoding to depend only on the decoder. Causalization is costly: Krichli et al. \[2026\] report that causalizing Whisper’s encoder by LoRA fine-tuning is worse than leaving it intact at chunk sizes above roughly 300 ms. A primary motivation for causal encoders is computational efficiency, since a bidirectional encoder must be re-run on the growing audio at each query. We show that this cost can be reduced with inference optimizations such as cache reuse and Wait-terminated decoding (Section 7).

The Wait token separates the timing decision (when to emit) from the content decision (what to emit) in the supervision, rather than building timing into the encoder. DSM

and F-DSM \[Takagi et al., 2026\] also separate the two decisions in LLM-based streaming ASR. Unlike F-DSM’s factorized head, our Wait is a token in the same vocabulary as the text tokens without any architectural change. This remains a *recognition* task, and streaming behavior emerges when the model learns to emit the right content against residual interference, making near-lossless streaming conversion a natural consequence of the design rather than an empirical coincidence.

### 4.2 Architecture

R2T2 is post-trained from Qwen3-ASR-1.7B, which consists of the Qwen3-1.7B LM, a projector, and an AuT encoder with 300M parameters and a hidden size of 1,024. AuT is an attention-encoder-decoder (AED) based ASR model that downsamples Fbank features by a factor of eight, yielding a 12.5 Hz token rate. It also uses a dynamic flash attention window size ranging from 1 s to 8 s, which we utilize to implement encoder caching (Section 7). Other than that, there is no architectural change. In particular, no additional layers or heads are added.

### 4.3 Longest Stable Prefix Learning

We address the challenges mentioned in Section 3.3 with Longest Stable Prefix (LSP) learning. The term was first introduced by McGraw and Gruenstein \[2012\] to describe an ideal path that an incremental speech recognizer’s results could follow. Another related but different object was introduced for training in simultaneous translation by Hoang et al. \[2026\]. In this section, we first present our definition and highlight their differences and the consequences. We give the topic a detailed and rigorous treatment in Appendix A.

**Deﬁnition 2** (Model-admissible final-anchored prefix). *The* longest stable prefix *at time t* *is Lt* = LSP(*M, x, t*) =  ̄*y*1*..mt, where*

*j≤tnj ·* 1\[ *yj ⪯* ̄*y* \] *,* *mt* = max (4)

*and mt* = 0 *(so Lt* = *∅) if no output so far is a preﬁx of*  ̄*y.*

We call a label *model-admissible* at *t* if it *equals* an output the model produced from audio available at *t*, that is, *yj* for some *j ≤t*; a truncation of one output, or a string assembled from several, is not model-admissible. In words, *Lt* is the longest earlier output that is *entirely* a prefix of  ̄*y*. It is therefore model-admissible, it never shrinks, and *LT* =  ̄*y*.

**Comparison.** None of the three definitions says anything about accuracy, since  ̄*y* is itself a model output. They differ along two axes (Table 1): what the prefix is anchored to, and whether the label is model-admissible.

The two anchors are close but different. Because *yT* = *M*(*x*) =  ̄*y*, the full-context output *is* the last output of the run, so the all-future criterion also requires agreement with  ̄*y*; no definition is  ̄*y*-blind. What the all-future criterion adds is agreement with every *intermediate* output, and that is what can shorten it: a prefix shared by *yt* and *yT* may be broken by some *yt′* with *t \< t′\< T* and restored later. The other two test the endpoint only.

**Example 1** (Appendix A, Example 3). *Let*  ̄*y* =*“a b c d e” and let the run produce y*1 =*“a* *b c x”, y*2 =*“a b”, y*3 =*“a b c d e”. At t* = 2 *the all-future label and ours are both “a b”;* *the ﬁnal-anchored label is “a b c”, through the agreeing head of y*1*, whose tail diverges. No* *output of the run equals “a b c”. At t* = 3 *all three name the whole utterance.*

**Example 2** (The all-future label (Definition 3) is the strictest mid-run). *Let*  ̄*y* =*“a b d”* *and let the run produce yt* =*“a b”, yt*+1 =*“a c”, yt*+2 =*“a b d”. At t the all-future label is* *“a”, since its second token does not survive yt*+1*, while ours and the ﬁnal-anchored label are* *“a b”.*

The final-anchored label contains the other two and is therefore the longest of the three, but it is not model-admissible: Example 1 separates it from ours, Example 2 separates the all-future label from both, and all three coincide once the raw outputs already form an append-only chain (Propositions 1–4).

![Table 1](assets/confucius4-r2t2-a-stable-prefix-streaming-asr-model-for-real-real-time-transcrip-47f7370a/table-01.png)

*Table 1: Three hindsight prefix definitions, with *ℓj* = *|*lcp(*yj,*  ̄*y*)*|*. All-future is due to McGraw and Gruenstein \[2012\], final-anchored to Hoang et al. \[2026\]. The third column is model admissibility in the strict sense; under the weak reading (prefix of an earlier output), all three would qualify and the column would not discriminate.*

**As a learning target.** The final-anchored label is a partial-credit maximum, so it can name a string no output equals: the agreeing head of an output whose tail the model itself revised. Supervising on it credits a state in which the model had not settled, and the amount credited is decided by comparing every past output with the complete  ̄*y*, hence by audio that has not arrived. Ours credits an output only if all of it agrees with  ̄*y*; the label is then always an output the model actually produced (Proposition 7) and is the longest such prefix of  ̄*y* (Theorem 1). The all-future label is a truncation of *yt* and, as Example 2 shows, can be shortened by an intermediate output that departs and returns; in general it equals no earlier output.

The price is conservativeness. One diverging token zeroes the credit for that step, so our label is never longer than the final-anchored one and biases the model toward later emission. We accept this to keep admissibility, and measure its effect in Section 5.1.

## 5 Training Data Construction

The training data for streamization comprise approximately 1*,*500 hours of proprietary Chinese and English audio. ASR models can hallucinate on non-speech audio, degrade under noise and reverberation, or translate instead of transcribing when language cues conflict. Therefore we augment training examples to target these failure modes. Noise augmentation includes pure-noise replacement and mixed-noise injection, with additive-noise signal-to-noise ratios (SNRs) sampled from 10–35 dB. We also apply reverberation using real or simulated room impulse responses. Additionally, we flip the language tag for a subset of Chinese and English samples while keeping the transcription target unchanged.

### 5.1 Streamability: Selecting the Right LSP Supervision

LSP is model-specific and its quality is actually measurable. Indeed, to select a good teacher or backbone model, it is necessary to quantify the model’s potential for streamization. For this purpose we introduce the notion of *streamability*. The length *lx,t* = *|*LSP(*M, x, t*)*|* reflects the number of tokens *M* produces when seeing *x≤t* that are in agreement with the output when it sees the full input sequence. From a streaming perspective, greater *l* means shorter latency. If we marginalize over data, we can have for any time *t*

1 *l*(*M, t*) = *|N*(*t*)*|*

X

*|*LSP(*M, x, t*)*|* (5)

where *N*(*t*) = *{x* : *|x| ≥t}* is the set of data samples whose lengths are at least *t*, so it is meaningful to count their LSPs.

We can plot the curve of *l*(*M, t*) against *t*. The two variables can also be normalized to make the patterns more prominent: each data point (*t, lx,t*) is transformed into (*τx,t,* ̄*lx,t*) where *τx,t* = *t/|x|*, and  ̄*lx,t* = *|*LSP(*M, x, t*)*|/|M*(*x*)*|* with *M*(*x*) being the full-utterance transcript. (*τx,t,* ̄*lx,t*) is then aggregated across *x*:

1 ̄*l*(*M, τ*) = *|N*(0)*|*

X

̄*lx,t*=*τ|x|* (6)

We can also further aggregate across time and obtain *s*(*M*) = AUC (area under the curve), which we define as *M*’s *streamability*. It is a single measurement for a model’s responsiveness when fed with an incremental audio sequence. We use it to evaluate both a base model’s streamization potential and a teacher model’s annotation quality.

Figure 1 shows both the unnormalized (Equation 5, left) and normalized (Equation 6, right) streamability plots for a number of models on 1,860 English utterances from the selected Buckeye Speech Corpus \[Pitt et al., 2007\] subset, which contains manually verified wordlevel timestamps providing a timing reference. For each model and utterance, we construct LSP targets from cumulative audio prefixes at 80 ms intervals.

*Figure 1: Streamability plots on 1,860 Buckeye utterances. The curves compare Qwen3-ASR- 1.7B, Qwen3-ASR-0.6B, Whisper large-v2, and WhisperRT, with manually timestamped ground truth as a timing reference. Left: unnormalized (Equation 5). Right: normalized (Equation 6). Insets report AUC over the displayed domains.*

Qwen3-ASR-1.7B achieves the highest normalized streamability of 0.493, indicating the greatest potential for streaming adaptation among the evaluated models. WhisperRT, which is a streaming variant of Whisper large-v2 constructed by fine-tuning its encoder with a causal attention mask and adapting the encoder-decoder alignment, performs the worst among the models. Interestingly, its streamability is worse than its full-context base model’s (red line). This is caused by the instability of its output, resulting in much shorter LSPs.

Several curves exceed the timestamp-based reference (black line) during the final part of normalized time. This indicates greater relative progress toward their respective final transcripts. Because the model and ground-truth transcripts can differ in content and length, this observation alone does not establish that corresponding words were correctly predicted before their acoustic ends. Such an interpretation would require an additional word-aligned analysis.

We find in practice that *s*(*M*) is a good indicator of a full-context model’s responsiveness. We use it to assess the model’s potential for streamization. However, whether it can serve as a solid gauge for general streamization (e.g., simultaneous translation) remains open. In addition, R2T2 uses a self-distillation approach, avoiding cross-model teacher–student distribution mismatch. Whether a stronger teacher model could produce more capable streaming models is also open. We believe both issues are interesting directions for future exploration.

### 5.2 LSP Annotation

Given a model *M*, the audio sequence *x* = (*x*1*, . . . , xT* ) is fed into *M* progressively frame-by-frame at an interval *δ* = 80 ms to produce LSP(*M, x, t*). During the same process, we also record the intervals where the model’s output agrees with its LSP. These are the “stable” regions of the model. We merge consecutive stable regions into intervals and label them by their starting and ending timestamps *Ii* = \[*si, ei*\]. Each interval is a maximal run of consecutive audio-prefix endpoints at which the teacher hypothesis equals the LSP and that

prefix remains unchanged. The start *si* is the first endpoint in the run, and the end *ei* is the last; an uncertain continuation or a change of prefix ends the run. We store each interval with its corresponding stable prefix.

Outside the stable intervals, the model’s outputs are unstable. Therefore, the model should learn when to defer uncertain continuations with a special Wait token.

During training, we cut each sample at a random position *t* and discard the subsequence *x\>t*, simulating the situation where the model sees only *x≤t*. The corresponding label is

( LSP(*M, x, t*)*,* *∃i* : *si ≤t ≤ei,*

*y∗* *t*=

(7) LSP(*M, x, t*) *⊕*Wait*,* otherwise*.*

Figure 2 illustrates the construction: blue marks agreement with a stable prefix, and orange

![Figure 2](assets/confucius4-r2t2-a-stable-prefix-streaming-asr-model-for-real-real-time-transcrip-47f7370a/figure-01.png)

*Figure 2: **Stable-preﬁx interval extraction.** A teacher ASR model decodes progressively longer audio prefixes every 80 ms. Each row shows the complete recognition hypothesis. Blue indicates predictions matching the stable reference prefix, whereas orange indicates uncertain continuations requiring waiting. Intervals *Ii* = \[*si, ei*\] describe the persistence of each stable prefix. Checkpoints with unstable continuations fall outside these intervals.*

The extracted stable-prefix intervals and waiting annotations provide temporal supervision for streaming commitment. Cuts within stable intervals supervise the stable transcription, while cuts in the gaps add an explicit waiting signal. Only the prefix content is inherited from the preceding annotation endpoint; the waiting decision uses *t* directly. Before the first endpoint, the target consists only of Wait. At *t* = *T*, we use the complete reference transcription, preserving the original offline recognition objective.

This formulation jointly supervises lexical recognition and emission timing. By separating stable content from uncertain continuations, the model learns to preserve previously recognized text while deferring predictions that require additional acoustic context, supporting the output monotonicity constraint.

## 6 Training

Confucius4-R2T2 is trained in two stages: supervised fine-tuning (SFT) and reinforcement learning (RL). SFT familiarizes the model with LSP output and the Wait token and improves its resilience to residual tail interference common in streaming but not experienced during its pre-training. RL further enforces the model’s ability to trade offquality and speed

while suppressing undesired behaviors such as unsupported continuations, repetitions, language inconsistency, and hallucinated speech on no-speech inputs. The audio encoder and projector are frozen during both stages. This preserves the pre-trained acoustic representations and their projection into the language decoder’s input space. Freezing these components also reduces the number of trainable parameters and avoids storing their gradients and optimizer states.

### 6.1 Supervised Fine-Tuning

SFT uses a cross-entropy loss to adapt the model to LSP targets and the Wait action. Training runs for one epoch using fused AdamW, an initial learning rate of 10*−*5, 2% warmup followed by linear decay, and an effective global batch size of 64. During SFT, only the language-decoder parameters are tuned. This focuses adaptation on the LSP response format and emission timing in the decoder.

**Acoustic Context and Preﬁx Sampling.** The encoder attention window is also sampled between 1 and 8 seconds to train commitment behavior under varying amounts of acoustic context, while preserving bidirectional attention within each window.

Each example uses the complete utterance and its full transcription with probability 10%; otherwise, we sample a prefix cut (90%). Conditional on choosing a prefix cut, the supervision timestamp is sampled within an LSP stable interval with probability 50% and in a gap between these intervals otherwise. Cuts may fall between annotation endpoints. The recognizer receives audio from the start of the utterance to the sampled timestamp. Complete-utterance examples supervise offline recognition; interval cuts supervise stableprefix transcription, and gap cuts additionally supervise waiting through Equation 7.

### 6.2 Reinforcement Learning

Starting from the SFT model, we apply Group Relative Policy Optimization (GRPO) \[Shao et al., 2024\] to refine recognition quality and waiting behavior. For each prompt, the model samples multiple streaming trajectories and uses their relative rewards to guide policy optimization. Rollouts span one, two, or four streaming turns, allowing continuations to be assessed as additional audio arrives.

**Reward Design.** To refine the model’s recognition accuracy and emission behavior, we employ a multi-dimensional reward function during GRPO training. Character Error Rate (CER) provides the primary recognition signal, while complementary rewards penalize redundant predictions, repetitions, language inconsistencies, and premature continuation at uncertain acoustic boundaries.

The reward consists of eight components, summarized in Table 7. The Tail and Cut Marker components are designed to discourage unsupported continuation and supervise the placement of the Wait token. The remaining components score recognition fidelity and penalize selected hallucination patterns. Component-specific effects require controlled ablations.

For a generated response *yt* and its supervision target *y∗* *t*, the raw reward combines the individual components using predefined weights, with special-case rules for empty, exactmatch, and other degenerate predictions. The final reward is obtained through a smooth nonlinear transformation:

*R*(*yt, y∗* *t*) = tanh(3*R*raw(*yt, y∗* *t*)) *,* (8)

where *R*raw denotes the weighted reward after applying the special-case rules.

Details for both stages are provided in Appendix B.

## 7 Streaming Inference

The encoder produces one audio token every *δ* = 80 ms but the model is configurable to decode at a coarse granularity, i.e., performing chunk-wise decoding with chunk size ∆= *kδ* to trade quality for speed. At the ∆= 160 ms chunk used in our main results, R2T2 performs 6.25 updates per second for each stream. A less-than-1 RTF (Real Time Factor) requires that every update finishes before the next chunk arrives. This section describes how we keep the cost of an update low enough to meet that assumption.

For models whose decoder input places audio before the transcript, repeated-prefix decoding reprocesses accumulated audio and text, as in Qwen3-ASR-1.7B streaming \[Shi et al., 2026\]. In the 2 s, *U* = 5 reference in Table 3, each update re-encodes all audio received so far and pre-fills the decoder with the audio representations and the previous transcript, excluding its last five tokens, which are regenerated. The first two chunks are decoded without a transcript prefix, and no cache is retained across updates \[Qwen Team, 2026\].

To reduce cost without modifying the model or the output monotonicity constraint, we introduce four techniques: cache reuse (Section 7.1), Wait-terminated decoding (Section 7.2), bounded context (Section 7.3), and pre-fill verification of the revisable suffix (Section 7.4). Through LSP training (Section 6), the model emits only the stable prefix supported by the received audio and defers the uncertain tail with Wait. Its output therefore never needs to be rolled back, and an update that predicts Wait ends right after the pre-fill. Recomputation of old audio is removed by caching, which the 8-s attention windows of the Qwen3-ASR-1.7B encoder make possible, and the context is bounded so that the cost per update does not grow over long streams. None of these optimizations changes the trained model.

At inference, a provisional-token budget *U* can be used to delay the commitment of a suffix of predicted text so that subsequent updates can reconsider it. This withholding principle is related to the hold-*n* policy of Liu et al. \[2020\]. For *U \>* 0, the decoder may use the provisional suffix, but only released text enters the committed history.

Table 2 compares the resulting work per update with that of Qwen3-ASR-1.7B and of a causal interleaved design \[Seide et al., 2024\], which we include as a theoretical reference and did not implement. In that design, the encoder is fully causal, and the decoder input alternates between audio chunks and the text committed after each of them. Since no earlier state ever changes, each update processes only the new chunk. We did not adopt this design for two reasons. First, it requires training a causal encoder and retraining the decoder on interleaved sequences, whereas R2T2 keeps the pre-trained Qwen3-ASR-1.7B encoder frozen. Second, it cannot revise its output, because generated text is never re-read under later audio; this rules out the quality-priority mode (*U* = 1). The price of keeping the Qwen3-ASR-1.7B architecture is that R2T2 re-encodes the active window and re-pre-fills the retained text at every update. Both are bounded, and the pre-fill processes them in

![Table 2](assets/confucius4-r2t2-a-stable-prefix-streaming-asr-model-for-real-real-time-transcrip-47f7370a/table-02.png)

*Table 2: Work per update for three streaming designs. All audio grows with the stream at 12.5 positions per second, the active window holds at most 8 s (100 positions), and text is the retained transcript, which is bounded only in R2T2 (Section 7.3). New is the number of newly generated tokens, which is zero when R2T2 predicts Wait. Revisable gives the trailing tokens that the next update may change: Qwen3-ASR-1.7B regenerates them, whereas R2T2 verifies them in the pre-fill. Trained lists the components trained on top of Qwen3-ASR-1.7B. For R2T2, only the language decoder is trained; the audio encoder and projector remain frozen.*†*Qwen3-ASR-1.7B Streaming.*‡*Causal interleaved (theoretical; not implemented).*

![Figure 3](assets/confucius4-r2t2-a-stable-prefix-streaming-asr-model-for-real-real-time-transcrip-47f7370a/figure-02.png)

*Figure 3: Decoder input at update *k* with *W* = 1 retained window. The encoder outputs and KV cache of completed windows are reused, whereas the active window, the prompt tail, and all retained text are pre-filled again at every update because new audio precedes the text.*

### 7.1 Cache Reuse

Figure 3 shows the decoder input at update *k*: the prompt head, the encoder outputs of the retained audio, the prompt tail, the committed transcript *ck−*1, and, if *U \>* 0, the revisable suffix *rk−*1 of at most *U* tokens.

**Encoder-Side Caching.** The Qwen3-ASR-1.7B encoder attends within non-overlapping windows, whose size we fix to 8 s at inference. Once a window is complete, its outputs no longer depend on later audio and can be cached. Only the active window is re-encoded at each update; it grows from 2 to 100 positions over its 50 updates.

**Decoder-Side Caching.** The prompt head and the completed windows form a prefix of the decoder input that is identical across updates, so their KV cache is reused. Everything after this prefix is pre-filled again at each update: the active window, the prompt tail, and the retained text. This includes the committed text: its tokens are fixed, but the audio preceding it has changed, and so have its KV entries.

Wait**-Terminated Decoding** **7.2**

The prediction at the last pre-fill position is the first action of each update. If it is Wait, the update ends without any serial decoding step; otherwise, the model decodes greedily until it predicts Wait or EOS. The number of serial steps therefore follows the amount of newly generated text, and updates that fall in silence or where the continuation is not yet stable cost a single pre-fill. Qwen3-ASR-1.7B, in contrast, regenerates five tokens at every update whether or not new speech has arrived, which at 160 ms amounts to 31.25 serial steps per second.

### 7.3 Bounded Context

Caching removes completed audio from the recomputation but not from the context: the cached windows and the re-pre-filled transcript still grow with the stream. We therefore retain only the *W* most recent completed windows in addition to the active one, and evict each older window together with the text committed before that window ends. Because text is always committed after the audio it transcribes, eviction never removes the transcript of retained audio, which would otherwise be transcribed a second time. The context is thus limited to 8(*W*+1) s of audio and its transcript. We use *W* = 1, in line with prior findings that LLM-based streaming ASR needs only limited left context \[Jia et al., 2025\]. Since eviction changes the left context of the retained window, its KV cache is rebuilt once per eviction, i.e., once every 8 s.

### 7.4 Pre-fill Verification

With *U \>* 0, the last *U* generated tokens remain revisable. Instead of regenerating them as Qwen3-ASR-1.7B does, we verify them in the pre-fill. Since the previous suffix *rk−*1 is

part of the decoder input, the pre-fill already yields the model’s greedy prediction at each of its positions under the new audio. We keep the longest prefix of *rk−*1 that agrees with these predictions, truncate the KV cache at the first disagreement, take the replacement token from the pre-fill logits, and resume decoding. This is the verification step of speculative decoding \[Leviathan et al., 2023, Chen et al., 2023\], with the previous suffix as the draft. Under greedy decoding, it produces the same output as regeneration up to numerical precision, and a suffix that is still correct costs no decoding step. Qwen3-ASR-causal \[Fuxa, 2026\] applies a similar check to the whole hypothesis; we restrict it to the *U*-token suffix so that committed text is never revised. The accuracy and latency effects of *U* are analyzed in the next section.

## 8 Evaluations

### 8.1 Experimental Setup

We evaluate R2T2 on English and Chinese benchmarks and assess transfer to ten additional languages; dataset and baseline details are provided in Appendix C.1. The main comparison evaluates R2T2 with 160 ms chunks under different provisional-token budgets *U*. Committed text remains unchanged under the policy in Section 7.2. The chunk-size sweep in Figure 6 uses the same R2T2 checkpoint and the same English and Chinese cohorts. All R2T2 streaming evaluations use *W* = 1, retaining one completed audio window in addition to the active window (Section 7.3). We group configurations by their output policy: stable-prefix models preserve released text, whereas non-stable prefix models expose revisable hypotheses. In the 2 s Qwen3-ASR-1.7B reference in Table 3, all five rollback tokens (*U* = 5) remain visible and can be revised as more audio arrives. Figures 5 and 6 also include a base run at 2 s with *U* = 5 that withholds the provisional suffix and returns only committed text, like R2T2.

**Recognition Accuracy.** We report English WER and Chinese CER after standard text normalization. Macro averages give equal weight to each dataset; the total macro average combines error percentages across all 13 main test sets, rather than pooling word and character edit counts.

**Streaming Latency.** For R2T2, we score normalized committed updates; the final streaming transcript may differ from a full-context decode. Only identical units (English words or Chinese characters) matched by Levenshtein alignment contribute to retrospective emission lag, so it should be interpreted alongside WER/CER. For each pair, the lag is the audio time when its output prefix first becomes permanently stable minus its Qwen force-aligned reference end time (Figure 4). We exclude utterances with high recognition error from lag

![Figure 4](assets/confucius4-r2t2-a-stable-prefix-streaming-asr-model-for-real-real-time-transcrip-47f7370a/figure-03.png)

*Figure 4: Retrospective lag from Qwen-aligned reference word ends (circles) to the end times when the corresponding transcript prefixes become permanently stable (squares).*

The lag is measured on the audio timeline and excludes execution, queueing, transport, and rendering. It characterizes transcript responsiveness when inference keeps pace with incoming audio, a condition not verified by runtime measurements here. For APIs, we

estimate each update’s audio time from the amount of audio supplied; these estimates are approximate because server-side buffering is undisclosed.

### 8.2 Recognition Quality and Model Comparison

Table 3 reports the main recognition comparison, lists chunk sizes, and marks revisable intermediate hypotheses with an asterisk (\*). Both R2T2 columns use 160 ms chunks: *U* = 1 prioritizes recognition quality, whereas *U* = 0 prioritizes lower emission latency. The base model’s full-context decode, obtained by decoding the complete utterance, provides an offline WER/CER reference. The 2 s, *U* = 5 base configuration provides a strong accuracy reference, but with higher emission lag (Figure 5).

![Table 3](assets/confucius4-r2t2-a-stable-prefix-streaming-asr-model-for-real-real-time-transcrip-47f7370a/table-03.png)

*Table 3: English WER and Chinese CER (%). Base denotes Qwen3-ASR-1.7B; Offline uses full-context decoding. The total macro average combines English and Chinese error rates with equal weight for each of the datasets. Within each row, bold marks the lowest error; underlining marks the lowest error within each open-source or proprietary group. Base Offline and Base 2 s (*U* = 5) are reference-only and excluded from both highlighting comparisons. \* denotes revisable partial hypotheses; N/A denotes unavailable results.*

**Adaptation and Recognition Quality.** The matched comparison in Table 3 shows that R2T2 develops strong recognition with small audio chunks. At 160 ms and *U* = 1, it improves on the base model on every listed English and Chinese test set, reducing the total macro recognition error by nearly three quarters. For unadapted Qwen3-ASR-1.7B at 160 ms, initial *U* = 0 runs showed severe hallucination and unreliable termination, preventing usable recognition-error evaluation. The main table therefore reports only *U* = 1 for this baseline at 160 ms. R2T2 also operates with *U* = 0 at this chunk duration. These findings suggest that R2T2 has learned to transcribe partial audio and wait for additional context when needed, consistent with the LSP supervision described in Section 5.2.

R2T2’s streaming recognition closes most of the gap to the base model’s full-context performance, leaving a modest difference of about 0.6 percentage points. Some gap is expected, as resolving certain ambiguities requires future context unavailable when streaming output is committed. On VoxPopuli, it even outperforms the full-context reference. R2T2 therefore delivers accurate recognition from small audio chunks with stable-prefix output: once text is committed, it remains unchanged. Figure 5 further relates this recognition quality to low emission lag.

**Overall Comparison and Practical Applicability.** Among the configurations ranked in Table 3, R2T2 with *U* = 1 has the lowest total average error of 5.76, surpassing even all three evaluated proprietary APIs. It also leads the eligible open-source configurations on all test sets at the evaluated 160 ms settings. These rankings exclude the full-context and 2 s

*Figure 5: English WER, Chinese CER, and retrospective emission lag for the main streaming configurations and the two 2 s, *U* = 5 base variants with different output policies. Within each dataset, Average is the mean lag; First and Last average the lags of the first and last matched units.*

base references. R2T2’s overall lead is reinforced by its streaming responsiveness: it achieves lower mean emission lag than all three proprietary APIs in both languages, alongside lower English macro error (Figure 5). The Chinese accuracy advantage of Commercial A and Commercial B is accompanied by later transcript stabilization, highlighting the importance of assessing accuracy and responsiveness together.

Chinese-language support alone does not ensure competitive recognition: Nemotron 3.5 and Voxtral Realtime support Chinese but perform substantially worse on this cohort, with Voxtral Realtime’s Wenet-meeting result also showing sensitivity to the speech domain. WhisperRT does not support Chinese, so its Chinese entries are unavailable. R2T2’s lead among the ranked configurations on both RealSI language cohorts is particularly relevant to practical streaming use. RealSI contains long-form speech from real-world simultaneous interpretation, bringing the evaluation closer to sustained speech use cases than isolated utterance tests. Strong recognition on this benchmark, combined with committed output, highlights R2T2’s applicability to streaming tasks that consume text incrementally without repeatedly replacing earlier content.

**Cross-Language Transfer.** Although R2T2 is post-trained only on Chinese and English, its streaming gains extend to 10 additional languages: at 160 ms and *U* = 1, recognition error is lower than the base model’s at the same setting on all 18 test sets (Table 8 in Appendix C.2).

### 8.3 Emission Lag and Inference Trade-offs

**Stability and Recognition–Latency Trade-oﬀ.** Figure 5 illustrates a recognition–lag trade-off: among the short-chunk baselines, stable-prefix models tend to offer lower emission lag at higher recognition error. Non-stable prefix models, including the evaluated proprietary APIs, can use later context to correct earlier hypotheses, often achieving better final WER/CER but stabilizing later, as seen in the Chinese results of Commercial A and Commercial B. Changes to displayed text cause transcript flicker and may require downstream reprocessing \[McGraw and Gruenstein, 2012, Bruguier et al., 2023\]. The two Qwen3-ASR- 1.7B variants at 2 s and *U* = 5 illustrate the cost of requiring stable output: both achieve similarly strong final recognition, but withholding provisional text produces substantially higher mean and initial lag than displaying revisable hypotheses.

R2T2 narrows this gap by combining strong recognition quality with emission lag comparable to the short-chunk stable-prefix baseline. Its explicit commitment boundary supports immutable incremental output, whereas applications receiving revisable text need an additional stability or finalization policy \[Macháček et al., 2023\]. Retrospective lag reflects revisions that change earlier text through later prefix fixation, while unchanged provisional text receives credit from its first appearance. Permitting revisions therefore does not invariably increase this metric, and flicker frequency itself is not measured here. R2T2 uses Wait to end decoding for the current audio update; detecting the end of speech and flushing the final output remain separate runtime operations.

*Figure 6: Recognition error and retrospective emission lag across chunk sizes, decoding delays, and API settings. Triangles denote non-stable prefix models.*

**Chunk-Size and Provisional-Suﬃx Sensitivity.** Figure 6 compares recognition error and mean retrospective emission lag across chunk sizes and provisional-token budgets. Curves connect measured settings; dashed lines indicate the base model’s full-context recognition error. R2T2’s budget *U* controls the recognition–lag trade-offat inference without changing the checkpoint or requiring further training. Both modes release only committed text, keeping the provisional suffix internal. At 160 ms, withholding one token reduces total macro recognition error by about one tenth while adding a few tenths of a second to mean lag. Even with *U* = 0, R2T2 maintains lower macro error in both languages than the other open-source baselines evaluated at 160 ms, although some achieve lower lag with substantially higher error. Withholding a token also reduces sensitivity to chunk duration: doubling it from 160 ms to 320 ms brings little additional recognition benefit with *U* = 1, whereas *U* = 0 is more sensitive. This is consistent with the provisional suffix allowing additional context to arrive before commitment. At 2 s, the larger chunks already provide more context, so withholding one token brings only small changes in recognition quality and lag. Compared with 160 ms, however, the modest recognition improvement comes with substantially higher emission lag.

Chunk duration alone therefore does not determine responsiveness. Smaller chunks do not always produce lower lag because the timing and distribution of speech, including word boundaries and pauses, affect when enough context becomes available for commitment. Waiting for that context can delay output even when the real-time factor (RTF) is below one. Nevertheless, 80 ms chunks with *U* = 0 provide a latency-priority setting, keeping mean retrospective lag below half a second in both languages at some cost to recognition quality. These values describe emission timing on the audio timeline rather than measured serving latency (Section 8.1). The baseline configurations illustrate a similar trade-off: providing more audio context can improve recognition while delaying stable output. Non-stable prefix models, represented by triangles in Figure 6, can also achieve strong final recognition, but revisions to earlier text delay prefix fixation, making their retrospective lag less competitive than R2T2’s short-chunk modes.

**Tokenization Considerations.** A fixed provisional-token budget does not correspond to a fixed delay in milliseconds: the duration of the speech represented by those tokens varies with speaking rate, language, and tokenization. With Qwen3-ASR-1.7B’s byte-pair encoding (BPE) tokenizer, the text represented by one token can be a prefix of the text represented by another. Consequently, agreement between text prefixes does not necessarily imply agreement between decoder token sequences. This distinction requires care when constructing streaming supervision and implementing inference.

## 9 Conclusion

Confucius4-R2T2 shows that a strong full-context ASR model can be adapted to accurate streaming recognition while retaining its pre-trained audio encoder and projector and preserving released text. LSP supervision and explicit waiting targets train the model to recognize partial audio and defer uncertain continuations. Across the evaluated English and Chinese benchmarks, R2T2 closes most of the recognition gap to the base model’s full-context inference while providing low retrospective emission lag and leading the ranked configurations in combined macro error. Its transfer gains extend beyond the two post-training languages. Configurable chunk duration and provisional-token budget expose different recognition–lag trade-offs without retraining, while cache reuse, bounded context, and suffix verification limit repeated inference work. These findings support R2T2 as a practical foundation for applications that consume stable text incrementally, with deployment performance and broader generalization remaining priorities for further evaluation.

## References

Rosana Ardila, Megan Branson, Kelly Davis, Michael Kohler, Josh Meyer, Michael Henretty, Reuben Morais, Lindsay Saunders, Francis Tyers, and Gregor Weber. Common Voice: A massively-multilingual speech corpus. In *Proceedings of the Twelfth Language Resources* *and Evaluation Conference*, pages 4218–4222. European Language Resources Association, 2020. URL `https://aclanthology.org/2020.lrec-1.520/`.

Naveen Arivazhagan, Colin Cherry, I Te, Wolfgang Macherey, Pallavi Baljekar, and George Foster. Re-translation strategies for long form, simultaneous, spoken language translation. In *2020 IEEE International Conference on Acoustics, Speech and Signal Processing*, pages 7919–7923, 2020. doi: 10.1109/ICASSP40776.2020.9054585. URL `https://doi.org/10.` `1109/ICASSP40776.2020.9054585`.

Antoine Bruguier, David Qiu, Trevor Strohman, and Yanzhang He. Flickering reduction with partial hypothesis reranking for streaming ASR. In *2022 IEEE Spoken Language* *Technology Workshop*, pages 38–45, 2023. doi: 10.1109/SLT54892.2023.10023016. URL

`https://doi.org/10.1109/SLT54892.2023.10023016`.

Jean Carletta, Simone Ashby, Sebastien Bourban, Mike Flynn, Mael Guillemot, Thomas Hain, Jaroslav Kadlec, Vasilis Karaiskos, Wessel Kraaij, Melissa Kronenthal, Guillaume Lathoud, Mike Lincoln, Agnes Lisowska, Iain McCowan, Wilfried Post, Dennis Reidsma, and Pierre Wellner. The AMI meeting corpus: A pre-announcement. In *Machine Learning for Multimodal Interaction*, volume 3869 of *Lecture Notes in Com-* *puter Science*, pages 28–39. Springer, 2006. doi: 10.1007/11677482\_3. URL https: //doi.org/10.1007/11677482\_3.

Charlie Chen, Sebastian Borgeaud, Geoffrey Irving, Jean-Baptiste Lespiau, Laurent Sifre, and John Jumper. Accelerating large language model decoding with speculative sampling. *arXiv preprint arXiv:2302.01318*, 2023. doi: 10.48550/arXiv.2302.01318. URL https: //arxiv.org/abs/2302.01318.

Guoguo Chen, Shuzhou Chai, Guan-Bo Wang, Jiayu Du, Wei-Qiang Zhang, Chao Weng, Dan Su, Daniel Povey, Jan Trmal, Junbo Zhang, Mingjie Jin, Sanjeev Khudanpur, Shinji Watanabe, Shuaijiang Zhao, Wei Zou, Xiangang Li, Xuchen Yao, Yongqing Wang, Zhao You, and Zhiyong Yan. Gigaspeech: An evolving, multi-domain ASR corpus with 10,000 hours of transcribed audio. In *Interspeech 2021*, pages 3670–3674, 2021. doi: 10.21437/ Interspeech.2021-1965. URL `https://doi.org/10.21437/Interspeech.2021-1965`.

Shanbo Cheng, Zhichao Huang, Tom Ko, Hang Li, Ningxin Peng, Lu Xu, and Qini Zhang. Towards achieving human parity on end-to-end simultaneous speech translation via LLM agent. *arXiv preprint arXiv:2407.21646*, 2024. URL `https://arxiv.org/abs/2407.` 21646. RealSI benchmark: `https://github.com/byteresearchcla/RealSI`.

Chung-Cheng Chiu and Colin Raffel. Monotonic chunkwise attention. In *International Con-* *ference on Learning Representations*, 2018. URL `https://arxiv.org/abs/1712.05382`.

Alexis Conneau, Min Ma, Simran Khanuja, Yu Zhang, Vera Axelrod, Siddharth Dalmia, Jason Riesa, Clara Rivera, and Ankur Bapna. FLEURS: Few-shot learning evaluation of universal representations of speech. In *2022 IEEE Spoken Language Technology Workshop* *(SLT)*, pages 798–805, 2023. doi: 10.1109/SLT54892.2023.10023141. URL `https://doi.` `org/10.1109/SLT54892.2023.10023141`.

Miguel Del Rio, Peter Ha, Quinten McNamara, Corey Miller, and Shipra Chandra. Earnings- 22: A practical benchmark for accents in the wild. *arXiv preprint arXiv:2203.15591*, 2022. URL `https://arxiv.org/abs/2203.15591`.

Quentin Fuxa. Qwen3-ASR-causal. GitHub repository, 2026. URL `https://github.com/` `QuentinFuxa/Qwen3-ASR-causal`. Rolling full-hypothesis decoding; accessed 13 September 2026.

Jun Guo. X-ASR. GitHub repository, 2026. URL `https://github.com/Gilgamesh-J/` X-ASR. Accessed 2026-10-30.

Shoutao Guo, Shaolei Zhang, Zhengrui Ma, and Yang Feng. Large language models are read/write policy-makers for simultaneous generation. In *Proceedings of the AAAI Con-* *ference on Artiﬁcial Intelligence*, 2025. URL `https://arxiv.org/abs/2501.00868`.

François Hernandez, Vincent Nguyen, Sahar Ghannay, Natalia Tomashenko, and Yannick Estève. Ted-lium 3: Twice as much data and corpus repartition for experiments on speaker adaptation. In *Speech and Computer*, pages 198–208, 2018. doi: 10.1007/ 978-3-319-99579-3\_21. URL `https://doi.org/10.1007/978-3-319-99579-3_21`.

Hieu Hoang, Amittai Axelrod, and Matt Post. Dynamic lagging using stable-prefix training for simultaneous translation. *arXiv preprint arXiv:2609.05799*, 2026. URL https:// `arxiv.org/abs/2609.05799`.

Junteng Jia, Gil Keren, Wei Zhou, Egor Lakomkin, Xiaohui Zhang, Chunyang Wu, Frank Seide, Jay Mahadeokar, and Ozlem Kalinli. Efficient streaming LLM for speech recognition. In *ICASSP 2025 – 2025 IEEE International Conference on Acoustics, Speech* *and Signal Processing*, pages 1–5, 2025. doi: 10.1109/ICASSP49660.2025.10890853. URL

`https://doi.org/10.1109/ICASSP49660.2025.10890853`.

Tomer Krichli, Bhiksha Raj, and Joseph Keshet. WhisperRT: Turning Whisper into a causal streaming model. *IEEE Transactions on Audio, Speech and Language Processing*, pages 1–13, 2026. doi: 10.1109/TASLPRO.2026.3739135. URL `https://doi.org/10.1109/` TASLPRO.2026.3739135. Accepted for publication.

Shashi Kumar, Srikanth Madikeri, Juan Zuluaga-Gomez, Esaú Villatoro-Tello, Iuliia Thorbecke, Petr Motlicek, Manjunath K E, and Aravind Ganapathiraju. XLSR-Transducer: Streaming ASR for self-supervised pretrained models. In *2025 IEEE International Confer-* *ence on Acoustics, Speech and Signal Processing (ICASSP)*, pages 1–5. IEEE, 2025. doi: 10.1109/ICASSP49660.2025.10888110. URL `https://doi.org/10.1109/ICASSP49660.` 2025.10888110.

Yaniv Leviathan, Matan Kalman, and Yossi Matias. Fast inference from transformers via speculative decoding. In *Proceedings of the 40th International Conference on Machine* *Learning*, volume 202 of *Proceedings of Machine Learning Research*, pages 19274–19286. PMLR, 2023. URL `https://proceedings.mlr.press/v202/leviathan23a.html`.

Danni Liu, Gerasimos Spanakis, and Jan Niehues. Low-latency sequence-to-sequence speech recognition and translation by partial hypothesis selection. In *Proceedings of Interspeech* *2020*, pages 3620–3624, 2020. doi: 10.21437/Interspeech.2020-2897. URL `https://www.` isca-archive.org/interspeech\_2020/liu20s\_interspeech.html.

Dominik Macháček, Raj Dabre, and Ondřej Bojar. Turning Whisper into real-time transcription system. In *Proceedings of the 13th International Joint Conference on Natural* *Language Processing and the 3rd Conference of the Asia-Paciﬁc Chapter of the Associ-* *ation for Computational Linguistics: System Demonstrations*, pages 17–24, 2023. doi: 10.18653/v1/2023.ijcnlp-demo.3. URL `https://aclanthology.org/2023.ijcnlp-demo.` 3/.

Ian McGraw and Alexander Gruenstein. Estimating word-stability during incremental speech recognition. In *Proceedings of Interspeech 2012*, pages 1019–1022, 2012. doi: 10.21437/Interspeech.2012-301. URL `https://doi.org/10.21437/Interspeech.` 2012-301.

Mistral AI. Voxtral Mini 4B Realtime 2602 model card. Hugging Face model card, 2026a. URL `https://huggingface.co/mistralai/Voxtral-Mini-4B-Realtime-2602`. Accessed 2026-10-23.

Mistral AI. Voxtral Realtime. *arXiv preprint arXiv:2602.11298*, 2026b. URL https:// `arxiv.org/abs/2602.11298`.

Niko Moritz, Takaaki Hori, and Jonathan Le Roux. Streaming automatic speech recognition with the Transformer model. In *ICASSP 2020 – IEEE International Conference on* *Acoustics, Speech and Signal Processing*, pages 6074–6078, 2020. doi: 10.1109/icassp40776. 2020.9054476. URL `https://doi.org/10.1109/ICASSP40776.2020.9054476`.

Arun Narayanan, Tara N. Sainath, Ruoming Pang, Jiahui Yu, Chung-Cheng Chiu, Rohit Prabhavalkar, Ehsan Variani, and Trevor Strohman. Cascaded encoders for unifying streaming and non-streaming ASR. In *ICASSP 2021 – 2021 IEEE International* *Conference on Acoustics, Speech and Signal Processing*, pages 5629–5633, 2021. doi: 10.1109/ICASSP39728.2021.9414607. URL `https://doi.org/10.1109/ICASSP39728.` 2021.9414607.

Jan Niehues, Eunah Cho, Thanh-Le Ha, and Alex Waibel. Pre-translation for neural machine translation. In *Proceedings of COLING 2016, the 26th International Conference* *on Computational Linguistics: Technical Papers*, pages 1828–1836. The COLING 2016 Organizing Committee, 2016. URL `https://aclanthology.org/C16-1172/`.

Jan Niehues, Ngoc-Quan Pham, Thanh-Le Ha, Matthias Sperber, and Alex Waibel. Lowlatency neural speech translation. In *Interspeech 2018*, pages 1293–1297, 2018. doi: 10.21437/interspeech.2018-1055. URL `https://www.isca-archive.org/interspeech_` `2018/niehues18_interspeech.html`.

NVIDIA. Nemotron 3.5 ASR Streaming 0.6B model card. Hugging Face model card, 2026. URL `https://huggingface.co/nvidia/nemotron-3.5-asr-streaming-0.6b`. Accessed 2026-10-19.

Vassil Panayotov, Guoguo Chen, Daniel Povey, and Sanjeev Khudanpur. LibriSpeech: An ASR corpus based on public domain audio books. In *2015 IEEE International Conference* *on Acoustics, Speech and Signal Processing*, pages 5206–5210, 2015. doi: 10.1109/ICASSP. 2015.7178964. URL `https://doi.org/10.1109/ICASSP.2015.7178964`.

Mark A. Pitt, Laura Dilley, Keith Johnson, Scott Kiesling, William Raymond, Elizabeth Hume, and Eric Fosler-Lussier. Buckeye Corpus of Conversational Speech (2nd release). Department of Psychology, Ohio State University, Columbus, OH, 2007. URL https: //buckeyecorpus.osu.edu/.

Peter Polák, Ngoc-Quan Pham, Tuan Nam Nguyen, Danni Liu, Carlos Mullov, Jan Niehues, Ondřej Bojar, and Alexander Waibel. CUNI-KIT system for simultaneous speech translation task at IWSLT 2022. In *Proceedings of the 19th International Con-* *ference on Spoken Language Translation (IWSLT 2022)*, pages 277–285, 2022. doi: 10.18653/v1/2022.iwslt-1.24. URL `https://aclanthology.org/2022.iwslt-1.24/`.

Vineel Pratap, Qiantong Xu, Anuroop Sriram, Gabriel Synnaeve, and Ronan Collobert. MLS: A large-scale multilingual dataset for speech research. In *Interspeech 2020*, pages 2757–2761, 2020. doi: 10.21437/Interspeech.2020-2826. URL `https://www.` isca-archive.org/interspeech\_2020/pratap20\_interspeech.html.

Qwen Team. Qwen3-ASR: Official inference implementation. GitHub repository, 2026. URL `https://github.com/QwenLM/Qwen3-ASR/blob/main/qwen_asr/` `inference/qwen3_asr.py`. Accessed 2026-10-31.

Frank Seide, Morrie Doulaty, Yangyang Shi, Yashesh Gaur, Junteng Jia, and Chunyang Wu. Speech ReaLLM: Real-time streaming speech recognition with multimodal LLMs by teaching the flow of time. *arXiv preprint arXiv:2406.09569*, 2024. URL `https://arxiv.` `org/abs/2406.09569`.

Sukanta Sen, Rico Sennrich, Biao Zhang, and Barry Haddow. Self-training reduces flicker in retranslation-based simultaneous translation. In *Proceedings of the 17th Conference of* *the European Chapter of the Association for Computational Linguistics*, pages 3734–3744. Association for Computational Linguistics, 2023. doi: 10.18653/v1/2023.eacl-main.270. URL `https://aclanthology.org/2023.eacl-main.270/`.

Yuan Shangguan, Kate Knister, Yanzhang He, Ian McGraw, and Françoise Beaufays. Analyzing the quality and stability of a streaming end-to-end on-device speech recognizer. In *Proceedings of Interspeech 2020*, pages 591–595, 2020. doi: 10.21437/Interspeech. 2020-1194. URL `https://doi.org/10.21437/Interspeech.2020-1194`.

Zhihong Shao, Peiyi Wang, Qihao Zhu, Runxin Xu, Junxiao Song, Xiao Bi, Haowei Zhang, Mingchuan Zhang, Y. K. Li, Y. Wu, and Daya Guo. DeepSeekMath: Pushing the limits of mathematical reasoning in open language models. *arXiv preprint arXiv:2402.03300*, 2024. URL `https://arxiv.org/abs/2402.03300`.

Xian Shi, Xiong Wang, Zhifang Guo, Yongqi Wang, Pei Zhang, Xinyu Zhang, Zishan Guo, Hongkun Hao, Yu Xi, Baosong Yang, Jin Xu, Jingren Zhou, and Junyang Lin. Qwen3- ASR technical report. *arXiv preprint arXiv:2601.21337*, 2026. URL `https://arxiv.org/` `abs/2601.21337`.

SpeechIO. SpeechIO ASR Benchmark. GitHub repository, n.d. URL `https://github.com/` `SpeechColab/Leaderboard`. Official benchmark repository, including test sets ZH00006 and ZH00007; accessed 2026-10-30.

Tatsunari Takagi, Kai Washizaki, Atsushi Kojima, Lianbo Liu, Koki Nikaido, and Yui Sudo. Factorized delayed streams modeling for LLM-based streaming ASR. *arXiv preprint* *arXiv:2610.04333*, 2026. URL `https://arxiv.org/abs/2610.04333`.

Genshun Wan, Wenhui Zhang, Jing-Xuan Zhang, Shifu Xiong, Jianqing Gao, and Zhongfu Ye. Streaming speech recognition with decoder-only large language models and latency optimization. *arXiv preprint arXiv:2601.22779*, 2026. URL `https://arxiv.org/abs/` 2601.22779.

Changhan Wang, Morgane Rivière, Ann Lee, Anne Wu, Chaitanya Talnikar, Daniel Haziza, Mary Williamson, Juan Pino, and Emmanuel Dupoux. Voxpopuli: A large-scale multilingual speech corpus for representation learning, semi-supervised learning and interpretation. In *Proceedings of the 59th Annual Meeting of the Association for Com-* *putational Linguistics*, pages 993–1003, 2021. doi: 10.18653/v1/2021.acl-long.80. URL `https://aclanthology.org/2021.acl-long.80/`.

Haoyu Wang, Guoqiang Hu, Guodong Lin, Wei-Qiang Zhang, and Jian Li. Simul-Whisper: Attention-guided streaming Whisper with truncation detection. In *Proceedings of In-* *terspeech 2024*, pages 4483–4487, 2024. doi: 10.21437/Interspeech.2024-1814. URL `https://doi.org/10.21437/Interspeech.2024-1814`.

Yongqiang Wang, Abdelrahman Mohamed, Duc Le, Chunxi Liu, Alex Xiao, Jay Mahadeokar, Hongzhao Huang, Andros Tjandra, Xiaohui Zhang, Frank Zhang, Christian Fuegen, Geoffrey Zweig, and Michael L. Seltzer. Transformer-based acoustic modeling for hybrid speech recognition. In *ICASSP 2020 – IEEE International Conference on Acous-* *tics, Speech and Signal Processing*, pages 6874–6878, 2020. doi: 10.1109/icassp40776.2020. 9054345. URL `https://doi.org/10.1109/ICASSP40776.2020.9054345`.

Di Wu, Binbin Zhang, Chao Yang, Zhendong Peng, Wenjing Xia, Xiaoyu Chen, and Xin Lei. U2++: Unified two-pass bidirectional end-to-end model for speech recognition. *arXiv* *preprint arXiv:2106.05642*, 2021. URL `https://arxiv.org/abs/2106.05642`.

Yifan Yang, Zheshu Song, Jianheng Zhuo, Mingyu Cui, Jinpeng Li, Bo Yang, Yexing Du, Ziyang Ma, Xunying Liu, Ziyuan Wang, Ke Li, Shuai Fan, Kai Yu, Wei-Qiang Zhang, Guoguo Chen, and Xie Chen. GigaSpeech 2: An evolving, large-scale and multi-domain ASR corpus for low-resource languages with automated crawling, transcription and refinement. In *Proceedings of the 63rd Annual Meeting of the Associa-* *tion for Computational Linguistics (Volume 1: Long Papers)*, pages 2673–2686. Association for Computational Linguistics, 2025. doi: 10.18653/v1/2025.acl-long.135. URL `https://aclanthology.org/2025.acl-long.135/`.

Jiahui Yu, Wei Han, Anmol Gulati, Chung-Cheng Chiu, Bo Li, Tara N. Sainath, Yonghui Wu, and Ruoming Pang. Dual-mode ASR: Unify and improve streaming ASR with fullcontext modeling. In *International Conference on Learning Representations*, 2021. URL `https://arxiv.org/abs/2010.06030`.

Mohammad Zeineldeen, Albert Zeyer, Ralf Schlüter, and Hermann Ney. Chunked attention-based encoder-decoder model for streaming speech recognition. *arXiv preprint* *arXiv:2309.08436*, 2024. URL `https://arxiv.org/abs/2309.08436`. Revised January 2024.

Binbin Zhang, Di Wu, Zhuoyuan Yao, Xiong Wang, Fan Yu, Chao Yang, Liyong Guo, Yaguang Hu, Lei Xie, and Xin Lei. Unified streaming and non-streaming two-pass end-to-end model for speech recognition. *arXiv preprint arXiv:2012.05481*, 2021. URL https: //arxiv.org/abs/2012.05481.

Binbin Zhang, Hang Lv, Pengcheng Guo, Qijie Shao, Chao Yang, Lei Xie, Xin Xu, Hui Bu, Xiaoyu Chen, Chenchen Zeng, Di Wu, and Zhendong Peng. WENETSPEECH: A 10000+ hours multi-domain mandarin corpus for speech recognition. In *2022 IEEE International* *Conference on Acoustics, Speech and Signal Processing*, pages 6182–6186, 2022. doi: 10. 1109/ICASSP43922.2022.9746682. URL `https://doi.org/10.1109/ICASSP43922.2022.` 9746682.

Haoran Zhou, Xingchen Song, Brendan Fahy, Qiaochu Song, Binbin Zhang, Zhendong Peng, Anshul Wadhawan, Denglin Jiang, Apurv Verma, Vinay Ramesh, Srivas Prasad, and Michele M. Franceschini. Adapting Whisper for streaming speech recognition via two-pass decoding. In *Proceedings of Interspeech 2025*, pages 4428–4432, 2025. doi: 10.21437/Interspeech.2025-511. URL `https://www.isca-archive.org/interspeech_` `2025/zhou25_interspeech.html`.

A**The Longest Stable Preﬁx as a Learning Target**

To the best of our knowledge, there are already two definitions in the literature under the

name “stable prefix”. The two, together with ours, are not the same object; there is no total

order among them (the final-anchored formulation contains the other two, while the other

two straddle each other), and they coincide only on trajectories that are already append-only.

The differences between them are exactly the differences that matter when the stable prefix

is used as supervision rather than as a diagnostic. We state all three, establish their exact

relations (Section A.2), and then identify what our formulation is maximal for (Section A.4).

We use the notation introduced in Section 3.1. We first highlight the following:

1. *Two diﬀerent “futures”.* The material available for judging a prefix at time *t* is either the *trajectory {yt′}t′≥t* that the same decoding run goes on to produce, or the model’s own *full-context output*  ̄*y*. The first is a fact about the path this run took, the second a fact about what the same model would produce with the whole utterance in view. Definition 3 anchors to the first, Definitions 4 and 2 to the second.

2. *All three are hindsight quantities.* Each needs material that does not exist at *t*, so none of them is observable online. This is not a defect of one formulation: it is what makes all three usable as *oﬄine labels*, and it is why the applied literature estimates rather than measures stability online \[McGraw and Gruenstein, 2012\]. The difference between the three is therefore *what* a label certifies, not *when* it can be computed.

3. *Accuracy is not part of the deﬁnitions.* All three are anchored, directly or indirectly, to the model’s own full-context output rather than a ground truth transcription. They constrain *when* the model may commit, not *what* it should say. This is deliberate. Accuracy already has calibrated instruments — WER, CER, and their domain-specific variants — but streaming stability does not. Keeping the target self-referential makes it a statement about commit timing alone, so that a streaming model can be compared with its own non-streaming self on a single scale: the definition says nothing about the gap between that self and the truth, and WER measures exactly that gap.

**A.1** **Three Formulations**

We present them as three different *maximizations* over the same material, not as a ladder

of increasing strength; Section A.2 shows that no such ladder exists.

**Deﬁnition 3** (All-future criterion; McGraw and Gruenstein, 2012). *Let y*1*, . . . , yT be the*

*incremental results actually produced as the utterance is decoded, and let Ft* = *{yt′* : *t′≥t}*

*be the later results of that same run, yt included. A preﬁx of yt is* stable *at t if every member*

*of Ft shares it. Its length is*

n o *k ≤nt* : *∀y′∈Ft, y′*

*k⋆*(*t*) = max 1*..k*= *yt,*1*..k* *,* (9)

*and the* stable prefix *is yt,*1*..k⋆*(*t*)*. The set is non-empty since k* = 0 *always qualiﬁes, and*

*the maximum is attained because agreement on* 1*..k implies agreement on* 1*..k −*1*.*

Three points about Definition 3 are easy to get wrong, and each matters later.

1. *Ft* is a *realized* sequence, not a set of alternatives. It contains the outputs the run does produce at later frames, and the criterion is agreement among them: a prefix is stable “only if all future incremental results have the same prefix” \[McGraw and Gruenstein, 2012\]. It is not a set of hypotheses reachable from *x≤t*, and *k⋆*(*t*) is therefore not a function of *x≤t* alone.

2. It is an *oracle*, computable only after decoding. The paper is explicit that the ideal prefixes are not available online and must be estimated by a predictor \[McGraw and Gruenstein, 2012\].

3. Its agreement with  ̄*y* is *implied* rather than checked separately. Since *x≤T* = *x*, we have *yT* = *M*(*x≤T* ) = *M*(*x*) =  ̄*y*, so the endpoint of the run *is* the full-context output and any prefix stable in the all-future sense is automatically a prefix of  ̄*y* as well: the criterion is not  ̄*y*-blind. What it *adds* is agreement with the *intermediate* outputs: a prefix shared by *yt* and  ̄*y* still fails if some *yt′*, *t \< t′\< T*, departs from it even though a later output returns. In that sense it certifies durability along the run’s own path, which no endpoint-only criterion tests.

**Deﬁnition 4** (Final-anchored longest common prefix; Hoang et al., 2026). *The stable preﬁx*

*at step t is*

*m*FA *L*FA = max *j≤tℓj,* =  ̄*y*1*..m*FA *t,* (10) *t* *t*

*with ℓj as in* (3)*.*

The running maximum makes the target monotone under the prefix order by construction:

content that has agreed with the full transcript and been committed cannot be retracted

by a noisier later partial result \[Hoang et al., 2026\]. This is a partial-credit criterion: an

output that agrees with  ̄*y* on a head and diverges on the tail contributes its agreeing head.

It is consistent with  ̄*y* by construction, and, being a maximum over *ℓj*, it can name a prefix

that no single output of the model ever realized.

**Deﬁnition 5** (Model-admissible final-anchored prefix; *ours*). *This formulation was intro-*

*duced in Deﬁnition 2 (Section 4.3). Write Lt* = LSP(*M, x, t*) *for conciseness.*

*Lt* is *the longest preﬁx of its own full-context output that the model has already produced*

*from audio available at time t*. Definition 2 therefore keeps two commitments at once. It is

anchored to the *ﬁnal* full-context output, which excludes targets that this output contradicts;

and it is an object the model has *actually generated*, which excludes targets that exceed what

the model can decode from *x≤t*.

We call a label *model-admissible* at *t* when it *equals* an output the model produced from

audio available at *t*, i.e. *yj* for some *j ≤t*; a truncation of one output, or a string assembled

from several, is not model-admissible. This is the strict reading used in the rest of this

appendix. Under the weak reading, in which the label need only be a *preﬁx* of an earlier

output, all three formulations would qualify and the corresponding column of Table 1 would

not discriminate.

**Example 3** (The three differ offthe ideal trajectory). *Let*  ̄*y* = *“a b c d e” and let the run*

*produce y*1 = *“a b c x”, y*2 = *“a b”, y*3 = *“a b c d e”. At t* = 2 *the futures are y*2 *and y*3*,*

*which share “a b”, so Deﬁnition 3 gives k⋆*(2) = 2*, truncated by the short current output.*

*Deﬁnition 4 gives m*FA = max(3*,* 2) = 3*, through y*1*: an agreeing head on a diverging tail,*

*giving a string that no output of the run equals. Deﬁnition 2 gives m*2 = 2*, since y*2 *⪯* ̄*y*

*while y*1 *does not. At t* = 3*, where y*3 =  ̄*y and the outputs already form a chain, all three*

*give ﬁve.*

The three coincide on the trajectory one would like a recognizer to have, which is why a

single name has survived; they diverge exactly where a training signal is needed. We make

this precise as Proposition 4.

**A.2** **Relations among the Three**

**Proposition 1** (Ours is contained in the final-anchored prefix). *mt ≤m*FA *for all t, i.e.*

*Lt ⪯L*FA *t.*

*t*

*Proof.* Every admissible term in (4) is *ℓj* for some *j ≤t*, since *yj ⪯* ̄*y* gives *ℓj* = *nj*; a

maximum over a subset cannot exceed the maximum over *{ℓj}j≤t*.

**Proposition 2** (The all-future prefix is contained in the final-anchored prefix). *For every*

*t, k⋆*(*t*) *≤ℓt ≤m*FA *t.*

*Proof.* Since *x≤T* = *x*, *yT* = *M*(*x*) =  ̄*y*, so *yT ∈Ft* without further hypothesis. The stable

prefix is shared with *yT* , hence *yt,*1*..k⋆*(*t*) = *yT,*1*..k⋆*(*t*) =  ̄*y*1*..k⋆*(*t*) and *k⋆*(*t*) *≤ℓt*; and *ℓt ≤m*FA

by (10).

*t*

The containment is strict in general: the all-future label can be shorter than *ℓt*, because

agreement with an intermediate output is not implied by agreement with the endpoint

(Proposition 3). What it buys in exchange is that its tokens have survived every output the

run produced, not merely the last one.

**Proposition 3** (The all-future prefix and ours are incomparable). *Neither k⋆*(*t*) *≤mt nor*

*mt ≤k⋆*(*t*) *holds in general.*

*Proof.* Two witnesses.

*All-future exceeds ours.* Let  ̄*y* = “a b c d” and let the run produce *y*1 = “a b c x”, *y*2 = “a

b c y”, *y*3 = “a b c d”. At *t* = 2 the futures *y*2 and *y*3 share “a b c”, so *k⋆*(2) = 3, while

*m*2 = 0 in (4), since neither *y*1 nor *y*2 is a prefix of  ̄*y*. Note also that “a b c” equals no

output of the run: a prefix stable in the all-future sense is a truncation of *yt*, not necessarily

a string the model ever produced.

*Ours exceeds all-future.* Let  ̄*y* = “a b c d” and let the run produce *y*1 = “a b c d”, *y*2 =

“a b”, *y*3 = “a b c d”. Then *k⋆*(2) = 2, the length of the shortest output the futures share,

whereas *m*2 = 4: the maximum in (4) ranges over *past* outputs and can therefore exceed

the length of the current one, while *k⋆*(*t*) is capped by *nt* in (9).

**Proposition 4** (Coincidence on an append-only trajectory). *Suppose yt ⪯yt′ for all t ≤t′.*

*Then for every t,* *k⋆*(*t*) = *nt* = *ℓt,* *mt* = *m*FA = *nt,* *t*

*so all three formulations name the whole current output.*

*Proof.* Every member of *Ft* extends *yt*, so *k⋆*(*t*) *≥nt*, and *k⋆*(*t*) *≤nt* by (9). Since *yt ⪯*

*yT* =  ̄*y*, *ℓt* = *nt* and each term of (10) is at most *ℓt* = *nt* while the term *j* = *t* attains it.

For (4), every term is at most *nt* and the term *j* = *t* equals *nt*.

**Proposition 5** (The converse fails for the final-anchored formulation). *mt* = *nt for all t*

*does* not *imply that the outputs form a preﬁx chain; k⋆*(*t*) = *nt for all t does.*

*Proof.* For the first claim, take *y*1 = “a b c”, *y*2 = “a b x”, *y*3 = “a b c d” with  ̄*y* = “a b c

d”: *mt* = *nt* = 3 at *t* = 1*,* 2 (through *y*1) and *m*3 = *n*3 = 4, yet *y*1 is not a prefix of *y*2. For

the second, *k⋆*(*t*) = *nt* says every *yt′* with *t′≥t* agrees with *yt* on all of its *nt* positions, i.e.

*yt ⪯yt′*.

Propositions 1–5 settle the relations. There is no total order: Definition 4 contains the other

two (Propositions 1 and 2), while Definitions 3 and 2 straddle each other in both directions

(Proposition 3). They coincide precisely on trajectories that are already append-only, so

“the stable prefix” is unambiguous only where nothing has to be learned.

**A.3** **Properties of Deﬁnition** 2

**Proposition 6** (Monotonicity). *For all t ≤t′, Lt ⪯Lt′; no committed stable preﬁx is ever*

*retracted.*

*Proof.* Each term of the maximum in (4) is non-negative and the index set *{j* : *j ≤t}* grows

with *t*, so *mt* is nondecreasing. As *Lt* and *Lt′* are both prefixes of  ̄*y*, *mt ≤mt′* implies

*Lt ⪯Lt′*.

Monotonicity here is a property of the *label*, and it is worth separating from the monotonicity

of the other two: Definition 3’s oracle is monotone under the prefix order because the family

*Ft* shrinks with *t* (agreement with a smaller set is easier), and Definition 4’s is monotone

under the prefix order by the same running maximum as ours. Monotonicity therefore does

*not* distinguish the three, and we do not use it as a point of comparison.

**Proposition 7** (Model admissibility). *If mt \>* 0*, then Lt* = *yj for some j ≤t: the label is*

*a transcript the model itself produced from audio available at t.*

*Proof.* If *mt \>* 0, the maximum in (4) is attained at some *j ≤t* with *yj ⪯* ̄*y* and *nj* = *mt*,

whence *yj* =  ̄*y*1*..mt* = *Lt*.

At *t* = *T* the term *j* = *T* contributes *nT* = *|* ̄*y|*, so *mT* = *|* ̄*y|* and *LT* =  ̄*y*: the label chain

ends at the full-context output, as stated in the main text.

**Theorem 1** (Maximality). *Let p be a candidate target at time t that is (i)* self-consistent*,*

*p ⪯* ̄*y, and (ii)* model-admissible*, p* = *yj for some j ≤t. Then |p| ≤mt, with equality for*

*p* = *Lt. Hence Lt is the longest target satisfying both conditions, and it is the unique string*

*of that length.*

*Proof.* By (ii) *p* = *yj*, and by (i) *yj ⪯* ̄*y*, so the indicator in (4) is one for this *j* and its term

equals *nj* = *|p|*; therefore *mt ≥|p|*. *Lt* satisfies (i) as a prefix of  ̄*y* and (ii) by Proposition 7.

Uniqueness follows because *Lt* is the only prefix of  ̄*y* of length *mt*.

Theorem 1 is the precise formal content of our preference for Definition 2. It is a claim about

*maximality among labels that equal a whole earlier output*, not about optimality (partial

credit can be longer; see Table 1) and not about consistency: consistency alone is shared

with Definition 4, and being an output of the model is shared, in a weaker sense, with

Definition 3.

**A.4** **Why This Formulation**

**Two dichotomies, and one cell that satisﬁes both.** The axes of Table 1 are indepen-

dent, and each has a distinct failure mode attached to it.

*Anchor* (the run’s trajectory vs. its endpoint). Anchoring to the trajectory, as Definition 3

does, certifies that the tokens survived every output the run produced. That is the strictest

requirement on settledness among the three, and it costs label length whenever an interme-

diate output departs from a prefix and a later one returns to it. Anchoring to  ̄*y* certifies

only that the tokens survive the *last* output, which is the endpoint of that same trajectory.

Since *yT* =  ̄*y*, the two tests are not independent: they agree at *T* and differ only in what

they require of the intermediate steps. Anchoring to  ̄*y* makes every label token one that

reappears in the model’s own full-context commitment. Whether that commitment is right

is a separate question, which this definition deliberately leaves to WER rather than folding

into the target.

*Model admissibility* (the label equals an entire earlier output vs. it is a computation over

outputs). The final-anchored label is a maximum of partial agreements *ℓj*. Since *ℓj ≤nj*,

it never exceeds the length of a single output, but it need not equal any output: it credits

the agreeing head of an output whose tail the model itself revised, and how much it credits

is decided by comparing that output with the *complete*  ̄*y*, hence by evidence carried by *x\>t*.

Supervising *x≤t 7→L*FA therefore asks the model to commit content whose evidence has not

arrived, and to treat a state in which it had not settled as if it had — the failure mode

we call label leakage, the supervision-side counterpart of the right-context lag discussed in

Section 3.3.

*t*

Definition 2 is the intersection: anchored to the model’s own full-context output because

it is a prefix of  ̄*y*, and realizable because it is one of the model’s own streaming outputs.

Theorem 1 shows that the intersection is not merely inhabited but has a longest element,

so the construction costs nothing in label length among targets with both properties.

**Self-distillation without a teacher.** Because the label *Lt* is the output generated by

the same backbone from the same audio, conversion requires no external aligner, no stronger

teacher model and no distributional gap between the label and what the model can reach.

The labeling procedure is a filter over the model’s own outputs, which is also why it transfers

to any checkpoint without retraining the labeller.

**Relation to a model’s stable-preﬁx property.** Definition 1 and the all-future criterion

(Definition 3) describe the same property from two sides: by Proposition 5, a system is a

stable-prefix model exactly when its all-future stable prefix covers its whole emission at

every step. The longest stable prefix is therefore uninformative on a stable-prefix model’s

own output, where it is simply the output, and informative only on a system that revises.

The full-context model *M* run on truncated audio is such a system: *yt* = *M*(*x≤t*) ends in

a tail guessed from incomplete audio, which later outputs may change. The longest stable

prefix is thus the part of a non-stable model’s output that can be kept, and it is the label

we extract from *M* in order to train a stable-prefix model.

**A.5** **LSP learning as the paradigm for stable-preﬁx streaming recognition**

We now connect the target to the behaviour it is meant to induce. Recall *yt* = *M*(*x≤t*), the

model’s output on the clip heard so far.

**The ideal streaming recognizer is a preﬁx predictor, not a transcriber.** Theo-

rem 1 says that at time *t* the longest target that is safe to commit and that the model has

itself realized is *Lt*, the longest earlier output of the model that is wholly a prefix of  ̄*y*. The

objective is therefore *x≤t 7→Lt*, a prediction of *what the ﬁnal transcript will begin with*, not

*x≤t 7→yt*, a transcription of the clip. The two differ in both directions. *yt* normally carries

a tail beyond *Lt*, a completion guessed from a clip that ends mid-phrase, which later audio

is free to revise and which an append-only system must therefore not emit; and when the

current clip output is shorter than an earlier fully agreeing one, *yt* is shorter than *Lt* instead

(Proposition 3, second witness). The relation between the two is a comparison, not a de-

composition. Training on *yt*, or on the words of  ̄*y* whose audio has already ended (typically

longer than *Lt* by the right-context lag, though not guaranteed to be, since *Lt* may contain

a word whose audio has not yet ended), teaches the model to emit content that the commit

rule would make permanent, whatever later audio shows.

## B Training Configuration

The tables below summarize the training corpus, augmentation, SFT and GRPO settings.

Setting Value

Base model Qwen3-ASR-1.7B

Post-training data source Proprietary; no public datasets used for SFT or GRPO

Training utterances 600*,*000: 300*,*000 Chinese and 300*,*000 English

Training audio 1*,*500 hours

Fbank feature hop 10 ms; 128 log-Mel coefficients *δ* = 80 ms (12.5 Hz), after 8*×* CNN subsampling

Encoder-frame spacing

Teacher annotation spacing *δ* = 80 ms

Annotation update Forward LSP update with nondecreasing storedprefix length (7)

SFT audio attention Dynamic windows from 1 to 8 s

SFT example sampling 10% complete utterances; 90% prefix cuts

SFT prefix-cut selection Conditional on a prefix cut: 50% within LSP agreement intervals, 50% in their gaps; timestamps may fall between annotation endpoints

SFT additive-noise SNR 10–35 dB

SFT pure / mixed noise 10% pure-noise replacement; 30% conditional mixednoise probability

SFT reverberation 40%; 90% real and 10% simulated impulse responses

SFT language-tag flip Table 4: Training corpus and data augmentation configuration.

![Table 4](assets/confucius4-r2t2-a-stable-prefix-streaming-asr-model-for-real-real-time-transcrip-47f7370a/table-04.png)

Table 5 records the supervised fine-tuning settings. The corpus, augmentation, and endpoint

sampling settings are listed in Table 4. GRPO is initialized from the SFT model. Table 6

records the optimization and rollout settings. The global batch and policy minibatch count

prompt groups; the GPU microbatch counts individual trajectories.

![Table 5](assets/confucius4-r2t2-a-stable-prefix-streaming-asr-model-for-real-real-time-transcrip-47f7370a/table-05.png)

![Table 6](assets/confucius4-r2t2-a-stable-prefix-streaming-asr-model-for-real-real-time-transcrip-47f7370a/table-06.png)

Table 6: GRPO optimization and rollout settings. A trajectory may span multiple streaming

turns; the generation limit applies to each turn.

The GRPO reward combines the eight components in Table 7. Details are as follows.

![Table 7](assets/confucius4-r2t2-a-stable-prefix-streaming-asr-model-for-real-real-time-transcrip-47f7370a/table-07.png)

Table 7: The eight reward components and their weights. The weighted sum is used only

after the special-case rules.

At a sampled supervision time *t*, let *yt* be the generated decoder response and *y∗* *t*its training

target.

Let *p*(*yt, y∗* *t*) = max(0*,* max(*|yt|, |y∗* *t|*) *−d*(*yt, y∗* *t*))*/|yt|* for

**Global Recognition Scores.**

*|yt| \>* 0, where *| · |* counts characters and *d*(*·, ·*) is the character-level Levenshtein distance.

The CER and edit-distance precision rewards are









*yt* = *y∗*

1*,* *t*= *ε,* exactly one of *yt, y∗*

*−*1*,* *t*is empty*,*

  *d*(*yt, y∗* *t*)

1 *−*2 min *t|,* 1)*,* 1 *,* otherwise*,* max(*|y∗*

*r*cer =















*yt* = *y∗*

1*,* *t*= *ε,* *yt* = *ε, y∗* *t̸*= *ε,*

0*,* *yt ̸*= *ε, y∗*

*−*1*,* *t*= *ε,*

2*p*(*yt, y∗* *t*) *−*1*,* otherwise

*r*prec =







where *ε* is empty text.

*,*

For *y∗* *t̸*= *ε*, let *ρ* = *|yt|/|y∗* *t|*. Then

**Length and Repetition.**









*y∗* *−*min(*|yt|/*10*,* 1)*,* *t*= *ε,* *y∗* *t̸*= *ε, ρ ≤*1*.*5*,* 0*,* *y∗* *−*0*.*3(*ρ −*1*.*5)*/*1*.*5*,* *t̸*= *ε,* 1*.*5 *\< ρ ≤*3*,* *y∗* *−*0*.*5*,* *t̸*= *ε, ρ \>* 3*.*

Let *c* be the length of the longest run of an identical character in *yt* (zero for empty text),

and let *P*(*yt*) indicate that some character *k*-gram, 2 *≤k ≤*10, occurs at least four times

consecutively. Repetition is

*r*len =











*−*0*.*5*,* *c \>* 10*,*

*−*0*.*3*,* 5 *\< c ≤*10*,* *c ≤*5*,*

0*,*

*ϕ*(*c*) =



*r*rep = max(*−*1*, ϕ*(*c*) *−*0*.*4 1\[*P*(*yt*)\]) *.*

**Language Consistency.** Let *π*cjk(*yt*) be the fraction of CJK characters among CJK and

Latin letters, set to zero if no such letters occur. With *η* = *|π*cjk(*yt*) *−π*cjk(*y∗* *t*)*|*,

0*,* *η* = 0 or either text has no such letters*,*

*r*lang = *−*min(*η/*0*.*5*,* 1)*,* otherwise*.*

Writing ∆len = *|yt| −|y∗* *t|*, the Tail reward is

**Tail and Local Word Accuracy.**

∆len

*r*tail = *−*0*.*3 *q*(*t*) 1\[∆len *\>* 3\] min



10*,* 1 *,*

where *q*(*t*) = 1\[*∃i* : *t ∈Ii*\]. For Word Accuracy, tokenize *yt, y∗* *t*into *W, W ∗*, grouping con-

secutive ASCII alphanumeric characters and treating Chinese characters separately. Let

*κ* = *|* lcp(*W, W∗*)*|*. If both sequences continue past *κ*, let *w, w∗*be their first divergent

tokens. Word Accuracy scores this local agreement rather than the accuracy of the entire

transcript:

















0*,* *κ* = 0*,*

1*,* *κ \>* 0*,* both sequences end at *κ,* *κ \>* 0*, W∗*ends but *W* continues*,*

*−*1*,* *κ \>* 0*, W* ends but *W∗*continues*,*

*−*0*.*5*,*

*r*wacc = *q*(*t*)















  *d*(*w, w∗*)

1 *−*2 min max(*|w|, |w∗|*)*,* 1 *,* otherwise*.*

1\[*yt* ends with Wait\]

**Cut** **Marker.** Let *b*end(*yt*) = and *b*mid(*yt*) =

1\[Wait occurs in a nonterminal position of *yt*\]. The marker score and penalty are





*b*end(*yt*) = *b*end(*y∗*

1*,* *t*) = 1*,* *t*) = 0 and Wait */∈yt,* *b*end(*y∗*

0*,*

*−*0*.*5*,* otherwise*,*

*s*cut =



*r*cut = max(*−*1*, s*cut *−*0*.*3 *b*mid(*yt*))*.*

**Combination and Ordered Overrides.** With weights *wk* from Table 7,

*R*weighted =

X

*wkrk.*

*k*=1

The raw reward uses the following branches in the order shown:















*yt* = *y∗*

1*,* *t*= *ε,* *y∗*

*−*0*.*5 *−*0*.*5 min(*|yt|/*50*,* 1)*,* *t*= *ε, yt̸*= *ε,* *yt* = *y∗* *t, b*end(*yt*) = *b*end(*y∗*

1*,* *t*)*,* *y∗*

*−*0*.*7*,* *t̸*= *ε, yt*= *ε,*

*R*weighted*,* otherwise*.*

*R*raw =













## C Evaluation Details

**C.1** **Datasets and Baselines**

The main evaluation comprises eight English test sets: AMI \[Carletta et al., 2006\], Giga-

clean \[Chen et al., 2021\], LibriSpeech \[clean, other\] \[Panayotov et al., 2015\], VoxPopuli

\[Wang et al., 2021\], Earnings22 \[Del Rio et al., 2022\], TED-LIUM \[Hernandez et al., 2018\],

and RealSI. The five Chinese test sets are WenetSpeech \[net, meeting\] \[Zhang et al., 2022\],

SPEECHIO \[06, 07\] \[SpeechIO, n.d.\], and RealSI. RealSI contains long-form audio from real-

world simultaneous interpretation across ten topics \[Cheng et al., 2024\]. We transcribe its

English and Chinese source recordings. These cohorts are used throughout the main tables

and figures. Transfer is evaluated separately on 18 test sets in 10 additional languages

from FLEURS \[Conneau et al., 2023\], Multilingual LibriSpeech (MLS) \[Pratap et al., 2020\],

Common Voice \[Ardila et al., 2020\], and GigaSpeech2 \[Yang et al., 2025\], and these scores

do not enter the English or Chinese macro averages. R2T2 uses only proprietary data for

SFT and GRPO, with none of the evaluation datasets included. However, the base model

may have encountered some of these datasets during pre-training. We compare R2T2 with

Commercial A, Commercial B, and AssemblyAI, as well as the open-source models Qwen3-

ASR-1.7B, X-ASR, Nemotron 3.5, Voxtral Realtime, and WhisperRT \[Shi et al., 2026, Guo,

2026, NVIDIA, 2026, Mistral AI, 2026a, Krichli et al., 2026\]. We distinguish incremental

audio processing from the policy for revising or committing output.

**C.2** **Cross-Language Recognition Results**

Table 8 reports recognition error for the 18 test sets in 10 languages absent from R2T2

post-training. Japanese, Korean, and Thai use CER, and the other languages use WER.

All R2T2 settings use the same checkpoint. Full context denotes decoding each complete

utterance once. Streaming columns specify the chunk duration and provisional-token budget

*U*. Scores are reported for each test set without hallucination filtering. The Average row

gives equal weight to each of the 18 test sets, combining their WER or CER percentages

rather than pooling edit counts.

![Table 8](assets/confucius4-r2t2-a-stable-prefix-streaming-asr-model-for-real-real-time-transcrip-47f7370a/table-08.png)

Table 8: Cross-language recognition error (%) for Qwen3-ASR-1.7B and R2T2. Japanese,

Korean, and Thai use CER; all other languages use WER.

## Footnotes

4We became aware of Hoang et al. \[2026\], which was released very recently, after our method was developed; the two lines of work were pursued independently.

*x∈N*(*t*)

*x*
