---
title: "R^2Orch: Recursive Self-Improvement for Agent Orchestration via Self-Play within a Skill-Internalization Loop"
source: "Hugging Face Daily & Monthly Papers"
source_id: "huggingface-papers"
category: "paper"
url: "https://arxiv.org/pdf/2610.22740"
author: ""
published: "2026"
fetched_at: "2026-12-17T10:35:08+00:00"
tags: []
---

# R^2Orch: Recursive Self-Improvement for Agent Orchestration via Self-Play within a Skill-Internalization Loop

_Original: https://arxiv.org/pdf/2610.22740_

![Figure 1](assets/r-2orch-recursive-self-improvement-for-agent-orchestration-via-self-play-within--51cdc034/figure-01.png)

1

of support this paradigm, we introduce *Recursive* *Learnability*, a training objective that rewards a Proposer for choosing tasks whose rollouts keep reaching different outcomes as skills are withdrawn. Built on this objective, we further propose *Skill Withdrawal*, in which the outer loop withdraws each skill once a controlled evaluation within self-play shows that the orchestrator performs as well without it. Moreover, the two loops form one cycle: failures are distilled into skills, skills into parameters, and withdrawals lead the Proposer to new failures, so the orchestrator moves toward twelve datasets show that R2Orch consistently outperforms baselines across question answeris available at github.com/beita6969/R2Orch.

zero-skill deployment. Experimental results on ing, math, code, and interactive tasks. Our code

## 1 Introduction

In recent years, a variety of powerful agentic systems have been applied to solve a wide range of human problems (Zhang et al., 2025; Li et al., 2026; Zhang et al., 2026c), gradually moving beyond hand-written agent pipelines toward orchestrators that learn to compose agent teams. In this process, the agent graph has become a key bridge from task goals to executable collaboration: by giving each node a role and each edge a hand-off, orchestrators solve tasks with improved

*Figure 1: A recursion needs two channels: the outer loop sets the inner loop’s objective, and the inner loop, Proposer–Director self-play on a randomized rollout group, returns the evidence for withdrawing skills.*

controllability, compositionality, and reusability (Zhang et al., 2025, 2026c), as shown in Figure 1. However, in practice, orchestrators still learn from tasks people collect and lean on in-prompt skills (Li et al., 2026; Zhang et al., 2026d), making them costly to scale and hard to improve on their own.

To address these issues, three main lines of work have emerged, as shown in Figure 2. First, *learned* *orchestration* optimizes workflows and planning from task feedback (Zhang et al., 2025; Li et al., 2026; Zhang et al., 2026c), taking the task pool Second, *self-improving agents* refine as given. their own memory, harness code, answers, or tasks through repeated loops (Zhu et al., 2026; Srikanth et al., 2026; Zhang et al., 2026b; Lu et al., 2026a; Fu et al., 2026). Third, *skill scaffolds* hand procedural knowledge to a policy (Zhang et al., 2026d; Shi et al., 2026; Lu et al., 2026b; Shen et al., 2026), in context at inference or as training-time support.

However, these methods still face three challenges (Figure 2a–c). **(i) Hand-designed curric-** **ula.** Learned orchestration and skill internalization practice on task pools that people collect in advance

![Figure 2](assets/r-2orch-recursive-self-improvement-for-agent-orchestration-via-self-play-within--51cdc034/figure-02.png)

*Figure 2: Paradigm comparison. (a) Learned orchestration trains on a hand-designed *static curriculum*. (b) Self-improving agents measure the frontier with skills present, a *skill-anchored frontier* where advantages collapse once skills leave. (c) Skill scaffolds withdraw guidance through *success-rate gates*, unreliable evaluation signals pinned by self-play. (d) R2Orch nests two loops joined by downward (objective) and upward (evidence) channels.*

(Zhang et al., 2026c; Shi et al., 2026), and self-play chooses its own tasks while the solver keeps retrieving its skills (Fu et al., 2026), so choosing tasks and withdrawing skills do not inform each other. **(ii) Advantage collapse.** Group-based RL such as GRPO learns from differences among a task’s rollouts, which vanish when they all reach the same outcome (He et al., 2026); self-play keeps tasks at the solver’s frontier with skills in context (Fu et al., 2026), so withdrawing a skill pushes the tasks it supported toward all-wrong rollouts, and advantage collapse returns. **(iii) Unreliable evaluation** **signals.** Training-time scaffolds fade guidance on a success rate mixing task choice with the skill’s effect (Shi et al., 2026), and skill libraries keep or retire skills on one noisy score each, so they drift until injecting a skill scores worse than injecting nothing (Zhang et al., 2026e; Zhang et al.).

To address these challenges, we propose R2**Orch** (Fig. 2d), a new paradigm of *Recursive* *Self-Play Orchestration*, in which an inner loop of self-play improves the orchestrator, a Director, on tasks a Proposer chooses, and an outer loop improves how the inner loop improves. Two channels join the loops, one carrying the objective down and one the evidence up. To support this paradigm, we introduce *Recursive Learnability*, the downward channel, which rewards the Proposer for choosing tasks whose rollouts keep reaching different outcomes as skills are withdrawn, scoring each task with the candidate skill withheld. Built on this objective, we further propose *Skill Withdrawal*, the upward channel, in which a random part of each rollout group hides one skill, turning self-play into a controlled evaluation whose Bayesian posterior over the skill’s remaining benefit decides when it

can leave. The two loops thus close into one cycle: failures are distilled into skills, skills into parameters, and withdrawals lead the Proposer to new failures, so the Director improves on its own and moves toward zero-skill deployment. We evaluate R2Orch on twelve benchmarks in question answering, math, code, and interactive tasks. Results show that R2Orch outperforms all baselines on every benchmark, improves six other Worker backbones without retraining, and keeps its accuracy when tested with zero skills. Together, these results mark a step toward the recursive self-improvement of agent orchestrators.

## 2 Related Work

**Learned Orchestration and Self-Play.** Prior work searches agent workflows (Zhang et al., 2025), learns graph editing (Zhang et al., 2026c), or trains the planner of an agent system (Li et al., 2026), over tasks that people collect in advance. Self-play lets a Proposer pose tasks to a solver, rewarding regret (Dennis et al., 2020), solver uncertainty (Huang et al., 2026), or learning progress while distilling failures into skills (Fu et al., 2026). Group-based RL (Shao et al., 2024; Liu et al., 2025) gives no advantage to a task whose rollouts all reach the same outcome (He et al., 2026), so curricula favor learnable tasks (Rutherford et al., 2024) or filter the rest out (Yu et al., 2026). R2Orch scores tasks with the candidate skill withheld, so its Proposer picks tasks whose rollouts keep reaching different outcomes instead of filtering collapsed ones.

**Skill Evolution and Self-Improvement.** Skills enter the prompt at inference (Zhang et al., 2026d) or support training and are withdrawn on a success-

rate threshold (Shi et al., 2026), a preset budget (Lu et al., 2026b), or leave-one-skill-out validation (Shen et al., 2026). Rollouts with and without a skill score it (Tu et al., 2026; Lin et al., 2026), paired tests accept self-modifications (Shawn, 2026), and one noisy score per skill lets a library drift (Zhang et al., 2026e). Recursive self-improvement systems revise their own memory, code, or answers (Zhu et al., 2026; Srikanth et al., 2026; Lu et al., 2026a; Zhang et al., 2026b; Wang et al., 2026) or adopt a self-modification once it is shown to help (Schmidhuber, 2007; Zhang et al., 2026a). R2Orch nests self-play in a skillwithdrawal loop and decides each withdrawal from the controlled evaluation within every randomized rollout group, at no extra rollouts.

## 3 Preliminaries

**Definition 1: Agent Graph.** An agent graph is a directed graph G = (*𝑉, 𝐸, 𝜅, 𝑜*), where each node *𝑣*∈*𝑉*is an agent with a role prompt and a model route, each edge *𝑒*∈*𝐸*is a directed or bidirectional hand-off between two agents, *𝜅*assigns every agent a layer, and *𝑜*∈*𝑉*is the output agent whose answer is returned (our role-prompted nodes extend the operator nodes of Zhang et al., 2026c). **Definition 2: Director Trajectory.** A complete sequence of *𝑇*atomic edits from an empty agent graph to FINISH defines a trajectory, in which every edit is validated and applied before the next one and its feedback returns to the Director: *𝜉*= (*𝑎*1*, . . . , 𝑎𝑇*) ⇒*𝑔,*

(1) G*𝑡*= APPLY(G*𝑡*−1*, 𝑎𝑡*)*,* G0 = ∅*, 𝑔*= G*𝑇,*

where *𝑎𝑡*is one of ADDAGENT, SETPROMPT, SETMODEL, SETLAYER, CONSIDERRELATION, DELETEAGENT, SETOUTPUT, and FINISH, and *𝑔* is the final agent graph that frozen Workers execute. **Problem Statement.** Given an evaluation distribution *𝜌*, a frozen Worker pool, a verifier *𝑟*, and a skill library, we seek a Director *𝜋𝜃*that builds a successful agent graph with no skill in its context, trained on tasks chosen by a Proposer *𝜌𝜙*:

E*𝑥*∼*𝜌*E*𝑔*∼*𝜋𝜃*(·|*𝑥,*∅) *𝑟*(*𝑔, 𝑥*) *,*   max (2)

*𝜃*

where *𝑟*(*𝑔, 𝑥*) ∈{0*,* 1} is the verifier’s correctness after the Workers execute *𝑔*on *𝑥*, and the empty set marks zero-skill deployment. Skills scaffold training, and the Proposer chooses tasks whose rollouts reach different outcomes. Equation (2) is the deployed target; Section 4 shows how a shrinking scaffold and a learned curriculum approach it.

## 4 Method

As illustrated in Figure 3, this section introduces the R2Orch framework, including Recursive Self- Play Orchestration (Section 4.1), Recursive Learnability (Section 4.2), and Skill Withdrawal (Section 4.3), all built on one randomized rollout group.

### 4.1 Recursive Self-Play Orchestration

Recursive Self-Play Orchestration nests two self-improvement loops (Figure 3, top). In the inner loop, self-play improves the Director on tasks that the Proposer chooses; the outer loop improves how the inner loop improves, by withdrawing the Director’s skills as each stops helping. **Two time scales.** Following two-time-scale stochastic approximation (Borkar, 1997), both policies take proximal best responses on the fast time scale, each a clipped step (Schulman et al., 2017):

E *𝑣𝐾*(*𝑥*; *𝜃*) −1 *𝜃𝑡*+1 ≈arg max *𝜃*

*𝛽*KL(*𝜋𝜃*∥*𝜋𝜃𝑡*)*,*

(3) *𝜙*E *𝑅𝑃*(*𝑥*) −*𝜏*KL(*𝜌𝜙*∥*𝜌*0)*.* *𝜙𝑡*+1 ≈arg max

Here the Director, trained on the Proposer’s picks with *𝐾*∼*𝑞𝑥*, is scored by the value *𝑣𝐾*(*𝑥*; *𝜃*) = E*𝜉*∼*𝜋𝜃*(·|*𝑥,𝐾*) \[*𝑢*(*𝜉, 𝑥*)\] of the context it reads under the reward *𝑢*(correctness less a Worker cost), and the Proposer by the reward *𝑅𝑃*of Section 4.2. On the slow scale, the outer loop updates the scaffold from the same rollout groups, and the scaffold in turn sets the randomized context of every group:

S*𝑡*+1 = Φ S*𝑡*; {Π*𝑘*}*𝑘*∈S*𝑡,* F*𝑡* *,*

(4) *𝐺𝛿𝐾𝑥,*

*𝑞𝑥*=*𝑛ℎ*

*𝐺𝛿𝐾𝑥*\\*𝑘𝑥*+ *𝑛𝑣*

where *𝐾𝑥*⊆S*𝑡*are the skills retrieved for *𝑥*, *𝑘𝑥*∈ *𝐾𝑥*is the skill under test, Π*𝑘*the posterior over *𝑘*’s benefit, F*𝑡*the groups in which both parts fail, and Φ the decisions of Section 4.3; of the *𝐺*= *𝑛ℎ*+ *𝑛𝑣* rollouts, rollout *𝑖*reads *𝐾𝑖*, which is *𝐾𝑥*\\ *𝑘𝑥*in the hidden part H*𝑥*(*𝑛ℎ\> 𝑛𝑣*) and *𝐾𝑥*in the visible part V*𝑥*. Because S*𝑡*constrains both *𝑞𝑥*and the context on which *𝑅𝑃*is computed, each outer step rewrites the objectives of the inner loop. **Director update.** The randomized context is also how the inner loop prepares each withdrawal: because *𝑞𝑥*puts most of its mass on *𝐾𝑥*\\ *𝑘𝑥*, most of each update already trains the Director without the candidate skill. The Director uses the grouprelative estimator of GRPO (Shao et al., 2024; Liu et al., 2025) with this adaptation; with centered advantages, it is a leave-one-out gradient (Ahmadian

**Recursive Self-Play Orchestration** *§4.1 ·   One Rollout Group Drives Both Loops*

**Outer Loop** ·  Skill Withdrawal, Slow *Candidate kx* = *k*2*, Hidden From A Random Part (Eq. 4)*

**Skill Scaffold** *St* *k*1 *k*2 *k*3

*Skills Ki*

*Workers* *Graph* *Atomic Edits*

*AddAgent* *SetPrompt* *SetModel* *AddAgent*

*x*

*x* *x*1 *x*3

**Proposer** *ρφ* Picks Task *x*

**Director** *πθ* Edits The Canvas

*Update φ*

*x* *ρφ*(· | *St*)

= (*a*1, ..., *aT*) *gi* *πθ*(· | *x*, *Ki*)

## 3 Skill Withdrawal

*Evidence*

Without *kx* With *kx*

*Paired Contrast* *zx* = 1 − 1⁄3= 2⁄3

*gi*

*Ledger* Append To *k*2

*GRPO*

**+.4**

**+.4**

**+.4**

**−.6**

**−.6**

*Updates θ*

*ȳH* = 1⁄3

*Posterior* Bootstrap *Δk*

*ȳV* = 1

**Rollout Group** Is Verified

*yi* = *r*(*gi*, *x*),  *Ai* = *ui* − *ū*

![Figure 3](assets/r-2orch-recursive-self-improvement-for-agent-orchestration-via-self-play-within--51cdc034/figure-03.png)

*Figure 3: Overview of R2Orch. Top: Proposer–Director self-play (inner loop) and skill withdrawal (outer loop) share one randomized rollout group. Bottom left: Recursive Learnability scores a task with the candidate skill hidden. Bottom right: Skill Withdrawal withdraws or admits each skill by the posterior of its paired contrast.*

et al., 2024) of the first objective in Eq. (3):

