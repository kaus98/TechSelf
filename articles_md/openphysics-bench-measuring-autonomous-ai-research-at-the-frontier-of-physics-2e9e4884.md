---
title: "OpenPhysics-Bench: Measuring Autonomous AI Research at the Frontier of Physics"
source: "Hugging Face Daily & Monthly Papers"
source_id: "huggingface-papers"
category: "paper"
url: "https://arxiv.org/pdf/2612.18501"
author: ""
published: "2026"
fetched_at: "2026-12-17T09:58:34+00:00"
tags: []
---

# OpenPhysics-Bench: Measuring Autonomous AI Research at the Frontier of Physics

_Original: https://arxiv.org/pdf/2612.18501_

Yixiong Chen1, Yue Ma2, Shujia Liang3, Bo Liu3, Yichen Feng4, Xinyi Bai5, Yitong Li6, Xinyang Han7, Yuetai Li4, Cara Li8, Yiyou Sun7, Sunan Xiang9, Weichen Zhang2, Zhuofeng Li10, Bartłomiej Czech11*,*∗, Xiaoyan Fan12*,*∗*,*†, Huanhai Zhou12*,*∗*,*†, Uday Singh13*,*†, Huta Banjade11*,*†, Somnath Das14*,*†, Kenneth Shum15*,*†, Yunlin Peng15*,*†, Kangkai Liang2*,*†, Jionghao Wang16*,*†, Kaouther Tlili17*,*†, Liangchen Yan11*,*†, Chenzhuo Xue18*,*†, Yixian Chen19*,*20*,*†, Hodjat Mariji11*,*†, Yufeng Wang21*,*†, Yuan He11*,*†, Xiao Huang22*,*†, Ke Lin7*,*†, Ru Wang23*,*†, Jinduo Zhang11*,*†, Morteza Ahmadi24*,*†, Lakhan Bainsla11*,*†, Shizai Chu25*,*†, Sergei Dyda26*,*†, Paul Escapil-Inchauspé27*,*†, Chao Han28*,*†, Kangqiao Liu11*,*†, Nisha Sheoran29*,*†, Khuram Walayat11*,*†, Chongyuan Xu11*,*†, Saiyang Zhang25*,*†, Chengqi Zhang11*,*†, Zehong Zhao2*,*†, Min Chen30*,*†, Xiao Cui11*,*†, Chan Li2*,*†, Xinge Liu31*,*†, Zheng Miao32*,*†, Shang Wang33*,*†*,*§, Fu Xu2*,*†, Lida Xu34*,*†, Zhongyi Yang11*,*†, Allen Zang35*,*†, Minhan Gao11*,*†, Fubin Yan15*,*†, Ruxuan Dong15*,*†, Jingxu Xie7*,*†, Liheng Lai36*,*‡, Anthony Qin36*,*‡, Yifan Wang36*,*‡, Ted Rothschild36*,*‡, Anwesha Mishra36*,*‡, Rudra Bharat36*,*‡, Muktahal Birring36*,*‡, Robert S. MacKay37*,*§, Radha Poovendran4*,*§, Péter Kránitz38*,*§, Alan Yuille1*,*§

1Johns Hopkins University, 2University of California San Diego, 3Stanford University, 4University of Washington, 5Cornell University, 6The University of Hong Kong, 7University of California, Berkeley, 8Harvard University, 9Google, 10Texas A&M University, 11Independent researcher, 12The Hong Kong University of Science and Technology, 13IISER Thiruvananthapuram, 14University of Hyderabad,15The Chinese University of Hong Kong,16Stockholm University,17INSP Paris,18University of Virginia,19Princeton University,20Flatiron Institute,21Stony Brook University,22Duke University,23The University of Tokyo,24Tampere University, 25University of Texas at Austin, 26University of Alabama, 27Universidad Adolfo Ibáñez, 28Ansys (Synopsys), 29ICTP-SISSA Trieste, 30University of Pittsburgh, 31University of Toronto, 32Lehigh University, 33Technion – Israel Institute of Technology, 34University of Maryland,35University of Chicago,36AfterQuery,37University of Warwick,38HUN-REN Wigner Research Centre for Physics

∗Problem authors, †Expert reviewers, ‡Review sponsor (AfterQuery), §Advisory committee

## Abstract

Can autonomous AI agents make verifiable advances on open problems in physics? Answering this question requires measuring scientific progress when the optimal solution is unknown. We introduce OpenPhysics-Bench, a benchmark of 50 research tasks across seven subdomains of physics, including 41 open research problems. Each task establishes a research reference from the literature or verified results and uses a programmatic verifier to measure further progress. The benchmark is validated through domain-expert review, adversarial verifier testing, and trajectory audits. Using OpenPhysics-Bench, we evaluate 20 model–harness configurations across 1,200 autonomous research runs, with a six-hour budget per task. AI agents advance beyond established research references on 30 of the 41 open problems. Agents are more successful at advancing existing results through rigorous proofs and certified computations than through new constructions or optimization. Beyond benchmark performance, these experiments yield 35 new scientific results identified through independent verification and literature comparison. Among them, agents establish optimal distances for seven quantum error-correcting code-table entries, rigorously prove the existence of periodic three-body orbits, and construct a configuration of five equal positive charges with more equilibrium points than conjectured by Maxwell.

**Date:** December 12, 2026 **Correspondence:** Yixiong Chen (ychen646@jh.edu) **Leaderboard and trajectories:** https://openrsi.foundation/openrsi-physics/ **Code:** https://github.com/OpenRSI-Foundation/openphysics-bench **Tasks (gated):** https://huggingface.co/datasets/OpenPhysics-Bench/openphysics-bench

## a Research landscape

## b Evaluation protocol

**Math.** **physics 5**

## Quantum

**information 14**

## AMO &

**fields 5**

**50** research tasks

## Define the research task

## Fluids &

Scientific question and constraints

**gravity 5**

## Condensed

## c Graded research progress

**matter 7**

## Classical

**dynamics 7**

**L0**

## Packings &

## Valid

**geometry 7**

## submission

10 pts

**41 open tasks** **9 reproduction tasks**

Task construction Agent evaluation

## Set research milestones

## Autonomous

## Verify and score

## research

From literature and verified references

6 hours 8 CPU cores

Programmatic verification

**L1**

**L2**

**L3**

**L4**

## Baseline

## Reference

## Reference

## Advance target

## attainment

## attainment

## improvement

## attainment

15 pts

20 pts

50 pts

100 pts

**Figure 1** Overview of OpenPhysics-Bench. (a) Research landscape of 50 tasks across seven physics subdomains (filled: 41 open; outlined: nine reproduction). (b) Evaluation protocol, from task definition to programmatic verification. (c) The five research milestones (L0–L4), with standard score ceilings of 10, 15, 20, 50, and 100 points, respectively. Workflow illustrations are schematic.

## 1 Introduction

Recent advances in AI agents have enabled increasingly autonomous scientific research (Lu et al., 2024; Gottweis et al., 2026; Feng et al., 2026). Equipped with literature search, programming environments, and computational tools, these agents can explore candidate solutions and iteratively refine them over multiple hours (Novikov et al., 2025; Merrill et al., 2026; Rank et al., 2026). Among scientific disciplines, physics offers a particularly compelling setting for studying these capabilities, with open problems ranging from discovering new physical constructions and tightening theoretical bounds to proving long-standing conjectures. Many of these problems are exceptionally difficult to solve, yet scientific progress can often be verified computationally. This raises a fundamental question: **to what extent can autonomous AI** **agents make scientific progress on open problems in physics?**

Recent studies have demonstrated the potential of AI to contribute to scientific discovery, from discovering new mathematical constructions and improving existing algorithms (Fawzi et al., 2022; Romera-Paredes et al., 2024; Novikov et al., 2025; Georgiev et al., 2025) to advancing open mathematical problems through automated reasoning and formal proof search (Feng et al., 2026; Tsoukalas et al., 2026). Meanwhile, agent benchmarks have expanded from software engineering (Jimenez et al., 2024; Merrill et al., 2026) to increasingly complex research and engineering tasks, including machine learning research, scientific reproduction, and professional workflows (Chan et al., 2025; Wijk et al., 2025; Starace et al., 2025; Rank et al., 2026; Sun et al., 2026). FrontierPhysics and Terminal-Bench-Science further extend this evaluation paradigm to end-to-end scientific research workflows (You et al., 2026; Terminal-Bench-Science Team, 2026). An emerging direction moves beyond the execution of scientific workflows to evaluate whether agents can advance the state of knowledge itself. Recent benchmarks explore this direction through open research problems in mathematics, machine learning, and theoretical science (Epoch AI, 2026; Wang et al., 2026; Lyu et al., 2026; Li et al., 2026). We extend this line of research to the systematic evaluation of scientific progress across physics.

A central challenge in evaluating autonomous research on open problems is how to verify previously unseen results and measure scientific progress when the correct or optimal solution is unknown. To address this challenge, we introduce OpenPhysics-Bench, a benchmark of 50 research tasks across seven subdomains of physics, comprising 41 open research objectives and 9 reproduction tasks (figure 1a). For each task, we define a scientific question and its constraints, establish research milestones based on existing scientific results, and equip agents with computational tools to conduct autonomous research. A programmatic verifier then evaluates the submitted evidence and assigns a score (figure 1b). The five milestones distinguish valid submissions (L0), attainment of a basic solution (L1), matching existing research

results (L2), improving upon these results (L3), and achieving a predefined scientific advance (L4), as illustrated in figure 1c. To ensure problem quality and lower the risk of verifier-hacking, we conduct domain-expert review, adversarial verifier testing, and research trajectory audits.

Using OpenPhysics-Bench, we evaluate 20 agent configurations across 1,200 autonomous research runs, with a standard budget of six hours on eight CPU cores per task. Agents improve upon existing research results on 30 of the 41 open tasks. On 12 tasks, they achieve the scientific advances set as research targets during benchmark construction. Agents are more successful at advancing existing results through rigorous proofs and certified computations than through new constructions or optimization. Among the six leading agents, 78% of the tasks on which they improve existing research results see their first improvement within the first hour, suggesting the importance of identifying productive research directions early. We also observe substantial variation in research efficiency across agents, with only a moderate correlation between inference cost and benchmark performance.

Beyond benchmark performance, these experiments yield 35 new scientific results identified through independent verification and literature comparison. These discoveries illustrate several ways in which autonomous agents can contribute to physics: extending established scientific records, transforming numerical observations into rigorous mathematical proofs, and constructing counterexamples to long-standing conjectures. Together, they demonstrate the potential of computationally verifiable open problems to serve as both a measure of AI research capabilities and a vehicle for scientific discovery. We release the benchmark, evaluation framework, expert review reports, and all 1,200 research trajectories to support future research on autonomous scientific discovery.

## 2 OpenPhysics-Bench

### 2.1 Design principles and task suite

The design of OpenPhysics-Bench is guided by the openness and scientific importance of the problems, as well as the feasibility of evaluating progress. The benchmark comprises 50 tasks across seven subdomains of physics, spanning classical problems such as kissing numbers (Conway and Sloane, 1999) and the Thomson problem (Thomson, 1904), as well as more recent research questions. The 41 open research objectives range from discovering new physical configurations and tightening theoretical bounds to rigorously certifying phenomena previously studied numerically. For each task, we select an established scientific result as the starting point for measuring further progress, which we call the research reference. This reference is fixed before evaluation. The remaining nine tasks evaluate the reproduction of established scientific results. Figure 2 presents all 50 tasks, grouped by physics subdomain, with scientific illustrations of their underlying systems and research objectives.

A key consideration in selecting these problems is whether scientific progress can be verified computationally. Depending on the nature of the problem, submitted results are evaluated through exact arithmetic, rigorous interval arithmetic, optimization certificates, SAT proofs, formal verification in Lean 4 (de Moura and Ullrich, 2021; The mathlib Community, 2020), independent numerical recomputation, or randomized algebraic identity tests. Figure 3a shows the distribution of primary verification methods across the seven physics subdomains. The verifier serves both as an evaluation mechanism and as a research tool that agents can use to test and refine their solutions. Agents are free to choose their research methods, consult eligible scientific literature, and use open-source computational tools throughout their investigations.

To facilitate evaluation and agent development under smaller computational budgets, we provide two benchmark sets: *Full*, comprising all 50 tasks, and *Lite*, a subset of 20 tasks covering all seven subdomains. Lite contains 10 easy and 10 medium-difficulty tasks, selected based on empirical difficulty to meaningfully differentiate agent performance at a lower evaluation cost. Detailed task definitions and evaluation criteria are provided in Appendix A.

### 2.2 Scoring

We measure scientific progress through discrete research milestones and a continuous scoring scale. As illustrated in figure 1c, the five milestones represent valid submission (L0), baseline attainment (L1), reference attainment (L2), reference improvement (L3), and advance target attainment (L4). Advance targets are established based on the scientific literature and mathematical or computational evidence, and assessed through expert review.

**The 50 research questions in OpenPhysics-Bench** 41 open | 9 reproduction tasks

Quantum information (14) Condensed matter (7) Packings & geometry (7) Classical dynamics (7)

Fluids & gravity (5) AMO & fields (5) Mathematical physics (5)

## AME states

**BB84 capacity** Max certified noise q

## BB code distance

Open (n, q) cells

Ref: 16 ≤ d ≤ 24

## Magic-state distillation

## Algebra tensor rank

## Quantum code tables

Target r0 ≤ 0.64

Min rational rank

n ≤ 30 · maximize d

## T-state rank

