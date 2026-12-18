---
title: "Stable Gated DeltaNet-2: Understanding and Mitigating Recurrent State Instability"
source: "Hugging Face Daily & Monthly Papers"
source_id: "huggingface-papers"
category: "paper"
url: "https://arxiv.org/pdf/2611.34051"
author: ""
published: "2026"
fetched_at: "2026-12-17T10:21:34+00:00"
tags: []
---

# Stable Gated DeltaNet-2: Understanding and Mitigating Recurrent State Instability

_Original: https://arxiv.org/pdf/2611.34051_

Xichong Zhang1\* Xixuan Hao2\* Zhichen Liu3\* Le Zhou4\*

Zeyu Zhang5 Boyu Chen4 Mingfei Lu4 Zehao Lin4 Bo Tang1

Yonggang Zhang6† Linyun Liu7† Feiyu Xiong4 Jianlin Su8 Zhiyu Li4

1USTC 2HKUST(GZ) 3SUSTech 4SJTU 5RUC 6HKUST 7CQU 8kexue.fm

†Corresponding authors. \*Equal contribution.

## Abstract

Linear attention offers an efficient solution for long-sequence modeling via linear complexity and fixed-size recurrent states. Gated DeltaNet- 2 (GDN-2) introduces independent channel-wise control over erasure and writing, enhancing stateupdate expressiveness and in-context retrieval, yet it suffers from training failures during longcontext training. We trace these failures to the asymmetry between reading and modification directions during erasure, which yields non-normal erase operators whose directional gains accumulate across tokens, triggering exponential state growth even without new writes. To resolve this, we draw on the symmetric delta update of Kimi Delta Attention (KDA) to develop **KDA+**, which introduces independent channel-wise erase and write gates while preserving non-expansive state propagation and uses decay-regulated residual writing to preserve flexibility. Theoretically, we establish an

![Equation 1](assets/stable-gated-deltanet-2-understanding-and-mitigating-recurrent-state-instability-977520d8/eq-01.png)

T) upper bound on recurrent state growth while retaining chunkwise parallel computation. Experiments on 1.6B parameter models show that **KDA+** achieves stable training alongside improved long-context retrieval. Compared to GDN-2, it boosts the 128K average RULER score by 6.80 points in the recurrent setting and average accuracy across nine down-stream tasks by 0.62 points in the hybrid setting.

Contact: Xichong Zhang \<yyu18@mail.ustc.edu.cn\>, Xixuan Hao \<xhao390@connect.hkust-gz.edu.cn\>, Zhichen Liu \<liuzc2024@mail.sustech.edu.cn\>, Le Zhou \<zhoule116@sjtu.edu.cn\>, Yonggang Zhang \<zhangyg@ust.hk\>, Linyun Liu \<liulinyun.oo@gmail.com\>, Jianlin Su \<bojone@spaces.ac.cn\>. Zhiyu Li \<zhiyulee@icloud.com\>.

## 1. Introduction

*“A small leak will sink a great ship.”*

*– Benjamin Franklin*

The growing demand for long-context understanding and extended generation (Sun et al., 2025; Zhang et al., 2026) has made efficient sequence modeling an increasingly important challenge for large language models. To address the computational and memory bottlenecks of standard softmax attention (Llama, 2023; Lu et al., 2026), linear attention (Katharopoulos et al., 2020; Sun et al., 2023) has emerged as an efficient alternative that compresses historical information into a fixed-size recurrent state, thereby enabling linear-time sequence processing and constant memory during autoregressive decoding. Building on this approach, recent advances in gating mechanisms and delta-rule-based updates (Yang et al., 2024a; 2025; 2024b) have substantially enhanced the expressiveness of recurrent memory, enabling more fine-grained control over information retention and modification. Gated DeltaNet-2 (GDN-2) (Hatamizadeh et al., 2026) further advances this line of work by replacing the shared scalar update gate in Gated DeltaNet (GDN) (Yang et al., 2025) and Kimi Delta Attention (KDA) (Team et al., 2025) with independent channel-wise erase and write gates, supporting more expressive recurrent state updates and improved in-context retrieval. Specifically, the erase gate reweights the key coordinates used to read content for erasure, while the modification is applied along the original key, allowing more flexible selection of content for erasure.

However, we argue that **the asymmetry between the read-** **ing and modification directions during erasure in GDN-** **2 constitutes an inherent source of instability in its re-** **current dynamics**, potentially triggering catastrophic state explosion and ultimately causing training failures at long context. Our analysis shows that the asymmetric coupling between the erase gate and the key can introduce shear, pre-serving some state components while inducing additional components along other directions, as illustrated in Fig-

## KDA+

ure 1(a). The resulting non-normal erasure operator can amplify certain state directions despite all its eigenvalues having magnitude at most one. When amplified output directions of earlier transitions align with expanding input directions of subsequent transitions, these gains can accumulate across the sequence, allowing the recurrent state to continue growing to the point of numerical overflow, even after new writes cease. As Franklin famously remarked, “A small leak will sink a great ship.”

To thoroughly investigate the underlying mechanisms of this instability, we examine recurrent state dynamics and their numerical and representational consequences in practical training. At a context length of 64K, we observe numerical failures across both pretraining and post-training settings, affecting recurrent as well as hybrid GDN-2 architectures. More importantly, numerical failures represent only the most visible manifestation of a broader issue: even in runs that complete training with finite losses, individual entries of the recurrent state can exceed 1036, indicating substantial internal state amplification. Replay analysis shows that amplification from asymmetric erasure can concentrate state energy in a dominant direction and sharply reduce effective capacity before numerical failure, with little warning in the training loss. These observations highlight a fundamental limitation of loss-based monitoring and motivate a closer investigation of the underlying recurrent state dynamics that govern memory propagation over long sequences.

These findings motivate building on the symmetric delta up-date of KDA, which combines channel-wise decay with non-expansive erasure but couples erasure and writing through a shared scalar gate. We therefore propose **KDA+**, which extends this update with independent channel-wise erase and write gates. Distributing the erase gate symmetrically across the two key factors aligns the reading and modification directions, ensuring non-expansive propagation under the standard key normalization and gate constraints, as illustrated in Figure 1(b). To complement the resulting gated write, we introduce a residual writing path whose amplitude is regulated by decay. This design supports additional writing in channels where the erase gate is small while controlling the energy introduced by the residual. The update retains an input-dependent affine structure compatible with chunk-wise parallel computation.

We evaluate **KDA+** through 64K-context pretraining in recurrent and hybrid architectures, comparing language modeling, downstream performance, and long-context retrieval against KDA, GDN-2, and existing stabilization methods. The results show that controlling recurrent state amplification while retaining channelwise erase gating supports improved retrieval and downstream performance, alongside competitive language modeling quality.

In summary, our contributions lie in the following aspects:

**(a) GDN-2: Asymmetric Erasure**

## (b) KDA+ (Ours): Symmetric Erasure

*amplification*

## St

S**t−1**

## kt

## kt

Reduction

ut = bt⊙kt

## St

S**t−1**

## eut

at = bt⊙kt

## et

## et

## non-expansive

*Misalignment*

**||S**t**||**≤||S**t-1**||

*Transformation by Matrix A*

*et  channel*

*eut  channel* *Transformation by Matrix Asym*

etSt

eutSt

etSt-1

eutSt-1

*-γ*

S**t−1**

S**t−1**

Maintain

Maintain

ktSt-1

utSt-1

1-̌

ktSt

1-̌

utSt

Increase

(1-̌) ktSt-1 - γetSt-1

(1-̌) utSt-1

Decrease *ut  channel*

*kt  channel*

![Figure 1](assets/stable-gated-deltanet-2-understanding-and-mitigating-recurrent-state-instability-977520d8/figure-01.png)

**Figure 1.* Geometric comparison between GDN-2 and **KDA+**.*

- *Understanding recurrent state instability in GDN-2.* We characterize recurrent state instability in GDN-2 theoretically and empirically, showing that amplification can persist even without further writes. To the best of our knowledge, this is the first work to empirically identify training instability in GDN-2 and trace its origin to asymmetric erasure.

- *A principled stabilization mechanism for GDN-2.* We propose **KDA+**, which employs symmetric erasure to guarantee non-expansive state propagation while retaining channel-wise gating. We further introduce a decayregulated residual writing path to preserve writing flexibility without compromising the stability guarantee. The resulting formulation supports chunkwise parallel computation.

- *Comprehensive empirical evaluation.* We evaluate **KDA+** against KDA, GDN-2, and existing stabilization methods using recurrent and hybrid models pretrained on 64Ktoken sequences. Compared with GDN-2, **KDA+** improves the average RULER score at 128K by 6.80 points in the recurrent setting and average accuracy across nine downstream tasks by 0.62 percentage points in the hybrid setting, while maintaining competitive language modeling performance.

## 2. Preliminary

We consider a single attention head and omit head and layer indices. At position t, the query and key are qt, kt ∈Rdk, the value is vt ∈Rdv, and the recurrent state is St ∈ Rdk×dv. All vectors are column vectors. We use ⊙for elementwise multiplication and Diag(x) for the diagonal matrix with diagonal x.

### 2.1. Linear Attention and the Gated Delta Rule

Linear attention accumulates historical key–value associations in a fixed-size matrix state and retrieves them using the current query (Katharopoulos et al., 2020). Following recent

## KDA+

delta-rule models (Yang et al., 2024b; 2025), we adopt the linear-kernel formulation without an attention normalizer:

![Equation 2](assets/stable-gated-deltanet-2-understanding-and-mitigating-recurrent-state-instability-977520d8/eq-02.png)

Each outer product adds a new association to the memory, whose dimensions are independent of sequence length. This additive update does not explicitly revise the content already associated with the incoming key.

The delta rule corrects an existing association using the residual between the incoming value and the value retrieved from memory (Schlag et al., 2021; Yang et al., 2024b). For a scalar update gate βt ∈\[0, 1\], DeltaNet applies

![Equation 3](assets/stable-gated-deltanet-2-understanding-and-mitigating-recurrent-state-instability-977520d8/eq-03.png)

![Equation 4](assets/stable-gated-deltanet-2-understanding-and-mitigating-recurrent-state-instability-977520d8/eq-04.png)

Here, S⊤ t−1ktis the value predicted by the current memory. We consider ℓ2-normalized keys, ∥kt∥2 = 1, throughout the delta-rule recurrences below. The expanded form separates the removal of retrieved content from the insertion of the new value. Both operations are controlled by the same scalar gate βt. Gated DeltaNet introduces a forget gate that decays the existing memory before applying the delta-rule correction (Yang et al., 2025). The resulting update takes the form

![Equation 5](assets/stable-gated-deltanet-2-understanding-and-mitigating-recurrent-state-instability-977520d8/eq-05.png)

## S

