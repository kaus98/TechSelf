---
title: "LoopMax: Aggressive Speculative Decoding for Looped Transformers"
source: "Hugging Face Daily & Monthly Papers"
source_id: "huggingface-papers"
category: "paper"
url: "https://arxiv.org/pdf/2612.11533"
author: ""
published: "2026"
fetched_at: "2026-12-17T10:11:33+00:00"
tags: []
---

# LoopMax: Aggressive Speculative Decoding for Looped Transformers

_Original: https://arxiv.org/pdf/2612.11533_

**Haiquan Lu**1**Zigeng Chen**1**Xinchao Wang**1

§ Code: LoopMax Models: LoopMax

Looped Transformers achieve strong performance with compact parameter sizes by repeatedly applying a shared stack of Transformer blocks across recurrent depths. However, this recurrence incurs higher decoding latency than standard Transformer models of comparable parameter size. Speculative decoding can mitigate this bottleneck by using a fast draft model whose outputs are verified in parallel by the target LLM, but mismatches between draft predictions and the full-depth target can shorten the accepted prefix and limit speedups. In this paper, we introduce **LoopMax**, a new speculative decoding framework designed specifically for looped Transformers. Our core idea is to reuse the target model’s pretrained weights and finalloop prefix KV cache to draft multiple tokens in parallel at shallow depth. We also introduce speculative verification across recurrent depths in looped transformers, which allows the drafter to propose several blocks for a single full-depth verification pass and substantially increases the mean acceptance length. Across three looped transformers and seven benchmarks, LoopMax accelerates auto-regressive decoding by 9.9× on average, achieving 1.9× the speedup of DFlash and 2.8× that of LoopSpec. Its mean acceptance length exceeds 16 tokens, 2.8× and 3.5× those of DFlash and LoopSpec, respectively.

## 1. Introduction

Looped Transformers increase effective depth by repeatedly applying a shared stack of Transformer blocks (Geiping et al., 2025; Zhu et al., 2025; Prairie et al., 2026; Thinking Machines Lab, 2026). These models show that recurrent computation can strengthen reasoning while keeping parameter counts compact, which makes looping a way to scale

*Preprint. December 8, 2026.*

capability without scaling model size. This parameter efficiency, however, comes with substantial decoding overhead. Each new token must traverse the recurrent weights multiple times, and conventional implementations maintain separate key-value caches for each loop. Increasing recurrent depth therefore adds sequential computation and cache storage, limiting autoregressive throughput.

To mitigate these inefficiencies, a growing body of research has sought to enhance the inference efficiency of looped Transformers (Yang & Liu, 2026; Pappone et al., 2025; Mishra et al., 2026). A prominent direction in this space is speculative decoding. For example, pipelined methods (Ha & Kim, 2026; Cho et al., 2026; Liu et al., 2026; Zhu et al., 2026) draft each token from shallow loops and start the next token from that draft while deeper loops verify it in the same batched pass. Despite promising results, a central challenge persists: when the full-depth model accepts only a short prefix, its verification cost is amortized over too few tokens, limiting speedup.

This paper focuses on designing an aggressive speculative decoding method for looped Transformers. We identify three core factors for aggressive speculative decoding: a fast and inexpensive drafter, close alignment between the drafter and the target for high acceptance rates, and amortizing each full-depth verification over as many tokens as possible. Naturally, looped Transformers offer useful properties for all three. Shallow recurrent passes can serve as a fast drafter, reusing pretrained weights while avoiding most of the target’s recurrent computation. Meanwhile, the finalloop prefix KV cache can be reused for subsequent drafting, providing deeply processed context that helps align proposals with the target. Moreover, their multiple recurrent depths inherently support speculative verification: shallow depths can pre-verify drafts before a single full-depth verification.

Building on these insights, we propose LoopMax, a new speculative decoding framework designed specifically for looped Transformers. Our core idea is to reuse the target model’s pretrained weights and final-loop prefix KV cache to draft multiple tokens in parallel at shallow depth. The shared backbone lets a shallow drafter reuse pretrained transformations and deeply processed prefix memory, while learning only copied attention projections for bidirectional

![Figure 1](assets/loopmax-aggressive-speculative-decoding-for-looped-transformers-74ea8106/figure-01.png)

**Figure 1.* **LoopMax verifies several draft blocks with one full-depth pass.** (a) Tokens committed per full-depth target pass. τ is the mean acceptance length, averaged over three looped Transformers and seven benchmarks. When the shallow loops match the first k or more tokens of a draft block consecutively, LoopMax drafts another block and verifies in a single pass. (b) Speedup over autoregressive decoding on each target, averaged over the seven benchmarks.*

block prediction. We also introduce speculative verification across recurrent depths in looped Transformers, which allows the drafter to propose several blocks for a single full-depth verification pass and substantially increases the mean acceptance length. Shallow target loops first provide causal feedback: consecutive matches with their predictions signal that a draft is promising enough to extend. Under sampling, probabilistic acceptance tests provide this signal. Once extension stops, the target resumes from retained shallow states to verify multiple draft blocks in one pass through its remaining loops, with final acceptance determined by the full-depth target.

We evaluate LoopMax on Ouro-1.4B, Ouro-2.6B, and Huginn-3.5B across seven benchmarks on an NVIDIA H200. Under greedy decoding, LoopMax commits 16.3 tokens per full-depth pass on average and achieves a 9.9× mean speedup over autoregressive decoding. DFlash averages 5.34× with the same training data and draft block size. Under nucleus sampling (T = 1, p = 0.7), the mean speedup of LoopMax is 7.67×. Using shallow agreement to decide when to extend raises speedup from 9.05× with unconditional extension to 11.10×.

In conclusion, this work demonstrates that LoopMax can turn the recurrent structure of looped Transformers into an advantage for aggressive speculative decoding. By combining fast, well-aligned drafting with speculative verification, it amortizes full-depth target computation over longer accepted sequences.

## 2. Related Work

**Speculative decoding and shared-model drafting.** Early speculative decoding methods use a smaller model to propose token sequences that a larger target verifies in par-

allel (Leviathan et al., 2023; Chen et al., 2023). Self-speculative methods reduce the need for a separate draft network by reusing the target’s parameters and computation. Draft & Verify skips selected target layers, while SWIFT adapts layer skipping online without additional training (Zhang et al., 2024; Xia et al., 2025; Zhao et al., 2024). LayerSkip trains intermediate exits and reuses early-layer activations when the remaining layers verify draft tokens (Elhoushi et al., 2024). Kangaroo combines a shared shallow subnet with a lightweight adapter and confidence-based draft termination (Liu et al., 2024). LoopMax applies sharedmodel drafting to looped Transformers, whose common physical stack supports both shallow drafting and full-depth verification.