h Í*𝐺* ∇*𝜃*E*𝐾*∼*𝑞𝑥* = E *𝑣𝐾*(*𝑥*; *𝜃*)  *𝑢𝑖*− ̄*𝑢* 1   *𝑖*=1 *𝐺*−1

(5) i *,* · ∇*𝜃*log *𝜋𝜃*  *𝜉𝑖*| *𝑥, 𝐾𝑖*

where *𝜉𝑖*is the edit trajectory of rollout *𝑖*(Definition 2) and *𝑢𝑖*− ̄*𝑢*= (1 −1

*𝐺*)(*𝑢𝑖*− ̄*𝑢*−*𝑖*) is the leave-one-out baseline of rollout *𝑖*. **What each loop contributes.** To see how the two loops share the work, let *𝐽*S(*𝜃*) = E*𝑥*∼*𝜌*\[*𝑝𝐾𝑥*(*𝑥*)\] be the success rate under scaffold S on *𝜌*, with *𝑝𝐾*(*𝑥*) the success probability under context *𝐾*. Over the rounds it telescopes into inner gains Γ*𝑡*= *𝐽*S*𝑡*(*𝜃𝑡*+1) −*𝐽*S*𝑡*(*𝜃𝑡*) and outer costs *𝐶𝑡*= *𝐽*S*𝑡*(*𝜃𝑡*+1) −*𝐽*S*𝑡*+1(*𝜃𝑡*+1):

*𝐽*S*𝑇*(*𝜃𝑇*) = *𝐽*S0(*𝜃*0) +Í  Γ*𝑡*−*𝐶𝑡* *.* (6)

*𝑡\<𝑇*

Here Γ*𝑡*is what self-play adds on a fixed scaffold, and *𝐶𝑡*is what the scaffold change takes away: for one withdrawn skill *𝑘*, its benefit *𝑝𝐾𝑥*−*𝑝𝐾𝑥*\\*𝑘* weighted by how often *𝑘*is retrieved. With S*𝑇*= ∅ the left side is the zero-skill objective, and the other two components each serve one term: Recursive Learnability drives Γ*𝑡*(Section 4.2), and Skill Withdrawal limits the withdrawal cost in each *𝐶𝑡*(Section 4.3). **Proposition 1.** *Zero-skill success is the starting* *success plus inner gains less outer costs, and self-* *play tracks each scaffold’s equilibrium. Proof.* Ap-

pendix A, via Lemmas A.5 and A.6, following the two-time-scale analysis of Borkar (1997).

### 4.2 Recursive Learnability

Recursive Learnability is the downward channel, through which the outer loop sets the inner loop’s objective: it rewards the Proposer for tasks whose rollouts keep reaching different outcomes with the candidate skill withheld (Figure 3, bottom left). **Tilt and its log-partition.** How much a task can raise its success follows from the proximal step itself. Following relative-entropy policy search (Peters et al., 2010) and KL-regularized RL as inference (Korbak et al., 2022), a step of size *𝛽*tilts the Director toward success, and its log-partition is the outcome’s cumulant generating function:

