---
title: "Sage-Taiyi: A Metacognitive Architecture for Scientific Discovery"
source: "Hugging Face Daily & Monthly Papers"
source_id: "huggingface-papers"
category: "paper"
url: "https://arxiv.org/pdf/2611.12762"
author: ""
published: "2026"
fetched_at: "2026-12-17T10:29:48+00:00"
tags: []
---

# Sage-Taiyi: A Metacognitive Architecture for Scientific Discovery

_Original: https://arxiv.org/pdf/2611.12762_

## Sage-Taiyi Team, Shanghai Artificial Intelligence Laboratory

**We introduce Sage-Taiyi, a metacognition-inspired architecture that uses accumulated scientific** **understanding to guide what to investigate next and how to investigate it. Through explicit moni-** **toring and control, the system revises its understanding of evidence, assumptions, and unresolved** **questions, then uses these assessments to adapt research targets and select reusable reasoning** **methods. On Taiyi-Bench, an AI co-scientist ideation benchmark comprising 265 tasks from 50** **papers across ten disciplines, Sage-Taiyi ranks first on all eight metrics of historical rediscovery** **and open-ended ideation, achieving an Overall score of 54.0 compared with 47.9 for the strongest** **baseline, AI Scientist-v2. It also performs well on two external scientific ideation benchmarks. Five** **expert-guided collaborations further connect its proposals to experimental and computational val-** **idation across chemistry, materials science, and engineering.** **In chemistry, reaction-condition** **optimization raises the yield of cobalt-catalyzed carbonylation from trace amounts to 84% and** **photocatalytic allylic amination from 13% to 69%. These results support metacognitive regulation** **as an approach to scientific ideation and its progression toward practical validation.**

**Token Plan**\* **Homepage** |

## Contents

1 **Introduction** . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

2 **Method** . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 2.1 System Overview . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 2.2 Object-Level Scientific Search . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 2.3 Meta-Level Representations and Resources . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 2.4 Regulating Search through Monitoring and Control. . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 2.5 Grounding Scientific Ideation in Real-World Feedback . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

3 **Experiments** . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 3.1 Evaluating Scientific Ideation with Taiyi-Bench . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 3.2 Evaluation on AgentIdeaBench and IG-Arena . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 3.3 Real-World Scientific Discovery . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 3.3.1 Metal Catalysis: Earth-Abundant Metal-Catalyzed Carbonylation . . . . . . . . . . . . . . . . . 3.3.2 Photoredox Catalysis: Site-Selective Allylic Amination with Heteroaryl Amines . . . . . 3.3.3 Metamaterials: Revising Constraints in Electromagnetic Filter Design . . . . . . . . . . . . . 3.3.4 Alloy Design: Composition and Heat Treatment for Cast Magnesium . . . . . . . . . . . . . . 3.3.5 Compressor Engineering: Centrifugal Compressor Optimization . . . . . . . . . . . . . . . . . .

4 **Related Work** . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

5 **Conclusion** . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

**References**. . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

## A

**Contributions and Acknowledgments** . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

\*Sage-A1.5-Taiyi brings Sage-Taiyi’s Flash mode to Intern InkStone through the Token Plan. Built on Sage-A1.5, it advances the model’s scientific discovery capabilities and accelerates the exploration of new research ideas.

i

## 1. Introduction

As Carl Sagan observed, *“Science is a way of thinking much more than it is a body of knowledge.”* Scientific discovery involves more than producing new hypotheses or accumulating findings. It unfolds through an iterative loop: scientific search generates and tests ideas, scientific understanding develops through the interpretation of the resulting findings, and this understanding guides subsequent search \[1\]. Researchers move within and between hypothesis and experiment spaces around a scientific question, proposing explanations, designing tests, and interpreting experimental, computational, or observational feedback \[2\]. Interpreting this feedback develops a working understanding of the problem: which judgments are supported, which conflicts remain unresolved, under which conditions findings apply, and which regularities may transfer across cases. As understanding changes, researchers revise hypotheses, reformulate questions, redesign experiments, and reassess which direction merits further effort. Classical problem-solving research describes how representations, operators, and heuristics organize this search and guide subsequent action \[3, 4\]. The central design question is how to retain the understanding developed during search and use it to select and adapt representations, operators, and heuristics, so that search experience informs subsequent research decisions.

Recent AI systems have extended one-shot idea generation into iterative scientific workflows. The AI Scientist connects ideation with experiments, analysis, and paper writing \[5\]; Co-Scientist organizes hypothesis generation, critique, and improvement \[6\]; and Robin combines multi-agent reasoning with experimental feedback \[7\]. Iteration alone, however, does not ensure that findings from different branches are retained with their evidence and applicability conditions, or that these findings affect later method selection. When iteration depends mainly on feedback from the current round, earlier failures, unresolved conflicts, and shared dependencies can be overlooked, leading to repeated errors or further search along unproductive paths. Search can also become overly responsive to recent outcomes, delaying recognition of key uncertainties or a change in targets, representations, or reasoning methods. A scientific agent therefore needs to preserve understanding across the search and use it to regulate what to investigate next and how to investigate it.

This need motivates drawing on metacognition, a concept rooted in the study of human cognition. Often described as “thinking about thinking,” metacognition involves monitoring, and regulation of one’s own cognitive processes \[8\]. Nelson and Narens distinguish an object level that performs a task from a meta level that maintains a dynamic model of the object-level cognition and regulates its process through monitoring and control \[9\]. Prior work examines how artificial systems can monitor and adjust their own problem-solving processes \[10\], complementary research on strategy selection motivates matching reasoning methods to the task and current state \[11\]. Viewed through the lens of metacognition, object-level search develops scientific understanding, while the meta level selectively represents this understanding and assesses its implications for further search, guiding decisions about which premises to examine, representations to revise, methods to apply, or branches to stop. We adopt this functional distinction as architectural inspiration for explicit search regulation.

We introduce Sage-Taiyi, a metacognition-inspired architecture that uses accumulated scientific understanding to guide what to investigate next and how to investigate it. Through explicit monitoring and control, the system revises its understanding of evidence, assumptions, and unresolved questions, then uses these assessments to adapt research targets and select reusable reasoning methods. Sage- Taiyi achieves leading performance on Taiyi-Bench, AgentIdeaBench, and IG-Arena. On Taiyi-Bench, an AI co-scientist ideation benchmark comprising 265 tasks from 50 papers across ten disciplines, it ranks first on all eight metrics of historical rediscovery and open-ended ideation, achieving an Overall score of 54.0 compared with 47.9 for the strongest baseline, AI Scientist-v2. Five expertguided collaborations further connect its proposals to experimental and computational validation

## b Sage- a Iterative Scientific-

## Taiyi

## AgentWorkflows

## Meta-level Representations and Resources

## Cognitive State

Evidence Tools Experiments

Selected object-level

understanding

## Monitoring

## Propose

## Evaluate

## Update

## Target Tree

## Research Outputs

Workflow- Embedded Methods

Feedback- Driven Iteration

Iterative Idea Refinement

State-Guided Reusable Cognitive Search Regulation Repertoire

*Metacognition-inspired architecture*

## Cognitive Repertoire

Monitoring

Heuristics Operators assessments

## Control

## Object-level Scientific Search

*Evolve*

Evidence State *Revise*

## Idea Graph

Ideas Validation

Parallel Branch Exploration

Figure 1 | **(a)** Iterative scientific-agent workflows organize discovery through cycles of proposing, evaluating, and updating ideas, using evidence, tools, and experiments to guide refinement and produce research outputs. **(b)** Sage-Taiyi connects object-level scientific search with meta-level cognitive regulation through monitoring and control. At the object level, a Target Tree organizes search targets, while an Idea Graph captures ideas as they are generated and refined. At the meta level, a Cognitive Repertoire supplies methodological heuristics and Cognitive Operators, while a Cognitive State maintains a selective representation of object-level scientific understanding alongside monitoring-derived assessments that guide subsequent search. Monitoring updates the Cognitive State from search outcomes; control uses the updated state to select targets and methods that guide subsequent scientific search. Selected ideas can proceed to validation, whose results return to the Evidence State. The two panels highlight different architectural emphases rather than mutually exclusive capabilities.

across chemistry, materials science, and engineering. In chemistry, reaction-condition optimization raises the yield of cobalt-catalyzed carbonylation from trace amounts to 84% and photocatalytic allylic amination from 13% to 69%. These results support metacognitive regulation as an approach to scientific ideation and its progression toward practical validation.

## 2. Method

Sage-Taiyi is a metacognition-inspired architecture for scientific discovery in which the search for ideas and the understanding of the scientific problem develop together. Section 2.1 defines the object and meta levels and how they interact. At the object level, scientific search constructs and transforms ideas across target branches (Section 2.2). At the meta level, a Cognitive State selectively represents object-level scientific understanding and records monitoring assessments, while a Cognitive Repertoire retains reusable methods (Section 2.3). Monitoring and control connect the two levels (Section 2.4), and a research harness links ideas to planning, tool use, and external validation (Section 2.5).

### 2.1. System Overview

Sage-Taiyi organizes scientific discovery into two levels, drawing on accounts of discovery as problem solving \[3, 12\] and of metacognition as monitoring and control of thinking \[13, 14\].

## Object level

*Scientific search*

## Target Tree

Tt

Targets, subtargets and local construction

Research question  q

Question

Analogy Evidence Inverse design

Heuristics

## Monitoring

*Targets, ideas,*

t1

t2

t3

t4

t5

Subtarget

*evidence*

## Update

s1

s2

s3

s4

s5

s6

s7

s8

Local strategy

*Update Cognitive State*

p1

p2

p3

p4

p5

p6

p7

p8

Subidea

*Frame* *search*

*Expose*

*gaps*

## Idea Graph

Gt

Ideas and transformation lineage

I6

I11

I4

## Control

Diverge

I1

Merge

*State-guided* *repertoire selection*

I3

Fuse

I7

I2

I5

Evolve

*Guide the next*

*scientific action*

I9 I10 I8

Repair

I12

*Ground evaluation*

*Guide evidence collection*

## Evidence State

## Et

Literature knowledge Experimental results Expert input

## Meta level

*Metacognitive regulation*

## Cognitive State

*Cₜ*

## Selected scientific

## Monitoring assessments

## understanding

Support & uncertainty

Supported findings

Working hypotheses

Shared dependencies

Assumptions & scope

Search implications

*A selective, revisable model of scientific search*

*Select applicable entries*

## Cognitive Repertoire

*R*

## Methodological Heuristics

A → B **Analogical**

## Evidence-driven

## Model-driven

## discovery

## discovery

## transfer

H1 H2 **Active hypothesis**

## Compositional

## Inverse design

## synthesis

## testing

## Cognitive Operators

## Framing

## Constructing

## Evaluating

## Learning

H1

H2

A → B

## Target and metric

## Structure

## Discriminative

## Belief and

## mapping

## prediction

## model revision

## specification

Figure 2 | **Sage-Taiyi’s two-level scientific search and monitoring–control loop.** The architecture comprises object-level scientific search and meta-level metacognitive regulation. The object level includes a Target Tree that organizes targets, subtargets, local strategies, and subideas; an Idea Graph that records ideas and their lineage; and an Evidence State that retains experimental results, literature knowledge, and expert input. The meta level includes a Cognitive State that maintains a selective representation of object-level scientific understanding alongside monitoring-derived assessments, and a Cognitive Repertoire that provides reusable methodological heuristics and Cognitive Operators. Monitoring and control coordinate the two levels: the Target Tree guides idea exploration, the Idea Graph reveals gaps encountered during exploration, and the Evidence State grounds evaluation. Monitoring uses these inputs to update the Cognitive State, assessing evidential support, uncertainty, shared dependencies, and their implications for search. Control uses the Cognitive State to select applicable heuristics and operators and guide subsequent scientific actions, enabling scientific understanding and the search for novel ideas to evolve together.

The object level addresses the scientific problem itself, carrying out scientific search for a research question *𝑞*. As in problem-space accounts of discovery, this search moves between knowledge states through local transformations \[3, 1\]. Its state is *𝑋𝑡*= (*𝑇𝑡, 𝐺𝑡, 𝐸𝑡*): the Target Tree *𝑇𝑡*organizes targets and subtargets, the Idea Graph *𝐺𝑡*records ideas and their lineage, and the Evidence State *𝐸𝑡* retains experimental and computational results, literature knowledge, and expert input with their sources. Decomposing targets, generating, transforming, and evaluating ideas, and judging what the evidence supports are object-level operations, as is the integration of these judgments into scientific

understanding.

The meta level assesses how scientific search is proceeding and decides how it should be adjusted \[8\]. It maintains two resources. The task-specific Cognitive State *𝐶𝑡*records what the search has established about the problem and what this implies for further search (Section 2.3.1). The reusable Cognitive Repertoire R contains methodological heuristics, which organize research paths, and Cognitive Operators, which perform local reasoning transformations between knowledge states (Sections 2.3.2–2.3.3). Selecting methods to regulate scientific search is a meta-level decision; applying them to develop targets or ideas is object-level search.

Monitoring and control connect the two levels \[9\]. Monitoring interprets search outcomes and new evidence to update *𝐶𝑡*and assess their implications for further search. Control uses *𝐶𝑡*to decide which target or idea to address, whether to continue, revise, redirect, or stop a branch, and which entries R*𝑡*⊆R to use. Applying these decisions and selected methods updates the object-level search state:



Monitoring (*𝐶𝑡,* R) ⇄ |{z} Control using R*𝑡*

*𝑞*−→

*𝑋𝑡*= (*𝑇𝑡, 𝐺𝑡, 𝐸𝑡*) |{z}

Object-level search

Meta-level resources



Review & Execution −−−−−−−−−−−−−−−→ *𝑜* |{z}

(1) *.*

Output

The index *𝑡*marks logical state changes rather than fixed-duration rounds. A task ends with reviewed ideas or executable plans, or continues to execution and validation, whose results return to the Evidence State (Figure 2).

### 2.2. Object-Level Scientific Search

#### 2.2.1. Target Tree: Decomposing the Research Question

The Target Tree decomposes the research question into more specific targets and subtargets. Its root is *𝑞*, and each node is a target or subtarget that records its scientific requirements and completion criteria. Under a methodological heuristic selected by control, a target is decomposed into subtargets; each subtarget is paired with local strategies for addressing it, and each strategy yields subideas, partial solutions that can later be assembled into complete ideas. This structure follows problemspace accounts in which a problem is reduced to subproblems that are solved by applying operators \[3, 12\]. The tree is not fixed at the outset: as ideas develop, subtargets are added or revised while the root question and its constraints are retained (Section 2.2.2).

#### 2.2.2. Idea Graph: Developing Ideas across Branches