Gated DeltaNet uses a scalar decay, Dt = dtI with dt ∈ (0, 1\]. Kimi Delta Attention instead uses Dt = Diag(dt), where dt ∈(0, 1\]dkcontains a separate decay factor for each key channel (Team et al., 2025). Setting Dt = I recovers DeltaNet. Although KDA provides finer control over forgetting, its erase and write operations remain tied to the same scalar update gate.

### 2.2. Gated DeltaNet-2

GDN-2 replaces the shared scalar update gate with separate channel-wise gates for erasing and writing (Hatamizadeh et al., 2026). Let bt ∈(0, 1)dkand wt ∈(0, 1)dvdenote the erase and write gates, respectively.

Retaining KDA’s diagonal decay, GDN-2 updates the state as

![Equation 6](assets/stable-gated-deltanet-2-understanding-and-mitigating-recurrent-state-instability-977520d8/eq-06.png)

## S

The erase gate weights the key coordinates used to retrieve old content for removal, while the write gate scales the value coordinates committed to memory. These gates are input-dependent and parameterized independently.

GDN-2 allows the erase operation to read and modify the state along different directions. In GDN and KDA, both

the retrieval of old content and the subsequent modification use the key kt. In GDN-2, retrieval uses bt ⊙kt, while the modification is still applied along kt. These vectors need not be parallel, so the erase matrix I −kt(bt ⊙kt)⊤need not be symmetric. This structural change arises from the channel-wise erase gate; the independent write gate determines the content injected into the state. The recurrence reduces to KDA when bt = βt1dk and wt = βt1dv, and further reduces to Gated DeltaNet when Dt = dtI.

GDN-2 evaluates the same recurrence through chunkwise parallel computation during training (Hatamizadeh et al., For chunks of length C, let S\[n\] = SnC de- 2026). note the state entering chunk n, which contains positions nC + 1, . . . , (n + 1)C; its exit state is S\[n+1\] = S(n+1)C. Token interactions within each chunk are computed through parallel matrix operations, while the boundary states carry information between successive chunks.

## 3. Understanding State Instability in GDN-2

In GDN-2, the asymmetric coupling between the channelwise erase gate and the key yields a generally non-normal erase operator, breaking the non-expansiveness guaranteed by symmetric erasure in GDN and KDA. Across time-varying transitions, directional gains from this non-normality can accumulate when amplified state directions align with subsequent expanding directions, allowing stored memory to grow even after new writes cease. In the following, we theoretically formalize this mechanism (Section 3.1) and show that it manifests in long-context training as both sudden numerical failures and extreme state excursions hidden beneath normal loss trajectories (Section 3.2).

### 3.1. Theoretical Analysis

GDN-2 employs channel-wise erase gates to offer fine-grained control over recurrent states. Erasure reads the decayed recurrent state DtSt−1 using the gated key bt ⊙kt and applies the resulting modification along the original key kt. The stability question is whether this asymmetric modification can amplify the recurrent state even when every gate entry lies in (0, 1).

The nontrivial action of erasure is confined to the subspace spanned by the key and its gated counterpart. Omitting the time index, let a = b⊙k and A = I−**ka**⊤. For ∥k∥2 = 1, choose e∥= k and decompose

![Equation 7](assets/stable-gated-deltanet-2-understanding-and-mitigating-recurrent-state-instability-977520d8/eq-07.png)

![Equation 8](assets/stable-gated-deltanet-2-understanding-and-mitigating-recurrent-state-instability-977520d8/eq-08.png)

## ka

where e⊥is a unit vector orthogonal to e∥; when γ = 0, any such vector may be chosen. Expressing **Ae**∥= (1 −µ)e∥ and **Ae**⊥= e⊥−γe∥in this orthonormal basis gives the

## KDA+

two-dimensional representation

![Equation 9](assets/stable-gated-deltanet-2-understanding-and-mitigating-recurrent-state-instability-977520d8/eq-09.png)

## T

with the identity acting on the orthogonal complement. Here, µ controls attenuation along the key, while γ measures the shear. It means that an orthogonal component is retained while contributing an additional component along the key. This coupling depends jointly on the erase gate and the key.

Nonzero shear γ creates directions in which erasure amplifies the recurrent state. The following theorem gives the exact maximum gain of a single erasure step.

**Theorem 3.1** (Single-step amplification in GDN-2). *Let* A = I −k(b ⊙k)⊤*, where* dk ≥2*,* ∥k∥2 = 1*, and* b ∈\[0, 1\]dk*. With* µ *and* γ *defined in Eq.* (5)*, its operator* *spectral norm is*

![Equation 11](assets/stable-gated-deltanet-2-understanding-and-mitigating-recurrent-state-instability-977520d8/eq-11.png)

![Equation 12](assets/stable-gated-deltanet-2-understanding-and-mitigating-recurrent-state-instability-977520d8/eq-12.png)

*In particular,* ∥A∥2 = 1 *if and only if* γ = 0*, equivalently,* a *and* k *are collinear. Otherwise,* ∥A∥2 \> 1*.*

The proof is given in Appendix A.1. The spectral norm ∥A∥2 measures the maximum amplification factor of the recurrent state norm, maxS̸=0 ∥**AS**∥F /∥S∥F . Accordingly, Theorem 3.1 shows that erasure alone can increase the energy of recurrent state, defined as E(S) = ∥S∥2 F, even without any new write. For GDN and KDA, scalar erase gating gives a = βk and γ = 0, recovering non-expansive symmetric erasure. As a simple example of the geometry in Figure 1, consider a single-column recurrent state St = e⊥. When γ \> 0, erasure gives

![Equation 13](assets/stable-gated-deltanet-2-understanding-and-mitigating-recurrent-state-instability-977520d8/eq-13.png)

## AS ee

This amplification can persist in the full transition M = **AD**. In particular, an admissible scalar decay D = dI with

![Equation 14](assets/stable-gated-deltanet-2-understanding-and-mitigating-recurrent-state-instability-977520d8/eq-14.png)

The analysis of a single update shows that a full transition Mt = AtDt can increase recurrent state energy even without a new write. Along a token sequence, the recurrent state evolves through successive transitions that depend on the input. Their composition determines whether this amplification can persist. Suppose no further content is written after token s. The recurrent state at token t \> s then satisfies

![Equation 15](assets/stable-gated-deltanet-2-understanding-and-mitigating-recurrent-state-instability-977520d8/eq-15.png)

where Φt:s+1 = Mt · · · Ms+1. When an amplified output direction of Mj aligns with an expanding input direction of

Mj+1, the transition at the next token can amplify it further. Repeated alignment across tokens can therefore allow gains to accumulate, posing a risk of sustained recurrent state energy growth even after writing has ceased.

Such alignment can be realized by an admissible sequence of GDN-2 updates, yielding unbounded recurrent state growth after a single finite write. **Corollary 3.2** (Unbounded growth without further writes). *There exist normalized keys, together with erase, write, and* *decay gates whose entries lie in* (0, 1)*, such that the GDN-2* *recurrence, initialized at* S0 = 0*, satisfies*

![Equation 10](assets/stable-gated-deltanet-2-understanding-and-mitigating-recurrent-state-instability-977520d8/eq-10.png)

*after a finite nonzero write at the first token, even with no* *writes at subsequent tokens.*

Appendix A.2 provides an explicit example that alternates two admissible transitions with Mb = M⊤ aand λ = σmax(Ma)2\> 1. Starting from an initial write along a leading right singular direction of Ma, each pair returns the recurrent state to the same direction and multiplies its norm by λ, yielding exponential growth without further writes.

In summary, the asymmetric coupling between the erase gate and the key in GDN-2 can yield a non-normal erase operator with expanding directions, breaking the non-expansiveness of symmetric erasure in GDN and KDA. When amplified output directions align with expanding input directions at subsequent tokens, the gains can accumulate, allowing sustained growth in recurrent state energy without further writes and creating a risk of numerical overflow in finite precision arithmetic. The analysis establishes the existence of such trajectories, while the occurrence and extent of amplification in practical training depend on how the transitions induced by the token sequence and learned parameters interact with the recurrent state.

### 3.2. Empirical Characterization

To examine how the amplification mechanism identified above manifests in training, we study GDN-2 under pre-training, post-training, and post-training after pretraining, using Pure Linear and Hybrid architectures with four combinations of data and initialization seeds. Pretraining uses 64K sequences to examine accumulated gains over long uninterrupted recurrent state propagation. We record a numerical failure when the training loss becomes NaN (not a number) and prevents further training. Across the two architectures, Table 1 reports failures in 3 of 8 pretraining runs and 4 of 8 post-training runs; all five post-training stages launched after successful pretraining complete. Detailed evaluation protocols and failure accounting are provided in Appendix B.1.

Replaying one failed pretraining run traces its loss NaN to

## KDA+

**Table 1.* Training failures across regimes and architectures. The designated trajectories and additional repeats are detailed in Appendix B.1.*

![Figure 2](assets/stable-gated-deltanet-2-understanding-and-mitigating-recurrent-state-instability-977520d8/figure-02.png)

**Figure 2.* The trace of a training failure. recurrent state amplification that persists without further writes. Figure 2(a) shows GDN-2 failing at step 2,058, alongside the training trajectories of GDN and KDA. On the triggering sequence, Figure 2(b) shows sustained growth in the GDN-2 recurrent state norm, with overflow observed at token 52,736 and nonfinite values subsequently reaching the logits and loss. GDN and KDA do not exhibit the same growth in the corresponding replay. To isolate propagation, Figure 2(c) retains the first 64 token updates and sets sub-sequent write terms to zero, while holding the extracted keys, gates, and decay factors fixed. The recurrent state then follows Eq. (9) with s = 64. GDN and KDA decay after writes cease, whereas GDN-2 continues to grow. This trajectory exhibits the mechanism established in Corollary 3.2 on a real token sequence. The non-normal erase operator At induced by the asymmetric coupling between the erase gate and the key permits expanding directions; when amplified output directions align with expanding input directions at subsequent tokens, gains can accumulate and drive recurrent state growth even without further writes.*

This amplification is accompanied by a loss of effective representational dimensions before numerical overflow. Following Nazari & Rusch (2026), we measure the effective

![Equation 16](assets/stable-gated-deltanet-2-understanding-and-mitigating-recurrent-state-instability-977520d8/eq-16.png)

rank usingSS to characterize the effective capacity of the recurrent state. In Figure 2(d), the capacity of recurrent state using GDN-2 rapidly approaches one and remains near this value. The concentration of energy into a single dominant direction reflects degraded utilization of the recurrent state’s representational dimensions.

Extreme recurrent state magnitudes also occur during runs that eventually complete training. Table 4 in Appendix B.3 shows that the Pure Linear model with Seed 2 completes pretraining even though the largest recorded absolute recurrent state entry during training reaches 3.157 × 1036. Such values remain within the finite representable range of FP32, so substantial amplification need not immediately produce loss NaN. These observations connect asymmetric erasure and accumulated transition gains to recurrent state growth in actual training, with consequences ranging from numerical overflow to extreme values along otherwise successful training trajectories. They motivate directly controlling the gain of recurrent state propagation.

