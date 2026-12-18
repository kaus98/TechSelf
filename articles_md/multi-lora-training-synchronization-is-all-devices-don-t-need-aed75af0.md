---
title: "Multi-LoRA Training: Synchronization Is All Devices Don't Need"
source: "Hugging Face Daily & Monthly Papers"
source_id: "huggingface-papers"
category: "paper"
url: "https://arxiv.org/pdf/2612.15016"
author: ""
published: "2026"
fetched_at: "2026-12-17T10:15:03+00:00"
tags: []
---

# Multi-LoRA Training: Synchronization Is All Devices Don't Need

_Original: https://arxiv.org/pdf/2612.15016_

**Nemo Lv**∗, **Rio Yang**∗, **Nolan Ho**, **Steven Chiang**, **Kieran Liu**, **Atlas Zeng**, **Bosong Yang**, **Kaijie Chen**, **Andrew Chen**, **Pony Ma**

Mind Lab ∗Equal contribution

## Abstract

Concurrent LoRA fine-tuning multiplexes many independent tenant jobs over a shared foundation model. When the foundation model spans multiple GPUs, existing multi-LoRA training systems follow two paradigms that both stall on live workloads. *Pipeline parallelism* partitions layers across sequential stages, where heavy vocabulary projection and loss calculation overload the final stage. Streaming requests of varying lengths compound this stage imbalance and leave pipeline bubbles that token scheduling cannot eliminate. *Sharded data parallelism* reconstructs sharded layer weights through collective communication across GPUs. Concurrent LoRA requests vary widely in sequence length, batch size, and arrival timing, so barriers at every layer block fast GPUs behind the slowest peer. During multi-LoRA fine-tuning on a shared model, however, the backbone remains *strictly frozen* and tenant adapters are *mutually independent*. Every GPU can therefore execute training batches without synchronization across GPUs.

We present **MintZero**, an asynchronous multi-LoRA training system that eliminates collective communication across GPUs throughout training. Each GPU fetches sharded base weights directly from peer GPU memory without peer participation and offloads compact adapter gradients to host shared memory after every microbatch. This design decouples adapters from specific GPUs. Any idle GPU can execute any session’s next microbatch while optimizer updates run asynchronously on the host CPU. While preserving step ordering within each session, MintZero balances load online without prior knowledge of future arrivals. The scheduler packs requests of varying lengths into multi-LoRA batches inside bounded GPU queues and migrates queued batches whenever a GPU becomes idle. Across Qwen3.5-9B and Qwen3.8-27B, when running a single session, MintZero reaches 1*.*00×–1*.*06× the throughput of FSDP2, incurring zero degradation on standalone session requests. In concurrent training, MintZero outperforms FSDP2 by up to 1*.*90× when each request contains one sample

per GPU and by up to 5*.*58× when requests contain fewer samples than GPUs. Across both regimes, MintZero achieves 1*.*04×–1*.*45× the throughput of FSDP2 equipped with multi-LoRA batching and asynchronous host optimization. By eliminating the remaining barrier at each optimizer step, MintZero reaches 1*.*08×–1*.*39× the concurrent throughput of ODC adapted to LoRA with overlapped host optimization. Under online request arrivals, MintZero achieves 1*.*19×–1*.*29× the throughput of LoRAFusion with offline MILP scheduling. Under bursty arrivals, MintZero outperforms static GPU binding by 1*.*63×–1*.*67× and sustains 98*.*2% active GPU utilization. z **Date:** November 2026

## 1 Introduction

Post-training has become a continuous cloud service workload (Zhao et al., 2024; Mind Lab, 2026). Low-Rank Adaptation (LoRA) (Hu et al., 2022; Dettmers et al., 2023; Liu et al., 2024) freezes the pretrained backbone and updates compact adapter matrices private to each tenant job. These adapters occupy well under 1% of model memory (Hu et al., 2022) while matching full fine-tuning quality on post-training tasks (Schulman, 2025). Building on this efficiency, cloud fine-tuning platforms (OpenAI, 2024; Fireworks AI, 2024; Alibaba Cloud Model Studio, 2026; Mind Lab, 2026) increasingly host many concurrent LoRA training sessions over shared foundation models. Unlike offline fine-tuning of a single job (Mangrulkar et al., 2022; Zheng et al., 2024a), live concurrent tenant workloads violate static batching Requests arrive continuously with *widely varying, a priori unknown sequence lengths*, and active assumptions. concurrency fluctuates over time. Meanwhile, optimizer updates trigger asynchronously as individual sessions finish accumulating gradients across microbatches.

## (a) Pipeline Parallelism (mLoRA, LoRAFusion)

F1 F2

F3 F4

F1 F2

F3 F4

B1 B2

B3 B4

Stage 0

F1 F2

F3 F4

F1 F2

B1 B2

F3 F4

B3 B4

Stage 1

F1 F2

F3 F4

B1 B2

F1 F2

B3 B4

F3 F4

B1 B2

Stage 2

F1 F2

B1 B2

F3 F4

B3 B4

F1 F2

B1 B2

O1 O2

Stage 3

**(b) Sharded Data Parallelism (FSDP2, ALTO)**

GPU 0

**FB**1

**FB**1

**FB**1

**FB**1

**FB**1

O1

O1

GPU 1

**FB**2

**FB**2

**FB**2

**FB**2

**FB**2

O2

O2

GPU 2

**FB**3

**FB**3

**FB**3

**FB**3

**FB**3

O3

O3

GPU 3

**FB**4

**FB**4

**FB**4

**FB**4

**FB**4

O4

O4

## (c) MintZero (Ours)

**FB**1 **FB**2

**FB**2 **FB**4

**FB**1 **FB**3

**FB**2 **FB**3

**FB**1 **FB**3

**FB**2 **FB**4

**FB**1 **FB**3

**FB**2 **FB**4

GPU 0

**FB**1 **FB**4

**FB**2 **FB**3

**FB**1 **FB**4

**FB**2 **FB**4

**FB**1 **FB**2

**FB**2 **FB**4

**FB**2 **FB**4

GPU 1

**FB**4

**FB**1 **FB**4

**FB**2 **FB**3

**FB**1 **FB**4

**FB**1 **FB**4

**FB**1 **FB**2

**FB**1 **FB**4

**FB**3 **FB**4

**FB**2 **FB**3

GPU 2

**FB**2 **FB**3

**FB**2 **FB**4

**FB**3 **FB**4

**FB**1 **FB**4

**FB**1 **FB**3

**FB**1 **FB**4

**FB**1 **FB**2

**FB**2 **FB**4

GPU 3

B1 B2

F1 F2

B3 B4

F3 F4

B1 B2

B3 B4

O1 O2

O3 O4

B1 B2

B3 B4

F1 F2

F3 F4

B1 B2

B3 B4

O1 O2

O3 O4

B3 B4

F1 F2

F3 F4

B1 B2

B3 B4

O1 O2

O3 O4

F3 F4

B3 B4

F1 F2

B1 B2

F3 F4

B3 B4

O3 O4

Time

**FB**1

**FB**1

**FB**1

**FB**1

**FB**1

O1

O1

O1

**FB**2

**FB**2

**FB**2

**FB**2

**FB**2

O2

O2

O2

**FB**3

**FB**3

**FB**3

**FB**3

**FB**3

O3

O3

O3

**FB**4

**FB**4

**FB**4

**FB**4

**FB**4

O4

O4

O4

Time

**FB**1 **FB**3

**FB**2 **FB**3

**FB**1 **FB**3

**FB**2 **FB**4

**FB**1 **FB**3

**FB**2 **FB**4

**FB**3 **FB**4

**FB**2 **FB**3

**FB**1 **FB**3

**FB**2 **FB**4

**FB**1 **FB**4

**FB**3 **FB**4

**FB**1 **FB**2

**FB**2 **FB**4

**FB**2 **FB**4

**FB**2 **FB**3

**FB**1 **FB**4

**FB**2 **FB**4

**FB**1 **FB**2

**FB**1 **FB**4

**FB**1 **FB**4

**FB**1 **FB**4

**FB**2 **FB**3

**FB**1 **FB**4

**FB**3 **FB**4

**FB**1 **FB**4

**FB**1 **FB**4

**FB**2 **FB**3

**FB**1 **FB**4

**FB**2

**FB**3 **FB**4

**FB**1 **FB**2

**FB**1 **FB**3

**FB**1 **FB**4

**FB**2 **FB**3

**FB**2 **FB**4

**FB**3 **FB**4

**FB**1 **FB**2

**FB**1 **FB**3

**FB**1 **FB**4

CPU Opt O1 O2 O4 O3 O1 O2 O4 O3 O1 O2 O4 O3

**FB**1 Multi-LoRA batch O*s*: Optimizer step All-Gather wait **FB**2

F*s*, B*s*, **FB***s*: Forward / Backward / Fwd+Bwd

Time

**Figure 1 Distributed multi-LoRA training paradigms across four GPUs** (F*𝑠,* B*𝑠,* **FB***𝑠,* O*𝑠*: forward, backward, combined forward and backward, and optimizer step of session *𝑠*). **(a)** Pipeline parallelism couples sequential stages and incurs bubbles from vocabulary projection on the final stage, stage optimizer steps, and step dependencies. **(b)** Sharded data parallelism inserts All-Gather waits within every layer on faster GPUs and pauses GPU compute during synchronous optimizer steps. **(c) MintZero** reads sharded base weights on demand, packs ready samples across sessions into multi-LoRA batches on any free GPU, and updates adapter weights asynchronously on the host CPU.

Existing multi-LoRA systems either target inference serving or inherit coupled execution across GPUs from training a single model. Multi-LoRA *serving* engines (Chen et al., 2024; Sheng et al., 2024; Wu et al., 2024) batch forward passes without weight updates and page KV caches across requests. Training, by contrast, must save or recompute forward activations for backpropagation, accumulate gradients across microbatches, and maintain isolated optimizer states for each session. For distributed *multi-LoRA training*, systems built on pipeline parallelism (Ye et al., 2025; Zhu et al., 2026) partition layers across sequential stages. Heavy vocabulary projection and cross-entropy loss calculation overload the final stage (Yeung et al., 2025) and leave imbalance bubbles that offline token packing cannot eliminate (Zhu et al., 2026). Streaming request arrivals and pipeline flushes at optimizer steps stall stages even further (Figure 1a). In sharded data and hybrid parallelism (Zhao et al., 2023; Yan et al., 2026; Zuo et al., 2026), systems couple GPUs through synchronous collectives at every layer. ALTO (Zuo et al., 2026) places disjoint adapters on individual GPUs to avoid LoRA gradient All-Reduce. Even so, all GPUs still synchronize at FSDP All-Gather barriers during every layer’s forward and backward passes (Figure 1b). ALTO also binds each tenant’s adapter state to a single owning GPU during execution. This fixed ownership strands request bursts on busy GPUs while peer GPUs sit idle.

Training multiple LoRA adapters over a shared model offers two structural properties that decouple execution both within and across GPUs. First, all active sessions share the *exact same frozen backbone*. Each GPU can therefore pack training samples from multiple sessions into shared forward and backward passes over the base weights and compute each session’s low-rank branch through multi-LoRA kernels. Packing samples across sessions amortizes base weight reads and saturates GPU compute units even when individual sessions submit small batches. Second, LoRA weights, gradients, and optimizer moments are *compact and mutually disjoint across sessions*. Concurrent GPUs write to independent gradient buffers and can therefore advance across layers and steps without waiting for peers. When post-training all model parameters, ODC (Wan et al., 2026) replaces FSDP layer collectives with point-to-point parameter server reads (Li et al., 2014), yet ODC retains a barrier at every minibatch to synchronize shared weight

updates. Combining multi-LoRA batching with one-sided communication removes this minibatch barrier as well. GPUs fetch frozen base shards via one-sided reads and accumulate compact adapter gradients asynchronously in host shared memory. This design eliminates *synchronization across GPUs both within layers and at optimizer steps*.

We design and build **MintZero**, an asynchronous multi-LoRA training system that packs ready samples across active sessions into shared multi-LoRA batches (Figure 1c). Each GPU advances batch by batch without waiting for peer GPUs. In Figure 1c, for example, session 1 submits three training samples within one optimizer step. MintZero packs these three samples with ready samples from sessions 2 and 4 into multi-LoRA batches on GPU 0 (**FB**1*,* **FB**2), GPU 1 (**FB**1*,* **FB**4), and GPU 2 (**FB**1*,* **FB**4). Faster GPU 2 and GPU 0 finish first, offload their LoRA gradients to host memory, and immediately start their next batches (**FB**2*,* **FB**3 and **FB**2*,* **FB**4). Once GPU 1 finishes (**FB**1*,* **FB**4), it offloads gradients and starts (**FB**2*,* **FB**3) while the host runs session 1’s optimizer update (O1) on CPU Opt. Throughout O1, all four GPUs continue executing multi-LoRA batches from sessions 2, 3, and 4. Once O1 completes, samples from session 1’s next step join subsequent GPU batches. This paper makes three contributions:

- **Asynchronous multi-LoRA execution (§**3**).** MintZero eliminates collective communication across GPUs throughout multi-LoRA training. Within each packed batch, a GPU fetches remote base weight shards on demand through fused one-sided reads without interrupting peer GPUs. The GPU simultaneously computes concurrent sessions’ low-rank branches via multi-LoRA kernels. Immediately after each batch’s backward pass, the GPU offloads all participating sessions’ LoRA gradients to host shared memory and unpins those sessions’ local adapter cache slots. Any free GPU can then execute subsequent microbatches for those sessions while the host CPU runs optimizer updates asynchronously.

- **Online multi-LoRA scheduling (§**4**).** Because any GPU can execute any session’s microbatch, we design an online scheduler that requires no advance knowledge of future arrivals and enforces step ordering within each session. Naive greedy assignment overloads some GPUs with long sequences while leaving other GPUs idle, and each session must finish every microbatch of a step before updating adapter weights. To balance load online, the scheduler groups ready requests by sequence length into multi-LoRA batches inside bounded GPU queues. Whenever a GPU becomes idle, the scheduler steals unstarted tail batches from busy GPUs.

- **Comprehensive system evaluation (§**5**).** We evaluate MintZero on Qwen3.5-9B and Qwen3.8-27B across 4 and 8 GPUs against synchronous FSDP2, ODC adapted to LoRA, and LoRAFusion. When running a single session, MintZero matches FSDP2 on skewed workloads and reaches 1*.*01×–1*.*06× the throughput of FSDP2 on uniform batches by eliminating collective jitter across layers. Across concurrent workloads, MintZero outperforms FSDP2 by up to 1*.*90× when each request contains one sample per GPU and by up to 5*.*58× when requests contain fewer samples than GPUs. By eliminating synchronous collective waves, MintZero reaches 1*.*04×–1*.*45× the throughput of FSDP2 even when FSDP2 uses multi-LoRA batching and asynchronous host optimization. By removing the remaining barrier at each optimizer step, MintZero further reaches 1*.*08×–1*.*39× the concurrent throughput of ODC adapted to LoRA with overlapped host optimization. Under online request arrivals, MintZero reaches 1*.*19×–1*.*29× the throughput of LoRAFusion (scheduled offline via MILP). Under bursty arrivals, MintZero outperforms static GPU binding by 1*.*63×–1*.*67× and sustains 98*.*2% active GPU utilization over a 23*.*7 min trace.

## 2 Background and Motivation

### 2.1 Distributed Multi-LoRA Fine-Tuning

Multiplexing concurrent LoRA adapters over a shared frozen backbone originated in *inference serving*, where PetS (Zhou et al., 2022), Punica (Chen et al., 2024), and S-LoRA (Sheng et al., 2024) introduced coordinated batching across tasks, segmented GEMMs across adapters, and unified paging to batch forward passes. Moving to distributed *multi-LoRA* *training* introduces fundamentally tighter state and memory constraints. Forward activations saved or recomputed for backpropagation over varying sequence lengths dominate GPU memory. Meanwhile, each session accumulates gradients across microbatches within every optimizer step and updates isolated AdamW moments.

