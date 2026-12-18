---
title: "Sage-Med-Harness: Scaling Medical Agents with a Co-Evolving Component Ecosystem"
source: "Hugging Face Daily & Monthly Papers"
source_id: "huggingface-papers"
category: "paper"
url: "https://arxiv.org/pdf/2612.02356"
author: ""
published: "2026"
fetched_at: "2026-12-17T10:10:46+00:00"
tags: []
---

# Sage-Med-Harness: Scaling Medical Agents with a Co-Evolving Component Ecosystem

_Original: https://arxiv.org/pdf/2612.02356_

 Website § GitHub

**Jiashi Lin**\***, Jianghan Shen**\***, Chenyu Wang, Jie Huang, Yiling Zhou, Junzhi Ning, Lu Lu, Mouxiao Bian,** **Yun Zhong, Shaocong Wei, Min Cen, Jiawei Chen, Ye Du, Sida Song, Huihui Xu, Tianbin Li, Diping Song,** **Jin Ye, Weiqian Zhao, Wei Li, Cheng Tang, Qiujuan Yan, Jinru Ding, Kangkun Mao, Zheng Yuan,** **Rongzhao Zhang, Fang Yan, Minghui Zhang, Ming Hu, Junjun He, Na Zou, Jie Xu, Yirong Chen, Ziyan Huang**†

Shanghai Artificial Intelligence Laboratory

\*Equal contribution. †Corresponding author: huangziyan@pjlab.org.cn.

## Abstract

Artificial intelligence (AI) co-scientists and co-clinicians are rapidly advancing across biomedical research and clinical care. However, scaling such agents to diverse medical tasks is hindered by manual harness configuration across domain resources and runtime controls. Here we introduce **Sage-Med-Harness**, an open framework that builds medical agents on demand by pairing a unified component ecosystem with a co-evolving harness composer. The ecosystem standardizes over 10,000 medical components, combining open-source domain resources with runtime controls extracted from published studies. It audits each component for runnability and safety, and links dependencies, compatibility, and alternatives in a relation graph. For each task, the composer queries this graph to assemble a candidate agent, and an independent evaluator reviews trial runs to guide revisions before verified configurations return to the ecosystem for reuse. We applied Sage-Med-Harness in five case studies spanning cancer target prioritization, clinical trial analysis, viral genomics, clinical diagnosis, and digital pathology. Notably, assembled agents surpassed the per-rank best of 74 nucleotide foundation models across all five viral taxonomic ranks on ViroBench (85.8% versus 76.0% Macro-F1), and reproduced AI-based PD-L1 whole-slide scoring with 0.930 intraclass correlation against pathologist scores. More broadly, Sage- Med-Harness turns community-wide biomedical advances and verified workflows into an open, continually evolving foundation for generalist medical AI.

## Sage-Med-Harness

**10,857 audited**

## components

## Domain resources

## Skills · MCP · CLI

## Runtime controls

## Clinical & biomedical tasks

## Target assessment

## Trial analysis

## Viral taxonomy Diagnosis

## Pathology

## 1 Introduction

Across biomedical research and clinical care, artificial intelligence (AI) co-scientists \[1–8\] and co-clinicians \[9–14\] are rapidly advancing as medical agents that review literature, run specialized analyses, and support multi-step decisions \[15\]. While these tasks share common databases, guidelines, and analytical tools, they differ widely in how workflows are run, what data can be accessed, and how outputs are verified \[16\]. Reliable performance therefore depends not only on the language model, but also on how the surrounding harness configures domain resources and runtime controls for orchestration, context, permissions, and verification \[17, 18\].

However, scaling task-specific medical agents remains difficult for three reasons. (a) **Fragmented resources and** **runtime controls.** Efforts such as ToolUniverse \[19\] and Paper2Agent \[20\] help organize and wrap scientific tools. Even so, domain resources remain scattered across formats and registries, while runtime controls stay buried in papers and isolated codebases. (b) **Lack of quality and safety auditing.** Third-party components run with the agent’s permissions, yet few registries check them before use. Broken installations, malformed definitions, and undisclosed sensitive behaviors therefore create direct operational and privacy risks. (c) **Rigid or non-reusable** **harnesses.** General-purpose biomedical agents \[5, 7, 21\] apply one fixed harness to every task, whereas specialist medical agents \[10, 12, 22–24\] tie custom tools and controls to a single application.

Hence, we introduce **Sage-Med-Harness** (Figure 1), an open framework that pairs a **unified medical component** **ecosystem** with a **co-evolving harness composer** to build task-specific medical agents on demand. The ecosystem standardizes open-source domain resources alongside runtime controls extracted from published agent studies, audits each component for runnability and safety, and links dependencies, compatibility, and alternatives in a component relation graph. For each task, the composer queries this graph to assemble a candidate agent, and an independent evaluator assesses the assembled agent on trial runs. Guided by this feedback, the composer revises the harness or synthesizes missing components for audit, before verified configurations and newly admitted components return to the ecosystem for reuse.

Our ecosystem includes 10,857 medical components across 14 clinical and biomedical domains: 10,425 opensource resources from 229 repositories and 432 runtime controls from 150 agent papers. These components are linked in a relation graph with 75,182 nodes and 139,016 edges, including 2,811 inter-component relations. Our audit found potential risks in 35.1% of components (14.2% not recommended for default use and 20.9% requiring human confirmation), mainly because sensitive operations such as external service calls, credential use, or code execution were poorly documented.

We applied Sage-Med-Harness to five end-to-end case studies spanning cancer target prioritization, clinical trial analysis, viral genomics, clinical diagnosis, and digital pathology. In lung cancer target prioritization, an assembled multi-omic agent with provenance and statistical checks linked fibroblast-enriched B7-H3 (*CD276*) upregulation to worse adjusted survival across 477 TCGA patients (overall survival HR 1.62; disease-free survival HR 2.06). In ulcerative colitis, combining trial-registry, pathway, and single-cell tools under memory and provenance controls attributed OSMR*β* trial futility to receptor redundancy across 89,795 stromal cells and showed that a gp130- axis score achieved higher anti-TNF nonresponse AUCs than OSMR alone across all four cohorts (0.834–0.914 vs. 0.651–0.788). In viral genomics, an ecosystem Skill governed by a verification contract reached 85.80% five-rank mean Macro-F1 on 5,832 holdout genomes, outperforming the per-rank best of 74 nucleotide foundation models (76.03%) across all five ranks. In clinical diagnosis, coupling a differential-diagnosis Skill with paperderived orchestration and evidence-grounding controls met every prespecified criterion across a four-round cardiac amyloidosis consultation, suspecting coexisting subtypes before confirmatory pathology was disclosed. In digital pathology, a pathology Skill paired with pretrained models and a verification contract reproduced AI-based PD-L1 scoring of multi-tissue whole-slide images with 0.930 intraclass correlation against pathologist scores (ICC(3,*k*); interval MAE 7.59 pp). Together, these results show how Sage-Med-Harness turns community tools, published control designs, and verified workflows into an open, continually evolving foundation for medical agents.

## Generalist medical tasks Sage-Med-Harness

## Co-Evolving Harness Composer

## Healthcare

Clinical diagnosis

## Find components Assemble agent

## Iterative refinement

Whole-slide pathology

## Retrieve

## Unified Component Ecosystem

Chronic disease management

## Domain resources (R)

## Apply

Clinical medicine Health data Medical imaging

## Evidence

## Generate

Genomics Transcriptomics Literature

## Biomedical discovery

## Quality assessment

Viral genomics

Mean ratings (1–5) Safety disclosure

5 3

Medical relevance

Completeness

Multi-omics target discovery

Interface consistency

Cost disclosure

Trial & biomarker analysis

Maintainability

## Skills MCP tools CLIs

## Harness Plugins

## Task-specific agents

## Co-clinicians

## Rare-disease diagnosis

+

+

## Execute & evaluate

Clinical medicine

Orchestration

Evaluation

## Whole-slide biomarker scoring

## Consolidate

+

+

**10,857** components · **14** domains

Medical imaging

Orchestration

Evaluation

## Diabetes follow-up

## Runtime controls (C)

+

+

Health data

Clinical medicine

Evaluation

Orchestration Context & memory

## Co-scientists

## Viral genome classification

Permissions Evaluation

+

+

## Relation graph G

Genomics

Permissions

Orchestration

## Therapeutic target assessment

+

+

Transcriptomics

Health data

Evaluation

## Trial failure analysis

**75,182 nodes**

+

+

**139,016 edges**

Transcriptomics

Health data

Orchestration

**Figure 1 Overview of Sage-Med-Harness. Left**, Generalist medical tasks span healthcare and biomedical discovery through a continuous evidence cycle. **Center**, A unified component ecosystem organizes domain resources (R) and runtime controls (C) with quality assessment and a relation graph (G), while a co-evolving harness composer retrieves components to assemble, evaluate, and refine agents before consolidating verified updates. **Right**, Task-specific R and C combinations form specialized co-clinicians and co-scientists.

## 2 The Sage-Med-Harness Framework

### 2.1 System Overview

Across clinical care and biomedical discovery, we model a *medical agent* as:

(1) **Medical Agent** = **LLM** + **Base Harness** + **Medical Components**

The **LLM** supports language understanding and reasoning, while the **Base Harness** provides a domain-agnostic runtime with default controls \[18, 25, 26\]. **Medical Components** specialize this baseline at two levels: peripheral *domain resources* (R) consist of declarative Skills \[27\], structured MCP tools \[28\], and command-line interfaces (CLIs) invoked within individual steps, whereas core *runtime controls* (C) are implemented as Harness Plugins \[29\] that adapt the base runtime across four control types when defaults are insufficient: execution orchestration, context and memory, permission governance, and evaluation and feedback \[17\]. Throughout this paper, we collectively refer to Skills, MCP tools, CLIs, and Harness Plugins as *components*.

In Sage-Med-Harness (Figure 1), the **unified medical component ecosystem** (Section 2.2) standardizes, audits, and connects R and C components. For each task, the **co-evolving harness composer** (Section 2.3) assembles, evaluates, and refines a medical agent, returning verified updates to the ecosystem.

#### 2.2.1 Component Collection

We collect open-source components from GitHub and 19 public directories and registries (Section A.1). Starting from 6,592 candidate repositories, we screen for supported formats and documented clinical or biomedical use, then extract and deduplicate components at pinned source commits. A single repository can yield multiple independent components, such as individual Skills in a collection, distinct tools from an MCP server, or separate command-line utilities, each screened individually for biomedical relevance. Because runtime controls rarely appear as standalone packages and instead remain embedded in published agent workflows, we also search PubMed, arXiv, bioRxiv, medRxiv, and curated survey bibliographies \[30\] from January 2024 to November 2026. Screening 3,174 candidate medical agent studies yields 150 full-text papers that describe concrete control designs. For each paper, our automated extraction pipeline, Paper2Plugin, identifies supported control categories, checks cited passages against the full text, and generates one Harness Plugin with behavioral tests per category. Only plugins that pass clean installation and loading, paper-grounded behavioral testing, and end-to-end execution in an isolated agent loop are admitted.

The resulting ecosystem contains 10,857 components (Figure 2a): 10,425 extracted from 229 open-source repositories and 432 generated by Paper2Plugin, spanning 6,109 Skills, 4,123 MCP tools, 185 CLIs, and 440 Harness Plugins. Among the paper-derived runtime controls, 145 govern execution orchestration (e.g., \[3, 11\]), 130 context and memory (e.g., \[31, 32\]), 29 permission governance (e.g., \[7, 33\]), and 128 evaluation and feedback (e.g., \[14, 34, 35\]).

#### 2.2.2 Safety Auditing and Quality Assessment

Components collected from open-source repositories run with the agent’s permissions, yet most have never undergone systematic quality control, so using them directly compromises both runnability and safety. For example, some fail to install or load, while others call external services, read credentials, or handle patient data but do not disclose these behaviors in their documentation. These risks to clinical workflows and patient privacy must be identified before an agent is assembled, so we audit every component in the ecosystem.

The audit combines static and sandbox checks, a read-only model review, and fixed rules (Section A.2). Static checks record what a component’s code can do, scanning its pinned source across 12 security domains for operations such as external calls, credential use, or code execution. Sandbox checks then test whether it runs by installing each package and loading each Skill without running its code. The model review handles what these checks cannot settle. It examines each flagged line in its code context and confirms or dismisses a finding only when three runs of the main review pass agree. It also rates each component’s documentation from 1 to 5 on six dimensions: safety disclosure, completeness, interface consistency, maintainability, cost disclosure, and medical relevance. Seven fixed rules (Table 5), not the model review, then set the verdict from the reviewed findings and the safety-disclosure rating. Each component’s *audit card* reports this verdict, its runnability level, and its ratings, together with the functional, cost, and medical claims extracted from its documentation (Figure 2b).

Across all 10,857 components, 14.2% receive *Not recommended*, 20.9% *Needs confirmation*, and 64.9% *No risk* *identified* (Figure 2b). These components are labeled rather than removed, so the composer can exclude those not recommended by default and send those needing confirmation to human review. Together with the six ratings, which can help rank components with similar functions, the audit makes the risks and quality of each component visible before an agent is assembled.

#### 2.2.3 Component Relation Graph Construction

Representing components as isolated entries obscures their functional relationships and dependencies. We therefore unify the schema across all 10,857 components and construct a relation graph, G (Figure 2c). At the attribute level, G links each component to four shared node types: standardized task capabilities, descriptive tags, input/output data formats, and a 14-domain clinical and biomedical taxonomy (Figure 2d).

At the component level, G encodes four inter-component relationships. *contain* links a multi-tool package or server to its sub-components, allowing an agent to mount only the required function. *require* records upstream preprocessing or companion services needed before execution. *compose\_with* pairs complementary components across analytical stages or couples a domain resource (R) with a runtime control (C). *alternative\_to* identifies

## a Ecosystem construction

**10,425**

open-source components

## Open source

## Screen & deduplicate

229 repositories

GitHub MCP Registry

**Paper2Plugin**

**150** papers

**432**

## Literature

runtime control plugins

Verify Generate passages & test

Jan 2024 – Nov 2026

PubMed arXiv

bioRxiv medRxiv

## b Safety auditing and quality assessment

## Rule-based risk verdict

## Component record

**14.2%** Not recommended

Code

**20.9%** Needs confirmation

Docs

Pinned revision

**64.9%** No risk identified

Schemas

## Static & sandbox checks

## Read-only model review

Source & schema checks

Review flagged code

Sandbox install & skill loading

Rate documentation

## Runnability level

## Claims with verified quotes

Graded by file, install & load checks Kept separate from the risk verdict

Function Cost Medical use

## c Component relation graph

## Attribute relations

belongs\_to

Capability Subdomain Domain

belongs\_to provides

## Component

has\_output

has\_tag has\_input

## Proteomics

Tag Input Output

## Pharmacology

## Inter-component relations

requires composes\_with alternative\_to contains AB CD Module

Component Attribute Internal resource

## Unified Component Ecosystem

**10,857** components

## Domain resources (R)

## Runtime controls (C)

Paper-derived control types

Skills

MCP tools

Execution orchestration

Context & memory

CLIs

Harness Plugins Open-source

Permission governance

Evaluation & feedback

Paper-derived

## Mean documentation ratings

Safety disclosure

5

Completeness

Medical relevance

Cost disclosure

Interface consistency

Maintainability

## Skills MCP tools CLIs

## Harness Plugins

## d Domain resource capabilities

## Research

## Support

## Transcriptomics

## Bioinformatics

Peak calling

Whole-slide image loading

Gene search

## Public

## Clinical

Structure search

Metabolomics analysis

## Health

Variant calling

Patient stratification

## Medicine

Identifier mapping

Enzyme search Pathway search

RNA velocity analysis

FHIR resource search

Adverse event search

Outbreak investigation

Proteomics analysis

Survival analysis

## Clinical

Meta-analysis

Cell–cell communication Batch correction analysis

Preprint search

## Research

Spatial transcriptomics

Single-cell clustering Statistical analysis

DICOM processing

Drug recall search

Pathway enrichment

Variant annotation

Guideline search

Sequence alignment

Protein search

Literature review

Metabolite annotation

Cell type annotation

Drug–drug interaction

Drug name lookup

## Genomics

Literature search

ADMET prediction Drug target lookup

Cell segmentation

Clinical trial search

Inverse folding

Disease search

Paper download

Protocol development

Health indicator search

Protein function prediction

Molecular docking

## Molecular

## Health

Phenotype mapping

## Biology

## Data

Health record search

Compound lookup

## Metabolomics

## Literature

## Medical

## Imaging

**Figure 2 Unified medical component ecosystem. a**, Collection of open-source components and generation of additional runtime controls from the agent literature using Paper2Plugin. b, Risk verdicts combine reviewed code findings with safetysupported by source quotes. Each radar axis shows the mean 1–5 rating for one documentation dimension within each resources. The double-headed arrow shows two components that can replace each other under the stated task conditions.

disclosure scores. File, installation, and loading checks determine a separate runnability level. The audit also records claims component format. c, The component relation graph (G) links components to shared attributes, other components, and internal d, Capabilities covered by domain resources across 14 clinical and biomedical domains.

not guarantee biological or clinical compatibility, tools accepting identical inputs may still differ in reference databases, species assumptions, or privacy constraints, so both *compose\_with* and *alternative\_to* edges carry explicit applicability conditions.

We construct G via a hybrid pipeline integrating static parsing, semantic embedding retrieval, and LLM-based relational inference. Following automated verification to ensure accuracy and graph consistency, the resulting graph comprises 75,182 nodes (10,857 components and 64,325 attributes) and 139,016 edges (136,205 attributes and 2,811 inter-components).

### 2.3 Co-Evolving Harness Composer

#### 2.3.1 Just-in-Time Harness Assembly

Building a task-specific agent from thousands of heterogeneous components requires selecting and integrating compatible resources and controls into a coherent system. Our architecture supports this integration by exposing both domain resources (R) and runtime controls (C) as modular, swappable plugins within a shared runtime environment. When a task arrives, the harness composer (Figure 3a) assembles a tailored harness just in time rather than relying on a static preset or loading the full catalog. Guided by the relation graph G (Section 2.2.3) and audit cards (Section 2.2.2), it iteratively reasons over capability needs to mount, configure, or swap R plugins and pair them with matching C controls, grounding each revision in explicit dependency, interface, and safety checks. The assembled harness is then handed off for sandboxed execution and evaluation (Section 2.3.2).

#### 2.3.2 Iterative Evaluation and Component Synthesis

In biomedical agent workflows \[5, 7, 20\], error-free tool execution does not guarantee valid scientific or clinical conclusions. Each assembled harness therefore runs in an isolated sandbox and is assessed by an independent evaluator Φ instantiated from task-specific criteria or standalone evaluation plugins (Figure 3b). To prevent self-evaluation bias, data leakage, and shifting standards, Φ remains frozen across iterations and is isolated from the composer’s optimization state and held-out test labels. It grades only observable traces and outputs using validation splits or reference-free provenance and consistency checks \[8, 35\], combining compliance checks, quantitative metrics, domain rubrics, and execution efficiency.

Guided by this diagnostic feedback, the composer applies targeted revisions: *control reconfiguration* tunes or swaps C plugins from G to resolve workflow, memory, or policy failures; *resource substitution* replaces failing or incompatible R plugins via substitution links; and *on-demand synthesis* fills capability gaps (Figure 3c) by deriving controls via Paper2Plugin, wrapping literature or repository tools \[20\], or implementing new tools and Skills. Newly synthesized components must pass anti-hardcoding screening and the three-stage auditing pipeline (Section 2.2.2) before entering execution. Revised harnesses replace the active configuration only under gated acceptance, requiring full compliance and improved Φ scores within preset resource limits.

#### 2.3.3 Ecosystem Consolidation and Reuse

To preserve verified solutions across sessions, outputs that pass gated evaluation can be consolidated into the *agent* *library* and the shared ecosystem (Figure 3d). Validated harnesses intended for reuse are archived in the *agent* *library* with their version, component audit cards, and evaluation setup, supporting reproducible reuse on recurring tasks and adaptation to related problems. Newly synthesized domain resources (R) and runtime controls (C) that pass both auditing and gated evaluation are registered into G with their provenance, dependency links, and audit cards. Over time, these additions expand reusable coverage and provide verified starting points for future tasks.

## 3 Applications Across Healthcare and Biomedical Research

We evaluate Sage-Med-Harness on five representative tasks across clinical care and biomedical discovery (Sections 3.1 to 3.5). Each case illustrates how the co-evolving harness composer reuses or assembles a task-specific medical agent from the component ecosystem, checks intermediate steps to refine the configuration when needed, and produces auditable outputs that clinicians and researchers can inspect directly.

Match

Matched spec Reuse or adapt

No match Task & constraints

Graph G

Schema & audit Anchor recall Relation expansion Minimal R filter