## 4. KDA+ Methodology

The analysis above shows that the asymmetric coupling between the channel-wise erase gate and the key in GDN-2 can amplify the recurrent state. *Can we retain the fine-grained* *control of erase while restoring non-expansive recurrent* *state propagation?* To this end, we propose **KDA+**, which restores non-expansive propagation through symmetric erasure and introduces a residual write, regulated by decay, to supplement writing suppressed by symmetric gating.

### 4.1. Symmetric Erasure and Residual Writing

In KDA, the erase operator in Eq. (3) admits the symmetric factorization Ikk We extend this structure to channel-wise erase control by applying√bt elementwise to both key factors, keeping the reading and modification directions aligned. Defining ut =√bt ⊙kt gives the symmetric erase operator

![Equation 17](assets/stable-gated-deltanet-2-understanding-and-mitigating-recurrent-state-instability-977520d8/eq-17.png)

![Equation 18](assets/stable-gated-deltanet-2-understanding-and-mitigating-recurrent-state-instability-977520d8/eq-18.png)

![Equation 19](assets/stable-gated-deltanet-2-understanding-and-mitigating-recurrent-state-instability-977520d8/eq-19.png)

This preserves the diagonal attenuation of the original GDN- 2 operator,A

![Equation 20](assets/stable-gated-deltanet-2-understanding-and-mitigating-recurrent-state-instability-977520d8/eq-20.png)

Using ut for reading, modification, and writing, we can rewrite the delta update in this symmetric formulation as

![Equation 21](assets/stable-gated-deltanet-2-understanding-and-mitigating-recurrent-state-instability-977520d8/eq-21.png)

## S DS u

where zt = wt ⊙vt is the gated value. This retains the delta update structure and ensures non-expansive recurrent state propagation. Equation (12) recovers the KDA recurrence in Eq. (3) when bt = βt1dk and wt =√βt1dv. However,

![Figure 3](assets/stable-gated-deltanet-2-understanding-and-mitigating-recurrent-state-instability-977520d8/figure-03.png)

(a) Block Design

+ × N

SwiGLU

MLP

RMSNorm

+

KDA+

RMSNorm

(b) KDA+

Diagonal Decay

St−1

Dt

**Figure 3.* **KDA+** architecture and recurrent state update.*

as bt,i approaches zero, both erasure and the base write in channel i vanish. This tightly couples erasing stored content with injecting new information, restricting the ability to write while suppressing erasure.

To supplement the suppressed writes, we introduce a residual along kt−ut and regulate its amplitude by decay. Decay retains a fraction d2 t,iof the recurrent state energy in channel i. We therefore scale the residual by the square root of the complementary fraction,

q rt =

1 −d2 t⊙(kt−ut). (13)

As dt,i approaches one, the residual write vanishes in that channel; stronger decay permits a larger additional write. The complete update becomes

St = Asym DtSt−1 + (ut + rt)z⊤ t. (14)

t

Beyond non-expansive propagation, this design yields a tighter bound on recurrent state energy under continued writing. Section 4.2 establishes that its growth is controlled by cumulative write energy, .

![Equation 23](assets/stable-gated-deltanet-2-understanding-and-mitigating-recurrent-state-instability-977520d8/eq-23.png)

Figure 3 shows the architecture and the two write contributions. We retain the gate parameterization of GDN- 2 (Hatamizadeh et al., 2026), using separate sigmoid projections for the erase bt and write gates wt and the same exponential decay parameterization with rates constrained by softplus. Queries and keys follow the original ℓ2 normalization; ut and rt retain their gate-dependent magnitudes without further normalization.

### 4.2. Stability Guarantees

Symmetric erasure removes the expanding directions identified in Theorem 3.1. For the transition Mt = Asym Dt in t Eq. (14), this prevents recurrent state amplification in the absence of new writes.

**Proposition** **4.1** (Non-expansive transitions without writes). *The symmetric erase operator in* **KDA+** *satisfies* ∥2 ≤1*, and the corresponding transition obeys*

![Equation 22](assets/stable-gated-deltanet-2-understanding-and-mitigating-recurrent-state-instability-977520d8/eq-22.png)

∥Mt∥2 ≤∥dt∥∞≤1. (15)

*When the write term at token* t *is zero, the recurrent state* *therefore satisfies* ∥St∥F ≤∥dt∥∞∥St−1∥F ≤∥St−1∥F *.*

*Proof.* Key normalization and the erase gate parameterization give ∥ut∥2 2= P

ibt,ik2 t,i≤∥kt∥2 2≤1. Hence 0 ⪯Asym ⪯I. As in the analysis of symmetric erasure in GDN and KDA in Section 3.1, the erase operator has spectral norm at most one. By submultiplicativity, ∥Mt∥2 ≤∥Asym ∥2∥Dt∥2 ≤∥dt∥∞≤1. With no new write, St = MtSt−1, which gives the stated Frobenius norm bound.

t t

Consequently, if writes cease after position s, then ∥St∥F ≤ ∥Φt:s+1∥2∥Ss∥F ≤∥Ss∥F for every t \> s, using the propagation notation from Eq. (9). With continued writing, the recurrent state can grow through the accumulation of new content, with each contribution propagated with gain at most one. Expanding Eq. (14) gives ST = , with empty products

![Equation 24](assets/stable-gated-deltanet-2-understanding-and-mitigating-recurrent-state-instability-977520d8/eq-24.png)

## KDA+

equal to I. Together with |(ut + rt)i| ≤|kt,i|, this yields

T X

∥(ut + rt)z⊤ t∥F t=1

∥ST ∥F ≤∥S0∥F +

(16)

T X

∥ktz⊤ t∥F. t=1

≤∥S0∥F +

Appendix C.1 gives the coordinatewise argument. This bound has the same additive form as recurrent state accumulation in the Linear Transformer of Katharopoulos et al. (2020). For S0 = 0 and ∥vt∥2 ≤V , it gives ∥ST ∥F ≤TV , since ∥zt∥2 = ∥wt ⊙vt∥2 ≤∥vt∥2.

√ Decay regulation tightens this bound from O(T) to O(

T) by jointly controlling propagation and writing.

**Proposition 4.2** (Recurrent state norm bound). *Consider* *the* **KDA+** *recurrence in Eq.* (14)*, initialized at* S0 = 0*. If* ∥vt∥2 ≤V *for all tokens, with a constant* V \> 0*, then for* *every* T ≥1*,*

![Equation 28](assets/stable-gated-deltanet-2-understanding-and-mitigating-recurrent-state-instability-977520d8/eq-28.png)

The proof in Appendix C.2 jointly bounds propagation and writing, without requiring decay factors to remain uniformly below one. Symmetric erasure eliminates the exponential amplification through transition products identified in Sec- √ tion 3.1, while decay regulation further provides an O(

T) bound on the recurrent state norm under bounded values and zero initialization. Removing decay regulation preserves √ non-expansive transitions but need not admit an O(

T) bound with a constant independent of the gate values, as shown in Appendix C.3.

### 4.3. Chunkwise Parallel Training

Now we show that **KDA+** can keep the same chunkwise structure as GDN and KDA. Its transition remains Diagonal- Plus-Low-Rank (DPLR), while the residual path contributes an additional input-dependent write. Defining the modification vector δt = zt −(DtSt−1)⊤ut, then Eq. (14) becomes

γ0 = 1, where exponentials are applied elementwise. Let ∆, Z ∈RC×dvcontain rows δ⊤ iand z⊤ i, respectively, and define the decay-weighted factors

Ei,: = (γi ⊙ui)⊤, ¯Ui,: = (ui ⊘γi)⊤, ¯Ri,: = (ri ⊘γi)⊤.

(19)

where ⊘denotes element-wise division. The causal interactions are

![Equation 25](assets/stable-gated-deltanet-2-understanding-and-mitigating-recurrent-state-instability-977520d8/eq-25.png)

![Equation 26](assets/stable-gated-deltanet-2-understanding-and-mitigating-recurrent-state-instability-977520d8/eq-26.png)

Here, the strictly lower triangular masks restrict interactions to earlier positions. Thus, L∆and JZ capture the effects of past delta corrections and residual writes, respectively, giving

![Equation 27](assets/stable-gated-deltanet-2-understanding-and-mitigating-recurrent-state-instability-977520d8/eq-27.png)

The DPLR transition determines the coefficient matrix IC + L, while the residual path adds −JZ to the right-hand side. Since JZ depends only on inputs within the chunk, it can be precomputed independently of the incoming state and incorporated into the same triangular solve.

To separate the incoming-state dependence, we define the erase-side and write-side WY auxiliaries W and U through

W U E (IC −J)Z (IC + L) = . (22)

Both auxiliaries depend only on chunk inputs and can therefore be computed independently across chunks. Once the incoming state is available, the corrections are recovered as

![Equation 29](assets/stable-gated-deltanet-2-understanding-and-mitigating-recurrent-state-instability-977520d8/eq-29.png)

The final state and all token outputs within the chunk are computed by aggregating contributions from the incoming state and both update paths. Define the factors propagated to the chunk boundary as Utail = ¯U Diag(γC) and Rtail = ¯R Diag(γC). For output computation, let (Qγ)i,: = (γi ⊙ qi)⊤and define

![Equation 30](assets/stable-gated-deltanet-2-understanding-and-mitigating-recurrent-state-instability-977520d8/eq-30.png)

![Equation 31](assets/stable-gated-deltanet-2-understanding-and-mitigating-recurrent-state-instability-977520d8/eq-31.png)

## rz

Each token introduces a single state-dependent correction δt, while the residual write rtz⊤ tis fully determined by the input. The residual contributions therefore enter the correction equations as known terms on the right-hand side. Since each correction depends only on earlier corrections, these equations form a single unit lower triangular system over the token positions within a chunk.

Consider a chunk of C tokens, with local indices i = 1, . . . , C and initial state Sin. Following the decay factorization used in GDN-2, write di = exp(gi) and define Pi  the cumulative decay vector γi = exp j=1gj , with

These masks include the diagonal because each output reads the state after the current update. The outgoing state and output block are then

Sout = Diag(γC)Sin + (Utail)⊤∆+ R⊤ tailZ,

![Equation 32](assets/stable-gated-deltanet-2-understanding-and-mitigating-recurrent-state-instability-977520d8/eq-32.png)

where row i of O is o⊤ i. Together, these expressions complete the forward computation within each chunk, yielding all token outputs and the state passed to the next chunk.

Together, Eqs. (22) and (24) organize the complete **KDA+** update into the standard chunkwise parallel framework.

## KDA+

The auxiliary matrices can be prepared independently for each chunk, followed by recurrent state propagation across chunks and parallel computation of the output blocks. Within this schedule, residual writing contributes additional matrix products to the correction, state, and output computations while retaining the same C × C triangular system size. **KDA+** can therefore reuse the chunkwise training structure of delta-rule models, with linear complexity in sequence length for fixed chunk size and head dimensions.

