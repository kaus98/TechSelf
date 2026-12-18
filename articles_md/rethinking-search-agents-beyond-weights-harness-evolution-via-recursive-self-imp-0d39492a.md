---
title: "Rethinking Search Agents Beyond Weights: Harness Evolution via Recursive Self-Improvement"
source: "Hugging Face Daily & Monthly Papers"
source_id: "huggingface-papers"
category: "paper"
url: "https://arxiv.org/pdf/2612.15230"
author: ""
published: "2026"
fetched_at: "2026-12-17T10:18:38+00:00"
tags: []
---

# Rethinking Search Agents Beyond Weights: Harness Evolution via Recursive Self-Improvement

_Original: https://arxiv.org/pdf/2612.15230_

**Xikai Liu**∗,§, **Chunyang Li**∗,§, **Yingxin Li**∗, **Kaiyu Jiang**†, **Bin Wen**‡, **Tingting Gao**

KlingAI Research

A search agent’s open-web capabilities depend not only on model weights but also on its harness, motivating test-time Harness Recursive Self-Improvement (Harness RSI). However, applying existing methods to open-web search presents challenges in verification, attribution, and editing: silent retrieval failures and noisy judge scores undermine verification, coupled layers without a causal ordering complicate failure attribution, and long, noisy execution trajectories make edit effects difficult to predict. We introduce SearchEvo, comprising two components: (1) a seven-layer decomposition that separates three *Locked Evaluation Layers* (sandbox, zero-cache gateway, and judge) from four causally ordered *Evolvable Execution Layers* (retrieval tools, evidence memory, loop control, and research planning); and (2) an evolution loop restricted to practice tasks that performs bottom-up diagnosis from judge-independent execution signals, applies ledger-guided single-layer edits, and filters candidates via a three-state acceptance gate. We evaluate SearchEvo on DRACO, ResearchRubrics, BrowseComp, and WideSearch using frozen DeepSeek-V4.1-Flash-1017, Qwen3.8-27B, and Qwen3.5-9B backbones. SearchEvo outperforms six external harnesses across model scales, improving DRACO scores by **up to 10**.1 **points** over the strongest external baseline, reducing tool calls by a factor of **up to** 6.9, and lowering end-to-end cost by **up to 57%**. Under uncapped evolution, DeepSeek-V4.1-Flash-1017 reaches **82**.4 on ResearchRubrics and **88**.**3%** accuracy on the full BrowseComp benchmark. These gains also generalize to unseen tasks. Harnesses evolved solely on the DRACO practice set transfer unchanged to ResearchRubrics, yielding zero-shot gains of **up to 15**.9 **points**.

## a

## SEARCHEVO: FRAMEWORK OVERVIEW

## 01 SEARCH AGENT

## 02 EVOLUTION LOOP

**25% practice split**

**Diagnose** 1

**Edit** 2 Bottom-up: L4!L1

## Frozen Backbone

One primary layer

## Behavioral

## signals

## Evolvable Harness

H = (L1; L2; L3; L4)

## Research Planning

L1

**Evolution Ledger** L

## Loop Control

L2

Edit flow

## Candidate

## Evidence Memory

## harness H′

L3

**Run** 3

**Gate** 4 Evaluate under M

Accept · Reject · Invalidate

## Retrieval Tools

L4

**Final** H¤ **NO TEST FEEDBACK**

**Locked Evaluation** M

**03**

## Gateway Judge

## Sandbox

## SEALED BLIND TEST

**75% held-out tasks**

## c

## PERFORMANCE & EFFICIENCY ACROSS MODEL SCALES

## Better

**3.7× fewer calls · +5.6 pt**

80

**6.1× fewer calls · +7.7 pt**

## SearchEvo · DS

DSH MiroFlow

80

Claude Code

Pi

Claude Code

**SearchEvo · 27B**

DSH

70

Agents-A1 Pi

Agents-A1

**+7.8 pt**

Codex

70

Codex

Agents-A1 MiroFlow DSH

Codex

6 ext. harnesses (27B)

Pi

60

MiroFlow

60

**SearchEvo · 9B**

**1.8× fewer calls · +6.6 pt**

Claude Code

**4.5× fewer calls · +14.6 pt**

50

Pi Claude Codex

50

A1 DSH

**6.9× fewer calls · +20.1 pt**

Pi · DSH

## Color/Shape: Model  ·  Points: Harnesses

40

## Color/Shape: Model  ·  Points: Harnesses

40

Claude MiroFlow

DeepSeek-V4.1-Flash-1017 Qwen3.5-9B

MiroFlow

DeepSeek-V4.1-Flash-1017 Qwen3.5-9B Qwen3.8-27B

A1

Codex

Qwen3.8-27B

## SearchEvo (Ours)

## Cheaper

30

**Avg. Tool Calls per Task  (log scale, lower = cheaper)**

**Avg. Tool Calls per Task  (log scale, lower = cheaper)**

## b External SOTA

**SEARCHEVO WITH DEEPSEEK-V4.1-FLASH-1017 VS. FRONTIER MODELS**

## Ours

## ResearchRubrics

## DRACO

## BrowseComp

## WideSearch

Opus-5 Judge

Opus-5 Judge

## Uncapped Evolution

**82.4**

**92.1**

**84.0**

**90.7**

**81.0**

**79.9**

**81.7** **80.8**

**88.3** **87.4**

**86.4**

**79.0**

**84.9**

**84.4**

**74.2**

**83.6**

**72.9**

**74.8**

**82.3**

**81.0**

**ResearchRubrics/DRACO: Opus­5–judged scores from the ERNIE 5.5 and LongCat 2.5 reports  ∙  BrowseComp/WideSearch: official scores**

d **Qwen3.8-27B** **DeepSeek-V4.1-Flash-1017**

## HARNESS PERFORMANCE ACROSS MODEL SCALES

## DRACO

## DRACO

## ResearchRubrics

In-Domain (Held-Out)

Out-of-Domain

**+12.6 pt**

**+10.3 pt**

**+11.0 pt**

**+11.6 pt**

**+10.6 pt**

**+13.3 pt**

**74.6**

**77.7**

**77.2**

★

**70.5**

**74.1**

**72.7**

**68.3** **68.1** **67.6**

**72.0**

**72.1** **72.0** **71.9** **71.8** **70.9**

**71.2**

**71.0**

**70.9**

**70.6**

★

**65.4** **65.3**

**67.4**

**62.0**

**66.2**

**63.5**

**57.2**

**61.1**

**DS­V4.1**

**DS­V4.1**

**DS­V4.1**

**DS­V4.1**

**DS­V4.1**

**DS­V4.1**

**DS­V4.1**

**DS­V4.1**

**DS­V4.1**

**DS­V4.1**

**DS­V4.1**

**DS­V4.1**

**DS­V4.1**

**DS­V4.1**

**Qwen3.8**

**Qwen3.8**

**Qwen3.8**

**Qwen3.8**

## Flash

## Flash

## Flash

## Flash

## Flash

## Flash

## Flash

## Flash

## Flash

## Flash

## Flash

## Flash

## Flash

## Flash

**DeepSeek-V4.1-Flash-1017 judge across all harnesses and model scales**

**Figure 1 Overview of SearchEvo and its empirical results. (a)** Practice-only layered evolution with sealed blind testing. **(b)** Uncapped frontier comparison against comparable-scale models. **(c)** WideSearch score and tool-call efficiency across three model scales. **(d)** Controlled comparison vs. six external harnesses, where evolved 27B surpasses all 552B baselines.

§This work was conducted during the authors’ internship at KlingAI. ∗Equal contribution. †Project leader. ‡Corresponding author (wenbin@kling.ai).

## 1 Introduction

Recently, large language models (LLMs) have evolved from conversational systems into search agents that autonomously retrieve, verify, and synthesize information on the open web \[12, 17, 32, 37, 49\]. Because the required information is scattered across heterogeneous sources, an agent typically needs to perform multiple rounds of search–read–verify interactions to gather sufficient evidence before producing a factual answer or a research report \[8, 20, 26, 30, 31, 50\]. Since the final output rests entirely on the evidence accumulated along the trajectory, how search is planned, when it terminates, how evidence is managed, and how web content is extracted directly govern output quality.

A search agent’s capability is not determined by model weights alone, but depends equally on its surrounding harness. A harness is the runtime framework that surrounds the model, comprising prompts, tool interfaces, context management, runtime control, and so on. In multi-turn search tasks, each reasoning step of the model is conditioned on the context that the harness supplies. Therefore, even with identical models, different harnesses lead to different evidence-acquisition trajectories and yield markedly different outputs. Recent studies consistently show that varying the harness alone can substantially alter agent performance \[13, 36, 38, 47\]. For example, changing only the retrieval interface on BrowseComp-Plus shifts accuracy by over 14 percentage points \[5\], and modifying context management on SWE-bench raises mean pass rates from 28% to 49% \[16\]. These findings confirm that the harness is likewise a primary determinant of agent capability.

Existing harnesses, however, are built largely through manual design and empirical tuning, which is costly and transfers poorly across different models. Recent work has therefore proposed **harness recursive self-** **improvement (Harness RSI)**—a test-time closed loop in which an LLM-based *optimizer* diagnoses failures from execution trajectories and evaluation feedback, then rewrites the harness while keeping model weights fixed. Each revised harness serves as the starting point for the next iteration, enabling iterative improvement without human intervention. The scope of optimization in this area continues to expand. Early methods iterate on prompts and textual memory using execution feedback \[1, 14, 23, 27, 39\]. Subsequent work modifies workflows, changing how task steps are organized and connected \[10, 45\]. The most recent methods extend this scope to allow the optimizer to revise mechanisms such as tool use, context management, and termination logic \[15, 18, 33, 35, 43, 44, 46\]. Despite these differences, all of these methods follow the same loop with three stages: *verify* whether an edit yields a genuine performance gain, *attribute* failures to the relevant harness components, and *edit* those components accordingly.

