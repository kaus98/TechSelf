---
title: "Spec2Repo: Benchmarking Coding Agents on Software Generation from Behavioral Specifications"
source: "Hugging Face Daily & Monthly Papers"
source_id: "huggingface-papers"
category: "paper"
url: "https://arxiv.org/pdf/2612.13254"
author: ""
published: "2026"
fetched_at: "2026-12-17T10:17:40+00:00"
tags: []
---

# Spec2Repo: Benchmarking Coding Agents on Software Generation from Behavioral Specifications

_Original: https://arxiv.org/pdf/2612.13254_

**Chuan Xiao**∗†, **Zhengbo Jiao**∗†, **Yiming Cheng**∗, **Juanxi Tian**∗, **Weiwei Xu**∗, **Bingxiang He**∗, **Hongyu Xian**, **Zhikang Chen**, **Chenhang Cui**, **Rui Huang**, **Jiadong Hou**, **Zhiqian Li**, **Junming Liu**, **Tailai Chen**, **Yuxin Tang**, **Yanghao Zhou**, **Jiahao Ni**, **Yangfu Li**, **Yanhan Zhou**, **Chenyu Liu**, **Zijian Zhou**, **Kaijie Zhang**, **Weidong Tang**, **Xin Yan**, **Qinglong Wang**, **Tianle Pu**, **Lingxiao Jing**, **Bofan Zhu**, **Zifan Zhang**, **Tianyi Jiang**, **Baojie Wang**, **Haizhao Fan**, **Fushun Cui**, **Qinlei Xie**, **De Hua**, **Chenxu Zhang**, **Jianghan Shen**, **Haitian Li**, **Mingyu Luo**, **Shanyu Rong**, **Wanhua Li**‡, **Zhijiang Guo**‡, **Mouxiang Chen**‡, **Qi Wang**‡, **Jingyuan Zhang**‡, **Wei Wang**‡, **Bing** **Zhao**

Coding agents are increasingly expected to build software from scratch, working from a natural language description of the program and making every design decision themselves. A benchmark in this setting should leave the design to the agent and use unit tests to check the correctness of the code. Existing benchmarks for code generation at the repository level include the module layout or the function signature and types in the input document, or check the correctness of a submission against a reference solution. We introduce Spec2Repo to evaluate the ability of language models to generate code for a software repository across 150 tasks in five programming languages from a behavioral specification and an empty workspace. The test suite contains a total of 16,597 test cases to verify the correctness of a submission through the declared public interface alone, checking requirements individually and across components. Grouping the test cases into the 1,962 capabilities in the dataset, we measure model performance on the benchmark using the functional completion rate (FCR), the fraction of capabilities that pass all test cases. A large-scale evaluation of six frontier language models on Spec2Repo tests each model under two agent scaffolds. The best-performing model is able to solve 73.2% of the capabilities in the dataset and resolves only 8.7% of the problems. Our results show that models miss only one or two behaviors of a capability at the hand-offs between components, where in most cases the code for the requirement exists in the submission but is wrong. Agents check the correctness of the generated code using unit tests written from the same reading of the specification as the implementation, so they stop once they pass the unit tests and not when the generated code is correct.

**Correspondence:** frostlin2005@gmail.com, xiongdao@alibaba-inc.com

**Project Page:** `https://openenvision.github.io/Spec2Repo`

## 1 Introduction

Beyond modifying existing code, coding agents are increasingly expected to build software from scratch (Yang et al., 2024a; Wang et al., 2025; Anthropic, 2025; OpenAI, 2025). Their evaluation has grown in scope in the same way, from self-contained functions checked by unit tests (Chen et al., 2021; Austin et al., 2021), to issues resolved in open-source projects (Jimenez et al., 2023), and most recently to the task of generating complete repositories (Zhao et al., 2024; Ding et al., 2025; Chen et al., 2026; Yang et al., 2026a). Building a repository from scratch requires an agent to turn a natural language description of what a system must do into a working project while making every design decision on its own. Evaluating the ability of language models to solve this task has become an important problem for the field.

Prior work on evaluating code generation models on this task falls into two broad categories of benchmarks. In the first category, Commit0 (Zhao et al., 2024), NL2Repo-Bench (Ding et al., 2025), the Doc2Repo track of BeyondSWE (Chen et al., 2026), and Zero2Repo (Yang et al., 2026b) evaluate the ability of language

∗Core Contributors, †Project Leads, ‡Senior Advisors, Corresponding Author

## Coding Agent Environment

## Behavioral Specification

## spec.md

## read behavior

## Public API

load\_file(...) Inventory Amount Transaction

## Read

## Behavior (EARS)

## check

report an error, **shall** not raise an exception

When the ledger has a problem

**Task:** Build the library from behavior

## Inference

## Evaluation (behavior via the public API)

## Specification

=

Normal commit state updated

≠

Failed operation state unchanged

## Container: workspace

running

## write, run, test

\>\_ Terminal

$ sed -n 1,150p spec.md

## Build

$ cat \> beancount/loader.py

$ pytest tests/ -q

## feedback

## Container: evaluation

submission

Normal commit state updated

Failed operation **partial update**

**Spec2Repo grades a repository only by what its user-facing specification states.** *Inference.* The agent receives only **Figure 1** a behavioral specification, which declares the public API and states each required behavior the way a user would, as an EARS requirement that under a given condition the library *shall* give a given response. It builds the library in a workspace container, choosing every internal design decision itself. *Evaluation.* The submission is run in a separate container and checked through the public API alone, behavior by behavior against the specification, so implementations with different internal designs are graded alike.

models to generate code for a complete repository from a natural language description. In these datasets, however, the input document includes the module layout or the function signature and types for the unit tests in the test suite, so much of the internal design is fixed by the input. This setup does not match vibe coding in practice and cannot evaluate the ability of models to build software from scratch. The second category leaves the internal design open, while defining the desired behavior of the software from a reference solution. ProgramBench (Yang et al., 2026a), RepoZero (Zhang et al., 2026), and ICAE-Bench (Peng et al., 2026) check the correctness of a submission against the behavior of the target reference program, so the task is to reproduce an existing program. In E2E-SWE (Ding et al., 2026), tasks ask agents to reimplement public standards, so model performance on the task depends on how much of those standards appeared in the pre-training data. Both categories of benchmarks thus rely on a reference solution in the dataset, and in real-world vibe coding the user requirements come first before any implementation exists. To address this challenge, we need to check the correctness of the generated code against its requirements alone when those requirements allow many valid designs. Test cases that depend on the internal structure of the reference solution do not pass when a valid program uses a different design, and evaluating the quality of the generated code without unit tests is less precise and reproducible.

We introduce **Spec2Repo**, a new benchmark dataset for code generation that meets this challenge by letting the specification alone define the desired behavior of the software. All test cases in the benchmark check only the public behavior in the problem description, so an agent can pass the test cases without any internal design being disclosed in the input. For each problem in the dataset, the model receives only a natural language description of the program and an empty workspace. The specification reads like user documentation from the perspective of an external user to specify the desired behavior of the target program. It specifies the public interface, error semantics, and invariants of the software as EARS-style requirements (Mavin et al., 2009) without depending on the internal structure of the code. To build high-quality test cases for each problem, we construct a set of test cases using a five-stage pipeline that rewrites upstream unit tests to call only the declared public interface. Test cases generated from the reference solution are retained only when their expectations follow from a stated requirement. Static checks and human review then verify the

correctness of the mapping from each test case to the requirement it checks. We also run unit tests to verify that the reference solution passes all test cases, confirming that they are satisfiable, and that an interfaceonly stub fails all test cases, confirming that passing them requires the specified behavior. For well-known open-source projects, the specification departs from upstream behavior in a few places, so recalling source code from the training data does not suffice to pass the unit tests. Spec2Repo groups the test cases in the test suite by the capabilities in the specification and measures model performance on the benchmark using the *functional completion rate* (FCR), the fraction of capabilities that pass all test cases. For example, if a transaction module passes almost all normal-commit unit tests in the test suite yet leaves partial updates after a failed operation, the generated code fails to solve the transaction capability (Figure 1). The benchmark dataset contains 150 tasks in five programming languages, Python, TypeScript, Rust, Java, and Go, ranging from state machines to compilation pipelines in which multiple components in the source code share a data model. Its test suite contains a total of 16,597 test cases grouped into 1,962 capabilities, with atomic tests of individual requirements and integration tests of workflows that span several components.

We conduct a large-scale evaluation of six frontier language models on Spec2Repo, each under the minimal bash-only scaffold mini-swe-agent and a production CLI agent. Our experimental results show that all models are far from solving the benchmark (Figure 5). The best-performing model, Claude Opus 5 with mini-swe-agent, is able to solve 73.2% of the capabilities in the dataset and resolves only 8.7% of the tasks. We observe that models implement most of each capability and miss only one or two of its behaviors, where in about half of the failed capabilities only a single test case in the test suite fails. These failures concentrate at the hand-offs between components in the generated code. For integration test cases in the test suite labeled with the atomic unit tests they build on, 60.0% of failures occur when the submission passes all of those atomic test cases. When generating code for a problem in the dataset, the model implements each function in the source code against the section of the specification that defines it and misses what other sections require of the target program. In the vast majority of missed behaviors, the code for the requirement exists in the submission but is wrong, and the conditions left unhandled are mostly edge cases in the input. To understand why these errors in the generated code remain at submission, we analyze the trajectories of the models on the benchmark. We find that models rely on passing the unit tests they wrote to decide that the problem is considered solved, even though those test cases come from the same reading of the specification as the implementation. Their unit tests call the right public interfaces, but check the behavior of the generated code, so any requirement missed in the source code is also missing from the test cases. Agents therefore stop once the submission passes the unit tests they wrote, convinced that the task is complete even when the generated code is not correct.

We make three contributions.

- **Benchmark.** We introduce Spec2Repo to evaluate the ability of language models to build repositories across 150 tasks in five programming languages. In each task, the specification alone defines the desired behavior of the software, and the agent receives only that specification and an empty workspace. It contains a total of 16,597 hidden test cases to check the correctness of the generated code through the declared public interface alone, and each test case maps to a stated requirement. Grouping the test cases into the 1,962 capabilities in the dataset, we define the functional completion rate (FCR), the fraction of capabilities that pass all test cases.

- **Construction pipeline.** We construct the benchmark using a five-stage pipeline so that no task depends on the internal structure of the reference solution. Each specification describes only the desired behavior of the software through its public interface. In this pipeline, we rewrite upstream unit tests to call only the declared public interface, and we keep test cases generated from the reference solution only when their expectations follow from a stated requirement. We verify that the reference solution passes all test cases and that an interface-only stub fails all test cases, confirming that every test case is satisfiable and non-trivial. Organizing the specification by capability allows it to depart from upstream behavior on open-source projects, so recalling source code from the training data does not suffice.

- **Findings.** Across twelve model and agent configurations, our experimental results show that even the best-performing model is able to solve at most 73.2% of the capabilities in the dataset and resolves at most 8.7% of the tasks. Undelivered capabilities miss only one or two behaviors at the hand-offs between components, where in most cases the code for the requirement exists in the submission but is

wrong. Agents stop once they pass the unit tests they wrote from the same reading of the specification as the generated code, which cannot verify the correctness of requirements that reading missed.

## 2 Related Work

**Code generation benchmarks.** The unit of work has grown steadily over the past few years. Early benchmarks ask the model to generate a single function from a function signature and docstring (Chen et al., 2021; Austin et al., 2021) or to solve competitive programming problems (Hendrycks et al., 2021; Li et al., 2022), and later datasets extend evaluation to classes, library-heavy code, and problem sets designed to prevent training data contamination (Du et al., 2023; Lai et al., 2023; Zhuo et al., 2025; Jain et al., 2024). Repository-level benchmarks evaluate the ability of models to generate code inside an existing codebase requiring cross-file context (Liu et al., 2023b; Ding et al., 2023). SWE-bench (Jimenez et al., 2023) moved evaluation to GitHub issues from open-source projects, extended to visual and multilingual tasks (Yang et al., 2024b; Zan et al., 2025) to evaluate the ability of coding agents such as SWE-agent, OpenHands, AutoCodeRover, and Agentless (Yang et al., 2024a; Wang et al., 2025; Zhang et al., 2024; Xia et al., 2024). FEA-Bench and SWE-Dev (Li et al., 2025b; Du et al., 2025) task the model with adding features to an existing codebase, yet as the unit of work has grown, the internal structure of the code is still fixed in advance. In all of these tasks, the input source code or the function signature and class skeleton fixes the design, and in Spec2Repo the agent makes every design decision below the public interface to generate a program from a specification.

**Repository construction benchmarks.** Project-construction benchmarks provide less scaffolding in the input to the model: Commit0 (Zhao et al., 2024) supplies the module layout and the function signature, ProjectEval (Liu et al., 2025) ranges from skeletons to natural language descriptions (Ding et al., 2025; Chen et al., 2026), and other tasks start from specifications (Luo et al., 2025) or user requirements (Qian et al., 2024; Hong et al., 2024; Li et al., 2025a). Once the internal structure of the code is not fixed, most existing benchmarks for code generation check the correctness of the generated code against a reference solution in the dataset. NL2Repo-Bench and BeyondSWE (Ding et al., 2025; Chen et al., 2026) run the unit tests in the test set of the source project, where many test cases depend on the internal structure of the reference solution. ICAE-Bench (Peng et al., 2026) takes expected outputs from the reference solution, and ProgramBench (Yang et al., 2026a) together with RepoZero (Zhang et al., 2026) checks the correctness of a submission against the behavior of the target reference program. Zero2Repo (Yang et al., 2026b) fixes the public API in an interface contract, and E2E-SWE (Ding et al., 2026) tasks reimplement public standards using unit tests to verify the correctness of the code against a reference repository. Others evaluate the quality of the generated code without unit tests using LLM judges (Starace et al., 2025; Fu et al., 2026), and test-based benchmarks report the percentage of test cases that pass. Spec2Repo instead lets the specification alone define the desired behavior of the software. To check the correctness of the generated code, unit tests access the submission only through the declared public interface and credit a capability only when the submission passes all test cases (Appendix B).

**Specifications as test oracles.** Information hiding (Parnas, 1972) paired with design by contract (Meyer, 1992) and behavioral subtyping (Liskov and Wing, 1994) separates the desired behavior of the target program from its implementation, and black-box testing uses the specification alone to construct a set of test cases (Myers et al., 2011). The test oracle problem of determining the correct output for a given input (Weyuker, 1982; Barr et al., 2015) has resurfaced with large language models. Recent methods use pre-trained language models to translate natural language descriptions into postconditions (Endres et al., 2023) and GitHub issues into reproduction unit tests (Mündler et al., 2024), yet the generated test cases often check the behavior of the code, including its bugs (Konstantinou et al., 2024; Bodicoat et al., 2026). In existing benchmarks for code generation, the test cases in the test suite can drift from the specification in both directions. First, some test suites are too weak and fail to reject incorrect solutions on function-level problems in the dataset (Liu et al., 2023a; He et al., 2025) and SWE-bench tasks (Aleithan et al., 2024; Yu et al., 2025; Wang et al., 2026). Second, other test suites are too strict and reject valid solutions (OpenAI, 2024). The most recent audit of SWE-bench Verified (OpenAI, 2026) finds that, among the problems in the dataset examined, 35.5% have unit tests that enforce implementation details and 18.8% have unit tests that check behavior not given in the problem description. While these efforts repair unit tests after the dataset is constructed, Spec2Repo applies the black-box principle when building a set of test cases for each problem. For each problem in our test set, we keep a test case only when