## 5. Experiments

### 5.1. Experimental Setup

5.1.1. DATASETS

In this work, we train models through 64K-context pretraining on Prolong dataset (Gao et al., 2025). We merge the 64K and 512K ProLong data, retokenize the combined corpus with the TinyLlama (Zhang et al., 2024) tokenizer, and repack it into uniform sequences of 64K tokens. The resulting training stream contains approximately 82.78B tokens and uses next-token prediction over all non-padding tokens. Recurrent states are reset at each training-sample boundary and propagate continuously across documents within each packed sequence.

5.1.2. BASELINES

We compare **KDA+** with four baselines under the same training protocol. KDA (Team et al., 2025) provides a direct reference for evaluating our extensions to the symmetric delta update, while GDN-2 (Hatamizadeh et al., 2026) enables comparison with independent channel-wise gating under asymmetric erasure. D-Clip (Su, 2026) caps each decay factor at 1/∥At∥2, making the full transition non-expansive through stronger decay while preserving the original erase gate. β-Guard (Hatamizadeh, 2026) instead shrinks channelwise deviations of the erase gate from its key-weighted mean when needed to satisfy a sufficient condition for non-expansive transitions, preserving both this mean and the original decay. Both methods retain the original GDN-2 write term. In comparison, **KDA+** combines symmetric erasure with decay-regulated residual writing, as described in Section 4.1.

5.1.3. EVALUATION AND IMPLEMENTATION

**Evaluation.** Following (Hatamizadeh et al., 2026), we assess zero-shot common-sense reasoning on nine tasks: PIQA (Bisk et al., 2020), HellaSwag (Zellers et al., 2019), WinoGrande (Sakaguchi et al., 2020), ARC-C and ARC- E (Clark et al., 2018), OpenBookQA (Mihaylov et al., 2018), SocialIQA (Sap et al., 2019), BoolQ (Clark et al., 2019), and LAMBADA (Paperno et al., 2016). We use normalized accuracy for PIQA, HellaSwag, ARC-C, ARC-

E, and OpenBookQA, and accuracy for the remaining tasks. For language modeling, we report WikiText (Merity et al., 2016) perplexity at 8K, 16K, 32K, and 64K windows, together with LAMBADA perplexity. We evaluate long-context retrieval capabilities on 11 task types from RULER (Hsieh et al., 2024). Specifically, S1, S2, S3, and MK1 correspond to niah single 1, niah single 2, niah single 3, and niah multikey 1, respectively. The other tasks include Multi-Query (MQ), Multi-Value (MV), Common-Word Extraction (CWE), Frequent-Word Extraction (FWE), Question Answering on HotpotQA (QA- H) and SQuAD (QA-S), and Variable Tracking (VT). Evaluation uses context lengths of 32K, 64K, and 128K.

**Implementation.** We consider two distinct 20-layer architectures with different attention configurations. The first is a recurrent model consisting exclusively of linear-attention layers, while the second adopts a hybrid design that repeats three linear-attention layers followed by one full-attention layer five times. Full attention covers the entire causal context. Both architectures use a hidden size of 2,304 and an FFN intermediate size of 6,208. Each linear-attention layer has 16 heads with 128-dimensional keys and values. GDN-2 and **KDA+** have equal parameter counts within each architecture, approximately 1.60B for the recurrent model and 1.55B for the hybrid model.

All main-comparison models are randomly initialized and trained for one data epoch, comprising 39,473 optimizer steps with a global batch of 32 sequences, or approximately 2.10M token positions per step. We use AdamW with β1 = 0.9, β2 = 0.95, weight decay 0.1, and gradient clipping at 1.0. The learning rate increases linearly over 500 warmup steps and then remains constant at 3 × 10−4. Training uses BF16 mixed precision and full activation recomputation on 16 NVIDIA H800 GPUs per run. Main performance comparisons use initialization seed 42 and data-order seed 2026, and evaluate the final checkpoint at step 39,473.

### 5.2. Main Results

To demonstrate the effectiveness of **KDA+**, we compare it against four representative baselines, including GDN- 2, KDA, D-Clip, and β-Guard, across both Recurrent and Hybrid architectures. We evaluate their downstream task performance, language modeling quality, and long-context retrieval capabilities. The results are reported in Table 2 and 3.

**Downstream Performance and Language Modeling.** Table 2 reports the downstream task accuracy and language modeling perplexity of different methods under the Recurrent and Hybrid settings. Under the Recurrent setting, our method achieves an average downstream accuracy of 50.39%, matching the original GDN-2 while outperforming D-Clip, β-Guard, and KDA. On WikiText, our method

![Table 2](assets/stable-gated-deltanet-2-understanding-and-mitigating-recurrent-state-instability-977520d8/table-01.png)

**Table 2.* Performance comparison on zero-shot common-sense reasoning and language modeling. Bold and underlined values indicate the best and second-best results within each setting, respectively.*

Accuracy (%) ↑ WikiText PPL ↓ LAMBADA Method PPL ↓ **Average** PIQA Hella Wino Open Social Grande ARC-C ARC-E BoolQ LAMBADA 8K 16K 32K 64K Swag BookQA IQA

*Recurrent Setting*

**50.39** **55.56** **7.856** GDN-2 71.27 52.21 56.35 30.29 54.42 35.20 40.12 58.04 7.849 7.838 7.825 7.804 **41.76** D-Clip 49.10 70.67 51.65 55.96 28.41 53.11 34.60 51.99 53.72 7.889 7.877 7.873 7.871 8.691 β-Guard **57.46** 48.89 70.29 51.46 29.69 55.05 32.80 41.15 50.89 51.25 7.858 7.835 7.820 7.806 9.543 **71.60 52.95** **31.31** **37.00** **7.697 7.695 7.688 7.677** KDA 49.02 56.99 53.70 40.53 44.13 53.00 9.250

**Ours** **50.39** **58.71** **59.69** 71.44 51.57 54.93 30.20 34.80 39.87 52.28 7.801 7.788 7.776 7.759 9.333

*Hybrid Setting*

**56.91** 7.546 **7.507 7.495 7.493** GDN-2 49.91 70.95 52.05 28.67 53.75 34.80 41.56 56.91 53.64 9.001 **72.09** 52.50 **31.31** **56.27** **35.00** **7.542** 7.515 7.518 7.519 D-Clip 50.29 55.96 41.10 54.07 54.30 8.277 β-Guard **8.153** 49.68 71.00 51.76 54.46 30.29 52.31 32.60 41.45 57.83 55.42 7.601 7.572 7.562 7.561 71.65 **52.59** **55.75** KDA 50.36 56.43 30.63 55.64 34.00 41.20 55.38 7.544 7.510 7.504 7.504 8.399

**Ours** **50.53** **35.00** **41.66** **59.42** 70.73 52.29 54.06 29.78 56.23 55.64 7.594 7.564 7.557 7.558 8.586

consistently achieves lower perplexity than GDN-2, D-Clip, and β-Guard across all evaluated context windows from 8K to 64K, with PPLs of 7.801, 7.788, 7.776, and 7.759, respectively. KDA, however, achieves lower perplexity, indicating that different recurrent update designs exhibit distinct trade-offs in language modeling performance.

Under the Hybrid setting, our method achieves the highest average downstream accuracy of 50.53%, improving over GDN-2 by 0.62 percentage points and slightly outperforming KDA (50.36%) and D-Clip (50.29%). On WikiText, our method exhibits slightly higher perplexity than GDN-2, D-Clip, and KDA, while remaining comparable to β-Guard, with relatively small differences across context windows.

**Long-Context Retrieval**. Table 3 evaluates the ability of different methods to retrieve and utilize historical information at context lengths of 32K, 64K, and 128K. In the Recurrent setting, our method achieves the highest average RULER scores across all three context lengths, reaching 17.35, 16.34, and 11.62, respectively. Notably, at 128K, our method achieves 11.62, outperforming GDN-2 (4.82), D-Clip (7.02), β-Guard (10.82), and KDA (9.96). A similar trend is observed on NIAH, where our method achieves the best results at 32K and 64K, with scores of 29.90 and 29.10, respectively. At 128K, however, β-Guard and KDA slightly outperform our method.

For the Hybrid setting, our method achieves the highest average RULER score at 32K, reaching 31.72 and outperforming D-Clip (30.37) and the other baselines. At 64K, our method achieves 18.69, slightly below β-Guard (19.13), while outperforming D-Clip, GDN-2, and KDA. At 128K, β-Guard and D-Clip achieve slightly higher scores of 10.52 and 8.85, respectively, compared with 8.78 for our method.

Furthermore, our method exhibits a particularly pronounced advantage on Variable Tracking, achieving scores of 31.88 and 17.80 at 32K and 64K, respectively, substantially outperforming all other baselines. These results demonstrate that **KDA+** maintains strong historical information retrieval capabilities across different context lengths and architectural settings, with particularly competitive long-context retrieval performance under the Recurrent setting.

**Overall Analysis**. Taken together, **KDA+** achieves a favorable balance between recurrent state stability and modeling capability. Compared with stabilization methods such as D-Clip and β-Guard, which constrain state propagation or erasure strength, our method retains channel-wise gating and flexible information writing while achieving competitive performance across multiple language modeling and long-context retrieval benchmarks. In particular, under the Recurrent setting, our method consistently achieves the highest average RULER scores across all three evaluated context lengths. These results suggest that effective control of recurrent state amplification can be achieved without sacrificing the model’s ability to utilize long-term historical information through a carefully designed combination of state erasure and information writing mechanisms.

**Ablation Studies.** To investigate the effectiveness of different components of **KDA+**, we conduct ablation studies on different components. Figure 4 presents ablation results to examine the contributions of residual writing (RW) and decay regulation (DR). *Ours w/o RW* removes residual writing by setting rt = 0 in Eq. (14), yielding I −ut(ut)⊤ DtSt−1 + utz⊤  t. *Ours w/o DR* re- St = p moves the factor

1 −d2 tfrom the residual write, giving rt = kt −ut. The total write key then becomes kt, re-

![Table 3](assets/stable-gated-deltanet-2-understanding-and-mitigating-recurrent-state-instability-977520d8/table-02.png)

**Table 3.* RULER benchmark results (%) at 32K, 64K, and 128K context lengths. NIAH denotes the average score across four needle-in-a-haystack tasks (S1, S2, S3, and MK1). The remaining metrics cover multi-query (MQ), multi-value (MV), common-word extraction (CWE), frequent-word extraction (FWE), question answering on HotpotQA (QA-H) and SQuAD (QA-S), and variable tracking (VT).*

*Recurrent Setting*

**Model** **Seq Len** **Avg.** **NIAH** **MQ** **MV** **CWE** **FWE** **QA-H** **QA-S** **VT**

**12.60** **4.84** 32K 15.85 28.65 4.40 10.00 0.20 19.73 7.95 **11.60** **6.95** 64K 12.95 24.45 2.25 4.30 0.20 13.33 6.04 **2.40** 128K 4.82 2.35 2.55 0.32 12.87 11.80 6.15 7.48

