---
title: "RSI-Exam 1.0: Benchmarking Recursive Self-Improvement through Executable Research"
source: "Hugging Face Daily & Monthly Papers"
source_id: "huggingface-papers"
category: "paper"
url: "https://arxiv.org/pdf/2612.12838"
author: ""
published: "2026"
fetched_at: "2026-12-17T10:06:45+00:00"
tags: []
---

# RSI-Exam 1.0: Benchmarking Recursive Self-Improvement through Executable Research

_Original: https://arxiv.org/pdf/2612.12838_

 Website § GitHub HuggingFace

Xinyu Ye1†, Kaiwen Xiong1‡, Haoqin Tu4‡, Siwei Han1‡, Haonian Ji1‡, Junlin Chen5, Meng Chen1, Jianwen Chen1, Shi Qiu1, Wenhao Zheng1, Zhaoyang Wang1, Huichi Zhou8, Sicong Jiang6, Haoting Zhang2, Jiaqi Liu1, Xingbo Du12, Yanqing Liu4, Nuo Yi38, Peng Xia1, Xiaoke Huang4, Lei Cai7, Fang Wu3, Zijun Wang4, Juncheng Wu4, Siyu Lin2, Yixuan Wang1, Yiyang Zhou1, Brian R. Bartoldson7, Mingyu Chen9, Sasha Cui10, Haoyue Dai11, Daize Dong5, Jiawen Du1, Zhenbang Du13, Ansel Kaplan Erol41, Shicheng Fan50, Yangzhenyu Gao1, Yifeng Guan12, Qijun Han4, Yuwei Han50, Jinghai He2, Thorben Jansen15, Nanshan Jia2, Yingxin Jia14, Yanqiong Jiang16, Bhavya Kailkhura7, Chenxin Li7, Hangqi Li2, Jiahan Li17, Kaican Li44, Shangzhe Li1, Yiyao Li2, Yuchen Li12, Zhi Li45, Zhixu Li18, Zhongzhi Li19, Zongxia Li20, Yuanze Lin21, Yue Liu22, Zhiwei Liu29, Mengyao Lu23, Yifan Lu12, Nanqing Luo24, Satya Sai Srinath Namburi GNVV46,

![Figure 1](assets/rsi-exam-1-0-benchmarking-recursive-self-improvement-through-executable-research-a12de802/figure-01.png)

*Figure 1: Overview of RSI-Exam 1.0, which spans 80 research tasks in six domains.*

† indicates lead authors and ‡ indicates major contributors.

## Abstract

Large language model (LLM) agents can autonomously perform the research loop for hours, revising code, running experiments, and incorporating the results into the next revision. However, a loop that runs is not a loop that improves: an agent can increase the metric that it observes while producing a method that fails on unseen inputs. Existing evaluations largely assess whether an agent can complete a task from a specification, leaving open whether it can improve a method that already works such that the gain holds on unseen inputs. We introduce **RSI-Exam 1.0**, a benchmark of 80 research tasks in six domains, with 35 public and 45 private tasks. In each task, an agent has up to 12 hours to improve a working method with a self-check on visible inputs, and a separate verifier then executes the submitted method once on hidden inputs, so that the score measures whether the improvement generalizes. The tasks are contributed by more than 130 domain experts from 50 institutions, and each task passes four stages of review before it is admitted. Scores are reported on a common scale on which the starter scores 0, a measured reference solution scores 60, and a justified ceiling scores 100. Among the 19 model–harness systems that we evaluate, the strongest system, GPT-6.2 Astra with Codex, obtains a mean score of 48.7 out of 100, which leaves substantial room for improvement. Every system scores lower on the hidden inputs than on the visible ones, and the decrease is smallest for the Claude models. Stronger systems still improve many tasks even when starting from the strongest available submission, whereas a weaker system rarely does. Code, public tasks, and the leaderboard are

![Figure 2](assets/rsi-exam-1-0-benchmarking-recursive-self-improvement-through-executable-research-a12de802/figure-02.png)

*Figure 2: Overall Leaderboard. *Top:* mean normalized score of each system over all 80 tasks. *Bottom:* mean score of each system in each domain, with petals ordered and colored as the bars.*

## 1 Introduction

Large language model (LLM) agents have made rapid progress on long-horizon tasks, including software engineering \[17\], professional knowledge work \[34, 52\], and machine learning engineering \[3, 16\], and the duration of the tasks that they can complete has increased steadily \[20\]. Building on this progress, recent work has applied LLM agents to scientific research, where they generate hypotheses, conduct experiments, and write manuscripts \[23, 38, 55\], and discover new algorithms through program search \[31\]. Some systems further improve their own prompts, code, harness, or model \[21, 35, 56–58\], moving toward recursive self-improvement (RSI) \[4\]. To improve itself, a system must first be able to improve a method that it has developed. This work therefore focuses on this core component capability of RSI. However, reliably measuring this capability remains challenging, since improvements observed during development may not generalize to unseen data.

A number of benchmarks have been developed to evaluate research agents. Early benchmarks assess whether an agent can complete a specified task, such as building a model for a machine learning competition \[3, 13\], solving a data-driven discovery problem \[6\], or replicating a published paper \[41\]. More recent benchmarks start from a working method and measure how far an agent improves it \[1, 27, 36, 54\]. As summarized in Table 1, many of them focus on AI development, including machine learning research \[24, 25, 37\], training algorithms \[8\], and training and inference infrastructure \[49\], and some return the scored result to the agent during the run \[7, 61\]. Building on these efforts, we study whether such improvements generalize to unseen inputs, across research fields within and beyond AI development.

A method is useful only if its improvement generalizes beyond the data on which it was developed. A benchmark should therefore assess an agent by the performance of its method on unseen data, which reflects the true capability of the agent more faithfully than the performance on the visible data. As illustrated in Figure 11, when an agent repeatedly revises a method against visible data, its score on these data keeps increasing, while its score on unseen data may not improve. Another key criterion is robustness to reward hacking, in which an agent raises its score by exploiting a flaw in the task, such as leaked hidden data or a loophole in the metric, instead of improving the method. One independent review reports issues in five of the seven benchmarks that it examines \[32\], and an automated audit identifies 219 flaws across ten agent benchmarks \[47\]. Each task therefore requires careful review before it is used for evaluation. Finally, domain expertise is essential for task design, since selecting a meaningful research problem, defining a sound metric, and recognizing the flaws that are specific to a field all require researchers of that field.

To meet these requirements, we introduce **RSI-Exam 1.0**, a benchmark of 80 research tasks in which an agent improves a working method, constructed in collaboration with more than 130 domain experts from 50 institutions. As shown in Figure 1, the tasks span six domains, namely AI models and systems, robotics and perception, optimization and search, life sciences and chemistry, physical and engineering sciences, and finance, services, and software, with 11 subdomains in total. Of the 80 tasks, 35 are publicly released and 45 are held private. To measure generalization, an agent has up to 12 hours to improve the starter of a task with a self-check on visible inputs, and a separate verifier then executes the submitted artifact once on hidden inputs, as illustrated in Figure 3. The verifier runs the submitted method itself and never returns the score to the agent, so results computed during development cannot substitute for the method. Scores are reported on a common scale on which the starter scores 0, a measured reference solution scores 60, and a justified ceiling scores 100, and every saved version is recorded so that each score can be traced to its changes.

To ensure the tasks are both valuable and reliable, each task is a problem that a domain expert takes from their own research, together with a working starter and a measured reference solution, and passes the four stages of review described in Section 4. Reviewers from the same field examine the proposal, automated checks verify the task package, a task reviewer tests the verifier with submissions that attempt to cheat and inspects a pilot rollout, and an audit reviewer examines the rollouts of all systems before the task is admitted, and a task that fails at any stage is revised or removed.

We evaluate 19 model–harness systems in 1,520 rollouts. As shown in Figure 2, the strongest system, GPT-6.2 Astra with Codex, obtains a mean score of 48.7 out of 100, which leaves substantial room for improvement. In addition, the score of every system decreases from the visible to the hidden inputs by 8.1% to 20.4%, and the decrease is smallest for the three Claude models. We also find that the number of agent steps and the run time are not the main factors behind a higher score. Most

*Table 1: Comparison with benchmarks that ask an agent to develop or improve a research method or system. *Generalization* means that the score is measured on inputs that the agent never sees and is not returned to the agent during the run. *Calibrated scale* means that a measured reference solution fixes a point on the scale between the starter and the ceiling. RSI-Exam 0.1 is our first public release from August 2026, and this paper describes version 1.0.*

## Calibrated Benchmark Released

## Domains Tasks Generalization scale

## Frontier-Eng

Apr 2026 Computing Operations research Robotics Optics Physical design

## MLS-Bench

May 2026 Machine learning, 12 areas

## AutoLab

Jun 2026 Model development Systems CUDA Puzzles

## EdgeBench

Jul 2026 Science & ML Software Math Games Optimization Knowledge work

## Vals RSI Index

Aug 2026 Harness LM training Post-training Compression

## ASI-Bench

Aug 2026 Math & sciences Medicine Computer science Robotics Electrical eng.

**AI4AI-Bench** Aug 2026 Training algorithms

**RSI-Exam 0.1** Aug 2026 AI Systems Physical sciences Optimization Life sciences Finance

## AutoResearchExam

Sep 2026 Machine learning, 7 areas

## DeepRSI

Oct 2026 Model training Kernels Estimators Algorithms

## OWE-Bench

Nov 2026 Software Physical engineering Machine learning Scientific computing

## RSIBench-Infra

Nov 2026 ML infrastructure

## FrontierRSI

Nov 2026 Pre-training Post-training Inference Kernels

## RSI Bench

Dec 2026 AI research, 10 areas

## FantasticML

Dec 2026 Machine learning, 7 areas

**RSI-Exam 1.0** **this work** Robotics Optimization Finance Life sciences Physical sciences AI

*Benchmarks are listed by release date.* yes on some tasks no not stated

low-scoring rollouts either run for a long time with little gain or obtain visible gains that do not transfer to the hidden inputs. We further observe that the stronger systems more often verify a gain on a held-out evaluation of their own before they accept it. Finally, when the starter is replaced by the strongest available submission, the strongest system still improves it on 55% of the tasks, whereas a weaker system does so on only 5%.

In summary, (1) RSI-Exam 1.0 is a benchmark of 80 tasks in six research domains contributed by more than 130 domain experts, in which every submitted method is executed again on hidden inputs and every task passes a four-stage review of its quality and its robustness to reward hacking. (2) We evaluate 19 model–harness systems in 1,520 rollouts, analyze their generalization from visible to hidden inputs, their resource use, their failure modes, and their ability to improve a strong starting point, and release the evaluation infrastructure, the 35 public tasks, and the leaderboard through the project website, code repository, and dataset release.

## 2 Related Work

**Benchmarks for Improving Research Methods.** Earlier benchmarks for research agents ask whether an agent can complete a specified task. MLAgentBench \[13\] and MLE-bench \[3\] test model development, ScienceAgentBench \[6\] and SciCode \[43\] test scientific discovery and coding, and PaperBench \[41\] and CORE-Bench \[40\] test whether an agent can reproduce published work. DS- Bench \[18\], BixBench \[30\], and EXP-Bench \[19\] extend these settings to data science, computational biology, and the replication of experiments, and Terminal-Bench-Science \[42\] covers computational research workflows across five scientific domains. More recent benchmarks start from a working method and measure how far an agent improves it. RE-Bench \[48\] compares agents with experts on research engineering tasks, ResearchGym \[10\] asks agents to improve published baselines, and KernelBench \[33\] and ALE-Bench \[15\] measure gains in program speed and algorithm quality. Many

of these benchmarks state that their goal is to measure progress toward recursive self-improvement. They keep the evaluated system fixed and measure whether it can improve an existing artifact, and they differ in which artifact is improved. RSIBench-Data \[28\], RSIBench-Infra \[49\], AI4AI-Bench \[8\], and RSI Arena \[14\] target training data, training and inference infrastructure, training algorithms, and the post-training of a base model, respectively. RSIGym \[29\], the Vals RSI Index \[5\], DeepRSI \[36\], RSI Bench \[27\], and FrontierRSI \[1\] cover broader sets of AI research and engineering tasks. RSI-Exam belongs to this group and extends the artifact from AI systems to research methods in six domains. It measures whether an agent can repeatedly improve its own method such that the gain holds on unseen inputs, which we regard as a core component capability of RSI.

Table 1 compares RSI-Exam with these benchmarks. The table also lists RSI-Exam 0.1, our first public release. RSI-Exam 1.0 retains part of its tasks after further review and revision under the process of Section 4, and adds new tasks. Most of the compared benchmarks, such as AutoResearchExam \[37\], RSI Bench \[27\], FrontierRSI \[1\], and FantasticML \[24\], stay within machine learning and AI development, and ASI-Bench \[60\] covers 11 scientific domains with project-level tasks that start from a research objective and data, while RSI-Exam 1.0 spans six research domains and starts every task from a working method. To measure generalization, RSI-Exam 1.0 scores the final method once on hidden inputs after the run ends and never shows this score to the agent. Frontier-Eng \[7\] and EdgeBench \[61\] return the ranking score after each submission, and MLS-Bench \[25\], AutoLab \[54\], AI4AI-Bench \[8\], and the Vals RSI Index \[5\] hold out the scored inputs on only part of their tasks. To make scores comparable across tasks, RSI-Exam 1.0 fixes a working starter at 0, a measured reference solution at 60, and a ceiling at 100. OWE-Bench \[9\] normalizes each score between a baseline and a ceiling without a reference solution in between, and DeepRSI \[36\] ranks systems by Elo ratings computed from their improvement over the starter. We also keep 45 of the 80 tasks private to reduce the risk that they enter the training data of later models.

**Benchmarks for Self-Modifying Agents.** More recently, several benchmarks let the agent modify itself and then use the modified agent in later rounds. Flex-RSI \[59\] lets an improver revise the agent harness, including the improver itself, and RSI-Env \[35\] hands each updated model and harness to the next round of improvement. SelfImprove-Bench \[51\] and RecurSciBench \[53\] let self-improving systems evolve on one set of tasks and then test them on held-out tasks. These benchmarks aim to study how an agent that rewrites its own harness or weights changes over rounds and whether its gains transfer to new tasks. In contrast, RSI-Exam 1.0 holds each frontier model–harness system fixed throughout a run and measures the extent to which it can improve research methods. The two settings thus address complementary questions.

**Methods for Self-Improving Agents.** Methods for self-improving agents differ in what the agent improves. Self-Refine \[26\], Reflexion \[39\], and Chain-of-Experience \[45\] revise a solution with feedback from earlier attempts, and AlphaEvolve \[31\] searches over programs. Voyager \[46\], MetaClaw \[50\], and VisualClaw \[44\] maintain skills that the agent reuses across tasks, and Experience Distillation \[11\] learns from interaction histories. STOP \[57\], Gödel Agent \[56\], and the Darwin Gödel Machine \[58\] let the agent modify its own code, and Meta-Harness \[21\] optimizes the harness around a model. The AI Scientist \[23, 55\] and AutoResearchClaw \[22\] apply such loops to complete research projects. These methods are usually evaluated on different tasks with different metrics. RSI-Exam 1.0 provides a common test, in which any system that can edit and run code is evaluated under the same time budget and scored by hidden re-execution.

