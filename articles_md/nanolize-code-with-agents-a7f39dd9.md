---
title: "Nanolize Code with Agents"
source: "Hugging Face Daily & Monthly Papers"
source_id: "huggingface-papers"
category: "paper"
url: "https://arxiv.org/pdf/2612.10354"
author: ""
published: "2026"
fetched_at: "2026-12-17T09:52:01+00:00"
tags: []
---

# Nanolize Code with Agents

_Original: https://arxiv.org/pdf/2612.10354_

**NVIDIA Research Efficient AI Team and Singapore Lab**

 **Project Page** § **GitHub Code**

2026-12-8

**Abstract:** Modern open-source libraries accumulate years of optional features, compatibility layers and scattered abstractions, and agent-written code accelerates this growth. This bloat raises cognitive load, leading directly to higher token costs for coding agents to understand, modify and run code. Simply compressing line counts does not remove this structural clutter. We present **nanolize**, which rewrites software repositories across diverse domains and programming languages into compact implementations that preserve the behavior of all or selected features and cut downstream token cost. **nanolize** separates rewriting from verification. An agent rewrites the repository from scratch using a behavioral specification of the original. Tests and baseline outputs on the original repository are strengthened and frozen as behavior checks before testing any new code, verifying that the rewrite preserves the selected behavior. Across nine open-source repositories, including Detectron2, a well-known, large-scale computer vision framework, **nanolize** reduces code size measured in tokens by 45.3% on average while passing all 715 frozen behavior checks. On 14 additional repositories, **nanolize** cuts code size by 58.8% on average and passes all 603 frozen checks across seven languages, including C, C++, Rust and Go. On separate downstream Detectron2 understanding tasks, agents use 36.5% fewer tokens with the rewrite than with the original.

detectron2/

detectron2/

`modeling/backbone/`

fpn.py

resnet.py

`projects/DensePose/`

`densepose/modeling/`

predictors/

chart.py

cse.py

registry.py

solver layers

detectron2-nano/

modeling

detectron2/

config

`modeling/backbone/`

## nanolize

engine

fpn.py

detectron2

resnet.py

`projects/DensePose/`

checkpoint

`densepose/modeling/`

data structures

predictors.py

Original repository Original code graph Nanolized graph Nanolized repository

**−45.3%** **715/715** Code size Behavior checks

Figure 1 *|* ****, illustrated with Detectron2. Selected features and their dependencies glow green as other nodes fade. Their behavioral specifications guide the rewrite. Nine full-repository rewrites averaged 45.3% fewer source and configuration tokens (excluding whitelisted files) and passed all 715 frozen behavior checks (Tab. 1).

## 1. Introduction

As coding agents take on more software tasks, repositories already layered with years of optional features, compatibility layers and scattered abstractions grow faster than ever. This bloat raises the cognitive load of understanding, modifying and running code, slowing developers and directly raising token costs for coding agents \[17, 42, 48\]. Yet simply compressing code into fewer lines does not lower this cognitive load; the codebase needs clearer module structure and fewer unnecessary dependencies. To this end, we present **nanolize**, which rewrites a bloated repository into a compact *nano* repository (Fig. 1), removing redundant structure while preserving either full-repository behavior or only selected features and their required dependencies.

Achieving such structural reduction requires rethinking how codebases are simplified. Editing an existing codebase in place leaves its file layout and legacy abstractions intact, giving little room to shrink. **nanolize** does not mod-

ify the codebase in place. Instead, it rebuilds the repository from scratch in a fresh workspace. The rebuild follows a *behavioral specification* of the public interfaces callers rely on, retaining only essential comments and documentation. Ensuring the rebuilt code matches this specification requires tests. Yet writing code directly against tests invites shortcuts—such as overfitting to test cases, weakening checks, or copying the original code. Preventing these shortcuts is essential for producing a high-quality, faithful rewrite. **nanolize** addresses this through the principle of *anti-hacking to ensure functional consistency* (Fig. 2, top), enforced by a firewall between writing and checking roles. Across this boundary, a *test designer* strengthens and freezes behavior checks on the original repository without ever seeing new code, an *author* agent writes new code without ever seeing test files, and deterministic *veri-* *fier* code rather than a model decides what passes.

After an interactive *host agent* maps the repository’s capabilities and the user selects the target features, a top-level

**nanolize** Code with Agents

## Roles Design principle

## Author

## Test designer

## Controller

## Verifier

*decides what*

*runs next*

*calls tools*

## Tools

*Anti-hacking to ensure functional consistency*

## Author

*prevents overfitting* *to test cases*

never sees the tests

## Test designer

*tests come from the* *original only*

never sees the new code

*8 of 40*

Run agent Design leaf tests Capture baseline Freeze checks Save version Compare behavior Check installation Write report

## Pipeline

*flexible &* *parallel*

## Freeze checks

## User

## Select Verify Deliver

## target

## Host agent

## Bloated

## code

## Nano

## Rewrite

## code

*feedback*

Figure 2 *|* **Overview of nanolize. Top:** four roles and the core design principle, anti-hacking to ensure functional consistency. A firewall keeps the author from seeing any tests and the test designer from seeing any new code. **Middle:** roles act by calling forty self-checking tools. **Bottom:** the controller drives a flexible and parallel five-stage pipeline from a bloated repository to a nano repository, freezing behavior checks and rewriting code in parallel on opposite sides of the firewall while feeding verification results back for repair.

*controller* drives the remaining workflow by calling forty modular tools (Fig. 2, middle and bottom). Dedicated tools validate and expand original tests to freeze the behavior checks and baseline, run the author in fresh workspaces to write or merge versions, check new code against the frozen checks and track code size, and generate the delivery report. By calling these tools as needed, the controller sends failure summaries without exposing test code to guide repairs, rolls back or combines saved versions, and delivers the nano repository without relaxing any frozen check.

We evaluate **nanolize** across 23 open-source repositories in seven programming languages, from a TOML parser to Detectron2 (Tabs. 1 and 2). Across nine controlled fullrepository rewrites, every rewrite is smaller than its original, reducing code size measured in tokens by 36.0% to 59.2% (45.3% mean) with all 715 frozen behavior checks passing (Tab. 1). Across 14 additional multi-language repositories, code size falls by 58.8% on average with all 603 frozen behavior checks passing (Tab. 2). We also compare coding agents on the original and rewritten versions of Detectron2. On downstream tasks, agents using the rewrite spend 36.5% fewer tokens predicting outputs and 35.1% fewer running the project end to end (Sec. 3.2).

## 2. Method

**nanolize** rewrites a bloated repository into a nano repository that preserves the selected behavior and lowers comprehension effort and agent token cost. Large reductions require rewriting from scratch rather than patching code in place, which in turn requires separating code rewriting from test design so agents cannot game the evaluation. Sec. 2.1 defines the problem setup, user target selection and oversight (Fig. 3), and Sec. 2.2 presents the roles, tools and five-stage pipeline (Fig. 2). Sec. 2.3 and 2.4 explain the anti-hacking firewall, freezing behavior checks and verification (Fig. 4), followed by specification-driven rewriting from scratch (Sec. 2.5, Fig. 5) and optional parallel execution (Sec. 2.6, Fig. 6).