GDN-2

**35.40** **12.60** 32K 17.34 27.80 5.15 11.40 5.40 6.93 2.68 **5.45** **34.13** **7.08** 64K 11.94 15.75 3.35 1.60 10.60 6.15 **3.00** **29.53** 128K 7.02 6.45 2.25 0.50 10.60 5.42 0.12

D-Clip

**11.90** 32K 16.29 29.60 4.05 6.20 16.33 11.60 7.40 3.28 64K 15.27 28.25 2.15 3.05 2.04 25.80 11.40 6.55 4.00 **17.95** **12.00** 128K 10.82 1.70 2.40 0.32 18.20 5.93 6.68

β-Guard

**9.62** 32K 16.51 27.75 2.55 5.70 31.33 11.40 7.60 2.40 **3.14** 64K 14.55 27.05 2.00 2.85 24.47 8.60 6.87 3.88 **1.24** 128K 9.96 17.85 2.30 2.35 11.53 8.80 6.07 5.84

KDA

**17.35** **29.90** **7.15** **8.80** 32K 8.80 2.70 30.13 10.40 3.28 **Ours** **16.34** **29.10** **3.50** 64K 5.10 0.48 32.33 9.60 6.13 6.24

**11.62** **2.40** **6.42** **8.88** 128K 17.30 2.55 0.40 27.20 10.80

*Hybrid Setting*

**Model** **Seq Len** **Avg.** **NIAH** **MQ** **MV** **CWE** **FWE** **QA-H** **QA-S** **VT**

**10.27** 32K 25.39 50.80 18.70 23.20 0.36 4.53 19.00 0.00 64K 15.50 27.20 10.15 17.70 0.08 14.33 12.40 7.07 0.00 128K 8.57 11.85 2.00 6.50 0.02 20.27 11.80 6.33 0.00

GDN-2

**62.00** **28.10** **25.50** 32K 30.37 2.94 4.60 17.20 6.73 1.00 **33.30** **18.25** **20.20** 64K 18.65 0.56 11.93 12.80 5.37 2.84 **13.70** **10.40** **12.10** 128K 8.85 0.16 4.07 10.80 4.93 0.08

D-Clip

**25.87** 32K 27.40 51.45 16.70 19.85 0.06 21.00 8.87 3.24 **19.13** **32.33** 64K 30.90 12.95 18.60 0.04 14.00 7.00 1.92 **10.52** **7.22** 128K 13.30 6.50 10.50 0.04 25.27 13.00 0.00

β-Guard

**21.40** 32K 24.31 42.55 16.85 22.35 1.92 22.47 6.93 5.28 **14.80** **7.27** 64K 14.49 21.95 9.80 13.45 0.30 24.47 1.48 **31.73** **14.20** 128K 8.20 8.00 2.65 4.20 0.08 5.22 0.08

KDA

**31.72** **4.34** **31.88** 32K 59.05 22.60 22.55 12.67 12.20 6.47

**Ours** **1.30** **17.80** 64K 18.69 29.90 17.10 18.90 14.53 10.80 5.57

**0.72** **2.80** 128K 8.78 11.75 8.10 10.80 13.53 10.00 3.67

![Equation 33](assets/stable-gated-deltanet-2-understanding-and-mitigating-recurrent-state-instability-977520d8/eq-33.png)

DtSt−1 + ktz⊤ sulting in S t. Figure 4(a) reports the average zero-shot accuracy across the nine benchmarks in Table 2, while Figure 4(b) reports WikiText-2 token perplexity, both with an 8K context. Figure 4(c) reports the mean score over four RULER retrieval tasks (`NIAH` single-1/2/3 and multikey-1) at 32K, 64K, and 128K context lengths, averaging all 12 task–length combinations equally.

Removing either component consistently degrades performance across the evaluated metrics. Specifically, removing RW reduces the short-task average accuracy from 50.39% to 49.43% and the RULER score from 25.43 to 22.22, accompanied by an increase in WikiText perplexity from 7.8004 to 7.8104. This demonstrates the importance of residual writing in recovering writing capacity suppressed by symmetric erasure. Removing DR leads to a more pronounced

degradation in long-context retrieval, with the RULER score dropping to 13.53, while also reducing short-task accuracy to 49.18%. These results highlight the importance of regulating residual writes to control their cumulative effects and preserve long-term memory capabilities. Overall, the two components play complementary roles, with residual writing restoring flexible memory updates and decay regulation controlling the additional energy introduced by this pathway.

## 6. Related Work

### 6.1. Linear Attention and Delta-rule Models

Recent advances in linear attention have improved sequence modeling through more expressive gating mechanisms and recurrent state updates (Yang et al., 2024a; 2025; Team et al.,

## KDA+

![Figure 4](assets/stable-gated-deltanet-2-understanding-and-mitigating-recurrent-state-instability-977520d8/figure-04.png)

**Figure 4.* Results for ablation studies.*

2025; Sun et al., 2026; Hatamizadeh et al., 2026). The basic formulation uses kernel feature maps to summarize the prefix in a recurrent state of key–value outer products, allowing queries to retrieve information at a cost independent of context length (Katharopoulos et al., 2020). Interpreting this recurrence as a fast-weight programmer (Schlag et al., 2021) motivates replacing additive writes with delta-rule up-dates that selectively revise existing associations (Irie et al., 2021), while chunkwise parallel algorithms make these up-dates practical for training at scale (Yang et al., 2024b). A parallel thread governs how long the state retains its contents, through fixed exponential decay in RetNet (Sun et al., 2023), input-dependent per-channel decay in gated linear attention (Yang et al., 2024a), depth-wise gate floors and state expansion in HGRN and HGRN2 (Qin et al., 2023; 2024), and selective discretizations in the Mamba line (Gu & Dao, 2024; Dao & Gu, 2024; Lahoti et al., 2026). Gated DeltaNet applied the delta correction to a decayed state (Yang et al., 2025), and Kimi Delta Attention refined the decay to a diagonal (Team et al., 2025). GDN-2 (Hatamizadeh et al., 2026) then split the shared scalar gate into independent channel-wise erase and write gates, an asymmetry EDA approaches from the write-address side (Li et al., 2026), while DeltaProduct (Siems et al., 2025) and RWKV-7 (Peng et al., 2025) pursue expressive transitions by other means. In our work, we identify recurrent state amplification as a fundamental source of instability in GDN-2 and propose **KDA+**, which extends the symmetric delta update of KDA while preserving non-expansive recurrent state propagation.

### 6.2. Memory Capacity and Stabilization of Recurrent

## Models

A fixed-size state bounds how much history a recurrent model can carry. Attention reads as associative memory (Bietti et al., 2023); capacity rather than parameter count separates attention from gated convolution, and the resulting recall–throughput trade-off can be quantified (Arora et al., 2024a;b); no fixed latent state reproduces arbitrary inputs verbatim (Jelassi et al., 2024). Designs respond by widening the state (Qin et al., 2024), letting it grow logarithmically (Guo et al., 2026), or externalizing it (Behrouz et al., 2025). Whether a state of a given size propagates without numerical degradation is a separate question with older

roots: long-range learning is tied to products of per-step Jacobians (Bengio et al., 1994), gradients are rescaled by their norm (Pascanu et al., 2013), and transitions may be confined to unitary matrices (Arjovsky et al., 2016). In transformers the analogue targets logits rather than states, via query–key normalization (Wortsman et al., 2024) or direct bounds on how far logits may move in one step (Anson & Aitchison, 2025). Each of these constrains a single transition; accumulation is left implicit, which suffices for normal transitions but not for the non-symmetric erase matrix of GDN-2. In our work, we show that non-expansive recurrent state propagation in **KDA+** can be guaranteed through symmetric erasure, preventing cumulative amplification while preserving flexible memory updates.

## 7. Conclusion

In this work, we identify asymmetric erasure as a fundamental source of recurrent state amplification in GDN-2, showing theoretically how non-normal state transitions can accumulate across tokens and lead to numerical instability. To address this issue, we propose **KDA+**, which extends the symmetric delta update of KDA with channel-wise erase and write gates and decay-regulated residual writing, ensuring non-expansive state propagation while preserving flexible memory updates and chunkwise parallel computation. Extensive experiments demonstrate that our method stabilizes long-context training and delivers strong longcontext retrieval and downstream task performance, while maintaining competitive language modeling quality. These findings highlight the importance of controlling recurrent state dynamics and demonstrate that numerical stability can be substantially improved without sacrificing the expressive capacity of recurrent memory.

## References

Anson, B. and Aitchison, L. Controlling changes to attention logits, 2025.

Arjovsky, M., Shah, A., and Bengio, Y. Unitary evolution recurrent neural networks. In Balcan, M. F. and Weinberger, K. Q. (eds.), *Proceedings of The 33rd International Con-* *ference on Machine Learning*, volume 48 of *Proceedings* *of Machine Learning Research*, pp. 1120–1128, New York, New York, USA, 20–22 Jun 2016. PMLR.

Arora, S., Eyuboglu, S., Timalsina, A., Johnson, I., Poli, M., Zou, J. Y., Rudra, A., and Re, C. Zoology: Measuring and improving recall in efficient language models. In Kim, B., Yue, Y., Chaudhuri, S., Fragkiadaki, K., Khan, M., and Sun, Y. (eds.), *International Conference on Learning* *Representations*, volume 2024, pp. 15664–15730, 2024a.

Arora, S., Eyuboglu, S., Zhang, M., Timalsina, A., Alberti,

## KDA+

S., Zou, J., Rudra, A., and Re, C. Simple linear attention

language models balance the recall-throughput tradeoff.

In Salakhutdinov, R., Kolter, Z., Heller, K., Weller, A.,

Oliver, N., Scarlett, J., and Berkenkamp, F. (eds.), *Pro-*

*ceedings of the 41st International Conference on Machine*

*Learning*, volume 235 of *Proceedings of Machine Learn-*

*ing Research*, pp. 1763–1840. PMLR, 21–27 Jul 2024b.

Behrouz, A., Zhong, P., and Mirrokni, V. Titans: Learning to memorize at test time. In Belgrave, D., Zhang, C., Lin, H., Pascanu, R., Koniusz, P., Ghassemi, M., and Chen, N. (eds.), *Advances in Neural Information* *Processing Systems*, volume 38, Main Conference, pp. 113506–113543. Curran Associates, Inc., 2025. doi: 10.52202/085713-3786.

Bengio, Y., Simard, P., and Frasconi, P. Learning long-term dependencies with gradient descent is difficult. *IEEE* *Transactions on Neural Networks*, 5(2):157–166, March 1994. ISSN 1941-0093. doi: 10.1109/72.279181.