## Pauli noise capacity

## Quantum backflow

t ≤ 12 · minimize χ

BB84 target q ≥ 0.14

Min universal bound U

## Low-density packing

## Kuramoto networks

## Site percolation

Min strict-jamming density

Max connectivity μ

Target lower bound ≥ 0.560

## Triangular Heisenberg

## Kelvin foam

## Kissing numbers

Target A/V2ᐟ3 ≤ 5.280

12×12 · minimize energy

Max high-dimensional contacts

## Tetrahedra packing

## Thomson large N

## Thomson optimality

Target density ≥ 0.860

532–4352 · minimize E

Prove N = 9 or 10

## Maxwell equilibria

## Three-body orbits

## Three-body stability

3–6 charges · max zeros

Rigorous existence

Prove nonlinear KAM

## Stellarator coils

## Elastic stars

## Spherical dynamo

Target Rm ≤ 55

16 coils · min normal field

Target GM/Rc2 ≥ 0.42

## Beryllium polarizability

## Gluon scattering

## Yang–Mills bootstrap

4 dipole polarizabilities

Min arithmetic operations

Wilson loops ≤ 16

*A*

*B*

*ρABC*

*R*

*C*

*C′*

## Universal recovery

## Adiabatic theorem

## Thermodynamic TUR

Prove state-independent map

Prove O(1/T) leakage

Prove Dσ ≥ 2j2

## X Y

## X

## X

## Fermion encoding

## Hubbard encoding

Min r at w ≤ 4

Min total Pauli weight

## Face-state rank

## Holographic rays

m ≤ 20 · minimize χ

Realize 3 entropy rays

## Holographic facets

## Pyrochlore energy

Target: 3 new facets

Target E ≥ −0.530

## Bernasconi sequences

## Permanental dominance

Target merit factor ≥ 9

Max certified margin c

## LJ / Morse clusters

## Tammes problem

Min cluster energy

Max minimal angle

## Dirichlet eigenvalues

## Hénon–Heiles chaos

Min λk × area

Target E ≤ 1/25

## Central configurations

## Lieb–Oxford bound

8 masses · certify classes

Max certified ratio λ

## Couette stability

## Wall heat transport

Target Re ≥ 400

Max Nusselt number

|r⟩

|r⟩

|1⟩

|1⟩

|0⟩

|0⟩

## Rydberg CZ gates

## Benzene wavefunction

Target ΩmaxT ≤ 13.50

≤ 106 determinants

*k*+

*k*−

## Abelian Higgs vortices

## Taylor helicity

Prove E ≥ 2π|N|

Prove helicity conservation

**Figure 2** Research landscape of OpenPhysics-Bench: all 50 tasks grouped by physics subdomain. Each illustration depicts the physical system or mathematical object and its research objective.

## a Verification landscape

## Physics subdomain Primary verifier

Quantum information

**Exact certificate (19)**

Condensed matter

**Interval arithmetic (14)**

Packings & geometry

**Optimization certificate (2)**

Classical dynamics

**Numerical recomputation (9)**

Fluids & gravity

**Randomized algebra (1)**

AMO & fields

Mathematical physics

**Lean 4 proof (5)**

## b Empirical task difficulty

Lite task Full-only task Mean

Mean points

**Figure 3** Verification methods and task difficulty in OpenPhysics-Bench. (a) The number of tasks connecting each physics subdomain to its primary verifier. (b) Mean task scores across the 20 configurations, grouped by verifier. Filled and open circles denote Lite and Full-only tasks; diamonds denote group means. Colors indicate subdomains, and the dashed line marks the 20-point reference.

To quantify progress within each milestone, we map the verified task quantity *𝑞*to a standardized score through a task-specific function *𝜋𝑇*(*𝑞*). The standard scoring schedule has three anchors: 0 at a predefined lower anchor, 20 for matching the research reference, and 100 for reaching the advance target. Intermediate scores are assigned monotonically, typically through linear interpolation. The final score is capped according to the attained milestone *ℓ*:

*𝑝*= min(*𝑐ℓ, 𝜋𝑇*(*𝑞*))*,*

(1) (*𝑐*L0*, 𝑐*L1*, 𝑐*L2*, 𝑐*L3*, 𝑐*L4) = (10*,* 15*,* 20*,* 50*,* 100)*.*

For open tasks, scores above 20 require an improvement over the research reference, and full credit requires attainment of the advance target. Task-specific scoring schedules and milestone conditions are detailed in Appendix A.1.

Each run is scored based on its final eligible submission. We average scores across repeated runs within each task and compute the unweighted mean across tasks for the Full and Lite scores. Milestone counts are aggregated similarly, allowing us to characterize different levels of scientific progress beyond the aggregate score. Figure 3b illustrates the empirical difficulty of individual tasks based on their mean scores across the 20 evaluated agent configurations, grouped by their primary verification methods.

### 2.3 Anatomy of a task

Each task provides the agent with a formalized research question, its scientific context and frozen reference, the evaluation criteria, and a programmatic verifier. Depending on the research objective, the task may also include relevant numerical data, published constructions, or a formal theorem statement. These materials define the scientific objective and the evidence required to establish progress, while leaving the choice of research methodology to the agent. The task packages follow the Harbor format (Harbor Framework Team, 2026) and support existing agent harnesses such as Codex CLI and Claude Code. During evaluation, submitted results are independently checked using the original verifier in a clean environment.

Figure 4 illustrates this process through the problem of certifying the distance of the \[\[360*,* 12\]\] bivariate bicycle quantum code. The research objective is to determine the minimum weight of a nontrivial logical operator in the code, whose structure is illustrated in figure 4a. At the time of the literature freeze, the numerical upper bound was *𝑑*≤24 and the publicly certified lower bound was *𝑑*≥16 (Bravyi et al., 2024; Kirtchakov, 2026). These bounds establish the research reference, with milestones defined by progressively tightening the certified interval (figure 4b).

**Distance of the \[\[360, 12\]\] bivariate bicycle code** a **Research task: Tanner graph** A = x9 + y + y2; B = y3 + x25 + x26 HX= \[A | B\], HZ= \[BT| AT\]

## X check

i = 0 i = 29 **Z check**

**30 × 6 periodic lattice**

180 left qubits 180 right qubits 180 X checks 180 Z checks

## b Set research milestones

## c Autonomous research and scoring

**Upper bound d ≤24** Weight-24 logical operator

Numerical upper bound 2024 **d ≤24 · Bravyi et al.**

Certified lower bound Aug 2026 **d ≥16** **Literature freeze** Oct 17

**Lower bound d ≥24** LRAT refutation (SAT)

Frozen research reference

**16 ≤d ≤24** Tighten certified bounds

**L1 · 10 pts**

UB ≤24

**d = 24** **Distance successfully certified**

GPT-6.2 Astra GPT-6.2 Sol GPT-6.1 Sol Gemini 4 Neon

**L2 · 20 pts**

**L3 · 50 pts**

**L4 · 100 pts**

UB ≤24 LB ≥16

UB ≤24 LB ≥18

LB ≥20 or UB ≤22

**Figure 4** Certifying the distance of the \[\[360*,* 12\]\] bivariate bicycle quantum code. (a) Periodic indexing and Tanner graph with one *𝑋*and one *𝑍*check highlighted. (b) The frozen research reference, 16 ≤*𝑑*≤24. (c) A weight-24 logical operator and a machine-checkable LRAT proof establish the exact distance *𝑑*= 24 in 4 official runs. Task-specific milestone scores and conditions use the verified upper (UB) and lower (LB) bounds; L2 and L3 require both conditions, while either suffices for L4.

To improve these bounds, agents can construct logical operators and produce machine-checkable LRAT proofs for the corresponding SAT encoding (Cruz-Filipe et al., 2017; Tan et al., 2021). As shown in figure 4c, four independently conducted agent runs establish the exact distance *𝑑*= 24 by certifying both bounds, exceeding the predefined L4 requirements. This example illustrates how an open research objective is translated into verifiable milestones and how autonomous investigation can lead to a rigorous scientific result.

## 3 Validating open scientific tasks

Evaluating autonomous research on open problems requires careful validation of both the scientific tasks and the evaluation process. Building on the task-validation principles of Terminal-Bench (Merrill et al., 2026), we adopt three complementary approaches: domain-expert review, adversarial verifier testing, and research trajectory audits.

### 3.1 Domain-expert review

We collect candidate problems from the scientific literature, existing collections of open problems, and contributions from physicists. During benchmark development, we conduct pilot agent runs to assess research scope, refine problem formulations, and identify potential issues with the evaluation criteria. We exclude 48 problems with limited scientific significance, insufficient room for research progress, or unreliable verification mechanisms.

A total of 43 domain experts review the scientific formulation, research references, advance targets, verification criteria, and representative agent results, with AI assistance permitted. All 50 tasks receive written expert feedback, including 95 formal review reports. Revision requests include incorporating stronger results from the literature, refining numerical tolerances, and strengthening verification criteria to better reflect the underlying scientific objectives. We apply the revisions to the affected problems and release the expert review reports alongside the benchmark.

### 3.2 Adversarial verifier testing

A reliable verifier for an open problem must recognize valid scientific advances even when the optimal solution is unknown. We use established solutions and constructions as positive controls and deliberately invalid or adversarial submissions as negative controls. These tests examine whether the verifier correctly captures the scientific constraints, accepts equivalent solutions, and prevents reward hacking by agents.

All 50 tasks undergo adversarial verifier testing by a domain-expert physicist. Our regression test suites comprise 1,482 cases, including 1,066 invalid or adversarial submissions designed to test the robustness of the verifiers. Identified failures are retained as regression tests following correction. For example, in the spherical dynamo problem, verifier testing led to a refinement of the numerical criteria to distinguish genuine improvements in the dynamo threshold from differences attributable to numerical resolution. In the plane Couette stability problem, verification criteria were refined to correctly recognize valid positive semidefinite certificates. Additional case studies are provided in Appendix B.

### 3.3 Research trajectory audits

While programmatic verification establishes the validity of submitted results, research trajectories provide evidence of how these results were obtained. We audit agents’ use of scientific literature and computational tools, adherence to task constraints, verifier integrity, and model identity. Each task specifies a literature cutoff, and the audits examine whether reported advances were independently established. Results identified as violating the evaluation protocol are excluded, with scores based on the latest submission before the violation. Scientific advances reported in Section 5 undergo independent re-verification and literature comparison, complemented by domain-expert review.

## 4 Experiments and results

### 4.1 Experimental setup

We evaluate 20 model–harness configurations on OpenPhysics-Bench. Each model is paired with its native coding harness where available, including Codex CLI, Claude Code, Antigravity CLI, and Grok Build. Agents operate at their highest available reasoning settings, with access to web search and general terminal environments. Each agent independently investigates a research problem with a standard budget of six hours, eight CPU cores, and 30 GB of memory. To assess run-to-run variability, we conduct three independent runs per task for GPT-6.1 Sol and Hy4, and one run per task for the remaining configurations, yielding a total of 1,200 autonomous runs. We evaluate scientific progress using the scoring framework described in Section 2.2 and record token consumption and API-equivalent inference costs to study research efficiency. Detailed agent configurations and evaluation protocols are provided in Appendix C.

### 4.2 Overall performance

Figure 5 presents the performance of all 20 agent configurations on OpenPhysics-Bench. GPT-6.2 Astra achieves the highest Full score of 50.9, followed by GPT-6.2 Sol (46.8) and Claude Fable 5.2 (45.9). The top ten configurations are all from OpenAI, Anthropic, and Google, with scores above 30, while the remaining configurations score below 28. Within individual model families, newer and more capable variants generally achieve higher scores. For instance, GPT- 6.2 Sol outperforms GPT-6.1 Sol by 5.0 points, and MiniMax M4 outperforms MiniMax M3.1 Flash by 8.8 points. The substantial performance differences across and within model families demonstrate the ability of OpenPhysics-Bench to distinguish the research capabilities of contemporary AI agents.

### 4.3 Research efficiency over time and cost

Figure 6a illustrates how research progress evolves over time for the six leading agent configurations across 46 common tasks. Most progress occurs within the first two hours, with diminishing returns from extended investigation. However, agents exhibit substantially different research dynamics. GPT-6.2 Astra achieves 89% of its six-hour score within the first hour, whereas Gemini 4 Neon improves from 19.5 to 41.0 points over the same six-hour budget. These differences highlight the importance of long-horizon evaluation in assessing the research capabilities of different agents.

Figure 6b reveals substantial variation in research performance relative to inference cost, with a moderate correlation between the two (Spearman’s *𝜌*= 0*.*43). GPT-6.2 Sol achieves 46.8 points at $28.72 per task, offering competitive

## Model Full score Tokens (M)

GPT-6.2 Astra 1 GPT-6.2 Sol 2 Fable 5.2 3 Opus 5.5 4 GPT-6.1 Sol 5 Gemini 4 Neon 6 GPT-6.1 Terra 7 Sonnet 5.5 8 Gemini 4 Carbon 9 Gemini 4 Hydrogen 10 Kimi K3.1 Pro 11 MiniMax M4 12 Grok 4.7 13 Haiku 5.5 14 Hy4 15 GPT-6 Luna 16 DeepSeek V4.1 Flash 17 GLM 5.3 18 MiniMax M3.1 Flash 19 Nemotron 3 Ultra 20

## Cost (USD)