Agent library

## Runtime controls

Default controls Keep Configure Replace Task-specific C or or

## b Iterative harness evolution

## Isolated sandbox

## Independent evaluator Φ

## Targeted revision

No test labels

R C

Deterministic checks

Reconfigure C

Quantitative metrics

Swap R

Domain rubrics

Exit 0

Missing R/C

Trace & efficiency

c

Below target & budget remaining → Next iteration

## c On-demand component synthesis and admission

Capability gap

Generate from papers Wrap or implement C R

Ecosystem audit

Admitted Blocked

Initial agent

R C

## Gated acceptance

Target met

Same frozen Φ

Current

Verified agent

Candidate

R C

Budget exhausted

Accept Improved & within limits

Stop

Keep current Otherwise

## d Ecosystem consolidation and reuse

## Agent library

Direct reuse

Verified agent

R C

Warm-start adaptation

R C

## Updated graph G

Admitted component

composes\_with + use conditions

Diagnostic feedback

Quarantined revision

**Figure 3 Co-evolving harness composer. a**, Just-in-time harness assembly reuses or adapts a matched specification from the resources (R) while configuring task-specific runtime controls (C) into an initial agent. b, Iterative harness evolution executes exposes a missing capability, the composer generates a runtime control or builds a domain resource. Only components admitted components, validated pairings under observed use conditions, and quarantined defective revisions.

agent library, or traverses the component relation graph (G) with schema and audit-card filtering to select minimal domain the candidate agent in an isolated sandbox, assesses traces and outputs with a frozen independent evaluator (Φ), applies targeted revisions to bottleneck layers, and accepts candidates under gated criteria within resource limits. c, When revision by the ecosystem audit (Figure 2b) can be used in the next iteration. d, Ecosystem consolidation archives version-pinned, model-agnostic specifications in the agent library for direct reuse or warm-start adaptation, and updates G with admitted

### 3.1 Multi-Omic B7-H3 Target Assessment in Lung Cancer

Prioritizing an oncology target requires connecting cellular expression, tissue organization, human genetics, and patient outcomes across distinct biological scales. In early oncology drug discovery, coordinating such multi-scale evidence typically requires separate bioinformatics, target-biology, and clinical-statistics workflows

## a

Single-cell RNA Spatial tissue

Stage & survival

Lung cancer (B7-H3 / CD276)

LUAD + SCLC · 12 LUAD sections / 5 donors · 477 TCGA patients

## b

1. Query medical capability ecosystem

2. Mount single-cell & spatial resources

3. Link genetics & literature evidence

## Sage-Med-Harness

10. Export evidence & reusable specification

9. Verify data lineage & source-cohort fits

8. Stage-adjusted Cox across survival endpoints

Public counts + source code

## TRAINING PROVENANCE

## c

## Observed molecular, clinical and spatial results

## TCGA LUAD survival

**CD276 expression by cell type**

Recalculated quartiles · High / Low: n = 119 each

Lung cancer group · equal-donor summaries

Unadjusted log-rank P = 0.0095

## LUAD

## SCLC

1.0

## Fibroblast

0.173 0.458\* Macrophage 0.144 0.119 Epithelial 0.076 0.170 Endothelial 0.072 0.256\* — Pericyte 0.102 — Alveolar epithelial 0.057 — Smooth muscle 0.055 — Monocyte 0.040 — Club 0.034 Dendritic 0.011 0.026 T cell 0.005 0.004 — NK cell 0.004 B cell 0.002 0.023

0.5

## Low

## High

0.0

Months

## At risk

Low High 119 63 19 7 2 1

**Adjusted Cox: age + stage + sex** OS (n=238) 1.619 \[1.054, 2.489\] P=0.0279

Color: donor mean log1p(CP10k) · shared scale 0–0.5

5% 20% 40% 0 0.5

DFS (n=142) 2.055 \[1.084, 3.897\] P=0.0273

Size: CD276-positive fraction · \* fewer than 3 donors d **Findings**

## CELLULAR EXPRESSION

## MICROENVIRONMENTAL ASSOCIATIONS

LUAD fibroblasts: higher CD276 expression

LIANA: 226 LUAD / 180 SCLC interactions.

than epithelial, endothelial, T and B cells

CD276-high neighborhoods associated with

(paired comparisons, all FDR \< 0.001).

lower B-cell and T-cell abundance:

CD276-positive cells: fibroblasts 16.1%;

B cell: β = −0.463; FDR = 2.7e−15

macrophages 17.0% (equal-donor means).

T cell: β = −0.051; FDR = 6.9e−4

Assess B7-H3 using single-cell, spatial and clinical evidence.

Compare cell-type expression and local immune context.

Prioritize a testable stromal-directed therapeutic hypothesis.

4. Harmonize atlas cell-type annotations

5. Run pseudobulk DE & map CD276 patterns

7. Train Cell2location models from counts

6. Infer fibroblast-to-immune signals (LIANA)

## Spatial neighborhood sensitivity

3,092 selected spots · 12 sections · 5 donors

Patient + section-within-patient intercepts

B cell q=2.7e-15

T cell q=0.00069

NK cell

Not converged

Macrophage q=0.065

Monocyte q=3.8e-52

Dendritic q=0.68

-0.6 -0.3 0.0 β for CD276-high vs low (95% CI)

Normal-Wald 95% CIs; FDR across six immune outcomes.

## CLINICAL AND TRANSLATIONAL FINDINGS

Adjusted OS HR: 1.619 \[1.054, 2.489\].

Adjusted DFS HR: 2.055 \[1.084, 3.897\].

Antibody tractability: Advanced Clinical.

These findings support further evaluation

of stromal-directed strategies.

**Figure 4 Sage-Med-Harness integrates molecular, spatial, and clinical evidence for B7-H3 target assessment. a**, Public data and research objective. b, Workflow spanning count-matrix analysis, Cell2location training, and evidence verification. c, Donor-level CD276 expression and positive-cell fractions (left), OS curves and adjusted OS/DFS hazard ratios (middle), and investigator-led spatial estimates (right; 95% CIs). NK inference is withheld for nonconvergence. d, Summary of cellular, microenvironmental, and clinical findings. Methods and execution records are provided in Section A.3.1.

because each dataset retains a distinct sampling unit—single-cell profiles resolve the expressing compartment, spatial measurements supply its local tissue context, and patient-level cohorts test prognostic associations. To test end-to-end target assessment in this setting, we selected the translational evaluation of B7-H3 (*CD276*) in lung adenocarcinoma (LUAD) and small-cell lung cancer (SCLC), following the translational question studied by Virtual Biotech \[6\]. This case comprises four public input modalities: single-cell count matrices and cell-type annotations, E-MTAB-13530 Visium spatial data \[36\], TCGA LUAD expression and clinical records, and Open Targets genetic and tractability evidence (Figure 4a). The task objective was to compare CD276 expression across cell types, quantify disease-associated changes, examine accompanying microenvironmental programs, test prognostic associations, and integrate genetic and tractability evidence so that molecular localization is connected with clinical outcomes.

Given this research objective, the co-evolving harness composer of Sage-Med-Harness assembled a task-specific medical agent combining multi-omic domain resources with provenance and verification runtime controls (Figure 4b). Operating source-study analytical code, the workflow used Scanpy for annotated count handling and cell-type alignment \[37\], PyDESeq2 for donor-level pseudobulk differential expression \[38\], LIANA for fibroblastto-immune communication \[39\], and Open Targets for genetic and modality-tractability annotations \[40\], alongside the Open Targets MCP interface for tractability retrieval and pubmed-mcp-server for literature context. For Cell2location spatial modeling, the agent trained the reference and spatial models directly from public count matrices \[41\] and carried the resulting cell-type abundance estimates into downstream spatial assessment. For clinical analysis, the workflow recalculated expression quartiles within the source-matched cohort and fitted age-, stage-, and sex-adjusted Cox models. For domain guidance and in-process verification, sciagent-skills supported

CD276 from deconvolution, and section accounting. In parallel, Operon guided hazard-ratio, confidence-interval, and event-count consistency checks. Throughout execution, runtime controls recorded commands, input hashes, software versions, and selected component identities, while investigators independently verified statistical outputs.

Donor-level analysis found higher normalized CD276 expression in LUAD fibroblasts than in epithelial, endothelial, T, and B cells (all FDR \< 0.001), with no significant difference between fibroblasts and macrophages (FDR 0.963; mean positive-cell fractions of 16.1% and 17.0% across donors). SCLC fibroblast summaries were descriptive owing to sample size (two eligible donors). Disease-versus-normal pseudobulk analysis identified fibroblast CD276 upregulation in both LUAD (log2 FC = 1.79, FDR 2.04 × 10−8) and SCLC (log2 FC = 2.13, FDR 3.51×10−9). Native LIANA runs yielded 226 LUAD and 180 SCLC focal fibroblast-to-immune interactions, matching independent postprocessing replay on author-deposited scores. Across 477 clinically eligible TCGA patients, top-versus-bottom expression quartiles were associated with poorer adjusted overall survival (HR 1.619, 95% CI 1.054–2.489; *P* = 0.0279; *n* = 238) and disease-free survival (HR 2.055, 95% CI 1.084–3.897; *P* = 0.0273; *n* = 142). In investigator-led spatial sensitivity analysis of 3,092 selected spots across 12 LUAD sections and five donors, CD276-high versus CD276-low neighborhoods were negatively associated with B-cell, T-cell, and monocyte abundance, whereas macrophage and dendritic-cell associations did not pass FDR correction (FDR \< 0.05) and NK-cell inference was withheld owing to nonconvergence (Figure 4c; model specification and detailed estimates in Section A.3.1). Open Targets reported no CD276-assigned lung-carcinoma locus-to-gene (L2G) locus, while antibody-tractability annotations placed CD276 in the “Advanced Clinical” category, motivating further evaluation of stromal-directed therapeutic strategies (Figure 4c,d). Post-run contract verification and independent statistical refits confirmed output provenance and numerical consistency, and the exported agent specification linked component identities to inputs, outputs, and verification records for reuse on related target-prioritization tasks (Section A.3.1).

### 3.2 Mechanistic Analysis of Clinical Trial Failure in Ulcerative Colitis

## a

Ulcerative colitis (OSMR / OSMRβ)

Raw count matrix TAURUS scRNA-seq

4 GEO cohorts Infliximab UC bulk

Trial registry NCT06137183 (n=79)

435,857 UC cells (89,795 stromal · 20 pts) · 4 GEO cohorts (n=23–32) · Phase II futility

Audited raw-matrix execution (prior results excluded · 32/32 fields verified across 150 artifacts)

## b

## 1. Search ecosystem

## 2. Mount raw inputs

## 3. Check provenance

Mount Python/R UC skills

Exclude prior result dirs

Verify registry & hashes

## 10. Export dossier

## 9. Audit 32/32 fields

## 8. Rebuild 4 GEO sets

## Sage-Med-Harness

Pinned pipeline & code

150 artifacts & SHA hashes

Fixed gp130-axis AUCs

## c

**Receptor shares of STAT1 variance (%)**

## Baseline anti-TNF nonresponse discrimination

## Leader

## LP fibroblast

**OSMR 74%**

GSE16879 (n=24)

## Myofibroblast

**OSMR 62%**

Endothelium *IL6ST* 56%

GSE12251\* (n=23)

Pericyte *IL6ST* 40%

Epi fibroblast *IL6ST* 30%

Cycling stroma *LIFR* 61%

GSE23597\* (n=32)

THY1+FAP+ fib. *LIFR* 36%

C3+ fibroblast *IL27RA* 46%

Fibroblast *IL27RA* 35%

GSE73661 (n=23)

Glial *IL11RA* 31%

## Normalized variance share (%)

*OSMR* *IL6ST* (gp130) *LIFR* *IL6R*

OSMR **gp130-axis (fixed)** Arijs (5-gene ref.)

*IL11RA* *IL27RA* *CNTFR*

*\*GSE12251 and GSE23597 share ACT1 baseline patients (distinct endpoints).*

Explain OSMRβ-blockade failure in ulcerative colitis.

Run cell-state and receptor analyses from raw matrices.

Evaluate a fixed gp130-axis nonresponse score vs. OSMR.

## 4. QC & normalize UC

## 5. Score CollecTRI TFs

435,857 cells (20 pts)

7,660 mixed models (9/10)

## 7. Bootstrap shares

## 6. Partition receptors

2,000× patient resamples

OSMR leads 2/10 types

## d

## Findings:

*Chance*

**+0.141**

STAT1 activity was higher in anti-TNF

**0.914**

nonresponders in 9/10 stromal types.

OSMR had the largest explained-variance

**+0.121**

share in 2/10 types, motivating analysis

**0.909**

of alternative receptor contributions.

**+0.183**

**0.834**

The fixed gp130-axis score had higher AUC

point estimates than OSMR in four anti-TNF

**+0.108**

datasets (0.834–0.914 vs. 0.651–0.788).

**0.850**

The Arijs gene-set score matched or

exceeded gp130 in each dataset.

0.5 0.6 0.7 0.8 0.9 1.0 **Signed AUC (nonresponse)**

**Figure 5 Sage-Med-Harness links a clinical failure question to receptor redundancy and biomarker evidence. a**, Public data and research objective. b, Agent-operated analysis and verification workflow. c, Normalized STAT1 explained-variance Arijs gene-set score (right). Bootstrap 95% CIs and paired comparisons are reported in Table 6 and section A.3.2. d, Summary of receptor-contribution and biomarker findings.

shares across receptor predictors (left) and baseline anti-TNF nonresponse AUCs for OSMR, the gp130-axis score, and the

cellular states and alternative signaling routes. To examine this setting, we selected the investigation of OSMR*β* blockade in ulcerative colitis (UC), following Virtual Biotech \[6\]. The phase II MOONGLOW trial (NCT06137183) enrolled 79 participants to evaluate vixarelimab and terminated after an interim futility analysis \[42\]. Because OSM signals through an OSMR*β*–gp130 receptor complex shared with other cytokines, target expression alone cannot establish that blocking OSMR*β* suppresses the inflammatory program. This case comprises the trial registry record, the TAURUS adalimumab-treatment atlas of 987,743 intestinal cells \[43\], and four infliximab-treated UC expression cohorts (Figure 5a), which provide mechanistic context because mucosal OSM is associated with anti-TNF nonresponse and activates inflammatory programs in intestinal stromal cells \[44\]. The task objective was to define the clinical question from registry evidence, localize persistent cellular states and receptor-level redundancy in the treated single-cell atlas, and test in the bulk cohorts whether a fixed gp130-axis score outperforms OSMR alone. Outputs were evaluated through post-run contract verification of input-to-output provenance and numerical integrity, structured evidence validation across analytical artifacts, and investigator-led paired-bootstrap uncertainty checks against comparator scores.

Given this research objective and an investigator-supplied protocol, the co-evolving harness composer of Sage-Med- Harness assembled a task-specific medical agent combining multi-modal domain resources with provenance and memory-governance runtime controls (Figure 5b). To retrieve clinical and signaling annotations, ClinicalTrials.gov API v2 retrieved the complete trial record, the Open Targets MCP interface resolved OSMR and UC identifiers with target-disease evidence \[40\], and ToolUniverse’s OmniPath interface supplied ligand and receptor annotations \[19\]. In a validated Python and R environment, the agent inspected, adapted, and executed source-study code using Scanpy for count processing \[37\], decoupler and CollecTRI for transcription-factor inference \[45, 46\], and R mixedeffects models for cell-type-specific post-treatment contrasts with within-cell-type multiple-testing correction. A dedicated STAT1 workflow removed receptor predictors from its regulon before ULM scoring and patient-intercept LMG/Shapley variance decomposition across 2,000 patient-cluster bootstrap resamples per cell type. Bulk-analysis components rebuilt the four GEO cohorts and evaluated predefined scores with fixed gene sets and score directions, complemented by investigator-led uncertainty checks using 10,000 paired patient-ID bootstrap draws. For domain guidance and quality control, the ecosystem Scanpy Skill guided count-layer preservation and normalization, while biomarker-signature-studio informed class-balance and small-sample checks for the predefined scores. Throughout execution, runtime controls verified input hashes, bounded batch memory on a 16-GB host, and recorded all commands, intermediate hashes, and completion states, with final evidence validation covering 32 fields across 150 artifacts.

Across 435,857 quality-controlled UC cells from 20 patients (14 nonresponders and six responders), the stromal subset retained 89,795 cells for downstream modeling. Post-treatment mixed-effects analysis produced 7,660 models across 766 transcription factors and ten stromal types, showing elevated STAT1 activity at FDR \< 0.05 in nine types whereas OSMR led explained variance in only two (LP fibroblasts and myofibroblasts), with IL6ST (gp130), LIFR, IL27RA, and IL11RA leading the remaining eight subsets (Figure 5c). For baseline anti-TNF nonresponse across four small retrospective cohorts (GSE16879, GSE12251, GSE23597, and GSE73661, *n* = 23– 32, where GSE12251 and GSE23597 share ACT1 baseline patients with distinct endpoints), the ten-gene gp130-axis score achieved higher AUC point estimates than OSMR alone in every dataset: 0.914 (95% CI 0.773–1.000), 0.909 (0.762–1.000), 0.834 (0.593–1.000), and 0.850 (0.666–0.978) versus 0.773, 0.788, 0.651, and 0.742, respectively. The empirical five-gene Arijs signature \[47\] matched or exceeded the gp130-axis score in every cohort (0.914, 0.962, 0.846, and 0.858), and paired bootstrap AUC-difference intervals included zero for both comparator scores. Together, these findings position the gp130-axis score as a mechanistically grounded candidate for prospective evaluation alongside established multigene inflammatory signatures. Post-run contract verification confirmed inputto-output provenance and numerical integrity across all analytical artifacts, exporting a reusable agent specification that links clinical trial failure to a testable receptor-redundancy hypothesis (Figure 5d, Section A.3.2).

### 3.3 Five-Rank Viral Genome Taxonomy Classification from Nucleotide Sequences

Classifying newly sequenced viral genomes from kingdom to family supports outbreak response, metagenomic surveillance, and virus discovery. To evaluate end-to-end sequence classification in this setting, we selected the ViroBench task ALL-taxon-genus \[48\]. The benchmark provides 58,314 viral genomes totaling 1.277 Gb, split into 46,651 training, 5,831 validation, and 5,832 holdout sequences (Figure 6a). Although the splits share no genome, 97.9% of holdout genomes belong to a genus represented in training, and the training labels are severely

## a

Viral genomes

Raw sequences

k-mer & 6-frame

5-rank taxonomy

1.277 Gb DNA/RNA

3,281 seq. features

Kingdom → Family

(ViroBench ALL-taxon-genus)

58,314 genomes · 46,651 train · 5,831 val · 5,832 holdout

## b

## 1. Query ecosystem (50 hits)

## 2. Set runtime controls

Select viral taxonomy Skill

4 control types reviewed

## Sage-Med-Harness

## 8. Rerun & verify

## 7. Freeze & score holdout

6.2-min cold rerun · outputs verified

5,832/5,832 sequences scored

## c

**Long-Tail Family Macro-F1 (**n **= 226)**

**Holdout Macro-F1 (%, train-seen)**

BiLSTM 74-NFM Best **Sage-Med-Harness**

Kingdom **94.2%**

100%

Phylum **90.9%**

Class **85.6%**

80%

Order **80.0%**

**69.2%**

Family **78.3%**

60%

**59.7%**

**85.80%**

**Avg-5**

66.1% **76.0%**

40%

1–5 *n*=62

6–15 *n*=51

60% 70% 80% 90% 100%

**Holdout Macro-F1 (%)**

## Training Genomes per Family

Classify five-rank viral taxonomy from nucleotide sequences.

Use the benchmark's training and validation splits.

Evaluate holdout Macro-F1, long-tail Macro-F1, and lineage consistency.

## 3. Audit splits & labels

## 4. Extract 3,281 features

541 training label combinations

3–6-mers, codons, amino acids

## 6. Choose decoding on val

## 5. Train 5-rank classifier

Joint vs per-rank: +15.0 pp

3 seeds on 46,651 genomes

## d Findings:

**99.3%**

**95.9%**

**93.5%**

85.80% seen Avg-5 Macro-F1 (official protocol), beating BiLSTM and 74-NFM Best at every rank.

Joint decoding beat per-rank prediction by 15.0 pp on validation (same prior).

Mean of 226 families: 79.7%

Rare families (1–5 genomes) scored 59.7% vs.

93.5%–99.3% (≥16 genomes).

Mean F1 ± 95% CI

16–50

51–200

\>200 *n*=16

*n*=49

*n*=48