Bietti, A., Cabannes, V., Bouchacourt, D., Jegou, H., and Bottou, L. Birth of a transformer: A memory viewpoint. In Oh, A., Naumann, T., Globerson, A., Saenko, K., Hardt, M., and Levine, S. (eds.), *Advances* *in Neural Information Processing Systems*, volume 36, pp. 1560–1588. Curran Associates, Inc., 2023. doi: 10.52202/075280-0077.

Bisk, Y., Zellers, R., Le bras, R., Gao, J., and Choi, Y. Piqa: Reasoning about physical commonsense in natural language. *Proceedings of the AAAI Conference on Ar-* *tificial Intelligence*, 34(05):7432–7439, Apr. 2020. doi: 10.1609/aaai.v34i05.6239.

Clark, C., Lee, K., Chang, M.-W., Kwiatkowski, T., Collins, M., and Toutanova, K. BoolQ: Exploring the surprising difficulty of natural yes/no questions. In Burstein, J., Doran, C., and Solorio, T. (eds.), *Proceedings of* *the 2019 Conference of the North American Chapter* *of the Association for Computational Linguistics: Hu-* *man Language Technologies, Volume 1 (Long and Short* *Papers)*, pp. 2924–2936, Minneapolis, Minnesota, June 2019. Association for Computational Linguistics. doi: 10.18653/v1/N19-1300.

Clark, P., Cowhey, I., Etzioni, O., Khot, T., Sabharwal, A., Schoenick, C., and Tafjord, O. Think you have solved question answering? try arc, the ai2 reasoning challenge, 2018.

Dao, T. and Gu, A. Transformers are SSMs: Generalized models and efficient algorithms through structured state space duality. In Salakhutdinov, R., Kolter, Z., Heller, K., Weller, A., Oliver, N., Scarlett, J., and Berkenkamp, F. (eds.), *Proceedings of the 41st International Conference* *on Machine Learning*, volume 235 of *Proceedings of*

*Machine Learning Research*, pp. 10041–10071. PMLR,

21–27 Jul 2024.

Gao, T., Wettig, A., Yen, H., and Chen, D. How to train long-context language models (effectively). In *Proceed-* *ings of the 63rd Annual Meeting of the Association for* *Computational Linguistics (Volume 1: Long Papers)*, pp. 7376–7399, 2025.

Gu, A. and Dao, T. Mamba: Linear-time sequence modeling with selective state spaces, 2024.

Guo, H., Yang, S., Goel, T., Xing, E. P., Dao, T., and Kim, Y. Log-linear attention, 2026.

Hatamizadeh, A. Update chunk gdn2.py. NVlabs/GatedDeltaNet-2, GitHub. `https://github.` `com/NVlabs/GatedDeltaNet-2/commit/` de8476de0fecae08fc16f0bf3154900244c61c73, October 2026. Commit de8476d, October 11, 2026.

Hatamizadeh, A., Choi, Y., and Kautz, J. Gated deltanet-2: Decoupling erase and write in linear attention, 2026.

Hsieh, C.-P., Sun, S., Kriman, S., Acharya, S., Rekesh, D., Jia, F., Zhang, Y., and Ginsburg, B. Ruler: What’s the real context size of your long-context language models?, 2024.

Irie, K., Schlag, I., Csord ́as, R., and Schmidhuber, J. Going beyond linear transformers with recurrent fast weight programmers. *Advances in neural information processing* *systems*, 34:7703–7717, 2021.

Jelassi, S., Brandfonbrener, D., Kakade, S. M., and Malach, E. Repeat after me: Transformers are better than state space models at copying. In Salakhutdinov, R., Kolter, Z., Heller, K., Weller, A., Oliver, N., Scarlett, J., and Berkenkamp, F. (eds.), *Proceedings of the 41st Interna-* *tional Conference on Machine Learning*, volume 235 of *Proceedings of Machine Learning Research*, pp. 21502– 21521. PMLR, 21–27 Jul 2024.

Katharopoulos, A., Vyas, A., Pappas, N., and Fleuret, F. Transformers are rnns: Fast autoregressive transformers with linear attention. In *International conference on ma-* *chine learning*, pp. 5156–5165. PMLR, 2020.

Lahoti, A. S., Li, K., Chen, B., Wang, C., Bick, A., Kolter, Z., Dao, T., and Gu, A. Mamba-3: Improved sequence modeling using state space principles. In Vondrick, C., Hariharan, B., Raffel, C., Pinto, L., Yang, D., and Faust, A. (eds.), *International Conference on Learning Repre-* *sentations*, volume 2026, pp. 86173–86202, 2026.

Li, X., Zhang, C., Luo, H., Lin, X., Wang, Z., Qiu, Z., Mao, Y., Chen, L., Yuan, M., Sun, M., Jiang, H., Zhang, S., Men, R., Hu, W., Cheng, G., Zheng, B., Liu, D., and

## KDA+

Zhou, J. Erase-then-delta attention: Decoupling erase

and write addresses in delta-rule linear attention, 2026.

Llama, H. T. Llama: Open and efficient foundation language models. *arXiv preprint arXiv:2407.21783*, 2023.

Lu, E., Jiang, Z., Liu, J., Du, Y., Jiang, T., Hong, C., Liu, S., He, W., Yuan, E., Wang, Y., et al. Moba: Mixture of block attention for long-context llms. *Advances in Neural* *Information Processing Systems*, 38:17790–17815, 2026.

Merity, S., Xiong, C., Bradbury, J., and Socher, R. Pointer sentinel mixture models, 2016.

Mihaylov, T., Clark, P., Khot, T., and Sabharwal, A. Can a suit of armor conduct electricity? a new dataset for open book question answering. In Riloff, E., Chiang, D., Hockenmaier, J., and Tsujii, J. (eds.), *Proceedings of* *the 2018 Conference on Empirical Methods in Natural* *Language Processing*, pp. 2381–2391, Brussels, Belgium, October-November 2018. Association for Computational Linguistics. doi: 10.18653/v1/D18-1260.

Nazari, P. and Rusch, T. K. On state reduction in linear attention. *arXiv preprint arXiv:2602.04852*, 2026. URL `https://arxiv.org/abs/2602.04852`.

Paperno, D., Kruszewski, G., Lazaridou, A., Pham, N. Q., Bernardi, R., Pezzelle, S., Baroni, M., Boleda, G., and Fern ́andez, R. The LAMBADA dataset: Word prediction requiring a broad discourse context. In Erk, K. and Smith, N. A. (eds.), *Proceedings of the 54th Annual Meeting of* *the Association for Computational Linguistics (Volume 1:* *Long Papers)*, pp. 1525–1534, Berlin, Germany, August 2016. Association for Computational Linguistics. doi: 10.18653/v1/P16-1144.

Pascanu, R., Mikolov, T., and Bengio, Y. On the difficulty of training recurrent neural networks. In Dasgupta, S. and McAllester, D. (eds.), *Proceedings of the 30th Interna-* *tional Conference on Machine Learning*, volume 28 of *Proceedings of Machine Learning Research*, pp. 1310– 1318, Atlanta, Georgia, USA, 17–19 Jun 2013. PMLR.

Peng, B., Zhang, R., Goldstein, D., Alcaide, E., Du, X., Hou, H., Lin, J., Liu, J., Lu, J., Merrill, W., Song, G., Tan, K., Utpala, S., Wilce, N., Wind, J. S., Wu, T., Wuttke, D., and Zhou-Zheng, C. Rwkv-7 ”goose” with expressive dynamic state evolution, 2025.

Qin, Z., Yang, S., and Zhong, Y. Hierarchically gated recurrent neural network for sequence modeling. In Oh, A., Naumann, T., Globerson, A., Saenko, K., Hardt, M., and Levine, S. (eds.), *Advances in Neural Information Pro-* *cessing Systems*, volume 36, pp. 33202–33221. Curran Associates, Inc., 2023. doi: 10.52202/075280-1442.

Qin, Z., Yang, S., Sun, W., Shen, X., Li, D., Sun, W., and Zhong, Y. HGRN2: Gated linear RNNs with state expansion. In *First Conference on Language Modeling*, 2024.

Sakaguchi, K., Le Bras, R., Bhagavatula, C., and Choi, Y. Winogrande: An adversarial winograd schema challenge at scale. *Proceedings of the AAAI Conference on Artificial* *Intelligence*, 34(05):8732–8740, Apr. 2020. doi: 10.1609/ aaai.v34i05.6399.

Sap, M., Rashkin, H., Chen, D., Le Bras, R., and Choi, Y. Social IQa: Commonsense reasoning about social interactions. In Inui, K., Jiang, J., Ng, V., and Wan, X. (eds.), *Proceedings of the 2019 Conference on Empirical* *Methods in Natural Language Processing and the 9th* *International Joint Conference on Natural Language Pro-* *cessing (EMNLP-IJCNLP)*, pp. 4463–4473, Hong Kong, China, November 2019. Association for Computational Linguistics. doi: 10.18653/v1/D19-1454.

Schlag, I., Irie, K., and Schmidhuber, J. Linear transformers are secretly fast weight programmers. In *International* *conference on machine learning*, pp. 9355–9366. PMLR, 2021.

Siems, J., Carstensen, T., Zela, A., Hutter, F., Pontil, M., and Grazzi, R. Deltaproduct: Improving state-tracking in linear rnns via householder products. In Belgrave, D., Zhang, C., Lin, H., Pascanu, R., Koniusz, P., Ghassemi, M., and Chen, N. (eds.), *Advances in Neural Information* *Processing Systems*, volume 38, Main Conference, pp. 153738–153782. Curran Associates, Inc., 2025. doi: 10. 52202/085713-5141.

Su, J. How to Make GDN2 More Stable? Scientific Spaces.

`https://spaces.ac.cn/archives/11945`,

October 2026. Blog post.

Sun, P., Hu, Y., Tan, J., Wang, X., Zhang, J., Lu, Y., Sun, Y., Xie, Y., and Cai, X. Fg2-gdn: Enhancing long-context gated delta networks with doubly fine-grained control, 2026.

Sun, Y., Dong, L., Huang, S., Ma, S., Xia, Y., Xue, J., Wang, J., and Wei, F. Retentive network: A successor to transformer for large language models. *arXiv preprint* *arXiv:2307.08621*, 2023.

Sun, Y., Li, Z., Zhang, Y., Pan, T., Dong, B., Guo, Y., and Wang, J. Efficient attention mechanisms for *arXiv preprint* large language models: A survey. *arXiv:2507.19595*, 2025.

Team, K., Zhang, Y., Lin, Z., Yao, X., Hu, J., Meng, F., Liu, C., Men, X., Yang, S., Li, Z., Li, W., Lu, E., Liu, W., Chen, Y., Xu, W., Yu, L., Wang, Y., Fan, Y., Zhong, L.,

## KDA+

Yuan, E., Zhang, D., Zhang, Y., Liu, T. Y., Wang, H., Fang,

S., He, W., Liu, S., Li, Y., Su, J., Qiu, J., Pang, B., Yan,