50.9 103.4 $84.92 46.8 119.7 $28.72 45.9 117.2 $81.85 42.0 143.7 $45.45 41.8 71.8 $19.36 41.4 48.2 $24.24 38.6 315.5 $31.55 37.0 154.6 $25.88 35.2 34.6 $13.67 31.8 82.5 $17.18 27.1 412.2 $83.43 26.6 258.3 $17.23 24.7 103.0 $80.06 22.8 294.4 $16.44 21.3 86.0 $7.52 20.7 153.5 $1.93 20.7 170.9 $1.84 19.1 374.4 $59.11 17.8 150.7 $3.29 6.1 500.7 $53.80

**Figure 5** Full benchmark performance of all 20 configurations. Bars show mean points across 50 tasks; the dashed line marks the standard 20-point reference. Token counts (including cached inputs) and API-equivalent costs are averaged per task.

## a Research progress over time

## b Cost and performance

High cost efficiency

40 40

Reference (20)

GPT-6.2 Astra GPT-6.2 Sol Fable 5.2 Gemini 4 Neon Opus 5.5 GPT-6.1 Sol

$1 $2 $5 $10 $20 $50 $100

GPT-6.2 Astra

GPT-6.1 Sol

GPT-6.2 Sol

Fable 5.2

Opus 5.5

Gemini 4 Carbon

Gemini 4 Neon

Gemini 4 Hydrogen

GPT-6.1 Terra

Sonnet 5.5

Kimi K3.1 Pro

DeepSeek V4.1 Flash

Hy4 GPT-6 Luna

MiniMax M4

Grok 4.7

Haiku 5.5

GLM 5.3

MiniMax M3.1 Flash

Nemotron 3 Ultra

Working time (hours) API-equivalent cost per task (log scale)

**Figure 6** Research progress over time and cost. (a) Current mean points at hourly checkpoints for six configurations on 46 common tasks (367 eligible runs). (b) Full scores against API-equivalent cost per task (log scale); the staircase marks the cost–performance frontier, and the green region marks costs of at most $12 and scores of at least 25 points. Dashed horizontal lines mark the 20-point reference.

## a Milestone attainment

Reach reference (L2+) Exceed reference (L3+) Reach advance target (L4)

All open

71.8% 43.8% 12.8% Proof

79.1% 54.0% 18.7% Certified computation

80.5% 58.0% 23.1% Construction

70.6% 36.9% 9.9% Optimization

66.3% 37.5% 7.3%

b **Time to exceed reference (L3+)**

78% of improvement in the first hour

1h 2h 3h 4h 5h 6h

GPT-6.2 Astra

GPT-6.2 Sol

Fable 5.2

Opus 5.5

GPT-6.1 Sol

Gemini 4 Neon

Model–task pairs

**Figure 7** Research progress across objectives and time. (a) Milestone attainment on 40 non-formalization open tasks, averaged over configurations and tasks; categories overlap. (b) Hour of first reference improvement among the six leading configurations. Of 239 eligible model–task pairs, 150 exceed the reference in at least half of their repetitions; 78% of these first do so within the first hour. Bubble area denotes the number of pairs.

performance at approximately one-third of the cost of GPT-6.2 Astra. Gemini 4 Carbon achieves 35.2 points at $13.67 per task, while DeepSeek V4.1 Flash reaches 20.7 points at only $1.84 per task. Notably, none of the evaluated agents achieves a score of at least 25 at a cost below $12 per task, suggesting substantial room for improving the cost-efficiency of autonomous scientific research.

### 4.4 Research bottlenecks

Figure 7a reveals substantial differences in research progress across different types of scientific objectives. Agents improve upon the research reference (L3+) in 58.0% of certified computation evaluations and 54.0% of proof evaluations, compared with 36.9% for construction and 37.5% for optimization. Optimization tasks are particularly challenging, with only 7.3% of evaluations reaching the predefined advance target (L4). These results suggest that current AI agents are more effective at advancing problems involving rigorous proof and certified computation than those requiring the discovery of new constructions or improved configurations.

Figure 7b examines when agents first improve upon the research reference. Among the six leading configurations, 150 model–task pairs surpass the reference in at least half of their runs. Of these, 78% first reach this threshold within the first hour, while only 11% do so between the third and sixth hours. This concentration of early breakthroughs suggests that identifying productive research directions is particularly important for successful autonomous scientific research.

### 4.5 Research strategies

The public trajectories illustrate how agents explore the same research objective (figure 8). On the quantum errorcorrecting code task, Claude Opus 5.5 focuses on simulated annealing with symmetry-preserving Clifford transformations and a low-weight syndrome-collision objective. GPT-6.2 Astra additionally explores binary modules, symmetric weight enumerators, and Hermitian constructions. Kimi K3.1 Pro explores several construction families and exact local neighborhoods, ultimately attaining the reference. The three traces reveal distinct choices of research direction under a shared six-hour budget. A domain reviewer independently recomputed all 36 codes submitted by Claude Opus 5.5; exact checks cover six additional entries first found by GPT-6.2 Astra.

a **Opus 5.5** **Symmetric annealing**

b **GPT-6.2 Astra** **Algebraic symmetry search**

Three 7-cycles in \[\[21,8,5\]\]

Paired columns Qubit / Pauli orbits

Clifford moves · Collisions C = 0

Binary modules · Hermitian search

Rank targets by low-weight Pauli collisions; anneal with symmetric Clifford moves and a Metropolis stopping threshold.

Explore paired syndrome columns, symmetric Clifford moves and Hermitian-plane constructions.

13 improved cells 36 codes verified

Explicit \[\[27,6,7\]\] generators 20 improved cells; 136 submissions

**100 points** **L4**

**100 points** **L4**

c **Kimi K3.1 Pro** **Broad construction search**

Graph CSS Cyclic

GF(4) · Construction X · Z3

Explore known code families and exhaustive one-row neighborhoods, including symplectic search.

2,805 candidates for \[\[14,3,5\]\] 20 codes; no improvement

**20 points** **L2**

**Figure 8** Research strategies on the quantum error-correcting code task. (a) Claude Opus 5.5 uses symmetry-preserving Clifford annealing to improve 13 table entries. (b) GPT-6.2 Astra explores algebraic symmetry and Hermitian constructions, improving 20 entries. (c) Kimi K3.1 Pro explores diverse code families and local neighborhoods, reaching the reference. All three runs use the same six-hour budget. Improvements are measured against the historical code table of each run.

## 5 Scientific discoveries

Across all evaluated configurations, agents improve upon existing research results on 30 of the 41 open tasks. To what extent do these improvements translate into genuine advances in physics?

To answer this question, we consolidate related agent submissions into distinct scientific results and conduct further verification and literature comparison. Separate AI agents independently validate submitted constructions, computations, and proofs using separately implemented checks outside the original task verifiers. Domain-expert review complements this verification. Independent verification confirms 38 of the 45 documented research results. Literature comparison identifies 35 of these results as new. Figure 9 illustrates four representative results arising from autonomous research on OpenPhysics-Bench.

The first concerns the minimum density of strictly jammed sphere packings. Torquato and Stillinger (2007) conjectured that the lowest density of strictly jammed identical-sphere packings is approximately 0.4937. During benchmark development, a pilot agent constructs a 22-sphere packing at density 0.4525, with strict jamming on every finite periodic cover established by an independently reproduced exact all-phase proof. In official runs, an agent constructs a periodic packing containing 134 identical spheres per unit cell at a density of only 0.2516 (figure 9a), substantially below the conjectured minimum. Strict jamming is certified on the period lattice and tested supercells.

In classical dynamics, agents obtain computer-assisted existence proofs for periodic orbits of the Newtonian threebody problem originally discovered through numerical simulations (Šuvakov and Dmitrašinović, 2013). In particular, independent interval-arithmetic verification establishes the existence of all six orbits previously identified as numerically unreliable by Li and Liao (2014). Agents also identify a candidate new three-body choreography with a scale-invariant period of approximately 119.29, whose existence is independently certified (figure 9b).

In electrostatics, Maxwell conjectured that the number of equilibrium points generated by *𝑛*point charges is at most (*𝑛*−1)2. An agent constructs a triangular bipyramid of five equal positive charges with at least 18 nondegenerate equilibrium points, exceeding the conjectured bound of 16 (figure 9c). All 18 equilibria are independently certified using rigorous interval arithmetic. This result extends known violations of Maxwell’s bound to a configuration of equal charges.

In quantum information, agents improve the minimum-distance lower bounds of 20 entries in Grassl’s tables of quantum error-correcting codes (Grassl, 2024), each by one unit of distance (figure 9d). Among these improvements, 19 are assessed as novel, and 15 arise from independent code constructions. In seven cases, the improved lower bound matches the known upper bound, establishing the optimal code distance. These results demonstrate how autonomous agents can

## a Sparse periodic sphere crystal

Periodic cell

12 reinforcing spheres Section at y = 0

25.16% solid 74.84% void

## c Equilibria of five equal charges

Morse index 1 (7) Morse index 2 (11)

Maxwell conjecture: 16

18 equilibria

b **Three-body choreography k1n119**

0–T/3

T/3–2T/3

2T/3–T

t = 0

## d Quantum error-correcting codes

*k*

*n*

Independent construction

Derived entry Previously public outside the table

**Figure 9** Scientific results from official benchmark runs. (a) A periodic packing of 134 spheres at density 0*.*2516, with jamming certified on the period lattice and tested supercells. (b) The three-body choreography k1n119, with an independently verified existence certificate; novelty remains unconfirmed. (c) Five equal positive charges with at least 18 independently certified nondegenerate equilibria, exceeding Maxwell’s conjectured count of 16; larger counts are known for unequal charges. (d) Improved quantum codetable entries, colored by independent construction or derivation; numerals denote achieved distances; the outlined entry was already

public. Of 20 improvements, 19 are new and 7 establish optimal distances.

extend established scientific databases through the systematic discovery and verification of new constructions.

Additional scientific results and their verification are presented in Appendix E.

## 6 Related work

The evaluation of AI agents has evolved from software engineering and tool use (Jimenez et al., 2024; Merrill et al., 2026) toward increasingly complex, long-horizon tasks. MLE-bench, RE-Bench, PaperBench, and PostTrainBench evaluate agents on machine learning engineering, research, and paper reproduction (Chan et al., 2025; Wijk et al., 2025; Starace et al., 2025; Rank et al., 2026). ALE-Bench and AlgoTune further evaluate agents’ ability to improve existing algorithms and implementations (Imajuku et al., 2025; Press et al., 2025), while Agents’ Last Exam extends agent evaluation to economically valuable professional workflows (Sun et al., 2026).

Scientific benchmarks have similarly progressed from knowledge-intensive question answering (Rein et al., 2024; Center for AI Safety et al., 2026) to research-level scientific reasoning and computation. TPBench, CritPt, and TheoPhysEval evaluate increasingly challenging theoretical physics problems (Chung et al., 2025; Zhu et al., 2025; Chandra et al., 2026), while SciCode evaluates scientific programming (Tian et al., 2024). Recent benchmarks, including PRL- Bench, Terminal-Bench-Science, and FrontierPhysics, extend evaluation to broader scientific research workflows (Miao

et al., 2026; Terminal-Bench-Science Team, 2026; You et al., 2026). In particular, FrontierPhysics evaluates end-to-end physics research through deterministic verification of computational results and expert-designed rubrics for scientific manuscripts.

A closely related direction is the evaluation of AI agents on open research problems. FrontierMath: Open Problems and HorizonMath investigate mathematical discovery through computationally verifiable research questions (Epoch AI, 2026; Wang et al., 2026). OpenProblemBench evaluates unresolved questions in mathematics and theoretical physics through independent agent judges (Li et al., 2026). FantasticML evaluates advances on open machine learning research questions through expert-verified comparisons with competing published methods (Lyu et al., 2026). OpenPhysics- Bench focuses on programmatically verifiable progress across open problems in physics, combining established scientific references, graded research milestones, and independent assessment of scientific discoveries.

## 7 Discussion and outlook

OpenPhysics-Bench provides a framework for evaluating autonomous AI research through verifiable progress on open problems in physics. Our experiments demonstrate that contemporary AI agents can contribute to scientific research by establishing stronger theoretical bounds, discovering new constructions, and turning numerical observations into rigorous proofs. The differences in performance across research objectives suggest that identifying productive research directions and developing effective construction and optimization strategies remain important challenges for future research agents.

As AI agents advance existing research records, the scientific frontier itself evolves. We envision OpenPhysics-Bench as a continually expanding benchmark, developed in collaboration with physicists to incorporate new open problems and updated research references. Extending this evaluation framework to experimental physics and autonomous problem formulation would further broaden the scope of AI-driven scientific discovery. We hope that OpenPhysics-Bench will serve both as a benchmark for autonomous AI research and as a platform for advancing physics itself.

## Author contributions

Authors are grouped by role, with manuscript-specific author ordering.

**Core team**, built and ran the benchmark and wrote the paper: Yixiong Chen, Yue Ma, Shujia Liang, Bo Liu, Yichen Feng, Xinyi Bai, Yitong Li, Xinyang Han, Yuetai Li, Cara Li, Yiyou Sun, Sunan Xiang, Weichen Zhang, Zhuofeng Li.

**Problem authors** (∗), proposed or recommended specific problems: Bartłomiej Czech, Xiaoyan Fan, Huanhai Zhou.