Three representative multi-LoRA training designs illustrate why existing systems remain bound by synchronization across GPUs:

1. **Adapter interleaving over pipelines (mLoRA).** When training a single job across *𝐷*stages and *𝑁*microbatches, *𝐷*−1 GPipe (Huang et al., 2019) incurs a pipeline bubble ratio of *𝑁*+*𝐷*−1. Without splitting minibatches, mLoRA (Ye et al., {︁*𝐷*−*𝐿* 2025) interleaves *𝐿*concurrent LoRA jobs across stages to reduce this bubble ratio to max

*𝐷,* 0 }︁ . This derivation of the bubble bound assumes equal forward duration across all *𝐷*stages and equal backward duration across all *𝐷*stages. Vocabulary projection and loss calculation overload the final stage, and coscheduled microbatches often differ widely in sequence length. Either condition stalls fast stages behind slow stages and brings back pipeline bubbles.

2. **Offline MILP bin packing over pipelines (LoRAFusion).** LoRAFusion (Zhu et al., 2026) shows that variance in sequence length can degrade multi-LoRA throughput by roughly 30%. To mitigate this throughput loss, LoRAFusion pairs adapters that have long training sequences with those that have short ones. The system then solves a Mixed-Integer Linear Program (MILP) in two stages to pack balanced microbatches, merges samples greedily across batches, and runs fused Triton multi-LoRA kernels. LoRAFusion also analyzes FSDP and shows that ranks processing microbatches of varying lengths must synchronize before every layer, so step execution remains bounded by the slowest GPU (Zhu et al., 2026). Even offline, heavy vocabulary projection and cross-entropy loss calculation overload the final stage (Yeung et al., 2025) and leave residual pipeline bubbles beyond the reach of token scheduling (Zhu et al., 2026). Global MILP planning also requires knowing all future requests across the scheduling window ahead of time and breaks down under continuous online arrivals.

3. **Rank-local adapter parallelism over FSDP (ALTO).** LoRA convergence favors small batch sizes for each adapter (Schulman, 2025), and these small batches leave standard FSDP ranks idle or bound by memory bandwidth. ALTO (Zuo et al., 2026) distributes disjoint adapter sets with rank-local parameters and optimizers across ranks. Within each rank, ALTO batches requests from colocated jobs via decoupled grouped GEMMs. This design eliminates redundant adapter HBM reads and LoRA gradient All-Reduce collectives across ranks. Yet all ranks still synchronize at FSDP All-Gather barriers for base weights during every layer’s forward and backward passes. Whenever sequence lengths or batch sizes differ across ranks, fast ranks wait at these barriers. Rank-local adapter ownership also strands online request bursts on busy GPUs even when peer GPUs sit idle (§5.4).

In orthogonal work on post-training all parameters of a single model, ODC (Wan et al., 2026) replaces collective FSDP All-Gather and Reduce-Scatter with independent point-to-point gather and scatter-accumulate operations. This design balances sequence lengths across microbatches within a single job’s minibatch and relaxes synchronization from once per layer to once per minibatch. Because all GPUs update shared model parameters, ODC still enforces a barrier after the final microbatch of every minibatch. When individual LoRA sessions submit small batches, fast GPUs spend much of each step idle at that minibatch barrier (§5.2). Combining one-sided reads of sharded base weights with multi-LoRA batching across sessions removes this remaining step barrier as well. Because the shared backbone remains *strictly frozen* and tenant adapters are *compact and mutually independent*, each GPU can offload adapter gradients to host shared memory without binding any adapter to a fixed GPU.

### 2.2 Synchronization Bottlenecks in Online Workloads

Sharded multi-LoRA training systems encounter two sources of blocking on live concurrent workloads:

**Collective waiting at every layer.** In synchronous sharded data parallelism, every layer’s forward and backward passes require all *𝑊*GPUs to enter a collective All-Gather barrier together. Over fast links, transferring a layer’s weight shards takes far less time than layer computation, so faster GPUs spend most of their measured collective time waiting for slower peers to arrive (Lin et al., 2025a; Wan et al., 2026). Exact attention scales quadratically with sequence length (Dao et al., 2022), and packed sequence shapes vary across requests (Krell et al., 2021; Kundu et al., 2024). When GPUs process short and long sequences concurrently, fast GPUs wait at every layer behind the peer handling the longest sequence. Splitting the backbone across more GPUs widens this straggler gap, so synchronous FSDP throughput can plateau or drop when the GPU count doubles (§5.2).

**Blocking around weight updates and request serialization.** Control operations around weight updates and coarse session locking create a second serialization bottleneck across steps and tenants. First, adapter initialization, optimizer updates, and checkpoint saves touch only compact adapter state and finish much faster than long forward and backward passes, yet queuing these lightweight operations alongside those passes causes head-of-line blocking. A session’s

lightweight optimizer step queued behind a long batch waits far longer than the update itself takes and delays that session’s next step. Second, some engines enforce step order within each session through coarse locks across sessions or the entire runtime. Such coarse locking serializes concurrent requests and leaves available GPUs idle during bursts.

### 2.3 Overview and Design Goals

To eliminate both bottlenecks, MintZero lets each GPU execute training batches independently while the host coordinates adapter state and request assignment. Four design goals guide MintZero:

(**G1**) **One-sided reads of sharded base weights on demand.** MintZero shards the frozen backbone evenly across all *𝑊* GPUs for memory efficiency. Each GPU reads remote shards directly at interconnect speed without interrupting peers.

(**G2**) **Decoupling adapters from GPUs.** The host maintains master adapter weights and optimizer states in shared memory and runs CPU optimizer updates asynchronously. Each GPU caches active adapters in temporary slots and offloads LoRA gradients immediately after every microbatch.

(**G3**) **Online load balancing.** The scheduler packs and balances requests of varying lengths across GPUs online without advance workload knowledge or offline MILP solvers.

(**G4**) **Exact step semantics and lossless execution.** MintZero preserves step ordering within each session, gradient normalization by token count, and synchronous convergence trajectories. When running a single session, MintZero matches or exceeds FSDP throughput.

## 3 Asynchronous Multi-LoRA Execution

Eliminating collectives across GPUs requires clear write ownership for every parameter and gradient buffer so GPUs never contend on shared state. As shown in Figure 2, MintZero separates GPU execution from host state management. GPUs hold only frozen base shards and temporary adapter caches, while each session’s master weights, accumulated gradients, and optimizer states reside in host shared memory.

### 3.1 Base Sharding and Adapter Ownership

Across *𝑆*active training sessions and *𝑊*GPUs, MintZero partitions training state into four classes with disjoint writers (Figure 2):