*𝜋𝛽*(*𝑔*| *𝑥, 𝐾*) = *𝜋𝜃*(*𝑔*| *𝑥, 𝐾*) *𝑒𝛽𝑟*(*𝑔,𝑥*)/*𝑍𝐾,*

(7) 2*𝑝𝐾*(1 −*𝑝𝐾*) + *𝑂*(*𝛽*3)*.*

log *𝑍𝐾*= *𝛽𝑝𝐾*+*𝛽*2

Here *𝑍𝐾*(*𝑥*; *𝛽*) = 1+ *𝑝𝐾*(*𝑒𝛽*−1) with *𝑝𝐾*= *𝑝𝐾*(*𝑥*), so the slope and curvature of log *𝑍𝐾*at *𝛽*= 0 are the success probability and the outcome variance. A step gains *𝛽𝑝𝐾*(1 −*𝑝𝐾*) in success at a KL cost of *𝛽*2*𝑝𝐾*(1 −*𝑝𝐾*)/2 to leading order, so within a KL budget the gain grows with the curvature. **Recursive target.** On the current Director, this curvature is the learnability of the task (Rutherford et al., 2024). The progress that counts, however, is what survives withdrawal (Eqs. (5) and (6)), so

Recursive Learnability takes the curvature on the context with the candidate skill withheld:

*ℓ*rec(*𝑥*) := 4 *𝜕*2 *𝛽*log *𝑍𝐾𝑥*\\*𝑘𝑥* *𝛽*=0 (8) = 4 *𝑝*− 1 −*𝑝*−= *𝐺*−1E *,* *𝑖*(*𝑦*− *𝑖*− ̄*𝑦*−)2 4  Í

a learnability proportional to the expected advantage energy of the group, where *𝑝*−= *𝑝𝐾𝑥*\\*𝑘𝑥*(*𝑥*), *𝑦*− *𝑖*are the outcomes of *𝐺*rollouts that read *𝐾𝑥*\\ *𝑘𝑥* with mean  ̄*𝑦*−, and *ℓ*(*𝑝*) = 4*𝑝*(1 −*𝑝*). The target vanishes exactly when *𝑝*−∈{0*,* 1}, where every group collapses, and peaks at one half; since each withdrawal removes one more skill from *𝐾𝑥*\\ *𝑘𝑥*, it follows the scaffold down to the zero-skill Director. **Proposer reward.** The hidden part of each group already reads *𝐾𝑥*\\ *𝑘𝑥*, so it measures *𝑝*−at no extra cost. The reward is an empirical-Bayes plug-in estimate of *ℓ*rec on this part (Gelman et al., 1995), discounted by *𝛾\<* 1 when only the visible part progresses and penalized by *𝜆𝑃*on collapse:

*𝑅𝑃*(*𝑥*) = (1 −*𝑐𝑥*) *𝛾ℎ𝑥ℓ*(  ̃*𝑝𝑥*) −*𝜆𝑃𝑐𝑥,*

*𝑖*∈A*𝑥𝑦𝑖*+ *𝑚* ̄*𝑝* Í ̃*𝑝𝑥*= E *𝑝*| *𝑦*A*𝑥*   =

(9) *.* |A*𝑥*| + *𝑚*

Here *𝑐𝑥*= 1\[  ̄*𝑦*∈{0*,* 1}\] flags collapse, *ℎ𝑥*= 1\[  ̄*𝑦*H = 0 *\<*  ̄*𝑦*V\] switches A*𝑥*from H*𝑥*to V*𝑥*, and the Beta prior shrinks toward the dataset’s running hidden-part success rate  ̄*𝑝*with strength *𝑚*. **Proposer update.** These rewards become a curriculum through the Proposer. As a KL-regularized environment designer (Dennis et al., 2020), it maximizes *𝐽𝑃*(*𝜌*) = E*𝑥*∼*𝜌*\[*𝑅𝑃*(*𝑥*)\] −*𝜏*KL(*𝜌*∥*𝜌*0) over the candidate list C*𝑡*, whose optimum is the closedform Gibbs curriculum (Lemma A.9):

*𝜌*0(*𝑥*) *𝑒* ̄*𝑅𝑃*(*𝑥*)/*𝜏* *𝜌★*(*𝑥*) = *𝑥*′∈C*𝑡𝜌*0(*𝑥*′) *𝑒* ̄*𝑅𝑃*(*𝑥*′)/*𝜏.* (10) Í

With ̄*𝑅𝑃*(*𝑥*) the expected reward of task *𝑥*, the curriculum tilts the base model *𝜌*0 toward tasks of high Recursive Learnability. A pairwise update, with each pick as the other’s baseline (Ahmadian et al., 2024), moves the Proposer toward these tasks. **Proposition 2.** *Under a small trust region, a task’s* *success gain grows with its Recursive Learnability.* *Proof.* Appendix A, via Lemmas A.1–A.3 on tilt and energy (graph-determined outcomes).

### 4.3 Skill Withdrawal

Skill Withdrawal is the upward channel, through which the inner loop supplies the outer loop’s evidence: it keeps each *𝐶𝑡*small by withdrawing a

skill once the same rollout groups, read as a controlled evaluation, show that the Director performs as well without it (Figure 3, bottom right). **Estimand and estimator.** Because the hidden part is drawn at random, each rollout group is a randomized block (Rubin, 1974; Imbens and Rubin, 2015), and the difference of its part means is an unbiased (Neyman) estimator of the skill’s effect:

*𝑧𝑥*= *𝑖*∈V*𝑥𝑦𝑖*−1 1 Í *𝑛𝑣*

*𝑖*∈H*𝑥𝑦𝑖,* Í *𝑛ℎ*

(11) E\[*𝑧𝑥*| *𝑥, 𝑘𝑥*=*𝑘*\] = *𝑝𝐾𝑥*−*𝑝𝐾𝑥*\\*𝑘*=: Δ*𝑘*(*𝑥*)*,*

where *𝑘*= *𝑘𝑥*. Averaging over the tasks that test *𝑘*gives its benefit Δ*𝑘*= E\[Δ*𝑘*(*𝑥*) | *𝑘𝑥*= *𝑘*\], which estimates its cost per retrieval in *𝐶𝑡*(Lemma A.5). The success rate mixes it with the curriculum:

+*𝑛𝑣*

E\[  ̄*𝑦*| *𝑥, 𝑘𝑥*= *𝑘*\] = *𝑝𝐾𝑥*\\*𝑘*(*𝑥*) |{z} curriculum

*𝐺*Δ*𝑘*(*𝑥*) |{z} skill

*.* (12)

Recursive Learnability pulls the curriculum term toward one half, so a threshold on  ̄*𝑦*reads the curriculum rather than the skill, while *𝑧𝑥*removes it. **Posterior and decisions.** The contrasts accumulate into a Bayesian-bootstrap posterior per skill (Rubin, 1981), and a Thompson draw tests first the skill closest to withdrawal (William et al., 1933):

*𝑥*∈D*𝑘𝑤𝑥𝑧𝑥* *, 𝑤*∼Dir(1*𝑛𝑘*)*,* Π*𝑘*= Law  Í

(13) ̃Δ*𝑘,* ̃Δ*𝑘*∼Π0 *𝑘𝑥*= arg min *𝑘,* *𝑘*∈*𝐾𝑥*

where D*𝑘*holds the *𝑛𝑘*records of skill *𝑘*, and Π0 *𝑘* adds one prior record so that untested skills are also drawn. On this posterior, withdrawal and admission are Bayes decisions (Berger, 1985) under loss Δ+for withdrawing, *𝜖*for keeping, and an asymmetric zero-one loss for admitting:

*𝑘*: *𝑛𝑘*≥*𝑛*min*,* EΔ∼Π*𝑘*\[Δ+\] ≤*𝜖* *,*  W*𝑡*=

(14) *𝑘*: *𝑛𝑘*≥*𝑛*min*, 𝑞𝑘*≤*𝛼* *,*  N*𝑡*=

with Δ+= max(Δ*,* 0), *𝑞𝑘*= Π*𝑘*(Δ ≤0), *𝑛*min the minimum record, and *𝛼*the admission risk, so each withdrawal costs at most *𝜖*in posterior expectation on the tasks on which its skill was tested. **Failures to skills.** The same posterior closes the outer loop: the least helpful skill is revised first, and new skills are distilled from groups where both parts fail (Appendix C), so failures exposed by withdrawals become the next skills to internalize. **Proposition 3.** *Random hiding makes the paired* *contrast unbiased for a skill’s benefit. Proof.* Appendix A, via randomization (Rubin, 1974).

![Table 1](assets/r-2orch-recursive-self-improvement-for-agent-orchestration-via-self-play-within--51cdc034/table-01.png)

*Table 1: Main results (five-run mean ± std, %), with benchmarks grouped by task domain. All methods share the frozen Workers, the training tasks, and the compute budget, each in its best configuration, and R2Orch is tested with zero skills. Each test set has 128 items (AIME 2026: 30); bold marks the best score in each benchmark column.*

## 5 Experiments

We evaluate R2Orch through the following research questions (RQs). **RQ1:** How does R2Orch compare with the baselines in distribution and on heldout benchmarks? **RQ2:** Does the trained Director transfer to other Worker backbones without retraining? **RQ3:** Do both loops of Recursive Self-Play Orchestration contribute, and does the Director keep its accuracy at zero skills (Section 4.1)? **RQ4:** Does Recursive Learnability choose the tasks that keep yielding a learning signal as skills are withdrawn (Section 4.2)? **RQ5:** Does Skill Withdrawal remove each skill only once the Director no longer needs it (Section 4.3)? **Setup.** Six in-distribution (IID) benchmarks supply the training tasks and IID tests, and six out-of-distribution (OOD) benchmarks are held out. The baselines span direct prompting, backbone training, workflow search, RL-trained orchestration, skill internalization, and self-play with skill evolution, under the shared protocol of Table 1 (Appendix D). **Main results (RQ1).** R2Orch is best on all twelve

benchmarks against six families of baselines, and its lead holds on the held-out half at zero skills (Table 1). Training the backbone alone changes little, while orchestration lifts the frozen Workers far higher, so the gains come from how the Workers are organized. The other orchestrators learn from signals that stop tracking the Director: fixed task pools (workflow search, RL-trained orchestration), success rates or budgets (skill internalization), and frontiers measured with skills in context (self-play). R2Orch replaces these signals with Recursive Learnability and Skill Withdrawal, so its lead is largest on AIME 2026, WebShop, and ALF- World, where the ablations cost most (Table 2).

**Backbone transfer (RQ2).** The Director trained with Qwen3.5-9B Workers improves all six other backbones on every benchmark without retraining (Figure 4e), since the roles and hand-offs it builds fit any Worker. Weaker backbones gain the most, narrowing the IID range across backbones from 25.7 to 6.4 points, because the graph supplies the planning and checking they lack. On OOD benchmarks, the mean gain is largest on interactive tasks,

![Table 2](assets/r-2orch-recursive-self-improvement-for-agent-orchestration-via-self-play-within--51cdc034/table-02.png)

*Table 2: Ablation of R2Orch, tested with zero skills (five-run mean, %). The first row of each group removes the whole component and the other rows change one part (Appendix D); free-form QA benchmarks report Ans EM, and the Qwen3.5-9B and R2Orch rows repeat their scores in Table 1.*

![Figure 4](assets/r-2orch-recursive-self-improvement-for-agent-orchestration-via-self-play-within--51cdc034/figure-04.png)

*Figure 4: Training dynamics and backbone transfer. (a) Held-out accuracy with skills and at zero skills. (b) Graph mass on unseen, unsolved (*𝑝*= 0), learnable (0 *\< 𝑝\<* 1), and solved (*𝑝*= 1) candidates by previous success rate *𝑝*(power-scaled axis). (d) Probability of choosing a solved candidate as a moving average over 10 cycles (dots: transfer: the Director trained with Qwen3.5-9B Workers is used unchanged at zero skills with six other backbones. (outer half). Bars: OOD scores per task domain, the frozen backbone in blue and R2Orch’s gain in pink (Code: SWE-Bench; Interactive: WebShop; QA: mean of TriviaQA, MuSiQue, and GPQA; Math: MATH-Hard).*

types over the six IID datasets per Proposer objective (final counts at the curve ends). (c) The Proposer’s probability single cycles) for the trained Proposer, the untrained model with the same prompt, and random choice. (e) Backbone Radars: IID scores with R2Orch (solid) and without it (dashed), the radius linear over 20–80 (inner half) and 80–100

## Proposer objective

## HotpotQA NQ-Open MedQA AIME MBPP+ ALFWorld

Ans EM Ans EM Acc. Acc. Pass@1 SR

## Pairwise mean OOD differences

**Ours** **3.28** **2.71** **2.16 2.00 1.85** **1.22 0.00**

## AZR

**2.06 1.49 0.94 0.78 0.63 0.00 -1.22**

Uniform sampling 90.16 83.59 92.34 66.67 90.47 86.88 Dynamic sampling (DAPO) 88.13 83.59 92.50 68.67 91.09 87.50 Selective rollout (GRESO) 88.44 83.28 91.56 68.00 90.31 85.78 Learnability, current scaffold (SFL) 90.47 84.38 92.03 70.67 91.25 86.88 Solve-rate reward (Absolute Zero) 90.78 84.53 92.34 77.33 92.19 88.13 Uncertainty reward (R-Zero) 90.31 84.38 92.50 70.00 91.72 87.34

**R-Zero** **1.43 0.86 0.31** **0.15 0.00 -0.63 -1.85**

**DAPO** **1.28** **0.71** **0.16 0.00 -0.15 -0.78 -2.00**

**SFL** **1.12** **0.55 0.00 -0.16 -0.31 -0.94 -2.16**

−1

## Uniform

−2

**0.57 0.00 -0.55 -0.71 -0.86 -1.49 -2.71**

## GRESO

−3

**0.00 -0.57 -1.12 -1.28 -1.43 -2.06 -3.28**

**Recursive Learnability (ours)** **91.09** **86.09** **94.06** **81.33** **93.13** **90.63**

(a) IID scores per Proposer objective

(b) Pairwise OOD differences

**Rollouts, tokens and A100 hours** **Rollouts per cycle** **Evidence predicts the outcome**

**Ours** **120**

300 150 50

## Uniform

120

## R-Zero

5

51.2 · 4.94M · 282h

256 **AZR** +136 **SFL** +150

Area: A100 h

## SFL

45.9 · 2.56M · 58h

## AZR

## GRESO

+330

25.6 · 2.48M · 111h

## Ours

2

## DAPO

14.1 · 1.27M · 53h

## R-Zero

30.3 · 1.89M · 165h

+583

## Uniform

16.7 · 1.16M · 46h

## GRESO

## DAPO

+600

18.8 · 1.15M · 131h

Training Extra selection

15 20 30 50 Rollouts per effective group

1 square = 20 rollouts per cycle

## Held-out gain of the seed cards

*Cycle Withdrawn card*

Success of the new group New group is mixed (signal)

6 MedQA topo.

10 HotpotQA finish

Before training At withdrawal

17 NQ finish

96

100

20 ALFWorld deleg.

29 AIME topo.

46 MBPP+ deleg.

82 AIME finish

90 ALFWorld finish

40

94 MedQA topo.

*restored*

103 HotpotQA revised

122 NQ deleg.

132 NQ topo.

(0, . 4\] (. 4, . 6) \[. 6, 1)

−5 +5 +10 +15 +20 +25 Gain over no cards (points)

13% 30% 4% 39% 14%

Previous success rate *p* (grey: share of picks)

![Figure 5](assets/r-2orch-recursive-self-improvement-for-agent-orchestration-via-self-play-within--51cdc034/figure-05.png)

*Figure 5: Proposer objectives, selection cost, and skill withdrawals (RQ4, RQ5); only the Proposer’s objective changes in (a)–(d) (AZR: Absolute Zero). (a) IID scores. (b) Row minus column of the mean OOD score. (c) Rollouts and tokens per effective group; bubble area: A100 hours. (d) Training (pink) and selection (blue) rollouts per cycle. (e) Seen-task picks over cycles 50–199 by previous success rate *𝑝*: realized success and share of mixed new groups. (f) The seed cards’ held-out gain over no cards, before training and around each withdrawal (95% CI).*

whose many steps compound each hand-off, and smallest on math, which is already near its ceiling.

**Recursive Self-Play Orchestration (RQ3).** Both loops are needed (Table 2): skills give the Director the early successes that make hard tasks learnable, and the Proposer keeps groups away from uniform outcomes. Since most of each group hides the candidate skill (Eq. (4)), updates teach the Director to succeed without it, and zero-skill accuracy over-takes the accuracy with skills midway (Figure 4a). A skill has thus stopped helping before it leaves, keeping the outer costs of Eq. (6) small as the inner gains of self-play accumulate (Proposition 1).

**Recursive Learnability (RQ4).** Recursive Learnability picks the tasks that Proposition 2 expects to gain most, those whose rollouts still disagree with the candidate skill withheld. New groups on tasks of intermediate success rate reach mixed outcomes, and thus a nonzero GRPO signal, about four times as often as at *𝑝*= 0 or *𝑝*= 1 (Figure 5e), and the trained Proposer learns to skip solved candidates (Figure 4c,d). Learnability measured with the skill in context picks tasks that collapse once the skill leaves, so it trails on every IID benchmark and the mean OOD score, as does every other ob-

jective (Table 2, Figure 5a,b). Since the hidden part already measures this score, selection costs no extra rollouts and the fewest per effective group (Figure 5c,d), and these groups lead the Director to build the most distinct graph types (Figure 4b). **Skill Withdrawal (RQ5).** Skill Withdrawal removes a skill once it no longer helps the current Director, as it reads the skill’s own effect, not the success rate. The success rate mixes that effect with the curriculum that Recursive Learnability shapes (Eq. (12)), so a success-rate threshold misreads the skill and trails the paired contrast, as do a preset budget and a validation gap (Proposition 3, Table 2). All 12 withdrawals pass Eq. (14) on the card’s own contrasts, with posterior E\[Δ+\] at most 0.019, and around each the seed cards no longer raise held-out accuracy (Figure 5f). A fixed scaffold costs most at zero skills, as the Director keeps leaning on skills that never leave its context throughout training.

## 6 Conclusion

R2Orch nests two loops: Recursive Learnability picks tasks learnable without the candidate skill, and Skill Withdrawal retires skills that stop helping. It leads on all twelve benchmarks at zero skills.

## Limitations

R2Orch starts from initial skills that we customize by hand for each dataset, and the withdrawals, revisions, and distillations that follow build on them, so deriving the initial skills automatically for a new domain remains an open problem.

## Ethical considerations

R2Orch is trained and evaluated on public benchmarks that we use for research evaluation as their creators intend, and the study involves no human participants, annotators, or personal data. ALF- World and WebShop are simulated environments, and the code benchmarks run in their standard evaluation harnesses. Agents that orchestrate tools can be misused like any agent system, and a self-improving orchestrator shares this risk, so we release the code for inspection and recommend running it in a sandboxed environment.

## Acknowledgements

We used AI assistants to polish the language and to help with LATEX typesetting; all other work, including the experiments and the first drafts, is the authors’ own, and the authors take full responsibility for the content of the paper.

## References

Arash Ahmadian, Chris Cremer, Matthias Gallé, Marzieh Fadaee, Julia Kreutzer, Olivier Pietquin, Ahmet Üstün, and Sara Hooker. 2024. Back to basics: Revisiting reinforce-style optimization for learning from human feedback in llms. In *Proceedings of the* *62nd Annual Meeting of the Association for Compu-* *tational Linguistics (Volume 1: Long Papers)*, pages 12248–12267.

Jacob Austin, Augustus Odena, Maxwell Nye, Maarten Bosma, Henryk Michalewski, David Dohan, Ellen *preprint arXiv:2108.07732*.

Jiang, Carrie Cai, Michael Terry, Quoc Le, et al. 2021.

Program synthesis with large language models. *arXiv*

James O. Berger. 1985. *Statistical Decision Theory and*

*Bayesian Analysis*. Springer New York.

Vivek S Borkar. 1997. Stochastic approximation with two time scales. *Systems & Control Letters*, 29(5):291–294.

Michael Dennis, Natasha Jaques, Eugene Vinitsky, shot transfer via unsupervised environment design. *Advances in neural information processing systems*, 33:13049–13061.

Alexandre Bayen, Stuart Russell, Andrew Critch, and

Sergey Levine. 2020. Emergent complexity and zero-

Zenghuang Fu, Zhaoyang Li, Qiuyuan Ai, Haoyu Wu, Minghui Wu, Chenxu Zhao, Ante Wang, Guannan He, and Changwei Wang. 2026. Self-play meets skill evolution: Self-evolving search agents *arXiv preprint* that pose, solve, and remember. *arXiv:2607.29468*.

Andrew Gelman, John B Carlin, Hal S Stern, and Donald B Rubin. 1995. *Bayesian data analysis*. chapman and hall/cRc.

Xixiang He, Qiyao Sun, Ao Cheng, Xingming Li, Xuanyu Ji, Hailun Lu, Runke Huang, and Qingyong Hu. 2026. Advantage collapse in group relative policy optimization: Diagnosis and mitigation. *arXiv preprint* *arXiv:2605.21125*.

Dan Hendrycks, Collin Burns, Saurav Kadavath, Akul Arora, Steven Basart, Eric Tang, Dawn Song, and Jacob Steinhardt. 2021. Measuring mathematical problem solving with the math dataset. *arXiv preprint* *arXiv:2103.03874*.

Chengsong Huang, Wenhao Yu, Xiaoyang Wang, Hongming Zhang, Zongxia Li, Ruosen Li, Jiaxin Huang, Haitao Mi, and Dong Yu. 2026. R-zero: Self- In *Inter-* evolving reasoning llm from zero data. *national Conference on Learning Representations*, volume 2026, pages 130770–130790.

Guido W Imbens and Donald B Rubin. 2015. Causal inference in statistics, social, and biomedical sciences. *New York*, 517.

Carlos E Jimenez, John Yang, Alexander Wettig, Shunyu Yao, Kexin Pei, Ofir Press, and Karthik Narasimhan. 2024. Swe-bench: Can language models resolve real-world github issues? In *International* *Conference on Learning Representations*, volume 2024, pages 54107–54157.

Di Jin, Eileen Pan, Nassim Oufattole, Wei-Hung Weng, does this patient have? a large-scale open domain *plied Sciences*, 11(14):6421.

Hanyi Fang, and Peter Szolovits. 2021. What disease

question answering dataset from medical exams. *Ap-*

Mandar Joshi, Eunsol Choi, Daniel S Weld, and Luke Zettlemoyer. 2017. Triviaqa: A large scale distantly supervised challenge dataset for reading comprehension. In *Proceedings of the 55th Annual Meeting of* *the Association for Computational Linguistics (Vol-* *ume 1: Long Papers)*, pages 1601–1611.

Tomasz Korbak, Ethan Perez, and Christopher Buckley. 2022. Rl with kl penalties is better viewed as bayesian inference. In *Findings of the Association* *for Computational Linguistics: EMNLP 2022*, pages 1083–1091.

Tom Kwiatkowski, Jennimaria Palomaki, Olivia Redfield, Michael Collins, Ankur Parikh, Chris Alberti, for question answering research. *Transactions of the* *Association for Computational Linguistics*, 7:453– 466.

Danielle Epstein, Illia Polosukhin, Jacob Devlin, Ken-

ton Lee, et al. 2019. Natural questions: a benchmark

Kenton Lee, Ming-Wei Chang, and Kristina Toutanova. 2019. Latent retrieval for weakly supervised open domain question answering. In *Proceedings of the 57th* *annual meeting of the association for computational* *linguistics*, pages 6086–6096.

Zhuofeng Li, Haoxiang Zhang, Seungju Han, Sheng Liu, Jianwen Xie, Yu Zhang, Yejin Choi, James Y Zou, and Pan Lu. 2026. In-the-flow agentic system optimization for effective planning and tool use. In *International Conference on Learning Representa-* *tions*, volume 2026, pages 50524–50570.

Hongxiang Lin, Zhirui Kuai, Erpeng Xue, and Lei Wang. 2026. Skillc: Learning autonomous skill internalization in llm agents via contrastive credit assignment. *arXiv preprint arXiv:2605.27899*.

Jiawei Liu, Chunqiu Steven Xia, Yuyao Wang, and Lingming Zhang. 2023. Is your code generated by chatgpt really correct? rigorous evaluation of large language models for code generation. *Advances in neural in-* *formation processing systems*, 36:21558–21572.

Zichen Liu, Changyu Chen, Wenjun Li, Penghui Qi, Tianyu Pang, Chao Du, Wee Sun Lee, and Min Lin. 2025. Understanding r1-zero-like training: A critical perspective. *arXiv preprint arXiv:2503.20783*.

Shuqi Lu, Chaofan Li, Kun Luo, Zhang Zhang, Hui Wang, Hongwang Xiao, Lei Xiong, Jiahao Wang, Sen Wang, Xiyan Jiang, et al. 2026a. Arex: Towards a recursively self-improving agent for deep research. *arXiv preprint arXiv:2607.21461*.

Zhengxi Lu, Zhiyuan Yao, Jinyang Wu, Chengcheng Han, Qi Gu, Xunliang Cai, Weiming Lu, Jun Xiao, Yueting Zhuang, and Yongliang Shen. 2026b. Skill0: In-context agentic reinforcement learning for skill internalization. *arXiv preprint arXiv:2604.02268*.

Jan Peters, Katharina Mulling, and Yasemin Altun. 2010.

Relative entropy policy search. In *Proceedings of*

*the AAAI Conference on Artificial Intelligence*, vol-

ume 24, pages 1607–1612.

Qwen Team. 2026. Qwen3.5: Towards native multi-modal agents.

David Rein, Betty Li Hou, Asa Cooper Stickland, Jackson Petty, Richard Yuanzhe Pang, Julien Dirani, Jugraduate-level google-proof q&a benchmark. *arXiv* *preprint arXiv:2311.12022*.

lian Michael, and Samuel R Bowman. 2023. Gpqa: A

Donald B Rubin. 1974. Estimating causal effects of *Journal of educational Psychology*, 66(5):688.

treatments in randomized and nonrandomized studies.

Donald B Rubin. 1981. The bayesian bootstrap. *The* *annals of statistics*, pages 130–134.

Alex Rutherford, Michael Beukman, Timon Willi, Bruno Lacerda, Nick Hawes, and Jakob Foerster. approximations for curriculum discovery. *Advances*

2024. No regrets: Investigating and improving regret

*in Neural Information Processing Systems*, 37:16071–

16101.

Jürgen Schmidhuber. 2007. Gödel machines: Fully self-referential optimal universal self-improvers. In *Arti-* *ficial general intelligence*, pages 199–226. Springer.

John Schulman, Filip Wolski, Prafulla Dhariwal, Alec Radford, and Oleg Klimov. 2017. Proximal policy optimization algorithms. *arXiv preprint* *arXiv:1707.06347*.

Zhihong Shao, Peiyi Wang, Qihao Zhu, Runxin Xu, Junxiao Song, Xiao Bi, Haowei Zhang, Mingchuan Zhang, YK Li, Yang Wu, et al. 2024. Deepseekmath: Pushing the limits of mathematical reasoning in open language models. *arXiv preprint arXiv:2402.03300*.

Zayx Shawn. 2026. Pace: Anytime-valid acceptance tests for self-evolving agents. *arXiv preprint* *arXiv:2606.08106*.

Junhao Shen, Teng Zhang, Xiaoyan Zhao, and Hong Cheng. 2026. Dynamic skill lifecycle management for agentic reinforcement learning. *arXiv preprint* *arXiv:2605.10923*.

Yipeng Shi, Zhipeng Ma, Yue Wang, Qitai Tan, Yang Li, Peng Chen, and Zhengzhou Zhu. 2026. Pats: Policyaware training scaffolding for agentic reinforcement learning. *arXiv preprint arXiv:2607.21419*.

Mohit Shridhar, Xingdi Yuan, Marc-Alexandre Côté, Yonatan Bisk, Adam Trischler, and Matthew Hausknecht. 2020. Alfworld: Aligning text and embodied environments for interactive learning. *arXiv* *preprint arXiv:2010.03768*.

Dhruv Srikanth, Bingchen Zhao, Dixing Xu, Yuxiang Wu, and Zhengyao Jiang. 2026. Recursive self-improvement of ai research agents. *arXiv preprint* *arXiv:2609.26457*.

Harsh Trivedi, Niranjan Balasubramanian, Tushar Khot,

and Ashish Sabharwal. 2022. ♪musique: Multi-

hop questions via single-hop question composition.

*Transactions of the Association for Computational*

*Linguistics*, 10:539–554.

Songjun Tu, Chengdong Xu, Qichao Zhang, Yaocheng Zhang, Xiangyuan Lan, Linjing Li, Dong Li, and

Dongbin Zhao. 2026. Dynamic dual-granularity skill

bank for agentic rl. *arXiv preprint arXiv:2603.28716*.

Zefeng Wang, Minxi Yan, Jinhe Bi, Sikuan Yan, Volker Tresp, and Yunpu Ma. 2026. Metaskilltwo-timescale meta-skill evolution. *arXiv preprint* *arXiv:2607.05297*.

evolve: Recursive self-improvement of llm agents via

R Thompson William et al. 1933. On the likelihood that one unknown probability exceeds another in view of the evidence of two samples. *Biometrika*, 25(3/4):285–294.

Zhilin Yang, Peng Qi, Saizheng Zhang, Yoshua Bengio, William Cohen, Ruslan Salakhutdinov, and Christopher D Manning. 2018. Hotpotqa: A dataset for diverse, explainable multi-hop question answering. In *Proceedings of the 2018 conference on empiri-* *cal methods in natural language processing*, pages 2369–2380.

Shunyu Yao, Howard Chen, John Yang, and Karthik Narasimhan. 2022. Webshop: Towards scalable realworld web interaction with grounded language agents. *Advances in Neural Information Processing Systems*, 35:20744–20757.

Qiying Yu, Zheng Zhang, Ruofei Zhu, Yufeng Yuan, Xiaochen Zuo, Yu Yue, Weinan Dai, Tiantian Fan, Gaohong Liu, Lingjun Liu, et al. 2026. Dapo: An open-source llm reinforcement learning system at scale. *Advances in Neural Information Processing* *Systems*, 38:113222–113244.

Jenny Zhang, Shengran Hu, Cong Lu, Robert Lange, and Jeff Clune. 2026a. Darwin gödel machine: Openended evolution of self-improving agents. In *Inter-* *national Conference on Learning Representations*, volume 2026, pages 104223–104294.

Jenny Zhang, Bingchen Zhao, Wannan Yang, Jakob Foerster, Jeff Clune, Minqi Jiang, Sam Devlin, and Tatiana Shavrina. 2026b. Hyperagents. *arXiv preprint* *arXiv:2603.19461*.

Jiayi Zhang, Jinyu Xiang, Zhaoyang Yu, Fengwei Teng, Xionghui Chen, Jiaqi Chen, Mingchen Zhuge, Xin Cheng, Sirui Hong, Jinlin Wang, et al. 2025. Aflow: Automating agentic workflow generation. In *Inter-* *national Conference on Learning Representations*, volume 2025, pages 34040–34077.

Mingda Zhang, Wenjin Liu, Tiesunlong Shen, Qika Lin, Rui Mao, Erik Cambria, Xiaoying Tang, and Haoran Luo. 2026c. Flowsteer: Towards agents designing agentic workflows via reinforced progressive canvas editing. *arXiv preprint arXiv:2602.01664*.

Mingda Zhang, Tiesunlong Shen, Haoran Luo, Wenjin Liu, Zikai Xiao, Erik Cambria, and Xiaoying Tang. 2026d. Skillflow: Flow-driven recursive skill evolution for agentic orchestration. *arXiv preprint* *arXiv:2605.14089*.

Xing Zhang, Yanwei Cui, Guanghui Wang, Ziyuan Li, Wei Qiu, Bing Zhu, and Peiyang He. Ratchet: How *URL https://arxiv. org/abs/2605.22148*.

reliable must an llm judge be to retire a skill?, 2026d.

Xing Zhang, Yanwei Cui, Guanghui Wang, Ziyuan Li, Wei Qiu, Bing Zhu, and Peiyang He. 2026e. Library drift: Diagnosing and fixing a silent failure mode in self-evolving llm skill libraries. *arXiv preprint* *arXiv:2605.19576*.

Andrew Zhao, Yiran Wu, Tong Wu, Quentin Xu, Yang Yue, Matthieu Lin, Shenzhi Wang, Qingyun Wu, Zilong Zheng, and Gao Huang. 2026. Absolute zero:

Reinforced self-play reasoning with zero data. *Ad-*

*vances in Neural Information Processing Systems*,

38:105816–105879.

Haizhong Zheng, Yang Zhou, Brian Bartoldson, Bhavya Kailkhura, Fan Lai, Jiawei Zhao, and Beidi Chen. 2026. Act only when it pays: Efficient reinforcement learning for llm reasoning via selective rollouts. *Ad-* *vances in Neural Information Processing Systems*, 38:124321–124346.

Sibo Zhu, Shicheng Fan, Xinyue Wang, Wenyi Wu, Kun Zhou, and Biwei Huang. 2026. Rsiagent: Autonomous exploration for recursive self-improvement in new environments. *arXiv preprint* *arXiv:2609.15364*.

## A Theory and Proofs

This appendix analyzes the two channels of

R2Orch: outcome diversity for the curriculum and

randomized evidence for skill withdrawal. We de-

rive the policy-space progress calculation, the roll-

out estimators, and the posterior decisions, then

connect them through round accounting. Proposi-

tion 1 rests on Lemmas A.4–A.6, Proposition 2 on

Lemmas A.1–A.3 and A.9, and Proposition 3 on

Lemmas A.7 and A.8; the final subsection collects

the three proofs, and Table 3 the notation.

Symbol Meaning

*𝜋𝜃*, *𝜌𝜙*, *𝜌*0 Director, Proposer, Proposer reference

*𝜌*, C*𝑡* evaluation distribution, candidate list

S*𝑡*, *𝐾𝑥*, *𝑘𝑥* scaffold, skills retrieved for *𝑥*, skill under test

*𝐺*= *𝑛ℎ*+ *𝑛𝑣* rollouts per group (hidden, visible) parts reading *𝐾𝑥*\\ *𝑘𝑥*and *𝐾𝑥*

H*𝑥*, V*𝑥*

*𝑦𝑖*, *𝑢𝑖* correctness; correctness less Worker cost

*𝑝*+, *𝑝*− success probability under *𝐾𝑥*, *𝐾𝑥*\\ *𝑘𝑥*

*ℓ*(*𝑝*), *ℓ*rec learnability 4*𝑝*(1 −*𝑝*); its value at *𝑝*−

*𝑅𝑃*,  ̃*𝑝𝑥* Proposer reward; shrunk success rate

*𝑧𝑥*, Δ*𝑘*(*𝑥*) paired contrast; skill effect on task *𝑥*

Π*𝑘*, Π0 posterior of Δ*𝑘*; with one prior record *𝑘* skills withdrawn, admitted in round *𝑡*

W*𝑡*, N*𝑡*

*𝐽*S, Γ*𝑡*, *𝐶𝑡* success rate under S; inner gain; outer cost

*𝛽*, *𝜏*

![Table 3](assets/r-2orch-recursive-self-improvement-for-agent-orchestration-via-self-play-within--51cdc034/table-03.png)

Table 3: Notation of the main text.

**A.1** **Conditional setup and policy likelihoods**

Fix a task *𝑥*, a scaffold, a retrieved context *𝐾*, and

a candidate skill *𝑘*∈*𝐾*. Write *𝐾*−= *𝐾*\\ {*𝑘*},

*𝑝*+= *𝑝𝐾*(*𝑥*; *𝜃*), and *𝑝*−= *𝑝𝐾*−(*𝑥*; *𝜃*). The suc-

cess probability averages both Director sampling

and Worker execution. The two parts have fixed

positive sizes *𝑛ℎ, 𝑛𝑣*, with *𝐺*= *𝑛ℎ*+ *𝑛𝑣*. During

one group, the policy, candidate, contexts, and pre-

group statistics are held fixed. Conditional on the

assigned contexts, different rollouts use indepen-

dent randomness. Task rewards average candidate-

skill selection whenever several skills can be tested

for the same task. Gradients hold the task and

context sampling laws fixed and assume the usual

measurability and integrability conditions. For an execution that returns intermediate

Worker feedback, let *𝜔*denote its complete record

and *ℎ𝑡*the history before Director action *𝑎𝑡*. Frozen

Worker kernels are independent of *𝜃*, so the likeli-

hood score is

∑︁

*𝑆𝜃*(*𝜔*) = ∇*𝜃*log *𝑃𝜃*(*𝜔*) =

∇*𝜃*log *𝜋𝜃*(*𝑎𝑡*| *ℎ𝑡*)*.*

*𝑡*

(15)

Thus E\[*𝑆𝜃*\] = 0 and ∇*𝜃*E\[*𝑢*\] = E\[*𝑢𝑆𝜃*\] for a re-

ward with no direct parameter dependence. Multi-

ple editing histories may produce the same terminal

graph; their individual action likelihoods are not

the marginal likelihood of that graph. The group-

gradient results use the record score in Eq. (15). A

terminal-graph score gives the same value gradient

when the conditional reward mean given that graph

is independent of *𝜃*. Otherwise the complete record

is required, for example when editing histories with

different costs reach the same graph. The policy-space tilt below considers a choice *𝑔*

followed by a fixed execution kernel, so its stochas-

tic extension leaves Worker randomness outside the

Director’s control. We use a fixed evaluation dis-

tribution *𝜌*for round accounting. The training cur-

riculum *𝜌𝜙*and the distribution of tasks recorded

for a particular skill need not equal *𝜌*. In Eq. (3), the Director KL is understood as av-

eraged over the fixed task and context distribution.

Its moving reference *𝜋𝜃𝑡*defines an ideal proximal

response; the base-model anchor in the training

loss is a separate regularizer. The Proposer instead

uses the fixed reference *𝜌*0 in both its KL term and

the trust region on its pair tilt (Appendix B), so its

response is proximal to *𝜌*0.

**A.2** **KL tilting and controllable progress**

**Lemma A.1** (KL-tilt progress). *Let 𝜋be a refer-*

*ence distribution and 𝐹*(*𝑔*) *a bounded, parameter-* *For 𝛽* *\>*

*independent score.* 0*, the unique*

*maximizer, on the support of 𝜋, of* E*𝜋*′ \[*𝐹*\] −

*𝛽*−1KL(*𝜋*′∥*𝜋*) *is*

*𝜋𝛽*(*𝑔*) =*𝜋*(*𝑔*)*𝑒𝛽𝐹*(*𝑔*)

*𝑍*(*𝛽*) = E*𝜋*\[*𝑒𝛽𝐹*\]*.* *,*

*𝑍*(*𝛽*)

(16)

*Writing 𝜓*= log *𝑍, 𝜇*= E*𝜋𝐹, and 𝑉*= Var*𝜋*(*𝐹*)

*gives*

*𝜓*(*𝛽*) = *𝛽𝜇*+1

2*𝛽*2*𝑉*+ *𝑂*(*𝛽*3)*,*

E*𝜋𝛽𝐹*−*𝜇*= *𝛽𝑉*+ *𝑂*(*𝛽*2)*,*

(17)

KL(*𝜋𝛽*∥*𝜋*) =1

2*𝛽*2*𝑉*+ *𝑂*(*𝛽*3)*.*

*For fixed 𝑉\>* 0*, a small KL budget 𝛿yields optimal* √

*score gain*

2*𝛿𝑉*+ *𝑂*(*𝛿*)*.*

*Proof.* Substitution of the tilted density gives, for

every admissible *𝜋*′,

E*𝜋*′*𝐹*−*𝛽*−1KL(*𝜋*′∥*𝜋*) = *𝛽*−1{log *𝑍*−KL(*𝜋*′∥*𝜋𝛽*)}*.* (18)

Nonnegativity of KL proves optimality and unique-

ness. Boundedness permits differentiation of *𝑍*:

*𝜓*′(*𝛽*) = E*𝜋𝛽𝐹*and *𝜓*′′(*𝛽*) = Var*𝜋𝛽*(*𝐹*). Expand-

ing at zero proves the first two identities. Since

the log density ratio is *𝛽𝐹*−*𝜓*(*𝛽*), its expectation

is *𝛽𝜓*′(*𝛽*) −*𝜓*(*𝛽*), proving the KL expansion. For

*𝑉\>* 0, inversion gives *𝛽*= √︁

2*𝛿*/*𝑉*+ *𝑂*(*𝛿*). The