**Multi-token prediction and diffusion drafting.** Speculative decoding separates inexpensive candidate generation from verification by a target model. Medusa (Cai et al., 2024) and Multi-token prediction (Gloeckle et al., 2024) use multiple heads over a shared backbone for parallel proposals. EAGLE-3 conditions an autoregressive drafter on features from multiple target depths (Li et al., 2025). DFlash predicts masked blocks in one pass, whereas DSpark adds lightweight sequential dependencies and confidencescheduled verification to parallel drafting (Chen et al., 2026; Cheng et al., 2026; Feng et al., 2026; Huang et al., 2026). LoopMax combines block diffusion drafting with a frozen shared backbone, training only copied attention projections for bidirectional block prediction. Shallow draft passes read layer-aligned final-loop prefix KV caches, limiting additional parameters and recurrent computation.

**Looped Transformers.** Looped Transformers reuse parameters to increase effective depth, reducing stored weights while retaining the cost of repeated computation (Geiping

**LoopMax: Aggressive Speculative Decoding for Looped Transformers**

et al., 2025; Zhu et al., 2025). The architecture also appears in Nanbeige4.2-3B, Inkling 2 Mini, and GLM-5.4 (Nanbeige Lab et al., 2026; Thinking Machines Lab, 2026; Z.ai, 2026). LT2 reduces attention cost, while Think-at-Hard learns adaptive recurrent depth (Deng et al., 2026; Fu et al., 2026). SPEED, LoopSpec, and WaveFront pipeline speculative computation across execution depths (Hooper et al., 2023; Cho et al., 2026; Ha & Kim, 2026). LoopAhead uses early-loop features for causal drafting and intermediate feedback for scheduling; LoopFill augments shallow-loop proposals with retrieved suffixes (Liu et al., 2026; Zhu et al., 2026). LoopMax uses shallow causal loops to guide block extension, then continues retained states through the remaining loops for joint full-depth verification.

## 3. Preliminaries

### 3.1. Looped Transformers

A looped Transformer reuses a causal stack Fθ for R iterations. Let U be the prefix embeddings after an optional initial stack (the *prelude*). The hidden states evolve as

![Equation 1](assets/loopmax-aggressive-speculative-decoding-for-looped-transformers-74ea8106/eq-01.png)

Huginn samples an initial latent state at each position. At every loop, J projects the concatenation of the current state and the fixed prelude output U. A final stack (the *coda*) maps H(R)to the output head (Geiping et al., 2025). Ouro uses the repeated-stack special case. It omits the prelude and coda, initializes H(0)= U with the token embeddings, and sets J(H, U) = H, so each loop takes the preceding loop’s state as its sole input after initialization (Zhu et al., 2025). In both designs the weights are shared across loops, but each loop produces its own prefix keys and values.

### 3.2. Speculative Decoding and Parallel Drafting

In speculative decoding, a drafter proposes tokens y1:m and the causal target scores the block in parallel (Leviathan et al., 2023; Chen et al., 2023). A parallel drafter also predicts all m positions in one pass from the same prefix (Chen et al., 2026). Greedy verification keeps consecutive matches with the target’s argmax and emits the target’s choice at the first mismatch.

For stochastic decoding, we use modified rejection sampling (Leviathan et al., 2023; Chen et al., 2023). Let qi be the distribution that proposed yi and pi the target distribution given the prefix and y\<i, after any temperature Accept yi ∼qi with probability or nucleus filtering. min{1, pi(yi)/qi(yi)}. At the first rejection, discard the remaining draft and draw a replacement from

![Equation 5](assets/loopmax-aggressive-speculative-decoding-for-looped-transformers-74ea8106/eq-05.png)

Acceptance contributes mass min{pi(v), qi(v)} to each token v and replacement supplies the remainder, recovering pi(v) at every step. Under either decoding rule, if the whole block is accepted, the target supplies one additional token.

## 4. Method

LoopMax builds both stages of speculative decoding from the target’s own recurrence, since every loop applies the same weights. The drafter is a shallow pass of the target’s backbone that reads its final-loop key–value cache and proposes a whole block in parallel (Section 4.1). Speculative verification uses the target’s first loops to decide whether to draft another block, then resumes the remaining loops to verify all blocks in one pass (Section 4.2).

### 4.1. Shared-Backbone Drafting

**Drafting.** The target and the drafter share one backbone Fθ (Figure 2). The target applies it for R loops; the drafter applies it in a single shallow pass and shares the frozen embeddings, feed-forward layers, normalization layers, and output head. Only the attention projections are learned, starting from copies of the target’s attention. A backbone with a prelude and coda applies each once per draft call. A draft call therefore costs only a small fraction of a full target pass while making full use of the target’s pretrained weights.

At the start of a round, the target has cached x\<t and selected xt. This known token serves as the *anchor*. We place it at the start of a block and mask the next B −1 positions,

![Equation 2](assets/loopmax-aggressive-speculative-decoding-for-looped-transformers-74ea8106/eq-02.png)

`MASK MASK`

![Equation 3](assets/loopmax-aggressive-speculative-decoding-for-looped-transformers-74ea8106/eq-03.png)

At each recurrent layer, the drafter computes queries, keys, and values for zt. For the prefix, it reads the keys and values that the *same layer* produced on the target’s final loop R, so the drafter conditions on the most deeply processed context without recomputing it. Suppressing the layer index, block attention takes the form

![Equation 4](assets/loopmax-aggressive-speculative-decoding-for-looped-transformers-74ea8106/eq-04.png)

where brackets denote concatenation over token positions. Attention is bidirectional within the block, and every query can also read the prefix strictly before the anchor. DFlash uses the same mask and constructs its prefix keys and values by projecting fused target features (Chen et al., 2026). LoopMax reuses the keys and values already in the target cache. When present, the prelude and coda also read their corresponding prefix caches. The shared output head maps each mask position t + j to a proposal distribution for xt+j, yielding all 15 candidates in parallel when B = 16.

**LoopMax: Aggressive Speculative Decoding for Looped Transformers**

**(a) Target:** *𝑅*loops of *𝐹𝜃*over the prefix

**(b) Drafter:** one shallow pass of the *same 𝐹𝜃*

![Figure 2](assets/loopmax-aggressive-speculative-decoding-for-looped-transformers-74ea8106/figure-02.png)

