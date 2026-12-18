---
title: "Harness-S: Learning from Sibling Harnesses for Generalizable Agent Training"
source: "Hugging Face Daily & Monthly Papers"
source_id: "huggingface-papers"
category: "paper"
url: "https://arxiv.org/pdf/2611.04277"
author: ""
published: "2026"
fetched_at: "2026-12-17T10:28:20+00:00"
tags: []
---

# Harness-S: Learning from Sibling Harnesses for Generalizable Agent Training

_Original: https://arxiv.org/pdf/2611.04277_

**Kangning Zhang**1, **Wenxiang Jiao**2,#, **Bowen Fang**3, **Shuai Shao**1, **Jiachen Zhu**1, **Rong Shan**1, **Shijian Wang**4, **Hao Wang**5, **Yuan Lu**2,#, **Weiwen Liu**1,#, **Weinan Zhang**1,#

1Shanghai Jiao Tong University, 2Xiaohongshu Inc., 3Zhongguancun Institute of Artificial Intelligence, 4Southeast University, 5Carnegie Mellon University

#Corresponding authors

Harness evolution from a common base exhibits *Locality*, *Complementarity*, and *Nonstationarity*: variants repair different failures, and their utility changes as the policy learns. Rather than seeking a universally superior harness, we introduce **Harness-S** to selectively rescue failures of a base execution system through **sibling harnesses** and transfer the resulting capabilities into a single policy that **remains effective under** **the original harness**. *Directional Harness Evolution* develops specialized **sibling harnesses** along distinct repair directions, forming a reusable *Sibling Harness Pool* that remains fixed during policy training. *Com-* *plementary Harness Rescue Training* invokes this pool only when all initial attempts under the base harness fail. The same policy generates fresh rollouts under selected auxiliary harnesses, and these trajectories replace the failed group for reinforcement learning. An *Adaptive Harness Router* selects the Top-k variants using *Harness Behavior Profiles* and voting across multiple LLMs. *Policy-aware profile re-anchoring* refreshes this evidence as the policy learns. Across AppWorld, SWE-Gym, and DBBench, the trained policy substantially outperforms policy-only training when returned to the original base harness. Behavioral analyses and held-out cases support the transfer of harness-elicited behaviors into the policy itself. Reusing the router for Rank-1 inference provides additional gains at the same executor rollout count.

**Contact:** zhangkangning@sjtu.edu.cn, wenxiangjiaonju@gmail.com, liuww@sjtu.edu.cn **Code:** https://github.com/DeepExperience/Harness-S **Keywords:** Language model agents, agent harnesses, reinforcement learning, harness complementarity, harness routing

## 1 Introduction

An agent’s behavior depends jointly on its model policy and its *harness*: the prompts, tool interfaces, context and memory mechanisms, and execution rules that govern interaction with the environment. Even with model weights held fixed, the harness shapes the information the policy receives and how its decisions become actions. ReAct demonstrates the value of interleaving reasoning and action (Yao et al., 2023b), while SWE-agent shows how the design of the agent–computer interface affects task execution (Yang et al., 2024b). Recent methods automate the optimization of prompts, workflows, and harness code from execution feedback (Hu et al., 2025; Zhang et al., 2025; Agrawal et al., 2026; Lee et al., 2026). A central question is whether specialized execution support can improve the policy itself, so that its benefits persist under the original harness.

We study harness evolution from a common base H0 within a single execution system, a setting motivated by recent work such as Meta-Harness (Lee et al., 2026), HarnessX (Chen et al., 2026b), and Life-Harness (Xu et al., 2026). We call the resulting variants *sibling harnesses*: they share the execution foundation of a complete system, such as DeepSeek Harness (DeepSeek-AI, 2026), while modifying how it supports the policy. Within this setting, we observe three properties:

- **Locality.** Harness edits often repair a subset of failures while introducing regressions on previously solved tasks (Figure 1a). Their effects depend on the failures being targeted, so successive variants develop distinct strengths.

- **Complementarity.** Sibling harnesses can recover one another’s errors. Their oracle union covers more tasks than individual variants or repeated sampling with H0 at the same rollout count (Figure 1b), showing the benefit of diverse execution behaviors.

Regressed Repaired Single *Hi*

*H*0 pass@*K*

Δ **Solved**

**11** **26**

**+15**

*H*1

60

**48.85%**

**16** **24**

**+8**

*H*2

**37.40%**

9 **19**

**+10**

*H*3

37.79%

20

31.68%

34.73%

**17** **20**

**+3**

*H*4

*H*1 *H*2

Rollout count *K*

## (a)  Locality

## (b)  Complementarity

*Hi* only Union (oracle)

*H*0 only

Both correct

Both wrong

Δ **Solved** Step

**65.65%**

**+15**

*H*1: 0

**58.02%**

**−1**

*H*1: 10

**−4**

*H*1: 20

**+6**

*H*2: 0

42.75% 44.66%

**+4**

*H*2: 10

35.50%

32.82%

*H*3

*H*4

**+1**

*H*2: 20

## (c)  Nonstationarity

**Figure 1 Locality, complementarity, and nonstationarity in harness evolution** (Qwen3.5-4B, AppWorld). (a) Repaired and regressed tasks relative to H0; ∆Solved denotes repaired minus regressed tasks. (b) Individual success rates (bars), oracle coverage using one rollout under each of H1, . . . , HK (purple), and H0 pass@K using the same number of rollouts (orange). (c) Paired outcomes for fixed harnesses as the policy is trained; ∆Solved is measured against H0 at each checkpoint.

- **Nonstationarity.** A harness’s utility changes as the executing policy learns. Its advantage over H0 can become a disadvantage, and the ranking of variants can reverse across policy checkpoints (Figure 1c).

These properties expose two limitations of harness optimization. **(i)** Combining local repairs into a universal harness is extremely difficult. Repairs may impose incompatible execution requirements, and even compatible edits can interfere with one another. A single accumulated design can therefore lose the strengths of its constituent variants. **(ii)** Coupled harness–policy evolution incurs substantial evolution cost and limits harness reuse. Alternating harness and policy updates (Chen et al., 2026b,c) requires repeated generation and validation of variants as earlier repairs become less useful to the changing policy. Gains achieved by the evolved pair may also fail to transfer when the policy returns to the base harness H0. We introduce **Harness-S** to selectively rescue failures of the base system with specialized sibling harnesses and *transfer the resulting capabilities into a single policy that remains effective under the* *original* H0.

**Directional Harness Evolution** first develops variants along distinct repair directions. Starting from H0, we diagnose failures in execution trajectories and let each child harness target a limited set of related causes. Joint validation coverage selects the next parent set; all executable, protocol-compliant variants are retained. The resulting large, reusable **Sibling Harness Pool** preserves distinct repair specializations and remains fixed throughout policy training.

**Complementary Harness Rescue Training** uses this pool to expand exploration on tasks the policy fails to solve with H0. When all initial rollouts for a task fail, the **Adaptive Harness Router** selects the Top-k auxiliary harnesses, and the same policy generates fresh rollouts under them from the task’s initial state. These rescue rollouts replace the failed group for reinforcement learning, allowing the shared policy to learn from its own actions under complementary execution support. The objective is to retain the acquired behaviors when the policy returns to H0.

The Adaptive Harness Router matches tasks to sibling harnesses using behavioral evidence and independent votes from multiple LLMs. *Harness Behavior Profiles* describe the task conditions under which each variant helps or hinders the current policy relative to H0. To account for nonstationarity, *policy-aware profile re-anchoring* periodically refreshes the profiles from current-policy validation trajectories, keeping routing aligned with the policy as it learns.

Our contributions are fourfold:

- We systematically identify *Locality*, *Complementarity*, and *Nonstationarity* in harness evolution and introduce **Harness-S** to learn complementary sibling capabilities in a single policy that remains effective under the original H0.

- We go *beyond the best harness* with **Directional Harness Evolution**: a pipeline that branches along distinct repair directions and preserves complementary variants in a reusable Sibling Harness Pool.

- **Complementary Harness Rescue Training** restores learning signals when all initial H0 attempts fail. The **Adaptive Harness Router** selects complementary siblings to recover successful alternatives and within-task reward contrasts for shared-policy optimization.

## a b c

**Offline Harness Evolution** **Complementary Harness Rescue Training** **Knowledge Transfer to Policy**

strong and diverse, a parent next round

H0

## Policy πθ

Train

task

+ H0

H1 H2 H3 H4

## Adaptive Harness

## Rescue group replaces base rollouts

H5 H6 H7 H8

## Router

same policy, one rollout each

H7 H2 H6

H7 H2 H6 H1 H5 H8 H3 H4

H9 H**10** H**11** H**12**

Profile re-anchoring at checkpoints

## Top-K

⋮

## Directional repair by distinct root cause

**How Router picks** K **harnesses for failed task** x

edit *H*1 root cause

H1

H7

guesses field names

read the H5 schema first

## Behavior profile

## Prefer When

## Base

stops after

keep paging

checking whether a desk was returned this month **Behavior** filters name & date jointly

H6 to the end

## policy

page one

agent step root-cause step failed run

## Avoid When

placing an order **Behavior** adds unrequested items

## Sibling Harness Pool

fixed during training

## Validation evidence

keeps every child that runs, from every round

## val. success

## similar tasks

H0 H1 H2 H3 H4 H5 H6 H7 H8 ⋯

update policy

**Learn from sibling harnesses** 1

## Sibling Harness Pool

rescue training

8 rollouts

## some succeed

H6 paginate every source

H7 filter name & date

## Trained

H8 complete the task

## all fail

## policy

**Useful behaviors become part of the policy.**

**Stronger policy under** H0 2

## AppWorld example: collect all promo codes

from inbox, spam, and archive; then submit.

**Base policy** H0 +

**Trained policy** H0 +

rank weight voter 3⁄4 1⁄2 1⁄4

Page 1 only

All pages

H7 H2 H6 H1 LLM1

H7 H6 H2 H5 LLM2

**Learned behavior persists under** H0.

H2 H7 H1 H6 LLM3

**Rank-1 adds further gains** 3

## Same trained

H7

H2

H6

⋯

## Top-K

+ H6 **policy** Rank-1 Additional task-specific gains (illustrative rollouts).

score

2.75

2.25

1.50

**Figure 2 Overview of Harness-S.** (a) Directional Harness Evolution develops distinct repairs and retains valid variants in a Sibling Harness Pool, fixed during policy training. (b) Complementary Harness Rescue Training routes all-failure tasks to Top-K auxiliary harnesses and updates the shared policy, with periodic profile re-anchoring. (c) Rescue training transfers knowledge from sibling harnesses into the shared policy, improving execution under the original H0; Rank-1 routing provides further gains (illustrative AppWorld example).

- Across AppWorld, SWE-Gym, and DBBench, Harness-S outperforms policy-only training under H0 at both model sizes. Behavioral analyses, held-out cases, and reduced routing dependence support capability transfer; Rank-1 routing adds gains, and improvements persist under unseen harnesses without further updates.

## 2 Related Work

### 2.1 Harness Evolution