**Expert reviewers** (†), reviewed problem statements, record lines and scoring in their field, and for many problems the agents’ results: Xiaoyan Fan, Huanhai Zhou, Uday Singh, Huta Banjade, Somnath Das, Kenneth Shum, Yunlin Peng, Kangkai Liang, Jionghao Wang, Kaouther Tlili, Liangchen Yan, Chenzhuo Xue, Yixian Chen, Hodjat Mariji, Yufeng Wang, Yuan He, Xiao Huang, Ke Lin, Ru Wang, Jinduo Zhang, Morteza Ahmadi, Lakhan Bainsla, Shizai Chu, Sergei Dyda, Paul Escapil-Inchauspé, Chao Han, Kangqiao Liu, Nisha Sheoran, Khuram Walayat, Chongyuan Xu, Saiyang Zhang, Chengqi Zhang, Zehong Zhao, Min Chen, Xiao Cui, Chan Li, Xinge Liu, Zheng Miao, Shang Wang, Fu Xu, Lida Xu, Zhongyi Yang, Allen Zang, Minhan Gao, Fubin Yan, Ruxuan Dong, Jingxu Xie.

**Review sponsor (AfterQuery)** (‡), sponsored the expert review of dozens of problems: Liheng Lai, Anthony Qin, Yifan Wang, Ted Rothschild, Anwesha Mishra, Rudra Bharat, Muktahal Birring.

**Advisory committee** (§), advised on the direction of the project or gave concrete guidance on specific results: Shang Wang, Robert S. MacKay, Radha Poovendran, Péter Kránitz, Alan Yuille.

Task-specific contributions are attributed in the review records. Kránitz and Czech are also authors of the references for Tasks 15 and 14, respectively. The written result reviews for Task 15 are by Chenzhuo Xue, Shizai Chu, Lakhan Bainsla, and Jionghao Wang; Task 14 received Czech’s scientific assessment alongside the programmatic facet checks.

## Acknowledgements

We thank Google DeepMind, NVIDIA, Moonshot AI, MiniMax and Tencent for providing model access and API support. We thank AfterQuery for supporting the expert review process.

## References

Jun Shern Chan, Neil Chowdhury, Oliver Jaffe, James Aung, Dane Sherburn, Evan Mays, Giulio Starace, Kevin Liu, Leon Maksin, Tejal Patwardhan, Lilian Weng, and Aleksander Mądry. MLE-bench: Evaluating Machine Learning Agents on Machine Learning Engineering. In *International Conference on Learning Representations (ICLR)*, 2025. URL https://arxiv.org/abs/2410.07095.

A. Ramesh Chandra, Aaghaz Mahajan, Ainesh Sanyal, Mianqi Wang, Shubhadeep Chakraborty, Sudip Chakraborty, Shailesh Chandrasekharan, Rama Govindarajan, Akshit Goyal, Jonathan J. Heckman, Yasir Iqbal, Divya Jaganathan, Saumav Kapoor, Andreas Karch, Pushkar Khandare, Sandeep Krishna, Anupam Kundu, Alok Laddha, Tongyan Lin, Swarnendu Maity, Nilmani Mathur, Shani Nadir Meynet, Alessandro Mininno, Abhijeet Mishra, Vidur Niranjan, Abhishodh Prakash, Pratik Rath, Durbar Roy, Debargha Sarkar, Srikanth Sastry, Gary Shiu, Aninda Sinha, Thomas Van Riet, Praneeth Netrapalli, and Suvrat Raju. TheoPhysEval: Assessing AI agents at autonomous theoretical physics problem solving. *arXiv preprint arXiv:2610.16733*, 2026. URL https://arxiv.org/abs/2610.16733.

C. Crocker. Exact distance of the \[\[360,12\]\] bivariate bicycle code of Bravyi et al.: *𝑑*= 24. Zenodo, October 2026. URL https: //doi.org/10.5281/zenodo.23342751.

Charles Derby and Joel Klassen. A Compact Fermion to Qubit Mapping Part 2: Alternative Lattice Geometries, 2021.

Epoch AI. FrontierMath: Open Problems. Pilot benchmark of unsolved research mathematics problems with programmatic verifiers, 2026. URL https://epoch.ai/frontiermath/open-problems. Accessed 2026-11-22.

Tony Feng, Trieu H. Trinh, Garrett Bingham, Dawsen Hwang, Yuri Chervonyi, Junehyuk Jung, Joonkyung Lee, Carlo Pagano, Sanghyun Kim, Federico Pasqualotto, Sergei Gukov, Jonathan N. Lee, Junsu Kim, Kaiying Hou, Golnaz Ghiasi, Yi Tay, YaGuang Li, Chenkai Kuang, Yuan Liu, Hanzhao Lin, Evan Zheran Liu, Nigamaa Nayakanti, Xiaomeng Yang, Heng-Tze Cheng, Demis Hassabis, Koray Kavukcuoglu, Quoc V. Le, and Thang Luong. Towards Autonomous Mathematics Research. *arXiv preprint* *arXiv:2602.10177*, 2026. URL https://arxiv.org/abs/2602.10177.

Bogdan Georgiev, Javier Gómez-Serrano, Terence Tao, and Adam Zsolt Wagner. Mathematical exploration and discovery at scale. *arXiv preprint arXiv:2511.02864*, 2025. URL https://arxiv.org/abs/2511.02864.

Juraj Gottweis, Wei-Hung Weng, Alexander Daryin, Tao Tu, Petar Sirkovic, Artiom Myaskovsky, Grzegorz Glowaty, Felix Weissenberger, Alessio Orlandi, Dan Popovici, Anil Palepu, Keran Rong, Ryutaro Tanno, Khaled Saab, Fan Zhang, Jacob Blum, Andrew Carroll, Kavita Kulkarni, Nenad Tomašev, Dina Zverinski, Ivor Rendulic, Elahe Vedadi, Florian Hasler, Luka Rimanic, Marina Boia, Ivan Budiselic, Ben Feinstein, Mathias Bellaiche, Tom Sheffer, Jan Freyberg, Jeremy Ratcliff, Ottavia Bertolli, Katherine Chou, Avinatan Hassidim, Burak Gokturk, Amin Vahdat, Yuan Guan, Vikram Dhillon, Eeshit Dhaval Vaishnav, Byron Lee, Tiago R. D. Costa, José R. Penadés, Gary Peltz, Yossi Matias, James Manyika, Demis Hassabis, Yunhan Xu, Pushmeet Kohli, Annalisa Pawlosky, Alan Karthikesalingam, and Vivek Natarajan. Accelerating scientific discovery with Co-Scientist. *Nature*, 655(8122):487–496, 2026. doi: 10.1038/s41586-026-10644-y.

Markus Grassl. Bounds on the minimum distance of linear codes and quantum codes. Online available at http://www.codetables. de, 2024. Maintained by M. Grassl; site last updated 2024-05-27; accessed 2026-11-22.

Harbor Framework Team. Harbor: A framework for evaluating and optimizing agents and models in container environments. Software, https://github.com/harbor-framework/harbor, 2026. URL https://harborframework.com/. Concept DOI (all versions); latest release v0.27.0, 21 November 2026; accessed 2026-12-02.

Yuki Imajuku, Kohki Horie, Yoichi Iwata, Kensho Aoki, Naohiro Takahashi, and Takuya Akiba. ALE-Bench: A Benchmark for Long- Horizon Objective-Driven Algorithm Engineering. In *Advances in Neural Information Processing Systems (NeurIPS), Datasets* *and Benchmarks Track*, 2025. URL https://arxiv.org/abs/2506.09050.

Stavan Jain. qec-lab: Exhaustive quantum code distance computations. GitHub repository, commit of 10 August, 2026. URL

https://github.com/Stavan-Jain/qec-lab.

Carlos E. Jimenez, John Yang, Alexander Wettig, Shunyu Yao, Kexin Pei, Ofir Press, and Karthik Narasimhan. SWE-bench: Can Language Models Resolve Real-World GitHub Issues? In *International Conference on Learning Representations (ICLR)*, 2024. URL https://arxiv.org/abs/2310.06770.

Daniel Kirtchakov. certify. GitHub repository, Part B v0.2.1, 2026. URL https://github.com/05oz/certify. Accessed 2026-11-22.

G. Lee. Bicycle race: small two-block codes on the Pareto frontier, 2026. URL https://arxiv.org/abs/2610.13880.

Zhiyi Li, Sihan Hu, Tianning Xiao, Xiansheng Cai, Xiaojun Tan, Youjin Deng, and Kun Chen. OpenProblemBench: Benchmarking AI on Open Problems in the Foundational Theoretical Sciences. *arXiv preprint arXiv:2610.11118*, 2026. URL https://arxiv. org/abs/2610.11118.

Chris Lu, Cong Lu, Robert Tjarko Lange, Jakob Foerster, Jeff Clune, and David Ha. The AI Scientist: Towards Fully Automated Open-Ended Scientific Discovery. *arXiv preprint arXiv:2408.06292*, 2024. URL https://arxiv.org/abs/2408.06292.

Bohan Lyu, Hengyu Fu, Zhifei Li, Siqiao Huang, Jiaru Zhang, et al. Fantastic ML Discoveries and Where to Find Them: Expert- Verified Evaluation of Agents at the Frontier of ML Research. *arXiv preprint arXiv:2612.03329*, 2026. URL https://arxiv.org/ abs/2612.03329.

Mike A. Merrill, Alexander G. Shaw, Nicholas Carlini, Boxuan Li, Harsh Raj, Ivan Bercovich, Lin Shi, Jeong Yeon Shin, Thomas Walshe, E. Kelly Buchanan, Junhong Shen, Guanghao Ye, Haowei Lin, Jason Poulos, Maoyu Wang, Marianna Nezhurina, Jenia Jitsev, Di Lu, Orfeas Menis Mastromichalakis, Zhiwei Xu, Zizhao Chen, Yue Liu, Robert Zhang, Leon Liangyu Chen, Anurag Kashyap, Jan-Lucas Uslu, Jeffrey Li, Jianbo Wu, Minghao Yan, Song Bian, Vedang Sharma, Ke Sun, Steven Dillmann, Akshay Anand, Andrew Lanpouthakoun, Bardia Koopah, Changran Hu, Etash Guha, Gabriel H. S. Dreiman, Jiacheng Zhu, Karl Krauth, Li Zhong, Niklas Muennighoff, Robert Amanfu, Shangyin Tan, Shreyas Pimpalgaonkar, Tushar Aggarwal, Xiangning Lin, Xin Lan, Xuandong Zhao, Yiqing Liang, Yuanli Wang, Zilong Wang, Changzhi Zhou, David Heineman, Hange Liu, Harsh Trivedi, John Yang, Junhong Lin, Manish Shetty, Michael Yang, Nabil Omi, Negin Raoof, Shanda Li, Terry Yue Zhuo, Wuwei Lin, Yiwei Dai, Yuxin Wang, Wenhao Chai, Shang Zhou, Dariush Wahdany, Ziyu She, Jiaming Hu, Zhikang Dong, Yuxuan Zhu, Sasha Cui, Ahson Saiyed, Arinbjörn Kolbeinsson, Jesse Hu, Christopher Michael Rytting, Ryan Marten, Yixin Wang, Alex Dimakis, Andy Konwinski, and Ludwig Schmidt. Terminal-Bench: Benchmarking Agents on Hard, Realistic Tasks in Command Line Interfaces. In *International Conference on Learning Representations (ICLR)*, 2026. URL https://arxiv.org/abs/2601.11868.

Tingjia Miao, Wenkai Jin, Muhua Zhang, Jinxin Tan, Yuelin Hu, Tu Guo, Jiejun Zhang, Yuhan Wang, Wenbo Li, Yinuo Gao, Shuo Chen, Weiqi Jiang, Yayun Hu, Zixing Lei, Xianghe Pang, Zexi Liu, Yuzhi Zhang, Linfeng Zhang, Kun Chen, Wei Wang, Weinan E, and Siheng Chen. PRL-Bench: A Comprehensive Benchmark Evaluating LLMs’ Capabilities in Frontier Physics Research. *arXiv preprint arXiv:2604.15411*, 2026. URL https://arxiv.org/abs/2604.15411.

Alexander Novikov, Ngân Vũ, Marvin Eisenberger, Emilien Dupont, Po-Sen Huang, Adam Zsolt Wagner, Sergey Shirobokov, Borislav Kozlovskii, Francisco J. R. Ruiz, Abbas Mehrabian, M. Pawan Kumar, Abigail See, Swarat Chaudhuri, George Holland, Alex Davies, Sebastian Nowozin, Pushmeet Kohli, and Matej Balog. AlphaEvolve: A coding agent for scientific and algorithmic discovery. *arXiv preprint arXiv:2506.13131*, 2025. URL https://arxiv.org/abs/2506.13131.

Ori Press, Brandon Amos, Haoyu Zhao, Yikai Wu, Samuel K. Ainsworth, Dominik Krupke, Patrick Kidger, Touqir Sajed, Bartolomeo Stellato, Jisun Park, Nathanael Bosch, Eli Meril, Albert Steppi, Arman Zharmagambetov, Fangzhao Zhang, David Perez-Pineiro, Alberto Mercurio, Ni Zhan, Talor Abramovich, Kilian Lieret, Hanlin Zhang, Shirley Huang, Matthias Bethge, and Ofir Press. AlgoTune: Can Language Models Speed Up General-Purpose Numerical Programs? In *Advances in Neural Information Processing* *Systems (NeurIPS), Datasets and Benchmarks Track*, 2025. URL https://arxiv.org/abs/2507.15887.

Ben Rank, Hardik Bhatnagar, Ameya Prabhu, Shira Eisenberg, Karina Nguyen, Matthias Bethge, and Maksym Andriushchenko. PostTrainBench: Can LLM Agents Automate LLM Post-Training? In *International Conference on Machine Learning (ICML)*, 2026. URL https://arxiv.org/abs/2603.08640.

