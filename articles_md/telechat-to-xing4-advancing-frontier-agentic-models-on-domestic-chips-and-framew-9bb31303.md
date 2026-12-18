---
title: "TeleChat to Xing4: Advancing Frontier Agentic Models on Domestic Chips and Frameworks"
source: "Hugging Face Daily & Monthly Papers"
source_id: "huggingface-papers"
category: "paper"
url: "https://arxiv.org/pdf/2611.22115"
author: ""
published: "2026"
fetched_at: "2026-12-17T10:21:19+00:00"
tags: []
---

# TeleChat to Xing4: Advancing Frontier Agentic Models on Domestic Chips and Frameworks

_Original: https://arxiv.org/pdf/2611.22115_

## Xingchen AGI Lab, China Telecom

ABSTRACT

We present Xing 4, a series of large language models that extends the TeleChat lineage through coordinated advances in model architecture and training infrastructure on Ascend. While most open-source models are trained on GPUs, scaling on domestic chips and frameworks poses significant systems challenges. This report describes the design principles and systems engineering behind the series, spanning architecture selection, large-scale pretraining, and reasoning and agentic post-training. We study how sparse activation, attention design, and model depth and width balance model capacity with computation, memory access, and execution overhead. The representative 285B configuration combines multi-head latent attention (MLA) with DeepSeek Sparse Attention (DSA) for long-context serving and adopts a wider, shallower mixture-of-experts (MoE) topology. We have open-sourced a 29B MoE member, a model trained entirely on Ascend NPUs using MindSpore, activating only 4B parameters per token while supporting native 256K-token contexts. Our pretraining infrastructure builds on MindSpore Hyper- Parallel, combining topology-aware hybrid sharding, efficient distributed optimizer execution, and coordinated management of long-sequence workloads and activation memory. We combine fine-grained CPU affinity with core isolation to limit host scheduling interference. Together, these mechanisms support the pretraining of a 285B-parameter model on 8,192 Ascend 910C cards drawn from a large-scale production cluster, providing a concrete setting for the architectural and systems studies. In simulations at a context length of 256K, MLA with DSA and cross-layer index sharing (IndexShare) achieves 4.68 times the prefill throughput of MLA alone. At the same sequence length on 1,024 NPUs, measured step times at a fixed global batch size correspond to approximately 14.5% higher training throughput for hybrid sharded data parallelism (HSDP) than for the 1F1B pipeline baseline. For post-training, we introduce TeleGym, a unified agent execution platform that connects execution, evaluation, and trajectory construction to policy optimization. Disaggregated asynchronous execution, bounded oversampling, and partial rollout accommodate heterogeneous task durations while preserving trajectory continuity across policy updates. Together, these advances establish an Ascend-oriented training foundation for the continued development of Xing 4 across model scales and increasingly demanding reasoning and agent workloads. The open-sourced 29B member and ongoing trillion-parameter training further extend the series within the Ascend and MindSpore ecosystem.

CONTENTS

## 1 Introduction

## 2 Model Architecture and Design Principles

2.1 Design Objectives . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

2.2 Long-Context Attention . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

2.3 Depth-Width Trade-offs . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

2.4 Representative Model Configurations . . . . . . . . . . . . . . . . . . . . . . . .

## 3 Training Infrastructure and Optimizations in HyperParallel

3.1 Hybrid Sharded Data Parallelism (HSDP) . . . . . . . . . . . . . . . . . . . . . .

3.2 Owner-Based Execution for the Distributed Muon Optimizer . . . . . . . . . . . .

3.3 Fine-Grained Selective Recomputation . . . . . . . . . . . . . . . . . . . . . . . .

3.3.1 Object-Based Exclusion and Memory-Budgeted Selection . . . . . . . . .

3.3.2 Reducing Activation Memory Inside Exclude Regions . . . . . . . . . . .

3.4 DSA Long-Sequence Training Optimizations . . . . . . . . . . . . . . . . . . . .

3.4.1 Gradient Scheduling: Layer-Wise Indexer Backward . . . . . . . . . . . .

3.4.2 Q-Block Pairing and Layout Planning . . . . . . . . . . . . . . . . . . . .

3.4.3 KV Window: Document-Aware KV Compact . . . . . . . . . . . . . . . .

## 4 Post-Training Framework

4.1 Overall Training Framework . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

4.2 TeleGym: Unified Agent Execution . . . . . . . . . . . . . . . . . . . . . . . . .

4.3 Task Synthesis . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

4.4 Asynchronous Training with Partial Rollout . . . . . . . . . . . . . . . . . . . . .

## 5 Training Cluster Performance Optimization

5.1 Fine-Grained CPU Affinity and Core Isolation . . . . . . . . . . . . . . . . . . . .

5.2 Training Throughput Results . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

## 6 Conclusion

## A Author List

1 INTRODUCTION

The TeleChat family has developed through successive advances in model capability and the infrastructure required to train at scale. TeleChat established an open foundation spanning pretraining, instruction tuning, and preference alignment (He et al., 2024; Wang et al., 2024). TeleChat2, TeleChat2.5, and T1 expanded this foundation with stronger reasoning, coding, and long-context capabilities (Wang et al., 2025). MoE paradigm has rapidly evolved into the prevailing architectural choice for scaling large language models Hu et al. (2026a;b). TeleChat3-MoE extended the family to models with hundreds of billions to over a trillion parameters, accompanied by systematic work on

numerical verification, distributed execution, and cluster performance (Liu et al., 2025b). Throughout this progression, development of the models has been supported by sustained investment in the domestic Ascend and MindSpore ecosystem.

Building on this foundation, **Xing 4** continues the TeleChat lineage as a series spanning tens to hundreds of billions of parameters, with ongoing expansion toward trillion-parameter scale. The series targets long-context reasoning, code generation, and agentic applications while advancing efficient training on Ascend. Its members adopt architectural configurations suited to their parameter budgets and execution requirements.

We have open-sourced **Xing4.0-29B-A4B**, a MoE member with 29B total parameters, 4B activated parameters per token, and native support for 256K-token contexts (XingChen-AGI, 2026). Its architecture combines Manifold-Constrained Hyper-Connections (mHC) (Xie et al., 2026) with Multi-head Latent Attention (MLA) and multi-token prediction (MTP), bringing sparse computation and long-context processing to a model intended for reasoning and agentic use.

This focus on execution efficiency reflects a broader direction in foundation-model development. Qwen3 and Tencent’s Hunyuan-A13B couple model capability with control over reasoning cost and deployment efficiency (Yang et al., 2025a; Tencent Hunyuan Team et al., 2026). Kimi K3 and GLM-5 emphasize long-horizon reasoning and agentic execution (Kimi Team et al., 2026; GLM-5-Team et al., 2026), while DeepSeek-V4 makes efficient million-token attention a central architectural objective (DeepSeek-AI et al., 2026). As documents, tool outputs, and intermediate reasoning accumulate, efficient execution becomes necessary both within model calls and across post-training trajectories.

Developing Xing 4 across parameter scales requires coordinated architectural and systems design. Increasing capacity must be balanced against per-token computation and the cost of storing, communicating, and updating the full model. Long-context attention adds indexing, KV-access, and activation-memory costs; packed documents can produce unequal computational loads even when token counts match. Host scheduling delays can stall device execution, while variable task durations introduce further imbalance during reinforcement learning. These constraints motivate joint control of model-state placement, computation ownership, and work scheduling.

At the architectural level, we study how model capacity and long-context requirements translate into inference costs. MLA compresses the KV cache (DeepSeek-AI et al., 2024a), DSA restricts each query to a sparse set of historical keys (DeepSeek-AI et al., 2025), and IndexShare reuses the selection across layers (Bai et al., 2026; Z.ai, 2026). We also compare network depths and expert widths at similar parameter budgets to quantify the trade-off between matrix utilization and layer-wise routing and scheduling overhead. MTP provides an auxiliary objective during training (DeepSeek-AI et al., 2024b).

Our pretraining infrastructure is built on MindSpore HyperParallel (MindSpore Team, n.d.-a). Topology-aware hybrid sharded data parallelism (HSDP), building on fully sharded data parallelism (FSDP) (Zhao et al., 2023), aligns model-state distribution with the cluster’s bandwidth hierarchy and enables execution without pipeline stages. Owner-based Muon execution assigns full-matrix orthogonalization to designated processes within supported shard domains, avoiding redundant computation while preserving sharded state (Liu et al., 2025a). For long sequences, cost-based workload assignment, reusable token layouts, and document-aware KV compaction address imbalance and memory access. Early indexer backward and selective recomputation control activation lifetimes. CPU affinity and core isolation reduce host contention that can delay task submission and collective participation.

For reasoning and agentic post-training, we introduce TeleGym, a unified execution platform for heterogeneous agent harnesses, environments, and persistent sessions. An intermediate server connects task interactions and evaluated outcomes to policy optimization through a shared trajectory representation. Task synthesis and validation reuse the same execution interfaces. Generation and optimization run asynchronously on separate device pools, with bounded oversampling accommodating variable task durations. Partial rollout allows unfinished trajectories to resume after policy updates. Samplingtime policy records and execution-level reward grouping preserve the information needed for learning as trajectories span multiple policy versions. Together, these mechanisms support mathematical reasoning, code generation, and multi-turn agent tasks within a common reinforcement-learning workflow.

The report makes three main contributions:

- **Ascend-oriented architectural design for efficient training and inference.** We evaluate attention variants that reduce KV traffic and index computation at long context lengths. At comparable parameter budgets, we measure how a shallower network with wider expert layers affects training throughput and inference latency on Ascend.

- **Coordinated systems and cluster optimization for large-scale pretraining.** We develop a training infrastructure that combines topology-aware hybrid sharding and owner-based Muon execution with long-sequence workload balancing, KV compaction, and activation-memory management. CPU affinity and core isolation extend the optimization to host scheduling, coordinating device and host execution within MindSpore HyperParallel.

- **TeleGym and unified reinforcement learning for reasoning and agents.** We introduce TeleGym and connect its execution interfaces, task synthesis, and trajectory construction to a common policy-optimization pipeline. Disaggregated asynchronous execution, bounded oversampling, and partial rollout accommodate heterogeneous task durations while maintaining session continuity, sampling-time policy records, and execution-level reward grouping across policy updates.

The detailed engineering studies use a **285B-parameter MoE member** as the principal implementation example. It activates **17B parameters per token**, supports **1M-token contexts**, and is pretrained on **8,192 Ascend 910C cards**. The report combines architectural simulation, pretraining measurements, and operator-level analysis with a description of the post-training infrastructure; each evaluation specifies its model and hardware configuration.

Section 2 presents the architectural design principles and a representative configuration, and Section 3 details distributed pretraining. Section 4 describes the reinforcement-learning framework for reasoning and agentic post-training. Section 5 examines host scheduling and cluster throughput, and Section 6 concludes the report.