**Figure 2 Components of a Spec2Repo task**, shown on a Go task. *Left.* The behavioral specification, a single Markdown document that, with an empty workspace, is all the agent receives. It opens with a product overview, then organizes the requirements into context (overview, non-goals, workflows), one section per capability, a contract that applies across capabilities (state model, errors, invariants), and a reference section declaring the public interface. The tests stay hidden from the agent. *Top right.* An excerpt of the declared public interface, the only symbols the tests may call. *Bottom right.* The test suite grouped by capability. Each row names a capability and the interface it exercises, and a capability counts as delivered only when all of its tests pass. An undelivered capability is expanded to show its requirement, the failing tests, and the cross-section invariant they check.

its expectation follows from a stated requirement. We also verify that the reference solution passes all test cases while an interface-only stub fails all of them, so passing the unit tests requires the specified behavior.

## 3 Spec2Repo

We introduce Spec2Repo to evaluate the ability of language models to generate code for a complete software library from a behavioral specification across 150 repository-level tasks in five programming languages. Given only a natural language description of the program and an empty workspace, the model is tasked with generating code for a complete repository that we evaluate by running unit tests to check the correctness of the submission. Every problem in the dataset is constructed to satisfy two principles. First, every test case in the test suite can be derived from the specification alone, and second, the specification describes only the public behavior of the target program while leaving the internal structure of the code to the agent.

### 3.1 Task Formulation

Each task in the dataset is packaged in the Harbor format (Harbor Framework Team, 2026) and consists of a natural language description and a set of test cases for the problem (Figure 2). First, the specification is a single Markdown document that reads like user documentation from the perspective of an external user to specify the behavior of the target program. It presents typical workflows, declares the function signature and types in the public interface, and groups the requirements into one section per capability, followed by the state model, error handling, and cross-view invariants. Each requirement in the specification is written in EARS style (Mavin et al., 2009) by pairing a triggering condition with the correct output for a given input

## 1 Project Sampling

## 2 Specification Writing

## Open-source Repository Selection Criteria

## • spec.md

## ×

## Candidates

## Public Interface (from spec)

complex

Python

Balance(...) Compute account balance

TypeScript

multi-component

load\_file(...) Load a journal file

Rust

multi-view

Java

offline-testable

Go ...

## Behavioral Rule

When a balance assertion fails, load\_file(...) shall return an error.

beancount

beancount/

reference implementation

src/

## balance error

tests/ ...

upstream tests

## 5 Task Release & Evaluation

## Harbor Task Format

**Spec2Repo Task Package**

python-beancount-ledger/

env

## spec.md

instruction.md task.toml

tests/

environment/

## Offline Evaluation

Dockerfile spec.md

## PASS

tests/

$ pytest test\_suite/

test.sh

## 3 Test Suite Construction

## Test Suite

## Track A

## Upstream-based Construction

Atomic & Integration Tests

upstream tests/

Public API Rewrite

test\_atomic.py

balance.check(...)

- balance.check(...) + load\_file(...)

load\_file(...) ...

test\_integration.py ...

...

## Track B

## Spec-driven Construction

Generate targeted test

## spec.md

reference behavior

test\_bad\_month.py

$ 2020-13-01 -\> load error ...

assert errors pytest.raises(...) ...

expected behavior and error cases

## load\_file error

## 4 Quality Control

**Solvability Check** (reference implementation)

## PASS

$ pytest test\_suite/

def load\_file(...): **Non-triviality Check** **FAIL** raise NotImplementedError

## Spec Alignment

spec.md Human review and revision.

test\_balance.py

## revise

**Construction pipeline of a Spec2Repo task**, illustrated on beancount. (1) *Project sampling.* Open-source repos- **Figure 3** itories in five languages are kept if they are complex, multi-component, multi-view, and testable offline, and the chosen project supplies a reference implementation and upstream tests. (2) *Specification writing.* The specification declares the public interface and states behavioral rules as EARS requirements. (3) *Test suite construction.* Track A rewrites upstream tests to call only the public API, and Track B generates targeted tests from the reference behavior and keeps those whose expectations follow from a stated requirement. Both yield atomic and integration tests. (4) *Quality control.* Every test must pass on the reference implementation (solvability), fail on an interface-only stub that implements no behavior (non-triviality), and trace to a stated requirement under human review (specification alignment), and a failed check returns the task to stage 2 or 3. (5) *Release.* The specification and hidden tests are packaged in the Harbor task format, and submissions are evaluated offline.

across normal, boundary, and error cases. Second, we use unit tests to verify the correctness of the generated code against the requirements in the specification. Every test case in the test suite maps to the capability whose requirement it checks and is marked as atomic when checking a single requirement or integration when checking workflows across components.

For each problem in the dataset, the agent receives only the specification and an empty workspace, and chooses the module layout, build configuration, and third-party dependencies on its own. Because we run the unit tests to check the correctness of the generated code through the declared public interface alone, two repositories with different internal designs receive the same score when both pass all test cases. To make the first principle verifiable, each test case in the test suite may call only symbols in the public interface and must map to a stated requirement, allowing us to construct a set of test cases without depending on the internal structure of the reference solution. We also verify that the reference solution passes all test cases and that an interface-only stub fails all of them, while human reviewers inspect each problem in the dataset during construction (Section 3.2).

### 3.2 Benchmark Construction and Quality Control

A usable task instance needs a specification complete enough to implement the library and a set of test cases that stays within that specification. We construct the set of test cases and specifications for Spec2Repo using a five-stage pipeline, as shown in Figure 3. In the first three stages, we select an open-source project from GitHub and construct its specification and test suite. In the fourth stage, we verify the correctness of every

test case against the conditions in Section 3.1, returning the task to an earlier stage whenever a check fails, and in the fifth stage we package and release the task.

**Candidate selection.** To select high-quality tasks from open-source projects on GitHub, we filter candidate repositories using strict quality criteria. Each selected repository contains several thousand lines of code and coordinates multiple components. It also exposes multiple public views over a shared data model, such as a command-line interface and a programmatic API, and provides a set of unit tests that runs offline. Multi-component projects ensure that the agent’s design decisions matter, and the unit tests in the repository provide a starting point for constructing the test suite. To ensure that agents solve each task from the specification alone and not by recalling source code from the training data, we exclude projects whose core behavior follows a standardized, widely known format.

**Specification writing.** In each specification, we write every requirement as a triggering condition paired with the desired behavior of the target program so that we can use unit tests to verify the correctness of the output. The specification defines the function signature and types along with public contracts and invariants, while leaving the internal structure of the code and helper functions to the agent.

**Test construction.** We construct a set of test cases for each problem across two tracks. In Track A, we start from the unit tests in the test set of the open-source project and remove test cases that access private state or non-public modules in the source code. We then rewrite the remaining unit tests to call only the declared public interface. In Track B, we use the reference solution to generate a set of test cases for capabilities that do not have unit tests in the upstream project. We keep a generated test case only when its expected output follows from a stated requirement in the specification. After constructing the test cases in both tracks, we map each test case in the test suite to the sections of the specification that it checks, where one section defines its capability. We also mark each test case as either atomic or integration and record the atomic unit tests that each integration test case uses.

**Specification over upstream.** In Spec2Repo, the specification alone defines the desired behavior of the software, and the capability serves as the basic unit in the dataset. Because large language models are pre-trained on publicly available source code from GitHub, they can recall upstream solutions seen in the pre-training data. Since each task instance is organized by capability, we defend against memorization by modifying the EARS requirements of a capability along with the unit tests associated with the task instance. For well-known open-source projects, the specification departs from the upstream behavior in a few places, written in the same way as any other requirement. We patch the reference solution so that it passes all test cases and verify that the original upstream library fails the unit tests that check these departures, ensuring that recalling source code from the training data does not suffice to pass the test cases (Appendix F).

**Solvability check.** To check the correctness of the test suite, we run every test case against the reference solution and return any test case that does not pass to test construction.

**Non-triviality check.** To verify that the test cases in the test suite are non-trivial, we execute all unit tests against an interface-only stub generated from the specification, and send any test case that passes on the stub back to test construction.

**Specification alignment.** We run static checks to reject any test case that calls a symbol not in the declared public interface or does not map to a section of the specification, and human reviewers inspect all 150 tasks to verify the correctness of the mapping. When a test case depends on behavior of the reference solution that was omitted from the specification, the task returns to specification writing, and when a test case checks unstated or implementation-specific behavior, it returns to test construction. A task is included in the benchmark only after it passes all checks, and we refer readers to Appendices C and D for additional details on these stages and checks.

### 3.3 Evaluation Protocol and Metrics

In our evaluation, we separate agent execution from test execution so that model performance on the benchmark depends only on the generated code and cannot exploit the evaluation harness. During execution, the agent works in a Docker container with the language toolchain installed and network access limited to the model API and a package registry. The agent must generate a program from the specification alone and is

## Metric Median Mean

Specification words 3,796 4,672.8 1,078 18,287 Specification lines 355.5 553.2 2,880 Tests 97.0 110.6 Atomic tests 45.5 60.2 Integration tests 43.0 49.2 Capabilities 12.5 13.1 Cross-view invariants 8.0 7.9

## Min Max

**Table 1** Summary statistics for the 150 Spec2Repo tasks across five programming languages (67 Python, 28 TypeScript, 24 Rust, 17 Java, and 14 Go).

forbidden from downloading, inspecting, or copying any existing source code. To evaluate the correctness of the generated code, we fetch the third-party dependencies declared by the submission from public registries, build the repository in a fresh container with no network access, and run the unit tests in the test suite. The agent never sees the test cases or the reference solution. If the generated code fails to build or omits symbols from the public interface, or if it depends on the target library itself or hangs when running unit tests, it fails to pass any test cases in the test suite.

Evaluating code generation models with raw upstream unit tests and reporting only the overall fraction of passing test cases separates strong submissions from weak ones poorly at both ends. At the low end, a large fraction of upstream tests are simple checks that almost any plausible program passes, which inflates model performance on the task for weak submissions. At the high end, some upstream unit tests depend on the internal structure of the reference solution that an independent program rarely matches, so even the best-performing models remain below an artificial ceiling. Spec2Repo removes this ceiling by construction, because we verify that the reference solution passes all test cases and that every test case calls only the declared public interface.

For each test case in the test suite, the unit test checks a required behavior stated in the specification, and a capability combines several behaviors into one feature that a user of the software relies on. Because a feature works for a user only when all of its behaviors work, Spec2Repo credits a capability in the dataset only when the generated code passes all test cases for that capability, and partial pass rates earn no credit. This applies the all-tests rule from function-level and issue-level benchmarks to the smallest unit that a user relies on, while requiring a submission to pass every test case across an entire repository at once would credit almost no run. Our primary metric to measure model performance on the benchmark is the functional completion rate (FCR), defined as the percentage of capabilities in the specification that pass all test cases. Let P be a submitted repository, T the set of test cases for the task, and C the set of capabilities in the specification. For each test case t ∈T, we execute the generated code of P to check the correctness of the output and record a binary result r(t, P) ∈{0, 1}, where each test case maps to a capability c(t) ∈C. Using Tc = {t ∈T : c(t) = c} to denote the set of test cases for capability c, we compute the functional completion rate of the submission P on the benchmark as

![Equation 1](assets/spec2repo-benchmarking-coding-agents-on-software-generation-from-behavioral-spec-5ba670f6/eq-01.png)

FCR

We also report the test pass rate, defined as the percentage of test cases that pass, and whether the task is considered solved, which requires the submission to pass all test cases,

![Equation 2](assets/spec2repo-benchmarking-coding-agents-on-software-generation-from-behavioral-spec-5ba670f6/eq-02.png)

Pass

### 3.4 Dataset Statistics

Res

Figure 4 shows the distribution of the 150 tasks in the dataset across Python, TypeScript, Rust, Java, and Go, from domain-specific libraries and state machines to compilation pipelines and database query or eventsourcing engines. The summary statistics of the dataset are shown in Table 1. Across all tasks, the test suite

(a) Domain (inner ring) and language (outer ring)

(b) Tests per task

Domain

Developer tooling (30) Languages & parsing (18) Networking & services (18) Workflows & state (17) Documents & text (17) Storage & caching (15) Data & schemas (15) Version control & artifacts (13) Configuration (7)

20

7 **13**

100 200 300 Tests

**30**

**15**

**150**

tasks

**15**

(e) Specification length

Language

**17**

Python (67) TypeScript (28) Rust (24) Java (17) Go (14)

1K 2K 5K 10K 20K Words (log scale)

(c) Capabilities per task

(d) Test type

**16,597** tests

10

atomic 54% integration 44%

5 10 15 20 25 Capabilities

(f) Tests per capability

(g) Cross-view invariants

Invariants per task

Tests (last bin: 30+)

**Figure 4 Distribution of the 150 Spec2Repo tasks.** (a) Application domain (inner ring, with task counts) and implementation language (outer ring). (b)–(g) Per-task distributions of the number of tests, the number of capabilities, the test type over all tests (atomic tests check a single requirement, integration tests a workflow across components), specification length in words, tests per capability, and cross-view invariants, the properties that must agree across the library’s public views, such as its CLI and its programmatic API.

## Language Tasks Words

Python 2,846 TypeScript 3,838 246.5 Rust 9,547 1,331 11.5 Java 4,471 Go 3,683

All 3,796 355.5 12.5

## Lines Tests Capab. CVI

**Table 2** Per-language breakdown of Spec2Repo. All columns except Tasks report per-task medians of specification words and lines, tests, capabilities, and cross-view invariants (CVI).

contains a total of 16,597 test cases and the specifications contain 700,921 words across 1,962 capabilities, with per-task medians of 97 test cases, 3,796 words, and 12.5 capabilities. To solve a typical task in the dataset, the agent needs to translate several thousand words of natural language descriptions into a working repository. Because the open-source projects in our dataset coordinate multiple components and expose multiple public views over shared state, a large fraction of the requirements in the specifications span multiple components. As a result, integration test cases are nearly as common as atomic test cases in the test suite, with medians of 43 and 45.5 test cases per task. These public views also give rise to cross-view invariants requiring interfaces such as a command-line tool and a programmatic API to report the same state, with a median of eight such invariants per task. The results of breaking these dataset statistics down for each programming language are listed in Table 2.

## 4 Experiments and Results

### 4.1 Experimental Setup

In our experiments, we evaluate the performance of code generation models across all problems in the dataset using six frontier language models with high reasoning effort: Qwen 3.8 Max, Kimi K3, DeepSeek V4 Pro, GLM 5.3, Claude Opus 5, and GPT 5.6 Sol. Each model is evaluated under both the minimal bash-only agent mini-swe-agent v2.4.6 and a production CLI agent, Claude Code or Codex for GPT 5.6 Sol, equipped with file search, code editing, and sub-process execution. For each task in the dataset, every run executes As described in Section 3.3, we measure in a fresh Docker container with an 8-hour wall-clock budget. model performance on the benchmark using FCR as our primary metric alongside the test pass rate and the

## Python Java Rust

**TypeScript** **Go** **Model** **#(Alm.) Res.** **Overall** **FCR** **FCR** **FCR** **FCR** **FCR**

## mini-swe-agent

Claude Opus 5 **80.4** **70.9** **72.5** 61.1 **66.8** **(41) / 13** **73.2**

GPT 5.6 Sol 71.9 69.0 62.2 **61.6** 56.4 (25) / 11 66.6

Qwen 3.8 Max 63.8 54.6 58.8 57.3 52.9 (12) / 6 59.7

Kimi K3 56.1 53.8 51.3 53.1 54.0 (14) / 4 54.3