**Figure 2.* **Overview of LoopMax.** (a) *Target*: R loops of the shared backbone Fθ over the prefix, caching keys and values per loop. (b) *Drafter*: one loop of the same frozen Fθ, with only attention trained. From xt and B −1 masks, it reuses the target’s final-loop cache KVR and predicts the whole block in parallel. (c) *Speculative verification*: shallow loops pre-verify each draft block to decide whether to keep drafting; the remaining loops then resume from the saved shallow states and verify all blocks in one full-depth pass.*

**Verifying.** To verify a single block, the full-depth target processes the anchor and the proposed tokens y1:B−1 in one causal pass. Its output at the anchor scores y1, and its output at yj scores yj+1. Greedy decoding keeps the longest matching prefix. For stochastic decoding, the target verifies each candidate against its proposal distribution by rejection sampling as in Section 3.2. The correction at the first rejection, or the bonus after a full match, becomes the next anchor. Speculative verification (Section 4.2) extends this procedure to several blocks before the full-depth decision.

**Training.** We run the frozen target once on each training sequence and sample up to 512 anchors from the response (Section A.1). All draft blocks share this target computation. Each block can read only the target cache before its own anchor, and the attention mask isolates blocks from one another. This matches inference, where the drafter sees only the cached prefix and its anchor, and lets us train several blocks in parallel without exposing any ground-truth continuation to the drafter.

For the jth mask after anchor t, let qt,j be the draft distribution and pt,j = pθ(· | x\<t+j) the target distribution given the true preceding tokens. We train the drafter both

to predict the observed token xt+j and to match the target’s full-vocabulary distribution at unit temperature. With mixing weight λ ∈\[0, 1\], the per-position loss is

![Equation 6](assets/loopmax-aggressive-speculative-decoding-for-looped-transformers-74ea8106/eq-06.png)

We set λ = 0.1 when training LoopMax. The L1 term measures the discrepancy that matters for speculative sampling. At a fixed history, half this distance is the probability of rejecting a proposal. Since an early rejection discards the rest of the block, we follow Chen et al. (2026) and take a weighted mean over valid mask positions with wj = exp(−(j −1)/γ), using γ = 7. Only masked tokens within the anchor’s response contribute to the loss.

### 4.2. Speculative Verification

Verifying each block as soon as it is drafted would run all R target loops for every draft call. Instead, the target first runs the anchor and candidates causally through only its first d \< R loops and applies its readout at depth d (Figure 2c). We use (d, R) = (1, 4) for Ouro and (8, 32) for Huginn. This shallow check decides whether another block is worth drafting: because the first d loops are part of the target’s

![Figure 3](assets/loopmax-aggressive-speculative-decoding-for-looped-transformers-74ea8106/figure-03.png)

layerwise keys and values of loops hidden states, are kept for the final verification.

**Extending a proposal.** consecutive matches with the shallow predictions. If the count reaches the extension threshold (k = 8 by default), we keep the matching prefix and use the shallow prediction at the first mismatch as the next anchor. A full match uses the shallow prediction after the block. The next draft reads final-loop keys and values for the committed prefix and depth-d keys and values for the tentative suffix preceding its new anchor. Otherwise, drafting stops and the whole block is passed to full-depth verification, which may still accept tokens that the shallow check rejected.

We gate extension on k consecutive matches for two reasons. First, the shallow check provides causal feedback on the draft: since the first d loops process the block causally, each match means that the target’s own partial computation agrees with the draft given all preceding tokens, so a long run of consecutive matches signals a path that is likely to survive full verification and is worth extending. Second, extension is itself speculative: if the full target rejects a token before an extended block, that block is discarded along with its draft call, shallow check, and cached states, which must be rolled back. Requiring k matches limits this overhead to paths with strong shallow support. A small k extends more often but incurs more rollback, whereas a large k rarely extends (Section 5.4).

Under sampling, the shallow check accepts draft token yi with probability

![Equation 7](assets/loopmax-aggressive-speculative-decoding-for-looped-transformers-74ea8106/eq-07.png)

where si is the shallow distribution, i.e., the rule of Section 3.2. Extension again requires the first k tokens to pass, and the correction or bonus token from this shallow test becomes the next anchor. These tests only decide what to draft next: final verification still checks each draft token against qi and each shallow anchor against si.

**Committing tokens.** When extension stops, the target resumes from the saved depth-d states and runs loops d + 1 through R over the whole sequence in one pass, so the first d loops are never recomputed. Causal attention ensures that appending tokens leaves the earlier states unchanged. Each extra block therefore costs a d-loop check rather than a separate pass through all R loops (Figure 3). The full-depth target then verifies the sequence as in Section 4.1, including any tokens supplied by the shallow readout. For sampling, it uses each token’s actual proposal distribution (qi or si). We keep the target cache through the accepted prefix, discard

**Figure 3.* **Target compute per round** on Ouro, shown for two blocks (a round can draft more). Verifying each block runs all R loops per block; speculative verification adds only a d-loop check per extra block.*

the entries of rejected positions, and use the full target’s correction or bonus as the next round’s anchor.

Suppose a round drafts n blocks **Amortized verification.** before extension stops. Verifying each block separately would run nR target loops. Speculative verification instead runs n shallow checks of d loops and one resumed pass of R −d loops, or nd + (R −d) loops in total, in addition to the n draft calls. During decoding, each loop processes only a short block and is largely memory-bound, so this count approximates the target cost. For two blocks, the target runs 5 instead of 8 loops on Ouro and 40 instead of 64 on Huginn, while all accepted tokens are still decided by the full-depth target. LoopMax is therefore lossless: its outputs follow the same distribution as decoding with the target alone, exactly matching it under greedy decoding.

## 5. Experiments

### 5.1. Experimental Setup

**Implementation Details.** We evaluate the effectiveness of our method on three representative looped transformers: Ouro-1.4B, Ouro-2.6B (Zhu et al., 2025), and Huginn-3.5B (Geiping et al., 2025). The drafter shares the target’s frozen backbone and learns only its own attention weights, initialized from the corresponding target weights. The drafter uses bidirectional attention within each 16-position block (one anchor and 15 mask tokens) and reads the per-layer prefix key–value caches from the target’s final recurrent step. Full training configurations are provided in the appendix. During inference, we apply speculative verification with shallow and final verification depths of (1, 4) for Ouro and (8, 32) for Huginn.

