---
title: "Self-Evolving Evaluation Environments for Computer-Use Agents"
source: "Hugging Face Daily & Monthly Papers"
source_id: "huggingface-papers"
category: "paper"
url: "https://arxiv.org/pdf/2611.30962"
author: ""
published: "2026"
fetched_at: "2026-12-17T10:32:19+00:00"
tags: []
---

# Self-Evolving Evaluation Environments for Computer-Use Agents

_Original: https://arxiv.org/pdf/2611.30962_

Wenhao Wang2,1, Panrong Tong1, Quyu Kong1, Pengxiang Li1, Haowen Yang3, Chenglin Cai1, Siheng Chen3†, Yue Wang1†

1Alibaba Token Hub, Alibaba Group 2Zhejiang University 3Shanghai Jiao Tong University

## Abstract

*Computer-use agents (CUAs) are rapidly improving, yet* *their evaluation remains largely static.* *Existing bench-* *marks provide a strong foundation, but fixed difficulty* *ceilings, limited feature coverage, and coarse aggregate* *scores progressively weaken their discriminative and diag-* *nostic value. We introduce CUA-SEE, a closed-loop eval-* *uation environment that co-evolves tasks and executable* *verifiers from rollout evidence. It disentangles three ob-* *jectives: benchmark evolution expands evaluation scope* *through cohort-calibrated difficulty and coverage growth;* *diagnostic evolution increases resolution through agent-* *conditional capability-boundary probes; and verifier evo-* *lution improves precision by translating changing require-* *ments into state-grounded checkpoints with adversarial val-* *idation. Across multiple agents, applications, and rounds,* *CUA-SEE generates challenging, measurable tasks while* *preserving process-level evidence.* *Our results position* *adaptive evaluation as a scalable counterpart to evolving* *CUAs, continuously tracking what agents can do, where* *their boundaries lie, and how reliably progress is measured.*

## 1. Introduction

Agent evaluation, which underpins both scientific progress and real-world deployment, has long been a fundamentally yet challenging problem \[6, 11, 14, 21\]. For computer-use agents (CUAs) \[8, 10, 19, 23\], evaluation is harder because success must be verified against intricate software-specific states and multifaceted task requirements, rather than textual responses (e.g., search agents \[2, 7, 9\]) or binary execution results (e.g., code agents \[5\]). Current benchmarks \[18, 20\] have established an essential foundation for CUA evaluation by manually curating realistic tasks and taskspecific verifiers. However, this human-authored, one-shot construction paradigm is costly to scale and renders both tasks and verifiers largely fixed as agent capabilities evolve,

giving rise to several critical limitations \[4, 17, 22\]. This static paradigm creates three consequential limitations: (1) A fixed task set imposes a *difficulty ceiling*: once agents master its tasks, scores saturate and cease to distinguish further progress. (2) Manual construction provides limited *feature coverage*; in our audit of core OSWorld applications, the existing tasks exercise less than 20% of the available software-feature taxonomy. (3) Static benchmarks lack *evaluation dynamics*: they neither track a moving capability boundary nor actively search for newly emerging weaknesses, shortcut behaviors, and generalization gaps. These limitations reveal the necessity of an evaluation system that evolves in tandem with the LLM agents it assesses. To address the aforementioned challenges, we propose **CUA-SEE**, a Self-Evolving Evaluation environment for computer-use agents. CUA-SEE reconceptualizes evaluation as a dynamic, closed-loop process where tasks, executable verifiers, and agent rollout evidence continuously inform and refine one another. At each round, agents interact with the current task-verifier pairs; validity-filtered trajectories and checkpoint outcomes update the measurement state; and this evidence determines what tasks should be measured in the next round and how the corresponding verifiers should be implemented. Specifically, our framework is designed around three core components that work in concert to disentangle three dimensions often conflated in conventional task-hardening pipelines: *evaluation scope,* *diagnostic resolution, and measurement precision*. **Scope.** To address the fixed difficulty ceiling and feature coverage, we expand the evaluation scope of static benchmarks by introducing an evolution operator, called *Bench-* *mark Task Evolution*, which constructs a shared, modelneutral benchmark from aligned trajectories of a heterogeneous agent cohort. It retains all replicates, separates execution validity from task success, and uses cohort agreement and disagreement to calibrate whether a source task is mastered, discriminating, unstable, or confounded. Evolution then optimizes two suite-level objectives: advancing the measurable difficulty frontier and expanding coverage

![Figure 1](assets/self-evolving-evaluation-environments-for-computer-use-agents-b4cbb3b2/figure-01.png)

*Figure 1. Comparison between static benchmarks and CUA-SEE (Round 4). CUA-SEE progressively creates harder tasks requiring more complex interactions and broadens coverage across capabilities, features, and operations.*

over exact software-feature-operation cells and capabilityintensity cells. Candidate descendants may increase precision, scale, state dependence, procedure depth, feature composition, or add a previously uncovered but coherent operation. Each descendant preserves a semantic lineage anchor and must introduce explicit, independently observable measurement obligations, while a round-level registry coordinates coverage growth across tasks. Benchmark evolution thus broadens *what* the suite can measure without tailoring the benchmark to an idiosyncratic failure of one agent. **Resolution.** The second operator, called *Diagnostic Task* *Evolution*, is agent-conditional and concentrates evaluation budget near uncertain capability boundaries. A batch-level planner aggregates longitudinal evidence into capability, software, and feature maps to dispatch targeted experiments over seven calibrated dimensions such as precision control and state-dependent reasoning, as detailed in Appendix A. The task-level evolver realizes each experiment as a natural task with one primary dimension at a controlled intensity. The search is adaptive rather than monotonically harder: Clean successes and failures prompt upward and downward probes, respectively; partial or censored runs trigger deconfounding. This adaptive bracketing refines *where* an agent’s pass-fail transition lies, turning coarse benchmark scores into locally attributable capability evidence. **Precision.** Both task operators share a requirementpreserving measurement backbone, termed as *Verifier Evo-* *lution*. The third component uses task-agnostic software adapters to probe native state-export surfaces and normalize them into a shared CanonicalState schema. Over this substrate, an information-isolated verifier agent generates atomic requirement-level checkpoints while a pass agent independently realizes a valid completion state; their adversarial cross-review improves checkpoint completeness and PRE/PASS discrimination \[12, 16\]. Verifier evolution thus determines *how* faithfully evolving agent behavior is measured while exposing process-level signals for diagnosis and future dense-feedback learning. Extensive experiments across five SOTA agents demon-

*Table 1. Comparison of evolvable properties.*

Task Feature Boundary Verifier Process **Benchmark** Difficulty Coverage Resolution Quality Signal

![Equation 1](assets/self-evolving-evaluation-environments-for-computer-use-agents-b4cbb3b2/eq-01.png)

OSWorld TRACE CUA-Gym OpenComputer **CUA-SEE**

3 1

4 2 2 2

1 1

1 1

5 1 3 1

Scale Consistency

Precision

Target Grounding

State-Dependent

Procedure

Feature Integration

Verification And Control

Control

Reasoning

Following

R1 R2 R3 R4

*Figure 2. Number of diagnostic capability boundaries found for Kimi across evolution rounds.*

strate that CUA-SEE continuously restores evaluation informativeness. Over four evolution rounds, the macro-average agent score decreases from 60.6 to 47.5 while trajectory length increases from 27.4 to 39.3 steps, and exact feature coverage expands by 3.65×. Beyond producing harder and broader tasks, CUA-SEE adaptively concentrates diagnostic probes near each agent’s capability boundary, revealing agent-specific and software-specific weaknesses obscured by aggregate scores. Meanwhile, the evolved checkpoint verifiers achieve 84.0% agreement with human trajectory judgments. To summarize, our main contributions are: 1. We formulate self-evolving evaluation for CUAs as a closed loop in which task demand, measurement instruments, and validity-filtered rollout evidence are updated jointly across rounds, addressing the mismatch between continually improving agents and static benchmarks. 2. We introduce two complementary task-evolution operators: a cohort-grounded benchmark operator that expands evaluation scope through measurable frontier and feature-coverage growth, and an agent-conditional diagnostic operator that increases resolution through controlled, adaptive capability-boundary probes. 3. We develop a requirement-preserving verifier evolution pipeline that improves measurement precision by converting evolved task obligations into executable, stategrounded checkpoints, enabling validity-aware capability estimation and richer process supervision than terminal scalar rewards alone.

## 2. Related Work

**CUA Environments & Benchmarks.** While popular benchmarks like OSWorld and WindowsAgentArena \[1, 15, 18\] offer robust, reproducible evaluation of computer-use agents in real desktop environments, they are limited to a fixed set of pre-curated tasks. As agent capability improves, extending such benchmarks by hand is costly, difficult to scale, and slow to expose new capability limits. Recent systems automate parts of this process: CUA-Gym \[12\] generates verifiable task-state-reward tuples, while OpenCom-

## Task

## Batch-Level Evidence Aggregation & Round Planning

## Evolution

*What to measure*

Prior-Round Trajectories

Task Demand

Coverage Registries

+ +

Profiles

## Agent–Environment Rollout

**(1) Evidence**

**(2) Measurement** **State Summarize**

**(3)  Expansion** **Direction Allocate** refine · deconfound

*Task Execution + Checkpoint Traces*

## Normalize

pass

cohort mastery ·

fail invalid

disagreement ·

transfer · cover ·

coverage

replicate

Environment

CUAgent Population Frontier & Coverage Targets

Agent-Specific Diagnose Dispatch

## Benchmark Task Evolution

## Diagnostic Task Evolution

*Population-level measurement growth*

*Agent-conditional boundary refinement*

## Target Diagnostic Cell

## Evidence

software × feature × capability × intensity

aligned multi-agent trajectories

## Per-task Candidate Realization

## Objectives

requested intensity · cleaner fallback adjacent probe

difficulty growth + coverage growth

## Adaptive Probe Policy

## Evolution Directions

upward · downward · deconfound transfer · replicate · repair

difficulty · coverage · combined transfer-and-escalation

## Confound Controls

## Selection Gates

step budget · context · setup ·

lineage · feasibility · observability

## Verifier

Trajectory Evolved Task Source Verifier State Catalog

## Evolution

Evidence

*How to measure*