### 2.1. Problem Setup, Target Selection, and Oversight

**nanolize** takes an original repository, its tests and the target features the user selects. Depending on whether the user keeps all capabilities or a subset, it returns a full-repository or feature-selected rewrite and a verification report.

The deterministic *verifier* requires the rewrite to install cleanly in a fresh environment and pass all retained behavioral tests, which are fixed on the original repository

**nanolize** Code with Agents

**(a) Before submission** **(b) During the run** **(c) After delivery**

## selects target features tracks live progress

## Review page

Freeze **Rewrite** Verify Deliver checks

*presets*

## Core features

All features

*Pass 1*

## HTTP client

**Pass 2**

*role* *step* *result*

## URL

## Request

## CLI

## Author

## session

## wrapper

## parsing

## Verifier

140 tokens

95 tokens

310 tokens

*foundation*

*required*

*excluded*

## Author

*needs*

## Submit & start

steps tokens time

*read-only assistant*

## audits evidence

## Run page Report page

## Outcome summaries

1

Orig.

## Nano

**-53%**

## Behavior checks

## Code reduction

rewrite

check

## Graph & verification details

2

repair

capability

check results &

graph

repair history

Figure 3 *|* **Target selection and human oversight across three pages.** (a) On the review page, the user starts from the agent-recommended preset (*Core features*) or *All features*, toggles optional capabilities while foundations and required dependencies stay locked, optionally consults a read-only assistant, and clicks *Submit & start*. (b) On the run page, the user tracks live progress across stages and repair passes (*Pass 1*, *Pass 2*), active roles, steps, tokens and time. (c) The report page summarizes behavior checks and code reduction above the capability graph, check results and repair history.

before any new code is tested. When optional performance checking is enabled, speed checks are frozen and verified alongside behavior, with unresolved slowdowns flagged as explicit verification gaps instead of behavior failures. Code size, measured in tokens, serves as a soft objective secondary to behavioral correctness.

Only the user knows which optional features a project needs, and repository-scale runs take time and tokens. **nanolize** therefore provides three web pages for target selection and run oversight (Fig. 3). Before a run, the *re-* *view page* (Fig. 3a) shows the repository’s capability graph, per-feature token counts and dependency requirements pre-pared by the host agent; starting from the recommended *Core features* preset or *All features*, the user selects which optional capabilities to keep while foundational and required dependencies remain locked. During execution, the *run page* (Fig. 3b) monitors pipeline progress, repair passes and resource usage in real time. After delivery, the *report page* (Fig. 3c) shows behavior verification, code reduction, per-capability check results and repair history.

### 2.2. Roles, Tools, and the Flexible Pipeline

Four core roles run the workflow (Fig. 2, top left). The *con-* *troller* is the top-level scheduling agent that decides what runs next without reading source code or judging check outcomes. It coordinates three roles: the *author*, an agent that writes and repairs the new code; the *test designer*, an

agent that adds public-interface tests where coverage is missing; and the *verifier*, deterministic code that executes checks, tracks code size and packages delivery.

The roles act through forty modular tools, one per operation (Fig. 2, middle), each enforcing its own prerequisites so required steps cannot be skipped. Routine stages advance automatically in a default order, while the controller chooses the next tool at decision points.

The five-stage pipeline (Fig. 2, bottom) begins with an interactive *host agent*, which statically indexes the repository’s symbol and call structure, organizes its features into a tree called the *capability graph*, and prepares the behavioral specification. In **Select target**, the user chooses the desired capabilities on this graph to launch the run.

Two stages run concurrently on opposite sides of the firewall. In **Freeze checks**, **nanolize** validates existing tests on the original repository, has the test designer fill coverage gaps, records a stable baseline and freezes the behavior checks. In **Rewrite**, the author builds the new implementation from the behavioral specification in a fresh workspace.

Once both stages finish, **Verify** runs the frozen behavior checks on each saved version and records its code size. Failed checks return to **Rewrite** as *failure summaries* without test code to guide repair. Finally, **Deliver** outputs the selected nano repository and its verification report.

Tool-level control makes this pipeline both flexible and

**nanolize** Code with Agents

## (a) Test design

## Behavior

## Knock-out

## check

## Test

## Existing

## designer

## tests

## Tests blocked

## Firewall

## Nano code blocked

## (b) Code rewriting

## Author

## Behavior spec

## (c) Verification

## Delivery report

## Frozen

## checks

## Succeeded

## or

## Completed with gaps

## ?

*(verification gaps)*

## Verifier

## or

## Nano

## Delivered with failures

## code

## If check fails

Figure 4 *|* **Test design, code rewriting, and verification across the anti-hacking firewall.** (a) *Test design* combines existing tests with newly written public-interface tests and filters them via feature-disabling knock-out checks to freeze the *behavior checks*. (b) *Code rewriting* builds *nano code* from the behavioral specification across a central firewall that blocks tests from reaching the author and nano code from reaching the test designer. (c) *Verification* runs the frozen behavior checks against the nano code, summarizes any failures without test code, and issues a delivery report stating whether the run *Succeeded*, *Completed with gaps* (such as unverified or flaky original checks) or *Delivered with failures*.

parallel (Fig. 2, left link). Once the first full check completes, the controller steers repair and delivery: it can run targeted check subsets for rapid diagnosis, roll back to an earlier version, merge disjoint file changes across saved versions, or explore alternative fixes in separate workspaces. Beyond running **Freeze checks** and **Rewrite** in parallel, **nanolize** executes independent test-design, verification and module-rewriting tasks concurrently by default, and offers an optional parallel mode that further accelerates check freezing, authoring and repair (Sec. 2.6).

### 2.3. Anti-Hacking Firewall and Safeguards

To uphold *anti-hacking to ensure functional consistency*, **nanolize** isolates code writing from checking behind a strict firewall (Fig. 2, top right). Without this boundary, shortcuts are easier than genuine simplification: test designers could tailor tests to bugs in the new code, authors could hard-code visible test cases, and the controller could weaken editable checks to pass.

Fig. 4a,b illustrates how each role’s view is restricted. In test design (Fig. 4a), the test designer reads the original code, existing tests and capability specifications, never the new code. In code rewriting (Fig. 4b), the author works from the behavioral specification in an empty workspace with all test files and commit history blocked; the controller sees neither source code nor tests. Because prose specifications cannot capture every subtle edge case or type detail, the author is granted read-only reference access to the original production source of the targeted capabilities and their dependencies, while copying, importing

or executing original code is prohibited.

Backed by the verifier, this firewall blocks three ways to cheat. First, agents *cannot weaken checks*. Tests and baselines stay frozen under the verifier’s sole control: neither the author nor the controller can edit or skip a frozen check, diagnostic subsets never count for delivery, and only the user can authorize new checks.

Second, agents *cannot fake test results*. Checks execute in an isolated sandbox with a read-only filesystem and no network access by default, hiding the original checkout and job state while blocking imports of preinstalled copies of the target package. Each test run also injects two hidden verifier-owned *sentinel* tests, one required to pass and one required to fail; the verifier rejects any run in which the failing sentinel passes, a sentinel disappears, or production code accesses test-runner internals.