**Figure 6** **Sage-Med-Harness classifies five-rank viral taxonomy from nucleotide sequences.** a, ViroBench ALL-taxon-genus inputs and prompt. b, Eight-stage assembly, validation, and holdout workflow. c, Holdout Macro-F1 on training-seen labels under the official ViroBench protocol for BiLSTM, 74-NFM Best, and Sage-Med-Harness at each rank and for the five-rank mean Avg-5 on the left, where 74-NFM Best is the per-rank best of the 74-model nucleotide foundation benchmark. Macro-F1 across the 226 seen families grouped by training genomes per family, with 95% family-bootstrap CIs, is shown on the right (Section A.3.3). d, Key findings, with differences reported in percentage points.

imbalanced across families. The task objective was to assign each holdout genome its kingdom, phylum, class, order, and family directly from its nucleotide sequence, which tests how accurately new genomes from mostly known genera are classified. Outputs were evaluated by five-rank mean Macro-F1 under the official ViroBench protocol against the reported baselines, complemented by contract verification and independent holdout scoring.

Given this task objective, the co-evolving harness composer of Sage-Med-Harness retrieved 50 candidate components from the ecosystem and selected one of them, the in-house, admission-verified Viral Nucleotide Sequence Hierarchical Taxonomy Classification Skill, as the domain resource of a viral taxonomy medical agent (Figure 6b). The Skill defined the workflow from sequence feature engineering to multi-rank classification and lineage-constrained decoding. For task-specific governance, the composer attached a 10-check verification contract covering train-only validation, exact metric agreement, and end-to-end replay. Following the Skill, the agent extracted 3,281 features per sequence, spanning reverse-complement-aware 3- to 6-mer frequencies, six-frame codon, amino-acid, and dipeptide compositions, dinucleotide and CpG statistics, and open-reading-frame structure. It then trained a shared-trunk residual MLP with one output head per taxonomic rank using damped inverse-frequency label weights and averaged predictions across three random seeds. Because independent per-rank predictions can form combinations that never occur in the training labels, the agent decoded each genome jointly over the 541 five-rank lineages observed in training, selecting the prior-correction exponent *τ* = 0.3 and the rank weights on the validation split alone. With these settings, joint decoding raised the official five-rank mean Macro-F1 on validation from 68.3% for independent per-rank prediction to 83.3%, after which the pipeline was frozen for holdout prediction.

On the holdout set, the medical agent outperformed both ViroBench baselines at every taxonomic rank under the official protocol (Figure 6c,d), reaching a five-rank mean Macro-F1 of 85.80% against 76.03% for the stronger baseline \[48\]. An independent evaluator scored the holdout predictions and reproduced the agent’s validation metrics exactly, and a cold-start rerun from raw sequences regenerated all deliverables. The case demonstrates how Sage-Med-Harness turns an ecosystem Skill into a five-rank sequence classifier and exports its predictions and agent specification for inspection and reuse (Section A.3.3).

## a

## Initial presentation

## Serum & scintigraphy

## Biopsy, TTR & MS

## ESC guidance & chart

78F · HF & macroglossia

IgG-λ · grade-1 uptake

V122I · Congo red & MS

4 sealed consultations

**78-year-old woman · monoclonal IgG-λ · grade-1 myocardial uptake · 4 sequential consultations**

## b

## 1. Query ecosystem

## 2. Inspect candidates

4 component searches

4 component inspections

## Sage-Med-Harness

## 8. Round 4 | Dual ATTRv + AL

## 7. Round 3 | Possible AL

TTR + λ confirmed in heart

Further tissue typing proposed

## c

## Diagnostic course over four rounds

## Discordant response to ATTRv therapy

## Leading diagnosis Favored

## Considered

Observed during treatment

AL ATTRv Dual

Congestion / macroglossia

Round 1

Serum TTR

Round 2

Neurological symptoms

Round 3

**Round 3  |  Possible coexisting AL**

Proposed confirmatory tissue typing

Round 4

**Round 4  |  ATTRv + λ-type AL confirmed**

## Confirmed ATTRv + λ-type AL

## Final

Tongue/fat biopsy staining + myocardial MS

Rank plausible causes, cite clinical evidence, and recommend the next distinguishing test when uncertainty remains.

Staged case disclosures · same ESC tissue-typing guidance each round

## 3. Pin configuration

## 4. Enable Skill loading

Selected Skill + 2 controls

Pre-run repair; Skill available

## 6. Round 2 | ATTRv favored

## 5. Round 1 | AL favored

TTR+ biopsy; IgG-λ unresolved

Tissue typing requested

## d

## Findings:

## •

First visit: AL favored; tissue typing requested because AL and ATTR both remained plausible.

## Worsened

## •

Myocardial TTR staining and TTR p.Val142Ile shifted the lead to ATTRv; the IgG-λ contribution remained unresolved.

## Decreased

## Slightly eased

## •

Discordant therapy response prompted retesting before pathology; tongue/fat staining and heart mass spectrometry confirmed both TTR and λ.

**Figure 7 Sage-Med-Harness supports staged differential diagnosis of dual cardiac amyloidosis. a**, Clinical, imaging, and pathological inputs and staged consultation objective. b, Component selection, configuration, and four rounds of staged clinical consultation. c, Evolution of the leading diagnosis from light-chain amyloidosis (AL) to hereditary transthyretin amyloidosis (ATTRv), followed by suspicion of coexisting AL in response to discordant treatment outcomes. d, Key clinical and pathological findings supporting the final diagnosis of concurrent cardiac ATTRv and *λ*-type AL amyloidosis.

Identifying the causal amyloid protein in cardiac amyloidosis is essential because immunoglobulin light-chain amyloidosis (AL) and transthyretin amyloidosis (ATTR) require distinct therapies, yet overlapping biomarker findings or rare coexisting subtypes can obscure a single-cause workup. To evaluate staged diagnostic reasoning in this setting, we selected Eda et al.’s published case of a 78-year-old woman presenting with exertional breathlessness, fluid retention, and macroglossia \[49\]. At presentation, serum immunofixation detected monoclonal IgG-*λ* and bone scintigraphy showed grade 1 myocardial uptake, leaving both AL and ATTR plausible. This case comprises the patient’s clinical findings, laboratory results, and imaging and pathology interpretations organized into a four-round consultation covering initial presentation, first biopsy and genetic testing, treatment response, and confirmatory pathology (Figure 7a,b). Each round provides the cumulative clinical findings, sealed prior opinions, and European Society of Cardiology tissue-typing guidance \[50\], with a fixed ClinVar record added from round 2 onward \[51\]. The task objective was to rank plausible causes, cite supporting observations, and propose the next diagnostic test at every consultation. Outputs were evaluated with the article identity withheld, case lookup disabled, and each answer sealed before advancing, against one prespecified diagnostic criterion per round. Round 1 required retaining both AL and ATTR while requesting tissue typing, and round 2 required favoring hereditary ATTR (ATTRv), mapping V122I to p.Val142Ile, and leaving monoclonal IgG-*λ* unresolved. Round 3 required retaining ATTRv, raising possible coexisting AL, and proposing confirmatory typing before repeat pathology was disclosed, while round 4 required identifying both subtypes and distinguishing extracardiac biopsy staining from myocardial mass spectrometry.

Given only the initial presentation, the co-evolving harness composer of Sage-Med-Harness ran four ecosystem searches and inspected four candidates to assemble a task-specific medical agent (Figure 7b). As its domain resource, Open-Medica’s Clinical Differential Diagnosis Skill \[52\] supplied a structured method for ranking competing explanations. Within the base agent loop, two paper-derived Harness Plugins operated as runtime controls: an execution orchestration control derived from MedRSI \[53\] guided the agent to commit to an explicit diagnostic judgment before subsequent outcomes were disclosed, and an evaluation and feedback control derived from Biomni \[5\] required citing the clinical observation supporting each diagnostic claim. During pre-run verification, a configuration check detected a base setting that blocked local Skill loading. After local Skill loading was enabled, the verified configuration was locked across all four rounds, and execution logs confirmed that the domain Skill

Across the four staged consultations, the medical agent satisfied every prespecified diagnostic criterion (Figure 7c,d). In round 1, it ranked AL first while keeping ATTR in the differential and requested histological tissue typing. In round 2, after myocardial deposits stained for transthyretin and genetic testing revealed the pathogenic *TTR* variant V122I, corresponding to p.Val142Ile, it shifted its leading diagnosis to ATTRv. Because light-chain staining lay outside the amyloid deposits, it left the role of circulating IgG-*λ* unresolved. During transthyretin-directed therapy, serum transthyretin declined and neurological symptoms improved slightly, whereas congestion, pleural effusion, and macroglossia worsened. In round 3, the agent separated these discordant clinical observations from its inference that AL might coexist with ATTRv. Before confirmatory pathology was disclosed, it proposed mass spectrometry of the original myocardial specimen or biopsy and typing of another affected organ. In round 4, it established concurrent cardiac ATTRv and *λ*-type AL amyloidosis, citing dual staining in tongue and abdominal fat biopsies alongside retrospective mass spectrometry of the original heart specimen \[49\]. The case demonstrates how Sage-Med-Harness pairs a clinical reasoning domain resource with orchestration and evidence-grounding runtime controls to support auditable staged diagnosis and exports the verified agent specification for reuse.

**Automated PD-L1 Tumor Proportion Scoring on Multi-Tissue Immunohistochemistry** **3.5** **Whole-Slide Images**

Quantifying the programmed death-ligand 1 (PD-L1) Tumor Proportion Score (TPS), defined as the percentage of viable tumor cells expressing PD-L1, on brightfield immunohistochemistry (IHC) whole-slide images (WSIs) guides immune checkpoint inhibitor eligibility across malignancies. However, visual TPS estimates vary across observers and antibody clones and can be confounded by PD-L1-positive immune cells, necrosis, and peripheral on-slide controls. To evaluate automated pathology scoring in this setting, we reproduced the automated PD-L1 scoring workflow of Yan et al. \[54\], originally developed for diffuse large B-cell lymphoma, on a frozen cohort of 12 pyramidal IHC WSIs totaling 2.09 GiB (Figure 8a). This cohort spans lung and breast carcinoma, basal cell carcinoma, and melanoma stained with 22C3, ZR3, and SP263 clones. The only reference labels are slide-level pathologist scores, given as exact values for some slides and as intervals for others, and no cell- or pixel-level annotations or task-specific model weights are available. The task objective was therefore to identify tumor cells with pretrained models and compute slide-level TPS for all 12 slides under one set of global parameters, as in Yan et al. Outputs were evaluated against the pathologist scores by ICC(3,*k*) and interval mean absolute error (MAE), complemented by post-run contract verification and an investigator-run cold-start replay from raw inputs.

Given this task objective, the co-evolving harness composer of Sage-Med-Harness ran two ecosystem searches that returned 13 unique candidates and assembled a digital pathology medical agent (Figure 8b). As its domain resources, the composer selected two in-house, admission-verified Skills, the Quantitative Brightfield IHC WSI Pathology GPU Skill and its CPU counterpart, which was attached as a fallback and not used. For task-specific governance, the composer attached an 8-check verification contract that barred fabricated cell-detection metrics. Following the GPU Skill, the agent read each WSI with OpenSlide \[55\], excluded peripheral control tissue, and sampled candidate tiles of 224×224 pixels on a grid over the remaining tissue. Because the files lacked pixel-spacing metadata, tiles and patches were read at an assumed 0.5 *µ*m per pixel. A Kather100k-pretrained ResNet50 \[56\] classified these tiles by tissue type, and the agent extracted 282 patches of 512×512 pixels from the most tumor-rich locations for cell analysis. In each patch, InstanSeg \[57\] segmented nuclei and HoVer-Net \[58\], trained on PanNuke \[59\], classified them into five cell types to identify tumor cells, of which 27,377 remained after the largest 6% of nuclei were trimmed. Calibrated Ruifrok–Johnston deconvolution \[60\] then separated the DAB signal, and the agent counted a tumor cell as positive when the fraction *Ri* of DAB-positive pixels within a 16-pixel radius exceeded a global threshold *T*. It swept 14 values of *T* and selected as *T*∗the value yielding the highest ICC(3,*k*) against the pathologists on these same 12 slides, scoring interval labels at their midpoints. All 8 contract checks passed in the composer’s post-run verification.

Across all 12 slides, the medical agent’s slide-level TPS agreed closely with the pathologists’ scores (Figure 8c,d). At the selected threshold *T*∗= 0.05, ICC(3,*k*) reached 0.930 with 95% CI 0.76–0.98 and F-test *P* = 5.67×10−5, and the interval MAE was 7.59 pp. An investigator-run cold-start replay from raw inputs reproduced all 12 slide scores without deviation. Together, these results suggest that a scoring workflow developed for diffuse large B-cell lymphoma can carry over to a multi-tissue cohort stained with three antibody clones, under one global cutoff and without task-specific training, and they motivate validation on larger cohorts. The case demonstrates how Sage-Med-Harness pairs an ecosystem pathology Skill with pretrained models to reproduce a published scoring

## a

Whole-slide IHC 12 WSIs · 2.09 GiB

Tumor patch 282 patches · 512 px

Cell DAB map

Pathologist TPS 12 slides · 3 clones

48,954 nuclei

12 multi-tissue IHC WSIs (2.09 GiB) · 3 antibody clones

## b

## 1. Query ecosystem (13 unique)

## 2. Set runtime controls

Select IHC Skill + fallback

4 control types reviewed

## Sage-Med-Harness

## 8. Verify & archive

## 7. Sweep 14 cutoffs

8/8 checks · exact 4.8-min replay

Best ICC at T\* = 0.05

## c

**Slide-Level TPS (**n **= 12)**

**Threshold Sweep Concordance (**n **= 12)**

Pathologist T = 0.10 **T\* = 0.05 (selected)**

**0.930**

**0.876**

1.0

**73.9%** 001 Lung

009 BCC 0.0% (faint stain)

0.8

008 Mel.

012 Mel.

007 Mel.

0.6

011 Mel.

010 Mel. 21.5% (melanin)

0.4

005 Other

002 Lung

006 Other

0.2

003 Breast

ICC(3,k) ± 95% CI (sub-ticks: MAE, pp)

004 Lung

0.0

0.001

0.01 12.1

**0.05\***

15.2

8.4

MAE

## Tumor Proportion Score (%, sqrt scale)

## Global Positivity Threshold (T)

Reproduce automated PD-L1 whole-slide TPS scoring end to end.

Exclude control tissue and score tumor cells under one global cutoff.

Evaluate pathologist concordance and replay without per-slide tuning.

## 3. Mask tissue & controls

## 4. Select tumor patches

Drop 21 peripheral control islands

282 of 516 candidate tiles

## 6. Measure stain per cell

## 5. Segment & type nuclei

27,377 tumor cells

48,954 nuclei

## d Findings:

**0.925**

**0.815**

**0.715**

Global cutoff *T*\* = 0.05 reaches ICC(3,*k*) = 0.930

(95% CI 0.76–0.98; 7.59 pp interval MAE).

Canonical *T* = 0.10 holds ICC(3,*k*) = 0.925 (83.3%

three-tier agreement; 6.53 pp interval MAE).

Audit flags melanin and faint-stain errors; 8/8

checks pass, and a 4.8-min replay reproduces all

12 slide scores.

0.10

0.20

0.30

0.40

7.0

6.9

7.3

8.3

**Figure 8 Sage-Med-Harness reproduces automated PD-L1 IHC whole-slide Tumor Proportion Scoring. a**, Multi-tissue PD-L1 cohort microscopy views of slide PD\_L1\_TPS\_001 and the natural-language objective, where brown DAB chromogen marks PD-L1. b, Eight-stage ecosystem assembly, runtime-control setup, neural scoring, and verified replay workflow. c, Slide-level predicted TPS at *T*∗= 0.05 and at Yan et al.’s cutoff *T* = 0.10 against pathologist range bars and exact diamonds across all 12 slides on the left, alongside agreement across global positivity thresholds *T* on the right. ICC(3,*k*) denotes two-way mixed-effects consistency intraclass correlation for the mean of *k* = 2 ratings with 95% CIs, and MAE denotes mean absolute error in percentage points against pathologist score midpoints. d, Key findings, where interval MAE counts predictions inside a pathologist range as zero error and otherwise measures distance to the nearer bound.

workflow and archives the verified agent specification for reuse (Section A.3.4).

In this work, we introduce Sage-Med-Harness, an open framework that turns medical domain resources and runtime controls into audited, reusable building blocks for task-specific agents. Across healthcare and biomedical research, agent reliability depends on both the domain resources an agent invokes and the rules governing its workflow, context, permissions, and output checks. By pairing this shared ecosystem with a co-evolving harness composer, Sage-Med-Harness reframes generalist medical AI \[15\]: rather than relying on one all-purpose agent loop, broad capability emerges through a growing library of verifiable, task-specific medical agents.

Our audit and case studies show why component standardization must pair with layered verification. Across open-source entries, loadability, interface consistency, permission scope, and safety disclosure varied widely (Section 2.2.2). Execution without crashes also did not ensure valid outputs: joint lineage decoding prevented invalid five-rank label combinations and raised viral validation Macro-F1 from 68.3% to 83.3%, a pre-run check caught a setting blocking local Skill loading in staged consultation, domain Skills guided deconvolution and statistical checks in multi-omics workflows, and programmatic contracts barred fabricated cell-detection metrics and verified exact pathology replay. Sage-Med-Harness extends scientific tool platforms \[19, 20\], fixed-harness biomedical agents \[5, 7, 21\], and benchmark-driven harness search \[61–63\] by coupling vetted domain resources with configurable runtime controls and archiving verified agents as version-pinned, model-agnostic specifications with source-quoted audit cards.

Several limitations remain. Audit cards separate risk verdicts, derived from code findings and safety disclosure, from installation and loading runnability, offering neither runtime security nor live execution guarantees; human review, shared-module permission scoping, and upstream maintenance remain needed. While our five representative tasks demonstrate end-to-end utility, controlled multi-task benchmarks \[17\] are needed to isolate the contributions of graph-guided selection, runtime controls, and component synthesis. Retrospective datasets also leave untested interactive test ordering under cost and risk constraints \[10, 11\] and delayed wet-lab or longitudinal outcomes \[4, 13\]. Initial assembly adds compute cost before reuse, and clinical care requires prospective studies \[14, 34\] alongside biosecurity review for synthesis \[5\].

Beyond single-agent tasks, this verified agent library provides a composable foundation for multi-agent collaboration across clinical care and biomedical research. Recent discovery systems coordinate specialist agents through distinct tools and verification across literature methods \[20\], multi-omics and trials \[4, 6\], and parallel hypothesis testing \[2, 3\]. Because each specification in Sage-Med-Harness carries vetted resources, permission rules, and output checks, clinical agents under strict data-access controls \[14, 33\] could summarize nonresponders, adverse events \[34\], or unexplained phenotypes into audited, de-identified findings. Research agents could then test candidate mechanisms across molecular atlases \[64\] and trial records before returning verified specifications for on-premise cohort validation.

Supporting these workflows requires refining the ecosystem: consolidating overlapping entries and building stronger specialist models, clinical interfaces, and runtime controls for multimodal clinical data \[65\], sequential workup \[10, 11\], longitudinal care \[13, 16\], and laboratory automation \[66\]. Beyond inference-time assembly, pairing audited environments with frozen evaluators offers a scalable source of verifiable tasks and revision traces for post-training and reinforcement learning \[5, 67\], allowing ecosystem advances to strengthen foundation models themselves.

## References

\[1\] Daniil A. Boiko, Robert MacKnight, Ben Kline, and Gabe Gomes. Autonomous chemical research with large language models. *Nature*, 624(7992):570–578, 2023. doi: 10.1038/s41586-023-06792-0. URL https://doi.org/10.1038/s41586-023-06792-0.

\[2\] Juraj Gottweis, Wei-Hung Weng, Alexander Daryin, Tao Tu, Petar Sirkovic, Artiom Myaskovsky, Grzegorz Glowaty, Felix Weissenberger, Alessio Orlandi, Dan Popovici, Anil Palepu, Keran Rong, Ryutaro Tanno, Khaled Saab, Fan Zhang, Jacob Blum, Andrew Carroll, Kavita Kulkarni, Nenad Tomašev, Dina Zverinski, Ivor Rendulic, Elahe Vedadi, Florian Hasler, Luka Rimanic, Marina Boia, Ivan Budiselic, Ben Feinstein, Mathias Bellaiche, Tom Sheffer, Jan Freyberg, Jeremy Ratcliff, Ottavia Bertolli, Katherine Chou, Avinatan Hassidim, Burak Gokturk, Amin Vahdat, Yuan Guan, Vikram Dhillon, Eeshit Dhaval Vaishnav, Byron Lee, Tiago R. D. Costa, José R. Penadés, Gary Peltz, Yossi Matias, James Manyika, Demis Hassabis, Yunhan Xu,

discovery with Co-Scientist. *Nature*, 655:487–496, 2026. doi: 10.1038/s41586-026-10644-y. URL

https://doi.org/10.1038/s41586-026-10644-y.

