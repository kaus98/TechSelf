---
title: "ACAP: Asynchronous Coding Agents for Efficient Robot Control"
source: "Hugging Face Daily & Monthly Papers"
source_id: "huggingface-papers"
category: "paper"
url: "https://arxiv.org/pdf/2611.31205"
author: ""
published: "2026"
fetched_at: "2026-12-17T10:28:49+00:00"
tags: []
---

# ACAP: Asynchronous Coding Agents for Efficient Robot Control

_Original: https://arxiv.org/pdf/2611.31205_

![Figure 1](assets/acap-asynchronous-coding-agents-for-efficient-robot-control-b814ec6b/figure-01.png)

***Figure 1: Asynchronous reasoning with agent-directed coordination.** Left: Schematic timelines show parallel preparation with ordered vase access, and lead takeover followed by delegated ﬁnishing for towel folding. Top right: Mean physical progress and time cost across six tasks, with ﬁve trials per policy. Bottom right: Tasklevel time comparisons between Direct and ACAP in the task-coverage and repeated-trial studies.*

## Abstract

Coding agents can construct and revise robot behavior during execution, but using one agent for the whole robot can delay otherwise independent work. We introduce Asynchronous Coding Agents as Policy (ACAP), an asynchronous framework that organizes *one robot as a team of* *persistent agents*. Each member reasons and acts for a conﬁgurable control group, such as an arm with its gripper or the torso and chassis, enabling asynchronous reasoning and execution. However, diﬀerent robot components often have physical dependencies that require coordination. To address this challenge, ACAP introduces a hyper-agent that assigns tasks, coordinates dependencies, and dynamically allocates control between the lead and member agents. This allows independent work to progress concurrently while supporting tightly coupled manipulation when necessary. Across 72 real-world rollouts covering 25 task/platform settings, ACAP reduces task-balanced time cost by 28.2% compared with a single-agent Direct Policy, with improvements across Fully Parallel, Parallel-Sequential, and Collaborative tasks. Across all eight Collaborative settings, ACAP also achieves lower mean time cost than Fixed Delegation, where only member agents can control their assigned groups. An additional 90-rollout study shows lower mean 30-minute-capped time cost than Direct on all six tasks. We further demonstrate mobile manipulation using the same member interface for chassis and torso control. We present the framework and a real-world rollout dataset containing observations, generated programs, actions, and feedback to support research on how coding agents reason and act in the physical world.

**Project page:** `https://projects.zxhezexin.com/acap`

## Contents

## Abstract

. . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

## 1 Introduction

. . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

2 **Related work** . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

3 **Asynchronous Coding Agents as Policy** . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 3.1 Asynchronous reasoning and execution . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 3.2 Agentic coordination with a hyper-agent . . . . . . . . . . . . . . . . . . . . . . . . . . . . 3.3 Framework scaﬀolding . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

4 **Real-world evaluation** . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 4.1 Task categories . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 4.2 Policy variants . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 4.3 Evaluation design . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 4.4 Experimental conﬁguration . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 4.5 Evaluation metrics . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

5 **Results and analysis** . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 5.1 Eﬃciency of the asynchronous framework . . . . . . . . . . . . . . . . . . . . . . . . . . . 5.2 Agentic coordination for collaborative tasks . . . . . . . . . . . . . . . . . . . . . . . . . . 5.3 Sensitivity across repeated executions . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 5.4 Analysis of eﬃciency gains . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 5.5 Member agents with diﬀerent physical roles . . . . . . . . . . . . . . . . . . . . . . . . . .

## 6 A dataset of real-world coding-agent rollouts

## 7 Conclusion

. . . . . . . . . . . . . . . . . . . . . . . . . . .

. . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

**References** . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

**A Additional quantitative results** . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . A.1 Per-task comparisons . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . A.2 Physical progress and task completion over time . . . . . . . . . . . . . . . . . . . . . . . A.3 Variation across repeated executions . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

**B Task deﬁnitions and evaluation protocols** . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . B.1 Task-coverage tasks and protocol . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . B.2 Repeated-trial tasks and protocol . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . B.3 Physical-progress annotation . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

**C Coordination costs under ﬁxed delegation** . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

**D Mobile manipulation with a body member** . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

E**Rollout dataset for studying embodied coding agents** . . . . . . . . . . . . . . . . . . . . . . E.1 Dataset contents . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . E.2 Representing, planning and acting through code . . . . . . . . . . . . . . . . . . . . . . . .

## F Limitations and future work

. . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

## G Additional visual comparisons

. . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

*Asynchronous Coding Agents as Policy* Preprint

## 1 Introduction

Recent coding-agent policies can inspect a scene, construct numerical models, and write and revise robotcontrol programs during execution (Jia et al., 2026; Fu et al., 2026). They extend the executable-policy interface of Code as Policies (Liang et al., 2023) into sustained interaction with physical feedback. While learning from demonstrations produces increasingly capable visuomotor policies (Chi et al., 2023; Kim et al., 2024a; Black et al., 2024), coding agents can construct task-speciﬁc procedures. This ﬂexibility raises a practical question: *how can we organize coding agents to achieve eﬃcient robotic manipulation?*

Reasoning takes time. In a typical coding-agent policy, a single agent is responsible for the entire robot. Although it can issue concurrent motion commands, decisions about diﬀerent robot components still pass through the same reasoning process. For example, diagnosing a failed grasp with one arm may delay an independent action with the other. This suggests that distributing reasoning across diﬀerent robot components could improve task eﬃciency.

We introduce Asynchronous Coding Agents as Policy (ACAP), an asynchronous framework that *organizes* *a single robot as a team of persistent coding agents*. Each agent is assigned to a control group, such as an arm with its gripper or a body group comprising the torso and chassis. Each member observes, reasons, and acts within its scope while other members continue their work, enabling parallel reasoning and execution. Member agents can use lightweight reasoning conﬁgurations for local tasks, while a more capable coordinating agent reasons about the overall task.

However, independent reasoning does not imply independent physical actions. The agents share one physical robot, where one group’s actions can aﬀect another’s reach, support, or clearance. A straightforward approach assigns each control group permanently to a member agent. While this can work well for independent tasks, tightly coupled manipulation, such as folding cloth or opening a bottle, requires close coordination between agents. Repeated communication and synchronization can introduce substantial overhead, while one agent’s recovery actions may change the object state and invalidate another’s plan. The challenge is therefore to coordinate agents eﬃciently as physical dependencies change.

To address this challenge, ACAP introduces a *hyper-agent* that orchestrates the member agents. Unlike a ﬁxed delegation scheme, the hyper-agent decides not only what tasks to delegate, but also when the lead should take direct control of multiple robot components. It uses task progress and execution feedback to coordinate dependencies and dynamically allocate control between the lead and member agents. For example, in four-ﬂower insertion (Figure 1), the hyper-agent coordinates access to the shared vase while member agents prepare ﬂowers independently. For a shared towel-folding action, the lead can instead directly control both arms while members continue their analysis. The division of control can therefore adapt to the physical dependencies of the task.

We evaluate ACAP on real-world manipulation tasks, including Fully Parallel, Parallel-Sequential, and Collaborative tasks. Across 72 real-world rollouts covering 25 task/platform settings, ACAP reduces the task-balanced time cost by 28.2% compared with a single-agent Direct Policy, with improvements across all three task categories. To evaluate agentic coordination, we compare ACAP with Fixed Delegation, where only members control their assigned groups. ACAP achieves lower mean time cost across all eight evaluated Collaborative settings, supporting the beneﬁts of ﬂexible coordination for collaborative manipulation. An additional 90-rollout repeated-trial study shows lower mean 30-minute-capped time cost than Direct on all six tasks. We also demonstrate ACAP in mobile manipulation. Furthermore, we collect a real-world rollout dataset containing observations, generated programs, agent interactions, actions, and physical feedback to support future research on embodied coding agents.

Our contributions are threefold:

1. **Asynchronous agentic policy framework.** We introduce ACAP, which organizes a single robot as a team of persistent coding agents assigned to conﬁgurable control groups, enabling asynchronous reasoning and execution across diﬀerent robot components. 2. **Agentic coordination.** We introduce a hyper-agent that coordinates task dependencies and dynamically manages control allocation between the lead and member agents, supporting both independent and tightly coupled manipulation. 3. **Real-world evaluation and rollout dataset.** We evaluate the eﬃciency and coordination capabilities of ACAP across diverse real-world manipulation tasks. We also present a rollout dataset containing observations, generated programs, agent interactions, and physical execution feedback.

*Asynchronous Coding Agents as Policy* Preprint

## 2 Related work

**Coding agents as robot policies.** Language models ground plans in skills and feedback (Ichter et al., 2023; Huang et al., 2023b; Yao et al., 2023). Code as Policies and related systems express robot behavior as programs (Liang et al., 2023; Singh et al., 2023; Chen et al., 2024a; Mu et al., 2024), while VoxPoser and ReKep compute spatial maps and constraints (Huang et al., 2023a; 2024). CodeAct (Wang et al., 2024) and interactive robot policies (Jia et al., 2026; Fu et al., 2026) use code as an agent’s action interface. Recent GPT and Claude studies examine real-world robot control (SenseNova et al., 2026; Berman et al., 2026; Chu et al., 2026) and policy development in simulation (Xie et al., 2026). Harness VLA composes ﬁxed analytic primitives with a frozen VLA (Zhang et al., 2026). ACAP lets coding agents revise models, motion programs and recovery code, and distributes this work across persistent agents.