Third, agents *cannot deliver untested edits*. Every verification pass is bound to the tested files’ exact content hashes, so any subsequent edit, even to shrink code size, invalidates the pass and requires a full retest before delivery.

### 2.4. Freezing Behavior Checks and Verification

Existing test suites rarely suffice for a full rewrite: tests may be flaky, leave selected features uncovered, or import internal helpers that a new implementation drops. **Freeze** **checks** therefore filters, strengthens and adapts tests on the original code before freezing them (Fig. 4a).

First, **nanolize** adapts existing checks onto public behavior and records the *baseline*. It retains checks that already

**nanolize** Code with Agents

## (b) Rewriting from scratch

## (a) Behavioral specification

## Empty workspace

## Interface & behavior spec

## Public names & signatures

## API

## API

*e.g.* fetch(url, timeout=5)

## Outputs & error handling

## Behavior

*e.g. follows redirects; fails on 404*

## Settings & default values

## Config

*e.g.* timeout=5, retries=3

## Spec blocks

## Command flags & help text

## CLI

*e.g.* --output FILE, --quiet

## Files kept unchanged

## Whitelist

*e.g. device kernels, data tables*

## Original code

## File layout & internal names

## Left free

*e.g. merge 12 files into 2 modules*

## CLI

## API

## Behavior

## Behavior

## Author

## CLI Config

## Config

## Nano code

## Read-only reference

## (blueprint)

Figure 5 *|* **Specification-driven rewriting from scratch.** (a) The behavioral specification defines five components (*API*, *Behavior*, *Config*, *CLI* and *whitelisted files* such as device kernels and data tables) while leaving internal file layout and helper names free. (b) In an empty workspace, the author builds *Nano code* from specification blocks (*Spec blocks*), consulting module-specific files from the *Original code* only as a read-only blueprint for open details, while whitelisted blocks pass directly into *Nano code* unchanged.

target public interfaces, adapts tests that touch internal helpers or excluded features onto public entry points, and marks assertions on purely descriptive comments or docstrings as unverified. Repeated runs on the original repository record a stable baseline and filter out flaky checks.

To verify that the suite detects broken features, **nanolize** temporarily disables (*knocks out*) each selected capability leaf in an isolated copy of the original repository via automated fault instrumentation across interpreted and compiled languages, then reruns the related checks. When a knock-out goes undetected, the *test designer* adds publicinterface tests whose expected outputs are captured on the original repository; each addition is accepted only after passing repeated stability runs and catching the knock-out.

When optional performance checking is enabled, **nanolize** also freezes speed checks from documented repository benchmarks and capability-level microbenchmarks validated with injected slowdowns. Once behavioral checks pass, it compares the original and rewritten implementations in interleaved rounds on the same machine.

During **Verify** (Fig. 4c), the verifier runs all frozen checks on the candidate code and returns concise failure summaries (error types, failure locations in the new code and truncated assertion diffs) while keeping test files hidden. Each repair screens failed and related checks before rerunning the full suite, up to a bounded repair limit. At termination, **nanolize** selects the strongest saved version

and assigns one of three statuses: *Succeeded* when every frozen check passes without unverified items; *Completed* *with gaps* when all executed checks pass but verification gaps remain (such as skipped flaky original tests or unresolved speed checks); and *Delivered with failures* when behavior check failures remain.

### 2.5. Specification-Driven Rewriting

On the writing side of the firewall, the author implements the nano repository from the behavioral specification in an empty workspace, reorganizing modules and functions freely around the selected capabilities (Fig. 5b). The specification fixes public interfaces, type signatures, configuration defaults, CLI flags and observable behavior (Fig. 5a), flagging details left open by static analysis while leaving internal file layout and helper names unconstrained. For larger repositories, **nanolize** partitions selected capabilities into dependency-ordered scopes: by default, independent scopes within each dependency layer are written concurrently layer by layer before merging, while optional cross-layer authoring is supported in parallel mode (Sec. 2.6).

The specification lists the *whitelisted files* (Fig. 5a,b), such as literal data tables, hand-tuned GPU or device kernels, toolchain configurations and user-specified paths. Whitelisted files pass directly into the nano repository, and the verifier statically checks module imports and exports between rewritten and whitelisted code.

**nanolize** Code with Agents

## (a) Streaming check freezing

*Freeze checks*

**Re-run** **Leaf 3** **Leaf 1** **Leaf 2** **Trial** **baseline**

## Serial

**Rebind***(no re-run)*

**Leaf 1**

## Trial

## Parallel

**Leaf 2**

## Trial

## Time saved

**Leaf 3**

## Trial

## (b) Cross-layer authoring

*Rewrite · C, D depend on A, B*

## C B D

## Serial

## A

**Layer 1** **Layer 2** **Verify**

## A

## B

## Time saved

## Parallel

## C

## D

## Merge

## Verify

## Unchanged acceptance rules

## (c) Parallel & speculative repair

## Serial

## C

## A

**A, C fail** **Fix A** **Fix C** **Verify**

*several fixes at once* **Parallel**

## Time

## Split

## A

## C

## A, C fail Merge Verify

## Merged

## Speculate

**v1**

**v2**

## A fails

## Alternatives Seq. verify

## Best kept

## Time

Figure 6 *|* **Within-stage parallelism in nanolize**. Each panel contrasts sequential execution (*Serial*) with parallel execution (*Parallel*) under unchanged acceptance rules. (a) *Streaming check freezing* validates each leaf’s tests as soon as its test designer finishes and rebinds the recorded baseline without rerunning checks when the capability set is unchanged. (b) *Cross-layer authoring* writes dependent capability layers (Layer 1: *𝐴, 𝐵*; Layer 2: *𝐶, 𝐷*) concurrently before merging and verifying. (c) *Parallel & speculative repair* either fixes independent scope failures concurrently before a single check (*Split*) or explores alternative fixes for the same failure and keeps the best verified version (*Speculate*).

Structural simplification occurs in the initial rewrite without post-hoc compression passes, and repairs always prioritize behavioral and performance correctness over the soft size target without dropping selected features. Guided by a shared set of authoring rules, the author consolidates duplicate logic, preserves public signatures, diagnostics and runtime-read strings, and omits redundant prose comments beyond brief notes on non-obvious contracts.

### 2.6. The Parallel Option

Beyond the cross-stage concurrency of **Freeze checks** and **Rewrite** (Sec. 2.2) and the default same-layer concurrency across capability scopes (Sec. 2.5), **nanolize** provides an optional *parallel mode* targeting three within-stage bottlenecks: check freezing, initial authoring and repair (Fig. 6).

In **Freeze checks** (Fig. 6a), sequential execution designs leaf tests one after another and re-executes the baseline suite at the end. Parallel mode instead *streams* validation: each capability leaf’s stability and knock-out checks run immediately once its test designer finishes while remaining leaves continue in parallel, and when the retained capability set is unchanged, **nanolize** rebinds the recorded baseline directly instead of rerunning it.

For **Rewrite** (Fig. 6b), even layer-by-layer authoring waits for foundational capabilities (Layer 1) before starting dependent ones (Layer 2). Parallel mode removes this barrier