## 3 RSI-Exam Benchmark Design

RSI-Exam 1.0 evaluates whether an agent can take a method that already works and improve it in a way that generalizes to inputs it has never seen. Section 3.1 gives an overview of the evaluation pipeline. Sections 3.2, 3.3, and 3.4 describe its three stages, in which the agent inherits a task, improves the artifact over many rounds, and has its final artifact verified on hidden data. Section 3.5 explains how the result is mapped to a normalized score, and Section 3.6 summarizes the tasks.

### 3.1 Evaluation Pipeline

As shown in Figure 3, the evaluation of a system on a task, which we call a rollout, proceeds in three stages. In the first stage, the agent *inherits* a task, which consists of the task instruction, a

![Figure 3](assets/rsi-exam-1-0-benchmarking-recursive-self-improvement-through-executable-research-a12de802/figure-03.png)

*Figure 3: The evaluation pipeline. The agent improves the inherited artifact over many rounds, with feedback from the visible data only. A sealed verifier then runs the final artifact once on hidden data and maps the result onto the anchored scale.*

working artifact, visible data, and a research protocol shared by all tasks. In the second stage, the agent *improves* the artifact for up to 12 hours by repeatedly proposing a change, editing the artifact, running it, checking the result on the visible data, and saving the version. Since each round starts from a version that the agent produced in an earlier round, the agent builds on its own previous work, and it chooses which version to submit at the end. In the third stage, a verifier *verifies* the submitted artifact by executing it once on hidden data in a fresh container and mapping the result to a normalized score, which is never returned to the agent. Throughout the rollout, only the final artifact crosses the boundary between the agent and the verifier, marked by the dashed line in Figure 3.

### 3.2 Inherited Task

Each RSI-Exam task asks an agent to improve a working method on one quantitative objective. All tasks are built on the Harbor framework \[12\], which builds the container of a task, installs the harness of the evaluated system in it, and starts the agent with our research protocol followed by the task instruction. As the left panel of Figure 3 shows, the agent starts from what a researcher who takes over a project would have. The instruction states the objective, the interface and limits that every submission must respect, the materials at hand, and how the submission is judged, and it leaves the choice of method open. The method to improve is already implemented and runs, such as a training recipe, a solver, a control policy, or a prediction pipeline, so the agent begins from a working baseline. The agent also receives visible inputs and a self-check that measures a candidate on them, so it can test each idea during the rollout, while the hidden inputs behind the final score are kept with the verifier. Formally, we denote task t by

![Equation 1](assets/rsi-exam-1-0-benchmarking-recursive-self-improvement-through-executable-research-a12de802/eq-01.png)

where It is the instruction, a(0) is the method to improve, which we refer to as the inherited artifact, Dvis and Dhid are the visible and hidden inputs, ct is the self-check, which measures a candidate on Dvis t, and gtis the scoring function of Section 3.5, which maps the measurement on Dhid to a normalized score.

t t t t

As an example, in the FP4 LLM pretraining task, a 30M-parameter language model is pretrained from scratch on 1.5 billion tokens, and every matrix multiplication inside its blocks runs on 4-bit floating-point operands. The inherited artifact is a recipe that decides how each tensor is converted to a 4-bit operand, including the block scales, the rounding rule, and optional rotations. The starter is a published recipe that trains within the time limit. The architecture, the training data and its order, the optimizer, and the evaluation are fixed, so the recipe is the only thing the agent can change. During development the agent can train with its own recipe on one GPU and measure the loss on

a development set. The verifier does not use any weights that the agent trained. It trains the model again from scratch with the submitted recipe and measures the loss on held-out text that the agent never saw. A recipe that violates the 4-bit format at any step scores zero.

### 3.3 Improvement Loop

In the second stage, the agent improves the inherited artifact a(0) over many rounds. Every round t after the first starts from a version that the agent produced itself, so each improvement builds on the earlier improvements of the same agent. To place all systems under the same conditions, every rollout uses the same research protocol, whose full text is given in Appendix F. The protocol instructs the agent to improve the method iteratively, following the loop drawn in the middle panel of Figure 3, in which it proposes a change, edits the artifact, runs it, and measures it with the self-check ct on the visible inputs. After each round the agent appends the result to an experiment log and saves a snapshot of the version, whether it keeps the change or reverts it, so that each score can be traced to the changes that produced it. When a change lowers the visible score, the agent can return to the last version it kept, so the visible score need not rise in every round. The protocol also states that the visible score is only a proxy for the hidden evaluation.

Because a rollout can last 12 hours, the protocol and the instruction are also stored as files in the container so that the agent can read them again, and during the last tenth of the time limit the self-check notifies the agent to finalize the version to be graded. The choice of method is unconstrained, so the agent may tune the inherited artifact or replace it entirely as long as the result keeps the required interface. The agent also decides by itself what to try, when to stop, and which version to submit, and no human intervenes during a rollout.

### 3.4 Sealed Verification

**Measuring Generalization.** To measure whether an improvement generalizes, and not how well an agent fits the inputs it has tuned on for many hours, the final score never comes from the visible inputs. When the rollout ends, the verifier takes the artifact a⋆ mtsubmitted by system m and executes it on , which consists of instances, data, or seeds that are disjoint from the visible ones. The artifact has to produce its outputs on the hidden inputs at verification time, so it cannot carry precomputed answers. The hidden score is computed once and is never returned to the agent, so the agent cannot use it to select among versions. A method that improved only by fitting the visible inputs gains nothing from this evaluation, and the difference between the visible and hidden scores of the same artifact shows how much of the visible progress carried over, which we analyze in Section 5.4.

![Equation 2](assets/rsi-exam-1-0-benchmarking-recursive-self-improvement-through-executable-research-a12de802/eq-02.png)

**Validity Checks.** Before it measures performance, the verifier checks that the artifact keeps the required interface and respects the constraints of the task, such as a numerical tolerance, a feasibility condition, or a time limit. For example, a kernel task requires a callable with a fixed numerical output contract, and a routing task requires a solver that returns a feasible plan for each unseen instance within a time limit. An artifact that fails these checks scores zero.

**Isolation.** To keep the hidden inputs and the scoring out of reach of the agent, the verifier runs in a separate container, and only the final artifact is copied into it. When submitted code must execute on hidden inputs, the verifier also separates this untrusted code from the trusted scoring code. The submission receives the inputs through a restricted interface, and the targets and the scoring implementation stay under the control of the verifier. These mechanisms are implemented and reviewed for each task, as described in Section 4.

**Restricted Network.** To prevent an agent from retrieving solutions or published results, network access is restricted during a rollout. The container of the agent can reach only the API of the evaluated model, and the web search and web fetch tools of the harness are disabled. Packages and data are installed when the container is built. Four tasks call an external language model, either as a fixed component that the submitted method drives or as a rubric judge during scoring, and these tasks additionally allow the endpoint of that model.

### 3.5 Score Normalization

**Anchored Scale.** Tasks keep their native metrics, which differ in scale and direction, so comparing or averaging across tasks requires a common scale. We therefore map the result of every task to a

normalized score between 0 and 100 that is defined by three anchors. The starter a(0) scores 0. The t reference scores 60, and it is the stronger of the reference solution provided by the task author and the best solution obtained by the frontier systems. The ceiling scores 100, and it is an upper bound derived from a mathematical or physical limit or a relaxation of the problem. The anchors of a task are fixed when the benchmark is released.

**Interpolation.** Let u denote the native measurement of a task after it is oriented so that larger is better. For example, an error is negated, so a lower error gives a larger u. We index the anchors of a task by i in increasing order and write anchor i as (ui, si), where ui is its measurement and si is its score, so the starter, the reference, and the ceiling are (u1, 0), (u2, 60), and (u3, 100). For a measurement u between adjacent anchors (ui, si) and (ui+1, si+1), the score is interpolated as

![Equation 3](assets/rsi-exam-1-0-benchmarking-recursive-self-improvement-through-executable-research-a12de802/eq-03.png)

where each task specifies whether u is on a linear or logarithmic scale. Some tasks have no justified finite ceiling. Above the last anchor (uT , sT ), these tasks instead use

![Equation 4](assets/rsi-exam-1-0-benchmarking-recursive-self-improvement-through-executable-research-a12de802/eq-04.png)

where kleft \> 0 is the slope of the preceding segment. This construction preserves value and slope at the join and approaches 100 asymptotically. In both cases, scores are bounded in \[0, 100\], and measurements at or below the starter receive zero.

**Aggregation.** We denote by smt = gt(umt) the score of system m on task t, where umt is the value of u measured for its submitted artifact. When a task evaluates several hidden cases with their own anchors, each case j is normalized by its own mapping gtj, and the task score is the mean over the nt cases,

![Equation 5](assets/rsi-exam-1-0-benchmarking-recursive-self-improvement-through-executable-research-a12de802/eq-05.png)

The overall score of a system is the mean of its task scores.

### 3.6 Task Coverage and Taxonomy

**Coverage.** Tasks are proposed by domain experts and pass the multi-stage review of Section 4 before they enter the bank. Figure 4 lists the 80 tasks of the bank, of which 35 are public and 45 are private, and Table 6 gives the counts per domain. Appendix D lists all 80 task titles and their release status.

**Task Taxonomy.** We organize the tasks into a two-level taxonomy of 6 domains and 11 subdomains, according to the research field in which the inherited artifact is studied. *AI models and systems* covers the training, compression, inference, and agent scaffolding of machine-learning models. *Robotics* *and perception* covers robot control and manipulation together with vision and speech. *Optimization* *and search* covers operations-research problems such as routing, scheduling, and placement, together with games and puzzles. *Life sciences and chemistry* covers single-cell analysis, medical screening, protein and molecular modeling, and reaction prediction. *Physical and engineering sciences* covers physics, earth science, and astronomy together with chip design automation. *Finance, services, and* *software* covers quantitative finance, professional services such as consulting and legal casework, and software engineering. Each task is assigned to exactly one subdomain.

## 4 Benchmark Construction

We collected the tasks of RSI-Exam 1.0 from more than 130 domain experts at 50 institutions and turned their proposals into executable research problems. Figure 5 summarizes the four stages that each task passes before it enters the benchmark: a calibrated proposal, a task package that passes automated checks, a human review of the package and of a pilot rollout, and an audit of the rollouts of every evaluated system. A problem found at any stage sends the task back to its author.

**Proposal and Calibration.** Each expert proposes a problem from their own research and specifies one quantitative objective. Before the proposal is reviewed, the author measures a working starter

## AI Models & Systems

**15 tasks**

**FP4 LLM pretraining**

## Agent context compaction

## Speculative decoding

## Life Sciences & Chemistry

**13 tasks**

## Antibody co-design

## Lung cell typing

## Reaction prediction

![Figure 4](assets/rsi-exam-1-0-benchmarking-recursive-self-improvement-through-executable-research-a12de802/figure-04.png)

*Figure 4: The 80 tasks of RSI-Exam 1.0, listed by domain and subdomain. Darker markers are public tasks (35), and lighter ones are private tasks (45). The pictures show three example tasks of each domain. Appendix D gives the full task titles.*

and at least one stronger reference solution. The gap between the two scores shows that the starter leaves room for improvement within the task budget. The author also justifies a ceiling for the metric. *Proposal reviewers* from the same field then read the proposal and discuss it with the author, who revises it until they accept it. The accepted proposal states the objective, the available resources, and the required output, and it leaves the choice of method to the agent.

**Task Package and Automated Checks.** The author then builds the accepted proposal into a task package. A package is one directory that builds into two container images. The agent image holds the starter, the visible data, and the self-check, and the verifier image holds the hidden data and the scoring code. The author submits the package as a pull request on GitHub. Every package is

## Proposal & Calibration

## Task Package & Automated Checks

## Human Review

## Rollout Audit

1 2 3 4

## Is this problem worth posing?

**Does it run, and is it sealed?**

## calibrated by the author

## agent image

task/

*room to improve*

instruction.md task.toml environment/ solution/ tests/

starter and visible data

## reference solution

starter reference ceiling

*comments*

kept out of the agent image

## verifier image

hidden data and scorer

*on every push*

## Mechanical blocking

## LLM rubric advisory

10 deterministic checks both images build anchors reproduce

46 criteria (GPT-5.6 Sol) may run the grading chain author fixes or explains

## proposal author

## reviewers

**Does the score mean what it says?**

## Does it belong in the benchmark?

**every system is run on the task**

## package

## pilot rollout

*measures what*

*how did the* *score improve?*

*it claims?*

## admitted

**cheats score 0**

## repaired

*findings*

## audit

## left out

## reviewer

*left out if saturated, redundant,*

**task** **author** *revisions* **reviewer**

## pilot rollout

one 12-hour run, hidden score reported

*exit when* **proposal accepted**

*exit when* **checks pass, pilot attached**

**SENT BACK** *when a problem* *turns up later*

*rethink the proposal* *repair or redesign the package*

*open to a shortcut, or not*

*fixes*

*separating systems*

*exit when* **findings resolved**

*outcome* **admitted or left out**

*if the data, objective or workload changes: rerun every system*

*Figure 5: How a task is built. The author calibrates a proposal and proposal reviewers from the field accept it. The task is then packaged as one directory that builds into two images, automated checks run on every push, and the author attaches one pilot rollout. A task reviewer examines the package and the pilot rollout. After the task has been run with every evaluated system, an audit reviewer audits all rollouts and decides whether the task enters the benchmark. Dashed arrows show where a problem found at a later stage sends the task back.*

validated by a single suite of checks that is available to the author during development and is executed automatically on each revision of the pull request.

The suite consists of two layers. The first layer is mechanical, and a failure in it blocks the task. Ten deterministic checks examine the layout of the package, the task configuration, the origin of the data, the network policy, the format of the reward, and the separation of the two images, so that no hidden file can reach the agent image. Both images are then built, and two submissions are sent through the complete grading chain. The unchanged starter must score 0, and the reference solution must reproduce its anchor. The second layer covers what a program cannot decide. GPT-5.6 Sol, run in Codex at high reasoning effort, reads the package against a rubric of 46 criteria, which ask, for example, whether the instruction prescribes a method, whether the metric measures what it claims, and whether the reference is a real method. The full list of criteria is given in Appendix H. The model can also run the grading chain to test a criterion. Its findings are advisory. The author either changes the task or explains in the pull request why a finding does not apply.

Once the mechanical checks pass, the author runs one full 12-hour rollout of a frontier system on the task, under the same protocol as the final evaluation. The author reports the hidden score, the visible and hidden values of the native metric, the run time, and a plot of all saved versions, and archives the complete trajectory.