2 MODEL ARCHITECTURE AND DESIGN PRINCIPLES

Architectural design for Xing 4 brings model capacity, long-context execution, and hardware efficiency into a common set of trade-offs. Agentic workloads such as long-context reasoning, multi-turn tool use, complex task planning, and high-concurrency inference (Zhao et al., 2025; Zhang et al., 2024; Zou et al., 2026; Bian et al., 2026; Li et al., 2026; Xiong et al., 2025) make these requirements interdependent: longer histories increase attention cost, while repeated model calls expose decoding latency and sequential overhead.

Architectural choices vary with the parameter budget. The released 29B member combines mHC for residual-stream mixing (Xie et al., 2026) with MLA and MTP (XingChen-AGI, 2026). For the larger member, the studies below examine two decisions that affect the cost of serving long sequences on Ascend. One concerns the number of historical keys each query accesses. The other concerns the amount of computation in each layer.

Figure 1 shows the final 285B architecture. The current preview uses MLA (DeepSeek-AI et al., 2024a) with DSA (DeepSeek-AI et al., 2025) and computes indices separately in each DSA layer. A subsequent 285B release will enable IndexShare (Bai et al., 2026; Z.ai, 2026), reusing the selected indices across layers as shown in the figure. Of its 45 layers, the first three use dense feed-forward networks and the remaining 42 use sparsely activated MoE feed-forward networks.

From a hardware perspective, Ascend 910C provides strong Cube matrix-computation capability, while Vector compute and HBM bandwidth are relatively more constrained. These hardware characteristics guide our architectural choices:

**Leverage Cube with matrix-dominant computation, mitigate Vector bottle-** **necks through structural optimization, and reduce HBM pressure through** **sparse memory access.**

*Figure 1: Architecture overview of the 285B representative model in the Xing 4 series.*

2.1 DESIGN OBJECTIVES

We select model configurations by balancing total capacity, per-token computation, and execution cost on Ascend 910C. Parameter budgets determine the available design space, while long-context requirements and hardware characteristics guide the choice of attention, expert configuration, and network depth. The aim is to preserve sufficient capacity while improving long-context deployability and end-to-end execution efficiency.

The architecture mainly targets two bottlenecks:

1. **Long-context inference bottleneck**: MLA reduces KV Cache size, but in ultra-long-context scenarios, the main attention still needs to access a large number of historical KV states. As a result, decode latency increases with context length.

2. **Ascend hardware efficiency bottleneck**: Overly deep networks amplify non-matrix-computation overheads, including normalization, routing, indexing, scheduling, and data movement, which reduces effective Cube utilization on Ascend 910C.

These observations motivate two architectural studies.

- **Attention design**: combining MLA with DSA and IndexShare reduces historical KV access and repeated index computation in long-context inference.

- **Depth-width trade-off**: balancing layer count and expert width changes matrix-computation density and sequential overhead; controlled comparisons identify configurations suited to Ascend 910C.

We retain MTP as an auxiliary training objective and use Muon to optimize matrix-valued parameters. Section 3 describes how we distribute the Muon update across devices.

2.2 LONG-CONTEXT ATTENTION

Long-context attention requires control over both KV storage and the work performed for each query. We examine MLA as the baseline and add DSA and IndexShare to address historical KV access and repeated indexing, yielding a **MLA + DSA + IndexShare** design.

MLA compresses KV representations and reduces KV-cache memory storage requirement. DSA uses a lightning indexer to select Top-K historical KV states for each query, so that the main attention only attends to a sparse subset of historical context. IndexShare further reuses sparse indices across layers, reducing repeated indexer computation in DSA and making sparse attention more suitable for long-context and high-concurrency decode workloads.

To evaluate these choices using attention variants of the 285B model on Ascend 910C, we primarily use simulation-based performance modeling based on Huawei’s Zhanlu simulation framework. The simulation models the major computation, memory-access, and communication characteristics of the target Ascend 910C deployment, and is used to compare relative architectural trends under controlled conditions. Since simulation does not fully capture all production-serving overheads, the reported results may be more optimistic than full end-to-end deployment measurements. The comparison covers three variants: MLA, MLA+DSA, and MLA+DSA+IndexShare, under a prefill/decode(P/D) disaggregation deployment. On the prefill side, we focus on long-prompt throughput and time to first token(TTFT); on the decode side, we focus on time per output token(TPOT) and concurrent decode throughput.

*Table 1: Inference evaluation setup for attention variants of the 285B model.*

Item Configuration Inference environment 32 Ascend 910C cards Deployment mode P/D disaggregation Prefill-side parallelism TP4DP4 Decode-side parallelism TP2DP8 Evaluation context length 256K

Table 2 compares the three variants. All results are normalized against the MLA baseline.

*Table 2: Simulation-based inference efficiency of attention variants in the 285B study. All metrics are normalized against the MLA baseline. For access and latency metrics, lower is better; for throughput metrics, higher is better.*

KV HBM Index Relative Relative Prefill Decode Architecture Access Computation TTFT TPOT Throughput Throughput

1.00× 1.00× 1.00× 1.00× 1.00× MLA None 0.85× 0.37× 0.84× 2.67× 1.18× MLA + DSA Per-DSA-layer 0.80× 0.21× 0.79× 4.68× 1.27× MLA + DSA + IndexShare Cross-layer

In the 256K-context simulation, the MLA + DSA variant delivers 2.67 times the prefill throughput of MLA alone. With IndexShare, the ratio rises to 4.68. The corresponding decode throughput ratios are 1.18 and 1.27. Under this workload, the larger benefit of cross-layer index reuse is in prefill.

2.3 DEPTH-WIDTH TRADE-OFFS

Model depth and expert width jointly determine the balance between matrix computation and layerwise sequential work. In Xing 4 architecture selection, we consider the number of layers, hidden size, expert intermediate size, and the number of activated experts per token together, seeking configurations that fit both the parameter budget and Ascend 910C execution characteristics.

Deeper networks increase layer-wise sequential overhead, especially in non-matrix-computation components such as normalization, routing, and indexing. In contrast, a wider-and-shallower topology

increases the scale of per-layer matrix multiplications, improves Cube utilization, and reduces cross-layer scheduling and communication overhead.

The released 29B member provides one concrete configuration: 40 layers, 64 routed experts with four selected per token, and one shared expert (XingChen-AGI, 2026). At larger parameter budgets, depth and expert width must be reconsidered together. The following controlled study compares candidate topologies for the 285B model while holding the main architectural components fixed.

Our depth-width study compares a baseline topology with a wider, shallower alternative. Both configurations share the same base architecture, consisting of MLA, DSA, IndexShare, a hybrid Dense/MoE backbone, and an MTP objective. The main differences are the number of layers, expert intermediate size, and the number of activated experts per token.

*Table 3: Candidate configurations for the representative model’s depth-width study.*

Layers Hidden Routed Heads Configuration Size Experts

Baseline Wider-shallower

Expert Intermediate Size

Experts Shared per Token Experts

The inference-side comparison focuses on decode latency and throughput under long-context settings. Results are normalized against the baseline configuration.

*Table 4: Normalized inference efficiency in the 285B depth-width study.*

Relative Relative Prefill Decode Configuration Decision TTFT TPOT Throughput Throughput

1.00× 1.00× 1.00× 1.00× Baseline Reference 0.83× 0.90× 1.20× 1.11× Wider-shallower Selected

Simulation and real-system measurements show that, under comparable total and activated parameter budgets, the 45-layer wider-FFN topology provides better inference latency and throughput than the 60-layer narrower-FFN topology. Large-scale training measurements also show that the wider-and-shallower topology improves overall training throughput by approximately 10% compared with the deeper baseline.

We therefore select the 45-layer wider-FFN topology. This design preserves model scale and quality while reducing cross-layer sequential overhead and increasing the proportion of matrix-dominant computation on Ascend 910C, making it more suitable for long-context, high-concurrency inference and large-scale training.

2.4 REPRESENTATIVE MODEL CONFIGURATIONS

Table 5 summarizes two members of the Xing 4 series with different parameter budgets and architectural configurations. The 285B member serves as the principal implementation for the architectural and training-system studies in this report.

*Table 5: Representative configurations of the Xing 4 series. The per-token expert count includes selected routed experts only; shared experts are listed separately.*

Hidden Routed Model Layers Size Experts

**Xing 4 (29B)** **Xing 4 (285B)**

Expert Intermediate Size

Experts Shared per Token Experts

Xing 4 (29B) corresponds to the open-sourced Xing4.0-29B-A4B. It activates 4B parameters per token, natively supports 256K-token contexts, and combines mHC with MLA and MTP (XingChen-AGI, 2026).

The 285B member activates approximately 17B parameters per token and supports contexts of up to one million tokens. Its 45-layer backbone begins with three dense FFN layers followed by 42 MoE layers. The final attention design combines MLA, DSA, and IndexShare. We train with an auxiliary MTP objective and optimize matrix-valued parameters with Muon. This configuration meets the design budgets of fewer than 300B total parameters and fewer than 20B activated parameters per token.

3 TRAINING INFRASTRUCTURE AND OPTIMIZATIONS IN HYPERPARALLEL

The Xing 4 pretraining system uses MindSpore HyperParallel to shard model state across a two-tier Ascend network. High-bandwidth links within each SuperPoD carry weight gathers and shardedgradient collectives. Gradient reductions across replicas use the links between SuperPoDs. This layout supports training without pipeline stages. The following sections examine sharded communication, distributed Muon updates, selective recomputation, and sparse attention for long sequences.

We profiled the 285B configuration on 1,024 NPUs. Production pretraining used 8,192 Ascend 910C cards. In the 256K-token step-time comparisons, HSDP reduced the PP-1F1B baseline from 36.4 to 31.8 s. With HSDP fixed, assigning each Muon matrix to one owner reduced step time to 28.9 s (9.1%). Two independent experiments then used 28.9 s as their baseline. Selective recomputation reduced step time to 26.9 s (6.9%), and layer-wise indexer backward reduced it to 24.5 s (15.2%).

3.1 HYBRID SHARDED DATA PARALLELISM (HSDP)

Training mixture-of-experts (MoE) models with hundreds of billions of parameters typically combines data, tensor, expert, and pipeline parallelism (DP/TP/EP/PP). While pipeline parallelism (PP) relieves memory pressure by partitioning model layers across stages, it inevitably introduces a structural pipeline bubble. For instance, with p = 4 pipeline stages and m = 8 micro-batches, the theoretical p−1 11≈27%. Although interleaved schedules, m+p−1= bubble fraction of the 1F1B schedule is such as virtual pipeline parallelism (VPP), can mitigate this issue, they cannot eliminate the pipeline bubble entirely.