DeepSeek V4 Pro 54.0 46.6 40.7 50.2 43.8 (10) / 5 49.4

GLM 5.3 50.2 53.8 42.5 40.8 41.5 (9) / 6 46.8

## CLI Agent

Claude Opus 5 **78.9** 69.2 **64.2** **67.7** **64.5** **(35) / 13** **72.0**

GPT 5.6 Sol† 70.5 **73.1** 60.6 63.5 49.8 (25) / 12 66.0

Qwen 3.8 Max 58.2 55.8 64.0 49.1 46.8 (14) / 6 56.1

Kimi K3 64.3 63.7 57.9 63.9 52.5 (17) / 7 62.0

DeepSeek V4 Pro 45.0 49.0 45.8 49.1 41.5 (8) / 5 46.0

GLM 5.3 52.1 56.0 56.9 49.6 41.4 (9) / 4 51.8

**Table 3** Main results on Spec2Repo: FCR (%) per language (67 Python, 17 Java, 24 Rust, 28 TypeScript, and 14 Go tasks) and over all 150 tasks. Six models run under mini-swe-agent and under a CLI agent, which is Claude Code unless marked†(Codex). In the #(Alm.) Res. column, the number in parentheses counts almost-resolved tasks (at most one capability undelivered) and the number after it counts resolved tasks. Within each scaffold, **bold** marks the best result and underline the second best.

percentage of problems solved, and we also count almost-resolved tasks, defined as tasks with at most one undelivered capability. The results of our experiments are summarized in Table 3.

### 4.2 Overall Performance on Spec2Repo

**How close are current agents to delivering a full specification?** Our experiments show that all models are far from solving the benchmark. Even the best-performing model configuration, Claude Opus 5 with mini-swe-agent, is able to deliver 73.2% of the capabilities in the dataset and resolves only 13 tasks, while 118 of the 150 tasks are not solved by any configuration. Among open-weight models, the best performance on the benchmark is achieved by Kimi K3 with Claude Code at 62.0% FCR. We also find that model performance on the task changes by at most 7.7 percentage points across the two agent scaffolds, where the largest improvements come from fewer submissions that score zero. Current coding agents are therefore able to solve a large fraction of the capabilities in a specification, yet rarely resolve the complete repository.

Breaking model performance down for each programming language shows where the generated code fails. Across the benchmark, FCR drops from 62.1% on Python tasks to 51.0% on Go tasks. In Java and Rust, roughly one submission in eight fails to pass any test cases in the test suite, primarily because a function signature in the generated code departs from the specification and prevents the unit tests from compiling. On Go tasks, the generated code almost always compiles, yet passes the lowest fraction of test cases among all five programming languages at 80.0%, so its capabilities fail due to incorrect runtime behavior. For statically typed languages such as Java and Rust, generating code whose public interface matches the problem specification is by itself a major part of the problem.

### 4.3 Most Tests Pass, but Capabilities Fail

**Why do most tests pass while capabilities fail?** We find that models leave capabilities in the dataset nearly complete, even though a user of the software relies on each capability working as a whole. We observe that undelivered capabilities in our experiments tend to have only one or two failing test cases in the test suite, and roughly half of them fail on a single test case (Figure 6a). For each problem in the dataset, a capability is checked by an average of eight unit tests in the test suite, where each test case checks a required behavior

## Test pass rate FCR

## DeepSeek

**Qwen** **3.8 Max**

## Kimi

## GLM

**GPT** **5.6 Sol**

## Claude

**Opus 5**

**K3**

**5.3**

**V4 Pro**

## mini-swe-agent

## Resolved tasks

## DeepSeek

**Qwen** **3.8 Max**

## Kimi

## GLM

**GPT** **5.6 Sol**

## Claude

**Opus 5**

**K3**

**5.3**

**V4 Pro**

## CLI agent

**Figure 5 Passing tests is not delivering software.** For six models, each run under the minimal scaffold mini-swe-agent and a production CLI agent, the bars report test pass rate (share of individual tests passed), functional completion rate (FCR, share of specified capabilities whose tests all pass), and resolved tasks (tasks with every capability delivered). Every configuration passes most tests, yet FCR trails test pass rate by 19 to 32 points and no configuration resolves more than 8.7% of tasks.

(a) Failing tests per lost capability

(b) Lost capabilities, runs passing ≥95%

1 2 3–4 ≥5

0 1 2 ≥3

Claude Opus 5

Claude Opus 5

GPT 5.6 Sol

GPT 5.6 Sol

Qwen 3.8 Max

Qwen 3.8 Max

Kimi K3

Kimi K3

DeepSeek V4 Pro

DeepSeek V4 Pro

GLM 5.3

GLM 5.3

Lost capabilities (%)

(c) Failing integration tests

atomic tests pass an atomic test fails

Claude Opus 5

GPT 5.6 Sol

Qwen 3.8 Max

Kimi K3

DeepSeek V4 Pro

GLM 5.3

Runs (%)

Integration failures (%)

**Capabilities are lost to one or two failing behaviors.** A capability is lost in a run when any of its tests fails, **Figure 6** with each row pooling one model’s runs across both scaffolds. (a) Number of failing tests in each lost capability.

(b) Number of capabilities lost by runs passing at least 95% of the benchmark’s tests. (c) Failing integration tests (checking multi-component workflows) split by whether the atomic tests of the chained parts all pass. In most failures every individual part works, so the error lies in the hand-off between parts.

stated in the specification that a user relies on together with the others. Because a user who hits a missed behavior in the specification encounters a broken feature, a small number of failing test cases breaks several features at once. Among the 611 runs that pass at least 95% of the test cases in the test suite, 84.9% still leave at least one capability undelivered (Figure 6b). For instance, on the Go task alertmanager, the generated code from Claude Opus 5 with Claude Code passes 69 of the 72 test cases, with one failing test case in each of the three capabilities on an output of the target program that a user would act upon. Specifically, a matcher whose value needs escaping stops matching after being printed and parsed back, and comparing two delivery receipts fails to produce the correct output on a changed delivery error. On the third capability in the specification, the generated code fails to check the correctness of a delivery receipt that names an alert group no route produced, so the model fails to solve any of the three capabilities. Because the specification divides the software into those three features and a user relies on each feature as a whole, the test pass rate counts the unit tests that pass at 95.8%, and FCR counts features that pass all test cases at 0%.

**Where do capabilities fail?** We find that capabilities fail at the hand-offs between components in the generated code. Across the benchmark, integration test cases make up 44.5% of all test cases in the test suite yet account for 52.1% of the failures in capabilities that miss one or two test cases. They also pass less often than atomic tests for all models on the benchmark, at 87.1% compared to 91.5%. Among the multi-component

tests in the test suite labeled with the atomic unit tests they build on, 60.0% of failures occur when the submission passes all of those atomic tests (Figure 6c). This shows that the model is able to generate code for each part on its own and only the hand-off between parts fails. We observe that the agent misses these behaviors because it reads the specification one section at a time and implements each operation against the section that defines it. When the submission passes the underlying atomic test cases, integration test cases whose requirements span multiple sections of the specification fail 8.0% of the time, compared to 5.7% within a single section. On the Python task agate, for example, the generated code from Claude Opus 5 with mini-swe-agent implements the desired behavior of the aggregation section, producing one row per group with its key and aggregate columns. It also returns the correct outputs on a join–group–sum workflow, yet omits the row names that the state-model section of the specification requires on every grouped table. We also find that agents rarely write unit tests to check these hand-offs on their own: only 18.3% of the unit tests written by the models combine interfaces from two or more capabilities, compared to 36.1% of the integration test cases in the test suite. Because the model generates code and unit tests to verify the correctness of each section one at a time, it satisfies each local requirement in the specification while missing the behaviors that connect one section to another.

### 4.4 How Missed Capabilities Fail

**Is the code missing or wrong?** In the vast majority of failed capabilities, the code for the requirement exists in the submission but is wrong. To analyze the types of errors in the generated code, we sample 1,000 of the 8,114 undelivered capabilities from our runs along with one failing test case in the test suite for each capability. For each problem in the dataset, we map that test case to the requirement in the specification and to the lines of code in the submission, and we run the unit tests whenever reading the source code alone does not make the cause of the error clear (Appendix H). Across the 948 failures in our sample attributable to the generated code, we observe that 71.5% contain source code for the requirement that fails to produce the correct output for a given input, leaves inconsistent state in the data model, raises the wrong error, or crashes. In the remaining problems in the dataset, we find that 22.7% have no source code in the submission to check the correctness of the input condition, and in 5.8% the public interface called by the unit test is missing from the generated code.

**What do agents leave unhandled?** We observe that models leave edge cases unhandled far more often than normal behaviors in the specification. In our sample of failures, invalid inputs and error conditions together with boundary values make up 30.0% of all failures in the test suite, yet they account for 41.4% of the problems where no source code in the submission handles the condition. For these edge-case requirements in the specification, 31.3% of failures occur because the generated code never checks the correctness of the input condition at all. By comparison, missing checks account for only 8.0% of failures for consistency across views and 3.3% for output formatting, where even the less capable models almost always write code for the requirement that produces incorrect outputs. At the component hand-offs analyzed in Section 4.3, we find that the code for the requirement exists in the submission but is wrong in 67.6% of failed integration test cases in the test suite. For these multi-component failures, the failing requirement in the specification involves state carried across operations or agreement between public views at 35.3% compared to 16.7% for atomic unit tests.

### 4.5 Agents Stop When Their Own Tests Pass

To evaluate the behavior of the models before submission, we analyze the execution transcripts of all 1,800 runs on the benchmark. The results are shown in Table 4, which reports the median number of steps and test commands per run. Here, a step is one model turn that calls a tool, and a test command is a call that runs the unit tests written by the agent with pytest, npm test/vitest/jest, cargo test, mvn test, or go test. Figure 7 shows the distribution of tool calls for all models on the benchmark.

The errors analyzed in Sections 4.3 and 4.4 remain in the generated code at submission because agents rely on passing the unit tests they wrote as evidence that the problem is considered solved. In our experiments across all 1,800 runs, 1,771 runs end with the agent submitting on its own, and in 79.2% of runs the submission passes all test cases in its own unit tests on the last test execution before submission (Figure 8a). Even so, those runs deliver no more of the capabilities in

## Why do agents submit incomplete repositories?

## mini-swe-agent CLI Agent

## Model

## Steps Out (K) Tests

Claude Opus 5 63.5

28† GPT 5.6 Sol

Qwen 3.8 Max

Kimi K3 12.5 79.5

DeepSeek V4 Pro 142.5 12.5 97.5

GLM 5.3

## Steps Out (K) Tests

Per-run medians of trajectory statistics. Steps counts tool-calling turns, Out (K) gives output tokens in **Table 4** thousands, and Tests counts test-runner commands.†Codex.

Read specification Explore files Edit implementation Edit tests Run tests Build or run ad hoc Other

N=10,002

N=12,321

N=5,176

N=5,427

N=21,114

N=20,579

mini

CLI

mini

CLI

mini

CLI

N=10,027

N=15,094

N=21,168

N=15,527

N=14,595

N=16,360

mini

CLI

mini

CLI

mini

CLI

Claude Opus 5 GPT 5.6 Sol Qwen 3.8 Max Kimi K3 DeepSeek V4 Pro GLM 5.3

Each pair of bars shows one model under mini-swe-agent and the CLI **Figure 7** **How agents spend their tool calls.** agent, giving the share of tool calls per category averaged over the 150 runs, with total call count N shown above. Tool calls are grouped by tool name and command text into reading the specification, exploring other files, editing implementation or test files (by file path), running the language test runner, building or running code ad hoc, and other calls (setup, planning, and submission). A call that both writes a test file and runs tests counts in both categories.

the dataset than the average run, where model performance on the benchmark reaches a mean FCR of 60% compared to 59% across all runs. This suggests that passing the unit tests written by the model says very little about how much of the problem specification the generated code actually delivers.

**Do the agents’ own tests detect these failures?** No, because the same reading of the specification determines both the source code that the model generates and the unit tests that it writes. The behaviors that an agent misses are rarely unsolvable. In capabilities that miss one or two test cases, a failing test case in the test suite is passed on average by half of the other model configurations on the same problem, and by none of them in only 9.6% of cases. This shows that which behaviors fail depends on how the model reads the specification. Because the agent’s own unit tests come from that same reading of the specification, they call into 71.7% of the undelivered capabilities and 70.0% of the delivered ones, checking the behavior of the generated code. In our sample of single-test failures in the test suite, we check whether the unit tests written by the model verify the correctness of the failing requirement, and we find that they do so in 31.5% of cases. In two thirds of those problems in the dataset, the unit test checks for the same wrong output as the generated code (Appendix H). On the alertmanager task from Section 4.3, the agent runs its own unit tests before submitting and passes all test cases, yet its tests check only receipts with different receiver names and printable matchers, missing all three behaviors that failed. When the model misreads a requirement in the specification, the same error appears in both the source code and the unit tests, and any requirement that the model overlooks is missing from the test cases as well.

(a) The same runs, judged three ways own tests pass at submission ≥95% of benchmark tests pass resolved

Claude Opus 5

GPT 5.6 Sol

Qwen 3.8 Max

Kimi K3

DeepSeek V4 Pro

GLM 5.3

Runs (%)

(b) Work after the agent's own tests first pass

median run middle half of runs

Claude Opus 5

GPT 5.6 Sol

Qwen 3.8 Max

Kimi K3

DeepSeek V4 Pro

GLM 5.3

Share of the run's commands (%)

**Figure 8 Agents are convinced long before they are correct.** Each row pools one model’s runs across both scaffolds. (a) The same runs judged three ways: the share whose own agent-written tests all pass in the final test run before submission, the share passing at least 95% of Spec2Repo’s hidden tests, and the share resolving the task. The connecting line marks the gap between what an agent’s own tests report and what it delivers. (b) Among runs whose own tests all pass at some point, the share of commands issued after that first full pass. Each dot marks the median run and the line spans the middle half of runs.

mini-swe-agent CLI agent

Claude Opus 5

GPT 5.6 Sol

Qwen 3.8 Max

0.5 (a) API cost per run (USD, log scale)

0.5 (b) Tokens per run (millions, log scale)

Kimi K3

DeepSeek V4 Pro

GLM 5.3

(c) API calls per run

**Figure 9 Spending more does not deliver more.** Each marker represents one configuration, with its logo showing the model and its frame the scaffold. The vertical axis shows FCR across the 150 tasks, and the horizontal axes show per-run medians of (a) API cost at list price with caching, (b) input and output tokens, and (c) API calls.

### 4.6 Efficiency of Agent Runs

**Does more effort help?** We find that taking more steps or running more unit tests does not improve model performance on the task when agents spend the extra effort re-testing the same reading of the specification. Within each model configuration, runs that take more steps than the median achieve a higher FCR on the benchmark in only 2 of the 12 configurations, and runs that execute more test commands achieve higher performance on the benchmark in only 3 of the 12 configurations (Table 4). In runs where the agent passes all test cases in its own unit tests at some point, nearly half of all tool commands are executed after that first full pass (Figure 8b). Most of these runs continue writing unit tests to check the correctness of the generated code and fixing the errors that those unit tests expose, yet they achieve no higher FCR than runs whose unit tests never fail again after the first pass, at 59% compared to 62% FCR. Because those extra steps only run unit tests that come from the same reading of the specification as the source code, the unit tests pass without checking for requirements that reading missed.