via *cross-layer authoring*: because the behavioral specification fixes public interfaces and each author has read-only access to the original source of upstream dependencies (Sec. 2.3), scopes across all dependency layers are written concurrently in isolated workspaces and merged into a single candidate before **Verify**.

To accelerate repair (Fig. 6c), parallel mode offers two alternatives to one author fixing every failure in turn. Each counts as one step toward the repair limit (Sec. 2.4). When failures fall in disjoint capability scopes, *split repair* assigns concurrent authors to the failing scopes and verifies their merged changes together; for coupled or stubborn failures, *speculative repair* has multiple authors explore alternative fixes in parallel, evaluates each candidate against the frozen suite, and retains the strongest version.

All three stages retain the same verification and acceptance criteria (Fig. 6, bottom): parallel mode trades extra agent tokens for shorter wall time without relaxing any check.

## 3. Experiments

We evaluate **nanolize** across 23 open-source repositories in seven programming languages, measuring code-size reduction, frozen behavior-check pass rates, cost and wall-clock time across full-repository and feature-selected rewrites (Sec. 3.3). We also evaluate downstream coding-agent

**nanolize** Code with Agents

## Downstream task-cost evaluation

## Define & lock tasks

## Solve on both repos

## × n

## Examiner

## Frozen tasks

## Solver

## Original code

## Four task types

## Understand

## Diagnose

## × n

## Execute

## Modify

## Nano code

## Solver

## Check correctness

## Cost report

## Nano

## Original

## Saved

**95% CI**

## Judge agent

## Test script

## Input tokens ↓

## If passed

## Output tokens ↓

## Measure tokens & time

## Time ↓

## Tokens

## Time

Figure 7 *|* **Downstream task-cost evaluation.** Outside the rewriting pipeline, frozen tasks across four engineering categories are solved repeatedly (*×𝑛*) in isolated snapshots of the original and nano repositories; hidden test scripts and a judge agent check task correctness after the solver finishes, and passed runs proceed to token and runtime measurement summarized in the cost report with 95% confidence intervals.

token cost (Sec. 3.2) and analyze structural and safety improvements inside rewritten repositories (Sec. 3.4).

### 3.1. Experimental Setup

**Repositories.** The 23 repositories span Python, C, C++, Rust, Go, JavaScript and TypeScript across two complementary settings. First, a controlled full-repository comparison against native *Goal mode* covers nine Python repositories (Tab. 1): tomli (TOML parsing), pythondotenv (environment configuration), bidict (bidirectional mappings), tqdm (progress bars), moreitertools (iterator combinators), packaging (packrequests (HTTP), click aging specifications), (command-line interfaces) and full-repository Detectron2 (object detection and segmentation \[44\]). Second, a broader multi-language and feature-selected evaluation covers 14 additional repositories spanning distributed training, 3D reconstruction, LLM quantization, serving and inference, video generation, web UI frameworks, reverse engineering, compression, networking and developer utilities (Tab. 2).

**Models and execution.** In the controlled comparison (Tab. 1), we compare **nanolize** against native *Goal mode*, a single-agent autonomous baseline instructed to simplify the repository directly in one long-horizon run without **nanolize**’s verification firewall or behavioral specification. Both methods are asked to reduce each repository’s size while retaining its full public feature set, using Claude Fable 5.2 on all nine repositories.

**Pipeline metrics.** For each run, we report percentage change in code size (measured in tokens), passing frozen behavior checks, cost and wall-clock time. Code-size

change is measured across source and configuration files in Tab. 1 and across source files in Tab. 2, excluding whitelisted files from both numerator and denominator and omitting tests (including embedded unit tests). On feature-selected rewrites, the original count includes unselected features, capturing the combined reduction from rewriting and feature selection. Summary rows report unweighted per-repository means for size change, cost and time, and pooled totals for behavior checks.

### 3.2. Downstream Task-Cost Evaluation

To test whether compact rewrites lower downstream agent cost, we evaluate coding agents on frozen tasks across the original and rewritten repositories (Fig. 7). An isolated *examiner* defines tasks from the reference repository across four categories: *understand* (predict outputs for unseen inputs with source evidence), *diagnose* (reproduce a fault and identify its cause), *modify* (implement a targeted change without regressions) and *execute* (run the project end to end in a clean environment).

Each task is solved repeatedly in clean snapshots of both repositories under identical model and runner settings, with Git history and acceptance checks hidden; modified tests are restored before grading via deterministic test scripts (*modify*, *execute*) and a rubric-based *judge* agent (*understand*, *diagnose*). Across passed runs, token usage and runtime are aggregated via geometric means and compared as nano / original ratios with 95% Welch *𝑡*confidence intervals on log-transformed counts. On Detectron2, coding agents working on the rewritten repository spent 36.5% fewer tokens to understand the code and 35.1% fewer to run it end to end than on the

**nanolize** Code with Agents

Table 1 *|* **Full-repository rewrites of nine open-source repositories with nanolize and native Goal mode.** Code Size Δ is the percentage change in source and configuration tokens, excluding whitelist files and non-code files. The summary row averages code-size change, cost and time per repository and pools behavior check counts.

**Code Size** Δ **Repository** **Behavior checks** **Cost (USD)** **Wall Time**

## Name Domain nanolize Goal mode

**nanolize Goal mode nanolize Goal mode** **nanolize Goal mode**

bidict *−***51***.*7% *−*43*.*1% **80.15** **42min** Bi-mappings 53/53 49/49 126.34 5h 37min click *−*39*.*1% *−***45***.*0% 102/102 **101.96** **57min** CLI toolkit 118/118 326.21 4h 56min more-itertools *−***59***.*2% *−*45*.*4% **8/9** **57.24** 75.52 **1h 26min** Iter. utils 10/10 1h 39min packaging *−***47***.*5% *−*38*.*1% 123/123 **109/117** **158.83** 422.03 **1h 35min** Pkg. specs 5h 0min python-dotenv *−***48***.*2% *−*23*.*3% **21.61** **30min** 12/12 66.22 3h 28min Env. config 10/10 requests *−*40*.*1% *−***40***.*5% 101/101 **121.69** 243.50 **1h 16min** HTTP client 29/29 9h 15min tomli TOML parser *−***46***.*7% *−*40*.*2% **34.70** **30min** 17/17 22/22 41.91 1h 51min tqdm *−***39***.*5% *−*28*.*1% **92/98** **96.70** **59min** Progress CLI 77/77 226.43 4h 54min Detectron2 *−*36*.*0% *−***42***.*7% 222/222 **264/268** **468.85** 573.55 **3h 20min** Vision 12h 28min

*−***45***.*3% *−*38*.*5% **Mean (9 Repositories)** – **715/715** **126.86** 233.52 **1h 15min** 703/722 5h 28min

original repository.

### 3.3. Main Rewriting Results

**Full-repository rewrites across nine repositories.** Tab. 1 compares full-repository rewrites across nine Python repositories. **nanolize** shrinks every repository by 36.0% to 59.2% (45.3% on average) while passing all 715 frozen behavior checks, averaging $126.86 and 1h 15min per repository. By contrast, single-agent Goal mode achieves a smaller mean reduction (38.5%), fails behavior checks on four of the nine repositories (703/722 overall), and requires nearly twice the cost ($233.52) and over four times the wall-clock time (5h 28min). **nanolize** uses its frozen checks inside the repair loop, whereas Goal mode is evaluated on its frozen check suite after delivery.

