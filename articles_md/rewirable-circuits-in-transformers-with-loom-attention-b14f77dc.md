---
title: "Rewirable Circuits in Transformers with Loom Attention"
source: "Hugging Face Daily & Monthly Papers"
source_id: "huggingface-papers"
category: "paper"
url: "https://arxiv.org/pdf/2611.30634"
author: ""
published: "2026"
fetched_at: "2026-12-17T10:25:00+00:00"
tags: []
---

# Rewirable Circuits in Transformers with Loom Attention

_Original: https://arxiv.org/pdf/2611.30634_

![Figure 1](assets/rewirable-circuits-in-transformers-with-loom-attention-b14f77dc/figure-01.png)

tention over a per-token matrix memory, which stores the compressed head outputs and serves as a second residual stream. This yields Loom- Former, a dual-stream architecture that splits control and content between the vector and matrix streams. Across model sizes and training token budgets in language modeling and downstream tasks, LoomFormer matches Transformers trained with over 3× compute and recent residual-stream baselines (HC/mHC, MUDDFormer, AttnRes) trained with~1.7–2.8×. For example, trained on the same 300B tokens with only 2% extra FLOPs, LoomPythia-2.8B achieves~1.6× the average downstream gain of mHC-Pythia-2.8B over Pythia-2.8B, and matches (0-shot) or surpasses (5-shot) Pythia-12B.

## 1. Introduction

*“\[T\]he Analytical Engine weaves algebraical patterns* *just as the Jacquard-loom weaves flowers and leaves.”* — Ada Lovelace (1843)

Transformers solve tasks by composing attention heads across layers into circuits (Elhage et al., 2020; Olsson et al., 2022; Wang et al., 2023; Merullo et al., 2024): an earlier head writes a feature into a subspace of the residual stream, and a later head reads from that subspace into its query, key or value. Induction heads, for example, read the output of a previous-token head through their keys (K-composition) (Olsson et al., 2022).

The composition between two heads, however, is determined by the product of their output and input projections, a *virtual* *weight* that does not change after training (Elhage et al.,

**Figure 1.* Conceptual sketch of loom attention. At each token, each head chooses which slots of that token’s matrix memory M to read and write (i.e., vertical attention, every head does both; only one is shown per layer) and which tokens to attend to (horizontal attention), so a different circuit is woven for each token.*

![Figure 2](assets/rewirable-circuits-in-transformers-with-loom-attention-b14f77dc/figure-02.png)

**Figure 2.* Downstream accuracy averaged over 10 tasks.*

2020). Attention makes the *horizontal* flow of information across tokens input-dependent: a head chooses *which tokens* to attend to. In contrast, the *vertical* flow across layers is fixed: a head cannot choose *which heads* to read from. A model that needs different circuits for different inputs therefore keeps all of them wired at once, lets them compete for the residual stream, and can gate them only indirectly, e.g., by sending a head’s attention to a sink token (Xiao et al., 2024b). We ask whether the wiring itself can be chosen per token, i.e., whether circuits can be made *rewirable*.

Recent work has enriched the vertical flow. DenseFormer lets a layer aggregate the outputs of all earlier layers (Pagliardini et al., 2024); MUDDFormer (Xiao et al., 2025), Deep-

**Rewirable Circuits in Transformers with Loom Attention**

CrossAttention (Heddes et al., 2025) and Attention Residuals (AttnRes) (Kimi Team, 2026a) turn this aggregation into input-dependent depth-wise attention (separate per query, key and value in the first two); and Hyper-Connections (HC) (Zhu et al., 2025) and its manifold-constrained variant mHC (Xie et al., 2026) maintain several residual streams with learnable or dynamic mixing. In all of them, however, the vertical channel meets horizontal attention only through the hidden state of a layer, in which the outputs of all heads have already been summed and mixed together: a head can neither single out a particular earlier head nor be singled out by a later one. The vertical and horizontal flows run side by side, never woven together.

To make circuits rewirable, we propose *loom attention*, in which a head chooses which earlier heads to read from just as it chooses which tokens to attend to. By attending vertically over the outputs of these heads at the same token, the head obtains its query, key and value to perform the standard horizontal attention over tokens, and its output is in turn attended to vertically by later heads. Vertical and horizontal attention are thus interwoven, each feeding the other at every head, like the warp and weft of a loom (Figure 1).

Naive vertical attention over the outputs of all earlier heads is, however, expensive. We therefore instantiate it with normalized and gated linear attention over a per-token matrix memory, which stores the compressed head outputs and serves as a second residual stream. We call the resulting dual-stream architecture *LoomFormer*, after the Jacquard drawloom—a loom in which a separate stored pattern selects which warp threads to lift at each pick, rather than repeating one fixed pattern. Here the ordinary vector stream plays the pattern, carrying control—which memory slots each head writes and reads (weaving a different circuit per token) as well as which tokens to attend to—while the matrix stream carries the content moved across tokens. The two streams are coupled through attention outputs and FFN writes.

Extensive experiments on language modeling and down-stream tasks across model sizes and training token budgets show that LoomFormer adds only 2.0–3.7% FLOPs while matching Transformers trained with over 3× compute and recent residual-stream baselines (HC/mHC, MUDDFormer, AttnRes) trained with~1.7–2.8×. For example, trained on the same 300B tokens, LoomPythia-2.8B achieves~1.6× the average downstream gain of mHC-Pythia-2.8B over Pythia- 2.8B, and matches (0-shot) or surpasses (5-shot) Pythia- 12B (Figure 2). We also analyze the trained 2.8B models to understand how and why LoomFormer works—e.g., by rewiring head outputs to inputs per token, it keeps over three times as many deep-layer heads off attention sinks as Pythia and mHC.

## 2. Rewirable Circuits

Attention heads commu- **Writers, readers and circuits.** nicate through the residual stream (Elhage et al., 2020). Consider a Transformer with L layers of n heads of dim d, and model dim D = nd. We call the output of a head a *writer* and each of its inputs (query, key and value) a *reader*, so a head has one writer and three readers. Writer Wi adds its output oi ∈Rdto the residual stream through its block ∈Rd×Dof the output projection, and reader Rj of a later head reads the stream through its input projection (), so W reaches R through the *virtual weight* : the two communicate only if Wi writes into a subspace that Rj reads. Heads composed in this way form *circuits* whose nodes are the writers and readers.

![Equation 1](assets/rewirable-circuits-in-transformers-with-loom-attention-b14f77dc/eq-01.png)

![Equation 2](assets/rewirable-circuits-in-transformers-with-loom-attention-b14f77dc/eq-02.png)

![Equation 3](assets/rewirable-circuits-in-transformers-with-loom-attention-b14f77dc/eq-03.png)

A task may need different circuits at different tokens, i.e., different pairs of writers and readers to be connected (Figure 3). To describe how the wiring can change, we give it a dynamic part besides the static virtual weights: at a token, reader Rj receives

![Equation 4](assets/rewirable-circuits-in-transformers-with-loom-attention-b14f77dc/eq-04.png)

where the per-token scalars cij form the *wiring matrix* C ∈ Rw×rfrom the w earlier writers to the r readers of one layer, and cij¯Cij is the *effective wiring* from Wi to Rj. The two are connected at the token if their effective wiring is nonzero.1A *wiring pattern* P ⊆\[w\] × \[r\] is a set of writerreader pairs, realized when each reader in P is connected to exactly its writers in P.

**Definition 2.1.** An architecture with fixed virtual weights is *rewirable w.r.t.* a set of wiring patterns if every pattern in the set is realized by some wiring matrix C that it admits at a token.

In a Transformer, pre-LN **Transformers are node-gated.** only rescales all writers of a token by a common factor (Theorem A.1 in Section A.1). Within a token, nodes can thus only be gated through whole heads: a head that attends to a sink token (Xiao et al., 2024b) outputs nearly nothing, turning off both its writer and, since what its readers receive has no effect, its readers.

**Definition 2.2.** An architecture is *node-gated* if, at every token, its wiring matrix has the form

![Equation 5](assets/rewirable-circuits-in-transformers-with-loom-attention-b14f77dc/eq-05.png)

with gate vectors g ∈Rwand g′∈Rrwhose nonzero entries mark the writers and readers that are on.

**Rewirable Circuits in Transformers with Loom Attention**

![Figure 3](assets/rewirable-circuits-in-transformers-with-loom-attention-b14f77dc/figure-03.png)

**Figure 3.* Effective wiring for three wiring patterns. Transformers (top two rows) can only gate whole heads, i.e., rows and columns, on and off, so they connect only rectangles within the fixed support of their virtual weights. LoomFormer (bottom row) connects exactly the required pairs.*

We call the rank of C the *wiring rank*; a node-gated architecture has wiring rank at most one, so existing connections can be gated on and off, but not rewired.

**Proposition 2.3.** *A Transformer with pre-LN is node-gated:* *at any token, it connects precisely the pairs with*¯Cij ̸= 0 *whose writer and reader are both on, a rectangle within the* *fixed support of the virtual weights.*

Gating a writer or a reader acts on its whole row or column of C, so a wiring pattern is realized only if it is such a rectangle, as in the first column of Figure 3; other patterns fail in one of two ways. With *dense* virtual weights, where heads share subspaces, every pair can be connected, but a non-rectangular pattern such as {W1 →R1, W3 →R3} (last column) also connects W1 →R3 and W3 →R1: the two circuits *interfere*. With *sparse* virtual weights, where groups of heads use separate subspaces, circuits in different groups do not interfere, but pairs across groups such as W3 →R2 (second column) are *unreachable*.

Can a node-gated **The price of rewiring by node gating.** architecture overcome this by spending more heads? Suppose the role of each of r ≥2 readers may be played by several heads, gated on and off per token, and at every token each reader must receive exactly one of w writers, chosen independently of the other readers; the last pattern in Figure 3 is the smallest instance. Let N(w, t) denote the minimum size of a ground set carrying a t-cover-free family of w sets, i.e., w sets none of which is covered by the union of t others (Kautz & Singleton, 1964).

**Theorem 2.4.** *To realize all such wiring patterns, a node-* *gated architecture needs at least* N(w, r −1) *heads per* *reader, and this number suffices, where* N(w, 1) ≈log2 w*,* N(w, t) = Ω(t2log w/ log t) *for* 2 ≤t ≤√w *and* N(w, t) = Θ(w) *for* t \>√w*.*

Intuitively, a head receives every writer that is on and has a nonzero virtual weight to it, so a reader must hold in reserve a head that sees its chosen writer and none of the up to r −1 writers chosen by the other readers (Theorem A.2 in Section A.2; bounds in Section A.3). With the r = 3n readers of a layer choosing among its w = nl earlier writers, r −1 \>√w whenever l ≤9n −6, so at practical sizes node gating needs Θ(w) heads per reader.

**Naive loom attention makes Transformers rewirable.** To rewire with one head per reader, the wiring matrix must be chosen entry by entry at each token. The most direct way is to let every reader attend over the outputs of all earlier heads of the same token, with attention weights generated from the token itself:

(3) α·j(x) = softmax(xWα iαij(x) oi, j),

uj =P

∈RD×nlfor a reader in layer l, which has where Wα j nl earlier writers. We call this *naive loom attention*: its virtual weights are identities and all the wiring is left to C = \[αij\], unlike a Transformer, which wires heads through fixed virtual weights and only gates them through a rankone C. With one head per reader, it is rewirable w.r.t. all wiring patterns (cf. Figure 3, bottom row), but expensive: over the 3n readers of all L layers, generating the attention weights takes about3

2n2L2D parameters and multiply-adds per token, growing quadratically in the total number of heads nL and rivaling the whole model at practical sizes (Section A.4).

## 3. Method

### 3.1. From Naive to Affordable Loom Attention

As linear attention compresses a growing key-value cache into a fixed-size state (Katharopoulos et al., 2020; Schlag et al., 2021), we compress the head outputs of each token along depth into a matrix memory M ∈Rdk×dof dk slots of width d. Writer Wi writes its output to M with a key i∈Rdk, and reader Rj reads with a query qm j∈Rdk, so km a reader attends over dk slots instead of all earlier writers, at a cost independent of depth. Since M accumulates writes layer by layer, it is a second residual stream, the *matrix* *stream*, besides the original *vector stream* (Figure 4 left).

We call the interface through which a head reads from or writes to a stream a *port*. The two streams have dual ports:

vector stream: uj = xWs ∆x = oiWO j, (4) matrix stream: uj = qm ∆M = km i⊗oi jM,

**Rewirable Circuits in Transformers with Loom Attention**

logits

Δx

## FFN Sub-layer

UnEmb

Split

FFNM

FFNx

FFN

PreLN

x

ΔM Δx

## LoomMHA Sub-layer

Loom

MHA

MWattn WO

Norm

PreLN

## LoomFormer

Attention (strictly causal)

## Block

n

FFN

PreLN

MRQ MRV

WQ MRK WK

xr xr xr

Loom

xr

MHA

WR1

PreLN

emb

Emb

ΔM

**MWrite**signature and module

MWffn

ΔM xw→km

o

xw

WW1

o ΔM

km

Norm

WW

WW

g

xw

x

xw

x

**MRead**signature and module

@

MRO

M xr→qm

u

xr

u

M

MatMul

xw

qm

MNorm

WW1

MShift

Norm

WR

WR

WR

g

ḡ

![Figure 4](assets/rewirable-circuits-in-transformers-with-loom-attention-b14f77dc/figure-04.png)

**Figure 4.* LoomFormer architecture: the model (left), the LoomMHA and FFN sub-layers of a block (middle), and the MRead (MR) and MWrite (MW) modules (right). Vertical attention: reads from M are in red and writes to M in blue.*