Harness RSI has been validated primarily on tasks with deterministic verifiers, including coding, mathematical reasoning, and classification \[10, 15, 18, 43, 45\]. Yet it often fails to deliver stable gains in open-web search, where such feedback is unavailable. Our systematic analysis of search harnesses’ execution pipelines and evaluation signals reveals failures across all three stages of the loop: *verify*, *attribute*, and *edit*.

Specifically, our preliminary analysis identifies three failure modes in search tasks. (i) *Verify* fails: distorted feedback obscures the effect of an edit. For example, silent retrieval faults and noisy LLM judges \[48\] introduce score variation unrelated to harness changes, making it difficult to distinguish genuine gains from noise. (ii) *Attribute* fails: observable symptoms do not uniquely identify their causes. Sequential dependencies across retrieval, extraction, context management, and budget control allow distinct faults to produce similar symptoms, while module-based partitions provide no causal ordering to guide diagnosis. (iii) *Edit* fails: the effects of modifications are difficult to predict. Long, low-signal trajectories and capacity-dependent responses make seemingly beneficial changes unreliable, requiring isolated execution to establish each edit’s actual contribution.

To address the failures of these three stages, we propose **SearchEvo** (Section 4), a test-time harness recursive self-improvement framework for open-web search. Keeping model weights strictly frozen, SearchEvo comprises two parts. (i) *Seven-layer harness breakdown.* SearchEvo separates four *Evolvable Execution Layers* governing search behavior from three *Locked Evaluation Layers* safeguarding evaluation integrity. Ordered along upward evidence flow from bottom (L4) to top (L1), where lower-layer defects propagate upward, the Evolvable Execution Layers progress from *Retrieval Tools* (L4) for tool schemas, web search, and page extraction, to *Evidence Memory* (L3) for external notes and context compaction, *Loop Control* (L2) for hard budgets, output recovery, and multi-pass loops, and *Research Planning* (L1) for multi-stage workflows and system instructions. Beneath them, the Locked Evaluation Layers form a fixed floor beyond the optimizer’s reach: a container *Sandbox* blocking direct public internet access, a proxy *Gateway* enforcing anti-leakage blocklists,

disabled cross-run caching, and error logging, and a version-pinned *Judge* assigning zero to missing, empty, or timed-out outputs. (ii) *Evolution loop.* The outer optimizer Evolver runs the Diagnose–Edit–Run–Gate loop exclusively on the 25% practice split, reserving the remaining 75% for final isolated blind evaluation. The system combines judge-independent behavioral signals with evaluation scores to diagnose failures from the bottom up. Guided by the evolution ledger, it proposes general-purpose edits focused on a single primary layer, specifies the expected gains in advance, and evaluates each candidate on the practice set. A three-state gate accepts effective updates (Accept), rolls back ineffective edits (Reject), or invalidates runs affected by infrastructure faults for repair and re-evaluation (Invalidate). All outcomes are recorded in the ledger.

We evaluate SearchEvo on three frozen backbones (DeepSeek-V4.1-Flash-1017 at 552B, Qwen3.8-27B, and Qwen3.5-9B) across four open-web benchmarks covering report generation (DRACO, ResearchRubrics) and verifiable answer synthesis (BrowseComp, WideSearch). Across every model scale and benchmark, SearchEvo outperforms six open-source external harnesses, leading the strongest baseline by **up to 10**.1 **points** on report generation, **17**.0 **percentage points** on BrowseComp100, and 6.6 **Item F1 points** on WideSearch. Notably, evolved Qwen3.8-27B (**74**.**12** DRACO, **70**.**51** ResearchRubrics) surpasses all six external harnesses paired with the 552B backbone. Harnesses evolved solely on the 25-task DRACO practice split yield monotonic blindtest gains of **up to 15**.9 **points** on both held-out DRACO and unseen ResearchRubrics without modification. Under uncapped evolution, DeepSeek-V4.1-Flash-1017 with SearchEvo reaches **82**.4 on ResearchRubrics and **86**.4 on DRACO (Opus 5 judge), **88**.**3%** accuracy on full BrowseComp, and **81**.**7%** Item F1 on WideSearch without further modification (**82**.**5%** after task-specific evolution). Crucially, these gains come with higher execution efficiency: SearchEvo reduces tool calls by **up to** 6.9×, cuts duplicate page fetches by **up to 88%**, raises fetch-to-citation conversion by **up to** 8.1×, and lowers WideSearch end-to-end cost by **57%**.

Our main contributions are as follows:

## Summary of Contributions

1. We identify why existing Harness RSI methods fail to carry over to open-web search. Their loop presupposes deterministic execution feedback, whereas silent failures, component coupling, and long-horizon noise in search tasks cause the verify, attribute, and edit stages to fail simultaneously. 2. We propose SearchEvo, which is, to the best of our knowledge, the first test-time harness recursive self-improvement framework for open-web search. It separates three fixed *Locked Evaluation Layers* from four *Evolvable Execution Layers* ordered along upward evidence flow across Retrieval Tools, Evidence Memory, Loop Control, and Research Planning, keeping evaluation signals trustworthy while allowing failures to be localized bottom-up. Driven by Evolver on a practice set, its Diagnose– Edit–Run–Gate loop pairs constrained single-layer edits with a three-state verification gate, an evolution ledger, and escalation to executable loop control, making every edit testable and traceable. 3. We validate SearchEvo on frozen models at three scales and on four search benchmarks. At every scale it surpasses six existing harnesses (by **up to 10**.1 **points** on report generation and **17**.0 **pp** on BrowseComp100) while reducing tool calls by **up to** 6.9× and end-to-end cost by **up to 57%**; it evolves autonomously from a minimal seed harness, enabling a **27**B model to surpass a **552**B model paired with existing harnesses; and the evolved harnesses transfer unchanged to unseen benchmarks with **up to 15**.9**-point** zero-shot gains while reaching **82**.4 on ResearchRubrics and **88**.**3%** on full BrowseComp under uncapped evolution.

## 2 Related Work

**Agentic Web Search and Deep Research.** Agentic web search integrates retrieval into an iterative decisionmaking process, allowing language models to formulate queries, inspect webpages, and refine subsequent actions based on accumulated evidence. ReAct \[37\] interleaves reasoning with tool use, establishing a widely adopted paradigm for interactive information gathering. Deep research extends this process to longer-horizon tasks that require decomposing broad questions, reconciling information across sources, and synthesizing evidence into coherent, citation-supported reports.

Existing approaches improve these capabilities through model training and system design. Training-based methods develop search and reasoning policies from interaction trajectories and task feedback. Search-R1 \[12\]

**01** **02** **03**

## VERIFY FAILURE

## ATTRIBUTE FAILURE

## Silent Failure,

## Different Causes,

**The Same Symptom.**

**Unreliable Feedback.**

LLM  fμ

Tool timeout

1

## !

silent drop · no error

Truncated extraction

2

## Search outage

## Parametric fallback

Compaction loss

3

## Batch completed

Missing hard brakes

4

No exception · noisy LLM judge scores answer

4 causes  ·  1 symptom

**Optimizer can't tell: real gain or noise?**

## Symptom alone: which layer broke?

Risks

Risks

## Wrong rollback

## Prompt gets patched

## Shortcut learning

## EDIT FAILURE

## Intuitive Edits,

**Uncertain Gains.**

zero gain

Force a length floor ¡1:36

Cut call budget ¡3:50

## Long search,

Add cite & anti-repeat rules ¡0:06 ¢ cite" layout#

## poor answer

Compress prompt ¡3:33

## Prompt fix: search first

+8:02

Same-weight locked runs  ·  score change (points)

## Heuristic edits: gains unpredictable

Risks

## Wasted compute

## Score regresses

## Real fault untouched

**Figure 2 Three failure modes of Harness RSI in open-world web search.** Transplanting code-centric Harness RSI loops directly to open-web search breaks all three optimization stages simultaneously: **(01) Verify failure:** silent retrieval outages trigger parametric-memory fallback without raising runtime exceptions while noisy LLM judges perturb scores; **(02) Attribute failure:** sequential coupling across tools, extraction, compaction, and loop control collapses four distinct faults into the same observable symptom; and **(03) Edit failure:** under locked same-weight evaluations, intuitive heuristic modifications frequently regress or cancel out, whereas a targeted four-line search-first contract fix yields +8.02 pt.

explores reinforcement learning for reasoning with search engines, while DeepResearcher \[49\], WebDancer \[32\], and WebSailor \[17\] investigate training strategies for multi-step web exploration and research. System-oriented approaches instead focus on organizing tools and managing information during execution. MiroFlow \[21, 28\] and Agents-A1 \[3\] combine search, webpage processing, and multi-step execution to support complex research tasks. Related work on long-horizon context management \[38\] examines how to retain useful evidence while controlling the growth of interaction histories. Together, these efforts address both the acquisition of relevant information and its effective use in subsequent reasoning and synthesis.