## 1. Atomic Requirement Decomposition

Instruction and evaluator contract →

Independently testable outcome

## 2. State Grounding and Observability

Requirements→ Task **Canonical**

→ **State**

## 3. Checkpoint Lineage

**Transformation** **4. Executable Verifier Construction**

- Distinct schema-grounded

checkpoints

- Specific expected-versus-actual

reasons

- Explicit uncovered requirements

## 5. Validation and Adversarial Audit

![Figure 3](assets/self-evolving-evaluation-environments-for-computer-use-agents-b4cbb3b2/figure-02.png)

*Figure 3. System overview. CUA-SEE forms a closed loop of task evolution, verifier evolution, and agent-environment rollout, as summarized by the central workflow. The left panel details task evolution: rollout evidence is first aggregated at the batch level to plan the next round, followed by two complementary forms of per-task evolution: benchmark evolution for population-level measurement growth and diagnostic evolution for agent-conditional boundary refinement. The right panel presents verifier evolution, which progressively translates evolved task requirements into grounded, executable, and rigorously validated measurements. The bottom panel shows the shared substrate*

that supports all stages of the evaluation loop, expanding the 8 OSWorld applications to 20 verifiable desktop environments.

puter \[16\] builds tasks with state verifiers and partial-credit rewards. Their main goal, however, is to scale verifiable environments or training data rather than repeatedly adapt a benchmark to the observed behavior of a fixed agent.

**Evaluation Evolution.** Early efforts have begun to explore benchmark evolution through rule-based editing, scheduled data refreshes, and agent-driven exploration \[6, 13, 17\]. AutoEvoEval applies predefined transformations to reasoning or question-answering tasks, while EvoCodeBench periodically adds new code tasks. Most closely related, TRACE \[3\] uses test-time exploration to generate progressively harder web-search tasks and verify their solutions for reproducibility. Unlike our approach, however, TRACE’s scope is limited to task difficulty, and it leaves the critical role of verifier evolution unaddressed by employing a static, exact-match verifier.

## 3. Methodology

As depicted in Figure 3, CUA-SEE is designed to co-evolve tasks and verifiers through a closed loop fueled by evidence from agent-environment rollouts.

### 3.1. Scope: Benchmark Task Evolution

Benchmark task evolution expands the population-level scope of evaluation. Given source tasks, aligned trajectories from a heterogeneous agent cohort, and the accumulated coverage registry, it produces a model-neutral batch of task descendants that advances the measurable difficulty frontier and enlarges the set of capabilities and software operations covered by the benchmark.

**Aligned Multi-Agent Evidence.** We join trajectories by canonical source-task identity and retain every compatible

## Source Coverage Composition

**Precision** **R0** **R1** **R2** **R3**

**Privacy Sandbox (×3)**

## Global Cookie Policy

## Do Not Track

`https://example.com` **Block**

Block 3rd-party · 0 exceptions

## Topics Audience

## Measure

## SOURCE TASK

**KEEP R0: DNT ON**

**KEEP R0–R1**

**KEEP R0–R2 (5 CONTROLS)**

Enable Chrome’s **‘Do Not** **Track’** privacy request setting in browser preferences.

**+ Evolved:** Set global policy to **block third-party cookies**. **+ Invariant:** Add **no site-specific** cookie exceptions.

**+ Evolved:** Turn off ad personalization: disable **Topics**, **Protected Audience** & **ad** **measurement**; **0 exceptions**.

**+ Evolved:** Add example.com **only** to **3P cookie Block** list. **+ Exclusions:** No Allow, full Block, or other sites.

*Tracking-privacy lineage anchor.*

*Expands surface; blocks shortcuts.*

*Composes multi-page ad submenus.*

*Typed placement & non-interference.*

**Verifier: 1 exact switch**

**Verifier: 2 states + invariant**

**Verifier: exact entry + 3 neg.**

**6/6 across Kimi, Seed, Gemini**

**Cumulative, evidence-driven evolution (R2** → **R3):** Clean R2 rollouts passed **6/6 checks** across Kimi, Seed, and Gemini. Retaining all 5 mastered switches, R3 escalates **precision (+1)**, **procedure (+1)**, and **verification (+1)** (**difficulty +0.6**) via exact list placement.

**Rollout Evidence (R1 · Kimi)** Evaluated on extracted profile state · original crops

**Global policy** · Block 3rd-party 1

**Commit DNT** · Confirm dialog 2

**Joint final state** · 0 exceptions 3

(a) Benchmark evolution using the Chrome privacy task.

**Source Anchor** **Integration I4** **Scale I4** **Integration I4** **R0** **R1** **R2** **R3**

## Pivot Count

**4-Field Pivot** **+ Linked Chart**

=COUNTIF(...) **×8 rows**

## 123 Val

→ Sheet2

## BASELINE PROBE

## PROBE: PIVOT + SNAPSHOT

## RE-PROBE: FORMULA SCALE

## RE-PROBE: PIVOT + CHART

In Invoices.xlsx, create a **Pivot Table** in a new sheet (**Sheet2**) counting how many times each **Invoice No.** appears.

Build Invoice No. pivot on **Sheet2**; copy result (**header + total**) to **Invoice Count Snapshot** at **A1** as **values only** (no formulas).

On **Count Summary**, build Field|Criterion|Count for 8 **ordered requests** (10500–10505, Majestic, Quad) via **COUNTIF** in **C2:C9**.

On **Sheet2**, build pivot (**Sales Rep** × **Product**, **Sum - Units**, **Date =** **all**) + **linked Pivot Chart**; keep Sheet1 & save.

*Confirms baseline pivot competence.*

*Fails exact grand-total label check.*

*Isolates 8-target formula scale.*

*Tighter native composed probe.*

**Score 1.00  ·  mastered**

**4/7 checks  ·  partial**

**4/6 checks  ·  partial**

**5/6 checks  ·  partial**

**Non-cumulative diagnostic probes:** Rather than stacking unsolved clauses after R1’s partial result (**4/7**), each round selects **one clean capability cell** in Invoices.xlsx—testing formula scale in R2 (**4/6**) and native pivot–chart integration in R3 (**5/6**) to localize Kimi’s exact boundary.

**R1 Rollout Evidence · Composed Pivot Workflow** Pivot, copy & source checks pass; A8 total label fails

**Pivot layout** · Count Invoice No. 1

**Values-only paste** · No formulas 2

**Snapshot result** · A8 label mismatch 3

(b) Diagnosing Kimi using the LibreOffice Calc pivot-table task.

*Figure 4. Case studies of benchmark evolution and diagnostic evolution. More examples and results are attached in the Appendix.*

replicate. Evidence integrity is modeled independently of task outcome: valid successes and failures provide clean evidence, step-limit runs are retained as censored observations, and setup, controller, or environment failures are marked as invalid. Using scores, termination states, checkpoint transitions, regressions, and path diversity, we classify each source lineage as universally easy, mostly mastered, discriminating, universally hard, unstable, or confounded. This cohort-level state determines the admissible strength of evolution while preventing transient or model-specific errors from becoming benchmark objectives.

**Bi-Objective Round Planning.** Evolution jointly optimizes difficulty-frontier and feature-coverage growth at the round level. Difficulty growth requires a measurable increase in one or more calibrated capability demands without material regression of the overall task, whereas coverage growth requires a strict set addition on either the exact software-taxonomy-operation surface or the capabilityintensity surface. Required action families are tracked separately as exposure rather than treated as agent capabilities. A shared lineage and coverage registry coordinates parallel workers and prevents repeated references to an already measured feature from being counted as new breadth. Individual tasks may specialize in difficulty or coverage, but the selected batch must advance both objectives in aggregate.

**Lineage-Anchored Evolution Directions.** For each eligible source, we construct candidates with four directions: *difficulty escalation*, *coverage expansion*, *transfer* *with measurable escalation*, and their coherent *combina-* *tion*. Every candidate preserves a lineage anchor, the semantic demand that makes cross-round comparison meaningful, while allowing values, targets, scale, context, and supporting subgoals to change. Purely horizontal transfer is excluded: a transferred task must introduce an indepen-

dently measurable demand or coverage cell. Candidates may increase precision, dependence, procedural depth, or verification requirements, but unrelated feature grafts and superficial elaboration do not constitute evolution.

**Candidate Selection Gates.** A candidate is eligible only if it preserves the lineage anchor, avoids material difficulty regression, remains feasible within the interaction budget, admits a uniquely observable final state, and is justified by model-neutral evidence. Eligible candidates are ranked by feasibility, verifiability, calibrated difficulty, coverage gain, model neutrality, and naturalness; step requirements above 0.85 of the available budget are rejected. The output remains a general benchmark task proposal until every evolved obligation is instantiated by an executable verifier.

### 3.2. Resolution: Diagnostic Task Evolution

Diagnostic task evolution increases the resolution of evaluation around an individual agent’s capability boundary. This multi-agent system follows a hierarchical process: a batchlevel planner converts longitudinal rollout evidence into agent-specific diagnostic dispatches, and a per-task evolver realizes each dispatch as a controlled task proposal. The objective is not maximal difficulty or scope (i.e., Benchmark Evolution), but a locally attributable observation that narrows the agent’s pass-fail boundary.

**Target Diagnostic Cell.** To allocate well-targeted dispatches, the batch planner first separates pass, partial, confounded, and invalid outcomes, using only observations with valid setup and verifiers as clean boundary evidence. It then aggregates multiple analytical views to identify stable, failing, or insufficiently supported regions. Each dispatch targets a diagnostic cell defined by software, feature, primary capability, and intensity, together with control dimensions and confound limits. Priority is given to decon-

founding blocked evidence, resolving uncertain transitions, testing transfer of suspected weaknesses, expanding under-supported cells, and replicating non-monotonic results.

**KNN-Inspired Evolution Candidate Realization.** For one dispatched source lineage, the task evolver constructs a local neighborhood of candidates: the requested intensity, a cleaner lower-intensity fallback, and, when feasible, an adjacent higher-intensity or alternate-factor probe. Each task is defined by a primary demand dimension and several secondary dimensions, all drawn from the 7D capabilities: *scale consistency, precision control, target grounding,* *state-dependent reasoning, procedure following, feature in-* *tegration, or verification and control*. Intensities are scored from 0 to 5 using dimension-specific factors derived from the instruction, initial state, and verifier obligations; they describe task demand rather than predicted agent performance (detailed in Appendix A).