where km i)⊤oi is the outer product. Data and i⊗oi = (km ports swap shapes: a port shrinks from a D × d matrix to a vector of length dk, small enough to be generated per token from the vector stream, which we keep as the *control path*.

### 3.2. Architecture

LoomFormer keeps the backbone of the Transformer block and changes how sub-layers interface with the two streams: the vector stream carries control, i.e., where to attend and how to wire, and the matrix stream carries the content that is moved (Figure 4). We describe the architecture bottom up, from ports to sub-layers to the model (pseudocode in Section C), with x denoting a sub-layer’s pre-LN input.

MRead and MWrite realize the **MRead and MWrite.** matrix-stream ports of Eq. (4). MRead(M, x, xr) generates a query qm∈Rdkto read u ∈Rdfrom M, where xr= 1) ∈RDr with W R ∈RD×Dr(Dr ≪D) GELU(xWR is a low-rank feature shared by all MRead modules of a sub-layer to keep port generation cheap:

qm= Norm(xrWR 2) ⊙σ(xW R g) + ¯q ⊙σ(xW R ¯g)

(5) u = qmM

Here xris projected by WR 2∈RDr×dk, normalized with RMSNorm and gated to get a dynamic query, which is summed with a static query ¯q (also gated) to obtain qm∈

Rdk. The two scalar gates are computed from x by project- ¯g∈RD×1 and then applying ing to scalars with WR g, W R sigmoid. Similarly, with a shared xw= GELU(xWW 1) ∈ RDr, MWrite(o, x, xw) generates a key km∈Rdkand writes a vector o ∈Rdinto M as their outer product:

![Equation 6](assets/rewirable-circuits-in-transformers-with-loom-attention-b14f77dc/eq-06.png)

Normalization and gating separate a port’s direction from its magnitude: the normalized vector selects which slots to read or write, and the gate alone sets how much.

To access the previous token’s memory with- **LoomMHA.** out horizontal attention, MShift first mixes M\[t\] with M\[t−1\] g) ∈Rdk (W S via a per-slot gate z\[t\] = σ(x\[t\]WS ∈ RD×dk), and MNorm RMS-normalizes the matrix intof M\[t\]. Each head then reads four vectors fromf M with separate MRead modules: query, key, value and output bypass om:

   z\[t\] ⊙M\[t−1\] + (1 −z\[t\]) ⊙M\[t\] M\[t\] = MNorm f

˜q,˜k, v, om= MReadQ,K,V,O(f M, x, xr)

(7)

q, k = RoPE(xWQ,K) ∥(˜q,˜k)

where WQ, WK∈RD×d/4project x to d/4 dimensions, to which rotary position embedding (RoPE) (Su et al., 2024)

**Rewirable Circuits in Transformers with Loom Attention**

is applied; the results are concatenated (∥) with ˜q and˜k read from M. The value is read from M alone: the vector stream supplies only ports and RoPE queries/keys for slot and token routing, while all content moved by attention comes from M. Unlike MHA, LoomMHA has two outputs: the projected head outputs for the vector stream, and the writes of all heads i ∈{1, . . . , n} summed into ∆M:

oi = om i+ Attention(qi, ki, vi)

∆M =Pn i=1MWritei(Norm(oi), x, xw)

(8) Concatn i=1\[oi\]W O, ∆M    LoomMHA(x, M) =

where qi, ki, vi, om are given by Eq. (7) for head i, and i Attention is scaled dot-product attention over tokens with a strictly causal mask that excludes the current token: a token’s own content reaches the head’s output through the bypass om iinstead. LoomMHA is where vertical and horizontal attention are interwoven: the vertical reads from M feed the horizontal attention of head i, and its output oi is written back to M for later layers.

The feed-forward network (FFN) sub- **FFN with MWrite.** layer reads only x and, like LoomMHA, returns a pair (FFNx(x), ∆M), where FFNx is a standard FFN module. A second, smaller FFNM computes the values to write, which are split into n head-sized vectors (spliti) and written to M with the sub-layer’s MWrite modules. This write is the only channel through which content of the vector stream enters M, since attention moves only content read from M.

![Equation 8](assets/rewirable-circuits-in-transformers-with-loom-attention-b14f77dc/eq-08.png)

The embedding initializes both residual **LoomFormer.** streams; M0 is written from the embedding x0 in the same way as the FFN writes:

![Equation 9](assets/rewirable-circuits-in-transformers-with-loom-attention-b14f77dc/eq-09.png)

where WE∈RD×Dis a value projection and xw = 1). Each block l then applies the two sub- GELU(x0WW layers with pre-LN, updating both streams residually (pairs are added element-wise):

0

![Equation 10](assets/rewirable-circuits-in-transformers-with-loom-attention-b14f77dc/eq-10.png)

for l = 0, . . . , L−1. Finally, xL is normalized and projected to produce the final output. As ML is not used, the last block does not write to M. We typically set dk = 2n slots (so M has size 2D) and Dr = ndk/2 = n2(a 2× compression bottleneck relative to ndk), matching the Transformer’s parameter budget by adjusting FFN widths at an approximately 2:1 ratio between FFNx and the FFNM write branch.

### 3.3. Rewiring Capacity

On the matrix stream without MShift, reader Rj receives

by Eq. (4). The matrix stream thus keeps the division of roles of naive loom attention: its virtual weights are identities, and its wiring matrix is C = KQ⊤, of rank at most dk, where the rows of K and Q are the keys km iof the writers and the queries qm jof the readers.

![Equation 7](assets/rewirable-circuits-in-transformers-with-loom-attention-b14f77dc/eq-07.png)

**Proposition 3.1.** *(i) With ports fixed to* (K, Q)*, Loom-* *Former is a standard Transformer* TfmK,Q *with residual* *stream* (x, vec(M)) ∈RD+dkd*, whose virtual weights ab-* *sorb* KQ⊤*, hence node-gated. (ii) With ports generated per* *token, LoomFormer is rewirable with one head per reader* *w.r.t. the wiring patterns with at most* dk *writers, whatever* *the total number of writers* w*.*

In (ii), only the writers in the pattern are on, each taking a slot through a one-hot key while each reader’s query selects the slots of its writers (Section A.6). The N(w, r −1) heads per reader that node gating needs (Theorem 2.4) are thus replaced by a per-token assignment of dk slots; when more than dk writers are on, slots are shared and writers interfere, as in linear attention. By (i), this rewiring capacity comes from generating ports per token, not from the matrix memory itself. Together, (i) and (ii) give a model-level view of LoomFormer’s expressiveness: within each token, Loom- Former wires heads as TfmK(x),Q(x), selecting per token one Transformer from the continuum {TfmK,Q} much as a mixture of experts selects experts (Fedus et al., 2022), except that the experts are wirings, share all other weights, and cost only dk numbers per port to select.

## 4. Connections to Prior Work

Table 1 compares LoomFormer with residual-stream mechanisms (derivations in Section A.7; extended related work in Section B). In DenseFormer (Pagliardini et al., 2024), HC (Zhu et al., 2025), mHC (Xie et al., 2026), AttnRes (Kimi Team, 2026a) and MUDDFormer (Xiao et al., 2025), the ports are shared by all heads of a layer: apart from node gating and the fixed projections, their wiring depends on a writer only through its layer and on a reader only through its layer (and Q/K/V input in MUDDFormer). Their wiring rank is therefore 1, or 3 in MUDDFormer, one per Q/K/V input, whereas LoomFormer generates its ports per head and per token and reaches min(dk, 3n), i.e., 2n by default, with a smaller state than HC (2D + D against 4D).

Linear attention (Katharopoulos et al., **Linear attention.** 2020; Schlag et al., 2021) and its gated and delta-rule variants (Dao & Gu, 2024; Yang et al., 2024a;b; 2025; Peng et al., 2024) also read and write a fixed-size matrix state per head with keys and queries from the vector stream, but

![Table 1](assets/rewirable-circuits-in-transformers-with-loom-attention-b14f77dc/table-01.png)

**Table 1.* LoomFormer among residual-stream mechanisms. Ports km, qmare indexed by heads i, j or, when shared across a layer, by layers li, lj (and Q/K/V input s), and marked (x) or (M) when computed from the vector stream or from the memory itself; softmaxli normalizes over writer layers. Typical sizes assume dk = 4 in HC and dk = 2n in LoomFormer (+D for its vector stream).*

Dynamic Effective wiring ports

![Figure 5](assets/rewirable-circuits-in-transformers-with-loom-attention-b14f77dc/figure-05.png)

![Equation 11](assets/rewirable-circuits-in-transformers-with-loom-attention-b14f77dc/eq-11.png)

✗ Transformer DenseFormer

✗ HC / mHC

✓ AttnRes (full)

✓ MUDDFormer

✓

✓

![Equation 12](assets/rewirable-circuits-in-transformers-with-loom-attention-b14f77dc/eq-12.png)

LoomFormer

differ in axis and sharing. Their state accumulates across tokens and its read is the head output, replacing horizontal attention, whereas M accumulates along depth and its reads feed the query, key and value of horizontal attention. Their state is also private to one head across tokens, so heads still compose through the static ports of the vector stream, whereas M is shared by all heads of all layers at a token, as a channel through which heads read each other. The two are thus orthogonal and can be combined.

## 5. Experiments

We train all models on the Pile dataset (Gao et al., in JAX, initializing dynamic port gates near zero so training starts smoothly from static ports (Section D.1). We evaluate scaling laws (Section 5.1), large-scale pretraining and downstream performance (Section 5.2), mechanisms of the trained models (Section 5.3), computational efficiency (Section 5.4) and ablations (Section 5.5).

### 5.1. Scaling Laws

**Settings.** We train three model scales—Medium (432M), Large (778M) and XL (1.4B)—with sequence length T = 4096, batch size 0.5M tokens (128 sequences), and token budgets proportional to non-embedding parameters following Hoffmann et al. (2022) (architectural dimensions and optimizer hyperparameters in Section D.1).

We compare LoomFormer against recent **Baselines.** residual-stream baselines on the same Transformer++ backbone (Touvron et al., 2023): DHC (dynamic HC with expansion rate 4; Zhu et al., 2025), mHC (Xie et al., 2026), AttnRes (full) (Kimi Team, 2026a), and MUDDFormer (Xiao et al., 2025) (details in Section D.2).

**Results.** Across all three scales (Figure 5), validation loss tracks the wiring rank and granularity of Table 1: rank-1 layer-wise methods (mHC, AttnRes, DHC) improve over Transformer++, rank-3 MUDDFormer improves further, and rank-2n LoomFormer achieves the lowest loss throughout. Interpolating log-linearly along each baseline curve

**Figure 5.* Scaling curves on Pile validation loss against training compute (total parameters × training tokens).*

across Medium and Large, LoomFormer matches Transformer++ trained with 3.19–3.25× compute (3.10× net at Large after the 3.1% FLOP overhead in Table 3) and all four residual-stream baselines at 1.73–2.76×. At XL, where LoomFormer lies below the largest model of every baseline, it lowers validation loss from 2.101 to 1.979 (∆L = 0.122, 1.8× MUDDFormer’s 0.068) at 2.8% extra FLOPs (Table 3).

### 5.2. Large-Scale Pretraining and Evaluation

**Settings.** To test whether LoomFormer’s gains persist under extended training, we compare against the Pythia suite (Biderman et al., 2023) on 300B Pile tokens (over 5× the Chinchilla budget of Section 5.1; Hoffmann et al., 2022). Specifically, we train LoomPythia-2.8B and mHC-Pythia- 2.8B—the residual-stream baseline that also keeps a depthindependent state size (Table 1)—and compare them with Pythia 2.8B–12B. Except for using serial instead of parallel sub-layers2, both LoomPythia and mHC-Pythia use the same architecture choices and training hyperparameters as

![Table 2](assets/rewirable-circuits-in-transformers-with-loom-attention-b14f77dc/table-02.png)

**Table 2.* Zero/five-shot downstream evaluation results (∆acc is over Pythia-2.8B; best in bold within each block).*

Pile FLAN Model ppl↓ ppl↓

LAM Wino ARC ARC SciQ BoolQHella RACE RACE Avg BADAPIQA Grande -E -C Swag -M -H acc↑/∆acc

Pythia-2.8B 6.63 8.16

64.7 73.9 59.4 64.4 29.5 88.2 64.5 45.4 38.1 34.9 56.3 67.3 75.2 60.9 67.3 31.3 89.7 63.7 48.0 40.6 37.0 58.1 Pythia-6.9B 6.29 7.85 mHC-Pythia-2.8B 6.24 7.35 68.5 74.4 62.8 67.1 30.7 90.5 66.9 47.5 37.0 58.8/+2.5 **42.3** Pythia-12B 7.26 70.5 90.2 40.6 38.3 **6.01** **76.0** **63.9** **70.2** **31.8** **67.4** **50.3** **59.9** 74.7 63.7 68.5 31.7 65.8 49.1 **59.9**/+3.6 **LoomPythia-2.8B** 6.02 **71.8** **92.4** **42.3** **39.0** **6.94**

*0-shot*

Pythia-2.8B - -

60.5 73.6 60.6 67.3 32.3 94.3 65.6 45.1 38.4 35.6 57.3 Pythia-6.9B - - 63.8 75.5 63.7 70.2 35.6 95.1 65.7 48.1 39.0 36.5 59.3 mHC-Pythia-2.8B - - 62.4 74.9 64.1 70.8 35.5 95.6 69.4 47.6 40.3 38.2 59.9/+2.6 Pythia-12B - - 67.3 64.2 95.3 68.0 40.1 38.8 60.8 **76.0** **71.0** **36.5** **50.3** **LoomPythia-2.8B** - - 75.7 70.8 35.1 49.5 **61.6**/+4.3 **69.0** **65.7** **96.0** **71.2** **43.1** **40.1**

*5-shot*

Pythia (Biderman et al., 2023, Appendix E). We evaluate zero- and five-shot accuracy across 10 standard benchmarks.

**Results.** In Table 2 and Figure 2, LoomPythia-2.8B improves 0/5-shot average accuracy over Pythia-2.8B by +3.6/+4.3 (mean +3.95), 1.6× the gain of mHC-Pythia- 2.8B (+2.5/+2.6, mean +2.55). It matches Pythia-12B in 0-shot (59.9), surpasses it in 5-shot (61.6 vs. 60.8), and matches a log-linear extrapolation of Pythia at~4.9× compute on the 0/5-shot mean (60.75). Whereas mHC’s gain barely changes from 0- to 5-shot, LoomPythia’s widens by +0.7, indicating stronger in-context learning that Section 5.3 traces to per-token rewiring freeing deep heads from attention sinks.

On perplexity (Table 2), LoomPythia-2.8B reaches indomain Pile ppl 6.02, on par with Pythia-12B (6.01) and well ahead of mHC-Pythia-2.8B (6.24). For out-of-domain evaluation on a randomly sampled subset of the FLAN Collection (Longpre et al., 2023)—spanning instruction following, chain-of-thought and in-context few-shot data—its advantage in target-span perplexity is even larger: FLAN ppl 6.94 is best in the table, beating both Pythia-12B (7.26) and mHC-Pythia-2.8B (7.35).

### 5.3. Mechanistic Analysis

We analyze Pythia-2.8B, mHC-Pythia-2.8B and LoomPythia-2.8B (Section 5.2) on held-out Pile validation sequences; metric definitions and additional visualizations are in Section H.

**Per-token circuit rewiring.** After subtracting each pair’s token-mean static component, the dynamic wiring matrix on the 3n = 96 Q/K/V readers of layer l has rank 0 under fixed ports (Theorem 3.1(i)), at most 1 in Transformer and mHC, at most 3 in MUDDFormer, and up to min(dk, 3n) = 64 in LoomFormer (Table 1). In Figure 6(a), LoomPythia-2.8B’s dynamic effective rank rises with depth to 41.0 (26.4 mean), placing 71.0% of dynamic wiring energy (90.7% at layer 32) outside rank 1, and averages 14.3 (20.9 at layer 32) within a single Q, K or V input where MUDDFormer also has rank ≤1. Figure 6(b) directly tests Theorem 3.1(i) vs. (ii) in Rdk: whereas static or scalar-gated ports have zero cross-token cosine distance, LoomPythia’s read ports ˜q,˜k, v, om

average 0.33–0.46 (up to 0.68) and its attention and FFNM write ports average 0.36 and 0.56 (up to 0.75; Section H traces an in-context circuit rewiring across adjacent tokens).

**Head utilization and within-head specialization.** Without per-edge rewiring, node-gated models (Section 2 and The-

![Figure 6](assets/rewirable-circuits-in-transformers-with-loom-attention-b14f77dc/figure-06.png)

**Figure 6.* Mechanistic comparison of 2.8B models across layers l = 1, . . . , 32 on Pile validation sequences (definitions in Section H). (a) Energy effective rank of the token-centered dynamic Q/K/V wiring matrix (band: 10th–90th percentiles) and per single Q, K or V input, vs. the bounds of Table 1. (b) Cross-token cosine distance (1 −cos) of read ports (˜q,˜k, v, om) and write ports (km FFN) in Rdk MHA, km (static/gated = 0). (c) Percentage of heads that are on (non-sink; legend: 32-layer mean). (d) Within-head writer routing similarity across port pairs in layers 3–32.*

**Rewirable Circuits in Transformers with Loom Attention**

**Table 3.* Analytical overhead (+FLOPs) and relative throughput of LoomFormer vs. matched-size Transformer at length T, reported as concat / overwrite Q/K RoPE (all batch sizes, absolute speeds and memory usage in Section F).*

+FLOPs Train (%) Prefill (%) Decode (%) Model (%) v5p bs 8 bs 64

Medium 3.70 / 1.04 90.5 / 91.4 90.4 / 93.8 92.3 / 93.5 Large 3.13 / 0.85 89.2 / 89.9 86.2 / 91.8 84.9 / 96.6 XL 2.77 / 0.88 92.3 / 93.0 85.3 / 88.9 86.6 / 97.3 2.8B 1.95 / 1.17 94.8 / 96.5 90.5 / 91.2 88.9 / 93.7

orem 2.4) can avoid circuit interference only by silencing whole heads onto sink tokens (Vig & Belinkov, 2019; Xiao et al., 2024b), leaving most deep heads idle. With dynamic vertical MRead/MWrite ports, LoomFormer instead selects head-to-head edges along depth without hijacking horizontal attention onto sinks, repurposing heads per token rather than turning them off. Counting non-sink heads as on (Xiao et al., 2025), Figure 6(c) shows that in layers 17–32, only 22.9% and 17.7% of heads are on in Pythia-2.8B and mHC-Pythia- 2.8B, versus 74.4% in LoomPythia-2.8B—more than doubling content-token attention mass and helping explain its 5-shot and FLAN gains (Section 5.2). Finally, Figure 6(d) verifies head×QKV specialization (Table 1): although routing looks correlated at the layer level (0.92–0.96), per-writer correlation within the same head drops to 0.71–0.84 and top-32 writer overlap is 0.38–0.49, so over half of the top writers read by a head’s ˜q,˜k, v, omare distinct.

### 5.4. Computational Complexity and Efficiency

**Analytical computational overhead.** Under a matched parameter budget, LoomFormer adds~ d(1+ρ/12)+ 8(1+12/ρ) relative forward FLOPs from reading/writing M and wider Q/K (dk = 2n, ρ = T/D; derived in Section E), totaling 1.95%–3.70% across our four scales (Table 3).

**Wall-clock training and inference throughput.** Table 3 reports relative throughput for JAX training on TPU v5p pods (with fused Pallas kernels) and BF16 PyTorch inference on an NVIDIA A800 GPU (with a fused Triton kernel and torch.compile). LoomFormer sustains 89%–95% of Transformer speed in training, 85%–91% in prefill (bs 8), and 85%–92% in decode (bs 64; 84%–92% across all batch sizes in Section F); the gap beyond FLOPs reflects HBM I/O on M, lower arithmetic intensity of per-token M contractions, and smaller split projections and norms, and is far outweighed by the over 3× compute savings (Sections 5.1 and 5.2).

**RoPE overwrite.** Overwriting ⌊d/4⌋coordinates of ˜q,˜k with RoPE(xWQ,K) instead of concatenating them (Eq. 7) keeps Q, K and V at width d (1× KV cache), eliminating the wider-Q/K term and reducing extra FLOPs to or 0.85%–1.17% (vanishing as ρ →∞). At the Medium scale, it retains 96.5% of LoomFormer’s validation-loss

![Equation 14](assets/rewirable-circuits-in-transformers-with-loom-attention-b14f77dc/eq-14.png)

**Table 4.* Ablations of LoomFormer at the Medium scale.*

Variant Loss↓ ∆Loss Gain

**LoomFormer** (full) — **2.266** **100.0%** Transformer++ (baseline) 2.443 +0.177 0.0%

*Dynamic rewiring (Theorem 3.1)* Static write keys (km) 2.283 +0.017 90.3% Static read queries (qm) 2.310 +0.043 75.4% Static read & write (qm, km) 2.344 +0.078 56.0%

*Port normalization & gating (Eqs. 5–6)* −dynamic port gates 2.277 +0.011 93.7% −dynamic port Norm 2.289 +0.023 87.1% −dynamic port gates & Norm 2.283 +0.017 90.3%

*Sub-layer components (Section 3.2)* −FFNM write 2.300 +0.034 80.7% −output bypass om 2.299 +0.032 81.8% −vector-stream RoPE WQ,K 2.286 +0.020 88.7% RoPE overwrite (Section 5.4) 2.272 +0.006 96.5% 2.277 +0.010 94.2%

![Equation 13](assets/rewirable-circuits-in-transformers-with-loom-attention-b14f77dc/eq-13.png)

gain (Table 4) at identical parameters while raising relative speed to 90%–97% in training, 89%–94% in prefill (bs 8), and 94%–97% in decode (bs 64; 86%–97% across all batch sizes), by unlocking FlashAttention in prefill and cutting K-cache HBM traffic by 20% in decode.

### 5.5. Ablation Studies

We ablate LoomFormer at the Medium scale (432M, 7B tokens; Section 5.1), reallocating saved parameters to FFNx to match the parameter budget, and report Pile validation loss and the retained gain Gain = (LTfm++ −L)/(LTfm++ − LLoom) (Table 4; full suite in Section G).

**Dynamic rewiring.** Replacing dynamic km, dynamic qm, or both with learned static vectors (dropping their gates) tests Theorem 3.1. Fixing both reduces LoomFormer to TfmK,Q and cuts the gain to 56.0%—still ahead of layerwise dynamic baselines (Figure 5)—so the static head-level dual-stream backbone and per-token rewiring contribute roughly equal halves. Fixing qmhurts far more than fixing km(75.4% vs. 90.3% retained): writers can use stable slots if readers select among them per token.

Removing either the **Port normalization and gating.** dynamic-branch gates or port RMSNorm hurts, yet removing both beats removing RMSNorm alone (90.3% vs. 87.1%): an unnormalized projection already varies in norm, making a separate gate redundant. Pairing RMSNorm with gating works best by separating slot direction from read/write magnitude.

**Sub-layer components.** Removing FFNM (Eq. 9) hurts most, as the sole post-embedding path from the vector stream into M, followed closely by removing the bypass omand restoring self-attention to the current token (Eq. 8). Applying RoPE to d/4 of the M-read coordinates instead of

**Rewirable Circuits in Transformers with Loom Attention**

2.389

2.38

**DHC (**4D)

2.357

**MUDDFormer (**lD)

2.34

default (dk = 2n)

![Figure 7](assets/rewirable-circuits-in-transformers-with-loom-attention-b14f77dc/figure-07.png)

**Figure 7.* Validation loss vs. per-token memory size and matrix slots dk at the Medium scale (L = 18).*

xWQ,K(Eq. 7) drops the gain to 88.7%, whereas keeping xWQ,Kto overwrite d/4 coordinates of ˜q,˜k (*RoPE over-* *write*) retains 96.5%—confirming that separate streams for positions and content matter far more than the extra d/4 width—and removing MShift retains 94.2%.

**Memory capacity.** As we vary the slot count dk (Figure 7), validation loss drops sharply (−0.026) from dk = 16 to 32 with diminishing returns beyond, placing our default dk = 2n at the knee given the linear growth of MRead/MWrite FLOPs (Section E) and I/O with dk. Even at dk = 16 (2D total state), LoomFormer already outperforms DHC (4D) and MUDDFormer (lD, averaging 9D across L = 18 layers), showing that head-level rewiring uses state memory far more effectively than layer-wise mechanisms.

## 6. Conclusion

Viewing Transformer circuits through their dynamic wiring matrix shows that standard Transformers and layer-wise residual-stream mechanisms are restricted to low-rank gating, requiring many heads per reader to avoid circuit interference. Loom attention lifts this bottleneck by interweaving vertical linear attention over a per-token matrix memory with horizontal attention over tokens, making circuits rewirable per token at one head per reader and 2.0%–3.7% extra forward FLOPs. Across model scales and 300B-token pretraining, LoomFormer matches Transformers trained with over 3× compute and recent residual-stream baselines with~1.7–2.8×, while keeping over three quarters of its attention heads on and rewiring its ports from token to token. Because the matrix memory operates along depth at each token, combining loom attention with linear or sparse attention along the sequence is a natural direction for future foundation models.

## References

Biderman, S., Schoelkopf, H., Anthony, Q. G., et al. Pythia: A suite for analyzing large language models across training and scaling. In *International Conference on Machine* *Learning (ICML)*, pp. 2397–2430. PMLR, 2023.

Bisk, Y., Zellers, R., Gao, J., Choi, Y., et al. Piqa: Reasoning about physical commonsense in natural language. In *Pro-* *ceedings of the AAAI conference on artificial intelligence*, volume 34, pp. 7432–7439, 2020.

Brandon, W., Mishra, M., Nrusimha, A., Panda, R., and Kelly, J. R. Reducing transformer key-value cache size with cross-layer attention. *arXiv preprint* *arXiv:2405.12981*, 2024.

Chowdhery, A., Narang, S., Devlin, J., et al. PaLM: Scaling language modeling with pathways. *Journal of Machine* *Learning Research*, 24(240):1–113, 2023.

Clark, C., Lee, K., Chang, M.-W., Kwiatkowski, T., Collins, M., and Toutanova, K. Boolq: Exploring the surprising difficulty of natural yes/no questions. *arXiv preprint* *arXiv:1905.10044*, 2019.

Clark, P., Cowhey, I., Etzioni, O., Khot, T., Sabharwal, A., Schoenick, C., and Tafjord, O. Think you have solved question answering? try arc, the ai2 reasoning challenge. *arXiv preprint arXiv:1803.05457*, 2018.

Conmy, A., Mavor-Parker, A., Lynch, A., Heimersheim, S., and Garriga-Alonso, A. Towards automated circuit discovery for mechanistic interpretability. In *Advances* *in Neural Information Processing Systems (NeurIPS)*, volume 36, pp. 16318–16352, 2023.

Dai, D., Deng, C., Zhao, C., Xu, R., Gao, H., Chen, D., Li, J., Zeng, W., Yu, X., Wu, Y., et al. Deepseekmoe: Towards ultimate expert specialization in mixture-of-experts language models. *arXiv preprint arXiv:2401.06066*, 2024.

Dao, T. and Gu, A. Transformers are ssms: Generalized models and efficient algorithms through structured state space duality. In *Proceedings of the Forty-First Interna-* *tional Conference on Machine Learning (ICML)*, 2024.

D’yachkov, A. G. and Rykov, V. V. Bounds on the length of disjunctive codes. *Problemy Peredachi Informatsii*, 18 (3):7–13, 1982.

Elhage, N., Neel, N., Olsson, C., et al. A mathematical framework for transformer circuits. *Transformer* *Circuits* *Thread*, 2020. URL `https://transformer-circuits.pub/` `2021/framework/index.html`.

**Rewirable Circuits in Transformers with Loom Attention**

Elhage, N., Hume, T., Olsson, C., Schiefer, N., Henighan, T., Kravec, S., Hatfield-Dodds, Z., Lasenby, R., Drain, D., Chen, C., et al. Toy models of superposition. *Transformer* *Circuits Thread*, 2022.

ElNokrashy, M., AlKhamissi, B., and Diab, M. Depth-wise attention (dwatt): A layer fusion method for data-efficient classification. *arXiv preprint arXiv:2209.15168*, 2022.

Erd ̋os, P., Frankl, P., and F ̈uredi, Z. Families of finite sets in which no set is covered by the union of r others. *Israel* *Journal of Mathematics*, 51:79–89, 1985.

Fang, Y., Cai, Y., Chen, J., Zhao, J., Tian, G., and Li, G. Cross-layer retrospective retrieving via layer attention. *arXiv preprint arXiv:2302.03985*, 2023.

Fedus, W., Zoph, B., and Shazeer, N. Switch transformers: Scaling to trillion parameter models with simple and efficient sparsity. *The Journal of Machine Learning* *Research*, 23(1):5232–5270, 2022.

F ̈uredi, Z. On r-cover-free families. *Journal of Combinato-* *rial Theory, Series A*, 73(1):172–173, 1996.

Gao, L., Biderman, S., Black, S., Golding, L., Hoppe, T., Foster, C., Phang, J., He, H., Thite, A., Nabeshima, N., et al. The pile: An 800gb dataset of diverse text for language modeling. *arXiv preprint arXiv:2101.00027*, 2020.

Gao, L., Tow, J., Abbasi, B., Biderman, S., Black, S., DiPofi, A., Foster, C., Golding, L., Hsu, J., Le Noac’h, A., Li, H., McDonell, K., Muennighoff, N., Ociepa, C., Phang, J., Reynolds, L., Schoelkopf, H., Skowron, A., Sutawika, L., Tang, E., Thite, A., Wang, B., Wang, K., and Zou, A. A framework for few-shot language model evaluation, 12 2023. URL `https://zenodo.org/records/` 10256836.

Gu, A. and Dao, T. Mamba: Linear-time sequence modeling with selective state spaces. In *Proceedings of the First* *Conference on Language Modeling*, 2024.

Han, J., Chai, Y., Zhu, T., Zhang, H., Fang, W., Wang, J., Li, G., and Cheng, Y. M3Former: Fine-grained cross-layer mixing for transformers. *arXiv preprint* *arXiv:2611.02436*, 2026.

Hanna, M., Pezzelle, S., and Belinkov, Y. Have faith in faithfulness: Going beyond circuit overlap when finding model mechanisms. In *Proceedings of Conference on* *Language Modeling (COLM)*, 2024.

He, K., Zhang, X., Ren, S., and Sun, J. Deep residual learning for image recognition. In *Proceedings of the IEEE* *conference on computer vision and pattern recognition* *(CVPR)*, pp. 770–778, 2016.

Heddes, M., Javanmard, A., Axiotis, K., Fu, G., Bateni, M., and Mirrokni, V. DeepCrossAttention: Supercharging transformer residual connections. In *Proceedings of* *the 42nd International Conference on Machine Learning* *(ICML)*, pp. 22881–22903, 2025.

Hoffmann, J., Borgeaud, S., Mensch, A., et al. An empirical analysis of compute-optimal large language model training. *Advances in Neural Information Processing Systems*, 35:30016–30030, 2022.

Huang, G., Liu, Z., Van Der Maaten, L., and Weinberger, K. Q. Densely connected convolutional networks. In *Proceedings of the IEEE conference on computer vision* *and pattern recognition (CVPR)*, pp. 4700–4708, 2017.

Katharopoulos, A., Vyas, A., Pappas, N., and Fleuret, F. Transformers are RNNs: Fast autoregressive transformers with linear attention. In *Proceedings of the 37th Interna-* *tional Conference on Machine Learning (ICML)*, 2020.

Kautz, W. H. and Singleton, R. C. Nonrandom binary superimposed codes. *IEEE Transactions on Information* *Theory*, 10(4):363–377, 1964.

Kimi Team. Attention residuals. *arXiv preprint* *arXiv:2603.15031*, 2026a.

Kimi Team. Kimi K3: Open frontier intelligence. *arXiv* *preprint arXiv:2607.24653*, 2026b.

Lai, G., Xie, Q., Liu, H., Yang, Y., and Hovy, E. Race: Large-scale reading comprehension dataset from examinations. *arXiv preprint arXiv:1704.04683*, 2017.

Leviathan, Y., Kalman, M., and Matias, Y. Selective attention improves transformer. *arXiv preprint* *arXiv:2410.02703*, 2024.

Li, T., Zhang, H., Han, D., et al. GHC: Expanding residual interfaces in hyper-connections. *arXiv preprint* *arXiv:2611.31350*, 2026.

Liu, A., Feng, B., Wang, B., et al. DeepSeek-V2: A strong, economical, and efficient mixture-of-experts language model. *arXiv preprint arXiv:2405.04434*, 2024.

Longpre, S., Hou, L., Vu, T., Webson, A., Chung, H. W., Tay, Y., Zhou, D., Le, Q. V., Zoph, B., Wei, J., et al. The flan collection: Designing data and methods for effective instruction tuning. *arXiv preprint arXiv:2301.13688*, 2023.

Luo, C., Cai, Z., and Hu, J. Multi-head attention residuals. *arXiv preprint arXiv:2607.27230*, 2026.

Mak, B. and Flanigan, J. Residual matrix transformers: Scaling the size of the residual stream. In *Proceedings of* *the 42nd International Conference on Machine Learning* *(ICML)*, pp. 42712–42729, 2025.

**Rewirable Circuits in Transformers with Loom Attention**

Merullo, J., Eickhoff, C., and Pavlick, E. Talking heads: Understanding inter-layer communication in transformer language models. *arXiv preprint arXiv:2406.09519*, 2024.

Ni, R., Xiao, D., Meng, Q., Li, X., Zheng, S., and Liang, H. Benchmarking and understanding compositional relational reasoning of llms. In *Proceedings of the Thirty-* *Ninth AAAI Conference on Artificial Intelligence (AAAI)*, 2025.

Olsson, C., Elhage, N., Nanda, N., Joseph, N., DasSarma, N., Henighan, T., Mann, B., Askell, A., Bai, Y., Chen, A., et al. In-context learning and induction heads. *Trans-* *former Circuits Thread*, 2022.

Pagliardini, M., Mohtashami, A., Fleuret, F., and Jaggi, M. Denseformer: Enhancing information flow in transformers via depth weighted averaging. In *Proceedings of the* *Thirty-Eighth Annual Conference on Neural Information* *Processing Systems (NeurIPS)*, 2024.

Paperno, D., Kruszewski, G., Lazaridou, A., Pham, Q. N., Bernardi, R., Pezzelle, S., Baroni, M., Boleda, G., and Fern ́andez, R. The lambada dataset: Word prediction requiring a broad discourse context. *arXiv preprint* *arXiv:1606.06031*, 2016.

Peng, B., Goldstein, D., Anthony, Q., et al. Eagle and finch: RWKV with matrix-valued states and dynamic recurrence. *arXiv preprint arXiv:2404.05892*, 2024.

Qin, X., Zhang, X., Dai, T., et al. Multi-stream attention residuals. *arXiv preprint arXiv:2610.13630*, 2026.

Ruszink ́o, M. On the upper bound of the size of the r-cover-free families. *Journal of Combinatorial Theory, Series A*, 66(2):302–310, 1994.

Sakaguchi, K., Bras, R. L., Bhagavatula, C., and Choi, Y. Winogrande: An adversarial winograd schema challenge at scale. *Communications of the ACM*, 64(9):99–106, 2021.

Schlag, I., Irie, K., and Schmidhuber, J. Linear transformers are secretly fast weight programmers. In *Proceedings of* *the 38th International Conference on Machine Learning* *(ICML)*, 2021.

Shazeer, N. Glu variants improve transformer. *arXiv* *preprint arXiv:2002.05202*, 2020.

Sperner, E. Ein satz  ̈uber untermengen einer endlichen menge. *Mathematische Zeitschrift*, 27:544–548, 1928.

Srivastava, R. K., Greff, K., and Schmidhuber, J. Training very deep networks. *Advances in neural information* *processing systems*, 28, 2015.

Su, J., Ahmed, M., Lu, Y., Pan, S., Bo, W., and Liu, Y. Roformer: Enhanced transformer with rotary position embedding. *Neurocomputing*, 568:127063, 2024.

Tay, Y., Dehghani, M., Aribandi, V., Gupta, J., Pham, P. M., Qin, Z., Bahri, D., Juan, D.-C., and Metzler, D. Omninet: Omnidirectional representations from transformers. In *International Conference on Machine Learning (ICML)*, pp. 10193–10202. PMLR, 2021.

Touvron, H., Lavril, T., Izacard, G., Martinet, X., Lachaux, M.-A., Lacroix, T., Rozi\`ere, B., Goyal, N., Hambro, E., Azhar, F., et al. Llama: Open and efficient foundation language models. *arXiv preprint arXiv:2302.13971*, 2023.

Vig, J. and Belinkov, Y. Analyzing the structure of attention in a transformer language model. *arXiv preprint* *arXiv:1906.04284*, 2019.

Wang, K., Variengien, A., Conmy, A., Shlegeris, B., and Steinhardt, J. Interpretability in the wild: a circuit for indirect object identification in gpt-2 small. In *Proceedings* *of the Eleventh International Conference on Learning* *Representations (ICLR)*, 2023.

Wang, K., Xia, X., Liu, J., Yi, Z., and He, T. Strengthening layer interaction via dynamic layer attention. *arXiv* *preprint arXiv:2406.13392*, 2024.

Wang, Q., Li, B., Xiao, T., Zhu, J., Li, C., Wong, D. F., and Chao, L. S. Learning deep transformer models for machine translation. In *Proceedings of the 57th Annual* *Meeting of the Association for Computational Linguistics* *(ACL)*, 2019.

Welbl, J., Liu, N. F., and Gardner, M. Crowdsourcing multiple choice science questions. *arXiv preprint* *arXiv:1707.06209*, 2017.

Xiao, D., Meng, Q., Li, S., and Yuan, X. Improving transformers with dynamically composable multi-head attention. In *Proceedings of the 41st International Conference* *on Machine Learning (ICML)*, 2024a.

Xiao, D., Meng, Q., Li, S., and Yuan, X. MUDDFormer: Breaking residual bottlenecks in transformers via multiway dynamic dense connections. In *Proceedings of* *the 42nd International Conference on Machine Learning* *(ICML)*, 2025.

Xiao, G., Tian, Y., Chen, B., Han, S., and Lewis, M. Efficient streaming language models with attention sinks. In *The Twelfth International Conference on Learning* *Representations (ICLR)*, 2024b.

Xie, Z., Wei, Y., Cao, H., et al. mHC: Manifold-constrained hyper-connections. In *Proceedings of the 43rd Inter-* *national Conference on Machine Learning (ICML)*, pp. 139786–139802, 2026.

**Rewirable Circuits in Transformers with Loom Attention**

Yang, S., Wang, B., Shen, Y., Panda, R., and Kim, Y. Gated linear attention transformers with hardware-efficient training. In *Proceedings of the 41st International Conference* *on Machine Learning (ICML)*, pp. 56501–56523, 2024a.

Yang, S., Wang, B., Zhang, Y., Shen, Y., and Kim, Y. Parallelizing linear transformers with the delta rule over sequence length. In *Proceedings of the Thirty-Eighth* *Annual Conference on Neural Information Processing* *Systems*, 2024b.

Yang, S., Kautz, J., and Hatamizadeh, A. Gated delta networks: Improving Mamba2 with delta rule. In *Proceed-* *ings of the Thirteenth International Conference on Learn-* *ing Representations (ICLR)*, 2025.

Ye, T., Dong, L., Xia, Y., Sun, Y., Zhu, Y., Huang, G., and Wei, F. Differential transformer. In *Proceedings* *of the Thirteenth International Conference on Learning* *Representations (ICLR)*, 2025.

Zellers, R., Holtzman, A., Bisk, Y., Farhadi, A., and Choi, Y. Hellaswag: Can a machine really finish your sentence? *arXiv preprint arXiv:1905.07830*, 2019.

Zhang, H., Zhang, Z., Wang, M., et al. Locate, steer, and improve: A practical survey of actionable mechanistic interpretability in large language models. *arXiv preprint* *arXiv:2601.14004*, 2026a.

Zhang, X., Qin, X., Zou, S., et al. On the design of hyper-connections: Simplification, stability, and scalability. *arXiv preprint arXiv:2611.05984*, 2026b.

Zhang, X., Qin, X., Zou, S., et al. xHC: Expanded hyper-connections. In *Advances in Neural Information Process-* *ing Systems (NeurIPS)*, 2026c.

Zhu, D., Huang, H., Huang, Z., Zeng, Y., Mao, Y., Wu, B., Min, Q., and Zhou, X. Hyper-connections. In *Pro-* *ceedings of the Thirteenth International Conference on* *Learning Representations (ICLR)*, 2025.

**Rewirable Circuits in Transformers with Loom Attention**

## A. Theory of Rewirable Circuits

**A.1. Normalization and proof of Proposition 2.3**

**Lemma A.1.** *In a Transformer with pre-LN (LayerNorm or RMSNorm), the contribution of earlier writers to reader* Rj*’s*

*input* uj = LN(x)Ws j*is* λ(x) P

ioi ¯Cij*, where the scale* λ(x) \> 0 *is shared by all writers and the virtual weights* ¯Cij *are*

*fixed.*

*Proof.* Write x =P

i+ xother, where xother sums the embedding and earlier FFN outputs. LayerNorm computes ioiW O √

LN(x) = λ(x) (x −µ(x)1) ⊙γ + β with λ(x) =

D/∥x −µ(x)1∥\> 0 (putting λ(x) = 0 on the degenerate set I −1

x ∈span(1)). Since centering is the fixed linear map x −µ(x)1 = x  

,

D**11**⊤

![Equation 15](assets/rewirable-circuits-in-transformers-with-loom-attention-b14f77dc/eq-15.png)

**11**

with fixed virtual weights¯Cij = WO 1 jabsorbing the linear maps of the normalization (any D**11**⊤ diag(γ)Ws   I − i √

projection bias adds to βWs j). For RMSNorm, centering is omitted, β = 0 and λ(x) =

D/∥x∥.

*Proof of Proposition 2.3.* By Theorem A.1, pre-LN rescales all writers of a token by the same λ(x) \> 0. Within a token,

what depends on the input is only this scale and which heads are on: let gi = λ(x) if the head of Wi is on and 0 otherwise,

and g′ j= 1 if the head of Rj is on and 0 otherwise. Then C = g g′⊤, which is Eq. (2), and since λ(x) \> 0, Wi and Rj are j¯Cij ̸= 0) if and only if both are on and ¯Cij ̸= 0.

connected (gig′

**A.2. Full statement and proof of Theorem 2.4**

The role of reader Rj (j ∈\[r\], r ≥2) is played by a set Hj of heads, so a reader is here a role rather than one

**Setting.** h¯Cih is nonzero. A wiring task assigns

input of one head; by Eq. (2), head h ∈Hj *receives* Wi when its effective wiring gig′

to each reader a writer π(j) ∈\[w\], and the tasks are all maps π : \[r\] →\[w\]. Reader Rj *receives exactly* Wπ(j) if some

h ∈Hj receives Wπ(j) and no h ∈Hj receives any Wi with i ̸= π(j). We require every head in Hj that is on to be free of

other writers because query and key inputs feed a softmax, so interference at one head cannot be cancelled downstream.

Every writer in π(\[r\]) must therefore be on (gπ(j) ̸= 0), and turning others on can only add interference, so we may assume

the writers that are on are π(\[r\]). For a fixed reader Rj, let Bi = {h ∈Hj : ¯Cih ̸= 0}. A family {Bi}w i=1is t-cover-free if

for every and every with.

![Equation 16](assets/rewirable-circuits-in-transformers-with-loom-attention-b14f77dc/eq-16.png)

**Theorem A.2** (full version of Theorem 2.4). *For* r ≥2*, a node-gated architecture with* w *writers realizes all wiring tasks*

π : \[r\] →\[w\] *if and only if, for every reader,* {Bi}w i=1*is an* (r −1)*-cover-free family. Hence each reader needs at least*

N(w, r −1) *heads, and this number suffices.*

*Proof. If.* Given π, turn on only the writers π(\[r\]). For reader Rj, let J = π(\[r\]) \\ {π(j)}, so |J| ≤r −1. Since {Bi} is

(r −1)-cover-free, there is a head h ∈Bπ(j) \\S i∈JBi; turn on h and no other head of Hj. Then h receives Wπ(j) and

none of the other writers that are on.

*Only if.* Fix a reader Rj, a writer i and a set J ⊆\[w\] \\ {i} with |J| ≤r −1. Choose π with π(j) = i that maps the other

r −1 readers onto J, which is possible since r −1 ≥1, |J| ≤r −1 and different readers may share a writer (if J = ∅, map

them to i). Realizing π requires a head h ∈Hj that is on with¯Cih ̸= 0 and¯Ci′h = 0 for all i′∈J, i.e., h ∈Bi \\S

i′∈JBi′.

Hence Bi ̸⊆S

i′∈JBi′, and the family is (r −1)-cover-free.

*Counting.* The sets Bi are subsets of Hj, so |Hj| ≥N(w, r −1). Conversely, given an (r −1)-cover-free family of w sets

on a ground set of size N(w, r −1) for each reader, create one head per point and set¯Cih = Id if h ∈Bi and 0 otherwise;

this is realized in D = min{w, rN(w, r −1)} d dimensions by assigning orthogonal d-dimensional subspaces either to the

w writers or to the rN(w, r −1) heads.

(i) Attention sinks gate heads off only approximately; under the threshold of Section 2, the counting argument

**Remarks.**

is unchanged. (ii) Sufficiency at N(w, r −1) heads per reader holds in a Transformer when each of the r readers belongs

to a separate head (with its other two inputs fixed); when r = 3n counts all Q, K and V inputs of n heads, coupling Q, K

and V inside the same physical head (and sink gate g′ h) can only require more heads, while the lower bound N(w, r −1)

still applies. Likewise, if several heads of a value reader share identical attention weights, their outputs add linearly and

**Rewirable Circuits in Transformers with Loom Attention**

interference could in principle cancel, whereas our clean-head requirement is necessary for query and key inputs. (iii) The

model excludes routing through FFNs, discussed in Section A.5.

**A.3. Bounds on** N(w, t) **and remarks on Theorem 2.4**

A 1-cover-free family is an antichain, so by Sperner’s theorem (Sperner, 1928) N(w, 1) is the smallest N with

**Bounds.** ≥w, about log2 w. For 2 ≤t ≤√w, N(w, t) = Ω(t2log w/ log t) (D’yachkov & Rykov, 1982; Ruszink ́o,

1994; F ̈uredi, 1996) and N(w, t) = O(min{t2log w, w}) (Erd ̋os et al., 1985); for t \>√w, Bassalygo’s bound N(w, t) ≥  t+2 , w} (D’yachkov & Rykov, 1982) together with the singleton construction N(w, t) ≤w gives N(w, t) = Θ(w), 

min{  t+2

reaching N(w, t) = w (one head per writer) once ≥w. 

![Equation 17](assets/rewirable-circuits-in-transformers-with-loom-attention-b14f77dc/eq-17.png)

Theorem A.2 is an instance of non-adaptive group testing: the heads of a reader are tests that must isolate

**Group testing.**

the selected writer from up to r −1 other writers that are on.

With a single head per reader (|Hj| = 1), the two layouts of Figure 3 are degenerate codes:

**Dense and sparse layouts.**

B1 = · · · = Bw = Hj (dense), which is not 1-cover-free and makes circuits interfere, and Bi = ∅for some writer i (sparse),

which leaves (i, j) unreachable.

At layer scale (r = 3n, N(w, r −1) = Θ(w)), separating w writers as above takes Θ(wd) dimensions

**Superposition.**

(wd with orthogonal writer subspaces). With nL writers sharing D = nd dimensions, writers across layers must overlap

in superposition (Elhage et al., 2022), so virtual weights are rarely exactly zero and in practice part of the price is paid as

interference.

**A.4. Cost of naive loom attention**

Indexing layers by l = 0, . . . , L −1 as in Section 3.2, every reader of layer l attends over nl earlier head writers. Over the

3n readers of all L layers, the projections Wαof Eq. (3) takePL−1 l=03n · nl · D = 3

2n2L(L −1)D ≈3

2n2L2D parameters,

and as many multiply-adds per token. This grows quadratically in the total number of heads nL and rivals the 12LD2of

the whole model once n2L ≈8D (i.e., nL ≈8d), e.g., 70% of it for our XL configuration (L = 28, n = 20, D = 1920).

Factorizing the weights into keys and queries removes Wα, but still leaves ≈3

2n2L2 attention weights per token to compute

and store for backpropagation, plus ≈3

2nL2D multiply-adds to aggregate the oi’s.

**A.5. Routing through FFNs**

An intermediate FFN between the writers and the reader layer can route any pattern P ⊆\[w\] × \[r\] by copying oi into

a d-dimensional subspace private to Rj whenever (i, j) ∈P. Concretely, suppose the residual stream x ∈RDcarries

binary indicators pij ∈{0, 1} of P (pij = 1 iff (i, j) ∈P) and the writer outputs satisfy ∥oi∥∞≤Λ (ignoring pre-LN

rescaling). Since ReLU equals z when p = 1 and 0 when p = 0 for every       z −Λ(1 −p) −ReLU −z −Λ(1 −p)

z ∈\[−Λ, Λ\], a two-layer ReLU FFN can compute the gated copy pijoi ∈Rdcoordinate-wise for each pair (i, j) and

sum over i into Rj’s private subspace. However, this construction uses 2wrd hidden units—hence 4wrdD = O(wrdD)

parameters, or 12nlD2when routing w = nl writers to r = 3n readers (n times the 12lD2parameters of all l preceding

blocks)—requires an intervening FFN step, and needs disjoint subspaces for the w writers, r readers and wr control

coordinates (D ≥(w + r)d + wr). We give this construction only as an upper bound and do not prove a lower bound on

FFN routing.

**A.6. Proof of Proposition 3.1**

Flatten M ∈Rdk×drow by row into vec(M) ∈Rdkd, so that entry (a, b) of M is entry (a −1)d + b of

**Part (i).**

vec(M). For a static read port q ∈Rdk, (qM)b =P

b. For a static write port k ∈Rdk,

vec(k⊤o)(a−1)d+b = kaob =    o (k ⊗Id)

vec(M) (q⊤⊗Id)   

aqaMab =

(a−1)d+b. Hence every read and write of M is a fixed linear map between

vec(M) and the head, i.e., a Transformer projection with Kronecker structure, q⊤⊗Id for reads and k ⊗Id for writes,

and the composition weight between Wi and Rj is the constant ⟨qm i⟩. The coupling KQ⊤is therefore fixed and j, km

belongs to the virtual weights,¯Cij = ⟨qm i⟩Id; only gating heads through attention sinks (together with normalization j, km

scales) depends on the input, as in Eq. (2), so TfmK,Q is node-gated. In the full architecture (Section 3.2), MNorm is

![Table 5](assets/rewirable-circuits-in-transformers-with-loom-attention-b14f77dc/table-03.png)

*Table 5.* Ports of residual-stream mechanisms in the common form of Eq. (12).

Write port km Read port qm Update Φl i j

Transformer

DenseFormer static

HC / mHC

AttnRes (full) static, softmax

MUDDFormer per Q/K/V, from

![Equation 18](assets/rewirable-circuits-in-transformers-with-loom-attention-b14f77dc/eq-18.png)

LoomFormer per head, from x per head and Q/K/V, from x I

RMSNorm over vec(M) and rescales all matrix-stream writers by one shared factor (Theorem A.1), while the bypass om iand

(FFNx, FFNM) become a fixed linear skip and a standard FFN on (x, vec(M)). The per-head Norm(oi) on LoomMHA √

writes (Eq. 8) applies a fixed diagonal gain (absorbed into the write projection) and rescales writer Wi by

d/∥oi∥, and ¯g) (Eqs. 5–6) are retained on static port directions, they multiply whole rows

even if the scalar port gates σ(xWW g), σ(xW R

or columns of C, leaving C = g g′⊤of rank at most one (cf. Section G). With ports generated per token, the computation at

each token and layer coincides with that of TfmK(x),Q(x). The coincidence holds within a token; across tokens, attention

mixes values computed by different members, so the model as a whole is not any single TfmK,Q.

Let SW be the writers in a wiring pattern P ⊆\[w\] × \[r\], with |SW | ≤dk. Turn on only SW , pick an injection

**Part (ii).**

ι : SW →\[dk\], give each i ∈SW the write key km = eι(i) (km = 0 for i /∈SW ), and give reader Rj the read query i i

qm =P j

i∈SW : (i,j)∈Peι(i). Then ⟨qm i⟩= 1 if (i, j) ∈P and 0 otherwise for all i ∈\[w\], so cij ̸= 0 if and only if j, km

(i, j) ∈P; since the virtual weights of the matrix stream are identities, the connected pairs are P, with one head per reader

and dk independent of w. The RMSNorm of the actual ports rescales each key and each query by a constant, and the sigmoid

gates set their magnitudes (turning off writers outside SW ), so the pattern is realized up to per-reader scales. In the full

model, computing ι and P from the vector stream is the role of the port generators on the control path.

**A.7. Wiring matrices of residual-stream mechanisms**

This section derives the entries of Table 1. As in Section 2, we consider the wiring within a token from the earlier head

writers (oi ∈Rd) to the query, key and value readers (uj) of one later layer. Other reads of the history—the FFN inputs of

HC/mHC and AttnRes, the residual input of MUDDFormer and the bypass omof LoomFormer—feed no head input and

are not readers. We mark a port by (x) if it is computed from the vector (residual) stream and by (M) if it is computed

from the memory itself. Per-token scales such as pre-LN are absorbed into the wiring matrix as in Theorem A.1, and the

node-gating factors g, g′of Theorem 2.2 are common to all mechanisms, so we omit them from the tables. For LoomFormer

we consider the matrix stream only and ignore MShift, which mixes neighbouring tokens (the d/4-dimensional RoPE slice

from x belongs to the node-gated vector stream of Theorem 2.3). Ports are row vectors, as in Section 3.1.

Each mechanism keeps at a token a memory M of dk slots of width dv. Writer Wi adds km i⊗(oiW O i)

**A common form.**

to M, reader Rj receives uj = (qm j, and between layers M may be updated linearly, M ←ΦlM; here km iand qm jM) W s

are the write and read ports, and WO j= Id in the matrix stream of LoomFormer. Composing these steps gives = Ws

j

i

![Equation 19](assets/rewirable-circuits-in-transformers-with-loom-attention-b14f77dc/eq-19.png)

where Φlilj = Φlj−1 · · · Φli is the product of the updates between the layer li of Wi and the layer lj of Rj: the wiring i)⊤and the virtual weights are ¯Cij = W O

matrix has entries cij = qm j. This representation is not unique: a jΦlilj(km iW s jG−1 and Φl 7→GΦlG−1 without changing cij. For

change of slot basis by an invertible G maps km iG⊤, qm i7→km j7→qm

mechanisms that keep the outputs of all earlier layers, we use the basis in which every stored output has its own slot, the

write port is eli and Φl = I; residual copies then become part of the read port. Transitions Φlilj can also be absorbed into

the ports without adding slots: for a fixed reader layer lj, setting˜km j, ˜km liljwrites cij = ⟨qm i⟩even when Φl is iΦ⊤ = km

singular (and when every Φl is invertible, setting Φ× jΦ× l= Φl−1 · · · Φ1 makes this split independent of lj via ˜qm ljand j= qm

˜km iΦ×−⊤ ). Table 5 lists the parameterization of each mechanism, justified below; Table 1 omits factors equal to 1 or i= km

I.

i

li

**Rewirable Circuits in Transformers with Loom Attention**

j= Φ = 1 gives cij = 1 and the virtual weights ¯Cij = W O One slot of width D with km j; with i= qm iW s

**Transformer.**

the node gates, this is Eq. (2).

The input of each block is a static weighted sum of the embedding and the outputs of all earlier blocks,

**DenseFormer.**

and the block adds its own attention and FFN outputs to this input through its internal residual (Pagliardini et al., 2024).

Unfolding these residual copies, the input of block l′is a static combination of the outputs of all earlier blocks, so cij¯Cij = jwith a static read port, so only node gating makes the wiring matrix input-dependent. DenseFormer keeps

⟨qm lj, km li⟩W O iW s

one slot per block, about l slots at layer l (size lD).

HC keeps dk parallel streams of width D (we use dk = 4, the main configuration of Zhu et al. (2025)).

**HC and mHC.**

Each sub-layer reads αM and updates the streams as M ←AM + β⊤h, with α, β and A all computed from M in the

dynamic version (Zhu et al., 2025), and A projected onto the Birkhoff polytope of doubly stochastic matrices in mHC (Xie

et al., 2026). Heads read and write through the attention sub-layer, with ports αl and βl, while the FFN and subsequent

attention stream-mixing matrices between attention sub-layers li and lj compose into Φlilj = Alilj. In the common form, li—the unrolled weight of Eq. (27) of Zhu et al. (2025), which Kimi Team (2026a) interpret as depth-wise

cij = αljAliljβ⊤

linear attention with queries α and keys β. Since all factors are computed from the streams M, absorbing Alilj into the write

port as above (without requiring Al to be invertible) gives the entry ⟨qm li(M)⟩of Table 1, with dk-dimensional lj(M), km

ports and state size dkD = 4D.

Full AttnRes keeps the embedding and the outputs vm of all earlier sub-layers, without a residual connection,

**AttnRes.**

and gives sub-layer m′the inputP

msoftmaxm⟨wm′, Norm(vm)⟩vm with a learned query wm′ (Kimi Team, 2026a). In

the slot basis of Eq. (12), writers of layer li write to their attention sub-layer’s slot (eli, while FFN and embedding slots

hold no head writer) and heads of layer lj read linearly with the softmax weight vector over all stored slots; Tables 1 and 5

instead display the underlying softmax query qm lj= wlj(static) and key km li(M) = Norm(vli) (from M), normalized by

softmax across all stored sub-layer slots. Full AttnRes keeps one slot per sub-layer, about 2l slots at layer l (size 2lD); its

block variant sums the outputs within each block into one slot.

MUDDFormer keeps the embedding and the outputs of all earlier blocks, and gives the next block four

**MUDDFormer.**

inputs—for its queries, keys, values and residual—each a weighted sum of these outputs with weights generated from the

latest hidden state (Xiao et al., 2025). The residual input carries dynamic combinations of earlier outputs into the next block

output; unfolding these recursions expresses the effective read port qm,s (x) of input s ∈{Q, K, V } as a function of the lj

hidden states along the vector stream x, giving cij¯Cij = ⟨qm,s j. Like DenseFormer, MUDDFormer keeps (x), km li⟩W O iW s lj

about l slots at layer l (size lD).

The matrix stream keeps dk slots of width d that accumulate writes (Φl = I) and passes content without

**LoomFormer.** iand qm,s

fixed projections: absorbing the per-token RMS scales of Norm(oi) and MNorm into km (and the learned diagonal

gain of Norm(oi) into the writer output oi) leaves¯Cij = Id. Indexing a reader by its head j ∈\[n\] and input s ∈{Q, K, V }

as in Table 1 gives cij = ⟨qm,s i(x)⟩, with both ports generated per head and per token from the vector stream (x), km

(Theorem 3.1(ii)). With dk = 2n, M has size dkd = 2D, plus D for the vector stream.

j

j

Node gating multiplies C entrywise by g g′⊤—equivalently C 7→diag(g) C diag(g′)—which cannot

**Wiring ranks.**

increase its rank. All readers of a layer share one read port in DenseFormer, HC/mHC and AttnRes, so C has a single

distinct column and rank at most 1; MUDDFormer has one read port per Q/K/V input, hence at most three distinct columns

and rank at most 3 (reached once at least three earlier layers are present with linearly independent Q/K/V read ports). In

LoomFormer every reader has its own query, so the rank is that of KQ⊤restricted to the 3n readers of the layer, at most

min(w, dk, 3n)—hence min(dk, 3n) once w ≥min(dk, 3n), reached whenever the writer keys and reader queries span a

common min(dk, 3n)-dimensional subspace.

The same form describes linear attention along the sequence instead of depth: the writers and readers are

**Linear attention.**

one head at different tokens, M is the head’s private state, the ports are its keys and queries, and the update Φ distinguishes

the variants—I for linear attention (Katharopoulos et al., 2020), a scalar decay in Mamba2 (Dao & Gu, 2024), a gated

diagonal in gated linear attention (Yang et al., 2024a), I −βk⊤k in DeltaNet (Yang et al., 2024b), and γ(I −βk⊤k) in

Gated DeltaNet (Yang et al., 2025). It differs from LoomFormer in the axis and the sharing of the state (Section 4).

**Rewirable Circuits in Transformers with Loom Attention**

## B. Extended Related Work

Beyond standard residual connections (He et al., 2016),

**Cross-layer connections and residual-stream architectures.**

early work strengthened depth-wise signal propagation through input-dependent gating in Highway Networks (Srivastava

et al., 2015) and all-to-all layer aggregation with static or learnable weights in DenseNet (Huang et al., 2017), DLCL (Wang

et al., 2019) and DenseFormer (Pagliardini et al., 2024). Subsequent architectures introduced cross-layer attention over

earlier layer representations (ElNokrashy et al., 2022; Fang et al., 2023; Wang et al., 2024; Kimi Team, 2026a), multi-stream

residual states with dynamic or manifold-constrained mixing in HC and mHC (Zhu et al., 2025; Xie et al., 2026), and

decoupled Q/K/V layer aggregation in MUDDFormer (Xiao et al., 2025) and DeepCrossAttention (Heddes et al., 2025).

As analyzed in Section 4 and Section A.7, all of these mechanisms operate at the granularity of whole layers (or layer ×

Q/K/V), summing the outputs of all heads within a layer before routing and restricting the within-token wiring rank to 1 (or

3).

Recent extensions further scale or refine these two paradigms: along the stream and depth-view axis, xHC (Zhang et al.,

2026c) expands HC beyond four streams with temporal feature augmentation and sparse write-backs, SimpleHC (Zhang

et al., 2026b) drops inter-stream mixing matrices for additive gated updates with batched state access, and MSAR (Qin et al.,

2026) forms multi-scale convolutional depth views before merging them into a single layer input; along the interface axis,

MHAR (Luo et al., 2026) and M3Former (Han et al., 2026) split pre-projection channels into subspace groups with per-group

or per-role-and-group mixtures over an O(L) layer cache (still summing head outputs at write time), while concurrent GHC

(Li et al., 2026) partitions each branch into r head or FFN groups reading and writing n width-D streams with coupled

Q/K/V per group. In contrast, LoomFormer routes individual head outputs directly in Rdthrough a fixed-size dk × d (2D)

matrix state with distinct per-token ports per head and Q/K/V/O role, achieving wiring rank min(dk, 3n) without projection

bottlenecks or O(L) history growth.

The Residual Matrix Transformer (RMT) (Mak & Flanigan, 2025) replaces the vector residual stream entirely with a pure

matrix residual stream, which heads and FFNs read and write through static key vectors so the stream can be widened

cheaply. LoomFormer instead keeps a dual-stream architecture that separates control on the vector stream from content

on the matrix stream: the compact vector stream generates per-token ports cheaply, whereas RMT’s static ports fall under

Theorem 3.1(i) and remain node-gated however wide the matrix is made (4D in RMT’s main configuration vs. 2D + D in

LoomFormer).

OmniNet (Tay et al., 2021) lets every token attend directly to all tokens

**Cross-layer token attention and KV sharing.**

across all layers, incurring attention cost quadratic in LT; loom attention instead factors cross-layer routing within each

token through a fixed-size matrix memory M in O(LTDdk) time and composes it with standard within-layer horizontal

attention. Cross-Layer Attention (CLA) (Brandon et al., 2024) shares key-value caches across adjacent layers to reduce

inference memory at a modest quality trade-off, whereas loom attention dynamically composes earlier head outputs into

distinct per-head queries, keys and values at every layer (Section 5.3).

Circuit-level interpretability studies (Elhage et al., 2020; Olsson

**Mechanistic interpretability and intra-layer advances.**

et al., 2022; Conmy et al., 2023; Hanna et al., 2024; Merullo et al., 2024; Ni et al., 2025) show that Transformers implement

tasks by composing specific upstream and downstream heads across layers; whereas actionable interpretability methods

localize and steer these circuits post hoc (Zhang et al., 2026a), loom attention turns cross-layer head composition into a

native, per-token operation over M. Orthogonal intra-layer advances—including improved horizontal attention (Liu et al.,

2024; Xiao et al., 2024a; Ye et al., 2025; Leviathan et al., 2024), sequence-axis linear attention and state-space models (Gu

& Dao, 2024; Dao & Gu, 2024; Peng et al., 2024; Yang et al., 2024b; 2025), and sparse Mixture-of-Experts FFNs (Fedus

et al., 2022; Dai et al., 2024)—modify horizontal mixing or FFN capacity within a layer and can be combined directly with

loom attention along depth.

## C. PyTorch-Style Pseudocode for LoomFormer

1 # b = batch size, t = seq len, n = num\_heads, d = head\_dim

2 # k = num\_slots d\_k, r = RoPE dim d // 4. M is of shape btkd

4 def MRead(M, x, xr):

qm = rearrange(xr @ W\_r2, 'bt(nk)-\>btnk')

5

**Rewirable Circuits in Transformers with Loom Attention**

qm = rmsnorm(qm) \* sigmoid(rearrange(x @ W\_rg, 'btn-\>btn1'))

6

qm += q\_bar \* sigmoid(rearrange(x @ W\_rg\_bar, 'btn-\>btn1')) # nk,btn1-\>btnk

7

u = einsum('btnk,btkd-\>btnd', qm, M)

8

return u

9

11 def MWrite(o, x, xw):

km = rearrange(xw @ W\_w2, 'bt(nk)-\>btnk')

12

km = rmsnorm(km) \* sigmoid(rearrange(x @ W\_wg, 'btn-\>btn1'))

13

dM = einsum('btnk,btnd-\>btkd', km, o)

14

return dM

15

17 def MShift(M, x):

M\_prev = shift\_right(M, 1, dim=1) # shift t dim of btkd

18

z = sigmoid(rearrange(x @ W\_sg, 'btk-\>btk1'))

19

return z \* M\_prev + (1 - z) \* M

20

22 def loom\_mha(x, M, write\_M=True):

M = RMSNorm(MShift(M, x), dim=(-2, -1))

23

xr, xw = gelu(x @ W\_r1), gelu(x @ W\_w1)

24

q, k, v, o = \[MRead\[s\](M, x, xr) for s in \['q', 'k', 'v', 'o'\]\]

25

qr = rope(rearrange(x @ W\_q, 'bt(nr)-\>btnr'))

26

kr = rope(rearrange(x @ W\_k, 'bt(nr)-\>btnr'))

27

q, k = concat(\[qr, q\], dim=-1), concat(\[kr, k\], dim=-1)

28

# or RoPE overwrite: q\[..., :r\], k\[..., :r\] = qr, kr

allow\_mask = tril(ones(T, T), diagonal=-1) # strictly causal mask

31

o = o + MHA(q, k, v, allow\_mask=allow\_mask)

32

dx = rearrange(o, 'btnd-\>bt(nd)') @ W\_o

33

dM = MWrite(RMSNorm(o, dim=-1), x, xw) if write\_M else 0.

34

return dx, dM

35

37 def ffn(x, write\_M=True):

xw = gelu(x @ W\_w1)

38

dx = \_ffn\_x(x)

39

dM = MWrite(rearrange(\_ffn\_m(x), 'bt(nd)-\>btnd'), x, xw) if write\_M else 0.

40

return dx, dM

41

43 def loomformer(input\_ids):

x = embedding(input\_ids)

44

o = rearrange(x @ W\_e, 'bt(nd)-\>btnd')

45

M = MWrite(o, x, gelu(x @ W\_w1))

46

for l in range(L):

48

write\_M = l \< L - 1

49

# pairs are added element-wise: (x, M) + (dx, dM) = (x + dx, M + dM)

(x, M) = (x, M) + loom\_mha\[l\](ln\_1\[l\](x), M, write\_M=write\_M)

(x, M) = (x, M) + ffn\[l\](ln\_2\[l\](x), write\_M=write\_M)

return unembedding(ln\_f(x))

53

## D. Experimental Configurations, Baselines and Benchmarks

**D.1. Model Configurations and Hyperparameters**

Table 6 lists the architectural dimensions, peak learning rates and token budgets across all four LoomFormer scales

(Sections 5.1 and 5.2). In blocks 0, . . . , L −2, FFNx and the FFNM write branch (FFNM plus its MWrite module) follow

a 2:1 parameter ratio (rounded to multiples of 128 at 2.8B, giving 2.2:1), while block L −1 (last) omits unused writes to

ML and widens FFNx to match the baseline Transformer’s total parameter count. Table 7 lists the training hyperparameters

**Rewirable Circuits in Transformers with Loom Attention**

for the scaling-law experiments (Section 5.1; weight decay is excluded on normalization scales and biases, including gate

biases), while the 2.8B models (Section 5.2) follow Pythia-2.8B (Biderman et al., 2023, Appendix E). To improve training

stability at the XL scale, LoomFormer-XL replaces SwiGLU in FFNx with Kimi K3’s bounded SiTU-GLU activation

(Kimi Team, 2026b) with β1 = 4, β2 = 7.

Each gate projection in Eqs. (5)–(7) includes a learnable bias (omitted in Section 3.2 for

**Port and gate initialization.**

brevity) that sets its initial opening. Specifically, the gate projection weights are initialized to zero, with biases setting initial

gate values to 0.05 on the dynamic read branch, 0.9 on the static read branch, 0.1 on the write branch, and 0.5 on MShift

(z\[t\]). For the static queries ¯q ∈Rdk, value reads v are initialized from N(0, 1/dk), whereas ˜q,˜k and omstart at ¯q = 0 so

memory-read Q/K coordinates and the output bypass grow in gradually.

*Table 6.* Model configurations across scales. dk = 2n; shared port-feature width Dr = ndk/2 = n2, capped at D/4 = 640 at 2.8B.

![Table 7](assets/rewirable-circuits-in-transformers-with-loom-attention-b14f77dc/table-04.png)

Model Params LR Tokens

Medium 432M 3.0e-4 7B

Large 778M 2.5e-4 14B

XL 1.4B 2.0e-4 26B

2.8B 2.8B 1.6e-4 300B

*Table 7.* Training hyperparameters for the scaling-law experiments (Section 5.1).

Hyperparameter Value Hyperparameter Value

Optimizer AdamW Sequence length Batch size (seqs) Vocab size

Weight decay Tied embeddings False

Gradient clipping Linear bias False RMSNorm (ϵ = 10−6)

LR schedule Cosine Normalization

Min LR ratio FFN activation SwiGLU 0.1

Warmup fraction Positional emb. RoPE (θ = 10,000) 0.01

Dropout Precision BF16 0.0

![Equation 20](assets/rewirable-circuits-in-transformers-with-loom-attention-b14f77dc/eq-20.png)

**D.2. Scaling-Law Baselines**

All baselines in Section 5.1 are trained in JAX/MaxText on the identical data order, tokenizer and schedule as LoomFormer:

• **Transformer++**: Llama-style pre-norm Transformer (Touvron et al., 2023) with RoPE (Su et al., 2024), SwiGLU FFN (Shazeer, 2020), RMSNorm and no linear biases.

• **DHC**: Dynamic Hyper-Connections with expansion rate dk = 4 and tanh-bounded dynamic routing following Zhu et al. (2025).

• **mHC**: Manifold-constrained Hyper-Connections (dk = 4 streams) projecting the stream-mixing matrix onto the Birkhoff polytope via Sinkhorn normalization (Xie et al., 2026).

• **AttnRes (full)**: Full Attention Residuals aggregating all preceding sub-layer outputs per sub-layer via learned depthwise softmax queries (Kimi Team, 2026a).

• **MUDDFormer**: Multiway Dynamic Dense connections generating per-token depth-aggregation weights separately for the query, key, value and residual inputs of each block (Xiao et al., 2025).

**D.3. Downstream Evaluation Benchmarks**

In addition to the benchmarks used by Pythia (Biderman et al., 2023)—LAMBADA (Paperno et al., 2016), PIQA (Bisk

et al., 2020), WinoGrande (Sakaguchi et al., 2021), ARC-Easy/Challenge (Clark et al., 2018) and SciQ (Welbl et al.,

2017)—we evaluate BoolQ (Clark et al., 2019) and HellaSwag (Zellers et al., 2019) for commonsense reasoning, and

RACE-Middle/High (Lai et al., 2017) for reading comprehension (Table 2), all under LM Evaluation Harness (Gao et al.,

2023) in zero-shot and five-shot settings.

**Rewirable Circuits in Transformers with Loom Attention**

## E. Details of Complexity Analysis

We derive the forward-FLOP overhead in Table 3 under a matched parameter budget, following the counting convention of

DCFormer (Xiao et al., 2024a) and MUDDFormer (Xiao et al., 2025). Let L be the number of layers, T the sequence length,

D the model width, n the number of heads, d = D/n the head dimension, and M ∈Rdk×dthe matrix memory. We report

FLOPs per sequence at two FLOPs per multiply-add, omitting the shared token embedding and unembedding as well as

normalization, nonlinearities, biases and other elementwise operations (such as gate activations and the elementwise mixing

in MShift). Causal attention has approximately T2/2 query–key pairs; using a strictly rather than inclusively causal mask

changes only the lower-order diagonal terms.

The reference Transformer has 4D2attention and 8D2FFN weights per

**Parameter budget and tokenwise projections.**

layer, for a total of P0 = 12LD2(applying to both a GELU FFN of hidden width 4D and a SwiGLU FFN of hidden width

8D/3). LoomFormer replaces the full Q/K/V projections with smaller RoPE projections and matrix reads, redistributing

the saved parameter budget among the port generators, FFNx and FFNM, as well as the initial value projection WEand

embedding MWrite (Eq. 10), so that PLoom = P0.

Every tokenwise dense matrix W costs 2T|W| FLOPs, where |W| is its number of entries. Consequently, to leading order,

the combined projection and FFN cost is 2TP0 in both models. This includes both stages of the low-rank port generators,

all projected gates (including WS gin MShift), W E, FFNxand FFNM; a shared projection is counted once. Adding the

port-generation or FFNM FLOPs without subtracting the FFNx FLOPs that paid for their weights would double-count them.

Static ports, learned normalization scales and biases give only lower-order corrections to this dense-weight relation, and for

the same reason the bottleneck width Dr affects parameter allocation without entering the leading net FLOP overhead.

In addition to the tokenwise projections and FFNs, each layer computes QK⊤and

**Reference Transformer FLOPs.**

attention-weighted values. Each costs 2nd · T2/2 = DT2FLOPs under the causal approximation. The reference forward

cost is therefore

![Equation 21](assets/rewirable-circuits-in-transformers-with-loom-attention-b14f77dc/eq-21.png)

A single MRead contracts a dk-dimensional port with M ∈Rdk×d, at a cost

**Reading and writing the matrix memory.**

of 2dkd FLOPs per token. Its dynamic and static ports are summed before this contraction (Eq. 5), so they do not require

two separate reads. With four reads per head and n heads, the L layers cost

![Equation 22](assets/rewirable-circuits-in-transformers-with-loom-attention-b14f77dc/eq-22.png)

For each writing sub-layer, MWrite sums n outer products of shape dk × d, costing 2Tnddk = 2TDdk FLOPs. There are

two such sub-layers per block, attention and FFNM, except in the last block, which does not write to M. The embedding

adds one initial write of the same size (Eq. 10). Hence

![Equation 23](assets/rewirable-circuits-in-transformers-with-loom-attention-b14f77dc/eq-23.png)

FM = Fread + Fwrite = (12L −2)TDdk ≃12LTDdk.

The last approximation neglects the small endpoint factor 1 −1/(6L) multiplying the memory-overhead term. Since M has

a fixed size, the read/write cost per layer does not increase with depth.

In the reference Transformer, Q, K and V each have d coordinates per head. LoomFormer

**Wider query and key.**

concatenates d/4 RoPE coordinates to the d coordinates of Q/K read from M (Eq. 7), while V retains width d. Thus only

the QK⊤contraction is wider; the attention-weighted value contraction is unchanged. The extra cost is

![Equation 24](assets/rewirable-circuits-in-transformers-with-loom-attention-b14f77dc/eq-24.png)

Combining Eqs. (13)–(16) gives

**Total overhead and scaling.**

![Equation 25](assets/rewirable-circuits-in-transformers-with-loom-attention-b14f77dc/eq-25.png)

**Rewirable Circuits in Transformers with Loom Attention**

where ρ = T/D. With D = nd and dk = 2n, we have dk/(2D) = 1/d, giving the expression in Section 5.4:

![Equation 26](assets/rewirable-circuits-in-transformers-with-loom-attention-b14f77dc/eq-26.png)

![Equation 27](assets/rewirable-circuits-in-transformers-with-loom-attention-b14f77dc/eq-27.png)

MRead/MWrite

wider Q/K

At fixed ρ, the matrix read/write term scales as 1/d while the wider-Q/K term is independent of d; as ρ grows, the

first term falls from 1/d toward 0 and the second rises toward 1/8, with both independent of L at leading order. In

Table 3 (d = 75, 96, 96, 80 and ρ = T/D = 3.41, 2.67, 2.13, 0.80 for Medium, Large, XL and 2.8B, using T = 4096 at

Medium/Large/XL and T = 2048 at 2.8B; Table 6), Large, XL and 2.8B have integer d/4 and follow Eq. (18) directly

(3.13%, 2.77% and 1.95%), whereas Medium rounds its RoPE width d/4 = 75/4 to ⌊d/4⌋= 18 in Eq. (16), giving 3.70%

instead of Eq. (18)’s unrounded 3.81% (retaining 12L −2 in Eq. 15 changes every row by \< 0.01 percentage points).

In the *RoPE-overwrite* variant (Section 5.4), RoPE(xWQ,K) overwrites ⌊d/4⌋coordinates of ˜q,˜k in place rather than

concatenating them, keeping Q, K and V at width d (1× KV cache). This sets ∆FQK = 0 and leaves only the first term

d(1+ρ/12)of Eq. (18) (1.04%, 0.85%, 0.88% and 1.17% across the four scales, approaching 0% as ρ →∞; counting

only the d −⌊d/4⌋unoverwritten columns of ˜q,˜k further multiplies this term by 11/12, lowering each row by 0.07–

0.10 percentage points). For a backbone with a different FFN parameter ratio, one can retain the general denominator

2TP0 + 2LDT2instead of substituting P0 = 12LD2. Wall-clock training and inference speeds are detailed in Section F.

**F. Training and Inference Throughput and Memory Usage**

**F.1. Throughput Benchmarks**

We run paired training benchmarks in JAX/MaxText on TPU v5p pods (v5p-16/32/32/128

**Training throughput.**

across Medium/Large/XL/2.8B) at each model’s training batch and sequence length (Sections 5.1 and 5.2), with both Trans-

former and LoomFormer using Splash attention (1024-token blocks and fused backward) and LoomFormer using custom

forward/backward Pallas kernels (Section F.3). Comparing median XPlane device step times under full activation rema-

terialization (Table 3), LoomFormer vs. Transformer takes 1352/1224 ms (90.5%), 1078/962 ms (89.2%), 1723/1590 ms

(92.3%) and 3135/2973 ms (94.8%) across the four scales (1336/1222, 1068/959, 1714/1595 and 3079/2973 ms with

RoPE overwrite).

Table 8 reports BF16 inference throughput on a single NVIDIA A800-80GB

**Inference throughput on NVIDIA A800.**

PCIe GPU (torch 2.14 / triton 3.8 / cuDNN 9.24) across all four scales, taking the median over paired measurements

(5 pairs at Medium/Large/XL; 3 at 2.8B). LoomFormer executes one fused Triton kernel per layer (Section F.3) together

with grouped decode GEMVs for the small port projections; prefill uses each model’s fastest SDPA backend (FlashAttention

when Q/K and V share head width d at Medium/Large/XL, including Transformer and RoPE-overwrite LoomFormer;

cuDNN SDPA when concatenated RoPE gives Q/K width 1.25d ̸= d, and split-dot Triton attention at 2.8B where d = 80).

Prefill measures one uncached forward pass of B × T tokens, and decode measures single-token generation steps after a

(T −64)-token prompt under torch.compile(mode="max-autotune") with CUDA graphs.

*Table 8.* BF16 inference throughput on one NVIDIA A800-80GB GPU, reported as relative throughput and absolute tokens/s (Loom /

Tfm); T = 4096 for Medium, Large and XL, and T = 2048 for 2.8B.

Model Prefill bs 1 Prefill bs 8 Decode bs 1 Decode bs 16 Decode bs 64

*LoomFormer (concatenated RoPE, Q/K width* 1.25d*)*

Medium 87.4% (148.9k/170.3k) 90.4% (166.0k/183.5k) 91.7% (565/616) 89.2% (2109/2365) 92.3% (2499/2709)

Large 85.3% (95.3k/111.7k) 86.2% (104.0k/120.6k) 85.4% (438/513) 87.8% (1916/2183) 84.9% (2311/2721)

XL 83.8% (50.8k/60.6k) 85.3% (55.3k/64.9k) 86.9% (272/313) 84.6% (1245/1472) 86.6% (1452/1677)

2.8B 87.5% (30.4k/34.7k) 90.5% (33.1k/36.6k) 86.4% (171/198) 87.6% (1248/1425) 88.9% (1836/2066)

*LoomFormer w/ RoPE overwrite (Q/K/V width* d*)*

Medium 88.9% (151.4k/170.4k) 93.8% (171.5k/182.8k) 94.6% (586/620) 89.9% (2123/2361) 93.5% (2535/2710)

Large 89.2% (98.6k/110.5k) 91.8% (109.3k/119.1k) 85.5% (433/506) 91.9% (2157/2347) 96.6% (2645/2738)

XL 87.3% (53.9k/61.8k) 88.9% (58.1k/65.4k) 90.7% (288/318) 92.8% (1350/1456) 97.3% (1647/1693)

2.8B 87.6% (29.9k/34.1k) 91.2% (32.8k/35.9k) 87.1% (172/198) 91.4% (1280/1400) 93.7% (1923/2053)

**Rewirable Circuits in Transformers with Loom Attention**

**F.2. Memory Usage Analysis**

Table 9 compares the cross-layer state saved under full gradient checkpointing

**Theoretical state and cache memory.**

(BF16, 2 bytes/element) and the autoregressive inference cache across L layers at batch size B and sequence length T.

During training, Transformer++ checkpoints xl ∈RB×T ×Dat each block boundary (2LBTD bytes). With dk = 2n

and D = nd, LoomFormer’s matrix memory has |Ml| = dkd = 2D elements per token, so checkpointing (xl, Ml) takes

6LBTD bytes (3× boundary state, smaller than the 4D multi-stream state of DHC/mHC). During autoregressive decoding,

MShift depends only on the immediately preceding token M\[t−1\] (Eq. 7), adding a sequence-length-independent state cache

![Table 9](assets/rewirable-circuits-in-transformers-with-loom-attention-b14f77dc/table-05.png)

*Table 9.* Theoretical BF16 cross-layer state memory under full gradient checkpointing and autoregressive inference cache.

Train boundary state State Inference cache Cache

Architecture (bytes) ratio (KV + recurrent state, bytes) ratio

Transformer++ 1× 1× 2LBTD 4LBTD

DHC / mHC (4 streams) 4× 1× 8LBTD 4LBTD + O(BD)

MUDDFormer / AttnRes(full) 2× 4LBTD 4LBTD + 2LBD 1 + 2T 1.125 +1

LoomFormer (concat RoPE) 3× 6LBTD 4.5LBTD + 4LBD

T 1 +1

LoomFormer (overwrite RoPE) 3× 6LBTD 4LBTD + 4LBD

T

Table 10 jointly compares paired TPU v5p training

**Speed–memory trade-off across rematerialization policies.**

throughput and static XLA peak HBM across all residual-stream baselines (Sections 5.1 and 5.2; with tuned Splash attention

and fused Pallas kernels enabled for DHC, mHC and AttnRes at all scales) under both full and minimal activation

rematerialization against LoomFormer under full rematerialization. LoomFormer uses 22.5–38.2 GiB/chip (\< 40% of

v5p’s 95 GiB HBM; concat and overwrite share identical training peak HBM) and Pareto-dominates the baselines’

rematerialization trade-off: under full rematerialization, every baseline runs substantially slower and is overtaken in HBM

efficiency as depth grows; switching baselines to minimal rematerialization inflates HBM (2.0–2.5× LoomFormer at XL)

and overflows v5p-128 HBM at 2.8B, yet still trails LoomFormer’s full-remat speed across all four scales.

*Table 10.* Paired TPU v5p training speed (% of full-remat Transformer) and static XLA peak HBM (GiB/chip in parentheses) under

full vs. minimal rematerialization at each scale’s training batch and sequence length.

LoomFormer (full)

Model (Pod) Remat Tfm MUDDFormer DHC mHC AttnRes concat / overwrite

Medium 100.0% (19.0) 86.8% (24.0) 84.3% (25.4) 84.7% (26.3) 77.7% (28.5) full **90.5%** / **91.4%** (38.2)

(v5p-16) 92.4% (58.6) 83.2% (57.3) 80.5% (68.1) 81.6% (68.6) 79.8% (65.6) minimal

Large 100.0% (11.3) 85.1% (15.5) 87.9% (16.1) 87.7% (16.3) 78.0% (20.6) full **89.2%** / **89.9%** (22.5)

(v5p-32) 98.4% (36.7) 86.2% (39.1) 85.6% (46.9) 85.8% (46.8) 83.2% (45.2) minimal

XL 100.0% (14.3) 82.4% (22.3) 88.1% (21.7) 88.1% (22.8) 76.6% (32.1) full **92.3%** / **93.0%** (29.1)

(v5p-32) minimal 101.5% (51.1) 85.8% (58.8) 89.1% (71.0) 90.0% (71.7) 83.5% (71.5)

2.8B 100.0% (17.9) — — 90.1% (37.4) — full **94.8%** / **96.5%** (38.0)

(v5p-128) minimal 110.0% (62.6) — — OOM (108.8) —

On single-GPU A800 BF16 inference at decode bs 64, concatenated RoPE increases static cache size by 10%–17% and

peak allocated GPU memory by 14%–19%, whereas RoPE overwrite matches the baseline cache (1.00–1.03×) with only

3%–5% extra peak memory.

**F.3. Fused Matrix-Memory Read/Write Kernels and Hardware Co-Design**

Whereas Section C specifies LoomFormer’s mathematical operations, naive eager execution would repeatedly materialize

and stream M through HBM across MShift, MNorm, four separate MReads, and two MWrites per block. LoomFormer’s

architecture instead aligns naturally with on-chip memory hierarchies in two ways, captured by the unified kernel pseudocode

below (abstracting our TPU Pallas training and GPU Triton inference kernels): (i) *On-chip state sizing and matrix-unit*

**Rewirable Circuits in Transformers with Loom Attention**

*contraction*: slicing the state into dk = 2n slots of head width d keeps each token’s matrix Mb,t ∈Rdk×dcompact (10 KiB

in BF16 at 2.8B), so an entire token tile fits in SRAM/VMEM while MShift, MNorm and port normalization/gating fuse in

FP32 registers, all 4n reads collapse into one (4n × dk) × (dk × d) TensorCore/MXU matmul, and n-head outer-product

writes contract via (dk × n) × (n × d) without materializing n × dk × d tensors; (ii) *Write-only FFN coupling halves* M

*traffic*: because the FFN reads only the vector control stream x (accessing M indirectly via WO) and never reads M directly,

no M-read separates the attention and FFNM writes within a block, allowing both writes to merge into one end-of-block

pass in training (and defer further into layer l+1’s fused m read in Triton inference, yielding a single HBM round-trip

on M per block).

1 # Hardware-fused counterpart of Appendix C (abstracting TPU Pallas & GPU Triton).

2 # b=batch, t=seq\_len, n=heads, d=head\_dim, k=slots d\_k; M\[b,t\] is \[k,d\] ( ̃10 KiB BF16).

4 def fused\_m\_read(M, qm\_raw, rg, rg\_bar, q\_bar, sg): # 1 HBM read of M -\> SRAM/VMEM

for (b, t) in parallel\_tiles(B, T):

5

M\_prev = M\[b, t - 1\] if t \> 0 else 0.

6

z = sigmoid(sg\[b, t\])\[:, None\] # \[k,1\]; MShift+MNorm in FP32

7

M\_tilde = rmsnorm(z \* M\_prev + (1 - z) \* M\[b, t\], dim=(-2, -1)) # \[k, d\]

8

Q\_port = (rmsnorm(qm\_raw\[b, t\], dim=-1) \* sigmoid(rg\[b, t\])\[:, None\]

9

+ q\_bar \* sigmoid(rg\_bar\[b, t\])\[:, None\]) # \[4n, k\]

# Single (4n x k) @ (k x d) TensorCore/MXU matmul -\> 4 x \[n, d\]

q\[b, t\], k\[b, t\], v\[b, t\], o\[b, t\] = split\_4x\_n(Q\_port @ M\_tilde)

12

return q, k, v, o

13

15 def fused\_m\_write(M, write\_groups): # 1 HBM read + 1 HBM write of M

for (b, t) in parallel\_tiles(B, T): # merges MHA & FFN writes

16

acc = M\[b, t\].to(fp32) # \[k, d\] in SRAM/VMEM

17

for (o\_val, km\_raw, wg, norm\_o) in write\_groups:

18

V\_val = rmsnorm(o\_val\[b, t\], dim=-1) if norm\_o else o\_val\[b, t\]

19

K\_port = rmsnorm(km\_raw\[b, t\], dim=-1) \* sigmoid(wg\[b, t\])\[:, None\]

20

acc += K\_port.T @ V\_val # (k x n)@(n x d); no \[n,k,d\]

21

M\_out\[b, t\] = acc.to(bf16)

22

return M\_out

23

25 def loom\_block\_fused(x, M, write\_M=True):

# 1. LoomMHA: 1 fused M-read; defer M-write factors until FFN finishes

h1 = ln\_1(x)

27

qm\_raw = gelu(h1 @ W\_r1) @ W\_r2

28

q, k, v, o = fused\_m\_read(M, qm\_raw, h1 @ W\_rg, h1 @ W\_rg\_bar, q\_bar, h1 @ W\_sg)

29

qr = rope(rearrange(h1 @ W\_q, 'bt(nr)-\>btnr'))

30

kr = rope(rearrange(h1 @ W\_k, 'bt(nr)-\>btnr'))

31

q, k = join\_rope(qr, q), join\_rope(kr, k) # concat (d+r) or overwrite (d)

32

o = o + flash\_or\_splash\_mha(q, k, v, strict\_causal=True)

33

x = x + rearrange(o, 'btnd-\>bt(nd)') @ W\_o

34

# 2. FFN: reads only vector stream x, so MHA + FFN writes fuse into 1 M pass

h2 = ln\_2(x)

36

dx = \_ffn\_x(h2)

37

if write\_M: # Triton fuses into l+1's read

38

xw\_a, xw\_f = gelu(h1 @ W\_w1\_a), gelu(h2 @ W\_w1\_f)

39

o\_ffn = rearrange(\_ffn\_m(h2), 'bt(nd)-\>btnd')

40

xw\_a @ W\_w2\_a, h1 @ W\_wg\_a, True), M = fused\_m\_write(M, \[(o,

41

(o\_ffn, xw\_f @ W\_w2\_f, h2 @ W\_wg\_f, False)\])

return x + dx, M

43

## G. Extended Ablation Studies

Table 11 reports the complete 19-variant ablation suite at the Medium scale (L = 18, D = 1200, n = 16, d = 75, dk = 32,

Dr = 256, RoPE dim ⌊d/4⌋= 18, T = 4096, 7B tokens), extending Table 4. In full LoomFormer, FFNM has SwiGLU

hidden width 1128, and FFNx has width 2510 in blocks 0–16 and 3904 in block 17 (which omits unused writes to ML).

**Rewirable Circuits in Transformers with Loom Attention**

Whenever an ablation removes parameters, we widen FFNx uniformly across blocks 0–16 and absorb any embedding or

integer-rounding residual in block 17, matching the 432.11M parameter budget within ±1.4K (\< 0.0004%).

*Table 11.* Complete Medium-scale (432M) ablation suite of LoomFormer under a matched parameter budget (432.11M±1.4K).†Included

in Table 4.

Variant Specification (vs. full LoomFormer) Loss↓ ∆Loss Gain

**LoomFormer** (full)† — — **2.266** **100.0%**

Transformer++ (baseline)† Standard MHA + SwiGLU FFN, no matrix stream M 2.443 +0.177 0.0%

*Dynamic rewiring & write-port gating (Theorem 3.1)* Static kmin LoomMHA; write gate σ(xWW Static LoomMHA km, gated g) kept 2.266 100.0% Static kmin LoomMHA; write gate dropped (≡1) Static LoomMHA km 2.282 0.016 91.1% Static kmin FFNM; write gate σ(xWW Static FFNM km, gated g) kept 2.268 +0.001 99.3% Static kmin FFNM; write gate dropped (≡1) Static FFNM km 2.272 +0.006 96.6% Static kmin emb., LoomMHA, FFNM; write gates kept Static write keys (km), gated 2.274 +0.008 95.6% Static kmin emb., LoomMHA, FFNM; write gates dropped Static write keys (km)† 2.283 +0.017 90.3% Static read queries (qm)† Only static ¯q in MReadQ,K,V,O; all read gates dropped 2.310 +0.043 75.4% Static qm(no read gates), all km; write gates kept Static read & write (qm, km), gated 2.327 +0.060 65.8% Static read & write (qm, km)† Static qm, all km; port gates dropped (TfmK,Q + MShift) 2.344 +0.078 56.0% Static read & write (qm, km), −MShift Static qm, all km; port gates, MShift dropped (Prop. 3.1(i)) 2.348 +0.082 53.6%

![Equation 28](assets/rewirable-circuits-in-transformers-with-loom-attention-b14f77dc/eq-28.png)

*Port normalization & gating (Eqs. 5–6)* −dynamic port gates† σ(xWR g), σ(xW W g) ≡1; σ(xW R ¯g) and MShift kept 2.277 +0.011 93.7% −dynamic port Norm† Drop Norm on dynamic qm, km; Norm(oi), MNorm kept 2.289 +0.023 87.1% −dynamic port gates & Norm† Drop both σ(xWR g), σ(xW W g) and port Norm 2.283 +0.017 90.3%

*Sub-layer components (Section 3.2)* −FFNM write† Remove FFNM and its MWrite (Eq. 9) 2.300 +0.034 80.7% −output bypass om† Drop MReadO; restore self-attention to current token (Eq. 8) 2.299 +0.032 81.8% Drop WQ,K; RoPE on 18 of 75 dims of ˜q,˜k (Eq. 7) −vector-stream RoPE WQ,K † 2.286 +0.020 88.7% Overwrite 18 of 75 dims of ˜q,˜k with RoPE(xWQ,K) (§5.4) RoPE overwrite† 2.273 +0.006 96.5% −MShift† Set z\[t\] ≡0 in Eq. (7) 2.277 +0.010 94.2% −LoomMHA write Norm(oi) Drop Norm on oi in LoomMHA writes (Eq. 8) 2.268 +0.002 98.8%

**Write-port gating vs. slot selection, and reduction to** TfmK,Q. Fixing write keys kmto learned static vectors while

keeping their dynamic gates σ(xWW g) preserves nearly the full gain (100.0% for LoomMHA, 99.3% for FFNM, and 95.6%

across all three write sites including the embedding). Dropping the gate on static km, however, hurts LoomMHA over three

times as much as FFNM (100.0% →91.1% vs. 99.3% →96.6%): LoomMHA normalizes its head outputs Norm(oi)

before writing (Eq. 8), leaving the gate as the sole control of write magnitude (and whether a head is on), whereas FFNM

writes unnormalized slices (Eq. 9) whose norms can still modulate write strength per token. When both qmand kmare

static, retaining dynamic write gates gives a node-gated circuit on fixed slots (65.8%), dropping those gates leaves TfmK,Q

with MShift (56.0%), and further removing MShift yields the exact TfmK,Q of Theorem 3.1(i) (53.6%)—which has no

token-dependent port or shift gates on M, yet still outperforms all layer-wise dynamic baselines at the same scale (Figure 5,

where MUDDFormer reaches 48.5% of LoomFormer’s gain).

**Attention write-value normalization.** Removing Norm(oi) from LoomMHA writes (Eq. 8) loses only 1.2% of the gain

(98.8% retained), as whole-matrix pre-normalization MNorm before reads (Eq. 7) already bounds the scale of M.

## H. Mechanistic Analysis Details and Visualizations

The statistics in Section 5.3 and this section are computed on held-out

**Evaluation protocol and linear attribution.**

Pile validation sequences of length T = 2048 at the 300B-token checkpoints of Pythia-2.8B, mHC-Pythia-2.8B and

LoomPythia-2.8B (evaluating token positions t ≥64 to avoid sequence-boundary transients). Because MShift and MNorm

act linearly on the accumulated writes at each layer (Equation (7)), absorbing the per-slot shift gate z\[t\] (or 1 −z\[t\]) and

the scalar MNorm factor into cij = ⟨qm i⟩decomposes every MRead output as uj = P icijoi over all earlier writers j, km

(embedding, LoomMHA and FFNM writes at t and t −1; 0.4% median RMS difference from BF16 execution across

**Rewirable Circuits in Transformers with Loom Attention**

layers). Projecting each term onto uj gives the additive writer attribution

![Equation 29](assets/rewirable-circuits-in-transformers-with-loom-attention-b14f77dc/eq-29.png)

In Figure 6(a), to isolate dynamic port rewiring from both static virtual weights (Theorem 3.1(i))

**Definitions for Figure** 6. j(t)∥2 and ˆkm

and per-token scalar gate or writer-norm fluctuations, let ˆqm j(t)/∥qm j(t) = qm i(t)/∥km i(t) = km i(t)∥2 ∈

Sdk−1denote the unit port directions of reader j and same-token writer i, weighted by each writer’s corpus RMS norm p

¯ωi =

j(t), ˆkm Et\[∥oi(t)∥2\]:bCij(t) = ¯ωi⟨ˆqm i(t)⟩. We center across tokens, ∆bC(t) = bC(t) −Et′\[ bC(t′)\], and report the

energy effective rank exp   −P

with pk = σ2  k/ P

kpk log pk

k′ over the 3n = 96 Q/K/V readers of layer l (or the k′ σ2

n = 32 readers of a single Q, K or V input); under fixed-port TfmK,Q with arbitrary positive scalar gates, ∆bC(t) ≡0. In j(t) ∈Rdk (˜q, ˜k, v, om) and write port km i(t) ∈Rdk (LoomMHA and FFNM), we average

Figure 6(b), for each read port qm

1 −cos(p(t1), p(t2)) over distinct token pairs t1 ̸= t2 (t ≥64) and over the n = 32 heads of layer l (embedding write

ports remain near-static at 0.005, providing a sanity check). In Figure 6(c), following Xiao et al. (2025), a head is on at

query position t if arg maxs αts falls neither in {0, 1} nor on a sink token (\<|endoftext|\>, “.”, “ .”, “\\n”, “\\n\\n”);

in layers 17–32, first-two-token sink mass drops from 26.4% (Pythia) and 27.2% (mHC) to 1.5% in LoomPythia while

content-token attention mass rises from 22.7% and 31.2% to 65.4%, and masking the self-diagonal s = t in Pythia and

mHC to match LoomMHA’s strict causal mask (Equation (8)) leaves the gap unchanged (74.4% vs. 21.2% and 15.7%). In

Figure 6(d), for each head h in layers 3–32 and each pair among its four ports {˜qh,˜kh, vh, om h}, we compute from tokenij= Et\[max(aij(t), 0)\] over same-token writers: (i) Pearson correlation after summing

averaged positive attributions ¯a+

attributions by writer group (Emb, each earlier LoomMHA layer, each earlier FFNM layer), (ii) Pearson correlation across

individual head/module writers, and (iii) |SA ∩SB|/32 for the top-32 writer sets SA, SB, reporting the median across heads

(in slot space Rdk, same-token cosine similarity between ports of the same head averages 0.01–0.07 outside Q–K and 0.27

on Q–K).

Averaged over layers 2–32 in LoomPythia-2.8B, positive attribution

**Writer composition and depth-to-depth routing.**

mass max(aij, 0) is shared across LoomMHA writes (53.4%–62.5% across ˜q,˜k, v, om), FFNM writes (27.5%–35.2%) and

embedding writes (10.0%–11.7%), while previous-token MShift reads account for 13.7%–15.2% ofP

i|aij| (Figure 8(a)).

FFNM reaches its largest share (35.2%) on value reads v, consistent with FFNM serving as the sole post-embedding

channel from the vector stream into M (Equation (9)) and with its large effect in Table 4. Plotted with writer sources on the

vertical axis (bottom to top) and reader layers on the horizontal axis, the column-max normalized routing map (Figure 8(b))

combines local relay along the diagonal with persistent horizontal bands from hub writer sources—most prominently the

embedding at early layers and writer layers 13–14 and 19 across all subsequent layers.

Figure 9 shows the head-writer attribution submatrix \[aij\] at hub **Adjacent-token rewiring on an in-context prompt.** layer 19 (selecting the top 6 readers per MRead arm and top 18 earlier LoomMHA head writers by peak |aij| across the two tokens) on "France: Madrid\\nGermany:", Paris\\nJapan: Tokyo\\nChina: Beijing\\nSpain:

where LoomPythia-2.8B predicts " Berlin" top-1 with probability 0.65. At "Germany" (Figure 9(a)), writers route selectively to distinct MRead arms—L13.H11 feeds key reads (˜k: K14, K23, K25) without feeding value or bypass reads,

whereas L13.H12 and L08.H25 feed value and bypass reads (V10, O09, O22)—forming a non-rectangular within-token pattern (Theorem 2.3) that prepares "Germany"’s horizontal keys, values and residual state. At the immediately following delimiter ":" (Figure 9(b)), LoomMHA’s strict causal mask (s \< t, Equation (8)) means that only ˜q (attending back to

"Germany" and the few-shot capitals) and omaffect the " Berlin" prediction, whereas˜k and v at ":" serve only future tokens. Correspondingly, L13.H11 and L13.H12 switch off on layer 19, while layer 19 rewires its causal query reads ˜q onto L18.H25, L15.H32 and L14.H01 (Q06, Q07, Q17, Q22) and its bypass outputs omonto L14.H06, L16.H29 and L14.H19 (O16, O21); causally freezing layer 19’s dynamic read ports at ":" to those at "Germany" alone drops P(" Berlin") from 0.65 to 0.54 (0.41 when frozen across all layers).

![Figure 8](assets/rewirable-circuits-in-transformers-with-loom-attention-b14f77dc/figure-08.png)

*Figure 8.* Matrix-stream routing in LoomPythia-2.8B across Pile validation sequences. (a) Share of positive attribution from Embedding,

LoomMHA and FFNM writes, and share of |aij| from previous-token MShift (M\[t−1\]). (b) Column-max normalized positive attribution

from each writer source (vertical, bottom to top) to each reader layer l (horizontal; gray upper triangle: causally unreachable).

![Figure 9](assets/rewirable-circuits-in-transformers-with-loom-attention-b14f77dc/figure-09.png)

*Figure 9.* Attribution submatrix \[aij\] (rows: top-18 earlier head writers Ll.Hh; columns: top-6 layer-19 MRead outputs per arm

˜q,˜k, v, om) of LoomPythia-2.8B at two consecutive tokens of an in-context prompt (next-token top-1: " Berlin", p = 0.65), showing

non-rectangular within-token wiring at "Germany" (a) and per-token rewiring onto causal ˜q and ompathways at ":" (b; hatched˜k, v

columns affect only future tokens under s \< t).

## Footnotes

1In trained models entries are rarely exactly zero; we count those below a threshold as zero (Section A.3).

i

g

2mHC requires serial sub-layers by design, and parallel vs. serial FFN placement is quality-neutral for standard Transformers, as shown by Chowdhery et al. (2023) and our own experiments.