1. **Read-only base shards** W*𝑟***(symmetric GPU memory).** Each GPU *𝑟*∈{0*, . . . , 𝑊*−1} holds a disjoint 1/*𝑊* shard of the frozen backbone in symmetric GPU memory (NVIDIA Corporation, 2025). This symmetric region maps a local HBM address window across peers for direct remote GPU reads over the interconnect. Because base parameters never mutate, peer GPUs read remote shards asynchronously at arbitrary instants without locks, epochs, or coherence barriers.

2. **Canonical adapter weights and optimizer moments (host shared memory, single writer).** Host shared memory provides *𝑀*cpu slots for active sessions (*𝑆*≤*𝑀*cpu). For each session *𝑠*, one canonical slot stores the adapter master weights Θ*𝑠*= (*𝐴𝑠, 𝐵𝑠*), first and second AdamW moments (*𝑚𝑠, 𝑣𝑠*), and monotonic version counter *𝜈𝑠*. Keeping these canonical states on the host leaves GPU memory completely free of optimizer state.

3. **Disjoint gradient buffers** {*𝐺𝑠,*0*, . . . , 𝐺𝑠,𝑊*−1} **(one buffer per GPU, gradients reduced on the host).** MintZero allocates*𝑊*disjoint gradient buffers for each session upfront in host shared memory to replace collective All-Reduce. GPU *𝑟*accumulates partial LoRA gradients exclusively into *𝐺𝑠,𝑟*. When an optimizer step triggers for session *𝑠*, *𝑟𝐺𝑠,𝑟*) directly in host DRAM. the host sums the gradients in each GPU’s buffer (∑︁

4. **GPU adapter cache (***𝑀***gpu cache slots).** Each GPU maintains a bounded cache of *𝑀*gpu slots for active adapters. Before executing a microbatch for session *𝑠*, GPU *𝑟*checks the cached adapter version for session *𝑠*against *𝜈𝑠*. On a cache miss or version bump, GPU *𝑟*lazily fetches the updated weights from host shared memory. Whenever *𝑆\> 𝑀*gpu and all cache slots are occupied, GPU *𝑟*evicts an unpinned cached adapter to free a slot.

**Figure 2 MintZero state ownership and asynchronous gradient flow.** Compute GPUs (top, rank 0–rank 3) hold disjoint 1/*𝑊* shards of the frozen backbone in symmetric HBM regions mapped across peers and maintain temporary private adapter cache slots in local HBM. Host shared memory (bottom) stores each session’s disjoint gradient buffers (LoRA A–LoRA D denote four active sessions, and each host gradient box represents *𝑊*separate GPU write buffers), while the CPU asynchronously sums gradients and updates master weights and AdamW moments (*𝑚, 𝑣*).

This tiered residency hierarchy (persistent store →*𝑀*cpu host slots →*𝑀*gpu GPU cache slots) parallels tiered adapter caching in multi-LoRA serving systems (Sheng et al., 2024; Mind Lab, 2026) and eliminates duplicate optimizer state across GPUs.

### 3.2 One-Sided Weight Gathering

MintZero shards the frozen backbone evenly across all *𝑊*GPUs to preserve GPU memory for activation checkpoints on long sequences and batching across sessions. Conventional collectives require all *𝑊*GPUs to enter All-Gather in lockstep, so faster GPUs stall whenever peers advance at different speeds. Following ODC’s decoupled gather design (Wan et al., 2026), MintZero places shards in symmetric GPU memory (NVIDIA Corporation, 2025) so each GPU issues one-sided reads directly. Once model loading completes, MintZero allocates one contiguous symmetric memory region on each GPU without separate staging buffers, copies that GPU’s 1/*𝑊*backbone shards into that local region once, and redirects parameter storage pointers in place. This in-place redirection adds zero extra memory footprint and exposes local shards directly to peer reads throughout training. During layer *𝑖*’s execution, each GPU prefetches all remote shards of layer *𝑖*+ 1 on a background communication stream without interrupting target peers. As analyzed in TIDE (Wang et al., 2026), gathering sharded FSDP2 layers exposes two kernel overheads. First, native parameter storage splits each layer into *𝑀*separate tensors on each GPU, fragmenting transfers across peers. Second, overlapping layer *𝑖*+ 1’s prefetch with layer *𝑖*’s execution causes unconstrained communication kernels to contend with layer *𝑖*’s GEMMs for GPU streaming multiprocessors (SMs). Moreover, asynchronous GPUs execute different layers simultaneously and cannot use synchronous multicast. MintZero therefore packs shard offsets across (*𝑊*−1) peers and *𝑀*layer tensors into a cached descriptor table to launch a single one-sided gather kernel per layer. MintZero also caps active communication thread blocks to keep SM contention on par with standard collectives (§5.1).

### 3.3 Asynchronous Host Optimizer

**Immediate gradient offload.** In multi-LoRA training, each microbatch contributes only a partial gradient toward a session’s global batch gradient. Retaining uncommitted gradients in GPU memory until the optimizer step would pin both memory and cache slots, blocking subsequent microbatches or evictions. After every backward pass, for each participating session *𝑠*, GPU *𝑟*offloads that session’s compact LoRA gradient into *𝐺𝑠,𝑟*, clears local gradient state, and *immediately unpins that session’s GPU cache slot*. This offload takes only a small fraction of combined forward and backward execution time (§5.1). Because no uncommitted state remains tied to GPU *𝑟*, the next microbatch of session *𝑠*can execute on *whichever* idle GPU becomes available first. This stateless GPU execution structurally distinguishes MintZero from designs such as ALTO (Zuo et al., 2026) that bind each adapter’s state to a single owning GPU.

**Asynchronous CPU optimizer updates.** In conventional training, gradient reduction and AdamW updates execute on the GPUs, forcing GPUs to pause forward and backward execution until the step finishes. In MintZero, gradients from all GPUs already converge in host shared memory, and LoRA adapters are compact. For each session *𝑠*, both *𝑟𝐺𝑠,𝑟*) and the AdamW update therefore run *entirely on the host CPU* on dedicated background gradient summation (∑︁ threads (Ren et al., 2021). Dedicated host threads likewise handle adapter initialization and checkpoint saves off the GPU path. Compute GPUs never pause for optimizer steps. After finishing a microbatch, each GPU offloads the resulting LoRA gradient and immediately starts the next ready batch while the CPU updates Θ*𝑠*in parallel. To prevent host memory bandwidth contention when multiple sessions finish steps simultaneously, the host bounds the optimizer pool to one or two concurrent worker threads (Appendix B, Table B.2).

### 3.4 Training Correctness and Step Boundaries

MintZero preserves exact forward and backward computation, gradient updates normalized by token count within each session, and synchronous convergence trajectories without synchronization across GPUs. To enforce exact step semantics across asynchronous GPUs and host threads, MintZero maintains a FIFO task queue Q*𝑠*for each session *𝑠*. Within Q*𝑠*, each queued *optimizer update acts as a step boundary for session 𝑠*:

- **Ahead of the optimizer boundary (free concurrency and batch merging).** Every compute task positioned *before* the first pending optimizer step in Q*𝑠*evaluates an unnormalized gradient summed over that task’s tokens against the same adapter version *𝜈𝑠*. At the optimizer boundary, the host normalizes the accumulated gradient once by the step’s total supervised token count. Because gradient addition in host shared memory is associative and commutative, tasks ahead of the boundary can be merged into larger microbatches or executed across any GPUs in arbitrary order. Every valid schedule evaluates the same mathematical step gradient up to hardware summation order (Appendix A).

- **Across the optimizer boundary (strict step isolation).** An optimizer step (or adapter initialization or a checkpoint Each GPU *𝑟*marks a save) executes on the host CPU *if and only if that operation reaches the head of* Q*𝑠*. completed microbatch finished and removes it from Q*𝑠*only after offloading the corresponding LoRA gradients to *𝐺𝑠,𝑟*. Consequently, when an optimizer step reaches the head of Q*𝑠*, GPUs have already finished every microbatch ahead of that boundary and offloaded all corresponding gradients. Any compute task queued *after* that boundary belongs to step *𝜈𝑠*+ 1 and waits in Q*𝑠*until the CPU updates Θ*𝑠*and increments *𝜈𝑠*. Tasks of step *𝜈𝑠*+ 1 therefore dispatch exclusively against the updated weights.

- **Zero blocking across sessions.** Because adapter states are disjoint across sessions, an optimizer boundary in Q*𝑠* gates only session *𝑠*. Session *𝑠*may still be finishing its last microbatch ahead of that boundary or waiting for the CPU to update Θ*𝑠*. Meanwhile, GPUs continue executing packed tasks from other active sessions.

## 4 Online Multi-LoRA Scheduling

Given ready tasks of varying lengths exposed by session queues (§3.4), the scheduler packs those tasks into multi-LoRA batches and assigns those batches across independently advancing GPUs. Pulling ready tasks greedily up to a fixed batch token limit causes severe load imbalance across GPUs. When the ready pool holds a moderate number of tasks, the first free GPU merges every available task into one batch and leaves peer GPUs idle (§5.3). MintZero prevents starvation without barriers across GPUs by combining longest processing time first (LPT) dispatch into bounded GPU queues with tail batch stealing.

### 4.1 Dispatch by Sequence Length and Work Stealing

Under continuous online arrivals with unknown future sequence lengths, MintZero combines proactive dispatch with reactive tail migration across two scheduling phases (Figure 3 and Algorithm 1). Phase 1 packs ready tasks in descending order of sequence length across bounded GPU queues. Phase 2 migrates unstarted tail batches whenever asynchronous execution or bursty arrivals leave a GPU idle. Four mechanisms govern this cycle:

1. **Bounded queue depth per GPU (***𝐷*max**).** Each GPU *𝑟*∈{0*, . . . , 𝑊*−1} holds at most *𝐷*max active and queued batches (*𝑑𝑟*≤*𝐷*max) across its executing slot and staging queue S*𝑟*. Setting the staging capacity to *𝑄*max = max(1*, 𝐷*max −1) lets an idle GPU stage one batch even when *𝐷*max = 1. A dispatch cycle triggers only when at least one GPU has no active or queued batches (min*𝑟𝑑𝑟*= 0). While all GPUs are busy, the scheduler skips

## (a) LPT Dispatch & Batch Packing

## Pending Queue Dispatcher

Batch limit C = 48K, max depth Dmax = 3 (Qmax = 2)

## GPU Batch Queues

**5 ready tasks** **LPT pack** **Slot 1 (Run)** **Slot 2 (Queue)** **Slot 3 (Queue)** **Load**

**a: s1 · 48K**

**R0** **s0 · 84K** **s1 · 36K** **s2 · 28K** 148K

R0 full (skip)

b: s2 · 28K

**pack c+e → 36K**

**R1** **s2 · 72K** **s0 · 32K** **c+e · 36K** **140K**

c: s3 · 24K

**place a → 48K**

**R2** **a · 48K** **48K** free free

d: s4 · 16K

**pack b+d → 44K**

**R3** **b+d · 44K** **s1 · 68K** **s4 · 28K** **140K**

e: s2 · 12K

**(b) Tail Batch Stealing on Idle GPUs** Queue empty & R2 idle (depth = 0): Dispatcher steals R0's last queued batch

## Pending Queue Dispatcher

## GPU Batch Queues

**0 ready tasks** **Tail steal (d=0)** **Slot 1 (Run)** **Slot 2 (Queue)** **Slot 3 (Queue)** **Load**

**R0** **vacated** **s0 · 84K** **s1 · 36K** **120K**

1. R2 idle (d=0)

**2. pop R0 tail**

**R1** **s0 · 32K** **c+e · 36K** 68K free

empty

**R2** **s2 · 28K (R0)** **28K** free free

## 3. R0 → R2 (28K)

no preempt

**R3** **b+d · 44K** **s4 · 28K** 72K free

Vacated by steal Running (Slot 1) Queued Stolen batch Free slot New this round

**Figure 3 Online multi-LoRA scheduling with bounded queue depth** *𝐷*max (R0–R3 denote GPUs 0–3). **(a)** LPT dispatch (*𝐶*= 48K*, 𝐷*max = 3) packs ready tasks into batches up to packing limit *𝐶*and enqueues those batches onto open GPU queues with the lowest total token load. **(b)** Tail stealing for idle GPUs reassigns a donor’s tail queued batch (R0 →R2) without preempting running kernels.

dispatch to avoid lock contention on host shared memory. Each triggered cycle scans only lightweight task metadata across ready queues and refills all GPUs *𝑟*with *𝑑𝑟\< 𝐷*max and |S*𝑟*| *\< 𝑄*max, keeping busy GPUs fed across batch boundaries (Figure 3a).

2. **Batch packing ordered by sequence length.** The scheduler scans active sessions ordered by the arrival time of each session’s head task. For each session *𝑠*, the scheduler collects all undispatched training tasks ahead of the next step boundary (optimizer step, initialization, or checkpoint) into a candidate set U. Within each packing round, the scheduler initializes an empty batch *𝐵𝑟*= ∅(*𝐿𝑟*= 0) under packing limit *𝐶*for each open GPU *𝑟*∈R. It then sorts tasks *𝑢*∈U by descending token length *ℓ*(*𝑢*), breaking ties by session head arrival order. Visiting long sequences first, the scheduler places each feasible task into an open batch *𝐵𝑟*and fills remaining capacity *𝐶*−*𝐿𝑟* with shorter tasks (Figure 3a); an empty batch (*𝐵𝑟*= ∅) also admits a single sequence with *ℓ*(*𝑢*) *\> 𝐶*. Once each populated batch *𝐵𝑟*is enqueued onto S*𝑟*, the scheduler marks every task *𝑢*∈*𝐵𝑟*as dispatched in its session’s queue Q*𝑠*. Subsequent rounds form new batches from U until U = ∅or every GPU *𝑟*reaches its depth bound (*𝑑𝑟*= *𝐷*max or |S*𝑟*| = *𝑄*max).

3. **GPU selection by total token load.** For each open GPU *𝑟*∈R, let *𝐸𝑟*denote the committed token load across its executing and queued batches. When the scheduler places candidate task *𝑢*∈U, an open GPU *𝑟*belongs to the feasible set F if adding *𝑢*respects packing limit *𝐶*(*𝐿𝑟*= 0 ∨*𝐿𝑟*+ *ℓ*(*𝑢*) ≤*𝐶*) and fits within the *𝑀*gpu GPU cache slots (|sessions(*𝐵𝑟*∪{*𝑢*})| ≤*𝑀*gpu). Among feasible GPUs, the scheduler selects *𝑟*∗= arg min*𝑟*∈F(*𝐸𝑟*+ *𝐿𝑟*) with the lowest combined token load, breaking ties by the smallest GPU index *𝑟*. Fetching a compact LoRA adapter from host shared memory on a cache miss or version bump takes only a small fraction of combined forward and backward execution time (§5.1, Table B.1). Prioritizing load balance therefore far outweighs preserving adapter cache affinity.

4. **Stealing queued batches for idle GPUs.** Suppose GPU *𝑟*remains idle (*𝑑𝑟*= 0) after dispatch while at least one donor GPU *𝑣*holds queued work (|S*𝑣*| ≥1 and *𝑑𝑣*≥2). The scheduler selects the donor *𝑣*∗with the largest queued

token load *ℓ*(S*𝑣*), pops the tail batch from S*𝑣*∗, and then pushes that batch onto S*𝑟*(Figure 3b). Donor *𝑣*∗retains active work, running kernels are never interrupted, and exact token conservation holds.

**Algorithm 1** Online Dispatch by Sequence Length and Tail Work Stealing

**Input:** GPUs \[*𝑊*\] = {0*, . . . , 𝑊*−1}; packing limit *𝐶*; cache slots *𝑀*gpu; bounds *𝐷*max, *𝑄*max = max(1*, 𝐷*max−1). **State:** Session queues {Q*𝑠*}; GPU queues {S*𝑟*}, depths {*𝑑𝑟*}, loads {*𝐸𝑟*}; *ℓ*(*𝐵*)=∑︁ *𝑢*∈*𝐵ℓ*(*𝑢*), *ℓ*(S*𝑣*)=∑︁ *𝐵*∈S*𝑣ℓ*(*𝐵*).

1: **if** min*𝑟*∈\[*𝑊*\] *𝑑𝑟\>* 0 **then return**

*⊲Phase 1: LPT batch packing* 2: U ←ReadyTasks({Q*𝑠*}) 3: **while** U ≠∅**do** R ←{ *𝑟*∈\[*𝑊*\] : *𝑑𝑟\< 𝐷*max ∧|S*𝑟*| *\< 𝑄*max } 4: **if** R = ∅**then break** 5: *𝐵𝑟*←∅*, 𝐿𝑟*←0 for all *𝑟*∈R 6: **for** *𝑢*in SortDesc(U*, ℓ*) **do** 7: F ←{ *𝑟*∈R : (*𝐿𝑟*= 0 ∨*𝐿𝑟*+ *ℓ*(*𝑢*) ≤*𝐶*) ∧|sessions(*𝐵𝑟*∪{*𝑢*})| ≤*𝑀*gpu } 8: **if** F ≠∅**then** 9: *𝑟*∗←arg min*𝑟*∈F(*𝐸𝑟*+ *𝐿𝑟*) 10: *𝐵𝑟*∗←*𝐵𝑟*∗∪{*𝑢*}; *𝐿𝑟*∗←*𝐿𝑟*∗+ *ℓ*(*𝑢*); U ←U \\ {*𝑢*} 11:

**if** *𝐵𝑟*= ∅for all *𝑟*∈R **then break** 12:

**for** *𝑟*∈R with *𝐵𝑟*≠∅**do** 13: PushTail(S*𝑟, 𝐵𝑟*); MarkDispatched({Q*𝑠*}*, 𝐵𝑟*); *𝑑𝑟*←*𝑑𝑟*+ 1; *𝐸𝑟*←*𝐸𝑟*+ *𝐿𝑟* 14:

*⊲Phase 2: Tail work stealing* 15: **while** ∃*𝑟*∈\[*𝑊*\] with *𝑑𝑟*= 0 ∧(V ←{ *𝑣*∈\[*𝑊*\] : |S*𝑣*| ≥1*, 𝑑𝑣*≥2 }) ≠∅**do** *𝑣*∗←arg max*𝑣*∈V *ℓ*(S*𝑣*); *𝐵*←PopTail(S*𝑣*∗); PushTail(S*𝑟, 𝐵*) 16: *𝑑𝑣*∗←*𝑑𝑣*∗−1*, 𝑑𝑟*←*𝑑𝑟*+ 1; *𝐸𝑣*∗←*𝐸𝑣*∗−*ℓ*(*𝐵*)*, 𝐸𝑟*←*𝐸𝑟*+ *ℓ*(*𝐵*) 17:

### 4.2 Sequence Packing Across Sessions

MintZero concatenates tokens from multiple sessions into a single flat microbatch sequence without padding. Cumulative sequence boundaries isolate attention within each individual sample, while all packed tokens share dense backbone projections across the batch. In every hidden layer, indexed multi-LoRA kernels route each token to its session’s cached adapter among the *𝑀*gpu GPU cache slots. The output head then groups tokens by session for fused vocabulary projection and cross-entropy loss calculation. During backpropagation, differentiating the unnormalized loss sum produces an independent LoRA gradient for each participating session *𝑠*in the microbatch. For each participating session *𝑠*, GPU *𝑟*then offloads that session’s gradient into *𝐺𝑠,𝑟*and records its supervised token count in host shared memory (§3.4).

## 5 Evaluation

All experiments run on a single server with eight NVIDIA H20 GPUs connected over NVLink. We evaluate **Qwen3.5-** **9B** (Qwen Team, 2026a) and **Qwen3.8-27B** (Qwen Team, 2026b) across *𝑆*concurrent sessions, where each training request submits *𝐾*sequence samples toward a session’s optimizer step. Across all runs, we shard the frozen backbone evenly across all *𝑊*GPUs, enable activation checkpointing, and apply LoRA (rank *𝑟*= 32, unless swept) to linear projection modules. Unless ablated, MintZero bounds GPU queue depth at *𝐷*max = 3 and runs at most two concurrent host optimizer threads. For each workload, we report end-to-end cluster *throughput* (total processed tokens divided by makespan), *job completion time* (JCT, elapsed time until a session finishes its submitted work), *active GPU utilization* (mean GPU share of makespan spent executing batches), and execution phase breakdowns.

We compare MintZero against four baseline families. First, an optimized synchronous **FSDP2** (Zhao et al., 2023) baseline runs on the same execution stack, reaching 1*.*08×–1*.*63× the throughput of stock PyTorch FSDP2 with PEFT at *𝐾*= *𝑊*. Within this family, **Packed FSDP2** adds MintZero’s LPT batch packing across sessions and asynchronous host optimizer while keeping layer collectives. Second, **ODC** (Wan et al., 2026) adapted to LoRA replaces layer collectives with one-sided gathers while synchronizing GPUs at every session step (**ODC Step**) or across concurrent sessions at round boundaries (**ODC Epoch**). We also evaluate **ODC (LoRA UB)**, an idealized offline baseline that merges consecutive requests per step ahead of time. Third, **LoRAFusion** (Zhu et al., 2026) executes multi-LoRA training under pipeline parallelism with offline MILP scheduling and fused Triton kernels. Fourth, to isolate rank-local adapter

ownership as in ALTO (Zuo et al., 2026) without framework differences, we implement **Static Binding** on our shared engine (§5.4). Workloads cover SFT corpora with varying sequence lengths (*𝐿*max = 16K to 128K), LoRAFusion’s Mixed summarization benchmark, and bursty online arrival streams. Appendix A verifies bitwise initial loss parity and matching convergence trajectories over 60 optimizer steps (Pearson correlation of 0*.*99993).

### 5.1 One-Sided Gather and Offload

**One-sided gather microbenchmark.** We first benchmark our fused one-sided gather (§3.2) on layer parameter groups of 714 MiB per GPU (20 parameter shards per GPU) across 4 and 8 GPUs, copying local shards so all primitives transfer identical byte volumes (Figure 4a). When all GPUs pull simultaneously, issuing separate CUDA IPC reads across 20 individual parameter shards reaches only 240*.*1 GB/s on 4 GPUs and 197*.*8 GB/s on 8 GPUs. Preserving native parameter tensor layouts without extra staging buffers, MintZero’s fused one-sided gather raises simultaneous pull bandwidth to 313*.*8–324*.*4 GB/s. When overlapped with eight consecutive MLP GEMMs (41*.*2–41*.*5 ms), separate IPC reads require 45*.*5–59*.*2 ms of gather time (1*.*9×–2*.*6× MintZero’s fused gather time). When asynchronous GPUs pull at staggered instants, direct one-sided reads avoid both simultaneous peer link contention and multihop ring forwarding. Staggered reads reach **351.1–364.8 GB/s**, exceeding synchronous Ring All-Gather (336*.*5–355*.*6 GB/s) by 2*.*6%–4*.*4%, while concurrent GEMM slowdown matches Ring All-Gather (1*.*064× vs. 1*.*060× on 4 GPUs; 1*.*116× vs. 1*.*118× on 8 GPUs).

## (a) Layer Gather Bandwidth

## (b) Gradient Offload vs. Rank

CUDA IPC (20 shards) Ring All-Gather

MintZero (Simultaneous) MintZero (Staggered)

r = 16 r = 32 r = 64

2.0

400

1.5

1.0

0.5

0.0

Qwen3.5-9B (16K)

4 GPUs (714 MiB/GPU) 8 GPUs (714 MiB/GPU)

## (c) Gradient Offload vs. Length

Qwen3.5-9B Qwen3.8-27B

1.5

1.0

0.5

0.0

16K 32K 64K

Qwen3.8-27B (16K)

Sequence Length (r = 32)

**Figure 4 Data plane microbenchmarks across** 4 **and** 8 **GPUs. (a)** Layer gather bus bandwidth (714 MiB per GPU, 20 shards). **(b)** LoRA gradient offload share of combined forward and backward time across LoRA ranks *𝑟*∈{16*,* 32*,* 64} at 16K (4 GPUs). **(c)** LoRA gradient offload share across sequence lengths 16K–64K at LoRA rank *𝑟*=32 (4 GPUs).

**Gradient offload across LoRA ranks and sequence lengths.** We next measure LoRA gradient offload overhead across LoRA ranks *𝑟*∈{16*,* 32*,* 64} (180 MB to 1*,*842 MB of adapter gradients) and sequence lengths up to 128K (Figure 4b–c and Table B.1). Even at the shortest 16K sequence length where forward and backward compute is briefest (Figure 4b), offloading gradients to host shared memory takes only 1*.*04%–1*.*84% of combined forward and backward time on Qwen3.5-9B and 0*.*79%–1*.*90% on Qwen3.8-27B across *𝑟*∈{16*,* 32*,* 64}. Adapter gradient volume is independent of sequence length, so longer sequences amortize this fixed offload cost (Figure 4c). At LoRA rank *𝑟*= 32, scaling sequence length across 16K, 32K, and 64K lowers the offload share from 1*.*37% to 0*.*63% and 0*.*25% on Qwen3.5-9B, and from 0*.*93% to 0*.*44% and 0*.*16% on Qwen3.8-27B (reaching **0.09%** at 128K). Across all configurations, asynchronous host optimization simultaneously removes 0*.*32–1*.*66 s of GPU gradient reduction and AdamW updates (0*.*39–1*.*21 s at *𝑟*= 32) from the GPU critical path.

**Uniform batch throughput and exposed communication time.** To verify that replacing collectives and offloading LoRA gradients incur zero end-to-end penalty without sequence skew, we run a single session with identical sequence lengths across all GPUs (*𝑆*= 1*, 𝐾*= *𝑊*; Table 1 and Table B.1). Across Qwen3.5-9B and Qwen3.8-27B on 4 and 8 GPUs (16K–64K tokens), MintZero reaches **1.01**×**–1.06**× the throughput of synchronous FSDP2 (1*.*06× at 32K on 8 GPUs). Lightweight entry hooks placed before each layer’s weight gather and forward pass measure exposed communication time on the compute stream (Table 1, right). In MintZero, exposed communication time reflects only reads of the first layer before computation begins and local view setup with zero peer waiting. Exposed communication time therefore stays flat from 16K to 64K at *𝑊*=8 (46*.*0 →47*.*4 ms on Qwen3.5-9B; 234*.*9 →234*.*7 ms on Qwen3.8- 27B) and from 16K to 128K on Qwen3.8-27B at *𝑊*=4 (140*.*7 →144*.*4 ms). In FSDP2, cumulative collective barrier

**Table 1** End-to-end throughput (tok/s) and exposed communication time in the forward pass (ms) for a single session on uniform sequence batches (*𝑆*= 1 session, *𝐾*= *𝑊*samples per request across *𝑊*GPUs, LoRA rank *𝑟*= 32).

## End-to-End Throughput (tok/s)

## Exposed Communication (ms)

**GPUs (**W ) **Model** **Seq. Len.** **FSDP2** **MintZero** **Speedup** **FSDP2** **MintZero** **Reduction**

31*.*7% **1.03**× 16K **6,852.4** **43.2** Qwen3.5-9B 6,679.0 63.2 42*.*5% **1.05**× 16K **12,656.0** **46.0** 12,054.6 80.0 **1.05**× 64K **12,055.6** **47.4** **73.9%** 11,455.0 181.9

29*.*4% **1.01**× 16K **2,274.8** **140.7** Qwen3.8-27B 2,261.2 199.3 17*.*9% **1.05**× 16K **4,455.8** **234.9** 4,263.8 286.1 **1.03**× 64K **4,029.0** **234.7** **63.0%** 3,921.9 634.1

jitter across decoder layers inflates exposed communication time to 2*.*2×–3*.*3× its 16K duration across the same three settings (80*.*0 →181*.*9 ms, 286*.*1 →634*.*1 ms, and 199*.*3 →658*.*6 ms). At 64K–128K, MintZero reduces exposed communication time in the forward pass by **63.0%–78.1%** relative to FSDP2.

### 5.2 End-to-End Multi-LoRA Throughput

Table 2 evaluates MintZero across model sizes, GPU counts *𝑊*, concurrent **Scaling against synchronous FSDP2.** sessions *𝑆*, and request sizes *𝐾*(full concurrency and sequence length sweeps and stock PyTorch FSDP2 validation in Table B.5). FSDP2 executes one session request at a time across all *𝑊*GPUs via Ring All-Gather at every layer and All-Reduce at step boundaries. A preallocated adapter pool in GPU memory enables this baseline to reach 1*.*08×–1*.*63× the throughput of stock PyTorch FSDP2 with PEFT at *𝐾*= *𝑊*. When running a single session on skewed sequence lengths (*𝑆*= 1), MintZero matches FSDP2 at *𝐾*= *𝑊*(1*.*00×–1*.*02×; up to 1*.*04× at *𝐾*= 2). When each request contains one sample per GPU (*𝐾*= *𝑊*), eliminating layer barriers and overlapping CPU updates raise speedup at *𝑆*= 16 to 1*.*62×–1*.*63× on 4 GPUs and **1.85**×**–1.90**× on 8 GPUs (1*.*88×–2*.*51× over stock PyTorch FSDP2 at *𝑆*= 8). Doubling *𝑊*from 4 to 8 GPUs at *𝑆*= 16*, 𝐾*= *𝑊*scales MintZero’s throughput linearly by 1*.*94×–2*.*02× (1*.*88×–2*.*02× for *𝑆*≥8). When all 16 sessions submit simultaneously at *𝑡*= 0 (*𝐾*= *𝑊*), sequential FSDP2 finishes early queued sessions one by one (yielding a mean JCT near half its makespan, hence the 0*.*94×–0*.*95× mean JCT ratio on Qwen3.8-27B). By advancing all 16 sessions concurrently, MintZero reduces 95th percentile session completion time and overall makespan by a factor of 1*.*62×–1*.*90× across both models.

When requests contain fewer samples than GPUs (*𝐾\< 𝑊*), FSDP2 leaves *𝑊*−*𝐾*ranks without distinct samples while still running collectives across all *𝑊*GPUs. Under this workload regime, MintZero packs samples across sessions to reach speedups of up to **5.58**× on Qwen3.5-9B and up to 5*.*04× on Qwen3.8-27B (4*.*44×–4*.*62× over stock PyTorch FSDP2 at *𝑆*= 16). Packing across sessions also reduces mean session completion time by a factor of up to 4*.*89× (4*.*71× on Qwen3.8-27B) and sustains 2*.*13×–2*.*51× throughput speedups across *𝐿*max = 16K–128K at *𝑊*= 4*, 𝑆*= 8*, 𝐾*= 2. To isolate the cost of synchronous collective waves from batching and host optimization, we evaluate **Packed FSDP2** (Table 3a), which equips synchronous FSDP2 with MintZero’s LPT batch packing across sessions and asynchronous host optimizer. Even with identical multi-LoRA batching and asynchronous host updates, Packed FSDP2’s collective waves stall faster GPUs behind the longest packed batch in each wave. MintZero outperforms Packed FSDP2 by **1.04**×– **1.45**× (+3*.*8% to +4*.*7% at *𝐾*= *𝑊*, +7*.*5% to +10*.*9% on 4 GPUs at *𝐾*= 2, and **+44.7%** at 12*,*449 vs. 8*,*604 tok/s on 8 GPUs with Qwen3.5-9B at *𝑆*= 16*, 𝐾*= 2).

**Eliminating step and epoch barriers beyond ODC.** We next evaluate the impact of retaining ODC’s synchronization barriers under LoRA workloads (Table 3b and Table B.3). First, we run official ODC CUDA IPC with PEFT LoRA on Qwen3.5-9B (4 GPUs, LoRA rank *𝑟*= 32, with empirically calibrated microbatch load balancing; Table B.3a). On uniform 16K sequences, ODC matches FSDP2 (1*.*002×, 7*,*991 vs. 7*,*973 tok/s). With 4 microbatches per GPU per step under skewed lengths, ODC reaches 1*.*182×–1*.*399× speedups while leaving 0*.*76–1*.*64 s of maximum tail wait (3*.*3%– 4*.*7% cluster barrier idle time). When a session submits 1 microbatch per GPU per step (\[16K/32K*,* 4K*,* 4K*,* 4K\]), fast GPUs experience maximum waits of 6*.*23 s and 16*.*08 s at the minibatch barrier (56*.*9%–66*.*8% cluster barrier idle time). These barrier stalls collapse ODC’s speedup to 1*.*0005× on Qwen3.5-9B and 1*.*001×–1*.*005× on Qwen3-1.7B (Qwen Team, 2025) (61*.*8%–70*.*5% barrier idle time). Second, we evaluate ODC on our shared execution stack (Table 3b). **ODC Step** overlaps host optimizer updates across consecutive sessions while retaining step barriers within each session. Across all five configurations, MintZero outperforms ODC Step by **1.08**×**–1.39**×: gains reach +39*.*3% at *𝐾*= 2 on Qwen3.5-9B across 4 GPUs, +16*.*5% at *𝐾*= 8 on Qwen3.5-9B across 8 GPUs, +8*.*6% at *𝐾*= 4 on Qwen3.5-9B across 4 GPUs, and +7*.*7% on Qwen3.8-27B across 4 and 8 GPUs. **ODC Epoch** packs microbatches across sessions

**Table 2** End-to-end cluster throughput (tok/s) and mean session completion time speedup (**JCT Ratio**: FSDP2 mean JCT divided by MintZero mean JCT) against synchronous FSDP2 at LoRA rank *𝑟*= 32, *𝐿*max = 64K (*𝑊*: GPUs, *𝑆*: concurrent sessions, *𝐾*: samples per request).

**Qwen3.5-9B** **Qwen3.8-27B**

![Equation 1](assets/multi-lora-training-synchronization-is-all-devices-don-t-need-aed75af0/eq-01.png)

**FSDP2** **MintZero** **Speedup** **JCT Ratio** **FSDP2** **MintZero** **Speedup** **JCT Ratio**

1.02× 1.00× **1.02**× **1.00**× **2,718** 2,672 1.02× 1.02× **1.02**× **1.02**× **4,239** **1,296** 4,166 1,271

1.40× 1.19× **1.54**× **1.51**× **6,481** **2,169** 4,213 1,435 1.26× 0.94× **1.63**× **1.62**× **6,810** **2,156** 4,183 1,327 1.31× 1.38× **1.69**× **1.78**× **12,193** **4,342** 7,212 2,439 1.47× 0.95× **1.90**× **1.85**× **13,235** **4,350** 6,975 2,349

2.54× 2.08× **2.36**× **2.35**× **5,710** **1,885** 2,421 2.21× 2.04× **2.75**× **2.74**× **6,279** **1,990** 2,287 2.40× 1.98× **2.90**× **2.72**× **6,744** **2,073** 2,322 2.73× 2.56× **2.78**× **2.64**× **11,098** **3,623** 3,997 1,374 4.50× 3.70× **2.73**× **2.57**× **6,353** **1,974** 2,331 **4.94**× **4.89**× **5.04**× **4.71**× **10,909** **3,709** 2,208 4.55× 3.68× **5.58**× **4.93**× **12,194** **3,462** 2,187

**Table 3** Concurrent multi-LoRA comparisons across distributed training paradigms at LoRA rank *𝑟*= 32 (*𝑊*: GPUs, *𝑆*: concurrent sessions, *𝐾*: samples per request; separate benchmark suites use distinct request counts per session). **(a)** Collective wave isolation against **Packed FSDP2** (*𝐿*max = 64K). **(b)** Step and epoch barrier isolation against **ODC Step** (overlapping host optimization across consecutive sessions) and **ODC Epoch** (synchronizing sessions at each round boundary; *𝐿*max = 64K, 4 requests across 2 steps per session on Qwen3.5-9B, 2 requests in 1 step on Qwen3.8-27B). **(c)** Pipeline parallelism comparison against **LoRAFusion** on Qwen3.8-27B (max sequence length cap = 4*,*096, Mixed summarization).

**(a) Collective Wave Isolation Against Packed FSDP2 (***𝐿*max = 64**K)**

![Equation 2](assets/multi-lora-training-synchronization-is-all-devices-don-t-need-aed75af0/eq-02.png)

**Model** **Packed FSDP2 (tok/s)** **MintZero (tok/s)** **Speedup**

**1.04**× (+3*.*8%) **6,823.8** Qwen3.5-9B 6,571.5 **1.08**× (+7*.*5%) **6,264.7** 5,825.9 **1.05**× (+4*.*7%) **13,278.7** 12,679.7 **1.45**× (**+44.7%**) **12,449.3** 8,603.8 **1.04**× (+4*.*3%) **2,238.8** Qwen3.8-27B 2,146.7 **1.11**× (+10*.*9%) **2,135.3** 1,924.9

**(b) Step and Epoch Barrier Isolation Against ODC on LoRA (***𝐿*max = 64**K, Overlapped Host Optimizer)**

## Throughput (tok/s)

![Equation 3](assets/multi-lora-training-synchronization-is-all-devices-don-t-need-aed75af0/eq-03.png)

## Model ODC Step ODC Epoch

## Speedup over Baseline

## MintZero ODC Step ODC Epoch

**1.09**× (+8*.*6%) **1.11**× (+11*.*3%) **6,970.9** Qwen3.5-9B 6,419.9 6,262.3 **1.39**× (+39*.*3%) **1.10**× (+9*.*5%) **6,417.7** 4,606.0 5,859.9 **1.17**× (+16*.*5%) **1.09**× (+8*.*7%) **13,740.0** 11,793.5 12,635.9 **1.08**× (+7*.*7%) **1.09**× (+9*.*1%) **2,181.9** Qwen3.8-27B 2,025.7 2,000.5 **1.08**× (+7*.*7%) 0.99× (−1*.*2%) **4,397.2** 4,033.0 4,342.6

**(c) Pipeline Parallelism Comparison Against LoRAFusion on Qwen3.8-27B (cap** = 4*,*096)

## Optimizer Steps Total Time (s)

## Throughput (tok/s)

**GPUs (**W ) **Adapters (**S) **LoRAFusion** **MintZero** **LoRAFusion** **MintZero** **LoRAFusion** **MintZero** **Speedup**

**1.29**× (+28*.*8%) **965.8** **1,775.2** 1,244.4 1,377.8 **1.19**× (+18*.*7%) **573.0** **2,992.3** 679.9 2,521.9 **1.22**× (+21*.*5%) **550.6** **3,114.1** 693.6 2,562.0

within each round and drains pending optimizer updates before the next epoch. Across all three Qwen3.5-9B runs (4 requests across 2 steps per session) and on Qwen3.8-27B across 4 GPUs (2 requests in 1 step), MintZero outperforms ODC Epoch by **1.09**×**–1.11**× (+8*.*7% to +11*.*3%). On Qwen3.8-27B across 8 GPUs (2 rounds in 1 step), each round already exposes 64 samples (8 per GPU) across all 8 sessions, giving LPT ample granularity to balance all GPUs so both systems reach parity (4*,*343 vs. 4*,*397 tok/s). MintZero also outperforms the idealized offline upper bound **ODC** **(LoRA UB)** (which merges two requests per step offline; Table B.3b) by +14*.*5% to +21*.*1% at *𝑆*= 8*, 𝐾*= *𝑊*(+11*.*1% at *𝐾*= 2 and +1*.*0% to +5*.*4% at 4 microbatches per GPU).

**Comparison with pipeline parallelism.** We evaluate MintZero against **LoRAFusion** (Zhu et al., 2026) on Qwen3.8- 27B (LoRA rank *𝑟*= 32) using LoRAFusion’s Mixed summarization benchmark (1*,*600 samples, 1*.*71M dataset tokens

across XSum, CNN/DailyMail, and WikiSum; Table 3c). As detailed in Table B.4, both systems use LoRAFusion’s short sequence budget (cap = 4*,*096, global batch size 16) and identical target linear layers. LoRAFusion runs precomputed offline MILP schedules (solver time excluded) and fused Triton multi-LoRA kernels (23*,*300 calls at 8 GPUs and 8 adapters). With 8 adapters (200 samples per adapter), LoRAFusion’s offline MILP grouping schedules 1*,*776*,*928 packed tokens across 96 global steps to satisfy its minimum microbatch stage balancing constraint, whereas MintZero dispatches the exact 1*,*714*,*516 dataset tokens online across 104 session steps (8× ⌈200/16⌉). We divide each system’s processed tokens by its run duration. Without advance knowledge of future requests, MintZero dispatches arriving requests online and outperforms LoRAFusion across all settings. With 4 adapters, MintZero achieves **1.29**× the throughput of LoRAFusion on 4 GPUs (1*,*775 vs. 1*,*378 tok/s) and **1.19**× on 8 GPUs (2*,*992 vs. 2*,*522 tok/s); with 8 adapters on 8 GPUs, MintZero reaches **1.22**× the throughput (3*,*114 vs. 2*,*562 tok/s) and a 1*.*26× makespan speedup. Asynchronous sharded data parallelism across GPUs avoids pipeline step flushes and eliminates final stage bottlenecks from vocabulary projection and cross-entropy loss (Yeung et al., 2025; Zhu et al., 2026). Raising adapter concurrency from 4 to 8 on 8 GPUs further widens MintZero’s lead from 1*.*19× to 1*.*22×.

### 5.3 Online Scheduler Breakdown

**Online Scheduler Breakdown (Qwen3.5-9B, 4 GPUs, S = 8, K = 3)**

74.0% (+6.5%)

69.4% util.

Greedy +LPT (D = 1) max

**85.5%** **(+22.6%)**

**85.4%** **(+22.0%)**

84.8% (+20.5%)

+Queue (D = 2) max

+Queue (D = 3) max

+Steal (D = 3) max

**Figure 5 Stepwise online scheduler breakdown on Qwen3.5-9B** (4 GPUs, LoRA rank *𝑟*=32, *𝑆*=8, *𝐾*=3, *𝐿*max=64K, 1*.*58M tokens; active GPU utilization and throughput gain over greedy pulling shown above bars).

We ablate each scheduler mechanism on Qwen3.5-9B while holding the asynchronous data plane fixed (4 GPUs, *𝑆*= 8, *𝐾*= 3, *𝐿*max = 64K, 1*.*58M tokens; Figure 5). Under greedy pulling, the first free GPU absorbs available tasks and leaves peer GPUs short of packable work. Cluster throughput reaches 5*,*211 tok/s at 69*.*4% active GPU utilization. LPT dispatch (*𝐷*max = 1) orders ready tasks by descending length and raises throughput to 5*,*550 tok/s (+6*.*5%, 74*.*0% utilization). Bounded queue buffering raises throughput to 6*,*279 tok/s (+20*.*5%, 84*.*8% utilization) at *𝐷*max = 2 and **6,387 tok/s (+22.6%)** at *𝐷*max = 3 (85*.*5% utilization). Finally, tail work stealing sustains 6*,*357 tok/s (+22*.*0%, 85*.*4% utilization, 2 steals) on this steady workload while migrating queued batches during burst transitions (§5.4).

### 5.4 Execution under Bursty Arrivals

We stress MintZero under bursty online arrivals on 4 GPUs with Qwen3.8-27B over a 23*.*7 min trace across 8 concurrent sessions totaling 4*.*21M tokens (Figure 6). The workload interleaves six continuous streaming sessions (S2–S7) with two sudden bursts of roughly 1M tokens each, submitted by S1 at *𝑡*= 0 and by S0 at *𝑡*= 300 s. Without global schedule planning, MintZero scatters burst sequences across all four GPUs on the next dispatch cycle and packs ready chunks across sessions up to 99*.*6% of batch token capacity. Meanwhile, host CPU threads execute 41 optimizer updates asynchronously alongside GPU computation (Figure 6a). During burst transitions, tail work stealing migrates 7 queued batches to GPUs that finish early without preempting running kernels. Across the 1*,*422 s active window, active GPU utilization averages **98.2%** and ranges from 97*.*1% to 99*.*5% across GPUs (Figure 6b). Averaged across GPUs, device queues also sustain depth *𝑑𝑟*≥2 for **46.2%** of the active window (Figure 6c).

To evaluate rank-local adapter ownership as in ALTO (Zuo et al., 2026) under bursty arrivals, we implement **Static** **Binding** on our shared execution engine across 4 GPUs (Table B.6). Each run multiplexes *𝑆*= 8 sessions mixing six steady streams with two heavy bursts, totaling 2*.*28M tokens on Qwen3.5-9B and 1*.*49M tokens on Qwen3.8-27B. Each session *𝑠*is statically bound by cyclic assignment (*𝑠*mod *𝑊*) to a single owning GPU with dispatch across GPUs

**(a) Dispatch and Execution Timeline Across 4 Ranks**

r0

**S1 106K** **S1 74K** **S7**

r1

**S1 103K** **S1 84K** **S2**

r2

**S1 95K** **S1 77K** **S1 73K**

r3

**S1 86K** **S1 36K** **S1 82K** **S7**

## CPU

r0 **S0 97K** **S0 82K** **S5** **S5** **S3**

r1

**S0 106K** **S0 86K** **S2** **S7**

r2

**S2 46K** **S1 75K** **S0 90K** **S1**

r3

**S1 69K** **S0 95K** **S5** **S7** **S5** **S0**

## CPU

r0 **S0 68K** **S2 40K** **S0 78K** **S0** **S5** **S3**

r1

**S0 86K** **S0 78K** **S2** **S5** **S7** **S7**

r2

**S2 46K** **S0 82K** **S0** **S7** **S3** **S7** **S2**

r3

**S0 86K** **S7** **S2** **S5** **S5** **S5** **S2**

## CPU

r0

**S5** **S7** **S5** **S7** **S7** **S3**

r1

**S7 37K** **S2** **S5** **S2** **S7** **S2** **S3**

r2

**S5** **S6** **S5** **S2** **S2** **S7** **S7**

r3

**S3** **S7** **S5** **S2** **S3** **S5** **S7** **S2** **S2** **S3** **S3**

## CPU

time (s)

dispatch microbatch (S0–S7) init optimizer

## (b) Active GPU Time by Rank

Active window (1,422 s)

**99.5%** **98.2%** **98.0%** **97.1%**

r0 r1 r2 r3

## (c) Queue Depth Occupancy

d = 0 (Empty)

d = 1 (Running)

d = 2 (+1 Queued)

d = 3 (+2 Queued)

**Figure 6 Execution trace under bursty online arrivals across** 4 **GPUs on Qwen3.8-27B (LoRA rank** *𝑟*=32, 4*.*21**M tokens). (a)** Dispatch and execution timeline folded into four bands across GPUs r0–r3 and host CPU threads (8 initializations and 41 optimizer steps; packed batches show proportional session segments). **(b)** Active GPU time on each GPU over the 1*,*422 s active window. **(c)** Aggregate queue depth occupancy across GPUs.

and tail stealing disabled. Within each GPU, the local scheduler still packs ready tasks from colocated sessions by LPT up to limit *𝐶*and executes indexed multi-LoRA kernels. Static Binding also uses MintZero’s one-sided reads of sharded base weights and asynchronous host optimizer to eliminate FSDP All-Gather stalls. This favorable upper bound isolates the scheduling cost of static GPU binding. Under bursty arrivals, cyclic binding traps the two heavy bursts on two GPUs while peer GPUs drain their steady streams and sit idle. Mean GPU utilization drops to 56*.*6% on Qwen3.5-9B (4*,*211 tok/s) and 55*.*6% on Qwen3.8-27B (1*,*328 tok/s). Decoupling adapters from fixed GPUs without stealing raises throughput to 6*,*908 tok/s (1*.*64×, 92*.*8% utilization) and 2*,*130 tok/s (1*.*60×, 89*.*3% utilization). Adding tail work stealing in MintZero lifts utilization to **94.5%** on Qwen3.5-9B and **91.3%** on Qwen3.8-27B (+37*.*9 and +35*.*7 percentage points over Static Binding), reaching **1.67**× (7*,*022 tok/s) and **1.63**× (2*,*171 tok/s) the throughput of Static Binding. Dynamic dispatch with tail stealing also reduces maximum session completion time by a factor of **1.73**× (526*.*7 →304*.*9 s and 1*,*123*.*9 →647*.*8 s), while tail stealing alone lowers mean session completion time by an additional 6*.*9% on Qwen3.5-9B and 10*.*1% on Qwen3.8-27B.

## 6 Related Work

**Multi-LoRA serving and cluster scheduling.** Orca (Yu et al., 2022), vLLM (Kwon et al., 2023), and Alibaba PAI’s Llumnix (Sun et al., 2024) established dynamic online scheduling for LLM inference through continuous batching at each iteration, PagedAttention, and live request migration. These serving engines build on earlier shared GPU cluster schedulers such as AntMan (Xiao et al., 2020) and Themis (Mahajan et al., 2020). For serving multiple adapters, PetS (Zhou et al., 2022), Punica (Chen et al., 2024), S-LoRA (Sheng et al., 2024), and dLoRA (Wu et al., 2024) introduced coordinated PEFT batching across tasks, segmented multi-LoRA GEMMs, unified paging, and dynamic adapter orchestration. Extending beyond pure serving, FlexLLM (Oliaro et al., 2026), Symbiosis (Gupta et al., 2025), and Loquetier (Zhang et al., 2025) schedule inference and fine-tuning concurrently. Inference engines execute forward passes over frozen weights and manage request KV caches. By contrast, distributed multi-LoRA training in MintZero must save or recompute forward activations for backpropagation (Dao et al., 2022), accumulate gradients across microbatches within each step, and maintain isolated optimizer states for each session.

**Fine-tuning services and post-training frameworks.** Post-training workflows for foundation models (Touvron et al., 2023; Qwen Team, 2025; DeepSeek-AI, 2025) increasingly center on continuous alignment and RL (Ouyang et al., 2022) using PEFT methods (Houlsby et al., 2019; Li and Liang, 2021; Hu et al., 2022; Zhang et al., 2023; Dettmers et al., 2023; Liu et al., 2024) and lightweight toolkits such as HuggingFace PEFT (Mangrulkar et al., 2022), LlamaFactory (Zheng et al., 2024a), and Alibaba’s SWIFT (Zhao et al., 2025). These methods and toolkits underpin managed LoRA fine-tuning services including Alibaba Cloud Model Studio and PAI (Alibaba Cloud Model Studio, 2026; Alibaba Cloud PAI, 2025b), Volcano Engine Ark (Volcano Engine Ark, 2026), Baidu Qianfan (Baidu Intelligent Cloud, 2026), Tencent Cloud TI-ONE (Tencent Cloud, 2026), SiliconFlow (SiliconFlow, 2025), Fireworks AI (Fireworks AI, 2024), Together AI (Together AI, 2024), OpenAI (OpenAI, 2024), Predibase (Zhao et al., 2024), and MinT (Mind Lab, 2026). In contrast, general distributed training and post-training systems synchronize a single job across GPUs via Megatron-LM (Shoeybi et al., 2019; Narayanan et al., 2021), DeepSpeed ZeRO (Rajbhandari et al., 2020), PyTorch FSDP (Zhao et al., 2023), or Alpa (Zheng et al., 2022); representative frameworks include MegaScale (Jiang et al., 2024), HybridFlow (Sheng et al., 2025), PAI-ChatLearn (Alibaba Cloud PAI, 2025a), ROLL (Alibaba ROLL Contributors, 2025), EasyDistill (Wang et al., 2025a), OpenRLHF (Hu et al., 2025), and NeMo-Aligner (Shen et al., 2024). Recent asynchronous RL systems such as AReaL (Fu et al., 2025) and Laminar (Sheng et al., 2026) decouple rollout generation from learner updates, yet distributed learners in both systems still retain synchronous collectives. MARLaaS (Yu et al., 2026) shares a base model across concurrent LoRA RL tasks by serializing policy updates through a training engine that executes one task at a time. MintZero eliminates collectives across GPUs inside the multi-LoRA training engine itself.

**Distributed multi-LoRA training.** Sequence packing methods (Krell et al., 2021; Kundu et al., 2024; Yao et al., 2025; Wang et al., 2025b) reduce padding waste within synchronous jobs, whereas online arrivals still expose stragglers across GPUs (Lin et al., 2025a). Multi-LoRA engines based on pipeline parallelism, such as mLoRA (Ye et al., 2025) and LoRAFusion (Zhu et al., 2026), build on GPipe (Huang et al., 2019), PipeDream (Narayanan et al., 2019), and Zero Bubble schedules (Qi et al., 2024). Beyond pure pipeline parallelism, LobRA (Lin et al., 2025b) routes jobs across heterogeneous DP/TP/PP replicas, and related schedulers price concurrent multi-LoRA tasks online (Zheng et al., 2024b). PLoRA (Yan et al., 2026), tLoRA (Li et al., 2026), and MuxTune (Xue et al., 2026) multiplex adapters through packed TP/FSDP execution, elastic shared supermodels, and spatiotemporal hybrid parallelism. All of these systems retain synchronous collectives within each parallel group. Among systems based on data parallelism, ALTO (Zuo et al., 2026) is most closely related to MintZero and avoids LoRA gradient All-Reduce via rank-local adapter placement and grouped GEMMs. At the same time, ALTO retains synchronous FSDP All-Gather over sharded base weights at every layer. Although ALTO rebalances surviving hyperparameter trials across ranks upon early termination, each active adapter remains bound to a single GPU rank during step execution, stranding bursty arrivals on overloaded ranks (§5.4).

**Sharded data parallelism and one-sided communication.** Distributed training evolved from parameter server architectures (Dean et al., 2012; Li et al., 2014; Jiang et al., 2020) to collective ring/tree primitives (Sergeev and Del Balso, 2018; Li et al., 2020), sharded state partitioning in ZeRO (Rajbhandari et al., 2020) and PyTorch FSDP (Zhao et al., 2023), and host optimizer offloading in ZeRO-Offload (Ren et al., 2021). Recent communication runtimes use symmetric GPU memory (NVIDIA Corporation, 2025), overlap compute and communication via compiler schedules in Triton-Distributed (Zheng et al., 2025), run collectives on copy engines in TIDE (Wang et al., 2026), and decouple parameter layout from updates in SS-HSDP (Xiang et al., 2026). ODC (Wan et al., 2026) directly inspires our data plane

by replacing FSDP layer collectives with point-to-point parameter server reads and balancing microbatches within each minibatch when post-training all model parameters. Because all ranks update shared backbone weights, ODC retains a synchronization barrier after every minibatch. MintZero combines a fused one-sided gather kernel with multi-LoRA batching across sessions and host gradient reduction over independent adapters to eliminate barriers across GPUs completely.

## 7 Discussion and Conclusion

### 7.1 Future Directions

We highlight two directions for extending MintZero:

1. **Scaling across multiple machines.** At cluster scale, a session router can assign jobs to independent MintZero pools on each server with zero collectives between machines. To extend a single shared pool across multiple machines, MintZero can combine one-sided RDMA reads of sharded base weights with a host adapter store partitioned by session.

2. **Scheduling around optimizer step boundaries.** Our current scheduler packs ready tasks by sequence length and GPU token load without tracking each session’s pending optimizer boundary. Figure 6a (*𝑡*= 1*,*273–1*,*371 s) illustrates this case in the bursty trace of §5.4. At *𝑡*= 1*,*273 s, the scheduler enqueues a packed batch on r2 behind an active batch from session S6. That queued batch bundles the final microbatches before an optimizer step for all four remaining sessions (S2, S7, S4, and S3), and no new requests arrive afterward. GPU r2 starts that bundled batch at *𝑡*= 1*,*291 s (*𝑑*2 = 1*,* |S2| = 0, so tail stealing cannot move it) and runs until *𝑡*= 1*,*366 s. Meanwhile, r0, r1, and r3 finish between *𝑡*= 1*,*332 s and *𝑡*= 1*,*357 s with no runnable tasks left. Those three peers wait idle while r2 finishes the bundled batch. All four GPUs then remain idle (*𝑑𝑟*= 0 in Figure 6a) until the host completes those optimizer steps. Steering the final microbatches of a step onto the earliest available GPUs and staggering optimizer steps across sessions can unlock subsequent tasks sooner and prevent such stalls.

### 7.2 Conclusion

Training multiple LoRA adapters over a shared model requires no synchronization across GPUs because the pretrained backbone stays frozen and compact tenant adapters remain mutually independent. MintZero combines direct one-sided reads of sharded base weights with host gradient reduction across disjoint GPU buffers, immediate GPU slot unpinning, and asynchronous CPU optimization on dedicated host threads. On the control plane, MintZero dispatches work ordered by sequence length and steals tail batches across bounded GPU queues. Together, these mechanisms turn individual GPUs into a decoupled, asynchronous execution pool without collectives across GPUs during training. On Qwen3.5-9B and Qwen3.8-27B, when running a single session, MintZero reaches 1*.*00×–1*.*06× the throughput of FSDP2, incurring zero degradation on standalone session requests. Across concurrent multi-LoRA workloads, MintZero achieves speedups of up to 5*.*58× over FSDP2 and 1*.*04×–1*.*45× over FSDP2 equipped with multi-LoRA batching and asynchronous host optimization. By eliminating the remaining barrier at each optimizer step, MintZero reaches 1*.*08×–1*.*39× the concurrent throughput of ODC adapted to LoRA with overlapped host optimization. Under online arrivals, MintZero achieves 1*.*19×–1*.*29× speedups over LoRAFusion, outperforms static GPU binding by 1*.*63×–1*.*67× under bursty traffic, and sustains 98*.*2% active GPU utilization.

## References

Alibaba Cloud Model Studio. Alibaba Cloud Model Studio (Bailian): Efficient LoRA fine-tuning (SFT-LoRA and DPO-LoRA).

https://www.alibabacloud.com/help/en/model-studio/model-training-on-console, 2026.

Alibaba Cloud PAI. PAI-ChatLearn: A flexible and efficient reinforcement learning framework for large language models. Alibaba Cloud Platform for AI (PAI), https://github.com/alibaba/ChatLearn, 2025a.

Alibaba Cloud PAI. Alibaba Cloud PAI Model Gallery: LoRA and QLoRA fine-tuning for large language models. https: //www.alibabacloud.com/help/en/pai/model-deployment-and-training, 2025b.

Alibaba ROLL Contributors. ROLL: Reinforcement learning optimization for large-scale learning. https://github.com/alibaba/ ROLL, 2025.

Baidu Intelligent Cloud. Baidu Intelligent Cloud Qianfan: LoRA parameter-efficient fine-tuning service. https://cloud.baidu. com/doc/qianfan/s/Omh4su62o, 2026.

Lequn Chen, Zihao Ye, Yongji Wu, Danyang Zhuo, Luis Ceze, and Arvind Krishnamurthy. Punica: Multi-tenant LoRA serving. In *Proceedings of Machine Learning and Systems (MLSys)*, volume 6, pages 1–13, 2024.

Tri Dao, Daniel Y. Fu, Stefano Ermon, Atri Rudra, and Christopher Ré. FlashAttention: Fast and memory-efficient exact attention with IO-awareness. In *Advances in Neural Information Processing Systems (NeurIPS)*, volume 35, pages 16344–16359, 2022.

Jeffrey Dean, Greg Corrado, Rajat Monga, Kai Chen, Matthieu Devin, Mark Mao, Marc’Aurelio Ranzato, Andrew Senior, Paul Tucker, Ke Yang, Quoc V. Le, and Andrew Y. Ng. Large scale distributed deep networks. In *Advances in Neural Information* *Processing Systems (NeurIPS)*, volume 25, pages 1223–1231, 2012. *arXiv preprint*

DeepSeek-AI. DeepSeek-R1: Incentivizing reasoning capability in LLMs via reinforcement learning. *arXiv:2501.12948*, 2025.

Tim Dettmers, Artidoro Pagnoni, Ari Holtzman, and Luke Zettlemoyer. QLoRA: Efficient finetuning of quantized LLMs. In *Advances in Neural Information Processing Systems (NeurIPS)*, volume 36, pages 10088–10115, 2023.

Fireworks AI. Fireworks AI multi-LoRA fine-tuning service. https://docs.fireworks.ai/fine-tuning/fine-tuning-models, 2024.

Wei Fu, Jiaxuan Gao, Xujie Shen, Chen Zhu, Zhiyu Mei, Chuyi He, Shusheng Xu, Guo Wei, Jun Mei, Jiashu Wang, Tongkai Yang, Binhang Yuan, and Yi Wu. AReaL: A large-scale asynchronous reinforcement learning system for language reasoning. In *Advances in Neural Information Processing Systems (NeurIPS)*, volume 38, 2025.

Saransh Gupta, Umesh Deshpande, Travis Janssen, and Swaminathan Sundararaman. Symbiosis: Multi-adapter inference and fine-tuning. In *Proceedings of the ACM Symposium on Cloud Computing (SoCC)*, pages 776–789, 2025.

Neil Houlsby, Andrei Giurgiu, Stanislaw Jastrzebski, Bruna Morrone, Quentin De Laroussilhe, Andrea Gesmundo, Mona Attariyan, and Sylvain Gelly. Parameter-efficient transfer learning for NLP. In *Proceedings of the 36th International Conference on Machine* *Learning (ICML)*, pages 2790–2799, 2019.

Edward J. Hu, Yelong Shen, Phillip Wallis, Zeyuan Allen-Zhu, Yuanzhi Li, Shean Wang, Lu Wang, and Weizhu Chen. LoRA: Low-rank adaptation of large language models. In *International Conference on Learning Representations (ICLR)*, 2022.

Jian Hu, Xibin Wu, Wei Shen, Jason Klein Liu, Weixun Wang, Songlin Jiang, Haoran Wang, Hao Chen, Bin Chen, Wenkai Fang, Xianyu, Yu Cao, Haotian Xu, and Yiming Liu. OpenRLHF: A Ray-based easy-to-use, scalable and high-performance RLHF framework. In *Proceedings of the Conference on Empirical Methods in Natural Language Processing: System Demonstrations* *(EMNLP)*, pages 656–666, 2025.

Yanping Huang, Youlong Cheng, Ankur Bapna, Orhan Firat, Dehao Chen, Mia Chen, HyoukJoong Lee, Jiquan Ngiam, Quoc V. Le, Yonghui Wu, and Zhifeng Chen. GPipe: Efficient training of giant neural networks using pipeline parallelism. In *Advances in* *Neural Information Processing Systems (NeurIPS)*, volume 32, pages 103–112, 2019.

Yimin Jiang, Yibo Zhu, Chang Lan, Bairen Yi, Yong Cui, and Chuanxiong Guo. A unified architecture for accelerating distributed DNN training in heterogeneous GPU/CPU clusters. In *Proceedings of the 14th USENIX Symposium on Operating Systems Design*

*and Implementation (OSDI)*, pages 463–479, 2020.

Ziheng Jiang, Haibin Lin, Yinmin Zhong, Qi Huang, Yangrui Chen, Zhi Zhang, Yanghua Peng, Xiang Li, Cong Xie, Shibiao Nong, Yulu Jia, Sun He, Hongmin Chen, Zhihao Bai, Qi Hou, Shipeng Yan, Ding Zhou, Yiyao Sheng, Zhuo Jiang, Haohan Xu, Haoran Wei, Zhang Zhang, Pengfei Nie, Leqi Zou, Sida Zhao, Liang Xiang, Zherui Liu, Zhe Li, Xiaoying Jia, Jianxi Ye, Xin Jin, and Xin Liu. MegaScale: Scaling large language model training to more than 10,000 GPUs. In *Proceedings of the 21st USENIX* *Symposium on Networked Systems Design and Implementation (NSDI)*, pages 745–760, 2024.

Mario Michael Krell, Matej Kosec, Sergio P. Perez, and Andrew Fitzgibbon. Efficient sequence packing without cross-contamination: Accelerating large language models without impacting performance. *arXiv preprint arXiv:2107.02027*, 2021.

Achintya Kundu, Rhui Dih Lee, Laura Wynter, Raghu Kiran Ganti, and Mayank Mishra. Enhancing training efficiency using packing with FlashAttention. *arXiv preprint arXiv:2407.09105*, 2024.

Woosuk Kwon, Zhuohan Li, Siyuan Zhuang, Ying Sheng, Lianmin Zheng, Cody Hao Yu, Joseph E. Gonzalez, Hao Zhang, and Ion Stoica. Efficient memory management for large language model serving with PagedAttention. In *Proceedings of the 29th ACM* *Symposium on Operating Systems Principles (SOSP)*, pages 611–626, 2023.

Kevin Li, Dibyadeep Saha, Avni Kanodia, and Fan Lai. tLoRA: Efficient multi-LoRA training with elastic shared super-models. *arXiv preprint arXiv:2602.07263*, 2026.

Mu Li, David G. Andersen, Jun Woo Park, Alexander J. Smola, Amr Ahmed, Vanja Josifovski, James Long, Eugene J. Shekita, and Bor-Yiing Su. Scaling distributed machine learning with the parameter server. In *Proceedings of the 11th USENIX Symposium* *on Operating Systems Design and Implementation (OSDI)*, pages 583–598, 2014.

Shen Li, Yanli Zhao, Rohan Varma, Omkar Salpekar, Pieter Noordhuis, Teng Li, Adam Paszke, Jeff Smith, Brian Vaughan, Pritam Damania, and Soumith Chintala. PyTorch Distributed: Experiences on accelerating data parallel training. *Proceedings of the* *VLDB Endowment (PVLDB)*, 13(12):3005–3018, 2020.

Xiang Lisa Li and Percy Liang. Prefix-tuning: Optimizing continuous prompts for generation. In *Proceedings of the 59th Annual* *Meeting of the Association for Computational Linguistics (ACL)*, pages 4582–4597, 2021.

Jinkun Lin, Ziheng Jiang, Zuquan Song, Sida Zhao, Menghan Yu, Zhanghan Wang, Chenyuan Wang, Zuocheng Shi, Xiang Shi, Wei Jia, Zherui Liu, Shuguang Wang, Haibin Lin, Xin Liu, Aurojit Panda, and Jinyang Li. Understanding stragglers in large model training using what-if analysis. In *Proceedings of the 19th USENIX Symposium on Operating Systems Design and Implementation* *(OSDI)*, pages 483–498, 2025a.

Sheng Lin, Fangcheng Fu, Haoyang Li, Hao Ge, Xuanyu Wang, Jiawen Niu, Yaofeng Tu, and Bin Cui. LobRA: Multi-tenant fine-tuning over heterogeneous data. *Proceedings of the VLDB Endowment (PVLDB)*, 18(8):2616–2625, 2025b.

Shih-Yang Liu, Chien-Yi Wang, Hongxu Yin, Pavlo Molchanov, Yu-Chiang Frank Wang, Kwang-Ting Cheng, and Min-Hung Chen. DoRA: Weight-decomposed low-rank adaptation. In *Proceedings of the 41st International Conference on Machine Learning* *(ICML)*, 2024.

Kshiteej Mahajan, Arjun Balasubramanian, Arjun Singhvi, Shivaram Venkataraman, Aditya Akella, Amar Phanishayee, and Shuchi Chawla. Themis: Fair and efficient GPU cluster scheduling. In *Proceedings of the 17th USENIX Symposium on Networked* *Systems Design and Implementation (NSDI)*, pages 289–304, 2020.

Sourab Mangrulkar, Sylvain Gugger, Lysandre Debut, Younes Belkada, Sayak Paul, and Benjamin Bossan. PEFT: State-of-the-art parameter-efficient fine-tuning methods. https://github.com/huggingface/peft, 2022.

Mind Lab. MinT: Managed infrastructure for training and serving millions of LLMs. *arXiv preprint arXiv:2605.13779*, 2026.

Deepak Narayanan, Aaron Harlap, Amar Phanishayee, Vivek Seshadri, Nikhil R. Devanur, Gregory R. Ganger, Phillip B. Gibbons, and Matei Zaharia. PipeDream: Generalized pipeline parallelism for DNN training. In *Proceedings of the 27th ACM Symposium* *on Operating Systems Principles (SOSP)*, pages 1–15, 2019.

Deepak Narayanan, Mohammad Shoeybi, Jared Casper, Patrick LeGresley, Mostofa Patwary, Vijay Korthikanti, Dmitri Vainbrand, Prethvi Kashinkunti, Julie Bernauer, Bryan Catanzaro, Amar Phanishayee, and Matei Zaharia. Efficient large-scale language model training on GPU clusters using Megatron-LM. In *Proceedings of the International Conference for High Performance* *Computing, Networking, Storage and Analysis (SC)*, pages 1–14, 2021.

NVIDIA Corporation. Enabling fast inference and resilient training with NCCL 2.27. NVIDIA Technical Blog, https://developer. nvidia.com/blog/enabling-fast-inference-and-resilient-training-with-nccl-2-27/, 2025.

Gabriele Oliaro, Xupeng Miao, Xinhao Cheng, Vineeth Kada, Mengdi Wu, Ruohan Gao, Yingyi Huang, Remi Delacourt, April Yang, Yingcheng Wang, Colin Unger, and Zhihao Jia. FlexLLM: Token-level co-serving of LLM inference and finetuning with SLO guarantees. In *Proceedings of the 23rd USENIX Symposium on Networked Systems Design and Implementation (NSDI)*, 2026.

OpenAI. OpenAI fine-tuning platform documentation. https://platform.openai.com/docs/guides/fine-tuning, 2024.

Long Ouyang, Jeffrey Wu, Xu Jiang, Diogo Almeida, Carroll Wainwright, Pamela Mishkin, Chong Zhang, Sandhini Agarwal, Katarina Slama, Alex Ray, John Schulman, Jacob Hilton, Fraser Kelton, Luke Miller, Maddie Simens, Amanda Askell, Peter Welinder, Paul F. Christiano, Jan Leike, and Ryan Lowe. Training language models to follow instructions with human feedback.

In *Advances in Neural Information Processing Systems (NeurIPS)*, volume 35, pages 27730–27744, 2022.

Penghui Qi, Xinyi Wan, Guangxing Huang, and Min Lin. Zero bubble (almost) pipeline parallelism. In *International Conference* *on Learning Representations (ICLR)*, 2024.

Qwen Team. Qwen3 technical report. *arXiv preprint arXiv:2505.09388*, 2025.

Qwen Team. Qwen3.5. https://qwen.ai/blog?id=qwen3.5, 2026a.

Qwen Team. Qwen3.8. https://qwen.ai/blog?id=qwen3.8, 2026b.

Samyam Rajbhandari, Jeff Rasley, Olatunji Ruwase, and Yuxiong He. ZeRO: Memory optimizations toward training trillion parameter models. In *Proceedings of the International Conference for High Performance Computing, Networking, Storage and* *Analysis (SC)*, pages 1–16, 2020.

Jie Ren, Samyam Rajbhandari, Reza Yazdani Aminabadi, Olatunji Ruwase, Shuangyan Yang, Minjia Zhang, Dong Li, and Yuxiong He. ZeRO-Offload: Democratizing billion-scale model training. In *Proceedings of the USENIX Annual Technical Conference* *(USENIX ATC)*, pages 551–564, 2021.

John Schulman. LoRA without regret. *Connectionism*, 2025. doi: 10.64434/tml.20250929. *arXiv preprint*

Alexander Sergeev and Mike Del Balso. Horovod: Fast and easy distributed deep learning in TensorFlow. *arXiv:1802.05799*, 2018.

Gerald Shen, Zhilin Wang, Olivier Delalleau, Jiaqi Zeng, Yi Dong, Daniel Egert, Shengyang Sun, Jimmy Zhang, Sahil Jain, Ali Taghibakhshi, Markel Sanz Ausin, Ashwath Aithal, and Oleksii Kuchaiev. NeMo-Aligner: Scalable toolkit for efficient model alignment. In *Proceedings of the First Conference on Language Modeling (COLM)*, 2024.

Guangming Sheng, Chi Zhang, Zilingfeng Ye, Xibin Wu, Wang Zhang, Ru Zhang, Yanghua Peng, Haibin Lin, and Chuan Wu. HybridFlow: A flexible and efficient RLHF framework. In *Proceedings of the 20th European Conference on Computer Systems* *(EuroSys)*, pages 1279–1297, 2025.

Guangming Sheng, Yuxuan Tong, Borui Wan, Wang Zhang, Chaobo Jia, Xibin Wu, Yuqi Wu, Xiang Li, Chi Zhang, Yanghua Peng, Haibin Lin, Xin Liu, and Chuan Wu. Laminar: A scalable asynchronous RL post-training framework. In *Proceedings of the 21st* *European Conference on Computer Systems (EuroSys)*, 2026.

Ying Sheng, Shiyi Cao, Dacheng Li, Coleman Hooper, Nicholas Lee, Shuo Yang, Christopher Chou, Banghua Zhu, Lianmin Zheng, Kurt Keutzer, Joseph E. Gonzalez, and Ion Stoica. S-LoRA: Serving thousands of concurrent LoRA adapters. In *Proceedings of* *Machine Learning and Systems (MLSys)*, volume 6, pages 296–311, 2024.

Mohammad Shoeybi, Mostofa Patwary, Raul Puri, Patrick LeGresley, Jared Casper, and Bryan Catanzaro. Megatron-LM: Training multi-billion parameter language models using model parallelism. *arXiv preprint arXiv:1909.08053*, 2019.

SiliconFlow. SiliconFlow (SiliconCloud): Online LoRA fine-tuning service. https://docs.siliconflow.com/cn/userguide/ guides/fine-tune, 2025.

Biao Sun, Ziming Huang, Hanyu Zhao, Wencong Xiao, Xinyi Zhang, Yong Li, and Wei Lin. Llumnix: Dynamic scheduling for large language model serving. In *Proceedings of the 18th USENIX Symposium on Operating Systems Design and Implementation* *(OSDI)*, pages 173–191, 2024.

Tencent Cloud. Tencent Cloud TI-ONE: Large model LoRA fine-tuning platform. https://cloud.tencent.com/document/product/ 851/74150, 2026.

Together AI. Together AI fine-tuning platform. https://docs.together.ai/reference/finetune, 2024.

Hugo Touvron, Thibaut Lavril, Gautier Izacard, Xavier Martinet, Marie-Anne Lachaux, Timothée Lacroix, Baptiste Rozière, Naman Goyal, Eric Hambro, Faisal Azhar, Aurelien Rodriguez, Armand Joulin, Edouard Grave, and Guillaume Lample. LLaMA: Open and efficient foundation language models. *arXiv preprint arXiv:2302.13971*, 2023.

Volcano Engine Ark. Volcano Engine Ark: LoRA model customization and reinforcement fine-tuning (FinetuneLoRA, DPOLoRA, and GRPOLoRA). https://ark.volcengine.com/region:cn-beijing/docs/fine-tuning-sdk, 2026.

Xinyi Wan, Penghui Qi, Guangxing Huang, Chaoyi Ruan, Min Lin, and Jialin Li. Revisiting parameter server in LLM post-training. In *International Conference on Learning Representations (ICLR)*, 2026.

Chengyu Wang, Junbing Yan, Wenrui Cai, Yuanhao Yue, and Jun Huang. EasyDistill: A comprehensive toolkit for effective knowledge distillation of large language models. In *Proceedings of the Conference on Empirical Methods in Natural Language* *Processing: System Demonstrations (EMNLP)*, pages 787–795, 2025a.

Zejian Wang, Yifan Zhao, Kaihui Ren, Xiaoling Zhou, Yubin Wang, Chenhao Guan, Lin Zhang, Yufeng Li, Zhikang Mo, Zhuoru Ma, Yingtong Xiong, Jihu Guo, Yiqiao Liao, and Chengru Song. The endgame of FSDP communication: Layout-aware collectives on copy engines, RDMA, and NVSwitch. *arXiv preprint arXiv:2610.38228*, 2026.

Zheng Wang, Anna Cai, Xinfeng Xie, Zaifeng Pan, Yue Guan, Weiwei Chu, Jie Wang, Shikai Li, Jianyu Huang, Chris Cai, Yuchen Hao, and Yufei Ding. WLB-LLM: Workload-balanced 4D parallelism for large language model training. In *Proceedings of the* *19th USENIX Symposium on Operating Systems Design and Implementation (OSDI)*, pages 785–801, 2025b.

Bingyang Wu, Ruidong Zhu, Zili Zhang, Peng Sun, Xuanzhe Liu, and Xin Jin. dLoRA: Dynamically orchestrating requests In *Proceedings of the 18th USENIX Symposium on Operating Systems Design and* and adapters for LoRA LLM serving.

*Implementation (OSDI)*, pages 911–927, 2024.

Chendong Xiang, Pengle Zhang, Jinliang Li, Zichen Liang, Jintao Zhang, Fan Bao, Jun Zhu, and Jianfei Chen. SS-HSDP: Efficient and flexible sharded data parallelism via runtime–update decoupling. *arXiv preprint arXiv:2611.16467*, 2026.

Wencong Xiao, Shiru Ren, Yong Li, Yang Zhang, Pengyang Hou, Zhi Li, Yihui Feng, Wei Lin, and Yangqing Jia. AntMan: Dynamic scaling on GPU clusters for deep learning. In *Proceedings of the 14th USENIX Symposium on Operating Systems Design and* *Implementation (OSDI)*, pages 533–548, 2020.

Chunyu Xue, Yi Pan, Weihao Cui, Quan Chen, Shulai Zhang, Bingsheng He, and Minyi Guo. MuxTune: Efficient multi-task LLM fine-tuning in multi-tenant datacenters via spatial-temporal backbone multiplexing. In *Proceedings of the 23rd USENIX* *Symposium on Networked Systems Design and Implementation (NSDI)*, 2026.

Minghao Yan, Zhuang Wang, Zhen Jia, Shivaram Venkataraman, and Yida Wang. PLoRA: Efficient concurrent LoRA training for large language models. In *Proceedings of the 43rd International Conference on Machine Learning (ICML)*, 2026.

Yongqiang Yao, Jingru Tan, Kaihuan Liang, Feizhao Zhang, Jiahao Hu, Shuo Wu, Yazhe Niu, Ruihao Gong, Dahua Lin, and Ningyi Xu. Hierarchical balance packing: Towards efficient supervised fine-tuning for long-context LLM. In *Advances in Neural* *Information Processing Systems (NeurIPS)*, volume 38, 2025.

Zhengmao Ye, Dengchun Li, Zetao Hu, Tingfeng Lan, Jian Sha, Shicong Zhang, Lei Duan, Jie Zuo, Hui Lu, Yuanchun Zhou, and Mingjie Tang. mLoRA: Fine-tuning LoRA adapters via highly-efficient pipeline parallelism in multiple GPUs. *Proceedings of* *the VLDB Endowment (PVLDB)*, 18(6):1948–1961, 2025.

Man Tsung Yeung, Penghui Qi, Min Lin, and Xinyi Wan. Balancing pipeline parallelism with vocabulary parallelism. In *Proceedings* *of Machine Learning and Systems (MLSys)*, volume 7, 2025.

Gyeong-In Yu, Joo Seong Jeong, Geon-Woo Kim, Soojeong Kim, and Byung-Gon Chun. Orca: A distributed serving system for Transformer-based generative models. In *Proceedings of the 16th USENIX Symposium on Operating Systems Design and* *Implementation (OSDI)*, pages 521–538, 2022.

Timothy Tin Long Yu, Gursimran Singh, Ge Shi, Hanieh Sadri, Yong Zhang, and Zhenan Fan. MARLaaS: Multi-tenant asynchronous reinforcement learning as a service. *arXiv preprint arXiv:2605.08527*, 2026.

Qingru Zhang, Minshuo Chen, Alexander Bukharin, Nikos Karampatziakis, Pengcheng He, Yu Cheng, Weizhu Chen, and Tuo In *International Conference on Learning* Zhao. AdaLoRA: Adaptive budget allocation for parameter-efficient fine-tuning. *Representations (ICLR)*, 2023.

Yuchen Zhang, Hanyue Du, Chun Cao, and Jingwei Xu. Loquetier: A virtualized multi-LoRA framework for unified LLM fine-tuning and serving. In *Advances in Neural Information Processing Systems (NeurIPS)*, volume 38, 2025.

Justin Zhao, Timothy Wang, Wael Abid, Geoffrey Angus, Arnav Garg, Jeffery Kinnison, Alex Sherstinsky, Piero Molino, Travis Addair, and Devvret Rishi. LoRA Land: 310 fine-tuned LLMs that rival GPT-4, a technical report. *arXiv preprint arXiv:2405.00732*, 2024.

Yanli Zhao, Andrew Gu, Rohan Varma, Liang Luo, Chien-Chin Huang, Min Xu, Less Wright, Hamid Shojanazeri, Myle Ott, Sam Shleifer, Alban Desmaison, Can Balioglu, Pritam Damania, Bernard Nguyen, Geeta Chauhan, Yuchen Hao, Ajit Mathews, and Shen Li. PyTorch FSDP: Experiences on scaling fully sharded data parallel. *Proceedings of the VLDB Endowment (PVLDB)*, 16 (12):3848–3860, 2023.

Yuze Zhao, Jintao Huang, Jinghan Hu, Xingjun Wang, Yunlin Mao, Daoze Zhang, Hong Zhang, Zeyinzi Jiang, Zhikai Wu, Baole Ai, Ang Wang, Wenmeng Zhou, and Yingda Chen. SWIFT: A scalable lightweight infrastructure for fine-tuning. In *Proceedings* *of the AAAI Conference on Artificial Intelligence (AAAI)*, volume 39, pages 29733–29735, 2025.

Lianmin Zheng, Zhuohan Li, Hao Zhang, Yonghao Zhuang, Zhifeng Chen, Yanping Huang, Yida Wang, Yuanzhong Xu, Danyang Zhuo, Eric P. Xing, Joseph E. Gonzalez, and Ion Stoica. Alpa: Automating inter- and intra-operator parallelism for distributed deep learning. In *Proceedings of the 16th USENIX Symposium on Operating Systems Design and Implementation (OSDI)*, pages 559–578, 2022.

Size Zheng, Wenlei Bao, Qi Hou, Xuegui Zheng, Jin Fang, Chenhui Huang, Tianqi Li, Haojie Duanmu, Renze Chen, Ruifan Xu, Yifan Guo, Ningxin Zheng, Ziheng Jiang, Xinyi Di, Dongyang Wang, Jianxi Ye, Haibin Lin, Li-Wen Chang, Liqiang Lu, Yun Liang, Jidong Zhai, and Xin Liu. Triton-Distributed: Programming overlapping kernels on distributed AI systems with the Triton compiler. *arXiv preprint arXiv:2504.19442*, 2025.

Yaowei Zheng, Richong Zhang, Junhao Zhang, Yanhan Ye, and Zheyan Luo. LlamaFactory: Unified efficient fine-tuning of 100+ language models. In *Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics: System* *Demonstrations (ACL)*, pages 400–410, 2024a.

Ying Zheng, Lei Jiao, Han Yang, Lulu Chen, Ying Liu, Yuxiao Wang, Yuedong Xu, Xin Wang, and Zongpeng Li. Online scheduling and pricing for multi-LoRA fine-tuning tasks. In *Proceedings of the 53rd International Conference on Parallel Processing (ICPP)*, pages 357–366, 2024b.

Zhe Zhou, Xuechao Wei, Jiejing Zhang, and Guangyu Sun. PetS: A unified framework for parameter-efficient Transformers serving. In *Proceedings of the USENIX Annual Technical Conference (USENIX ATC)*, pages 489–504, 2022.

Zhanda Zhu, Qidong Su, Yaoyao Ding, Kevin Song, Shang Wang, and Gennady Pekhimenko. LoRAFusion: Efficient LoRA

fine-tuning for LLMs. In *Proceedings of the 21st European Conference on Computer Systems (EuroSys)*, 2026.

Jingwei Zuo, Xinze Feng, Zien Liu, Kaijian Wang, Fanjiang Ye, Ye Cao, Zhuang Wang, and Yuke Wang. ALTO: Adaptive LoRA tuning and orchestration for heterogeneous LoRA training workloads. *arXiv preprint arXiv:2604.05426*, 2026.

## Appendix

## A Convergence and Numerical Equivalence

**(a) Session 0 Loss (Pearson corr. = 0.99993, MAE = 0.00199)**

FSDP2 (total: 423.6 s)

1.2

MintZero (total: 344.6 s)

0.9

0.6

0.3

Optimizer Step

**(b) Session 1 Loss (Pearson corr. = 0.99993, MAE = 0.00227)**

FSDP2 (total: 423.6 s)

1.2

MintZero (total: 344.6 s)

0.9

0.6

0.3

Optimizer Step

**Figure A.1 Training loss equivalence across** 60 **optimizer steps on Qwen3.5-9B (**4 **GPUs, LoRA rank** *𝑟*=32, *𝑆*=2 **concurrent**

**sessions,** *𝐾*=4 **mixed sequences per step, up to** 4*,*096 **tokens per sequence).** Synchronous FSDP2 (solid) and MintZero (dashed)

follow matching trajectories across both **(a)** Session 0 (Pearson correlation of 0*.*99993) and **(b)** Session 1 (Pearson correlation of

0*.*99993), while MintZero finishes the 60 steps 1*.*23× faster (344*.*6 s vs. 423*.*6 s).

As proven in §3.4, MintZero preserves exact synchronous step semantics within every session. All microbatches ahead

of an optimizer boundary evaluate gradients against identical base weights and the same session adapter version *𝜈𝑠*. The

host then normalizes accumulated gradients once per step by the step’s total supervised token count. On Qwen3.8-27B

(rank *𝑟*= 32), initial step evaluation confirms bitwise identical loss between synchronous FSDP2 and MintZero.

To verify training convergence under concurrent execution, we run 60 consecutive optimizer steps across *𝑆*= 2

concurrent LoRA sessions on Qwen3.5-9B (Figure A.1). Each session runs across 4 GPUs at LoRA rank *𝑟*= 32 with

learning rate 10−4, gradient norm clip 1*.*0, and *𝐾*= 4 mixed sequences of up to 4*,*096 tokens per step. Synchronous

FSDP2 and MintZero share identical initial random seeds and batch orderings. On Session 0, Step 1 loss matches

exactly (1*.*10582 vs. 1*.*10582, Δ = 0*.*00000), and Step 60 loss converges to 0*.*34352 vs. 0*.*34413 (mean over the last

five steps: 0*.*40706 vs. 0*.*40731, +0*.*06%). Across all 60 steps, Session 0 shows a mean absolute error (MAE) of

0*.*00199 (0*.*35%, median 0*.*00175) with a Pearson correlation of 0*.*99993. On Session 1, Step 1 loss likewise matches

(1*.*07877 vs. 1*.*07877, Δ = 0*.*00000), and Step 60 loss reaches 0*.*35257 vs. 0*.*34596 (last five steps: 0*.*40567 vs. 0*.*40513,

−0*.*13%). Across all 60 steps, Session 1 shows an MAE of 0*.*00227 (0*.*40%, median 0*.*00193) with a Pearson correlation

of 0*.*99993. Over the exact same 60 steps, MintZero reduces total completion time from 423*.*6 s to 344*.*6 s (1*.*23×

faster).

## B Detailed Experimental Breakdowns

Tables B.1–B.6 report the complete numeric breakdowns backing §3.3 and §5.1–§5.4. Table B.1 details LoRA gradient

offload, adapter fetch, and optimizer latency breakdowns across LoRA ranks *𝑟*∈{16*,* 32*,* 64} (§5.1). On supplemental

uniform runs with a single session (*𝑆*=1*, 𝐾*=*𝑊*) at *𝑊*=8 and 32K tokens, MintZero reaches 13*,*156*.*4 vs. 12*,*397*.*4 tok/s

(1*.*06×) on Qwen3.5-9B and 4*,*407*.*9 vs. 4*,*282*.*3 tok/s (1*.*03×) on Qwen3.8-27B; at *𝑊*=4 and 128K tokens on Qwen3.8-

27B, exposed communication time in the forward pass drops from 658*.*6 to 144*.*4 ms (78*.*1% reduction). Table B.2

reports host CPU optimizer contention across *𝑃*∈{1*,* 2*,* 4*,* 8} simultaneous session completions (§3.3). Table B.3

presents barrier waiting profiles for official ODC CUDA IPC on Qwen3.5-9B and Qwen3-1.7B alongside controlled

comparisons against the idealized offline upper bound **ODC (LoRA UB)** (§5.2). Table B.4 documents the seven

evaluation alignment conditions for the LoRAFusion comparison (§5.2). Table B.5 lists all five continuous concurrency

and sequence length scaling sweeps, session completion time (JCT) ratios (FSDP2 mean JCT divided by MintZero

mean JCT), and standalone validations against stock PyTorch FSDP2 with PEFT (§5.2). Under simultaneous *𝑡*=0

arrivals at *𝑆*=16*, 𝐾*=*𝑊*, synchronous FSDP2 under FIFO scheduling finishes early queued sessions one by one, whereas

MintZero reduces overall workload makespan by a factor of 1*.*62×–1*.*90× across both models. Finally, Table B.6 details

the bursty arrival comparison against **Static Binding**, modeled on rank-local adapter ownership in ALTO (Zuo et al.,

2026) (§5.4).

**Table B.1** LoRA gradient offload, adapter fetch, and optimizer latency breakdown across LoRA ranks (*𝑟*∈{16*,* 32*,* 64}, *𝑆*=1*, 𝐾*=*𝑊*;

§5.1). **FSDP2 Opt** measures pure gradient reduction and AdamW kernel time excluding allocator cache maintenance.

**Rank** r

**Configuration** **Grad. (MB)** **Offload (ms / % FB)** **Fetch (ms)** **FSDP2 Opt (ms)** **Host Opt (ms)**

9B (*𝑊*=4, 16K) 16 / 32 / 64 180 / 361 / 722 89.5 (1.04%) / 118.6 (1.37%) / 161.0 (1.84%) 38 / 66 / 125 324 / 416 / 927 385 / 465 / 521

9B (*𝑊*=4, 64K) 32 / 64 361 / 722 102.3 (0.25%) / 158.1 (0.39%) 61 / 124 394 / 739 434 / 576

27B (*𝑊*=4, 16K) 16 / 32 / 64 460 / 921 / 1,842 209.6 (0.79%) / 251.4 (0.93%) / 517.4 (1.90%) 134 / 216 / 409 588 / 1,078 / 1,660 673 / 1,171 / 1,164

27B (*𝑊*=4/8, 64K) 196.0 (0.16%) / 190.1 (0.15%) 240 / 408 1,026 / 1,209 1,130 / 932

27B (*𝑊*=4, 128K) 282.1 (0.09%) 1,139 1,302

**Table B.2** Host CPU optimizer contention across *𝑃*simultaneous session completions on Qwen3.8-27B (LoRA rank *𝑟*=32; §3.3;

**First Unblock** measures elapsed time until the earliest of the *𝑃*sessions finishes its update and unblocks its queue; **Total**, **First**

**Unblock**, and **Median** report medians across repeated trials, whereas **Max** reports the highest latency of any single session across

trials).

**Concurrent Host Workers (**P **Threads)** **Serial Host Worker (Single Thread)**

![Equation 4](assets/multi-lora-training-synchronization-is-all-devices-don-t-need-aed75af0/eq-04.png)

**Total (s)** **First Unblock (s)** **Median (s)** **Max (s)** **Total (s)** **First Unblock (s)** **Median (s)** **Max (s)** **Speedup over Serial**

**1.02**× **faster**

1.038 1.021 1.021 1.079 1.057 1.045 1.045 1.083 **1.44**× **faster**

**1.401** 1.270 1.329 2.069 2.024 1.021 1.480 2.090 1.01× faster

3.690 1.106 2.411 3.796 3.740 0.993 2.334 3.889 0.87× (+14*.*4% time) **7.573** **0.976** **4.338** **7.789**

8.662 1.172 5.153 8.700

**Table B.3** Synchronization barrier analysis across official ODC CUDA IPC with PEFT LoRA (4 GPUs, rank *𝑟*=32) and controlled

baselines on the shared execution stack (*𝐿*max=64K; §5.2).

**(a) Official ODC CUDA IPC + PEFT LoRA on Qwen3.5-9B and Qwen3-1.7B (**4 **GPUs, rank** *𝑟*=32)

**Model & Workload** **FSDP2 (tok/s)** **ODC IPC (tok/s)** **Speedup** **Mean Wait (ms)** **Max Wait (ms)** **Cluster Barrier Idle**

9B: Uniform 1 microbatch/GPU (\[16K\]×4) 1.0021× 7,973.5 7,990.6 27.5 42.1 0.3%

9B: Skewed 1 microbatch/GPU (\[16K*,* 4K*,* 4K*,* 4K\]) 1.0005× **56.9%** 3,492.4 3,494.2 4,669.8 6,227.8

9B: Skewed 1 microbatch/GPU (\[32K*,* 4K*,* 4K*,* 4K\]) 1.0005× **66.8%** 2,492.9 2,494.1 12,062.0 16,085.0

9B: Skewed 4 microbatches/GPU (*𝐿*max=16K, LB) 1.1821× 6,695.0 7,913.8 421.5 764.0 3.3%

9B: Skewed 4 microbatches/GPU (*𝐿*max=32K, LB) 1.3992× 5,385.5 7,535.6 835.7 1,641.2 4.7%

1.7B: Uniform 1 microbatch/GPU (\[16K\]×4) 1.0012× 25,701.1 25,732.6 9.8 25.1 0.4%

1.7B: Skewed 1 microbatch/GPU (\[16K*,* 4K*,* 4K*,* 4K\]) 1.0051× **61.8%** 11,257.2 11,314.6 1,564.8 2,088.3

1.7B: Skewed 1 microbatch/GPU (\[32K*,* 4K*,* 4K*,* 4K\]) 1.0011× **70.5%** 6,014.6 6,021.2 5,275.9 7,036.6

1.7B: Skewed 4 microbatches/GPU (*𝐿*max=16K, LB) 1.1637× 24,342.2 28,328.0 322.2 704.3 8.9%

1.7B: Skewed 4 microbatches/GPU (*𝐿*max=32K, LB) 1.2237× **26.7%** 14,783.1 18,090.4 1,998.3 2,932.9

**(b) Shared Stack Against Idealized Offline Upper Bound ODC (LoRA UB) (***𝐿*max=64**K;** 2 **Requests Merged Offline per Step in W3–W4)**

**Workload (**W *,* S*,* K) **Tokens** **FSDP2 (tok/s)** **ODC UB (tok/s)** **MintZero (tok/s)** **Speedup over FSDP2** **Gain over ODC UB**

W1: Qwen3.5-9B (*𝑊*=4*, 𝑆*=1*, 𝐾*=16) −0*.*2% 1.050× 689,152 6,223.3 6,545.1 6,531.8

W1: Qwen3.8-27B (*𝑊*=4*, 𝑆*=1*, 𝐾*=16) +0*.*7% 1.032× 325,120 2,091.7 2,143.7 2,158.1

W1: Qwen3.5-9B (*𝑊*=8*, 𝑆*=1*, 𝐾*=32) 0*.*0% 1.063× 1,447,936 12,009.2 12,769.3 12,765.7

W2: Qwen3.5-9B (*𝑊*=4*, 𝑆*=1*, 𝐾*=4) +0*.*1% 0.996× 328,192 2,573.6 2,560.2 2,562.3

W3: Qwen3.5-9B (*𝑊*=4*, 𝑆*=8*, 𝐾*=4) **1.811**× **6,316.0** **+14.5%** 692,714 3,486.9 5,517.9

W3: Qwen3.8-27B (*𝑊*=4*, 𝑆*=8*, 𝐾*=4) **1.866**× **2,191.4** **+16.9%** 692,714 1,174.3 1,874.4

W3: Qwen3.5-9B (*𝑊*=8*, 𝑆*=8*, 𝐾*=8) **2.026**× **12,547.1** **+21.1%** 1,336,010 6,192.1 10,360.4

W4: Qwen3.5-9B (*𝑊*=4*, 𝑆*=8*, 𝐾*=2) **1.919**× **4,115.1** **+11.1%** 357,866 2,144.5 3,703.7

W5: Qwen3.5-9B (*𝑊*=4*, 𝑆*=4*, 𝐾*=16) +1*.*0% 1.023× **6,991.4** 2,010,112 6,833.9 6,924.9

W5: Qwen3.8-27B (*𝑊*=4*, 𝑆*=4*, 𝐾*=16) +3*.*0% 1.045× **2,344.9** 931,758 2,243.1 2,275.9

W5: Qwen3.5-9B (*𝑊*=8*, 𝑆*=4*, 𝐾*=32) 1.079× **13,988.3** **+5.4%** 1,968,128 12,967.9 13,274.1

**Table B.4** Seven evaluation alignment conditions against LoRAFusion on Qwen3.8-27B (rank *𝑟*=32, *𝛼*=32, Mixed summarization

benchmark, 1*,*600 samples, global batch size 16; §5.2).

## Dimension LoRAFusion (Pipeline Parallelism)

## MintZero (Asynchronous Sharded Data Parallelism)

Short sequences (cap = 4*,*096), minimal attention skew Identical cap = 4*,*096 corpus

Sequence length regime

Scheduling horizon Offline global MILP schedule (solver time excluded) Online arrival dispatch (scheduling time included) Fused Triton multi-LoRA kernels (23*,*300 calls at 8 GPUs, 8 adapters)

Multi-LoRA operator stack Standard indexed multi-LoRA kernels Identical backbone linear projection modules (*𝑟*=32) Identical backbone linear projection modules (*𝑟*=32)

Target linear projections

Activation memory management Activation checkpointing enabled Activation checkpointing enabled 104 online steps (8*.*3% more updates) 96 global steps (8 GPUs, 8 adapters)

Optimizer step frequency Scheduled packed tokens (1*,*776*,*928 at 8 GPUs, 8 adapters) / run time Exact dataset tokens (1*,*714*,*516) / makespan

Throughput accounting

**Table B.5** Continuous concurrency and sequence length scaling curves (tok/s), mean session completion time ratios (**JCT Ratio**),

and standalone stock PyTorch FSDP2 + PEFT validation (§5.2, rank *𝑟*=32). At *𝑊*=8*, 𝐾*=2, Optimized FSDP2 incurs adapter pool

dispatch across the *𝑊*−*𝐾*padded ranks.

**(a) Five Continuous Concurrency and Sequence Length Scaling Sweeps**

**Qwen3.5-9B** **Qwen3.8-27B**

**Sweep / Regime** **Point** **FSDP2** **MintZero** **Speedup** **JCT Ratio** **FSDP2** **MintZero** **Speedup** **JCT Ratio**

*𝑊*=4*, 𝐾*=2*, 𝐿*max=64K *𝑆*=1 1.00× 1.00× 1.00× 1.00× 1,802.5 1,809.3 615.9 615.8 *𝑆*=2 1.03× 1.54× 1.03× 1.39× 2,156.8 2,224.1 740.6 765.2 *𝑆*=4 1.52× 2.46× 1.41× 1.96× 2,251.8 3,432.2 794.5 1,117.9 *𝑆*=8 2.36× 2.54× 2.35× 2.08× 2,421.3 5,710.5 801.8 1,885.3 *𝑆*=16 2.75× 2.21× 2.74× 2.04× 2,287.2 6,278.9 725.5 1,990.1 *𝑆*=32 2.90× 2.40× 2.72× 1.98× 2,322.5 6,743.6 762.3 2,073.2

*𝑊*=8*, 𝐾*=2*, 𝐿*max=64K *𝑆*=1 1.04× 1.04× 1.02× 1.02× 1,747.2 1,812.4 602.3 616.4 *𝑆*=2 1.06× 1.59× 1.06× 1.41× 2,097.9 2,226.1 721.1 763.2 *𝑆*=4 1.47× 2.87× 1.43× 2.38× 2,198.3 3,238.3 768.1 1,099.3 *𝑆*=8 2.73× 4.50× 2.57× 3.70× 2,331.0 6,353.1 767.4 1,974.0 *𝑆*=16 4.94× **4.89**× **5.04**× **4.71**× 2,207.8 10,909.4 735.4 3,708.6 *𝑆*=32 4.55× 4.93× 3.68× **5.58**× 2,187.1 12,194.2 702.8 3,462.3

*𝑊*=4*, 𝐾*=4*, 𝐿*max=64K *𝑆*=1 1.02× 1.02× 1.00× 1.00× 2,671.6 2,717.6 902.1 903.0 *𝑆*=2 1.08× 1.33× 1.04× 1.21× 3,925.2 4,223.1 1,268.9 1,322.1 *𝑆*=4 1.38× 1.38× 1.49× 1.46× 4,207.1 5,825.8 1,342.9 1,996.7 *𝑆*=8 1.54× 1.40× 1.51× 1.19× 4,212.7 6,480.7 1,435.2 2,169.0 *𝑆*=16 1.63× 1.26× 1.62× 0.94× 4,182.7 6,810.1 1,326.8 2,155.8

*𝑊*=8*, 𝐾*=8*, 𝐿*max=64K *𝑆*=1 1.02× 1.02× 1.02× 1.02× 4,166.4 4,238.5 1,271.2 1,295.6 *𝑆*=2 1.01× 1.07× 1.08× 1.20× 6,332.6 6,415.6 2,113.0 2,286.2 *𝑆*=4 1.41× 1.26× 1.54× 1.43× 6,883.1 9,681.4 2,306.9 3,541.6 *𝑆*=8 1.69× 1.31× 1.78× 1.38× 7,212.1 12,193.2 2,439.4 4,342.5 *𝑆*=16 1.47× 0.95× **1.90**× **1.85**× 6,974.6 13,235.4 2,348.5 4,349.7

*𝑊*=4*, 𝑆*=8*, 𝐾*=2 Length Sweep 2.44× 2.53× 2.51× 2.38× 16K 2,218.4 5,407.2 763.8 1,916.4 2.30× 2.34× 2.22× 2.38× 32K 2,435.5 5,595.9 809.3 1,797.5 2.36× 2.54× 2.35× 2.08× 64K 2,421.3 5,710.5 801.8 1,885.3 2.13× 2.19× 2.33× 1.25× 128K 2,140.9 4,549.9 711.5 1,660.3

**(b) Standalone Validation Against Stock PyTorch FSDP2 + PEFT (***𝐿*max=64**K, tok/s)**

## Throughput (tok/s)

## Configuration Model Stock PyTorch

**Optimized FSDP2** **MintZero** **Stock PyTorch** **Optimized FSDP2**

## Speedup over Baseline

*𝑊*=4*, 𝑆*=1*, 𝐾*=4 1.02× **1.27**× **2,717.6** Qwen3.5-9B 2,132.4 2,671.6

*𝑊*=4*, 𝑆*=8*, 𝐾*=4 1.54× **2.51**× **6,480.7** Qwen3.5-9B 2,580.7 4,212.7

*𝑊*=8*, 𝑆*=8*, 𝐾*=8 1.69× **2.02**× **12,193.2** Qwen3.5-9B 6,050.8 7,212.1

*𝑊*=4*, 𝑆*=8*, 𝐾*=2 2.36× **2.46**× **5,710.5** Qwen3.5-9B 2,319.7 2,421.3

*𝑊*=8*, 𝑆*=16*, 𝐾*=2 4.94× **4.44**× **10,909.4** Qwen3.5-9B 2,459.8 2,207.8

*𝑊*=4*, 𝑆*=8*, 𝐾*=4 1.51× **1.88**× **2,169.0** Qwen3.8-27B 1,155.3 1,435.2

*𝑊*=8*, 𝑆*=8*, 𝐾*=8 1.78× **1.92**× **4,342.5** Qwen3.8-27B 2,267.2 2,439.4

*𝑊*=8*, 𝑆*=16*, 𝐾*=2 5.04× **4.62**× **3,708.6** Qwen3.8-27B 803.4 735.4

**Table B.6** Controlled bursty online arrival evaluation across 4 GPUs (*𝑆*=8 concurrent sessions mixing 6 steady streams with 2 heavy

bursts, LoRA rank *𝑟*=32; §5.4).

**Model (Total Tokens)** **Policy Variant** **Throughput (tok/s)** **Speedup** **Mean GPU Util.** **Makespan (s)** **Mean JCT (s)** **Max JCT (s)**

Qwen3.5-9B (2*.*28M) 1.00× Static Binding 4,211.0 56.6% 541.8 301.3 526.7 1.64× MintZero (No Steal) 6,907.6 92.8% 330.3 294.4 310.3 **304.9** (1*.*73× faster) **1.67**× **MintZero** **7,021.9** **94.5%** **324.9** **274.1**

Qwen3.8-27B (1*.*49M) 1.00× Static Binding 1,328.4 55.6% 1,123.9 575.5 1,123.9 1.60× MintZero (No Steal) 2,130.0 89.3% 700.9 593.6 660.9 **647.8** (1*.*73× faster) **1.63**× **MintZero** **2,170.7** **91.3%** **687.8** **533.4**