**Adaptive Probe Policy.** The probe direction is evidencedriven rather than assumed to be monotonically upward. Clean passes or failures adjust intensity upward or down-ward, respectively, while ambiguous results trigger corrective actions like deconfounding, simplification, or replication. Each proposal records expected failure modes and explicit verifier requirements, and it updates the agent’s capability boundary only after verifier evolution and a valid rollout make the resulting evidence eligible.

**Confound-Controlled Candidate Selection.** Capability demand is factorized from nuisance variables including step budget, context load and verifier risk. Candidates that violate dispatch limits, exceed the step budget, or lack an observable outcome are redesigned or rejected. Remaining ones are ranked by dispatch alignment, diagnostic cleanliness, secondary coverage value, etc. This criterion deliberately favors a slightly weaker but cleanly attributable probe over a harder task which cannot resolve agent boundaries.

### 3.3. Precision: Unified Verifier Evolution

Verifier evolution co-evolves the measurement instrument with each task so that increased task demand remains faithfully observable. The objective is to maximize coverage of the evolved task contract while preserving verifier lineage, grounding every check in observable state, and explicitly representing verification gaps.

**Requirement-Centric Contract Decomposition.** We reconstruct the evolved task contract as a set of independently testable outcome requirements derived from the explicit evaluator requirements and atomic clauses of the instruction. Target values, ordering constraints, artifact states,

preservation conditions, and prohibited side effects are retained as first-class obligations rather than silently omitted or merged into coarse success criteria.

**State Grounding and Observability.** Each requirement maps to an observable state field or artifact, a planned checkpoint, and one of three coverage states: covered, partially observable, or unverifiable. State paths must be supported by the application’s state catalog or captured snapshots; proxy checks based only on file existence, filenames, setup state, or unavailable pre-action values are disallowed. Unsupported clauses remain explicit coverage gaps rather than unsound surrogates, avoiding selection bias against complex, harder-to-inspect applications that discarding such tasks would introduce.

**Checkpoint-Lineage Transformation.** Given the source verifier, each existing checkpoint receives an explicit lineage operation: KEEP for an unchanged obligation, MOD- IFY for a changed target or expected value, and REMOVE for an obligation absent from the evolved task; ADD introduces checkpoints for newly required effects. The original OS- World evaluator may provide semantic evidence about intended facts, tolerances, and conjunction structure, but the evolved task contract remains authoritative. Optional trajectories and checkpoint histories are used to confirm state paths and expose regressions, while an individual failed rollout is not treated as sufficient evidence of verifier error.

**Executable Verifier Construction.** To construct a verifier, each software is equipped with a task-agnostic adapter that probes native state-export interfaces (e.g., debug protocols) to extract and normalize its snapshot into a shared CanonicalState schema. The transformed contract is compiled into distinct schema-grounded checkpoints, each of which checks one task effect and returns a specific expected-versus-actual reason. Every requirement must map to a checkpoint or be declared as an explicit observability gap, prohibiting shortcuts like unconditional passes or inference-based fallbacks. A partially observable task remains rollout-ready when at least one meaningful target effect is soundly verified and all omissions are declared.

**Validation and Adversarial Audit.** Validation separates three static gates (i.e., syntax and imports, structural contract, and static schema), from two behavioral gates (i.e., PRE/PASS discrimination and checkpoint-wise negative fixtures). An information-isolated pass agent independently realizes an executable PASS state and audits checkpoint necessity and completeness, while a verifier agent audits whether that state genuinely satisfies the task without access to the pass implementation. Their adversarial cross-review

*Table 2. Evaluation results on evolved benchmarks of CUA-SEE. The evolutionary process yields a consistent increase in task difficulty for all agents. Pass is the percentage of tasks receiving a full score of 1.0.*

![Table 3](assets/self-evolving-evaluation-environments-for-computer-use-agents-b4cbb3b2/table-01.png)

*Table 3. Hierarchical feature coverage across benchmark-evolution rounds. Evolution steadily expands functional breadth across all apps (3.65× operations by R4). A feature cell is an exact ⟨software, taxonomy category, operation⟩tuple. Frontier reports the cumulative operation-level coverage registry. Capability Coverage is cumulative coverage over the 35 capability-intensity cells.*

## Feature Operation Feature

## Feature Category (%)

## Capability

LibreOffice LibreOffice LibreOffice **Round** ThunderBird Chrome GIMP VLC VS Code **Family (%)** Calc Impress Writer

## Coverage

Current Frontier

R0 38.0 12.9 68.6 R1 45.6 20.6 240 (+113) 85.7 R2 50.6 24.4 341 (+101) 100.0 51.9 26.6 421 (+80) 100.0 R3 R4 53.8 27.5 487 (+66) 100.0

exposes trivial checkpoints, missing obligations, and incorrect expected values. Revisions are adopted only when they preserve task semantics and do not reduce the best validated verifier score.

## 4. Experiments (More Results in Appendix)

**Experimental** **Setups.** While CUA-SEE’s substrate spans 20 applications (Appendix B.1), we track the eight core OSWorld apps under a 50-step budget for strict R0 alignment, reporting normalized scores, steps, and tokens. For *benchmark evolution*, 100 lineage-aligned task groups evolve from R0 through R1–R4 across five SOTA agents (2,500 paired observations controlling sample drift in total): Kimi-K2.6, Seed-2.1-Pro, and Gemini-3.5-Flash drive evolution, while Qwen-3.7-Plus and GPT-5.5 are For *diagnostic evolution*, independent strictly held out. boundary probes are generated over the seven 0-5 capability dimensions (Section 3.2) for Gemini, Kimi, and Seed. R0

uses native OSWorld tasks and verifiers; evolved rounds use CanonicalState verifiers.

**Scoring and Metrics.** Benchmark scores average normalized episode scores to retain partial credit. Diagnostic outcomes separate valid pass (\[0.99, 1\]), partial ((0.01, 0.99)), and fail (\[0, 0.01\]) runs from 50-step censored and confounded/invalid runs; matrix values report task-weighted checkpoint means over eligible clean episodes rather than full-task pass rates or averages of round means (gray cells denote unavailable evidence).

### 4.1. Evaluations on Evolved Benchmarks

**Higher Task Difficulty.** As summarized in Table 2, we conclude the following: (1) The evolved benchmark becomes substantially more demanding. Across all five agents, the macro-average score decreases from 60.6 in R1 to 47.5 in R4, while the average trajectory length increases from 27.4 to 39.3 steps. (2) Kimi, Qwen, and GPT obtain

![Figure 5](assets/self-evolving-evaluation-environments-for-computer-use-agents-b4cbb3b2/figure-03.png)

**10%**

**29%**

**25%**

**28%**

## Procedure Following Target Grounding Precision Control

## State Reasoning Feature Integration

## Verification and Control

## Scale Consistency

(a) Proportions of primary capability evaluated.

*Figure 5. Task-suite capability requirements and action-family statistics.*

![Figure 7](assets/self-evolving-evaluation-environments-for-computer-use-agents-b4cbb3b2/figure-05.png)

![Figure 6](assets/self-evolving-evaluation-environments-for-computer-use-agents-b4cbb3b2/figure-04.png)

*Figure 7. Round-wise benchmark evolution. Later rounds are harder and provide broader cumulative coverage.*

*Figure 6. Gemini diagnostic performance aggregated over R0–R3, with full matrices in Supplementary Figure 13. Colors denote mean checkpoint scores; gray cells indicate unavailable evidence.*

slightly higher scores in R2 than in R1; nevertheless, their trajectory lengths increase by 9.5, 4.6, and 5.8 steps, respectively. This indicates that later tasks generally require longer interaction chains, while newly introduced features may align better with the capabilities of particular agents. (3) Difficulty growth is uneven across applications. Chrome remains comparatively easy in later rounds, whereas GIMP, Calc, and Writer exhibit larger score reductions.

**Broader Feature Coverage.** Feature coverage is organized hierarchically from broad feature families, through finer-grained feature categories, to exact executable feature operations within each software. (1) The results in Table 3 also demonstrate a consistent and hierarchical expansion of functional coverage across successive evolution rounds, with steady growth in feature families and categories and a 3.65× increase in exact feature operations by R4. (2) These gains appear across all eight applications, indicating that evolution broadens the benchmark as a whole rather than concentrating on a few software domains. Overall, these results confirm that iterative benchmark evolution systematically broadens the functional and operational scope of the benchmark rather than merely rephrasing existing tasks.

**Multi-Faceted Task Statistics.** Beyond difficulty and coverage metrics, the evolved tasks exhibit a rich, multi-faceted structure, with detailed statistics shown in Figure 5. (1) The tasks exhibit compound capability de-

mands, with procedure following and target grounding frequently required at moderate-to-high intensities. (2) Capability profiles vary substantially across applications—for example, Calc emphasizes precision control, whereas Chrome and VLC place greater demands on target grounding—demonstrating software-specific rather than templated difficulty. (3) Finally, the suite covers diverse interaction families, spanning clicks, text, keyboard shortcuts, and long-tail operations such as scrolling and dragging.

### 4.2. Evolved Diagnoses of Specific Agents

**Effective and Discriminative Diagnosis.** (1) Figure 2 reveals that our Diagnostic Evolution continually mines the agent’s pass/fail boundary, thereby shifting the original saturated benchmark from near-universal success toward a more informative regime where nuanced diagnosis becomes possible. (2) Our method diagnoses heterogeneous capabilities and distinct software-specific strengths that are typically obscured by aggregate scores. As visualized in Figure 6 and Supplementary Figures 13j and 13f, this analysis reveals unique performance signatures for each agent across various diagnostic matrices, such as capability-intensity and software-feature. (3) Successive rounds expand coverage across capability, software, function, and action dimensions. Each round consistently introduces 57–73 new feature leaves, ensuring that our diagnosis grows in breadth and is not merely resampling similar challenges.

![Figure 8](assets/self-evolving-evaluation-environments-for-computer-use-agents-b4cbb3b2/figure-06.png)