**Training Data.** We use prompts from Open-PerfectBlend (Labonne, 2024) and regenerate the responses with each target model, yielding approximately 1.4M training conversations per target.

**Evaluation Details.** We evaluate our method on seven benchmarks, spanning **Math** (GSM8K (Cobbe et al., 2021),

![Table 1](assets/loopmax-aggressive-speculative-decoding-for-looped-transformers-74ea8106/table-01.png)

**Table 1.* Decoding speedup over baselines and average acceptance length (τ) on Ouro and Huginn models, with a maximum of 2048 generated tokens. DFlash is implemented on the looped transformers and trained using the same dataset and training protocol as LoopMax.*

## MATH CODE REASONING

## CHAT Model Method

**GSM8K** **MATH-500** **AIME25** **HumanEval** **MBPP** **BBH** **MT-Bench** **Avg.**

![Equation 8](assets/loopmax-aggressive-speculative-decoding-for-looped-transformers-74ea8106/eq-08.png)

τ Speedup τ Speedup τ Speedup τ Speedup τ Speedup τ Speedup τ Speedup **Temperature = 0** Speedup

5.58× 4.81× 5.26× 5.30× 3.36× 4.33× 3.11× 3.59 4.53× DFlash 6.09 5.24 5.82 5.72 3.86 5.01 5.05 3.58× 3.47× 3.51× 3.72× 3.36× 3.47× 3.07× 3.16 3.45× Ouro-1.4B LoopSpec 3.62 3.58 3.62 3.86 3.54 3.58 3.57 **9.69**× **14.02** **8.30**× **11.78** **9.07**× **13.29** **13.33**× **23.57** **6.17**× **9.67**× **13.34** **5.76**× **7.03** **8.86**× **13.04** **8.26** LoopMax

5.31× 4.76× 5.04× 5.22× 3.64× 4.71× 3.29× 3.64 4.57× DFlash 5.87 5.10 5.56 5.74 3.99 5.21 5.01 3.41× 3.28× 3.41× 3.61× 3.41× 3.40× 3.16× 3.39 3.38× Ouro-2.6B LoopSpec 3.72 3.69 3.70 3.89 3.75 3.69 3.69 **10.10**× **15.68** **8.84**× **13.48** **9.50**× **14.57** **14.32**× **27.11** **7.05**× **10.08** **10.15**× **15.87** **5.60**× **6.97** **9.36**× **14.82** LoopMax

7.23× 8.15× 9.09× 8.53× 5.80× 5.50× 4.13× 4.63 6.92× DFlash 7.93 9.01 9.86 9.37 6.42 6.01 7.60 3.56× 3.52× 4.04× 4.37× 3.95× 3.08× 3.33× 5.71 3.69× Huginn-3.5B LoopSpec 6.39 6.85 7.43 7.36 6.69 6.12 6.65 **11.57**× **19.45** **13.50**× **27.66** **15.26**× **32.45** **15.19**× **31.18** **9.20**× **14.02** **8.94**× **15.01** **6.61**× **8.44** **11.47**× **21.17** LoopMax

![Equation 9](assets/loopmax-aggressive-speculative-decoding-for-looped-transformers-74ea8106/eq-09.png)

τ Speedup τ Speedup τ Speedup τ Speedup τ Speedup τ Speedup τ Speedup **Temperature = 1** Speedup

4.86× 4.25× 4.06× 4.62× 3.09× 4.24× 2.44× 2.89 3.94× DFlash 5.40 4.78 4.55 5.12 3.64 4.93 4.47 2.74× 2.69× 2.73× 2.94× 2.66× 2.52× 2.06× 2.83 2.62× Ouro-1.4B LoopSpec 3.47 3.46 3.53 3.76 3.45 3.30 3.40 **7.64**× **11.64** **6.91**× **10.70** **7.04**× **10.82** **9.83**× **17.26** **5.43**× **7.74**× **11.50** **4.33**× **5.87** **6.99**× **10.77** **7.63** LoopMax

4.50× 4.72× 4.59× 4.71× 3.54× 4.63× 2.93× 3.05 4.23× DFlash 4.90 5.13 5.06 5.14 3.75 4.89 4.56 3.34× 3.33× 3.33× 3.48× 3.30× 3.23× 2.95× 3.25 3.28× Ouro-2.6B LoopSpec 3.71 3.69 3.66 3.79 3.67 3.54 3.61 **8.08**× **11.49** **8.15**× **11.69** **8.62**× **12.62** **11.72**× **20.23** **6.74**× **9.25**× **13.30** **4.67**× **5.61** **8.18**× **12.02** **9.17** LoopMax

5.60× 5.20× 6.12× 6.47× 4.31× 4.52× 3.36× 3.82 5.08× DFlash 6.22 5.76 6.67 7.13 4.70 5.06 5.62 2.93× 2.95× 3.43× 4.03× 3.38× 2.81× 3.10× 5.61 3.23× Huginn-3.5B LoopSpec 5.48 6.01 6.57 6.87 5.83 5.92 6.04 **8.22**× **11.75** **9.03**× **13.40** **8.37**× **11.49** **10.44**× **13.96** **6.44**× **8.14**× **12.65** **4.27**× **5.13** **7.84**× **11.05** **8.96** LoopMax

MATH-500 (Lightman et al., 2023), and AIME 2025 (Mathematical Association of America, 2025)), **Code** (HumanEval (Chen et al., 2021) and MBPP (Austin et al., 2021)), **Reasoning** (BBH (Suzgun et al., 2022)), and **Chat** (MT-Bench (Zheng et al., 2023)). We measure decoding speedup over autoregressive decoding and report mean acceptance length (τ) for the block drafters. All efficiency evaluations are conducted on NVIDIA H200 GPUs.

**Baselines.** We compare LoopMax with vanilla autoregressive decoding (baseline), DFlash (Chen et al., 2026), and LoopSpec (Cho et al., 2026). For each target, we train a five-layer DFlash drafter on the same data as LoopMax.

### 5.2. Main Results

We compare LoopMax with DFlash and LoopSpec on three looped transformers at batch size 1, using the Transformers backend. Both LoopMax and DFlash propose 15 tokens per block (16 positions including the anchor). For Loop- Spec, we use proposal depths (1, 2) on both Ouro models, following Cho et al. (2026), and (4, 8) on Huginn.

As shown in Table 1, LoopMax achieves the highest speedup on every benchmark for all three targets at both temperatures. Under greedy decoding (temperature = 0), its speedup over autoregressive decoding averages 9.90× across the three targets and seven benchmarks. This is 1.85× the mean speedup of DFlash and 2.82× that of LoopSpec. Under nucleus sampling (temperature = 1, p = 0.7), LoopMax