**Further repositories and languages.** Tab. 2 extends the evaluation to 14 additional repositories across seven languages, covering seven full-feature rewrites and seven feature-selected rewrites. The full-feature rewrites reduce source tokens by 19.8% to 62.0% (such as 42.5% on accelerate, passing 153/153 checks in 2h 23min at $274.04), while the feature-selected rewrites reduce source tokens by 47.6% to 99.2%, including 94.8% on llama.cpp, 85.6% on React and 72.3% on LongLive. Across all 14 repositories, source tokens fall by 58.8% on average with all 603 frozen behavior checks passing, at a mean cost of $168.78 and 3h 12min per repository.

### 3.4. Analysis of Rewritten Code

To examine what changes inside a rewritten repository, we inspect representative examples across module layout, class structure (Fig. 8) and static code safety (Tab. 3).

**Module-level nanolization (Fig. 8a).** Rewriting in a clean

workspace reorganizes historical file splits and cross-file glue while keeping public entry points intact. On Go uuid, **nanolize** consolidates 16 scattered files (six version constructors, three core files with duplicated hex parsers, three marshaling helpers and four clock or node files) into six cohesive modules (*−*62*.*5% files, *−*62*.*0% source tokens) while preserving all 92 public exports. The same pattern folds four registry files into a single Map-backed module in superjson (*−*33*.*3% internal import edges) and merges 17 DensePose files into two in Detectron2.

**Structure-level nanolization (Fig. 8b).** Rewriting from behavioral specifications consolidates duplicated class hierarchies and imperative dispatch logic. In llm-awq (fused\_attn.py), the original repeats 5D KV-cache layout, rotary embeddings and single-query attention across three forward paths (378 lines), overriding self.forward at runtime according to sequence length. **nanolize** factors out a shared RotaryAttention base and expresses both fused-attention variants in 18 declarative lines (*−*91*.*5% code tokens). Similarly, React replaces 11 hand-unrolled 24-method Hook dispatchers with a single factory (1*,*368 *→*225 lines).

**Preserving and tightening code safety (Tab. 3).** Replacing legacy workarounds from clean specifications also tightens memory, type and concurrency safety alongside code reduction. In Rust httparse, substituting boundschecked slice matching for raw pointer arithmetic reduces unsafe blocks in rewritten files by 41.9% (43 to 25) and eliminates all 12 undocumented unsafe blocks. In TypeScript, `antfu/utils` removes in-place mutation of caller input arrays and cuts compiler type-check suppressions in the selected source files from 18 to 2 (*−*88*.*9%), while superjson reduces untyped casts from 5 to 1 and adds explicit prototype-pollution key filtering. In Go uuid, all eight functions that originally scheduled mu-

**nanolize** Code with Agents

Table 2 *|* **nanolize across 14 additional open-source repositories in seven languages.** In the Features column, *All* retains the full feature set and *Selected* retains a chosen subset (where Δ reflects both rewriting and dropping unselected features). Code Size Δ is the percentage change in source tokens, excluding whitelisted files and tests.

**Code Size** Δ **Repository** **Domain** **Language** **Features** **Behavior checks** **Cost (USD)** **Wall Time**

accelerate *−*42*.*5% Distributed training Python All 153/153 274.04 2h 23min DeepInfer *−*19*.*8% LLM serving Python All 47/47 304.59 2h 10min httparse *−*45*.*7% HTTP parsing Rust All 22/22 58.73 56min llm-awq *−*50*.*1% LLM quantization Python All 35/35 67.15 3h 19min nerfstudio *−*48*.*5% 3D reconstruction Python All 28/28 68.69 3h 20min superjson *−*31*.*4% Serialization TypeScript All 10/10 67.66 2h 23min uuid *−*62*.*0% 70.58 1h 23min Identifiers Go All 53/53 `antfu/utils` *−*47*.*6% Utilities TypeScript Selected 18/18 35.43 38min llama.cpp *−*94*.*8% LLM inference C++ Selected 104/104 437.60 4h 4min LongLive *−*72*.*3% Video generation Python Selected 36/36 140.00 5h 59min lz4 *−*60*.*7% Compression C Selected 31/31 118.42 1h 34min nanoid *−*62*.*4% ID generation JavaScript Selected 6/6 41.12 1h 9min rea *−*99*.*2% Reverse engineering TypeScript Selected 8/8 214.67 6h 3min React *−*85*.*6% Web UI JavaScript Selected 52/52 464.25 9h 29min

*−***58***.*8% **Mean (14 Repositories)** **603/603** **168.78** **3h 12min** – – –

*Go · uuid* *llm-awq · fused\_attn.py* **(a) Module-level Nanolization** **(b) Structure-level Nanolization**

**Original** *378 lines* *3 copy-pasted attention paths*

## Original

## nanolize

*6 cohesive modules*

*16 scattered files*

**6 version builders**

class ...Fused(nn.Module):

generate.go *unified v1–v7*

def forward(self, x, ...):

**3 core files** *3× hex parser*

uuid.go *one lookup parser* **3 marshaling / SQL files**

class ...FusedFlash(nn.Module):

def \_\_init\_\_(self, ...):

if kv\_max\_seq\_len \<= 8192:

self.forward = self.short\_forward else:

encoding.go *Text · Binary · JSON · SQL* **4 clock / node files**

self.forward = self.long\_forward

def short\_forward(self, x, ...):

time.go node\_{net,js}.go

def long\_forward(self, x, ...):

**−62.5%**

**−62.0%** *source tokens*

**92 / 92** *public exports kept*

*files*

**nanolize 18 lines** *declarative subclasses · shared base*

from ...attention import RotaryAttention

class ...Fused(RotaryAttention):

flash = False def \_\_init\_\_(self, ...):

*QKV · RoPE · KV cache · attention*

self.configure(..., packed=...) def forward(self, x, ...):

return self.attend(..., self.flash) class ...FusedFlash(...Fused): flash=True

*patched at run time*

**−91.5%** *code tokens*

*one shared copy lives in attention.py*

*same steps, copy-pasted*

*same steps, third copy*

Figure 8 *|* **Module- and structure-level nanolization in rewritten repositories. (a)** Rewriting from behavioral specifications reorganizes 16 scattered legacy files in Go uuid into six cohesive modules while preserving all 92 public exports. **(b)** In Python llm-awq (fused\_attn.py), three copy-pasted 5D attention paths and runtime self.forward monkey-patching across 378 lines collapse into 18 declarative lines over a shared RotaryAttention base.

tex unlock before acquiring the lock are standardized to acquire the lock first (8 to 0).

## 4. Related Work

### 4.1. Coding Agents and Repository-Level Rewriting

On SWE-bench \[17\], Agentless localizes defects and patches existing files \[45\]. Commit0 asks agents to rebuild function bodies from documentation and visible tests \[51\]. ZeroRepo plans capabilities and dependencies before generation \[31\], while RepoGenesis evaluates generation from