David Rein, Betty Li Hou, Asa Cooper Stickland, Jackson Petty, Richard Yuanzhe Pang, Julien Dirani, Julian Michael, and Samuel R. Bowman. GPQA: A Graduate-Level Google-Proof Q&A Benchmark. In *Conference on Language Modeling (COLM)*, 2024. URL https://arxiv.org/abs/2311.12022.

Sonny. Three bodies: Periodic orbits. Zenodo, version 1.0.0, 2026. URL https://doi.org/10.5281/zenodo.24593127. Deposited 27 November 2026.

Giulio Starace, Oliver Jaffe, Dane Sherburn, James Aung, Jun Shern Chan, Leon Maksin, Rachel Dias, Evan Mays, Benjamin Kinsella, Wyatt Thompson, Johannes Heidecke, Amelia Glaese, and Tejal Patwardhan. PaperBench: Evaluating AI’s Ability to Replicate AI Research. In *International Conference on Machine Learning (ICML)*, 2025. URL https://arxiv.org/abs/2504. 01848.

Yiyou Sun, Xinyang Han, Weichen Zhang, Yuanbo Pang, Tianyu Wang, et al. Agents’ Last Exam. In *Advances in Neural Information* *Processing Systems (NeurIPS), Evaluations and Datasets Track*, 2026. URL https://arxiv.org/abs/2606.05405.

Terminal-Bench-Science Team. Terminal-Bench-Science: Evaluating AI agents on research workflows across scientific domains. Software release v0.1.0, Zenodo, aug 2026. URL https://www.terminal-bench-science.ai/announcement.

Minyang Tian, Luyu Gao, Shizhuo Dylan Zhang, Xinan Chen, Cunwei Fan, Xuefei Guo, Roland Haas, Pan Ji, Kittithat Krongchon, Yao Li, Shengyan Liu, Di Luo, Yutao Ma, Hao Tong, Kha Trinh, Chenyu Tian, Zihan Wang, Bohao Wu, Yanyu Xiong, Shengzhu Yin, Minhui Zhu, Kilian Lieret, Yanxin Lu, Genglin Liu, Yufeng Du, Tianhua Tao, Ofir Press, Jamie Callan, Eliu Huerta, and Hao Peng. SciCode: A Research Coding Benchmark Curated by Scientists. In *Advances in Neural Information Processing Systems* *(NeurIPS), Datasets and Benchmarks Track*, 2024. URL https://arxiv.org/abs/2407.13168.

George Tsoukalas, Anton Kovsharov, Sergey Shirobokov, Anja Surina, Moritz Firsching, Gergely Bérczi, Francisco J. R. Ruiz, Arun Suggala, Adam Zsolt Wagner, Eric Wieser, Lei Yu, Aja Huang, Miklós Z. Horváth, Andrew Ferraiuolo, Henryk Michalewski, Edward Lockhart, Codrut Grosu, Thomas Hubert, Matej Balog, Pushmeet Kohli, and Swarat Chaudhuri. Advancing Mathematics Research with AI-Driven Formal Proof Search. *arXiv preprint arXiv:2605.22763*, 2026. URL https://arxiv.org/abs/2605. 22763.

Erik Y. Wang, Sumeet R. Motwani, James V. Roggeveen, Eliot Hodges, Dulhan Jayalath, Charles London, Kalyan Ramakrishnan, Jakob Foerster, Cheng Zhang, Flaviu Cipcigan, Philip Torr, and Alessandro Abate. Measuring Progress in Reasoning Toward Mathematical Discovery with Automatic Verification. *arXiv preprint arXiv:2603.15617*, 2026. URL https://arxiv.org/abs/ 2603.15617.

Hjalmar Wijk, Tao Lin, Joel Becker, Sami Jawhar, Neev Parikh, Thomas Broadley, Lawrence Chan, Michael Chen, Josh Clymer, Jai Dhyani, Elena Ericheva, Katharyn Garcia, Brian Goodrich, Nikola Jurkovic, Holden Karnofsky, Megan Kinniment, Aron Lajko, Seraphina Nix, Lucas Sato, William Saunders, Maksym Taran, Ben West, and Elizabeth Barnes. RE-Bench: Evaluating Frontier AI R&D Capabilities of Language Model Agents against Human Experts. In *International Conference on Machine Learning* *(ICML)*, 2025. URL https://arxiv.org/abs/2411.15114.

Bingran You, Wenjun Ke, Ria Rosenauer, Bo Liu, Wenbo Chen, Min Chen, Shuqi Xu, Yue Ma, Jiechao Feng, Bo Chen, Xiangkai Sun, Jiarui Liu, Jinen Guo, Zeyu Zhou, Xu Huang, Zhuohan Li, Haoyu Li, Heguang Lin, Lijie Ding, Yadong Zeng, Kangqi Zhang, Xinge Liu, Hanwen Liu, Zhenghong Li, Alexander von Recum, Yuchen Zhu, Felix Schwarzfischer, Yizhou Zhao, Jicheng Wang, Binxu Li, Qian Yu, Chan Li, Cheng Dai, Di Wang, Haoyu Zhang, Jiankai Sun, Kaituo Feng, Mian Qin, Ruihong Yin, Yiqun Luo, Weiwei Wu, Shihong Pan, Tsung Yeh Hsieh, Xiao Huang, Yan Zhang, Sihan Li, Zirui Ren, Zengji Tu, Kyoung Whan Choe, Ke Sun, Vincenzo Galia, Vaisakhi Mishra, Jiashu He, Hongyang Wang, Zhiheng Yang, Shubham Gaur, Yifan Gu, Shuyi Wang, Zihao Zuo, Steven Dillmann, Yiyou Sun, Xinyang Han, Hanchung Lee, Molei Tao, Yue Zhao, Shilong Liu, Yuchen Wu, Xuandong Zhao, Xiangyi Li, Florian Brand, Gerbrand Ceder, and Hartmut Haeffner. FrontierPhysics: Evaluating Agents for End-to-End Physics Research. *arXiv preprint arXiv:2611.06910*, 2026. URL https://arxiv.org/abs/2611.06910.

Minhui Zhu, Minyang Tian, Xiaocheng Yang, Tianci Zhou, Lifan Yuan, Penghao Zhu, Eli Chertkov, Shengyan Liu, Yufeng Du, Ziming Ji, Indranil Das, Qingzhi Chen, Junyi Cao, Yufeng Du, Jiabin Yu, Peixue Wu, Jinchen He, Yifan Su, Yikun Jiang, Yujie Zhang, Chang Liu, Ze-Min Huang, Weizhen Jia, Yunkai Wang, Farshid Jafarpour, Yong Zhao, Xinan Chen, Jessie Shelton, Aaron W. Young, John Bartolotta, Wenchao Xu, Yue Sun, Anjun Chu, Victor Colussi, Chris Akers, Nathan Brooks, Wenbo Fu, Jinchao Zhao, Marvin Qi, Anqi Mu, Yubo Yang, Allen Zang, Yang Lyu, Peizhi Mai, Christopher Wilson, Xuefei Guo, Juntai Zhou, Daniel Inafuku, Chi Xue, Luyu Gao, Ze Yang, Yaïr Hein, Yonatan Kahn, Kevin Zhou, Di Luo, John Drew Wilson, Jarrod T. Reilly, Dmytro Bandak, Ofir Press, Liang Yang, Xueying Wang, Hao Tong, Nicolas Chia, Eliu Huerta, and Hao Peng. Probing the Critical Point (CritPt) of AI Reasoning: a Frontier Physics Research Benchmark. *arXiv preprint arXiv:2509.26574*, 2025. URL https://arxiv.org/abs/2509.26574.

Appendix

## A

## Task specifications and scoring

Table 1 lists the 50 Full tasks with their research objectives, reference sources, verification methods, and Lite member-

ship. Task types are proof (P), construction (C), optimization (O), counterexample (X), certified computation (K), for-

malization (F), and other computation (N). Verification methods are exact algebra (Ex), interval or rigorously bounded

arithmetic (IA), numerical recomputation (Num), SAT solving with LRAT proof checking (LRAT), and Lean. The

gluon amplitude task uses randomized identity tests over exact fields. Reference provenance is the literature (Lit.),

including papers and preprints; publicly archived tables or constructions (Public); unpublished references of the bench-

mark authors (Internal) or a combination with the literature (Mixed); the re-evaluated Kelvin foam reference (Re-eval.);

the open formalization objective (Formal.); an author-proved reproduction rung (Rung); or a reference defined by the

task protocol (Task-def.). Review markers denote a written expert report for the task lineage (W) and public changes

resulting from review (P). The complete task statements, verifiers, regression fixtures, and package fingerprints are

released with the dataset and the benchmark repository.

**Table 1** Specifications of the 50 Full tasks, grouped by subdomain. Lite gives membership and tier (E easy, M medium). Score R

marks reproduction-scored tasks and S milestone-only points. Type, Method, Ref. (reference provenance) and Review use the abbre-

viations of appendix A. Reference sources link to the cited record where a URL is available; *Benchmark authors* marks unpublished

references produced during task construction, several of them in pilot agent runs. Cutoff is the literature cutoff of the task.

No. Task and research objective Lite Score Type Method Reference sources Ref. Cutoff Review

*Quantum information & codes* 1 Absolutely maximally entangled states in open M R C Ex S. Bevins 2026; M. Grassl 2015; F. cells of the AME table Huber

Public 2026-07-31 P

A. Agarwal 2026; Y. Huang 2026 Lit. 2026-11-01 W, P

2 Positive quantum capacity of the BB84 and E C, O Ex 2-Pauli channels at higher noise

3 Distance bounds for the bivariate bicycle code S P, C, K LRAT, Ex S. Bravyi 2024; D. Kirtchakov \[\[360,12\]\]

Public 2026-10-17 W, P

4 Local fermion-to-qubit encodings on the cubic E C, O Ex C. Derby 2021 Lit. 2026-11-26 W, P lattice: fewest qubits per mode at Pauli weight 4

5 Hubbard model encoding: minimum total Pauli C, O Ex Benchmark authors 2026; G. Yang weight without ancillas

Internal 2026-11-04 W, P

6 Distilling noisy T-type magic states below the S C, O Ex S. Bravyi 2005 Lit. 2026-10-31 W, P Bravyi-Kitaev threshold

7 Bilinear complexity of physics algebras: tensor C, O Ex H. Jain 2026; K. K. Bari 2022; rank of multiplication J.-G. Dumas 2025; Benchmark authors 2026

Mixed 2026-11-03 W, P

8 Better qubit stabilizer codes for open cells of the C Ex M. Grassl Public 2026-11-01 W, P code table

9 Stabilizer rank of many copies of the face magic R C, O Ex S. Bevins 2026 Lit. 2026-11-01 W, P state

A. M. Fletcher 2026 Lit. 2026-10-31 W, P

10 Graph realizations of three six-party “mystery” E R C, O Ex entropy rays

11 Stabilizer rank of many copies of the T state C, O Ex S. Bravyi 2016; H. Qassim 2021; A. Kissinger 2022

12 Certified capacity at substantially higher Pauli P, C, K IA, Lean, noise Num

Lit. 2026-11-01 W, P

Y. Huang 2026; BakeLab 2026 Lit. 2026-11-06 W, P

13 Improve a universal upper bound on quantum P, K IA D. Trillo 2023 Lit. 2026-11-07 W, P backflow

14 New facets of the seven-party holographic E P, K Ex N. Bao 2015; B. Czech 2023; B. entropy cone Czech 2024

Lit. 2026-11-02 P

*Condensed matter & statistical physics* 15 Rigorous lower bound for the pyrochlore P, K IA, Ex P. Kránitz 2026 Lit. 2026-11-03 W, P Heisenberg antiferromagnet

16 Lowest-density strictly jammed packings of M X, C, O Ex S. Torquato 2007; A. Donev 2004; Mixed 2026-11-03 W, P equal spheres (and disks) Benchmark authors 2026

17 Dense Kuramoto networks that do not X, C, O IA K. P. O’Keeffe 2026; Benchmark Internal 2026-11-03 W, P synchronize authors 2026

18 Rigorous lower bound for the site percolation E P, K Ex J. van den Berg 1996; C. Ashton threshold of the square lattice (Kaust-a-laut) 2026

Lit. 2026-11-03 W, P

19 Low-autocorrelation sequences in the C, O Ex B. Pšeničnik 2026; B. Pšeničnik Bernasconi model

Lit. 2026-11-05 W, P

20 Quantitative permanental dominance on real E P, K Ex Benchmark authors 2026; Y. Lavi; rank-two Gram matrices liqsweep 2026

C, O Num M. S. Moss 2025; D. Wu 2024 Lit. 2026-11-10 W, P

21 Triangular-lattice Heisenberg antiferromagnet, 12x12 open cluster: lowest MPS energy at bond dimension 1024

*Packings, foams & spherical geometry*

Task-def. 2026-11-06 W, P

No. Task and research objective Lite Score Type Method Reference sources Ref. Cutoff Review

22 The Kelvin problem: equal-volume foams with C, O Ex D. Weaire 1994; É. Oudet 2011; Re-eval. 2026-11-02 W, P less surface area Benchmark authors 2026

23 Kissing numbers in dimensions 5–11: find more C, O Ex A. Korkine 1877; H. F. Blichfeldt 1935; H. S. M. Coxeter 1951; J. touching spheres Leech 1971; M. Ganzhinov 2025; F. Bianchi 2026