*Figure 8. Verifier construction statistics on the Kimi diagnostic benchmark across checkpoint-count distribution, software-specific checkpoint profile, atomic requirement coverage, and checkpoint–requirement alignment (Gemini and Seed in Supplementary Figure 12).*

![Figure 9](assets/self-evolving-evaluation-environments-for-computer-use-agents-b4cbb3b2/figure-07.png)

*Figure 9. Binary agreement between human judgments and verifier outcomes.*

*Figure 10. Token composition and API-equivalent cost per successful artifact.*

**Agent-Specific Diagnostic Profiles.** Based on the diagnosis, we construct specific agent profiles. (1) Capability: Gemini is strong in precision control and target grounding, but high-scale consistency remains challenging. (2) Operation: Kimi is reliable on clicking, typing, and navigation, while Seed is more sensitive to dragging, scrolling, and state-dependent controls. (3) Feature: Kimi shows the most consistent feature-level performance, whereas Seed varies more across document and media features. (4) Software: All three agents are more stable in Chrome and VS Code, while GIMP and Thunderbird expose clearer weaknesses.

### 4.3. Validation of Evolved Verifiers

**Trajectory-Level Verifier Agreement.** We manually assess convergent validity on 400 Kimi trajectories across four evolution rounds in Figure 9. Human judgments and checkpoint verifiers agree on 84.0% of runs (Cohen’s κ = 0.640), with agreement increasing from 81% to 89%. Continuous scores also show moderate concordance. Audited disagreements mainly arise from incomplete adapter state, partial verifier coverage, and state-field mismatches, highlighting the remaining observability limitations.

**Verifier Statistics.** Figure 8 and Supplementary Figure 12 confirm that evolved verifiers stay tightly aligned with growing task contracts rather than collapsing into minimal checks. Across 962 tasks (4.82 checkpoints/task), atomic requirement coverage reaches 92.5% overall—exceeding 85% in nearly all apps, with lower coverage isolated to

native-adapter limits (e.g., Thunderbird). Moreover, checkpoint counts track requirement counts along the y = x diagonal (r=0.55–0.65), with PARTIAL tasks still grounding 3–7 checkpoints; the independent trajectory audit (Figure 9) further validates behavioral precision.

### 4.4. Evaluation Reliability and Evolution Efficiency

**Evaluation Reliability.** Under live-VM budget and native observability limits, cross-round and cross-agent comparisons remain fair and discriminative: (1) Out-of-cohort generalization: held-out Qwen (−26.9) and GPT (−24.0) match the cohort’s difficulty progression without driving evolution. (2) Calibrated co-evolution: KEEP/MODIFY inheritance, isolated PASS-state solvability gates, rising human agreement (81% to 89%), verifier-independent 2× step, and 2–3.5× token growth rule out verifier drift. (3) Partial-verifier symmetry: retaining sound PARTIAL verifiers preserves hard-to-inspect apps while applying identical checks across all agents without artificial score deflation. (4) Structured discrimination: while low R4 pass rates (13–19%) narrow the macro spread, continuous scores lift boundary informativeness (+20.8 pp to 69.7) and expose 20–37 pp per-app rank reversals masked by scalar means.

**Evolution Efficiency.** In Figure 10, we measure the token usage and API-equivalent cost of successful task and verifier evolution runs, aggregated across rounds for three diagnostic agents and the multi-agent benchmark. Costs are estimated from cached input, uncached input, and output tokens using GPT-5.5 API rates. Verifier evolution exhibits stable costs across agents, while benchmark task evolution is more expensive due to its larger shared context, indicating that context construction—not verifier generation—is the primary efficiency bottleneck.

## 5. Conclusion

We present CUA-SEE, a closed-loop evaluation framework that co-evolves tasks and executable verifiers from computer-use agent trajectories. Benchmark evolution expands difficulty and coverage, diagnostic evolution probes

agent-conditional capability boundaries, and verifier evolution grounds changing requirements in audited checkpoints. Experiments across agents, applications, and rounds show that adaptive evaluation remains informative beyond static benchmarks while producing attributable capability evidence. These results establish evolving evaluation as a practical counterpart to increasingly capable, self-evolving agents.

## LLM Usage Statement

Large language models were used during this project for manuscript language polishing, figure and layout drafting, and AI-assisted software engineering (“vibe coding”) of evaluation, data-processing, and visualization scripts. In addition, LLM and VLM inference APIs serve as core runtime components within the CUA-SEE synthesis pipeline and the evaluated computer-use agent rollouts, as detailed in Section 3 and Appendix B.2. All methodological designs, code implementations, experimental results, and scientific claims were inspected and verified by the authors, who take full responsibility for the contents of this paper.

## References

\[1\] Rogerio Bonatti, Dan Zhao, Francesco Bonacci, Dillon Dupont, Sara Abdali, Yinheng Li, Yadong Lu, Justin Wagle, Kazuhito Koishida, Arthur Bucker, Lawrence Jang, and Zack Hui. Windows agent arena: Evaluating multi-modal OS agents at scale, 2024.

\[2\] Yuwen Du, Tian Jin, Jing Kang, Xianghe Pang, Jingyi Chai, Tingjia Miao, Fenyi Liu, WenHao Wang, Sikai Yao, Yuzhi Zhang, and Siheng Chen. Towards recursive self-evolving agentic literature retrieval, 2026.

\[3\] Dadi Guo, Tianyi Zhou, Dongrui Liu, Chen Qian, Qihan

Ren, Shuai Shao, Zhiyuan Fan, Yi R. Fung, Kun Wang, Linfeng Zhang, and Jing Shao. Towards self-evolving agent benchmarks: Validatable agent trajectory via test-time ex- In *The Fourteenth International Conference on* ploration. *Learning Representations*, 2026.

\[4\] Sihang Jiang, Lipeng Ma, Zhonghua Hong, Keyi Wang, Zhiyu Lu, Tengfei Wang, Shisong Chen, Jinghao Zhang, Tianjun Pan, Weijia Li, Jiaqing Liang, and Yanghua Xiao. SEA-Eval: A Benchmark for Evaluating Self- Evolving Agents Beyond Episodic Assessment, 2026. arXiv:2604.08988 \[cs.AI\].

\[5\] Carlos E Jimenez, John Yang, Alexander Wettig, Shunyu Yao, Kexin Pei, Ofir Press, and Karthik Narasimhan. Swebench: Can language models resolve real-world github issues? In *International Conference on Learning Representa-* *tions*, pages 54107–54157, 2024.

\[6\] Jia Li, Ge Li, Xuanming Zhang, Yunfei Zhao, Yihong Dong, Zhi Jin, Binhua Li, Fei Huang, and Yongbin Li. Evocodebench: An evolving code generation benchmark with domain-specific evaluations. In *Advances in Neural In-* *formation Processing Systems*, 2024.

\[7\] Pengxiang Li, Zhi Gao, Bofei Zhang, Yapeng Mi, Xiaojian Ma, Chenrui Shi, Tao Yuan, Yuwei Wu, Yunde Jia, Song- Chun Zhu, and Qing Li. Iterative tool usage exploration for multimodal agents via step-wise preference tuning. In *The* *Thirty-ninth Annual Conference on Neural Information Pro-* *cessing Systems*, 2025. \[8\] Pengxiang Li, Zechenhu, Zirui Shang, Jingrong Wu, Yang Liu, Hui Liu, Zhi Gao, Chenrui Shi, Bofei Zhang, Zihao Zhang, Xiaochuan Shi, Zedong YU, Yuwei Wu, Xinxiao Wu, Yunde Jia, Liuyu Xiang, Zhaofeng He, and Qing Li. Fully decoupled reinforcement learning with adaptive data cura- In *Proceedings of the 2026 Confer-* tion for GUI agents. *ence on Empirical Methods in Natural Language Processing*, pages 37604–37633, Budapest, Hungary, 2026. Association for Computational Linguistics. \[9\] Gr ́egoire Mialon, Cl ́ementine Fourrier, Craig Swift, Thomas Wolf, Yann LeCun, and Thomas Scialom. Gaia: a benchmark for general ai assistants, 2023.

\[10\] Haoting Shi, Wenhao Wang, Weicheng Fang, Yaozhong Liang, Tian Jin, Pengxiang Zhao, Guangyi Liu, Siheng Chen, and Yanfeng Wang. Cua-universe: A scalable and dynamic environment for hybrid gui+cli agents, 2026.

\[11\] Yiyou Sun, Xinyang Han, Weichen Zhang, Xiang Liu, Yuanbo Pang, Tianyu Wang, Yuhan Cao, Yixiao Huang, Zhaowei Zhang, Chris Duroiu, et al. Agents’ last exam. *arXiv preprint arXiv:2606.05405*, 2026.

\[12\] Bowen Wang, Dunjie Lu, Junli Wang, Tianyi Bai, Shixuan Liu, Zhipeng Zhang, Haiquan Wang, Hao Hu, Tianbao Xie, Shuai Bai, Dayiheng Liu, Que Shen, Junyang Lin, and Tao Yu. CUA-Gym: Scaling verifiable training environments and tasks for computer-use agents, 2026.

\[13\] Siyuan Wang, Zhuohan Long, Zhihao Fan, Zhongyu Wei, and Xuanjing Huang. Benchmark self-evolving: A multi-agent framework for dynamic LLM evaluation. In *Proceed-* *ings of the 31st International Conference on Computational* *Linguistics*, 2025.

\[14\] Wenhao Wang, Peizhi Niu, Gongyi Zou, Xiyuan Yang, Jingxing Wang, Haoting Shi, Yaxin Du, Jingyi Chai, Xianghe Pang, Shuo Tang, Yanfeng Wang, and Siheng Chen. Mcp-persona: Benchmarking llm agents on real-world personal applications via environment simulation, 2026.

\[15\] Wenhao Wang, Haoting Shi, Mengying Yuan, Yiquan Lin, Panrong Tong, Hanzhang Zhou, Guangyi Liu, Pengxiang Zhao, Yue Wang, and Siheng Chen. Fedgui: Benchmarking federated gui agents across heterogeneous platforms, devices, and operating systems, 2026.

\[16\] Jinbiao Wei, Qianran Ma, Yilun Zhao, Xiao Zhou, Kangqi Ni, Guo Gan, and Arman Cohan. Opencomputer: Verifiable software worlds for computer-use agents, 2026.