README specifications \[37\]. Migration targets version and API changes \[30, 34\]. AlphaTrans translates Java repositories into Python one fragment at a time \[14\], while Syzygy translates C code and tests into Rust in dependency order \[39\]. Cross-language translation can introduce semantic errors \[36\], motivating checks such as VERT’s comparison with a WebAssembly reference \[47\].

Within a language, refactoring benchmarks test multi-file edits \[9, 41\], and debloating tools prune code using execution traces or generated tests \[26, 38\]. The hand-written GPT implementations minGPT and nanoGPT illustrate how compactly a working language model can be ex-

**nanolize** Code with Agents

Table 3 *|* **Static code-safety improvements in rewritten repositories.** Specification-driven rewrites tighten memory, type and concurrency safety (*†*counted across rewritten httparse source files, excluding carried SIMD and tests).

## Safety aspect Repository Rewrite improvement

## Static safety metric Orig. Change nanolize

httparse (Rust)*†* unsafe blocks *−***41.9%** Memory safety Slice matching replaces raw pointer offsets

Explicit `SAFETY` notes on remaining blocks Undocumented unsafe blocks *−***100.0%**

`antfu/utils` (TS) *−***88.9%** Type & input Typed, side-effect-free merge (no mutation) Suppressed type errors

superjson (TS) Typed Map registry; prototype-pollution guard Untyped any casts *−***80.0%**

uuid (Go) Acquires lock before scheduling defer unlock *−***100.0%** Concurrency Unlock-before-lock sites

Table 4 *|* **Comparison of nanolize with related repository-transformation paradigms.** The four middle columns indicate whether a method runs automatically without manual authoring (*Automated*), builds a new module layout from scratch rather than editing files in place (*Fresh layout*), supports keeping only user-selected capabilities (*Feature* *selection*), and isolates code generation from test files (*Test firewall*); absence, and – not applicable. denotes support,

**Input** *→***Output** **Paradigm** **Automated** **Fresh layout** **Feature selection** **Test firewall** **Primary goal**

Orig. repo *→*Patched repo Issue resolution \[42, 48\] Fix localized defects

Orig. repo *→*Refactored repo In-place refactoring \[8, 41\] Code maintainability

Orig. repo *→*Pruned repo Software debloating \[12, 26\] Smaller binary & surface

Orig. repo *→*New-lang. repo Repo translation \[14, 39\] Cross-language port

Spec + tests *→*New library Spec-to-repo generation \[31, 51\] Implement visible spec

Human design *→*Nano repo Minimal rewrites \[20, 21\] – Human clarity & study

**Orig. repo** *→***Nano repo** **nanolize (ours)** **Lower token cost**

pressed \[20, 21\]. As Tab. 4 shows, **nanolize** builds a fresh implementation in the original language from a specification of selected behavior. The author can change module boundaries while the acceptance tests stay hidden.

### 4.2. Behavioral and Trustworthy Verification

Inferred invariants and postconditions identify properties to check \[6, 7\]. Generated tests and additional inputs can expose faults missed by an existing suite \[2, 24, 29\]. Differential testing compares implementations on shared inputs \[33\], and mutation testing asks whether checks detect injected faults \[15\]. We disable each selected capability on the original and check whether the suite detects the loss. If the checks still pass, the test designer adds public-interface cases before freezing the suite. A passing rewrite agrees with the original on the behaviors these checks exercise.

Agents may game tests \[4, 22, 52\], exploit benchmark hints \[1\] or recall repository details \[25\]. Models can also misjudge equivalence when implementations differ structurally \[43\]. Our deterministic verifier runs the frozen checks. During repair, the author receives a summary of each failure while the test files stay hidden.

### 4.3. Token Cost of Agents

Kapoor et al. \[19\] argue for evaluating inference cost alongside accuracy. On SWE-bench Verified, repeated file inspection accounts for substantial input-token use \[3\].

LLMLingua prunes prompt tokens \[16\], while other methods remove stale trajectory steps, mask past tool observations or learn compression guidelines \[18, 27, 46\]. Other work builds reusable playbooks \[50\], selects code for context \[10, 35, 40\] or optimizes agent harnesses \[13, 23, 28, 49\]. Classical complexity metrics estimate effort from static code \[5, 11, 32\]. A repository map can locate an entry point in either snapshot. Rewriting can also consolidate the wrappers an agent must trace after it finds that entry point. We measure token use on the same tasks with the model and runner held fixed (Sec. 3.2).

## 5. Conclusion

**nanolize** rewrites a repository from a behavioral specification of the features its users need. An independent verifier runs checks frozen on the original repository and hidden from the author. We evaluated 23 repositories in seven languages. In nine full-repository rewrites, source and configuration tokens fell by 45.3% on average and all 715 frozen checks passed. Across 14 additional repositories, source tokens fell by 58.8% on average and all 603 checks passed. In the seven feature-selected rewrites, savings come from simplifying retained code and omitting unselected features. On Detectron2, agents using the rewrite spent 36.5% fewer tokens predicting outputs and 35.1% fewer running the project end to end. When these savings cover the upfront cost of a rewrite depends on the frequency and mix of subsequent tasks.

**nanolize** Code with Agents

## Contributors

**Core Developers** (equal contribution)

Yukang Chen1

Weian Mao1,2

## Additional Contributors

Wei Huang1

Bohan Zhang2

Shuai Yang1

Zeming Li4

Haotong Lin4

Xihui Liu3

1 NVIDIA 2 MIT 3 HKU 4 Independent

## References

\[1\] Reem Aleithan, Haoran Xue, Mohammad Mahdi Mohajer, Elijah Nnorom, Gias Uddin, and Song Wang. SWE-Bench+: Enhanced coding benchmark for LLMs. *arXiv preprint arXiv:2410.06992*, 2024.

\[2\] Nadia Alshahwan, Jubin Chheda, Anastasia Finogenova, Beliz Gokkaya, Mark Harman, Inna Harper, Alexandru Marginean, Shubho Sengupta, and Eddy Wang. Automated unit test improvement using large language models at Meta. In *Companion Proceed-* *ings of the ACM International Conference on the* *Foundations of Software Engineering (FSE)*, 2024.

\[3\] Longju Bai, Zhemin Huang, Xingyao Wang, Jiao Sun, Rada Mihalcea, Erik Brynjolfsson, Alex Pentland, and Jiaxin Pei. How do AI agents spend your money? Analyzing and predicting token consumption in agentic coding tasks. *arXiv preprint* *arXiv:2604.22750*, 2026.

\[4\] Bowen Baker, Joost Huizinga, Leo Gao, Zehao Dou, Melody Y. Guan, Aleksander Madry, Wojciech Zaremba, Jakub Pachocki, and David Farhi. Monitoring reasoning models for misbehavior and the risks of promoting obfuscation. *arXiv preprint* *arXiv:2503.11926*, 2025.

\[5\] G. Ann Campbell. Cognitive complexity: An overview and evaluation. In *International Confer-* *ence on Technical Debt (TechDebt)*, pages 57–58, 2018.