Ideas are the units that Sage-Taiyi evaluates, transforms, and outputs. An idea is a complete proposal specifying a mechanism or design, supporting references, constraints, testable consequences, and the uncertainties to be examined. The Idea Graph records ideas as nodes and their transformations as edges. Ideas enter the graph by assembling subideas from the Target Tree or by direct generation from the research question, with or without a selected heuristic. Because the graph spans target branches, ideas developed for different targets can be compared and recombined.

Five transformations, informed by population-based search and conceptual combination \[15, 16, 17, 18\], produce new ideas. **Merge** consolidates ideas that take similar approaches; **Fuse** combines complementary mechanisms from different ideas after checking that their assumptions and interfaces are compatible; **Diverge** keeps an idea and opens a substantively different branch from it;

**Repair** fixes a defective dependency or a missing interface; and **Evolve** improves an idea while

retaining its core mechanism. Over successive iterations, these transformations can refine ideas and combine strengths developed for different targets. As ideas develop, they can expose requirements that no current target covers, motivating new subtargets in the Target Tree. To keep this development traceable, each new idea is linked to its parents and to the evaluation that motivated it.

#### 2.2.3. Evidence State: Grounding Scientific Understanding

The Evidence State grounds scientific search in external information. It records experimental and computational results, literature knowledge, and expert input, linking each to its source, relevant ideas, and conditions. Using this evidence, the object level forms scientific judgments, for example which mechanisms are supported, under which conditions findings hold, and which explanations conflict. Each judgment retains its evidential grounds, allowing new evidence to inform revisions to relevant judgments and their dependencies while preserving unaffected alternatives. Judgments formed in one branch can also inform reasoning in others. Integrated across branches, these evidencegrounded judgments and their relations form the system’s current scientific understanding of the problem \[19, 20\].

### 2.3. Meta-Level Representations and Resources

While the object level develops targets and ideas, the meta level keeps track of how this search is proceeding and adjusts its course. The meta level regulates scientific search with two resources. The Cognitive State represents the current search and is revised by monitoring as new findings or assessments warrant an update. The Cognitive Repertoire retains reusable method knowledge: methodological heuristics, which organize research paths, and Cognitive Operators, which transform knowledge states.

#### 2.3.1. Cognitive State: Representing the Current Search

Following Nelson and Narens’ account of the meta level as maintaining a dynamic model of objectlevel cognition \[9\], the Cognitive State models the current search. It contains two kinds of content. The first is a selective, source-linked representation of object-level scientific understanding, retaining key findings, competing explanations, necessary assumptions, applicability conditions, and unresolved questions. The second consists of monitoring-derived assessments of the evidential status of key judgments, unresolved conflicts and uncertainties, and dependencies shared across ideas. The former selectively represents what the system currently understands about the scientific problem; the latter assesses how this understanding should guide further search. For example, when several ideas propose different mechanisms but depend on the same untested premise, monitoring records that they share a potential failure condition and that their agreement does not provide independent support.

The two kinds of content describe functions of the state rather than separate storage modules. Monitoring revises both as new evidence and evaluations of ideas emerge (Section 2.4.1), preserving sources and keeping working hypotheses distinct from external evidence. Control uses the revised state to select methods from the repertoire and determine subsequent research actions; their application updates targets and ideas (Section 2.4.2).

#### 2.3.2. Methodological Heuristics: Organizing Research Paths

Methodological heuristics organize complete research workflows. Since the space of possible research paths is too large to search exhaustively, scientists in different disciplines develop characteristic research paradigms that lead them to workable solutions more efficiently \[3, 4, 21, 22\]. Drawing

on these accounts, Sage-Taiyi organizes related reasoning principles into ten methodological heuristics for reusable research workflows (Figure 3 and Table 1). Each heuristic specifies when it applies, how it decomposes a target into subtargets and local strategies, coordinates cognitive operators, and evaluates the resulting ideas.

## Methodological Heuristics

## H?

*Target* *Source* **Analogical**

*Evidence* *Explanation* **Evidence-driven**

*Model* *Consequences* **Model-driven**

## discovery

## discovery

## transfer

*Backward*

H1 H2

*c*

*f(x)*

*Target* *Conditions*

H1 H2 *Rival hypotheses* *Test* **Active hypothesis**

*Search* *Rule* **Constrained search**

*Forward check* **Inverse design**

## and rule induction

## testing

Target

*Decompose Integrate* *Evaluate* **Compositional**

*Original* *Reformulated* **Representation-** **driven reformulation**

## synthesis

*Threshold*

*New access*

*Redesign* *Bottleneck* **Bottleneck-driven**

*Research capability* **Capability-driven** **frontier expansion**

## redesign

Figure 3 | **Methodological heuristics.** The ten heuristics organize recurring strategies for scientific research grounded in evidence, models, analogies, representations, goals, and practical constraints.

These general heuristics are further instantiated with discovery methods summarized from the literature of specific research domains (Section 2.3.4). Control selects heuristics according to the research question and the current Cognitive State \[11\], and the selected heuristics guide the construction of the Target Tree (Section 2.2.1).

Table 1 | Methodological heuristics and their roles in scientific search.

Methodological heuristic Methodological role

Evidence-driven discovery Construct explanations from observations, anomalies, or failed predictions, and identify subsequent tests \[1, 4\]. Model-driven discovery Vary assumptions or conditions in a theory or model, derive new consequences, and examine their scope and testable predictions \[23\]. Analogical transfer Align the relational structures of source and target problems, and transfer mecha-

nisms under target-domain constraints \[24, 25\]. Representation-driven reformulation

Reformulate entities, variables, or relations to open new solution paths, then map results back to the original problem \[26, 27, 28\]. Compositional synthesis Decompose a target into functions, select and integrate compatible components, and evaluate the resulting system \[29, 17\]. Inverse design Infer conditions and subtargets from a required outcome, construct a design, and validate it through forward evaluation \[3\]. Constrained search and rule induction

Explore ideas in a feasible space, and induce testable regularities from successful and unsuccessful instances \[4, 1\]. Active hypothesis testing Select observations or interventions that distinguish competing explanations, and revise hypotheses using the results \[30, 31\]. Bottleneck-driven redesign Identify the active constraint on overall system performance, redesign around it, and examine whether the bottleneck shifts \[32\]. Capability-driven frontier expansion

Use advances in measurement, experimentation, or computation to investigate previously inaccessible questions \[33, 34\].

#### 2.3.3. Cognitive Operators: Transforming Knowledge States

Drawing on problem-space accounts of human problem solving \[3\], Sage-Taiyi defines Cognitive Operators as local reasoning transformations reusable across methodological workflows. Backward

reasoning infers conditions or subgoals from an outcome; inverse design also constructs and validates a design. Mechanism integration aligns existing mechanisms’ interfaces and assumptions to form a candidate; compositional synthesis also decomposes the target and evaluates the system. Operators act on targets in the Target Tree, ideas and evaluations in the Idea Graph, representations and assessments in the Cognitive State, and methods in the Cognitive Repertoire. Informed by process accounts of creative thinking \[35, 36\], we organize operators by their principal function: **Framing**

specifies targets and their requirements; **Constructing** develops and transforms ideas; **Evaluating**

examines their evidential support and testable consequences; and **Learning** uses search outcomes to revise the Cognitive State and refine reusable methodological knowledge in the Cognitive Repertoire. These categories allow overlap, and an operator may act on multiple structures. Each operator specifies applicability conditions, a reasoning procedure, and expected outputs; control selects applicable operators using the task and Cognitive State. Figure 4 illustrates selected operators and their specialization in chemistry and theoretical physics.

## Cognitive Operators (Selected)

## Framing

## Constructing

## Assumption and

## Mechanism integration

## boundary audit

Align interfaces and assumptions

Expose assumptions and

their validity limits.

to integrate mechanisms.

*Chemistry* Equilibrium; catalyst state

*Chemistry* Reaction steps; compatible conditions

*Theoretical Physics* Symmetries; validity boundaries

*Theoretical Physics* Coupled mechanisms; conservation

## Target and metric

## Backward reasoning

## specification

Infer conditions and subgoals

Turn a research aim into

testable requirements.

from a required outcome.

*Chemistry* Product identity, selectivity, purity

*Chemistry* Target molecule → precursors

*Theoretical Physics* Observable precision; constraints

*Theoretical Physics* Response → symmetry and coupling

## Evaluating

## Learning

H1

H H′

H2 **Discriminative**

## Belief and

## prediction

## model revision

Revise judgments in light of new evidence.

Find predictions that distinguish rival ideas.

*Chemistry* Mechanisms → isotope or rate signals

*Chemistry* Revise mechanism; retain observations

*Theoretical Physics* Models → phase, sign, scaling

*Theoretical Physics* Revise parameters; reweight models

## Robustness and

## Transfer calibration

## sensitivity analysis

Locate stability limits by varying conditions.

Calibrate transfer to new

tasks and conditions.

*Chemistry* Temperature, solvent, reagent batches

*Chemistry* New substrates and conditions

*Theoretical Physics* Parameters, boundaries, resolution

*Theoretical Physics* New scales and approximations

Figure 4 | **Selected Cognitive Operators.** Eight representative operators illustrate local reasoning transformations across Framing, Constructing, Evaluating, and Learning. Each card states the operator’s function and gives examples of its specialization in chemistry and theoretical physics.

#### 2.3.4. Domain Instantiation and Feedback Learning

The Cognitive Repertoire combines general heuristics and operators inspired by cognitive science \[3\] and the science of science \[18\] with domain-specific research methods. Figure 5 summarizes their development through domain instantiation and feedback learning.

**Domain instantiation** analyzes classic and representative papers to map general reasoning procedures to domain objects, mechanisms, constraints, and validation requirements. This mapping preserves relational structures while grounding their application in disciplinary knowledge and experimental conditions \[24, 34\]. For example, active hypothesis testing becomes a concrete chemistry procedure when two mechanisms predict different sources for a product atom: isotope-labeling one reactant and examining the product provides a test of their predictions. Entries retain their sources and applicability conditions, distinguishing reported procedures from analytical reconstruction.

**Feedback learning** uses successes, failures, and validation outcomes to refine these entries, drawing inspiration from case-based learning through reuse, testing, revision, and retention \[37\]. Comparisons across cases and disciplines identify recurring reasoning patterns that inform revisions to general heuristics and operators, following the principle of schema induction from concrete exam-

## Cognitive science

## & science of science

## General repertoire

## Domain instantiation

## Methodological heuristics

Applicability · paths · completion

Adapt methods to the domain

## Cognitive Operators

Specify constraints and tests

Framing Constructing

Learning Evaluating

*Update*

## Feedback learning

## Reusable method knowledge

Recurring reasoning patterns

*Compare cases & disciplines*

Refine heuristics & operators

## Domain literature

Classic & representative papers

## Domain repertoire

## Chemistry

Atom sources → isotope-labeling tests Rival mechanisms · reaction conditions

## Theoretical physics

Model assumptions → predictions Symmetries · approximation regimes

*Other domains …*

*Apply & test* *Refine*

## Task experience

Successes · failures · validation

Conditions · outcomes · sources

Figure 5 | **Domain instantiation and feedback learning.** General heuristics and operators are specialized using domain literature. Task feedback refines domain entries; comparisons across cases and disciplines yield reusable knowledge that revises the general repertoire. Transferred experience retains its sources and scope and is re-examined in each new domain.

ples \[19\]. Revised methods can then be instantiated in further domains, with their operating conditions re-examined during transfer, closing the loop.

### 2.4. Regulating Search through Monitoring and Control

Inspired by the monitoring–control framework of Nelson and Narens \[9\] and its extension to reasoning and problem solving \[13\], Sage-Taiyi uses monitoring to update the Cognitive State from search progress and feedback, and control to decide what to investigate next and how. The resulting decisions guide object-level search and, through the research harness, execution and validation.

#### 2.4.1. Monitoring

When targets, ideas, evaluations, or evidence change, monitoring reads the current Cognitive State together with relevant object-level judgments, evaluations, and evidence. It updates the selective representation of scientific understanding and assesses what the changes imply for subsequent search, such as whether current support is sufficient or further work would repeat an unresolved limitation. This provides ongoing verification of evidential support and assumptions, with the assessments recorded in the Cognitive State. Applicable operators from the repertoire support these updates:

*𝐶𝑡*+1 = Monitor(*𝑞, 𝑋𝑡, 𝐶𝑡*; R)*.* (2)

Updates retain sources, assumptions, applicability conditions, and unresolved alternatives, keeping working hypotheses distinct from external evidence. When no revision is warranted, *𝐶𝑡*+1 = *𝐶𝑡*.

#### 2.4.2. Control

Inspired by work on strategy selection as metareasoning \[11\], control combines the Cognitive State’s assessments with the repertoire’s applicability conditions to decide which target or idea to address, whether to continue, revise, redirect, or stop a branch, and which methods to use. For scientific ideation, method selection and the subsequent object-level search update are summarized as:

R*𝑡*= Select(*𝑞, 𝑋𝑡, 𝐶𝑡*+1; R)*,* *𝑋𝑡*+1 = Search(*𝑞, 𝑋𝑡, 𝐶𝑡*+1; R*𝑡*)*.* (3)

Select formalizes method selection within meta-level control; Search denotes the subsequent objectlevel application of the selected entries to the chosen target or idea, retaining changes and their rationale in the Target Tree, Idea Graph, and associated evaluations. Decisions that call for execution or validation are carried out through the harness (Section 2.5); the requested output, stopping rule, and budget govern task termination.

For example, the Cognitive State may indicate that several ideas share an untested premise, so further development along those branches could preserve a common failure condition. Control therefore selects Assumption and boundary audit and Discriminative prediction and calls for a subtarget to examine the premise. Object-level search makes the premise explicit and derives predictions that distinguish whether it holds, providing a basis for validation. Validation results enter the Evidence State and return to monitoring, which revises the state to inform subsequent decisions.

**Algorithm 1** Scientific Discovery through Monitoring and Control in Sage-Taiyi

**Input:** Research question *𝑞*, evidence *𝐸*0, Cognitive Repertoire R, stopping rule, and budget **Output:** Research outputs with supporting evidence and unresolved questions