Execution design shapes the behavior expressed by a language model, from reasoning and action representations (Yao et al., 2023b; Xu et al., 2023; Wang et al., 2024b) to interaction interfaces and search (Yang et al., 2024b; Zhou et al., 2024a). Automatic optimization extends this design space through instruction refinement (Yang et al., 2024a; Yuksekgonul et al., 2024), evolutionary prompt search (Fernando et al., 2023; Guo et al., 2025), and program compilation or reflective selection (Khattab et al., 2023; Agrawal et al., 2026). Memory, skill libraries, and context adaptation provide another route to improving execution from experience (Shinn et al., 2023; Wang et al., 2023, 2024c; Zhang et al., 2026f). At the system level, agent design and workflow search optimize executable structures (Hu et al., 2025; Zhang et al., 2025), while code evolution, end-to-end harness optimization, and runtime adaptation develop broader interventions (Zhang et al., 2026a; Lee et al., 2026; Xu et al., 2026). Harness-S uses directional evolution to retain complementary local repairs in a reusable sibling pool. The implementations remain fixed during policy training; their behavioral profiles are refreshed to track changes in utility as the shared policy learns.

### 2.2 Harness–Policy Optimization

Reinforcement learning improves agent behavior through outcome feedback (Shao et al., 2024; Wang et al., 2025; Feng et al., 2025; Wei et al., 2025), supported by executable environments and training interfaces (Pan et al., 2025; Luo et al., 2025). Interactive benchmarks cover web services (Yao et al., 2023a; Zhou et al., 2024b; Yao et al., 2024), applications and databases (Trivedi et al., 2024; Liu et al., 2025), and software engineering (Jimenez et al., 2024). Joint methods alternate harness and policy updates (Kim et al., 2026; Chen et al., 2026c), evolve matched pairs (Chen et al., 2026a), or learn runtime coordination (Ning et al., 2026). Model routing (Chen et al., 2023; Ong et al., 2025; Chen et al., 2024) and response ensembles (Jiang et al., 2023; Wang et al., 2024a) provide related approaches to allocating execution

resources.

HarnessBandit schedules one harness per optimizer step using learnability and gradient-based cross-harness transferability signals (Wei et al., 2026). HarnessX couples harness evolution with cross-harness GRPO over a shared replay buffer, grouping trajectories by task across harness and policy versions (Chen et al., 2026b). Harness-S instead asks whether specialized harnesses can selectively rescue failures of a base execution system and transfer the resulting capabilities into a single policy that remains effective under the original harness. Its allocation unit is a failed task under H0: only all-failure groups trigger fresh rollouts from the current policy across selected siblings in a fixed pool. Evaluation under H0 tests whether the resulting improvement survives removal of auxiliary execution support.

### 2.3 Recursive Self-Improvement

Recent surveys distinguish self-improvement by whether updates modify model parameters or the surrounding scaffold (Ren et al., 2026). Program-level approaches improve optimization code or agent logic that supports subsequent improvements (Zelikman et al., 2024; Yin et al., 2025; Zhang et al., 2026a). AIDE2applies this loop to research agents (Srikanth et al., 2026), while RRSI regularizes harness edits to favor transferable mechanisms (Xia et al., 2026). SpecForge refines behavioral specifications from execution feedback (Cheng et al., 2026); self-rewarding models and SEAL instead update parameters using self-generated rewards or adaptation data (Yuan et al., 2024; Zweiger et al., 2025). Harness-S uses a fixed sibling pool to rescue base-system failures and transfer the resulting behaviors into one policy; policy updates refresh the evidence used for later rescue allocation. Its self-improvement loop operates over policy parameters and experience selection, with a fixed optimizer, verifier, and training-time harness pool, rather than recursively redesigning the improvement algorithm. Appendix H further discusses agent RL training, knowledge transfer, harness editing, and reusable skills.

## 3 Harness-S

Harness-S uses selective rescue of H0 failures to transfer useful behaviors from sibling harnesses into a shared policy (Figure 2). Directional evolution builds a reusable pool of specialized variants; rescue training uses them to explore tasks that defeat the base harness. The Adaptive Harness Router selects variants using behavioral evidence that is refreshed as the policy learns, and can be reused at inference.

### 3.1 Policy, Harness, and Task Outcome

A policy and its harness jointly determine how an agent executes a task. For task x, the policy πθ generates a trajectory τ ∼pθ,H(· | x) under harness H, with verifier-defined outcome Rx(τ) ∈{0, 1}. The harness controls the context and execution rules through which the policy interacts with the environment. We define its utility for that policy and task as the expected success rate,

![Equation 1](assets/harness-s-learning-from-sibling-harnesses-for-generalizable-agent-training-ce650956/eq-01.png)

The Sibling Harness Pool H = {H0, H1, . . . , HM} contains variants descended from a common base H0. All variants share the execution foundation, environment interfaces, and task verifier, and use the same policy parameters. Their relative utility varies across tasks and policy checkpoints, motivating task-specific selection that adapts as the policy learns.

### 3.2 Directional Harness Evolution

Starting with P1 = {H0}, we execute each parent H ∈Pg on fresh training tasks to derive repair directions Dg(H). Each direction groups related local root causes supported by multiple failed tasks; the editor receives the parent and these causes:

![Equation 2](assets/harness-s-learning-from-sibling-harnesses-for-generalizable-agent-training-ce650956/eq-02.png)

where Edit(H, d) modifies the parent’s components to address the causes in d.

**Parent selection maximizes joint validation coverage.** We select at most B parents from Cvalid , this round’s g executable, protocol-compliant children. Let V(H) denote the validation tasks solved by H with the frozen policy:

![Equation 3](assets/harness-s-learning-from-sibling-harnesses-for-generalizable-agent-training-ce650956/eq-03.png)

Each task counts once, favoring parents that cover one another’s failures.

The Sibling Harness Pool retains all valid children, including those not selected as parents:

![Equation 4](assets/harness-s-learning-from-sibling-harnesses-for-generalizable-agent-training-ce650956/eq-04.png)

After T generations, H = HT is the fixed pool used for policy training. Appendices E and F report repair diversity and evolution prompts and settings.

### 3.3 Complementary Harness Rescue Training

Training uses the pool to revisit tasks that the policy fails to solve under H0. For each task x, the current policy generates K rollouts under H0, forming G0(x). If all attempts fail, the router selects a set S(s) K(x) of distinct auxiliary harnesses using the latest calibration s (Equation (10)). The same policy makes one fresh attempt under each selected harness from the task’s initial state, yielding GR(x). The group retained for training is

![Equation 5](assets/harness-s-learning-from-sibling-harnesses-for-generalizable-agent-training-ce650956/eq-05.png)

otherwise

**Complementarity gives the policy alternative paths through difficult tasks.** Rescue groups containing successes and failures provide reward contrasts absent from the initial attempts. For a retained group of trajectories τx,j, GRPO (Shao et al., 2024) assigns the relative advantage

![Equation 6](assets/harness-s-learning-from-sibling-harnesses-for-generalizable-agent-training-ce650956/eq-06.png)

Here ¯rx and σx are the group’s reward mean and standard deviation, and ϵ \> 0 stabilizes division. The shared optimizer forms training advantages Ax,j from these group-relative rewards and maximizes the clipped token objective

![Equation 7](assets/harness-s-learning-from-sibling-harnesses-for-generalizable-agent-training-ce650956/eq-07.png)

![Equation 8](assets/harness-s-learning-from-sibling-harnesses-for-generalizable-agent-training-ce650956/eq-08.png)

Here y is a policy token in its generating harness context cH. The ratio compares current parameters θ with pre-update parameters θold; η−, η+ are the clipping widths. Only policy tokens enter the objective. Algorithm 1 summarizes training; optimizer details appear in Appendix B.

### 3.4 Adaptive Harness Router

**Harness Behavior Profiles** describe when a sibling helps or hinders the current policy:

![Equation 9](assets/harness-s-learning-from-sibling-harnesses-for-generalizable-agent-training-ce650956/eq-09.png)

e = {When : w, Behavior : b}.

An LLM groups behavioral differences from paired validation trajectories into entries e, where w specifies the task condition and b the behavior relative to H0 (Appendix D).

**Voting aggregates independent LLM rankings.** Each of V voters uses the task, current profiles, validation success rates, and outcomes on similar tasks:

![Equation 10](assets/harness-s-learning-from-sibling-harnesses-for-generalizable-agent-training-ce650956/eq-10.png)

![Equation 11](assets/harness-s-learning-from-sibling-harnesses-for-generalizable-agent-training-ce650956/eq-11.png)

![Equation 12](assets/harness-s-learning-from-sibling-harnesses-for-generalizable-agent-training-ce650956/eq-12.png)

**Algorithm 1** Complementary Harness Rescue Training

**Require:** Policy πθ; fixed pool H; validation tasks

1: Construct profiles and validation evidence 2: **for** each training batch **do** Re-anchor profiles if calibration is due 3: **for** each task x in the batch **do** 4: Sample K rollouts under H0 as G0(x) 5: **if** all rollouts fail **then** 6:

Select S(s) K(x) with the router 7: Form GR(x) with one fresh rollout per harness 8: **end if** 9: Retain G(x) using Equation (5) 10: **end for** 11: Update θ on retained groups using GRPO 12:

13: **end for** 14: Re-anchor profiles with the final policy

Here ω decreases with rank and is zero for unlisted candidates; the selected K distinct harnesses generate GR(x) in Equation (5).

**Policy-aware profile re-anchoring** refreshes the router’s evidence at checkpoints s. With policy πθs frozen, we collect validation trajectories and outcomes E(s) under each Hi and recompute i

![Equation 13](assets/harness-s-learning-from-sibling-harnesses-for-generalizable-agent-training-ce650956/eq-13.png)

Paired executions share tasks, initial states, and execution limits. Profiles and validation statistics are refreshed together and used until the next checkpoint; test outcomes are excluded.

### 3.5 Knowledge Transfer to Policy

The trained policy πθ∗consolidates behaviors from sibling harnesses through rescue updates; these behaviors can persist under the original H0. The behavioral cases in RQ4 and reduced dependence on auxiliary harnesses in RQ5 (Sections 4.5 and 4.6) support this transfer.

**Rank-1 routing adds further gains** to the same trained policy. After final profile re-anchoring, we select from the full pool, including H0:

![Equation 14](assets/harness-s-learning-from-sibling-harnesses-for-generalizable-agent-training-ce650956/eq-14.png)

Selection precedes execution at a matched rollout count; Appendix C details voting.

## 4 Experiments

We examine whether complementary rescue improves agent performance and transfers useful behaviors into the policy:

- RQ1: Does Harness-S improve task success, including under the original H0?

- RQ2: Does complementary rescue provide better learning signals than resampling or fixed harness mixtures?

- RQ3: How do rescue allocation and profile re-anchoring affect recovery and final performance?

- RQ4: Which behaviors change under H0, and do rescue behaviors transfer to untrained instances?

- RQ5: Do router ranks predict performance, and how does routing benefit change after training?

- RQ6: Do policy improvements transfer to unseen harnesses without further updates?

**Table 1 Main results on long-horizon agent tasks.** All scores are percentages; higher means are better. Bold marks the best mean at each capacity among the compared non-frontier methods. Hbest is one selected harness held fixed across test tasks; Hrank1 is the router’s top-ranked harness selected separately for each task. DSH denotes DeepSeek Harness. Scores are averaged over three independent randomized runs, each with three executor rollouts per task. Harness-S entries report mean ± standard deviation across these runs.

AppWorld SWE-Gym DBBench Model / method Param. Test harness

Pass@3 Avg@3 Pass@3 Avg@3 Pass@3 Avg@3