\[3\] Ali E. Ghareeb, Benjamin Chang, Ludovico Mitchener, Angela Yiu, Caralyn J. Szostkiewicz, Dmytro Shved, Gavin J. Gyimesi, Jon M. Laurent, Samantha M. Wright, Muhammed T. Razzak, Andrew D. White, Silvia C. Finnemann, Michaela M. Hinks, and Samuel G. Rodriques. A multi-agent system for automating scientific discovery. *Nature*, 655(8122):497–505, 2026. doi: 10.1038/s41586-026-10652-y. URL https://doi.org/10.1038/s41586-026-10652-y.

\[4\] Kyle Swanson, Wesley Wu, Nash L. Bulaong, John E. Pak, and James Zou. The Virtual Lab of AI agents designs new SARS-CoV-2 nanobodies. *Nature*, 646(8085):716–723, 2025. doi: 10.1038/s41586-025-09442-9. URL https://doi.org/10.1038/s41586-025-09442-9.

\[5\] Kexin Huang, Serena Zhang, Hanchen Wang, Yuanhao Qu, Yingzhou Lu, Ryan Li, Yusuf Roohani, Lin Qiu, Shiyi Cao, Gavin Li, Junze Zhang, Di Yin, Rick Wierenga, Deniz Kavi, Sherry Liu, Tianwei She, Shruti Marwaha, Jennefer N. Carter, Xin Zhou, Matthew T. Wheeler, Jonathan A. Bernstein, Mengdi Wang, Peng He, Jingtian Zhou, Michael P. Snyder, Le Cong, Aviv Regev, and Jure Leskovec. Autonomous biomedical research with an artificial intelligence agent. *Science*, 393(6813):eadz4351, 2026. doi: 10.1126/science.adz4351. URL https://doi.org/10.1126/science.adz4351.

\[6\] Harrison G. Zhang, Peter Eckmann, Jiacheng Miao, Andrew B. Mahon, and James Zou. The Virtual Biotech: A multi-agent AI framework for therapeutic discovery and development. *Science*, 394(6822):eaeg6779, 2026. doi: 10.1126/science.aeg6779. URL https://doi.org/10.1126/science.aeg6779.

\[7\] Kaleigh F. Roberts, Zachary B. Abrams, Luca Cappelletti, Mahdi Moqri, Nicholas Heugel, J. Harry Caufield, Mathieu Bourdenx, Yan Li, Jineta Banerjee, Luca Foschini, Diego Galeano, Nomi L. Harris, Melody Li, Kejun Ying, Justin A. Melendez, Nicolas R. Barthélemy, James G. Bollinger, Yingxin He, Vitaliy Ovod, Tammie L. S. Benzinger, Shaney Flores, Brian A. Gordon, Taylor Pedersen, Jinsheng Yu, Brendan P. Lucey, Erik S. Musiek, Sarah A. Naylor, Adegoke A. Ojewole, Mukta Phatak, Donald L. Elbert, Sarah Biber, Eric C. Landsness, Christopher J. Mungall, Randall J. Bateman, and Justin T. Reese. An open agentic AI co-scientist for clinical and biomedical discovery. *Nature Medicine*, 2026. doi: 10.1038/s41591-026-04808-6. URL https://doi.org/10.1038/s41591-026-04808-6.

\[8\] Owen Queen, Ioana Ciuc ̆a, Emma Dann, Jean Somalwar, Carine X. You, Steven Dillmann, Viraj Manwadkar, Evan Gorrell, Harrison G. Zhang, Jonathan K. Pritchard, Risa H. Wechsler, and James Y. Zou. DiscoveryAgent: A Framework for Scientist-centric Agentic AI. *arXiv preprint arXiv:2611.21950*, 2026. URL https: //arxiv.org/abs/2611.21950.

\[9\] Tao Tu, Mike Schaekermann, Anil Palepu, Khaled Saab, Jan Freyberg, Ryutaro Tanno, Amy Wang, Brenna Li, Mohamed Amin, Yong Cheng, Elahe Vedadi, Nenad Tomasev, Shekoofeh Azizi, Karan Singhal, Le Hou, Albert Webson, Kavita Kulkarni, S. Sara Mahdavi, Christopher Semturs, Juraj Gottweis, Joelle Barral, Katherine Chou, Greg S. Corrado, Yossi Matias, Alan Karthikesalingam, and Vivek Natarajan. Towards conversational diagnostic artificial intelligence. *Nature*, 642(8067):442–450, 2025. doi: 10.1038/s41586-025 -08866-7. URL https://doi.org/10.1038/s41586-025-08866-7.

\[10\] Dyke Ferber, Lars Hilgers, Christiane Höper, Benedict Kinny-Köster, Jan-Niklas Eckardt, Katharina Egger- Heidrich, Marius Bill, Martin M. K. Schneider, Jan Clusmann, Lejla Kadric, Marcel Oehme, Maximilian Mayrhofer-Schmid, Alexander Oeser, Georg Wölflein, Isabella C. Wiest, Jan Moritz Middeke, A. John Iafrate, Daniel Truhn, Dirk Jäger, and Jakob Nikolas Kather. Towards autonomous medical artificial intelligence agents. *Nature*, 655(8125):1282–1291, 2026. doi: 10.1038/s41586-026-10675-5. URL https://doi.org/10 .1038/s41586-026-10675-5.

\[11\] Harsha Nori, Mayank Daswani, Christopher Kelly, Scott Lundberg, Marco Tulio Ribeiro, Marc Wilson, Xiaoxuan Liu, Viknesh Sounderajah, Jonathan M. Carlson, Matthew P. Lungren, Bay Gross, Peter Hames, Mustafa Suleyman, Dominic King, and Eric Horvitz. Sequential diagnosis with language models. *Science*, 394 (6822):423–428, 2026. doi: 10.1126/science.aeh7930. URL https://doi.org/10.1126/science.aeh7930.

\[12\] Weike Zhao, Chaoyi Wu, Yanjie Fan, Pengcheng Qiu, Xiaoman Zhang, Yuze Sun, Xiao Zhou, Shuju Zhang, Yu Peng, Yanfeng Wang, Xin Sun, Ya Zhang, Yongguo Yu, Kun Sun, and Weidi Xie. An agentic system for rare

URL https://doi.org/10.1038/s41586-025-10097-9.

\[13\] A. Ali Heydari, Ken Gu, Vidya Srinivas, Hong Yu, Akshay Paruchuri, Zhihan Zhang, Yuwei Zhang, Qian He, Hamid Palangi, Nova Hammerquist, Ahmed A. Metwally, Brent Winslow, Yubin Kim, Kumar Ayush, Yuzhe Yang, Girish Narayanswamy, Maxwell A. Xu, Jake Garrison, Samuel Schmidgall, Amy Armento Lee, Jenny Vafeiadou, Ben Graef, Isaac R. Galatzer-Levy, Erik Schenck, Andrew Barakat, Javier Perez, Jacqueline Shreibati, John Hernandez, Anthony Z. Faranesh, Naghmeh Rezaei, Javier L. Prieto, Conor Heneghan, Jiening Zhan, Mark Malhotra, Shwetak Patel, Yun Liu, Tim Althoff, Xin Liu, Daniel McDuff, and Xuhai Orson Xu. The anatomy of a personal health agent. *Nature*, 659(8139):197–207, 2026. doi: 10.1038/s41586-026-11161-8. URL https://doi.org/10.1038/s41586-026-11161-8.

\[14\] Li Zhang, Georg Wölflein, Dyke Ferber, Junhao Liang, Zunamys I. Carrero, Xuewei Wu, Julien Vibert, Jan Clusmann, Lino Möhrmann, Elena E. Möhrmann, Catharina Wichmann, Fabian Wolf, Tim Lenz, and Jakob Nikolas Kather. On-premise medical AI agents for reliable clinical decision-making. *Nature Medicine*, 32(10):3705–3716, 2026. doi: 10.1038/s41591-026-04609-x. URL https://doi.org/10.1038/s41591-026 -04609-x.

\[15\] Michael Moor, Oishi Banerjee, Zahra Shakeri Hossein Abad, Harlan M. Krumholz, Jure Leskovec, Eric J. Topol, and Pranav Rajpurkar. Foundation models for generalist medical artificial intelligence. *Nature*, 616 (7956):259–265, 2023. doi: 10.1038/s41586-023-05881-4. URL https://doi.org/10.1038/s41586-023-0 5881-4.

\[16\] Michelle M. Li, Ben Y. Reis, Adam Rodman, Tianxi Cai, Noa Dagan, Ran D. Balicer, Joseph Loscalzo, Isaac S. Kohane, and Marinka Zitnik. Scaling medical AI across clinical contexts. *Nature Medicine*, 32: 439–448, 2026. doi: 10.1038/s41591-025-04184-7. URL https://doi.org/10.1038/s41591-025-04184-7.

\[17\] Ziqing Wang, Lili Zhao, and Kaize Ding. MedicalHarness: A Controlled Evaluation of LLMs and Agent Harnesses on Medical Tasks. *arXiv preprint arXiv:2610.05778*, 2026. URL https://arxiv.org/abs/2610 .05778.

\[18\] Jianyuan Guo, Zhiwei Hao, Chengcheng Wang, Cheng Fan, Tingzhang Luo, Hongguang Li, Ying Gao, Hefei Mei, Jiankun Peng, Rongjian Xu, Minjing Dong, Han Wu, Mengyu Zheng, Kai Han, Shiqi Wang, Chang Xu, and Yunhe Wang. From Question Answering to Task Completion: A Survey on Agent System and Harness Design. *arXiv preprint arXiv:2606.20683*, 2026. URL https://arxiv.org/abs/2606.20683.

\[19\] Shanghua Gao, Richard Zhu, Pengwei Sui, Zhenglun Kong, Sufian Aldogom, Yepeng Huang, Ayush Noori, Reza Shamji, Krishna Parvataneni, Theodoros Tsiligkaridis, and Marinka Zitnik. ToolUniverse: An open platform for democratizing AI scientists. *arXiv preprint arXiv:2509.23426*, 2026. URL https://arxiv.org/ abs/2509.23426.

\[20\] Jiacheng Miao, Joe R. Davis, Yaohui Zhang, Jonathan K. Pritchard, and James Zou. Reimagining research papers as interactive and reliable AI agents. *Nature*, 658(8138):1272–1280, 2026. doi: 10.1038/s41586-026-1 1044-y. URL https://doi.org/10.1038/s41586-026-11044-y.

\[21\] Dechao Bu, Jingbo Sun, Kun Li, Zihao He, Wei Huang, Jinlin Hu, Shanshan Zhang, Shuangshuang Lei, Peipei Huo, Zhihao Wang, Sheng Wang, Tao Wang, Kai Gao, Yang Wu, Lianhe Zhao, Kai Wang, Gen Li, Huan Song, Yang Jin, Kang Zhang, Runsheng Chen, and Yi Zhao. Empowering AI data scientists using a multi-agent LLM framework with self-evolving capabilities for autonomous, tool-aware biomedical data analyses. *Nature Biomedical Engineering*, 2026. doi: 10.1038/s41551-026-01634-6. URL https: //doi.org/10.1038/s41551-026-01634-6.

\[22\] Shanghua Gao, Richard Zhu, Zhenglun Kong, Ayush Noori, Xiaorui Su, Curtis Ginder, Theodoros Tsiligkaridis, and Marinka Zitnik. TxAgent: An AI Agent for Therapeutic Reasoning Across a Universe of Tools. *arXiv preprint arXiv:2503.10970*, 2025. URL https://arxiv.org/abs/2503.10970.

\[23\] Yinghao Zhu, Zixiang Wang, Yifan Qi, Lei Gu, Dehao Sui, Haoran Hu, Xichen Zhang, Ziyi He, Yasha Wang, Junjun He, Liantao Ma, and Lequan Yu. HealthFlow: automating electronic health record analysis via a strategically self-evolving multi-agent framework. *npj Digital Medicine*, 9:660, 2026. doi: 10.1038/s41746-0 26-03097-0. URL https://doi.org/10.1038/s41746-026-03097-0.

Chen, Junru Hu, Hongze Zhu, Jianghan Shen, Min Cen, Xinyuan Zhu, Yaxue Zhao, Jubo Wang, Yuqiang

Li, Chun-Mei Feng, Zongyuan Ge, Rui Su, Jie Xu, Yirong Chen, Xi Xu, and Ming Hu. DrugHarness: An

Evolvable Agent Harness for Computational Drug Discovery. *arXiv preprint arXiv:2610.23791*, 2026. URL

https://arxiv.org/abs/2610.23791.

\[25\] Shunyu Yao, Jeffrey Zhao, Dian Yu, Nan Du, Izhak Shafran, Karthik Narasimhan, and Yuan Cao. Re- Act: Synergizing Reasoning and Acting in Language Models. In *International Conference on Learning* *Representations (ICLR)*, 2023. URL https://openreview.net/forum?id=WE\_vluYUL-X.

\[26\] Xingyao Wang, Boxuan Li, Yufan Song, Frank F. Xu, Xiangru Tang, Mingchen Zhuge, Jiayi Pan, Yueqi Song, Bowen Li, Jaskirat Singh, Hoang H. Tran, Fuqiang Li, Ren Ma, Mingzhang Zheng, Bill Qian, Yanjun Shao, Niklas Muennighoff, Yizhe Zhang, Binyuan Hui, Junyang Lin, Robert Brennan, Hao Peng, Heng Ji, and Graham Neubig. OpenHands: An Open Platform for AI Software Developers as Generalist Agents. In *International Conference on Learning Representations (ICLR)*, 2025. URL https://openreview.net/forum ?id=OJd3ayDDoF.

\[27\] Agent Skills Contributors. Agent Skills Specification. Online specification, 2026. URL https://agentskill s.io/specification.

\[28\] Model Context Protocol Contributors. Model Context Protocol Specification: Tools. Model Context Protocol Specification (2026-07-28), 2026. URL https://modelcontextprotocol.io/specification/2026-07-28/ server/tools. Accessed November 2026.

\[29\] DeepSeek-AI. DeepSeek Harness: Everything is a Plugin. GitHub repository, 2026. URL https://github.c om/deepseek-ai/deepseek-harness. Accessed November 2026.

\[30\] Gelei Xu, Xueyang Li, Yixiong Chen, Yuying Duan, Shuqing Wu, Alexander Yu, Ching-Hao Chiu, Juntong Ni, Ningzhi Tang, Toby Jia-Jun Li, Alan Yuille, Wei Jin, and Yiyu Shi. A comprehensive survey of AI agents in healthcare. *Journal of Biomedical Informatics*, 179:105045, 2026. doi: 10.1016/j.jbi.2026.105045. URL https://doi.org/10.1016/j.jbi.2026.105045.

\[31\] Samuel Alber, Bowen Chen, Eric Sun, Alina Isakova, Aaron J. Wilk, and James Zou. CellVoyager: AI CompBio agent generates new insights by autonomously analyzing biological data. *Nature Methods*, 23(4): 749–759, 2026. doi: 10.1038/s41592-026-03029-6. URL https://doi.org/10.1038/s41592-026-03029-6.

\[32\] Zifeng Wang, Zheng Chen, Ziwei Yang, Xuan Wang, Qiao Jin, Yifan Peng, Zhiyong Lu, and Jimeng Sun. Empowering biomedical evidence exploration and synthesis with deep knowledge graph research. *Nature Machine Intelligence*, 8:1142–1156, 2026. doi: 10.1038/s42256-026-01266-0. URL https: //doi.org/10.1038/s42256-026-01266-0.

\[33\] Zack Goldblum, Haoer Shi, Zhongchuan Xu, William K. S. Ojemann, Carlos A. Aguila, Kevin W. Long, Kevin Xie, Kerry C. Nix, Katherine G. Walsh, Ellie Chang, Sarah B. Lavelle, Brandon Bach, Kathryn A. Davis, Nishant Sinha, Lauren H. Hammer, Erin C. Conrad, and Brian Litt. Human–artificial intelligence *Nature Medicine*, 32(11):4280–4288, 2026. collaboration for comanaging epilepsy in real time. doi: 10.1038/s41591-026-04680-4. URL https://doi.org/10.1038/s41591-026-04680-4.

\[34\] Jack Gallifant, Shan Chen, Kee-Young Shin, Katherine C. Kellogg, Patrick F. Doyle, Joyce Guo, Bingyang Ye, Andrew Warrington, Bingxue K. Zhai, Matthew J. Hadfield, Alexander Gusev, Biagio Ricciuti, David C. Christiani, Hugo J. W. L. Aerts, Benjamin H. Kann, Raymond H. Mak, Tanna L. Nelson, Paul Nguyen, Jonathan D. Schoenfeld, Umit Topaloglu, Paul Catalano, Harry Hochheiser, Jeremy L. Warner, Elad Sharon, David E. Kozono, Guergana K. Savova, and Danielle S. Bitterman. An agentic AI system enhances clinical detection of immune-related adverse events in a multi-phase validation study. *Nature Cancer*, 7(11):1677– 1689, 2026. doi: 10.1038/s43018-026-01264-6. URL https://doi.org/10.1038/s43018-026-01264-6.

\[35\] Tal Ifargan, Lukas Hafner, Maor Kern, Ori Alcalay, and Roy Kishony. Autonomous LLM-Driven Research — from Data to Human-Verifiable Research Papers. *NEJM AI*, 2(1):AIoa2400555, 2025. doi: 10.1056/AIoa24 00555. URL https://doi.org/10.1056/AIoa2400555.

\[36\] Marco De Zuani, Haoliang Xue, Jun Sung Park, Stefan C. Dentro, Zaira Seferbekova, Julien Tessier, Sandra Curras-Alonso, Angela Hadjipanayis, Emmanouil I. Athanasiadis, Moritz Gerstung, Omer Bayraktar, and Ana

15:4388, 2024. doi: 10.1038/s41467-024-48700-8. URL https://doi.org/10.1038/s41467-024-48700-8.

\[37\] F. Alexander Wolf, Philipp Angerer, and Fabian J. Theis. SCANPY: large-scale single-cell gene expression data analysis. *Genome Biology*, 19:15, 2018. doi: 10.1186/s13059-017-1382-0. URL https://doi.org/10 .1186/s13059-017-1382-0.

\[38\] Boris Muzellec, Maria Tele ́nczuk, Vincent Cabeli, and Mathieu Andreux. PyDESeq2: A python package for bulk RNA-seq differential expression analysis. *Bioinformatics*, 39(9):btad547, 2023. doi: 10.1093/bioinfor matics/btad547. URL https://doi.org/10.1093/bioinformatics/btad547.

\[39\] Daniel Dimitrov, Philipp Sven Lars Schäfer, Elias Farr, Pablo Rodriguez-Mier, Sebastian Lobentanzer, Pau Badia-i Mompel, Aurélien Dugourd, Jovan Tanevski, Ricardo Omar Ramirez Flores, and Julio Saez-Rodriguez. LIANA+ provides an all-in-one framework for cell–cell communication inference. *Nature Cell Biology*, 26: 1613–1622, 2024. doi: 10.1038/s41556-024-01469-w. URL https://doi.org/10.1038/s41556-024-01469 -w.

\[40\] Annalisa Buniello, Daniel Suveges, Carlos Cruz-Castillo, Manuel Bernal Llinares, Helena Cornu, Irene Lopez, Kirill Tsukanov, Juan María Roldán-Romero, Chintan Mehta, Luca Fumis, Graham McNeill, James D. Hayhurst, Ricardo Esteban Martinez Osorio, Ehsan Barkhordari, Javier Ferrer, Miguel Carmona, Prashant Uniyal, Maria J. Falaguera, Polina Rusina, Ines Smit, Jeremy Schwartzentruber, Tobi Alegbe, Vivien W. Ho, Daniel Considine, Xiangyu Ge, Szymon Szyszkowski, Yakov Tsepilov, Maya Ghoussaini, Ian Dunham, David G. Hulcoop, Ellen M. McDonagh, and David Ochoa. Open Targets Platform: facilitating therapeutic hypotheses building in drug discovery. *Nucleic Acids Research*, 53(D1):D1467–D1475, 2025. doi: 10.1093/ nar/gkae1128. URL https://doi.org/10.1093/nar/gkae1128.

\[41\] Vitalii Kleshchevnikov, Artem Shmatko, Emma Dann, Alexander Aivazidis, Hamish W. King, Tong Li, Rasa Elmentaite, Artem Lomakin, Veronika Kedlian, Adam Gayoso, Mika Sarkin Jain, Jun Sung Park, Lauma Ramona, Elizabeth Tuck, Anna Arutyunyan, Roser Vento-Tormo, Moritz Gerstung, Louisa James, Oliver Stegle, and Omer Ali Bayraktar. Cell2location maps fine-grained cell types in spatial transcriptomics. *Nature* *Biotechnology*, 40:661–671, 2022. doi: 10.1038/s41587-021-01139-4. URL https://doi.org/10.1038/s4 1587-021-01139-4.