1: Initialize *𝑇*0 with root question *𝑞*, *𝐺*0 with no ideas, and *𝐶*0 from *𝑞, 𝐸*0 2: Set *𝑋*0 = (*𝑇*0*, 𝐺*0*, 𝐸*0) and *𝑡*←0 3: **while** the stopping rule is unmet and resources remain **do** *𝐶𝑡*+1 ←Monitor(*𝑞, 𝑋𝑡, 𝐶𝑡*; R) 4: Control chooses the next research task and focus using *𝑞*, *𝑋𝑡*, and *𝐶𝑡*+1 5: **if** the task requires scientific ideation **then** 6: R*𝑡*←Select(*𝑞, 𝑋𝑡, 𝐶𝑡*+1; R) 7: *𝑋𝑡*+1 ←Search(*𝑞, 𝑋𝑡, 𝐶𝑡*+1; R*𝑡*) 8: Retain target and idea updates, evaluations, and lineage 9: **else** 10: Refine the task into an execution or validation plan; select tools and skills 11: Execute the planned task and collect results and feedback 12: Form *𝑋𝑡*+1 by linking results to targets and ideas; preserve evidence in *𝐸𝑡*+1 13: **end if** 14: Assess progress against the requested output; set *𝑡*←*𝑡*+ 1 15: 16: **end while** 17: Monitor final outcomes and assess outputs against evidence and applicability conditions 18: **return** outputs, supporting evidence, and unresolved questions

### 2.5. Grounding Scientific Ideation in Real-World Feedback

The research harness translates control decisions into research tasks, invoking ideation when a new explanation or design is needed and otherwise proceeding to execution or validation. It refines the selected task into an executable plan with specified inputs, constraints, and evaluation methods, and selects appropriate tools and skills (Figure 6).

During ideation, the Target Tree and Idea Graph guide subagents to explore multiple promising reasoning paths in parallel. Returned results are linked to relevant targets, ideas, and conditions in the Evidence State. Monitoring uses this evidence to verify intermediate conclusions and update the Cognitive State, which then guides control over subsequent search. This combination of parallel exploration and ongoing verification aligns with the Agentic Orchestration and Agentic Verification capabilities of Sage-A1.5 \[38\].

In our research collaborations, this loop connects Sage-Taiyi’s candidate solutions and search formulations to experiments and simulations, with domain experts participating in idea selection and

validation. Tools such as *Taiyi-Optimizer* support searches within the specified condition or design spaces, while measurements and simulation results inform subsequent research decisions. Detailed experimental results are presented in Section 3. Algorithm 1 summarizes the logical loop; a task ends with reviewed ideas or executable plans, or continues to execution and validation, according to its requested output and resource budget.

## Meta-level monitoring and control

*Guide object-level search, execution and validation*

## Cognitive State

Scientific understanding and monitoring assessments

## Monitoring

*Assess judgments and evidence*

## Research harness

*Research tasks with tools and skills*

## Task planning

## Ideation

Large-scale parallel idea exploration

Executable plans

Ideas

Inputs and constraints

Develop & evaluate ideas

Target Tree ↔ Idea Graph

Evaluation methods

Existing plan: execution or validation

## Cognitive Repertoire

Methodological Heuristics and Cognitive Operators

## Control

*Select targets, methods and branches*

## Execution &

## Evidence State

## validation

Returned results

Human input / Experiment

Sources and conditions

Code / Simulation

Linked to targets & ideas

e.g. Taiyi-Optimizer

Figure 6 | **Monitoring and control across research execution.** Control uses the Cognitive State and Cognitive Repertoire to guide research tasks, method selection, and branch decisions. The harness invokes ideation when a new explanation or design is needed; existing plans can proceed directly to execution or validation. Results enter the Evidence State, while monitoring reads relevant object-level judgments, evaluations, and evidence together with the current Cognitive State to update it. Physical experiments and expert participation follow the corresponding research workflow.

## 3. Experiments

We study Sage-Taiyi through benchmark comparisons and real-world research applications. Taiyi- Bench assesses its scientific ideation capabilities as an AI co-scientist at different knowledge states, through historical rediscovery and open-ended evaluation of idea quality and diversity (Section 3.1). We also evaluate ideation quality and the use of prior research on AgentIdeaBench and IG-Arena (Section 3.2). We then present five applications in *metal catalysis, photochemistry, metamaterials,* *alloy design, and compressor engineering*, showing how Sage-Taiyi helps address practical scientific and engineering problems (Section 3.3).

### 3.1. Evaluating Scientific Ideation with Taiyi-Bench

#### 3.1.1. Experiment Setup

**Taiyi-Bench.** Taiyi-Bench examines AI co-scientists’ ability to propose complete, testable research routes given a scientist’s current knowledge. It reconstructs key scientific decisions and their pre-requisites from recent published studies†as directed acyclic graphs (DAGs), then captures nontrivial decision points central to each study’s key innovations, and creates tasks that progressively disclose

†We select studies first publicly disclosed on or after 1 March 2026, after GPT-5.6-Sol’s reported knowledge cutoff (16 February 2026; OpenAI documentation) to reduce training-data contamination risk.

established decisions.Nodes are selected to capture nontrivial decision points central to each study’s key innovations. Tasks are constructed by progressively disclosing established decisions. At *𝐿*0, systems identify the root scientific problem from broad context; subsequent levels specify the problem and disclose preceding decisions. Our evaluation covers 50 papers and 265 case–level tasks across 10 research domains (*i.e.*, earth science, neuroscience, economics, management, physics, biology, chemistry, environmental science, materials science, and communication engineering). Each task requires *𝐾*self-contained ideas with supporting rationales and discriminating tests. Requesting multiple ideas reflects researchers’ need to compare alternative routes before committing experimental resources and tests whether a system can offer substantively different mechanisms rather than variants of one solution.

**Metrics.** Evaluation combines historical rediscovery and open-ended evaluation. For **Rediscovery**, **(1) Finding** measures identification of the reference root problem at *𝐿*0. At subsequent levels, **(2) Ex-** **act** tests whether one proposal completely recovers the reference decisions evaluated at the given information level. **(3) Coverage** measures the fraction recovered by the proposal set, while **(4) Looka-** **head** measures the largest fraction of eligible target and downstream decisions recovered by an individual proposal. Recovery requires necessary prerequisites to be disclosed or established within the same proposal. For **Open-ended Evaluation**, **(5) Novelty** assesses scientific content beyond prior literature. **(6) Effectiveness** assesses whether the proposed mechanism and discriminating tests address the stated research gap. **(7) Feasibility** assesses necessary capabilities, scientific constraints, and design validity. **(8) Diversity** measures distinct relevant mechanism classes across the proposed ideas. A literature-grounded verifier applies decision-level rubrics and mechanism-equivalence criteria to score these dimensions. Its assessments show good agreement with human expert judgments. Scores are reported on a 0–100 scale, with higher values indicating better performance. The Rediscovery and Open-ended scores each average their four constituent metrics. Overall is the mean of these two scores. We also report **ELO** ratings \[39\] from a Bradley–Terry model \[40\] of task-level pairwise outcomes.

**Baselines.** We compare Sage-Taiyi with ten baseline configurations in three groups: **(1) Direct gen-** **eration**, comprising GPT-5.6-Sol \[41\], Claude-Opus-5 \[42\], and Gemini-3.7-Flash \[43\]; **(2) General-** **purpose harnesses**, comprising Codex \[44\] with GPT-5.6-Sol at high and ultra reasoning settings, and Claude Code \[45\] with GPT-5.6-Sol or Claude-Opus-5; and **(3) Scientific discovery harnesses**, comprising EvoScientist \[46\], AI Scientist-v2 \[47\], and Robin \[7\]. Since this comparison focuses on scientific ideation, we retain the ideation stages of the scientific discovery harnesses and omit their subsequent experiment-execution and report-generation stages.

**Implementation Details.** Sage-Taiyi uses GPT-5.6-Sol at high reasoning effort to facilitate comparison with baseline harnesses using the same base model and reasoning setting. Each system is evaluated on *𝐾*= 10 ideas per task. Base models and reasoning settings are summarized in Table 2.

Table 2 | Configurations used in the Taiyi-Bench evaluation. Parentheses indicate reasoning effort; “/” denotes direct generation without a harness.

Category Harness Model Category Harness Model

/ GPT-5.6-Sol (high) Generalpurpose harnesses

Direct generation

Codex GPT-5.6-Sol (ultra)

/ Claude-Opus-5 (high) Codex GPT-5.6-Sol (high)

/ Gemini-3.7-Flash (high) Claude Code GPT-5.6-Sol (high)

EvoScientist GPT-5.6-Sol (high) Claude Code Claude-Opus-5 (high)

Scientific discovery harnesses

AI Scientist-v2 GPT-5.6-Sol (high) Ours **Sage-Taiyi** **GPT-5.6-Sol (high)**

Robin GPT-5.6-Sol (high)

#### 3.1.2. Experimental Results

**Leading performance across all metrics.** Sage-Taiyi achieves the highest Overall score of 54.0, exceeding the strongest baseline, AI Scientist-v2, by 6.1 points (Table 3). It ranks first across all eight metrics, with Rediscovery and Open-ended scores of 44.6 and 63.3, respectively.

Table 3 | Taiyi-Bench results across 50 articles and 265 case–level tasks. Finding uses *𝐿*0; the other seven metrics use subsequent levels. Avg. (average) denotes the mean of the four metrics within each evaluation group; Overall averages the two group scores. Scores are reported on a 0–100 scale with two decimal places. Bold and underlining mark the **highest** and second-highest unrounded values in each column, respectively. Abbreviations: Find., Finding; Cover., Coverage; Look., Lookahead; Nov., Novelty; Effect., Effectiveness; Feas., Feasibility; Div., Diversity.

Rediscovery Open-ended System Overall Find. Exact Cover. Look. Avg. Nov. Effect. Feas. Div. Avg.

*Direct generation*

GPT-5.6-Sol 72.48 9.30 25.27 23.28 32.58 39.17 66.02 49.32 31.63 46.54 39.56

Claude-Opus-5 72.32 8.02 23.35 21.34 31.26 42.66 58.18 45.78 28.70 43.83 37.54

Gemini-3.7-Flash 66.18 7.44 17.90 17.59 27.28 41.01 56.05 41.13 28.89 41.77 34.53

*General-purpose harnesses*

Codex (GPT-5.6-Sol, ultra) 74.68 11.63 30.18 27.22 35.93 43.74 67.88 49.99 32.11 48.43 42.18

Codex (GPT-5.6-Sol) 71.86 9.30 25.16 23.30 32.41 39.82 65.81 49.55 30.51 46.42 39.41

Claude Code (GPT-5.6-Sol) 78.30 13.95 35.87 33.04 40.29 43.10 67.56 50.21 31.07 47.98 44.14

Claude Code (Claude-Opus-5) 70.90 9.30 23.21 21.88 31.32 43.54 56.95 43.91 27.67 43.02 37.17

*Scientific discovery harnesses*

EvoScientist (GPT-5.6-Sol) 73.62 8.88 26.70 24.23 33.36 40.92 65.33 51.05 28.06 46.34 39.85

AI Scientist-v2 (GPT-5.6-Sol) 72.54 16.74 32.37 31.62 38.32 55.20 87.23 47.73 39.40 57.39 47.85

Robin (GPT-5.6-Sol) 73.31 7.91 24.88 23.07 32.29 42.17 65.26 49.90 27.47 46.20 39.24

**Sage-Taiyi** (GPT-5.6-Sol) **79.70 19.53 40.69 38.55 44.62 70.54 87.81 52.45 42.33 63.28 53.95**

Pairwise comparisons support this aggregate ranking: Sage-Taiyi obtains the highest Elo rating of 1,322.5 and wins 66.3% of comparisons against AI Scientist-v2 (Figure 7). These results show advantages in both recovering established scientific decisions and proposing alternative solutions.

**Stronger recovery of scientific decisions.** Sage-Taiyi shows stronger recovery of established scientific decisions from the knowledge disclosed in each task. Its Coverage and Lookahead scores reach 40.7 and 38.6, exceeding the strongest baseline scores of 35.9 and 33.0; its Exact score is also the highest at 19.5 (Table 3). Because recovered decisions require their prerequisites to be disclosed or established within the same proposal, these results indicate an ability to connect scientific choices with the reasoning needed to support them. Its stronger responses link task constraints, proposed

## (a) ELO ranking

**Sage-Taiyi** **00**

**1,322.5**

AI Scientist-v2 01

1,184.2

Claude Code (GPT-5.6-Sol)

1,074.4

Codex (GPT-5.6-Sol, ultra)

1,038.3

GPT-5.6-Sol 04

955.6

EvoScientist 05

953.7

Robin 06

949.8

Codex (GPT-5.6-Sol)

947.5

Claude-Opus-5 08

906.6

Claude Code (Claude-Opus-5)

867.9

Gemini-3.7-Flash 10

799.5

1,000 1,200 1,400

ELO score

## (b) Pairwise win rates (%)

**66 79 85 87 88 85 89 89 87 91** -

- 66 71 80 78 76 78 77 81 84

13 28 - 52 65 65 64 67 72 73 81

11 23 42 - 61 58 63 61 67 71 76

15 29 31 - 48 50 46 56 62 71

16 28 35 44 - 45 50 56 62 71

20 29 31 44 47 - 47 55 61 68

16 27 33 48 46 48 - 55 57 68

18 25 28 38 38 41 38 - 56 65

15 21 26 32 33 34 35 40 -

11 14 20 25 25 26 27 29 38 -

Opponent (column ID)

Figure 7 | **ELO ranking and pairwise win rates. (a)** ELO scores for all 11 systems. **(b)** Empirical win percentages of the row system against the column system, with ties retained in the denominator. Both panels use descending ELO order and shared IDs; black outlines mark Sage-Taiyi (00).

mechanisms, and subsequent design decisions into coherent research routes. Section 3.1.3 provides a detailed example.

**More novel and diverse ideas.** Sage-Taiyi’s clearest advantage is Novelty: its score of 70.5 exceeds AI Scientist-v2’s 55.2 by 27.8% (Table 3). Its leading Diversity score of 42.3 further indicates a broader range of mechanism-level alternatives. Qualitatively, its stronger proposals reconsider assumptions or combine complementary mechanisms, explaining how the resulting ideas address the research gap and what predictions could distinguish them. Sage-Taiyi also ranks first in Effectiveness (87.8) and Feasibility (52.4). Together, these results are consistent with Sage-Taiyi’s structured search: the Target Tree tracks scientific requirements, while the Cognitive Repertoire and Idea Graph support the development of diverse alternatives. Monitoring and control use updated assessments to guide subsequent target and method selection.

**Higher quality in less time.** Sage-Taiyi achieves higher scores in both evaluation groups with 29.9 minutes of recorded generation time, compared with 39.3 minutes for AI Scientist-v2 and 44.8 minutes for Codex (ultra) (Figure 8). Its quality advantage therefore accompanies shorter generation times than these two baselines. Parallel exploration of independent research branches allows diverse alternatives to be developed concurrently, helping limit wall-clock generation time. Direct generation and several other harnesses finish faster but achieve lower scores.

## Sage-Taiyi

## a  Rediscovery