Across model configurations as well, our experimental results show that spending more money or tokens does not improve the performance of the model on the benchmark (Figure 9). The best-performing model, Claude Opus 5 with mini-swe-agent, is able to solve 73.2% of the capabilities in the dataset at a median API cost of $11.20 per run. By comparison, GPT 5.6 Sol under the same scaffold achieves 66.6% FCR for $1.08 per run, less than a tenth of the cost, and Qwen 3.8 Max spends more than either model at $13.02 per run while achieving 59.7% FCR. The total number of tokens and API calls shows the same pattern for all models on the benchmark: under mini-swe-agent, Qwen 3.8 Max and DeepSeek V4 Pro process 39 and 25 times as

many tokens per run as GPT 5.6 Sol. In addition, DeepSeek V4 Pro makes 143 API calls compared to 25 for GPT 5.6 Sol, yet both models achieve lower model performance on the benchmark. Within each individual configuration as well, costlier runs are not able to solve more of the problems in the dataset.

## 5 Conclusion

We introduced **Spec2Repo** to evaluate the ability of language models to build complete software repositories when the problem specification alone defines the desired behavior of the software. In our benchmark, the test cases in the test set check the correctness of the generated code through the declared public interface alone. Each test case maps to a stated requirement, and model performance on the task is measured for each capability. Our experiments show that even the best-performing model passes 91.9% of the unit tests in the test suite yet is able to solve only 73.2% of the capabilities in the dataset and resolves 8.7% of the problems. We observe that failed capabilities miss only one or two behaviors at the hand-offs between components, where in most cases the code for the requirement exists in the submission but is wrong. We also find that models stop once they pass the unit tests they wrote from the same reading of the specification as the generated code. Checking the correctness of the generated code must therefore rely on the problem specification independently of the model’s implementation. We hope that Spec2Repo serves as a useful benchmark to measure progress toward coding agents that stop when the generated code is correct, and not merely when they are convinced.

## References

Reem Aleithan, Haoran Xue, Mohammad Mahdi Mohajer, Elijah Nnorom, Gias Uddin, and Song Wang. SWE-Bench+: Enhanced coding benchmark for LLMs. *arXiv preprint arXiv:2410.06992*, 2024.

Anthropic. Claude code. `https://www.anthropic.com/claude-code`, 2025.

Jacob Austin, Augustus Odena, Maxwell Nye, Maarten Bosma, Henryk Michalewski, David Dohan, et al. Program synthesis with large language models. *arXiv preprint arXiv:2108.07732*, 2021.

Adam Bodicoat, Gunel Jahangirova, and Valerio Terragni. Understanding LLM-driven test oracle generation. *arXiv* *preprint arXiv:2601.05542*, 2026.

Guoxin Chen, Fanzhe Meng, Jiale Zhao, Minghao Li, Daixuan Cheng, Huatong Song, et al. BeyondSWE: Can current code agent survive beyond single-repo bug fixing? *arXiv preprint arXiv:2603.03194*, 2026.

Mark Chen, Jerry Tworek, Heewoo Jun, Qiming Yuan, Henrique Ponde de Oliveira Pinto, Jared Kaplan, et al. Evaluating large language models trained on code. *arXiv preprint arXiv:2107.03374*, 2021.

Hantian Ding, Chloe Bi, Jiacheng Zhu, John Yang, Matt Deitke, Pengcheng Yin, Zijian Wang, and Rui Hou. E2E- SWE: Benchmarking LLMs on building working codebases from scratch. *arXiv preprint arXiv:2609.38335*, 2026.

Jingzhe Ding, Shengda Long, Changxin Pu, Huan Zhou, Hongwan Gao, Xiang Gao, et al. NL2Repo-Bench: Towards long-horizon repository generation evaluation of coding agents. *arXiv preprint arXiv:2512.12730*, 2025.

Yangruibo Ding, Zijian Wang, Wasi Uddin Ahmad, Hantian Ding, Ming Tan, Nihal Jain, et al. CrossCodeEval: A diverse and multilingual benchmark for cross-file code completion. In *Advances in Neural Information Processing* *Systems (NeurIPS) Datasets and Benchmarks Track*, 2023.

Xueying Du, Mingwei Liu, Kaixin Wang, Hanlin Wang, Junwei Liu, Yixuan Chen, et al. ClassEval: A manually-crafted benchmark for evaluating LLMs on class-level code generation. *arXiv preprint arXiv:2308.01861*, 2023.

Yaxin Du, Yuzhu Cai, Yifan Zhou, Cheng Wang, Yu Qian, Xianghe Pang, et al. SWE-Dev: Evaluating and training autonomous feature-driven software development. *arXiv preprint arXiv:2505.16975*, 2025.

Madeline Endres, Sarah Fakhoury, Saikat Chakraborty, and Shuvendu K. Lahiri. Can large language models transform natural language intent into formal method postconditions? *arXiv preprint arXiv:2310.01831*, 2023.

Lingyue Fu, Bolun Zhang, Hao Guan, Yaoming Zhu, Lin Qiu, Weiwen Liu, et al. Automatically benchmarking LLM code agents through agent-driven annotation and evaluation. In *Proceedings of the 25th International Conference*

*on Autonomous Agents and Multiagent Systems (AAMAS)*, 2026.

Harbor Framework Team. Harbor: A framework for evaluating and optimizing agents and models in container environments. `https://github.com/harbor-framework/harbor`, 2026.

Zhongmou He, Yee Man Choi, Kexun Zhang, Jiabao Ji, Junting Zhou, Dejia Xu, et al. HardTests: Synthesizing high-quality test cases for LLM coding. *arXiv preprint arXiv:2505.24098*, 2025.

Dan Hendrycks, Steven Basart, Saurav Kadavath, Mantas Mazeika, Akul Arora, Ethan Guo, et al. Measuring coding challenge competence with APPS. In *Advances in Neural Information Processing Systems (NeurIPS)*, 2021.

Sirui Hong, Mingchen Zhuge, Jonathan Chen, Xiawu Zheng, Yuheng Cheng, Jinlin Wang, et al. MetaGPT: Meta programming for a multi-agent collaborative framework. In *International Conference on Learning Representations* *(ICLR)*, 2024.

Naman Jain, King Han, Alex Gu, Wen-Ding Li, Fanjia Yan, Tianjun Zhang, et al. LiveCodeBench: Holistic and contamination free evaluation of large language models for code. *arXiv preprint arXiv:2403.07974*, 2024.

Carlos E. Jimenez, John Yang, Alexander Wettig, Shunyu Yao, Kexin Pei, Ofir Press, and Karthik Narasimhan. SWE-bench: Can language models resolve real-world GitHub issues? *arXiv preprint arXiv:2310.06770*, 2023.

Michael Konstantinou, Renzo Degiovanni, and Mike Papadakis. Do LLMs generate test oracles that capture the actual or the expected program behaviour? *arXiv preprint arXiv:2410.21136*, 2024.

Yuhang Lai, Chengxi Li, Yiming Wang, Tianyi Zhang, Ruiqi Zhong, Luke Zettlemoyer, et al. DS-1000: A natural and reliable benchmark for data science code generation. In *Proceedings of the 40th International Conference on* *Machine Learning (ICML)*, 2023.

Bowen Li, Wenhan Wu, Ziwei Tang, Lin Shi, John Yang, Jinyang Li, et al. Prompting large language models to tackle the full software development lifecycle: A case study. In *Proceedings of the 31st International Conference on* *Computational Linguistics (COLING)*, pages 7511–7531, 2025a.

Wei Li, Xin Zhang, Zhongxin Guo, Shaoguang Mao, Wen Luo, Guangyue Peng, et al. FEA-Bench: A benchmark for evaluating repository-level code generation for feature implementation. In *Proceedings of the 63rd Annual Meeting* *of the Association for Computational Linguistics (ACL)*, pages 17160–17176, 2025b.

Yujia Li, David Choi, Junyoung Chung, Nate Kushman, Julian Schrittwieser, Rémi Leblond, et al. Competition-level code generation with AlphaCode. *Science*, 378(6624):1092–1097, 2022.

Jiawei Liu, Chunqiu Steven Xia, Yuyao Wang, and Lingming Zhang. Is your code generated by ChatGPT really correct? Rigorous evaluation of large language models for code generation. In *Advances in Neural Information* *Processing Systems (NeurIPS)*, 2023a.

Kaiyuan Liu, Youcheng Pan, Yang Xiang, Daojing He, Jing Li, Yexing Du, et al. ProjectEval: A benchmark for programming agents automated evaluation on project-level code generation. *arXiv preprint arXiv:2503.07010*, 2025.

Tianyang Liu, Canwen Xu, and Julian McAuley. RepoBench: Benchmarking repository-level code auto-completion systems. *arXiv preprint arXiv:2306.03091*, 2023b.

Jane Luo, Xin Zhang, Steven Liu, Jie Wu, Jianfeng Liu, Yiming Huang, et al. RPG: A repository planning graph for unified and scalable codebase generation. *arXiv preprint arXiv:2509.16198*, 2025.

Niels Mündler, Mark Niklas Müller, Jingxuan He, and Martin Vechev. SWT-Bench: Testing and validating real-world bug-fixes with code agents. *arXiv preprint arXiv:2406.12952*, 2024.

OpenAI. Introducing SWE-bench Verified. `https://openai.com/index/introducing-swe-bench-verified/`, 2024. Blog post.

OpenAI. Codex. `https://openai.com/codex`, 2025.

OpenAI. Why SWE-bench Verified no longer measures frontier coding capabilities. `https://openai.com/index/` why-we-no-longer-evaluate-swe-bench-verified/, 2026. Blog post.

Zhongyuan Peng, Dan Huang, Chuyu Zhang, Caijun Xu, Changyi Xiao, Shibo Hong, et al. ICAE-Bench: Evaluating coding agents as interactive project builders. *arXiv preprint arXiv:2607.21217*, 2026.

Chen Qian, Wei Liu, Hongzhang Liu, Nuo Chen, Yufan Dang, Jiahao Li, et al. ChatDev: Communicative agents for software development. In *Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics* *(ACL)*, pages 15174–15186, 2024.

Giulio Starace, Oliver Jaffe, Dane Sherburn, James Aung, Jun Shern Chan, Leon Maksin, et al. PaperBench: Evaluating AI’s ability to replicate AI research. *arXiv preprint arXiv:2504.01848*, 2025.

Xingyao Wang, Boxuan Li, Yufan Song, Frank F. Xu, Xiangru Tang, Mingchen Zhuge, et al. OpenHands: An open platform for AI software developers as generalist agents. In *International Conference on Learning Representations*, 2025.

Chunqiu Steven Xia, Yinlin Deng, Soren Dunn, and Lingming Zhang. Agentless: Demystifying LLM-based software engineering agents. *arXiv preprint arXiv:2407.01489*, 2024.

John Yang, Carlos E. Jimenez, Alexander Wettig, Kilian Lieret, Shunyu Yao, Karthik Narasimhan, and Ofir Press. SWE-agent: Agent-computer interfaces enable automated software engineering. In *Advances in Neural Information* *Processing Systems*, 2024a.

John Yang, Carlos E. Jimenez, Alex L. Zhang, Kilian Lieret, Joyce Yang, Xindi Wu, et al. SWE-bench multimodal: Do AI systems generalize to visual software domains? *arXiv preprint arXiv:2410.03859*, 2024b.

John Yang, Kilian Lieret, Jeffrey Ma, Parth Thakkar, Dmitrii Pedchenko, Sten Sootla, et al. ProgramBench: Can language models rebuild programs from scratch? *arXiv preprint arXiv:2605.03546*, 2026a.

Pei Yang, Tianyu Shi, Yuhang Yao, Wanyi Chen, Tongyun Yang, Dun Pei, et al. Zero2Repo: Can coding agents build repositories from scratch? *arXiv preprint arXiv:2609.38269*, 2026b.

Daoguang Zan, Zhirong Huang, Wei Liu, Hanwu Chen, Linhao Zhang, Shulin Xin, et al. Multi-SWE-bench: A multilingual benchmark for issue resolving. *arXiv preprint arXiv:2504.02605*, 2025.

Yuntong Zhang, Haifeng Ruan, Zhiyu Fan, and Abhik Roychoudhury. AutoCodeRover: Autonomous program improvement. In *Proceedings of the ACM SIGSOFT International Symposium on Software Testing and Analysis* *(ISSTA)*, 2024.

Zhaoxi Zhang, Yiming Xu, Jiahui Liang, Weikang Li, Xiaoshuai Chen, Liwei Qian, et al. RepoZero: Can LLMs generate a code repository from scratch? *arXiv preprint arXiv:2605.07122*, 2026.

Wenting Zhao, Nan Jiang, Celine Lee, Justin T. Chiu, Claire Cardie, Matthias Gallé, and Alexander M. Rush. Commit0: Library generation from scratch. *arXiv preprint arXiv:2412.01769*, 2024.

Terry Yue Zhuo, Minh Chien Vu, Jenny Chim, Han Hu, Wenhao Yu, Ratnadira Widyasari, et al. BigCodeBench: Benchmarking code generation with diverse function calls and complex instructions. In *International Conference* *on Learning Representations (ICLR)*, 2025.

## A Author Contributions

**Chuan Xiao** and **Zhengbo Jiao** conceived and jointly led the Spec2Repo project, designed the benchmark around

behavioral specifications and hidden test cases that call each submission through its declared public interface

alone, oversaw the construction of the initial tasks and subsequent dataset revisions, and did much of the

writing and editing of the paper. **Yiming Cheng** helped launch Spec2Repo and organized the contributor

group, coordinated work across task construction and evaluation, and helped participants agree on how to

interpret requirements in the specification and apply the evaluation criteria. **Juanxi Tian** and **Bingxiang He**

contributed to benchmark design and testing, ran and inspected successive task implementations, reviewed

edits to specifications and test cases in the test suite to recommend revisions, and gave feedback on the

evaluation methodology and the presentation of experimental results in the paper. **Weiwei Xu** organized and

ran the evaluation experiments throughout the development of the benchmark, maintained the records of test

outcomes and model performance on the benchmark across revisions, and helped compare dataset versions

to assess the effects of design changes.

## B Comparison with Prior Benchmarks

The comparison of Spec2Repo with existing benchmarks for code generation is shown in Table 5. In this

table, the task-design columns describe the natural language prompt given to the model and the initial state

of the repository. They also record whether the model must design the internal structure of the code on its

own and whether the specification departs from the source project. Similarly, the grading-design columns

show how each dataset defines the desired behavior of the target program and whether unit tests in the test

suite call only the declared public interface. In addition, they indicate whether all test cases are derived from

the specification to verify the output of a submission and whether model performance on the benchmark is

measured for each capability in the dataset.

## Task design Grading design

## Design by Expected Capability

## Dataset

**Departs from** **Public** **Execution** **Items from**

**Benchmark** **Input** **Start** **model** **upstream** **behavior from** **interface** **requirements** **only** **credit** **Lang. Unit Tasks**

*Function and class*

HumanEval (Chen et al., 2021) P Stub – Human tests – – 1 Func.

MBPP (Austin et al., 2021) P Empty – Human tests – – 1 Func.

APPS (Hendrycks et al., 2021) P Mixed – Human tests – – 1 Prog. 10,000

ClassEval (Du et al., 2023) P&C Skel. – Human tests – – 1 Class

*Issue and feature in an existing repository*

SWE-bench (Jimenez et al., 2023) P&C Repo Upstream – – 1 Issue 2,294

SWE-bench M (Yang et al., 2024b) P&C Repo Upstream – – 1 Issue

Multi-SWE-bench (Zan et al., 2025) P&C Repo Upstream – – 7 Issue 1,632

FEA-Bench (Li et al., 2025b) P&C Repo Upstream – – 1 Feat. 1,401