The primary benefit of PP lies in its layer-wise memory partitioning, which circumvents per-device memory bottlenecks. If the data-parallel dimension could instead provide this memory relief— ensuring that no single accelerator needs to keep the full parameter tensors of all layers resident simultaneously—PP would become unnecessary, thereby eliminating the pipeline bubble altogether.

Fully Sharded Data Parallel (FSDP) Zhao et al. (2023) adopts this philosophy. Model parameters are stored as distributed shards. Before each layer is executed, an AllGather operation reconstructs its full parameters; after the computation, the parameters are resharded and the temporary full tensors are released. This approach enables large-scale model training with minimal parameter redundancy.

However, when FSDP is scaled to clusters containing thousands or tens of thousands of NPUs, the sharding group may grow proportionally with the cluster size. Consequently, frequent AllGather and ReduceScatter operations must cross SuperPoD boundaries. These fine-grained collectives incur high communication latency, underutilize the relatively limited inter-SuperPoD bandwidth, and are difficult to overlap completely with computation. Moreover, the additional memory savings obtained from an excessively large sharding degree exhibit diminishing returns.

To address these challenges, we design and implement **HyperParallel-FSDP** Sun et al. (2026); MindSpore Team (n.d.-b), a hybrid sharded data-parallel (HSDP) scheme tailored to the Ascend SuperPoD architecture. Model parameters are FSDP-sharded within each SuperPoD and replicated across SuperPoDs. Frequent weight-gathering and sharded-gradient synchronization operations are therefore confined to the high-bandwidth intra-SuperPoD communication domain, while only coarse-grained gradient reduction traffic crosses SuperPoD boundaries. This design balances memory efficiency and communication overhead while enabling the removal of pipeline parallelism. The backward-pass workflow of HyperParallel-FSDP is illustrated in Figure 2.

*Figure 2: Backward-pass workflow of HyperParallel-FSDP.*

*Figure 3: (1) Fused communication in PyTorch FSDP and (2) zero-copy communication in HyperParallel-FSDP.*

The Ascend SuperPoD provides ultra-high intra-SuperPoD bandwidth and ultra-low intra-SuperPoD communication latency. HyperParallel-FSDP introduces two key designs that exploit these architectural properties.

The first design targets the additional data movement introduced by parameter flattening. To improve collective communication efficiency, PyTorch FSDP Zhao et al. (2023) flattens multiple parameters into a single contiguous buffer and then performs a fused collective operation, as shown in Figure 3(1). Although this design reduces the number of collective operations, it introduces additional data movement. Before communication, individual parameter tensors must be copied into the flattened communication buffer (*copy-in*). After AllGather, the reconstructed parameters must be copied from the communication buffer back to their corresponding parameter tensors (*copy-out*). Copy-out lies on the critical execution path and cannot be overlapped with subsequent computation because the computation directly depends on the gathered parameters.

The Ascend SuperPoD provides sufficiently high intra-SuperPoD bandwidth for fine-grained collective operations to retain high communication efficiency. HyperParallel-FSDP therefore performs AllGather and ReduceScatter directly on individual parameter tensors, as illustrated in Figure 3(2). This per-parameter communication design removes the flattened intermediate buffer and eliminates the associated parameter packing, copy-in, and copy-out operations. Consequently, HyperParallel- FSDP achieves **zero-copy communication** while preserving efficient intra-SuperPoD collective communication.

The second design fuses inter-SuperPoD gradient reduction and overlaps multiple communication operations with backward computation. During backpropagation, the execution of each layer involves four major operations: intra-SuperPoD AllGather for parameter reconstruction, backward computation, intra-SuperPoD ReduceScatter for sharded-gradient synchronization, and inter-SuperPoD AllReduce for gradient reduction across replicas.

*Figure 4: Execution timelines of HyperParallel-FSDP: (1) forward pass, (2) baseline backward pass, and (3) optimized backward pass with three-way communication overlap.*

Figure 4(1) shows the forward-pass execution timeline. Before the forward computation of each layer, the required parameter shards are reconstructed through an intra-SuperPoD AllGather. Once the full parameters become available, the corresponding layer computation can proceed.

A straightforward backward implementation is shown in Figure 4(2). This baseline schedule overlaps part of the inter-SuperPoD AllReduce communication with backward computation, but it has two limitations. First, frequent fine-grained AllReduce operations are inefficient because inter-SuperPoD bandwidth is more limited than intra-SuperPoD bandwidth. Second, intra-SuperPoD ReduceScatter and communication synchronization remain partially exposed on the critical execution path, resulting in visible communication gaps between consecutive layer computations.

HyperParallel-FSDP addresses these limitations through three complementary techniques:

1. Intra-SuperPoD AllGather and ReduceScatter operations are asynchronously scheduled and overlapped with backward computation. 2. Inter-SuperPoD gradient reduction proceeds asynchronously once the corresponding gradient data become available. Synchronization is deferred until the end of the backward pass, allowing its latency to be hidden behind the backward computation of multiple layers. 3. Gradient shards participating in inter-SuperPoD reduction are aggregated and communicated through fused AllReduce operations, reducing communication frequency and collectivelaunch overhead.

To satisfy the contiguous-memory requirement of fused AllReduce, HyperParallel-FSDP pre-allocates a contiguous gradient buffer and configures each ReduceScatter operation to write its output directly into the corresponding region of this buffer. The gradient shards are therefore contiguous by construction, so the subsequent fused AllReduce requires no additional packing or memory-copy operations.

The optimized schedule is shown in Figure 4(3). During the backward computation of layer i, the system can simultaneously overlap the ReduceScatter of layer i + 1, the AllGather of layer i −1, and inter-SuperPoD AllReduce communication. Communication synchronization is postponed until the end of the backward pass. This arrangement achieves **three-way communication overlap**, substantially reducing exposed communication latency.

To evaluate the effectiveness of the proposed design, we compare conventional pipeline-parallel configurations with HyperParallel-FSDP on the 1,024-NPU profiling cluster, using a 285-billion-parameter MoE model. The sequence length is set to 262,144, and the global batch size is 16. Tensor parallelism (TP), expert parallelism (EP), and context parallelism (CP) are fixed at 4, 64, and 32, respectively. Table 6 summarizes the experimental results.

*Note:* mbs denotes the micro-batch size.

*Table 6: Training performance of the 285B model on the 1,024-NPU profiling cluster.*

**DP (Replica** × **Shard)** **Scheme** **Pipeline** **mbs** **Step Time** **Speedup**

![Equation 1](assets/telechat-to-xing4-advancing-frontier-agentic-models-on-domestic-chips-and-framew-9bb31303/eq-01.png)

PP-1F1B (Baseline) PP-Interleaved HSDP (**Ours**)

At PP = 4, interleaving the pipeline schedule reduced step time from 36.4 to 34.2 s (6.0%) relative to 1F1B. The HSDP configuration used a single pipeline stage (PP = 1) and distributed model state across four replicas with two shards per replica. With the same global batch size and sequence length, its step time was 31.8 s, a 12.6% reduction relative to PP-1F1B. At this fixed workload, the ratio of step times corresponds to approximately 14.5% higher training throughput.

The HSDP result in Table 6 reflects the full parallel configuration, including the data-parallel sharding layout, micro-batch size, and communication schedule. In this configuration, hybrid sharding fits the model within device memory and removes the pipeline bubble, while direct writes into the gradient buffer and three-way overlap limit exposed communication time.

3.2 OWNER-BASED EXECUTION FOR THE DISTRIBUTED MUON OPTIMIZER

Muon orthogonalizes matrix-valued parameters with a Newton–Schulz (NS) iteration, which requires the full weight matrix. This conflicts with sharded training, where each rank holds only a slice of the parameters and optimizer state. In a straightforward distributed implementation, every rank that owns a slice of a two-dimensional weight updates its local momentum, reconstructs the full NS input, runs the same NS iteration, and keeps only the part of the resulting update that belongs to its local shard. The NS computation is therefore duplicated on every participating rank even though each rank uses only a fraction of the result. The redundancy lies in who performs the full-matrix step, not in how the state is sharded.

We remove this duplication by assigning each matrix a single owner rank within its shard group. Non-owner ranks send their input shards to the owner over point-to-point (P2P) transfers. The owner assembles the full input, runs NS, scales the update, keeps its own slice, and scatters the remaining slices back. Parameters and momentum stay in their original sharded layout; only the full-matrix computation moves to the owner (Figure 5). Ownership is per matrix rather than global, so replica-local shard groups can use different owners. Layouts that cannot use this P2P path fall back to the original execution path.

The scheduler groups matrices by shape, shard group, and estimated cost, then distributes the groups across eligible owners. It stacks compatible inputs for batched matrix multiplication to amortize kernel launches. Each matrix retains its own normalization and Newton–Schulz iteration. The distribution of matrix shapes and costs determines how evenly the owners share work and temporary storage.

Figure 6 shows where each rank waits for its data. After updating its local momentum, a rank submits batched gathers. Independent local or three-dimensional NS updates can run while an owner collects the shards it needs. Once the owner has assembled and orthogonalized the input, it scatters the result. A two-dimensional parameter update waits for its return shard. Communication handles track the batched transfers, allowing independent work to overlap with communication within a rank.

The implementation uses separate temporary-memory estimates to group preparation tasks, parameter updates, and NS work on local or expert matrices. Owners also allocate space for gathered two-dimensional inputs and their orthogonalization. Momentum is written back after local preparation, and full inputs can be released after NS. Peak memory depends on how long these buffers and any outstanding transfers remain live.

The owner-based P2P path applies to compatible shard layouts. Other layouts retain the original update path, and compatibility mode runs NS separately for each matrix. Per-matrix normalization and orthogonalization use the same matrix boundaries in both paths. Batched execution can change the order of floating-point operations.

## Muon: reassigning full-matrix orthogonalization

Illustrative 2D partition of matrix M · four shard-holding ranks · labels preserve shard identity

a allgather **NS on all four ranks** **Replicated full-matrix work**

**Local NS input** **Full NS input** **Newton–Schulz** **Local scaled update** **full\_tensor()** **restore local layout**

**s0** **s1**

**NS** **s0** **s2** **s3**

**r0** **s0**

**s0** **s1**

**NS** **s1** **s2** **s3**

**r1** **s1**

**s0** **s1**

**NS** **s2** **s2** **s3**

**r2** **s2**

**s0** **s1**

**NS** **s3** **s2** **s3**

**r3** **s3**

allgather\_deredundency **NS on the owner only** **Owner-based full-matrix work** b

**Local NS input** **Full NS input** **Newton–Schulz** **Local scaled update** **P2P gather** **P2P scatter**

**r0** **NS** **s0** **s0**

**r1** **NS** **s1** **s1**

**s0** **s1**

**NS** **s2** **s3**

**r2** 2 **owner**

**s2** **s2**

**r3** **NS** **s3** **s3**

**Non-owners retain local shards; full-input materialization and NS occur only on the owner.**