J., Jiang, Z., Huang, W., Yin, B., You, J., Wei, C., Wang,

Z., Hong, C., Chen, Y., Chen, G., Wang, Y., Zheng, H.,

Wang, F., Liu, Y., Dong, M., Zhang, Z., Pan, S., Wu, W.,

Wu, Y., Guan, L., Tao, J., Fu, G., Xu, X., Wang, Y., Lai,

G., Wu, Y., Zhou, X., Yang, Z., and Du, Y. Kimi linear:

An expressive, efficient attention architecture, 2025.

Wortsman, M., Liu, P., Xiao, L., Everett, K., Alemi, A., Adlam, B., Co-Reyes, J., Gur, I., Kumar, A., Novak, R., Pennington, J., Sohl-Dickstein, J., Xu, K., Lee, J., Gilmer, J., and Kornblith, S. Small-scale proxies for large-scale transformer training instabilities. In Kim, B., Yue, Y., Chaudhuri, S., Fragkiadaki, K., Khan, M., and Sun, Y. (eds.), *International Conference on Learning* *Representations*, volume 2024, pp. 49844–49869, 2024.

Xu, P., Ping, W., Wu, X., Xu, C., Liu, Z., Shoeybi, M., and Catanzaro, B. Chatqa 2: Bridging the gap to proprietary llms in long context and rag capabilities. In *International* *Conference on Learning Representations*, volume 2025, pp. 67244–67258, 2025.

Yang, S., Wang, B., Shen, Y., Panda, R., and Kim, Y. Gated linear attention transformers with hardware-efficient training. In *Forty-first International Conference on Machine* *Learning*, 2024a.

Yang, S., Wang, B., Zhang, Y., Shen, Y., and Kim, Y. Parallelizing linear transformers with the delta rule over sequence length. *Advances in neural information process-* *ing systems*, 37:115491–115522, 2024b.

Yang, S., Kautz, J., and Hatamizadeh, A. Gated delta networks: Improving mamba2 with delta rule. In Yue, Y., Garg, A., Peng, N., Sha, F., and Yu, R. (eds.), *Interna-* *tional Conference on Learning Representations*, volume 2025, pp. 29687–29707, 2025.