SWE-Dev (Du et al., 2025) D&C Repo Upstream – – 1 Feat.

*Repository and project*

Commit0 (Zhao et al., 2024)a D&C Skel. Upstream 1 Repo.

ProjectEval (Liu et al., 2025)b Mixed Mixed – Generated 1 Proj.

DevEval (Li et al., 2025a)c D Empty Upstream, human 4 Repo.

RepoCraft (Luo et al., 2025)d P Empty Upstream, LLM-adapted 1 Repo.

NL2Repo-Bench (Ding et al., 2025)e D Empty Upstream 1 Repo.

Doc2Repo (Chen et al., 2026) D Empty Upstream, adapted 1 Repo.

ProgramBench (Yang et al., 2026a)f E&D Empty Reference program any Prog.

RepoZero (Zhang et al., 2026)g D Empty Reference program 2 Scen.

ICAE-Bench (Peng et al., 2026)h D Empty Upstream, reference 12 Repo.

E2E-SWE (Ding et al., 2026)i D Empty Authored, reference 11 Repo.

Zero2Repo (Yang et al., 2026b)j D Empty Upstream, rewritten 6 Repo.

PRDBench (Fu et al., 2026)k D Empty – Generated, judge 1 Proj.

PaperBench (Starace et al., 2025) D Empty – Rubric, judge – – Paper

![Equation 3](assets/spec2repo-benchmarking-coding-agents-on-software-generation-from-behavioral-spec-5ba670f6/eq-03.png)

![Equation 4](assets/spec2repo-benchmarking-coding-agents-on-software-generation-from-behavioral-spec-5ba670f6/eq-04.png)

![Equation 5](assets/spec2repo-benchmarking-coding-agents-on-software-generation-from-behavioral-spec-5ba670f6/eq-05.png)

**Spec2Repo (ours)**l D Empty Requirements 5 Repo.

**Table 5 Comparison of Spec2Repo with prior code generation benchmarks.** Under **Input**, P is a short prompt, docstring, or

issue, D is a specification or requirements document, C is code context (a skeleton or existing codebase), and E is a

reference binary; under **Start**, Stub is a function header, Skel. is a file layout with signatures, and Repo is an existing

repository; and under **Unit**, Scen. is one API-call scenario. **Design by model** indicates whether the model chooses the

internal file layout and architecture; **Departs from upstream** indicates whether the specification edits upstream behavior

so that copying the source project fails the edited test cases; **Public interface** indicates whether test cases call only the

declared public API or CLI; **Items from requirements** indicates whether every test case is derived from the requirements

in the prompt instead of being inherited from an upstream test suite or reference binary; and **Capability credit** indicates

whether the primary metric counts capabilities whose test cases all pass ( yes, no, ◦partial, and – not applicable;

task counts correspond to each benchmark’s main evaluation split).

a The input prompt includes the same unit tests that are used to check the correctness of the submission. b Prompts

**Notes.**

are short natural language descriptions or code skeletons, and test cases drive the UI or CLI using selectors from the generated

code.cThe input document specifies the file layout as well as the class names and function signature and types.dEvaluates

6 open-source projects through 1,052 function-level and class-level tasks, using a language model to adapt upstream unit tests e The input document lists the directory layout, function signatures, and import paths of the source

to the generated code.

repository.fChecks the correctness of a submission in any programming language against the behavior of a reference program g Prompts the model with API descriptions and four examples to translate a Python

on generated and collected test inputs.

library to JavaScript or a C/C++ library to Rust across 1–20 call scenarios, checking whether the generated code produces the

same outputs as the source library.hStarts from an under-specified prompt where a simulated user supplies hidden constraints i Human engineers write new unit tests to

when queried, and uses the reference solution to construct a set of test cases.

verify the generated code against a reference repository with language model assistance, and write the specification afterward

to cover those test cases.jProvides a natural language description paired with an interface contract that fixes package names,

entry points, argument conventions, and return types with the first 11 tasks taken from open-source projects under anonymized

names.kIn the primary setting, the prompt includes a test plan fixing CLI commands and import paths, and a language model

judge is used to evaluate the quality of the generated code.lCombines upstream unit tests rewritten to call only the declared

public interface with generated test cases, keeping a test case only when its expected output follows from a stated requirement

(Section 3.2); Doc2Repo denotes the document-to-repository track of BeyondSWE.

**B.1** **Closest Benchmarks**

**The input leaves the design open.** In Commit0 and NL2Repo-Bench together with Doc2Repo, the benchmark

evaluates the correctness of the generated code by running the unit tests in the test set of the open-source

project. As a result, their input documents include the module layout or the function signatures that those

unit tests import. In Zero2Repo, the benchmark writes new test cases to check the generated code, yet its

interface contract still fixes the package names along with the function signature and types for hundreds

of functions from the source repository. In Spec2Repo, the specification defines only the declared public

interface that unit tests in the test suite call, and leaves the internal structure of the code to the agent.

**The specification alone defines correct behavior.** In ProgramBench and RepoZero as well as ICAE-Bench, ex-

pected outputs are taken from the behavior of the target reference program, which requires the generated

code to match behaviors that are not given in the specification. In E2E-SWE, unit tests are used to verify

the correctness of the generated code against a reference repository. Many of its tasks ask the agent to

reimplement a public standard such as the C standard or POSIX awk, so model performance on the task

depends on how much of that standard appeared in the pre-training data. To tackle this problem, Spec2Repo

excludes open-source projects governed by a public standard (Appendix C) and keeps a test case in the test

suite only when its expected output follows from a stated requirement. For well-known software libraries, we

also edit the specification so that recalling source code from the training data does not suffice to pass the

unit tests (Appendix F). When a task uses part of a format such as TOML or HTTP/2, the specification

states the desired behavior of the target program directly.

**Tasks are systems of cooperating components.** The problems in the dataset are multi-component libraries that

expose multiple public views over shared state, with cross-view invariants in the specification and integration

test cases labeled with the atomic unit tests they build on.

**Credit is given per capability.** In E2E-SWE and Zero2Repo, a problem is considered solved only when the

submission passes 100% of the test cases in the test set, and most other benchmarks for code generation

report the fraction of test cases that pass. Spec2Repo measures model performance on the benchmark using

the functional completion rate (FCR), the fraction of capabilities that pass all test cases.

## C Benchmark Construction Details

Before evaluating the ability of language models on the benchmark, we run unit tests to verify that all tasks

in the dataset pass our quality checks against the reference solution.

**Candidate selection.** To select high-quality tasks from open-source projects on GitHub, we require each candi-

date repository to satisfy five criteria:

• **Size.** The codebase contains several thousand lines of code in the source repository, so generating code for a complete project requires non-trivial architectural decisions.

• **Multi-component design.** Its functionality is divided across multiple components in the source code, requiring the model to generate code that coordinates responsibilities across components.

• **Multiple views.** It exposes two or more public interfaces over a shared data model, such as a command-line interface and a library API, which give rise to cross-view invariants checked by integration test cases.

• **Offline tests.** It ships a set of unit tests that runs offline without internet access, providing a starting point for constructing Track A test cases.

• **Low memorization risk.** Its desired behavior is not defined by a widely known public standard (such as a standard serialization format or wire protocol), ensuring that model performance on the benchmark reflects reading the specification and not recalling a standard from the pre-training data.

**Specification structure.** Each specification is written in the style of user documentation from the perspective

of an external user, stating behavioral rules in EARS syntax (Mavin et al., 2009). Every specification in the

dataset follows an eight-part layout: a product overview, non-goals, example workflows, domain capability

sections, a state model, error handling, cross-view invariants, and a declared public API. Two parts of this

layout determine how we evaluate the correctness of the generated code: the capability sections define the

capabilities in the dataset, and the public API section lists the only symbols that unit tests in the test suite

may call. In addition, the cross-view invariants specify the desired behavior of the target program across the

public views of the shared data model. The specification defines the function signature and types along with

data types and behavioral invariants while leaving the internal structure of the code, class hierarchies, and

helper functions to the agent, and states that the specification alone is the contract for the task.

**Writing rules.** When constructing the dataset, we check the quality of each specification against the rules

in Table 6 before we construct a set of test cases for each problem, returning any document that violates

a rule for editing. These rules support our two principles in Section 3 by stating each requirement as

a triggering condition and the desired behavior of the target program, while excluding internal identifier

names, algorithms, and test fixtures from the specification.

## Group

## Rule

## What a specification may state

Public facts Module paths, public class and function names, parameter names and value ranges, public attributes of return values, and error conditions with exception types (where a fact is public if a programmer using the installed package can observe it without reading the source code).

Excluded Internal algorithms and data structures, private identifier names, file layout, framework choices, exact error-message strings, and repr formatting.

Rules, not instances Each requirement states the general rule, not a single input–output pair (e.g., “page numbers start at 1 and form a contiguous range”, not “page\_range == \[1, 2, 3\]”).

## How a requirement is phrased

Verbs Required behavior uses only *must*, *returns*, and *raises*; vague modal words such as *can*, *may*, *should*, *typically*, and *in most cases* are pruned because they would allow a solution to omit a behavior while still conforming.

EARS forms *The* ⟨subject⟩*must* ⟨response⟩; *When* ⟨trigger⟩...; *While* ⟨state⟩...; *Where* ⟨feature⟩...; *If* ⟨error condition⟩*, then* ... *must raise* ⟨response⟩.

Failure paths Every behavioral rule specifies the outcome when its precondition does not hold.

## How a specification is organized

Sections Product overview, non-goals, at least two example workflows, at least two capability sections, state model, error handling, at least five cross-view invariants, and the public API.

Voice The overview describes the library without mentioning any brand, author, source repository, or version history, with non-goals phrased as design choices and no benchmark terminology.

Interface The import surface contains only import statements, while the API catalog lists identifier names and roles without implementation signatures.

We return any specification that violates these rules for editing before

**Table 6** **Rules for writing task specifications.**

constructing its test cases.

**Track A, upstream tests.** In Track A, we start from the unit tests in the test set of the open-source project and

remove test cases that access private state or import internal modules in the source code. We also remove as-

sertions on internal string formatting and rewrite the remaining tests to call only the declared public interface.

**Track B, generated tests.** In Track B, for capabilities where the rewritten upstream unit tests do not cover all

stated requirements, we use the reference solution to generate a set of test cases in an isolated environment.

Each generated test case checks only externally observable outputs and side effects of the target program,

ensuring that the test suite does not depend on the internal structure of the reference solution.

**Labels.** For each test case in the test suite, we assign a label indicating whether it is an atomic test of a single

requirement or an integration test across components. Grouping the test cases into the capability sections of

the specification ensures that each group checks the desired behavior of the target program for one capability.

## D Quality Checks

**Static checks.** We run static checks to reject any test case in the test suite that calls a symbol not in the

declared public interface, and we verify the correctness of the section tags on every test case.

**Dynamic checks.** We also run unit tests to verify that the reference solution passes 100% of the test cases in

the test suite and that an interface-only stub fails 100% of the test cases.

**Human review.** Specifications and test cases were drafted with language model assistance and then manually

inspected by the authors, where ten authors divided the 150 problems in the dataset (15 problems each) to

verify that every task satisfies both principles in Section 3.

**Environment.** Each problem in the dataset is packaged into an isolated Docker container with the language

toolchain installed and with no reference source code present. To check the correctness of the generated code

at evaluation time, we install the third-party packages declared by the submission from a package mirror and

run the unit tests in the test suite with internet access disabled.

## E Experimental Setup

**Prompts.** In our experiments, we evaluate the performance of all models using the same system prompt and

user prompt across all agent scaffolds shown below for a Python task. The natural language prompt to

generate a program from a specification differs across the five programming languages only in the packaging

instruction shown in Table 7.

## System prompt

You are a senior software engineer implementing a complete python package from its behavioral

specification.

You can execute bash commands in an isolated Linux container. The specification is

/workspace/spec.md.

Read the entire specification FIRST, in slices small enough to avoid output truncation.

Implement ALL source code in /workspace.

Reimplement the target using only the specification. Do not download, install, inspect, copy or

wrap any existing implementation of the target, including registry distributions, cached source,

earlier solutions or upstream code. You may install your own implementation to test it. Only

third-party dependencies permitted by the specification may be used.

The public environment description is /workspace/PUBLIC\_ENVIRONMENT.json. Package registries are

reachable during implementation to obtain permitted dependencies. General internet access is

blocked. Assessment will run offline. Follow dependency and version restrictions in the

specification.

Include pyproject.toml (or setup.py) so the package is pip-installable.

Work step by step: read the whole spec, plan, implement, build, and write and run your own

tests. No assessment tests or reference implementation are available.

Every response must include a bash tool call. When finished, submit by running exactly: echo

COMPLETE\_TASK\_AND\_SUBMIT\_FINAL\_OUTPUT

Tool output longer than 10000 characters is truncated to its first and last 5000 characters.

## User prompt

Implement the complete package described in /workspace/spec.md. Read it with wc -l and

successive sed slices (for example 1,150p, 151,300p) before writing code. Check the public

environment, build and test your implementation, then submit using the completion command.

## Language

## Packaging sentence of the system prompt

Python Include pyproject.toml (or setup.py) so the package is pip-installable.

TypeScript Include package.json with the specified package name and valid public entry points. Ship compiled JavaScript or a working install-time build, as the specification requires.

Java Include a root Maven pom.xml with the specified coordinates, source code and resources.

Rust Include a root Cargo.toml with the specified package name, library and/or binary targets, and required features.

Go Include a root go.mod with the specified module path. Use the real permitted third-party modules instead of local stand-ins.

**Table 7 Language-specific packaging instruction in the system prompt.**

**Scaffolds.** The configuration of each agent scaffold is shown in Table 8. For mini-swe-agent, we evaluate the

models using the official release and default prompt templates, where the model interacts with the Docker

container through bash commands alone, and the production CLI agents use their built-in file search and

code editing tools. For each problem in the dataset, every run executes in a fresh container that accesses

the language model through an API proxy and permitted packages through a registry proxy, with all other

network access disabled and no step or cost limit.

mini-swe-agent

## Claude Code Codex CLI

Version 2.4.6 2.1.259 0.154.0

Models all six all but GPT 5.6 Sol GPT 5.6 Sol

Tools bash Bash, Read, Write, Edit, Glob, shell, file editing Grep

Reasoning effort high high high

Wall-clock budget 8 h 8 h 8 h

Max output tokens 32,768 default default

Tool output first and last 5,000 default default characters

Step and cost limit none none none

**Table 8 Scaffold configurations.** We set reasoning effort to high for all models, with Claude Opus 5 also using adaptive

thinking.

## F Measures Against Recall and Copying

When evaluating language models on benchmarks derived from open-source projects on GitHub, a common

concern is that publicly available source code from those repositories appeared in the pre-training data, allow-

ing models to pass unit tests by recalling memorized code. We take two steps when constructing the dataset

to ensure that model performance on the benchmark reflects solving each task from its specification alone.

**Project selection.** In the first step, we exclude software libraries whose core behavior is defined by a widely

known public standard (Appendix C), so that the model must generate code from a natural language speci-

fication and cannot rely on prior knowledge from the training data.

**Specification mutation.** In the second step, for problems in the dataset derived from well-known open-source

projects, we edit the specification to depart from the upstream behavior in several places before evaluating

any models on the benchmark. Each change is written in the same EARS style as the rest of the specification,

and we refer to the unit tests in the test suite that check these edited rules as mutated test cases. We then

patch the reference solution to match the specification and run unit tests to verify that the reference solution

passes all test cases, while the original upstream library fails those edited unit tests. For example, on the

agate task, our specification requires sorting to place null values last in both ascending and descending order,