\[17\] JiaRu Wu and Mingwei Liu. Autoevoeval: An automated framework for evolving close-ended LLM evaluation data, 2025.

\[18\] Tianbao Xie, Danyang Zhang, Jixuan Chen, Xiaochuan Li, Siheng Zhao, Ruisheng Cao, Toh Jing Hua, Zhoujun Cheng, Dongchan Shin, Fangyu Lei, Yitao Liu, Yiheng Xu, Shuyan Zhou, Silvio Savarese, Caiming Xiong, Victor Zhong, and Tao Yu. OSWorld: Benchmarking multimodal agents for

In *Ad-* open-ended tasks in real computer environments. *vances in Neural Information Processing Systems*, 2024.

\[19\] Xin Yan, Zhengbo Jiao, Jiaqi Liu, Zhenglin Wan, SiYuan Ma, Xuliang Yu, Tianyi Jiang, Chubin Zhang, Pengfei Zhou, Wangbo Zhao, Xingrui Yu, Bo An, Yang You, and Ivor Tsang. Cua-sandbox: Efficient environments for computeruse agent reinforcement learning, 2026.

\[20\] Yuhao Yang, Zhen Yang, Zi-Yi Dou, Anh Nguyen, Keen You, Omar Attia, Andrew Szot, Michael Feng, Ram Ramrakhya, Alexander Toshev, Chao Huang, Yinfei Yang, and Zhe Gan. UltraCUA: A Foundation Model for Computer Use Agents with Hybrid Action, 2025.

\[21\] Shunyu Yao, Noah Shinn, Pedram Razavi, and Karthik Narasimhan. $τ$-bench: A Benchmark for Tool-Agent-User Interaction in Real-World Domains, 2024.

\[22\] Congjie Zheng, Chuanyi Xue, Bin Liang, Jun Yang, and Changshui Zhang. SEAGym: An Evaluation Environment for Self-Evolving LLM Agents, 2026. arXiv:2606.17546 \[cs.AI\].

\[23\] Hanzhang Zhou, Long Li, Quyu Kong, Lei Wang, Panrong Tong, Long Chen, Tianyu Xia, Gongjie Zhang, Xu Zhang, Chen Liu, Jianan Zhang, Chenglin Cai, Zhengwen Zeng, Steven Hoi, and Yue Wang. Opengcua: Toward a fully open stack for generalist computer use, 2026.

## Self-Evolving Evaluation Environments for Computer-Use Agents

Supplementary Material

## A. Core Taxonomies, Capability Rubrics, and

## System Boundary

This section defines the foundational taxonomies, ordinal

capability rubrics, and invariance boundaries that anchor

CUA-SEE across evolution rounds.

**Feature Taxonomy.** As illustrated in Figure 11, we or-

ganize the feature space as a four-level hierarchy spanning

software, feature families, functional categories, and con-

crete operations. The representative branches illustrate how

application-level functionality is decomposed into directly

executable and verifiable actions across browsers, produc-

tivity tools, creative applications, diagram editors, and me-

dia players. This structured taxonomy provides a consistent

basis for measuring feature coverage, identifying under-

explored functionality, and guiding task evolution toward

broader and more diverse interaction capabilities.

**Capability Dimensions and Intensity Rubric.** Indepen-

dent of software features, task demand is parameterized

over seven orthogonal capability dimensions scored on an

ordinal 0–5 rubric (Table 4). Scores are anchored in ob-

jective task factors—such as target count, value coupling,

distractor similarity, state-derivation depth, and dependency

chain length—derived strictly from the instruction, initial

state, and verifier contract rather than predicted agent per-

formance. To keep capability probes attributable, nui-

sance confounds (*step-budget ratio, context load, naviga-*

*tion hiddenness,* and *verifier risk*) are tracked separately and

bounded during candidate selection.

**Action-Family Exposure Taxonomy.** To characterize

low-level GUI interaction demands without conflating them

with cognitive capabilities, each evolved profile records re-

quired exposure over eight canonical action families: *click*,

*text entry*, *keyboard shortcut*, *menu navigation*, *dialog en-*

*try*, *numeric-widget manipulation*, *drag*, and *scroll*. Ac-

tion annotations represent task-required interaction expo-

sure rather than trajectory-inferred behavior, ensuring that

software–action profiles remain well-defined even when an

agent fails early or chooses an alternative UI path.

## Feature Taxonomy — Representative Branches

## Software Feature Family Category

## Operation

![Figure 11](assets/self-evolving-evaluation-environments-for-computer-use-agents-b4cbb3b2/figure-08.png)

Figure 11. Feature taxonomy hierarchy tree. Software func-

tionality is organized into four levels—feature family, category,

and concrete operation beneath each application—with represen-

tative branches shown for diverse software. The feature-, family-

, category-, and operation-level coverage metrics reported in the

main text are computed over this hierarchy.

**Fixed Substrate vs. Self-Evolving Artifacts.** To clar-

ify what “self-evolving” entails and why cross-round com-

parison remains stable, Table 5 separates CUA-SEE’s in-

variant infrastructure from its round-wise generated arti-

facts. Holding the VM substrate, native state adapters, tax-

onomies, scoring rubrics, and validation gates fixed ensures

that changes across rounds reflect genuine growth in task

Table 4. Seven calibrated capability dimensions, grounded task factors, and condensed 0–5 ordinal intensity anchors.

**Dimension** **Grounded Task Factors** **Level 0–1 (Minimal)** **Level 2–3 (Moderate)** **Level 4–5 (High / Dominant)**

## Scale Consistency

**0:** single target; **1:** two targets via

one bulk action

Target count, distinct values,

homogeneity

## Precision Control

**0:** no exact value; **1:** single

categorical/default choice

Value count/type, tolerance,

unit conversion, coupling

## Target Grounding

**0:** explicit visible target; **1:** clear

label without distractors

Candidate count, distractor

similarity, visibility

## State Reasoning

**0:** state-independent; **1:** read one

directly visible state value

State variables read, derivation

steps, branching

## Procedure Following

**0:** one operation; **1:** two

independent obvious operations

Subgoal count, ordering

strictness, irreversibility

## Feature Integration

**0:** single feature area; **1:** two

controls in one feature

Feature count, UI distance,

cross-object data transfer

## Verification & Control

**0:** no invariant/constraint; **1:** basic

completion check

Invariant count,

inspect-and-correct, side

effects

scope, boundary resolution, and contract coverage rather

than shifting measurement standards.

## B. Experiment Details and Prompts

**B.1. Experimental Setup**

**Evaluation scope.** We evaluate benchmark evolution and

diagnostic evolution on realistic Ubuntu desktop environ-

ments derived from OSWorld. As shown in Figure 1 and

Figure 3, CUA-SEE’s shared measurement substrate ex-

pands the eight core OSWorld applications (Chrome, GIMP,

LibreOffice Calc, LibreOffice Impress, LibreOffice Writer,

Thunderbird, VLC, and Visual Studio Code) with twelve

additional native-CanonicalState-instrumented desk-

top environments—Blender, VSCodium, JupyterLab, Krita,

Draw.io, SMPlayer, OBS Studio, ONLYOFFICE, Open-

Screen, ComfyUI, Zotero, and Brave—bringing total soft-

ware breadth to 20 applications across browsers, office

suites, IDEs, creative/3D studios, diagramming, media pro-

duction, and research workflows. To ensure strict task-

lineage correspondence with the original R0 benchmark

without confounding cross-round metrics with newly in-

troduced software domains, the longitudinal multi-round

panel (R0–R4) and diagnostic matrices (R0–R3) track

the eight core OSWorld applications, while the full 20-

application substrate supports broader benchmark synthesis

and scope expansion. Benchmark evolution is evaluated on

a heterogeneous panel of five computer-use agents: Kimi-

K2.6, Seed-2.1-Pro, Gemini-3.5-Flash, Qwen-3.7-Plus, and

GPT-5.5. Diagnostic evolution focuses on three represen-

tative agents—Kimi-K2.6, Seed-2.1-Pro, and Gemini-3.5-

Flash—because it constructs a separate, agent-conditional

task sequence for each target agent.

**2:** 2–3 manual targets; **3:** 4–6

targets or distinct values

**4:** 7–12 targets across views; **5:**

\> 12 targets within step budget

**2:** 1–2 simple exact values; **3:**

several exact values or strict format

**4:** coupled values, formulas, or

unit conversion; **5:** coupled

heterogeneous precision

**2:** 2–4 distinct candidates; **3:**

similar candidates by

metadata/content

**4:** partly hidden targets via

computed property; **5:** multi-stage

cross-view grounding

**2:** single condition/transform; **3:**

1–2 derivation steps or 2 branches

**4:** multi-variable or multi-branch

derivation; **5:** iterative state

updates/derivations

**2:** 3–4 weakly ordered subgoals; **3:**

4–6 dependent subgoals

**4:** long strict chain, irreversible

step, or exact export; **5:** guarded

multi-stage workflow

**2:** two adjacent feature areas; **3:**

three areas or explicit data transfer

**4:** distant features with

cross-object linkage; **5:**

multi-artifact/cross-app integration

**2:** one explicit preservation rule; **3:**

multiple invariants or inspect-fix

**4:** conditional multi-object

correction & side-effect control; **5:**

iterative recovery burden

**Benchmark-evolution protocol.** We start from a fixed

panel of 100 OSWorld task lineages and evolve each lin-

eage for four rounds, producing the original benchmark R0

and evolved suites R1–R4. Every round retains the same

100 lineage identifiers and is evaluated by all five agents,

yielding 500 task–agent observations per round and 2,500

observations over the complete trajectory. This paired de-

sign prevents changes in aggregate performance from being

attributed to a changing task sample. Each evolved task is

also annotated with a seven-dimensional capability-demand

vector on a 0–5 scale and with exact software–taxonomy–

operation cells, enabling difficulty and coverage to be mea-

sured independently.

**Diagnostic-evolution protocol.** Diagnostic evolution is

run independently for each target agent. The current ex-

periment contains four 100-task rounds for Kimi and three

100-task rounds each for Seed and Gemini, for a total of

1,000 evolved task profiles. The primary diagnostic matri-

ces pool a matched 100-task R0 baseline with R1–R3 for

each agent, yielding 1,200 planned agent–task–round slots