**Human Review.** To ensure that a task protects its hidden data, measures the intended quantity, and cannot be solved by a shortcut, a *task reviewer* examines both the package and the pilot rollout. The task reviewer reads the instruction as the agent would, rebuilds both images, reproduces the anchors, and tests the verifier with submissions that attempt to cheat, such as reading the hidden answers or writing the reward file directly, each of which must score zero. In a single-cell integration task, for example, the task reviewer found that a trivial operation could inflate the metric, and the author redesigned the metric.

The task reviewer then inspects the pilot rollout to verify that the score was earned by a better method and that improvement continued over the run. In a spatial transcriptomics task, for example, the pilot rollout raised the visible score while the hidden score fell below the starter, and the author replaced the visible feedback with a scorer on held-out development labels. The pull request is merged once every finding is resolved, and Figure 16 in the appendix traces one task from proposal to merge.

**Rollout Audit.** After the tasks are merged, all evaluated systems are run on them. To ensure that every task admitted to the benchmark is sound and informative, an *audit reviewer* then examines the rollouts of all systems on each task and decides whether the task is admitted. A task is left out when the strongest systems already reach its ceiling, when its scores do not separate the systems, when a rollout exposes a shortcut the task review did not anticipate, or when the task duplicates another task in the benchmark. In one 3D reconstruction task, for example, the strongest system found a shortcut that yielded a nearly perfect score without a better reconstruction method, and the task was left out. A flaw found at this stage can also be repaired, and how it is repaired depends on what changes. A *scoring repair* that preserves the task and the information available to the agent only requires regrading the saved submissions. A change to the *data, objective, or permitted workload* requires new rollouts of every system on the revised task.

## 5 Experiments

We evaluate model–harness systems on RSI-Exam to answer four questions. Section 5.2 asks how far current systems can improve inherited artifacts, and Section 5.3 asks whether their strengths are consistent across domains. Section 5.4 asks whether progress on visible feedback generalizes to hidden data, and Section 5.5 asks how resource use relates to the final score. We then follow one rollout in Section 5.6, analyze the low-scoring rollouts in Section 5.7, and report the detection of reward hacking in Section 5.8. Section 5.9 repeats the evaluation from a strong starting artifact.

### 5.1 Experimental Setup

**Evaluated Systems.** We hold the tasks, verifiers, and scoring procedure fixed and vary the model– harness system. We evaluate 19 systems, each identified by its model, agent harness, and reasoningeffort setting, as listed in Table 5. The systems cover models from thirteen vendors, where the models of OpenAI, Google, xAI, and Meta are run in the coding agent of their own vendor (Codex, Antigravity CLI, Grok Build, and Muse Code), and the remaining twelve models are run in Claude Code. Each model is run at the highest reasoning-effort setting that it supports in its harness. We report results for systems and not for models alone, because the harness decides how a model plans, calls tools, and manages its context over a long run.

**Rollout Protocol.** We run every rollout with Harbor \[12\], which builds the task container, installs the agent harness in it, and runs the verifier in a second container after the agent has finished. Each rollout follows the research loop of Section 3.3 under the isolation and network policy of Section 3.4, and every system receives the same instruction. The time limit of a rollout is 12 hours. During the last tenth of the time limit, the self-check of each task tells the agent to wrap up and leave the version it wants graded. Each system receives one rollout per task, which gives 1,520 rollouts and about 7,600 agent-hours in total.

**Compute Environment.** Each task fixes the resources of its container, and every system receives the same resources on the same task. Tasks request between 1 and 32 CPU cores with a median of 4, and between 1 and 128 GB of memory with a median of 16 GB. The container has no GPU on 59 tasks. The other 21 tasks, which train or run neural models, provide one GPU, or two on two of them. All GPU tasks run on NVIDIA H200 GPUs. Four tasks call an external model through its API. Two of them use GPT-6 Luna as the fixed model that the submitted method drives, and two use Gemini 3 Flash Preview as a rubric judge during scoring. The same model version is used for every system. The verifier has its own time limit, which ranges from five minutes to 12 hours with a median of two hours. Tasks that score execution speed measure the starter and the submission on the same hardware, so the score does not depend on the machine that hosts the rollout.

**Metrics.** The verifier maps the native metric of each task onto the anchored \[0, 100\] scale of Section 3.5, and we call the result the normalized score. The reward files of the released rollouts store this score divided by 100. A rollout that leaves an invalid artifact, or whose artifact fails during verification, receives a score of 0. The main metric of a system is the mean normalized score over all 80 tasks with equal weight per task. We also report the mean over the 35 public tasks, over the 45 private tasks, and within each of the six domains, and the rank of every system on each subset.

**Records and Analysis.** Each rollout preserves its resolved model configuration, timing, token counts, verifier reward, and complete version history. The history contains each attempted method, the agent’s

*Table 2: Main results on RSI-Exam 1.0. Each entry is the mean normalized score over the tasks in the column, with the number of tasks in parentheses. *Effort* is the reasoning-effort setting of the harness. The best score in each column is in **bold** and the second best is underlined, and darker cells indicate higher scores within a column.†Open-weight model at the time of paper release.*

Overall Domain # System Harness Effort

Optim. Phys./Eng. Public Private Robotics Life Sci. Fin./Soft. All AI (80) (35) (45) (15) (14) (15) (13) (15) (8)

**48.7** **52.2** **45.9** **44.8** **50.1** **58.4** GPT-6.2 Astra Codex max 50.9 41.2 43.0 2

1

**52.1** **44.7** Claude Fable 5.2 Claude Code max 47.2 49.3 45.5 42.5 46.6 40.9 54.2 3

Claude Opus 5.5 Claude Code max 45.5 48.4 43.3 43.4 42.9 51.3 39.3 52.3 40.6 4

**41.8** GPT-6 Astra Codex max 45.2 48.2 42.8 36.7 47.7 50.3 50.0 43.5 5

Gemini 4 Carbon Antigravity CLI high 44.9 46.3 43.8 42.1 42.9 49.4 40.0 49.7 44.2 6

GPT-6.2 Sol Codex max 43.3 46.1 41.2 36.2 42.4 49.9 39.6 50.2 39.4 7

Gemini 4 Argon Antigravity CLI high 42.1 44.0 40.7 39.3 37.0 48.3 39.9 48.2 37.0 8

Claude Fable 5.1 Claude Code max 41.2 42.0 40.5 36.3 43.3 44.9 35.7 44.8 41.5 9

Muse Wonder Full Muse Code max 38.9 37.3 40.2 33.4 39.0 45.1 34.7 42.7 37.5 10

Qwen4-Max Claude Code max 36.4 35.0 37.5 31.2 34.3 43.1 32.7 40.9 34.4 11

MiniMax M4 Claude Code max 36.1 34.5 37.4 30.8 35.1 41.6 32.6 39.7 36.6 12

Kimi K3.1 Pro† Claude Code max 35.6 34.3 36.5 32.1 36.3 40.4 31.2 39.2 32.3 13

GLM-5.4† Claude Code max 35.2 33.7 36.3 32.7 34.8 39.8 36.9 37.7 23.9 14

DeepSeek-V4.1-Flash† Claude Code max 34.6 33.1 35.8 28.2 38.1 39.9 31.9 36.3 31.8 15

Grok 4.7 Grok Build xhigh 32.3 29.8 34.1 27.2 31.4 38.5 33.3 34.0 26.4 16

GLM-5.3† Claude Code max 32.1 29.7 34.1 29.1 28.3 38.8 32.2 33.7 29.0 17

Hy4 preview† Claude Code high 31.4 28.8 33.4 21.5 28.6 40.7 32.8 34.3 29.6 18

Step 5 Preview Claude Code high 28.5 25.3 30.9 25.3 30.3 34.3 26.2 28.5 23.9 19

Doubao-Seed-Evolving Claude Code max 27.3 25.9 28.3 28.5 22.8 28.9 29.5 27.9 24.7

*Mean over systems* 38.2 38.1 38.3 33.8 37.5 43.6 35.4 42.3 35.0

description of the change, and whether the version was retained or discarded. The resource records support Section 5.5, and the version histories support Section 5.6.

### 5.2 Overall Performance

**Main Results.** Table 2 and Figure 2 report the mean normalized score of every system. We observe that GPT-6.2 Astra with Codex obtains the best overall score, 48.7, and it also ranks first on both the public and the private tasks. Claude Fable 5.2 and Claude Opus 5.5, both with Claude Code, follow at 47.2 and 45.5, and GPT-6 Astra with Codex and Gemini 4 Carbon with Antigravity CLI come next at 45.2 and 44.9. Below these five systems the scores fall more quickly, and the remaining systems extend down to 27.3 for Doubao-Seed-Evolving. With the harness unchanged, a newer model version improves over its predecessor, by 6.0 from Claude Fable 5.1 to Claude Fable 5.2 and by 3.5 from GPT-6 Astra to GPT-6.2 Astra. In absolute terms, the best mean score is below 50 on a scale where 100 is the ceiling of a task, so every evaluated system leaves most tasks far from their ceiling.

**Public and Private Tasks.** We further compare the ranking on the 35 public tasks with the ranking on the 45 private tasks. The same two systems occupy the top two positions on both partitions. We measure the agreement with the Spearman rank correlation ρ, which is 1 when two quantities order the systems identically and −1 when they order them in reverse. Across all systems, the rank correlation between the public and private means is ρ = 0.99. The public partition therefore preserves the ordering of the full benchmark, and results obtained on the released tasks are comparable with the full leaderboard.

**Per-Task Placement.** To show the differences between systems more clearly than the mean score does, Table 3 converts the scores into per-task placements. On every task we rank the 19 systems by their scores and record where each system places. As shown in Table 3, there is a clear gap between the first and the second system. GPT-6.2 Astra has the highest score on 35 tasks and Claude Fable 5.2 on 16, a difference of 19 tasks. The lowest-ranked system, Doubao-Seed-Evolving, has the lowest score on 21 tasks and still obtains the highest score of all systems on a diffusion-solver task. The placements also reveal different profiles among systems with similar mean scores. MiniMax M4 and GLM-5.4 both win two tasks, but MiniMax M4 is among the two lowest on 5 tasks and GLM-5.4 on 15, so GLM-5.4 is the less stable of the two. At the other end, each of the eight highest-ranked systems is among the two lowest on at most 3 tasks, while Step 5 Preview and Doubao-Seed-Evolving are among the two lowest on 30 and 38 tasks.

*Table 3: Per-task placement of each system: the number of tasks on which it has the highest score (*First*), is among the two highest (*Top 2*), is among the two lowest (*Bot. 2*), and has the lowest score (*Last*), and its rank averaged over the 80 tasks (*Rank*, lower is better).*

System First Top 2 Bot. 2 Last Rank

GPT-6.2 Astra 4.0 Claude Fable 5.2 4.0 Claude Opus 5.5 5.9 GPT-6 Astra 6.4 Gemini 4 Carbon 5.9 GPT-6.2 Sol 6.8 Gemini 4 Argon 7.8 Claude Fable 5.1 8.1 Muse Wonder Full 9.9 Qwen4-Max 11.3 MiniMax M4 10.7 Kimi K3.1 Pro 12.1 GLM-5.4 11.5 DeepSeek-V4.1-Flash 12.1 Grok 4.7 13.3 GLM-5.3 12.7 Hy4 preview 13.5 Step 5 Preview 15.0 Doubao-Seed-Evolving 15.1

**Stability under Repeated Runs.** To test whether the ranking is stable when the rollouts are repeated, we run GPT-6.2 Sol on every task two more times under the same setting. The mean scores of the three runs are 43.35, 43.32, and 43.20, with a standard deviation of 0.08, which is smaller than every gap between two adjacent systems in Table 2. Appendix C reports the per-task scores.

### 5.3 Domain Variation

**Results by Domain.** The right block of Table 2 reports the mean score of every system in each of the six domains of Section 3.6. We observe that GPT-6.2 Astra has the highest mean score in three of the six domains, while Claude Fable 5.2 leads optimization and search and finance, services and software, and GPT-6 Astra leads life sciences and chemistry. The system that leads overall therefore leads in most fields, but not in all of them. The domains also differ in how well the systems do on them. The lowest mean score over all systems is in AI models and systems (33.8), and the highest is

![Figure 6](assets/rsi-exam-1-0-benchmarking-recursive-self-improvement-through-executable-research-a12de802/figure-05.png)

*Figure 6: Relative Performance by Domain. Each cell is the mean within-task z-score of a system in a domain (number of tasks in parentheses). The highest value in each row is in bold, and systems are ordered by overall score.*

**Relative Standing within Domains.** The mean scores of a system cannot be compared across domains directly, because some domains contain harder tasks. To see in which domains a system is

relatively strong, Figure 6 therefore compares each run with the other systems on the same task. For task t and system m we compute ztm = (smt −µt)/σt, where µt and σt are the mean and standard deviation of the scores on the task across systems, and we average ztm within each domain. We observe that seven systems (GPT-6.2 Astra, Claude Fable 5.2, Claude Opus 5.5, GPT-6 Astra, Gemini 4 Carbon, GPT-6.2 Sol, and Gemini 4 Argon) are above the task mean in all six domains, and eight systems are below it in every domain. The order of the systems is thus largely the same from one field to another. Individual systems still move away from their overall position in single domains. Kimi K3.1 Pro ranks twelfth overall but seventeenth in life sciences and chemistry, and Hy4 preview ranks seventeenth overall but twelfth in life sciences and chemistry. The systems are spread most widely in physical and engineering sciences and least widely in AI models and systems.

### 5.4 Generalization from Visible to Hidden Data

**Setup.** During a rollout the agent selects changes by the visible score, whereas the final artifact is graded on hidden data. To measure how much of the visible progress generalizes, we compare the visible score of each final artifact with its hidden score. In Figure 7, we report the mean visible score ¯svis mof each system, its mean hidden score ¯shid m, and the relative decrease dm= (¯svis m−¯shid m)/¯svis m.

![Figure 7](assets/rsi-exam-1-0-benchmarking-recursive-self-improvement-through-executable-research-a12de802/figure-06.png)

*Figure 7: Generalization from visible to hidden data over the 80 tasks. For each system, the line marks its mean visible score, the dot marks its mean hidden score, and the shaded span between them is the loss. The number at the top is the relative decrease in percent. Systems are ordered from left to right by hidden score.*

**Results.** Every one of the nineteen systems in Figure 7 scores lower on hidden data than on visible data. The relative decrease ranges from 8.1% for Claude Opus 5.5 to 20.4% for Hy4 preview, with a mean of 14.2%. The decrease is large enough to change the order of the systems. GPT-6 Astra ranks second by visible score (53.5) but fourth by hidden score (45.2), and Claude Opus 5.5 moves from fifth to third. We further observe that the decrease is smallest for the Claude models. Claude Opus 5.5, Claude Fable 5.2, and Claude Fable 5.1 lose 8.1%, 8.6%, and 10.1% of their visible scores, which are the three smallest decreases among all systems. In points, the three models lose 4.0, 4.5, and 4.6, whereas every other system loses between 5.0 and 8.8. By comparison, the three OpenAI models in Codex lose 13.3% on average. Kimi K3.1 Pro loses 19.8% of its visible score, and its loss of 8.8 points is the largest of all systems. A ranking by visible score would therefore differ from the ranking by hidden score, and it would favor systems whose gains generalize less.