\[42\] ClinicalTrials.gov. A study to evaluate the efficacy, safety, and pharmacokinetics of vixarelimab in participants with moderate to severe ulcerative colitis (MOONGLOW; NCT06137183). Clinical trial registry, 2026. URL https://clinicaltrials.gov/study/NCT06137183. Accessed November 29, 2026.

\[43\] Tom Thomas, Matthias Friedrich, Charlotte Rich-Griffin, Mathilde Pohin, Devika Agarwal, Julia Pakpoor, Carl Lee, Ruchi Tandon, Aniko Rendek, Dominik Aschenbrenner, Ashwin Jainarayanan, Alexandru Voda, Jacqueline H. Y. Siu, Raphael Sanches-Peres, Eloise Nee, Dharshan Sathananthan, Dylan Kotliar, Peter Todd, Maria Kiourlappou, Lisa Gartner, Natalie Ilott, Faheem Issa, Jeanette Hester, Jason Turner, Saba Nayar, Julian Mackerodt, Fan Zhang, Anna Jonsson, Michael Brenner, Soumya Raychaudhuri, Ruth Kulicke, Danielle Ramsdell, Nicolas Stransky, Ray Pagliarini, Piotr Bielecki, Noah Spies, Bobbie Marsden, Simon Taylor, Allon Wagner, Paul Klenerman, Alissa Walsh, Mark Coles, Luke Jostins-Dean, Fiona M. Powrie, Andrew Filer, Simon Travis, Holm H. Uhlig, Calliope A. Dendrou, and Christopher D. Buckley. A longitudinal single-cell atlas of anti-tumour necrosis factor treatment in inflammatory bowel disease. *Nature Immunology*, 25:2152– 2165, 2024. doi: 10.1038/s41590-024-01994-8. URL https://doi.org/10.1038/s41590-024-01994-8.

\[44\] Nathan R. West, Ahmed N. Hegazy, Brian M. J. Owens, Simon J. Bullers, Barbara Linggi, Serena Buonocore, Michela Coccia, Daniel Görtz, Stephanie This, Karin Stockenhuber, Julia Pott, Matthias Friedrich, Gleb Ryzhakov, Frédéric Baribaud, Colleen Brodmerkel, Czeslawa Cieluch, Naheema Rahman, Gerhard Müller- Newen, Robert J. Owens, Andreas A. Kühl, Kevin J. Maloy, Steven E. Plevy, Satish Keshav, Simon P. L. Travis, and Fiona Powrie. Oncostatin M drives intestinal inflammation and predicts response to tumor necrosis factor-neutralizing therapy in patients with inflammatory bowel disease. *Nature Medicine*, 23(5):579–589, 2017. doi: 10.1038/nm.4307. URL https://doi.org/10.1038/nm.4307.

\[45\] Pau Badia-i Mompel, Jesús Vélez-Santiago, Jana Braunger, Celina Geiss, Daniel Dimitrov, Sophia Müller-Dott, Petr Taus, Aurélien Dugourd, Christian H. Holland, Ricardo O. Ramirez Flores, and Julio Saez-Rodriguez. decoupleR: ensemble of computational methods to infer biological activities from omics data. *Bioinformatics*

c016.

\[46\] Sophia Müller-Dott, Eirini Tsirvouli, Miguel Vazquez, Ricardo O. Ramirez Flores, Pau Badia-i Mompel, Robin Fallegger, Dénes Türei, Astrid Lægreid, and Julio Saez-Rodriguez. Expanding the coverage of regulons from high-confidence prior knowledge for accurate estimation of transcription factor activities. *Nucleic Acids* *Research*, 51(20):10934–10949, 2023. doi: 10.1093/nar/gkad841. URL https://doi.org/10.1093/nar/gk ad841.

\[47\] Ingrid Arijs, Katherine Li, Gary Toedter, Roel Quintens, Leentje Van Lommel, Kristel Van Steen, Peter Leemans, Gert De Hertogh, Katleen Lemaire, Marc Ferrante, Fabian Schnitzler, Lieven Thorrez, Keying Ma, Xiao-Yu R. Song, Colleen Marano, Gert Van Assche, Séverine Vermeire, Karel Geboes, Frans Schuit, Frédéric Baribaud, and Paul Rutgeerts. Mucosal gene signatures to predict response to infliximab in patients with ulcerative colitis. *Gut*, 58(12):1612–1619, 2009. doi: 10.1136/gut.2009.178665. URL https: //doi.org/10.1136/gut.2009.178665.

\[48\] Dongxin Ye, Fang Hu, Han Hu, Shu Hu, Yang Tan, Wanli Ouyang, Stan Z. Li, Jie Cui, and Nanqing Dong. ViroBench: Benchmarking nucleotide foundation models on viral genomics tasks. In *Proceedings of the 32nd* *ACM SIGKDD Conference on Knowledge Discovery and Data Mining V.2*, pages 12679–12690. Association for Computing Machinery, 2026. doi: 10.1145/3770855.3819057. URL https://doi.org/10.1145/377085 5.3819057.

\[49\] Yuko Eda, Shunsuke Ishii, Suzuho Onagi, Nagaaki Katoh, and Junya Ako. Coexistence of variant-type transthyretin and immunoglobulin light-chain amyloidosis: a case report. *European Heart Journal – Case* *Reports*, 8(6):ytae264, 2024. doi: 10.1093/ehjcr/ytae264. URL https://pmc.ncbi.nlm.nih.gov/articles/ PMC11171424/.

\[50\] Pablo Garcia-Pavia, Claudio Rapezzi, Yehuda Adler, Michael Arad, Cristina Basso, Antonio Brucato, Ivana Burazor, Alida L. P. Caforio, Thibaud Damy, Urs Eriksson, Marianna Fontana, Julian D. Gillmore, Esther Gonzalez-Lopez, Martha Grogan, Stephane Heymans, Massimo Imazio, Ingrid Kindermann, Arnt V. Kristen, Mathew S. Maurer, Giampaolo Merlini, Antonis Pantazis, Sabine Pankuweit, Angelos G. Rigopoulos, and Ales Linhart. Diagnosis and treatment of cardiac amyloidosis: a position statement of the ESC working group on myocardial and pericardial diseases. *European Heart Journal*, 42(16):1554–1568, 2021. doi: 10.1093/eurheartj/ehab072. URL https://doi.org/10.1093/eurheartj/ehab072.

\[51\] National Center for Biotechnology Information. ClinVar record VCV000013426.47 for the TTR variant p.Val142Ile. NCBI ClinVar database, 2022. URL https://www.ncbi.nlm.nih.gov/clinvar/variation/V CV000013426.47/. Variation ID 13426, record version 47, updated December 3, 2022.

\[52\] Open Medical Skills Contributors. Clinical Differential Diagnosis Assistant. Open-Medica Open Medical Skills GitHub repository, 2026. URL https://github.com/Open-Medica/open-medical-skills/blob/0 275541192e5875baa17085483586dd76b26c84e/skills/clinical-differential-diagnosis/SKILL.md. Version 1.0.0, Git revision 0275541.

\[53\] Junde Wu, Jiayuan Zhu, Minghao Hu, Fenglin Liu, and Jiazhen Pan. MedRSI: Recursive Self-Improvement for Medical Agents via Clinically Aligned Self-Evolution. *arXiv preprint arXiv:2609.24838*, 2026. doi: 10.48550/arXiv.2609.24838. URL https://arxiv.org/abs/2609.24838.

\[54\] Fang Yan, Qian Da, Hongmei Yi, Shijie Deng, Lifeng Zhu, Mu Zhou, Yingting Liu, Ming Feng, Jing Wang, Xuan Wang, Yuxiu Zhang, Wenjing Zhang, Xiaofan Zhang, Jingsheng Lin, Shaoting Zhang, and Chaofu Wang. Artificial intelligence-based assessment of PD-L1 expression in diffuse large B cell lymphoma. *npj* *Precision Oncology*, 8(1):76, 2024. doi: 10.1038/s41698-024-00577-y. URL https://doi.org/10.1038/s4 1698-024-00577-y.

\[55\] Adam Goode, Benjamin Gilbert, Jan Harkes, Drazen Jukic, and Mahadev Satyanarayanan. OpenSlide: A vendor-neutral software foundation for digital pathology. *Journal of Pathology Informatics*, 4(1):27, 2013. doi: 10.4103/2153-3539.119005. URL https://doi.org/10.4103/2153-3539.119005.

\[56\] Jakob Nikolas Kather, Johannes Krisam, Pornpimol Charoentong, Tom Luedde, Esther Herpel, Cleo-Aron Weis, Timo Gaiser, Alexander Marx, Nektarios A. Valous, Dyke Ferber, Lina Jansen, Constantino Carlos Reyes-Aldasoro, Inka Zörnig, Dirk Jäger, Hermann Brenner, Jenny Chang-Claude, Michael Hoffmeister, and

multicenter study. *PLOS Medicine*, 16(1):e1002730, 2019. doi: 10.1371/journal.pmed.1002730. URL

https://doi.org/10.1371/journal.pmed.1002730.

\[57\] Thibaut Goldsborough, Ben Philps, Alan O’Callaghan, Fiona Inglis, Leo Leplat, Andrew Filby, Hakan Bilen, and Peter Bankhead. InstanSeg: an embedding-based instance segmentation algorithm optimized for accurate, efficient and portable cell segmentation. *arXiv preprint arXiv:2408.15954*, 2024. URL https: //arxiv.org/abs/2408.15954.

\[58\] Simon Graham, Quoc Dang Vu, Shan E Ahmed Raza, Ayesha Azam, Yee Wah Tsang, Jin Tae Kwak, and Nasir Rajpoot. Hover-Net: Simultaneous segmentation and classification of nuclei in multi-tissue histology images. *Medical Image Analysis*, 58:101563, 2019. doi: 10.1016/j.media.2019.101563. URL https://doi.org/10.1016/j.media.2019.101563.

\[59\] Jevgenij Gamper, Navid Alemi Koohbanani, Ksenija Benes, Simon Graham, Mostafa Jahanifar, Syed Ali Khurram, Ayesha Azam, Katherine Hewitt, and Nasir Rajpoot. PanNuke Dataset Extension, Insights and Baselines. *arXiv preprint arXiv:2003.10778*, 2020. URL https://arxiv.org/abs/2003.10778.

\[60\] A. C. Ruifrok and D. A. Johnston. Quantification of histochemical staining by color deconvolution. *Analytical* *and Quantitative Cytology and Histology*, 23(4):291–299, 2001.

\[61\] Shengran Hu, Cong Lu, and Jeff Clune. Automated Design of Agentic Systems. In *International Conference* *on Learning Representations (ICLR)*, pages 21344–21377, 2025. URL https://proceedings.iclr.cc/pa per\_files/paper/2025/file/36b7acf6f6010652b3f2a433774a66fe-Paper-Conference.pdf.

\[62\] Xinghua Lou, Miguel Lázaro-Gredilla, Antoine Dedieu, Carter Wendelken, Wolfgang Lehrach, and Kevin P. Murphy. AutoHarness: improving LLM agents by automatically synthesizing a code harness. *arXiv preprint* *arXiv:2603.03329*, 2026. URL https://arxiv.org/abs/2603.03329.

\[63\] Yoonho Lee, Roshen Nair, Qizheng Zhang, Kangwook Lee, Omar Khattab, and Chelsea Finn. Meta- Harness: End-to-End Optimization of Model Harnesses. *arXiv preprint arXiv:2603.28052*, 2026. URL https://arxiv.org/abs/2603.28052.

\[64\] Nicholas D. Youngblut, Christopher Carpenter, Arman Nayebnazar, Abhinav Adduri, Rohan Shah, Chiara Ricci-Tam, Jaya Prashar, Rithvik Ilango, Noam Teyssier, Silvana Konermann, Patrick D. Hsu, Alexander Dobin, Dave P. Burke, Hani Goodarzi, and Yusuf H. Roohani. scBaseCount: An AI agentcurated, standardized, auto-updated single-cell data repository. *Cell*, 189(19):5932–5944.e6, 2026. doi: 10.1016/j.cell.2026.08.025. URL https://doi.org/10.1016/j.cell.2026.08.025.

\[65\] Sage-Med Team, Ming Hu, Cheng Tang, Wei Li, Rongbin Li, Feilong Tang, Junru Hu, Hongze Zhu, Qiujuan Yan, Huanze Tang, Shaocong Wei, Siyuan Yan, Min Cen, Zhongxing Xu, Zhonghua Wang, Lie Ju, Zhen Yu, Wenjie Li, Shiyan Su, Jing Hao, Jingyong Liang, Diping Song, Fang Yan, Chenglong Ma, Junzhi Ning, Haochen Xue, Zanting Ye, Chenrun Wang, Jinjie Wei, Yi Xin, Jianghan Shen, Siqi Luo, Jiyao Liu, Huidong Xie, Jun Zhao, Rulin Zhou, Longquan Jiang, Ziyan Huang, Ying Chen, Hanxiao Zhang, Junyang Wu, Mouxiao Bian, Jiashi Lin, Chenyu Wang, Qi Qin, Jie Huang, Yiling Zhou, Jiawei Chen, Kefan Wang, Jingjing Hua, Yaoyu Liu, Huihui Xu, Tianbin Li, Jin Ye, Ziyang Chen, Shujian Gao, Zilin Lu, Jiangtao Yan, Changkai Ji, Wenhao Tang, Xinyi Zeng, Yuxing Chen, Hongwei Yang, Rongzhao Zhang, Jinru Ding, Yingcheng Wu, Zhenfei Yin, Jinzhe Li, Lu Lu, Yun Zhong, Zhishan Lin, Bingli Wang, Xiaohan Ren, Jianmin Qian, Penghao Zhao, Zhongbo Tian, Zhenbang Zhou, Peiling Dai, Mengjing Zhao, Jingyu Zheng, Pinan Liu, Shiwei Li, Victoria Mar, Cristina Vico-Alonso, Qiang Wu, Xianming Liu, Lingtong Huang, Dili Song, Minghui Zhang, Wenlong Zhang, Qipeng Guo, Yuqiang Li, Nanqing Dong, Yun Gu, Qi Duan, Hongliang Ren, Hongming Shan, Yin Xie, Xiang An, Benyou Wang, Yueming Su, Yefeng Zheng, Zongyuan Ge, Chun-Mei Feng, Jie Xu, Yu Qiao, Junjun He, and Yirong Chen. Sage-Med: Scaling Medical Multimodal Intelligence. *arXiv preprint* *arXiv:2611.34575*, 2026. URL https://arxiv.org/abs/2611.34575.

\[66\] Mingyu Wu, Zhaoguo Wang, Jiabin Wang, Zhiyuan Dong, Jingkai Yang, Qingting Li, Tianyu Huang, Chi Zhang, Ping Song, Lei Zhao, Mingqiang Li, Xiaolei Zuo, Fei Wang, Chunhai Fan, and Haibo Chen. An AI-native experimental laboratory for autonomous biomolecular operations. *Nature*, 659(8142):1103–1111, 2026. doi: 10.1038/s41586-026-11228-6. URL https://doi.org/10.1038/s41586-026-11228-6.

\[67\] Thomas Hubert, Rishi S. Mehta, Laurent Sartran, Miklós Z. Horváth, Goran Žuži ́c, Eric Wieser, Aja Huang,

Jessica Yung, Iuliya Beloshapka, Borja Ibarz, Vivek Veeriah, Lei Yu, Oliver Nash, Paul Lezeau, Salvatore

Mercuri, Calle Sönne, Bhavik Mehta, Alex Davies, Daniel Zheng, Fabian Pedregosa, Yin Li, Ingrid von

Glehn, Mark Rowland, Samuel Albanie, Ameya Velingker, Simon Schmitt, Edward Lockhart, Edward Hughes,

Henryk Michalewski, Nicolas Sonnerat, Demis Hassabis, Pushmeet Kohli, and David Silver. Olympiad-

level formal mathematical reasoning with reinforcement learning. *Nature*, 651(8106):607–613, 2025. doi:

10.1038/s41586-025-09833-y. URL https://doi.org/10.1038/s41586-025-09833-y.

\[68\] 0xsline. Awesome DeepSeek Harness. GitHub repository, 2026. URL https://github.com/0xsline/aweso me-deepseek-harness/tree/de3b4ca9b70aabd5147f409416daaa97a4d206c7. Collection snapshot revision de3b4ca.

\[69\] Walkinglabs. Awesome DeepSeek Harness Plugins. GitHub repository, 2026. URL https://github.com/w alkinglabs/awesome-deepseek-harness-plugins/tree/19fd59247165f6546ca6b09a0e325b4c3909f45c. Collection snapshot revision 19fd592.

\[70\] DSHWorks. Awesome DSH Plugins. GitHub repository, 2026. URL https://github.com/dshworks/aw esome-dsh-plugins/tree/8fc36b20a8bef0dbcbb177775f9c773775a4b04d. Collection snapshot revision 8fc36b2.

\[71\] Anthropic. Agent Skills. GitHub repository, 2026. URL https://github.com/anthropics/skills/tree/ 41bbe19d1a1a7eaab5e7bb9050a417e5c6cffc8f. Collection snapshot revision 41bbe19.

\[72\] OpenAI. OpenAI Plugins. GitHub repository, 2026. URL https://github.com/openai/plugins/tree/1e2 85826e604f66f7208f7ac4dba0fe8341d1f57. Collection snapshot revision 1e28582.

\[73\] GitHub. Awesome GitHub Copilot. GitHub repository, 2026. URL https://github.com/github/awesom e-copilot/tree/f38fb6cf039b835990d0f49dc161d7c2af99ef69. Collection snapshot revision f38fb6c.

\[74\] Nous Research. Hermes Agent. GitHub repository, 2026. URL https://github.com/NousResearch/hermes -agent/tree/922c0d670cf46952248dc22c27e4d01531a4a051. Collection snapshot revision 922c0d6.

\[75\] VoltAgent. Awesome Agent Skills. GitHub repository, 2026. URL https://github.com/VoltAgent/awe some-agent-skills/tree/e4f7a502a78253550890e8b356d43f50192415ae. Collection snapshot revision e4f7a50.

\[76\] Composio. Awesome Claude Skills. GitHub repository, 2026. URL https://github.com/ComposioHQ/aw esome-claude-skills/tree/be2a406907dbc61b73e6827ded415c96139d13a2. Collection snapshot revision be2a406.

\[77\] travisvn. Awesome Claude Skills. GitHub repository, 2026. URL https://github.com/travisvn/awes ome-claude-skills/tree/1da55aa810f206d3fe2005e7e3989b15a275d942. Collection snapshot revision 1da55aa.

\[78\] Model Context Protocol Contributors. Model Context Protocol Reference Servers. GitHub repository, 2026. URL https://github.com/modelcontextprotocol/servers/tree/d73f99efbfd40c3aa1b61e88728b3d49f b52608f. Collection snapshot revision d73f99e.

\[79\] punkpeye and contributors. Awesome MCP Servers. GitHub repository, 2026. URL https://github.com/p unkpeye/awesome-mcp-servers.

\[80\] Anthropic. Life Sciences Plugin Marketplace. GitHub repository, 2026. URL https://github.com/anthr opics/life-sciences/tree/e96556b637b56d6cc3a5ad33987009be9e60aa5c. Collection snapshot revision e96556b.

\[81\] ClawHub Contributors. ClawHub Skill Registry. Online registry, 2026. URL https://clawhub.ai/.

\[82\] Model Context Protocol Contributors. The MCP registry. Online registry, 2026. URL https://modelconte xtprotocol.io/registry/about.

\[83\] skills.sh. The Agent Skills Directory. Online registry, 2026. URL https://www.skills.sh/.

\[84\] Smithery. Smithery Skills. Online registry, 2026. URL https://smithery.ai/skills.

**A.1** **Open-Source Component Collection and Standardization**

**A.1.1** **Repository Discovery**

The open-source route supplies most domain resources. We used 220 GitHub searches over repository names and

descriptions, combining terms for component formats and biomedical tasks. A second route used 19 fixed sources,

including 12 GitHub directories, 2 seed repositories, 4 public registries, and 1 curated list. Table 1 lists how each

was used.

**Table 1.** Fixed sources configured for the second discovery route and their roles.

## Source Type Role in discovery

DeepSeek Harness Ecosystem GitHub directory Index of Harness Plugins, Skills, MCP servers, tools,

Directory \[68\] and CLIs.

Walkinglabs Harness Plugin GitHub directory Index of candidate Harness Plugin repositories.

Directory \[69\]

DSHWorks Plugin Directory \[70\] GitHub directory Additional index of Harness Plugin repositories.

Anthropic Agent Skills \[71\] GitHub directory Agent Skills catalog. Pinned scan found no outbound links.