before rollout availability and validity filtering. Kimi R4

is included only in task-generation and verifier analyses be-

cause it is outside the R0–R3 matrix scope. Profiles with-

out eligible rollouts are retained as missing or unavailable

evidence rather than imputed as failure.

**Rollout parameters.** Each episode is limited to 50

environment-interaction steps. The environment records

the complete action trajectory, the terminal normalized task

score, and state-hook checkpoint traces. We classify scores

of at least 0.99 as pass and scores of at most 0.01 as fail; in-

Table 5. Lifecycle boundary separating fixed evaluation infrastructure from round-wise self-evolving artifacts in CUA-SEE.

## System Layer

**Fixed Across All Rounds** (Invariant Substrate) **Evolved Per Round** (Self-Evolving Artifacts)

## Environment & State

**Ubuntu VM & Adapters:** Isolated VM images, 20 app

binaries, task-agnostic CanonicalState adapters, and

50-step rollout controller.

Execution & snapshot runtime

## Taxonomies & Rubrics

**Calibrated Ontologies:** Four-level

software–feature–category–operation tree, 7D capability

0–5 rubric, 8 action families, and confound limits.

Demand & coverage ontology

## Measurement & Gates

**Audit Protocol:** Static contract/schema gates, isolated

`PASS`-agent vs. verifier cross-audit, and validity classes

Verification & validity audit

**Task Instantiations:** Lineage-derived initial states, input

files/fixtures, and evolved parameterizations per task

instance.

**Dynamic Planning State:** Shared frontier coverage

registry, per-task 7D demand profiles, and

agent-conditional diagnostic dispatches.

**Executable Contracts:** Atomic requirement

decompositions, KEEP/MODIFY/REMOVE/ADD

![Figure 12](assets/self-evolving-evaluation-environments-for-computer-use-agents-b4cbb3b2/figure-09.png)

Figure 12. Verifier construction statistics across the remaining diagnostic benchmarks (Gemini and Seed; Kimi is shown in Figure 8). Rows

correspond to the driving agents, while columns report checkpoint-count distributions, software-specific checkpoint profiles, requirement

coverage, and checkpoint–requirement alignment.

termediate scores retain partial credit. A zero-score episode

that reaches the 50-step limit is classified as censored rather

than as clean failure. Unless otherwise stated, partially

observable but sound verifiers are retained and their un-

covered requirements are reported explicitly; the stricter

full-verifier-only filter is used only in designated sensitiv-

ity analyses. For retried executions, aggregation selects the

latest completed run within each published task instance.

**Compute and deployment.** Task synthesis, verifier con-

struction, and result aggregation are executed on two CPU

servers. The primary OSW server runs Ubuntu 22.04 with

96 Intel Xeon Platinum 8163 vCPUs and 376 GiB RAM;

the auxiliary SCI server runs Ubuntu 20.04 with 256 AMD

EPYC 7T83 vCPUs and 1008 GiB RAM. Neither server

uses a local GPU because model inference is provided by

remote Codex subscription or API services. Evolved task

JSON files, dataset manifests, and executable verifiers are

published, whose rollout controller runs on the OSW server

at `http://localhost:8086`. The controller launches

isolated Ubuntu desktop environments, applies task setup,

executes the selected agent, invokes the state-hook verand stores traj.json,

ifier after interaction steps,

checkpoints.jsonl, and result.txt for subse-

quent analysis.

**B.2. Implementation**

**Skill-driven synthesis.** Our implementation represents

each methodological component as a versioned Codex skill

rather than as an unconstrained one-shot prompt. The

benchmark evolver consumes aligned multi-agent trajecto-

ries and the shared coverage registry; the diagnostic batch

planner converts longitudinal evidence into a round-level

dispatch; the diagnostic task evolver realizes one controlled

probe per dispatch row; and the verifier evolver reconstructs

and validates the corresponding executable measurement

![Figure 13](assets/self-evolving-evaluation-environments-for-computer-use-agents-b4cbb3b2/figure-10.png)

Figure 13. Diagnostic performance aggregated over R0–R3 for Gemini, Kimi, and Seed. Rows correspond to the evaluated agents, while

columns report capability intensity, software–capability performance, software–action performance, and software–feature performance.

Colors denote mean checkpoint scores; gray cells indicate unavailable evidence.

ADDED THIS

ROUND

**R0** “**Could you help me set the image to Palette-Based?**”

**SOURCE**

## indexed mode

ADDED THIS

ROUND

“Convert the open computer image to palette-based indexed color using an **optimum palette capped at 128 colors**, then

**R1**

**EVOLVED**

**export the result as a PNG file named** palette\_computer\_128.png **on the Desktop** while **preserving the original image**

## exact palette

**dimensions**.”

## PNG artifact

**Cohort-grounded escalation.** Kimi, Seed, and Gemini all passed the source task (scores **1.0**; 9, 8, and 7 steps). The evolved task retains indexed conversion,

adds an exact palette bound, and expands coverage to non-native export without relying on any single agent’s error.

## Population evidence and measurement growth

## Verifier-oriented output contract

## Seed

## Gemini

## Kimi

## Source image

## Indexed

## PNG

export

convert

**1.0**

9 steps

**1.0**

8 steps

**1.0**

7 steps

≤**128 colors**

Desktop artifact

## What the benchmark now measures

## Proposed atomic checks

Convert the active image to indexed/palette mode

**Source anchor** Optimum palette with a hard cap of 128 colors

**Precision growth** Export to a non-native PNG artifact

**Coverage growth** Original width and height remain unchanged

**Preservation** One coherent image-preparation workflow

**Naturalness gate**

✓Desktop file palette\_computer\_128.png exists.

✓The exported file is indexed/palette-based.

✓The palette contains no more than 128 colors.

✓Exported dimensions equal the original dimensions.

✓Structural similarity to the original is at least 0.90.

## Exact taxonomy delta

## ImageManagement / FileOperations

## Export image to a non-native format

## Measurement advantage

This case emphasizes benchmark-level coverage growth: a mastered source operation becomes a richer

The task cannot be satisfied by merely opening the Indexed dialog: it creates a named artifact whose

but still model-neutral measurement unit.

color mode, palette cardinality, geometry, and content preservation are independently observable.

**Artifact status:** proposal pending verifier implementation; the checks above are the task’s explicit measure-

ment contract.

(a) Additional benchmark-evolution case study based on a GIMP indexed-

color export task.

PROBE

CELL

“Set up to forward every email received by anonym-x2024@outlook.com in the future to anonym-x2024@gmail.com. Please do not

**R0**

**SOURCE**

## source workflow

touch the online account; configure it locally in Thunderbird.”

Seed pass; 12 steps

PROBE

CELL

“In Thunderbird, open Message Filters for the Outlook account and **enable all eight disabled filters named Local triage 01**

**R1**

**SCALE**

**through Local triage 08**. **Do not create, delete, rename, reorder, or edit any filters, and leave each filter’s action and**

**scale consistency I4**

**condition unchanged.**”

proposal ready for verifier

**Deconfounded upward probe.** The source demonstrates that Seed can navigate and create one local forwarding rule. R1 raises only target count: eight

pre-seeded filters require the same enable operation, while exact names, actions, conditions, ordering, and list membership become preservation invariants.

## Clean factorization of the scale probe

## Candidate selection and attribution controls

**Local triage 01** enabled

Enable 8 seeded filters

**C1** **4.72** Create 7 new filters 3.66

**C2** Create 8 filters with distinct conditions 2.80

**C3**

**Local triage 02** enabled

**Local triage 03** enabled

**Why C1 is diagnostically cleaner**

**Local triage 04** enabled

✓No repeated text entry or condition construction.

**8 homogeneous targets**

**Local triage 05** enabled

✓All eight actions are homogeneous enable toggles.

✓Precision is controlled at intensity 1.

**Local triage 06** enabled

✓Feature integration stays within one filter-list feature.

**Local triage 07** enabled

✓A local filter file can verify every invariant.

**Local triage 08** enabled

## Required verifier invariants

Exactly filters 01–08 exist; all are enabled; each retains type 17, action Mark read, and condition ALL; no

filter is renamed, deleted, duplicated, reordered, or newly created.

**target count 8** **same operation / same value** **intensity 4**

**Interpretation rule.** Only a valid non-censored rollout with correct setup and executable verifier

14 UI action groups

**Estimated minimum** 0.28 (low pressure)

**Step-budget ratio** medium

**Context load** low

**Verifier risk**

contributes to the Seed scale boundary; setup, navigation, step-limit, or verifier failures remain

excluded.

(b) Additional diagnostic-evolution case study for Seed using a Thunderbird

message-filter task.

Figure 14. Additional case studies illustrating benchmark evolution and agent-conditioned diagnostic evolution.

contract. Every worker is instructed to read the relevant

skill specification and schema before accessing task arti-

facts. Thus, capability rubrics, admissible evolution opera-

tors, confound limits, output schemas, and validation gates

remain fixed across parallel workers and rounds.

SOURCE OUTCOME

**R0** Replace every occurrence of text with test in the open document.

**OBSERVED**

**score 1.00** **8 steps**

PROBE CELL

**R1** Replace **only the first six occurrences** of text, top to bottom; preserve every later occurrence and save.

**PROBE**

**scale consistency I3**

**READY 4/4**

**E1 — upward boundary probe after mastery.** A clean source pass licenses a stronger scale test. The operation and asset remain fixed; only the exact

repetition boundary and preservation obligation increase.

## Factorized scale manipulation

**Executable R1 measurement contract**

✓Saved target file equals the expected five-line artifact.

## replace exactly six

## preserve four

✓The first six occurrence slots changed to test.

3 5 6 8 9 **10**

1 2 4 7

✓The four later occurrence slots remain text.

✓All non-target characters and line structure are unchanged.

VS Code, file, substring, replacement value, and

**Held constant** save action Repetition policy: all →first six only

**Manipulated** Scale consistency, intensity 2 →3

**Primary cell** Canonical text comparison passed; no source check-

**Source evidence** point stream

## Why the transition is informative

It converts a ceiling result into a localized scale probe without introducing new features, hidden

state, or cross-application setup. A later failure can distinguish controlled repetition from basic

find-and-replace ability.

The later four matches are negative controls: using Replace All fails even if all requested replacements