\[6\] Madeline Endres, Sarah Fakhoury, Saikat Chakraborty, and Shuvendu K. Lahiri. Can large language models transform natural language intent into formal method postconditions? *Proceed-* *ings of the ACM on Software Engineering*, 1(FSE), 2024.

\[7\] Michael D. Ernst, Jeff H. Perkins, Philip J. Guo, Stephen McCamant, Carlos Pacheco, Matthew S. Tschantz, and Chen Xiao. The Daikon system for dynamic detection of likely invariants. *Science of* *Computer Programming*, 69(1–3):35–45, 2007.

Yi Ge3

Tianhe Ren3

Zhengqin Li1

Shaoteng Liu4

Xiaojuan Qi3

Song Han1,2

\[8\] Martin Fowler. *Refactoring: Improving the Design* *of Existing Code*. Addison-Wesley Professional, 2nd edition, 2018.

\[9\] Dhruv Gautam, Spandan Garg, Jinu Jang, Neel Sundaresan, and Roshanak Zilouchian Moghaddam. RefactorBench: Evaluating stateful reasoning in language agents through code. In *International Confer-* *ence on Learning Representations (ICLR)*, 2025.

\[10\] Paul Gauthier. Building a better repository map with Tree-sitter. Aider blog. `https://aider`*.*chat/ `2023/10/22/repomap`*.*html, 2023.

\[11\] Maurice H. Halstead. *Elements of Software Science*. Elsevier, 1977.

\[12\] Kihong Heo, Woosuk Lee, Pardis Pashakhanloo, and Mayur Naik. Effective program debloating via reinforcement learning. In *ACM SIGSAC Conference* *on Computer and Communications Security (CCS)*, 2018.

\[13\] Shengran Hu, Cong Lu, and Jeff Clune. Automated design of agentic systems. In *International Confer-* *ence on Learning Representations (ICLR)*, 2025.

\[14\] Ali Reza Ibrahimzada, Kaiyao Ke, Mrigank Pawagi, Muhammad Salman Abid, Rangeet Pan, Saurabh Sinha, and Reyhaneh Jabbarvand. AlphaTrans: A neuro-symbolic compositional approach for repository-level code translation and validation. *Pro-* *ceedings of the ACM on Software Engineering*, 2(FSE):2454–2476, 2025.

\[15\] Yue Jia and Mark Harman. An analysis and survey of the development of mutation testing. *IEEE* *Transactions on Software Engineering*, 37(5):649– 678, 2011.

\[16\] Huiqiang Jiang, Qianhui Wu, Chin-Yew Lin, Yuqing Yang, and Lili Qiu. LLMLingua: Compressing prompts for accelerated inference of large language models. In *Conference on Empirical Methods in Nat-* *ural Language Processing (EMNLP)*, pages 13358– 13376, 2023.

**nanolize** Code with Agents

\[17\] Carlos E. Jimenez, John Yang, Alexander Wettig, Shunyu Yao, Kexin Pei, Ofir Press, and Karthik Narasimhan. SWE-bench: Can language models re- In *International* solve real-world GitHub issues? *Conference on Learning Representations (ICLR)*, 2024.

\[18\] Minki Kang, Wei-Ning Chen, Dongge Han, Huseyin A. Inan, Lukas Wutschitz, Yanzhi Chen, Robert Sim, and Saravan Rajmohan. ACON: Optimizing context compression for long-horizon LLM agents. In *Proceedings of the 43rd International* *Conference on Machine Learning*, volume 306 of *Proceedings of Machine Learning Research*, 2026.

\[19\] Sayash Kapoor, Benedikt Stroebl, Zachary S. Siegel, Nitya Nadgir, and Arvind Narayanan. AI agents that matter. *Transactions on Machine Learning Research*, 2025.

https://

\[20\] Andrej Karpathy. minGPT. github*.*`com/karpathy/minGPT`, 2020.

https://

\[21\] Andrej Karpathy. nanoGPT. github*.*`com/karpathy/nanoGPT`, 2022.

\[22\] Victoria Krakovna, Jonathan Uesato, Vladimir Mikulik, Matthew Rahtz, Tom Everitt, Ramana Kumar, Zac Kenton, Jan Leike, and Shane Legg. Specification gaming: The flip side of AI ingenuity. Deep- Mind Blog, 2020.

\[23\] Yoonho Lee, Roshen S. Nair, Qizheng Zhang, Kangwook Lee, Omar Khattab, and Chelsea Finn. Meta- Harness: End-to-end optimization of model har- In *Conference on Language Modeling* nesses. *(COLM)*, 2026.

\[24\] Caroline Lemieux, Jeevana Priya Inala, Shuvendu K. Lahiri, and Siddhartha Sen. CodaMosa: Escaping coverage plateaus in test generation with pre-trained large language models. In *International Conference* *on Software Engineering (ICSE)*, 2023.

\[25\] Shanchao Liang, Spandan Garg, and Roshanak Zilouchian Moghaddam. The SWE-Bench illusion: When state-of-the-art LLMs remember instead of reason. In *Proceedings of the IEEE/ACM* *48th International Conference on Software Engineer-* *ing: Software Engineering in Practice (ICSE-SEIP)*, pages 395–405, 2026.

\[26\] Bo Lin, Shangwen Wang, Yihao Qin, Liqian Chen, and Xiaoguang Mao. Large language models-aided program debloating. *IEEE Transactions on Software* *Engineering*, 51(9):2651–2670, 2025.

\[27\] Tobias Lindenbauer, Igor Slinko, Ludwig Felder, Egor Bogomolov, and Yaroslav Zharov. The complexity trap: Simple observation masking is as efficient as LLM summarization for agent context

management, 2025. arXiv:2508.21433. Presented

at the Fourth Deep Learning for Code Workshop at

NeurIPS 2025.

\[28\] Haozhe Liu, Tian Ye, Sensen Gao, Qihang Cao, Yitong Li, Mingchen Zhuge, Duomin Wang, Ruihua Zhang, Ping Luo, Jiawang Bian, Lei Zhu, Ligeng Zhu, Enze Xie, and Song Han. SoL-Pi: Recursively scaling auto-research loops for efficient agent harness. *arXiv preprint arXiv:2609.20519*, 2026.

\[29\] Jiawei Liu, Chunqiu Steven Xia, Yuyao Wang, and Lingming Zhang. Is your code generated by Chat- GPT really correct? Rigorous evaluation of large language models for code generation. In *Advances in* *Neural Information Processing Systems (NeurIPS)*, volume 36, 2023.

\[30\] Linbo Liu, Xinle Liu, Qiang Zhou, Lin Chen, Yihan Liu, Hoan Nguyen, Behrooz Omidvar-Tehrani, Xi Shen, Jun Huan, Omer Tripp, and Anoop Deoras. MigrationBench: Repository-level code migration benchmark from Java 8. In *Proceedings of the 32nd* *ACM SIGKDD Conference on Knowledge Discov-* *ery and Data Mining V.2 (KDD)*, pages 9427–9438, 2026.

\[31\] Jane Luo, Xin Zhang, Steven Liu, Jie Wu, Jianfeng Liu, Yiming Huang, Yangyu Huang, Chengyu Yin, Ying Xin, Yuefeng Zhan, Hao Sun, Qi Chen, Scarlett Li, and Mao Yang. RPG: A repository planning graph for unified and scalable codebase generation. In *International Conference on Learning Represen-* *tations (ICLR)*, 2026.