variational inequality also shows that this tilt maxi-

mizes expected score among distributions with its

KL cost. Substitution proves the budget statement.

If *𝑉*= 0, the score is constant on the available □

support and no such tilt improves it.

For a binary outcome determined by *𝑔*, take *𝐹*=

*𝑟*and *𝑝*= E*𝜋𝑟*. Then

*𝑝𝛽*=*𝑝𝑒𝛽*

*𝑍*(*𝛽*) = 1 −*𝑝*+ *𝑝𝑒𝛽,*

*𝑍*(*𝛽*)*,*

(19) *.*

1 + *𝑝*(*𝑒𝛽*−1)

*𝑝𝛽*−*𝑝*=*𝑝*(1 −*𝑝*)(*𝑒𝛽*−1)

Consequently *𝜓*′′(0) = *𝑝*(1 −*𝑝*) is also the Fisher

information of this one-dimensional exponential

family. At a common small tilt, gains rank by

*𝑝*(1 −*𝑝*) to first order; at a common small KL

budget, they scale with its square root. At a finite

tilt the ranking can change: at *𝛽*= log 2, *𝑝*= 0*.*3

yields gain 0*.*21/1*.*3, whereas *𝑝*= 0*.*6 yields the

smaller gain 0*.*24/1*.*6 despite its larger variance.