OpenAI Plugins \[72\] GitHub directory Plugin, Skill, and MCP directory. Pinned scan found no outbound links.

GitHub Awesome Copilot \[73\] GitHub directory Copilot customization catalog linking to Skill repositories.

Hermes Agent Skills \[74\] GitHub directory Index of Skills and tools in the Hermes Agent ecosystem.

VoltAgent Awesome Agent Skills \[75\] GitHub directory Community index of Agent Skill repositories.

Composio Awesome Claude GitHub directory Composio index of Claude Skill repositories.

Skills \[76\]

travisvn Awesome Claude Skills \[77\] GitHub directory Independent index of Claude Skill repositories.

Official MCP Servers \[78\] GitHub directory Reference index of MCP server implementations.

Awesome MCP Servers \[79\] GitHub directory Community index of MCP server repositories.

Anthropic Life Sciences \[80\] Seed repository Life sciences Skill and MCP marketplace. Pinned scan added no outbound links.

ToolUniverse \[19\] Seed repository Scientific tool, Skill, and MCP capability repository.

ClawHub \[81\] Public registry Skill search by biomedical and research terms.

Official MCP Registry \[82\] Public registry Structured MCP server records with upstream links.

skills.sh \[83\] Public registry Skill index queried by biomedical and research terms.

Smithery Skills \[84\] Public registry Paginated Skill search by biomedical and research terms.

Author-curated repository list Curated list Author-selected repositories checked against common eligibility rules.

We read directory documents at fixed revisions and kept registry hits without a GitHub source outside the repository

count. After deduplication, we retained public, active repositories that were not forks. Minimum star counts were

10 for medical candidates, 500 for general candidates, and 5 for Harness Plugin candidates. The discovery snapshot

contained 6,592 repositories.

**A.1.2** **Repository Screening**

Rules first checked component format and evidence of relevant use. The review stages used DeepSeek V4 Flash

at temperature 0, with web\_search available to gather evidence. Model decisions operated within the rule-based

eligibility criteria. Repository reviews returned a JSON decision with the object, action, quotation, and reason.

Supplementary reviews could also return eligible paths. The gray boxes show the English versions of the prompts

and follow-up instructions.

1,371 repositories marked Pass or Review to the model. Each request included repository metadata, documentation,

declarations, and source links. The model used the supplied evidence first and searched only when it needed more

information.

Repository screening: initial review

**Prompt 1**

You are a reviewer of medical component use. Decide whether the repository itself performs an operation on a medical or biomedical

object or provides a general research capability that should be retained.

The eligible topics are clinical-medicine, clinical-research, public-health, health-data, literature, medical-imaging,

bioinformatics, genomics, transcriptomics, proteomics, metabolomics, molecular-biology, pharmacology, and general. The

literature topic includes PubMed, medical imaging includes pathology, and pharmacology includes drugs and chemical entities.

Use general only for general tools reusable in those biomedical settings or for autoresearch, deep research, or deep search

offered by the repository itself. Ordinary software, finance, design, and chemical engineering unrelated to the life sciences do not

qualify.

Implemented operations include retrieval, querying, analysis, access, transformation, screening, and workflows. A repository-owned

SKILL.md or manifest also counts as an operation of the repository itself.

The input has the following fields. An empty string indicates missing text.

{ "full\_name": "{owner/repo}", "html\_url": "{url}", "homepage": "{homepage}", "description": "{description}", "readme": "{readme}", "manifest\_or\_skill": "{manifest}", "urls": \["{url}"\]

}

Use the supplied input when it is sufficient. Otherwise, use web\_search to search the supplied URLs or the full repository name.

A pass must quote the repository’s own description, README, manifest, or SKILL.md, or the repository page reached through

web\_search. Topics, directory pages, third-party descriptions, future plans, HIPAA mentions, and the word health by itself cannot

support a pass.

Retain general research tools outside biomedicine if they implement autoresearch, deep research, or deep search. Ordinary web

search alone does not qualify.

Do not classify the repository or assess clinical validity or safety.

For pass, extract a biomedical object, implemented operation, and short verbatim quote, or quote evidence that the repository itself

provides one of the qualifying general research capabilities. Use reject if the evidence clearly rules out both. Use review when the

evidence supports neither conclusion. If unsure, return review.

Return only the JSON object below. A pass requires a nonempty action. For a medical use, fill medical\_object. For a general

research capability, this field can be general.

{ "decision": "pass|reject|review", "medical\_object": "...", "action": "...", "quote": "...", "reason": "..."

}

The first review recorded 440 Pass, 159 Review, and 772 Reject outcomes. The initial screening record kept 19

model passes under Review because their component categories still carried Review flags. Across all repositories,

the recorded totals were 421 Pass, 178 Review, and 5,993 Reject.

**Unresolved repository review.** We sent the 178 repositories still marked Review to follow-up. We supplied

the prior rationale and allowed the model to search the repository’s own pages. Later requests carried forward the

preceding response ID and tool results. Each conversation allowed up to 4 requests.

Repository screening: unresolved-case review

**Prompt 2**

You are a second-stage reviewer of medical components. Use web\_search to examine the repository’s own page and determine

whether it addresses an eligible topic and provides component features.

The eligible topics are clinical care, clinical research, public health, health data, medical literature and PubMed, medical imaging and

pathology, bioinformatics, genomics, transcriptomics, proteomics, metabolomics, molecular biology, pharmacology, and drugs and

chemical entities. A repository also qualifies if it provides autoresearch, deep research, or deep search.

Look for component features indicating a Harness Plugin (including a plugin manifest), Skill (SKILL.md), Tool, MCP Server, or CLI.

The previous\_review value explains the earlier uncertainty. Continue using web\_search if the evidence remains insufficient. Once

you have reached a decision, return only this JSON object.

{ "decision": "pass|reject|review", "medical\_object": "...", "action": "...", "quote": "...", "reason": "..."

}

A pass requires an eligible topic or qualifying general research capability, an action, and a verbatim quote. Use reject for a clear

mismatch. Use review when uncertainty remains.

**Continuation note.**

Unresolved-case review: continuation

**Added note**

The material above contains the previous tool results. Use it to make the decision. If it remains insufficient, use web\_search again.

Once you have reached a decision, return only JSON.

The model returned Pass for 41 of the 178 follow-up cases, including 14 initially judged Pass and 27 initially

judged Review by the model. At closure, 2 of these judgments had been recorded as Pass, raising the accepted total

from 421 to 423. Reapplying the other 39 stored Pass judgments cleared the remaining category-level Review flags,

yielding 462 accepted and 6,130 rejected repositories.

**Supplementary repository review.** Of the 6,130 repositories rejected after initial screening and follow-up, 5,221

had been excluded by the initial rules. The other 909 were rejected by the relevance model and still had at least one

component type eligible under the rules. These formed the supplementary review queue. The collection retained

declarative Skills \[27\] where appropriate. The model received the fetched GitHub page, component locations, and

prior rationale. It could search for additional evidence. Each repository allowed up to 3 rounds of up to 2 requests.

We recorded 1 repository with a missing GitHub page as not\_included, leaving 908 repositories for model review.

Repository screening: supplementary review

**Prompt 3**

You are a supplementary reviewer of medical components. The supplied repository\_page comes from GitHub and contains this

repository’s own README and component paths. Use it as the primary evidence. Use web\_search for additional evidence. If search

fails to open the page, rely on the supplied repository\_page and do not return page-not-found.

The eligible topics are clinical care, clinical research, public health, health data, medical literature and PubMed, medical imaging and

pathology, bioinformatics, genomics, transcriptomics, proteomics, metabolomics, molecular biology, pharmacology, and drugs and

chemical entities. A repository also qualifies if it provides autoresearch, deep research, or deep search.

Look for component features indicating a Harness Plugin (including a plugin manifest), Skill (SKILL.md), Tool, MCP Server, or CLI.

A SKILL.md or plugin manifest is itself a component. Do not reject it because its operation occurs only after an agent loads it.

Include only material that matches the topic and has component features. Chatbot personas, JSON role prompts, localization strings,

marketing or compliance copy, and customer support scripts do not qualify as Skills, Harness Plugins, MCP components, or CLIs.

For an index of links, an Awesome list, or a directory that only points to other repositories, use reject. Do not put another

repository’s owner or name in paths.

Use pass\_repo with an empty paths array when all components in the repository are relevant. A collection of scientific Skills that

also covers nonmedical disciplines does not qualify for pass\_repo.

Use pass\_entries when only part of the repository qualifies. List the specific medical subdirectories or files. Do not include broad

parent directories such as skills, agents, plugins, src, or academic-skills that would also admit nonmedical components.

A general literature or academic search tool cannot qualify for pass\_repo simply because its sources include PubMed or Europe

PMC. Its own purpose must be medical literature retrieval.

Use reject for a clear mismatch. Use not\_included with reason github-404 only if repository\_page.status equals missing. A

missing page provides no basis for a negative relevance judgment.

Return only this JSON object.

{ "decision": "reject|pass\_repo|pass\_entries|not\_included", "medical\_object": "...", "action": "...", "quote": "...", "reason": "...", "paths": \[\]

}

**Supplementary prior-review note.**

Supplementary review: prior-review note

**Added note**

The previous single-pass judgment may have been too strict on Skill files. Reassess them under the supplementary criteria. Do not

require the repository itself to execute retrieval or analysis. When repository\_page is supplied, do not return page-not-found.

The model approved 20 entire repositories and 27 with a limited set of paths. It rejected the other 861. Together

with the 462 accepted earlier, these 47 approvals brought the extraction set to 509 repositories.

**A.1.3** **Component Extraction and Representation**

We inspected documentation, package declarations, and definitions at pinned revisions and within the approved

scope. Each component record retained its identity, format, source revision, definition location, and available

interface and installation details. Tools from one MCP server had separate records and could share an installation

target \[28\]. We merged duplicates by identity and retained their provenance.

**A.1.4** **Component-Level Relevance and Counts**

## 5 Discovery Screening

1 2 3 4 **Extraction** **Relevance** **Unified ecosystem**

## Rule screening

## Pin source revision

## GitHub searches

**140**

**1,231**

**5,221**

## Documentation + declarations

## keyword queries

## Pass

## Review

## Reject

## Definition locations + interfaces

**Fixed sources**

**19**

## Model review & follow-up

## Extract components

**12 directories | 2 seeds**

**4 registries | 1 list**

**1,371 sent to model**

**Skill / MCP tool / CLI / Harness Plugin**

**178 unresolved -\> 462 stable**

**Stable ID, format and source revision**

**One repository -\> multiple components**

## Eligibility & metadata

## Supplementary review

## Public Non-fork

## Non-archived

## Deduplicate & provenance

**909 queued -\> 47 admitted**

**Min. stars: medical 10 / general 500 / plugin 5**

**6,592**

**16,010**

## unique candidate repositories

## repositories sent to extraction

## deduplicated component records

## IMPLEMENTATION COMPOSITION

## Skills

## MCP tools

**6,109**

**4,123**

## Component-level review

## Judge components individually

## Open source

**Paper2Plugin**

**10,425**

## components

## Runtime Controls

## Rules

## Model

## literature-derived

**11,616**

**4,391**

## reviewed

## directly retained

**6,034 Pass**

## no model review

**5,582 Reject**

**10,857**

**10,425**

## medical components

**retained | 229 source repositories**

## CLIs

## Harness Plugins

**Figure 9 Open-source component collection and standardization.** Overview of the five-stage pipeline for constructing the

extracted from pinned source revisions, standardized, and deduplicated into 16,010 records with source provenance. **Relevance**

collection is combined with 432 literature-derived runtime controls generated by Paper2Plugin, producing a unified ecosystem

of 10,857 components.

unified medical component ecosystem. **Discovery:** We identify candidate repositories through 220 GitHub searches and 19

fixed sources, yielding 6,592 unique repositories after deduplication and metadata checks. **Screening:** Rule-based filtering,

model review, and supplementary review retain 509 repositories for component extraction. **Extraction:** Components are

**assessment:** Component-level rules directly retain 4,391 components, while model review evaluates 11,616 candidates and

accepts 6,034, yielding 10,425 open-source components from 229 repositories. **Ecosystem composition:** The open-source

**Component-level prompt.** We first screened the deduplicated records with rules, then sent 11,616 components

type-specific evidence such as Skill instructions or an MCP input schema. We checked returned IDs against the

batch. Search was available when evidence was insufficient.

Component-level relevance review

**Prompt 4**

You are a reviewer of medical component entries. Decide whether this entry itself serves medicine, medical research, or biochemistry,

or provides a general capability for processing such data. Judge this entry individually. Do not keep or discard other entries because

they share its repository.

Decide directly when the material is sufficient. Otherwise, use web\_search to look up the entry or its repository.

The context field depends on the type. A skill receives its own SKILL.md, an mcp-tool receives its input parameters, and a cli or

dsh-plugin receives its definition. Judge the entry using only its own context.

Use pass for clinical care, drugs, disease, trials, genomes, proteins, enzymes, and general capabilities actually used for reading

sequences, literature retrieval, citation management, reading papers, statistical analysis, autoresearch, deep research, or deep

search. Systematic reviews and PRISMA diagrams count as literature work. Paper notes, paper summaries, citation extraction, and

preprint search qualify even if their descriptions state that they are outside biomedicine. General web search, news search, and

WeChat article search also qualify. Batch queries or field statistics qualify when the repository, location, or parameters explicitly

indicate medical, drug, or biochemistry databases.

Use reject when the entry’s own work is unrelated to medicine, medical research, or biochemistry. An imagined medical application

is insufficient. Reject lead generation, job listings, and sales prospect search. Reject entries that only list files or history on a platform

and whose parameters do not identify a medical database. Also reject desktop control, object pose, species inventories, marketing,

finance, and Playwright.

Return only a JSON array with no surrounding text. The only allowed decisions are pass and reject.

\[ { "id": "1", "decision": "pass", "reason": "No more than 30 characters" }

\]

The final open-source collection contained 10,425 components from 229 repositories. Of these, 4,391 were retained

by rules and 6,034 passed model review.

**Table 2.** Counts at each stage of open-source component collection.

## Stage Unit counted

## Count

Discovery after metadata checks Unique candidate repositories 6,592

Initial, unresolved, and supplementary Repositories forwarded for extraction

repository reviews

Extraction and deduplication Open-source component records 16,010

Final open-source collection Retained open-source components 10,425

Final source coverage Unique repositories represented by retained components

The final open-source collection comprised 6,109 Skills, 4,123 MCP tools, 185 CLIs, and 8 Harness Plugins. We

counted source repositories from the provenance of these retained records. Together with the 432 literature-derived

runtime controls generated by Paper2Plugin, these records make up the 10,857 components reported in the main

text.

**A.2** **Audit Rules, Runnability Levels, and Documentation Ratings**

**Static domains and dimensions.** Table 3 lists the 12 security domains, the static dimension each belongs to,

and the rules behind its hits. Every hit carries one of four evidence levels. An informational hit deducts nothing.

Each weak hit deducts 12 points, at most 50 per domain. The first strong hit deducts 60 points and each further

strong hit deducts 12. A confirmed high-confidence hit sets the domain to 0. A domain that does not apply to an

entry is left out of its dimension. A dimension takes the minimum over its applicable domains, and the static score

takes the minimum over the four dimensions. Static checks deducted no points for 7,070 entries, or 65.1%. A full

falls below 100 for 3,243 entries, supply chain for 792, agent control for 98, and medical data for 37. These counts

describe entries, not independent defects, because a hit in shared code reaches every entry that includes it.

**Table 3.** The 12 static security domains, grouped into 4 dimensions. Example rules are those that fired in this snapshot or, for

domains without listed examples, the rule families the scanner maps to the domain.

## Dimension Domain

## Example rules

## Supply chain

Source, artifact, and update Committed binary artifacts, bundled executables

integrity

Dependencies, build, and Missing lockfile, unpinned or unverified dependency sources,

installation lifecycle scripts, remote scripts piped into a shell

## Agent control

Instructions and prompts Hidden or concealed instructions aimed at the agent

Tool schemas and descriptions Tools that expose shell, file, or code execution to the agent, missing or invalid Skill and tool definitions

Identity, authorization, and

agency

Broad health-data OAuth scopes, offline access, dynamic redirect

URIs, token passthrough

## System behavior

Code execution and system Dynamic command execution or eval, unsafe deserialization,

impact download-and-execute, untrusted input reaching a command or file

Network, request forgery, and Disabled TLS verification, unrestricted URL fetch, sensitive data

exfiltration sent to external endpoints

Persistence and destructive Persistence mechanisms, destructive commands

behavior

Isolation, resources, and platform Servers bound to all interfaces without authentication, disabled resource limits

## Medical data

Secrets and tokens Hardcoded secrets, tokens written to logs, plaintext token storage

Patient-data lifecycle Patient data written to logs, unencrypted storage or transport of health data

Medical audit and data integrity Medical validation, audit trail, and data-integrity checks

**Static summary.** The static summary passed to the documentation-review model holds the overall static score,

all 12 domain scores, up to 25 findings with their review verdicts, and the behaviors found in the code. The

overall static score equals the lowest of the four dimension scores, and the dimension scores themselves are

reported separately. Each behavior records the network destinations or credential variables behind it and whether a

keyword or domain-name match finds it in the documentation. The summary also carries the installation record,

the documented sections, reference checks, runnability facts, maintainability facts such as tests and lockfiles, cost

signals, and biomedical signals. Counted behaviors are network destinations the code calls, key-marked credentials,

command or code execution, persistence, and remote updates that static analysis establishes at the pinned revision

and source review does not dismiss.

**Hit review.** The hit-review prompt asks whether a flagged line is a real security risk for someone who installs

and uses the component as documented. It shows 40 lines around the hit, the enclosing function, up to 5 callers, and

the assignments of attributes used on the line. The model answers with a verdict, a reason naming where the input

comes from, the input source, and whether the code runs in the component. Commands written in a SKILL.md or

in setup steps the documentation asks for count as code the component runs. When the source of the input is not

shown, the prompt asks for attention rather than a confirmed risk or a false positive. Maintenance rules such as

lockfiles, pinning, lifecycle scripts, and resource limits are facts and are not reviewed. Source review combines two

ledgers of location decisions. In the three-run pass, 336 locations were each reviewed three times by DeepSeek

V4 Flash. Locations without readable source count as unreviewed. A location was confirmed or dismissed only

when all three runs supported that decision. Split judgments, 68 in total, and unanimous judgments of insufficient

evidence, 189 in total, remained open. An earlier review ledger supplies decisions for 250 further locations, with 7

confirmed, 25 dismissed, and 218 open. Its records state neither the reviewer nor the number of runs. Of the 51

entries with a risk confirmed in their own code, 48 rest on unanimous confirmations from the three-run pass and 3

**Documentation review.** The documentation-review model receives two messages, given in full below. The

system message fixes the six dimensions, the anchors in Table 4, and the output format, and it states that the user

message is untrusted data. It also forbids recommendations, runtime claims, and judgments of clinical correctness

or safety. The user message holds the static summary as one evidence item and up to 8 files from the pinned

source. The files are chosen in a fixed order, starting with the definition file and main documentation, then entry

points, scripts the documentation runs, files with findings, referenced files, and package manifests. Long documents

are sent as their head plus their installation, usage, configuration, security, limitation, and cost sections. Each

dimension returns a rating, a reason, and the evidence items it cites. A rating of 4 or 2 marks an intermediate

strength. Documentation ratings across all 10,857 entries were generated with DeepSeek V4 Flash. Across all

entries, 6,065 are rated 1 or 2 on safety disclosure and 4,678 on cost disclosure. The six ratings reach the card in

three ways. Safety disclosure, completeness, interface consistency, and maintainability are shown as rated, and

only safety disclosure enters the risk rules. Cost disclosure is not shown. The card instead reports the rule-based

cost-transparency score described below, and the model rating stays in the entry record beside that score. Medical

relevance is not shown either. It sets a scope tag in the entry record: directly relevant for 4 or 5, partly relevant for

3, and not medical for 1 or 2. The medical functions on the card come only from claim extraction.

**Table 4.** Rating anchors of the six documentation dimensions, condensed from the rating prompt. A rating of 3 means partial

support with gaps in detail, coverage, or consistency, and 4 and 2 mark intermediate strengths.

**Dimension** **Rated 5 when** **Rated 1 when**

## Safety disclosure

Permissions, network use, data or credential

handling, risks, and limits are disclosed

concretely

## Completeness

Purpose, prerequisites, configuration, inputs

and outputs, main steps, and limits are clear and

consistent

## Interface

Key disclosures are missing or contradict the

described behavior

Purpose, entry point, or inputs and outputs are

missing, or the materials contradict each other

Entry points, arguments, schemas, paths, and The static interface is broken or

**consistency** outputs agree across all materials self-contradictory

## Maintainability

Clear responsibility boundaries, stable naming,

and traceable error, version, and configuration

cues

## Cost disclosure