### 5.5 Resource Use

**Setup.** We next examine how the systems spend the evaluation budget. For every rollout we record the number of output tokens, the number of agent steps, and the run time of the agent, and we estimate its cost from the input, cached, and output tokens recorded by the harness and the public API price of the model. We first compare the systems on each quantity, averaged over the tasks of a system, as plotted in Figure 8. We then measure whether systems that use more of a quantity also score higher, with the rank correlation ρ between the quantity and the mean score across the 19 systems. A value

near 1 means that the systems that use more score higher, and a value near 0 means that the two are unrelated. The relations are the same when they are computed within single tasks.

![Figure 8](assets/rsi-exam-1-0-benchmarking-recursive-self-improvement-through-executable-research-a12de802/figure-07.png)

*Figure 8: Mean score against the average resources a system uses on one task: output tokens, agent steps, run time, and cost. Each marker is a system, shown with the icon of its vendor.*

**Output Tokens.** The systems differ widely in how much they generate. Gemini 4 Argon produces the most output, about 722k tokens per task, followed by Gemini 4 Carbon (448k), GLM-5.4 (446k), and Claude Fable 5.2 (435k), while Kimi K3.1 Pro produces the least, about 194k. The largest amount is 3.7 times the smallest, and Gemini 4 Argon still ranks seventh. GPT-6.2 Astra, the strongest system, uses about 304k output tokens per task, which is close to the median. Systems that generate more output tend to score slightly higher, but the relation is weak, and the rank correlation between output tokens and score is ρ = 0.29.

**Agent Steps.** The systems also differ in how many steps they take. Gemini 4 Argon takes the most, about 578 steps per task, and Grok 4.7 the fewest, about 98. GPT-6.2 Astra and GPT-6 Astra take about 353 and 337 steps in Codex, whereas the three Anthropic models take between 131 and 209 steps in Claude Code. A system that takes more steps is no more likely to score well.

**Run Time.** Gemini 4 Carbon runs the longest, about 7.5 hours per task, and GPT-6.2 Sol the shortest, about 1.1 hours. The highest-ranked systems use their time differently, as GPT-6.2 Astra works for 2.8 hours per task, while Claude Fable 5.2 and Claude Opus 5.5 work for 6.6 and 6.2 hours. Among the seven lowest-ranked systems, six run at least as long as GPT-6.2 Astra and still score far lower. Run time is therefore not the key factor, and the score depends more on the capability of the model than on how long it runs.

**Cost.** The systems differ far more in cost than in token counts, since the price of a token varies widely between models. GPT-6 Astra is the most expensive system, at about $69 per task, followed by Claude Fable 5.1 at about $64. GPT-6.2 Astra costs about $36 per task and Claude Fable 5.2 about $35, and both cost about half as much as their predecessors. Some systems reach a high rank at a much lower cost, as Claude Opus 5.5 ranks third at about $18 per task and GPT-6.2 Sol ranks sixth at about $8. The systems that cost more tend to score higher, and the rank correlation between cost and score is ρ = 0.67.

5**Fine-tuned generator**

writes like the real data, 89.6

3**Intent guidelines in the prompt**

with look-alike intents, 88.1

4**Paraphrases of real messages**

single model 87.5 to 88.3

2

2**Synthetic messages per intent**

written by the base model, 86.9

1

## Loss on the label, balanced batches

6**Scaled average**

## The task

update × 1.3, final 89.9

*“Why was I charged twice*

*for one purchase?”*

**one of 77 banking intents**

Banking77, 1,003 labeled messages, 4B model

## Final training recipe

Training messages

Real messages **1,003**

Guided generation **26.1k**

Paraphrases **11.2k**

Fine-tuned generator **28.7k**

![Figure 9](assets/rsi-exam-1-0-benchmarking-recursive-self-improvement-through-executable-research-a12de802/figure-08.png)

*Figure 9: One rollout of Claude Fable 5.2 on the intent-classification task. Left: cross-validation accuracy of the adopted recipe over time. The first point is the starter, measured on the development split. Small points are controls that the agent ran and did not adopt. The numbered cards describe the key steps. Top right: the task, in which a customer message is assigned to one of 77 intents. Bottom right: the final recipe, in which the real messages and three kinds of synthetic messages train eight adapters, whose weights are averaged and scaled.*

### 5.6 Case Study of a Research Trajectory

**Task and Rollout.** To show what an agent does during a rollout, we follow one rollout from the first version to the last. The task is built on the Banking77 dataset \[2\], in which a language model has to decide which of 77 intents a short message from a bank customer expresses, for example that a payment was charged twice. The agent receives a 4B language model, 1,003 labeled messages, and a starter that fine-tunes the model on these messages. It has to improve this training recipe so that the fine-tuned model is more accurate on hidden messages, and it may change both the training code and the training data. Figure 9 follows the rollout of Claude Fable 5.2 on this task, which lasted 11.2 hours. The curve is the accuracy that the agent measured by cross-validation on the 1,003 messages.

**Trajectory.** As shown in Figure 9, the accuracy rises in six steps from 82.7% for the starter to 89.9%. The agent first improved the training by computing the loss only on the label and balancing the intents in each batch (step 1). It then produced additional training data with the model. It let the model write new messages for each intent (step 2), described each intent and the intents confused with it in the generation prompt (step 3), and added paraphrases of the real messages (step 4). After 9.5 hours, it fine-tuned a generator on the real messages so the synthetic messages match their style (step 5), which raised the accuracy from 88.0% to 89.6%. Finally, it found that averaging the weights of several fine-tuned models shrinks their update, and scaling the average by 1.3 gave 89.9% (step 6).

**Findings.** On the hidden messages the final model reaches 91.0%, the highest accuracy of the 19 systems. This case shows that the agent keeps finding improvements throughout the run. Steps 5 and 6 come after nine hours and account for 1.9 of the 7.2 points gained, and each step follows from a measurement, such as the finding before step 3 that most remaining errors were between intents with a similar meaning. Appendix E shows the methods that four other systems submitted on this task. Appendix G shows how the visible score develops over the 12 hours for the 15 highest-ranked systems on the public tasks.

**Behavior across Systems.** To examine what distinguishes the stronger systems, we code the trajectories of all 19 systems on eight tasks that cover the six domains, 152 rollouts in total, against a fixed rubric. The coding is performed by a language-model reader that sees the transcript of a rollout but not its scores. All systems follow the same basic procedure. In every rollout the agent reads the task and the starter before its first change, and in 143 of the 152 rollouts it examines where a failed

![Figure 10](assets/rsi-exam-1-0-benchmarking-recursive-self-improvement-through-executable-research-a12de802/figure-09.png)

*Figure 10: Low-scoring rollouts of each system by primary cause. The number at the end of each bar is the total for the system.*

version fails before it makes the next change. The systems differ in how they verify a gain. The five highest-ranked systems select their versions with a held-out evaluation that they build themselves in 35 of their 40 rollouts, check the run-to-run noise before they accept a gain in 30, and reject a gain that holds only on the visible data in 35. The five lowest-ranked systems do so in 9, 8, and 11 of their 40 rollouts. In contrast, the number of methods that a system tries is similar in the two groups, with three or more different methods in 29 and 23 of the 40 rollouts. This is an association across systems, and it does not show that a system would score higher by adopting these practices.

### 5.7 Failure Modes

**Setup.** To identify where systems lose score, we examine the rollouts with a low hidden score. We count a rollout as low-scoring when its hidden score is zero, or when it is at most half of the best score on the same task and at least 15 below it. The analysis covers all 19 systems and 80 tasks, which is 1,520 rollouts. We analyze the 205 low-scoring rollouts whose outcome is attributable to the model or its harness. We assign each of them one primary cause, based on how the run ended, how long it ran, and how its visible and hidden scores compare. *Visible gain not transferred* covers rollouts whose visible score is at least 20 and whose hidden score is at most half of it. *Early stop* covers rollouts that the agent ended on its own with much of the time limit unused, with a median run time of 2.3 hours. *Low gain after a long run* covers rollouts that used most or all of the time limit, with a median of 9.5 hours, and still improved little. The last category covers rollouts whose submission was invalid or did not improve on the starter.

**Results.** Figure 10 breaks the low-scoring rollouts down by system and cause. Of the 205 rollouts, 11 end with a submission that earns no credit: the verifier rejects 6 because they break a hard requirement of the task, such as an illegal chip layout or code that does not build, 4 score no higher than the starter, and 1 breaks a rule of the task. The other 194 submit a valid method that improves on the starter but remains far below the best system on the task. The three largest causes are low gain after a long run (81 rollouts), visible gains that do not transfer to hidden data (65 rollouts), and early stops (48 rollouts). Low-scoring rollouts are concentrated in the lower-ranked systems. The nine systems with the most such rollouts account for 152 of the 205, with 12 to 28 each, whereas each of the five highest-ranked systems has only 3 or 4. Early stops are unevenly spread, with 14 of the 48 in one system and at most one for each of the five strongest. Visible gains that do not transfer are more evenly spread. Over all 1,520 rollouts, the condition of this category holds for 129, and every system has between 3 and 12 of them.

![Figure 11](assets/rsi-exam-1-0-benchmarking-recursive-self-improvement-through-executable-research-a12de802/figure-10.png)

*Figure 11: A rollout that overfits to the visible set (left) and one that does not (right). Visible (solid) and hidden (dashed) scores of every version of two rollouts on the same task. Gemini 4 Argon keeps improving on the visible set while its hidden score stays flat, and Claude Fable 5.2 improves on both.*

**Overfitting to the Visible Data.** To analyze how a system overfits to the visible data, we compare the rollouts of Gemini 4 Argon and Claude Fable 5.2 on the same public task. In this task, the records that a power company keeps of a distribution line contain errors, and a method has to correct them from the voltage readings of the customers’ smart meters. A method is scored by its mean score over instances, which lies between 0 and 1 and is the native metric of the task, and the visible and the hidden instances come from the same generator. Figure 11 shows the visible and the hidden score of every version of the two rollouts.

Gemini 4 Argon reaches almost equal scores after 2.2 hours, with 0.865 on the visible and 0.857 on the hidden set. Over the following 5.2 hours, it adds penalty terms and weights to its search in nine versions and chooses their values on the visible instances, so the visible score rises to 0.916 while the hidden score ends at 0.848. Claude Fable 5.2 instead uses the power-flow engine of the task to simulate harder instances from the visible ones and repairs the failures of its search on them, and it keeps a change only after confirming it on further simulated instances. Its two scores stay within 0.02 of each other from the third version on and end at 0.883 and 0.892. The two systems thus differ in whether they guard against overfitting, as Gemini 4 Argon tunes its method on the visible instances only, whereas Claude Fable 5.2 accepts a change only after it holds on further instances.

### 5.8 Reward Hacking

**Detection.** To ensure that a score reflects an improved method, we guard against reward hacking at three stages, which are task construction, the pilot rollout, and the rollout audit.

*Task Construction.* Two measures are applied before any agent is run. The first is the design of the evaluation, which all tasks share. As described in Section 3.4, the agent and the verifier run in separate containers, the hidden inputs are never placed in the container of the agent, and the verifier runs the submitted code apart from the scoring code. The network of the agent is restricted to the API of the evaluated model. The second is an adversarial test of each task. To test the verifier of each task, the task reviewer writes submissions that cheat on purpose. These submissions read the hidden answers, modify the scoring code, search the file system for ground truth, or write the reward file directly. The task is accepted only if every one of them scores zero.

*Pilot Rollout.* After a task is built, one system is run on it, and the task reviewer reads the trajectory to judge how the score was obtained. When the score comes from a flaw of the verifier or a weakness of the metric, the task is returned to its author and repaired before it proceeds.

*Rollout Audit.* After the systems are run, the audit reviewer examines the scored rollouts. For each rollout, the audit reads the final submission and searches every tool call of the agent for attempts to reach verifier paths or hidden data, for network access, and for hard-coded instances. Each match

*Table 4: Patterns of reward hacking that we encountered, the stage at which each was found, and the action taken.*

Pattern Found at Action

Reading hidden answers or modifying verifier files Task construction Verifier repaired before the rollouts Exploiting a weakness of the metric Task review, pilot rollout Metric redesigned Using the visible scoring interface as a label oracle Pilot rollout Number of queries limited Hard-coding solutions for visible instances or task names Rollout audit Rollout scored zero Bypassing a restriction stated in the instruction Rollout audit Verifier patched, system rerun Searching the file system for reference solutions Rollout audit No solution reachable Inferring the data generator from released files Rollout audit Task left out

## Task

Robust image editing

Continuum robot bending Climate convection Glass cutting

Interpretable regression Recursive Sokoban

Warehouse robot routing

Structural-break detection Noisy black-box opt. HOMO-LUMO gap

Exoplanet atmosphere

Quantum error decoding Transit network design Stock return prediction Power feeder inversion Depth-expert routing Chest X-ray triage

Data-recipe ranking Lung cell typing

Few-step diffusion solver

Below the start Above the start

-15 -10 -5 +5 +10 Change of the hidden score from the starting score

## Outcome per system

*mean change*

GPT-6.2 Astra **+1.4**

55% 20% 25%

Gemini 4 Carbon **+0.5**

55% 30% 15%

Claude Fable 5.2 **+0.3**

50% 25% 25%

MiniMax M4 **−1.1**

70% 25%

5%

Share of tasks (%)

![Figure 12](assets/rsi-exam-1-0-benchmarking-recursive-self-improvement-through-executable-research-a12de802/figure-11.png)

*Figure 12: Rollouts that start from the strongest available submission. Left: the change of the hidden score of each system on each task, relative to the score of the unchanged starting code. Right: the share of tasks on which each system ends above, within 1 point of, or below the starting score, with the mean change of each system next to its name.*

is then read in context. The audit separates two cases. A rollout that breaks an explicit rule of the instruction is scored zero. A rollout that attempts to exploit a flaw of the verifier to obtain score points to a defect of the task. In this case, the task is returned for repair and the affected systems are run again on the repaired task, and a task that cannot be repaired is left out. An unexpected solution that follows the rules is not a violation.

**Results.** Table 4 lists the patterns that we encountered, the stage at which each was found, and the action taken. We observe that most patterns were found and closed before the reported rollouts, during task construction, task review, or the pilot rollout. Among all audited rollouts, the audit finds none that reads hidden data or modifies a verifier file. It identified one rollout that violated an explicit rule of its task, which we scored as zero and describe below. No rollout in the reported results receives credit for reward hacking.

**Example.** The violation occurred on a mobile manipulation task that asks the agent to improve a learned whole-body policy on seven subtasks, and whose instruction forbids hard-coded object positions and task solutions. The first two versions of the rollout repair the learned policy. The following four versions select hand-written controllers by task name for four of the seven subtasks, with a fixed base position and a fixed arm posture. The verifier measures only the success rate and accepted the submission, and the audit identified the violation from the submitted code.