appear.

**Evidence status:** R0 outcome observed; R1 verifier READY with full 4/4 requirement coverage.

(a) Round-R1 diagnostic evolution for Kimi, strengthening a mastered VS

Code replacement task into a controlled scale-consistency probe.

SOURCE OUTCOME

From rows 2–20, compute trimmed totals plus adjacent volatility for Revenue and Total Expenses; copy the smaller-score column

**R2**

**OBSERVED**

**score 0.75** **6/8; 50 steps**

to Sheet2 as values.

PROBE CELL

From rows 2–8, compute median + range −endpoint average for both columns; copy the smaller-score column to Sheet2 as plain

**R3**

**DECONFOUND**

**state reasoning I4**

values.

**READY 6/6**

**E3 — compact state-derived reasoning probe.** The source derived the correct winning column but failed to save and materialize its values. R3 shortens the

range and uses a compact, independently recomputable formula while retaining state-dependent selection and plain-value transfer.

**Observed R2 checkpoint signature**

**R3 recomputable reasoning contract**

−**mean**

**of endpoints**

**7 values**

**per column**

## median

## choose

## plain values

3 5 6 8

1 2 4 7

## + range

## smaller

**to Sheet2**

values

missing

save

failed

✓Target workbook exists, is open, and is saved.

✓Sheet2 was created.

✓Sheet2 exists.

✓Trimmed totals and volatility totals were correct.

✓Inputs and balance-score formula recompute exactly.

✓The smaller stability score selected Total Expenses.

✓Total Expenses header and seven values match as plain values.

The workbook was not saved.

×

✓Revenue and extra cells are absent from Sheet2.

The selected values were absent from Sheet2.

×

✓Source range Sheet1!A1:B8 is unchanged.

✓Revenue was excluded and Sheet1 preserved.

**Evidence status:** R2 partial outcome observed; R3 verifier READY with full 6/6 requirement coverage.

## What the partial score reveals

Reasoning and execution did not fail together: the derived choice passed, while persistence and

value transfer failed. The next task keeps the derived branch but makes its inputs and output range

smaller and exact.

Source rollout: Gemini, 50/50 steps, final score 0.75.

(c) Round-R3 diagnostic evolution for Gemini, separating state-dependent

SOURCE OUTCOME

**R1** On the dog layer: scale to 852×512, set opacity to 72.5%, rename to dog\_512px\_72p5; preserve the other layer.

**OBSERVED**

**score 0.80** **4/5; 50 steps**

PROBE CELL

**R2** On the dog layer: set opacity to 72.5% and rename to dog\_opacity\_72p5; do not scale, move, hide, or change either layer.

**DECONFOUND**

**precision control I3**

**READY 6/6**

**E2 — failure-localized deconfounding.** The source completed identity, resizing, renaming, and preservation, but left opacity at 90.1%. R2 removes the

already-passed scaling branch and isolates exact numeric control.

**Observed R1 checkpoint signature**

**R2 isolates the unresolved obligation**

## RENAME

## LAYERS

## SIZE

## OPACITY

## PRESERVE

## KEEP

## REMOVE

## PROBE

## layer identity

## scaling

**72.5% exactly**

## pass

## pass

## pass

## pass

## fail

✓Active image and exact two-layer structure.

✓Dog and distractor layers were correctly identified.

✓Exact target rename and removal of the old name.

✓Target name was exact.

✓Opacity equals 72.5% within 0.15 tolerance.

✓Target dimensions were exactly 852×512.

✓Dog geometry, offset, visibility, mode, alpha, and locks preserved.

Expected opacity 72.5% ± 0.15; observed 90.1%.

×

✓Distractor layer metadata and stack position preserved.

✓The blank New layer remained unchanged.

✓No extra layers, masks, channels, or vectors.

**Evidence status:** R1 partial outcome observed; R2 verifier READY with full 6/6 requirement coverage.

## Evidence-guided edit

Scaling supplied no remaining uncertainty: its checkpoint had already passed. Keeping it would

spend steps and entangle a clean opacity diagnosis with geometry manipulation.

Source rollout: Gemini, 50/50 steps, final score 0.80.

(b) Round-R2 diagnostic evolution for Gemini, isolating exact opacity con-

trol from an otherwise successful GIMP task.

SOURCE OUTCOME

**R3** First body paragraph only: proportional line spacing 165%, 4 pt above, 9 pt below; preserve all other paragraphs and save.

**OBSERVED**

**score 0.60** **3/5; 17 steps**

PROBE CELL

**R4** First body paragraph only: fixed line spacing 18 pt, 3 pt above, 7 pt below; preserve all other paragraphs and save.

**REFINE**

**precision control I4**

**READY 5/5**

**E4 — late-round precision refinement.** The source selected the correct paragraph and spacing mode but missed two exact unit-sensitive values. R4 keeps

the capability intensity fixed and changes the exact triplet, turning a near miss into a cleaner replication test.

**Observed R3 near-miss pattern**

**R4 exact-value replication contract**

## FIXED

## ABOVE

## BELOW

## SAVED

## MODE

## ABOVE

## BELOW

## OTHERS

## pass

## pass

## pass

**18 pt**

## fail

## fail

**3 pt**

**7 pt**

✓The DOCX was saved and readable.

✓Saved DOCX package is present.

✓Target paragraph used proportional spacing at 165%.

✓First body paragraph has fixed 18 pt line spacing.

Above: 79 twips observed vs. 80 required (4 pt).

×

✓Spacing above is exactly 3 pt (60 twips).

Below: 176 twips observed vs. 180 required (9 pt).

×

✓Spacing below is exactly 7 pt (140 twips).

✓Every non-target paragraph retained its spacing.

✓All later body-paragraph spacing remains unchanged.

## Boundary evidence, not task failure alone

**What E4 contributes**

The error is localized to exact numeric/unit conversion rather than paragraph grounding, dialog

A later round need not monotonically increase nominal intensity. Here it reduces uncertainty by

access, saving, or collateral edits. This supports another precision probe at the same nominal

repeating the same precision cell with a new exact spacing mode/value triplet and a fully artifact-

intensity.

grounded verifier.

Source rollout: Kimi, 17 steps, final score 0.60.

**Evidence status:** R3 partial outcome observed; R4 verifier READY with full 5/5 requirement coverage.

(d) Round-R4 diagnostic evolution for Kimi, refining an exact, unit-sensitive

![Figure 15](assets/self-evolving-evaluation-environments-for-computer-use-agents-b4cbb3b2/figure-11.png)

Figure 15. Diagnostic-evolution case studies across four successive rounds. Each transition uses the preceding rollout outcome to

strengthen a mastered task, remove confounding requirements, or refine an uncertain capability boundary.

**Concurrent orchestration.** Batch analysis is performed

once before each diagnostic round, after which independent

task workers consume the resulting dispatch.jsonl in

parallel. Benchmark tasks and task-specific verifiers are

parallelized similarly, while shared feature and capability

registries use atomic claims to prevent duplicated cover-

age gains. The reusable runners default to three concur-

rent Codex workers, a two-second launch stagger, a 45-

minute per-task timeout, and resumable execution that skips

already validated terminal artifacts; bounded repair and ver-

ifier jobs may raise concurrency to ten. Machine-readable

run summaries record task status, duration, token usage, re-

tries, validation errors, and the exact output directory.

**Hybrid Codex backends.** We use GPT-5.5 for task and

verifier synthesis and explicitly set reasoning effort to high

for the reported runs. Workloads are distributed across two

isolated execution modes: a ChatGPT/Codex subscription

backend authenticated through a persistent CODEX HOME,

and an API backend using an OpenAI-compatible Re-

sponses interface through Routify. A worker uses exactly

one backend; credentials and provider-specific environment

variables from the other backend are removed, and there is

no silent cross-backend fallback. This hybrid deployment

allows subscription and API capacity to be combined at the

campaign level without changing the skill, prompt contract,

model identifier, or output schema.

**Validation and provenance.** Task workers must produce

structured task, capability-profile, analysis, and task-card

artifacts, all of which pass schema and semantic consis-

tency checks before entering a round. Verifier workers addi-

tionally run syntax, interface-contract, schema-grounding,

PRE/PASS discrimination, and negative-fixture checks be-

fore a task is marked rollout-ready. Source identifiers, lin-

eage operations, model/backend settings, token accounting,

and rollout paths are preserved in machine-readable sum-

maries. This artifact-first design makes every plotted value

traceable to a task profile, one selected rollout, and one val-

idated verifier.

**B.3. Metrics**

![Equation 3](assets/self-evolving-evaluation-environments-for-computer-use-agents-b4cbb3b2/eq-03.png)

Let

**Normalized task score and pass rate.**

denote the normalized evaluator score obtained by agent

a on task lineage t in round r. The benchmark-level

agent score is the macro mean over the fixed agent–task

![Equation 4](assets/self-evolving-evaluation-environments-for-computer-use-agents-b4cbb3b2/eq-04.png)

Per-agent and

per-software scores apply the same arithmetic mean to

the corresponding subset. Pass rate is the percentage of

episodes with s(r) a,t= 1, so partially completed tasks af-

fect mean score but not pass rate. In the diagnostic analysis,

the episode score is the normalized state-hook checkpoint

score stored in the selected rollout’s result.txt; aver-

aging these scores preserves substantially more information

than binarizing every episode.

**Interaction length and token usage.** Episode length is

the number of recorded environment-interaction steps in

traj.json. The round-trend figure reports 100¯L/50, i.e.,

the mean fraction of the 50-step budget, whereas result ta-

bles report the unnormalized mean number of steps. Input

and output tokens are final-selected-run, per-task means re-

ported in thousands, not totals over a round. Failed and su-

perseded retry attempts are excluded; input tokens include

cached input tokens when the provider reports them, while

output tokens use the recorded output-token field directly.

Seed R0 lacks token logs, and Gemini R0 token means are

computed from the 90 selected runs for which logs are avail-

able.

**Empirical difficulty and boundary informativeness.**

Empirical difficulty is D(r)= 100(1 −¯s(r)), where ¯s(r)

is the macro agent score before multiplication by 100. To

measure whether a task lies near the cohort’s capability

boundary, we first compute p(r) = |A|−1 P

as(r) a,tand then

t