*Frontier models* GPT-6-Sol — 82.82 76.34 53.13 47.50 71.33 68.89 DeepSeek-v4-Flash — 81.68 77.61 51.88 46.25 75.00 70.44 GLM-5.3-Flash — 80.15 65.65 46.88 43.13 76.67 72.11

![Equation 15](assets/harness-s-learning-from-sibling-harnesses-for-generalizable-agent-training-ce650956/eq-15.png)

*Base model and policy-only training* 4B 42.62 31.93 19.38 17.50 59.00 56.89 Base model 9B 50.00 39.69 23.13 20.63 63.00 60.22 4B 60.31 48.98 24.38 22.50 66.67 64.00 GRPO 9B 64.89 53.31 28.13 25.63 69.67 67.00 4B 61.83 51.91 25.63 23.33 67.33 64.67 GRPO (H0 rescue) 65.65 54.83 29.38 26.88 70.67 67.78 9B 4B 57.63 46.69 25.63 23.33 65.67 62.78 GRPO Mixed Harness (DSH H0 + Claude Code) 9B 62.21 50.89 29.38 26.88 68.67 65.89 4B 58.78 47.84 26.88 24.38 64.67 61.89 GRPO Mixed Harness (DSH H0 + Top-4) 9B 63.36 52.16 30.63 27.71 67.67 65.00

![Equation 16](assets/harness-s-learning-from-sibling-harnesses-for-generalizable-agent-training-ce650956/eq-16.png)

![Equation 17](assets/harness-s-learning-from-sibling-harnesses-for-generalizable-agent-training-ce650956/eq-17.png)

![Equation 18](assets/harness-s-learning-from-sibling-harnesses-for-generalizable-agent-training-ce650956/eq-18.png)

![Equation 19](assets/harness-s-learning-from-sibling-harnesses-for-generalizable-agent-training-ce650956/eq-19.png)

![Equation 20](assets/harness-s-learning-from-sibling-harnesses-for-generalizable-agent-training-ce650956/eq-20.png)

*Frozen policy + harness evolution* 4B 48.09 36.26 21.88 20.00 62.67 60.11 Meta-Harness 9B 53.44 42.88 25.63 23.13 65.67 62.78 4B 56.87 45.42 25.00 23.75 69.33 66.78 Harness-S (HE only) 9B 61.45 50.13 29.38 27.08 72.67 69.78

![Equation 21](assets/harness-s-learning-from-sibling-harnesses-for-generalizable-agent-training-ce650956/eq-21.png)

![Equation 22](assets/harness-s-learning-from-sibling-harnesses-for-generalizable-agent-training-ce650956/eq-22.png)

*Policy–harness co-evolution* 4B 63.36 52.93 29.38 26.88 70.67 68.11 WHALE 9B 68.70 58.02 33.75 30.63 74.00 71.11 4B 59.54 49.75 27.50 25.00 69.00 66.22 HarnessForge 9B 64.89 54.83 31.25 28.54 72.00 69.22

![Equation 23](assets/harness-s-learning-from-sibling-harnesses-for-generalizable-agent-training-ce650956/eq-23.png)

![Equation 24](assets/harness-s-learning-from-sibling-harnesses-for-generalizable-agent-training-ce650956/eq-24.png)

*Harness-S: offline evolution + policy training* 4B 67.56 ± 1.87 56.87 ± 1.47 38.75 ± 2.22 28.75 ± 1.73 73.33 ± 2.36 71.00 ± 1.84

![Equation 25](assets/harness-s-learning-from-sibling-harnesses-for-generalizable-agent-training-ce650956/eq-25.png)

**Harness-S** 9B 72.52 ± 1.65 62.34 ± 1.28 40.00 ± 2.04 32.50 ± 1.51 76.33 ± 2.13 73.44 ± 1.67 4B **68.32** ± 1.74 **61.45** ± 1.35 **42.50** ± 2.04 **32.29** ± 1.64 **75.00** ± 2.23 **72.67** ± 1.75 **Harness-S** 9B **75.19** ± 1.56 **67.05** ± 1.20 **43.75** ± 1.84 **36.25** ± 1.45 **78.00** ± 1.96 **75.67** ± 1.55

![Equation 26](assets/harness-s-learning-from-sibling-harnesses-for-generalizable-agent-training-ce650956/eq-26.png)

### 4.1 Experimental Setup

**We evaluate Qwen3.5-4B and Qwen3.5-9B on AppWorld (Trivedi et al.**, **2024), DBBench (Liu et al.**, **2025),** **and SWE-Gym (Pan et al.**, **2025), covering application APIs, databases, and software engineering.** Harness editing and policy optimization use training tasks; validation tasks guide complementary parent selection and profile anchoring. Pass@3 measures the fraction of tasks solved at least once, and Avg@3 averages success over three rollouts per task. Main-table scores are means over three independent randomized runs, with across-run standard deviations for Harness-S. Routed evaluation selects one harness before each task’s three attempts. All experiments use eight NVIDIA H800 GPUs.

**Our comparisons distinguish policy learning, harness evolution, and joint harness–policy adaptation (Ta-** **ble** 1**).** The GRPO controls include H0 rescue and fixed mixtures with Claude Code or sibling harnesses, all evaluated under H0. WHALE uses rejection-sampling fine-tuning and HarnessForge adapts branch-specific policies; the GRPO controls share our optimizer. Meta-Harness, WHALE, and HarnessForge use one selected Hbest across test tasks; Hrank1 denotes task-specific selection. Harness-S (HE only) freezes the starting policy, while full Harness-S evaluates the same trained checkpoint under H0 and Hrank1 to distinguish retained policy improvement from inference-time support.

GRPO (*H*0 rescue) GRPO Harness-S

GRPO Mixed Harness (DSH *H*0 + Claude Code)

100%

100%

75%

75%

50%

50%

25%

25%

0%

0%

1–10 11–20 21–30 31–40 Training stage

1–10 11–20 21–30 31–40 Training stage

GRPO Mixed Harness (DSH *H*0 + Top-4)

70%

60%

50%

40%

30%

20%

Training step

**(c)** *H*0 **validation success** **(b) Effective training-token share** **(a) Effective Group rate**

**Figure 3** Training signals and policy improvement for Qwen3.5-4B on AppWorld. (a) Fraction of effective groups containing both successes and failures. (b) Fraction of retained policy tokens belonging to these effective groups. Both quantities are aggregated within each ten-step stage. (c) Checkpoint success on the same validation set under H0.

**GRPO with** H0 **rescue and Harness-S share the all-failure trigger and per-task rescue allocation; their total** **sampling differs with rescue frequency.** Dataset splits and implementation protocols appear in Appendices A and C, with costs reported in Appendix G.

### 4.2 Overall Performance (RQ1)

**Harness-S outperforms policy-only training, frozen-policy harness optimization, and joint adaptation** **under both** H0 **and** Hrank1 **(Table** 1**).** The routed 4B policy exceeds 9B GRPO with H0 rescue on every reported metric; the routed 9B policy also exceeds the frontier-model references on DBBench.

**The gains combine retained policy improvement with better execution support.** Harness-S outperforms plain GRPO and GRPO with H0 rescue across all benchmark–capacity settings under H0, indicating a benefit beyond additional sampling. With the policy frozen, Harness-S (HE only) outperforms Meta-Harness, supporting the value of the sibling pool and task-specific selection. Routing the trained policy further improves both metrics in every setting without increasing the executor rollout count. On AppWorld 4B, Harness-S outperforms H0 rescue with fewer rollouts and less training GPU time (Appendix G). Its full-pipeline GPU hours and external-model token use fall within the range of the joint-adaptation baselines.

### 4.3 Learning Mechanism (RQ2)

**Selective rescue supplies more within-task reward contrast than additional sampling or fixed harness** **mixtures.** Figure 3 compares Qwen3.5-4B on AppWorld under GRPO, H0 rescue, the two fixed mixtures, and Harness- S. The *Effective Group* (EG) rate measures the fraction of retained groups containing both successes and failures. Harness-S leads in every stage, reaching 79.38% over the full run versus 70.94% for GRPO with H0 rescue and 64.69% for standard GRPO. All-failure groups provide no within-task reward contrast; recovering some of these tasks supplies alternatives that GRPO can reinforce. Both fixed mixtures remain close to standard GRPO, suggesting that harness diversity is more useful when directed toward tasks on which the base group fails.

**Effective groups also account for a larger share of the retained training tokens.** The *effective training-token* *share* counts policy tokens in effective groups relative to all retained policy tokens, accounting for differences in trajectory length. Harness-S has the highest share throughout training, reaching 80.88% overall compared with 72.68% for GRPO with H0 rescue. Its advantage therefore extends to the tokens used for optimization, accounting for the lengths of successful and unsuccessful trajectories.

**These training advantages accompany stronger policy performance under** H0. From the same starting policy, Harness-S leads at every subsequent validation checkpoint and finishes at 63.33%, compared with 54.00% for GRPO with H0 rescue and 48.00% for GRPO. Both fixed mixtures finish below GRPO despite intermediate gains from the

**Table 2** Rescue success and final test performance on AppWorld (Qwen3.5-4B), in percent. Rule Router uses no Harness Behavior Profiles. Top-8 Fixed uses unchanged profiles; Top-8 Adaptive (Harness-S) uses profile re-anchoring. Bold marks the best result; — denotes no rescue.

Top-8 Top-8 Top-4 Rule Router Random GRPO Harness (w/o Profile) Fixed Adaptive

![Equation 27](assets/harness-s-learning-from-sibling-harnesses-for-generalizable-agent-training-ce650956/eq-27.png)

*Rescue success by training stage* Steps 1–10 — 25.00 40.00 43.48 35.71 **52.38** Steps 11–20 — 18.18 26.67 43.75 24.24 **66.67** Steps 21–30 — 20.00 27.78 38.89 26.67 **45.71** Steps 31–40 — 25.00 44.44 33.33 38.89 **50.00**

*Final test performance* Pass@3 60.31 62.98 66.41 65.65 64.50 **67.56** Avg@3 48.98 50.76 52.93 55.60 52.16 **56.87**

**Table 3** Behavior frequencies under H0 (%). An LLM labels complete evaluation trajectories; percentages report the fraction exhibiting each behavior. Arrows indicate preferred directions.

Behavior Base GRPO Harness-S

*AppWorld* Schema lookup before first API use ↑ 22.9 38.2 67.6 Multiple API calls in one execute block ↑ 24.8 20.5 31.5 Explicit pagination loops ↑ 13.8 33.5 38.3 Repeated execute code ↓ 15.4 30.1 9.8 Read-back after the last write ↑ 69.2 56.9 69.4

*SWE-Gym* Agent-written assertion checks ↑ 10.2 11.2 18.4 Switch to assertions after blocked tests ↑ 15.4 13.3 48.5 Fail-edit-retest of the same target ↑ 9.2 18.2 24.1 Diff inspection after the last edit ↑ 16.3 23.5 27.5

Claude Code mixture. The results support selective rescue as a source of learning signals whose benefits persist after auxiliary harness support is removed.

### 4.4 Rescue Strategies (RQ3)