P2P-capable path shown; other layouts retain fallback paths. Local parameter and momentum ownership is unchanged.

*Figure 5: Reassignment of full-matrix Muon work. Four ranks hold illustrative shards of one matrix, with rank r2 selected as its owner. The baseline reconstructs and orthogonalizes the input on each participating rank. The supported P2P path reconstructs it at the owner and returns scaled-update shards to their original destinations. The owner’s own input and output slices remain local. Faint outlines indicate omitted full-input materialization and NS, not missing local state. The shard arrangement is illustrative; arrows do not encode communication volume.*

We measured the effect of owner assignment with the HSDP layout in Table 6 held fixed. Changing the optimizer execution path reduced step time from 31.8 to 28.9 s (9.1%, Table 7). Parameter and momentum shards kept their original placement. The owner performed the full-matrix NS computation once for each matrix in its shard group.

*Table 7: Effect of owner-based Muon execution under a fixed HSDP layout (1,024 NPUs, sequence length 262,144).*

## Configuration Step Time Speedup

![Equation 2](assets/telechat-to-xing4-advancing-frontier-agentic-models-on-domestic-chips-and-framew-9bb31303/eq-02.png)

## Step-time reduction

HSDP — HSDP + owner-based Muon

3.3 FINE-GRAINED SELECTIVE RECOMPUTATION

Layer-wise recomputation offers only a coarse memory–compute trade-off: saving or replaying an entire layer treats all of its operators alike. This is particularly inefficient for long-sequence DSA, where some operators are expensive to execute but produce relatively small outputs. Replaying these operators incurs substantial computation for limited activation-memory savings. Native operator-level selective checkpointing provides finer control through a dispatch mode, but every operator dispatch invokes a Python policy callback. This adds host work throughout the forward pass and can make execution host-bound when device kernels are short. Policies based on operator type also make it cumbersome to mark repeated instances of the same operator differently within a layer.

**Owner-based Muon as a multi-rank execution trace**

Logical event order · compatible default P2P path · bar lengths and vertical alignment are not measured durations

**0 · Prepare** local + writeback

**1 · Gather** batch\_isend\_irecv

**Local / 3D NS**

after launch

## A B A B

compute

no 2D-owner NS **local/3D NS**

## prepare

**r0**

## gather batch

comm

compute

## prepare

**local/3D NS**

**r1**

## gather batch

comm

## input wait

compute

## prepare

**local/3D NS**

**r2**

## gather batch

comm

## input wait

compute

no 2D-owner NS **local/3D NS**

## prepare

**r3**

## gather batch

comm

**2 · Owner NS**

**3 · Scatter** batch\_isend\_irecv

**Local / 3D apply**

**4 · 2D apply**

wait →NS →drain

after launch

after wait

**local/3D apply**

**2D apply**

## scatter batch

## drain

## scatter wait

## NS(A)

**local/3D apply**

**2D apply**

## scatter batch

## drain

## scatter wait

## NS(B)

**local/3D apply**

**2D apply**

## scatter batch

## drain

## scatter wait

**local/3D apply**

**2D apply**

## scatter batch

## drain

## scatter wait

compute owner NS / 2D apply batched communication async in flight P2P shard transfer program order

**Example: owner(A) = r1 and owner(B) = r2; r0/r3 have no 2D-owner NS. Self-shards remain local.**

Waits/drains are per rank, not a global barrier. Overlap is opportunistic; fallback and schema-specific split/merge/scale are abstracted.

*Figure 6: Logical execution order for a compatible owner-based P2P path. Matrix A is assigned to r1 and B to r2. Compute and communication lanes expose batched submission, input waits, gather draining, and scatter completion dependencies. Self-shards remain local. Local/3D work is shown where available; fallback paths and model-specific transformations are omitted. Bar lengths, dashed spans, and vertical alignment are schematic and do not represent measured durations or guaranteed overlap.*

3.3.1 OBJECT-BASED EXCLUSION AND MEMORY-BUDGETED SELECTION

Our *exclude* scheme provides operator-level recomputation control through named model objects. An operator is assigned as an object member during initialization, and its member path can then be configured to select whether it is recomputed. Separate members distinguish different uses of the same operator type. Expensive operators are placed in exclude regions, while the surrounding computation remains eligible for replay. This does not require a framework-wide dispatch policy or a Python policy callback at every operator dispatch, preserving fine control while reducing host-side callback overhead.

The forward pass has two kinds of activation regions, illustrated in Figure 7. In a recompute region, activations that would otherwise be saved for backward are replaced by placeholders. In an exclude (save) region, the corresponding activations and operator outputs are retained. During backward replay, the former activations are regenerated and the excluded operators reuse their saved outputs. The choice therefore avoids replaying selected expensive operators without retaining every

![Figure 7](assets/telechat-to-xing4-advancing-frontier-agentic-models-on-domestic-chips-and-framew-9bb31303/figure-01.png)

*Figure 7: Activation handling in the original forward pass. Blue regions replace saved activations with placeholders; the orange exclude region retains activations and its output. Both regions execute normally in the forward pass.*

We choose excluded operators from profiling data. For each candidate operator i we record its forward execution time ti together with its output shapes and data types, from which we estimate the output-memory cost mi. Let M be the activation-memory budget remaining after the other training allocations, and let xi = 1 mean that the operator output is retained and the operator is excluded from replay. Selection is then a 0–1 knapsack problem:

![Equation 3](assets/telechat-to-xing4-advancing-frontier-agentic-models-on-domestic-chips-and-framew-9bb31303/eq-03.png)

subject to

Retaining an output costs mi bytes and removes ti of replay computation; an operator that is not selected stays eligible for replay. The objective therefore spends a bounded amount of activation memory on the operators that are most expensive to execute, instead of applying one policy to an entire layer.

We profiled 150 compute kernels in the forward pass of one Transformer layer on rank 0 at a context length of 256K. Their durations summed to 115.1 ms. Table 8 lists selected kernel types and their logical output sizes. SparseLightningIndexerGradKLLoss accounted for 38.32 ms and 193 MiB, AllGatherMatmul for 15.90 ms and 656 MiB, and SparseFlashAttention for 13.47 ms and 516 MiB. The different orderings by time and output size illustrate why the selection rule accounts for both replay cost and the memory needed to retain an output.

*Table 8: Compute kernels of one forward Transformer layer on rank 0 (256K-token run), aggregated by kernel name. Output size is the logical total derived from the output shapes and data types, not peak device memory.*

## Kernel Duration (ms)

## Output size (MiB)

SparseLightningIndexerGradKLLoss 38.32 193.0 LightningIndexer 21.51 48.0 AllGatherMatmul 15.90 656.0 SparseFlashAttention 13.47 516.0 MatmulReduceScatter 6.00 64.0

Under the profiled memory budget, Equation 1 selects the set of outputs that saves the most replay time in aggregate. Other operators remain eligible for replay. At the boundary of each save region, we also release inputs that backward can recover from the adjoining recompute region (Section 3.3.2).

With HSDP and owner-based Muon enabled, selective recomputation reduced step time from 28.9 to 26.9 s (6.9%, Table 9). This comparison measures the end-to-end effect of the recomputation policy at the same sequence length and on the same devices.

*Table 9: Effect of fine-grained selective recomputation, evaluated against the HSDP + Muon configuration (1,024 NPUs, sequence length 262,144).*

## Configuration Step Time Speedup

## Step-time reduction

![Equation 4](assets/telechat-to-xing4-advancing-frontier-agentic-models-on-domestic-chips-and-framew-9bb31303/eq-04.png)

HSDP + Muon — HSDP + Muon + selective recomputation

3.3.2 REDUCING ACTIVATION MEMORY INSIDE EXCLUDE REGIONS

Saving an expensive operator’s output does not by itself bound the memory retained inside its exclude region. The operator may also save large inputs for backward, and many of those inputs are outputs of the upstream recompute region. Keeping them alive inside the save region defeats the intended release of upstream activations. For example, the profiled SFA query has shape 16,384 × 32 × 512 in BF16 and occupies 512 MiB; its positional-query input adds another 64 MiB. The DSA indexer’s query projection has shape 16,384 × 64 × 128 in BF16 and occupies 256 MiB. Retaining such inputs across many layers can consume substantial memory even when only a few operators are excluded.

We optimize the recompute-to-save boundary by recognizing the storage addresses of the activations crossing it. When the save region attempts to retain a tensor with a matching address, we store a placeholder instead of keeping the activation resident. Activations produced within the exclude

region and the outputs needed to skip its execution are still saved. When backward triggers upstream recomputation, the newly generated boundary tensors restore the corresponding activations inside the save region. Figure 8 shows this process: the large boundary activation is released after forward and restored when needed, while the expensive excluded operator is not executed again. This removes the persistent boundary-input storage without adding another recomputation pass.

## 1  FORWARD: identify the boundary tensor and replace its saved reference

## RECOMPUTE REGION

## Tensor a

Produces activation a

storage address p

Release a after forward

## EXCLUDE / SAVE REGION

Saved tensor has address p

placeholder H(a) cached output y

## 2  BACKWARD REPLAY: regenerate the boundary tensor and restore H(a)

![Figure 8](assets/telechat-to-xing4-advancing-frontier-agentic-models-on-domestic-chips-and-framew-9bb31303/figure-02.png)

*Figure 8: Boundary-activation memory optimization. Forward identifies a tensor crossing from recompute to save and replaces its saved reference with a placeholder when the storage address matches. Backward replay regenerates the boundary tensor and restores the save region’s activation; the excluded operator reuses its cached output.*

3.4 DSA LONG-SEQUENCE TRAINING OPTIMIZATIONS

DeepSeek Sparse Attention (DSA) uses a trainable indexer to select Top-K keys before performing sparse attention. For packed TND long-sequence training, an equal number of tokens does not imply an equal amount of computation: documents excluded by the mask may still occupy physical KV inputs, and auxiliary indexer graphs may remain live for a long time. We optimize the MindFormers/HyperParallel implementation along three boundaries: gradient scheduling, Q-block pairing, and the KV window, which structure the three subsections below.

3.4.1 GRADIENT SCHEDULING: LAYER-WISE INDEXER BACKWARD

During the forward pass, the fused KL operator computes the gradient with respect to the indexer projection output. An explicit backward propagates this gradient to the indexer parameters. The teacher and main-branch inputs are detached from the auxiliary loss. An independent indexer graph can be consumed after each layer. If layers share an indexer graph, the auxiliary gradients are accumulated over the group and propagated once. With main-branch recomputation enabled, the framework retains the inputs needed for early backward and excludes the indexer and its loss from replay. Top-K indices, backward inputs, and shared projections remain live until their consumers finish.

Gradients are still accumulated according to the original gradient-accumulation (GAS) and lossscaling rules, and the optimizer still updates at the end of the step. FSDP, recomputation input saving, and cache release cooperate to keep the early backward correct.

