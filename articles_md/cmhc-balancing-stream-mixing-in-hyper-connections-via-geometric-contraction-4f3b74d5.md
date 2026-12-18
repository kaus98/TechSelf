---
title: "cmHC: Balancing Stream Mixing in Hyper-Connections via Geometric Contraction"
source: "Hugging Face Daily & Monthly Papers"
source_id: "huggingface-papers"
category: "paper"
url: "https://arxiv.org/pdf/2611.27193"
author: ""
published: "2026"
fetched_at: "2026-12-17T10:26:26+00:00"
tags: []
---

# cmHC: Balancing Stream Mixing in Hyper-Connections via Geometric Contraction

_Original: https://arxiv.org/pdf/2611.27193_

*2026-11-23*

*c*mHC**: Balancing Stream Mixing in Hyper-Connections via** **Geometric Contraction**

**Haowei He**1,∗**, Ziwen Zhao**2,∗,†**, Chenshuo Pan**1,∗**, Gang Lin**3,†**, Zhihao Yang**1**, Chao Wang**1, **Xinzhang Liu**1**, Kaidong Yu**1**, Han Gao**4**, Dongfang Li**3**, Menglin Yang**2, **Shuangyong Song**1,#**, Yongxiang Li**1,#

1Xingchen AGI Lab, China Telecom, 2The Hong Kong University of Science and Technology (Guangzhou), 3Harbin Institute of Technology (Shenzhen), 4Huawei Technologies Co., Ltd.

## Abstract

Manifold-constrained Hyper-Connections (mHC) extends residual connections to multiple streams and stabilizes residual propagation by constraining stream-mixing residual matrices to the Birkhoff polytope, the set of doubly stochastic matrices. In this work, we investigate *how to effectively mix* *residual streams within the Birkhoff polytope*. We reveal a **mixing trade-off**: when **under-mixed** residual matrices stay close to the vertices of the Birkhoff polytope, hyper-connections will degenerate into a set of nearly independent streams; when **over-mixed** residual matrices are concentrated around the uniform barycenter of the polytope, streams will become less distinguishable from each other. We theoretically validate our findings by bounding the cumulative residual mixing, stream difference and gradient difference of mixing coefficients across layers. Motivated by these findings, we propose Contraction for Manifold-Constrained Hyper-Connections (*c*mHC), an exact doubly stochastic method which geometrically contracts the Birkhoff polytope toward its interior. This contraction mitigates under-mixing by forcing the residual matrices to explore deeper into the polytope, with a provable stream mixing bound and no new parameterization. Moreover, we apply a moderate contraction at the shallow layers to prevent over-mixing, enabling stable gradient propagation on extremely large-scale model pretraining. Extensive experiments across dense and mixture-of-experts models at various parameter scales demonstrate the effectiveness and scalability of *c*mHC. We also develop fused operators for *c*mHC on Ascend NPUs, reducing hyper-connection execution latency by up to 44*.*8%.

**Keywords:** *Hyper-Connections, Birkhoff Polytope, large language model, geometry, pretraining*

§ **Code:** `https://github.com/Newiz430/cmHC`

## 1. Introduction

Hyper-Connections (`HC`) (Zhu et al., 2025) extend standard residual connections (He et al., 2016) with learnable mixing across multiple feature streams, shown in Figure 1(a). As unconstrained mixing can destabilize signal propagation in deep networks, manifold-constrained Hyper-Connections (mHC) (Xie et al., 2026) constrains the residual matrices to the Birkhoff polytope, the set of doubly stochastic matrices. mHC-lite (Yang and Gao, 2026) provides an exact doubly stochastic constraint through learnable convex combinations of permutation matrices. Although these approaches exhibit training stability by doubly stochastic stream mixing, they do not ensure effective information exchange across streams. We study *how to mix streams more effectively in hyper-connections* by analyzing two

† *Work done during an* ∗*Equal contribution. hehw1@chinatelecom.cn, zzhao681@connect.hkust-gz.edu.cn, pancs@chinatelecom.cn* # *Corresponding author. songshy@chinatelecom.cn, liyx25@chinatelecom.cn* *internship at Xingchen AGI Lab.*

*c*mHC : Balancing Stream Mixing in Hyper-Connections via Geometric Contraction

xl+1

## (a)

## (b)

\>\>\>\>\>\>\>\>\>\>\>\>\>\>\>\>\>\>\>\>\>\>\>\>\>\>\>\>\>\>\>\>\>   Strength of stream mixing   \>\>\>\>\>\>\>\>\>\>\>\>\>\>\>\>\>\>\>\>\>\>\>\>\>\>\>\>\>\>\>\>\>

close to

λ 1 −λ 1 −λ 1 −λ λ 1 −λ 1 −λ 1 −λ λ

1 0 0 0 1 0 1 0 0 0 0 1 0 0 1

vertex

Hyper-connection

Transformer layer

post

Hl

res

Hl

Under-mixing (mHC-lite, no contraction)

\>\>\>\>\>\>\>\>\>\>\>\>\> \>\>\>\>\>\>\>\>\>\>\>

layer f

## (c)

λ= 0.97 λ= 1 λ= 0.7

pre

Hl

xl

## interior

## exploration

1−λ

uniform

mixing

1−λ

1−λ

1/3 1/3 1/3 1/3 1/3 1/3 1/3 1/3 1/3

1−λ 1−λ

## Mixing trade-off

Over-mixing (c**mHC,** o**urs)** (strong contraction)

Figure 1 | Illustration of our geometric contraction and its effect on stream mixing. **(a)** Architecture of hyper-connections at layer *𝑙*. Our method focuses on the hyper-connection module. **(b)** Two-dimensional projections of the Birkhoff polytope for *𝑛*= 3, along with the sampled trajectories of layer-averaged residual matrices during training, ended at the star

. Traditional methods like mHC-lite do not encourage an interior exploration of the polytope, so the residual matrices remain close to a permutation vertex; our moderate contraction encourages interior exploration, while a strong contraction may drive the residual matrices toward the uniform barycenter. **(c)** Layer-averaged residual matrices and cosine similarity distributions between streams for *𝑛*=4. A lower contraction coefficient *𝜆*indicates a stronger contraction.

ill-conditioned mixing states: under-mixing and over-mixing. See Appendix B for more related work.

Prior work has observed an under-mixing state in hyper-connections: residual **Under-mixing.** mixing matrices often remain close to the identity, limiting cross-stream interaction (Alimaskina et al., 2026). We further observe that this behavior is not specific to the identity: mixing can remain concentrated near other permutation vertices favored by initialization. In these cases, the streams are more permuted than actively mixed, limiting the expressivity of multi-stream architectures. To address this issue, existing methods have explored the interior of the Birkhoff polytope through different parameterizations of residual matrices (Dandachi and Diggs-Galligan, 2026; Guo et al., 2026; Liu et al., 2026), but they often rely on more involved constructions without a strictly guaranteed mixing effect, and their effectiveness is not validated on large-scale model pretraining. This motivates our **geometric contraction** strategy with *a provable stream mixing bound* and *no new parameterization*: we restrict the access to the permutation vertices and force the residual matrices to explore deeper into the polytope. We propose Contraction for Manifold-Constrained Hyper-Connections (*c*mHC), which contracts the polytope into a smaller region inside it by replacing permutation matrices with smoothed ones. This strictly guarantees a positive mixing while preserving exact double stochasticity. As illustrated in Figure 1(b), the contraction prevents residual mixing from degeneration around the permutation vertices, indicating guaranteed interior exploration.

Another important aspect of our work is the revelation of the potential **The mixing trade-off.** **over-mixing** issue that, to our knowledge, remains largely unexplored in recent efforts. Although

*c*mHC : Balancing Stream Mixing in Hyper-Connections via Geometric Contraction

they encourage active stream mixing by different constraints and parameterizations, we argue that **stronger mixing is not always better, because excessive mixing makes feature streams less** **distinguishable**. As shown in Figure 1(c), the average similarity between streams becomes closer to 1 when the contraction is strengthened. We theoretically show that the cumulative mixing bound depends jointly on contraction strength and the number of contracted layers. We further reveal the “*butterfly effect*” of stream mixing: even a numerically small contraction affects the stream difference and gradient difference of mixing coefficients, thereby amplifying over-mixing in deep networks. These findings motivate a simple but effective strategy in *c*mHC: we apply moderate contraction only at shallow layers, encouraging early information exchange while allowing near-identity mappings in deeper layers. We validate the effectiveness and scalability of *c*mHC by extensive experiments on GPT-2 and mixture-of-experts at both 6B and 300B parameter scales, showing how the trade-off design achieves a lower training loss while stabilizing gradient propagation on extremely largescale model pretraining. Furthermore, despite no new parameterization required, we improve the efficiency of *c*mHC in industrial scenarios by developing fused operators on Ascend NPUs, reducing hyper-connection execution latency by up to 44*.*8%. In summary, our contributions are threefold:

- We theoretically and empirically reveal the mixing trade-off in mHC: under-mixing makes hyper-connections degenerate into a set of single streams, while over-mixing makes streams less distinguishable from each other.

- We propose *c*mHC, an exact doubly stochastic method which performs a moderate geometric contraction to the Birkhoff polytope without introducing additional parameters.

- We evaluate *c*mHC through extensive experiments from GPT-2 to 6B-MoE and 300B-MoE to validate its effectiveness and scalability, and develop efficient fused operators on Ascend NPUs to support efficient execution.

## 2. From Under-mixing to Geometric Contraction

Hyper-connections maintain *𝑛*feature streams x*𝑙*∈R*𝑛*×*𝑑*and update them as **Preliminary.**

⊤*𝑓*(Hpre *𝑙*x*𝑙*+ Hpost x*𝑙*+1 = Hres x*𝑙*; Θ*𝑙*)*,* (1) *𝑙* *𝑙*

∈R*𝑛*×*𝑛*mixes residual streams and Hpre *,* Hpost ∈R1×*𝑛*aggregate and redistribute the where Hres feature streams, respectively. To ensure exact double stochasticity, mHC-lite parameterizes the residual matrix as a convex combination of the *𝑛*! permutation matrices P*𝑚*:

*𝑙* *𝑙* *𝑙*

*𝑛*!

∑︁

*𝑙*x′ *𝑎*res *𝑙*Wres + bres *𝛼𝑙,𝑚*P*𝑚,* *,* *𝜶𝑙*= softmax   (2)

Hres =

*𝑙*

*𝑙* *𝑙* *𝑚*=1

where x′ *𝑙*is the normalized, flattened feature streams, and *𝑎*res *𝑙*, Wres *𝑙*, and bres are learnable parameters. This exactly constrains the residual matrices in a Birkhoff polytope *B𝑛*= conv{P*𝑚*}*𝑛*! *𝑚*=1because of the Birkhoff–von Neumann theorem (Birkhoff, 1946); see Appendix A.2 for details.

### 2.1. Under-mixing in Hyper-Connections

*𝑙*

Under-mixing has been widely considered a key bottleneck that limits the expressivity of hyper-connections. Intuitively, it makes the multi-stream architecture degenerate into a set of nearly independent streams. Prior work has observed this phenomenon in mHC-lite: in most layers, Hres stays close to the identity matrix with only small off-diagonal mass, instead of learning active stream mixing (Alimaskina et al., 2026; Liu et al., 2026). Geometrically, Hres remains near the identity vertex of the Birkhoff polytope during training, as shown in Figure 1(b).

*𝑙* *𝑙*

*c*mHC : Balancing Stream Mixing in Hyper-Connections via Geometric Contraction

We further observe that **under-** **mixing is not specific to the identity;** **it can occur around any permutation** **matrix favored at initialization**. In mHC-lite, the input x0 is first duplicated across *𝑛*streams. Then, the diagonal entries of the residual bias bres are set to 0, *𝑙* while the others are set to −8. This makes Hres close to the identity matrix through *𝑙* the softmax in (2). When we change the initialization of bres to favor another per*𝑙* mutation matrix, the average Hresstays close to that permutation during training, as shown in Figure 2.

Step 0 (Init perm) 5k 10k

Figure 2 | The under-mixing phenomenon under different initializations. **Left**:1

Í*𝐿*−1 *𝑙*=0Hres at training steps 0 (ini- *𝐿* *𝑙* tial state), 5k, and 10k. Across different initializations, 1

Í*𝐿*−1 *𝑙*=0Hres keeps close to the initial permutation matrix, *𝐿* *𝑙* not only the identity. **Right**: entry distributions of mixing coefficients *𝜶*. The coefficient assigned to the initialized permutation (“Init perm”) stays close to 1, while the majority of coefficients over all permutations (“All perms”) stays close to 0.

All perms

1

Init perm

0

0.0 1.0

α

α 0.0 1.0

0

0

α 0.0 1.0

From the perspective of training dynamics, the stream x*𝑙,𝑚*favored by initialization receives a larger coefficient up-date, which pushes its mixing coefficient *𝛼𝑙,𝑚*toward 1 and suppresses the remaining coefficients. As a result, a single P*𝑚* dominates Hres *𝑙*. Since P*𝑚*only permutes stream positions, cross-stream information exchange is suppressed. Figure 2 shows that the entry distribution of *𝜶*remains close to its initial near-Dirac state during training: the coefficient of the initialized permutation stays near 1, while most other permutation coefficients stay near 0.

*c*mHC**: Geometric Contraction of the Birkhoff Polytope** **2.2.**

To mitigate under-mixing, we introduce a geometric contraction *c*(·; *𝜆*) : R*𝑛*×*𝑛*→R*𝑛*×*𝑛*which replaces each permutation matrix P*𝑚*with a smoothed version:

*𝑚*= *c*(P*𝑚*; *𝜆*) = *𝜆*P*𝑚*+ 1 −*𝜆* P′

*𝑛*−1(1*𝑛*1⊤ *𝑛*−P*𝑚*)*.* (3)