Gain per unit KL cost is 2/*𝛽*+ *𝑂*(1).

Let *𝑄*(*𝑔*) = E\[*𝑌*| *𝑔*\] for

**Stochastic Workers.**

a fixed Worker execution kernel and *𝑌*∈{0*,* 1}.

Optimizing expected correctness over graph distri-

butions applies Lemma A.1 with *𝐹*= *𝑄*, not with

a sampled *𝑌*. The controllable graph-level variance

is *𝑉*ctrl = Var*𝜋*(*𝑄*)*,*

(20)

*𝑝*(1 −*𝑝*) = *𝑉*ctrl + E*𝜋*\[*𝑄*(1 −*𝑄*)\]*.*

The second identity follows by conditioning *𝑌*2=

*𝑌*on *𝑔*, or by total variance. A Director-only up-

date reweights graphs and keeps the Worker ker-

nel, whereas a joint tilt of graph and execution

outcomes by *𝑒𝛽𝑌*would change that kernel. In

particular, if *𝑄*(*𝑔*) = 1/2 for every graph, correct-

ness variance is 1/4 but no graph redistribution

improves success. Recursive Learnability mea-

sures outcome diversity under stochastic execu-

tion, which equals its controllable part for graph-

determined outcomes, the setting of Proposition 2. A local statement also covers feedback-

dependent records and restricted policy classes. Let

*𝑏*= E\[(*𝑌*−*𝑝*)*𝑆𝜃*\] and *𝐼*= E\[*𝑆𝜃𝑆*⊤ *𝜃*\]. Under a dif-

ferentiable local KL expansion, maximizing *𝑏*⊤*𝑑*

subject to *𝑑*⊤*𝐼𝑑*/2 ≤*𝛿*gives

√︁

*𝑏*⊤*𝐼*†*𝑏*≤*𝑝*(1 −*𝑝*)*.*

2*𝛿𝑏*⊤*𝐼*†*𝑏,* (21)

Indeed, a null direction of *𝐼*has zero score almost

surely and is orthogonal to *𝑏*. Cauchy–Schwarz in *𝜃𝐼*†*𝑏*

the range of *𝐼*gives the optimum. Moreover *𝑆*⊤

is the least-squares projection of *𝑌*−*𝑝*onto the

score span, so its variance cannot exceed Var(*𝑌*).

This identifies the accessible part of outcome diver-

sity for any differentiable policy class. For the cost-adjusted reward *𝑢* = *𝑌*−*𝜆𝑐*, *𝑄*(*𝑔*) −*𝜆*E\[*𝑐*

define *𝑈*(*𝑔*) *𝑔*\]. | = Tilt-

ing by *𝑈*changes correctness at the initial rate

Cov*𝜋*(*𝑄,𝑈*) = Var*𝜋*(*𝑄*) −*𝜆*Cov*𝜋*(*𝑄,*  ̄*𝑐*) with

̄*𝑐*(*𝑔*) = E\[*𝑐*| *𝑔*\], which differs from Var*𝜋*(*𝑄*) by at

most *𝜆*(Var*𝜋*(*𝑄*) Var*𝜋*(  ̄*𝑐*))1/2, small for the weight

*𝜆*of Table 4.

**Lemma A.2** (Equal tilt). *For finitely many tasks*

*with fixed weights 𝑎𝑗\>* 0 *and variances 𝑉𝑗\>* 0*,*

*the quadratic-budget problem*

∑︁

∑︁ *𝑎𝑗𝛽𝑗𝑉𝑗* 1 *subject to*

*𝑗*

*𝑎𝑗𝛽*2 *𝑗𝑉𝑗*≤*𝛿*

*𝑗*

max

*𝛽𝑗*≥0

(22)

*has the common solution 𝛽𝑗*=√︁2*𝛿*/Í *𝑗𝑎𝑗𝑉𝑗.*

*Proof.* Cauchy–Schwarz bounds the squared ob*𝑗𝑎𝑗𝛽*2 *𝑗𝑉𝑗*)(Í *𝑗𝑎𝑗𝑉𝑗*), with equality