**Organizing agents within a robot.** Agent frameworks organize roles and communication (Wu et al., 2023; Hong et al., 2024; Chen et al., 2024b; Zhuge et al., 2024), including recursive task decomposition (Prasad et al., 2024). Robotics systems use functional hierarchies (Singh et al., 2025; Shi et al., 2025) or distribute work across embodiments (Mandi et al., 2024; Kannan et al., 2024; Zhang et al., 2024a;b). ACAP assigns agents to control groups within one robot, each observing, reasoning and acting. This permits lighter local reasoning, related to cost-aware model selection (Chen et al., 2023; Ong et al., 2025), while multi-agent failure analyses motivate examining coordination costs (Cemri et al., 2025).

**Asynchronous reasoning and execution.** Embodied First Exam includes a real-time setting where simulation continues during reasoning (Wang et al., 2026). CaP-X generates programs in parallel for central synthesis (Fu et al., 2026), LLMCompiler schedules parallel calls by dependency (Kim et al., 2024b), and Real-Time Chunking overlaps action generation and execution (Black et al., 2025). EMOS combines group discussion with asynchronous execution across robots (Chen et al., 2025). ACAP maintains persistent member policies whose programs and local knowledge persist across assignments and control transfers. Members can thus reason and recover concurrently while dependent physical actions wait.

**Coordinating physical dependencies.** Bimanual taxonomies and learned role assignment describe spatial and temporal coupling and complementary arm roles (Krebs and Asfour, 2022; Grannen et al., 2023). LABOR selects coordination patterns, DAG-Plan allocates dependency-graph tasks, and LLM+MAP generates symbolic partial-order plans (Chu et al., 2024; Gao et al., 2024; Chu et al., 2025). BiCICLe coordinates arm-speciﬁc LLMs through leader-conditioned trajectories and debate with fresh prompts (Palma et al., 2026). ACAP lets a strong coding agent coordinate persistent member policies as a hyper-agent, revising objectives, arranging synchronization and choosing between delegation and direct lead control of coupled groups. The framework enables concurrency and control transfer while leaving task-dependent coordination strategies to the coding agent.

## 3 Asynchronous Coding Agents as Policy

ACAP organizes several persistent policy agents within one robot. It separates two questions: *how* *can these agents progress independently, and how should their work be coordinated?* The asynchronous framework enables independent reasoning and execution. A hyper-agent assigns their work and decides when to coordinate actions (Figure 2).

### 3.1 Asynchronous reasoning and execution

Let C be the robot’s conﬁgured control groups, each bundling actuators such as an arm and gripper or a torso and chassis. A persistent member Mc serves each c ∈C, while a lead L can directly control multiple groups. Members are activated as needed.

Each active agent repeatedly observes, reasons and acts at its own pace. One member agent can diagnose a grasp while another plans a placement, without waiting for the other to ﬁnish a reasoning turn. Lowlevel controllers track the commanded motions, allowing both reasoning and physical execution to overlap. Additionally, members can use lighter reasoning for subtask execution while the hyper-agent considers the whole task, keeping the reasoning eﬃcient and within a manageable budget.

### 3.2 Agentic coordination with a hyper-agent

A *hyper-agent* reasons about and coordinates other agents’ work. Traditional handcrafted coordination rules encode human assumptions about how work should be organized, which could restrict a capable

![Figure 2](assets/acap-asynchronous-coding-agents-for-efficient-robot-control-b814ec6b/figure-02.png)

***Figure 2: Independent policy loops with agentic coordination.** (a) Member agents serve conﬁgurable control groups, illustrated by two arms with grippers and a body group comprising the torso and chassis. (b) The hyper-agent policy πH uses history hk and member reports to assign or revise work, authorize access, or arrange direct lead execution of coupled actions. Each member follows an independent observe–reason–code–execute loop. The ownership check ωk(c) permits only the current owner to command group c. (c) Persistent contexts, message buﬀers, event-based waits and exclusive ownership support asynchronous progress and coordinated control handoﬀs.*

frontier coding agent’s ability to adapt its coordination to the evolving physical situation. ACAP therefore lets the coding agent itself make task-dependent coordination decisions from observations, interaction history and member feedback.

At decision k, its policy πH selects an action uk using the interaction history hk and current command owners ωk. The history includes observations, member reports and computed results:

![Equation 1](assets/acap-asynchronous-coding-agents-for-efficient-robot-control-b814ec6b/eq-01.png)

An action uk can assign or revise work, request evidence, specify a dependency, authorize access to a shared workspace, or arrange direct lead execution. The index k counts hyper-agent decisions while members follow their own loops. The hyper-agent makes these decisions from feedback rather than following a supplied task graph.

Delegation gives a member an objective, an allowed scope of action and control of its group. Within that scope, it handles local planning and recovery. As dependencies change, the coordinating agent can keep work independent, sequence member actions at a shared workspace, or return control of coupled groups to the lead for a joint action. The hyper-agent can also leave collaborative work with members whose roles complement one another.

### 3.3 Framework scaffolding

The framework provides four mechanisms that support concurrent work and control transfers while leaving task-dependent coordination decisions to the hyper-agent (Figure 2c).

**Persistent contexts.** Each member keeps its observations, conversation history and generated programs across assignments and control transfers within an episode. It can continue from previous work without restarting its session or rebuilding its local context. Members can also continue analysis while the lead controls their groups.

**Message buﬀers.** Member agents report to the hyper-agent, which sends objectives, revisions and relevant evidence. Instructions and reports remain in message buﬀers until the receiving agent conﬁrms receipt. Agents can therefore work at diﬀerent speeds, with updates kept available while a recipient is busy.

**Event-based waits.** A synchronization point speciﬁes *which actions must wait and what evidence* *permits them to continue*. Agents can wait for any or all speciﬁed events while other work continues. The hyper-agent speciﬁes the required events, and the agents check whether the reported physical conditions

*Asynchronous Coding Agents as Policy* Preprint

permit action. For example, during ﬂower insertion in Figure 1, one member prepares and orients its ﬂower while another inserts and withdraws from the vase. The clearance report provides the synchronization event for authorizing the next insertion. Only vase entry waits for the access grant, so preparation can overlap.

**Exclusive control ownership.** Command ownership is separate from permission to access a shared workspace. The framework accepts commands for each control group only from its current owner. Ownership cannot change while a call to the robot controller is in progress. Initially, the lead controls each available group. Delegation transfers ownership to a member, and takeover returns it to the lead. Transfers preserve controller targets, allowing responsibility to change without stopping motion or releasing held objects. The new owner checks physical feedback before acting.

## 4 Real-world evaluation

### 4.1 Task categories

All experiments use real robots. Following spatial and temporal distinctions in bimanual manipulation (Krebs and Asfour, 2022; Chu et al., 2024), we group tasks by dependencies between control groups to test both concurrent work and coordination.

In (i) *Fully Parallel* tasks, control groups execute subtasks independently, as in collecting batteries into separate plates. In (ii) *Parallel-Sequential* tasks, actions depend on another group’s progress or access to a shared workspace, as when ﬂowers are prepared independently but inserted into a shared vase in sequence. In (iii) *Collaborative* tasks, control groups jointly support, move or deform an object, as in towel folding.

### 4.2 Policy variants

All three policies have access to the same observation modalities, numerical tools and robot-control interface:

**Direct Policy (Direct).** One coding agent reasons and controls the whole robot. It can issue concurrent robot commands, but planning and control share the same context.

**Fixed Delegation (Fixed).** A lead observes, assigns work, replans and synchronizes member agents. Only members command their assigned groups, so assignments and timing can change but ownership cannot return to the lead.

**Asynchronous Coding Agents as Policy (ACAP).** The full method in Section 3: the coordinating agent chooses assignments and dependencies, retaining delegated execution or returning groups to the lead when direct coordination is appropriate.

### 4.3 Evaluation design

We evaluate the eﬃciency of distributing reasoning and control and the role of agentic coordination in collaborative tasks.

**Task-coverage study.** This study evaluates the framework’s eﬃciency and reliability across diverse tasks and robot setups. It comprises 72 episodes across 25 task/platform settings. Direct versus ACAP spans all three dependency categories, while Fixed versus ACAP focuses on the eight Collaborative settings.

**Repeated-trial study.** To complement task coverage, this study evaluates variation within each task and the consistency of the observed eﬃciency gains across executions. It comprises 90 episodes across six tasks, with ﬁve trials per task and policy and two tasks per dependency category. We reset the objects to corresponding initial arrangements across policy trials.

The above studies use bimanual manipulation tasks. To examine the framework’s applicability to other physical roles, we also extend it to mobile manipulation, with a body member controlling the chassis and torso alongside two arm members (Section 5.5).

*Asynchronous Coding Agents as Policy* Preprint

### 4.4 Experimental configuration

We use a Galaxea R1 Pro 2025 robot and four AgileX PiPER-family setups, including PiPER and PiPER- X. Platform details and task assignments are provided in the supplementary material.

The lead agent and coordination hyper-agent share substantial context, and the frontier coding agent is capable of both coordination and direct robot control. We therefore instantiate both roles in a single session, avoiding separate instances with largely overlapping context. Direct and the lead agents in Fixed and ACAP use Astra with xhigh reasoning. Member agents use Astra with medium reasoning. Model and reasoning settings remain ﬁxed within an episode. The Direct comparison includes lighter member reasoning. The Fixed comparison holds these settings constant and changes control permissions and role instructions. Each rollout starts with fresh agent sessions, without conversations or task-speciﬁc programs from earlier rollouts. Operators monitor safety without providing task guidance or manipulation assistance.