achieves a mean speedup of 7.67×, or 1.74× and 2.52× the mean speedups of DFlash and LoopSpec, respectively. Notably, LoopMax achieves a substantially higher mean acceptance length than baselines at both temperatures. With speculative verification, this length can exceed the draft block size of 16 in many settings.

### 5.3. Serving Performance

In this section, we evaluate the serving performance of Loop- Max on Ouro-2.6B and Huginn-3.5B using SGLang on a single NVIDIA H200 GPU. We compare against autoregressive decoding and SGLang’s native DFlash implementation. For each workload, we set the maximum number of concurrent requests to 1, 2, 4, 8, or 16.

As shown in Table 2, LoopMax consistently provides speedups over concurrency levels ranging from 1 to 16, achieving up to a 10.1x speedup on Ouro-2.6B and 14.3x on Huginn-3.5B. These results demonstrate the practical value of our method in real-world serving scenarios, where it can substantially reduce serving cost.

### 5.4. Ablation Study

In this section, we study how the drafter’s prefix memory, parameterization, and recurrent depth affect draft performance. We then study the effectiveness of speculative verification and examine when to extend a draft and how many target steps to use for shallow verification.

![Table 2](assets/loopmax-aggressive-speculative-decoding-for-looped-transformers-74ea8106/table-02.png)

**Table 2.* Serving throughput (tok/s), speedup over AR, and average acceptance length τ on SGLang for Ouro-2.6B and Huginn-3.5B, using a single NVIDIA H200.*

Concurrency Avg. τ Task Method 1 2 4 8 16

**Ouro-2.6B**

AR 75 138 239 403 646 –

1039 1552 2296 DFlash 5.37 4.4× 4.5× 4.4× 3.9× 3.5×

MATH-500

561 981 1616 2555 3318 13.30 **LoopMax** 7.5× 7.1× 6.8× 6.3× 5.1×

AR 78 145 269 489 788 –

1170 1799 2720 DFlash 5.78 4.6× 4.5× 4.4× 3.7× 3.5×

HumanEval

783 1228 2102 3298 4284 21.19 **LoopMax** 10.1× 8.5× 7.8× 6.7× 5.4×

**Huginn-3.5B**

AR 30 54 97 156 223 –

203 389 572 811 914 DFlash 6.61 6.9× 7.2× 5.9× 5.2× 4.1×

MATH-500

276 524 786 983 1160 17.90 **LoopMax** 9.4× 9.7× 8.1× 6.3× 5.2×

AR –

884 1016 DFlash 7.43 7.9× 7.0× 6.1× 5.2× 4.2×

HumanEval

943 1207 1331 40.60 **LoopMax** 14.3× 10.7× 8.9× 7.1× 5.5×

5.4.1. PREFIX MEMORY DEPTH.

On Ouro-2.6B, we train two drafters conditioned on prefix keys and values from the first (R1) or final (R4) target step. As shown in Table 3, R4 improves speedup by 18.0–48.4% and mean acceptance length by 15.9–40.2% over R1 across all three benchmarks.

These gains suggest that final-loop memory provides more useful conditioning for shallow drafting. It exposes the drafter to prefix states refined by repeated target computation, while new tokens are proposed with fewer recurrent passes. Looped transformers naturally support this reuse through their shared physical stack: each draft layer reads the corresponding final-loop KV cache. This allows Loop- Max to combine shallow parallel prediction with deeply processed prefix context, helping amortize recurrent target computation over more accepted tokens.

5.4.2. DRAFTER PARAMETERIZATION.

We compare attention-only drafting with two LoRA variants (Hu et al., 2021) and a separate five-layer DFlash drafter. Full-LoRA adapts all attention and FFNs, whereas Attn. + LoRA trains copied attention weights and adds LoRA

**Table 3.* Effect of prefix memory depth on Ouro-2.6B. We report speedup and mean acceptance length τ using prefix memory from the first (R1) or final (R4) target step.*

MATH-500 HumanEval BBH Depth

τ τ τ Speedup Speedup Speedup

7.04× 12.14× 6.84× R1 9.82 23.39 11.32 **8.84**× **14.32**× **10.15**× **13.48** **27.11** **15.87** R4

to the FFNs. As shown in Table 4, attention-only drafting achieves the highest speedup on all three benchmarks. Adding FFN LoRA can slightly improve drafting acceptance length, while reducing speedup from 11.10× to 10.55×. The extra adapters add trainable parameters, and the lower speedup is consistent with additional drafting overhead off-setting this modest acceptance gain.

All shared-backbone variants also outperform the separate drafter in both speedup and acceptance length. This suggests that the target’s pretrained representations are already useful for parallel prediction once attention is adapted. We

![Table 4](assets/loopmax-aggressive-speculative-decoding-for-looped-transformers-74ea8106/table-03.png)

**Table 4.* Comparison of drafter parameterizations in terms of decoding speedup and mean acceptance length τ.*

MATH-500 HumanEval BBH Setting

τ τ τ Speedup Speedup Speedup

4.76× 5.22× 4.71× Separate model 5.10 5.74 5.21 7.38× 11.72 12.26× 21.85 8.71× Full-LoRA 13.89 8.42× 12.73 14.12× **27.59** 9.10× Attn. + LoRA 15.11 **8.84**× **13.48 14.32**× 27.11 **10.15**× **15.87** Attn. Only

5.4.3. DRAFTER RECURRENT DEPTH.

On Huginn-3.5B, we vary the number of passes through the drafter’s shared recurrent core before it predicts a block, comparing one, two, four, and eight passes (R1–R8) with shallow and final verification depths fixed at (8, 32). More passes can refine the drafted block, but every pass adds sequential computation to each draft call, so this ablation tests whether gains in acceptance length offset the additional drafting time.

As shown in Table 5, two passes achieve the highest speedup (11.47×). Compared with R1, R2 increases mean acceptance length by 51.3% (from 13.99 to 21.17) at 1.41× the drafting latency, improving speedup by 20.4%. R4 further raises τ to 38.45, but increases drafting latency by 1.59× relative to R2 (4.04 to 6.42 ms), reducing speedup to 10.74×. R8 adds only 5.2% to τ over R4 (40.45) while raising latency to 9.21 ms, giving the lowest speedup of all settings (9.32×), below even single-pass drafting.

![Figure 4](assets/loopmax-aggressive-speculative-decoding-for-looped-transformers-74ea8106/figure-04.png)