**Task-specific allocation and profile refresh improve rescue at a fixed rollout budget (AppWorld, Qwen3.5-** **4B; Table** 2**).** Random Harness samples pool members, while Rule Router (without Profiles) ranks them by success on similar validation tasks. LLM Router (4 × 2) allocates two rollouts to each of four selected harnesses; Top-8 allocates one to each of eight, keeping the rescue rollout budget fixed. The fixed-profile Top-8 variant keeps its profiles unchanged, while Harness-S re-anchors them during training. Rescue success measures the fraction of rescuetriggering tasks with at least one successful rollout (Appendix C).

**Task-specific selection improves rescue success across training stages.** Both rule-based and LLM-guided strategies outperform random selection throughout training. Top-8 Adaptive also exceeds LLM Router (4 × 2), suggesting that broader harness exploration recovers more failures than repeated sampling from fewer harnesses. Under the same final AppWorld policy, individual siblings repair 11–15 base-harness failures, while the nine analyzed siblings repair 29 in union (Appendix E). This is coverage obtained by executing each sibling once; routing must select candidates before observing their outcomes.

**Adaptive profiles improve routing over a fixed-profile Top-8 variant.** With the rollout allocation held at one attempt per selected harness, re-anchoring yields higher rescue success in all four stages and improves final Avg@3 by 4.71 percentage points. This comparison supports updating the router’s behavioral evidence as the policy learns.

**All evaluated rescue strategies improve final test performance over GRPO, with Top-8 Adaptive achieving** **the highest Pass@3 and Avg@3.** The remaining strategies show a tradeoff: Rule Router achieves higher Pass@3 than LLM Router (4 × 2), but lower Avg@3. Rescue success therefore does not fully determine the downstream ranking, although Top-8 performs best on both recovery during training and final test success.

**Table 4** Two AppWorld behavior-transfer cases. All eight initial H0 attempts fail in training; the successful rescue enters an applied policy update. Held-out comparisons use H0.

Stage Observed execution

**Case 1: Set intersection (held-out test instance)** Training rescue H2 selects liked songs that also occur in the library or playlists, then updates and sends the draft. This successful rollout is used at update 10. GRPO Uses a union of liked songs and the other sources, sending an overinclusive list. **Failure.** Harness-S Applies the intersection to the new song instances and sends the correct email. **Success.**

**Case 2: Account recovery (held-out validation instance)** Training rescue H5 completes a Venmo account workflow: reads email codes, resets the password, and verifies login. This successful rollout is used at update 3. GRPO On the Amazon instance, requests a reset code and reads the inbox but leaves the password unchanged. **Failure.** Harness-S Reads the new codes, resets the Amazon password, and verifies access with the new credentials. **Success.**

**Table 5** AppWorld router rankings before and after Harness-S training (Qwen3.5-4B; %). Each harness receives three rollouts per task. H0 rate is the task fraction placing H0 at that rank (—: fixed baseline). Bold marks best task scores.

Before training After training Harness

Pass@3 Avg@3 H0 rate Pass@3 Avg@3 H0 rate

42.62 31.93 — 67.56 56.87 — Rank-1 1.53 22.52 **56.87** **45.42** **68.32** **61.45** Rank-2 53.44 42.11 6.87 66.03 55.60 14.89 Rank-3 50.38 39.19 4.96 64.89 54.20 13.36

![Equation 28](assets/harness-s-learning-from-sibling-harnesses-for-generalizable-agent-training-ce650956/eq-28.png)

### 4.5 Policy Behavior (RQ4)

**Harness-S changes how the policy gathers evidence and completes actions under** H0. Table 3 compares concrete workflows of the base, GRPO, and Harness-S policies. On AppWorld, Harness-S consults API schemas before first use more often than GRPO and repeats execute code less often, while also increasing pagination, multi-call execution, and read-back after writes. These shifts suggest greater use of interface information and state verification, rather than a uniform increase in tool activity. The frequencies describe behavior, not correctness: more calls or checks are useful only when they serve the task.

**The SWE-Gym trajectories show more explicit verification and recovery from blocked tests.** Harness-S more often writes assertion checks, revisits a failed target after editing, and inspects the final diff. When tests are blocked, switching to assertions occurs in 48.5% of Harness-S cases versus 13.3% for GRPO. These patterns describe alternative ways to validate a patch when the standard test workflow is unavailable.

**Successful rescue behaviors also reappear on untrained instances after auxiliary support is removed.** Table 4 traces two AppWorld cases from successful training rescues to held-out execution under H0. The trained policy preserves a set-intersection constraint and completes a feedback-dependent account-recovery workflow where GRPO fails. The first case concerns applying the same selection rule to new task instances; the second carries a recovery procedure from Venmo to Amazon, including password reset and verification. They illustrate transfer of both a task constraint and a multi-step procedure across distinct executions. Both successful rescues entered a policy update, and the corresponding behavior later appears on a different instance under H0. These cases connect auxiliary execution experience to behavior retained by the policy after the specialized support is removed.

### 4.6 Router Effectiveness (RQ5)

**The router’s ranking predicts execution quality before and after training.** Table 5 compares Qwen3.5-4B under H0 and three task-specific router ranks, each evaluated with three rollouts per task. Both Pass@3 and Avg@3 decrease from Rank-1 to Rank-3 before and after training. All three ranked choices outperform H0 before training, showing the value of specialized execution support for the initial policy. The preserved ordering indicates that routing

Base GRPO Mixed Harness

## AppWorld

80%

+7.25

+9.16 +4.96

40%

0% OpenClaw

DSH *H*0 Claude

Code

GRPO Harness-S

## SWE-Gym

80%

+14.37 +12.50 +10.62

40%

0% OpenClaw

DSH *H*0 Claude

Code

**Figure 4** Cross-harness Pass@3 of Qwen3.5-4B. Mixed-harness GRPO uses DSH H0 and Claude Code. Annotations show Harness-S gains over GRPO in percentage points.

remains useful as the policy improves.

**Training makes** H0 **a more frequent leading choice.** The fraction of tasks placing H0 at Rank-1 rises from 1.53% to 22.52%; its selection rates at Rank-2 and Rank-3 also increase. The largest increase occurs at Rank-1, showing that H0 more often becomes the router’s preferred execution choice. This increased preference for the base harness is consistent with reduced dependence on auxiliary execution support.

**The trained policy retains much of the routed advantage under the original harness.** The Rank-1 margin over H0 shrinks from 14.21 to 0.76 points in Pass@3 and from 13.49 to 4.58 points in Avg@3. The trained policy under H0 also overtakes Rank-2 and Rank-3 on both metrics. Together with the cases in Section 4.5, these performance and routing changes support the internalization of behaviors elicited during rescue. Rank-1 retains an advantage in the reported means; its larger remaining Avg@3 margin suggests that task-specific execution support still improves consistency across attempts.

### 4.7 Cross-Harness Generalization (RQ6)

**Harness-S retains its performance advantage under external execution harnesses without further policy** **updates.** Figure 4 compares the Qwen3.5-4B policies on AppWorld and SWE-Gym under DSH H0, Claude Code, and OpenClaw. Harness-S achieves the highest Pass@3 across all evaluated benchmarks and execution harnesses.

**Cross-harness transfer preserves the gains without eliminating sensitivity to the execution interface.** Harness-S also exceeds mixed-harness GRPO under Claude Code and OpenClaw, indicating that fixed mixing is insufficient to match its transfer performance. Harness-S nevertheless scores below DSH H0 on both external harnesses and benchmarks. The results suggest that complementary rescue develops behaviors useful beyond the training harness, while execution support continues to influence how reliably those behaviors succeed.

## 5 Conclusion and Future Directions

Harness-S trains a shared policy to retain capabilities elicited by complementary sibling harnesses under the original H0. Directional evolution preserves distinct repair strategies, while selective rescue recovers learning signals from base-harness failures. Across AppWorld, SWE-Gym, and DBBench, gains persist under H0; behavioral analyses support transfer, and Rank-1 routing improves inference. Future work will study lasting transfer and efficient pool reuse across policies. We will study how independently developed harnesses exchange task state across execution interfaces. Harness Scaling experiments will measure how additional repair diversity affects policy gains and calibration cost.

## References

Rishabh Agarwal, Nino Vieillard, Yongchao Zhou, Piotr Stanczyk, Sabela Ramos, Matthieu Geist, and Olivier Bachem. On-Policy Distillation of Language Models: Learning from Self-Generated Mistakes, 2024. https://arxiv.org/abs/2306.13649.

Lakshya A Agrawal, Shangyin Tan, Dilara Soylu, Noah Ziems, Rishi Khare, Krista Opsahl-Ong, Arnav Singhvi, Herumb Shandilya, Michael J Ryan, Meng Jiang, Christopher Potts, Koushik Sen, Alexandros G. Dimakis, Ion Stoica, Dan Klein, Matei Zaharia, and Omar Khattab. GEPA: Reflective Prompt Evolution Can Outperform Reinforcement Learning, 2026.

Marcin Andrychowicz, Filip Wolski, Alex Ray, Jonas Schneider, Rachel Fong, Peter Welinder, Bob McGrew, Josh Tobin, Pieter Abbeel, and Wojciech Zaremba. Hindsight Experience Replay, 2018. https://arxiv.org/abs/1707.01495.

Thomas Anthony, Zheng Tian, and David Barber. Thinking Fast and Slow with Deep Learning and Tree Search, 2017. https: //arxiv.org/abs/1705.08439.

Jose A. Arjona-Medina, Michael Gillhofer, Michael Widrich, Thomas Unterthiner, Johannes Brandstetter, and Sepp Hochreiter. RUDDER: Return Decomposition for Delayed Rewards, 2019. https://arxiv.org/abs/1806.07857.

Tianle Cai, Xuezhi Wang, Tengyu Ma, Xinyun Chen, and Denny Zhou. Large Language Models as Tool Makers, 2024. https: //arxiv.org/abs/2305.17126.

Dian Chen, Brady Zhou, Vladlen Koltun, and Philipp Krähenbühl. Learning by Cheating, 2019. https://arxiv.org/abs/1912.12294.

Kevin Chen, Marco Cusumano-Towner, Brody Huval, Aleksei Petrenko, Jackson Hamburger, Vladlen Koltun, and Philipp Krähenbühl. Reinforcement Learning for Long-Horizon Interactive LLM Agents, 2025. https://arxiv.org/abs/2502.01600.

Lingjiao Chen, Matei Zaharia, and James Zou. FrugalGPT: How to Use Large Language Models While Reducing Cost and Improving Performance, 2023.

Mingju Chen, Can Lv, Guibin Zhang, Heng Chang, and Shiji Zhou. HarnessForge: Joint Harness and Policy Evolution for Adaptive Agent Systems, 2026a.

Shuhao Chen, Weisen Jiang, Baijiong Lin, James T. Kwok, and Yu Zhang. RouterDC: Query-Based Router by Dual Contrastive Learning for Assembling Large Language Models, 2024.

Tingyang Chen, Shuo Lu, Kang Zhao, Weicheng Meng, Hanlin Teng, Tianhao Li, Chao Li, Xule Liu, Jian Liang, Zhizhong Zhang, Yuan Xie, Heng Qu, Kun Shao, and Jian Luan. HarnessX: A Composable, Adaptive, and Evolvable Agent Harness Foundry, 2026b.

Zhengyu Chen, Teng Xiao, Huaisheng Zhu, Yige Yuan, Luan Zhang, and Jingang Wang. Co-Harness: Co-Evolving Harnesses and Model Weights for LLM Agents, 2026c.