### 4.5 Evaluation metrics

**Time cost.** Elapsed time Ti is measured from the start of policy execution to the recorded outcome, or to the end of the episode when no outcome is declared. It includes reasoning, computation, waiting, movement and recovery, but excludes task setup before policy execution. In the task-coverage study, the time cost for recorded outcome oi is

{ Ti, oi = completed, (2) max(Ti, 30 min), otherwise.

Li =

An unsuccessful early stop incurs at least 30 minutes, while durations beyond 30 minutes remain uncapped.

We average repetitions within each setting, then weight common settings equally. Every episode contributes without giving more weight to settings with more repetitions.

For repeated trials, we report the mean and sample standard deviation of the 30-minute time cost, = min(Li, 30 min). Tasks completed within the budget receive their elapsed time, and all other runs receive 30 minutes. Standard deviations across the ﬁve trials of each task and policy describe within-task variation.

![Equation 2](assets/acap-asynchronous-coding-agents-for-efficient-robot-control-b814ec6b/eq-02.png)

**Physical progress and AUC.** We report graded physical-progress scores on a 0–100 scale, where higher scores indicate greater physical achievement. Human annotators follow a shared task-speciﬁc rubric, marking when milestones are ﬁrst reached and scoring completed work and partial achievement. The rubric deﬁnes milestone scores and allows intermediate scores based on the physical quality of the observed result. These annotations deﬁne each episode’s progress curve, which records the highest score attained by each time. To summarize progress over time, we compute normalized AUC (area under curve) by integrating this curve over 30 minutes and dividing by such a time period. Higher normalized AUC indicates more physical progress achieved earlier. For aggregate comparisons, we average episodes within each setting, then weight settings equally.

## 5 Results and analysis

We ﬁrst examine eﬃciency across task dependencies (Section 5.1) and the role of agentic coordination in collaborative manipulation (Section 5.2). We then assess how these ﬁndings vary across repeated executions of the same tasks (Section 5.3). Timing analysis examines the associated reasoning, execution and coordination costs (Section 5.4). Mobile manipulation examines how the member interface supports diﬀerent physical roles.

### 5.1 Efficiency of the asynchronous framework

ACAP has a lower task-balanced time cost and higher physical-progress AUC than Direct in each dependency category (Table 1). Its advantage extends from independent work to ordered access and coupled manipulation. Even when some actions must be coordinated, members can prepare, perceive and recover independently between those actions. The supplementary material reports physical progress and task completion at ﬁve-minute intervals.

![Table 1](assets/acap-asynchronous-coding-agents-for-efficient-robot-control-b814ec6b/table-01.png)

***Table 1: Asynchronous framework versus Direct.** Comparison across 25 task/platform settings. Time is task-balanced mean elapsed time in minutes, with a 30-minute minimum for noncompletion. Human annotators assess physical progress. AUC averages physical progress over 30 minutes (0–100), rewarding earlier progress. Bold marks the lowest time and highest AUC.*

![Figure 3](assets/acap-asynchronous-coding-agents-for-efficient-robot-control-b814ec6b/figure-03.png)

***Figure 3: Visible progress with Direct and ACAP.** Three cases cover Fully Parallel and Parallel-Sequential*

tasks across Galaxea R1 Pro and two AgileX PiPER installations. Columns share elapsed times within each task. Row labels give observed episode durations, and ended marks repeated ﬁnal images.

Figure 3 connects these diﬀerences to physical progress: In battery collection, separate destinations allow independent pickups and placements. In hotel preparation, local pickup and reorientation run in parallel while the lead schedules tray access. In ﬂower insertion, vase entry must be ordered, but stem preparation can proceed alongside insertion (Figure 1). In the two-ﬂower trace, the ﬁnished member uses its wrist camera to reveal the other stem’s occluded tip. Parallel work remains useful even with shared resources and changing information needs.

Section 5.3 examines the consistency of these eﬃciency gains across repeated executions.

### 5.2 Agentic coordination for collaborative tasks

ACAP has lower mean time cost than Fixed in every Collaborative setting (per-task results in the supplementary material) and improves on Direct on average (Table 2). Physical-progress AUC also favors ACAP over both policies on this subset. Fixed already supports multiple agents, lead planning and synchronization. ACAP adds the choice to execute coupled actions directly while retaining delegated work where useful. Its lower average cost supports this ﬂexibility.

Figure 4 shows two ways to coordinate a shared object. For towel folding, the lead takes over both arms for a shared fold while retaining member analysis. Completion time is close to Direct, whereas Fixed continues through additional preparation and ﬁnishing. For bottle opening, ACAP keeps stabilization and twisting delegated. Only ACAP achieves task completion. Both baselines fail after arm crossing triggers

![Table 2](assets/acap-asynchronous-coding-agents-for-efficient-robot-control-b814ec6b/table-02.png)

***Table 2: Agentic coordination versus ﬁxed delegation.** Results averaged across eight Collaborative settings, reusing their Direct/ACAP episodes from Table 1. Fixed and ACAP share agent conﬁgurations, with Direct included as a reference. Time, AUC and bold text follow Table 1.*

![Figure 4](assets/acap-asynchronous-coding-agents-for-efficient-robot-control-b814ec6b/figure-04.png)

***Figure 4: Coordination on Collaborative tasks.** ACAP uses direct lead execution for towel folding and complementary member roles for bottle opening. Columns share elapsed times. Failed denotes task noncompletion. Both bottle baselines trigger hardware faults after arm crossing. Later Fixed columns repeat its last available image.*

hardware faults. These cases illustrate why agentic coordination includes both organizing member actions and deciding when to act directly.

The Fixed traces show why distributing a shared action can be costly even when it succeeds. In fruitbasket lifting, about 156 seconds elapse between the preparation instruction and the ﬁrst motion command, including local computation and checks. In carton lifting, one member’s wait condition does not recognize the shared start signal, requiring a later corrective command. Both episodes eventually complete, but converting readiness reports into a joint action requires further coordination. The supplementary material analyzes these diﬃculties and recoveries across the ten Fixed episodes in the task-coverage study.

### 5.3 Sensitivity across repeated executions

The repeated trials assess how performance varies within the same task and whether the observed eﬃciency gains hold consistently across executions. Each of the three policies runs ﬁve times on six tasks, with fresh agent sessions for every trial. Table 3 reports time cost and physical-progress AUC within 30 minutes. Individual runs are shown in the supplementary material.

ACAP has lower mean capped cost than Direct on all six tasks, with a task-balanced reduction of 29.4%.

Human assessment also favors ACAP under common physical scoring, with higher physical-progress AUC on ﬁve of the six tasks. The elapsed-time and physical-progress results therefore provide complementary evidence that the eﬃciency gains persist across repeated executions.

![Table 3](assets/acap-asynchronous-coding-agents-for-efficient-robot-control-b814ec6b/table-03.png)

***Table 3: Repeated-trial eﬃciency and physical progress.** Five trials per task and policy. Time is mean 30-minute-capped cost in minutes, with sample SD in smaller type. AUC uses the physical-progress deﬁnition in Table 1. Bold marks the lowest mean time and highest AUC. The ﬁnal row averages the six task means.*

ACAP Direct Fixed Delegation

Time ↓ AUC ↑ Time ↓ AUC ↑ Time ↓ AUC ↑ Task

## Fully Parallel

![Equation 3](assets/acap-asynchronous-coding-agents-for-efficient-robot-control-b814ec6b/eq-03.png)

**12.54** ± 1.95 **73.7** **14.30** ± 5.87 **75.2**

![Equation 4](assets/acap-asynchronous-coding-agents-for-efficient-robot-control-b814ec6b/eq-04.png)

## Parallel-Sequential

![Equation 5](assets/acap-asynchronous-coding-agents-for-efficient-robot-control-b814ec6b/eq-05.png)

**22.89** ± 6.78 **56.6** **12.17** ± 4.70 **69.2**

![Equation 6](assets/acap-asynchronous-coding-agents-for-efficient-robot-control-b814ec6b/eq-06.png)

## Collaborative

![Equation 7](assets/acap-asynchronous-coding-agents-for-efficient-robot-control-b814ec6b/eq-07.png)

**16.47** ± 3.36 **65.1** **75.2** **12.45**

![Equation 8](assets/acap-asynchronous-coding-agents-for-efficient-robot-control-b814ec6b/eq-08.png)

## All six tasks

21.43 58.1 23.73 48.6 **15.14** **68.3**

Wiping and towel arrangement gives the clearest separation across trials: every ACAP trial ﬁnishes before every Direct trial, and both policies complete all ﬁve. This shows a consistent advantage in completing the same physical workload across repeated executions.

The Collaborative trials also favor ACAP over Fixed. ACAP completes ten of ten runs, compared with eight for Direct and three for Fixed. Fixed completes all wiping trials, yet struggles when the arms must jointly fold or support an object. Its ability to distribute independent work therefore does not ensure eﬀective collaboration. Allowing the hyper-agent to revise the division of control remains useful across repeated executions of these tasks.

### 5.4 Analysis of efficiency gains

We analyze execution traces to examine how asynchronous work and eﬀective coordination relate to ACAP’s eﬃciency gains. Reasoning work is the summed duration of agents’ active responses. We measure overlaps between agents’ reasoning, between reasoning and robot execution, and between control groups’ execution. Coordination waiting measures explicit waits. Overlap terms enter negatively in the Direct comparison.

***Table 4: Timing analysis of eﬃciency gains.** Times are in minutes and exclude outcome penalties. (a) ACAP relative to Direct in both studies. (b) Fixed versus ACAP on repeated Collaborative tasks.*

## (a) Asynchrony gains

Timing term Coverage Repeated

Extra reasoning work +4.95 +6.29 −8.17 −9.51 Reasoning overlap −1.35 −1.44 Reasoning/execution overlap −0.18 −0.14 Execution overlap

−4.80 −5.23 Elapsed-time diﬀerence

## (b) Coordination gains

ACAP Timing measure Fixed

Reasoning work 46.92 23.29

Concurrent reasoning 14.78 6.86

Coordination waiting 13.86 2.85

Elapsed time 28.83 14.46

**Asynchrony accommodates more agent work in less elapsed time.** We ﬁrst compare ACAP with Direct to examine how concurrent work relates to elapsed time (Table 4(a)). In both studies, ACAP performs more summed reasoning work but ﬁnishes sooner. The timing components show the same pattern across the two studies: overlap between agents’ reasoning and between reasoning and robot execution dominates the reported timing gains, while overlap between control groups’ execution contributes comparatively little. Thus, the eﬃciency gain primarily accompanies overlapping reasoning and execution, rather than more simultaneous robot motion alone.

**Eﬀective coordination matters beyond enabling parallel agents.** We next examine whether enabling concurrent work is suﬃcient for eﬃcient collaboration. Fixed and ACAP use the same model

*Asynchronous Coding Agents as Policy* Preprint

conﬁgurations and both support asynchronous work, allowing their comparison to examine the role of adaptive coordination. On the two repeated Collaborative tasks, Fixed spends more time reasoning concurrently yet takes longer overall, while ACAP incurs less reasoning work and coordination waiting (Table 4(b)). More concurrent reasoning therefore need not translate into shorter elapsed time. These results support the value of adapting the division of control on coupled tasks, beyond simply allowing agents to run asynchronously.

### 5.5 Member agents with different physical roles

We instantiate the general organization in Figure 2(a) with three member agents on a Galaxea R1 Pro: two arms with grippers, and a body member comprising the chassis and torso. The body member uses the same assignment and reporting interface as the arm members. Asked to collect ﬂowers from separate surfaces and place them in a ﬂoor basket, the robot travels to the ﬂowers, grasps them and adjusts its body to reach the basket.

Body motion changes the workspace of both arms. The lead waits for carrying-pose reports before authorizing descent, then revises the placement order when one arm cannot reach the basket. The members retain control throughout, while the lead adapts their objectives and dependencies. ACAP completes the task, with both ﬂowers visible in the basket. The supplementary material presents the visual sequence and interactions across the three members.

## 6 A dataset of real-world coding-agent rollouts

The rollout dataset links observations, generated programs and numerical results to agent communication, actions, feedback and outcomes. The programs show a recurring process: build a local analytical model, derive an action, and check the object’s response. A ﬁtted bottle axis determines a corrective wrist rotation. During carton lifting, a member tracks printed features to correct a mistaken slip diagnosis while the lead controls the robot. These examples connect mathematical reasoning to physical decisions. The supplementary material traces these computations and their revisions and describes the release contents. The dataset makes these processes available for systematic study.

## 7 Conclusion

ACAP organizes one robot as a team of persistent agents assigned to conﬁgurable control groups. This deﬁnition accommodates diﬀerent numbers of members and physical roles. The asynchronous framework lets local reasoning and execution progress independently, while a hyper-agent coordinates dependencies and adjusts the division of control. Across the experiments, ACAP reduces mean time cost relative to Direct, and ﬂexible coordination improves on permanent member control for Collaborative tasks. The rollout dataset connects these decisions to generated programs and physical feedback for further study.

*Asynchronous Coding Agents as Policy* Preprint

## References

Shmuel Berman, Michael Ilie, Jia Deng, and Daniel Freeman. Claude plays robotics. Anthropic research report, July 2026. URL `https://www.anthropic.com/research/claude-plays-robotics`. `https://www.anthropic.` `com/research/claude-plays-robotics`.

Kevin Black, Noah Brown, Danny Driess, et al. π0: A vision-language-action ﬂow model for general robot control. *arXiv preprint arXiv:2410.24164*, 2024. URL `https://arxiv.org/abs/2410.24164`.

Junting Chen, Yao Mu, Qiaojun Yu, Tianming Wei, Silang Wu, Zhecheng Yuan, Zhixuan Liang, Chao Yang, Kaipeng Zhang, Wenqi Shao, Yu Qiao, Huazhe Xu, Mingyu Ding, and Ping Luo. RoboScript: Code Generation for Free-Form Manipulation Tasks across Real and Simulation. *arXiv preprint arXiv:2402.14623*, 2024a. URL `https://arxiv.org/abs/2402.14623`.

Junting Chen, Checheng Yu, Xunzhe Zhou, Tianqi Xu, Yao Mu, Mengkang Hu, Wenqi Shao, Yikai Wang, Guohao Li, and Lin Shao. EMOS: Embodiment-aware heterogeneous multi-robot operating system with LLM agents. In *International Conference on Learning Representations*, 2025. URL `https://openreview.net/forum?id=` Ey8KcabBpB.

Lingjiao Chen, Matei Zaharia, and James Zou. FrugalGPT: How to Use Large Language Models While Reducing Cost and Improving Performance. *arXiv preprint arXiv:2305.05176*, 2023. URL `https://arxiv.org/abs/2305.` 05176.

Weize Chen, Yusheng Su, Jingwei Zuo, Cheng Yang, Chenfei Yuan, Chi-Min Chan, Heyang Yu, Yaxi Lu, Yi-Hsin Hung, Chen Qian, Yujia Qin, Xin Cong, Ruobing Xie, Zhiyuan Liu, Maosong Sun, and Jie Zhou. AgentVerse: Facilitating Multi-Agent Collaboration and Exploring Emergent Behaviors. In *International Conference on* *Learning Representations*, 2024b. URL `https://openreview.net/forum?id=EHg5GDnyq1`.

Cheng Chi, Zhenjia Xu, Siyuan Feng, Eric Cousineau, Yilun Du, Benjamin Burchﬁel, Russ Tedrake, and Shuran Song. Diﬀusion policy: Visuomotor policy learning via action diﬀusion. *arXiv preprint arXiv:2303.04137*, 2023. URL `https://arxiv.org/abs/2303.04137`.

Kun Chu, Xufeng Zhao, Cornelius Weber, Mengdi Li, Wenhao Lu, and Stefan Wermter. Large Language Models for Orchestrating Bimanual Robots. In *2024 IEEE-RAS 23rd International Conference on Humanoid Robots*

Kun Chu, Xufeng Zhao, Cornelius Weber, and Stefan Wermter. LLM+MAP: Bimanual Robot Task Planning using Large Language Models and Planning Domain Deﬁnition Language. *arXiv preprint arXiv:2503.17309*, 2025. URL `https://arxiv.org/abs/2503.17309`.

Zhaoyang Chu, Earl T. Barr, Claire Le Goues, Peter O’Hearn, Mark Harman, Federica Sarro, and He Ye. OpenRUA: Robot-use agents are zero-shot visuomotor policies. *arXiv preprint arXiv:2610.02459*, 2026. URL `https://arxiv.org/abs/2610.02459`.

Letian Fu, Justin Yu, Karim El-Refai, Ethan Kou, Haoru Xue, Huang Huang, Wenli Xiao, Guanzhi Wang, Dantong Niu, Fei-Fei Li, Guanya Shi, Jiajun Wu, Shankar Sastry, Yuke Zhu, Ken Goldberg, and Linxi “Jim” *arXiv* Fan. CaP-X: A framework for benchmarking and improving coding agents for robot manipulation. *preprint arXiv:2603.22435*, 2026. URL `https://arxiv.org/abs/2603.22435v2`. Version 2.

Zeyu Gao, Yao Mu, Jinye Qu, Mengkang Hu, Lingyue Guo, Ping Luo, and Yanfeng Lu. DAG-Plan: Generating Directed Acyclic Dependency Graphs for Dual-Arm Cooperative Planning. *arXiv preprint arXiv:2406.09953*, 2024. URL `https://arxiv.org/abs/2406.09953v1`.

Jennifer Grannen, Yilin Wu, Brandon Vu, and Dorsa Sadigh. Stabilize to act: Learning to coordinate for bimanual manipulation. In *Proceedings of The 7th Conference on Robot Learning*, volume 229 of *Proceedings of Machine* *Learning Research*, pages 563–576, 2023. URL `https://proceedings.mlr.press/v229/grannen23a.html`.

Sirui Hong, Mingchen Zhuge, et al. MetaGPT: Meta programming for a multi-agent collaborative framework. In *International Conference on Learning Representations*, 2024. URL `https://openreview.net/forum?id=` VtmBAGCN7o.

*Asynchronous Coding Agents as Policy* Preprint

Wenlong Huang, Chen Wang, Ruohan Zhang, Yunzhu Li, Jiajun Wu, and Li Fei-Fei. Voxposer: Composable In *Proceedings of The 7th Conference on* 3d value maps for robotic manipulation with language models. *Robot Learning*, volume 229 of *Proceedings of Machine Learning Research*, pages 540–562, 2023a. URL https: //proceedings.mlr.press/v229/huang23b.html.

Wenlong Huang, Fei Xia, Ted Xiao, Harris Chan, Jacky Liang, Pete Florence, Andy Zeng, Jonathan Tompson, Igor Mordatch, Yevgen Chebotar, Pierre Sermanet, Tomas Jackson, Noah Brown, Linda Luu, Sergey Levine, Karol Hausman, and Brian Ichter. Inner monologue: Embodied reasoning through planning with language models. In *Proceedings of The 6th Conference on Robot Learning*, volume 205 of *Proceedings of Machine Learning Research*, pages 1769–1782, 2023b. URL `https://proceedings.mlr.press/v205/huang23c.html`.

Wenlong Huang, Chen Wang, Yunzhu Li, Ruohan Zhang, and Li Fei-Fei. ReKep: Spatio-Temporal Reasoning of Relational Keypoint Constraints for Robotic Manipulation. *arXiv preprint arXiv:2409.01652*, 2024. URL `https://arxiv.org/abs/2409.01652`.

Brian Ichter, Anthony Brohan, Yevgen Chebotar, Chelsea Finn, Karol Hausman, et al. Do as i can, not as i say: Grounding language in robotic aﬀordances. In *Proceedings of The 6th Conference on Robot Learning*, volume 205 of *Proceedings of Machine Learning Research*, pages 287–318, 2023. URL `https://proceedings.` `mlr.press/v205/ichter23a.html`.

Mengzhao Jia, Yang Lin, Xixin Zhang, Zhihan Zhang, Xiaobai Liu, and Meng Jiang. Agent as policy for robotic manipulation. *arXiv preprint arXiv:2609.12541*, 2026. URL `https://arxiv.org/abs/2609.12541v2`. Version 2.

Moo Jin Kim, Karl Pertsch, Siddharth Karamcheti, et al. OpenVLA: An open-source vision-language-action model. *arXiv preprint arXiv:2406.09246*, 2024a. URL `https://arxiv.org/abs/2406.09246`.

Sehoon Kim, Suhong Moon, Ryan Tabrizi, Nicholas Lee, Michael W. Mahoney, Kurt Keutzer, and Amir Gholami. An LLM compiler for parallel function calling. In *Proceedings of the 41st International Conference on Machine* *Learning*, volume 235 of *Proceedings of Machine Learning Research*, pages 24370–24391, 2024b. URL https: //proceedings.mlr.press/v235/kim24y.html.

`https://arxiv.org/abs/2209.07753`.

Yao Mu, Junting Chen, Qing-Long Zhang, Shoufa Chen, Qiaojun Yu, Chongjian Ge, Runjian Chen, Zhixuan Liang, Mengkang Hu, Chaofan Tao, Peize Sun, Haibao Yu, Chao Yang, Wenqi Shao, Wenhai Wang, Jifeng Dai, Yu Qiao, Mingyu Ding, and Ping Luo. RoboCodeX: Multimodal code generation for robotic behavior synthesis. In *Proceedings of the 41st International Conference on Machine Learning*, volume 235, pages 36434–36454, 2024. URL `https://proceedings.mlr.press/v235/mu24a.html`.

Isaac Ong, Amjad Almahairi, Vincent Wu, Wei-Lin Chiang, Tianhao Wu, Joseph E. Gonzalez, M Waleed Kadous, In *International Conference on* and Ion Stoica. RouteLLM: Learning to route llms from preference data. *Learning Representations*, 2025. URL `https://openreview.net/forum?id=8sSqNntaMr`.

Alessio Palma, Indro Spinelli, Vignesh Prasad, Luca Scofano, Yufeng Jin, Georgia Chalvatzaki, and Fabio Galasso. Bimanual Robot Manipulation via Multi-Agent In-Context Learning. *arXiv preprint arXiv:2604.20348*, 2026. URL `https://arxiv.org/abs/2604.20348v1`.

SenseNova, Joint Research Team, Zhongang Cai, Ziang Cao, Tailai Chen, Han Chong Chua, Linjun Dai, Hanming Deng, Hokin Deng, Haiwen Diao, Chenjing Ding, Weichen Fan, Xiao Fu, Zerui Gong, Chenyang Gu, Zexin He,

*Asynchronous Coding Agents as Policy* Preprint

Zhi Hou, Bo Li, Qinyue Li, Quanzhou Li, Xiaowan Li, Zhichao Liao, Dahua Lin, Zilong Lin, Bo Liu, Chunxiao

Liu, Pengfei Liu, Tianqi Liu, Ziwei Liu, Chen Change Loy, Lewei Lu, Jiapeng Luo, Yuexiao Ma, Liang Pan,

Xingang Pan, Oscar Qian, Ziyi Shang, Yuyao Shao, Dawei Su, Dacheng Tao, Qingyi Tao, Quan Wang, Ruisi

Wang, Xiaogang Wang, Ziyi Wang, Beichen Wen, Donghao Wu, Jiaxu Wu, Silei Wu, Xiaoming Wu, Zhonghua

Wu, Hongcan Xiao, Weiye Xu, Atsushi Yamashita, Lei Yang, Zhe Yang, Baiqiao Yin, Wanqi Yin, Hanfei Zhao, *arXiv preprint*

Tianbo Zhong, Long Zhuo, and Jing Zuo. Has GPT-6-Astra achieved embodied intelligence?

*arXiv:2610.22471*, 2026. URL `https://arxiv.org/abs/2610.22471`.

Lucy Xiaoyang Shi, Brian Ichter, Michael Robert Equi, Liyiming Ke, Karl Pertsch, Quan Vuong, James Tanner, Anna Walling, Haohuan Wang, Niccolo Fusai, Adrian Li-Bell, Danny Driess, Lachy Groom, Sergey Levine, and Chelsea Finn. Hi Robot: Open-ended instruction following with hierarchical vision-language-action models. In *Proceedings of the 42nd International Conference on Machine Learning*, volume 267 of *Proceedings of Machine* *Learning Research*, pages 54919–54933, 2025. URL `https://proceedings.mlr.press/v267/shi25d.html`.

`https://doi.org/10.1109/iros60139.2025.11247340`.

Kangrui Wang, Qineng Wang, Changhe Chen, Pingyue Zhang, Chi Gui, Feishi Wang, Canyu Chen, Wenli Xiao, Xiaoyu Huang, Tonghe Zhang, Linjie Li, Zihan Wang, Minyeong Kim, Yiyou Sun, Mingkai Deng, Jinyu Hou, Qi Zhu, Han Liu, Eric P. Xing, Huaxiu Yao, Zhiwen Fan, Yuejiang Liu, Dawn Song, Pieter Abbeel, Li Fei-Fei, Jiajun Wu, Yuke Zhu, Guanya Shi, Ruohan Zhang, and Manling Li. Embodied ﬁrst exam. *arXiv preprint* *arXiv:2611.12177*, 2026. URL `https://arxiv.org/abs/2611.12177`.

Xingyao Wang, Yangyi Chen, Lifan Yuan, Yizhe Zhang, Yunzhu Li, Hao Peng, and Heng Ji. Executable code actions elicit better LLM agents. In *Proceedings of the 41st International Conference on Machine Learning*, volume 235, pages 50208–50232, 2024. URL `https://proceedings.mlr.press/v235/wang24h.html`.

Qingyun Wu, Gagan Bansal, Jieyu Zhang, Yiran Wu, Beibin Li, Erkang Zhu, Li Jiang, Xiaoyun Zhang, Shaokun Zhang, Jiale Liu, Ahmed Hassan Awadallah, Ryen W White, Doug Burger, and Chi Wang. AutoGen: Enabling *arXiv preprint arXiv:2308.08155*, 2023. Next-Gen LLM Applications via Multi-Agent Conversation. URL `https://arxiv.org/abs/2308.08155`.

Shuangyu Xie, Kaiyuan Chen, and Ken Goldberg. Revisiting the “Push-T” robot manipulation task with agentic robotics. *arXiv preprint arXiv:2608.18227*, 2026. URL `https://arxiv.org/abs/2608.18227`.

Shunyu Yao, Jeﬀrey Zhao, Dian Yu, Nan Du, Izhak Shafran, Karthik Narasimhan, and Yuan Cao. ReAct:

Synergizing reasoning and acting in language models. In *International Conference on Learning Representations*,

2023. URL `https://openreview.net/forum?id=WE_vluYUL-X`.

Hongxin Zhang, Weihua Du, Jiaming Shan, Qinhong Zhou, Yilun Du, Joshua B. Tenenbaum, Tianmin Shu, and Chuang Gan. Building Cooperative Embodied Agents Modularly with Large Language Models. In *International* *Conference on Learning Representations*, 2024a. URL `https://openreview.net/forum?id=EnXJfQqy0K`.

Hongxin Zhang, Zeyuan Wang, Qiushi Lyu, Zheyuan Zhang, Sunli Chen, Tianmin Shu, Behzad Dariush, Kwonjoon Lee, Yilun Du, and Chuang Gan. COMBO: Compositional World Models for Embodied Multi-Agent Cooperation. *arXiv preprint arXiv:2404.10775*, 2024b. URL `https://arxiv.org/abs/2404.10775`.

Yixian Zhang, Huanming Zhang, Feng Gao, Xiao Li, Zhihao Liu, Yi Nie, Chunyang Zhu, Jiaxing Qiu, Yuchen Yan, Jiyuan Liu, Wenhao Tang, Jiaji Rao, Zhengru Fang, Changxu Wei, Yu Wang, Wenbo Ding, and Chao Yu. Harness VLA: Steering frozen VLAs into reliable manipulation primitives via memory-guided agents. *arXiv* *preprint arXiv:2607.08448*, 2026. URL `https://arxiv.org/abs/2607.08448`.

Mingchen Zhuge, Wenyi Wang, Louis Kirsch, Francesco Faccio, Dmitrii Khizbullin, and J¨urgen Schmidhuber. GPTSwarm: Language agents as optimizable graphs. In *Proceedings of the 41st International Conference on* *Machine Learning*, volume 235 of *Proceedings of Machine Learning Research*, pages 62743–62767, 2024. URL

`https://proceedings.mlr.press/v235/zhuge24a.html`.

*Asynchronous Coding Agents as Policy* Preprint

## A Additional quantitative results

We compare Direct Policy (Direct), Fixed Delegation (Fixed), and our Asynchronous Coding Agents as

Policy (ACAP).

**A.1** **Per-task comparisons**

We denote the Galaxea R1 Pro robot as R1 and the four dual-arm PiPER or PiPER-X robots as P-

A/B/C/D.

**Table 5: Per-task asynchronous framework comparison.** Direct versus ACAP across the 25 settings in the

task-coverage study. We average repetitions within each task. Time is elapsed time in minutes, with a 30-minute

minimum for noncompletion. AUC averages human-annotated physical progress over 30 minutes. The lowest

time and highest AUC are marked in bold. Detailed task instructions are given in Appendix B.1.

Elapsed time (min) ↓ Progress AUC ↑

ACAP ACAP

ID Task (platform) Direct Direct

## Fully Parallel

T01 Batteries to plates (P-A) 18.81 **12.31** 61.6 **74.3**

T02 Batteries to boxes (P-C) 21.26 **12.50** 63.7 **77.7**

T03 Wipe and arrange towels (R1) 15.56 **14.46** 66.8 **82.6**

T04 Hotel tray preparation (R1) 38.17 **19.17** 25.5 **56.7**

T05 Towel rolls to tray (R1) 14.80 **11.53** 70.6 **75.9**

T06 Cubes and batteries sorting (P-C) 14.34 **9.35** 73.4 **83.7**

## Parallel-Sequential

T07 Pens to holder (P-A) 18.06 **13.03** 61.9 **70.4**

T08 Flowers to vase (P-B) 21.25 **8.87** 60.2 **86.4**

T09 Grid sorting (P-B) **11.37** 15.21 **73.3** 65.8

T10 Flowers to vase (P-C) 55.06 **22.53** 64.3 **69.4**

T11 Pens to holder (P-C) 14.10 **11.38** 74.0 **76.9**

T12 Clothes to basket (R1) 26.53 **24.49** 56.0 **56.3**

T13 Sponge cubes to tank (R1) 13.35 **11.25** 71.9 **77.0**

T14 Cups to marked cup (P-B) 18.55 **10.71** 61.6 **71.2**

T15 Toy blocks to basket (P-B) 18.70 **13.62** 65.3 **73.2**

T16 Towel-roll pyramid (P-C) 15.62 **12.17** 74.6 **77.7**

T17 Four ﬂowers to vase (P-C) 10.34 **9.16** 77.9 **80.1**

## Collaborative

T18 Ordered towel fold (P-B) 14.88 **14.24** 64.0 **71.1**

T19 Basket lift (R1) **9.94** 13.01 **77.9** 73.1

T20 Shirt fold (P-C) 8.02 **6.40** 73.3 **77.4**

T21 Bottle opening (R1) 30.00 **28.76** 8.5 **38.4**

T22 Fruit-basket lift (P-A) 7.45 **6.90** 80.4 **84.9**

T23 Milk-carton lift (P-B) 21.13 **12.28** 33.5 **72.8**

T24 Pot onto book (P-A) 24.03 **15.63** 47.3 **69.4**

T25 Basket onto sponge (P-B) 14.58 **12.78** 70.1 **79.3**

All settings (25) 19.04 **13.67** 62.3 **72.9**

**A.2** **Physical progress and task completion over time**

In Table 7, we report physical progress and task completion at ﬁve-minute intervals up to 30 minutes,

using the settings in Table 5. Episodes are averaged within each task, and tasks are then weighted

equally for overall results. Human annotators follow task-speciﬁc rubrics, marking when milestones are

ﬁrst reached and scoring completed work and partial achievement. We show the annotation interface in

Appendix B.3.

Across all settings, ACAP achieves a higher task completion rate at each reported time from ten minutes

onward. Lower average time cost also demonstrates earlier overall task completion.

![Table 6](assets/acap-asynchronous-coding-agents-for-efficient-robot-control-b814ec6b/table-04.png)

**Table 6: Per-task agentic coordination comparison.** Results on the eight collaborative tasks in Table 5.

Time, AUC and bold text follow Table 5. The ﬁnal row averages the eight tasks.

![Table 7](assets/acap-asynchronous-coding-agents-for-efficient-robot-control-b814ec6b/table-05.png)

**Table 7: Physical progress and task completion at ﬁve-minute intervals.** Pt is physical progress by time

t (0–100). Ct is task completion by time t (%). Episodes are averaged within each task, then averaged equally

across tasks. Bold marks the best within each group.

Policy Measure 5 min 10 min 15 min 20 min 25 min 30 min

**Fully Parallel (6 settings)**

![Equation 9](assets/acap-asynchronous-coding-agents-for-efficient-robot-control-b814ec6b/eq-09.png)

![Equation 10](assets/acap-asynchronous-coding-agents-for-efficient-robot-control-b814ec6b/eq-10.png)

**29.2** **81.3** **93.8** **100.0** **100.0** **100.0** **25.0** **83.3** **91.7** **100.0** **100.0**

**Parallel-Sequential (11 settings)**

![Equation 11](assets/acap-asynchronous-coding-agents-for-efficient-robot-control-b814ec6b/eq-11.png)

**96.9**

![Equation 12](assets/acap-asynchronous-coding-agents-for-efficient-robot-control-b814ec6b/eq-12.png)

**28.4** **71.6** **93.2** **99.1** **99.1** **18.2** **72.7** **81.8** **100.0** **100.0**

**Collaborative (8 settings)**

![Equation 13](assets/acap-asynchronous-coding-agents-for-efficient-robot-control-b814ec6b/eq-13.png)

**31.2** **87.5**

Progress Pt 11.6 26.9 39.4 53.8 58.4 59.1

Fixed Delegation Completion Ct 0.0 12.5 12.5 18.8 43.8 43.8

![Equation 14](assets/acap-asynchronous-coding-agents-for-efficient-robot-control-b814ec6b/eq-14.png)

**29.4** **69.7** **89.4** **92.5** **95.6** **98.8** **68.8** **87.5** **87.5** **100.0**

**All 25 settings**

![Equation 15](assets/acap-asynchronous-coding-agents-for-efficient-robot-control-b814ec6b/eq-15.png)

![Equation 16](assets/acap-asynchronous-coding-agents-for-efficient-robot-control-b814ec6b/eq-16.png)

**28.9** **73.3** **92.1** **95.9** **98.2** **99.2** **22.0** **74.0** **86.0** **96.0** **100.0**

Physical progress reveals this advantage earlier in execution: ACAP is ahead of Direct at ﬁve minutes,

before either policy completes a task, and remains ahead at every reported time in the overall comparison.

On the collaborative tasks, ACAP also has the highest progress score at each time.

**A.3** **Variation across repeated executions**

In Figure 5, we visualize the sensitivity results from the main paper, showing how time cost and task

completion vary across repeated executions of the same task.

Two patterns are visible across the trial distributions. In tasks that can be fully or partly parallelized,

ACAP shows clear eﬃciency beneﬁts from asynchronous reasoning and execution. In tasks requiring

![Figure 5](assets/acap-asynchronous-coding-agents-for-efficient-robot-control-b814ec6b/figure-05.png)

**Figure 5: Time cost across repeated executions.** Dots denote task completion within 30 minutes, and

crosses denote incomplete tasks at 30 minutes. Horizontal bars show means. Each task and policy has ﬁve trials.

coupled actions, agentic coordination enables ACAP to preserve the reliability and time eﬃciency of

Direct while improving on Fixed. The ﬁgure therefore makes both aspects of the result visible: faster

execution of independent work and more reliable completion of coupled actions.

## B Task definitions and evaluation protocols

**B.1** **Task-coverage tasks and protocol**

Table 8 lists the instructions for the 25 task/platform settings in the task-coverage study. Task IDs match

the per-task results in Tables 5 and 6.

**B.2** **Repeated-trial tasks and protocol**

Table 9 shows the task instructions and robot installations for the six repeated-trial tasks. Task in-

structions, robot installation, model, reasoning settings and body conﬁguration remain constant across

repetitions within each task and policy.

![Table 8](assets/acap-asynchronous-coding-agents-for-efficient-robot-control-b814ec6b/table-06.png)

Preprint

**Table 8:** Task instructions for all 25 settings, grouped by dependency category.

ID Instruction

## Fully Parallel

T01 Put the batteries into their nearest plates.

T02 Put the batteries into their nearest box.

T03 Clean up the dirty water with the blue towel. Put the clean white towel rolls into the tray.

T04 Put the two bottles of water into the tray, upright in the center, then put the rolled towels onto the tray, one on each side.

T05 Put the towel rolls into the tray, side by side.

T06 Put the cubes into the plate, batteries into the cup.

## Parallel-Sequential

T07 Put the pens into the pen holder.

T08 Insert the plastic ﬂowers into the vase.

T09 Put the items in respective grids.

T10 Insert the plastic ﬂowers into the vase.

T11 Put the pens into the pen holder.

T12 Put the clothes into the basket.

T13 Put the sponge cubes into the tank.

T14 Stack the paper cups to the one marked with X.

T15 Put the toy blocks on the table into the basket.

T16 Stack the towel rolls into a pyramid on the tray, three at the bottom, two in the middle, and one on top.

T17 Insert the plastic ﬂowers into the vase.

## Collaborative

T18 Fold the towel into a quarter square, from bottom to top, then from left to right.

T19 Lift the basket in the air, and hold still. / Lift the basket in the air, with a clear margin above the table, and hold still.

T20 Fold the T-shirt into a square, from bottom to top.

T21 Twist open the bottle.

T22 Lift the fruit basket in the air, with a clear margin above the table, and hold still.

T23 Hold the milk brick in the air with both hands, showing a clear margin above the table.

T24 Put the pot on the book. Put the fruit basket onto the black sponge.

![Table 9](assets/acap-asynchronous-coding-agents-for-efficient-robot-control-b814ec6b/table-07.png)

**Table 9:** Instructions in the repeated-trial study. The same instruction is used for all ﬁve trials of each policy

on a task.

Task (platform) Instruction

Wipe and arrange towels Clean up the dirty water with the blue towel. Put the clean white towel

(R1) rolls into the tray side by side.

Sort cubes and batteries Put the cubes into the plate, batteries into the cup.

(P-B)

Insert four ﬂowers (P-A) Insert the ﬂowers into the vase.

Assemble a sandwich (P-D) Insert one piece of lettuce between the two pieces of bread.

Fold a towel (P-B) Fold the towel into a quarter square, from bottom to top, then from left to right.

Lift a milk carton (P-A) Hold the milk brick in the air with both hands, showing a clear margin above the table.

*Asynchronous Coding Agents as Policy* Preprint

**B.3** **Physical-progress annotation**

Figure 6 shows the human annotation interface for reviewing physical progress. It presents the task

instruction and camera recordings alongside task-speciﬁc scoring criteria, with policy labels hidden. An-

notators can switch views and step through original frames to mark when a milestone is ﬁrst achieved.

Each mark stores a progress score, elapsed time and the corresponding frame. The milestone list at the

bottom and progress curve on the right allow annotators to revisit and check these judgments.

We provide task-speciﬁc rubrics deﬁning the main milestones and their scores. For example, four-ﬂower

insertion assigns 25% per ﬂower released in the vase, while towel folding uses the ﬁrst completed fold as

an intermediate milestone. Annotators can also assign intermediate scores based on the physical quality

of the observed result and add notes explaining their judgments. These timestamped annotations form

the progress curves summarized by AUC.

Rolloutreview

▥ 90/90reviewed

**EPISODE 02 / 15**

**Insert four flowers**

## TASKS

Insertfourflowers 15/15

Inserttheflowersintothevase.

Sortcubesand

batteries

15/15

⛶

Camera Front

Wipeandarrange

towels

15/15

Assemblea

sandwich

15/15

Foldatowel 15/15

Reviewed

Episodeprogress 75% at playhead

100%

50%

0%

0:00 07:47 15:34

Markamilestone

![Figure 6](assets/acap-asynchronous-coding-agents-for-efficient-robot-control-b814ec6b/figure-06.png)

**Figure 6: Physical-progress annotation interface.** Camera frames, task-speciﬁc scoring criteria and times-

tamped marks are shown together with the episode’s progress curve. The selected frame shows three inserted

ﬂowers, corresponding to 75% progress.

## C Coordination costs under fixed delegation

Coupled manipulation makes the members’ plans interdependent. In fruit-basket lifting, one arm’s grasp

attempt moves the basket, shifting the handle the other arm is approaching. This prompts another

round of communication and planning to update the grasp target and coordinate the next attempt. The

*Asynchronous Coding Agents as Policy* Preprint

members must also synchronize their separately prepared motion programs. These updates and checks

add extra reasoning and waiting before the arms can act together.

Fixed and ACAP use the same model conﬁgurations and both support asynchronous work. The timing

analysis in the main paper shows that Fixed spends more time reasoning concurrently yet takes longer

overall, while ACAP incurs less reasoning work and coordination waiting. Therefore, overlapping addi-

tional reasoning rounds can coexist with delayed physical progress when the members repeatedly revise

and synchronize their actions.

ACAP lets the hyper-agent decide when to keep work delegated and when to bring coupled actions

under direct lead control. In the towel-folding case from the main paper, members establish their grasps

before the lead controls both arms for the shared fold. Direct control allows the lead to coordinate

the following coupled motion without repeatedly exchanging instructions and reports between separate

member programs. Choosing when to take over addresses this coordination overhead while retaining

asynchronous preparation and local reasoning where they are useful.

D**Mobile manipulation with a body member**

We extend the same asynchronous framework and agentic coordination to members with diﬀerent physical

responsibilities. On a Galaxea R1 Pro robot, we instantiate a body agent controlling the chassis and torso

alongside the two arm agents. The body member uses the same assignment and reporting interface as

the arms, with responsibility for navigation and torso positioning. The robot is asked to collect ﬂowers

from separate locations and put them in a ﬂoor-level basket. Figure 7 illustrates the member roles and

task progression.

## (a) Member agents

## (b) Mobile manipulation with three members

## 1  Approach the counter

## 2  Pick the first flower

## Body

## Right

*2.35 min*

## 4  Pick the second flower

## 5  Lower for placement

## 3  Travel to the basket

**Body**  + **right** *13.12 min*

*8.96 min*

## 6  Deliver both flowers

![Figure 7](assets/acap-asynchronous-coding-agents-for-efficient-robot-control-b814ec6b/figure-07.png)

**Figure 7: Coordinating body and arm members.** (a) An instantiation with three control groups, colored

by member: left arm and gripper, right arm and gripper, and chassis and torso. (b) Combined member labels

indicate complementary roles: body navigation with a retained right-hand grasp (3), torso planning during left-

member acquisition (4), and body lowering while both arm members maintain their grasps (5). Images come from

chassis- and head-mounted cameras.

*Asynchronous reasoning and execution.* Independent work continues across the body and arm respon-

sibilities. For example, the body agent plans chassis realignment and the right agent evaluates ﬂower-

placement poses while the left arm retracts with its ﬂower. Elsewhere, the body executes a chassis

adjustment while the left agent interprets new views of the destination basket. These interactions show

navigation planning, scene interpretation and arm execution participating in the same asynchronous

organization. Table 10 gives the corresponding intervals and coordination events.

*Agentic coordination across body and arm members.* Body motion changes the workspace of both arms,

introducing dependencies between navigation and manipulation. Before lowering the torso, the hyper-

agent waits for both arm members to report that their ﬂowers are retained and their arms are ready for

the movement. Later, when the left member reports that it cannot reach the basket from the current

alignment, the hyper-agent revises the order: the right member places its ﬂower ﬁrst, the body realigns

the robot, and the left member then places its ﬂower. The hyper-agent uses member reports to decide

when each stage can proceed. Throughout these changes, the members retain control of their groups

while the hyper-agent adapts their objectives and dependencies. Both asynchronous progress and agentic

coordination therefore carry over to the extended member deﬁnition.

![Table 10](assets/acap-asynchronous-coding-agents-for-efficient-robot-control-b814ec6b/table-08.png)

**Table 10: Asynchronous work and coordination in mobile manipulation.** Selected interactions from the

body-agent rollout. Times are elapsed mm:ss from episode start.

Interaction Timestamped evidence

Route planning during arm 08:45–09:13: The body agent plans the navigation route. Meanwhile, the right

execution arm retracts with its ﬂower during 08:49–08:58 and reports readiness for transport at 09:11.

Chassis movement during 09:37–09:55: The left agent reassesses the destination basket from newly

scene interpretation available views. During this assessment, the body executes a backward chassis movement at 09:48–09:51. The left agent’s report subsequently informs the navigation direction.

Synchronization before torso The right agent reports readiness at 15:39, and the left reports its ﬂower

movement retained after inward retraction at 16:48. After both reports, the lead authorizes the body agent to lower the torso at 17:05, with the arms holding their positions.

Concurrent work across all 20:46–21:02: The body agent plans chassis realignment, the right agent

three members evaluates ﬂower-placement poses, and the left arm physically retracts with its ﬂower. All three members progress concurrently.

Body realignment followed The right agent reports completed placement and a stable empty arm at 27:02.

by arm placement The lead authorizes chassis realignment at 27:10. After the body reports completion at 28:36, the lead authorizes left-arm placement at 28:50, which the left agent reports completed at 32:02.

E**Rollout dataset for studying embodied coding agents**

Our dataset contains 162 real-world rollouts from Direct, Fixed and ACAP. It preserves how coding

agents construct partial geometric representations, reason within them and translate the resulting plans

into robot actions. The examples below show how the saved programs, observations and execution records

make these decisions available for study.

**E.1** **Dataset contents**

The dataset contains task instructions, timestamped observations, generated programs, numerical out-

puts, action requests, robot feedback and task outcomes. Programs saved in development/ and agent

workspaces preserve the computations performed during execution. Available RGB and depth observa-

tions, calibration and measured robot state provide their physical context. Observation identiﬁers and

timestamps allow a computation to be traced from its input observations to the issued end-eﬀector or

joint targets, gripper commands and subsequent feedback.

Multi-agent rollouts also retain assignments, messages and control transfers, showing how agents request,

share and use each other’s analysis. An index supports retrieval by task, platform, policy and task-

dependency category. The framework and role instructions accompany the dataset.

**E.2** **Representing, planning and acting through code**

Figure 8 illustrates how agents represent a scene, plan within that representation, issue robot commands

and check the resulting motion. The programs are generated during execution using observations, cali-

bration and robot interfaces.

*Locating a ﬂower tip and planning its insertion.* The agent represents the vase opening as a circle ﬁtted

to depth points and the thin stem tip as an unknown point along an image ray. To locate its ﬂower’s tip,

the right member raises its hand while keeping the grasp orientation approximately ﬁxed. The tip’s image

positions before and after this movement deﬁne two rays from the same camera. The measured hand

translation constrains the displacement between the corresponding tip positions. A generated NumPy

program solves for their depths by least squares, yielding an approximate three-dimensional tip position

without relying on depth measurements, which could be unreliable here because the stem is thin.

*Asynchronous Coding Agents as Policy* Preprint

The agent can then reason about the tip relative to the opening: the approach should bring the tip above

the rim before descent. The member moves its hand above the vase, reﬁnes the tip-to-rim alignment

from a closer observation, and commands incremental downward motions. It then opens the gripper and

withdraws once the stem is contained. In this example, the model turns an image-localization problem

into a spatial alignment and insertion plan that the robot executes.

## Represent Plan

## (a) Flower insertion

**Estimate the tip from two camera rays**

Before hand lift After hand lift

s = np.linalg.lstsq(

np.stack(\[-rays\[0\],rays\[1\]\],axis=1),

d,rcond=None)\[0\]

p1 = T\[:3,3\] + s\[1\]\*rays\[1\]

*p₁*

d: measured hand displacement

129 mm

*d*

Estimated tip in the arm frame (m)

\[0.364, 0.075, 0.301\]

*p₀*

r ≈ 37 mm

Vase mouth

Fixed camera

Align the tip with the fitted opening

## (b) Basket placement

## Estimate basket motion from tracked features

p,st,err = cv2.calcOpticalFlowPyrLK(

a\[0\],b\[0\],p,None,

winSize=(25,25),maxLevel=4)

*Matched image and depth give 3D points A, B*

## Execute

Align Insert Release

## Flowers inserted

Orient Lower Release

![Figure 8](assets/acap-asynchronous-coding-agents-for-efficient-robot-control-b814ec6b/figure-08.png)

**Figure 8: Geometric reasoning for action and feedback.** (a) The robot raises the ﬂower. The agent uses

the measured hand displacement and two images to estimate the tip’s position, then aligns and inserts the stem.

(b) The agent estimates basket placement and clearance from ﬁtted surfaces and tracked motion, then adjusts

both arms to lower and release the basket. (c) A ﬁtted bottle axis determines a corrective wrist rotation, which

is used in the next motion command before tray placement. (d) After a commanded 20 mm lift, tracked carton

features indicate a rise of approximately 19 mm, correcting the lead’s initial slip diagnosis.

*Modeling basket placement and support clearance.* To put a fruit basket on a sponge, the lead ﬁts support

planes from depth points and a circle to the basket rim. These models provide the sponge’s target region

and the basket’s center, turning placement into a displacement between geometric locations. The agent

computes the horizontal translation and carries the basket with paired arm movements.

*Asynchronous Coding Agents as Policy* Preprint

As the basket moves, the agent also estimates where its underside, which is invisible from all available

cameras, lies relative to the sponge. Generated OpenCV code tracks basket features across observations

and backprojects the matches into three dimensions. Singular value decomposition (SVD) then ﬁts a

rigid transformation between these matched points. Applying this transformation to an initial model of

the basket bottom yields estimates of its position, tilt and clearance above the support plane.

The agent uses this geometry with fresh observations to adjust both wrist orientations and lower the

basket incrementally. It then opens both grippers for basket placement and withdraws. The ﬁnal images

show the basket resting on the sponge with the fruit retained. This example shows how a compact scene

model and motion analysis guide coordinated wrist, arm and gripper actions.

*Estimating a bottle axis to correct its orientation.* In hotel tray preparation, the right member backpro-

jects wrist-camera depth points into the robot base frame and ﬁts a cylinder using robust least squares.

It computes the rotation that aligns the ﬁtted bottle axis with the vertical direction and applies it to the

current end-eﬀector orientation. The next motion command uses this orientation to correct the bottle’s

tilt.

*Revising an interpretation of physical feedback.* After commanding the grippers to lift the carton, the

lead observes nearly unchanged depth at ﬁxed image locations. It initially interprets this as the carton

remaining in place while the grippers move upward, suggesting that they have not grasped it securely.

While the lead controls both arms, the right member writes OpenCV code to track printed carton features

and backproject the matched depth measurements into three dimensions. Following the same physical

points reveals that the carton rises with the grippers. The lead accepts this evidence and revises its slip

diagnosis. The code, numerical results and messages preserve how geometric evidence changes the lead’s

interpretation of execution feedback.

## F Limitations and future work

Our rollouts show agents reasoning about potential interference, sequencing access to shared workspaces,

checking clearance from observations and revising motion plans. These behaviors demonstrate collision

awareness at the policy level. The current framework does not include a dedicated motion-level collision-

checking layer. A complementary control layer could incorporate full robot geometry, including mounted

cameras and other attachments, together with environment geometry to check planned motions and

monitor execution. Developing and evaluating this extension is left to future work.

## G Additional visual comparisons

Figures 9–13 provide additional policy comparisons. Rows are policies and columns are elapsed times.

ended marks repeated ﬁnal images, and failed indicates an unsuccessful outcome.

*Asynchronous Coding Agents as Policy* Preprint

0 min 5 min 10 min 20 min 30 min

## Batteries to boxes | P-C

Direct

*21.3 min*

ENDED

ENDED

ENDED

![Figure 9](assets/acap-asynchronous-coding-agents-for-efficient-robot-control-b814ec6b/figure-09.png)

**Figure 9: Fully Parallel tasks.** Direct and ACAP perform battery placement, wiping and towel arrangement,

towel-roll placement, and independent cube/battery sorting.

*Asynchronous Coding Agents as Policy* Preprint

0 min 5 min 10 min 20 min 30 min

## Pens to holder | P-A

Direct

*18.1 min*

## ACAP

*13.0 min*

## Grid sorting | P-B

Direct

*11.4 min*

ENDED

ENDED

ENDED

ENDED

ENDED

ENDED

![Figure 10](assets/acap-asynchronous-coding-agents-for-efficient-robot-control-b814ec6b/figure-10.png)

**Figure 10: Parallel-Sequential tasks.** Direct and ACAP perform pen placement on two installations, grid

sorting, ﬂower insertion and clothes collection.

*Asynchronous Coding Agents as Policy* Preprint

0 min 5 min 10 min 20 min 30 min

**Sponge cubes to tank | R1**

Direct

*13.4 min*

## ACAP

*11.3 min*

## Cups to marked cup | P-B

Direct

*18.6 min*

ENDED

ENDED

ENDED

ENDED

ENDED

ENDED

ENDED

ENDED

![Figure 11](assets/acap-asynchronous-coding-agents-for-efficient-robot-control-b814ec6b/figure-11.png)

**Figure 11:** **Parallel-Sequential tasks (continued).** Sponge-cube placement, cup stacking, toy-block col-

lection, four-ﬂower insertion and towel-pyramid construction. The towel-pyramid sequence has its own column

times.

*Asynchronous Coding Agents as Policy* Preprint

0 min 5 min 10 min 20 min 30 min

**Basket lift | R1**

Direct

*11.9 min*

Fixed

*15.4 min*

## ACAP

*13.3 min*

ENDED

ENDED

ENDED

ENDED

ENDED

ENDED

![Figure 12](assets/acap-asynchronous-coding-agents-for-efficient-robot-control-b814ec6b/figure-12.png)

**Figure 12: Collaborative tasks.** Direct, Fixed and ACAP perform basket lifting on R1, shirt folding on P-C

and fruit-basket lifting on P-A.

*Asynchronous Coding Agents as Policy* Preprint

0 min 5 min 10 min 20 min 30 min

## Milk-carton lift | P-B

Direct

*21.1 min*

Fixed

*21.9 min*

## ACAP

*12.3 min*

ENDED

ENDED

ENDED

ENDED

![Figure 13](assets/acap-asynchronous-coding-agents-for-efficient-robot-control-b814ec6b/figure-13.png)

**Figure 13: Collaborative tasks (continued).** Milk-carton lifting, pot placement on a book and fruit-basket

placement on a sponge. Direct and ACAP achieve task completion in all three settings. Fixed leaves the pot and

basket tasks unﬁnished in these runs.