**(29.9 min)**

Claude Code (GPT)

(6.6 min)

AI Scientist-v2

40

(39.3 min)

Codex (ultra)

35

(44.8 min)

Robin (4.3 min)

GPT-5.6-Sol

(2.4 min)

EvoScientist (25.6 min)

Codex (high)

Claude Code (Claude) (6.9 min)

(3.9 min)

30

Claude-Opus-5

(5.2 min)

Gemini-3.7-Flash

(1.5 min)

Mean generation time (min, log scale)

## Sage-Taiyi

## b  Open-ended

**(29.9 min)**

AI Scientist-v2

(39.3 min)

Codex (ultra)

Claude Code (GPT) (6.6 min)

(44.8 min)

GPT-5.6-Sol

Robin (4.3 min)

(2.4 min)

45

Codex (high)

EvoScientist

(3.9 min)

(25.6 min)

Claude-Opus-5

Claude Code (Claude) (6.9 min)

(5.2 min)

Gemini-3.7-Flash

(1.5 min)

Mean generation time (min, log scale)

Figure 8 | **Scientific ideation quality and generation time on Taiyi-Bench.** (a) Rediscovery and (b) Open-ended scores, each averaging four metrics. Both panels report mean generation time over all tasks. Crosses mark time–score coordinates; circle diameters scale with time. Generation time is plotted on the horizontal logarithmic axis and score on the vertical linear axis.

**Performance across fields and knowledge states.** Among the four systems shown, Sage-Taiyi achieves the highest Overall score in all ten disciplines, with leads of 1.9 to 9.4 points over the strongest baseline in each discipline (Figure 9a). It also achieves the highest score at every level, from *𝐿*0 to *𝐿*8 (Figure 9b).

## (a) Overall by discipline

Earth sci.

40–60

Comm. eng.

Neurosci.

35–55

45–60

Econ.

Mater. sci.

45–65

40–60

Mgmt.

Env. sci.

35–55

40–60

Physics

Chem.

35–60

35–50 Biology

30–45

## (b) Overall by level

L0 70–85

L1 30–50

L8 60–80

L2 30–50

L7 40–75

L3 30–50

L6 45–80

L4 L5 35–60 35–60

Sage-Taiyi AI Scientist-v2 Claude Code Codex (ultra)

Figure 9 | **Scientific ideation across disciplines and information levels. (a)** Overall across ten disciplines, calculated as the mean of Rediscovery and Open-ended scores. **(b)** Overall across *𝐿*0–*𝐿*8, using Finding at *𝐿*0 and the seven-metric mean thereafter. Later levels differ in task count and targets. In both panels, the gray labels give each spoke’s linear score range from center to rim, shared by all four systems. All four systems use GPT-5.6-Sol.

#### 3.1.3. Case Study

We use Sage-Taiyi’s trajectory on a communication engineering task at *𝐿*2 in Taiyi-Bench to illustrate how its key design components organize scientific exploration (Figure 10). The question *𝑞*is *how*

*to recover baseband data in an approximately 200 GHz link under terminal device, bandwidth, and* *real-time processing constraints* \[48\]. The decision targeted at *𝐿*1 is supplied as background at *𝐿*2: *residual-carrier single-sideband modulation (RC-SSB) retains a same-pump carrier that co-propagates* *with the data sideband, giving them correlated phase disturbances*. The remaining challenge is *to turn* *this shared phase history into a stable, economical receiver*. The figure connects object-level search *𝑋𝑡*= (*𝑇𝑡, 𝐺𝑡, 𝐸𝑡*), the Cognitive State *𝐶𝑡*, and the Cognitive Repertoire R, highlighting how scientific search and scientific understanding develop together through monitoring and control.

**Object-Level Scientific Search.** Three methodological heuristics are selected to guide research paths and target decomposition: Representation-driven reformulation, Compositional synthesis,

and Bottleneck-driven redesign. The Target Tree decomposes the receiver problem into *where* *carrier–data phase noise should cancel, how residual phase ambiguity should be resolved, and how* *to allocate power between carrier and data* (Figure 10a). Local strategies lead to *balanced detection* *of carrier–data cross terms* (I29), *decoder-assisted phase inference* (I51), and *experimental carrier-to-* *signal power ratio (CSPR) selection using BER and locking range* (I61). Compositional synthesis organizes these complementary branches toward a complete receiver; individual operators perform local transformations along this path. The proposals have retained subidea-composition sources; the displayed subtarget and strategy wording provides a readable reconstruction of those sources.

The Idea Graph compares *digital conjugation* (I01), *analog carrier multiplication* (I06), and *differential* *delay interference* (I08) with *injection-locked carrier regeneration* (I02). I02 *uses the weak residual* *carrier to seed a slave distributed-feedback laser, then beats the regenerated reference with the data* *sideband on one photodiode*. The figure uses Diverge to illustrate this change of reference function.

Its subsequent Repair adds *the sideband-reflection interface* to I02 (I11), and Fuse combines I11 and I61 into I12: single-PD detection via injection locking and sideband reflection, with CSPR optimized for *signal quality and locking margin*. These links are reconstructed; I02 was generated directly from the question and exported as F02.

**Monitoring and Control.** Monitoring updates the Cognitive State as ideas develop, assessing both the scientific understanding represented by the proposals and its implications for further search. At *𝑡*= 0, the comparison concerns *how the initial alternatives use the residual carrier*: digital and analog multiplication use an extracted reference, while balanced detection requires sufficient reference power. Assumption and boundary audit assesses their shared dependence on a passive reference and whether further development would preserve that limitation. At *𝑡*= 1, monitoring examines the regenerated-reference route, retaining *sufficient seed power, appropriate detuning, and polariza-* *tion matching* as applicability conditions and identifying *the cost of a separate filtering path*. These successive updates retain task-specific understanding, unresolved dependencies, and their evidential status in *𝐶𝑡*.

Control uses these assessments, together with the applicability conditions of entries in R, to select the next search focus and reasoning methods. At *𝑡*= 0, Representation-driven reformulation directs attention to using *the residual carrier as a seed for an actively regenerated reference*, motivating a new subtarget. At *𝑡*= 1, control selects Mechanism integration to align the interfaces and operating assumptions of *reference regeneration, sideband reflection, and experimental CSPR* *selection using BER and locking range* in one receiver candidate. The corresponding target and idea transformations are object-level applications of these decisions. Discriminative prediction and

Robustness and sensitivity analysis guide tests involving *broad- versus narrow-linewidth sources, beat-* *note and relative-phase stability, and removal of frequency-offset and carrier-phase estimation*. This connects assessments of the current search to specific requirements for subsequent idea construction and testing, making the respective roles of monitoring and control concrete.

**Comm. Eng. · 02-L2** **A Object-Level Scientific Search**

**Target Tree** targets, subtargets and local construction

## Research question

The transmitter keeps a residual carrier that shares the data's phase noise. How can a terminal receiver use it to recover data at 200 GHz?

## Selected heuristics

Representation-driven reformulation Compositional synthesis Bottleneck-driven redesign

## Subtarget

## Subtarget

## Subtarget

Where should carrier–data phase noise cancel?

How to resolve residual phase ambiguity?

How to allocate power between carrier and data?

## Local strategy

## Local strategy

## Local strategy

Passive 90° hybrid, balanced pairs

Decoder feedback on phase

CSPR selection using BER and locking range

**I29 Balanced pairs** Read Re/Im of the cross term.

**I51 Decoder loop** Coding narrows phase ambiguity.

**I61 CSPR co-design**

Balance signal quality and locking margin.

## New subtarget requested by control

Regenerate a strong reference at the receiver instead of fixing its strength at the transmitter.

## B Meta-Level Metacognitive Regulation

**t = 0: candidate ideas → new subtarget → I02**

## Candidate ideas

**I02 Injection locking** ... the seed is injected into a commercial DFB and turns from a weak reference into a high-power in-phase regenerated carrier, which beats with the data sideband on a single high-speed photodiode ... removing frequency-offset and carrier-phase estimation. ... \[tr.\]

**I01:** multiply the data by the conjugate carrier after the ADC. **I06:** do the same multiply before the ADC. **I08:** cancel phase between adjacent symbols. **I29:** balanced pairs give Re/Im(d r\*) but need enough reference power. \[tr.\]

## Control: select operator Monitoring Monitoring

Representational change new subtarget; I06 → I02

## Existing understanding

## Updated state

... + Carrier and sideband share one phase history; their relative jitter is synchronous. ...

Assumption and boundary audit ~ The shared premise is untested; agreement among I01–I29 gives no independent support.

~ Independent LO with FOE/CPE exceeds the terminal budget. ... ~ Every idea treats the residual carrier as a passive pilot whose strength is fixed at the transmitter.

Representational change + The residual carrier can seed a laser, not only serve as a pilot. ... + Add subtarget: regenerate the reference at the receiver.

**Idea Graph** ideas and transformation lineage

**I01 Digital** Cancel phase after the ADC.

**I06 Analog** Multiply by the carrier before the ADC.

**I08 Optical** Cancel phase in a delay interferometer.

## Diverge

*cancellation moves earlier →*

**I02 Injection locking** The residual carrier locks a slave DFB; it beats with the data on one PD.

**I11 Reflected** **sideband** The slave laser's facet reflects the data sideband back to the same PD.

## Repair

## Fuse

**I61 CSPR co-design**

Balance signal quality and locking margin.

**I12 RCM–IL** **Parallel routes** **receiver** **retained** I01, I06, I08 and I29 remain in the graph.

## o

Single-PD detection via IL and sideband reflection, with optimized CSPR

**Judge: I02 recovers the paper's receiver decision**

**t = 1: I02 → I11; I11 + I61 → I12**

## Two compatible interfaces

**I12 RCM–IL receiver** The RC-SSB light enters the slave DFB through one circulator. The locked laser amplifies the residual carrier while its high-reflectivity facet reflects the sideband; both beat on one PD. CSPR is chosen to balance signal quality and locking range.

I11: The slave laser's facet reflects the data sideband; injection locking regenerates the carrier reference. I61: CSPR is experimentally selected using BER and locking range to balance signal quality and locking margin.

**I02**

## Control: select operator

Mechanism integration Align interfaces; I11 + I61 → I12

**New I02 readout** Discriminative prediction + Injection locking forces the slave to follow the seed's frequency and phase. Assumption and boundary audit

## Predictions to test

Discriminative prediction + 4 MHz DFB and narrow-linewidth ECL should give similar BER. + With FOE/CPE removed,

~ Locking needs detuning within the locking range, enough injection and matched polarization. ~ A separate filter path offsets the minimalist gain. − Locking alone guarantees synchronization.

decisions survive; without locking they fail. + Before locking the beat note drifts; after locking it is stable. Robustness and sensitivity analysis − BER alone proves injection locking. ~ Short-range 200 GHz link; QPSK / 16-QAM.

Figure 10 | **Scientific search and metacognitive regulation on a communication engineering** **task (***𝐿*2**). (a)** Target Tree and Idea Graph; **(b)** monitoring and control. I: idea; *𝑜*: output. Target/strategy wording, I11/I12, state updates and evolution links are reconstructed; I02 was question-direct and exported as F02. Green (+): added understanding; Yellow (∼):

scope/uncertainty; Red (−): excluded inferences, struck through but retained. Boxes mark heuristics/operators; blue/navy inter-level arrows mark monitoring/control. RCM/RC-SSB: residual-carrier modulation/single-sideband form; IL: injection locking; PD: photodiode; CSPR: carrier-to-signal power ratio; BER: bit-error rate; \[tr.\]/ellipses: translated/omitted text.

### 3.2. Evaluation on AgentIdeaBench and IG-Arena

**Benchmarks.** We also evaluate Sage-Taiyi’s scientific ideation capabilities on two recently introduced benchmarks, AgentIdeaBench \[49\] and IG-Arena \[50\], and report results using their respective scoring frameworks. AgentIdeaBench combines ratings of originality, impact, feasibility, clarity, and specificity into a weighted score. IG-Arena uses the Population-Evolution Score (PES) to assess how well a proposal builds on prior research and opens a productive direction for follow-up through three dimensions, Heredity, Variation, and Selection.

**Evaluation setup.** We evaluate Sage-Taiyi on 40 AgentIdeaBench subfields with agent-controlled literature search and on all 30 IG-Arena frontier questions across ten scientific domains using Question-setting inputs. In both evaluations, Sage-Taiyi chooses its own search queries and which papers to consult. For IG-Arena, it submits its top-ranked proposal for each question. The benchmark’s reference library and lineage graph are withheld during generation.

Table 4 | Local AgentIdeaBench results. All systems use GPT-5.6-Sol. The weighted mean uses the dimension weights from Mo et al. \[49\]. **Bold** and underlining indicate the highest and second-highest scores in each column, respectively.

System Originality Impact Feasibility Clarity Specificity Weighted mean

AI Scientist-v2 6.900 6.275 6.625 7.950 7.750 6.852 Codex 6.897 6.256 6.205 8.000 7.872 6.786 Claude Code 6.850 6.150 5.825 7.800 7.675 6.634 **Sage-Taiyi** **7.300** **6.525** **7.050** **8.100** **8.175** **7.195**

**Results.** On AgentIdeaBench, Sage-Taiyi achieved a weighted mean of 7.195, compared with 6.852 for AI Scientist-v2, the strongest local baseline in the current results (Table 4). Sage-Taiyi had the highest mean on all five dimensions, with originality and feasibility scores 0.400 and 0.425 points higher than AI Scientist-v2, respectively. On IG-Arena, Sage-Taiyi obtained a mean PES of 87.634 in our evaluation. Figure 11a also shows four published reference scores from the Question setting.

## (a) IG-Arena scores

Mean Population-Evolution Score (PES)

95

90

**87.6**

84.1

82.9

80

79.4

78.4

60

AI Scientist-

Claude

CoI-Agent\*

Codex\*

## Sage-Taiyi

v2\*

Code\*

## (b) Case study

## Fault-tolerant quantum computing

## Cognitive State update

"... logical error scaling with code distance is a key experimental criterion ... real-time decoding latency and rare correlated events still limit scaling ..."

d = 3 d = 5 d = 7

## Bottleneck-driven redesign

Frame committed

"... non-Clifford gates proceed only when the logical frame has been committed and a quality-tagged resource state can arrive before the deadline ..."

## T AND

State on time

## Proposed end-to-end test

Joint rule

"... replay complete event traces at increasing problem sizes ... compare the full closed loop with sizing based only on

## Compare

completion

Mean T rate

average T-state throughput ..."

Matched failure budget