Yutong Cheng, Haifeng Chen, Peng Gao, and Wei Cheng. SpecForge: Recursive Self-Improvement for Coding Agents via Behav-

ioral Specifications, 2026.

DeepSeek-AI. DeepSeek Harness: Everything is a Plugin. Open-source software, 2026. https://www.deepseek.com/harness/en/. Accessed: 2026-10-19.

Adrien Ecoffet, Joost Huizinga, Joel Lehman, Kenneth O. Stanley, and Jeff Clune. Go-Explore: a New Approach for Hard- Exploration Problems, 2021. https://arxiv.org/abs/1901.10995.

Jiazhan Feng, Shijue Huang, Xingwei Qu, Ge Zhang, Yujia Qin, Baoquan Zhong, Chengquan Jiang, Jinxin Chi, and Wanjun Zhong. ReTool: Reinforcement Learning for Strategic Tool Use in LLMs, 2025.

Chrisantha Fernando, Dylan Banarse, Henryk Michalewski, Simon Osindero, and Tim Rocktäschel. Promptbreeder: Self- Referential Self-Improvement Via Prompt Evolution, 2023.

Yuxian Gu, Li Dong, Furu Wei, and Minlie Huang. MiniLLM: On-Policy Distillation of Large Language Models, 2026. https: //arxiv.org/abs/2306.08543.

Qingyan Guo, Rui Wang, Junliang Guo, Bei Li, Kaitao Song, Xu Tan, Guoqing Liu, Jiang Bian, and Yujiu Yang. EvoPrompt: Connecting LLMs with Evolutionary Algorithms Yields Powerful Prompt Optimizers, 2025.

Geoffrey Hinton, Oriol Vinyals, and Jeff Dean. Distilling the Knowledge in a Neural Network, 2015. https://arxiv.org/abs/1503. 02531.

Cheng-Yu Hsieh, Chun-Liang Li, Chih-Kuan Yeh, Hootan Nakhost, Yasuhisa Fujii, Alexander Ratner, Ranjay Krishna, Chen-Yu Lee, and Tomas Pfister. Distilling Step-by-Step! Outperforming Larger Language Models with Less Training Data and Smaller Model Sizes, 2023. https://arxiv.org/abs/2305.02301.

Shengran Hu, Cong Lu, and Jeff Clune. Automated Design of Agentic Systems, 2025.

Dongfu Jiang, Xiang Ren, and Bill Yuchen Lin. LLM-Blender: Ensembling Large Language Models with Pairwise Ranking and Generative Fusion, 2023.

Carlos E. Jimenez, John Yang, Alexander Wettig, Shunyu Yao, Kexin Pei, Ofir Press, and Karthik Narasimhan. SWE-bench: Can Language Models Resolve Real-World GitHub Issues?, 2024.

Bowen Jin, Hansi Zeng, Zhenrui Yue, Jinsung Yoon, Sercan Arik, Dong Wang, Hamed Zamani, and Jiawei Han. Search-R1: Training LLMs to Reason and Leverage Search Engines with Reinforcement Learning, 2025. https://arxiv.org/abs/2503.09516.

Omar Khattab, Arnav Singhvi, Paridhi Maheshwari, Zhiyuan Zhang, Keshav Santhanam, Sri Vardhamanan, Saiful Haq, Ashutosh Sharma, Thomas T. Joshi, Hanna Moazam, Heather Miller, Matei Zaharia, and Christopher Potts. DSPy: Compiling Declarative Language Model Calls into Self-Improving Pipelines, 2023.

Haechan Kim, Yoonho Lee, Gisang Lee, Chelsea Finn, and Kangwook Lee. WHALE: A Simple Recipe for Joint Harness-Weight Optimization, 2026.

Yoon Kim and Alexander M. Rush. Sequence-Level Knowledge Distillation, 2016. https://arxiv.org/abs/1606.07947.

Yoonho Lee, Roshen Nair, Qizheng Zhang, Kangwook Lee, Omar Khattab, and Chelsea Finn. Meta-Harness: End-to-End Optimization of Model Harnesses, 2026.

Qingyao Li, Wenxiang Jiao, Shuai Shao, Kangning Zhang, Yuan Lu, Yi Guo, Weiwen Liu, Weinan Zhang, and Yong Yu. SkillGate: Training In-Policy Skill Selection in Long-Horizon Agents, 2026. https://arxiv.org/abs/2608.18852.

Xiao Liu, Hao Yu, Hanchen Zhang, Yifan Xu, Xuanyu Lei, Hanyu Lai, Yu Gu, Hangliang Ding, Kaiwen Men, Kejuan Yang, Shudan Zhang, Xiang Deng, Aohan Zeng, Zhengxiao Du, Chenhui Zhang, Sheng Shen, Tianjun Zhang, Yu Su, Huan Sun, Minlie Huang, Yuxiao Dong, and Jie Tang. AgentBench: Evaluating LLMs as Agents, 2025.

David Lopez-Paz, Léon Bottou, Bernhard Schölkopf, and Vladimir Vapnik. Unifying distillation and privileged information, 2016.

https://arxiv.org/abs/1511.03643.

Xufang Luo, Yuge Zhang, Zhiyuan He, Zilong Wang, Siyun Zhao, Dongsheng Li, Luna K. Qiu, and Yuqing Yang. Agent Lightning: Train ANY AI Agents with Reinforcement Learning, 2025.

Reiichiro Nakano, Jacob Hilton, Suchir Balaji, Jeff Wu, Long Ouyang, Christina Kim, Christopher Hesse, Shantanu Jain, Vineet Kosaraju, William Saunders, Xu Jiang, Karl Cobbe, Tyna Eloundou, Gretchen Krueger, Kevin Button, Matthew Knight, Benjamin Chess, and John Schulman. WebGPT: Browser-assisted question-answering with human feedback, 2022. https://arxiv.org/abs/ 2112.09332.

Xuying Ning, Dongqi Fu, Tianxin Wei, Yuanchen Bei, Xiyuan Yang, Wujiang Xu, Yueqi Song, Bingxuan Li, Zihao Li, Hanqing Zeng, Xiang Shen, Yajuan Wang, Yifan Wu, Qifan Wang, Jiayi Liu, Hong Li, Yinglong Xia, Xiangjun Fan, Hanghang Tong, and Jingrui He. EvoHarness-RL: Learning Runtime Harness Coordination for Self-Evolving Agents, 2026.

Isaac Ong, Amjad Almahairi, Vincent Wu, Wei-Lin Chiang, Tianhao Wu, Joseph E. Gonzalez, M Waleed Kadous, and Ion Stoica. RouteLLM: Learning to Route LLMs with Preference Data, 2025.

Jiayi Pan, Xingyao Wang, Graham Neubig, Navdeep Jaitly, Heng Ji, Alane Suhr, and Yizhe Zhang. Training Software Engineering Agents and Verifiers with SWE-Gym, 2025.

Zhe Ren, Yimeng Chen, Dandan Guo, Guowei Rong, Tonghui Li, R. B. Xiong, Qingfeng Lan, Wenyi Wang, Li Nanbo, Yibo Yang, Mingchen Zhuge, and Jürgen Schmidhuber. Self-Improvements in Modern Agentic Systems: A Survey, 2026.

Stephane Ross, Geoffrey J. Gordon, and J. Andrew Bagnell. A Reduction of Imitation Learning and Structured Prediction to No- Regret Online Learning, 2011. https://arxiv.org/abs/1011.0686.

Andrei A. Rusu, Sergio Gomez Colmenarejo, Caglar Gulcehre, Guillaume Desjardins, James Kirkpatrick, Razvan Pascanu, Volodymyr Mnih, Koray Kavukcuoglu, and Raia Hadsell. Policy Distillation, 2016. https://arxiv.org/abs/1511.06295.

Timo Schick, Jane Dwivedi-Yu, Roberto Dessì, Roberta Raileanu, Maria Lomeli, Luke Zettlemoyer, Nicola Cancedda, and Thomas Scialom. Toolformer: Language Models Can Teach Themselves to Use Tools, 2023. https://arxiv.org/abs/2302.04761.

Simon Schmitt, Jonathan J. Hudson, Augustin Zidek, Simon Osindero, Carl Doersch, Wojciech M. Czarnecki, Joel Z. Leibo, Heinrich Kuttler, Andrew Zisserman, Karen Simonyan, and S. M. Ali Eslami. Kickstarting Deep Reinforcement Learning, 2018. https: //arxiv.org/abs/1803.03835.

John Schulman, Filip Wolski, Prafulla Dhariwal, Alec Radford, and Oleg Klimov. Proximal Policy Optimization Algorithms, 2017.

Shuai Shao, Kangning Zhang, Qingyao Li, Shijian Wang, Hao Wang, Wenxiang Jiao, Yuan Lu, Yi Guo, Weiwen Liu, and Weinan Zhang. Harness-R1: Learning to Edit Executable Runtime Harnesses from Agent Failure Trajectories. *arXiv preprint* *arXiv:2608.02276*, 2026. https://arxiv.org/abs/2608.02276.

Zhihong Shao, Peiyi Wang, Qihao Zhu, Runxin Xu, Junxiao Song, Xiao Bi, Haowei Zhang, Mingchuan Zhang, Y. K. Li, Y. Wu, and Daya Guo. DeepSeekMath: Pushing the Limits of Mathematical Reasoning in Open Language Models, 2024.

Noah Shinn, Federico Cassano, Edward Berman, Ashwin Gopinath, Karthik Narasimhan, and Shunyu Yao. Reflexion: Language Agents with Verbal Reinforcement Learning, 2023.

Dhruv Srikanth, Bingchen Zhao, Dixing Xu, Yuxiang Wu, and Zhengyao Jiang. Recursive self-improvement of AI research agents, 2026.

Harsh Trivedi, Tushar Khot, Mareike Hartmann, Ruskin Manku, Vinty Dong, Edward Li, Shashank Gupta, Ashish Sabharwal, and Niranjan Balasubramanian. AppWorld: A Controllable World of Apps and People for Benchmarking Interactive Coding Agents, 2024.

Guanzhi Wang, Yuqi Xie, Yunfan Jiang, Ajay Mandlekar, Chaowei Xiao, Yuke Zhu, Linxi Fan, and Anima Anandkumar. Voyager: An Open-Ended Embodied Agent with Large Language Models, 2023.

Junlin Wang, Jue Wang, Ben Athiwaratkun, Ce Zhang, and James Zou. Mixture-of-Agents Enhances Large Language Model Capabilities, 2024a.

Xingyao Wang, Yangyi Chen, Lifan Yuan, Yizhe Zhang, Yunzhu Li, Hao Peng, and Heng Ji. Executable Code Actions Elicit Better LLM Agents, 2024b.

Zihan Wang, Kangrui Wang, Qineng Wang, Pingyue Zhang, Linjie Li, Zhengyuan Yang, Xing Jin, Kefan Yu, Minh Nhat Nguyen, Licheng Liu, Eli Gottlieb, Yiping Lu, Kyunghyun Cho, Jiajun Wu, Li Fei-Fei, Lijuan Wang, Yejin Choi, and Manling Li. RAGEN: Understanding Self-Evolution in LLM Agents via Multi-Turn Reinforcement Learning, 2025.

Zora Zhiruo Wang, Jiayuan Mao, Daniel Fried, and Graham Neubig. Agent Workflow Memory, 2024c.