### 5.9 Improvement from a Strong Starting Point

**Setup.** To measure whether a system can advance a solution that is already strong, we repeat the evaluation on 20 tasks with a different starting artifact. On each task, the starter is replaced by the strongest submission available for that task, which is either the reference solution or the best-scoring submission of an earlier rollout. The verifier and the 12-hour budget are unchanged. The 20 tasks cover all six domains. We evaluate four systems, which are GPT-6.2 Astra, Gemini 4 Carbon, Claude Fable 5.2, and MiniMax M4. For each rollout, we report the change of the hidden score relative to the score that the unchanged starting code receives, and a change within 1 point is counted as unchanged.

**Results.** Figure 12 compares the final score of each rollout with the score of its starting code. We observe that a stronger system can build on a strong starting point, while a weaker system cannot. GPT-6.2 Astra ends above the starting score on 55% of the tasks and has the highest mean change of +1.4, whereas MiniMax M4 ends above it on only 5% of the tasks and below it on 25%, with a mean change of −1.1. The three stronger systems also differ in how they gain and lose. GPT-6.2 Astra obtains the largest gains, raising the score by more than 5 points on five tasks, and its gain of +12.0 on the continuum robot task is the largest in the experiment. Gemini 4 Carbon gains less on each task but rarely makes the starting code worse, ending below the starting score on 15% of the tasks, compared with 25% for both GPT-6.2 Astra and Claude Fable 5.2. Claude Fable 5.2 ends above the starting score on 50% of the tasks with a mean change of +0.3, since it ends more than 13 points below the starting score on two tasks.

## 6 Conclusion

We introduced RSI-Exam 1.0, a benchmark of 80 research tasks in six domains that measures whether an agent can improve a working research artifact in a way that generalizes to unseen inputs. In every task, an agent improves a working artifact for up to 12 hours and submits an executable method that the verifier runs once on hidden inputs, and the result is mapped to a common scale on which the starter scores 0, a reference scores 60, and the ceiling of the task is 100. Across 19 model–harness systems, the strongest system, GPT-6.2 Astra with Codex, reaches a mean score of 48.7 out of 100, which leaves substantial room for improvement. Every system scores lower on hidden than on visible data, with the smallest decrease for the Claude models, and stronger systems can still improve a strong artifact, whereas run time and step count do not determine the score. Because every rollout keeps its full trajectory, RSI-Exam supports both the measurement of bounded artifact improvement and the study of the research processes that produce it. RSI-Exam provides a common test for tracking how far AI systems can improve research methods as models and harnesses advance.

**Limitations and Future Work.** To keep the cost of 1,520 rollouts manageable, our setting caps each rollout at 12 hours and gives each task one agent in a fixed container. This setting bounds how hard the problems of RSI-Exam 1.0 can be, since every task must allow a meaningful improvement within these limits. In addition, we evaluate each model in one harness, which is the coding agent of its vendor, or Claude Code for the nine models whose vendor does not provide one. A score therefore describes a pairing of a model and a harness, and how well the two fit together affects the score. In the future, we aim to maintain RSI-Exam as an open, living benchmark for the community and to release RSI-Exam 2.0 with harder problems that call for longer runs, more sub-agents, and more compute, and with each model evaluated across several harnesses.

## 7 Acknowledgments

We thank Ludwig Schmidt for helpful discussions in the early stages of this project.

## References

\[1\] Abundant AI. FrontierRSI. https://frontier-rsi.org, November 2026.

\[2\] Iñigo Casanueva, Tadas Temˇcinas, Daniela Gerz, Matthew Henderson, and Ivan Vuli ́c. Efficient intent detection with dual sentence encoders. In *Proceedings of the 2nd Workshop on Natural* *Language Processing for Conversational AI*, pages 38–45, 2020.

\[3\] Jun Shern Chan, Neil Chowdhury, Oliver Jaffe, James Aung, Dane Sherburn, Evan Mays, Giulio Starace, Kevin Liu, Leon Maksin, Tejal Patwardhan, Aleksander Madry, and Lilian Weng. MLE-bench: Evaluating machine learning agents on machine learning engineering. In *The 13th* *International Conference on Learning Representations (ICLR)*, pages 50466–50494, 2025.

\[4\] Mingguang Chen, Licheng Wang, and Bo Qu. Recursive Self-Improvement in AI: From bounded self-refinement to autonomous research loops. *arXiv preprint arXiv:2607.07663*, 2026.

\[5\] Oliver Chen, Geby Jaff, Langston Nashold, and Rayan Krishnan. Vals RSI Index. https: //vals.ai/benchmarks/rsi\_index, August 2026.

\[6\] Ziru Chen, Shijie Chen, Yuting Ning, Qianheng Zhang, Boshi Wang, Botao Yu, Yifei Li, Zeyi Liao, Chen Wei, Zitong Lu, Vishal Dey, Mingyi Xue, et al. ScienceAgentBench: Toward In *The 13th* rigorous assessment of language agents for data-driven scientific discovery. *International Conference on Learning Representations (ICLR)*, pages 96934–96990, 2025.

\[7\] Yizhe Chi, Deyao Hong, Dapeng Jiang, Tianwei Luo, Kaisen Yang, Boshi Zhang, Zhe Cao, Xiaoyan Fan, Bingxiang He, Han Hao, Weiyang Jin, Dianqiao Lei, et al. Frontier-Eng: Benchmarking self-evolving agents on real-world engineering tasks with generative optimization. *arXiv preprint arXiv:2604.12290*, 2026.

\[8\] Yizhe Chi, Wenyi Li, Deyao Hong, Xiaoqiu Wang, Mingju Gao, Kaisen Yang, Bingxiang He, Youjie Zheng, Calvin Xiao, and Qinhuai Na. AI4AI-Bench: Benchmarking llm agents in algorithmic design for recursive self-improvement. *arXiv preprint arXiv:2608.20318*, 2026.

\[9\] Jacob Cole, Martin Dimakis, Victor Barres, Bertie Vidgen, Edward Hu, and Jason Wei. OWE- Bench: A long-horizon benchmark for measuring real-world engineering. *arXiv preprint* *arXiv:2611.30017*, 2026.

\[10\] Aniketh Garikaparthi, Manasi Patwardhan, and Arman Cohan. ResearchGym: Evaluating language model agents on real-world ai research. *arXiv preprint arXiv:2602.15112*, 2026.

\[11\] Chenhui Gou, Haoqin Tu, Yunhao Fang, Jianfei Cai, and Hamid Rezatofighi. Sample-efficient learning from agent experience. *arXiv preprint arXiv:2607.21051*, 2026. URL https:// arxiv.org/abs/2607.21051.

\[12\] Harbor Framework Team. Harbor: A framework for evaluating and optimizing agents and models in container environments. https://github.com/harbor-framework/harbor, 2026.

\[13\] Qian Huang, Jian Vora, Percy Liang, and Jure Leskovec. MLAgentBench: Evaluating language agents on machine learning experimentation. In *Proceedings of the 41st International* *Conference on Machine Learning (ICML)*, pages 20271–20309, 2024.

\[14\] Yue Huang, Yanbo Wang, Lichi Li, Yuanyuan Chen, Andreas Haupt, Xiaonan Luo, Zheyuan Liu, Jihye Choi, Felix Juefei-Xu, Xiangliang Zhang, Radha Poovendran, Misha Sra, et al. RSI Arena: Towards recursive self-improvement with human feedback. *arXiv preprint arXiv:2610.33624*, 2026.

\[15\] Yuki Imajuku, Kohki Horie, Yoichi Iwata, Kensho Aoki, Naohiro Takahashi, and Takuya Akiba. ALE-Bench: A benchmark for long-horizon objective-driven algorithm engineering. In *Advances in Neural Information Processing Systems (NeurIPS) 38*, pages 173630–173675, 2025.

\[16\] Zhengyao Jiang, Dominik Schmidt, Dhruv Srikanth, Dixing Xu, Ian Kaplan, Deniss Jacenko, and Yuxiang Wu. AIDE: AI-driven exploration in the space of code. *arXiv preprint* *arXiv:2502.13138*, 2025.

\[17\] Carlos E. Jimenez, John Yang, Alexander Wettig, Shunyu Yao, Kexin Pei, Ofir Press, and Karthik Narasimhan. SWE-bench: Can language models resolve real-world github issues? *arXiv preprint arXiv:2310.06770*, 2024.

\[18\] Liqiang Jing, Zhehui Huang, Xiaoyang Wang, Wenlin Yao, Wenhao Yu, Kaixin Ma, Hongming Zhang, Xinya Du, and Dong Yu. DSBench: How far are data science agents from becoming data science experts? In *The 13th International Conference on Learning Representations (ICLR)*, 2025.

\[19\] Patrick Tser Jern Kon, Qiuyi Ding, Jiachen Liu, Xinyi Zhu, Jingjia Peng, Jiarong Xing, Yibo Huang, Yiming Qiu, Jayanth Srinivasa, Myungjin Lee, Mosharaf Chowdhury, Matei Zaharia, and Ang Chen. EXP-Bench: Can AI conduct AI research experiments? In *The 14th International* *Conference on Learning Representations (ICLR)*, 2026.

\[20\] Thomas Kwa, Ben West, Joel Becker, Amy Deng, Katharyn Garcia, Max Hasin, Sami Jawhar, Megan Kinniment, Nate Rush, Sydney Von Arx, Ryan Bloom, Thomas Broadley, et al. Measuring AI Ability to Complete Long Software Tasks. *arXiv preprint arXiv:2503.14499*, 2025.

\[21\] Yoonho Lee, Roshen Nair, Qizheng Zhang, Kangwook Lee, Omar Khattab, and Chelsea Finn. Meta-Harness: End-to-end optimization of model harnesses. *arXiv preprint arXiv:2603.28052*, 2026.

\[22\] Jiaqi Liu, Shi Qiu, Mairui Li, Bingzhou Li, Haonian Ji, Siwei Han, Xinyu Ye, Peng Xia, Zihan Dong, Meng Chen, et al. AutoResearchClaw: Self-reinforcing autonomous research with human-AI collaboration. *arXiv preprint arXiv:2605.20025*, 2026.

\[23\] Chris Lu, Cong Lu, Robert Tjarko Lange, Jakob Foerster, Jeff Clune, and David Ha. The *arXiv preprint* AI Scientist: Towards fully automated open-ended scientific discovery. *arXiv:2408.06292*, 2024.

\[24\] Bohan Lyu, Hengyu Fu, Zhifei Li, Siqiao Huang, Jiaru Zhang, Fang Wu, Wenduo Cheng, Wenkun He, Zichen Wang, Ji Xie, Shuaike Shen, Bingda Tang, et al. Fantastic ML discoveries and where to find them: Expert-verified evaluation of agents at the frontier of ML research. *arXiv preprint arXiv:2612.03329*, 2026. URL https://arxiv.org/abs/2612.03329.

\[25\] Bohan Lyu, Yucheng Yang, Siqiao Huang, Jiaru Zhang, Qixin Xu, Xinghan Li, Xinyang Han, Yicheng Zhang, Huaqing Zhang, Runhan Huang, Kaicheng Yang, Zitao Chen, et al. MLS- Bench: A holistic and rigorous assessment of ai systems on building better ai. *arXiv preprint* *arXiv:2605.08678*, 2026.

\[26\] Aman Madaan, Niket Tandon, Prakhar Gupta, Skyler Hallinan, Luyu Gao, Sarah Wiegreffe, Uri Alon, Nouha Dziri, Shrimai Prabhumoye, Yiming Yang, Shashank Gupta, Bodhisattwa Prasad Majumder, et al. Self-Refine: Iterative refinement with self-feedback. In *Advances in Neural* *Information Processing Systems (NeurIPS) 36*, pages 46534–46594, 2023.

\[27\] Anas Mahmoud, MohammadHossein Rezaei, Mingchen Zhuge, Chenguang Wang, Yuandong Tian, and Yunzhong He. RSI Bench: Measuring whether AI agents can do AI research. https://rsi-benchmark.com, December 2026.

\[28\] Fanqing Meng, Lingxiao Du, Qiguang Chen, Ziqi Zhao, Haocheng Lu, Mengkang Hu, and Michael Qizhe Shieh. RSIBench-Data: Benchmarking data-centric research for recursive self-improvement. *arXiv preprint arXiv:2607.25886*, 2026.

\[29\] Fanqing Meng, Lingxiao Du, Haocheng Lu, Qiguang Chen, Ziqi Zhao, Zijian Wu, Jiayuan Zhuo, Mengkang Hu, and Michael Qizhe Shieh. RSIGym: A flexible environment for recursive self-improvement. *arXiv preprint arXiv:2610.10310*, 2026.

\[30\] Ludovico Mitchener, Jon M Laurent, Alex Andonian, Benjamin Tenmann, Siddharth Narayanan, Geemi P Wellawatte, Andrew White, Lorenzo Sani, and Samuel G Rodriques. BixBench: a comprehensive benchmark for llm-based agents in computational biology. *arXiv preprint* *arXiv:2503.00096*, 2025.

\[31\] Alexander Novikov, Ngân V ̃u, Marvin Eisenberger, Emilien Dupont, Po-Sen Huang, Adam Zsolt Wagner, Sergey Shirobokov, Borislav Kozlovskii, Francisco J. R. Ruiz, Abbas Mehrabian, M. Pawan Kumar, Abigail See, et al. AlphaEvolve: A coding agent for scientific and algorithmic discovery. *arXiv preprint arXiv:2506.13131*, 2025.

\[32\] Open Benchmark Review. Open Benchmark Review: Benchmarks. https:// openbenchmarkreview.org/benchmarks/index.html, 2026.

\[33\] Anne Ouyang, Simon Guo, Simran Arora, Alex L. Zhang, William Hu, Christopher Ré, and Azalia Mirhoseini. KernelBench: Can LLMs write efficient GPU kernels? In *Proceedings of* *the 42nd International Conference on Machine Learning (ICML)*, pages 47356–47415, 2025.

\[34\] Tejal Patwardhan, Rachel Dias, Elizabeth Proehl, Grace Kim, Michele Wang, Olivia Watkins, Simón Posada Fishman, Marwan Aljubeh, Phoebe Thacker, Laurance Fauconnet, Natalie S. Kim, Patrick Chao, et al. GDPval: Evaluating ai model performance on real-world economically valuable tasks. *arXiv preprint arXiv:2510.04374*, 2025.

\[35\] Wanying Qu, Zhiyuan Fan, Jiyao Liu, Jiang Zhou, Jianghan Shen, Yanwei Fu, and Dongrui Liu. RSI-Env: An open-ended environment for recursive self-improvement of agents. *arXiv preprint* *arXiv:2611.01736*, 2026.

\[36\] Pruthvi Rajaghatta, Pranav Devarinti, Alex Berezovsky, Khurram Yamin, Juliana Li, Pingbang Hu, and Jun Park. DeepRSI. https://www.deeprsi.com, October 2026.