We evaluated layer-wise indexer backward in a separate run from the selective recomputation experiment. Both used the 28.9 s HSDP + Muon baseline. Layer-wise backward reduced step time to 24.5 s (15.2%, Table 10). Scheduling the indexer gradient earlier lets each auxiliary graph be retired as soon as its backward computation finishes.

*Table 10: Effect of layer-wise indexer backward, evaluated against the HSDP + Muon configuration*

![Figure 9](assets/telechat-to-xing4-advancing-frontier-agentic-models-on-domestic-chips-and-framew-9bb31303/figure-03.png)

*Figure 9: Indexer auxiliary-gradient boundaries: main-branch inputs and teacher statistics are isolated, the auxiliary KL loss is backpropagated early, and the optimizer still updates at the end of the step.*

3.4.2 Q-BLOCK PAIRING AND LAYOUT PLANNING

Q-side load balancing is applied at three levels: within a single sequence, across the layers of one replica, and across data-parallel replicas.

Under a causal mask, later query positions can attend to more keys. At a fixed block size, head count, and feature dimension, the work of scanning candidate keys scales approximately with the number of visible query–key pairs. This applies to LightningIndexer before Top-K selection, dense flash attention, and the dense loss. Pairing an early block with a late block balances this component of the workload.

For sparse flash attention and its gradient (SFA/SFAG), Top-K selection bounds the number of keys processed by each query. Kernel time also depends on document boundaries, physical KV length, memory-access patterns, tiling, and gradient initialization and write-back. These effects motivate the use of measured operator costs in dynamic pairing.

Figure 10 illustrates head–tail pairing with eight equal-length blocks whose causal workloads range from 1 to 8. With a contiguous split, the rank loads range from 1 + 2 = 3 to 7 + 8 = 15. Pairing blocks from opposite ends assigns a workload of 9 to each rank while preserving the total. These values count causal work in the example. The placement of the folding and unfolding operations determines the communication needed to realize the pairing.

For a packed multi-document sequence in TND layout, fixed folding partitions the sequence into 2R equal-length query blocks and assigns a head–tail pair to each of the R ranks. Causal positions reset at every document boundary. A block near the end of the sequence can therefore contain queries with few visible keys. The residual imbalance depends on the lengths and positions of the packed documents.

Dynamic pairing estimates cost on the same two-block layout using features such as in-document dense/sparse pair counts, logical KV, and active-document KV, and then pairs light with heavy blocks. It replaces the fixed block ownership only when the predicted peak decreases strictly; otherwise the fixed scheme is kept. Both schemes share the folding execution and gradient-restoration framework. In the network-level implementation of the sparse stage described here, the pairing table decides the selection of local input blocks at the model entry rather than renegotiating P2P communication at every operator or every layer. Inputs, labels, masks, and position ids are selected together, and forward, backward, and recomputation share one immutable plan; non-per-token objectives

![Figure 10](assets/telechat-to-xing4-advancing-frontier-agentic-models-on-domestic-chips-and-framew-9bb31303/figure-04.png)

*Figure 10: Head–tail complementarity of the theoretical causal workload for a single document. Values are abstract units and are not measured SFAG time.*

**TND multi-document sequence split and fixed head-tail folding** **64 tokens, 4 documents (12 / 16 / 12 / 24), 4 ranks, 16 Q tokens per rank**

Documents Doc 1 (12) Doc 2 (16) Doc 3 (12) Doc 4 (24)

Q blocks C0 C1 C2 C3 C4 C5 C6 C7

## Contiguous split

C0

C1

C2

C3

C4

C5

C6

C7

C0 C1 C2 C3 C4 C5 C6 C7

K blocks

Rank 0 Rank 1 Rank 2 Rank 3

**C0** **C1** **C2** **C3** **C4** **C5** **C6** **C7**

Local Q blocks per rank

Effective causal pair count per rank

88

R0

136

R1

104

R2

264

R3

## Head-tail folded split

C0

C1

C2

C3

C4

C5

C6

C7

C0 C1 C2 C3 C4 C5 C6 C7

K blocks

Rank 0 Rank 1 Rank 2 Rank 3

**C0** **C7** **C2** **C5** **C4** **C3** **C6** **C1**

Local Q blocks per rank

Effective causal pair count per rank

R0

R1

R2

R3

Causal masks are applied per document; cross-document attention is masked. Color denotes Q ownership and dashed lines denote document boundaries.

Pair counts are theoretical quantities, not measured SFAG time; fixed global head-tail pairing does not guarantee equal TND load.

*Figure 11: Fixed folding for TND multi-document sequences: causal positions reset at document boundaries, so head–tail complementarity no longer guarantees exactly equal load.*

preserve the original normalization semantics through equivalent weights using the original owner denominators.

Once the pairing is decided, the folded layout must be applied consistently across the network.

The reference operator-boundary folding exchanges or redistributes Q-side tensors at the operator input and immediately unfolds the output after the operator finishes; if Indexer, SFA, and KL each return to the original layout, the same folding boundary is crossed repeatedly. In the sparse stage of this work, folding is planned at the model entry instead: assuming the complete input is already available, the corresponding blocks of input ids, labels, loss mask, and position ids are selected locally to form the folded token ownership before Embedding and the main-branch computation. Subsequent layers and all three DSA operators reuse this ownership; inside an operator

**Dynamic cost-based pairing: peak cost 14 -\> 11 (schematic units, not measured speedup)**

![Figure 12](assets/telechat-to-xing4-advancing-frontier-agentic-models-on-domestic-chips-and-framew-9bb31303/figure-05.png)

*Figure 12: Illustration of dynamic cost-based pairing. 14 →11 is an illustrative cost, not a measured speedup.*

**From operator-boundary folding to network-level folding in the sparse stage**

**Reference: fold at input, unfold immediately after the operator** **This work: decide layout at entry, reuse across layers**

Full input available: joint CP x TP planning Continuous-order hidden / projection for this layer locally selects ids / labels / mask / positions

v v

Embedding -\> folded hidden Indexer: fold -\> LI -\> unfold original position\_ids retained

v v

All layers: Indexer / SFA / KL share block ownership Attention: fold -\> SFA -\> unfold

v v

only split two local Q blocks and select KV

Residual / Norm / MLP / MoE keep the layout KL: fold -\> loss/grad -\> unfold no restoration of continuous order between layers

v v

Next layer after output restoration; backward / replay repeat layout conversion

**Joint input layout example: CP=2, TP=2 (with TP sequence layout enabled)**

CP0: \[C0,C7\], \[C2,C5\]  -\>  TP0 gets \[C0,C7\], TP1 gets \[C2,C5\]

CP1: \[C4,C3\], \[C6,C1\]  -\>  TP0 gets \[C4,C3\], TP1 gets \[C6,C1\]

Existing TP sequence distribution / layout conversion is reused; no extra TP folding exchange.

LM loss / MTP: supervision and mask aligned

no global move of last-layer hidden for loss

Only folding-specific layout conversions are compared; KV AllGather / gradient reduction / necessary TP conversions and FSDP communication are retained. The left column sketches the operator-boundary mechanism discussed in this section; the concrete MindSpeed communication steps follow its source implementation.

*Figure 13: Operator-boundary immediate unfolding versus network-level folding in the sparse stage. Orange marks the extra boundary conversions of the reference path; green marks entry planning and folded-layout reuse. Existing KV/TP/FSDP communication is not removed by this change.*

the two Q blocks are only split locally and the required KV is selected, so Q tail slices are no longer exchanged per operator solely for folding and per-Q outputs are no longer moved back to their original rank.

We plan the CP and TP sequence layouts jointly. Each CP rank arranges its input so that the existing TP sequence distribution assigns complementary Q blocks to its TP ranks. The same layout is reused in backward and recomputation, avoiding a separate round trip for folding high-dimensional activations. KV AllGather, gradient reduction, TP layout conversions, and FSDP collectives still operate on their respective tensors. Positional encoding follows the original position IDs. MTP applies the shift within each folded block, preserving the supervision mask and loss normalization without a global redistribution of the final hidden states.

The network-level layout is used during sparse DSA training with synchronous CP and a single pipeline stage. During dense warm-up, the teacher attention consumes the main branch in its original

## Inter-DP data balancing: reassigning complete micro-batches

Illustration: DP=4, GAS=2, LBS=1; one step contains 8 samples; numbers are estimated costs, not seconds

## Original allocation

**16** **18** DP0 total 34

**10** **12** DP1 total 22

6 8 DP2 total 14

## stable sort

## + SNAKE

5 3 DP3 total 8

Micro 0 Micro 1

## SNAKE candidate

3 **18** DP0 total 21

5 **16** DP1 total 21

6 **12** DP2 total 18

8 **10** DP3 total 18

Micro 0 Micro 1

**Max cumulative DP cost:  34 -\> 21** **Sum of per-micro max cost:  34 -\> 26**

Adopted only when both proxies do not get worse and at least one improves; intra-micro-batch composition and the step sample set stay unchanged. Schematic, not measured speedup; the current step-aware implementation keeps the baseline for a single micro, incomplete windows or cross-epoch cases.

*Figure 14: Scheduling illustration for DP=4 and GAS=2. The two cost proxies change from 34/34 to 21/26; the values are abstract estimated costs, not measured time or speedup.*

token order, so the DSA operators fold their Q inputs within each layer. Figure 13 locates the folding boundary in each scheme.

Folding and dynamic pairing within CP/TP can only adjust Q-block load inside one replica; they cannot remove the workload differences that arise when different DP replicas receive different document combinations. Under TND, even when every sample has the same token count after padding, document lengths, causal scan volumes, and active KV may differ. Inter-DP data balancing estimates cost before model execution from lightweight document-boundary metadata: it can use the dense proxyP

iL2 i, or the DSA cost model to estimate the cost of the heaviest sequence shard in a complete TND micro-batch; for LBS \> 1, scoring uses the full layout with T = LBS × sequence length.

The current step-aware implementation first follows the framework’s native shuffle and data-fetch order to obtain the global sample window of this step, then treats each original micro-batch as an indivisible unit, stably sorts them by estimated cost, and assigns them to DP replicas and micro slots in a SNAKE pattern. A candidate is checked against both the maximum cumulative replica cost mC\[d, m\] and the sum of per-micro-slot maxima P

![Equation 5](assets/telechat-to-xing4-advancing-frontier-agentic-models-on-domestic-chips-and-framew-9bb31303/eq-05.png)

mmaxd C\[d, m\]; it is adopted only when neither proxy gets worse and at least one improves. The global sample set, each DP quota, and the composition inside a micro-batch remain unchanged per step, so re-packing cannot change the local denominators of CE/CP/MTP; prefetching only advances a virtual plan, and the state is committed after successful consumption.