Hongliang Wei, Xiaobing Tu, Yinggui Wang, Zhengxi Liu, Rongkun Xue, Jinkui Ren, Xiantao Zhang, Debin Zhao, and Xiaopeng Fan. HarnessBandit: Joint Learnability-Transferability Scheduling for Multi-Harness Agentic Reinforcement Learning, 2026.

Yuxiang Wei, Olivier Duchenne, Jade Copet, Quentin Carbonneaux, Lingming Zhang, Daniel Fried, Gabriel Synnaeve, Rishabh Singh, and Sida I. Wang. SWE-RL: Advancing LLM Reasoning via Reinforcement Learning on Open Software Evolution, 2025.

Qingyun Wu, Gagan Bansal, Jieyu Zhang, Yiran Wu, Beibin Li, Erkang Zhu, Li Jiang, Xiaoyun Zhang, Shaokun Zhang, Jiale Liu, Ahmed Hassan Awadallah, Ryen W White, Doug Burger, and Chi Wang. AutoGen: Enabling Next-Gen LLM Applications via Multi-Agent Conversation, 2023. https://arxiv.org/abs/2308.08155.

Zhiheng Xi, Jixuan Huang, Chenyang Liao, Baodai Huang, Honglin Guo, Jiaqi Liu, Rui Zheng, Junjie Ye, Jiazheng Zhang, Wenxiang Chen, Wei He, Yiwen Ding, Guanyu Li, Zehui Chen, Zhengyin Du, Xuesong Yao, Yufei Xu, Jiecao Chen, Tao Gui, Zuxuan Wu,

Qi Zhang, Xuanjing Huang, and Yu-Gang Jiang. AgentGym-RL: Training LLM Agents for Long-Horizon Decision Making

through Multi-Turn Reinforcement Learning, 2025. https://arxiv.org/abs/2509.08755.

Peng Xia, Rujun Han, Zifeng Wang, Yanfei Chen, Yufan Zhuang, Yoonho Lee, Chengsong Huang, Han Yu, Zhongying CuiZhu, Yifei Ming, Huaxiu Yao, Burak Gokturk, Tomas Pfister, and Chen-Yu Lee. RRSI: Regularized Recursive Self-Improvement of Agent Harnesses, 2026.

Binfeng Xu, Zhiyuan Peng, Bowen Lei, Subhabrata Mukherjee, Yuchen Liu, and Dongkuan Xu. ReWOO: Decoupling Reasoning from Observations for Efficient Augmented Language Models, 2023.

Tianshi Xu, Huifeng Wen, and Meng Li. Adapting the Interface, Not the Model: Runtime Harness Adaptation for Deterministic LLM Agents, 2026.

Chengrun Yang, Xuezhi Wang, Yifeng Lu, Hanxiao Liu, Quoc V. Le, Denny Zhou, and Xinyun Chen. Large Language Models as Optimizers, 2024a.

John Yang, Carlos E. Jimenez, Alexander Wettig, Kilian Lieret, Shunyu Yao, Karthik Narasimhan, and Ofir Press. SWE-agent: Agent-Computer Interfaces Enable Automated Software Engineering, 2024b.

Shunyu Yao, Howard Chen, John Yang, and Karthik Narasimhan. WebShop: Towards Scalable Real-World Web Interaction with Grounded Language Agents, 2023a.

Shunyu Yao, Jeffrey Zhao, Dian Yu, Nan Du, Izhak Shafran, Karthik Narasimhan, and Yuan Cao. ReAct: Synergizing Reasoning and Acting in Language Models, 2023b.

Shunyu Yao, Noah Shinn, Pedram Razavi, and Karthik Narasimhan. τ-bench: A Benchmark for Tool-Agent-User Interaction in Real-World Domains, 2024.

Zhiyuan Yao, Yuxin Chen, Zhengxi Lu, Zishan Xu, Yueqing Sun, Yifu Guo, Yuquan Lu, Zhengzhou Cai, Kangning Zhang, Zhuowen Han, Zi-Han Wang, Ziang Ye, Qi Gu, Xunliang Cai, Weiwen Liu, and Yongliang Shen. SkillRise: Agentic Reinforcement Learning for Cross-Task Skill Evolution, 2026. https://arxiv.org/abs/2607.26784.

Qiying Yu, Zheng Zhang, Ruofei Zhu, Yufeng Yuan, Xiaochen Zuo, Yu Yue, Weinan Dai, Tiantian Fan, Gaohong Liu, Lingjun Liu, Xin Liu, Haibin Lin, Zhiqi Lin, Bole Ma, Guangming Sheng, Yuxuan Tong, Chi Zhang, Mofan Zhang, Wang Zhang, Hang Zhu, Jinhua Zhu, Jiaze Chen, Jiangjie Chen, Chengyi Wang, Hongli Yu, Yuxuan Song, Xiangpeng Wei, Hao Zhou, Jingjing Liu, Wei- Ying Ma, Ya-Qin Zhang, Lin Yan, Mu Qiao, Yonghui Wu, and Mingxuan Wang. DAPO: An Open-Source LLM Reinforcement Learning System at Scale, 2025. https://arxiv.org/abs/2503.14476.

Weizhe Yuan, Richard Yuanzhe Pang, Kyunghyun Cho, Xian Li, Sainbayar Sukhbaatar, Jing Xu, and Jason Weston. Self-Rewarding Language Models, 2024. ICML 2024.

Mert Yuksekgonul, Federico Bianchi, Joseph Boen, Sheng Liu, Zhi Huang, Carlos Guestrin, and James Zou. TextGrad: Automatic "Differentiation" via Text, 2024.

Eric Zelikman, Yuhuai Wu, Jesse Mu, and Noah D. Goodman. STaR: Bootstrapping Reasoning With Reasoning, 2022. https: //arxiv.org/abs/2203.14465.

Eric Zelikman, Eliana Lorch, Lester Mackey, and Adam Tauman Kalai. Self-Taught Optimizer (STOP): Recursively Self-Improving Code Generation, 2024. COLM 2024.

Aohan Zeng, Mingdao Liu, Rui Lu, Bowen Wang, Xiao Liu, Yuxiao Dong, and Jie Tang. AgentTuning: Enabling Generalized Agent Abilities for LLMs, 2023. https://arxiv.org/abs/2310.12823.

Jenny Zhang, Shengran Hu, Cong Lu, Robert Lange, and Jeff Clune. Darwin Godel Machine: Open-Ended Evolution of Self- Improving Agents, 2026a.

Jiayi Zhang, Jinyu Xiang, Zhaoyang Yu, Fengwei Teng, Xionghui Chen, Jiaqi Chen, Mingchen Zhuge, Xin Cheng, Sirui Hong, Jinlin Wang, Bingnan Zheng, Bang Liu, Yuyu Luo, and Chenglin Wu. AFlow: Automating Agentic Workflow Generation, 2025.

Kangning Zhang, Yixing Li, Shuai Shao, Qingyao Li, Zhengxi Lu, Zhiyuan Yao, Jianghao Lin, Wenxiang Jiao, Yuan Lu, Weiwen Liu, Weinan Zhang, and Yong Yu. VAD: Attributing Visual Evidence for Target Reconstruction in Multimodal On-Policy Distillation. *arXiv preprint arXiv:2607.28590*, 2026c. https://arxiv.org/abs/2607.28590.

Kangning Zhang, Shuai Shao, Qingyao Li, Jianghao Lin, Lingyue Fu, Shijian Wang, Wenxiang Jiao, Yuan Lu, Weiwen Liu, Weinan Zhang, and Yong Yu. MMSkills: Towards Multimodal Skills for General Visual Agents. In *Conference on Neural Information* *Processing Systems (NeurIPS)*, 2026e. https://arxiv.org/abs/2605.13527. Accepted at NeurIPS 2026.

Qizheng Zhang, Changran Hu, Shubhangi Upasani, Boyuan Ma, Fenglu Hong, Vamsidhar Kamanuru, Jay Rainton, Chen Wu, Mengmeng Ji, Hanchen Li, Urmish Thakker, James Zou, and Kunle Olukotun. Agentic Context Engineering: Evolving Contexts for Self-Improving Language Models, 2026f.

Shaokun Zhang, Jieyu Zhang, Jiale Liu, Linxin Song, Chi Wang, Ranjay Krishna, and Qingyun Wu. Offline Training of Language Model Agents with Functions as Learnable Weights, 2024. https://arxiv.org/abs/2402.11359.

Andrew Zhao, Daniel Huang, Quentin Xu, Matthieu Lin, Yong-Jin Liu, and Gao Huang. ExpeL: LLM Agents Are Experiential Learners, 2024. https://arxiv.org/abs/2308.10144.

Andy Zhou, Kai Yan, Michal Shlapentokh-Rothman, Haohan Wang, and Yu-Xiong Wang. Language Agent Tree Search Unifies Reasoning Acting and Planning in Language Models, 2024a.

Shuyan Zhou, Frank F. Xu, Hao Zhu, Xuhui Zhou, Robert Lo, Abishek Sridhar, Xianyi Cheng, Tianyue Ou, Yonatan Bisk, Daniel Fried, Uri Alon, and Graham Neubig. WebArena: A Realistic Web Environment for Building Autonomous Agents, 2024b.

Adam Zweiger, Jyothish Pari, Han Guo, Ekin Akyürek, Yoon Kim, and Pulkit Agrawal. Self-Adapting Language Models, 2025.

Appendix

## A Dataset Splits

Table 6 lists task-instance counts. Harness editing and policy optimization use training tasks; parent selection and

profile anchoring use validation tasks. Test tasks are reserved for final evaluation.

**Table 6 Dataset splits.** Number of task instances in each benchmark.

Benchmark Train Validation Test Total

AppWorld

DBBench 1,600 2,100

SWE-Gym

## B Shared Policy Optimization

The baseline and Harness-S share the same optimizer, so their learning objectives differ only through the trajectories

retained for each task. Each retained group contains G = K = 8 trajectories. Equation (6) first centers rewards

within the task and normalizes them using population standard deviation and ϵ = 10−6. For a batch B, let Tx,j

contain the valid policy-token indices and Nx =P

j|Tx,j|. Using the generating context cHx,j,ℓ, the PPO-style

objective (Schulman et al., 2017) is

![Equation 29](assets/harness-s-learning-from-sibling-harnesses-for-generalizable-agent-training-ce650956/eq-29.png)

![Equation 30](assets/harness-s-learning-from-sibling-harnesses-for-generalizable-agent-training-ce650956/eq-30.png)

![Equation 31](assets/harness-s-learning-from-sibling-harnesses-for-generalizable-agent-training-ce650956/eq-31.png)

Here ℓis the clipped objective in Equation (7). The loss averages over valid policy tokens within each task, then

equally over tasks in the batch; trajectories of different lengths therefore need not receive equal weight. Harness-

injected instructions and tool observations are excluded from the token loss. Each auxiliary trajectory retains its

generating context when computing the probability ratio. Tasks with Nx = 0 contribute zero.

The rollout and training backends can assign different probabilities to the same sampled token. For recorded rollout

token probability qx,j,ℓ, the detached correction is

![Equation 32](assets/harness-s-learning-from-sibling-harnesses-for-generalizable-agent-training-ce650956/eq-32.png)

The detached weight w multiplies the token objective without receiving gradients. Policy-ratio clipping uses η−=

0.20 and η+ = 0.28, with no reference-model KL term.

## C Implementation of Comparison Variants