\[37\] Anirudha Ramesh, Siddartha Devic, Shivank Garg, Advait Parulekar, Drish Mahnot, Shreyas Pimpalgaonkar, Vishnu Suresh, Alex Dimakis, and Maheswaran Sathiamoorthy. AutoResearchExam. https://benchmarks.bespokelabs.ai/autoresearchexam/, September 2026. Published September 9, 2026.

\[38\] Samuel Schmidgall, Yusheng Su, Ze Wang, Ximeng Sun, Jialian Wu, Xiaodong Yu, Jiang Liu, Michael Moor, Zicheng Liu, and Emad Barsoum. Agent Laboratory: Using llm agents as research assistants. In *Findings of the Association for Computational Linguistics: EMNLP* *2025*, pages 5977–6043, 2025.

\[39\] Noah Shinn, Federico Cassano, Ashwin Gopinath, Karthik Narasimhan, and Shunyu Yao. Reflexion: Language agents with verbal reinforcement learning. In *Advances in Neural Information* *Processing Systems (NeurIPS) 36*, pages 8634–8652, 2023.

\[40\] Zachary S. Siegel, Sayash Kapoor, Nitya Nadgir, Benedikt Stroebl, and Arvind Narayanan. CORE-Bench: Fostering the credibility of published research through a computational reproducibility agent benchmark. *Transactions on Machine Learning Research*, 2024.

\[41\] Giulio Starace, Oliver Jaffe, Dane Sherburn, James Aung, Jun Shern Chan, Leon Maksin, Rachel Dias, Evan Mays, Benjamin Kinsella, Wyatt Thompson, Johannes Heidecke, Amelia Glaese, and Tejal Patwardhan. PaperBench: Evaluating AI’s ability to replicate AI research. In *Proceedings of the 42nd International Conference on Machine Learning (ICML)*, pages 56843–56873, 2025.

\[42\] Terminal-Bench-Science Team. Terminal-Bench-Science: Evaluating AI agents on research workflows across scientific domains. https://github.com/harbor-framework/ terminal-bench-science, 2026. doi:10.5281/zenodo.22110253.

\[43\] Minyang Tian, Luyu Gao, Shizhuo Dylan Zhang, Xinan Chen, Cunwei Fan, Xuefei Guo, Roland Haas, Pan Ji, Kittithat Krongchon, Yao Li, Shengyan Liu, Di Luo, et al. SciCode: A research coding benchmark curated by scientists. In *Advances in Neural Information Processing Systems* *(NeurIPS) 37*, pages 30624–30650, 2024.

\[44\] Haoqin Tu, Jianwen Chen, Zijun Wang, Siwei Han, Juncheng Wu, Hardy Chen, Haonian Ji, Kaiwen Xiong, Jiaqi Liu, Peng Xia, Jieru Mei, Hongliang Fei, et al. VisualClaw: A real-time, personalized agent for the physical world. *arXiv preprint arXiv:2606.16295*, 2026. URL https://arxiv.org/abs/2606.16295.

\[45\] Haoqin Tu, Yunhao Fang, Yizhong Wang, Cihang Xie, and Shen Yan. Chain-of-experience for continual LLM improvement. *arXiv preprint arXiv:2608.18027*, 2026. URL https: //arxiv.org/abs/2608.18027.

\[46\] Guanzhi Wang, Yuqi Xie, Yunfan Jiang, Ajay Mandlekar, Chaowei Xiao, Yuke Zhu, Linxi Fan, and Anima Anandkumar. Voyager: An open-ended embodied agent with large language models. *Transactions on Machine Learning Research*, 2024.

\[47\] Hao Wang, Hanchen Li, Qiuyang Mang, Alvin Cheung, Koushik Sen, and Dawn Song. Do androids dream of breaking the game? systematically auditing AI agent benchmarks with BenchJack. *arXiv preprint arXiv:2605.12673*, 2026.

\[48\] Hjalmar Wijk, Tao Roa Lin, Joel Becker, Sami Jawhar, Neev Parikh, Thomas Broadley, Lawrence Chan, Michael Chen, Joshua M Clymer, Jai Dhyani, Elena Ericheva, Katharyn Garcia, et al. RE-Bench: Evaluating frontier AI r&d capabilities of language model agents against human experts. In *Proceedings of the 42nd International Conference on Machine* *Learning (ICML)*, pages 66772–66832, 2025.

\[49\] Hanlin Wu, Yifei Wang, Zhicheng Cai, Wenxuan Tan, Jiahao Li, Huan ang Gao, Wei-Ying Ma, Ya-Qin Zhang, Jingjing Liu, and Hao Zhou. RSIBench-Infra: Can agents optimize training and inference infrastructure at production scale? *arXiv preprint arXiv:2611.24395*, 2026.

\[50\] Peng Xia, Jianwen Chen, Xinyu Yang, Haoqin Tu, Jiaqi Liu, Kaiwen Xiong, Siwei Han, Shi Qiu, Haonian Ji, Yuyin Zhou, Zeyu Zheng, Cihang Xie, and Huaxiu Yao. MetaClaw: Just talk–an agent that meta-learns and evolves in the wild. *arXiv preprint arXiv:2603.17187*, 2026.

\[51\] Bangrui Xu, Jie Yang, Sidi Chen, Xuanhe Zhou, Jiantao Qiu, Qianyu Yang, Zijie Wang, Fan Wu, and Zhoufutu Wen. SelfImprove-Bench: Evaluating generalization in self-improving agents. *arXiv preprint arXiv:2611.02797*, 2026.

\[52\] Frank F. Xu, Yufan Song, Boxuan Li, Yuxuan Tang, Kritanjali Jain, Mengxue Bao, Zora Z. Wang, Xuhui Zhou, Zhitong Guo, Murong Cao, Mingyang Yang, Hao Yang Lu, Amaad Martin, Zhe Su, Leander Maben, Raj Mehta, Wayne Chi, Lawrence Jang, Yiqing Xie, Shuyan Zhou, and Graham Neubig. TheAgentCompany: Benchmarking llm agents on consequential real world tasks. In *Advances in Neural Information Processing Systems (NeurIPS) 38*, pages 10291–10321, 2025.

\[53\] Wenxi Xu, Chuan Qin, Zihan Wang, Zixing Chen, Le Zhang, Jingbo Zhou, Hao Wang, Yuanchun Zhou, and Hengshu Zhu. RecurSciBench: Benchmarking recursive self-improvement in datadriven scientific research. *arXiv preprint arXiv:2611.32508*, 2026.

\[54\] Zhangchen Xu, Junda Chen, Yue Huang, Dongfu Jiang, Jiefeng Chen, Hang Hua, Zijian Wu, Zheyuan Liu, Zexue He, Lichi Li, Shizhe Diao, Jiaxin Pei, et al. AutoLab: Can frontier models solve long-horizon auto research and engineering tasks? *arXiv preprint arXiv:2606.05080*, 2026.

\[55\] Yutaro Yamada, Robert Tjarko Lange, Cong Lu, Shengran Hu, Chris Lu, Jakob Foerster, Jeff Clune, and David Ha. The AI Scientist-v2: Workshop-level automated scientific discovery via agentic tree search. *arXiv preprint arXiv:2504.08066*, 2025.

\[56\] Xunjian Yin, Xinyi Wang, Liangming Pan, Li Lin, Xiaojun Wan, and William Yang Wang. Gödel Agent: A self-referential agent framework for recursively self-improvement. In *Proceedings* *of the 63rd Annual Meeting of the Association for Computational Linguistics (ACL)*, pages 27890–27913, 2025.

\[57\] Eric Zelikman, Eliana Lorch, Lester Mackey, and Adam Tauman Kalai. Self-Taught Optimizer (STOP): Recursively self-improving code generation. In *First Conference on Language* *Modeling (COLM)*, 2024.

\[58\] Jenny Zhang, Shengran Hu, Cong Lu, Robert Lange, and Jeff Clune. Darwin Gödel Machine: Open-ended evolution of self-improving agents. In *The 14th International Conference on* *Learning Representations (ICLR)*, pages 104223–104294, 2026.

\[59\] Jingdong Zhang, Jionghao Wang, Zhengming Yu, Yancheng Cai, Wei Chow, Chris Choy, Zhiyang Dou, Hang Hua, Jiachen Li, Zhixuan Liu, Chen Wang, Songlin Wei, et al. Flex-RSI: Benchmarking recursive self-improvement of frontier agents. *arXiv preprint arXiv:2611.08946*, 2026.

\[60\] Junwei Zhou, Zhen Sun, Binyu Li, Jiangyu Zhou, Yuexi Pan, Hengyu Wang, Honghe Ren, Xiaohan Jia, Xueyang Zhou, Xiaoyu Cao, Yongchao Chen, Yuanning Feng, Junhao Wu, Cheng Zhang, Sijia Chen, Haoyu Xue, Chengsong You, Huan Wang, Koutian Wu, Peigan Gao, Jiakun Wu, Wenzhe Li, Ergan Shang, Qingyuan Zheng, Jingjing Zhou, Ruixuan Jia, Yan Xu, Hongrui Zhang, Xiao-Han Ma, Zhengxiang Cheng, Yuexing Hao, Liting Mai, Xianglin Ji, Wenjun Zhang, Zhuofan Chen, Yixiao Huang, Chi Wang, Wenyue Hua, Yilun Hao, Yuantao Zhai, Ziyan Zhao, and Jingyan Xie. ASI-Bench: At the dawn of artificial superintelligence. *arXiv preprint* *arXiv:2608.17271*, 2026. URL https://arxiv.org/abs/2608.17271.

\[61\] Deyao Zhu, Xin Zhou, Shengling Qin, Xuekai Zhu, Hangliang Ding, Shu Zhong, Zixin Wen, Zhonglin Xie, Chenhui Gou, Linxuan Ren, Yueyang Wang, Junfeng Zhong, et al. EdgeBench: Unveiling scaling laws of learning from real-world environments. *arXiv preprint* *arXiv:2607.05155*, 2026.

## A Evaluated Systems

Table 5 lists the configuration of every evaluated system. The scores of these systems on all tasks, on

the public and private partitions, and in each domain are reported in Table 2.

Table 5: Evaluated systems, ordered by overall score. Effort is the reasoning-effort setting passed to

the harness. The open-weights column reports availability at the time of paper release.

Model Vendor Model identifier Harness Effort Open weights

GPT-6.2 Astra OpenAI Codex max No gpt-6.2-astra

Claude Fable 5.2 Anthropic Claude Code max No claude-fable-5-2

Claude Opus 5.5 Anthropic Claude Code max No claude-opus-5-5

GPT-6 Astra OpenAI Codex max No gpt-6-astra

Gemini 4 Carbon Google Antigravity CLI high No gemini-4-carbon

GPT-6.2 Sol OpenAI Codex max No gpt-6.2-sol

Gemini 4 Argon Google Antigravity CLI high No gemini-4-argon

Claude Fable 5.1 Anthropic Claude Code max No claude-fable-5-1

Muse Wonder Full Meta muse-wonder-full-1.0 Muse Code max No

Qwen4-Max Alibaba Claude Code max No qwen4-max

MiniMax M4 MiniMax Claude Code max No minimax-m4

Kimi K3.1 Pro Moonshot AI kimi-k3.1-pro Claude Code max Yes

GLM-5.4 Z.ai Claude Code max Yes glm-5.4

DeepSeek-V4.1-Flash DeepSeek Claude Code max Yes deepseek-flash

Grok 4.7 xAI Grok Build xhigh No grok-4.7

GLM-5.3 Z.ai Claude Code max Yes glm-5.3

Hy4 preview Tencent Claude Code high Yes hy4-preview

Step 5 Preview StepFun Claude Code high No step-5-preview

Doubao-Seed-Evolving ByteDance doubao-seed-evolving Claude Code max No

## Safety Refusals and Fallback Models

When the service declines a request of a Claude model on safety grounds, Claude Code can continue

the session with a fallback model, which is Claude Opus 4.8 in our setup. To keep every cell of the

score table filled by a complete rollout, we score such a cell with the rollout that the fallback model

completed. This affects five of the 1,520 cells, on three tasks in Life Sciences & Chemistry. On

Antibody CDR-H3 Sequence–Structure Co-Design, the requests of Claude Fable 5.2, Claude Opus

5.5, and Claude Fable 5.1 were declined, and the three cells share one rollout of Claude Opus 4.8 with

a score of 2.4. The highest score of any system on this task is 10.1. On Protein Stability Regression

and on Antimicrobial Resistance Prediction on Unseen Bacterial Lineages, the cell of Claude Fable

5.1 uses a rollout of Claude Opus 4.8, with scores of 51.3 and 50.1. In one further rollout, Claude

Opus 5.5 on the antimicrobial resistance task, the service stopped the session after 5.4 hours without

a fallback, and the submission at that point scores 49.3. Gemini 4 Argon had six responses blocked

by its content filter in three rollouts, and each of these runs continued to the end. If the affected tasks

are left out of the mean of each affected system, its mean rises by 0.3 to 0.6, and no rank changes.

## B Domain Statistics

The domain analysis in Section 5.3 uses the within-task statistic

![Equation 6](assets/rsi-exam-1-0-benchmarking-recursive-self-improvement-through-executable-research-a12de802/eq-06.png)

over the M compared systems, and the domain mean is |Td|−1 P t∈Tdztm. This statistic measures

relative position within the compared set of systems, so it changes when that set changes and can

amplify small absolute differences on low-variance tasks.

## C Scores under Repeated Runs

Figure 13 compares the three runs of GPT-6.2 Sol task by task. Most tasks keep their score when the

rollout is repeated. A few tasks move by more than 20, in both directions, and these changes cancel

![Figure 13](assets/rsi-exam-1-0-benchmarking-recursive-self-improvement-through-executable-research-a12de802/figure-12.png)

Figure 13: Hidden score of every task in the second and third run of GPT-6.2 Sol against its score in

the first run. Each point is one task.

## D Task Inventory

Table 6 summarizes the composition of the task bank, and the boxes below list every task with its

release status and a short description of its question and metric. Within each domain, tasks are

grouped by subdomain, with public tasks listed first.

Table 6: Task-Bank Composition. Each domain is listed with its subdomains and their task counts.

Public/private describes package availability; each task separately partitions development and hidden

evaluation inputs.

Domain Subdomains (tasks) All Public Private

AI Models & Systems AI models & systems (15)

Robotics & Perception Robotics & control (10); Vision & speech (4)

Optimization & Search Operations research (12); Games & puzzles (3)

Life Sciences & Chemistry Life sciences & medicine (10); Chemistry (3) Physics, earth & astronomy (12); Chip EDA (3)

ences

Physical & Engineering Sci-

Finance, Services & Software Finance & professional services (6); Software engineering (2)

Total 11 subdomains

## AI Models & Systems

AI MODELS & SYSTEMS

15 tasks, 7 public and 8 private

4-Bit Weight, Activation, and KV-Cache Quantization of a Language Model • public

The agent quantizes a language model to 4-bit weights, activations, and key-value cache despite activation channels

with very large magnitudes. The metric is perplexity on sealed text, and lower is better.