jective by (Í

exactly when all positive-variance tasks have the

same tilt. Saturating the budget gives the stated □

value. Zero-variance tasks add no gain or cost.

This allocation result for independently ad-

justable policy distributions motivates one advan-

tage scale across tasks: the batch whitening of Ap-

pendix B rescales every task by the same factor,

whereas dividing by each task’s standard deviation

would give larger multipliers to low-variance tasks.

**A.3** **Advantage energy, collapse, and** **shrinkage**

**Lemma A.3** (Advantage energy). *Let 𝑛*≥2 *inde-*

*pendent outcomes have distribution* Bernoulli(*𝑝*)

*and let 𝐴𝑖*= *𝑌𝑖*− ̄*𝑌. Then*

∑︁

E

*𝐴*2 *𝑖*= (*𝑛*−1)*𝑝*(1 −*𝑝*)*,*

*𝑖*

(23)

= *𝑝𝑛*+ (1 −*𝑝*)*𝑛.*

∑︁

!

*𝐴*2 *𝑖*= 0

Pr

*𝑖*

*Thus ℓ*(*𝑝*) = 4*𝑝*(1 −*𝑝*) *is* 4/(*𝑛*−1) *times the*

*expected advantage energy, and a realized group*

*collapses exactly when its outcomes agree.*

*Proof.* For *𝐵* *𝑖𝑌𝑖*, binary outcomes give = Í *𝑖*= *𝐵*−*𝐵*2/*𝑛*. Since E*𝐵*= *𝑛𝑝*and E*𝐵*2 = *𝑖𝐴*2

Í

*𝑛𝑝*(1 −*𝑝*) + *𝑛*2*𝑝*2, taking expectations proves

the first identity. The sum vanishes exactly at □

*𝐵*∈{0*, 𝑛*}, giving the second identity.

For the actual hidden part, *𝑛*= *𝑛ℎ*, and the

hypothetical homogeneous group in Eq. (8) has

*𝑛*= *𝐺*. Population learnability vanishes only at

*𝑝*∈{0*,* 1}, while a finite group can collapse at any

*𝑝*: even at *𝑝*= 1/2, with probability 21−*𝑛*. For

*𝑛\>* 1, differentiating the collapse probability gives

*𝑛*\[*𝑝𝑛*−1−(1 −*𝑝*)*𝑛*−1\], which is negative below one

half and positive above it. Thus the same popula-

tion frontier that maximizes learnability minimizes

homogeneous-group collapse probability. The hid-

den part and the full group consequently have differ-

ent finite-sample collapse probabilities even when

their success probabilities coincide. The mixed group has a different energy. Let

*𝑉*−= *𝑝*−(1−*𝑝*−) and *𝑉*+ = *𝑝*+(1−*𝑝*+). Conditional

independence gives

(*𝑌𝑖*− ̄*𝑌*)2=  1 −1

*𝑖*

 (*𝑛ℎ𝑉*−+ *𝑛𝑣𝑉*+)

*𝐺*

∑︁

E

(24)

*𝐺*(*𝑝*+ −*𝑝*−)2*.*

+*𝑛ℎ𝑛𝑣*

*𝑖*−*𝐺* ̄*𝑌*2 and separate *𝑖𝑌*2

To verify this, expandÍ

within-context variances from the squared differ-

ences between context means. Its collapse prob-

ability is (*𝑝*−)*𝑛ℎ*(*𝑝*+)*𝑛𝑣*+ (1 −*𝑝*−)*𝑛ℎ*(1 −*𝑝*+)*𝑛𝑣*.

The extra energy term measures dependence on the

skill rather than post-withdrawal learning poten-

tial, which is why Eq. (9) reads the hidden part.

If advantages use *𝑢*, the same expansion concerns

reward variance, and correctness agreement need

not make them zero when costs differ.

**Meaning of the Beta reward.** Condition on a

pre-group running mean  ̄*𝑝*∈(0*,* 1) and strength

*𝑚\>* 0. A proper working prior is *𝑝*∼Beta(*𝑎, 𝑏*)

with *𝑎*= *𝑚* ̄*𝑝*, *𝑏*= *𝑚*(1 − ̄*𝑝*). For a fixed context

with *𝑠*successes in *𝑛*independent trials, set *𝑎*′=

*𝑎*+*𝑠*, *𝑏*′= *𝑏*+*𝑛*−*𝑠*, and *𝑁*= *𝑛*+*𝑚*. Multiplication

of prior and Bernoulli likelihood gives the posterior

Beta(*𝑎*′*, 𝑏*′), with

Var(*𝑝*| *𝑦*) = ̃*𝑝*(1 − ̃*𝑝*)

̃*𝑝*= *𝑎*′/*𝑁,*

*𝑁*+ 1*,*

*𝑁*

E\[*ℓ*(*𝑝*) | *𝑦*\] = *𝑁*+ 1*ℓ*(  ̃*𝑝*)*.* (25)

The last identity follows from E\[*𝑝*(1 −*𝑝*)\] =

*𝑎*′*𝑏*′/\[*𝑁*(*𝑁*+1)\]. Hence Eq. (9) uses the posterior-

mean *plug-in*, which exceeds the posterior expec-

tation of learnability by 4Var(*𝑝*| *𝑦*). A running

mean estimated from data gives an empirical-Bayes

interpretation conditional on that mean. The plug-in also has a precise frequentist inter-

pretation when the running mean is fixed before

sampling. Let *𝜇𝑛*= (*𝑛𝑝*+ *𝑚* ̄*𝑝*)/(*𝑛*+ *𝑚*). Since

E  ̃*𝑝*= *𝜇𝑛*and Var(  ̃*𝑝*) = *𝑛𝑝*(1 −*𝑝*)/(*𝑛*+ *𝑚*)2, ex-

panding the quadratic learnability function gives

E\[*ℓ*(  ̃*𝑝*)\] = *ℓ*(*𝜇𝑛*) −4*𝑛𝑝*(1 −*𝑝*)

(*𝑛*+ *𝑚*)2 *.* (26)

There are therefore two separate effects: shrink-

age changes the center, while finite sampling sub-

tracts a variance term. The identity holds before

the outcome-dependent branch selection below. For paired groups, the stated branching can be

written as follows: *𝑐𝑥*indicates agreement of all *𝐺*

outcomes; on a noncollapsed group, *ℎ𝑥*= 1 when

the hidden part has no success and the visible part

does. Use A*𝑥*= V*𝑥*in this transfer branch and

A*𝑥*= H*𝑥*otherwise. A no-skill group uses all

its rollouts. The visible branch estimates visible-

context success *𝑝*+and supplies a discounted trans-

fer incentive. The collapse penalty and the compute

factor further shape the operational reward, whose

expectation ̄*𝑅𝑃*enters Eq. (10). There is nevertheless a direct large-group con-

nection in the ordinary hidden-success branch. Fix

0 *\< 𝑝*−*\<* 1, let both part sizes increase, and take

fixed *𝑚*or *𝑚*/*𝑛ℎ*→0. Consistency of the hidden

sample mean gives  ̃*𝑝𝑥*→*𝑝*−in probability. The

hidden-zero event has probability (1 −*𝑝*−)*𝑛ℎ*→0.

Full-group collapse is contained in the event that

the hidden outcomes all agree, whose probability

also tends to zero. Therefore, with the compute

factor omitted, the bounded reward in Eq. (9) con-

verges to *ℓ*(*𝑝*−) in probability and in expectation. The exceptional branch still matters. At *𝑝*−= 0

and 0 *\< 𝑝*+*\<* 1, the hidden part keeps failing

while the visible part includes a success with high

probability. With a consistent visible estimate, the

reward approaches *𝛾ℓ*(*𝑝*+), so the transfer term

keeps a discounted incentive for assisted practice

on tasks whose hidden-context learnability is zero.

**A.4** **Mixed-context gradients and the last skill**

**Lemma A.4** (Mixed-group gradient). *Condition*

*on an assignment of exactly 𝑛ℎhidden and 𝑛𝑣vis-*

*ible contexts. Let 𝑆𝑖be each rollout’s likelihood*

*score and 𝑢𝑖its integrable reward. With indepen-*

*dent rollouts conditional on this assignment and a*

*common group mean,*

*𝑖*(*𝑢𝑖*− ̄*𝑢*)*𝑆𝑖* Í

E

=*𝑛ℎ*



*𝐺*∇*𝑣𝐾*−+ *𝑛𝑣*

*𝐺*∇*𝑣𝐾.* (27)

*𝐺*−1

*If each part is centered separately, the expectation*

*of the unnormalized sum becomes*

(*𝑛ℎ*−1)∇*𝑣𝐾*−+ (*𝑛𝑣*−1)∇*𝑣𝐾.* (28)

*Proof.* Write K for the complete context assign-

ment. For *𝑗*≠*𝑖*, conditional independence and

the zero-mean score identity imply E\[*𝑢𝑗𝑆𝑖*| K\] =

E\[*𝑢𝑗*| K\]E\[*𝑆𝑖*| K\] = 0. For *𝑗*= *𝑖*, E\[*𝑢𝑖𝑆𝑖*| K\] =

∇*𝑣𝐾𝑖*. Therefore



E\[(*𝑢𝑖*− ̄*𝑢*)*𝑆𝑖*| K\] = 1 −1

 ∇*𝑣𝐾𝑖.* (29)

*𝐺*

Summing and dividing by *𝐺*−1 proves Eq. (27).

It also follows from the exact leave-one-out iden-

tity *𝑢𝑖*− ̄*𝑢*= (1 −1/*𝐺*)(*𝑢𝑖*− ̄*𝑢*−*𝑖*). Repeating the

calculation within a part of size *𝑛𝑐*gives a total

(*𝑛𝑐*−1)∇*𝑣𝑐*, proving Eq. (28). Averaging over □

assignments preserves both conclusions.

If the last-skill case *𝐾*= {*𝑘*} uses separate cen-

tering, normalizing Eq. (28) by *𝐺*−2 gives the

mixture

*𝐺*−2*𝛿*∅+ *𝑛𝑣*−1

*𝑥*= *𝑛ℎ*−1

*𝑞*′

*𝐺*−2*𝛿*{*𝑘*}*.* (30)

For *𝐺\>* 2 and *𝑛ℎ\> 𝑛𝑣*≥1, its hidden weight

exceeds *𝑛ℎ*/*𝐺*by (*𝑛ℎ*−*𝑛𝑣*)/\[*𝐺*(*𝐺*−2)\]. Keeping

the divisor *𝐺*−1 instead gives (*𝐺*−2)/(*𝐺*−1)

times this mixture gradient: the 3/2 split yields

weights 2 : 1 and relative scale 3/4. A singleton

part contributes no centered gradient. Once no skill

is retrieved, all *𝐺*rollouts share the empty context

and ordinary whole-group centering applies. These identities describe the on-policy reward

gradient; PPO clipping, base-model anchoring,

batch whitening, token averaging, and advantage-

based filtering turn it into the training surrogate of

Appendix B on the same context mixture.

**A.5** **Round accounting and interacting** **withdrawals**

**Lemma A.5** (Round decomposition). *Fix 𝜌and*

*define 𝐽*S(*𝜃*) = E*𝑥*∼*𝜌*\[*𝑝𝐾𝑥*(S) (*𝑥*; *𝜃*)\]*. For any finite*

*sequence of policies and scaffolds, define* Γ*𝑡and*

*𝐶𝑡as in Eq.* (6)*. Then*

∑︁

*𝐽*S*𝑇*(*𝜃𝑇*) = *𝐽*S0(*𝜃*0) +

(Γ*𝑡*−*𝐶𝑡*)*.* (31)

*𝑡\<𝑇*

*If* *an* *outer* *change* *removes* *distinct* *skills*

*𝑘*1*, . . . , 𝑘𝑚without changing or refilling the re-*

*maining retrieved context, put 𝐾𝑗* *𝐾𝑥*\\ = *𝑥*

{*𝑘*1*, . . . , 𝑘𝑗*}*. At 𝜃𝑡*+1 *its cost is*

*𝑚*

∑︁

h i E*𝜌* *𝑝𝐾𝑗*−1 (*𝑥*) −*𝑝𝐾𝑗* *𝑥*(*𝑥*) *.* (32) *𝑥*

*𝑗*=1

*𝐶𝑡*=

*A term is zero on tasks not retrieving 𝑘𝑗.*

*Proof.* Add and subtract *𝐽*S*𝑡*(*𝜃𝑡*+1) in each round’s

total change to obtain Γ*𝑡*−*𝐶𝑡*, and telescope over

rounds. For pure removals, telescope again over *𝑥, . . . , 𝐾𝑚*

*𝐾*0 *𝑥*before taking the task expectation.

Both calculations are algebraic, so they hold for □

any sequence of policies and scaffolds.

The sequential effects in Eq. (32) can differ from

single-removal effects. For two redundant skills

*𝑎, 𝑏*with success probabilities *𝑝*{*𝑎,𝑏*} = *𝑝*{*𝑎*} =

*𝑝*{*𝑏*} = 1 and *𝑝*∅= 0, each single removal costs

zero, but removing both costs one. Bounds there-

fore add over the successive contexts; in our runs no

two withdrawals share a round (Figure 5f), and re-

testing withdrawn skills (Appendix C) can restore

a skill whose removal hurts. Admission, revision,

and retrieval replacement enter through Eq. (31). For one skill, let *𝑎𝑘*= Pr*𝜌*(*𝑘*∈*𝐾𝑥*) and let *𝜇𝜌,𝑘*

be its mean current effect conditional on retrieval.

Then *𝐶𝑡*= *𝑎𝑘𝜇𝜌,𝑘*. A ledger instead targets the

tasks on which that skill was selected for testing.

These distributions can differ even when the task

curriculum is fixed, because skill selection depends

on the task and ledger. They can also differ from

the fixed evaluation distribution in Eq. (31). The posterior bound transfers to the round cost

up to a drift *𝑑𝑘*: if a posterior concerns *𝜇𝑘*, the

desired current mean satisfies *𝜇𝜌,𝑘*≤*𝜇𝑘*+*𝑑𝑘*under

the same model, and withdrawal gives E\[*𝜇*+ *𝑘*\] ≤*𝜖*,

then E\[*𝐶𝑡*\] ≤*𝑎𝑘*(*𝜖*+ *𝑑𝑘*)*.* (33)

Matched policy, context, and task scope suffice for

*𝑑𝑘*= 0. For effects in \[−1*,* 1\], a uniform effect drift

*𝑏𝑘*and a task-distribution mismatch contribute at

most *𝑏𝑘*+ 2TV(*𝜌*(· | *𝑘*∈*𝐾𝑥*)*, 𝜈𝑘*), where *𝜈𝑘*is the

distribution of the tasks that test *𝑘*. This follows by

adding and subtracting the old effect under the new

distribution and using the total-variation bound. When several withdrawals are justified on suc-

cessive contexts, let *𝜇𝑗*denote each retrieval-

conditional mean effect and *𝑎𝑗*its evaluation re-

trieval mass. Under a common posterior model

with E\[*𝜇*+ *𝑗*\] ≤*𝜖𝑗*for each actual successive effect,

linearity gives E\[*𝐶𝑡*\] ≤Í *𝑗𝑎𝑗𝜖𝑗*. Independence

between the effects is unnecessary; the marginals

only need to refer to the successive contexts. The fixed evaluation distribution also matters.

For changing distributions *𝜌𝑡*, define inner gains

and outer costs using *𝜌𝑡*within round *𝑡*. Writing

*𝐽𝜈*for evaluation under *𝜈*, an additional term is

*𝐷𝑡*= *𝐽𝜌𝑡*+1 S*𝑡*+1(*𝜃𝑡*+1) −*𝐽𝜌𝑡* S*𝑡*+1(*𝜃𝑡*+1)*.* (34)

Adding and subtracting the second expectation at

every transition yields a telescoping sum of Γ*𝑡*−

*𝐶𝑡*+ *𝐷𝑡*, so changing *𝜌𝑡*alters measured success

without changing the Director. Keeping *𝜌*fixed in

the deployed target removes *𝐷𝑡*, while the Proposer

still chooses training tasks adaptively.

**A.6** **Tracking under separated scaffold** **changes**

**Lemma A.6** (Two-time-scale tracking). *Let the*

*inner state obey*

*𝑤𝑡*+1 = *𝑤𝑡*+ *𝑎𝑡*{*ℎ*(*𝑤𝑡*; S*𝑡*) + *𝑀𝑡*+1}*.* (35)

*Assume deterministic positive step sizes with* *𝑡𝑎𝑡*= ∞*and* Í *𝑡𝑎*2 *𝑡\<* ∞*; adapted iterates;*

Í

*predictable modes* S*𝑡; and martingale-difference*

*noise with uniformly bounded conditional second*

*moment. Suppose all iterates lie in a compact set*

*𝐷, every mode has a locally Lipschitz mean field,*

*and 𝐷is forward invariant for its ODE. Assume*

*finitely many modes, each with a Lyapunov-stable*

*equilibrium 𝑤★*(S) *attracting every point of 𝐷. Fi-*

*nally, either mode changes stop, or their successive*

*spacings on the clock 𝑠𝑡*=Í *𝑢\<𝑡𝑎𝑢tend to infinity.*

*For every 𝜁\>* 0*, almost surely,*

*𝑎𝑡*1{∥*𝑤𝑡*−*𝑤★*(S*𝑡*)∥*\> 𝜁*} −→0*.* (36)

∑︁

*𝑠𝑇*

*𝑡\<𝑇*

*𝑡\<𝑛𝑎𝑡𝑀𝑡*+1has bounded

*Proof.* The martingaleÍ

total second moment and converges almost surely.

Its increments over all sufficiently late finite clock

windows therefore vanish uniformly. Boundedness

of *ℎ*on *𝐷*, *𝑎𝑡*→0, and the local Lipschitz property

give the corresponding Euler approximation error.

Applying the integral form of the ODE and Gron-

wall’s inequality shows that, on any fixed-length

interval without switching, the interpolation of the

recursion uniformly approaches the ODE started

at the same point. The constants can be chosen

uniformly over the finite set of modes. Fix *𝜁*. Stability provides a smaller neighbor-

hood of each equilibrium whose ODE trajectories

stay inside the *𝜁*/2 neighborhood. Attraction and

compactness give a common finite time *𝐻*after

which every trajectory starting in *𝐷*is inside an

even smaller neighborhood. To see uniformity,

choose an entry time for each initial point, use

continuity of the finite-time flow to obtain a neigh-

borhood with the same entry property, and take a

finite subcover of *𝐷*. Stability then preserves the

entry property at later times. Taking the maximum

over modes gives the common *𝐻*. On sufficiently late unswitched windows, the

approximation error is smaller than both neighbor-

hood margins. After the first window of length

*𝐻*, the stochastic interpolation is inside the inner

neighborhood. Applying the same argument on

consecutive windows keeps their endpoints inside it

and their intervening paths within distance *𝜁*. Thus

each switch contributes at most a fixed transient

clock length, up to vanishing discretization errors.

If *𝑁*(*𝑠*) counts switches before clock time *𝑠*, diverg-

ing spacings imply *𝑁*(*𝑠*)/*𝑠*→0: eventually every

complete spacing exceeds any prescribed constant.

The total transient fraction is consequently bounded

by a vanishing initial fraction plus *𝑂*(*𝐻𝑁*(*𝑠*)/*𝑠*),

proving Eq. (36). If switching stops, the argument □

gives convergence to the final equilibrium.

We hold the running statistics, such as the ledger

and the reward normalization, fixed within each

mode, so that each mode has an autonomous

mean field. The finite-round accounting identity of

Lemma A.5 holds without these conditions.

**A.7** **Randomized contrasts, bootstrap means,** **and decisions**

**Lemma A.7** (Randomization). *For a fixed task,*

*policy, and candidate, assign exactly 𝑛𝑣of 𝐺roll-*

*out slots to the visible context uniformly at random,*

*independently of their potential outcomes. Assume*

*no interference between slots. Then*

E\[*𝑧𝑥*| *𝑥, 𝑘*\] = *𝑝*+−*𝑝*−= Δ*𝑘*(*𝑥*)*,*

(37)

*𝐺*Δ*𝑘*(*𝑥*)*.*

E\[ ̄*𝑌*| *𝑥, 𝑘*\] = *𝑝*−+*𝑛𝑣*

*For fixed slot-level potential outcomes, the design*

*variance is*

*𝑆*2 *𝑆*2 *𝑆*2 Δ 0 1

Varassign(*𝑧𝑥*) = *𝐺,* + − (38) *𝑛𝑣* *𝑛ℎ*

*where the finite-population variances use denomi-*

*nator 𝐺*−1*. Under independent superpopulation*

*rollout sampling, the unconditional variance given*

*the task is 𝑉*+/*𝑛𝑣*+ *𝑉*−/*𝑛ℎ.*

*Proof.* Let *𝐼𝑖*mark a visible assignment and let

*𝑌𝑖*(1)*,𝑌𝑖*(0) be fixed potential outcomes. Since

E*𝐼𝑖*= *𝑛𝑣*/*𝐺*, the two observed part means have

expectations equal to their corresponding popula-

tion means. Their difference is the population mean

treatment effect. Averaging over potential-outcome

sampling yields the first identity, and the weighted

average of the part means yields the second. *𝑛𝑣𝑛ℎ*/*𝐺*2and For the variance, Var(*𝐼𝑖*) =

Cov(*𝐼𝑖, 𝐼𝑗*) = −*𝑛𝑣𝑛ℎ*/\[*𝐺*2(*𝐺*−1)\] for distinct

slots. Write *𝑧𝑥*=Í *𝑖𝐼𝑖𝑐𝑖*−Í *𝑖𝑌𝑖*(0)/*𝑛ℎ*with *𝑐𝑖*=

*𝑌𝑖*(1)/*𝑛𝑣*+ *𝑌𝑖*(0)/*𝑛ℎ*. Substitution of these covari*𝑖*(*𝑐𝑖*− ̄*𝑐*)2/\[*𝐺*(*𝐺*−1)\]. Expand-

ances gives *𝑛𝑣𝑛ℎ* Í

ing this expression and using *𝑆*2 Δ= *𝑆*2 1+ *𝑆*2 0−2*𝑆*10

proves Eq. (38). Under independent rollout sam-

pling, the two observed part means concern dis-

joint independent slots, so their variances add to □

*𝑉*+/*𝑛𝑣*+ *𝑉*−/*𝑛ℎ*.

A re-test group adds a withdrawn skill *𝑘*to the

visible part, so by the same lemma its contrast esti-

mates *𝑝𝐾𝑥*∪{*𝑘*}(*𝑥*) −*𝑝𝐾𝑥*(*𝑥*). The design is blocked

by task: the contrast removes the baseline term at a

fixed task, while task selection can still change the

average effect. A fixed mean group success does

not identify Δ*𝑘*(*𝑥*), since different *𝑝*−values offset

different effects in Eq. (37). For example, write

*𝑞𝑣*= *𝑛𝑣*/*𝐺*and choose any *𝑐*∈(0*,* 1). The proba-

bilities *𝑝*−= *𝑐*−*𝑞𝑣𝑑*and *𝑝*+= *𝑐*+ (1 −*𝑞𝑣*)*𝑑*give

mean group success *𝑐*and effect *𝑑*. For all suffi-

ciently small positive *𝑑*, both are valid probabilities.

Taking *𝑑*= 0 gives the same mean and zero effect.

Thus the nonidentifiability is exact even under a

fixed group ratio, while the randomized contrast

distinguishes these cases in expectation.

**What adaptive records estimate.** Predictable

task and skill selection does not destroy within-

group randomization. To see what it preserves,

index the successive records for a fixed skill version

by *𝑗*and let H*𝑗*−1 contain the information available

before the next tested group is generated. Define

*𝜇𝑗*= E\[*𝑧𝑗*| H*𝑗*−1\], including the current task-

selection law in that expectation. Then *𝑒𝑗*= *𝑧𝑗*−*𝜇𝑗*

is a martingale difference, and for deterministic *𝑛*,

2

*𝑛*

∑︁



E

≤1

̄*𝑧𝑛*−1

©

«

*𝜇𝑗*a®

*𝑗*=1 ¬

*𝑛.* (39)

*𝑛*

For *𝑖\< 𝑗*, conditioning on H*𝑗*−1 gives E\[*𝑒𝑖𝑒𝑗*\] =

0. Also *𝑧𝑗*∈\[−1*,* 1\] implies E\[*𝑒*2 *𝑗*| H*𝑗*−1\] =

Var(*𝑧𝑗*| H*𝑗*−1) ≤1. Expanding the square proves

the bound, so the ledger mean tracks the average

of the predictable effects *𝜇𝑗*. For a current target *𝜇*now, the error is this sam-

pling term plus the drift *𝑛*−1 Í *𝑗𝜇𝑗*−*𝜇*now; more

records shrink the former, and the 30-cycle evi-

dence window of Appendix C keeps old records

from dominating the latter.

**Bootstrap mean.** Treat the ledger as an indexed

collection of *𝑛*contrast records *𝑧*1*, . . . , 𝑧𝑛*, allow-

ing repeated task occurrences. For weights *𝑤*∼

Dirichlet(1*, . . . ,* 1), define ΔBB=Í *𝑗𝑤𝑗𝑧𝑗*. Con-

ditional on the records,

EBBΔBB=  ̄*𝑧,*

*𝑗*(*𝑧𝑗*− ̄*𝑧*)2

Í

(40) *.*

*𝑛*(*𝑛*+ 1)

VarBB(ΔBB) =

Indeed, E*𝑤𝑗*= 1/*𝑛*, Var(*𝑤𝑗*) = (*𝑛*−1)/\[*𝑛*2(*𝑛*+1)\],

and distinct weights have covariance −1/\[*𝑛*2(*𝑛*+

1)\]; expanding the weighted sum proves both iden-

tities. Under a stationary exchangeable record

model, this is the Bayesian-bootstrap posterior of

the mean observed-contrast distribution. That mean

equals the mean latent skill effect when randomiza-

tion is unbiased on the same scope. No latent-effect

likelihood is needed to define this mean. For the adaptive ledger, we use the same Dirich-

let construction as the posterior of the recorded

comparison model, and the decisions below mini-

mize posterior risk under it.

**Lemma A.8** (Bayes decisions). *Fix a posterior* Π

*over a scope-specific mean effect* Δ*. With losses*

Δ+*for withdrawal and 𝜖for retention, withdrawal*

*minimizes posterior expected loss exactly when*

EΠ\[Δ+\] ≤*𝜖, allowing withdrawal at a tie. With*

*loss* 1 −*𝛼for admitting a nonbeneficial skill and*

*𝛼for withholding a beneficial one, admission is*

*optimal exactly when* Π(Δ ≤0) ≤*𝛼, ties included.*

*Proof.* The withdrawal and retention risks are pre-

cisely EΠ\[Δ+\] and *𝜖*. For admission, put *𝑞*= The two risks are (1 −*𝛼*)*𝑞*and

Π(Δ ≤0).

*𝛼*(1 −*𝑞*); their comparison reduces to *𝑞*≤*𝛼*. Fi-

nally EΠΔ ≤EΠΔ+, proving the signed-mean pos- □

terior bound used in Eq. (33).

The positive part is taken *after* forming the

mean effect, and convexity places the result-

ing risk between two simpler quantities,  ̄*𝑧*+≤

EBB\[(ΔBB)+\] ≤*𝑛*−1 Í *𝑗𝑧*+ *𝑗*. The rule thus bounds

the modeled aggregate harm over the test scope.

Minimum record counts restrict eligibility, the

withdrawal-first precedence resolves overlap be-

tween admission and withdrawal, and trial expira-

tion (Appendix C) is a separate management rule. Versioning a skill by identifier, version, and con-

tent hash keeps evidence from pooling across edits

to that skill, and the 30-cycle evidence window

keeps it close to the current Director, context, and

curriculum; the drift *𝑑𝑘*of Eq. (33) carries the rest

into the round cost. The prior pseudo-record enters

only the exploration distribution Π0 *𝑘*of Thompson

selection, so decisions use the data-only Π*𝑘*, and

the minimum-record gate keeps an untested skill

from qualifying for a decision.

**A.8** **The anchored curriculum and distinct** **pairs**

**Lemma A.9** (Anchored curriculum). *Fix a finite*

*candidate list, a full-support reference 𝜌*0*, finite*

*conditional expected rewards* ̄*𝑅𝑥, and 𝜏\>* 0*. Over*

*all distributions on the list, the unique maximizer* *𝑥𝜌𝑥* ̄*𝑅𝑥*−*𝜏*KL(*𝜌*∥*𝜌*0) *is the Gibbs distribution*

*of*Í

*in Eq.* (10)*. For two independent picks 𝑎, 𝑏*∼*𝜌𝜙,*

*with conditional reward means depending only on*

*the respective task,*

 1

E

∑︁

2(*𝑅𝑎*−*𝑅𝑏*)(*𝑠𝑎*−*𝑠𝑏*)  = ∇*𝜙*

*𝜌𝜙*(*𝑥*) ̄*𝑅𝑥,*

*𝑥*

(41)

*where 𝑠𝑥*= ∇*𝜙*log *𝜌𝜙*(*𝑥*) *and rewards are held*

*fixed when differentiating.*

*𝑥𝜌*0(*𝑥*)*𝑒* ̄*𝑅𝑥*/*𝜏*, the objective is

*Proof.* With *𝑍*=Í

*𝜏*log *𝑍*−*𝜏*KL(*𝜌*∥*𝜌★*), proving uniqueness. Ex-

panding the pair estimator, the two self-terms *𝑥𝜌𝜙*(*𝑥*)  ̄*𝑅𝑥*. The cross-

each have expectation ∇*𝜙* Í

terms vanish by independence and E\[*𝑠𝑥*\] = 0, and □

the factor one half gives Eq. (41).

For the stated distinct-pair sampler, put *𝑝𝑥*=

*𝜌𝜙*(*𝑥*) and assume at least two candidates with pos-

itive probability. Keeping the first pick and redraw-

ing the second from the remaining candidates gives

Pr(*𝑎, 𝑏*) =*𝑝𝑎𝑝𝑏*

*,* *𝑎*≠*𝑏.* (42)

1 −*𝑝𝑎*

The unordered-pair probability sums both orders.

Under the same task-local reward-mean assump-

tion, the expectation of the raw estimator is ∑︁

*𝑝𝑎𝑝𝑏𝑤𝑎𝑏*( ̄*𝑅𝑎*− ̄*𝑅𝑏*)(*𝑠𝑎*−*𝑠𝑏*)*,*

*𝑎\<𝑏*

(43)

 *.*

 + 1 −*𝑝𝑎* 1 −*𝑝𝑏*

*𝑤𝑎𝑏*=1

This follows directly by multiplying the unordered-

pair probability by the symmetric half-difference

estimator. The independent-pick gradient is the

same sum with *𝑤𝑎𝑏*= 1. These pair-dependent

factors cannot generally be absorbed into a single

learning rate. For pair-dependent rewards, replace

̄*𝑅𝑎*− ̄*𝑅𝑏*by E\[*𝑅𝑎*−*𝑅𝑏*| {*𝑎, 𝑏*}\], with reward labels

attached to tasks rather than pick order. A two-candidate example already separates the

stationary points. Let ̄*𝑅*1− ̄*𝑅*2 = 1, *𝜌*0 = (1/2*,* 1/2),

*𝜏*= 1, and parameterize *𝑝*1 by its logit. The

raw distinct-pair reward gradient is 1/2, whereas

the independent-pick gradient is *𝑝*1(1 −*𝑝*1). At

the Gibbs logit of one, the KL gradient equals

*𝑝*1(1 −*𝑝*1), so the raw distinct-pair regularized

gradient remains nonzero. Gibbs optimality thus

characterizes the ideal objective, while the station-

ary point of the practical update also depends on

the pair weights, reward scaling, and trust region. If both selected tasks supply training groups, the

pooled task marginal within a list is

!

*𝑝𝑎*

1 −*𝑝𝑎*

∑︁

1 +

*𝜈*(*𝑥*) =1

2*𝑝𝑥*

*,* (44)

*𝑎*≠*𝑥*

obtained by averaging first- and second-position

marginals. Conditioning further on selection of

skill *𝑘*gives its test-task scope. Finally, a smaller

expected reward implies a smaller Gibbs ratio

*𝜌★*(*𝑥*)/*𝜌*0(*𝑥*), and the absolute probability also

scales with the reference probability *𝜌*0(*𝑥*).

**A.9** **The three propositions**

*Proof of Proposition 1.* Lemma A.5 proves the ac-

counting statement for every finite sequence. Ap-

pending a test-time step S*𝑇*+1 = ∅with *𝜃𝑇*+1 = *𝜃𝑇*

makes its left side the zero-skill success under *𝜌*

for any run, with the benefit of the remaining scaf-

fold as the last outer cost. Lemma A.6 proves

the tracking statement under its assumptions, and

Lemma A.4 identifies the context mixture as *𝑞𝑥*, or □

*𝑞*′ *𝑥*under separate last-skill centering.

*Proof of Proposition 2.* Apply Lemma A.1 to the

policy on *𝐾*−to obtain gain *𝛽𝑝*−(1 −*𝑝*−) + *𝑂*(*𝛽*2), √︁

or

2*𝛿𝑝*−(1 −*𝑝*−) +*𝑂*(*𝛿*) at a common small bud-

get, which grows with *ℓ*rec to first order; for a para-

metric Director, Eq. (21) bounds the accessible part.

Lemma A.3 identifies 4*𝑝*−(1−*𝑝*−) with normalized

expected energy. Lemma A.2 gives the shared-tilt

optimum of the quadratic allocation problem. With

stochastic Workers, Eq. (20) instead governs graph-

controllable progress. The operational shrinkage,

transfer, and collapse terms turn this target into the □

expected reward of Lemma A.9.

*Proof of Proposition 3.* The first identity of

Lemma A.7 proves conditional unbiasedness.

Averaging it over the actual test-task distribu-

tion proves unbiasedness for that distribution’s

mean effect. The second identity mixes the

post-withdrawal baseline with the skill effect,

as in Eq. (12), while the contrast cancels the

baseline within the task. Bootstrap aggregation and

Lemma A.8 then give the decisions of Eq. (14), □

and Eq. (33) carries them to the round costs.

## B Estimators and Implementation Details

**Shrinkage and compute factor.** The success rate

̃*𝑝𝑥*in Eq. (9) shrinks toward the running hidden-

part success rate of the task’s dataset with strength

*𝑚*, an exponential moving average over previous

cycles with decay 0.9 that starts at one half. The

positive term of Eq. (9) is multiplied by ( ̄*𝑇𝑑*/*𝑇𝑞*)*𝜂*,

where *𝑇𝑞*is the mean duration of the task’s rollouts

and ̄*𝑇𝑑*the running mean duration of the dataset,

so tasks are compared within a dataset by learn-

ing progress per unit of compute. A task without

both parts, for instance one for which no skill is

retrieved, is scored by *ℓ*of the shrunk success rate

of the whole group, with the same collapse penalty.

**Prior record and cost term.** The Thompson

draw of Eq. (13) adds one pseudo-record from a

wide zero-mean prior to the bootstrap, so a skill

with no data is drawn from the prior alone. The

Director’s reward subtracts *𝜆*times the Workers’

normalized cost from correctness; the contrasts *𝑧𝑥*

always use raw correctness.

**Director update.** The Director’s loss is the

clipped surrogate of PPO on the advantages of

Eq. (5), whitened over the batch, which rescales

every task by the same factor, and averaged over to-

kens, plus a KL anchor to the base model. Samples

whose advantage is below a small threshold in mag-

nitude, mostly from groups whose rollouts agree

in correctness and differ only in cost, are dropped

except for a small share kept for the anchor.

**Proposer update.** Each candidate list yields two

distinct picks *𝑎*and *𝑏*: draw *𝑎*from the choice

policy and draw *𝑏*from that policy conditioned

on *𝑏*≠*𝑎*. The advantage of *𝑎*is half the reward

difference *𝑅𝑃*(*𝑎*)−*𝑅𝑃*(*𝑏*), scaled to unit root mean

square over the batch, and *𝑏*takes its negative;

the loss adds *𝜏*times the KL of the list’s choice

distribution to the reference. A trust region drops

the policy term once the pair’s tilt (log *𝜌𝜙*(*𝑎*) −

log *𝜌𝜙*(*𝑏*))−(log *𝜌*0(*𝑎*)−log *𝜌*0(*𝑏*)) passes a bound

in the direction the advantage pushes, so the choice

within a list stays stochastic.

**Graph canvas.** Agents, layers, and relations are

edited through the action set of Definition 2, and

the canvas validates each edit before it is applied.

## C Training Loop and Skill Ledger

Algorithm 1 lists one round of R2Orch; every step

cites the equation it implements. An LLM editor

revises skills, the least helpful first, and distills

new ones from groups in which both parts fail,

while withdrawals follow Eq. (14). A skill that the

editor adds or revises enters the scaffold on trial

under a new ledger key (identifier, version, and

content hash), so its records start afresh; records for

an unchanged skill identity remain pooled across

Director updates. N*𝑡*admits it, a trial skill still

unadmitted after 3*𝑛*min records is discarded, and

W*𝑡*is checked first, so the two rules never act on

one skill in the same round. A task with *𝐾𝑥*=

∅runs its *𝐺*rollouts without skills and adds no

record. Each posterior uses the records of the last

30 cycles, and 30% of the tasks re-test withdrawn

skills, which N*𝑡*can restore.

## D Experimental Details

**Benchmarks and splits.** The six IID bench-

marks, HotpotQA (Yang et al., 2018), NQ-Open

(Kwiatkowski et al., 2019; Lee et al., 2019),

MedQA (Jin et al., 2021), AIME, MBPP+ (Austin

**Algorithm 1** One round of R2Orch

**Require:** Director *𝜋𝜃*, Proposer *𝜌𝜙*, base models *𝜋*ref*, 𝜌*0, scaffold S*𝑡*with summary *𝑠𝑡*, ledger D*𝑡*

1: **for** each candidate list C of the round **do** draw two distinct tasks from *𝜌𝜙*(· | C*, 𝑠𝑡*) *⊲*Appendix B 2: **for** each selected task *𝑥***do** 3: retrieve *𝐾𝑥*⊆S*𝑡*; on a re-test task, add one withdrawn skill to *𝐾𝑥*as *𝑘𝑥* *⊲*Appendix C 4: otherwise, if *𝐾𝑥*≠∅, draw *𝑘𝑥*by Thompson sampling; draw H*𝑥*uniformly, or set H*𝑥*= ∅if *𝐾𝑥*= ∅ *⊲*Eq. (13) 5: set *𝐾𝑖*←*𝐾𝑥*for all *𝑖*; for *𝑖*∈H*𝑥*, set *𝐾𝑖*←*𝐾𝑥*\\ {*𝑘𝑥*} 6: run the Director under (*𝑥, 𝐾𝑖*) and execute its graph on the Workers; record correctness *𝑦𝑖*, *𝑖*≤*𝐺* 7: compute *𝑅𝑃*(*𝑥*) using Eq. (9) or the skill-free fallback 8: **if** *𝐾𝑥*≠∅**then** 9: *𝑧𝑥*← ̄*𝑦*V − ̄*𝑦*H; append (*𝑘𝑥, 𝑧𝑥*) to D*𝑡* *⊲*Eq. (11)

10:

11: *𝜃*←clipped step on the advantages of Eq. (5) with the KL anchor to *𝜋*ref

12: *𝜙*←distinct-pair step of Appendix B with the KL anchor to *𝜌*0 and the trust region on the tilt

13: **for** each skill *𝑘*in S*𝑡*or under re-test with *𝑛𝑘*≥*𝑛*min **do** Π*𝑘*←Eq. (13); withdraw *𝑘*if *𝑘*∈W*𝑡*, otherwise admit or restore it if *𝑘*∈N*𝑡* *⊲*Eq. (14)

14:

15: discard each trial skill still unadmitted after 3*𝑛*min records

16: if a revision candidate with a defined posterior exists, revise the one with the lowest posterior benefit

17: distill new candidates from groups in which both parts fail

18: **return** *𝜃, 𝜙,* S*𝑡*+1*,* D*𝑡*+1

![Table 4](assets/r-2orch-recursive-self-improvement-for-agent-orchestration-via-self-play-within--51cdc034/table-04.png)

Symbol

*𝐺*(*𝑛ℎ*, *𝑛𝑣*)

*𝜖*

*𝛼*

*𝑛*min

*𝐵*

–

–

–

*𝛾*

*𝜆𝑃*

*𝑚*

*𝜂*

*𝜆*

*𝜏*

–

–

–

–

–

– 24 (2 lists of 8 per benchmark, 2 picks each)

–

–

Table 4: Hyperparameters of R2Orch.

et al., 2021; Liu et al., 2023), and ALFWorld (Shrid-

har et al., 2020), supply the training tasks and the

IID tests; AIME trains on the pooled problems of

earlier years and is tested on AIME 2026. The six

OOD benchmarks, TriviaQA (Joshi et al., 2017),

MuSiQue (Trivedi et al., 2022), GPQA (Rein et al.,

2023), MATH-Hard (Hendrycks et al., 2021), SWE-

Bench (Jimenez et al., 2024), and WebShop (Yao

et al., 2022), are used only for testing. Each test

set has 128 items (AIME 2026: 30) disjoint from

the training tasks, so one run’s 0/1 metric lies on a

*𝑘*/128 grid (*𝑘*/30 for AIME 2026) and a five-run

mean on a *𝑘*/640 grid (*𝑘*/150). The training pools

and sizes are released with the code. The training

curves in Figure 4a use a separate held-out set of 32

tasks from each IID dataset (AIME: 30 problems

of earlier years), disjoint from the training tasks

and distinct from the IID and OOD test sets.

**Metrics.** HotpotQA, NQ-Open, TriviaQA, and

MuSiQue report exact match (EM) and F1 of the

final answer, with Ans EM in Table 2; MedQA,

AIME 2026, GPQA, and MATH-Hard report ac-

curacy; MBPP+ reports Pass@1; ALFWorld and

WebShop report the success rate (SR); and SWE-

Bench reports the share of resolved issues.

**Baselines and fairness.** Qwen3.5-9B (Qwen

Team, 2026) and DeepSeek-V4-Flash are prompted

directly. SFT and GRPO (Shao et al., 2024), the

latter with dynamic sampling, train Qwen3.5-9B

on the same training tasks, and each keeps the con-

figuration whose trained weights score best under

its default recipe. The other baselines are workflow

search (AFlow (Zhang et al., 2025)), RL-trained or-

chestration (AgentFlow, FlowSteer (Li et al., 2026;

Zhang et al., 2026c)), skill internalization (SKILL0,

PATS (Lu et al., 2026b; Shi et al., 2026)), and self-

play with skill evolution (SESA, MetaSkill (Fu

et al., 2026; Wang et al., 2026)), and each runs the

best configuration reported in its paper. All meth-

ods share the frozen Workers, training tasks, and

compute budget; R2Orch is tested at zero skills.

**Ablation variants.** Each ablation changes one

component and keeps the rest of R2Orch fixed, in-

cluding the Workers, the training tasks, the training

rollouts, and the zero-skill test. In each group of Ta-

ble 2, the first row removes the whole component:

GRPO only for Recursive Self-Play Orchestration,

a failure reward for Recursive Learnability, and a

fixed scaffold for Skill Withdrawal. The other rows

remove one part of the orchestration (the skills or

the Proposer’s picks), replace only the Proposer’s

reward, or replace only the withdrawal rule, whose

thresholds are tuned on validation.

**Proposer objectives.** Figure 5a–e replace only

the Proposer’s objective, by uniform sampling, dy-

namic sampling (DAPO (Yu et al., 2026)), selective

rollout (GRESO (Zheng et al., 2026)), learnabil-

ity on the current scaffold (SFL (Rutherford et al.,

2024)), a solve-rate reward (Absolute Zero, AZR

(Zhao et al., 2026)), or an uncertainty reward (R-

Zero (Huang et al., 2026)), and keep the Director

update, the scaffold, the withdrawal rule, and the

training rollouts fixed; the Uniform, DAPO, SFL,

and R2Orch rows of Figure 5a repeat Table 2. Ev-

ery objective trains 24 groups of five rollouts per

cycle, DAPO’s discarded rollouts count toward its

cost, and scores are five-run means at zero skills.

**Backbone transfer.** For Figure 4e, the Director

keeps the weights trained with Qwen3.5-9B Work-

ers, and only the Workers are replaced by each

of six other backbones, with skills off. Frozen

prompts the backbone directly, and +R2Orch runs

the same backbone under the trained Director.

**Training dynamics.** Figure 4a evaluates the

checkpoint of every training cycle on the held-out

set, once with the current skills and once with none.

Figure 4b counts the distinct graph types the Di-

rector builds over the six IID datasets. A candi-

date task is unseen if it has never been attempted;

otherwise its previous success rate *𝑝*over its ear-

lier rollouts makes it unsolved (*𝑝*= 0), learnable

(0 *\< 𝑝\<* 1), or solved (*𝑝*= 1). Figure 4c sums the

Proposer’s probability over the candidates of each

class, and Figure 4d gives its probability on solved

candidates as a moving average over 10 cycles, be-

side the untrained model with the same prompt and

random choice (the share of solved candidates).

**Selection evidence and withdrawals.** Each can-

didate list of eight tasks yields two distinct picks

(Appendix B). Figure 5e counts the 2,220 picks

of seen tasks over cycles 50–199 by their previ-

ous success rate, and a new group is mixed if its

rollouts contain at least one success and one fail-

ure. These counts include both picks of each list,

the second drawn from the remaining candidates

(Eq. (42)), whereas Figure 4d gives the policy’s

probability on solved candidates as a moving aver-

age over 10 cycles. Figure 5f measures the held-out

gain of a dataset’s three original seed cards, used

together, over no cards, once at checkpoint 0 and as

the mean over the 10 checkpoints around each with-

drawal with its 95% interval. Each row names the

withdrawal cycle and the card; *restored* marks the

MedQA topology card, which re-testing restored

after its withdrawal at cycle 6. This is dataset-level

evidence; each withdrawal follows the posterior of

the withdrawn card’s contrast (Eq. (14)).

**Hyperparameters.** Table 4 lists every constant

that appears as a symbol in the main text; the PPO

clip and the learning rate set the step size *𝛽*.

R2Orch trains on A100 GPUs for 200

**Compute.**

cycles, about 106 A100 hours measured in train-

ing, twice its 100-cycle cost. Figure 5c,d report

the selection cost of the Proposer objectives: extra

and total rollouts per cycle, rollouts and tokens per

effective group, and A100 hours per 100 cycles.

An effective group mixes successes and failures, so

its GRPO advantages are not all zero.

**Repeated runs.** Table 1 reports the mean and

standard deviation over five runs, and Table 2 and

Figures 4e and 5a report five-run means.