Figure 11 | **IG-Arena results and fault-tolerant quantum computing case. (a)** Mean PES on a truncated axis. All systems use GPT-5.5. Asterisks mark published Question-setting scores \[50, Fig. 6b\]. **(b)** Sage-Taiyi uses surface-code evidence to propose a gate scheduling rule that coordinates decoding and resource-state delivery, with an end-to-end test at a matched failure budget.

**Case study on fault-tolerant quantum computing.** Sage-Taiyi independently retrieved key papers from the IG-Arena reference library (Figure 11b). In updating its Cognitive State, it organized the evidence around a key progression in surface-code research, from observing lower logical error rates at larger code distances to demonstrating sustained error suppression below threshold \[51, 52\]. It distinguished the evidence for logical memory from the additional requirements of executing a full fault-tolerant algorithm. Bottleneck-driven redesign focused the search on whether real-time decoding and the supply of quantum resource states could both keep pace with gate operations. Compositional synthesis then brought them into a single scheduling rule. A gate that consumes a resource state can proceed only when the relevant decoding result has been committed and the state can arrive by the gate deadline. The proposal specifies an end-to-end comparison with a design sized by average resource-state throughput, testing whether the scheduling rule improves the probability of completing the computation within the same failure budget.

### 3.3. Real-World Scientific Discovery

We apply Sage-Taiyi to five real-world research challenges spanning metal catalysis, photochemistry, metamaterials, alloy design, and compressor engineering, translating scientific ideas into new reaction routes, experimentally realized materials, and improved engineering designs. Across these collaborations, Sage-Taiyi helps develop catalytic transformations, overcome restrictive design constraints, and identify effective combinations of composition, processing, and geometry. These advances connect scientific exploration to measurable outcomes, from higher reaction yields and material strength to improved electromagnetic and aerodynamic performance (Table 5).

Following the research harness described in Section 2.5, Sage-Taiyi develops candidate solutions and specifies the variables, objectives, and constraints needed for execution. Domain experts participate in selecting promising ideas and validating their implementation, while Taiyi-Optimizer searches the resulting condition or design spaces. Experimental measurements and simulation results return as evidence, informing subsequent revisions to ideas, conditions, and constraints. This workflow extends Sage-Taiyi’s monitoring–control loop to practical research: experimental and simulation results inform assessments of research progress and guide subsequent decisions about what to investigate and how to proceed.

Table 5 | Scientific contributions and outcomes across five real-world research collaborations.

## Research area

## Scientific contribution and outcome

Developed a cobalt-catalysed route to tetrasubstituted allenyl ketones, raising the Metal catalysis model-reaction yield from trace amounts to **84%** through reaction-condition optimization.

Developed a photocatalytic route to site-selective allylic amination with heteroaryl Photochemistry amines, increasing the model-reaction yield from **13% to 69%**.

Designed a multilayer electromagnetic filter and relaxed a restrictive thickness Metamaterials constraint, achieving simulated average transmission of **6.2% in the stopband** and **94.5% in the passband**.

Jointly designed and optimized magnesium-alloy composition and heat treatment, Alloy design producing an alloy with a mean measured tensile strength of **342 MPa**.

Compressor Developed and refined a centrifugal-compressor design, achieving a CFD-evaluated engineering impeller efficiency of **91.5%** at a pressure ratio of **4.0**.

#### 3.3.1. Metal Catalysis: Earth-Abundant Metal-Catalyzed Carbonylation

**Problem statement.** Unsymmetrical ketones are widespread in pharmaceuticals, agrochemicals and functional materials, and carbonylation with carbon monoxide offers an atom-economical route to assemble them from two different carbon fragments and a C1 unit. The central challenge is chemoselectivity, because the two fragments must be joined at the same carbonyl carbon in a cross-selective manner while the formation of symmetrical ketones is suppressed. Earth-abundant metal catalysts would improve the practicality of this approach, but achieving high cross-selectivity with such catalysts remains difficult when both carbon partners are activated through similar pathways at the same metal centre.

## Cobalt-catalyzed carbonylation

## a Reaction design

How to achieve carbonylative alkylation? Nucleophilic and radical carbonylation

O

O

Catalyst Organozinc

Literature searching Agent proposed Condition generation Reasoning pathway activation model

O

C(*sp3)* C(*sp2)* \[M\]

C(*sp2)* C(*sp3)*

C

+ C O

## b Agent proposed substrate type

EtO2C

Br

Me

+ + C O ZnR

+

F F

c **Agent proposed potential chemical space for conditional optimization**

## Catalyst Organozinc Ligand

## Solvent

THF Et2O 2-Me-THF 1,4-Dioxane DCE DCM DMF DMSO

bpy 6,6'-Di-tert-butyl-2,2'-bipyridine (dtbpy) 1,10-Phenanthroline 2,6-Bis(1H-imidazol-2-yl)pyridine 2,6-Bis(1H-pyrazol-1-yl)pyridine 2,6-Dimethyl-3,5-di(1H-pyrazol-1-yl)pyridine ......

EtZnOPiv EtZnOAc EtZnOAd EtZnBr EtZnCl

Co(acac)2 Co(acac)3 Co2(CO)8 CoCl2 CoBr2 CoBr2· DME CoI2

## d Representative examples in substrate scope

Me

## O

F EtO2C

O

F

O

O Me

Me

CO2Me

N

F

Me

6: 40% from Flurbiprofen derivative

7: 74% from Pyriproxyfen derivative

C(*sp3)* ZnR

Cobalt

Ligand Tempture

+ C(*sp2)*

Solvent

OMe

Me

O

Catalyst

Me

Ligand

-

Solvent

F F

OMe

Me

EtO2C

## Initial conditions

## Optiminized conditions

10 mol% CoBr2

10 mol% Co(acac)2

12 mol% **L20**

12 mol% dtbpy

Bayesian optimization

EtZnBr

EtZnOPiv

THF 23 °C

THF 23 °C

12 h

12 h

Yield of 5: Trace

5: 84%

Me

Me

Me

## O

## O

- Me

F

- Me

F

F

F

F

F3C

F

OAc AcO

Br

N

AcO O

O

AcO

N N

OAc

**L20**

8: 86% from Salicin derivative

Figure 12 | **Cobalt-catalysed carbonylation: reaction design and experimental outcomes.** Panels a–d show the activation model, model reaction, condition space and initial/optimized conditions, and bioactivemolecule derivatives with ligand L20. Yields are isolated.

**Implementation.** For this scientific question, Sage-Taiyi proposed several activation strategies (Figure 13a). One of them adapts the **synchronous recognition strategy** previously reported for the synthesis of unsymmetrical ureas \[53\], in which the two coupling partners are differentiated by distinct activation modes. Sage-Taiyi proposed that metal-mediated carbonylation and radical carbonylation could operate cooperatively at a cobalt centre to achieve this differentiation in ketone synthesis. In the metal-mediated branch, a carbon nucleophile such as an organometallic reagent attacks a CO-ligated Co(III) centre, forming an acyl–cobalt intermediate through nucleophilic carbonylation. In the radical branch, a carbon radical generated from the second coupling partner couples with this intermediate to deliver the unsymmetrical ketone.

## (a)

## Mechanistic Hypothesis

## Acyl–cobalt / allenyl radical coupling

An organozinc nucleophile attacks CO ligated to Co(III), forming an acyl–cobalt intermediate by nucleophilic carbonylation. An electron-deficient radical, generated from a halide, adds to a 1,3-enyne to give a nucleophilic allenyl radical. Coupling with the acyl–cobalt intermediate affords an unsymmetrical allenyl ketone.

## Strategy

Synchronous recognition

Distinct nucleophile and radical activation \[9\]

## Mechanistic Hypothesis

Chiral pincer–cobalt radical relay \[1\] Co(I) XAT → alkene addition → acyl substitution

## Mechanistic Hypothesis

## Strategy

**Light-gated acyl–cobalt capture \[4,5\]** Dark-phase CO insertion builds an acyl pool. 4DPAIPN / amine reduction releases alkyl radicals from pyridinium salts; light pulses also remove excess CO before acyl capture.

Persistent acyl pools

and timed radical

delivery \[4–6\]

## Research Problem

3d-metal-catalyzed CO carbonylation to unsymmetrical ketones

## Mechanistic Hypothesis

Electrogated acyl–nickel capture \[5,6\] Acyl–Ni intermediates + controlled radical supply → coupling

## Mechanistic Hypothesis

**Acyl-first cobalt / alkene insertion \[1,6,7\]**

Load cobalt before CO insertion, then let the alkene enter the acyl–Co bond. Proton transfer releases the ketone and restores the coordination state for another turnover.

## Strategy

Ordered CO insertion and catalyst regeneration

\[1,6–8\]

## Mechanistic Hypothesis

Substrate-first carbonylative Negishi \[8\] Ni–aryl → acyl–Ni → organozinc transmetalation → ketone

## Strategy

## Mechanistic Hypothesis

...

## (b)

## Experimental Plan

1. Screen Co/ligand, R2ZnOPiv and CO pressure; map enyne selectivity. 2. Use 13CO and IR to trace acyl formation; compare preformed acyl–Co reactivity. 3. Apply radical clocks / traps; quantify allenyl vs propargyl product ratios. 4. Use EPR / XAS to probe cobalt species and assess catalyst-state changes.

*Proposed mechanistic tests*

## References

\[1\] Pincer-cobalt boosts divergent alkene

carbonylation under tandem

electro-thermo-catalysis.

*Nature Communications 2025.*

\[2\] Palladium-catalyzed four-component domino

sulfonylation and carbonylation of 1,3-enynes at

room temperature.

*Organic Chemistry Frontiers 2024.*

\[3\] Nickel-Catalyzed Reductive

1,4-Alkylacylation of 1,3-Enynes Enabling

Synthesis of Allenyl Ketones.

*Organic Letters 2025.*

\[4\] Photoredox-Induced Deaminative

Radical-Cationic Three-Component Couplings

with N-Alkylpyridinium Salts and Alkenes.

*ChemPhotoChem 2021.*

\[5\] The Persistent Radical Effect in Organic

Synthesis.

*Angew. Chem. Int. Ed. 2020.*

\[6\] First-Row Transition-Metal-Catalyzed

Carbonylative Transformations of Carbon

Electrophiles.

*Chemical Reviews 2019.*

\[7\] Preparation of polyfunctional ketones by a

cobalt(II) mediated carbonylation of organozinc

reagents.

*Tetrahedron Letters 1995.*

\[8\] Nickel-catalyzed carbonylative Negishi

cross-coupling reactions.

*Tetrahedron Letters 2008.*

\[9\] Synchronous recognition of amines in

oxidative carbonylation toward unsymmetrical

ureas.

*Science 386, 776–782 2024.*

...

R1 R2 R3 R4 R5 R6 R7 R8 R9 R10

100

Yield

Best so far

Evaluation

Figure 13 | **Cobalt-catalysed carbonylation: workflow and optimization. (a)** Strategies, mechanistic hy-

potheses and proposed tests. The highlighted synchronous-recognition route combines nucleophilic carbony-

lation with polarity reversal and acyl–cobalt/allenyl-radical coupling. Branches group candidate mechanisms;

tests remain prospective. Workflow references are numbered locally. **(b)** Thirty-five evaluations across ten

rounds; points show yields and the line tracks the cumulative best, reaching 84%. The reaction and conditions

appear in Figure 12.

To access the carbon radical required in the radical branch, Sage-Taiyi further proposed a **polarity-**

**reversal strategy**, in which an electron-deficient radical adds to an alkene to generate a nucleophilic

alkyl radical. A subsequent literature analysis by Sage-Taiyi showed that 1,3-enynes, which form

C(sp2)-centred allenyl radicals upon radical addition, have rarely been employed as radical acceptors

in oxidative carbonylation. On this basis, Sage-Taiyi recommended a cobalt-catalysed redox-neutral

carbonylation in which organozinc reagents serve as nucleophiles, 1,3-enynes as radical acceptors

and electron-deficient halides as radical precursors, affording allenyl ketones (Figure 12). This case

illustrates how Sage-Taiyi narrows a general activation strategy to a specific, underexplored reaction

design through successive rounds of literature comparison.

Literature searching and mechanistic reasoning mapped the proposed activation model onto an

alkylzinc reagent, an allenyl-radical pathway, a cobalt catalyst and CO, and identified the catalyst,

organozinc reagent, ligand, solvent and temperature as the variables for condition generation. The

resulting model reaction couples CO (1), an ethylzinc reagent (2), ethyl bromodifluoroacetate (3)

and the 1,3-enyne 4 to form the tetrasubstituted allenyl ketone 5 (Figure 12, subpanel b). Sage-

Taiyi then defined a chemical space for condition optimization comprising seven cobalt sources, five

ethylzinc reagents with different counteranions, eight solvents and a series of nitrogen-donor ligands

(Figure 12, subpanel c).

The resulting condition space was explored using Taiyi-Optimizer through the workflow described

in Section 2.5, with measured yields from each batch of reactions guiding subsequent condition

selection (Figure 13b).

**Results.** Under the initial conditions (10 mol% CoBr2, 12 mol% dtbpy, EtZnBr, THF, 23◦C, 12 h),

only trace amounts of 5 were formed. Bayesian optimization within this space identified Co(acac)2,

the terpyridine ligand L20 and EtZnOPiv as the optimal combination, **increasing the yield of 5**

**to 84%** while the solvent, temperature and reaction time remained unchanged. The key changes

were the replacement of the bidentate dtbpy with the tridentate L20 and of EtZnBr with EtZnOPiv

(Figure 12, subpanel c). The optimization curve reaches the same 84% yield (Figure 13b). The

optimized conditions were applicable to enynes derived from bioactive molecules and to different

electron-deficient halides, delivering the allenyl ketones 6, 7 and 8 from flurbiprofen, pyriproxyfen

and salicin derivatives in 40%, 74% and 86% yield, respectively (Figure 12, subpanel d).

#### 3.3.2. Photoredox Catalysis: Site-Selective Allylic Amination with Heteroaryl Amines

**Problem statement.** Allylic amines are prevalent in bioactive molecules and serve as versatile inter-

mediates, as the alkene handle allows further elaboration after C–N bond formation. Dehydrogena-

tive C–H/N–H coupling between an alkene and an amine is the most direct route to these motifs,

since it avoids prefunctionalization of either partner and releases only hydrogen. The difficulty lies

in site selectivity: the alkene presents several allylic C–H bonds of comparable strength, and the

intermediate allylic radical can be functionalized at either terminus, so both regio- and positional

selectivity must be controlled.

## Photo-induced allylic amination

## a

## Agent proposed substrate type

Me

H

N

## Co

## PC

N NH2

N

+

Me

Solvent

Blue LEDs

Me

Me

## b

## Reaction design

How to achieve site-selectiv allylic amination with arylamines?

Radical cation addition Cobaloxime-promoted HAT