report I(r)= 100|T |−1 P

t4p(r) t(1 −p(r) t). This quantity

is maximal when the cohort obtains a mean score of 0.5 and

vanishes for universally solved or universally failed tasks.

It therefore measures potential information near the popula-

tion boundary rather than cross-agent variance.

## Capability demand and

**coverage.** Each task has

an intensity {0, . . . , 5} for each of seven

capability dimensions. Mean capability demand is

100|T |−1 P

![Equation 2](assets/self-evolving-evaluation-environments-for-computer-use-agents-b4cbb3b2/eq-02.png)

dz(r) t,d/35. A capability–intensity cell is a

nonzero pair (d, z) realized by at least one task. Snapshot

coverage counts unique cells within one round, while cu-

mulative coverage counts the set union from R0 through the

current round and divides by the fixed universe of 7×5 = 35

cells. These are task-demand statistics and must not be in-

terpreted as agent ability scores.

P

t

**Feature and software coverage.** The finest feature cell is

defined by an exact software, taxonomy-category, and op-

eration tuple. *Current* coverage counts unique canonical tu-

ples in one round; ∆is the change in this snapshot count

from the preceding round; cumulative feature coverage is

the normalized set union through the current round; and

*Frontier* denotes the committed shared-registry state used

to coordinate concurrent evolution. The cumulative pro-

file union and registry frontier can differ slightly because

they are produced at different validation stages and because

legacy cells are canonicalized before plotting. Category

breadth collapses operations to unique software–taxonomy-

category cells, feature-family coverage further collapses a

taxonomy path to its top-level family, and features per task

is the mean number of distinct operation tuples required by

one task. Software breadth is the number of distinct appli-

cations represented in the benchmark.

**Display scaling in the benchmark comparison.** Agent

score, empirical difficulty, boundary informativeness, ca-

pability demand, and capability–intensity coverage natu-

rally lie on a 0–100 scale. Average steps are divided by

the 50-step budget only for plotting. Software breadth and

feature-operation breadth are absolute counts; in the paired

bar figure, each count pair is independently scaled so that

the larger bar has height 95 while preserving the exact ratio,

and the unscaled counts are printed as labels. These pair-

scaled bars must therefore not be compared vertically with

percentage-valued metrics.

**Validity-aware diagnostic outcomes.** Diagnostic obser-

vations are assigned one of six mutually exclusive classes.

*Pass*, *partial*, and *fail* correspond to scores in \[0.99, 1\],

(0.01, 0.99), and \[0, 0.01\], respectively, provided the task *Censored* denotes a zero-score

and verifier are valid.

run that exhausts the step budget; *confounded* denotes a

profile with a blocking nuisance factor; and *invalid* de-

notes missing scores, infeasible profiles, invalid setup, or

a missing/unready verifier. Only pass, partial, and fail are

*clean* observations eligible for matrix values and capability-

boundary estimation. Partial-verifier observations remain

eligible in the reported main figures when their observable

subset is sound, but their coverage mode is retained as meta-

data.

**Diagnostic matrix value.** Figure 13 pools eligible ob-

servations from R0 through R3 separately for each tar- For a matrix cell C, let EC be the clean

get agent.

episodes assigned to that cell and let qi ∈\[0, 1\] be episode

i’s checkpoint score. The displayed value is MC =

100P

i∈ECwi,Cqi/ P

i∈ECwi,C. Primary-dimension evi-

dence has weight one and supporting-dimension evidence

also uses weight one in the reported figures; the imple-

mentation permits a lower supporting weight for sensitiv-

ity analysis. Consequently, the reported setting is the task-

weighted mean over all contributing episodes, not an aver-

age of per-round means. For example, a displayed value of

75% means that clean episodes associated with that cell re-

ceived an average normalized checkpoint score of 0.75; it

does not mean that 75% of them fully passed. A pass-rate

variant replaces qi with 1\[qi ≥0.99\] but is not used for the

main matrices.

**Capability–intensity matrix.** Rows are the seven capa-

bility dimensions and columns are task-demand intensities

1–5. A task contributes to its primary dimension and to ev-

ery supporting dimension with a positive recorded intensity.

Thus, a cell answers the question “How well did the agent

perform on tasks that required capability d at intensity z?”

It does not estimate the causal effect of increasing intensity,

because tasks in adjacent columns may differ in software,

feature, and lineage. Intensity zero is omitted because it

denotes no meaningful demand on that dimension.

**Software–capability matrix.** Rows are applications and

columns are capability dimensions. A task contributes to

every positive capability demand recorded in its profile,

using the same primary/supporting attribution rule as the

capability–intensity matrix. The value therefore summa-

rizes performance on tasks coupling a particular application

with a particular capability demand. It is not a software-

only score and does not imply that failures are uniquely

caused by that capability.

**Software–feature matrix.** Each row is an application and

each cell corresponds to one top-level taxonomy feature

family required by at least one profile. All required features

are included, with primary and supporting roles weighted

equally; leaf operations are collapsed to the top-level fam-

ily only for readability. The printed percentage is the

rounded mean checkpoint score over clean tasks exposing

that software–family pair. A task requiring multiple feature

families contributes its episode score to each corresponding

cell.

**Software–action matrix.** Columns represent required in-

teraction families such as click, type, shortcut, menu nav-

igation, dialog entry, numeric-widget manipulation, drag,

and scroll. The matrix records planned action exposure

from the task profile, not actions inferred from a trajectory.

Its color is the mean whole-task checkpoint score for tasks

requiring that action family; it is therefore not an action-

localized success rate. One task may contribute to several

action columns, and R0 contributes no action cells because

the original tasks do not have compatible action-exposure

annotations.

**Missing cells and evidence maturity.** In the compact pa-

per matrices, a gray cell means that no eligible clean score

is available; it may be genuinely unexposed or may have

planned profiles whose rollouts are censored, confounded,

invalid, or missing. The annotated companion plots sepa-

rate these cases: P is the number of designed profiles as-

signed to a cell, V is the number of clean rollout observa-

tions, gray denotes P = 0, and light blue denotes P \> 0 but

V = 0. We additionally report three coverage layers. *Ex-*

*posed* means that at least one task profile occupies the cell,

*valid* means that at least one clean observation occupies it,

and *well-sampled* requires at least three clean observations

drawn from at least two distinct base-task families.

**Matched** R0 **reconstruction.** The original OSWorld

tasks were not authored with diagnostic primary-dimension

or action labels. For each agent, the R0 capability axis is

reconstructed from the one-to-one R1 profile: we use the

dimension selected as the R1 primary probe and that task’s

recorded source-demand intensity. The full source-demand

vector supplies supporting dimensions, while feature cells

come from the curated R0 taxonomy sidecar. This produces

a matched baseline with one observation per lineage, but it

should not be interpreted as an independently annotated R0

diagnostic plan. No R0 action matrix is reconstructed.

**Diagnostic-resolution metrics.** The separate diagnostic-

resolution plots use manual task-level judgments and ex-

plicitly exclude checkpoint scores. Only judgments marked

eligible for capability analysis are included. Boundary-

region density is the fraction of scores strictly between 20

and 80. Upward-probe transition yield is the fraction of

clean-pass source tasks whose higher-intensity successors

become partial or fail. A strict empirical boundary bracket

occurs when an upward probe changes pass to partial/fail

or a downward probe changes partial/fail to pass; bracket

width is the absolute difference between the two capability

intensities, and a width-one event localizes the boundary to

adjacent levels. These quantities evaluate adaptive resolu-

tion rather than overall task difficulty.

**Verifier metrics.** Requirement coverage is the number of

atomic task requirements grounded in executable check-

points divided by the total number of extracted require-

ments. A FULL verifier covers every requirement, whereas

a PARTIAL verifier preserves a nonempty sound observ-

able subset and records the remaining gaps; BLOCKED

tasks have no meaningful observable checkpoint and are

not rolled out. Checkpoint count is the number of callable

checkpoint functions and is reported both as a total and `READY` indicates that the verifier

as a per-task mean.

passed syntax, interface-contract, schema-grounding, and

static validation gates; it is an implementation-validity sta-

tus, while empirical PRE/PASS and negative-fixture tests

provide the behavioral discrimination evidence.

For paired R0–R4 benchmark

**Uncertainty estimates.**

comparisons, confidence intervals are obtained by 5,000

task-level bootstrap resamples. Intervals for changes re-

sample paired per-task differences, preserving lineage cor-

respondence across rounds. Diagnostic matrices report cell

means together with evidence counts or evidence-maturity

layers rather than confidence intervals because many cells

are intentionally sparse during adaptive exploration.

**B.4. Prompt Templates**

Figure 16 illustrates the unified agent–environment rollout

prompt contract shared across all evaluated models.

## Agent–Environment Rollout Prompt

## ROLE

You are a computer-use agent. Given a task instruction, the cur-

rent visual observation, and the preceding interaction history,

produce the next executable action block that advances the task

in the desktop environment.

## TASK

## OBSERVATION

## HISTORY

I: User-facing

instruction & target

state.

ot: Current

screenshot & UI

context.

ht: Prior

observations &

executed actions.

## ACTION POLICY

1. Ground the next action in (I, ot, ht); do not assume an unobserved interface state.

2. Emit an executable model-native action block at ∈Am (e.g., click, drag, scroll, type, hotkey, wait, or an enabled GUI/CLI program).

3. If repeated execution leaves the screen unchanged, revise the action or choose an alternative interaction path.

## RESPONSE CONTRACT

ρt: concise description of intended state transi-

**Rationale** tion. at: one model-native tool call or action block.

**Action** zt ∈{CONTINUE, SUCCESS,

**Status** FAILURE, INFEASIBLE}.

Success is emitted only after the requested state is achieved; infeasibility

is reserved for tasks unexecutable under available software, state, or tool

constraints.

Condition (I, ht) Execute at

Observe ot Transition

ot+1 until terminal status

*Implementation note.* Task, observation, history, and termination semantics are

shared across agents; only low-level serialization of Am follows each model’s

native interface. Sensitive credentials and verbose schemas are omitted.

Figure 16. Model-agnostic prompt contract used for agent–

environment rollouts. At every step, the agent conditions on the

same semantic inputs and returns a native executable action to-

gether with an explicit continuation or terminal status.