**Harness-Level Recursive Self-Improvement.** Early studies, such as ADAS \[10\] and AFlow \[45\], formulate agent architecture and workflow design as automated search problems, while STOP \[41\], SICA \[25\], DGM \[43\], and Hyperagents \[44\] further explore recursive self-improvement through modifications to agents’ own implementations and even their improvement mechanisms. Recent research has shifted toward more general harness evolution: Meta-Harness \[15\] and RHO \[24\] leverage historical execution traces to guide iterative optimization; AHE \[18\], RiseHarness \[29\], and HarnessEvolve \[11\] exploit runtime observability and trajectory analysis for targeted refinement; and HarnessBank \[19\], HarnessLens \[34\], and RRSI \[33\] focus on the effective validation and reliable selection of candidate modifications. In information-seeking tasks, MemEvolve \[42\], HarnessX \[4\], LiteEvo \[6\], and MULTILOOP \[9\] have also explored the automated evolution of memory mechanisms, harness components, and multi-agent architectures. However, open-web search is characterized by environmental non-stationarity, silent execution failures, and difficulty in verifying intermediate outcomes. The implications of these characteristics for harness self-improvement remain insufficiently investigated.

## 3 Preliminary Analysis

Before introducing SearchEvo in Section 4, we examine why existing Harness RSI loops—effective on coding, mathematical reasoning, and classification tasks equipped with deterministic verifiers—fail to deliver reliable gains when transplanted directly to open-world web search. Every Harness RSI iteration cycles through three stages: *verify* (deciding whether an edit truly improved performance), *attribute* (localizing the faulty harness component), and *edit* (proposing the next modification). Auditing the execution pipeline and evaluation signals of search harnesses reveals that the absence of deterministic execution feedback breaks all three stages simultaneously (Figure 2), motivating each architectural component of our framework.

**Verify failure: distorted feedback signals.** The verify stage requires that the evaluation score faithfully

reflect the effect of an edit. In search tasks, however, scores are perturbed by factors unrelated to the harness edit, and these perturbations are often not accompanied by any explicit error. For example, when a retrieval tool fails, the model may fall back on parametric knowledge and continue to answer; the run completes normally and the fault goes unnoticed. Likewise, open-ended reports are scored by LLM judges \[48\], and the same report may receive different scores from different judges, or even from the same judge across repeated evaluations. Consequently, the optimizer can hardly distinguish genuine performance gains from environmental fluctuation: it may roll back effective edits and retain ineffective ones.

**Attribute failure: symptoms do not identify causes.** The attribute stage requires that a failure be localized to a specific harness component. In search tasks, however, a trajectory passes successively through tool invocation, web-page extraction, context management, and budget control. These components are coupled in sequence, and faults in different components often manifest as the same symptom. For example, the observation that an agent “searches for a long time yet fails to deliver a high-quality answer” may stem from tool timeouts or empty returns, from page content truncated during extraction, or from context compaction that discards early evidence and triggers repeated retrieval. Even when existing methods partition the harness into components such as prompts, tools, and memory, the partition merely enumerates software modules in parallel; the components carry no temporal or causal order and therefore give no indication of where diagnosis should begin. Consequently, the optimizer can only choose what to modify freely on the basis of final scores and full trajectories; it frequently modifies several components within a single iteration, or repeatedly modifies components unrelated to the actual fault.

**Edit failure: unpredictable effects of edits.** The edit stage requires that a proposed edit deliver its expected benefit. In search tasks, however, trajectories are long and have a low signal-to-noise ratio, so intuitive edits are often ineffective or even counterproductive. For example, enlarging the context window would intuitively retain more web content and thus reduce evidence loss; in practice, the added capacity is mostly occupied by low-signal web text, the retention of key evidence does not improve, and scores remain almost unchanged. Similarly, batched parallel retrieval would intuitively broaden information coverage; in practice, the multiplied results must all be read and filtered by the model, so cost grows severalfold while useful evidence does not grow in proportion. As a further example, adding a self-check pass would intuitively fill in omissions. This indeed helps small models with limited single-pass capacity, but larger models already produce fairly complete results in a single pass, and the additional rewriting pass introduces redundancy and drifts from the original content, which degrades performance. Consequently, the optimizer can hardly infer the benefit of an edit in advance and must test it by actual execution; and if an iteration modifies several places at once, the source of any score change cannot be determined.

## 4 Method: SearchEvo

To address the three failures identified in Section 3, we present a test-time harness evolution framework called **SearchEvo**. SearchEvo keeps the parameters θ of the agent’s backbone LLM fθ strictly frozen and decouples a search harness into two parts, as illustrated in Figure 3: four *Evolvable Execution Layers* H = (L1, L2, L3, L4) that govern search behavior, and three *Locked Evaluation Layers* M that govern evaluation integrity. We partition open-world search tasks into a compact practice set Devo covering 25% of the tasks and a sealed blind test set Dtest covering the remaining 75%. Running a harness across Devo produces a rollout batch T of execution trajectories and a mean score Jevo.

Built on this seven-layer design in Section 4.1, SearchEvo initializes the *incumbent* harness to the seed H∗←H0, and runs a four-step evolution loop strictly on Devo for budget T, detailed in Section 4.2. Each iteration *Diagnoses* the lowest failing layer bottom-up from behavioral telemetry, *Edits* that target layer using history from a persistent *evolution ledger* L, *Runs* the candidate under M, and *Gates* it with a three-state verdict before logging the outcome. Once evolution finishes, only the final incumbent H∗is evaluated once on Dtest, with no test feedback ever crossing back.

### 4.1 Seven-Layer Harness Breakdown

To keep failures traceable to a single component while preventing evaluation noise from misleading optimization, SearchEvo physically separates the Evolvable Execution Layers H from the Locked Evaluation Layers M.

**01** **02** **03**

## SEVEN-LAYER HARNESS BLIND TEST

## SEARCHEVO EVOLUTION LOOP

Iterative Evolution Loop  (t = 1; …; T)   ¢   Initial Incumbent  H¤Ã H0

Frozen Backbone LLM  fμ¢   Weights  μ  Frozen

## Diagnose

## 1 EVOLVER

H = (L1; L2; L3; L4) **EVOLVABLE EXECUTION LAYERS**

Bottom-up layer audit once  M  is clean

Seed  H0

## Research Planning

L1

L4 L3 L2 L1

Workflows, quality & tool-use rules

H¤Ã H0

Inspect signals  Á(T¤),  scores & digests

## Loop Control

L2

Hard budgets, recovery & multi-pass

## Evidence Memory

L3

Next iter  (H¤; T¤)

URL-linked notes & compaction

## Retrieval Tools

L4

Schemas, search & page extraction

t; H ¤ ) 3 4 G(H0 **LOCKED**  M

## Gate & Escalate

Paired task-by-task gate & stall check

**LOCKED EVALUATION LAYERS** *Immutable* M

## Reject Accept

## Invalidate

H¤Ã H0 Keep  H¤ Repair  M t

## Judge

## Gateway

## Sandbox

Stall  cstall  ̧ ¿stall  on  L1; L3 )  Escalate  L2

Pinned · miss = 0

Zero-cache proxy

No direct web

Practice Set  Devo (25%)

## Targeted Edit

## 2 EVOLVER

Constrained single-layer modification