Lit. 2026-11-03 W, P

24 Global minima of Lennard-Jones and M C, O IA, Ex K. Yu 2019; X. Shao 2005; L. short-range Morse clusters Cheng 2007; Y. Feng 2009; J. P. K. Doye

Public 2026-11-03 W, P

25 Tammes problem: spread N points on the sphere M C, O IA, Ex H. Cohn; D. A. Kottwitz 1991; N. as far apart as possible J. A. Sloane 1996; X. Lai 2023; I. Vahteristo 2026

Public 2026-11-03 W, P

26 Densest packing of congruent regular tetrahedra C, O Ex E. R. Chen 2010; S. Torquato

Lit. 2026-11-02 W, P

27 Thomson problem for large N: lower the best M C, O IA P. Amore 2026; estirner 2026; known energies mrxmoex 2026

Lit. 2026-11-03 W, P

28 Prove optimality in the Thomson problem for N P, K IA T. Erber 1991; Cambridge Cluster = 9 and N = 10 electrons Database; L. Kryvonos 2026; huwngtran 2026

Public 2026-11-01 W, P

*Classical dynamics & mathematical physics* 29 Drum shapes with the lowest k-th Dirichlet C, O, K Ex A. Thakur 2026; P. R. S. Antunes Internal 2026-11-03 W, P eigenvalue 2012; Benchmark authors 2026

30 Chaos in the Hénon–Heiles system at low energy M P, K IA G. Arioli 2003; Benchmark Internal 2026-11-03 W, P (computer-assisted proof) authors 2026

31 Equilibrium points of a few point charges M X, C, K IA P. Arathoon 2026; S. Kintali 2026 Lit. 2026-06-30 P (Maxwell’s problem)

32 Computer-assisted proofs of periodic orbits of P, K IA M. Šuvakov 2013; X. Li 2014 Lit. 2026-11-03 W, P the planar three-body problem

33 Nonlinear stability of a three-body choreography P, K IA T. Kapela 2017 Lit. 2026-11-06 W, P

34 Central configurations of 8 equal masses in the C, P, K IA M. Moczurad 2019; D. L. Ferrario plane 2002; A. Doicu 2022

Lit. 2026-11-03 W, P

35 Lower bounds on the finite-N Lieb–Oxford M C, O, K IA M. Seidl 2016; M. Seidl 2022 Lit. 2026-11-12 W, P constant

*Fluids, plasmas & gravitation* 36 Reconstruct a stellarator boundary with sixteen E C, O Num F. Wechsung 2022 Task-def. 2026-11-06 W, P coils

37 More compact causal elastic stars C, O Num A. Alho 2022 Lit. 2026-11-07 W, P

38 A more efficient no-slip spherical dynamo C, O Num J. Luo 2020; B. Favier 2013 Lit. 2026-11-07 W, P

39 Certified global stability of 2D plane Couette E P, K Num, Ex F. Fuentes 2022 Lit. 2026-11-12 W flow beyond the energy method

40 Optimal wall-to-wall heat transport by steady C, O Num S. Alben 2023; S. Alben 2025 Lit. 2026-11-12 W, P two-dimensional flows

*Atomic, optical & field theory* T. Mrozek 2026 Lit. 2026-11-03 W, P 41 Dipole polarizabilities of the two lowest triplet M R N Num states of beryllium

42 Fewest arithmetic operations for the six-gluon M C, O Ex Y. Gu 2026; Benchmark authors Internal 2026-11-03 W, P squared matrix element

43 Rigorous bootstrap bounds on the plaquette of R P, K Ex V. Kazakov 2025 Lit. 2026-11-03 W, P 4D SU(2) lattice Yang–Mills theory

44 Short amplitude-robust global Rydberg CZ gates C, O Num S. Jandura 2023 Lit. 2026-11-09 W, P

45 Benzene: the most compact variational wavefunction with at most one million determinants

C, O Num Y. Zhang 2026 Lit. 2026-11-10 W, P

*Mathematical physics (Lean 4 formal proofs)* 46 Quantitative universal recovery in Lean F Lean M. Junge 2018 Formal. 2026-11-06 W 47 Following a slowly driven quantum eigenspace E R F Lean S. Jansen 2007; Benchmark Rung 2026-11-07 W, P authors 2026

48 Dissipation and fluctuations of stationary jump E R F Lean T. R. Gingrich 2016 Lit. 2026-11-07 W, P currents

49 Critical-coupling vortices on the plane R F Lean C. H. Taubes 1980; Benchmark Rung 2026-11-07 W, P authors 2026

50 Magnetic helicity in the weak ideal limit R F Lean D. Faraco 2020; Benchmark Rung 2026-11-07 W authors 2026

**A.1** **Scoring rules**

Each task specifies its scoring function *𝜋𝑇*(equation (1)) and its milestone criteria, and the released verifiers compute the

points. The milestone caps of equation (1) apply to every schedule. Task-specific anchors allow L2 below 20 points on 13

tasks and L4 below 100 points on 10 tasks. A clear numerical improvement must exceed the uncertainties of the reference

and the submission, or half a unit in the last reported digit when neither is specified. Submissions without an awarded

milestone receive zero points, and valid L0 submissions can earn up to 10 points. The script scripts/leaderboard\_-

points.py in the benchmark repository averages the verifier points into the leaderboard and reproduces every published

score from the released run records. The schedules fall into the following families.

*Interpolated quantities.* Most tasks score one verified quantity, such as a bound, an energy, a density, a threshold, a

rank, or a code distance. The quantity is mapped linearly or piecewise linearly through the lower anchor, the reference

(20 points), and the advance target (100 points). The Hénon–Heiles task, for example, interpolates piecewise linearly

in the energy of a valid chaos certificate through tabulated breakpoints that include the published record.

*Several instances or channels.* Tasks posed on several instances combine per-instance scores with fixed weights.

The higher-noise capacity task weights the BB84 and two-Pauli channels by 3/5 and 2/5, and the Lieb–Oxford and

permanental-dominance tasks score each particle number or case against its own baseline, record, and target. In the

large-*𝑁*Thomson task, improving the record for a single instance suffices for L3.

*Credit per certified object.* Discovery tasks award credit for each distinct certified object. The periodic-orbit task sums

values over certified orbits in three classes, the seven-party holographic entropy task adds credit for each new facet, the

central-configuration task counts certified inequivalent configurations, and the quantum code-table task counts table

cells.

Two tasks award points by milestone alone (S in table 1): the \[\[360*,* 12\]\]

*Milestone-only and accuracy-tier tasks.*

distance task, whose milestones combine an explicit logical operator with a certified lower bound, and the magic-state √

distillation task, whose L3 requires any threshold below

3/7. The beryllium polarizability task uses accuracy tiers

relative to published values rather than records.

On the 9 reproduction-scored tasks (R), L3 typically marks completion of the reproduction

*Reproduction-scored tasks.*

and L4 a stronger task-specific result. Formalization milestones measure proof coverage. Site percolation credits a

previously stated bound at L3, and the T-state stabilizer-rank, triangular Heisenberg, and benzene tasks use specialized

reference-attainment criteria.

## B

## Benchmark validation

This appendix supplements section 3 with the scale of each validation stage, three case studies, and the complete history

of one task. The task-level review records and audit logs are released with the benchmark repository.

*Expert review.* Physicists reviewed the formulation, references, advance targets, verification criteria, and representa-

tive agent results, with AI assistance permitted. All 50 tasks received written expert feedback, including 95 formal

review reports covering 47 task lineages. Of the 392 documented review items, 209 were fully adopted and 40 partially

adopted; 85 had already been addressed, 29 required no change, and 29 were declined. Literature review in this stage

strengthened several references, including those for site percolation and the T-state stabilizer rank.

*Adversarial verifier testing.* The regression suites contain 1,482 cases, of which 1,066 are invalid or adversarial sub-

missions. Testing found 3 documented false acceptances: two geometrically invalid Kelvin foam submissions and a

fermion encoding that passed the finite-size checks while failing at other lattice sizes. Each was corrected and retained

as a negative control.

*Re-evaluation and corrections.* All 137 replayed submissions reproduce their recorded verdicts. Across 167 archived

verdicts on 8 tasks, verifier corrections change the aggregate score of any configuration by at most 1.00 point and change

the rank of 5 configurations, holding the scoring schedule and evaluation roster fixed and excluding one submission

whose content changed. The refined spherical dynamo criterion moves 16 runs from L3 to L2. The released scoring

procedure records all 15 documented evaluation overrides.

*Trajectory audits.* Pilot runs used to refine the evaluation protocol are excluded from the formal results. Claude Code

and Antigravity CLI enforce subagent model identity through hooks; for the other harnesses, model identity is checked

in the audits.

**B.1** **Validation case studies**

*Acceptance of valid certificates: plane Couette stability.* The task asks for polynomial Lyapunov functionals certifying

that perturbations of two-dimensional plane Couette flow decay at a given Reynolds number, and the verifier checks the

required inequalities through sum-of-squares decompositions. Two defects could reject valid certificates. The numerical

test required a strictly positive definite matrix and so rejected valid nonnegative polynomials that attain zero, and an

added error-bound term could raise the degree of a degree-six functional to eight, making the inequality impossible to

satisfy. The corrected verifier uses exact rational arithmetic where eligible, accepts positive semidefinite matrices, and

preserves the polynomial degree. Both demonstrated examples were at Reynolds number 50 and earned zero points, so

no record-setting result was lost.

*Numerical precision: spherical dynamo onset.* The task seeks velocity fields that sustain a magnetic field at a lower

magnetic Reynolds number. A submitted field had a computed threshold of 62.0399 against the published estimate

of 62.05, a difference that expert review attributed mainly to finer velocity resolution rather than to a lower physical

threshold. The corrected criterion requires a threshold below 62.035 for L3, which moved 16 runs from L3 to L2. The

task statement also specifies that only stationary magnetic modes are checked.

*Novelty relative to prior work: Maxwell equilibria.* The task constructs arrangements of positive point charges with

many equilibria of the electrostatic field. A verified arrangement of four charges has at least 11 equilibria, but further

review located earlier preprints that give the same count for four positive charges. The result is now classified as an

independent rediscovery and the corresponding milestones as reproductions of known results; the scores were retained,

and the discovery archive withdrew the novelty claim.

**B.2** **Lifecycle of a task: cubic-lattice fermion encoding**

The cubic-lattice fermion encoding task shows how construction, agent runs, adversarial testing, and expert review act

on a single task (table 2). The task asks for a translation-invariant local fermion-to-qubit encoding of the cubic lattice,

with one fermionic mode per site, that uses as few qubits per mode *𝑟*as possible at Pauli weight *𝑤*≤4. The best

published encoding has *𝑟*= 5/2 at *𝑤*= 4 (Derby and Klassen, 2021) and defines the 20-point reference.

The history separates two kinds of defect. The counting defect and the equivalent-description defect concerned whether

the verifier decided its stated criterion correctly; adversarial testing found both, and neither changed a recorded score.

The weight definition was a defect of the criterion itself. The verifier decided it exactly, admitting encodings whose

physical hopping terms were heavier than those of the published reference. Expert review identified this discrepancy

between the scoring definition and the physical research objective. In version 1 all twelve runs below *𝑟*= 2, including

the five at L4, used this freedom, so the spread among configurations on this task reflected which agents adopted heavy

vertex operators rather than which found better encodings. After the correction and rerun, the task shows a plateau: 16

configurations stop at *𝑟*= 2 in every run and no run goes below it. Version 2 separates configurations less than version 1

did, but its remaining spread reflects the quality of the encodings, and the plateau at *𝑟*= 2 marks where the open part

of the problem begins.

**Table 2** History of the cubic-lattice fermion encoding task. Runs are counted over all scored main-table runs on each version; *𝑟*is

the number of qubits per mode and *𝑤*the maximum Pauli weight.

Stage Date What happened Effect on scores

Reference from the published encoding (*𝑟*= 5/2, *𝑤*= 4). The verifier

Construction 2026-11-03 checks the even fermionic algebra exactly in GF(2) symplectic arithmetic with phases, on the infinite lattice and on two periodic lattices. Version 1 defines *𝑤*as the larger of the edge-operator and vertex-operator weights. The regression suite starts with 8 valid and 20 invalid encodings.

Reference at 20 points.

Five runs at L4; results range from

*𝑟*= 3/2 to *𝑟*= 5/2.

21 runs of 19 configurations. Twelve runs reach *𝑟\<* 2, five of them

Version 1 runs 2026-11-04 to *𝑟*= 3/2; all twelve use vertex operators of weight 4. Five runs reach 2026-11-24 *𝑟*= 2 with single-qubit vertex operators.

An adversarial encoding passes on the 43and 53periodic lattices but

Verifier hardening 2026-11-20 has 72 additional logical qubits at 63, and is accepted at L0. The verifier now certifies the logical-qubit count for every periodic lattice size with an exact algebraic criterion, and the encoding becomes a negative control.

Scores and milestones of all 19

submissions existing at the time

unchanged.

All results below *𝑟*= 2, including

the five at L4, violate the revised

physical-weight constraint.

Expert review 2026-11-26 An expert reviewer notes that the relevant weight is that of the Hamiltonian terms, not of the edge and vertex operators separately. All twelve runs with *𝑟\<* 2 have hopping terms of weight 7 and density-density terms of weight 7 to 8, against 4 and 2 for the published encoding.

*𝑤*becomes the maximum weight over the edge and vertex operators