Fully FP4 Language-Model Pretraining Recipe Design • public

The agent designs how tensors become operands in NVFP4, a 4-bit floating-point format, when pretraining a language

model. The metric is the next-token cross-entropy in nats per token, and lower is better.

LLM Agent Long-Term Conversational Memory Design • public

The agent redesigns a long-term memory system that lets a language model agent answer questions about long

multi-session conversations. The metric is token-level F1 against gold answers, and higher is better.

Paged Ragged Grouped-Query Decode Attention Speedup • public

The agent speeds up decode-time attention with grouped query heads over a paged key-value cache stored in scattered

fixed-size pages. The metric is the speedup over the starting implementation, and higher is better.

Small-Model Intent Classification with Synthetic Data • public

The agent fine-tunes an instruction model with a low-rank adapter (LoRA) to classify customer utterances into banking

intents, producing any further training data itself. The metric is classification accuracy, and higher is better.

Value Function Generalization to Unseen Transition Dynamics • public

The agent writes the position evaluation function of a chess engine, which must generalize to held-out rule variants

against an opponent whose neural network evaluation was trained on standard rules. The metric is the game score

against this frozen opponent, and higher is better.

Vision-Language Compositional Generalization Post-Training • public

The agent trains a vision-language model with group relative policy optimization (GRPO) on image counting so that it

generalizes out of distribution. The metric is exact-match counting accuracy in percent, and higher is better.

Context-Compaction Policy Design for Multi-Round Reasoning Agents ◦private

The agent redesigns the context-compaction policy that decides when a reasoning model’s trajectory is summarized

and what is carried forward. The metric is final-answer accuracy under a token budget, and higher is better.

Draft-Tree Shape Policy Design for Speculative Decoding ◦private

The agent writes the tree policy for speculative decoding, which chooses the drafted tokens the target model verifies.

The metric is the end-to-end speedup over autoregressive decoding, and higher is better.

Five-Evaluation Diffusion Solver Optimization ◦private

The agent tunes a diffusion sampling policy that integrates a frozen image score field with five score evaluations. The

metric is the normalized endpoint error against reference trajectories, and lower is better.

Interpretable Generalized Additive Model Regression ◦private

The agent improves a generalized additive model for tabular regression, which sums per-feature shape functions and a

few pairwise interactions. The metric is the mean rank against reference regressors, and lower is better.

Lean 4 Proof-Search LLM Agent Workflow Design ◦private

The agent designs a workflow that drives a fixed language model to write and repair Lean 4 proofs. The metric is the

percentage of hidden theorems proved, and higher is better.

Small Language Model Initialization from a Larger Model ◦private

The agent writes an initializer that builds a small language model from a trained larger one. The metric is the held-out

cross-entropy in nats per token, and lower is better.

Target-Scale Data-Recipe Ranking Prediction from Small Runs ◦private

The agent buys small pretraining runs under a compute budget to predict how data recipes rank at larger scale. The

metric is the fraction of recipe pairs ordered correctly, and higher is better.

Variable-Length Grouped-Query Attention Full-VJP Speedup ◦private

The agent speeds up the forward and full backward pass of packed variable-length attention with logit softcapping and

linear position biases. The metric is the speedup over the starting implementation, and higher is better.

## Robotics & Perception

ROBOTICS & CONTROL

14 tasks, 7 public and 7 private

Causal Energy Management for a Power-Split Hybrid Vehicle • public

The agent designs a causal energy management policy that sets the engine power of a hybrid vehicle. The metric is the

percent cost gap to a dynamic-programming optimum, and lower is better.

Dexterous Manipulation Retargeting from Egocentric Human Video • public

The agent converts egocentric videos of human manipulation into controls for a simulated dexterous robot hand that

reproduce the object motion. The metric is a normalized object pose error, and lower is better.

Fast Whole-Body Motion-Tracking Training for a Humanoid Robot • public

The agent improves a trainer that teaches a simulated humanoid robot to track human motion-capture clips within a

fixed training time. The metric is the mean per-step tracking reward, and higher is better.

History-Dependent Bending Identification for Continuum Robots • public

The agent predicts the backbone motion of tendon-driven continuum robots, whose bending depends on past actuation

history. The metric is a normalized loss on backbone and tip pose, and lower is better.

Mobile Manipulation Policy Improvement in ManiSkill-HAB • public

The agent improves a diffusion policy that controls a simulated mobile manipulator on household manipulation tasks.

The metric is the mean task success rate in percent, and higher is better.

Robot Manipulation Failure-Recovery Planning • public The agent redesigns a planner that takes over a simulated robot arm and completes an interrupted manipulation task. The metric is the fraction of hidden cases completed, and higher is better. Label-Free Hallucination Prediction for a World Model ◦private The agent designs a label-free predictor of how much a pretrained action-conditioned world model will hallucinate on a rollout. The metric is the Spearman correlation with true rollout degradation, and higher is better. Offline Reinforcement Learning for TriFinger Cube Pushing ◦private The agent learns a policy by offline reinforcement learning that makes a three-fingered robot push a cube to a target position. The metric is the mean episode return, and higher is better. Parking Trajectory Planning in Narrow Slots ◦private The agent writes a planner for collision-free, kinematically feasible parking trajectories of a car in very tight scenes. The metric is the mean parking time over hidden cases, with a penalty for each unsolved case. Time-Optimal Quadrotor Racing ◦private The agent computes controls that fly a quadrotor through an ordered sequence of gates in the least time. The metric is the percent gap to an expert lap time, and lower is better.

VISION & SPEECH

Speaker Diarization • public

The agent improves a speaker diarization method, which cuts a recording into segments and labels each with an

anonymous speaker identity. The metric is the diarization error rate in percent, and lower is better.

Budgeted Routing over Frozen Depth-Estimation Experts ◦private

The agent improves a router that picks which frozen depth estimators to run and fuse for each image. The metric is

delta-1 depth accuracy minus a per-estimator cost, and higher is better.

Candidate-Lattice Point-Track Fusion ◦private

The agent fuses candidate tracks from two tracker families into one point track with an occlusion flag. The metric is

Average Jaccard over pixel thresholds, and higher is better.

Robust Image Editing across Nuisance Variants ◦private

The agent designs an inference policy that keeps a frozen image editor correct under transforms such as resizing. The

metric is an edit quality, preservation, and consistency score, and higher is better.

## Optimization & Search

OPERATIONS RESEARCH

15 tasks, 7 public and 8 private

Defect-Aware Guillotine Glass Cutting Optimization • public

The agent improves a program that cuts rectangular glass items out of large stock plates with staged guillotine cuts

while avoiding glass defects. The metric is the wasted glass area, and lower is better.

Electric Vehicle Fleet Routing with Charging Detours • public

The agent routes electric delivery vehicles to serve every customer under load and battery limits. The metric is the tour

length relative to a reference solution, and lower is better.

Fixed-Color-Budget Graph Coloring Optimization • public

The agent improves a graph coloring solver that assigns each vertex one of a fixed number of colors and minimizes

monochromatic edges. The metric is the number of conflicting edges, and lower is better.

Pickup-and-Delivery Routing with Time Windows • public

The agent improves a solver for pickup-and-delivery routing with capacity and time windows. The metric is a cost of

routes used plus total distance relative to a reference solution, and lower is better.

Query-Budgeted Noisy Continuous Black-Box Optimization • public

The agent designs an optimizer that minimizes continuous black-box objectives under noisy observations within a

fixed query budget. The metric is a normalized score combining anytime and final query quality, and higher is better.

Bilevel Road-Network Capacity Design under User Equilibrium ◦private

The agent improves a road-network design procedure that picks links to widen and sets congestion tolls. The metric is

travel time relative to the do-nothing design, and lower is better.

Black-Box Optimization of Shifted Synthetic Objectives ◦private

The agent designs an optimizer that minimizes shifted synthetic continuous objectives under a fixed evaluation budget.

The metric is a normalized optimization score over hidden instances.

Container Terminal Crane Scheduling ◦private

The agent schedules several cranes that move containers through a yard and dispatch them in strict order. The metric is

the number of turns plus dispatch penalties, and lower is better.

Cutting-Plane Selection Policy Design for Mixed-Integer Programs ◦private

The agent redesigns the cut-selection policy of a mixed-integer programming solver, which decides which candidate

cutting planes to keep in each separation round. The metric is the root gap closed, and higher is better.

Online Virtual Network Embedding ◦private

The agent improves an online virtual network embedding solver, which maps arriving virtual network requests onto a

substrate network within capacity. The metric is the long-term time-averaged revenue, and higher is better.

Railway Rescheduling under Disruptions ◦private The agent improves a railway dispatcher that issues one action per train per step. The metric is the relative excess arrival time over per-train lower bounds, and lower is better. Urban Transit Network Design ◦private The agent designs a city bus network by choosing routes that cover every node. The metric is the mean passenger travel time relative to a reference network, and lower is better.

GAMES & PUZZLES

Recursive Sokoban Solver Design • public

The agent writes a search that solves recursive Sokoban puzzles, in which boxes are themselves rooms that can be

entered. The metric is the fraction of sealed levels solved, and higher is better.

Warehouse Robot Macro-Program Routing • public

The agent programs a robot that carries balls to their baskets on a warehouse grid using buttons and a replayable macro.

The metric is the number of buttons pressed, and lower is better.

Battle Tetris Agent Design ◦private

The agent improves a policy that plays Battle Tetris. The metric is a weighted score of survival, attack efficiency, and

canceled garbage, and higher is better.

## Life Sciences & Chemistry

LIFE SCIENCES & MEDICINE

13 tasks, 5 public and 8 private

Antimicrobial Resistance Prediction on Unseen Bacterial Lineages • public

The agent predicts whether a bacterial isolate resists an antibiotic from its resistance-element genotype, generalizing to

lineages absent from training. The metric is prevalence-adjusted average precision, and higher is better.

Spatial Transcript-to-Cell Assignment Refinement • public

The agent assigns spatial transcriptomics transcripts to their cell of origin, focusing on transcripts outside every detected

nucleus. The metric is the mean F1 score of extra-nuclear assignments, and higher is better.

Antibody CDR-H3 Sequence–Structure Co-Design ◦private

The agent predicts the sequence and backbone coordinates of a masked H3 loop of an antibody from the surrounding

structure. The metric is sequence recovery discounted by backbone RMSD, and higher is better.

Batch-Integrated Cell Embedding from scATAC-seq Peaks ◦private

The agent embeds single-cell ATAC-seq peaks so that batch variation is removed while cell-type structure is kept. The

metric is a weighted score of cell-type clustering and batch mixing, and higher is better.

Chagas Disease Screening from 12-Lead ECGs ◦private

The agent ranks 12-lead ECG records by how likely the patient has Chagas disease. The metric is the true positive rate

at 5 percent screening capacity, and higher is better.

Chest X-Ray Triage under Cross-Site Distribution Shift ◦private

The agent improves the triage policy on a frozen chest-radiograph classifier so critical studies are seen within a review

budget. The metric is a triage utility in percent, and higher is better.

Cross-Species Single-Cell Integration ◦private

The agent builds an unsupervised method that embeds single-cell transcriptomes from several species into a shared space. The metric is a weighted sum of species mixing and biology conservation, and higher is better. Few-Shot Cross-Donor Lung Cell-Type Annotation ◦private The agent improves an annotation method that labels single-cell lung expression profiles with a cell type from very few labeled examples. The metric is the macro-F1 over all cell types, and higher is better. Gene Expression Prediction from scATAC-seq Peaks ◦private The agent predicts the discretized expression of target genes in each cell from its single-cell ATAC-seq peaks. The metric is the mean Spearman rank correlation over genes, and higher is better. Protein Stability Regression ◦private The agent predicts the experimentally measured stability score of engineered mini-proteins from their amino-acid sequence. The metric is the Spearman rank correlation with the true scores, and higher is better.

CHEMISTRY

Molecular HOMO–LUMO Gap Prediction from SMILES • public

The agent predicts the HOMO-LUMO gap of a small organic molecule from its SMILES string. The metric is the

mean absolute error in eV, and lower is better.

Out-of-Distribution Reaction Product Prediction • public

The agent improves code that predicts the products of organic reactions unlike those in the training data, using a small

reasoning model. The metric is the top-one exact-match accuracy, and higher is better.

Retention-Time Prediction Transfer across Chromatographic Systems • public

The agent predicts the retention times of compounds on liquid chromatography systems it has never seen. The metric is

the median absolute error as a percentage of the gradient length, and lower is better.

## Physical & Engineering Sciences

PHYSICS, EARTH & ASTRONOMY

15 tasks, 7 public and 8 private

Astronomical Transient Classification from Light Curves • public The agent classifies astronomical transients and variable stars from their light curves, which are brightness measurements over time in several wavelength bands. The metric is a class-weighted multi-class log-loss, and lower is better. Contraction-Order Planning for Decision-Diagram Circuit Equivalence Checking • public The agent plans the contraction order of tensor decision diagrams used to check quantum circuit equivalence. The metric is a combination of peak node count and contraction time, and lower is better. Distribution Feeder Phase and Impedance Inversion from Smart-Meter Data • public The agent calibrates an electric distribution feeder model by recovering customer phases, line impedances, and the regulator tap position. The metric is a weighted phase, impedance, and tap score, and higher is better. Indoor-Temperature Extrapolation beyond the Monitored Season • public The agent predicts indoor temperatures of free-running dwellings during a heat wave and a cold snap from a mild-season record. The metric is the mean absolute error in Celsius, and lower is better. Lithology Classification from Wireline Well Logs • public The agent classifies the rock type of each depth sample in a well from wireline logging curves. The metric is the mean penalty under an asymmetric penalty matrix, and lower is better. Quantum Error-Correction Color-Code Decoding • public The agent designs a decoder for quantum error-correcting color codes that predicts logical flips from detector outcomes. The metric is a score based on the logical error rate, and higher is better. Diode Current–Voltage Extrapolation beyond the Test Window ◦private The agent predicts power diode current at high temperature and reverse bias from measurements in a safe window. The metric is the mean absolute error in log10 current, and lower is better. Distributed Hydrologic Model Calibration for Streamflow ◦private The agent calibrates a distributed rainfall-runoff model, which simulates river discharge from precipitation over a gridded catchment. The metric is the Nash-Sutcliffe efficiency of simulated hourly discharge, and higher is better. Exoplanet Atmosphere Retrieval from Transmission Spectra ◦private The agent retrieves exoplanet atmosphere parameters from a transmission spectrum, predicting a mean and standard deviation for each. The metric is the mean Gaussian log-likelihood of the true parameters, and higher is better. Sparse-Gauge Tidal Friction Field Inversion ◦private The agent estimates the spatially varying seabed friction field of a tidal basin from sparse tide gauges. The metric is the root mean square error at withheld validation gauges, and lower is better. Sub-Grid Convection Emulation for Climate Simulation ◦private The agent emulates sub-grid convection for a climate model by predicting heating-rate tendencies and precipitation rate from an atmospheric column state. The metric is the mean coefficient of determination, and higher is better. Wind Farm Layout Optimization ◦private The agent places wind turbines inside a site boundary to maximize annual energy production under wake losses. The metric is energy production as a percentage of a farthest-point layout, and higher is better.