where *𝜆*∈(1/*𝑛,* 1) controls the contraction strength. The case *𝜆*→1 recovers mHC-lite, while *𝜆*→1/*𝑛*yields uniform mixing. The smoothed permutation matrices can be precomputed and replace the original bases without adding learnable parameters or changing their size.

*𝑛*/*𝑛*and *𝜆*′ = (*𝑛𝜆*−1)/(*𝑛*−1). Using the coefficients from (2), the residual matrix is Let J*𝑛*= 1*𝑛*1⊤

*𝑛*!

Hres′ =

∑︁

*𝑙*; *𝜆*) = *𝜆*′Hres + (1 −*𝜆*′)J*𝑛.* *𝛼𝑙,𝑚*P′ *𝑚*= *c*(Hres (4)

*𝑙* *𝑚*=1

*𝑙*

*𝑚*}*𝑛*! The resulting contraction polytope *B𝑛*(*𝜆*) = conv{P′ *𝑚*=1has the following properties.

**Theorem 2.1** (Preservation of double stochasticity). *For 𝜆*∈(1/*𝑛,* 1)*, B𝑛*(*𝜆*) ⊆*B𝑛. In particular, every* *contracted residual matrix is doubly stochastic and has spectral norm at most one.*

**Theorem 2.2** (Lower bound of stream mixing). *For 𝜆*∈(1/*𝑛,* 1)*, every entry of a contracted residual* *matrix satisfies*

 *ℎ*res′ *𝑙,𝑖𝑗*≥min

*𝜆,*1 −*𝜆*



*\>* 0*.* (5)

*𝑛*−1

*c*mHC : Balancing Stream Mixing in Hyper-Connections via Geometric Contraction

Proofs are provided in Appendices C.1 and C.2. Theorem 2.1 shows that *c*mHC preserves **exact** **double stochasticity**, ensuring ∥Hres′ ∥2 ≤1. Thus, for fixed mixing coefficients, the residual mixing *𝑙* operator and its transpose are non-expansive, preserving the stabilizing property of doubly stochastic mixing (Xie et al., 2026). Meanwhile, Theorem 2.2 guarantees a strictly positive contribution from every input stream to every output stream for 1/*𝑛\< 𝜆\<* 1, preventing extreme under-mixing.

Equation (4) expresses *c* as an interpolation between the original matrix **Contraction mapping.** and the uniform barycenter J*𝑛*. For 1/*𝑛\< 𝜆\<* 1, we have 0 *\< 𝜆*′*\<* 1, and for any H*,* G ∈*B𝑛*,

∥*c*(H; *𝜆*) −*c*(G; *𝜆*)∥*𝐹*= *𝜆*′∥H −G∥*𝐹.* (6)

Thus, *c* is a contraction mapping on *B𝑛*under the Frobenius norm, with contraction factor *𝜆*′. Since *c*(J*𝑛*; *𝜆*) = J*𝑛*, it also scales each matrix’s distance to the barycenter by *𝜆*′, mapping the original polytope to a smaller region in its relative interior. The general definition of a contraction mapping is provided in Appendix A.3.

As illustrated in Figure 1(b), the original permutation vertices are no longer reachable. Even if *𝜶𝑙* concentrates on a single component, Hres′ becomes the smoothed P′ *𝑚*rather than the permutation *𝑙* vertex P*𝑚*. This indicates that the geometric contraction guarantees a positive cross-stream mixing, which mitigates the under-mixing effect.

## 3. The Mixing Trade-off

Stronger mixing promotes information exchange but may also reduce stream distinguishability. To examine this, we first analyze products of contracted residual matrices. We then study feature and gradient propagation using a local linear approximation to the Transformer branch, Hpost⊤*𝑓*(Hprex; Θ) → Hpost⊤**ΘH**prex = **Ax**, yielding x*𝑙*+1 ≈(Hres′ + A*𝑙*)x*𝑙.* (7) *𝑙*

Together, these analyses motivate a moderate contraction to shallow layers as a trade-off scheme.

### 3.1. Convergence of Cumulative Contraction

Equation (4) defines a contraction on the complete metric space (*B𝑛*(*𝜆*)*,* ∥· ∥*𝐹*) for 1/*𝑛\< 𝜆\<* 1. By Banach’s fixed-point theorem (Banach, 1922), repeated application of this contraction converges to a unique fixed point, that is, the uniform barycenter J*𝑛*. Convergence to the barycenter indicates an over-mixing state: **all output streams assign the same importance to every input stream, rather** **than learning dynamic stream interactions**. Details are provided in Appendix A.3.

Across network layers, the mixing effect accumulates through products of residual matrices. To quantify how contraction strength affects this cumulative mixing, we use *Dobrushin’s ergodicity* *coefficient* (Gaubert and Qu, 2015) *𝜏*(Hres′ ) ∈\[0*,* 1\] to measure the convergence of a non-homogeneous matrix product. It is defined as

*𝑙*

*𝜏*(Hres′ ) := 1 −min

*𝑙* *𝑖\< 𝑗*

*𝑛*

min(*ℎ*res′ *𝑙,𝑖𝑘, ℎ*res′ *𝑙,𝑗𝑘*)*.* (8)

∑︁

*𝑘*=1

A smaller *𝜏*means that different rows share more common mass; when *𝜏*approaches 0, the rows become nearly identical, indicating stronger over-mixing. Then, the following theorem relates the convergence speed of cumulative stream mixing to the contraction strength.

*c*mHC : Balancing Stream Mixing in Hyper-Connections via Geometric Contraction

**Theorem 3.1** (Convergence of cumulative stream mixing). *Let 𝜆𝑙*∈(1/*𝑛,* 1\] *for 𝑙*= 0*, . . . , 𝐿*−1*, where* *𝑙*= (*𝑛𝜆𝑙*−1)/(*𝑛*−1) *and* Hres′ *𝜆𝑙*= 1 *leaves layer 𝑙uncontracted. Define 𝜆*′ = *𝜆*′ + (1 −*𝜆*′ *𝑙*Hres *𝑙*)J*𝑛. Then* *𝑙* *𝑙*

*𝐿*−1 Ö

Hres′ *𝐿*−1−*𝑙* *𝑙*=0

*𝜏*

See Appendix C.3 for the proof. If all layers satisfy *𝜆*′ *𝑙\<* 1, the cumulative residual matrix approaches J*𝑛***at an exponen-** **tial rate** as *𝐿*increases. This implies that limiting such contraction to a small number of layers is important for alleviating the exponential convergence.

L

ෑ

Hl

l=0

L= 24

Figure 3 visualizes the cumulative *𝑙*=0Hres′ residual matrixÎ*𝐿*−1 and its Do*𝑙* brushin coefficient *𝜏*under different *𝜆*and *𝐿*. When *𝜆*decreases from 1 to 0*.*97, *𝜏* drops by about 0*.*5, indicating a much stronger cumulative mixing effect. With *𝜆*= 0*.*7, *𝜏*becomes close to 0, and the cumulative residual matrix is nearly indistinguishable from the uniform barycenter of the Birkhoff polytope. And generally, increasing *𝐿*further reduces *𝜏*, which is consistent with the decreasing cumulative upper bound.

L= 48

*𝑙*=0Hres′ Figure 3 | Cumulative residual matrixÎ*𝐿*−1 and *𝑙* Dobrushin’s ergodicity coefficient *𝜏*under different *𝜆* and network depth *𝐿*. Note that the matrices slightly deviate from exact doubly stochasticity because of the inference-time low-precision conversion.

### 3.2. The Butterfly Effect of Geometric Contraction

*𝐿*−1 Ö

!

*𝜆*′ *𝑙.* (9) *𝑙*=0

≤

λ= 1 λ= 0. 97 λ= 0. 7

res

0.4578 0.2613 0.0551 0.2240

0.2652 0.2834 0.1926 0.2353

0.2443 0.2442 0.2442 0.2442

0.3561 0.3516 0.0727 0.2175

0.3205 0.2219 0.1988 0.2351

0.2443 0.2442 0.2442 0.2442

0.0627 0.0906 0.7070 0.1376

0.1866 0.2221 0.3347 0.2331

0.2443 0.2442 0.2442 0.2442

0.1220 0.2942 0.1630 0.4187

0.2044 0.2489 0.2504 0.2727

0.2443 0.2442 0.2442 0.2442

τ= 0.0231

τ= 0.1656

τ= 0.6539

0.4757 0.0959 0.0962 0.3291

0.2443 0.2495 0.2175 0.2431

0.2385 0.2385 0.2385 0.2385

0.2494 0.3387 0.0806 0.3290

0.2488 0.2513 0.2163 0.2379

0.2385 0.2384 0.2384 0.2385

0.1019 0.2064 0.6208 0.0688

0.2259 0.2136 0.2882 0.2268

0.2385 0.2385 0.2385 0.2385

0.1704 0.3575 0.1998 0.2702

0.2354 0.2401 0.2325 0.2467

0.2385 0.2384 0.2384 0.2385

τ= 0.0462

τ= 0.1173 τ= 0.6372

This section reveals a “butterfly effect” caused by geometric contraction: even a numerically small contraction can not only accelerate the convergence of the cumulative residual matrix, but also affect inference and gradient propagation of *𝜶*, thereby increasing the risk of over-mixing in *c*mHC.

**Stream difference** ∥ ̃x∥*𝐹***during inference.** To highlight the differences among streams, we first apply a mean-difference decomposition to the feature streams:

+ (I*𝑛*−1

x =1

*𝑛*1*𝑛*1⊤ *𝑛*x |{z}

*𝑛*1*𝑛*1⊤ *𝑛*)x |{z}

stream mean

stream difference  ̃x

= J*𝑛*x + Π*𝑛*x*,* (10)

where Π*𝑛*= I*𝑛*−J*𝑛*and I*𝑛*is the *𝑛*× *𝑛*identity matrix. Every column of the stream difference  ̃x sums to 0. To isolate how the contraction affects the stream differences, we align with the local linear approximation and do not consider the differences introduced by the non-linear Transformer branch: Π*𝑛*A*𝑙*J*𝑛*≈0 for *𝑙*≥11. We start from the output streams from the first layer  ̃x1 with stream difference norm ∥ ̃x1∥*𝐹\>* 0. The following theorem bounds the norm of the stream differences.

*c*mHC : Balancing Stream Mixing in Hyper-Connections via Geometric Contraction

෤xF

Figure 4 | Frobenius norms of stream differences ∥ ̃x∥*𝐹*over training steps.

**Theorem 3.2** (Norm upper bound of stream difference). *For 𝐿*≥2 *hyper-connection layers, the stream* *difference norm satisfies*

*𝑘*−1 Ö

(*𝜆*′ *𝑙*+ *ℓ𝑙*) *𝑙*=1

∥ ̃x*𝑘*∥*𝐹*≤

!

∥ ̃x1∥*𝐹* (11)

∥ ̃A*𝑙*Z∥*𝐹* *𝑛*−1*is the normalized contraction coefficient and ℓ𝑙*= supZ≠0

*𝑙*= *𝑛𝜆𝑙*−1 *for* 2 ≤*𝑘*≤*𝐿, where 𝜆*′

*is the* ∥Z∥*𝐹* *Lipschitz constant of* ̃A*𝑙*= Π*𝑛*A*𝑙.*

See Appendix C.4 for the detailed proof. Theorem 3.2 indicates that for fixed *ℓ𝑙*and  ̃x1, a stronger contraction can reduce the upper bound of the stream difference norm. The multiplicative accumulation implies that contraction in earlier layers can suppress differences at later layers. This reveals the over-mixing risk: stronger information exchange can make streams less distinguishable.

We analyze the norm of stream differences ∥ ̃x∥*𝐹*in Figure 4. Note that the upper bound of ∥ ̃x∥*𝐹*is also affected by the training stability of the Transformer layer (*ℓ𝑙*), so deeper layers are not guaranteed to have smaller norms. Still, the stream difference norms for *𝜆*= 0*.*97 and *𝜆*= 0*.*7 are clearly lower than that of *𝜆*= 1. This verifies that geometric contraction suppresses inter-stream differences.

We next analyze **Gradient of the mixing coefficient** *𝜶*. how contraction strength affects the learning of mixing coefficients *𝜶*. Intuitively, simply replacing the preset permutation matrices P*𝑚*with smoother versions P′ *𝑚*should not directly affect the learning of *𝜶*. However, we find that geometric contraction in *c*mHC induces a smoother *𝜶* distribution by reducing the upper bound of the gradient difference between any *𝛼*-pair of permutation matrices. Formally:

**Theorem 3.3** (Gradient difference of different permutations). *For two different permutation matrices* P*𝑖,* P*𝑗*∈R*𝑛*×*𝑛,* *the gradient difference of the pretraining loss* L *w.r.t. their* *coefficients 𝛼𝑙,𝑖, 𝛼𝑙,𝑗is bounded by*

|(∇*𝛼𝑙,𝑖*−∇*𝛼𝑙,𝑗*)L| ≤2*𝜆*′ *𝑙*∥∇ ̃x*𝑙*+1L∥*𝐹*∥ ̃x*𝑙*∥*𝐹.* (12)

cmHC (λ= 0.97)

mHC-lite

#Permutation

Figure 5 | Distributions of mixing coefficients *𝜶*over the vertices of *B*4 (across all layers of nanoGPT-L). The 24 vertices are ranked by their *𝛼*value. Curves indicate the medians. See Appendix E.4 for full results.

See Appendix C.5 for the detailed proof. From Theorem 3.2, contraction lowers the bound on ∥ ̃x*𝑙*∥*𝐹*. For a fixed incoming gradient ∥∇ ̃x*𝑙*+1L∥*𝐹*, this also lowers the corresponding upper bound on |(∇*𝛼𝑙,𝑖*−∇*𝛼𝑙,𝑗*)L|. This reveals that contraction tends to assign similar gradients to different coefficients of

*c*mHC : Balancing Stream Mixing in Hyper-Connections via Geometric Contraction

permutation matrices, consequently **leading to a smoother distribution of** *𝜶*, which further promotes stream mixing. This explains why a numerically small contraction can substantially encourage mixing, while a strong contraction may instead increase the risk of over-mixing.

To examine this effect, we sort the coefficients *𝜶*over all vertices of *B*4 in descending order, and compare their distributions across all layers between mHC-lite and *c*mHC with *𝜆*= 0*.*97. Figure 5 shows that *c*mHC assigns more mass to the non-dominant vertices rather than only accumulating mass at vertex 0. This supports that geometric contraction induces a smoother *𝜶*distribution.

### 3.3. A Moderate Contraction to the Birkhoff Polytope

The analyses in Secs. 3.1 and 3.2 identify a risk of over-mixing: cumulative contraction drives Hres′

exponentially toward the uniform barycenter of the Birkhoff polytope, and the contraction can also affect stream differences and induce a smoother coefficient distribution. These findings motivate a mixing trade-off strategy to control both strength and layers of the contraction. We **apply moderate** **contraction only to the first** *𝐾***layers while allowing near-identity mappings in deeper layers**:

( *𝜆*P*𝑚*+1−*𝜆*

*𝑛*−1(1*𝑛*1⊤ *𝑛*−P*𝑚*)*,* *𝑙*≤*𝐾*−1*,* (13) P*𝑚,* *𝑙\> 𝐾*−1*.*

P′ *𝑙,𝑚*=

We set a single contraction coefficient *𝜆*shared by all first *𝐾*layers. This improves the expressivity of hyper-connection architectures while reducing the risk of over-mixing.

Contractions at shallow layers are more effective than at deeper **Why contract shallow layers?** layers because **the contraction effect can accumulate and influence all subsequent layers.** We first provide a direct corollary from Theorem 3.1 below to extend it to any prefix ending at layer *𝑘*, where 1 ≤*𝑘*≤*𝐿*.

**Corollary 3.1** (Cumulative mixing at intermediate layers). *Let 𝜆𝑙*∈(1/*𝑛,* 1\] *for 𝑙*= 0*, . . . , 𝐿*−1*. Then,* *for any 𝑘*∈{1*, . . . , 𝐿*}*,*

*𝑘*−1 Ö

Hres′

*𝜏*

*𝑘*−1 Ö

!

*𝜆*′ *𝑙.* (14)

≤

This means the bound at layer *𝑘*depends only on the normalized contraction coefficients *𝜆*′ *𝑙*in the first *𝑘*layers. For a shallow contraction in the first *𝐾*layers, *𝜆𝑙\<* 1 for *𝑙*= 0*,* · · · *, 𝐾*, so the Dobrushin’s coefficient has a smaller bound at layer *𝑘*. This shows that shallow contraction can propagate its mixing effect through subsequent intermediate layers2, whereas deep contraction affects only the final stages of stream interaction. From a hierarchical perspective of deep representation learning, shallower layers also tend to encode more general features and deeper layers become more specialized (Yosinski et al., 2014), so it should be more cautious to mix streams in deeper layers. This finding is consistent with recent work highlighting the greater importance of early mixers (Zhao et al., 2026). We further provide empirical evidence in Sec. 4.2.

## 4. Experiments

Following Yang and Gao (2026), we evaluate language modeling on two extensive web **Setup.** datasets: OpenWebText (Gokaslan and Cohen, 2019) and FineWeb-Edu (Lozhkov et al., 2024). We

*c*mHC : Balancing Stream Mixing in Hyper-Connections via Geometric Contraction

Table 1 | nanoGPT results on OpenWebText and FineWeb-Edu (mean ± standard deviation for 3 replicate experiments). All methods use 4 streams except “Residual, *𝑛*= 1”. *Avg. Loss Rank* marks the average rank over the Train Loss and Val. Loss. Best results are in **bold**. See Appendix E.1 for results on a different seed.

nanoGPT-S, #Layers=12 nanoGPT-M, #Layers=24 nanoGPT-L, #Layers=48

Method Train Loss Val. Loss Grad. Norm Train Loss Val. Loss Grad. Norm Train Loss Val. Loss Grad. Norm *Avg. Loss Rank*

*OpenWebText* Residual, *𝑛*= 1 3*.*5677±0*.*0006 3*.*5636±0*.*0007 0*.*4239±0*.*0194 3*.*3371±0*.*0008 3*.*3363±0*.*0007 0*.*3452±0*.*0099 3*.*2311±0*.*0009 3*.*2442±0*.*0001 0*.*3330±0*.*0064 11*.*8 Residual, *𝑛*= 4 3*.*4777±0*.*0039 3*.*4742±0*.*0036 0*.*3877±0*.*0339 3*.*2591±0*.*0029 3*.*2587±0*.*0028 0*.*3751±0*.*0150 3*.*1801±0*.*0009 3*.*1909±0*.*0011 0*.*4537±0*.*0325 6*.*0 3*.*4749±0*.*0017 3*.*4796±0*.*0072 0*.*4300±0*.*0584 3*.*2697±0*.*0008 3*.*2681±0*.*0006 0*.*4990±0*.*1291 3*.*2232±0*.*0013 3*.*2356±0*.*0011 0*.*5519±0*.*1373 9*.*7 `HC` 3*.*4813±0*.*0059 3*.*4775±0*.*0064 0*.*3882±0*.*0269 3*.*2562±0*.*0016 3*.*2558±0*.*0013 0*.*3734±0*.*0146 3*.*1795±0*.*0020 3*.*1920±0*.*0020 0*.*4665±0*.*0357 6*.*0 mHC 3*.*4801±0*.*0027 3*.*4759±0*.*0021 0*.*3688±0*.*0155 3*.*2578±0*.*0034 3*.*2564±0*.*0034 0*.*3854±0*.*0197 3*.*1821±0*.*0033 3*.*1949±0*.*0033 0*.*4317±0*.*0202 6*.*7 mHC-lite 3*.*4809±0*.*0024 3*.*4766±0*.*0029 0*.*3898±0*.*0338 3*.*2612±0*.*0041 3*.*2602±0*.*0041 0*.*3867±0*.*0177 3*.*1807±0*.*0019 3*.*1934±0*.*0024 0*.*4589±0*.*0322 8*.*0 KromHC *c*mHC, *𝜆*= 0*.*70, all layers 3*.*4790±0*.*0045 3*.*4756±0*.*0046 0*.*3637±0*.*0134 3*.*2626±0*.*0021 3*.*2618±0*.*0023 0*.*3760±0*.*0160 3*.*2063±0*.*0016 3*.*2169±0*.*0013 0*.*4346±0*.*0164 9*.*0 *c*mHC, *𝜆*= 0*.*85, all layers 3*.*4770±0*.*0025 3*.*4732±0*.*0026 0*.*3634±0*.*0166 3*.*2579±0*.*0031 3*.*2575±0*.*0029 0*.*3758±0*.*0150 3*.*2012±0*.*0012 3*.*2119±0*.*0014 0*.*4334±0*.*0155 6*.*7 *c*mHC, *𝜆*= 0*.*97, all layers 3*.*4745±0*.*0014 3*.*4713±0*.*0014 0*.*3629±0*.*0121 3*.*2550±0*.*0018 3*.*2542±0*.*0020 0*.*3790±0*.*0159 3*.*1915±0*.*0016 3*.*2026±0*.*0013 0*.*4456±0*.*0252 4*.*2 *c*mHC, *𝜆*= 0*.*97, *𝐾*= 10 3*.*4755±0*.*0035 3*.*4718±0*.*0037 0*.*3805±0*.*0195 3*.*2588±0*.*0029 3*.*2584±0*.*0029 0*.*3705±0*.*0141 3*.***1785**±0*.*0009 3*.***1893**±0*.*0011 0*.*4340±0*.*0150 4*.*2 *c*mHC, *𝜆*= 0*.*97, *𝐾*= 5 3*.*4731±0*.*0028 3*.*4693±0*.*0035 0*.*3726±0*.*0182 3*.*2563±0*.*0014 3*.*2549±0*.*0017 0*.*3734±0*.*0142 3*.*1801±0*.*0007 3*.*1913±0*.*0005 0*.*4341±0*.*0141 3*.*2 *c*mHC, *𝜆*= 0*.*97, *𝐾*= 2 3*.***4723**±0*.*0025 3*.***4686**±0*.*0027 0*.*3774±0*.*0200 3*.***2548**±0*.*0006 3*.***2540**±0*.*0007 0*.*3726±0*.*0137 3*.*1791±0*.*0032 3*.*1904±0*.*0032 0*.*4353±0*.*0140 1*.*3

*FineWeb-Edu* Residual, *𝑛*= 1 3*.*5284±0*.*0023 3*.*5319±0*.*0021 0*.*4395±0*.*0204 3*.*3228±0*.*0042 3*.*3206±0*.*0042 0*.*3603±0*.*0094 3*.*2308±0*.*0002 3*.*2270±0*.*0002 0*.*3347±0*.*0059 11*.*2 Residual, *𝑛*= 4 3*.*4644±0*.*0017 3*.*4684±0*.*0017 0*.*3645±0*.*0127 3*.*2489±0*.*0005 3*.*2474±0*.*0008 0*.*3689±0*.*0136 3*.*1837±0*.*0023 3*.*1819±0*.*0023 0*.*4587±0*.*0297 5*.*3 3*.*4699±0*.*0001 3*.*4724±0*.*0003 0*.*4493±0*.*0708 3*.*2900±0*.*0053 3*.*2898±0*.*0056 2*.*7226±2*.*2325 3*.*2413±0*.*0188 3*.*2363±0*.*0179 0*.*9607±0*.*6755 10*.*8 `HC` 3*.*4626±0*.*0009 3*.*4667±0*.*0010 0*.*3684±0*.*0125 3*.*2483±0*.*0010 3*.*2471±0*.*0005 0*.*3663±0*.*0121 3*.*1862±0*.*0009 3*.*1838±0*.*0008 0*.*4755±0*.*0338 4*.*0 mHC 3*.***4621**±0*.*0008 3*.***4660**±0*.*0013 0*.*3709±0*.*0137 3*.*2480±0*.*0026 3*.*2477±0*.*0023 0*.*3742±0*.*0163 3*.*1884±0*.*0020 3*.*1846±0*.*0021 0*.*4502±0*.*0250 4*.*3 mHC-lite 3*.*4643±0*.*0016 3*.*4673±0*.*0016 0*.*3653±0*.*0123 3*.*2485±0*.*0021 3*.*2480±0*.*0018 0*.*3695±0*.*0138 3*.*1836±0*.*0006 3*.***1802**±0*.*0004 0*.*4531±0*.*0249 4*.*3 KromHC *c*mHC, *𝜆*= 0*.*70, all layers 3*.*4678±0*.*0020 3*.*4718±0*.*0020 0*.*3648±0*.*0118 3*.*2514±0*.*0018 3*.*2503±0*.*0021 0*.*3683±0*.*0161 3*.*2067±0*.*0010 3*.*2049±0*.*0011 0*.*4320±0*.*0014 9*.*3 *c*mHC, *𝜆*= 0*.*85, all layers 3*.*4652±0*.*0022 3*.*4691±0*.*0019 0*.*3653±0*.*0130 3*.*2466±0*.*0017 3*.*2454±0*.*0019 0*.*3750±0*.*0174 3*.*2059±0*.*0019 3*.*2043±0*.*0019 0*.*4393±0*.*0155 6*.*0 *c*mHC, *𝜆*= 0*.*97, all layers 3*.*4673±0*.*0022 3*.*4713±0*.*0024 0*.*3593±0*.*0118 3*.*2477±0*.*0011 3*.*2463±0*.*0009 0*.*3800±0*.*0221 3*.*1936±0*.*0013 3*.*1924±0*.*0013 0*.*4644±0*.*0346 6*.*3 *c*mHC, *𝜆*= 0*.*97, *𝐾*= 10 3*.*4679±0*.*0004 3*.*4718±0*.*0004 0*.*3682±0*.*0137 3*.***2465**±0*.*0019 3*.***2453**±0*.*0018 0*.*3685±0*.*0128 3*.*1883±0*.*0023 3*.*1864±0*.*0021 0*.*4563±0*.*0290 5*.*7 *c*mHC, *𝜆*= 0*.*97, *𝐾*= 5 3*.*4642±0*.*0008 3*.*4677±0*.*0009 0*.*3651±0*.*0125 3*.*2487±0*.*0027 3*.*2474±0*.*0024 0*.*3691±0*.*0125 3*.*1845±0*.*0024 3*.*1832±0*.*0026 0*.*4556±0*.*0253 5*.*0 *c*mHC, *𝜆*= 0*.*97, *𝐾*= 2 3*.*4634±0*.*0002 3*.*4672±0*.*0006 0*.*3683±0*.*0136 3*.*2480±0*.*0021 3*.*2464±0*.*0020 0*.*3707±0*.*0130 3*.***1834**±0*.*0012 3*.*1817±0*.*0014 0*.*4364±0*.*0181 2*.*8

compare *c*mHC with representative residual and hyper-connection baselines. (1) Vanilla residual connections “Residual” with one single stream *𝑛*= 1 and multiple independent streams (*e.g., 𝑛*= 4) without mixing. (2) Original `HC` (Zhu et al., 2025) without the Birkhoff constraint on the residual matrices. (3) mHC (Xie et al., 2026) with the Sinkhorn-Knopp iteration constraint. (4) mHC-lite (Yang and Gao, 2026) with the exact Birkhoff von-Neumann parameterization of the residual matrices. (5) KromHC (Zhou et al., 2026) which decomposes doubly stochastic matrices into Kronecker products of smaller ones. See Appendix D for more details.

### 4.1. Results on GPT-2

We train nanoGPT-S, nanoGPT-M, and nanoGPT-L from scratch for 10k iterations using the nanoGPT framework (Karpathy, 2025). These models have 12, 24, and 48 hyper-connection layers3and approximately 45M, 0*.*12B, and 0*.*36B parameters, respectively. All methods use *𝑛*= 4 streams unless specified otherwise. Results are averaged over three runs.

Table 1 shows that *c*mHC **with** *𝜆*= 0*.*97 **and** *𝐾*= 2 **achieves the best** **Main comparative results.** **average loss rank on both datasets**. On OpenWebText, this configuration outperforms both mHC and mHC-lite in training and validation loss at every scale, reducing validation loss over mHC-lite by 0*.*0073, 0*.*0024, and 0*.*0045, respectively. On FineWeb-Edu, *c*mHC achieves the lowest training and validation losses for nanoGPT-M (*𝐾*= 10) and the lowest training loss for nanoGPT-L (*𝐾*= 2), while remaining competitive on nanoGPT-S. Besides, the gradient norms of *c*mHC remain comparable to the traditional mHC and mHC-lite while significantly better than the unconstrained `HC`. These

*c*mHC : Balancing Stream Mixing in Hyper-Connections via Geometric Contraction

## K

## K

Figure 6 | Loss gaps relative to *c*mHC and gradient norms (nanoGPT-S; OpenWebText).

Table 2 | Shallow and deep contractions on OpenWebText (mean ± standard deviation over 3 runs) with fixed *𝜆*= 0*.*97. Best results are in **bold**.

nanoGPT-S, #Layers=12 nanoGPT-M, #Layers=24 nanoGPT-L, #Layers=48

Method Train Loss Val. Loss Grad. Norm Train Loss Val. Loss Grad. Norm Train Loss Val. Loss Grad. Norm *Avg. Loss Rank*

*c*mHC, *𝐾*= 2 3*.***4723**±0*.*0025 3*.***4686**±0*.*0027 0*.*3774±0*.*0200 3*.*2548±0*.*0006 3*.*2540±0*.*0007 0*.*3726±0*.*0137 3*.***1791**±0*.*0032 3*.***1904**±0*.*0032 0*.*4353±0*.*0140 1*.*3 *c*mHC, *𝐾*= −1 3*.*4780±0*.*0028 3*.*4743±0*.*0027 0*.*3770±0*.*0199 3*.*2557±0*.*0019 3*.*2549±0*.*0020 0*.*3728±0*.*0148 3*.*1812±0*.*0023 3*.*1918±0*.*0026 0*.*4360±0*.*0153 3*.*0 *c*mHC, *𝐾*= −2 3*.*4847±0*.*0022 3*.*4802±0*.*0022 0*.*3940±0*.*0337 3*.*2576±0*.*0047 3*.*2569±0*.*0046 0*.*3738±0*.*0167 3*.*1795±0*.*0018 3*.*1908±0*.*0018 0*.*4368±0*.*0151 3*.*2 *c*mHC, *𝐾*= −10 3*.*5225±0*.*0496 3*.*5184±0*.*0492 1*.*3792±0*.*1961 3*.***2528**±0*.*0019 3*.***2518**±0*.*0017 0*.*3761±0*.*0169 3*.*1798±0*.*0022 3*.*1906±0*.*0021 0*.*4449±0*.*0172 2*.*5

results demonstrate improved language modeling through moderate stream mixing without additional learnable parameters.

Figure 6 shows the training curves of the loss gap and gradient norm. **Convergence and stability.** *c*mHC obtains the lowest training loss at convergence. Although `HC` appears to converge faster in the first 4k steps, its residual matrices are unconstrained, resulting in the largest training fluctuations among all methods. A similar pattern is observed in the gradient norm: `HC` continues to fluctuate by ∼0*.*05 in later training stages and remains substantially higher than the other baselines, whereas *c*mHC maintains one of the lowest and most stable gradient norms. Moreover, in Figure 6, all existing baselines have higher training losses than traditional residual connections with 4 independent streams, while *c*mHC is the only method that achieves a lower training loss. See Appendix E.2 for more results on nanoGPT-M and nanoGPT-L.

**Ablation on** *𝜆*. With contraction applied to all layers, the moderate contraction *𝜆*= 0*.*97 consistently outperforms the strong contraction *𝜆*= 0*.*70 on both datasets. The validation-loss advantage grows from 0*.*0043 to 0*.*0143 on OpenWebText and from 0*.*0005 to 0*.*0125 on FineWeb-Edu as depth increases from 12 to 48 layers. These results support our mixing trade-off strategy that applies a moderate contraction.

**Ablation on** *𝐾*. Fixing *𝜆*= 0*.*97, we test the contraction on the first *𝐾*∈{2*,* 5*,* 10} and all layers. The results in Table 1 suggest that applying contraction to only a few layers works better than applying it to all layers, especially in deeper networks. Average loss ranks also improve as *𝐾*decreases from 10 to 5 to 2. These results support our mixing trade-off strategy that encourages stream mixing on shallow layers.

*c*mHC : Balancing Stream Mixing in Hyper-Connections via Geometric Contraction

**(a)** 6B-MoE **(b)** 300B-MoE

Figure 7 | Loss gaps relative to *c*mHC and gradient norms (6B- and 300B-MoE; FineWeb-Edu).

### 4.2. Shallow vs. Deep Contraction

To examine whether shallow contraction outperform deeper contraction, we conduct an experiment by keeping *𝜆*= 0*.*97 and the other experimental settings fixed, and applying contraction to the last *𝑚* layers, denoted by *𝐾*= −*𝑚*for *𝑚*∈{1*,* 2*,* 10}.

We can observe from the results in Table 2 that **shallow contraction yields lower training and** **validation losses than deep contraction on both nanoGPT-S and nanoGPT-L**. The only exception is *𝐾*= −10 on nanoGPT-M, but the same setting substantially raises nanoGPT-S validation loss to 3*.*5184. **Deep contraction models also have higher gradient norms in 8/9 cases, suggesting less** **stable training.** These results indicate that deep contraction does not yield a consistent and robust improvement over shallow contraction.

### 4.3. Scalability: From 6B to 300B Parameters

We evaluate scalability using 6B and 300B parameter mixture-of-experts (MoE) (Shazeer **Setup.** et al., 2017) language models trained on FineWeb-Edu. Both adopt a DeepSeek-style architecture (DeepSeek-AI, 2024) with multi-latent attention and sparse MoE layers, using four residual streams. We set the *c*mHC contraction coefficient to *𝜆*= 0*.*97 for 6B and *𝜆*= 0*.*96 for 300B. Full architecture, training, and contraction settings are provided in Appendix D.1.

Figure 7 compares the training loss gaps relative to *c*mHC and the corresponding gradient norms. At the 6B scale, after an early transient, *c*mHC finishes training with loss advantages of 0*.*002 over mHC and 0*.*005 over mHC-lite at step 71*.*5k. Moreover, the gradient norm of *c*mHC keeps an advantage over the two baselines, indicating its training stability. From our scalability test on 300B-MoE, *c*mHC also attains a lower loss than mHC, with a gap of 0*.*0157 at step 2k; *c*mHC maintains smaller and smoother gradient norms, whereas mHC exhibits larger fluctuations. These results provide evidence that the benefit of our geometric contraction extends from 6B to substantially larger 300B models, including both lower losses and more stable optimization.

### 4.4. Efficient Fused Operators on Ascend NPUs

Although the geometric contraction introduces no additional asymptotic computation, a direct framework implementation still launches several small operators and repeatedly accesses the widened multi-stream state. We therefore implement fused Pre and Post operators in Ascend C (Huawei Technologies Co., Ltd., 2025). The Pre operator combines coefficient generation, stream aggrega*𝑙,𝑚*}*𝑛*! tion, and the projection of *𝜶𝑙*onto the contracted permutation matrices {P′ *𝑚*=1; the Post operator fuses residual mixing and post expansion. Dense projections run on cube cores, whereas reductions, nonlinearities, and the small-*𝑛*mixing operations run on vector cores. The contracted bases are prepared once per layer and cached, so the kernels implement exactly the same parameterization as (3). Architecture diagrams, kernel data paths, backward equations, and memory-layout details are provided in Appendix F.

*c*mHC : Balancing Stream Mixing in Hyper-Connections via Geometric Contraction

Table 3 | Total latency of the complete fused *c*mHC and mHC operator pipelines on Ascend 910C, including both forward and backward Pre and Post operators. Better latency time is in **bold**.

Total latency (*𝜇*s) Input Speedup Reduction \[*𝐵, 𝑆, 𝑛, 𝐷*\] *c*mHC mHC

\[1*,* 4096*,* 4*,* 2048\] 1*,* **474***.***59** 2*,* 670*.*02 1*.*81× 44*.*8% \[1*,* 4096*,* 4*,* 3584\] 2*,* **706***.***02** 3*,* 923*.*59 1*.*45× 31*.*0% \[1*,* 4096*,* 4*,* 7168\] 6*,* **472***.***56** 8*,* 523*.*01 1*.*32× 24*.*1%

We benchmark the complete fused-operator pipeline on an Ascend 910C server with CANN 9.1.0. All workloads use *𝐵*= 1, *𝑆*= 4096, and *𝑛*= 4; the Transformer sublayer is excluded so that the comparison isolates the hyper-connection operators. As shown in Table 3, our implementation reduces total forward + backward latency by 44*.*8%, 31*.*0%, and 24*.*1% as *𝐷*increases from 2*,* 048 to 7*,* 168. The benefit is largest at smaller hidden dimensions, where launch and intermediate-memory overhead constitute a larger share of execution time. Detailed Pre/Post breakdowns and comparison with an unfused MindSpore (MindSpore, 2022) implementation are reported in Appendix F.

## 5. Conclusion

We study how manifold-constrained hyper-connections mix information across feature streams. We first reveal that residual matrices in traditional methods tend to stay close to the permutation vertices of the Birkhoff polytope, leading to under-mixing, while excessive mixing can drive streams toward a uniform state and suppress their differences. Motivated by this mixing trade-off, we propose *c*mHC, which geometrically contracts the Birkhoff polytope toward its interior, providing a provable bound on stream mixing without introducing any new parameterization. Our analysis bounds cumulative residual mixing, stream differences and gradient differences of mixing coefficients across layers, showing that the effect of contraction depends jointly on its strength and the number of contracted layers. This motivates a simple but effective strategy that applies a moderate contraction to shallow layers to prevent over-mixing. Our comparative experiments and analyses of training dynamics from GPT-2 to 6B- and 300B-MoE models validate the effectiveness and scalability of *c*mHC. We further develop fused operators for *c*mHC on Ascend NPUs, reducing hyper-connection execution latency by up to 44.8%, to further support industrial use.

## References

Ekaterina Alimaskina, Gleb Molodtsov, and Aleksandr Beznosikov. Analyzing stream collapse in hyper-connections: From diagnosis to mitigation. In *ICML 2026 Workshop on Weight-Space Symmetries:* *from Foundations to Practical Applications*, 2026.

Stefan Banach. Sur les opérations dans les ensembles abstraits et leur application aux équations intégrales. *Fundamenta Mathematicae*, 3(1):133–181, 1922.

Garrett Birkhoff. Three observations on linear algebra. *Univ. Nac. Tacuman, Rev. Ser. A*, 5:147–151, 1946.

Torque Dandachi and Sophia Diggs-Galligan. go-mHC: Direct parameterization of manifoldconstrained hyper-connections via generalized orthostochastic matrices. *arXiv:2604.02309*, 2026.

DeepSeek-AI. DeepSeek-V2: A strong, economical, and efficient mixture-of-experts language model. *arXiv:2405.04434*, 2024.

*c*mHC : Balancing Stream Mixing in Hyper-Connections via Geometric Contraction

DeepSeek-AI et al. DeepSeek-R1: Incentivizing reasoning capability in LLMs via reinforcement learning. *arXiv preprint arXiv:2501.12948*, 2025.

DeepSeek-AI et al. DeepSeek-V4: Towards highly efficient million-token context intelligence. *arXiv* *preprint arXiv:2606.19348*, 2026.

Stephane Gaubert and Zheng Qu. Dobrushin’s ergodicity coefficient for Markov operators on cones. *Integral Equations and Operator Theory*, 81(1):127–150, 2015.

Aaron Gokaslan and Vanya Cohen. OpenWebText corpus, 2019. URL `http://Skylion007.github.` `io/OpenWebTextCorpus`.

Aaron Grattafiori et al. The Llama 3 herd of models. *arXiv preprint arXiv:2407.21783*, 2024.

Yuxuan Gu, Wuyang Zhou, Huijun Xing, and Danilo Mandic. TEMPER: Tensorized efficient manifoldconstrained parameterization for expressive residual routing. *arXiv:2608.07851*, 2026.

Haoqiang Guo, Xuyi Chen, Bo Ke, Yishu Lei, Ziyang Xu, Shikun Feng, Ximen, and Wenhan Luo. oHC: Orthogonal hyper-connections on SO(4) via quaternions. *arXiv:2609.02672*, 2026.

Kaiming He, Xiangyu Zhang, Shaoqing Ren, and Jian Sun. Deep residual learning for image recognition. In *CVPR*, pages 770–778, 2016.

Zhongjiang He et al. Telechat technical report. *arXiv preprint arXiv:2401.03804*, 2024.

Huawei Technologies Co., Ltd. About Ascend C. CANN Documentation, `https://www.hiascend.` `com/document/detail/en/canncommercial/850/opdevg/Ascendcopdevg/atlas_` ascendc\_map\_10\_0002.html, 2025.

Huawei Technologies Co., Ltd. CANN 9.1.0 Documentation. Ascend Developer Zone, `https://www.hiascend.com/document/detail/zh/CANNCommunityEdition/910/` `index/index.html`, 2026.

Andrej Karpathy. nanochat: The best ChatGPT that $100 can buy, 2025. URL `https://github.` `com/karpathy/nanochat`.

Xinzhang Liu et al. Training report of telechat3-moe. *arXiv preprint arXiv:2512.24157*, 2025.

Zhaoyi Liu, Haichuan Zhang, and Ang Li. Spectral-sphere-constrained hyper-connections. In *NeurIPS*, 2026.

Anton Lozhkov, Loubna Ben Allal, Leandro von Werra, and Thomas Wolf. Fineweb-Edu: the finest collection of educational content, 2024. URL `https://huggingface.co/datasets/` `HuggingFaceFW/fineweb-edu`.

Anton Lyubinin. TBP-mHC: full expressivity for manifold-constrained hyper connections through transportation polytopes. *arXiv:2605.21724*, 2026.

MindSpore Documentation, `https://www.`

MindSpore. MindSpore technical white paper. `mindspore.cn/docs/en/r1.7/design/technical_white_paper.html`, 2022. Accessed: 2026-08-27.

Bowen Peng, Jeffrey Quesnelle, Honglu Fan, and Enrico Shippole. YaRN: Efficient context window extension of large language models. In *ICLR*, 2024.

*c*mHC : Balancing Stream Mixing in Hyper-Connections via Geometric Contraction

William Peng, Josheev Rai, Kevin Tseng, Siwei Wang, and Sean Wu. Ablate and rescue: A causal analysis of residual stream hyper-connections. *arXiv:2603.14833*, 2026.

Biswa Sengupta, Jinhua Wang, and Leo Brunswic. JPmHC dynamical isometry via orthogonal hyper-connections. *arXiv:2602.18308*, 2026.

Noam Shazeer. GLU variants improve Transformer. *arXiv:2002.05202*, 2020.

Noam Shazeer, Azalia Mirhoseini, Krzysztof Maziarz, Andy Davis, Quoc Le, Geoffrey Hinton, and Jeff Dean. Outrageously large neural networks: The sparsely-gated mixture-of-experts layer. In *ICLR*, 2017.

Shuangyong Song et al. Telechat to xing4: Advancing frontier agentic models on domestic chips and frameworks. *arXiv preprint arXiv:2611.22115*, 2026.

Jianlin Su, Murtadha Ahmed, Yu Lu, Shengfeng Pan, Wen Bo, and Yunfeng Liu. RoFormer: Enhanced Transformer with rotary position embedding. *Neurocomputing*, 568:127063, 2024.

John von Neumann. A certain zero-sum two-person game equivalent to the optimal assignment problem. *Contributions to the Theory of Games (AM-28), Volume II*, 2:5–12, 1953.

Zihan Wang et al. Telechat: An open-source bilingual large language model. In *Proceedings of the* *10th SIGHAN Workshop on Chinese Language Processing (SIGHAN-10)*, pages 10–20, 2024.

Zihan Wang et al. Technical report of telechat2, telechat2. 5 and t1. *arXiv preprint arXiv:2507.18013*, 2025.

Zhenda Xie, Yixuan Wei, Huanqi Cao, Chenggang Zhao, Chengqi Deng, Jiashi Li, Damai Dai, Huazuo Gao, Mingyu Xu, Kuai Yu, et al. mHC: Manifold-constrained hyper-connections. In *ICML*, 2026.

An Yang et al. Qwen3 technical report. *arXiv preprint arXiv:2505.09388*, 2025.

Yongyi Yang and Jianyang Gao. mHC-lite: You don’t need 20 Sinkhorn-Knopp iterations. In *ICLR* *2026 Workshop on Geometry-grounded Representation Learning and Generative Modeling*, 2026.

Jason Yosinski, Jeff Clune, Yoshua Bengio, and Hod Lipson. How transferable are features in deep neural networks? In *NIPS*, pages 3320–3328, 2014.

Biao Zhang and Rico Sennrich. Root mean square layer normalization. In *NeurIPS*, pages 12381– 12392, 2019.

Xiangdong Zhang, Xiaohan Qin, Sunan Zou, Tuo Dai, Xiaoming Shi, Huaijin Wu, Yebin Yang, Zhuo Xia, Shaofeng Zhang, Lin Yao, et al. xHC: Expanded hyper-connections. In *NeurIPS*, 2026.

Pengxiang Zhao, Xing Li, Xianzhi Yu, Wei Guo, and Zhenhua Dong. How does mHC use its residual streams? selective routing and near-identity mixing. *arXiv:2609.05309*, 2026.

Wuyang Zhou, Yuxuan Gu, Giorgos Iacovides, and Danilo Mandic. KromHC: Manifold-constrained hyper-connections with Kronecker-product residual matrices. In *ICML*, 2026.

Defa Zhu, Hongzhi Huang, Zihao Huang, Yutao Zeng, Yunyao Mao, Banggu Wu, Qiyang Min, and Xun Zhou. Hyper-connections. In *ICLR*, 2025.

*c*mHC : Balancing Stream Mixing in Hyper-Connections via Geometric Contraction

## Appendix Contents

## A Preliminary

Manifold-Constrained Hyper-Connections (mHC) . . . . . . . . . . . . . . . . . . . . .

A.1

A.2 mHC-lite: Birkhoff-von Neumann Parameterization . . . . . . . . . . . . . . . . . .

A.3 Contraction Mapping and the Uniform Fixed Point . . . . . . . . . . . . . . . . . . . .

## B Related Work

## C Proofs

C.1 Proof of Theorem 2.1 . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

C.2 Proof of Theorem 2.2 . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

C.3 Proof of Theorem 3.1 . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

C.4 Proof of Theorem 3.2 . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

C.5 Proof of Theorem 3.3 . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

## D Experiment Setup

D.1 Experiment Setup for Large-Scale MoEs . . . . . . . . . . . . . . . . . . . . . . . . .

## E Full Results

E.1 Results on Seed 1338 . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

E.2 Training Loss and Gradient Norm on GPT-2 . . . . . . . . . . . . . . . . . . . . . . .

E.3 Visualization of Residual Matrices . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

E.4 Smoothness of the Mixing Coefficient . . . . . . . . . . . . . . . . . . . . . . . . . . .

E.5 Scaling to More Streams . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

F**Implementation Details of the Fused Operator**

F.1 Architecture-Aware Fusion Principles . . . . . . . . . . . . . . . . . . . . . . . . . . .

F.2 Fused Pre Forward Kernel . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

F.3 Fused Pre Backward Kernel and State Reuse . . . . . . . . . . . . . . . . . . . . . . .

F.4 Fused Post Forward and Backward Kernels . . . . . . . . . . . . . . . . . . . . . . . .

F.5 Operator-Level Performance . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

*c*mHC : Balancing Stream Mixing in Hyper-Connections via Geometric Contraction

## A. Preliminary

**A.1. Manifold-Constrained Hyper-Connections (**mHC)

To resolve the training instability of `HC` caused by the unconstrained residual matrix Hres, DeepSeek

proposed Manifold-Constrained Hyper-Connections (mHC) (Xie et al., 2026) which constrains Hres

to the space of doubly stochastic matrices, known as the *Birkhoff polytope B𝑛*. A matrix U ∈R*𝑛*×*𝑛*is

doubly stochastic if it satisfies:

*𝑛*

∑︁

*𝑢𝑖𝑗*≥0 ∀*𝑖, 𝑗*∈{1*, . . . , 𝑛*}*,*

*𝑛*

∑︁

*𝑢𝑖𝑗*= 1 ∀*𝑖,*

*𝑖*=1

*𝑢𝑖𝑗*= 1 ∀*𝑗.* (15)

*𝑗*=1

By forcing Hresto be doubly stochastic, the mixing between feature streams becomes a convex

combination. As the spectral norm of a doubly stochastic matrix is bounded by 1, it prevents signal

amplification and guarantees the mathematical preservation of the identity mapping. In standard

mHC, projection onto *B𝑛*is achieved via the iterative Sinkhorn-Knopp algorithm:

−1 −1   1⊤

Hres Hres Hres Hres *𝑛*Hres (0)= exp(S)*,* *,* (*𝑡*+1)= Diag (*𝑡*)Diag (16) (*𝑡*)1*𝑛* (*𝑡*)

where S ∈R*𝑛*×*𝑛*is a learned logit matrix.

The components of a mHC block can be formalized as

x′ *𝑙*= RMSNorm(flatten(x*𝑙*))*,*





 

Hpre *𝑎*pre *𝑙*Wpre + bpre x′ = *𝜎* *,* *𝑙* *𝑙* *𝑙* *𝑙*

 

Hpost *𝑎*post *𝑙*Wpost + bpost x′ = 2*𝜎* *,* *𝑙* *𝑙* *𝑙* *𝑙*

 + bres *𝑙*mat  x′

Hres *𝑎*res *𝑙*Wres *,* = Sinkhorn-Knopp   *𝑙* *𝑙* *𝑙*

(17)

∈R*𝑛𝑑*×*𝑛*2and bpre ∈R1×*𝑛*2are linear projection

where Wpre *,* Wpost *,* bpost ∈R*𝑛𝑑*×*𝑛*, Wres ∈R1×*𝑛*, bres *𝑙* *𝑙* *𝑙* *𝑙* *𝑙* *𝑙* are learnable scalars; mat : R1×*𝑛*2→R*𝑛*×*𝑛*is a

weights and biases, respectively; *𝑎*pre *, 𝑎*post and *𝑎*res *𝑙* *𝑙* *𝑙*

reshape map; *𝜎*is the Sigmoid function.

**A.2.** mHC-lite**: Birkhoff-von Neumann Parameterization**

A known issue of mHC’s Sinkhorn-Knopp algorithm is that it does not guarantee exact double stochas-

ticity. As it requires multiple iterations (typically *𝑡*≥10 or 20) to converge, the column sum of Hres

may deviate from 1 under insufficient iterations. To address this, mHC-lite (Yang and Gao, 2026)

learns a direct convex combination of a set of pre-defined permutation matrices P*𝑚*:

*𝑛*!

∑︁

*𝑙*

*𝑙*x′ *𝜶𝑙*= softmax(*𝑎*res *𝑙*Wres + bres

*𝛼𝑙,𝑚*P*𝑚,* *𝑙*)*,* (18)

Hres =

*𝑙*

*𝑙*

*𝑚*=1

and other components are identical to (17). This strategy guarantees exact double stochasticity

because of the Birkhoff-von Neumann Theorem:

**Theorem A.1** (Birkhoff-von Neumann (Birkhoff, 1946; von Neumann, 1953)). *Any doubly stochastic*

*matrix* U ∈*B𝑛can be represented as a convex combination of permutation matrices:*

*𝑛*!

∑︁

U =

*𝑚*=1

*𝛼𝑚*P*𝑚,* (19)

*where 𝜶*∈\[0*,* 1\]*𝑛*!*is a probabilistic simplex vector and* {P*𝑚*}*𝑛*! *𝑚*=1∈R*𝑛*×*𝑛are permutation matrices.*

*c*mHC : Balancing Stream Mixing in Hyper-Connections via Geometric Contraction

**A.3. Contraction Mapping and the Uniform Fixed Point**

We provide the formal definition of a contraction mapping and establish the fixed point and conver-

gence rate of the geometric map used in *c*mHC.

**Definition A.1** (Contraction mapping). *Let* (*M, 𝑑*) *be a metric space. A map c* : *M* →*Mis a contraction*

*if there exists* 0 ≤*𝑘\<* 1 *such that*

*𝑑*(*c*(*𝑢*)*, c*(*𝑣*)) ≤*𝑘𝑑*(*𝑢, 𝑣*)*,* ∀*𝑢, 𝑣*∈*M.* (20)

**Theorem A.2** (Banach fixed-point theorem (Banach, 1922)). *A contraction on a non-empty complete*

*metric space has a unique fixed point. Starting from any point in the space, repeated application of the*

*map converges to this fixed point.*

The Birkhoff polytope *B𝑛*is non-empty and closed in the

**Applicability to the Birkhoff polytope.**

finite-dimensional normed space (R*𝑛*×*𝑛,* ∥· ∥*𝐹*), and is therefore complete. For a fixed *𝜆*∈(1/*𝑛,* 1),

define J*𝑛*=1

*𝜆*′=*𝑛𝜆*−1

*𝑛*1*𝑛*1⊤ *𝑛,*

*𝑛*−1∈(0*,* 1)*.* (21)

Equation (4) gives *c*(H; *𝜆*) = *𝜆*′H + (1 −*𝜆*′)J*𝑛*. Since H*,* J*𝑛*∈*B𝑛*and *B𝑛*is convex, this map sends *B𝑛*

into itself. Moreover, ∥*c*(H; *𝜆*) −*c*(G; *𝜆*)∥*𝐹*= *𝜆*′∥H −G∥*𝐹.* (22)

Thus, all conditions of Banach’s fixed-point theorem hold.

The fixed point H∗satisfies

**Unique fixed point.**

H∗= *𝜆*′H∗+ (1 −*𝜆*′)J*𝑛.* (23)

Since 1 −*𝜆*′*\>* 0, this implies H∗= J*𝑛*. Therefore, the unique fixed point is the uniform barycenter of

the Birkhoff polytope.

Let H(0)∈*B𝑛*and define H(*𝑡*+1)= *c*(H(*𝑡*); *𝜆*). Subtract-

**Convergence under repeated contraction.**

ing J*𝑛*gives H(*𝑡*+1)−J*𝑛*= *𝜆*′(H(*𝑡*)−J*𝑛*)*.* (24)

By induction,

H(*𝑡*)= J*𝑛*+ (*𝜆*′)*𝑡*(H(0)−J*𝑛*)*,* ∥H(*𝑡*)−J*𝑛*∥*𝐹*= (*𝜆*′)*𝑡*∥H(0)−J*𝑛*∥*𝐹.* (25)

Hence, repeated contraction converges geometrically to J*𝑛*, with stronger contraction (smaller *𝜆*,

hence smaller *𝜆*′) yielding faster convergence. At this limit, every output stream receives the same

uniform mixture of input streams.

## B. Related Work

Recent progress in large language models has been driven

**Advances in large language models.**

by advances in pretraining, post-training, model architecture, and training systems. Representative

open-weight model families, including Llama (Grattafiori et al., 2024), Qwen (Yang et al., 2025),

and TeleChat (He et al., 2024; Wang et al., 2024), have improved multilingual language modeling

and instruction following through large-scale pretraining and alignment with human preferences.

*c*mHC : Balancing Stream Mixing in Hyper-Connections via Geometric Contraction

Beyond general language capabilities, DeepSeek-R1 (DeepSeek-AI et al., 2025) and the TeleChat2,

TeleChat2.5, and T1 series (Wang et al., 2025) demonstrate the role of post-training and reinforcement

learning in strengthening mathematical reasoning and code generation. At the architectural and

systems levels, sparse mixture-of-experts models and optimized distributed training have enabled

further scaling, as illustrated by Qwen3 (Yang et al., 2025), DeepSeek-V4 (DeepSeek-AI et al., 2026),

and TeleChat3-MoE (Liu et al., 2025). More recent efforts increasingly coordinate architectural design

with execution efficiency: DeepSeek-V4 combines compressed attention with manifold-constrained

hyper-connections, while Xing4 (Song et al., 2026) jointly develops model architectures, training

infrastructure, and reasoning and agentic post-training on domestic chips and frameworks. Together,

these developments motivate stable and efficient architectural components for large-scale models,

providing the broader context for our study of residual-stream mixing in hyper-connections.

Hyper-Connections (Zhu et al., 2025) extend residual con-

**Multi-stream residual connections.**

nections (He et al., 2016) with learnable aggregation, mixing, and redistribution across multiple

streams. To stabilize residual propagation, mHC (Xie et al., 2026) constrains residual mixing to doubly

stochastic matrices through Sinkhorn normalization, while mHC-lite (Yang and Gao, 2026) uses

convex combinations of permutation matrices for an exact doubly stochastic constraint. There are

also improvements focusing on the efficiency of computing and scalability on more streams, such

as Kronecker decomposition (Zhou et al., 2026), tensorization (Gu et al., 2026) and sparse stream

update (Zhang et al., 2026). We discuss the mixing effectiveness of manifold-constrained hyper-

connections, as existing research has revealed their under-mixing phenomenon, also referred to as

“stream collapse” (Alimaskina et al., 2026) or “identity degradation” (Liu et al., 2026); this harms the

expressivity of multi-stream design.

A line of recent work explores *expansions* of the Birkhoff

**Exploration of the Birkhoff polytope.**

polytope to address under-mixing. For example, Liu et al. (2026) constrain the residual matrices into

a spectral sphere which expands the doubly stochastic constraint to the negative domain. Guo et al.

(2026) constrain residual matrices to *𝑆𝑂*(*𝑛*) rotation groups and parameterizes *𝑆𝑂*(4) using pairs of

unit quaternions. However, such expansions cannot strictly guarantee a positive mixing effect inside

the Birkhoff polytope without provable stream mixing bounds. Another line of work focuses on a

wider feasible region inside the Birkhoff polytope to encourage interior exploration. For example,

Alimaskina et al. (2026) recommend a non-symmetric initialization to unbind residual matrices from

the polytope vertices; Lyubinin (2026) covers the polytope with recursive transport construction;

Dandachi and Diggs-Galligan (2026) and Sengupta et al. (2026) introduce the orthogonal constraint

to expand the spectral reach and ensure the stability of the gradient spectrum of hyper-connections.

However, these approaches often rely on more involved constructions and parameterizations, such

as Cayley Transform and per-stream scaling vectors, while our approach introduces NO additional

parameters and specialized constructions at all.

Moreover, the effectiveness of most existing approaches is not validated on extremely large-scale

model pretraining. To our knowledge, the largest parameter scale used for research-based manifold-

constrained hyper-connections is 28B by Zhang et al. (2026), while we conduct scalability tests on a

300B mixture-of-experts model to validate the effectiveness and training stability of our method.

A recent empirical analysis (Peng et al., 2026) shows that

**Stream similarity and over-mixing.**

high representational similarity between streams does not imply functional interchangeability, as

the non-redundant part of streams can still play asymmetric roles to model predictions. Our work

examines a different question: we study stream differences through the convergence of residual

*c*mHC : Balancing Stream Mixing in Hyper-Connections via Geometric Contraction

mixing and the resulting risk of over-mixing. Besides, our concern is that residual mixing can drive

streams toward *identical states*, rather than merely making their representations *similar*. When

streams become nearly identical to each other, the redundancy between streams can be amplified

and the informative asymmetry can be weakened.

## C. Proofs

**C.1. Proof of Theorem 2.1**

**Theorem 2.1** (Preservation of double stochasticity). *For 𝜆*∈(1/*𝑛,* 1)*, B𝑛*(*𝜆*) ⊆*B𝑛. In particular, every*

*contracted residual matrix is doubly stochastic and has spectral norm at most one.*

*Proof.* By the linearity of the convex combination, we have

*𝑛*!

∑︁

*𝜆*P*𝑚*+1 −*𝜆*



*c*(Hres *𝑙*; *𝜆*) =

*𝛼𝑙,𝑚*

*𝑚*=1

*𝑛*! ∑︁

!

= *𝜆*

*𝛼𝑙,𝑚*P*𝑚*

*𝑚*=1

+1 −*𝜆*

= *𝜆*Hres *𝑙*

*𝑛*−1(1*𝑛*1⊤ *𝑛*−Hres *𝑙*) (28)



*𝑛*−1(1*𝑛*1⊤ *𝑛*−P*𝑚*) (26)

*𝑛*!

∑︁

!

+1 −*𝜆*

1*𝑛*1⊤ *𝑛*−

*𝛼𝑙,𝑚*P*𝑚*

*𝑚*=1

(27)

*𝑛*−1

*𝑙*1*𝑛*= 1*𝑛*, 1⊤ = 1⊤

for any doubly stochastic matrix Hres *𝑙*. As Hres *𝑛*Hres *𝑛*, we have *𝑙*

*𝑙*1*𝑛*+ 1 −*𝜆*

*c*(Hres *𝑙*; *𝜆*)1*𝑛*= *𝜆*Hres



*𝑛*−1(1*𝑛*1⊤ *𝑛*−Hres *𝑙*)1*𝑛*=

+1 −*𝜆*

1⊤ *𝑙*; *𝜆*) = 1⊤ *𝑛c*(Hres *𝑛𝜆*Hres *𝑙*

*𝑛*−11⊤ *𝑛*(1*𝑛*1⊤ *𝑙*) = 1⊤ *𝑛*−Hres *𝑛*

*𝜆*−1 −*𝜆*

*𝑛*−1+ *𝑛*(1 −*𝜆*)

 1*𝑛*= 1*𝑛,* (29)

*𝑛*−1

*𝜆*−1 −*𝜆*

*𝑛*−1+ *𝑛*(1 −*𝜆*)



 = 1⊤ *𝑛.* (30)

*𝑛*−1

*𝑙*; *𝜆*) is doubly stochastic and thus *B𝑛*(*𝜆*) ⊆*B𝑛*. For any Hres′ ∈*B𝑛*(*𝜆*), ∥Hres′ ∥1 = ∥Hres′

So *c*(Hres ∥∞= 1, *𝑙* *𝑙* *𝑙*

√︃

so the spectral norm satisfies ∥Hres′ ∥≤ *𝑙*

∥Hres′ ∥1∥Hres′ ∥∞= 1. *𝑙* *𝑙*

**C.2. Proof of Theorem 2.2**

□

**Theorem 2.2** (Lower bound of stream mixing). *For 𝜆*∈(1/*𝑛,* 1)*, every entry of a contracted residual*

*matrix satisfies*



*ℎ*res′ *𝑙,𝑖𝑗*≥min

*Proof.* For each entry of Hres′ , we have

*𝑙*

*𝑛*!

*𝜆𝑝𝑚,𝑖𝑗*+1 −*𝜆*



*ℎ*res′ *𝑙,𝑖𝑗*=

∑︁

*𝛼𝑙,𝑚*

*𝑚*=1

*𝛼𝑙,𝑚*+1 −*𝜆*

∑︁

= *𝜆*

*𝑝𝑚,𝑖𝑗*=1

*𝛼𝑙,𝑚*+1 −*𝜆*

∑︁

= *𝜆*

*𝑝𝑚,𝑖𝑗*=1

*𝜆,*1 −*𝜆*



*\>* 0*.* (31)

*𝑛*−1



*𝑛*−1(1 −*𝑝𝑚,𝑖𝑗*) (32)

∑︁

*𝛼𝑙,𝑚* (33)

*𝑛*−1

*𝑝𝑚,𝑖𝑗*=0

∑︁ 1 − ©

*𝑛*−1 «

*𝛼𝑙,𝑚*a® ¬

*.* (34)

*𝑝𝑚,𝑖𝑗*=1

*c*mHC : Balancing Stream Mixing in Hyper-Connections via Geometric Contraction



*𝑛*−1, hence *ℎ*res′ *𝜆,*1−*𝜆* *𝑙,𝑖𝑗*≥min

 □ .

*𝑛*−1

*𝑝𝑚,𝑖𝑗*=1*𝛼𝑙,𝑚*≤1, *ℎ*res′ *𝑙,𝑖𝑗*is a convex combination of *𝜆*and 1−*𝜆*

As 0 ≤Í

**C.3. Proof of Theorem 3.1**

**Theorem 3.1** (Convergence of cumulative stream mixing). *Let 𝜆𝑙*∈(1/*𝑛,* 1\] *for 𝑙*= 0*, . . . , 𝐿*−1*, where* *𝑙*= (*𝑛𝜆𝑙*−1)/(*𝑛*−1) *and* Hres′ = *𝜆*′ + (1 −*𝜆*′

*𝜆𝑙*= 1 *leaves layer 𝑙uncontracted. Define 𝜆*′ *𝑙*Hres *𝑙*)J*𝑛. Then* *𝑙* *𝑙*

*𝐿*−1 Ö

Hres′ *𝐿*−1−*𝑙*

*𝑙*=0

*𝜏*

*𝐿*−1

Ö

!

*𝜆*′ *𝑙.* (35)

*𝑙*=0

≤

*Proof.* For 1/*𝑛\< 𝜆𝑙*≤1, the affine form of Hres′ and the nonnegativity of Hres give *𝑙* *𝑙*

1 −*𝜆*′ ≥1 −*𝜆𝑙*

*ℎ*res′ *𝑙* *𝑙,𝑖𝑗*= *𝜆*′ *𝑙ℎ*res *𝑙,𝑖𝑗*+ *𝑛*

*𝑛*−1≥0*.* (36)

This includes *𝜆𝑙*= 1, where the entrywise lower bound is zero and Hres′ = Hres remains doubly *𝑙* *𝑙*

stochastic.

For every layer *𝑙*, the entry-wise lower bound (36) gives

*𝑛*

∑︁

*𝑙,𝑗𝑘*) ≥*𝑛*(1 −*𝜆𝑙*) *𝑙,𝑖𝑘, ℎ*res′ min(*ℎ*res′

*𝑘*=1

) ≤1 −*𝑛*(1 −*𝜆𝑙*) *𝜏*(Hres′ ⇒ *𝑙*

*𝑛*−1

= *𝜆*′ *𝑙*≤1*.* (37)

*𝑛*−1

Dobrushin’s coefficient is sub-multiplicative (*𝜏*(**AB**) ≤*𝜏*(A)*𝜏*(B)), so

*𝐿*−1 Ö

*𝐿*−1

Ö

!

Hres′ *𝐿*−1−*𝑙*

*𝑙*=0

*𝜏*(Hres′ ) ≤ *𝑙*

*𝑙*=0

*𝜏*

≤

**C.4. Proof of Theorem 3.2**

*𝐿*−1

Ö

*𝜆*′ *𝑙.* (38)

*𝑙*=0

□

**Theorem 3.2** (Norm upper bound of stream difference). *For 𝐿*≥2 *hyper-connection layers, the stream*

*difference norm satisfies*

*𝑘*−1

Ö

(*𝜆*′ *𝑙*+ *ℓ𝑙*)

∥ ̃x*𝑘*∥*𝐹*≤

*𝑙*=1

*𝑙*= *𝑛𝜆𝑙*−1

*for* 2 ≤*𝑘*≤*𝐿, where 𝜆*′

!

∥ ̃x1∥*𝐹* (39)

∥ ̃A*𝑙*Z∥*𝐹*

*𝑛*−1*is the normalized contraction coefficient and ℓ𝑙*= supZ≠0

*is the*

*Lipschitz constant of* ̃A*𝑙*= Π*𝑛*A*𝑙.*

∥Z∥*𝐹*

*Proof.* Since Hres′ is doubly stochastic, Π*𝑛*Hres′ = Hres′ −J*𝑛*= Hres′ Π*𝑛*. Applying Π*𝑛*to (7) and

substituting (4) gives

*𝑙* *𝑙* *𝑙* *𝑙*

̃x*𝑙*+1 ≈Hres′ ̃x*𝑙*+ Π*𝑛*A*𝑙*x*𝑙* (40)

*𝑙*

= *𝜆*′ *𝑙*Hres *𝑙* ̃x*𝑙*+  ̃A*𝑙* ̃x*𝑙*+ Π*𝑛*A*𝑙*J*𝑛*x*𝑙* (41)

≈(*𝜆*′ *𝑙*Hres + ̃A*𝑙*) ̃x*𝑙,* (42)

*𝑙*

*c*mHC : Balancing Stream Mixing in Hyper-Connections via Geometric Contraction

*𝑙*= *𝑛𝜆𝑙*−1

where ̃A*𝑙*= Π*𝑛*A*𝑙*and *𝜆*′

*𝑛*−1∈(0*,* 1). For *c*mHC with *𝐿*≥2 hyper-connection layers, the stream

difference for any output layer index 2 ≤*𝑘*≤*𝐿*is

*𝑘*−1 Ö

(*𝜆*′ *𝑘*−*𝑙*Hres *𝑘*−*𝑙*+  ̃A*𝑘*−*𝑙*)

*𝑙*=1

̃x*𝑘*≈

!

̃x1*.* (43)

∥ ̃A*𝑙*Z∥*𝐹*

As ̃A*𝑙*is a finite-dimensional linear operator, there exists a Lipschitz constant *ℓ𝑙*= supZ≠0

for ∥Z∥*𝐹*

every layer *𝑙*which satisfies ∥ ̃A*𝑙*Z∥*𝐹*≤*ℓ𝑙*∥Z∥*𝐹*for ∀Z ∈R*𝑛*×*𝑑*. Since ∥Hres ∥2 ≤1, the approximate *𝑙*

recurrence in (40) yields the following bound:

∥ ̃x*𝑙*+1∥*𝐹*≤∥*𝜆*′ *𝑙* ̃x*𝑙*∥*𝐹*+ ∥ ̃A*𝑙* ̃x*𝑙*∥*𝐹*≤(*𝜆*′ *𝑙*Hres *𝑙*+ *ℓ𝑙*)∥ ̃x*𝑙*∥*𝐹* (44)

*𝑘*−1 Ö

(*𝜆*′ *𝑙*+ *ℓ𝑙*)

*𝑙*=1

⇒ ∥ ̃x*𝑘*∥*𝐹*≤

**C.5. Proof of Theorem 3.3**

!

∥ ̃x1∥*𝐹.* (45)

□

**Theorem 3.3** (Gradient difference of different permutations). *For two different permutation matrices*

P*𝑖,* P*𝑗*∈R*𝑛*×*𝑛, the gradient difference of the pretraining loss* L *w.r.t. their coefficients 𝛼𝑙,𝑖, 𝛼𝑙,𝑗is bounded*

*by* |(∇*𝛼𝑙,𝑖*−∇*𝛼𝑙,𝑗*)L| ≤2*𝜆*′ *𝑙*∥∇ ̃x*𝑙*+1L∥*𝐹*∥ ̃x*𝑙*∥*𝐹.* (46)

*Proof.* From (40), the gradient of the stream difference at layer *𝑙*is

∇ ̃x*𝑙*L = (*𝜆*′ + ̃A*𝑙*)⊤∇ ̃x*𝑙*+1L *𝑙*Hres ⇒ ∇ ̃x*𝑙*+1L = *𝑙*

!⊤

*𝐿*−1 Ö

(*𝜆*′ *𝑘*Hres + ̃A*𝑘*) *𝑘*

*𝑘*=*𝑙*+1

∇ ̃x*𝐿*L*.* (47)

This shows that all later contractions *𝜆*′ *𝑘*with *𝑘\> 𝑙*affect the gradient received by layer *𝑙*.

We then analyze the update of *𝜶*. From (2) and (40), we have

*𝜕*Hres ̃x*𝑙*+*𝜕* ̃A*𝑙*

*𝜕* ̃x*𝑙*+1 = *𝜆*′

*𝜕𝛼𝑙,𝑚* *𝜕𝛼𝑙,𝑚*

*𝑙*

*𝑙*

By the multivariate chain rule,

*𝜕*( ̃x*𝑙*+1)*𝑖𝑗*

*𝜕*L ∑︁ =

*𝜕𝛼𝑙,𝑚*

*𝜕*L

*𝜕*( ̃x*𝑙*+1)*𝑖𝑗*

∑︁ = *𝜆*′

*𝜕𝛼𝑙,𝑚*

*𝑖,𝑗*

= *𝜆*′ *𝑙*P*𝑚* ̃x*𝑙.* (48)

̃x*𝑙*

*𝜕𝛼𝑙,𝑚*

|{z}

*𝑖𝑗*(P*𝑚* ̃x*𝑙*)*𝑖𝑗,* (49)

 ∇ ̃x*𝑙*+1L

*𝑙*

*𝑖,𝑗*

and therefore ∇*𝛼𝑙,𝑚*L = *𝜆*′ ∇ ̃x*𝑙*+1L*,* P*𝑚* ̃x*𝑙*

*𝑙*

*𝐹,* (50)

where ⟨U*,* V⟩*𝐹*:=Í *𝑖,𝑗𝑢𝑖𝑗𝑣𝑖𝑗*is the Frobenius inner product. Substituting (47) and (43) into (50), we

obtain

*𝜆*′ *\>𝑙*part: backward constraint

*𝐿*−1

z}|{ Ö

!⊤

\*

∇*𝛼𝑙,𝑚*L = *𝜆*′

(*𝜆*′ *𝑘*Hres + ̃A*𝑘*)

∇ ̃x*𝐿*L*,* P*𝑚*

*𝑙*

*𝑘*

*𝑘*=*𝑙*+1

*𝜆*′ *\<𝑙*part: forward constraint

*𝑙*−1

z}|{ Ö

!

+

(*𝜆*′ *𝑘*−*𝑙*Hres *𝑘*−*𝑙*+  ̃A*𝑘*−*𝑙*)

*.* (51)

̃x1

*𝑘*=1

*𝐹*

*c*mHC : Balancing Stream Mixing in Hyper-Connections via Geometric Contraction

This indicates that the update of *𝛼𝑙,𝑚*is affected by three factors: (1) the contraction at the current

layer *𝜆*′ *𝑙*; (2) the contractions in deeper layers {*𝜆*′ *\>𝑙*} introduced by backpropagation; and (3) the

contractions in earlier layers {*𝜆*′ *\<𝑙*} introduced by the forward process.

Now we compute the gradient difference between any *𝛼*-pair permutation matrices. For two

different permutation matrices P*𝑖*and P*𝑗*, we have

(∇*𝛼𝑙,𝑖*−∇*𝛼𝑙,𝑗*)L = *𝜆*′  ⟨∇ ̃x*𝑙*+1L*,* P*𝑖* ̃x*𝑙*⟩*𝐹*−⟨∇ ̃x*𝑙*+1L*,* P*𝑗* ̃x*𝑙*⟩*𝐹*  (52) *𝑙*

= *𝜆*′ ∇ ̃x*𝑙*+1L*,* (P*𝑖*−P*𝑗*) ̃x*𝑙* *𝑙*

By the Cauchy-Schwarz inequality,

*𝐹.* (53)

|(∇*𝛼𝑙,𝑖*−∇*𝛼𝑙,𝑗*)L| ≤*𝜆*′ *𝑙*∥∇ ̃x*𝑙*+1L∥*𝐹*∥(P*𝑖*−P*𝑗*) ̃x*𝑙*∥*𝐹.* (54)

Since a permutation matrix is orthogonal, left multiplication by it preserves the Frobenius norm. With

∥P*𝑖*−P*𝑗*∥2 ≤∥P*𝑖*∥2 + ∥P*𝑗*∥2 = 2, we reach the final result:

|(∇*𝛼𝑙,𝑖*−∇*𝛼𝑙,𝑗*)L| ≤2*𝜆*′ *𝑙*∥∇ ̃x*𝑙*+1L∥*𝐹*∥ ̃x*𝑙*∥*𝐹.* (55)

## D. Experiment Setup

□

OpenWebText (Gokaslan and Cohen, 2019) is built from Reddit-linked webpages, and

**Datasets.**

FineWeb-Edu (Lozhkov et al., 2024) is an education-oriented subset of FineWeb. For OpenWebText,

we first tokenize it with GPT-2 BPE tokenizer and use a small validation split; this gives ∼9*.*04B training

tokens and ∼4*.*43M validation tokens after preprocessing. For FineWeb-Edu, we use the “sample-10BT”

split which contains roughly 10B GPT-2 tokens, and construct a validation split following the same

pipeline. This gives ∼9*.*90B training tokens and ∼49*.*10M validation tokens.

The nanoGPT experiments are conducted on 8× 80GB NVIDIA

**Hardware and hyperparameters.**

H100 GPUs. For these comparative experiments, all models are pretrained for 10k iterations. For

a fair comparison, parameter initializations and nanoGPT-related hyperparameters of *c*mHC strictly

follow the configurations in mHC-lite (Yang and Gao, 2026).

**D.1. Experiment Setup for Large-Scale MoEs**

Table 4 summarizes the 6B and 300B configurations. Here, depth counts Transformer

**Architecture.**

blocks; each block contains separate attention and feed-forward hyper-connections. Both models use

bias-free linear projections, SwiGLU feed-forward networks (Shazeer, 2020), RMSNorm (Zhang and

Sennrich, 2019) with *𝜖*= 10−6, query/key normalization, and zero attention and hidden dropout.

Both use rotary position embeddings (Su et al., 2024) with base 10*,*000; the 300B command explicitly

selects YaRN (Peng et al., 2024) with both magnitude scaling factors set to 1. The 6B configuration

additionally enables one multi-token prediction (MTP) layer with MTP auxiliary loss weight 0*.*1 and

hyper-connections disabled.

Both configurations use sigmoid routing scores, expert bias updates, and sequence-level

**Routing.**

auxiliary load-balancing loss with coefficient 10−3. The expert bias update rates are 10−4for 6B and

10−3for 300B, and the scaling factors for routed outputs are 2*.*0 and 2*.*5, respectively.

*c*mHC : Balancing Stream Mixing in Hyper-Connections via Geometric Contraction

Both runs enable *c*mHC with *𝑛*= 4 residual streams. In the 6B imple-

**Hyper-connection settings.**

mentation, we use *𝜆*= 0*.*97 and *𝐾*= 4. For 300B, the run uses *𝜆*= 0*.*96 and *𝐾*= 6. For mHC, both

configurations specify 20 Sinkhorn iterations.

Both runs use tokenized FineWeb-Edu data. Table 5 reports training steps.

**Data and optimization.**

Token counts are computed as completed steps multiplied by global batch size and sequence length;

they count processed token positions.

Table 4 | Architecture settings for the large-scale experiments. Expert widths are intermediate

dimensions. Model scales follow the experiment designations.

Setting 6B-MoE 300B-MoE

Transformer blocks

Hidden size 2,048 7,168

Dense feed-forward width 5,632 18,432

Initial dense blocks

MoE layers

Attention heads

Query low-rank dimension 1,536

Key/value low-rank dimension

Non-rotary query/key head dimension

Rotary query/key head dimension

Value head dimension

Num of experts

Selected routed experts per token

Routed expert width 1,152

Shared expert intermediate width (total) 1,024 1,152

Vocabulary size 131,072 131,072

Context length 4,096 4,096

Residual streams

Table 5 | Training settings and completed training lengths. Token counts use the completed steps. A

dash denotes a value not specified in the supplied configuration.

Setting 6B-MoE 300B-MoE

Optimizer AdamW Muon 10−5 2 × 10−4

Learning rate after warmup

Warmup steps 2,000

Schedule after warmup Constant Constant

Configured training steps 71,500 2,000

Global batch size 4,096

Micro-batch size

Tokens per optimization step 2,097,152 16,777,216 149*.*95B 33*.*55B

Processed tokens

Gradient clipping norm 1.0 1.0

Optimizer *𝛽*1*, 𝛽*2 settings (0*.*9*,* 0*.*95) (0*.*9*,* 0*.*95) 10−8

AdamW *𝜖* —

Main computation precision BF16 BF16 1/1 1/1

Tensor/context parallel degree

Pipeline parallel degree

Expert parallel degree

*c*mHC : Balancing Stream Mixing in Hyper-Connections via Geometric Contraction

Table 6 | nanoGPT-S/M results with seed 1338 (mean ± standard deviation for 3 replicate experiments).

All methods use 4 streams. *Avg. Loss Rank* marks the average rank over the Train Loss and Val. Loss.

Best results are in **bold**.

nanoGPT-S, #Layers=12 nanoGPT-M, #Layers=24

Method Train Loss Val. Loss Train Loss Val. Loss *Avg. Loss Rank*

*OpenWebText* 3*.*4677±0*.*0013 3*.*4822±0*.*0009 3*.*2674±0*.*0021 3*.*2699±0*.*0019 3*.*1

mHC 3*.*4668±0*.*0002 3*.*4808±0*.*0003 3*.*2731±0*.*0022 3*.*2753±0*.*0018 3*.*0

mHC-lite 3*.*4672±0*.*0027 3*.*4818±0*.*0027 3*.*2677±0*.*0016 3*.*2699±0*.*0012 2*.*9

KromHC

*c*mHC, *𝜆*= 0*.*97, *𝐾*= 2 3*.***4651**±0*.*0016 3*.***4795**±0*.*0014 3*.***2626**±0*.*0034 3*.***2653**±0*.*0041 1*.*0

*FineWeb-Edu* 3*.***4638**±0*.*0016 3*.***4774**±0*.*0017 3*.*2402±0*.*0016 3*.*2531±0*.*0018 2*.*1

mHC 3*.*4644±0*.*0020 3*.*4779±0*.*0021 3*.*2399±0*.*0022 3*.*2526±0*.*0020 3*.*0

mHC-lite 3*.***4638**±0*.*0002 3*.*4775±0*.*0004 3*.*2430±0*.*0032 3*.*2556±0*.*0030 2*.*9

KromHC

*c*mHC, *𝜆*= 0*.*97, *𝐾*= 2 3*.*4641±0*.*0007 3*.*4777±0*.*0008 3*.***2385**±0*.*0003 3*.***2512**±0*.*0007 2*.*0

#Layers=24 #Layers=48

## K

## K K

## K

Figure 8 | Loss gaps relative to *c*mHC and gradient norms (nanoGPT-M and nanoGPT-L; OpenWebText).

## E. Full Results

**E.1. Results on Seed 1338**

To further show that the observed improvements stem from gains in model capability rather than a

lucky seed, we also repeat the nanoGPT-S/M experiments with seed 1338, in addition to default seed

1337 used for Table 1. We show results of *c*mHC and other strong baselines in Table 6.

With seed 1338, *c*mHC has the lowest mean training and validation losses among the evaluated

baselines on nanoGPT-S/M + OpenWebText and nanoGPT-M + FineWeb-Edu. Its train/validation

*c*mHC : Balancing Stream Mixing in Hyper-Connections via Geometric Contraction

L

res′

L෍

Hl

l=0

L

res′

ෑ

Hl

l=0

Figure 9 | Full heatmaps of residual matrices (*c*mHC, *𝜆*= 0*.*97, *𝐾*= 2; nanoGPT-L). *Left*: residual

matrices Hres for every *𝑙*. *Right*: average and product of residual matrices, and cosine-similarity *𝑙*

distribution between streams.

loss gaps to the strongest evaluated baseline are 0.0017/0.0013, 0.0048/0.0046 and 0.0014/0.0014,

respectively. Besides, 5/6 of the gaps exceed *c*mHC’s corresponding standard deviations. These are

also the same three settings in which *c*mHC has the lowest mean validation loss in Table 1, providing

evidence that the advantage of *c*mHC persists across seeds. On nanoGPT-S + FineWeb-Edu, the setting

that mHC-lite outperforms *c*mHC by 0.0013/0.0012 in Table 1, all four methods perform on par:

their mean training and validation losses span only 0.0006 and 0.0005, respectively.

**E.2. Training Loss and Gradient Norm on GPT-2**

Figure 8 shows full results for nanoGPT-M and nanoGPT-L, similar to Figure 6. The loss gap is

measured relative to *c*mHC, so a positive value indicates a higher loss than ours. *c*mHC maintains a

lower training loss than all compared residual and hyper-connection baselines at both depths. The

gradient norms indicate that *c*mHC preserves the training stability of mHC in deeper models.

**E.3. Visualization of Residual Matrices**

Figure 9 visualizes every residual matrix of the attention and MLP layers in *c*mHC. Despite that the

contraction is only applied to the first two layers, we can observe the dynamic stream mixing in later

layers like layer 3 and 5. Deeper layers also participate in stream mixing, but most of them remain

close to near-identity mappings. This behavior matches our expectation: shallow-layer mixing has

a stronger cumulative effect on the network, while allowing later layers to stay near-identity helps

prevent over-mixing. The aggregated views further support this point: as the average residual matrix

is near identity, the product of residual matrices is already close to, but still distinguishable from, the

*c*mHC : Balancing Stream Mixing in Hyper-Connections via Geometric Contraction

**cmHC (λ=0.97, K=2)** mHC-lite

transformer.h.0.hc\_attn

transformer.h.0.hc\_mlp

0

cmHC: H=0.655

mHC-lite: H=0.587

cmHC: H=0.022

mHC-lite: H=0.022

−1

−1

## α

−2

−2

−3

−3

transformer.h.2.hc\_attn

0

transformer.h.2.hc\_mlp

0

cmHC: H=0.697

mHC-lite: H=0.589

cmHC: H=0.155

mHC-lite: H=0.100

−1

10 −2

−2

−3

## α

−4

−4

−6

−5

transformer.h.4.hc\_attn

0

transformer.h.4.hc\_mlp

0

cmHC: H=0.247

mHC-lite: H=0.179

cmHC: H=0.020

mHC-lite: H=0.000

−2

−2

## α

−4

−4

−6

−6

#Permutation

#Permutation

transformer.h.1.hc\_attn

0

transformer.h.1.hc\_mlp

0

cmHC: H=0.462

mHC-lite: H=0.515

cmHC: H=0.038

mHC-lite: H=0.011

−1

10 −2

−2

−3

−4

−4

−5

−6

transformer.h.3.hc\_attn

0

transformer.h.3.hc\_mlp

0

cmHC: H=0.235

mHC-lite: H=0.078

cmHC: H=0.180

mHC-lite: H=0.000

−2

−2

−4

−4

−6

−6

transformer.h.5.hc\_attn

0

transformer.h.5.hc\_mlp

0

cmHC: H=0.297

mHC-lite: H=0.244

cmHC: H=0.163

mHC-lite: H=0.142

−1

10

−2

−2

−3

−4

−4

−5

−6

#Permutation

#Permutation

Figure 10 | Full experiment results: distributions of mixing coefficients *𝜶𝑙*over the vertices of *B*4 for

every *𝑙*(nanoGPT-L). A purple (blue) background marks cases where the entropy *𝐻*(*𝜶𝑙*) of *c*mHC is

larger (smaller) than that of mHC-lite.

uniform barycenter J*𝑛*. This contrast between the average and product residual matrices illustrates

the mixing trade-off: encouraging stream mixing while keeping the streams distinguishable.

**E.4. Smoothness of the Mixing Coefficient**

This section shows the original full version of Figure 5. We further report the *normalized entropy*

*𝐻*(*𝜶𝑙*) ∈\[0*,* 1\] to measure the smoothness of the distribution:

*𝐻*(*𝜶𝑙*) =−Í*𝑛*! *𝑚*=1*𝛼𝑙,𝑚*log *𝛼𝑙,𝑚*

*,* (56)

log *𝑛*!

where a larger value indicates a smoother distribution. Figure 10 shows the distributions of *𝜶𝑙*and

their normalized entropy for every layer *𝑙*. In the majority of layers, *c*mHC assigns more mass to the

non-dominant vertices and achieves higher normalized entropy than mHC-lite, despite that only the

first 2 layers are contracted. This supports our conclusion that even a numerically small geometric

contraction can induce a smoother *𝜶*distribution in deeper layers.

**E.5. Scaling to More Streams**

Figure 11 shows our experiments when scaling nanoGPT models to more hyper-connection streams.

We use *𝜆*= 0*.*95 such that the non-diagonal entries in P′ *𝑚*remain 0*.*01 like *𝜆*= 0*.*97 for 4 streams.

*c*mHC keeps the superior performance on both datasets when streams are expanded to 6.

*c*mHC : Balancing Stream Mixing in Hyper-Connections via Geometric Contraction

3.51

## OpenWebText

Train

Validation

3.50

3.4958

3.4918

3.49

3.4849

3.4851

3.4806

3.4806

3.48

3.4729

**3.4726**

3.4695

**3.4692**

3.47

3.46

3.51

## FineWeb-Edu

Train

Validation

3.5014

3.4988

3.50

3.49

3.48

3.4771

3.4754

3.4743

3.4741

3.4727

**3.4716**

3.4699

3.47

**3.4684**

3.46

Figure 11 | Comparative results with 6 residual streams (nanoGPT-S).

**F. Implementation Details of the Fused Operator**

To reduce the execution overhead of *c*mHC, we develop an efficient fused-operator implementation.

This section describes its design and implementation and compares its operator-level performance

with the mHC fused-operator pipeline and an equivalent unfused primitive-operator implementation.

We implement the fused operators in Ascend C, a C/C++-compatible programming language and

API system for developing custom kernels on Ascend NPUs (Huawei Technologies Co., Ltd., 2025). A

*c*mHC layer places two fused operator boundaries around the model sublayer. The fused Pre operator

produces the sublayer input and residual-path coefficients; the fused Post operator then performs

residual mixing and post expansion. Training executes the corresponding operators in reverse order.

The implementation contract is

*ℎ*out *𝑋𝑙*+1 = Post(*𝑋𝑙, 𝐻*res*, ℎ*out

(*𝐻*in*, 𝐻*res*, 𝐻*post) = Pre(*𝑋𝑙*)*,* = F*𝑙*(*𝐻*in)*,* *, 𝐻*post)*.* (57) *𝑙* *𝑙*

, *𝐻*in ≡Hpre

Here the capitalized names follow the operator-interface convention: *𝑋𝑙*≡x*𝑙*, *𝐻*res ≡Hres′ x*𝑙*, *𝑙* *𝑙*

and *𝐻*post ≡Hpost . Thus these tensors are the implementation-level counterparts of the quantities

defined in (1) and (3). The model sublayer F*𝑙*remains outside the fusion boundary because it

may be an attention or feed-forward block. The resulting Pre and Post boundaries fuse only the

surrounding connection logic, avoiding repeated reads of the widened residual state and launches of

small framework operators. Figure 12 shows the forward and backward organization.

*𝑙*

**F.1. Architecture-Aware Fusion Principles**

Let *𝐵*, *𝑆*, *𝑛*, and *𝐷*denote batch size, sequence length, residual-stream count, and per-stream hidden

dimension, and let *𝑇*= *𝐵𝑆*. The implementation specializes *𝑛*= 4, while *𝑇*and *𝐷*are large. Accordingly,

large projections use cube cores, whereas reductions, nonlinearities, coefficient transformations, and

small-*𝑛*stream mixing use vector cores. Table 7 summarizes this mapping.

Memory-layout and cache policies are selected by input shape. Small workloads retain a dense ND

workspace, whereas sufficiently large *𝑇*and *𝐷*use a blocked NZ workspace at vector–cube handoffs.

Large one-pass tensors selectively bypass L2, while weights, cached bases, and intermediates reused

across stages remain cacheable. These conditional paths preserve useful locality for small inputs and

avoid conversion and cache pollution at larger scales.

Pre combines vector and cube cores because it contains both high-dimensional projections and

*c*mHC : Balancing Stream Mixing in Hyper-Connections via Geometric Contraction

## (a) Forward path

c**mHC Pre**

Hin

## Input

## Layer

Coefficient generation

Xl: T, n, d

Fl

+ stream aggregration

Xl Hres, Hpost

## (b) Backward path

## Output

c**mHC Pre**

∇Hin

## Layer

## gradients

Coefficient +

parameter gradients

Fl

∇Xl, ∇Θ

∇Xdirect, ∇Hres, ∇Hpost

Hout=

FlHin **Output** Xl+1: T, n, d

c**mHC Post** Residual mixing

+ Post-expansion

## Input

∇Hout **gredients** ∇Xl+1: T, n, d

c**mHC Post**

All gradients

Figure 12 | Fused-operator pipeline for *c*mHC. The backward path reverses the forward order and

routes direct residual-path gradients from Post backward to Pre backward.

coefficient transformations. Post uses vector cores only: its 4 × 4 coefficient matrix cannot amortize a

cube-core schedule, whereas its *𝐷*-wide scale–accumulate loops map directly to vector instructions.

**F.2. Fused Pre Forward Kernel**

For the Pre implementation, we use *𝐷*flat = *𝑛𝐷*, *𝑅*= *𝑛*!, and *𝑄*= *𝑅*+ 2*𝑛*with *𝑛*= 4, *𝑅*= 24 and *𝑄*= 32.

Table 8 summarizes the tensors that determine its forward data path.

Let P*𝑚*denote the *𝑚*-th permutation matrix and J*𝑛*= 1*𝑛*1⊤ *𝑛*/*𝑛*the uniform doubly stochastic matrix.

Before kernel launch, the framework uses the normalized contraction coefficient *𝜆*′ *𝑙*= (*𝑛𝜆𝑙*−1)/(*𝑛*−1)

from Sec. 2.2 to construct

P′ *𝑙,𝑚*= *𝜆*′ *𝑙*P*𝑚*+ (1 −*𝜆*′ *𝑙*)J*𝑛,* *𝑚*= 1*, . . . , 𝑅,* (58)

which is algebraically identical to (3). Under the depth-aware strategy, *𝜆𝑙*= 1 (and hence *𝜆*′ *𝑙*= 1)

beyond the first *𝐾*layers. The resulting basis tensor P′ *𝑙*is cached by the framework and passed to the

forward and backward Pre kernels; the fused kernels therefore receive the contracted bases rather

than the scalar *𝜆𝑙*.

The operator exposes one entry and executes the three stages in Figure 13. Event synchronization

and GM workspace enforce producer–consumer ordering between vector and cube cores.

The vector cores cast BF16/FP16 input tiles to FP32 and

**Stage 1: projection and RMS statistics.**

write them to workspace. The same scan evaluates

−1/2  mean(*𝑋*2 *𝑙*) + *𝜖*norm

*𝜌*= (59)

for each token. The cube cores consume the converted workspace and compute

*𝑀*∈R*𝑇*×*𝑄.*

*𝑀*= FP32(*𝑋𝑙*)ΦT*,* (60)

Cross-core events prevent the projection from reading incomplete workspace tiles.

For sufficiently large workloads, the vector cores transform each FP32 tile from ND to NZ in UB

before writing the workspace. The cube cores then consume preformatted tiles through contiguous

*c*mHC : Balancing Stream Mixing in Hyper-Connections via Geometric Contraction

Table 7 | Design principles and their mapping to the target architecture.

Design consideration Kernel realization Intended effect

Heterogeneous arithmetic Dense projections on cube cores; reductions, nonlinearities, and scaleaccumulate paths on vector cores

Match arithmetic granularity to the

core type

Small stream dimension Use vector scaling, accumulation, and Avoid GEMM setup, padding, and reduction for *𝑛*= 4 Post mixing format conversion for tiny matrices

Limited on-chip storage Tile token and hidden dimensions; retain small coefficients and accumulators in Unified Buffer (UB)

Increase on-chip reuse within the

UB capacity

Global-memory traffic Fuse common-input operations; select ND/NZ workspace layouts at vector– cube handoffs; selectively bypass L2 for one-pass tensors

Reduce intermediate traffic, layout

conversion, and cache pollution

Mixed-precision execution Keep activations in BF16/FP16 and Reduce bandwidth while preserving coefficients and accumulators in FP32 coefficient accuracy

Launch and scheduling over- Produce all outputs of each Pre or Post Amortize launch cost and avoid re-

head direction in one launch peated state scans

Table 8 | Primary tensor interface of the fused *c*mHC Pre forward operator.

Tensor Role Shape Data type

*𝑋𝑙* \[*𝐵, 𝑆, 𝑛, 𝐷*\] Multi-stream input BF16/FP16 \[*𝑄, 𝑛𝐷*\] Projection weight FP32

Φ

*𝑠* \[3\] Group-wise scale FP32

*𝑏* \[*𝑄*\] Projection bias FP32

P′ \[*𝑅, 𝑛, 𝑛*\] Contracted permutation matrix FP32 *𝑙*

*𝐻*in \[*𝐵, 𝑆, 𝐷*\] Aggregated sublayer input BF16/FP16

*𝐻*post \[*𝐵, 𝑆, 𝑛*\] Post-mapping coefficient FP32

*𝐻*res \[*𝐵, 𝑆, 𝑛, 𝑛*\] Residual-mixing matrix FP32

NZ transfers instead of converting ND data on the read path. Host tiling retains the ND path for

smaller inputs, where the vector-side transformation cannot be amortized, and initializes only the

selected matrix-multiplication implementation. The NZ workspace aligns the *𝐷*flat dimension to the

hardware block size and preserves a fixed physical stride for tail tiles.

The vector cores apply group-wise scale

**Stage 2: coefficient generation and stream aggregation.**

and bias to *𝑀*and *𝜌*, generating the Pre, Post, and *𝑅*-dimensional residual coefficients. A stable FP32

softmax processes the residual segment. The same stage rereads low-precision *𝑋𝑙*and reduces its

weighted streams into *𝐻*in, avoiding separate gating, softmax, and aggregation operators. For a token

batch, the residual coefficients form *𝑨*∈R*𝑇*×*𝑅*, whose rows are the coefficient vectors *𝜶𝑙*from (2).

They enter workspace for Stage 3 and are optionally exported for backward reuse.

After a barrier makes the coefficient tiles visible, the cube

**Stage 3: residual-matrix projection.**

cores evaluate *𝐻♭* *𝑙*)*♭,* res= *𝑨*(P′ \[*𝑇, 𝑅*\] × \[*𝑅, 𝑛*2\] →\[*𝑇, 𝑛*2\]*.* (61)

*c*mHC : Balancing Stream Mixing in Hyper-Connections via Geometric Contraction

Reread X

**Stage 1** Cast and RMS Projection

(Vector cores + cube cores)

## GM Workspace

X

BF16 / FP16

XFP32, ρ, M

Cached permutation matrices

Contraction coefficient

n!

m=1

Pm′

λ

**Stage 2**

Gating and aggregation Softmax

ρ, M

Hin

Hpost

(Vector cores)

## GM Workspace

coefficients α

**Stage 3**

Residual projection GEMM

Hres

(Cube cores)

Figure 13 | Three-stage data path of the fused *c*mHC Pre forward operator, including framework-side

preparation of the contracted bases.

For *𝑛*= 4, this is an FP32 \[*𝑇,* 24\] × \[24*,* 16\] projection using the framework-cached bases. Work is

partitioned along the token dimension, with explicit tail handling.

The Pre path uses low-precision activation I/O and an FP32 coefficient path. *𝑋𝑙*and *𝐻*in remain in

BF16/FP16; projection weights, logits, softmax coefficients, and matrix multiplications use FP32. The

cast input, projection result, inverse RMS factor, and residual coefficients cross GM workspace only at

required vector-cube boundaries.

**F.3. Fused Pre Backward Kernel and State Reuse**

Pre backward fuses the gradients of stream aggregation, coefficient generation, softmax, and residual

projection. The vector cores reduce the upstream *𝐻*in gradient against the original streams and

prepare tiles for the projection-weight gradient. With ∇*𝐻*= ∇*𝐻*L ∈R*𝑇*×*𝑛*2denoting the residual-matrix

gradient, the kernel evaluates

*𝑙*)*♭*)T*,*