The adaptations start from the size-matched Qwen3.5 policy and common base harness. Environment interfaces and

task verifiers remain unchanged; each method retains its own search organization and policy-update objective. Hbest

is fixed across test tasks, whereas Hrank1 is selected separately for each task. The base model denotes the unmodified

starting policy; frontier models evaluated under H0 serve as additional references.

**Evaluation protocol.** Within each run, each test task receives three executor rollouts. Pass@3 measures the fraction

of tasks with at least one successful rollout, while Avg@3 averages success over the three attempts. Main-table scores

are means over three independent randomized runs; the reported Harness-S standard deviations are computed across

runs. For the router-rank comparison, Rank-r denotes the candidate at position r for each task, evaluated separately

with the same rollout count.

**GRPO and** H0 **rescue.** Both use the shared optimizer in Appendix B and execute under H0. Plain GRPO retains

each initial group; the rescue control replaces an all-failure group with fresh H0 rollouts using the same per-task

allocation as Harness-S. Total sampling depends on rescue frequency, which differs between policies, and includes

both discarded base attempts and rescue rollouts.

All rescue groups contain eight rollouts. Random Harness samples pool members.

**Rescue allocation variants.**

Rule Router ranks candidates by success on similar validation tasks, without using profiles. LLM Router (4 × 2)

allocates two rollouts to each of four selected harnesses; Top-8 allocates one to each of eight. The fixed-profile Top-8

variant keeps its profiles unchanged, while Harness-S refreshes them at calibration checkpoints. Rescue success is

the fraction of rescue-triggering tasks for which at least one fresh attempt succeeds.

**Fixed mixed-harness GRPO.** The Claude Code mixture allocates four rollouts to DSH H0 and four to Claude Code.

The Top-4 mixture combines DSH H0 with four selected siblings throughout training. The same mixture is used

across training tasks, without waiting for an all-failure base group. These controls expose one shared policy to

diverse harness contexts throughout training. Only policy parameters are updated, and both policies are evaluated

under H0.

**Meta-Harness.** With the policy frozen, the proposer uses previous implementations, scores, and trajectories to

revise harness code (Lee et al., 2026). The adaptation searches within the common execution framework, preserving

environment interfaces and the task verifier. Candidates are checked for compatibility and evaluated on training

tasks. A single selected Hbest is used across test tasks.

**WHALE.** The adaptation alternates Meta-Harness-style search with rejection-sampling fine-tuning on successful tra-

jectories (Kim et al., 2026). Successful trajectories supply the policy update, after which harness search proceeds with

the updated policy. This preserves the alternation between model adaptation and execution-support optimization.

Final evaluation uses the selected policy and its fixed Hbest.

**HarnessForge.** Failure analysis guides harness changes, and successful search trajectories train the corresponding

branch policy (Chen et al., 2026a). Branches retain separate policy adaptations and the provenance of their training

trajectories. As recorded in Table 10, training reuses successful search trajectories, so zero additional training rollouts

does not mean that the policy remains frozen. The final selected pair executes with a fixed Hbest.

**Pool and evaluation.** The pool contains H0 and 19 auxiliary harnesses; rescue selects eight auxiliaries and inference

ranks all 20. The HE-only variant freezes the starting policy; the two trained variants share a checkpoint and differ

only in test-harness selection. The nine siblings analyzed in Appendix E define the scope of that calibration analysis,

not the size of the routing pool.

**Profile refresh.** For AppWorld 4B, profiles are built before training, refreshed every ten updates, and re-anchored

with the final policy. Each calibration freezes the current policy for paired validation execution. Routing uses the

latest profiles between checkpoints, with all harness implementations fixed.

**Inference voting.** Multiple LLMs independently rank candidates using the task, current profiles, validation success

rates, and outcomes on similar validation tasks. Each ballot ranks four distinct candidates with weights 1, 3/4, 1/2,

and 1/4. Unlisted candidates receive zero weight. Weights are summed across ballots; ties use validation success,

then harness ID. Candidate order varies across calls. The base harness uses its execution description and validation

evidence. Each selected harness is fixed across the three evaluation rollouts for its task. The ranking is completed

before any task outcome is observed, and failed attempts do not trigger a new inference-time selection.

D**Sibling Harness Edits and Behavior Profiles**

Table 7 pairs three concrete configuration edits with favorable behavior-profile entries from the step-40 AppWorld

calibration of Qwen3.5-4B. The policy is frozen while each sibling is compared with H0 under matched validation

tasks, execution limits, and task seeds. These examples use the paired calibration protocol in Appendix E.

Harness Behavior Profiles describe execution differences observed in complete paired trajectories. The *When* field

identifies the task conditions, and *Behavior* records the corresponding execution pattern. Entries are organized into

prefer and avoid lists; repeated observations are consolidated by task condition and behavior, while useful observa-

tions from individual tasks are retained. The table presents English translations of selected prefer entries alongside

core excerpts of the recorded configuration changes.

The edits add guidance to the shared base execution system. A null entry means that H0 has no corresponding

additional rule or hook; its base instructions remain in place. The pagination and completion hooks append reminders,

while the intersection rule supplies an instruction through action\_guidance. Each profile describes execution under

the full sibling configuration. The S7 and S8 examples concern the same validation task, highlighting constraint

filtering and final submission, respectively.

**Table 7** Three sibling configuration edits and favorable behavior-profile excerpts on AppWorld. Each paired example succeeds

with the sibling and fails under H0. Code shows the changed entry; \[...\] marks omitted rule text.

**Case 1:** S6 **— complete pagination across sources**

**Edit:** add an after-tool reminder to continue pagination until explicit exhaustion.

state.hooks.pagination-completion-guidance

*Before (*H0*)* *After (*S6*)*

null { "action": "warn", "condition": "pagination\_present", "event": "after\_tool", "message": "Pagination metadata is present. Continue only until an empty or short page or an authoritative total; do not treat the first page as complete.", "parameters": {} } Aggregating information across inbox, spam, and archive.

**When** Paginate through all specified sources, merge the results, and remove duplicates. The paired H0 execu-

**Behavior** tion attempts a single-pass match and omits information from some sources.

**Case 2:** S7 **— joint filtering of target records**

**Edit:** add an action-guidance rule requiring the intersection of task conditions.

state.prompt\_rules.reconcile-before-side-effect

*Before (*H0*)* *After (*S7*)*

null { "slot": "action\_guidance", "text": "\[...\] If the request combines conditions, fetch each condition separately and compute the intersection; do not broaden an item to its containing collection. \[...\]" } Finding office desks returned in the current month.

**When** Retrieve all return records, then jointly filter for product names containing desk and a returned\_at

**Behavior** date within the current month. The selected records satisfy both the product and time constraints.

**Case 3:** S8 **— reserving execution budget for submission**

**Edit:** add a low-budget reminder to finish necessary checks and reserve a step for completion.

state.hooks.low-budget-completion

*Before (*H0*)* *After (*S8*)*

null { "action": "warn", "condition": "remaining\_steps\_lte", "event": "after\_tool", "message": "Execution budget is low. Finish only the required verification and reserve one step for complete\_task; avoid unrelated exploration.", "parameters": { "threshold": 3 } } Task-specific filtering and verification are complete, and the final answer must be submitted through the

**When** dedicated API. Finish verification and submit the answer with complete\_task. The paired H0 trajectory reaches a

**Behavior** conclusion but ends before submitting it.

–

*S*1

–

*S*2

–

*S*3

–

*S*4

–

*S*5

*S*6

*S*7

*S*8

*S*9

*S*1 *S*2 *S*3 *S*4 *S*5 *S*6 *S*7 *S*8 *S*9 Other sibling

100%

50%

–

–

–

–

0%

**Figure 5** Shared repair coverage. Each cell gives the percentage of the row sibling’s repairs also supplied by the column sibling;

diagonal entries are omitted.

## E Sibling Harness Diversity

We compare nine siblings using the final AppWorld Qwen3.5-4B policy and one greedy rollout per validation task.

Each harness uses the same task initialization and execution limits. One task has an invalid paired outcome and is

excluded from every sibling, leaving 149 shared tasks. For each sibling, Ri contains failures of H0 repaired by Si.

Figure 5 shows the directed overlap |Ri ∩Rj|/|Ri|, averaging 62.47% across distinct ordered pairs. The denominator

is the row sibling’s repair set, so the matrix is directional: overlap can differ when the row and column are exchanged.

High overlap indicates that another sibling supplies many of the same repairs; lower overlap identifies task coverage

not shared by that pair. This comparison concerns repairs of H0 failures, rather than overall success across all

validation tasks. The incomplete overlap supports retaining different repair directions among these nine analyzed

siblings; the routing pool contains 20 harnesses. Individually, the analyzed siblings repair 11–15 base-harness failures,

while their union repairs 29. This union is oracle coverage obtained by executing each sibling once; routing must

select candidates before observing their task outcomes.

F**Directional Harness Evolution: Prompts and Settings**

The AppWorld search freezes Qwen3.5-4B Base and uses the 320 training tasks for failure analysis, candidate editing,

and local tests. Validation tasks guide complementary parent selection and profile anchoring. Table 8 summarizes the

configuration. The analysis prompt requires every valid failure to be grouped by root cause or marked unresolved.

The evidence determines how many groups are formed. Each candidate then targets a limited set of related causes

supported by multiple failed tasks. Component choices follow this diagnosis: edits can alter prompts, skills, context,

memory, hooks, or the tool view. Other candidate briefs provide context for seeking different mechanisms, triggers,

or recovery strategies.

Local evaluation tests whether an edit repairs the targeted failures while preserving behavior on successful controls.

Each candidate can submit an initial measured version and one revision within the task budget in Table 8. The editing

agent submits an artifact containing the candidate state and its self-review, then requests static checks or measured

rollouts before final submission. The execution host supplies these outcomes; candidate self-assessment does not

determine success. Newly generated valid variants compete for B = 4 parent slots under the validation-coverage

objective in Equation (3). Selected parents are paired with locally diagnosed root causes for the next round of editing,

**Table 8** Selected settings for the AppWorld directional evolution run. Proposal counts are budgets, not counts of accepted

variants.

Setting Value

Search 3 rounds; proposal budgets 7 / 8 / 8; 4 parent slots

Development tasks Sampled from the 320-task training set

Repair direction 2–3 related root causes per candidate; at least 2 distinct failed tasks per cause

Local evaluation At most 30 tasks, including at most 10 successful controls

Revision budget Initial candidate plus at most one revision

Harness editor GLM-5.3; temperature 0.6; thinking enabled with high reasoning effort

Policy sampling Greedy decoding; one rollout per task; seed 42

Execution limits 32 model calls and 30 environment actions; 65,532 context tokens and 8,192 output tokens per call

Editable components Prompt, Skill, Context, Memory, Hooks, Tool View

while the archive retains all executable, protocol-compliant variants. The resulting implementations remain fixed

during policy training; only their profiles and allocation are updated.

**Prompt excerpts.** Stages receive the parent harness, complete trajectories, and scoring diagnostics; hidden scoring

answers are not supplied to the executor policy. The saved instructions include:

• **Attribution:** “For EACH failure, follow the earliest decision or tool result explaining the failed check, then inspect the later effect.”

• **Planning:** “Choose among all six editable components according to the diagnosed cause; do not default to prompt/skill edits.”

• **Submission:** “Submit must summarize observed gains, regressions and unresolved causes; never claim unrun tests.”