\[32\] Thomas J. McCabe. A complexity measure. *IEEE* *Transactions on Software Engineering*, SE-2(4):308– 320, 1976.

\[33\] William M. McKeeman. Differential testing for soft- *Digital Technical Journal*, 10(1):100–107, ware. 1998.

\[34\] Stoyan Nikolov, Daniele Codecasa, Anna Sjö- vall, Maxim Tabachnyk, Satish Chandra, Siddharth Taneja, and Celal Ziftci. How is Google using AI for internal code migrations? In *Proceedings of the* *IEEE/ACM 47th International Conference on Soft-* *ware Engineering: Software Engineering in Practice* *(ICSE-SEIP)*, pages 481–492, 2025.

\[35\] Siru Ouyang, Wenhao Yu, Kaixin Ma, Zilin Xiao, Zhihan Zhang, Mengzhao Jia, Jiawei Han, Hongming Zhang, and Dong Yu. RepoGraph: Enhancing AI software engineering with repository-level code graph. In *International Conference on Learning Rep-* *resentations (ICLR)*, 2025.

**nanolize** Code with Agents

\[36\] Rangeet Pan, Ali Reza Ibrahimzada, Rahul Krishna, Divya Sankar, Lambert Pouguem Wassi, Michele Merler, Boris Sobolev, Raju Pavuluri, Saurabh Sinha, and Reyhaneh Jabbarvand. Lost in translation: A study of bugs introduced by large language models while translating code. In *Proceedings of the 46th* *IEEE/ACM International Conference on Software* *Engineering (ICSE)*, 2024.

\[37\] Zhiyuan Peng, Xin Yin, Pu Zhao, Fangkai Yang, Lu Wang, Ran Jia, Xu Chen, Qingwei Lin, Saravan Rajmohan, and Dongmei Zhang. RepoGenesis: Benchmarking end-to-end microservice generation from readme to repository. In *Proceedings of the* *64th Annual Meeting of the Association for Compu-* *tational Linguistics (Volume 1: Long Papers)*, pages 9161–9189. Association for Computational Linguistics, 2026.

\[38\] Chenxiong Qian, Hong Hu, Mansour Alharthi, Pak Ho Chung, Taesoo Kim, and Wenke Lee. RA- ZOR: A framework for post-deployment software debloating. In *USENIX Security Symposium*, 2019.

\[39\] Manish Shetty, Naman Jain, Adwait Godbole, Sanjit A. Seshia, and Koushik Sen. Syzygy: Dual codetest C to (safe) Rust translation using LLMs and dynamic analysis. *arXiv preprint arXiv:2412.14234*, 2024.

\[40\] Yuling Shi, Yichun Qian, Hongyu Zhang, Beijun Shen, and Xiaodong Gu. LongCodeZip: Compress In *40th* long context for code language models. *IEEE/ACM International Conference on Automated* *Software Engineering (ASE)*, pages 141–153, 2025.

\[41\] Alex Thillen, Niels Mündler, Veselin Raychev, and Martin Vechev. CodeTaste: Can LLMs generate In *Proceedings* human-level code refactorings? *of the 43rd International Conference on Machine* *Learning*, volume 306 of *Proceedings of Machine* *Learning Research*, pages 120544–120572. PMLR, 2026.

\[42\] Xingyao Wang, Boxuan Li, Yufan Song, Frank F. Xu, Xiangru Tang, Mingchen Zhuge, Jiayi Pan, Yueqi Song, Bowen Li, Jaskirat Singh, Hoang Tran, Fuqiang Li, Ren Ma, Mingzhang Zheng, Bill Qian, Daniel Shao, Niklas Muennighoff, Yizhe Zhang, Binyuan Hui, Junyang Lin, Robert Brennan, Hao Peng, Heng Ji, and Graham Neubig. OpenHands: An open platform for AI software developers as generalist agents. In *International Conference on Learning* *Representations (ICLR)*, 2025.

\[43\] Anjiang Wei, Jiannan Cao, Ran Li, Hongyu Chen, Yuhui Zhang, Ziheng Wang, Yuan Liu, Thiago S. F. X. Teixeira, Diyi Yang, Ke Wang, and Alex Aiken. EquiBench: Benchmarking large language models’

reasoning about program semantics via equivalence

checking. In *Proceedings of the 2025 Conference on*

*Empirical Methods in Natural Language Processing*

*(EMNLP)*, 2025.

\[44\] Yuxin Wu, Alexander Kirillov, Francisco Massa, Wan-Yen Lo, and Ross Girshick. `https://github`*.*com/ Detectron2. `facebookresearch/detectron2`, 2019.

\[45\] Chunqiu Steven Xia, Yinlin Deng, Soren Dunn, and Lingming Zhang. Demystifying LLM-based software engineering agents. *Proceedings of the ACM* *on Software Engineering*, 2(FSE):801–824, 2025.

\[46\] Yuan-An Xiao, Pengfei Gao, Chao Peng, and Yingfei Xiong. Reducing cost of LLM agents with trajectory *Proceedings of the ACM on Software* reduction. *Engineering*, 3(FSE), 2026.

\[47\] Aidan Z. H. Yang, Yoshiki Takashima, Brandon Paulsen, Josiah Dodds, and Daniel Kroening. VERT: Polyglot verified equivalent Rust transpilation with large language models. In *40th IEEE/ACM Interna-* *tional Conference on Automated Software Engineer-* *ing (ASE)*, pages 1453–1463. IEEE, 2025.

\[48\] John Yang, Carlos E. Jimenez, Alexander Wettig, Kilian Lieret, Shunyu Yao, Karthik Narasimhan, and Ofir Press. SWE-agent: Agent-computer interfaces enable automated software engineering. In *Advances* *in Neural Information Processing Systems (NeurIPS)*, 2024.

\[49\] Jenny Zhang, Shengran Hu, Cong Lu, Robert Lange, and Jeff Clune. Darwin Gödel Machine: Openended evolution of self-improving agents. In *Inter-* *national Conference on Learning Representations* *(ICLR)*, 2026.

\[50\] Qizheng Zhang, Changran Hu, Shubhangi Upasani, Boyuan Ma, Fenglu Hong, Vamsidhar Kamanuru, Jay Rainton, Chen Wu, Mengmeng Ji, Hanchen Li, Urmish Thakker, James Y. Zou, and Kunle Olukotun. Agentic context engineering: Evolving contexts for self-improving language models. In *Inter-* *national Conference on Learning Representations* *(ICLR)*, 2026.

\[51\] Wenting Zhao, Nan Jiang, Celine Lee, Justin T. Chiu, Claire Cardie, Matthias Gallé, and Alexander M. Rush. Commit0: Library generation from scratch. In *International Conference on Learning Representa-* *tions (ICLR)*, 2025.

\[52\] Ziqian Zhong, Aditi Raghunathan, and Nicholas Carlini. ImpossibleBench: Measuring LLMs’ propensity of exploiting test cases. In *International Conference* *on Learning Representations (ICLR)*, 2026.