while the original agate library places null values first in descending order. As a result, the two test cases in

the test suite that check this ordering fail on the upstream library and pass on our patched reference solution,

confirming that recalling source code from the training data does not suffice to pass the test cases.

## G Additional Results

The figures and tables in this section complement Section 4, using all 1,800 evaluation runs from our main

experiments on the benchmark.

**Pass rate and FCR separate in every run, not only on average.** Figure 10 shows the per-run cumulative distributions

behind the averages in Figure 5. For all six language models, the test pass-rate curves stay near zero until

the right edge because most runs pass a large fraction of the test cases in the test suite, with the median run

passing between 89% and 96% of the test cases depending on the model. The FCR curves, by comparison,

rise across the entire range, with medians between 50% and 78%. The best-performing model, Claude Opus

5, shows this gap most clearly: 84% of its runs pass at least 90% of the test cases in the test suite, yet only

24% of its runs solve at least 90% of the capabilities in the dataset.

**The ranking separates models more firmly than scaffolds.** Because we evaluate each model configuration once on

each problem in the dataset, the bootstrap intervals in Table 9 measure variability across the 150 tasks in

the benchmark. Averaged across both agent scaffolds, Claude Opus 5 outperforms GPT 5.6 Sol, GPT 5.6

Sol outperforms Kimi K3 and Qwen 3.8 Max, and those two models outperform GLM 5.3 and DeepSeek V4

Pro, each step with p ≤0.001 under a paired permutation test across tasks. Kimi K3 and Qwen 3.8 Max

Test pass rate FCR mini-swe-agent CLI agent

Claude Opus 5 GPT 5.6 Sol Qwen 3.8 Max

Kimi K3

DeepSeek V4 Pro

Score of a run (%)

Score of a run (%)

GLM 5.3

Score of a run (%)

**Figure 10 Cumulative distributions of test pass rate and FCR across runs.** Each curve plots the fraction of the 150 runs for

one configuration (vertical axis) that achieve a score less than or equal to the value on the horizontal axis (solid lines

show mini-swe-agent and dashed lines show the CLI agent).

## mini-swe-agent

## Model

FCR (95% CI) Rank FCR (95% CI) Rank

## CLI agent

Claude Opus 5 73.2 (69.5–76.8) 1–2 72.0 (68.3–75.7) 1–2

GPT 5.6 Sol 66.6 (62.8–70.4) 3–4 66.0 (62.1–69.8) 3–4

Qwen 3.8 Max 59.7 (56.2–63.2) 5–7 56.1 (51.8–60.3) 6–9

Kimi K3 54.3 (50.1–58.5) 7–9 62.0 (58.6–65.4) 5–6

DeepSeek V4 Pro 49.4 (45.0–53.7) 9–11 46.0 (42.1–50.1) 11–12

GLM 5.3 46.8 (42.2–51.5) 10–12 51.8 (47.7–55.9) 8–10

We report overall FCR (%) across the 150 tasks

**Table 9** **Bootstrap confidence intervals for the configuration ranking.**

together with its 95% confidence interval from 10,000 bootstrap resamples of the tasks, alongside the range of ranks

among the twelve configurations that holds across 95% of the resamples.

cannot be distinguished statistically, nor can GLM 5.3 and DeepSeek V4 Pro. The choice of agent scaffold

affects model performance on the benchmark for three of the models for Kimi K3, GLM 5.3, and DeepSeek

V4 Pro at p \< 0.05 and not for the other three.

**Configurations deliver part of almost every task and all of very few.** Figure 11 shows the outcome of each of the

1,800 runs across the dataset. In 87% of the cells, a model configuration is able to solve a subset of the

capabilities in a task and misses the rest, while only 5% solve every capability in the specification. Only 32

of the 150 problems in the dataset are solved by at least one configuration, so the best-performing models

differ from the weakest models mainly in what fraction of the capabilities in each task they are able to solve.

**The gap holds in every language.** Table 10 breaks the results of Table 3 down for each programming language

by reporting the percentage of test cases that pass alongside FCR. For all models on the benchmark across all

five programming languages, we find that FCR is much lower than the fraction of passing test cases, with the

gap ranging from 22 percentage points on Rust problems to 31 percentage points on TypeScript problems.

*mini-swe-agent* *CLI agent*

**Python (67)**

flit

structlog

pre-commit

ezdxf

fpdf2

boltons

nbconvert

nikola

glom

pelican

fonttools

litestar

loguru

fsspec

requests-cache

starlette

marshmallow

jrnl

diskcache

schematics

oslo-config

dateutil

anyio

luigi

jedi

apscheduler-recovery

authlib

bandit

dogpile-cache

prompt-toolkit

hypercorn

pony

poethepoet

transitions

cattrs

click

gunicorn

rq

agate

tox

textx

dateparser

peewee

xmlschema

asciimatics

hy

doit-runner

beancount

h2

deal

lektor

dnspython

doit-workflow

dynaconf

quart-workflow

statemachine

apscheduler-jobs

copier

cookiecutter

babel

cerberus

httpcore

jupyter-client

pint

fire

vcrpy

parso

FCR

*mini-swe-agent* *CLI agent*

**TypeScript (28)**

mobx

query-engine

saga-coordinator

yjs

immer

prosemirror-model

graphql-inspector-core

tanstack-table-core

chevrotain

event-log

geo-replica

compile-cache

file-snapshot

index-maintainer

xstate-engine

joi

avsc

xstate-transition

memfs

config-overlay

proto-framer

casbin

jsonata

dependency-cruiser-violations

rrule

postcss

dependency-cruiser-rules

fair-scheduler

**Rust (24)**

gix-odb

gix-pathspec

governor

pest-meta

config

gix-dir

textwrap

gix-commitgraph

gix-ref

gix-merge

lsm-tree

cargo-generate

gix-status

gix-diff

native-db

evalexpr

pubgrub

gix-pack

rhai

gix-config

fluent-syntax

egglog

guppy

toml

**Java (17)**

threeten-extra

cache2k-core

javapoet

commons-jxpath

tinylog

plumbline-core

indriya

pf4j

sisu-inject

mybatis-migrations

archunit

commons-configuration2

univocity-parsers

cron-utils

jsoup

japicmp

jpeek

**Go (14)**

koanf

eventhorizon

go-git

kustomize

ent

serf

oras-go

fx

go-workflows

alertmanager

templ

go-containerregistry

task

sh

0.5

Rows correspond to problems (grouped by pro-

**Figure 11** **FCR of all twelve configurations across the 150 problems.**

gramming language and sorted by mean FCR within each language), and columns correspond to the six models under

mini-swe-agent (left) and the CLI agent (right), white cells indicate 0% FCR and the darkest cells indicate 100% FCR.

## Python TypeScript Rust

## Model

## Java Go

Pass FCR Pass FCR Pass FCR Pass FCR Pass FCR

## mini-swe-agent

Claude Opus 5 95.2 80.4 83.8 61.1 92.8 72.5 90.2 70.9 92.9 66.8

GPT 5.6 Sol 92.7 71.9 90.4 61.6 86.6 62.2 89.8 69.0 68.1 56.4

Qwen 3.8 Max 89.5 63.8 84.3 57.3 86.7 58.8 82.9 54.6 82.1 52.9

Kimi K3 82.8 56.1 86.0 53.1 70.5 51.3 76.2 53.8 81.6 54.0

DeepSeek V4 Pro 83.2 54.0 88.0 50.2 61.4 40.7 71.1 46.6 70.1 43.8

GLM 5.3 79.9 50.2 70.7 40.8 54.5 42.5 78.9 53.8 74.6 41.5

## CLI agent

Claude Opus 5 93.9 78.9 94.0 67.7 89.0 64.2 85.4 69.2 91.5 64.5

GPT 5.6 Sol 92.7 70.5 91.0 63.5 84.2 60.6 94.7 73.1 72.8 49.8

Qwen 3.8 Max 84.8 58.2 79.0 49.1 87.9 64.0 77.4 55.8 71.6 46.8

Kimi K3 89.3 64.3 93.5 63.9 85.3 57.9 85.5 63.7 85.1 52.5

DeepSeek V4 Pro 79.0 45.0 89.4 49.1 68.2 45.8 75.8 49.0 71.4 41.5

GLM 5.3 84.1 52.1 87.5 49.6 75.6 56.9 82.5 56.0 80.8 41.4

All configurations **87.3** **62.1** **86.5** **55.6** **78.6** **56.4** **82.5** **59.6** **78.5** **51.0**

**Table 10 Test pass rate and FCR (%) by programming language.** Each cell averages the runs of a single configuration across

the tasks in that language (67 Python, 28 TypeScript, 24 Rust, 17 Java, and 14 Go tasks), while the bottom row

pools all twelve configurations together.

Documents & text (17)

Configuration (7)

Version control & artifacts (13)

Storage & caching (15)

Data & schemas (15)

Networking & services (18)

Workflows & state (17)

Developer tooling (30)

Languages & parsing (18)

FCR Test pass rate

Score (%)

**Figure 12 Test pass rate and FCR across application domains.** Each row pools the runs of all twelve configurations on the

problems in one domain (with problem counts in parentheses, using the domains from Figure 4a).

**The gap holds in every domain.** As shown in Figure 12, we also observe that FCR is 18 to 30 percentage

points lower than the test pass rate in each of the nine application domains in the dataset. Languages and

parsing, where tasks require building grammars, interpreters, and compilers from a specification, is the most

challenging domain for code generation models.

**Diﬀiculty does not follow size.** For tasks of similar specification length or a similar number of test cases in the

test suite, mean FCR spans almost the entire range in Figure 13, so the longest specifications and largest test

suites are not the most difficult. We find that model performance on the task depends on the desired behavior

of the target program stated in the specification, and not on the number of words or test cases it contains.

**Capabilities span the full range of diﬀiculty.** Across the 1,962 capabilities in the dataset, 15.4% are solved by

all twelve configurations and 6.6% are not solved by any of the configurations, while the remaining 78% are

Python TypeScript Rust Java Go

1,000 2,000 5,000 10,000 20,000

Specification length (words, log scale)

Tests per task (log scale)

**Problem diﬀiculty against problem size.** Each point represents one problem in Spec2Repo, plotting its mean

**Figure 13**

FCR across the twelve configurations against specification word count (left) and the number of test cases (right).

15.4%

Python TypeScript Rust Java Go

6.6%

6.4% 6.2% 5.8%

5.7%

4.6% 4.5%

Configurations that deliver the capability (of 12)

12.2%

9.4%

8.9%

7.2% 7.2%

**Number of configurations solving each capability.** Across the 1,962 capabilities in the dataset, each bar counts

**Figure 14**

how many capabilities are solved by a given number of the twelve configurations, stacked by programming language

(a capability is solved in a run when all of its test cases pass, and runs that fail to build solve none).

solved by a subset of the models (Figure 14). The benchmark therefore separates the performance of code

generation models at the level of individual capabilities in the specification, and not only at the level of

complete repositories.

**Submissions that earn nothing mostly mismatch the declared interface.** Across all 1,800 runs, 91 submissions score

0% because the generated code cannot be executed against the unit tests in the test suite (Table 11). Rust

and Java tasks account for 59 of these 91 runs, and in both programming languages the most common cause

is a public interface in the generated code that departs from the specification, such as a function signature

and types that the unit tests fail to compile against. Generating source code whose public symbols match

the declared interface in the specification is therefore an essential part of the task.

**Agents settle their reading of the specification early.** As shown in Figure 15, reading the specification dominates

only the first tenth of a run across all six language models, and the median run first edits source code after

7% to 19% of its tool calls. From that point on, agents generate code and run their own unit tests, while the

fraction of tool calls that return to read the specification remains small for the rest of the run. The unit tests

that agents write and execute in the second half of a run therefore check the correctness of the generated

code under a reading of the specification formed near the beginning of the run (Section 4.5).

**Cost of a run.** Table 12 summarizes the median per-run values shown in Figure 9.

## Reason Python TypeScript

## Rust Java Go Total

Public interface does not match the specification – –

A declared package or module is missing –

A declared symbol is missing – –

Depends on the target library itself – – – –

Hangs the test run – – –

No buildable or installable project – – –

Crashes the test session – – – –

## All zero-score runs

Runs 1,800

**Breakdown of runs earning zero credit.** We group the 91 runs that score 0 (because the submission cannot

**Table 11**

be evaluated) by failure cause and programming language across all twelve configurations; mismatches against the

declared public interface are the primary cause and occur almost entirely in Rust and Java, where a type or signature

that departs from the specification prevents the test suite from compiling.

Read specification Explore files Edit implementation Edit tests Run tests Build or run ad hoc Other

Claude Opus 5 GPT 5.6 Sol Qwen 3.8 Max

Kimi K3

DeepSeek V4 Pro

Progress through the run (%)

Progress through the run (%)

GLM 5.3

Progress through the run (%)

**Figure 15 Breakdown of tool calls over the course of a run.** We divide each run into ten equal bins by tool-call index and

plot the fraction of calls in each bin belonging to each category from Figure 7, averaged across each model’s runs

under both scaffolds (the vertical dashed line marks the median point where a run first edits implementation code).

## H How Missed Capabilities Fail

To analyze the types of errors in the generated code in Section 4.4, we randomly sampled 1,000 of the

8,114 failed capabilities across all 1,800 runs and selected one failing test case in the test suite from each

sampled capability. For each failure in this sample, we mapped the test case to the stated requirement in

the specification and to the lines of code in the submission that should implement that behavior. Whenever

reading the source code alone did not make the cause of the error clear, we executed the generated code on

a copy of the submission. We then assigned each failure one error type as shown in Table 13, the category

of requirement checked by the unit test, and a label indicating whether the unit tests written by the model

exercised that requirement. Across the 1,000 sampled failures, 948 failures are attributable to the generated

## mini-swe-agent

## Model

## CLI agent

FCR Cost ($) Tokens (M) Calls FCR Cost ($) Tokens (M) Calls

Claude Opus 5 73.2 11.20 6.6 72.0 8.95 5.5 65.5

GPT 5.6 Sol 66.6 1.08 0.7 66.0 1.50 1.2 29.5

Qwen 3.8 Max 59.7 13.02 27.1 56.1 8.50 13.3

Kimi K3 54.3 2.41 2.9 62.0 5.70 6.7 83.5

DeepSeek V4 Pro 49.4 1.75 17.0 142.5 46.0 1.60 11.0 100.5

GLM 5.3 46.8 2.60 7.6 51.8 3.25 9.4

**Table 12 Per-run cost and token statistics.** We report overall FCR across the 150 tasks alongside the per-run median of

API cost (computed at each provider’s list price with prompt caching) and total tokens processed (input and output

combined), as well as the median number of API calls plotted in Figure 9.

code in the submission. In the remaining 52 cases in our sample, either the specification does not state the

expected output unambiguously (21 cases) or the cause lies outside the generated code, as in a test case that

does not reproduce (31 cases).

## Type What happens Count

## Share (%)

Wrong value A code path exists in the submission and returns an incorrect 41.4 value, format, or content

Wrong state A code path exists and leaves state, ordering, or cross-view 14.0 agreement incorrect

Wrong error A code path exists and raises the wrong error (or raises an 12.1 error when it should not)

Crash A code path exists and terminates with an unhandled excep- 4.0 tion

*Code exists but is wrong* *71.5*

Not implemented The public interface exists, but no code in the submission 22.7 handles the stated condition

Missing interface A symbol, parameter, or export called by the test does not 5.8 exist in the submission

**Table 13 Breakdown of failure types across the 948 attributable failures.** Shares are percentages of the 948 failures, where the