The DP scheduler retains the original assignment when a replica has only one micro-batch, the scheduling window is incomplete, it crosses an epoch boundary, or the estimated cost fails the acceptance criterion. It assigns intact micro-batches across replicas and scores their cost under fixed folding. Within each replica, the CP/TP scheduler selects Q-block pairs using its own cost estimate. Document reordering within a micro-batch is a separate operation. The cost estimates in Figure 14 describe the DP assignment alone.

3.4.3 KV WINDOW: DOCUMENT-AWARE KV COMPACT

With a document-isolated causal mask, a Q block B = \[a, b) only needs the KV from the start d(a) of its first active document up to b, i.e. \[d(a), b), rather than the original \[0, b) prefix. The implementation selects the intersecting chunks according to the physical arrangement of the current forward, trims boundaries, rewrites the Q/K cumulative lengths consistently, and removes empty segments and duplicated trailing padding. Indexer, SFA, and KL share the same coordinates. The backward sums gradients over overlapping intervals, then writes them back into the full KV and restores the saved arrangement so that the existing gradient-communication semantics are preserved.

**Document-aware KV compact: physical input for Q = \[32, 40)**

\[0,12) \[12,28) \[28,40) \[40,64)

AllGather

Original causal prefix

compact KV

Q block

The AllGather still covers the full length; only the local physical KV window is trimmed from \[0, 40) to \[28, 40).

*Figure 15: For Q = \[32, 40), the physical KV is reduced from \[0, 40) to \[28, 40); the AllGather still covers the full length.*

To validate the combined pipeline, companion operator regressions verify document boundaries, Top-K coordinates, overlapping-gradient write-back, and interleaved plans; a weighted combined comparison on 8 devices / 8 layers / 16K with TP2/CP4 ran 8 steps in each configuration, with maximum absolute differences of 0.000530 and 0.000441 for the main loss and MTP loss.

4 POST-TRAINING FRAMEWORK

For reasoning and agentic capability development in Xing 4, we build a unified reinforcement-learning infrastructure. The framework connects task execution, experience collection, reward evaluation, and policy optimization in a common training loop. TeleGym provides the environment interface for heterogeneous task harnesses, while an intermediate server converts their interactions and outcomes into training-ready trajectories. This organization brings mathematical reasoning (Zhao et al., 2025), code generation (Yang et al., 2025b), and multi-turn agent (Bian et al., 2026; Li et al., 2026) tasks into a shared training workflow while preserving task-specific execution and scoring semantics.

The system is organized around two requirements: sustaining training-data production across tasks with different execution lengths, and preserving the relationship between sampled actions, policy versions, and rewards as the model evolves. Disaggregated asynchronous execution combines partial rollout with oversampling to decouple trajectory completion from policy updates. Consistent trajectory records and execution-level reward processing connect this scheduling design to the learning objective. The following sections describe the overall training framework, TeleGym’s execution architecture, and asynchronous rollout and policy optimization.

4.1 OVERALL TRAINING FRAMEWORK

Agentic training must accommodate harnesses with different tool interfaces, software dependencies, and interaction patterns. We organize the framework into three cooperating layers, as illustrated in Figure 16. TeleGym provides a shared execution layer for these harnesses, managing task environments and agent sessions. An intermediate server connects their model requests to the policy service and converts the resulting interactions into training trajectories. Slime coordinates rollout scheduling and policy optimization. Together, these layers connect heterogeneous agent executions to a common reinforcement-learning loop.

For each task, the dispatcher supplies the prompt, workspace inputs, and execution configuration to TeleGym. The selected harness interacts with its environment and accesses SGLang generation through the server’s model API. Code tasks are evaluated through executable tests; general agent tasks support automatic, model-based, or hybrid evaluation of transcripts and workspace artifacts. Mathematical tasks use direct rollout and answer grading.

The server records sampled tokens, behavior-policy log probabilities, and policy versions, and associates these records with task outcomes. It then aligns context and response tokens, constructs generated-token masks, and assembles scored executions into training groups. Request and execution

*Figure 16: TeleGym executes agent tasks, the server converts interactions and outcomes into training groups, and Slime coordinates policy optimization. The dashed path denotes policy synchronization. Direct mathematical rollout is omitted for clarity.*

identities connect model interactions to asynchronously returned scores. These groups enter a shared policy-optimization pipeline, allowing task execution and evaluation to vary without changing the trainer’s input representation.

For multi-turn tasks, one execution may produce several training segments but remains a single independent attempt. Group-relative reward processing therefore operates over executions of the same prompt before propagating the resulting training signal to their constituent segments. This prevents tasks with more model calls from being counted as additional attempts in group statistics. Only acknowledged task outcomes enter group assembly, with missing scores or evaluation failures distinguished from valid unsuccessful attempts.

4.2 TELEGYM: UNIFIED AGENT EXECUTION

Training across heterogeneous agents requires a common way to prepare task environments, run different harnesses, and maintain interactions over multiple turns. We use TeleGym as the execution and orchestration layer between task engines and the underlying model and sandbox services. Figure 17 presents the broader platform architecture through task access, agent orchestration, resource access, and sandbox management. Within this architecture, the RL execution path turns a dispatched task into a managed agent episode, connecting its workspace, harness session, and model interactions throughout execution. This provides a reusable execution substrate for data synthesis, evaluation, and reinforcement learning (Zou et al., 2026; Lv et al., 2026). We describe four aspects relevant to this training workflow below.

**Task-facing execution.** Task engines provide the problem specification, workspace inputs, and runtime configuration, while retaining control over task selection and evaluation. The platform distinguishes batch orchestration, organized around task queues, parallel execution, and monitoring, from interactive orchestration, which provides visual interaction, online debugging, and asynchronous interaction. At the runtime boundary, both use a common episode lifecycle for initialization, execution, continuation, and cleanup. Batch workflows invoke this interface across independent tasks; interactive workflows advance an existing episode through successive actions. This allows task-specific synthesis, evaluation, or RL logic to reuse environment preparation and execution mechanisms without duplicating harness integration.

**Harness-independent orchestration.** TeleGym exposes a common episode interface while allowing each harness to retain its own agent loop and tool semantics. The platform distinguishes black-box

*Figure 17: TeleGym platform architecture. Task engines connect to batch and interaction engines through the orchestration layer, which accommodates black-box and white-box agent adapters. Resource access connects model APIs, environment images, and deployment services to the sandbox layer. OS images, virtualization engines, and hardware pools describe the platform’s integration scope; the RL execution path discussed here uses the common runtime and sandbox interfaces.*

integration of external harnesses from white-box integration of native or custom agents, including TeleAgent. Runtime adapters translate task actions into harness-specific invocations and normalize execution results. This accommodates different agents without requiring the task engine to implement their individual invocation and session protocols. An action may include several model calls and tool interactions, so the interface supports extended agent workflows as well as short executions. Harness adaptation and sandbox adaptation form separate interfaces, allowing either component to be extended without changing the task-facing execution contract.

**Sandbox and session management.** Sandbox adapters separate agent execution from deployment on local, containerized, or remote resources. For each active episode, TeleGym binds a runtime to a sandbox context, prepares workspace files and dependencies, and initializes the required tools. Image and deployment services supply the underlying execution resources, while the adapter exposes common command-execution and file-access operations. TeleGym retains the harness session across successive actions so that multi-turn execution proceeds in the same task context. Workspace artifacts remain accessible for evaluation before environment cleanup. Episode identity connects these operations and artifacts to the originating task, preserving a coherent execution context across model calls and intervening tool use.

**Integration with the training loop.** TeleGym configures each runtime to access the policy through the external model gateway and propagates episode-level association metadata. This connects environment-side execution to the model-side records collected by the server: TeleGym manages the agent session and workspace, while the server constructs the token-level trajectories consumed by the trainer. Keeping these responsibilities separate allows the training pipeline to support different harnesses through a shared data interface. Session continuity is maintained at the episode level; policy publication and interruption of active generation are coordinated by the rollout controller, as described next.

4.3 TASK SYNTHESIS

Data synthesis prepares executable tasks for general and code agents, each combining an instruction, an initial environment, and evaluation criteria. Multiple harnesses participate in both task design and selection: agents operating through different harnesses propose and refine candidate tasks, which are then independently attempted across harnesses. TeleGym provides a common runtime for these executions, linking design feedback and validation outcomes to each candidate task.

**General agents.** General-agent tasks are constructed around representative workflows involving information retrieval, document processing, and tool use. Instructions are paired with relevant files and tool interfaces, with variations in constraints and interaction steps to cover both single-turn and multi-turn scenarios. Feedback from multiple harnesses guides refinement of task instructions, tool requirements, and evaluation criteria. Validation runs start from equivalent task conditions and assess outputs or environment state against shared criteria, using programmatic checks or model-based assessment as appropriate.

**Code agents.** Code-agent tasks are constructed around software projects and programming requirements, including implementation and bug fixing. Agents using multiple harnesses contribute to task formulation and review of the associated tests. Candidate tasks are then attempted independently from the same initial code workspace and dependency configuration. Shared executable tests verify both the requested changes and preservation of existing functionality. These runs expose environment issues and mismatches between task descriptions and tests before selection for training.

Across both categories, task validation and deduplication remove unusable or repetitive examples. Accepted tasks enter the shared rollout pipeline through TeleGym’s execution interface.

4.4 ASYNCHRONOUS TRAINING WITH PARTIAL ROLLOUT

Agentic rollouts vary in both generation length and environment execution time. Tool calls, workspace operations, and reward evaluation can extend a task beyond the completion of other samples dispatched with it. We combine disaggregated asynchronous execution, bounded oversampling, and partial rollout to accommodate this variability. The design separates three boundaries: completion of a task, assembly of a training batch, and publication of an updated policy. A long-running task can therefore span multiple policy updates without requiring all concurrent tasks to finish together.

**Disaggregated execution.** Generation and policy optimization run on separate device pools, with the inference service remaining resident while the trainer updates the policy. The rollout pipeline can prepare subsequent training data during optimization of the current batch. TeleGym manages environment-side execution, the server associates interactions with task outcomes, and the rollout manager supplies eligible groups to the trainer. Optimization starts once enough complete, scored groups are available. This producer–consumer organization allows model generation, tool execution, and reward processing to progress independently of individual optimizer steps. Policy publication remains an explicit coordination point between the training and inference pools.

**Bounded oversampling.** The scheduler authorizes more rollout work than the next training batch requires, providing additional candidates when some tasks finish late or their groups are removed by reward-based filtering. A finite lookahead window limits how far task production can advance beyond training consumption; separate bounds on pending and ready groups constrain unfinished work and accumulated training data. Together, these limits prevent a fast producer or a slow consumer from creating an unbounded backlog. Completed executions are assembled into query groups, and only eligible groups enter the ready buffer. Groups in excess of the current batch remain available for later updates, as illustrated in Figure 18. Retention carries unconsumed data forward; it does not by itself prescribe repeated training on previously consumed groups.