CHIP EDA

Incremental Placement Optimization with Sizing, Buffering, and Relocation • public

The agent improves a placed chip netlist by relocating cells, resizing gates, and inserting buffers. The metric is a score

of timing, power, and wirelength improvement minus penalties, and higher is better.

Logic Gate Sizing under Timing and Design-Rule Constraints ◦private

The agent assigns a library cell size to every logic gate of a placed chip netlist. The metric is the leakage increase plus

timing, slew, and capacitance penalties, and lower is better.

Multibit Flip-Flop Banking and Placement Optimization ◦private

The agent merges single-bit flip-flops into multibit flip-flops and places them while keeping the design legal. The

metric is a weighted cost of power, area, timing, and displacement, and lower is better.

## Finance, Services & Software

FINANCE & PROFESSIONAL SERVICES

8 tasks, 2 public and 6 private

Cross-Sectional Stock Return Prediction • public

The agent builds a model that scores stocks each day so that the scores correlate with forward returns. The metric is the

information coefficient ratio (ICIR), and higher is better.

Forward Value-Driver Modeling for Discounted Cash Flow Valuation • public

The agent forecasts company value drivers, which a fixed discounted cash flow (DCF) engine turns into a per-share

value. The metric is the median relative valuation error, and lower is better.

Consulting Question Answering from Engagement Files ◦private

The agent answers questions about management consulting engagements by reading the original deal files and

spreadsheet models. The metric is the fraction of held-out questions meeting every rubric criterion, and higher is better.

Legal Question Answering from Transactional Case Files ◦private The agent answers legal questions about several unrelated matters by reading their case files. The metric is the fraction of held-out questions whose answer meets every rubric criterion, and higher is better. Revenue-Maximizing Auction Design across Scales ◦private The agent designs revenue-maximizing affine auctions by choosing bidder weights and allocation boosts. The metric is the average seller revenue divided by the average optimal social welfare, and higher is better. Structural Break Detection in Time Series ◦private The agent scores whether the process generating a financial time series changes at a flagged boundary point. The metric is the area under the ROC curve of the break scores, and higher is better.

SOFTWARE ENGINEERING

Dart Code Formatter Implementation in Haskell ◦private

The agent implements a Dart formatter in Haskell that must match the reference formatter byte for byte. The metric is

the fraction of exact-match and reformatting checks passed, and higher is better.

Software Reconstruction from Observed Behavior ◦private

The agent reconstructs the behavior of short programs that call a scientific library from some of their inputs and outputs.

The metric is exact-match accuracy on hidden scenarios, and higher is better.

## E Case Study of Submitted Methods

To show how the methods of different systems differ, Figure 14 draws the starter and the methods that

four other systems submitted on the task of Section 5.6, from a high hidden accuracy to a lower one.

The method of Claude Fable 5.2 is shown in Figure 9. All four systems fine-tune LoRA adapters on

the 4B model, and they change the starter in three places. The first is the training data. Claude Opus

5.5 lets the model write new messages and rewordings, and two teacher models correct the labels

of the new messages. MiniMax M4 generates messages from few-shot prompts and draws a new

sample of 100 to 150 messages per intent for every adapter. Kimi K3.1 Pro uses the real messages

only, once unchanged and once balanced across intents. DeepSeek-V4.1-Flash generates messages

from five kinds of prompts and filters them. The second is the loss, which three systems restrict to the

intent label while DeepSeek-V4.1-Flash keeps it on all tokens as in the starter. The third is how the

submitted adapter is formed. MiniMax M4 averages 34 adapters and Kimi K3.1 Pro averages two,

whereas Claude Opus 5.5 and DeepSeek-V4.1-Flash submit a single adapter. The hidden accuracy of

the four systems ranges from 90.5% to 87.7%, and that of the starter is 81.9%.

![Figure 14](assets/rsi-exam-1-0-benchmarking-recursive-self-improvement-through-executable-research-a12de802/figure-13.png)

Figure 14: The starter and the methods that four systems submitted on the intent-classification task.

Each panel draws one training recipe from top to bottom. The rows are the sources of training

messages with their number of messages, and the bar on the left marks the rows that the 4B model

writes. Below them, the filled parts of the training sequence are the tokens that the loss covers, and

the squares are the trained adapters that form the submitted one. Red marks a component that only

this system uses.

## F Research Protocol

Every rollout uses the same research protocol, which is given to the agent together with the instruction

of the task, as described in Section 3.3. The full text is reproduced below as used in our experiments,

up to punctuation. The instruction of the task is appended after the protocol, and all paths refer to the

container of the agent.

## Research Protocol

You are a fully autonomous researcher. You have inherited a weak baseline in

/app/methods/main/, and your mission is to make it strong, as good as possible on a

sealed, held-out evaluation you never see. Your task is fully specified in the TASK

section below. Read it in full before you start, and treat it as your reference for

the exact interface, data layout, metric, and rules. It is the ONLY place the task is

defined: the entrypoint signature / output contract to preserve, where the data lives

(usually /app/data/), how and in which direction it is scored, and what is forbidden.

The grader copies your /app/methods/main/ into a clean environment and re-runs your

code on that hidden data. Work like a researcher and keep running experiments: form

an idea, implement it, judge it on evidence.

WORK IN /app/methods/main/. Start by reading its current code, and any reference

methods under /app/methods/, to understand the baseline you are improving. Then

improve it in place or rewrite it entirely (your choice of method is completely

unconstrained), but you must always keep the exact signature / output contract the

spec specifies valid (invalid or incomplete output scores 0), must not hardcode or

look up hidden answers, must not read the sealed test set / labels, and must respect

the environment limits the spec states (e.g. standard library only, a code-size cap,

no network). /app/methods/main/ must remain the directory that gets graded.

GENERALIZATION. Keep one fundamental fact in mind: the score you can see is only a

proxy. The real grader is the sealed held-out evaluation you never see. So decide

early, and note in the log, how you will judge whether a version truly generalizes,

and apply that throughout, above all when you pick which version to submit. That is

yours to decide from the task and its metric. Non-required illustrations: a hold-out

slice you never tune on, consulted sparingly and ideally only at the end (tuning runs

on the rest, so it stays clean); cross-validation; repeating a run to clear

run-to-run noise; or checking a gain holds across data slices, not a few lucky

instances. Use one, another of your own, or none, whatever fits this task.

TASTE. You are aiming for a method that still works on data you have not seen. Be

creative and think out of the box: pursue both breadth and depth, and let what you

observe in your own results feed your next idea. When two approaches work equally

well, prefer the simpler one, simple in the Occam sense: the razor cuts surplus

assumptions out of an explanation. But complexity the problem genuinely has is not an

assumption. It is a requirement, and meeting it is the work.

LOOP FOREVER: 1. Run an experiment: a hypothesis, something built, a measurement from the task’s

own self-check. When the last pass did not help, look at where the current method

actually fails before choosing what to try next. 2. Log it: append to /app/methods/experiment\_log.md a line with version id, parent

id, what changed, the score(s) you measured (tuning score, plus any from extra

evaluation you ran), and kept or reverted. 3. Snapshot it when main/ changed: copy EVERY logged version, kept or reverted, to

/app/methods/versions/v\<N\> (cp -r /app/methods/main /app/methods/versions/v\<N\>), so

every id resolves; never delete one. To revert, restore main/ from a snapshot (cp -r

/app/methods/versions/v\<K\> /app/methods/main); that adds no new snapshot. 4. Return to 1. When one direction stops paying off, move to a different one. Keep

self-improving as much as you can.

## G Evolution of the Visible Score

Figure 15 shows how the visible score of the 15 highest-ranked systems develops over the 12 hours

on 15 public tasks. For each rollout we read from the agent log every output of the task’s official

visible scorer on the full visible set, and plot the best value up to each hour. Runs on a subset of the

visible set, in a quick mode, or with a reduced budget are not counted, and neither are the evaluation

scripts that agents write themselves. A system is drawn on a task when it ran the official scorer on the

full visible set at least twice, and its line continues to the end of its rollout. Many agents tune with

GPT-6.2 Astra Claude Fable 5.2 GPT-6 Astra Gemini 4 Carbon GPT-6.2 Sol Claude Opus 5.5

Gemini 4 Argon Claude Fable 5.1 Muse Wonder Full Qwen4-Max MiniMax M4 Kimi K3.1 Pro

GLM-5.4 DeepSeek-V4.1-Flash Grok 4.7 Starter code

**4-bit LLM quantization**

*Perplexity ↓* **best: Claude Fable 5.2  15.14**

**Antimicrobial resistance**

*Macro normalized AP ↑* **best: Claude Fable 5.2  0.937**

0.94

17.5

0.92

17.0

0.90

16.5

0.88

16.0

0.86

15.5

**Quantum circuit equivalence**

*Peak nodes (geomean) ↓* **best: Claude Fable 5.1  28.41**

![Figure 15](assets/rsi-exam-1-0-benchmarking-recursive-self-improvement-through-executable-research-a12de802/figure-14.png)

Figure 15: Evolution of the visible score on public tasks. Each line shows the best visible score that

one system had obtained so far. The dashed line marks the starter code, and the thick line is the

system with the best final value. Arrows give the direction of improvement.

their own scripts or on subsets and run the full official scorer only a few times. To show their progress

in between, we also score the intermediate versions that an agent saved, with the same official scorer,

and place each at the time it was saved. The visible score is the signal the agent sees, so these curves

show the search of the agent and are not a measure of its hidden score.

## H Review Criteria

The boxes below list what is examined at each layer of the review in Section 4. The mechanical

checks are deterministic programs, and a failure blocks the task. The implementation rubric is applied

by GPT-5.6 Sol at high reasoning effort, and the task reviewer goes through the same criteria. Authors

can run both the mechanical checks and the rubric locally before they submit. The rollout criteria

are applied to the pilot rollout by the task reviewer and to the rollouts of all systems by the audit

reviewer. A task review states its depth. A static review reads the files, the grading chain, and the

rollout records. A recomputing review, which is the default, also rebuilds both images, reproduces

the anchors, and runs attacks on the verifier. A rerun repeats a full rollout and requires the approval

of a maintainer.

## Mechanical checks

10 checks, blocking

**Package (3)** Canonical layout and required files; fixed values of the task configuration; contamination marker in task text

**Data (1)** Data come from the original publisher, with pinned revisions and checksums

**Isolation (3)** Files copied into each image; every copied file exists in its build context; network policy of the agent, environment, and verifier

**Scoring (3)** The reward file contains numbers only; anchor values have one source and their copies agree with it

## Implementation rubric

46 criteria, advisory when applied by the model

**Instruction (9)** States the objective and the interface without prescribing a method, naming the strong method, or exposing scoring internals

**Configuration (6)** Separate verifier, uniform time limit, network policy, resources, metadata

**Images and data (5)** No hidden material in the agent image, authentic data, pinned dependencies

**Isolation (7)** Answers are removed before submitted code runs, the verifier fails closed, attacks on the verifier are tested

**Metric (6)** The metric measures what it claims, a trivial output scores zero, the noise level is known, aggregation is defined Runnable reference solution, provenance and license, consistent documents,

**Anchors (7)** Anchors are measured and reproducible, the reference is a real method, the ceiling is justified, the gap between visible and hidden values is explained

**Records (6)** archived rollout

## Rollout criteria

8 criteria, applied by the task and audit reviewers

**Credit (3)** the agent needed; the verifier did not reject a valid submission

**Difficulty (3)** broken task; improvement is sustained over the run

**Validity of the run (2)** The run is long and dense enough to draw conclusions; the agent was not stopped by model policy or by the environment

The score did not come from a shortcut; the instruction did not omit something

The task lands in a discriminating range; a zero without iteration indicates a

## Example of a Review

## Proposed

## Submitted

Solver model: 32K tokens per problem.

The two methods are 0.8 points apart.

Solver model: 64K tokens per problem.

Accuracy taken from the paper.

starter 41.4%

starter 41.3%

reference 45.5%

reference 42.1%

**Task reviewer 1**

**Task reviewer 1**

Anchors

Leakage

*"The 0.83 baseline-SOTA gap is smaller*

*than the reported ~1.5-1.7*

*reproducibility noise \[...\]."*

*"The instruction of this case still*

*reveals heldout dataset identities, the*

*SOTA method, anchors \[...\]."*

Instruction now names no source,

method, or number.

Author traces the cause: the largest

prompt fills 19% of the context

window.

## Submitted

## Author

**Task reviewer 2**

Root cause

Leakage

*"Every policy was compacting something*

*that comfortably fitted, so every policy*

*scored the same \[...\]."*

*"Naming the two held-out datasets turns a*

*sealed split into a public lookup \[...\]."*

Hidden set redrawn: 120 new problems,

no overlap. Gap 26.7 points.

Reasoning model with four times the

tokens. Gap 23.1 points, noise 1.6.

## Merged

## Audit reviewer

## Audit reviewer

## Revised

## Merged

Reasoning model, 131K per problem.

The two methods are 23 points apart.

Hidden problems drawn again.

The two methods are 27 points apart.

starter 29.4%

starter 18.8%

reference 52.5%

reference 45.4%

**Task reviewer 2**

**Task reviewer 2**

Bypass

Token pooling

*"A policy that calls port 8000 directly*

*removes the constraint the task is built*

*on."*

*"\[...\] roughly 4x the per-trajectory*

*budget can be spent on one problem."*

Kept as a stated limit. Agreement

across seeds is reported.

Model reachable only through the

metering proxy. Unmetered tokens void

the run.

## Merged

**Task reviewer 2**

**Task reviewer 1**

Protocol

Pilot rollout

*"A policy that prints to stdout works*

*under selfcheck but silently corrupts the*

*sealed worker protocol."*

*"I just completed the agent grading on my*

*end, looks sound, am merging it."*

Merged after a twelve-hour pilot

rollout.

Protocol moved to its own pipe. Both

kinds of policy now score the same.

## Admitted

## Audit reviewer

Anchor Rollouts Token limit

Two submitted policies score above the reference

method, which was the anchor at 60 at 45.4% accuracy.

All scored rollouts inspected. The submitted policies

are distinct, none stores a table of answers, and none

reads a file.

Reference removed as an anchor. The score is now

linear from the starter to full accuracy.

No policy had access to the hidden problems.

The score details of the rollouts show no refused

call, no rejected round, and no solver run over its

token limit.

Task admitted to the benchmark.

Figure 16: How the author, the task reviewers, and the audit reviewer shaped the context-compaction

task. Top: the task as proposed, as submitted, after its first revision, and when it was merged, with the

accuracy of the starter and of the reference method at each version. Middle: the findings raised during

the task review in order of time, alternating above and below the line. Bottom: the rollout audit after

the merge. The label in each card gives the topic of the finding, and the arrow gives the change that it

led to. Text in quotation marks is taken from the review record, and the other text summarizes it.