∇*𝑨*= ∇*𝐻*((P′ (62)

∇*𝑍*= *𝑨*⊙(∇*𝑨*−reduce\_sum(*𝑨*⊙∇*𝑨*)) *,* (63)

where the reduction is independent for each token. The vector path reconstructs sigmoid derivatives

from saved Pre and Post outputs, propagates the inverse-RMS gradient, and writes ∇*𝑀*to workspace.

The same cached P′ *𝑙*used in forward is read as a constant input; neither P′ *𝑙*nor *𝜆𝑙*receives a gradient

in this operator.

The cube cores then execute the two high-dimensional matrix multiplications

∇proj ∇Φ = ∇T = ∇*𝑀*Φ*,* *𝑀*FP32(*𝑋𝑙*)*.* (64)

*𝑋*

The vector cores combine ∇proj with the aggregation, RMS, and optional direct Post gradients. Gradi-

ents of Φ, *𝑠*, and *𝑏*are reduced deterministically; scale and bias use compensated accumulation.

*𝑋*

Training reuses the states in Table 9 instead of recomputing Pre. At *𝑛*= 4, they contain 65 FP32

values (260 bytes) per token. Because *𝐻*post is already a forward output, only the remaining 61 values

are optional training outputs; inference disables them.

*c*mHC : Balancing Stream Mixing in Hyper-Connections via Geometric Contraction

Table 9 | Forward states reused by the fused *c*mHC Pre backward operator for *𝑛*= 4.

State Shape Data type FP32 values/token

\[*𝑇,* 1\]

Inverse RMS factor FP32

Projection output *𝑀* \[*𝑇,* 32\] FP32 \[*𝑇,* 4\]

Pre coefficients FP32 \[*𝑇,* 4\]

Post coefficients FP32 \[*𝑇,* 24\]

Residual coefficients *𝑨* FP32

Total – FP32

**F.4. Fused Post Forward and Backward Kernels**

For token *𝑡*, output stream *𝑖*, and input stream *𝑗*, Post computes

*𝑋𝑙*+1*,𝑡,𝑖,*: = *𝐻*post*,𝑡,𝑖ℎ*out *𝑙,𝑡,*:+

*𝑛*

∑︁

*𝐻*res*,𝑡,𝑗,𝑖𝑋𝑙,𝑡,𝑗,*:*.* (65)

*𝑗*=1

Input and output activations use BF16/FP16; *𝐻*res and *𝐻*post use FP32. The *𝑛*= 4 implementation

supports \[*𝐵, 𝑆, 𝑛, 𝐷*\] and flattened \[*𝑇, 𝑛, 𝐷*\] layouts and requires *𝐷*to be divisible by 128.

Post forward uses vector cores only. Each core processes a token-hidden tile, initializes an FP32

accumulator with *𝐻*post*,𝑖ℎ*out , and applies four residual-stream scale-accumulates. The result is cast *𝑙*

once on GM writeback. Small coefficients remain on chip, *ℎ*out is reused across output streams, and *𝑙*

double-buffered queues overlap transfer with computation.

Tiling selects between two reuse schedules. If all *𝑛*input tiles fit in UB, they remain resident

across output streams; otherwise, inputs are streamed while the FP32 accumulator remains resident.

This avoids UB overcommitment without changing the arithmetic.

Given the upstream gradient ∇*𝑌*= ∇*𝑋𝑙*+1, the Post backward operator jointly evaluates

*𝑛*

∑︁

*𝐻*res*,𝑡,𝑗,𝑖*∇*𝑌,𝑡,𝑖,*:*,* ∇*𝐻*res*,𝑡,𝑗,𝑖*=

*𝑖*=1

∇*𝑋𝑙,𝑡,𝑗,*: =

*𝑛*

∑︁

*𝐻*post*,𝑡,𝑖*∇*𝑌,𝑡,𝑖,*:*,* ∇*𝐻*post*,𝑡,𝑖*=

∇*ℎ*out*,𝑡,*: =

*𝑖*=1

*𝐷*

∑︁

*𝑋𝑙,𝑡,𝑗,𝑑*∇*𝑌,𝑡,𝑖,𝑑,* (66)

*𝑑*=1

*𝐷*

∑︁

*ℎ*out *𝑙,𝑡,𝑑*∇*𝑌,𝑡,𝑖,𝑑.* (67)

*𝑑*=1

All four gradient families are produced in one launch. Tokens are distributed across vector cores, and

the hidden dimension uses aligned tiles with an explicit tail path. The Post vector and residual matrix

remain in UB; vector multiply, multiply–accumulate, and reduction implement the small products. The

coefficient gradients accumulate in FP32 and are written once per token, while activation gradients

are cast and written per tile. Fusion reuses ∇*𝑌*, *𝑋𝑙*, and the coefficients, avoiding four scans of *𝐷*.

**F.5. Operator-Level Performance**

We benchmark on an Ascend 910C server with CANN 9.1.0 (Huawei Technologies Co., Ltd., 2026).

CANN (Compute Architecture for Neural Networks) provides the operator library, compiler toolchain,

and runtime for Ascend processors. The mHC comparison operators are the fused implementations

from this release. Both pipelines use the same Post implementation, isolating their implementation

difference to Pre.

All workloads use *𝐵*= 1, *𝑆*= 4*,* 096, *𝑛*= 4, and *𝐷*∈{2048*,* 3584*,* 7168}. Latency is reported in

microseconds by input shape. Speedup is *𝑇*baseline/*𝑇*ours. The model sublayer is excluded, and Pre and

*c*mHC : Balancing Stream Mixing in Hyper-Connections via Geometric Contraction

Table 10 | Latency of the fused *c*mHC Pre and mHC Pre operators.

Fwd latency (*𝜇*s) Bwd latency (*𝜇*s) Input Fwd speedup Bwd speedup

\[*𝐵, 𝑆, 𝑛, 𝐷*\] *c*mHC mHC *c*mHC mHC

\[1*,* 4096*,* 4*,* 2048\] **266***.***70** 1*,* 017*.*50 3*.*82× **444***.***40** 889*.*03 2*.*00×

\[1*,* 4096*,* 4*,* 3584\] **485***.***96** 1*,* 217*.*54 2*.*51× **879***.***57** 1*,* 365*.*56 1*.*55×

\[1*,* 4096*,* 4*,* 7168\] 1*,* **168***.***57** 2*,* 255*.*84 1*.*93× 2*,* **082***.***52** 3*,* 045*.*70 1*.*46×

Table 11 | Latency of the fused Post forward and backward operators used in the complete pipeline.

Input Fwd latency Bwd latency Total latency

\[*𝐵, 𝑆, 𝑛, 𝐷*\] (*𝜇*s) (*𝜇*s) (*𝜇*s)

\[1*,* 4096*,* 4*,* 2048\] 109.32 654.17 763.49

\[1*,* 4096*,* 4*,* 3584\] 160.20 1,180.29 1,340.49

\[1*,* 4096*,* 4*,* 7168\] 993.84 2,227.63 3,221.47

Table 12 | Latency of our fused Pre operator and the MindSpore primitive-operator composition.

Fwd latency (*𝜇*s) Bwd latency (*𝜇*s) Input Fwd speedup Bwd speedup

\[*𝐵, 𝑆, 𝑛, 𝐷*\] Ours MindSpore Ours MindSpore

\[1*,* 4096*,* 4*,* 2048\] **314***.***17** 1*,* 524*.*50 4*.*85× **620***.***95** 3*,* 042*.*44 4*.*90×

\[1*,* 4096*,* 4*,* 3584\] **567***.***43** 2*,* 607*.*34 4*.*59× 1*,* **259***.***12** 5*,* 455*.*29 4*.*33×

\[1*,* 4096*,* 4*,* 7168\] 1*,* **252***.***86** 5*,* 325*.*69 4*.*25× 3*,* **517***.***94** 11*,* 119*.*79 3*.*16×

Post were timed independently. The complete-pipeline totals and reductions are reported in Table 3;

below we provide the detailed Pre/Post breakdowns.

Table 10 isolates the differing Pre stage. The forward operator achieves 3*.*82×, 2*.*51×, and 1*.*93×

speedups. The shape-aware layout and cache policies are most consequential at large *𝐷*, where wider

rows otherwise increase cube-side layout-conversion cost and cache pressure. The backward gain

narrows with *𝐷*, reaching 1*.*46× at *𝐷*= 7*,* 168 as projection gradients dominate fixed-size coefficient

work.

Table 11 reports the identical Post cost in both pipelines. It accounts for 51.8%, 49.5%, and 49.8%

of our forward-plus-backward cost, diluting the larger Pre-only speedups.

Finally, Table 12 compares our fused Pre operator with an unfused MindSpore composition (Mind-

Spore, 2022). This isolates the benefit of custom-kernel fusion, while the mHC comparison evaluates

the contraction-specific design. The two comparisons are separate benchmark series; absolute latencies

for our operator are comparable only within each table.

Our fused Pre operator achieves 4*.*25×–4*.*85× forward and 3*.*16×–4*.*90× backward speedup over

the MindSpore composition, confirming that fusion removes substantial launch and intermediate

memory overhead. As *𝐷*grows, high-dimensional work and the identical Post cost reduce the complete-

pipeline gain.

## Footnotes

1This only affects our additional over-mixing analysis below (Theorems 3.2 and 3.3), while the cumulative mixing bound in Theorem 3.1 does not rely on this approximation.

α

*𝑘*−1−*𝑙* *𝑙*=0

*𝑙*=0

2This longer-lasting effect could also increase the risk of over-mixing, so careful choices of *𝜆*and *𝐾*are necessary.

3Each Transformer block contains two hyper-connection layers around attention and MLP layers, respectively.