**Figure 4.* **Conditional acceptance by draft position for three drafter ablations.** (a) Prefix memory depth on Ouro-2.6B. (b) Drafter architecture: attention-only drafting, LoRA on all attention and FFN weights (Full-LoRA), trained attention with LoRA on the FFNs (Attn. + LoRA), and a separate five-layer drafter. (c) Number of loops through Huginn-3.5B’s shared recurrent core during drafting.*

These results show that a small amount of recurrence helps the Huginn drafter: a second pass refines the block pre-dictions enough to outweigh its cost. Beyond two passes, however, drafting latency keeps growing with depth while acceptance gains diminish and nearly saturate by R8. Because the drafter runs once for every proposed block, including each extension under speculative verification, this overhead is paid repeatedly within a single decoding step. We therefore use two core passes for the Huginn drafter.

**Table 5.* Effect of drafter recurrent depth on Huginn-3.5B. Latency (ms), speedup, and mean acceptance length τ are averaged across all benchmarks.*

Avg. τ Drafter Depth Latency Speedup

R1 2.86 9.53 13.99 R2 4.04 11.47 21.17

R4 6.42 10.74 38.45 R8 9.21 9.32 40.45

5.4.4. SPECULATIVE VERIFICATION.

Direct verification checks each draft block at full target depth. Ungated extension adds one block unconditionally, whereas our speculative verification extends repeatedly when the shallow verifier matches the first k draft tokens. As shown in Table 6, k = 8 improves speedup by 9.0–39.7% over direct verification across all three benchmarks. Ungated extension increases τ on all three benchmarks but reduces BBH speedup from 9.31× to 7.70×.

The gate uses consecutive prefix matches as a shallow causal signal to identify continuations worth extending. This screening can reduce computation spent extending unreliable paths, along with the discarded tokens and cache rollback when final verification rejects them. The permissive k = 4 gate yields the highest τ but is slower than k = 8

on every benchmark, consistent with overly aggressive extension adding overhead. With k = 8, gated extension is fastest on HumanEval and BBH and nearly matches k = 12 on MATH-500, supporting our default threshold.

**Table 6.* Effect of draft extension on decoding speedup and mean acceptance length (τ). For gated extension, k denotes the minimum matching prefix length (k = 8 by default).*

MATH-500 HumanEval BBH Setting

τ τ τ Speedup Speedup Speedup

7.36× 10.25× 9.31× Direct 9.23 12.10 10.08 7.85× 11.61× 7.70× Ungated 12.31 19.01 12.52 7.46× 11.81× 8.48× **15.99** **33.70** **17.11** Ours (k=4) 8.84× **14.32**× **10.15**× Ours (k=8) 13.48 27.11 15.87 **8.93**× 13.23× 9.84× Ours (k=12) 12.40 22.20 14.26

5.4.5. SHALLOW VERIFIER DEPTH.

We retain Huginn’s default 32 recurrent steps for final verification. Its original evaluation reports substantially weaker performance at very shallow recurrent depths (Geiping et al., 2025). This suggests that early predictions may provide less reliable guidance for draft extension, since agreement with a shallow verifier need not imply agreement with the fulldepth target. Deeper checks can improve this guidance but add sequential computation before each extension. We therefore fix the drafter at two loops and compare shallow verification depths R ∈{1, 4, 8, 16}.

As shown in Table 7, increasing shallow depth raises mean acceptance length on all three benchmarks. However, R = 16 yields longer accepted sequences but lower speedups than R = 8 in every case, showing that greater acceptance does not always compensate for deeper pre-verification. The R = 8 setting gives the highest mean speedup, leading on HumanEval and BBH while nearly

**LoopMax: Aggressive Speculative Decoding for Looped Transformers**

matching R = 4 on MATH-500. We therefore use R = 8 as the default to balance the quality of the extension signal against verification overhead.

**Table 7.* Effect of shallow verifier depth on Huginn-3.5B. We report speedup and mean acceptance length τ with shallow verification after R target steps and final verification at step 32.*

MATH-500 HumanEval BBH Depth

τ τ τ Speedup Speedup Speedup

10.21× 10.97× 8.75× R1 11.54 12.06 9.64 **13.61**× 12.34× 8.32× R4 20.66 23.10 10.66 13.50× **15.19**× **8.94**× R8 27.66 31.18 15.01 12.47× 13.48× 8.48× R16 30.98 39.60 18.59

## 6. Conclusion

We presented LoopMax, a new speculative decoding framework designed specifically for looped Transformers. Loop- Max drafts with a shallow pass of the target’s own backbone conditioned on its final-loop prefix memory, and uses the target’s first loops to decide when to extend a draft before verifying several blocks in a single full-depth pass. Across three looped Transformers and seven benchmarks, LoopMax achieves mean speedups of 9.90× under greedy decoding and 7.67× under nucleus sampling, outperforming DFlash and LoopSpec by 1.85× and 2.82×, and its gains carry over to SGLang serving with up to 16 concurrent requests.

## References

Austin, J., Odena, A., Nye, M., Bosma, M., Michalewski, H., Dohan, D., Jiang, E., Cai, C., Terry, M., Le, Q., and Sutton, C. Program synthesis with large language models. *arXiv preprint arXiv:2108.07732*, 2021.

Cai, T., Li, Y., Geng, Z., Peng, H., Lee, J. D., Chen, D., and Dao, T. Medusa: Simple LLM inference acceleration framework with multiple decoding heads. In *Proceedings* *of the 41st International Conference on Machine Learn-* *ing*, volume 235 of *Proceedings of Machine Learning* *Research*, pp. 5209–5235. PMLR, 2024.

Chen, C., Borgeaud, S., Irving, G., Lespiau, J.-B., Sifre, L., and Jumper, J. Accelerating large language model decoding with speculative sampling. arXiv preprint arXiv:2302.01318, 2023.

Chen, J., Liang, Y., and Liu, Z. DFlash: Block diffusion for flash speculative decoding. arXiv preprint arXiv:2602.06036, 2026.

Chen, M., Tworek, J., Jun, H., Yuan, Q., de Oliveira Pinto, H. P., Kaplan, J., Edwards, H., Burda, Y., Joseph, N., Brockman, G., Ray, A., Puri, R., Krueger, G., Petrov,

M., Khlaaf, H., Sastry, G., Mishkin, P., Chan, B., Gray,

S., Ryder, N., Pavlov, M., Power, A., Kaiser, L., Bavar-