Zellers, R., Holtzman, A., Bisk, Y., Farhadi, A., and Choi, Y. HellaSwag: Can a machine really finish your sentence? In Korhonen, A., Traum, D., and M\`arquez, L. (eds.), *Proceedings of the 57th Annual Meeting of the As-* *sociation for Computational Linguistics*, pp. 4791–4800, Florence, Italy, July 2019. Association for Computational Linguistics. doi: 10.18653/v1/P19-1472.

Zhang, P., Zeng, G., Wang, T., and Lu, W. Tinyllama: An open-source small language model. *arXiv preprint* *arXiv:2401.02385*, 2024.

Zhang, Y., Sun, W., Ding, W., Sun, S., Xie, R., Wang, H., Chen, J., Liu, J., Wang, S., Zhang, Y., et al. A survey of linear attention: Algorithm, theory, application, and infrastructure. *Transactions on Machine Learning Re-* *search*, 2026.

## KDA+

## Appendix

## A. Proofs for the Theoretical Analysis

**A.1. Single-Step Erasure Gain**

*Proof of Theorem 3.1.* Under the assumptions of the theo-

rem, Eq. (5) gives

![Equation 34](assets/stable-gated-deltanet-2-understanding-and-mitigating-recurrent-state-instability-977520d8/eq-34.png)

![Equation 35](assets/stable-gated-deltanet-2-understanding-and-mitigating-recurrent-state-instability-977520d8/eq-35.png)

The second column of T in Eq. (6) has norm

Together with the identity action on the orthogonal comple-

ment, this implies ∥A∥2 = ∥T∥2.

Let σ1 ≥σ2 ≥0 be the singular values of T. Their squared

sum and product satisfy

**A.2. Unbounded Growth Without Further Writes**

*Proof of Corollary 3.2.* A periodic sequence of two alter-

nating transitions realizes the alignment described in Sec-

tion 3.1. We construct it on two key coordinates and one

recurrent state column, then embed it in higher dimensions.

For this example, choose Dt = dI with d = 0.99 at every

token.

Choose the following pairs of keys and erase gates,

## k

![Equation 36](assets/stable-gated-deltanet-2-understanding-and-mitigating-recurrent-state-instability-977520d8/eq-36.png)

## k

Both keys have unit norm, and all erase gate entries lie in

. The corresponding erase operators are

![Equation 37](assets/stable-gated-deltanet-2-understanding-and-mitigating-recurrent-state-instability-977520d8/eq-37.png)

Consequently,

(σ1 + σ2)2= (2 −µ)2+ γ2,

(27)

(σ1 −σ2)2= µ2+ γ2.

Taking the nonnegative square roots yields

21 −2 −8

 = A⊤ a.

Ab = 1

Hence the full transitions Ma = dAa and Mb = dAb

satisfy Mb = M⊤ a. For Aa, the geometric coefficients are

and. Theorem 3.1 therefore gives

![Equation 38](assets/stable-gated-deltanet-2-understanding-and-mitigating-recurrent-state-instability-977520d8/eq-38.png)

which proves Eq. (7). When γ = 0, this expression equals

1 because µ ∈\[0, 1\]. When γ \> 0, the two square roots

strictly exceed µ and 2 −µ, respectively, giving ∥A∥2 \> 1.

Hence ∥A∥2 = 1 if and only if γ = 0, which is equivalent

to a = µk and therefore to collinearity of a and k.

The same representation also verifies that A is non-normal

when γ \> 0, since

![Equation 40](assets/stable-gated-deltanet-2-understanding-and-mitigating-recurrent-state-instability-977520d8/eq-40.png)

## TTTT

̸= 0 when γ \> 0. (29)

For the recurrent state energy introduced in Section 3.1, the

maximum amplification factor is

At the first token, choose the write

![Equation 39](assets/stable-gated-deltanet-2-understanding-and-mitigating-recurrent-state-instability-977520d8/eq-39.png)

## S

This write is realized by k1 = S1, b1 = (1/2, 1/2)⊤,

w1 = 1/2, and v1 = 2. Indeed, the initial recurrent state

is zero, so the first update reduces to k1(w1v1) = S1. For

every subsequent token t ≥2, set wt = 1/2 and vt = 0,

so that no further content is written while the write gate

remains strictly between zero and one. Alternate the pairs

in Eq. (31) so that

![Equation 41](assets/stable-gated-deltanet-2-understanding-and-mitigating-recurrent-state-instability-977520d8/eq-41.png)

![Equation 42](assets/stable-gated-deltanet-2-understanding-and-mitigating-recurrent-state-instability-977520d8/eq-42.png)

## AS

S0

The upper bound follows by applying the operator norm

bound to each column of S. Equality is attained when one

column lies along a leading right singular direction of A

and all other columns are zero. Thus, nonzero shear permits

erasure alone to increase the energy of the recurrent state,

without any new write.

Direct multiplication gives

and the initial column in Eq. (34) satisfies MbMaS1 = λS1.

It follows by induction that

![Equation 43](assets/stable-gated-deltanet-2-understanding-and-mitigating-recurrent-state-instability-977520d8/eq-43.png)

## KDA+

Moreover, the transpose pairing implies

![Equation 44](assets/stable-gated-deltanet-2-understanding-and-mitigating-recurrent-state-instability-977520d8/eq-44.png)

Since λ = σmax(Ma)2, this equality shows that S1 lies

along a leading right singular direction of Ma. The first

transition maps it to the corresponding left singular direction,

and the second maps it back. Each pair both amplifies the

recurrent state and restores the direction required for the

next pair. In particular, for every t ≥1,

![Equation 45](assets/stable-gated-deltanet-2-understanding-and-mitigating-recurrent-state-instability-977520d8/eq-45.png)

This growth occurs entirely after writing ceases, despite the

strict decay applied at every step.

For a recurrent state with more coordinates or columns,

embed every key, including k1, in the same two key coor-

dinates and set all remaining key entries to zero. Set the

remaining erase gate entries and all write gate entries to

1/2, retain Dt = dI, and place the initial value 2 in one

value coordinate, with all other values zero. All subsequent

value vectors are zero. The resulting recurrent state remains

supported on the chosen two coordinates and one column,

so

![Equation 46](assets/stable-gated-deltanet-2-understanding-and-mitigating-recurrent-state-instability-977520d8/eq-46.png)

All keys remain normalized and all erase, write, and decay

gate entries lie in (0, 1), so the embedded sequence satisfies

the corollary.

## B. Details of Empirical Characterization

**B.1. Training Protocol and Failure Accounting**

The Pure Linear and Hybrid architectures, tokenizer, pre-

training data, and shared optimization settings follow Sec-

tion 5.1. Pure Linear uses GDN-2 in all 20 layers, while

Hybrid repeats three GDN-2 layers followed by one full

attention layer. Their parameter counts are approximately

1.595B and 1.554B, respectively. Pretraining starts from ran-

dom initialization and uses the ProLong corpus (Gao et al.,

2025) with next token supervision over all nonpadding to-

kens. The maximum packed sequence length is 65,536

tokens. The recurrent state propagates across documents

within each pretraining pack and is reset at the start of the

next pack.

Post-training uses the official training split of

`nvidia/ChatQA2-Long-SFT-data` (Xu et al.,

2025), with loss applied only to answer and EOS targets.

The standalone post-training condition starts from random

initialization, whereas post-training after pretraining starts

from the final weights of the corresponding pretraining

run. The latter resets the optimizer, learning rate schedule,

training random number state, and step counter. We

retain 143,367 complete QA examples that fit within

65,536 tokens, yielding approximately 2.170B nonpadding

input tokens and 79.987M supervised targets. Examples

exceeding the length limit are excluded without truncation.

Each QA example is an independent segment within a pack,

with positions, recurrent state, and convolution state reset

at its boundary; full attention in Hybrid is also restricted

to that segment. Thus, the 64K pack limit does not imply

uninterrupted recurrent state propagation across separate

QA examples. Both post-training conditions use one data

epoch, a global batch of 16 packs, and 2,331 optimizer

updates. The learning rate warms up to 3 × 10−4over 100

updates, remains constant, and decays linearly to 3 × 10−5

over the final 233 updates. Other optimizer settings follow

Section 5.1.

The four seed configurations form a 2 × 2 design cross-

ing data order seeds {2026, 2027} with initialization and

training seeds {42, 43}. Seeds 1–4 correspond to the pairs

(2026, 42), (2026, 43), (2027, 42), and (2027, 43), respec-

tively. The packing seed is fixed at 3407, so changing the

data seed changes pack order rather than the underlying

packing. The same seed configuration identifies correspond-

ing stages within each architecture. A failed pretraining run

does not launch its dependent post-training stage, leaving

three evaluated stages for Pure Linear and two for Hybrid

in the final column of Table 1.

We count failures according to the loss NaN criterion in

Section 3.2. Table 1 uses one designated trajectory per

seed configuration and training stage. For Hybrid Seed 2,

the initial standalone post-training trajectory completed all

2,331 updates, while a separately initialized repeat with

the same seeds failed at update 471. The table uses the

latter as its designated trajectory, giving 3/4 failures for

Hybrid post-training; the earlier completion is disclosed

here as an additional trajectory. Other repeats and failure

replays do not contribute additional seed configurations, and

resumption after an infrastructure interruption continues the

same trajectory. The designated runs comprise 14 completed

stages and 7 numerical failures, with 3 dependent post-

training stages not launched.

**B.2. Replay and Diagnostic Protocol**

Figure 2 examines the Pure Linear Seed 4 pretraining failure

at update 2,058. Replay starts from the last finite checkpoint,

saved after update 2,057, and uses the triggering input se-

quence of 65,536 tokens, identified as sample 1,025,853 in

the packed dataset. The recurrent state diagnostics select

layer 4 and head 5, with both indices starting from zero.

GDN and KDA are replayed using checkpoints at the same

training step, the same input sample, and the corresponding

layer and head. Each model supplies its own keys, gates,

and decay factors.

The ordinary replay records recurrent state norms and the

## KDA+

![Figure 5](assets/stable-gated-deltanet-2-understanding-and-mitigating-recurrent-state-instability-977520d8/figure-05.png)

*Figure 5.* Spectral norms of recurrent state transitions. The full

transition includes erasure and decay. Measurements use the same

input sequence and selected layer and head for GDN, KDA, and

GDN-2, with 65,536 transitions per model. The left panel shows

norms by token position, and the right panel shows their distribu-

tions with medians and interquartile ranges. The dashed line marks

*Table 4.* Maximum recurrent state magnitudes across seeds. En-

tries give the largest recorded finite absolute recurrent state value

during each completed training trajectory, rounded to four signif-

icant digits. ✗marks a run terminated by loss NaN. An em dash

denotes a stage that was not launched.

Pretraining →

Model Seed Pretraining Post-training Post-training

![Equation 47](assets/stable-gated-deltanet-2-understanding-and-mitigating-recurrent-state-instability-977520d8/eq-47.png)

✗

Pure

Linear

✗ —

✗

![Equation 48](assets/stable-gated-deltanet-2-understanding-and-mitigating-recurrent-state-instability-977520d8/eq-48.png)

✗ ✗ —

✗ — ✗

Hybrid

![Equation 49](assets/stable-gated-deltanet-2-understanding-and-mitigating-recurrent-state-instability-977520d8/eq-49.png)

occurrence of nonfinite values. State observations are sam-

pled at intervals of 64 tokens, with the first nonfinite GDN-2

state observed at token 52,736. Nonfinite values then propa-

gate through subsequent matrix computations to the logits

and loss. The overflow marker denotes this observed posi-

tion, rather than a threshold applied to the Frobenius norm.

Training uses BF16 mixed precision, with recurrent state

accumulation primarily in FP32 and states saved across

chunks in BF16. The precision of the accumulation and

saved states is therefore distinguished in the diagnosis.

For Figure 2(c), each model first processes 64 tokens with

ordinary writes to obtain its initial recurrent state. From

token 65 onward, the additive write term is set to zero while

the keys, gates, and decay factors remain fixed to the val-

ues extracted from the corresponding ordinary replay. This

isolates the propagation in Eq. (9) without changing the tran-

sition sequence. The offline diagnostic uses FP64 arithmetic

with recurrent state rescaling and a separately accumulated

logarithmic scale to track norms over the full sequence. The

extended logarithmic curves describe this propagation diag-

nostic; overflow timing is taken from the native replay in

Figure 2(b). Effective rank in Figure 2(d) is evaluated on

finite states from ordinary replay, with scalar normalization

before singular value computation. The ratio defined in the

main text is invariant to this normalization and is also known

as stable rank.

Figure 5 reports the spectral norms of the full transitions Mt,

including both erasure and decay. For GDN-2 in this sample

and selected head, the maximum is 1.135 and 89.58% of

the transitions have norm greater than one. These measure-

ments identify expanding directions in individual transitions,

while the trajectory in Figure 2(c) shows the accumulated

amplification realized by their action on the recurrent state.

**B.3. Recurrent State Magnitudes Across Seeds**

Table 4 reports the largest recorded finite absolute recurrent

state entry during each completed training trajectory. These

maxima are taken over available monitoring records; the

detailed failure replay in Appendix B.2 is reported sepa-

rately. The seed mapping and designated trajectories follow

Appendix B.1.

Extreme values occur even along training trajectories that

ultimately complete. For example, Pure Linear Seed 2 com-

pletes pretraining after reaching a recorded magnitude of

approximately 3.157 × 1036during training. This value re-

mains within the finite representable range of FP32, whose

maximum is approximately 3.403 × 1038. The absence of

loss NaN therefore does not imply controlled recurrent state

magnitudes throughout training.

## C. State Bounds for KDA+

We use the update, normalization, and gate parameterization

specified in Sections 4.1–4.2 throughout.

**C.1. Write Norm and Additive Accumulation**

The residual in Eq. (13) gives, for each coordinate,

![Equation 50](assets/stable-gated-deltanet-2-understanding-and-mitigating-recurrent-state-instability-977520d8/eq-50.png)

kt,i. (41)

p

The coefficient in brackets lies in \[0, 1\], because both

bt,i q

and

1 −d2 t,ilie in that interval. Hence ∥ut + rt∥2 ≤

∥kt∥2 ≤1, and the Frobenius norm of an outer product

yields

![Equation 51](assets/stable-gated-deltanet-2-understanding-and-mitigating-recurrent-state-instability-977520d8/eq-51.png)

![Equation 52](assets/stable-gated-deltanet-2-understanding-and-mitigating-recurrent-state-instability-977520d8/eq-52.png)

Expanding Eq. (14), applying the triangle inequality, and us-

ing ∥ΦT :t+1∥2 ≤1 gives Eq. (16). This argument accounts

for arbitrary alignment between successive writes.

## KDA+

**C.2. Proof of the Recurrent State Norm Bound**

*Proof of Proposition 4.2.* Fix a token and omit its index.

Introduce the auxiliary quantities

C = (I −D2)1/2, ν = ∥u∥2

f = k −u, 2. (43)

Equation (13) gives r = **Cf**. Since Asymis symmetric and

I −(Asym)2= (2 −ν)u(u)⊤,

I −**MM**⊤= I −(Asym)2+ Asym(I −D2)Asym

![Equation 53](assets/stable-gated-deltanet-2-understanding-and-mitigating-recurrent-state-instability-977520d8/eq-53.png)

(44)

where the auxiliary matrix is L = \[√2 −ν u AsymC\].

The write vector admits a factorization through the same

matrix,

![Equation 54](assets/stable-gated-deltanet-2-understanding-and-mitigating-recurrent-state-instability-977520d8/eq-54.png)

## u r L

## f

Indeed, the first block contributes u\[1+(u)⊤**Cf**\], while the

second contributes Asym**Cf** = **Cf** −u(u)⊤**Cf**. Their sum

is u + r.

To bound ∥ξ∥2, set η = (u)⊤f and τ = ∥f∥2 2. The coor-

dinate products uifi =√bi(1 −√bi)k2 iare nonnegative.

Since the diagonal entries of C lie in \[0, 1\], η2≤ντ, 0 ≤(u)⊤**Cf** ≤η,

(46)

ν + 2η + τ = ∥k∥2 2≤1.

The denominator in Eq. (45) is positive because ν ≤1.

Moreover, 3

 (2 −ν) −(1 + η)2

2−τ

= 2(1 −ν −2η −τ) +ν

(47)

2 + 2η

+ (ντ −η2) ≥0.

It follows that

![Equation 56](assets/stable-gated-deltanet-2-understanding-and-mitigating-recurrent-state-instability-977520d8/eq-56.png)

Combining Eqs. (44)–(48) gives

(u + r)(u + r)⊤= Lξξ⊤L⊤⪯3

2(I −**MM**⊤). (49)

p

Thus, the block matrix \[M

2/3(u + r)\] has operator

norm at most one. Restoring the time index, apply this

contraction to the stacked recurrent state and gated value to

obtain



  St−1

2/3(ut + rt) p

∥St∥2 p  F= Mt

3/2 z⊤

t

(50)

F

F+ 3

≤∥St−1∥2

2∥zt∥2 2.

Since zt = wt ⊙vt and the write gate has entries in (0, 1),

∥zt∥2 ≤∥vt∥2 ≤V . Summing the preceding inequality

over tokens and using S0 = 0 gives

T

X

F≤3

∥ST ∥2

∥zt∥2

t=1

(51)

T

X

2≤3 ∥vt∥2

t=1

≤3

2TV 2.

Taking square roots proves Eq. (17).

**C.3. Role of Decay Regulation**

p

Removing

1 −d2 tfrom the residual leaves the transi-

tion unchanged and makes the total write equal to ktz⊤ t.

Non-expansive transitions are therefore preserved, but the √

resulting recurrence need not admit an O(

T) norm bound

with a constant independent of the gate values and sequence

length. To see this, consider a scalar invariant direction with

constant k = 1, b = ε2, d = 1 −ε2, and z = 1, starting

from S0 = 0. These choices can be embedded along one co-

ordinate of any key dimension; for example, the gated value

z = 1 is realized by w = 1/2 and v = 2. For 0 \< ε \< 1,

the unscaled residual gives

![Equation 55](assets/stable-gated-deltanet-2-understanding-and-mitigating-recurrent-state-instability-977520d8/eq-55.png)

T −1

X

(52) mj.

j=0

ST =

For any T ≥4, choose ε = 1/T. Bernoulli’s inequality

gives mT −1= (1−T−2)2(T −1)≥1−2(T −1)/T2≥1/2,

and hence ST ≥T/2. Thus, the values remain bounded

by V = 2, while ∥ST ∥F ≥T/2. For any constant C

independent of the gate values and sequence length, this √

family violates ∥ST ∥F ≤CV

T for sufficiently large T.

The growth comes from repeated writes under weak decay,

rather than amplification through the transition products

analyzed in Section 3.1. This separates the control of write

accumulation provided by decay regulation from the non-

expansive propagation provided by symmetric erasure.

**C.4. A Bound under Uniform Strict Decay**

If, in addition, ∥dt∥∞≤ρ \< 1 and ∥vt∥2 ≤V for all

tokens, then ∥zt∥2 ≤V . Proposition 4.1 and Eq. (42)

therefore imply

T

∥ST ∥F ≤ρT∥S0∥F + V

X

ρT −t

t=1

![Equation 57](assets/stable-gated-deltanet-2-understanding-and-mitigating-recurrent-state-instability-977520d8/eq-57.png)

This bound is independent of sequence length under the ad- √

ditional uniform decay condition. The O(

T) norm bound

in Proposition 4.2 does not require a uniform gap between

the decay factors and one.