first four rows are cases in which code for the requirement exists in the submission but produces an incorrect result.

**Most failures come from code that exists.** In 71.5% of the 948 attributable failures in our sample, we find that

the submission contains source code for the requirement that fails to produce the correct output for a given

input, most often in the value that the function returns (Table 13). In Qwen 3.8 Max on dogpile-cache, the

model is able to generate code that pairs the keys of a multi-key cache with the function arguments after

removing the instance argument from one list and not the other, so every argument after the first is cached

under the wrong key. On apscheduler-jobs, the generated code from Claude Opus 5 counts a job as running

a second time when an expired lease is claimed again, so releasing the job leaves one job marked as running

when the desired behavior of the target program requires zero. Similarly, on gix-pack, Claude Opus 5 enforces

the allocation limit yet reports it with an error string different from the desired behavior of the software,

and on indriya, Kimi K3 converts a decimal with an extreme exponent through an exact power of ten and

crashes before returning the correct output. Incorrect source code accounts for the vast majority of failures

for all models on the benchmark, ranging from 64% for GPT 5.6 Sol to 78% for GLM 5.3. In the remaining

problems in our sample, we observe that 22.7% of the failures occur because no source code in the submission

checks the correctness of the input condition. On the jrnl problem in the dataset, for instance, the generated

code from GPT 5.6 Sol accepts color names in the configuration without checking their validity, so the error

required by the behavior of the target program is never raised. Missing symbols in the public interface are

rare overall (5.8%) and increase with the fraction of test cases that fail, from 4.1% when a capability misses

1 or 2 test cases in the test suite to 18.0% when the submission fails to pass any of the unit tests.

## Requirement Failures Not implemented (%)

## Code wrong (%) Missing interface (%)

*Edge cases* *31.3* *68.0* *0.7* Invalid input or error condition 38.0 60.8 1.2 Boundary value 21.2 78.8 0.0

Option or configuration 29.9 55.8 14.3

Normal behavior 23.1 65.3 11.6

State across operations 18.4 81.0 0.6

Consistency across views 8.0 87.4 4.6

Output format 3.3 88.3 8.3

All 22.7 71.5 5.8

For each category of requirement, we report the total

**Table 14** **Breakdown of failure modes by requirement category.**

number of attributable failures and the percentage of those failures caused by unimplemented conditions, buggy code,

or missing public symbols.

**Edge cases make up the largest share of unhandled conditions.** As shown in Table 14, the category of requirement

in the specification determines whether a failure is caused by missing source code or incorrect behavior of

the generated code. Invalid inputs and error conditions together with boundary values make up 30.0% of all

failures in our sample, yet they account for a large fraction (41.4%) of the problems in the dataset where

no source code in the submission handles the condition. Among these edge-case requirements, we find that

malformed inputs and exception paths are left unimplemented most often at 38.0% of their failures, compared

to 21.2% for boundary values. Consistency across public views and output formatting are almost never left

unimplemented at 8.0% and 3.3%, because language models are able to generate code for those requirements

in the specification yet fail to produce the correct outputs.

**At the hand-offs, the code exists and is wrong.** Integration test cases in the test suite account for 51.4% of the

948 attributable failures in our sample. Across these multi-component test cases, the code for the requirement

exists in the submission but is wrong in 67.6% of cases, and the failing requirement involves state carried

across operations or agreement between public views in 35.3% of cases, compared to 16.7% for atomic unit

tests. The component hand-offs analyzed in Section 4.3 therefore fail mostly in source code that the model

generated to connect the components, yet implemented incorrectly.

**The agents’ own tests rarely catch these failures.** In 31.5% of the attributable failures in our sample, the unit

tests written by the model call into the failing requirement. Even so, in 200 of these 299 cases, the unit test

written by the model checks for the same wrong output produced by the generated code, so passing the unit

tests confirms the error.

**The form of a requirement does not predict its delivery.** Within the same task and for the same number of

test cases in the test suite, models are able to solve capabilities at roughly the same rate whether or not

their requirements reference the state model, error handling, or cross-view invariants. Model performance

on the capability is also similar when requirements include exceptions, negations, default values, or ordering

rules, and when they are formatted as tables or written with explicit EARS keywords. The only exception is

explicitness: capabilities whose section in the specification names more of the symbols in the public interface

are solved 2.3 percentage points more often than other capabilities in the task with the same number of tests.

## I Case Studies

In this appendix, we analyze the types of errors in the generated code across six failed runs from four language

models and all three agent scaffolds. For each run, we quote the stated requirement in the specification, locate

the cause of the error in the source code of the submission, and construct a minimal test case on which the

specification and the generated code disagree. We execute that test case against both the submission and

the reference solution, and examine why the unit tests written by the model failed to detect the error. Each

of these six case studies illustrates a capability in the dataset that fails on only 1 or 2 unit tests even when

all underlying atomic test cases pass, matching the pattern analyzed in Section 4.3.

**I.1** **From Near-Complete to Complete**

The results in Table 15 show, for each model and agent configuration, the number of runs that pass at least

95% of the test cases in the test suite alongside the number of those runs that solve all capabilities in the

specification. Across all models on the benchmark, a large fraction of the runs that pass 95% of the test cases

still leave at least one capability undelivered. When we pool all twelve configurations together, 611 runs pass

at least 95% of the unit tests in the test suite, yet only 92 of those runs resolve the task. In the remaining

519 runs (84.9%), the generated code fails to solve at least one capability due to a small number of failing

test cases counted across individual runs, one per task and configuration.

## mini-swe-agent

## Model FCR

## CLI agent

≥**95%** **Res.** **Unres. share** **FCR** ≥**95%** **Res.** **Unres. share**

Claude Opus 5 73.2 85.4 72.0 85.2

GPT 5.6 Sol 66.6 84.5 66.0 83.3

Qwen 3.8 Max 59.7 87.0 56.1 86.0

Kimi K3 54.3 89.5 62.0 85.1

DeepSeek V4 Pro 49.4 84.8 46.0 79.2

GLM 5.3 46.8 79.3 51.8 87.1

**Table 15 Near-complete runs rarely deliver every capability.** For each configuration, we report overall FCR (%), the number

of runs passing at least 95% of their hidden tests (≥95%), the number of resolved runs (Res., all of which fall within

the ≥95% subset), and the percentage of ≥95% runs that remain unresolved.

The six case studies summarized in Table 16 show the concrete behaviors of the target program missed in these

near-complete runs. In every case, the agent wrote and ran its own unit tests to verify the correctness of the

generated code, observed that all of its unit tests passed, and decided that the problem was considered solved.

## Task Configuration

## What the submission leaves out

alertmanager (Go) Claude Opus 5, Claude One behavior in each of the three capabilities (e.g., how a Code delivery failed when comparing receipts) Claude Opus 5, Claude Passing active request settings to a custom cache-key function

requests-cache

(Python) Code on the contains path GPT 5.6 Sol, mini-swe- Requiring two process identities that the specification keeps

transitions

(Python) agent separate to be equal during recovery

gix-diff (Rust) GPT 5.6 Sol, Codex Aborting the underlying tree traversal when a user callback returns Break Qwen 3.8 Max, Claude Delaying a decorated task creator until after its prerequisite

doit-runner

(Python) Code executes instead of running it at load time

babel (Python) Kimi K3, Claude Code Raising the specified PoFileError instead of crashing when a catalog entry lacks a translation

**Table 16 Summary of the six case studies in this appendix.** Task names correspond to the released names in Table 19.

**Three Behaviors, Three Capabilities:** alertmanager

**I.2**

On the Go task alertmanager, the specification defines three capabilities in the dataset checked by 72 hidden

test cases in the test suite. On this task, the generated code from Claude Opus 5 with Claude Code passes

69 of the 72 test cases, a 95.8% pass rate, yet fails to solve any capability.

**The agent’s last check.** Across 121 tool calls, the agent runs the unit tests it wrote five times to check the

correctness of the generated code, with the final test run occurring on its 119th tool call before submission.

**Tool call 119 of 121**

$ GOFLAGS=-mod=readonly GOPROXY=off go build ./... && GOPROXY=off go test -count=1 ./... 2\>&1 \\ | tail -5 && echo ALL\_OK

ok `github.com/prometheus/alertmanager/provider/mem` 0.012s

ok `github.com/prometheus/alertmanager/receipt` 0.020s

ok `github.com/prometheus/alertmanager/silence` 0.016s

ok `github.com/prometheus/alertmanager/test` 0.216s

ok `github.com/prometheus/alertmanager/types` 0.002s

ALL\_OK

**What the hidden tests find.** As shown in Table 17, each of the three failing test cases in the test suite checks

a required behavior stated in the specification, with one failing test case in each of the three capabilities.

**Failing hidden test** **What the specification states** **What the agent’s tests check**

Matcher round trip A matcher formatted with String and parsed back with ParseMatcher matches the same value (Representative Workflows).

No self-test formats and reparses a matcher whose value requires escaping.

Receipt comparison Equivalent and Diff report every semantic difference between two lifecycles (Validation and comparison).

Compares two receipts that differ in their receiver, but none that differ in a delivery error.

Group-key identity A captured receipt reconciles the group keys of No self-test captures a group whose its route and group facts (Lifecycle capture). key was not produced by any route.

**Table 17 The three behaviors missed by the** alertmanager **submission.** Because each missed behavior belongs to a different

capability, the run delivers 0 of 3 capabilities.

**The same reading on both sides.** The model writes a unit test for receipt comparison to check the behavior

of the generated code on a semantic difference, yet the only difference its test case constructs is a modified

receiver name. In our test set, the failing test case modifies only the error status of a delivery, and the source

code for Equivalent in the generated code records only whether a delivery failed and not how it failed.

## receipt/receipt\_test.go (written by the agent, excerpt)

routes3\[0\].Receiver = "ops" // a semantic difference

c, err := Capture(fullPlan(t), routes3, groups, sups, api, j)

\[...\]

if a.Equivalent(c) {

t.Error("receipts should not be equivalent")

}

## Hidden test (excerpt)

before := mk("webhook rejected request (status:500)")

after := mk("webhook rejected request (status:503)")

if before.Equivalent(after) { t.Errorf("two lifecycles whose only difference is a delivery error status code \[...\]")

}

Because the unit tests written by the model check the correctness of only the difference that the source code

already tracks, the unit tests pass and miss the requirement in the specification.

**One Call Path Out of Four:** requests-cache

**I.3**

**Requirement.** In requests-cache, the specification states that a custom key\_fn must replace default key gen-

eration for session lookup, backend storage, and contains(request=...) to define the desired behavior of the

target program. In addition, the function in the source code of the submission receives the prepared request to-

gether with the active public key settings such as ignored\_parameters, content\_root\_key, match\_headers,

and verify (Matching and Redaction). A cross-view invariant in the specification also requires the key used

by contains(request=...) to match the key in the cache under which the generated code stores the output

of the target program.

**Submission.** On this problem in the dataset, the generated code from Claude Opus 5 with Claude Code passes

9 of the 10 test cases in the matching capability. In the source code of the submission, the send path passes

the request keyword arguments to create\_key(request, \*\*kwargs), yet the contains method omits the verify

parameter and calls create\_key(request) without keyword arguments.

**requests\_cache/backends/base.py (submitted, lines 131–143, excerpt)**

def contains(self, key: Optional\[str\] = None, request: AnyRequest = None, url: Optional\[str\] = None) -\> bool: if key is not None: return key in self.responses or key in self.redirects if request is not None: return self.contains(self.create\_key(request))

Because the built-in key function defaults a missing verify argument to True, this error in the source code

has no effect under default key generation and appears only when a user provides the custom key function

to specify the desired behavior of the cache.

**Distinguishing scenario.** When a session uses a custom key\_fn that includes verify in the cache key, sending a

`GET` request and then calling contains on that same input shows that the generated code fails to produce

the same outputs as the reference solution in our test set.

contains(request=same GET)

**Stored key**

Specification (reference implementation) GET \<url\> verify=True True

Submission GET \<url\> verify=True False

**Why the agent’s tests passed.** Although the model wrote a unit test to verify the correctness of this requirement

in the specification by recording the keyword arguments passed to each call of the custom key function, its

assertion checks only the first recorded call (seen\[0\]).

**tests/test\_matching.py (written by the agent, lines 122–125)**

kwargs = seen\[0\]

for name in ('ignored\_parameters', 'content\_root\_key', 'match\_headers', 'serializer', 'verify'): assert name in kwargs

assert kwargs\['ignored\_parameters'\] == \['api\_key'\]

In this test case, seen\[0\] comes from the send path, and the contains call is recorded in seen\[1\] without verify.

Because the mock key function in the unit test written by the model also ignores verify when computing

its output, the submission passes all 87 of its unit tests. Both the source code and the unit tests check the

correctness of only the first of the four call paths stated in the specification.

**An Identity the Specification Does Not Impose:** transitions

**I.4**

**Requirement.** To specify the desired behavior of the target program on the transitions task in our dataset, the

specification states that recover(prepare\_id, delivery\_id, \*, now, worker) completes a prepared transition

only after a later process in the system acquires the expired scheduler lease and current attachment ownership.

To define the desired behavior of the software, the specification states that the function commits at most one

revision and acknowledges the same journal receipt while staging one publication (Representative Workflows).

In the declared public interface, attachment ownership is transferred using a separate identifier in claim\_-

owner(model\_id, process\_id), and the desired behavior of the target program never requires the worker

name in the source code to equal the owner process\_id.

**Submission.** On this problem in the dataset, GPT 5.6 Sol with mini-swe-agent passes 83 of the 84 test cases

in the test suite and 13 of the 14 test cases in the recovery capability. The submission fails a single test

case because its source code for recover adds an unstated check requiring the worker name to match the

attachment’s process\_id.

**transitions/\_\_init\_\_.py (submitted, lines 856–859)**

if not attachment or not attachment.get("attached"): raise DetachedModelError(prep\["entity\_id"\])

if attachment.get("process\_id") != worker: raise GenerationConflict("recovery worker does not own the attachment")

**Distinguishing scenario.** In our test set, a worker named crashed claims a delivery and prepares a transition,

attachment ownership is transferred to process recovery-process, and after lease expiration a worker named

recovery reclaims the delivery and calls recover. On this input, the generated code raises an error, and the

reference solution passes the test case by completing the transition.

recover **Revisions** **Delivery** **State**

Specification (reference implementation) returns 1 acknowledged complete

Submission 0 claimed GenerationConflict pending

Changing the worker name to recovery-process without modifying any other part of the input causes the

generated code to produce the correct output for a given input, confirming that this extra check in the source

code is the cause of the error in our test set.

**Why the agent’s tests passed.** In the only unit test written by the model for this capability in the dataset, the

test script passes the same string ('new') for both the scheduler worker name and the attachment owner ID,

so the unit test in the test suite passes despite the unstated check in the generated code.

## Agent’s recovery check (transcript, excerpt)

second = s.claim('new', now=2, lease\_seconds=5)

a.claim\_owner('e', 'new', expected\_attachment\_generation=1)

out = dm.recover(prep\['prepare\_id'\], dl\['delivery\_id'\], now=2, worker='new')

Because the model introduced this extra assumption in the generated code from the same reading of the

specification and used the same assumption when writing its unit tests, the unit tests could not check the

correctness of recovery before submission.

**A Break That Does Not Cancel:** gix-diff

**I.5**

**Requirement.** For tree diffing with rewrite detection in gix-diff, the specification states that when no rewrite

tracker is enabled, “the change is converted and handed to the callback immediately” and “every visit result

is checked immediately”. It also states that “a Break aborts the traversal with the cancelled error” and “a