ian, M., Winter, C., Tillet, P., Such, F. P., Cummings, D.,

Plappert, M., Chantzis, F., Barnes, E., Herbert-Voss, A.,

Guss, W. H., Nichol, A., Paino, A., Tezak, N., Tang,

J., Babuschkin, I., Balaji, S., Jain, S., Saunders, W.,

Hesse, C., Carr, A. N., Leike, J., Achiam, J., Misra,

V., Morikawa, E., Radford, A., Knight, M., Brundage,

M., Murati, M., Mayer, K., Welinder, P., McGrew, B.,

Amodei, D., McCandlish, S., Sutskever, I., and Zaremba,

W. Evaluating large language models trained on code.

*arXiv preprint arXiv:2107.03374*, 2021.

Cheng, X., Yu, X., Shao, C., Li, J., Xiong, Y., Qian, Y., Zhu, J., Ma, S., Zhang, X., Ye, J., Chen, Q., Deng, C., Yu, J., Dai, D., Zhang, Z., Wei, Y., Tan, Y., Yang, W., Xu, R., Wu, Y., Xu, Z., Wang, X., Chen, M., Tian, R., Bi, X., Hao, Z., Chen, S., Cao, H., Zhang, W., Xu, A., Zhang, H., Zhao, D., and Liang, W. DSpark: Confidencescheduled speculative decoding with semi-autoregressive generation. arXiv preprint arXiv:2607.05147, 2026.

Cho, S., Cui, L., Kim, S., Han, D., and Han, I. LoopSpec: Pipelined self-speculative decoding for looped transformers. arXiv preprint arXiv:2609.17184, 2026.

Cobbe, K., Kosaraju, V., Bavarian, M., Chen, M., Jun, H., Kaiser, L., Plappert, M., Tworek, J., Hilton, J., Nakano, R., Hesse, C., and Schulman, J. Training verifiers to solve math word problems. *arXiv preprint arXiv:2110.14168*, 2021.

Deng, C., Zhang, Y., Zhu, R.-J., Xu, Y., Liu, J., Ng, T. S. E., and Chen, H. LT2: Linear-time looped transformers. arXiv preprint arXiv:2605.20670, 2026.

Elhoushi, M., Shrivastava, A., Liskovich, D., Hosmer, B., Wasti, B., Lai, L., Mahmoud, A., Acun, B., Agarwal, S., Roman, A., Aly, A., Chen, B., and Wu, C.-J. Layer- Skip: Enabling early exit inference and self-speculative decoding. In *Proceedings of the 62nd Annual Meeting* *of the Association for Computational Linguistics (Vol-* *ume 1: Long Papers)*, pp. 12622–12642. Association for Computational Linguistics, 2024.

Feng, S., Chen, Z., Wang, S., Fang, G., and Wang, X. Mmflash: Faster speculative decoding for vision-language models. *arXiv preprint arXiv:2611.18482*, 2026.

Fu, T., You, Y., Chen, Z., Dai, G., Yang, H., and Wang, Y. Think-at-Hard: Dynamic looped transformers for improved reasoning. In *Proceedings of the 43rd Interna-* *tional Conference on Machine Learning*, volume 306 of *Proceedings of Machine Learning Research*, pp. 32129– 32154. PMLR, 2026.

**LoopMax: Aggressive Speculative Decoding for Looped Transformers**

Geiping, J., McLeish, S., Jain, N., Kirchenbauer, J., Singh, S., Bartoldson, B. R., Kailkhura, B., Bhatele, A., and Goldstein, T. Scaling up test-time compute with latent reasoning: A recurrent depth approach. *arXiv preprint* *arXiv:2502.05171*, 2025.

Gloeckle, F., Youbi Idrissi, B., Roziere, B., Lopez-Paz, D., and Synnaeve, G. Better & faster large language models via multi-token prediction. In *Proceedings of the 41st* *International Conference on Machine Learning*, volume 235 of *Proceedings of Machine Learning Research*, pp. 15706–15734. PMLR, 2024.

Ha, H. and Kim, J.-J. WaveFront decoding: Parallelized self-speculative decoding for looped language models. arXiv preprint arXiv:2609.23033, 2026.

Hooper, C., Kim, S., Mohammadzadeh, H., Genc, H., Keutzer, K., Gholami, A., and Shao, Y. S. SPEED: Speculative pipelined execution for efficient decoding. arXiv preprint arXiv:2310.12072, 2023.

Hu, E. J., Shen, Y., Wallis, P., Allen-Zhu, Z., Li, Y., Wang, S., Wang, L., and Chen, W. Lora: Low-rank adaptation of large language models. *arXiv preprint arXiv:2106.09685*, 2021.

Huang, J., Zhang, Y., Zhang, Q., Lin, H., Zhang, L., et al. Domino: Decoupling causal modeling from autoregressive drafting in speculative decoding. In *Proceedings of* *the 2026 Conference on Empirical Methods in Natural* *Language Processing*, pp. 23346–23356, 2026.

Labonne, M. Open-PerfectBlend. Hugging Face Datasets, 2024. URL `https://huggingface.co/` `datasets/mlabonne/open-perfectblend`.

Leviathan, Y., Kalman, M., and Matias, Y. Fast inference from transformers via speculative decoding. In *Proceed-* *ings of the 40th International Conference on Machine* *Learning*, volume 202 of *Proceedings of Machine Learn-* *ing Research*, pp. 19274–19286. PMLR, 2023.

Li, Y., Wei, F., Zhang, C., and Zhang, H. EAGLE-3: Scaling up inference acceleration of large language models via training-time test. arXiv preprint arXiv:2503.01840, 2025.

Lightman, H., Kosaraju, V., Burda, Y., Edwards, H., Baker, B., Lee, T., Leike, J., Schulman, J., Sutskever, I., and Cobbe, K. Let’s verify step by step. *arXiv preprint* *arXiv:2305.20050*, 2023.

Liu, F., Tang, Y., Liu, Z., Ni, Y., Tang, D., Han, K., and Wang, Y. Kangaroo: Lossless self-speculative decoding for accelerating LLMs via double early exiting. In *Advances in Neural Information Processing Systems*, volume 37, 2024.

Liu, Z., Xue, N., Bao, R., Xu, Y., Cao, X., Yao, J., and Chen, Z. LoopAhead: Speculating ahead for faster decoding in looped language models. arXiv preprint arXiv:2610.21594, 2026.

Mathematical Association of America. 2025 American Invitational Mathematics Examination (AIME I and AIME II). American Mathematics Competitions, 2025.