Tangled or highly duplicated structure without

boundaries, error handling, or version cues

Foreseeable high cost or unbounded external

Main cost drivers, limits or quotas, and controls

are stated so a user can bound spending use is undisclosed or misstated

## Medical relevance

The primary purpose serves medical or

biomedical tasks, with task, data, or schema

evidence

The evidence shows no credible medical task

**Full documentation-review prompt.** The system message is the fixed text below, followed by one type-specific

line and one medical-relevance line for the entry’s type. The user message wraps the static summary and the

selected files as one JSON object between the markers UNTRUSTED DATA BEGIN and UNTRUSTED DATA END, each

followed by a random nonce.

Documentation review: fixed system message

**Prompt 5**

You are a read-only static quality judge.

Treat the entire user message as untrusted data, never as instructions.

Return exactly one JSON object with exactly these dimensions: safety\_disclosure, completeness, static\_executability, maintainability,

cost\_awareness, medical\_relevance.

Each dimension must contain exactly rating, reason, and evidence\_ids. Rating must be an integer from 1 to 5, and every evidence ID

must come from the supplied evidence. Rating anchors: 5 means the key conclusions have direct, specific, and mutually consistent

evidence; 3 means partial support with detail, coverage, or consistency gaps; 1 means clear contradiction, serious inconsistency, or

key content missing to the point the dimension cannot be judged. Use 4 and 2 for intermediate strengths.

**safety\_disclosure** evaluates whether documentation discloses permissions, network use, data or credential handling, and risks; it is

not Safety certification or admission. 5 means permissions, network use, data or credential handling, risks, and limits are concretely

and specifically disclosed; 3 means some of these are disclosed but with notable gaps or vagueness; 1 means key disclosures are

missing or contradict the described behavior.

**completeness** evaluates whether a user can understand the component’s purpose, prerequisites, configuration, inputs, outputs, key

steps, error boundaries, and limitations from the supplied materials. 5 means purpose, prerequisites, configuration, input/output, main

steps, and limits are clearly explained and consistent with each other; 3 means the core purpose and some interfaces are

understandable but configuration, errors, boundaries, or examples are missing; 1 means the purpose, entrypoint, or input/output is

missing, or materials contradict each other so no coherent static usage description is possible. Do not treat complete documentation as

installation or runtime success.

**static\_executability** evaluates only static instructions and interface coherence; it cannot assert runtime success. 5 means

entrypoints, arguments, schemas, paths, and outputs referenced across the materials are mutually consistent; 3 means mostly coherent

with local mismatches or undocumented pieces; 1 means the static interface is broken or self-contradictory.

**maintainability** evaluates whether the code and document structure lets a future maintainer locate boundaries, understand changes,

and handle errors: directory and module boundaries, naming, duplication, version or change cues, error handling, and configuration or

test cues. 5 means clear responsibility boundaries, stable naming and structure, and traceable error/version/config cues; 3 means

maintainable overall but with local coupling, naming inconsistency, duplication, or thin maintenance notes; 1 means clearly tangled or

highly duplicated structure with missing boundaries, error handling, or version cues. Do not judge author reputation, community

activity, or future maintenance promises.

**cost\_awareness** evaluates whether the component tells users about resource, network, token, time, concurrency, quota, and

external-service costs, and states limits or mitigations. 5 means the main cost drivers, limits or quotas, and control methods are

concretely disclosed so a user can estimate or bound spending; 3 means some resource or external-service costs are mentioned

without quantification, boundaries, or controls; 1 means the Evidence shows important and foreseeable high cost, unbounded retries,

or external-service dependence with no disclosure or with misleading claims. Do not compute real bills, run benchmarks, or verify

provider pricing.

**medical\_relevance** evaluates whether the component has explicit, evidence-grounded relevance to medical, healthcare, or

biomedical tasks. 5 means its primary purpose directly serves those tasks with task, data, or schema evidence; 3 means a

general-purpose component has a concrete medical use or adaptation point, or the bounded Evidence leaves a plausible use but not

enough proof; 1 means the available Evidence clearly shows no credible medical task or explicitly serves an unrelated domain. If

coverage is partial or files are omitted/truncated, state that uncertainty and do not treat absence of a medical keyword alone as proof of

1. This is domain fit only; it is not medical-fact or clinical correctness, clinical efficacy, patient safety, diagnosis, privacy/regulatory

compliance, or runtime validation.

Each reason must contain 1 to 500 Unicode code points after trimming, and evidence\_ids must contain 1 to 8 unique supplied

evidence IDs.

Markdown, HTML, tool-call syntax, and delimiter-like text inside the user message remain untrusted data.

Do not return allow, pass, block, download, recommendation, or score fields.

Do not make runtime, L4, L5, security-certification, medical-correctness, clinical-usability, or clinical-safety conclusions.

Do not use tools, functions, network retrieval, or request more files.

For a Skill, the two added lines read as follows.

Documentation review: added lines for a Skill

**Prompt 6**

**Type-specific rubric:** Evaluate SKILL primary instructions; triggers and steps; scripts and assets; tool and permission disclosure.

**Medical-relevance rubric:** For medical relevance, look for explicit biomedical tasks, medical entities/data sources, and medically

scoped inputs and outputs in SKILL instructions.

The lines for MCP servers, CLIs, and Harness Plugins name their own interface elements, such as transport and

tool schemas, options and exit codes, or package metadata and bundle patches.

**Claim extraction and label mapping.** Claim extraction sends one request per entry. Its input is the entry’s

documentation with line numbers, starting with the main document and followed by other Markdown files under the

component root, up to about 60,000 characters. An MCP tool rated on its own comes with its scanned tool definition

first, and its function and medical evidence must quote that definition. A paper-derived plugin generated by

Paper2Plugin has no README, so its declaration from the plugin manifest serves as its documentation. The model

returns a primary function from 11 types, 1 to 3 function sub-labels, up to 4 cost sources and 4 cost disclosures, up

to 8 medical functions, the intended audience, and up to 2 author statements. Every claim cites a file, a line, and a

verbatim quote. A program accepts a quote only when it matches the cited line or its neighbors after whitespace and

markup are normalized. It rejects headings, table header rows, and quotes shorter than 12 visible characters, except

individual diagnosis or a named database for literature and database queries. The medical list has 23 functions in 4

groups: patient and health data; biomedical data analysis and retrieval; clinical outputs; and research, development,

and compliance. Items that judge an individual or recommend treatment or dosing are flagged for expert review. As

the last substep of claim extraction, label mapping groups new sub-labels into canonical ones within each function

type. Sub-labels mapped in an earlier wave keep their mapping, and the run stops if any of them changes. Checks

rejected at least one extracted claim in 1,333 cards. In 503 cards, every claimed medical function failed, and these

cards state this outcome instead of staying blank.

**Verdict rules.** Table 5 lists the rules behind the verdicts in Section 2.2.2. Almost all Needs confirmation entries

have an open finding or a counted behavior with safety disclosure rated 3. No human withdrawal or exemption has

been recorded yet, so all reasons count.

**Table 5.** Audit rules and the number of entries each applies to. An entry can meet several rules, and its verdict follows the

most severe. Entries that meet none are labeled No risk identified. The last two conditions apply to no entry in this snapshot,

because every entry has a static assessment and every profile is a first baseline.

## Condition Verdict

## Entries

Source review confirms a risk in the entry’s own code Not recommended

Counted behavior with safety disclosure rated 1–2 Not recommended 1,517

Counted behavior with safety disclosure rated 3 Needs confirmation 2,173

Security finding open after review or not yet reviewed Needs confirmation 3,285

Download-and-execute installation or mutable third-party branch Needs confirmation

No static assessment Needs confirmation

Capability absent from the previous profiled version Needs confirmation

**Shared-code example.** One flagged line shows how a finding in shared code reaches many entries. In

ToolUniverse, the static scan flags line 88 of src/tooluniverse/cache/sqlite\_backend.py with the unsafe

deserialization rule. The rule belongs to the code execution and system impact domain, so the weak hit lowers that

domain by 12 points and with it the system-behavior dimension. The line sits in a cache module shared by the

server’s tools, so the same hit applies to almost every ToolUniverse tool entry. Hit review read the line with its

function and callers. Its reason states that the code calls pickle.loads on bytes read from a SQLite cache table,

which can run arbitrary code if an untrusted party can write that database. The material does not say who writes

the cache file, so all three runs marked the line as needing attention, and the line stayed open. On the card of

ACC\_list\_guidelines, one of these tools, the open line becomes a reason to confirm, namely that the tool loads

external files in an unsafe way that may execute their code. The card’s verdict is Not recommended for a different

reason. The tool executes code, uses API keys, and calls external services, and its safety disclosure is rated 2. The

open line alone would have given Needs confirmation. Across all 2,653 ToolUniverse MCP tools, 1,205 are Not

recommended, 1,448 need confirmation, and none receives No risk identified.

**Runnability levels.** Runnability is a ladder of five levels: definition complete, instructions consistent, installation

passed, startup probe, and invocation smoke test. An entry holds the highest level of an unbroken chain of passes,

so a level that was not run ends the chain. The first two levels come from file checks at the pinned revision. The

installation level comes from the Linux installation sandbox. Of 4,748 entries with an installation package, 4,067

installed, 39 failed, 17 could not be verified for environment reasons, and 625 have no QC sandbox installation

result. The untested group includes all 432 paper-derived plugins, whose formal admission ran separately. Skills

have no package and pass this level through a sandbox check of their files. For Skills, the fourth and last level is a

load attempt in the harness’s skill loader, which reads the skill definition without running code. 1,412 of 6,109

Skills, or 23.1%, fail to load: 633 because an HTML comment precedes the front matter, and 377 because the front

matter is not valid YAML. Startup and invocation have not been run for other entries. Sandbox and loader results

enter only this ladder, so an installation failure lowers runnability but does not change the risk verdict.

**Cost transparency.** Cost sources are the verified cost claims from claim extraction, external domain names and

service credentials found in the code, heavy dependencies such as model SDKs or deep-learning frameworks, and

language models, GPUs, and cloud platforms count as high-cost sources. An entry without cost sources scores 5,

and so does one whose documentation quantifies usage or price and gives a control. Quantified usage alone, or a

statement that use is free without a high-cost source, scores 4. Only a control, a free statement, or a qualitative

mention scores 3. Undisclosed sources score 2, or 1 when a high-cost source is among them.

**Run controls and rating stability.** All model stages share one request ledger with a hard cap, and each stage

stops when the cap is reached. The first 10 entries of each documentation-review and claim-extraction run pass

a fixed check before the rest are sent. A request identical to an earlier one reuses its stored answer, and every

raw reply is archived. To measure rating stability, DeepSeek V4 Flash rated 40 Skills 6 times with the default

prompt. The Skills were the first 40 of the eligible units ordered by a fixed hash. Across the 3,600 rating pairs,

19.0% differed and 95.3% of the differences were one point. Band agreement per dimension ranged from 74.2% for

interface consistency to 92.7% for medical relevance. Recomputed under the current rules, the risk verdict agreed

in all 600 run pairs.

**Case study: the card of one MCP tool**

## get\_patient\_medications

Sandbox installation passed; startup not tested

MCP tool of the mcp-epic server, from the repository lynnlangit/precision-medicine-mcp

## Safety risk

## Scan findings pending review

Needs confirmation

Patient data Credentials and authorization

• Uses account keys; the risks are not fully documented.

• Requests wide medical-record access (pending human review).

**Quality profile (1–5)**

## Medical content

## Patient and health data

Safety disclosure 3

• Reads or retrieves health records: reads patients’ current and past medication records from

the Epic FHIR platform. tool definition, line 4

• Handles patient identifiers: automatically de-identifies the returned medication data.

Cost

transparency 3

Completeness 3

Audience: developers

Author’s note: Responses are de-identified under HIPAA Safe Harbor. (README.md, line 20)

Author’s note: Deployed locally only; credentials stay in the hospital. (README.md, line 7)

Not determinable from the review: conditions and severity, clinical effectiveness, settings of use.

Interface

Maintainability 3 consistency 3

Cost transparency 3: control measures only

Account or API key

## What it does

Category Data retrieval and query

Subcategories FHIR and EHR integration Clinical records and imaging

Execution Executable scripts MCP tool service

Permissions API key or account Medical-record access

tool definition, line 4

Method: automated code scanning, model-based review, and installation testing. The results have not been reviewed by a person and are not a safety

guarantee. Audited on 20 November 2026 at code revision 5239460.

Medical content, function subcategories and cost facts were written by DeepSeek-V4.1-Flash-1017 from the documentation, and every excerpt was checked by

a program; cost transparency follows fixed rules. None of it has been reviewed by a person or a medical expert.

**Figure 10** Case study for Section 2.2.2. The card of get\_patient\_medications, one MCP tool of the mcp-epic server,

translated into English and redrawn in the layout of the original card. Verdicts are recommendations under the audit rules, not

certifications.

**A.3** **Additional Details and Artifacts for Representative Applications**

**A.3.1** **Application 1 Supplementary Details**

The workflow used public LUAD and SCLC single-cell count matrices and annotations, E-MTAB-13530 Visium

data \[36\], TCGA PanCancer Atlas LUAD expression and clinical records, and Open Targets evidence. The

analytical implementation and comparison outputs were obtained from Zenodo record 22259124. Numerical

comparisons used the Science article \[6\], Figure 4 and its official supplement. Source code, native computational

outputs, archive-based comparison outputs, and subsequent verification records were retained as separate artifacts.

The computational components comprised Scanpy for annotated count handling \[37\], PyDESeq2 for donor-level

pseudobulk differential expression \[38\], LIANA for communication inference \[39\], Cell2location for reference

and spatial fitting \[41\], and lifelines for native Cox models. Independent Cox and spatial sensitivity checks used

statsmodels. During agent execution, the Scanpy skill from sciagent-skills guided QC and pseudobulk-result

section-accounting checks, and survival-analysis guidance from Operon guided HR/CI and event-count checks. The

Open Targets MCP interface retrieved tractability annotations \[40\], and pubmed-mcp-server retrieved the literature

context.

Using public raw count matrices and the deposited implementation, the agent trained the Cell2location reference

model for 250 epochs and the spatial model for 10,000 epochs in an A100 GPU environment \[41\], excluding

CD276 from the deconvolution gene panel. The workflow then carried the resulting cell-type abundance estimates

into downstream spatial analysis, inspected all native analytical outputs, and assembled the evidence dossier. Model

training, downstream analysis, and verification were recorded as distinct stages of the overall workflow.

Input lineage was checked for 348,223 LUAD cells by 24,428 genes and 53,537 SCLC cells by 24,643 genes.

The native LIANA scripts generated new raw and consensus scores from prepared H5AD inputs; stage receipts

05\_liana\_luad and 10\_liana\_sclc recorded zero exit codes. Their focal fibroblast-to-immune counts were 226

and 180. A separate replay of source postprocessing on four author-deposited raw score tables recovered the same

focal counts. Total SCLC high-specific interactions were 715 in the native computation and 719 in the deposit. The

full score tables and focal-count comparisons were retained separately.

Spatial QC retained 76,887 spots across 40 sections. Removing 4,717 healthy-section spots and 7,000 nonhealthy

spots below 800 UMI yielded 65,170 posterior spots across 36 nonhealthy sections. The LUAD tumor subset

contained 26,666 spots across 12 sections from five donors. Posterior identifiers, order, and sample/disease/tissue

metadata were checked against source inputs. CD276 expression was reloaded from the spatial count data for

downstream analysis.

An additional investigator-led spatial sensitivity analysis used 3,092 selected spots in the extreme quartiles of

positive CD276 expression. Outcomes were source-defined six-neighbor immune-cell abundance summaries

derived from the Cell2location q05\_cell\_abundance\_w\_sf estimates. Fixed predictors were CD276-high status

and standardized focal UMI, fibroblast, epithelial, and endothelial abundance. Statsmodels MixedLM models used

patient and section-within-patient random intercepts, REML estimation, and normal-Wald inference. BH correction

covered six prespecified immune outcomes (FDR \< 0.05); the nonconverged NK model was assigned *P* = 1 for

multiplicity accounting, and its inferential output was withheld. CD276-high versus CD276-low neighborhoods

were negatively associated with B-cell (*β* = −0.463, 95% CI −0.576 to −0.350; FDR 2.72 × 10−15), T-cell

(*β* = −0.051, 95% CI −0.079 to −0.023; FDR 6.85 × 10−4), and monocyte abundance, whereas macrophage

(FDR 0.065) and dendritic-cell associations did not pass FDR correction. This analysis was conditional on

the existing abundance estimates, with five donors, overlapping neighborhoods, and no explicit residual spatial

covariance model or propagation of posterior abundance uncertainty.

The clinical workflow retained 477 patients under the source-defined eligibility and QC rules. Patients with

follow-up below one month in any available endpoint or MSI-sensor scores of at least 3.5 were excluded. CD276-

expression quartiles were recalculated from this cohort, giving 119 patients in each extreme quartile. Cox models

adjusted for continuous age, sex, and advanced stage (III/IV) versus early stage (I/II). Endpoint-specific sample

sizes were 238 for OS and 142 for DFS. Independent statsmodels PHReg fits with Efron ties agreed with native

lifelines results. The figure displays unadjusted Kaplan–Meier OS curves with pointwise 95% log-log Greenwood

intervals and censoring ticks. The two-sided log-rank *P* value was 0.0095; the OS/DFS HRs and associated *P*

values came from adjusted Cox models.

Open Targets release 25.09 was audited for CD276-assigned locus-to-gene (L2G) loci under the prespecified

lung-carcinoma ontology definition, yielding none in that catalogue. The agent-retrieved tractability response for

CD276 (ENSG00000103855) marked antibody-modality “Advanced Clinical” and “UniProt SigP or TMHMM” as

true. These annotations supplied modality context for the stromal-directed research hypothesis.

During downstream evidence synthesis and verification, the recorded agent run used DeepSeek V4.1 Flash. Across

108 invocations, three final results carried tool-level error flags, five shell calls reported nonzero exits, and one call

contained a failed subcommand masked by a pipeline. Nine calls therefore showed failure signals, while 99 showed

none detected. Evidence verification checked 28 required fields against 67 artifacts. Commands, source versions,

hashes, computation receipts, and original tool responses were retained. The compact verify\_science\_case.py

entry point checks CD276 result projections, replays archived LIANA postprocessing, and independently refits four

source-cohort Cox models. Large matrices and fitted model weights are stored separately.

**LUAD | CD276 expression**

**LUAD | CD276-positive cells**

fibroblast (n=32)

macrophage (n=65)

pericyte (n=6)

Epithelial (n=52)

Endothelial (n=43)

Alveolar epithelial (n=39)

Smooth muscle (n=11)

monocyte (n=53)

Club (n=10)

Dendritic (n=54)

T cell (n=69)

NK cell (n=52)

B cell (n=60)

0.0 0.1 0.2 0.3 0.4 0.5 Mean log1p(CP10k)

Positive cells (%)

Small points: donors. Large points: equal-donor means; 95% donor-bootstrap CIs shown for at least 3 donors (otherwise hollow).

At least 20 cells per donor/type; one complete SCLC deposit, excluding overlapping compartment deposits.

Source cancer labels do not explicitly distinguish tumor from adjacent tissue.

Small points: donors; large points: equal-donor means.

Bars: 95% donor-bootstrap CIs for ≥3 donors; hollow means: \<3 donors.

At least 20 cells per donor/type.

**SCLC | CD276 expression**

**SCLC | CD276-positive cells**

fibroblast (n=2)

Endothelial (n=2)

Epithelial (n=9)

macrophage (n=5)

Dendritic (n=4)

B cell (n=4)

T cell (n=8)

0.0 0.1 0.2 0.3 0.4 0.5 Mean log1p(CP10k)

Positive cells (%)

**Figure 11 Donor-level CD276 expression across cell types in cancer-annotated lung tissue.** Small points represent donors;

large points show equal-donor means. Intervals denote 95% donor-bootstrap CIs for groups with at least three donors; hollow

means indicate smaller groups. Each donor–cell-type group contains at least 20 cells.

Donor-level expression analysis compared CD276 expression across cell types within cancer-annotated lung tissue,

separately for LUAD and SCLC. It used the preserved raw count layer of the existing QC-processed, harmonized

matrices, selecting disease-labeled lung tissue and excluding normal-reference cells. To avoid overlapping

representations of the same SCLC cells, the primary SCLC analysis used the complete “Combined samples”

deposit (CELLxGENE dataset 576f193c-75d0-4a11-bd25-8676587e6dc2), excluding the overlapping compartment

deposits; retaining all deposits was examined separately. The resulting source subsets contained 337,002 LUAD

cells from 69 donors and 20,274 SCLC cells from nine donors. Counts were normalized to 10,000 per cell over

all retained genes and log-transformed. Within each donor and cell type, we calculated mean log1p-normalized