cancellation with no stored error is instead reported as a diff error carrying the cancellation”.

**Submission.** On this capability in the dataset, the generated code from GPT 5.6 Sol with Codex passes 8

of the 11 test cases in the test suite. In the source code of the submission, however, the implementation of

tree\_with\_rewrites fails to produce the correct output because it traverses both trees to completion using

an internal recorder that never aborts, and then replays the recorded changes to the user callback.

**src/tree\_with\_rewrites.rs (submitted, lines 31–32, reformatted)**

let mut recorder = crate::tree::Recorder::default().track\_location(options.location);

crate::tree(lhs, rhs, tree\_diff\_state, objects, &mut recorder)?;

\[...\]

for r in &recorder.records { let (c, p) = record\_fields(r); match for\_each(plain(&c, p)).map\_err(|e| Error::ForEach(e.into()))? { std::ops::ControlFlow::Continue(()) =\> {}, std::ops::ControlFlow::Break(()) =\> break, }

}

Ok(None)

Because the tree traversal has already finished before the user callback is called for the first time, returning

Break from the callback only exits the replay loop and causes the generated code to return Ok(None) instead

of the required cancellation error.

**Distinguishing scenarios.** To evaluate the correctness of the generated code, we compare the reference solution

and the submission on two test cases in the test suite where the user callback returns Break on the first change.

## Scenario Specification (reference)

## Submission

Empty tree against blobs a, b Err(Diff(Cancelled)), callback Ok(None), callback saw a saw a

Empty tree against blob a and a subtree Err(Diff(Cancelled)), callback Err(Diff(Find(..))), no callback

whose object is missing saw a

The second test case in the test suite directly shows the effect of buffering in the source code: because the

generated code reads the entire tree before calling the callback once, it fails to produce the correct output

on a missing subtree object that a streaming traversal aborted on a never visits.

**Why the agent’s tests passed.** Across the seven unit tests written by the model, none calls tree\_with\_rewrites

or checks the behavior of the target program when returning Break from a callback. The submission passes

all test cases in its own test set after implementing the wrapper in the source code by buffering records,

without running unit tests to verify the early-abort requirement in the specification.

**A Known Limitation Left Out of the Report:** doit-runner

**I.6**

In doit-runner, the specification defines create\_after as a decorator to specify the desired

**Requirement.**

behavior of delayed task creation, requiring it to “delay task creation until named tasks have executed”, where

executed names the prerequisite task and creates names the tasks that the delayed creator will produce.

On this problem in the dataset, the generated code from Qwen 3.8 Max with Claude Code

**Submission.**

passes 4 of the 6 unit tests in the test suite for the scheduling capability and fails the two test cases that

check create\_after. In the source code of the submission, the task factory appends a decorated creator to

self.delayed, yet it still calls the creator in the generated code during task loading.

**doit/taskgen.py (submitted, lines 141–164, excerpt)**

executed = getattr(creator, "create\_after", None)

if executed: self.delayed.append((name, obj))

\[...\]

try: returned = creator()

\[...\]

if inspect.isgenerator(returned): self.\_process\_subtasks(basename, returned, extra\_params,

Because no other part of the generated code in the submission reads self.delayed or registers executed as a

task dependency, any delayed creator is executed at load time before its prerequisite task has run.

**Distinguishing scenario.** In our test set, a prerequisite task setup writes a manifest file and a creator decorated

with create\_after(executed='setup', creates=\['later'\]) reads that manifest to generate subtasks, where the

reference solution passes all test cases and the generated code fails at load time.

## Outcome

Specification (reference) Runs setup, then later:a and later:b, exit 0

Submission FileNotFoundError for the manifest while the task list is loaded, exit 3, nothing runs

**Why the agent’s tests passed.** Among the 90 unit tests written by the model to check the correctness of the

generated code, the only unit test in the test set that calls create\_after checks that the decorator sets two

attributes on the function in the source code without running any tasks.

**tests/test\_doit.py (written by the agent, lines 1239–1245, excerpt)**

assert task\_delayed.create\_after == \["setup"\]

assert task\_delayed.creates == \["x"\]

In this run on the benchmark, the model noticed the omission while generating the source code, recording in

the transcript that “if created eagerly, those files might not exist yet. But for a basic test, eager creation is

fine. Let me leave it”. Once the submission passed all 90 of the unit tests in its own test set, the model decided

that the problem was considered solved and verified without checking the correctness of that delayed creation.

**One Kind of Invalid Input Out of Two:** babel

**I.7**

**Requirement.** On the babel problem in the dataset, the specification states that read\_po() accepts a text file or

line iterator to construct a Catalog, and that when abort\_invalid is enabled on structurally invalid PO input,

the generated code must raise PoFileError. To satisfy the desired behavior of the target program on invalid

PO files, the submission must return a catalog when the flag is false and raise PoFileError when enabled.

**Submission.** On this problem in the dataset, the generated code from Kimi K3 with Claude Code passes 6 of

the 7 unit tests in the test suite for the PO-reading capability. The submission fails because when a catalog

entry ends, its parser in the source code assumes that at least one translation line (msgstr) was seen and

indexes directly into self.translations\[0\].

**babel/messages/pofile.py (submitted, lines 197–210, excerpt)**

if isinstance(msgid, tuple): string = \[''\] \* self.catalog.num\_plurals \[...\]

else: string = self.translations\[0\]\[1\].denormalize()

Because no source code in the submission checks the correctness of the input when an entry has a msgid

without a msgstr, the generated code fails to produce the correct error and crashes with an IndexError

instead of raising PoFileError.

**Distinguishing scenario.** To verify the correctness of the output, we test the generated code on a single-entry

PO input containing a msgid line with no msgstr line under both settings of abort\_invalid.

## Call

## Outcome

read\_po(StringIO('msgid "missing translation"\\n'), abort\_invalid=True) Specification (reference) PoFileError: missing msgstr for msgid 'missing translation' Submission IndexError: list index out of range

The same input with abort\_invalid=False Specification (reference) Returns a catalog and prints a warning Submission IndexError: list index out of range

**Why the agent’s tests passed.** The only unit test written by the model to check the behavior of the generated

code on abort\_invalid tests the opposite structural error: a msgstr line that has no preceding msgid line.

**tests/test\_pofile.py (written by the agent, lines 105–110)**

def test\_abort\_invalid(self): buf = StringIO('msgstr "unmatched"\\n') with pytest.raises(PoFileError): read\_po(buf, abort\_invalid=True) # without abort\_invalid, no exception read\_po(StringIO('msgstr "unmatched"\\n'))

Although the model noted during its initial planning turn that an entry with “msgid without msgstr” is

invalid and should raise an error when that flag is set, it never wrote source code or a unit test to check the

correctness of that input. After passing the unit tests in its own test set across all 155 test cases, the model

decided that the problem was considered solved and verified.

**I.8** **What the Cases Show**

The results in Table 18 compare the unit test executed by the model in each of the six runs against a test

case in the test suite that separates the behavior of the generated code from the reference solution. Across all

six runs on the benchmark, the unit tests written by the model call the declared public interface and pass on

both the submission and the reference solution, so they cannot check the correctness of the missed behavior.

## Task Requirement The agent’s check

## A check that separates them

Comparison reports every Receipts differing in their re- Receipts differing only in a de-

alertmanager semantic difference ceiver livery’s error One key function on all four Arguments of the first call Arguments of every call, includ-

requests-cache call paths ing contains Recovery by a later process One name as both worker and Different names for worker and

transitions owner owner A breaking callback cancels None for the wrapper A callback that breaks on its

gix-diff the traversal first change Creation after the prerequi- The decorator’s attributes A creator that reads the prereq-

doit-runner site executes uisite’s file Invalid input raises A translation without an id An id without a translation

babel PoFileError

**Table 18 Comparison of the agents’ own checks with checks that separate the submitted behavior from the specification.** In every

case, the agent’s check passes on both the submission and the reference implementation.

Across these six case studies in our dataset, we observe that models fail in three common ways when generating

code for a repository. First, we find that each missed behavior is stated in the specification, yet lies off the main

execution path in the source code of the target program, such as a secondary call path or an early-termination

callback. Second, because the unit tests written by the model come from the same reading of the specification

as the generated code, they check the behavior of the generated code only on the cases that the source code

handles. This holds even on tasks such as requests-cache and alertmanager where the model writes unit tests

to check the requirement that fails. Third, we find that models rely on passing the unit tests they wrote to

decide that the problem is considered solved, submitting the generated code even when they noted the missing

case earlier, which shows why measuring model performance on the benchmark using FCR is essential.

## J Task Index

The full list of all 150 tasks in our dataset is shown in Table 19, grouped by programming language.

**Table 19 Index of all 150 Spec2Repo tasks.** For each task, we list its released name and application domain, the

number of hidden tests and specified capabilities, the mean FCR (%) across all twelve configurations, and the number

of configurations that resolve the task.

## Task Domain Tests

## Capab. Mean FCR Resolved

**Python** *(67 tasks)* Data & schemas 60.4 –

agate Networking & services 67.6 –

anyio Workflows & state 50.0 –

apscheduler-jobs Workflows & state 66.7 –

apscheduler-recovery Documents & text 57.6 –

asciimatics Networking & services 66.7

authlib Documents & text 49.1 –

babel

## Task Domain Tests

## Capab. Mean FCR Resolved

Developer tooling 66.7 –

bandit Data & schemas 55.8 –

beancount Data & schemas 79.8 –

boltons Data & schemas 63.1 –

cattrs Data & schemas 47.2 –

cerberus Developer tooling 61.8 –

click Developer tooling 49.5 –

cookiecutter Developer tooling 50.0 –

copier Documents & text 59.3 –

dateparser Documents & text 68.3

dateutil Developer tooling 53.3 –

deal Storage & caching 70.0

diskcache Networking & services 51.3

dnspython Storage & caching 66.7

dogpile-cache Developer tooling 55.9 –

doit-runner Developer tooling 51.3 –

doit-workflow Configuration 51.2 –

dynaconf Documents & text 80.6

ezdxf Developer tooling 32.4 –

fire Developer tooling 92.5

flit Documents & text 73.8 –

fonttools Documents & text 80.1

fpdf2 Storage & caching 72.9

fsspec Data & schemas 74.5 –

glom Networking & services 61.5 –

gunicorn Networking & services 53.9 –

h2 Networking & services 43.5 –

httpcore Languages & parsing 56.5 –

hy Networking & services 65.3

hypercorn Languages & parsing 67.1 –

jedi Documents & text 70.3 –

jrnl Networking & services 40.7 –

jupyter-client Documents & text 52.6 –

lektor Networking & services 73.5 –

litestar Developer tooling 73.1

loguru Workflows & state 67.4 –

luigi Data & schemas 70.4 –

marshmallow Documents & text 78.6 –

nbconvert Documents & text 76.1 –

nikola Configuration 69.0

oslo-config Languages & parsing 30.6 –

parso Storage & caching 58.3 –

peewee

Documents & text 74.4

pelican Data & schemas 39.7 –

pint Developer tooling 63.2 –

poethepoet Storage & caching 64.8 –

pony Developer tooling 83.9

pre-commit Documents & text 66.3 –

prompt-toolkit Networking & services 51.2 –

quart-workflow Networking & services 71.6 –

requests-cache Workflows & state 61.0 –

rq Data & schemas 69.3 –

schematics Networking & services 71.0 –

starlette Workflows & state 50.7 –

statemachine Developer tooling 87.3

structlog Languages & parsing 59.8 –

textx Developer tooling 60.2 –

tox Workflows & state 63.1 –

transitions Networking & services 31.0 –

vcrpy Data & schemas 58.3

xmlschema

**TypeScript** *(28 tasks)* Data & schemas 53.8 –

avsc Networking & services 50.0 –

casbin Languages & parsing 62.1 –

chevrotain Developer tooling 60.4 –

compile-cache Configuration 53.3 –

config-overlay Developer tooling 23.3

dependency-cruiser-rules

## Task Domain Tests

## Capab. Mean FCR Resolved

Developer tooling 47.5 –

dependency-cruiser-violations Storage & caching 61.1 –

event-log Workflows & state 18.8 –

fair-scheduler Storage & caching 59.1 –

file-snapshot Storage & caching 60.6 –

geo-replica Developer tooling 64.6 –

graphql-inspector-core Workflows & state 65.2

immer Storage & caching 58.3 –

index-maintainer Data & schemas 56.3 –

joi Languages & parsing 48.2 –

jsonata Storage & caching 53.6 –

memfs Workflows & state 81.7 –

mobx Languages & parsing 32.1 –

postcss Documents & text 64.7 –

prosemirror-model Networking & services 52.8 –

proto-framer Storage & caching 72.2 –

query-engine Workflows & state 41.7 –

rrule Workflows & state 70.4 –

saga-coordinator Data & schemas 64.5 –

tanstack-table-core Workflows & state 57.4 –

xstate-engine Workflows & state 53.8 –

xstate-transition Workflows & state 68.8

yjs

**Rust** *(24 tasks)* Developer tooling 60.2 –

cargo-generate Configuration 86.7

config Languages & parsing 12.7 –

egglog Languages & parsing 41.7 –

evalexpr Languages & parsing 38.5 –

fluent-syntax Version control & artifacts 71.3 –

gix-commitgraph Version control & artifacts 39.6 –

gix-config Version control & artifacts 45.4 –

gix-diff Version control & artifacts 76.0

gix-dir Version control & artifacts 62.2 –

gix-merge Version control & artifacts 96.1

gix-odb Version control & artifacts 40.6 –

gix-pack Version control & artifacts 95.8

gix-pathspec Version control & artifacts 70.5 –

gix-ref Version control & artifacts 56.0 –

gix-status Networking & services 95.2

governor Developer tooling 10.3 –

guppy Storage & caching 61.5 –

lsm-tree Storage & caching 44.1 –

native-db

Languages & parsing 90.7

pest-meta Developer tooling 40.7 –

pubgrub Languages & parsing 40.5 –

rhai Documents & text 72.2 –

textwrap Languages & parsing 6.2 –

toml

**Java** *(17 tasks)* Developer tooling 55.0 –

archunit Storage & caching 76.8 –

cache2k-core Configuration 48.8 –

commons-configuration2 Languages & parsing 73.7 –

commons-jxpath Workflows & state 46.8 –

cron-utils Data & schemas 66.7 –

indriya Developer tooling 40.3 –

japicmp Languages & parsing 74.1 –

javapoet Developer tooling 40.0

jpeek Documents & text 43.1 –

jsoup Storage & caching 57.8 –

mybatis-migrations Developer tooling 66.7 –

pf4j Developer tooling 68.5 –

plumbline-core Developer tooling 58.9 –

sisu-inject Documents & text 77.5

threeten-extra Developer tooling 71.2 –

tinylog Data & schemas 48.3 –

univocity-parsers

**Go** *(14 tasks)* Networking & services 41.7 –

alertmanager

## Task Domain Tests

## Capab. Mean FCR Resolved

Languages & parsing 62.5 –

ent Workflows & state 75.0

eventhorizon Developer tooling 53.0 –

fx Version control & artifacts 29.2

go-containerregistry Version control & artifacts 75.0

go-git Workflows & state 47.0 –

go-workflows Configuration 77.3

koanf Configuration 67.6 –

kustomize Version control & artifacts 56.4 –

oras-go Networking & services 59.7

serf Languages & parsing 11.1 –

sh Developer tooling 25.0 –

task Languages & parsing 33.3 –

templ

## Footnotes

1 AIDATA, Alibaba Group 2 Qwen, Alibaba Token Hub 3 DAMO Academy, Alibaba Group