Mishra, A., Padrés Masdemont, A., Conchello Vendrell, V., Ros Giralt, J., Behboodi, A., and Massoli, F. V. Enabling dynamic computation in looped LMs, 2026.

Nanbeige Lab, Yang, C., Huang, C., Lan, F., Chen, H., Zhou, H., Song, H., Cao, J., Zhu, J., Niu, J., Wang, K., Huang, L., Liang, Q., Le, R., Feng, R., Sun, S., Gu, T., Zhang, T., Luo, T., Song, Y., Xing, Y., Wen, Y., Xu, Z., Chen, Z., and Li, Z. Nanbeige4.2-3B: Unlocking agentic capabilities in a compact model. arXiv preprint arXiv:2607.22083, 2026.

Pappone, F., Crisostomi, D., and Rodolà, E. Two-scale latent dynamics for recurrent-depth transformers, 2025.

Prairie, H., Novack, Z., Berg-Kirkpatrick, T., and Fu, D. Y. Parcae: Scaling laws for stable looped language models, 2026.

Suzgun, M., Scales, N., Schärli, N., Gehrmann, S., Tay, Y., Chung, H. W., Chowdhery, A., Le, Q. V., Chi, E. H., Zhou, D., and Wei, J. Challenging BIG-Bench tasks and whether chain-of-thought can solve them. *arXiv preprint* *arXiv:2210.09261*, 2022.

Thinking Machines Lab. Introducing Inkling Mini. Technical blog, November 2026. URL `https://thinkingmachines.ai/news/` inkling-2-mini/.

Xia, H., Li, Y., Zhang, J., Du, C., and Li, W. SWIFT: On-the-fly self-speculative decoding for LLM inference acceleration. In *The Thirteenth International Conference* *on Learning Representations*, 2025.

Yang, W. and Liu, S. FlashLoop: Fast and memory-efficient looped transformers via lazy updates, 2026.

Z.ai. GLM-5.4: Toward generalized coding with our first loop transformer. Technical blog, November 2026. URL `https://z.ai/blog/glm-5.4`.

Zhang, J., Wang, J., Li, H., Shou, L., Chen, K., Chen, G., and Mehrotra, S. Draft & verify: Lossless large language model acceleration via self-speculative decoding. In *Pro-* *ceedings of the 62nd Annual Meeting of the Association* *for Computational Linguistics (Volume 1: Long Papers)*, pp. 11263–11282. Association for Computational Linguistics, 2024.

**LoopMax: Aggressive Speculative Decoding for Looped Transformers**

Zhao, Y., Xie, Z., Liang, C., Zhuang, C., and Gu, J. Lookahead: An inference acceleration framework for large language model with lossless generation accuracy. In *Proceedings of the 30th ACM SIGKDD Conference on* *Knowledge Discovery and Data Mining*, pp. 6344–6355, 2024.

Zheng, L., Chiang, W.-L., Sheng, Y., Zhuang, S., Wu, Z., Zhuang, Y., Lin, Z., Li, Z., Li, D., Xing, E. P., Zhang, H., Gonzalez, J. E., and Stoica, I. Judging LLM-as-a- Judge with MT-Bench and Chatbot Arena. *arXiv preprint* *arXiv:2306.05685*, 2023.

Zhu, R.-J., Wang, Z., Hua, K., Zhang, T., Li, Z., Que, H., Wei, B., Wen, Z., Yin, F., Xing, H., Li, L., Shi, J., Ma, K., Li, S., Kergan, T., Smith, A., Qu, X., Hui, M., Wu, B., Min, Q., Huang, H., Zhou, X., Ye, W., Liu, J., Yang, J., Shi, Y., Lin, C., Zhao, E., Cai, T., Zhang, G., Huang, W., Bengio, Y., and Eshraghian, J. Scaling latent reasoning via looped language models. arXiv preprint arXiv:2510.25741, 2025.

Zhu, S., Huang, S., Zhao, Y., and You, J. Loopfill: Pipelined multi-token speculative decoding for looped transformers. *arXiv preprint arXiv:2611.19649*, 2026.

**LoopMax: Aggressive Speculative Decoding for Looped Transformers**

## A. Appendix

**A.1. Training Details**

Each target regenerates the assistant replies to Open-PerfectBlend prompts (Labonne, 2024). We apply its chat template,

keep the first 4,096 tokens of each conversation, and uniformly sample up to 512 distinct anchors from assistant turns.

Each anchor is followed by 15 mask tokens, with supervision limited to its turn. One full-depth target pass supplies the

prefix cache and soft labels for all blocks. We combine token cross-entropy (weight 0.1) with the full-vocabulary L1

distance between draft and target probabilities at unit temperature (weight 0.9). Mask j receives weight exp(−(j −1)/7)

![Equation 10](assets/loopmax-aggressive-speculative-decoding-for-looped-transformers-74ea8106/eq-10.png)

After holding out 1% for validation, one epoch over approximately 1.4 million training conversations per target yields

roughly 21.7k optimizer updates at a global batch size of 64. We use AdamW (β1 = 0.9, β2 = 0.999, ϵ = 10−8) with

weight decay 0.01 and clip the gradient norm at 1.0. The learning rate warms up linearly to 10−4over the first 3% of

updates, then follows a cosine decay. We train in BF16 with FP32 master weights. With one conversation per GPU per

microbatch, we accumulate eight steps on eight NVIDIA H200 GPUs. The five-layer DFlash baseline uses the same data

and schedule with position-weighted cross-entropy alone (Chen et al., 2026).

*Table 8.* Recurrent depth and trainable parameter counts for the three drafters.

Target model Target loops Draft loops Trainable parameters

Ouro-1.4B 402.7M

Ouro-2.6B 805.3M

Huginn-3.5B 892.2M

Only the copied attention projections and Huginn’s query and key biases are trainable (Table 8). The Ouro drafters traverse

their 24-layer (1.4B) or 48-layer (2.6B) stack once, reading each layer’s prefix cache from the fourth target pass (Zhu et al.,

2025). For Huginn-3.5B (Huginn-0125), the drafter runs the two-layer prelude once, the shared four-layer core twice, and

the two-layer coda once (Geiping et al., 2025). Both core passes read the same prefix cache from target pass 32. The prelude

and coda use their corresponding caches, and the target and drafter share the same position-specific initial state (seed 0).

## Footnotes

1National University of Singapore. Correspondence to: Xinchao Wang \<xinchao@nus.edu.sg\>.