## Initial condition

## Optiminized conditions

Bayesian

optimization

Me

2 mol% **Ir-1**

5 mol% \[Co(dmgH)2Py2\]PF6

2 mol% **Ir-1**

5 mol% \[Co(dmgH)2Py2\]PF6

DCE

Blue LEDs, 18 h, rt

2 equiv. PhCOOH

PhCF3

Blue LEDs, 36 h, rt

Yield of **11**: 13%

**11**: 69%

Photocatalyst

Agent proposed Literature searching

activation model Condition generation Reasoning pathway

Me

H

Me R Me

H

N

N

+

H

H

R Me

Cobaloxime

Solvent

Additive

+

Figure 14 | **Photocatalytic allylic amination: reaction design and experimental outcomes. (a)** The 2-

aminopyridine model reaction, including initial and optimized conditions. **(b)** The activation model. PC,

photocatalyst; Co, cobaloxime; HAT, hydrogen atom transfer.

**Implementation.** Sage-Taiyi addressed site-selective allylic amination as the scientific question. Its

literature analysis showed that photocatalytic dehydrogenative allylic amination has been established

for aliphatic amines, whereas the corresponding coupling of alkyl alkenes with anilines and het-

eroaryl amines has not been reported. Sage-Taiyi attributed this gap to the lower nucleophilicity and

higher oxidation potential of aromatic amines, and designed an activation mode in which **single-**

**electron oxidation of the amine generates an aminium radical cation** that adds to the alkene,

followed by cobaloxime-mediated hydrogen atom transfer from the resulting carbon radical to install

the alkene and release hydrogen (Figure 15a).

Literature searching and mechanistic reasoning identified the photocatalyst, cobaloxime, solvent

and additive as the variables for condition generation. The proposed model reaction couples 2-

aminopyridine (9) with the 1,1-disubstituted alkene 10 under photoredox and cobalt dual catalysis

to give the allylic amine 11 (Figure 14, subpanel a).

Taiyi-Optimizer explored this condition space using the workflow described in Section 2.5. Measured

yields from each batch of experiments guided the selection of subsequent photocatalyst, cobaloxime,

solvent and additive combinations (Figure 15b).

**Results.** Under the initial conditions (2 mol% Ir-1, 5 mol% \[Co(dmgH)2Py2\]PF6, DCE, blue LEDs,

18 h, room temperature), 11 was formed in 13% yield. **Bayesian optimization raised the yield**

**to 69%**, with the key changes being a switch of solvent from DCE to PhCF3, the addition of 2 equiv.

PhCOOH and an extension of the reaction time to 36 h (Figure 14, subpanel a). The optimization

curve records a best yield of 68.7%, rounded to 69% in the reaction scheme and text (Figure 15b).

## (a)

## Mechanistic Hypothesis

**Aniline radical-cation addition \[1,2\]**

Photooxidize aniline and add its radical cation to

the alkene. Deprotonation and cobaloxime β-HAT

restore C=C; hydrogen evolution closes the cycle.

## Strategy

N-first addition

and β-H removal

\[1–4\]

## Mechanistic Hypothesis

Neutral N-radical addition / elimination \[3,4\]

PCET → N-radical addition → oxidative elimination

## Mechanistic Hypothesis

**Sequential cation gating \[5\]**

Convert an alkene radical cation into an allylic

cation through a sequentially gated pathway,

providing a carbon electrophile for C–N coupling.

## Strategy

Alkene oxidation

polar crossover

\[5,6\]

## Research Problem

## Mechanistic Hypothesis

Chiral π-allylpalladium relay \[6\]

Alkene oxidation → π-allyl–Pd → aniline substitution

Visible-light allylic amination of aniline

with unactivated alkenes

## Mechanistic Hypothesis

**Triplet HAT \[7\] / copper–anilide capture**

Combine triplet thioxanthone HAT with a copper–

anilide receiver for C–N coupling and a quinone

hydrogen sink to close the redox balance.

## Strategy

Allylic HAT and

metal capture

\[7,8\]

## Mechanistic Hypothesis

Photoexcited palladium / aryl HAT \[8\]

Aryl-radical HAT → π-allyl–Pd-mediated C–N coupling

## Mechanistic Hypothesis

## Strategy

...

## (b)

## Experimental Plan

1. Acid/base interventions; quenching

and transient spectroscopy.

2. β-D labeling and hydrogen/isotope

analysis by online GC/TCD.

3. Radical clock and EPR; XAS checks.

4. Cobalt omission and ligand tests.

*Proposed tests for the radical-cation route*

## References

\[1\] Site-selective amination towards tertiary

aliphatic allylamines.

*Nature Catalysis 2022.*

\[2\] Efficient Unimolecular Deprotonation of

Aniline Radical Cations.

*The Journal of Organic Chemistry 2005.*

\[3\] Intermolecular Anti-Markovnikov

Hydroamination of Unactivated Alkenes

with Sulfonamides Enabled by

Proton-Coupled Electron Transfer.

*J. Am. Chem. Soc. 2018.*

\[4\] Intermolecular oxidative amination of

unactivated alkenes by dual photoredox

and copper catalysis.

*Chemical Science 2021.*

\[5\] Allylic Amination of Highly Substituted

Alkenes Enabled by Photoredox Catalysis

and Cu(II)-Mediated Radical–Polar

Crossover.

*Organic Letters 2023.*

\[6\] Merging of Light/Dark Palladium

Catalytic Cycles Enables Multicomponent

Tandem Alkyl Heck/Tsuji–Trost

Homologative Amination Reaction toward

Allylic Amines.

*J. Am. Chem. Soc. 2023.*

\[7\] Hydrogen Atom Transfer (HAT): A

Versatile Strategy for Substrate Activation

in Photocatalyzed Organic Synthesis.

*Eur. J. Org. Chem. 2017.*

\[8\] Asymmetric intermolecular allylic C–H

amination of alkenes with aliphatic amines.

*Science 2022.*

...

Round 1 Round 2 Round 3 Round 4 Round 5

80

Quantified yield

Trace

Best so far

68.7

Evaluation

Figure 15 | **Photocatalytic allylic amination: workflow and optimization.** **(a)** Candidate mechanisms

and proposed tests; the highlighted aniline-based route combines radical-cation addition with cobaloxime-

mediated HAT. Tests remain prospective. Workflow references are numbered locally; the model reaction uses

2-aminopyridine. **(b)** Sixty-one evaluations across five rounds; points show quantified yields, open diamonds

denote trace amounts, and the line tracks the cumulative best. The maximum, 68.7%, rounds to the 69%

reported in Figure 14 and the text.

#### 3.3.3. Metamaterials: Revising Constraints in Electromagnetic Filter Design

**Problem statement.** The metamaterial collaboration targets a multilayer electromagnetic band-stop

filter made from patterned copper on ceramic substrates. The design must suppress transmission

over 8–12 GHz while preserving high transmission over 14.5–15.5 GHz. Achieving both objectives

requires coordinated choices of structural topology and geometric parameters within fabrication

constraints, making the definition of the design space central to the search.

**Implementation.** Sage-Taiyi proposed five configurations: (A) anisotropic strips and patches with an

outer Jerusalem cross; (B) Drude wires with an I-shaped Lorentz ceramic-matrix-composite (CMC)

half-wave wall and an outer Jerusalem cross; (C) a Babinet-complementary loop-and-slot structure;

(D) an in-plane paired four-split-ring-resonator assembly with an outer Jerusalem cross; and (E)

mirrored Jerusalem crosses on opposite sides, an embedded Drude wire grid, and a 6 mm half-wave

feature. Experts selected design B for electromagnetic simulation and optimization. Figure 16a–d

shows the alternatives A, C, D, and E, while panel e shows design B, whose patterned metal masks

are interleaved with three quartz-ceramic substrates.

Fabrication considerations initially fixed the substrate thicknesses while the remaining parameters

were optimized. The first optimization did not produce satisfactory passband performance. Opti-

mization feedback led Sage-Taiyi to identify fixed substrate thickness as a bottleneck and recommend

relaxing this constraint. The team then allowed substrate thickness to vary and repeated the search

with Taiyi-Optimizer in the expanded design space. This sequence illustrates the monitoring–control

loop described in Section 2.4: optimization feedback informs an assessment of the current search

constraints, which guides their revision and subsequent exploration.

Following the research harness in Section 2.5, Taiyi-Optimizer searched ten continuous geometric

variables for the symmetric design. Table 6 defines the variables and their search ranges. The

dielectric-layer thicknesses satisfy *ℎ*1 = *ℎ*3, with total thickness *ℎ*total = *ℎ*1 + *ℎ*2 + *ℎ*3 and middle-