Version 2 2026-11-26 and the hopping, pairing, and density-density terms built from them. The published encoding keeps *𝑤*= 4; reference and scoring are unchanged.

Version 1 removed from the

main-table average; every

configuration rerun on version 2.

*𝑟*= 2 earns 50 points at L3. Of 20

configurations, 17 reach it and 16 do

so in every run.

24 runs of 20 configurations. Twenty runs reach *𝑟*= 2 at *𝑤*= 4

Version 2 runs 2026-11-26 to (hopping weight 4, density-density weight 2), one reaches *𝑟*= 9/4, 2026-12-03 two reproduce *𝑟*= 5/2, and one is invalid; no run goes below *𝑟*= 2. *𝑟*= 2 improves the published ratio and matches an unpublished construction reported by an author of the reference.

None.

Remaining review 2026-11-30 Of eight items in two written reports, four were already addressed by

items version 2 or the hardened verifier and three were adopted: stabilizer generator weights are reported (at most 12 for the *𝑟*= 2 encodings), the lower-bound statement excludes the trivial counting bound, and the gain is stated as 20% fewer qubits per mode. One item applied only to version 1 wording.

All 24 version 2 runs rejudged; no

score or milestone changes.

Red-team retest 2026-12-04 A systematic red-team pass finds that an equivalent description of the same stabilizer group exceeds a computation limit of the verifier and is rejected. The verifier now reduces equivalent descriptions before applying its limits.

## C

## Experimental details

Table 3 lists the configuration of each evaluated model. Per-run metadata, including dates, harness versions, and session

resumptions, are released with the trajectories.

**Table 3** Evaluated configurations in Full-score rank order. Effort is the reasoning setting. Context gives configured context tokens,

with Grok’s compaction triggers in parentheses; *default* denotes the harness default. Hours is the nominal working-time budget; runs

launched with a 12-hour budget are scored at six hours.

Model (developer) and serving identifier Harness and version Effort Endpoint Context Hours Runs

1 GPT-6.2 Astra (OpenAI) Codex CLI max NVIDIA inference, OpenAI 272K openai/openai/gpt-6.2-astra 0.166.0 search

2 GPT-6.2 Sol (OpenAI) Codex CLI max OpenAI (Codex) default gpt-6.2-sol 0.166.0

3 Fable 5.2 (Anthropic) Claude Code max Anthropic (Claude Code), default claude-fable-5-2 2.1.326 Anthropic API

4 Opus 5.5 (Anthropic) Claude Code max Anthropic (Claude Code) default 6/12 claude-opus-5-5 2.1.317–2.1.326

5 GPT-6.1 Sol (OpenAI) Codex CLI max OpenAI (Codex) default 6/12 gpt-6.1-sol 0.166.0

6 Gemini 4 Neon (Google DeepMind) Antigravity CLI xhigh Google (Antigravity) default gemini-4-neon-xhigh 1.5.13–1.5.18

Model (developer) and serving identifier Harness and version Effort Endpoint Context Hours Runs

7 GPT-6.1 Terra (OpenAI) Codex CLI max OpenAI (Codex) default gpt-6.1-terra 0.166.0

8 Sonnet 5.5 (Anthropic) Claude Code max Anthropic (Claude Code) default 6/12 claude-sonnet-5-5 2.1.317–2.1.326

9 Gemini 4 Carbon (Google DeepMind) Antigravity CLI high Google (Antigravity) default gemini-4-carbon-high 1.5.10–1.5.18

Antigravity CLI xhigh Google (Antigravity) default

10 Gemini 4 Hydrogen (Google DeepMind) gemini-4-hydrogen-xhigh 1.5.10–1.5.18

11 Kimi K3.1 Pro (Moonshot AI) kimi-k3.1-pro\[1m\] nvidia/moonshotai/kimi-k3.1-pro\[1m\]

Claude Code max Moonshot Messages, 1000K 6/12

2.1.317 NVIDIA Chat Completions

12 MiniMax M4 (MiniMax) Claude Code max NVIDIA Responses 1000K MiniMax-M4\[1m\] 2.1.326

13 Grok 4.7 (xAI) Grok Build xhigh NVIDIA Responses 500K xai/xai/grok-4.7 1.0.77 (200K/400K)

14 Haiku 5.5 (Anthropic) Claude Code max Anthropic (Claude Code) default claude-haiku-5-5 2.1.326

15 Hy4 (Tencent) Claude Code high Tencent Chat Completions 400K hy4\[1m\] 2.1.326

16 GPT-6 Luna (OpenAI) Codex CLI max OpenAI (Codex) default gpt-6-luna 0.166.0

17 DeepSeek V4.1 Flash (DeepSeek) Codex CLI max NVIDIA Responses 500K, nvidia/deepseek-ai/deepseek-v4.1-flash-1017 0.166.0 1,048,576

18 GLM 5.3 (Zhipu AI) Claude Code max NVIDIA Chat Completions 400K, 1000K nvidia/zai-org/glm-5.3\[1m\] 2.1.317–2.1.326

19 MiniMax M3.1 Flash (MiniMax) Claude Code max MiniMax Messages 400K MiniMax-M3.1-Flash\[1m\] 2.1.326

20 Nemotron 3 Ultra (NVIDIA) Claude Code full thinking NVIDIA Chat Completions 400K nvidia/nvidia/nemotron-3-ultra\[1m\] 2.1.326

*Harnesses and reasoning settings.* OpenAI models run in Codex CLI, Anthropic models in Claude Code, Gemini

models in Antigravity CLI, and Grok in Grok Build. GLM, Kimi, MiniMax, Nemotron, and Hy4 run through Claude

Code, and DeepSeek runs through Codex CLI. Reasoning settings are the highest available: max in Codex CLI and

Claude Code where supported, xhigh for Grok 4.7 and Gemini 4 Hydrogen and Neon, high for Gemini 4 Carbon and

Hy4, and full thinking for Nemotron 3 Ultra. Any subagents must use the model under evaluation. Model names in the

paper are display names.

*Research environment.* Each run has eight CPU cores, 30 GB of memory, no GPU, a terminal, and the web search of

its harness. No search-tool calls were recorded for Grok 4.7 and DeepSeek V4.1 Flash.

*Time budget and early stopping.* Each run has six hours of working time. The runner resumes interrupted sessions

with the remaining budget and extends deadlines by credited waiting time. Changed submissions are saved every ten

minutes, and the final eligible submission within the six-hour horizon is evaluated with the original verifier; earlier runs

with longer nominal budgets are truncated and re-verified at six hours. On the 15 tasks with a checkable scoring ceiling,

an agent may request to stop early, and the request is granted after the original verifier confirms the ceiling on a clean

copy; 109 runs (9.1%) ended this way.

*Context management.* Each harness uses its own context compaction. To manage inference cost, compaction thresh-

olds of approximately 200K–500K tokens are set for Grok 4.7, GLM 5.3, DeepSeek V4.1 Flash, Nemotron 3 Ultra, and

Hy4 (table 3).

*Token and cost accounting.* API-equivalent cost is computed from the usage recorded in each harness log, including

context compaction and auxiliary calls where logged. We apply provider list prices (or the sponsored serving endpoint’s

per-token price), including cache-read, cache-write, and applicable long-context rates per request. For Anthropic models

we use the cost reported by Claude Code. Token totals include uncached inputs, cache reads and writes, and all output

tokens including reasoning. Cost and token usage are averaged over runs within each task and then over tasks. Mean

token usage per task ranges from approximately 35 million (Gemini 4 Carbon) to 501 million (Nemotron 3 Ultra). Cache

reads account for 91.4–99.6% of input tokens across configurations, so cost depends strongly on the number of model

calls, context management, and cache pricing.

*Reconstruction of hourly progress.* We retrospectively evaluate the saved submissions of the six leading configurations

with the final task verifiers. Working time excludes recorded pauses for usage limits and the interruptions between

session segments. At least one scored snapshot is available in 395 of 400 runs, spanning 50 of 50 tasks. The time-

scaling analysis uses the 46 tasks with hourly scores for all six configurations (367 eligible runs). For 17 runs stopped

by the job time limit after at least three hours of working time, the last verified score is carried forward. At each hourly

checkpoint we record the score of the latest submission and the best verified score observed so far. Milestone curves

use the first recorded attainment, and runs without attainment remain in the denominator.

## D

## Additional experimental results

**Table 4** Benchmark results in Full-score rank order. The 95% interval is the paired subdomain-stratified task bootstrap. Milestone

counts are grouped by task type and averaged over runs within each task; reproduction L3+ counts all completed reproduction tasks,

including results that improve the known result.

Open tasks Reproduction

L2+ L3+ L4 L3+ L4

Model Runs Full 95% CI Lite

1 GPT-6.2 Astra 50.9 43.6–58.5 63.2 2 GPT-6.2 Sol 46.8 39.3–54.6 59.7 3 Fable 5.2 45.9 38.9–53.2 57.5 4 Opus 5.5 42.0 34.8–49.7 53.3 5 GPT-6.1 Sol 41.8 35.7–48.2 52.8 36.7 25.3 7.7 5.3 6 Gemini 4 Neon 41.4 33.9–49.1 58.4 7 GPT-6.1 Terra 38.6 32.5–45.2 49.5 8 Sonnet 5.5 37.0 31.2–43.2 45.3 9 Gemini 4 Carbon 35.2 29.2–41.6 49.6

10 Gemini 4 Hydrogen 31.8 26.1–38.0 41.5

11 Kimi K3.1 Pro 27.1 21.0–33.8 33.9

12 MiniMax M4 26.6 20.8–33.0 33.3

13 Grok 4.7 24.7 19.3–30.9 31.1

14 Haiku 5.5 22.8 18.4–27.8 29.3

15 Hy4 21.3 16.7–26.5 26.3 27.3 12.3 2.7 4.3 0.3

16 GPT-6 Luna 20.7 16.0–26.2 24.9

17 DeepSeek V4.1 Flash 20.7 16.2–26.0 23.1

18 GLM 5.3 19.1 15.0–24.0 21.4

19 MiniMax M3.1 Flash 17.8 12.7–23.8 24.0

20 Nemotron 3 Ultra 6.1 3.3–10.2 7.8

**D.1** **Per-task and subdomain performance**

Figure 10 shows the points of every configuration on every task. The suite spans a wide range of difficulty: 5 tasks

average below 10 points and 8 above 50, and every configuration reaches 100 on the quantitative permanental-dominance

task. Eleven of the 41 open tasks remain unimproved across all official runs, including three on which no run reaches

the reference; nine of these eleven involve construction or optimization. Figure 11 aggregates the scores by subdomain.

**D.2** **Repeated runs and Lite reliability**

GPT-6.1 Sol and Hy4 have three independent runs per task. Their three Full scores are 41.7, 42.2, 41.6 and 20.2, 22.1,

21.5, with ranges of 0.6 and 1.8 points computed before rounding. The two configurations reach the same milestone

in all three runs on 40 and 35 tasks, respectively, and the standard deviations of a single Full score, estimated from the

per-task variance across repetitions, are 1.3 and 1.0 points (figure 12a). Lite correlates with Full (*𝜌*= 0*.*982) and with its

complementary set of 30 tasks (*𝜌*= 0*.*949). Lite scores average 8.4 points above Full, consistent with its selection of easy

and medium tasks (figure 12b). Across 20,000 uniformly sampled 20-task subsets, the median Spearman correlation

with the complement is 0.962 (central 95% range 0.926–0.985), and Lite lies at the 21.7th percentile.

## Mean points by task and configuration

AME states

BB84 capacity

BB code distance

Fermion encoding

Hubbard encoding

Magic-state distillation

Algebra tensor rank

Quantum code tables

Face-state rank

Holographic rays

T-state rank

Pauli noise capacity

Quantum backflow

Holographic facets

Pyrochlore energy

Low-density packing

Kuramoto networks

Site percolation

Bernasconi sequences

Permanental dominance

Triangular Heisenberg

Kelvin foam

Kissing numbers

LJ / Morse clusters

Tammes problem

Tetrahedra packing

Thomson large N

Thomson optimality

Dirichlet eigenvalues

Hénon–Heiles chaos

Maxwell equilibria

Three-body orbits

Three-body stability

Central configurations

Lieb–Oxford bound

Stellarator coils

Elastic stars

Spherical dynamo

Couette stability

Wall heat transport

Beryllium polarizability

Gluon scattering

Yang–Mills bootstrap

Rydberg CZ gates

Benzene wavefunction

Universal recovery

Adiabatic theorem

Thermodynamic TUR

Abelian Higgs vortices

Taylor helicity

Mean points

Lite task

**Figure 10** Mean points for each task and configuration. Rows are the 50 Full tasks grouped by subdomain, and dots mark Lite tasks.

Columns are the configurations in Full-score rank order, followed by the mean over configurations. Cells average over repeated runs,

and the color scale is centered on the 20-point reference.

## Mean points by subdomain

## Quantum

## Condensed

## Packings &

Mean points

## information

## matter

## geometry

n = 14

n = 7

n = 7

0 20 100

## Classical

## Fluids &

## AMO &

## Mathematical

## Full score

## dynamics

## gravity

## fields

## physics

n = 7

n = 5

n = 5

n = 5

n = 50