Target  \`¤

t= Edit(H ¤ ; \` ¤ ; Á(T ¤ ); L) H0

**75% HELD OUT** Dtest

Final  H¤

2  Single primary layer  \`¤  (general edit)

## Sealed Blind Test

2  Pre-state behavioral & score gains

Evaluate final  H¤  once

History

under locked  M  (Jtest)

Candidate  H0 t

## Evolution

Log Ledger  L

## Practice Rollout

## NO FEEDBACK

T0 t; Jevo

Sandboxed rollout batch on practice set

Run(M; H0 t; fμ; Devo)

No test trajectories or

scores ever cross back

Run  H0 t  across 25% practice set  Devo

Invalidate: re-run

Extract signals  Á(T0 t)  & mean score  Jevo

## ZERO LEAK

**Figure 3 SearchEvo framework. (01)** Around frozen backbone fθ, the harness separates four Evolvable Execution Layers H = (L1 Research Planning, L2 Loop Control, L3 Evidence Memory, L4 Retrieval Tools) ordered along upward evidence flow (L4 →L1) from three immutable Locked Evaluation Layers M = (Sandbox, Gateway, Judge). **(02)** Strictly on the practice set Devo (25%), Evolver diagnoses the lowest failing layer bottom-up (L4 →L1) from behavioral signals ϕ(T∗) and proposes a constrained single-layer edit guided by ledger L; each candidate then runs under M and passes a three-state verification gate (Accept/Reject/Invalidate), logging outcomes to L and escalating prompt-layer stalls to L2. **(03)** Only the final incumbent H∗crosses the zero-leak barrier for one-shot evaluation on the sealed blind test set Dtest (75%), with no test feedback crossing back.

**Evolvable Execution Layers** H = (L1, L2, L3, L4). The optimizer acts over four hierarchically stacked, role-separated layers, indexed top-to-bottom in Figure 3 with L1 at the top and L4 at the bottom. Evidence flows in the opposite direction from L4 upward to L1. This matters for diagnosis: a defect in a lower layer propagates upward and degrades higher layers, whereas an upper layer defect does not break lower-layer evidence acquisition. We therefore describe the layers in the order of evidence flow.

1. L4 **Retrieval Tools:** Controls how the agent accesses and filters web content. The optimizer can adjust which tools are exposed, how tool descriptions and parameter schemas are written, and how tool formats and malformed arguments are handled. It can also change how searches and page fetches run through batching, parallelism, and deduplication, as well as how fetched pages are processed afterward through length limits, content extraction, and error fallbacks.

2. L3 **Evidence Memory:** Governs how acquired evidence survives long trajectories under finite context limits. To support persistent external memory, the optimizer can adjust note storage and reading interfaces along with how notes are structured and linked to source URLs. To keep context clean and stable, it can also remove unused default instructions, tune effective context windows and automatic compaction thresholds, and shape summary handoffs across context resets.

3. L2 **Loop Control:** Controls execution flow, resource limits, and recovery behavior. The optimizer can modify how research budgets are counted and reported, along with hard limits on tool calls and wall-clock time. It can also adjust how final outputs are captured, cleaned, and checked for completeness, whether incomplete runs automatically resume, and whether single-pass runs expand into multi-pass loops with safety checks and rollback rules.

4. L1 **Research Planning:** Controls high-level task organization, writing quality, and session behavior through system instructions. The optimizer can adjust multi-stage research workflows, task breakdown, and pacing, along with standards for analysis depth, citations, and output formatting. It can also refine rules for when the agent must call tools instead of ending early, guidelines on tool usage, overall prompt length, and runtime fields injected into the prompt.

**Locked Evaluation Layers** M. Beneath H, the bottom three layers form a fixed evaluation floor that the

optimizer cannot modify. The **Sandbox** isolates each task in a fresh container with direct public internet access disabled, ensuring every web request goes through audited tools rather than shell bypasses. The **Gateway** proxies all search and page-fetch traffic to enforce anti-leakage blocklists, disable cross-run caching and log upstream errors. Finally, the **Judge** uses a version-pinned evaluator. Missing, empty, or timed-out outputs receive a score of zero, so failed runs remain in the evaluation rather than being excluded from the average score.

### 4.2 The SearchEvo Evolution Loop

In SearchEvo, harness evolution is driven by Evolver, an outer LLM optimizer **Bottom-Up Diagnosis.** distinct from the frozen search backbone fθ and restricted to Devo. After each rollout batch T∗, SearchEvo provides Evolver with the current incumbent H∗, the evolution ledger L, and a compact diagnostic profile comprising judge-independent behavioral signals ϕ(T∗), per-task grading results, and brief digests of failed or low-scoring trajectories.

Once the verification gate confirms that the Locked Evaluation Layers M are free of infrastructure failures, Evolver reviews this diagnostic profile bottom-up across L4 →L3 →L2 →L1 and selects the lowest layer showing clear evidence of failure as the primary bottleneck ℓ∗∈{L4, L3, L2, L1}. Working upward ensures that retrieval defects, memory loss, and unbounded loops are fixed before high-level planning prompts are rewritten.

**Targeted Layer Editing.** Given the target layer ℓ∗, Evolver draws on recurring failure patterns across weak tasks and prior outcomes in L to generate a single candidate harness H′ t= Edit(H∗, ℓ∗, ϕ(T ∗), L). Three constraints keep each edit clean and general. (i) Each edit focuses on one primary layer ℓ∗, allowing only small interface updates in an adjacent layer when needed to keep neighboring layers aligned. (ii) Before running H′ t, Evolver writes down which behavioral signal and evaluation metric should improve, rather than justifying edits only after seeing the score. (iii) Every edit must stay general-purpose, avoiding benchmark names, topics from Devo, or specific examples.

SearchEvo then evaluates H′ ton Devounder M, comparing the resulting **Verification and Escalation.** rollout batch T′ tand mean score Jevo(H′ t) task by task against H∗to assign one of three verdicts:

![Equation 1](assets/rethinking-search-agents-beyond-weights-harness-evolution-via-recursive-self-imp-0d39492a/eq-01.png)

if an infrastructure fault or widespread missingness occurs under M, Invalidate,

if operational safety checks pass and H′ tyields a clear score gain Accept, or holds score while confirming the anticipated improvements,

otherwise. Reject,

An Invalidate verdict discards the run so M can be repaired and re-evaluated without penalizing H′ t, an Accept verdict promotes H′ tto the new incumbent H∗, and a Reject verdict rolls back to H∗. Every outcome (H′ t, ℓ∗, ϕ(T ′ t), Jevo(H′ t), vt) is logged to L for subsequent iterations. To escape single-pass prompt plateaus, SearchEvo tracks consecutive rejections on L1 and L3 with a stall counter cstall. Once cstall reaches a stall limit τstall, the next iteration escalates to executable code in L2 Loop Control, such as adding a bounded multi-pass verification loop, and resets cstall ←0 upon any acceptance.

## 5 Experiments

### 5.1 Experimental Setup

We evaluate SearchEvo on three backbone LLMs across three parameter scales: **Backbone Models.** DeepSeek-V4.1-Flash-1017 (552B MoE backbone) at the frontier scale, Qwen3.8-27B at the mid-size scale, and Qwen3.5-9B at the compact scale. Model weights remain strictly frozen throughout evolution and evaluation.

**Benchmarks.** We evaluate on four open-web benchmarks organized into two task types according to the form of their expected outputs: *open-ended report generation* and *verifiable answer generation*. In openended report generation, agents synthesize long-form, citation-grounded research reports. Because no unique

reference response exists, performance is assessed using continuous, multidimensional rubrics covering factual accuracy, analytical depth, presentation quality, and citation quality. In verifiable answer generation, agents produce either a concise answer or a complete structured table against a defined ground truth. Performance is evaluated using binary correctness for concise answers and exact matching for structured tables. For open-ended report tasks, we use **DRACO** \[50\] and **ResearchRubrics** \[26\], with 100 and 101 rubric-graded tasks, respectively. For verifiable-answer tasks, we use **BrowseComp100**, a short-answer QA benchmark comprising 100 questions uniformly sampled from 1266 questions in BrowseComp \[30\] and scored by three-vote accuracy, and **WideSearch** \[31\], a 200-task bilingual tabular synthesis benchmark evaluated via Item F1 in our main comparisons. Following Section 4, on the two in-domain benchmarks roughly 25% of tasks serve as the practice set and the rest form the sealed held-out blind test set (25/75 on DRACO and 23/77 on BrowseComp100), whereas ResearchRubrics and WideSearch serve as out-of-domain (OOD) evaluation benchmarks.

**Baselines and Evaluation Settings.** We evaluate six open-source harnesses including four general agent CLIs (**Codex** \[22\], **Claude Code** \[2\], **Pi** \[40\], and **DSH** \[7\]) and two specialized frameworks (**Agents-A1** \[3\] and **MiroFlow 1.7** \[21, 28\]). All models share a 249K context window and a 180K compaction threshold, with temperature=1.0, top\_p = 0.95, top\_k = 20, and presence penalty=1.5.

### 5.2 Main Results

#### 5.2.1 Harness Evolution and Zero-Shot Generalization

As shown in Figure 4, harness evolution yields progressive gains across model scales and generalizes across benchmarks. All evolution is restricted to the DRACO practice split (25 tasks, 25% of the full benchmark), with backbone weights frozen throughout. We use DeepSeek-V4.1-Flash-1017 as the judge and score all missing responses as zero. On the DRACO blind test set, performance improves monotonically from S0 to S4 for all three backbones. DeepSeek-V4.1-Flash-1017 improves from 66.2 to 77.2 (+11.0 points), Qwen3.8- 27B from 61.1 to 72.7 (+11.6), and Qwen3.5- 9B from 37.2 to 53.1 (+15.9). These consistent gains show that successive harness updates benefit held-out tasks beyond the practice set used for evolution.

**Figure 4 Harness evolution across model scales and zero-shot**

DeepSeek-V4.1-Flash-1017 Qwen3.8-27B Qwen3.5-9B

## same harness

**0-shot**

**77.2** 75.8 74.9

**74.8** 74.3 72.7 70.9

71.1

66.2

**72.7** 72.3

62.2

**70.7** 68.3

69.0

65.7

**54.9**

64.7 63.8

**53.1**

61.1

59.0

54.6

50.5

47.3 45.7

45.1

40.7

39.0

37.2

S1 S2 S3 S4 Final

S1 S2 S3 S4 Final

S0 Raw

S0 Raw

Evolution step

Evolution step

## (a) DRACO

## (b) ResearchRubrics

Furthermore, transferring the harness from each stage unchanged to ResearchRubrics, which is never used during evolution, pre-serves the monotonic improvement across all three backbones. Evaluated on the 76-task ResearchRubrics blind-test split shown in Figure 4(b), scores increase from 62.2 to 74.8 for DeepSeek-V4.1-Flash-1017, from 59.0 to 70.7 for Qwen3.8-27B, and from 39.0 to 54.9 for Qwen3.5-9B, yielding gains of 12.6, 11.7, and 15.9 points, respectively (full 101-task OOD Overall scores are reported in Table 1 and Figure 1(d)). The comparable gains on DRACO and ResearchRubrics support the cross-benchmark transferability of the evolved harnesses. The 9B backbone achieves the largest absolute improvement on both benchmarks. Moreover, the final 27B system outperforms DeepSeek-V4.1-Flash-1017 with its original harness by 6.5 points on DRACO and 8.5 points on ResearchRubrics, highlighting the value of harness optimization across model scales.

#### 5.2.2 Case Study

Figure 5 illustrates a standalone from-scratch evolution run on Qwen3.5-9B starting from an 11-line minimal seed prompt (distinct from the cross-scale ladder in Figure 4 and Table 1). Evolution is conducted exclusively on the 25 tasks in the DRACO practice split, capped at four accepted updates. Checkpoints S0–S8 are

**S0 → S1** 1

Accepted Edit Rejected Edit

60

## DIAGNOSE

**57.7**

Long pages are , dropping key figures & sources.

4

**56.1**

3

**54.9**

56

## Low citation quality

**56.1**

signals weak evidence acquisition.

2

## EDIT

**53.6**

52

**52.8**

**L4 TOOLS**

**52.6**

Add a **goal-guided** **webpage extractor**.

**50.3** **48.1**

Specify **target info per** **fetch** before passing to model.

48

**49.4** 40.7

## DRACO Blind Test

**S0 RUBRIC SCORE**

**+8.7**

sealed · in-domain

## FACT

## DEPTH

## PRES

## CITE

**49.6** 45.4

## ResearchRubrics

**43.8**

**47.6**

**72.8**

**42.5**

**+4.3**

## EFFECT Δ RUBRIC

0-shot · unseen

**+2.26**

S0 S1 S2 S3 S4 S5 S6 S7 S8 (H\*)

## FACT

**+3.1**

## Evolution Step

**S1 → S2** 2

**S2 → S4** 3

**S4 → S8 (H\*)** 4

## DIAGNOSE

## DIAGNOSE

## DIAGNOSE

Pages are distilled, yet facts are

Evidence grows, yet reports still

## truncated

## Budget, citation &

edits yield no net gain.

## not persistently

## lack

## prompt

.

.

## stored

## synthesis

Retrieved

S3’s raises depth but hurts .

Axes resist joint improvement in a

## figures &

## length floor

before drafting.

## URLs are lost

## accuracy

## single

.

## pass

## EDIT

## EDIT

## EDIT

**L3 MEMORY**

**L1 PLANNING**

**L2 CONTROL**

Log **verbatim facts &** **URLs** to an **evidence** **ledger**.

Revert to S2 and **keep** **synthesis rules**.

Freeze S4 prompt; add **two-pass draft & verify**.

**Drop the length floor** to prevent forced padding.

Run **3–6 targeted** **searches**; **keep draft** if invalid.

## Re-read the ledger

before drafting.

## EFFECT Δ RUBRIC

## EFFECT Δ RUBRIC

## EFFECT Δ RUBRIC

**+4.63**

**+1.17**

**+1.59**

## DEPTH

## PRES

## CITE

## FACT

## DEPTH

## PRES

## CITE

## FACT

## DEPTH

## PRES

## CITE

## FACT

## DEPTH

## PRES

## CITE

**+1.4**

**−2.1**

**+10.7**

**+6.7**

**−0.9**

**−1.4**

**+8.3**

**−1.4**

**+4.6**

**+11.2**

**−1.3**

**+3.9**

**+0.6**

**−9.5**

**−1.0**

**Figure 5 Diagnosis-guided harness evolution on** Qwen3.5-9B**. Left:** eight candidate updates yield four accepted improvements and four rollbacks on DRACO Devo, with final gains transferring to held-out DRACO and ResearchRubrics tasks. **Right:** failure diagnoses, layer-specific edits, and effects in four rubric dimensions: factual accuracy (FACT), breadth and depth of analysis (DEPTH), presentation quality (PRES), and citation quality (CITE).

indexed by candidate attempt; across eight attempts, four are accepted and four are rolled back, yielding the retained path S0 →S1 →S2 →S4 →S8.

- **S0** →**S1: Recovering truncated evidence.** Low citation quality is traced to raw webpage truncation, which excludes key figures and sources from the context. The system introduces goal-guided webpage extraction, improving citation quality by 10.7 points and the overall score from 48.05 to 50.31.

- **S1** →**S2: Retaining retrieved facts.** Trajectories reveal that retrieved values and URLs are lost before writing. A verbatim fact ledger links facts to sources and is reread before drafting, raising factual accuracy by 6.7 points and the overall score to 54.94.

- **S2** →**S3** →**S4: Improving synthesis without forcing length.** Reports remain shallow despite better evidence coverage. Adding synthesis requirements and a 25,000-character length floor improves analytical depth but reduces factual accuracy, lowering the score to 53.58. After reverting to S2, the system retains the synthesis requirement without the length floor, reaching 56.11.

- **S4** →**S5/S6/S7: Rejecting ineffective refinements.** Rising tool usage, imprecise citations, and a growing prompt motivate three independent attempts: tighter budgets, precision and anti-repetition rules, and prompt compression. All fail to improve upon S4 and are reverted. Notably, citation quality rises by 14.0 points under S6, but presentation quality falls by 6.4 points, leaving the overall score essentially unchanged.

- **S4** →**S8: Separating drafting from verification.** Repeated failures motivate a shift from prompt edits to execution control. Keeping the S4 prompt unchanged, a two-pass controller generates a draft and resumes the session for 3–6 targeted verification searches, retaining the draft if the revision is invalid. The score increases to 57.70, and the update is accepted.

Evaluated once after locking H∗(S8), the final harness gains 9.65 points on the DRACO practice set (48.05 →57.70), 8.73 points on the sealed 75-task DRACO blind test set (40.68 →49.41, yielding 51.49 overall on DRACO-100), and 4.29 points under zero-shot transfer to all 101 unseen ResearchRubrics tasks (45.35 →49.64). This case illustrates how failure diagnosis, selective rollback, and execution-level changes can produce improvements that generalize beyond the tasks used for evolution.

#### 5.2.3 Cross-Scale Comparison Against External Harnesses

For each of the three backbone models across parameter scales, we perform 4 steps of harness evolution, yielding 5 checkpoints from the raw baseline S0 to the final version S4. Evolution steps count only accepted (Accept) updates; rejected and invalidated candidates are excluded. All candidate edits are proposed and

**Table 1 Main comparison against six external harnesses across three frozen backbones and four bench-** **marks.** Benchmarks are grouped into **Report Generation Tasks** (rubric score on \[0, 100\] for in-domain DRACO and out-of-domain ResearchRubrics) and **Verifiable Answer Tasks** (three-vote Acc. (%) for in-domain BrowseComp100 and Item F1 (%) for out-of-domain WideSearch). Here **ID** denotes *in-domain* and **OOD** denotes *out-of-domain*: we report **ID Held-Out** and **ID Overall** on in-domain benchmarks and **OOD Overall** on out-of-domain benchmarks using the final evolved harness, strictly assigning zero to missing outputs. Within each scale and column, the best score is shown in **bold teal** and the second-best is underlined.

## Report Generation Tasks

## Model Scale Harness DRACO

## Verifiable Answer Tasks

**ResearchRubrics** **BrowseComp100** **WideSearch**

ID Held-Out ID Overall OOD Overall ID Held-Out ID Overall OOD Overall

![Equation 2](assets/rethinking-search-agents-beyond-weights-harness-evolution-via-recursive-self-imp-0d39492a/eq-02.png)

Codex

![Equation 3](assets/rethinking-search-agents-beyond-weights-harness-evolution-via-recursive-self-imp-0d39492a/eq-03.png)

Claude Code

![Equation 4](assets/rethinking-search-agents-beyond-weights-harness-evolution-via-recursive-self-imp-0d39492a/eq-04.png)

Pi

DeepSeek-V4.1- Flash-1017

![Equation 5](assets/rethinking-search-agents-beyond-weights-harness-evolution-via-recursive-self-imp-0d39492a/eq-05.png)

DSH

![Equation 6](assets/rethinking-search-agents-beyond-weights-harness-evolution-via-recursive-self-imp-0d39492a/eq-06.png)

Agents-A1

![Equation 7](assets/rethinking-search-agents-beyond-weights-harness-evolution-via-recursive-self-imp-0d39492a/eq-07.png)

MiroFlow 1.7

**77**.**18** **77**.**69** **74**.**57** **92**.**21** **92**.**00** **82**.**50** **Ours: SearchEvo**

![Equation 8](assets/rethinking-search-agents-beyond-weights-harness-evolution-via-recursive-self-imp-0d39492a/eq-08.png)

Codex

![Equation 9](assets/rethinking-search-agents-beyond-weights-harness-evolution-via-recursive-self-imp-0d39492a/eq-09.png)

Claude Code

![Equation 10](assets/rethinking-search-agents-beyond-weights-harness-evolution-via-recursive-self-imp-0d39492a/eq-10.png)

Pi

Qwen3.8-27B

![Equation 11](assets/rethinking-search-agents-beyond-weights-harness-evolution-via-recursive-self-imp-0d39492a/eq-11.png)

DSH

![Equation 12](assets/rethinking-search-agents-beyond-weights-harness-evolution-via-recursive-self-imp-0d39492a/eq-12.png)

Agents-A1

![Equation 13](assets/rethinking-search-agents-beyond-weights-harness-evolution-via-recursive-self-imp-0d39492a/eq-13.png)

MiroFlow 1.7

**72**.**72** **74**.**12** **70**.**51** **74**.**03** **73**.**00** **76**.**50** **Ours: SearchEvo**

![Equation 14](assets/rethinking-search-agents-beyond-weights-harness-evolution-via-recursive-self-imp-0d39492a/eq-14.png)

Codex

![Equation 15](assets/rethinking-search-agents-beyond-weights-harness-evolution-via-recursive-self-imp-0d39492a/eq-15.png)

Claude Code

![Equation 16](assets/rethinking-search-agents-beyond-weights-harness-evolution-via-recursive-self-imp-0d39492a/eq-16.png)

Pi

Qwen3.5-9B

![Equation 17](assets/rethinking-search-agents-beyond-weights-harness-evolution-via-recursive-self-imp-0d39492a/eq-17.png)

DSH

![Equation 18](assets/rethinking-search-agents-beyond-weights-harness-evolution-via-recursive-self-imp-0d39492a/eq-18.png)

Agents-A1

![Equation 19](assets/rethinking-search-agents-beyond-weights-harness-evolution-via-recursive-self-imp-0d39492a/eq-19.png)

MiroFlow 1.7

**53**.**14** **52**.**85** **54**.**67** **37**.**66** **30**.**00** **55**.**15** **Ours: SearchEvo**

evaluated strictly on the practice set, while the held-out test set never participates in candidate selection. After evolution concludes, we compare each model’s final harness against six open-source external harnesses across four benchmarks. To keep evaluation consistent and cost-effective across all scales, harnesses, and evolution checkpoints, all controlled experiments share a unified evaluation protocol using DeepSeek-V4.1-Flash-1017 as the judge and strictly assigning a score of zero to missing outputs. Table 1 reports **ID Held-Out** and **ID** **Overall** scores on the two in-domain benchmarks (DRACO and BrowseComp100) and **OOD Overall** scores on the two out-of-domain benchmarks (ResearchRubrics and WideSearch). SearchEvo achieves the highest score in every column across all three model scales, with tool-call efficiency analyzed separately in Figure 1(c) and Section 5.3.

**Performance gains hold consistently across model scales.** On DeepSeek-V4.1-Flash-1017, SearchEvo achieves 77.69 ID Overall on DRACO and 74.57 OOD Overall on ResearchRubrics, outperforming the strongest external baseline on each benchmark by +5.55 and +6.28 points, respectively, while reaching 92.00% on BrowseComp100 and 82.50% on WideSearch. On Qwen3.8-27B, overall scores reach 74.12 on DRACO and 70.51 on ResearchRubrics, exceeding the strongest external baselines by +8.01 and +4.63 points, while BrowseComp100 accuracy improves from 56.00% to 73.00%. On Qwen3.5-9B, SearchEvo attains the largest margins on report generation, improving DRACO overall score by +10.09 points to 52.85 and ResearchRubrics by +7.03 points to 54.67, with consistent gains on ID Held-Out splits as well. Notably, the evolved Qwen3.8-27B model surpasses all six external harnesses paired with the 552B backbone on both DRACO and ResearchRubrics, indicating that a more effective harness can bridge a substantial gap in model scale. Moreover, as analyzed in Section 5.3, these higher scores stem from more efficient tool use rather than simply increasing the volume of exploration.

**Comparison with Frontier Models.** Because external frontier systems and harnesses do not publish

DeepSeek-V4.1-Flash-1017 Qwen3.8-27B Qwen3.5-9B SearchEvo (Ours)

**3.7× fewer calls · +5.6 pt**

80

## SearchEvo · DS

## SearchEvo · DS

DSH

Claude Code

**SearchEvo · 27B**

MiroFlow

**SearchEvo · 27B** **+4.6 pt**

70

70

Agents-A1 Pi

**+8.0 pt**

DSH · Pi

6 ext. (27B)

Codex

A1 MiroFlow

60

60

**SearchEvo · 9B**

Codex

**SearchEvo · 9B**

50

**4.5× fewer calls · +14.6 pt**

DSH

Pi · DSH

Pi Codex A1

40

Claude MiroFlow

40

A1

Claude

Codex

**Avg. Tool Calls per Task (log scale)**

**Avg. Tool Calls per Task (log scale)**

## (a) DRACO (b) ResearchRubrics

**2.6× fewer calls · +7.0 pp**

**2.4× fewer calls · +6.5 pt**

## SearchEvo · DS

Codex

DSH Pi

Pi

80

Claude

MiroFlow

Agents-A1

DSH A1

**SearchEvo · 27B**

MiroFlow

Claude

**−13% calls · +17.0 pp**

Claude Code

Codex

Claude

Pi

MiroFlow

Codex

DSH

**1.9× fewer calls · +7.0 pp**

**2.5× fewer calls · +11.7 pt**

A1

**SearchEvo · 9B**

MiroFlow

Codex DSH

MiroFlow

20

A1

Claude Pi

**Avg. Tool Calls per Task (log scale)**

**(c) BrowseComp100**

**Figure 6 Performance and tool-call efficiency across three model scales on DRACO, ResearchRubrics, and** **BrowseComp100.** Each color/shape group denotes a frozen backbone (DeepSeek-V4.1-Flash-1017, Qwen3.8-27B, or Qwen3.5- 9B) evaluated across six external harnesses and SearchEvo (stars) using full-benchmark score and average tool calls per task (log scale; top-left is better). Complementing WideSearch in Figure 1(c), SearchEvo dominates the performance–efficiency frontier across both open-ended report generation and multi-hop verifiable QA.

per-task results, we compare on full-benchmark metrics here. We further evaluate DeepSeek-V4.1-Flash-1017 equipped with SearchEvo without a predefined cap on evolution steps, restricting comparisons to frontier models of comparable scale. External reference scores are drawn from published technical reports and official model releases: specifically, ResearchRubrics reference scores follow the Baidu ERNIE 5.5 technical report, DRACO reference scores follow the LongCat 2.5 technical report, and BrowseComp and WideSearch baselines follow each model’s official release report. To align strictly with the published scoring protocols for the two report-generation benchmarks and avoid judge-induced bias, we re-evaluate ResearchRubrics and DRACO with Opus 5 as the judge.1As shown in Figure 1(b), SearchEvo achieves 82.4 on ResearchRubrics, exceeding the strongest external result shown (LongCat 2.5 at 81.0). On DRACO, it reaches 86.4, outperforming ERNIE 5.5 at 84.9 while remaining below Hunyuan 4 at 90.7. On the full BrowseComp benchmark of 1,266 questions, it achieves 88.3% accuracy. Transferring the harness unchanged to WideSearch yields 81.7% Item F1, improving over the original configuration by 6.9 percentage points (with further task-specific evolution reaching 82.50% in Table 1). These results demonstrate that harness evolution delivers frontier-competitive performance while keeping backbone weights strictly frozen.

### 5.3 Efficiency Analysis

**Performance–Efficiency Trade-offs.** Figure 6 and Figure 1 show that SearchEvo consistently shifts the performance–efficiency frontier upward and to the left across all three model scales by reducing redundant retrieval and adapting exploration depth to model capacity. On DeepSeek-V4.1-Flash-1017, SearchEvo outperforms all six external baselines across all four benchmarks while cutting tool calls by 2.4× to 6.1×. On Qwen3.8-27B, more targeted exploration enables the evolved model to surpass every external harness paired with the 552B backbone on both report-generation benchmarks while also reducing calls on verifiable-answer tasks. On Qwen3.5-9B, SearchEvo curbs unproductive over-exploration, achieving double-digit quality gains with up to 6.9× fewer tool calls than strong external baselines.

**Batching and Evidence Utilization.** Execution traces in Figure 7 show that these call reductions stem from higher per-call throughput and less redundant retrieval rather than shallower search. Across model scales on DRACO, batched tool interfaces raise web operations per tool call from 1.0 to roughly 2.7–3.5. On DeepSeek-V4.1-Flash-1017, duplicate URL fetches drop by 84%–88% across DRACO, ResearchRubrics, and WideSearch while remaining low on BrowseComp100. At the same time, the share of fetched pages actually cited in final reports rises by 2.0×–2.8× on DeepSeek-V4.1-Flash-1017 and by 3.6×–8.1× on Qwen3.8-27B, confirming substantially higher evidence utilization.

**Context Management and End-to-End Cost.** Goal-guided webpage extraction and external evidence

Codex Baseline SearchEvo · DeepSeek-V4.1-Flash-1017 · Main Cost SearchEvo · Qwen3.8-27B · Extractor \*DRACO Extractor Upper Bound

25%

**2.8×**

21.8%

**59.1%**

60%

20%

15.4%

15.2%

15%

40%

29.9%

10%

**+0.6 pp**

21.4%

**6.4%** 5.8%

20%

**↓88%**

**↓84%**

**↓86%**

5%

**2.7%**

**2.5%**

**2.2%**

0% **DRACO** **RR** **WideSearch** **BC100**

0%

## DS

## DRACO

**2.0×**

$0.6

**Main ↓51%** **$0.481\***

**60.4%**

$0.493

$0.464

**3.6×**

**47.0%**

**8.1×**

$0.4

**37.9%**

**↓57%**

**$0.198**

$0.2

13.1%

**$0.24**

4.7%

**$0.09**

$0.0

## DS

**27B** **DRACO**

**27B**

## WideSearch

## DRACO

## RR

## RR

**(+7.7 pp F1)**

**(+10.3 pt)**

**(a) Duplicate Fetch Rate** **(b) Evidence Conversion** **(c) End-to-End API Cost**

**Figure 7 Underlying efficiency mechanics of SearchEvo across benchmarks and model scales. (a)** On DeepSeek- V4.1-Flash-1017, batched L4 tool interfaces substantially reduce duplicate URL fetches on DRACO, ResearchRubrics, and WideSearch while remaining low on BrowseComp100. **(b)** Fetch-to-citation evidence conversion improves consistently across both DeepSeek-V4.1-Flash-1017 and Qwen3.8-27B. **(c)** On DeepSeek-V4.1-Flash-1017, end-to-end API cost drops sharply on WideSearch and main-model cost falls by over half on DRACO while keeping total upper-bound cost below Codex, with all USD costs estimated from measured token usage at public API list prices.

notes also relieve context pressure and lower monetary cost, as summarized in Figure 7. On DeepSeek-V4.1- Flash-1017, average context compactions per task fall sharply from over one per task to well below 0.3 on both DRACO and WideSearch, and removing extraction in a paired ResearchRubrics ablation degrades quality on tasks where extra compactions are triggered. Estimated from measured token usage at published API list prices including auxiliary extraction calls, end-to-end cost on WideSearch drops by 57% while Item F1 rises by 7.7 percentage points, and main-model cost on DRACO falls by 51% with total upper-bound cost still below Codex alongside a 10.3-point score gain. Overall, harness evolution improves output quality while simultaneously reducing interaction, context, and API cost overhead.

## 6 Limitations and Broader Impact

While SearchEvo demonstrates strong empirical gains across model scales and open-web search *Limitations.* benchmarks, several natural scope boundaries remain for future exploration. First, our current study focuses on text-based open-web information seeking and research synthesis; extending the layered harness framework to broader interactive settings, such as multimodal browsing, graphical user interface manipulation, and multi-agent collaboration, is a promising next step. Second, because open-web agents operate over a continuously changing internet, live web sources and search ecosystems naturally evolve over time, making continual or periodic harness adaptation an interesting avenue for long-term deployment. Finally, we intentionally keep backbone weights frozen in this work to isolate the effect of test-time harness evolution; integrating SearchEvo with reinforcement learning or post-training to jointly co-evolve model parameters and execution harnesses remains an exciting direction for future research.

By showing that model-adaptive harness evolution narrows the capability gap between *Broader Impact.* compact open-weight models and much larger frontier systems without costly retraining, SearchEvo lowers the compute barrier to deploying capable research agents. Methodologically, strict practice–test isolation, zero-cache evaluation, and failure-driven diagnosis support more reproducible and leakage-resistant agent benchmarking. Conversely, stronger autonomous web agents carry practical deployment risks, including excessive automated traffic on web infrastructure, uncritical amplification of inaccurate or outdated online information, and potential misuse for large-scale unauthorized data collection. Responsible real-world deployment therefore requires coupling evolved agent harnesses with operational safeguards, including domain access controls, conservative rate limiting, and transparent source provenance.

## 7 Conclusion

We introduced SearchEvo, a test-time harness evolution framework showing that open-web search capability depends as much on harness design as on model weights. Keeping backbone parameters strictly frozen, SearchEvo separates four *Evolvable Execution Layers* (retrieval tools, evidence memory, loop control, and research planning) above three *Locked Evaluation Layers* (sandbox isolation, zero-cache retrieval, and strict scoring). Through a practice-only *Diagnose–Edit–Run–Gate* loop, it localizes bottlenecks bottom-up from behavioral signals, applies ledger-guided single-layer edits with escalation to executable loop control, and filters candidates via a three-state gate before one-shot blind evaluation.

Across three frozen backbones (DeepSeek-V4.1-Flash-1017, Qwen3.8-27B, and Qwen3.5-9B) and four openweb benchmarks, SearchEvo surpasses six external harnesses by **up to 10**.1 **points** on report generation and **17**.0 **pp** on BrowseComp100 while cutting tool calls by **up to** 6.9× and cost by **up to 57%**. Evolved harnesses deliver monotonic blind-test gains, transfer unchanged to unseen benchmarks with **up to 15**.9**-point** zero-shot gains, enable an evolved **27**B model to surpass all **552**B external baselines, and reach **82**.4 on ResearchRubrics and **88**.**3%** on full BrowseComp under uncapped evolution—establishing evaluation-grounded harness evolution as a reproducible complement to weight-centric training.

## References

\[1\] Lakshya A. Agrawal, Shangyin Tan, Dilara Soylu, Noah Ziems, Rishi Khare, Krista Opsahl-Ong, Arnav Singhvi, Herumb Shandilya, Michael J. Ryan, Meng Jiang, Christopher Potts, Koushik Sen, Alexandros G. Dimakis, Ion Stoica, Dan Klein, Matei Zaharia, and Omar Khattab. GEPA: Reflective prompt evolution can outperform reinforcement learning. *arXiv preprint arXiv:2507.19457*, 2025.

\[2\] Anthropic. Claude Code: Agentic coding tool for the terminal. https://github.com/anthropics/claude-code, 2025.

\[3\] Lei Bai, Zongsheng Cao, Yang Chen, Zhiyao Cui, Shangheng Du, Yue Fan, Shiyang Feng, Zijie Guo, Haonan He, Liang He, et al. Scaling the horizon, not the parameters: Reaching trillion-parameter performance with a 35B agent. *arXiv preprint arXiv:2606.30616*, 2026.

\[4\] Tingyang Chen, Shuo Lu, Kang Zhao, Weicheng Meng, Hanlin Teng, Tianhao Li, Chao Li, Xule Liu, Jian Liang, Zhizhong Zhang, Yuan Xie, Heng Qu, Kun Shao, and Jian Luan. HarnessX: A composable, adaptive, and evolvable agent harness foundry. *arXiv preprint arXiv:2606.14249*, 2026.

\[5\] Zijian Chen, Xueguang Ma, Shengyao Zhuang, Ping Nie, Kai Zou, Sahel Sharifymoghaddam, Andrew Liu, Joshua Green, Kshama Patel, Ruoxi Meng, et al. BrowseComp-Plus: A more fair and transparent evaluation benchmark of deep-research agent. *arXiv preprint arXiv:2508.06600*, 2025.

\[6\] Euntae Choi, Sumin Song, and Sungjoo Yoo. LiteEvo: Automated, cost-efficient harness evolution for generalization to unseen tasks. *arXiv preprint arXiv:2609.33146*, 2026.

\[7\] DeepSeek-AI. DeepSeek Harness (dsh): Plugin-based open-source agent harness. https://github.com/deepseek-ai/ deepseek-harness, 2026.

\[8\] Mingxuan Du, Benfeng Xu, Chiwei Zhu, Xiaorui Wang, and Zhendong Mao. DeepResearch Bench: A comprehensive benchmark for deep research agents. *arXiv preprint arXiv:2506.11763*, 2025.

\[9\] Daniela Gottesman, Gal Yona, Ori Ram, Zorik Gekhman, Jonathan Herzig, Mor Geva, and Roee Aharoni. MUL- TILOOP: Evolving multi-agent harnesses for complex information-seeking tasks. *arXiv preprint arXiv:2611.15754*, 2026.

\[10\] Shengran Hu, Cong Lu, and Jeff Clune. Automated design of agentic systems. In *International Conference on* *Learning Representations (ICLR)*, 2025.

\[11\] Wen Jiang, Mingmin Chu, Yimeng Tian, Qianxin Zhang, Haofei Yang, Rui Yang, Yang Liu, Tao Lv, and Fangming Li. HarnessEvolve: Learning from reference trajectories for reliable agent self-evolution. *arXiv preprint* *arXiv:2609.00829*, 2026.

\[12\] Bowen Jin, Hansi Zeng, Zhenrui Yue, Jinsung Yoon, Sercan Arik, Dong Wang, Hamed Zamani, and Jiawei Han. Search-R1: Training LLMs to reason and leverage search engines with reinforcement learning. *arXiv preprint* *arXiv:2503.09516*, 2025.

\[13\] Sayash Kapoor, Benedikt Stroebl, Peter Kirgis, Nitya Nadgir, Zachary S. Siegel, Boyi Wei, Tianci Xue, Ziru Chen, Felix Chen, Saiteja Utpala, et al. Holistic agent leaderboard: The missing infrastructure for AI agent evaluation. *arXiv preprint arXiv:2510.11977*, 2025.

\[14\] Omar Khattab, Arnav Singhvi, Paridhi Maheshwari, Zhiyuan Zhang, Keshav Santhanam, Sri Vardhamanan, Saiful *Learning Representations (ICLR)*, 2024.

Haq, Ashutosh Sharma, Thomas T. Joshi, Hanna Moazam, Heather Miller, Matei Zaharia, and Christopher Potts.

DSPy: Compiling declarative language model calls into state-of-the-art pipelines. In *International Conference on*

\[15\] Yoonho Lee, Roshen Nair, Qizheng Zhang, Kangwook Lee, Omar Khattab, and Chelsea Finn. Meta-Harness: End-to-end optimization of model harnesses. *arXiv preprint arXiv:2603.28052*, 2026.

\[16\] Sydney Lewis. Same model, different harness: Different coding-agent results. *arXiv preprint arXiv:2608.26218*, 2026.

\[17\] Kuan Li, Zhongwang Zhang, Huifeng Yin, Liwen Zhang, Litu Ou, Jialong Wu, Wenbiao Yin, Baixuan Li, Zhengwei Tao, Xinyu Wang, Weizhou Shen, Junkai Zhang, Dingchu Zhang, Xixi Wu, Yong Jiang, Ming Yan, Pengjun Xie, Fei Huang, and Jingren Zhou. WebSailor: Navigating super-human reasoning for web agent. *arXiv preprint* *arXiv:2507.02592*, 2025.

\[18\] Jiahang Lin, Shichun Liu, Chengjun Pan, Lizhi Lin, Shihan Dou, Zhiheng Xi, Xuanjing Huang, Hang Yan, Zhenhua Han, Tao Gui, and Yu-Gang Jiang. Agentic harness engineering: Observability-driven automatic evolution of coding-agent harnesses. *arXiv preprint arXiv:2604.25850*, 2026.

\[19\] Xiaotian Luo, Dizhan Xue, Fengxingyu Wang, Chuanrui Hu, and Yafeng Deng. HarnessBank: Semantic gene-bank search with gated verification for agent-harness self-evolution. *arXiv preprint arXiv:2607.13683*, 2026.

\[20\] Grégoire Mialon, Clémentine Fourrier, Craig Swift, Thomas Wolf, Yann LeCun, and Thomas Scialom. GAIA: A benchmark for general AI assistants. In *International Conference on Learning Representations (ICLR)*, 2024.

\[21\] MiroMind Team, S. Bai, L. Bing, L. Lei, R. Li, X. Li, X. Lin, E. Min, L. Su, B. Wang, L. Wang, L. Wang, S. Wang, X. Wang, Y. Zhang, Z. Zhang, et al. MiroThinker-1.7 & H1: Towards heavy-duty research agents via verification. *arXiv preprint arXiv:2603.15726*, 2026.

\[22\] OpenAI. Codex CLI: Lightweight coding agent for the terminal. https://github.com/openai/codex, 2025.

\[23\] Krista Opsahl-Ong, Michael J. Ryan, Josh Purtell, David Broman, Christopher Potts, Matei Zaharia, and Omar Khattab. Optimizing instructions and demonstrations for multi-stage language model programs. In *Proceedings* *of the Conference on Empirical Methods in Natural Language Processing (EMNLP)*, 2024.

\[24\] Wenbo Pan, Shujie Liu, Chin-Yew Lin, Jingying Zeng, Xianfeng Tang, Xiangyang Zhou, Yan Lu, and Xiaohua Jia. Evolving agents in the dark: Retrospective harness optimization via self-preference. *arXiv preprint* *arXiv:2606.05922*, 2026.

\[25\] Maxime Robeyns, Martin Szummer, and Laurence Aitchison. A self-improving coding agent. *arXiv preprint* *arXiv:2504.15228*, 2025.

\[26\] Manasi Sharma, Chen Bo Calvin Zhang, Chaithanya Bandi, Clinton Wang, Ankit Aich, Huy Nghiem, Tahseen Rabbani, Ye Htet, Brian Jang, Sumana Basu, Aishwarya Balwani, Denis Peskoff, Marcos Ayestaran, Sean M. Hendryx, Brad Kenstler, and Bing Liu. ResearchRubrics: A benchmark of prompts and rubrics for evaluating deep research agents. In *International Conference on Learning Representations (ICLR)*, 2026.

\[27\] Noah Shinn, Federico Cassano, Ashwin Gopinath, Karthik Narasimhan, and Shunyu Yao. Reflexion: Language agents with verbal reinforcement learning. In *Advances in Neural Information Processing Systems (NeurIPS)*, 2023.

\[28\] Shiqian Su, Sen Xing, Xuan Dong, Muyan Zhong, Bin Wang, Xizhou Zhu, Yuntao Chen, Wenhai Wang, Yue Deng, Pengxiang Zhu, et al. MiroFlow: Towards high-performance and robust open-source agent framework for general deep research tasks. *arXiv preprint arXiv:2602.22808*, 2026.

\[29\] Ruhan Wang, Yucheng Shi, Zongxia Li, Junyao Yang, Zhongzhi Li, Yue Yu, Haitao Mi, Dongruo Zhou, and Leowei Liang. Harness self-evolution for long-horizon terminal agents. *arXiv preprint arXiv:2610.27435*, 2026.

\[30\] Jason Wei, Zhiqing Sun, Spencer Papay, Scott McKinney, Jeffrey Han, Isa Fulford, Hyung Won Chung, Alex Tachard Passos, William Fedus, and Amelia Glaese. BrowseComp: A simple yet challenging benchmark for browsing agents. *arXiv preprint arXiv:2504.12516*, 2025.

\[31\] Ryan Wong, Jiawei Wang, Junjie Zhao, Li Chen, Yan Gao, Long Zhang, Xuan Zhou, Zuo Wang, Kai Xiang, Ge Zhang, Wenhao Huang, Yang Wang, and Ke Wang. WideSearch: Benchmarking agentic broad info-seeking. *arXiv preprint arXiv:2508.07999*, 2025.

\[32\] Jialong Wu, Baixuan Li, Runnan Fang, Wenbiao Yin, Liwen Zhang, Zhengwei Tao, Dingchu Zhang, Zekun Xi, seeking agency. *arXiv preprint arXiv:2505.22648*, 2025.

Gang Fu, Yong Jiang, Pengjun Xie, Fei Huang, and Jingren Zhou. WebDancer: Towards autonomous information

\[33\] Peng Xia, Rujun Han, Zifeng Wang, Yanfei Chen, Yufan Zhuang, Yoonho Lee, Chengsong Huang, Han Yu, recursive self-improvement of agent harnesses. *arXiv preprint arXiv:2609.24972*, 2026.

Zhongying CuiZhu, Yifei Ming, Huaxiu Yao, Burak Gokturk, Tomas Pfister, and Chen-Yu Lee. RRSI: Regularized

\[34\] Jinghan Xu, Yikai Zhang, Aili Chen, Weiyuan Li, Jiaqing Liang, and Deqing Yang. Verify smarter, evolve further: Efficient harness evolution through behavior-aware verification. *arXiv preprint arXiv:2608.27311*, 2026.

\[35\] Ruiyao Xu, Yanfei Chen, Zhongying CuiZhu, Bhavana Dalvi Mishra, Yifei Ming, Han Yu, Rujun Han, Chen-Yu 2026.

Lee, and Tomas Pfister. Harness2: Recursive agent harnessing for an open world. *arXiv preprint arXiv:2610.14224*,

\[36\] John Yang, Carlos E. Jimenez, Alexander Wettig, Kilian Lieret, Shunyu Yao, Karthik Narasimhan, and Ofir Press. SWE-agent: Agent-computer interfaces enable automated software engineering. In *Advances in Neural* *Information Processing Systems (NeurIPS)*, 2024.

\[37\] Shunyu Yao, Jeffrey Zhao, Dian Yu, Nan Du, Izhak Shafran, Karthik Narasimhan, and Yuan Cao. ReAct: Synergizing reasoning and acting in language models. In *International Conference on Learning Representations* *(ICLR)*, 2023.

\[38\] Howard Yen, Yoonsang Lee, Ashwin Paranjape, Mengzhou Xia, Thejas Venkatesh, Jack Hessel, Danqi Chen, and Yuhao Zhang. Lost in the maze: Overcoming context limitations in long-horizon agentic search. *arXiv preprint* *arXiv:2510.18939*, 2025.

\[39\] Mert Yuksekgonul, Federico Bianchi, Joseph Boen, Sheng Liu, Pan Lu, Zhi Huang, Carlos Guestrin, and James Zou. Optimizing generative AI by backpropagating language model feedback. *Nature*, 639:609–616, 2025.

\[40\] Mario Zechner. Pi: Minimal terminal coding agent toolkit (pi-mono). https://github.com/badlogic/pi-mono, 2025.

\[41\] Eric Zelikman, Eliana Lorch, Lester Mackey, and Adam Tauman Kalai. Self-taught optimizer (STOP): Recursively self-improving code generation. In *Conference on Language Modeling (COLM)*, 2024.

\[42\] Guibin Zhang, Haotian Ren, Chong Zhan, Zhenhong Zhou, Junhao Wang, He Zhu, Wangchunshu Zhou, and Shuicheng Yan. MemEvolve: Meta-evolution of agent memory systems. In *International Conference on Machine* *Learning (ICML)*, 2026.

\[43\] Jenny Zhang, Shengran Hu, Cong Lu, Robert Lange, and Jeff Clune. Darwin Gödel machine: Open-ended evolution of self-improving agents. *arXiv preprint arXiv:2505.22954*, 2025.

\[44\] Jenny Zhang, Bingchen Zhao, Wannan Yang, Jakob Foerster, Jeff Clune, Minqi Jiang, Sam Devlin, and Tatiana Shavrina. Hyperagents. *arXiv preprint arXiv:2603.19461*, 2026.

\[45\] Jiayi Zhang, Jinyu Xiang, Zhaoyang Yu, Fengwei Teng, Xiong-Hui Chen, Jiaqi Chen, Mingchen Zhuge, Xin Cheng, Sirui Hong, Jinlin Wang, Bingnan Zheng, Bang Liu, Yuyu Luo, and Chenglin Wu. AFlow: Automating agentic workflow generation. In *International Conference on Learning Representations (ICLR)*, 2025.

\[46\] Junjie Zhang, Shunyu Liu, Haoyu Wang, Ting-En Lin, Yongbin Li, and Dacheng Tao. Causal improvement graph for agentic harness optimization. *arXiv preprint arXiv:2610.05039*, 2026.

\[47\] Yunbei Zhang, Janet Wang, Yingqiang Ge, Weijie Xu, Jihun Hamm, and Chandan K. Reddy. Stop comparing LLM agents without disclosing the harness. *arXiv preprint arXiv:2605.23950*, 2026.

\[48\] Lianmin Zheng, Wei-Lin Chiang, Ying Sheng, Siyuan Zhuang, Zhanghao Wu, Yonghao Zhuang, Zi Lin, Zhuohan Li, Dacheng Li, Eric P. Xing, Hao Zhang, Joseph E. Gonzalez, and Ion Stoica. Judging LLM-as-a-judge with MT-bench and chatbot arena. In *Advances in Neural Information Processing Systems (NeurIPS)*, 2023.

\[49\] Yuxiang Zheng, Dayuan Fu, Xiangkun Hu, Xiaojie Cai, Lyumanshan Ye, Pengrui Lu, and Pengfei Liu. Deep- Researcher: Scaling deep research via reinforcement learning in real-world environments. *arXiv preprint* *arXiv:2504.03160*, 2025.

\[50\] Joey Zhong, Hao Zhang, Clare Southern, Jeremy Yang, Thomas Wang, Kate Jung, Shu Zhang, Denis Yarats, Johnny Ho, and Jerry Ma. DRACO: A cross-domain benchmark for deep research accuracy, completeness, and objectivity. *arXiv preprint arXiv:2602.11685*, 2026.

## Footnotes

**27B**

**27B**

**27B**

**27B**

**generalization to an unseen benchmark.** Harnesses evolve exclusively on the DRACO practice split. Each evolution step (S0–S4) is evaluated on (a) held-out DRACO tasks and transferred without modification to (b) ResearchRubrics, which is never used during evolution. All three frozen backbones improve monotonically on both benchmarks, demonstrating that successive evolution gains extend to held-out tasks and transfer across benchmarks.

1All controlled multi-scale comparisons in Table 1 and Figure 1(d) instead use DeepSeek-V4.1-Flash-1017 as a uniform, cost-effective judge across all harnesses and evolution steps.