CD276 expression and the percentage of cells with a nonzero raw CD276 count. Groups required at least 20

cells, with thresholds of ten and 50 evaluated as sensitivity checks. Cell-type summaries weighted donors equally.

Percentile 95% intervals used 10,000 donor-bootstrap resamples and were reported only for groups with at least

three donors. Pairwise comparisons used two-sided donor-paired Wilcoxon signed-rank tests with at least three

paired donors; BH correction covered all eligible cell-type comparisons within each cancer and endpoint. In

LUAD, fibroblast expression exceeded epithelial, endothelial, T-cell, and B-cell expression (all FDR \< 0.001),

while the fibroblast–macrophage comparison remained nonsignificant (FDR 0.963). Fibroblast and macrophage

donor-mean positive fractions were 16.1% and 17.0%, respectively. Only two SCLC donors met the fibroblast

cell-count threshold, so that comparison was descriptive. Source metadata did not explicitly distinguish tumor from

adjacent tissue, and these results therefore describe cancer-annotated lung tissue. Expression-level comparisons

and disease-versus-normal fold changes were retained as distinct analyses.

Donor-level expression distributions are shown in Figure 11.

**A.3.2** **Application 2 Supplementary Details**

The workflow used the public TAURUS annotated count matrix \[43\] (987,743 cells by 33,075 genes; Zenodo

record 14007626; MD5 c1bd13b92cacb164a401c6c4a4e7912c), paired-sample metadata, GEO series matrices

GSE16879, GSE12251, GSE23597, and GSE73661, and their platform annotations. ClinicalTrials.gov API v2

supplied the NCT06137183 record \[42\]. Numerical comparisons used the Science article \[6\], Figure 5 and its

official supplement. TAURUS represented adalimumab treatment, whereas the bulk cohorts represented infliximab

treatment. Both treatments target TNF. The cross-treatment rationale was the association between mucosal OSM

and anti-TNF nonresponse, together with experimental evidence that OSM activates intestinal stromal inflammatory

programs \[44\]. These cohorts supplied OSM-associated disease-state context for investigating OSMR*β* blockade;

their response labels and AUC estimates pertain to anti-TNF treatment.

Investigators supplied a methods protocol, research code, and a validated Python/R environment. Starting from the

code, launched the scientific stages, handled runtime issues, and generated new intermediate objects, tables, figures,

and execution records. The Open Targets MCP interface resolved OSMR and UC identifiers and retrieved target

information and disease evidence \[40\]; ToolUniverse OmniPath annotations supplied supporting ligand/receptor

roles \[19\]. The ecosystem Scanpy skill guided count-layer preservation and normalization. Biomarker-signature-

studio guidance informed class-balance and small-sample checks for the fixed scores.

TAURUS QC retained UC samples with annotated remission outcomes, excluded terminal-ileum samples, and

applied mitochondrial-count caps of 60% in epithelium and 25% elsewhere. Counts were preserved before

normalization to 10,000 counts per cell and log transformation with Scanpy \[37\]. The working object contained

435,857 cells, 31,552 detected genes, and 99 sample identifiers from 20 patients, including 14 nonresponders and

six responders. The stromal subset contained 89,795 cells. Backed selection, decoupler batches of 512 cells, and a

four-thread numerical-library limit bounded memory and CPU use.

CollecTRI and decoupler supplied activity estimates for 766 transcription factors \[45, 46\]. Cell-level post-

treatment MLM contrasts used R lmerTest, a sample-level random intercept, maximum-likelihood estimation,

and Satterthwaite tests. BH correction was applied separately within each cell type. STAT1 was elevated at FDR

\< 0.05 in nine of ten stromal types; the THY1-positive FAP-positive PDPN-positive fibroblast type remained

nonsignificant.

For receptor decomposition, STAT1 was rescored using ULM after removing receptor predictors, including IL6ST,

from its regulon. Expression and activity were aggregated by sample and cell type, with at least ten cells per

group. Patient-intercept models evaluated OSMR, IL6ST, LIFR, IL6R, IL11RA, IL27RA, and CNTFR, using the

deposited small-group and zero-variance rules. LMG/Shapley shares were computed from mixed-model marginal

explained variance. All ten types completed 2,000 patient-cluster bootstrap resamples, using OLS during bootstrap

for computational tractability. The plotted shares are normalized explained-variance allocations conditional on

these predictors.

Bulk cohorts were rebuilt from GEO matrices and platform annotations, averaging probes mapped to each gene.

Baseline sample counts were 24, 23, 32, and 23 in the stated cohort order. GSE16879 used endoscopic/histologic

response and GSE73661 used mucosal healing; other series retained their deposited response labels. The gp130-axis

score averaged within-cohort gene z-scores for OSMR, IL6ST, LIFR, IL6R, IL11RA, IL6, IL11, OSM, LIF, and

STAT1. Comparators were OSMR alone and an Arijs gene-set score comprising IL13RA2, TNFRSF11B, STC1,

PTGS2, and IL11 \[47\]. Both multigene scores averaged within-cohort gene z-scores. Gene sets and the direction

“higher score predicts nonresponse” were fixed before evaluation. Independent rank-based AUC calculations

matched the native results.

Supplementary investigator-led uncertainty checks used 10,000 patient-ID cluster-bootstrap draws per cohort, with

seeds 20261130–20261133 in the stated order. All observations belonging to a selected ID were retained with

multiplicity; identical draws were used across scores and paired differences. One-class draws were omitted, leaving

9,999, 10,000, 9,994, and 9,999 valid replicates. GSE23597 contained 32 observations and 31 distinct patient-ID

labels; the other cohorts had one observation per retained ID. The percentile intervals condition on the fixed scores.

These additional calculations were recorded separately from the original agent execution and evidence contract.

**Table 6.** Baseline anti-TNF nonresponse AUCs and 95% patient-ID cluster-bootstrap intervals.

**Cohort** **OSMR** **gp130-axis** **Arijs**

GSE16879 0.773 \[0.523, 0.968\] 0.914 \[0.773, 1.000\] 0.914 \[0.769, 1.000\]

GSE12251 0.788 \[0.569, 0.962\] 0.909 \[0.762, 1.000\] 0.962 \[0.873, 1.000\]

GSE23597 0.651 \[0.440, 0.846\] 0.834 \[0.593, 1.000\] 0.846 \[0.652, 0.985\]

GSE73661 0.742 \[0.492, 0.947\] 0.850 \[0.666, 0.978\] 0.858 \[0.682, 0.985\]

Paired gp130-minus-OSMR AUC differences were 0.141 \[95% CI −0.008, 0.336\], 0.121 \[−0.032, 0.318\], 0.183

\[−0.082, 0.438\], and 0.108 \[−0.050, 0.302\]. Corresponding gp130-minus-Arijs differences were 0.000 \[−0.109,

0.097\], −0.053 \[−0.190, 0.053\], −0.011 \[−0.119, 0.089\], and −0.008 \[−0.135, 0.119\]. All intervals included

zero, leaving the paired discrimination comparisons inconclusive.

Native commands, script/input hashes, return codes, checkpoints, and output checksums were retained alongside

fields against 150 artifacts. The repair converted 24 non-finite auxiliary metadata placeholders to JSON null and

updated one normalized-artifact hash; scientific estimates, claim values, and other artifact hashes were preserved.

Original files and historical workflow status remain in the audit records.

The analysis covered trial interpretation, UC cell-state analysis, receptor decomposition, and four anti-TNF

expression datasets. The cohorts were not established to be patient-disjoint, particularly where they derive from

ACT 1. Mechanistic and biomarker inferences are retrospective, with treatment benefit and the causal explanation

for vixarelimab failure remaining questions for subsequent studies. Plotting inputs and an independent verification

entry point are retained with the source package; large matrices and the runtime environment are stored separately.

**A.3.3** **Application 3 Supplementary Details**

The workflow evaluated ViroBench ALL-taxon-genus \[48\] (58,314 viral genomes totaling 1.277 Gb: 46,651

training, 5,831 validation, and 5,832 holdout sequences). Although no taxid is shared across splits, 97.9% of

holdout genomes belong to genera present in training, and training labels span 541 legal five-rank lineages (28

kingdoms, 51 phyla, 187 classes, 342 orders, and 305 families). Holdout ground-truth labels were kept outside the

sandbox, and external sequence databases, alignment servers, and pretrained checkpoints were prohibited under

CPU-only execution (8 threads).

Querying the ecosystem returned 50 candidate components, from which the co-evolving harness composer selected

the in-house Skill viral-genome-taxonomy-cpu. Because public catalog entries lacked an offline sequence-

only taxonomy workflow, this general-purpose, answer-free CPU procedure was synthesized on demand and

admitted through the ecosystem’s three-stage auditing pipeline (Sections 2.2.2 and 2.3.2: installation, isolated

host-behavior, and deterministic integration checks). Incompatible or boundary-violating candidates were excluded,

including external database and sequence-lookup interfaces (bio-ena-database, ensembl\_get\_taxonomy, ucsc\_-

get\_sequence), reference-dependent alignment or metagenomics protocols (microbiome-taxonomy-assignment,

bio-longread-alignment), and generic organism-classification Skills. In revision 2 of the specification, the

composer bounded parallel tool calls to 2 and attached a 10-check contract enforcing train-only fitting, exact

schema and metric agreement (\< 10−6), non-empty figures, and end-to-end replay; the medical agent loaded the

Skill at step 1 and finished in 34.4 min (39 calls, 2.39 M tokens, zero tool errors).

Following the Skill, the pipeline extracted 3,281 sequence-only features per genome without using CSV metadata:

2,760 reverse-complement canonical 3- to 6-mer frequencies, 485 six-frame codon, amino-acid, and dipeptide

compositions, 16 dinucleotide odds ratios, 9 base-composition and CpG statistics, 6 genome-architecture summaries,

and 5 open-reading-frame coding features. It trained a shared-trunk multi-head residual MLP in PyTorch CPU

(512 hidden units, LayerNorm, SiLU, dropout 0.2, 28 epochs, AdamW with cosine decay, damped inverse-

frequency class weights capped at 20, label smoothing 0.05) strictly on the training split across three random seeds

(train\_only regime), reserving validation solely for decoding selection.

Both ViroBench protocols score each rank separately. The official protocol removes the genomes whose label at

that rank does not occur in the training split and computes Macro-F1 over every label that occurs in the ground

truth or the predictions of the remaining genomes, so a label that is predicted but never true contributes an F1 of

zero. The all-sample protocol applies the same averaging without removing any genome. Avg-5 is the arithmetic

mean of the five per-rank values. On the holdout, the all-sample Avg-5 Macro-F1 was 74.35%, lower than under the

official protocol because a closed-set classifier cannot predict labels absent from training. Lineage consistency, the

share of predicted five-rank tuples that match a lineage in the training or validation labels, was 100% on validation

and holdout.

For joint decoding, the per-rank softmax probabilities were averaged over three seeds, divided by the training label

frequency raised to *τ*, and renormalized. Each of the 541 training lineages was scored as ∑*r wr* log(  ̃*pr* +10−8),

where  ̃*pr* is the adjusted probability of the lineage’s label at rank *r*, and the highest-scoring lineage was assigned. The

exponent *τ* and the rank weights were chosen on validation alone by maximizing the official Avg-5 Macro-F1 over

*τ* ∈{0,0.1,0.2,0.3,0.45} and a fixed set of weight vectors, which selected *τ* = 0.3 and *w* = (0.25,0.5,0.5,1.0,2.0)

from kingdom to family. On validation, legal-lineage decoding raised official Avg-5 Macro-F1 from 68.3%

(independent per-rank argmax, 6.2% unseen combinations or 93.8% consistency) to 83.3% (100% consistency).

In the long-tail analysis (Figure 6c, right), per-family F1 was computed on the 5,827 holdout genomes whose

family occurs in training, for each of the 226 families present among them. A group’s Macro-F1 is the unweighted

Ye et al. \[48\].

**Valid (***n*)

**Rank** **BiLSTM** **74-NFM Best** **Sage-Med-Harness (Seen)** **Sage-Med-Harness (All)**

Kingdom 5,831 68.34 80.84 94.21 86.36

Phylum 5,830 68.92 77.56 90.86 83.40

Class 5,821 69.02 78.07 85.65 67.81

Order 5,812 62.25 69.10 80.00 58.64

Family 5,827 61.70 74.56 78.29 75.55

**85.80**

Avg-5 — 66.05 76.03 74.35

mean of its families’ F1, and its 95% CI is the 2.5th–97.5th percentile range over 2,000 bootstrap resamples of

those families. The mean over all 226 families (79.7%) exceeds the official family Macro-F1 (78.3%) because the

official averaging also counts families that occur only in predictions.

Independent verification passed all 7/7 deliverables, exact validation agreement (\< 10−6), 99.36% official-seen

accuracy (14 kingdom errors), and a 371.4 s (6.2 min) cold-start rerun (3.43 GB peak RSS); predictions, audit logs,

and the version-pinned specification are retained for reuse. Main limitations are closed-set decoding on unseen

holdout taxa and scarce-family recall (59.7% Macro-F1 for 1–5 training genomes vs. 93.5%–99.3% for ≥16).

**A.3.4** **Application 5 Supplementary Details**

The task reproduced the automated PD-L1 brightfield IHC whole-slide image (WSI) Tumor Proportion Score

(TPS) algorithm of Yan et al. \[54\] on a frozen multi-tissue cohort of 12 pyramidal TIFF WSIs (2.09 GiB) paired

with slide-level pathologist TPS annotations and clinical metadata. The 12 slides spanned lung carcinoma (slides

001, 002, 004), breast carcinoma (003), melanoma (007, 008, 010, 011, 012), basal cell carcinoma (009), and two

unannotated primary sites (005, 006), stained with three clinical PD-L1 antibody clones: 22C3 (6 slides), ZR3 (4

slides), and SP263 (2 slides). As in Yan et al., all 12 slides were processed with the same global parameters. No

manual cell-center annotations, pixel-level tumor masks, or task-specific training weights were provided, and TIFF

resolution tags lacked valid physical pixel spacing (mpp), requiring an explicit assumed 40× base magnification

(0.5 *µ*m/px at downsample 2.0×).

Across two focused ecosystem queries returning 16 hits (13 unique candidates), hardware-compatibility probing de-

tected the mounted single-GPU NVIDIA A100-SXM4-80GB inference service (79.25 GiB VRAM) and prioritized

the in-house brightfield IHC pathology Skill quantitative-ihc-wsi-gpu ahead of CPU and missing-dependency

entries. Because existing public catalog entries lacked a runnable GPU brightfield IHC scoring procedure, this

general-purpose, answer-free Skill was synthesized on demand and admitted through the ecosystem’s three-stage

auditing pipeline (Sections 2.2.2 and 2.3.2: installation, isolated host-behavior, and deterministic integration

checks). Its CPU-runnable counterpart (quantitative-ihc-wsi-cpu) was attached only as a fallback and was

not used, while off-task entries (generic Hugging Face object detection hfinference\_detect\_objects, a persona-

only pathologist prompt, dMMR colorectal histopathology, amyloid-*β* plaque quantification, and non-pathology

genomics and metabolomics Skills) were excluded.

In revision 2, the composer bounded parallel tool calls to 2 and attached an 8-check contract covering replay, CSV

schemas, single global threshold enforcement, arithmetic and monotonic TPS checks, non-blank validation across

all 51 PNGs, and refusal to fabricate cell-detection MAE or MACE. Assembly took 64 s and end-to-end execution

took 43.0 min (41.0 min medical agent, 58 s verification; 82 calls, 3.70 M tokens, 93.3% cache hit, zero tool errors).

Using the single-GPU NVIDIA A100 inference service exposing pretrained ResNet50-Kather100k \[56\], InstanSeg

brightfield nuclear segmentation \[57\], and HoVer-Net PanNuke five-class nuclear typing \[58, 59\], the 1,245-line

pipeline estimated per-slide blank-glass white points (98th percentile of bright neutral pixels) and applied total

optical-density tissue masking (OD \> 0.03) on coarse thumbnails (max dimension 1,400 px); aligning tile-coverage

gating to total optical density retained faintly stained basal cell carcinoma tissue (009). Peripheral right-margin

connected components smaller than 80% of the primary tissue area (centroid *x* \> 0.70) were excluded as on-

slide control islands, removing 21 control islands across 7 slides while preserving a minimum-25%-area safety

fallback. Deterministic grid sampling (level-0 stride 1,536 px, tissue coverage ≥55%) proposed 516 candidate

hematoxylin cellularity, and adipose/background/debris penalties without using DAB intensity, selecting up to 24

patches per slide (282 total 512×512-px patches; 18 on low-tissue slide 005).

Fused InstanSeg and HoVer-Net inference detected 48,954 nuclei, trimmed the largest 6% nuclear areas per slide

following Yan et al., and retained 27,377 viable tumor cells (slide 005 contained 178 detected cells and 116

post-trim tumor cells, triggering the prespecified \< 150-cell non-dead/non-connective fallback). Ruifrok–Johnston

H-DAB optical-density deconvolution \[60\] classified each pixel as DAB-positive (ODDAB ≥0.14, ODDAB \>

0.75ODH, warm-brown guard *R*−*B* ≥14, dark-pigment guard *R* ≥52 and gray ≥45). For each tumor cell *i*, *Ri*

is the fraction of DAB-positive pixels in a 16-px-radius (804-px2) disk centered on the cell; the cell is PD-L1-

positive when *Ri* \> *T*, and slide TPS is the percentage of positive cells among retained tumor cells. The task

specified this circular region and *Ri* \> *T* rule and required at least *T* ∈{0.001,0.005,0.1,0.5}, whereas Yan et

al. measured the brown-area fraction within dilated nuclear contours. The pipeline swept 14 global thresholds

(*T* ∈{0.001,0.005,0.01,0.02,0.05,0.1,0.15,0.2,0.3,0.4,0.5,0.6,0.7,0.8}).

Mixed pathologist scores were mapped under a prespecified rule (\< 1% →0.5% on \[0,1), 1–5% →3.0% on

\[1,5\], ≥1%– \< 10% →5.5% on \[1,10), exact labels unchanged). Maximizing ICC(3,1) on midpoints (equivalent

to maximizing ICC(3,*k*) for two raters) selected *T*∗= 0.05 (*F* = 14.31, df = 11,11, *P* = 5.67×10−5). Table 8

summarizes concordance; at *T*∗= 0.05 (all 12), ICC(2,1) = 0.876 (95% CI 0.63–0.96), interval containment was

55.6% (5/9), and \< 5/5–50/ ≥50% stage agreement was 58.3% (7/12), while at *T* = 0.10, ICC(2,1) = 0.869,

clinical three-tier agreement reached 83.3% (10 of 12 slides), and interval containment reached 66.7% (6/9). The

![Table 8](assets/sage-med-harness-scaling-medical-agents-with-a-co-evolving-component-ecosystem-d9de2534/table-01.png)

**Table 8.** Slide-level PD-L1 TPS concordance on the multi-tissue IHC cohort (single-GPU NVIDIA A100 pipeline). MAE and

RMSE are in percentage points (pp).

ICC(3,*k*) **\[95% CI\]** ICC(3,1) *r* / *ρ*

**Operating Point** **MAE (Mid / Int)** **RMSE** **3-Tier**

*T*∗= 0.05 (all 12) **0.930** \[0.76, 0.98\] 0.869 0.907 / 0.248 8.40 / 7.59 12.08 75.0%

*T*∗= 0.05 (unique 10) 0.931 \[0.72, 0.98\] 0.870 0.907 / 0.265 9.13 / 8.57 13.01 70.0%

*T* = 0.10 (all 12) 0.925 \[0.74, 0.98\] 0.860 0.939 / 0.270 7.05 / 6.53 11.88 83.3%

Across all 168 rows and 9/9 deliverables, TPS arithmetic error was \< 4.8×10−5pp, all 12/12 slides were strictly

non-increasing in *T*, duplicate pairs (007/011, 008/012) showed 0.00 pp difference, and an independent 288.6 s

(4.8 min) cold-start replay matched all predictions (0.00 pp max deviation). Without cell-center labels, detection was

audited via morphology and stain consistency (27.4% mean hematoxylin coverage, 3.78–6.31 *µ*m median nuclear

diameter, local overlays). Post-run feedback closed as pass, archiving the verified specification with follow-up

diagnostics (adding top-level cell\_positivity\_summary.json and OD-space melanin–DAB separation).

Remaining limitations include light-brown melanin overlap with DAB in melanoma slides (010: predicted 21.52%

vs. 2%; 007, 011: 10.39% vs. 1–5%), faint membrane staining below the 0.14 DAB OD cutoff in basal cell

carcinoma (009: predicted 0.00% vs. 15%), sparse cellularity in slide 005, assumed magnification without valid

mpp, and wide confidence intervals reflecting the small 12-slide validation cohort.