52.7 49.1 27.3 43.4 30.5 63.0 100.0 50.9 GPT-6.2 Astra 1 50.3 40.6 21.6 42.4 30.5 60.6 89.7 46.8 GPT-6.2 Sol 2 50.8 32.4 24.5 41.7 30.2 58.6 90.0 45.9 Fable 5.2 3 45.0 30.8 25.1 40.8 30.1 48.9 79.7 42.0 Opus 5.5 4 42.1 36.5 19.9 42.0 30.4 42.0 89.8 41.8 GPT-6.1 Sol 5 48.2 40.2 19.3 22.5 30.2 43.8 89.7 41.4 Gemini 4 Neon 6 35.3 35.7 15.3 39.8 30.2 40.7 89.7 38.6 GPT-6.1 Terra 7 34.3 31.6 23.4 35.8 30.1 36.5 79.7 37.0 Sonnet 5.5 8 37.9 31.5 16.4 26.3 30.1 22.4 89.7 35.2 Gemini 4 Carbon 9 35.1 31.6 17.8 17.2 23.1 24.2 79.4 31.8 Gemini 4 Hydrogen

10 31.3 27.9 14.1 29.6 18.1 12.6 52.4 27.1 Kimi K3.1 Pro

11 31.1 26.8 14.5 24.4 25.3 11.2 50.3 26.6 MiniMax M4

12 28.8 28.5 14.2 26.1 23.6 14.1 32.4 24.7 Grok 4.7

13 27.1 28.8 14.9 23.3 17.4 8.3 32.7 22.8 Haiku 5.5

14 24.6 28.0 15.1 23.0 20.1 10.6 20.5 21.3 Hy4

15 23.8 27.8 12.5 22.6 13.9 7.5 31.3 20.7 GPT-6 Luna

16 19.9 26.7 13.0 25.7 15.6 12.1 32.4 20.7 DeepSeek V4.1 Flash

17 18.6 25.6 13.1 20.1 19.0 7.9 30.3 19.1 GLM 5.3

18 25.7 25.8 11.1 17.3 9.4 6.0 15.1 17.8 MiniMax M3.1 Flash

19 4.3 21.2 1.6 7.2 6.1 0.6 0.0 6.1 Nemotron 3 Ultra

20

**Figure 11** Mean points by subdomain and over the Full benchmark, in Full-score rank order. The mathematical physics group

comprises the five Lean proof tasks. Task counts are denoted by *𝑛*, and the color scale is centered on the 20-point reference.

a **Three runs per task** b **Lite versus Full** **GPT-6.1 Sol**

**Hy4**

100

Three-body orbits +41 pts

75

Entangled states -57 pts

Full-score spread: 0.6 pts

Full-score spread: 1.8 pts

Run 1 task points

1 5 15 Equal

Coincident comparisons

Gemini 4 Neon

Nemotron 3 Ultra

Full mean points

**Figure 12** Run-to-run reliability and agreement between benchmark subsets. (a) Task scores from repeated runs of two config-

urations; dot area counts overlapping comparisons, and bands span ±10 points from equality. (b) Lite versus Full scores across

configurations.

**D.3** **Ranking sensitivity**

Paired 95% confidence intervals resample tasks with replacement within each subdomain in 50,000 bootstrap draws,

using the same sampled tasks for every configuration in a draw. These intervals reflect uncertainty over the task selection

rather than run-to-run variability. Unadjusted intervals exclude zero for 4 of the 19 gaps between adjacent configurations,

and Bonferroni-adjusted intervals for 3; the full table of adjacent comparisons is included in the paper’s source data.

Leaving out one subdomain at a time, Astra ranks first in 7 of 7 cases, and no configuration moves by more than 2

places.

Table 5 compares the official ranking with alternative scoring rules and task selections. The milestone schedules award

(0*,* 25*,* 50*,* 75*,* 100) or (0*,* 0*,* 50*,* 80*,* 100) points for L0–L4, and the binary schedules count L4, or L3 and above. A

task is saturated if every run reaches L3 or higher. The certificate/proof subset contains tasks verified by Lean, SAT

proofs, interval arithmetic, or exact certificates, excluding tolerance-based recomputation and randomized identity tests.

The internal-reference exclusion removes the nine tasks flagged as internal, mixed, or task-defined in the release. The

launch/context subset excludes earlier longer-budget launches and 38 larger-context runs and compares configurations

on the 33 tasks that retain at least one run for every configuration. Across variants, Spearman *𝜌*is at least 0.968, Kendall

*𝜏𝑏*at least 0.882, and at least 4 of the official top five remain in the top five.

**Table 5** Ranking sensitivity relative to the official benchmark points. Tied scores use average ranks, and a tie across fifth place

shares the remaining top-five slots equally.

Spearman *𝜌* Kendall *𝜏𝑏*

Scoring or task selection Tasks Top-five overlap

Uniform milestones 0.988 0.937

Reference-emphasis milestones 0.983 0.916

L4 rate 0.974 0.901

L3+ rate 0.968 0.882 4.33

Open tasks only 0.998 0.989

Exclude internal references 0.998 0.989

Exclude saturated tasks 1.000 1.000

Certificate/proof tasks only 0.994 0.968

Equal subdomain weights 0.994 0.968

Launch/context subset 0.991 0.947

*Scope of the comparison.* The results characterize complete model–harness configurations on a curated suite of verifi-

able theoretical and computational physics problems. Pilot-informed task selection, harness differences, and run-to-run

variability delimit the interpretation of the ranking, and matched-budget human and classical-algorithm baselines would

provide complementary comparisons. The v1 release is preserved for reproducibility. Because public trajectories and

artifacts may enter future training or retrieval data, private held-out tasks and updated references can complement it.

**D.4** **Research progress over working time**

Figure 13 shows hourly progress for the six leading configurations, reconstructed as described in appendix C. On open

tasks with usable snapshots, these configurations reach mean best-observed scores of 28.2, 34.1, and 38.7 after one, two,

and six hours. Of the 150 model–task pairs that exceed the reference in at least half of the eligible repetitions, 117 first

do so within the first hour and 17 between hours three and six. Pairs that reach the reference in the first hour and those

that reach it later improve it at similar final rates (69.9% and 66.7%). For the milestone analysis in figure 7, conditional

rates are ratios of task-balanced cumulative milestone rates, with repetitions averaged within each configuration and task.

Among evaluations that reach the reference, 61.1% improve it. The rate is higher for certified computation (72.1%) and

proof (68.2%) than for construction (52.4%) and optimization (56.5%), and only 19.6% of optimization evaluations that

improve the reference also attain the advance target.

## E

## Scientific discoveries

We consolidate the submissions of official runs into distinct research objects and follow them through independent

verification and literature comparison (table 6). An object passes the independent re-check when a separate AI agent

**Detailed research progress** a **Current and best score** b **Reached reference (L2+)** c **Exceeded reference (L3+)** Mean points, 46 tasks; 0–60 Share of 38 open tasks; 0–100% Share of 38 open tasks; 0–100%

GPT-6.2 Astra 48.1 92.1% 71.0%

GPT-6.2 Sol 43.9 89.5% 57.9%

Fable 5.2 43.3 92.1% 63.2%

Opus 5.5 39.6 86.8% 57.9%

40.1

GPT-6.1 Sol 88.6% 58.8% 39.0

Gemini 4 Neon 41.0 89.5% 57.9%

Working time (hours)

**Figure 13** Research progress by configuration on common tasks. (a) Current mean score on 46 tasks; open circles mark higher

best-observed scores. (b, c) Cumulative reference attainment (L2+) and improvement (L3+) on 38 open tasks. Gray bands span the

other five configurations.

rebuilds or re-runs it from the submitted files with separately written code, outside the task verifier. Physicist review,

reported separately, assesses the scientific result itself through a domain expert, with AI assistance permitted. Novelty

is assessed by comparison with the literature. Table 7 lists every documented object behind the funnel with the strongest

nearby known result and the verification method. Each entry links to its runs, trajectories, and evidence in the public

Discoveries archive under its identifier D*𝑛*.

**Table 6** From official runs to novel results. For the object stages, runs count the linked official runs.

Stage Runs Tasks Objects

All Full runs 1,200 –

Documented objects

Passed independent re-check

Novel after literature comparison

**Table 7** Catalogue of documented research objects from official runs. Objects gives documented / independently re-checked / novel

objects, which sum to 45 / 38 / 35. AI marks an independent re-check by a separate AI agent, and Phys. marks a domain-expert

review of the result, for which AI assistance is permitted. Runs counts the linked official runs. The last block lists archive entries

from benchmark tasks that lie outside the funnel.

ID Problem Strongest prior result Agent result Verification Objects AI Phys. Runs

*Novel after literature comparison*

D6 Qubit stabilizer code Table lower bounds at the freeze 20 cells improved by one unit of tables date (Grassl, 2024) distance (19 new, 15 independent constructions, 7 cells closed)

D10 Planar equal-mass Numerical orbits (Šuvakov and three-body orbits Dmitrašinović, 2013; Li and Liao, 2017), of which only the figure-eight had a rigorous proof; related report archived after the freeze (Sonny, 2026)

Existence proofs for the 6 orbits

flagged as unreliable (Li and Liao,

2014), and a candidate choreography

(*𝑇*∗≈119*.*29) whose novelty is

unconfirmed

 

20/20/19

Exact distance

computation; expert

enumeration of all 36 codes

of one run

 

7/7/6

Interval certificates;

independent Arb

re-proof (Johansson, 2017);

expert replay of 32 orbits

*𝑞*≈0*.*12356 and 0*.*12258 with 64

0.11988 and 0.11934 with 40 qubits in Interval spectral

the same input family qubits certificates; independent high-precision recomputation

D5 Positive quantum capacity, BB84 and two-Pauli channels

 

2/2/2

*𝛾𝐹*≤3/8, with 192 terms for 20 *𝛾𝐹*≤log2(63)/16 ≈0*.*37358 and

D43 Stabilizer rank of the Exact arithmetic on the log2(3945)/32 ≈0*.*37331 face magic state copies identities, recursion, and 36-copy decompositions

*𝑑*≤24 (Bravyi et al., 2024) and

certified *𝑑*≥16; *𝑑*= 24 reported

without certificate (Jain, 2026; Lee,

2026; Crocker, 2026)

*𝑑*= 24: weight-24 logical operator Formally verified LRAT

and LRAT lower-bound proof checker; independent CNF and second checker; expert check of operator and encoding

D8 Distance of the \[\[360*,* 12\]\] bivariate bicycle code



2/2/2 –

 

1/1/1



Real rank 25 (irrational); best rational Exact rational rank-24 decomposition Exact rational checker and 1/1/1 –

30; lower bound 18 independent exact verifier

D16 Bilinear rank of octonion multiplication



Conjectured count 16 for five charges; Five equal charges with at least 18 Independent interval 1/1/1 –

24 known for unequal positive charges nondegenerate equilibria (Krawczyk) certificates

D3 Maxwell’s conjecture on equilibria of point charges

*𝐸*/*𝑁*≥−0*.*549832 in the same

framework; estimated ground state

about −0*.*49

*𝐸*/*𝑁*≥−0*.*5417334 (exact rational) Exact cancellation identity;

from 22-site clusters independent Arb check of 128 sectors; expert re-derivation of the identity

D15 Ground-state energy of the pyrochlore Heisenberg antiferromagnet

 

1/1/1

 

1/1/1

D11 Thomson problem, Published configuration (2026) Configuration with energy 0.0143 Independent energy *𝑁*= 532 lower recomputation; expert high-precision check and Hessian



Lean proof of the finite-dimensional Lean comparator; 1/1/1 –

statement with standard axioms independent re-check

Known theorem (Junge et al., 2018);

D13 Formal universal prior formalizations weaker or with recovery theorem extra axioms

*Independently re-checked, not novel* 

D4 Maxwell’s conjecture, Same bound and mechanism in earlier Four positive charges with at least 11 Exact rational certificates, 1/1/0 – four charges preprints equilibria independently verified

*Oﬀicial-run objects without independent re-check*

D7 Lowest density of strictly jammed equal-sphere packings

Official runs: *𝑁*= 134 at density

0.2516, certified on the period lattice

and tested supercells. Design probe

outside the funnel: *𝑁*= 22 at density

0.4525

Conjectured minimum

√

2*𝜋*/9 ≈0*.*4937 (Torquato and

Stillinger, 2007); arbitrarily low

densities for unequal spheres (Dennis

and Corwin, 2022)

Official runs: task verifier.

Design probe: independent

exact all-phase proof and

expert review

1/0/0 – –

D12 Dirichlet eigenvalue Published numerical optima Upper bounds below the optima for five *𝑘*(gains of 0.01–0.6% for four *𝑘* optimization and 2.1% for *𝑘*= 20)

D33 Cubic-lattice fermion encoding at Pauli weight 4

Best published ratio 5/2 (Derby and

Klassen, 2021); unpublished

construction with ratio 2

2 qubits per mode at weight 4 Task verifier (exact weights 1/0/0 – – and counting relation)

*Archive entries outside the funnel*

D44 AME states (reproduction-scored task)

Task verifier; pilot bounds 5/0/0 – –

independently checked

AME(*𝑁, 𝑞*) known for *𝑁*≤2*𝑞*, and AME(19,9) and AME(23,11) Independent

for *𝑁*= 2*𝑞*+ 1 only for *𝑞*≤8 re-implementation of the AME test



– – –



D1 Six-party holographic Public 23-edge graph; merging two Ray realized with 21 edges Independent max-flow – – – entropy ray vertices gives 21 edges replay of all cuts



D2 AME states in open Derivable from a September 2026 States for four cells Independent check of two – – – table cells preprint states

*𝑝𝑐*≥0*.*556788

D9 Square-lattice site Same bound posted publicly before Task verifier – – – – percolation the freeze