layer fraction *𝑓*mid = *ℎ*2/*ℎ*total; *𝑥*and *𝑦*are orthogonal in-plane directions. The objective maximizes

high passband transmission while penalizing stopband transmission:

*𝑅*meta = *𝑇*pass −1*.*5*𝑇*stop*,* (4)

where *𝑇*pass and *𝑇*stop are the dimensionless band averages of power transmission |*𝑆*21|2, and *𝑆*21 is

the forward transmission scattering parameter.

**Results.** The optimized filter achieved reported average stopband and passband transmissions of

6.2% and 94.5%, respectively. Figure 16f shows a frozen-thickness reference reward of 0.253 and a

final best reward of 0.822 after ten optimization rounds. The optimized configuration and simulated

performance are summarized in Table 6.

Table 6 | Metamaterial search ranges, optimized configuration, and simulated performance. Ranges

specify continuous variables; transmission values are reported band averages.

Quantity / variable Search range Unit / context Best value

Optimization reward *𝑅*meta – Dimensionless 0*.*822

Unit-cell period *𝑝* \[5*.*0*,* 9*.*0\] mm 6*.*5

Jerusalem-cross arm length *𝑎*jc \[3*.*0*,* 5*.*5\] mm 3*.*95

T-bar end-load length *𝑏*jc \[0*.*4*,* 1*.*8\] mm 0*.*95

Jerusalem-cross linewidth *𝑤*jc \[0*.*2*,* 0*.*5\] mm 0*.*30

Drude wire-grating pitch *𝑝𝑤* \[1*.*0*,* 3*.*0\] mm 2*.*15

Drude wire width *𝑤𝑤* \[0*.*2*,* 0*.*5\] mm 0*.*255

I-shaped inclusion neck length along \[0*.*8*,* 3*.*5\] mm 0*.*81

*𝑥*, *𝑙*neck

I-shaped inclusion pad length along \[0*.*5*,* 2*.*5\] mm 1*.*60

*𝑦*, *𝑏*pad

Total dielectric stack thickness *ℎ*total \[3*.*0*,* 6*.*0\] mm 3*.*60

Middle-layer thickness fraction *𝑓*mid \[0*.*15*,* 0*.*60\] Dimensionless 0*.*435

Average stopband transmission – %; 8–12 GHz 6*.*2

Average passband transmission – %; 14.5–15.5 GHz 94*.*5

The expert-designed simple fishbone configuration had corresponding reported stopband and pass-

band averages of 9.5% and 87.4%, compared with 6.2% and 94.5% for the Sage-Taiyi-assisted design.

The transmission spectra in Figure 16g show stopband suppression and high passband transmission

across the five evaluated incidence angles. This case connects topology design with feedback-guided

revision of the optimization space: the initial optimization exposed a restrictive thickness constraint,

and the revised formulation enabled further exploration toward the two spectral objectives.

**(a)** Design A

**(b)** Design C

**(c)** Design D

**(d)** Design E

**(f)** Optimization reward

**(e)** Selected design B

**(g)** Power transmission at TE incidence

Figure 16 | **Metamaterial topology selection and optimization. (a–d)** Alternative designs A, C,

D, and E, with source mask labels and nominal ceramic thicknesses: 2–3 mm for A and C, 2 and 3

mm for D, and three 2 mm layers for E. **(e)** Selected design B: a Jerusalem-cross mask, a Drude-wire

grid with an I-shaped mask, and a mirrored I-shaped mask interleaved with three quartz-ceramic

substrates, each nominally labelled 2 mm; optimized dimensions are given in Table 6. **(f)** Ten-round

reward history. Light-blue points show per-round evaluations, orange points show per-round best

values, and the black line shows the cumulative best. The dashed line marks the frozen-thickness

reference of 0.253; the final best reward is 0.822. **(g)** Power transmission |*𝑆*21|2for transverse-electric

(TE) incidence at 60◦, 62◦, 65◦, 67◦, and 70◦. Shaded target bands are 8–12 and 14.5–15.5 GHz.

The intervening region is labelled as not designed, with dashed connections denoting discontinuous

spectra.

#### 3.3.4. Alloy Design: Composition and Heat Treatment for Cast Magnesium

**Problem statement.** The alloy collaboration seeks a high-tensile-strength magnesium alloy suitable

for sand casting. The problem couples composition with solution treatment, quenching, and ageing:

a promising nominal composition is useful only if a practical processing route can realize the desired

mechanical properties. Cost also enters candidate selection, making the search a joint problem of

performance, processing, and material economy.

**Implementation.** Sage-Taiyi proposed four composition–processing candidates with different de-

sign priorities: strength-priority A, cost/ductility-priority B, lowest-cost C, and experiment-supported

baseline D (Figure 17a). Experts selected design B, Mg–4Y–1Nd–3Gd–0.4Zr, as the starting point

for experimentation. Its proposed heat treatment comprised solution treatment at 500◦C for 14 h

followed by ageing at 200◦C for 120 h. Compositions are expressed in mass percentages (wt.%),

with Mg as the balance.

Following the research harness described in Section 2.5, Taiyi-Optimizer jointly explored alloy com-

position and heat-treatment conditions, with physical synthesis and mechanical testing providing

feedback for subsequent experimental choices. Cost and ductility informed the initial expert selec-

tion; the subsequent optimization maximized a fixed composite objective combining yield strength

(YS), ultimate tensile strength (UTS), and elongation (EL):

*𝑅*alloy = 0*.*35 *𝑛*(YS; 110*,* 210) + 0*.*40 *𝑛*(UTS; 210*,* 345) + 0*.*25 *𝑛*(EL; 3*,* 19)*,* (5)

where

 *𝑥*−*𝑙*

*𝑛*(*𝑥*; *𝑙, ℎ*) = clip



*ℎ*−*𝑙,* 0*,* 1

(6)

*.*

The function *𝑛*(*𝑥*; *𝑙, ℎ*) normalizes a measured property *𝑥*using fixed lower and upper reference

bounds *𝑙*and *ℎ*, with clip limiting the result to \[0*,* 1\]. YS and UTS are measured in megapascals

(MPa), and EL in percent. The objective is maximized, with *𝑅*alloy ∈\[0*,* 1\]. The search varied the

nominal yttrium (*𝑌*), neodymium (*𝑁𝑑*), gadolinium (*𝐺𝑑*), and zirconium (*𝑍𝑟*) contents together with

solution-treatment and ageing temperatures and durations. Table 7 lists the discrete search choices,

units, and final configuration.

**Results.** The best saved nominal configuration, its heat-treatment sequence, and the experimental

outcomes are summarized in Table 7:

**(a)** Proposed compositions and heat treatments

**Aging temperature / time (***◦***C /**

**h)**

## Solution ID Design priority

## Nominal composition (wt.%) treatment

Temperature

Time

(*◦*C)

(h)

225 / *∼*16 (peak-aged); 200 /

A Strength-priority Mg–9Gd–3Y–0.5Zr 515–520 6–8 longer duration

B*∗* Cost / ductility-priority Mg–4Y–1Nd–3Gd–0.4Zr 200 / 120

C Lowest-cost Mg–4Y–0.5Nd–2.5Gd–0.4Zr 200 / 120

Experiment-supported

D Mg–4Y–1Nd–2Gd–0.5Zr 200 / 120 baseline

Conditions are transcribed from the Sage-Taiyi recommendation.

Notes: Mg is the balance in all compositions.

*∗*Scheme B was selected in this work.

**(b)** Optimization reward

**(c)** Stress–strain curve

**(d)** Photographed alloy pieces

Figure 17 | **Magnesium-alloy proposals, material, and evaluation. (a)** Four proposed composi-

tions (wt.%, Mg balance), design priorities, and heat-treatment schedules; the blue row and asterisk

identify selected design B. The table records proposals. **(b)** Three-round reward history for the

frozen composite objective in Eq. 5; the best reward, 0.734, occurs in round two. The grey cross

marks “No measured reward”, not a measured value at its plotted height. **(c)** Supplied stress–strain

curve from a representative test, with an annotated maximum of 340.39 MPa. **(d)** Photograph of

the supplied alloy pieces. The collaboration reports 342 MPa as the mean tensile strength across

repeated experiments; panel (c) shows one representative test at 340.39 MPa.

Table 7 | Magnesium-alloy search choices, best recorded composition and processing conditions, and

experimental outcomes. Discrete choices are shown as sets; nominal and measured compositions,

and repeated-test and single-test results, are distinguished.

Quantity / variable Search range Unit / context Best value

Optimization reward *𝑅*alloy – Dimensionless 0*.*734

Nominal yttrium content *𝑌* {1*,* 2*,* 3*,* 4*,* 5} wt.%

Nominal neodymium content *𝑁𝑑* {1*,* 2*,* 3*,* 4*,* 5} wt.%

Nominal gadolinium content *𝐺𝑑* {1*,* 2*,* 3*,* 4*,* 5} wt.%

Nominal zirconium content *𝑍𝑟* {0*.*1*,* 0*.*2*,* 0*.*3*,* 0*.*4*,* 0*.*5} wt.%; Mg balance 0*.*5

{490*,* 495*,* 500*,* 505*,* 510*,* ◦C

Solution-treatment temperature 515*,* 520*,* 525}

Solution-treatment duration {8*,* 10*,* 12*,* 14} h ◦C

Subsequent ageing temperature {0*,* 200}

{0*,* 24*,* 48*,* 78*,* 102*,* 120*,* 144*,* h

Ageing duration 168*,* 192*,* 216*,* 312*,* 336}

Mg–4.01Y –0.98Nd –1.95Gd –0.5Zr

Mean tensile strength – MPa; repeated tests

Representative maximum stress – MPa; single test 340*.*39

Measured composition – wt.%; Mg balance

The final nominal composition was Mg–4Y–1Nd–2Gd–0.5Zr, refined from the selected design B, with

solution treatment at 500◦C for 14 h and ageing at 200◦C for 120 h. Physical synthesis and testing

yielded a mean tensile strength of 342 MPa across repeated experiments; the representative stress–

strain curve reaches 340.39 MPa (Figure 17c). The composite reward reached its best value of 0.734

in the second optimization round (Figure 17b). This case connects joint composition–processing

design and expert selection to a physically realized alloy, with experimental feedback supporting

further refinement.

#### 3.3.5. Compressor Engineering: Centrifugal Compressor Optimization

**Problem statement.** The compressor-engineering collaboration targets an efficiency improvement

for an existing centrifugal compressor design. The relevant choices couple impeller aerodynamics,

diffuser matching, and mechanical margins. A design that improves one objective can make another

constraint more restrictive, so the initial ideation stage explored different tradeoffs before focusing

on geometric optimization.

**Implementation.** Sage-Taiyi proposed five routes addressing different aerodynamic and mechanical

tradeoffs. The first combined a boreless Ti–6Al–4V backswept splitter impeller with a hybrid diffuser,

targeting an efficiency greater than 0.76 while retaining aerodynamic and mechanical margins. The

second combined a high-solidity impeller with *𝑍*= 18 blades, a larger vaneless diffuser gap, and a

boreless architecture to prioritize slip and structural margin. The third combined stronger backsweep

and high solidity to reduce impeller-exit absolute Mach number and improve matching to a vaned

diffuser. The fourth used inlet prewhirl, a wide-range vaneless or long-gap diffuser, and collector-

gap injection to broaden the stable operating range, with tradeoffs in peak efficiency and mechanical

margins. The fifth reduced the impeller outlet tip speed, *𝑈*2, to reduce centrifugal loading and fatigue

risk, while accounting for diffuser matching and surge margin. Experts selected the first route for

further development.

Initial design considerations covered outlet diameter and width, inlet shroud diameter, blade an-

**(a)** Optimized compressor geometry

**(c)** Blade-to-blade total pressure (Pa)

**(e)** Meridional total pressure (Pa)

**(b)** Optimization reward

**(d)** Blade-to-blade velocity (m/s)

**(f)** Meridional static pressure (Pa)

Figure 18 | **Centrifugal-compressor geometry, optimization, and CFD fields. (a)** Rendering of

the optimized compressor geometry. **(b)** Three-round reward history, reaching an annotated best

of 0.915. **(c,d)** Blade-to-blade total pressure (Pa) and velocity (m/s). **(e,f)** Meridional total and

static pressure (Pa). The revised source panels retain the complete colour scales and units. These

panels contain a geometry rendering and simulation/optimization outputs; the reward is the impeller

efficiency, with a final value of 0.915 (91.5%) at PR = 4*.*0.

gles, and main-blade count. Following the workflow in Section 2.5, Taiyi-Optimizer searched the

permitted geometric combinations, with computational fluid dynamics (CFD) evaluations informing

subsequent parameter refinement. The final CFturbo search focused on four variables: outlet blade

angle *𝛽*2*𝑏*, inlet blade angle *𝛽*1*𝑏*, main-blade count *𝑍𝑚*, and inlet shroud diameter *𝐷*1*𝑠*. Blade angles

follow the CFturbo convention and are expressed in degrees; *𝐷*1*𝑠*is expressed in millimetres. Table 8

gives their search ranges and optimized values. Rotational speed and design mass flow were retained

as design-point context. The resulting refinement reduced blade count and rebalanced the inlet and

outlet angles.

**Results.** The best saved configuration and reported CFD performance are summarized in Table 8:

Table 8 | Compressor search ranges, best recorded configuration, and CFD performance. Blade count

is discrete. The reward is impeller efficiency expressed as a fraction.

Quantity / variable Search range Unit / context Best value

Optimization reward – Efficiency fraction 0*.*915 ◦

Outlet blade angle *𝛽*2*𝑏* \[115*.*6*,* 135*.*6\] 117*.*0 ◦

Inlet blade angle *𝛽*1*𝑏* \[145*.*9*,* 161*.*9\] 153*.*0

Main-blade count *𝑍𝑚* {12*,* 13*,* 14*,* 15*,* 16} Blades

Inlet shroud diameter *𝐷*1*𝑠* \[118*,* 132\] mm 129*.*0

CFD pressure ratio PR – Dimensionless 4*.*0

CFD impeller efficiency – %; CFD result 91*.*5

Across three optimization rounds, the cumulative best CFD impeller efficiency increased from ap-

proximately 90.0% to 91.0% and then 91.5%, corresponding to a final reward of 0.915 (Figure 18b).

The final design achieved a pressure ratio PR = 4*.*0, defined as the ratio of outlet to inlet pressure.

Figure 18a shows the optimized geometry, while panels c–f show blade-to-blade total pressure and

velocity, followed by meridional total and static pressure. This case develops system-level design

alternatives into a selected compressor geometry, with CFD feedback guiding parameter refinement.

**Cross-case interpretation.** Across the five collaborations, Sage-Taiyi develops scientific ideas and

executable search formulations, while the research harness connects them to expert selection, op-

timization, and experimental or simulation-based evaluation. The resulting feedback guides subse-

quent research decisions, linking scientific exploration to practical advances in reactions, materials,

and engineering designs.

## 4. Related Work

**AI Scientists.** AI research agents connect literature review, hypothesis generation, and experimen-

tation in workflows that span computational research \[54, 47, 55, 56\] and laboratory discovery \[7,

57, 58, 59, 60\]. These systems refine hypotheses or intermediate results through critique \[6, 61\],

carry findings forward through persistent memory and shared representations \[46, 62, 63, 64, 65\],

and use execution results or surrogate models fitted to experimental observations to guide further

search \[16, 66, 67\]. Work focused on scientific ideation integrates evidence from prior research,

retrieves and recombines concepts, and checks proposals against existing work \[68, 69, 70, 71, 72\].

Search methods further develop promising ideas by exploring the literature, tracking evolving idea

lineages, or progressively specifying experimental details \[73, 74, 75\]. Evaluations examine comple-

mentary aspects of this process, including the breadth of exploration \[76\], how experts assess ideas

before and after implementation \[77, 78\], and how new proposals build on prior research \[50\]. Sage-

Taiyi focuses on how scientific judgments formed along one branch can inform decisions elsewhere

in the search. Its revisable Cognitive State retains these judgments together with their supporting ev-

idence and the conditions under which they apply, allowing the agent to revisit them when choosing

research targets and methods.

**Cognitive Science-Inspired Agent Design.** Classical research describes problem solving as search

over representations and operators \[3\]; metacognition concerns how this process is monitored and

controlled \[9, 10\]. CoALA organizes memory, internal and external actions, and decision cycles

into a cognitive architecture for language agents \[79\]. Generative Agents uses experience retrieval

and reflection to support planning \[80\]. Reflexion retains task feedback as verbal reflections to im-

prove subsequent attempts \[81\]. Recent work also studies which reasoning methods agents use and

how they select them. *Cognitive Foundations for Reasoning and Their Manifestation in LLMs* analyzes

reasoning in terms of cognitive elements, including metacognitive controls, knowledge representa-

tions, and transformation operations, and finds that models underuse some elements associated with

successful reasoning \[82\]. Chain of Mindset uses a meta-agent to select spatial, convergent, diver-

gent, or algorithmic reasoning modes according to the evolving reasoning state \[83\]. Together with

cognitive-science research on creative thinking, metacognition, and scientific reasoning \[35, 36, 24,

19, 8, 9, 13, 11, 14, 1, 12, 21\], these approaches inform the design of Sage-Taiyi’s Cognitive Reper-

toire and state-dependent method selection. Sage-Taiyi maintains methodological heuristics and

Cognitive Operators in a Cognitive Repertoire and instantiates them for research domains. Monitor-

ing updates the Cognitive State from search outcomes; control uses that state and the repertoire to

select targets and methods, revise the Target Tree, and guide idea evolution in the Idea Graph.

## 5. Conclusion

We presented Sage-Taiyi, a metacognition-inspired architecture that uses accumulated scientific un-

derstanding to regulate scientific search. Through monitoring and control, a revisable Cognitive

State and a reusable Cognitive Repertoire guide target selection, idea development, and validation.

On Taiyi-Bench, Sage-Taiyi leads all eight metrics, achieving an Overall score of 54.0 compared with

47.9 for the strongest baseline. Five expert-guided collaborations further illustrate how its ideas and

search formulations connect to experimental and computational validation across chemistry, mate-

rials science, and engineering.

Future work will refine the Cognitive Repertoire through accumulated research experience and ex-

amine its reuse across domains. Building on this repertoire, Sage-Taiyi will scale multi-agent collab-

oration to explore a broader range of high-value solutions within limited time and iteration budgets,

aiming to improve the efficiency and quality of scientific discovery.

## References

\[1\] David Klahr and Kevin Dunbar. “Dual space search during scientific reasoning”. In: *Cognitive* *science* 12.1 (1988), pp. 1–48.

\[2\] David Klahr. *Exploring science: The cognition and development of discovery processes*. The MIT Press, 2000.

\[3\] Allen Newell, Herbert Alexander Simon, and Herbert Alexander Simon. *Human problem solv-* *ing*. Vol. 104. 9. Prentice-hall, Englewood Cliffs, NJ, 1972.

\[4\] Pat Langley. *Scientific discovery: Computational explorations of the creative processes*. MIT press, 1987.

\[5\] Chris Lu et al. “Towards end-to-end automation of AI research”. In: *Nature* 651.8107 (2026), pp. 914–919.

\[6\] Juraj Gottweis et al. “Accelerating scientific discovery with Co-Scientist”. In: *Nature* (2026), pp. 1–3.

\[7\] Ali Essam Ghareeb et al. “A multi-agent system for automating scientific discovery”. In: *Nature* (2026), pp. 1–3.

\[8\] John H Flavell. “Metacognition and cognitive monitoring: A new area of cognitive– developmental inquiry.” In: *American psychologist* 34.10 (1979), p. 906.

\[9\] Thomas O Nelson. “Metamemory: A theoretical framework and new findings”. In: *Psychology* *of learning and motivation*. Vol. 26. Elsevier, 1990, pp. 125–173.

\[10\] Michael T Cox. “Metacognition in computation: A selected research review”. In: *Artificial in-* *telligence* 169.2 (2005), pp. 104–141.

\[11\] Falk Lieder and Thomas L Griffiths. “Strategy selection as rational metareasoning.” In: *Psycho-* *logical review* 124.6 (2017), p. 762.

\[12\] David Klahr and Herbert A Simon. “Studies of scientific discovery: Complementary approaches and convergent findings.” In: *Psychological Bulletin* 125.5 (1999), p. 524.

\[13\] Rakefet Ackerman and Valerie A Thompson. “Meta-reasoning: Monitoring and control of thinking and reasoning”. In: *Trends in cognitive sciences* 21.8 (2017), pp. 607–617.

\[14\] Stephen M Fleming. “Metacognition and confidence: A review and synthesis”. In: *Annual Re-* *view of Psychology* 75.1 (2024), pp. 241–268.

\[15\] John H Holland. “Genetic algorithms”. In: *Scientific american* 267.1 (1992), pp. 66–73.

\[16\] Alexander Novikov et al. “Alphaevolve: A coding agent for scientific and algorithmic discovery”. In: *arXiv preprint arXiv:2506.13131* (2025).

\[17\] Ronald A Finke, Thomas B Ward, and Steven M Smith. *Creative cognition: Theory, research,* *and applications*. The MIT Press, 1992.

\[18\] Jacob G Foster, Andrey Rzhetsky, and James A Evans. “Tradition and innovation in scientists’ research strategies”. In: *American sociological review* 80.5 (2015), pp. 875–908.

\[19\] Mary L Gick and Keith J Holyoak. “Schema induction and analogical transfer”. In: *Cognitive* *psychology* 15.1 (1983), pp. 1–38.

\[20\] Paul Thagard. “Explanatory coherence”. In: *Behavioral and brain sciences* 12.3 (1989), pp. 435–467.

\[21\] Deepak Kulkarni and Herbert A Simon. “The processes of scientific discovery: The strategy of experimentation”. In: *Cognitive science* 12.2 (1988), pp. 139–175.

\[22\] Lindley Darden. *Theory change in science: Strategies from Mendelian genetics*. Oxford University Press, 1991.

\[23\] Nancy J Nersessian. “Model-based reasoning in conceptual change”. In: *Model-based reasoning* *in scientific discovery*. Springer, 1999, pp. 5–22.

\[24\] Dedre Gentner. “Structure-mapping: A theoretical framework for analogy”. In: *Cognitive sci-* *ence* 7.2 (1983), pp. 155–170.

\[25\] Keith J Holyoak and Paul Thagard. *Mental leaps: Analogy in creative thought*. The MIT Press, 1994.

\[26\] Saul Amarel. “On representations of problems of reasoning about actions”. In: *Readings in* *artificial intelligence*. Elsevier, 1981, pp. 2–22.

\[27\] Stellan Ohlsson. “Information-processing explanations of insight and related phenomena”. In: (1992).

\[28\] Günther Knoblich et al. “Constraint relaxation and chunk decomposition in insight problem solving.” In: *Journal of Experimental Psychology: Learning, memory, and cognition* 25.6 (1999), p. 1534.

\[29\] William Bechtel and Robert C Richardson. *Discovering complexity: Decomposition and localiza-* *tion as strategies in scientific research*. The MIT Press, 2010.

\[30\] Mike Oaksford and Nick Chater. “A rational analysis of the selection task as optimal data selection.” In: *Psychological review* 101.4 (1994), p. 608.

\[31\] Mark Steyvers et al. “Inferring causal networks from observations and interventions”. In: *Cog-* *nitive science* 27.3 (2003), pp. 453–489.

\[32\] Nathan Rosenberg. “The direction of technological change: inducement mechanisms and focusing devices”. In: *Economic development and cultural change* 18.1, Part 1 (1969), pp. 1–24.

\[33\] Derek deS Price. “The science/technology relationship, the craft of experimental science, and policy for the improvement of high technology innovation”. In: *Research policy* 13.1 (1984), pp. 3–20.

\[34\] Nancy J Nersessian. “Model-based reasoning in distributed cognitive systems”. In: *Philosophy* *of science* 73.5 (2006), pp. 699–709.

\[35\] Michael D Mumford and Tristan McIntosh. “Creative thinking processes: The past and the future”. In: *The Journal of Creative Behavior* 51.4 (2017), pp. 317–322.

\[36\] Mathias Benedek et al. “The role of memory in creative ideation”. In: *Nature Reviews Psychology* 2.4 (2023), pp. 246–257.

\[37\] Agnar Aamodt and Enric Plaza. “Case-based reasoning: Foundational issues, methodological variations, and system approaches”. In: *AI communications* 7.1 (1994), pp. 39–59.

\[38\] Wenjie Lou et al. “Sage-A1.5: From Long-Horizon Execution to Scientific Exploration with Capability Composition”. In: *arXiv preprint arXiv:2610.28578* (2026).

\[39\] Arpad E Elo. “The rating of chessplayers, past and present”. In: *(No Title)* (1978).

\[40\] Ralph Allan Bradley and Milton E Terry. “Rank analysis of incomplete block designs: I. the method of paired comparisons”. In: *Biometrika* 39.3/4 (1952), pp. 324–345.

OpenAI. *Models*. Official model documentation. OpenAI API documentation. URL: https://

\[41\] developers.openai.com/api/docs/models.

Anthropic. *The AI for problem solvers*. Claude by Anthropic. URL: https://claude.com/product/

\[42\] overview (visited on 10/08/2026).

Google. *Models*. Gemini API, Google AI for Developers. URL: https://ai.google.dev/gemini-

\[43\] api/docs/models (visited on 10/08/2026).

\[44\] OpenAI. *Codex CLI*. Official product documentation. OpenAI developer documentation. URL: https://developers.openai.com/codex/cli.

Anthropic. *Overview*. Claude Code Docs. URL: https://code.claude.com/docs/en/overview

\[45\] (visited on 10/08/2026).

\[46\] Yougang Lyu et al. “Evoscientist: Towards multi-agent evolving ai scientists for end-to-end scientific discovery”. In: *arXiv preprint arXiv:2603.08127* (2026).

\[47\] Yutaro Yamada et al. “The ai scientist-v2: Workshop-level automated scientific discovery via agentic tree search”. In: *arXiv preprint arXiv:2504.08066* (2025).

\[48\] Yijun Guo et al. “Minimalist terahertz wireless transceiver in integrated photonics”. In: *Nature* *Communications* (2026).

\[49\] Yunxiang Mo et al. “AgentIdeaBench: Benchmarking Scientific Ideation in the Agent Era”. In: *arXiv preprint arXiv:2609.07611* (2026).

\[50\] Yifan Zhou et al. “Ideas Have Genomes: Benchmarking Scientific Lineage Reasoning and Lineage-Grounded Idea Generation”. In: *arXiv preprint arXiv:2607.08758* (2026).

\[51\] Google Quantum AI. “Suppressing quantum errors by scaling a surface code logical qubit”. In: *Nature* 614 (2023), pp. 676–681. DOI: 10.1038/s41586-022-05434-1.

\[52\] Google Quantum AI and Collaborators. “Quantum error correction below the surface code threshold”. In: *Nature* 638 (2025), pp. 920–926. DOI: 10.1038/s41586-024-08449-y.

\[53\] Jinhui Wang et al. “Synchronous recognition of amines in oxidative carbonylation toward unsymmetrical ureas”. In: *Science* 386.6723 (2024), pp. 776–782.

\[54\] Chris Lu et al. “The ai scientist: Towards fully automated open-ended scientific discovery”. In: *arXiv preprint arXiv:2408.06292* (2024).

\[55\] Jiabin Tang et al. “Ai-researcher: Autonomous scientific innovation”. In: *Advances in Neural* *Information Processing Systems* 38 (2026), pp. 9481–9520.

\[56\] Shiyang Feng et al. “Internagent-1.5: A unified agentic framework for long-horizon autonomous scientific discovery”. In: *arXiv preprint arXiv:2602.08990* (2026).

\[57\] Shuxing Yang et al. “End-to-end autonomous scientific discovery on a real optical platform”. In: *arXiv preprint arXiv:2604.27092* (2026).

\[58\] Kyle Swanson et al. “The Virtual Lab of AI agents designs new SARS-CoV-2 nanobodies”. In: *Nature* 646.8085 (2025), pp. 716–723.

\[59\] Wanhao Liu et al. “Large language models as designers for autonomous research of anisotropic polymer thermocells”. In: *Cell Reports Physical Science* 7.9 (2026).

\[60\] JINSHI LI et al. “Large Language Models in Chemistry and Materials Science: A Comprehensive Survey”. In: (2026).

\[61\] Ruofeng Yang, Yongcan Li, and Shuai Li. “Aris: Autonomous research via adversarial multi-agent collaboration”. In: *arXiv preprint arXiv:2605.03042* (2026).

\[62\] Xiaoyu Xiong, Yuqi Ren, and Deyi Xiong. “EvoSci: A Bio-Inspired Multi-Agent Framework for the Evolution of Scientific Discovery”. In: *Proceedings of the 64th Annual Meeting of the Associ-* *ation for Computational Linguistics (Volume 1: Long Papers)*. 2026, pp. 9846–9878.

\[63\] Ludovico Mitchener et al. “Kosmos: An ai scientist for autonomous discovery”. In: *arXiv* *preprint arXiv:2511.02824* (2025).

\[64\] Yixuan Weng et al. “Deepscientist: Advancing frontier-pushing scientific findings progressively”. In: *International Conference on Learning Representations*. Vol. 2026. 2026, pp. 47981– 48037.

\[65\] Yigeng Jiang et al. “Deep Research in Physical Sciences: A Multi-Agent Framework and Comprehensive Benchmark”. In: *arXiv preprint arXiv:2606.18648* (2026).

\[66\] Zhongwei Yu et al. “Large Discovery Models: Empirically-grounded Model-Based Open-Ended Search”. In: *arXiv preprint arXiv:2608.15669* (2026).

\[67\] Chenglei Si et al. “Towards execution-grounded automated AI research”. In: *arXiv preprint* *arXiv:2601.14525* (2026).

\[68\] Baixuan Li et al. *UniScientist: Advancing Universal Scientific Research Intelligence*. Online technical report. UniPat AI. 2026. URL: https://www.unipat.ai/blog/UniScientist.

\[69\] Qingyun Wang et al. “Scimon: Scientific inspiration machines optimized for novelty”. In: *Pro-* *ceedings of the 62nd annual meeting of the association for computational linguistics (volume 1:* *long papers)*. 2024, pp. 279–299.

\[70\] Jinheon Baek et al. “Researchagent: Iterative research idea generation over scientific literature with large language models”. In: *Proceedings of the 2025 conference of the nations of the* *Americas chapter of the association for computational linguistics: human language technologies* *(volume 1: long papers)*. 2025, pp. 6709–6738.

\[71\] Alireza Ghafarollahi and Markus J Buehler. “SciAgents: automating scientific discovery through bioinspired multi-agent intelligent graph reasoning”. In: *Advanced Materials* 37.22 (2025), p. 2413523.

\[72\] Qihao Zhao et al. “ResearchStudio-Idea: An Evidence-Grounded Research-Ideation Skill Suite from ML Conference Outcomes”. In: *arXiv preprint arXiv:2607.04439* (2026).

\[73\] Qiyao Wang et al. “FlowPIE: Test-Time Scientific Idea Evolution with Flow-Guided Literature Exploration”. In: *arXiv preprint arXiv:2603.29557* (2026).

\[74\] Varun Gumma et al. “IDEAgent: Agentic Quality-Diversity Search for Research Idea Generation”. In: *arXiv preprint arXiv:2607.22375* (2026).

\[75\] Zonglin Yang et al. “Moose-chem2: Exploring llm limits in fine-grained scientific hypothesis discovery via hierarchical search”. In: *Advances in Neural Information Processing Systems* 38 (2026), pp. 89045–89076.

\[76\] Yixuan Tang and Yi Yang. “AI Research Agents Narrow Scientific Exploration”. In: *arXiv* *preprint arXiv:2605.27905* (2026).

\[77\] Chenglei Si, Diyi Yang, and Tatsunori Hashimoto. “Can llms generate novel research ideas? a large-scale human study with 100+ nlp researchers”. In: *International Conference on Learning* *Representations*. Vol. 2025. 2025, pp. 94003–94092.

\[78\] Chenglei Si, Tatsunori Hashimoto, and Diyi Yang. “The ideation-execution gap: Execution outcomes of llm-generated versus human research ideas”. In: *International conference on learning* *representations*. Vol. 2026. 2026, pp. 74195–74240.

\[79\] Theodore R Sumers et al. “Cognitive architectures for language agents”. In: *arXiv preprint* *arXiv:2309.02427* (2023).

\[80\] Joon Sung Park et al. “Generative agents: Interactive simulacra of human behavior”. In: *Pro-* *ceedings of the 36th annual acm symposium on user interface software and technology*. 2023, pp. 1–22.

\[81\] Noah Shinn et al. “Reflexion: Language agents with verbal reinforcement learning, 2023”. In: *URL https://arxiv. org/abs/2303.11366* 1 (2023), p. 5.

\[82\] Priyanka Kargupta et al. “Cognitive foundations for reasoning and their manifestation in llms”. In: *arXiv preprint arXiv:2511.16660* (2025).

\[83\] Tianyi Jiang et al. “Chain of Mindset: Reasoning with Adaptive Cognitive Modes”. In: *arXiv* *preprint arXiv:2602.10063* (2026).

## A. Contributions and Acknowledgments

## Lead authors

Weida Wang, Benteng Chen, Yigeng Jiang, Shuchen Pu, Weiping Shen, Zichao Liu, Yulin Su, Zitong

Wang, Siyu Zhou, Zifu Wang

## Contributors

Yizhi Li, Xin Zong, Yuning Yang, Jixiang Bi, Yuan Wang, Chuyi Peng, Shiyao Geng, Qi Zhang, Kuan

Lu, Mengzhu Li, Weiwang Xu, Peishan Xiang, Chengjun Liu, Chengrui Wei, Fangchen Yu, Shengji

Tang, Yichen Jiang, Jingqi Ye, Cheng Yang, Tao Hu, Jianbiao Mei, Qinglong Cao, Kun Li, Yixin Chen,

Shengyuan Xu, Juncheng Xiao, Yiheng Wang, Ruizhe Chen, Shiyang Feng, Runmin Ma, Xiangchao

Yan, Zongsheng Cao, Haomeng Hu, Yu Ke, Taihui Wu, Meng Dai, Xu Guo, Haoyang Peng, Yinglong

Ni, Pingsen Shi

## Scientific Directors

Xiaosong Wang, Shuyue Hu, Haijun Li, Sherry Dongqi Bao, Yang Yang, Chao Yang, Jie Hou, Tian-

fan Fu, Yi Gong, Jin Zeng, Mao Su, Hongxia Hao, Fanyang Mo, Fenghua Ling, Tianshu Yu, Yunqi

Cai, Baihong Chi, Yuelu Chen, Jingwei Wang, Lei Wang, Chuncheng Bu, Shide Lv, Guangyu Wang,

Yuqiang Li, Chunfeng Song, Lei Bai, Hui Wang, Xujun Fu

## Advisors

Li Cao, Dahua Lin, Xing Xie, Bowen Zhou

## Core Directors

Wenlong Zhang, Pinlong Cai, Peng Ye, Aiwen Lei, Jie Li, Shengchun Wang

## Project Leader

Bo Zhang, Shufei Zhang