**Policy publication and trajectory continuation.** The policy-publication interval is configurable and need not coincide with every rollout completion. At publication, the controller pauses new model-request admission, interrupts active generation, and waits for model execution to reach a safe synchronization boundary. It then installs the updated weights, advances the policy version, and reopens admission. Weight replacement cannot proceed while old model execution remains active.

*Figure 18: A long trajectory pauses at policy synchronization and resumes under the updated policy. Group A supports an earlier update; surplus groups B and C remain buffered, with B consumed later. Counts and durations are schematic.*

This ordering prevents an uncontrolled weight change within an executing generation segment while allowing the enclosing task to continue across policy versions.

Unfinished trajectories retain their execution identity and progress and resume after synchronization. For a multi-turn agent, this preserves the association between earlier responses, tool interactions, and subsequent model calls under the updated policy. The synchronization boundary concerns model execution rather than completion of the entire agent session, which may still require further environment interaction or evaluation. Partial rollout preserves work in progress: interruption alone neither assigns a terminal reward nor makes an unfinished prefix eligible for training.

**Policy lag and sample eligibility.** Resumed trajectories and buffered groups may contain samples generated by earlier policy versions. Each generated segment retains its sampling-time log probabilities, which provide the behavior-policy probabilities used in importance-ratio computation during optimization. Recomputing probabilities with updated weights does not replace this record. Optional stale-data filtering uses observed policy versions to identify old trajectories and removes the entire query group when a constituent trajectory is rejected, preserving the membership used for group-relative reward processing. This is a trajectory-level heuristic rather than a strict token-wise age bound. These mechanisms address policy lag separately from the scheduling limits that bound outstanding work.

**Checkpoint boundaries.** Checkpointing additionally coordinates the state of data production and consumption. At a save point, the scheduler stops extending the authorized task window and completes the outstanding window before persisting unconsumed groups, data-source progress, execution identities, and version metadata. Model and optimizer state are saved after this data state has been recorded. This differs from routine policy publication, which interrupts and resumes unfinished trajectories. On restart, the saved buffer and cursor preserve the outstanding data stream, while a new execution-generation namespace separates new work from callbacks associated with the previous run.

5 TRAINING CLUSTER PERFORMANCE OPTIMIZATION

Host scheduling is a further source of overhead in large-scale training. In the Xing 4 training infrastructure, host CPUs prepare data, submit device tasks, and coordinate communication, while Ascend accelerators perform most of the numerical computation. Contention for host CPU time delays the execution of ready training threads. When these delays extend beyond the overlap with

other training work, they leave accelerators waiting for work or prolong collective completion on the training step’s critical path. Host resource management therefore complements the device-side optimizations described in Section 3.

We combine CPU affinity with core isolation to limit host-side interference. Fine-grained affinity assigns training threads to CPU subsets according to their execution roles; core isolation separates selected background services and movable interrupt handlers from the training CPU pool. Figure 19 summarizes host-side sources of training delays and the scope of the two optimizations.

## Host contention Delayed execution Training impact

Training threads compete with other threads and background work for CPU time.

Data preparation, task submission, or collective participation is delayed.

## Fine-grained affinity

Delays exposed on the critical path increase device idle time or collective completion time.

Training threads execute within CPU subsets assigned by execution role. **Core isolation** Selected background services and movable interrupt handlers execute

![Figure 19](assets/telechat-to-xing4-advancing-frontier-agentic-models-on-domestic-chips-and-framew-9bb31303/figure-06.png)

*Figure 19: Host CPU contention, training delays, and the scope of fine-grained affinity and core isolation.*

5.1 FINE-GRAINED CPU AFFINITY AND CORE ISOLATION

On each host, let T denote the set of logical CPUs allocated to training. For a configuration with one training process per device, Ti ⊆T denotes the pool assigned to local device i. Fine-grained affinity partitions Ti into disjoint subsets by execution role. MindSpore supports thread-level affinity for its main, runtime, PyNative, and MindData threads (MindSpore Team, n.d.-c; Linux man-pages Project, 2026). The allocation described here uses three groups: PyNative execution; MindData loading and preprocessing; and the main thread together with runtime and training-support threads. Separate subsets limit scheduling competition between these groups. Subset sizing follows the CPU demand of each group, balancing data preparation, execution, and runtime support within the per-device pool.

Core isolation addresses interference from outside the training process. On each host, a separate CPU pool H, disjoint from T, accommodates selected background services, logging, monitoring, and movable interrupt handlers. Task placement controls assign the selected services to H, while IRQ affinity controls direct movable interrupts to that pool. The isolation policy targets these configurable sources of interference, reducing competition for training CPUs while reserving capacity for system work (Kernel Development Community, n.d.). Figure 20 illustrates the separation between rolespecific training subsets and the system pool. CPU identifiers and subset sizes are determined by host topology and workload requirements.

**System pool:** H ∩T = ∅ **Training pool: role subsets of** Ti PyNative execution threads Selected background services MindData loading and preprocessing Logging and monitoring processes Main, runtime, and training-support threads Movable interrupt handlers

![Figure 20](assets/telechat-to-xing4-advancing-frontier-agentic-models-on-domestic-chips-and-framew-9bb31303/figure-07.png)

A separate CPU pool limits interference from selected

*Figure 20: CPU allocation by execution role: thread categories within the per-device training pool and the separate system pool.*

Linux CPU affinity is a per-thread property. A thread executes on online CPUs permitted by both its affinity mask and its effective cgroup cpuset. The cpuset controller also constrains the memory nodes available to its tasks. Host resource allocation accounts for NUMA topology and the relationship between logical CPUs and physical cores: on systems with simultaneous multithreading enabled, sibling logical CPUs share a physical core’s execution resources. CPU affinity governs execution placement, while NUMA memory policy governs memory placement within the allowed nodes (Linux

man-pages Project, 2026; Heo, 2015). These complementary controls define the CPU and memory boundaries of the host configuration.

5.2 TRAINING THROUGHPUT RESULTS

The cluster study uses the 285B pretraining workload with MindSpore HyperParallel on Ascend 910C hardware. Initial validation used a 512-accelerator A3 cluster, followed by deployment on 8,192 accelerators. Table 11 summarizes the relative throughput gains with CPU affinity and core isolation enabled together. At each cluster size, the gain is defined as (Qopt/Qbase −1) × 100%, where Qbase and Qopt denote the pre-optimization and optimized training throughput, respectively. The combined configuration increased throughput by 1–2% at 512 accelerators and by 5–10% at 8,192 accelerators.

*Table 11: Training throughput gains with CPU affinity and core isolation enabled together, relative to the pre-optimization baseline at each cluster size.*

**Deployment** **Ascend 910C accelerators** **Relative throughput gain**

CPU affinity + core isolation 1–2% CPU affinity + core isolation 8,192 5–10%

The combined configuration improves training throughput at both deployment scales. Fine-grained affinity organizes CPU resources within the training process, while core isolation separates selected system work from the training pool. Together, these host resource-management measures complement device-side optimization in the 285B pretraining deployment.

6 CONCLUSION

We have presented the architectural design principles and training infrastructure behind the Xing 4 series on Ascend. The open-sourced 29B model and the larger configuration studied here illustrate how sparse activation, attention, and expert width can be adapted to different parameter budgets. Simulations quantify the cost of long-context attention, and training measurements show how network depth affects throughput.

The pretraining system brings topology-aware hybrid sharding and owner-based Muon execution together with coordinated management of long-sequence workloads and activation memory. CPU affinity and core isolation address host scheduling interference that can propagate through distributed execution. Implemented with MindSpore HyperParallel, these mechanisms align model-state placement, matrix computation, communication, and host resources with the Ascend platform. The large-scale pretraining run documented in this report demonstrates their integration on 8,192 Ascend 910C cards.

We have introduced TeleGym, a unified agent execution platform, and integrated it into the reinforcement-learning infrastructure for the Xing 4 series. Shared execution interfaces and trajectory construction connect task synthesis, environment interaction, and reward evaluation to policy optimization. Disaggregated asynchronous execution, bounded oversampling, and partial rollout accommodate heterogeneous task durations and allow trajectories to continue across policy updates. Sampling-time policy records and execution-level reward grouping retain the correspondence between generated actions and learning signals, supporting a common training workflow for reasoning, coding, and multi-turn agents.

We are now training trillion-parameter models in the Xing 4 series on Ascend. These models use cmHC, which applies geometric contraction to regulate mixing across residual streams (He et al., 2026). At this scale, we continue to study how longer contexts and more complex agent workloads affect training efficiency.

REFERENCES

Yushi Bai, Qian Dong, Ting Jiang, Xin Lv, Zhengxiao Du, Aohan Zeng, et al. Indexcache: Accelerating sparse attention via cross-layer index reuse, 2026. URL `https://arxiv.org/abs/` 2603.12201.

Kai Bian, Haosi Mo, Xuebo Liu, Shuangyong Song, Jing Li, Yongxiang Li, et al. Agentvocab: Structure-aware vocabulary adaptation for efficient llm agents. In *Forty-third International Confer-* *ence on Machine Learning*, 2026.

DeepSeek-AI, Aixin Liu, Bei Feng, Bin Wang, Bingxuan Wang, Bo Liu, et al. Deepseek-v2: A strong, economical, and efficient mixture-of-experts language model, 2024a. URL https: //arxiv.org/abs/2405.04434. arXiv preprint arXiv:2405.04434.

DeepSeek-AI, Aixin Liu, Bei Feng, Bing Xue, Bingxuan Wang, Bochao Wu, et al. Deepseek-v3 technical report, 2024b. URL `https://arxiv.org/abs/2412.19437`. arXiv preprint arXiv:2412.19437.

DeepSeek-AI, Aixin Liu, Aoxue Mei, Bangcai Lin, Bing Xue, Bingxuan Wang, et al. Deepseek-v3.2: Pushing the frontier of open large language models, 2025. URL `https://arxiv.org/abs/` 2512.02556.

DeepSeek-AI, Anyi Xu, Bangcai Lin, Bing Xue, Bingxuan Wang, Bingzheng Xu, et al. DeepSeek-V4: Towards highly efficient million-token context intelligence, 2026. URL `https://arxiv.org/` `abs/2606.19348`. arXiv preprint arXiv:2606.19348.

GLM-5-Team, Aohan Zeng, Xin Lv, Zhenyu Hou, Zhengxiao Du, Qinkai Zheng, et al. GLM-5: from vibe coding to agentic engineering, 2026. URL `https://arxiv.org/abs/2602.15763`. arXiv preprint arXiv:2602.15763.

Haowei He, Ziwen Zhao, Chenshuo Pan, Gang Lin, Zhihao Yang, Chao Wang, et al. cmHC: Balancing stream mixing in hyper-connections via geometric contraction. *arXiv preprint arXiv:2611.27193*, 2026. URL `https://arxiv.org/abs/2611.27193`.