## G Computational Efficiency

All experiments use eight NVIDIA H800 GPUs; external-model usage is reported separately in API tokens. The two

tables distinguish policy-training expenditure from the complete search-and-training pipeline.

**Table 9** GRPO training cost and H0 test Avg@3 on AppWorld (Qwen3.5-4B). All settings use 40 updates. Parentheses give

rollout counts relative to plain H0 GRPO.

Training Training

H0 test

Setting rollouts GPU·h Avg@3 (%)

2,560

Plain H0 GRPO (100.00%) 50.58 48.98

3,616 (141.25%) 97.77 51.91

GRPO (H0 rescue)

2,560

DSH H0 + Top-4 (100.00%) 58.47 47.84

2,560

DSH H0 + Claude Code (100.00%) 50.03 46.69

Harness-S / Top-8

3,032

(118.44%) 67.19 **56.87**

**Table 10** Full-pipeline resources for harness search and policy adaptation. Training rollouts count additional samples;

HarnessForge reuses successful search trajectories. API tokens are in millions (M).

Training API Search

Method rollouts rollouts GPU·h tokens (M)

Meta-Harness 8,000 35.24 4.89

WHALE 8,640 2,560 95.84 9.80

HarnessForge 5,680 65.39 24.40

Harness-S 3,032 75.79 18.69 **4,010**

**Training costs include unsuccessful attempts as well as retained trajectories.** All variants in Table 9 use 40

updates, but the rescue methods incur additional rollouts when the initial H0 group fails. Harness-S improves H0

Avg@3 by 7.89 points over plain GRPO with 18.44% more rollouts. It also outperforms H0 rescue with fewer rescue

attempts and lower GPU time. The fixed mixtures match the plain-GRPO rollout count but do not obtain the same

retained-performance benefit.

**Directional evolution reduces the search component of the pipeline.** Table 10 reports 29–54% fewer search

rollouts for Harness-S, with GPU hours and API tokens within the range of the joint-adaptation baselines. Relative to

WHALE, Harness-S uses fewer GPU hours but more API tokens; relative to HarnessForge, it uses fewer API tokens

but more GPU hours. HarnessForge’s zero additional training rollouts reflects reuse of successful search trajectories

for policy updates. Re-anchoring supports reuse across policy checkpoints; extending the pool between training runs

can amortize earlier evolution effort.

## H Extended Related Work

**H.1** **Agent RL Training**

Interactive environments make action selection and observation handling part of the training problem. Toolformer

learns API use through self-supervised examples, while AgentTuning initializes agent capabilities through instruc-

tion tuning on interaction trajectories (Schick et al., 2023; Zeng et al., 2023). Such supervision can initialize tool-

use behavior before reinforcement learning from task outcomes. WebGPT combines browsing demonstrations with

human-preference feedback (Nakano et al., 2022). ReTool learns to interleave reasoning with code execution, while

Search-R1 learns multi-turn search interactions and masks retrieved content during optimization (Feng et al., 2025;

Jin et al., 2025). SWE-RL develops software-engineering reasoning from software evolution data with rule-based so-

lution rewards (Wei et al., 2025). The supervision source and action interface jointly determine which behaviors can

be learned.

Long interactions introduce credit-assignment and rollout-quality problems beyond optimizing individual responses.

RAGEN identifies instability associated with collapsing reward variation and studies how rollout diversity and feed-

back shape multi-turn learning (Wang et al., 2025). LOOP trains agents directly in stateful environments such as

AppWorld using a memory-efficient PPO variant (Chen et al., 2025). AgentGym-RL explores a complementary cur-

riculum, gradually increasing interaction horizons to balance early exploitation with broader exploration (Xi et al.,

2025). Agent Lightning separates execution from optimization and decomposes trajectories into transitions with

assigned credit (Luo et al., 2025). These directions distinguish the learning objective, interaction curriculum, and

runtime interface through which training experience is collected.

Classical RL offers additional ways to learn when successful outcomes are rare or delayed. Hindsight Experience

Replay reuses unsuccessful attempts by relabeling them with goals that were achieved (Andrychowicz et al., 2018).

RUDDER redistributes delayed rewards through return decomposition (Arjona-Medina et al., 2019), whereas Go-

Explore separates returning to promising states from exploring beyond them (Ecoffet et al., 2021). These methods

intervene in goal assignment, credit distribution, and state coverage, respectively. The distinction matters for lan-

guage agents: changing how experience is generated and changing what an existing trajectory teaches are different

interventions.

Uniformly rewarded groups limit the signal available to group-relative updates. PPO uses a surrogate objective to

control policy updates, while GRPO estimates advantages from rewards within a sampled group (Schulman et al.,

2017; Shao et al., 2024). DAPO uses dynamic sampling to retain groups with reward variation, filtering groups whose

samples are all correct or all incorrect (Yu et al., 2025). Model-aware tool-use data evolution in LoopTool and hint-

conditioned generative recommendation in HCGRec address related data and exploration bottlenecks (Zhang et al.,

2026d,b). Harness-S changes execution support before generating fresh attempts on the same failed task. It keeps the

task and verifier fixed while seeking the successful alternatives needed for policy updates.

**H.2** **Knowledge Transfer**

The form of supervision determines what a student can inherit from a teacher. Classical knowledge distillation trans-

fers predictive distributions (Hinton et al., 2015), while Sequence-Level Knowledge Distillation trains autoregressive

students with teacher-generated sequences (Kim and Rush, 2016). These approaches transfer information at different

granularities: relations among candidate outputs versus complete generated solutions. The distinction is relevant

when successful behavior consists of a sequence of decisions rather than a single prediction.

Multiple specialists can also be consolidated into a shared decision-making model. Policy Distillation combines task-

specific reinforcement-learning policies into a single network (Rusu et al., 2016). Kickstarting combines guidance from

previously trained agents with continued reinforcement learning, allowing a student to benefit from several experts

and improve beyond them (Schmitt et al., 2018). The resulting learner can act without querying every original expert,

separating the resources used to acquire a capability from those required to deploy it.

Additional computation and reasoning traces provide another source of transferable knowledge. Expert Iteration

alternates tree-search planning with training a policy to generalize the resulting decisions (Anthony et al., 2017).

STaR trains on successful self-generated rationales, including rationales regenerated with access to the correct answer

after failure (Zelikman et al., 2022). Distilling Step-by-Step uses teacher-generated rationales as additional supervision

alongside task labels (Hsieh et al., 2023). These approaches differ in how they obtain useful traces, but all use richer

training-time computation to shape a model’s subsequent behavior.

Transfer must also account for the distribution induced by the learner. DAgger aggregates expert-labeled states visited

by successive learner policies to address distribution shift in sequential imitation (Ross et al., 2011). Generalized

Knowledge Distillation similarly obtains teacher feedback on student-generated sequences (Agarwal et al., 2024).

MiniLLM studies on-policy optimization of reverse KL divergence to limit student probability mass on outputs that

the teacher assigns low likelihood (Gu et al., 2026). Together, these works show why the training distribution and

the matching objective are separate design choices.

Teachers may additionally have information that the deployed learner will not receive. Generalized distillation con-

nects this setting to learning with privileged information (Lopez-Paz et al., 2016); Learning by Cheating applies it to

driving by training a vision-based policy from an agent with privileged environmental state (Chen et al., 2019). VAD

examines the source of multimodal teacher feedback through controlled visual-evidence interventions (Zhang et al.,

2026c). Harness-S instead obtains behavioral diversity by executing the same current policy under different harness

contexts. Task outcomes supervise its trajectories, and evaluation under H0 tests whether useful behaviors persist

when auxiliary execution support is removed.

**H.3** **Harness Editing and Reusable Skills**

The execution interface determines how a language model’s outputs become actions. ReAct interleaves reasoning

and environment interaction (Yao et al., 2023b); SWE-agent and CodeAct study dedicated computer interfaces and

executable code actions, respectively (Yang et al., 2024b; Wang et al., 2024b). AutoGen extends the design space to

configurable conversations among agents, tools, and human participants (Wu et al., 2023). These systems establish

different control structures and action representations that later optimization procedures can modify.

Execution support can be optimized at several levels of granularity. OPRO uses evaluated solutions to guide new

prompt proposals (Yang et al., 2024a). EvoPrompt applies evolutionary operators to prompt populations, while

Promptbreeder also evolves the mutation prompts that generate candidates (Guo et al., 2025; Fernando et al., 2023).

DSPy compiles modular language-model pipelines against task metrics (Khattab et al., 2023). TextGrad propagates

textual feedback through computation graphs, and AFlow searches code-represented workflows with execution feed-

back (Yuksekgonul et al., 2024; Zhang et al., 2025). AgentOptimizer treats an agent’s functions as adjustable parame-

ters while keeping the underlying language model fixed (Zhang et al., 2024). Thus, prompt editing, workflow search,

and function revision expose different parts of an execution system to optimization.

Maintaining an archive supports exploration of multiple improvement directions. ADAS searches code-defined agents

using previous discoveries, and the Darwin Gödel Machine branches from an archive of executable agents whose mod-

ifications are evaluated empirically (Hu et al., 2025; Zhang et al., 2026a). GEPA combines trajectory-based reflection

with complementary prompt candidates on a Pareto frontier (Agrawal et al., 2026). Meta-Harness gives its proposer

access to earlier implementations, scores, and execution traces (Lee et al., 2026). Harness-R1 makes the editing policy

itself learnable from the outcomes of its runtime changes (Shao et al., 2026). Archive design and proposal learning

therefore address distinct parts of search: retaining alternative behaviors and improving how candidates are gener-

ated.

Reusable tools and skills reduce the need to rediscover useful procedures. LLMs As Tool Makers separates a model

that constructs reusable tools from one that applies them, allowing construction costs to be shared across later re-

quests (Cai et al., 2024). Voyager accumulates executable skills through interaction, while Agent Workflow Memory

induces reusable routines from past experience (Wang et al., 2023, 2024c). The reusable object can consequently range

from a callable function to a workflow supplied as context, with different requirements for retrieval and execution.

Natural-language memory offers another way to preserve experience without immediately updating model weights.

Reflexion stores linguistic feedback for subsequent trials, ExpeL extracts insights from past tasks, and ACE incre-

mentally curates strategies in context playbooks (Shinn et al., 2023; Zhao et al., 2024; Zhang et al., 2026f). MMSkills

extends reusable packages to multimodal evidence; SkillRise and SkillGate learn skill curation and selection, respec-

tively (Zhang et al., 2026e; Yao et al., 2026; Li et al., 2026). Representing a procedure, deciding when to retrieve it, and

retaining its benefits in policy parameters remain separate questions.

Execution resources can evolve jointly with the policy or be allocated during its training. Co-Harness and WHALE

alternate harness and model optimization, while HarnessForge evolves coupled harness–policy systems (Chen et al.,

2026c; Kim et al., 2026; Chen et al., 2026a). HarnessBandit instead schedules one harness per optimizer step using

learnability and cross-harness transferability signals (Wei et al., 2026). Harness-S allocates a fixed sibling pool at

the task level, invoking auxiliary harnesses after all initial attempts under H0 fail. Policy-aware profiles track which

variants remain useful, while rescue trajectories update one shared policy. This links harness search to policy learning

through complementary exploration, with base-harness evaluation separating retained policy gains from additional

inference-time support.