Zhongjiang He, Zihan Wang, Xinzhang Liu, Shixuan Liu, Yitong Yao, Yuyao Huang, et al. Telechat technical report, 2024. URL `https://arxiv.org/abs/2401.03804`. arXiv preprint arXiv:2401.03804.

Tejun Heo. Control group v2. The Linux Kernel Documentation, 2015. URL `https://docs.` `kernel.org/admin-guide/cgroup-v2.html`. Continuously updated documentation. Accessed November 12, 2026.

Wentao Hu, Yanbo Zhai, Xiaohui Hu, Mingkuan Zhao, Xue Liu, Kaidong Yu, et al. Awakening dormant experts: Counterfactual routing to mitigate moe hallucinations. In *Proceedings of the* *64th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers)*, pp. 47257–47271, 2026a.

Wentao Hu, Mingkuan Zhao, Shuangyong Song, Xiaoyan Zhu, Xin Lai, and Jiayin Wang. Mosaic pruning: A hierarchical framework for generalizable pruning of mixture-of-experts models. In *Proceedings of the AAAI Conference on Artificial Intelligence*, volume 40, pp. 21885–21893, 2026b.

Kernel Development Community. CPU isolation. The Linux Kernel Documentation, n.d. URL `https://docs.kernel.org/admin-guide/cpu-isolation.html`. Accessed November 12, 2026.

Kimi Team, Tongtong Bai, Yifan Bai, Yiping Bao, M. C., Jianfeng Cai, et al. Kimi K3: Open frontier intelligence, 2026. URL `https://arxiv.org/abs/2607.24653`. arXiv preprint arXiv:2607.24653.

Dongfang Li, Zhuoen Chen, Bonian Jia, Zixuan Liu, Zhengxuan Lu, Can Deng, et al. Memory-centric continual learning for ai agents. *arXiv preprint arXiv:2610.29357*, 2026.

Linux man-pages Project. sched setaffinity(2): Set and get a thread’s CPU affinity mask. Linux man-pages 6.19, 2026. URL `https://man7.org/linux/man-pages/man2/sched_` setaffinity.2.html. Accessed November 12, 2026.

Jingyuan Liu, Jianlin Su, Xingcheng Yao, Zhejun Jiang, Guokun Lai, Yulun Du, et al. Muon is scalable for LLM training, 2025a. URL `https://arxiv.org/abs/2502.16982`. arXiv preprint arXiv:2502.16982.

Xinzhang Liu, Chao Wang, Zhihao Yang, Zhuo Jiang, Xuncheng Zhao, Haoran Wang, et al. Training report of TeleChat3-MoE, 2025b. URL `https://arxiv.org/abs/2512.24157`. arXiv preprint arXiv:2512.24157.

Haisheng Lv, Zikun Su, Jingbang Liu, Zilu Huang, Xinzhang Liu, Wenmin Deng, et al. Beyond sft-optimality: Cold-start data selection for reinforcement learning via gradient subspace coverage. In *Proceedings of the 2026 Conference on Empirical Methods in Natural Language Processing*, pp. 11769–11789, 2026.

MindSpore Team. HyperParallel: A SuperPod-affinity training acceleration framework. URL `https://github.com/mindspore-ai/` Official software repository, n.d.-a. hyper-parallel. Accessed November 8, 2026.

MindSpore Team. MindSpore. Official software repository, n.d.-b. URL `https://github.com/` mindspore-ai/mindspore. Accessed November 12, 2026.

URL `https://www.` MindSpore Team. msrun launching. MindSpore Tutorials, n.d.-c. `mindspore.cn/tutorials/en/master/parallel/msrun_launcher.html`. Accessed November 12, 2026.

Mo Sun, Yifan Yao, Yanwei Liu, Luobin Liu, Zhenzhang Yang, Kaisheng Wang, et al. HyperParallel- FSDP: Topology-aware fully sharded training with layout-driven muon on Ascend SuperPods. *arXiv preprint arXiv:2609.21594*, 2026. URL `https://arxiv.org/abs/2609.21594`.

Tencent Hunyuan Team, Ao Liu, Botong Zhou, Can Xu, Chayse Zhou, ChenChen Zhang, et al. Hunyuan-A13B technical report, 2026. URL `https://arxiv.org/abs/2609.27284`. arXiv preprint arXiv:2609.27284.

Zihan Wang, Yitong Yao, Li Mengxiang, Zhongjiang He, Chao Wang, Shuangyong Song, et al. Telechat: An open-source billingual large language model. In *Proceedings of the 10th SIGHAN* *Workshop on Chinese Language Processing (SIGHAN-10)*, pp. 10–20, 2024.

Zihan Wang, Xinzhang Liu, Yitong Yao, Chao Wang, Yu Zhao, Zhihao Yang, et al. Technical report of telechat2, telechat2.5 and t1, 2025. URL `https://arxiv.org/abs/2507.18013`. arXiv preprint arXiv:2507.18013.

Zhenda Xie, Yixuan Wei, Huanqi Cao, Chenggang Zhao, Chengqi Deng, Jiashi Li, et al. mHC: URL `https://arxiv.org/abs/2512.` Manifold-constrained hyper-connections, 2026. 24880. arXiv preprint arXiv:2512.24880.

XingChen-AGI. Xing4.0-29B-A4B. Official model card and weights, Hugging Face, 2026. URL

`https://huggingface.co/XingChen-AGI/Xing4.0-29B-A4B`. Accessed November 14, 2026.

Sishi Xiong, Ziyang He, Zhongjiang He, Yu Zhao, Changzai Pan, Jie Zhang, et al. Tablezoomer: a collaborative agent framework for large-scale table question answering. *Vicinagearth*, 2(1):11, 2025.

An Yang, Anfeng Li, Baosong Yang, Beichen Zhang, Binyuan Hui, Bo Zheng, et al. Qwen3 technical report, 2025a. URL `https://arxiv.org/abs/2505.09388`. arXiv preprint arXiv:2505.09388.

Jian Yang, Wei Zhang, Shark Liu, Jiajun Wu, Shawn Guo, Yizhi Li, et al. From code foundation models to agents and applications: A practical guide to code intelligence. *arXiv preprint* *arXiv:2511.18538*, 2025b.

Z.ai. GLM-5.2: Built for long-horizon tasks. Official technical blog, 2026. URL `https://z.ai/` `blog/glm-5.2`.

Wei Zhang, Xiangyuan Guan, Lu Yunhong, Jie Zhang, Shuangyong Song, Xianfu Cheng, et al. *arXiv preprint* Lemur: Log parsing with entropy sampling and chain-of-thought merging. *arXiv:2402.18205*, 2024.

Deji Zhao, Donghong Han, Jia Wu, Zhongjiang He, Bo Ning, Ye Yuan, et al. Enhancing math reasoning ability of large language models via computation logic graphs. *Knowledge-Based* *Systems*, 325:113905, 2025.

Yanli Zhao, Andrew Gu, Rohan Varma, Liang Luo, Chien-Chin Huang, Min Xu, et al. PyTorch FSDP: Experiences on scaling fully sharded data parallel, 2023. URL `https://arxiv.org/` `abs/2304.11277`. arXiv preprint arXiv:2304.11277.

Lexiao Zou, Yitong Yao, Gongwei Chen, Wenmin Deng, Chao Wang, Shuangyong Song, et al. Group structural proximity shapes exploration-exploitation in tool-use reinforcement learning. In *Findings* *of the Association for Computational Linguistics: EMNLP 2026*, pp. 4682–4698, 2026.

A AUTHOR LIST

This work was initiated and led by Xingchen AGI Lab, China Telecom, in collaboration with Huawei and Harbin Institute of Technology (Shenzhen). The complete list of authors is as follows (authors are listed alphabetically by their first name):

Baotian Hu, Bingkai Yang, Boyang Wang, Changzai Pan, Chao Lyu, Chao Wang, Chen Li, Chenshuo Pan, Chenyu Lin, Chenyuan Zhang, Chongming Liu, Dawei Fan, Di Wu, Dong Guo, Dong Li, Dongfang Li, Enlin Liu, Fengkai Li, Fubei Yao, Gang Lin, Han Gao, Hanming Wu, Haowei He, Huapeng Liu, Hua Wang, Huinan Xu, Jiahong Xiong, Jiaxin Peng, Jianxiang Ma, Jianxing Zhuge, Jie Zhang, Ji Xiong, Jinglin Chen, Jingqi Li, Jingxuan Li, Jinhao Li, Jiwang Ye, Junchen Li, Junbiao Li, Junyang Wu, Kaidong Yu, Kaipeng Jia, Kehai Chen, Kuai Li, Laobin Liu, Lei Li, Libo Qin, Lingling Shi, Luwen Pu, Menghao Xu, Mengjiao Bao, Mengqi Chen, Min Zhang, Mingrui Wang, Naying Wang, Peicong Han, Peiming Guo, Pengfei Li, Pengyu Wang, Qiang Feng, Qi Wang, Qingjun Zhu, Qingli Li, Qitai Ding, Qiyi Xie, Quanchao Zhao, Rongbao Han, Rui Xue, Ruiyu Fang, Ruiting Song, Shijie Li, Shiquan Wang, Shuangyong Song, Sishi Xiong, Teng Su, Wankang Bao, Weijie Zhang, Wei Mao, Weiwei Fu, Weiyang Huang, Wenmin Deng, Wenqing Hu, Wujie Zhong, Xi Yu, Xiaohui Hu, Xiaomin Fang, Xiaomeng Huang, Xiaoqiong Shi, Xiaotong Shang, Xiaoyu Li, Xinglei Xu, Xin Jiang, Xin Wang, Xin Zhang, Xinzhang Liu, Xue Liu, Xuefeng Bai, Xuewei He, Yahan Li, Yanhan Zhang, Yanlei Xue, Yanzhang Wu, Yang Yu, Yefan Xiao, Yi Liu, Yin Zhang, Yingyan Li, Yitong Yao, Yixuan Li, Yongqiang Xia, Yongxiang Li, Yinzhou Zhu, Yu Zhao, Yuhao Jiang, Yunpeng Zhang, Yuting Lin, Yuxuan Wu, Yuyao Huang, Yuyi Wang, Zebo Peng, Zhenwu Pei, Zhenxiong Li, Zhao Wang, Zhaoxi Zhang, Zhihao Yang, Zhiqiang Dong, Zhiwei Yan, Zhilong Lu, Zhonghao Guo, Zhongheng Wu, Zhongjiang He, Zhongqiu Li, Zhu Yuan, Zhuoru Jiang, Zhuoyi Wei, Zijia Guo, Zilu Huang, Zhipeng Guo, Zirui Li, Zihan Wang.
